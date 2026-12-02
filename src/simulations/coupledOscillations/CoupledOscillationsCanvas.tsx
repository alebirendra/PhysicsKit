import { useEffect, useRef } from 'react';
import {
  solveCoupledBeats,
  solveCoupledPendulums,
  solveDiscreteChain,
  solveTwoCoupledOscillators,
} from '../../services/physics/coupledOscillationsMath';
import type { DisplayOptionsState } from '../../components/simulation/SimulationWorkspace';

export type CoupledOscillationsCanvasMode =
  | 'co-two-spring-modes'
  | 'co-eigen-orthogonality'
  | 'co-beats-energy'
  | 'co-chain-continuous';

interface CoupledOscillationsCanvasProps {
  mode: CoupledOscillationsCanvasMode;
  timeS: number;
  m1: number;
  m2: number;
  k1: number;
  k2: number;
  kc: number;
  x10: number;
  x20: number;
  v10: number;
  v20: number;
  pendLengthM: number;
  pendAttachRatio: number;
  theta10Deg: number;
  theta20Deg: number;
  chainCountN: number;
  chainModeN: number;
  showContinuousOverlay: boolean;
  displayOptions: DisplayOptionsState;
}

function drawSpring(
  ctx: CanvasRenderingContext2D,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  coils: number,
  amp: number,
  color: string,
  lineWidth = 2,
) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy);
  if (len < 2) return;
  const ux = dx / len;
  const uy = dy / len;
  const nx = -uy;
  const ny = ux;
  const lead = Math.min(12, len * 0.14);
  const body = Math.max(4, len - 2 * lead);

  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = lineWidth;
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x1 + ux * lead, y1 + uy * lead);
  const steps = coils * 2;
  for (let i = 1; i < steps; i += 1) {
    const s = lead + (i / steps) * body;
    const side = i % 2 === 1 ? amp : -amp;
    ctx.lineTo(x1 + ux * s + nx * side, y1 + uy * s + ny * side);
  }
  ctx.lineTo(x2 - ux * lead, y2 - uy * lead);
  ctx.lineTo(x2, y2);
  ctx.stroke();
  ctx.restore();
}

