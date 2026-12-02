import { useEffect, useRef } from 'react';
import {
  solveCoordinateShm,
  solvePendulums,
  solveShmKinematicsAndEnergy,
  solveShmSuperposition,
  solveSpringSystem,
  type CoordinateShmMode,
  type PendulumKind,
  type SpringArrangement,
  type SuperpositionMode,
} from '../../services/physics/shmMath';
import { formatNum } from '../../services/physics/vectorMath';

export type ShmCanvasMode =
  | 'shm-kinematics-energy'
  | 'shm-springs-vertical'
  | 'shm-pendulums-coords'
  | 'shm-superposition-lissajous';

interface ShmCanvasProps {
  mode: ShmCanvasMode;
  timeS: number;
  // Mode 1
  massKg: number;
  kNm: number;
  amplitudeM: number;
  phaseDeg: number;
  // Mode 2
  springArrangement: SpringArrangement;
  springMassKg: number;
  k1Nm: number;
  k2Nm: number;
  gravityMs2: number;
  springAmpM: number;
  // Mode 3
  pendSubMode: 'simple' | 'physical' | 'torsional' | 'coordinates';
  pendLengthM: number;
  pendMassKg: number;
  pendGMs2: number;
  pendAmpDeg: number;
  pivotDistM: number;
  icmKgM2: number;
  kappaNmRad: number;
  inertiaDiskKgM2: number;
  coordMode: CoordinateShmMode;
  coordOmega: number;
  // Mode 4
  supMode: SuperpositionMode;
  supA1: number;
  supA2: number;
  supOmega1: number;
  supOmega2: number;
  supDeltaDeg: number;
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
  const lead = Math.min(14, len * 0.16);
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

export function ShmCanvas(props: ShmCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    const w = Math.max(640, rect.width || 880);
    const h = Math.max(380, rect.height || 460);
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, w, h);

