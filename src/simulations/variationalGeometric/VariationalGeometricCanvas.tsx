import { useEffect, useRef, useState } from 'react';
import type { DisplayOptionsState } from '../../components/simulation/SimulationWorkspace';
import {
  evaluateHamiltonAndJacobiAction,
  simulateActionAngleAndPhase,
  simulateRouthianReduction,
  simulateSymplecticAndLiePoisson,
  type ActionAnglePhaseMode,
  type ActionModeKind,
  type RouthianSystemKind,
  type SymplecticPoissonMode,
} from '../../services/physics/variationalGeometricMath';

export type VariationalGeometricCanvasMode =
  | 'vgm-action-geodesics'
  | 'vgm-routhian-reduction'
  | 'vgm-symplectic-poisson'
  | 'vgm-action-angle-phases';

export interface VariationalGeometricCanvasProps {
  mode: VariationalGeometricCanvasMode;
  timeS: number;
  displayOptions: DisplayOptionsState;
  // 1. Action & Jacobi Geodesics
  actionMode: ActionModeKind;
  perturbationEps: number;
  energyE: number;
  wellDepthV0: number;
  impactParam: number;
  // 2. Routhian Reduction
  routhianSystem: RouthianSystemKind;
  conservedP: number;
  routhianEnergy: number;
  routhianQ0: number;
  // 3. Symplectic & Poisson
  sympMode: SymplecticPoissonMode;
  integratorKind: 'symplectic' | 'euler';
  stepSizeDt: number;
  nonlinearityAlpha: number;
  inertiaI1: number;
  inertiaI2: number;
  inertiaI3: number;
  // 4. Action-Angle & Geometric Phases
  phaseMode: ActionAnglePhaseMode;
  omega1: number;
  omega2: number;
  actionI1: number;
  actionI2: number;
  colatitudeDeg: number;
}

