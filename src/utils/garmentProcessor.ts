export type FlatLayBackdrop = 'transparent' | 'white' | 'pink' | 'blue';

export interface GarmentProcessOptions {
  removeBg: boolean;
  tolerance: number; // 15..85
  flatten: boolean; // tight crop + centered flat-lay studio normalization
  backdrop: FlatLayBackdrop;
}

const BACKDROP_FILLS: Record<Exclude<FlatLayBackdrop, 'transparent'>, [string, string]> = {
  white: ['#FFFFFF', '#FAF6FA'],
  pink: ['#FFF4FA', '#FFE6F2'],
  blue: ['#F2F8FF', '#E3F0FF'],
};

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

function colorDist(r1: number, g1: number, b1: number, r2: number, g2: number, b2: number): number {
  const dr = r1 - r2;
  const dg = g1 - g2;
  const db = b1 - b2;
  // Weighted perceptual RGB distance
  return Math.sqrt(dr * dr * 0.3 + dg * dg * 0.59 + db * db * 0.11);
}

/**
 * Smart border-seeded flood-fill background removal + 2D flat-lay framing
 * 100% client-side, free, instant!
 */
export async function processGarmentFlatLay(
  rawDataUrl: string,
  options: GarmentProcessOptions
): Promise<string> {
  const img = await loadImage(rawDataUrl);

  // Step 1: Work on a bounded resolution for fast, responsive real-time slider tuning
  const maxWork = 460;
  const scale = Math.min(1, maxWork / Math.max(img.width, img.height));
  const w = Math.max(1, Math.round(img.width * scale));
  const h = Math.max(1, Math.round(img.height * scale));

  const workCanvas = document.createElement('canvas');
  workCanvas.width = w;
  workCanvas.height = h;
  const workCtx = workCanvas.getContext('2d', { willReadFrequently: true });
  if (!workCtx) return rawDataUrl;

  // Apply gentle flat-lay lighting normalization when flatten is enabled
  if (options.flatten) {
    workCtx.filter = 'brightness(104%) contrast(106%) saturate(105%)';
  }
  workCtx.drawImage(img, 0, 0, w, h);
  workCtx.filter = 'none';

  const imgData = workCtx.getImageData(0, 0, w, h);
  const data = imgData.data;

  // Step 2: Border-seeded flood-fill background removal (preserves garment interior!)
  if (options.removeBg) {
    // Collect reference background colors along all 4 outer borders
    const borderSamples: Array<[number, number, number]> = [];
    const sampleStep = Math.max(1, Math.floor(Math.min(w, h) / 24));
    const pushSample = (px: number, py: number) => {
      const idx = (py * w + px) * 4;
      if (data[idx + 3] > 20) {
        borderSamples.push([data[idx], data[idx + 1], data[idx + 2]]);
      }
    };
    for (let x = 0; x < w; x += sampleStep) {
      pushSample(x, 0);
      pushSample(x, h - 1);
    }
    for (let y = 0; y < h; y += sampleStep) {
      pushSample(0, y);
      pushSample(w - 1, y);
    }

    // Cluster border samples into up to 5 representative background tones (handles subtle gradients)
    const palette: Array<[number, number, number]> = [];
    for (const sample of borderSamples) {
      const exists = palette.some(
        (p) => colorDist(p[0], p[1], p[2], sample[0], sample[1], sample[2]) < 16
      );
      if (!exists) {
        palette.push(sample);
        if (palette.length >= 6) break;
      }
    }

    const threshold = options.tolerance * 1.45;
    const softBand = threshold + 18;
    const visited = new Uint8Array(w * h);
    const bgMask = new Uint8Array(w * h); // 1 = background, 2 = soft edge
    const queue = new Int32Array(w * h);
    let head = 0;
    let tail = 0;

    const minDistToBg = (idx4: number): number => {
      const r = data[idx4];
      const g = data[idx4 + 1];
      const b = data[idx4 + 2];
      let best = 999;
      for (let i = 0; i < palette.length; i++) {
        const d = colorDist(r, g, b, palette[i][0], palette[i][1], palette[i][2]);
        if (d < best) best = d;
      }
      return best;
    };

    const enqueueIfBg = (x: number, y: number) => {
      const pos = y * w + x;
      if (visited[pos]) return;
      visited[pos] = 1;
      const d = minDistToBg(pos * 4);
      if (d <= threshold) {
        bgMask[pos] = 1;
        queue[tail++] = pos;
      } else if (d <= softBand) {
        bgMask[pos] = 2;
      }
    };

    // Seed BFS from all 4 image edges
    for (let x = 0; x < w; x++) {
      enqueueIfBg(x, 0);
      enqueueIfBg(x, h - 1);
    }
    for (let y = 0; y < h; y++) {
      enqueueIfBg(0, y);
      enqueueIfBg(w - 1, y);
    }

    while (head < tail) {
      const pos = queue[head++];
      const x = pos % w;
      const y = (pos - x) / w;
      if (x > 0) enqueueIfBg(x - 1, y);
      if (x < w - 1) enqueueIfBg(x + 1, y);
      if (y > 0) enqueueIfBg(x, y - 1);
      if (y < h - 1) enqueueIfBg(x, y + 1);
    }

    // Apply alpha removal + gentle feathering along boundary pixels
    for (let i = 0; i < w * h; i++) {
      const idx4 = i * 4;
      if (bgMask[i] === 1) {
        data[idx4 + 3] = 0;
      } else if (bgMask[i] === 2) {
        const d = minDistToBg(idx4);
        const factor = Math.max(0, Math.min(1, (d - threshold) / (softBand - threshold)));
        data[idx4 + 3] = Math.round(data[idx4 + 3] * factor);
      }
    }

    workCtx.putImageData(imgData, 0, 0);
  }

  // Step 3: Compute tight bounding box of the cutout garment for centered flat-lay framing
  let minX = 0;
  let minY = 0;
  let maxX = w - 1;
  let maxY = h - 1;

  if (options.removeBg && options.flatten) {
    let found = false;
    minX = w;
    minY = h;
    maxX = 0;
    maxY = 0;
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const alpha = data[(y * w + x) * 4 + 3];
        if (alpha > 36) {
          found = true;
          if (x < minX) minX = x;
          if (x > maxX) maxX = x;
          if (y < minY) minY = y;
          if (y > maxY) maxY = y;
        }
      }
    }
    if (!found || maxX - minX < 16 || maxY - minY < 16) {
      minX = 0;
      minY = 0;
      maxX = w - 1;
      maxY = h - 1;
    }
  }

  const cropW = maxX - minX + 1;
  const cropH = maxY - minY + 1;

  // Step 4: Compose final crisp 520x520 flat-lay square product card
  const outSize = 520;
  const outCanvas = document.createElement('canvas');
  outCanvas.width = outSize;
  outCanvas.height = outSize;
  const outCtx = outCanvas.getContext('2d');
  if (!outCtx) return workCanvas.toDataURL('image/png');

  if (options.backdrop !== 'transparent') {
    const [topColor, bottomColor] = BACKDROP_FILLS[options.backdrop];
    const grad = outCtx.createLinearGradient(0, 0, outSize, outSize);
    grad.addColorStop(0, topColor);
    grad.addColorStop(1, bottomColor);
    outCtx.fillStyle = grad;
    outCtx.fillRect(0, 0, outSize, outSize);
  }

  const padding = options.flatten ? Math.round(outSize * 0.1) : 16;
  const targetMax = outSize - padding * 2;
  const drawScale = Math.min(targetMax / cropW, targetMax / cropH);
  const drawW = cropW * drawScale;
  const drawH = cropH * drawScale;
  const dx = (outSize - drawW) / 2;
  const dy = (outSize - drawH) / 2;

  if (options.removeBg && options.flatten) {
    // Soft flat-lay studio drop shadow beneath the cutout garment
    outCtx.save();
    outCtx.shadowColor = 'rgba(58, 43, 69, 0.16)';
    outCtx.shadowBlur = 22;
    outCtx.shadowOffsetY = 10;
    outCtx.drawImage(workCanvas, minX, minY, cropW, cropH, dx, dy, drawW, drawH);
    outCtx.restore();
  } else {
    outCtx.drawImage(workCanvas, minX, minY, cropW, cropH, dx, dy, drawW, drawH);
  }

  return options.backdrop === 'transparent'
    ? outCanvas.toDataURL('image/png')
    : outCanvas.toDataURL('image/jpeg', 0.9);
}

