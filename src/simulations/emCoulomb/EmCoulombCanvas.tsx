import { useEffect, useRef } from 'react';
import type { DisplayOptionsState } from '../../components/simulation/SimulationWorkspace';
import {
  computeChargeQuantization,
  computeChargedDiskRingForce,
  computeFiniteRodForce,
  computeMultiChargeSuperposition,
  computeSphereShellForce,
  simulateChargingMechanism,
  solveCollinearThreeChargeEquilibrium,
  solveElectrostaticDeflection,
  solveHangingSpheresEquilibrium,
  type ChargingMechanismMode,
} from '../../services/physics/emCoulombMath';

export type EmCoulombCanvasMode =
  | 'em-coulomb-charge-charging'
  | 'em-coulomb-point-superposition'
  | 'em-coulomb-continuous-distributions'
  | 'em-coulomb-equilibrium-apps';

interface EmCoulombCanvasProps {
  mode: EmCoulombCanvasMode;
  timeS: number;
  displayOptions: DisplayOptionsState;
  // Lab 1
  chargeSubmode: 'quantization' | 'charging';
  electronDelta: number;
  chargingMode: ChargingMechanismMode;
  initQA: number;
  initQB: number;
  radiusRatio: number;
  // Lab 2
  q1: number;
  q2: number;
  q0: number;
  targetX: number;
  targetY: number;
  // Lab 3
  contSubmode: 'rod' | 'ring-disk' | 'sphere-shell';
  ringOrDisk: 'ring' | 'disk';
  solidOrShell: 'solid-sphere' | 'spherical-shell';
  totalQ: number;
  geomSize: number;
  probeDist: number;
  // Lab 4
  eqSubmode: 'collinear' | 'hanging' | 'inkjet';
  eqQ1: number;
  eqQ2: number;
  eqSep: number;
  hangMassG: number;
  hangCharge: number;
  inkFieldKVm: number;
  inkSpeedMs: number;
}

function drawArrow(
  ctx: CanvasRenderingContext2D,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  color: string,
  width = 2.2,
  label?: string,
  labelOffset?: { dx: number; dy: number },
) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy);
  if (len < 3) return;
  const ux = dx / len;
  const uy = dy / len;
  ctx.save();
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = width;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();

  const head = 7;
  ctx.beginPath();
  ctx.moveTo(x2, y2);
  ctx.lineTo(x2 - head * ux + 3.4 * uy, y2 - head * uy - 3.4 * ux);
  ctx.lineTo(x2 - head * ux - 3.4 * uy, y2 - head * uy + 3.4 * ux);
  ctx.closePath();
  ctx.fill();

  if (label) {
    ctx.font = '700 10.5px ui-sans-serif, system-ui, sans-serif';
    ctx.fillText(label, x2 + (labelOffset?.dx ?? 6), y2 + (labelOffset?.dy ?? -4));
  }
  ctx.restore();
}

