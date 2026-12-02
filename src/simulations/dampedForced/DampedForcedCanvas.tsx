import { useEffect, useRef } from 'react';
import {
  solveDampedOscillator,
  solveForcedOscillator,
  solveMechanicalImpedance,
} from '../../services/physics/dampedForcedMath';
import { formatNum } from '../../services/physics/vectorMath';

export type DampedForcedCanvasMode =
  | 'df-damped-regimes'
  | 'df-decrement-q'
  | 'df-forced-resonance'
  | 'df-power-impedance';

interface DampedForcedCanvasProps {
  mode: DampedForcedCanvasMode;
  timeS: number;
  // Mode 1 & 2
  massKg: number;
  kNm: number;
  bNsM: number;
  x0M: number;
  v0Ms: number;
  compareRegimes: boolean;
  // Mode 3 & 4
  f0N: number;
  driveOmegaRadS: number;
  showTransientOverlay: boolean;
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
  width = 2.2,
  head = 8,
  dashed = false,
) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy);
  if (len < 3) return;
  const ang = Math.atan2(dy, dx);
  ctx.save();
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = width;
  if (dashed) ctx.setLineDash([5, 4]);
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.beginPath();
  ctx.moveTo(x2, y2);
  ctx.lineTo(x2 - head * Math.cos(ang - 0.38), y2 - head * Math.sin(ang - 0.38));
  ctx.lineTo(x2 - head * Math.cos(ang + 0.38), y2 - head * Math.sin(ang + 0.38));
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
  ctx.font = '700 10px "IBM Plex Mono", monospace';
  const tw = ctx.measureText(text).width;
  const bw = tw + 14;
  const bh = 21;
  ctx.fillStyle = bg;
  ctx.strokeStyle = border;
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.roundRect(x, y, bw, bh, 5);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = fg;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, x + 7, y + bh / 2);
  ctx.restore();
}

function drawSpringSegment(
  ctx: CanvasRenderingContext2D,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  coils: number,
  amp: number,
  color: string,
  width = 2.1,
) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy);
  if (len < 6) return;
  const ux = dx / len;
  const uy = dy / len;
  const nx = -uy;
  const ny = ux;
  const lead = Math.min(12, len * 0.16);
  const body = Math.max(4, len - 2 * lead);
  const steps = Math.max(6, coils * 2);

  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x1 + ux * lead, y1 + uy * lead);
  for (let i = 1; i < steps; i++) {
    const s = lead + (i / steps) * body;
    const side = i % 2 === 1 ? amp : -amp;
    ctx.lineTo(x1 + ux * s + nx * side, y1 + uy * s + ny * side);
  }
  ctx.lineTo(x2 - ux * lead, y2 - uy * lead);
  ctx.lineTo(x2, y2);
  ctx.stroke();
  ctx.restore();
}

