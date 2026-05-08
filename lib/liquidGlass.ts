export type SurfaceProfile = 'convexCircle' | 'convexSquircle' | 'concave' | 'lip';

export type GlassOptions = {
  width: number;
  height: number;
  radius?: number;
  bezel?: number;
  thickness?: number;
  profile?: SurfaceProfile;
  blur?: number;
  scaleRatio?: number;
  specularOpacity?: number;
  specularSaturation?: number;
  progressiveBlur?: number;
};

const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value));

const smootherstep = (x: number) => {
  const t = clamp(x);
  return t * t * t * (t * (t * 6 - 15) + 10);
};

const surfaceFnMap: Record<SurfaceProfile, (x: number) => number> = {
  convexCircle: (x) => Math.sqrt(Math.max(0, 1 - Math.pow(1 - x, 2))),
  convexSquircle: (x) => Math.pow(Math.max(0, 1 - Math.pow(1 - x, 4)), 0.25),
  concave: (x) => 1 - Math.pow(Math.max(0, 1 - Math.pow(1 - x, 4)), 0.25),
  lip: (x) => {
    const convex = Math.pow(Math.max(0, 1 - Math.pow(1 - x, 4)), 0.25);
    const concave = 1 - convex;
    return convex * (1 - smootherstep(x)) + concave * smootherstep(x);
  }
};

function srgbClamp(v: number) {
  return Math.max(0, Math.min(255, Math.round(v)));
}

function getDistanceToRoundedRectBorder(x: number, y: number, width: number, height: number, radius: number) {
  const hw = width / 2;
  const hh = height / 2;
  const qx = Math.abs(x - hw) - (hw - radius);
  const qy = Math.abs(y - hh) - (hh - radius);
  const ox = Math.max(qx, 0);
  const oy = Math.max(qy, 0);
  const outside = Math.sqrt(ox * ox + oy * oy);
  const inside = Math.min(Math.max(qx, qy), 0);
  const sdf = outside + inside;
  return -sdf;
}

function getOutwardDirection(x: number, y: number, width: number, height: number, radius: number) {
  const hw = width / 2;
  const hh = height / 2;
  const cx = x - hw;
  const cy = y - hh;
  const innerX = Math.sign(cx) * Math.max(Math.abs(cx) - (hw - radius), 0);
  const innerY = Math.sign(cy) * Math.max(Math.abs(cy) - (hh - radius), 0);
  let dx = innerX;
  let dy = innerY;

  if (dx === 0 && dy === 0) {
    if (Math.abs(cx / hw) > Math.abs(cy / hh)) {
      dx = Math.sign(cx) || 1;
      dy = 0;
    } else {
      dx = 0;
      dy = Math.sign(cy) || 1;
    }
  }

  const length = Math.hypot(dx, dy) || 1;
  return { x: dx / length, y: dy / length };
}

function displacementMagnitude(distanceFromEdge: number, bezel: number, thickness: number, profile: SurfaceProfile) {
  const normalized = clamp(1 - distanceFromEdge / Math.max(1, bezel));
  const surface = surfaceFnMap[profile](normalized);
  const delta = 0.001;
  const y1 = surfaceFnMap[profile](clamp(normalized - delta));
  const y2 = surfaceFnMap[profile](clamp(normalized + delta));
  const derivative = (y2 - y1) / (2 * delta);
  const slopeInfluence = Math.abs(derivative) * 0.78 + surface * 0.35;
  return slopeInfluence * thickness;
}

