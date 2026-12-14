import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

// Merges the static meshes under a group into one draw call per material.
// Descendant groups are flattened into the root, except:
//   * nodes flagged userData.dynamic (they animate as a whole and are batched
//     inside themselves instead),
//   * nodes flagged userData.noBatch (per-mesh animation, e.g. snow drifts),
//   * transparent materials, which keep their own sorting.
// Transforms are baked relative to the root, so the root can still carry the
// animated transform (windmill hub, boat, wing pivot).
const KEEP = new Set(['position', 'normal', 'uv']);

function canMerge(mesh) {
  if (!mesh.isMesh || mesh.isSkinnedMesh || mesh.isInstancedMesh) return false;
  if (!mesh.visible || mesh.userData.dynamic || mesh.userData.houseId) return false;
  if (mesh.matrixAutoUpdate === false) return false;
  const material = mesh.material;
  if (!material || Array.isArray(material)) return false;
  if (material.transparent || material.vertexColors) return false;
  const geo = mesh.geometry;
  if (!geo || !geo.attributes.position) return false;
  if (geo.morphAttributes && Object.keys(geo.morphAttributes).length) return false;
  return true;
}

function tidy(geo) {
  const out = geo.clone();
  for (const name of Object.keys(out.attributes)) {
    if (!KEEP.has(name)) out.deleteAttribute(name);
  }
  if (!out.attributes.normal) out.computeVertexNormals();
  if (!out.attributes.uv) {
    // Custom wing/feather geometry omits UVs because its material has no map.
    // A zeroed UV keeps it merge-compatible with the rest of the batch.
    const count = out.attributes.position.count;
    out.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(count * 2), 2));
  }
  out.morphAttributes = {};
  out.clearGroups();
  return out;
}

function collect(node, root, invRoot, buckets) {
  for (const child of node.children) {
    if (child.isGroup) {
      if (!child.visible || child.userData.noBatch) continue;
      if (child.userData.dynamic) {
        batchStaticGroup(child);
        continue;
      }
      collect(child, root, invRoot, buckets);
      continue;
    }
    if (!canMerge(child)) continue;
    const indexed = child.geometry.index ? 1 : 0;
    const key = [
      child.material.uuid,
      child.castShadow ? 1 : 0,
      child.receiveShadow ? 1 : 0,
      child.renderOrder || 0,
      indexed,
      child.frustumCulled ? 1 : 0,
    ].join('|');
    let bucket = buckets.get(key);
    if (!bucket) {
      bucket = {
        material: child.material,
        castShadow: child.castShadow,
        receiveShadow: child.receiveShadow,
        renderOrder: child.renderOrder,
        frustumCulled: child.frustumCulled,
        meshes: [],
        geos: [],
      };
      buckets.set(key, bucket);
    }
    const geo = tidy(child.geometry);
    geo.applyMatrix4(invRoot.clone().multiply(child.matrixWorld));
    bucket.meshes.push(child);
    bucket.geos.push(geo);
  }
}

export function batchStaticGroup(group) {
  if (!group || group.userData.noBatch) return;
  group.updateMatrixWorld(true);
  const buckets = new Map();
  const invRoot = group.matrixWorld.clone().invert();
  collect(group, group, invRoot, buckets);

  for (const bucket of buckets.values()) {
    if (bucket.meshes.length < 2) {
      bucket.geos.forEach((g) => g.dispose());
      continue;
    }
    const merged = mergeGeometries(bucket.geos, false);
    bucket.geos.forEach((g) => g.dispose());
    if (!merged) continue;
    const mesh = new THREE.Mesh(merged, bucket.material);
    mesh.castShadow = bucket.castShadow;
    mesh.receiveShadow = bucket.receiveShadow;
    mesh.renderOrder = bucket.renderOrder;
    mesh.frustumCulled = bucket.frustumCulled;
    group.add(mesh);
    for (const old of bucket.meshes) {
      if (old.parent) old.parent.remove(old);
    }
  }
}
