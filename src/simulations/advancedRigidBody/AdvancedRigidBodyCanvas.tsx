import { useEffect, useRef, useState } from 'react';
import type { DisplayOptionsState } from '../../components/simulation/SimulationWorkspace';
import {
  analyzeAttitudeKinematics,
  rotateVecByQuat,
  simulateAerospaceControl,
  simulateHeavyTop,
  simulateStabilityAndDamping,
  simulateTorqueFreeBody,
  slerpQuat,
  type AerospaceMode,
  type EulerConvention,
  type Quat,
  type TorqueFreePreset,
  type Vec3,
} from '../../services/physics/advancedRigidBodyMath';

export type AdvancedRigidBodyCanvasMode =
  | 'arg-attitude-kinematics'
  | 'arg-torque-free-polhode'
  | 'arg-heavy-top-nutation'
  | 'arg-aerospace-stability';

export interface AdvancedRigidBodyCanvasProps {
  mode: AdvancedRigidBodyCanvasMode;
  timeS: number;
  displayOptions: DisplayOptionsState;
  // 1. Attitude Kinematics
  eulerConvention: EulerConvention;
  phiDeg: number;
  thetaDeg: number;
  psiDeg: number;
  // 2. Torque-Free & Polhode
  torqueFreePreset: TorqueFreePreset;
  inertia1: number;
  inertia2: number;
  inertia3: number;
  spinRateW0: number;
  perturbFrac: number;
  // 3. Heavy Top & Nutation
  topI1: number;
  topI3: number;
  topMgl: number;
  topSpinPsiDot: number;
  topTheta0Deg: number;
  topPhiDot0: number;
  // 4. Stability & Aerospace
  aerospaceMode: AerospaceMode;
  spinAxis: '1' | '2' | '3';
  dampingCoeff: number;
  targetSlewDeg: number;
  controlKp: number;
  controlKd: number;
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

function project3D(
  v: Vec3,
  cx: number,
  cy: number,
  scale: number,
  yaw = -0.62,
  pitch = 0.42,
): { x: number; y: number; depth: number } {
  const cyaw = Math.cos(yaw);
  const syaw = Math.sin(yaw);
  const cpitch = Math.cos(pitch);
  const spitch = Math.sin(pitch);

  // Rotate around vertical z first (screen horizontal = x1), depth = y1
  const x1 = v.x * cyaw - v.y * syaw;
  const y1 = v.x * syaw + v.y * cyaw;
  const z1 = v.z;

  // Tilt by pitch so z points up on screen
  const screenY = z1 * cpitch - y1 * spitch;
  const depth = y1 * cpitch + z1 * spitch;

  return {
    x: cx + x1 * scale,
    y: cy - screenY * scale,
    depth,
  };
}

function drawArrow2D(
  ctx: CanvasRenderingContext2D,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  color: string,
  lineWidth = 2,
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

export function AdvancedRigidBodyCanvas(props: AdvancedRigidBodyCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [size, setSize] = useState({ width: 760, height: 440 });

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const ro = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = Math.max(360, Math.round(entry.contentRect.width));
        const h = Math.max(350, Math.min(480, Math.round(w * 0.56)));
        setSize({ width: w, height: h });
      }
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(size.width * dpr);
    canvas.height = Math.round(size.height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const w = size.width;
    const h = size.height;
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = '#F8FAFC';
    ctx.fillRect(0, 0, w, h);

    if (props.displayOptions.showGrid) {
      drawGrid(ctx, w, h, 36);
    }

    const pad = 16;
    const gap = 14;
    const leftW = Math.round((w - 2 * pad - gap) * 0.53);
    const rightX = pad + leftW + gap;
    const rightW = w - pad - rightX;
    const cardH = h - 2 * pad;

    // ------------------------------------------------------------------
    // 1. ATTITUDE KINEMATICS (SO(3), Euler Gimbal Lock & Quaternion SLERP)
    // ------------------------------------------------------------------
    if (props.mode === 'arg-attitude-kinematics') {
      const res = analyzeAttitudeKinematics({
        convention: props.eulerConvention,
        phiDeg: props.phiDeg,
        thetaDeg: props.thetaDeg,
        psiDeg: props.psiDeg,
      });

      drawCard(ctx, pad, pad, leftW, cardH);
      drawCard(ctx, rightX, pad, rightW, cardH);

      ctx.fillStyle = '#0F172A';
      ctx.font = 'bold 11.5px sans-serif';
      ctx.fillText('3D Body Frame & Gimbal Rings (SLERP)', pad + 12, pad + 21);
      ctx.fillText('SLERP vs Euler & SO(3) Matrix', rightX + 12, pad + 21);

      const cx = pad + leftW * 0.5;
      const cy = pad + cardH * 0.52;
      const zoom = Math.max(0.6, props.displayOptions.zoom);
      const scale = Math.min(leftW, cardH) * 0.29 * zoom;

      // Inertial reference axes (subtle)
      const refAxes: Array<{ v: Vec3; label: string }> = [
        { v: { x: 1.25, y: 0, z: 0 }, label: 'X' },
        { v: { x: 0, y: 1.25, z: 0 }, label: 'Y' },
        { v: { x: 0, y: 0, z: 1.25 }, label: 'Z' },
      ];
      ctx.save();
      ctx.setLineDash([3, 3]);
      ctx.strokeStyle = '#CBD5E1';
      ctx.lineWidth = 1.1;
      for (const ax of refAxes) {
        const p = project3D(ax.v, cx, cy, scale);
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(p.x, p.y);
        ctx.stroke();
        if (props.displayOptions.showAxisLabels) {
          ctx.fillStyle = '#94A3B8';
          ctx.font = '10px sans-serif';
          ctx.fillText(ax.label, p.x + 4, p.y + 3);
        }
      }
      ctx.restore();

      // Animated SLERP fraction oscillating smoothly [0..1]
      const cycle = (props.timeS * 0.35) % 2;
      const tAnim = cycle <= 1 ? cycle : 2 - cycle;
      const qIdentity: Quat = { w: 1, x: 0, y: 0, z: 0 };
      const qNow = slerpQuat(qIdentity, res.quaternion, tAnim);

      // Draw outer & inner gimbal circles
      const drawRing = (qRing: Quat, r: number, color: string, width: number) => {
        ctx.save();
        ctx.strokeStyle = color;
        ctx.lineWidth = width;
        ctx.beginPath();
        const segs = 48;
        for (let k = 0; k <= segs; k++) {
          const ang = (k / segs) * Math.PI * 2;
          const v = rotateVecByQuat(qRing, { x: r * Math.cos(ang), y: r * Math.sin(ang), z: 0 });
          const p = project3D(v, cx, cy, scale);
          if (k === 0) ctx.moveTo(p.x, p.y);
          else ctx.lineTo(p.x, p.y);
        }
        ctx.stroke();
        ctx.restore();
      };

      // Outer static ring & rotated body equator ring
      drawRing(qIdentity, 1.08, '#E2E8F0', 1.4);
      drawRing(qNow, 0.94, res.gimbalNearSingular ? '#F43F5E' : '#3B82F6', 1.7);

      // Target ghost axes
      const bodyBasis: Array<{ v: Vec3; color: string; lbl: string }> = [
        { v: { x: 1, y: 0, z: 0 }, color: '#DC2626', lbl: 'ê₁' },
        { v: { x: 0, y: 1, z: 0 }, color: '#059669', lbl: 'ê₂' },
        { v: { x: 0, y: 0, z: 1 }, color: '#2563EB', lbl: 'ê₃' },
      ];
      for (const b of bodyBasis) {
        const vTgt = rotateVecByQuat(res.quaternion, b.v);
        const pTgt = project3D(vTgt, cx, cy, scale);
        ctx.save();
        ctx.strokeStyle = b.color;
        ctx.globalAlpha = 0.25;
        ctx.lineWidth = 1.5;
        ctx.setLineDash([3, 3]);
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(pTgt.x, pTgt.y);
        ctx.stroke();
        ctx.restore();
      }

      // Rotated spacecraft box outline
      const halfBox = { x: 0.48, y: 0.3, z: 0.14 };
      const cornersLocal: Vec3[] = [
        { x: -halfBox.x, y: -halfBox.y, z: -halfBox.z },
        { x: halfBox.x, y: -halfBox.y, z: -halfBox.z },
        { x: halfBox.x, y: halfBox.y, z: -halfBox.z },
        { x: -halfBox.x, y: halfBox.y, z: -halfBox.z },
        { x: -halfBox.x, y: -halfBox.y, z: halfBox.z },
        { x: halfBox.x, y: -halfBox.y, z: halfBox.z },
        { x: halfBox.x, y: halfBox.y, z: halfBox.z },
        { x: -halfBox.x, y: halfBox.y, z: halfBox.z },
      ];
      const cornersScreen = cornersLocal.map((c) => project3D(rotateVecByQuat(qNow, c), cx, cy, scale));
      const edges: Array<[number, number]> = [
        [0, 1], [1, 2], [2, 3], [3, 0],
        [4, 5], [5, 6], [6, 7], [7, 4],
        [0, 4], [1, 5], [2, 6], [3, 7],
      ];
      ctx.save();
      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 1.4;
      for (const [a, b] of edges) {
        ctx.beginPath();
        ctx.moveTo(cornersScreen[a].x, cornersScreen[a].y);
        ctx.lineTo(cornersScreen[b].x, cornersScreen[b].y);
        ctx.stroke();
      }
      ctx.restore();

      // Live rotated triad arrows
      for (const b of bodyBasis) {
        const vRot = rotateVecByQuat(qNow, b.v);
        const pRot = project3D(vRot, cx, cy, scale);
        drawArrow2D(ctx, cx, cy, pRot.x, pRot.y, b.color, 2.3);
        if (props.displayOptions.showVectorLabels) {
          ctx.fillStyle = b.color;
          ctx.font = 'bold 10.5px sans-serif';
          ctx.fillText(b.lbl, pRot.x + 5, pRot.y - 4);
        }
      }

      // Status strip at bottom of left card
      ctx.fillStyle = res.gimbalNearSingular ? '#BE123C' : '#047857';
      ctx.font = 'bold 10.5px sans-serif';
      ctx.fillText(
        res.gimbalNearSingular
          ? `Gimbal Lock Alert (${props.eulerConvention}): κ = ${res.gimbalConditionNumber.toFixed(1)}`
          : `Nonsingular Chart (${props.eulerConvention}): κ = ${res.gimbalConditionNumber.toFixed(2)}`,
        pad + 14,
        pad + cardH - 14,
      );

      // Right card: Top plot = SLERP angle(t), Bottom = SO(3) 3x3 Matrix + invariants
      const rx = rightX + 36;
      const ry = pad + 40;
      const rw = rightW - 52;
      const rh = Math.max(96, Math.round(cardH * 0.36));

      ctx.strokeStyle = '#94A3B8';
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.moveTo(rx, ry);
      ctx.lineTo(rx, ry + rh);
      ctx.lineTo(rx + rw, ry + rh);
      ctx.stroke();

      ctx.strokeStyle = '#2563EB';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      res.slerpTrajectory.forEach((pt, idx) => {
        const px = rx + pt.t * rw;
        const py = ry + rh - Math.min(1, pt.angleDeg / 180) * (rh - 8);
        if (idx === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.stroke();

      // Current tAnim dot
      const curAngle = ((2 * Math.acos(Math.min(1, Math.abs(qNow.w)))) * 180) / Math.PI;
      ctx.fillStyle = '#059669';
      ctx.beginPath();
      ctx.arc(rx + tAnim * rw, ry + rh - Math.min(1, curAngle / 180) * (rh - 8), 4.5, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#2563EB';
      ctx.font = 'bold 10px sans-serif';
      ctx.fillText('Geodesic Angle θ_SLERP(t)', rx + 6, ry + 13);

      // SO(3) Rotation Matrix readout box
      const matY = ry + rh + 24;
      ctx.fillStyle = '#0F172A';
      ctx.font = 'bold 10.5px sans-serif';
      ctx.fillText('Direction Cosine Matrix R ∈ SO(3)', rightX + 14, matY);

      const boxX = rightX + 14;
      const boxY = matY + 10;
      const boxW = rightW - 28;
      const cellW = boxW / 3;
      ctx.fillStyle = '#F8FAFC';
      ctx.strokeStyle = '#E2E8F0';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(boxX, boxY, boxW, 66, 6);
      ctx.fill();
      ctx.stroke();

      ctx.font = '11px monospace';
      ctx.fillStyle = '#1E293B';
      for (let r = 0; r < 3; r++) {
        for (let c = 0; c < 3; c++) {
          const val = res.rotMatrix[r][c];
          const str = (val >= 0 ? ' ' : '') + val.toFixed(3);
          ctx.fillText(str, boxX + 10 + c * cellW, boxY + 20 + r * 19);
        }
      }

      ctx.font = '10.5px sans-serif';
      ctx.fillStyle = '#334155';
      ctx.fillText(
        `det(R) = ${res.determinant.toFixed(5)} | ||RᵀR - I|| = ${res.orthogonalityError.toExponential(1)}`,
        rightX + 14,
        pad + cardH - 30,
      );
      ctx.fillText(
        `Max Euler vs SLERP path dev: ${res.eulerVsSlerpDeviationDeg.toFixed(1)}°`,
        rightX + 14,
        pad + cardH - 13,
      );
      return;
    }

    // ------------------------------------------------------------------
    // 2. TORQUE-FREE & POINSOT POLHODE
    // ------------------------------------------------------------------
    if (props.mode === 'arg-torque-free-polhode') {
      const w0: Vec3 =
        props.torqueFreePreset === 'asymmetric-dzhanibekov'
          ? { x: props.spinRateW0 * props.perturbFrac, y: props.spinRateW0, z: props.spinRateW0 * 0.08 }
          : props.torqueFreePreset === 'stable-minor'
            ? { x: props.spinRateW0, y: props.spinRateW0 * props.perturbFrac, z: props.spinRateW0 * 0.08 }
            : { x: props.spinRateW0 * props.perturbFrac, y: props.spinRateW0 * 0.08, z: props.spinRateW0 };

      const sim = simulateTorqueFreeBody({
        I1: props.inertia1,
        I2: props.inertia2,
        I3: props.inertia3,
        w0,
        totalTime: 10,
        dt: 0.015,
      });

      drawCard(ctx, pad, pad, leftW, cardH);
      drawCard(ctx, rightX, pad, rightW, cardH);

      ctx.fillStyle = '#0F172A';
      ctx.font = 'bold 11.5px sans-serif';
      ctx.fillText('Poinsot Inertia Ellipsoid & Polhode', pad + 12, pad + 21);
      ctx.fillText('Body Angular Velocity ωᵢ(t)', rightX + 12, pad + 21);

      const cx = pad + leftW * 0.5;
      const cy = pad + cardH * 0.5;
      const zoom = Math.max(0.6, props.displayOptions.zoom);
      const maxW = Math.max(1, ...sim.polhodePoints.map((p) => Math.hypot(p.wx, p.wy, p.wz)));
      const scale = ((Math.min(leftW, cardH) * 0.26) / maxW) * zoom;

      // Wireframe semi-axes of ellipsoid proportional to 1/sqrt(Ii), scaled cleanly to match polhode
      const rScale = Math.sqrt(Math.max(1e-4, (2 * sim.initialEnergy) / Math.min(sim.I1, sim.I2, sim.I3)));
      const a1 = Math.sqrt((2 * sim.initialEnergy) / sim.I1);
      const a2 = Math.sqrt((2 * sim.initialEnergy) / sim.I2);
      const a3 = Math.sqrt((2 * sim.initialEnergy) / sim.I3);

      const drawEllipsoidLoop = (plane: 'xy' | 'xz' | 'yz') => {
        ctx.save();
        ctx.strokeStyle = '#E2E8F0';
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        const segs = 48;
        for (let k = 0; k <= segs; k++) {
          const ang = (k / segs) * Math.PI * 2;
          const v: Vec3 =
            plane === 'xy'
              ? { x: a1 * Math.cos(ang), y: a2 * Math.sin(ang), z: 0 }
              : plane === 'xz'
                ? { x: a1 * Math.cos(ang), y: 0, z: a3 * Math.sin(ang) }
                : { x: 0, y: a2 * Math.cos(ang), z: a3 * Math.sin(ang) };
          const p = project3D(v, cx, cy, scale);
          if (k === 0) ctx.moveTo(p.x, p.y);
          else ctx.lineTo(p.x, p.y);
        }
        ctx.stroke();
        ctx.restore();
      };
      drawEllipsoidLoop('xy');
      drawEllipsoidLoop('xz');
      drawEllipsoidLoop('yz');

      // Principal axes labels
      const pAxes: Array<{ v: Vec3; lbl: string }> = [
        { v: { x: a1 * 1.12, y: 0, z: 0 }, lbl: `e₁ (I₁=${sim.I1.toFixed(1)})` },
        { v: { x: 0, y: a2 * 1.12, z: 0 }, lbl: `e₂ (I₂=${sim.I2.toFixed(1)})` },
        { v: { x: 0, y: 0, z: a3 * 1.12 }, lbl: `e₃ (I₃=${sim.I3.toFixed(1)})` },
      ];
      for (const ax of pAxes) {
        const p = project3D(ax.v, cx, cy, scale);
        ctx.strokeStyle = '#CBD5E1';
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(p.x, p.y);
        ctx.stroke();
        if (props.displayOptions.showAxisLabels) {
          ctx.fillStyle = '#64748B';
          ctx.font = '9.5px sans-serif';
          const lblX = Math.max(pad + 12, Math.min(pad + leftW - 64, p.x + 3));
          const lblY = Math.max(pad + 34, Math.min(pad + cardH - 30, p.y + 3));
          ctx.fillText(ax.lbl, lblX, lblY, 60);
        }
      }

      // Polhode curve on energy ellipsoid
      ctx.save();
      ctx.strokeStyle = sim.isIntermediateAxisDominant ? '#E11D48' : '#2563EB';
      ctx.lineWidth = 2.0;
      ctx.beginPath();
      sim.polhodePoints.forEach((pt, i) => {
        const p = project3D({ x: pt.wx, y: pt.wy, z: pt.wz }, cx, cy, scale);
        if (i === 0) ctx.moveTo(p.x, p.y);
        else ctx.lineTo(p.x, p.y);
      });
      ctx.stroke();
      ctx.restore();

      // Animated ω(t) tip + miniature Dzhanibekov T-handle orientation corner
      const frac = ((props.timeS * 0.14) % 1 + 1) % 1;
      const idx = Math.min(sim.samples.length - 1, Math.floor(frac * (sim.samples.length - 1)));
      const cur = sim.samples[idx] ?? sim.samples[0];
      if (cur) {
        const pTip = project3D({ x: cur.wx, y: cur.wy, z: cur.wz }, cx, cy, scale);
        drawArrow2D(ctx, cx, cy, pTip.x, pTip.y, '#0F172A', 2.4);
        ctx.fillStyle = sim.isIntermediateAxisDominant ? '#BE123C' : '#1D4ED8';
        ctx.beginPath();
        ctx.arc(pTip.x, pTip.y, 4.5, 0, Math.PI * 2);
        ctx.fill();
        if (props.displayOptions.showVectorLabels) {
          ctx.font = 'bold 10px sans-serif';
          ctx.fillText('ω(t)', pTip.x + 6, pTip.y - 4);
        }

        // Mini inertial T-handle inset in top-right of left card
        const tx = pad + leftW - 52;
        const ty = pad + 56;
        const tScale = 24;
        const stem = project3D(rotateVecByQuat(cur.q, { x: 0, y: 0.9, z: 0 }), tx, ty, tScale);
        const wingA = project3D(rotateVecByQuat(cur.q, { x: 0.75, y: 0, z: 0 }), tx, ty, tScale);
        const wingB = project3D(rotateVecByQuat(cur.q, { x: -0.75, y: 0, z: 0 }), tx, ty, tScale);
        ctx.strokeStyle = '#0F172A';
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.moveTo(tx, ty);
        ctx.lineTo(stem.x, stem.y);
        ctx.moveTo(wingA.x, wingA.y);
        ctx.lineTo(wingB.x, wingB.y);
        ctx.stroke();
        ctx.fillStyle = '#0284C7';
        ctx.beginPath();
        ctx.arc(stem.x, stem.y, 3.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#64748B';
        ctx.font = '9px sans-serif';
        ctx.fillText('3D Frame', tx - 22, ty + 28);
      }

      ctx.fillStyle = sim.isIntermediateAxisDominant ? '#BE123C' : '#047857';
      ctx.font = 'bold 10.5px sans-serif';
      ctx.fillText(
        sim.isIntermediateAxisDominant
          ? 'Dzhanibekov Instability (180° Flips)'
          : rScale > 0
            ? 'Closed Stable Polhode on Ellipsoid'
            : '',
        pad + 14,
        pad + cardH - 14,
        leftW - 28,
      );

      // Right card: w1, w2, w3 waveforms
      const rx = rightX + 38;
      const ry = pad + 42;
      const rw = rightW - 54;
      const rh = cardH - 116;
      const wBound = Math.max(1, maxW * 1.15);
      const midY = ry + 0.5 * rh;

      ctx.strokeStyle = '#94A3B8';
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.moveTo(rx, ry);
      ctx.lineTo(rx, ry + rh);
      ctx.moveTo(rx, midY);
      ctx.lineTo(rx + rw, midY);
      ctx.stroke();

      const drawW = (getter: (s: typeof sim.samples[number]) => number, col: string) => {
        ctx.strokeStyle = col;
        ctx.lineWidth = 2.0;
        ctx.beginPath();
        sim.samples.forEach((s, i) => {
          const sx = rx + (i / Math.max(1, sim.samples.length - 1)) * rw;
          const sy = midY - (getter(s) / wBound) * (rh * 0.45);
          if (i === 0) ctx.moveTo(sx, sy);
          else ctx.lineTo(sx, sy);
        });
        ctx.stroke();
      };
      drawW((s) => s.wx, '#DC2626');
      drawW((s) => s.wy, '#059669');
      drawW((s) => s.wz, '#2563EB');

      const curX = rx + frac * rw;
      ctx.save();
      ctx.strokeStyle = '#64748B';
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(curX, ry);
      ctx.lineTo(curX, ry + rh);
      ctx.stroke();
      ctx.restore();

      ctx.font = 'bold 10px sans-serif';
      ctx.fillStyle = '#DC2626';
      ctx.fillText('ω₁(t)', rx + 6, ry + 13);
      ctx.fillStyle = '#059669';
      ctx.fillText('ω₂(t)', rx + 48, ry + 13);
      ctx.fillStyle = '#2563EB';
      ctx.fillText('ω₃(t)', rx + 90, ry + 13);

      ctx.fillStyle = '#334155';
      ctx.font = '10.5px sans-serif';
      ctx.fillText(
        `ΔT/T₀ = ${sim.energyDriftPct.toFixed(4)}% | Δ|L|/|L₀| = ${sim.angMomDriftPct.toFixed(4)}%`,
        rightX + 14,
        pad + cardH - 36,
        rightW - 28,
      );
      ctx.fillText(
        sim.analyticalBodyPrecessionRate !== null
          ? `Ω_body = ${sim.analyticalBodyPrecessionRate.toFixed(2)} rad/s | Ω_space = ${sim.analyticalSpacePrecessionRate?.toFixed(2)} rad/s`
          : 'Triaxial Elliptic Jacobi Polhode (I₁ ≠ I₂ ≠ I₃)',
        rightX + 14,
        pad + cardH - 16,
        rightW - 28,
      );
      return;
    }

    // ------------------------------------------------------------------
    // 3. HEAVY SYMMETRIC TOP & NUTATION
    // ------------------------------------------------------------------
    if (props.mode === 'arg-heavy-top-nutation') {
      const sim = simulateHeavyTop({
        I1: props.topI1,
        I3: props.topI3,
        mgl: props.topMgl,
        spinRatePsiDot: props.topSpinPsiDot,
        theta0Deg: props.topTheta0Deg,
        phiDot0: props.topPhiDot0,
        totalTime: 8,
        dt: 0.004,
      });

      drawCard(ctx, pad, pad, leftW, cardH);
      drawCard(ctx, rightX, pad, rightW, cardH);

      ctx.fillStyle = '#0F172A';
      ctx.font = 'bold 11.5px sans-serif';
      ctx.fillText('3D Heavy Top & Nutation Trace', pad + 12, pad + 21);
      ctx.fillText('Effective Potential U_eff(u = cos θ)', rightX + 12, pad + 21);

      const cx = pad + leftW * 0.5;
      const cy = pad + cardH * 0.54;
      const zoom = Math.max(0.6, props.displayOptions.zoom);
      const scale = Math.min(leftW, cardH) * 0.34 * zoom;

      // Unit sphere wireframe (equator & vertical axis)
      ctx.save();
      ctx.strokeStyle = '#E2E8F0';
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      for (let k = 0; k <= 48; k++) {
        const ang = (k / 48) * Math.PI * 2;
        const p = project3D({ x: Math.cos(ang), y: Math.sin(ang), z: 0 }, cx, cy, scale);
        if (k === 0) ctx.moveTo(p.x, p.y);
        else ctx.lineTo(p.x, p.y);
      }
      ctx.stroke();
      const topZ = project3D({ x: 0, y: 0, z: 1.18 }, cx, cy, scale);
      ctx.strokeStyle = '#CBD5E1';
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(topZ.x, topZ.y);
      ctx.stroke();
      if (props.displayOptions.showAxisLabels) {
        ctx.fillStyle = '#64748B';
        ctx.font = '10px sans-serif';
        ctx.fillText('Z (Vertical)', topZ.x + 5, topZ.y + 3);
      }
      ctx.restore();

      // Tip locus on unit sphere
      ctx.save();
      ctx.strokeStyle = '#2563EB';
      ctx.lineWidth = 1.9;
      ctx.beginPath();
      sim.samples.forEach((s, i) => {
        const p = project3D({ x: s.tipX, y: s.tipY, z: s.tipZ }, cx, cy, scale);
        if (i === 0) ctx.moveTo(p.x, p.y);
        else ctx.lineTo(p.x, p.y);
      });
      ctx.stroke();
      ctx.restore();

      const frac = ((props.timeS * 0.16) % 1 + 1) % 1;
      const idx = Math.min(sim.samples.length - 1, Math.floor(frac * (sim.samples.length - 1)));
      const cur = sim.samples[idx] ?? sim.samples[0];
      if (cur) {
        const tipVec: Vec3 = { x: cur.tipX, y: cur.tipY, z: cur.tipZ };
        const pTip = project3D(tipVec, cx, cy, scale);
        // Shaft
        ctx.strokeStyle = '#0F172A';
        ctx.lineWidth = 3.0;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(pTip.x, pTip.y);
        ctx.stroke();

        // Rotor disk perpendicular to tipVec around mid-shaft (0.62 * tipVec)
        const hub: Vec3 = { x: 0.62 * tipVec.x, y: 0.62 * tipVec.y, z: 0.62 * tipVec.z };
        // Build orthonormal vectors u, v perpendicular to tipVec
        const up: Vec3 = Math.abs(tipVec.z) < 0.9 ? { x: 0, y: 0, z: 1 } : { x: 1, y: 0, z: 0 };
        const ux = tipVec.y * up.z - tipVec.z * up.y;
        const uy = tipVec.z * up.x - tipVec.x * up.z;
        const uz = tipVec.x * up.y - tipVec.y * up.x;
        const uNorm = Math.hypot(ux, uy, uz) || 1;
        const uVec: Vec3 = { x: ux / uNorm, y: uy / uNorm, z: uz / uNorm };
        const vVec: Vec3 = {
          x: tipVec.y * uVec.z - tipVec.z * uVec.y,
          y: tipVec.z * uVec.x - tipVec.x * uVec.z,
          z: tipVec.x * uVec.y - tipVec.y * uVec.x,
        };
        const diskR = 0.28;
        ctx.save();
        ctx.fillStyle = 'rgba(245, 158, 11, 0.35)';
        ctx.strokeStyle = '#D97706';
        ctx.lineWidth = 2.0;
        ctx.beginPath();
        for (let k = 0; k <= 32; k++) {
          const ang = (k / 32) * Math.PI * 2;
          const pt3: Vec3 = {
            x: hub.x + diskR * (Math.cos(ang) * uVec.x + Math.sin(ang) * vVec.x),
            y: hub.y + diskR * (Math.cos(ang) * uVec.y + Math.sin(ang) * vVec.y),
            z: hub.z + diskR * (Math.cos(ang) * uVec.z + Math.sin(ang) * vVec.z),
          };
          const p2 = project3D(pt3, cx, cy, scale);
          if (k === 0) ctx.moveTo(p2.x, p2.y);
          else ctx.lineTo(p2.x, p2.y);
        }
        ctx.fill();
        ctx.stroke();
        ctx.restore();

        ctx.fillStyle = '#E11D48';
        ctx.beginPath();
        ctx.arc(pTip.x, pTip.y, 4.4, 0, Math.PI * 2);
        ctx.fill();
      }

      const thetaMinDeg = (Math.acos(Math.max(-1, Math.min(1, sim.uMax))) * 180) / Math.PI;
      const thetaMaxDeg = (Math.acos(Math.max(-1, Math.min(1, sim.uMin))) * 180) / Math.PI;
      ctx.fillStyle = '#0F172A';
      ctx.font = 'bold 10.5px sans-serif';
      ctx.fillText(
        `Nutation Band θ ∈ [${thetaMinDeg.toFixed(1)}°, ${thetaMaxDeg.toFixed(1)}°]`,
        pad + 14,
        pad + cardH - 14,
      );

      // Right card: U_eff(u) curve
      const rx = rightX + 38;
      const ry = pad + 42;
      const rw = rightW - 54;
      const rh = cardH - 122;

      const eRef = sim.effectiveEnergyPrime;
      const vals = sim.potentialCurve.map((c) => c.uEff).filter((v) => Number.isFinite(v));
      const uEffMin = Math.min(...vals, eRef);
      const uEffMax = Math.min(uEffMin + Math.max(25, (eRef - uEffMin) * 4.2 + 8), Math.max(...vals));
      const toUx = (u: number) => rx + ((u + 0.96) / 1.92) * rw;
      const toUy = (val: number) => {
        const clamped = Math.max(uEffMin, Math.min(uEffMax, val));
        return ry + rh - ((clamped - uEffMin) / Math.max(1e-3, uEffMax - uEffMin)) * (rh - 10);
      };

      // Highlight classically allowed u in [uMin, uMax]
      const xU1 = toUx(sim.uMin);
      const xU2 = toUx(sim.uMax);
      ctx.fillStyle = 'rgba(16, 185, 129, 0.14)';
      ctx.fillRect(Math.min(xU1, xU2), ry, Math.max(2, Math.abs(xU2 - xU1)), rh);

      ctx.strokeStyle = '#94A3B8';
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.moveTo(rx, ry);
      ctx.lineTo(rx, ry + rh);
      ctx.lineTo(rx + rw, ry + rh);
      ctx.stroke();

      // Potential curve
      ctx.strokeStyle = '#7C3AED';
      ctx.lineWidth = 2.1;
      ctx.beginPath();
      sim.potentialCurve.forEach((pt, i) => {
        const px = toUx(pt.u);
        const py = toUy(pt.uEff);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.stroke();

      // Energy horizontal line E'
      const yE = toUy(eRef);
      ctx.save();
      ctx.strokeStyle = '#DC2626';
      ctx.lineWidth = 1.5;
      ctx.setLineDash([4, 3]);
      ctx.beginPath();
      ctx.moveTo(rx, yE);
      ctx.lineTo(rx + rw, yE);
      ctx.stroke();
      ctx.restore();

      if (cur) {
        const uCur = Math.cos(cur.theta);
        ctx.fillStyle = '#059669';
        ctx.beginPath();
        ctx.arc(toUx(uCur), yE, 4.6, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.font = 'bold 10px sans-serif';
      ctx.fillStyle = '#7C3AED';
      ctx.fillText('U_eff(u)', rx + 6, ry + 13);
      ctx.fillStyle = '#DC2626';
      ctx.fillText("E'", rx + rw - 18, Math.max(ry + 12, yE - 5));

      ctx.fillStyle = '#334155';
      ctx.font = '10.5px sans-serif';
      ctx.fillText(
        `u₁ = ${sim.uMin.toFixed(3)}, u₂ = ${sim.uMax.toFixed(3)} | S_g = ${sim.gyroscopicStabilityParam.toFixed(2)}`,
        rightX + 14,
        pad + cardH - 36,
      );
      ctx.fillText(
        `Ω_slow = ${sim.slowPrecessionRate.toFixed(2)} rad/s | ω_nut ≈ ${sim.nutationFreqApprox.toFixed(1)} rad/s`,
        rightX + 14,
        pad + cardH - 16,
      );
      return;
    }

    // ------------------------------------------------------------------
    // 4. STABILITY OF ROTATION & AEROSPACE ENGINEERING
    // ------------------------------------------------------------------
    if (props.aerospaceMode === 'euler-stability-damping') {
      const sim = simulateStabilityAndDamping({
        I1: props.inertia1,
        I2: props.inertia2,
        I3: props.inertia3,
        spinAxis: props.spinAxis,
        dampingCoeff: props.dampingCoeff,
        spinRate: props.spinRateW0,
        totalTime: 12,
      });

      drawCard(ctx, pad, pad, leftW, cardH);
      drawCard(ctx, rightX, pad, rightW, cardH);

      ctx.fillStyle = '#0F172A';
      ctx.font = 'bold 11.5px sans-serif';
      ctx.fillText('Explorer-1 Spin Axis & Nutation Cone', pad + 12, pad + 21);
      ctx.fillText('Energy Dissipation T(t)/T₀ & Nutation', rightX + 12, pad + 21);

      const cx = pad + leftW * 0.5;
      const cy = pad + cardH * 0.52;
      const frac = ((props.timeS * 0.14) % 1 + 1) % 1;
      const idx = Math.min(sim.samples.length - 1, Math.floor(frac * (sim.samples.length - 1)));
      const cur = sim.samples[idx] ?? sim.samples[0];

      // Draw nominal angular momentum L vertical upward
      drawArrow2D(ctx, cx, cy + 75, cx, cy - 95, '#64748B', 1.6);
      ctx.fillStyle = '#475569';
      ctx.font = 'bold 10px sans-serif';
      ctx.fillText('L (const)', cx - 54, cy - 86);

      if (cur) {
        const nutRad = (cur.nutationAngleDeg * Math.PI) / 180;
        const phiRot = props.timeS * 3.2;
        const coneR = Math.sin(nutRad) * 86;
        const coneTopY = cy - Math.cos(nutRad) * 86;

        // Nutation ellipse cone
        ctx.save();
        ctx.strokeStyle = sim.energyRuleStableWithDamping ? '#059669' : '#E11D48';
        ctx.setLineDash([4, 3]);
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.ellipse(cx, coneTopY, Math.max(4, coneR), Math.max(2, coneR * 0.28), 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();

        // Spacecraft body tilted at nutation angle
        const tipX = cx + coneR * Math.cos(phiRot);
        const tipY = coneTopY + coneR * 0.28 * Math.sin(phiRot);
        ctx.save();
        ctx.translate(cx, cy);
        const tiltAngle = Math.atan2(tipX - cx, cy - tipY);
        ctx.rotate(tiltAngle);
        ctx.fillStyle = '#1E293B';
        ctx.beginPath();
        ctx.roundRect(-16, -54, 32, 82, 5);
        ctx.fill();
        ctx.fillStyle = '#38BDF8';
        ctx.fillRect(-52, -16, 34, 14);
        ctx.fillRect(18, -16, 34, 14);
        ctx.restore();

        drawArrow2D(ctx, cx, cy, tipX, tipY, '#2563EB', 2.2);
        ctx.fillStyle = '#2563EB';
        ctx.font = 'bold 10px sans-serif';
        const spinLabelX = Math.min(pad + leftW - 72, Math.max(cx + 8, tipX + 6));
        const spinLabelY = Math.max(pad + 36, tipY + 4);
        ctx.fillText(`ê_${sim.spinAxis} (${cur.nutationAngleDeg.toFixed(1)}°)`, spinLabelX, spinLabelY, 68);
      }

      ctx.fillStyle = sim.energyRuleStableWithDamping ? '#047857' : '#B91C1C';
      ctx.font = 'bold 10.5px sans-serif';
      ctx.fillText(
        sim.energyRuleStableWithDamping
          ? 'Major-Axis Spin: Nutation Damps to Zero'
          : 'Non-Major Spin: Damping Drives Flat Spin',
        pad + 14,
        pad + cardH - 14,
        leftW - 28,
      );

      // Right card: T/T0 and Nutation angle
      const rx = rightX + 38;
      const ry = pad + 42;
      const rw = rightW - 54;
      const rh = cardH - 116;

      ctx.strokeStyle = '#94A3B8';
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.moveTo(rx, ry);
      ctx.lineTo(rx, ry + rh);
      ctx.lineTo(rx + rw, ry + rh);
      ctx.stroke();

      const drawCurve = (getter: (s: typeof sim.samples[number]) => number, col: string) => {
        ctx.strokeStyle = col;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        sim.samples.forEach((s, i) => {
          const sx = rx + (i / Math.max(1, sim.samples.length - 1)) * rw;
          const val = Math.max(0, Math.min(1, getter(s)));
          const sy = ry + rh - val * (rh - 10);
          if (i === 0) ctx.moveTo(sx, sy);
          else ctx.lineTo(sx, sy);
        });
        ctx.stroke();
      };
      drawCurve((s) => s.energyRatio / Math.max(1.05, ...sim.samples.map((x) => x.energyRatio)), '#2563EB');
      drawCurve((s) => s.nutationAngleDeg / 90, '#E11D48');

      ctx.font = 'bold 10px sans-serif';
      ctx.fillStyle = '#2563EB';
      ctx.fillText('T(t)/T₀', rx + 6, ry + 13);
      ctx.fillStyle = '#E11D48';
      ctx.fillText('θ_nut / 90°', rx + 58, ry + 13);

      ctx.fillStyle = '#334155';
      ctx.font = '10.5px sans-serif';
      ctx.fillText(
        `Linear Euler σ² = ${sim.eigenvalueSquared.toFixed(2)} (${sim.linearlyStable ? 'Undamped Stable' : 'Unstable'})`,
        rightX + 14,
        pad + cardH - 36,
        rightW - 28,
      );
      ctx.fillText(
        `With Damping: ${sim.energyRuleStableWithDamping ? 'Convergent (I_max)' : 'Divergent (Tumbling)'}`,
        rightX + 14,
        pad + cardH - 16,
        rightW - 28,
      );
      return;
    }

    // Reaction Wheel Slew OR Gravity-Gradient Stabilization
    const aeroMode =
      props.aerospaceMode === 'reaction-wheel-slew' ? 'reaction-wheel-slew' : 'gravity-gradient';
    const ctrl = simulateAerospaceControl({
      mode: aeroMode,
      spacecraftInertia: Math.max(12, props.inertia3 * 12),
      targetAngleDeg: props.targetSlewDeg,
      controlGainKp: props.controlKp,
      dampingKd: props.controlKd,
      totalTime: 14,
    });

    drawCard(ctx, pad, pad, leftW, cardH);
    drawCard(ctx, rightX, pad, rightW, cardH);

    ctx.fillStyle = '#0F172A';
    ctx.font = 'bold 11.5px sans-serif';
    ctx.fillText(
      aeroMode === 'reaction-wheel-slew' ? 'Spacecraft Reaction Wheel Slew' : 'Gravity-Gradient Libration',
      pad + 12,
      pad + 21,
    );
    ctx.fillText('Attitude θ(t) & Momentum Exchange', rightX + 12, pad + 21);

    const cx = pad + leftW * 0.5;
    const cy = pad + cardH * 0.52;
    const frac = ((props.timeS * 0.14) % 1 + 1) % 1;
    const idx = Math.min(ctrl.samples.length - 1, Math.floor(frac * (ctrl.samples.length - 1)));
    const cur = ctrl.samples[idx] ?? ctrl.samples[0];

    // Target reference ray
    const tgtRad = (ctrl.targetAngleDeg * Math.PI) / 180;
    ctx.save();
    ctx.strokeStyle = '#10B981';
    ctx.setLineDash([4, 3]);
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + Math.sin(tgtRad) * 105, cy - Math.cos(tgtRad) * 105);
    ctx.stroke();
    ctx.restore();
    ctx.fillStyle = '#047857';
    ctx.font = 'bold 10px sans-serif';
    ctx.fillText(
      aeroMode === 'reaction-wheel-slew' ? `Target ${ctrl.targetAngleDeg.toFixed(0)}°` : 'Nadir (0°)',
      cx + Math.sin(tgtRad) * 92 + 6,
      cy - Math.cos(tgtRad) * 92,
    );

    if (cur) {
      const attRad = (cur.attitudeDeg * Math.PI) / 180;
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(attRad);

      // Satellite bus & solar arrays
      ctx.fillStyle = '#1E293B';
      ctx.beginPath();
      ctx.roundRect(-24, -36, 48, 72, 6);
      ctx.fill();
      ctx.fillStyle = '#2563EB';
      ctx.fillRect(-82, -11, 54, 22);
      ctx.fillRect(28, -11, 54, 22);

      // Internal reaction wheel (rotates opposite!)
      if (aeroMode === 'reaction-wheel-slew') {
        ctx.save();
        ctx.rotate(-cur.wheelMomentum * 0.15);
        ctx.fillStyle = '#F59E0B';
        ctx.beginPath();
        ctx.arc(0, 0, 14, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#0F172A';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(-12, 0);
        ctx.lineTo(12, 0);
        ctx.moveTo(0, -12);
        ctx.lineTo(0, 12);
        ctx.stroke();
        ctx.restore();
      } else {
        // Gravity gradient boom
        ctx.fillStyle = '#64748B';
        ctx.fillRect(-3, -72, 6, 36);
        ctx.fillStyle = '#F59E0B';
        ctx.beginPath();
        ctx.arc(0, -76, 8, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      ctx.fillStyle = '#0F172A';
      ctx.font = 'bold 10.5px sans-serif';
      ctx.fillText(
        `θ = ${cur.attitudeDeg.toFixed(1)}° | Wheel h_w = ${cur.wheelMomentum.toFixed(2)} N·m·s`,
        pad + 14,
        pad + cardH - 14,
        leftW - 28,
      );
    }

    // Right card: attitude(t) and wheelMomentum(t)
    const rx = rightX + 38;
    const ry = pad + 42;
    const rw = rightW - 54;
    const rh = cardH - 116;

    const maxDeg = Math.max(15, Math.abs(ctrl.targetAngleDeg) * 1.4, ...ctrl.samples.map((s) => Math.abs(s.attitudeDeg) * 1.15));
    const maxHw = Math.max(1, ...ctrl.samples.map((s) => Math.abs(s.wheelMomentum) * 1.15));

    ctx.strokeStyle = '#94A3B8';
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(rx, ry);
    ctx.lineTo(rx, ry + rh);
    ctx.lineTo(rx + rw, ry + rh);
    ctx.stroke();

    const midY = ry + 0.5 * rh;
    ctx.strokeStyle = '#CBD5E1';
    ctx.beginPath();
    ctx.moveTo(rx, midY);
    ctx.lineTo(rx + rw, midY);
    ctx.stroke();

    // Target dashed line
    const yTgt = midY - (ctrl.targetAngleDeg / maxDeg) * (rh * 0.44);
    ctx.save();
    ctx.strokeStyle = '#10B981';
    ctx.setLineDash([4, 3]);
    ctx.beginPath();
    ctx.moveTo(rx, yTgt);
    ctx.lineTo(rx + rw, yTgt);
    ctx.stroke();
    ctx.restore();

    // Attitude curve
    ctx.strokeStyle = '#2563EB';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctrl.samples.forEach((s, i) => {
      const sx = rx + (i / Math.max(1, ctrl.samples.length - 1)) * rw;
      const sy = midY - (s.attitudeDeg / maxDeg) * (rh * 0.44);
      if (i === 0) ctx.moveTo(sx, sy);
      else ctx.lineTo(sx, sy);
    });
    ctx.stroke();

    // Wheel momentum curve
    if (aeroMode === 'reaction-wheel-slew') {
      ctx.strokeStyle = '#D97706';
      ctx.lineWidth = 1.9;
      ctx.beginPath();
      ctrl.samples.forEach((s, i) => {
        const sx = rx + (i / Math.max(1, ctrl.samples.length - 1)) * rw;
        const sy = midY - (s.wheelMomentum / maxHw) * (rh * 0.44);
        if (i === 0) ctx.moveTo(sx, sy);
        else ctx.lineTo(sx, sy);
      });
      ctx.stroke();
    }

    ctx.font = 'bold 10px sans-serif';
    ctx.fillStyle = '#2563EB';
    ctx.fillText('θ(t) [deg]', rx + 6, ry + 13);
    if (aeroMode === 'reaction-wheel-slew') {
      ctx.fillStyle = '#D97706';
      ctx.fillText('h_w(t)', rx + 76, ry + 13);
    }

    ctx.fillStyle = '#334155';
    ctx.font = '10.5px sans-serif';
    ctx.fillText(
      `Settling (±1°): ${ctrl.settlingTimeS.toFixed(1)} s | τ_max: ${ctrl.peakWheelTorque.toFixed(2)} N·m`,
      rightX + 14,
      pad + cardH - 36,
      rightW - 28,
    );
    ctx.fillText(
      `Total ΔH drift: ${ctrl.momentumConservationError.toExponential(1)} N·m·s`,
      rightX + 14,
      pad + cardH - 16,
      rightW - 28,
    );
  }, [size, props]);

  return (
    <div ref={containerRef} className="w-full overflow-hidden rounded-lg border border-slate-200 bg-white">
      <canvas
        ref={canvasRef}
        data-testid="arg-simulation-canvas"
        style={{ width: size.width, height: size.height }}
        className="block w-full"
      />
    </div>
  );
}
