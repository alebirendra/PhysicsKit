import { useEffect, useRef, useState } from 'react';
import type { DisplayOptionsState } from '../../components/simulation/SimulationWorkspace';
import {
  solveAdaptiveOscillator,
  solveCentralForceAndChaos,
  solveEulerVsRk4,
  solveSymplecticVerlet,
} from '../../services/physics/numericalMethodsMath';

export type NumericalMethodsCanvasMode =
  | 'nm-euler-rk4'
  | 'nm-adaptive-oscillator'
  | 'nm-symplectic-verlet'
  | 'nm-central-chaos';

export interface NumericalMethodsCanvasProps {
  mode: NumericalMethodsCanvasMode;
  timeS: number;
  displayOptions: DisplayOptionsState;
  // 1. Euler vs RK4
  omega0: number;
  stepDt: number;
  horizonT: number;
  // 2. Adaptive Oscillator
  tolerance: number;
  nonlinearityMu: number;
  adaptiveHorizonT: number;
  // 3. Symplectic Verlet
  theta0Deg: number;
  verletDt: number;
  verletHorizonS: number;
  // 4. Central & Chaos
  eccentricity: number;
  orbitDt: number;
  chaosDelta0: number;
  chaosHorizonS: number;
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

export function NumericalMethodsCanvas(props: NumericalMethodsCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [size, setSize] = useState({ width: 760, height: 440 });

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const ro = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = Math.max(360, Math.floor(entry.contentRect.width));
        const h = Math.max(390, Math.min(500, Math.floor(w * 0.58)));
        setSize({ width: w, height: h });
      }
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = window.devicePixelRatio || 1;
    canvas.width = size.width * dpr;
    canvas.height = size.height * dpr;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.save();
    ctx.scale(dpr, dpr);
    const W = size.width;
    const H = size.height;

    ctx.fillStyle = '#F8FAFC';
    ctx.fillRect(0, 0, W, H);
    if (props.displayOptions.showGrid) drawGrid(ctx, W, H, 32);

    const pad = 16;

