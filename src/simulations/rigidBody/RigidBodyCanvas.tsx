import { useEffect, useRef, useState } from 'react';
import {
  compoundPendulumRodPlusBob,
  generalRigidBodyKineticEnergy,
  gyroscopePrecession,
  intermediateAxisGrowthRate,
  rollingInclineDynamics,
  simulateTorqueFreeEuler,
  stepEulerRK4,
  symmetricTopNutationCurve,
  torsionalPendulumDynamics,
  uniformRodPhysicalPendulum,
  type RollingShapeId,
} from '../../services/physics/rigidBodyMath';
import { formatNum } from '../../services/physics/vectorMath';
import type { Vector3D } from '../../types/physics';

export type RigidBodyCanvasMode =
  | 'rb-translation-rolling'
  | 'rb-pendulums'
  | 'rb-gyroscope-top'
  | 'rb-euler-dzhanibekov';

interface RigidBodyCanvasProps {
  mode: RigidBodyCanvasMode;
  tNow: number;
  // Mode 1: Translation, König KE & Rolling Incline
  rollSubMode: 'rolling-incline' | 'translation-rotation';
  rollShape: RollingShapeId;
  rollMass: number;
  rollRadius: number;
  inclineDeg: number;
  muStatic: number;
  vCm: number;
  // Mode 2: Pendulums
  pendSubMode: 'physical-compound' | 'torsional';
  pendKind: 'uniform-rod' | 'rod-bob';
  pendLength: number;
  pendOffsetD: number;
  bobMassRatio: number;
  torsionKappa: number;
  torsionInertia: number;
  torsionAmpDeg: number;
  hasTestRing: boolean;
  // Mode 3: Gyroscope & Nutation
  gyroMass: number;
  gyroPivotD: number;
  gyroSpinOmega: number;
  gyroTiltDeg: number;
  nutationAmpDeg: number;
  // Mode 4: Euler Equations & Dzhanibekov Flip
  eulerPreset: 'minor-stable' | 'intermediate-flip' | 'major-stable' | 'symmetric-top';
  inertia1: number;
  inertia2: number;
  inertia3: number;
  spinRate: number;
  perturbation: number;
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
  lineWidth = 2.4,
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
  bg = 'rgba(255,255,255,0.92)',
  font = '600 10.5px "Plus Jakarta Sans", system-ui, sans-serif',
  align: CanvasTextAlign = 'left',
) {
  ctx.save();
  ctx.font = font;
  const metrics = ctx.measureText(text);
  const pw = metrics.width + 10;
  const ph = 18;
  let bx = x;
  if (align === 'center') bx = x - pw / 2;
  else if (align === 'right') bx = x - pw;
  const by = y - 13;
  ctx.fillStyle = bg;
  ctx.strokeStyle = 'rgba(148,163,184,0.45)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.roundRect(bx, by, pw, ph, 4);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = color;
  ctx.textAlign = 'left';
  ctx.fillText(text, bx + 5, y);
  ctx.restore();
}

function projectIso(
  v: Vector3D,
  cx: number,
  cy: number,
  scale: number,
  yaw: number,
  pitch: number,
): { x: number; y: number; depth: number } {
  const cyaw = Math.cos(yaw);
  const syaw = Math.sin(yaw);
  const cpitch = Math.cos(pitch);
  const spitch = Math.sin(pitch);

  const x1 = v.x * cyaw - v.y * syaw;
  const y1 = v.x * syaw + v.y * cyaw;
  const z1 = v.z;

  const y2 = y1 * cpitch - z1 * spitch;
  const z2 = y1 * spitch + z1 * cpitch;

  return {
    x: cx + x1 * scale,
    y: cy - z2 * scale,
    depth: y2,
  };
}

function rotateMatVec(m: number[][], v: Vector3D): Vector3D {
  return {
    x: m[0][0] * v.x + m[0][1] * v.y + m[0][2] * v.z,
    y: m[1][0] * v.x + m[1][1] * v.y + m[1][2] * v.z,
    z: m[2][0] * v.x + m[2][1] * v.y + m[2][2] * v.z,
  };
}

function stepOrientationMatrix(R: number[][], wBody: Vector3D, dt: number): number[][] {
  // Compute world-frame angular velocity omega_world = R * wBody, then rotate columns by small Rodrigues rotation
  const wWorld = rotateMatVec(R, wBody);
  const mag = Math.hypot(wWorld.x, wWorld.y, wWorld.z);
  const angle = mag * dt;
  if (angle < 1e-8) return R;

  const ux = wWorld.x / mag;
  const uy = wWorld.y / mag;
  const uz = wWorld.z / mag;
  const c = Math.cos(angle);
  const s = Math.sin(angle);
  const t = 1 - c;

  const rot = [
    [t * ux * ux + c, t * ux * uy - s * uz, t * ux * uz + s * uy],
    [t * ux * uy + s * uz, t * uy * uy + c, t * uy * uz - s * ux],
    [t * ux * uz - s * uy, t * uy * uz + s * ux, t * uz * uz + c],
  ];

  const next: number[][] = [
    [0, 0, 0],
    [0, 0, 0],
    [0, 0, 0],
  ];
  for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 3; j++) {
      next[i][j] = rot[i][0] * R[0][j] + rot[i][1] * R[1][j] + rot[i][2] * R[2][j];
    }
  }
  return next;
}

