import React, { createContext, useContext, useState, useEffect, useRef } from 'react';

const AudioContext = createContext();

export const AudioProvider = ({ children }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioCtxRef = useRef(null);
  const oscsRef = useRef([]);
  const gainNodeRef = useRef(null);
  const timerRef = useRef(null);
  const chords = [
    [130.81, 164.81, 196.00, 246.94], // Cmaj7 (C3, E3, G3, B3)
    [110.00, 138.59, 164.81, 220.00], // A7 (A2, C#3, E3, A3)
    [87.31, 130.81, 174.61, 220.00],  // Fmaj7 (F2, C3, F3, A3)
    [98.00, 146.83, 196.00, 246.94]   // Gmaj7 (G2, D3, G3, B3)
  ];
  const chordIndex = useRef(0);

  const startSynthesis = () => {
    if (!audioCtxRef.current) {
      audioCtxRef.current = new (window.AudioContext || window.webkitAudioContext)();
    }
    
    if (audioCtxRef.current.state === 'suspended') {
      audioCtxRef.current.resume();
    }

    // Set up master gain
    if (!gainNodeRef.current) {
      gainNodeRef.current = audioCtxRef.current.createGain();
      gainNodeRef.current.gain.setValueAtTime(0, audioCtxRef.current.currentTime);
      gainNodeRef.current.connect(audioCtxRef.current.destination);
    }

    gainNodeRef.current.gain.linearRampToValueAtTime(0.04, audioCtxRef.current.currentTime + 1.5); // Warm, low volume
    playNextChord();
  };

  const stopSynthesis = () => {
    if (gainNodeRef.current && audioCtxRef.current) {
      const now = audioCtxRef.current.currentTime;
      gainNodeRef.current.gain.linearRampToValueAtTime(0, now + 0.5);
      setTimeout(() => {
        oscsRef.current.forEach(o => {
          try { o.stop(); } catch(e) {}
        });
        oscsRef.current = [];
      }, 600);
    }
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  const playNextChord = () => {
    if (!audioCtxRef.current || audioCtxRef.current.state === 'suspended') return;

    const ctx = audioCtxRef.current;
    const now = ctx.currentTime;

    // Fade out previous oscillators
    oscsRef.current.forEach(osc => {
      try {
        osc.stop(now + 1.5);
      } catch (e) {}
    });
    oscsRef.current = [];

    // Select chord
    const freqs = chords[chordIndex.current];
    chordIndex.current = (chordIndex.current + 1) % chords.length;

    // Play chord voices
    freqs.forEach(freq => {
      const osc = ctx.createOscillator();
      const oscGain = ctx.createGain();
      const filter = ctx.createBiquadFilter();

      // Soft triangle wave for ambient pad
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now);

      // Low pass filter for warm analogue feel
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(320, now);

      // Connect nodes
      osc.connect(oscGain);
      oscGain.connect(filter);
      filter.connect(gainNodeRef.current);

      // Envelope: slow attack and long release
      oscGain.gain.setValueAtTime(0, now);
      oscGain.gain.linearRampToValueAtTime(0.25, now + 2); // Voice gain
      oscGain.gain.setValueAtTime(0.25, now + 5.5);
      oscGain.gain.linearRampToValueAtTime(0, now + 7.5);

      osc.start(now);
      oscsRef.current.push(osc);
    });

    // Schedule next chord changes every 7 seconds
    timerRef.current = setTimeout(playNextChord, 7000);
  };

  const togglePlay = () => {
    if (isPlaying) {
      stopSynthesis();
      setIsPlaying(false);
    } else {
      startSynthesis();
      setIsPlaying(true);
    }
  };

  useEffect(() => {
    return () => {
      stopSynthesis();
    };
  }, []);

  return (
    <AudioContext.Provider value={{ isPlaying, togglePlay }}>
      {children}
    </AudioContext.Provider>
  );
};

export const useAudio = () => useContext(AudioContext);
