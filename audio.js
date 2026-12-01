const gameAudio = (() => {
  const cueNotes = {
    open: [[220, .05], [330, .046], [440, .032]],
    pick: [[440, .034]],
    lock: [[294, .063], [392, .047]],
    help: [[523, .036], [659, .027]],
    next: [[330, .037]],
    secured: [[262, .062], [330, .05], [392, .048], [523, .043]],
    conditions: [[262, .055], [392, .043], [440, .032]],
    retry: [[330, .051], [294, .041], [262, .036]]
  };
  let context;
  let output;
  let roomTone;
  let enabled = false;
  let scene = 'title';
  let lastCue = -Infinity;

  function setLevel(node, level, fade) {
    const time = context.currentTime;
    node.gain.cancelScheduledValues(time);
    node.gain.setTargetAtTime(level, time, fade);
  }

  function setup() {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return false;
    try {
      if (navigator.audioSession) navigator.audioSession.type = 'playback';
    } catch {
      // Some Safari versions expose this setting without allowing changes.
    }
    try {
      context = new AudioContextClass();
      output = context.createGain();
      output.gain.value = 0;
      output.connect(context.destination);

      const length = Math.round(context.sampleRate * 3.7);
      const noise = context.createBuffer(1, length, context.sampleRate);
      const samples = noise.getChannelData(0);
      for (let i = 0; i < length; i++) samples[i] = Math.random() * 2 - 1;
      const source = context.createBufferSource();
      source.buffer = noise;
      source.loop = true;
      const lowpass = context.createBiquadFilter();
      lowpass.type = 'lowpass';
      lowpass.frequency.value = 780;
      lowpass.Q.value = .25;
      roomTone = context.createGain();
      roomTone.gain.value = 0;
      source.connect(lowpass).connect(roomTone).connect(output);
      source.start();
      return true;
    } catch {
      context = null;
      return false;
    }
  }

  function mix() {
    if (!context) return;
    setLevel(output, enabled && !document.hidden ? .68 : 0, .025);
    setLevel(roomTone, scene === 'title' ? .095 : scene === 'run' ? .052 : .063, .18);
  }

  function resume() {
    if (enabled && !document.hidden && context && context.state !== 'running') {
      context.resume().catch(() => {});
    }
  }

  function play(name) {
    if (!enabled || document.hidden || (!context && !setup())) return;
    mix();
    resume();
    const start = context.currentTime;
    if (name === 'pick' && start - lastCue < .065) return;
    lastCue = start;
    cueNotes[name].forEach(([frequency, strength], index) => {
      const time = start + index * (name === 'secured' ? .085 : .057);
      const voice = context.createOscillator();
      const tone = context.createGain();
      voice.type = index === 0 && name === 'lock' ? 'triangle' : 'sine';
      voice.frequency.value = frequency;
      tone.gain.setValueAtTime(.0001, time);
      tone.gain.exponentialRampToValueAtTime(strength, time + .013);
      tone.gain.exponentialRampToValueAtTime(.0001, time + .28);
      voice.connect(tone).connect(output);
      voice.start(time);
      voice.stop(time + .29);
    });
  }

  document.addEventListener('touchend', resume, { passive: true });
  document.addEventListener('visibilitychange', () => {
    mix();
    resume();
  });

  return {
    play,
    enable(value) {
      enabled = value;
      mix();
    },
    setScene(value) {
      scene = value;
      mix();
    }
  };
})();