export interface GarmentStudioResult {
  cardImg: string;
  transparentCutoutImg: string;
  dominantHex: string;
}

/** Extract dominant non-transparent color hex from a processed cutout image */
async function extractDominantHex(dataUrl: string): Promise<string> {
  try {
    const img = await loadImage(dataUrl);
    const canvas = document.createElement('canvas');
    const size = 64;
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return '#C23878';
    ctx.drawImage(img, 0, 0, size, size);
    const pixels = ctx.getImageData(0, 0, size, size).data;
    let rSum = 0;
    let gSum = 0;
    let bSum = 0;
    let count = 0;
    for (let i = 0; i < pixels.length; i += 4) {
      if (pixels[i + 3] > 180) {
        rSum += pixels[i];
        gSum += pixels[i + 1];
        bSum += pixels[i + 2];
        count++;
      }
    }
    if (count === 0) return '#C23878';
    const toHex = (n: number) => Math.max(0, Math.min(255, Math.round(n))).toString(16).padStart(2, '0');
    return `#${toHex(rSum / count)}${toHex(gSum / count)}${toHex(bSum / count)}`.toUpperCase();
  } catch {
    return '#C23878';
  }
}

/** Process garment into both flat-lay card preview AND transparent cutout overlay + real color hex */
export async function processGarmentStudio(
  rawDataUrl: string,
  options: GarmentProcessOptions
): Promise<GarmentStudioResult> {
  const transparentCutoutImg = await processGarmentFlatLay(rawDataUrl, {
    ...options,
    backdrop: 'transparent',
  });
  const cardImg =
    options.backdrop === 'transparent'
      ? transparentCutoutImg
      : await processGarmentFlatLay(rawDataUrl, options);
  const dominantHex = await extractDominantHex(transparentCutoutImg);
  return { cardImg, transparentCutoutImg, dominantHex };
}

/** Compress generic uploaded photo (spot banner / community post) cleanly for localStorage */
export async function compressUploadedPhoto(file: File, maxDim = 760): Promise<string> {
  const raw = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () =>
      typeof reader.result === 'string' ? resolve(reader.result) : reject(new Error('read failed'));
    reader.onerror = () => reject(new Error('read failed'));
    reader.readAsDataURL(file);
  });

  try {
    const img = await loadImage(raw);
    const ratio = Math.min(1, maxDim / Math.max(img.width, img.height));
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(img.width * ratio));
    canvas.height = Math.max(1, Math.round(img.height * ratio));
    const ctx = canvas.getContext('2d');
    if (!ctx) return raw;
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    return canvas.toDataURL('image/jpeg', 0.86);
  } catch {
    return raw;
  }
}
