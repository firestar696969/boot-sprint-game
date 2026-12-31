// Water that mirrors the sky.
//
// A real mirror would mean drawing the whole scene twice. This is cheaper: for every pixel of water it works out which way
// the light bounced, and looks up the colour that the sky has in that direction. The sky is only three colours from the
// horizon to the top (makeSky in track.js), or a painted picture of clouds (clouds.js), so that is a short sum. Small waves
// tip the mirror a little, which breaks the picture up and gives the sun its long, glittering streak.
import * as THREE from "three";
import { SUN, wind } from "./look.js";

// biome = the place, for its sky. color = what the water looks like straight down.
// clouds = the painted sky, if there is one. shore = how dark the far bank is in the mirror (0 = open sea). calm = 1 for the sea, less for a still lake.
export function makeWater(biome, { color, clouds = null, shore = 0, calm = 1, sun = SUN } = {}) {
  const [top, mid, low] = biome.sky.map(c => new THREE.Color(c)), dark = biome.night ? .2 : biome.storm ? .6 : biome.dim || 1;
  const own = {
    uWind: wind, uTop: { value: top }, uMid: { value: mid }, uLow: { value: low }, uClouds: { value: clouds }, uToSun: { value: sun },
    // The glitter: warm by day, faint and white under the moon, none in a storm.
    uSun: { value: new THREE.Color(biome.sun).multiplyScalar(biome.storm ? 0 : biome.night ? .35 : 1.6) },
    uVeil: { value: new THREE.Color() }, uThick: { value: 0 }          // passing weather in the open maps
  };
  const m = new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(dark), side: THREE.DoubleSide });
  m.onBeforeCompile = shader => {
    Object.assign(shader.uniforms, own);
    shader.fragmentShader = `uniform float uWind, uThick; uniform vec3 uTop, uMid, uLow, uSun, uToSun, uVeil; ${clouds ? "uniform sampler2D uClouds;" : ""}
      // How much the water leans here: four rows of waves crossing each other.
      vec2 waves( vec2 p, float t, float fine ) {
        p += 0.35 * sin( p.yx * 0.6 + t * 0.3 );
        return vec2( 0.8, 0.6 ) * cos( dot( p, vec2( 0.8, 0.6 ) ) * 1.1 + t * 1.3 ) + vec2( 0.2, -0.98 ) * cos( dot( p, vec2( 0.2, -0.98 ) ) * 0.63 + t * 0.9 )
          + fine * ${calm > .5 ? "1.0" : "1.6"} * ( vec2( -0.5, 0.87 ) * cos( dot( p, vec2( -0.5, 0.87 ) ) * 2.7 - t * 2.0 ) + vec2( -0.95, 0.3 ) * cos( dot( p, vec2( -0.95, 0.3 ) ) * 4.9 + t * 2.7 ) );
      }
      vec3 skyAt( vec3 way ) {
        ${clouds ? "return texture2D( uClouds, vec2( atan( way.x, way.z ) * 0.1591549 + 0.5, sqrt( clamp( way.y, 0.0, 1.0 ) ) ) ).rgb;"
        : "return way.y < 0.145 ? mix( uLow, uMid, max( way.y, 0.0 ) / 0.145 ) : mix( uMid, uTop, min( ( way.y - 0.145 ) / 0.342, 1.0 ) );"}
      }
      ` + shader.fragmentShader.replace("#include <opaque_fragment>", `
      float away = length( vFogRay ); vec3 look = vFogRay / away;
      // Far off, the waves are too small to see one by one, so they calm down instead of flickering.
      vec2 lean = waves( cameraPosition.xz + vFogRay.xz, uWind, 1.0 / ( 1.0 + away * 0.03 ) ) * ${(.055 * calm).toFixed(4)} / ( 1.0 + away * 0.012 );
      vec3 bounce = reflect( look, normalize( vec3( lean.x, 1.0, lean.y ) ) ); bounce.y = abs( bounce.y )${calm > .5 ? " + 0.2" : ""};       // rough water leans towards you, so it shows more of the sky higher up
      vec3 mirror = skyAt( bounce );
      ${shore ? `mirror *= mix( ${(1 - shore).toFixed(3)}, 1.0, smoothstep( 0.012, 0.05, bounce.y ) );       // the dark line of the far bank` : ""}
      // You see into water when you look down on it, and it turns into a mirror when you look along it.
      float glance = pow( 1.0 - min( 1.0, abs( look.y ) ), 3.0 ), hit = max( dot( reflect( look, normalize( vec3( lean.x, 1.0, lean.y ) ) ), uToSun ), 0.0 );
      outgoingLight = mix( outgoingLight, mirror, 0.2 + ${calm > .5 ? "0.36" : "0.72"} * glance ) + uSun * ( pow( hit, 420.0 ) * 1.4 + pow( hit, 26.0 ) * 0.16 );
      outgoingLight = mix( outgoingLight, uVeil, uThick );
      #include <opaque_fragment>`)
        // Only the haze of distance lies over water. The low mist would wash the mirror out.
        .replace("#include <fog_fragment>", `gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, ${calm > .5 ? "0.85" : "0.35"} * ( 1.0 - exp( - 0.5 * fogDensity * fogDensity * vFogDepth * vFogDepth ) ) );`);
  };
  m.customProgramCacheKey = () => `water ${!!clouds} ${shore} ${calm}`;
  // For the open maps: the weather passing over, as a colour and how much of it there is.
  m.userData = { own: true, veil(colour, thick) { own.uVeil.value.copy(colour); own.uThick.value = thick; } };
  return m;
}
