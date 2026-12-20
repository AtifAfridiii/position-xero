import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

export interface LightingRig {
  keyLight: THREE.DirectionalLight;
  rimCyan: THREE.DirectionalLight;
  rimWarm: THREE.PointLight;
  envTexture: THREE.Texture;
  dispose: () => void;
}

export function setupStudioLighting(
  scene: THREE.Scene,
  renderer: THREE.WebGLRenderer,
  isSoftwareGl: boolean,
): LightingRig {
  scene.background = new THREE.Color(0x05070a);
  scene.fog = new THREE.FogExp2(0x05070a, 0.0175);

  const pmremGenerator = new THREE.PMREMGenerator(renderer);
  const envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
  scene.environment = envTarget.texture;
  scene.environmentIntensity = 0.78;
  pmremGenerator.dispose();

  // Warm/cool contrast hemisphere fill
  const hemi = new THREE.HemisphereLight(0x8ec5e6, 0x0a1018, 0.65);
  scene.add(hemi);

  // Primary warm studio key light (single shadow caster on real GPUs)
  const keyLight = new THREE.DirectionalLight(0xfff4e6, 2.2);
  keyLight.position.set(10, 18, 14);
  keyLight.castShadow = !isSoftwareGl;
  if (!isSoftwareGl) {
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 90;
    keyLight.shadow.camera.left = -22;
    keyLight.shadow.camera.right = 22;
    keyLight.shadow.camera.top = 22;
    keyLight.shadow.camera.bottom = -22;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
  }
  scene.add(keyLight);

  // Cool electric cyan edge rim light matching --signal (#2EE6FF)
  const rimCyan = new THREE.DirectionalLight(0x2ee6ff, 1.35);
  rimCyan.position.set(-14, 10, -28);
  scene.add(rimCyan);

  // Travelling warm accent light matching --heat (#FF6A1F)
  const rimWarm = new THREE.PointLight(0xff6a1f, 3.2, 42, 1.6);
  rimWarm.position.set(6, 4.5, -18);
  scene.add(rimWarm);

  // Focused studio pools along the corridor
  const poolPositions: Array<[number, number, number, number]> = [
    [0, 6.5, -66, 0x2ee6ff], // Position Zero monolith
    [0, 5.2, -88, 0xd6dde3], // Calculator growth bars
    [0, 4.5, -108, 0xff6a1f], // Method corridor
    [0, 5.5, -138, 0x2ee6ff], // Services & Cognexa pedestals
  ];
  const extraLights: THREE.PointLight[] = [];
  for (const [x, y, z, color] of poolPositions) {
    const pt = new THREE.PointLight(color, 18, 36, 1.5);
    pt.position.set(x, y, z);
    scene.add(pt);
    extraLights.push(pt);
  }

  return {
    keyLight,
    rimCyan,
    rimWarm,
    envTexture: envTarget.texture,
    dispose: () => {
      envTarget.dispose();
      scene.environment = null;
      scene.remove(hemi, keyLight, rimCyan, rimWarm, ...extraLights);
    },
  };
}
