import { useEffect, useRef, useState } from 'react';
import {
  analyzeBlockStability,
  computeNonUniformGravityCg,
  computePlateWithCutoutCentroid,
  evaluateCoupleAndMoment,
  solveConcurrentCables,
  solveLeaningLadder,
  solveSimplySupportedBeam,
  solveSymmetricTriangularTruss,
} from '../../services/physics/staticsMath';
import { formatNum } from '../../services/physics/vectorMath';

export type StaticsCanvasMode =
  | 'statics-concurrent-couples'
  | 'statics-centroid-gravity'
  | 'statics-ladder-beam'
  | 'statics-truss-stability';

interface StaticsCanvasProps {
  mode: StaticsCanvasMode;
  // Mode 1: Concurrent Cables & Pure Couples
  concSubMode: 'concurrent-cables' | 'moments-couples';
  cableMass: number;
  alphaDeg: number;
  betaDeg: number;
  coupleForce: number;
  coupleSep: number;
  coupleAngleDeg: number;
  pivotX: number;
  pivotY: number;
  secondForceScale: number;
  // Mode 2: Centroid Cutout & Non-Uniform Gravity CG
  centSubMode: 'composite-cutout' | 'nonuniform-gravity';
  plateW: number;
  plateH: number;
  holeR: number;
  holeCx: number;
  holeCy: number;
  mastHeight: number;
  gravityGrad: number;
  // Mode 3: Leaning Ladder & Loaded Beam
  ladSubMode: 'leaning-ladder' | 'loaded-beam';
  ladderMass: number;
  climberMass: number;
  climberFrac: number;
  ladderAngleDeg: number;
  ladderMu: number;
  beamSpan: number;
  beamPointLoad: number;
  beamPointX: number;
  beamDistLoad: number;
  // Mode 4: Truss Method of Joints & Block Stability
  trussSubMode: 'method-of-joints' | 'block-stability';
  trussSpan: number;
  trussHeight: number;
  trussApexLoad: number;
  trussBottomLoad: number;
  trussWindLoad: number;
  blockW: number;
  blockH: number;
  blockSlopeDeg: number;
  blockMu: number;
  // Display flags
  showGrid: boolean;
  showAxisLabels: boolean;
  showLabels: boolean;
  showComponents: boolean;
  zoom: number;
  ariaLabel: string;
}

function drawArrow(
  ctx: CanvasRenderingContext2D,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  color: string,
  lineWidth = 2.4,
  dashed = false,
) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy);
  if (len < 3) return;
  const angle = Math.atan2(dy, dx);
  const headLen = Math.min(9, len * 0.35);

  ctx.save();
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = lineWidth;
  ctx.lineCap = 'round';
  if (dashed) ctx.setLineDash([5, 4]);
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();

  ctx.setLineDash([]);
  ctx.beginPath();
  ctx.moveTo(x2, y2);
  ctx.lineTo(x2 - headLen * Math.cos(angle - Math.PI / 6), y2 - headLen * Math.sin(angle - Math.PI / 6));
  ctx.lineTo(x2 - headLen * Math.cos(angle + Math.PI / 6), y2 - headLen * Math.sin(angle + Math.PI / 6));
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawBadge(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  text: string,
  bg: string,
  border: string,
  fg: string,
) {
  ctx.save();
  ctx.font = '700 10.5px "IBM Plex Mono", monospace';
  const tw = ctx.measureText(text).width;
  const pw = tw + 16;
  const ph = 22;
  ctx.fillStyle = bg;
  ctx.strokeStyle = border;
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.roundRect(x, y, pw, ph, 6);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = fg;
  ctx.textBaseline = 'middle';
  ctx.fillText(text, x + 8, y + ph / 2);
  ctx.restore();
}

