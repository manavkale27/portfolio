import { useCallback, useEffect, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

let audioCtx: AudioContext | null = null;
let soundEnabledGlobal = false;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (AudioCtx) audioCtx = new AudioCtx();
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function playEtherealChime(freq = 587.33, duration = 0.22, gainPeak = 0.035) {
  if (!soundEnabledGlobal) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = 'sine';
  osc.frequency.setValueAtTime(freq, now);
  osc.frequency.exponentialRampToValueAtTime(freq * 1.02, now + duration);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(gainPeak, now + 0.018);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + duration + 0.02);
}

const PENTATONIC_FREQS = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5];

export function playRandomHoverNote() {
  const f = PENTATONIC_FREQS[Math.floor(Math.random() * PENTATONIC_FREQS.length)];
  playEtherealChime(f, 0.2, 0.022);
}

export function SoundToggle() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    soundEnabledGlobal = enabled;
  }, [enabled]);

  const toggle = useCallback(() => {
    setEnabled((prev) => {
      const next = !prev;
      soundEnabledGlobal = next;
      if (next) {
        playEtherealChime(659.25, 0.35, 0.04);
      }
      return next;
    });
  }, []);

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={enabled ? 'Mute subtle UI sound effects' : 'Enable subtle UI sound effects'}
      title={enabled ? 'Sound FX: On' : 'Sound FX: Off'}
      className={`inline-flex h-9 items-center gap-1.5 rounded-full px-3 text-[11px] font-medium tracking-wider uppercase transition-all duration-200 active:scale-95 ${
        enabled
          ? 'border border-[#FFB703]/45 bg-[#FFB703]/15 text-[#FFB703]'
          : 'bg-black/30 text-[#B0C4DE] shadow-[inset_0_-4px_10px_rgba(0,0,0,0.45),0_4px_12px_rgba(0,0,0,0.28)] hover:bg-black/48 hover:text-[#F8F9FA]'
      }`}
    >
      {enabled ? (
        <>
          <Volume2 className="h-3.5 w-3.5" />
          <span className="hidden lg:inline">FX On</span>
        </>
      ) : (
        <>
          <VolumeX className="h-3.5 w-3.5" />
          <span className="hidden lg:inline">FX Off</span>
        </>
      )}
    </button>
  );
}
