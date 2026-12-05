import { useEffect, useRef, useState } from 'react';
import type { DisplayOptionsState } from '../../components/simulation/SimulationWorkspace';
import {
  solveAdiabaticRamp,
  solveCanonicalPerturbation,
  solveLindstedtDuffing,
  solveMultiScaleVanDerPol,
  solveNonlinearDuffingResonance,
  solveRegularVsSecular,
} from '../../services/physics/perturbationTheoryMath';

export type PerturbationCanvasMode =
  | 'pt-regular-secular'
  | 'pt-lindstedt-multiscale'
  | 'pt-canonical-adiabatic'
  | 'pt-nonlinear-resonance';

export type LindstedtMultiScaleMode = 'lindstedt-duffing' | 'multiscale-vanderpol';
export type CanonicalAdiabaticMode = 'adiabatic-ramp' | 'canonical-pt';

export interface PerturbationTheoryCanvasProps {
  mode: PerturbationCanvasMode;
  timeS: number;
  displayOptions: DisplayOptionsState;
  // 1. Regular vs Secular
  regOmega0: number;
  regEpsilon: number;
  regAmplitude: number;
  regTMax: number;
  // 2. Lindstedt & Multiple-Scale
  lmsMode: LindstedtMultiScaleMode;
  lpOmega0: number;
  lpEpsilon: number;
  lpAmplitude: number;
  vdpEpsilon: number;
  vdpInitAmplitude: number;
  // 3. Canonical & Adiabatic
  caMode: CanonicalAdiabaticMode;
  adOmegaInit: number;
  adOmegaFinal: number;
  adRampRate: number;
  cpOmega0: number;
  cpEpsilon: number;
  cpQ0: number;
  // 4. Nonlinear Resonance
  resOmega0: number;
  resGamma: number;
  resEpsilon: number;
  resForce: number;
  resDriveOmega: number;
  resHighBranch: boolean;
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

export function PerturbationTheoryCanvas(props: PerturbationTheoryCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [canvasBox, setCanvasBox] = useState({ width: 580, height: 400 });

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

    const pad = 14;
    const gap = 12;
    const cardY = pad;
    const cardH = h - 2 * pad;

    // =========================================================================
    // 1. REGULAR PERTURBATION & SECULAR DIVERGENCE
    // =========================================================================
    if (props.mode === 'pt-regular-secular') {
      const res = solveRegularVsSecular({
        omega0: props.regOmega0,
        epsilon: props.regEpsilon,
        amplitude: props.regAmplitude,
        tMax: props.regTMax,
      });
      const idx = getSampleIndex(props.timeS, res.tMax, res.samples.length);
      const cur = res.samples[idx];

      const leftW = Math.round((w - 2 * pad - gap) * 0.6);
      const rightX = pad + leftW + gap;
      const rightW = w - rightX - pad;

      // Left Card: Waveforms
      drawCard(ctx, pad, cardY, leftW, cardH);
      ctx.fillStyle = '#0F172A';
      ctx.font = '700 12px system-ui, sans-serif';
      ctx.fillText('Duffing x(t)', pad + 12, cardY + 20);
      ctx.font = '600 10.5px system-ui, sans-serif';
      ctx.fillStyle = '#DC2626';
      ctx.textAlign = 'right';
      const tbText = Number.isFinite(res.breakdownTime)
        ? `t_break ≈ ${res.breakdownTime.toFixed(1)} s`
        : 't_break = ∞';
      ctx.fillText(tbText, pad + leftW - 12, cardY + 20);
      ctx.textAlign = 'left';

      // Legend
      ctx.font = '600 10px system-ui, sans-serif';
      ctx.fillStyle = '#2563EB';
      ctx.fillText('— Exact', pad + 12, cardY + 35);
      ctx.fillStyle = '#64748B';
      ctx.fillText('-- x₀', pad + 72, cardY + 35);
      ctx.fillStyle = '#DC2626';
      ctx.fillText('— x₀ + εx₁ (secular)', pad + 114, cardY + 35);

      const px0 = pad + 34;
      const pw = leftW - 46;
      const py0 = cardY + 46;
      const ph = cardH - 72;
      const yCap = Math.max(res.amplitude * 2.3, Math.min(res.maxRegularAbs * 1.08, res.amplitude * 3.8));
      const toX = (t: number) => px0 + (t / res.tMax) * pw;
      const toY = (val: number) => py0 + ph * 0.5 - (val / yCap) * (ph * 0.46);

      ctx.save();
      ctx.beginPath();
      ctx.rect(px0, py0, pw, ph);
      ctx.clip();

      // Zero line & ±A bounds
      ctx.strokeStyle = '#E2E8F0';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(px0, toY(0));
      ctx.lineTo(px0 + pw, toY(0));
      ctx.stroke();

      ctx.strokeStyle = '#CBD5E1';
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(px0, toY(res.amplitude));
      ctx.lineTo(px0 + pw, toY(res.amplitude));
      ctx.moveTo(px0, toY(-res.amplitude));
      ctx.lineTo(px0 + pw, toY(-res.amplitude));
      ctx.stroke();
      ctx.setLineDash([]);

      // x0 dashed
      ctx.strokeStyle = '#94A3B8';
      ctx.lineWidth = 1.4;
      ctx.setLineDash([4, 3]);
      ctx.beginPath();
      res.samples.forEach((s, i) => {
        const sx = toX(s.t);
        const sy = toY(s.x0);
        if (i === 0) ctx.moveTo(sx, sy);
        else ctx.lineTo(sx, sy);
      });
      ctx.stroke();
      ctx.setLineDash([]);

      // Regular perturbation (red)
      ctx.strokeStyle = '#DC2626';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      res.samples.forEach((s, i) => {
        const sx = toX(s.t);
        const sy = toY(s.xRegular);
        if (i === 0) ctx.moveTo(sx, sy);
        else ctx.lineTo(sx, sy);
      });
      ctx.stroke();

      // Exact ODE (blue)
      ctx.strokeStyle = '#2563EB';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      res.samples.forEach((s, i) => {
        const sx = toX(s.t);
        const sy = toY(s.xExact);
        if (i === 0) ctx.moveTo(sx, sy);
        else ctx.lineTo(sx, sy);
      });
      ctx.stroke();

      // Scrubber
      const curX = toX(cur.t);
      ctx.strokeStyle = '#0F172A';
      ctx.lineWidth = 1;
      ctx.setLineDash([2, 2]);
      ctx.beginPath();
      ctx.moveTo(curX, py0);
      ctx.lineTo(curX, py0 + ph);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.fillStyle = '#DC2626';
      ctx.beginPath();
      ctx.arc(curX, toY(cur.xRegular), 4, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#2563EB';
      ctx.beginPath();
      ctx.arc(curX, toY(cur.xExact), 4.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Axes border + labels
      ctx.strokeStyle = '#94A3B8';
      ctx.lineWidth = 1;
      ctx.strokeRect(px0, py0, pw, ph);
      if (props.displayOptions.showAxisLabels) {
        ctx.fillStyle = '#64748B';
        ctx.font = '600 10px system-ui, sans-serif';
        ctx.fillText(`+${yCap.toFixed(1)}`, pad + 6, py0 + 10);
        ctx.fillText(`-${yCap.toFixed(1)}`, pad + 6, py0 + ph - 2);
        ctx.fillText('0', px0, py0 + ph + 14);
        ctx.textAlign = 'right';
        ctx.fillText(`t = ${res.tMax.toFixed(0)} s`, px0 + pw, py0 + ph + 14);
        ctx.textAlign = 'left';
      }

      // Right Card: Error vs Time
      drawCard(ctx, rightX, cardY, rightW, cardH);
      ctx.fillStyle = '#0F172A';
      ctx.font = '700 12px system-ui, sans-serif';
      ctx.fillText('Secular Error', rightX + 12, cardY + 20);
      ctx.font = '600 10px system-ui, sans-serif';
      ctx.fillStyle = '#DC2626';
      ctx.fillText('— |x_reg − x_exact|', rightX + 12, cardY + 35);

      const ex0 = rightX + 34;
      const ew = rightW - 46;
      const ey0 = cardY + 46;
      const eh = cardH - 72;
      const eCap = Math.max(res.amplitude * 1.4, Math.min(res.finalAbsError * 1.15, res.amplitude * 2.8));
      const toEx = (t: number) => ex0 + (t / res.tMax) * ew;
      const toEy = (val: number) => ey0 + eh - (val / eCap) * eh;

      ctx.save();
      ctx.beginPath();
      ctx.rect(ex0, ey0, ew, eh);
      ctx.clip();

      // A threshold
      ctx.strokeStyle = '#059669';
      ctx.lineWidth = 1.4;
      ctx.setLineDash([4, 3]);
      ctx.beginPath();
      ctx.moveTo(ex0, toEy(res.amplitude));
      ctx.lineTo(ex0 + ew, toEy(res.amplitude));
      ctx.stroke();
      ctx.setLineDash([]);

      // Linear envelope |secular coeff|*t
      const secSlope =
        (Math.abs(props.regEpsilon) * 3 * Math.pow(res.amplitude, 3)) / (8 * res.omega0);
      ctx.strokeStyle = '#F59E0B';
      ctx.lineWidth = 1.5;
      ctx.setLineDash([4, 3]);
      ctx.beginPath();
      ctx.moveTo(toEx(0), toEy(0));
      ctx.lineTo(toEx(res.tMax), toEy(secSlope * res.tMax));
      ctx.stroke();
      ctx.setLineDash([]);

      // Actual error
      ctx.strokeStyle = '#DC2626';
      ctx.lineWidth = 2;
      ctx.beginPath();
      res.samples.forEach((s, i) => {
        const sx = toEx(s.t);
        const sy = toEy(s.absErrorRegular);
        if (i === 0) ctx.moveTo(sx, sy);
        else ctx.lineTo(sx, sy);
      });
      ctx.stroke();

      ctx.fillStyle = '#DC2626';
      ctx.beginPath();
      ctx.arc(toEx(cur.t), toEy(cur.absErrorRegular), 4.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      ctx.strokeStyle = '#94A3B8';
      ctx.lineWidth = 1;
      ctx.strokeRect(ex0, ey0, ew, eh);
      if (props.displayOptions.showAxisLabels) {
        ctx.fillStyle = '#059669';
        ctx.font = '600 9.5px system-ui, sans-serif';
        ctx.fillText(`Limit A = ${res.amplitude.toFixed(1)}`, ex0 + 6, Math.max(ey0 + 12, toEy(res.amplitude) - 4));
        ctx.fillStyle = '#64748B';
        ctx.fillText('0', ex0, ey0 + eh + 14);
        ctx.textAlign = 'right';
        ctx.fillText(`${res.tMax.toFixed(0)} s`, ex0 + ew, ey0 + eh + 14);
        ctx.textAlign = 'left';
      }
    }

    // =========================================================================
    // 2. LINDSTEDT-POINCARÉ & MULTIPLE-SCALE ANALYSIS
    // =========================================================================
    else if (props.mode === 'pt-lindstedt-multiscale') {
      const leftW = Math.round((w - 2 * pad - gap) * 0.58);
      const rightX = pad + leftW + gap;
      const rightW = w - rightX - pad;

      if (props.lmsMode === 'lindstedt-duffing') {
        const res = solveLindstedtDuffing({
          omega0: props.lpOmega0,
          epsilon: props.lpEpsilon,
          amplitude: props.lpAmplitude,
          tMax: 32,
        });
        const idx = getSampleIndex(props.timeS, res.tMax, res.samples.length);
        const cur = res.samples[idx];

        // Left Card: Exact vs Lindstedt vs Unshifted
        drawCard(ctx, pad, cardY, leftW, cardH);
        ctx.fillStyle = '#0F172A';
        ctx.font = '700 12px system-ui, sans-serif';
        ctx.fillText('Lindstedt vs Exact', pad + 12, cardY + 20);
        ctx.font = '600 10.5px system-ui, sans-serif';
        ctx.fillStyle = '#059669';
        ctx.textAlign = 'right';
        ctx.fillText(`ω_LP = ${res.omegaLindstedt.toFixed(3)} rad/s`, pad + leftW - 12, cardY + 20);
        ctx.textAlign = 'left';

        ctx.font = '600 10px system-ui, sans-serif';
        ctx.fillStyle = '#2563EB';
        ctx.fillText('— Exact', pad + 12, cardY + 35);
        ctx.fillStyle = '#059669';
        ctx.fillText('-- Lindstedt x_LP', pad + 72, cardY + 35);
        ctx.fillStyle = '#94A3B8';
        ctx.fillText('·· Unshifted ω₀t', pad + 170, cardY + 35);

        const px0 = pad + 32;
        const pw = leftW - 44;
        const py0 = cardY + 46;
        const ph = cardH - 72;
        const yCap = Math.max(res.maxExactAbs, res.maxApproxAbs) * 1.25;
        const toX = (t: number) => px0 + (t / res.tMax) * pw;
        const toY = (val: number) => py0 + ph * 0.5 - (val / yCap) * (ph * 0.45);

        ctx.save();
        ctx.beginPath();
        ctx.rect(px0, py0, pw, ph);
        ctx.clip();

        // Unshifted cos(omega0 t)
        ctx.strokeStyle = '#94A3B8';
        ctx.lineWidth = 1.3;
        ctx.setLineDash([2, 3]);
        ctx.beginPath();
        res.samples.forEach((s, i) => {
          const sx = toX(s.t);
          const sy = toY(res.amplitude * Math.cos(res.omega0 * s.t));
          if (i === 0) ctx.moveTo(sx, sy);
          else ctx.lineTo(sx, sy);
        });
        ctx.stroke();
        ctx.setLineDash([]);

        // Exact (blue)
        ctx.strokeStyle = '#2563EB';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        res.samples.forEach((s, i) => {
          const sx = toX(s.t);
          const sy = toY(s.xExact);
          if (i === 0) ctx.moveTo(sx, sy);
          else ctx.lineTo(sx, sy);
        });
        ctx.stroke();

        // Lindstedt (emerald dashed)
        ctx.strokeStyle = '#059669';
        ctx.lineWidth = 2;
        ctx.setLineDash([6, 4]);
        ctx.beginPath();
        res.samples.forEach((s, i) => {
          const sx = toX(s.t);
          const sy = toY(s.xApprox);
          if (i === 0) ctx.moveTo(sx, sy);
          else ctx.lineTo(sx, sy);
        });
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.fillStyle = '#2563EB';
        ctx.beginPath();
        ctx.arc(toX(cur.t), toY(cur.xExact), 4.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#059669';
        ctx.beginPath();
        ctx.arc(toX(cur.t), toY(cur.xApprox), 3.8, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        ctx.strokeStyle = '#94A3B8';
        ctx.strokeRect(px0, py0, pw, ph);
        if (props.displayOptions.showAxisLabels) {
          ctx.fillStyle = '#64748B';
          ctx.font = '600 10px system-ui, sans-serif';
          ctx.fillText(`t = 0`, px0, py0 + ph + 14);
          ctx.textAlign = 'right';
          ctx.fillText(`t = ${res.tMax.toFixed(0)} s`, px0 + pw, py0 + ph + 14);
          ctx.textAlign = 'left';
        }

        // Right Card: Phase Portrait (x, v / omegaLindstedt)
        drawCard(ctx, rightX, cardY, rightW, cardH);
        ctx.fillStyle = '#0F172A';
        ctx.font = '700 12px system-ui, sans-serif';
        ctx.fillText('Phase Orbit (x, v/ω)', rightX + 12, cardY + 20);
        ctx.font = '600 10px system-ui, sans-serif';
        ctx.fillStyle = '#059669';
        ctx.fillText(`RMS err: ${res.rmsError.toFixed(4)} m`, rightX + 12, cardY + 35);

        const cx = rightX + rightW * 0.5;
        const cy = cardY + 46 + (cardH - 64) * 0.5;
        const rad = Math.min(rightW * 0.36, (cardH - 76) * 0.42);
        const scaleV = res.omegaLindstedt;

        ctx.strokeStyle = '#E2E8F0';
        ctx.beginPath();
        ctx.moveTo(rightX + 16, cy);
        ctx.lineTo(rightX + rightW - 16, cy);
        ctx.moveTo(cx, cardY + 52);
        ctx.lineTo(cx, cardY + cardH - 18);
        ctx.stroke();

        // Exact closed loop
        ctx.strokeStyle = '#2563EB';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        res.samples.forEach((s, i) => {
          const sx = cx + (s.xExact / res.amplitude) * rad;
          const sy = cy - (s.vExact / (scaleV * res.amplitude)) * rad;
          if (i === 0) ctx.moveTo(sx, sy);
          else ctx.lineTo(sx, sy);
        });
        ctx.stroke();

        // Lindstedt loop
        ctx.strokeStyle = '#059669';
        ctx.lineWidth = 1.6;
        ctx.setLineDash([4, 3]);
        ctx.beginPath();
        res.samples.forEach((s, i) => {
          const sx = cx + (s.xApprox / res.amplitude) * rad;
          const sy = cy - (s.vApprox / (scaleV * res.amplitude)) * rad;
          if (i === 0) ctx.moveTo(sx, sy);
          else ctx.lineTo(sx, sy);
        });
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.fillStyle = '#2563EB';
        ctx.beginPath();
        ctx.arc(cx + (cur.xExact / res.amplitude) * rad, cy - (cur.vExact / (scaleV * res.amplitude)) * rad, 5, 0, Math.PI * 2);
        ctx.fill();
      } else {
        // Van der Pol Multiple-Scale Mode
        const res = solveMultiScaleVanDerPol({
          epsilon: props.vdpEpsilon,
          initialAmplitude: props.vdpInitAmplitude,
          tMax: 32,
        });
        const idx = getSampleIndex(props.timeS, res.tMax, res.samples.length);
        const cur = res.samples[idx];

        drawCard(ctx, pad, cardY, leftW, cardH);
        ctx.fillStyle = '#0F172A';
        ctx.font = '700 12px system-ui, sans-serif';
        ctx.fillText('Van der Pol x(t)', pad + 12, cardY + 20);
        ctx.font = '600 10.5px system-ui, sans-serif';
        ctx.fillStyle = '#D97706';
        ctx.textAlign = 'right';
        ctx.fillText(`A*(∞) = 2.00`, pad + leftW - 12, cardY + 20);
        ctx.textAlign = 'left';

        ctx.font = '600 10px system-ui, sans-serif';
        ctx.fillStyle = '#2563EB';
        ctx.fillText('— Exact x(t)', pad + 12, cardY + 35);
        ctx.fillStyle = '#D97706';
        ctx.fillText('-- Two-Timing ±A(εt)', pad + 92, cardY + 35);

        const px0 = pad + 32;
        const pw = leftW - 44;
        const py0 = cardY + 46;
        const ph = cardH - 72;
        const yCap = Math.max(2.6, res.initialAmplitude * 1.15);
        const toX = (t: number) => px0 + (t / res.tMax) * pw;
        const toY = (val: number) => py0 + ph * 0.5 - (val / yCap) * (ph * 0.45);

        ctx.save();
        ctx.beginPath();
        ctx.rect(px0, py0, pw, ph);
        ctx.clip();

        // ±Envelope (amber dashed)
        ctx.strokeStyle = '#D97706';
        ctx.lineWidth = 2;
        ctx.setLineDash([5, 3]);
        ctx.beginPath();
        res.samples.forEach((s, i) => {
          const sx = toX(s.t);
          const sy = toY(s.envelope);
          if (i === 0) ctx.moveTo(sx, sy);
          else ctx.lineTo(sx, sy);
        });
        ctx.stroke();

        ctx.beginPath();
        res.samples.forEach((s, i) => {
          const sx = toX(s.t);
          const sy = toY(-s.envelope);
          if (i === 0) ctx.moveTo(sx, sy);
          else ctx.lineTo(sx, sy);
        });
        ctx.stroke();
        ctx.setLineDash([]);

        // Fast exact oscillator
        ctx.strokeStyle = '#2563EB';
        ctx.lineWidth = 1.9;
        ctx.beginPath();
        res.samples.forEach((s, i) => {
          const sx = toX(s.t);
          const sy = toY(s.xExact);
          if (i === 0) ctx.moveTo(sx, sy);
          else ctx.lineTo(sx, sy);
        });
        ctx.stroke();

        ctx.fillStyle = '#2563EB';
        ctx.beginPath();
        ctx.arc(toX(cur.t), toY(cur.xExact), 4.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#D97706';
        ctx.beginPath();
        ctx.arc(toX(cur.t), toY(cur.envelope), 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        ctx.strokeStyle = '#94A3B8';
        ctx.strokeRect(px0, py0, pw, ph);

        // Right Card: Phase Portrait (x, v) spiralling onto limit cycle R = 2
        drawCard(ctx, rightX, cardY, rightW, cardH);
        ctx.fillStyle = '#0F172A';
        ctx.font = '700 12px system-ui, sans-serif';
        ctx.fillText('Phase Limit Cycle', rightX + 12, cardY + 20);
        ctx.font = '600 10px system-ui, sans-serif';
        ctx.fillStyle = '#059669';
        ctx.fillText('-- Limit cycle r = 2', rightX + 12, cardY + 35);

        const cx = rightX + rightW * 0.5;
        const cy = cardY + 46 + (cardH - 64) * 0.5;
        const maxR = Math.max(2.4, res.initialAmplitude * 1.12);
        const radScale = Math.min(rightW * 0.4, (cardH - 76) * 0.43) / maxR;

        ctx.strokeStyle = '#E2E8F0';
        ctx.beginPath();
        ctx.moveTo(rightX + 14, cy);
        ctx.lineTo(rightX + rightW - 14, cy);
        ctx.moveTo(cx, cardY + 50);
        ctx.lineTo(cx, cardY + cardH - 16);
        ctx.stroke();

        // Limit cycle circle r = 2
        ctx.strokeStyle = '#059669';
        ctx.lineWidth = 2;
        ctx.setLineDash([5, 3]);
        ctx.beginPath();
        ctx.arc(cx, cy, 2 * radScale, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);

        // Phase spiral
        ctx.strokeStyle = '#2563EB';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        res.samples.forEach((s, i) => {
          const sx = cx + s.xExact * radScale;
          const sy = cy - s.vExact * radScale;
          if (i === 0) ctx.moveTo(sx, sy);
          else ctx.lineTo(sx, sy);
        });
        ctx.stroke();

        ctx.fillStyle = '#DC2626';
        ctx.beginPath();
        ctx.arc(cx + cur.xExact * radScale, cy - cur.vExact * radScale, 5, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // =========================================================================
    // 3. CANONICAL PERTURBATION & ADIABATIC INVARIANTS
    // =========================================================================
    else if (props.mode === 'pt-canonical-adiabatic') {
      const leftW = Math.round((w - 2 * pad - gap) * 0.56);
      const rightX = pad + leftW + gap;
      const rightW = w - rightX - pad;

      if (props.caMode === 'adiabatic-ramp') {
        const res = solveAdiabaticRamp({
          mass: 1.0,
          omegaInitial: props.adOmegaInit,
          omegaFinal: props.adOmegaFinal,
          rampRate: props.adRampRate,
          q0: 1.6,
          p0: 0.0,
          tMax: 44,
        });
        const idx = getSampleIndex(props.timeS, res.tMax, res.samples.length);
        const cur = res.samples[idx];

        drawCard(ctx, pad, cardY, leftW, cardH);
        ctx.fillStyle = '#0F172A';
        ctx.font = '700 12px system-ui, sans-serif';
        ctx.fillText('Adiabatic Action I & E', pad + 12, cardY + 20);
        ctx.font = '600 10.5px system-ui, sans-serif';
        ctx.fillStyle = res.maxAdiabaticity < 0.15 ? '#059669' : '#DC2626';
        ctx.textAlign = 'right';
        ctx.fillText(`ε_ad = ${res.maxAdiabaticity.toFixed(2)}`, pad + leftW - 12, cardY + 20);
        ctx.textAlign = 'left';

        ctx.font = '600 10px system-ui, sans-serif';
        ctx.fillStyle = '#059669';
        ctx.fillText('— I(t)/I₀', pad + 12, cardY + 35);
        ctx.fillStyle = '#2563EB';
        ctx.fillText('— E(t)/E₀', pad + 72, cardY + 35);
        ctx.fillStyle = '#D97706';
        ctx.fillText('-- ω(t)/ω₀', pad + 136, cardY + 35);

        const px0 = pad + 32;
        const pw = leftW - 44;
        const py0 = cardY + 46;
        const ph = cardH - 72;
        const e0 = Math.max(1e-6, res.samples[0].energy);
        const i0 = Math.max(1e-6, res.initialAction);
        const w0 = Math.max(1e-6, res.omegaInitial);

        let maxRatio = 1.6;
        for (const s of res.samples) {
          maxRatio = Math.max(maxRatio, s.energy / e0, s.action / i0, s.omega / w0);
        }
        maxRatio *= 1.12;

        const toX = (t: number) => px0 + (t / res.tMax) * pw;
        const toY = (r: number) => py0 + ph - (r / maxRatio) * (ph * 0.92);

        ctx.save();
        ctx.beginPath();
        ctx.rect(px0, py0, pw, ph);
        ctx.clip();

        // Reference 1.0 line
        ctx.strokeStyle = '#E2E8F0';
        ctx.beginPath();
        ctx.moveTo(px0, toY(1));
        ctx.lineTo(px0 + pw, toY(1));
        ctx.stroke();

        // omega(t)/w0
        ctx.strokeStyle = '#D97706';
        ctx.lineWidth = 1.6;
        ctx.setLineDash([4, 3]);
        ctx.beginPath();
        res.samples.forEach((s, i) => {
          const sx = toX(s.t);
          const sy = toY(s.omega / w0);
          if (i === 0) ctx.moveTo(sx, sy);
          else ctx.lineTo(sx, sy);
        });
        ctx.stroke();
        ctx.setLineDash([]);

        // Energy E/E0
        ctx.strokeStyle = '#2563EB';
        ctx.lineWidth = 2;
        ctx.beginPath();
        res.samples.forEach((s, i) => {
          const sx = toX(s.t);
          const sy = toY(s.energy / e0);
          if (i === 0) ctx.moveTo(sx, sy);
          else ctx.lineTo(sx, sy);
        });
        ctx.stroke();

        // Action I/I0
        ctx.strokeStyle = '#059669';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        res.samples.forEach((s, i) => {
          const sx = toX(s.t);
          const sy = toY(s.action / i0);
          if (i === 0) ctx.moveTo(sx, sy);
          else ctx.lineTo(sx, sy);
        });
        ctx.stroke();

        ctx.fillStyle = '#059669';
        ctx.beginPath();
        ctx.arc(toX(cur.t), toY(cur.action / i0), 4.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#2563EB';
        ctx.beginPath();
        ctx.arc(toX(cur.t), toY(cur.energy / e0), 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        ctx.strokeStyle = '#94A3B8';
        ctx.strokeRect(px0, py0, pw, ph);
        if (props.displayOptions.showAxisLabels) {
          ctx.fillStyle = '#64748B';
          ctx.font = '600 10px system-ui, sans-serif';
          ctx.fillText('1.0', pad + 6, toY(1) + 4);
          ctx.fillText('0', px0, py0 + ph + 14);
          ctx.textAlign = 'right';
          ctx.fillText(`${res.tMax.toFixed(0)} s`, px0 + pw, py0 + ph + 14);
          ctx.textAlign = 'left';
        }

        // Right Card: Adiabatic Phase-Space Ellipse
        drawCard(ctx, rightX, cardY, rightW, cardH);
        ctx.fillStyle = '#0F172A';
        ctx.font = '700 12px system-ui, sans-serif';
        ctx.fillText('Phase-Space Ellipse', rightX + 12, cardY + 20);
        ctx.font = '600 10px system-ui, sans-serif';
        ctx.fillStyle = '#059669';
        ctx.fillText(`ΔI/I₀ = ${(res.relativeActionDrift * 100).toFixed(2)}%`, rightX + 12, cardY + 35);

        const cx = rightX + rightW * 0.5;
        const cy = cardY + 46 + (cardH - 64) * 0.5;
        let qMax = 1.8;
        let pMax = 1.8;
        for (const s of res.samples) {
          const ampQ = Math.sqrt((2 * s.energy) / (res.mass * s.omega * s.omega));
          const ampP = Math.sqrt(2 * res.mass * s.energy);
          qMax = Math.max(qMax, ampQ, Math.abs(s.q));
          pMax = Math.max(pMax, ampP, Math.abs(s.p));
        }
        const halfW = rightW * 0.39;
        const halfH = (cardH - 80) * 0.43;

        ctx.strokeStyle = '#E2E8F0';
        ctx.beginPath();
        ctx.moveTo(rightX + 14, cy);
        ctx.lineTo(rightX + rightW - 14, cy);
        ctx.moveTo(cx, cardY + 50);
        ctx.lineTo(cx, cardY + cardH - 16);
        ctx.stroke();

        // Initial ellipse
        const initAmpQ = Math.sqrt((2 * res.samples[0].energy) / (res.mass * res.omegaInitial * res.omegaInitial));
        const initAmpP = Math.sqrt(2 * res.mass * res.samples[0].energy);
        ctx.strokeStyle = '#94A3B8';
        ctx.lineWidth = 1.4;
        ctx.setLineDash([4, 3]);
        ctx.beginPath();
        ctx.ellipse(cx, cy, (initAmpQ / qMax) * halfW, (initAmpP / pMax) * halfH, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);

        // Instantaneous ellipse
        const curAmpQ = Math.sqrt((2 * cur.energy) / (res.mass * cur.omega * cur.omega));
        const curAmpP = Math.sqrt(2 * res.mass * cur.energy);
        ctx.strokeStyle = '#059669';
        ctx.fillStyle = 'rgba(16, 185, 129, 0.14)';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.ellipse(cx, cy, (curAmpQ / qMax) * halfW, (curAmpP / pMax) * halfH, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#2563EB';
        ctx.beginPath();
        ctx.arc(cx + (cur.q / qMax) * halfW, cy - (cur.p / pMax) * halfH, 5, 0, Math.PI * 2);
        ctx.fill();
      } else {
        // Canonical Perturbation Mode
        const res = solveCanonicalPerturbation({
          mass: 1.0,
          omega0: props.cpOmega0,
          epsilon: props.cpEpsilon,
          q0: props.cpQ0,
          p0: 0,
          tMax: 14,
        });
        const idx = getSampleIndex(props.timeS, res.tMax, res.samples.length);
        const cur = res.samples[idx];

        drawCard(ctx, pad, cardY, leftW, cardH);
        ctx.fillStyle = '#0F172A';
        ctx.font = '700 12px system-ui, sans-serif';
        ctx.fillText("Bare J vs Canonical J'", pad + 12, cardY + 20);
        ctx.font = '600 10px system-ui, sans-serif';
        ctx.fillStyle = '#DC2626';
        ctx.fillText('— Bare J(t)', pad + 12, cardY + 35);
        ctx.fillStyle = '#059669';
        ctx.fillText("— J'(t) = J − ε ∂S₁/∂θ", pad + 88, cardY + 35);

        const px0 = pad + 38;
        const pw = leftW - 50;
        const py0 = cardY + 46;
        const ph = cardH - 72;

        let jMin = Infinity;
        let jMax = -Infinity;
        for (const s of res.samples) {
          jMin = Math.min(jMin, s.bareActionJ, s.transformedActionJPrime);
          jMax = Math.max(jMax, s.bareActionJ, s.transformedActionJPrime);
        }
        const span = Math.max(0.15, jMax - jMin);
        const lo = jMin - span * 0.25;
        const hi = jMax + span * 0.25;
        const toX = (t: number) => px0 + (t / res.tMax) * pw;
        const toY = (v: number) => py0 + ph - ((v - lo) / (hi - lo)) * ph;

        ctx.save();
        ctx.beginPath();
        ctx.rect(px0, py0, pw, ph);
        ctx.clip();

        ctx.strokeStyle = '#DC2626';
        ctx.lineWidth = 1.9;
        ctx.beginPath();
        res.samples.forEach((s, i) => {
          const sx = toX(s.t);
          const sy = toY(s.bareActionJ);
          if (i === 0) ctx.moveTo(sx, sy);
          else ctx.lineTo(sx, sy);
        });
        ctx.stroke();

        ctx.strokeStyle = '#059669';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        res.samples.forEach((s, i) => {
          const sx = toX(s.t);
          const sy = toY(s.transformedActionJPrime);
          if (i === 0) ctx.moveTo(sx, sy);
          else ctx.lineTo(sx, sy);
        });
        ctx.stroke();

        ctx.fillStyle = '#DC2626';
        ctx.beginPath();
        ctx.arc(toX(cur.t), toY(cur.bareActionJ), 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#059669';
        ctx.beginPath();
        ctx.arc(toX(cur.t), toY(cur.transformedActionJPrime), 4.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        ctx.strokeStyle = '#94A3B8';
        ctx.strokeRect(px0, py0, pw, ph);
        if (props.displayOptions.showAxisLabels) {
          ctx.fillStyle = '#64748B';
          ctx.font = '600 9.5px system-ui, sans-serif';
          ctx.fillText(hi.toFixed(2), pad + 6, py0 + 10);
          ctx.fillText(lo.toFixed(2), pad + 6, py0 + ph - 2);
        }

        // Right Card: Phase Trajectory
        drawCard(ctx, rightX, cardY, rightW, cardH);
        ctx.fillStyle = '#0F172A';
        ctx.font = '700 12px system-ui, sans-serif';
        ctx.fillText('Perturbed Phase Orbit', rightX + 12, cardY + 20);
        ctx.font = '600 10px system-ui, sans-serif';
        ctx.fillStyle = '#059669';
        ctx.fillText(`ΔJ' spread = ${res.transformedActionSpread.toFixed(3)}`, rightX + 12, cardY + 35);

        const cx = rightX + rightW * 0.5;
        const cy = cardY + 46 + (cardH - 64) * 0.5;
        let maxQ = 0.5;
        let maxP = 0.5;
        for (const s of res.samples) {
          maxQ = Math.max(maxQ, Math.abs(s.q));
          maxP = Math.max(maxP, Math.abs(s.p));
        }
        const halfW = rightW * 0.39;
        const halfH = (cardH - 80) * 0.43;

        ctx.strokeStyle = '#E2E8F0';
        ctx.beginPath();
        ctx.moveTo(rightX + 14, cy);
        ctx.lineTo(rightX + rightW - 14, cy);
        ctx.moveTo(cx, cardY + 50);
        ctx.lineTo(cx, cardY + cardH - 16);
        ctx.stroke();

        ctx.strokeStyle = '#2563EB';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        res.samples.forEach((s, i) => {
          const sx = cx + (s.q / maxQ) * halfW;
          const sy = cy - (s.p / maxP) * halfH;
          if (i === 0) ctx.moveTo(sx, sy);
          else ctx.lineTo(sx, sy);
        });
        ctx.stroke();

        ctx.fillStyle = '#059669';
        ctx.beginPath();
        ctx.arc(cx + (cur.q / maxQ) * halfW, cy - (cur.p / maxP) * halfH, 5, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // =========================================================================
    // 4. NONLINEAR RESONANCE & JUMP HYSTERESIS
    // =========================================================================
    else if (props.mode === 'pt-nonlinear-resonance') {
      const res = solveNonlinearDuffingResonance({
        omega0: props.resOmega0,
        gamma: props.resGamma,
        epsilon: props.resEpsilon,
        forceAmplitude: props.resForce,
        driveOmega: props.resDriveOmega,
        initialHighBranch: props.resHighBranch,
      });

      const leftW = Math.round((w - 2 * pad - gap) * 0.58);
      const rightX = pad + leftW + gap;
      const rightW = w - rightX - pad;

      // Left Card: Frequency Response A(Omega)
      drawCard(ctx, pad, cardY, leftW, cardH);
      ctx.fillStyle = '#0F172A';
      ctx.font = '700 12px system-ui, sans-serif';
      ctx.fillText('Duffing Response A(Ω)', pad + 12, cardY + 20);
      ctx.font = '600 10.5px system-ui, sans-serif';
      ctx.fillStyle = res.hasBistableRegion ? '#D97706' : '#059669';
      ctx.textAlign = 'right';
      ctx.fillText(res.hasBistableRegion ? 'Bistable' : 'Single-valued', pad + leftW - 12, cardY + 20);
      ctx.textAlign = 'left';

      ctx.font = '600 10px system-ui, sans-serif';
      ctx.fillStyle = '#2563EB';
      ctx.fillText('— Stable', pad + 12, cardY + 35);
      ctx.fillStyle = '#DC2626';
      ctx.fillText('-- Unstable', pad + 68, cardY + 35);
      ctx.fillStyle = '#64748B';
      ctx.fillText('·· Backbone', pad + 138, cardY + 35);

      const px0 = pad + 34;
      const pw = leftW - 46;
      const py0 = cardY + 46;
      const ph = cardH - 72;

      let aMax = Math.max(res.linearPeakAmplitude * 1.15, res.steadyStateAmplitude * 1.15, 1.2);
      for (const p of res.upperBranch) aMax = Math.max(aMax, p.amplitude * 1.12);
      for (const p of res.lowerBranch) aMax = Math.max(aMax, p.amplitude * 1.12);

      const toX = (om: number) => px0 + ((om - res.omegaMin) / (res.omegaMax - res.omegaMin)) * pw;
      const toY = (amp: number) => py0 + ph - (amp / aMax) * (ph * 0.94);

      ctx.save();
      ctx.beginPath();
      ctx.rect(px0, py0, pw, ph);
      ctx.clip();

      // Natural frequency marker
      ctx.strokeStyle = '#E2E8F0';
      ctx.beginPath();
      ctx.moveTo(toX(res.omega0), py0);
      ctx.lineTo(toX(res.omega0), py0 + ph);
      ctx.stroke();

      // Backbone curve
      if (res.backboneCurve.length > 1) {
        ctx.strokeStyle = '#94A3B8';
        ctx.lineWidth = 1.6;
        ctx.setLineDash([4, 3]);
        ctx.beginPath();
        res.backboneCurve.forEach((p, i) => {
          const sx = toX(p.omega);
          const sy = toY(p.amplitude);
          if (i === 0) ctx.moveTo(sx, sy);
          else ctx.lineTo(sx, sy);
        });
        ctx.stroke();
        ctx.setLineDash([]);
      }

      // Lower & Upper stable branches
      const drawPoly = (pts: typeof res.lowerBranch, color: string, dashed = false) => {
        if (pts.length < 2) return;
        ctx.strokeStyle = color;
        ctx.lineWidth = dashed ? 1.8 : 2.5;
        if (dashed) ctx.setLineDash([5, 3]);
        ctx.beginPath();
        pts.forEach((p, i) => {
          const sx = toX(p.omega);
          const sy = toY(p.amplitude);
          if (i === 0) ctx.moveTo(sx, sy);
          else ctx.lineTo(sx, sy);
        });
        ctx.stroke();
        ctx.setLineDash([]);
      };

      drawPoly(res.lowerBranch, '#2563EB', false);
      drawPoly(res.upperBranch, '#2563EB', false);
      drawPoly(res.unstableBranch, '#DC2626', true);

      // Drive omega line + roots
      const dx = toX(res.driveOmega);
      ctx.strokeStyle = '#059669';
      ctx.lineWidth = 1.5;
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(dx, py0);
      ctx.lineTo(dx, py0 + ph);
      ctx.stroke();
      ctx.setLineDash([]);

      res.driveRoots.forEach((rt) => {
        ctx.fillStyle = rt.stable ? '#059669' : '#DC2626';
        ctx.beginPath();
        ctx.arc(dx, toY(rt.amplitude), rt.stable ? 4.5 : 3.8, 0, Math.PI * 2);
        ctx.fill();
      });

      // Active simulated steady-state marker
      ctx.strokeStyle = '#D97706';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(dx, toY(res.steadyStateAmplitude), 7.5, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      ctx.strokeStyle = '#94A3B8';
      ctx.strokeRect(px0, py0, pw, ph);
      if (props.displayOptions.showAxisLabels) {
        ctx.fillStyle = '#64748B';
        ctx.font = '600 10px system-ui, sans-serif';
        ctx.fillText(`${res.omegaMin.toFixed(1)}`, px0, py0 + ph + 14);
        ctx.fillText(`ω₀=${res.omega0.toFixed(1)}`, toX(res.omega0) - 14, py0 + ph + 14);
        ctx.textAlign = 'right';
        ctx.fillText(`${res.omegaMax.toFixed(1)}`, px0 + pw, py0 + ph + 14);
        ctx.textAlign = 'left';
      }

      // Right Card: Driven Steady-State Waveform
      drawCard(ctx, rightX, cardY, rightW, cardH);
      ctx.fillStyle = '#0F172A';
      ctx.font = '700 12px system-ui, sans-serif';
      ctx.fillText('Steady-State x(t)', rightX + 12, cardY + 20);
      ctx.font = '600 10px system-ui, sans-serif';
      ctx.fillStyle = '#D97706';
      ctx.fillText(`A_sim = ${res.steadyStateAmplitude.toFixed(2)} m`, rightX + 12, cardY + 35);

      const traj = res.drivenTrajectory;
      const tWin = traj[traj.length - 1]?.t ?? 10;
      const idx = getSampleIndex(props.timeS, tWin, traj.length);
      const cur = traj[idx];

      const wx0 = rightX + 30;
      const ww = rightW - 42;
      const wy0 = cardY + 46;
      const wh = cardH - 72;
      const yCap = Math.max(1.2, res.steadyStateAmplitude * 1.25, props.resForce * 1.15);
      const toWx = (t: number) => wx0 + (t / tWin) * ww;
      const toWy = (val: number) => wy0 + wh * 0.5 - (val / yCap) * (wh * 0.44);

      ctx.save();
      ctx.beginPath();
      ctx.rect(wx0, wy0, ww, wh);
      ctx.clip();

      ctx.strokeStyle = '#E2E8F0';
      ctx.beginPath();
      ctx.moveTo(wx0, toWy(0));
      ctx.lineTo(wx0 + ww, toWy(0));
      ctx.stroke();

      // Drive force scaled
      ctx.strokeStyle = '#94A3B8';
      ctx.lineWidth = 1.4;
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      traj.forEach((s, i) => {
        const sx = toWx(s.t);
        const sy = toWy(s.drive);
        if (i === 0) ctx.moveTo(sx, sy);
        else ctx.lineTo(sx, sy);
      });
      ctx.stroke();
      ctx.setLineDash([]);

      // x(t)
      ctx.strokeStyle = '#2563EB';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      traj.forEach((s, i) => {
        const sx = toWx(s.t);
        const sy = toWy(s.x);
        if (i === 0) ctx.moveTo(sx, sy);
        else ctx.lineTo(sx, sy);
      });
      ctx.stroke();

      if (cur) {
        ctx.fillStyle = '#D97706';
        ctx.beginPath();
        ctx.arc(toWx(cur.t), toWy(cur.x), 4.5, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      ctx.strokeStyle = '#94A3B8';
      ctx.strokeRect(wx0, wy0, ww, wh);
      if (props.displayOptions.showAxisLabels) {
        ctx.fillStyle = '#64748B';
        ctx.font = '600 10px system-ui, sans-serif';
        ctx.fillText('0', wx0, wy0 + wh + 14);
        ctx.textAlign = 'right';
        ctx.fillText('5 drive cycles', wx0 + ww, wy0 + wh + 14);
        ctx.textAlign = 'left';
      }
    }

    ctx.restore();
  }, [canvasBox, props]);

  return (
    <canvas
      ref={canvasRef}
      data-testid="perturbation-theory-canvas"
      className="w-full h-[380px] sm:h-[420px] rounded-xl border border-slate-200 bg-slate-50 block"
    />
  );
}
