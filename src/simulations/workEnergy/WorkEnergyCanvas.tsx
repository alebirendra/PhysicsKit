import { useEffect, useRef, useState } from 'react';
import {
  constantForceWork,
  effectivePotentialKepler,
  lineIntegralPathComparison,
  mechanicalEnergyRamp,
  potentialWellAnalysis,
  powerAndEfficiency,
  variableSpringWork,
  workEnergyTheoremStep,
} from '../../services/physics/workEnergyMath';
import { formatNum } from '../../services/physics/vectorMath';

export type WorkEnergyCanvasMode =
  | 'energy-work-theorem'
  | 'energy-potential-wells'
  | 'energy-conservation-dissipation'
  | 'energy-power-effective';

interface WorkEnergyCanvasProps {
  mode: WorkEnergyCanvasMode;
  tNow: number;
  // Mode 1: Work & Kinetic Energy
  workSubMode: 'constant' | 'integral';
  constMassKg: number;
  constVInitMs: number;
  constForceN: number;
  constAngleDeg: number;
  constDispM: number;
  springK: number;
  pathXEndM: number;
  pathYEndM: number;
  pathFrictionN: number;
  // Mode 2: Potential Energy Wells
  wellA: number;
  wellB: number;
  wellEnergyJ: number;
  wellProbeX: number;
  // Mode 3: Conservation & Dissipation Ramp
  rampMassKg: number;
  rampHeightM: number;
  rampAngleDeg: number;
  rampMuK: number;
  rampSpringK: number;
  // Mode 4: Power & Effective Potential
  powerSubMode: 'power' | 'effective';
  powForceN: number;
  powVelMs: number;
  powAngleDeg: number;
  powEff: number;
  effMassKg: number;
  effKG: number;
  effAngMomL: number;
  effEnergyJ: number;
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
  lineWidth = 2.5,
  dashed = false,
) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy);
  if (len < 3) return;
  const headLen = Math.min(10, Math.max(6, len * 0.24));
  const angle = Math.atan2(dy, dx);

  ctx.save();
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = lineWidth;
  ctx.lineCap = 'round';
  if (dashed) ctx.setLineDash([5, 4]);

  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2 - headLen * 0.65 * Math.cos(angle), y2 - headLen * 0.65 * Math.sin(angle));
  ctx.stroke();

  ctx.setLineDash([]);
  ctx.beginPath();
  ctx.moveTo(x2, y2);
  ctx.lineTo(x2 - headLen * Math.cos(angle - Math.PI / 7), y2 - headLen * Math.sin(angle - Math.PI / 7));
  ctx.lineTo(x2 - headLen * Math.cos(angle + Math.PI / 7), y2 - headLen * Math.sin(angle + Math.PI / 7));
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawTag(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  color: string,
  align: CanvasTextAlign = 'center',
) {
  ctx.save();
  ctx.font = '600 11px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  const w = ctx.measureText(text).width + 10;
  const bx = align === 'center' ? x - w / 2 : align === 'left' ? x - 4 : x - w + 4;
  ctx.fillStyle = 'rgba(255,255,255,0.92)';
  ctx.fillRect(bx, y - 9, w, 18);
  ctx.fillStyle = color;
  ctx.fillText(text, x, y);
  ctx.restore();
}

function drawGrid(ctx: CanvasRenderingContext2D, w: number, h: number, zoom: number) {
  const step = 36 * Math.max(0.75, Math.min(1.4, zoom));
  ctx.save();
  ctx.strokeStyle = '#F1F5F9';
  ctx.lineWidth = 1;
  for (let x = (w / 2) % step; x < w; x += step) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
    ctx.stroke();
  }
  for (let y = (h / 2) % step; y < h; y += step) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }
  ctx.restore();
}

function drawBar(
  ctx: CanvasRenderingContext2D,
  x: number,
  baseY: number,
  barW: number,
  maxH: number,
  val: number,
  maxVal: number,
  color: string,
  label: string,
  valText: string,
) {
  const frac = maxVal > 0 ? Math.min(1, Math.max(0, val / maxVal)) : 0;
  const barH = Math.max(2, frac * maxH);
  ctx.save();
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.roundRect(x, baseY - barH, barW, barH, [4, 4, 0, 0]);
  ctx.fill();
  ctx.fillStyle = '#334155';
  ctx.font = '600 10px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(label, x + barW / 2, baseY + 14);
  ctx.fillStyle = color;
  ctx.font = '700 10px "JetBrains Mono", monospace';
  ctx.fillText(valText, x + barW / 2, baseY - barH - 7);
  ctx.restore();
}