export function RigidBodyCanvas(props: RigidBodyCanvasProps) {
  const {
    mode,
    tNow,
    rollSubMode,
    rollShape,
    rollMass,
    rollRadius,
    inclineDeg,
    muStatic,
    vCm,
    pendSubMode,
    pendKind,
    pendLength,
    pendOffsetD,
    bobMassRatio,
    torsionKappa,
    torsionInertia,
    torsionAmpDeg,
    hasTestRing,
    gyroMass,
    gyroPivotD,
    gyroSpinOmega,
    gyroTiltDeg,
    nutationAmpDeg,
    eulerPreset,
    inertia1,
    inertia2,
    inertia3,
    spinRate,
    perturbation,
    showGrid,
    showAxisLabels,
    showLabels,
    showComponents,
    zoom,
    ariaLabel,
  } = props;

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [size, setSize] = useState({ w: 620, h: 430 });
  const [yaw, setYaw] = useState(0.55);
  const [pitch, setPitch] = useState(0.38);
  const dragRef = useRef<{ active: boolean; x: number; y: number }>({ active: false, x: 0, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ro = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = Math.max(320, Math.round(entry.contentRect.width));
        const h = Math.max(320, Math.round(entry.contentRect.height));
        setSize({ w, h });
      }
    });
    if (canvas.parentElement) ro.observe(canvas.parentElement);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = window.devicePixelRatio || 1;
    canvas.width = size.w * dpr;
    canvas.height = size.h * dpr;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const W = size.w;
    const H = size.h;
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, W, H);

    if (showGrid) {
      ctx.save();
      ctx.strokeStyle = '#F1F5F9';
      ctx.lineWidth = 1;
      for (let x = 24; x < W; x += 24) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, H);
        ctx.stroke();
      }
      for (let y = 24; y < H; y += 24) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(W, y);
        ctx.stroke();
      }
      ctx.restore();
    }

    // ------------------------------------------------------------------
    // MODE 1: TRANSLATION, KONIG KINETIC ENERGY & ROLLING INCLINE
    // ------------------------------------------------------------------
    if (mode === 'rb-translation-rolling') {
      if (rollSubMode === 'rolling-incline') {
        const dyn = rollingInclineDynamics(rollShape, rollMass, rollRadius, inclineDeg, muStatic);
        const thetaRad = (inclineDeg * Math.PI) / 180;
        const rampW = W * 0.62;
        const xLeft = 34;
        const yBot = H - 54;
        const rampH = Math.min(H - 135, rampW * Math.tan(thetaRad));
        const effAngle = Math.atan2(rampH, rampW);

        // Ramp triangle
        ctx.save();
        ctx.fillStyle = '#F8FAFC';
        ctx.strokeStyle = '#64748B';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(xLeft, yBot);
        ctx.lineTo(xLeft + rampW, yBot);
        ctx.lineTo(xLeft, yBot - rampH);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();

        // Body sliding/rolling position along ramp
        const rampLen = Math.hypot(rampW, rampH);
        const sMeters = Math.min(3.0, 0.5 * dyn.aCmActual * tNow * tNow);
        const sFrac = Math.min(0.86, 0.14 + (sMeters / 3.0) * 0.72);
        const cxSurface = xLeft + sFrac * rampW;
        const cySurface = yBot - rampH + sFrac * rampH;
        const wheelR = Math.max(20, Math.min(34, 26 * zoom));
        const nx = Math.sin(effAngle);
        const ny = -Math.cos(effAngle);
        const wx = cxSurface + nx * wheelR;
        const wy = cySurface + ny * wheelR;
        const spinTheta = 0.5 * dyn.alphaActual * tNow * tNow;

        // Draw rolling shape
        ctx.save();
        ctx.translate(wx, wy);
        ctx.rotate(spinTheta);
        if (rollShape === 'ring') {
          ctx.strokeStyle = '#2563EB';
          ctx.lineWidth = 6;
          ctx.beginPath();
          ctx.arc(0, 0, wheelR - 3, 0, Math.PI * 2);
          ctx.stroke();
        } else if (rollShape === 'spherical-shell') {
          ctx.fillStyle = '#FEF3C7';
          ctx.strokeStyle = '#D97706';
          ctx.lineWidth = 4;
          ctx.beginPath();
          ctx.arc(0, 0, wheelR, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        } else {
          ctx.fillStyle = rollShape === 'solid-sphere' ? '#DBEAFE' : '#DCFCE7';
          ctx.strokeStyle = rollShape === 'solid-sphere' ? '#2563EB' : '#059669';
          ctx.lineWidth = 2.4;
          ctx.beginPath();
          ctx.arc(0, 0, wheelR, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        }
        // Spoke marker
        ctx.strokeStyle = '#0F172A';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(-wheelR * 0.7, 0);
        ctx.lineTo(wheelR * 0.7, 0);
        ctx.moveTo(0, -wheelR * 0.7);
        ctx.lineTo(0, wheelR * 0.7);
        ctx.stroke();
        ctx.restore();

        // FBD arrows on wheel
        const tx = Math.cos(effAngle);
        const ty = Math.sin(effAngle);
        drawArrow(ctx, wx, wy, wx, wy + 52, '#0F172A', 2.2);
        drawArrow(ctx, cxSurface, cySurface, cxSurface - tx * 34, cySurface - ty * 34, '#DC2626', 2.4);
        drawArrow(ctx, cxSurface, cySurface, cxSurface + nx * 40, cySurface + ny * 40, '#059669', 2.0);
        if (showLabels) {
          drawTag(ctx, 'Mg', wx + 6, wy + 44, '#0F172A');
          drawTag(ctx, dyn.isPureRolling ? 'f_s' : 'f_k (slip!)', cxSurface - tx * 36, cySurface - ty * 36 - 8, '#DC2626', 'rgba(255,255,255,0.92)', '600 10px sans-serif', 'right');
        }

        // Right-side analytical card (wide enough so no text clips)
        const cardW = Math.min(220, Math.round(W * 0.36));
        const cardX = W - cardW - 14;
        const cardY = 16;
        const cardH = 192;
        ctx.save();
        ctx.fillStyle = '#F8FAFC';
        ctx.strokeStyle = '#CBD5E1';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.roundRect(cardX, cardY, cardW, cardH, 10);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#0F172A';
        ctx.font = '700 11px "Plus Jakarta Sans", sans-serif';
        ctx.fillText('Incline Rolling Metrics', cardX + 12, cardY + 22);

        ctx.font = '600 10.5px "JetBrains Mono", monospace';
        ctx.fillStyle = dyn.isPureRolling ? '#047857' : '#B91C1C';
        ctx.fillText(dyn.isPureRolling ? 'STATUS: PURE ROLLING' : 'STATUS: SLIPPING!', cardX + 12, cardY + 42);

        ctx.fillStyle = '#334155';
        ctx.fillText(`c = I_CM/(MR²) = ${formatNum(dyn.shapeFactor, 3)}`, cardX + 12, cardY + 64);
        ctx.fillText(`a_CM = ${formatNum(dyn.aCmActual, 2)} m/s²`, cardX + 12, cardY + 84);
        ctx.fillText(`μ_crit = ${formatNum(dyn.muCritical, 3)}`, cardX + 12, cardY + 104);
        ctx.fillText(`μ_s = ${formatNum(muStatic, 2)}`, cardX + 12, cardY + 124);

        // Energy split bar
        const barW = cardW - 24;
        const rotFrac = dyn.kRotFraction;
        ctx.fillStyle = '#475569';
        ctx.font = '600 10px sans-serif';
        ctx.fillText('Pure-Roll Energy Split:', cardX + 12, cardY + 146);
        ctx.fillStyle = '#2563EB';
        ctx.fillRect(cardX + 12, cardY + 154, barW * (1 - rotFrac), 14);
        ctx.fillStyle = '#059669';
        ctx.fillRect(cardX + 12 + barW * (1 - rotFrac), cardY + 154, barW * rotFrac, 14);
        ctx.fillStyle = '#1E40AF';
        ctx.fillText(`Trans ${formatNum((1 - rotFrac) * 100, 0)}%`, cardX + 12, cardY + 182);
        ctx.fillStyle = '#047857';
        ctx.textAlign = 'right';
        ctx.fillText(`Rot ${formatNum(rotFrac * 100, 0)}%`, cardX + cardW - 12, cardY + 182);
        ctx.restore();
      } else {
        // Submode B: Translation + Rotation = Rolling Wheel & Instantaneous Center
        const wheelR = Math.min(76, Math.round(Math.min(W, H) * 0.21)) * zoom;
        const groundY = H - 78;
        const omega = vCm / Math.max(0.1, rollRadius);
        const c = rollShape === 'solid-sphere' ? 0.4 : rollShape === 'disk' ? 0.5 : rollShape === 'spherical-shell' ? 2 / 3 : 1.0;
        const iCm = c * rollMass * rollRadius * rollRadius;
        const ke = generalRigidBodyKineticEnergy(rollMass, vCm, iCm, omega);

        const cx = ((W * 0.22 + (vCm * 24 * tNow) % (W * 0.46)));
        const cy = groundY - wheelR;
        const angle = omega * tNow;

        ctx.save();
        ctx.strokeStyle = '#64748B';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(24, groundY);
        ctx.lineTo(W - 24, groundY);
        ctx.stroke();

        // Wheel body
        ctx.translate(cx, cy);
        ctx.rotate(angle);
        ctx.fillStyle = '#EFF6FF';
        ctx.strokeStyle = '#2563EB';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(0, 0, wheelR, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        for (let k = 0; k < 6; k++) {
          const a = (k * Math.PI) / 3;
          ctx.strokeStyle = k === 0 ? '#DC2626' : '#94A3B8';
          ctx.lineWidth = k === 0 ? 2.4 : 1.4;
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.lineTo(Math.cos(a) * wheelR, Math.sin(a) * wheelR);
          ctx.stroke();
        }
        ctx.restore();

        // Velocity arrows at top, center, and IC bottom
        const arrowLen = Math.min(96, 22 + vCm * 7.5);
        drawArrow(ctx, cx, cy, cx + arrowLen, cy, '#2563EB', 2.6);
        drawArrow(ctx, cx, cy - wheelR, cx + 2 * arrowLen, cy - wheelR, '#059669', 2.8);
        ctx.fillStyle = '#DC2626';
        ctx.beginPath();
        ctx.arc(cx, groundY, 5.5, 0, Math.PI * 2);
        ctx.fill();

        if (showLabels) {
          drawTag(ctx, `v_top = ${formatNum(2 * vCm, 1)} m/s`, cx, cy - wheelR - 14, '#047857', 'rgba(255,255,255,0.92)', '600 10.5px sans-serif', 'center');
          drawTag(ctx, `v_CM = ${formatNum(vCm, 1)} m/s`, cx + arrowLen + 8, cy + 4, '#1D4ED8');
          drawTag(ctx, 'IC (v_contact = 0)', cx, groundY + 22, '#DC2626', 'rgba(255,255,255,0.92)', '600 10.5px sans-serif', 'center');
        }

        // Top info strip for Konig Energy
        const boxW = Math.min(W - 36, 440);
        ctx.save();
        ctx.fillStyle = '#F8FAFC';
        ctx.strokeStyle = '#CBD5E1';
        ctx.beginPath();
        ctx.roundRect(18, 16, boxW, 56, 8);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#0F172A';
        ctx.font = '700 11px "Plus Jakarta Sans", sans-serif';
        ctx.fillText("König's Theorem: K = ½Mv_CM² + ½I_CMω² = ½I_ICω²", 28, 36);
        ctx.font = '600 10.5px "JetBrains Mono", monospace';
        ctx.fillStyle = '#2563EB';
        ctx.fillText(`K_trans = ${formatNum(ke.kTrans, 1)} J`, 28, 56);
        ctx.fillStyle = '#059669';
        ctx.fillText(`K_rot = ${formatNum(ke.kRot, 1)} J (${formatNum(ke.rotSharePct, 0)}%)`, 190, 56);
        ctx.restore();
      }
      return;
    }

    // ------------------------------------------------------------------
    // MODE 2: PHYSICAL, COMPOUND & TORSIONAL PENDULUMS
    // ------------------------------------------------------------------
    if (mode === 'rb-pendulums') {
      if (pendSubMode === 'physical-compound') {
        const rodMass = 2.0;
        const bobMass = pendKind === 'rod-bob' ? rodMass * bobMassRatio : 0;
        const bobR = 0.1;
        const resRod = uniformRodPhysicalPendulum(rodMass, pendLength, pendOffsetD);
        const pivotFromTop = Math.max(0, 0.5 * pendLength - pendOffsetD);
        const resComp = compoundPendulumRodPlusBob(rodMass, pendLength, bobMass, bobR, pivotFromTop);
        const period = pendKind === 'uniform-rod' ? resRod.period : resComp.period;
        const eqLen = pendKind === 'uniform-rod' ? resRod.equivalentLength : resComp.equivalentLength;
        const omegaN = Number.isFinite(period) ? (2 * Math.PI) / period : 0;
        const theta = 0.28 * Math.cos(omegaN * tNow);

        // Left half: swinging rigid pendulum
        const pivX = Math.round(W * 0.26);
        const pivY = 66;
        const pxPerM = Math.min(130, (H - 135) / Math.max(1.2, pendLength)) * zoom;

        ctx.save();
        ctx.strokeStyle = '#334155';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(pivX - 44, pivY);
        ctx.lineTo(pivX + 44, pivY);
        ctx.stroke();

        // Vertical reference
        ctx.strokeStyle = '#CBD5E1';
        ctx.setLineDash([4, 4]);
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(pivX, pivY);
        ctx.lineTo(pivX, pivY + pendLength * pxPerM + 20);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.translate(pivX, pivY);
        ctx.rotate(-theta);
        const topOffsetPx = -pivotFromTop * pxPerM;
        const rodLenPx = pendLength * pxPerM;

        ctx.fillStyle = '#DBEAFE';
        ctx.strokeStyle = '#2563EB';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(-7, topOffsetPx, 14, rodLenPx, 4);
        ctx.fill();
        ctx.stroke();

        if (pendKind === 'rod-bob') {
          ctx.fillStyle = '#FEF3C7';
          ctx.strokeStyle = '#D97706';
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          ctx.arc(0, topOffsetPx + rodLenPx, 16, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        }

        // Pivot dot, CM dot, Center of Oscillation L_eq dot
        ctx.fillStyle = '#0F172A';
        ctx.beginPath();
        ctx.arc(0, 0, 4.5, 0, Math.PI * 2);
        ctx.fill();

        const dCmPx = (pendKind === 'uniform-rod' ? pendOffsetD : resComp.dCmSystem) * pxPerM;
        ctx.fillStyle = '#059669';
        ctx.beginPath();
        ctx.arc(0, dCmPx, 4.5, 0, Math.PI * 2);
        ctx.fill();

        if (Number.isFinite(eqLen) && eqLen * pxPerM < rodLenPx + 40) {
          ctx.fillStyle = '#DC2626';
          ctx.beginPath();
          ctx.arc(0, eqLen * pxPerM, 4.5, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();

        if (showLabels) {
          drawTag(ctx, `T = ${Number.isFinite(period) ? formatNum(period, 3) : '∞'} s`, pivX, H - 24, '#1E40AF', 'rgba(255,255,255,0.92)', '600 10.5px sans-serif', 'center');
        }

        // Right half: T(d) curve highlighting minimum at d = k_CM and Kater conjugate
        const gx = Math.round(W * 0.49);
        const gy = 38;
        const gw = W - gx - 20;
        const gh = H - 92;
        ctx.save();
        ctx.fillStyle = '#F8FAFC';
        ctx.strokeStyle = '#CBD5E1';
        ctx.beginPath();
        ctx.roundRect(gx, gy, gw, gh, 10);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#0F172A';
        ctx.font = '700 11px "Plus Jakarta Sans", sans-serif';
        ctx.fillText('Period T(d) vs. Pivot Offset d', gx + 12, gy + 20);

        const px0 = gx + 36;
        const px1 = gx + gw - 16;
        const py0 = gy + 36;
        const py1 = gy + gh - 30;
        ctx.strokeStyle = '#94A3B8';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(px0, py0);
        ctx.lineTo(px0, py1);
        ctx.lineTo(px1, py1);
        ctx.stroke();

        const dMax = Math.max(1.2, pendLength * 0.8);
        const tMax = 4.2;
        ctx.strokeStyle = '#2563EB';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        let started = false;
        for (let i = 1; i <= 70; i++) {
          const dVal = (i / 70) * dMax;
          const pFromTop = 0.5 * pendLength - dVal;
          const pT =
            pendKind === 'uniform-rod'
              ? uniformRodPhysicalPendulum(rodMass, pendLength, dVal).period
              : compoundPendulumRodPlusBob(rodMass, pendLength, bobMass, bobR, pFromTop).period;
          if (!Number.isFinite(pT) || pT > tMax) {
            started = false;
            continue;
          }
          const cxp = px0 + (dVal / dMax) * (px1 - px0);
          const cyp = py1 - (pT / tMax) * (py1 - py0);
          if (!started) {
            ctx.moveTo(cxp, cyp);
            started = true;
          } else {
            ctx.lineTo(cxp, cyp);
          }
        }
        ctx.stroke();

        // Current d marker + horizontal line showing Kater reciprocal d2
        const curD = pendKind === 'uniform-rod' ? pendOffsetD : Math.abs(resComp.dCmSystem);
        if (Number.isFinite(period) && period <= tMax) {
          const mx = px0 + Math.min(1, curD / dMax) * (px1 - px0);
          const my = py1 - (period / tMax) * (py1 - py0);
          ctx.strokeStyle = '#D97706';
          ctx.setLineDash([4, 3]);
          ctx.beginPath();
          ctx.moveTo(px0, my);
          ctx.lineTo(px1, my);
          ctx.stroke();
          ctx.setLineDash([]);

          ctx.fillStyle = '#DC2626';
          ctx.beginPath();
          ctx.arc(mx, my, 5, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.fillStyle = '#475569';
        ctx.font = '600 9.5px sans-serif';
        ctx.fillText('d (m)', px1 - 28, py1 + 16);
        ctx.fillText(`Min T at k_CM = ${formatNum(resRod.kCm, 2)} m`, gx + 12, gy + gh - 8);
        ctx.restore();
      } else {
        // Submode B: Torsional Pendulum
        const ringInertia = hasTestRing ? 0.16 : 0;
        const totalI = torsionInertia + ringInertia;
        const dyn = torsionalPendulumDynamics(totalI, torsionKappa);
        const ampRad = (torsionAmpDeg * Math.PI) / 180;
        const thetaNow = ampRad * Math.cos(dyn.omegaN * tNow);

        // Left: Suspension wire + disk
        const cx = Math.round(W * 0.28);
        const cy = Math.round(H * 0.56);
        ctx.save();
        ctx.strokeStyle = '#334155';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(cx - 46, 36);
        ctx.lineTo(cx + 46, 36);
        ctx.stroke();

        ctx.strokeStyle = '#D97706';
        ctx.lineWidth = 3.2;
        ctx.beginPath();
        ctx.moveTo(cx, 36);
        ctx.lineTo(cx, cy - 10);
        ctx.stroke();

        // Elliptical perspective disk
        const rx = 74 * zoom;
        const ry = 28 * zoom;
        ctx.fillStyle = '#DBEAFE';
        ctx.strokeStyle = '#2563EB';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        if (hasTestRing) {
          ctx.strokeStyle = '#059669';
          ctx.lineWidth = 6;
          ctx.beginPath();
          ctx.ellipse(cx, cy - 4, rx * 0.86, ry * 0.86, 0, 0, Math.PI * 2);
          ctx.stroke();
        }

        // Reference radius & twisted radius
        ctx.strokeStyle = '#94A3B8';
        ctx.setLineDash([4, 3]);
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + rx, cy);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.strokeStyle = '#DC2626';
        ctx.lineWidth = 2.8;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + rx * Math.cos(thetaNow), cy + ry * Math.sin(thetaNow));
        ctx.stroke();

        if (showLabels) {
          drawTag(ctx, `θ = ${formatNum((thetaNow * 180) / Math.PI, 1)}°`, cx, cy + ry + 30, '#DC2626', 'rgba(255,255,255,0.92)', '600 10.5px sans-serif', 'center');
          drawTag(ctx, hasTestRing ? 'Disk + Test Ring' : 'Empty Disk', cx, cy - ry - 18, '#1E40AF', 'rgba(255,255,255,0.92)', '600 10.5px sans-serif', 'center');
        }
        ctx.restore();

        // Right: θ(t) harmonic trace & energy bars
        const gx = Math.round(W * 0.52);
        const gy = 38;
        const gw = W - gx - 20;
        const gh = H - 86;
        ctx.save();
        ctx.fillStyle = '#F8FAFC';
        ctx.strokeStyle = '#CBD5E1';
        ctx.beginPath();
        ctx.roundRect(gx, gy, gw, gh, 10);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#0F172A';
        ctx.font = '700 11px "Plus Jakarta Sans", sans-serif';
        ctx.fillText('Isochronous Twist θ(t)', gx + 12, gy + 22);

        const midY = gy + Math.round(gh * 0.48);
        const px0 = gx + 16;
        const px1 = gx + gw - 16;
        ctx.strokeStyle = '#CBD5E1';
        ctx.beginPath();
        ctx.moveTo(px0, midY);
        ctx.lineTo(px1, midY);
        ctx.stroke();

        ctx.strokeStyle = '#2563EB';
        ctx.lineWidth = 2.3;
        ctx.beginPath();
        const tWin = 6.0;
        for (let i = 0; i <= 80; i++) {
          const ti = (i / 80) * tWin;
          const th = Math.cos(dyn.omegaN * ti);
          const xp = px0 + (i / 80) * (px1 - px0);
          const yp = midY - th * 52;
          if (i === 0) ctx.moveTo(xp, yp);
          else ctx.lineTo(xp, yp);
        }
        ctx.stroke();

        const dotX = px0 + ((tNow % tWin) / tWin) * (px1 - px0);
        const dotY = midY - Math.cos(dyn.omegaN * tNow) * 52;
        ctx.fillStyle = '#DC2626';
        ctx.beginPath();
        ctx.arc(dotX, dotY, 5, 0, Math.PI * 2);
        ctx.fill();

        ctx.font = '600 10.5px "JetBrains Mono", monospace';
        ctx.fillStyle = '#1E40AF';
        ctx.fillText(`T = ${formatNum(dyn.period, 3)} s`, gx + 12, gy + gh - 32);
        ctx.fillStyle = '#047857';
        ctx.fillText(`ω_n = ${formatNum(dyn.omegaN, 2)} rad/s`, gx + 12, gy + gh - 12);
        ctx.restore();
      }
      return;
    }

    // ------------------------------------------------------------------
    // MODE 3: GYROSCOPIC PRECESSION & NUTATION (3D)
    // ------------------------------------------------------------------
    if (mode === 'rb-gyroscope-top') {
      const iSpin = 0.008;
      const iTrans = 0.75 * iSpin + gyroMass * gyroPivotD * gyroPivotD;
      const gyro = gyroscopePrecession(gyroMass, gyroPivotD, iSpin, gyroSpinOmega, gyroTiltDeg);
      const nutState = symmetricTopNutationCurve(
        gyroMass,
        gyroPivotD,
        iSpin,
        iTrans,
        gyroSpinOmega,
        gyroTiltDeg,
        nutationAmpDeg,
        tNow,
      );

      const cx = Math.round(W * 0.42);
      const cy = Math.round(H * 0.62);
      const scale = Math.min(W, H) * 0.34 * zoom;

      // Pedestal pivot at origin (0,0,0)
      const pO = projectIso({ x: 0, y: 0, z: 0 }, cx, cy, scale, yaw, pitch);
      const pBase = projectIso({ x: 0, y: 0, z: -0.55 }, cx, cy, scale, yaw, pitch);
      ctx.save();
      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(pBase.x, pBase.y);
      ctx.lineTo(pO.x, pO.y);
      ctx.stroke();

      // Trace precession/nutation trail of axle tip
      ctx.strokeStyle = nutationAmpDeg > 0.5 ? '#D97706' : '#0284C7';
      ctx.lineWidth = 2;
      ctx.beginPath();
      for (let i = 0; i <= 140; i++) {
        const ti = (i / 140) * Math.max(2.5, Math.min(8, gyro.precessionPeriod));
        const st = symmetricTopNutationCurve(
          gyroMass,
          gyroPivotD,
          iSpin,
          iTrans,
          gyroSpinOmega,
          gyroTiltDeg,
          nutationAmpDeg,
          ti,
        );
        const thR = (st.thetaDeg * Math.PI) / 180;
        const tipV = {
          x: Math.sin(thR) * Math.cos(st.phiRad),
          y: Math.sin(thR) * Math.sin(st.phiRad),
          z: Math.cos(thR),
        };
        const pt = projectIso(tipV, cx, cy, scale, yaw, pitch);
        if (i === 0) ctx.moveTo(pt.x, pt.y);
        else ctx.lineTo(pt.x, pt.y);
      }
      ctx.stroke();

      // Current axle & flywheel
      const thNow = (nutState.thetaDeg * Math.PI) / 180;
      const phiNow = nutState.phiRad;
      const axisDir = {
        x: Math.sin(thNow) * Math.cos(phiNow),
        y: Math.sin(thNow) * Math.sin(phiNow),
        z: Math.cos(thNow),
      };
      const tipPos = projectIso(axisDir, cx, cy, scale, yaw, pitch);
      const cmVec = { x: axisDir.x * 0.65, y: axisDir.y * 0.65, z: axisDir.z * 0.65 };
      const cmPos = projectIso(cmVec, cx, cy, scale, yaw, pitch);

      ctx.strokeStyle = '#475569';
      ctx.lineWidth = 4.5;
      ctx.beginPath();
      ctx.moveTo(pO.x, pO.y);
      ctx.lineTo(tipPos.x, tipPos.y);
      ctx.stroke();

      // Draw flywheel rim perpendicular to axisDir
      const upRef = Math.abs(axisDir.z) < 0.9 ? { x: 0, y: 0, z: 1 } : { x: 1, y: 0, z: 0 };
      const u1Raw = {
        x: axisDir.y * upRef.z - axisDir.z * upRef.y,
        y: axisDir.z * upRef.x - axisDir.x * upRef.z,
        z: axisDir.x * upRef.y - axisDir.y * upRef.x,
      };
      const u1Mag = Math.hypot(u1Raw.x, u1Raw.y, u1Raw.z) || 1;
      const u1 = { x: u1Raw.x / u1Mag, y: u1Raw.y / u1Mag, z: u1Raw.z / u1Mag };
      const u2 = {
        x: axisDir.y * u1.z - axisDir.z * u1.y,
        y: axisDir.z * u1.x - axisDir.x * u1.z,
        z: axisDir.x * u1.y - axisDir.y * u1.x,
      };

      const rimR = 0.34;
      ctx.fillStyle = 'rgba(37, 99, 235, 0.22)';
      ctx.strokeStyle = '#2563EB';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      for (let i = 0; i <= 32; i++) {
        const a = (i / 32) * Math.PI * 2;
        const p3 = {
          x: cmVec.x + rimR * (Math.cos(a) * u1.x + Math.sin(a) * u2.x),
          y: cmVec.y + rimR * (Math.cos(a) * u1.y + Math.sin(a) * u2.y),
          z: cmVec.z + rimR * (Math.cos(a) * u1.z + Math.sin(a) * u2.z),
        };
        const pp = projectIso(p3, cx, cy, scale, yaw, pitch);
        if (i === 0) ctx.moveTo(pp.x, pp.y);
        else ctx.lineTo(pp.x, pp.y);
      }
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Spin L_s vector & horizontal torque vector
      const lTip = projectIso({ x: axisDir.x * 1.28, y: axisDir.y * 1.28, z: axisDir.z * 1.28 }, cx, cy, scale, yaw, pitch);
      drawArrow(ctx, pO.x, pO.y, lTip.x, lTip.y, '#059669', 2.6);
      drawArrow(ctx, cmPos.x, cmPos.y, cmPos.x, cmPos.y + 42, '#0F172A', 2.0);
      if (showComponents) {
        const tauVec = { x: -axisDir.y * 0.42, y: axisDir.x * 0.42, z: 0 };
        const tauTip = projectIso({ x: cmVec.x + tauVec.x, y: cmVec.y + tauVec.y, z: cmVec.z }, cx, cy, scale, yaw, pitch);
        drawArrow(ctx, cmPos.x, cmPos.y, tauTip.x, tauTip.y, '#DC2626', 2.4);
        if (showLabels) drawTag(ctx, 'τ = r×Mg', tauTip.x + 4, tauTip.y, '#DC2626');
      }

      if (showLabels) {
        drawTag(ctx, 'L_s', lTip.x + 6, lTip.y, '#059669');
        drawTag(ctx, 'Mg', cmPos.x + 6, cmPos.y + 38, '#0F172A');
      }
      ctx.restore();

      // Top-right gyroscope summary panel
      const panelW = Math.min(210, Math.round(W * 0.36));
      const px = W - panelW - 14;
      ctx.save();
      ctx.fillStyle = '#F8FAFC';
      ctx.strokeStyle = '#CBD5E1';
      ctx.beginPath();
      ctx.roundRect(px, 16, panelW, 134, 10);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#0F172A';
      ctx.font = '700 11px "Plus Jakarta Sans", sans-serif';
      ctx.fillText('Gyroscopic Telemetry', px + 12, 36);
      ctx.font = '600 10.5px "JetBrains Mono", monospace';
      ctx.fillStyle = '#1D4ED8';
      ctx.fillText(`Ω_p = ${formatNum(gyro.omegaPrecession, 2)} rad/s`, px + 12, 58);
      ctx.fillStyle = '#B45309';
      ctx.fillText(`ω_nut = ${formatNum(nutState.omegaNutation, 1)} rad/s`, px + 12, 78);
      ctx.fillStyle = '#334155';
      ctx.fillText(`L_s = ${formatNum(gyro.spinAngularMomentum, 2)} J·s`, px + 12, 98);
      ctx.fillStyle = gyro.isSleepingStable ? '#047857' : '#B45309';
      ctx.fillText(gyro.isSleepingStable ? 'Upright: Stable' : 'Upright: Tips', px + 12, 118);
      ctx.fillStyle = '#64748B';
      ctx.font = '500 9.5px sans-serif';
      ctx.fillText('Drag canvas to orbit 3D view', px + 12, 138);
      ctx.restore();
      return;
    }

    // ------------------------------------------------------------------
    // MODE 4: EULER EQUATIONS, POINSOT & DZHANIBEKOV INTERMEDIATE-AXIS FLIP
    // ------------------------------------------------------------------
    const ip: Vector3D =
      eulerPreset === 'symmetric-top'
        ? { x: inertia1, y: inertia1, z: inertia3 }
        : { x: inertia1, y: inertia2, z: inertia3 };

    const eps = perturbation;
    const w0: Vector3D =
      eulerPreset === 'minor-stable'
        ? { x: spinRate, y: eps, z: eps }
        : eulerPreset === 'intermediate-flip'
          ? { x: eps, y: spinRate, z: eps }
          : eulerPreset === 'major-stable'
            ? { x: eps, y: eps, z: spinRate }
            : { x: eps * 4.5, y: 0, z: spinRate };

    const tHorizon = 6.0;
    const dtSim = 0.015;
    const sim = simulateTorqueFreeEuler(w0, ip, tHorizon, dtSim);

    // Reconstruct 3D T-handle orientation up to tNow
    const targetSteps = Math.min(sim.samples.length - 1, Math.round(tNow / dtSim));
    let R = [
      [1, 0, 0],
      [0, 1, 0],
      [0, 0, 1],
    ];
    let wCurr = w0;
    for (let s = 0; s < targetSteps; s++) {
      wCurr = stepEulerRK4(wCurr, ip, dtSim);
      R = stepOrientationMatrix(R, wCurr, dtSim);
    }

    // Left 54%: 3D Tumbling T-handle + angular velocity & angular momentum vectors
    const cx3 = Math.round(W * 0.28);
    const cy3 = Math.round(H * 0.54);
    const sc3 = Math.min(W * 0.45, H * 0.72) * 0.42 * zoom;

    const e1W = rotateMatVec(R, { x: 1, y: 0, z: 0 });
    const e2W = rotateMatVec(R, { x: 0, y: 1, z: 0 });
    const e3W = rotateMatVec(R, { x: 0, y: 0, z: 1 });

    // T-handle geometry: crossbar along e1, stem along +e2, flat collar along e3
    const barL = projectIso({ x: -0.95 * e1W.x, y: -0.95 * e1W.y, z: -0.95 * e1W.z }, cx3, cy3, sc3, yaw, pitch);
    const barR = projectIso({ x: 0.95 * e1W.x, y: 0.95 * e1W.y, z: 0.95 * e1W.z }, cx3, cy3, sc3, yaw, pitch);
    const stemTip = projectIso({ x: 0.85 * e2W.x, y: 0.85 * e2W.y, z: 0.85 * e2W.z }, cx3, cy3, sc3, yaw, pitch);
    const originP = { x: cx3, y: cy3 };

    ctx.save();
    // Draw subtle body axes
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 7;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(barL.x, barL.y);
    ctx.lineTo(barR.x, barR.y);
    ctx.stroke();

    ctx.strokeStyle = '#D97706';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(originP.x, originP.y);
    ctx.lineTo(stemTip.x, stemTip.y);
    ctx.stroke();

    ctx.fillStyle = '#0F172A';
    ctx.beginPath();
    ctx.arc(originP.x, originP.y, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#B45309';
    ctx.beginPath();
    ctx.arc(stemTip.x, stemTip.y, 6, 0, Math.PI * 2);
    ctx.fill();

    // Draw L (fixed) & omega (wandering)
    const lBody = { x: ip.x * wCurr.x, y: ip.y * wCurr.y, z: ip.z * wCurr.z };
    const lWorld = rotateMatVec(R, lBody);
    const lMag = Math.hypot(lWorld.x, lWorld.y, lWorld.z) || 1;
    const lEnd = projectIso(
      { x: (lWorld.x / lMag) * 1.15, y: (lWorld.y / lMag) * 1.15, z: (lWorld.z / lMag) * 1.15 },
      cx3,
      cy3,
      sc3,
      yaw,
      pitch,
    );
    drawArrow(ctx, originP.x, originP.y, lEnd.x, lEnd.y, '#2563EB', 2.4);

    const wWorld = rotateMatVec(R, wCurr);
    const wMag = Math.hypot(wWorld.x, wWorld.y, wWorld.z) || 1;
    const wEnd = projectIso(
      { x: (wWorld.x / wMag) * 1.05, y: (wWorld.y / wMag) * 1.05, z: (wWorld.z / wMag) * 1.05 },
      cx3,
      cy3,
      sc3,
      yaw,
      pitch,
    );
    drawArrow(ctx, originP.x, originP.y, wEnd.x, wEnd.y, '#DC2626', 2.4);

    if (showLabels) {
      const distLW = Math.hypot(lEnd.x - wEnd.x, lEnd.y - wEnd.y);
      const lDy = distLW < 34 ? -15 : 0;
      const wDy = distLW < 34 ? 15 : 0;
      drawTag(ctx, 'L (const)', lEnd.x + 6, lEnd.y + lDy, '#1D4ED8');
      drawTag(ctx, 'ω(t)', wEnd.x + 6, wEnd.y + wDy, '#DC2626');
      drawTag(ctx, 'Stem (+ê₂)', stemTip.x + 6, stemTip.y, '#B45309');
    }
    if (showAxisLabels) {
      drawTag(ctx, 'Drag 3D view', cx3, H - 16, '#64748B', 'rgba(248,250,252,0.9)', '500 10px sans-serif', 'center');
    }
    ctx.restore();

    // Right 46%: Body-frame ω₁(t), ω₂(t), ω₃(t) plot
    const gx = Math.round(W * 0.53);
    const gy = 18;
    const gw = W - gx - 14;
    const gh = H - 36;
    ctx.save();
    ctx.fillStyle = '#F8FAFC';
    ctx.strokeStyle = '#CBD5E1';
    ctx.beginPath();
    ctx.roundRect(gx, gy, gw, gh, 10);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#0F172A';
    ctx.font = '700 11px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('Body-Frame Angular Velocity ωᵢ(t)', gx + 12, gy + 22);

    const growth = intermediateAxisGrowthRate(ip, spinRate);
    ctx.font = '600 10px "JetBrains Mono", monospace';
    ctx.fillStyle = eulerPreset === 'intermediate-flip' && growth.isIntermediateUnstable ? '#DC2626' : '#047857';
    ctx.fillText(
      eulerPreset === 'intermediate-flip'
        ? `UNSTABLE I₂ FLIP · σ = ${formatNum(growth.growthRateSigma, 2)} s⁻¹`
        : eulerPreset === 'symmetric-top'
          ? 'AXISYMMETRIC CONE PRECESSION'
          : 'STABLE PRINCIPAL AXIS',
      gx + 12,
      gy + 40,
    );

    const px0 = gx + 28;
    const px1 = gx + gw - 14;
    const py0 = gy + 56;
    const py1 = gy + gh - 64;
    const midY = 0.5 * (py0 + py1);
    ctx.strokeStyle = '#94A3B8';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(px0, py0);
    ctx.lineTo(px0, py1);
    ctx.moveTo(px0, midY);
    ctx.lineTo(px1, midY);
    ctx.stroke();

    const maxW = Math.max(2, spinRate * 1.25);
    const drawCurve = (extract: (w: Vector3D) => number, color: string) => {
      ctx.strokeStyle = color;
      ctx.lineWidth = 2;
      ctx.beginPath();
      sim.samples.forEach((s, idx) => {
        const xp = px0 + (s.t / tHorizon) * (px1 - px0);
        const yp = midY - (extract(s.omega) / maxW) * ((py1 - py0) * 0.45);
        if (idx === 0) ctx.moveTo(xp, yp);
        else ctx.lineTo(xp, yp);
      });
      ctx.stroke();
    };

    drawCurve((w) => w.x, '#2563EB');
    drawCurve((w) => w.y, '#DC2626');
    drawCurve((w) => w.z, '#059669');

    // Time cursor
    const curX = px0 + (Math.min(tHorizon, tNow) / tHorizon) * (px1 - px0);
    ctx.strokeStyle = '#0F172A';
    ctx.setLineDash([4, 3]);
    ctx.beginPath();
    ctx.moveTo(curX, py0);
    ctx.lineTo(curX, py1);
    ctx.stroke();
    ctx.setLineDash([]);

    // Legend & Invariant readout
    ctx.font = '600 10px "JetBrains Mono", monospace';
    ctx.fillStyle = '#2563EB';
    ctx.fillText(`ω₁=${formatNum(wCurr.x, 1)}`, gx + 12, gy + gh - 34);
    ctx.fillStyle = '#DC2626';
    ctx.fillText(`ω₂=${formatNum(wCurr.y, 1)}`, gx + 92, gy + gh - 34);
    ctx.fillStyle = '#059669';
    ctx.fillText(`ω₃=${formatNum(wCurr.z, 1)}`, gx + 172, gy + gh - 34);

    ctx.font = '600 9.5px "JetBrains Mono", monospace';
    ctx.fillStyle = '#334155';
    ctx.fillText(
      `K = ${formatNum(sim.kineticEnergy, 1)} J · |L| = ${formatNum(Math.sqrt(sim.lSquared), 1)} (const)`,
      gx + 12,
      gy + gh - 14,
    );
    ctx.restore();
  }, [
    mode,
    size,
    tNow,
    rollSubMode,
    rollShape,
    rollMass,
    rollRadius,
    inclineDeg,
    muStatic,
    vCm,
    pendSubMode,
    pendKind,
    pendLength,
    pendOffsetD,
    bobMassRatio,
    torsionKappa,
    torsionInertia,
    torsionAmpDeg,
    hasTestRing,
    gyroMass,
    gyroPivotD,
    gyroSpinOmega,
    gyroTiltDeg,
    nutationAmpDeg,
    eulerPreset,
    inertia1,
    inertia2,
    inertia3,
    spinRate,
    perturbation,
    showGrid,
    showAxisLabels,
    showLabels,
    showComponents,
    zoom,
    yaw,
    pitch,
  ]);

  const is3D = mode === 'rb-gyroscope-top' || mode === 'rb-euler-dzhanibekov';

  return (
    <canvas
      ref={canvasRef}
      data-testid="rigid-body-canvas"
      aria-label={ariaLabel}
      className={`w-full h-full block ${is3D ? 'cursor-grab active:cursor-grabbing' : ''}`}
      onPointerDown={(e) => {
        if (!is3D) return;
        dragRef.current = { active: true, x: e.clientX, y: e.clientY };
        (e.currentTarget as HTMLCanvasElement).setPointerCapture(e.pointerId);
      }}
      onPointerMove={(e) => {
        if (!is3D || !dragRef.current.active) return;
        const dx = e.clientX - dragRef.current.x;
        const dy = e.clientY - dragRef.current.y;
        dragRef.current = { active: true, x: e.clientX, y: e.clientY };
        setYaw((y) => y + dx * 0.01);
        setPitch((p) => Math.max(-1.2, Math.min(1.2, p + dy * 0.01)));
      }}
      onPointerUp={(e) => {
        if (!is3D) return;
        dragRef.current.active = false;
        if ((e.currentTarget as HTMLCanvasElement).hasPointerCapture(e.pointerId)) {
          (e.currentTarget as HTMLCanvasElement).releasePointerCapture(e.pointerId);
        }
      }}
    />
  );
}
