/**
 * Types and Interfaces for the Music Streaming Application
 */

export interface LyricLine {
  time: number; // in seconds
  text: string;
}

export interface Track {
  id: string;
  title: string;
  artistId: string;
  artistName: string;
  album: string;
  duration: number; // in seconds
  coverUrl: string;
  audioUrl: string; // fallback mp3 audio or synthesizer archetype
  synthPreset?: {
    type: 'synthwave' | 'bollywood' | 'indie' | 'pop' | 'ballad';
    tempo: number;
    notes: number[]; // frequencies or midi-style list
    patterns: string[];
  };
  lyrics: LyricLine[];
  plays: number;
  genre: string;
  releaseYear: string;
}

export interface Artist {
  id: string;
  name: string;
  bio: string;
  avatarUrl: string;
  followers: number;
  genres: string[];
}

export interface Playlist {
  id: string;
  name: string;
  description: string;
  coverUrl: string;
  tracks: Track[];
  isCustom?: boolean;
}

export interface Chart {
  id: string;
  name: string;
  region: 'global' | 'india' | 'usa' | 'uk';
  regionName: string;
  description: string;
  coverUrl: string;
  tracks: Track[];
}

export type PlaybackQuality = 'standard' | 'high' | 'ultra';
export type RepeatMode = 'none' | 'all' | 'one';

export interface PlaybackState {
  isPlaying: boolean;
  currentTrack: Track | null;
  currentTime: number;
  volume: number;
  isMuted: boolean;
  repeatMode: RepeatMode;
  isShuffled: boolean;
  quality: PlaybackQuality;
}
