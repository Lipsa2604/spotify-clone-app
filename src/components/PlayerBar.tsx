import React, { useRef } from 'react';
import { useAudio } from '../context/AudioContext';
import {
  Play,
  Pause,
  SkipForward,
  SkipBack,
  Shuffle,
  Repeat,
  Volume2,
  VolumeX,
  Sparkles,
  ListMusic,
  Download,
  AlertCircle,
  FileCheck,
  Languages
} from 'lucide-react';

interface PlayerBarProps {
  showLyrics: boolean;
  setShowLyrics: (show: boolean) => void;
  showVisualizer: boolean;
  setShowVisualizer: (show: boolean) => void;
}

export const PlayerBar: React.FC<PlayerBarProps> = ({
  showLyrics,
  setShowLyrics,
  showVisualizer,
  setShowVisualizer
}) => {
  const {
    isPlaying,
    currentTrack,
    currentTime,
    duration,
    volume,
    isMuted,
    repeatMode,
    isShuffled,
    quality,
    downloadedTrackIds,
    downloadProgress,
    togglePlay,
    seek,
    changeVolume,
    toggleMute,
    nextTrack,
    prevTrack,
    toggleShuffle,
    toggleRepeat,
    changeQuality,
    startDownload,
    deleteDownload
  } = useAudio();

  const progressRef = useRef<HTMLDivElement | null>(null);

  // Format seconds to MM:SS
  const formatTime = (secs: number) => {
    if (isNaN(secs)) return '0:00';
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!progressRef.current || duration === 0) return;
    const rect = progressRef.current.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const width = rect.width;
    const percentage = Math.min(1, Math.max(0, clickX / width));
    seek(percentage * duration);
  };

  if (!currentTrack) {
    return (
      <div id="player-master-bar" className="h-20 bg-neutral-950 border-t border-neutral-900 px-6 flex items-center justify-between text-neutral-400 select-none z-50">
        <div className="flex items-center space-x-4">
          <div className="w-11 h-11 bg-neutral-900 rounded-lg flex items-center justify-center border border-neutral-800">
            <ListMusic className="w-5 h-5 text-neutral-600" />
          </div>
          <div>
            <p className="text-xs text-neutral-500">No active track selected</p>
            <p className="text-[10px] text-neutral-600">Select an artist or localized track to begin.</p>
          </div>
        </div>
        <div className="flex flex-col items-center flex-1 max-w-xl mx-8 font-sans">
          <div className="flex items-center space-x-6 mb-1">
            <button className="text-neutral-600 cursor-not-allowed"><Shuffle className="w-4 h-4" /></button>
            <button className="text-neutral-600 cursor-not-allowed"><SkipBack className="w-4 h-4" /></button>
            <button className="w-8 h-8 rounded-full bg-neutral-900 text-neutral-700 flex items-center justify-center cursor-not-allowed"><Play className="w-4 h-4 fill-neutral-700" /></button>
            <button className="text-neutral-600 cursor-not-allowed"><SkipForward className="w-4 h-4" /></button>
            <button className="text-neutral-600 cursor-not-allowed"><Repeat className="w-4 h-4" /></button>
          </div>
          <div className="w-full flex items-center space-x-2 text-[10px] text-neutral-600 font-mono">
            <span>0:00</span>
            <div className="flex-1 h-1 bg-neutral-900 rounded-full" />
            <span>0:00</span>
          </div>
        </div>
        <div className="w-64 hidden md:flex items-center justify-end space-x-3 text-neutral-600 text-xs">
          <Sparkles className="w-4 h-4" />
          <span>CD Master</span>
        </div>
      </div>
    );
  }

  const isDownloaded = downloadedTrackIds.includes(currentTrack.id);
  const percentDownloading = downloadProgress[currentTrack.id];

  return (
    <div id="player-master-bar" className="h-24 bg-[#0a0a0a] border-t border-neutral-900 px-4 md:px-6 flex items-center justify-between select-none fixed bottom-0 left-0 right-0 z-50 shadow-2xl">
      {/* Left side info block */}
      <div className="flex items-center space-x-3.5 w-1/4 min-w-[120px] max-w-[280px]">
        <div className="relative group shrink-0">
          <img
            src={currentTrack.coverUrl}
            alt={currentTrack.title}
            className="w-12 h-12 md:w-14 md:h-14 rounded-lg pointer-events-none object-cover shadow border border-neutral-800"
            referrerPolicy="no-referrer"
          />
          {isDownloaded && (
            <div className="absolute -top-1 -right-1 bg-rose-500 text-white p-0.5 rounded-full border border-black shadow" title="Stored Offline">
              <FileCheck className="w-2.5 h-2.5" />
            </div>
          )}
        </div>
        <div className="truncate">
          <h4 className="text-sm font-sans font-semibold text-white tracking-tight truncate hover:underline cursor-pointer">
            {currentTrack.title}
          </h4>
          <p className="text-xs text-zinc-400 hover:text-rose-400 hover:underline cursor-pointer truncate">
            {currentTrack.artistName}
          </p>
        </div>

        {/* Action icons download in-bar */}
        <div className="hidden lg:flex items-center pl-2">
          {percentDownloading !== undefined ? (
            <div className="flex flex-col items-center justify-center">
              <span className="text-[9px] font-mono font-bold text-rose-400">{percentDownloading}%</span>
              <div className="w-5 h-1 bg-zinc-800 rounded-full overflow-hidden mt-0.5">
                <div className="h-full bg-rose-400" style={{ width: `${percentDownloading}%` }} />
              </div>
            </div>
          ) : isDownloaded ? (
            <button
              id={`delete-download-inbar-${currentTrack.id}`}
              onClick={() => deleteDownload(currentTrack.id)}
              className="text-rose-400 hover:text-rose-500 p-1.5 rounded-full hover:bg-zinc-900 transition"
              title="Remove Offline Sync"
            >
              <FileCheck className="w-4 h-4" />
            </button>
          ) : (
            <button
              id={`download-inbar-${currentTrack.id}`}
              onClick={() => startDownload(currentTrack.id)}
              className="text-zinc-400 hover:text-rose-400 p-1.5 rounded-full hover:bg-zinc-900 transition"
              title="Save Offline"
            >
              <Download className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Center playback controller block */}
      <div className="flex flex-col items-center flex-1 max-w-xl px-4 font-sans">
        <div className="flex items-center space-x-6 mb-2">
          <button
            id="control-shuffle"
            onClick={toggleShuffle}
            className={`transition ${isShuffled ? 'text-rose-400 scale-110 drop-shadow-[0_0_10px_rgba(244,63,94,0.4)]' : 'text-zinc-400 hover:text-white'}`}
            title="Shuffle"
          >
            <Shuffle className="w-4 h-4" />
          </button>
          
          <button
            id="control-prev"
            onClick={prevTrack}
            className="text-zinc-400 hover:text-white transition active:scale-95"
            title="Previous"
          >
            <SkipBack className="w-5 h-5 fill-current" />
          </button>

          <button
            id="control-play-pause"
            onClick={togglePlay}
            className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center transition-all hover:scale-105 active:scale-95 hover:bg-rose-500 hover:text-white shadow-md transform"
            title={isPlaying ? 'Pause' : 'Play'}
          >
            {isPlaying ? (
              <Pause className="w-4 h-4 fill-current text-black" />
            ) : (
              <Play className="w-4 h-4 fill-current text-black translation-x-0.5 ml-0.5" />
            )}
          </button>

          <button
            id="control-next"
            onClick={nextTrack}
            className="text-zinc-400 hover:text-white transition active:scale-95"
            title="Next"
          >
            <SkipForward className="w-5 h-5 fill-current" />
          </button>

          <button
            id="control-repeat"
            onClick={toggleRepeat}
            className={`transition relative ${
              repeatMode !== 'none' 
                ? 'text-rose-400 scale-110 drop-shadow-[0_0_10px_rgba(244,63,94,0.4)]' 
                : 'text-zinc-400 hover:text-white'
            }`}
            title={`Repeat: ${repeatMode}`}
          >
            <Repeat className="w-4 h-4" />
            {repeatMode === 'one' && (
              <span className="absolute -top-1 -right-1.5 bg-rose-500 text-white font-sans font-bold leading-normal text-[8px] rounded-full px-0.5 scale-75">1</span>
            )}
          </button>
        </div>

        {/* Progress slider duration line */}
        <div className="w-full flex items-center space-x-3 text-xs text-zinc-400 font-mono">
          <span className="w-8 text-right">{formatTime(currentTime)}</span>
          
          <div
            ref={progressRef}
            onClick={handleProgressClick}
            className="flex-1 h-1.5 bg-zinc-850 rounded-full cursor-pointer relative group transition-all hover:h-2"
          >
            <div
              className="h-full bg-rose-500 rounded-full relative transition-all group-hover:bg-rose-400"
              style={{ width: `${(currentTime / (duration || 1)) * 100}%` }}
            >
              <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2.5 h-2.5 bg-white rounded-full opacity-0 group-hover:opacity-100 shadow transition-opacity" />
            </div>
          </div>

          <span className="w-8 text-left">{formatTime(duration)}</span>
        </div>
      </div>

      {/* Right control utilities block */}
      <div className="flex items-center justify-end space-x-3.5 w-1/4 min-w-[130px]">
        {/* Toggle waveform visualizer popup button */}
        <button
          id="btn-toggle-visualizer"
          onClick={() => setShowVisualizer(!showVisualizer)}
          className={`p-1.5 rounded-full hover:bg-zinc-900 transition ${showVisualizer ? 'text-rose-400 animate-pulse' : 'text-zinc-400 hover:text-white'}`}
          title="Toggle Screen Waveform Visualizer"
        >
          <Sparkles className="w-4.5 h-4.5" />
        </button>

        {/* Toggle Scrolling lyrics layout */}
        <button
          id="btn-toggle-lyrics"
          onClick={() => setShowLyrics(!showLyrics)}
          className={`p-1.5 rounded-full hover:bg-zinc-900 transition ${showLyrics ? 'text-rose-400' : 'text-zinc-400 hover:text-white'}`}
          title="Toggle Karaoke Syched Lyrics"
        >
          <Languages className="w-4.5 h-4.5" />
        </button>

        {/* Quality level drop pill selection */}
        <div className="relative group/quality">
          <span className="text-[9px] font-mono px-2 py-0.5 rounded-full bg-zinc-900 hover:bg-zinc-855 text-zinc-350 font-bold border border-zinc-800 tracking-wider cursor-pointer flex items-center space-x-1 uppercase">
            <span>{quality}</span>
          </span>
          {/* Dropdown float block on hover */}
          <div className="absolute bottom-full right-0 mb-2 w-32 bg-zinc-950 border border-zinc-800 rounded-xl shadow-2xl p-1 hidden group-hover/quality:block text-left text-xs z-50">
            <span className="px-2 py-1 text-[10px] uppercase font-mono text-zinc-500 block font-bold">Quality level</span>
            {(['standard', 'high', 'ultra'] as const).map((lvl) => (
              <button
                id={`btn-setquality-${lvl}`}
                key={lvl}
                onClick={() => changeQuality(lvl)}
                className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-[11px] capitalize hover:bg-zinc-900 text-left font-sans ${quality === lvl ? 'text-rose-400 bg-zinc-900/40 font-semibold' : 'text-zinc-400 hover:text-white'}`}
              >
                <span>{lvl}</span>
                {lvl === 'ultra' && <span className="bg-rose-950 text-rose-450 rounded px-1 text-[8px] font-bold">24-BIT</span>}
              </button>
            ))}
          </div>
        </div>

        {/* Volume section */}
        <div className="flex items-center space-x-2">
          <button
            id="btn-mute-toggle"
            onClick={toggleMute}
            className="text-zinc-400 hover:text-white hover:bg-zinc-900 rounded-full p-1.5 transition"
            title="Mute"
          >
            {isMuted ? (
              <VolumeX className="w-4.5 h-4.5 text-rose-500" />
            ) : (
              <Volume2 className="w-4.5 h-4.5 text-zinc-400 hover:text-white" />
            )}
          </button>
          
          <input
            id="volume-slider"
            type="range"
            min="0"
            max="1"
            step="0.05"
            value={isMuted ? 0 : volume}
            onChange={(e) => changeVolume(parseFloat(e.target.value))}
            className="w-16 md:w-20 accent-rose-500 h-1 bg-zinc-800 rounded-lg cursor-pointer hover:accent-rose-400"
            title="Volume Control"
          />
        </div>
      </div>
    </div>
  );
};
