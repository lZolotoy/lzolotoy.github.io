/*
 * All sound of the site. Nothing is loaded: every tone is synthesised here with the Web Audio API,
 * so there are no audio files and no third-party licences.
 */
const hz = (m) => 440 * Math.pow(2, (m - 69) / 12);

/*
 * gain    – evens out the loudness of the tracks
 * bar     – seconds per chord          chords – pad notes (MIDI)
 * pad     – [wave, filter Hz, level]   air    – [filter type, Hz, level, sway]: fan, wind, hiss
 * pluck   – [wave, step in seconds, chance, level, decay, filter Hz]; run: notes go in order instead of at random
 */
export const TRACKS = {
  room:    { gain: 0.85, bar: 9,   chords: [[41, 57, 60, 64], [45, 55, 60, 64], [38, 57, 60, 65], [43, 55, 58, 62]], pad: ['triangle', 520, 0.075], air: ['lowpass', 190, 0.16, 0.1], notes: [69, 72, 76, 77, 81], pluck: ['sine', 1.5, 0.42, 0.05, 2.6, 2200] },
  arcade:  { gain: 2.1, bar: 5.2, chords: [[45, 52, 60, 64], [41, 53, 57, 60], [48, 55, 60, 64], [43, 55, 59, 62]], pad: ['sawtooth', 480, 0.042], air: ['bandpass', 900, 0.008, 0.4], notes: [0, 1, 2, 3, 2, 1], up: 24, pluck: ['square', 0.325, 0.86, 0.017, 0.3, 1500], run: true },
  circuit: { gain: 1.05, bar: 8,   chords: [[38, 57, 62, 64], [43, 57, 62, 66], [35, 54, 61, 66], [40, 55, 59, 66]], pad: ['triangle', 760, 0.066], air: ['bandpass', 2600, 0.01, 0.25], notes: [74, 78, 81, 83, 86, 90], pluck: ['sine', 0.5, 0.46, 0.034, 0.75, 5200] },
  breeze:  { gain: 1.2, bar: 6.4, chords: [[48, 55, 64, 67], [45, 52, 60, 67], [41, 57, 60, 65], [43, 55, 62, 65]], pad: ['triangle', 900, 0.056], air: ['lowpass', 520, 0.06, 0.7], notes: [72, 74, 76, 79, 81, 84], pluck: ['marimba', 0.4, 0.5, 0.05, 0.7, 4200] },
  polar:   { gain: 0.95, bar: 10,  chords: [[36, 55, 60, 63], [44, 56, 60, 63], [41, 56, 60, 65], [43, 55, 58, 62]], pad: ['triangle', 640, 0.07], air: ['bandpass', 1300, 0.02, 0.6], notes: [75, 79, 82, 84, 87], pluck: ['sine', 1, 0.36, 0.04, 2.8, 4000] },
  sunset:  { gain: 1.9, bar: 7,   chords: [[43, 55, 59, 66], [40, 55, 59, 62], [48, 55, 59, 64], [38, 54, 57, 60]], pad: ['sawtooth', 420, 0.045], air: ['lowpass', 420, 0.05, 0.5], notes: [71, 74, 76, 78, 81], pluck: ['marimba', 0.7, 0.45, 0.045, 1.1, 3000] },
  info:    { gain: 0.95, bar: 11,  chords: [[36, 55, 62, 64], [41, 57, 60, 67], [33, 52, 59, 64], [43, 55, 60, 62]], pad: ['triangle', 600, 0.072], air: ['lowpass', 300, 0.06, 0.4], notes: [76, 79, 83, 84, 88], pluck: ['sine', 1.1, 0.34, 0.036, 3.2, 5000] }
};

function noiseBuffer(ctx, sec) { const b = ctx.createBuffer(1, sec * ctx.sampleRate, ctx.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; return b; }
function hallBuffer(ctx) { const n = Math.floor(ctx.sampleRate * 2.6), b = ctx.createBuffer(2, n, ctx.sampleRate); for (let c = 0; c < 2; c++) { const d = b.getChannelData(c); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 3.2); } return b; }

// Mixer: music and effects → soft limiter → speakers. Works with a live or an offline context.
export function createMixer(ctx) {
  const master = ctx.createGain(), lim = ctx.createDynamicsCompressor(), music = ctx.createGain(), send = ctx.createGain(), fx = ctx.createGain(), hall = ctx.createConvolver(), wet = ctx.createGain();
  lim.threshold.value = -14; lim.ratio.value = 8; lim.release.value = 0.2; hall.buffer = hallBuffer(ctx); wet.gain.value = 0.5; music.gain.value = 0.4; fx.gain.value = 1;
  music.connect(master); fx.connect(master); send.gain.value = 0.4; send.connect(hall); hall.connect(wet); wet.connect(master); master.connect(lim); lim.connect(ctx.destination);
  return { ctx, master, music, fx, hall, send, noise: noiseBuffer(ctx, 4) };
}

