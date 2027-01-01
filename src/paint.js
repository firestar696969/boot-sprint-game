// Patterns painted over a car's colour, in a second colour of your choice.
//
// A pattern is a small sum that says, for a point on the bodywork, how much of the second colour
// shows there (0 to 1). x is sideways, y is up and z runs from the tail (-2.2) to the nose (2.3),
// in metres. It is written twice: once for the graphics chip, and once in plain JavaScript for the
// simple far-away copy of the car, which is coloured corner by corner.
import * as THREE from "three";

// need = badges you must have earned. Add new ones at the end.
export const PATTERNS = {
  Plain:    { need: 0,  look: () => 0, glsl: "0.0" },
  Stripes:  { need: 0,  look: x => Math.abs(x) > .09 && Math.abs(x) < .3 ? 1 : 0, glsl: "within( abs( p.x ), .09, .3 )" },
  "Two-tone": { need: 2, look: (x, y) => y < .68 ? 1 : 0, glsl: "1.0 - soft( p.y, .68 )" },
  Flash:    { need: 4,  look: (x, y, z) => Math.abs(x) > .55 && Math.abs(y - .7 - z * .035) < .15 * (1 - (z + 2.2) / 4.8) ? 1 : 0,
              glsl: "soft( abs( p.x ), .55 ) * ( 1.0 - soft( abs( p.y - .7 - p.z * .035 ), .15 * ( 1.0 - ( p.z + 2.2 ) / 4.8 ) ) )" },
  Fade:     { need: 6,  look: (x, y, z) => THREE.MathUtils.smoothstep(z, -1.2, 1.7), glsl: "smoothstep( -1.2, 1.7, p.z )" },
  Slash:    { need: 9,  look: (x, y, z) => { const s = (z + y * .8 + 1.5) / .42; return s > 0 && s < 3 && s % 1 < .55 ? 1 : 0; },
              glsl: "within( ( p.z + p.y * .8 + 1.5 ) / .42, 0.0, 3.0 ) * ( 1.0 - soft( fract( ( p.z + p.y * .8 + 1.5 ) / .42 ), .55 ) )" },
  Checks:   { need: 12, look: (x, y, z) => z < -.35 && (Math.floor(x / .22) + Math.floor(y / .22) + Math.floor(z / .22)) % 2 ? 1 : 0,
              glsl: "( 1.0 - soft( p.z, -.35 ) ) * mod( floor( p.x / .22 ) + floor( p.y / .22 ) + floor( p.z / .22 ), 2.0 )" }
};
// The patterns by number, which is how the graphics card knows them.
const NAMES = Object.keys(PATTERNS);

// The part of the paint that runs on the graphics chip. "soft" is a clean edge without jagged steps.
const HEAD = `
varying vec3 vBody; uniform int uPattern; uniform vec3 uSecond;
float soft( float v, float edge ) { float w = max( fwidth( v ), .0005 ); return smoothstep( edge - w, edge + w, v ); }
float within( float v, float from, float to ) { return soft( v, from ) * ( 1.0 - soft( v, to ) ); }
float patterned( vec3 p ) {
${NAMES.slice(1).map((n, k) => `  if ( uPattern == ${k + 1} ) return ${PATTERNS[n].glsl};`).join("\n")}
  return 0.0;
}
`;
// How much deeper colours are painted than they are named, so they stay rich in bright sun. White stays white.
const DEPTH = "1.5";
export const deepen = c => c.setRGB(c.r ** DEPTH, c.g ** DEPTH, c.b ** DEPTH);
// Teach a car's paint to show patterns. Returns what setPattern() below needs.
export function patterned(material) {
  const own = { uPattern: { value: 0 }, uSecond: { value: new THREE.Color(0xffffff) } }, before = material.onBeforeCompile;
  material.onBeforeCompile = shader => {
    before(shader); Object.assign(shader.uniforms, own);
    shader.vertexShader = shader.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vBody;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvBody = position;");
    shader.fragmentShader = shader.fragmentShader.replace("#include <common>", "#include <common>\n" + HEAD).replace("#include <color_fragment>", "#include <color_fragment>\ndiffuseColor.rgb = mix( diffuseColor.rgb, uSecond, clamp( patterned( vBody ), 0.0, 1.0 ) );\ndiffuseColor.rgb = pow( diffuseColor.rgb, vec3( " + DEPTH + " ) );");
  };
  return own;
}
// Change a car's pattern and its second colour.
export const setPattern = (own, name, second) => { own.uPattern.value = Math.max(0, NAMES.indexOf(name)); own.uSecond.value.set(second); };
// How much of the second colour one corner of the far-away copy gets.
export const shareAt = (own, x, y, z) => PATTERNS[NAMES[own.uPattern.value]].look(x, y, z);
