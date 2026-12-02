import { useEffect, useRef } from 'react';
import {
  solveBinetOrbit,
  solveCentralConservation,
  solveCentralScattering,
  solveCircularOrbitAndStability,
  solveEffectivePotentialCurve,
} from '../../services/physics/centralForceMath';
import { formatNum } from '../../services/physics/vectorMath';

export type CentralForceCanvasMode =
  | 'cf-areal-effective'
  | 'cf-circular-stability'
  | 'cf-binet-laws'
  | 'cf-bertrand-scattering';

interface CentralForceCanvasProps {
  mode: CentralForceCanvasMode;
  // Mode 1: Areal Velocity & Effective Potential
  arealSubMode: 'areal-conservation' | 'effective-potential';
  massKg: number;
  radiusM: number;
  speedMS: number;
  phiDeg: number;
  angMomL: number;
  strengthK: number;
  effEnergyJ: number;
  sweepPhaseDeg: number;
  // Mode 2: Circular Orbits & Stability
  powerN: number;
  perturbAmp: number;
  // Mode 3: Binet's Equation & Force Laws
  binetForce: 'inverse-square' | 'inverse-cube' | 'harmonic';
  binetEnergyJ: number;
  // Mode 4: Bertrand's Theorem & Scattering
  bsSubMode: 'bertrand-theorem' | 'central-scattering';
  bertrandN: number;
  scatEnergyJ: number;
  impactParamB: number;
  scatRepulsive: boolean;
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
  width = 2.4,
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
  const bw = tw + 16;
  const bh = 22;
  ctx.fillStyle = bg;
  ctx.strokeStyle = border;
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.roundRect(x, y, bw, bh, 6);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = fg;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, x + 8, y + bh / 2);
  ctx.restore();
}

function integratePerturbedOrbit(
  n: number,
  r0: number,
  amp: number,
  turns = 3.2,
  steps = 420,
): { x: number; y: number; r: number }[] {
  const pts: { x: number; y: number; r: number }[] = [];
  if (n <= -3.05) {
    // Exponential collapse / escape spiral visualization for unstable n < -3
    const gamma = Math.sqrt(Math.max(0.08, -(n + 3)));
    for (let i = 0; i <= 260; i++) {
      const th = (i / 260) * 3.2 * Math.PI;
      const r = Math.max(0.08, r0 * Math.exp(-amp * 1.4 * Math.sinh(gamma * th * 0.45)));
      pts.push({ x: r * Math.cos(th), y: r * Math.sin(th), r });
      if (r <= 0.09) break;
    }
    return pts;
  }
  if (Math.abs(n + 3) <= 0.05) {
    for (let i = 0; i <= 240; i++) {
      const th = (i / 240) * 3.2 * Math.PI;
      const r = Math.max(0.15, r0 * (1 - amp * 0.35 * (th / (3.2 * Math.PI))));
      pts.push({ x: r * Math.cos(th), y: r * Math.sin(th), r });
    }
    return pts;
  }

  // Numerical symplectic polar trajectory for f(r) = -k r^n around circular equilibrium r0 = 1 (normalized m=1, k=1, L=1)
  const dt = 0.018;
  let r = 1 - Math.min(0.42, Math.max(0.02, amp));
  let vr = 0;
  let th = 0;
  const maxTheta = turns * 2 * Math.PI;
  const maxSteps = steps * 4;
  for (let i = 0; i <= maxSteps; i++) {
    pts.push({ x: r * r0 * Math.cos(th), y: r * r0 * Math.sin(th), r: r * r0 });
    const fEff = -Math.pow(Math.max(0.12, r), n) + 1 / Math.pow(Math.max(0.12, r), 3);
    vr += fEff * dt;
    r += vr * dt;
    if (r < 0.08 || r > 4.2) break;
    th += (1 / (r * r)) * dt;
    if (th >= maxTheta) break;
  }
  return pts;
}

