// ===========================================================================
// Ink. Every surface of the Interstice is drawn by one shader, which knows
// nothing of colour: it has paper, and it has ink, and it decides how much ink.
//
//   Tone.     How dark a surface should be comes from which way it faces (the
//             light of an engraving always falls from the upper left), from a
//             shade the builder gives it (the underside of a gallery, the back
//             of a niche), and from how far away it is: distance bleaches
//             everything toward bare paper, which is all the sky there is.
//             One kind of surface is all ink, whatever its tone (style 3):
//             the shadow inside a figure's cowl, and nothing else.
//   Hatching. Tone is laid down as lines: one set for light shadow, a second
//             crossing it for deeper, a third for the darkest. The lines are
//             fixed to the surface (they are worked out from the surface's own
//             coordinates, in metres), so they stay put as the visitor moves.
//             Their spacing is chosen from how big a metre looks at that spot,
//             so that near and far are hatched at about the same closeness on
//             the screen, as on a print; between one spacing and the next,
//             every other line thins away to nothing.
//   Strokes.  A line is not ruled. It is a row of separate strokes of a pen,
//             each with its own beginning and end, its own bend and weight.
//             Strokes are laid in patches, a dozen side by side, and each
//             patch leans its own way. Light shadow is fewer and shorter
//             strokes, not fainter ones. The owner asked for hatching by a
//             hand and not by a machine (December 2026): the numbers that
//             say how loose it is are uStroke, uPatch, uLean and uSwerve.
//   Outline.  Each corner of a face carries how far it is from each of the
//             face's inked edges (aEdge: the builder in 20-build.js works it
//             out). Near an edge, ink. A round thing (a column) has no edges
//             where it turns away, so it is inked where it faces sideways.
//             An edge along which a face carries on into another in the
//             same plane is not inked: the builder sees to that (finish).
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
  uStroke: { value: 12 },                              // how long a stroke of the pen is, and so a patch of hatching, in spacings (and up to twice that)
  uPatch: { value: 8 },                                // how many strokes side by side make a patch (and up to twice that)
  uLean: { value: 0.42 },                              // how far the strokes of one patch may lean from those of the next: about this many radians, either way from the middle
  uSwerve: { value: 0.12 },                            // metres: how far the hatching wanders from true over a metre or so
  uTime: { value: 0 },
};

