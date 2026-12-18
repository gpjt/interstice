// ===========================================================================
// Sound. There is no music. There are the visitor's own footsteps, which a
// very large building gives back some time afterwards; now and then someone
// else's, far off, where nobody is; a pen on paper; a page turned; the
// building settling; and, close to a portal, a little of what is on its other
// side. Most of the time there is nothing, which is the point.
//
// Nothing is downloaded: every sound is made here, from noise and a few tones,
// when the page opens. A browser lets a page make no sound until the visitor
// has touched it, so the sound begins at their first key or touch. The Sound
// button turns it off and on, and the choice is remembered in this browser.
// Under test there is no sound unless the test asks (TEST.sound).
// ===========================================================================

const sound = { on: true, ctx: null, out: null, hall: null, far: null, portals: [], lastStep: 0, next: {} };
try { sound.on = localStorage.getItem('interstice-sound') !== 'off'; } catch (err) { /* a browser that keeps nothing: sound stays on */ }

function soundButton() {
  const b = $('soundBtn');
  const show = () => { b.setAttribute('aria-pressed', String(sound.on)); b.textContent = sound.on ? 'Sound on' : 'Sound off'; };
  b.addEventListener('click', () => {
    sound.on = !sound.on; show();
    try { localStorage.setItem('interstice-sound', sound.on ? 'on' : 'off'); } catch (err) { /* not kept */ }
    if (sound.on) startSound(); else if (sound.ctx) sound.out.gain.setTargetAtTime(0, sound.ctx.currentTime, 0.08);
  });
  show();
  // The first key or touch anywhere is leave to begin.
  const first = () => { if (sound.on) startSound(); };
  for (const type of ['pointerdown', 'keydown']) addEventListener(type, first, { passive: true });
}

function startSound() {
  if (TEST && !TEST.sound) return;
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return;
  if (sound.ctx) { sound.ctx.resume(); sound.out.gain.setTargetAtTime(0.7, sound.ctx.currentTime, 0.3); return; }
  const ctx = sound.ctx = new Ctx(), rate = ctx.sampleRate, r = seeded(99);
  sound.out = ctx.createGain(); sound.out.gain.value = 0.7; sound.out.connect(ctx.destination);
  // The building: what a sound comes back as. Five seconds of noise dying away, duller as it goes; nothing arrives in the first
  // twentieth of a second, because the nearest wall is that far off.
  const tail = ctx.createBuffer(2, rate * 5, rate);
  for (let ch = 0; ch < 2; ch++) {
    const d = tail.getChannelData(ch); let low = 0;
    for (let i = 0; i < d.length; i++) { const t = i / rate, keep = Math.min(1, 0.06 + t * 0.5); low += ((Math.random() * 2 - 1) - low) * (1 - keep * 0.92); d[i] = t < 0.05 ? 0 : low * Math.exp(-t * 1.15) * (1 + 0.6 * Math.sin(t * 37 + ch)); }
  }
  sound.hall = ctx.createConvolver(); sound.hall.buffer = tail;
  const wet = ctx.createGain(); wet.gain.value = 0.55; sound.hall.connect(wet); wet.connect(sound.out);
  sound.far = ctx.createBiquadFilter(); sound.far.type = 'lowpass'; sound.far.frequency.value = 900; sound.far.connect(sound.hall);      // for what happens a long way off: only the building's answer is heard
  // One second of noise, to cut every rustle and footfall from.
  sound.noise = ctx.createBuffer(1, rate * 2, rate);
  { const d = sound.noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = r() * 2 - 1; }
  // What each portal lets through: a band of noise, shaped to suggest its world, silent until the visitor is near (portalSounds).
  const voice = { palazzo: [520, 0.7, 0.22, 0.5], amagasa: [5200, 0.6, 0, 1], hainmoor: [320, 1.6, 0.11, 0.9], nerathis: [140, 2.2, 0.07, 1.1], tallowwick: [1500, 2.5, 0.9, 0.35] };      // band, sharpness, how fast it swells and falls, how loud
  for (const view of portalViews) {
    const [freq, q, swell, loud] = voice[view.portal.key] || [800, 1, 0.2, 0.5];
    const src = ctx.createBufferSource(); src.buffer = sound.noise; src.loop = true; src.playbackRate.value = 0.6 + 0.5 * r();
    const band = ctx.createBiquadFilter(); band.type = 'bandpass'; band.frequency.value = freq; band.Q.value = q;
    const breath = ctx.createGain(); breath.gain.value = 0.6; const gain = ctx.createGain(); gain.gain.value = 0;
    if (swell) { const lfo = ctx.createOscillator(); lfo.frequency.value = swell; const depth = ctx.createGain(); depth.gain.value = 0.4; lfo.connect(depth); depth.connect(breath.gain); lfo.start(); }
    src.connect(band); band.connect(breath); breath.connect(gain); gain.connect(sound.out); gain.connect(sound.hall); src.start();
    sound.portals.push({ view, gain, loud });
  }
  const now = ctx.currentTime;
  sound.next = { steps: now + 25 + 30 * Math.random(), pen: now + 8 + 10 * Math.random(), page: now + 30 + 20 * Math.random(), creak: now + 40 + 40 * Math.random() };
}

