import { useEffect, useRef } from 'react';
import type { DisplayOptionsState } from '../../components/simulation/SimulationWorkspace';
import {
  EM_SI_DIMENSIONS,
  evaluateChargeQuantizationAndTransfer,
  evaluateCoulombAndGravityComparison,
  evaluateMaterialConduction,
  evaluateMicroMacroAveraging,
  pointChargeBoostedField,
  simulateLorentzTrajectory,
  transformRelativisticFields,
  verifyElectromagneticConstants,
  type EmQuantityId,
  type MaterialClass,
} from '../../services/physics/emIntroMath';

export type EmIntroCanvasMode =
  | 'em-intro-charge-conservation'
  | 'em-intro-coulomb-lorentz'
  | 'em-intro-units-constants'
  | 'em-intro-relativistic-fields';

interface EmIntroCanvasProps {
  mode: EmIntroCanvasMode;
  timeS: number;
  displayOptions: DisplayOptionsState;
  // Lab 1: Charge, Quanta & Conduction
  chargeSubmode: 'quantization-conservation' | 'materials';
  excessQuanta: number;
  q1MicroC: number;
  q2MicroC: number;
  spheresInContact: boolean;
  groundSecondSphere: boolean;
  materialClass: MaterialClass;
  temperatureK: number;
  // Lab 2: Coulomb & Lorentz
  interactionSubmode: 'coulomb-gravity' | 'lorentz';
  coulombQ1MicroC: number;
  coulombQ2MicroC: number;
  separationM: number;
  lorentzVx: number;
  lorentzEy: number;
  lorentzBz: number;
  // Lab 3: Units, Constants & Micro-Macro
  unitsSubmode: 'si-dimensions' | 'micro-macro';
  selectedQuantity: EmQuantityId;
  averagingRadiusNm: number;
  freeChargeDensity: number;
  boundChargeDensity: number;
  // Lab 4: Relativistic Fields
  relBeta: number;
  relEy: number;
  relCBz: number;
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
  ctx.lineTo(x2 - head * ux + 3.5 * uy, y2 - head * uy - 3.5 * ux);
  ctx.lineTo(x2 - head * ux - 3.5 * uy, y2 - head * uy + 3.5 * ux);
  ctx.closePath();
  ctx.fill();

  if (label) {
    ctx.font = '600 10.5px ui-sans-serif, system-ui, sans-serif';
    ctx.fillText(label, x2 + 6, y2 - 4);
  }
  ctx.restore();
}

