import * as THREE from 'three';
import type { LoadedModels, TexturePack } from '../AssetManager';

export interface EnvironmentRig {
  group: THREE.Group;
  radarRings: THREE.Group;
  heroMonolith: THREE.Group;
  positionZeroRings: THREE.Group;
  beaconShaft: THREE.Mesh;
  revenueBars: THREE.Mesh[];
  cameraPedestalTurntable: THREE.Group;
  multimeterTurntable: THREE.Group;
  laptopTurntable: THREE.Group;
  circuitTurntable: THREE.Group;
  particleField: THREE.Points;
  dispose: () => void;
}

function buildCompositePedestal(
  metalMat: THREE.MeshStandardMaterial,
  darkMat: THREE.MeshStandardMaterial,
  accentColor: number,
  radius: number,
  height: number,
): THREE.Group {
  const pedestal = new THREE.Group();

  // Wide chamfered base plinth
  const baseGeo = new THREE.CylinderGeometry(radius * 1.18, radius * 1.32, 0.22, 8);
  const baseMesh = new THREE.Mesh(baseGeo, darkMat);
  baseMesh.position.y = 0.11;
  baseMesh.receiveShadow = true;
  pedestal.add(baseMesh);

  // Main column shaft
  const shaftGeo = new THREE.CylinderGeometry(radius * 0.85, radius * 0.96, height - 0.34, 8);
  const shaftMesh = new THREE.Mesh(shaftGeo, metalMat);
  shaftMesh.position.y = 0.22 + (height - 0.34) / 2;
  shaftMesh.castShadow = true;
  shaftMesh.receiveShadow = true;
  pedestal.add(shaftMesh);

  // Top plate cap
  const capGeo = new THREE.CylinderGeometry(radius * 1.05, radius * 0.98, 0.12, 8);
  const capMesh = new THREE.Mesh(capGeo, darkMat);
  capMesh.position.y = height - 0.06;
  capMesh.receiveShadow = true;
  pedestal.add(capMesh);

  // Glowing perimeter collar ring
  const collarGeo = new THREE.TorusGeometry(radius * 1.01, 0.025, 10, 48);
  const collarMat = new THREE.MeshBasicMaterial({ color: accentColor });
  const collar = new THREE.Mesh(collarGeo, collarMat);
  collar.rotation.x = Math.PI / 2;
  collar.position.y = height - 0.13;
  pedestal.add(collar);

  return pedestal;
}

function buildMethodGate(
  metalMat: THREE.MeshStandardMaterial,
  darkMat: THREE.MeshStandardMaterial,
  accentColor: number,
  z: number,
): THREE.Group {
  const gate = new THREE.Group();
  gate.position.set(0, 0, z);

  // Left & right structural piers
  const pierGeo = new THREE.BoxGeometry(0.45, 5.2, 0.65);
  const leftPier = new THREE.Mesh(pierGeo, darkMat);
  leftPier.position.set(-4.2, 2.6, 0);
  leftPier.castShadow = true;
  leftPier.receiveShadow = true;
  gate.add(leftPier);

  const rightPier = new THREE.Mesh(pierGeo, darkMat);
  rightPier.position.set(4.2, 2.6, 0);
  rightPier.castShadow = true;
  rightPier.receiveShadow = true;
  gate.add(rightPier);

  // Overhead gantry beam
  const beamGeo = new THREE.BoxGeometry(9.2, 0.42, 0.72);
  const beam = new THREE.Mesh(beamGeo, metalMat);
  beam.position.set(0, 5.2, 0);
  beam.castShadow = true;
  gate.add(beam);

  // Inner chamfered accent strips
  const stripGeo = new THREE.BoxGeometry(0.06, 4.9, 0.06);
  const stripMat = new THREE.MeshBasicMaterial({ color: accentColor });
  const stripL = new THREE.Mesh(stripGeo, stripMat);
  stripL.position.set(-3.94, 2.55, 0.34);
  gate.add(stripL);
  const stripR = new THREE.Mesh(stripGeo, stripMat);
  stripR.position.set(3.94, 2.55, 0.34);
  gate.add(stripR);

  // Overhead light bar
  const topStripGeo = new THREE.BoxGeometry(7.8, 0.06, 0.08);
  const topStrip = new THREE.Mesh(topStripGeo, stripMat);
  topStrip.position.set(0, 4.96, 0.34);
  gate.add(topStrip);

  // Threshold floor plate
  const plateGeo = new THREE.BoxGeometry(8.8, 0.04, 1.4);
  const plate = new THREE.Mesh(plateGeo, metalMat);
  plate.position.set(0, 0.02, 0);
  plate.receiveShadow = true;
  gate.add(plate);

  return gate;
}