export function CentralForceCanvas({
  mode,
  arealSubMode,
  massKg,
  radiusM,
  speedMS,
  phiDeg,
  angMomL,
  strengthK,
  effEnergyJ,
  sweepPhaseDeg,
  powerN,
  perturbAmp,
  binetForce,
  binetEnergyJ,
  bsSubMode,
  bertrandN,
  scatEnergyJ,
  impactParamB,
  scatRepulsive,
  showGrid,
  showAxisLabels,
  showLabels,
  showComponents,
  zoom,
  ariaLabel,
}: CentralForceCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    const w = Math.max(640, rect.width || 880);
    const h = Math.max(380, rect.height || 470);
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Background & grid
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, w, h);
    if (showGrid) {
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

    // Center divider between Geometry (left) and Analytical Graph (right)
    const splitX = w * 0.51;
    ctx.strokeStyle = '#E2E8F0';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(splitX, 16);
    ctx.lineTo(splitX, h - 16);
    ctx.stroke();

    const leftCx = splitX * 0.49;
    const leftCy = h * 0.53;

    // ---------------------------------------------------------
    // MODE 1: Areal Velocity & Effective Potential
    // ---------------------------------------------------------
    if (mode === 'cf-areal-effective') {
      if (arealSubMode === 'areal-conservation') {
        const cons = solveCentralConservation(massKg, radiusM, speedMS, phiDeg);
        // Draw representative eccentric Kepler ellipse with focus at leftCx - ae
        const e = 0.45;
        const aPx = Math.min(splitX * 0.39, h * 0.35) * zoom;
        const bPx = aPx * Math.sqrt(1 - e * e);
        const focusX = leftCx - e * aPx * 0.65;
        const ellCx = focusX + e * aPx;
        const ellCy = leftCy;

        // Orbit ellipse
        ctx.strokeStyle = '#94A3B8';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.ellipse(ellCx, ellCy, aPx, bPx, 0, 0, Math.PI * 2);
        ctx.stroke();

        // Equal-area sector near periapsis (left side) vs apoapsis (right side)
        const drawSector = (
          thStart: number,
          thSpan: number,
          fill: string,
          stroke: string,
          label: string,
          labelFrac = 0.66,
        ) => {
          ctx.save();
          ctx.fillStyle = fill;
          ctx.strokeStyle = stroke;
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.moveTo(focusX, ellCy);
          for (let i = 0; i <= 24; i++) {
            const th = thStart + (thSpan * i) / 24;
            const r = (aPx * (1 - e * e)) / (1 + e * Math.cos(th));
            ctx.lineTo(focusX + r * Math.cos(th), ellCy - r * Math.sin(th));
          }
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
          if (showLabels) {
            const midTh = thStart + thSpan / 2;
            const midR = ((aPx * (1 - e * e)) / (1 + e * Math.cos(midTh))) * labelFrac;
            ctx.font = '700 10px "IBM Plex Mono", monospace';
            ctx.fillStyle = stroke;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(label, focusX + midR * Math.cos(midTh), ellCy - midR * Math.sin(midTh));
          }
          ctx.restore();
        };

        drawSector(Math.PI - 0.56, 1.12, 'rgba(245, 158, 11, 0.22)', '#D97706', 'ΔA₁', 0.58);
        drawSector(-0.18, 0.36, 'rgba(16, 185, 129, 0.22)', '#059669', 'ΔA₂ = ΔA₁', 0.72);

        // Active particle at sweepPhaseDeg
        const thP = (sweepPhaseDeg * Math.PI) / 180;
        const rOrb = (aPx * (1 - e * e)) / (1 + e * Math.cos(thP));
        const px = focusX + rOrb * Math.cos(thP);
        const py = ellCy - rOrb * Math.sin(thP);

        // Position vector r
        drawArrow(ctx, focusX, ellCy, px, py, '#0F172A', 2.2, 7);
        // Central force inward along -r
        drawArrow(ctx, px, py, px - 38 * Math.cos(thP), py + 38 * Math.sin(thP), '#DC2626', 2.2, 7);

        // Instantaneous velocity vector set at phiDeg from radial outward direction
        const vScale = Math.min(72, Math.max(28, speedMS * 10));
        const vAng = thP + ((90 - phiDeg) * Math.PI) / 180 + Math.PI / 2 - Math.PI / 2;
        const vxDir = Math.cos(thP + (phiDeg * Math.PI) / 180);
        const vyDir = -Math.sin(thP + (phiDeg * Math.PI) / 180);
        const vxTip = px + vScale * vxDir;
        const vyTip = py + vScale * vyDir;
        drawArrow(ctx, px, py, vxTip, vyTip, '#2563EB', 2.6, 8);
        void vAng;

        if (showComponents) {
          const vRadLen = vScale * Math.cos((phiDeg * Math.PI) / 180);
          const vRadX = px + vRadLen * Math.cos(thP);
          const vRadY = py - vRadLen * Math.sin(thP);
          drawArrow(ctx, px, py, vRadX, vRadY, '#94A3B8', 1.8, 6, true);
          drawArrow(ctx, vRadX, vRadY, vxTip, vyTip, '#059669', 1.9, 6, true);
        }

        // Force Center O & Particle
        ctx.fillStyle = '#0F172A';
        ctx.beginPath();
        ctx.arc(focusX, ellCy, 6.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#1D4ED8';
        ctx.beginPath();
        ctx.arc(px, py, 6.5, 0, Math.PI * 2);
        ctx.fill();

        if (showLabels) {
          ctx.font = '700 11px "Inter", sans-serif';
          ctx.fillStyle = '#0F172A';
          ctx.textAlign = 'center';
          ctx.fillText('O', focusX, ellCy + 18);
          ctx.fillStyle = '#2563EB';
          const vLabelX = Math.min(splitX - 18, Math.max(24, vxTip + (vxDir >= 0 ? 8 : -8)));
          ctx.textAlign = vxDir >= 0 ? 'left' : 'right';
          ctx.fillText(`v (${formatNum(speedMS, 1)} m/s)`, vLabelX, vyTip - 4);
          ctx.fillStyle = '#DC2626';
          ctx.textAlign = 'center';
          // Offset F label perpendicularly from the radial force shaft so it stays clear of the green wedge & O
          const nx = -Math.sin(thP);
          const ny = -Math.cos(thP);
          ctx.fillText('F = f(r)r̂', px - 26 * Math.cos(thP) + nx * 18, py + 26 * Math.sin(thP) + ny * 18);
        }

        drawBadge(
          ctx,
          16,
          14,
          `L = ${formatNum(cons.angularMomentumL, 2)} kg·m²/s   •   dA/dt = ${formatNum(cons.arealVelocityM2S, 2)} m²/s`,
          '#EFF6FF',
          '#BFDBFE',
          '#1D4ED8',
        );

        // Right panel: Angular Momentum Decomposition & Planar Invariance
        const gx0 = splitX + 46;
        const gx1 = w - 28;
        const gy0 = 70;
        const gy1 = h - 56;
        const gw = gx1 - gx0;
        const gh = gy1 - gy0;

        ctx.font = '700 12px "Inter", sans-serif';
        ctx.fillStyle = '#0F172A';
        ctx.textAlign = 'left';
        ctx.fillText('Areal Rate & Transverse Speed v_⊥(r)', gx0, 32);

        // Axes: v_perp = L/(mr) vs r
        ctx.strokeStyle = '#64748B';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(gx0, gy0);
        ctx.lineTo(gx0, gy1);
        ctx.lineTo(gx1, gy1);
        ctx.stroke();

        const rMinPlot = 0.6;
        const rMaxPlot = 5.0;
        const vMaxPlot = Math.max(8, (cons.angularMomentumL / (massKg * rMinPlot)) * 1.05);
        const toGX = (rVal: number) => gx0 + ((rVal - rMinPlot) / (rMaxPlot - rMinPlot)) * gw;
        const toGY = (vVal: number) => gy1 - Math.min(1, Math.max(0, vVal / vMaxPlot)) * gh;

        // Plot v_perp(r) = L / (m r)
        ctx.strokeStyle = '#059669';
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        for (let i = 0; i <= 80; i++) {
          const rv = rMinPlot + ((rMaxPlot - rMinPlot) * i) / 80;
          const vv = cons.angularMomentumL / (massKg * rv);
          const xPt = toGX(rv);
          const yPt = toGY(vv);
          if (i === 0) ctx.moveTo(xPt, yPt);
          else ctx.lineTo(xPt, yPt);
        }
        ctx.stroke();

        // Highlight current (r, v_perp)
        const curRX = toGX(Math.min(rMaxPlot, Math.max(rMinPlot, radiusM)));
        const curVY = toGY(Math.abs(cons.transverseSpeedMS));
        ctx.strokeStyle = '#94A3B8';
        ctx.setLineDash([4, 3]);
        ctx.beginPath();
        ctx.moveTo(curRX, gy1);
        ctx.lineTo(curRX, curVY);
        ctx.lineTo(gx0, curVY);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = '#059669';
        ctx.beginPath();
        ctx.arc(curRX, curVY, 5.5, 0, Math.PI * 2);
        ctx.fill();

        if (showAxisLabels) {
          ctx.font = '600 10px "IBM Plex Mono", monospace';
          ctx.fillStyle = '#475569';
          ctx.textAlign = 'center';
          ctx.fillText('Radius r (m)', (gx0 + gx1) / 2, h - 18);
          ctx.save();
          ctx.translate(splitX + 18, (gy0 + gy1) / 2);
          ctx.rotate(-Math.PI / 2);
          ctx.fillText('v_⊥ = L / (mr)', 0, 0);
          ctx.restore();
        }

        drawBadge(
          ctx,
          gx0 + 14,
          gy0 + 8,
          `v_⊥ = ${formatNum(cons.transverseSpeedMS, 2)} m/s   •   θ̇ = ${formatNum(cons.angularRateRadS, 2)} rad/s`,
          '#ECFDF5',
          '#A7F3D0',
          '#065F46',
        );
        return;
      }

      // Effective Potential Sub-Mode
      const curve = solveEffectivePotentialCurve(massKg, angMomL, 'inverse-square', strengthK, -2, 0.35, 5.0, 120);
      const r0 = (angMomL * angMomL) / (massKg * strengthK);
      const uMin = -(massKg * strengthK * strengthK) / (2 * angMomL * angMomL);
      // Turning points for E < 0: U_eff = E => -k/r + L^2/(2mr^2) = E
      let rMinTurn = r0;
      let rMaxTurn: number | null = r0;
      if (effEnergyJ < 0 && effEnergyJ > uMin) {
        const disc = Math.sqrt(Math.max(0, 1 + (2 * effEnergyJ * angMomL * angMomL) / (massKg * strengthK * strengthK)));
        const p = (angMomL * angMomL) / (massKg * strengthK);
        rMinTurn = p / (1 + disc);
        rMaxTurn = p / Math.max(0.05, 1 - disc);
      } else if (effEnergyJ >= 0) {
        const disc = Math.sqrt(1 + (2 * effEnergyJ * angMomL * angMomL) / (massKg * strengthK * strengthK));
        const p = (angMomL * angMomL) / (massKg * strengthK);
        rMinTurn = p / (1 + disc);
        rMaxTurn = null;
      }

      // Left panel: Radial turning bounds & live oscillating radius inside allowed annulus
      const rScale = Math.min(splitX * 0.42, h * 0.38) * 0.22 * zoom;
      const rMinPx = Math.min(splitX * 0.44, Math.max(18, rMinTurn * rScale));
      const rMaxPx = rMaxTurn ? Math.min(splitX * 0.46, Math.max(rMinPx + 8, rMaxTurn * rScale)) : splitX * 0.45;

      // Allowed annulus
      ctx.fillStyle = 'rgba(37, 99, 235, 0.08)';
      ctx.beginPath();
      ctx.arc(leftCx, leftCy, rMaxPx, 0, Math.PI * 2);
      ctx.arc(leftCx, leftCy, rMinPx, 0, Math.PI * 2, true);
      ctx.fill();

      ctx.strokeStyle = '#DC2626';
      ctx.setLineDash([5, 4]);
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(leftCx, leftCy, rMinPx, 0, Math.PI * 2);
      ctx.stroke();
      if (rMaxTurn) {
        ctx.strokeStyle = '#2563EB';
        ctx.beginPath();
        ctx.arc(leftCx, leftCy, rMaxPx, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.setLineDash([]);

      // Orbit trace matching (E, L)
      const orbRes = solveBinetOrbit('inverse-square', massKg, angMomL, strengthK, Math.max(uMin + 0.02, effEnergyJ));
      if (orbRes.points.length > 2) {
        ctx.strokeStyle = '#1D4ED8';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        orbRes.points.forEach((pt, idx) => {
          const sx = leftCx + pt.x * rScale;
          const sy = leftCy - pt.y * rScale;
          if (sx < 12 || sx > splitX - 10 || sy < 36 || sy > h - 16) return;
          if (idx === 0) ctx.moveTo(sx, sy);
          else ctx.lineTo(sx, sy);
        });
        ctx.stroke();
      }

      ctx.fillStyle = '#0F172A';
      ctx.beginPath();
      ctx.arc(leftCx, leftCy, 6.5, 0, Math.PI * 2);
      ctx.fill();

      drawBadge(
        ctx,
        16,
        14,
        rMaxTurn
          ? `Allowed Range: r_min = ${formatNum(rMinTurn, 2)} m  to  r_max = ${formatNum(rMaxTurn, 2)} m`
          : `Unbound Trajectory: r_min = ${formatNum(rMinTurn, 2)} m`,
        '#EFF6FF',
        '#BFDBFE',
        '#1D4ED8',
      );

      // Right panel: U(r), L^2/(2mr^2), U_eff(r), and E line
      const gx0 = splitX + 46;
      const gx1 = w - 24;
      const gy0 = 62;
      const gy1 = h - 48;
      const gw = gx1 - gx0;
      const gh = gy1 - gy0;
      const yMin = Math.min(-6, uMin * 1.45);
      const yMax = Math.max(6, Math.abs(uMin) * 1.3);
      const mapX = (rVal: number) => gx0 + ((rVal - 0.35) / (5.0 - 0.35)) * gw;
      const mapY = (uVal: number) => {
        const clamped = Math.min(yMax, Math.max(yMin, uVal));
        return gy1 - ((clamped - yMin) / (yMax - yMin)) * gh;
      };
      const zeroY = mapY(0);

      ctx.font = '700 12px "Inter", sans-serif';
      ctx.fillStyle = '#0F172A';
      ctx.textAlign = 'left';
      ctx.fillText('Effective Potential Well U_eff(r) = U(r) + L²/(2mr²)', gx0, 32);

      // Zero energy axis & y axis
      ctx.strokeStyle = '#64748B';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(gx0, gy0);
      ctx.lineTo(gx0, gy1);
      ctx.moveTo(gx0, zeroY);
      ctx.lineTo(gx1, zeroY);
      ctx.stroke();

      // Plot centrifugal +L^2/(2mr^2)
      if (showComponents) {
        ctx.strokeStyle = '#D97706';
        ctx.lineWidth = 1.6;
        ctx.setLineDash([5, 3]);
        ctx.beginPath();
        curve.forEach((pt, idx) => {
          const sx = mapX(pt.r);
          const sy = mapY(pt.uCentrifugal);
          if (idx === 0) ctx.moveTo(sx, sy);
          else ctx.lineTo(sx, sy);
        });
        ctx.stroke();

        ctx.strokeStyle = '#94A3B8';
        ctx.beginPath();
        curve.forEach((pt, idx) => {
          const sx = mapX(pt.r);
          const sy = mapY(pt.uPotential);
          if (idx === 0) ctx.moveTo(sx, sy);
          else ctx.lineTo(sx, sy);
        });
        ctx.stroke();
        ctx.setLineDash([]);
      }

      // Plot U_eff(r)
      ctx.strokeStyle = '#2563EB';
      ctx.lineWidth = 2.8;
      ctx.beginPath();
      curve.forEach((pt, idx) => {
        const sx = mapX(pt.r);
        const sy = mapY(pt.uEff);
        if (idx === 0) ctx.moveTo(sx, sy);
        else ctx.lineTo(sx, sy);
      });
      ctx.stroke();

      // Horizontal E line
      const eY = mapY(effEnergyJ);
      ctx.strokeStyle = '#DC2626';
      ctx.lineWidth = 2;
      ctx.setLineDash([6, 4]);
      ctx.beginPath();
      ctx.moveTo(gx0, eY);
      ctx.lineTo(gx1, eY);
      ctx.stroke();
      ctx.setLineDash([]);

      if (rMinTurn >= 0.35 && rMinTurn <= 5.0) {
        ctx.fillStyle = '#DC2626';
        ctx.beginPath();
        ctx.arc(mapX(rMinTurn), eY, 4.5, 0, Math.PI * 2);
        ctx.fill();
      }
      if (rMaxTurn && rMaxTurn <= 5.0) {
        ctx.fillStyle = '#2563EB';
        ctx.beginPath();
        ctx.arc(mapX(rMaxTurn), eY, 4.5, 0, Math.PI * 2);
        ctx.fill();
      }

      if (showAxisLabels) {
        ctx.font = '600 10px "IBM Plex Mono", monospace';
        ctx.fillStyle = '#475569';
        ctx.textAlign = 'center';
        ctx.fillText('Radius r (m)', (gx0 + gx1) / 2, h - 18);
        ctx.save();
        ctx.translate(splitX + 18, (gy0 + gy1) / 2);
        ctx.rotate(-Math.PI / 2);
        ctx.fillText('Energy / U_eff (J)', 0, 0);
        ctx.restore();
      }

      drawBadge(
        ctx,
        gx0 + 12,
        gy0 + 4,
        `E = ${formatNum(effEnergyJ, 2)} J   •   U_eff(r₀) = ${formatNum(uMin, 2)} J`,
        effEnergyJ < 0 ? '#ECFDF5' : '#FEF2F2',
        effEnergyJ < 0 ? '#A7F3D0' : '#FECACA',
        effEnergyJ < 0 ? '#065F46' : '#B91C1C',
      );
      return;
    }

    // ---------------------------------------------------------
    // MODE 2: Circular Orbits & Stability
    // ---------------------------------------------------------
    if (mode === 'cf-circular-stability') {
      const res = solveCircularOrbitAndStability(massKg, angMomL, strengthK, powerN);
      const r0Plot = Math.min(2.6, Math.max(0.7, res.circularRadiusM));
      const rScale = Math.min(splitX * 0.22, h * 0.2) * zoom;
      const orbPts = integratePerturbedOrbit(powerN, r0Plot, perturbAmp, 3.0);

      // Reference circular radius circle
      ctx.strokeStyle = '#94A3B8';
      ctx.lineWidth = 1.6;
      ctx.setLineDash([5, 4]);
      ctx.beginPath();
      ctx.arc(leftCx, leftCy, r0Plot * rScale, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);

      // Perturbed trajectory
      ctx.strokeStyle = res.isStable ? '#059669' : '#DC2626';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      orbPts.forEach((pt, idx) => {
        const sx = leftCx + pt.x * rScale;
        const sy = leftCy - pt.y * rScale;
        if (idx === 0) ctx.moveTo(sx, sy);
        else ctx.lineTo(sx, sy);
      });
      ctx.stroke();

      ctx.fillStyle = '#0F172A';
      ctx.beginPath();
      ctx.arc(leftCx, leftCy, 6.5, 0, Math.PI * 2);
      ctx.fill();

      const badgeColor =
        res.classification === 'Stable Closed Orbit'
          ? { bg: '#EFF6FF', border: '#BFDBFE', fg: '#1D4ED8' }
          : res.isStable
            ? { bg: '#ECFDF5', border: '#A7F3D0', fg: '#065F46' }
            : { bg: '#FEF2F2', border: '#FECACA', fg: '#B91C1C' };
      drawBadge(ctx, 16, 14, `${res.classification} (n = ${formatNum(powerN, 2)})`, badgeColor.bg, badgeColor.border, badgeColor.fg);

      // Right panel: U_eff(r) around r0 showing U_eff''(r0) sign
      const gx0 = splitX + 48;
      const gx1 = w - 24;
      const gy0 = 64;
      const gy1 = h - 48;
      const gw = gx1 - gx0;
      const gh = gy1 - gy0;

      ctx.font = '700 12px "Inter", sans-serif';
      ctx.fillStyle = '#0F172A';
      ctx.textAlign = 'left';
      ctx.fillText('Circular Stability Curvature Test: n + 3 > 0', gx0, 32);

      const rLow = Math.max(0.25, res.circularRadiusM * 0.4);
      const rHigh = Math.max(2.6, res.circularRadiusM * 2.2);
      const curve = solveEffectivePotentialCurve(massKg, angMomL, 'power-law', strengthK, powerN, rLow, rHigh, 100);
      const vals = curve.map((c) => c.uEff).filter((v) => Number.isFinite(v));
      const minV = Math.min(...vals, res.uEffAtR0 - 2);
      const maxV = Math.min(minV + 24, Math.max(...vals, res.uEffAtR0 + 6));
      const mapX = (rVal: number) => gx0 + ((rVal - rLow) / (rHigh - rLow)) * gw;
      const mapY = (uVal: number) => {
        const cl = Math.min(maxV, Math.max(minV, uVal));
        return gy1 - ((cl - minV) / Math.max(0.5, maxV - minV)) * gh;
      };

      ctx.strokeStyle = '#64748B';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(gx0, gy0);
      ctx.lineTo(gx0, gy1);
      ctx.lineTo(gx1, gy1);
      ctx.stroke();

      ctx.strokeStyle = res.isStable ? '#2563EB' : '#DC2626';
      ctx.lineWidth = 2.8;
      ctx.beginPath();
      curve.forEach((pt, idx) => {
        const sx = mapX(pt.r);
        const sy = mapY(pt.uEff);
        if (idx === 0) ctx.moveTo(sx, sy);
        else ctx.lineTo(sx, sy);
      });
      ctx.stroke();

      if (res.circularRadiusM >= rLow && res.circularRadiusM <= rHigh) {
        const x0 = mapX(res.circularRadiusM);
        const y0 = mapY(res.uEffAtR0);
        ctx.fillStyle = res.isStable ? '#059669' : '#DC2626';
        ctx.beginPath();
        ctx.arc(x0, y0, 5.5, 0, Math.PI * 2);
        ctx.fill();
        if (showLabels) {
          ctx.font = '700 10px "IBM Plex Mono", monospace';
          ctx.textAlign = 'center';
          ctx.fillText(`r₀ = ${formatNum(res.circularRadiusM, 2)} m`, x0, Math.max(gy0 + 18, y0 - 14));
        }
      }

      if (showAxisLabels) {
        ctx.font = '600 10px "IBM Plex Mono", monospace';
        ctx.fillStyle = '#475569';
        ctx.textAlign = 'center';
        ctx.fillText('Radius r (m)', (gx0 + gx1) / 2, h - 18);
        ctx.save();
        ctx.translate(splitX + 18, (gy0 + gy1) / 2);
        ctx.rotate(-Math.PI / 2);
        ctx.fillText('U_eff(r) (J)', 0, 0);
        ctx.restore();
      }

      drawBadge(
        ctx,
        gx0 + 14,
        gy0 + 4,
        res.isStable
          ? `ω_r / ω_θ = ${formatNum(res.radialToOrbitalFreqRatio, 2)}   •   Δθ_aps = ${formatNum(res.apsidalAngleDeg, 1)}°`
          : `Unstable Ridge (n + 3 = ${formatNum(res.stabilityIndexNPlus3, 2)} ≤ 0)`,
        badgeColor.bg,
        badgeColor.border,
        badgeColor.fg,
      );
      return;
    }

    // ---------------------------------------------------------
    // MODE 3: Binet's Equation & Classic Force Laws
    // ---------------------------------------------------------
    if (mode === 'cf-binet-laws') {
      const binet = solveBinetOrbit(binetForce, massKg, angMomL, strengthK, binetEnergyJ);
      const maxExtent = binet.apoapsisM ? Math.min(6.5, binet.apoapsisM) : 4.2;
      const rScale = (Math.min(splitX * 0.4, h * 0.36) / Math.max(1.8, maxExtent)) * zoom;

      // Trajectory in spatial xy plane
      ctx.strokeStyle = binetForce === 'inverse-square' ? '#2563EB' : binetForce === 'harmonic' ? '#059669' : '#D97706';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      binet.points.forEach((pt, idx) => {
        const sx = leftCx + pt.x * rScale;
        const sy = leftCy - pt.y * rScale;
        if (idx === 0) ctx.moveTo(sx, sy);
        else ctx.lineTo(sx, sy);
      });
      ctx.stroke();

      ctx.fillStyle = '#0F172A';
      ctx.beginPath();
      ctx.arc(leftCx, leftCy, 6.5, 0, Math.PI * 2);
      ctx.fill();
      if (showLabels) {
        ctx.font = '700 10px "Inter", sans-serif';
        ctx.fillStyle = '#0F172A';
        ctx.textAlign = 'center';
        ctx.fillText(binetForce === 'harmonic' ? 'O (Center)' : 'O (Focus)', leftCx, leftCy + 18);
      }

      drawBadge(ctx, 16, 14, binet.classification, '#EFF6FF', '#BFDBFE', '#1D4ED8');

      // Right panel: Binet reciprocal curve u(theta) = 1/r(theta) vs theta
      const gx0 = splitX + 48;
      const gx1 = w - 24;
      const gy0 = 64;
      const gy1 = h - 48;
      const gw = gx1 - gx0;
      const gh = gy1 - gy0;

      ctx.font = '700 12px "Inter", sans-serif';
      ctx.fillStyle = '#0F172A';
      ctx.textAlign = 'left';
      ctx.fillText("Binet Waveform u(θ) = 1/r(θ) vs. Polar Angle θ", gx0, 32);

      ctx.strokeStyle = '#64748B';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(gx0, gy0);
      ctx.lineTo(gx0, gy1);
      ctx.lineTo(gx1, gy1);
      ctx.stroke();

      if (binet.points.length > 2) {
        const thMin = Math.min(...binet.points.map((p) => p.theta));
        const thMax = Math.max(thMin + 0.5, ...binet.points.map((p) => p.theta));
        const uVals = binet.points.map((p) => 1 / Math.max(0.08, p.r));
        const uMax = Math.min(8, Math.max(1.5, Math.max(...uVals) * 1.15));

        ctx.strokeStyle = '#DC2626';
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        binet.points.forEach((pt, idx) => {
          const sx = gx0 + ((pt.theta - thMin) / (thMax - thMin)) * gw;
          const u = Math.min(uMax, 1 / Math.max(0.08, pt.r));
          const sy = gy1 - (u / uMax) * gh;
          if (idx === 0) ctx.moveTo(sx, sy);
          else ctx.lineTo(sx, sy);
        });
        ctx.stroke();
      }

      if (showAxisLabels) {
        ctx.font = '600 10px "IBM Plex Mono", monospace';
        ctx.fillStyle = '#475569';
        ctx.textAlign = 'center';
        ctx.fillText('Polar Angle θ (rad)', (gx0 + gx1) / 2, h - 18);
        ctx.save();
        ctx.translate(splitX + 18, (gy0 + gy1) / 2);
        ctx.rotate(-Math.PI / 2);
        ctx.fillText('u(θ) = 1 / r (m⁻¹)', 0, 0);
        ctx.restore();
      }

      drawBadge(
        ctx,
        gx0 + 14,
        gy0 + 4,
        `r_min = ${formatNum(binet.periapsisM, 2)} m   •   ${
          binet.apoapsisM ? `r_max = ${formatNum(binet.apoapsisM, 2)} m` : `β² = ${formatNum(binet.betaSquared, 2)}`
        }`,
        '#FEF2F2',
        '#FECACA',
        '#B91C1C',
      );
      return;
    }

    // ---------------------------------------------------------
    // MODE 4: Bertrand's Theorem & Central Scattering
    // ---------------------------------------------------------
    if (bsSubMode === 'bertrand-theorem') {
      const orbPts = integratePerturbedOrbit(bertrandN, 1.45, 0.3, 4.2, 540);
      const rScale = Math.min(splitX * 0.22, h * 0.2) * zoom;
      const isClosedExact = Math.abs(bertrandN - -2) < 0.04 || Math.abs(bertrandN - 1) < 0.04;
      const isStable = bertrandN > -3;

      ctx.strokeStyle = isClosedExact ? '#2563EB' : isStable ? '#D97706' : '#DC2626';
      ctx.lineWidth = 2.1;
      ctx.beginPath();
      orbPts.forEach((pt, idx) => {
        const sx = leftCx + pt.x * rScale;
        const sy = leftCy - pt.y * rScale;
        if (idx === 0) ctx.moveTo(sx, sy);
        else ctx.lineTo(sx, sy);
      });
      ctx.stroke();

      ctx.fillStyle = '#0F172A';
      ctx.beginPath();
      ctx.arc(leftCx, leftCy, 6.5, 0, Math.PI * 2);
      ctx.fill();

      drawBadge(
        ctx,
        16,
        14,
        isClosedExact
          ? `Bertrand Closed Orbit (n = ${bertrandN > 0 ? '+1' : '−2'})`
          : isStable
            ? `Open Precessing Rosette (n = ${formatNum(bertrandN, 2)})`
            : `Unstable Collapse (n = ${formatNum(bertrandN, 2)} ≤ −3)`,
        isClosedExact ? '#EFF6FF' : isStable ? '#FFFBEB' : '#FEF2F2',
        isClosedExact ? '#BFDBFE' : isStable ? '#FDE68A' : '#FECACA',
        isClosedExact ? '#1D4ED8' : isStable ? '#B45309' : '#B91C1C',
      );

      // Right panel: Frequency ratio sqrt(n + 3) across n in [-3, 1.5]
      const gx0 = splitX + 48;
      const gx1 = w - 24;
      const gy0 = 64;
      const gy1 = h - 48;
      const gw = gx1 - gx0;
      const gh = gy1 - gy0;

      ctx.font = '700 12px "Inter", sans-serif';
      ctx.fillStyle = '#0F172A';
      ctx.textAlign = 'left';
      ctx.fillText('Frequency Ratio ω_r / ω_θ = √(n + 3) vs. Exponent n', gx0, 32);

      const nMin = -3.0;
      const nMax = 1.5;
      const mapNX = (nv: number) => gx0 + ((nv - nMin) / (nMax - nMin)) * gw;
      const mapRY = (rat: number) => gy1 - Math.min(1, rat / 2.2) * gh;

      ctx.strokeStyle = '#64748B';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(gx0, gy0);
      ctx.lineTo(gx0, gy1);
      ctx.lineTo(gx1, gy1);
      ctx.stroke();

      ctx.strokeStyle = '#2563EB';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      for (let i = 0; i <= 90; i++) {
        const nv = nMin + ((nMax - nMin) * i) / 90;
        const rat = Math.sqrt(Math.max(0, nv + 3));
        const sx = mapNX(nv);
        const sy = mapRY(rat);
        if (i === 0) ctx.moveTo(sx, sy);
        else ctx.lineTo(sx, sy);
      }
      ctx.stroke();

      // Highlight Bertrand points n = -2 (ratio 1) and n = +1 (ratio 2)
      [
        { n: -2, ratio: 1, lbl: 'n = −2 (1:1)' },
        { n: 1, ratio: 2, lbl: 'n = +1 (2:1)' },
      ].forEach((star) => {
        const sx = mapNX(star.n);
        const sy = mapRY(star.ratio);
        ctx.fillStyle = '#059669';
        ctx.beginPath();
        ctx.arc(sx, sy, 5.5, 0, Math.PI * 2);
        ctx.fill();
        if (showLabels) {
          ctx.font = '700 10px "IBM Plex Mono", monospace';
          ctx.textAlign = 'center';
          ctx.fillText(star.lbl, sx - 6, sy - 10);
        }
      });

      if (bertrandN >= nMin && bertrandN <= nMax) {
        const curRat = Math.sqrt(Math.max(0, bertrandN + 3));
        ctx.fillStyle = '#DC2626';
        ctx.beginPath();
        ctx.arc(mapNX(bertrandN), mapRY(curRat), 6, 0, Math.PI * 2);
        ctx.fill();
      }

      if (showAxisLabels) {
        ctx.font = '600 10px "IBM Plex Mono", monospace';
        ctx.fillStyle = '#475569';
        ctx.textAlign = 'center';
        ctx.fillText('Force Exponent n', (gx0 + gx1) / 2, h - 18);
        ctx.save();
        ctx.translate(splitX + 18, (gy0 + gy1) / 2);
        ctx.rotate(-Math.PI / 2);
        ctx.fillText('Ratio ω_r / ω_θ', 0, 0);
        ctx.restore();
      }
      return;
    }

    // Scattering sub-mode
    const scat = solveCentralScattering(scatEnergyJ, impactParamB, strengthK, scatRepulsive);
    const sScale = Math.min(splitX * 0.082, h * 0.078) * zoom;
    const ox = leftCx + 18;
    const oy = leftCy + 16;

    // Clip scattering left panel so wide hyperbolas never bleed across the center divider
    ctx.save();
    ctx.beginPath();
    ctx.rect(8, 38, splitX - 16, h - 46);
    ctx.clip();

    // Horizontal target centerline
    ctx.strokeStyle = '#94A3B8';
    ctx.lineWidth = 1.2;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(16, oy);
    ctx.lineTo(splitX - 16, oy);
    ctx.stroke();
    ctx.setLineDash([]);

    // Incoming asymptote line at y = +b
    const bY = oy - impactParamB * sScale;
    ctx.strokeStyle = '#CBD5E1';
    ctx.lineWidth = 1.4;
    ctx.setLineDash([4, 3]);
    ctx.beginPath();
    ctx.moveTo(16, bY);
    ctx.lineTo(ox + 64, bY);
    ctx.stroke();
    ctx.setLineDash([]);

    // Impact parameter bracket b
    ctx.strokeStyle = '#059669';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(32, bY);
    ctx.lineTo(32, oy);
    ctx.stroke();
    if (showLabels) {
      ctx.font = '700 10px "IBM Plex Mono", monospace';
      ctx.fillStyle = '#059669';
      ctx.textAlign = 'left';
      ctx.fillText(`b = ${formatNum(impactParamB, 2)} m`, 38, (bY + oy) / 2);
    }

    // Closest approach ring r_min
    ctx.strokeStyle = 'rgba(220, 38, 38, 0.35)';
    ctx.setLineDash([3, 3]);
    ctx.beginPath();
    ctx.arc(ox, oy, Math.max(4, scat.closestApproachM * sScale), 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    // Hyperbolic path
    ctx.strokeStyle = '#2563EB';
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    scat.points.forEach((pt, idx) => {
      const sx = ox + pt.x * sScale;
      const sy = oy - pt.y * sScale;
      if (idx === 0) ctx.moveTo(sx, sy);
      else ctx.lineTo(sx, sy);
    });
    ctx.stroke();

    // Target scatterer O
    ctx.fillStyle = scatRepulsive ? '#DC2626' : '#059669';
    ctx.beginPath();
    ctx.arc(ox, oy, 7, 0, Math.PI * 2);
    ctx.fill();

    if (showLabels) {
      ctx.font = '700 11px "Inter", sans-serif';
      ctx.fillStyle = '#0F172A';
      ctx.textAlign = 'center';
      ctx.fillText('O', ox, oy + 19);
    }
    ctx.restore();

    drawBadge(
      ctx,
      16,
      14,
      `θ_scat = ${formatNum(scat.deflectionAngleDeg, 1)}°   •   r_min = ${formatNum(scat.closestApproachM, 2)} m`,
      '#EFF6FF',
      '#BFDBFE',
      '#1D4ED8',
    );

    // Right panel: Deflection Angle theta_scat(b)
    const gx0 = splitX + 48;
    const gx1 = w - 24;
    const gy0 = 64;
    const gy1 = h - 48;
    const gw = gx1 - gx0;
    const gh = gy1 - gy0;

    ctx.font = '700 12px "Inter", sans-serif';
    ctx.fillStyle = '#0F172A';
    ctx.textAlign = 'left';
    ctx.fillText('Deflection Curve θ_scat(b) = 2 atan(k / 2Eb)', gx0, 32);

    ctx.strokeStyle = '#64748B';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(gx0, gy0);
    ctx.lineTo(gx0, gy1);
    ctx.lineTo(gx1, gy1);
    ctx.stroke();

    const bMaxPlot = 4.0;
    ctx.strokeStyle = '#D97706';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    for (let i = 0; i <= 80; i++) {
      const bv = 0.15 + ((bMaxPlot - 0.15) * i) / 80;
      const thDeg = (2 * Math.atan2(strengthK, 2 * scatEnergyJ * bv) * 180) / Math.PI;
      const sx = gx0 + (bv / bMaxPlot) * gw;
      const sy = gy1 - (thDeg / 180) * gh;
      if (i === 0) ctx.moveTo(sx, sy);
      else ctx.lineTo(sx, sy);
    }
    ctx.stroke();

    const curBX = gx0 + Math.min(1, impactParamB / bMaxPlot) * gw;
    const curBY = gy1 - (scat.deflectionAngleDeg / 180) * gh;
    ctx.fillStyle = '#DC2626';
    ctx.beginPath();
    ctx.arc(curBX, curBY, 5.5, 0, Math.PI * 2);
    ctx.fill();

    if (showAxisLabels) {
      ctx.font = '600 10px "IBM Plex Mono", monospace';
      ctx.fillStyle = '#475569';
      ctx.textAlign = 'center';
      ctx.fillText('Impact Parameter b (m)', (gx0 + gx1) / 2, h - 18);
      ctx.save();
      ctx.translate(splitX + 18, (gy0 + gy1) / 2);
      ctx.rotate(-Math.PI / 2);
      ctx.fillText('Deflection θ_scat (°)', 0, 0);
      ctx.restore();
    }

    drawBadge(
      ctx,
      gx0 + 14,
      gy0 + 4,
      `dσ/dΩ = ${formatNum(scat.differentialCrossSectionM2Sr, 2)} m²/sr`,
      '#FFFBEB',
      '#FDE68A',
      '#B45309',
    );
  }, [
    mode,
    arealSubMode,
    massKg,
    radiusM,
    speedMS,
    phiDeg,
    angMomL,
    strengthK,
    effEnergyJ,
    sweepPhaseDeg,
    powerN,
    perturbAmp,
    binetForce,
    binetEnergyJ,
    bsSubMode,
    bertrandN,
    scatEnergyJ,
    impactParamB,
    scatRepulsive,
    showGrid,
    showAxisLabels,
    showLabels,
    showComponents,
    zoom,
  ]);

  return (
    <canvas
      ref={canvasRef}
      aria-label={ariaLabel}
      className="w-full h-[380px] sm:h-[470px] block rounded-lg border border-slate-200 bg-white"
    />
  );
}
