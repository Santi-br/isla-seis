// Sombras de lo que está en el aire. Rehacer la sombra de toda la isla en cada cuadro era lo que trababa el vuelo de las piezas:
// mientras algo viaja lleva una mancha suave propia, y la sombra de verdad se rehace recién cuando se apoya.
import * as THREE from 'three';
import { R } from './logic.js';

const MAX = 90, EDGE = R * 5.5 * Math.cos(Math.PI / 6);
const inside = (x, z) => Math.max(Math.abs(z), Math.abs(x * 0.866 + z / 2), Math.abs(x * 0.866 - z / 2)) < EDGE;

export function createShades(scene, floor) {
  const geo = new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), dark = new THREE.InstancedBufferAttribute(new Float32Array(MAX), 1);
  geo.setAttribute('dark', dark);
  const mat = new THREE.ShaderMaterial({ transparent: true, depthWrite: false,
    vertexShader: 'attribute float dark; varying float k; varying vec2 p; void main() { k = dark; p = uv * 2.0 - 1.0; gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4( position, 1.0 ); }',
    fragmentShader: 'varying float k; varying vec2 p; void main() { vec2 q = p * p; float d = 1.0 - smoothstep( 0.1, 1.0, sqrt( q.x * q.x + q.y * q.y ) ); gl_FragColor = vec4( 0.05, 0.025, 0.01, d * k ); }' });
  const blobs = new THREE.InstancedMesh(geo, mat, MAX);
  blobs.frustumCulled = false; blobs.renderOrder = 20; blobs.count = 0;
  scene.add(blobs);
  const up = new Set(), landed = new Set(), pos = new THREE.Vector3(), one = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), Y = new THREE.Vector3(0, 1, 0);
  let dirty = false, last = 0;
  const restore = () => { for (const o of landed) { o.castShadow = true; up.delete(o); } landed.clear(); dirty = false; };
  return {
    lift(o) { landed.delete(o); if (up.has(o)) return; up.add(o); o.castShadow = false; dirty = true; },
    drop(o) { if (up.has(o)) landed.add(o); },
    settle: restore,
    // Ubica las manchas y avisa si en este cuadro hay que rehacer las sombras.
    tick(now) {
      let redo = dirty;
      if (landed.size && (landed.size === up.size || now - last > 260)) redo = true;
      if (redo) { restore(); last = now; }
      let n = 0;
      for (const o of up) {
        if (!o.visible || n >= MAX) continue;
        o.geometry.boundingBox || o.geometry.computeBoundingBox();
        const b = o.geometry.boundingBox; o.getWorldPosition(pos);
        const ground = floor && inside(pos.x, pos.z) ? floor : 0, h = Math.max(0, pos.y - ground), grow = 1.25 + h * 0.05;
        s.set((b.max.x - b.min.x) * o.scale.x * grow, 1, (b.max.z - b.min.z) * o.scale.z * grow);
        // La lámpara está atrás a la izquierda: cuanto más alto, más se corre la mancha.
        pos.set(pos.x + h * 0.2, ground + 0.03, pos.z + h * 0.23);
        blobs.setMatrixAt(n, one.compose(pos, q.setFromAxisAngle(Y, o.rotation.y), s)); dark.array[n++] = 0.62 * (1 - Math.min(0.72, h / 11));
      }
      if (blobs.count || n) { blobs.count = n; blobs.instanceMatrix.needsUpdate = dark.needsUpdate = true; }
      return redo;
    },
  };
}
