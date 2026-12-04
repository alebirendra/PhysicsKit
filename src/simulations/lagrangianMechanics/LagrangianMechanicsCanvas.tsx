import { useEffect, useRef, useState } from 'react';
import type { DisplayOptionsState } from '../../components/simulation/SimulationWorkspace';
import {
  solveCyclicTableSystem,
  solveDoublePendulumRK4,
  solveEmLagrangianCycloid,
  solveSliderCrankKinematics,
  solveSlidingWedge,
  solveSphereDetachment,
  solveSpringPendulumRK4,
  solveVirtualWorkLever,
} from '../../services/physics/lagrangianMechanicsMath';

export type LagrangianCanvasMode =
  | 'lm-coords-virtual-work'
  | 'lm-constraints-multipliers'
  | 'lm-cyclic-energy-em'
  | 'lm-pendulums-coupled';

export type CoordsFocusMode = 'slider-crank' | 'virtual-work';
export type ConstraintsFocusMode = 'sphere-detachment' | 'sliding-wedge';
export type CyclicEmFocusMode = 'cyclic-table' | 'em-cyclotron';
export type PendulumsFocusMode = 'spring-pendulum' | 'double-pendulum';

export interface LagrangianMechanicsCanvasProps {
  mode: LagrangianCanvasMode;
  timeS: number;
  isPlaying: boolean;
  displayOptions: DisplayOptionsState;
  // 1. Coords & virtual work
  coordsFocus: CoordsFocusMode;
  crankRadiusM: number;
  rodLengthM: number;
  crankThetaDeg: number;
  crankOmegaRadS: number;
  sliderForceN: number;
  leverForceLeftN: number;
  leverForceRightN: number;
  leverArmLeftM: number;
  leverArmRightM: number;
  virtualDeltaThetaDeg: number;
  // 2. Constraints & multipliers
  constraintsFocus: ConstraintsFocusMode;
  domeRadiusM: number;
  domeThetaDeg: number;
  domeTheta0Deg: number;
  domeMassKg: number;
  wedgeMassKg: number;
  blockMassKg: number;
  wedgeAngleDeg: number;
  // 3. Cyclic & EM
  cyclicEmFocus: CyclicEmFocusMode;
  tableMassKg: number;
  hangingMassKg: number;
  tableR0M: number;
  tablePTheta: number;
  emChargeC: number;
  emMassKg: number;
  emFieldEyVm: number;
  emFieldBzT: number;
  emVx0Ms: number;
  // 4. Pendulums & coupled
  pendulumsFocus: PendulumsFocusMode;
  spMassKg: number;
  spK: number;
  spL0M: number;
  spR0M: number;
  spTheta0Deg: number;
  dpMass1Kg: number;
  dpMass2Kg: number;
  dpL1M: number;
  dpL2M: number;
  dpTheta1Deg: number;
  dpTheta2Deg: number;
}

function drawArrow(
  ctx: CanvasRenderingContext2D,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  color: string,
  width = 2.2,
  dashed = false
) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy);
  if (len < 3) return;
  const ang = Math.atan2(dy, dx);
  const head = Math.min(9, Math.max(5.5, len * 0.25));

  ctx.save();
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = width;
  if (dashed) ctx.setLineDash([4, 3]);
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.beginPath();
  ctx.moveTo(x2, y2);
  ctx.lineTo(x2 - head * Math.cos(ang - 0.42), y2 - head * Math.sin(ang - 0.42));
  ctx.lineTo(x2 - head * Math.cos(ang + 0.42), y2 - head * Math.sin(ang + 0.42));
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawSpringSegment(
  ctx: CanvasRenderingContext2D,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  coils: number,
  amplitudePx: number,
  color: string
) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy);
  if (len < 6) return;
  const ux = dx / len;
  const uy = dy / len;
  const nx = -uy;
  const ny = ux;
  const lead = Math.min(14, len * 0.14);
  const usable = Math.max(4, len - 2 * lead);

  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = 2.1;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x1 + ux * lead, y1 + uy * lead);
  const steps = coils * 2;
  for (let i = 1; i < steps; i++) {
    const t = i / steps;
    const sign = i % 2 === 1 ? 1 : -1;
    const dist = lead + t * usable;
    ctx.lineTo(x1 + ux * dist + nx * amplitudePx * sign, y1 + uy * dist + ny * amplitudePx * sign);
  }
  ctx.lineTo(x2 - ux * lead, y2 - uy * lead);
  ctx.lineTo(x2, y2);
  ctx.stroke();
  ctx.restore();
}

