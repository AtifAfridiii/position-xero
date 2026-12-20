import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

export interface LoadedModels {
  cameraModel: THREE.Group | null;
  multimeterModel: THREE.Group | null;
  laptopModel: THREE.Group | null;
  circuitModel: THREE.Group | null;
}

export interface TexturePack {
  concreteDiff: THREE.Texture;
  concreteNor: THREE.Texture;
  concreteRough: THREE.Texture;
  metalDiff: THREE.Texture;
  metalNor: THREE.Texture;
  metalRough: THREE.Texture;
  dispose: () => void;
}

function configureTexture(
  tex: THREE.Texture,
  maxAnisotropy: number,
  isColor: boolean,
  repeatX: number,
  repeatY: number,
): THREE.Texture {
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.anisotropy = maxAnisotropy;
  tex.colorSpace = isColor ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function normalizeAndGroundModel(
  root: THREE.Group,
  targetSize: number,
  castShadows: boolean,
): THREE.Group {
  const wrapper = new THREE.Group();
  root.updateMatrixWorld(true);
  const box = new THREE.Box3().setFromObject(root);
  const size = box.getSize(new THREE.Vector3());
  const maxDim = Math.max(size.x, size.y, size.z, 0.001);
  const scale = targetSize / maxDim;
  root.scale.setScalar(scale);
  root.updateMatrixWorld(true);

  const scaledBox = new THREE.Box3().setFromObject(root);
  const center = scaledBox.getCenter(new THREE.Vector3());
  // Pivot at bottom-center so it sits flush on pedestal surface
  root.position.set(-center.x, -scaledBox.min.y, -center.z);

  root.traverse((obj) => {
    if ((obj as THREE.Mesh).isMesh) {
      const mesh = obj as THREE.Mesh;
      mesh.castShadow = castShadows;
      mesh.receiveShadow = true;
      const mat = mesh.material as THREE.MeshStandardMaterial;
      if (mat && typeof mat.envMapIntensity === 'number') {
        mat.envMapIntensity = 1.15;
      }
    }
  });

  wrapper.add(root);
  return wrapper;
}

export class AssetManager {
  private readonly gltfLoader: GLTFLoader;
  private readonly textureLoader: THREE.TextureLoader;
  private readonly maxAnisotropy: number;
  private readonly disposables: THREE.Texture[] = [];

  constructor(
    renderer: THREE.WebGLRenderer,
    onProgress?: (percent: number, label: string) => void,
  ) {
    const manager = new THREE.LoadingManager();
    manager.onProgress = (_url, loaded, total) => {
      if (onProgress && total > 0) {
        onProgress(Math.round((loaded / total) * 100), `Loading 3D assets (${loaded}/${total})`);
      }
    };
    this.gltfLoader = new GLTFLoader(manager);
    this.textureLoader = new THREE.TextureLoader(manager);
    this.maxAnisotropy = Math.min(renderer.capabilities.getMaxAnisotropy(), 8);
  }

  private loadTex(
    url: string,
    isColor: boolean,
    rx: number,
    ry: number,
  ): Promise<THREE.Texture> {
    return new Promise((resolve, reject) => {
      this.textureLoader.load(
        url,
        (tex) => {
          configureTexture(tex, this.maxAnisotropy, isColor, rx, ry);
          this.disposables.push(tex);
          resolve(tex);
        },
        undefined,
        reject,
      );
    });
  }

  async loadTexturePack(): Promise<TexturePack> {
    const [concreteDiff, concreteNor, concreteRough, metalDiff, metalNor, metalRough] =
      await Promise.all([
        this.loadTex('/textures/brushed_concrete_03/diff.jpg', true, 16, 44),
        this.loadTex('/textures/brushed_concrete_03/nor.jpg', false, 16, 44),
        this.loadTex('/textures/brushed_concrete_03/rough.jpg', false, 16, 44),
        this.loadTex('/textures/metal_plate/diff.jpg', true, 2, 2),
        this.loadTex('/textures/metal_plate/nor.jpg', false, 2, 2),
        this.loadTex('/textures/metal_plate/rough.jpg', false, 2, 2),
      ]);

    return {
      concreteDiff,
      concreteNor,
      concreteRough,
      metalDiff,
      metalNor,
      metalRough,
      dispose: () => {
        for (const t of [
          concreteDiff,
          concreteNor,
          concreteRough,
          metalDiff,
          metalNor,
          metalRough,
        ]) {
          t.dispose();
        }
      },
    };
  }

  async loadShowcaseImage(url: string): Promise<THREE.Texture> {
    return new Promise((resolve, reject) => {
      this.textureLoader.load(
        url,
        (tex) => {
          tex.colorSpace = THREE.SRGBColorSpace;
          tex.anisotropy = this.maxAnisotropy;
          tex.needsUpdate = true;
          this.disposables.push(tex);
          resolve(tex);
        },
        undefined,
        reject,
      );
    });
  }

  createProceduralPlateTexture(
    index: string,
    title: string,
    spec: string,
    accentHex: string,
  ): THREE.CanvasTexture {
    const canvas = document.createElement('canvas');
    canvas.width = 1024;
    canvas.height = 576;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      // Deep architectural slate backdrop
      const grad = ctx.createLinearGradient(0, 0, 1024, 576);
      grad.addColorStop(0, '#070b10');
      grad.addColorStop(0.55, '#0e151f');
      grad.addColorStop(1, '#05080c');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 1024, 576);

      // Subtle architectural grid
      ctx.strokeStyle = 'rgba(242, 245, 247, 0.06)';
      ctx.lineWidth = 1;
      for (let x = 64; x < 1024; x += 64) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, 576);
        ctx.stroke();
      }
      for (let y = 64; y < 576; y += 64) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(1024, y);
        ctx.stroke();
      }

      // Abstract precision geometric focal rings
      ctx.save();
      ctx.strokeStyle = accentHex;
      ctx.globalAlpha = 0.32;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(760, 288, 170, 0, Math.PI * 2);
      ctx.stroke();
      ctx.globalAlpha = 0.16;
      ctx.beginPath();
      ctx.arc(760, 288, 225, 0, Math.PI * 2);
      ctx.stroke();
      ctx.globalAlpha = 0.65;
      ctx.beginPath();
      ctx.arc(760, 288, 96, -Math.PI * 0.4, Math.PI * 0.65);
      ctx.stroke();
      ctx.restore();

      // Corner hairline registration ticks
      ctx.strokeStyle = 'rgba(242, 245, 247, 0.28)';
      ctx.lineWidth = 2;
      ctx.strokeRect(36, 36, 952, 504);

      // Accent top bar
      ctx.fillStyle = accentHex;
      ctx.fillRect(72, 118, 64, 4);

      ctx.fillStyle = accentHex;
      ctx.font = '500 22px monospace';
      ctx.fillText(`PROJECT ${index}`, 72, 98);

      ctx.fillStyle = '#f2f5f7';
      ctx.font = '700 66px sans-serif';
      const words = title.split(' ');
      if (words.length >= 2 && title.length > 13) {
        ctx.fillText(words[0], 72, 280);
        ctx.fillText(words.slice(1).join(' '), 72, 354);
      } else {
        ctx.fillText(title, 72, 315);
      }

      ctx.fillStyle = 'rgba(214, 221, 227, 0.72)';
      ctx.font = '400 20px monospace';
      ctx.fillText(spec, 72, 470);
    }

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = this.maxAnisotropy;
    tex.needsUpdate = true;
    this.disposables.push(tex);
    return tex;
  }

  private async loadModel(
    url: string,
    targetSize: number,
    castShadows: boolean,
  ): Promise<THREE.Group | null> {
    try {
      const gltf = await this.gltfLoader.loadAsync(url);
      return normalizeAndGroundModel(gltf.scene, targetSize, castShadows);
    } catch (err) {
      console.warn(`AssetManager: failed to load ${url}`, err);
      return null;
    }
  }

  async loadAllModels(isSoftwareGl: boolean): Promise<LoadedModels> {
    const castShadows = !isSoftwareGl;
    const [cameraModel, multimeterModel, laptopModel, circuitModel] =
      await Promise.all([
        this.loadModel('/models/Camera_01/Camera_01_1k.gltf', 1.85, castShadows),
        this.loadModel(
          '/models/retro_multimeter/retro_multimeter_1k.gltf',
          1.45,
          castShadows,
        ),
        this.loadModel('/models/classic_laptop/classic_laptop_1k.gltf', 2.25, castShadows),
        this.loadModel('/models/circuit_board/circuit_board_1k.gltf', 2.6, castShadows),
      ]);

    return { cameraModel, multimeterModel, laptopModel, circuitModel };
  }

  dispose(): void {
    for (const tex of this.disposables) {
      tex.dispose();
    }
    this.disposables.length = 0;
  }
}
