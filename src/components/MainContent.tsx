import React, { useState } from 'react';
import { useAudio } from '../context/AudioContext';
import { TRACKS, ARTISTS, LOCALIZED_CHARTS } from '../data/songs';
import { Artist, Track, Chart, Playlist } from '../types';
import { OfflineLibrary } from './OfflineLibrary';
import {
  Play,
  Download,
  FileCheck,
  Heart,
  TrendingUp,
  Search,
  Plus,
  Users,
  Compass,
  ArrowRight,
  Clock,
  PlusCircle,
  X,
  Music,
  CheckCircle,
  Radio,
  FileX
} from 'lucide-react';

interface MainContentProps {
  activeSection: string;
  setActiveSection: (sec: string) => void;
  selectedPlaylistId: string | null;
  setSelectedPlaylistId: (id: string | null) => void;
}

export const MainContent: React.FC<MainContentProps> = ({
  activeSection,
  setActiveSection,
  selectedPlaylistId,
  setSelectedPlaylistId
}) => {
  const {
    isPlaying,
    currentTrack,
    downloadedTrackIds,
    downloadProgress,
    playTrack,
    customPlaylists,
    addTrackToPlaylist,
    removeTrackFromPlaylist,
    startDownload,
    deleteDownload,
    togglePlay,
    isOffline
  } = useAudio();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedArtist, setSelectedArtist] = useState<Artist | null>(null);
  const [selectedChart, setSelectedChart] = useState<Chart | null>(null);
  const [playlistSearchQuery, setPlaylistSearchQuery] = useState('');

  // Localized time greeting
  const getGreeting = () => {
    const hours = new Date().getHours();
    if (hours < 12) return 'Good Morning ☀️';
    if (hours < 18) return 'Good Afternoon 🌤️';
    return 'Good Evening 🌙';
  };

  const formatDuration = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  const formatPlays = (num: number) => {
    if (num >= 1e9) return `${(num / 1e9).toFixed(2)}B`;
    if (num >= 1e6) return `${(num / 1e6).toFixed(1)}M`;
    if (num >= 1e3) return `${(num / 1e3).toFixed(0)}K`;
    return num.toString();
  };

  // Searching logic
  const filteredTracks = TRACKS.filter(track => {
    const term = searchQuery.toLowerCase();
    return (
      track.title.toLowerCase().includes(term) ||
      track.artistName.toLowerCase().includes(term) ||
      track.album.toLowerCase().includes(term) ||
      track.genre.toLowerCase().includes(term)
    );
  });

  const handleArtistClick = (artist: Artist) => {
    setSelectedArtist(artist);
    setSelectedChart(null);
    setSelectedPlaylistId(null);
    setActiveSection('artist-detail');
  };

  const handleChartClick = (chart: Chart) => {
    setSelectedChart(chart);
    setSelectedArtist(null);
    setSelectedPlaylistId(null);
    setActiveSection('chart-detail');
  };

  const currentCustomPlaylist = customPlaylists.find(p => p.id === selectedPlaylistId);

  return (
    <div id="main-content-scroll" className="flex-1 overflow-y-auto bg-gradient-to-b from-zinc-900/60 via-[#09090b] to-[#09090b] p-4 md:p-8 text-zinc-100 pb-32">
      {/* 1. DISCOVER / EXPLORE SECTION */}
      {activeSection === 'discover' && (
        <div className="space-y-8">
          {/* Hero Banner Grid */}
          <div className="relative h-64 md:h-72 rounded-3xl overflow-hidden bg-gradient-to-r from-orange-950 via-rose-900 to-zinc-950 border border-white/5 text-left group">
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1514525253361-bee24387052b?auto=format&fit=crop&q=80&w=1024')] opacity-25 mix-blend-overlay grayscale group-hover:scale-105 transition duration-1000"></div>
            <div className="relative h-full flex flex-col justify-center p-8 md:p-10">
              <span className="text-xs font-bold uppercase tracking-widest text-orange-400 mb-2">
                Verified Master Artist
              </span>
              <h1 className="text-4xl md:text-5xl font-black mb-3 text-white tracking-tight">
                Sabrina Carpenter
              </h1>
              <p className="text-zinc-300 max-w-lg text-xs md:text-sm mb-6 leading-relaxed line-clamp-2 font-medium">
                Fresh off the charts with 'Short n' Sweet', experience the high-fidelity spatial audio mix of the global phenomenon. Connect seamless Offline cache Vault for offline loops.
              </p>
              <div className="flex items-center gap-3">
                <button
                  id="btn-quick-play-first"
                  onClick={() => playTrack(TRACKS[0], TRACKS)}
                  className="bg-rose-500 text-white px-6 md:px-8 py-2.5 rounded-full font-bold text-xs md:text-sm hover:bg-rose-400 transition-colors flex items-center space-x-2 shadow-lg shadow-rose-950/20 active:scale-95"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>Play Featured Now</span>
                </button>
                <button
                  onClick={() => {
                    const artistTracks = TRACKS.filter(t => t.artistId === ARTISTS[0].id);
                    if (artistTracks.length > 0) playTrack(artistTracks[0], artistTracks);
                  }}
                  className="bg-white/10 backdrop-blur-md border border-white/10 px-6 md:px-8 py-2.5 rounded-full font-bold text-xs md:text-sm hover:bg-white/20 transition-all text-white"
                >
                  Follow
                </button>
              </div>
            </div>
          </div>

          {/* Requested Artists Highlights Bubble map */}
          <section className="space-y-4 text-left">
            <div className="flex items-center justify-between border-b border-zinc-800/20 pb-2">
              <h2 className="text-lg font-sans font-extrabold text-white tracking-tight uppercase">Featured Artists</h2>
              <span className="text-xs font-mono text-zinc-500">5 focus stars</span>
            </div>
            
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
              {ARTISTS.map((artist) => (
                <div
                  id={`artist-bubble-${artist.id}`}
                  key={artist.id}
                  onClick={() => handleArtistClick(artist)}
                  className="bg-zinc-950 hover:bg-zinc-900 border border-zinc-800/40 hover:border-zinc-700/60 p-4 rounded-2xl flex flex-col items-center text-center cursor-pointer transition duration-300 group shadow-sm"
                >
                  <div className="relative overflow-hidden rounded-full mb-3 shadow-lg group-hover:shadow-rose-500/10 transition duration-300 w-24 h-24 border border-zinc-800/30">
                    <img
                      src={artist.avatarUrl}
                      alt={artist.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500 pointer-events-none grayscale group-hover:grayscale-0"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition">
                      <div className="bg-rose-500 text-white p-2 rounded-full transform scale-90 group-hover:scale-100 transition shadow">
                        <Play className="w-4 h-4 fill-current ml-0.5" />
                      </div>
                    </div>
                  </div>
                  <h3 className="font-sans font-semibold text-zinc-100 tracking-tight group-hover:text-rose-400 transition text-sm truncate w-full">
                    {artist.name}
                  </h3>
                  <p className="text-[10px] text-zinc-500 mt-1 uppercase font-mono font-bold">
                    {formatPlays(artist.followers)} plays
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Localized global country charts dashboard */}
          <section className="space-y-4 text-left">
            <div className="flex items-center justify-between border-b border-zinc-800/20 pb-2">
              <div>
                <h2 className="text-lg font-sans font-extrabold text-white tracking-tight uppercase">Localized: Top charts</h2>
                <p className="text-xs text-zinc-400 mt-0.5">High-fidelity spatial audio favorites compiled by active region.</p>
              </div>
              <span className="text-xs font-mono text-zinc-500 font-bold">Updated Hourly</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {LOCALIZED_CHARTS.map((chart, idx) => {
                const colorMap = [
                  'text-rose-400',
                  'text-orange-400',
                  'text-sky-400',
                  'text-pink-400'
                ];
                const hoverAccent = colorMap[idx % colorMap.length];
                return (
                  <div
                    id={`chart-card-${chart.id}`}
                    key={chart.id}
                    onClick={() => handleChartClick(chart)}
                    className="bg-[#09090b] hover:bg-zinc-900 border border-zinc-800/50 p-5 rounded-2xl cursor-pointer transition duration-300 flex flex-col justify-between h-48 text-left group hover:border-rose-500/40 relative shadow-sm"
                  >
                    {/* Glowing background hint */}
                    <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-b from-rose-500/5 to-transparent rounded-full filter blur-xl opacity-0 group-hover:opacity-100 transition pointer-events-none" />

                    <div className="space-y-2">
                      <span className={`text-[10px] font-mono font-bold tracking-widest bg-zinc-900 ${hoverAccent} rounded-full px-2.5 py-0.5 uppercase border border-zinc-800`}>
                        {chart.regionName}
                      </span>
                      <h3 className="text-base font-sans font-extrabold text-white tracking-tight group-hover:text-rose-500 transition mt-1">
                        {chart.name}
                      </h3>
                      <p className="text-xs text-zinc-400 leading-normal line-clamp-2">
                        {chart.description}
                      </p>
                    </div>

                    <div className="flex items-center justify-between mt-4">
                      <span className="text-[10px] font-mono text-zinc-500 font-bold">
                        {chart.tracks.length} CD tracks
                      </span>
                      <div className="bg-zinc-900 text-zinc-400 p-2 rounded-full group-hover:bg-rose-500 group-hover:text-white hover:scale-105 transition active:scale-95">
                        <ArrowRight className="w-3.5 h-3.5" />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Quick mix recommendations section */}
          <section className="space-y-4 text-left">
            <h2 className="text-xl font-sans font-bold text-white tracking-tight">Today's Trending Mix</h2>
            <div className="overflow-x-auto rounded-xl border border-neutral-900 bg-neutral-900/10">
              <div className="min-w-[620px]">
                {TRACKS.slice(0, 5).map((track, idx) => {
                  const isCurrent = currentTrack?.id === track.id;
                  const isDownloaded = downloadedTrackIds.includes(track.id);
                  const progressPct = downloadProgress[track.id];

                  return (
                    <div
                      id={`trending-mix-${track.id}`}
                      key={track.id}
                      className={`flex items-center justify-between p-3 border-b border-zinc-950/40 hover:bg-zinc-900/40 transition group ${
                        isCurrent ? 'bg-rose-950/20' : ''
                      }`}
                    >
                      <div className="flex items-center space-x-4 w-1/3 min-w-[200px]">
                        <span className="w-5 text-zinc-500 font-mono font-bold">{idx + 1}</span>
                        <img
                          src={track.coverUrl}
                          className="w-10 h-10 rounded object-cover pointer-events-none"
                          referrerPolicy="no-referrer"
                        />
                        <div className="truncate">
                          <span className={`block font-sans font-semibold text-sm truncate ${
                            isCurrent ? 'text-rose-400 font-bold' : 'text-white'
                          }`}>
                            {track.title}
                          </span>
                          <span className="block text-xs text-zinc-400 truncate">{track.artistName}</span>
                        </div>
                      </div>

                      <span className="text-xs text-zinc-400 w-1/4 truncate">{track.album}</span>
                      <span className="text-[11px] font-mono text-zinc-500 w-16">{formatPlays(track.plays)} plays</span>

                      <div className="flex items-center space-x-2">
                        {progressPct !== undefined ? (
                          <span className="text-[10px] font-mono text-rose-400">{progressPct}%</span>
                        ) : isDownloaded ? (
                          <button
                            onClick={() => deleteDownload(track.id)}
                            className="text-rose-400 hover:text-rose-500 bg-zinc-950 p-1.5 rounded-full"
                            title="Cached Offline. Click to delete"
                          >
                            <FileCheck className="w-3.5 h-3.5" />
                          </button>
                        ) : (
                          <button
                            onClick={() => startDownload(track.id)}
                            className="text-zinc-500 hover:text-white bg-zinc-950 p-1.5 rounded-full"
                            title="Save Offline"
                          >
                            <Download className="w-3.5 h-3.5" />
                          </button>
                        )}
                        <button
                          id={`play-trending-${track.id}`}
                          onClick={() => playTrack(track, TRACKS)}
                          className="bg-white hover:bg-rose-500 hover:text-white text-black p-2 rounded-full font-bold transform hover:scale-105 active:scale-95 transition"
                          title="Instantly Play"
                        >
                          <Play className="w-3 h-3 fill-current ml-0.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        </div>
      )}

      {/* 2. MUSIC SEARCH CONSOLE */}
      {activeSection === 'search' && (
        <div className="space-y-6">
          <div className="flex items-center space-x-3 text-left">
            <div className="bg-rose-950/40 text-rose-400 p-2.5 rounded-xl border border-rose-900/30">
              <Search className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-2xl font-sans font-bold tracking-tight text-white">Smart Music Locator</h2>
              <p className="text-sm text-neutral-400">Search for tracks by title, lyrics, genre, or specific artists.</p>
            </div>
          </div>

          {/* Search dynamic box */}
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-500" />
            <input
              id="global-music-search-input"
              type="text"
              placeholder="What do you want to play today? ..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-zinc-900/60 border border-zinc-800 text-sm py-3.5 pl-12 pr-4 rounded-2xl focus:outline-none focus:border-rose-500/50 text-white focus:ring-1 focus:ring-rose-500/20"
            />
          </div>

          <div className="space-y-3.5 text-left">
            <h3 className="text-xs font-mono tracking-widest text-neutral-400 uppercase">
              Search Results ({filteredTracks.length})
            </h3>

            {filteredTracks.length === 0 ? (
              <div className="p-12 text-center bg-neutral-900/20 rounded-xl border border-neutral-800">
                <p className="text-sm text-neutral-500">No tracks match your query.</p>
                <p className="text-[11px] text-neutral-600 mt-1">Try spelling Weekend as Weeknd or try looking for Sabrina.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {filteredTracks.map((track) => {
                  const isCurrent = currentTrack?.id === track.id;
                  const isDownloaded = downloadedTrackIds.includes(track.id);
                  const progressPct = downloadProgress[track.id];

                  return (
                    <div
                      id={`search-track-${track.id}`}
                      key={track.id}
                      className={`p-3 rounded-xl border border-zinc-800 bg-zinc-900/30 hover:bg-zinc-900 hover:border-zinc-700/60 transition flex items-center justify-between group ${
                        isCurrent ? 'border-rose-500/30 bg-rose-950/10' : ''
                      }`}
                    >
                      <div className="flex items-center space-x-3 truncate">
                        <img
                          src={track.coverUrl}
                          className="w-11 h-11 rounded object-cover pointer-events-none"
                          referrerPolicy="no-referrer"
                        />
                        <div className="truncate">
                          <span className={`block font-sans font-semibold text-sm truncate ${
                            isCurrent ? 'text-rose-400' : 'text-white'
                          }`}>
                            {track.title}
                          </span>
                          <span className="block text-xs text-neutral-400 truncate">{track.artistName}</span>
                          <span className="text-[10px] bg-neutral-950 border border-neutral-800/80 text-neutral-500 rounded px-1.5 py-0.5 mt-1 inline-block uppercase font-mono font-bold tracking-wider">{track.genre}</span>
                        </div>
                      </div>

                      <div className="flex items-center space-x-2">
                        {/* Download button */}
                        {progressPct !== undefined ? (
                          <span className="text-[9px] font-mono text-rose-400">{progressPct}%</span>
                        ) : isDownloaded ? (
                          <button
                            onClick={() => deleteDownload(track.id)}
                            className="text-rose-400 hover:text-rose-500 bg-zinc-950 p-1.5 rounded-full"
                            title="Stored Offline"
                          >
                            <FileCheck className="w-3.5 h-3.5" />
                          </button>
                        ) : (
                          <button
                            onClick={() => startDownload(track.id)}
                            className="text-neutral-500 hover:text-white bg-neutral-950 p-1.5 rounded-full"
                            title="Save Offline"
                          >
                            <Download className="w-3.5 h-3.5" />
                          </button>
                        )}

                        {/* Add to playlist quick picker dropdown */}
                        <div className="relative group/add">
                          <button
                            className="text-neutral-400 hover:text-white bg-neutral-950 p-1.5 rounded-full"
                            title="Add to Playlist"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                          {/* Lists custom playlists */}
                          <div className="absolute right-0 top-full mt-1 bg-neutral-950 border border-neutral-800 p-1 rounded-lg w-40 shadow-2xl hidden group-hover/add:block text-left text-[11px] z-50">
                            <span className="px-2 py-1 text-[9px] text-neutral-500 uppercase font-mono font-bold">Curate Playlist</span>
                            {customPlaylists.map(cp => (
                              <button
                                key={cp.id}
                                onClick={() => addTrackToPlaylist(cp.id, track.id)}
                                className="w-full flex items-center justify-between px-2 py-1.5 hover:bg-neutral-900 rounded font-medium text-neutral-300 hover:text-white truncate"
                              >
                                <span>{cp.name}</span>
                                <PlusCircle className="w-3 h-3 text-neutral-500 shrink-0" />
                              </button>
                            ))}
                            {customPlaylists.length === 0 && (
                              <span className="block px-2 py-1.5 text-neutral-500 italic">No playlists</span>
                            )}
                          </div>
                        </div>

                        {/* Instant play */}
                        <button
                          id={`play-searched-${track.id}`}
                          onClick={() => playTrack(track, filteredTracks)}
                          className="bg-white hover:bg-rose-500 hover:text-white text-black p-2 rounded-full font-bold active:scale-95 transition flex items-center justify-center shadow"
                        >
                          <Play className="w-3 h-3 fill-current ml-0.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}

      {/* 3. HARDWARE CAPTED OFFLINE VAULT LIBRARY */}
      {activeSection === 'library' && (
        <OfflineLibrary />
      )}

      {/* 4. ARTIST PROFILE SCREEN */}
      {activeSection === 'artist-detail' && selectedArtist && (
        <div className="space-y-6">
          {/* Header Banner */}
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-neutral-800/80 to-neutral-950 p-6 md:p-10 border border-neutral-800 flex flex-col md:flex-row items-center gap-6 text-left">
            <div className="absolute top-0 right-0 w-80 h-full bg-gradient-to-l from-emerald-500/5 to-transparent filter blur-3xl opacity-60 pointer-events-none" />

            <img
              src={selectedArtist.avatarUrl}
              alt={selectedArtist.name}
              className="w-28 h-28 md:w-36 md:h-36 rounded-full object-cover shadow-2xl border border-neutral-700 pointer-events-none"
              referrerPolicy="no-referrer"
            />
            <div className="space-y-3 max-w-xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="bg-rose-950 text-rose-400 font-mono text-[9px] font-bold px-2.5 py-0.5 rounded-full uppercase border border-rose-900/30">
                  Verified Artist
                </span>
                {selectedArtist.genres.map(g => (
                  <span key={g} className="bg-zinc-900 border border-zinc-800 text-[9px] text-zinc-400 uppercase rounded-full px-2 py-0.5 font-mono">{g}</span>
                ))}
              </div>
              <h2 className="text-3xl md:text-5xl font-sans font-black tracking-tight text-white">
                {selectedArtist.name}
              </h2>
              <p className="text-xs md:text-sm text-zinc-300 leading-relaxed font-sans font-medium">
                {selectedArtist.bio}
              </p>
              <div className="flex items-center space-x-6 text-xs text-zinc-400 font-mono">
                <span className="flex items-center space-x-1.5"><Users className="w-3.5 h-3.5 text-rose-400" /> <span>{selectedArtist.followers.toLocaleString()} monthly listeners</span></span>
              </div>
            </div>
          </div>

          {/* List of their songs */}
          <div className="space-y-3 text-left">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-mono tracking-widest text-neutral-400 uppercase">
                Tracks catalog
              </h3>
              <button
                id="btn-playall-artist"
                onClick={() => {
                  const artistTracks = TRACKS.filter(t => t.artistId === selectedArtist.id);
                  if (artistTracks.length > 0) playTrack(artistTracks[0], artistTracks);
                }}
                className="bg-rose-500 text-white px-4 py-1.5 rounded-full font-bold text-xs tracking-tight hover:bg-rose-450 transition"
              >
                Play All Catalog
              </button>
            </div>

            <div className="overflow-x-auto rounded-xl border border-neutral-900 bg-neutral-900/20">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-neutral-900 text-neutral-500 font-semibold text-[10px] uppercase font-mono tracking-wider">
                    <th className="py-3 px-4">#</th>
                    <th className="py-3 px-4">Title</th>
                    <th className="py-3 px-4">Album</th>
                    <th className="py-3 px-4">Plays</th>
                    <th className="py-3 px-4">Duration</th>
                    <th className="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {TRACKS.filter(t => t.artistId === selectedArtist.id).map((track, idx) => {
                    const isCurrent = currentTrack?.id === track.id;
                    const isDownloaded = downloadedTrackIds.includes(track.id);
                    const progressPct = downloadProgress[track.id];

                    return (
                      <tr
                        key={track.id}
                        className={`border-b border-neutral-950/40 hover:bg-neutral-900/60 transition group ${
                          isCurrent ? 'bg-emerald-950/20' : ''
                        }`}
                      >
                        <td className="py-3.5 px-4 font-mono text-zinc-500 w-8 font-bold">
                          {isCurrent && isPlaying ? (
                            <div className="flex items-end space-x-0.5 h-3 w-3 mb-1">
                              <div className="w-0.5 bg-rose-500 h-2 animate-bounce" />
                              <div className="w-0.5 bg-rose-500 h-3 animate-bounce" style={{ animationDelay: '0.15s' }} />
                              <div className="w-0.5 bg-rose-500 h-1 animate-bounce" style={{ animationDelay: '0.3s' }} />
                            </div>
                          ) : (
                            <span>{idx + 1}</span>
                          )}
                        </td>
                        <td className="py-3.5 px-4">
                          <div className="flex items-center space-x-3.5">
                            <img
                              src={track.coverUrl}
                              className="w-10 h-10 rounded object-cover pointer-events-none"
                              referrerPolicy="no-referrer"
                            />
                            <div>
                              <span className={`block font-sans font-semibold text-sm ${isCurrent ? 'text-rose-400' : 'text-white'}`}>
                                {track.title}
                              </span>
                              <span className="block text-[10px] font-mono uppercase bg-zinc-950 text-zinc-500 border border-zinc-800 px-1 py-0.2 mt-0.5 rounded w-fit">{track.genre}</span>
                            </div>
                          </div>
                        </td>
                        <td className="py-3.5 px-4 text-neutral-400 text-sm">
                          {track.album}
                        </td>
                        <td className="py-3.5 px-4 text-neutral-400 text-xs font-mono">
                          {track.plays.toLocaleString()}
                        </td>
                        <td className="py-3.5 px-4 text-neutral-400 font-mono text-xs">
                          {formatDuration(track.duration)}
                        </td>
                        <td className="py-3.5 px-4 text-right">
                          <div className="flex items-center justify-end space-x-2">
                            {progressPct !== undefined ? (
                              <span className="text-[10px] font-mono text-rose-400">{progressPct}%</span>
                            ) : isDownloaded ? (
                              <button
                                onClick={() => deleteDownload(track.id)}
                                className="text-rose-500 hover:text-rose-600 p-1.5"
                                title="Cached Offline"
                              >
                                <FileCheck className="w-4 h-4" />
                              </button>
                            ) : (
                              <button
                                onClick={() => startDownload(track.id)}
                                className="text-zinc-500 hover:text-white p-1.5"
                                title="Save Offline"
                              >
                                <Download className="w-4 h-4" />
                              </button>
                            )}

                            <button
                              id={`play-artist-track-${track.id}`}
                              onClick={() => {
                                const artistTracks = TRACKS.filter(t => t.artistId === selectedArtist.id);
                                playTrack(track, artistTracks);
                              }}
                              className="bg-white hover:bg-rose-500 hover:text-white text-black px-2.5 py-1.5 rounded-lg font-bold text-[11px] active:scale-95 transition flex items-center space-x-1"
                            >
                              <Play className="w-3 h-3 fill-current" />
                              <span>Play</span>
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* 5. LOCALIZED COUNTRY CHART SCREEN */}
      {activeSection === 'chart-detail' && selectedChart && (
        <div className="space-y-6">
          {/* Header Card */}
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-rose-950/40 to-zinc-950 p-6 md:p-10 border border-zinc-800 flex flex-col md:flex-row items-center gap-6 text-left">
            <div className="absolute top-0 right-0 w-80 h-full bg-gradient-to-l from-rose-500/10 to-transparent filter blur-3xl opacity-60 pointer-events-none" />

            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-zinc-800 w-28 h-28 md:w-36 md:h-36">
              <img
                src={selectedChart.coverUrl}
                alt={selectedChart.name}
                className="w-full h-full object-cover pointer-events-none"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                <TrendingUp className="w-10 h-10 text-rose-400" />
              </div>
            </div>

            <div className="space-y-3 max-w-xl">
              <span className="bg-rose-950 text-rose-400 font-mono text-[9px] font-bold px-2.5 py-0.5 rounded-full uppercase border border-rose-900/40">
                Official Localized Standings
              </span>
              <h2 className="text-3xl md:text-5xl font-sans font-black tracking-tight text-white leading-tight">
                {selectedChart.name}
              </h2>
              <p className="text-xs md:text-sm text-neutral-300 leading-relaxed font-sans">
                {selectedChart.description}
              </p>
              <div className="flex items-center space-x-6 text-xs text-neutral-400 font-mono pt-1">
                <span className="bg-neutral-900 border border-neutral-800 px-2 py-0.5 rounded uppercase font-bold text-neutral-300">{selectedChart.regionName}</span>
                <span>{selectedChart.tracks.length} localized songs</span>
              </div>
            </div>
          </div>

          {/* Table List of entries */}
          <div className="space-y-3 text-left">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono tracking-widest text-neutral-500 uppercase">STANDINGS</span>
              <button
                id="btn-playall-chart"
                onClick={() => {
                  if (selectedChart.tracks.length > 0) playTrack(selectedChart.tracks[0], selectedChart.tracks);
                }}
                className="bg-rose-500 text-white px-4 py-1.5 rounded-full font-bold text-xs tracking-tight hover:bg-rose-450 transition"
              >
                Play Complete Chart
              </button>
            </div>

            <div className="overflow-x-auto rounded-xl border border-neutral-900 bg-neutral-900/20">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-neutral-900 text-neutral-500 font-semibold text-[10px] uppercase font-mono tracking-wider">
                    <th className="py-3 px-4">Rank</th>
                    <th className="py-3 px-4">Title</th>
                    <th className="py-3 px-4">Artist</th>
                    <th className="py-3 px-4">Album</th>
                    <th className="py-3 px-4">Length</th>
                    <th className="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {selectedChart.tracks.map((track, idx) => {
                    const isCurrent = currentTrack?.id === track.id;
                    const isDownloaded = downloadedTrackIds.includes(track.id);
                    const progressPct = downloadProgress[track.id];

                    return (
                      <tr
                        key={track.id}
                        className={`border-b border-neutral-950/40 hover:bg-neutral-900/60 transition group ${
                          isCurrent ? 'bg-emerald-950/20' : ''
                        }`}
                      >
                        <td className="py-3.5 px-4 font-mono text-neutral-400 w-12 font-bold text-sm text-center">
                          {idx + 1}
                        </td>
                        <td className="py-3.5 px-4">
                          <div className="flex items-center space-x-3.5">
                            <img
                              src={track.coverUrl}
                              className="w-10 h-10 rounded object-cover pointer-events-none"
                              referrerPolicy="no-referrer"
                            />
                            <div>
                              <span className={`block font-sans font-semibold text-sm ${isCurrent ? 'text-rose-400 font-bold' : 'text-white'}`}>
                                {track.title}
                              </span>
                              <span className="block text-[10px] uppercase font-mono text-neutral-500 mt-0.5">{track.genre}</span>
                            </div>
                          </div>
                        </td>
                        <td className="py-3.5 px-4 text-white text-sm font-sans font-medium">
                          {track.artistName}
                        </td>
                        <td className="py-3.5 px-4 text-neutral-400 text-sm">
                          {track.album}
                        </td>
                        <td className="py-3.5 px-4 text-neutral-400 font-mono text-xs">
                          {formatDuration(track.duration)}
                        </td>
                        <td className="py-3.5 px-4 text-right">
                          <div className="flex items-center justify-end space-x-2">
                            {progressPct !== undefined ? (
                              <span className="text-[10px] font-mono text-rose-400">{progressPct}%</span>
                            ) : isDownloaded ? (
                              <button
                                onClick={() => deleteDownload(track.id)}
                                className="text-rose-500 hover:text-rose-605 p-1.5"
                                title="Cached Offline"
                              >
                                <FileCheck className="w-4 h-4" />
                              </button>
                            ) : (
                              <button
                                onClick={() => startDownload(track.id)}
                                className="text-zinc-500 hover:text-white p-1.5"
                                title="Save Offline"
                              >
                                <Download className="w-4 h-4" />
                              </button>
                            )}

                            <button
                              id={`play-chart-track-${track.id}`}
                              onClick={() => playTrack(track, selectedChart.tracks)}
                              className="bg-white hover:bg-rose-500 hover:text-white text-black px-2.5 py-1.5 rounded-lg font-bold text-[11px] active:scale-95 transition flex items-center space-x-1"
                            >
                              <Play className="w-3 h-3 fill-current" />
                              <span>Play</span>
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* 6. CUSTOM PLAYLIST WORKSPACE */}
      {activeSection === 'playlist-detail' && currentCustomPlaylist && (
        <div className="space-y-6">
          {/* Header banner */}
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-neutral-800/60 to-neutral-950 p-6 md:p-10 border border-neutral-800 flex flex-col md:flex-row items-center gap-6 text-left">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-neutral-800 w-28 h-28 md:w-36 md:h-36 shrink-0 flex items-center justify-center bg-emerald-950/20 text-emerald-400 border-dashed">
              {currentCustomPlaylist.tracks.length > 0 ? (
                <img
                  src={currentCustomPlaylist.tracks[0].coverUrl}
                  alt={currentCustomPlaylist.name}
                  className="w-full h-full object-cover pointer-events-none animate-pulse"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <Music className="w-12 h-12" />
              )}
            </div>

            <div className="space-y-2 flex-grow">
              <span className="bg-purple-950 text-purple-400 font-mono text-[9px] font-bold px-2.5 py-0.5 rounded-full uppercase border border-purple-900 inline-block">
                Curated Playlist
              </span>
              <h2 className="text-3xl md:text-5xl font-sans font-black tracking-tight text-white leading-none">
                {currentCustomPlaylist.name}
              </h2>
              <p className="text-xs md:text-sm text-neutral-300 font-sans mt-1">
                {currentCustomPlaylist.description}
              </p>
              <p className="text-xs font-mono text-neutral-500 pt-1">
                {currentCustomPlaylist.tracks.length} songs compiled so far
              </p>
            </div>
          </div>

          {/* Playlist content or add items search helper */}
          <div className="space-y-6 text-left">
            <h3 className="text-xs font-mono tracking-widest text-neutral-400 uppercase">Compiled Playlist Songs</h3>

            {currentCustomPlaylist.tracks.length === 0 ? (
              <div className="p-8 rounded-2xl border border-dashed border-neutral-850 bg-neutral-950/40 text-center flex flex-col items-center justify-center">
                <Music className="w-10 h-10 text-neutral-700 mb-2" />
                <h4 className="text-sm font-sans font-semibold text-neutral-400">This Playlist is Vacant</h4>
                <p className="text-xs text-neutral-500 mt-1">Use the curation drawer below to search and compile tracks.</p>
              </div>
            ) : (
              <div className="overflow-x-auto rounded-xl border border-neutral-900 bg-neutral-900/20">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-neutral-900 text-neutral-500 font-semibold text-[10px] uppercase font-mono tracking-wider">
                      <th className="py-3 px-4">#</th>
                      <th className="py-3 px-4">Title</th>
                      <th className="py-3 px-4">Artist</th>
                      <th className="py-3 px-4">Album</th>
                      <th className="py-3 px-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {currentCustomPlaylist.tracks.map((track, idx) => {
                      const isCurrent = currentTrack?.id === track.id;
                      return (
                        <tr
                          key={track.id}
                          className={`border-b border-neutral-950/40 hover:bg-neutral-900/60 transition group ${
                            isCurrent ? 'bg-emerald-950/20' : ''
                          }`}
                        >
                          <td className="py-3 px-4 font-mono text-neutral-500 font-bold">{idx + 1}</td>
                          <td className="py-3 px-4">
                            <div className="flex items-center space-x-3">
                              <img src={track.coverUrl} className="w-8 h-8 rounded object-cover pointer-events-none" referrerPolicy="no-referrer" />
                              <span className={`font-sans font-semibold text-sm ${isCurrent ? 'text-emerald-400' : 'text-white'}`}>{track.title}</span>
                            </div>
                          </td>
                          <td className="py-3 px-4 text-neutral-300 text-sm">{track.artistName}</td>
                          <td className="py-3 px-4 text-neutral-400 text-sm">{track.album}</td>
                          <td className="py-3 px-4 text-right">
                            <div className="flex items-center justify-end space-x-1.5">
                              <button
                                id={`play-custom-playlist-track-${track.id}`}
                                onClick={() => playTrack(track, currentCustomPlaylist.tracks)}
                                className="bg-white hover:bg-emerald-400 text-black px-2.5 py-1.5 rounded text-[11px] font-bold transition flex items-center space-x-1"
                              >
                                <Play className="w-3 h-3 fill-current" />
                                <span>Play</span>
                              </button>
                              <button
                                id={`remove-custom-playlist-track-${track.id}`}
                                onClick={() => removeTrackFromPlaylist(currentCustomPlaylist.id, track.id)}
                                className="p-2 text-neutral-500 hover:text-rose-500 rounded"
                                title="Remove from Playlist"
                              >
                                <X className="w-4 h-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}

            {/* CURATOR TOOLBOX INSIDE PLAYLIST SCREEN */}
            <div className="p-5 rounded-2xl bg-neutral-900/40 border border-neutral-850 space-y-4">
              <div>
                <h4 className="text-sm font-sans font-bold text-white">Curator Assistant</h4>
                <p className="text-xs text-neutral-400">Search the catalog and insert tracks instantly into <strong className="text-emerald-400">{currentCustomPlaylist.name}</strong>.</p>
              </div>

              {/* Minimal filter bar */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-500" />
                <input
                  type="text"
                  placeholder="Filter and search songs instantly... "
                  value={playlistSearchQuery}
                  onChange={(e) => setPlaylistSearchQuery(e.target.value)}
                  className="w-full bg-neutral-950 border border-neutral-800 text-xs py-2.5 pl-10 pr-4 rounded-xl text-white focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div className="space-y-1 max-h-48 overflow-y-auto pr-1">
                {TRACKS.filter(t => {
                  const filter = playlistSearchQuery.toLowerCase();
                  return t.title.toLowerCase().includes(filter) || t.artistName.toLowerCase().includes(filter);
                }).map(track => {
                  const isCurrentInPl = currentCustomPlaylist.tracks.some(ct => ct.id === track.id);
                  return (
                    <div
                      key={track.id}
                      className="flex items-center justify-between p-2 hover:bg-neutral-950/60 rounded-xl transition border border-transparent hover:border-neutral-800"
                    >
                      <div className="flex items-center space-x-3.5 truncate">
                        <img src={track.coverUrl} className="w-8 h-8 rounded object-cover pointer-events-none" referrerPolicy="no-referrer" />
                        <div className="truncate">
                          <span className="block text-xs font-semibold text-white truncate">{track.title}</span>
                          <span className="block text-[10px] text-neutral-400 truncate">{track.artistName}</span>
                        </div>
                      </div>

                      {isCurrentInPl ? (
                        <span className="text-[10px] font-mono text-emerald-400 font-bold bg-emerald-950/60 px-2.5 py-1 rounded-full border border-emerald-900 flex items-center space-x-1 uppercase">
                          <CheckCircle className="w-3 h-3" />
                          <span>Compiled</span>
                        </span>
                      ) : (
                        <button
                          id={`curator-add-${track.id}`}
                          onClick={() => addTrackToPlaylist(currentCustomPlaylist.id, track.id)}
                          className="bg-neutral-850 hover:bg-emerald-500 hover:text-black py-1 px-3 text-[10px] rounded-lg text-neutral-300 font-bold tracking-tight transition"
                        >
                          Add track
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
