// The look of the light and the air, for every surface in the game at once: colour grading, mist that lies in the low ground,
// haze that catches the sun, and grass that moves in the wind.
//
// three.js builds each material's shader (the little program that colours its pixels) out of shared pieces. This file swaps
// two of those pieces for our own before any shader is built, so nothing else has to know about it. It costs next to
// nothing, which is why it is on at every graphics level.
import * as THREE from "three";

// The direction of the low sun in the sky (see makeSky in track.js), as a direction of length 1.
export const SUN = new THREE.Vector3(190, 115, 600).normalize();
// Where the sun stands in a place: usually there, or just above the horizon.
const LOW_SUN = new THREE.Vector3(190, 27, 600).normalize();
export const sunOf = biome => biome.low ? LOW_SUN : SUN;
// Numbers and triples of numbers, written the way the graphics card's language wants them.
const n = v => v.toFixed(4), vec = (...v) => `vec3( ${v.map(n).join(", ")} )`;

/* ---------- colour grading ---------- */
// First the film curve that three.js calls ACES, which rolls bright lights off softly. Then what a film editor would do:
// shadows lean to blue, sunlit parts to gold, and colours get a little richer. The strength is in GRADE.
const GRADE = { shade: [.975, .99, 1.045], light: [1.045, 1.005, .94], rich: 1.05, punch: .16 };
THREE.ShaderChunk.tonemapping_pars_fragment = THREE.ShaderChunk.tonemapping_pars_fragment.replace("vec3 CustomToneMapping( vec3 color ) { return color; }", `
vec3 CustomToneMapping( vec3 color ) {
	color = ACESFilmicToneMapping( color );
	float bright = dot( color, vec3( 0.2126, 0.7152, 0.0722 ) );
	color *= mix( ${vec(...GRADE.shade)}, ${vec(...GRADE.light)}, smoothstep( 0.0, 0.6, bright ) );
	color = max( vec3( 0.0 ), mix( vec3( bright ), color, ${n(GRADE.rich)} ) );
	color = min( color, vec3( 1.0 ) );
	return mix( color, color * color * ( 3.0 - 2.0 * color ), ${n(GRADE.punch)} );
}`);

/* ---------- the air ---------- */
// Haze gets thicker with distance, as before. On top of that lies mist, which is thick near the ground (LOW, in metres) and
// thins out as you go up (THIN: at 1 / THIN metres higher there is about a third left). How much of it a line of sight passes
// through has an exact answer, so there is no need to walk along it step by step.
// Looking towards the sun, both take on some of its glow.
// The first NEAR metres stay clear.
const LOW = -6, THIN = .06, MIST = .8, NEAR = 45;
THREE.ShaderChunk.fog_pars_vertex = `
#ifdef USE_FOG
	varying float vFogDepth;
	varying vec3 vFogRay;
#endif`;
// vFogRay = from the camera to this point, in the directions of the world (y is up).
THREE.ShaderChunk.fog_vertex = `
#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
	vFogRay = ( vec4( mvPosition.xyz, 0.0 ) * viewMatrix ).xyz;
#endif`;
THREE.ShaderChunk.fog_pars_fragment = THREE.ShaderChunk.fog_pars_fragment.replace("varying float vFogDepth;", "varying float vFogDepth;\n\tvarying vec3 vFogRay;");
THREE.ShaderChunk.fog_fragment = `
#ifdef USE_FOG
	#ifdef FOG_EXP2
		float far = max( 0.0, length( vFogRay ) - ${n(NEAR)} ), climb = vFogRay.y * ${n(THIN)};
		float mist = fogDensity * ${n(MIST)} * exp( clamp( - ( cameraPosition.y - ${n(LOW)} ) * ${n(THIN)}, -4.0, 1.2 ) ) * far * ( abs( climb ) < 0.001 ? 1.0 : ( 1.0 - exp( - climb ) ) / climb );
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth - min( mist, 4.0 ) );
		vec3 air = fogColor + fogColor * vec3( 0.42, 0.27, 0.1 ) * pow( max( dot( normalize( vFogRay ), ${vec(SUN.x, SUN.y, SUN.z)} ), 0.0 ), 6.0 );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
		vec3 air = fogColor;
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, air, fogFactor );
#endif`;

/* ---------- wind ---------- */
// Seconds, set by main.js for every picture. Everything that sways reads it.
export const wind = { value: 0 };
// Make a material's shapes sway: the higher a point is above its own foot, the further it goes. give = how far, in metres.
export function sway(material, give = .12) {
  material.onBeforeCompile = shader => {
    shader.uniforms.uWind = wind;
    shader.vertexShader = "uniform float uWind;\n" + shader.vertexShader.replace("#include <begin_vertex>", `#include <begin_vertex>
	#ifdef USE_INSTANCING
		vec2 foot = vec2( instanceMatrix[3].x, instanceMatrix[3].z );
	#else
		vec2 foot = vec2( position.x, position.z );
	#endif
	float gust = sin( uWind * 1.7 + foot.x * 0.11 + foot.y * 0.07 ) + 0.5 * sin( uWind * 3.9 + foot.x * 0.6 + foot.y * 0.4 );
	transformed.xz += vec2( gust, gust * 0.6 ) * ${n(give)} * position.y * position.y;`);
  };
  material.customProgramCacheKey = () => "sway" + give;
  return material;
}
