import React, { useEffect, useRef } from 'react';
import { useAudio } from '../context/AudioContext';
import { Music, Languages, Play } from 'lucide-react';

interface LyricsPaneProps {
  className?: string;
}

export const LyricsPane: React.FC<LyricsPaneProps> = ({ className = '' }) => {
  const { currentTrack, currentTime, seek, isPlaying } = useAudio();
  const activeLineRef = useRef<HTMLDivElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const lyrics = currentTrack?.lyrics || [];

  // Determine which is the current active line index
  let activeIndex = -1;
  for (let i = 0; i < lyrics.length; i++) {
    if (currentTime >= lyrics[i].time) {
      activeIndex = i;
    } else {
      break;
    }
  }

  // Smooth scroll centering the active lyric line
  useEffect(() => {
    if (activeLineRef.current && containerRef.current) {
      activeLineRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      });
    }
  }, [activeIndex]);

  const handleLineClick = (time: number) => {
    seek(time);
  };

  if (!currentTrack) {
    return (
      <div className={`bg-neutral-900 border border-neutral-800 rounded-xl p-6 flex flex-col items-center justify-center text-center ${className}`}>
        <Music className="w-10 h-10 text-neutral-600 mb-2 animate-bounce" />
        <p className="text-sm font-sans font-medium text-neutral-400">Synced Lyrics Board</p>
        <p className="text-xs text-neutral-600 mt-1">Play any track to view real-time timing-accurate scrolling lyrics.</p>
      </div>
    );
  }

  return (
    <div className={`bg-neutral-900 border border-neutral-800 rounded-xl p-4 flex flex-col h-full relative ${className}`}>
      {/* Pane header */}
      <div className="flex items-center justify-between pb-3 border-b border-neutral-800 mb-3">
        <div className="flex items-center space-x-2">
          <Languages className="w-4.5 h-4.5 text-emerald-500" />
          <h3 className="text-sm font-sans font-semibold text-white">Live Karaoke Lyrics</h3>
        </div>
        <span className="text-[9px] font-mono font-bold text-neutral-500 uppercase tracking-widest bg-neutral-950 px-2 py-0.5 rounded-full border border-neutral-800">
          Click row to seek
        </span>
      </div>

      {lyrics.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center text-center p-6 bg-neutral-950/40 rounded-lg">
          <Music className="w-8 h-8 text-neutral-700 mb-2" />
          <p className="text-xs text-neutral-500">Lyrics unavailable for this track</p>
          <p className="text-[10px] text-neutral-600 leading-relaxed mt-1">Streaming and synchronization credentials require premium global clearance.</p>
        </div>
      ) : (
        <div
          ref={containerRef}
          className="flex-1 overflow-y-auto space-y-4 px-2 py-8 scrollbar-thin scrollbar-thumb-neutral-800 rounded-lg bg-neutral-950/20"
          style={{ scrollMarginTop: '10%' }}
        >
          {lyrics.map((line, index) => {
            const isActive = index === activeIndex;
            const isPast = index < activeIndex;

            return (
              <div
                id={`lyric-line-${index}`}
                key={index}
                ref={isActive ? activeLineRef : null}
                onClick={() => handleLineClick(line.time)}
                className={`group cursor-pointer py-1 px-2.5 rounded-lg transition-all duration-300 text-left relative ${
                  isActive
                    ? 'text-white text-lg font-bold leading-snug scale-102 bg-neutral-800/40 border-l-4 border-emerald-500 shadow-md ml-1 py-2'
                    : isPast
                    ? 'text-neutral-500 text-sm hover:text-neutral-300'
                    : 'text-neutral-600 text-sm hover:text-neutral-300'
                }`}
              >
                {/* Floating click to sync icon */}
                <span className="absolute left-2 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 flex items-center justify-center bg-emerald-500 text-black rounded-full p-1 transition shadow w-6 h-6 -ml-8">
                  <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                </span>
                
                <span className="block font-sans select-none leading-relaxed">
                  {line.text}
                </span>

                {/* Subtle row timing display for visual precision */}
                <span className={`text-[9px] font-mono opacity-0 group-hover:opacity-100 transition absolute right-2.5 top-1/2 -translate-y-1/2 ${isActive ? 'text-emerald-400' : 'text-neutral-500'}`}>
                  {Math.floor(line.time / 60)}:{Math.floor(line.time % 60).toString().padStart(2, '0')}
                </span>
              </div>
            );
          })}
        </div>
      )}

      {/* Album summary overlay footer */}
      <div className="mt-3 pt-3 gap-3 border-t border-neutral-800 flex items-center bg-neutral-950/60 p-2 rounded-lg">
        <img
          src={currentTrack.coverUrl}
          className="w-8 h-8 rounded object-cover pointer-events-none"
          referrerPolicy="no-referrer"
        />
        <div className="truncate text-[11px] text-neutral-400">
          <span className="block font-semibold text-white truncate">{currentTrack.title}</span>
          <span className="block truncate">{currentTrack.album} • {currentTrack.releaseYear}</span>
        </div>
      </div>
    </div>
  );
};
