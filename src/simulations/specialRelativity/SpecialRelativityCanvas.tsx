import { useEffect, useRef, useState } from 'react';
import type { DisplayOptionsState } from '../../components/simulation/SimulationWorkspace';
import {
  lorentzFactor,
  solveDilationAndContraction,
  solveLorentzBoost,
  solveRelativisticDynamics,
  solveVelocityAddition,
} from '../../services/physics/specialRelativityMath';

export type SpecialRelativityCanvasMode =
  | 'sr-lorentz-minkowski'
  | 'sr-dilation-contraction'
  | 'sr-velocity-momentum'
  | 'sr-energy-dynamics';

export interface SpecialRelativityCanvasProps {
  mode: SpecialRelativityCanvasMode;
  timeS: number;
  displayOptions: DisplayOptionsState;
  // 1. Lorentz & Minkowski
  eventX: number;
  eventCt: number;
  boostBeta: number;
  // 2. Dilation & Contraction
  clockBeta: number;
  properTimeTau: number;
  properLengthL0: number;
  // 3. Velocity Addition & Momentum
  frameBeta: number;
  probeUPrimeC: number;
  // 4. Energy & Dynamics
  dynBeta: number;
  restMassMeV: number;
  properAccel: number;
}

function drawGrid(ctx: CanvasRenderingContext2D, w: number, h: number, step = 32) {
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

function drawArrow(
  ctx: CanvasRenderingContext2D,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  color: string,
  width = 2.2,
  dashed = false,
) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy);
  if (len < 2) return;
  const ux = dx / len;
  const uy = dy / len;
  const head = Math.min(8, len * 0.35);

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
  ctx.lineTo(x2 - ux * head - uy * head * 0.48, y2 - uy * head + ux * head * 0.48);
  ctx.lineTo(x2 - ux * head + uy * head * 0.48, y2 - uy * head - ux * head * 0.48);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export function SpecialRelativityCanvas(props: SpecialRelativityCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [size, setSize] = useState({ width: 760, height: 440 });

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const ro = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = Math.max(360, Math.floor(entry.contentRect.width));
        const h = Math.max(390, Math.min(500, Math.floor(w * 0.58)));
        setSize({ width: w, height: h });
      }
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = window.devicePixelRatio || 1;
    canvas.width = size.width * dpr;
    canvas.height = size.height * dpr;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.save();
    ctx.scale(dpr, dpr);
    const W = size.width;
    const H = size.height;

    ctx.fillStyle = '#F8FAFC';
    ctx.fillRect(0, 0, W, H);
    if (props.displayOptions.showGrid) drawGrid(ctx, W, H, 32);

    if (props.mode === 'sr-lorentz-minkowski') {
      const res = solveLorentzBoost({
        x: props.eventX,
        ct: props.eventCt,
        beta: props.boostBeta,
      });

      const pad = 16;
      const plotW = W - pad * 2;
      const plotH = H - pad * 2;
      drawCard(ctx, pad, pad, plotW, plotH);

      const cx = pad + plotW * 0.5;
      const cy = pad + plotH * 0.54;
      const range = 7.5;
      const scale = Math.min(plotW, plotH) / (2.3 * range);
      const toPx = (x: number, ct: number) => ({
        px: cx + x * scale,
        py: cy - ct * scale,
      });

      // Grid lines in S
      ctx.save();
      ctx.strokeStyle = '#F1F5F9';
      ctx.lineWidth = 1;
      for (let k = -7; k <= 7; k++) {
        const pH1 = toPx(-range, k);
        const pH2 = toPx(range, k);
        ctx.beginPath();
        ctx.moveTo(pH1.px, pH1.py);
        ctx.lineTo(pH2.px, pH2.py);
        ctx.stroke();

        const pV1 = toPx(k, -range);
        const pV2 = toPx(k, range);
        ctx.beginPath();
        ctx.moveTo(pV1.px, pV1.py);
        ctx.lineTo(pV2.px, pV2.py);
        ctx.stroke();
      }
      ctx.restore();

      // Light cone x = ±ct
      ctx.save();
      ctx.strokeStyle = '#F59E0B';
      ctx.lineWidth = 1.8;
      ctx.setLineDash([6, 4]);
      const lc1 = toPx(-range * 0.9, -range * 0.9);
      const lc2 = toPx(range * 0.9, range * 0.9);
      const lc3 = toPx(-range * 0.9, range * 0.9);
      const lc4 = toPx(range * 0.9, -range * 0.9);
      ctx.beginPath();
      ctx.moveTo(lc1.px, lc1.py);
      ctx.lineTo(lc2.px, lc2.py);
      ctx.moveTo(lc3.px, lc3.py);
      ctx.lineTo(lc4.px, lc4.py);
      ctx.stroke();
      ctx.restore();

      // Frame S axes
      const sx1 = toPx(-range * 0.95, 0);
      const sx2 = toPx(range * 0.95, 0);
      const st1 = toPx(0, -range * 0.9);
      const st2 = toPx(0, range * 0.9);
      drawArrow(ctx, sx1.px, sx1.py, sx2.px, sx2.py, '#475569', 1.8);
      drawArrow(ctx, st1.px, st1.py, st2.px, st2.py, '#475569', 1.8);

      // Boosted frame S' axes: ct' along x = beta*ct, x' along ct = beta*x
      const b = res.beta;
      const axisSpan = range * 0.88;
      const spT1 = toPx(-b * axisSpan, -axisSpan);
      const spT2 = toPx(b * axisSpan, axisSpan);
      const spX1 = toPx(-axisSpan, -b * axisSpan);
      const spX2 = toPx(axisSpan, b * axisSpan);
      drawArrow(ctx, spT1.px, spT1.py, spT2.px, spT2.py, '#059669', 2.4);
      drawArrow(ctx, spX1.px, spX1.py, spX2.px, spX2.py, '#059669', 2.4);

      // Invariant hyperbola through event P
      const s2 = res.intervalS2;
      if (Math.abs(s2) > 0.25) {
        ctx.save();
        ctx.strokeStyle = '#2563EB';
        ctx.lineWidth = 2;
        ctx.beginPath();
        let started = false;
        if (s2 > 0) {
          const r = Math.sqrt(s2);
          const signT = props.eventCt >= 0 ? 1 : -1;
          for (let xv = -range * 0.85; xv <= range * 0.85; xv += 0.2) {
            const ctVal = signT * Math.sqrt(r * r + xv * xv);
            if (Math.abs(ctVal) > range * 0.9) continue;
            const pt = toPx(xv, ctVal);
            if (!started) {
              ctx.moveTo(pt.px, pt.py);
              started = true;
            } else {
              ctx.lineTo(pt.px, pt.py);
            }
          }
        } else {
          const r = Math.sqrt(-s2);
          const signX = props.eventX >= 0 ? 1 : -1;
          for (let tv = -range * 0.85; tv <= range * 0.85; tv += 0.2) {
            const xVal = signX * Math.sqrt(r * r + tv * tv);
            if (Math.abs(xVal) > range * 0.9) continue;
            const pt = toPx(xVal, tv);
            if (!started) {
              ctx.moveTo(pt.px, pt.py);
              started = true;
            } else {
              ctx.lineTo(pt.px, pt.py);
            }
          }
        }
        ctx.stroke();
        ctx.restore();
      }

      // Simultaneity slice of S' passing through event P
      const pEv = toPx(props.eventX, props.eventCt);
      const simL = toPx(-range * 0.85, props.eventCt + b * (-range * 0.85 - props.eventX));
      const simR = toPx(range * 0.85, props.eventCt + b * (range * 0.85 - props.eventX));
      ctx.save();
      ctx.strokeStyle = '#10B981';
      ctx.lineWidth = 1.6;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(simL.px, simL.py);
      ctx.lineTo(simR.px, simR.py);
      ctx.stroke();
      ctx.restore();

      // Event dot P
      ctx.fillStyle = '#DC2626';
      ctx.beginPath();
      ctx.arc(pEv.px, pEv.py, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Labels
      ctx.fillStyle = '#0F172A';
      ctx.font = 'bold 13px system-ui, sans-serif';
      ctx.fillText('Minkowski Spacetime Diagram & Lorentz Hyperbola', pad + 16, pad + 24);
      ctx.font = '11px system-ui, sans-serif';
      ctx.fillStyle = '#475569';
      ctx.fillText('x (ls)', sx2.px - 28, sx2.py + 16);
      ctx.fillText('ct (ls)', st2.px + 8, st2.py + 8);
      ctx.fillStyle = '#059669';
      ctx.font = 'bold 11px system-ui, sans-serif';
      ctx.fillText("ct'", spT2.px + 6, spT2.py + 8);
      ctx.fillText("x'", spX2.px - 14, spX2.py - 8);
      ctx.fillStyle = '#B45309';
      ctx.fillText('Light cone x = ±ct', lc3.px + 8, lc3.py + 12);
      const pLabel = `P(${props.eventX.toFixed(1)}, ${props.eventCt.toFixed(1)}) → (${res.xPrime.toFixed(2)}, ${res.ctPrime.toFixed(2)})`;
      ctx.font = 'bold 11px system-ui, sans-serif';
      const labelW = ctx.measureText(pLabel).width + 10;
      const rawLx = props.eventX >= 0 ? pEv.px - labelW - 10 : pEv.px + 10;
      const lx = Math.max(pad + 10, Math.min(W - pad - labelW - 6, rawLx));
      const ly = Math.max(pad + 44, Math.min(H - pad - 18, pEv.py - 8));
      ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
      ctx.fillRect(lx - 4, ly - 12, labelW, 17);
      ctx.fillStyle = '#DC2626';
      ctx.fillText(pLabel, lx, ly);
    } else if (props.mode === 'sr-dilation-contraction') {
      const res = solveDilationAndContraction({
        beta: props.clockBeta,
        properTimeTau: props.properTimeTau,
        properLengthL0: props.properLengthL0,
      });

      const pad = 16;
      const topH = (H - pad * 3) * 0.58;
      const botY = pad * 2 + topH;
      const botH = H - botY - pad;
      const leftW = (W - pad * 3) * 0.42;
      const rightX = pad * 2 + leftW;
      const rightW = W - rightX - pad;

      // Card 1: Rest Frame Light Clock
      drawCard(ctx, pad, pad, leftW, topH);
      ctx.fillStyle = '#0F172A';
      ctx.font = 'bold 12px system-ui, sans-serif';
      ctx.fillText(`Rest Light Clock (τ₀ = ${props.properTimeTau.toFixed(2)} s)`, pad + 14, pad + 22);

      const mirrorTop = pad + 48;
      const mirrorBot = pad + topH - 36;
      const midX = pad + leftW * 0.5;
      ctx.fillStyle = '#334155';
      ctx.fillRect(midX - 42, mirrorTop - 5, 84, 5);
      ctx.fillRect(midX - 42, mirrorBot, 84, 5);

      const phaseRest = (props.timeS * 1.1) % 2;
      const fracRest = phaseRest <= 1 ? phaseRest : 2 - phaseRest;
      const photonRestY = mirrorBot - fracRest * (mirrorBot - mirrorTop);
      ctx.strokeStyle = '#93C5FD';
      ctx.lineWidth = 2;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(midX, mirrorTop);
      ctx.lineTo(midX, mirrorBot);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = '#F59E0B';
      ctx.beginPath();
      ctx.arc(midX, photonRestY, 6, 0, Math.PI * 2);
      ctx.fill();

      // Card 2: Lab Frame Moving Light Clock (Diagonal path)
      drawCard(ctx, rightX, pad, rightW, topH);
      ctx.fillStyle = '#0F172A';
      ctx.font = 'bold 12px system-ui, sans-serif';
      ctx.fillText(
        `Moving Clock (β = ${res.beta.toFixed(2)}, γ = ${res.gamma.toFixed(2)}, Δt = ${res.dilatedTimeT.toFixed(2)} s)`,
        rightX + 14,
        pad + 22,
      );

      const trackLeft = rightX + 36;
      const trackRight = rightX + rightW - 36;
      const spanX = trackRight - trackLeft;
      const bounceFrac = ((props.timeS * 1.1) / res.gamma) % 2;
      const diagFrac = bounceFrac <= 1 ? bounceFrac : 2 - bounceFrac;
      const clockCenter = trackLeft + spanX * (0.15 + 0.7 * (bounceFrac / 2));

      ctx.strokeStyle = '#E2E8F0';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(trackLeft, mirrorTop);
      ctx.lineTo(trackRight, mirrorTop);
      ctx.moveTo(trackLeft, mirrorBot);
      ctx.lineTo(trackRight, mirrorBot);
      ctx.stroke();

      // Zigzag path
      const startX = trackLeft + spanX * 0.15;
      const apexX = trackLeft + spanX * 0.5;
      const endX = trackLeft + spanX * 0.85;
      ctx.strokeStyle = '#3B82F6';
      ctx.lineWidth = 2;
      ctx.setLineDash([5, 3]);
      ctx.beginPath();
      ctx.moveTo(startX, mirrorBot);
      ctx.lineTo(apexX, mirrorTop);
      ctx.lineTo(endX, mirrorBot);
      ctx.stroke();
      ctx.setLineDash([]);

      // Moving mirrors around clockCenter
      ctx.fillStyle = '#059669';
      ctx.fillRect(clockCenter - 26, mirrorTop - 5, 52, 5);
      ctx.fillRect(clockCenter - 26, mirrorBot, 52, 5);

      const py = mirrorBot - diagFrac * (mirrorBot - mirrorTop);
      ctx.fillStyle = '#F59E0B';
      ctx.beginPath();
      ctx.arc(clockCenter, py, 6, 0, Math.PI * 2);
      ctx.fill();

      // Card 3: Length Contraction Comparison
      drawCard(ctx, pad, botY, W - pad * 2, botH);
      ctx.fillStyle = '#0F172A';
      ctx.font = 'bold 12px system-ui, sans-serif';
      ctx.fillText(
        `Length Contraction: Rest L₀ = ${props.properLengthL0.toFixed(0)} m vs Moving L = L₀/γ = ${res.contractedLengthL.toFixed(1)} m`,
        pad + 14,
        botY + 22,
      );

      const maxBarW = Math.min(340, W * 0.48);
      const restBarW = maxBarW * (props.properLengthL0 / 250);
      const movingBarW = restBarW / res.gamma;
      const barStartX = pad + 110;

      // Rest rod
      ctx.fillStyle = '#CBD5E1';
      ctx.strokeStyle = '#475569';
      ctx.lineWidth = 1.6;
      ctx.fillRect(barStartX, botY + 42, restBarW, 20);
      ctx.strokeRect(barStartX, botY + 42, restBarW, 20);
      ctx.fillStyle = '#334155';
      ctx.font = 'bold 11px system-ui, sans-serif';
      ctx.fillText('Rest Rod (L₀)', pad + 18, botY + 56);

      // Moving contracted rod
      const slideOffset = ((props.timeS * 70 * Math.max(0.15, Math.abs(res.beta))) % 140);
      const mx = barStartX + slideOffset;
      ctx.fillStyle = '#BFDBFE';
      ctx.strokeStyle = '#2563EB';
      ctx.lineWidth = 1.8;
      ctx.fillRect(mx, botY + 78, movingBarW, 20);
      ctx.strokeRect(mx, botY + 78, movingBarW, 20);
      ctx.fillStyle = '#1D4ED8';
      ctx.fillText('Moving (L)', pad + 18, botY + 92);
      drawArrow(ctx, mx + movingBarW + 8, botY + 88, mx + movingBarW + 46, botY + 88, '#DC2626', 2);
      ctx.fillStyle = '#DC2626';
      ctx.fillText(`v = ${res.beta.toFixed(2)}c`, mx + movingBarW + 52, botY + 92);
    } else if (props.mode === 'sr-velocity-momentum') {
      const velRes = solveVelocityAddition({
        uPrimeC: props.probeUPrimeC,
        frameBeta: props.frameBeta,
      });
      const dynRes = solveRelativisticDynamics({
        beta: props.frameBeta,
        restMassMeV: 1,
      });

      const pad = 16;
      const cardW = (W - pad * 3) / 2;
      const cardH = H - pad * 2;

      // Left Chart: Relativistic Velocity Addition vs Galilean
      drawCard(ctx, pad, pad, cardW, cardH);
      ctx.fillStyle = '#0F172A';
      ctx.font = 'bold 12px system-ui, sans-serif';
      ctx.fillText('Velocity Sum: u/c vs Frame β', pad + 12, pad + 22);

      const gx = pad + 44;
      const gy = pad + 44;
      const gw = cardW - 64;
      const gh = cardH - 86;

      // Axes & c-ceiling
      ctx.strokeStyle = '#94A3B8';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(gx, gy);
      ctx.lineTo(gx, gy + gh);
      ctx.lineTo(gx + gw, gy + gh);
      ctx.stroke();

      const cLineY = gy + gh * 0.45; // corresponds to 1.0c (top is 2.0c for Galilean comparison)
      ctx.strokeStyle = '#DC2626';
      ctx.setLineDash([5, 4]);
      ctx.beginPath();
      ctx.moveTo(gx, cLineY);
      ctx.lineTo(gx + gw, cLineY);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = '#DC2626';
      ctx.font = 'bold 10px system-ui, sans-serif';
      ctx.fillText('c barrier (1.0c)', gx + 8, cLineY - 5);

      const mapValY = (ratioC: number) => gy + gh - (Math.max(0, Math.min(2.0, ratioC)) / 2.0) * gh;

      // Galilean line u'+v
      ctx.strokeStyle = '#94A3B8';
      ctx.lineWidth = 1.8;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      for (let i = 0; i <= 50; i++) {
        const b = (i / 50) * 0.98;
        const gSum = props.probeUPrimeC + b;
        const px = gx + (b / 0.98) * gw;
        const py = mapValY(gSum);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
      ctx.setLineDash([]);

      // Relativistic curve
      ctx.strokeStyle = '#2563EB';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      for (let i = 0; i <= 60; i++) {
        const b = (i / 60) * 0.98;
        const sum = (props.probeUPrimeC + b) / (1 + props.probeUPrimeC * b);
        const px = gx + (b / 0.98) * gw;
        const py = mapValY(sum);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();

      // Current marker
      const curBx = gx + (Math.abs(props.frameBeta) / 0.98) * gw;
      const curBy = mapValY(Math.abs(velRes.relativisticSumC));
      ctx.fillStyle = '#059669';
      ctx.beginPath();
      ctx.arc(curBx, curBy, 5.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#059669';
      ctx.font = 'bold 11px system-ui, sans-serif';
      ctx.fillText(`u = ${velRes.relativisticSumC.toFixed(3)}c`, gx + 8, gy + gh - 12);

      // Right Chart: Momentum p/(m0c) vs beta
      const rx = pad * 2 + cardW;
      drawCard(ctx, rx, pad, cardW, cardH);
      ctx.fillStyle = '#0F172A';
      ctx.font = 'bold 12px system-ui, sans-serif';
      ctx.fillText('Momentum p/(m₀c) vs Classical β', rx + 12, pad + 22);

      const mx0 = rx + 44;
      const my0 = pad + 44;
      const mw = cardW - 64;
      const mh = cardH - 86;

      ctx.strokeStyle = '#94A3B8';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(mx0, my0);
      ctx.lineTo(mx0, my0 + mh);
      ctx.lineTo(mx0 + mw, my0 + mh);
      ctx.stroke();

      const maxP = 5.0;
      const mapPY = (pNorm: number) => my0 + mh - (Math.min(maxP, Math.max(0, pNorm)) / maxP) * mh;

      // Classical line p/(m0c) = beta
      ctx.strokeStyle = '#059669';
      ctx.lineWidth = 2;
      ctx.setLineDash([5, 4]);
      ctx.beginPath();
      ctx.moveTo(mx0, mapPY(0));
      ctx.lineTo(mx0 + mw, mapPY(0.98));
      ctx.stroke();
      ctx.setLineDash([]);

      // Relativistic curve gamma*beta
      ctx.strokeStyle = '#2563EB';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      for (let i = 0; i <= 70; i++) {
        const b = (i / 70) * 0.98;
        const pNorm = lorentzFactor(b) * b;
        const px = mx0 + (b / 0.98) * mw;
        const py = mapPY(pNorm);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();

      const absB = Math.abs(props.frameBeta);
      const curPx = mx0 + (absB / 0.98) * mw;
      const curPy = mapPY(Math.abs(dynRes.momentumMeVc));
      ctx.fillStyle = '#DC2626';
      ctx.beginPath();
      ctx.arc(curPx, curPy, 5.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#1D4ED8';
      ctx.font = 'bold 11px system-ui, sans-serif';
      ctx.fillText(`γβ = ${Math.abs(dynRes.momentumMeVc).toFixed(2)}`, mx0 + 8, my0 + 16);
      ctx.fillStyle = '#059669';
      ctx.fillText(`Newt = ${absB.toFixed(2)}`, mx0 + 8, my0 + 32);
    } else {
      // sr-energy-dynamics
      const dyn = solveRelativisticDynamics({
        beta: props.dynBeta,
        restMassMeV: props.restMassMeV,
        accelOverCPerS: props.properAccel,
        elapsedS: props.timeS % 6,
      });

      const pad = 16;
      const cardW = (W - pad * 3) / 2;
      const cardH = H - pad * 2;

      // Left: Dispersion Hyperbola + Triangle
      drawCard(ctx, pad, pad, cardW, cardH);
      ctx.fillStyle = '#0F172A';
      ctx.font = 'bold 12px system-ui, sans-serif';
      ctx.fillText('Energy-Momentum Mass Shell', pad + 12, pad + 22);

      const gx = pad + 44;
      const gy = pad + 44;
      const gw = cardW - 64;
      const gh = cardH - 86;

      ctx.strokeStyle = '#94A3B8';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(gx, gy);
      ctx.lineTo(gx, gy + gh);
      ctx.lineTo(gx + gw, gy + gh);
      ctx.stroke();

      const maxVal = Math.max(dyn.totalEnergyMeV * 1.2, props.restMassMeV * 4.5);
      const mapX = (val: number) => gx + (Math.min(maxVal, val) / maxVal) * gw;
      const mapY = (val: number) => gy + gh - (Math.min(maxVal, val) / maxVal) * gh;

      // Lightlike asymptote E = pc
      ctx.strokeStyle = '#F59E0B';
      ctx.lineWidth = 1.6;
      ctx.setLineDash([5, 4]);
      ctx.beginPath();
      ctx.moveTo(mapX(0), mapY(0));
      ctx.lineTo(mapX(maxVal), mapY(maxVal));
      ctx.stroke();
      ctx.setLineDash([]);

      // Mass shell hyperbola E = sqrt((pc)^2 + (m0c^2)^2)
      ctx.strokeStyle = '#2563EB';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      for (let i = 0; i <= 50; i++) {
        const pcVal = (i / 50) * maxVal;
        const eVal = Math.hypot(pcVal, props.restMassMeV);
        const px = mapX(pcVal);
        const py = mapY(eVal);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();

      // Right triangle at current state
      const pcCur = Math.abs(dyn.momentumMeVc);
      const m0Cur = props.restMassMeV;
      const eCur = dyn.totalEnergyMeV;
      ctx.fillStyle = 'rgba(59, 130, 246, 0.14)';
      ctx.beginPath();
      ctx.moveTo(gx, gy + gh);
      ctx.lineTo(mapX(pcCur), gy + gh);
      ctx.lineTo(mapX(pcCur), mapY(eCur));
      ctx.closePath();
      ctx.fill();

      drawArrow(ctx, gx, gy + gh, mapX(pcCur), gy + gh, '#059669', 2.4);
      drawArrow(ctx, mapX(pcCur), gy + gh, mapX(pcCur), mapY(m0Cur), '#D97706', 2.2);
      drawArrow(ctx, gx, gy + gh, mapX(pcCur), mapY(eCur), '#DC2626', 2.6);

      ctx.fillStyle = '#0F172A';
      ctx.font = 'bold 10.5px system-ui, sans-serif';
      ctx.fillText(`m₀c² = ${m0Cur.toFixed(2)} MeV`, gx + 8, gy + 16);
      ctx.fillStyle = '#DC2626';
      ctx.fillText(`E = ${eCur.toFixed(2)} MeV`, gx + 8, gy + 32);

      // Right: Kinetic Energy (Newtonian limit) + Constant-Force Hyperbolic Worldline
      const rx = pad * 2 + cardW;
      drawCard(ctx, rx, pad, cardW, cardH);
      ctx.fillStyle = '#0F172A';
      ctx.font = 'bold 12px system-ui, sans-serif';
      ctx.fillText('Low-Speed K & Hyperbolic v(t)', rx + 12, pad + 22);

      const kx = rx + 42;
      const ky = pad + 44;
      const kw = cardW - 60;
      const kh = cardH * 0.4 - 16;

      ctx.strokeStyle = '#94A3B8';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(kx, ky);
      ctx.lineTo(kx, ky + kh);
      ctx.lineTo(kx + kw, ky + kh);
      ctx.stroke();

      // Relativistic K vs Newtonian K/m0c2 up to beta = 0.95
      const maxK = 3.0;
      const kMapY = (val: number) => ky + kh - (Math.min(maxK, val) / maxK) * kh;
      ctx.strokeStyle = '#059669';
      ctx.setLineDash([4, 4]);
      ctx.lineWidth = 2;
      ctx.beginPath();
      for (let i = 0; i <= 50; i++) {
        const b = (i / 50) * 0.95;
        const px = kx + (b / 0.95) * kw;
        const py = kMapY(0.5 * b * b);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.strokeStyle = '#2563EB';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      for (let i = 0; i <= 50; i++) {
        const b = (i / 50) * 0.95;
        const px = kx + (b / 0.95) * kw;
        const py = kMapY(lorentzFactor(b) - 1);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();

      const curKx = kx + (Math.abs(props.dynBeta) / 0.95) * kw;
      const curKy = kMapY(lorentzFactor(props.dynBeta) - 1);
      ctx.fillStyle = '#DC2626';
      ctx.beginPath();
      ctx.arc(curKx, curKy, 5, 0, Math.PI * 2);
      ctx.fill();

      // Lower plot: Hyperbolic v(t)/c under constant force
      const hy = ky + kh + 34;
      const hh = cardH - (hy - pad) - 24;
      ctx.strokeStyle = '#94A3B8';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(kx, hy);
      ctx.lineTo(kx, hy + hh);
      ctx.lineTo(kx + kw, hy + hh);
      ctx.stroke();

      ctx.strokeStyle = '#DC2626';
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(kx, hy + 10);
      ctx.lineTo(kx + kw, hy + 10);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = '#DC2626';
      ctx.font = 'bold 10px system-ui, sans-serif';
      ctx.fillText('c limit', kx + 6, hy + 22);

      // Hyperbolic beta(t) curve over t = 0..6s
      ctx.strokeStyle = '#7C3AED';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      for (let i = 0; i <= 50; i++) {
        const t = (i / 50) * 6;
        const at = props.properAccel * t;
        const hb = at / Math.sqrt(1 + at * at);
        const px = kx + (t / 6) * kw;
        const py = hy + hh - hb * (hh - 10);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();

      const tAnim = props.timeS % 6;
      const hbx = kx + (tAnim / 6) * kw;
      const hby = hy + hh - dyn.hyperbolicBeta * (hh - 10);
      ctx.fillStyle = '#7C3AED';
      ctx.beginPath();
      ctx.arc(hbx, hby, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#475569';
      ctx.fillText(
        `Constant-force β(t) = ${dyn.hyperbolicBeta.toFixed(3)}`,
        kx + 6,
        hy + hh - 6,
      );
    }

    ctx.restore();
  }, [props, size]);

  return (
    <div ref={containerRef} className="w-full">
      <canvas
        ref={canvasRef}
        data-testid="special-relativity-canvas"
        style={{ width: size.width, height: size.height }}
        className="block w-full rounded-lg border border-slate-200 bg-slate-50"
      />
    </div>
  );
}