export function LagrangianMechanicsCanvas(props: LagrangianMechanicsCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [canvasBox, setCanvasBox] = useState({ width: 580, height: 390 });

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
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(340, rect.width || canvasBox.width);
    const h = Math.max(300, rect.height || canvasBox.height);
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    }

    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, w, h);

    ctx.fillStyle = '#F8FAFC';
    ctx.fillRect(0, 0, w, h);

    if (props.displayOptions.showGrid) {
      ctx.strokeStyle = '#E2E8F0';
      ctx.lineWidth = 1;
      for (let x = 24; x < w; x += 28) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      for (let y = 24; y < h; y += 28) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }
    }

    const padX = 22;
    ctx.font = '600 11.5px Inter, system-ui, sans-serif';

    // ---------------------------------------------------------
    // 1. GENERALIZED COORDINATES & VIRTUAL WORK
    // ---------------------------------------------------------
    if (props.mode === 'lm-coords-virtual-work') {
      if (props.coordsFocus === 'slider-crank') {
        const effDeg =
          ((props.crankThetaDeg + (props.isPlaying ? props.timeS * props.crankOmegaRadS * (180 / Math.PI) : 0)) %
            360 +
            360) %
          360;
        const res = solveSliderCrankKinematics(
          props.crankRadiusM,
          props.rodLengthM,
          effDeg,
          props.crankOmegaRadS,
          props.sliderForceN
        );

        ctx.fillStyle = '#0F172A';
        ctx.fillText('Slider-Crank Mechanism · Generalized Coordinate q₁ = θ₁, Q_θ = F · ∂x/∂θ₁', padX, 24);

        const mechCenterY = h * 0.54;
        const maxSpan = props.crankRadiusM + props.rodLengthM;
        const leftAreaW = w * 0.56 - padX;
        const scale = Math.min((leftAreaW - 44) / (props.crankRadiusM + maxSpan), (h * 0.48) / (2 * props.crankRadiusM));
        const ox = padX + props.crankRadiusM * scale + 28;

        // Horizontal track
        ctx.strokeStyle = '#94A3B8';
        ctx.lineWidth = 1.6;
        ctx.setLineDash([4, 3]);
        ctx.beginPath();
        ctx.moveTo(ox - props.crankRadiusM * scale - 14, mechCenterY);
        ctx.lineTo(ox + maxSpan * scale + 36, mechCenterY);
        ctx.stroke();
        ctx.setLineDash([]);

        // Crank circle locus
        ctx.strokeStyle = '#CBD5E1';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(ox, mechCenterY, props.crankRadiusM * scale, 0, Math.PI * 2);
        ctx.stroke();

        const pinX = ox + res.pinXM * scale;
        const pinY = mechCenterY - res.pinYM * scale;
        const sliderX = ox + res.xSliderM * scale;

        // Angle arc
        ctx.strokeStyle = '#0284C7';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(ox, mechCenterY, Math.min(26, props.crankRadiusM * scale * 0.55), 0, -res.theta1Rad, true);
        ctx.stroke();

        // Crank arm
        ctx.strokeStyle = '#2563EB';
        ctx.lineWidth = 3.8;
        ctx.beginPath();
        ctx.moveTo(ox, mechCenterY);
        ctx.lineTo(pinX, pinY);
        ctx.stroke();

        // Connecting rod
        ctx.strokeStyle = '#334155';
        ctx.lineWidth = 3.2;
        ctx.beginPath();
        ctx.moveTo(pinX, pinY);
        ctx.lineTo(sliderX, mechCenterY);
        ctx.stroke();

        // Piston slider block
        ctx.fillStyle = '#DBEAFE';
        ctx.strokeStyle = '#1D4ED8';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(sliderX - 18, mechCenterY - 14, 36, 28, 4);
        ctx.fill();
        ctx.stroke();

        // Force arrow & velocity arrow
        if (props.displayOptions.showVectorLabels) {
          drawArrow(ctx, sliderX + 46, mechCenterY, sliderX + 18, mechCenterY, '#DC2626', 2.4);
          ctx.fillStyle = '#DC2626';
          ctx.fillText(`F_x = ${props.sliderForceN} N`, sliderX - 6, mechCenterY - 22);
        }
        const velPx = Math.max(-44, Math.min(44, res.sliderSpeedMs * 10));
        if (Math.abs(velPx) > 3) {
          drawArrow(ctx, sliderX, mechCenterY + 24, sliderX + velPx, mechCenterY + 24, '#059669', 2.2);
          ctx.fillStyle = '#059669';
          ctx.fillText(`v_x`, sliderX + velPx + (velPx >= 0 ? 4 : -18), mechCenterY + 28);
        }

        // Hinge & pin joints
        ctx.fillStyle = '#0F172A';
        ctx.beginPath();
        ctx.arc(ox, mechCenterY, 5, 0, Math.PI * 2);
        ctx.arc(pinX, pinY, 4.5, 0, Math.PI * 2);
        ctx.arc(sliderX, mechCenterY, 4, 0, Math.PI * 2);
        ctx.fill();

        // Right inset: Generalized Torque Q_theta vs theta_1
        const iLeft = w * 0.63;
        const iRight = w - padX;
        const iTop = 58;
        const iBot = h - 52;
        ctx.fillStyle = '#FFFFFF';
        ctx.strokeStyle = '#CBD5E1';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.roundRect(iLeft - 10, iTop - 16, iRight - iLeft + 20, iBot - iTop + 34, 8);
        ctx.fill();
        ctx.stroke();

        const samples = Array.from({ length: 73 }, (_, i) => {
          const d = i * 5;
          const r = solveSliderCrankKinematics(
            props.crankRadiusM,
            props.rodLengthM,
            d,
            props.crankOmegaRadS,
            props.sliderForceN
          );
          return { d, q: r.generalizedTorqueNm };
        });
        const maxAbsQ = Math.max(10, ...samples.map((s) => Math.abs(s.q)));
        const mapDegX = (d: number) => iLeft + (d / 360) * (iRight - iLeft);
        const mapQY = (q: number) => (iTop + iBot) * 0.5 - (q / (maxAbsQ * 1.15)) * ((iBot - iTop) * 0.44);

        ctx.strokeStyle = '#CBD5E1';
        ctx.setLineDash([3, 3]);
        ctx.beginPath();
        ctx.moveTo(iLeft, (iTop + iBot) * 0.5);
        ctx.lineTo(iRight, (iTop + iBot) * 0.5);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.strokeStyle = '#2563EB';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        samples.forEach((pt, idx) => {
          const sx = mapDegX(pt.d);
          const sy = mapQY(pt.q);
          if (idx === 0) ctx.moveTo(sx, sy);
          else ctx.lineTo(sx, sy);
        });
        ctx.stroke();

        ctx.fillStyle = '#DC2626';
        ctx.beginPath();
        ctx.arc(mapDegX(effDeg), mapQY(res.generalizedTorqueNm), 5.5, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#1E293B';
        ctx.fillText('Q_θ(θ₁) Generalized Torque', iLeft + 4, iTop - 1);
        ctx.fillStyle = '#2563EB';
        ctx.fillText(`θ₁ = ${effDeg.toFixed(1)}°`, padX, h - 14);
        ctx.fillStyle = '#059669';
        ctx.fillText(`x(θ₁) = ${res.xSliderM.toFixed(3)} m`, w * 0.28, h - 14);
        ctx.fillStyle = '#DC2626';
        ctx.fillText(`Q_θ = ${res.generalizedTorqueNm.toFixed(1)} N·m`, iLeft + 4, iBot + 11);
      } else {
        const res = solveVirtualWorkLever(
          props.leverForceLeftN,
          props.leverForceRightN,
          props.leverArmLeftM,
          props.leverArmRightM,
          props.virtualDeltaThetaDeg
        );

        ctx.fillStyle = '#0F172A';
        ctx.fillText("Principle of Virtual Work & D'Alembert · δW = (F₁l₁ − F₂l₂) δθ", padX, 24);

        const pivotX = w * 0.34;
        const pivotY = h * 0.48;
        const totalArms = props.leverArmLeftM + props.leverArmRightM;
        const pxPerM = Math.min((w * 0.48) / Math.max(1.5, totalArms), 74);

        // Support fulcrum triangle
        ctx.fillStyle = '#E2E8F0';
        ctx.strokeStyle = '#475569';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(pivotX, pivotY + 4);
        ctx.lineTo(pivotX - 18, pivotY + 34);
        ctx.lineTo(pivotX + 18, pivotY + 34);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Fulcrum normal reaction R (does ZERO virtual work!)
        drawArrow(ctx, pivotX, pivotY + 34, pivotX, pivotY - 48, '#059669', 2.2);
        ctx.fillStyle = '#059669';
        ctx.fillText(`R = ${res.pivotReactionN.toFixed(0)} N (δW_R = 0)`, pivotX - 48, pivotY - 56);

        const lx = pivotX - props.leverArmLeftM * pxPerM;
        const rx = pivotX + props.leverArmRightM * pxPerM;

        // Horizontal reference bar
        ctx.strokeStyle = '#334155';
        ctx.lineWidth = 4.2;
        ctx.beginPath();
        ctx.moveTo(lx, pivotY);
        ctx.lineTo(rx, pivotY);
        ctx.stroke();

        // Virtual displaced dashed beam
        const shimmer = props.isPlaying ? Math.sin(props.timeS * 3.0) : 1;
        const dRad = ((props.virtualDeltaThetaDeg * Math.PI) / 180) * shimmer;
        const lxGhost = pivotX - props.leverArmLeftM * pxPerM * Math.cos(dRad);
        const lyGhost = pivotY + props.leverArmLeftM * pxPerM * Math.sin(dRad);
        const rxGhost = pivotX + props.leverArmRightM * pxPerM * Math.cos(dRad);
        const ryGhost = pivotY - props.leverArmRightM * pxPerM * Math.sin(dRad);

        ctx.strokeStyle = '#2563EB';
        ctx.lineWidth = 2.4;
        ctx.setLineDash([5, 4]);
        ctx.beginPath();
        ctx.moveTo(lxGhost, lyGhost);
        ctx.lineTo(rxGhost, ryGhost);
        ctx.stroke();
        ctx.setLineDash([]);

        // Applied downward loads
        drawArrow(ctx, lx, pivotY, lx, pivotY + 56, '#DC2626', 2.6);
        drawArrow(ctx, rx, pivotY, rx, pivotY + 56, '#D97706', 2.6);
        ctx.fillStyle = '#DC2626';
        ctx.fillText(`F₁=${props.leverForceLeftN}N`, lx - 24, pivotY + 72);
        ctx.fillStyle = '#D97706';
        ctx.fillText(`F₂=${props.leverForceRightN}N`, rx - 24, pivotY + 72);

        // Virtual displacement arrows
        if (Math.abs(lyGhost - pivotY) > 4) {
          drawArrow(ctx, lx - 12, pivotY, lx - 12, lyGhost, '#2563EB', 1.8);
          drawArrow(ctx, rx + 12, pivotY, rx + 12, ryGhost, '#2563EB', 1.8);
          ctx.fillStyle = '#1D4ED8';
          ctx.fillText('δr₁', lx - 32, (pivotY + lyGhost) * 0.5);
          ctx.fillText('δr₂', rx + 18, (pivotY + ryGhost) * 0.5);
        }

        // Pivot dot
        ctx.fillStyle = '#0F172A';
        ctx.beginPath();
        ctx.arc(pivotX, pivotY, 5, 0, Math.PI * 2);
        ctx.fill();

        // Right inset: Virtual work budget
        const iLeft = w * 0.65;
        const iRight = w - padX;
        const iTop = 58;
        const iBot = h - 48;
        ctx.fillStyle = '#FFFFFF';
        ctx.strokeStyle = '#CBD5E1';
        ctx.beginPath();
        ctx.roundRect(iLeft - 10, iTop - 16, iRight - iLeft + 20, iBot - iTop + 30, 8);
        ctx.fill();
        ctx.stroke();

        const dThRad = (props.virtualDeltaThetaDeg * Math.PI) / 180;
        const w1 = props.leverForceLeftN * res.virtualDispLeftM;
        const w2 = -props.leverForceRightN * (-res.virtualDispRightM);
        const wNet = res.netVirtualWorkJ;
        const maxBar = Math.max(5, Math.abs(w1), Math.abs(w2), Math.abs(wNet));
        const zeroY = (iTop + iBot) * 0.54;
        const barH = (iBot - iTop) * 0.34;
        const bars = [
          { label: 'δW₁', val: w1, color: '#DC2626' },
          { label: 'δW₂', val: w2, color: '#D97706' },
          { label: 'ΣδW', val: wNet, color: Math.abs(wNet) < 0.25 ? '#059669' : '#2563EB' },
        ];
        ctx.strokeStyle = '#CBD5E1';
        ctx.beginPath();
        ctx.moveTo(iLeft, zeroY);
        ctx.lineTo(iRight, zeroY);
        ctx.stroke();

        const bw = (iRight - iLeft) / 4.2;
        bars.forEach((b, idx) => {
          const bx = iLeft + 10 + idx * ((iRight - iLeft - 12) / 3);
          const bh = (b.val / maxBar) * barH;
          ctx.fillStyle = b.color;
          ctx.fillRect(bx, bh >= 0 ? zeroY - bh : zeroY, bw, Math.abs(bh));
          ctx.fillStyle = '#334155';
          ctx.fillText(b.label, bx + 2, iBot - 4);
        });

        ctx.fillStyle = '#1E293B';
        ctx.fillText(`Virtual Work (δθ=${(dThRad * 1000).toFixed(0)} mrad)`, iLeft + 2, iTop - 1);

        const eqOk = Math.abs(res.netGeneralizedTorqueNm) < 0.5;
        ctx.fillStyle = eqOk ? '#059669' : '#2563EB';
        ctx.fillText(
          eqOk
            ? 'Static Equilibrium: δW = 0 (F₁l₁ = F₂l₂)'
            : `D'Alembert Torque Q_θ = ${res.netGeneralizedTorqueNm.toFixed(1)} N·m → α = ${res.angularAccelRadS2.toFixed(2)} rad/s²`,
          padX,
          h - 14
        );
      }

      // ---------------------------------------------------------
      // 2. CONSTRAINTS & LAGRANGE MULTIPLIERS
      // ---------------------------------------------------------
    } else if (props.mode === 'lm-constraints-multipliers') {
      if (props.constraintsFocus === 'sphere-detachment') {
        const res = solveSphereDetachment(
          props.domeRadiusM,
          props.domeThetaDeg,
          props.domeTheta0Deg,
          props.domeMassKg
        );

        ctx.fillStyle = '#0F172A';
        ctx.fillText('Dome Detachment via Lagrange Multiplier · λ(θ) = N = mg(3cosθ − 2cosθ₀)', padX, 24);

        const cx = w * 0.31;
        const cy = h - 46;
        const rPx = Math.min(w * 0.24, h - 108);

        // Base floor & dome semicircle
        ctx.strokeStyle = '#94A3B8';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(cx - rPx - 24, cy);
        ctx.lineTo(cx + rPx + 24, cy);
        ctx.stroke();

        ctx.fillStyle = '#E2E8F0';
        ctx.strokeStyle = '#334155';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(cx, cy, rPx, Math.PI, 0, false);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Critical detachment angle marker
        const cX = cx + rPx * Math.sin(res.thetaDetachRad);
        const cY = cy - rPx * Math.cos(res.thetaDetachRad);
        ctx.strokeStyle = '#DC2626';
        ctx.setLineDash([4, 3]);
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cX, cY);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = '#DC2626';
        ctx.beginPath();
        ctx.arc(cX, cY, 4.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillText(`θ_c=${res.thetaDetachDeg.toFixed(1)}°`, cX + 8, cY - 4);

        // Determine animated or inspected bead angle
        const maxFallDeg = 76;
        const animDeg = props.isPlaying
          ? props.domeTheta0Deg + ((props.timeS * 24) % Math.max(8, maxFallDeg - props.domeTheta0Deg))
          : props.domeThetaDeg;
        const activeRes = solveSphereDetachment(
          props.domeRadiusM,
          animDeg,
          props.domeTheta0Deg,
          props.domeMassKg
        );
        const th = activeRes.thetaRad;

        let bx = cx + rPx * Math.sin(th);
        let by = cy - rPx * Math.cos(th);
        // If detached beyond thetaDetachRad, float slightly off dome tangent
        if (activeRes.isDetached) {
          const excess = th - activeRes.thetaDetachRad;
          bx += rPx * 0.45 * excess * excess;
          by -= rPx * 0.1 * excess;
        }

        ctx.strokeStyle = '#2563EB';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(bx, by);
        ctx.stroke();

        ctx.fillStyle = activeRes.isDetached ? '#D97706' : '#2563EB';
        ctx.beginPath();
        ctx.arc(bx, by, 7, 0, Math.PI * 2);
        ctx.fill();

        // Normal multiplier arrow if attached
        if (activeRes.normalForceN > 0.05) {
          const nLen = 46 * (activeRes.normalForceN / (props.domeMassKg * 9.81));
          drawArrow(
            ctx,
            bx,
            by,
            bx + nLen * Math.sin(th),
            by - nLen * Math.cos(th),
            '#059669',
            2.5
          );
          ctx.fillStyle = '#059669';
          ctx.fillText(`N=λ`, bx + nLen * Math.sin(th) + 6, by - nLen * Math.cos(th));
        }
        drawArrow(ctx, bx, by, bx, by + 38, '#0F172A', 2.0);

        // Right inset: Normal reaction N/(mg) curve vs theta
        const iLeft = w * 0.62;
        const iRight = w - padX;
        const iTop = 58;
        const iBot = h - 52;
        ctx.fillStyle = '#FFFFFF';
        ctx.strokeStyle = '#CBD5E1';
        ctx.beginPath();
        ctx.roundRect(iLeft - 10, iTop - 16, iRight - iLeft + 20, iBot - iTop + 34, 8);
        ctx.fill();
        ctx.stroke();

        const plotPts = Array.from({ length: 46 }, (_, i) => {
          const d = i * 2;
          const thR = (d * Math.PI) / 180;
          const th0R = (props.domeTheta0Deg * Math.PI) / 180;
          const rawRatio = 3 * Math.cos(thR) - 2 * Math.cos(th0R);
          return { d, ratio: Math.max(-0.2, rawRatio) };
        });

        const mapDX = (d: number) => iLeft + (d / 90) * (iRight - iLeft);
        const mapNY = (r: number) => iBot - 16 - ((r + 0.25) / 1.45) * (iBot - iTop - 26);

        ctx.strokeStyle = '#CBD5E1';
        ctx.setLineDash([3, 3]);
        ctx.beginPath();
        ctx.moveTo(iLeft, mapNY(0));
        ctx.lineTo(iRight, mapNY(0));
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.strokeStyle = '#059669';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        plotPts.forEach((pt, idx) => {
          const sx = mapDX(pt.d);
          const sy = mapNY(Math.max(0, pt.ratio));
          if (idx === 0) ctx.moveTo(sx, sy);
          else ctx.lineTo(sx, sy);
        });
        ctx.stroke();

        ctx.fillStyle = activeRes.isDetached ? '#D97706' : '#2563EB';
        ctx.beginPath();
        ctx.arc(
          mapDX(animDeg),
          mapNY(activeRes.normalForceN / (props.domeMassKg * 9.81)),
          5.5,
          0,
          Math.PI * 2
        );
        ctx.fill();

        ctx.fillStyle = '#1E293B';
        ctx.fillText('Multiplier λ(θ) / mg', iLeft + 6, iTop - 1);
        ctx.fillStyle = activeRes.isDetached ? '#D97706' : '#059669';
        ctx.fillText(
          activeRes.isDetached
            ? `θ = ${animDeg.toFixed(1)}° ≥ θ_c → Detached (N = 0)`
            : `θ = ${animDeg.toFixed(1)}° → N = λ = ${activeRes.normalForceN.toFixed(2)} N`,
          padX,
          h - 14
        );
      } else {
        const res = solveSlidingWedge(props.blockMassKg, props.wedgeMassKg, props.wedgeAngleDeg);

        ctx.fillStyle = '#0F172A';
        ctx.fillText('Frictionless Sliding Wedge · Free Recoil X(t) & Slope Slide s(t)', padX, 24);

        const floorY = h - 54;
        const alpha = (props.wedgeAngleDeg * Math.PI) / 180;
        const wedgeW = 148;
        const wedgeH = Math.min(148, wedgeW * Math.tan(alpha));
        const maxTime = Math.sqrt(Math.max(0.2, (2 * 0.9) / Math.max(0.4, res.blockAccelAlongSlopeMs2)));
        const tAnim = props.isPlaying ? props.timeS % (maxTime + 0.6) : maxTime * 0.55;
        const fracT = Math.min(tAnim, maxTime);

        // Displacement in pixels
        const scalePx = 92;
        const wedgeShiftX = 0.5 * res.wedgeRecoilAccelMs2 * fracT * fracT * scalePx;
        const slideDistPx = 0.5 * res.blockAccelAlongSlopeMs2 * fracT * fracT * scalePx;

        const baseLeftX = w * 0.25 + wedgeShiftX;
        const baseRightX = baseLeftX + wedgeW;

        // Floor
        ctx.strokeStyle = '#64748B';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(padX, floorY);
        ctx.lineTo(w * 0.64, floorY);
        ctx.stroke();

        // Stationary CM reference dashed line
        ctx.strokeStyle = '#CBD5E1';
        ctx.setLineDash([4, 3]);
        ctx.beginPath();
        ctx.moveTo(w * 0.34, 48);
        ctx.lineTo(w * 0.34, floorY + 8);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = '#64748B';
        ctx.fillText('CM = const', w * 0.34 + 6, 62);

        // Wedge triangle (right angle at bottom-left, slope descending left->right)
        ctx.fillStyle = '#E2E8F0';
        ctx.strokeStyle = '#334155';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(baseLeftX, floorY);
        ctx.lineTo(baseRightX, floorY);
        ctx.lineTo(baseLeftX, floorY - wedgeH);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Block position along hypotenuse starting near top-left
        const hypLen = Math.hypot(wedgeW, wedgeH);
        const sPx = Math.min(hypLen - 28, 22 + slideDistPx);
        const ux = wedgeW / hypLen;
        const uy = wedgeH / hypLen;
        const bx = baseLeftX + ux * sPx;
        const by = floorY - wedgeH + uy * sPx;

        ctx.save();
        ctx.translate(bx, by);
        ctx.rotate(alpha);
        ctx.fillStyle = '#DBEAFE';
        ctx.strokeStyle = '#2563EB';
        ctx.lineWidth = 2;
        ctx.fillRect(-16, -24, 32, 24);
        ctx.strokeRect(-16, -24, 32, 24);
        ctx.restore();

        // Normal constraint force N
        const nx = Math.sin(alpha);
        const ny = -Math.cos(alpha);
        drawArrow(ctx, bx, by - 12, bx + nx * 42, by - 12 + ny * 42, '#059669', 2.4);
        ctx.fillStyle = '#059669';
        ctx.fillText('N', bx + nx * 46, by - 12 + ny * 46);

        // Wedge recoil arrow
        drawArrow(ctx, baseLeftX + 18, floorY + 14, baseLeftX - 24, floorY + 14, '#DC2626', 2.2);
        ctx.fillStyle = '#DC2626';
        ctx.fillText(`Ẍ=${res.wedgeRecoilAccelMs2.toFixed(2)}`, baseLeftX - 38, floorY + 30);

        // Right inset: Momentum balance card
        const iLeft = w * 0.67;
        const iRight = w - padX;
        const iTop = 58;
        const iBot = h - 48;
        ctx.fillStyle = '#FFFFFF';
        ctx.strokeStyle = '#CBD5E1';
        ctx.beginPath();
        ctx.roundRect(iLeft - 10, iTop - 16, iRight - iLeft + 20, iBot - iTop + 30, 8);
        ctx.fill();
        ctx.stroke();

        const pWedge = props.wedgeMassKg * res.wedgeRecoilAccelMs2 * fracT;
        const pBlock = props.blockMassKg * res.blockLabAccelXMs2 * fracT;
        const maxP = Math.max(0.5, Math.abs(pWedge), Math.abs(pBlock));
        const midY = (iTop + iBot) * 0.5;
        const barScale = (iRight - iLeft - 24) * 0.45;
        ctx.strokeStyle = '#CBD5E1';
        ctx.beginPath();
        ctx.moveTo((iLeft + iRight) * 0.5, iTop + 20);
        ctx.lineTo((iLeft + iRight) * 0.5, iBot - 12);
        ctx.stroke();

        const cxBar = (iLeft + iRight) * 0.5;
        ctx.fillStyle = '#DC2626';
        ctx.fillRect(cxBar + (pWedge / maxP) * barScale, midY - 34, -(pWedge / maxP) * barScale, 20);
        ctx.fillStyle = '#2563EB';
        ctx.fillRect(cxBar, midY + 4, (pBlock / maxP) * barScale, 20);

        ctx.fillStyle = '#1E293B';
        ctx.fillText('Horizontal Momentum', iLeft + 6, iTop - 1);
        ctx.fillStyle = '#DC2626';
        ctx.fillText(`M·Ẋ = ${pWedge.toFixed(2)}`, iLeft + 6, midY - 40);
        ctx.fillStyle = '#2563EB';
        ctx.fillText(`m·ẋ_m = +${pBlock.toFixed(2)}`, iLeft + 6, midY + 40);

        ctx.fillStyle = '#059669';
        ctx.fillText(`Normal N = ${res.normalForceN.toFixed(2)} N · ΣP_x = 0`, padX, h - 14);
      }

      // ---------------------------------------------------------
      // 3. CYCLIC COORDINATES, ENERGY & EM LAGRANGIAN
      // ---------------------------------------------------------
    } else if (props.mode === 'lm-cyclic-energy-em') {
      if (props.cyclicEmFocus === 'cyclic-table') {
        const res = solveCyclicTableSystem(
          props.tableMassKg,
          props.hangingMassKg,
          props.tableR0M,
          0,
          props.tablePTheta,
          8,
          240
        );

        ctx.fillStyle = '#0F172A';
        ctx.fillText('Table Particle + Hanging Mass · Ignorable θ ⇒ p_θ = mr²θ̇ = const', padX, 24);

        // Left: Top-down circular table view
        const cx = w * 0.28;
        const cy = h * 0.54;
        const tableR = Math.min(w * 0.22, h * 0.34);

        ctx.fillStyle = '#F1F5F9';
        ctx.strokeStyle = '#475569';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.arc(cx, cy, tableR, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Central hole
        ctx.fillStyle = '#1E293B';
        ctx.beginPath();
        ctx.arc(cx, cy, 5.5, 0, Math.PI * 2);
        ctx.fill();

        const maxR = Math.max(1.2, ...res.points.map((p) => p.r));
        const rScale = (tableR * 0.86) / maxR;

        // Orbit trail
        ctx.strokeStyle = 'rgba(37, 99, 235, 0.35)';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        res.points.forEach((pt, idx) => {
          const sx = cx + pt.r * rScale * Math.cos(pt.theta);
          const sy = cy - pt.r * rScale * Math.sin(pt.theta);
          if (idx === 0) ctx.moveTo(sx, sy);
          else ctx.lineTo(sx, sy);
        });
        ctx.stroke();

        // Equilibrium ring
        ctx.strokeStyle = '#059669';
        ctx.setLineDash([4, 3]);
        ctx.beginPath();
        ctx.arc(cx, cy, Math.min(tableR * 0.92, res.eqRadiusM * rScale), 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);

        const animFrac = props.isPlaying ? ((((props.timeS % 8) + 8) % 8) / 8) : 0.25;
        const idx = Math.max(0, Math.min(res.points.length - 1, Math.floor((Number.isFinite(animFrac) ? animFrac : 0) * (res.points.length - 1))));
        const cur = res.points[idx];
        const px = cx + cur.r * rScale * Math.cos(cur.theta);
        const py = cy - cur.r * rScale * Math.sin(cur.theta);

        // String to particle
        ctx.strokeStyle = '#0F172A';
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(px, py);
        ctx.stroke();

        ctx.fillStyle = '#DC2626';
        ctx.beginPath();
        ctx.arc(px, py, 6.5, 0, Math.PI * 2);
        ctx.fill();

        // Right panels: Top = r(t), Bottom = p_theta & h
        const iLeft = w * 0.56;
        const iRight = w - padX;
        const topBoxT = 52;
        const topBoxB = h * 0.5 - 8;
        const botBoxT = h * 0.54;
        const botBoxB = h - 46;

        [
          { t: topBoxT, b: topBoxB, title: 'Radial Oscillation r(t) vs r_eq' },
          { t: botBoxT, b: botBoxB, title: 'Conserved p_θ (green) vs ω(t) (blue)' },
        ].forEach((box) => {
          ctx.fillStyle = '#FFFFFF';
          ctx.strokeStyle = '#CBD5E1';
          ctx.beginPath();
          ctx.roundRect(iLeft - 8, box.t - 12, iRight - iLeft + 16, box.b - box.t + 16, 6);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = '#1E293B';
          ctx.fillText(box.title, iLeft, box.t + 1);
        });

        const mapTX = (t: number) => iLeft + (t / 8) * (iRight - iLeft);
        const rMin = Math.min(...res.points.map((p) => p.r)) * 0.9;
        const rMax = Math.max(...res.points.map((p) => p.r), rMin + 0.3) * 1.05;
        const mapRY = (r: number) => topBoxB - 4 - ((r - rMin) / (rMax - rMin)) * (topBoxB - topBoxT - 20);

        ctx.strokeStyle = '#059669';
        ctx.setLineDash([3, 3]);
        ctx.beginPath();
        ctx.moveTo(iLeft, mapRY(res.eqRadiusM));
        ctx.lineTo(iRight, mapRY(res.eqRadiusM));
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.strokeStyle = '#2563EB';
        ctx.lineWidth = 2;
        ctx.beginPath();
        res.points.forEach((pt, i) => {
          const sx = mapTX(pt.t);
          const sy = mapRY(pt.r);
          if (i === 0) ctx.moveTo(sx, sy);
          else ctx.lineTo(sx, sy);
        });
        ctx.stroke();

        ctx.fillStyle = '#DC2626';
        ctx.beginPath();
        ctx.arc(mapTX(cur.t), mapRY(cur.r), 4.5, 0, Math.PI * 2);
        ctx.fill();

        const maxW = Math.max(1, ...res.points.map((p) => p.omega), props.tablePTheta * 1.2);
        const mapWY = (val: number) => botBoxB - 4 - (val / maxW) * (botBoxB - botBoxT - 20);

        ctx.strokeStyle = '#059669';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(iLeft, mapWY(props.tablePTheta));
        ctx.lineTo(iRight, mapWY(props.tablePTheta));
        ctx.stroke();

        ctx.strokeStyle = '#2563EB';
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        res.points.forEach((pt, i) => {
          const sx = mapTX(pt.t);
          const sy = mapWY(pt.omega);
          if (i === 0) ctx.moveTo(sx, sy);
          else ctx.lineTo(sx, sy);
        });
        ctx.stroke();

        ctx.fillStyle = '#059669';
        ctx.fillText(`p_θ = ${props.tablePTheta.toFixed(2)} kg·m²/s · r_eq = ${res.eqRadiusM.toFixed(2)} m`, padX, h - 14);
      } else {
        const res = solveEmLagrangianCycloid(
          props.emChargeC,
          props.emMassKg,
          props.emFieldEyVm,
          props.emFieldBzT,
          props.emVx0Ms,
          0,
          6,
          240
        );

        ctx.fillStyle = '#0F172A';
        ctx.fillText('Crossed E×B Drift · Landau Gauge p_x = mv_x − qBy = const (L = ½mv² + q v·A − qφ)', padX, 24);

        // Left: Cycloidal trajectory in (x,y)
        const pLeft = padX + 10;
        const pRight = w * 0.56;
        const pTop = 52;
        const pBot = h - 46;

        const xs = res.points.map((p) => p.x);
        const ys = res.points.map((p) => p.y);
        const xMin = Math.min(-0.5, ...xs) - 0.3;
        const xMax = Math.max(2, ...xs) + 0.3;
        const yMin = Math.min(-0.5, ...ys) - 0.4;
        const yMax = Math.max(0.5, ...ys) + 0.4;

        const mapX = (x: number) => pLeft + ((x - xMin) / (xMax - xMin)) * (pRight - pLeft);
        const mapY = (y: number) => pBot - ((y - yMin) / (yMax - yMin)) * (pBot - pTop);

        // E-field vertical indicators
        for (let xi = pLeft + 24; xi < pRight - 10; xi += 56) {
          drawArrow(ctx, xi, pBot - 16, xi, pTop + 18, 'rgba(220, 38, 38, 0.25)', 1.6);
        }
        ctx.fillStyle = '#DC2626';
        ctx.fillText('E ↑', pLeft + 6, pTop + 14);
        ctx.fillStyle = '#0284C7';
        ctx.fillText('B ⊙ (out)', pLeft + 40, pTop + 14);

        // Path
        ctx.strokeStyle = '#2563EB';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        res.points.forEach((pt, idx) => {
          const sx = mapX(pt.x);
          const sy = mapY(pt.y);
          if (idx === 0) ctx.moveTo(sx, sy);
          else ctx.lineTo(sx, sy);
        });
        ctx.stroke();

        const animFrac = props.isPlaying ? ((((props.timeS % 6) + 6) % 6) / 6) : 0.4;
        const idx = Math.max(0, Math.min(res.points.length - 1, Math.floor((Number.isFinite(animFrac) ? animFrac : 0) * (res.points.length - 1))));
        const cur = res.points[idx];
        ctx.fillStyle = '#DC2626';
        ctx.beginPath();
        ctx.arc(mapX(cur.x), mapY(cur.y), 6, 0, Math.PI * 2);
        ctx.fill();

        // Right inset: Canonical p_x (flat!) vs kinetic mv_x
        const iLeft = w * 0.62;
        const iRight = w - padX;
        const iTop = 58;
        const iBot = h - 52;
        ctx.fillStyle = '#FFFFFF';
        ctx.strokeStyle = '#CBD5E1';
        ctx.beginPath();
        ctx.roundRect(iLeft - 10, iTop - 16, iRight - iLeft + 20, iBot - iTop + 34, 8);
        ctx.fill();
        ctx.stroke();

        const allP = res.points.flatMap((p) => [p.kineticPx, p.canonicalPx]);
        const pMin = Math.min(...allP) - 0.5;
        const pMax = Math.max(...allP) + 0.5;
        const mapPT = (t: number) => iLeft + (t / 6) * (iRight - iLeft);
        const mapPY = (p: number) => iBot - 12 - ((p - pMin) / (pMax - pMin)) * (iBot - iTop - 22);

        // Canonical p_x = const
        ctx.strokeStyle = '#059669';
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        res.points.forEach((pt, i) => {
          const sx = mapPT(pt.t);
          const sy = mapPY(pt.canonicalPx);
          if (i === 0) ctx.moveTo(sx, sy);
          else ctx.lineTo(sx, sy);
        });
        ctx.stroke();

        // Oscillating kinetic mv_x
        ctx.strokeStyle = '#2563EB';
        ctx.lineWidth = 2;
        ctx.beginPath();
        res.points.forEach((pt, i) => {
          const sx = mapPT(pt.t);
          const sy = mapPY(pt.kineticPx);
          if (i === 0) ctx.moveTo(sx, sy);
          else ctx.lineTo(sx, sy);
        });
        ctx.stroke();

        ctx.fillStyle = '#1E293B';
        ctx.fillText('Canonical p_x vs Kinetic mv_x', iLeft + 2, iTop - 1);
        ctx.fillStyle = '#059669';
        ctx.fillText(`p_x = const = ${res.canonicalPxConstant.toFixed(2)}`, padX, h - 14);
        ctx.fillStyle = '#2563EB';
        ctx.fillText(`v_drift = E/B = ${res.driftVelocityXMs.toFixed(2)} m/s`, w * 0.45, h - 14);
      }

      // ---------------------------------------------------------
      // 4. PENDULUMS & COUPLED SYSTEMS
      // ---------------------------------------------------------
    } else if (props.mode === 'lm-pendulums-coupled') {
      if (props.pendulumsFocus === 'spring-pendulum') {
        const res = solveSpringPendulumRK4(
          props.spMassKg,
          props.spK,
          props.spL0M,
          props.spR0M,
          props.spTheta0Deg,
          10,
          320
        );

        ctx.fillStyle = '#0F172A';
        ctx.fillText('Elastic Spring Pendulum (r, θ) · Parametric Bounce-Swing Energy Exchange', padX, 24);

        const pivotX = w * 0.31;
        const pivotY = 58;
        const maxExtent = Math.max(1.8, ...res.points.map((p) => p.r)) * 1.05;
        const scale = (h - pivotY - 56) / maxExtent;

        // Trail
        const frac = props.isPlaying ? ((((props.timeS % 10) + 10) % 10) / 10) : 0.45;
        const curIdx = Math.max(0, Math.min(res.points.length - 1, Math.floor((Number.isFinite(frac) ? frac : 0) * (res.points.length - 1))));
        const startTrail = Math.max(0, curIdx - 110);

        ctx.strokeStyle = 'rgba(37, 99, 235, 0.42)';
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        for (let i = startTrail; i <= curIdx; i++) {
          const pt = res.points[i];
          const sx = pivotX + pt.x * scale;
          const sy = pivotY - pt.y * scale;
          if (i === startTrail) ctx.moveTo(sx, sy);
          else ctx.lineTo(sx, sy);
        }
        ctx.stroke();

        const cur = res.points[curIdx];
        const bx = pivotX + cur.x * scale;
        const by = pivotY - cur.y * scale;

        // Pivot bar
        ctx.strokeStyle = '#334155';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(pivotX - 28, pivotY);
        ctx.lineTo(pivotX + 28, pivotY);
        ctx.stroke();

        drawSpringSegment(ctx, pivotX, pivotY, bx, by, 10, 7, '#0F172A');

        ctx.fillStyle = '#DC2626';
        ctx.beginPath();
        ctx.arc(bx, by, 8 + props.spMassKg * 1.4, 0, Math.PI * 2);
        ctx.fill();

        // Right inset: r(t) & theta(t) normalized curves
        const iLeft = w * 0.61;
        const iRight = w - padX;
        const iTop = 58;
        const iBot = h - 52;
        ctx.fillStyle = '#FFFFFF';
        ctx.strokeStyle = '#CBD5E1';
        ctx.beginPath();
        ctx.roundRect(iLeft - 10, iTop - 16, iRight - iLeft + 20, iBot - iTop + 34, 8);
        ctx.fill();
        ctx.stroke();

        const mapTX = (t: number) => iLeft + (t / 10) * (iRight - iLeft);
        const rMin = Math.min(...res.points.map((p) => p.r)) - 0.1;
        const rMax = Math.max(...res.points.map((p) => p.r), rMin + 0.3) + 0.1;
        const midY = (iTop + iBot) * 0.52;
        const halfH = (iBot - iTop) * 0.38;

        ctx.strokeStyle = '#059669';
        ctx.lineWidth = 2;
        ctx.beginPath();
        res.points.forEach((pt, i) => {
          const sx = mapTX(pt.t);
          const sy = midY - ((pt.r - (rMin + rMax) * 0.5) / ((rMax - rMin) * 0.5)) * halfH * 0.85;
          if (i === 0) ctx.moveTo(sx, sy);
          else ctx.lineTo(sx, sy);
        });
        ctx.stroke();

        const thMax = Math.max(0.35, ...res.points.map((p) => Math.abs(p.theta)));
        ctx.strokeStyle = '#2563EB';
        ctx.lineWidth = 2;
        ctx.beginPath();
        res.points.forEach((pt, i) => {
          const sx = mapTX(pt.t);
          const sy = midY - (pt.theta / thMax) * halfH * 0.9;
          if (i === 0) ctx.moveTo(sx, sy);
          else ctx.lineTo(sx, sy);
        });
        ctx.stroke();

        ctx.fillStyle = '#1E293B';
        ctx.fillText('Radial r(t) (green) & θ(t) (blue)', iLeft + 4, iTop - 1);
        ctx.fillStyle = '#059669';
        ctx.fillText(`E = ${cur.totalEnergyJ.toFixed(2)} J (conserved)`, padX, h - 14);
        ctx.fillStyle = '#2563EB';
        ctx.fillText(`r_eq = ${res.staticStretchM.toFixed(2)} m`, w * 0.42, h - 14);
      } else {
        const res = solveDoublePendulumRK4(
          props.dpMass1Kg,
          props.dpMass2Kg,
          props.dpL1M,
          props.dpL2M,
          props.dpTheta1Deg,
          props.dpTheta2Deg,
          10,
          400
        );

        ctx.fillStyle = '#0F172A';
        ctx.fillText('Double Pendulum (θ₁, θ₂) · Coupled Euler-Lagrange Chaotic Trajectory', padX, 24);

        const pivotX = w * 0.32;
        const pivotY = h * 0.45;
        const totalL = props.dpL1M + props.dpL2M;
        const scale = Math.min(w * 0.25, h * 0.42) / totalL;

        const frac = props.isPlaying ? ((((props.timeS % 10) + 10) % 10) / 10) : 0.32;
        const curIdx = Math.max(0, Math.min(res.points.length - 1, Math.floor((Number.isFinite(frac) ? frac : 0) * (res.points.length - 1))));
        const startTrail = Math.max(0, curIdx - 140);

        // Chaotic trail of bob 2
        ctx.strokeStyle = 'rgba(220, 38, 38, 0.45)';
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        for (let i = startTrail; i <= curIdx; i++) {
          const pt = res.points[i];
          const sx = pivotX + pt.x2 * scale;
          const sy = pivotY - pt.y2 * scale;
          if (i === startTrail) ctx.moveTo(sx, sy);
          else ctx.lineTo(sx, sy);
        }
        ctx.stroke();

        const cur = res.points[curIdx];
        const x1 = pivotX + cur.x1 * scale;
        const y1 = pivotY - cur.y1 * scale;
        const x2 = pivotX + cur.x2 * scale;
        const y2 = pivotY - cur.y2 * scale;

        ctx.strokeStyle = '#334155';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(pivotX, pivotY);
        ctx.lineTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();

        ctx.fillStyle = '#0F172A';
        ctx.beginPath();
        ctx.arc(pivotX, pivotY, 4.5, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#2563EB';
        ctx.beginPath();
        ctx.arc(x1, y1, 6 + props.dpMass1Kg * 1.4, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#DC2626';
        ctx.beginPath();
        ctx.arc(x2, y2, 6 + props.dpMass2Kg * 1.4, 0, Math.PI * 2);
        ctx.fill();

        // Right inset: (theta1, theta2) trace + live Energy Conservation bar
        const iLeft = w * 0.62;
        const iRight = w - padX;
        const iTop = 58;
        const iBot = h - 52;
        ctx.fillStyle = '#FFFFFF';
        ctx.strokeStyle = '#CBD5E1';
        ctx.beginPath();
        ctx.roundRect(iLeft - 10, iTop - 16, iRight - iLeft + 20, iBot - iTop + 34, 8);
        ctx.fill();
        ctx.stroke();

        const pMax = Math.PI;
        const mapT1 = (t1: number) => {
          const wrapped = ((t1 + Math.PI) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI) - Math.PI;
          return iLeft + ((wrapped + pMax) / (2 * pMax)) * (iRight - iLeft);
        };
        const mapT2 = (t2: number) => {
          const wrapped = ((t2 + Math.PI) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI) - Math.PI;
          return iBot - 16 - ((wrapped + pMax) / (2 * pMax)) * (iBot - iTop - 28);
        };

        ctx.strokeStyle = 'rgba(37, 99, 235, 0.55)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        for (let i = Math.max(0, curIdx - 120); i <= curIdx; i++) {
          const pt = res.points[i];
          const sx = mapT1(pt.theta1);
          const sy = mapT2(pt.theta2);
          if (i === Math.max(0, curIdx - 120)) ctx.moveTo(sx, sy);
          else ctx.lineTo(sx, sy);
        }
        ctx.stroke();

        ctx.fillStyle = '#DC2626';
        ctx.beginPath();
        ctx.arc(mapT1(cur.theta1), mapT2(cur.theta2), 4.5, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#1E293B';
        ctx.fillText('Config Torus (θ₁, θ₂)', iLeft + 6, iTop - 1);
        ctx.fillStyle = '#059669';
        ctx.fillText(
          `E₀ = ${res.initialEnergyJ.toFixed(2)} J → E(t) = ${cur.totalEnergyJ.toFixed(2)} J`,
          padX,
          h - 14
        );
      }
    }

    ctx.restore();
  }, [props, canvasBox]);

  return (
    <canvas
      ref={canvasRef}
      data-testid="lm-canvas"
      className="w-full h-[360px] sm:h-[400px] block rounded-lg border border-slate-200 bg-slate-50"
      aria-label="Lagrangian Mechanics interactive physics canvas"
    />
  );
}
