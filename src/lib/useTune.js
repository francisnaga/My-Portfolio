import { useCallback, useEffect, useRef, useState } from 'react';

/** Two tiny loops made in the browser, a stand-in for the lost music player. */
const STEP = 0.24;
export const TRACKS = [
  { name: 'attempt_one', notes: [392, 0, 523, 494, 392, 0, 330, 392, 440, 0, 587, 523, 440, 392, 330, 0] },
  { name: 'attempt_two', notes: [262, 330, 392, 330, 294, 370, 440, 370, 247, 294, 392, 294, 262, 330, 523, 0] },
];

export function useTune(active) {
  const [playing, setPlaying] = useState(false);
  const audio = useRef(null);
  const timer = useRef(0);
  const nodes = useRef([]);

  const silence = useCallback(() => {
    window.clearTimeout(timer.current);
    nodes.current.forEach((node) => node.stop());
    nodes.current = [];
  }, []);

  /** Browsers only allow sound after a tap or key press, so call this from one. */
  const prime = useCallback(() => {
    const Context = window.AudioContext || window.webkitAudioContext;
    if (!Context) return null;
    audio.current ||= new Context();
    audio.current.resume();
    return audio.current;
  }, []);

  const loop = useCallback(function play(index) {
    const ctx = audio.current;
    nodes.current = [];
    TRACKS[index].notes.forEach((frequency, i) => {
      if (!frequency) return;
      const at = ctx.currentTime + 0.05 + i * STEP;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'square';
      osc.frequency.value = frequency;
      gain.gain.setValueAtTime(0.045, at);
      gain.gain.exponentialRampToValueAtTime(0.001, at + STEP * 0.9);
      osc.connect(gain).connect(ctx.destination);
      osc.start(at);
      osc.stop(at + STEP);
      nodes.current.push(osc);
    });
    timer.current = window.setTimeout(() => play(index), TRACKS[index].notes.length * STEP * 1000);
  }, []);

  const start = useCallback(
    (index = 0) => {
      silence();
      if (!prime()) return;
      loop(index);
      setPlaying(true);
    },
    [silence, prime, loop]
  );
  const stop = useCallback(() => {
    silence();
    setPlaying(false);
  }, [silence]);

  // Leaving the place stops the music.
  if (!active && playing) setPlaying(false);
  useEffect(() => {
    if (!active) silence();
  }, [active, silence]);
  useEffect(() => silence, [silence]);

  return { playing, start, stop, prime };
}