    if (props.showGrid) {
      ctx.strokeStyle = '#F1F5F9';
      ctx.lineWidth = 1;
      const step = 28;
      for (let gx = step; gx < w; gx += step) {
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, h);
        ctx.stroke();
      }
      for (let gy = step; gy < h; gy += step) {
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.lineTo(w, gy);
        ctx.stroke();
      }
    }

    const splitX = w * 0.49;
    ctx.strokeStyle = '#E2E8F0';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(splitX, 16);
    ctx.lineTo(splitX, h - 16);
    ctx.stroke();

    const leftCx = splitX * 0.52;
    const rx0 = splitX + 44;
    const rx1 = w - 24;
    const rw = rx1 - rx0;

    // ================================================================
    // MODE 1: SHM KINEMATICS, PHASOR CIRCLE & ENERGY WELL
    // ================================================================
    if (props.mode === 'shm-kinematics-energy') {
      const res = solveShmKinematicsAndEnergy(
        props.massKg,
        props.kNm,
        props.amplitudeM,
        props.phaseDeg,
        props.timeS,
      );

      // Left Top: Reference Phasor Circle
      const circCy = h * 0.36;
      const maxAmpPx = Math.min(108, splitX * 0.34) * props.zoom;
      const rPx = Math.max(12, Math.min(maxAmpPx, (props.amplitudeM / 1.0) * maxAmpPx));

      ctx.strokeStyle = '#CBD5E1';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(leftCx - maxAmpPx - 20, circCy);
      ctx.lineTo(leftCx + maxAmpPx + 20, circCy);
      ctx.moveTo(leftCx, circCy - maxAmpPx - 16);
      ctx.lineTo(leftCx, circCy + maxAmpPx + 26);
      ctx.stroke();

      ctx.fillStyle = '#EFF6FF';
      ctx.strokeStyle = '#93C5FD';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(leftCx, circCy, rPx, 0, 2 * Math.PI);
      ctx.fill();
      ctx.stroke();

      const ph = res.totalPhaseRad;
      const px = leftCx + rPx * Math.cos(ph);
      const py = circCy - rPx * Math.sin(ph);

      drawArrow(ctx, leftCx, circCy, px, py, '#2563EB', 2.6, 8);
      ctx.fillStyle = '#2563EB';
      ctx.beginPath();
      ctx.arc(px, py, 5, 0, 2 * Math.PI);
      ctx.fill();

      // Left Bottom: Spring-mass track aligned directly beneath phasor x-projection
      const trackY = h * 0.78;
      const wallX = 28;
      const eqX = leftCx;
      const blockX = eqX + (props.amplitudeM > 1e-6 ? (res.xM / props.amplitudeM) * rPx : 0);

      // Vertical projection line
      ctx.save();
      ctx.strokeStyle = '#DC2626';
      ctx.lineWidth = 1.5;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.lineTo(blockX, trackY - 18);
      ctx.stroke();
      ctx.restore();

      // Wall & Floor
      ctx.fillStyle = '#64748B';
      ctx.fillRect(wallX - 6, trackY - 30, 8, 42);
      ctx.strokeStyle = '#94A3B8';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(wallX, trackY + 12);
      ctx.lineTo(splitX - 24, trackY + 12);
      ctx.stroke();

      // Equilibrium tick
      ctx.strokeStyle = '#94A3B8';
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(eqX, trackY - 34);
      ctx.lineTo(eqX, trackY + 26);
      ctx.stroke();
      ctx.setLineDash([]);

      drawSpringSegment(ctx, wallX + 2, trackY - 6, blockX - 20, trackY - 6, 8, 7, '#0F172A', 2.2);

      // Mass block
      ctx.fillStyle = '#DBEAFE';
      ctx.strokeStyle = '#1D4ED8';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(blockX - 20, trackY - 24, 40, 36, 5);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#1E3A8A';
      ctx.font = '700 11px "IBM Plex Sans", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(`${formatNum(props.massKg, 1)}kg`, blockX, trackY - 6);

      // Velocity & acceleration arrows on block
      if (props.showComponents) {
        const vScale = res.vMaxMs > 1e-4 ? 46 / res.vMaxMs : 0;
        const aScale = res.aMaxMs2 > 1e-4 ? 46 / res.aMaxMs2 : 0;
        drawArrow(ctx, blockX, trackY - 34, blockX + res.vMs * vScale, trackY - 34, '#059669', 2.3, 7);
        drawArrow(ctx, blockX, trackY - 46, blockX + res.aMs2 * aScale, trackY - 46, '#DC2626', 2.3, 7);
        if (props.showLabels) {
          ctx.font = '700 10px "IBM Plex Mono", monospace';
          ctx.fillStyle = '#059669';
          ctx.fillText('v', blockX + res.vMs * vScale, trackY - 42);
          ctx.fillStyle = '#DC2626';
          ctx.fillText('a', blockX + res.aMs2 * aScale, trackY - 56);
        }
      }

      if (props.showLabels) {
        drawBadge(ctx, 18, 16, `ω = ${formatNum(res.omegaRadS, 2)} rad/s • T = ${formatNum(res.periodS, 2)} s`, '#EFF6FF', '#93C5FD', '#1E40AF');
      }
      if (props.showAxisLabels) {
        ctx.fillStyle = '#64748B';
        ctx.font = '600 10px "IBM Plex Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText('x = 0', eqX, trackY + 34);
      }

      // Right Top: x(t), v(t), a(t) Waveforms over 2 periods
      const waveY = h * 0.28;
      const waveH = 64;
      const tSpan = Math.max(0.5, res.periodS * 2);
      ctx.strokeStyle = '#94A3B8';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(rx0, waveY);
      ctx.lineTo(rx1, waveY);
      ctx.moveTo(rx0, waveY - waveH);
      ctx.lineTo(rx0, waveY + waveH);
      ctx.stroke();

      const drawNormCurve = (fn: (t: number) => number, color: string, lw = 2.2) => {
        ctx.strokeStyle = color;
        ctx.lineWidth = lw;
        ctx.beginPath();
        for (let i = 0; i <= 120; i++) {
          const u = i / 120;
          const t = u * tSpan;
          const gx = rx0 + u * rw;
          const gy = waveY - fn(t) * (waveH * 0.84);
          if (i === 0) ctx.moveTo(gx, gy);
          else ctx.lineTo(gx, gy);
        }
        ctx.stroke();
      };

      drawNormCurve((t) => Math.cos(res.omegaRadS * t + res.phaseRad), '#2563EB', 2.4);
      if (props.showComponents) {
        drawNormCurve((t) => -Math.sin(res.omegaRadS * t + res.phaseRad), '#059669', 1.7);
        drawNormCurve((t) => -Math.cos(res.omegaRadS * t + res.phaseRad), '#DC2626', 1.4);
      }

      const tCursor = ((props.timeS % tSpan) + tSpan) % tSpan;
      const cursorX = rx0 + (tCursor / tSpan) * rw;
      ctx.strokeStyle = '#0F172A';
      ctx.lineWidth = 1.4;
      ctx.setLineDash([4, 3]);
      ctx.beginPath();
      ctx.moveTo(cursorX, waveY - waveH);
      ctx.lineTo(cursorX, waveY + waveH);
      ctx.stroke();
      ctx.setLineDash([]);

      if (props.showLabels) {
        drawBadge(ctx, rx0, 16, 'Blue: x/A   Green: v/v_max   Red: a/a_max', '#F8FAFC', '#CBD5E1', '#334155');
      }

      // Right Bottom: Parabolic Energy Well U(x) + K/U Bar
      const wellCx = rx0 + rw * 0.44;
      const wellBaseY = h - 36;
      const wellW = rw * 0.36;
      const wellH = 122;

      ctx.strokeStyle = '#94A3B8';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(wellCx - wellW - 14, wellBaseY);
      ctx.lineTo(wellCx + wellW + 14, wellBaseY);
      ctx.moveTo(wellCx, wellBaseY - wellH - 16);
      ctx.lineTo(wellCx, wellBaseY + 8);
      ctx.stroke();

      ctx.strokeStyle = '#2563EB';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      for (let i = 0; i <= 60; i++) {
        const u = (i - 30) / 30;
        const gx = wellCx + u * wellW;
        const gy = wellBaseY - u * u * wellH;
        if (i === 0) ctx.moveTo(gx, gy);
        else ctx.lineTo(gx, gy);
      }
      ctx.stroke();

      // E line & current (x, U) marker
      const eLineY = wellBaseY - wellH;
      ctx.strokeStyle = '#0F172A';
      ctx.setLineDash([5, 3]);
      ctx.beginPath();
      ctx.moveTo(wellCx - wellW, eLineY);
      ctx.lineTo(wellCx + wellW, eLineY);
      ctx.stroke();
      ctx.setLineDash([]);

      const uFrac = props.amplitudeM > 1e-6 ? res.xM / props.amplitudeM : 0;
      const curWellX = wellCx + uFrac * wellW;
      const curWellY = wellBaseY - uFrac * uFrac * wellH;

      // Vertical split U and K at curWellX
      ctx.strokeStyle = '#D97706';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(curWellX, wellBaseY);
      ctx.lineTo(curWellX, curWellY);
      ctx.stroke();
      ctx.strokeStyle = '#059669';
      ctx.beginPath();
      ctx.moveTo(curWellX, curWellY);
      ctx.lineTo(curWellX, eLineY);
      ctx.stroke();

      ctx.fillStyle = '#0F172A';
      ctx.beginPath();
      ctx.arc(curWellX, curWellY, 4.5, 0, 2 * Math.PI);
      ctx.fill();

      // Energy Stacked Bar on far right
      const barX = rx1 - 44;
      const barW = 26;
      const kH = res.kineticFraction * wellH;
      const uH = res.potentialFraction * wellH;
      ctx.fillStyle = '#FDE68A';
      ctx.fillRect(barX, wellBaseY - uH, barW, uH);
      ctx.fillStyle = '#A7F3D0';
      ctx.fillRect(barX, wellBaseY - uH - kH, barW, kH);
      ctx.strokeStyle = '#475569';
      ctx.lineWidth = 1.4;
      ctx.strokeRect(barX, wellBaseY - wellH, barW, wellH);
      ctx.font = '700 9.5px "IBM Plex Mono", monospace';
      ctx.fillStyle = '#065F46';
      ctx.textAlign = 'center';
      ctx.fillText('K', barX + barW / 2, wellBaseY - uH - Math.max(8, kH / 2));
      ctx.fillStyle = '#92400E';
      ctx.fillText('U', barX + barW / 2, wellBaseY - Math.max(8, uH / 2));

      if (props.showAxisLabels) {
        ctx.fillStyle = '#475569';
        ctx.font = '600 10px "IBM Plex Mono", monospace';
        ctx.fillText('−A', wellCx - wellW, wellBaseY + 14);
        ctx.fillText('+A', wellCx + wellW, wellBaseY + 14);
        ctx.fillText('U(x) Well', wellCx, eLineY - 10);
      }
    }

    // ================================================================
    // MODE 2: SPRING-MASS SYSTEMS & VERTICAL SPRING
    // ================================================================
    else if (props.mode === 'shm-springs-vertical') {
      const res = solveSpringSystem(
        props.springMassKg,
        props.k1Nm,
        props.k2Nm,
        props.springArrangement,
        props.gravityMs2,
        props.springAmpM,
        0,
        props.timeS,
      );

      if (props.springArrangement === 'vertical') {
        // Left: Ceiling + Natural L0 vs Static y_eq vs oscillating mass
        const ceilY = 38;
        ctx.fillStyle = '#475569';
        ctx.fillRect(40, ceilY - 8, splitX - 80, 8);

        const natY = 128;
        const pxPerM = Math.min(110, 95 / Math.max(0.2, res.staticExtensionM + props.springAmpM)) * props.zoom;
        const eqY = Math.min(h - 90, natY + res.staticExtensionM * pxPerM);
        const curY = Math.max(ceilY + 40, Math.min(h - 46, eqY + res.yFromEquilibriumM * pxPerM));

        // Reference L0 & y_eq dashed lines
        ctx.strokeStyle = '#94A3B8';
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.moveTo(56, natY);
        ctx.lineTo(splitX - 36, natY);
        ctx.stroke();
        ctx.strokeStyle = '#059669';
        ctx.beginPath();
        ctx.moveTo(56, eqY);
        ctx.lineTo(splitX - 36, eqY);
        ctx.stroke();
        ctx.setLineDash([]);

        // Ghost natural spring on left
        drawSpringSegment(ctx, leftCx - 72, ceilY, leftCx - 72, natY, 6, 5, '#CBD5E1', 1.8);
        // Active spring
        drawSpringSegment(ctx, leftCx + 16, ceilY, leftCx + 16, curY - 18, 9, 8, '#2563EB', 2.4);

        // Mass block
        ctx.fillStyle = '#DBEAFE';
        ctx.strokeStyle = '#1D4ED8';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(leftCx - 8, curY - 18, 48, 36, 5);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#1E3A8A';
        ctx.font = '700 11px "IBM Plex Sans", sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(`${formatNum(props.springMassKg, 1)}kg`, leftCx + 16, curY);

        if (props.showLabels) {
          ctx.font = '600 10px "IBM Plex Mono", monospace';
          ctx.textAlign = 'left';
          ctx.fillStyle = '#64748B';
          ctx.fillText('L₀ (y = 0)', 44, natY - 8);
          ctx.fillStyle = '#059669';
          ctx.fillText(`y_eq (+${formatNum(res.staticExtensionM, 2)} m)`, 44, eqY + 13);
          drawBadge(ctx, 18, 16, `k = ${formatNum(res.kEffNm, 1)} N/m • Δy_eq = ${formatNum(res.staticExtensionM, 2)} m`, '#EFF6FF', '#93C5FD', '#1E40AF');
        }
      } else {
        // Horizontal Single, Series, or Parallel
        const trackY = h * 0.56;
        const wallX = 36;
        const eqX = leftCx + 24;
        const dispPx = (props.springAmpM > 1e-6 ? res.yFromEquilibriumM / props.springAmpM : 0) * 52 * props.zoom;
        const blockX = eqX + dispPx;

        ctx.fillStyle = '#475569';
        ctx.fillRect(wallX - 8, trackY - 56, 8, 92);
        ctx.strokeStyle = '#94A3B8';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(wallX, trackY + 36);
        ctx.lineTo(splitX - 24, trackY + 36);
        ctx.stroke();

        if (props.springArrangement === 'parallel') {
          drawSpringSegment(ctx, wallX, trackY - 16, blockX - 22, trackY - 16, 7, 6, '#2563EB', 2.2);
          drawSpringSegment(ctx, wallX, trackY + 14, blockX - 22, trackY + 14, 7, 6, '#059669', 2.2);
        } else if (props.springArrangement === 'series') {
          const midX = (wallX + (blockX - 22)) * 0.5;
          drawSpringSegment(ctx, wallX, trackY, midX, trackY, 5, 6, '#2563EB', 2.2);
          ctx.fillStyle = '#0F172A';
          ctx.beginPath();
          ctx.arc(midX, trackY, 3.5, 0, 2 * Math.PI);
          ctx.fill();
          drawSpringSegment(ctx, midX, trackY, blockX - 22, trackY, 5, 6, '#059669', 2.2);
        } else {
          drawSpringSegment(ctx, wallX, trackY, blockX - 22, trackY, 9, 7, '#2563EB', 2.3);
        }

        ctx.fillStyle = '#FEF3C7';
        ctx.strokeStyle = '#D97706';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(blockX - 22, trackY - 24, 44, 58, 5);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#92400E';
        ctx.font = '700 11px "IBM Plex Sans", sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(`${formatNum(props.springMassKg, 1)}kg`, blockX, trackY + 4);

        if (props.showLabels) {
          drawBadge(ctx, 18, 16, `k_eff = ${formatNum(res.kEffNm, 1)} N/m • ω = ${formatNum(res.omegaRadS, 2)} rad/s`, '#FEF3C7', '#FCD34D', '#92400E');
        }
      }

      // Right Panel: Combined Potential Energy & Displacement vs Time
      const topCy = h * 0.29;
      const tSpan = Math.max(0.5, res.periodS * 2);
      ctx.strokeStyle = '#94A3B8';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(rx0, topCy);
      ctx.lineTo(rx1, topCy);
      ctx.moveTo(rx0, topCy - 56);
      ctx.lineTo(rx0, topCy + 56);
      ctx.stroke();

      ctx.strokeStyle = '#2563EB';
      ctx.lineWidth = 2.3;
      ctx.beginPath();
      for (let i = 0; i <= 100; i++) {
        const u = i / 100;
        const t = u * tSpan;
        const gx = rx0 + u * rw;
        const gy = topCy - Math.cos(res.omegaRadS * t) * 48;
        if (i === 0) ctx.moveTo(gx, gy);
        else ctx.lineTo(gx, gy);
      }
      ctx.stroke();

      const tMod = ((props.timeS % tSpan) + tSpan) % tSpan;
      const curX = rx0 + (tMod / tSpan) * rw;
      const curY = topCy - Math.cos(res.omegaRadS * tMod) * 48;
      ctx.fillStyle = '#DC2626';
      ctx.beginPath();
      ctx.arc(curX, curY, 4.5, 0, 2 * Math.PI);
      ctx.fill();

      // Bottom right: Potential parabola U_eff(y')
      const wellCx = rx0 + rw * 0.5;
      const wellBaseY = h - 38;
      const wellW = rw * 0.42;
      const wellH = 124;

      ctx.strokeStyle = '#94A3B8';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(wellCx - wellW - 10, wellBaseY);
      ctx.lineTo(wellCx + wellW + 10, wellBaseY);
      ctx.moveTo(wellCx, wellBaseY - wellH - 12);
      ctx.lineTo(wellCx, wellBaseY + 6);
      ctx.stroke();

      ctx.strokeStyle = '#059669';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      for (let i = 0; i <= 60; i++) {
        const u = (i - 30) / 30;
        const gx = wellCx + u * wellW;
        const gy = wellBaseY - u * u * wellH;
        if (i === 0) ctx.moveTo(gx, gy);
        else ctx.lineTo(gx, gy);
      }
      ctx.stroke();

      const frac = props.springAmpM > 1e-6 ? res.yFromEquilibriumM / props.springAmpM : 0;
      const ptX = wellCx + frac * wellW;
      const ptY = wellBaseY - frac * frac * wellH;
      ctx.fillStyle = '#059669';
      ctx.beginPath();
      ctx.arc(ptX, ptY, 5, 0, 2 * Math.PI);
      ctx.fill();

      if (props.showLabels) {
        drawBadge(ctx, rx0, 16, 'y′(t) & Potential Well ½k_eff y′²', '#F8FAFC', '#CBD5E1', '#334155');
      }
    }

    // ================================================================
    // MODE 3: PENDULUMS (SIMPLE, PHYSICAL, TORSIONAL) & COORDINATES
    // ================================================================
    else if (props.mode === 'shm-pendulums-coords') {
      if (props.pendSubMode === 'coordinates') {
        const coordRes = solveCoordinateShm(
          props.coordMode,
          props.amplitudeM,
          props.coordOmega,
          props.phaseDeg,
          1.2,
          props.timeS,
        );

        // Left: Curved Bowl s = R theta + Complex Phasor Circle overlay
        const cx = leftCx;
        const bowlY = h * 0.48;
        const Rpx = 118 * props.zoom;
        ctx.strokeStyle = '#64748B';
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.arc(cx, bowlY - Rpx * 0.35, Rpx, 0.28 * Math.PI, 0.72 * Math.PI);
        ctx.stroke();

        const maxArcAng = 0.38;
        const frac = props.amplitudeM > 1e-6 ? coordRes.qVal / props.amplitudeM : 0;
        const beadAng = Math.PI / 2 - frac * maxArcAng;
        const pivotY = bowlY - Rpx * 0.35;
        const bx = cx + Rpx * Math.cos(beadAng);
        const by = pivotY + Rpx * Math.sin(beadAng);

        ctx.strokeStyle = '#CBD5E1';
        ctx.setLineDash([4, 3]);
        ctx.beginPath();
        ctx.moveTo(cx, pivotY);
        ctx.lineTo(bx, by);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.fillStyle = '#DC2626';
        ctx.beginPath();
        ctx.arc(bx, by, 7.5, 0, 2 * Math.PI);
        ctx.fill();

        // Bottom phasor view
        const phCy = h * 0.8;
        const phR = 44;
        ctx.strokeStyle = '#93C5FD';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(cx, phCy, phR, 0, 2 * Math.PI);
        ctx.stroke();
        const zx = cx + phR * Math.cos(coordRes.phaseAngleRad);
        const zy = phCy - phR * Math.sin(coordRes.phaseAngleRad);
        drawArrow(ctx, cx, phCy, zx, zy, '#2563EB', 2.4, 7);

        if (props.showLabels) {
          drawBadge(ctx, 18, 16, `Coordinate: ${props.coordMode} • q̈ + ω²q = 0`, '#EFF6FF', '#93C5FD', '#1E40AF');
        }

        // Right: q(t), q̇(t), q̈(t) curves
        const midY = h * 0.52;
        const ampH = 120;
        const tSpan = Math.max(0.5, coordRes.periodS * 2);
        ctx.strokeStyle = '#94A3B8';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(rx0, midY);
        ctx.lineTo(rx1, midY);
        ctx.moveTo(rx0, midY - ampH);
        ctx.lineTo(rx0, midY + ampH);
        ctx.stroke();

        const plotNorm = (fn: (t: number) => number, color: string, lw = 2.2) => {
          ctx.strokeStyle = color;
          ctx.lineWidth = lw;
          ctx.beginPath();
          for (let i = 0; i <= 100; i++) {
            const u = i / 100;
            const t = u * tSpan;
            const gx = rx0 + u * rw;
            const gy = midY - fn(t) * (ampH * 0.8);
            if (i === 0) ctx.moveTo(gx, gy);
            else ctx.lineTo(gx, gy);
          }
          ctx.stroke();
        };

        const phiRad = (props.phaseDeg * Math.PI) / 180;
        plotNorm((t) => Math.cos(props.coordOmega * t + phiRad), '#2563EB', 2.5);
        if (props.showComponents) {
          plotNorm((t) => -Math.sin(props.coordOmega * t + phiRad), '#059669', 1.7);
          plotNorm((t) => -Math.cos(props.coordOmega * t + phiRad), '#DC2626', 1.4);
        }
        if (props.showLabels) {
          drawBadge(ctx, rx0, 16, 'Blue: q(t)   Green: q̇/ω   Red: q̈/ω²', '#F8FAFC', '#CBD5E1', '#334155');
        }
      } else {
        const pKind = props.pendSubMode as PendulumKind;
        const pRes = solvePendulums(pKind, {
          massKg: props.pendMassKg,
          lengthM: props.pendLengthM,
          gMs2: props.pendGMs2,
          pivotDistM: props.pivotDistM,
          icmKgM2: props.icmKgM2,
          kappaNmRad: props.kappaNmRad,
          inertiaDiskKgM2: props.inertiaDiskKgM2,
          amplitudeDeg: props.pendAmpDeg,
          timeS: props.timeS,
        });

        if (pKind === 'simple') {
          const pivX = leftCx;
          const pivY = 58;
          const lenPx = Math.min(240, 95 + props.pendLengthM * 68) * props.zoom;
          const bx = pivX + lenPx * Math.sin(pRes.thetaRad);
          const by = pivY + lenPx * Math.cos(pRes.thetaRad);

          ctx.fillStyle = '#475569';
          ctx.fillRect(pivX - 64, pivY - 8, 128, 8);
          ctx.strokeStyle = '#94A3B8';
          ctx.setLineDash([4, 4]);
          ctx.beginPath();
          ctx.moveTo(pivX, pivY);
          ctx.lineTo(pivX, pivY + lenPx + 24);
          ctx.stroke();
          ctx.setLineDash([]);

          ctx.strokeStyle = '#0F172A';
          ctx.lineWidth = 2.4;
          ctx.beginPath();
          ctx.moveTo(pivX, pivY);
          ctx.lineTo(bx, by);
          ctx.stroke();

          ctx.fillStyle = '#DBEAFE';
          ctx.strokeStyle = '#1D4ED8';
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          ctx.arc(bx, by, 14, 0, 2 * Math.PI);
          ctx.fill();
          ctx.stroke();

          if (props.showComponents) {
            drawArrow(ctx, bx, by, bx, by + 48, '#0F172A', 2, 7);
            const tx = -Math.cos(pRes.thetaRad) * Math.sin(pRes.thetaRad) * 60;
            const ty = Math.sin(pRes.thetaRad) * Math.sin(pRes.thetaRad) * 60;
            drawArrow(ctx, bx, by, bx + tx, by + ty, '#DC2626', 2.2, 7);
          }

          if (props.showLabels) {
            drawBadge(ctx, 18, 16, `Simple: T₀ = ${formatNum(pRes.periodS, 2)} s • T(θ₀) = ${formatNum(pRes.largeAnglePeriodS, 2)} s`, '#EFF6FF', '#93C5FD', '#1E40AF');
          }
        } else if (pKind === 'physical') {
          const pivX = leftCx;
          const pivY = 112;
          const pxPerM = 120 * props.zoom;
          const dPx = Math.min(130, props.pivotDistM * pxPerM);
          const bodyLenPx = Math.max(dPx * 2 + 30, 175);

          ctx.save();
          ctx.translate(pivX, pivY);
          ctx.rotate(-pRes.thetaRad);
          ctx.fillStyle = '#EFF6FF';
          ctx.strokeStyle = '#2563EB';
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          ctx.ellipse(0, dPx, 36, bodyLenPx * 0.5, 0, 0, 2 * Math.PI);
          ctx.fill();
          ctx.stroke();

          // Pivot O
          ctx.fillStyle = '#DC2626';
          ctx.beginPath();
          ctx.arc(0, 0, 5, 0, 2 * Math.PI);
          ctx.fill();
          // CM
          ctx.fillStyle = '#0F172A';
          ctx.beginPath();
          ctx.arc(0, dPx, 5, 0, 2 * Math.PI);
          ctx.fill();
          // L_eq marker
          const leqPx = Math.min(bodyLenPx + 30, pRes.effectiveLengthM * pxPerM);
          ctx.strokeStyle = '#059669';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(0, leqPx, 5, 0, 2 * Math.PI);
          ctx.stroke();
          ctx.restore();

          if (props.showLabels) {
            drawBadge(ctx, 18, 16, `Physical: L_eq = ${formatNum(pRes.effectiveLengthM, 2)} m • k_g = ${formatNum(pRes.radiusOfGyrationM, 2)} m`, '#EFF6FF', '#93C5FD', '#1E40AF');
          }
        } else {
          // Torsional pendulum
          const cx = leftCx;
          const diskCy = h * 0.62;
          const diskR = 96 * props.zoom;
          ctx.fillStyle = '#475569';
          ctx.fillRect(cx - 48, 36, 96, 8);
          ctx.strokeStyle = '#334155';
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.moveTo(cx, 44);
          ctx.lineTo(cx, diskCy - diskR * 0.25);
          ctx.stroke();

          ctx.fillStyle = '#DBEAFE';
          ctx.strokeStyle = '#2563EB';
          ctx.lineWidth = 2.4;
          ctx.beginPath();
          ctx.ellipse(cx, diskCy, diskR, diskR * 0.34, 0, 0, 2 * Math.PI);
          ctx.fill();
          ctx.stroke();

          // Radial spoke rotating by thetaRad
          const spokeX = cx + diskR * 0.88 * Math.cos(pRes.thetaRad);
          const spokeY = diskCy + diskR * 0.34 * 0.88 * Math.sin(pRes.thetaRad);
          ctx.strokeStyle = '#DC2626';
          ctx.lineWidth = 2.6;
          ctx.beginPath();
          ctx.moveTo(cx, diskCy);
          ctx.lineTo(spokeX, spokeY);
          ctx.stroke();

          if (props.showLabels) {
            drawBadge(ctx, 18, 16, `Torsional: ω = ${formatNum(pRes.omegaRadS, 2)} rad/s • T = ${formatNum(pRes.periodS, 2)} s`, '#EFF6FF', '#93C5FD', '#1E40AF');
          }
        }

        // Right panel: Physical T(d) curve in physical mode, or theta(t) & E split
        if (pKind === 'physical') {
          const baseY = h - 46;
          const topY = 58;
          const plotH = baseY - topY;
          ctx.strokeStyle = '#94A3B8';
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.moveTo(rx0, baseY);
          ctx.lineTo(rx1, baseY);
          ctx.moveTo(rx0, topY);
          ctx.lineTo(rx0, baseY);
          ctx.stroke();

          const dMax = Math.max(1.5, pRes.radiusOfGyrationM * 3.2);
          const tMin = pRes.minPhysicalPeriodS;
          const tCap = tMin * 2.4;

          ctx.strokeStyle = '#2563EB';
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          for (let i = 1; i <= 90; i++) {
            const dTest = (i / 90) * dMax;
            const tVal = 2 * Math.PI * Math.sqrt((props.icmKgM2 + props.pendMassKg * dTest * dTest) / (props.pendMassKg * props.pendGMs2 * dTest));
            const clamped = Math.min(tCap, tVal);
            const gx = rx0 + (dTest / dMax) * rw;
            const gy = baseY - ((clamped - tMin * 0.85) / (tCap - tMin * 0.85)) * plotH;
            if (i === 1) ctx.moveTo(gx, gy);
            else ctx.lineTo(gx, gy);
          }
          ctx.stroke();

          // Minimum d = k_g dot
          const minX = rx0 + (pRes.radiusOfGyrationM / dMax) * rw;
          const minY = baseY - ((tMin - tMin * 0.85) / (tCap - tMin * 0.85)) * plotH;
          ctx.fillStyle = '#059669';
          ctx.beginPath();
          ctx.arc(minX, minY, 4.5, 0, 2 * Math.PI);
          ctx.fill();

          // Current pivot dot
          const curX = rx0 + Math.min(1, props.pivotDistM / dMax) * rw;
          const curY = baseY - ((Math.min(tCap, pRes.periodS) - tMin * 0.85) / (tCap - tMin * 0.85)) * plotH;
          ctx.fillStyle = '#DC2626';
          ctx.beginPath();
          ctx.arc(curX, curY, 5.5, 0, 2 * Math.PI);
          ctx.fill();

          if (props.showLabels) {
            drawBadge(ctx, rx0, 16, `Period T(d) • Min at d = k_g (${formatNum(pRes.radiusOfGyrationM, 2)} m)`, '#F8FAFC', '#CBD5E1', '#334155');
          }
        } else {
          const midY = h * 0.52;
          const ampH = 116;
          const tSpan = Math.max(0.5, pRes.periodS * 2);
          ctx.strokeStyle = '#94A3B8';
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.moveTo(rx0, midY);
          ctx.lineTo(rx1, midY);
          ctx.moveTo(rx0, midY - ampH);
          ctx.lineTo(rx0, midY + ampH);
          ctx.stroke();

          ctx.strokeStyle = '#2563EB';
          ctx.lineWidth = 2.4;
          ctx.beginPath();
          for (let i = 0; i <= 100; i++) {
            const u = i / 100;
            const t = u * tSpan;
            const gx = rx0 + u * rw;
            const gy = midY - Math.cos(pRes.omegaRadS * t) * (ampH * 0.82);
            if (i === 0) ctx.moveTo(gx, gy);
            else ctx.lineTo(gx, gy);
          }
          ctx.stroke();

          const tMod = ((props.timeS % tSpan) + tSpan) % tSpan;
          const cxDot = rx0 + (tMod / tSpan) * rw;
          const cyDot = midY - Math.cos(pRes.omegaRadS * tMod) * (ampH * 0.82);
          ctx.fillStyle = '#DC2626';
          ctx.beginPath();
          ctx.arc(cxDot, cyDot, 5, 0, 2 * Math.PI);
          ctx.fill();

          if (props.showLabels) {
            drawBadge(ctx, rx0, 16, 'Angular Oscillation θ(t) / θ₀', '#F8FAFC', '#CBD5E1', '#334155');
          }
        }
      }
    }

    // ================================================================
    // MODE 4: SUPERPOSITION & LISSAJOUS FIGURES
    // ================================================================
    else {
      const supRes = solveShmSuperposition(
        props.supMode,
        props.supA1,
        props.supA2,
        props.supOmega1,
        props.supOmega2,
        props.supDeltaDeg,
        props.timeS,
        12,
        360,
      );

      if (props.supMode === 'collinear') {
        // Left: Phasor Sum diagram
        const cx = leftCx * 0.85;
        const cy = h * 0.56;
        const maxSum = Math.max(0.5, props.supA1 + props.supA2);
        const scalePx = (Math.min(130, splitX * 0.36) / maxSum) * props.zoom;

        ctx.strokeStyle = '#CBD5E1';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(28, cy);
        ctx.lineTo(splitX - 24, cy);
        ctx.moveTo(cx, 48);
        ctx.lineTo(cx, h - 32);
        ctx.stroke();

        const ph1 = props.supOmega1 * props.timeS;
        const ph2 = props.supOmega2 * props.timeS + (props.supDeltaDeg * Math.PI) / 180;
        const v1x = props.supA1 * scalePx * Math.cos(ph1);
        const v1y = -props.supA1 * scalePx * Math.sin(ph1);
        const v2x = props.supA2 * scalePx * Math.cos(ph2);
        const v2y = -props.supA2 * scalePx * Math.sin(ph2);

        drawArrow(ctx, cx, cy, cx + v1x, cy + v1y, '#2563EB', 2.4, 7);
        drawArrow(ctx, cx + v1x, cy + v1y, cx + v1x + v2x, cy + v1y + v2y, '#059669', 2.4, 7);
        drawArrow(ctx, cx, cy, cx + v1x + v2x, cy + v1y + v2y, '#DC2626', 2.8, 8);

        if (props.showLabels) {
          drawBadge(ctx, 18, 16, `Phasors: A₁ (Blue) + A₂ (Green) = A_res (Red)`, '#EFF6FF', '#93C5FD', '#1E40AF');
        }

        // Right: Superposition Waveforms + Beat Envelope
        const midY = h * 0.53;
        const ampH = 148;
        ctx.strokeStyle = '#94A3B8';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(rx0, midY);
        ctx.lineTo(rx1, midY);
        ctx.moveTo(rx0, midY - ampH);
        ctx.lineTo(rx0, midY + ampH);
        ctx.stroke();

        if (props.showComponents) {
          ctx.strokeStyle = '#93C5FD';
          ctx.lineWidth = 1.3;
          ctx.beginPath();
          supRes.samples.forEach((pt, idx) => {
            const gx = rx0 + (pt.t / 12) * rw;
            const gy = midY - (pt.x1 / maxSum) * (ampH * 0.85);
            if (idx === 0) ctx.moveTo(gx, gy);
            else ctx.lineTo(gx, gy);
          });
          ctx.stroke();

          ctx.strokeStyle = '#6EE7B7';
          ctx.lineWidth = 1.3;
          ctx.beginPath();
          supRes.samples.forEach((pt, idx) => {
            const gx = rx0 + (pt.t / 12) * rw;
            const gy = midY - (pt.x2 / maxSum) * (ampH * 0.85);
            if (idx === 0) ctx.moveTo(gx, gy);
            else ctx.lineTo(gx, gy);
          });
          ctx.stroke();
        }

        // Beat envelope
        ctx.save();
        ctx.strokeStyle = '#DC2626';
        ctx.lineWidth = 1.4;
        ctx.setLineDash([4, 3]);
        ctx.beginPath();
        supRes.samples.forEach((pt, idx) => {
          const gx = rx0 + (pt.t / 12) * rw;
          const gy = midY - (pt.envelope / maxSum) * (ampH * 0.85);
          if (idx === 0) ctx.moveTo(gx, gy);
          else ctx.lineTo(gx, gy);
        });
        ctx.stroke();
        ctx.beginPath();
        supRes.samples.forEach((pt, idx) => {
          const gx = rx0 + (pt.t / 12) * rw;
          const gy = midY + (pt.envelope / maxSum) * (ampH * 0.85);
          if (idx === 0) ctx.moveTo(gx, gy);
          else ctx.lineTo(gx, gy);
        });
        ctx.stroke();
        ctx.restore();

        // Resultant sum
        ctx.strokeStyle = '#1D4ED8';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        supRes.samples.forEach((pt, idx) => {
          const gx = rx0 + (pt.t / 12) * rw;
          const gy = midY - (pt.xSum / maxSum) * (ampH * 0.85);
          if (idx === 0) ctx.moveTo(gx, gy);
          else ctx.lineTo(gx, gy);
        });
        ctx.stroke();

        if (props.showLabels) {
          drawBadge(ctx, rx0, 16, `x₁ + x₂ & Beats (f_beat = ${formatNum(supRes.beatFreqHz, 2)} Hz)`, '#F8FAFC', '#CBD5E1', '#334155');
        }
      } else {
        // Perpendicular 2D Lissajous
        const cx = leftCx;
        const cy = h * 0.54;
        const maxA = Math.max(0.2, Math.max(props.supA1, props.supA2));
        const boxHalf = Math.min(145, splitX * 0.38) * props.zoom;

        ctx.strokeStyle = '#E2E8F0';
        ctx.lineWidth = 1.2;
        ctx.strokeRect(cx - boxHalf, cy - boxHalf, boxHalf * 2, boxHalf * 2);
        ctx.beginPath();
        ctx.moveTo(cx - boxHalf - 12, cy);
        ctx.lineTo(cx + boxHalf + 12, cy);
        ctx.moveTo(cx, cy - boxHalf - 12);
        ctx.lineTo(cx, cy + boxHalf + 12);
        ctx.stroke();

        ctx.strokeStyle = '#059669';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        supRes.samples.forEach((pt, idx) => {
          const gx = cx + (pt.x1 / maxA) * boxHalf;
          const gy = cy - (pt.y / maxA) * boxHalf;
          if (idx === 0) ctx.moveTo(gx, gy);
          else ctx.lineTo(gx, gy);
        });
        ctx.stroke();

        const px = cx + (supRes.x1Inst / maxA) * boxHalf;
        const py = cy - (supRes.yInst / maxA) * boxHalf;
        ctx.fillStyle = '#DC2626';
        ctx.beginPath();
        ctx.arc(px, py, 5.5, 0, 2 * Math.PI);
        ctx.fill();

        if (props.showLabels) {
          drawBadge(ctx, 18, 16, `2D Lissajous (${supRes.freqRatioLabel})`, '#ECFDF5', '#6EE7B7', '#065F46');
        }

        // Right: Separate x(t) and y(t) waveforms
        const xRowY = h * 0.31;
        const yRowY = h * 0.72;
        const rowAmp = 54;

        ctx.strokeStyle = '#94A3B8';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(rx0, xRowY);
        ctx.lineTo(rx1, xRowY);
        ctx.moveTo(rx0, yRowY);
        ctx.lineTo(rx1, yRowY);
        ctx.stroke();

        ctx.strokeStyle = '#2563EB';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        supRes.samples.forEach((pt, idx) => {
          const gx = rx0 + (pt.t / 12) * rw;
          const gy = xRowY - (pt.x1 / maxA) * rowAmp;
          if (idx === 0) ctx.moveTo(gx, gy);
          else ctx.lineTo(gx, gy);
        });
        ctx.stroke();

        ctx.strokeStyle = '#059669';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        supRes.samples.forEach((pt, idx) => {
          const gx = rx0 + (pt.t / 12) * rw;
          const gy = yRowY - (pt.y / maxA) * rowAmp;
          if (idx === 0) ctx.moveTo(gx, gy);
          else ctx.lineTo(gx, gy);
        });
        ctx.stroke();

        if (props.showLabels) {
          drawBadge(ctx, rx0, 16, 'Top: x(t) (blue) • Bottom: y(t) (green)', '#F8FAFC', '#CBD5E1', '#334155');
        }
      }
    }
  }, [props]);

  return (
    <canvas
      ref={canvasRef}
      aria-label={props.ariaLabel}
      className="w-full h-[460px] block rounded-lg bg-white"
    />
  );
}