// A burst of the noise through a filter: from, to: the band it sweeps; len: seconds; loud; where it goes.
function rustle(at, from, to, len, loud, into, q = 1.2) {
  const ctx = sound.ctx, src = ctx.createBufferSource(), band = ctx.createBiquadFilter(), gain = ctx.createGain();
  src.buffer = sound.noise; band.type = 'bandpass'; band.Q.value = q;
  band.frequency.setValueAtTime(from, at); band.frequency.exponentialRampToValueAtTime(to, at + len);
  gain.gain.setValueAtTime(0, at); gain.gain.linearRampToValueAtTime(loud, at + Math.min(0.012, len / 4)); gain.gain.exponentialRampToValueAtTime(0.0008, at + len);
  src.connect(band); band.connect(gain); for (const node of into) gain.connect(node);
  src.start(at, Math.random() * 1.5, len + 0.05);
}
// A footfall: the tap of a heel and the weight behind it.
function footfall(at, loud, into) {
  const ctx = sound.ctx, pitch = 0.85 + 0.3 * Math.random();
  rustle(at, 1500 * pitch, 500 * pitch, 0.07, loud, into, 0.9);
  const thud = ctx.createOscillator(), gain = ctx.createGain();
  thud.frequency.setValueAtTime(120 * pitch, at); thud.frequency.exponentialRampToValueAtTime(55, at + 0.09);
  gain.gain.setValueAtTime(loud * 0.9, at); gain.gain.exponentialRampToValueAtTime(0.0008, at + 0.11);
  thud.connect(gain); for (const node of into) gain.connect(node); thud.start(at); thud.stop(at + 0.13);
}

// Called every frame while walking.
function soundFrame(evenIfSilent) {
  const ctx = sound.ctx;
  if (!ctx || !sound.on || (ctx.state !== 'running' && !evenIfSilent)) return;
  const now = ctx.currentTime, speed = Math.hypot(P.vx, P.vz);
  // The visitor's own steps, one at each fall of the walking library's stride.
  const stride = Math.floor(P.bob);
  if (stride !== sound.lastStep) { sound.lastStep = stride; if (speed > 0.6) footfall(now, 0.1 + 0.03 * Math.min(speed, 5), [sound.out, sound.hall]); }
  // What comes through the portals, by how near each is.
  for (const p of sound.portals) {
    const d = Math.hypot(P.x - p.view.at.x, P.z - p.view.at.z), near = Math.abs(P.gy - p.view.at.y) < 1 ? clamp(1 - (d - 1) / 6.5, 0, 1) : 0;
    p.gain.gain.setTargetAtTime(0.05 * p.loud * near * near, now, 0.25);
  }
  // And what happens by itself.
  if (now > sound.next.steps) {                            // someone walking, a long way off, where nobody is
    const n = 4 + Math.floor(Math.random() * 7), gap = 0.5 + 0.2 * Math.random();
    for (let i = 0; i < n; i++) footfall(now + i * gap + 0.03 * Math.random(), 0.16, [sound.far]);
    sound.next.steps = now + 50 + 70 * Math.random();
  }
  if (now > sound.next.pen) {                              // a pen: a few strokes, a pause, a few more
    let t = now;
    for (let i = 0, n = 3 + Math.floor(Math.random() * 6); i < n; i++) { const len = 0.09 + 0.22 * Math.random(); rustle(t, 3800 + 2500 * Math.random(), 2600 + 2000 * Math.random(), len, 0.011, [sound.out, sound.hall], 2.5); t += len + (Math.random() < 0.25 ? 0.5 : 0.06); }
    sound.next.pen = now + 14 + 30 * Math.random();
  }
  if (now > sound.next.page) { rustle(now, 2600, 500, 0.42, 0.03, [sound.out, sound.hall], 0.8); rustle(now + 0.4, 700, 300, 0.1, 0.03, [sound.out, sound.hall], 0.8); sound.next.page = now + 35 + 60 * Math.random(); }
  if (now > sound.next.creak) {                            // the building, settling
    const osc = ctx.createOscillator(), band = ctx.createBiquadFilter(), gain = ctx.createGain(), len = 1.2 + Math.random();
    osc.type = 'sawtooth'; osc.frequency.setValueAtTime(62 + 30 * Math.random(), now); osc.frequency.linearRampToValueAtTime(80 + 40 * Math.random(), now + len);
    band.type = 'bandpass'; band.frequency.value = 420 + 300 * Math.random(); band.Q.value = 9;
    gain.gain.setValueAtTime(0, now); gain.gain.linearRampToValueAtTime(0.05, now + len * 0.4); gain.gain.linearRampToValueAtTime(0, now + len);
    osc.connect(band); band.connect(gain); gain.connect(sound.far); osc.start(now); osc.stop(now + len + 0.1);
    sound.next.creak = now + 60 + 90 * Math.random();
  }
}