// One tone with a soft start and end
function tone(mx, out, wave, f, t, peak, attack, decay, o = {}) {
  const { ctx } = mx, g = ctx.createGain(), osc = ctx.createOscillator(), end = t + attack + decay; let node = osc;
  osc.type = wave; osc.frequency.setValueAtTime(f, t); if (o.to) osc.frequency.exponentialRampToValueAtTime(o.to, t + (o.glide || attack + decay)); if (o.detune) osc.detune.value = o.detune;
  if (o.cut) { const q = ctx.createBiquadFilter(); q.type = 'lowpass'; q.frequency.value = o.cut; osc.connect(q); node = q; }
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(peak, t + attack); if (o.hold) g.gain.setValueAtTime(peak, t + attack + o.hold); g.gain.exponentialRampToValueAtTime(0.0001, end + (o.hold || 0));
  node.connect(g); g.connect(out); if (o.hall) { const s = ctx.createGain(); s.gain.value = o.hall; g.connect(s); s.connect(o.bus || mx.hall); }
  osc.start(t); osc.stop(end + (o.hold || 0) + 0.05);
}
function hiss(mx, out, type, f, q, t, peak, attack, decay, sweep) {
  const { ctx } = mx, s = ctx.createBufferSource(), fl = ctx.createBiquadFilter(), g = ctx.createGain(); s.buffer = mx.noise; s.loop = true; fl.type = type; fl.Q.value = q; fl.frequency.setValueAtTime(f, t); if (sweep) sweep.forEach(([ff, at]) => fl.frequency.exponentialRampToValueAtTime(ff, t + at));
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(peak, t + attack); g.gain.exponentialRampToValueAtTime(0.0001, t + attack + decay); s.connect(fl); fl.connect(g); g.connect(out); s.start(t, Math.random() * 2); s.stop(t + attack + decay + 0.05);
}

// Endless background: a slow pad, sparse notes and moving air. schedule(until) books everything up to that moment.
export class Ambience {
  constructor(mx, name, at, fade) {
    const { ctx } = mx, T = this.T = TRACKS[name] || TRACKS.info; this.mx = mx; this.nextBar = this.nextStep = at + 0.05; this.bar = 0; this.step = 0; this.out = ctx.createGain(); this.out.connect(mx.music); this.echo = ctx.createGain(); this.echo.connect(mx.send);
    [this.out, this.echo].forEach((g) => { g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(T.gain, at + fade); });
    const [type, f, level, sway] = T.air, s = this.air = ctx.createBufferSource(), fl = ctx.createBiquadFilter(), g = ctx.createGain(), lfo = this.lfo = ctx.createOscillator(), lg = ctx.createGain();
    s.buffer = mx.noise; s.loop = true; fl.type = type; fl.frequency.value = f; fl.Q.value = 0.6; g.gain.value = level; lfo.frequency.value = 0.09; lg.gain.value = level * sway * 0.8; lfo.connect(lg); lg.connect(g.gain); s.connect(fl); fl.connect(g); g.connect(this.out); s.start(at); lfo.start(at);
  }
  schedule(until) {
    const { mx, T } = this, now = mx.ctx.currentTime;
    if (this.nextBar < now - 1) this.nextBar = now + 0.05; if (this.nextStep < now - 1) this.nextStep = now + 0.05; // after a pause do not play what was missed
    while (this.nextBar < until) { const c = T.chords[this.bar % T.chords.length], [w, cut, lv] = T.pad; this.chord = c; c.forEach((n, i) => [-5, 5].forEach((d) => tone(mx, this.out, w, hz(n), this.nextBar, lv * (i ? 0.62 : 0.8), T.bar * 0.34, T.bar * 0.5, { hold: T.bar * 0.4, detune: d + i, cut, hall: 0.35, bus: this.echo }))); this.bar++; this.nextBar += T.bar; }
    while (this.nextStep < until) {
      const [w, st, ch, lv, dec, cut] = T.pluck, i = this.step++, t = this.nextStep; this.nextStep += st; if (Math.random() > ch) continue;
      const n = T.run ? (this.chord || T.chords[0])[T.notes[i % T.notes.length]] + (T.up || 0) - (T.notes[i % T.notes.length] === 0 ? -12 : 0) : T.notes[Math.floor(Math.random() * T.notes.length)], v = lv * (0.6 + Math.random() * 0.4);
      if (w === 'marimba') { tone(mx, this.out, 'sine', hz(n), t, v, 0.006, dec, { hall: 0.5, bus: this.echo }); tone(mx, this.out, 'sine', hz(n) * 3.93, t, v * 0.25, 0.004, dec * 0.22); } else tone(mx, this.out, w, hz(n), t, v, w === 'sine' ? 0.02 : 0.008, dec, { cut, hall: 0.6, bus: this.echo });
    }
  }
  stop(at, fade) { [this.out.gain, this.echo.gain].forEach((g) => { const v = g.value; g.cancelScheduledValues(at); g.setValueAtTime(v, at); g.linearRampToValueAtTime(0, at + fade); }); this.air.stop(at + fade + 0.1); this.lfo.stop(at + fade + 0.1); setTimeout(() => { this.out.disconnect(); this.echo.disconnect(); }, (fade + 0.4) * 1000); }
}