export function WorkEnergyCanvas(props: WorkEnergyCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [size, setSize] = useState({ width: 680, height: 420 });

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = Math.max(320, Math.floor(entry.contentRect.width));
        const h = Math.max(360, Math.min(470, Math.floor(w * 0.64)));
        setSize({ width: w, height: h });
      }
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = window.devicePixelRatio || 1;
    canvas.width = size.width * dpr;
    canvas.height = size.height * dpr;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const w = size.width;
    const h = size.height;
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, w, h);

    if (props.showGrid) {
      drawGrid(ctx, w, h, props.zoom);
    }

    if (props.mode === 'energy-work-theorem') {
      if (props.workSubMode === 'constant') {
        const cRes = constantForceWork(props.constForceN, props.constDispM, props.constAngleDeg);
        const wet = workEnergyTheoremStep(props.constMassKg, props.constVInitMs, cRes.workJ);
        const frac = Math.min(1, Math.max(0, props.tNow / 3.0));
        const curDisp = props.constDispM * frac;
        const curWork = cRes.workJ * frac;
        const curWet = workEnergyTheoremStep(props.constMassKg, props.constVInitMs, curWork);

        const trackY = h * 0.54;
        const trackX0 = 54;
        const trackX1 = w - 210;
        const spanPx = Math.max(140, trackX1 - trackX0);

        ctx.save();
        ctx.strokeStyle = '#64748B';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(trackX0 - 16, trackY);
        ctx.lineTo(trackX1 + 24, trackY);
        ctx.stroke();

        const blockW = 46;
        const blockH = 34;
        const bx = trackX0 + (spanPx - blockW) * frac;
        const by = trackY - blockH;

        // Initial ghost outline & displacement arrow
        ctx.strokeStyle = '#CBD5E1';
        ctx.setLineDash([4, 3]);
        ctx.strokeRect(trackX0, by, blockW, blockH);
        ctx.setLineDash([]);
        if (frac > 0.04) {
          drawArrow(ctx, trackX0 + blockW / 2, trackY + 24, bx + blockW / 2, trackY + 24, '#059669', 2.4);
          if (props.showLabels) {
            drawTag(ctx, `d = ${formatNum(curDisp, 1)} m`, (trackX0 + bx + blockW) / 2, trackY + 42, '#059669');
          }
        }

        // Moving block
        ctx.fillStyle = '#DBEAFE';
        ctx.strokeStyle = '#2563EB';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(bx, by, blockW, blockH, 5);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#1E40AF';
        ctx.font = '700 11px "Plus Jakarta Sans", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(`${formatNum(props.constMassKg, 0)} kg`, bx + blockW / 2, by + 20);

        // Force vector
        const rad = (props.constAngleDeg * Math.PI) / 180;
        const fLen = 40 + (props.constForceN / 80) * 48;
        const fx0 = bx + blockW / 2;
        const fy0 = by + blockH / 2;
        const fx1 = fx0 + fLen * Math.cos(rad);
        const fy1 = fy0 - fLen * Math.sin(rad);

        if (props.showComponents) {
          drawArrow(ctx, fx0, fy0, fx1, fy0, '#D97706', 2, true);
          drawArrow(ctx, fx0, fy0, fx0, fy1, '#64748B', 1.6, true);
          if (props.showLabels) {
            drawTag(ctx, `F cos θ = ${formatNum(cRes.parallelForceN, 1)} N`, fx0 + (fx1 - fx0) * 0.6, fy0 + 18, '#B45309');
          }
        }
        drawArrow(ctx, fx0, fy0, fx1, fy1, '#DC2626', 2.8);
        if (props.showLabels) {
          const fAlign: CanvasTextAlign = props.constAngleDeg < 70 && fx1 + 85 < w - 185 ? 'left' : 'center';
          const fTagX = fAlign === 'left' ? fx1 + 8 : fx1;
          const fTagY = fAlign === 'left' ? fy1 : fy1 - 14;
          drawTag(ctx, `F = ${formatNum(props.constForceN, 0)} N`, fTagX, fTagY, '#DC2626', fAlign);
          drawTag(ctx, `v = ${formatNum(curWet.vFinalMs, 2)} m/s`, bx + blockW / 2, by - 16, '#1D4ED8');
        }

        // Right-side Energy Bar Chart panel
        const barPanelX = w - 175;
        ctx.fillStyle = '#F8FAFC';
        ctx.strokeStyle = '#E2E8F0';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.roundRect(barPanelX, 42, 155, h - 68, 10);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#0F172A';
        ctx.font = '700 11px "Plus Jakarta Sans", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('Work–Energy Audit', barPanelX + 77, 62);

        const maxE = Math.max(40, wet.kInitialJ, wet.kFinalJ, Math.abs(cRes.workJ), curWet.kFinalJ) * 1.15;
        const baseBarY = h - 50;
        const maxBarH = h - 140;
        drawBar(ctx, barPanelX + 18, baseBarY, 30, maxBarH, curWet.kInitialJ, maxE, '#2563EB', 'K₁', `${formatNum(curWet.kInitialJ, 0)} J`);
        drawBar(
          ctx,
          barPanelX + 63,
          baseBarY,
          30,
          maxBarH,
          Math.abs(curWork),
          maxE,
          curWork >= 0 ? '#059669' : '#DC2626',
          curWork >= 0 ? '+W' : '−|W|',
          `${curWork >= 0 ? '+' : ''}${formatNum(curWork, 0)} J`,
        );
        drawBar(ctx, barPanelX + 108, baseBarY, 30, maxBarH, curWet.kFinalJ, maxE, '#7C3AED', 'K₂', `${formatNum(curWet.kFinalJ, 0)} J`);

        if (props.showAxisLabels) {
          drawTag(ctx, 'Constant Force Dot Product & Work–Energy Theorem (7.1–7.6)', w * 0.36, 24, '#0F172A');
        }
        ctx.restore();
      } else {
        // Variable Force Area + Line Integral Path Comparison
        const splitX = w * 0.49;
        const frac = Math.min(1, Math.max(0.05, props.tNow / 3.0));
        const xMax = 1.2;
        const xCur = xMax * frac;
        const springRes = variableSpringWork(props.springK, 0, xCur);
        const pathRes = lineIntegralPathComparison(
          props.pathXEndM,
          props.pathYEndM,
          props.springK,
          19.6,
          props.pathFrictionN,
        );

        // Left: Variable F(x) = kx area
        const gx0 = 56;
        const gx1 = splitX - 24;
        const gyBase = h - 62;
        const gyTop = 58;

        ctx.save();
        ctx.strokeStyle = '#64748B';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(gx0, gyBase);
        ctx.lineTo(gx1, gyBase);
        ctx.moveTo(gx0, gyTop);
        ctx.lineTo(gx0, gyBase);
        ctx.stroke();

        const xEndPx = gx0 + (gx1 - gx0 - 16) * frac;
        const maxF = Math.max(20, props.springK * xMax);
        const curF = props.springK * xCur;
        const fEndPx = gyBase - (curF / maxF) * (gyBase - gyTop - 20);
        const fMaxPx = gyBase - (gyBase - gyTop - 20);

        // Shaded triangle area
        ctx.fillStyle = 'rgba(37, 99, 235, 0.2)';
        ctx.beginPath();
        ctx.moveTo(gx0, gyBase);
        ctx.lineTo(xEndPx, fEndPx);
        ctx.lineTo(xEndPx, gyBase);
        ctx.closePath();
        ctx.fill();

        // Full reference line
        ctx.strokeStyle = '#2563EB';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(gx0, gyBase);
        ctx.lineTo(gx1 - 16, fMaxPx);
        ctx.stroke();

        ctx.fillStyle = '#1D4ED8';
        ctx.beginPath();
        ctx.arc(xEndPx, fEndPx, 4.5, 0, Math.PI * 2);
        ctx.fill();

        if (props.showLabels) {
          drawTag(
            ctx,
            `Wext = ${formatNum(springRes.workByExternalJ, 1)} J`,
            Math.max(gx0 + 54, (gx0 + xEndPx) / 2 + 12),
            gyBase - 24,
            '#1E40AF',
          );
          drawTag(ctx, `x = ${formatNum(xCur, 2)} m`, Math.max(gx0 + 34, xEndPx), gyBase + 16, '#334155');
        }
        if (props.showAxisLabels) {
          drawTag(ctx, 'Variable Force Area: ∫ kx dx (7.3)', splitX * 0.5, 24, '#0F172A');
          ctx.fillStyle = '#475569';
          ctx.font = '600 10px "Plus Jakarta Sans", sans-serif';
          ctx.fillText('F(x)', gx0 - 18, gyTop + 6);
        }

        // Divider
        ctx.strokeStyle = '#E2E8F0';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(splitX, 20);
        ctx.lineTo(splitX, h - 20);
        ctx.stroke();

        // Right: Line integral path A vs Path B
        const ox = splitX + 46;
        const oy = h - 66;
        const scalePx = Math.min((w - ox - 38) / Math.max(2, props.pathXEndM), (oy - 72) / Math.max(2, props.pathYEndM));
        const pxEnd = ox + props.pathXEndM * scalePx;
        const pyEnd = oy - props.pathYEndM * scalePx;

        ctx.strokeStyle = '#94A3B8';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(ox - 12, oy);
        ctx.lineTo(w - 22, oy);
        ctx.moveTo(ox, oy + 12);
        ctx.lineTo(ox, 48);
        ctx.stroke();

        // Path A straight
        drawArrow(ctx, ox, oy, pxEnd, pyEnd, '#2563EB', 2.6);
        // Path B stepped Manhattan
        ctx.strokeStyle = '#D97706';
        ctx.lineWidth = 2.4;
        ctx.setLineDash([5, 4]);
        ctx.beginPath();
        ctx.moveTo(ox, oy);
        ctx.lineTo(pxEnd, oy);
        ctx.lineTo(pxEnd, pyEnd);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.fillStyle = '#0F172A';
        ctx.beginPath();
        ctx.arc(ox, oy, 4.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#059669';
        ctx.beginPath();
        ctx.arc(pxEnd, pyEnd, 5, 0, Math.PI * 2);
        ctx.fill();

        if (props.showLabels) {
          drawTag(ctx, 'Path A (Direct)', (ox + pxEnd) / 2 - 22, (oy + pyEnd) / 2 - 14, '#2563EB');
          drawTag(ctx, 'Path B (2-Leg)', pxEnd - 44, oy + 16, '#B45309');
          drawTag(
            ctx,
            `Wc = ${formatNum(pathRes.conservativeWorkPathAJ, 1)} J (Both!)`,
            splitX + (w - splitX) * 0.5,
            h - 32,
            '#059669',
          );
        }
        if (props.showAxisLabels) {
          drawTag(ctx, 'Line Integral: Path A vs B (7.4 & 7.7)', splitX + (w - splitX) * 0.5, 24, '#0F172A');
        }
        ctx.restore();
      }
    } else if (props.mode === 'energy-potential-wells') {
      // Double-well U(x) = a x^4 - b x^2
      const padL = 56;
      const padR = 32;
      const padT = 46;
      const padB = 46;
      const xRange = 3.2;
      const yMinPlot = Math.min(-12, -(props.wellB * props.wellB) / (4 * props.wellA) - 3);
      const yMaxPlot = 14;

      const toPxX = (x: number) => padL + ((x + xRange) / (2 * xRange)) * (w - padL - padR);
      const toPxY = (u: number) => padT + ((yMaxPlot - u) / (yMaxPlot - yMinPlot)) * (h - padT - padB);

      const zeroY = toPxY(0);
      const centerX = toPxX(0);
      const energyY = toPxY(props.wellEnergyJ);

      const pt = potentialWellAnalysis(props.wellA, props.wellB, props.wellProbeX, props.wellEnergyJ);

      ctx.save();
      // Shade forbidden regions (U(x) > E)
      ctx.fillStyle = 'rgba(239, 68, 68, 0.13)';
      const stepN = 120;
      for (let i = 0; i < stepN; i++) {
        const x1 = -xRange + (2 * xRange * i) / stepN;
        const x2 = -xRange + (2 * xRange * (i + 1)) / stepN;
        const xm = 0.5 * (x1 + x2);
        const um = props.wellA * xm ** 4 - props.wellB * xm ** 2;
        if (um > props.wellEnergyJ) {
          const px1 = toPxX(x1);
          const px2 = toPxX(x2);
          ctx.fillRect(px1, padT, px2 - px1 + 0.5, h - padT - padB);
        }
      }

      // Axes
      ctx.strokeStyle = '#94A3B8';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(padL, zeroY);
      ctx.lineTo(w - padR, zeroY);
      ctx.moveTo(centerX, padT);
      ctx.lineTo(centerX, h - padB);
      ctx.stroke();

      // Potential curve
      ctx.strokeStyle = '#2563EB';
      ctx.lineWidth = 2.8;
      ctx.beginPath();
      let started = false;
      for (let i = 0; i <= 180; i++) {
        const xVal = -xRange + (2 * xRange * i) / 180;
        const uVal = props.wellA * xVal ** 4 - props.wellB * xVal ** 2;
        if (uVal <= yMaxPlot + 4 && uVal >= yMinPlot - 4) {
          const px = toPxX(xVal);
          const py = toPxY(uVal);
          if (!started) {
            ctx.moveTo(px, py);
            started = true;
          } else {
            ctx.lineTo(px, py);
          }
        }
      }
      ctx.stroke();

      // Total energy horizontal line E
      ctx.strokeStyle = '#059669';
      ctx.lineWidth = 2.2;
      ctx.setLineDash([6, 4]);
      ctx.beginPath();
      ctx.moveTo(padL, energyY);
      ctx.lineTo(w - padR, energyY);
      ctx.stroke();
      ctx.setLineDash([]);

      // Equilibrium markers
      const eqPositions = [-pt.xEqPosM, 0, pt.xEqPosM];
      eqPositions.forEach((eqX, idx) => {
        const eqU = props.wellA * eqX ** 4 - props.wellB * eqX ** 2;
        const ex = toPxX(eqX);
        const ey = toPxY(eqU);
        ctx.fillStyle = idx === 1 ? '#DC2626' : '#059669';
        ctx.beginPath();
        ctx.arc(ex, ey, 5.5, 0, Math.PI * 2);
        ctx.fill();
      });

      // Probe particle at wellProbeX
      const probePx = toPxX(props.wellProbeX);
      const probePy = toPxY(Math.max(yMinPlot, Math.min(yMaxPlot, pt.uJ)));
      if (pt.allowed) {
        // Vertical kinetic energy gap from U(x) up to E
        drawArrow(ctx, probePx, probePy, probePx, energyY, '#D97706', 2.4);
      }
      // Force vector F = -dU/dx
      if (Math.abs(pt.forceN) > 0.1) {
        const fDir = Math.sign(pt.forceN);
        const fLenPx = Math.min(62, Math.max(18, Math.abs(pt.forceN) * 4));
        drawArrow(ctx, probePx, probePy, probePx + fDir * fLenPx, probePy, '#DC2626', 2.8);
      }

      ctx.fillStyle = pt.allowed ? '#0F172A' : '#DC2626';
      ctx.beginPath();
      ctx.arc(probePx, probePy, 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 2;
      ctx.stroke();

      if (props.showLabels) {
        drawTag(ctx, `E = ${formatNum(props.wellEnergyJ, 1)} J`, w - padR - 6, energyY - 14, '#059669', 'right');
        drawTag(ctx, 'Unstable Peak', centerX, toPxY(0) - 18, '#DC2626');
        drawTag(ctx, 'Stable Min', toPxX(pt.xEqPosM), toPxY(pt.minWellEnergyJ) + 20, '#059669');
        const kAlign: CanvasTextAlign = props.wellProbeX >= 0 ? 'left' : 'right';
        const kTagX = props.wellProbeX >= 0 ? probePx + 12 : probePx - 12;
        let kTagY = pt.allowed ? (probePy + energyY) / 2 : probePy - 20;
        if (Math.abs(props.wellProbeX) < 0.55 && Math.abs(kTagY - (toPxY(0) - 18)) < 22) {
          kTagY = toPxY(0) + 22;
        }
        drawTag(
          ctx,
          pt.allowed ? `K = ${formatNum(pt.kineticJ, 2)} J` : 'Forbidden (E < U)',
          kTagX,
          Math.max(padT + 14, Math.min(h - padB - 12, kTagY)),
          pt.allowed ? '#B45309' : '#DC2626',
          kAlign,
        );
      }
      if (props.showAxisLabels) {
        drawTag(ctx, 'Double-Well Potential Energy U(x) = a x⁴ − b x² (7.11–7.12)', w * 0.5, 22, '#0F172A');
      }
      ctx.restore();
    } else if (props.mode === 'energy-conservation-dissipation') {
      // Ramp -> Rough floor -> Bumper spring + live Energy Bars
      const res = mechanicalEnergyRamp(
        props.rampMassKg,
        props.rampHeightM,
        0,
        props.rampAngleDeg,
        props.rampMuK,
        props.rampSpringK,
      );

      const thetaRad = (props.rampAngleDeg * Math.PI) / 180;
      const rampBaseX = 48;
      const floorY = h - 68;
      const maxH = 185;
      const hPx = Math.min(maxH, Math.max(48, (props.rampHeightM / 8) * maxH));
      const rampRunPx = Math.min(185, hPx / Math.tan(thetaRad));
      const rampTopY = floorY - hPx;
      const rampFootX = rampBaseX + rampRunPx;
      const springWallX = w - 210;
      const springRestX = springWallX - 58;

      // Animate progress frac across 3.0 s: [0..1.7] down ramp, [1.7..2.4] compress spring, [2.4..3.0] rebound slightly
      const p = Math.min(1, Math.max(0, props.tNow / 3.0));
      let blockX = rampBaseX + 12;
      let blockY = rampTopY;
      let curUg = res.uGravInitialJ;
      let curUs = 0;
      let curEth = 0;
      let curK = 0;

      if (p <= 0.55) {
        const s = p / 0.55;
        const sDist = s * s; // accelerating down ramp
        blockX = rampBaseX + (rampFootX - rampBaseX) * sDist;
        blockY = rampTopY + (floorY - rampTopY) * sDist;
        curUg = res.uGravInitialJ * (1 - sDist);
        curEth = res.thermalLossJ * sDist;
        curK = Math.max(0, res.totalMechanicalInitialJ - curUg - curEth);
      } else if (p <= 0.78) {
        const s = (p - 0.55) / 0.23;
        blockX = rampFootX + (springRestX - rampFootX) * s;
        blockY = floorY;
        curUg = 0;
        curEth = res.thermalLossJ;
        curK = Math.max(0, res.totalMechanicalAfterRampJ);
      } else {
        const s = (p - 0.78) / 0.22;
        const compFrac = Math.sin(s * Math.PI * 0.5);
        const compPx = Math.min(34, res.maxSpringCompressionM * 26) * compFrac;
        blockX = springRestX + compPx;
        blockY = floorY;
        curUg = 0;
        curEth = res.thermalLossJ;
        curUs = res.totalMechanicalAfterRampJ * compFrac * compFrac;
        curK = Math.max(0, res.totalMechanicalAfterRampJ - curUs);
      }

      ctx.save();
      // Draw Ramp & Floor
      ctx.fillStyle = '#F1F5F9';
      ctx.strokeStyle = '#64748B';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(rampBaseX, rampTopY);
      ctx.lineTo(rampFootX, floorY);
      ctx.lineTo(rampBaseX, floorY);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(rampFootX, floorY);
      ctx.lineTo(springWallX, floorY);
      ctx.stroke();

      // Friction hatch marks on ramp if muK > 0
      if (props.rampMuK > 0) {
        ctx.strokeStyle = '#F59E0B';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(rampBaseX, rampTopY);
        ctx.lineTo(rampFootX, floorY);
        ctx.stroke();
      }

      // Bumper Spring & Wall
      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.moveTo(springWallX, floorY - 42);
      ctx.lineTo(springWallX, floorY + 8);
      ctx.stroke();

      const curSpringLeft = Math.max(springRestX, blockX + 16);
      const coils = 6;
      ctx.strokeStyle = '#059669';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(springWallX, floorY - 14);
      for (let i = 1; i <= coils; i++) {
        const sx = springWallX - ((springWallX - curSpringLeft) * i) / (coils + 1);
        const sy = floorY - 14 + (i % 2 === 0 ? -9 : 9);
        ctx.lineTo(sx, sy);
      }
      ctx.lineTo(curSpringLeft, floorY - 14);
      ctx.stroke();

      // Block
      ctx.fillStyle = '#DBEAFE';
      ctx.strokeStyle = '#2563EB';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(blockX, blockY - 14, 14, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      if (props.showLabels) {
        drawTag(ctx, `h = ${formatNum(props.rampHeightM, 1)} m`, rampBaseX + 26, rampTopY - 16, '#2563EB');
        if (props.rampMuK > 0) {
          drawTag(ctx, `μk = ${formatNum(props.rampMuK, 2)}`, (rampBaseX + rampFootX) / 2 - 22, (rampTopY + floorY) / 2 + 16, '#B45309');
        }
        drawTag(ctx, `k = ${formatNum(props.rampSpringK, 0)} N/m`, (springRestX + springWallX) / 2, floorY - 42, '#059669');
      }

      // Energy Accounting Bars on Right
      const barPanelX = w - 185;
      ctx.fillStyle = '#F8FAFC';
      ctx.strokeStyle = '#E2E8F0';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.roundRect(barPanelX, 42, 168, h - 68, 10);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#0F172A';
      ctx.font = '700 11px "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('Total Energy Conservation', barPanelX + 84, 62);

      const maxE = Math.max(10, res.totalMechanicalInitialJ) * 1.15;
      const baseBarY = h - 48;
      const maxBarH = h - 140;
      drawBar(ctx, barPanelX + 12, baseBarY, 28, maxBarH, curUg, maxE, '#2563EB', 'Ug', `${formatNum(curUg, 0)}`);
      drawBar(ctx, barPanelX + 49, baseBarY, 28, maxBarH, curK, maxE, '#059669', 'K', `${formatNum(curK, 0)}`);
      drawBar(ctx, barPanelX + 86, baseBarY, 28, maxBarH, curUs, maxE, '#7C3AED', 'Us', `${formatNum(curUs, 0)}`);
      drawBar(ctx, barPanelX + 123, baseBarY, 28, maxBarH, curEth, maxE, '#DC2626', 'Eth', `${formatNum(curEth, 0)}`);

      if (props.showAxisLabels) {
        drawTag(ctx, 'Conservation of Energy & Dissipative Losses (7.13–7.16)', w * 0.36, 22, '#0F172A');
      }
      ctx.restore();
    } else {
      // Mode 4: Power & Efficiency OR Effective Potential
      if (props.powerSubMode === 'power') {
        const pRes = powerAndEfficiency(props.powForceN, props.powVelMs, props.powAngleDeg, props.powEff);
        const inputW = pRes.instantPowerW + pRes.wasteHeatW;
        const frac = (props.tNow % 2.4) / 2.4;

        const roadY = h * 0.50;
        const x0 = 56;
        const x1 = w - 76;
        const cx = x0 + (x1 - x0 - 70) * frac;

        ctx.save();
        ctx.strokeStyle = '#64748B';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(x0 - 20, roadY);
        ctx.lineTo(x1 + 20, roadY);
        ctx.stroke();

        // Motorized cart
        ctx.fillStyle = '#DBEAFE';
        ctx.strokeStyle = '#2563EB';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(cx, roadY - 40, 66, 32, 6);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#334155';
        ctx.beginPath();
        ctx.arc(cx + 16, roadY - 5, 6, 0, Math.PI * 2);
        ctx.arc(cx + 50, roadY - 5, 6, 0, Math.PI * 2);
        ctx.fill();

        const rad = (props.powAngleDeg * Math.PI) / 180;
        const fLen = 40 + (props.powForceN / 200) * 52;
        drawArrow(ctx, cx + 66, roadY - 24, cx + 66 + fLen * Math.cos(rad), roadY - 24 - fLen * Math.sin(rad), '#DC2626', 2.8);
        drawArrow(ctx, cx + 33, roadY - 54, cx + 33 + 30 + props.powVelMs * 4, roadY - 54, '#059669', 2.5);

        if (props.showLabels) {
          drawTag(ctx, `F = ${formatNum(props.powForceN, 0)} N`, cx + 66 + fLen * Math.cos(rad), roadY - 38 - fLen * Math.sin(rad), '#DC2626');
          drawTag(ctx, `v = ${formatNum(props.powVelMs, 1)} m/s`, cx + 48, roadY - 72, '#059669');
        }

        // Power Flow Bar at bottom
        const barX = 60;
        const barY = h - 98;
        const barW = w - 120;
        const outFrac = inputW > 0 ? pRes.instantPowerW / inputW : props.powEff;
        const outW = barW * outFrac;

        ctx.fillStyle = '#059669';
        ctx.beginPath();
        ctx.roundRect(barX, barY, outW, 30, [6, 0, 0, 6]);
        ctx.fill();

        ctx.fillStyle = '#FCA5A5';
        ctx.beginPath();
        ctx.roundRect(barX + outW, barY, barW - outW, 30, [0, 6, 6, 0]);
        ctx.fill();

        ctx.fillStyle = '#FFFFFF';
        ctx.font = '700 11px "Plus Jakarta Sans", sans-serif';
        ctx.textAlign = 'center';
        if (outW > 95) {
          ctx.fillText(`Useful P = ${formatNum(pRes.instantPowerW, 0)} W`, barX + outW / 2, barY + 19);
        }
        if (barW - outW > 85) {
          ctx.fillStyle = '#991B1B';
          ctx.fillText(`Heat ${formatNum(pRes.wasteHeatW, 0)} W`, barX + outW + (barW - outW) / 2, barY + 19);
        }

        drawTag(
          ctx,
          `Total Input Power Pin = ${formatNum(inputW, 0)} W  (η = ${formatNum(pRes.efficiencyPct, 0)}%)`,
          w / 2,
          barY + 52,
          '#0F172A',
        );
        if (props.showAxisLabels) {
          drawTag(ctx, 'Instantaneous Power P = F · v & Efficiency η (7.15)', w / 2, 24, '#0F172A');
        }
        ctx.restore();
      } else {
        // Effective Potential & 2D Central Orbit dual panel
        const splitX = w * 0.56;
        const rEq = (props.effAngMomL * props.effAngMomL) / (props.effMassKg * props.effKG);
        const effRes = effectivePotentialKepler(props.effMassKg, props.effKG, props.effAngMomL, rEq, props.effEnergyJ);

        const padL = 48;
        const padR = splitX - 18;
        const padT = 46;
        const padB = h - 42;
        const rMaxPlot = Math.max(8, rEq * 3.4);
        const uMinPlot = Math.min(-6, effRes.uEffMinJ * 1.45);
        const uMaxPlot = Math.max(4, Math.abs(effRes.uEffMinJ) * 1.1);

        const toPxR = (r: number) => padL + (r / rMaxPlot) * (padR - padL);
        const toPxU = (u: number) => padT + ((uMaxPlot - u) / (uMaxPlot - uMinPlot)) * (padB - padT);

        ctx.save();
        const uZeroY = toPxU(0);
        ctx.strokeStyle = '#94A3B8';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(padL, uZeroY);
        ctx.lineTo(padR, uZeroY);
        ctx.moveTo(padL, padT);
        ctx.lineTo(padL, padB);
        ctx.stroke();

        // Gravity -kG/r dashed
        if (props.showComponents) {
          ctx.strokeStyle = '#0284C7';
          ctx.lineWidth = 1.5;
          ctx.setLineDash([4, 3]);
          ctx.beginPath();
          let startedG = false;
          for (let i = 4; i <= 140; i++) {
            const rv = (rMaxPlot * i) / 140;
            const ug = -props.effKG / rv;
            if (ug >= uMinPlot) {
              const px = toPxR(rv);
              const py = toPxU(ug);
              if (!startedG) {
                ctx.moveTo(px, py);
                startedG = true;
              } else ctx.lineTo(px, py);
            }
          }
          ctx.stroke();

          // Centrifugal +L^2/(2mr^2) dashed
          ctx.strokeStyle = '#D97706';
          ctx.beginPath();
          let startedC = false;
          for (let i = 4; i <= 140; i++) {
            const rv = (rMaxPlot * i) / 140;
            const uc = (props.effAngMomL * props.effAngMomL) / (2 * props.effMassKg * rv * rv);
            if (uc <= uMaxPlot) {
              const px = toPxR(rv);
              const py = toPxU(uc);
              if (!startedC) {
                ctx.moveTo(px, py);
                startedC = true;
              } else ctx.lineTo(px, py);
            }
          }
          ctx.stroke();
          ctx.setLineDash([]);
        }

        // Combined U_eff curve
        ctx.strokeStyle = '#2563EB';
        ctx.lineWidth = 2.8;
        ctx.beginPath();
        let startedE = false;
        for (let i = 4; i <= 160; i++) {
          const rv = (rMaxPlot * i) / 160;
          const pt = effectivePotentialKepler(props.effMassKg, props.effKG, props.effAngMomL, rv, props.effEnergyJ);
          if (pt.uEffJ <= uMaxPlot && pt.uEffJ >= uMinPlot) {
            const px = toPxR(rv);
            const py = toPxU(pt.uEffJ);
            if (!startedE) {
              ctx.moveTo(px, py);
              startedE = true;
            } else ctx.lineTo(px, py);
          }
        }
        ctx.stroke();

        // Total energy horizontal line
        const eClamped = Math.max(uMinPlot, Math.min(uMaxPlot, props.effEnergyJ));
        const ePy = toPxU(eClamped);
        ctx.strokeStyle = '#059669';
        ctx.lineWidth = 2;
        ctx.setLineDash([5, 4]);
        ctx.beginPath();
        ctx.moveTo(padL, ePy);
        ctx.lineTo(padR, ePy);
        ctx.stroke();
        ctx.setLineDash([]);

        // Circular minimum dot
        ctx.fillStyle = '#059669';
        ctx.beginPath();
        ctx.arc(toPxR(rEq), toPxU(effRes.uEffMinJ), 5, 0, Math.PI * 2);
        ctx.fill();

        // Compute orbiting radius r(theta) cleanly from eccentricity
        const eRatio = effRes.uEffMinJ < 0 ? Math.max(0, Math.sqrt(Math.max(0, 1 - props.effEnergyJ / effRes.uEffMinJ))) : 1.15;
        const ecc = Math.min(1.25, eRatio);
        const thetaOrbit = props.tNow * 2.1;
        const denom = Math.max(0.22, 1 + ecc * Math.cos(thetaOrbit));
        const rLive = Math.min(rMaxPlot * 0.95, rEq / denom);
        const ptLive = effectivePotentialKepler(props.effMassKg, props.effKG, props.effAngMomL, rLive, props.effEnergyJ);

        // Marker on U_eff curve
        ctx.fillStyle = '#DC2626';
        ctx.beginPath();
        ctx.arc(toPxR(rLive), toPxU(Math.max(uMinPlot, Math.min(uMaxPlot, ptLive.uEffJ))), 5.5, 0, Math.PI * 2);
        ctx.fill();

        if (props.showLabels) {
          const rLabel = Math.max(rMaxPlot * 0.1, rEq * 0.45);
          const uLabelVal = effectivePotentialKepler(props.effMassKg, props.effKG, props.effAngMomL, rLabel, props.effEnergyJ).uEffJ;
          const uLabelX = toPxR(rLabel) + 10;
          let uLabelY = Math.max(padT + 18, Math.min(uZeroY - 18, toPxU(uLabelVal)));
          const eLabelY = Math.max(padT + 14, Math.min(padB - 14, ePy - 12));
          if (Math.abs(uLabelY - eLabelY) < 20) {
            uLabelY = eLabelY > padT + 40 ? padT + 20 : eLabelY + 24;
          }
          drawTag(ctx, 'Ueff(r)', uLabelX, uLabelY, '#2563EB', 'left');
          drawTag(ctx, `r₀ = ${formatNum(rEq, 2)} m`, toPxR(rEq), Math.min(padB - 12, toPxU(effRes.uEffMinJ) + 20), '#059669');
          drawTag(ctx, `E = ${formatNum(props.effEnergyJ, 1)} J`, padR - 6, eLabelY, '#059669', 'right');
        }
        if (props.showAxisLabels) {
          drawTag(ctx, 'Effective Potential Ueff(r) (7.17)', splitX * 0.5, 22, '#0F172A');
        }

        // Right panel: 2D Central Orbit trace
        const ocx = splitX + (w - splitX) * 0.5;
        const ocy = h * 0.52;
        const orbitScale = Math.min((w - splitX) * 0.38, h * 0.34) / Math.max(1.5, rEq * (ecc < 0.95 ? 1 / (1 - ecc * 0.65) : 2.2));

        ctx.strokeStyle = '#E2E8F0';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(splitX, 20);
        ctx.lineTo(splitX, h - 20);
        ctx.stroke();

        // Orbit path
        ctx.strokeStyle = ecc < 1 ? '#2563EB' : '#D97706';
        ctx.lineWidth = 2;
        ctx.beginPath();
        let oStarted = false;
        const thLimit = ecc < 1 ? Math.PI * 2 : 2.1;
        for (let i = 0; i <= 140; i++) {
          const th = -thLimit + (2 * thLimit * i) / 140;
          const d = 1 + ecc * Math.cos(th);
          if (d > 0.15) {
            const rv = rEq / d;
            const oxp = ocx + rv * orbitScale * Math.cos(th);
            const oyp = ocy - rv * orbitScale * Math.sin(th);
            if (oxp > splitX + 10 && oxp < w - 10 && oyp > 36 && oyp < h - 22) {
              if (!oStarted) {
                ctx.moveTo(oxp, oyp);
                oStarted = true;
              } else ctx.lineTo(oxp, oyp);
            }
          }
        }
        ctx.stroke();

        // Central star
        ctx.fillStyle = '#F59E0B';
        ctx.beginPath();
        ctx.arc(ocx, ocy, 8, 0, Math.PI * 2);
        ctx.fill();

        // Orbiting body
        const bx = ocx + rLive * orbitScale * Math.cos(thetaOrbit);
        const by = ocy - rLive * orbitScale * Math.sin(thetaOrbit);
        ctx.fillStyle = '#2563EB';
        ctx.beginPath();
        ctx.arc(Math.max(splitX + 16, Math.min(w - 16, bx)), Math.max(44, Math.min(h - 28, by)), 6, 0, Math.PI * 2);
        ctx.fill();

        if (props.showAxisLabels) {
          drawTag(
            ctx,
            effRes.orbitRegime === 'circular'
              ? 'Circular Orbit'
              : effRes.orbitRegime === 'bound-elliptical'
                ? 'Bound Elliptical Orbit'
                : 'Unbound Escape Orbit',
            ocx,
            22,
            '#0F172A',
          );
        }
        ctx.restore();
      }
    }
  }, [props, size]);

  return (
    <div ref={containerRef} className="w-full">
      <canvas
        ref={canvasRef}
        style={{ width: size.width, height: size.height }}
        className="w-full rounded-xl border border-slate-200 bg-white block"
        aria-label={props.ariaLabel}
      />
    </div>
  );
}
