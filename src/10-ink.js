// ===========================================================================
// Ink. Every surface of the Interstice is drawn by one shader, which knows
// nothing of colour: it has paper, and it has ink, and it decides how much ink.
//
//   Tone.     How dark a surface should be comes from which way it faces (the
//             light of an engraving always falls from the upper left), from a
//             shade the builder gives it (the underside of a gallery, the back
//             of a niche), and from how far away it is: distance bleaches
//             everything toward bare paper, which is all the sky there is.
//   Hatching. Tone is laid down as lines: one set for light shadow, a second
//             crossing it for deeper, a third for the darkest. The lines are
//             fixed to the surface (they are worked out from the surface's own
//             coordinates, in metres), so they stay put as the visitor moves.
//             Their spacing is chosen from how big a metre looks at that spot,
//             so that near and far are hatched at about the same closeness on
//             the screen, as on a print; between one spacing and the next,
//             every other line thins away to nothing.
//   Outline.  Each corner of a face carries how far it is from each of the
//             face's inked edges (aEdge: the builder in 20-build.js works it
//             out). Near an edge, ink. A round thing (a column) has no edges
//             where it turns away, so it is inked where it faces sideways.
//   The hand. A small picture of random numbers, fixed to the surface like
//             the hatching, makes the lines wander, thicken and thin.
//
// The colours are written as a screen shows them and are not converted on the
// way out, so PAPER here is exactly the page's background.
// ===========================================================================

