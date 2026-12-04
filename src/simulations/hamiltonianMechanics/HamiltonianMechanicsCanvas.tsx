import { useEffect, useRef, useState } from 'react';
import type { DisplayOptionsState } from '../../components/simulation/SimulationWorkspace';
import {
  computePhaseForceAndPotential,
  solveCanonicalActionAngle,
  solveHamiltonJacobiWave,
  solveLiouvilleSymplecticComparison,
  solvePhaseSpacePortrait,
  solvePoissonBracketsOrbit,
  type PhaseSystemKind,
} from '../../services/physics/hamiltonianMechanicsMath';

export type HamiltonianCanvasMode =
  | 'hm-phase-portrait'
  | 'hm-liouville-symplectic'
  | 'hm-canonical-action-angle'
  | 'hm-hamilton-jacobi-poisson';

export type LiouvilleSystemMode = 'pendulum' | 'anharmonic';
export type ActionAngleMode = 'harmonic-aa' | 'quartic-aa';
export type HjPoissonFocusMode = 'hj-wavefronts' | 'poisson-brackets';

export interface HamiltonianMechanicsCanvasProps {
  mode: HamiltonianCanvasMode;
  timeS: number;
  isPlaying: boolean;
  displayOptions: DisplayOptionsState;
  // 1. Phase portrait + Legendre
  phaseSystem: PhaseSystemKind;
  phaseMassKg: number;
  phaseStiffness: number;
  phaseQ0: number;
  phaseP0: number;
  // 2. Liouville + Symplectic
  liouvilleSystem: LiouvilleSystemMode;
  liouvilleCenterQ: number;
  liouvilleCenterP: number;
  liouvilleRadius: number;
  liouvilleDt: number;
  // 3. Canonical & Action-Angle
  aaMode: ActionAngleMode;
  aaSpringK: number;
  aaBeta: number;
  aaQ0: number;
  aaP0: number;
  aaShearAlpha: number;
  // 4. Hamilton-Jacobi & Poisson
  hjpFocus: HjPoissonFocusMode;
  hjSpringK: number;
  hjQ0: number;
  hjP0: number;
  poissonAnisotropy: number;
}

function drawArrow(
  ctx: CanvasRenderingContext2D,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  color: string,
  width = 2.0,
  dashed = false,
) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy);
  if (len < 3) return;
  const ang = Math.atan2(dy, dx);
  const head = Math.min(8, Math.max(4.5, len * 0.25));

  ctx.save();
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = width;
  if (dashed) ctx.setLineDash([4, 3]);
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.beginPath();
  ctx.moveTo(x2, y2);
  ctx.lineTo(x2 - head * Math.cos(ang - 0.42), y2 - head * Math.sin(ang - 0.42));
  ctx.lineTo(x2 - head * Math.cos(ang + 0.42), y2 - head * Math.sin(ang + 0.42));
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawGrid(ctx: CanvasRenderingContext2D, w: number, h: number, step = 32) {
  ctx.save();
  ctx.strokeStyle = '#E2E8F0';
  ctx.lineWidth = 1;
  for (let x = step; x < w; x += step) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
    ctx.stroke();
  }
  for (let y = step; y < h; y += step) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }
  ctx.restore();
}

function drawCard(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number) {
  ctx.save();
  ctx.fillStyle = '#FFFFFF';
  ctx.strokeStyle = '#CBD5E1';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, 8);
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

function getSampleIndex(tS: number, tMax: number, length: number): number {
  if (length <= 1 || !Number.isFinite(tS) || !Number.isFinite(tMax) || tMax <= 0) {
    return 0;
  }
  const wrapped = ((tS % tMax) + tMax) % tMax;
  return Math.max(0, Math.min(length - 1, Math.floor((wrapped / tMax) * (length - 1))));
}

