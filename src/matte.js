// Material mate y liviano para papel, terrenos y cantos: se ve como el estándar, pero cuesta bastante menos dibujarlo.
// La luz de ambiente está medida sobre la sala de `scene.environment` (motor.js): cuánta llega desde cada lado, bajada a 3/4 para igualar el tono de antes.
import * as THREE from 'three';

const AMBIENT = `#include <lights_fragment_begin>
  vec3 side = transformDirectionByInverseViewMatrix( geometryNormal, viewMatrix ), part = side * side;
  irradiance += part.x * ( side.x > 0.0 ? 0.95 : 0.78 ) + part.y * ( side.y > 0.0 ? 1.7 : 0.55 ) + part.z * ( side.z > 0.0 ? 1.76 : 0.7 );`;
const light = shader => { shader.fragmentShader = shader.fragmentShader.replace('#include <lights_fragment_begin>', AMBIENT); };
export function matte(options) {
  const m = new THREE.MeshLambertMaterial(options);
  m.onBeforeCompile = light;
  return m;
}

// Sombra suave sin grano. La librería la suaviza con un ruido fijo en la pantalla que, al moverse la mesa,
// "nada" sobre las cartas. Acá son cuatro muestras fijas: más limpia y más barata.
const CH = THREE.ShaderChunk, from = 'float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;', start = CH.shadowmap_pars_fragment.indexOf(from), end = CH.shadowmap_pars_fragment.indexOf(') * 0.2;', start);
if (start > 0 && end > start) {
  const tap = (x, y) => `texture( shadowMap, vec3( shadowCoord.xy + vec2( ${x}, ${y} ) * radius, shadowCoord.z ) )`;
  CH.shadowmap_pars_fragment = `${CH.shadowmap_pars_fragment.slice(0, start)}shadow = ( ${tap('-1.0', '-1.0')} + ${tap('1.0', '-1.0')} + ${tap('-1.0', '1.0')} + ${tap('1.0', '1.0')} ) * 0.25;${CH.shadowmap_pars_fragment.slice(end + 8)}`;
} else console.warn('Cambió el sombreado de three: revisar src/matte.js');