const INK_VERTEX = /* glsl */`
attribute vec3 aOffset;        // which copy of the tower this is: where its corner is
attribute vec4 aEdge;          // how far this corner is from each inked edge of its face, in metres
attribute vec4 aParam;         // shade to add; style (0 plain, 1 balusters, 2 paving, 3 shadow so deep that it is all ink); turn of the hatching; 1 for a round thing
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
uniform float uFog, uSpacing, uLine, uStroke, uPatch, uLean, uSwerve;
varying vec3 vPos; varying vec3 vN; varying vec2 vUv; varying vec4 vEdge; varying vec4 vParam;
varying vec3 vTint;

// Numbers about nothing, got from where a thing is: the same thing has the same numbers every time it is drawn.
vec3 hash3(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973));
  q += dot(q, q.yxz + 33.33);
  return fract((q.xxy + q.yzz) * q.zyx);
}
// The picture of random numbers, read so that it changes smoothly from place to place, and always at its full size: read at a
// size that depended on how far off the surface is, what is made from it would slide about as the visitor walked.
vec4 drift(vec2 p) {
  p *= 256.0;
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return textureLod(uNoise, (i + f + 0.5) / 256.0, 0.0);
}

// The ink of one line at this pixel, within one patch of hatching. A line is not ruled: it is a stroke of a pen, which begins
// and ends where it happens to, is pressed at its start and lifts toward its end, and bends a little; and in light shadow it
// is short, and as likely as not to be left out.
// at: a number for the line. d: how far this pixel is from it, in metres. fu: how far along the patch, 0 to 1. L: the patch's
// length. wid: the width wanted. sp, pc, pt: the spacing of the lines, and the size of a pixel across them and along.
// dark: 0 for light shadow, 1 for the deepest.
float stroke(float at, float d, float fu, float L, float wid, float sp, float pc, float pt, float dark) {
  vec3 h = hash3(vec2(at * 37.0 + 0.19, L * 57.0)), k = hash3(vec2(at * 37.0 + 0.53, L * 31.0));
  float gap = mix(0.34, 0.1, smoothstep(0.4, 1.8, wid / pc)) * (1.0 - 0.75 * dark);      // deep shadow is worked right up to the edge of the patch
  float a = h.x * gap, b = 1.0 - h.y * gap;
  float soft = max(0.03, 1.5 * pt / L);
  float along = smoothstep(a, a + soft, fu) * (1.0 - smoothstep(b - 3.0 * soft, b, fu));
  float m = fu - 0.5;
  d += sp * ((k.x - 0.5) * 0.4 + (h.z - 0.5) * 0.7 * m + (k.y - 0.5) * 1.6 * (m * m - 0.08));
  // A pen makes no line thinner than its point. Where less ink is wanted than that, there are fewer strokes, not fainter ones.
  float least = 0.85 * pc;
  float there = clamp((wid / least * 1.2 - k.z) / 0.2, 0.0, 1.0);
  wid = max(wid, least) * (0.7 + 0.6 * fract(h.z * 13.7)) * mix(1.12, 0.72, smoothstep(a, b, fu));
  return there * along * min(wid / pc, 1.0) * clamp((0.5 * max(wid, pc) - abs(d)) / pc + 0.5, 0.0, 1.0);
}

// One set of lines. c: the coordinate across them, in metres; t: along them. w: how much of the paper they should cover, 0 to 1.
// press: the weight of the hand here, 0 to 1.
//
// The lines are laid in patches, as a hand lays them: a dozen strokes side by side, all begun near one edge of the patch and
// ended near the other, all leaning the same way, which is not quite the way of the patch beside it.
float lines(float c, float t, float w, float press) {
  float pc = max(length(vec2(dFdx(c), dFdy(c))), 1e-6), pt = max(length(vec2(dFdx(t), dFdy(t))), 1e-6);      // metres to a pixel, across and along
  float sp = pc * uSpacing;                                  // the spacing wanted here, in metres
  float lv = log2(sp / 0.01), n = floor(lv), f = lv - n, S = 0.01 * exp2(n);
  // A patch is so many spacings wide and long, and the patches stand in columns, each column begun in a place of its own, so
  // that their ends do not line up across the wall. As the spacing doubles so must the patches: the small give way to the
  // large here and there first and everywhere in the end, and never all at once.
  vec2 size = vec2(uPatch, uStroke) * S * 2.0, cell;
  cell.x = floor(c / size.x); float along = t / size.y + hash3(vec2(cell.x, size.x * 91.0)).x; cell.y = floor(along);
  if (hash3(cell + S * 113.0).y >= f) {
    size *= 0.5;
    cell.x = floor(c / size.x); along = t / size.y + hash3(vec2(cell.x, size.x * 91.0)).x; cell.y = floor(along);
  }
  vec3 lay = hash3(cell * vec2(1.0, 1.7) + size.y * 57.0);
  float fu = along - cell.y;
  float dark = smoothstep(0.22, 0.5, w), lean = lay.x - 0.5;
  lean *= (0.35 + 2.6 * abs(lean)) * (1.0 - 0.45 * dark);                    // most patches lean a little and a few a good deal; in deep shadow the hand is steadier, or the paper would show between them
  c += lean * uLean * size.y * (fu - 0.5) + (lay.y - 0.5) * sp;               // the lean of this patch, and where its lines happen to fall
  // The nearest line of each of two kinds: every other line thins away, and then is left out, as the next spacing takes over.
  float x = c / (2.0 * S), even = floor(x + 0.5) * 2.0 * S, odd = (floor(x) + 0.5) * 2.0 * S;
  float heavy = (0.82 + 0.6 * press) * (0.8 + 0.4 * lay.z);
  float wOdd = S * w * (1.0 - f) * heavy, wEven = 2.0 * S * w * heavy - wOdd;
  float id = cell.y * 0.37 + cell.x * 0.11;
  return max(stroke(even + id, c - even, fu, size.y, wEven, sp, pc, pt, dark), stroke(odd + id, c - odd, fu, size.y, wOdd, sp, pc, pt, dark));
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
    // A baluster is round, and this is a flat picture of one. Seen from the side, a round thing hides more of what is
    // behind it: by one over the cosine. So they thicken as the eye moves round, and close up, as a real row does.
    r /= max(abs(dot(normalize(toEye.xz), normalize(N.xz + 1e-5))), 0.1);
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
  // The hand does not keep its angle: over a metre or so the lines of each set swing one way and then the other, each set by itself.
  vec4 sway = drift(uv * 0.0035) - 0.5;
  tone *= 0.86 + 0.5 * (sway.w + 0.5) * (1.0 - tone);        // nor its patience: some patches are worked over more than others
  float h1 = lines(dot(uv, d1) + sway.x * uSwerve, dot(uv, vec2(-d1.y, d1.x)), smoothstep(0.1, 0.5, tone) * 0.36, quick.y);
  float h2 = lines(dot(uv, d2) + sway.y * uSwerve, dot(uv, vec2(-d2.y, d2.x)), smoothstep(0.4, 0.74, tone) * 0.44, quick.x);
  float h3 = lines(dot(uv, d3) + sway.z * uSwerve, dot(uv, vec2(-d3.y, d3.x)), smoothstep(0.66, 0.96, tone) * 0.68, quick.z);
  float hatch = 1.0 - (1.0 - h1) * (1.0 - h2) * (1.0 - h3);
  if (style > 2.5) hatch = max(hatch, 0.97);                 // worked over until no paper is left: the inside of a hood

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