export function DampedForcedCanvas(props: DampedForcedCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(400, rect.width || 720);
    const h = Math.max(320, rect.height || 460);

    if (canvas.width !== Math.floor(w * dpr) || canvas.height !== Math.floor(h * dpr)) {
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
    }

    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, w, h);

    if (props.showGrid) {
      ctx.strokeStyle = '#F1F5F9';
      ctx.lineWidth = 1;
      const step = 28;
      for (let x = 0; x <= w; x += step) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      for (let y = 0; y <= h; y += step) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }
    }

    const splitX = Math.floor(w * 0.45);
    ctx.strokeStyle = '#E2E8F0';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(splitX, 16);
    ctx.lineTo(splitX, h - 16);
    ctx.stroke();

    const rx0 = splitX + 20;
    const rx1 = w - 22;
    const rw = rx1 - rx0;

    if (props.mode === 'df-damped-regimes') {
      const tMax = 8;
      const res = solveDampedOscillator(props.massKg, props.kNm, props.bNsM, props.x0M, props.v0Ms, props.timeS, tMax, 220);

      // Left: Physical Spring-Dashpot-Mass rig
      const wallX = 36;
      const eqX = splitX * 0.54;
      const scalePx = 92 * props.zoom;
      const massX = Math.max(wallX + 74, Math.min(splitX - 46, eqX + res.xInst * scalePx));
      const rigY = h * 0.44;

      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(wallX, rigY - 56);
      ctx.lineTo(wallX, rigY + 56);
      ctx.stroke();

      // Equilibrium dashed line
      ctx.strokeStyle = '#94A3B8';
      ctx.setLineDash([4, 4]);
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(eqX, rigY - 58);
      ctx.lineTo(eqX, rigY + 58);
      ctx.stroke();
      ctx.setLineDash([]);

      // Spring (upper) and Dashpot (lower)
      drawSpringSegment(ctx, wallX, rigY - 18, massX - 24, rigY - 18, 7, 7, '#2563EB', 2.2);
      ctx.strokeStyle = '#64748B';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(wallX, rigY + 18);
      ctx.lineTo(wallX + 42, rigY + 18);
      ctx.stroke();
      ctx.fillStyle = '#FEF3C7';
      ctx.strokeStyle = '#D97706';
      ctx.lineWidth = 1.6;
      ctx.fillRect(wallX + 42, rigY + 8, 36, 20);
      ctx.strokeRect(wallX + 42, rigY + 8, 36, 20);
      ctx.beginPath();
      ctx.moveTo(wallX + 60, rigY + 18);
      ctx.lineTo(massX - 24, rigY + 18);
      ctx.stroke();

      // Mass block
      ctx.fillStyle = '#DBEAFE';
      ctx.strokeStyle = '#1D4ED8';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.roundRect(massX - 24, rigY - 30, 48, 60, 6);
      ctx.fill();
      ctx.stroke();
      if (props.showLabels) {
        ctx.fillStyle = '#1E3A8A';
        ctx.font = '700 11px "IBM Plex Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText(`m`, massX, rigY + 4);
      }

      // Force / velocity vectors
      if (props.showComponents) {
        const dragPx = Math.max(-54, Math.min(54, -props.bNsM * res.vInst * 3));
        drawArrow(ctx, massX, rigY + 42, massX + dragPx, rigY + 42, '#D97706', 2.2, 7);
        const springPx = Math.max(-54, Math.min(54, -props.kNm * res.xInst * 1.4));
        drawArrow(ctx, massX, rigY - 42, massX + springPx, rigY - 42, '#2563EB', 2.2, 7);
      }

      const regimeTag =
        res.regime === 'underdamped'
          ? 'Underdamped (zeta < 1)'
          : res.regime === 'critically-damped'
            ? 'Critical (zeta = 1)'
            : 'Overdamped (zeta > 1)';
      drawBadge(ctx, 20, 16, regimeTag, '#EFF6FF', '#93C5FD', '#1E40AF');
      drawBadge(
        ctx,
        20,
        h - 38,
        `b_crit=${formatNum(res.criticalB, 1)} | zeta=${formatNum(res.dampingRatioZeta, 2)}`,
        '#F8FAFC',
        '#CBD5E1',
        '#334155',
      );

      // Right: x(t) waveform + optional reference comparison + energy bar
      const gx0 = rx0 + 18;
      const gw = rw - 24;
      const cy = h * 0.43;
      const ampMax = Math.max(0.4, Math.abs(props.x0M) * 1.35 + Math.abs(props.v0Ms) / Math.max(1, res.omega0RadS));
      const yScale = (h * 0.27) / ampMax;

      ctx.strokeStyle = '#94A3B8';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(gx0, cy);
      ctx.lineTo(gx0 + gw, cy);
      ctx.moveTo(gx0, 52);
      ctx.lineTo(gx0, h - 98);
      ctx.stroke();

      if (props.compareRegimes) {
        const critRef = solveDampedOscillator(props.massKg, props.kNm, res.criticalB, props.x0M, props.v0Ms, props.timeS, tMax, 180);
        ctx.strokeStyle = '#059669';
        ctx.lineWidth = 1.6;
        ctx.setLineDash([5, 4]);
        ctx.beginPath();
        critRef.samples.forEach((s, i) => {
          const px = gx0 + (s.t / tMax) * gw;
          const py = cy - s.x * yScale;
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        });
        ctx.stroke();
        ctx.setLineDash([]);
      }

      if (res.regime === 'underdamped' && props.showComponents) {
        ctx.strokeStyle = '#DC2626';
        ctx.lineWidth = 1.2;
        ctx.setLineDash([4, 3]);
        ctx.beginPath();
        res.samples.forEach((s, i) => {
          const px = gx0 + (s.t / tMax) * gw;
          const py = cy - s.envelope * yScale;
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        });
        ctx.stroke();
        ctx.beginPath();
        res.samples.forEach((s, i) => {
          const px = gx0 + (s.t / tMax) * gw;
          const py = cy + s.envelope * yScale;
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        });
        ctx.stroke();
        ctx.setLineDash([]);
      }

      ctx.strokeStyle = '#2563EB';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      res.samples.forEach((s, i) => {
        const px = gx0 + (s.t / tMax) * gw;
        const py = cy - s.x * yScale;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.stroke();

      const curPx = gx0 + ((props.timeS % tMax) / tMax) * gw;
      const curPy = cy - res.xInst * yScale;
      ctx.fillStyle = '#DC2626';
      ctx.beginPath();
      ctx.arc(curPx, curPy, 5, 0, Math.PI * 2);
      ctx.fill();

      // Energy decay bar at bottom right
      const barY = h - 56;
      const eRatio = res.initialEnergyJ > 1e-8 ? Math.min(1, res.energyInstJ / res.initialEnergyJ) : 0;
      ctx.fillStyle = '#F1F5F9';
      ctx.fillRect(gx0, barY, gw, 14);
      ctx.fillStyle = '#059669';
      ctx.fillRect(gx0, barY, gw * eRatio, 14);
      ctx.strokeStyle = '#CBD5E1';
      ctx.strokeRect(gx0, barY, gw, 14);
      ctx.fillStyle = '#334155';
      ctx.font = '600 10px "IBM Plex Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillText(`Mechanical Energy Retained: ${formatNum(eRatio * 100, 1)}%`, gx0, barY - 6);

      drawBadge(ctx, rx0, 16, `x(t) & Envelope | t=${formatNum(props.timeS, 2)}s`, '#F8FAFC', '#CBD5E1', '#0F172A');
    } else if (props.mode === 'df-decrement-q') {
      const tMax = 10;
      const res = solveDampedOscillator(props.massKg, props.kNm, props.bNsM, props.x0M, props.v0Ms, props.timeS, tMax, 260);

      // Left: Ringdown Peaks & Decay Constants Card
      drawBadge(ctx, 20, 16, 'Log Decrement & Q Ringdown', '#ECFDF5', '#6EE7B7', '#065F46');
      const lx = 26;
      const lw = splitX - 52;
      const rows = [
        { label: 'Damped freq ω_d', val: res.omegaDRadS > 0 ? `${formatNum(res.omegaDRadS, 2)} rad/s` : '0 (non-osc)' },
        { label: 'Period T_d', val: Number.isFinite(res.periodDS) ? `${formatNum(res.periodDS, 3)} s` : '∞' },
        { label: 'Log decrement δ', val: Number.isFinite(res.logDecrementDelta) ? formatNum(res.logDecrementDelta, 3) : '∞' },
        { label: 'Quality factor Q', val: Number.isFinite(res.qualityFactorQ) ? formatNum(res.qualityFactorQ, 2) : '∞' },
        { label: 'Energy tau = 1/(2γ)', val: Number.isFinite(res.relaxationTimeTauS) ? `${formatNum(res.relaxationTimeTauS, 2)} s` : '∞' },
      ];

      rows.forEach((r, idx) => {
        const ry = 64 + idx * 48;
        ctx.fillStyle = '#F8FAFC';
        ctx.strokeStyle = '#E2E8F0';
        ctx.beginPath();
        ctx.roundRect(lx, ry, lw, 38, 6);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#475569';
        ctx.font = '600 10px "Inter", sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText(r.label, lx + 12, ry + 23);
        ctx.fillStyle = '#0F172A';
        ctx.font = '700 11px "IBM Plex Mono", monospace';
        ctx.textAlign = 'right';
        ctx.fillText(r.val, lx + lw - 12, ry + 23);
      });

      // Right: Peak markers x0, x1, x2... and energy decay curve
      const gx0 = rx0 + 18;
      const gw = rw - 24;
      const cy = h * 0.42;
      const ampMax = Math.max(0.4, Math.abs(props.x0M) * 1.3);
      const yScale = (h * 0.28) / ampMax;

      ctx.strokeStyle = '#94A3B8';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(gx0, cy);
      ctx.lineTo(gx0 + gw, cy);
      ctx.moveTo(gx0, 52);
      ctx.lineTo(gx0, h - 98);
      ctx.stroke();

      ctx.strokeStyle = '#2563EB';
      ctx.lineWidth = 2.3;
      ctx.beginPath();
      res.samples.forEach((s, i) => {
        const px = gx0 + (s.t / tMax) * gw;
        const py = cy - s.x * yScale;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.stroke();

      // Highlight local positive peaks
      if (res.regime === 'underdamped' && Number.isFinite(res.periodDS)) {
        let peakCount = 0;
        for (let i = 1; i < res.samples.length - 1; i++) {
          const prev = res.samples[i - 1];
          const cur = res.samples[i];
          const next = res.samples[i + 1];
          if (cur.x > prev.x && cur.x >= next.x && cur.x > 0.02 && peakCount < 5) {
            const px = gx0 + (cur.t / tMax) * gw;
            const py = cy - cur.x * yScale;
            ctx.fillStyle = '#DC2626';
            ctx.beginPath();
            ctx.arc(px, py, 4.5, 0, Math.PI * 2);
            ctx.fill();
            if (props.showLabels) {
              ctx.font = '700 9.5px "IBM Plex Mono", monospace';
              ctx.textAlign = 'center';
              ctx.fillText(`x${peakCount}`, px, py - 8);
            }
            peakCount++;
          }
        }
      }

      // Bottom-right Energy E(t)/E0 exponential plot
      const ey0 = h - 32;
      const eh = 56;
      ctx.strokeStyle = '#CBD5E1';
      ctx.beginPath();
      ctx.moveTo(gx0, ey0);
      ctx.lineTo(gx0 + gw, ey0);
      ctx.stroke();
      ctx.strokeStyle = '#059669';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      res.samples.forEach((s, i) => {
        const px = gx0 + (s.t / tMax) * gw;
        const frac = res.initialEnergyJ > 1e-8 ? s.energy / res.initialEnergyJ : 0;
        const py = ey0 - Math.min(1, frac) * eh;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.stroke();
      ctx.fillStyle = '#065F46';
      ctx.font = '600 10px "IBM Plex Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillText(`E(t)/E₀ exponential decay`, gx0, ey0 - eh - 6);

      drawBadge(
        ctx,
        rx0,
        16,
        `delta=${Number.isFinite(res.logDecrementDelta) ? formatNum(res.logDecrementDelta, 3) : 'inf'} | Q=${Number.isFinite(res.qualityFactorQ) ? formatNum(res.qualityFactorQ, 1) : 'inf'}`,
        '#F8FAFC',
        '#CBD5E1',
        '#0F172A',
      );
    } else if (props.mode === 'df-forced-resonance') {
      const tMax = 12;
      const forced = solveForcedOscillator(
        props.massKg,
        props.kNm,
        props.bNsM,
        props.f0N,
        props.driveOmegaRadS,
        props.x0M,
        props.v0Ms,
        props.timeS,
        tMax,
        240,
      );

      // Left: Time-domain Total vs Steady-State Response
      drawBadge(ctx, 20, 16, 'Transient + Steady Response', '#EFF6FF', '#93C5FD', '#1E40AF');
      const lx0 = 26;
      const lw = splitX - 46;
      const cy = h * 0.44;
      const maxAmp = Math.max(
        0.2,
        forced.steadyAmplitudeM * 1.4,
        ...forced.timeSamples.map((s) => Math.abs(s.xTotal)),
      );
      const yScale = (h * 0.29) / maxAmp;

      ctx.strokeStyle = '#94A3B8';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(lx0, cy);
      ctx.lineTo(lx0 + lw, cy);
      ctx.moveTo(lx0, 52);
      ctx.lineTo(lx0, h - 60);
      ctx.stroke();

      if (props.showTransientOverlay) {
        ctx.strokeStyle = '#94A3B8';
        ctx.lineWidth = 1.6;
        ctx.setLineDash([4, 3]);
        ctx.beginPath();
        forced.timeSamples.forEach((s, i) => {
          const px = lx0 + (s.t / tMax) * lw;
          const py = cy - s.xSteady * yScale;
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        });
        ctx.stroke();
        ctx.setLineDash([]);
      }

      ctx.strokeStyle = '#2563EB';
      ctx.lineWidth = 2.3;
      ctx.beginPath();
      forced.timeSamples.forEach((s, i) => {
        const px = lx0 + (s.t / tMax) * lw;
        const py = cy - (props.showTransientOverlay ? s.xTotal : s.xSteady) * yScale;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.stroke();

      const curPx = lx0 + ((props.timeS % tMax) / tMax) * lw;
      const curVal = props.showTransientOverlay ? forced.xTotalInstM : forced.xSteadyInstM;
      ctx.fillStyle = '#DC2626';
      ctx.beginPath();
      ctx.arc(curPx, cy - curVal * yScale, 4.5, 0, Math.PI * 2);
      ctx.fill();

      drawBadge(
        ctx,
        20,
        h - 38,
        `A=${formatNum(forced.steadyAmplitudeM, 3)}m | phi=${formatNum(forced.phaseLagDeg, 1)}deg`,
        '#F8FAFC',
        '#CBD5E1',
        '#334155',
      );

      // Right: Resonance Amplitude A(ω) (top) & Phase Lag φ(ω) (bottom)
      const gx0 = rx0 + 18;
      const gw = rw - 24;
      const topBase = h * 0.48;
      const topH = h * 0.34;
      const botBase = h - 32;
      const botH = h * 0.28;

      ctx.strokeStyle = '#94A3B8';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(gx0, topBase);
      ctx.lineTo(gx0 + gw, topBase);
      ctx.moveTo(gx0, botBase);
      ctx.lineTo(gx0 + gw, botBase);
      ctx.stroke();

      const maxSweepAmp = Math.max(0.2, ...forced.sweepPoints.map((p) => p.amplitudeM));
      const xNat = gx0 + (1 / 2.4) * gw;
      ctx.strokeStyle = '#CBD5E1';
      ctx.setLineDash([4, 3]);
      ctx.beginPath();
      ctx.moveTo(xNat, 52);
      ctx.lineTo(xNat, botBase);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.strokeStyle = '#DC2626';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      forced.sweepPoints.forEach((p, i) => {
        const px = gx0 + (p.ratio / 2.4) * gw;
        const py = topBase - (p.amplitudeM / maxSweepAmp) * topH;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.stroke();

      const curRatio = Math.min(2.4, props.driveOmegaRadS / forced.omega0RadS);
      const curAmpPxX = gx0 + (curRatio / 2.4) * gw;
      const curAmpPxY = topBase - (forced.steadyAmplitudeM / maxSweepAmp) * topH;
      ctx.fillStyle = '#DC2626';
      ctx.beginPath();
      ctx.arc(curAmpPxX, curAmpPxY, 5, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = '#7C3AED';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      forced.sweepPoints.forEach((p, i) => {
        const px = gx0 + (p.ratio / 2.4) * gw;
        const py = botBase - (p.phaseLagRad / Math.PI) * botH;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.stroke();

      const curPhiPxY = botBase - (forced.phaseLagRad / Math.PI) * botH;
      ctx.fillStyle = '#7C3AED';
      ctx.beginPath();
      ctx.arc(curAmpPxX, curPhiPxY, 5, 0, Math.PI * 2);
      ctx.fill();

      if (props.showAxisLabels) {
        ctx.fillStyle = '#475569';
        ctx.font = '600 9.5px "IBM Plex Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText('ω/ω₀ = 1', xNat, botBase + 14);
        ctx.textAlign = 'left';
        ctx.fillText('Phase φ(ω): 0° → 180°', gx0, botBase - botH - 6);
      }

      drawBadge(
        ctx,
        rx0,
        16,
        `Resonance ω_res=${formatNum(forced.resonantOmegaAmpRadS, 2)} rad/s`,
        '#FEF2F2',
        '#FCA5A5',
        '#991B1B',
      );
    } else {
      // df-power-impedance
      const forced = solveForcedOscillator(
        props.massKg,
        props.kNm,
        props.bNsM,
        props.f0N,
        props.driveOmegaRadS,
        0,
        0,
        props.timeS,
        10,
        160,
      );
      const imp = solveMechanicalImpedance(props.massKg, props.kNm, props.bNsM, props.f0N, props.driveOmegaRadS);

      // Left: Complex Mechanical Impedance Vector Triangle
      drawBadge(ctx, 20, 16, 'Mechanical Impedance Z_m', '#F5F3FF', '#C4B5FD', '#5B21B6');
      const ox = 88;
      const oy = h * 0.54;
      const maxComp = Math.max(
        1.5,
        imp.impedanceMag * 1.25,
        imp.resistanceRm * 1.25,
        Math.abs(imp.netReactanceXm) * 1.35,
      );
      const maxLen = Math.min(splitX - 150, h * 0.30);
      const zScale = maxLen / maxComp;

      ctx.strokeStyle = '#CBD5E1';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(32, oy);
      ctx.lineTo(splitX - 24, oy);
      ctx.moveTo(ox, 56);
      ctx.lineTo(ox, h - 56);
      ctx.stroke();

      if (props.showAxisLabels) {
        ctx.fillStyle = '#64748B';
        ctx.font = '600 9.5px "IBM Plex Mono", monospace';
        ctx.textAlign = 'right';
        ctx.fillText('Re(Z)', splitX - 26, oy - 6);
        ctx.textAlign = 'left';
        ctx.fillText('+i X_m', ox + 6, 66);
      }

      const rxEnd = ox + imp.resistanceRm * zScale;
      const zyEnd = oy - imp.netReactanceXm * zScale;
      drawArrow(ctx, ox, oy, rxEnd, oy, '#2563EB', 2.6, 8);
      if (Math.abs(zyEnd - oy) >= 4) {
        drawArrow(ctx, rxEnd, oy, rxEnd, zyEnd, '#D97706', 2.4, 8);
      }
      drawArrow(ctx, ox, oy, rxEnd, zyEnd, '#DC2626', 2.8, 9);

      if (props.showLabels) {
        const up = imp.netReactanceXm >= 0;
        const dy = Math.abs(zyEnd - oy);
        const mx = (ox + rxEnd) / 2;
        const my = (oy + zyEnd) / 2;

        ctx.font = '700 10px "IBM Plex Mono", monospace';

        // R_m sits on the opposite side of the real axis from X_m
        ctx.fillStyle = '#2563EB';
        ctx.textAlign = 'center';
        ctx.fillText(`R_m=${formatNum(imp.resistanceRm, 1)}`, mx, up ? oy + 16 : oy - 8);

        // X_m sits to the right of the vertical leg
        ctx.fillStyle = '#B45309';
        ctx.textAlign = 'left';
        const xmLabelY = dy >= 18 ? my + 3 : up ? zyEnd - 10 : zyEnd + 14;
        ctx.fillText(`X_m=${formatNum(imp.netReactanceXm, 1)}`, rxEnd + 8, xmLabelY);

        // |Z_m| sits outside the hypotenuse, clear of the vertical axis
        ctx.fillStyle = '#DC2626';
        ctx.textAlign = 'right';
        const zLabelX = Math.max(ox - 6, mx - 8);
        const zLabelY = up ? Math.min(oy - 14, my - 10) : Math.max(oy + 18, my + 16);
        ctx.fillText(`|Z_m|=${formatNum(imp.impedanceMag, 1)}`, zLabelX, zLabelY);
      }

      drawBadge(
        ctx,
        20,
        h - 38,
        `v_max=${formatNum(imp.velocityAmpMs, 2)} m/s | PF=${formatNum(imp.powerFactor, 2)}`,
        '#F8FAFC',
        '#CBD5E1',
        '#334155',
      );

      // Right: Power Absorption Spectrum <P(ω)> + FWHM Bandwidth
      const gx0 = rx0 + 18;
      const gw = rw - 24;
      const base = h - 48;
      const plotH = h - 112;

      ctx.strokeStyle = '#94A3B8';
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(gx0, base);
      ctx.lineTo(gx0 + gw, base);
      ctx.moveTo(gx0, 52);
      ctx.lineTo(gx0, base);
      ctx.stroke();

      // Natural frequency ω = ω₀ guide line
      const xNat = gx0 + (1 / 2.4) * gw;
      ctx.strokeStyle = '#CBD5E1';
      ctx.setLineDash([4, 3]);
      ctx.beginPath();
      ctx.moveTo(xNat, 52);
      ctx.lineTo(xNat, base);
      ctx.stroke();
      ctx.setLineDash([]);

      const pMax = Math.max(0.5, forced.peakAvgPowerW);
      ctx.strokeStyle = '#059669';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      forced.sweepPoints.forEach((p, i) => {
        const px = gx0 + (p.ratio / 2.4) * gw;
        const py = base - (p.avgPowerW / pMax) * plotH;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.stroke();

      // Half-power line
      const halfY = base - 0.5 * plotH;
      ctx.strokeStyle = '#CBD5E1';
      ctx.setLineDash([4, 3]);
      ctx.beginPath();
      ctx.moveTo(gx0, halfY);
      ctx.lineTo(gx0 + gw, halfY);
      ctx.stroke();
      ctx.setLineDash([]);

      if (props.showAxisLabels) {
        ctx.fillStyle = '#475569';
        ctx.font = '600 9.5px "IBM Plex Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText('ω/ω₀ = 1', xNat, base + 16);
        ctx.textAlign = 'right';
        ctx.fillText('½<P>_max', gx0 + gw - 4, halfY - 5);
      }

      const curRatio = Math.min(2.4, props.driveOmegaRadS / forced.omega0RadS);
      const curPx = gx0 + (curRatio / 2.4) * gw;
      const curPy = base - (forced.avgPowerW / pMax) * plotH;
      ctx.fillStyle = '#DC2626';
      ctx.beginPath();
      ctx.arc(curPx, curPy, 5.5, 0, Math.PI * 2);
      ctx.fill();

      drawBadge(
        ctx,
        rx0,
        16,
        `<P>=${formatNum(forced.avgPowerW, 2)}W | FWHM=${formatNum(forced.bandwidthDeltaOmegaRadS, 2)}`,
        '#ECFDF5',
        '#6EE7B7',
        '#065F46',
      );
    }

    ctx.restore();
  }, [props]);

  return (
    <canvas
      ref={canvasRef}
      aria-label={props.ariaLabel}
      className="w-full h-[460px] rounded-lg border border-slate-200 bg-white block"
    />
  );
}