export function EmIntroCanvas(props: EmIntroCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const width = canvas.clientWidth || 720;
    const height = canvas.clientHeight || 420;
    if (canvas.width !== Math.round(width * dpr) || canvas.height !== Math.round(height * dpr)) {
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
    }

    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, width, height);

    const pad = 16;
    const gap = 14;
    const halfW = (width - 2 * pad - gap) / 2;
    const panelH = height - 2 * pad;

    const drawPanelBox = (x: number, y: number, w: number, h: number, title: string) => {
      ctx.save();
      ctx.fillStyle = '#F8FAFC';
      ctx.strokeStyle = '#E2E8F0';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.roundRect(x, y, w, h, 10);
      ctx.fill();
      ctx.stroke();

      if (props.displayOptions.showGrid) {
        ctx.strokeStyle = '#EEF2F7';
        ctx.lineWidth = 1;
        for (let gx = x + 28; gx < x + w; gx += 28) {
          ctx.beginPath();
          ctx.moveTo(gx, y + 32);
          ctx.lineTo(gx, y + h - 8);
          ctx.stroke();
        }
        for (let gy = y + 36; gy < y + h; gy += 28) {
          ctx.beginPath();
          ctx.moveTo(x + 8, gy);
          ctx.lineTo(x + w - 8, gy);
          ctx.stroke();
        }
      }

      ctx.fillStyle = '#0F172A';
      ctx.font = '700 11px ui-sans-serif, system-ui, sans-serif';
      ctx.fillText(title, x + 12, y + 20, w - 24);
      ctx.restore();
    };

    const p1x = pad;
    const p2x = pad + halfW + gap;
    const py = pad;

    if (props.mode === 'em-intro-charge-conservation') {
      const chargeRes = evaluateChargeQuantizationAndTransfer({
        excessQuanta: props.excessQuanta,
        q1MicroC: props.q1MicroC,
        q2MicroC: props.q2MicroC,
        spheresInContact: props.spheresInContact,
        groundSecondSphere: props.groundSecondSphere,
      });

      if (props.chargeSubmode === 'quantization-conservation') {
        drawPanelBox(p1x, py, halfW, panelH, 'Discrete Millikan Ladder (q = n·e)');
        drawPanelBox(p2x, py, halfW, panelH, 'Two-Sphere Charge Conservation');

        // Left: discrete ladder
        const rungs = 9;
        const topY = py + 52;
        const botY = py + panelH - 54;
        const dy = (botY - topY) / (rungs - 1);
        for (let i = 0; i < rungs; i++) {
          const nVal = 4 - i;
          const ry = topY + i * dy;
          const active = nVal === chargeRes.netQuantaCount;
          ctx.strokeStyle = active ? '#2563EB' : '#CBD5E1';
          ctx.lineWidth = active ? 3 : 1.5;
          ctx.beginPath();
          ctx.moveTo(p1x + 42, ry);
          ctx.lineTo(p1x + halfW - 64, ry);
          ctx.stroke();

          ctx.fillStyle = active ? '#1D4ED8' : '#64748B';
          ctx.font = active
            ? '700 10.5px ui-monospace, SFMono-Regular, monospace'
            : '600 10px ui-monospace, SFMono-Regular, monospace';
          ctx.fillText(`${nVal >= 0 ? '+' : ''}${nVal}e`, p1x + halfW - 54, ry + 3, 44);
          if (active) {
            ctx.fillStyle = '#2563EB';
            ctx.beginPath();
            ctx.arc(p1x + 70, ry, 5, 0, Math.PI * 2);
            ctx.fill();
          }
        }
        ctx.fillStyle = '#334155';
        ctx.font = '600 10px ui-sans-serif, system-ui, sans-serif';
        ctx.fillText(
          `Q = ${chargeRes.netChargeCoulombs.toExponential(2)} C (${chargeRes.electronEquivalentCount} quanta)`,
          p1x + 12,
          py + panelH - 16,
          halfW - 24,
        );

        // Right: two spheres + contact bar / ground
        const s1x = p2x + halfW * 0.3;
        const s2x = p2x + halfW * 0.72;
        const sy = py + panelH * 0.45;
        const rad = 32;

        if (props.spheresInContact) {
          ctx.strokeStyle = '#059669';
          ctx.lineWidth = 4;
          ctx.beginPath();
          ctx.moveTo(s1x + rad, sy);
          ctx.lineTo(s2x - rad, sy);
          ctx.stroke();
        }
        if (props.groundSecondSphere) {
          ctx.strokeStyle = '#475569';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(s2x, sy + rad);
          ctx.lineTo(s2x, sy + rad + 26);
          ctx.moveTo(s2x - 16, sy + rad + 26);
          ctx.lineTo(s2x + 16, sy + rad + 26);
          ctx.moveTo(s2x - 10, sy + rad + 32);
          ctx.lineTo(s2x + 10, sy + rad + 32);
          ctx.stroke();
        }

        const drawSphere = (cx: number, qVal: number, label: string) => {
          ctx.fillStyle = qVal > 0 ? '#FEE2E2' : qVal < 0 ? '#DBEAFE' : '#F1F5F9';
          ctx.strokeStyle = qVal > 0 ? '#DC2626' : qVal < 0 ? '#2563EB' : '#64748B';
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          ctx.arc(cx, sy, rad, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();

          ctx.fillStyle = '#0F172A';
          ctx.font = '700 10.5px ui-monospace, SFMono-Regular, monospace';
          ctx.textAlign = 'center';
          ctx.fillText(`${qVal >= 0 ? '+' : ''}${qVal.toFixed(1)} μC`, cx, sy + 4);
          ctx.fillStyle = '#475569';
          ctx.font = '600 10px ui-sans-serif, system-ui, sans-serif';
          ctx.fillText(label, cx, sy - rad - 10);
          ctx.textAlign = 'left';
        };

        drawSphere(s1x, chargeRes.finalQ1MicroC, 'Sphere 1');
        drawSphere(s2x, chargeRes.finalQ2MicroC, props.groundSecondSphere ? 'Sphere 2 (Grounded)' : 'Sphere 2');

        ctx.fillStyle = chargeRes.isIsolatedConserved ? '#047857' : '#B45309';
        ctx.font = '700 10.5px ui-sans-serif, system-ui, sans-serif';
        ctx.fillText(
          chargeRes.isIsolatedConserved
            ? `Isolated Net Q = ${chargeRes.finalTotalMicroC.toFixed(1)} μC (Conserved)`
            : `Grounded to Earth: Net Q = ${chargeRes.finalTotalMicroC.toFixed(1)} μC`,
          p2x + 12,
          py + panelH - 16,
          halfW - 24,
        );
      } else {
        const matRes = evaluateMaterialConduction({
          materialClass: props.materialClass,
          electricFieldVPerM: 100,
          temperatureK: props.temperatureK,
        });
        drawPanelBox(p1x, py, halfW, panelH, 'Energy Band Gap Structure');
        drawPanelBox(p2x, py, halfW, panelH, 'Live Carrier Drift & Polarization');

        const bx = p1x + halfW * 0.25;
        const bw = halfW * 0.5;
        const gapPx =
          props.materialClass === 'conductor' ? 0 : props.materialClass === 'semiconductor' ? 28 : 68;
        ctx.fillStyle = '#DBEAFE';
        ctx.strokeStyle = '#2563EB';
        ctx.fillRect(bx, py + 62, bw, 48);
        ctx.strokeRect(bx, py + 62, bw, 48);
        ctx.fillStyle = '#93C5FD';
        ctx.fillRect(bx, py + 110 + gapPx, bw, 56);
        ctx.strokeRect(bx, py + 110 + gapPx, bw, 56);

        ctx.fillStyle = '#0F172A';
        ctx.font = '700 10px ui-sans-serif, system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('Conduction Band', bx + bw / 2, py + 90);
        ctx.fillText('Valence Band', bx + bw / 2, py + 142 + gapPx);
        ctx.fillStyle = '#B45309';
        ctx.fillText(`E_g = ${matRes.bandGapEv.toFixed(2)} eV`, bx + bw / 2, py + 110 + gapPx / 2);
        ctx.textAlign = 'left';

        ctx.fillStyle = '#334155';
        ctx.font = '600 10px ui-sans-serif, system-ui, sans-serif';
        ctx.fillText(`σ = ${matRes.conductivitySPerM.toExponential(2)} S/m`, p1x + 12, py + panelH - 16, halfW - 24);

        // Right: animated drift carriers or oscillating dipoles
        const num = 12;
        for (let i = 0; i < num; i++) {
          const row = Math.floor(i / 4);
          const col = i % 4;
          const baseX = p2x + 36 + col * ((halfW - 72) / 3);
          const baseY = py + 84 + row * 56;
          if (props.materialClass === 'insulator') {
            ctx.fillStyle = '#E2E8F0';
            ctx.strokeStyle = '#64748B';
            ctx.beginPath();
            ctx.ellipse(baseX + Math.sin(props.timeS * 2 + i) * 2, baseY, 14, 8, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
            ctx.fillStyle = '#2563EB';
            ctx.font = '700 9px ui-sans-serif, system-ui, sans-serif';
            ctx.fillText('−  +', baseX - 10, baseY + 3);
          } else {
            const speedScale = props.materialClass === 'conductor' ? 45 : 18 * (props.temperatureK / 300);
            const driftX = p2x + 24 + ((col * 60 + props.timeS * speedScale) % Math.max(40, halfW - 48));
            ctx.fillStyle = '#0284C7';
            ctx.beginPath();
            ctx.arc(driftX, baseY, 5.5, 0, Math.PI * 2);
            ctx.fill();
          }
        }
        ctx.fillStyle = '#334155';
        ctx.font = '600 10px ui-sans-serif, system-ui, sans-serif';
        ctx.fillText(
          props.materialClass === 'insulator'
            ? 'Bound charges stretch locally without net flow'
            : `Free electrons drift at T = ${props.temperatureK} K`,
          p2x + 12,
          py + panelH - 16,
          halfW - 24,
        );
      }
    } else if (props.mode === 'em-intro-coulomb-lorentz') {
      if (props.interactionSubmode === 'coulomb-gravity') {
        const cmp = evaluateCoulombAndGravityComparison({
          q1MicroC: props.coulombQ1MicroC,
          q2MicroC: props.coulombQ2MicroC,
          separationM: props.separationM,
        });
        drawPanelBox(p1x, py, halfW, panelH, 'Vector Coulomb Force F₁₂ = k q₁q₂ / r² r̂');
        drawPanelBox(p2x, py, halfW, panelH, 'Inverse-Square Curve & Gravity Ratio');

        const midY = py + panelH * 0.48;
        const pxSpan = Math.min(halfW - 110, 48 + props.separationM * 78);
        const x1 = p1x + halfW / 2 - pxSpan / 2;
        const x2 = p1x + halfW / 2 + pxSpan / 2;

        ctx.strokeStyle = '#CBD5E1';
        ctx.setLineDash([4, 3]);
        ctx.beginPath();
        ctx.moveTo(x1, midY);
        ctx.lineTo(x2, midY);
        ctx.stroke();
        ctx.setLineDash([]);

        const arrowLen = Math.min(54, 16 + Math.abs(cmp.electrostaticForceN) * 40);
        if (cmp.attractive) {
          drawArrow(ctx, x1 + 12, midY, x1 + 12 + arrowLen, midY, '#059669', 2.6, 'F');
          drawArrow(ctx, x2 - 12, midY, x2 - 12 - arrowLen, midY, '#059669', 2.6);
        } else {
          drawArrow(ctx, x1 - 12, midY, Math.max(p1x + 12, x1 - 12 - arrowLen), midY, '#DC2626', 2.6, 'F');
          drawArrow(ctx, x2 + 12, midY, Math.min(p1x + halfW - 12, x2 + 12 + arrowLen), midY, '#DC2626', 2.6);
        }

        const drawChargeDot = (cx: number, q: number, label: string) => {
          ctx.fillStyle = q >= 0 ? '#FEE2E2' : '#DBEAFE';
          ctx.strokeStyle = q >= 0 ? '#DC2626' : '#2563EB';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(cx, midY, 13, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = '#0F172A';
          ctx.font = '700 9.5px ui-sans-serif, system-ui, sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText(label, cx, midY + 3.5);
          ctx.textAlign = 'left';
        };
        drawChargeDot(x1, props.coulombQ1MicroC, props.coulombQ1MicroC >= 0 ? '+q₁' : '−q₁');
        drawChargeDot(x2, props.coulombQ2MicroC, props.coulombQ2MicroC >= 0 ? '+q₂' : '−q₂');

        ctx.fillStyle = '#334155';
        ctx.font = '600 10px ui-sans-serif, system-ui, sans-serif';
        ctx.fillText(
          `r = ${props.separationM.toFixed(2)} m · |F_e| = ${Math.abs(cmp.electrostaticForceN).toFixed(3)} N (${cmp.attractive ? 'Attractive' : 'Repulsive'})`,
          p1x + 12,
          py + panelH - 16,
          halfW - 24,
        );

        // Right: 1/r^2 curve
        const gx0 = p2x + 36;
        const gy0 = py + panelH - 46;
        const gw = halfW - 56;
        const gh = panelH - 96;
        ctx.strokeStyle = '#64748B';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(gx0, py + 42);
        ctx.lineTo(gx0, gy0);
        ctx.lineTo(gx0 + gw, gy0);
        ctx.stroke();

        ctx.strokeStyle = '#2563EB';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        for (let i = 0; i <= 50; i++) {
          const rTest = 0.25 + (i / 50) * 1.75;
          const fNorm = Math.min(1, Math.pow(0.25 / rTest, 2));
          const pxPt = gx0 + ((rTest - 0.25) / 1.75) * gw;
          const pyPt = gy0 - fNorm * gh;
          if (i === 0) ctx.moveTo(pxPt, pyPt);
          else ctx.lineTo(pxPt, pyPt);
        }
        ctx.stroke();

        const curX = gx0 + ((props.separationM - 0.25) / 1.75) * gw;
        const curY = gy0 - Math.min(1, Math.pow(0.25 / props.separationM, 2)) * gh;
        ctx.fillStyle = '#DC2626';
        ctx.beginPath();
        ctx.arc(curX, curY, 5, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#334155';
        ctx.font = '600 10px ui-sans-serif, system-ui, sans-serif';
        ctx.fillText(
          `Proton F_e / F_G ≈ 1.24×10³⁶ (scale-invariant)`,
          p2x + 12,
          py + panelH - 16,
          halfW - 24,
        );
      } else {
        const sim = simulateLorentzTrajectory({
          chargeRatioQOverM: 1,
          initialVx: props.lorentzVx,
          fieldEy: props.lorentzEy,
          fieldBz: props.lorentzBz,
          totalTime: 3.0,
          steps: 90,
        });
        drawPanelBox(p1x, py, halfW, panelH, 'Crossed-Field Trajectory (E_y, B_z)');
        drawPanelBox(p2x, py, halfW, panelH, 'Live Force Balance F = q(E + v × B)');

        const cy = py + panelH * 0.5;
        ctx.strokeStyle = '#CBD5E1';
        ctx.setLineDash([4, 3]);
        ctx.beginPath();
        ctx.moveTo(p1x + 18, cy);
        ctx.lineTo(p1x + halfW - 18, cy);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.strokeStyle = '#0284C7';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        const scaleX = (halfW - 44) / 8;
        const scaleY = 18;
        for (let i = 0; i < sim.samples.length; i++) {
          const s = sim.samples[i];
          const pxPt = p1x + 22 + s.x * scaleX;
          const pyPt = Math.max(py + 36, Math.min(py + panelH - 36, cy - s.y * scaleY));
          if (i === 0) ctx.moveTo(pxPt, pyPt);
          else ctx.lineTo(pxPt, pyPt);
          if (pxPt > p1x + halfW - 14) break;
        }
        ctx.stroke();

        const animIdx = Math.floor(((props.timeS * 25) % sim.samples.length));
        const activeSample = sim.samples[animIdx];
        const apx = Math.min(p1x + halfW - 18, p1x + 22 + activeSample.x * scaleX);
        const apy = Math.max(py + 36, Math.min(py + panelH - 36, cy - activeSample.y * scaleY));
        ctx.fillStyle = '#DC2626';
        ctx.beginPath();
        ctx.arc(apx, apy, 5.5, 0, Math.PI * 2);
        ctx.fill();

        const vSel = Number.isFinite(sim.velocitySelectorSpeed) ? sim.velocitySelectorSpeed.toFixed(2) : '∞';
        ctx.fillStyle = '#334155';
        ctx.font = '600 10px ui-sans-serif, system-ui, sans-serif';
        ctx.fillText(`Balanced selector speed v* = E_y/B_z = ${vSel} m/s`, p1x + 12, py + panelH - 16, halfW - 24);

        // Right: force arrows at t = 0
        const fcX = p2x + halfW * 0.45;
        const fcY = py + panelH * 0.5;
        ctx.fillStyle = '#0F172A';
        ctx.beginPath();
        ctx.arc(fcX, fcY, 6, 0, Math.PI * 2);
        ctx.fill();
        drawArrow(ctx, fcX, fcY, fcX + Math.min(72, props.lorentzVx * 14), fcY, '#059669', 2.2, 'v_x');
        drawArrow(ctx, fcX, fcY, fcX, fcY - Math.max(-68, Math.min(68, props.lorentzEy * 12)), '#DC2626', 2.4, 'qE_y');
        drawArrow(
          ctx,
          fcX,
          fcY,
          fcX,
          fcY + Math.max(-68, Math.min(68, props.lorentzVx * props.lorentzBz * 12)),
          '#2563EB',
          2.4,
          'qv×B',
        );
        ctx.fillStyle = '#334155';
        ctx.font = '600 10px ui-sans-serif, system-ui, sans-serif';
        ctx.fillText(
          `Initial F_y/m = ${sim.netForceInitialY.toFixed(2)} m/s²`,
          p2x + 12,
          py + panelH - 16,
          halfW - 24,
        );
      }
    } else if (props.mode === 'em-intro-units-constants') {
      const constants = verifyElectromagneticConstants();
      if (props.unitsSubmode === 'si-dimensions') {
        const spec = EM_SI_DIMENSIONS[props.selectedQuantity];
        drawPanelBox(p1x, py, halfW, panelH, `SI Base Powers: ${spec.name} (${spec.unitSymbol})`);
        drawPanelBox(p2x, py, halfW, panelH, 'Vacuum Constants Consistency');

        const dims = [
          { label: 'kg (M)', val: spec.exponents.kg, color: '#2563EB' },
          { label: 'm (L)', val: spec.exponents.m, color: '#059669' },
          { label: 's (T)', val: spec.exponents.s, color: '#D97706' },
          { label: 'A (I)', val: spec.exponents.A, color: '#DC2626' },
        ];
        const barBaseY = py + panelH * 0.56;
        dims.forEach((d, idx) => {
          const bx = p1x + 34 + idx * ((halfW - 68) / 4);
          const barH = d.val * 22;
          ctx.fillStyle = d.color;
          if (barH >= 0) {
            ctx.fillRect(bx, barBaseY - barH, 28, Math.max(4, barH));
          } else {
            ctx.fillRect(bx, barBaseY, 28, Math.abs(barH));
          }
          ctx.fillStyle = '#0F172A';
          ctx.font = '700 10.5px ui-monospace, SFMono-Regular, monospace';
          ctx.textAlign = 'center';
          ctx.fillText(`${d.val >= 0 ? '+' : ''}${d.val}`, bx + 14, barH >= 0 ? barBaseY - barH - 6 : barBaseY + Math.abs(barH) + 12);
          ctx.font = '600 9.5px ui-sans-serif, system-ui, sans-serif';
          ctx.fillStyle = '#475569';
          ctx.fillText(d.label, bx + 14, py + panelH - 40);
          ctx.textAlign = 'left';
        });
        ctx.strokeStyle = '#94A3B8';
        ctx.beginPath();
        ctx.moveTo(p1x + 18, barBaseY);
        ctx.lineTo(p1x + halfW - 18, barBaseY);
        ctx.stroke();

        ctx.fillStyle = '#334155';
        ctx.font = '600 10px ui-sans-serif, system-ui, sans-serif';
        ctx.fillText(`Unit: 1 ${spec.unitName}`, p1x + 12, py + panelH - 16, halfW - 24);

        // Right: c & Z0 box
        const cards = [
          { t: '1 / √(ε₀ μ₀)', v: `${constants.cFromConstants.toExponential(4)} m/s`, c: '#2563EB' },
          { t: 'Z₀ = √(μ₀ / ε₀)', v: `${constants.impedanceZ0.toFixed(2)} Ω`, c: '#059669' },
          { t: 'k_e = 1 / (4πε₀)', v: `${constants.coulombConstantKe.toExponential(3)} N·m²/C²`, c: '#D97706' },
        ];
        cards.forEach((cd, i) => {
          const cyCard = py + 52 + i * 74;
          ctx.fillStyle = '#FFFFFF';
          ctx.strokeStyle = '#CBD5E1';
          ctx.beginPath();
          ctx.roundRect(p2x + 18, cyCard, halfW - 36, 58, 8);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = cd.c;
          ctx.font = '700 10.5px ui-sans-serif, system-ui, sans-serif';
          ctx.fillText(cd.t, p2x + 30, cyCard + 22, halfW - 60);
          ctx.fillStyle = '#0F172A';
          ctx.font = '700 11.5px ui-monospace, SFMono-Regular, monospace';
          ctx.fillText(cd.v, p2x + 30, cyCard + 42, halfW - 60);
        });
      } else {
        const mm = evaluateMicroMacroAveraging({
          freeChargeDensity: props.freeChargeDensity,
          boundChargeDensity: props.boundChargeDensity,
          averagingRadiusNm: props.averagingRadiusNm,
        });
        drawPanelBox(p1x, py, halfW, panelH, 'Microscopic Fluctuation vs. Averaging');
        drawPanelBox(p2x, py, halfW, panelH, 'Macroscopic Free vs. Bound Sources');

        const midY = py + panelH * 0.5;
        ctx.strokeStyle = '#EF4444';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        for (let i = 0; i <= 70; i++) {
          const t = i / 70;
          const x = p1x + 16 + t * (halfW - 32);
          const spike = Math.sin(t * Math.PI * 16) * (36 * Math.max(0.12, 1.5 / props.averagingRadiusNm));
          const y = midY - spike;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();

        ctx.strokeStyle = '#2563EB';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(p1x + 16, midY - mm.totalChargeDensity * 8);
        ctx.lineTo(p1x + halfW - 16, midY - mm.totalChargeDensity * 8);
        ctx.stroke();

        ctx.fillStyle = '#334155';
        ctx.font = '600 10px ui-sans-serif, system-ui, sans-serif';
        ctx.fillText(
          `R_avg = ${props.averagingRadiusNm.toFixed(1)} nm · noise ~ ${(mm.microscopicFluctuationAmplitude * 100).toFixed(2)}%`,
          p1x + 12,
          py + panelH - 16,
          halfW - 24,
        );

        const bars = [
          { name: 'ρ_free', val: mm.freeChargeDensity, color: '#2563EB' },
          { name: 'ρ_bound', val: mm.boundChargeDensity, color: '#D97706' },
          { name: 'ρ_total', val: mm.totalChargeDensity, color: '#059669' },
        ];
        const zeroY = py + panelH * 0.56;
        bars.forEach((b, idx) => {
          const bx = p2x + 36 + idx * ((halfW - 72) / 3);
          const hPx = b.val * 14;
          ctx.fillStyle = b.color;
          ctx.fillRect(bx, hPx >= 0 ? zeroY - hPx : zeroY, 34, Math.max(4, Math.abs(hPx)));
          ctx.fillStyle = '#0F172A';
          ctx.font = '700 10px ui-sans-serif, system-ui, sans-serif';
          ctx.fillText(b.name, bx + 2, py + panelH - 36);
          ctx.fillText(`${b.val.toFixed(1)}`, bx + 4, hPx >= 0 ? zeroY - hPx - 6 : zeroY + Math.abs(hPx) + 12);
        });
        ctx.strokeStyle = '#94A3B8';
        ctx.beginPath();
        ctx.moveTo(p2x + 18, zeroY);
        ctx.lineTo(p2x + halfW - 18, zeroY);
        ctx.stroke();
      }
    } else {
      // Relativistic Fields
      const boost = transformRelativisticFields({
        eX: 0,
        eY: props.relEy,
        cBz: props.relCBz,
        beta: props.relBeta,
      });
      drawPanelBox(p1x, py, halfW, panelH, 'Point-Charge Field Compression (β = v/c)');
      drawPanelBox(p2x, py, halfW, panelH, 'Uniform Crossed-Field Boost & Invariant');

      const qx = p1x + halfW * 0.5;
      const qy = py + panelH * 0.5;
      ctx.fillStyle = '#DC2626';
      ctx.beginPath();
      ctx.arc(qx, qy, 7, 0, Math.PI * 2);
      ctx.fill();

      const numRays = 12;
      for (let i = 0; i < numRays; i++) {
        const ang = (i / numRays) * Math.PI * 2;
        const f = pointChargeBoostedField(ang, props.relBeta);
        const len = Math.min(Math.min(halfW, panelH) * 0.34, 34 * Math.pow(f.eMagnitudeNorm, 0.45));
        drawArrow(ctx, qx, qy, qx + Math.cos(ang) * len, qy + Math.sin(ang) * len, '#2563EB', 1.8);
      }
      if (Math.abs(props.relBeta) > 0.04) {
        ctx.strokeStyle = '#0284C7';
        ctx.lineWidth = 2;
        ctx.setLineDash([4, 3]);
        ctx.beginPath();
        ctx.ellipse(qx, qy, 18 / boost.gamma, 52, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
      }
      ctx.fillStyle = '#334155';
      ctx.font = '600 10px ui-sans-serif, system-ui, sans-serif';
      ctx.fillText(`γ = ${boost.gamma.toFixed(3)} · q′ = q (invariant)`, p1x + 12, py + panelH - 16, halfW - 24);

      // Right: Bar comparison E'_y vs cB'_z and E^2 - c^2 B^2
      const b0y = py + panelH * 0.58;
      const items = [
        { lbl: 'E_y', val: props.relEy, x: p2x + 30, col: '#DC2626' },
        { lbl: 'cB_z', val: props.relCBz, x: p2x + 76, col: '#0284C7' },
        { lbl: 'E′_y', val: boost.ePrimeY, x: p2x + 148, col: '#B91C1C' },
        { lbl: 'cB′_z', val: boost.bPrimeZ, x: p2x + 194, col: '#1D4ED8' },
      ];
      items.forEach((it) => {
        const hPx = Math.max(-72, Math.min(72, it.val * 6));
        ctx.fillStyle = it.col;
        ctx.fillRect(it.x, hPx >= 0 ? b0y - hPx : b0y, 28, Math.max(4, Math.abs(hPx)));
        ctx.fillStyle = '#0F172A';
        ctx.font = '700 9.5px ui-sans-serif, system-ui, sans-serif';
        ctx.fillText(it.lbl, it.x + 2, py + panelH - 36);
        ctx.fillText(`${it.val.toFixed(1)}`, it.x + 1, hPx >= 0 ? b0y - hPx - 5 : b0y + Math.abs(hPx) + 12);
      });
      ctx.strokeStyle = '#94A3B8';
      ctx.beginPath();
      ctx.moveTo(p2x + 18, b0y);
      ctx.lineTo(p2x + halfW - 18, b0y);
      ctx.stroke();

      ctx.fillStyle = '#047857';
      ctx.font = '700 10px ui-sans-serif, system-ui, sans-serif';
      ctx.fillText(
        `Invariant E² − c²B² = ${boost.invariantOneAfter.toFixed(2)} (Lab: ${boost.invariantOneBefore.toFixed(2)})`,
        p2x + 12,
        py + panelH - 16,
        halfW - 24,
      );
    }

    ctx.restore();
  }, [props]);

  return (
    <div className="w-full h-[420px] sm:h-[460px] rounded-lg overflow-hidden border border-slate-200 bg-white">
      <canvas
        ref={canvasRef}
        data-testid="em-intro-simulation-canvas"
        className="w-full h-full block"
        aria-label="Electricity and Magnetism interactive simulation canvas"
      />
    </div>
  );
}
