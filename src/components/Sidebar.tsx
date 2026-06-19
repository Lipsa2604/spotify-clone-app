import React, { useState } from 'react';
import { useAudio } from '../context/AudioContext';
import {
  Music,
  Compass,
  FolderLock,
  Search,
  Plus,
  Wifi,
  WifiOff,
  Disc,
  FolderHeart,
  Trash2,
  Heart
} from 'lucide-react';

interface SidebarProps {
  activeSection: string;
  setActiveSection: (sec: string) => void;
  setSelectedPlaylistId: (id: string | null) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeSection,
  setActiveSection,
  setSelectedPlaylistId
}) => {
  const {
    isOffline,
    toggleOfflineMode,
    downloadedTrackIds,
    customPlaylists,
    createNewPlaylist,
    removePlaylist
  } = useAudio();

  const [playlistNameInput, setPlaylistNameInput] = useState('');
  const [showAddPlaylist, setShowAddPlaylist] = useState(false);

  const handleCreatePlaylist = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!playlistNameInput.trim()) return;

    try {
      const newId = await createNewPlaylist(playlistNameInput.trim());
      setPlaylistNameInput('');
      setShowAddPlaylist(false);
      
      // Open the new playlist details
      setSelectedPlaylistId(newId);
      setActiveSection('playlist-detail');
    } catch (e) {
      console.error(e);
    }
  };

  const navItems = [
    { id: 'discover', label: 'Explore & Charts', icon: Compass },
    { id: 'search', label: 'Search Music', icon: Search },
    { id: 'library', label: 'Offline Library', icon: FolderLock },
  ];

  return (
    <aside id="app-sidebar" className="w-64 bg-black flex flex-col h-full border-r border-zinc-800/50 text-zinc-300">
      {/* Brand logo header */}
      <div className="p-6 flex items-center space-x-3 border-b border-zinc-800/30">
        <div className="w-8 h-8 bg-gradient-to-tr from-rose-500 to-orange-400 rounded-full flex items-center justify-center shrink-0">
          <div className="w-3 h-3 bg-white rounded-sm rotate-45 animate-pulse"></div>
        </div>
        <div>
          <h1 className="text-lg font-sans font-bold tracking-tight text-white flex items-center">
            Vibe<span className="text-zinc-300 font-normal">Stream</span>
          </h1>
          <span className="text-[9px] font-mono tracking-wider font-bold text-rose-400 block uppercase">Hi-Fi Streaming</span>
        </div>
      </div>

      {/* Network toggle block */}
      <div className="px-4 py-3 mx-4 mt-4 bg-zinc-900/40 rounded-xl border border-zinc-800/40">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            {isOffline ? (
              <WifiOff className="w-4 h-4 text-orange-400 animate-pulse" />
            ) : (
              <Wifi className="w-4 h-4 text-rose-400 animate-pulse" />
            )}
            <span className="text-xs font-semibold text-zinc-200">
              {isOffline ? 'Offline Mode' : 'Online Mode'}
            </span>
          </div>
          <button
            id="offline-mode-btn"
            onClick={toggleOfflineMode}
            className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
              isOffline ? 'bg-orange-500' : 'bg-rose-500'
            }`}
          >
            <span
              className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                isOffline ? 'translate-x-4' : 'translate-x-0'
              }`}
            />
          </button>
        </div>
        <p className="text-[10px] text-zinc-400 mt-1.5 leading-relaxed">
          {isOffline 
            ? 'Playing high-fidelity synthetics. No data usage.' 
            : 'Streaming rich global CD quality buffers.'}
        </p>
      </div>

      {/* Main navigation links */}
      <div className="px-3 mt-6">
        <span className="px-4 text-[11px] font-mono tracking-widest text-zinc-500 uppercase block mb-2 font-bold">
          Menu
        </span>
        <nav className="space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            return (
              <button
                id={`nav-${item.id}`}
                key={item.id}
                onClick={() => {
                  setSelectedPlaylistId(null);
                  setActiveSection(item.id);
                }}
                className={`w-full flex items-center space-x-3 px-4 py-2.5 rounded-lg text-sm font-medium transition duration-150 ${
                  isActive
                    ? 'bg-zinc-900/70 text-rose-400 font-semibold shadow-inner border border-zinc-800/30'
                    : 'hover:bg-zinc-900/40 text-zinc-400 hover:text-white'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-rose-400' : 'text-zinc-500'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Playlists & Offline Lists */}
      <div className="flex-1 overflow-y-auto px-3 mt-6">
        <div className="flex items-center justify-between px-4 mb-2">
          <span className="text-[11px] font-mono tracking-widest text-zinc-500 uppercase block font-bold">
            Playlists
          </span>
          <button
            id="btn-show-add-playlist"
            onClick={() => setShowAddPlaylist(!showAddPlaylist)}
            className="text-zinc-400 hover:text-white hover:bg-zinc-900 rounded-full p-1 transition"
            title="Create Playlist"
          >
            <Plus className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Input slide drawer */}
        {showAddPlaylist && (
          <form onSubmit={handleCreatePlaylist} className="mx-2 mb-3 bg-zinc-900/80 p-2.5 rounded-lg border border-zinc-800">
            <input
              type="text"
              placeholder="Playlist name..."
              value={playlistNameInput}
              onChange={(e) => setPlaylistNameInput(e.target.value)}
              className="w-full text-xs bg-zinc-950 border border-zinc-800 rounded px-2 py-1.5 text-white focus:outline-none focus:border-rose-500/50 mb-2"
              autoFocus
            />
            <div className="flex items-center justify-end space-x-2">
              <button
                type="button"
                onClick={() => setShowAddPlaylist(false)}
                className="text-[10px] uppercase font-semibold text-zinc-400 hover:text-white px-2 py-1"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="text-[10px] uppercase font-bold bg-rose-500 hover:bg-rose-400 text-white px-2.5 py-1 rounded"
              >
                Save
              </button>
            </div>
          </form>
        )}

        <div className="space-y-1">
          {customPlaylists.map((p) => (
            <div
              key={p.id}
              className="group flex items-center justify-between rounded-lg px-4 py-2 text-sm hover:bg-zinc-900/30 transition"
            >
              <button
                id={`sidebar-playlist-${p.id}`}
                onClick={() => {
                  setSelectedPlaylistId(p.id);
                  setActiveSection('playlist-detail');
                }}
                className="flex-1 flex items-center space-x-2.5 text-left truncate text-zinc-400 hover:text-white"
              >
                <FolderHeart className="w-3.5 h-3.5 text-rose-500/70 shrink-0" />
                <span className="truncate">{p.name}</span>
                <span className="text-[10px] text-zinc-500">({p.tracks.length})</span>
              </button>
              <button
                id={`delete-playlist-${p.id}`}
                onClick={() => removePlaylist(p.id)}
                className="opacity-0 group-hover:opacity-100 p-1 text-zinc-500 hover:text-rose-500 rounded transition"
                title="Delete Playlist"
              >
                <Trash2 className="w-3 h-3" />
              </button>
            </div>
          ))}

          {customPlaylists.length === 0 && (
            <p className="text-xs text-zinc-500 px-4 py-2 italic">
              No custom playlists created.
            </p>
          )}
        </div>

        {/* Saved offline summary indicators */}
        <div className="mt-6 border-t border-zinc-900/50 pt-4">
          <div className="px-4 flex items-center justify-between text-[11px] font-mono tracking-widest text-[#a1a1aa] uppercase mb-2 font-bold">
            <span>OFFLINE ARCHIVE</span>
            <span className="bg-zinc-900 text-rose-400 px-1.5 py-0.5 rounded text-[10px] font-bold">
              {downloadedTrackIds.length}
            </span>
          </div>
          <div className="space-y-1">
            <button
               id="sidebar-cached-link"
               onClick={() => {
                 setSelectedPlaylistId(null);
                 setActiveSection('library');
               }}
               className="w-full flex items-center space-x-2 px-4 py-2 text-xs hover:bg-zinc-900/30 text-zinc-400 hover:text-white rounded-lg transition text-left"
            >
              <Heart className="w-3.5 h-3.5 text-rose-500" />
              <span className="font-medium">Downloaded Vault</span>
            </button>
          </div>
        </div>
      </div>

      {/* Sidebar Footer with system stats */}
      <div className="p-4 border-t border-zinc-900/50 bg-black text-[10px] text-zinc-500 font-mono flex flex-col space-y-1">
        <div className="flex justify-between">
          <span>Engine Status:</span>
          <span className="text-rose-400 font-bold uppercase">Active</span>
        </div>
        <div className="flex justify-between">
          <span>Local Cache:</span>
          <span className="text-zinc-400">{(downloadedTrackIds.length * 4.2).toFixed(1)} MB</span>
        </div>
      </div>
    </aside>
  );
};
