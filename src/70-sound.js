// ===========================================================================
// Sound. Most of the time there is nothing, which is the point.
//
// What the visitor makes: no footsteps. A robe moves as they walk, and that is
// all. (The first cut had footsteps, made of noise. They sounded like taps, and
// came five to the second: the owner called them comical. The second had each
// tread given back by the building, low and late, and nothing of it direct.
// Nobody could tell what that was, and he had it out: "it's not clear what
// they are, and I don't think they add anything".)
//
// What the building makes: now and then someone else walking, far off, where
// nobody is; a pen on paper; a page turned; the building settling; and, close
// to a portal, a little of what is on its other side.
//
// And a chant, far away, which comes and goes: see "The chant", below.
//
// Nothing is downloaded: every sound is made here, from noise and a few tones,
// when the sound is first turned on. The loudspeaker at the top of the page
// turns it on and off, and it is off for someone who has never been here: a
// link should not make a noise. That button, the menu beside it and the
// remembering of the choice are wwwad-core's sound controls, which work
// people's voices too (85-voice.js); they call playSound, below, and this
// file has no button of its own. (Until 22 December 2026 it had: "Sound on",
// with the sound on unless turned off, beginning at the first key or touch.)
// Under test there is no sound unless the test asks (TEST.sound).
//
// Nobody who wrote this could hear it. To try things from the address bar:
//   #chant=start   the song from its beginning, phrase after phrase with ten seconds between, and not the phrase the
//                  clock gives: for hearing the whole of it, which takes about eleven minutes
//   #clock=1410    the clock reads half a minute before the song begins again (50-furnish.js): the sphere's rings come
//                  flat together and the first phrase is sung. Not with #chant=start, which does not go by the clock.
// Reload after changing it. (Until 23 December 2026 there were four more for trying the chant: #chant=plain, the tune
// with nothing under it; loud; still, one pitch on every storey; and off. The owner had them taken out.)
// ===========================================================================