export function HamiltonianMechanicsCanvas(props: HamiltonianMechanicsCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [canvasBox, setCanvasBox] = useState({ width: 580, height: 390 });

  useEffect(() => {
    const el = canvasRef.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    const obs = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      const { width, height } = entry.contentRect;
      if (width > 20 && height > 20) {
        setCanvasBox({ width, height });
      }
    });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const w = canvasBox.width;
    const h = canvasBox.height;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);

    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.fillStyle = '#F8FAFC';
    ctx.fillRect(0, 0, w, h);

    if (props.displayOptions.showGrid) {
      drawGrid(ctx, w, h);
    }

    ctx.font = '600 11px system-ui, -apple-system, sans-serif';
    const pad = 16;

    // =========================================================================
    // 1. PHASE PORTRAIT & LEGENDRE TRANSFORMATION
    // =========================================================================
    if (props.mode === 'hm-phase-portrait') {
      const tMax = 7.0;
      const res = solvePhaseSpacePortrait({
        system: props.phaseSystem,
        massKg: props.phaseMassKg,
        stiffness: props.phaseStiffness,
        q0: props.phaseQ0,
        p0: props.phaseP0,
        tMaxS: tMax,
        steps: 280,
      });

      const idx = getSampleIndex(props.timeS, tMax, res.points.length);
      const cur = res.points[idx];

      // Top panel: Phase plane (q, p)
      const topH = Math.round((h - pad * 3) * 0.62);
      const topX = pad;
      const topY = pad;
      const topW = w - pad * 2;
      drawCard(ctx, topX, topY, topW, topH);

      const qRange = Math.max(
        res.qMax - res.qMin,
        Math.max(...res.points.map((pt) => Math.abs(pt.q))) * 2.2,
      );
      const qCenter = 0;
      const qSpan = qRange;
      const pSpan = res.pMax * 2;

      const innerPadL = 36;
      const innerPadR = 18;
      const innerPadT = 28;
      const innerPadB = 22;
      const pw = topW - innerPadL - innerPadR;
      const ph = topH - innerPadT - innerPadB;

      const toPxQ = (qVal: number) => topX + innerPadL + ((qVal - (qCenter - qSpan / 2)) / qSpan) * pw;
      const toPxP = (pVal: number) => topY + innerPadT + ((res.pMax - pVal) / pSpan) * ph;

      // Axes
      ctx.save();
      ctx.strokeStyle = '#CBD5E1';
      ctx.lineWidth = 1.2;
      const zeroY = toPxP(0);
      const zeroX = toPxQ(0);
      ctx.beginPath();
      ctx.moveTo(topX + innerPadL, zeroY);
      ctx.lineTo(topX + topW - innerPadR, zeroY);
      ctx.moveTo(zeroX, topY + innerPadT);
      ctx.lineTo(zeroX, topY + topH - innerPadB);
      ctx.stroke();

      // Background vector field
      for (const vf of res.vectorField) {
        const vx = toPxQ(vf.q);
        const vy = toPxP(vf.p);
        const mag = Math.hypot(vf.qDot, vf.pDot) || 1;
        const len = 11;
        const dx = (vf.qDot / mag) * len;
        const dy = -(vf.pDot / mag) * len;
        drawArrow(ctx, vx - dx * 0.4, vy - dy * 0.4, vx + dx * 0.6, vy + dy * 0.6, '#94A3B8', 1.2);
      }

      // Draw separatrix curve if pendulum or double-well
      if (props.phaseSystem === 'pendulum' || props.phaseSystem === 'double-well') {
        const m = Math.max(0.2, props.phaseMassKg);
        const k = Math.max(0.5, props.phaseStiffness);
        const eSep = res.separatrixEnergyJ;
        ctx.strokeStyle = '#DC2626';
        ctx.lineWidth = 1.4;
        ctx.setLineDash([4, 3]);
        for (const sign of [1, -1]) {
          ctx.beginPath();
          let started = false;
          const nPts = 140;
          for (let i = 0; i <= nPts; i++) {
            const qVal = -qSpan / 2 + (i / nPts) * qSpan;
            const { potentialJ } = computePhaseForceAndPotential(props.phaseSystem, qVal, k, m);
            const diff = eSep - potentialJ;
            if (diff >= 0) {
              const pVal = sign * Math.sqrt(2 * m * diff);
              const px = toPxQ(qVal);
              const py = toPxP(pVal);
              if (py >= topY + innerPadT && py <= topY + topH - innerPadB) {
                if (!started) {
                  ctx.moveTo(px, py);
                  started = true;
                } else {
                  ctx.lineTo(px, py);
                }
              } else {
                started = false;
              }
            } else {
              started = false;
            }
          }
          ctx.stroke();
        }
        ctx.setLineDash([]);
      }

      // Trajectory trace
      ctx.strokeStyle = '#2563EB';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      for (let i = 0; i < res.points.length; i++) {
        const pt = res.points[i];
        const px = toPxQ(pt.q);
        const py = toPxP(pt.p);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();

      // Active particle marker + velocity tangent
      const mx = toPxQ(cur.q);
      const my = toPxP(cur.p);
      const vMag = Math.hypot(cur.qDot, cur.pDot) || 1;
      drawArrow(
        ctx,
        mx,
        my,
        mx + (cur.qDot / vMag) * 24,
        my - (cur.pDot / vMag) * 24,
        '#059669',
        2.2,
      );
      ctx.fillStyle = '#2563EB';
      ctx.beginPath();
      ctx.arc(mx, my, 5.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Header labels
      ctx.fillStyle = '#0F172A';
      ctx.font = '700 11px system-ui, -apple-system, sans-serif';
      const sysLabel =
        props.phaseSystem === 'harmonic'
          ? 'Harmonic Oscillator'
          : props.phaseSystem === 'pendulum'
            ? 'Simple Pendulum (+ Separatrix)'
            : 'Double-Well Potential';
      ctx.fillText(`Phase Portrait (q, p) — ${sysLabel}`, topX + 12, topY + 18);

      ctx.fillStyle = '#059669';
      ctx.font = '700 10px system-ui, -apple-system, sans-serif';
      ctx.textAlign = 'right';
      ctx.fillText(
        `ΔH_max = ${res.maxEnergyDrift.toExponential(1)} J`,
        topX + topW - 12,
        topY + 18,
      );
      ctx.textAlign = 'left';

      if (props.displayOptions.showAxisLabels) {
        ctx.fillStyle = '#64748B';
        ctx.font = '600 10px system-ui, -apple-system, sans-serif';
        ctx.fillText('q', topX + topW - innerPadR + 5, zeroY + 3);
        ctx.fillText('p', zeroX + 5, topY + innerPadT + 8);
      }
      ctx.restore();

      // Bottom panel: Legendre Transform Geometry H(p) = p qdot - L(qdot)
      const botY = topY + topH + pad;
      const botH = h - botY - pad;
      drawCard(ctx, topX, botY, topW, botH);

      ctx.save();
      ctx.fillStyle = '#0F172A';
      ctx.font = '700 11px system-ui, -apple-system, sans-serif';
      ctx.fillText('Legendre Duality: T(q̇) + H_kin(p) = p·q̇', topX + 12, botY + 18);

      const lx0 = topX + 44;
      const lx1 = topX + topW - 22;
      const lyTop = botY + 28;
      const lyBot = botY + botH - 18;
      const lw = lx1 - lx0;
      const lh = lyBot - lyTop;

      const vRange = Math.max(3.5, Math.abs(cur.qDot) * 1.45);
      const m = Math.max(0.2, props.phaseMassKg);
      const tMaxPlot = 0.5 * m * vRange * vRange;

      const toPxV = (v: number) => lx0 + ((v + vRange) / (2 * vRange)) * lw;
      const toPxE = (eVal: number) => lyBot - (eVal / (tMaxPlot * 1.15)) * lh;

      // Axes
      ctx.strokeStyle = '#CBD5E1';
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.moveTo(lx0, lyBot);
      ctx.lineTo(lx1, lyBot);
      ctx.moveTo(toPxV(0), lyTop);
      ctx.lineTo(toPxV(0), lyBot);
      ctx.stroke();

      // Parabola T(qdot) = 0.5 m qdot^2
      ctx.strokeStyle = '#2563EB';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      for (let i = 0; i <= 80; i++) {
        const vVal = -vRange + (i / 80) * (2 * vRange);
        const px = toPxV(vVal);
        const py = toPxE(0.5 * m * vVal * vVal);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();

      // Tangent line at cur.qDot
      const v0 = cur.qDot;
      const p0 = cur.p;
      const t0 = 0.5 * m * v0 * v0;
      ctx.strokeStyle = '#D97706';
      ctx.lineWidth = 1.6;
      ctx.setLineDash([4, 3]);
      ctx.beginPath();
      const vLeft = -vRange;
      const vRight = vRange;
      ctx.moveTo(toPxV(vLeft), toPxE(t0 + p0 * (vLeft - v0)));
      ctx.lineTo(toPxV(vRight), toPxE(t0 + p0 * (vRight - v0)));
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.fillStyle = '#D97706';
      ctx.beginPath();
      ctx.arc(toPxV(v0), toPxE(t0), 4.5, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#475569';
      ctx.font = '600 10px system-ui, -apple-system, sans-serif';
      ctx.fillText(
        `Slope p = ${cur.p.toFixed(2)},  T = ${cur.kineticJ.toFixed(2)} J,  p·q̇ = ${(cur.p * cur.qDot).toFixed(2)} J`,
        lx0 + 8,
        lyTop + 10,
      );
      ctx.restore();
    }

    // =========================================================================
    // 2. LIOUVILLE'S THEOREM & SYMPLECTIC INTEGRATOR VS EXPLICIT EULER
    // =========================================================================
    else if (props.mode === 'hm-liouville-symplectic') {
      const tMax = 4.5;
      const res = solveLiouvilleSymplecticComparison({
        system: props.liouvilleSystem,
        massKg: 1.0,
        stiffness: 4.5,
        centerQ: props.liouvilleCenterQ,
        centerP: props.liouvilleCenterP,
        patchRadius: props.liouvilleRadius,
        dtS: props.liouvilleDt,
        tMaxS: tMax,
      });

      const idx = getSampleIndex(props.timeS, tMax, res.frames.length);
      const cur = res.frames[idx];

      // Top panel: Phase-space ensemble deformation
      const topH = Math.round((h - pad * 3) * 0.62);
      const topX = pad;
      const topY = pad;
      const topW = w - pad * 2;
      drawCard(ctx, topX, topY, topW, topH);

      const qSpan = 6.2;
      const pSpan = 8.4;
      const ox = topX + topW / 2;
      const oy = topY + topH / 2 + 6;
      const sx = (topW - 44) / qSpan;
      const sy = (topH - 42) / pSpan;

      ctx.save();
      ctx.strokeStyle = '#CBD5E1';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(topX + 22, oy);
      ctx.lineTo(topX + topW - 22, oy);
      ctx.moveTo(ox, topY + 24);
      ctx.lineTo(ox, topY + topH - 14);
      ctx.stroke();

      // Draw initial ghost patch
      const f0 = res.frames[0];
      ctx.strokeStyle = '#94A3B8';
      ctx.lineWidth = 1.2;
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      f0.symplecticPatch.forEach((pt, i) => {
        const px = ox + pt.q * sx;
        const py = oy - pt.p * sy;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.closePath();
      ctx.stroke();
      ctx.setLineDash([]);

      // Draw Explicit Euler expanding patch
      ctx.fillStyle = 'rgba(220, 38, 38, 0.14)';
      ctx.strokeStyle = '#DC2626';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      cur.eulerPatch.forEach((pt, i) => {
        const px = ox + pt.q * sx;
        const py = oy - pt.p * sy;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Draw Symplectic Verlet area-preserving patch
      ctx.fillStyle = 'rgba(5, 150, 105, 0.22)';
      ctx.strokeStyle = '#059669';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      cur.symplecticPatch.forEach((pt, i) => {
        const px = ox + pt.q * sx;
        const py = oy - pt.p * sy;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#0F172A';
      ctx.font = '700 11px system-ui, -apple-system, sans-serif';
      ctx.fillText('Liouville Flow: Verlet vs. Euler', topX + 12, topY + 18);

      ctx.font = '700 10px system-ui, -apple-system, sans-serif';
      ctx.textAlign = 'right';
      ctx.fillStyle = '#059669';
      ctx.fillText(
        `Verlet A/A₀ = ${(cur.symplecticArea / res.initialArea).toFixed(3)}`,
        topX + topW - 120,
        topY + 18,
      );
      ctx.fillStyle = '#DC2626';
      ctx.fillText(
        `Euler A/A₀ = ${(cur.eulerArea / res.initialArea).toFixed(3)}`,
        topX + topW - 12,
        topY + 18,
      );
      ctx.textAlign = 'left';
      ctx.restore();

      // Bottom card: Area Ratio A(t)/A0 graph over time
      const botY = topY + topH + pad;
      const botH = h - botY - pad;
      drawCard(ctx, topX, botY, topW, botH);

      ctx.save();
      ctx.fillStyle = '#0F172A';
      ctx.font = '700 11px system-ui, -apple-system, sans-serif';
      ctx.fillText('Phase-Space Area Ratio A(t) / A₀ (Incompressible = 1.000)', topX + 12, botY + 18);

      const gx0 = topX + 38;
      const gx1 = topX + topW - 16;
      const gy0 = botY + 28;
      const gy1 = botY + botH - 16;
      const maxRatio = Math.max(1.5, Math.min(4.0, res.finalEulerAreaRatio * 1.1));

      const toGx = (t: number) => gx0 + (t / tMax) * (gx1 - gx0);
      const toGy = (ratio: number) =>
        gy1 - (Math.min(maxRatio, Math.max(0.7, ratio)) - 0.7) / (maxRatio - 0.7) * (gy1 - gy0);

      // Reference 1.0 line
      ctx.strokeStyle = '#94A3B8';
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(gx0, toGy(1.0));
      ctx.lineTo(gx1, toGy(1.0));
      ctx.stroke();
      ctx.setLineDash([]);

      // Euler curve
      ctx.strokeStyle = '#DC2626';
      ctx.lineWidth = 2.0;
      ctx.beginPath();
      res.frames.forEach((fr, i) => {
        const px = toGx(fr.t);
        const py = toGy(fr.eulerArea / res.initialArea);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.stroke();

      // Symplectic curve
      ctx.strokeStyle = '#059669';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      res.frames.forEach((fr, i) => {
        const px = toGx(fr.t);
        const py = toGy(fr.symplecticArea / res.initialArea);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.stroke();

      // Current dots
      ctx.fillStyle = '#059669';
      ctx.beginPath();
      ctx.arc(toGx(cur.t), toGy(cur.symplecticArea / res.initialArea), 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#DC2626';
      ctx.beginPath();
      ctx.arc(toGx(cur.t), toGy(cur.eulerArea / res.initialArea), 4, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#64748B';
      ctx.font = '600 9.5px system-ui, -apple-system, sans-serif';
      ctx.fillText('1.00', topX + 8, toGy(1.0) + 3);
      ctx.restore();
    }

    // =========================================================================
    // 3. CANONICAL TRANSFORMATIONS & ACTION-ANGLE VARIABLES
    // =========================================================================
    else if (props.mode === 'hm-canonical-action-angle') {
      const tMax = 6.0;
      const res = solveCanonicalActionAngle({
        mode: props.aaMode,
        massKg: 1.0,
        springK: props.aaSpringK,
        quarticBeta: props.aaBeta,
        q0: props.aaQ0,
        p0: props.aaP0,
        shearAlpha: props.aaShearAlpha,
        tMaxS: tMax,
        steps: 240,
      });

      const idx = getSampleIndex(props.timeS, tMax, res.points.length);
      const cur = res.points[idx];

      const halfW = (w - pad * 3) / 2;
      const topH = Math.round((h - pad * 3) * 0.56);

      // Left card: Original (q, p) orbit
      drawCard(ctx, pad, pad, halfW, topH);
      // Right card: Canonical Sheared (Q, P) orbit
      drawCard(ctx, pad * 2 + halfW, pad, halfW, topH);

      const qMaxAbs = Math.max(1.5, Math.max(...res.points.map((pt) => Math.abs(pt.q))) * 1.25);
      const pMaxAbs = Math.max(2.0, Math.max(...res.points.map((pt) => Math.abs(pt.p))) * 1.25);
      const PMaxAbs = Math.max(
        2.0,
        Math.max(...res.points.map((pt) => Math.abs(pt.transformedP))) * 1.25,
      );

      // Draw (q, p)
      ctx.save();
      const ox1 = pad + halfW / 2;
      const oy1 = pad + topH / 2 + 8;
      const sx1 = (halfW - 36) / (2 * qMaxAbs);
      const sy1 = (topH - 42) / (2 * pMaxAbs);

      ctx.strokeStyle = '#CBD5E1';
      ctx.beginPath();
      ctx.moveTo(pad + 14, oy1);
      ctx.lineTo(pad + halfW - 14, oy1);
      ctx.moveTo(ox1, pad + 26);
      ctx.lineTo(ox1, pad + topH - 12);
      ctx.stroke();

      ctx.fillStyle = 'rgba(37, 99, 235, 0.12)';
      ctx.strokeStyle = '#2563EB';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      res.points.forEach((pt, i) => {
        const px = ox1 + pt.q * sx1;
        const py = oy1 - pt.p * sy1;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#2563EB';
      ctx.beginPath();
      ctx.arc(ox1 + cur.q * sx1, oy1 - cur.p * sy1, 5, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#0F172A';
      ctx.font = '700 11px system-ui, -apple-system, sans-serif';
      ctx.fillText('Original Phase Orbit (q, p)', pad + 10, pad + 18);
      ctx.restore();

      // Draw sheared (Q, P)
      ctx.save();
      const rx = pad * 2 + halfW;
      const ox2 = rx + halfW / 2;
      const oy2 = pad + topH / 2 + 8;
      const sx2 = (halfW - 36) / (2 * qMaxAbs);
      const sy2 = (topH - 42) / (2 * PMaxAbs);

      ctx.strokeStyle = '#CBD5E1';
      ctx.beginPath();
      ctx.moveTo(rx + 14, oy2);
      ctx.lineTo(rx + halfW - 14, oy2);
      ctx.moveTo(ox2, pad + 26);
      ctx.lineTo(ox2, pad + topH - 12);
      ctx.stroke();

      ctx.fillStyle = 'rgba(5, 150, 105, 0.12)';
      ctx.strokeStyle = '#059669';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      res.points.forEach((pt, i) => {
        const px = ox2 + pt.transformedQ * sx2;
        const py = oy2 - pt.transformedP * sy2;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#059669';
      ctx.beginPath();
      ctx.arc(ox2 + cur.transformedQ * sx2, oy2 - cur.transformedP * sy2, 5, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#0F172A';
      ctx.font = '700 11px system-ui, -apple-system, sans-serif';
      ctx.fillText('Canonical Shear (Q = q, P = p − αq)', rx + 10, pad + 18);
      ctx.restore();

      // Bottom card: Action-Angle coordinates (theta, I)
      const botY = pad * 2 + topH;
      const botH = h - botY - pad;
      const botW = w - pad * 2;
      drawCard(ctx, pad, botY, botW, botH);

      ctx.save();
      ctx.fillStyle = '#0F172A';
      ctx.font = '700 11px system-ui, -apple-system, sans-serif';
      ctx.fillText(
        `Action–Angle Map (θ, I):  I = (1/2π) ∮ p dq = ${res.actionIntegral.toFixed(3)} J·s`,
        pad + 12,
        botY + 18,
      );
      ctx.fillStyle = '#D97706';
      ctx.textAlign = 'right';
      ctx.fillText(`ω(I) = dE/dI = ${res.effectiveOmega.toFixed(3)} rad/s`, pad + botW - 12, botY + 18);
      ctx.textAlign = 'left';

      const ax0 = pad + 42;
      const ax1 = pad + botW - 18;
      const ay0 = botY + 30;
      const ay1 = botY + botH - 18;
      const iMax = Math.max(0.5, res.actionIntegral * 1.8);

      const toAx = (theta: number) => ax0 + (theta / (2 * Math.PI)) * (ax1 - ax0);
      const toAy = (act: number) => ay1 - (act / iMax) * (ay1 - ay0);

      ctx.strokeStyle = '#CBD5E1';
      ctx.beginPath();
      ctx.moveTo(ax0, ay1);
      ctx.lineTo(ax1, ay1);
      ctx.moveTo(ax0, ay0);
      ctx.lineTo(ax0, ay1);
      ctx.stroke();

      // Flat constant-I trajectory across theta in [0, 2pi]
      const yFlat = toAy(res.actionIntegral);
      ctx.strokeStyle = '#059669';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(ax0, yFlat);
      ctx.lineTo(ax1, yFlat);
      ctx.stroke();

      // Moving dot
      const dxDot = toAx(cur.theta);
      ctx.fillStyle = '#D97706';
      ctx.beginPath();
      ctx.arc(dxDot, yFlat, 5.5, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#64748B';
      ctx.font = '600 9.5px system-ui, -apple-system, sans-serif';
      ctx.fillText('0', ax0 - 4, ay1 + 11);
      ctx.fillText('π', (ax0 + ax1) / 2 - 3, ay1 + 11);
      ctx.fillText('2π θ', ax1 - 18, ay1 + 11);
      ctx.fillText('I', ax0 - 14, ay0 + 6);
      ctx.restore();
    }

    // =========================================================================
    // 4. HAMILTON-JACOBI WAVEFRONTS & POISSON BRACKETS
    // =========================================================================
    else if (props.mode === 'hm-hamilton-jacobi-poisson') {
      if (props.hjpFocus === 'hj-wavefronts') {
        const tMax = 5.0;
        const res = solveHamiltonJacobiWave({
          massKg: 1.0,
          springK: props.hjSpringK,
          q0: props.hjQ0,
          p0: props.hjP0,
          tMaxS: tMax,
          steps: 220,
        });

        const idx = getSampleIndex(props.timeS, tMax, res.points.length);
        const cur = res.points[idx];

        const topH = Math.round((h - pad * 3) * 0.62);
        drawCard(ctx, pad, pad, w - pad * 2, topH);

        ctx.save();
        ctx.fillStyle = '#0F172A';
        ctx.font = '700 11px system-ui, -apple-system, sans-serif';
        ctx.fillText('Hamilton–Jacobi Wavefronts S(q, t) = W(q) − E t & Classical Ray q(t)', pad + 12, pad + 18);

        const gx0 = pad + 40;
        const gx1 = w - pad - 18;
        const gy0 = pad + 30;
        const gy1 = pad + topH - 18;
        const qMax = Math.max(2.0, res.amplitudeQ * 1.25);

        const toTx = (t: number) => gx0 + (t / tMax) * (gx1 - gx0);
        const toQy = (qVal: number) => gy0 + ((qMax - qVal) / (2 * qMax)) * (gy1 - gy0);

        // Zero q axis
        ctx.strokeStyle = '#CBD5E1';
        ctx.beginPath();
        ctx.moveTo(gx0, toQy(0));
        ctx.lineTo(gx1, toQy(0));
        ctx.moveTo(gx0, gy0);
        ctx.lineTo(gx0, gy1);
        ctx.stroke();

        // Draw constant-S wavefront curves sweeping through (t, q)
        // S = W(q) - E*t = C => t(q) = (W(q) - C) / E
        // Approximate W(q) = int_0^q sqrt(2m(E - 0.5 k u^2)) du = (E/omega)*(asin(q/A) + (q/A)*sqrt(1 - (q/A)^2))
        const amp = Math.max(0.05, res.amplitudeQ);
        const E = Math.max(0.05, res.energyJ);
        const wAt = (qVal: number) => {
          const u = Math.max(-0.999, Math.min(0.999, qVal / amp));
          return (E / res.omega) * (Math.asin(u) + u * Math.sqrt(1 - u * u));
        };

        ctx.strokeStyle = 'rgba(217, 119, 6, 0.55)';
        ctx.lineWidth = 1.4;
        for (let c = -6; c <= 14; c++) {
          const cVal = c * (E * 0.65);
          ctx.beginPath();
          let started = false;
          for (let j = 0; j <= 60; j++) {
            const qVal = -amp * 0.98 + (j / 60) * (2 * amp * 0.98);
            const tContour = (wAt(qVal) - cVal) / E;
            if (tContour >= 0 && tContour <= tMax) {
              const px = toTx(tContour);
              const py = toQy(qVal);
              if (!started) {
                ctx.moveTo(px, py);
                started = true;
              } else {
                ctx.lineTo(px, py);
              }
            } else {
              started = false;
            }
          }
          ctx.stroke();
        }

        // Classical trajectory ray q(t)
        ctx.strokeStyle = '#2563EB';
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        res.points.forEach((pt, i) => {
          const px = toTx(pt.t);
          const py = toQy(pt.q);
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        });
        ctx.stroke();

        ctx.fillStyle = '#DC2626';
        ctx.beginPath();
        ctx.arc(toTx(cur.t), toQy(cur.q), 5.5, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#64748B';
        ctx.font = '600 9.5px system-ui, -apple-system, sans-serif';
        ctx.fillText('q', gx0 - 16, gy0 + 10);
        ctx.fillText('t (s)', gx1 - 24, toQy(0) + 12);
        ctx.restore();

        // Bottom card: S(t) vs W(t) = S(t) + E t
        const botY = pad * 2 + topH;
        const botH = h - botY - pad;
        drawCard(ctx, pad, botY, w - pad * 2, botH);

        ctx.save();
        ctx.fillStyle = '#0F172A';
        ctx.font = '700 11px system-ui, -apple-system, sans-serif';
        ctx.fillText('Principal S(t) = ∫ L dt   vs.   Characteristic W(t) = S(t) + E·t', pad + 12, botY + 18);

        const bx0 = pad + 42;
        const bx1 = w - pad - 18;
        const by0 = botY + 28;
        const by1 = botY + botH - 16;
        const allVals = res.points.flatMap((pt) => [pt.principalS, pt.characteristicW]);
        const vMin = Math.min(-1, ...allVals);
        const vMax = Math.max(1, ...allVals);

        const toBx = (t: number) => bx0 + (t / tMax) * (bx1 - bx0);
        const toBy = (val: number) => by1 - ((val - vMin) / Math.max(1e-6, vMax - vMin)) * (by1 - by0);

        ctx.strokeStyle = '#D97706';
        ctx.lineWidth = 2.0;
        ctx.beginPath();
        res.points.forEach((pt, i) => {
          const px = toBx(pt.t);
          const py = toBy(pt.principalS);
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        });
        ctx.stroke();

        ctx.strokeStyle = '#059669';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        res.points.forEach((pt, i) => {
          const px = toBx(pt.t);
          const py = toBy(pt.characteristicW);
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        });
        ctx.stroke();

        ctx.fillStyle = '#059669';
        ctx.beginPath();
        ctx.arc(toBx(cur.t), toBy(cur.characteristicW), 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#D97706';
        ctx.beginPath();
        ctx.arc(toBx(cur.t), toBy(cur.principalS), 4, 0, Math.PI * 2);
        ctx.fill();

        ctx.font = '600 9.5px system-ui, -apple-system, sans-serif';
        ctx.fillStyle = '#059669';
        ctx.fillText('W(t)', bx0 + 8, by0 + 10);
        ctx.fillStyle = '#D97706';
        ctx.fillText('S(t)', bx0 + 46, by0 + 10);
        ctx.restore();
      } else {
        // Poisson Brackets: 2D oscillator orbit + L_z(t) and {L_z, H}
        const tMax = 6.0;
        const res = solvePoissonBracketsOrbit({
          massKg: 1.0,
          stiffness: props.hjSpringK,
          anisotropy: props.poissonAnisotropy,
          x0: 1.6,
          y0: 0.3,
          px0: 0.3,
          py0: 2.2,
          tMaxS: tMax,
          steps: 260,
        });

        const idx = getSampleIndex(props.timeS, tMax, res.points.length);
        const cur = res.points[idx];

        const topH = Math.round((h - pad * 3) * 0.6);
        drawCard(ctx, pad, pad, w - pad * 2, topH);

        ctx.save();
        ctx.fillStyle = '#0F172A';
        ctx.font = '700 11px system-ui, -apple-system, sans-serif';
        ctx.fillText(
          `2D Oscillator Orbit — ${res.isIsotropic ? 'Isotropic {Lz, H} = 0' : 'Anisotropic {Lz, H} ≠ 0'}`,
          pad + 12,
          pad + 18,
        );

        const ox = pad + (w - pad * 2) / 2;
        const oy = pad + topH / 2 + 8;
        const rMax = Math.max(
          2.0,
          Math.max(...res.points.map((pt) => Math.max(Math.abs(pt.x), Math.abs(pt.y)))) * 1.25,
        );
        const scale = Math.min(w - pad * 2 - 48, topH - 42) / (2 * rMax);

        ctx.strokeStyle = '#CBD5E1';
        ctx.beginPath();
        ctx.moveTo(ox - rMax * scale, oy);
        ctx.lineTo(ox + rMax * scale, oy);
        ctx.moveTo(ox, oy - rMax * scale);
        ctx.lineTo(ox, oy + rMax * scale);
        ctx.stroke();

        ctx.strokeStyle = '#2563EB';
        ctx.lineWidth = 2.1;
        ctx.beginPath();
        res.points.forEach((pt, i) => {
          const px = ox + pt.x * scale;
          const py = oy - pt.y * scale;
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        });
        ctx.stroke();

        ctx.fillStyle = '#DC2626';
        ctx.beginPath();
        ctx.arc(ox + cur.x * scale, oy - cur.y * scale, 5.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        // Bottom card: L_z(t) and {L_z, H}(t)
        const botY = pad * 2 + topH;
        const botH = h - botY - pad;
        drawCard(ctx, pad, botY, w - pad * 2, botH);

        ctx.save();
        ctx.fillStyle = '#0F172A';
        ctx.font = '700 11px system-ui, -apple-system, sans-serif';
        ctx.fillText('Angular Momentum Lz(t) & {Lz, H}', pad + 12, botY + 18);

        ctx.font = '700 10px system-ui, -apple-system, sans-serif';
        ctx.textAlign = 'right';
        ctx.fillStyle = '#059669';
        ctx.fillText(`Lz = ${cur.lz.toFixed(2)}`, w - pad - 108, botY + 18);
        ctx.fillStyle = '#D97706';
        ctx.fillText(`{Lz, H} = ${cur.poissonLzH.toFixed(2)}`, w - pad - 12, botY + 18);
        ctx.textAlign = 'left';

        const bx0 = pad + 38;
        const bx1 = w - pad - 18;
        const by0 = botY + 30;
        const by1 = botY + botH - 16;
        const maxAbs = Math.max(
          4.0,
          ...res.points.map((pt) => Math.max(Math.abs(pt.lz), Math.abs(pt.poissonLzH)) * 1.15),
        );

        const toBx = (t: number) => bx0 + (t / tMax) * (bx1 - bx0);
        const toBy = (v: number) => by0 + ((maxAbs - v) / (2 * maxAbs)) * (by1 - by0);

        ctx.strokeStyle = '#CBD5E1';
        ctx.beginPath();
        ctx.moveTo(bx0, toBy(0));
        ctx.lineTo(bx1, toBy(0));
        ctx.stroke();

        // {Lz, H}
        ctx.strokeStyle = '#D97706';
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        res.points.forEach((pt, i) => {
          const px = toBx(pt.t);
          const py = toBy(pt.poissonLzH);
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        });
        ctx.stroke();

        // Lz(t)
        ctx.strokeStyle = '#059669';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        res.points.forEach((pt, i) => {
          const px = toBx(pt.t);
          const py = toBy(pt.lz);
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        });
        ctx.stroke();

        ctx.fillStyle = '#059669';
        ctx.beginPath();
        ctx.arc(toBx(cur.t), toBy(cur.lz), 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#D97706';
        ctx.beginPath();
        ctx.arc(toBx(cur.t), toBy(cur.poissonLzH), 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    ctx.restore();
  }, [canvasBox, props]);

  return (
    <canvas
      ref={canvasRef}
      data-testid="hamiltonian-mechanics-canvas"
      className="w-full h-[380px] sm:h-[420px] rounded-xl border border-slate-200 bg-slate-50 block"
    />
  );
}
