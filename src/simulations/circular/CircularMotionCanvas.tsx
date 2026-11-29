import { useEffect, useRef, useState } from 'react';
import {
  angularKinematicsAtTime,
  centralPolarKinematics,
  circularComponents,
  conicOrbitRadius,
  orbitTypeFromEccentricity,
  polarUnitVectors,
  rightHandCircular3D,
  spiralStateAtTime,
} from '../../services/physics/circularMotionMath';
import { formatNum } from '../../services/physics/vectorMath';

export type CircularCanvasMode = 'polar-vectors' | 'accel-integral' | 'angular-3d' | 'central-coriolis';

interface CircularMotionCanvasProps {
  mode: CircularCanvasMode;
  tNow: number;
  // Mode 1: Polar vectors & chord limit
  radius: number;
  omega: number;
  deltaT: number;
  // Mode 2: Acceleration & Integration
  omega0: number;
  alpha0: number;
  gamma: number;
  tMax: number;
  // Mode 3: 3D Angular velocity & right-hand rule
  alphaZ: number;
  latitudeAngleDeg: number;
  // Mode 4: Central orbits & Coriolis spiral
  centralSubMode: 'spiral' | 'conic';
  spiralType: 'linear' | 'exponential';
  r0: number;
  radialRate: number;
  eccentricity: number;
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

  ctx.fillStyle = 'rgba(255, 255, 255, 0.92)';
  ctx.strokeStyle = 'rgba(203, 213, 225, 0.9)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.roundRect(bx, by, bw, bh, 4);
  ctx.fill();
  ctx.stroke();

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
  pxPerUnit: number,
  showGrid: boolean,
  showAxisLabels: boolean,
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
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(16, oy);
  ctx.lineTo(w - 16, oy);
  ctx.moveTo(ox, 16);
  ctx.lineTo(ox, h - 16);
  ctx.stroke();

  if (showAxisLabels) {
    ctx.fillStyle = '#64748B';
    ctx.font = '600 11px ui-sans-serif, system-ui, sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText('x (m)', w - 20, oy - 8);
    ctx.textAlign = 'left';
    ctx.fillText('y (m)', ox + 8, 24);
  }
}

