import { useEffect, useRef, useState } from 'react';
import {
  compositeBodyInertia,
  discreteInertiaAndGyration,
  diskIntegralApproximation,
  inertiaTensorAndPrincipal,
  parallelAxisInertia,
  rodIntegralApproximation,
  standardShapeInertia,
  type StandardInertiaShape,
} from '../../services/physics/momentOfInertiaMath';
import { formatNum } from '../../services/physics/vectorMath';

export type MomentOfInertiaCanvasMode =
  | 'inertia-discrete-continuous'
  | 'inertia-theorems-shapes'
  | 'inertia-composite-bodies'
  | 'inertia-products-tensor';

interface MomentOfInertiaCanvasProps {
  mode: MomentOfInertiaCanvasMode;
  tNow: number;
  // Mode 1: Discrete, Gyration & Continuous Integrals
  discSubMode: 'discrete-gyration' | 'continuous-riemann';
  contShape: 'rod' | 'disk';
  mass1: number;
  r1: number;
  mass2: number;
  r2: number;
  axisShiftX: number;
  contMass: number;
  contSpan: number;
  rodAxisFrac: number;
  nBins: number;
  // Mode 2: Parallel/Perpendicular Theorems & Shape Library
  theoremSubMode: 'parallel-perp' | 'shape-library';
  parShape: 'disk-axis' | 'rod-center' | 'solid-sphere' | 'ring-axis';
  parMass: number;
  parRadius: number;
  parOffsetD: number;
  laminaA: number;
  laminaB: number;
  selectedShape: StandardInertiaShape;
  raceInclineDeg: number;
  // Mode 3: Composite Bodies
  compPreset: 'plate-hole' | 'barbell' | 't-beam';
  compMainMass: number;
  compMainSize: number;
  holeRadiusRatio: number;
  holeOffsetRatio: number;
  barEndMass: number;
  // Mode 4: Products of Inertia & Inertia Tensor
  weightMass: number;
  weightX: number;
  weightY: number;
  weightZ: number;
  balancedPair: boolean;
  omegaZ: number;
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
  let rx = x - w / 2;
  if (align === 'left') rx = x - 4;
  if (align === 'right') rx = x - w + 4;
  ctx.fillStyle = 'rgba(255, 255, 255, 0.92)';
  ctx.fillRect(rx, y - 9, w, 18);
  ctx.fillStyle = color;
  ctx.fillText(text, x, y);
  ctx.restore();
}

function drawCartesianGrid(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  ox: number,
  oy: number,
  scale: number,
  showGrid: boolean,
  showAxisLabels: boolean,
) {
  if (showGrid) {
    ctx.save();
    ctx.strokeStyle = '#E2E8F0';
    ctx.lineWidth = 1;
    const step = Math.max(18, scale);
    for (let x = ox % step; x < w; x += step) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (let y = oy % step; y < h; y += step) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }
    ctx.restore();
  }

  ctx.save();
  ctx.strokeStyle = '#94A3B8';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(14, oy);
  ctx.lineTo(w - 14, oy);
  ctx.moveTo(ox, 14);
  ctx.lineTo(ox, h - 14);
  ctx.stroke();
  if (showAxisLabels) {
    ctx.fillStyle = '#475569';
    ctx.font = '600 11px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.fillText('x (m)', w - 38, oy - 8);
    ctx.fillText('y (m)', ox + 8, 22);
  }
  ctx.restore();
}