export const FX = {
  // into the screen: air rushes past, the ground drops away
  dive(mx, t) { hiss(mx, mx.fx, 'bandpass', 180, 0.9, t, 0.5, 0.62, 0.95, [[2600, 0.68], [260, 1.55]]); tone(mx, mx.fx, 'sine', 210, t, 0.2, 0.3, 1.1, { to: 44 }); [76, 83, 88].forEach((n, i) => tone(mx, mx.fx, 'sine', hz(n), t + 0.66 + i * 0.07, 0.035, 0.02, 1.3, { hall: 0.9 })); },
  flip(mx, t) { hiss(mx, mx.fx, 'bandpass', 1500, 0.8, t, 0.2, 0.05, 0.11, [[4200, 0.12]]); hiss(mx, mx.fx, 'highpass', 2600, 0.5, t + 0.15, 0.17, 0.004, 0.05); tone(mx, mx.fx, 'triangle', 230, t + 0.15, 0.07, 0.004, 0.07, { to: 120 }); },
  poke(mx, t, notes) { const s = notes && notes.length > 2 ? notes : [72, 76, 79]; tone(mx, mx.fx, 'sine', 150, t, 0.16, 0.006, 0.18, { to: 70 }); [0, 1, 2].forEach((i) => tone(mx, mx.fx, 'triangle', hz(s[i]), t + i * 0.065, 0.085, 0.006, 0.5, { cut: 3600, hall: 0.6 })); },
  gold(mx, t) { [[83, 0, 0.07], [90, 0.07, 0.34]].forEach(([n, d, l]) => { tone(mx, mx.fx, 'square', hz(n), t + d, 0.085, 0.004, l, { cut: 4200 }); tone(mx, mx.fx, 'sine', hz(n) * 2, t + d, 0.07, 0.004, l * 1.3, { hall: 0.4 }); }); }
};

const KEY = 'portfolio-sound', FADE = 2.4;
export function setupSound(button) {
  let on = false, mx = null, amb = null, scene = 'room', timer = 0, quiet = false; try { on = localStorage.getItem(KEY) === 'on'; } catch (e) {}
  const paint = () => { button.setAttribute('aria-pressed', on ? 'true' : 'false'); button.title = on ? 'Sound is on' : 'Sound is off'; };
  const level = (v, s) => { const g = mx.master.gain, t = mx.ctx.currentTime; g.cancelScheduledValues(t); g.setValueAtTime(g.value, t); g.linearRampToValueAtTime(v, t + s); };
  const tick = () => { if (amb && mx.ctx.state === 'running') amb.schedule(mx.ctx.currentTime + 1.4); };
  const awake = () => on && !document.hidden;
  let nap = 0;
  // the browser lets sound start only after a click, a tap or a key
  function wake() {
    if (!awake()) return; clearTimeout(nap);
    if (!mx) { const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return; mx = createMixer(new AC()); mx.master.gain.value = 0; }
    const go = () => { if (!awake()) return; if (!amb) amb = new Ambience(mx, scene, mx.ctx.currentTime, FADE); clearInterval(timer); timer = setInterval(tick, 300); tick(); level(quiet ? 0 : 1, 0.5); };
    mx.ctx.resume().then(go, () => {}); // always: a suspend() may still be on its way after a quick return to the tab
  }
  function sleep() { clearInterval(timer); if (!mx) return; level(0, 0.12); clearTimeout(nap); nap = setTimeout(() => { if (!awake()) mx.ctx.suspend(); }, 160); }
  button.addEventListener('click', () => { on = !on; try { localStorage.setItem(KEY, on ? 'on' : 'off'); } catch (e) {} paint(); on ? wake() : sleep(); });
  document.addEventListener('visibilitychange', () => (document.hidden ? sleep() : wake())); addEventListener('pagehide', sleep); addEventListener('pageshow', () => { if (mx) wake(); });
  ['pointerdown', 'touchend', 'click', 'keydown'].forEach((e) => addEventListener(e, (ev) => { if (on && !(ev.target.closest && ev.target.closest('.sound')) && !(mx && mx.ctx.state === 'running')) wake(); }, { passive: true }));
  paint();
  return {
    get on() { return on; }, get state() { return mx ? mx.ctx.state : 'none'; }, get track() { return amb ? scene : null; }, get mixer() { return mx; },
    scene(name) { if (!TRACKS[name]) name = 'info'; if (name === scene) return; scene = name; if (!amb) return; const t = mx.ctx.currentTime; amb.stop(t, FADE); amb = new Ambience(mx, name, t, FADE); tick(); },
    play(name) { if (!awake() || !mx || mx.ctx.state !== 'running' || quiet) return; const T = TRACKS[scene]; FX[name](mx, mx.ctx.currentTime + 0.01, T.run ? null : T.notes); },
    // silence while a demo video is open
    hush(b) { quiet = b; if (mx && awake()) level(b ? 0 : 1, 0.4); }
  };
}
