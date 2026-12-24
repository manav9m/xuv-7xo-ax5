/* Sound. Everything is a finished recording: the visitor's device only plays files, it never has to compute a note.
   score_covered / score_open: seamless loops.  fx: all effects in one file, cut up by the times below (start, length in seconds). */
const FX = { hit: [0, 9], thunk: [9.2, 2.2], chime: [11.6, 3.4], paint: [15.2, 2.6], scene: [18, 2.4], riser: [20.85, 10], cloth: [31.55, 6] };
const LOOP = { covered: [.25, 24], open: [.25, 48] }, FILES = { fx: 'fx.mp3', covered: 'score_covered.mp3', open: 'score_open.mp3' };
export class Sound {
  constructor(phone) { this.phone = phone; this.on = false; this.ctx = null; this.stage = 'covered'; this.pull = 0; this.raw = {}; this.buf = {}; this.loops = {}; this.last = 0; }
  preload() { for (const k in FILES) this.fetch(k); }
  fetch(k) { return this.raw[k] ||= fetch(FILES[k], { priority: 'low' }).then(r => { if (!r.ok) throw r.status; return r.arrayBuffer(); }).catch(() => { this.raw[k] = null; }); }
  start() {
    if (this.ctx) return; const C = window.AudioContext || window.webkitAudioContext; if (!C) return; let c; try { c = new C({ latencyHint: 'playback' }); } catch { c = new C(); } this.ctx = c; // a long buffer: a busy moment on the graphics side cannot starve the sound
    const m = this.master = c.createGain(); m.gain.value = 0; let end = m; if (this.phone) for (const q of [.54, 1.31]) { const f = c.createBiquadFilter(); f.type = 'highpass'; f.frequency.value = 150; f.Q.value = 20 * Math.log10(q); end.connect(f); end = f; } // small speakers rattle on deep bass, so it is left out there
    end.connect(c.destination); this.setOn(true);
    for (const k of ['fx', 'covered', 'open']) this.fetch(k).then(b => b && c.decodeAudioData(b)).then(b => { if (!b) return; this.buf[k] = b; if (k === this.stage) this.music(k, 2); }).catch(() => { });
    addEventListener('pointerdown', () => { if (this.on && c.state !== 'running') c.resume(); });
  }
  setOn(v) { this.on = v; const c = this.ctx; if (!c) return; clearTimeout(this.nap); if (v) c.resume(); this.ramp(this.master.gain, v ? this.phone ? 1.35 : .9 : 0, .15); if (!v) this.nap = setTimeout(() => c.suspend(), 900); }
  ramp(p, v, tau, at = this.ctx.currentTime) { p.cancelScheduledValues(at); p.setTargetAtTime(v, at, tau); }
  loop(k, buf, [s, d]) { const c = this.ctx, n = c.createBufferSource(), g = c.createGain(); g.gain.value = 0; Object.assign(n, { buffer: buf, loop: true, loopStart: s, loopEnd: s + d }); n.connect(g); g.connect(this.master); return this.loops[k] = { n, g, s }; }
  end(k, tau) { const L = this.loops[k]; if (!L) return; delete this.loops[k]; this.ramp(L.g.gain, 0, tau); L.n.stop(this.ctx.currentTime + tau * 7); }
  music(k, tau, wait = 0) { if (!this.buf[k] || this.loops[k]) return; const L = this.loop(k, this.buf[k], LOOP[k]), t = this.ctx.currentTime + wait; L.n.start(t, L.s); L.g.gain.setTargetAtTime(1, t, tau); }
  play(k, v = 1) { const c = this.ctx; if (!c || !this.on || !this.buf.fx) return; const n = c.createBufferSource(), g = c.createGain(); n.buffer = this.buf.fx; g.gain.value = v; n.connect(g); g.connect(this.master); n.start(0, ...FX[k]); }
  layer(k, v, rate) { // the climbing tone and the rustle exist only while they can be heard
    let L = this.loops[k]; if (v < .01) { if (L) this.end(k, .12); return; } if (!this.buf.fx) return; if (!L) { L = this.loop(k, this.buf.fx, FX[k]); L.n.start(0, FX[k][0]); L.v = 0; }
    if (Math.abs(v - L.v) > .02) { L.v = v; this.ramp(L.g.gain, v, .07); this.ramp(L.n.playbackRate, rate, .12); }
  }
  frame(dt, speed, pull) { this.pull += (pull - this.pull) * Math.min(1, dt * 3); const n = performance.now(); if (!this.ctx || !this.on || n - this.last < 60) return; this.last = n; this.layer('cloth', Math.min(.85, speed * .3), .85 + Math.min(.6, speed * .18)); this.layer('riser', this.pull, .8 + .45 * this.pull); }
  hit() { this.stage = 'open'; if (!this.ctx) return; this.play('hit'); this.end('covered', .5); this.music('open', 1.1, 3); }
  thunk(v = .42) { this.play('thunk', v / .42); }
  chime() { this.play('chime'); }
  setScene() { this.play('scene'); }
  cover() { this.stage = 'covered'; if (!this.ctx) return; this.end('open', .5); this.music('covered', 1.5, .4); }
  info() { const c = this.ctx; if (!c) return 'off'; const s = c.playbackStats || c.playoutStats; return `${c.state}, ${c.sampleRate} Hz, buffer ${Math.round((c.baseLatency || 0) * 1000)} ms${s ? `, dropouts ${s.underrunEvents ?? s.fallbackFramesEvents ?? '?'}` : ''}`; }
}