export function StaticsCanvas(props: StaticsCanvasProps) {
  const {
    mode,
    concSubMode,
    cableMass,
    alphaDeg,
    betaDeg,
    coupleForce,
    coupleSep,
    coupleAngleDeg,
    pivotX,
    pivotY,
    secondForceScale,
    centSubMode,
    plateW,
    plateH,
    holeR,
    holeCx,
    holeCy,
    mastHeight,
    gravityGrad,
    ladSubMode,
    ladderMass,
    climberMass,
    climberFrac,
    ladderAngleDeg,
    ladderMu,
    beamSpan,
    beamPointLoad,
    beamPointX,
    beamDistLoad,
    trussSubMode,
    trussSpan,
    trussHeight,
    trussApexLoad,
    trussBottomLoad,
    trussWindLoad,
    blockW,
    blockH,
    blockSlopeDeg,
    blockMu,
    showGrid,
    showAxisLabels,
    showLabels,
    showComponents,
    zoom,
    ariaLabel,
  } = props;

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [size, setSize] = useState({ w: 580, h: 430 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ro = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = Math.max(320, Math.round(entry.contentRect.width));
        const h = Math.max(340, Math.round(entry.contentRect.height));
        setSize({ w, h });
      }
    });
    if (canvas.parentElement) ro.observe(canvas.parentElement);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = window.devicePixelRatio || 1;
    canvas.width = size.w * dpr;
    canvas.height = size.h * dpr;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const W = size.w;
    const H = size.h;
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, W, H);

    if (showGrid) {
      ctx.save();
      ctx.strokeStyle = '#F1F5F9';
      ctx.lineWidth = 1;
      for (let x = 24; x < W; x += 24) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, H);
        ctx.stroke();
      }
      for (let y = 24; y < H; y += 24) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(W, y);
        ctx.stroke();
      }
      ctx.restore();
    }

    // --------------------------------------------------------------
    // MODE 1: CONCURRENT CABLES & MOMENTS / COUPLES
    // --------------------------------------------------------------
    if (mode === 'statics-concurrent-couples') {
      if (concSubMode === 'concurrent-cables') {
        const res = solveConcurrentCables(cableMass, alphaDeg, betaDeg);
        const aRad = (alphaDeg * Math.PI) / 180;
        const bRad = (betaDeg * Math.PI) / 180;

        // Left zone: physical rigging + FBD
        const knotX = W * 0.28;
        const knotY = H * 0.50;
        const ceilY = 58;
        const dyCeil = knotY - ceilY;
        const leftAnchorX = Math.max(24, knotX - dyCeil / Math.tan(aRad));
        const rightAnchorX = Math.min(W * 0.56, knotX + dyCeil / Math.tan(bRad));

        // Ceiling
        ctx.save();
        ctx.strokeStyle = '#475569';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(18, ceilY);
        ctx.lineTo(W * 0.58, ceilY);
        ctx.stroke();

        // Cables
        ctx.strokeStyle = '#2563EB';
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.moveTo(leftAnchorX, ceilY);
        ctx.lineTo(knotX, knotY);
        ctx.stroke();

        ctx.strokeStyle = '#059669';
        ctx.beginPath();
        ctx.moveTo(rightAnchorX, ceilY);
        ctx.lineTo(knotX, knotY);
        ctx.stroke();

        // Hanging load
        ctx.strokeStyle = '#334155';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(knotX, knotY);
        ctx.lineTo(knotX, knotY + 46);
        ctx.stroke();
        ctx.fillStyle = '#FEE2E2';
        ctx.strokeStyle = '#DC2626';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(knotX - 28, knotY + 46, 56, 36, 6);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#991B1B';
        ctx.font = '700 11px "IBM Plex Sans", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(`${formatNum(cableMass, 1)} kg`, knotX, knotY + 68);
        ctx.restore();

        // Force arrows on knot
        const fScale = Math.min(72, 62 * zoom) / Math.max(res.t1, res.t2, res.weightN);
        const t1EndX = knotX + res.t1x * fScale;
        const t1EndY = knotY - res.t1y * fScale;
        const t2EndX = knotX + res.t2x * fScale;
        const t2EndY = knotY - res.t2y * fScale;
        drawArrow(ctx, knotX, knotY, t1EndX, t1EndY, '#2563EB', 2.8);
        drawArrow(ctx, knotX, knotY, t2EndX, t2EndY, '#059669', 2.8);
        drawArrow(ctx, knotX, knotY, knotX, knotY + res.weightN * fScale, '#DC2626', 2.8);

        if (showComponents) {
          drawArrow(ctx, knotX, knotY, t1EndX, knotY, '#93C5FD', 1.6, true);
          drawArrow(ctx, knotX, knotY, t2EndX, knotY, '#6EE7B7', 1.6, true);
        }

        ctx.fillStyle = '#0F172A';
        ctx.beginPath();
        ctx.arc(knotX, knotY, 5, 0, Math.PI * 2);
        ctx.fill();

        if (showLabels) {
          ctx.save();
          ctx.font = '700 10.5px "IBM Plex Sans", sans-serif';
          ctx.fillStyle = '#2563EB';
          ctx.fillText(`T₁ = ${formatNum(res.t1, 1)} N`, Math.max(20, t1EndX - 54), Math.max(76, t1EndY - 8));
          ctx.fillStyle = '#059669';
          ctx.fillText(`T₂ = ${formatNum(res.t2, 1)} N`, Math.min(W * 0.48, t2EndX + 8), Math.max(76, t2EndY - 8));
          ctx.fillStyle = '#475569';
          ctx.fillText(`α=${alphaDeg}°`, leftAnchorX + 18, ceilY + 20);
          ctx.fillText(`β=${betaDeg}°`, rightAnchorX - 42, ceilY + 20);
          ctx.restore();
        }

        // Divider
        ctx.save();
        ctx.strokeStyle = '#E2E8F0';
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.moveTo(W * 0.60, 24);
        ctx.lineTo(W * 0.60, H - 24);
        ctx.stroke();
        ctx.restore();

        // Right zone: Closed Vector Force Triangle
        const polyScale = Math.min(120, (H - 130) * 0.85) / Math.max(res.weightN, Math.abs(res.t1x) + Math.abs(res.t2x), 1);
        const triX0 = W * 0.78;
        const triY0 = H * 0.25;
        const wEndY = triY0 + res.weightN * polyScale;
        const p2X = triX0 + res.t2x * polyScale;
        const p2Y = wEndY - res.t2y * polyScale;
        const p3X = p2X + res.t1x * polyScale;
        const p3Y = p2Y - res.t1y * polyScale;

        drawArrow(ctx, triX0, triY0, triX0, wEndY, '#DC2626', 2.6);
        drawArrow(ctx, triX0, wEndY, p2X, p2Y, '#059669', 2.6);
        drawArrow(ctx, p2X, p2Y, p3X, p3Y, '#2563EB', 2.6);

        ctx.save();
        ctx.font = '700 11px "IBM Plex Sans", sans-serif';
        ctx.fillStyle = '#0F172A';
        ctx.textAlign = 'center';
        ctx.fillText('Closed Force Polygon', W * 0.80, 34);
        ctx.font = '600 10px "IBM Plex Mono", monospace';
        ctx.fillStyle = '#DC2626';
        ctx.textAlign = 'right';
        ctx.fillText('W', triX0 - 8, (triY0 + wEndY) / 2);
        ctx.fillStyle = '#059669';
        ctx.textAlign = 'left';
        ctx.fillText('T₂', (triX0 + p2X) / 2 + 8, (wEndY + p2Y) / 2 + 8);
        ctx.fillStyle = '#2563EB';
        ctx.fillText('T₁', (p2X + p3X) / 2 + 8, (p2Y + p3Y) / 2 - 4);
        ctx.restore();

        drawBadge(
          ctx,
          16,
          14,
          `● ΣFx=${formatNum(res.sumFx, 2)} N  ΣFy=${formatNum(res.sumFy, 2)} N`,
          '#ECFDF5',
          '#10B981',
          '#065F46',
        );
      } else {
        // Moments & Pure Couples
        const cm = evaluateCoupleAndMoment(
          coupleForce,
          coupleSep,
          coupleAngleDeg,
          pivotX,
          pivotY,
          secondForceScale,
        );
        const cx = W * 0.5;
        const cy = H * 0.52;
        const pxPerM = 48 * zoom;

        // Axes
        if (showAxisLabels) {
          ctx.save();
          ctx.strokeStyle = '#CBD5E1';
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.moveTo(20, cy);
          ctx.lineTo(W - 20, cy);
          ctx.moveTo(cx, 28);
          ctx.lineTo(cx, H - 20);
          ctx.stroke();
          ctx.fillStyle = '#64748B';
          ctx.font = '600 10px "IBM Plex Mono", monospace';
          ctx.fillText('x (m)', W - 46, cy - 8);
          ctx.fillText('y (m)', cx + 8, 36);
          ctx.restore();
        }

        const x1 = cx + (coupleSep / 2) * pxPerM;
        const x2 = cx - (coupleSep / 2) * pxPerM;
        const rad = (coupleAngleDeg * Math.PI) / 180;
        const fArrowLen = 36 + (coupleForce / 100) * 44;
        const dxF = fArrowLen * Math.cos(rad);
        const dyF = -fArrowLen * Math.sin(rad);

        // Rigid bar
        ctx.save();
        ctx.strokeStyle = '#334155';
        ctx.lineWidth = 6;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(x2, cy);
        ctx.lineTo(x1, cy);
        ctx.stroke();
        ctx.restore();

        // Pivot P
        const pScreenX = cx + pivotX * pxPerM;
        const pScreenY = cy - pivotY * pxPerM;
        if (showComponents) {
          ctx.save();
          ctx.strokeStyle = '#94A3B8';
          ctx.setLineDash([4, 3]);
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.moveTo(pScreenX, pScreenY);
          ctx.lineTo(x1, cy);
          ctx.moveTo(pScreenX, pScreenY);
          ctx.lineTo(x2, cy);
          ctx.stroke();
          ctx.restore();
        }

        // Force +F at right, -sF at left
        drawArrow(ctx, x1, cy, x1 + dxF, cy + dyF, '#2563EB', 2.8);
        drawArrow(ctx, x2, cy, x2 - secondForceScale * dxF, cy - secondForceScale * dyF, '#DC2626', 2.8);

        // Pivot dot
        ctx.save();
        ctx.fillStyle = '#D97706';
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(pScreenX, pScreenY, 6, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        if (showLabels) {
          ctx.font = '700 10.5px "IBM Plex Sans", sans-serif';
          ctx.fillStyle = '#B45309';
          ctx.fillText(`Pivot P(${formatNum(pivotX, 1)}, ${formatNum(pivotY, 1)})`, pScreenX + 10, pScreenY - 6);
          ctx.fillStyle = '#2563EB';
          ctx.fillText(`+F (${formatNum(coupleForce, 0)} N)`, x1 + dxF + 6, cy + dyF);
          ctx.fillStyle = '#DC2626';
          ctx.fillText(
            `−${formatNum(coupleForce * secondForceScale, 0)} N`,
            x2 - secondForceScale * dxF - 52,
            cy - secondForceScale * dyF,
          );
        }
        ctx.restore();

        drawBadge(
          ctx,
          16,
          14,
          cm.isPureCouple
            ? `● PURE COUPLE  τ_O=${formatNum(cm.torqueAboutOrigin, 1)} = τ_P=${formatNum(cm.torqueAboutPivot, 1)} N·m`
            : `▲ UNBALANCED  τ_O=${formatNum(cm.torqueAboutOrigin, 1)} ≠ τ_P=${formatNum(cm.torqueAboutPivot, 1)} N·m`,
          cm.isPureCouple ? '#EFF6FF' : '#FFFBEB',
          cm.isPureCouple ? '#3B82F6' : '#F59E0B',
          cm.isPureCouple ? '#1E40AF' : '#92400E',
        );
      }
      return;
    }

    // --------------------------------------------------------------
    // MODE 2: COMPOSITE CENTROID & NON-UNIFORM GRAVITY CG
    // --------------------------------------------------------------
    if (mode === 'statics-centroid-gravity') {
      if (centSubMode === 'composite-cutout') {
        const res = computePlateWithCutoutCentroid(plateW, plateH, holeR, holeCx, holeCy);
        const padX = 56;
        const padY = 56;
        const scale = Math.min((W - padX * 2) / plateW, (H - padY * 2) / plateH) * 0.9 * zoom;
        const originX = (W - plateW * scale) / 2;
        const originY = (H + plateH * scale) / 2;

        const toPx = (x: number, y: number) => ({
          x: originX + x * scale,
          y: originY - y * scale,
        });

        // Base plate
        ctx.save();
        ctx.fillStyle = '#DBEAFE';
        ctx.strokeStyle = '#2563EB';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.rect(originX, originY - plateH * scale, plateW * scale, plateH * scale);
        ctx.fill();
        ctx.stroke();

        // Cutout hole
        const hPt = toPx(res.holeCx, res.holeCy);
        ctx.fillStyle = '#FFFFFF';
        ctx.strokeStyle = '#DC2626';
        ctx.setLineDash([5, 4]);
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(hPt.x, hPt.y, holeR * scale, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.setLineDash([]);

        // Base centroid C0
        const bPt = toPx(res.baseCx, res.baseCy);
        ctx.fillStyle = '#64748B';
        ctx.beginPath();
        ctx.arc(bPt.x, bPt.y, 4, 0, Math.PI * 2);
        ctx.fill();

        // Resulting centroid C
        const cPt = toPx(res.xCentroid, res.yCentroid);
        ctx.strokeStyle = '#059669';
        ctx.lineWidth = 1.6;
        ctx.setLineDash([4, 3]);
        ctx.beginPath();
        ctx.moveTo(originX, cPt.y);
        ctx.lineTo(cPt.x, cPt.y);
        ctx.lineTo(cPt.x, originY);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.fillStyle = '#059669';
        ctx.beginPath();
        ctx.arc(cPt.x, cPt.y, 6, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 1.8;
        ctx.stroke();

        if (showLabels) {
          ctx.font = '700 10.5px "IBM Plex Sans", sans-serif';
          ctx.fillStyle = '#059669';
          ctx.textAlign = 'right';
          ctx.fillText(`Centroid (${formatNum(res.xCentroid, 2)}, ${formatNum(res.yCentroid, 2)})`, cPt.x - 10, cPt.y - 12);
          ctx.fillStyle = '#DC2626';
          ctx.textAlign = 'center';
          ctx.fillText('Cutout (−A)', hPt.x, hPt.y + 4);
          ctx.fillStyle = '#475569';
          ctx.textAlign = 'left';
          ctx.fillText('C₀', bPt.x + 8, bPt.y + 15);
        }
        ctx.restore();

        drawBadge(
          ctx,
          16,
          14,
          `● Net Area = ${formatNum(res.totalArea, 2)} m²  Shift Δx = ${formatNum(res.xCentroid - res.baseCx, 2)} m`,
          '#ECFDF5',
          '#10B981',
          '#065F46',
        );
      } else {
        // Non-uniform gravity column
        const cg = computeNonUniformGravityCg(mastHeight, 100, gravityGrad);
        const colW = 54;
        const colH = Math.min(H - 110, 290) * Math.min(1.15, zoom);
        const colX = W * 0.36 - colW / 2;
        const colBotY = H - 44;
        const colTopY = colBotY - colH;

        ctx.save();
        ctx.fillStyle = '#EFF6FF';
        ctx.strokeStyle = '#2563EB';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.rect(colX, colTopY, colW, colH);
        ctx.fill();
        ctx.stroke();

        // Stratified local gravity arrows
        const slices = 7;
        for (let i = 0; i < slices; i++) {
          const frac = (i + 0.5) / slices;
          const yM = frac * mastHeight;
          const gLocal = 9.81 * (1 - gravityGrad * yM);
          const arrowLen = Math.max(14, (gLocal / 9.81) * 86);
          const py = colBotY - frac * colH;
          drawArrow(ctx, colX + colW + 10, py, colX + colW + 10 + arrowLen, py, '#D97706', 2.1);
          if (showLabels && (i === 0 || i === slices - 1)) {
            ctx.fillStyle = '#92400E';
            ctx.font = '600 9.5px "IBM Plex Mono", monospace';
            ctx.fillText(`g=${formatNum(gLocal, 2)} m/s²`, colX + colW + 16 + arrowLen, py + 3);
          }
        }

        const yCmPx = colBotY - (cg.yCm / mastHeight) * colH;
        const yCgPx = colBotY - (cg.yCg / mastHeight) * colH;

        ctx.fillStyle = '#059669';
        ctx.beginPath();
        ctx.arc(colX + colW / 2, yCmPx, 5.5, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#DC2626';
        ctx.beginPath();
        ctx.arc(colX + colW / 2, yCgPx, 5.5, 0, Math.PI * 2);
        ctx.fill();

        if (showLabels) {
          ctx.font = '700 10.5px "IBM Plex Sans", sans-serif';
          ctx.textAlign = 'right';
          ctx.fillStyle = '#059669';
          ctx.fillText(`CM = ${formatNum(cg.yCm, 2)} m`, colX - 10, yCmPx + 3);
          ctx.fillStyle = '#DC2626';
          ctx.fillText(`CG = ${formatNum(cg.yCg, 2)} m`, colX - 10, Math.max(yCmPx + 18, yCgPx + 4));
        }
        ctx.restore();

        drawBadge(
          ctx,
          16,
          14,
          gravityGrad > 1e-5
            ? `▲ CG sits ${formatNum(Math.abs(cg.deltaY), 2)} m BELOW CM`
            : '● UNIFORM g: CG coincides with CM',
          gravityGrad > 1e-5 ? '#FEF2F2' : '#ECFDF5',
          gravityGrad > 1e-5 ? '#EF4444' : '#10B981',
          gravityGrad > 1e-5 ? '#991B1B' : '#065F46',
        );
      }
      return;
    }

    // --------------------------------------------------------------
    // MODE 3: LEANING LADDER & SIMPLY SUPPORTED BEAM
    // --------------------------------------------------------------
    if (mode === 'statics-ladder-beam') {
      if (ladSubMode === 'leaning-ladder') {
        const res = solveLeaningLadder(ladderMass, climberMass, climberFrac, ladderAngleDeg, ladderMu, 0);
        const thetaRad = (ladderAngleDeg * Math.PI) / 180;
        const wallX = W * 0.24;
        const floorY = H - 52;
        const ladLenPx = Math.min(W * 0.56, H - 105) * Math.min(1.12, zoom);
        const baseX = wallX + ladLenPx * Math.cos(thetaRad);
        const topY = floorY - ladLenPx * Math.sin(thetaRad);

        ctx.save();
        // Wall & floor
        ctx.strokeStyle = '#475569';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(wallX, 34);
        ctx.lineTo(wallX, floorY);
        ctx.lineTo(W - 24, floorY);
        ctx.stroke();

        // Ladder
        ctx.strokeStyle = res.isStable ? '#2563EB' : '#DC2626';
        ctx.lineWidth = 6;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(wallX, topY);
        ctx.lineTo(baseX, floorY);
        ctx.stroke();

        // Climber position
        const climbX = baseX + (wallX - baseX) * climberFrac;
        const climbY = floorY + (topY - floorY) * climberFrac;
        ctx.fillStyle = '#D97706';
        ctx.beginPath();
        ctx.arc(climbX, climbY, 7, 0, Math.PI * 2);
        ctx.fill();

        const midX = (wallX + baseX) / 2;
        const midY = (topY + floorY) / 2;

        // Force vectors
        const fScale = 58 / Math.max(res.normalFloor, 100);
        drawArrow(ctx, wallX, topY, wallX + Math.min(82, res.normalWall * fScale), topY, '#059669', 2.6);
        drawArrow(ctx, baseX, floorY, baseX, floorY - Math.min(84, res.normalFloor * fScale), '#059669', 2.6);
        drawArrow(ctx, baseX, floorY, baseX - Math.min(82, res.frictionFloorRequired * fScale), floorY, '#DC2626', 2.8);
        drawArrow(ctx, midX, midY, midX, midY + 40, '#475569', 2.1);
        drawArrow(ctx, climbX, climbY, climbX, climbY + 52, '#D97706', 2.4);

        if (showLabels) {
          ctx.font = '700 10px "IBM Plex Sans", sans-serif';
          ctx.fillStyle = '#059669';
          ctx.fillText(`N_w=${formatNum(res.normalWall, 0)}N`, wallX + 12, topY - 8);
          ctx.fillText(`N_f=${formatNum(res.normalFloor, 0)}N`, baseX + 8, floorY - 38);
          ctx.fillStyle = '#DC2626';
          ctx.fillText(`f_s=${formatNum(res.frictionFloorRequired, 0)}N`, baseX - 90, floorY + 16);
          ctx.fillStyle = '#B45309';
          ctx.fillText(`Climber (${climberMass}kg)`, climbX + 10, climbY - 6);
        }

        // Friction capacity gauge on top-right
        const gx = W - 188;
        const gy = 54;
        const gw = 166;
        ctx.fillStyle = '#F8FAFC';
        ctx.strokeStyle = '#E2E8F0';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.roundRect(gx - 8, gy - 20, gw + 16, 62, 8);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#334155';
        ctx.font = '700 10px "IBM Plex Mono", monospace';
        ctx.fillText(`f_s / f_max = ${formatNum(res.frictionFloorRequired / Math.max(1, res.maxFloorFriction) * 100, 0)}%`, gx, gy - 5);
        ctx.fillStyle = '#E2E8F0';
        ctx.fillRect(gx, gy + 4, gw, 12);
        const ratio = Math.min(1.2, res.frictionFloorRequired / Math.max(1, res.maxFloorFriction));
        ctx.fillStyle = res.isStable ? '#10B981' : '#DC2626';
        ctx.fillRect(gx, gy + 4, Math.min(gw, gw * ratio), 12);
        ctx.fillStyle = '#475569';
        ctx.font = '600 9.5px "IBM Plex Mono", monospace';
        ctx.fillText(`θ_min = ${formatNum(res.minSafeAngleDeg, 1)}°`, gx, gy + 32);
        ctx.restore();

        drawBadge(
          ctx,
          16,
          14,
          res.isStable
            ? `● STABLE (f_s ≤ μ_s N_f)`
            : `▲ SLIPPING! Need θ ≥ ${formatNum(res.minSafeAngleDeg, 1)}°`,
          res.isStable ? '#ECFDF5' : '#FEF2F2',
          res.isStable ? '#10B981' : '#EF4444',
          res.isStable ? '#065F46' : '#991B1B',
        );
      } else {
        // Loaded Simply Supported Beam + V(x) & M(x)
        const beam = solveSimplySupportedBeam(beamSpan, beamPointLoad, beamPointX, beamDistLoad);
        const x0 = 56;
        const x1 = W - 44;
        const bw = x1 - x0;
        const beamY = 98;
        const loadPx = x0 + (beamPointX / beamSpan) * bw;

        ctx.save();
        // Distributed load arrows if any
        if (beamDistLoad > 0) {
          ctx.fillStyle = 'rgba(217, 119, 6, 0.14)';
          ctx.fillRect(x0, beamY - 28, bw, 22);
          for (let i = 0; i <= 8; i++) {
            const lx = x0 + (i / 8) * bw;
            drawArrow(ctx, lx, beamY - 28, lx, beamY - 6, '#D97706', 1.6);
          }
        }

        // Beam bar
        ctx.fillStyle = '#E2E8F0';
        ctx.strokeStyle = '#334155';
        ctx.lineWidth = 2;
        ctx.fillRect(x0, beamY - 6, bw, 12);
        ctx.strokeRect(x0, beamY - 6, bw, 12);

        // Pin A & Roller B
        ctx.fillStyle = '#2563EB';
        ctx.beginPath();
        ctx.moveTo(x0, beamY + 6);
        ctx.lineTo(x0 - 8, beamY + 20);
        ctx.lineTo(x0 + 8, beamY + 20);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = '#DBEAFE';
        ctx.strokeStyle = '#2563EB';
        ctx.beginPath();
        ctx.arc(x1, beamY + 13, 7, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Point load arrow & Reactions
        drawArrow(ctx, loadPx, beamY - 56, loadPx, beamY - 7, '#DC2626', 2.8);
        drawArrow(ctx, x0, beamY + 54, x0, beamY + 22, '#059669', 2.6);
        drawArrow(ctx, x1, beamY + 54, x1, beamY + 22, '#059669', 2.6);

        if (showLabels) {
          ctx.font = '700 10px "IBM Plex Sans", sans-serif';
          ctx.fillStyle = '#DC2626';
          ctx.textAlign = 'center';
          ctx.fillText(`P=${formatNum(beamPointLoad, 0)}N`, loadPx, beamY - 60);
          ctx.fillStyle = '#059669';
          ctx.fillText(`R_A=${formatNum(beam.reactionA, 0)}N`, x0 + 18, beamY + 66);
          ctx.fillText(`R_B=${formatNum(beam.reactionB, 0)}N`, x1 - 18, beamY + 66);
        }

        // Shear V(x) mini-plot
        const vMidY = 236;
        const vAmp = 38;
        const vMax = Math.max(10, beam.maxShearN);
        ctx.strokeStyle = '#94A3B8';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(x0, vMidY);
        ctx.lineTo(x1, vMidY);
        ctx.stroke();

        ctx.strokeStyle = '#2563EB';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        const steps = 80;
        for (let i = 0; i <= steps; i++) {
          const xf = (i / steps) * beamSpan;
          const sx = x0 + (i / steps) * bw;
          const sy = vMidY - (beam.shearAt(xf) / vMax) * vAmp;
          if (i === 0) ctx.moveTo(sx, sy);
          else ctx.lineTo(sx, sy);
        }
        ctx.stroke();
        ctx.fillStyle = '#1E40AF';
        ctx.font = '700 10px "IBM Plex Mono", monospace';
        ctx.textAlign = 'left';
        ctx.fillText('Shear V(x)', x0, vMidY - 42);

        // Bending Moment M(x) mini-plot
        const mBaseY = H - 30;
        const mAmp = 54;
        const mMax = Math.max(10, beam.maxMomentNm);
        ctx.strokeStyle = '#94A3B8';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(x0, mBaseY);
        ctx.lineTo(x1, mBaseY);
        ctx.stroke();

        ctx.fillStyle = 'rgba(5, 150, 105, 0.14)';
        ctx.strokeStyle = '#059669';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(x0, mBaseY);
        for (let i = 0; i <= steps; i++) {
          const xf = (i / steps) * beamSpan;
          const sx = x0 + (i / steps) * bw;
          const sy = mBaseY - (beam.momentAt(xf) / mMax) * mAmp;
          ctx.lineTo(sx, sy);
        }
        ctx.lineTo(x1, mBaseY);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#047857';
        ctx.fillText(`Moment M(x) · Peak = ${formatNum(beam.maxMomentNm, 0)} N·m`, x0, mBaseY - 58);
        ctx.restore();

        drawBadge(
          ctx,
          16,
          14,
          `● ΣFy=0  R_A+R_B=${formatNum(beam.totalLoad, 0)} N`,
          '#ECFDF5',
          '#10B981',
          '#065F46',
        );
      }
      return;
    }

    // --------------------------------------------------------------
    // MODE 4: PLANAR TRUSS & BLOCK STABILITY
    // --------------------------------------------------------------
    if (trussSubMode === 'method-of-joints') {
      const tr = solveSymmetricTriangularTruss(
        trussSpan,
        trussHeight,
        trussBottomLoad,
        trussApexLoad,
        trussWindLoad,
      );
      const padX = 72;
      const scale = Math.min((W - padX * 2) / trussSpan, (H - 160) / trussHeight) * Math.min(1.1, zoom);
      const baseY = H - 72;
      const ax = (W - trussSpan * scale) / 2;
      const cx = ax + trussSpan * scale;
      const dx = (ax + cx) / 2;
      const bx = dx;
      const by = baseY - trussHeight * scale;

      const drawMember = (x1: number, y1: number, x2: number, y2: number, force: number, labelOffset: [number, number]) => {
        const isZero = Math.abs(force) < 1e-4;
        const isTension = force > 0;
        const color = isZero ? '#94A3B8' : isTension ? '#2563EB' : '#DC2626';
        ctx.save();
        ctx.strokeStyle = color;
        ctx.lineWidth = isZero ? 2.6 : 4.6;
        if (isZero) ctx.setLineDash([6, 4]);
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
        ctx.setLineDash([]);

        if (showLabels) {
          const mx = (x1 + x2) / 2 + labelOffset[0];
          const my = (y1 + y2) / 2 + labelOffset[1];
          const tag = isZero ? '0 (Zero)' : `${formatNum(Math.abs(force), 0)}N ${isTension ? '(T)' : '(C)'}`;
          ctx.font = '700 10px "IBM Plex Mono", monospace';
          ctx.fillStyle = color;
          ctx.textAlign = 'center';
          ctx.fillText(tag, mx, my);
        }
        ctx.restore();
      };

      drawMember(ax, baseY, dx, baseY, tr.fAD, [0, 16]);
      drawMember(dx, baseY, cx, baseY, tr.fDC, [0, 16]);
      drawMember(ax, baseY, bx, by, tr.fAB, [-34, -8]);
      drawMember(cx, baseY, bx, by, tr.fBC, [34, -8]);
      drawMember(dx, baseY, bx, by, tr.fBD, [38, 4]);

      // Joints
      for (const [jx, jy, name] of [
        [ax, baseY, 'A'],
        [bx, by, 'B'],
        [cx, baseY, 'C'],
        [dx, baseY, 'D'],
      ] as const) {
        ctx.fillStyle = '#0F172A';
        ctx.beginPath();
        ctx.arc(jx, jy, 5.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#334155';
        ctx.font = '700 10.5px "IBM Plex Sans", sans-serif';
        ctx.fillText(name, jx + (name === 'A' ? -14 : name === 'C' ? 10 : -14), jy - 8);
      }

      // External loads & reactions
      if (trussApexLoad > 0) drawArrow(ctx, bx, by - 46, bx, by - 7, '#0F172A', 2.6);
      if (trussWindLoad !== 0) {
        const dir = trussWindLoad > 0 ? 1 : -1;
        drawArrow(ctx, bx - dir * 48, by, bx - dir * 8, by, '#D97706', 2.5);
      }
      if (trussBottomLoad > 0) drawArrow(ctx, dx, baseY + 6, dx, baseY + 46, '#0F172A', 2.5);
      drawArrow(ctx, ax, baseY + 44, ax, baseY + 8, '#059669', 2.5);
      drawArrow(ctx, cx, baseY + 44, cx, baseY + 8, '#059669', 2.5);

      drawBadge(
        ctx,
        16,
        14,
        `● m+r=8=2j  Zero-force: ${tr.zeroForceMembers.length > 0 ? tr.zeroForceMembers.join(', ') : 'None'}`,
        '#EFF6FF',
        '#3B82F6',
        '#1E40AF',
      );
    } else {
      // Block Tipping vs Sliding & Stability Energy Curve
      const st = analyzeBlockStability(blockW, blockH, blockSlopeDeg, blockMu);
      const rad = (blockSlopeDeg * Math.PI) / 180;
      const rampX = 36;
      const rampBaseY = H - 56;
      const rampSpan = W * 0.48;
      const rampH = Math.min(H - 130, rampSpan * Math.tan(rad));
      const effAngle = Math.atan2(rampH, rampSpan);

      ctx.save();
      ctx.fillStyle = '#F8FAFC';
      ctx.strokeStyle = '#64748B';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(rampX, rampBaseY);
      ctx.lineTo(rampX + rampSpan, rampBaseY);
      ctx.lineTo(rampX, rampBaseY - rampH);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Block rotated on ramp
      const midDist = Math.hypot(rampSpan, rampH) * 0.46;
      const contactX = rampX + midDist * Math.cos(effAngle);
      const contactY = rampBaseY - rampH + midDist * Math.sin(effAngle);
      const bScale = 44;
      const bwPx = blockW * bScale;
      const bhPx = blockH * bScale;

      ctx.save();
      ctx.translate(contactX, contactY);
      ctx.rotate(effAngle);
      ctx.fillStyle = st.behavior === 'stationary' ? '#DBEAFE' : '#FEE2E2';
      ctx.strokeStyle = st.behavior === 'stationary' ? '#2563EB' : '#DC2626';
      ctx.lineWidth = 2.2;
      ctx.fillRect(-bwPx / 2, -bhPx, bwPx, bhPx);
      ctx.strokeRect(-bwPx / 2, -bhPx, bwPx, bhPx);
      ctx.restore();

      // CM position in screen coords
      const cmWorldX = contactX + (bhPx / 2) * Math.sin(effAngle);
      const cmWorldY = contactY - (bhPx / 2) * Math.cos(effAngle);
      ctx.fillStyle = '#DC2626';
      ctx.beginPath();
      ctx.arc(cmWorldX, cmWorldY, 4.5, 0, Math.PI * 2);
      ctx.fill();

      // Vertical plumb line from CM down to ramp surface
      drawArrow(ctx, cmWorldX, cmWorldY, cmWorldX, cmWorldY + 68, '#DC2626', 2.2, true);
      if (showLabels) {
        ctx.fillStyle = '#991B1B';
        ctx.font = '700 10px "IBM Plex Sans", sans-serif';
        ctx.fillText('CM plumb', cmWorldX + 6, cmWorldY + 18);
      }

      // Right side: U(phi) stability curve
      const px0 = W * 0.59;
      const px1 = W - 26;
      const pyBot = H - 72;
      const pw = px1 - px0;
      ctx.strokeStyle = '#94A3B8';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(px0, pyBot);
      ctx.lineTo(px1, pyBot);
      ctx.moveTo(px0, 58);
      ctx.lineTo(px0, pyBot);
      ctx.stroke();

      // Draw stability potential well U(q) = cos(phi) peak vs valley around tipping
      ctx.strokeStyle = '#2563EB';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      for (let i = 0; i <= 60; i++) {
        const u = (i / 60) * 2 - 1; // -1 to +1
        const sx = px0 + (i / 60) * pw;
        // Stable valley when theta < theta_tip, inverted peak when theta > theta_tip
        const curveY = st.willTip
          ? pyBot - 86 + u * u * 54
          : pyBot - 32 - u * u * 54;
        if (i === 0) ctx.moveTo(sx, curveY);
        else ctx.lineTo(sx, curveY);
      }
      ctx.stroke();

      const dotY = st.willTip ? pyBot - 86 : pyBot - 32;
      ctx.fillStyle = st.willTip ? '#DC2626' : '#059669';
      ctx.beginPath();
      ctx.arc((px0 + px1) / 2, dotY, 5.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#0F172A';
      ctx.font = '700 10.5px "IBM Plex Sans", sans-serif';
      ctx.fillText('Potential Energy U(θ)', px0 + 8, 66);
      ctx.fillStyle = st.willTip ? '#DC2626' : '#059669';
      ctx.font = '700 10px "IBM Plex Mono", monospace';
      ctx.fillText(st.willTip ? 'd²U/dθ² < 0 (Unstable)' : 'd²U/dθ² > 0 (Stable)', px0 + 8, pyBot + 18);
      ctx.restore();

      const badgeLabel =
        st.behavior === 'stationary'
          ? `● STATIONARY (θ_slide=${formatNum(st.criticalSlideAngleDeg, 1)}°, θ_tip=${formatNum(st.criticalTipAngleDeg, 1)}°)`
          : st.behavior === 'tips-first'
            ? `▲ TIPS FIRST (θ_tip=${formatNum(st.criticalTipAngleDeg, 1)}° < θ_slide=${formatNum(st.criticalSlideAngleDeg, 1)}°)`
            : `▲ SLIDES FIRST (θ_slide=${formatNum(st.criticalSlideAngleDeg, 1)}° < θ_tip=${formatNum(st.criticalTipAngleDeg, 1)}°)`;
      drawBadge(
        ctx,
        16,
        14,
        badgeLabel,
        st.behavior === 'stationary' ? '#ECFDF5' : '#FEF2F2',
        st.behavior === 'stationary' ? '#10B981' : '#EF4444',
        st.behavior === 'stationary' ? '#065F46' : '#991B1B',
      );
    }
  }, [
    mode,
    concSubMode,
    cableMass,
    alphaDeg,
    betaDeg,
    coupleForce,
    coupleSep,
    coupleAngleDeg,
    pivotX,
    pivotY,
    secondForceScale,
    centSubMode,
    plateW,
    plateH,
    holeR,
    holeCx,
    holeCy,
    mastHeight,
    gravityGrad,
    ladSubMode,
    ladderMass,
    climberMass,
    climberFrac,
    ladderAngleDeg,
    ladderMu,
    beamSpan,
    beamPointLoad,
    beamPointX,
    beamDistLoad,
    trussSubMode,
    trussSpan,
    trussHeight,
    trussApexLoad,
    trussBottomLoad,
    trussWindLoad,
    blockW,
    blockH,
    blockSlopeDeg,
    blockMu,
    showGrid,
    showAxisLabels,
    showLabels,
    showComponents,
    zoom,
    size.w,
    size.h,
  ]);

  return (
    <div className="w-full h-[380px] sm:h-[430px] relative select-none">
      <canvas
        ref={canvasRef}
        data-testid="statics-canvas"
        aria-label={ariaLabel}
        className="w-full h-full block rounded-lg"
      />
    </div>
  );
}
