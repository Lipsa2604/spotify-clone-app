import { useState } from 'react';
import { AudioProvider, useAudio } from './context/AudioContext';
import { Sidebar } from './components/Sidebar';
import { MainContent } from './components/MainContent';
import { PlayerBar } from './components/PlayerBar';
import { LyricsPane } from './components/LyricsPane';
import { Visualizer } from './components/Visualizer';
import { Sparkles, Music, X } from 'lucide-react';

function Dashboard() {
  const [activeSection, setActiveSection] = useState('discover');
  const [selectedPlaylistId, setSelectedPlaylistId] = useState<string | null>(null);
  const [showLyrics, setShowLyrics] = useState(true);
  const [showVisualizer, setShowVisualizer] = useState(true);
  
  const { currentTrack, synthActive } = useAudio();

  return (
    <div id="vibestream-layout" className="h-screen flex flex-col bg-[#09090b] font-sans text-zinc-100 select-none overflow-hidden pb-24 md:pb-24">
      {/* Top Main Compartment */}
      <div className="flex-1 flex overflow-hidden h-full">
        {/* Left Sidebar */}
        <Sidebar
          activeSection={activeSection}
          setActiveSection={setActiveSection}
          setSelectedPlaylistId={setSelectedPlaylistId}
        />

        {/* Center Main Stage scroll panel */}
        <main className="flex-1 flex flex-col overflow-hidden">
          <MainContent
            activeSection={activeSection}
            setActiveSection={setActiveSection}
            selectedPlaylistId={selectedPlaylistId}
            setSelectedPlaylistId={setSelectedPlaylistId}
          />
        </main>

        {/* Right Collapsible Utility Panels */}
        {(showLyrics || showVisualizer) && (
          <aside
            id="collapsible-right-drawer"
            className="hidden lg:flex w-80 bg-black/40 border-l border-zinc-900 flex-col p-4 space-y-4 overflow-y-auto shrink-0 transition-all duration-300"
          >
            {/* Header control handles */}
            <div className="flex items-center justify-between text-xs font-mono text-zinc-400 uppercase tracking-widest pb-1 border-b border-zinc-900">
              <span className="flex items-center space-x-1">
                <Sparkles className="w-3.5 h-3.5 text-rose-455 animate-pulse" />
                <span>Stream Telemetry</span>
              </span>
              <div className="flex items-center space-x-2">
                <button
                  id="btn-close-drawer-right"
                  onClick={() => {
                    setShowLyrics(false);
                    setShowVisualizer(false);
                  }}
                  className="text-neutral-500 hover:text-rose-500 p-0.5 rounded transition"
                  title="Collapse Panel"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Audio Wave Spectrograph Visualizer */}
            {showVisualizer && (
              <div className="space-y-2 text-left">
                <span className="text-[10px] font-mono tracking-widest text-neutral-500 uppercase">Interactive Spectrograh</span>
                <Visualizer variant="bars" className="h-36 w-full" />
              </div>
            )}

            {/* scrolling synced lyrics board */}
            {showLyrics && (
              <div className="flex-1 flex flex-col min-h-[300px]">
                <LyricsPane className="flex-1" />
              </div>
            )}
          </aside>
        )}
      </div>

      {/* Floating alert if synth node gets activated */}
      {synthActive && (
        <div id="synth-status-ticker" className="fixed bottom-28 right-6 max-w-sm bg-indigo-950/90 text-indigo-200 border border-indigo-800 rounded-xl px-4 py-3 shadow-2xl flex items-center space-x-3.5 animate-bounce z-50 text-left">
          <Music className="w-5 h-5 text-indigo-400 shrink-0 animate-spin" style={{ animationDuration: '4s' }} />
          <div>
            <p className="text-xs font-sans font-bold text-white">Local Synthesiser Engaged</p>
            <p className="text-[10px] leading-relaxed text-indigo-300">Rendering high-fidelity midi wave arrays locally in sandboxed offline buffers.</p>
          </div>
        </div>
      )}

      {/* Bottom Main Audio Player Bar */}
      <PlayerBar
        showLyrics={showLyrics}
        setShowLyrics={setShowLyrics}
        showVisualizer={showVisualizer}
        setShowVisualizer={setShowVisualizer}
      />
    </div>
  );
}

export default function App() {
  return (
    <AudioProvider>
      <Dashboard />
    </AudioProvider>
  );
}