export function buildEnvironment(
  textures: TexturePack,
  models: LoadedModels,
): EnvironmentRig {
  const group = new THREE.Group();

  // Shared calibrated PBR materials
  const floorMat = new THREE.MeshStandardMaterial({
    color: 0x3b444f,
    map: textures.concreteDiff,
    normalMap: textures.concreteNor,
    roughnessMap: textures.concreteRough,
    roughness: 0.88,
    metalness: 0.16,
  });

  const metalMat = new THREE.MeshStandardMaterial({
    color: 0x5c6876,
    map: textures.metalDiff,
    normalMap: textures.metalNor,
    roughnessMap: textures.metalRough,
    roughness: 0.34,
    metalness: 0.82,
  });

  const obsidianMat = new THREE.MeshStandardMaterial({
    color: 0x0b1016,
    roughness: 0.22,
    metalness: 0.88,
  });

  const matteDarkMat = new THREE.MeshStandardMaterial({
    color: 0x101720,
    roughness: 0.72,
    metalness: 0.32,
  });

  // ── Continuous architectural studio floor stretching from Z=+30 to Z=-190 ──
  const floorGeo = new THREE.PlaneGeometry(140, 240, 1, 1);
  const floor = new THREE.Mesh(floorGeo, floorMat);
  floor.rotation.x = -Math.PI / 2;
  floor.position.set(0, 0, -72);
  floor.receiveShadow = true;
  group.add(floor);

  // Subtle architectural centerline guide rails running along the corridor
  const railGeo = new THREE.BoxGeometry(0.05, 0.03, 175);
  const railCyanMat = new THREE.MeshBasicMaterial({
    color: 0x2ee6ff,
    transparent: true,
    opacity: 0.35,
  });
  const railL = new THREE.Mesh(railGeo, railCyanMat);
  railL.position.set(-5.2, 0.025, -75);
  group.add(railL);
  const railR = new THREE.Mesh(railGeo, railCyanMat);
  railR.position.set(5.2, 0.025, -75);
  group.add(railR);

  // ── ACT 1: DEMAND — 16 km Radar Rings & Hero Position Zero Spire ──
  const radarRings = new THREE.Group();
  radarRings.position.set(0, 0.04, -2);
  const ringRadii = [2.8, 5.2, 8.0, 11.2, 15.0];
  ringRadii.forEach((r, idx) => {
    const rGeo = new THREE.RingGeometry(r - 0.04, r + 0.04, 96);
    const rMat = new THREE.MeshBasicMaterial({
      color: idx === 1 || idx === 3 ? 0x2ee6ff : 0x74818c,
      transparent: true,
      opacity: idx === 1 ? 0.55 : idx === 3 ? 0.38 : 0.24,
      side: THREE.DoubleSide,
      polygonOffset: true,
      polygonOffsetFactor: -1,
    });
    const ring = new THREE.Mesh(rGeo, rMat);
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = idx * 0.015;
    radarRings.add(ring);
  });

  // Sweeping radar radial ticks
  const tickGeo = new THREE.BoxGeometry(0.05, 0.02, 1.1);
  const tickMat = new THREE.MeshBasicMaterial({
    color: 0x2ee6ff,
    transparent: true,
    opacity: 0.5,
  });
  const tickInst = new THREE.InstancedMesh(tickGeo, tickMat, 24);
  const dummy = new THREE.Object3D();
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * Math.PI * 2;
    dummy.position.set(Math.sin(a) * 11.2, 0.05, Math.cos(a) * 11.2);
    dummy.rotation.set(0, a, 0);
    dummy.scale.set(1, 1, i % 3 === 0 ? 1.5 : 0.65);
    dummy.updateMatrix();
    tickInst.setMatrixAt(i, dummy.matrix);
  }
  tickInst.computeBoundingSphere();
  radarRings.add(tickInst);
  group.add(radarRings);

  // Hero composite architectural spire / signal node (6 distinct parts)
  const heroMonolith = new THREE.Group();
  heroMonolith.position.set(0, 0, -2.5);

  const heroBase = new THREE.Mesh(
    new THREE.CylinderGeometry(1.75, 2.1, 0.32, 8),
    matteDarkMat,
  );
  heroBase.position.y = 0.16;
  heroBase.receiveShadow = true;
  heroMonolith.add(heroBase);

  const heroTier1 = new THREE.Mesh(
    new THREE.CylinderGeometry(1.1, 1.45, 0.65, 6),
    metalMat,
  );
  heroTier1.position.y = 0.64;
  heroTier1.castShadow = true;
  heroMonolith.add(heroTier1);

  const heroCore = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.92, 0),
    obsidianMat,
  );
  heroCore.position.y = 2.15;
  heroCore.castShadow = true;
  heroMonolith.add(heroCore);

  const heroRingA = new THREE.Mesh(
    new THREE.TorusGeometry(1.55, 0.032, 12, 64),
    new THREE.MeshBasicMaterial({ color: 0x2ee6ff }),
  );
  heroRingA.position.y = 2.15;
  heroRingA.rotation.x = Math.PI * 0.38;
  heroMonolith.add(heroRingA);

  const heroRingB = new THREE.Mesh(
    new THREE.TorusGeometry(2.05, 0.02, 12, 64),
    new THREE.MeshBasicMaterial({ color: 0xff6a1f }),
  );
  heroRingB.position.y = 2.15;
  heroRingB.rotation.y = Math.PI * 0.28;
  heroRingB.rotation.x = -Math.PI * 0.25;
  heroMonolith.add(heroRingB);

  const heroCrown = new THREE.Mesh(
    new THREE.ConeGeometry(0.28, 0.72, 6),
    new THREE.MeshBasicMaterial({ color: 0x2ee6ff }),
  );
  heroCrown.position.y = 3.55;
  heroMonolith.add(heroCrown);
  group.add(heroMonolith);

  // Instanced horizon elevation pylons framing the 16 km field
  const pylonGeo = new THREE.BoxGeometry(0.22, 1, 0.22);
  const pylonMat = new THREE.MeshStandardMaterial({
    color: 0x24313f,
    roughness: 0.4,
    metalness: 0.78,
  });
  const pylonCount = 36;
  const pylons = new THREE.InstancedMesh(pylonGeo, pylonMat, pylonCount);
  const tint = new THREE.Color();
  for (let i = 0; i < pylonCount; i++) {
    const side = i % 2 === 0 ? -1 : 1;
    const row = Math.floor(i / 2);
    const z = 8 - row * 9.0;
    const x = side * (8.5 + (row % 3) * 3.8);
    const h = 1.4 + ((row * 17) % 10) * 0.42;
    dummy.position.set(x, h / 2, z);
    dummy.rotation.set(0, 0, 0);
    dummy.scale.set(1, h, 1);
    dummy.updateMatrix();
    pylons.setMatrixAt(i, dummy.matrix);
    tint.setHex(row % 4 === 0 ? 0x2ee6ff : row % 5 === 0 ? 0xff6a1f : 0x22303c);
    pylons.setColorAt(i, tint);
  }
  pylons.computeBoundingSphere();
  if (pylons.instanceColor) pylons.instanceColor.needsUpdate = true;
  group.add(pylons);

  // ── ACT 2: PROOF — Entry pedestal with Poly Haven CC0 Camera_01 ──
  const cameraPedestal = buildCompositePedestal(metalMat, matteDarkMat, 0x2ee6ff, 1.05, 1.18);
  cameraPedestal.position.set(3.2, 0, -10.5);
  group.add(cameraPedestal);

  const cameraPedestalTurntable = new THREE.Group();
  cameraPedestalTurntable.position.set(3.2, 1.18, -10.5);
  if (models.cameraModel) {
    cameraPedestalTurntable.add(models.cameraModel);
  }
  group.add(cameraPedestalTurntable);

  // ── ACT 3: POSITION ZERO — Stepped Apex Monolith & Orbital Rings ──
  const pzGroup = new THREE.Group();
  pzGroup.position.set(0, 0, -70);

  const tiers: Array<[number, number, number]> = [
    [5.8, 0.5, 0.25],
    [4.4, 0.55, 0.77],
    [3.1, 0.6, 1.35],
    [1.9, 0.7, 2.0],
  ];
  tiers.forEach(([w, h, y], idx) => {
    const tMesh = new THREE.Mesh(
      new THREE.BoxGeometry(w, h, w),
      idx % 2 === 0 ? matteDarkMat : metalMat,
    );
    tMesh.position.y = y;
    tMesh.receiveShadow = true;
    tMesh.castShadow = true;
    pzGroup.add(tMesh);

    const trim = new THREE.Mesh(
      new THREE.BoxGeometry(w + 0.08, 0.04, w + 0.08),
      new THREE.MeshBasicMaterial({
        color: idx === 3 ? 0x2ee6ff : idx === 1 ? 0xff6a1f : 0x3a454f,
      }),
    );
    trim.position.y = y + h / 2 - 0.02;
    pzGroup.add(trim);
  });

  const positionZeroRings = new THREE.Group();
  positionZeroRings.position.y = 4.6;
  const pzOrb1 = new THREE.Mesh(
    new THREE.TorusGeometry(2.6, 0.035, 12, 72),
    new THREE.MeshBasicMaterial({ color: 0x2ee6ff }),
  );
  pzOrb1.rotation.x = Math.PI / 2.6;
  positionZeroRings.add(pzOrb1);

  const pzOrb2 = new THREE.Mesh(
    new THREE.TorusGeometry(3.4, 0.028, 12, 72),
    new THREE.MeshBasicMaterial({ color: 0xf2f5f7 }),
  );
  pzOrb2.rotation.y = Math.PI / 4;
  pzOrb2.rotation.x = -Math.PI / 3;
  positionZeroRings.add(pzOrb2);

  const pzOrb3 = new THREE.Mesh(
    new THREE.TorusGeometry(4.2, 0.024, 12, 72),
    new THREE.MeshBasicMaterial({ color: 0xff6a1f }),
  );
  pzOrb3.rotation.x = Math.PI / 2;
  positionZeroRings.add(pzOrb3);
  pzGroup.add(positionZeroRings);

  const beaconShaft = new THREE.Mesh(
    new THREE.CylinderGeometry(0.16, 0.42, 16, 16, 1, true),
    new THREE.MeshBasicMaterial({
      color: 0x2ee6ff,
      transparent: true,
      opacity: 0.24,
      side: THREE.DoubleSide,
      depthWrite: false,
    }),
  );
  beaconShaft.position.y = 10.2;
  pzGroup.add(beaconShaft);
  group.add(pzGroup);

  // ── ACT 4: CALCULATOR — Dynamic Revenue Growth Prism Array ──
  const revenueBars: THREE.Mesh[] = [];
  const barGroup = new THREE.Group();
  barGroup.position.set(0, 0, -89);
  for (let i = 0; i < 8; i++) {
    const barMat = new THREE.MeshStandardMaterial({
      color: i >= 5 ? 0x2ee6ff : i >= 3 ? 0x628ea6 : 0x22303c,
      roughness: 0.3,
      metalness: 0.72,
    });
    const barGeo = new THREE.BoxGeometry(0.95, 1.0, 0.95);
    // Shift geometry origin to bottom so scaling Y keeps bars grounded!
    barGeo.translate(0, 0.5, 0);
    const bar = new THREE.Mesh(barGeo, barMat);
    bar.position.set(-4.9 + i * 1.4, 0, -((i % 2) * 0.8));
    const initH = 1.2 + i * 0.55;
    bar.scale.y = initH;
    bar.castShadow = true;
    bar.receiveShadow = true;
    barGroup.add(bar);
    revenueBars.push(bar);
  }
  group.add(barGroup);

  // ── ACT 5: METHOD — 3 Architectural Monolith Gates + CC0 retro_multimeter ──
  group.add(buildMethodGate(metalMat, matteDarkMat, 0x2ee6ff, -101));
  group.add(buildMethodGate(metalMat, matteDarkMat, 0xff6a1f, -109));
  group.add(buildMethodGate(metalMat, matteDarkMat, 0x2ee6ff, -117));

  const multiPedestal = buildCompositePedestal(metalMat, matteDarkMat, 0xff6a1f, 0.88, 1.15);
  multiPedestal.position.set(-2.3, 0, -104);
  group.add(multiPedestal);

  const multimeterTurntable = new THREE.Group();
  multimeterTurntable.position.set(-2.3, 1.15, -104);
  if (models.multimeterModel) {
    multimeterTurntable.add(models.multimeterModel);
  }
  group.add(multimeterTurntable);

  // ── ACT 6: SERVICES & COGNEXA — Twin Hero Pedestals ──
  // Pedestal A: CC0 classic_laptop (01 / Web Development)
  const laptopPedestal = buildCompositePedestal(metalMat, matteDarkMat, 0x2ee6ff, 1.4, 1.18);
  laptopPedestal.position.set(-2.8, 0, -135);
  group.add(laptopPedestal);

  const laptopTurntable = new THREE.Group();
  laptopTurntable.position.set(-2.8, 1.18, -135);
  if (models.laptopModel) {
    laptopTurntable.add(models.laptopModel);
  }
  group.add(laptopTurntable);

  // Pedestal B: CC0 circuit_board (Cognexa / AI Search)
  const circuitPedestal = buildCompositePedestal(metalMat, matteDarkMat, 0xff6a1f, 1.5, 1.18);
  circuitPedestal.position.set(2.9, 0, -139);
  group.add(circuitPedestal);

  const circuitTurntable = new THREE.Group();
  circuitTurntable.position.set(2.9, 1.18, -139);
  if (models.circuitModel) {
    // Elevate & angle PCB slightly toward the camera so components read sharply
    models.circuitModel.rotation.x = -Math.PI * 0.28;
    models.circuitModel.position.y = 0.85;
    circuitTurntable.add(models.circuitModel);
  }
  const circuitHalo = new THREE.Mesh(
    new THREE.TorusGeometry(1.75, 0.025, 10, 64),
    new THREE.MeshBasicMaterial({ color: 0x2ee6ff }),
  );
  circuitHalo.position.y = 1.15;
  circuitHalo.rotation.x = Math.PI * 0.22;
  circuitTurntable.add(circuitHalo);
  group.add(circuitTurntable);

  // ── Ambient Telemetry Particle Field ──
  const pCount = 420;
  const pPositions = new Float32Array(pCount * 3);
  for (let i = 0; i < pCount; i++) {
    pPositions[i * 3] = (Math.sin(i * 12.9898) * 43758.5453 % 1) * 44;
    pPositions[i * 3 + 1] = 0.8 + Math.abs(Math.sin(i * 78.233) * 19.3) % 14;
    pPositions[i * 3 + 2] = 18 - (i / pCount) * 172;
  }
  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
  const pMat = new THREE.PointsMaterial({
    color: 0xa3aeb8,
    size: 0.14,
    transparent: true,
    opacity: 0.55,
    sizeAttenuation: true,
    depthWrite: false,
  });
  const particleField = new THREE.Points(pGeo, pMat);
  group.add(particleField);

  const dispose = () => {
    group.traverse((obj) => {
      const mesh = obj as THREE.Mesh;
      if (mesh.geometry) mesh.geometry.dispose();
      if (mesh.material) {
        if (Array.isArray(mesh.material)) {
          mesh.material.forEach((m) => m.dispose());
        } else {
          mesh.material.dispose();
        }
      }
    });
  };

  return {
    group,
    radarRings,
    heroMonolith,
    positionZeroRings,
    beaconShaft,
    revenueBars,
    cameraPedestalTurntable,
    multimeterTurntable,
    laptopTurntable,
    circuitTurntable,
    particleField,
    dispose,
  };
}
