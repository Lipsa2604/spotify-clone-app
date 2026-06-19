import React, { useEffect, useRef } from 'react';
import { useAudio } from '../context/AudioContext';

interface VisualizerProps {
  className?: string;
  variant?: 'bars' | 'wave' | 'circle';
}

export const Visualizer: React.FC<VisualizerProps> = ({ className = '', variant = 'bars' }) => {
  const { analyser, isPlaying, currentTrack, synthActive } = useAudio();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animationRef = useRef<number | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Handle high DPI screens
    const resizeCanvas = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * window.devicePixelRatio;
      canvas.height = rect.height * window.devicePixelRatio;
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    };

    resizeCanvas();
    const resizeObserver = new ResizeObserver(() => {
      resizeCanvas();
    });
    resizeObserver.observe(canvas);

    // Temp buffer for frequencies
    const bufferLength = analyser ? analyser.frequencyBinCount : 128;
    const dataArray = new Uint8Array(bufferLength);

    let phase = 0;

    const render = () => {
      const width = canvas.width / window.devicePixelRatio;
      const height = canvas.height / window.devicePixelRatio;

      // Clear with elegant translucent black background for glow trailing
      ctx.fillStyle = 'rgba(10, 10, 10, 0.25)';
      ctx.fillRect(0, 0, width, height);

      phase += 0.05;

      const tempo = currentTrack?.synthPreset?.tempo || 100;
      const tempoMultiplier = isPlaying ? (tempo / 60) * 1.5 : 0;

      if (analyser && isPlaying && !synthActive) {
        analyser.getByteFrequencyData(dataArray);
      } else {
        // Synthesise realistic frequency data mathematically if playing
        const numBars = dataArray.length;
        for (let i = 0; i < numBars; i++) {
          if (isPlaying) {
            // Mix sine functions to get lively bar heights
            const val1 = Math.sin(i * 0.15 + phase * tempoMultiplier);
            const val2 = Math.cos(i * 0.3 - phase * 0.8 * tempoMultiplier);
            const val3 = Math.sin(i * 0.08 + phase * 1.8 * tempoMultiplier);
            let combined = (val1 + val2 + val3) / 3;
            combined = Math.max(0, combined) * 220; // Scale to 0-255 range
            
            // Add some base noise and low-end bass focus
            const bassBoost = i < 5 ? 30 : 0;
            dataArray[i] = Math.min(255, combined + Math.random() * 8 + bassBoost);
          } else {
            // Decay state if paused
            dataArray[i] = Math.max(0, dataArray[i] - 4);
          }
        }
      }

      if (variant === 'bars') {
        // Classic responsive green gradient bars
        const barWidth = (width / dataArray.length) * 1.8;
        let x = 0;

        for (let i = 0; i < dataArray.length; i++) {
          const percent = dataArray[i] / 255;
          const barHeight = percent * height * 0.85;

          // Sleek Orange to Rose to Pink gradient
          const gradient = ctx.createLinearGradient(0, height, 0, height - barHeight);
          gradient.addColorStop(0, '#f97316'); // Sleek Orange
          gradient.addColorStop(0.5, '#f43f5e'); // Rose
          gradient.addColorStop(1, '#ec4899'); // Pink Accent

          ctx.fillStyle = gradient;
          
          // Draw rounded rectangle bars
          const r = Math.min(barWidth / 2, 4);
          const y = height - barHeight;
          
          ctx.beginPath();
          ctx.moveTo(x + r, y);
          ctx.lineTo(x + barWidth - r, y);
          ctx.quadraticCurveTo(x + barWidth, y, x + barWidth, y + r);
          ctx.lineTo(x + barWidth, height);
          ctx.lineTo(x, height);
          ctx.lineTo(x, y + r);
          ctx.quadraticCurveTo(x, y, x + r, y);
          ctx.closePath();
          ctx.fill();

          x += barWidth + 2;
          if (x > width) break;
        }
      } else if (variant === 'circle') {
        // Glowing circular audio core visualizer
        const centerX = width / 2;
        const centerY = height / 2;
        const baseRadius = Math.min(width, height) * 0.22;
        
        ctx.beginPath();
        const numPoints = 80;
        
        for (let i = 0; i < numPoints; i++) {
          const angle = (i / numPoints) * Math.PI * 2;
          const dataIndex = Math.floor((i / numPoints) * dataArray.length * 0.4);
          const percent = dataArray[dataIndex] / 255;
          const radialOffset = percent * baseRadius * 0.6;
          const r = baseRadius + radialOffset;
          
          const x = centerX + Math.cos(angle) * r;
          const y = centerY + Math.sin(angle) * r;
          
          if (i === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }
        ctx.closePath();
        
        const strokeGradient = ctx.createRadialGradient(centerX, centerY, baseRadius * 0.8, centerX, centerY, baseRadius * 1.6);
        strokeGradient.addColorStop(0, '#f43f5e'); // Rose
        strokeGradient.addColorStop(1, '#f97316'); // Orange
        
        ctx.strokeStyle = strokeGradient;
        ctx.lineWidth = 4;
        ctx.shadowBlur = 15;
        ctx.shadowColor = 'rgba(244, 63, 94, 0.5)';
        ctx.stroke();
        ctx.shadowBlur = 0; // Reset shadow

        // Subtle core ambient circle
        ctx.beginPath();
        ctx.arc(centerX, centerY, baseRadius * 0.95, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(30, 30, 30, 0.4)';
        ctx.fill();
      } else {
        // Smooth sine wave visualizer
        ctx.beginPath();
        ctx.lineWidth = 3;
        
        const gradient = ctx.createLinearGradient(0, 0, width, 0);
        gradient.addColorStop(0, '#f97316'); // Orange
        gradient.addColorStop(0.5, '#f43f5e'); // Rose
        gradient.addColorStop(1, '#ec4899'); // Pink

        ctx.strokeStyle = gradient;

        for (let i = 0; i < width; i++) {
          const dataIndex = Math.floor((i / width) * dataArray.length * 0.6);
          const percent = dataArray[dataIndex] / 255;
          const yOffset = (percent - 0.5) * height * 0.5;
          const y = height / 2 + Math.sin(i * 0.05 + phase * 1.5) * 10 + yOffset;

          if (i === 0) {
            ctx.moveTo(i, y);
          } else {
            ctx.lineTo(i, y);
          }
        }
        ctx.stroke();
      }

      animationRef.current = requestAnimationFrame(render);
    };

    render();

    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
      resizeObserver.disconnect();
    };
  }, [analyser, isPlaying, variant, currentTrack]);

  return (
    <div className={`relative bg-neutral-950 overflow-hidden rounded-xl border border-zinc-800 ${className}`}>
      <canvas ref={canvasRef} className="w-full h-full block" />
      <div className="absolute top-3 left-4 flex items-center space-x-2 bg-black/60 px-2.5 py-1 rounded-full border border-zinc-800">
        <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
        <span className="text-[10px] font-mono tracking-wider uppercase text-neutral-400">
          {synthActive ? 'LOCAL SYNTH SIGNAL' : 'HI-FI STREAM DECK'}
        </span>
      </div>
    </div>
  );
};
