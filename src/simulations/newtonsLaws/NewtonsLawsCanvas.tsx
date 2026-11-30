import { useEffect, useRef, useState } from 'react';
import {
  constraintForceAnalysis,
  galileanFrameTransform,
  gasWallPressure,
  impulseMomentumStep,
  inclineWithFriction,
  momentumConservationCollision,
  netForceAndEquilibrium,
  thirdLawPair,
  twoBodyCoupledSystem,
  type PulseShape,
} from '../../services/physics/newtonsLawsMath';
import { formatNum } from '../../services/physics/vectorMath';

export type NewtonsCanvasMode =
  | 'newton-force-mass'
  | 'newton-inertial-frames'
  | 'newton-impulse-constraints'
  | 'newton-third-law';

interface NewtonsLawsCanvasProps {
  mode: NewtonsCanvasMode;
  tNow: number;
  // Mode 1: Force, superposition, Ex 5.1 & Mass calibration
  forceMassSubMode: 'calibration' | 'equilibrium';
  stdMassKg: number;
  appliedForceN: number;
  unknownMassKg: number;
  f1Mag: number;
  f1AngleDeg: number;
  f2Mag: number;
  f2AngleDeg: number;
  equilibriumEnabled: boolean;
  // Mode 2: Inertial frames & Galileo
  puckMassKg: number;
  trainV0: number;
  trainAccel: number;
  // Mode 3: Impulse & Constraints
  impulseSubMode: 'impulse' | 'constraints';
  pulseShape: PulseShape;
  pulsePeakN: number;
  pulseDurationS: number;
  cartMassKg: number;
  cartV0: number;
  constraintGeometry: 'table' | 'incline' | 'coupled' | 'gas';
  inclineDeg: number;
  muK: number;
  appliedUpForceN: number;
  coupledM1Kg: number;
  coupledM2Kg: number;
  coupledDriveN: number;
  gasMoleculeCount: number;
  gasSpeedX: number;
  gasBoxLengthM: number;
  // Mode 4: Third law & Momentum Conservation
  thirdLawSubMode: 'push' | 'collision';
  mass1Kg: number;
  mass2Kg: number;
  pushForceN: number;
  collisionV1i: number;
  collisionRestitution: number;
  // Display flags
  showGrid: boolean;
  showAxisLabels: boolean;
  showLabels: boolean;
  showComponents: boolean;
  showResultant: boolean;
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

function drawBadge(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  text: string,
  color: string,
  align: CanvasTextAlign = 'left',
) {
  ctx.save();
  ctx.font = '600 11px ui-sans-serif, system-ui, sans-serif';
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  const metrics = ctx.measureText(text);
  const padX = 5;
  const bw = metrics.width + padX * 2;
  const bh = 18;
  const bx = align === 'center' ? x - bw / 2 : align === 'right' ? x - bw + padX : x - padX;
  const by = y - bh / 2;

  ctx.fillStyle = 'rgba(255, 255, 255, 0.94)';
  ctx.strokeStyle = 'rgba(203, 213, 225, 0.95)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.roundRect(bx, by, bw, bh, 4);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = color;
  ctx.fillText(text, x, y);
  ctx.restore();
}

function drawSpring(
  ctx: CanvasRenderingContext2D,
  x1: number,
  y: number,
  x2: number,
  coils = 7,
  amp = 6,
  color = '#475569',
) {
  const len = x2 - x1;
  if (len < 10) return;
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(x1, y);
  const lead = 8;
  const body = Math.max(8, len - lead * 2);
  ctx.lineTo(x1 + lead, y);
  for (let i = 1; i <= coils * 2 - 1; i++) {
    const px = x1 + lead + (body * i) / (coils * 2);
    const py = y + (i % 2 === 1 ? -amp : amp);
    ctx.lineTo(px, py);
  }
  ctx.lineTo(x2 - lead, y);
  ctx.lineTo(x2, y);
  ctx.stroke();
  ctx.restore();
}

function drawCartesianGrid(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  ox: number,
  oy: number,
  pxPerUnit: number,
  showGrid: boolean,
  showAxisLabels: boolean,
  xLabel = 'x',
  yLabel = 'y',
) {
  if (showGrid) {
    const stepPx = Math.max(24, pxPerUnit);
    ctx.strokeStyle = '#F1F5F9';
    ctx.lineWidth = 1;
    for (let x = ox % stepPx; x < w; x += stepPx) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (let y = oy % stepPx; y < h; y += stepPx) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }
  }

  ctx.strokeStyle = '#CBD5E1';
  ctx.lineWidth = 1.3;
  ctx.beginPath();
  ctx.moveTo(12, oy);
  ctx.lineTo(w - 12, oy);
  ctx.moveTo(ox, 12);
  ctx.lineTo(ox, h - 12);
  ctx.stroke();

  if (showAxisLabels) {
    ctx.fillStyle = '#64748B';
    ctx.font = '600 11px ui-sans-serif, system-ui, sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText(xLabel, w - 16, oy - 7);
    ctx.textAlign = 'left';
    ctx.fillText(yLabel, ox + 7, 22);
  }
}