function drawGrid(ctx: CanvasRenderingContext2D, w: number, h: number, step = 36) {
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

function drawArrow2D(
  ctx: CanvasRenderingContext2D,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  color: string,
  lineWidth = 2.2,
) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy);
  if (len < 3) return;
  const ux = dx / len;
  const uy = dy / len;
  const head = Math.min(8, Math.max(5, len * 0.22));
  ctx.save();
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = lineWidth;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x2, y2);
  ctx.lineTo(x2 - head * (ux + 0.42 * uy), y2 - head * (uy - 0.42 * ux));
  ctx.lineTo(x2 - head * (ux - 0.42 * uy), y2 - head * (uy + 0.42 * ux));
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export function VariationalGeometricCanvas(props: VariationalGeometricCanvasProps) {
  const { mode, timeS, displayOptions } = props;
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [size, setSize] = useState({ width: 720, height: 420 });

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const ro = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = Math.max(360, Math.round(entry.contentRect.width));
        const h = Math.max(340, Math.min(460, Math.round(w * 0.58)));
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

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const W = size.width;
    const H = size.height;

    ctx.fillStyle = '#F8FAFC';
    ctx.fillRect(0, 0, W, H);
    if (displayOptions.showGrid) drawGrid(ctx, W, H, 36);

    const pad = 14;
    const gap = 12;
    const halfW = (W - pad * 2 - gap) / 2;
    const cardH = H - pad * 2;
    const leftX = pad;
    const rightX = pad + halfW + gap;
    const zoom = displayOptions.zoom;

    drawCard(ctx, leftX, pad, halfW, cardH);
    drawCard(ctx, rightX, pad, halfW, cardH);

    // 1. Action & Jacobi Geodesics
    if (mode === 'vgm-action-geodesics') {
      const res = evaluateHamiltonAndJacobiAction({
        mode: props.actionMode,
        perturbationEps: props.perturbationEps,
        energyE: props.energyE,
        wellDepthV0: props.wellDepthV0,
        impactParam: props.impactParam,
      });

      const titleMaxW = halfW - 20;
      ctx.fillStyle = '#0F172A';
      ctx.font = '700 11px Inter, system-ui, sans-serif';
      ctx.fillText(
        props.actionMode === 'hamilton'
          ? 'Hamilton Paths q*(t) vs. Trial'
          : 'Jacobi Geodesic Across Well',
        leftX + 10,
        pad + 21,
        titleMaxW,
      );

      if (props.actionMode === 'hamilton') {
        const ox = leftX + 28;
        const oy = pad + cardH - 38;
        const pw = halfW - 50;
        const ph = cardH - 80;
        if (displayOptions.showAxisLabels) {
          ctx.strokeStyle = '#94A3B8';
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.moveTo(ox, oy);
          ctx.lineTo(ox + pw, oy);
          ctx.moveTo(ox, oy);
          ctx.lineTo(ox, oy - ph);
          ctx.stroke();
        }
        const maxT = res.trialSamples[res.trialSamples.length - 1]?.t || 1.8;
        // Exact trajectory
        ctx.strokeStyle = '#2563EB';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        res.trialSamples.forEach((pt, idx) => {
          const px = ox + (pt.t / maxT) * pw;
          const py = oy - (pt.y / 2.2) * ph * zoom;
          if (idx === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        });
        ctx.stroke();

        // Trial perturbed trajectory
        ctx.strokeStyle = '#DC2626';
        ctx.lineWidth = 2.0;
        ctx.setLineDash([5, 3]);
        ctx.beginPath();
        res.trialSamples.forEach((pt, idx) => {
          const px = ox + (pt.t / maxT) * pw;
          const py = oy - (pt.x / 2.2) * ph * zoom;
          if (idx === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        });
        ctx.stroke();
        ctx.setLineDash([]);

        // Animated bead on exact vs trial path
        const idx = Math.floor(((timeS * 0.45) % 1) * (res.trialSamples.length - 1));
        const cur = res.trialSamples[idx];
        if (cur) {
          const cxPos = ox + (cur.t / maxT) * pw;
          ctx.fillStyle = '#2563EB';
          ctx.beginPath();
          ctx.arc(cxPos, oy - (cur.y / 2.2) * ph * zoom, 5, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#DC2626';
          ctx.beginPath();
          ctx.arc(cxPos, oy - (cur.x / 2.2) * ph * zoom, 5, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.fillStyle = '#475569';
        ctx.font = '600 10px Inter, system-ui, sans-serif';
        ctx.fillText(`Blue = Exact q* | Red = Trial (ε=${props.perturbationEps.toFixed(2)})`, leftX + 10, pad + cardH - 12, titleMaxW);
      } else {
        // Jacobi geodesic well visualization
        const cx = leftX + halfW * 0.5;
        const cy = pad + cardH * 0.53;
        const scale = Math.min(halfW, cardH) * 0.088 * zoom;

        [1.1, 1.8, 2.5].forEach((r, idx) => {
          ctx.fillStyle = idx === 0 ? 'rgba(37, 99, 235, 0.16)' : idx === 1 ? 'rgba(37, 99, 235, 0.09)' : 'rgba(37, 99, 235, 0.04)';
          ctx.strokeStyle = '#93C5FD';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(cx, cy, r * scale, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        });

        ctx.strokeStyle = '#DC2626';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        res.samples.forEach((pt, idx) => {
          const px = cx + pt.x * scale;
          const py = cy - pt.y * scale;
          if (idx === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        });
        ctx.stroke();

        const idx = Math.floor(((timeS * 0.55) % 1) * (res.samples.length - 1));
        const cur = res.samples[idx];
        if (cur) {
          ctx.fillStyle = '#0F172A';
          ctx.beginPath();
          ctx.arc(cx + cur.x * scale, cy - cur.y * scale, 5.5, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.fillStyle = '#475569';
        ctx.font = '600 10px Inter, system-ui, sans-serif';
        ctx.fillText(`Bending in V < 0 well | b=${props.impactParam.toFixed(2)}`, leftX + 10, pad + cardH - 12, titleMaxW);
      }

      // Right card: Action S(epsilon) vs epsilon parabola (or refractive speed profile)
      ctx.fillStyle = '#0F172A';
      ctx.font = '700 11px Inter, system-ui, sans-serif';
      ctx.fillText(
        props.actionMode === 'hamilton'
          ? 'Hamilton Action S(ε) vs. ε'
          : 'Refractive Factor √(2m(E−V))',
        rightX + 10,
        pad + 21,
        titleMaxW,
      );

      const rx = rightX + 34;
      const ry = pad + cardH - 42;
      const rw = halfW - 52;
      const rh = cardH - 84;
      if (displayOptions.showAxisLabels) {
        ctx.strokeStyle = '#94A3B8';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(rx, ry);
        ctx.lineTo(rx + rw, ry);
        ctx.moveTo(rx, ry);
        ctx.lineTo(rx, ry - rh);
        ctx.stroke();
      }

      if (props.actionMode === 'hamilton') {
        const sVals = res.actionVsEps.map((d) => d.actionS);
        const sMin = Math.min(...sVals);
        const sMax = Math.max(...sVals, sMin + 0.2);

        ctx.strokeStyle = '#059669';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        res.actionVsEps.forEach((pt, idx) => {
          const px = rx + ((pt.eps + 0.8) / 1.6) * rw;
          const py = ry - ((pt.actionS - sMin) / (sMax - sMin)) * (rh * 0.86) - 10;
          if (idx === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        });
        ctx.stroke();

        // Stationary point at eps = 0
        const minX = rx + 0.5 * rw;
        const minY = ry - ((res.exactAction - sMin) / (sMax - sMin)) * (rh * 0.86) - 10;
        ctx.fillStyle = '#2563EB';
        ctx.beginPath();
        ctx.arc(minX, minY, 5, 0, Math.PI * 2);
        ctx.fill();

        // Active trial marker
        const curX = rx + ((props.perturbationEps + 0.8) / 1.6) * rw;
        const curY = ry - ((res.trialAction - sMin) / (sMax - sMin)) * (rh * 0.86) - 10;
        ctx.fillStyle = '#DC2626';
        ctx.beginPath();
        ctx.arc(curX, curY, 5.5, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#475569';
        ctx.font = '600 10px Inter, system-ui, sans-serif';
        ctx.fillText(`S*=${res.exactAction.toFixed(3)} | ΔS=${res.actionDelta.toFixed(3)} J·s`, rightX + 10, pad + cardH - 12, titleMaxW);
      } else {
        const nVals = res.samples.map((s) => s.refractiveIndex);
        const nMin = Math.min(...nVals) * 0.9;
        const nMax = Math.max(...nVals, nMin + 0.2) * 1.05;
        ctx.strokeStyle = '#2563EB';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        res.samples.forEach((pt, idx) => {
          const px = rx + (idx / Math.max(1, res.samples.length - 1)) * rw;
          const py = ry - ((pt.refractiveIndex - nMin) / (nMax - nMin)) * (rh * 0.86) - 8;
          if (idx === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        });
        ctx.stroke();

        ctx.fillStyle = '#475569';
        ctx.font = '600 10px Inter, system-ui, sans-serif';
        ctx.fillText(`s_J=${res.jacobiLength.toFixed(2)} | W=${res.maupertuisAction.toFixed(2)}`, rightX + 10, pad + cardH - 12, titleMaxW);
      }
      return;
    }

    // 2. Routhian Reduction
    if (mode === 'vgm-routhian-reduction') {
      const res = simulateRouthianReduction({
        system: props.routhianSystem,
        conservedMomentumP: props.conservedP,
        totalEnergy: props.routhianEnergy,
        q0: props.routhianQ0,
        mass: 1.0,
        couplingK: props.routhianSystem === 'central-kepler' ? 1.2 : 2.0,
        totalTime: 16.0,
      });

      const titleMaxW = halfW - 20;
      ctx.fillStyle = '#0F172A';
      ctx.font = '700 11px Inter, system-ui, sans-serif';
      ctx.fillText(
        props.routhianSystem === 'central-kepler'
          ? 'Reconstructed Orbit (r, ψ)'
          : 'Spherical Pendulum Orbit',
        leftX + 10,
        pad + 21,
        titleMaxW,
      );

      const cx = leftX + halfW * 0.5;
      const cy = pad + cardH * 0.54;
      const maxR = Math.max(2.2, ...res.samples.map((s) => Math.hypot(s.xProj, s.yProj)));
      const scale = (Math.min(halfW, cardH) * 0.36 * zoom) / maxR;

      ctx.fillStyle = '#0F172A';
      ctx.beginPath();
      ctx.arc(cx, cy, 5, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = '#2563EB';
      ctx.lineWidth = 2.0;
      ctx.beginPath();
      res.samples.forEach((pt, idx) => {
        const px = cx + pt.xProj * scale;
        const py = cy - pt.yProj * scale;
        if (idx === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.stroke();

      const idx = Math.floor(((timeS * 0.35) % 1) * (res.samples.length - 1));
      const cur = res.samples[idx];
      if (cur) {
        const bx = cx + cur.xProj * scale;
        const by = cy - cur.yProj * scale;
        ctx.strokeStyle = '#94A3B8';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(bx, by);
        ctx.stroke();
        ctx.fillStyle = '#DC2626';
        ctx.beginPath();
        ctx.arc(bx, by, 5.5, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.fillStyle = '#475569';
      ctx.font = '600 10px Inter, system-ui, sans-serif';
      ctx.fillText(`p_ψ=${props.conservedP.toFixed(2)} | <ψ̇>=${res.cyclicFreqAvg.toFixed(2)} rad/s`, leftX + 10, pad + cardH - 12, titleMaxW);

      // Right card: Effective potential V_eff(q; mu)
      ctx.fillStyle = '#0F172A';
      ctx.font = '700 11px Inter, system-ui, sans-serif';
      ctx.fillText('Effective Well V_eff(q; μ)', rightX + 10, pad + 21, titleMaxW);

      const rx = rightX + 34;
      const ry = pad + cardH - 42;
      const rw = halfW - 52;
      const rh = cardH - 84;
      if (displayOptions.showAxisLabels) {
        ctx.strokeStyle = '#94A3B8';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(rx, ry);
        ctx.lineTo(rx + rw, ry);
        ctx.moveTo(rx, ry);
        ctx.lineTo(rx, ry - rh);
        ctx.stroke();
      }

      const vClamped = res.vEffCurve.map((p) => Math.min(res.vEffMin + 2.8, p.vEff));
      const vMin = Math.min(...vClamped) - 0.15;
      const vMax = Math.max(...vClamped, vMin + 0.5);
      const qMin = res.vEffCurve[0]?.q ?? 0.3;
      const qMax = res.vEffCurve[res.vEffCurve.length - 1]?.q ?? 4.0;

      ctx.strokeStyle = '#2563EB';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      res.vEffCurve.forEach((pt, i) => {
        const px = rx + ((pt.q - qMin) / (qMax - qMin)) * rw;
        const val = Math.min(vMax, pt.vEff);
        const py = ry - ((val - vMin) / (vMax - vMin)) * rh;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.stroke();

      // Energy level line
      const eClamped = Math.max(vMin + 0.05, Math.min(vMax - 0.05, Math.max(props.routhianEnergy, res.vEffMin + 0.08)));
      const eY = ry - ((eClamped - vMin) / (vMax - vMin)) * rh;
      ctx.strokeStyle = '#DC2626';
      ctx.lineWidth = 1.6;
      ctx.setLineDash([5, 3]);
      ctx.beginPath();
      ctx.moveTo(rx, eY);
      ctx.lineTo(rx + rw, eY);
      ctx.stroke();
      ctx.setLineDash([]);

      if (cur) {
        const curX = rx + ((cur.q - qMin) / (qMax - qMin)) * rw;
        const curY = ry - ((Math.min(vMax, cur.vEff) - vMin) / (vMax - vMin)) * rh;
        ctx.fillStyle = '#059669';
        ctx.beginPath();
        ctx.arc(curX, curY, 5.5, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.fillStyle = '#475569';
      ctx.font = '600 10px Inter, system-ui, sans-serif';
      ctx.fillText(`q_eq=${res.qMinEq.toFixed(2)} | V_min=${res.vEffMin.toFixed(2)} | [${res.qTurningMin.toFixed(2)}, ${res.qTurningMax.toFixed(2)}]`, rightX + 10, pad + cardH - 12, titleMaxW);
      return;
    }

    // 3. Symplectic & Poisson
    if (mode === 'vgm-symplectic-poisson') {
      const stepsAnimated = Math.max(4, Math.round(((timeS * 8) % 60) + 1));
      const res = simulateSymplecticAndLiePoisson({
        mode: props.sympMode,
        integrator: props.integratorKind,
        dt: props.stepSizeDt,
        steps: props.sympMode === 'symplectic-area' ? stepsAnimated : 36,
        nonlinearityAlpha: props.nonlinearityAlpha,
        inertiaI1: props.inertiaI1,
        inertiaI2: props.inertiaI2,
        inertiaI3: props.inertiaI3,
        pi0: [0.42, 2.2, 0.35],
      });

      const titleMaxW = halfW - 20;
      if (props.sympMode === 'symplectic-area') {
        ctx.fillStyle = '#0F172A';
        ctx.font = '700 11px Inter, system-ui, sans-serif';
        ctx.fillText('Phase Area ω = dq ∧ dp', leftX + 10, pad + 21, titleMaxW);

        const cx = leftX + halfW * 0.5;
        const cy = pad + cardH * 0.54;
        const scale = Math.min(halfW, cardH) * 0.16 * zoom;
        if (displayOptions.showAxisLabels) {
          ctx.strokeStyle = '#94A3B8';
          ctx.lineWidth = 1.1;
          ctx.beginPath();
          ctx.moveTo(leftX + 18, cy);
          ctx.lineTo(leftX + halfW - 18, cy);
          ctx.moveTo(cx, pad + 34);
          ctx.lineTo(cx, pad + cardH - 28);
          ctx.stroke();
        }

        // Initial patch
        ctx.fillStyle = 'rgba(37, 99, 235, 0.18)';
        ctx.strokeStyle = '#2563EB';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        res.initialPatch.forEach((pt, i) => {
          const px = cx + pt.q * scale;
          const py = cy - pt.p * scale;
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        });
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Evolved patch
        const isSymp = props.integratorKind === 'symplectic';
        ctx.fillStyle = isSymp ? 'rgba(5, 150, 105, 0.24)' : 'rgba(220, 38, 38, 0.22)';
        ctx.strokeStyle = isSymp ? '#059669' : '#DC2626';
        ctx.lineWidth = 2.0;
        ctx.beginPath();
        res.finalPatch.forEach((pt, i) => {
          const px = cx + pt.q * scale;
          const py = cy - pt.p * scale;
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        });
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#475569';
        ctx.font = '600 10px Inter, system-ui, sans-serif';
        ctx.fillText(`Step=${stepsAnimated} | Ω/Ω₀=${res.areaRatio.toFixed(4)}`, leftX + 10, pad + cardH - 12, titleMaxW);

        // Right card: Area & Energy Drift bar meter
        ctx.fillStyle = '#0F172A';
        ctx.font = '700 11px Inter, system-ui, sans-serif';
        ctx.fillText('Symplectic Area & Energy', rightX + 10, pad + 21, titleMaxW);

        const barW = halfW - 60;
        const barX = rightX + 30;
        ctx.fillStyle = '#F1F5F9';
        ctx.fillRect(barX, pad + 88, barW, 24);
        ctx.fillStyle = isSymp ? '#059669' : '#DC2626';
        ctx.fillRect(barX, pad + 88, Math.min(barW, Math.max(12, (res.areaRatio / 2.2) * barW)), 24);
        ctx.fillStyle = '#0F172A';
        ctx.font = '700 11px Inter, system-ui, sans-serif';
        ctx.fillText(`Phase Area Ω(t)/Ω(0) = ${res.areaRatio.toFixed(4)}`, barX, pad + 78, barW);

        ctx.fillStyle = '#F1F5F9';
        ctx.fillRect(barX, pad + 172, barW, 24);
        ctx.fillStyle = Math.abs(res.energyDriftPct) < 5 ? '#2563EB' : '#DC2626';
        ctx.fillRect(barX, pad + 172, Math.min(barW, Math.max(8, (Math.abs(res.energyDriftPct) / 60) * barW)), 24);
        ctx.fillStyle = '#0F172A';
        ctx.fillText(`Energy Drift |ΔH/H₀| = ${Math.abs(res.energyDriftPct).toFixed(2)}%`, barX, pad + 162, barW);

        ctx.fillStyle = '#475569';
        ctx.font = '600 10px Inter, system-ui, sans-serif';
        ctx.fillText(
          isSymp ? 'Verlet shear maps preserve Ω (det F = 1)' : 'Euler expands phase area (det F > 1)',
          rightX + 10,
          pad + cardH - 12,
          titleMaxW,
        );
      } else {
        // Lie-Poisson rigid body sphere polhode projection
        ctx.fillStyle = '#0F172A';
        ctx.font = '700 11px Inter, system-ui, sans-serif';
        ctx.fillText('Lie–Poisson Casimir Sphere', leftX + 10, pad + 21, titleMaxW);

        const cx = leftX + halfW * 0.5;
        const cy = pad + cardH * 0.54;
        const normPi = Math.sqrt(res.lieSamples[0]?.casimirC || 5);
        const R = Math.min(halfW, cardH) * 0.34 * zoom;

        ctx.fillStyle = '#EFF6FF';
        ctx.strokeStyle = '#93C5FD';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(cx, cy, R, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.strokeStyle = '#DC2626';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        res.lieSamples.forEach((pt, idx) => {
          const px = cx + ((pt.pi1 * 0.85 - pt.pi3 * 0.35) / normPi) * R;
          const py = cy - (pt.pi2 / normPi) * R * 0.92;
          if (idx === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        });
        ctx.stroke();

        const idx = Math.floor(((timeS * 0.4) % 1) * (res.lieSamples.length - 1));
        const cur = res.lieSamples[idx];
        if (cur) {
          const bx = cx + ((cur.pi1 * 0.85 - cur.pi3 * 0.35) / normPi) * R;
          const by = cy - (cur.pi2 / normPi) * R * 0.92;
          drawArrow2D(ctx, cx, cy, bx, by, '#2563EB', 2.4);
        }

        ctx.fillStyle = '#475569';
        ctx.font = '600 10px Inter, system-ui, sans-serif';
        ctx.fillText(
          `C drift=${res.casimirDriftPct.toFixed(3)}% | Flip=${res.isIntermediateAxis ? 'Active' : 'Stable'}`,
          leftX + 10,
          pad + cardH - 12,
          titleMaxW,
        );

        // Right card: Body momentum components Pi_1, Pi_2, Pi_3(t)
        ctx.fillStyle = '#0F172A';
        ctx.font = '700 11px Inter, system-ui, sans-serif';
        ctx.fillText('Body Angular Momentum Π_i(t)', rightX + 10, pad + 21, titleMaxW);

        const rx = rightX + 30;
        const ry = pad + cardH * 0.54;
        const rw = halfW - 46;
        const rh = cardH * 0.34;
        ctx.strokeStyle = '#CBD5E1';
        ctx.beginPath();
        ctx.moveTo(rx, ry);
        ctx.lineTo(rx + rw, ry);
        ctx.stroke();

        const drawTrace = (getVal: (s: (typeof res.lieSamples)[number]) => number, color: string) => {
          ctx.strokeStyle = color;
          ctx.lineWidth = 2.0;
          ctx.beginPath();
          res.lieSamples.forEach((pt, i) => {
            const px = rx + (i / Math.max(1, res.lieSamples.length - 1)) * rw;
            const py = ry - (getVal(pt) / normPi) * rh;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          });
          ctx.stroke();
        };
        drawTrace((s) => s.pi1, '#2563EB');
        drawTrace((s) => s.pi2, '#DC2626');
        drawTrace((s) => s.pi3, '#059669');

        ctx.fillStyle = '#475569';
        ctx.font = '600 10px Inter, system-ui, sans-serif';
        ctx.fillText('Blue=Π₁ | Red=Π₂ | Green=Π₃ (I₁<I₂<I₃)', rightX + 10, pad + cardH - 12, titleMaxW);
      }
      return;
    }

    // 4. Action-Angle & Geometric Phases
    const res = simulateActionAngleAndPhase({
      mode: props.phaseMode,
      omega1: props.omega1,
      omega2: props.omega2,
      actionI1: props.actionI1,
      actionI2: props.actionI2,
      colatitudeDeg: props.colatitudeDeg,
      loopOmega: 1.0,
      totalTime: 22,
    });

    const titleMaxW = halfW - 20;
    if (props.phaseMode === 'action-angle-torus') {
      ctx.fillStyle = '#0F172A';
      ctx.font = '700 11px Inter, system-ui, sans-serif';
      ctx.fillText('Invariant Torus (I₁, I₂)', leftX + 10, pad + 21, titleMaxW);

      const cx = leftX + halfW * 0.5;
      const cy = pad + cardH * 0.53;
      const scale = Math.min(halfW, cardH) * 0.16 * zoom;

      ctx.strokeStyle = '#CBD5E1';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.ellipse(cx, cy, 2.33 * scale, 1.35 * scale, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.ellipse(cx, cy, 0.97 * scale, 0.45 * scale, 0, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = '#2563EB';
      ctx.lineWidth = 1.9;
      ctx.beginPath();
      res.torusSamples.forEach((pt, i) => {
        const px = cx + pt.torusX * scale;
        const py = cy - pt.torusY * scale;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.stroke();

      const idx = Math.floor(((timeS * 0.35) % 1) * (res.torusSamples.length - 1));
      const cur = res.torusSamples[idx];
      if (cur) {
        ctx.fillStyle = '#DC2626';
        ctx.beginPath();
        ctx.arc(cx + cur.torusX * scale, cy - cur.torusY * scale, 5, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.fillStyle = '#475569';
      ctx.font = '600 10px Inter, system-ui, sans-serif';
      ctx.fillText(
        `ω₁/ω₂=${res.windingRatio.toFixed(3)} (${res.isCommensurate ? 'Closed Periodic' : 'Dense Quasi-Periodic'})`,
        leftX + 10,
        pad + cardH - 12,
        titleMaxW,
      );

      // Right card: Flat angle torus square [0, 2pi]^2
      ctx.fillStyle = '#0F172A';
      ctx.font = '700 11px Inter, system-ui, sans-serif';
      ctx.fillText('Angle Flow (θ₁, θ₂) ∈ [0, 2π)²', rightX + 10, pad + 21, titleMaxW);

      const rx = rightX + 34;
      const ry = pad + cardH - 40;
      const box = Math.min(halfW - 60, cardH - 80);
      ctx.strokeStyle = '#94A3B8';
      ctx.strokeRect(rx, ry - box, box, box);

      ctx.fillStyle = '#059669';
      res.torusSamples.forEach((pt) => {
        const px = rx + (pt.theta1 / (2 * Math.PI)) * box;
        const py = ry - (pt.theta2 / (2 * Math.PI)) * box;
        ctx.fillRect(px - 1, py - 1, 2, 2);
      });

      ctx.fillStyle = '#475569';
      ctx.font = '600 10px Inter, system-ui, sans-serif';
      ctx.fillText(`I₁=${props.actionI1.toFixed(2)} | I₂=${props.actionI2.toFixed(2)} J·s conserved`, rightX + 10, pad + cardH - 12, titleMaxW);
    } else {
      // Geometric Phase (Foucault / Hannay)
      ctx.fillStyle = '#0F172A';
      ctx.font = '700 11px Inter, system-ui, sans-serif';
      ctx.fillText('Parallel Transport Cone θ₀', leftX + 10, pad + 21, titleMaxW);

      const cx = leftX + halfW * 0.5;
      const cy = pad + cardH * 0.55;
      const R = Math.min(halfW, cardH) * 0.34 * zoom;
      const thRad = (props.colatitudeDeg * Math.PI) / 180;
      const ringY = cy - R * Math.cos(thRad);
      const ringRx = R * Math.sin(thRad);
      const ringRy = ringRx * 0.28;

      ctx.fillStyle = '#EFF6FF';
      ctx.strokeStyle = '#64748B';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = 'rgba(254, 243, 199, 0.72)';
      ctx.strokeStyle = '#D97706';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(cx, ringY, Math.max(4, ringRx), Math.max(2, ringRy), 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      const animIdx = Math.floor(((timeS * 0.35) % 1) * (res.phaseSamples.length - 1));
      const samp = res.phaseSamples[animIdx];
      if (samp) {
        const px = cx + ringRx * Math.cos(samp.phi);
        const py = ringY + ringRy * Math.sin(samp.phi);
        drawArrow2D(ctx, px, py, px + samp.vecX * 26, py + samp.vecY * 26, '#DC2626', 2.4);
      }

      ctx.fillStyle = '#475569';
      ctx.font = '600 10px Inter, system-ui, sans-serif';
      ctx.fillText(`θ₀=${props.colatitudeDeg.toFixed(0)}° | Ω=${res.solidAngleSr.toFixed(2)} sr`, leftX + 10, pad + cardH - 12, titleMaxW);

      // Right card: Cumulative Holonomy vs Loop Angle phi
      ctx.fillStyle = '#0F172A';
      ctx.font = '700 11px Inter, system-ui, sans-serif';
      ctx.fillText('Geometric Phase Holonomy ΔΦ', rightX + 10, pad + 21, titleMaxW);

      const rx = rightX + 38;
      const ry = pad + 56;
      const rw = halfW - 58;
      const rh = cardH - 98;
      ctx.strokeStyle = '#94A3B8';
      ctx.beginPath();
      ctx.moveTo(rx, ry);
      ctx.lineTo(rx + rw, ry);
      ctx.moveTo(rx, ry);
      ctx.lineTo(rx, ry + rh);
      ctx.stroke();

      ctx.strokeStyle = '#DC2626';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      res.phaseSamples.forEach((pt, i) => {
        const px = rx + (pt.phi / (2 * Math.PI)) * rw;
        const py = ry + (Math.abs(pt.holonomyDeg) / 360) * rh;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.stroke();

      if (samp) {
        const mx = rx + (samp.phi / (2 * Math.PI)) * rw;
        const my = ry + (Math.abs(samp.holonomyDeg) / 360) * rh;
        ctx.fillStyle = '#2563EB';
        ctx.beginPath();
        ctx.arc(mx, my, 5, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.fillStyle = '#475569';
      ctx.font = '600 10px Inter, system-ui, sans-serif';
      ctx.fillText(`Final ΔΦ=${res.holonomyDeg.toFixed(1)}° (rate-independent)`, rightX + 10, pad + cardH - 12, titleMaxW);
    }
  }, [displayOptions, mode, props, size, timeS]);

  return (
    <div ref={containerRef} className="w-full">
      <canvas
        ref={canvasRef}
        data-testid="vgm-simulation-canvas"
        style={{ width: size.width, height: size.height }}
        className="w-full rounded-lg border border-slate-200 block"
      />
    </div>
  );
}