const sound = { on: false, level: 1, ctx: null, out: null, hall: null, far: null, portals: [], next: {}, since: 0, at: null, choir: [], key: 0, opt: null, phrase: 0, slot: null };
{
  const asked = new URLSearchParams(location.hash.replace(/^#/, '')).get('chant');
  // u: the length of a crotchet of the chant, in seconds (forty to the minute). A test may ask for it quicker.
  sound.opt = Object.assign({ start: asked === 'start', u: 1.5 }, (TEST && typeof TEST.sound === 'object' && TEST.sound) || {});
}
// How loud each kind of sound is, for the kind of device. The numbers for a phone are the ones the owner found right on
// a phone, through its own speaker; a desktop's are those raised by what he found wanting on a desktop, with the two
// set to play the same video equally loud (18 December 2026): the chant "a bit quiet", the treads and the building's
// own sounds "essentially inaudible", the robe "just right". A small speaker is loud in the middle and above, where
// all of these but the robe are thin: hence one mix does not do for both.
// He then asked for the chant 2 dB higher again on a desktop, and the robe 8 dB lower on a phone (on top of having less
// hiss there: see the robe, in startSound).
// Once the visitor's own treads were gone, the robe on a phone could not be heard at all: what had seemed right there
// had been the treads. So the phone's robe came back up 5 dB, and its walker far off, pen, page and creaks were set as
// far below a desktop's as its chant is: 5 dB, all three.
const MIX = PHONE ? { chant: 1, tread: 1.42, fx: 1.7, robe: 0.71 } : { chant: 1.76, tread: 2.5, fx: 3, robe: 1 };
const ease = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
try { localStorage.removeItem('interstice-sound'); } catch (err) { /* what the old Sound button kept: the sound controls keep their own, and that choice is not carried over */ }

// How loud everything together is played, before the owner's mix and the visitor's own slider: the owner's, by ear (see
// MIX). How it sits beside people's voices is not set here but in the owner's mix (SOUND_SETTINGS in 85-voice.js), which
// reaches this file as `level`, below. For a day, 22 December 2026, this was 0.7 / 0.65: he had found the two right
// together with voices at 65%, a site could not then say how loud voices were, and the tower was raised to meet them. The
// shared code was mended the same day and this went back. Measured at 0.7 that day, the tower's loudest moments (at each
// portal, and every sound made at once) reached 0.055 of full.
const SOUND_OUT = 0.7;
// What the sound controls call (`background`, in 85-voice.js), whenever the loudspeaker or the tower's slider may have
// changed: so it is called again and again with the same values, and then does nothing. `play`: should anything be heard.
// `level`: what to multiply by, which is the owner's mix times the visitor's slider (1 with both at 100%; 0 to 4). The
// controls first say `play` at a press or a key and never before, which is when a browser will let sound start, and
// everything is made then.
function playSound(play, level) {
  if (play && !sound.ctx) { sound.on = true; sound.level = level; startSound(); return; }
  if (play === sound.on && level === sound.level) return;
  const was = sound.on;
  sound.on = play; sound.level = level;
  if (!sound.ctx) return;
  if (play && !was) sound.ctx.resume();
  sound.out.gain.setTargetAtTime(play ? SOUND_OUT * level : 0, sound.ctx.currentTime, !play ? 0.08 : was ? 0.1 : 0.3);
}
// At a later press or key while the sound is on: a browser may have held the sound back until one.
function wakeSound() { if (sound.on && sound.ctx && sound.ctx.state !== 'running') sound.ctx.resume(); }
// How loud the tower's sound is being played, as a part of its own mix: 1 as it is made, 0.5 with the slider at half, 0 when
// it is off or has never been started. Read from what is set on the sound itself, not from what was asked for. For the tests.
function soundPlaying() { return sound.ctx && sound.on ? +(sound.out.gain.value / SOUND_OUT).toFixed(3) : 0; }
// For a test or a measurement, which presses nothing: the sound turned on as a visitor turns it on, by the loudspeaker.
// The controls count nobody as having pressed anything until something like a press reaches the window.
function soundAsked() { if (sound.ctx || !soundControls) return; dispatchEvent(new PointerEvent('pointerup')); if (!soundControls.on) document.querySelector('.wwwad-sound-on').click(); }

// Music that is a file beside the page (static/sounds; AGENTS.md, "Pictures, models and sounds"): what a portal lets
// through when its world has music of its own. It is asked for as the page starts, like the pictures, and is not needed:
// until it has come, and if it never does, that portal is silent. Tallowwick's is a lute, from that site's owner, made
// to be played round and round: its end runs straight into its beginning, with nothing laid over the join (the owner,
// 18 December 2026: it did not click when that site's builder looped it).
// Vaporum Base's (28 December 2026) is not music but is worked the same way: people out on the Moon's surface talking
// to each other by radio, a beep after each has spoken. It is that site's own sound, heard there by a visitor who goes
// outside (its static/sounds/radio-english.mp3, copied; its docs/sound says what is said and when). The owner suggested
// it in place of a chime that did not work. It differs from the lute in three ways. It is a large file (564 kB), so it
// is asked for only when the sound is first turned on (`late`), and not by everybody as the page starts. It is three
// minutes long and mostly silence, so each time a visitor comes near it begins at one of its five conversations, by
// chance, half a second before the first word (`from`, in seconds), and not always at the first. And the silences are
// not left empty: that portal has a sound of the made kind under it as well (below).
const MUSIC = { tallowwick: { file: 'tallowwick.mp3', loud: 1.1 }, vaporum: { file: 'vaporum.mp3', loud: 7.7, late: true, from: [1.5, 40.5, 72.5, 113.5, 164.5] } };       // loud: as for the portals' other sounds, below
const musicAsked = (music) => fetch(wwwadStatic('sounds', music.file)).then((reply) => { if (!reply.ok) throw new Error('no ' + music.file); return reply.arrayBuffer(); });
for (const music of Object.values(MUSIC)) {
  if (music.late) continue;
  const got = musicAsked(music);
  arriving.push(got.then(() => true, () => false));
  music.bytes = got.catch(() => null);
}
// Everything that sounds, made once: when the sound is first turned on (playSound).
function startSound() {
  if (sound.ctx || (TEST && !TEST.sound)) return;
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return;
  const ctx = sound.ctx = new Ctx(), rate = ctx.sampleRate, r = seeded(99);
  sound.out = ctx.createGain(); sound.out.gain.value = SOUND_OUT * sound.level; sound.out.connect(ctx.destination);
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
  // The owner could hear the rain at Amagasa Street's and little or nothing at the others (18 December 2026): measured,
  // theirs were 10 to 20 dB under it. Each is now set so that it is about as loud at its fullest as the rain is. The
  // sea over Nerathis was at 140 Hz, which few speakers give and no ear hears well, and is now at 240.
  // He then found the Palazzo's "just right", wanted Hainmoor's and Nerathis's a little more (as loud as the rain at
  // their fullest), and could still hear nothing of Nerathis's through speakers: so bubbles rise there as well (gloop).
  // A portal with no line here has no noise. Tallowwick's has music instead (MUSIC, above), which he brought from that
  // site: a lute, played over and over while a visitor is near, and from its beginning when they come near again.
  // Vaporum Base's (28 December 2026) is the air being moved round a sealed building, steady, under the voices on its
  // radio (MUSIC, above): the one portal with both. Its loudness was set by measuring, the air some 5 dB under the voices.
  const voice = { palazzo: [520, 0.7, 0.22, 1.26], amagasa: [5200, 0.6, 0, 1], hainmoor: [320, 1.6, 0.11, 3.8], nerathis: [240, 2.2, 0.07, 3.67], vaporum: [380, 0.9, 0, 1.5] };      // band, sharpness, how fast it swells and falls, how loud
  for (const view of portalViews) {
    const key = view.portal.key, music = MUSIC[key], made = voice[key];
    if (!music && !made) continue;
    // What it lets through is as loud as `loud` says: the made sound's, where there is one. Music goes in by `into`, as
    // does anything else that comes through (a bubble), and fades with distance as the rest does; where there is a made
    // sound as well, `into` makes up the difference between the two loudnesses.
    const gain = ctx.createGain(); gain.gain.value = 0; gain.connect(sound.out); gain.connect(sound.hall);
    const loud = made ? made[3] : music.loud, into = ctx.createGain(); into.connect(gain);
    const portal = { view, gain, loud, into, bubbles: key === 'nerathis', next: 0, music: null, playing: null, quiet: 0 };
    sound.portals.push(portal);
    if (music) {
      into.gain.value = music.loud / loud; portal.from = music.from;
      // The file may not have come yet, or may never; and a browser that cannot read it says so here. Either way: silence.
      if (!music.bytes) music.bytes = musicAsked(music).catch(() => null);
      portal.ready = music.bytes.then((bytes) => bytes && ctx.decodeAudioData(bytes.slice(0))).then((buffer) => { portal.music = buffer || null; }, () => {});
    }
    if (!made) continue;
    const [freq, q, swell] = made;
    const src = ctx.createBufferSource(); src.buffer = sound.noise; src.loop = true; src.playbackRate.value = 0.6 + 0.5 * r();
    const band = ctx.createBiquadFilter(); band.type = 'bandpass'; band.frequency.value = freq; band.Q.value = q;
    const breath = portal.made = ctx.createGain(); breath.gain.value = 0.6;
    if (swell) { const lfo = ctx.createOscillator(); lfo.frequency.value = swell; const depth = ctx.createGain(); depth.gain.value = 0.4; lfo.connect(depth); depth.connect(breath.gain); lfo.start(); }
    src.connect(band); band.connect(breath); breath.connect(gain); src.start();
  }
  // The robe: noise through two bands, a hiss of cloth and the weight of it, silent until the visitor moves (soundFrame).
  // A phone's own speaker is loudest just where the hiss is, and has little below it: the owner found the robe right on
  // a desktop and too loud on a phone. So on a phone the hiss is lower in pitch and much less of it is let through.
  // (With headphones on a phone it is then quieter than on a desktop, which is the better way to be wrong.)
  {
    const src = ctx.createBufferSource(); src.buffer = sound.noise; src.loop = true;
    const hiss = ctx.createBiquadFilter(); hiss.type = 'bandpass'; hiss.frequency.value = 2400; hiss.Q.value = 0.7;
    const body = ctx.createBiquadFilter(); body.type = 'bandpass'; body.frequency.value = 650; body.Q.value = 0.9;
    const weight = ctx.createGain(); weight.gain.value = 0.5;
    const away = ctx.createGain(); away.gain.value = 0.5;
    sound.cloth = ctx.createGain(); sound.cloth.gain.value = 0; sound.hiss = hiss;
    const thin = ctx.createGain(); thin.gain.value = PHONE ? 0.35 : 1;
    src.connect(hiss); hiss.connect(thin); thin.connect(sound.cloth); src.connect(body); body.connect(weight); weight.connect(sound.cloth);
    sound.cloth.connect(sound.out); sound.cloth.connect(away); away.connect(sound.hall); src.start();
  }
  raiseChoir();
  const now = ctx.currentTime;
  sound.next = { steps: now + 25 + 30 * Math.random(), pen: now + 8 + 10 * Math.random(), page: now + 30 + 20 * Math.random(), creak: now + 40 + 40 * Math.random(), chant: now + (sound.opt.start ? 2 : 0) };
}

// A bubble coming up through water: a short tone that rises as it goes, which is what a bubble does. They are pitched
// where a small speaker can give them, since the sea's own sound at Nerathis's portal is too low for one.
const GLOOP = 0.2;
function gloop(at, into) {
  const ctx = sound.ctx, osc = ctx.createOscillator(), env = ctx.createGain(), from = 250 + 170 * Math.random(), len = 0.13 + 0.07 * Math.random();
  osc.frequency.setValueAtTime(from, at); osc.frequency.exponentialRampToValueAtTime(from * (1.7 + 0.4 * Math.random()), at + len * 0.7);
  env.gain.setValueAtTime(0, at); env.gain.linearRampToValueAtTime(GLOOP, at + 0.012); env.gain.exponentialRampToValueAtTime(0.0005, at + len);
  osc.connect(env); env.connect(into); osc.start(at); osc.stop(at + len + 0.02);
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
// A tread: the weight of a foot coming down, with no tap to it. It goes only to what is far off (sound.far), so that
// nothing of it is heard but what the building gives back. It is somebody else's, a long way away: the visitor's own
// feet make no sound.
function tread(at, loud) {
  const ctx = sound.ctx, pitch = 0.85 + 0.3 * Math.random();
  rustle(at, 420 * pitch, 160, 0.11, loud * 0.5, [sound.far], 0.8);
  const thud = ctx.createOscillator(), gain = ctx.createGain();
  // The weight under it is kept high and slight. It began at 85 Hz falling to 48, as loud as the rest: a small speaker
  // gives none of that, so it went unheard until the owner put headphones on, and then it was a boom at every step.
  thud.frequency.setValueAtTime(140 * pitch, at); thud.frequency.exponentialRampToValueAtTime(80, at + 0.1);
  gain.gain.setValueAtTime(loud * 0.3, at); gain.gain.exponentialRampToValueAtTime(0.0008, at + 0.14);
  thud.connect(gain); gain.connect(sound.far); thud.start(at); thud.stop(at + 0.16);
}

// --- The chant ---------------------------------------------------------------------------
// Far away, somebody is singing John Dowland's "Flow, my tears" (1600), very slowly and a phrase at a time: one phrase,
// then all of them come to rest on two notes, and then a long silence before the next. Twelve phrases, and round again.
// It is meant to be hardly noticed: loudest out over the well, fainter in the galleries.
//
// Which phrase is sung is told by the clock and not by when the visitor came: every two minutes begins the next, so
// that everybody in the place hears the same one at the same moment (as nearly as their clocks agree), and the whole
// song comes round in twenty-four minutes. A visitor who arrives while one is being sung hears the next. The silences
// are what the phrases leave of their two minutes: between one and one and a half.
//
// The tune is the voice part and the notes under it are the lowest part, both read from a modern edition (IMSLP
// 388371) of which the owner keeps a copy outside the repository. He checked the tune by ear, on a page made for that,
// and gave the twelve phrases. The lowest part is thinned to the notes the harmony turns on, and he has not checked it.
// A rest the song has before or after a phrase is left out. Each strain is here once; the song sings each twice, to
// different words.
//
// Its pitch follows the visitor's height: once round the tower is one octave. And each voice is sung in four octaves at
// once, loudest near the middle of a man's voice and fading to nothing above and below (a Shepard tone). So climbing
// carries the chant up, and it is never any higher: the sound of the staircase that comes back to where it started.
// At the seam, where the visitor's height drops by a whole period, every voice drops an octave and sounds the same.
// That works only for notes within about a fifth of A either way, which the tune is; the notes under it are brought
// into that span, whatever octave the song has them in. It also means a wide leap can be heard as going either way.
//
// A voice is a sawtooth through three bands, which is roughly what a mouth does to a throat. It would not pass for a
// singer close to. Through five seconds of the building, and this quietly, it may.
const CHANT = { A: 110, centre: 205, spread: 0.6, octaves: [-1, 0, 1, 2], every: 120, late: 4 };
// A phrase: its tune (a note, or r for a rest, then how many crotchets), the notes under it, and the note it comes to
// rest on, which is joined by the fifth above. It rests where its last harmony does (A, and once C), or, when that
// harmony leans on to another, where it leans: after E major on A, and after "fled", which ends on A major over C
// sharp, on D.
const PHRASES = [
  ['A4:3 G4:.5 F4:.5 E4:2 C5:4 B4:1 A4:1 G#4:4', 'A:7 G:1 F:4 E:4', 'A'],                           // Flow, my tears, fall from your springs
  ['A4:2 E4:3 E4:1 G4:1 G4:1 F4:2 D4:2 E4:3', 'A:4 C:4 D:2 F:2 E:3', 'A'],                          // Exiled for ever, let me mourn
  ['B4:1 C5:2 A4:2 B4:2 G#4:2 A4:1 C5:1.5 B4:.5 A4:1 G#4:2', 'E:1 A:4 G:2 E:2 F:4 E:2', 'A'],       // Where night's black bird her sad infamy sings
  ['C5:2 B4:1 A4:1 A4:3 G#4:.5 F#4:.5 G#4:2 A4:8', 'C:2 D:2 F:2 E:4 A:8', 'A'],                     // There let me live forlorn
  ['C5:3 B4:1 A4:1 G4:1 C5:3 B4:.5 A4:.5 B4:2 C5:2 G4:2', 'C:8 D:4 C:4', 'C'],                      // Never may my woes be relieved
  ['A4:2 G#4:1 A4:1 F4:1 E4:2', 'A:1 E:2 A:1 D:2 C#:1', 'D'],                                       // Since pity is fled
  ['D4:1 F4:2 r:1 F4:1 A4:2 r:1 A4:1 C5:2', 'D:3 F:4 A:4', 'A'],                                    // and tears and sighs and groans
  ['G4:1 B4:1.5 C5:.5 D5:2 r:1 D4:1 F4:1.5 G4:.5 A4:2 r:1 C5:2 B4:1 C5:1.5 B4:.5 A4:.5 G#4:.5 A4:1 G#4:8', 'C:1 G:2 B:2 D:4 F:2 A:3 G#:1 A:2 F:2 E:8', 'A'],      // My weary days, my weary days, of all joys have deprived
  ['G#4:3 A4:1 B4:2 C5:2 B4:1 A4:1 A4:4 G#4:2 A4:3', 'E:16 A:3', 'A'],                              // Hark, you shadows that in darkness dwell
  ['C5:1 B4:1 C5:1 A4:2 G#4:4', 'A:1 G:1 E:1 F:2 E:4', 'A'],                                        // Learn to contemn light
  ['E5:3 B4:1 D5:3 A4:1 C5:2 B4:2 A4:2 G#4:2', 'C:2 B:4 A:4 G:2 F:2 E:2', 'A'],                     // Happy, happy they that in hell
  ['C5:2 B4:1 A4:1 A4:3 G#4:.5 F#4:.5 G#4:2 A4:8', 'C:2 D:2 F:2 E:4 A:8', 'A'],                     // Feel not the world's despite
].map(([tune, bass, rest]) => {
  // A note's name as semitones from the A above middle C; with no octave given, as the nearest to that A from a fifth below it to a third above.
  const semi = (name) => {
    const m = /^([A-G])(#?)(\d?)$/.exec(name), up = { C: -9, D: -7, E: -5, F: -4, G: -2, A: 0, B: 2 }[m[1]] + (m[2] ? 1 : 0);
    return m[3] ? up + 12 * (Number(m[3]) - 4) : ((up + 7 + 120) % 12) - 7;
  };
  const read = (line) => line.split(' ').map((n) => { const [name, beats] = n.split(':'); return [name === 'r' ? null : semi(name), Number(beats)]; });
  const part = { tune: read(tune), bass: read(bass), rest: [semi(rest), semi(rest) + 7 > 4 ? semi(rest) - 5 : semi(rest) + 7] };
  const beats = (notes) => notes.reduce((sum, n) => sum + n[1], 0);
  if (beats(part.tune) !== beats(part.bass)) throw new Error('a phrase of the chant has a tune and an under-part of different lengths: ' + tune);
  return part;
});
// Which phrase the clock gives at `wall` (seconds since 1970), and how far into its two minutes that is.
function chantWhen(wall) { const slot = Math.floor(wall / CHANT.every); return { slot, phrase: slot % PHRASES.length, into: wall - slot * CHANT.every }; }
const VOWELS = { o: [[430, 4, 1], [820, 6, 0.5], [2500, 8, 0.12]], a: [[620, 4, 1], [1080, 6, 0.6], [2500, 8, 0.15]], u: [[320, 4, 1], [700, 6, 0.25], [2300, 8, 0.05]] };

// One side of the choir. `flat`: how many cents out of tune with the others it is, which is what makes them several.
function chantVoice(vowel, flat, loud) {
  const ctx = sound.ctx, raw = ctx.createGain(), env = ctx.createGain(), level = ctx.createGain();
  env.gain.value = 0; level.gain.value = loud;
  const waver = ctx.createOscillator(), depth = ctx.createGain(); waver.frequency.value = 4.6 + Math.random(); depth.gain.value = 6; waver.connect(depth); waver.start();
  const parts = CHANT.octaves.map((k) => {
    const osc = ctx.createOscillator(), gain = ctx.createGain();
    osc.type = 'sawtooth'; osc.frequency.value = CHANT.A * 2 ** k; osc.detune.value = flat; gain.gain.value = 0;
    depth.connect(osc.detune); osc.connect(gain); gain.connect(raw); osc.start();
    return { osc, gain, k };
  });
  for (const [freq, q, much] of VOWELS[vowel]) {
    const band = ctx.createBiquadFilter(), g = ctx.createGain(); band.type = 'bandpass'; band.frequency.value = freq; band.Q.value = q; g.gain.value = much;
    raw.connect(band); band.connect(g); g.connect(env);
  }
  const chest = ctx.createBiquadFilter(), g = ctx.createGain(); chest.type = 'lowpass'; chest.frequency.value = 380; g.gain.value = 0.35; raw.connect(chest); chest.connect(g); g.connect(env);
  env.connect(level); level.connect(sound.chant);
  return { parts, raw, env, flat, notes: [{ t: 0, semi: 0 }] };
}
function raiseChoir() {
  const ctx = sound.ctx;
  sound.chant = ctx.createGain(); sound.chant.gain.value = 0;
  const dull = ctx.createBiquadFilter(); dull.type = 'lowpass'; dull.frequency.value = 2200;
  const near = ctx.createGain(); near.gain.value = 0.12;                      // a very little of it straight to the ear; the rest by way of the building
  sound.chant.connect(dull); dull.connect(sound.hall); dull.connect(near); near.connect(sound.out);
  sound.choir = [chantVoice('o', -5, 1), chantVoice('a', 6, 1), chantVoice('u', 2, 0.6), chantVoice('u', -3, 0.6)];      // the two sides, and those who sing under them
}
// A voice sings these notes from `at`, joined up, and is silent again afterwards. Gives when it ends. A note of null is
// a rest. `words`: this is the tune, so a note sung twice running is two notes and not one long one.
function sing(voice, at, notes, u, words) {
  let t = at, last = null;
  for (const [semi, beats] of notes) {
    if (semi === null) { voice.env.gain.setTargetAtTime(0, t - 0.1 * u, 0.12 * u); last = null; t += beats * u; continue; }
    for (const p of voice.parts) {
      const f = CHANT.A * 2 ** (p.k + semi / 12);
      if (last === null) p.osc.frequency.setValueAtTime(f, t); else p.osc.frequency.setTargetAtTime(f, t, 0.05);      // a singer slides a little from one note to the next
    }
    if (t === at) voice.env.gain.setTargetAtTime(1, t, 0.3 * u);
    else if (last === null) voice.env.gain.setTargetAtTime(1, t, 0.15 * u);                                           // coming in again after a rest
    else if (words && semi === last) { voice.env.gain.setTargetAtTime(0.3, t - 0.14 * u, 0.04 * u); voice.env.gain.setTargetAtTime(1, t, 0.06 * u); }
    voice.notes.push({ t, semi }); last = semi; t += beats * u;
  }
  voice.env.gain.setTargetAtTime(0, t - 1.2 * u, 0.45 * u);
  return t;
}
// One phrase, from `at`, and its coming to rest. Gives when the last of it has died away. The two sides of the choir
// take the phrases turn about; the others sing what is under the tune, from two beats before it.
function chantEpisode(at, index) {
  const u = sound.opt.u, phrase = PHRASES[index % PHRASES.length], [one, two, lowA, lowE] = sound.choir;
  const [singer, other] = index % 2 ? [two, one] : [one, two];
  for (const v of [one, two, lowA, lowE]) v.notes = v.notes.slice(-1);
  const t = sing(singer, at + 2 * u, phrase.tune, u, true) + 2 * u;           // when they come to rest
  // The singer goes to whichever of the two resting notes is nearer where the tune stopped (G sharp up to A; a G stays), and the other side takes the other.
  const ended = phrase.tune[phrase.tune.length - 1][0], near = (note) => ended + ((((note - ended + 6) % 12) + 12) % 12) - 6;
  const [root, fifth] = phrase.rest, [mine, theirs] = Math.abs(near(root) - ended) <= Math.abs(near(fifth) - ended) ? [near(root), fifth] : [near(fifth), root];
  const under = phrase.bass.map(([semi, beats], i, all) => [semi, beats + (i ? 0 : 2) + (i === all.length - 1 ? 1 : 0)]);
  sing(lowA, at, [...under, [root, 8]], u); sing(lowE, at, [...under, [fifth, 8]], u);
  sing(singer, t, [[mine, 7]], u); sing(other, t + 0.5 * u, [[theirs, 6.5]], u);
  return t + 9 * u;
}
// Every frame: where each voice is in its octaves, for the height the visitor is at; and how much of the chant reaches them.
function chantFrame(now) {
  const turn = withinTower(P.gy) / TOWER_H, key = 1200 * turn, jump = Math.abs(key - sound.key) > 600;      // at the seam the key drops an octave at once
  sound.key = key;
  for (const v of sound.choir) {
    let semi = v.notes[0].semi;
    for (const n of v.notes) if (n.t <= now) semi = n.semi;
    if (!jump && semi === v.semi && Math.abs(key - v.key) < 0.5) continue;      // nothing has moved: leave it be
    v.semi = semi; v.key = key;
    for (const p of v.parts) {
      const off = p.k + semi / 12 + turn - Math.log2(CHANT.centre / CHANT.A), w = Math.exp(-off * off / (2 * CHANT.spread * CHANT.spread));
      if (jump) { p.osc.detune.cancelScheduledValues(now); p.osc.detune.setValueAtTime(v.flat + key, now); p.gain.gain.cancelScheduledValues(now); p.gain.gain.setValueAtTime(w, now); }
      else { p.osc.detune.setTargetAtTime(v.flat + key, now, 0.06); p.gain.gain.setTargetAtTime(w, now, 0.04); }
    }
  }
  const d = Math.max(Math.abs(P.x), Math.abs(P.z)), well = 1 - 0.55 * ease(10.5, 15, d) - 0.2 * ease(19.5, 21.5, d);      // out over the well; in a gallery; out on a balcony
  sound.chant.gain.setTargetAtTime(CHANT_LOUD * MIX.chant * well, now, 0.4);
  if (now < sound.next.chant) return;                                         // one is being sung, or a test has asked for quiet
  if (sound.opt.start) { sound.next.chant = chantEpisode(now + 0.1, sound.phrase++) + 10; return; }      // from the beginning, whatever the clock says, and ten seconds between
  // By the clock. A phrase begins a second into its two minutes, and somebody who comes up to `late` seconds after
  // that still gets it, that much behind everybody else. Later than that, they wait for the next.
  const when = chantWhen(liveClock());                                         // the same clock the sphere goes by (50-furnish.js), which #clock= can set
  if (when.slot === sound.slot) return;
  sound.slot = when.slot;
  if (when.into < CHANT.late) sound.next.chant = chantEpisode(now + Math.max(0.1, 1 - when.into), when.phrase);
}
const CHANT_LOUD = 0.07, CLOTH_LOUD = 0.025;

// Called every frame while walking.
function soundFrame(evenIfSilent) {
  const ctx = sound.ctx;
  if (!ctx || !sound.on || (ctx.state !== 'running' && !evenIfSilent)) return;
  const now = ctx.currentTime, speed = Math.hypot(P.vx, P.vz);
  // The visitor's own movement: the robe, and no footfall. How far they have come says where they are in their stride,
  // which is longer at a run, so that hurrying is two and a half to the second and not ten. (The walking library's `bob`
  // is the nod of the head, several to a stride: the first cut took it for the stride.)
  const here = [P.x, P.z], moved = sound.at ? Math.min(Math.hypot(here[0] - sound.at[0], here[1] - sound.at[1]), 1) : 0;
  sound.at = here; sound.since += moved;
  const stride = 0.75 + 0.25 * speed;
  if (speed < 0.3) sound.since = stride * 0.5;                                 // standing: half way through a stride, which is where the robe swings widest
  else if (sound.since > stride) sound.since = 0;
  // The robe: louder the faster they go, and it swings with the stride.
  const swing = 0.6 + 0.4 * Math.sin(PI * clamp(sound.since / stride, 0, 1));
  sound.cloth.gain.setTargetAtTime(CLOTH_LOUD * MIX.robe * ease(0.3, 2.7, speed) * (0.7 + 0.3 * Math.min(speed / 5.6, 1)) * swing, now, 0.07);
  sound.hiss.frequency.setTargetAtTime((PHONE ? 1500 : 2200) + (PHONE ? 110 : 180) * Math.min(speed, 5.6), now, 0.2);
  if (sound.chant) chantFrame(now);
  // What comes through the portals, by how near each is.
  for (const p of sound.portals) {
    const d = Math.hypot(P.x - p.view.at.x, P.z - p.view.at.z), near = Math.abs(P.gy - p.view.at.y) < 1 ? clamp(1 - (d - 1) / 6.5, 0, 1) : 0;
    p.gain.gain.setTargetAtTime(0.05 * p.loud * near * near, now, 0.25);
    if (p.music && near > 0.01) {                          // music: round and round while someone is near, from its beginning (or from one of its beginnings: `from` in MUSIC)
      if (!p.playing) { p.playing = ctx.createBufferSource(); p.playing.buffer = p.music; p.playing.loop = true; p.playing.connect(p.into); p.playing.start(now + 0.05, p.from ? p.from[Math.floor(Math.random() * p.from.length)] : 0); }
      p.quiet = now + 2;
    } else if (p.playing && now > p.quiet) { p.playing.stop(); p.playing.disconnect(); p.playing = null; }      // and stopped a moment after they have gone, when it is no longer heard
    if (p.bubbles && near > 0.03 && now > p.next) {        // one, two or three together, and then a while with none
      let t = now + 0.05;
      for (let i = 0, n = 1 + Math.floor(Math.random() * 3); i < n; i++) { gloop(t, p.into); t += 0.16 + 0.2 * Math.random(); }
      p.next = t + 1.2 + 3.5 * Math.random();
    }
  }
  // And what happens by itself.
  if (now > sound.next.steps) {                            // someone walking, a long way off, where nobody is
    const n = 4 + Math.floor(Math.random() * 7), gap = 0.5 + 0.2 * Math.random();
    for (let i = 0; i < n; i++) tread(now + i * gap + 0.03 * Math.random(), 0.4 * MIX.tread);
    sound.next.steps = now + 50 + 70 * Math.random();
  }
  if (now > sound.next.pen) {                              // a pen: a few strokes, a pause, a few more
    let t = now;
    for (let i = 0, n = 3 + Math.floor(Math.random() * 6); i < n; i++) { const len = 0.09 + 0.22 * Math.random(); rustle(t, 3800 + 2500 * Math.random(), 2600 + 2000 * Math.random(), len, 0.011 * MIX.fx, [sound.out, sound.hall], 2.5); t += len + (Math.random() < 0.25 ? 0.5 : 0.06); }
    sound.next.pen = now + 14 + 30 * Math.random();
  }
  if (now > sound.next.page) { rustle(now, 2600, 500, 0.42, 0.03 * MIX.fx, [sound.out, sound.hall], 0.8); rustle(now + 0.4, 700, 300, 0.1, 0.03 * MIX.fx, [sound.out, sound.hall], 0.8); sound.next.page = now + 35 + 60 * Math.random(); }
  if (now > sound.next.creak) {                            // the building, settling
    const osc = ctx.createOscillator(), band = ctx.createBiquadFilter(), gain = ctx.createGain(), len = 1.2 + Math.random();
    osc.type = 'sawtooth'; osc.frequency.setValueAtTime(62 + 30 * Math.random(), now); osc.frequency.linearRampToValueAtTime(80 + 40 * Math.random(), now + len);
    band.type = 'bandpass'; band.frequency.value = 420 + 300 * Math.random(); band.Q.value = 9;
    gain.gain.setValueAtTime(0, now); gain.gain.linearRampToValueAtTime(0.05 * MIX.fx, now + len * 0.4); gain.gain.linearRampToValueAtTime(0, now + len);
    osc.connect(band); band.connect(gain); gain.connect(sound.far); osc.start(now); osc.stop(now + len + 0.1);
    sound.next.creak = now + 60 + 90 * Math.random();
  }
}

// Since nobody who works on this can hear it: how loud something is, in decibels below full, and the pitch that is
// strongest in it between 150 and 420 Hz, as it is `ms` from now. `what`: 'out' (everything), 'chant', 'cloth', or a node.
function soundListen(what = 'out', ms = 400) {
  const ctx = sound.ctx, node = typeof what === 'string' ? { out: sound.out, chant: sound.chant, cloth: sound.cloth }[what] : what, an = soundEar(node);
  return new Promise((done) => setTimeout(() => { const heard = soundRead(an); node.disconnect(an); done(heard); }, ms));
}
// Something to listen with, and what it has just heard: how loud, and the strongest pitch between 150 and 420 Hz.
function soundEar(node) { const an = sound.ctx.createAnalyser(); an.fftSize = 16384; an.smoothingTimeConstant = 0; node.connect(an); return an; }
function soundRead(an) {
  const ctx = sound.ctx, wave = new Float32Array(an.fftSize), spec = new Float32Array(an.frequencyBinCount), bin = ctx.sampleRate / an.fftSize;
  an.getFloatTimeDomainData(wave); an.getFloatFrequencyData(spec);
  let sum = 0; for (const x of wave) sum += x * x;
  let top = Math.ceil(150 / bin); for (let i = top; i * bin < 420; i++) if (spec[i] > spec[top]) top = i;
  const [l, m, r] = [spec[top - 1], spec[top], spec[top + 1]], hz = (top + 0.5 * (l - r) / (l - 2 * m + r)) * bin;      // between the bins, by the curve through three of them
  const semi = Math.round(12 * Math.log2(hz / 110));
  return { db: +(10 * Math.log10(sum / wave.length + 1e-12)).toFixed(1), hz: +hz.toFixed(1), note: ['A', 'A#', 'B', 'C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#'][((semi % 12) + 12) % 12] };
}
// Whether a portal's music is heard where it should be and not elsewhere: for a test. The visitor is stood at each
// portal that has music and then far from it, and what comes through that portal is measured both times.
async function musicHeard() {
  soundAsked();
  if (!sound.ctx) return 'no sound here';
  const wait = (ms) => new Promise((done) => setTimeout(done, ms)), was = [P.x, P.z, P.gy], said = [];
  const tick = setInterval(() => soundFrame(true), 30);
  for (const p of sound.portals.filter((portal) => portal.ready)) {
    await p.ready;
    if (!p.music) { said.push(p.view.portal.key + ': no music came'); continue; }
    const under = p.made ? p.made.gain.value : 0; if (p.made) p.made.gain.value = 0;       // a made sound under the music would be heard in its place: hushed while this listens
    P.x = p.view.at.x; P.z = p.view.at.z; P.gy = p.view.at.y; await wait(1500); const near = (await soundListen(p.gain, 900)).db;
    P.x = 0; P.z = 0; P.gy = p.view.at.y + 7; await wait(2500); const far = (await soundListen(p.gain, 600)).db;
    if (p.made) p.made.gain.value = under;
    said.push(p.view.portal.key + ': ' + Math.round(p.music.duration) + ' seconds of music, ' + (near > -70 ? 'heard' : 'not heard') + ' at its portal and ' + (far > -90 ? 'heard' : 'not heard') + ' away from it');
  }
  clearInterval(tick); [P.x, P.z, P.gy] = was;
  return said.join('; ') || 'no portal has music';
}
// The notes of every phrase of the tune, as they are heard and not as they were written down: for a test. Each phrase
// is given a voice of its own and all are sung at once, so that it takes as long as the longest and no longer. Nothing
// of them reaches the visitor.
function chantHeard() {
  soundAsked();
  const ctx = sound.ctx, u = sound.opt.u, mine = sound.choir.length;
  sound.next.chant = Infinity;
  const tick = setInterval(() => soundFrame(true), 30);
  // Everything is made first, the singing is set going a while ahead, and only then, in a turn of its own, is the
  // listening arranged. Making twelve voices and giving them their notes takes the browser the best part of a second,
  // in which the sound's clock as the page reads it stands still: a moment to listen at that was reckoned in the same
  // turn came late by as much, and the first note of a phrase was now and then heard as its second. Each listening
  // waits by the sound's own clock, half of what is left at a time, and one that still comes after its note has ended
  // is marked with a question mark, not given as a note.
  const voices = PHRASES.map(() => { const voice = chantVoice('o', 0, 0); sound.choir.push(voice); return { voice, ear: soundEar(voice.raw) }; });
  const later = (then) => new Promise((done) => setTimeout(() => done(then()), 60));
  const hear = (ear, when) => new Promise((done) => {
    const wait = () => { const left = when - ctx.currentTime; if (left > 0.004) setTimeout(wait, Math.max(4, left * 500)); else done(soundRead(ear).note + (left < -0.1 ? '?' : '')); };
    wait();
  });
  return later(() => { const at = ctx.currentTime + 2; voices.forEach(({ voice }, i) => sing(voice, at, PHRASES[i].tune, u, true)); })
    .then(() => later(() => Promise.all(PHRASES.map((phrase, i) => {
      const { voice, ear } = voices[i];
      return Promise.all(phrase.tune.filter((n) => n[0] !== null).map(([, beats], k) => {
        const from = voice.notes[1 + k].t;
        return hear(ear, Math.min(from + beats * u - 0.05, from + 1.5 * u));      // late in a short note, and before a long one dies away
      })).then((notes) => (i + 1) + ': ' + notes.join(' '));
    }))))
    .then((all) => { clearInterval(tick); for (const v of sound.choir.splice(mine)) v.raw.disconnect(); return all; });
}