// A stream of numbers that is the same every time the page opens, so that the place is the same place for everyone.
function seeded(seed) {
  let a = seed >>> 0;
  return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

const noiseTexture = (() => {
  const n = 256, data = new Uint8Array(n * n * 4), r = seeded(1759);
  for (let i = 0; i < data.length; i++) data[i] = Math.floor(r() * 256);
  const t = new THREE.DataTexture(data, n, n, THREE.RGBAFormat);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.needsUpdate = true;
  return t;
})();

const rgb = (hex) => new THREE.Vector3((hex >> 16 & 255) / 255, (hex >> 8 & 255) / 255, (hex & 255) / 255);
const inkUniforms = {
  uPaper: { value: rgb(PAPER) }, uInk: { value: rgb(INK) },
  uLight: { value: new THREE.Vector3(0.45, 0.7, 0.55).normalize() },      // toward the light: above, and from the south and the east. Faces that look north or west are in shadow
  uNoise: { value: noiseTexture },
  uFog: { value: Q.fog },
  uSpacing: { value: 5.2 },                            // pixels between hatching lines
  uLine: { value: 0.95 },                              // pixels: half the width of an outline
  uTime: { value: 0 },
};

const INK_VERTEX = /* glsl */`
attribute vec3 aOffset;        // which copy of the tower this is: where its corner is
attribute vec4 aEdge;          // how far this corner is from each inked edge of its face, in metres
attribute vec4 aParam;         // shade to add; style (0 plain, 1 balusters, 2 paving); turn of the hatching; 1 for a round thing
varying vec3 vPos; varying vec3 vN; varying vec2 vUv; varying vec4 vEdge; varying vec4 vParam;
varying vec3 vTint;            // a figure's own colour, washed over the paper it is drawn on; less than nothing for "none"
void main() {
  #ifdef USE_INSTANCING_COLOR
    vTint = instanceColor;
  #else
    vTint = vec3(-1.0);
  #endif
  #ifdef USE_INSTANCING
    vec3 p = (instanceMatrix * vec4(position, 1.0)).xyz;
    vN = mat3(instanceMatrix) * normal;
  #else
    vec3 p = position + aOffset;
    vN = normal;
  #endif
  vPos = p; vUv = uv; vEdge = aEdge; vParam = aParam;
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}`;

const INK_FRAGMENT = /* glsl */`
precision highp float;
uniform vec3 uPaper, uInk, uLight;
uniform sampler2D uNoise;
uniform float uFog, uSpacing, uLine;
varying vec3 vPos; varying vec3 vN; varying vec2 vUv; varying vec4 vEdge; varying vec4 vParam;
varying vec3 vTint;

// One set of parallel lines. c: the coordinate across them, in metres. w: how much of the paper they should cover, 0 to 1.
// wob: two random numbers about nothing, for the wander of the line and the weight of the hand.
float lines(float c, float w, vec2 wob) {
  float pc = max(length(vec2(dFdx(c), dFdy(c))), 1e-6);      // metres of c to a pixel
  float sp = pc * uSpacing;                                  // the spacing wanted here, in metres
  float lv = log2(sp / 0.01), n = floor(lv), f = lv - n, S = 0.01 * exp2(n);
  float x = (c + wob.x * sp * 0.3) / (2.0 * S);
  // The nearest line of each kind, and a number of its own for each, got from where it lies: no two lines are quite alike,
  // and a line keeps its number when the spacing changes round it.
  float iEven = floor(x + 0.5), iOdd = floor(x) + 0.5;
  vec2 own = fract(sin(vec2(iEven, iOdd) * S * 912.7 + 1.3) * 43758.5453);
  float dEven = abs(x - iEven) * 2.0 * S + (own.x - 0.5) * sp * 0.2, dOdd = abs(x - iOdd) * 2.0 * S + (own.y - 0.5) * sp * 0.2;
  dEven = abs(dEven); dOdd = abs(dOdd);
  float press = 0.72 + 0.56 * wob.y;
  float wOdd = S * w * (1.0 - f) * press * (0.6 + 0.8 * own.y), wEven = (2.0 * S * w * press - S * w * (1.0 - f) * press) * (0.6 + 0.8 * own.x);      // every other line thins away as the next spacing takes over
  float a = min(wEven / pc, 1.0) * clamp((0.5 * max(wEven, pc) - dEven) / pc + 0.5, 0.0, 1.0);
  float b = min(wOdd / pc, 1.0) * clamp((0.5 * max(wOdd, pc) - dOdd) / pc + 0.5, 0.0, 1.0);
  return max(a, b);
}

void main() {
  vec3 N = normalize(vN);
  vec3 toEye = cameraPosition - vPos;
  float dist = length(toEye);
  float fade = pow(clamp(1.0 - dist / uFog, 0.0, 1.0), 1.25);      // 1 close to, 0 where the paper has taken everything
  vec2 uv = vUv;
  vec4 slow = texture2D(uNoise, uv * 0.006);                 // wanders over two thirds of a metre
  vec4 quick = texture2D(uNoise, uv * 0.09 + 0.37);          // over a few centimetres
  float style = vParam.y;
  float tone = vParam.x + (1.0 - (dot(N, uLight) * 0.5 + 0.5)) * 0.8;
  float extra = 0.0;                                         // ink that is not hatching: the drawn parts of a baluster, the joints of paving

  if (style > 0.5 && style < 1.5) {
    // A row of balusters, drawn on a flat panel: what is not baluster is thrown away, and far off they close up into a grey band.
    float pitch = 0.3, px = max(fwidth(uv.x), 1e-5);
    float a = (fract(uv.x / pitch) - 0.5) * pitch, h = uv.y / 0.8;
    float r = 0.034 + 0.062 * smoothstep(0.06, 0.3, h) * (1.0 - smoothstep(0.3, 0.92, h)) + 0.03 * (step(h, 0.07) + step(0.93, h));
    r = mix(r, pitch * 0.55, smoothstep(0.03, 0.09, px));
    float q = abs(a) - r;
    if (q > 0.0) discard;
    tone = 0.1 + 0.42 * smoothstep(0.1, 0.5, a / r);         // round: in shadow on one side, bare on the other
    extra = clamp(1.3 + q / px, 0.0, 1.0) * (1.0 - smoothstep(0.03, 0.07, px));
  } else if (style > 1.5 && style < 2.5) {
    // Paving: joints every 1.3 m, staggered from row to row, drawn by a hand that did not use a ruler.
    vec2 g = uv / 1.3 + (slow.xy - 0.5) * 0.035;
    g.x += 0.5 * floor(g.y);
    vec2 d = abs(fract(g) - 0.5), pg = max(fwidth(g), vec2(1e-5));
    float joint = min((0.5 - d.x) / pg.x, (0.5 - d.y) / pg.y);
    extra = clamp(0.9 - joint, 0.0, 1.0) * (0.35 + 0.45 * quick.z) * smoothstep(0.25, 0.0, max(pg.x, pg.y));
  }

  tone = clamp(tone, 0.0, 1.0) * mix(0.45, 1.0, fade);       // far things are lighter, as well as fainter

  // The hatching: three sets of lines, each beginning where the one before has done what it can.
  float turn = vParam.z;
  vec2 d1 = vec2(cos(turn + 0.82), sin(turn + 0.82)), d2 = vec2(cos(turn + 2.05), sin(turn + 2.05)), d3 = vec2(cos(turn + 0.08), sin(turn + 0.08));
  vec2 wob = vec2(slow.x - 0.5, quick.y);
  float h1 = lines(dot(uv, d1), smoothstep(0.1, 0.5, tone) * 0.36, wob);
  float h2 = lines(dot(uv, d2), smoothstep(0.4, 0.74, tone) * 0.38, vec2(slow.y - 0.5, quick.x));
  float h3 = lines(dot(uv, d3), smoothstep(0.66, 0.96, tone) * 0.55, vec2(slow.z - 0.5, quick.z));
  float hatch = 1.0 - (1.0 - h1) * (1.0 - h2) * (1.0 - h3);

  // The outline: ink within a line's width of an inked edge, in pixels, heavier close to.
  vec4 e = vEdge / max(fwidth(vEdge), vec4(1e-6));
  float de = min(min(e.x, e.y), min(e.z, e.w)) + (quick.x - 0.5) * 1.1;
  float lw = uLine * (0.8 + 0.5 * slow.w) * (1.0 + 1.1 * clamp(1.0 - dist / 14.0, 0.0, 1.0));
  float outline = clamp(lw - de + 0.5, 0.0, 1.0);
  if (vParam.w > 0.5) {
    float rim = 1.0 - abs(dot(N, toEye / dist));
    outline = max(outline, clamp((rim - 0.9) / max(fwidth(rim), 1e-4) + 0.5, 0.0, 1.0));
  }

  float ink = max(max(hatch, extra) * 0.92, outline) * pow(fade, 0.7);
  vec3 paper = uPaper * (1.0 - 0.06 * (slow.z - 0.5) - 0.05 * (quick.w - 0.5));      // the grain of the paper, on the surface and not on the screen
  paper *= 1.0 - 0.13 * tone * fade;                                               // and the faintest wash in the shadows
  if (vTint.r >= 0.0) paper *= mix(vec3(1.0), vTint / uPaper, 0.62 * fade);          // a wash of watercolour: the paper still shows through it
  gl_FragColor = vec4(mix(paper, uInk, ink), 1.0);
}`;

const inkMaterial = new THREE.ShaderMaterial({ uniforms: inkUniforms, vertexShader: INK_VERTEX, fragmentShader: INK_FRAGMENT });