export function buildLiquidMaps({
  width,
  height,
  radius = 36,
  bezel = 26,
  thickness = 22,
  profile = 'convexSquircle',
  scaleRatio = 1,
  specularOpacity = 0.42,
  specularSaturation = 1.5,
  progressiveBlur = 0.85
}: GlassOptions) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    return null;
  }

  const imageData = ctx.createImageData(width, height);
  const specCanvas = document.createElement('canvas');
  specCanvas.width = width;
  specCanvas.height = height;
  const sctx = specCanvas.getContext('2d');
  if (!sctx) {
    return null;
  }

  let maxDisplacement = 0;
  const magnitudes = new Float32Array(width * height);
  const directions = new Float32Array(width * height * 2);

  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      const dist = getDistanceToRoundedRectBorder(x + 0.5, y + 0.5, width, height, radius);
      const idx = y * width + x;
      if (dist <= 0) continue;

      const insideDistance = Math.min(dist, bezel);
      const dir = getOutwardDirection(x + 0.5, y + 0.5, width, height, radius);
      const magnitude = displacementMagnitude(insideDistance, bezel, thickness, profile);
      magnitudes[idx] = magnitude;
      directions[idx * 2] = dir.x;
      directions[idx * 2 + 1] = dir.y;
      if (magnitude > maxDisplacement) maxDisplacement = magnitude;
    }
  }

  maxDisplacement = Math.max(1, maxDisplacement * scaleRatio);

  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      const idx = y * width + x;
      const pixelIdx = idx * 4;
      const magnitude = magnitudes[idx] / maxDisplacement;
      const dx = directions[idx * 2] * magnitude;
      const dy = directions[idx * 2 + 1] * magnitude;
      imageData.data[pixelIdx] = srgbClamp(128 + dx * 127);
      imageData.data[pixelIdx + 1] = srgbClamp(128 + dy * 127);
      imageData.data[pixelIdx + 2] = 128;
      imageData.data[pixelIdx + 3] = 255;
    }
  }

  ctx.putImageData(imageData, 0, 0);

  const gradient = sctx.createLinearGradient(0, 0, width, height);
  gradient.addColorStop(0, `rgba(255,255,255,${0.88 * specularOpacity})`);
  gradient.addColorStop(0.35, `rgba(196,230,255,${0.22 * specularOpacity})`);
  gradient.addColorStop(0.58, `rgba(255,255,255,${0.04 * specularOpacity})`);
  gradient.addColorStop(1, `rgba(255,255,255,0)`);

  sctx.fillStyle = 'rgba(0,0,0,0)';
  sctx.clearRect(0, 0, width, height);
  const pad = 2;
  sctx.beginPath();
  drawRoundedRectPath(sctx, pad, pad, width - pad * 2, height - pad * 2, Math.max(0, radius - pad));
  sctx.clip();

  sctx.strokeStyle = `rgba(255,255,255,${0.22 + specularOpacity * 0.35})`;
  sctx.lineWidth = 2;
  sctx.stroke();

  sctx.fillStyle = gradient;
  sctx.fillRect(0, 0, width, height * Math.max(0.38, progressiveBlur));

  const glare = sctx.createLinearGradient(width * 0.1, height * 0.1, width * 0.75, height * 0.55);
  glare.addColorStop(0, `rgba(255,255,255,${0.22 * specularOpacity * specularSaturation})`);
  glare.addColorStop(0.33, `rgba(180,235,255,${0.12 * specularOpacity * specularSaturation})`);
  glare.addColorStop(1, 'rgba(255,255,255,0)');
  sctx.fillStyle = glare;
  sctx.fillRect(0, 0, width, height);

  const shadowGradient = sctx.createLinearGradient(0, height, 0, height * 0.2);
  shadowGradient.addColorStop(0, 'rgba(0,0,0,0.16)');
  shadowGradient.addColorStop(0.25, 'rgba(0,0,0,0.06)');
  shadowGradient.addColorStop(1, 'rgba(0,0,0,0)');
  sctx.fillStyle = shadowGradient;
  sctx.fillRect(0, height * 0.45, width, height * 0.55);

  return {
    displacementMap: canvas.toDataURL('image/png'),
    specularMap: specCanvas.toDataURL('image/png'),
    scale: Number(maxDisplacement.toFixed(2))
  };
}

export function drawRoundedRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number
) {
  const r = Math.min(radius, width / 2, height / 2);
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + width, y, x + width, y + height, r);
  ctx.arcTo(x + width, y + height, x, y + height, r);
  ctx.arcTo(x, y + height, x, y, r);
  ctx.arcTo(x, y, x + width, y, r);
  ctx.closePath();
}
