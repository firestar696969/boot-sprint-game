// Light shafts: when the sun is in view, beams of light spread from it between the trees and round the hills.
// Part of the glow on High (graphics.js).
//
// It is a trick with the finished picture instead of real light in the air. A small copy of the picture keeps only what
// is very bright and close to the sun. Smearing that copy away from the sun leaves bright beams, with dark gaps wherever
// something stood in front of it. The copy is a quarter of the size, so it is cheap.
import * as THREE from "three";
import { Pass, FullScreenQuad } from "three/addons/postprocessing/Pass.js";
import { SUN } from "./look.js";

const STEPS = 22;                                          // how many times each beam is sampled on its way to the sun
const flat = "varying vec2 at; void main() { at = uv; gl_Position = vec4( position.xy, 0.0, 1.0 ); }";

// The extra drawing step that adds them: it smears the bright sky away from the sun.
class Shafts extends Pass {
  constructor(camera) {
    super(); this.needsSwap = false; this.camera = camera; this.power = 0;
    this.small = new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType });
    this.smear = new FullScreenQuad(new THREE.ShaderMaterial({
      uniforms: { picture: { value: null }, sun: { value: new THREE.Vector2() }, wide: { value: 1 } }, vertexShader: flat,
      fragmentShader: `varying vec2 at; uniform sampler2D picture; uniform vec2 sun; uniform float wide;
        void main() {
          vec2 step = ( sun - at ) / float( ${STEPS} ) * 0.92, spot = at + step * fract( sin( dot( at, vec2( 12.9898, 78.233 ) ) ) * 43758.5453 );
          float beam = 0.0, fade = 1.0;
          for ( int i = 0; i < ${STEPS}; i ++ ) {
            vec3 c = min( texture2D( picture, spot ).rgb, vec3( 3.0 ) ); vec2 d = ( spot - sun ) * vec2( wide, 1.0 );
            beam += smoothstep( 0.75, 1.7, max( c.r, max( c.g, c.b ) ) ) * smoothstep( 0.34, 0.02, length( d ) ) * fade; fade *= 0.955; spot += step;
          }
          gl_FragColor = vec4( vec3( beam / float( ${STEPS} ) ), 1.0 );
        }`, depthTest: false, depthWrite: false
    }));
    this.add = new FullScreenQuad(new THREE.ShaderMaterial({
      uniforms: { beams: { value: this.small.texture }, colour: { value: new THREE.Color() }, dot: { value: new THREE.Vector2() } }, vertexShader: flat,
      fragmentShader: `varying vec2 at; uniform sampler2D beams; uniform vec3 colour; uniform vec2 dot;
        // Four neighbours together, so the grain of the small copy doesn't show.
        void main() { gl_FragColor = vec4( colour * 0.25 * ( texture2D( beams, at + dot ).r + texture2D( beams, at - dot ).r + texture2D( beams, at + dot * vec2( 1.0, -1.0 ) ).r + texture2D( beams, at - dot * vec2( 1.0, -1.0 ) ).r ), 1.0 ); }`,
      blending: THREE.AdditiveBlending, transparent: true, depthTest: false, depthWrite: false
    }));
  }
  setSize(w, h) { this.small.setSize(Math.max(1, w >> 2), Math.max(1, h >> 2)); this.smear.material.uniforms.wide.value = w / h; this.add.material.uniforms.dot.value.set(4 / w, 4 / h); }
  aim(power, colour, sun = SUN) { this.power = power; this.colour = colour; this.sun = sun; }       // sun = the way to it
  render(renderer, write, read) {
    if (!this.power) return;
    // Where the sun is on the screen. Behind you, or far outside the picture, there is nothing to do.
    const to = this.sun.clone().transformDirection(this.camera.matrixWorldInverse); if (to.z > -.25) return;
    const p = this.sun.clone().multiplyScalar(640).add(this.camera.position); p.y -= this.camera.position.y; p.project(this.camera);
    const edge = Math.max(Math.abs(p.x), Math.abs(p.y)), strength = this.power * THREE.MathUtils.clamp((1.7 - edge) / .7, 0, 1); if (!strength) return;
    const u = this.smear.material.uniforms; u.picture.value = read.texture; u.sun.value.set(p.x / 2 + .5, p.y / 2 + .5);
    const was = renderer.autoClear; renderer.autoClear = false;
    renderer.setRenderTarget(this.small); this.smear.render(renderer);
    this.add.material.uniforms.colour.value.set(this.colour).multiplyScalar(strength * .85);
    renderer.setRenderTarget(this.renderToScreen ? null : read); this.add.render(renderer);
    renderer.autoClear = was;
  }
  dispose() { this.small.dispose(); this.smear.material.dispose(); this.smear.dispose(); this.add.material.dispose(); this.add.dispose(); }
}
// Makes that step, for graphics.js.
export const makeShafts = camera => new Shafts(camera);
