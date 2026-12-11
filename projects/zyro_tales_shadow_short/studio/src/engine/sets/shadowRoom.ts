// The bedroom set for Zyro Tales' shadow short. A single readable, block-built room with a bed,
// cold window light, and a hinged doorway left open as the final reveal space.
import * as THREE from "three";

const standard = (color: string, roughness = 0.86, emissive?: string, emissiveIntensity = 0) =>
  new THREE.MeshStandardMaterial({ color, roughness, metalness: 0, ...(emissive ? { emissive, emissiveIntensity } : {}) });

const box = (scene: THREE.Scene, size: [number, number, number], at: [number, number, number], material: THREE.Material, cast = true, receive = true) => {
  const m = new THREE.Mesh(new THREE.BoxGeometry(...size), material);
  m.position.set(...at);
  m.castShadow = cast;
  m.receiveShadow = receive;
  scene.add(m);
  return m;
};

export const buildShadowRoom = (scene: THREE.Scene) => {
  const wall = standard("#263044"), trim = standard("#141b2a"), floor = standard("#38404d", 0.94),
    wood = standard("#463543"), woodLight = standard("#67505a"), bedding = standard("#36465c"),
    pillow = standard("#a1a8b3", 0.95), cold = new THREE.MeshBasicMaterial({ color: "#667fa1", fog: false });

  // The back wall has a real opening: the door rig is supplied per shot so the handle and door can animate.
  box(scene, [12.65, 12.2, 0.38], [-3.675, 6.1, -10.05], wall);
  box(scene, [3.70, 12.2, 0.38], [8.15, 6.1, -10.05], wall);
  box(scene, [20.0, 3.8, 0.38], [0, 10.3, -10.05], wall);
  box(scene, [20.0, 0.16, 23.0], [0, -0.08, -1.0], floor, false, true);

  // Low-contrast floorboard seams keep the floor legible without competing with the shadows.
  for (let z = -10; z <= 8; z += 2) box(scene, [19.8, 0.018, 0.035], [0, 0.012, z], trim, false, false);
  box(scene, [3.7, 7.9, 0.12], [4.5, 3.95, -10.30], new THREE.MeshBasicMaterial({ color: "#7894b9", fog: false }), false, false);
  box(scene, [3.7, 0.035, 4.2], [4.5, 0.02, -8.05], new THREE.MeshBasicMaterial({ color: "#657f9e", fog: false }), false, false);

  // Door casing, the same position as the swinging leaf in the story data (x=2.65..6.35).
  box(scene, [0.30, 8.35, 0.48], [2.48, 4.10, -9.78], trim);
  box(scene, [0.30, 8.35, 0.48], [6.52, 4.10, -9.78], trim);
  box(scene, [4.34, 0.34, 0.48], [4.50, 8.29, -9.78], trim);
  box(scene, [4.06, 0.20, 0.20], [4.50, 0.18, -9.69], woodLight, false, false);

  // Side walls frame the room but leave the camera-facing end open.
  box(scene, [0.34, 12.0, 19.8], [-9.98, 6.0, -1.0], wall, false, true);
  box(scene, [0.34, 12.0, 19.8], [9.98, 6.0, -1.0], wall, false, true);
  box(scene, [0.10, 12.0, 19.6], [-9.77, 6.0, -1.0], trim, false, false);
  box(scene, [0.10, 12.0, 19.6], [9.77, 6.0, -1.0], trim, false, false);

  // A cold, barred window in the left wall gives the protagonist a motivated moonlit key.
  box(scene, [0.08, 4.1, 4.2], [-9.77, 7.0, -1.9], cold, false, false);
  for (const y of [4.82, 9.18]) box(scene, [0.22, 0.18, 4.55], [-9.69, y, -1.9], woodLight, false, false);
  for (const z of [-4.15, 0.35]) box(scene, [0.22, 4.5, 0.18], [-9.69, 7.0, z], woodLight, false, false);
  box(scene, [0.20, 4.15, 0.12], [-9.61, 7.0, -1.9], trim, false, false);
  box(scene, [0.20, 0.12, 4.3], [-9.61, 7.0, -1.9], trim, false, false);

  // Bed and nightstand: intentionally simple block geometry in the same visual language as the cast.
  box(scene, [5.8, 0.82, 7.4], [-5.35, 0.42, -3.55], wood);
  box(scene, [5.58, 0.54, 7.10], [-5.35, 1.08, -3.55], bedding);
  box(scene, [5.55, 0.32, 4.45], [-5.35, 1.49, -2.42], standard("#56667a", 0.95));
  box(scene, [5.95, 2.7, 0.34], [-5.35, 1.40, -7.35], woodLight);
  box(scene, [2.05, 0.30, 1.15], [-6.55, 1.57, -6.22], pillow, false, false);
  box(scene, [2.05, 0.30, 1.15], [-4.15, 1.57, -6.22], pillow, false, false);
  box(scene, [1.8, 1.35, 1.75], [-8.35, 0.68, -6.65], wood);
  box(scene, [1.92, 0.16, 1.88], [-8.35, 1.42, -6.65], woodLight);
  box(scene, [0.10, 1.8, 0.10], [-8.35, 2.35, -6.65], trim, false, false);
  const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.38, 12, 8), new THREE.MeshBasicMaterial({ color: "#b6c9e3", fog: false }));
  lamp.position.set(-8.35, 3.35, -6.65);
  scene.add(lamp);
  const lampLight = new THREE.PointLight("#9eb8dd", 4.5, 13, 2);
  lampLight.position.set(-8.35, 3.55, -6.65);
  scene.add(lampLight);

  // Outside the door is brighter than the room, so the final featureless silhouette reads clearly.
  const hallFloor = box(scene, [5.8, 0.16, 12.0], [4.5, -0.08, -16.0], standard("#74849a", 0.85), false, true);
  hallFloor.receiveShadow = false;
  const hallGlow = new THREE.PointLight("#b7d2f5", 26, 20, 2);
  hallGlow.position.set(4.5, 5.2, -14.5);
  scene.add(hallGlow);
};
