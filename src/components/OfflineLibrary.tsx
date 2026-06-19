import React from 'react';
import { useAudio } from '../context/AudioContext';
import { TRACKS } from '../data/songs';
import {
  FolderLock,
  Wifi,
  WifiOff,
  Play,
  Trash2,
  ListMusic,
  Download,
  AlertTriangle,
  ServerCrash
} from 'lucide-react';

export const OfflineLibrary: React.FC = () => {
  const {
    isOffline,
    toggleOfflineMode,
    downloadedTrackIds,
    deleteDownload,
    playTrack,
    currentTrack,
    isPlaying
  } = useAudio();

  // Find actual Track structures
  const offlineTracks = TRACKS.filter(t => downloadedTrackIds.includes(t.id));

  const formatDuration = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  return (
    <div className="flex flex-col space-y-6">
      {/* Page Header */}
      <div className="flex items-center space-x-3.5">
        <div className="bg-rose-500/10 text-rose-500 p-2.5 rounded-xl border border-rose-500/20">
          <FolderLock className="w-6 h-6 animate-pulse" />
        </div>
        <div>
          <h2 className="text-2xl font-sans font-bold tracking-tight text-white">Offline Vault</h2>
          <p className="text-sm text-neutral-400">Manage locally downloaded tracks and simulate zero-network streaming states.</p>
        </div>
      </div>

      {/* Offline Mode Testing sandbox banner */}
      <div className="p-5 rounded-2xl bg-neutral-900 border border-neutral-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1 max-w-xl text-left">
          <div className="flex items-center space-x-2">
            <span className={`w-2.5 h-2.5 rounded-full ${isOffline ? 'bg-rose-500 animate-ping' : 'bg-emerald-500 animate-ping'}`} />
            <h3 className="font-semibold text-white flex items-center gap-1.5 text-sm md:text-base">
              {isOffline ? 'Offline Air-gapped Sandbox Active' : 'Hybrid Connectivity Mode Active'}
            </h3>
          </div>
          <p className="text-xs text-neutral-400 leading-relaxed">
            {isOffline 
              ? 'Excellent! You are simulated to be fully disconnected (airplane mode). You can ONLY play the tracks compiled in this vault. Click any track below to trigger high-fidelity synthesizer loops.'
              : 'You are linked to CDN delivery. Clicking the download icon on any track row below adds high-capacity audio arrays directly to your localized browser cache system.'}
          </p>
        </div>
        <button
          id="btn-offline-toggle-vault-dashboard"
          onClick={toggleOfflineMode}
          className={`flex items-center space-x-2 px-4 py-2.5 rounded-xl text-xs font-semibold uppercase tracking-wider transition font-mono ${
            isOffline 
              ? 'bg-emerald-500 text-black hover:bg-emerald-400 font-bold' 
              : 'bg-rose-600 text-white hover:bg-rose-500 font-bold'
          }`}
        >
          {isOffline ? (
            <>
              <Wifi className="w-4 h-4" />
              <span>Connect Network</span>
            </>
          ) : (
            <>
              <WifiOff className="w-4 h-4" />
              <span>Simulate Offline</span>
            </>
          )}
        </button>
      </div>

      {/* Main vault listing */}
      <div className="space-y-3 text-left">
        <h3 className="text-sm font-mono tracking-widest text-neutral-400 uppercase">
          Stored Tracks ({offlineTracks.length})
        </h3>

        {offlineTracks.length === 0 ? (
          <div className="p-12 rounded-2xl border border-dashed border-neutral-800 text-center flex flex-col items-center justify-center bg-neutral-900/10">
            <ServerCrash className="w-12 h-12 text-neutral-700 mb-3" />
            <h4 className="text-base font-sans font-semibold text-neutral-400">Offline Vault is Emptied</h4>
            <p className="text-xs text-neutral-500 max-w-md mt-1.5 leading-relaxed">
              Explore charts and click the circular <Download className="w-3 h-3 inline-block" /> download icon on any song. Cached assets compile in IndexedDB so they continue playing uninterrupted.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto rounded-xl border border-neutral-900 bg-neutral-900/30">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-neutral-900 text-neutral-500 font-semibold text-[10px] uppercase font-mono tracking-wider">
                  <th className="py-3 px-4">#</th>
                  <th className="py-3 px-4">Title</th>
                  <th className="py-3 px-4">Album</th>
                  <th className="py-3 px-4">Duration</th>
                  <th className="py-4 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {offlineTracks.map((track, idx) => {
                  const isCurrent = currentTrack?.id === track.id;
                  return (
                    <tr
                      key={track.id}
                      className={`border-b border-neutral-950/40 hover:bg-neutral-900/60 transition group ${
                        isCurrent ? 'bg-emerald-950/20' : ''
                      }`}
                    >
                      <td className="py-3.5 px-4 font-mono font-bold text-neutral-500 w-8">
                        {isCurrent && isPlaying ? (
                          <div className="flex items-end space-x-0.5 h-3.5 w-3.5 mb-1 animate-pulse">
                            <div className="w-0.5 bg-emerald-500 h-2 animate-bounce bounce-1" />
                            <div className="w-0.5 bg-emerald-500 h-3 animate-bounce bounce-2" style={{ animationDelay: '0.15s' }} />
                            <div className="w-0.5 bg-emerald-500 h-1 animate-bounce bounce-3" style={{ animationDelay: '0.3s' }} />
                          </div>
                        ) : (
                          <span>{idx + 1}</span>
                        )}
                      </td>
                      <td className="py-3.5 px-4">
                        <div className="flex items-center space-x-3">
                          <img
                            src={track.coverUrl}
                            className="w-10 h-10 rounded object-cover pointer-events-none shadow"
                            referrerPolicy="no-referrer"
                          />
                          <div>
                            <span className={`block font-sans font-semibold text-sm ${
                              isCurrent ? 'text-emerald-400' : 'text-white'
                            }`}>
                              {track.title}
                            </span>
                            <span className="block text-neutral-400 text-xs mt-0.5">
                              {track.artistName}
                            </span>
                          </div>
                        </div>
                      </td>
                      <td className="py-3.5 px-4 text-neutral-400 truncate text-sm">
                        {track.album}
                      </td>
                      <td className="py-3.5 px-4 text-neutral-400 font-mono text-xs">
                        {formatDuration(track.duration)}
                      </td>
                      <td className="py-3 px-4 text-right">
                        <div className="flex items-center justify-end space-x-2">
                          <button
                            id={`play-offline-${track.id}`}
                            onClick={() => playTrack(track, offlineTracks)}
                            className="flex items-center space-x-1.5 px-3 py-1.5 bg-white text-black active:scale-95 text-[11px] font-bold rounded-lg hover:bg-emerald-400 transition"
                          >
                            <Play className="w-3 h-3 fill-current" />
                            <span>Play</span>
                          </button>
                          <button
                            id={`delete-offline-${track.id}`}
                            onClick={() => deleteDownload(track.id)}
                            className="p-2 text-neutral-500 hover:text-rose-500 rounded-lg hover:bg-neutral-900 transition"
                            title="Delete Offline Copy"
                          >
                            <Trash2 className="w-4 h-4" />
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
      </div>

      {/* FAQs on offline integration */}
      <div className="p-5 rounded-xl border border-neutral-900 bg-neutral-950/20 text-left">
        <h4 className="font-sans font-bold text-white flex items-center space-x-2 mb-2 text-sm">
          <AlertTriangle className="w-4 h-4 text-emerald-500" />
          <span>Understanding Offline Systems</span>
        </h4>
        <ul className="list-disc leading-relaxed list-inside text-neutral-400 text-xs space-y-2">
          <li><strong>Offline Sandboxing:</strong> Restricts all assets back to IndexedDB. If a network trigger is attempted while Sandbox is toggled, it prevents connections and delegates sound synthesizers.</li>
          <li><strong>High-Fidelity Audio Simulation:</strong> Online streaming buffers lossless CD feeds. Saving a song locally simulates continuous file buffering. If browser storage becomes limited, the engine plays synchronized synthesizers on the MIDI node map.</li>
        </ul>
      </div>
    </div>
  );
};