export function CircularMotionCanvas({
  mode,
  tNow,
  radius,
  omega,
  deltaT,
  omega0,
  alpha0,
  gamma,
  tMax,
  alphaZ,
  latitudeAngleDeg,
  centralSubMode,
  spiralType,
  r0,
  radialRate,
  eccentricity,
  showGrid,
  showAxisLabels,
  showLabels,
  showComponents,
  showResultant,
  zoom,
  ariaLabel,
}: CircularMotionCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [containerWidth, setContainerWidth] = useState(720);
  const [orbitYawDeg, setOrbitYawDeg] = useState(-34);
  const [orbitPitchDeg, setOrbitPitchDeg] = useState(28);
  const dragRef = useRef<{ active: boolean; x: number; y: number }>({ active: false, x: 0, y: 0 });

  const canvasHeight =
    mode === 'polar-vectors'
      ? containerWidth < 600
        ? 550
        : 475
      : mode === 'accel-integral'
        ? containerWidth < 600
          ? 590
          : 475
        : containerWidth < 640
          ? 420
          : 475;
  const size = { width: containerWidth, height: canvasHeight };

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
    canvas.width = size.width * dpr;
    canvas.height = size.height * dpr;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const w = size.width;
    const h = size.height;
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, w, h);

    if (mode === 'polar-vectors') {
      const sideBySide = w >= 600;
      const plotW = sideBySide ? w * 0.56 : w;
      const plotH = sideBySide ? h : 280;
      const ox = plotW * 0.5;
      const oy = plotH * 0.53;
      const pxPerM = Math.min(plotW, plotH) * 0.082 * zoom;
      drawCartesianGrid(ctx, plotW, plotH, ox, oy, pxPerM, showGrid, showAxisLabels);

      const theta1 = omega * tNow;
      const theta2 = omega * (tNow + deltaT);
      const rPx = radius * pxPerM;

      ctx.strokeStyle = '#94A3B8';
      ctx.lineWidth = 1.6;
      ctx.setLineDash([5, 4]);
      ctx.beginPath();
      ctx.arc(ox, oy, rPx, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);

      const p1x = ox + rPx * Math.cos(theta1);
      const p1y = oy - rPx * Math.sin(theta1);
      const p2x = ox + rPx * Math.cos(theta2);
      const p2y = oy - rPx * Math.sin(theta2);

      // Radius lines & chord Δr
      drawArrow(ctx, ox, oy, p1x, p1y, '#1D4ED8', 2.4);
      if (showResultant) {
        drawArrow(ctx, ox, oy, p2x, p2y, '#94A3B8', 1.8, true);
        drawArrow(ctx, p1x, p1y, p2x, p2y, '#DC2626', 2.5);
        if (showLabels) {
          // Offset chord label radially inward toward circle center so it never overlaps P1 or r̂
          const midX = (p1x + p2x) / 2;
          const midY = (p1y + p2y) / 2;
          const inDx = ox - midX;
          const inDy = oy - midY;
          const inLen = Math.max(1e-4, Math.hypot(inDx, inDy));
          drawBadge(
            ctx,
            midX + (inDx / inLen) * 20,
            midY + (inDy / inLen) * 20,
            'Δr chord',
            '#DC2626',
            'center',
          );
        }
      }

      // Rotating polar unit vectors rHat & thetaHat at P1
      const { rHat, thetaHat } = polarUnitVectors(theta1);
      const basisLen = sideBySide ? 44 : 38;
      if (showComponents) {
        drawArrow(ctx, p1x, p1y, p1x + rHat.x * basisLen, p1y - rHat.y * basisLen, '#0EA5E9', 2.6);
        drawArrow(ctx, p1x, p1y, p1x + thetaHat.x * basisLen, p1y - thetaHat.y * basisLen, '#059669', 2.6);
        if (showLabels) {
          drawBadge(ctx, p1x + rHat.x * (basisLen + 14), p1y - rHat.y * (basisLen + 14), 'r̂', '#0284C7', 'center');
          drawBadge(
            ctx,
            p1x + thetaHat.x * (basisLen + 15),
            p1y - thetaHat.y * (basisLen + 15),
            'θ̂',
            '#059669',
            'center',
          );
        }
      }

      // Particle marker
      ctx.fillStyle = '#0F172A';
      ctx.beginPath();
      ctx.arc(p1x, p1y, 5.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#64748B';
      ctx.beginPath();
      ctx.arc(p2x, p2y, 4, 0, Math.PI * 2);
      ctx.fill();

      if (showLabels) {
        const midRx = (ox + p1x) / 2;
        const midRy = (oy + p1y) / 2;
        drawBadge(
          ctx,
          midRx + thetaHat.x * -16,
          midRy - thetaHat.y * -16,
          `r = ${formatNum(radius, 1)} m`,
          '#1D4ED8',
          'center',
        );
      }

      // Velocity Triangle & Unit Circle subpanels (side-by-side on wide canvas, bottom two-card row on standard canvas)
      const b1 = polarUnitVectors(theta1).thetaHat;
      const b2 = polarUnitVectors(theta2).thetaHat;
      const sign = omega >= 0 ? 1 : -1;

      if (sideBySide) {
        const panelX = plotW + 10;
        const panelW = w - panelX - 14;
        ctx.fillStyle = '#F8FAFC';
        ctx.strokeStyle = '#E2E8F0';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.roundRect(panelX, 14, panelW, h - 28, 10);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#0F172A';
        ctx.font = '700 12px ui-sans-serif, system-ui, sans-serif';
        ctx.fillText('Velocity Vector Triangle (Sec 4.4.1)', panelX + 14, 36);
        ctx.fillStyle = '#64748B';
        ctx.font = '500 11px ui-sans-serif, system-ui, sans-serif';
        ctx.fillText('Tail-to-tail v(t) and v(t + Δt)', panelX + 14, 54);

        const vx0 = panelX + panelW * 0.5;
        const vy0 = h * 0.44;
        const vLen = Math.min(panelW * 0.34, 74);
        const v1x = vx0 + sign * b1.x * vLen;
        const v1y = vy0 - sign * b1.y * vLen;
        const v2x = vx0 + sign * b2.x * vLen;
        const v2y = vy0 - sign * b2.y * vLen;

        drawArrow(ctx, vx0, vy0, v1x, v1y, '#059669', 2.4);
        drawArrow(ctx, vx0, vy0, v2x, v2y, '#0EA5E9', 2.4);
        drawArrow(ctx, v1x, v1y, v2x, v2y, '#DC2626', 2.6);

        drawBadge(ctx, v1x + sign * b1.x * 12, v1y - sign * b1.y * 12, 'v₁', '#059669', 'center');
        drawBadge(ctx, v2x + sign * b2.x * 12, v2y - sign * b2.y * 12, 'v₂', '#0284C7', 'center');
        drawBadge(ctx, (v1x + v2x) / 2, (v1y + v2y) / 2 - 15, 'Δv → −r̂', '#DC2626', 'center');

        const ux0 = panelX + panelW * 0.5;
        const uy0 = h * 0.77;
        ctx.strokeStyle = '#CBD5E1';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(ux0, uy0, 34, 0, Math.PI * 2);
        ctx.stroke();

        drawArrow(ctx, ux0, uy0, ux0 + rHat.x * 34, uy0 - rHat.y * 34, '#0284C7', 2.2);
        drawArrow(ctx, ux0, uy0, ux0 + thetaHat.x * 34, uy0 - thetaHat.y * 34, '#059669', 2.2);
        drawBadge(ctx, panelX + panelW * 0.5, h - 28, 'dr̂/dt = ω θ̂   ·   dθ̂/dt = −ω r̂', '#334155', 'center');
      } else {
        // Bottom row of two inset panels on ~495px center workspace canvas
        const topY = plotH + 8;
        const panelH = h - topY - 12;
        const gap = 10;
        const cardW = (w - 24 - gap) / 2;
        const leftX = 12;
        const rightX = leftX + cardW + gap;

        // Card 1: Velocity Vector Triangle
        ctx.fillStyle = '#F8FAFC';
        ctx.strokeStyle = '#E2E8F0';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.roundRect(leftX, topY, cardW, panelH, 10);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#0F172A';
        ctx.font = '700 11px ui-sans-serif, system-ui, sans-serif';
        ctx.fillText('Velocity Triangle (Sec 4.4.1)', leftX + 12, topY + 20);
        ctx.fillStyle = '#64748B';
        ctx.font = '500 10px ui-sans-serif, system-ui, sans-serif';
        ctx.fillText('Δv = v₂ − v₁ points inward (−r̂)', leftX + 12, topY + 35);

        const vx0 = leftX + cardW * 0.5;
        const vy0 = topY + panelH * 0.58;
        const vLen = Math.min(cardW * 0.32, 62);
        const v1x = vx0 + sign * b1.x * vLen;
        const v1y = vy0 - sign * b1.y * vLen;
        const v2x = vx0 + sign * b2.x * vLen;
        const v2y = vy0 - sign * b2.y * vLen;

        drawArrow(ctx, vx0, vy0, v1x, v1y, '#059669', 2.4);
        drawArrow(ctx, vx0, vy0, v2x, v2y, '#0EA5E9', 2.4);
        drawArrow(ctx, v1x, v1y, v2x, v2y, '#DC2626', 2.6);

        drawBadge(ctx, v1x + sign * b1.x * 13, v1y - sign * b1.y * 13, 'v₁', '#059669', 'center');
        drawBadge(ctx, v2x + sign * b2.x * 13, v2y - sign * b2.y * 13, 'v₂', '#0284C7', 'center');
        drawBadge(ctx, (v1x + v2x) / 2, (v1y + v2y) / 2 - 15, 'Δv', '#DC2626', 'center');
        drawBadge(ctx, leftX + cardW * 0.5, topY + panelH - 18, '|Δv| ≈ v Δθ', '#DC2626', 'center');

        // Card 2: Unit Circle Basis Derivatives
        ctx.fillStyle = '#F8FAFC';
        ctx.strokeStyle = '#E2E8F0';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.roundRect(rightX, topY, cardW, panelH, 10);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#0F172A';
        ctx.font = '700 11px ui-sans-serif, system-ui, sans-serif';
        ctx.fillText('Polar Unit Circle (Sec 4.2)', rightX + 12, topY + 20);
        ctx.fillStyle = '#64748B';
        ctx.font = '500 10px ui-sans-serif, system-ui, sans-serif';
        ctx.fillText('Rotating basis derivatives', rightX + 12, topY + 35);

        const ux0 = rightX + cardW * 0.5;
        const uy0 = topY + panelH * 0.56;
        const uRad = Math.min(cardW * 0.28, 46);
        ctx.strokeStyle = '#CBD5E1';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(ux0, uy0, uRad, 0, Math.PI * 2);
        ctx.stroke();

        drawArrow(ctx, ux0, uy0, ux0 + rHat.x * uRad, uy0 - rHat.y * uRad, '#0284C7', 2.4);
        drawArrow(ctx, ux0, uy0, ux0 + thetaHat.x * uRad, uy0 - thetaHat.y * uRad, '#059669', 2.4);
        drawBadge(ctx, ux0 + rHat.x * (uRad + 14), uy0 - rHat.y * (uRad + 14), 'r̂', '#0284C7', 'center');
        drawBadge(ctx, ux0 + thetaHat.x * (uRad + 14), uy0 - thetaHat.y * (uRad + 14), 'θ̂', '#059669', 'center');
        drawBadge(ctx, rightX + cardW * 0.5, topY + panelH - 18, 'dr̂/dt = ωθ̂ · dθ̂/dt = −ωr̂', '#334155', 'center');
      }
      return;
    }

    if (mode === 'accel-integral') {
      const sideBySide = w >= 600;
      const plotW = sideBySide ? w * 0.45 : w;
      const plotH = sideBySide ? h : 250;
      const ox = plotW * 0.5;
      const oy = plotH * 0.52;
      const rPx = Math.min(plotW, plotH) * 0.32 * zoom;

      drawCartesianGrid(ctx, plotW, plotH, ox, oy, rPx / Math.max(1, radius), showGrid, showAxisLabels);

      const kin = angularKinematicsAtTime(0, omega0, alpha0, gamma, tNow);
      const comp = circularComponents(radius, kin.theta, kin.omega, kin.alpha);

      ctx.strokeStyle = '#94A3B8';
      ctx.lineWidth = 1.6;
      ctx.setLineDash([5, 4]);
      ctx.beginPath();
      ctx.arc(ox, oy, rPx, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);

      const px = ox + rPx * Math.cos(kin.theta);
      const py = oy - rPx * Math.sin(kin.theta);

      ctx.strokeStyle = '#CBD5E1';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(ox, oy);
      ctx.lineTo(px, py);
      ctx.stroke();

      const velScale = sideBySide ? 6.5 : 4.2;
      const accScale = sideBySide ? 3.2 : 2.1;
      drawArrow(ctx, px, py, px + comp.vVec.x * velScale, py - comp.vVec.y * velScale, '#059669', 2.6);

      if (showComponents) {
        drawArrow(ctx, px, py, px + comp.aRadialVec.x * accScale, py - comp.aRadialVec.y * accScale, '#DC2626', 2.4);
        drawArrow(
          ctx,
          px,
          py,
          px + comp.aTangentialVec.x * accScale,
          py - comp.aTangentialVec.y * accScale,
          '#D97706',
          2.4,
        );
      }
      if (showResultant) {
        drawArrow(ctx, px, py, px + comp.aNetVec.x * accScale, py - comp.aNetVec.y * accScale, '#4F46E5', 2.8);
      }

      ctx.fillStyle = '#0F172A';
      ctx.beginPath();
      ctx.arc(px, py, 5.5, 0, Math.PI * 2);
      ctx.fill();

      if (showLabels) {
        const vTipX = px + comp.vVec.x * velScale;
        const vTipY = py - comp.vVec.y * velScale;
        const vMag = Math.max(1e-4, Math.hypot(comp.vVec.x, comp.vVec.y));
        drawBadge(
          ctx,
          vTipX + (comp.vVec.x / vMag) * 14,
          vTipY - (comp.vVec.y / vMag) * 14,
          'v',
          '#059669',
          'center',
        );
        const hasTangential = Math.abs(comp.aTangentialScalar) > 0.15;
        if (showComponents && hasTangential) {
          drawBadge(
            ctx,
            px + comp.aRadialVec.x * accScale - 6,
            py - comp.aRadialVec.y * accScale + 14,
            'a_r',
            '#DC2626',
            'center',
          );
          drawBadge(
            ctx,
            px + comp.aTangentialVec.x * accScale + 10,
            py - comp.aTangentialVec.y * accScale - 8,
            'a_θ',
            '#D97706',
          );
          if (showResultant) {
            drawBadge(ctx, px + comp.aNetVec.x * accScale + 12, py - comp.aNetVec.y * accScale + 10, 'a', '#4F46E5');
          }
        } else if (showResultant) {
          drawBadge(
            ctx,
            px + comp.aNetVec.x * accScale + 12,
            py - comp.aNetVec.y * accScale + 6,
            showComponents ? 'a = a_r' : 'a',
            '#4F46E5',
          );
        } else if (showComponents) {
          drawBadge(ctx, px + comp.aRadialVec.x * accScale, py - comp.aRadialVec.y * accScale + 14, 'a_r', '#DC2626', 'center');
        }
      }

      // Integral curves: alpha(t), omega(t), theta(t) (right column on wide canvas, bottom stacked on standard canvas)
      const gx0 = sideBySide ? plotW + 18 : 14;
      const gw = w - gx0 - 14;
      const gTop = sideBySide ? 14 : plotH + 10;
      const gAvailH = h - gTop - 12;
      const gapY = 8;
      const panelH = (gAvailH - gapY * 2) / 3;

      const panels = [
        {
          title: 'α(t) [rad/s²]  (Area = Δω)',
          color: '#DC2626',
          fill: 'rgba(220, 38, 38, 0.14)',
          fn: (t: number) => angularKinematicsAtTime(0, omega0, alpha0, gamma, t).alpha,
        },
        {
          title: 'ω(t) [rad/s]  (Area = Δθ)',
          color: '#059669',
          fill: 'rgba(5, 150, 105, 0.14)',
          fn: (t: number) => angularKinematicsAtTime(0, omega0, alpha0, gamma, t).omega,
        },
        {
          title: 'θ(t) [rad]',
          color: '#2563EB',
          fill: 'rgba(37, 99, 235, 0.12)',
          fn: (t: number) => angularKinematicsAtTime(0, omega0, alpha0, gamma, t).theta,
        },
      ];

      panels.forEach((p, idx) => {
        const top = gTop + idx * (panelH + gapY);
        ctx.fillStyle = '#F8FAFC';
        ctx.strokeStyle = '#E2E8F0';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.roundRect(gx0, top, gw, panelH, 8);
        ctx.fill();
        ctx.stroke();

        const samples = 60;
        let yMin = 0;
        let yMax = 0;
        for (let i = 0; i <= samples; i++) {
          const val = p.fn((i / samples) * tMax);
          yMin = Math.min(yMin, val);
          yMax = Math.max(yMax, val);
        }
        const span = Math.max(2, yMax - yMin);
        yMin -= span * 0.15;
        yMax += span * 0.15;
        const toPy = (val: number) => top + panelH - 10 - ((val - yMin) / (yMax - yMin)) * (panelH - 30);
        const toPx = (t: number) => gx0 + 12 + (t / tMax) * (gw - 24);
        const zeroY = toPy(0);

        // Zero baseline
        ctx.strokeStyle = '#CBD5E1';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(gx0 + 10, zeroY);
        ctx.lineTo(gx0 + gw - 10, zeroY);
        ctx.stroke();

        // Shaded integral area from 0 to tNow
        ctx.fillStyle = p.fill;
        ctx.beginPath();
        ctx.moveTo(toPx(0), zeroY);
        const nNow = Math.max(2, Math.round((tNow / tMax) * samples));
        for (let i = 0; i <= nNow; i++) {
          const ti = (i / nNow) * tNow;
          ctx.lineTo(toPx(ti), toPy(p.fn(ti)));
        }
        ctx.lineTo(toPx(tNow), zeroY);
        ctx.closePath();
        ctx.fill();

        // Full curve
        ctx.strokeStyle = p.color;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        for (let i = 0; i <= samples; i++) {
          const ti = (i / samples) * tMax;
          const cx = toPx(ti);
          const cy = toPy(p.fn(ti));
          if (i === 0) ctx.moveTo(cx, cy);
          else ctx.lineTo(cx, cy);
        }
        ctx.stroke();

        // Current t marker
        const curVal = p.fn(tNow);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(toPx(tNow), toPy(curVal), 4, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#334155';
        ctx.font = '600 10px ui-sans-serif, system-ui, sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText(p.title, gx0 + 10, top + 14);
        ctx.fillStyle = p.color;
        ctx.textAlign = 'right';
        ctx.fillText(formatNum(curVal, 2), gx0 + gw - 10, top + 14);
        ctx.textAlign = 'left';
      });
      return;
    }

    if (mode === 'angular-3d') {
      // Isometric 3D Right-Hand Rule projection
      const yaw = (orbitYawDeg * Math.PI) / 180;
      const pitch = (orbitPitchDeg * Math.PI) / 180;
      const project = (vx: number, vy: number, vz: number) => {
        const x1 = vx * Math.cos(yaw) - vy * Math.sin(yaw);
        const y1 = vx * Math.sin(yaw) + vy * Math.cos(yaw);
        const y2 = y1 * Math.sin(pitch) - vz * Math.cos(pitch);
        const scale = 32 * zoom;
        return {
          x: w * 0.5 + x1 * scale,
          y: h * 0.56 + y2 * scale,
        };
      };

      const o = project(0, 0, 0);
      const axX = project(4.8, 0, 0);
      const axY = project(0, 4.8, 0);
      const axZTop = project(0, 0, 4.5);
      const axZBot = project(0, 0, -3.5);

      // Draw orbital disk rim at latitude plane
      const phiRad = (latitudeAngleDeg * Math.PI) / 180;
      const rPerp = radius * Math.sin(phiRad);
      const zRing = radius * Math.cos(phiRad);

      ctx.strokeStyle = '#E2E8F0';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      for (let i = 0; i <= 64; i++) {
        const a = (i / 64) * Math.PI * 2;
        const p = project(radius * Math.cos(a), radius * Math.sin(a), 0);
        if (i === 0) ctx.moveTo(p.x, p.y);
        else ctx.lineTo(p.x, p.y);
      }
      ctx.stroke();

      // Active latitude ring
      ctx.strokeStyle = '#94A3B8';
      ctx.lineWidth = 1.8;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      for (let i = 0; i <= 64; i++) {
        const a = (i / 64) * Math.PI * 2;
        const p = project(rPerp * Math.cos(a), rPerp * Math.sin(a), zRing);
        if (i === 0) ctx.moveTo(p.x, p.y);
        else ctx.lineTo(p.x, p.y);
      }
      ctx.stroke();
      ctx.setLineDash([]);

      // Coordinate axes
      ctx.strokeStyle = '#CBD5E1';
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(o.x, o.y);
      ctx.lineTo(axX.x, axX.y);
      ctx.moveTo(o.x, o.y);
      ctx.lineTo(axY.x, axY.y);
      ctx.moveTo(axZBot.x, axZBot.y);
      ctx.lineTo(axZTop.x, axZTop.y);
      ctx.stroke();

      if (showAxisLabels) {
        drawBadge(ctx, axX.x + 8, axX.y, '+x', '#64748B');
        drawBadge(ctx, axY.x + 8, axY.y, '+y', '#64748B');
        drawBadge(ctx, axZTop.x + 10, axZTop.y, '+z (k̂)', '#334155');
      }

      const theta = omega * tNow;
      const r3 = {
        x: rPerp * Math.cos(theta),
        y: rPerp * Math.sin(theta),
        z: zRing,
      };
      const base3d = rightHandCircular3D(rPerp, theta, omega, alphaZ);
      const rPt = project(r3.x, r3.y, r3.z);
      const centerRingPt = project(0, 0, zRing);

      // Position vector r from origin & perpendicular radius r_perp
      drawArrow(ctx, o.x, o.y, rPt.x, rPt.y, '#2563EB', 2.4);
      if (Math.abs(zRing) > 0.05) {
        ctx.strokeStyle = '#93C5FD';
        ctx.lineWidth = 1.4;
        ctx.setLineDash([4, 3]);
        ctx.beginPath();
        ctx.moveTo(centerRingPt.x, centerRingPt.y);
        ctx.lineTo(rPt.x, rPt.y);
        ctx.stroke();
        ctx.setLineDash([]);
      }

      // Omega vector along z-axis
      const omegaTip = project(0, 0, Math.max(-3.2, Math.min(4.0, omega * 0.9)));
      drawArrow(ctx, o.x, o.y, omegaTip.x, omegaTip.y, '#7C3AED', 3.2);

      // Alpha vector offset slightly on z-axis
      if (Math.abs(alphaZ) > 0.05) {
        const aBase = project(0.28, 0, 0);
        const aTip = project(0.28, 0, Math.max(-3.0, Math.min(3.8, alphaZ * 0.8)));
        drawArrow(ctx, aBase.x, aBase.y, aTip.x, aTip.y, '#D97706', 2.6);
        if (showLabels) drawBadge(ctx, aTip.x + 10, aTip.y, 'α', '#D97706');
      }

      // Tangential velocity v = omega x r
      const vScale = 0.36;
      const vTip = project(r3.x + base3d.v3.x * vScale, r3.y + base3d.v3.y * vScale, r3.z);
      drawArrow(ctx, rPt.x, rPt.y, vTip.x, vTip.y, '#059669', 2.8);

      if (showComponents) {
        const acScale = 0.16;
        const acTip = project(
          r3.x + base3d.aCentripetal3.x * acScale,
          r3.y + base3d.aCentripetal3.y * acScale,
          r3.z,
        );
        drawArrow(ctx, rPt.x, rPt.y, acTip.x, acTip.y, '#DC2626', 2.4);
        if (showLabels) drawBadge(ctx, acTip.x - 14, acTip.y - 12, 'ω × v', '#DC2626', 'center');
      }

      ctx.fillStyle = '#0F172A';
      ctx.beginPath();
      ctx.arc(rPt.x, rPt.y, 5.5, 0, Math.PI * 2);
      ctx.fill();

      if (showLabels) {
        drawBadge(ctx, omegaTip.x - 12, omegaTip.y, 'ω (RHR)', '#7C3AED', 'right');
        drawBadge(ctx, vTip.x + 8, vTip.y, 'v = ω × r', '#059669');
        drawBadge(ctx, (o.x + rPt.x) / 2 + 6, (o.y + rPt.y) / 2 + 16, 'r', '#2563EB', 'center');
      }

      drawBadge(ctx, 18, 22, 'Drag canvas to orbit 3D view', '#64748B');
      return;
    }

    // Mode 4: Non-circular Central Motion, Coriolis Spiral & Rutherford Scattering
    const ox = w * 0.5;
    const oy = h * 0.52;
    const pxPerM = Math.min(w, h) * 0.048 * zoom;
    drawCartesianGrid(ctx, w, h, ox, oy, pxPerM, showGrid, showAxisLabels);

    if (centralSubMode === 'spiral') {
      // Faint dashed full-range spiral preview (0..4.0 s) behind the active trace
      ctx.save();
      ctx.strokeStyle = '#E2E8F0';
      ctx.lineWidth = 1.6;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      const previewSteps = 180;
      const previewEnd = Math.max(4.0, tNow);
      for (let i = 0; i <= previewSteps; i++) {
        const ti = (i / previewSteps) * previewEnd;
        const st = spiralStateAtTime(spiralType, r0, radialRate, omega, ti);
        const sx = ox + st.rVec.x * pxPerM;
        const sy = oy - st.rVec.y * pxPerM;
        if (i === 0) ctx.moveTo(sx, sy);
        else ctx.lineTo(sx, sy);
      }
      ctx.stroke();
      ctx.restore();

      // Active spiral trajectory from t = 0..tNow
      ctx.strokeStyle = '#3B82F6';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      const steps = 160;
      const tSpan = Math.max(0.1, tNow);
      for (let i = 0; i <= steps; i++) {
        const ti = (i / steps) * tSpan;
        const st = spiralStateAtTime(spiralType, r0, radialRate, omega, ti);
        const sx = ox + st.rVec.x * pxPerM;
        const sy = oy - st.rVec.y * pxPerM;
        if (i === 0) ctx.moveTo(sx, sy);
        else ctx.lineTo(sx, sy);
      }
      ctx.stroke();

      const cur = spiralStateAtTime(spiralType, r0, radialRate, omega, tNow);
      const px = ox + cur.rVec.x * pxPerM;
      const py = oy - cur.rVec.y * pxPerM;

      // Radius vector r
      drawArrow(ctx, ox, oy, px, py, '#2563EB', 2.2);

      // Velocity & acceleration components
      const { rHat, thetaHat } = polarUnitVectors(cur.theta);
      const vScale = 13;
      const aScale = 4.0;

      if (showComponents) {
        drawArrow(ctx, px, py, px + cur.vRadial * rHat.x * vScale, py - cur.vRadial * rHat.y * vScale, '#0EA5E9', 2);
        drawArrow(ctx, px, py, px + cur.vTheta * thetaHat.x * vScale, py - cur.vTheta * thetaHat.y * vScale, '#10B981', 2);
      }
      drawArrow(ctx, px, py, px + cur.vVec.x * vScale, py - cur.vVec.y * vScale, '#059669', 2.7);

      // Centripetal & Coriolis acceleration vectors
      const acTipX = px + cur.aCentripetalVec.x * aScale;
      const acTipY = py - cur.aCentripetalVec.y * aScale;
      const corTipX = px + cur.aCoriolisVec.x * aScale;
      const corTipY = py - cur.aCoriolisVec.y * aScale;
      drawArrow(ctx, px, py, acTipX, acTipY, '#DC2626', 2.3);
      drawArrow(ctx, px, py, corTipX, corTipY, '#D97706', 2.8);
      if (showResultant) {
        drawArrow(ctx, px, py, px + cur.aVec.x * aScale, py - cur.aVec.y * aScale, '#4F46E5', 2.6, true);
      }

      ctx.fillStyle = '#0F172A';
      ctx.beginPath();
      ctx.arc(px, py, 5.5, 0, Math.PI * 2);
      ctx.fill();

      if (showLabels) {
        const vTipX = px + cur.vVec.x * vScale;
        const vTipY = py - cur.vVec.y * vScale;
        const vMag = Math.max(1e-4, Math.hypot(cur.vVec.x, cur.vVec.y));
        drawBadge(
          ctx,
          vTipX + (cur.vVec.x / vMag) * 14,
          vTipY - (cur.vVec.y / vMag) * 14,
          'v',
          '#059669',
          'center',
        );

        // Place Coriolis badge cleanly beyond tip along aCoriolisVec with outward alignment
        const corDx = corTipX - px;
        const corDy = corTipY - py;
        const corLen = Math.max(1e-4, Math.hypot(corDx, corDy));
        const corAlign: CanvasTextAlign = corDx >= 0 ? 'left' : 'right';
        drawBadge(
          ctx,
          corTipX + (corDx / corLen) * 10,
          corTipY + (corDy / corLen) * 10,
          '2 ṙ θ̇ θ̂ (Coriolis)',
          '#D97706',
          corAlign,
        );

        // Place centripetal badge on the opposite side of rHat from aCoriolisVec so it never crosses Coriolis
        const perpSign = corDx * -rHat.y - corDy * rHat.x >= 0 ? -1 : 1;
        const nx = -rHat.y * perpSign;
        const ny = -rHat.x * perpSign;
        drawBadge(
          ctx,
          acTipX + nx * 16 - rHat.x * 8,
          acTipY + ny * 16 + rHat.y * 8,
          '−r θ̇² r̂',
          '#DC2626',
          'center',
        );
      }
    } else {
      // Conic orbit / Rutherford scattering mode
      const p = 3.2;
      const orbitKind = orbitTypeFromEccentricity(eccentricity);
      const maxTheta = eccentricity >= 1 ? Math.acos(-1 / eccentricity) - 0.14 : Math.PI;

      ctx.strokeStyle = eccentricity >= 1 ? '#D97706' : '#2563EB';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      let started = false;
      const nPts = 220;
      for (let i = 0; i <= nPts; i++) {
        const th = -maxTheta + (i / nPts) * 2 * maxTheta;
        const rad = conicOrbitRadius(eccentricity, p, th);
        if (!Number.isFinite(rad) || rad > 22) continue;
        // For hyperbolic repulsive Rutherford scattering, focus is on opposite side (-x)
        const xVal = eccentricity > 1 ? -rad * Math.cos(th) : rad * Math.cos(th);
        const yVal = rad * Math.sin(th);
        const sx = ox + xVal * pxPerM;
        const sy = oy - yVal * pxPerM;
        if (!started) {
          ctx.moveTo(sx, sy);
          started = true;
        } else {
          ctx.lineTo(sx, sy);
        }
      }
      ctx.stroke();

      // Central force origin (nucleus / star)
      ctx.fillStyle = eccentricity > 1 ? '#DC2626' : '#F59E0B';
      ctx.beginPath();
      ctx.arc(ox, oy, 7, 0, Math.PI * 2);
      ctx.fill();

      // Particle along conic
      const phase = eccentricity >= 1 ? -maxTheta * 0.85 + ((tNow % 6) / 6) * (1.7 * maxTheta) : tNow * 1.1;
      const curR = Math.min(18, conicOrbitRadius(eccentricity, p, phase));
      const xP = eccentricity > 1 ? -curR * Math.cos(phase) : curR * Math.cos(phase);
      const yP = curR * Math.sin(phase);
      const sx = ox + xP * pxPerM;
      const sy = oy - yP * pxPerM;

      // Central radial force arrow F_r = m a_r (repulsive for Rutherford e > 1, attractive for e <= 1)
      const dir = eccentricity > 1 ? 1 : -1;
      const len = Math.max(20, Math.min(64, 90 / Math.max(0.8, curR * curR)));
      const ux = xP / Math.max(1e-4, Math.hypot(xP, yP));
      const uy = yP / Math.max(1e-4, Math.hypot(xP, yP));
      drawArrow(ctx, sx, sy, sx + dir * ux * len, sy - dir * uy * len, '#DC2626', 2.6);

      ctx.fillStyle = '#0F172A';
      ctx.beginPath();
      ctx.arc(sx, sy, 5.5, 0, Math.PI * 2);
      ctx.fill();

      if (showLabels) {
        drawBadge(ctx, 18, 24, `Orbit Type: ${orbitKind} (e = ${formatNum(eccentricity, 2)})`, '#1E293B');
        drawBadge(
          ctx,
          sx + dir * ux * len + 8,
          sy - dir * uy * len,
          eccentricity > 1 ? 'F_r > 0 (repulsive)' : 'F_r < 0 (attractive)',
          '#DC2626',
        );
      }
    }
  }, [
    mode,
    size,
    tNow,
    radius,
    omega,
    deltaT,
    omega0,
    alpha0,
    gamma,
    tMax,
    alphaZ,
    latitudeAngleDeg,
    centralSubMode,
    spiralType,
    r0,
    radialRate,
    eccentricity,
    orbitYawDeg,
    orbitPitchDeg,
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
        onPointerDown={(e) => {
          if (mode !== 'angular-3d') return;
          dragRef.current = { active: true, x: e.clientX, y: e.clientY };
        }}
        onPointerMove={(e) => {
          if (mode !== 'angular-3d' || !dragRef.current.active) return;
          const dx = e.clientX - dragRef.current.x;
          const dy = e.clientY - dragRef.current.y;
          dragRef.current = { active: true, x: e.clientX, y: e.clientY };
          setOrbitYawDeg((y) => y + dx * 0.5);
          setOrbitPitchDeg((p) => Math.max(8, Math.min(80, p + dy * 0.4)));
        }}
        onPointerUp={() => {
          dragRef.current.active = false;
        }}
        onPointerLeave={() => {
          dragRef.current.active = false;
        }}
        style={{ width: size.width, height: size.height }}
        className={`block w-full rounded-lg bg-white ${mode === 'angular-3d' ? 'cursor-grab active:cursor-grabbing' : ''}`}
      />
    </div>
  );
}
