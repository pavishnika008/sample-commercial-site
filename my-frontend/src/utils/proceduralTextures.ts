import * as THREE from 'three';

export interface BrickConcreteTextureSet {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
}

/**
 * Generates a deterministic procedural brick-and-concrete architectural texture pair
 * (diffuse + bump) using an offscreen HTML5 canvas so 3D monuments render crisply
 * without external image asset dependencies.
 */
export function createBrickConcreteTextures(
  baseHex = '#cfc8bc',
  mortarHex = '#8d857b',
  repeatX = 2,
  repeatY = 2
): BrickConcreteTextureSet {
  const size = 512;
  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = size;
  colorCanvas.height = size;
  const cCtx = colorCanvas.getContext('2d');

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bCtx = bumpCanvas.getContext('2d');

  if (cCtx && bCtx) {
    // Base concrete/mortar wash
    cCtx.fillStyle = mortarHex;
    cCtx.fillRect(0, 0, size, size);

    bCtx.fillStyle = '#4a4a4a';
    bCtx.fillRect(0, 0, size, size);

    const rows = 12;
    const cols = 6;
    const rowH = size / rows;
    const colW = size / cols;
    const gap = 4;

    // Deterministic pseudo-random generator for consistent masonry grain
    let seed = 4139;
    const nextRand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    const baseColor = new THREE.Color(baseHex);

    for (let r = 0; r < rows; r++) {
      const offset = r % 2 === 0 ? 0 : colW * 0.5;
      for (let c = -1; c <= cols; c++) {
        const x = c * colW + offset + gap * 0.5;
        const y = r * rowH + gap * 0.5;
        const w = colW - gap;
        const h = rowH - gap;

        const shade = 0.88 + nextRand() * 0.2;
        const blockColor = baseColor.clone().multiplyScalar(shade);
        cCtx.fillStyle = `#${blockColor.getHexString()}`;
        cCtx.fillRect(x, y, w, h);

        const bumpVal = Math.floor(175 + nextRand() * 65);
        bCtx.fillStyle = `rgb(${bumpVal}, ${bumpVal}, ${bumpVal})`;
        bCtx.fillRect(x, y, w, h);
      }
    }

    // Fine concrete aggregate speckle
    for (let i = 0; i < 3200; i++) {
      const px = nextRand() * size;
      const py = nextRand() * size;
      const radius = 0.6 + nextRand() * 1.4;
      const dark = nextRand() > 0.5;
      cCtx.fillStyle = dark ? 'rgba(20, 20, 20, 0.08)' : 'rgba(255, 252, 245, 0.1)';
      cCtx.fillRect(px, py, radius, radius);

      bCtx.fillStyle = dark ? 'rgba(60, 60, 60, 0.18)' : 'rgba(255, 255, 255, 0.15)';
      bCtx.fillRect(px, py, radius, radius);
    }
  }

  const map = new THREE.CanvasTexture(colorCanvas);
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(repeatX, repeatY);
  map.colorSpace = THREE.SRGBColorSpace;
  map.needsUpdate = true;

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.wrapS = THREE.RepeatWrapping;
  bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.repeat.set(repeatX, repeatY);
  bumpMap.needsUpdate = true;

  return { map, bumpMap };
}

/**
 * Generates crisp architectural board-formed concrete texture for skyscraper modules.
 */
export function createBoardConcreteTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.fillStyle = '#d9d3c7';
    ctx.fillRect(0, 0, size, size);

    const panels = 8;
    const panelH = size / panels;
    let seed = 9187;
    const rand = () => {
      seed = (seed * 48271) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    for (let i = 0; i < panels; i++) {
      const lum = Math.floor(205 + rand() * 24);
      ctx.fillStyle = `rgb(${lum}, ${lum - 4}, ${lum - 11})`;
      ctx.fillRect(0, i * panelH, size, panelH - 1.5);
      ctx.fillStyle = 'rgba(40, 36, 32, 0.22)';
      ctx.fillRect(0, (i + 1) * panelH - 1.5, size, 1.5);
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}
