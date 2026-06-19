import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import { Track, RepeatMode, PlaybackQuality, Playlist } from '../types';
import { TRACKS } from '../data/songs';
import {
  isOfflineMode,
  setOfflineMode,
  getDownloadedTrackIdsFromCache,
  downloadTrack,
  deleteDownloadedTrack,
  getAllPlaylistsFromDb,
  savePlaylistToDb,
  deletePlaylistFromDb
} from '../lib/offlineDb';

interface AudioContextType {
  isPlaying: boolean;
  currentTrack: Track | null;
  currentTime: number;
  duration: number;
  volume: number;
  isMuted: boolean;
  repeatMode: RepeatMode;
  isShuffled: boolean;
  quality: PlaybackQuality;
  isOffline: boolean;
  downloadedTrackIds: string[];
  downloadProgress: Record<string, number>;
  customPlaylists: Playlist[];
  playQueue: Track[];
  history: Track[];
  analyser: AnalyserNode | null;
  synthActive: boolean;

  playTrack: (track: Track, customQueue?: Track[]) => void;
  togglePlay: () => void;
  seek: (time: number) => void;
  changeVolume: (vol: number) => void;
  toggleMute: () => void;
  nextTrack: () => void;
  prevTrack: () => void;
  toggleShuffle: () => void;
  toggleRepeat: () => void;
  changeQuality: (lvl: PlaybackQuality) => void;
  toggleOfflineMode: () => void;
  startDownload: (trackId: string) => Promise<void>;
  deleteDownload: (trackId: string) => Promise<void>;
  
  // Custom Playlists
  createNewPlaylist: (name: string, description?: string) => Promise<string>;
  removePlaylist: (id: string) => Promise<void>;
  addTrackToPlaylist: (playlistId: string, trackId: string) => Promise<void>;
  removeTrackFromPlaylist: (playlistId: string, trackId: string) => Promise<void>;
  
  // Queue manipulation
  addToQueue: (track: Track) => void;
  removeFromQueue: (trackId: string) => void;
  clearQueue: () => void;
}

const AudioContext = createContext<AudioContextType | undefined>(undefined);

export const useAudio = () => {
  const context = useContext(AudioContext);
  if (!context) throw new Error('useAudio must be used inside an AudioProvider');
  return context;
};

