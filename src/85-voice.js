// ===========================================================================
// Voice chat, and the sound controls at the top of the page. Both are
// wwwad-core's shared code: wwwad-voice.js works the microphone and plays
// the people nearby, and wwwad-sound.js is the loudspeaker, the microphone
// button and the menu a visitor works them with. This file tells them about
// this place. docs/SOUND.md says what may be changed here and what may
// not; node_modules/wwwad-core/docs/VOICE.md is the guide.
//
// A visitor who has joined in hears the others who have, each quieter with
// distance and from the side they are on, and can speak to them. Nobody else
// hears or is heard. With no server, or with no "voice" entry in place.json,
// there is no microphone and nobody to hear, and the loudspeaker works the
// tower's own sound alone (70-sound.js), which every visitor has.
//
// The controls are called `soundControls` here, where the template this came
// from calls them `sound`: that name was already the tower's own sound's.
// The tests are given them as __dbg.sound all the same, since the shared
// voice test looks for them there (90-walk.js).
// ===========================================================================

// How voices sound in this place, and how loud they and the tower's own sound are: the owner's numbers, found by ear on
// the deployed site with someone talking to him (22 December 2026), and nobody else's. He signs in and joins in, and then
// opens the site with ?sound=tune after its address, which adds "Tuning" to the sound menu (a visitor is not shown it);
// he moves the sliders, presses "Copy settings as JSON" before leaving the page, and what it copied is put here whole,
// in place of what is here. The voice code takes its own numbers from it (`tune`: a long, bright echo, as a tall well of
// stone gives, and how much the far ear hears of someone to one side) and the sound controls take theirs (`mix`: the
// tower's own sound as it is made in 70-sound.js, and voices at 65% of full, since this is a quiet place). Both sliders
// in the menu read 100% at this mix. After a change here he presses "Reset the mix" in his own browser, which still
// remembers the two sliders at the top, or he hears the mix twice over. The numbers under "Tuning" are remembered by no
// browser (since 2 January 2027; until then the section was "Advanced", and every visitor who had joined in had it).
// Do not change these without him. docs/SOUND.md has the whole of it.
const SOUND_SETTINGS = {"backgroundPercent":100,"voicesPercent":65,"farEar":0.3,"farDelay":true,"farDelayMs":1,"reverb":0.15,"reverbSeconds":3,"reverbBright":12000,"reverbDelayMs":25,"reverbFar":0.2};

let voice = null;                                          // voice chat, once the page has a connection to ask
let soundControls = null;                                  // the loudspeaker, the microphone and their menu
const voiceRight = new THREE.Vector3();

function bindSound() {
  if (net.client) voice = wwwadVoice({
    client: net.client,
    me: () => [P.x, P.gy, P.z],                             // where this visitor is: their feet, as the server is told (80-visitors.js)
    // Where someone else is, as the server has them: in this tower, and not in any of the copies of it that they are also
    // drawn in (80-visitors.js). The server measures earshot the same way, and knows nothing of the tower coming round.
    where: (id) => { const v = net.visitors.get(id); return v ? [v.x, v.y, v.z] : null; },
    // The way the right-hand side of the view points: what is on the right of the screen is heard in the right ear.
    right: () => { camera.updateMatrixWorld(); voiceRight.setFromMatrixColumn(camera.matrixWorld, 0); return [voiceRight.x, voiceRight.y, voiceRight.z]; },
    tune: SOUND_SETTINGS,                                   // how voices sound here: the owner's numbers, above
    changed: (what) => { if (soundControls) soundControls.voiceChanged(what); },
    notice: (text) => { if (soundControls) soundControls.note(text); },
  });
  soundControls = wwwadSound({
    buttons: $('sound'), box: $('soundBox'), buttonClass: 'chip', voice,
    mix: SOUND_SETTINGS,                                    // how loud voices and the tower's own sound are: the owner's, from the same numbers
    // The tower's own sound (70-sound.js): the loudspeaker works it and voices together, and the menu has a slider for each.
    background: (play, level) => playSound(play, level), backgroundLabel: 'The tower',
    wake: () => { wakeSound(); if (voice) voice.wake(); },
    closeOthers: closePlaces,                               // the sound menu and the Places menu open in the same corner: one at a time
    refocus: () => canvas.focus({ preventScroll: true }),   // after a press on one of these buttons the keys still walk
  });
  $('placesBtn').addEventListener('click', () => soundControls.closeMenu());
}
