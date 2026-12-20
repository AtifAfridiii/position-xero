import * as THREE from 'three';
import { PROJECTS } from '@/lib/constants';
import type { AssetManager, TexturePack } from '../AssetManager';

export interface ProjectGalleryRig {
  group: THREE.Group;
  frames: THREE.Group[];
  dispose: () => void;
}

export async function buildProjectGallery(
  assets: AssetManager,
  textures: TexturePack,
): Promise<ProjectGalleryRig> {
  const group = new THREE.Group();
  const frames: THREE.Group[] = [];

  const frameMetalMat = new THREE.MeshStandardMaterial({
    color: 0x3b4754,
    map: textures.metalDiff,
    normalMap: textures.metalNor,
    roughnessMap: textures.metalRough,
    roughness: 0.36,
    metalness: 0.85,
  });

  const frameBackMat = new THREE.MeshStandardMaterial({
    color: 0x0a0f15,
    roughness: 0.72,
    metalness: 0.25,
  });

  const plateW = 5.4;
  const plateH = 3.04;

  // Shared structural geometries
  const backingGeo = new THREE.BoxGeometry(plateW + 0.34, plateH + 0.34, 0.22);
  const topBarGeo = new THREE.BoxGeometry(plateW + 0.42, 0.14, 0.32);
  const sideBarGeo = new THREE.BoxGeometry(0.14, plateH + 0.42, 0.32);
  const screenGeo = new THREE.PlaneGeometry(plateW, plateH);
  const supportGeo = new THREE.CylinderGeometry(0.075, 0.13, 0.88, 8);
  const footGeo = new THREE.BoxGeometry(plateW * 0.72, 0.12, 0.82);

  const loadedTextures = await Promise.all(
    PROJECTS.map(async (project) => {
      if (project.image) {
        try {
          return await assets.loadShowcaseImage(project.image);
        } catch {
          return assets.createProceduralPlateTexture(
            project.index,
            project.name,
            project.categorySpec,
            project.accent,
          );
        }
      }
      return assets.createProceduralPlateTexture(
        project.index,
        project.name,
        project.categorySpec,
        project.accent,
      );
    }),
  );

  PROJECTS.forEach((project, idx) => {
    const frame = new THREE.Group();
    const isRightSide = idx % 2 === 0;
    const xPos = isRightSide ? 2.85 : -2.85;
    const zPos = -17.5 - idx * 6.8;

    frame.position.set(xPos, 0, zPos);
    frame.rotation.y = isRightSide ? -0.32 : 0.32;

    const accentHex = project.accent === '#FF6A1F' ? 0xff6a1f : 0x2ee6ff;
    const accentMat = new THREE.MeshBasicMaterial({ color: accentHex });

    // Grounded architectural base foot aligned under backing plane
    const foot = new THREE.Mesh(footGeo, frameBackMat);
    foot.position.set(0, 0.06, -0.06);
    foot.receiveShadow = true;
    frame.add(foot);

    // Twin structural stanchions terminating cleanly inside the bottom outer rail (y=0.92..1.06)
    const legL = new THREE.Mesh(supportGeo, frameMetalMat);
    legL.position.set(-1.55, 0.54, -0.06);
    frame.add(legL);
    const legR = new THREE.Mesh(supportGeo, frameMetalMat);
    legR.position.set(1.55, 0.54, -0.06);
    frame.add(legR);

    // Main beveled display housing centered at Y = 2.65
    const displayY = 2.65;
    const backing = new THREE.Mesh(backingGeo, frameBackMat);
    backing.position.set(0, displayY, -0.06);
    backing.castShadow = true;
    backing.receiveShadow = true;
    frame.add(backing);

    // Beveled metallic outer rails
    const topRail = new THREE.Mesh(topBarGeo, frameMetalMat);
    topRail.position.set(0, displayY + plateH / 2 + 0.14, 0.02);
    frame.add(topRail);

    const botRail = new THREE.Mesh(topBarGeo, frameMetalMat);
    botRail.position.set(0, displayY - plateH / 2 - 0.14, 0.02);
    frame.add(botRail);

    const leftRail = new THREE.Mesh(sideBarGeo, frameMetalMat);
    leftRail.position.set(-plateW / 2 - 0.14, displayY, 0.02);
    frame.add(leftRail);

    const rightRail = new THREE.Mesh(sideBarGeo, frameMetalMat);
    rightRail.position.set(plateW / 2 + 0.14, displayY, 0.02);
    frame.add(rightRail);

    // Crisp illuminated edge accent strip
    const accentStrip = new THREE.Mesh(
      new THREE.BoxGeometry(plateW * 0.45, 0.04, 0.05),
      accentMat,
    );
    accentStrip.position.set(0, displayY + plateH / 2 + 0.24, 0.16);
    frame.add(accentStrip);

    // Artwork screen plane
    const plateMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: loadedTextures[idx],
      emissive: 0xffffff,
      emissiveMap: loadedTextures[idx],
      emissiveIntensity: 0.42,
      roughness: 0.22,
      metalness: 0.08,
    });
    const screen = new THREE.Mesh(screenGeo, plateMat);
    screen.position.set(0, displayY, 0.065);
    frame.add(screen);

    group.add(frame);
    frames.push(frame);
  });

  return {
    group,
    frames,
    dispose: () => {
      backingGeo.dispose();
      topBarGeo.dispose();
      sideBarGeo.dispose();
      screenGeo.dispose();
      supportGeo.dispose();
      footGeo.dispose();
      frameMetalMat.dispose();
      frameBackMat.dispose();
      for (const f of frames) {
        f.traverse((obj) => {
          const m = obj as THREE.Mesh;
          if (m.material && !Array.isArray(m.material)) {
            m.material.dispose();
          }
        });
      }
    },
  };
}
