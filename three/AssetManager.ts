import * as THREE from 'three';

export class AssetManager {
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
    this.textureLoader = new THREE.TextureLoader(manager);
    this.maxAnisotropy = Math.min(renderer.capabilities.getMaxAnisotropy(), 8);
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

  dispose(): void {
    for (const tex of this.disposables) {
      tex.dispose();
    }
    this.disposables.length = 0;
  }
}