export function NewtonsLawsCanvas(props: NewtonsLawsCanvasProps) {
  const {
    mode,
    tNow,
    forceMassSubMode,
    stdMassKg,
    appliedForceN,
    unknownMassKg,
    f1Mag,
    f1AngleDeg,
    f2Mag,
    f2AngleDeg,
    equilibriumEnabled,
    puckMassKg,
    trainV0,
    trainAccel,
    impulseSubMode,
    pulseShape,
    pulsePeakN,
    pulseDurationS,
    cartMassKg,
    cartV0,
    constraintGeometry,
    inclineDeg,
    muK,
    appliedUpForceN,
    coupledM1Kg,
    coupledM2Kg,
    coupledDriveN,
    gasMoleculeCount,
    gasSpeedX,
    gasBoxLengthM,
    thirdLawSubMode,
    mass1Kg,
    mass2Kg,
    pushForceN,
    collisionV1i,
    collisionRestitution,
    showGrid,
    showAxisLabels,
    showLabels,
    showComponents,
    showResultant,
    zoom,
    ariaLabel,
  } = props;

  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [containerWidth, setContainerWidth] = useState(520);

  const canvasHeight =
    mode === 'newton-force-mass'
      ? forceMassSubMode === 'equilibrium' && containerWidth < 600
        ? 495
        : 470
      : mode === 'newton-inertial-frames'
        ? 490
        : mode === 'newton-impulse-constraints'
          ? 500
          : 460;

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const ro = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = Math.max(320, Math.round(entry.contentRect.width));
        setContainerWidth(w);
      }
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = containerWidth * dpr;
    canvas.height = canvasHeight * dpr;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const w = containerWidth;
    const h = canvasHeight;
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, w, h);

    // =========================================================
    // MODE 1: Force, Superposition, Ex 5.1 & Mass Calibration
    // =========================================================
    if (mode === 'newton-force-mass') {
      if (forceMassSubMode === 'calibration') {
        const aStd = appliedForceN / Math.max(0.1, stdMassKg);
        const aUnk = appliedForceN / Math.max(0.1, unknownMassKg);

        if (showGrid) {
          ctx.strokeStyle = '#F1F5F9';
          ctx.lineWidth = 1;
          for (let gx = 40; gx < w; gx += 40) {
            ctx.beginPath();
            ctx.moveTo(gx, 0);
            ctx.lineTo(gx, h - 105);
            ctx.stroke();
          }
        }

        const startX = 72;
        const maxTrackPx = Math.max(160, w - 165);
        // Scale max theoretical travel in 2.2s cleanly into available track width
        const maxDispM = Math.max(12, 0.5 * Math.max(aStd, aUnk) * 4.84);
        const pxPerM = (maxTrackPx / maxDispM) * zoom;

        const drawTrack = (
          trackY: number,
          label: string,
          massVal: number,
          accelVal: number,
          color: string,
          badgeBg: string,
        ) => {
          // Track rail
          ctx.strokeStyle = '#CBD5E1';
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.moveTo(32, trackY + 22);
          ctx.lineTo(w - 28, trackY + 22);
          ctx.stroke();

          if (showAxisLabels) {
            ctx.fillStyle = '#64748B';
            ctx.font = '600 11px ui-sans-serif, system-ui, sans-serif';
            ctx.textAlign = 'left';
            ctx.fillText(label, 34, trackY - 38);
          }

          // Strobe ghost markers for equal time steps
          const strobeTimes = [0.5, 1.0, 1.5, 2.0];
          for (const ts of strobeTimes) {
            if (ts <= tNow) {
              const gx = Math.min(w - 86, startX + 0.5 * accelVal * ts * ts * pxPerM);
              ctx.fillStyle = badgeBg;
              ctx.beginPath();
              ctx.arc(gx, trackY, 3.5, 0, Math.PI * 2);
              ctx.fill();
            }
          }

          const xM = 0.5 * accelVal * tNow * tNow;
          const rawBx = startX + xM * pxPerM;
          const bx = Math.min(w - 110, rawBx);
          const blockW = Math.max(36, Math.min(62, 34 + Math.cbrt(massVal) * 11));
          const blockH = 38;

          // Block body
          ctx.fillStyle = color;
          ctx.beginPath();
          ctx.roundRect(bx - blockW / 2, trackY - blockH / 2, blockW, blockH, 6);
          ctx.fill();

          ctx.fillStyle = '#FFFFFF';
          ctx.font = '700 11px ui-sans-serif, system-ui, sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(`${formatNum(massVal, 2)} kg`, bx, trackY);

          // Stretched spring attached to right face + identical force arrow
          const springEnd = Math.min(w - 30, bx + blockW / 2 + 44);
          drawSpring(ctx, bx + blockW / 2, trackY - 4, springEnd, 6, 4.5, '#475569');
          const forceArrowLen = Math.max(24, Math.min(72, appliedForceN * 5));
          drawArrow(
            ctx,
            springEnd,
            trackY - 4,
            Math.min(w - 14, springEnd + forceArrowLen),
            trackY - 4,
            '#DC2626',
            2.6,
          );

          // Acceleration arrow below track
          if (showComponents) {
            const aLen = Math.max(16, Math.min(82, accelVal * 8.5));
            drawArrow(ctx, bx, trackY + 38, Math.min(w - 18, bx + aLen), trackY + 38, color, 2.2);
          }

          if (showLabels) {
            drawBadge(ctx, Math.min(w - 64, springEnd + 6), trackY - 22, `F = ${formatNum(appliedForceN, 1)} N`, '#DC2626');
            drawBadge(ctx, bx, trackY + 56, `a = ${formatNum(accelVal, 2)} m/s²`, color, 'center');
          }
        };

        drawTrack(105, 'Track 1: Standard Reference Body (m_s)', stdMassKg, aStd, '#2563EB', 'rgba(37,99,235,0.28)');
        drawTrack(245, 'Track 2: Unknown Test Body (m_in)', unknownMassKg, aUnk, '#059669', 'rgba(5,150,105,0.28)');

        // Bottom Comparison Bar Panel
        const panelY = 345;
        ctx.fillStyle = '#F8FAFC';
        ctx.strokeStyle = '#E2E8F0';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.roundRect(20, panelY, w - 40, h - panelY - 14, 10);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#0F172A';
        ctx.font = '700 12px ui-sans-serif, system-ui, sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText(
          `Calibration Ratio at t = ${formatNum(tNow, 2)} s:  m_in = m_s (a_s / a_in) = ${formatNum(stdMassKg * (aStd / Math.max(1e-6, aUnk)), 2)} kg`,
          34,
          panelY + 24,
        );

        const maxBarW = Math.max(96, w - 224);
        const maxA = Math.max(aStd, aUnk, 1);
        const drawBar = (y: number, name: string, val: number, col: string) => {
          ctx.fillStyle = '#475569';
          ctx.font = '600 11px ui-sans-serif, system-ui, sans-serif';
          ctx.textAlign = 'left';
          ctx.fillText(name, 34, y + 6);
          ctx.fillStyle = '#E2E8F0';
          ctx.beginPath();
          ctx.roundRect(100, y - 2, maxBarW, 13, 4);
          ctx.fill();
          ctx.fillStyle = col;
          ctx.beginPath();
          ctx.roundRect(100, y - 2, Math.max(4, (val / maxA) * maxBarW), 13, 4);
          ctx.fill();
          ctx.fillStyle = '#0F172A';
          ctx.font = '600 11px ui-monospace, SFMono-Regular, monospace';
          ctx.fillText(`${formatNum(val, 2)} m/s²`, 100 + maxBarW + 8, y + 6);
        };
        drawBar(panelY + 52, 'a_s (std)', aStd, '#2563EB');
        drawBar(panelY + 78, 'a_in (unk)', aUnk, '#059669');
        return;
      }

      // Sub-mode: Vector Superposition & Example 5.1 Post in Equilibrium
      const sideBySide = w >= 600;
      const plotW = sideBySide ? w * 0.57 : w;
      const plotH = sideBySide ? h : 258;
      const ox = plotW * 0.5;
      const oy = plotH * 0.52;

      const eqData = netForceAndEquilibrium([
        { magnitude: f1Mag, angleDeg: f1AngleDeg },
        { magnitude: f2Mag, angleDeg: f2AngleDeg },
      ]);
      const f1 = eqData.vectors[0];
      const f2 = eqData.vectors[1];
      const fNet = eqData.netVec;
      const fEq = eqData.equilibrantVec;

      const maxF = Math.max(f1Mag, f2Mag, eqData.netMag, 40);
      const pxPerN = (Math.min(plotW, plotH) * 0.34 * zoom) / maxF;

      drawCartesianGrid(ctx, plotW, plotH, ox, oy, Math.max(24, maxF * 0.25 * pxPerN), showGrid, showAxisLabels, 'East (+x)', 'North (+y)');

      const toScreen = (vx: number, vy: number) => ({
        x: ox + vx * pxPerN,
        y: oy - vy * pxPerN,
      });

      const p1 = toScreen(f1.x, f1.y);
      const p2 = toScreen(f2.x, f2.y);
      const pSum = toScreen(fNet.x, fNet.y);
      const pEq = toScreen(fEq.x, fEq.y);

      // Parallelogram dashed helpers when resultant shown
      if (showResultant) {
        ctx.save();
        ctx.strokeStyle = '#94A3B8';
        ctx.lineWidth = 1.2;
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(pSum.x, pSum.y);
        ctx.moveTo(p2.x, p2.y);
        ctx.lineTo(pSum.x, pSum.y);
        ctx.stroke();
        ctx.restore();
      }

      // Optional x,y component dashed projections for F2
      if (showComponents) {
        ctx.save();
        ctx.strokeStyle = '#10B981';
        ctx.lineWidth = 1.2;
        ctx.setLineDash([3, 3]);
        ctx.beginPath();
        ctx.moveTo(p2.x, oy);
        ctx.lineTo(p2.x, p2.y);
        ctx.lineTo(ox, p2.y);
        ctx.stroke();
        ctx.restore();
      }

      // Draw F1, F2, optional resultant F1+F2, and optional balancing Fg
      drawArrow(ctx, ox, oy, p1.x, p1.y, '#2563EB', 2.8);
      drawArrow(ctx, ox, oy, p2.x, p2.y, '#059669', 2.8);
      if (showResultant) {
        drawArrow(ctx, ox, oy, pSum.x, pSum.y, '#F59E0B', 2.2, true);
      }
      if (equilibriumEnabled) {
        drawArrow(ctx, ox, oy, pEq.x, pEq.y, '#DC2626', 3.0);
        ctx.save();
        ctx.strokeStyle = 'rgba(220, 38, 38, 0.35)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(ox, oy, 15, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      // Anchored post circle at origin
      ctx.fillStyle = '#0F172A';
      ctx.beginPath();
      ctx.arc(ox, oy, 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 2;
      ctx.stroke();

      if (showLabels) {
        drawBadge(ctx, p1.x + (f1.x >= 0 ? 6 : -6), p1.y - 10, `F₁ (${formatNum(f1Mag, 0)} N)`, '#2563EB', f1.x >= 0 ? 'left' : 'right');
        drawBadge(ctx, p2.x + (f2.x >= 0 ? 6 : -6), p2.y - 10, `F₂ (${formatNum(f2Mag, 0)} N)`, '#059669', f2.x >= 0 ? 'left' : 'right');
        if (showResultant) {
          drawBadge(ctx, pSum.x, pSum.y + 14, `F₁+F₂ (${formatNum(eqData.netMag, 1)} N)`, '#D97706', 'center');
        }
        if (equilibriumEnabled) {
          drawBadge(ctx, pEq.x + (fEq.x >= 0 ? 6 : -6), pEq.y + 12, `F_g (${formatNum(eqData.equilibrantMag, 1)} N)`, '#DC2626', fEq.x >= 0 ? 'left' : 'right');
        }
      }

      // Second panel: Tip-to-Tail Closed Force Polygon Inset
      const polyX = sideBySide ? plotW + 8 : 12;
      const polyY = sideBySide ? 12 : plotH + 6;
      const polyW = sideBySide ? w - plotW - 20 : w - 24;
      const polyH = sideBySide ? h - 24 : h - plotH - 18;

      ctx.fillStyle = '#F8FAFC';
      ctx.strokeStyle = '#E2E8F0';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(polyX, polyY, polyW, polyH, 10);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#0F172A';
      ctx.font = '700 12px ui-sans-serif, system-ui, sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText(
        equilibriumEnabled ? 'Closed Force Polygon (ΣF = 0)' : 'Open Resultant (Unbalanced)',
        polyX + 12,
        polyY + 20,
      );

      // Compute bounding box of tip-to-tail vertices (0,0), f1, f1+f2
      const pts = [
        { x: 0, y: 0 },
        { x: f1.x, y: f1.y },
        { x: fNet.x, y: fNet.y },
      ];
      const minX = Math.min(...pts.map((p) => p.x));
      const maxX = Math.max(...pts.map((p) => p.x));
      const minY = Math.min(...pts.map((p) => p.y));
      const maxY = Math.max(...pts.map((p) => p.y));
      const spanX = Math.max(20, maxX - minX);
      const spanY = Math.max(20, maxY - minY);
      const subScale = Math.min((polyW - 76) / spanX, (polyH - 78) / spanY);
      const midX = (minX + maxX) / 2;
      const midY = (minY + maxY) / 2;
      const centerSubX = polyX + polyW * 0.5;
      const centerSubY = polyY + 30 + (polyH - 42) * 0.5;

      const subPt = (vx: number, vy: number) => ({
        x: centerSubX + (vx - midX) * subScale,
        y: centerSubY - (vy - midY) * subScale,
      });

      const s0 = subPt(0, 0);
      const s1 = subPt(f1.x, f1.y);
      const s2 = subPt(fNet.x, fNet.y);

      drawArrow(ctx, s0.x, s0.y, s1.x, s1.y, '#2563EB', 2.4);
      drawArrow(ctx, s1.x, s1.y, s2.x, s2.y, '#059669', 2.4);
      if (equilibriumEnabled) {
        drawArrow(ctx, s2.x, s2.y, s0.x, s0.y, '#DC2626', 2.6);
      } else {
        drawArrow(ctx, s0.x, s0.y, s2.x, s2.y, '#D97706', 2.6, true);
      }

      if (showLabels) {
        drawBadge(ctx, (s0.x + s1.x) / 2, (s0.y + s1.y) / 2 - 10, 'F₁', '#2563EB', 'center');
        drawBadge(ctx, (s1.x + s2.x) / 2 + 8, (s1.y + s2.y) / 2, 'F₂', '#059669', 'left');
        drawBadge(
          ctx,
          (s0.x + s2.x) / 2 - 8,
          (s0.y + s2.y) / 2 + 12,
          equilibriumEnabled ? 'F_g closes loop' : 'F_net ≠ 0',
          equilibriumEnabled ? '#DC2626' : '#D97706',
          'center',
        );
      }
      return;
    }

    // =========================================================
    // MODE 2: Newton's First Law, Inertial Frames & Galileo
    // =========================================================
    if (mode === 'newton-inertial-frames') {
      const gal = galileanFrameTransform(trainV0, 0, trainV0 + trainAccel * tNow, trainAccel, puckMassKg);
      const topH = h * 0.49;
      const botY = topH + 8;
      const botH = h - botY;

      // Top Panel: Ground Inertial Frame S
      ctx.fillStyle = '#F8FAFC';
      ctx.strokeStyle = '#E2E8F0';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(10, 8, w - 20, topH - 12, 10);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#0F172A';
      ctx.font = '700 12px ui-sans-serif, system-ui, sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText('Ground Inertial Frame S (Observing from Platform)', 22, 27);

      const groundY = topH - 36;
      ctx.strokeStyle = '#94A3B8';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(24, groundY);
      ctx.lineTo(w - 24, groundY);
      ctx.stroke();

      // Ground distance ticks
      for (let gx = 40; gx < w - 30; gx += 45) {
        ctx.strokeStyle = '#CBD5E1';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(gx, groundY);
        ctx.lineTo(gx, groundY + 7);
        ctx.stroke();
      }

      // Compute train & puck positions in Ground frame (scaled comfortably)
      const pxPerM = Math.max(7, Math.min(18, (w - 180) / 24)) * zoom;
      const baseLeftX = 56;
      const puckX_m = trainV0 * tNow;
      const trainX_m = trainV0 * tNow + 0.5 * trainAccel * tNow * tNow;

      // Keep train & puck inside visible ground corridor via smooth horizontal shift if needed
      const minM = Math.min(puckX_m, trainX_m, 0);
      const maxM = Math.max(puckX_m, trainX_m);
      const spanPx = (maxM - minM) * pxPerM;
      const fitScale = spanPx > w - 220 ? (w - 220) / Math.max(1, maxM - minM) : pxPerM;

      const trainLeftPx = baseLeftX + (trainX_m - minM) * fitScale;
      const trainW = 148;
      const trainH = 74;
      const trainTopY = groundY - trainH - 10;

      // Train car silhouette
      ctx.fillStyle = 'rgba(226, 232, 240, 0.45)';
      ctx.strokeStyle = '#475569';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(trainLeftPx, trainTopY, trainW, trainH, 8);
      ctx.fill();
      ctx.stroke();

      // Train wheels
      ctx.fillStyle = '#334155';
      ctx.beginPath();
      ctx.arc(trainLeftPx + 26, groundY - 5, 6, 0, Math.PI * 2);
      ctx.arc(trainLeftPx + trainW - 26, groundY - 5, 6, 0, Math.PI * 2);
      ctx.fill();

      // Frictionless table inside train & puck at constant velocity trainV0
      const puckCenterPx = baseLeftX + trainW * 0.5 + (puckX_m - minM) * fitScale;
      const clampedPuckPx = Math.max(24, Math.min(w - 24, puckCenterPx));
      const puckY = groundY - 24;

      ctx.fillStyle = '#2563EB';
      ctx.beginPath();
      ctx.roundRect(clampedPuckPx - 12, puckY - 12, 24, 16, 4);
      ctx.fill();

      // Velocity vector of puck in ground frame
      drawArrow(ctx, clampedPuckPx, puckY - 18, clampedPuckPx + Math.min(48, trainV0 * 6), puckY - 18, '#2563EB', 2.2);
      if (showLabels) {
        drawBadge(ctx, clampedPuckPx, puckY - 34, `v = ${formatNum(trainV0, 1)} m/s, a = 0`, '#2563EB', 'center');
      }

      // Bottom Panel: Train Frame S'
      ctx.fillStyle = gal.isInertial ? '#F0FDF4' : '#FEF2F2';
      ctx.strokeStyle = gal.isInertial ? '#BBF7D0' : '#FECACA';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(10, botY, w - 20, botH - 10, 10);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#0F172A';
      ctx.font = '700 12px ui-sans-serif, system-ui, sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText("Train Frame S' (Cabin View)", 22, botY + 22);

      // Fixed cabin floor inside bottom panel
      const cabinX = w * 0.5 - Math.min(180, (w - 80) * 0.44);
      const cabinW = Math.min(360, (w - 80) * 0.88);
      const cabinFloorY = botY + botH - 42;
      const cabinCenterX = cabinX + cabinW * 0.5;

      ctx.fillStyle = '#FFFFFF';
      ctx.strokeStyle = '#64748B';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(cabinX, botY + 38, cabinW, cabinFloorY - (botY + 38), 8);
      ctx.fill();
      ctx.stroke();

      // Reference center mark x' = 0
      ctx.strokeStyle = '#CBD5E1';
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(cabinCenterX, botY + 46);
      ctx.lineTo(cabinCenterX, cabinFloorY - 4);
      ctx.stroke();
      ctx.setLineDash([]);

      // Relative puck position x'(t) = -0.5 * A_frame * t^2
      const relXM = -0.5 * trainAccel * tNow * tNow;
      const maxRelHalfPx = cabinW * 0.42;
      const relScale = maxRelHalfPx / 10;
      const puckPrimeX = Math.max(
        cabinX + 20,
        Math.min(cabinX + cabinW - 20, cabinCenterX + relXM * relScale),
      );
      const puckPrimeY = cabinFloorY - 12;

      ctx.fillStyle = '#2563EB';
      ctx.beginPath();
      ctx.roundRect(puckPrimeX - 14, puckPrimeY - 10, 28, 18, 4);
      ctx.fill();

      if (!gal.isInertial) {
        const pseudoDir = gal.apparentPseudoForce >= 0 ? 1 : -1;
        const arrowLen = Math.max(22, Math.min(64, Math.abs(gal.apparentPseudoForce) * 5.5));
        drawArrow(
          ctx,
          puckPrimeX,
          puckPrimeY - 2,
          puckPrimeX + pseudoDir * arrowLen,
          puckPrimeY - 2,
          '#DC2626',
          2.6,
          true,
        );
        if (showLabels) {
          drawBadge(
            ctx,
            puckPrimeX + pseudoDir * (arrowLen * 0.5),
            puckPrimeY - 22,
            `F_pseudo = ${formatNum(gal.apparentPseudoForce, 2)} N`,
            '#DC2626',
            'center',
          );
        }
      } else if (showLabels) {
        drawBadge(
          ctx,
          cabinCenterX,
          puckPrimeY - 26,
          "Inertial Frame (A_frame = 0): Puck stays at x' = 0",
          '#059669',
          'center',
        );
      }

      if (showLabels) {
        drawBadge(
          ctx,
          w - 24,
          botY + 22,
          gal.isInertial ? 'Inertial · Galileo Ship' : `Non-Inertial (a' = ${formatNum(gal.aPrime, 2)} m/s²)`,
          gal.isInertial ? '#059669' : '#DC2626',
          'right',
        );
      }
      return;
    }

    // =========================================================
    // MODE 3: Impulse-Momentum & Constraint Forces
    // =========================================================
    if (mode === 'newton-impulse-constraints') {
      if (impulseSubMode === 'impulse') {
        const res = impulseMomentumStep(cartMassKg, cartV0, pulsePeakN, pulseDurationS, pulseShape, tNow);
        const topH = h * 0.52;

        // Top: F(t) Force-Time Pulse Graph
        const gx = 52;
        const gy = 28;
        const gw = w - 76;
        const gh = topH - 58;
        const tPlotMax = Math.max(1.2, pulseDurationS * 1.45);
        const fMax = Math.max(10, Math.abs(pulsePeakN) * 1.15);

        ctx.fillStyle = '#F8FAFC';
        ctx.strokeStyle = '#E2E8F0';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.roundRect(gx, gy, gw, gh, 6);
        ctx.fill();
        ctx.stroke();

        // Axes inside graph
        const zeroY = gy + gh * 0.86;
        ctx.strokeStyle = '#94A3B8';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(gx, zeroY);
        ctx.lineTo(gx + gw, zeroY);
        ctx.stroke();

        const toGx = (t: number) => gx + (t / tPlotMax) * gw;
        const toGy = (f: number) => zeroY - (f / fMax) * (gh * 0.78);

        // Shaded impulse area from 0 to min(tNow, tPlotMax)
        const tFillEnd = Math.min(tNow, tPlotMax);
        ctx.fillStyle = 'rgba(37, 99, 235, 0.22)';
        ctx.beginPath();
        ctx.moveTo(toGx(0), zeroY);
        const fillSteps = 60;
        for (let i = 0; i <= fillSteps; i++) {
          const tt = (tFillEnd * i) / fillSteps;
          const stepVal = impulseMomentumStep(cartMassKg, cartV0, pulsePeakN, pulseDurationS, pulseShape, tt);
          ctx.lineTo(toGx(tt), toGy(stepVal.forceAtT));
        }
        ctx.lineTo(toGx(tFillEnd), zeroY);
        ctx.closePath();
        ctx.fill();

        // Full F(t) outline curve
        ctx.strokeStyle = '#2563EB';
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        const curveSteps = 90;
        for (let i = 0; i <= curveSteps; i++) {
          const tt = (tPlotMax * i) / curveSteps;
          const stepVal = impulseMomentumStep(cartMassKg, cartV0, pulsePeakN, pulseDurationS, pulseShape, tt);
          const sx = toGx(tt);
          const sy = toGy(stepVal.forceAtT);
          if (i === 0) ctx.moveTo(sx, sy);
          else ctx.lineTo(sx, sy);
        }
        ctx.stroke();

        // Current t marker
        const curX = toGx(tFillEnd);
        ctx.strokeStyle = '#DC2626';
        ctx.lineWidth = 1.6;
        ctx.setLineDash([4, 3]);
        ctx.beginPath();
        ctx.moveTo(curX, gy + 4);
        ctx.lineTo(curX, zeroY);
        ctx.stroke();
        ctx.setLineDash([]);

        if (showAxisLabels) {
          ctx.fillStyle = '#475569';
          ctx.font = '600 11px ui-sans-serif, system-ui, sans-serif';
          ctx.textAlign = 'left';
          ctx.fillText('F(t) Force Pulse & Impulse Area I = ∫F(t)dt', gx, 16);
          ctx.textAlign = 'right';
          ctx.fillText('t (s)', gx + gw, zeroY + 14);
        }
        if (showLabels) {
          drawBadge(ctx, gx + gw - 8, gy + 18, `I(t) = ${formatNum(res.impulseAtT, 2)} N·s`, '#2563EB', 'right');
        }

        // Bottom: Cart Track & Momentum Bar
        const trackY = topH + 58;
        ctx.strokeStyle = '#CBD5E1';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(28, trackY + 20);
        ctx.lineTo(w - 28, trackY + 20);
        ctx.stroke();

        const normT = Math.min(1, tNow / Math.max(1.2, pulseDurationS * 1.45));
        const cartX = 56 + normT * (w - 136);
        ctx.fillStyle = '#0F172A';
        ctx.beginPath();
        ctx.roundRect(cartX - 24, trackY - 16, 48, 32, 6);
        ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.font = '700 11px ui-sans-serif, system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(`${formatNum(cartMassKg, 1)} kg`, cartX, trackY);

        const vLen = Math.max(16, Math.min(72, Math.abs(res.vAtT) * 5));
        drawArrow(ctx, cartX + 26, trackY, cartX + 26 + Math.sign(res.vAtT || 1) * vLen, trackY, '#059669', 2.5);
        if (showLabels) {
          drawBadge(ctx, cartX, trackY - 30, `v(t) = ${formatNum(res.vAtT, 2)} m/s`, '#059669', 'center');
        }

        // Momentum bar comparison
        const barY = h - 78;
        ctx.fillStyle = '#F8FAFC';
        ctx.strokeStyle = '#E2E8F0';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.roundRect(24, barY - 16, w - 48, 76, 8);
        ctx.fill();
        ctx.stroke();

        const maxP = Math.max(Math.abs(res.p0), Math.abs(res.pFinal), 10);
        const barW = Math.max(100, w - 210);
        const drawPBar = (y: number, label: string, val: number, col: string) => {
          ctx.fillStyle = '#475569';
          ctx.font = '600 11px ui-sans-serif, system-ui, sans-serif';
          ctx.textAlign = 'left';
          ctx.fillText(label, 38, y + 6);
          ctx.fillStyle = '#E2E8F0';
          ctx.beginPath();
          ctx.roundRect(116, y - 1, barW, 12, 4);
          ctx.fill();
          ctx.fillStyle = col;
          ctx.beginPath();
          ctx.roundRect(116, y - 1, Math.max(4, (Math.abs(val) / maxP) * barW), 12, 4);
          ctx.fill();
          ctx.fillStyle = '#0F172A';
          ctx.font = '600 11px ui-monospace, SFMono-Regular, monospace';
          ctx.fillText(`${formatNum(val, 2)} kg·m/s`, 116 + barW + 8, y + 6);
        };
        drawPBar(barY + 6, 'p₀ = m v₀', res.p0, '#64748B');
        drawPBar(barY + 34, 'p(t) = p₀+I', res.pAtT, '#2563EB');
        return;
      }

      // Sub-mode: Constraint Forces (Table, Incline, or Gas Wall)
      if (constraintGeometry === 'gas') {
        const molMass = 5e-26;
        const wallArea = 0.04;
        const gas = gasWallPressure(gasMoleculeCount, molMass, gasSpeedX, wallArea, gasBoxLengthM);

        const boxX = 36;
        const boxY = 42;
        const maxBoxW = w - 92;
        const boxW = Math.max(140, (gasBoxLengthM / 2.0) * maxBoxW);
        const boxH = h - 160;

        // Chamber background
        ctx.fillStyle = '#F8FAFC';
        ctx.strokeStyle = '#475569';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.roundRect(boxX, boxY, boxW, boxH, 6);
        ctx.fill();
        ctx.stroke();

        // Highlight right piston wall
        const rightWallX = boxX + boxW;
        ctx.fillStyle = '#DC2626';
        ctx.fillRect(rightWallX - 5, boxY, 8, boxH);

        // Deterministic bouncing molecules
        let activeBounces = 0;
        const speedNorm = gasSpeedX / 250; // visual traversal speed
        for (let i = 0; i < gasMoleculeCount; i++) {
          const phaseX = ((i * 0.37 + tNow * speedNorm * (0.8 + (i % 5) * 0.08)) % 2 + 2) % 2;
          const uX = phaseX <= 1 ? phaseX : 2 - phaseX;
          const phaseY = ((i * 0.61 + tNow * speedNorm * 0.65 * (0.7 + (i % 3) * 0.14)) % 2 + 2) % 2;
          const uY = phaseY <= 1 ? phaseY : 2 - phaseY;

          const mx = boxX + 12 + uX * (boxW - 24);
          const my = boxY + 14 + uY * (boxH - 28);
          const nearRightWall = uX > 0.92;
          if (nearRightWall) activeBounces++;

          ctx.fillStyle = nearRightWall ? '#DC2626' : '#2563EB';
          ctx.beginPath();
          ctx.arc(mx, my, 4.5, 0, Math.PI * 2);
          ctx.fill();

          if (nearRightWall) {
            ctx.strokeStyle = 'rgba(220, 38, 38, 0.45)';
            ctx.lineWidth = 1.6;
            ctx.beginPath();
            ctx.arc(rightWallX - 3, my, 10, Math.PI * 0.5, Math.PI * 1.5);
            ctx.stroke();
          }
        }

        // Wall constraint force arrow pushing molecules left, and pressure push right
        drawArrow(ctx, rightWallX - 4, boxY + boxH * 0.5, rightWallX - 52, boxY + boxH * 0.5, '#059669', 2.8);
        drawArrow(ctx, rightWallX + 4, boxY + boxH * 0.5, rightWallX + 36, boxY + boxH * 0.5, '#DC2626', 2.6);

        if (showLabels) {
          drawBadge(ctx, boxX + 8, boxY - 16, `Gas Chamber L = ${formatNum(gasBoxLengthM, 2)} m · N = ${gasMoleculeCount}`, '#0F172A');
          drawBadge(ctx, rightWallX - 10, boxY + boxH * 0.5 - 24, 'Wall Constraint N(t)', '#059669', 'right');
        }

        // Bottom Pressure Summary Card
        const infoY = boxY + boxH + 18;
        ctx.fillStyle = '#F8FAFC';
        ctx.strokeStyle = '#E2E8F0';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.roundRect(24, infoY, w - 48, h - infoY - 14, 10);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#0F172A';
        ctx.font = '700 12px ui-sans-serif, system-ui, sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText(
          `Elastic Bounce Impulse: Δp_x = 2 m v_x = ${(gas.impulsePerBounce * 1e23).toFixed(2)}×10⁻²³ N·s   (Active hits: ${activeBounces})`,
          38,
          infoY + 24,
        );
        ctx.fillStyle = '#475569';
        ctx.font = '600 11px ui-sans-serif, system-ui, sans-serif';
        ctx.fillText(
          `Mean Wall Constraint Force F_avg = ${(gas.totalAvgForce * 1e20).toFixed(2)}×10⁻²⁰ N   ·   Pressure P = F/A`,
          38,
          infoY + 48,
        );
        return;
      }

      if (constraintGeometry === 'coupled') {
        const sys = twoBodyCoupledSystem(coupledM1Kg, coupledM2Kg, coupledDriveN, muK);
        const trackY = h * 0.44;
        if (showGrid) {
          drawCartesianGrid(ctx, w, h * 0.72, w * 0.5, trackY + 26, 36 * zoom, true, false);
        }

        ctx.strokeStyle = '#64748B';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(28, trackY + 24);
        ctx.lineTo(w - 28, trackY + 24);
        ctx.stroke();

        const dispM = Math.min(8, 0.5 * sys.accel * tNow * tNow);
        const shiftPx = (dispM / 8) * Math.max(80, w - 340);
        const w1 = Math.max(40, Math.min(64, 34 + coupledM1Kg * 4));
        const w2 = Math.max(44, Math.min(72, 36 + coupledM2Kg * 4));
        const b1X = 76 + shiftPx;
        const ropeLen = 68;
        const b2X = b1X + w1 / 2 + ropeLen + w2 / 2;

        // Rope connecting m1 and m2
        ctx.strokeStyle = '#334155';
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.moveTo(b1X + w1 / 2, trackY);
        ctx.lineTo(b2X - w2 / 2, trackY);
        ctx.stroke();

        // Block 1 (trailing)
        ctx.fillStyle = '#2563EB';
        ctx.beginPath();
        ctx.roundRect(b1X - w1 / 2, trackY - 22, w1, 44, 6);
        ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.font = '700 11px ui-sans-serif, system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(`m₁=${formatNum(coupledM1Kg, 1)}kg`, b1X, trackY);

        // Block 2 (lead)
        ctx.fillStyle = '#DC2626';
        ctx.beginPath();
        ctx.roundRect(b2X - w2 / 2, trackY - 24, w2, 48, 6);
        ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.fillText(`m₂=${formatNum(coupledM2Kg, 1)}kg`, b2X, trackY);

        const fScale = Math.min(86, 68 * zoom) / Math.max(coupledDriveN, 20);
        const driveLen = Math.max(24, coupledDriveN * fScale);
        const tensLen = Math.max(16, sys.internalForce * fScale);

        // Drive pull on m2
        drawArrow(ctx, b2X + w2 / 2, trackY, Math.min(w - 16, b2X + w2 / 2 + driveLen), trackY, '#DC2626', 2.8);
        // Internal tension pair
        drawArrow(ctx, b1X + w1 / 2, trackY - 12, b1X + w1 / 2 + tensLen, trackY - 12, '#059669', 2.4);
        drawArrow(ctx, b2X - w2 / 2, trackY - 12, b2X - w2 / 2 - tensLen, trackY - 12, '#059669', 2.4);

        if (showComponents && muK > 0) {
          const fk1Len = Math.max(12, sys.friction1 * fScale);
          const fk2Len = Math.max(12, sys.friction2 * fScale);
          drawArrow(ctx, b1X - w1 / 2, trackY + 14, b1X - w1 / 2 - fk1Len, trackY + 14, '#D97706', 2.2);
          drawArrow(ctx, b2X - w2 / 2, trackY + 14, b2X - w2 / 2 - fk2Len, trackY + 14, '#D97706', 2.2);
        }

        if (showLabels) {
          drawBadge(ctx, 20, 24, `Coupled Two-Block System (Sec 5.12): a = ${formatNum(sys.accel, 2)} m/s²`, '#0F172A');
          drawBadge(ctx, (b1X + b2X) / 2, trackY - 30, `T = ${formatNum(sys.internalForce, 1)} N`, '#059669', 'center');
          drawBadge(ctx, Math.min(w - 50, b2X + w2 / 2 + driveLen * 0.5), trackY - 20, `F = ${formatNum(coupledDriveN, 0)} N`, '#DC2626', 'center');
        }

        // Bottom FBD comparison summary
        const cardY = h - 102;
        ctx.fillStyle = '#F8FAFC';
        ctx.strokeStyle = '#E2E8F0';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.roundRect(22, cardY, w - 44, 84, 10);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#0F172A';
        ctx.font = '700 12px ui-sans-serif, system-ui, sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText(
          `System View: F_net = ${formatNum(sys.netForce, 1)} N on M = ${formatNum(sys.totalMass, 1)} kg  →  a = ${formatNum(sys.accel, 2)} m/s²`,
          36,
          cardY + 26,
        );
        ctx.fillStyle = '#047857';
        ctx.font = '600 11px ui-sans-serif, system-ui, sans-serif';
        ctx.fillText(
          `Trailing Block m₁ FBD: T = f₁ + m₁a = ${formatNum(sys.friction1, 1)} + ${formatNum(coupledM1Kg * sys.accel, 1)} = ${formatNum(sys.internalForce, 1)} N`,
          36,
          cardY + 52,
        );
        return;
      }

      // Horizontal Table (inclineDeg = 0) or Incline with optional Friction
      const thetaDeg = constraintGeometry === 'table' ? 0 : inclineDeg;
      const thetaRad = (thetaDeg * Math.PI) / 180;
      const cData = constraintForceAnalysis(cartMassKg, thetaDeg, appliedUpForceN);
      const fricData = inclineWithFriction(cartMassKg, thetaDeg, muK, muK);
      const effectiveFk = cData.liftOff ? 0 : muK * cData.normalMag;
      const netDownSlope = Math.max(0, cData.parallelForce - effectiveFk);
      const accelWithFriction = netDownSlope / Math.max(0.1, cartMassKg);

      if (showGrid) {
        drawCartesianGrid(ctx, w, h, w * 0.5, h * 0.78, 36 * zoom, true, false);
      }

      // Draw ramp triangle
      const baseLeftX = 54;
      const baseRightX = w - 54;
      const baseY = h - 78;
      const rampLen = baseRightX - baseLeftX;
      const maxRise = Math.min(h - 165, rampLen * Math.tan(thetaRad));
      const actualRun = thetaDeg > 0 ? Math.min(rampLen, maxRise / Math.tan(thetaRad)) : rampLen;
      const topLeftX = baseRightX - actualRun;
      const topLeftY = baseY - (thetaDeg > 0 ? actualRun * Math.tan(thetaRad) : 0);

      ctx.fillStyle = '#E2E8F0';
      ctx.strokeStyle = '#64748B';
      ctx.lineWidth = 2;
      ctx.beginPath();
      if (thetaDeg > 0) {
        ctx.moveTo(topLeftX, topLeftY);
        ctx.lineTo(baseRightX, baseY);
        ctx.lineTo(topLeftX, baseY);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      } else {
        ctx.fillRect(baseLeftX, baseY, rampLen, 18);
        ctx.strokeRect(baseLeftX, baseY, rampLen, 18);
      }

      // Position block along surface
      const surfaceLen = Math.hypot(baseRightX - topLeftX, baseY - topLeftY);
      const slideFrac = thetaDeg > 0 ? 0.35 + ((tNow * 0.25) % 0.42) : 0.5;
      const cxSurf = (thetaDeg > 0 ? topLeftX : baseLeftX) + (baseRightX - (thetaDeg > 0 ? topLeftX : baseLeftX)) * slideFrac;
      const cySurf = (thetaDeg > 0 ? topLeftY : baseY) + (baseY - (thetaDeg > 0 ? topLeftY : baseY)) * slideFrac;

      // Unit tangent down-slope & outward normal
      const tx = Math.cos(thetaRad);
      const ty = Math.sin(thetaRad); // screen y down is +
      const nx = Math.sin(thetaRad);
      const ny = -Math.cos(thetaRad); // upward perpendicular to surface

      const liftOffset = cData.liftOff ? 18 : 0;
      const bx = cxSurf + nx * (20 + liftOffset);
      const by = cySurf + ny * (20 + liftOffset);

      ctx.save();
      ctx.translate(bx, by);
      ctx.rotate(thetaRad);
      ctx.fillStyle = '#1E293B';
      ctx.beginPath();
      ctx.roundRect(-24, -18, 48, 36, 5);
      ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '700 11px ui-sans-serif, system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(`${formatNum(cartMassKg, 1)} kg`, 0, 0);
      ctx.restore();

      // Force arrow scaling
      const fScale = Math.min(110, 92 * zoom) / Math.max(cData.weight, 10);
      const wLen = cData.weight * fScale;
      const nLen = cData.normalMag * fScale;

      // Gravity straight down
      drawArrow(ctx, bx, by, bx, by + wLen, '#0F172A', 2.8);
      if (showLabels) {
        drawBadge(ctx, bx + 8, by + wLen - 6, `mg = ${formatNum(cData.weight, 1)} N`, '#0F172A');
      }

      // Normal constraint arrow perpendicular out of surface
      if (nLen > 2) {
        drawArrow(ctx, bx, by, bx + nx * nLen, by + ny * nLen, '#059669', 2.9);
        if (showLabels) {
          drawBadge(
            ctx,
            bx + nx * nLen + 8,
            by + ny * nLen,
            `N = ${formatNum(cData.normalMag, 1)} N`,
            '#059669',
          );
        }
      } else if (showLabels) {
        drawBadge(ctx, bx + 28, by - 26, 'Lift-off! N = 0', '#DC2626');
      }

      // Optional applied upward pull
      if (appliedUpForceN > 0.2) {
        const upLen = appliedUpForceN * fScale;
        drawArrow(ctx, bx, by, bx + nx * upLen, by + ny * upLen - 4, '#2563EB', 2.2, true);
        if (showLabels) {
          drawBadge(ctx, bx - 8, by - upLen * 0.6, `F_up = ${formatNum(appliedUpForceN, 1)} N`, '#2563EB', 'right');
        }
      }

      // Components of mg & kinetic friction if incline > 0 and showComponents
      if (thetaDeg > 0 && showComponents) {
        const perpLen = cData.weight * Math.cos(thetaRad) * fScale;
        const parLen = cData.parallelForce * fScale;
        drawArrow(ctx, bx, by, bx - nx * perpLen, by - ny * perpLen, '#64748B', 1.9, true);
        drawArrow(ctx, bx, by, bx + tx * parLen, by + ty * parLen, '#DC2626', 2.5);
        if (effectiveFk > 0.2) {
          const fkLen = Math.min(parLen * 1.1, effectiveFk * fScale);
          drawArrow(ctx, bx, by, bx - tx * fkLen, by - ty * fkLen, '#D97706', 2.5);
          if (showLabels) {
            drawBadge(
              ctx,
              bx - tx * fkLen - 6,
              by - ty * fkLen - 8,
              `f_k = ${formatNum(effectiveFk, 1)} N`,
              '#B45309',
              'right',
            );
          }
        }
        if (showLabels) {
          drawBadge(
            ctx,
            bx + tx * parLen + 8,
            by + ty * parLen + 8,
            `mg sin θ = ${formatNum(cData.parallelForce, 1)} N`,
            '#DC2626',
          );
        }
      }

      // Top summary strip
      if (showLabels) {
        const clampedAccel = fricData.isSliding || appliedUpForceN > 0 ? accelWithFriction : 0;
        drawBadge(
          ctx,
          20,
          24,
          thetaDeg === 0
            ? 'Horizontal Table FBD (a_y = 0 -> N = mg − F_up)'
            : `Incline θ = ${thetaDeg}° (μ_k = ${formatNum(muK, 2)}) · a_∥ = ${formatNum(muK === 0 ? cData.parallelAccel : clampedAccel, 2)} m/s²`,
          '#1E293B',
        );
      }
      return;
    }

    // =========================================================
    // MODE 4: Third Law Interaction Pairs & Momentum Conservation
    // =========================================================
    if (thirdLawSubMode === 'collision') {
      const col = momentumConservationCollision(mass1Kg, collisionV1i, mass2Kg, 0, collisionRestitution);
      const tImpact = 0.9;
      const isBefore = tNow <= tImpact;
      const trackY = h * 0.5;
      const centerX = w * 0.5;

      if (showGrid) {
        drawCartesianGrid(ctx, w, h * 0.72, centerX, trackY + 26, 36 * zoom, true, false);
      }

      ctx.strokeStyle = '#94A3B8';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(24, trackY + 26);
      ctx.lineTo(w - 24, trackY + 26);
      ctx.stroke();

      const w1 = Math.max(38, Math.min(68, 30 + Math.cbrt(mass1Kg) * 9));
      const w2 = Math.max(38, Math.min(68, 30 + Math.cbrt(mass2Kg) * 9));
      const impactX = centerX + 10;
      const pxPerM = 28 * zoom;

      const x1 = isBefore
        ? impactX - w1 / 2 - (tImpact - tNow) * collisionV1i * pxPerM
        : impactX - w1 / 2 + (tNow - tImpact) * col.v1f * pxPerM;
      const x2 = isBefore
        ? impactX + w2 / 2
        : impactX + w2 / 2 + (tNow - tImpact) * col.v2f * pxPerM;

      const c1X = Math.max(42, Math.min(w - 42, x1));
      const c2X = Math.max(42, Math.min(w - 42, x2));

      ctx.fillStyle = '#2563EB';
      ctx.beginPath();
      ctx.roundRect(c1X - w1 / 2, trackY - 22, w1, 44, 6);
      ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '700 11px ui-sans-serif, system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(`m₁=${formatNum(mass1Kg, 0)}kg`, c1X, trackY);

      ctx.fillStyle = '#DC2626';
      ctx.beginPath();
      ctx.roundRect(c2X - w2 / 2, trackY - 22, w2, 44, 6);
      ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.fillText(`m₂=${formatNum(mass2Kg, 0)}kg`, c2X, trackY);

      const v1Now = isBefore ? collisionV1i : col.v1f;
      const v2Now = isBefore ? 0 : col.v2f;
      if (Math.abs(v1Now) > 0.05) {
        drawArrow(ctx, c1X, trackY - 34, c1X + Math.sign(v1Now) * Math.min(72, Math.abs(v1Now) * 10), trackY - 34, '#2563EB', 2.6);
      }
      if (Math.abs(v2Now) > 0.05) {
        drawArrow(ctx, c2X, trackY - 34, c2X + Math.sign(v2Now) * Math.min(72, Math.abs(v2Now) * 10), trackY - 34, '#DC2626', 2.6);
      }

      if (showLabels) {
        drawBadge(
          ctx,
          centerX,
          24,
          isBefore
            ? `Before Collision (t = ${formatNum(tNow, 2)} s): Total Momentum P = ${formatNum(col.pInitial, 1)} kg·m/s`
            : `After Collision (e = ${formatNum(collisionRestitution, 1)}): Total Momentum P = ${formatNum(col.pFinal, 1)} kg·m/s`,
          '#0F172A',
          'center',
        );
        drawBadge(ctx, c1X, trackY - 52, `v₁ = ${formatNum(v1Now, 2)} m/s`, '#2563EB', 'center');
        drawBadge(ctx, c2X, trackY + 46, `v₂ = ${formatNum(v2Now, 2)} m/s`, '#DC2626', 'center');
      }

      const barBoxY = h - 98;
      ctx.fillStyle = '#F8FAFC';
      ctx.strokeStyle = '#E2E8F0';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(22, barBoxY, w - 44, 84, 10);
      ctx.fill();
      ctx.stroke();

      const p1Now = mass1Kg * v1Now;
      const p2Now = mass2Kg * v2Now;
      ctx.fillStyle = '#0F172A';
      ctx.font = '700 11px ui-sans-serif, system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(
        `Conservation of Momentum (Sec 5.7): p₁ = ${formatNum(p1Now, 1)}   +   p₂ = ${formatNum(p2Now, 1)}   =   ${formatNum(p1Now + p2Now, 1)} kg·m/s`,
        centerX,
        barBoxY + 24,
      );

      const maxBarW = Math.max(100, w - 210);
      const maxP = Math.max(Math.abs(col.pInitial), Math.abs(p1Now), Math.abs(p2Now), 10);
      const drawBar = (y: number, label: string, val: number, color: string) => {
        ctx.fillStyle = '#475569';
        ctx.font = '600 11px ui-sans-serif, system-ui, sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText(label, 38, y + 6);
        ctx.fillStyle = '#E2E8F0';
        ctx.beginPath();
        ctx.roundRect(114, y - 1, maxBarW, 12, 4);
        ctx.fill();
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.roundRect(114, y - 1, Math.max(4, (Math.abs(val) / maxP) * maxBarW), 12, 4);
        ctx.fill();
      };
      drawBar(barBoxY + 44, 'P_total', p1Now + p2Now, '#059669');
      drawBar(barBoxY + 64, 'p₂ (target)', p2Now, '#DC2626');
      return;
    }

    const tPush = 0.6;
    const isPushing = tNow <= tPush;
    const activeT = Math.min(tNow, tPush);
    const pair = thirdLawPair(mass1Kg, mass2Kg, -pushForceN, tPush);

    // Kinematic separation from initial touching contact at center
    const calcPos = (accel: number, vFinal: number) => {
      if (tNow <= tPush) return 0.5 * accel * tNow * tNow;
      const xEndPush = 0.5 * accel * tPush * tPush;
      return xEndPush + vFinal * (tNow - tPush);
    };

    const v1Final = pair.a1 * tPush;
    const v2Final = pair.a2 * tPush;
    const x1M = calcPos(pair.a1, v1Final); // <= 0
    const x2M = calcPos(pair.a2, v2Final); // >= 0

    const iceY = h * 0.52;
    const centerX = w * 0.5;
    const maxOffset = Math.max(Math.abs(x1M), Math.abs(x2M), 1.6);
    const pxPerM = Math.min(55, (w * 0.36) / maxOffset) * zoom;

    if (showGrid) {
      drawCartesianGrid(ctx, w, h * 0.7, centerX, iceY, 36 * zoom, true, false);
    }

    // Ice surface
    ctx.strokeStyle = '#94A3B8';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(24, iceY + 26);
    ctx.lineTo(w - 24, iceY + 26);
    ctx.stroke();

    const w1 = Math.max(38, Math.min(72, 30 + Math.cbrt(mass1Kg) * 9));
    const w2 = Math.max(38, Math.min(72, 30 + Math.cbrt(mass2Kg) * 9));
    const h1 = 44;
    const h2 = 44;

    const c1X = Math.max(46, centerX - w1 / 2 - 4 + x1M * pxPerM);
    const c2X = Math.min(w - 46, centerX + w2 / 2 + 4 + x2M * pxPerM);

    // Draw Skater / Block 1 (Blue, left)
    ctx.fillStyle = '#2563EB';
    ctx.beginPath();
    ctx.roundRect(c1X - w1 / 2, iceY - h1 / 2, w1, h1, 6);
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 11px ui-sans-serif, system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(`m₁=${formatNum(mass1Kg, 0)}kg`, c1X, iceY);

    // Draw Skater / Block 2 (Red, right)
    ctx.fillStyle = '#DC2626';
    ctx.beginPath();
    ctx.roundRect(c2X - w2 / 2, iceY - h2 / 2, w2, h2, 6);
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.fillText(`m₂=${formatNum(mass2Kg, 0)}kg`, c2X, iceY);

    // Equal-length opposite interaction forces F1,2 and F2,1 during push (or ghost dashed afterward)
    const fArrowLen = Math.max(34, Math.min(76, pushForceN * 0.28));
    drawArrow(ctx, c1X, iceY - 36, c1X - fArrowLen, iceY - 36, '#2563EB', isPushing ? 3 : 1.6, !isPushing);
    drawArrow(ctx, c2X, iceY - 36, c2X + fArrowLen, iceY - 36, '#DC2626', isPushing ? 3 : 1.6, !isPushing);

    if (showLabels) {
      drawBadge(
        ctx,
        c1X - fArrowLen * 0.5,
        iceY - 56,
        `F₁,₂ = −${formatNum(pushForceN, 0)} N`,
        '#2563EB',
        'center',
      );
      drawBadge(
        ctx,
        c2X + fArrowLen * 0.5,
        iceY - 56,
        `F₂,₁ = +${formatNum(pushForceN, 0)} N`,
        '#DC2626',
        'center',
      );
    }

    // Unequal acceleration / velocity vectors below blocks
    if (showComponents) {
      const maxA = Math.max(Math.abs(pair.a1), Math.abs(pair.a2), 1);
      const a1Len = Math.max(14, (Math.abs(pair.a1) / maxA) * 62);
      const a2Len = Math.max(14, (Math.abs(pair.a2) / maxA) * 62);
      drawArrow(ctx, c1X, iceY + 42, c1X - a1Len, iceY + 42, '#1D4ED8', 2.2);
      drawArrow(ctx, c2X, iceY + 42, c2X + a2Len, iceY + 42, '#B91C1C', 2.2);
      if (showLabels) {
        drawBadge(ctx, c1X, iceY + 62, `a₁ = ${formatNum(pair.a1, 2)} m/s²`, '#1D4ED8', 'center');
        drawBadge(ctx, c2X, iceY + 62, `a₂ = +${formatNum(pair.a2, 2)} m/s²`, '#B91C1C', 'center');
      }
    }

    // Top status badge
    if (showLabels) {
      drawBadge(
        ctx,
        centerX,
        24,
        isPushing
          ? `Mutual Push Active (t = ${formatNum(activeT, 2)} / ${tPush} s): |F₁,₂| = |F₂,₁|`
          : `Coasting After Push (t = ${formatNum(tNow, 2)} s): p₁ + p₂ = 0`,
        '#0F172A',
        'center',
      );
    }

    // Bottom Zero-Sum Momentum Balance Panel
    const barBoxY = h - 98;
    ctx.fillStyle = '#F8FAFC';
    ctx.strokeStyle = '#E2E8F0';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.roundRect(22, barBoxY, w - 44, 84, 10);
    ctx.fill();
    ctx.stroke();

    const pNow1 = mass1Kg * (isPushing ? pair.a1 * tNow : v1Final);
    const pNow2 = mass2Kg * (isPushing ? pair.a2 * tNow : v2Final);
    const maxMom = Math.max(Math.abs(pair.deltaP1), 10);
    const halfBar = Math.max(60, (w - 140) * 0.44);

    ctx.fillStyle = '#0F172A';
    ctx.font = '700 11px ui-sans-serif, system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(
      `Zero-Sum Momentum: p₁ = ${formatNum(pNow1, 1)} kg·m/s   |   p₂ = +${formatNum(pNow2, 1)} kg·m/s   |   Σp = 0`,
      centerX,
      barBoxY + 22,
    );

    const midBarY = barBoxY + 50;
    ctx.strokeStyle = '#94A3B8';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(centerX, midBarY - 12);
    ctx.lineTo(centerX, midBarY + 14);
    ctx.stroke();

    const len1 = (Math.abs(pNow1) / maxMom) * halfBar;
    const len2 = (Math.abs(pNow2) / maxMom) * halfBar;
    ctx.fillStyle = '#2563EB';
    ctx.beginPath();
    ctx.roundRect(centerX - len1, midBarY - 6, len1, 14, 3);
    ctx.fill();
    ctx.fillStyle = '#DC2626';
    ctx.beginPath();
    ctx.roundRect(centerX, midBarY - 6, len2, 14, 3);
    ctx.fill();
  }, [
    mode,
    containerWidth,
    canvasHeight,
    tNow,
    forceMassSubMode,
    stdMassKg,
    appliedForceN,
    unknownMassKg,
    f1Mag,
    f1AngleDeg,
    f2Mag,
    f2AngleDeg,
    equilibriumEnabled,
    puckMassKg,
    trainV0,
    trainAccel,
    impulseSubMode,
    pulseShape,
    pulsePeakN,
    pulseDurationS,
    cartMassKg,
    cartV0,
    constraintGeometry,
    inclineDeg,
    muK,
    appliedUpForceN,
    coupledM1Kg,
    coupledM2Kg,
    coupledDriveN,
    gasMoleculeCount,
    gasSpeedX,
    gasBoxLengthM,
    thirdLawSubMode,
    mass1Kg,
    mass2Kg,
    pushForceN,
    collisionV1i,
    collisionRestitution,
    showGrid,
    showAxisLabels,
    showLabels,
    showComponents,
    showResultant,
    zoom,
  ]);

  return (
    <div ref={containerRef} className="relative w-full">
      <canvas
        ref={canvasRef}
        aria-label={ariaLabel}
        style={{ width: containerWidth, height: canvasHeight }}
        className="block w-full rounded-lg bg-white"
      />
    </div>
  );
}