export const AudioProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTrack, setCurrentTrack] = useState<Track | null>(null);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.8);
  const [isMuted, setIsMuted] = useState(false);
  const [repeatMode, setRepeatMode] = useState<RepeatMode>('all');
  const [isShuffled, setIsShuffled] = useState(false);
  const [quality, setQuality] = useState<PlaybackQuality>('high');
  const [isOffline, setIsOffline] = useState(false);
  const [downloadedTrackIds, setDownloadedTrackIds] = useState<string[]>([]);
  const [downloadProgress, setDownloadProgress] = useState<Record<string, number>>({});
  const [customPlaylists, setCustomPlaylists] = useState<Playlist[]>([]);
  const [playQueue, setPlayQueue] = useState<Track[]>([]);
  const [history, setHistory] = useState<Track[]>([]);
  const [synthActive, setSynthActive] = useState(false);

  // Web Audio Context refs
  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const audioElementRef = useRef<HTMLAudioElement | null>(null);
  const mediaSourceRef = useRef<MediaElementAudioSourceNode | null>(null);
  const synthIntervalRef = useRef<number | null>(null);
  const progressIntervalRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number>(0);
  const loadingTrackIdRef = useRef<string | null>(null);

  // Initialize offline values and custom playlists from indexedDB
  useEffect(() => {
    setIsOffline(isOfflineMode());
    setDownloadedTrackIds(getDownloadedTrackIdsFromCache());
    
    getAllPlaylistsFromDb().then(playlists => {
      setCustomPlaylists(playlists);
    });

    // Create browser standard Audio Element
    const audio = new Audio();
    audioElementRef.current = audio;

    audio.addEventListener('loadedmetadata', () => {
      setDuration(audio.duration || currentTrack?.duration || 180);
    });

    audio.addEventListener('timeupdate', () => {
      if (!isOffline) {
        setCurrentTime(audio.currentTime);
      }
    });

    audio.addEventListener('ended', () => {
      handleTrackEnded();
    });

    return () => {
      audio.pause();
      if (progressIntervalRef.current) clearInterval(progressIntervalRef.current);
      if (synthIntervalRef.current) clearInterval(synthIntervalRef.current);
    };
  }, []);

  // Update volume on actual audio element
  useEffect(() => {
    if (audioElementRef.current) {
      audioElementRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted]);

  // Handle auto-progress when in offline/synth mode
  useEffect(() => {
    if (isPlaying && (isOffline || synthActive)) {
      if (progressIntervalRef.current) clearInterval(progressIntervalRef.current);
      
      const interval = window.setInterval(() => {
        setCurrentTime(prev => {
          const next = prev + 1;
          if (next >= duration) {
            handleTrackEnded();
            return 0;
          }
          return next;
        });
      }, 1000);
      progressIntervalRef.current = interval;
    } else {
      if (progressIntervalRef.current) {
        clearInterval(progressIntervalRef.current);
        progressIntervalRef.current = null;
      }
    }
  }, [isPlaying, isOffline, synthActive, duration, currentTrack]);

  // Helper to resolve real-time iTunes search previews
  const fetchiTunesPreviewUrl = async (artist: string, title: string, fallback: string): Promise<string> => {
    // Clean up title for search: remove any "- Remastered", "feat.", "Single Version", "(Remix)", etc.
    const cleanTitle = title
      .replace(/\([^)]*\)/g, '')
      .replace(/\[[^\]]*\]/g, '')
      .split('feat.')[0]
      .split('Feat.')[0]
      .split('-')[0]
      .trim();
    const query = encodeURIComponent(`${artist} ${cleanTitle}`);
    try {
      const response = await fetch(`https://itunes.apple.com/search?term=${query}&media=music&limit=1`);
      if (response.ok) {
        const data = await response.json();
        if (data.results && data.results.length > 0) {
          return data.results[0].previewUrl || fallback;
        }
      }
    } catch (error) {
      console.error('Error fetching iTunes preview URL:', error);
    }
    return fallback;
  };

  // Initialize Web Audio API nodes lazily
  const initWebAudio = () => {
    if (audioContextRef.current) return;

    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      const ctx = new AudioCtx();
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 256;

      audioContextRef.current = ctx;
      analyserRef.current = analyser;

      if (audioElementRef.current) {
        try {
          const source = ctx.createMediaElementSource(audioElementRef.current);
          source.connect(analyser);
          analyser.connect(ctx.destination);
          mediaSourceRef.current = source;
        } catch (e) {
          console.warn('WebAudio Source connection bypassed or errored:', e);
        }
      }
    } catch (e) {
      console.error('Failed to initialize Web Audio:', e);
    }
  };

  // Sound Synth Loop for high fidelity offline playback simulation
  const startSynthMelody = (track: Track) => {
    if (synthIntervalRef.current) clearInterval(synthIntervalRef.current);
    initWebAudio();

    const ctx = audioContextRef.current;
    const analyser = analyserRef.current;
    if (!ctx) return;

    if (ctx.state === 'suspended') {
      ctx.resume();
    }

    setSynthActive(true);
    const preset = track.synthPreset || { type: 'pop', tempo: 110, notes: [60,62,64,65,67,69] };
    const stepDuration = 60 / preset.tempo; // time of quarter note
    let step = 0;

    // Direct synthesizer scheduler
    const synthLoop = () => {
      if (!isPlaying || isMuted) return;

      try {
        const time = ctx.currentTime;
        const noteIndex = step % preset.notes.length;
        const midiNote = preset.notes[noteIndex];
        
        // Convert midi pitch to frequency
        const freq = 440 * Math.pow(2, (midiNote - 69) / 12);

        // Synth core: main oscillator + sub osc
        const osc1 = ctx.createOscillator();
        const osc2 = ctx.createOscillator();
        const gainNode = ctx.createGain();
        const filterNode = ctx.createBiquadFilter();

        // Delay node for spacious acoustic space
        const delay = ctx.createDelay();
        const delayGain = ctx.createGain();

        // Map sound to genre aesthetics
        if (preset.type === 'synthwave') {
          osc1.type = 'sawtooth';
          osc2.type = 'square';
          osc2.frequency.setValueAtTime(freq / 2, time); // Sub-octave
          filterNode.type = 'lowpass';
          filterNode.frequency.setValueAtTime(1200 + Math.sin(time) * 400, time);
        } else if (preset.type === 'bollywood') {
          osc1.type = 'sine';
          osc2.type = 'triangle';
          osc2.frequency.setValueAtTime(freq * 1.5, time); // Perfect fifth high
          filterNode.type = 'bandpass';
          filterNode.frequency.setValueAtTime(1400, time);
        } else if (preset.type === 'indie') {
          osc1.type = 'triangle';
          osc2.type = 'sine';
          filterNode.type = 'lowpass';
          filterNode.frequency.setValueAtTime(800, time);
        } else {
          osc1.type = 'sine';
          osc2.type = 'sine';
          filterNode.type = 'highpass';
          filterNode.frequency.setValueAtTime(300, time);
        }

        osc1.frequency.setValueAtTime(freq, time);

        // Volume Envelope
        const itemVol = volume * 0.15; // Soft ambient levels
        gainNode.gain.setValueAtTime(itemVol, time);
        gainNode.gain.exponentialRampToValueAtTime(0.001, time + stepDuration * 1.8);

        // Delay loop parameters
        delay.delayTime.setValueAtTime(stepDuration * 0.75, time);
        delayGain.gain.setValueAtTime(0.4, time);

        // Chain nodes together
        osc1.connect(filterNode);
        osc2.connect(filterNode);
        filterNode.connect(gainNode);

        // Create secondary spatial echo
        gainNode.connect(delay);
        delay.connect(delayGain);
        delayGain.connect(gainNode);

        if (analyser) {
          gainNode.connect(analyser);
        }
        gainNode.connect(ctx.destination);

        osc1.start(time);
        osc2.start(time);
        osc1.stop(time + stepDuration * 2);
        osc2.stop(time + stepDuration * 2);

        step++;
      } catch (e) {
        console.error('Oscillator node error:', e);
      }
    };

    synthIntervalRef.current = window.setInterval(synthLoop, stepDuration * 1000);
  };

  const stopSynthMelody = () => {
    if (synthIntervalRef.current) {
      clearInterval(synthIntervalRef.current);
      synthIntervalRef.current = null;
    }
    setSynthActive(false);
  };

  // Play controls
  const playTrack = async (track: Track, customQueue?: Track[]) => {
    initWebAudio();
    stopSynthMelody();
    
    const audio = audioElementRef.current;
    if (!audio) return;

    // Handle offline check
    const isDownloaded = downloadedTrackIds.includes(track.id);
    const offlineActive = isOfflineMode();

    if (offlineActive && !isDownloaded) {
      // Prompt user or automatically handle - cannot stream un-downloaded offline
      alert(`"${track.title}" is not available in offline cached storage. Please toggle online mode to play.`);
      return;
    }

    loadingTrackIdRef.current = track.id;
    setCurrentTrack(track);
    setDuration(track.duration || 180);
    setCurrentTime(0);

    // If providing a new queue contextual deck
    if (customQueue && customQueue.length > 0) {
      const filtered = customQueue.filter(t => !offlineActive || downloadedTrackIds.includes(t.id));
      setPlayQueue(filtered.filter(t => t.id !== track.id));
    } else {
      // Re-populate default queue
      const otherTracks = TRACKS.filter(t => t.id !== track.id && (!offlineActive || downloadedTrackIds.includes(t.id)));
      setPlayQueue(otherTracks);
    }

    if (offlineActive) {
      // In physical/simulated Offline mode, generate highly custom synth chords matching BPM/Genre!
      setIsPlaying(true);
      audio.pause();
      startSynthMelody(track);
    } else {
      setIsPlaying(true);
      
      try {
        const resolvedUrl = await fetchiTunesPreviewUrl(track.artistName, track.title, track.audioUrl);
        
        // Prevent race conditions when fast switching tracks
        if (loadingTrackIdRef.current !== track.id) {
          return;
        }

        audio.crossOrigin = 'anonymous';
        audio.src = resolvedUrl;
        audio.currentTime = 0;
        audio.load();

        const playPromise = audio.play();
        if (playPromise !== undefined) {
          playPromise
            .then(() => {
              if (audioContextRef.current?.state === 'suspended') {
                audioContextRef.current.resume();
              }
            })
            .catch(error => {
              console.warn('Real MP3 file playback blocked by browser/CORS. Triggering High-Fidelity Synth Engine.', error);
              startSynthMelody(track);
            });
        }
      } catch (err) {
        console.warn('Failed to resolve or play source. Falling back to synthetic melody.', err);
        startSynthMelody(track);
      }
    }

    // Add to history list
    setHistory(prev => [track, ...prev.slice(0, 19)]);
  };

  const togglePlay = () => {
    if (!currentTrack) {
      // Start something default
      const defaultTrack = TRACKS[0];
      playTrack(defaultTrack);
      return;
    }

    const audio = audioElementRef.current;
    if (!audio) return;

    if (isPlaying) {
      setIsPlaying(false);
      audio.pause();
      stopSynthMelody();
    } else {
      setIsPlaying(true);
      if (isOffline || synthActive) {
        startSynthMelody(currentTrack);
      } else {
        const playPromise = audio.play();
        if (playPromise !== undefined) {
          playPromise
            .then(() => {
              if (audioContextRef.current?.state === 'suspended') {
                audioContextRef.current.resume();
              }
            })
            .catch(() => {
              startSynthMelody(currentTrack);
            });
        }
      }
    }
  };

  const seek = (time: number) => {
    const audio = audioElementRef.current;
    if (!audio) return;

    setCurrentTime(time);
    if (!isOffline && !synthActive) {
      audio.currentTime = time;
    }
  };

  const changeVolume = (vol: number) => {
    setVolume(vol);
    setIsMuted(vol === 0);
  };

  const toggleMute = () => {
    setIsMuted(prev => !prev);
  };

  const handleTrackEnded = () => {
    if (repeatMode === 'one') {
      seek(0);
      if (audioElementRef.current && !isOffline && !synthActive) {
        audioElementRef.current.play().catch(() => {});
      }
    } else {
      nextTrack();
    }
  };

  const nextTrack = () => {
    if (playQueue.length === 0) {
      // Loop loop back to the first song if repeating all
      if (repeatMode === 'all') {
        const pool = TRACKS.filter(t => !isOffline || downloadedTrackIds.includes(t.id));
        if (pool.length > 0) {
          playTrack(pool[0]);
        }
      } else {
        setIsPlaying(false);
        stopSynthMelody();
      }
      return;
    }

    let next: Track;
    let index = 0;

    if (isShuffled) {
      index = Math.floor(Math.random() * playQueue.length);
      next = playQueue[index];
    } else {
      next = playQueue[0];
    }

    const newQueue = playQueue.filter((_, i) => i !== index);
    setPlayQueue(newQueue);
    playTrack(next, [next, ...newQueue]);
  };

  const prevTrack = () => {
    if (history.length > 1) {
      const prev = history[1]; // Index 0 is current playing
      setHistory(prevHistory => prevHistory.slice(1));
      playTrack(prev);
    } else {
      seek(0);
    }
  };

  const toggleShuffle = () => {
    setIsShuffled(prev => !prev);
  };

  const toggleRepeat = () => {
    setRepeatMode(prev => {
      if (prev === 'none') return 'all';
      if (prev === 'all') return 'one';
      return 'none';
    });
  };

  const changeQuality = (lvl: PlaybackQuality) => {
    setQuality(lvl);
  };

  const toggleOfflineMode = () => {
    const nextState = !isOffline;
    setIsOffline(nextState);
    setOfflineMode(nextState);

    // If suddenly offline, switch active playback to synthesis/offline nodes
    if (nextState) {
      if (isPlaying && currentTrack) {
        if (downloadedTrackIds.includes(currentTrack.id)) {
          // Play synth melody for download
          audioElementRef.current?.pause();
          startSynthMelody(currentTrack);
        } else {
          // Track is not cached! Stop.
          setIsPlaying(false);
          stopSynthMelody();
          setCurrentTrack(null);
        }
      }
    } else {
      // Switch back online
      stopSynthMelody();
      if (isPlaying && currentTrack) {
        const audio = audioElementRef.current;
        if (audio) {
          audio.src = currentTrack.audioUrl;
          audio.currentTime = currentTime;
          audio.play().catch(() => {
            // Callback synth
            startSynthMelody(currentTrack);
          });
        }
      }
    }
  };

  // Downloading mechanics
  const startDownload = async (trackId: string) => {
    const track = TRACKS.find(t => t.id === trackId);
    if (!track) return;

    setDownloadProgress(prev => ({ ...prev, [trackId]: 5 }));

    const success = await downloadTrack(trackId, track.audioUrl, (pct) => {
      setDownloadProgress(prev => ({ ...prev, [trackId]: pct }));
    });

    if (success) {
      setDownloadedTrackIds(prev => {
        const updated = [...prev];
        if (!updated.includes(trackId)) updated.push(trackId);
        return updated;
      });
      setTimeout(() => {
        setDownloadProgress(prev => {
          const updated = { ...prev };
          delete updated[trackId];
          return updated;
        });
      }, 1000);
    }
  };

  const deleteDownload = async (trackId: string) => {
    await deleteDownloadedTrack(trackId);
    setDownloadedTrackIds(prev => prev.filter(id => id !== trackId));
    
    // If playing this track currently in offline mode, we must stop playing
    if (isOffline && currentTrack?.id === trackId) {
      setIsPlaying(false);
      stopSynthMelody();
      setCurrentTrack(null);
    }
  };

  // Custom playlists manipulation
  const createNewPlaylist = async (name: string, description?: string): Promise<string> => {
    const newPlaylist: Playlist = {
      id: `custom-${Date.now()}`,
      name,
      description: description || 'No description provided.',
      coverUrl: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=400&auto=format&fit=crop&q=80',
      tracks: [],
      isCustom: true
    };

    const updated = [...customPlaylists, newPlaylist];
    setCustomPlaylists(updated);
    await savePlaylistToDb(newPlaylist);
    return newPlaylist.id;
  };

  const removePlaylist = async (id: string) => {
    const updated = customPlaylists.filter(p => p.id !== id);
    setCustomPlaylists(updated);
    await deletePlaylistFromDb(id);
  };

  const addTrackToPlaylist = async (playlistId: string, trackId: string) => {
    const target = customPlaylists.find(p => p.id === playlistId);
    const track = TRACKS.find(t => t.id === trackId);
    if (!target || !track) return;

    if (target.tracks.some(t => t.id === trackId)) return; // Already exists

    const updatedPlaylist = {
      ...target,
      tracks: [...target.tracks, track]
    };

    const updatedPlaylists = customPlaylists.map(p => p.id === playlistId ? updatedPlaylist : p);
    setCustomPlaylists(updatedPlaylists);
    await savePlaylistToDb(updatedPlaylist);
  };

  const removeTrackFromPlaylist = async (playlistId: string, trackId: string) => {
    const target = customPlaylists.find(p => p.id === playlistId);
    if (!target) return;

    const updatedPlaylist = {
      ...target,
      tracks: target.tracks.filter(t => t.id !== trackId)
    };

    const updatedPlaylists = customPlaylists.map(p => p.id === playlistId ? updatedPlaylist : p);
    setCustomPlaylists(updatedPlaylists);
    await savePlaylistToDb(updatedPlaylist);
  };

  // Queue manipulation
  const addToQueue = (track: Track) => {
    if (playQueue.some(t => t.id === track.id)) return;
    setPlayQueue(prev => [...prev, track]);
  };

  const removeFromQueue = (trackId: string) => {
    setPlayQueue(prev => prev.filter(t => t.id !== trackId));
  };

  const clearQueue = () => {
    setPlayQueue([]);
  };

  return (
    <AudioContext.Provider value={{
      isPlaying,
      currentTrack,
      currentTime,
      duration,
      volume,
      isMuted,
      repeatMode,
      isShuffled,
      quality,
      isOffline,
      downloadedTrackIds,
      downloadProgress,
      customPlaylists,
      playQueue,
      history,
      analyser: analyserRef.current,
      synthActive,
      playTrack,
      togglePlay,
      seek,
      changeVolume,
      toggleMute,
      nextTrack,
      prevTrack,
      toggleShuffle,
      toggleRepeat,
      changeQuality,
      toggleOfflineMode,
      startDownload,
      deleteDownload,
      createNewPlaylist,
      removePlaylist,
      addTrackToPlaylist,
      removeTrackFromPlaylist,
      addToQueue,
      removeFromQueue,
      clearQueue
    }}>
      {children}
    </AudioContext.Provider>
  );
};