export function MomentOfInertiaCanvas(props: MomentOfInertiaCanvasProps) {
  const {
    mode,
    tNow,
    discSubMode,
    contShape,
    mass1,
    r1,
    mass2,
    r2,
    axisShiftX,
    contMass,
    contSpan,
    rodAxisFrac,
    nBins,
    theoremSubMode,
    parShape,
    parMass,
    parRadius,
    parOffsetD,
    laminaA,
    laminaB,
    raceInclineDeg,
    compPreset,
    compMainMass,
    compMainSize,
    holeRadiusRatio,
    holeOffsetRatio,
    barEndMass,
    weightMass,
    weightX,
    weightY,
    weightZ,
    balancedPair,
    omegaZ,
    showGrid,
    showAxisLabels,
    showLabels,
    showComponents,
    zoom,
    ariaLabel,
  } = props;

  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [size, setSize] = useState({ width: 700, height: 480 });

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const ro = new ResizeObserver((entries) => {
      const rect = entries[0]?.contentRect;
      if (rect && rect.width > 0 && rect.height > 0) {
        setSize({ width: rect.width, height: rect.height });
      }
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const W = size.width;
    const H = size.height;
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, W, H);

    // =========================================================
    // MODE 1: DISCRETE & GYRATION OR CONTINUOUS RIEMANN INTEGRAL
    // =========================================================
    if (mode === 'inertia-discrete-continuous') {
      if (discSubMode === 'discrete-gyration') {
        const plotW = W * 0.56;
        const ox = plotW * 0.5;
        const oy = H * 0.52;
        const scale = 52 * zoom;

        ctx.save();
        ctx.beginPath();
        ctx.rect(0, 0, plotW, H);
        ctx.clip();
        drawCartesianGrid(ctx, plotW, H, ox, oy, scale, showGrid, showAxisLabels);

        const particles = [
          { m: mass1, x: -r1, y: 0, color: '#2563EB', name: 'm₁' },
          { m: mass2, x: r2, y: 0, color: '#059669', name: 'm₂' },
        ];
        const res = discreteInertiaAndGyration(particles, axisShiftX, 0);
        const pivotPx = ox + axisShiftX * scale;
        const p1Px = ox - r1 * scale;
        const p2Px = ox + r2 * scale;

        // Radius of gyration dashed circle centered at pivot
        const kPx = res.radiusOfGyration * scale;
        if (kPx > 4) {
          ctx.strokeStyle = '#D97706';
          ctx.lineWidth = 2.4;
          ctx.setLineDash([6, 4]);
          ctx.beginPath();
          ctx.arc(pivotPx, oy, kPx, 0, Math.PI * 2);
          ctx.stroke();
          ctx.setLineDash([]);
          drawArrow(ctx, pivotPx, oy, pivotPx, oy - kPx, '#D97706', 2);
          if (showLabels) {
            drawTag(ctx, `k = ${formatNum(res.radiusOfGyration, 2)} m`, pivotPx + 8, oy - kPx * 0.55, '#B45309', 'left');
          }
        }

        // Rigid light rod connecting m1 and m2
        ctx.strokeStyle = '#64748B';
        ctx.lineWidth = 6;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(Math.min(p1Px, pivotPx), oy);
        ctx.lineTo(Math.max(p2Px, pivotPx), oy);
        ctx.stroke();

        // Rotation sweep preview when animating
        const theta = tNow * 1.4;
        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          const dxM = p.x - axisShiftX;
          const px = pivotPx + dxM * scale * Math.cos(theta);
          const py = oy - dxM * scale * Math.sin(theta);

          // Orbit ring
          ctx.strokeStyle = i === 0 ? 'rgba(37, 99, 235, 0.25)' : 'rgba(5, 150, 105, 0.25)';
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.arc(pivotPx, oy, Math.abs(dxM) * scale, 0, Math.PI * 2);
          ctx.stroke();

          ctx.strokeStyle = p.color;
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          ctx.moveTo(pivotPx, oy);
          ctx.lineTo(px, py);
          ctx.stroke();

          const radPx = 8 + Math.sqrt(p.m) * 4;
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(px, py, radPx, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = '#FFFFFF';
          ctx.lineWidth = 2;
          ctx.stroke();

          if (showLabels) {
            drawTag(ctx, `${p.name} = ${formatNum(p.m, 1)} kg`, px, py - radPx - 12, p.color);
          }
        }

        // Axis pin
        ctx.fillStyle = '#DC2626';
        ctx.beginPath();
        ctx.arc(pivotPx, oy, 6, 0, Math.PI * 2);
        ctx.fill();
        if (showLabels) {
          drawTag(ctx, `Axis (${formatNum(axisShiftX, 2)} m)`, pivotPx, oy + 20, '#DC2626');
        }
        ctx.restore();

        // Right Contribution Panel
        const rx = plotW + 10;
        const rw = W - rx - 14;
        ctx.fillStyle = '#F8FAFC';
        ctx.strokeStyle = '#CBD5E1';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.roundRect(rx, 16, rw, H - 32, 10);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#0F172A';
        ctx.font = '700 11px "Plus Jakarta Sans", system-ui, sans-serif';
        ctx.fillText('Inertia Breakdown (I = Σ mᵢrᵢ²)', rx + 12, 38);

        const maxVal = Math.max(0.5, res.inertia, res.terms[0].contribution, res.terms[1].contribution);
        const bars = [
          { label: `m₁ r₁²`, val: res.terms[0].contribution, color: '#2563EB' },
          { label: `m₂ r₂²`, val: res.terms[1].contribution, color: '#059669' },
          { label: `Total I = Mk²`, val: res.inertia, color: '#D97706' },
        ];
        bars.forEach((b, idx) => {
          const by = 64 + idx * 78;
          ctx.fillStyle = '#334155';
          ctx.font = '600 11px "Plus Jakarta Sans", system-ui, sans-serif';
          ctx.fillText(`${b.label}: ${formatNum(b.val, 2)} kg·m²`, rx + 12, by);
          ctx.fillStyle = '#E2E8F0';
          ctx.fillRect(rx + 12, by + 10, rw - 24, 18);
          ctx.fillStyle = b.color;
          ctx.fillRect(rx + 12, by + 10, ((rw - 24) * b.val) / maxVal, 18);
        });

        ctx.fillStyle = '#475569';
        ctx.font = '500 11px "Plus Jakarta Sans", system-ui, sans-serif';
        ctx.fillText(`M = ${formatNum(res.totalMass, 1)} kg`, rx + 12, H - 56);
        ctx.fillText(`k = √(I/M) = ${formatNum(res.radiusOfGyration, 2)} m`, rx + 12, H - 36);
        return;
      }

      // CONTINUOUS RIEMANN INTEGRAL SUBMODE
      if (contShape === 'rod') {
        const res = rodIntegralApproximation(contMass, contSpan, rodAxisFrac, nBins);
        const padL = 44;
        const padR = 26;
        const rodW = W - padL - padR;
        const rodY = 76;
        const rodH = 34;

        // Title
        ctx.fillStyle = '#0F172A';
        ctx.font = '700 12px "Plus Jakarta Sans", system-ui, sans-serif';
        ctx.fillText(`Continuous Rod Slices (N = ${nBins} elements Δx)`, padL, 26);

        // Draw Riemann slices of rod colored by r^2 weight
        const maxR2 = Math.max(0.01, ...res.bins.map((b) => b.r * b.r));
        res.bins.forEach((b, i) => {
          const sx = padL + (i / nBins) * rodW;
          const sw = rodW / nBins;
          const weight = (b.r * b.r) / maxR2;
          const red = Math.round(37 + weight * 185);
          const green = Math.round(99 + (1 - weight) * 80);
          const blue = Math.round(235 - weight * 190);
          ctx.fillStyle = `rgb(${red}, ${green}, ${blue})`;
          ctx.fillRect(sx, rodY, Math.max(1, sw - 0.8), rodH);
        });

        ctx.strokeStyle = '#1E293B';
        ctx.lineWidth = 1.6;
        ctx.strokeRect(padL, rodY, rodW, rodH);

        // Axis line at rodAxisFrac
        const axisPx = padL + rodAxisFrac * rodW;
        ctx.strokeStyle = '#DC2626';
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.moveTo(axisPx, rodY - 22);
        ctx.lineTo(axisPx, rodY + rodH + 22);
        ctx.stroke();
        drawTag(ctx, `Pivot u = ${formatNum(rodAxisFrac, 2)}L`, axisPx, rodY - 24, '#DC2626');

        // Lower curve: Integrand r^2 * lambda vs position x
        const gx = padL;
        const gy = 176;
        const gw = W - padL - padR;
        const gh = H - gy - 44;
        ctx.fillStyle = '#F8FAFC';
        ctx.strokeStyle = '#CBD5E1';
        ctx.fillRect(gx, gy, gw, gh);
        ctx.strokeRect(gx, gy, gw, gh);

        const lambda = contMass / contSpan;
        const maxY = Math.max(0.1, lambda * maxR2);

        // Shaded Riemann bars on integrand graph
        res.bins.forEach((b, i) => {
          const bx = gx + (i / nBins) * gw;
          const bw = gw / nBins;
          const val = lambda * b.r * b.r;
          const bh = (val / maxY) * (gh - 28);
          ctx.fillStyle = 'rgba(37, 99, 235, 0.25)';
          ctx.strokeStyle = 'rgba(37, 99, 235, 0.65)';
          ctx.lineWidth = 1;
          ctx.fillRect(bx, gy + gh - 12 - bh, Math.max(1, bw - 0.5), bh);
          if (nBins <= 30) ctx.strokeRect(bx, gy + gh - 12 - bh, Math.max(1, bw - 0.5), bh);
        });

        // Smooth exact parabola r^2 * lambda
        ctx.strokeStyle = '#DC2626';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        for (let k = 0; k <= 120; k++) {
          const u = k / 120;
          const r = (u - rodAxisFrac) * contSpan;
          const val = lambda * r * r;
          const px = gx + u * gw;
          const py = gy + gh - 12 - (val / maxY) * (gh - 28);
          if (k === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.stroke();

        ctx.fillStyle = '#0F172A';
        ctx.font = '700 11px "Plus Jakarta Sans", system-ui, sans-serif';
        ctx.fillText('Integrand λ r² (kg·m) — Area under curve = Exact I', gx + 10, gy + 18);
        ctx.fillStyle = '#475569';
        ctx.font = '600 11px "Plus Jakarta Sans", system-ui, sans-serif';
        ctx.fillText(
          `Riemann Σ rᵢ²Δm = ${formatNum(res.riemannI, 3)} kg·m²  |  Exact ∫ r²dm = ${formatNum(res.exactI, 3)} kg·m²  (Err ${formatNum(res.relErrorPct, 2)}%)`,
          gx,
          H - 18,
        );
        return;
      }

      // CONTINUOUS DISK ANNULAR RINGS
      const dRes = diskIntegralApproximation(contMass, contSpan, nBins);
      const cx = W * 0.31;
      const cy = H * 0.52;
      const maxPixR = Math.min(W * 0.24, H * 0.38) * zoom;

      // Draw annular rings outside-in
      for (let i = nBins - 1; i >= 0; i--) {
        const rOut = ((i + 1) / nBins) * maxPixR;
        const w = (i + 0.5) / nBins;
        const shade = w * w;
        ctx.fillStyle = `rgba(37, 99, 235, ${0.14 + 0.65 * shade})`;
        ctx.strokeStyle = 'rgba(30, 64, 175, 0.55)';
        ctx.lineWidth = nBins > 24 ? 0.6 : 1.1;
        ctx.beginPath();
        ctx.arc(cx, cy, rOut, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
      ctx.fillStyle = '#DC2626';
      ctx.beginPath();
      ctx.arc(cx, cy, 4.5, 0, Math.PI * 2);
      ctx.fill();
      if (showLabels) {
        drawTag(ctx, `R = ${formatNum(contSpan, 2)} m`, cx + maxPixR * 0.45, cy - 16, '#1E40AF');
      }

      // Right integrand graph r^3 * (2*M/R^2)
      const gx = W * 0.59;
      const gy = 48;
      const gw = W * 0.37;
      const gh = H - 104;
      ctx.fillStyle = '#F8FAFC';
      ctx.strokeStyle = '#CBD5E1';
      ctx.fillRect(gx, gy, gw, gh);
      ctx.strokeRect(gx, gy, gw, gh);

      const maxD = Math.max(0.1, ...dRes.rings.map((ring) => ring.di));
      dRes.rings.forEach((ring, i) => {
        const bx = gx + (i / nBins) * gw;
        const bw = gw / nBins;
        const bh = (ring.di / maxD) * (gh - 34);
        ctx.fillStyle = 'rgba(37, 99, 235, 0.35)';
        ctx.fillRect(bx, gy + gh - 12 - bh, Math.max(1, bw - 0.5), bh);
      });
      ctx.fillStyle = '#0F172A';
      ctx.font = '700 11px "Plus Jakarta Sans", system-ui, sans-serif';
      ctx.fillText(`Ring Contributions ΔIᵢ`, gx + 10, gy + 18);
      ctx.fillStyle = '#334155';
      ctx.font = '600 10.5px "Plus Jakarta Sans", system-ui, sans-serif';
      ctx.fillText(`Exact ½MR² = ${formatNum(dRes.exactI, 3)} kg·m²`, gx + 10, H - 28);
      ctx.fillText(`Riemann Sum = ${formatNum(dRes.riemannI, 3)} kg·m²`, gx + 10, H - 12);
      return;
    }

    // =========================================================
    // MODE 2: PARALLEL/PERPENDICULAR THEOREMS & SHAPE RACE
    // =========================================================
    if (mode === 'inertia-theorems-shapes') {
      if (theoremSubMode === 'parallel-perp') {
        const parRes = standardShapeInertia(parShape, parMass, parRadius, 0, parOffsetD);
        const steiner = parallelAxisInertia(parRes.iCm, parMass, parOffsetD);

        // Top Left: Body + CM axis + Shifted parallel axis
        const cx = W * 0.25;
        const cy = H * 0.36;
        const rPx = Math.min(72, 48 * parRadius) * zoom;

        ctx.fillStyle = '#F8FAFC';
        ctx.strokeStyle = '#CBD5E1';
        ctx.beginPath();
        ctx.roundRect(14, 14, W * 0.48, H * 0.62, 10);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#0F172A';
        ctx.font = '700 11px "Plus Jakarta Sans", system-ui, sans-serif';
        ctx.fillText('Parallel-Axis: I = I_CM + M d²', 24, 34);

        if (parShape === 'rod-center') {
          ctx.fillStyle = '#DBEAFE';
          ctx.strokeStyle = '#2563EB';
          ctx.lineWidth = 2;
          ctx.fillRect(cx - rPx * 1.4, cy - 10, rPx * 2.8, 20);
          ctx.strokeRect(cx - rPx * 1.4, cy - 10, rPx * 2.8, 20);
        } else {
          ctx.fillStyle = parShape === 'ring-axis' ? 'transparent' : '#DBEAFE';
          ctx.strokeStyle = '#2563EB';
          ctx.lineWidth = parShape === 'ring-axis' ? 8 : 2.2;
          ctx.beginPath();
          ctx.arc(cx, cy, rPx, 0, Math.PI * 2);
          if (parShape !== 'ring-axis') ctx.fill();
          ctx.stroke();
        }

        // CM green axis
        ctx.strokeStyle = '#059669';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(cx, cy - rPx - 20);
        ctx.lineTo(cx, cy + rPx + 20);
        ctx.stroke();
        ctx.fillStyle = '#059669';
        ctx.beginPath();
        ctx.arc(cx, cy, 4.5, 0, Math.PI * 2);
        ctx.fill();

        // Shifted red axis at d
        const shiftPx = (parOffsetD / Math.max(0.2, parRadius)) * rPx;
        const axPx = cx + shiftPx;
        ctx.strokeStyle = '#DC2626';
        ctx.lineWidth = 2.4;
        ctx.setLineDash([5, 3]);
        ctx.beginPath();
        ctx.moveTo(axPx, cy - rPx - 20);
        ctx.lineTo(axPx, cy + rPx + 20);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = '#DC2626';
        ctx.beginPath();
        ctx.arc(axPx, cy, 4.5, 0, Math.PI * 2);
        ctx.fill();

        if (Math.abs(shiftPx) > 8) {
          drawArrow(ctx, cx, cy, axPx, cy, '#0F172A', 2);
          if (showLabels) drawTag(ctx, `d = ${formatNum(parOffsetD, 2)} m`, (cx + axPx) / 2, cy - 14, '#0F172A');
        }

        // Bottom Left: Perpendicular-axis lamina verification card
        const bx = 14;
        const by = H * 0.68;
        const bw = W * 0.48;
        const bh = H * 0.28;
        ctx.fillStyle = '#EFF6FF';
        ctx.strokeStyle = '#93C5FD';
        ctx.beginPath();
        ctx.roundRect(bx, by, bw, bh, 10);
        ctx.fill();
        ctx.stroke();

        const ixLam = (1 / 12) * parMass * laminaB * laminaB;
        const iyLam = (1 / 12) * parMass * laminaA * laminaA;
        const izLam = ixLam + iyLam;
        ctx.fillStyle = '#1E40AF';
        ctx.font = '700 11px "Plus Jakarta Sans", system-ui, sans-serif';
        ctx.fillText('Perpendicular-Axis (Plate a × b)', bx + 12, by + 22);
        ctx.fillStyle = '#0F172A';
        ctx.font = '600 10.5px monospace';
        ctx.fillText(`I_x = Mb²/12 = ${formatNum(ixLam, 3)} kg·m²`, bx + 12, by + 46);
        ctx.fillText(`I_y = Ma²/12 = ${formatNum(iyLam, 3)} kg·m²`, bx + 12, by + 66);
        ctx.fillStyle = '#DC2626';
        ctx.fillText(`I_z = I_x + I_y = ${formatNum(izLam, 3)} kg·m²`, bx + 12, by + 88);

        // Right Plot: Parabolic I(d) = Icm + M d^2
        const gx = W * 0.52;
        const gy = 14;
        const gw = W * 0.46;
        const gh = H - 28;
        ctx.fillStyle = '#F8FAFC';
        ctx.strokeStyle = '#CBD5E1';
        ctx.beginPath();
        ctx.roundRect(gx, gy, gw, gh, 10);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#0F172A';
        ctx.font = '700 11px "Plus Jakarta Sans", system-ui, sans-serif';
        ctx.fillText('Steiner Parabola: I_CM + M d²', gx + 12, gy + 24);

        const maxD = 2.0;
        const maxI = Math.max(0.5, parRes.iCm + parMass * maxD * maxD);
        const px0 = gx + 36;
        const py0 = gy + gh - 38;
        const pw = gw - 56;
        const ph = gh - 84;

        ctx.strokeStyle = '#94A3B8';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(px0, py0);
        ctx.lineTo(px0 + pw, py0);
        ctx.moveTo(px0, py0);
        ctx.lineTo(px0, py0 - ph);
        ctx.stroke();

        // Shade I_CM baseline
        const cmY = py0 - (parRes.iCm / maxI) * ph;
        ctx.strokeStyle = '#059669';
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.moveTo(px0, cmY);
        ctx.lineTo(px0 + pw, cmY);
        ctx.stroke();
        ctx.setLineDash([]);

        // Parabola curve
        ctx.strokeStyle = '#2563EB';
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        for (let k = 0; k <= 80; k++) {
          const dVal = (k / 80) * maxD;
          const iVal = parRes.iCm + parMass * dVal * dVal;
          const x = px0 + (dVal / maxD) * pw;
          const y = py0 - (iVal / maxI) * ph;
          if (k === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();

        // Active marker
        const curX = px0 + (Math.min(maxD, parOffsetD) / maxD) * pw;
        const curY = py0 - (steiner.iParallel / maxI) * ph;
        ctx.fillStyle = '#DC2626';
        ctx.beginPath();
        ctx.arc(curX, curY, 6, 0, Math.PI * 2);
        ctx.fill();
        drawTag(ctx, `I = ${formatNum(steiner.iParallel, 2)}`, Math.min(curX, px0 + pw - 36), curY - 16, '#DC2626');
        ctx.fillStyle = '#475569';
        ctx.font = '600 10.5px "Plus Jakarta Sans", system-ui, sans-serif';
        ctx.fillText('Offset d (m)', px0 + pw * 0.42, py0 + 20);
        return;
      }

      // SHAPE LIBRARY & ROLLING INCLINE RACE
      const racers: { shape: StandardInertiaShape; label: string; color: string; c: number }[] = [
        { shape: 'solid-sphere', label: 'Solid Sphere (2/5)', color: '#059669', c: 0.4 },
        { shape: 'disk-axis', label: 'Solid Disk / Cyl (1/2)', color: '#2563EB', c: 0.5 },
        { shape: 'spherical-shell', label: 'Spherical Shell (2/3)', color: '#D97706', c: 2 / 3 },
        { shape: 'ring-axis', label: 'Thin Ring / Hoop (1)', color: '#DC2626', c: 1.0 },
      ];

      const radTheta = (raceInclineDeg * Math.PI) / 180;
      const g = 9.8;
      const laneH = (H - 48) / racers.length;
      const trackLenPx = W * 0.48;
      const startX = 36;

      ctx.fillStyle = '#0F172A';
      ctx.font = '700 11.5px "Plus Jakarta Sans", system-ui, sans-serif';
      ctx.fillText(`Downhill Rolling Race (θ = ${formatNum(raceInclineDeg, 0)}°, a = g sinθ / (1 + c))`, 20, 24);

      racers.forEach((r, idx) => {
        const yBase = 48 + idx * laneH;
        const slopeDrop = Math.tan(radTheta) * trackLenPx * 0.28;
        const x1 = startX;
        const y1 = yBase + 22;
        const x2 = startX + trackLenPx;
        const y2 = y1 + slopeDrop;

        // Ramp line
        ctx.strokeStyle = '#94A3B8';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();

        // Position along ramp at tNow
        const accel = (g * Math.sin(radTheta)) / (1 + r.c);
        const sMeters = 0.5 * accel * tNow * tNow;
        const sFrac = Math.min(1, sMeters / 10); // 10 m ramp
        const radPx = 15;
        const nx = -Math.sin(radTheta);
        const ny = -Math.cos(radTheta);
        const px = x1 + sFrac * (x2 - x1) + nx * radPx;
        const py = y1 + sFrac * (y2 - y1) + ny * radPx;

        // Wheel / sphere
        ctx.save();
        ctx.translate(px, py);
        ctx.rotate((sMeters / 0.25) % (Math.PI * 2));
        ctx.fillStyle = r.shape === 'ring-axis' ? 'transparent' : r.color + '26';
        ctx.strokeStyle = r.color;
        ctx.lineWidth = r.shape === 'ring-axis' ? 4 : 2.2;
        ctx.beginPath();
        ctx.arc(0, 0, radPx, 0, Math.PI * 2);
        if (r.shape !== 'ring-axis') ctx.fill();
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(radPx - 2, 0);
        ctx.stroke();
        ctx.restore();

        // Right bar stats
        const rx = W * 0.58;
        const barW = W * 0.38;
        ctx.fillStyle = r.color;
        ctx.font = '700 11px "Plus Jakarta Sans", system-ui, sans-serif';
        ctx.fillText(r.label, rx, yBase + 24);
        ctx.fillStyle = '#E2E8F0';
        ctx.fillRect(rx, yBase + 32, barW, 12);
        ctx.fillStyle = r.color;
        ctx.fillRect(rx, yBase + 32, Math.min(1, sFrac) * barW, 12);
        ctx.fillStyle = '#475569';
        ctx.font = '600 10px monospace';
        ctx.fillText(`a = ${formatNum(accel, 2)} m/s²  d = ${formatNum(Math.min(10, sMeters), 2)} m`, rx, yBase + 58);
      });
      return;
    }

    // =========================================================
    // MODE 3: COMPOSITE BODIES & SUBTRACTED HOLES
    // =========================================================
    if (mode === 'inertia-composite-bodies') {
      const plotW = W * 0.53;
      const ox = plotW * 0.5;
      const oy = H * 0.52;
      const scale = 60 * zoom;

      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 0, plotW, H);
      ctx.clip();
      drawCartesianGrid(ctx, plotW, H, ox, oy, scale, showGrid, showAxisLabels);

      let parts: { label: string; mass: number; xCm: number; yCm: number; iCm: number }[] = [];
      if (compPreset === 'plate-hole') {
        const R = compMainSize;
        const rHole = R * holeRadiusRatio;
        const dHole = R * holeOffsetRatio;
        const mHole = compMainMass * holeRadiusRatio * holeRadiusRatio;
        parts = [
          { label: 'Full Disk', mass: compMainMass, xCm: 0, yCm: 0, iCm: 0.5 * compMainMass * R * R },
          { label: 'Circular Cutout', mass: -mHole, xCm: dHole, yCm: 0, iCm: -0.5 * mHole * rHole * rHole },
        ];
        // Draw solid disk and cutout hole
        ctx.fillStyle = 'rgba(37, 99, 235, 0.22)';
        ctx.strokeStyle = '#2563EB';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.arc(ox, oy, R * scale, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#FFFFFF';
        ctx.strokeStyle = '#DC2626';
        ctx.lineWidth = 2.2;
        ctx.setLineDash([5, 3]);
        ctx.beginPath();
        ctx.arc(ox + dHole * scale, oy, rHole * scale, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.setLineDash([]);
      } else if (compPreset === 'barbell') {
        const L = compMainSize * 1.4;
        const rSph = 0.22;
        const iRod = (1 / 12) * compMainMass * L * L;
        const iSph = 0.4 * barEndMass * rSph * rSph;
        parts = [
          { label: 'Central Rod', mass: compMainMass, xCm: 0, yCm: 0, iCm: iRod },
          { label: 'Left Sphere', mass: barEndMass, xCm: -L / 2, yCm: 0, iCm: iSph },
          { label: 'Right Sphere', mass: barEndMass, xCm: L / 2, yCm: 0, iCm: iSph },
        ];
        ctx.fillStyle = '#CBD5E1';
        ctx.strokeStyle = '#475569';
        ctx.lineWidth = 1.8;
        ctx.fillRect(ox - (L / 2) * scale, oy - 7, L * scale, 14);
        ctx.strokeRect(ox - (L / 2) * scale, oy - 7, L * scale, 14);

        [-L / 2, L / 2].forEach((sx) => {
          ctx.fillStyle = '#2563EB';
          ctx.beginPath();
          ctx.arc(ox + sx * scale, oy, 14 + barEndMass * 2, 0, Math.PI * 2);
          ctx.fill();
        });
      } else {
        // T-beam symmetric about x = 0: vertical stem + top flange
        const wStem = 0.3;
        const hStem = compMainSize;
        const wCap = compMainSize * 1.3;
        const hCap = 0.28;
        const mStem = compMainMass * 0.55;
        const mCap = compMainMass * 0.45;
        const yStem = -hCap / 2;
        const yCap = hStem / 2;
        parts = [
          { label: 'Vertical Web', mass: mStem, xCm: 0, yCm: yStem, iCm: (1 / 12) * mStem * (wStem * wStem + hStem * hStem) },
          { label: 'Top Flange', mass: mCap, xCm: 0, yCm: yCap, iCm: (1 / 12) * mCap * (wCap * wCap + hCap * hCap) },
        ];
        ctx.fillStyle = 'rgba(37, 99, 235, 0.25)';
        ctx.strokeStyle = '#2563EB';
        ctx.lineWidth = 2;
        ctx.fillRect(ox - (wStem / 2) * scale, oy - (yStem + hStem / 2) * scale, wStem * scale, hStem * scale);
        ctx.strokeRect(ox - (wStem / 2) * scale, oy - (yStem + hStem / 2) * scale, wStem * scale, hStem * scale);
        ctx.fillStyle = 'rgba(5, 150, 105, 0.25)';
        ctx.strokeStyle = '#059669';
        ctx.fillRect(ox - (wCap / 2) * scale, oy - (yCap + hCap / 2) * scale, wCap * scale, hCap * scale);
        ctx.strokeRect(ox - (wCap / 2) * scale, oy - (yCap + hCap / 2) * scale, wCap * scale, hCap * scale);
      }

      const comp = compositeBodyInertia(parts);
      // Origin marker + Shifted System CM marker
      ctx.fillStyle = '#0F172A';
      ctx.beginPath();
      ctx.arc(ox, oy, 4.5, 0, Math.PI * 2);
      ctx.fill();

      const cmPxX = ox + comp.xCmSys * scale;
      const cmPxY = oy - comp.yCmSys * scale;
      ctx.fillStyle = '#059669';
      ctx.beginPath();
      ctx.arc(cmPxX, cmPxY, 6, 0, Math.PI * 2);
      ctx.fill();
      if (showLabels) {
        drawTag(ctx, 'O (Axis)', ox, oy + 18, '#0F172A');
        drawTag(ctx, 'System CM', cmPxX, cmPxY - 16, '#059669');
      }
      ctx.restore();

      // Right breakdown table
      const rx = plotW + 10;
      const rw = W - rx - 14;
      ctx.fillStyle = '#F8FAFC';
      ctx.strokeStyle = '#CBD5E1';
      ctx.beginPath();
      ctx.roundRect(rx, 16, rw, H - 32, 10);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#0F172A';
      ctx.font = '700 11px "Plus Jakarta Sans", system-ui, sans-serif';
      ctx.fillText('Superposition Ledger', rx + 12, 38);

      parts.forEach((p, idx) => {
        const y = 66 + idx * 72;
        const col = p.mass < 0 ? '#DC2626' : '#1D4ED8';
        const iAxisPart = p.iCm + p.mass * (p.xCm * p.xCm + p.yCm * p.yCm);
        ctx.fillStyle = col;
        ctx.font = '700 10.5px "Plus Jakarta Sans", system-ui, sans-serif';
        ctx.fillText(`${p.label} (m = ${formatNum(p.mass, 2)} kg)`, rx + 12, y);
        ctx.fillStyle = '#334155';
        ctx.font = '600 10px monospace';
        ctx.fillText(`I_CM = ${formatNum(p.iCm, 2)}, md² = ${formatNum(p.mass * (p.xCm * p.xCm + p.yCm * p.yCm), 2)}`, rx + 12, y + 18);
        ctx.fillText(`Contrib: ${formatNum(iAxisPart, 2)} kg·m²`, rx + 12, y + 36);
      });

      ctx.strokeStyle = '#CBD5E1';
      ctx.beginPath();
      ctx.moveTo(rx + 12, H - 72);
      ctx.lineTo(rx + rw - 12, H - 72);
      ctx.stroke();
      ctx.fillStyle = '#0F172A';
      ctx.font = '700 11px monospace';
      ctx.fillText(`I_origin = ${formatNum(comp.iOrigin, 3)} kg·m²`, rx + 12, H - 50);
      ctx.fillStyle = '#059669';
      ctx.fillText(`I_CM,sys = ${formatNum(comp.iCmSys, 3)} kg·m²`, rx + 12, H - 30);
      return;
    }

    // =========================================================
    // MODE 4: PRODUCTS OF INERTIA & 3D INERTIA TENSOR WOBBLE
    // =========================================================
    const weights = [
      { m: weightMass, x: weightX, y: weightY, z: weightZ },
      { m: weightMass, x: -weightX, y: -weightY, z: -weightZ },
    ];
    if (balancedPair) {
      weights.push(
        { m: weightMass, x: -weightX, y: -weightY, z: weightZ },
        { m: weightMass, x: weightX, y: weightY, z: -weightZ },
      );
    }
    const tensor = inertiaTensorAndPrincipal(weights, { x: 0, y: 0, z: omegaZ });

    // 3D Oblique Projection on left 52% of canvas
    const viewW = W * 0.52;
    const cx = viewW * 0.5;
    const cy = H * 0.52;
    const scale3d = 62 * zoom;
    const spin = tNow * omegaZ * 0.35;

    const project3D = (x: number, y: number, z: number) => {
      // Rotate body about z-axis by spin
      const xr = x * Math.cos(spin) - y * Math.sin(spin);
      const yr = x * Math.sin(spin) + y * Math.cos(spin);
      const sx = cx + (xr * 0.88 - yr * 0.42) * scale3d;
      const sy = cy - (z * 0.92 - yr * 0.28) * scale3d;
      return { sx, sy };
    };

    // Coordinate axes
    const axX = project3D(1.8, 0, 0);
    const axY = project3D(0, 1.8, 0);
    const axZ = project3D(0, 0, 1.8);
    const negZ = project3D(0, 0, -1.6);

    ctx.strokeStyle = '#94A3B8';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(negZ.sx, negZ.sy);
    ctx.lineTo(axZ.sx, axZ.sy);
    ctx.stroke();
    drawArrow(ctx, cx, cy, axX.sx, axX.sy, '#94A3B8', 1.5);
    drawArrow(ctx, cx, cy, axY.sx, axY.sy, '#94A3B8', 1.5);
    if (showAxisLabels) {
      ctx.fillStyle = '#64748B';
      ctx.font = '600 10.5px "Plus Jakarta Sans", system-ui, sans-serif';
      ctx.fillText('x', axX.sx + 6, axX.sy);
      ctx.fillText('y', axY.sx + 6, axY.sy);
      ctx.fillText('z (shaft)', axZ.sx + 8, axZ.sy);
    }

    // Draw weights & connecting rigid struts
    weights.forEach((wPt, idx) => {
      const p = project3D(wPt.x, wPt.y, wPt.z);
      ctx.strokeStyle = '#475569';
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(p.sx, p.sy);
      ctx.stroke();

      ctx.fillStyle = idx < 2 ? '#DC2626' : '#059669';
      ctx.beginPath();
      ctx.arc(p.sx, p.sy, 8 + Math.sqrt(wPt.m) * 2.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 1.8;
      ctx.stroke();
    });

    // Spin vector omega along +z
    const wEnd = project3D(0, 0, 1.35);
    drawArrow(ctx, cx, cy, wEnd.sx, wEnd.sy, '#059669', 3);
    if (showLabels) drawTag(ctx, `ω = ${formatNum(omegaZ, 1)} k̂`, wEnd.sx - 12, wEnd.sy, '#047857', 'right');

    // Angular Momentum vector L = I * omega (normalized cleanly for arrow length)
    const lNorm = Math.max(0.01, Math.hypot(tensor.angularMomentum.x, tensor.angularMomentum.y, tensor.angularMomentum.z));
    const lScale = 1.35 / lNorm;
    const lEnd = project3D(
      tensor.angularMomentum.x * lScale,
      tensor.angularMomentum.y * lScale,
      tensor.angularMomentum.z * lScale,
    );
    drawArrow(ctx, cx, cy, lEnd.sx, lEnd.sy, '#2563EB', 3.2);
    if (showLabels) {
      drawTag(
        ctx,
        `L (tilt ${formatNum(tensor.misalignmentDeg, 1)}°)`,
        lEnd.sx + 10,
        lEnd.sy + 14,
        '#1D4ED8',
        'left',
      );
    }

    // Bearing wobble arc if misaligned
    if (showComponents && tensor.misalignmentDeg > 1.0) {
      drawArrow(ctx, wEnd.sx, wEnd.sy, lEnd.sx, lEnd.sy, '#D97706', 2, true);
    }

    // Right Panel: Live 3x3 Inertia Tensor Matrix
    const rx = viewW + 8;
    const rw = W - rx - 14;
    ctx.fillStyle = '#F8FAFC';
    ctx.strokeStyle = '#CBD5E1';
    ctx.beginPath();
    ctx.roundRect(rx, 16, rw, H - 32, 10);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#0F172A';
    ctx.font = '700 11px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.fillText('3×3 Inertia Tensor I (kg·m²)', rx + 12, 38);

    const rows = [
      [tensor.ixx, tensor.ixy, tensor.ixz],
      [tensor.ixy, tensor.iyy, tensor.iyz],
      [tensor.ixz, tensor.iyz, tensor.izz],
    ];
    rows.forEach((row, rIdx) => {
      row.forEach((val, cIdx) => {
        const bx = rx + 12 + cIdx * ((rw - 24) / 3);
        const by = 54 + rIdx * 44;
        const bw = (rw - 32) / 3;
        const isDiag = rIdx === cIdx;
        const isNonZeroOff = !isDiag && Math.abs(val) > 1e-3;
        ctx.fillStyle = isDiag ? '#DBEAFE' : isNonZeroOff ? '#FEF3C7' : '#FFFFFF';
        ctx.strokeStyle = isDiag ? '#93C5FD' : isNonZeroOff ? '#F59E0B' : '#E2E8F0';
        ctx.fillRect(bx, by, bw, 36);
        ctx.strokeRect(bx, by, bw, 36);

        ctx.fillStyle = isDiag ? '#1E40AF' : isNonZeroOff ? '#92400E' : '#64748B';
        ctx.font = '700 11px monospace';
        ctx.textAlign = 'center';
        ctx.fillText(formatNum(val, 2), bx + bw / 2, by + 22);
      });
    });
    ctx.textAlign = 'left';

    ctx.fillStyle = tensor.misalignmentDeg < 0.5 ? '#059669' : '#B45309';
    ctx.font = '700 10.5px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.fillText(
      tensor.misalignmentDeg < 0.5
        ? 'Balanced: Principal Axis (L ∥ ω)'
        : `Wobble Tilt: θ(L, ω) = ${formatNum(tensor.misalignmentDeg, 1)}°`,
      rx + 12,
      208,
    );

    ctx.fillStyle = '#334155';
    ctx.font = '600 10px monospace';
    ctx.fillText(`L = (${formatNum(tensor.angularMomentum.x, 1)}, ${formatNum(tensor.angularMomentum.y, 1)}, ${formatNum(tensor.angularMomentum.z, 1)})`, rx + 12, 238);
    ctx.fillText(`K_rot = ½ωᵀIω = ${formatNum(tensor.kineticEnergy, 1)} J`, rx + 12, 260);
    ctx.fillText(`2D Principal θ_p = ${formatNum(tensor.principal2DAngleDeg, 1)}°`, rx + 12, 282);
  }, [
    mode,
    tNow,
    discSubMode,
    contShape,
    mass1,
    r1,
    mass2,
    r2,
    axisShiftX,
    contMass,
    contSpan,
    rodAxisFrac,
    nBins,
    theoremSubMode,
    parShape,
    parMass,
    parRadius,
    parOffsetD,
    laminaA,
    laminaB,
    raceInclineDeg,
    compPreset,
    compMainMass,
    compMainSize,
    holeRadiusRatio,
    holeOffsetRatio,
    barEndMass,
    weightMass,
    weightX,
    weightY,
    weightZ,
    balancedPair,
    omegaZ,
    showGrid,
    showAxisLabels,
    showLabels,
    showComponents,
    zoom,
    size,
  ]);

  return (
    <div ref={containerRef} className="w-full h-[460px] sm:h-[500px] bg-white rounded-xl overflow-hidden">
      <canvas
        ref={canvasRef}
        data-testid="inertia-canvas"
        aria-label={ariaLabel}
        className="w-full h-full block"
      />
    </div>
  );
}