function drawArrow(
  ctx: CanvasRenderingContext2D,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  color: string,
  width = 2.4,
) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy);
  if (len < 2) return;
  const angle = Math.atan2(dy, dx);
  const head = Math.min(9, len * 0.35);

  ctx.save();
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(x2, y2);
  ctx.lineTo(x2 - head * Math.cos(angle - Math.PI / 6), y2 - head * Math.sin(angle - Math.PI / 6));
  ctx.lineTo(x2 - head * Math.cos(angle + Math.PI / 6), y2 - head * Math.sin(angle + Math.PI / 6));
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export function CoupledOscillationsCanvas(props: CoupledOscillationsCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = canvas.clientWidth || 720;
    const h = canvas.clientHeight || 480;
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, w, h);

    if (props.displayOptions.showGrid) {
      ctx.save();
      ctx.strokeStyle = '#F1F5F9';
      ctx.lineWidth = 1;
      for (let gx = 32; gx < w; gx += 32) {
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, h);
        ctx.stroke();
      }
      for (let gy = 32; gy < h; gy += 32) {
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.lineTo(w, gy);
        ctx.stroke();
      }
      ctx.restore();
    }

    if (props.mode === 'co-two-spring-modes') {
      const res = solveTwoCoupledOscillators({
        m1: props.m1,
        m2: props.m2,
        k1: props.k1,
        k2: props.k2,
        kc: props.kc,
        x10: props.x10,
        x20: props.x20,
        v10: props.v10,
        v20: props.v20,
        timeS: props.timeS,
      });

      const pad = 28;
      const wallL = pad + 18;
      const wallR = w - pad - 18;
      const trackY = 122;
      const eq1 = wallL + 0.34 * (wallR - wallL);
      const eq2 = wallL + 0.66 * (wallR - wallL);
      const maxAmp = Math.max(0.6, Math.hypot(props.x10, props.x20), res.q1Amp + res.q2Amp, 1);
      const dispScale = Math.min(72, (wallR - wallL) * 0.13) / maxAmp;
      const cx1 = eq1 + res.x1 * dispScale;
      const cx2 = eq2 + res.x2 * dispScale;
      const bw1 = 22 + Math.min(12, props.m1 * 3);
      const bw2 = 22 + Math.min(12, props.m2 * 3);

      // Floor & walls
      ctx.strokeStyle = '#475569';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(wallL, trackY - 46);
      ctx.lineTo(wallL, trackY + 32);
      ctx.moveTo(wallR, trackY - 46);
      ctx.lineTo(wallR, trackY + 32);
      ctx.stroke();
      ctx.strokeStyle = '#94A3B8';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(wallL, trackY + 26);
      ctx.lineTo(wallR, trackY + 26);
      ctx.stroke();

      // Equilibrium tick guides
      ctx.save();
      ctx.setLineDash([4, 4]);
      ctx.strokeStyle = '#CBD5E1';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(eq1, trackY - 44);
      ctx.lineTo(eq1, trackY + 38);
      ctx.moveTo(eq2, trackY - 44);
      ctx.lineTo(eq2, trackY + 38);
      ctx.stroke();
      ctx.restore();

      // Springs
      drawSpring(ctx, wallL, trackY, cx1 - bw1 / 2, trackY, 6, 7, '#475569', 2);
      if (props.kc > 0.05) {
        drawSpring(ctx, cx1 + bw1 / 2, trackY, cx2 - bw2 / 2, trackY, 7, 8, '#D97706', 2.4);
      } else {
        ctx.save();
        ctx.setLineDash([4, 4]);
        ctx.strokeStyle = '#CBD5E1';
        ctx.beginPath();
        ctx.moveTo(cx1 + bw1 / 2, trackY);
        ctx.lineTo(cx2 - bw2 / 2, trackY);
        ctx.stroke();
        ctx.restore();
      }
      drawSpring(ctx, cx2 + bw2 / 2, trackY, wallR, trackY, 6, 7, '#475569', 2);

      // Mass blocks
      ctx.fillStyle = '#DBEAFE';
      ctx.strokeStyle = '#2563EB';
      ctx.lineWidth = 2.2;
      ctx.fillRect(cx1 - bw1 / 2, trackY - 22, bw1, 46);
      ctx.strokeRect(cx1 - bw1 / 2, trackY - 22, bw1, 46);
      ctx.fillStyle = '#1E40AF';
      ctx.font = '700 12px ui-sans-serif, system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('m₁', cx1, trackY + 4);

      ctx.fillStyle = '#FEE2E2';
      ctx.strokeStyle = '#DC2626';
      ctx.fillRect(cx2 - bw2 / 2, trackY - 22, bw2, 46);
      ctx.strokeRect(cx2 - bw2 / 2, trackY - 22, bw2, 46);
      ctx.fillStyle = '#991B1B';
      ctx.fillText('m₂', cx2, trackY + 4);

      if (props.displayOptions.showVectorLabels) {
        ctx.font = '600 11px ui-sans-serif, system-ui, sans-serif';
        ctx.fillStyle = '#475569';
        ctx.fillText(`k₁=${props.k1.toFixed(0)}`, (wallL + cx1 - bw1 / 2) / 2, trackY - 18);
        ctx.fillStyle = '#B45309';
        ctx.fillText(`k_c=${props.kc.toFixed(1)}`, (cx1 + cx2) / 2, trackY - 18);
        ctx.fillStyle = '#475569';
        ctx.fillText(`k₂=${props.k2.toFixed(0)}`, (cx2 + bw2 / 2 + wallR) / 2, trackY - 18);

        ctx.fillStyle = '#2563EB';
        ctx.fillText(`x₁=${res.x1.toFixed(2)}m`, eq1, trackY + 52);
        ctx.fillStyle = '#DC2626';
        ctx.fillText(`x₂=${res.x2.toFixed(2)}m`, eq2, trackY + 52);
      }

      // Header summary
      ctx.textAlign = 'left';
      ctx.fillStyle = '#0F172A';
      ctx.font = '700 13px ui-sans-serif, system-ui, sans-serif';
      ctx.fillText(
        `Normal Frequencies: ω₁ = ${res.omega1.toFixed(2)} rad/s   |   ω₂ = ${res.omega2.toFixed(2)} rad/s`,
        pad,
        28,
      );
      ctx.font = '600 11px ui-sans-serif, system-ui, sans-serif';
      ctx.fillStyle = '#475569';
      ctx.fillText(
        `Mode 1 ratio v₁₂/v₁₁ = ${res.ratio1.toFixed(2)}   |   Mode 2 ratio v₂₂/v₂₁ = ${res.ratio2.toFixed(2)}`,
        pad,
        46,
      );

      // Bottom left: Normal coordinates q1(t), q2(t) waveform plot
      const pTop = 212;
      const pBot = h - 34;
      const pMid = (pTop + pBot) / 2;
      const pLeft = pad + 32;
      const pRight = w * 0.62;
      const tWindow = 10;
      const tStart = Math.max(0, props.timeS - tWindow * 0.7);
      const qScale = Math.max(0.4, res.q1Amp, res.q2Amp);
      const qYScale = (pBot - pTop) * 0.42 / qScale;

      ctx.strokeStyle = '#E2E8F0';
      ctx.strokeRect(pLeft, pTop, pRight - pLeft, pBot - pTop);
      ctx.strokeStyle = '#CBD5E1';
      ctx.beginPath();
      ctx.moveTo(pLeft, pMid);
      ctx.lineTo(pRight, pMid);
      ctx.stroke();

      ctx.fillStyle = '#334155';
      ctx.font = '700 11px ui-sans-serif, system-ui, sans-serif';
      ctx.fillText('Decoupled Normal Coordinates q₁(t), q₂(t)', pLeft, pTop - 8);

      const drawModalCurve = (modeIdx: 1 | 2, color: string) => {
        ctx.save();
        ctx.strokeStyle = color;
        ctx.lineWidth = 2;
        ctx.beginPath();
        const steps = 110;
        for (let i = 0; i <= steps; i += 1) {
          const ts = tStart + (i / steps) * tWindow;
          const st = solveTwoCoupledOscillators({
            m1: props.m1,
            m2: props.m2,
            k1: props.k1,
            k2: props.k2,
            kc: props.kc,
            x10: props.x10,
            x20: props.x20,
            v10: props.v10,
            v20: props.v20,
            timeS: ts,
          });
          const val = modeIdx === 1 ? st.q1 : st.q2;
          const px = pLeft + (i / steps) * (pRight - pLeft);
          const py = pMid - val * qYScale;
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.stroke();
        ctx.restore();
      };
      drawModalCurve(1, '#2563EB');
      drawModalCurve(2, '#DC2626');

      const curFrac = (props.timeS - tStart) / tWindow;
      const curX = pLeft + curFrac * (pRight - pLeft);
      ctx.strokeStyle = '#0F172A';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(curX, pTop);
      ctx.lineTo(curX, pBot);
      ctx.stroke();

      ctx.fillStyle = '#2563EB';
      ctx.beginPath();
      ctx.arc(curX, pMid - res.q1 * qYScale, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#DC2626';
      ctx.beginPath();
      ctx.arc(curX, pMid - res.q2 * qYScale, 4, 0, Math.PI * 2);
      ctx.fill();

      // Bottom right: Energy partition bars
      const eLeft = pRight + 24;
      const eRight = w - pad;
      ctx.fillStyle = '#334155';
      ctx.font = '700 11px ui-sans-serif, system-ui, sans-serif';
      ctx.fillText('Modal vs. Local Energies (J)', eLeft, pTop - 8);

      const maxE = Math.max(0.2, res.totalEnergyJ);
      const bars = [
        { label: 'E_mode,1', val: res.mode1EnergyJ, color: '#2563EB' },
        { label: 'E_mode,2', val: res.mode2EnergyJ, color: '#DC2626' },
        { label: 'E₁ (local)', val: res.energy1J, color: '#0EA5E9' },
        { label: 'E₂ (local)', val: res.energy2J, color: '#F97316' },
        { label: 'U_c', val: res.couplingEnergyJ, color: '#D97706' },
      ];
      const barW = Math.max(30, (eRight - eLeft - 24) / bars.length - 8);
      bars.forEach((b, idx) => {
        const bx = eLeft + idx * (barW + 10);
        const bh = (b.val / maxE) * (pBot - pTop - 22);
        ctx.fillStyle = '#F1F5F9';
        ctx.fillRect(bx, pTop + 12, barW, pBot - pTop - 22);
        ctx.fillStyle = b.color;
        ctx.fillRect(bx, pBot - 10 - bh, barW, bh);
        ctx.fillStyle = '#334155';
        ctx.font = '600 9.5px ui-sans-serif, system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(b.label, bx + barW / 2, pBot + 8);
        ctx.fillText(b.val.toFixed(2), bx + barW / 2, Math.max(pTop + 10, pBot - 14 - bh));
      });
      return;
    }

    if (props.mode === 'co-eigen-orthogonality') {
      const pend = solveCoupledPendulums({
        massKg: props.m1,
        lengthM: props.pendLengthM,
        gravity: 9.8,
        kc: props.kc,
        attachRatio: props.pendAttachRatio,
        theta10Deg: props.theta10Deg,
        theta20Deg: props.theta20Deg,
        timeS: props.timeS,
      });
      const eigen = solveTwoCoupledOscillators({
        m1: props.m1,
        m2: props.m2,
        k1: props.k1,
        k2: props.k2,
        kc: props.kc,
        x10: props.x10,
        x20: props.x20,
        v10: 0,
        v20: 0,
        timeS: props.timeS,
      });

      const midX = w * 0.48;
      // Left half: Coupled pendulums live stage
      ctx.fillStyle = '#0F172A';
      ctx.font = '700 13px ui-sans-serif, system-ui, sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText('Coupled Pendulums (20.8)', 24, 28);
      ctx.font = '600 11px ui-sans-serif, system-ui, sans-serif';
      ctx.fillStyle = '#475569';
      ctx.fillText(
        `ω₁ = ${pend.omega1.toFixed(2)} rad/s   |   ω₂ = ${pend.omega2.toFixed(2)} rad/s`,
        24,
        46,
      );

      const beamY = 82;
      const piv1X = midX * 0.34;
      const piv2X = midX * 0.72;
      const pxLen = Math.min(230, h - 165);
      const t1Rad = (pend.theta1Deg * Math.PI) / 180;
      const t2Rad = (pend.theta2Deg * Math.PI) / 180;
      const bob1X = piv1X + pxLen * Math.sin(t1Rad);
      const bob1Y = beamY + pxLen * Math.cos(t1Rad);
      const bob2X = piv2X + pxLen * Math.sin(t2Rad);
      const bob2Y = beamY + pxLen * Math.cos(t2Rad);
      const att1X = piv1X + pxLen * props.pendAttachRatio * Math.sin(t1Rad);
      const att1Y = beamY + pxLen * props.pendAttachRatio * Math.cos(t1Rad);
      const att2X = piv2X + pxLen * props.pendAttachRatio * Math.sin(t2Rad);
      const att2Y = beamY + pxLen * props.pendAttachRatio * Math.cos(t2Rad);

      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(piv1X - 48, beamY);
      ctx.lineTo(piv2X + 48, beamY);
      ctx.stroke();

      // Dashed equilibrium verticals
      ctx.save();
      ctx.setLineDash([4, 4]);
      ctx.strokeStyle = '#CBD5E1';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(piv1X, beamY);
      ctx.lineTo(piv1X, beamY + pxLen + 14);
      ctx.moveTo(piv2X, beamY);
      ctx.lineTo(piv2X, beamY + pxLen + 14);
      ctx.stroke();
      ctx.restore();

      // Rods & coupling spring
      ctx.strokeStyle = '#1E40AF';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(piv1X, beamY);
      ctx.lineTo(bob1X, bob1Y);
      ctx.stroke();

      ctx.strokeStyle = '#991B1B';
      ctx.beginPath();
      ctx.moveTo(piv2X, beamY);
      ctx.lineTo(bob2X, bob2Y);
      ctx.stroke();

      drawSpring(ctx, att1X, att1Y, att2X, att2Y, 7, 7, '#D97706', 2.2);

      ctx.fillStyle = '#DBEAFE';
      ctx.strokeStyle = '#2563EB';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(bob1X, bob1Y, 15, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#1E40AF';
      ctx.font = '700 11px ui-sans-serif, system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('1', bob1X, bob1Y + 4);

      ctx.fillStyle = '#FEE2E2';
      ctx.strokeStyle = '#DC2626';
      ctx.beginPath();
      ctx.arc(bob2X, bob2Y, 15, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#991B1B';
      ctx.fillText('2', bob2X, bob2Y + 4);

      ctx.fillStyle = '#334155';
      ctx.font = '600 11px ui-sans-serif, system-ui, sans-serif';
      ctx.fillText(
        `θ₁ = ${pend.theta1Deg.toFixed(1)}°   |   θ₂ = ${pend.theta2Deg.toFixed(1)}°   |   ℓ_c/L = ${props.pendAttachRatio.toFixed(2)}`,
        midX * 0.52,
        h - 24,
      );

      // Divider
      ctx.strokeStyle = '#E2E8F0';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(midX, 20);
      ctx.lineTo(midX, h - 20);
      ctx.stroke();

      // Right half: Top = Physical space modes, Bottom = M-weighted orthogonal modes
      const rx0 = midX + 24;
      const rw = w - rx0 - 20;
      const panelH = (h - 70) / 2;

      const drawVecPanel = (
        topY: number,
        title: string,
        vec1: [number, number],
        vec2: [number, number],
        note: string,
        isOrthogonal: boolean,
      ) => {
        ctx.fillStyle = isOrthogonal ? '#EFF6FF' : '#F8FAFC';
        ctx.strokeStyle = isOrthogonal ? '#93C5FD' : '#CBD5E1';
        ctx.lineWidth = 1.2;
        ctx.fillRect(rx0, topY, rw, panelH);
        ctx.strokeRect(rx0, topY, rw, panelH);

        ctx.fillStyle = isOrthogonal ? '#1D4ED8' : '#0F172A';
        ctx.font = '700 11.5px ui-sans-serif, system-ui, sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText(title, rx0 + 12, topY + 20);

        const ox = rx0 + rw * 0.44;
        const oy = topY + panelH * 0.72;
        ctx.strokeStyle = '#CBD5E1';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(rx0 + 20, oy);
        ctx.lineTo(rx0 + rw - 20, oy);
        ctx.moveTo(ox, topY + 32);
        ctx.lineTo(ox, topY + panelH - 16);
        ctx.stroke();

        const norm1 = Math.hypot(vec1[0], vec1[1]) || 1;
        const norm2 = Math.hypot(vec2[0], vec2[1]) || 1;
        const sc = Math.min(72, panelH * 0.48);
        const p1x = ox + (vec1[0] / norm1) * sc;
        const p1y = oy - (vec1[1] / norm1) * sc;
        const p2x = ox + (vec2[0] / norm2) * sc;
        const p2y = oy - (vec2[1] / norm2) * sc;

        drawArrow(ctx, ox, oy, p1x, p1y, '#2563EB', 2.6);
        drawArrow(ctx, ox, oy, p2x, p2y, '#DC2626', 2.6);

        ctx.font = '700 11px ui-sans-serif, system-ui, sans-serif';
        ctx.fillStyle = '#2563EB';
        ctx.fillText('v₁', p1x + 6, p1y - 4);
        ctx.fillStyle = '#DC2626';
        ctx.fillText('v₂', p2x + 6, p2y - 4);

        ctx.fillStyle = isOrthogonal ? '#059669' : '#475569';
        ctx.font = '600 10.5px ui-sans-serif, system-ui, sans-serif';
        ctx.fillText(note, rx0 + 12, topY + panelH - 10);
      };

      const euclidCos =
        (eigen.mode1[0] * eigen.mode2[0] + eigen.mode1[1] * eigen.mode2[1]) /
        ((Math.hypot(eigen.mode1[0], eigen.mode1[1]) || 1) *
          (Math.hypot(eigen.mode2[0], eigen.mode2[1]) || 1));
      const angleDeg = (Math.acos(Math.max(-1, Math.min(1, euclidCos))) * 180) / Math.PI;

      drawVecPanel(
        24,
        'Physical Space Eigenvectors (x₁, x₂)',
        eigen.mode1,
        eigen.mode2,
        `Euclidean angle = ${angleDeg.toFixed(1)}° (tilts if m₁ ≠ m₂)`,
        false,
      );

      const sm1 = Math.sqrt(props.m1);
      const sm2 = Math.sqrt(props.m2);
      drawVecPanel(
        24 + panelH + 18,
        'Mass-Weighted Space (√m₁ x₁, √m₂ x₂)',
        [sm1 * eigen.mode1[0], sm2 * eigen.mode1[1]],
        [sm1 * eigen.mode2[0], sm2 * eigen.mode2[1]],
        `v₁ᵀ M v₂ = ${eigen.mOrthogonalityDot.toExponential(1)}  (exact 90.0°)`,
        true,
      );
      return;
    }

    if (props.mode === 'co-beats-energy') {
      const beats = solveCoupledBeats({
        massKg: props.m1,
        k: props.k1,
        kc: props.kc,
        x10: props.x10,
        timeS: props.timeS,
      });

      const pad = 28;
      // Top track strip
      const trackY = 74;
      const wallL = pad + 24;
      const wallR = w - pad - 24;
      const eq1 = wallL + 0.34 * (wallR - wallL);
      const eq2 = wallL + 0.66 * (wallR - wallL);
      const maxX = Math.max(0.2, Math.abs(props.x10));
      const dispScale = Math.min(62, (wallR - wallL) * 0.11) / maxX;
      const cx1 = eq1 + beats.x1 * dispScale;
      const cx2 = eq2 + beats.x2 * dispScale;

      ctx.textAlign = 'left';
      ctx.fillStyle = '#0F172A';
      ctx.font = '700 13px ui-sans-serif, system-ui, sans-serif';
      ctx.fillText(
        `Weak-Coupling Beats: ω_avg = ${beats.omegaAvg.toFixed(2)} rad/s   |   t_transfer = ${beats.transferTimeS.toFixed(2)} s`,
        pad,
        26,
      );

      ctx.strokeStyle = '#475569';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(wallL, trackY - 26);
      ctx.lineTo(wallL, trackY + 26);
      ctx.moveTo(wallR, trackY - 26);
      ctx.lineTo(wallR, trackY + 26);
      ctx.stroke();

      drawSpring(ctx, wallL, trackY, cx1 - 16, trackY, 6, 6, '#475569', 1.8);
      drawSpring(ctx, cx1 + 16, trackY, cx2 - 16, trackY, 7, 6, '#D97706', 2);
      drawSpring(ctx, cx2 + 16, trackY, wallR, trackY, 6, 6, '#475569', 1.8);

      ctx.fillStyle = '#DBEAFE';
      ctx.strokeStyle = '#2563EB';
      ctx.lineWidth = 2;
      ctx.fillRect(cx1 - 16, trackY - 18, 32, 36);
      ctx.strokeRect(cx1 - 16, trackY - 18, 32, 36);

      ctx.fillStyle = '#FEE2E2';
      ctx.strokeStyle = '#DC2626';
      ctx.fillRect(cx2 - 16, trackY - 18, 32, 36);
      ctx.strokeRect(cx2 - 16, trackY - 18, 32, 36);

      // Middle: Waveforms x1(t), x2(t) with envelope
      const tSpan = Math.min(40, Math.max(12, beats.beatPeriodS * 1.15));
      const gLeft = pad + 32;
      const gRight = w - pad - 12;
      const wTop = 136;
      const wBot = wTop + 126;
      const wMid = (wTop + wBot) / 2;

      ctx.fillStyle = '#334155';
      ctx.font = '700 11px ui-sans-serif, system-ui, sans-serif';
      ctx.fillText('Displacement Envelopes x₁(t) [blue] & x₂(t) [red]', gLeft, wTop - 8);
      ctx.strokeStyle = '#E2E8F0';
      ctx.strokeRect(gLeft, wTop, gRight - gLeft, wBot - wTop);
      ctx.strokeStyle = '#CBD5E1';
      ctx.beginPath();
      ctx.moveTo(gLeft, wMid);
      ctx.lineTo(gRight, wMid);
      ctx.stroke();

      const yAmp = (wBot - wTop) * 0.42;
      const drawBeatSeries = (which: 'x1' | 'x2' | 'env1', color: string, dashed = false) => {
        ctx.save();
        ctx.strokeStyle = color;
        ctx.lineWidth = dashed ? 1.3 : 1.7;
        if (dashed) ctx.setLineDash([4, 3]);
        ctx.beginPath();
        const steps = 220;
        for (let i = 0; i <= steps; i += 1) {
          const ts = (i / steps) * tSpan;
          const st = solveCoupledBeats({
            massKg: props.m1,
            k: props.k1,
            kc: props.kc,
            x10: props.x10,
            timeS: ts,
          });
          const val = which === 'x1' ? st.x1 : which === 'x2' ? st.x2 : st.envelope1;
          const px = gLeft + (i / steps) * (gRight - gLeft);
          const py = wMid - (val / maxX) * yAmp;
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.stroke();
        ctx.restore();
      };
      drawBeatSeries('env1', '#93C5FD', true);
      drawBeatSeries('x1', '#2563EB');
      drawBeatSeries('x2', '#DC2626');

      // Bottom: Energy transfer E1(t), E2(t), Etot
      const eTop = wBot + 36;
      const eBot = h - 28;
      ctx.fillStyle = '#334155';
      ctx.font = '700 11px ui-sans-serif, system-ui, sans-serif';
      ctx.fillText('Energy Transfer E₁(t) [blue], E₂(t) [red], U_c(t) [amber]', gLeft, eTop - 8);
      ctx.strokeStyle = '#E2E8F0';
      ctx.strokeRect(gLeft, eTop, gRight - gLeft, eBot - eTop);

      const eTotMax = Math.max(0.1, beats.totalEnergyJ);
      const drawEnergySeries = (which: 'e1' | 'e2' | 'uc', color: string) => {
        ctx.save();
        ctx.strokeStyle = color;
        ctx.lineWidth = 2;
        ctx.beginPath();
        const steps = 180;
        for (let i = 0; i <= steps; i += 1) {
          const ts = (i / steps) * tSpan;
          const st = solveCoupledBeats({
            massKg: props.m1,
            k: props.k1,
            kc: props.kc,
            x10: props.x10,
            timeS: ts,
          });
          const val = which === 'e1' ? st.energy1J : which === 'e2' ? st.energy2J : st.couplingEnergyJ;
          const px = gLeft + (i / steps) * (gRight - gLeft);
          const py = eBot - (val / eTotMax) * (eBot - eTop - 10);
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.stroke();
        ctx.restore();
      };
      drawEnergySeries('uc', '#D97706');
      drawEnergySeries('e1', '#2563EB');
      drawEnergySeries('e2', '#DC2626');

      // Time cursor & transfer line
      const tCur = Math.min(tSpan, props.timeS % tSpan);
      const curX = gLeft + (tCur / tSpan) * (gRight - gLeft);
      ctx.strokeStyle = '#0F172A';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(curX, wTop);
      ctx.lineTo(curX, wBot);
      ctx.moveTo(curX, eTop);
      ctx.lineTo(curX, eBot);
      ctx.stroke();

      if (beats.transferTimeS <= tSpan) {
        const tx = gLeft + (beats.transferTimeS / tSpan) * (gRight - gLeft);
        ctx.save();
        ctx.setLineDash([4, 4]);
        ctx.strokeStyle = '#059669';
        ctx.beginPath();
        ctx.moveTo(tx, eTop);
        ctx.lineTo(tx, eBot);
        ctx.stroke();
        ctx.fillStyle = '#059669';
        ctx.font = '700 10px ui-sans-serif, system-ui, sans-serif';
        ctx.fillText('t_transfer', Math.min(gRight - 54, tx + 4), eTop + 14);
        ctx.restore();
      }
      return;
    }

    // co-chain-continuous
    const chain = solveDiscreteChain({
      countN: props.chainCountN,
      activeModeN: props.chainModeN,
      massKg: props.m1,
      stiffnessK: props.k1,
      amplitude: 1,
      timeS: props.timeS,
    });

    const pad = 28;
    const xL = pad + 20;
    const xR = w - pad - 20;
    const chainY = 122;
    const ampPx = 56;

    ctx.textAlign = 'left';
    ctx.fillStyle = '#0F172A';
    ctx.font = '700 13px ui-sans-serif, system-ui, sans-serif';
    ctx.fillText(
      `N = ${chain.countN} Coupled Chain · Mode n = ${chain.activeModeN}  |  ω_disc = ${chain.omegaActive.toFixed(2)} rad/s  |  ω_cont = ${chain.omegaContinuousActive.toFixed(2)} rad/s`,
      pad,
      28,
    );

    // Fixed end walls
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(xL, chainY - 64);
    ctx.lineTo(xL, chainY + 64);
    ctx.moveTo(xR, chainY - 64);
    ctx.lineTo(xR, chainY + 64);
    ctx.stroke();

    ctx.save();
    ctx.setLineDash([4, 4]);
    ctx.strokeStyle = '#CBD5E1';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(xL, chainY);
    ctx.lineTo(xR, chainY);
    ctx.stroke();
    ctx.restore();

    if (props.showContinuousOverlay) {
      ctx.save();
      ctx.strokeStyle = '#93C5FD';
      ctx.lineWidth = 2;
      ctx.setLineDash([5, 4]);
      const cosWt = Math.cos(chain.omegaActive * props.timeS);
      ctx.beginPath();
      for (let i = 0; i <= 120; i += 1) {
        const f = i / 120;
        const px = xL + f * (xR - xL);
        const py = chainY - ampPx * Math.sin(chain.activeModeN * Math.PI * f) * cosWt;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
      ctx.restore();
    }

    const pts = chain.particles.map((p) => ({
      x: xL + p.equilibriumX * (xR - xL),
      y: chainY - p.displacement * ampPx,
    }));

    ctx.strokeStyle = '#475569';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(xL, chainY);
    pts.forEach((p) => ctx.lineTo(p.x, p.y));
    ctx.lineTo(xR, chainY);
    ctx.stroke();

    pts.forEach((p, idx) => {
      ctx.fillStyle = '#2563EB';
      ctx.strokeStyle = '#1E3A8A';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(p.x, p.y, Math.max(4.5, Math.min(8, 52 / chain.countN)), 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      if (chain.countN <= 10) {
        ctx.fillStyle = '#475569';
        ctx.font = '600 9.5px ui-sans-serif, system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(`${idx + 1}`, p.x, chainY + 76);
      }
    });

    // Bottom: Dispersion curve omega vs kappa*a
    const gLeft = pad + 42;
    const gRight = w - pad - 18;
    const gTop = 232;
    const gBot = h - 34;
    const maxOmegaPlot = Math.max(chain.omegaMaxCutoff * 1.45, chain.dispersion[chain.countN - 1]?.omegaContinuous ?? 1);

    ctx.textAlign = 'left';
    ctx.fillStyle = '#334155';
    ctx.font = '700 11.5px ui-sans-serif, system-ui, sans-serif';
    ctx.fillText('Dispersion Curve: Discrete Chain ω_n = 2√(k/m) sin(κa/2) vs. Continuous Line ω = cκ', gLeft, gTop - 10);

    ctx.strokeStyle = '#64748B';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(gLeft, gTop);
    ctx.lineTo(gLeft, gBot);
    ctx.lineTo(gRight, gBot);
    ctx.stroke();

    // Cutoff horizontal line
    const yCutoff = gBot - (chain.omegaMaxCutoff / maxOmegaPlot) * (gBot - gTop);
    ctx.save();
    ctx.setLineDash([4, 4]);
    ctx.strokeStyle = '#DC2626';
    ctx.beginPath();
    ctx.moveTo(gLeft, yCutoff);
    ctx.lineTo(gRight, yCutoff);
    ctx.stroke();
    ctx.fillStyle = '#DC2626';
    ctx.font = '700 10px ui-sans-serif, system-ui, sans-serif';
    ctx.fillText(`Cutoff ω_max = ${chain.omegaMaxCutoff.toFixed(1)}`, gLeft + 8, yCutoff - 5);
    ctx.restore();

    // Continuous linear line
    const baseRate = chain.omegaMaxCutoff / 2;
    const yLineEnd = gBot - ((baseRate * Math.PI) / maxOmegaPlot) * (gBot - gTop);
    ctx.save();
    ctx.setLineDash([5, 4]);
    ctx.strokeStyle = '#64748B';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(gLeft, gBot);
    ctx.lineTo(gRight, yLineEnd);
    ctx.stroke();
    ctx.restore();

    // Discrete sine envelope
    ctx.strokeStyle = '#059669';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    for (let i = 0; i <= 80; i += 1) {
      const ka = (i / 80) * Math.PI;
      const om = chain.omegaMaxCutoff * Math.sin(0.5 * ka);
      const px = gLeft + (ka / Math.PI) * (gRight - gLeft);
      const py = gBot - (om / maxOmegaPlot) * (gBot - gTop);
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();

    // Discrete mode points
    chain.dispersion.forEach((d) => {
      const px = gLeft + (d.wavenumberKa / Math.PI) * (gRight - gLeft);
      const py = gBot - (d.omegaDiscrete / maxOmegaPlot) * (gBot - gTop);
      const active = d.modeN === chain.activeModeN;
      ctx.fillStyle = active ? '#DC2626' : '#059669';
      ctx.beginPath();
      ctx.arc(px, py, active ? 6 : 4, 0, Math.PI * 2);
      ctx.fill();
    });

    ctx.fillStyle = '#475569';
    ctx.font = '600 10px ui-sans-serif, system-ui, sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText('κa = π (Brillouin zone edge)', gRight, gBot + 16);
  }, [props]);

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-[460px] sm:h-[520px] block bg-white rounded-xl"
      aria-label="Interactive coupled oscillations and normal modes simulation canvas"
    />
  );
}
