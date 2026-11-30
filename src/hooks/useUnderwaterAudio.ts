import { useCallback, useEffect, useRef, useState } from 'react';

export function useUnderwaterAudio() {
  const [isPlaying, setIsPlaying] = useState(false);
  const ctxRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const pulseIntervalRef = useRef<number | null>(null);

  const stopAudio = useCallback(() => {
    if (pulseIntervalRef.current !== null) {
      window.clearInterval(pulseIntervalRef.current);
      pulseIntervalRef.current = null;
    }
    if (masterGainRef.current && ctxRef.current) {
      const now = ctxRef.current.currentTime;
      masterGainRef.current.gain.cancelScheduledValues(now);
      masterGainRef.current.gain.linearRampToValueAtTime(0.0001, now + 0.6);
    }
    setTimeout(() => {
      if (ctxRef.current && ctxRef.current.state !== 'closed') {
        ctxRef.current.close().catch(() => {});
      }
      ctxRef.current = null;
      masterGainRef.current = null;
    }, 650);
    setIsPlaying(false);
  }, []);

  const startAudio = useCallback(() => {
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new AudioCtx();
      ctxRef.current = ctx;

      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(0.0001, ctx.currentTime);
      masterGain.gain.exponentialRampToValueAtTime(0.18, ctx.currentTime + 1.6);
      masterGain.connect(ctx.destination);
      masterGainRef.current = masterGain;

      // Deep abyssal sub-drone
      const oscLow = ctx.createOscillator();
      oscLow.type = 'sine';
      oscLow.frequency.setValueAtTime(52, ctx.currentTime);
      const lowGain = ctx.createGain();
      lowGain.gain.setValueAtTime(0.28, ctx.currentTime);
      oscLow.connect(lowGain);
      lowGain.connect(masterGain);
      oscLow.start();

      // Subtle harmonic fifth
      const oscHarmonic = ctx.createOscillator();
      oscHarmonic.type = 'sine';
      oscHarmonic.frequency.setValueAtTime(78, ctx.currentTime);
      const harmGain = ctx.createGain();
      harmGain.gain.setValueAtTime(0.08, ctx.currentTime);
      oscHarmonic.connect(harmGain);
      harmGain.connect(masterGain);
      oscHarmonic.start();

      // Filtered deep ocean current (brownian-like filtered white noise)
      const bufferSize = ctx.sampleRate * 4;
      const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const output = noiseBuffer.getChannelData(0);
      let lastOut = 0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        output[i] = (lastOut + 0.02 * white) / 1.02;
        lastOut = output[i];
        output[i] *= 2.5;
      }

      const noise = ctx.createBufferSource();
      noise.buffer = noiseBuffer;
      noise.loop = true;

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(190, ctx.currentTime);
      filter.Q.setValueAtTime(1.2, ctx.currentTime);

      // Slow LFO modulating ocean current filter
      const lfo = ctx.createOscillator();
      lfo.type = 'sine';
      lfo.frequency.setValueAtTime(0.09, ctx.currentTime);
      const lfoGain = ctx.createGain();
      lfoGain.gain.setValueAtTime(75, ctx.currentTime);
      lfo.connect(lfoGain);
      lfoGain.connect(filter.frequency);
      lfo.start();

      const noiseGain = ctx.createGain();
      noiseGain.gain.setValueAtTime(0.42, ctx.currentTime);

      noise.connect(filter);
      filter.connect(noiseGain);
      noiseGain.connect(masterGain);
      noise.start();

      // Gentle occasional distant hydrophone sonar resonance
      const playDistantPing = () => {
        if (!ctxRef.current || !masterGainRef.current || ctxRef.current.state !== 'running') return;
        const now = ctxRef.current.currentTime;
        const pingOsc = ctxRef.current.createOscillator();
        const pingGain = ctxRef.current.createGain();
        pingOsc.type = 'sine';
        pingOsc.frequency.setValueAtTime(340 + Math.random() * 60, now);
        pingOsc.frequency.exponentialRampToValueAtTime(220, now + 2.4);

        pingGain.gain.setValueAtTime(0.0001, now);
        pingGain.gain.linearRampToValueAtTime(0.035, now + 0.15);
        pingGain.gain.exponentialRampToValueAtTime(0.0001, now + 2.8);

        pingOsc.connect(pingGain);
        pingGain.connect(masterGainRef.current);
        pingOsc.start(now);
        pingOsc.stop(now + 2.9);
      };

      pulseIntervalRef.current = window.setInterval(playDistantPing, 7500);
      setIsPlaying(true);
    } catch {
      setIsPlaying(false);
    }
  }, []);

  const toggleAudio = useCallback(() => {
    if (isPlaying) {
      stopAudio();
    } else {
      startAudio();
    }
  }, [isPlaying, startAudio, stopAudio]);

  useEffect(() => {
    return () => {
      if (pulseIntervalRef.current !== null) {
        window.clearInterval(pulseIntervalRef.current);
      }
      if (ctxRef.current && ctxRef.current.state !== 'closed') {
        ctxRef.current.close().catch(() => {});
      }
    };
  }, []);

  return { isPlaying, toggleAudio };
}