export function EmCoulombCanvas(props: EmCoulombCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    const w = Math.max(320, Math.round(rect.width));
    const h = Math.max(320, Math.round(rect.height));
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = '#F8FAFC';
    ctx.fillRect(0, 0, w, h);

    if (props.displayOptions.showGrid) {
      ctx.strokeStyle = '#E2E8F0';
      ctx.lineWidth = 1;
      for (let x = 0; x <= w; x += 32) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      for (let y = 0; y <= h; y += 32) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }
    }

    const { mode, timeS } = props;

    if (mode === 'em-coulomb-charge-charging') {
      if (props.chargeSubmode === 'quantization') {
        const res = computeChargeQuantization(props.electronDelta);
        const atomCx = w * 0.34;
        const atomCy = h * 0.52;

        ctx.fillStyle = '#0F172A';
        ctx.font = '700 12px ui-sans-serif, system-ui, sans-serif';
        ctx.fillText('Discrete Elementary Charge Spectrum (q = n·e)', 18, 26);

        // Orbit shells & core
        [52, 92].forEach((rad) => {
          ctx.strokeStyle = '#CBD5E1';
          ctx.lineWidth = 1.5;
          ctx.setLineDash([4, 4]);
          ctx.beginPath();
          ctx.arc(atomCx, atomCy, rad, 0, Math.PI * 2);
          ctx.stroke();
          ctx.setLineDash([]);
        });

        ctx.fillStyle = res.chargeC >= 0 ? '#DC2626' : '#2563EB';
        ctx.beginPath();
        ctx.arc(atomCx, atomCy, 22, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.font = '700 11px ui-sans-serif, system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(
          `${props.electronDelta > 0 ? '+' : ''}${props.electronDelta}e`,
          atomCx,
          atomCy + 4,
        );
        ctx.textAlign = 'left';

        const baseElectrons = 8;
        const displayedElectrons = Math.max(0, baseElectrons - props.electronDelta);
        for (let i = 0; i < displayedElectrons; i += 1) {
          const shell = i < 4 ? 52 : 92;
          const speed = i < 4 ? 1.4 : 0.9;
          const ang = (i * Math.PI * 2) / Math.max(1, displayedElectrons) + timeS * speed;
          const ex = atomCx + Math.cos(ang) * shell;
          const ey = atomCy + Math.sin(ang) * shell;
          ctx.fillStyle = '#0284C7';
          ctx.beginPath();
          ctx.arc(ex, ey, 5, 0, Math.PI * 2);
          ctx.fill();
        }

        // Quantization staircase on right
        const ladderX = w * 0.64;
        const ladderW = w * 0.28;
        ctx.strokeStyle = '#64748B';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(ladderX, 54);
        ctx.lineTo(ladderX, h - 38);
        ctx.stroke();

        for (let n = -8; n <= 8; n += 2) {
          const ly = h * 0.52 - n * 16;
          const isCurrent = Math.abs(props.electronDelta - n) <= 1;
          ctx.strokeStyle = n === props.electronDelta ? '#059669' : '#94A3B8';
          ctx.lineWidth = n === props.electronDelta ? 3 : 1.2;
          ctx.beginPath();
          ctx.moveTo(ladderX, ly);
          ctx.lineTo(ladderX + ladderW, ly);
          ctx.stroke();

          ctx.fillStyle = isCurrent ? '#0F172A' : '#64748B';
          ctx.font = n === props.electronDelta ? '700 10px ui-sans-serif' : '500 9.5px ui-sans-serif';
          ctx.fillText(`${n > 0 ? '+' : ''}${n}e`, ladderX - 30, ly + 3);
        }

        const activeY = h * 0.52 - props.electronDelta * 16;
        ctx.fillStyle = '#059669';
        ctx.beginPath();
        ctx.arc(ladderX + ladderW * 0.5, activeY, 6, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#065F46';
        ctx.font = '700 10.5px ui-sans-serif';
        ctx.fillText(`q = ${(res.chargeC * 1e18).toFixed(2)} × 10⁻¹⁸ C`, ladderX + 8, h - 22);
      } else {
        const res = simulateChargingMechanism(
          props.chargingMode,
          props.initQA,
          props.initQB,
          3.0,
          props.radiusRatio,
          0.72,
        );
        ctx.fillStyle = '#0F172A';
        ctx.font = '700 12px ui-sans-serif, system-ui, sans-serif';
        const titleMap: Record<ChargingMechanismMode, string> = {
          friction: 'Charging by Friction (Triboelectric Exchange)',
          conduction: 'Charging by Conduction (Equipotential V_A = V_B)',
          induction: 'Charging by Induction (Grounded Polarization)',
        };
        ctx.fillText(titleMap[props.chargingMode], 18, 26);

        const cAx = w * 0.30;
        const cBx = w * 0.68;
        const cy = h * 0.52;
        const rA = 42;
        const rB = Math.round(42 * Math.sqrt(props.radiusRatio));

        const colFor = (q: number) => (q > 0.05 ? '#FEE2E2' : q < -0.05 ? '#DBEAFE' : '#F1F5F9');
        const strokeFor = (q: number) => (q > 0.05 ? '#DC2626' : q < -0.05 ? '#2563EB' : '#64748B');

        if (props.chargingMode === 'conduction') {
          ctx.strokeStyle = '#0F172A';
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.moveTo(cAx + rA, cy);
          ctx.lineTo(cBx - rB, cy);
          ctx.stroke();

          // Animated flowing charge packets along wire
          for (let k = 0; k < 4; k += 1) {
            const frac = ((timeS * 0.6 + k * 0.25) % 1);
            const px = cAx + rA + frac * Math.max(20, cBx - rB - (cAx + rA));
            ctx.fillStyle = '#059669';
            ctx.beginPath();
            ctx.arc(px, cy, 4, 0, Math.PI * 2);
            ctx.fill();
          }
        } else if (props.chargingMode === 'friction') {
          const pulse = 0.5 + 0.5 * Math.sin(timeS * 4);
          ctx.strokeStyle = '#D97706';
          ctx.lineWidth = 2.2;
          ctx.setLineDash([5, 4]);
          ctx.beginPath();
          ctx.moveTo(cAx + rA + 6, cy - 8);
          ctx.lineTo(cBx - rB - 6, cy - 8);
          ctx.stroke();
          ctx.setLineDash([]);
          const ex = cAx + rA + 10 + pulse * Math.max(15, cBx - rB - cAx - rA - 20);
          ctx.fillStyle = '#D97706';
          ctx.beginPath();
          ctx.arc(ex, cy - 8, 5, 0, Math.PI * 2);
          ctx.fill();
          ctx.font = '700 10px ui-sans-serif';
          ctx.fillText('e⁻ hop', (cAx + cBx) * 0.5 - 16, cy - 22);
        } else {
          // Ground connection on Sphere B
          ctx.strokeStyle = '#059669';
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.moveTo(cBx + rB, cy);
          ctx.lineTo(cBx + rB + 32, cy);
          ctx.lineTo(cBx + rB + 32, cy + 48);
          ctx.stroke();
          for (let g = 0; g < 3; g += 1) {
            ctx.beginPath();
            ctx.moveTo(cBx + rB + 18 + g * 5, cy + 48 + g * 6);
            ctx.lineTo(cBx + rB + 46 - g * 5, cy + 48 + g * 6);
            ctx.stroke();
          }
          ctx.fillStyle = '#047857';
          ctx.font = '700 10px ui-sans-serif';
          ctx.fillText(`Earth (${res.groundFlow_uC >= 0 ? '+' : ''}${res.groundFlow_uC.toFixed(1)} μC)`, cBx + rB + 4, cy - 12);
        }

        // Sphere A
        ctx.fillStyle = colFor(res.finalQA_uC);
        ctx.strokeStyle = strokeFor(res.finalQA_uC);
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(cAx, cy, rA, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#0F172A';
        ctx.textAlign = 'center';
        ctx.font = '700 11px ui-sans-serif';
        ctx.fillText('Body A', cAx, cy - 6);
        ctx.fillText(`${res.finalQA_uC >= 0 ? '+' : ''}${res.finalQA_uC.toFixed(2)} μC`, cAx, cy + 12);

        // Sphere B
        ctx.fillStyle = colFor(res.finalQB_uC);
        ctx.strokeStyle = strokeFor(res.finalQB_uC);
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(cBx, cy, rB, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#0F172A';
        ctx.fillText('Body B', cBx, cy - 6);
        ctx.fillText(`${res.finalQB_uC >= 0 ? '+' : ''}${res.finalQB_uC.toFixed(2)} μC`, cBx, cy + 12);
        ctx.textAlign = 'left';

        ctx.fillStyle = '#065F46';
        ctx.font = '700 11px ui-sans-serif';
        ctx.fillText(
          `Closed System Sum: Initial = ${res.initialSystemTotal_uC.toFixed(2)} μC  |  Final = ${res.finalClosedTotal_uC.toFixed(2)} μC`,
          18,
          h - 20,
        );
      }
    } else if (mode === 'em-coulomb-point-superposition') {
      const cx = w * 0.5;
      const cy = h * 0.54;
      const scale = 68 * props.displayOptions.zoom;

      const toPx = (mx: number, my: number) => ({ x: cx + mx * scale, y: cy - my * scale });

      // Coordinate axes
      ctx.strokeStyle = '#94A3B8';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(20, cy);
      ctx.lineTo(w - 20, cy);
      ctx.moveTo(cx, 32);
      ctx.lineTo(cx, h - 20);
      ctx.stroke();

      const s1 = { x: -1.4, y: 1.0, q_uC: props.q1 };
      const s2 = { x: -1.4, y: -1.0, q_uC: props.q2 };
      const target = { x: props.targetX, y: props.targetY, q_uC: props.q0 };
      const sup = computeMultiChargeSuperposition(target, [s1, s2]);

      const p1 = toPx(s1.x, s1.y);
      const p2 = toPx(s2.x, s2.y);
      const pt = toPx(target.x, target.y);

      // Dashed distance lines
      [p1, p2].forEach((ps) => {
        ctx.strokeStyle = '#CBD5E1';
        ctx.setLineDash([4, 4]);
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(ps.x, ps.y);
        ctx.lineTo(pt.x, pt.y);
        ctx.stroke();
        ctx.setLineDash([]);
      });

      const forceScale = 34 / Math.max(0.02, sup.netMagnitudeN || 0.05);
      const clampArrow = (fx: number, fy: number) => {
        const len = Math.hypot(fx, fy) * forceScale;
        const clamped = Math.min(110, len);
        const factor = len > 1e-6 ? clamped / Math.hypot(fx, fy) : 0;
        return { dx: fx * factor, dy: -fy * factor };
      };

      const f1 = sup.individualForces[0];
      const f2 = sup.individualForces[1];
      const a1 = clampArrow(f1.fx, f1.fy);
      const a2 = clampArrow(f2.fx, f2.fy);
      const aNet = clampArrow(sup.netForce.x, sup.netForce.y);

      drawArrow(
        ctx,
        pt.x,
        pt.y,
        pt.x + a1.dx,
        pt.y + a1.dy,
        '#DC2626',
        2.2,
        props.displayOptions.showVectorLabels ? 'F₁₀' : undefined,
        { dx: 6, dy: -8 },
      );
      drawArrow(
        ctx,
        pt.x,
        pt.y,
        pt.x + a2.dx,
        pt.y + a2.dy,
        '#2563EB',
        2.2,
        props.displayOptions.showVectorLabels ? 'F₂₀' : undefined,
        { dx: 6, dy: 14 },
      );

      // Parallelogram dashed guide
      ctx.strokeStyle = '#94A3B8';
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(pt.x + a1.dx, pt.y + a1.dy);
      ctx.lineTo(pt.x + a1.dx + a2.dx, pt.y + a1.dy + a2.dy);
      ctx.moveTo(pt.x + a2.dx, pt.y + a2.dy);
      ctx.lineTo(pt.x + a1.dx + a2.dx, pt.y + a1.dy + a2.dy);
      ctx.stroke();
      ctx.setLineDash([]);

      drawArrow(
        ctx,
        pt.x,
        pt.y,
        pt.x + aNet.dx,
        pt.y + aNet.dy,
        '#059669',
        3.2,
        props.displayOptions.showVectorLabels ? 'F_net' : undefined,
        { dx: 8, dy: 3 },
      );

      // Draw charges
      const drawCharge = (px: number, py: number, qVal: number, label: string, fill: string) => {
        ctx.fillStyle = fill;
        ctx.beginPath();
        ctx.arc(px, py, 11, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.font = '700 9.5px ui-sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(label, px, py + 3.5);
        ctx.fillStyle = '#0F172A';
        ctx.font = '600 9.5px ui-sans-serif';
        ctx.fillText(`${qVal >= 0 ? '+' : ''}${qVal.toFixed(1)} μC`, px, py + 22);
        ctx.textAlign = 'left';
      };

      drawCharge(p1.x, p1.y, s1.q_uC, 'q₁', s1.q_uC >= 0 ? '#DC2626' : '#2563EB');
      drawCharge(p2.x, p2.y, s2.q_uC, 'q₂', s2.q_uC >= 0 ? '#DC2626' : '#2563EB');
      drawCharge(pt.x, pt.y, target.q_uC, 'q₀', '#059669');

      ctx.fillStyle = '#0F172A';
      ctx.font = '700 12px ui-sans-serif';
      ctx.fillText('Vector Coulomb Superposition: F_net = F₁₀ + F₂₀', 18, 26);
    } else if (mode === 'em-coulomb-continuous-distributions') {
      ctx.fillStyle = '#0F172A';
      ctx.font = '700 12px ui-sans-serif, system-ui, sans-serif';

      if (props.contSubmode === 'rod') {
        ctx.fillText('Continuous Line Charge Integration: Finite Rod λ = Q / L', 18, 26);
        const res = computeFiniteRodForce(2.0, props.totalQ, props.geomSize, 0, props.probeDist);
        const cx = w * 0.34;
        const rodY = h * 0.72;
        const rodPxLen = Math.min(230, props.geomSize * 90);
        const xLeft = cx - rodPxLen / 2;
        const xRight = cx + rodPxLen / 2;

        // Draw segmented slices along rod
        const slices = 16;
        const sliceW = rodPxLen / slices;
        for (let i = 0; i < slices; i += 1) {
          ctx.fillStyle = i % 2 === 0 ? '#2563EB' : '#60A5FA';
          ctx.fillRect(xLeft + i * sliceW, rodY - 6, sliceW - 1, 12);
        }

        const probeY = rodY - Math.min(170, Math.max(36, props.probeDist * 60));
        const activeIdx = Math.floor((timeS * 4) % (slices / 2));
        const xs1 = xLeft + (activeIdx + 0.5) * sliceW;
        const xs2 = xRight - (activeIdx + 0.5) * sliceW;

        ctx.fillStyle = '#F59E0B';
        ctx.fillRect(xs1 - 4, rodY - 7, 8, 14);
        ctx.fillRect(xs2 - 4, rodY - 7, 8, 14);

        ctx.strokeStyle = '#94A3B8';
        ctx.setLineDash([3, 3]);
        ctx.beginPath();
        ctx.moveTo(xs1, rodY - 6);
        ctx.lineTo(cx, probeY);
        ctx.moveTo(xs2, rodY - 6);
        ctx.lineTo(cx, probeY);
        ctx.stroke();
        ctx.setLineDash([]);

        drawArrow(ctx, cx, probeY, cx + 26, probeY - 34, '#D97706', 1.8, 'dF₁');
        drawArrow(ctx, cx, probeY, cx - 26, probeY - 34, '#D97706', 1.8, 'dF₂');
        drawArrow(ctx, cx, probeY, cx, probeY - 64, '#059669', 3.0, 'F_y');

        ctx.fillStyle = '#DC2626';
        ctx.beginPath();
        ctx.arc(cx, probeY, 8, 0, Math.PI * 2);
        ctx.fill();

        // Right-hand curve: F_y(y)
        const gx = w * 0.62;
        const gy = h * 0.78;
        const gw = w * 0.32;
        const gh = h * 0.52;
        ctx.strokeStyle = '#64748B';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(gx, gy - gh);
        ctx.lineTo(gx, gy);
        ctx.lineTo(gx + gw, gy);
        ctx.stroke();

        ctx.strokeStyle = '#2563EB';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        for (let i = 1; i <= 50; i += 1) {
          const yy = 0.25 + (i / 50) * 2.5;
          const val = computeFiniteRodForce(2.0, Math.abs(props.totalQ), props.geomSize, 0, yy).numericalForce.magnitudeN;
          const ref = computeFiniteRodForce(2.0, Math.abs(props.totalQ), props.geomSize, 0, 0.25).numericalForce.magnitudeN;
          const px = gx + ((yy - 0.25) / 2.5) * gw;
          const py = gy - Math.min(1, val / Math.max(1e-6, ref)) * (gh - 10);
          if (i === 1) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.stroke();
        ctx.fillStyle = '#0F172A';
        ctx.font = '700 10px ui-sans-serif';
        ctx.fillText(`Rel Err: ${(res.relativeError * 100).toFixed(3)}%`, gx, gy + 18);
      } else if (props.contSubmode === 'ring-disk') {
        const res = computeChargedDiskRingForce(props.ringOrDisk, 2.0, props.totalQ, props.geomSize, props.probeDist);
        ctx.fillText(
          props.ringOrDisk === 'ring' ? 'Charged Ring Axial Force F_z(z)' : 'Charged Disk Surface Integration F_z(z)',
          18,
          26,
        );

        const cx = w * 0.30;
        const cy = h * 0.68;
        const radPx = Math.min(110, props.geomSize * 46);
        if (props.ringOrDisk === 'disk') {
          ctx.fillStyle = '#DBEAFE';
          ctx.strokeStyle = '#2563EB';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.ellipse(cx, cy, radPx, radPx * 0.32, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          // Annular strip
          const animFrac = 0.25 + 0.55 * (0.5 + 0.5 * Math.sin(timeS * 2));
          ctx.strokeStyle = '#F59E0B';
          ctx.lineWidth = 4;
          ctx.beginPath();
          ctx.ellipse(cx, cy, radPx * animFrac, radPx * 0.32 * animFrac, 0, 0, Math.PI * 2);
          ctx.stroke();
        } else {
          ctx.strokeStyle = '#2563EB';
          ctx.lineWidth = 5;
          ctx.beginPath();
          ctx.ellipse(cx, cy, radPx, radPx * 0.32, 0, 0, Math.PI * 2);
          ctx.stroke();
        }

        const pz = cy - props.probeDist * 56;
        ctx.strokeStyle = '#94A3B8';
        ctx.setLineDash([3, 3]);
        ctx.beginPath();
        ctx.moveTo(cx, cy + 16);
        ctx.lineTo(cx, pz - 45);
        ctx.stroke();
        ctx.setLineDash([]);

        drawArrow(ctx, cx, pz, cx, pz - Math.sign(res.numericalForce.y || 1) * 52, '#059669', 3.0, 'F_z');
        ctx.fillStyle = '#DC2626';
        ctx.beginPath();
        ctx.arc(cx, pz, 7.5, 0, Math.PI * 2);
        ctx.fill();

        // Axial F_z(z) profile plot
        const gx = w * 0.56;
        const gy = h * 0.76;
        const gw = w * 0.36;
        const gh = h * 0.50;
        ctx.strokeStyle = '#64748B';
        ctx.beginPath();
        ctx.moveTo(gx, gy - gh);
        ctx.lineTo(gx, gy);
        ctx.lineTo(gx + gw, gy);
        ctx.stroke();

        const maxVal =
          props.ringOrDisk === 'ring'
            ? computeChargedDiskRingForce('ring', 2.0, Math.abs(props.totalQ), props.geomSize, props.geomSize / Math.SQRT2).numericalForce.magnitudeN
            : computeChargedDiskRingForce('disk', 2.0, Math.abs(props.totalQ), props.geomSize, 0.01).numericalForce.magnitudeN;

        ctx.strokeStyle = '#2563EB';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        for (let i = 0; i <= 60; i += 1) {
          const zVal = 0.02 + (i / 60) * 2.5;
          const v = computeChargedDiskRingForce(props.ringOrDisk, 2.0, Math.abs(props.totalQ), props.geomSize, zVal).numericalForce.magnitudeN;
          const px = gx + (zVal / 2.52) * gw;
          const py = gy - Math.min(1, v / Math.max(1e-6, maxVal)) * (gh - 12);
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.stroke();

        const curPx = gx + (Math.min(2.5, Math.abs(props.probeDist)) / 2.52) * gw;
        const curPy = gy - Math.min(1, res.numericalForce.magnitudeN / Math.max(1e-6, maxVal)) * (gh - 12);
        ctx.fillStyle = '#DC2626';
        ctx.beginPath();
        ctx.arc(curPx, curPy, 5, 0, Math.PI * 2);
        ctx.fill();
      } else {
        const res = computeSphereShellForce(props.solidOrShell, 2.0, props.totalQ, props.geomSize, props.probeDist);
        ctx.fillText(
          props.solidOrShell === 'solid-sphere' ? 'Uniform Volume Sphere F(r)' : 'Hollow Spherical Shell Theorem F(r)',
          18,
          26,
        );

        const cx = w * 0.28;
        const cy = h * 0.54;
        const rPx = Math.min(82, props.geomSize * 46);
        if (props.solidOrShell === 'solid-sphere') {
          ctx.fillStyle = '#DBEAFE';
          ctx.strokeStyle = '#2563EB';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(cx, cy, rPx, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        } else {
          ctx.strokeStyle = '#2563EB';
          ctx.lineWidth = 5;
          ctx.beginPath();
          ctx.arc(cx, cy, rPx, 0, Math.PI * 2);
          ctx.stroke();
        }

        const prPx = Math.min(130, props.probeDist * 46);
        ctx.strokeStyle = '#F59E0B';
        ctx.setLineDash([4, 3]);
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(cx, cy, prPx, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);

        if (res.numericalForce.magnitudeN > 1e-6) {
          drawArrow(ctx, cx + prPx, cy, cx + prPx + 36, cy, '#059669', 2.8, 'F_r');
        }
        ctx.fillStyle = '#DC2626';
        ctx.beginPath();
        ctx.arc(cx + prPx, cy, 7, 0, Math.PI * 2);
        ctx.fill();

        // Plot F(r)
        const gx = w * 0.58;
        const gy = h * 0.78;
        const gw = w * 0.36;
        const gh = h * 0.52;
        ctx.strokeStyle = '#64748B';
        ctx.beginPath();
        ctx.moveTo(gx, gy - gh);
        ctx.lineTo(gx, gy);
        ctx.lineTo(gx + gw, gy);
        ctx.stroke();

        const maxF = computeSphereShellForce('solid-sphere', 2.0, Math.abs(props.totalQ), props.geomSize, props.geomSize).numericalForce.magnitudeN;
        ctx.strokeStyle = '#2563EB';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        for (let i = 1; i <= 70; i += 1) {
          const rr = (i / 70) * 3.0;
          const val = computeSphereShellForce(props.solidOrShell, 2.0, Math.abs(props.totalQ), props.geomSize, rr).numericalForce.magnitudeN;
          const px = gx + (rr / 3.0) * gw;
          const py = gy - Math.min(1, val / Math.max(1e-6, maxF)) * (gh - 12);
          if (i === 1) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.stroke();

        const rMarkerX = gx + (props.geomSize / 3.0) * gw;
        ctx.strokeStyle = '#CBD5E1';
        ctx.setLineDash([3, 3]);
        ctx.beginPath();
        ctx.moveTo(rMarkerX, gy - gh);
        ctx.lineTo(rMarkerX, gy);
        ctx.stroke();
        ctx.setLineDash([]);

        const dotX = gx + (Math.min(3.0, props.probeDist) / 3.0) * gw;
        const dotY = gy - Math.min(1, res.numericalForce.magnitudeN / Math.max(1e-6, maxF)) * (gh - 12);
        ctx.fillStyle = '#DC2626';
        ctx.beginPath();
        ctx.arc(dotX, dotY, 5, 0, Math.PI * 2);
        ctx.fill();
      }
    } else {
      ctx.fillStyle = '#0F172A';
      ctx.font = '700 12px ui-sans-serif, system-ui, sans-serif';

      if (props.eqSubmode === 'collinear') {
        ctx.fillText('Collinear 3-Charge Electrostatic Equilibrium & Earnshaw Saddle', 18, 26);
        const eq = solveCollinearThreeChargeEquilibrium(props.eqQ1, props.eqQ2, props.eqSep, -1);

        const x0 = w * 0.22;
        const x1 = x0 + props.eqSep * 115;
        const axisY = h * 0.54;
        ctx.strokeStyle = '#64748B';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(30, axisY);
        ctx.lineTo(w - 30, axisY);
        ctx.stroke();

        const drawNode = (px: number, qv: number, lbl: string) => {
          ctx.fillStyle = qv >= 0 ? '#DC2626' : '#2563EB';
          ctx.beginPath();
          ctx.arc(px, axisY, 12, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#FFFFFF';
          ctx.textAlign = 'center';
          ctx.font = '700 10px ui-sans-serif';
          ctx.fillText(lbl, px, axisY + 3.5);
          ctx.fillStyle = '#0F172A';
          ctx.fillText(`${qv >= 0 ? '+' : ''}${qv.toFixed(1)} μC`, px, axisY + 26);
          ctx.textAlign = 'left';
        };
        drawNode(x0, props.eqQ1, 'q₁');
        drawNode(x1, props.eqQ2, 'q₂');

        if (eq.hasFiniteEquilibrium && eq.equilibriumXM !== null) {
          const pxEq = x0 + eq.equilibriumXM * 115;
          const clampedX = Math.max(48, Math.min(w - 48, pxEq));
          const oscY = axisY + Math.sin(timeS * 3) * 8;
          ctx.fillStyle = '#059669';
          ctx.beginPath();
          ctx.arc(clampedX, oscY, 7, 0, Math.PI * 2);
          ctx.fill();
          drawArrow(ctx, clampedX, axisY - 12, clampedX, axisY - 38, '#D97706', 1.8, 'Transverse', { dx: 8, dy: -2 });
          ctx.strokeStyle = '#059669';
          ctx.setLineDash([3, 3]);
          ctx.lineWidth = 1.3;
          ctx.beginPath();
          ctx.moveTo(clampedX, axisY + 12);
          ctx.lineTo(clampedX, axisY + 34);
          ctx.stroke();
          ctx.setLineDash([]);
          ctx.fillStyle = '#047857';
          ctx.textAlign = 'center';
          ctx.font = '700 10.5px ui-sans-serif';
          ctx.fillText(`x_eq = ${eq.equilibriumXM.toFixed(2)} m`, clampedX, axisY + 46);
          ctx.textAlign = 'left';
        } else {
          ctx.fillStyle = '#B91C1C';
          ctx.fillText(eq.note, 28, h - 28);
        }
      } else if (props.eqSubmode === 'hanging') {
        ctx.fillText('Hanging Charged Pith Balls Force Equilibrium', 18, 26);
        const res = solveHangingSpheresEquilibrium(props.hangMassG / 1000, 1.0, props.hangCharge, props.hangCharge);
        const pivotX = w * 0.5;
        const pivotY = 54;
        const ropePx = 195;
        const sway = Math.sin(timeS * 2.5) * 0.008;
        const th = res.thetaRad + sway;
        const lx = pivotX - ropePx * Math.sin(th);
        const rx = pivotX + ropePx * Math.sin(th);
        const by = pivotY + ropePx * Math.cos(th);

        ctx.strokeStyle = '#94A3B8';
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.moveTo(pivotX, pivotY);
        ctx.lineTo(pivotX, by + 20);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.strokeStyle = '#334155';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(pivotX, pivotY);
        ctx.lineTo(lx, by);
        ctx.moveTo(pivotX, pivotY);
        ctx.lineTo(rx, by);
        ctx.stroke();

        drawArrow(ctx, rx, by, rx + 42, by, '#2563EB', 2.2, 'F_e');
        drawArrow(ctx, rx, by, rx, by + 48, '#0F172A', 2.2, 'mg');
        drawArrow(ctx, rx, by, pivotX + (rx - pivotX) * 0.65, pivotY + (by - pivotY) * 0.65, '#059669', 2.2, 'T');

        [lx, rx].forEach((bx) => {
          ctx.fillStyle = '#DC2626';
          ctx.beginPath();
          ctx.arc(bx, by, 10, 0, Math.PI * 2);
          ctx.fill();
        });
        ctx.fillStyle = '#0F172A';
        ctx.font = '700 11px ui-sans-serif';
        ctx.fillText(`θ = ${res.thetaDeg.toFixed(1)}°`, pivotX + 12, pivotY + 56);
      } else {
        ctx.fillText('Electrostatic Inkjet Deflection & Screen Drift', 18, 26);
        const qC = 4.0e-13;
        const mKg = 2.0e-10;
        const plateL = 0.02;
        const driftD = 0.04;
        const res = solveElectrostaticDeflection(qC, mKg, props.inkSpeedMs, props.inkFieldKVm * 1000, plateL, driftD);

        const pStartX = w * 0.25;
        const pEndX = w * 0.55;
        const screenX = w * 0.88;
        const midY = h * 0.56;

        // Plates
        ctx.fillStyle = '#FEE2E2';
        ctx.strokeStyle = '#DC2626';
        ctx.fillRect(pStartX, midY + 54, pEndX - pStartX, 12);
        ctx.strokeRect(pStartX, midY + 54, pEndX - pStartX, 12);
        ctx.fillStyle = '#DBEAFE';
        ctx.strokeStyle = '#2563EB';
        ctx.fillRect(pStartX, midY - 66, pEndX - pStartX, 12);
        ctx.strokeRect(pStartX, midY - 66, pEndX - pStartX, 12);

        // Screen
        ctx.strokeStyle = '#0F172A';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(screenX, 46);
        ctx.lineTo(screenX, h - 32);
        ctx.stroke();

        // Scale meters -> pixels cleanly
        const yGain = 3400;
        const exitYpx = Math.max(60, Math.min(h - 35, midY - res.plateExitYM * yGain));
        const screenYpx = Math.max(48, Math.min(h - 32, midY - res.screenTotalYM * yGain));

        ctx.strokeStyle = '#059669';
        ctx.lineWidth = 2.8;
        ctx.beginPath();
        ctx.moveTo(42, midY);
        ctx.lineTo(pStartX, midY);
        ctx.quadraticCurveTo(0.5 * (pStartX + pEndX), midY, pEndX, exitYpx);
        ctx.lineTo(screenX, screenYpx);
        ctx.stroke();

        // Animated droplet along curve
        const phase = (timeS * 0.55) % 1;
        let dx = 42;
        let dy = midY;
        if (phase < 0.25) {
          const t = phase / 0.25;
          dx = 42 + t * (pStartX - 42);
        } else if (phase < 0.6) {
          const t = (phase - 0.25) / 0.35;
          dx = pStartX + t * (pEndX - pStartX);
          dy = midY - t * t * (midY - exitYpx);
        } else {
          const t = (phase - 0.6) / 0.4;
          dx = pEndX + t * (screenX - pEndX);
          dy = exitYpx + t * (screenYpx - exitYpx);
        }
        ctx.fillStyle = '#059669';
        ctx.beginPath();
        ctx.arc(dx, dy, 6, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#DC2626';
        ctx.beginPath();
        ctx.arc(screenX, screenYpx, 5, 0, Math.PI * 2);
        ctx.fill();
        ctx.font = '700 10.5px ui-sans-serif';
        ctx.fillText(`Y_tot = ${(res.screenTotalYM * 1000).toFixed(2)} mm`, screenX - 96, screenYpx - 10);
      }
    }

    ctx.restore();
  }, [props]);

  return (
    <canvas
      ref={canvasRef}
      data-testid="em-coulomb-canvas"
      className="w-full h-[380px] sm:h-[420px] rounded-lg border border-slate-200 bg-slate-50 block"
    />
  );
}
