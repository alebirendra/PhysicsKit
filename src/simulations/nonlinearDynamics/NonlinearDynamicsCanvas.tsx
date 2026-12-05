import { useEffect, useRef, useState } from 'react';
import type { DisplayOptionsState } from '../../components/simulation/SimulationWorkspace';
import {
  type BifurcationKind,
  type PhaseSystemKind,
  solveBifurcationSystem,
  solveChirikovStandardMap,
  solveDoublePendulumComparison,
  solveDrivenDampedPendulum,
  solveLogisticMapAnalysis,
  solveLorenzDivergence,
  solvePhasePortraitAndLimitCycle,
} from '../../services/physics/nonlinearDynamicsMath';

export type NonlinearDynamicsCanvasMode =
  | 'nd-phase-stability'
  | 'nd-bifurcations'
  | 'nd-maps-chaos-lorenz'
  | 'nd-pendulum-kam';

export type MapsChaosSubMode = 'lorenz-divergence' | 'logistic-feigenbaum';
export type PendulumKamSubMode = 'driven-pendulum' | 'double-pendulum' | 'standard-map-kam';

export interface NonlinearDynamicsCanvasProps {
  mode: NonlinearDynamicsCanvasMode;
  timeS: number;
  displayOptions: DisplayOptionsState;
  // 1. Phase portraits & limit cycles
  phaseKind: PhaseSystemKind;
  phaseParam: number;
  phaseX0: number;
  phaseV0: number;
  // 2. Bifurcations
  bifKind: BifurcationKind;
  bifR: number;
  bifX0: number;
  // 3. Maps, Lorenz & Chaos
  mapsMode: MapsChaosSubMode;
  lorenzRho: number;
  lorenzDeltaExp: number; // log10(delta0)
  logisticR: number;
  logisticX0: number;
  // 4. Pendulum & KAM
  pkMode: PendulumKamSubMode;
  drivenGamma: number;
  drivenForce: number;
  drivenOmega: number;
  doubleTh1: number;
  doubleTh2: number;
  kamKickK: number;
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

export function NonlinearDynamicsCanvas(props: NonlinearDynamicsCanvasProps) {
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
    // 1. PHASE PORTRAITS, JACOBIAN & LIMIT CYCLES
    // =========================================================================
    if (props.mode === 'nd-phase-stability') {
      const res = solvePhasePortraitAndLimitCycle({
        kind: props.phaseKind,
        param: props.phaseParam,
        x0: props.phaseX0,
        v0: props.phaseV0,
        tMax: 24,
      });

      const leftW = Math.round((w - 2 * pad - gap) * 0.56);
      const rightX = pad + leftW + gap;
      const rightW = w - rightX - pad;
      const idx = getSampleIndex(props.timeS, res.tMax, res.primaryTrajectory.length);

      // Left Card: Phase Plane (x, v)
      drawCard(ctx, pad, cardY, leftW, cardH);
      ctx.fillStyle = '#0F172A';
      ctx.font = 'bold 12px Inter, system-ui, sans-serif';
      ctx.fillText(
        res.kind === 'van-der-pol' ? 'Van der Pol Phase Plane' : 'Double-Well Phase Plane',
        pad + 12,
        cardY + 20,
      );

      const cx = pad + leftW * 0.5;
      const cy = cardY + cardH * 0.54;
      const range = 3.2;
      const scaleX = (leftW - 44) / (2 * range);
      const scaleV = (cardH - 76) / (2 * range);
      const toPxX = (x: number) => cx + Math.max(-range, Math.min(range, x)) * scaleX;
      const toPxV = (v: number) => cy - Math.max(-range, Math.min(range, v)) * scaleV;

      // Axes
      ctx.strokeStyle = '#94A3B8';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(pad + 18, cy);
      ctx.lineTo(pad + leftW - 18, cy);
      ctx.moveTo(cx, cardY + 34);
      ctx.lineTo(cx, cardY + cardH - 22);
      ctx.stroke();

      // Vector field arrows
      ctx.strokeStyle = '#CBD5E1';
      ctx.lineWidth = 1.2;
      for (const vf of res.vectorField) {
        const mag = Math.hypot(vf.dx, vf.dv);
        if (mag < 1e-6) continue;
        const len = 8.5;
        const ux = (vf.dx / mag) * len;
        const uy = -(vf.dv / mag) * len;
        const sx = toPxX(vf.x);
        const sy = toPxV(vf.v);
        ctx.beginPath();
        ctx.moveTo(sx - ux * 0.45, sy - uy * 0.45);
        ctx.lineTo(sx + ux * 0.55, sy + uy * 0.55);
        ctx.stroke();
      }

      // v-nullcline
      ctx.strokeStyle = '#F59E0B';
      ctx.lineWidth = 1.3;
      ctx.setLineDash([4, 3]);
      ctx.beginPath();
      let startedNull = false;
      for (const pt of res.nullclineVPoints) {
        if (pt.v === null) {
          startedNull = false;
          continue;
        }
        const px = toPxX(pt.x);
        const py = toPxV(pt.v);
        if (!startedNull) {
          ctx.moveTo(px, py);
          startedNull = true;
        } else {
          ctx.lineTo(px, py);
        }
      }
      ctx.stroke();
      ctx.setLineDash([]);

      // Secondary reference orbit
      ctx.strokeStyle = '#93C5FD';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      res.secondaryTrajectory.forEach((pt, i) => {
        const px = toPxX(pt.x);
        const py = toPxV(pt.v);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.stroke();

      // Primary orbit
      ctx.strokeStyle = '#2563EB';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      res.primaryTrajectory.forEach((pt, i) => {
        const px = toPxX(pt.x);
        const py = toPxV(pt.v);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.stroke();

      // Equilibria points
      for (const eq of res.equilibria) {
        const ex = toPxX(eq.xEq);
        const ey = toPxV(eq.vEq);
        ctx.fillStyle = eq.isStable ? '#059669' : '#DC2626';
        ctx.beginPath();
        ctx.arc(ex, ey, 4.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 1.2;
        ctx.stroke();
      }

      // Live animated bead
      const curPt = res.primaryTrajectory[idx];
      if (curPt) {
        ctx.fillStyle = '#0F172A';
        ctx.beginPath();
        ctx.arc(toPxX(curPt.x), toPxV(curPt.v), 5.5, 0, Math.PI * 2);
        ctx.fill();
      }

      if (props.displayOptions.showAxisLabels) {
        ctx.fillStyle = '#475569';
        ctx.font = '10px Inter, system-ui, sans-serif';
        ctx.fillText('x', pad + leftW - 22, cy - 5);
        ctx.fillText('v', cx + 6, cardY + 42);
      }

      // Right Card: Top = Poincaré (tau, Delta) chart, Bottom = x(t) waveform
      drawCard(ctx, rightX, cardY, rightW, cardH);
      ctx.fillStyle = '#0F172A';
      ctx.font = 'bold 12px Inter, system-ui, sans-serif';
      ctx.fillText('Jacobian (τ, Δ) Plane', rightX + 12, cardY + 20);

      const topH = Math.round(cardH * 0.48);
      const poX = rightX + rightW * 0.5;
      const poY = cardY + 42 + (topH - 54) * 0.65;
      const tauScale = (rightW - 44) / 6.0;
      const detScale = (topH - 58) / 4.2;

      ctx.strokeStyle = '#94A3B8';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(rightX + 16, poY);
      ctx.lineTo(rightX + rightW - 16, poY);
      ctx.moveTo(poX, cardY + 34);
      ctx.lineTo(poX, cardY + topH - 6);
      ctx.stroke();

      // Parabola Delta = tau^2 / 4
      ctx.strokeStyle = '#6366F1';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      for (let i = 0; i <= 60; i++) {
        const tau = -2.8 + (5.6 * i) / 60;
        const det = 0.25 * tau * tau;
        const px = poX + tau * tauScale;
        const py = poY - det * detScale;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();

      ctx.fillStyle = '#64748B';
      ctx.font = '9.5px Inter, system-ui, sans-serif';
      ctx.fillText('Δ', poX + 4, cardY + 44);
      ctx.fillText('τ', rightX + rightW - 24, poY - 4);
      ctx.fillText('Saddles (Δ<0)', rightX + 20, cardY + topH - 12);

      // Plot active equilibria on (tau, det)
      for (const eq of res.equilibria) {
        const px = poX + Math.max(-2.8, Math.min(2.8, eq.trace)) * tauScale;
        const py = poY - Math.max(-1.4, Math.min(2.4, eq.det)) * detScale;
        ctx.fillStyle = eq.isStable ? '#059669' : '#DC2626';
        ctx.beginPath();
        ctx.arc(px, py, 4.5, 0, Math.PI * 2);
        ctx.fill();
      }

      // Bottom half: x(t) waveform
      const wfTop = cardY + topH + 14;
      const wfH = cardY + cardH - wfTop - 16;
      const wfMid = wfTop + wfH * 0.55;
      ctx.fillStyle = '#0F172A';
      ctx.font = 'bold 11px Inter, system-ui, sans-serif';
      ctx.fillText('Position x(t)', rightX + 12, wfTop + 8);

      ctx.strokeStyle = '#CBD5E1';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(rightX + 16, wfMid);
      ctx.lineTo(rightX + rightW - 14, wfMid);
      ctx.stroke();

      ctx.strokeStyle = '#2563EB';
      ctx.lineWidth = 2;
      ctx.beginPath();
      res.primaryTrajectory.forEach((pt, i) => {
        const px = rightX + 16 + ((rightW - 32) * pt.t) / res.tMax;
        const py = wfMid - Math.max(-2.8, Math.min(2.8, pt.x)) * ((wfH - 28) / 6.0);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.stroke();

      if (curPt) {
        const mx = rightX + 16 + ((rightW - 32) * curPt.t) / res.tMax;
        const my = wfMid - Math.max(-2.8, Math.min(2.8, curPt.x)) * ((wfH - 28) / 6.0);
        ctx.fillStyle = '#DC2626';
        ctx.beginPath();
        ctx.arc(mx, my, 4, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
      return;
    }

    // =========================================================================
    // 2. BIFURCATION DIAGRAMS (SADDLE-NODE, PITCHFORK, HOPF)
    // =========================================================================
    if (props.mode === 'nd-bifurcations') {
      const res = solveBifurcationSystem({
        kind: props.bifKind,
        r: props.bifR,
        x0: props.bifX0,
        tMax: 14,
      });

      const leftW = Math.round((w - 2 * pad - gap) * 0.55);
      const rightX = pad + leftW + gap;
      const rightW = w - rightX - pad;
      const idx = getSampleIndex(props.timeS, res.tMax, res.orbit.length);

      // Left Card: Bifurcation Tree (x* vs r)
      drawCard(ctx, pad, cardY, leftW, cardH);
      ctx.fillStyle = '#0F172A';
      ctx.font = 'bold 12px Inter, system-ui, sans-serif';
      const titleMap: Record<BifurcationKind, string> = {
        'saddle-node': 'Saddle-Node Diagram',
        pitchfork: 'Pitchfork Diagram',
        hopf: 'Hopf Bifurcation Tree',
      };
      ctx.fillText(titleMap[res.kind], pad + 12, cardY + 20);

      const gx0 = pad + 26;
      const gx1 = pad + leftW - 18;
      const gyMid = cardY + cardH * 0.54;
      const yScale = (cardH - 86) / 3.0;
      const rToX = (rv: number) => gx0 + ((rv + 1.5) / 3.0) * (gx1 - gx0);
      const valToY = (v: number) => gyMid - v * yScale;

      ctx.strokeStyle = '#94A3B8';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(gx0, gyMid);
      ctx.lineTo(gx1, gyMid);
      ctx.moveTo(rToX(0), cardY + 34);
      ctx.lineTo(rToX(0), cardY + cardH - 22);
      ctx.stroke();

      // Draw branch points
      for (const b of res.branches) {
        ctx.fillStyle = b.stable ? '#059669' : '#DC2626';
        ctx.beginPath();
        ctx.arc(rToX(b.r), valToY(b.value), b.stable ? 2.1 : 1.5, 0, Math.PI * 2);
        ctx.fill();
      }

      // Active control parameter r line
      const activeRx = rToX(Math.max(-1.5, Math.min(1.5, res.r)));
      ctx.strokeStyle = '#7C3AED';
      ctx.lineWidth = 1.8;
      ctx.setLineDash([4, 3]);
      ctx.beginPath();
      ctx.moveTo(activeRx, cardY + 36);
      ctx.lineTo(activeRx, cardY + cardH - 22);
      ctx.stroke();
      ctx.setLineDash([]);

      for (const eq of res.activeEquilibria) {
        if (!Number.isFinite(eq.value)) continue;
        ctx.fillStyle = eq.stable ? '#059669' : '#DC2626';
        ctx.beginPath();
        ctx.arc(activeRx, valToY(eq.value), 5, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 1.3;
        ctx.stroke();
      }

      ctx.fillStyle = '#475569';
      ctx.font = '10px Inter, system-ui, sans-serif';
      ctx.fillText('r = 0', rToX(0) + 4, cardY + 44);
      ctx.fillText(`r = ${res.r.toFixed(2)}`, Math.min(gx1 - 46, activeRx + 5), cardY + cardH - 12);

      // Right Card: Live Trajectory (2D Hopf Spiral OR 1D Flow Time Series)
      drawCard(ctx, rightX, cardY, rightW, cardH);
      ctx.fillStyle = '#0F172A';
      ctx.font = 'bold 12px Inter, system-ui, sans-serif';
      ctx.fillText(res.kind === 'hopf' ? 'Hopf Phase Orbit' : 'Live Flow x(t)', rightX + 12, cardY + 20);

      if (res.kind === 'hopf') {
        const cx = rightX + rightW * 0.5;
        const cy = cardY + cardH * 0.54;
        const radScale = Math.min(rightW - 44, cardH - 76) / 3.4;

        ctx.strokeStyle = '#CBD5E1';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(rightX + 18, cy);
        ctx.lineTo(rightX + rightW - 18, cy);
        ctx.moveTo(cx, cardY + 34);
        ctx.lineTo(cx, cardY + cardH - 20);
        ctx.stroke();

        if (res.r > 0) {
          ctx.strokeStyle = '#059669';
          ctx.lineWidth = 1.5;
          ctx.setLineDash([4, 3]);
          ctx.beginPath();
          ctx.arc(cx, cy, Math.sqrt(res.r) * radScale, 0, Math.PI * 2);
          ctx.stroke();
          ctx.setLineDash([]);
        }

        ctx.strokeStyle = '#2563EB';
        ctx.lineWidth = 2.1;
        ctx.beginPath();
        res.orbit.forEach((pt, i) => {
          const px = cx + pt.x * radScale;
          const py = cy - pt.y * radScale;
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        });
        ctx.stroke();

        const cur = res.orbit[idx];
        if (cur) {
          ctx.fillStyle = '#DC2626';
          ctx.beginPath();
          ctx.arc(cx + cur.x * radScale, cy - cur.y * radScale, 5, 0, Math.PI * 2);
          ctx.fill();
        }
      } else {
        const ox0 = rightX + 24;
        const ox1 = rightX + rightW - 16;
        const oMid = cardY + cardH * 0.54;
        const oyScale = (cardH - 86) / 4.2;

        ctx.strokeStyle = '#94A3B8';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(ox0, oMid);
        ctx.lineTo(ox1, oMid);
        ctx.moveTo(ox0, cardY + 36);
        ctx.lineTo(ox0, cardY + cardH - 22);
        ctx.stroke();

        ctx.strokeStyle = '#2563EB';
        ctx.lineWidth = 2.3;
        ctx.beginPath();
        res.orbit.forEach((pt, i) => {
          const px = ox0 + ((ox1 - ox0) * pt.t) / res.tMax;
          const py = oMid - Math.max(-2.1, Math.min(2.1, pt.x)) * oyScale;
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        });
        ctx.stroke();

        const cur = res.orbit[idx];
        if (cur) {
          const px = ox0 + ((ox1 - ox0) * cur.t) / res.tMax;
          const py = oMid - Math.max(-2.1, Math.min(2.1, cur.x)) * oyScale;
          ctx.fillStyle = '#DC2626';
          ctx.beginPath();
          ctx.arc(px, py, 4.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      ctx.restore();
      return;
    }

    // =========================================================================
    // 3. LORENZ STRANGE ATTRACTOR / LOGISTIC MAP & LYAPUNOV
    // =========================================================================
    if (props.mode === 'nd-maps-chaos-lorenz') {
      if (props.mapsMode === 'lorenz-divergence') {
        const delta0 = Math.pow(10, props.lorenzDeltaExp);
        const res = solveLorenzDivergence({
          rho: props.lorenzRho,
          delta0,
          tMax: 22,
          steps: 880,
        });

        const leftW = Math.round((w - 2 * pad - gap) * 0.56);
        const rightX = pad + leftW + gap;
        const rightW = w - rightX - pad;
        const idx = getSampleIndex(props.timeS, res.tMax, res.samples.length);

        // Left Card: Lorenz Attractor (x vs z)
        drawCard(ctx, pad, cardY, leftW, cardH);
        ctx.fillStyle = '#0F172A';
        ctx.font = 'bold 12px Inter, system-ui, sans-serif';
        ctx.fillText('Lorenz Attractor (x, z)', pad + 12, cardY + 20);

        // Status Pill
        ctx.fillStyle = res.isChaotic ? '#FEE2E2' : '#DCFCE7';
        ctx.beginPath();
        ctx.roundRect(pad + leftW - 92, cardY + 8, 80, 18, 9);
        ctx.fill();
        ctx.fillStyle = res.isChaotic ? '#991B1B' : '#065F46';
        ctx.font = 'bold 10px Inter, system-ui, sans-serif';
        ctx.fillText(res.isChaotic ? 'Chaotic' : 'Steady', pad + leftW - 72, cardY + 20);

        const toPxX = (x: number) => pad + leftW * 0.5 + (x / 26) * (leftW * 0.44);
        const toPxZ = (z: number) => cardY + cardH - 22 - (z / 54) * (cardH - 64);

        // Orbit B (twin perturbed)
        ctx.strokeStyle = 'rgba(220, 38, 38, 0.55)';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        res.samples.forEach((pt, i) => {
          const px = toPxX(pt.xB);
          const pz = toPxZ(pt.zB);
          if (i === 0) ctx.moveTo(px, pz);
          else ctx.lineTo(px, pz);
        });
        ctx.stroke();

        // Orbit A (primary)
        ctx.strokeStyle = '#2563EB';
        ctx.lineWidth = 1.7;
        ctx.beginPath();
        res.samples.forEach((pt, i) => {
          const px = toPxX(pt.xA);
          const pz = toPxZ(pt.zA);
          if (i === 0) ctx.moveTo(px, pz);
          else ctx.lineTo(px, pz);
        });
        ctx.stroke();

        const cur = res.samples[idx];
        if (cur) {
          ctx.fillStyle = '#DC2626';
          ctx.beginPath();
          ctx.arc(toPxX(cur.xB), toPxZ(cur.zB), 4.8, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#1D4ED8';
          ctx.beginPath();
          ctx.arc(toPxX(cur.xA), toPxZ(cur.zA), 4.8, 0, Math.PI * 2);
          ctx.fill();
        }

        // Right Card: Separation Growth ln(|delta(t)|/delta0)
        drawCard(ctx, rightX, cardY, rightW, cardH);
        ctx.fillStyle = '#0F172A';
        ctx.font = 'bold 12px Inter, system-ui, sans-serif';
        ctx.fillText('Sensitivity ln(δ / δ₀)', rightX + 12, cardY + 20);

        const gx0 = rightX + 26;
        const gx1 = rightX + rightW - 14;
        const gy0 = cardY + cardH - 28;
        const gy1 = cardY + 42;
        const yZero = gy0 - (gy0 - gy1) * 0.25;

        ctx.strokeStyle = '#94A3B8';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(gx0, yZero);
        ctx.lineTo(gx1, yZero);
        ctx.moveTo(gx0, gy1);
        ctx.lineTo(gx0, gy0);
        ctx.stroke();

        const mapLogY = (val: number) => {
          const clamped = Math.max(-4, Math.min(14, val));
          return yZero - (clamped / 14) * (yZero - gy1);
        };

        // Theoretical slope lambdaMax * t
        if (res.lyapunovMax > 0.02) {
          ctx.strokeStyle = '#94A3B8';
          ctx.lineWidth = 1.4;
          ctx.setLineDash([4, 3]);
          ctx.beginPath();
          ctx.moveTo(gx0, yZero);
          const tSat = Math.min(res.tMax, 13 / res.lyapunovMax);
          ctx.lineTo(gx0 + ((gx1 - gx0) * tSat) / res.tMax, mapLogY(res.lyapunovMax * tSat));
          ctx.stroke();
          ctx.setLineDash([]);
        }

        ctx.strokeStyle = '#DC2626';
        ctx.lineWidth = 2.1;
        ctx.beginPath();
        res.samples.forEach((pt, i) => {
          const px = gx0 + ((gx1 - gx0) * pt.t) / res.tMax;
          const py = mapLogY(pt.logSeparationRatio);
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        });
        ctx.stroke();

        if (cur) {
          const px = gx0 + ((gx1 - gx0) * cur.t) / res.tMax;
          const py = mapLogY(cur.logSeparationRatio);
          ctx.fillStyle = '#0F172A';
          ctx.beginPath();
          ctx.arc(px, py, 4, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.fillStyle = '#475569';
        ctx.font = '10px Inter, system-ui, sans-serif';
        ctx.fillText(`λ₁ ≈ ${res.lyapunovMax.toFixed(2)} s⁻¹`, rightX + 34, cardY + 52);

        ctx.restore();
        return;
      }

      // Sub-mode: Logistic Map & Feigenbaum Cascade
      const res = solveLogisticMapAnalysis({
        r: props.logisticR,
        x0: props.logisticX0,
      });

      const leftW = Math.round((w - 2 * pad - gap) * 0.56);
      const rightX = pad + leftW + gap;
      const rightW = w - rightX - pad;

      // Left Card: Feigenbaum Bifurcation Diagram
      drawCard(ctx, pad, cardY, leftW, cardH);
      ctx.fillStyle = '#0F172A';
      ctx.font = 'bold 12px Inter, system-ui, sans-serif';
      ctx.fillText('Feigenbaum Cascade', pad + 12, cardY + 20);

      const gx0 = pad + 24;
      const gx1 = pad + leftW - 14;
      const gy0 = cardY + cardH - 26;
      const gy1 = cardY + 38;
      const rToX = (rv: number) => gx0 + ((rv - 2.5) / 1.5) * (gx1 - gx0);
      const xToY = (xv: number) => gy0 - xv * (gy0 - gy1);

      ctx.strokeStyle = '#94A3B8';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(gx0, gy0);
      ctx.lineTo(gx1, gy0);
      ctx.moveTo(gx0, gy1);
      ctx.lineTo(gx0, gy0);
      ctx.stroke();

      ctx.fillStyle = 'rgba(37, 99, 235, 0.55)';
      for (const pt of res.bifurcationPoints) {
        ctx.fillRect(rToX(pt.r), xToY(pt.x), 1.6, 1.6);
      }

      // Active r hairline
      const rx = rToX(res.r);
      ctx.strokeStyle = '#DC2626';
      ctx.lineWidth = 1.6;
      ctx.setLineDash([4, 3]);
      ctx.beginPath();
      ctx.moveTo(rx, gy1);
      ctx.lineTo(rx, gy0);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.fillStyle = '#475569';
      ctx.font = '10px Inter, system-ui, sans-serif';
      ctx.fillText('2.5', gx0, cardY + cardH - 10);
      ctx.fillText('3.57', rToX(3.57) - 10, cardY + cardH - 10);
      ctx.fillText('4.0', gx1 - 16, cardY + cardH - 10);

      // Right Card: Interactive Cobweb Diagram
      drawCard(ctx, rightX, cardY, rightW, cardH);
      ctx.fillStyle = '#0F172A';
      ctx.font = 'bold 12px Inter, system-ui, sans-serif';
      ctx.fillText('Cobweb Map', rightX + 12, cardY + 20);

      ctx.fillStyle = res.lyapunovActive > 0 ? '#FEE2E2' : '#DCFCE7';
      ctx.beginPath();
      ctx.roundRect(rightX + rightW - 96, cardY + 8, 84, 18, 9);
      ctx.fill();
      ctx.fillStyle = res.lyapunovActive > 0 ? '#991B1B' : '#065F46';
      ctx.font = 'bold 10px Inter, system-ui, sans-serif';
      ctx.fillText(
        res.detectedPeriod ? `Period ${res.detectedPeriod}` : 'Chaotic',
        rightX + rightW - 76,
        cardY + 20,
      );

      const cwSize = Math.min(rightW - 36, cardH - 64);
      const cwX = rightX + (rightW - cwSize) * 0.5;
      const cwY = cardY + 38;
      const mapCx = (v: number) => cwX + v * cwSize;
      const mapCy = (v: number) => cwY + (1 - v) * cwSize;

      ctx.strokeStyle = '#CBD5E1';
      ctx.strokeRect(cwX, cwY, cwSize, cwSize);

      // Diagonal y = x
      ctx.strokeStyle = '#64748B';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(mapCx(0), mapCy(0));
      ctx.lineTo(mapCx(1), mapCy(1));
      ctx.stroke();

      // Parabola y = r x (1 - x)
      ctx.strokeStyle = '#2563EB';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      for (let i = 0; i <= 60; i++) {
        const xv = i / 60;
        const yv = res.r * xv * (1 - xv);
        if (i === 0) ctx.moveTo(mapCx(xv), mapCy(yv));
        else ctx.lineTo(mapCx(xv), mapCy(yv));
      }
      ctx.stroke();

      // Animated staircase segments
      const maxSeg = Math.max(
        2,
        Math.min(
          res.cobwebSegments.length,
          2 + Math.floor(((props.timeS * 3) % res.cobwebSegments.length) + 1),
        ),
      );
      ctx.strokeStyle = '#DC2626';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      for (let i = 0; i < maxSeg; i++) {
        const seg = res.cobwebSegments[i];
        if (!seg) break;
        if (i === 0) ctx.moveTo(mapCx(seg.x1), mapCy(seg.y1));
        ctx.lineTo(mapCx(seg.x2), mapCy(seg.y2));
      }
      ctx.stroke();

      ctx.restore();
      return;
    }

    // =========================================================================
    // 4. DRIVEN PENDULUM, DOUBLE PENDULUM & HAMILTONIAN KAM
    // =========================================================================
    if (props.pkMode === 'driven-pendulum') {
      const res = solveDrivenDampedPendulum({
        gamma: props.drivenGamma,
        driveAmp: props.drivenForce,
        driveOmega: props.drivenOmega,
        cycles: 70,
      });

      const leftW = Math.round((w - 2 * pad - gap) * 0.46);
      const rightX = pad + leftW + gap;
      const rightW = w - rightX - pad;
      const tSpan = res.samples.length > 0 ? res.samples[res.samples.length - 1].t - res.samples[0].t : 10;
      const idx = getSampleIndex(props.timeS, Math.max(2, tSpan), res.samples.length);
      const cur = res.samples[idx];

      // Left Card: Physical Animated Pendulum + Drive Arc
      drawCard(ctx, pad, cardY, leftW, cardH);
      ctx.fillStyle = '#0F172A';
      ctx.font = 'bold 12px Inter, system-ui, sans-serif';
      ctx.fillText('Driven Pendulum', pad + 12, cardY + 20);

      const pivX = pad + leftW * 0.5;
      const pivY = cardY + cardH * 0.44;
      const rodLen = Math.min(leftW, cardH) * 0.34;
      const th = cur ? cur.theta : 0.2;
      const bobX = pivX + rodLen * Math.sin(th);
      const bobY = pivY + rodLen * Math.cos(th);

      ctx.strokeStyle = '#CBD5E1';
      ctx.setLineDash([4, 3]);
      ctx.beginPath();
      ctx.arc(pivX, pivY, rodLen, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(pivX, pivY);
      ctx.lineTo(bobX, bobY);
      ctx.stroke();

      ctx.fillStyle = '#0F172A';
      ctx.beginPath();
      ctx.arc(pivX, pivY, 4.5, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = res.isChaotic ? '#DC2626' : '#2563EB';
      ctx.beginPath();
      ctx.arc(bobX, bobY, 10, 0, Math.PI * 2);
      ctx.fill();

      // Right Card: Stroboscopic Poincare Section (theta mod 2pi, omega)
      drawCard(ctx, rightX, cardY, rightW, cardH);
      ctx.fillStyle = '#0F172A';
      ctx.font = 'bold 12px Inter, system-ui, sans-serif';
      ctx.fillText('Poincaré Section', rightX + 12, cardY + 20);

      ctx.fillStyle = res.isChaotic ? '#FEE2E2' : '#DCFCE7';
      ctx.beginPath();
      ctx.roundRect(rightX + rightW - 92, cardY + 8, 80, 18, 9);
      ctx.fill();
      ctx.fillStyle = res.isChaotic ? '#991B1B' : '#065F46';
      ctx.font = 'bold 10px Inter, system-ui, sans-serif';
      ctx.fillText(res.isChaotic ? 'Chaotic' : 'Periodic', rightX + rightW - 72, cardY + 20);

      const px0 = rightX + 26;
      const px1 = rightX + rightW - 16;
      const pyMid = cardY + cardH * 0.54;
      const omegaSpan = Math.max(2.6, res.maxAbsOmega * 1.15);
      const mapTh = (tVal: number) => px0 + ((tVal + Math.PI) / (2 * Math.PI)) * (px1 - px0);
      const mapW = (wVal: number) => pyMid - (wVal / omegaSpan) * (cardH * 0.36);

      ctx.strokeStyle = '#94A3B8';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(px0, pyMid);
      ctx.lineTo(px1, pyMid);
      ctx.moveTo((px0 + px1) * 0.5, cardY + 38);
      ctx.lineTo((px0 + px1) * 0.5, cardY + cardH - 22);
      ctx.stroke();

      // Continuous phase trace (faint)
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.35)';
      ctx.lineWidth = 1.2;
      for (let i = 1; i < res.samples.length; i++) {
        const prev = res.samples[i - 1];
        const s = res.samples[i];
        if (Math.abs(s.thetaWrapped - prev.thetaWrapped) > Math.PI) continue;
        ctx.beginPath();
        ctx.moveTo(mapTh(prev.thetaWrapped), mapW(prev.omega));
        ctx.lineTo(mapTh(s.thetaWrapped), mapW(s.omega));
        ctx.stroke();
      }

      // Stroboscopic Poincare points
      ctx.fillStyle = '#7C3AED';
      for (const pt of res.poincarePoints) {
        ctx.beginPath();
        ctx.arc(mapTh(pt.thetaWrapped), mapW(pt.omega), 3.6, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
      return;
    }

    if (props.pkMode === 'double-pendulum') {
      const res = solveDoublePendulumComparison({
        theta1Initial: props.doubleTh1,
        theta2Initial: props.doubleTh2,
        delta0: 1e-3,
        tMax: 14,
      });

      const leftW = Math.round((w - 2 * pad - gap) * 0.52);
      const rightX = pad + leftW + gap;
      const rightW = w - rightX - pad;
      const idx = getSampleIndex(props.timeS, res.tMax, res.samples.length);
      const cur = res.samples[idx];

      // Left Card: Twin Double Pendulums
      drawCard(ctx, pad, cardY, leftW, cardH);
      ctx.fillStyle = '#0F172A';
      ctx.font = 'bold 12px Inter, system-ui, sans-serif';
      ctx.fillText('Twin Double Pendulums', pad + 12, cardY + 20);

      const pivX = pad + leftW * 0.5;
      const pivY = cardY + cardH * 0.44;
      const scale = Math.min(leftW - 44, cardH - 70) / 4.4;

      // Trail of Primary Bob 2
      ctx.strokeStyle = 'rgba(5, 150, 105, 0.35)';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      const startTrail = Math.max(0, idx - 65);
      for (let i = startTrail; i <= idx; i++) {
        const s = res.samples[i];
        const px = pivX + s.x2A * scale;
        const py = pivY - s.y2A * scale;
        if (i === startTrail) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();

      if (cur) {
        // Twin B (dashed crimson)
        const bx2 = pivX + cur.x2B * scale;
        const by2 = pivY - cur.y2B * scale;
        ctx.strokeStyle = '#DC2626';
        ctx.lineWidth = 1.8;
        ctx.setLineDash([4, 3]);
        ctx.beginPath();
        ctx.moveTo(pivX, pivY);
        ctx.lineTo(bx2, by2);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = '#DC2626';
        ctx.beginPath();
        ctx.arc(bx2, by2, 6, 0, Math.PI * 2);
        ctx.fill();

        // Primary A
        const ax1 = pivX + cur.x1A * scale;
        const ay1 = pivY - cur.y1A * scale;
        const ax2 = pivX + cur.x2A * scale;
        const ay2 = pivY - cur.y2A * scale;
        ctx.strokeStyle = '#2563EB';
        ctx.lineWidth = 2.8;
        ctx.beginPath();
        ctx.moveTo(pivX, pivY);
        ctx.lineTo(ax1, ay1);
        ctx.lineTo(ax2, ay2);
        ctx.stroke();

        ctx.fillStyle = '#0F172A';
        ctx.beginPath();
        ctx.arc(pivX, pivY, 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#2563EB';
        ctx.beginPath();
        ctx.arc(ax1, ay1, 7, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#059669';
        ctx.beginPath();
        ctx.arc(ax2, ay2, 7.5, 0, Math.PI * 2);
        ctx.fill();
      }

      // Right Card: Separation Growth + Energy Conservation
      drawCard(ctx, rightX, cardY, rightW, cardH);
      ctx.fillStyle = '#0F172A';
      ctx.font = 'bold 12px Inter, system-ui, sans-serif';
      ctx.fillText('Phase Divergence', rightX + 12, cardY + 20);

      const gx0 = rightX + 24;
      const gx1 = rightX + rightW - 14;
      const gy0 = cardY + cardH - 36;
      const gy1 = cardY + 46;

      ctx.strokeStyle = '#94A3B8';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(gx0, gy0);
      ctx.lineTo(gx1, gy0);
      ctx.moveTo(gx0, gy1);
      ctx.lineTo(gx0, gy0);
      ctx.stroke();

      ctx.strokeStyle = '#DC2626';
      ctx.lineWidth = 2.1;
      ctx.beginPath();
      res.samples.forEach((pt, i) => {
        const px = gx0 + ((gx1 - gx0) * pt.t) / res.tMax;
        const val = Math.max(0, Math.min(8.5, pt.logSeparationRatio));
        const py = gy0 - (val / 8.5) * (gy0 - gy1);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.stroke();

      if (cur) {
        const px = gx0 + ((gx1 - gx0) * cur.t) / res.tMax;
        const val = Math.max(0, Math.min(8.5, cur.logSeparationRatio));
        const py = gy0 - (val / 8.5) * (gy0 - gy1);
        ctx.fillStyle = '#0F172A';
        ctx.beginPath();
        ctx.arc(px, py, 4.2, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.fillStyle = '#047857';
      ctx.font = 'bold 10px Inter, system-ui, sans-serif';
      ctx.fillText(
        `ΔE / E₀ = ${(res.relativeEnergyDrift * 100).toExponential(1)}%`,
        rightX + 24,
        cardY + cardH - 14,
      );

      ctx.restore();
      return;
    }

    // Sub-mode: Hamiltonian Chaos & Chirikov Standard Map (KAM Theory)
    const res = solveChirikovStandardMap({
      kickK: props.kamKickK,
      iterationsPerOrbit: 210,
    });

    const leftW = Math.round((w - 2 * pad - gap) * 0.72);
    const rightX = pad + leftW + gap;
    const rightW = w - rightX - pad;

    drawCard(ctx, pad, cardY, leftW, cardH);
    ctx.fillStyle = '#0F172A';
    ctx.font = 'bold 12px Inter, system-ui, sans-serif';
    ctx.fillText('Chirikov Standard Map', pad + 12, cardY + 20);

    ctx.fillStyle = res.kickK < res.criticalK ? '#DBEAFE' : '#FEE2E2';
    ctx.beginPath();
    ctx.roundRect(pad + leftW - 108, cardY + 8, 96, 18, 9);
    ctx.fill();
    ctx.fillStyle = res.kickK < res.criticalK ? '#1E40AF' : '#991B1B';
    ctx.font = 'bold 10px Inter, system-ui, sans-serif';
    ctx.fillText(
      res.kickK < res.criticalK ? 'KAM Tori Intact' : 'Global Chaos',
      pad + leftW - 99,
      cardY + 20,
    );

    const mx0 = pad + 24;
    const mx1 = pad + leftW - 14;
    const my0 = cardY + cardH - 22;
    const my1 = cardY + 36;
    const mapX = (th: number) => mx0 + (th / (2 * Math.PI)) * (mx1 - mx0);
    const mapY = (pVal: number) => my0 - ((pVal + Math.PI) / (2 * Math.PI)) * (my0 - my1);

    ctx.strokeStyle = '#94A3B8';
    ctx.strokeRect(mx0, my1, mx1 - mx0, my0 - my1);

    for (const pt of res.points) {
      ctx.fillStyle = pt.isRegularHint ? '#2563EB' : '#DC2626';
      ctx.fillRect(mapX(pt.theta), mapY(pt.p), 1.8, 1.8);
    }

    // Right Card: KAM Tori Survival Gauge
    drawCard(ctx, rightX, cardY, rightW, cardH);
    ctx.fillStyle = '#0F172A';
    ctx.font = 'bold 12px Inter, system-ui, sans-serif';
    ctx.fillText('KAM Tori Share', rightX + 12, cardY + 20);

    const barX = rightX + rightW * 0.35;
    const barW = Math.max(24, rightW * 0.3);
    const barTop = cardY + 46;
    const barH = cardH - 86;

    const regH = Math.round(barH * res.regularFraction);
    const chaosH = barH - regH;

    ctx.fillStyle = '#DC2626';
    ctx.fillRect(barX, barTop, barW, chaosH);
    ctx.fillStyle = '#2563EB';
    ctx.fillRect(barX, barTop + chaosH, barW, regH);
    ctx.strokeStyle = '#475569';
    ctx.strokeRect(barX, barTop, barW, barH);

    ctx.fillStyle = '#1D4ED8';
    ctx.font = 'bold 10.5px Inter, system-ui, sans-serif';
    ctx.fillText(`KAM: ${Math.round(res.regularFraction * 100)}%`, rightX + 14, cardY + cardH - 20);
    ctx.fillStyle = '#B91C1C';
    ctx.fillText(`Kc ≈ ${res.criticalK.toFixed(2)}`, rightX + 14, cardY + cardH - 6);

    ctx.restore();
  }, [canvasBox, props]);

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-[380px] sm:h-[420px] rounded-xl border border-slate-200 bg-slate-50 block"
    />
  );
}