    if (props.mode === 'nm-euler-rk4') {
      const res = solveEulerVsRk4({
        omega0: props.omega0,
        dt: props.stepDt,
        totalTimeS: props.horizonT,
      });

      const leftW = Math.floor((W - pad * 3) * 0.58);
      const rightW = W - pad * 3 - leftW;
      const cardH = H - pad * 2;
      drawCard(ctx, pad, pad, leftW, cardH);
      drawCard(ctx, pad * 2 + leftW, pad, rightW, cardH);

      // Left: Time series x(t)
      ctx.fillStyle = '#0F172A';
      ctx.font = 'bold 12px sans-serif';
      ctx.fillText('Oscillator x(t): Euler, Heun & RK4', pad + 14, pad + 24);

      const gx0 = pad + 38;
      const gx1 = pad + leftW - 18;
      const gy0 = pad + 56;
      const gy1 = pad + cardH - 42;
      const midY = (gy0 + gy1) * 0.5;
      const ampScale = (gy1 - gy0) * 0.22;

      ctx.strokeStyle = '#94A3B8';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(gx0, midY);
      ctx.lineTo(gx1, midY);
      ctx.moveTo(gx0, gy0);
      ctx.lineTo(gx0, gy1);
      ctx.stroke();

      const progressFrac = (props.timeS % 8) / 8;
      const activeEndT = Math.max(props.horizonT * 0.15, progressFrac * props.horizonT);
      const mapX = (t: number) => gx0 + (t / props.horizonT) * (gx1 - gx0);
      const mapY = (x: number) =>
        Math.max(gy0 + 4, Math.min(gy1 - 4, midY - x * ampScale));

      const drawCurve = (
        getter: (s: (typeof res.samples)[number]) => number,
        color: string,
        width: number,
        dashed = false,
      ) => {
        ctx.save();
        ctx.strokeStyle = color;
        ctx.lineWidth = width;
        if (dashed) ctx.setLineDash([5, 4]);
        ctx.beginPath();
        let started = false;
        for (const s of res.samples) {
          const px = mapX(s.t);
          const py = mapY(getter(s));
          if (!started) {
            ctx.moveTo(px, py);
            started = true;
          } else {
            ctx.lineTo(px, py);
          }
        }
        ctx.stroke();
        ctx.restore();
      };

      drawCurve((s) => s.exactX, '#64748B', 1.6, true);
      drawCurve((s) => s.eulerX, '#DC2626', 2.0);
      drawCurve((s) => s.modEulerX, '#D97706', 2.0);
      drawCurve((s) => s.rk4X, '#059669', 2.4);

      // Animated sweep cursor
      const cursorPx = mapX(activeEndT);
      ctx.save();
      ctx.strokeStyle = 'rgba(37, 99, 235, 0.35)';
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(cursorPx, gy0);
      ctx.lineTo(cursorPx, gy1);
      ctx.stroke();
      ctx.restore();

      if (props.displayOptions.showAxisLabels) {
        ctx.fillStyle = '#475569';
        ctx.font = '600 11px sans-serif';
        ctx.fillText('t (s)', gx1 - 24, midY + 15);
        ctx.fillText('x(t)', gx0 - 26, gy0 + 10);
      }

      // Legend at bottom of left card
      const legendItems = [
        { label: 'Exact', color: '#64748B' },
        { label: 'Euler O(h)', color: '#DC2626' },
        { label: 'Heun O(h²)', color: '#D97706' },
        { label: 'RK4 O(h⁴)', color: '#059669' },
      ];
      let lx = pad + 18;
      for (const item of legendItems) {
        ctx.fillStyle = item.color;
        ctx.fillRect(lx, pad + cardH - 22, 10, 10);
        ctx.fillStyle = '#334155';
        ctx.font = '600 10px sans-serif';
        ctx.fillText(item.label, lx + 14, pad + cardH - 13);
        lx += Math.max(66, Math.floor((leftW - 36) / 4));
      }

      // Right card: Log-log Convergence & Energy Gain
      const rx = pad * 2 + leftW;
      ctx.fillStyle = '#0F172A';
      ctx.font = 'bold 12px sans-serif';
      ctx.fillText('Log–Log Convergence Rate', rx + 14, pad + 24);

      const cx0 = rx + 44;
      const cx1 = rx + rightW - 18;
      const cy0 = pad + 56;
      const cy1 = pad + cardH - 72;

      ctx.strokeStyle = '#94A3B8';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(cx0, cy1);
      ctx.lineTo(cx1, cy1);
      ctx.moveTo(cx0, cy0);
      ctx.lineTo(cx0, cy1);
      ctx.stroke();

      const minLogDt = Math.log10(0.025);
      const maxLogDt = Math.log10(0.32);
      const minLogErr = -7;
      const maxLogErr = 0.5;
      const mapLogX = (dtVal: number) =>
        cx0 +
        ((Math.log10(dtVal) - minLogDt) / (maxLogDt - minLogDt)) * (cx1 - cx0);
      const mapLogY = (err: number) => {
        const clamped = Math.max(minLogErr, Math.min(maxLogErr, Math.log10(Math.max(1e-8, err))));
        return cy1 - ((clamped - minLogErr) / (maxLogErr - minLogErr)) * (cy1 - cy0);
      };

      const plotLogCurve = (
        getter: (c: (typeof res.convergenceCurve)[number]) => number,
        color: string,
      ) => {
        ctx.save();
        ctx.strokeStyle = color;
        ctx.fillStyle = color;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        res.convergenceCurve.forEach((pt, idx) => {
          const px = mapLogX(pt.dt);
          const py = mapLogY(getter(pt));
          if (idx === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        });
        ctx.stroke();
        for (const pt of res.convergenceCurve) {
          ctx.beginPath();
          ctx.arc(mapLogX(pt.dt), mapLogY(getter(pt)), 3.2, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      };

      plotLogCurve((c) => c.eulerErr, '#DC2626');
      plotLogCurve((c) => c.modEulerErr, '#D97706');
      plotLogCurve((c) => c.rk4Err, '#059669');

      ctx.fillStyle = '#475569';
      ctx.font = '600 10px sans-serif';
      ctx.fillText('log₁₀(Δt)', cx1 - 44, cy1 + 16);
      ctx.fillText('log₁₀ ε', cx0 - 34, cy0 + 8);
      ctx.fillStyle = '#059669';
      ctx.fillText('RK4 slope 4', cx0 + 12, cy1 - 22);
      ctx.fillStyle = '#DC2626';
      ctx.fillText('Euler slope 1', cx0 + 12, cy0 + 18);

      ctx.fillStyle = '#334155';
      ctx.font = '600 11px sans-serif';
      ctx.fillText(
        `Euler step gain: ×${res.eulerAmplificationFactor.toFixed(3)}`,
        rx + 16,
        pad + cardH - 34,
      );
      ctx.fillStyle = res.rk4StabilityLimitReached ? '#DC2626' : '#047857';
      ctx.fillText(
        res.rk4StabilityLimitReached
          ? 'Warning: ω₀Δt > 2.78 instability!'
          : `ω₀Δt = ${(props.omega0 * props.stepDt).toFixed(2)} (RK4 stable)`,
        rx + 16,
        pad + cardH - 16,
      );
    } else if (props.mode === 'nm-adaptive-oscillator') {
      const res = solveAdaptiveOscillator({
        tolerance: props.tolerance,
        nonlinearityMu: props.nonlinearityMu,
        totalTimeS: props.adaptiveHorizonT,
      });

      const topH = Math.floor((H - pad * 3) * 0.57);
      const botH = H - pad * 3 - topH;
      const fullW = W - pad * 2;
      drawCard(ctx, pad, pad, fullW, topH);
      drawCard(ctx, pad, pad * 2 + topH, fullW, botH);

      // Top: Duffing x(t) with color-coded adaptive step dots
      ctx.fillStyle = '#0F172A';
      ctx.font = 'bold 13px sans-serif';
      ctx.fillText('Nonlinear Duffing Oscillator x(t) & Adaptive Mesh Points', pad + 14, pad + 24);

      const gx0 = pad + 44;
      const gx1 = pad + fullW - 20;
      const gy0 = pad + 46;
      const gy1 = pad + topH - 22;
      const midY = (gy0 + gy1) * 0.5;
      const maxX = Math.max(2.1, ...res.points.map((p) => Math.abs(p.x)));

      ctx.strokeStyle = '#94A3B8';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(gx0, midY);
      ctx.lineTo(gx1, midY);
      ctx.moveTo(gx0, gy0);
      ctx.lineTo(gx0, gy1);
      ctx.stroke();

      const mapX = (t: number) => gx0 + (t / props.adaptiveHorizonT) * (gx1 - gx0);
      const mapY = (x: number) => midY - (x / maxX) * ((gy1 - gy0) * 0.43);

      ctx.strokeStyle = '#2563EB';
      ctx.lineWidth = 2;
      ctx.beginPath();
      res.points.forEach((p, idx) => {
        const px = mapX(p.t);
        const py = mapY(p.x);
        if (idx === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.stroke();

      const avgDt = (res.minDt + res.maxDt) * 0.5;
      for (const p of res.points) {
        const px = mapX(p.t);
        const py = mapY(p.x);
        ctx.fillStyle = p.dtUsed < avgDt * 0.75 ? '#DC2626' : '#059669';
        ctx.beginPath();
        ctx.arc(px, py, 2.7, 0, Math.PI * 2);
        ctx.fill();
      }

      // Animated traveling state dot
      const tAnim = (props.timeS * 1.4) % props.adaptiveHorizonT;
      const activePt =
        res.points.find((p) => p.t >= tAnim) ?? res.points[res.points.length - 1];
      if (activePt) {
        ctx.fillStyle = '#7C3AED';
        ctx.beginPath();
        ctx.arc(mapX(activePt.t), mapY(activePt.x), 5.5, 0, Math.PI * 2);
        ctx.fill();
      }

      // Bottom card: Step size Δt_n(t) profile
      const bx = pad;
      const by = pad * 2 + topH;
      ctx.fillStyle = '#0F172A';
      ctx.font = 'bold 13px sans-serif';
      ctx.fillText(
        `Adaptive Step Profile Δt(t) · Accepted: ${res.acceptedSteps} (Saved ${res.stepSavingsPct.toFixed(0)}%)`,
        bx + 14,
        by + 24,
      );

      const bgx0 = bx + 44;
      const bgx1 = bx + fullW - 20;
      const bgy0 = by + 40;
      const bgy1 = by + botH - 22;

      ctx.strokeStyle = '#94A3B8';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(bgx0, bgy1);
      ctx.lineTo(bgx1, bgy1);
      ctx.moveTo(bgx0, bgy0);
      ctx.lineTo(bgx0, bgy1);
      ctx.stroke();

      const maxScaleDt = Math.max(0.1, res.maxDt * 1.15);
      ctx.strokeStyle = '#059669';
      ctx.lineWidth = 2;
      ctx.beginPath();
      res.points.forEach((p, idx) => {
        const px = bgx0 + (p.t / props.adaptiveHorizonT) * (bgx1 - bgx0);
        const py = bgy1 - (p.dtUsed / maxScaleDt) * (bgy1 - bgy0);
        if (idx === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.stroke();

      ctx.fillStyle = '#475569';
      ctx.font = '600 10px sans-serif';
      ctx.fillText(`max ${res.maxDt.toFixed(3)}s`, bgx0 + 6, bgy0 + 10);
      ctx.fillText(`min ${res.minDt.toFixed(4)}s`, bgx0 + 6, bgy1 - 6);
      ctx.fillText('t (s)', bgx1 - 24, bgy1 + 14);
    } else if (props.mode === 'nm-symplectic-verlet') {
      const theta0Rad = (props.theta0Deg * Math.PI) / 180;
      const res = solveSymplecticVerlet({
        theta0Rad,
        dt: props.verletDt,
        horizonS: props.verletHorizonS,
      });

      const leftW = Math.floor((W - pad * 3) * 0.58);
      const rightW = W - pad * 3 - leftW;
      const cardH = H - pad * 2;
      drawCard(ctx, pad, pad, leftW, cardH);
      drawCard(ctx, pad * 2 + leftW, pad, rightW, cardH);

      // Left: Relative energy drift ΔE/E0 over long horizon
      ctx.fillStyle = '#0F172A';
      ctx.font = 'bold 12px sans-serif';
      ctx.fillText('Relative Energy Drift ΔE / E₀', pad + 14, pad + 24);

      const gx0 = pad + 46;
      const gx1 = pad + leftW - 18;
      const gy0 = pad + 56;
      const gy1 = pad + cardH - 44;
      const midY = (gy0 + gy1) * 0.5;

      ctx.strokeStyle = '#94A3B8';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(gx0, midY);
      ctx.lineTo(gx1, midY);
      ctx.moveTo(gx0, gy0);
      ctx.lineTo(gx0, gy1);
      ctx.stroke();

      const scaleDrift = Math.max(
        0.02,
        res.verletMaxRelErr * 2.5,
        Math.min(0.45, Math.max(res.rk4MaxRelErr * 1.4, 0.05)),
      );
      const mapX = (t: number) => gx0 + (t / props.verletHorizonS) * (gx1 - gx0);
      const mapY = (d: number) =>
        Math.max(gy0 + 4, Math.min(gy1 - 4, midY - (d / scaleDrift) * ((gy1 - gy0) * 0.44)));

      const drawDrift = (
        getter: (p: (typeof res.series)[number]) => number,
        color: string,
        width: number,
        dashed = false,
      ) => {
        ctx.save();
        ctx.strokeStyle = color;
        ctx.lineWidth = width;
        if (dashed) ctx.setLineDash([5, 4]);
        ctx.beginPath();
        res.series.forEach((p, idx) => {
          const px = mapX(p.t);
          const py = mapY(getter(p));
          if (idx === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        });
        ctx.stroke();
        ctx.restore();
      };

      drawDrift((p) => p.eulerEnergyDrift, '#DC2626', 1.8, true);
      drawDrift((p) => p.rk4EnergyDrift, '#D97706', 2.2);
      drawDrift((p) => p.verletEnergyDrift, '#059669', 2.4);

      ctx.fillStyle = '#059669';
      ctx.font = '600 10px sans-serif';
      ctx.fillText('Verlet (bounded)', pad + 18, pad + cardH - 16);
      ctx.fillStyle = '#D97706';
      ctx.fillText('RK4 drift', pad + 128, pad + cardH - 16);
      ctx.fillStyle = '#DC2626';
      ctx.fillText('Euler blowup', pad + 206, pad + cardH - 16);

      // Right: Phase portrait (θ, ω) + Rigid-body |L| invariant readout
      const rx = pad * 2 + leftW;
      ctx.fillStyle = '#0F172A';
      ctx.font = 'bold 12px sans-serif';
      ctx.fillText('Phase Portrait (θ, ω) & |L|', rx + 14, pad + 24);

      const pcx = rx + rightW * 0.5;
      const pcy = pad + cardH * 0.48;
      const sTh = (rightW - 44) / 7.2;
      const sOm = (cardH - 140) / 14.0;

      ctx.strokeStyle = '#94A3B8';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(rx + 20, pcy);
      ctx.lineTo(rx + rightW - 20, pcy);
      ctx.moveTo(pcx, pad + 44);
      ctx.lineTo(pcx, pad + cardH - 72);
      ctx.stroke();

      // Verlet phase contour
      ctx.strokeStyle = '#059669';
      ctx.lineWidth = 2.1;
      ctx.beginPath();
      res.series.forEach((p, idx) => {
        const px = pcx + Math.max(-3.5, Math.min(3.5, p.verletTheta)) * sTh;
        const py = pcy - Math.max(-6.5, Math.min(6.5, p.verletOmega)) * sOm;
        if (idx === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.stroke();

      // Animated phase particle
      const idxAnim =
        Math.floor(((props.timeS * 14) % res.series.length));
      const ptA = res.series[idxAnim] ?? res.series[0];
      if (ptA) {
        ctx.fillStyle = '#2563EB';
        ctx.beginPath();
        ctx.arc(
          pcx + Math.max(-3.5, Math.min(3.5, ptA.verletTheta)) * sTh,
          pcy - Math.max(-6.5, Math.min(6.5, ptA.verletOmega)) * sOm,
          4.5,
          0,
          Math.PI * 2,
        );
        ctx.fill();
      }

      ctx.fillStyle = '#334155';
      ctx.font = '600 11px sans-serif';
      ctx.fillText(
        `Rigid body |L₀| = ${res.rigidBody.initialNormL.toFixed(3)}`,
        rx + 16,
        pad + cardH - 36,
      );
      ctx.fillStyle = '#047857';
      ctx.fillText(
        `Rel |L| err: ${(res.rigidBody.relativeNormLErr * 100).toFixed(4)}%`,
        rx + 16,
        pad + cardH - 16,
      );
    } else {
      // nm-central-chaos
      const res = solveCentralForceAndChaos({
        eccentricity: props.eccentricity,
        orbitDt: props.orbitDt,
        orbitDurationS: 16,
        chaosDelta0: props.chaosDelta0,
        chaosHorizonS: props.chaosHorizonS,
      });

      const leftW = Math.floor((W - pad * 3) * 0.48);
      const rightW = W - pad * 3 - leftW;
      const cardH = H - pad * 2;
      drawCard(ctx, pad, pad, leftW, cardH);
      drawCard(ctx, pad * 2 + leftW, pad, rightW, cardH);

      // Left: Kepler Orbit (Verlet vs Euler)
      ctx.fillStyle = '#0F172A';
      ctx.font = 'bold 12px sans-serif';
      ctx.fillText('Kepler Orbit: Verlet vs. Euler', pad + 14, pad + 24);

      const cx = pad + leftW * 0.56;
      const cy = pad + cardH * 0.5;
      const orbScale = Math.min(leftW, cardH) * 0.23;
      const toOrbPx = (x: number, y: number) => ({
        x: cx + x * orbScale,
        y: cy - y * orbScale,
      });

      // Euler spiral
      ctx.save();
      ctx.strokeStyle = '#DC2626';
      ctx.lineWidth = 1.6;
      ctx.setLineDash([4, 3]);
      ctx.beginPath();
      res.eulerOrbit.forEach((p, idx) => {
        const px = toOrbPx(p.x, p.y);
        if (idx === 0) ctx.moveTo(px.x, px.y);
        else ctx.lineTo(px.x, px.y);
      });
      ctx.stroke();
      ctx.restore();

      // Verlet ellipse
      ctx.strokeStyle = '#059669';
      ctx.lineWidth = 2.3;
      ctx.beginPath();
      res.verletOrbit.forEach((p, idx) => {
        const px = toOrbPx(p.x, p.y);
        if (idx === 0) ctx.moveTo(px.x, px.y);
        else ctx.lineTo(px.x, px.y);
      });
      ctx.stroke();

      // Central star
      ctx.fillStyle = '#D97706';
      ctx.beginPath();
      ctx.arc(cx, cy, 6.5, 0, Math.PI * 2);
      ctx.fill();

      // Animated orbiting planet
      const orbIdx = Math.floor(((props.timeS * 28) % res.verletOrbit.length));
      const planetPt = res.verletOrbit[orbIdx] ?? res.verletOrbit[0];
      if (planetPt) {
        const pPx = toOrbPx(planetPt.x, planetPt.y);
        ctx.fillStyle = '#2563EB';
        ctx.beginPath();
        ctx.arc(pPx.x, pPx.y, 4.8, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.fillStyle = '#059669';
      ctx.font = '600 10.5px sans-serif';
      ctx.fillText(`Verlet ΔE: ${res.verletEnergyDriftPct.toFixed(2)}%`, pad + 16, pad + cardH - 32);
      ctx.fillStyle = '#DC2626';
      ctx.fillText(`Euler ΔE: ${res.eulerEnergyDriftPct.toFixed(1)}%`, pad + 16, pad + cardH - 14);

      // Right: Twin Lorenz Chaos Attractors + Separation Strip
      const rx = pad * 2 + leftW;
      ctx.fillStyle = '#0F172A';
      ctx.font = 'bold 12px sans-serif';
      ctx.fillText('Lorenz Chaos Twin δ(t)', rx + 14, pad + 24);

      const lcx = rx + rightW * 0.5;
      const lcy = pad + cardH * 0.56;
      const lxScale = (rightW - 44) / 46;
      const lzScale = (cardH * 0.52) / 52;

      const drawTwin = (pts: { x: number; z: number }[], color: string) => {
        ctx.strokeStyle = color;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        pts.forEach((p, idx) => {
          const px = lcx + p.x * lxScale;
          const py = lcy - (p.z - 6) * lzScale;
          if (idx === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        });
        ctx.stroke();
      };

      drawTwin(res.twinA, 'rgba(37, 99, 235, 0.78)');
      drawTwin(res.twinB, 'rgba(220, 38, 38, 0.75)');

      // Bottom divergence log strip inside right card
      const sx0 = rx + 26;
      const sx1 = rx + rightW - 20;
      const sy0 = pad + cardH - 96;
      const sy1 = pad + cardH - 30;
      ctx.strokeStyle = '#CBD5E1';
      ctx.lineWidth = 1;
      ctx.strokeRect(sx0, sy0, sx1 - sx0, sy1 - sy0);

      ctx.strokeStyle = '#7C3AED';
      ctx.lineWidth = 2;
      ctx.beginPath();
      res.divergenceCurve.forEach((d, idx) => {
        const px = sx0 + (d.t / props.chaosHorizonS) * (sx1 - sx0);
        const logSep = Math.max(-7, Math.min(2, Math.log10(Math.max(1e-7, d.separation))));
        const py = sy1 - ((logSep + 7) / 9) * (sy1 - sy0);
        if (idx === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.stroke();

      ctx.fillStyle = '#0F172A';
      ctx.font = '600 10.5px sans-serif';
      ctx.fillText(
        `Horizon tₚ = ${res.predictabilityHorizonS.toFixed(1)} s · δ₀ = ${props.chaosDelta0.toExponential(0)}`,
        rx + 16,
        pad + cardH - 12,
      );
    }

    ctx.restore();
  }, [size, props]);

  return (
    <div ref={containerRef} className="w-full rounded-xl overflow-hidden border border-slate-200 bg-slate-50">
      <canvas
        ref={canvasRef}
        style={{ width: size.width, height: size.height }}
        className="block w-full"
        aria-label="Numerical Methods Interactive Simulation Canvas"
      />
    </div>
  );
}
