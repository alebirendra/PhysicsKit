import { useEffect, useRef, useState } from 'react';
import {
  constantAngularAccelState,
  gearTrainCoupling,
  pointKinematicsOnRigidBody,
  relativeRotationalState,
  rollingWheelKinematics,
  rollingWithSlippingEvolution,
  variableAlphaKinematicsStep,
} from '../../services/physics/rotationalMath';
import { formatNum } from '../../services/physics/vectorMath';

export type RotationalCanvasMode =
  | 'rotational-angular-kinematics'
  | 'rotational-linear-coupling'
  | 'rotational-rolling-motion'
  | 'rotational-relative-motion';

interface RotationalCanvasProps {
  mode: RotationalCanvasMode;
  tNow: number;
  // Mode 1: Angular Kinematics
  angSubMode: 'constant' | 'variable';
  angOmega0: number;
  angAlpha0: number;
  angJerk: number;
  // Mode 2: Linear Coupling & Gears
  couplingSubMode: 'disk' | 'gears';
  cplOmega1: number;
  cplAlpha1: number;
  cplR1: number;
  cplR2: number;
  cplGearType: 'meshing' | 'belt';
  // Mode 3: Rolling Motion (Pure & Slipping)
  rollingSubMode: 'rolling' | 'slipping';
  rollRadius: number;
  rollVCm: number;
  rollOmega: number;
  slipV0: number;
  slipOmega0: number;
  slipMuK: number;
  // Mode 4: Relative Rotational Motion
  relSubMode: 'arms' | 'turntable';
  relOmegaA: number;
  relOmegaB: number;
  relRadialSpeed: number;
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

function drawCurvedSpinArrow(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  r: number,
  positiveCcw: boolean,
  color: string,
  startDeg = -35,
  spanDeg = 70,
) {
  // Canvas Y goes down, so standard math CCW (+angle) corresponds to decreasing canvas angle
  const a0 = (-startDeg * Math.PI) / 180;
  const span = (spanDeg * Math.PI) / 180;
  const a1 = positiveCcw ? a0 - span : a0 + span;

  ctx.save();
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.arc(cx, cy, r, a0, a1, positiveCcw);
  ctx.stroke();

  const tx = cx + r * Math.cos(a1);
  const ty = cy + r * Math.sin(a1);
  const tangentAngle = positiveCcw ? a1 - Math.PI / 2 : a1 + Math.PI / 2;
  const head = 7.5;
  ctx.beginPath();
  ctx.moveTo(tx, ty);
  ctx.lineTo(tx - head * Math.cos(tangentAngle - Math.PI / 6), ty - head * Math.sin(tangentAngle - Math.PI / 6));
  ctx.lineTo(tx - head * Math.cos(tangentAngle + Math.PI / 6), ty - head * Math.sin(tangentAngle + Math.PI / 6));
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export function RotationalCanvas(props: RotationalCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [size, setSize] = useState({ width: 640, height: 420 });

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const ro = new ResizeObserver((entries) => {
      const rect = entries[0]?.contentRect;
      if (!rect) return;
      setSize({
        width: Math.max(320, Math.floor(rect.width)),
        height: Math.max(340, Math.min(460, Math.floor(rect.width * 0.66))),
      });
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = window.devicePixelRatio || 1;
    canvas.width = Math.floor(size.width * dpr);
    canvas.height = Math.floor(size.height * dpr);
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.save();
    ctx.scale(dpr, dpr);
    const w = size.width;
    const h = size.height;

    // Background & subtle grid
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, w, h);
    if (props.showGrid) {
      ctx.strokeStyle = '#F1F5F9';
      ctx.lineWidth = 1;
      const step = 28 * Math.max(0.65, Math.min(1.5, props.zoom));
      for (let gx = 0; gx < w; gx += step) {
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, h);
        ctx.stroke();
      }
      for (let gy = 0; gy < h; gy += step) {
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.lineTo(w, gy);
        ctx.stroke();
      }
    }

    const scale = Math.max(0.75, Math.min(1.35, props.zoom));

    // =========================================================================
    // MODE 1: ANGULAR KINEMATICS (9.1 - 9.5)
    // =========================================================================
    if (props.mode === 'rotational-angular-kinematics') {
      const tMax = 4.0;
      const t = Math.min(tMax, props.tNow);
      const isConst = props.angSubMode === 'constant';
      const cur = isConst
        ? constantAngularAccelState(0, props.angOmega0, props.angAlpha0, t)
        : variableAlphaKinematicsStep(props.angOmega0, props.angAlpha0, props.angJerk, t);

      const cx = w * 0.27;
      const cy = h * 0.54;
      const R = Math.min(w * 0.19, h * 0.30) * scale;

      // Shaded swept angular wedge (modulo 2pi visual arc + turn badge)
      const visualAngle = cur.theta;
      ctx.save();
      ctx.fillStyle = 'rgba(37, 99, 235, 0.14)';
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      if (Math.abs(visualAngle) >= 2 * Math.PI) {
        ctx.arc(cx, cy, R * 0.82, 0, Math.PI * 2);
      } else if (Math.abs(visualAngle) > 0.02) {
        ctx.arc(cx, cy, R * 0.82, 0, -visualAngle, visualAngle > 0);
      }
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      // Rotor outer wheel & spokes
      ctx.save();
      ctx.fillStyle = 'rgba(248, 250, 252, 0.72)';
      ctx.strokeStyle = '#1E293B';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Reference theta=0 axis
      ctx.strokeStyle = '#94A3B8';
      ctx.lineWidth = 1.4;
      ctx.setLineDash([4, 3]);
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + R + 14, cy);
      ctx.stroke();
      ctx.setLineDash([]);

      // 4 spokes rotated by cur.theta (CCW positive)
      for (let k = 0; k < 4; k++) {
        const ang = -(cur.theta + (k * Math.PI) / 2);
        ctx.strokeStyle = k === 0 ? '#2563EB' : '#CBD5E1';
        ctx.lineWidth = k === 0 ? 3 : 1.5;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + R * Math.cos(ang), cy + R * Math.sin(ang));
        ctx.stroke();
      }

      // Rim marker on spoke 0
      const mx = cx + R * Math.cos(-cur.theta);
      const my = cy + R * Math.sin(-cur.theta);
      ctx.fillStyle = '#2563EB';
      ctx.beginPath();
      ctx.arc(mx, my, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#0F172A';
      ctx.beginPath();
      ctx.arc(cx, cy, 4.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Curved omega & alpha arrows outside wheel
      if (Math.abs(cur.omega) > 0.08) {
        drawCurvedSpinArrow(ctx, cx, cy, R + 13, cur.omega >= 0, '#059669', 15, 65);
      }
      if (Math.abs(cur.alpha) > 0.08) {
        drawCurvedSpinArrow(ctx, cx, cy, R + 24, cur.alpha >= 0, '#DC2626', 135, 55);
      }

      if (props.showLabels) {
        const statusText =
          cur.omega * cur.alpha > 0.05
            ? 'Speeding Up (ω·α > 0)'
            : cur.omega * cur.alpha < -0.05
              ? 'Slowing Down (ω·α < 0)'
              : 'Constant Spin Rate';
        const statusColor = cur.omega * cur.alpha > 0.05 ? '#059669' : cur.omega * cur.alpha < -0.05 ? '#D97706' : '#2563EB';
        drawTag(ctx, statusText, cx, 26, statusColor);
        drawTag(ctx, `θ = ${formatNum(cur.theta, 2)} rad (${formatNum(cur.revolutions, 2)} rev)`, cx, h - 22, '#1D4ED8');
        if (props.showAxisLabels) {
          drawTag(ctx, 'θ=0', cx + R + 22, cy + 12, '#64748B', 'left');
        }
      }

      // Right Side: Stacked omega(t) and alpha(t) live charts
      const gx0 = w * 0.56;
      const gx1 = w - 22;
      const gw = gx1 - gx0;

      // Chart 1: omega(t) with shaded integral area = deltaTheta
      const c1Top = 44;
      const c1Bot = h * 0.48;
      const c1Mid = (c1Top + c1Bot) / 2;
      ctx.save();
      ctx.fillStyle = '#F8FAFC';
      ctx.strokeStyle = '#CBD5E1';
      ctx.lineWidth = 1.2;
      ctx.fillRect(gx0, c1Top, gw, c1Bot - c1Top);
      ctx.strokeRect(gx0, c1Top, gw, c1Bot - c1Top);

      // Compute omega range across [0, tMax]
      let maxAbsW = 8;
      for (let i = 0; i <= 40; i++) {
        const ti = (i / 40) * tMax;
        const st = isConst
          ? constantAngularAccelState(0, props.angOmega0, props.angAlpha0, ti)
          : variableAlphaKinematicsStep(props.angOmega0, props.angAlpha0, props.angJerk, ti);
        maxAbsW = Math.max(maxAbsW, Math.abs(st.omega) * 1.15);
      }

      // Zero axis
      ctx.strokeStyle = '#94A3B8';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(gx0, c1Mid);
      ctx.lineTo(gx1, c1Mid);
      ctx.stroke();

      // Shaded area up to t
      ctx.fillStyle = 'rgba(5, 150, 105, 0.16)';
      ctx.beginPath();
      ctx.moveTo(gx0, c1Mid);
      const nSteps = 40;
      for (let i = 0; i <= nSteps; i++) {
        const ti = (i / nSteps) * t;
        const px = gx0 + (ti / tMax) * gw;
        const st = isConst
          ? constantAngularAccelState(0, props.angOmega0, props.angAlpha0, ti)
          : variableAlphaKinematicsStep(props.angOmega0, props.angAlpha0, props.angJerk, ti);
        const py = c1Mid - (st.omega / maxAbsW) * ((c1Bot - c1Top) * 0.43);
        ctx.lineTo(px, py);
      }
      ctx.lineTo(gx0 + (t / tMax) * gw, c1Mid);
      ctx.closePath();
      ctx.fill();

      // Full curve
      ctx.strokeStyle = '#059669';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      for (let i = 0; i <= 60; i++) {
        const ti = (i / 60) * tMax;
        const px = gx0 + (ti / tMax) * gw;
        const st = isConst
          ? constantAngularAccelState(0, props.angOmega0, props.angAlpha0, ti)
          : variableAlphaKinematicsStep(props.angOmega0, props.angAlpha0, props.angJerk, ti);
        const py = c1Mid - (st.omega / maxAbsW) * ((c1Bot - c1Top) * 0.43);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();

      const curPx = gx0 + (t / tMax) * gw;
      const curPyW = c1Mid - (cur.omega / maxAbsW) * ((c1Bot - c1Top) * 0.43);
      ctx.fillStyle = '#059669';
      ctx.beginPath();
      ctx.arc(curPx, curPyW, 4.5, 0, Math.PI * 2);
      ctx.fill();

      // Chart 2: alpha(t)
      const c2Top = h * 0.57;
      const c2Bot = h - 32;
      const c2Mid = (c2Top + c2Bot) / 2;
      ctx.fillStyle = '#F8FAFC';
      ctx.strokeStyle = '#CBD5E1';
      ctx.fillRect(gx0, c2Top, gw, c2Bot - c2Top);
      ctx.strokeRect(gx0, c2Top, gw, c2Bot - c2Top);

      let maxAbsA = 6;
      for (let i = 0; i <= 20; i++) {
        const ti = (i / 20) * tMax;
        const ai = isConst ? props.angAlpha0 : props.angAlpha0 + props.angJerk * ti;
        maxAbsA = Math.max(maxAbsA, Math.abs(ai) * 1.2);
      }
      ctx.strokeStyle = '#94A3B8';
      ctx.beginPath();
      ctx.moveTo(gx0, c2Mid);
      ctx.lineTo(gx1, c2Mid);
      ctx.stroke();

      ctx.strokeStyle = '#DC2626';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      for (let i = 0; i <= 40; i++) {
        const ti = (i / 40) * tMax;
        const ai = isConst ? props.angAlpha0 : props.angAlpha0 + props.angJerk * ti;
        const px = gx0 + (ti / tMax) * gw;
        const py = c2Mid - (ai / maxAbsA) * ((c2Bot - c2Top) * 0.40);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();

      const curPyA = c2Mid - (cur.alpha / maxAbsA) * ((c2Bot - c2Top) * 0.40);
      ctx.fillStyle = '#DC2626';
      ctx.beginPath();
      ctx.arc(curPx, curPyA, 4.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      if (props.showLabels) {
        drawTag(ctx, `ω(t) = ${formatNum(cur.omega, 1)} rad/s (area = Δθ)`, (gx0 + gx1) / 2, c1Top - 12, '#047857');
        drawTag(ctx, `α(t) = ${formatNum(cur.alpha, 1)} rad/s²`, (gx0 + gx1) / 2, c2Top - 12, '#B91C1C');
      }

      ctx.restore();
      return;
    }

    // =========================================================================
    // MODE 2: LINEAR COUPLING & GEARS (9.6 - 9.7)
    // =========================================================================
    if (props.mode === 'rotational-linear-coupling') {
      const t = props.tNow;
      if (props.couplingSubMode === 'disk') {
        const cx = w * 0.30;
        const cy = h * 0.54;
        const rMaxPx = Math.min(w * 0.22, h * 0.34) * scale;
        const rOuter = Math.max(props.cplR1 + 0.1, props.cplR2);
        const r1Px = (props.cplR1 / rOuter) * rMaxPx;
        const r2Px = (props.cplR2 / rOuter) * rMaxPx;

        const theta = props.cplOmega1 * t + 0.5 * props.cplAlpha1 * t * t;
        const omegaNow = props.cplOmega1 + props.cplAlpha1 * t;
        const p1 = pointKinematicsOnRigidBody(props.cplR1, omegaNow, props.cplAlpha1);
        const p2 = pointKinematicsOnRigidBody(props.cplR2, omegaNow, props.cplAlpha1);

        ctx.save();
        // Outer disk
        ctx.fillStyle = 'rgba(239, 246, 255, 0.65)';
        ctx.strokeStyle = '#2563EB';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.arc(cx, cy, r2Px, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Inner ring at r1
        ctx.strokeStyle = '#10B981';
        ctx.lineWidth = 1.4;
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.arc(cx, cy, r1Px, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);

        const ang = -theta;
        const ux = Math.cos(ang);
        const uy = Math.sin(ang);
        // Tangent CCW unit vector (u_theta)
        const tx = Math.sin(ang);
        const ty = -Math.cos(ang);

        const x1 = cx + r1Px * ux;
        const y1 = cy + r1Px * uy;
        const x2 = cx + r2Px * ux;
        const y2 = cy + r2Px * uy;

        // Spoke line
        ctx.strokeStyle = '#334155';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(x2, y2);
        ctx.stroke();

        // Velocity arrows (v = r * omega)
        const vScale = Math.min(55, 42 / Math.max(0.5, Math.abs(p2.vt)));
        drawArrow(ctx, x1, y1, x1 + tx * p1.vt * vScale, y1 + ty * p1.vt * vScale, '#059669', 2.4);
        drawArrow(ctx, x2, y2, x2 + tx * p2.vt * vScale, y2 + ty * p2.vt * vScale, '#2563EB', 2.8);

        // Optional acceleration components on outer point P2
        if (props.showComponents) {
          const aScale = Math.min(50, 40 / Math.max(1, p2.aTotal));
          // Centripetal inward (-ux, -uy)
          drawArrow(ctx, x2, y2, x2 - ux * p2.ac * aScale, y2 - uy * p2.ac * aScale, '#DC2626', 2.2);
          // Tangential at
          if (Math.abs(p2.at) > 0.05) {
            drawArrow(ctx, x2, y2, x2 + tx * p2.at * aScale, y2 + ty * p2.at * aScale, '#D97706', 2.2);
          }
        }

        ctx.fillStyle = '#0F172A';
        ctx.beginPath();
        ctx.arc(cx, cy, 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#059669';
        ctx.beginPath();
        ctx.arc(x1, y1, 5.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#2563EB';
        ctx.beginPath();
        ctx.arc(x2, y2, 6, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        // Right Panel: Comparison Bar Chart for v and a_total
        const px0 = w * 0.60;
        const px1 = w - 24;
        const pw = px1 - px0;
        const botY = h - 48;
        const barHMax = h - 120;

        ctx.save();
        ctx.fillStyle = '#F8FAFC';
        ctx.strokeStyle = '#E2E8F0';
        ctx.fillRect(px0, 44, pw, h - 72);
        ctx.strokeRect(px0, 44, pw, h - 72);

        const vMax = Math.max(2, Math.abs(p2.vt) * 1.2);
        const aMax = Math.max(4, p2.aTotal * 1.2);
        const bw = Math.min(34, pw * 0.14);
        const bars = [
          { label: 'v₁', val: Math.abs(p1.vt), max: vMax, color: '#10B981', unit: 'm/s' },
          { label: 'v₂', val: Math.abs(p2.vt), max: vMax, color: '#2563EB', unit: 'm/s' },
          { label: 'a₁', val: p1.aTotal, max: aMax, color: '#F59E0B', unit: 'm/s²' },
          { label: 'a₂', val: p2.aTotal, max: aMax, color: '#DC2626', unit: 'm/s²' },
        ];
        bars.forEach((b, idx) => {
          const bx = px0 + pw * (0.14 + idx * 0.22) - bw / 2;
          const bh = Math.max(3, (b.val / b.max) * barHMax);
          ctx.fillStyle = b.color;
          ctx.fillRect(bx, botY - bh, bw, bh);
          ctx.font = '600 10.5px "Plus Jakarta Sans", system-ui, sans-serif';
          ctx.textAlign = 'center';
          ctx.fillStyle = '#334155';
          ctx.fillText(b.label, bx + bw / 2, botY + 14);
          ctx.fillStyle = b.color;
          ctx.fillText(formatNum(b.val, 1), bx + bw / 2, botY - bh - 8);
        });
        ctx.restore();

        if (props.showLabels) {
          drawTag(ctx, 'Same ω, α · Linear Scales with r (9.6)', cx, 26, '#1E40AF');
          drawTag(ctx, 'Speed & Acceleration Ratio', (px0 + px1) / 2, 26, '#334155');
          drawTag(ctx, 'P₁', x1 - 12, y1 + 14, '#059669');
          drawTag(ctx, 'P₂', x2 + 12, y2 - 14, '#2563EB');
        }
      } else {
        // Gears / Belt Coupling (9.7)
        const gear = gearTrainCoupling(props.cplR1, props.cplOmega1, props.cplAlpha1, props.cplR2, props.cplGearType);
        const rMax = Math.max(props.cplR1, props.cplR2, 0.2);
        const pxPerM = (Math.min(w * 0.23, h * 0.34) / rMax) * scale;
        const r1Px = Math.max(24, props.cplR1 * pxPerM);
        const r2Px = Math.max(24, props.cplR2 * pxPerM);

        const gap = props.cplGearType === 'meshing' ? r1Px + r2Px : r1Px + r2Px + 54;
        const midX = w * 0.5;
        const cx1 = midX - gap * 0.5 + (r2Px - r1Px) * 0.2;
        const cx2 = cx1 + gap;
        const cy = h * 0.54;

        const theta1 = props.cplOmega1 * t + 0.5 * props.cplAlpha1 * t * t;
        const theta2 =
          gear.omega2 * t + 0.5 * gear.alpha2 * t * t;

        ctx.save();
        // Open belt outline when belt mode
        if (props.cplGearType === 'belt') {
          ctx.strokeStyle = '#334155';
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.moveTo(cx1, cy - r1Px);
          ctx.lineTo(cx2, cy - r2Px);
          ctx.moveTo(cx1, cy + r1Px);
          ctx.lineTo(cx2, cy + r2Px);
          ctx.stroke();
        }

        // Gear 1
        ctx.fillStyle = '#EFF6FF';
        ctx.strokeStyle = '#2563EB';
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.arc(cx1, cy, r1Px, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        for (let k = 0; k < 4; k++) {
          const a = -(theta1 + (k * Math.PI) / 2);
          ctx.strokeStyle = k === 0 ? '#1D4ED8' : '#93C5FD';
          ctx.lineWidth = k === 0 ? 3 : 1.5;
          ctx.beginPath();
          ctx.moveTo(cx1, cy);
          ctx.lineTo(cx1 + r1Px * Math.cos(a), cy + r1Px * Math.sin(a));
          ctx.stroke();
        }

        // Gear 2
        ctx.fillStyle = '#FEF2F2';
        ctx.strokeStyle = '#DC2626';
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.arc(cx2, cy, r2Px, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        for (let k = 0; k < 4; k++) {
          const a = -(theta2 + (k * Math.PI) / 2);
          ctx.strokeStyle = k === 0 ? '#B91C1C' : '#FCA5A5';
          ctx.lineWidth = k === 0 ? 3 : 1.5;
          ctx.beginPath();
          ctx.moveTo(cx2, cy);
          ctx.lineTo(cx2 + r2Px * Math.cos(a), cy + r2Px * Math.sin(a));
          ctx.stroke();
        }

        // Spin direction arrows
        if (Math.abs(props.cplOmega1) > 0.05) {
          drawCurvedSpinArrow(ctx, cx1, cy, r1Px + 12, props.cplOmega1 >= 0, '#2563EB', 20, 60);
        }
        if (Math.abs(gear.omega2) > 0.05) {
          drawCurvedSpinArrow(ctx, cx2, cy, r2Px + 12, gear.omega2 >= 0, '#DC2626', 20, 60);
        }

        // Contact / Belt rim speed vector
        const vLen = Math.min(52, Math.max(20, Math.abs(gear.vRim) * 14));
        const vSign = gear.vRim >= 0 ? -1 : 1; // top/pitch tangent
        if (props.cplGearType === 'meshing') {
          drawArrow(ctx, cx1 + r1Px, cy, cx1 + r1Px, cy + vSign * vLen, '#059669', 2.8);
        } else {
          drawArrow(ctx, (cx1 + cx2) / 2 - 20, cy - (r1Px + r2Px) / 2, (cx1 + cx2) / 2 + 24, cy - (r1Px + r2Px) / 2, '#059669', 2.8);
        }
        ctx.restore();

        if (props.showLabels) {
          drawTag(
            ctx,
            props.cplGearType === 'meshing' ? 'Meshing Gears: Opposite Spin · Equal Rim Speed' : 'Belt Drive: Same Spin · Equal Belt Speed',
            w / 2,
            26,
            '#0F172A',
          );
          drawTag(ctx, `ω₁ = ${formatNum(props.cplOmega1, 1)} rad/s`, cx1, cy + r1Px + 24, '#2563EB');
          drawTag(ctx, `ω₂ = ${formatNum(gear.omega2, 1)} rad/s`, cx2, cy + r2Px + 24, '#DC2626');
          drawTag(ctx, `v_rim = ${formatNum(Math.abs(gear.vRim), 2)} m/s`, w / 2, h - 22, '#059669');
        }
      }

      ctx.restore();
      return;
    }

    // =========================================================================
    // MODE 3: ROLLING MOTION — PURE & SLIPPING (9.8 - 9.10)
    // =========================================================================
    if (props.mode === 'rotational-rolling-motion') {
      if (props.rollingSubMode === 'rolling') {
        const res = rollingWheelKinematics(props.rollRadius, props.rollVCm, props.rollOmega);
        const Rpx = Math.min(68, Math.max(38, props.rollRadius * 110)) * scale;
        const roadY = h * 0.68;
        const cy = roadY - Rpx;

        // Animated horizontal sweep wrapped cleanly inside [85, w-85]
        const span = Math.max(120, w - 190);
        const rawShift = res.vCm * props.tNow * 24;
        const cx = 95 + (((rawShift % span) + span) % span);
        const thetaCw = res.omega * props.tNow;

        // Road surface
        ctx.save();
        ctx.strokeStyle = '#334155';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(28, roadY);
        ctx.lineTo(w - 28, roadY);
        ctx.stroke();

        // Cycloid trace of rim point (projected backward over recent 1.8s)
        if (props.showComponents) {
          ctx.strokeStyle = 'rgba(217, 119, 6, 0.55)';
          ctx.lineWidth = 1.8;
          ctx.setLineDash([4, 3]);
          ctx.beginPath();
          for (let i = 0; i <= 50; i++) {
            const dtBack = (i / 50) * 1.8;
            const pastT = Math.max(0, props.tNow - dtBack);
            const pastShift = res.vCm * pastT * 24;
            const pastCx = cx - (rawShift - pastShift);
            const pastAng = res.omega * pastT;
            const px = pastCx + Rpx * Math.sin(pastAng);
            const py = cy + Rpx * Math.cos(pastAng);
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          ctx.stroke();
          ctx.setLineDash([]);
        }

        // Wheel body & spokes
        ctx.fillStyle = 'rgba(239, 246, 255, 0.72)';
        ctx.strokeStyle = '#1E293B';
        ctx.lineWidth = 2.8;
        ctx.beginPath();
        ctx.arc(cx, cy, Rpx, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        for (let k = 0; k < 4; k++) {
          const a = thetaCw + (k * Math.PI) / 2;
          ctx.strokeStyle = k === 0 ? '#D97706' : '#CBD5E1';
          ctx.lineWidth = k === 0 ? 2.6 : 1.5;
          ctx.beginPath();
          ctx.moveTo(cx, cy);
          ctx.lineTo(cx + Rpx * Math.sin(a), cy + Rpx * Math.cos(a));
          ctx.stroke();
        }

        // Velocity arrows at top, axle, front, bottom
        const arrowScale = Math.min(18, 80 / Math.max(4, Math.abs(res.vTop), Math.abs(res.vCm), 1));
        drawArrow(ctx, cx, cy - Rpx, cx + res.vTop * arrowScale, cy - Rpx, '#2563EB', 2.8);
        drawArrow(ctx, cx, cy, cx + res.vAxle * arrowScale, cy, '#059669', 2.6);
        const frontV = res.sampleRimVelocity(Math.PI / 2);
        drawArrow(ctx, cx + Rpx, cy, cx + Rpx + frontV.vx * arrowScale, cy - frontV.vy * arrowScale, '#D97706', 2.2);

        if (Math.abs(res.vBottom) > 0.08) {
          drawArrow(ctx, cx, roadY, cx + res.vBottom * arrowScale, roadY, '#DC2626', 2.8);
        }
        ctx.fillStyle = '#DC2626';
        ctx.beginPath();
        ctx.arc(cx, roadY, 5, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        if (props.showLabels) {
          const headerText = res.isPureRolling
            ? 'Pure Rolling (vcm = ωR · Contact v = 0)'
            : res.slipStatus === 'skidding-forward'
              ? 'Forward Skid (vcm > ωR · Contact slips forward)'
              : 'Spinning Out (ωR > vcm · Contact slips backward)';
          const headerColor = res.isPureRolling ? '#059669' : '#DC2626';
          drawTag(ctx, headerText, w / 2, 26, headerColor);
          drawTag(ctx, `v_top = ${formatNum(res.vTop, 1)} m/s`, cx + res.vTop * arrowScale + 8, cy - Rpx - 14, '#1D4ED8', 'left');
          drawTag(ctx, `vcm = ${formatNum(res.vAxle, 1)} m/s`, cx + res.vAxle * arrowScale + 8, cy - 12, '#059669', 'left');
          drawTag(ctx, `v_bot = ${formatNum(res.vBottom, 1)} m/s`, cx, roadY + 20, '#DC2626');
        }
      } else {
        // Slipping -> Pure Rolling Evolution (9.10)
        const g = 9.81;
        const maxPlotT = 3.2;
        const t = Math.min(maxPlotT, props.tNow);
        const st = rollingWithSlippingEvolution(props.rollRadius, props.slipV0, props.slipOmega0, props.slipMuK, g, t, 0.5);

        // Left: animated wheel + friction arrow at contact
        const roadY = h * 0.64;
        const Rpx = 46 * scale;
        const wheelZoneW = w * 0.48;
        const cx = 56 + ((st.xCm * 14) % Math.max(100, wheelZoneW - 110));
        const cy = roadY - Rpx;

        ctx.save();
        ctx.strokeStyle = '#334155';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(24, roadY);
        ctx.lineTo(wheelZoneW, roadY);
        ctx.stroke();

        ctx.fillStyle = st.isSlipping ? '#FFFBEB' : '#ECFDF5';
        ctx.strokeStyle = st.isSlipping ? '#D97706' : '#059669';
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.arc(cx, cy, Rpx, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        for (let k = 0; k < 4; k++) {
          const a = st.thetaCw + (k * Math.PI) / 2;
          ctx.strokeStyle = k === 0 ? '#0F172A' : '#CBD5E1';
          ctx.lineWidth = k === 0 ? 2.6 : 1.4;
          ctx.beginPath();
          ctx.moveTo(cx, cy);
          ctx.lineTo(cx + Rpx * Math.sin(a), cy + Rpx * Math.cos(a));
          ctx.stroke();
        }
        if (st.frictionDir !== 0) {
          drawArrow(ctx, cx, roadY + 6, cx + st.frictionDir * 44, roadY + 6, '#DC2626', 2.8);
          if (props.showLabels) {
            drawTag(ctx, 'fk', cx + st.frictionDir * 22, roadY + 22, '#DC2626');
          }
        }
        ctx.restore();

        // Right: v_cm(t) and omega(t)*R convergence plot
        const gx0 = w * 0.55;
        const gx1 = w - 22;
        const gyTop = 48;
        const gyBot = h - 42;
        const gw = gx1 - gx0;
        const gh = gyBot - gyTop;
        const vMax = Math.max(12, Math.abs(props.slipV0), Math.abs(props.slipOmega0 * props.rollRadius)) * 1.15;

        ctx.save();
        ctx.fillStyle = '#F8FAFC';
        ctx.strokeStyle = '#CBD5E1';
        ctx.fillRect(gx0, gyTop, gw, gh);
        ctx.strokeRect(gx0, gyTop, gw, gh);

        const plotTMax = Math.max(maxPlotT, st.tStar * 1.35);
        // v_cm curve
        ctx.strokeStyle = '#2563EB';
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        for (let i = 0; i <= 48; i++) {
          const ti = (i / 48) * plotTMax;
          const si = rollingWithSlippingEvolution(props.rollRadius, props.slipV0, props.slipOmega0, props.slipMuK, g, ti, 0.5);
          const px = gx0 + (ti / plotTMax) * gw;
          const py = gyBot - (Math.max(0, si.vCm) / vMax) * gh;
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.stroke();

        // omega*R curve
        ctx.strokeStyle = '#059669';
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        for (let i = 0; i <= 48; i++) {
          const ti = (i / 48) * plotTMax;
          const si = rollingWithSlippingEvolution(props.rollRadius, props.slipV0, props.slipOmega0, props.slipMuK, g, ti, 0.5);
          const px = gx0 + (ti / plotTMax) * gw;
          const py = gyBot - (Math.max(0, si.omegaR) / vMax) * gh;
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.stroke();

        // t* vertical dashed line
        if (st.tStar > 0.02 && st.tStar <= plotTMax) {
          const tStarX = gx0 + (st.tStar / plotTMax) * gw;
          const vStarY = gyBot - (st.vStar / vMax) * gh;
          ctx.strokeStyle = '#DC2626';
          ctx.lineWidth = 1.6;
          ctx.setLineDash([4, 3]);
          ctx.beginPath();
          ctx.moveTo(tStarX, gyTop);
          ctx.lineTo(tStarX, gyBot);
          ctx.stroke();
          ctx.setLineDash([]);
          ctx.fillStyle = '#DC2626';
          ctx.beginPath();
          ctx.arc(tStarX, vStarY, 4.5, 0, Math.PI * 2);
          ctx.fill();
        }

        // Current time dots
        const tPx = gx0 + (Math.min(t, plotTMax) / plotTMax) * gw;
        ctx.fillStyle = '#2563EB';
        ctx.beginPath();
        ctx.arc(tPx, gyBot - (Math.max(0, st.vCm) / vMax) * gh, 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#059669';
        ctx.beginPath();
        ctx.arc(tPx, gyBot - (Math.max(0, st.omegaR) / vMax) * gh, 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        if (props.showLabels) {
          drawTag(
            ctx,
            st.isSlipping ? `Slipping Phase (t < t* = ${formatNum(st.tStar, 2)} s)` : `Pure Rolling Locked (v* = ${formatNum(st.vStar, 2)} m/s)`,
            wheelZoneW / 2,
            26,
            st.isSlipping ? '#D97706' : '#059669',
          );
          drawTag(ctx, 'vcm(t) [blue] vs ω(t)R [green]', (gx0 + gx1) / 2, 26, '#0F172A');
        }
      }

      ctx.restore();
      return;
    }

    // =========================================================================
    // MODE 4: RELATIVE ROTATIONAL MOTION (9.11)
    // =========================================================================
    const t = props.tNow;
    const rel = relativeRotationalState(props.relOmegaA, props.relOmegaB, 1.0, t);

    if (props.relSubMode === 'arms') {
      // Left: Lab Frame (both Frame A and Body B rotating)
      const cx1 = w * 0.28;
      const cy = h * 0.54;
      const R = Math.min(w * 0.19, h * 0.30) * scale;

      // Right: Frame A Co-Rotating View (Frame A fixed at +x, Body B moves at omegaB - omegaA)
      const cx2 = w * 0.72;

      const drawDial = (cx: number, angA: number, angB: number, title: string) => {
        ctx.save();
        ctx.fillStyle = '#F8FAFC';
        ctx.strokeStyle = '#CBD5E1';
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.arc(cx, cy, R, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Arm A (Frame)
        const ax = cx + R * 0.86 * Math.cos(-angA);
        const ay = cy + R * 0.86 * Math.sin(-angA);
        drawArrow(ctx, cx, cy, ax, ay, '#2563EB', 2.8);

        // Arm B (Target)
        const bx = cx + R * 0.94 * Math.cos(-angB);
        const by = cy + R * 0.94 * Math.sin(-angB);
        drawArrow(ctx, cx, cy, bx, by, '#DC2626', 2.8);

        ctx.fillStyle = '#0F172A';
        ctx.beginPath();
        ctx.arc(cx, cy, 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        if (props.showLabels) {
          drawTag(ctx, title, cx, 26, '#0F172A');
          drawTag(ctx, 'A', ax + 10 * Math.cos(-angA), ay + 10 * Math.sin(-angA), '#2563EB');
          drawTag(ctx, 'B', bx + 10 * Math.cos(-angB), by + 10 * Math.sin(-angB), '#DC2626');
        }
      };

      drawDial(cx1, rel.thetaA, rel.thetaB, 'Lab Frame (θA & θB)');
      drawDial(cx2, 0, rel.deltaThetaRel, 'Frame A View (A Fixed)');

      if (props.showLabels) {
        drawTag(ctx, `ωB/A = ωB − ωA = ${formatNum(rel.omegaRelBtoA, 2)} rad/s`, w / 2, h - 24, '#059669');
      }
    } else {
      // Turntable Bug: Lab spiral vs Rotating Frame straight spoke
      const cx1 = w * 0.28;
      const cx2 = w * 0.72;
      const cy = h * 0.54;
      const R = Math.min(w * 0.19, h * 0.30) * scale;
      const tNorm = (t % 3.0) / 3.0;
      const rNow = Math.min(R * 0.92, 10 + tNorm * (R * 0.85));

      const drawTable = (cx: number, rotateSpoke: boolean, title: string) => {
        ctx.save();
        ctx.fillStyle = '#EFF6FF';
        ctx.strokeStyle = '#2563EB';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(cx, cy, R, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        const spokeAng = rotateSpoke ? -props.relOmegaA * (t % 3.0) : 0;
        // Trace path up to t%3.0
        ctx.strokeStyle = '#059669';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        for (let i = 0; i <= 40; i++) {
          const frac = (i / 40) * tNorm;
          const ti = frac * 3.0;
          const ri = Math.min(R * 0.92, 10 + frac * (R * 0.85));
          const ai = rotateSpoke ? -props.relOmegaA * ti : 0;
          const px = cx + ri * Math.cos(ai);
          const py = cy + ri * Math.sin(ai);
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.stroke();

        // Spoke line
        ctx.strokeStyle = '#94A3B8';
        ctx.lineWidth = 1.4;
        ctx.setLineDash([4, 3]);
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + R * Math.cos(spokeAng), cy + R * Math.sin(spokeAng));
        ctx.stroke();
        ctx.setLineDash([]);

        // Puck/bug
        const bx = cx + rNow * Math.cos(spokeAng);
        const by = cy + rNow * Math.sin(spokeAng);
        ctx.fillStyle = '#DC2626';
        ctx.beginPath();
        ctx.arc(bx, by, 6, 0, Math.PI * 2);
        ctx.fill();

        // Velocity arrow
        const vrPx = props.relRadialSpeed * 18;
        const vx = vrPx * Math.cos(spokeAng) + (rotateSpoke ? props.relOmegaA * (rNow / R) * 28 * Math.sin(spokeAng) : 0);
        const vy = vrPx * Math.sin(spokeAng) - (rotateSpoke ? props.relOmegaA * (rNow / R) * 28 * Math.cos(spokeAng) : 0);
        drawArrow(ctx, bx, by, bx + vx, by + vy, '#0F172A', 2.4);
        ctx.restore();

        if (props.showLabels) {
          drawTag(ctx, title, cx, 26, '#0F172A');
        }
      };

      drawTable(cx1, true, 'Lab Frame (Curved Spiral Path)');
      drawTable(cx2, false, 'Rotating Table Frame (Straight Spoke)');
      if (props.showLabels) {
        drawTag(ctx, 'v_lab = v_rot + ω_frame × r', w / 2, h - 24, '#1D4ED8');
      }
    }

    ctx.restore();
  }, [props, size]);

  return (
    <div ref={containerRef} className="w-full">
      <canvas
        ref={canvasRef}
        style={{ width: size.width, height: size.height }}
        className="w-full rounded-xl border border-slate-200 bg-white block"
        role="img"
        aria-label={props.ariaLabel}
      />
    </div>
  );
}
