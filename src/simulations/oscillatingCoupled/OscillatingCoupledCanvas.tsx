import { useEffect, useRef, useState } from 'react';
import type { DisplayOptionsState } from '../../components/simulation/SimulationWorkspace';
import {
  analyzePeriodicStability,
  computeInceStruttBoundaries,
  simulateCoupledSynchronization,
  simulateMathieuFloquet,
  simulateNonlinearOscillator,
  type CoupledModeKind,
  type NonlinearOscillatorKind,
} from '../../services/physics/oscillatingCoupledMath';

export type OscillatingCoupledCanvasMode =
  | 'ocm-mathieu-parametric'
  | 'ocm-duffing-vdp'
  | 'ocm-coupled-sync'
  | 'ocm-floquet-stability';

export interface OscillatingCoupledCanvasProps {
  mode: OscillatingCoupledCanvasMode;
  timeS: number;
  displayOptions: DisplayOptionsState;
  // 1. Mathieu
  delta: number;
  epsilon: number;
  mathieuZeta: number;
  // 2. Duffing & VdP
  nlKind: NonlinearOscillatorKind;
  nlBeta: number;
  vdpMu: number;
  nlZeta: number;
  driveAmp: number;
  driveFreq: number;
  nlX0: number;
  // 3. Coupled & Sync
  coupledMode: CoupledModeKind;
  omega1: number;
  omega2: number;
  couplingK: number;
  coupledBeta: number;
  // 4. Periodic Stability
  stabDriveRatio: number;
  stabBeta: number;
  stabZeta: number;
  stabDriveAmp: number;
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

function drawArrow2D(
  ctx: CanvasRenderingContext2D,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  color: string,
  lineWidth = 2.1,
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

export function OscillatingCoupledCanvas(props: OscillatingCoupledCanvasProps) {
  const { mode, timeS, displayOptions } = props;
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [size, setSize] = useState({ width: 720, height: 420 });

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const ro = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = Math.max(360, Math.round(entry.contentRect.width));
        const h = Math.max(340, Math.min(460, Math.round(w * 0.58)));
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

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const { width: W, height: H } = size;

    ctx.fillStyle = '#F8FAFC';
    ctx.fillRect(0, 0, W, H);
    if (displayOptions.showGrid) drawGrid(ctx, W, H, 36);

    const pad = 14;
    const gap = 12;
    const leftW = Math.round((W - 2 * pad - gap) * 0.5);
    const rightW = W - 2 * pad - gap - leftW;
    const cardH = H - 2 * pad;
    const leftX = pad;
    const rightX = pad + leftW + gap;
    const cardY = pad;

    drawCard(ctx, leftX, cardY, leftW, cardH);
    drawCard(ctx, rightX, cardY, rightW, cardH);

    // =========================================================================
    // MODE 1: Mathieu & Parametric Resonance
    // =========================================================================
    if (mode === 'ocm-mathieu-parametric') {
      const res = simulateMathieuFloquet({
        delta: props.delta,
        epsilon: props.epsilon,
        dampingZeta: props.mathieuZeta,
        x0: 0.3,
        v0: 0.0,
        periods: 8,
      });
      const tongues = computeInceStruttBoundaries(props.mathieuZeta);

      // Left Card: Parametric waveform x(tau) & live pivot oscillation indicator
      ctx.fillStyle = '#0F172A';
      ctx.font = 'bold 12px Inter, system-ui, sans-serif';
      ctx.fillText('Parametric Waveform x(τ) & Pumped Pivot', leftX + 12, cardY + 22, leftW - 24);

      // Pivot schematic at top-left of left card
      const pivX = leftX + leftW * 0.5;
      const pivBaseY = cardY + 54;
      const pivotShift = 8 * Math.cos(2 * (timeS * 2.2));
      const idx = Math.floor((timeS * 18) % res.samples.length);
      const curSample = res.samples[idx] ?? res.samples[0];
      const bobAngle = Math.max(-0.65, Math.min(0.65, curSample.x * 0.14));
      const Lpx = 54;
      const bobX = pivX + Lpx * Math.sin(bobAngle);
      const bobY = pivBaseY + pivotShift + Lpx * Math.cos(bobAngle);

      ctx.strokeStyle = '#94A3B8';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(pivX - 28, pivBaseY + pivotShift);
      ctx.lineTo(pivX + 28, pivBaseY + pivotShift);
      ctx.stroke();

      ctx.strokeStyle = res.isUnstable ? '#DC2626' : '#2563EB';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(pivX, pivBaseY + pivotShift);
      ctx.lineTo(bobX, bobY);
      ctx.stroke();

      ctx.fillStyle = res.isUnstable ? '#FEE2E2' : '#DBEAFE';
      ctx.beginPath();
      ctx.arc(bobX, bobY, 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Waveform plot below pendulum
      const plotX = leftX + 26;
      const plotW = leftW - 42;
      const plotY = cardY + 148;
      const plotH = cardH - 196;
      const midY = plotY + plotH * 0.5;

      ctx.strokeStyle = '#CBD5E1';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(plotX, midY);
      ctx.lineTo(plotX + plotW, midY);
      ctx.stroke();

      const maxXScale = Math.max(1.2, Math.min(18, res.peakAmplitude));
      ctx.strokeStyle = res.isUnstable ? '#DC2626' : '#2563EB';
      ctx.lineWidth = 2;
      ctx.beginPath();
      res.samples.forEach((s, i) => {
        const px = plotX + (i / Math.max(1, res.samples.length - 1)) * plotW;
        const py = midY - Math.max(-1, Math.min(1, s.x / maxXScale)) * (plotH * 0.45);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.stroke();

      // Playhead dot
      const headX = plotX + (idx / Math.max(1, res.samples.length - 1)) * plotW;
      const headY = midY - Math.max(-1, Math.min(1, curSample.x / maxXScale)) * (plotH * 0.45);
      ctx.fillStyle = '#0F172A';
      ctx.beginPath();
      ctx.arc(headX, headY, 4.2, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = res.isUnstable ? '#B91C1C' : '#047857';
      ctx.font = 'bold 11px Inter, system-ui, sans-serif';
      ctx.fillText(
        res.isUnstable
          ? `Parametric Growth (n=${res.tongueIndex} tongue): |μ₁|=${res.floquetMu1.toFixed(2)}`
          : `Bounded / Damped Orbit: |μ₁|=${res.floquetMu1.toFixed(3)}`,
        leftX + 12,
        cardY + cardH - 14,
        leftW - 24,
      );

      // Right Card: Ince-Strutt (delta, epsilon) Stability Diagram
      ctx.fillStyle = '#0F172A';
      ctx.font = 'bold 12px Inter, system-ui, sans-serif';
      ctx.fillText('Ince–Strutt Stability Tongues (δ vs. ε)', rightX + 12, cardY + 22, rightW - 24);

      const gx = rightX + 36;
      const gw = rightW - 56;
      const gy = cardY + 46;
      const gh = cardH - 96;
      const maxDelta = 10.5;
      const maxEps = 3.2;
      const mapD = (d: number) => gx + (Math.max(0, Math.min(maxDelta, d)) / maxDelta) * gw;
      const mapE = (e: number) => gy + gh - (Math.max(0, Math.min(maxEps, e)) / maxEps) * gh;

      // Fill tongues n=1, n=2, n=3
      const fillTongue = (getL: (p: typeof tongues[number]) => number, getR: (p: typeof tongues[number]) => number) => {
        ctx.save();
        ctx.fillStyle = 'rgba(220, 38, 38, 0.16)';
        ctx.strokeStyle = '#DC2626';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        tongues.forEach((pt, i) => {
          const px = mapD(getL(pt));
          const py = mapE(pt.epsilon);
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        });
        for (let i = tongues.length - 1; i >= 0; i--) {
          ctx.lineTo(mapD(getR(tongues[i])), mapE(tongues[i].epsilon));
        }
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      };
      fillTongue((p) => p.deltaLeft1, (p) => p.deltaRight1);
      fillTongue((p) => p.deltaLeft2, (p) => p.deltaRight2);
      fillTongue((p) => p.deltaLeft3, (p) => p.deltaRight3);

      // Axes
      ctx.strokeStyle = '#475569';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(gx, gy);
      ctx.lineTo(gx, gy + gh);
      ctx.lineTo(gx + gw, gy + gh);
      ctx.stroke();

      // Axis ticks delta=1, 4, 9
      ctx.fillStyle = '#475569';
      ctx.font = '10px Inter, system-ui, sans-serif';
      [1, 4, 9].forEach((dTick, ti) => {
        const tx = mapD(dTick);
        ctx.fillText(`δ=${dTick}`, tx - 11, gy + gh + 14);
        ctx.fillStyle = '#991B1B';
        ctx.fillText(`n=${ti + 1}`, tx - 8, gy + 16);
        ctx.fillStyle = '#475569';
      });
      ctx.fillText('ε', gx - 16, gy + 10);

      // Current operating point crosshair
      const opX = mapD(props.delta);
      const opY = mapE(props.epsilon);
      ctx.strokeStyle = '#2563EB';
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(opX, gy);
      ctx.lineTo(opX, gy + gh);
      ctx.moveTo(gx, opY);
      ctx.lineTo(gx + gw, opY);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.fillStyle = res.isUnstable ? '#DC2626' : '#059669';
      ctx.beginPath();
      ctx.arc(opX, opY, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 1.8;
      ctx.stroke();

      ctx.fillStyle = '#334155';
      ctx.font = '11px Inter, system-ui, sans-serif';
      ctx.fillText(
        `δ=${props.delta.toFixed(2)}, ε=${props.epsilon.toFixed(2)} | Tr(Φ)=${res.trace.toFixed(2)} | σ=${res.growthExponent.toFixed(3)}`,
        rightX + 12,
        cardY + cardH - 14,
        rightW - 24,
      );
      return;
    }

    // =========================================================================
    // MODE 2: Duffing & Van der Pol Nonlinear Oscillators
    // =========================================================================
    if (mode === 'ocm-duffing-vdp') {
      const nl = simulateNonlinearOscillator({
        kind: props.nlKind,
        alpha: 1.0,
        beta: props.nlBeta,
        mu: props.vdpMu,
        dampingZeta: props.nlZeta,
        driveAmp: props.driveAmp,
        driveFreq: props.driveFreq,
        x0: props.nlX0,
        v0: 0,
        totalTime: 26,
      });

      // Left Card: Phase Portrait (x, x_dot)
      ctx.fillStyle = '#0F172A';
      ctx.font = 'bold 12px Inter, system-ui, sans-serif';
      ctx.fillText(
        props.nlKind === 'duffing' ? 'Duffing Phase Portrait (x, ẋ)' : 'Van der Pol Limit-Cycle Portrait (x, ẋ)',
        leftX + 12,
        cardY + 22,
        leftW - 24,
      );

      const cx = leftX + leftW * 0.5;
      const cy = cardY + cardH * 0.52;
      const maxX = Math.max(2.6, ...nl.samples.map((s) => Math.abs(s.x) * 1.15));
      const maxV = Math.max(2.6, ...nl.samples.map((s) => Math.abs(s.v) * 1.15));
      const scX = (leftW * 0.4) / maxX;
      const scY = (cardH * 0.34) / maxV;

      ctx.strokeStyle = '#CBD5E1';
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(leftX + 20, cy);
      ctx.lineTo(leftX + leftW - 20, cy);
      ctx.moveTo(cx, cardY + 40);
      ctx.lineTo(cx, cardY + cardH - 36);
      ctx.stroke();

      // VdP reference r=2 dashed loop
      if (props.nlKind === 'vdp' && props.driveAmp < 0.1) {
        ctx.save();
        ctx.setLineDash([4, 4]);
        ctx.strokeStyle = '#94A3B8';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.ellipse(cx, cy, 2.0 * scX, 2.0 * scY, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      // Draw trajectory up to animated index
      const headIdx = Math.floor((timeS * 14) % nl.samples.length);
      ctx.strokeStyle = '#2563EB';
      ctx.lineWidth = 1.9;
      ctx.beginPath();
      nl.samples.forEach((s, i) => {
        const px = cx + s.x * scX;
        const py = cy - s.v * scY;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.stroke();

      const head = nl.samples[headIdx] ?? nl.samples[0];
      ctx.fillStyle = '#DC2626';
      ctx.beginPath();
      ctx.arc(cx + head.x * scX, cy - head.v * scY, 5.2, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#334155';
      ctx.font = '11px Inter, system-ui, sans-serif';
      ctx.fillText(nl.regimeLabel, leftX + 12, cardY + cardH - 14, leftW - 24);

      // Right Card: Duffing Resonance Backbone OR VdP Waveform x(t)
      ctx.fillStyle = '#0F172A';
      ctx.font = 'bold 12px Inter, system-ui, sans-serif';

      if (props.nlKind === 'duffing') {
        ctx.fillText('Duffing Amplitude Response A(Ω) & Overhang', rightX + 12, cardY + 22, rightW - 24);
        const gx = rightX + 36;
        const gw = rightW - 56;
        const gy = cardY + 46;
        const gh = cardH - 94;

        ctx.strokeStyle = '#475569';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(gx, gy);
        ctx.lineTo(gx, gy + gh);
        ctx.lineTo(gx + gw, gy + gh);
        ctx.stroke();

        const omMin = nl.backboneCurve[0].omega;
        const omMax = nl.backboneCurve[nl.backboneCurve.length - 1].omega;
        const ampMax = Math.max(2.5, ...nl.backboneCurve.map((p) => p.ampUpper * 1.15));
        const mapOm = (om: number) => gx + ((om - omMin) / Math.max(0.1, omMax - omMin)) * gw;
        const mapAmp = (a: number) => gy + gh - (Math.min(ampMax, a) / ampMax) * gh;

        // Upper stable branch
        ctx.strokeStyle = '#2563EB';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        nl.backboneCurve.forEach((pt, i) => {
          const px = mapOm(pt.omega);
          const py = mapAmp(pt.ampUpper);
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        });
        ctx.stroke();

        // Lower branch & unstable middle dashed dots
        nl.backboneCurve.forEach((pt) => {
          if (pt.ampUnstable !== null) {
            ctx.fillStyle = '#DC2626';
            ctx.beginPath();
            ctx.arc(mapOm(pt.omega), mapAmp(pt.ampUnstable), 2.5, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#059669';
            ctx.beginPath();
            ctx.arc(mapOm(pt.omega), mapAmp(pt.ampLower), 2.5, 0, Math.PI * 2);
            ctx.fill();
          }
        });

        // Current drive frequency indicator
        const curOmX = mapOm(props.driveFreq);
        ctx.save();
        ctx.setLineDash([4, 3]);
        ctx.strokeStyle = '#D97706';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(curOmX, gy);
        ctx.lineTo(curOmX, gy + gh);
        ctx.stroke();
        ctx.restore();

        ctx.fillStyle = '#D97706';
        ctx.beginPath();
        ctx.arc(curOmX, mapAmp(nl.steadyPeakAmp), 5.5, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#334155';
        ctx.font = '11px Inter, system-ui, sans-serif';
        ctx.fillText(
          `Ω=${props.driveFreq.toFixed(2)} | Peak A≈${nl.steadyPeakAmp.toFixed(2)} | Red=Unstable branch`,
          rightX + 12,
          cardY + cardH - 14,
          rightW - 24,
        );
      } else {
        ctx.fillText('Self-Sustained Waveform x(t) → Limit Cycle', rightX + 12, cardY + 22, rightW - 24);
        const gx = rightX + 32;
        const gw = rightW - 48;
        const gy = cardY + 48;
        const gh = cardH - 96;
        const mid = gy + gh * 0.5;

        ctx.strokeStyle = '#CBD5E1';
        ctx.lineWidth = 1.3;
        ctx.beginPath();
        ctx.moveTo(gx, mid);
        ctx.lineTo(gx + gw, mid);
        ctx.stroke();

        ctx.strokeStyle = '#059669';
        ctx.lineWidth = 2.1;
        ctx.beginPath();
        nl.samples.forEach((s, i) => {
          const px = gx + (i / Math.max(1, nl.samples.length - 1)) * gw;
          const py = mid - (s.x / maxX) * (gh * 0.46);
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        });
        ctx.stroke();

        ctx.fillStyle = '#DC2626';
        ctx.beginPath();
        ctx.arc(
          gx + (headIdx / Math.max(1, nl.samples.length - 1)) * gw,
          mid - (head.x / maxX) * (gh * 0.46),
          4.5,
          0,
          Math.PI * 2,
        );
        ctx.fill();

        ctx.fillStyle = '#334155';
        ctx.font = '11px Inter, system-ui, sans-serif';
        ctx.fillText(
          `μ=${props.vdpMu.toFixed(2)} | Steady Peak A*=${nl.steadyPeakAmp.toFixed(2)} (Theory ≈ 2.00)`,
          rightX + 12,
          cardY + cardH - 14,
          rightW - 24,
        );
      }
      return;
    }

    // =========================================================================
    // MODE 3: Coupled Nonlinear Oscillators & Synchronization
    // =========================================================================
    if (mode === 'ocm-coupled-sync') {
      const sim = simulateCoupledSynchronization({
        mode: props.coupledMode,
        omega1: props.omega1,
        omega2: props.omega2,
        couplingK: props.couplingK,
        nonlinearityBeta: props.coupledBeta,
        damping: 0.0,
        x1_0: props.coupledMode === 'coupled-duffing' ? 1.15 : 0.2,
        x2_0: props.coupledMode === 'coupled-duffing' ? 0.0 : -0.9,
        totalTime: 24,
      });

      const idx = Math.floor((timeS * 14) % sim.samples.length);
      const cur = sim.samples[idx] ?? sim.samples[0];

      // Left Card: Physical Coupled Masses OR Phase Rotor Unit Circle
      ctx.fillStyle = '#0F172A';
      ctx.font = 'bold 12px Inter, system-ui, sans-serif';

      if (props.coupledMode === 'coupled-duffing') {
        ctx.fillText('Coupled Duffing Oscillators (m₁ — κ — m₂)', leftX + 12, cardY + 22, leftW - 24);
        const trackY = cardY + cardH * 0.48;
        const eq1 = leftX + leftW * 0.34;
        const eq2 = leftX + leftW * 0.66;
        const ampPx = 28;
        const x1Px = eq1 + cur.q1 * ampPx;
        const x2Px = eq2 + cur.q2 * ampPx;

        // Walls
        ctx.strokeStyle = '#64748B';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(leftX + 20, trackY - 30);
        ctx.lineTo(leftX + 20, trackY + 30);
        ctx.moveTo(leftX + leftW - 20, trackY - 30);
        ctx.lineTo(leftX + leftW - 20, trackY + 30);
        ctx.stroke();

        // Coupling spring
        ctx.strokeStyle = '#475569';
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        const coils = 7;
        for (let k = 0; k <= coils; k++) {
          const sx = x1Px + 18 + (k / coils) * Math.max(12, x2Px - x1Px - 36);
          const sy = trackY + (k === 0 || k === coils ? 0 : k % 2 === 0 ? -8 : 8);
          if (k === 0) ctx.moveTo(sx, sy);
          else ctx.lineTo(sx, sy);
        }
        ctx.stroke();

        // Masses
        const drawMass = (mx: number, fill: string, stroke: string, label: string) => {
          ctx.fillStyle = fill;
          ctx.strokeStyle = stroke;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.roundRect(mx - 18, trackY - 18, 36, 36, 6);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = '#0F172A';
          ctx.font = 'bold 11px Inter, system-ui, sans-serif';
          ctx.fillText(label, mx - 8, trackY + 4);
        };
        drawMass(x1Px, '#DBEAFE', '#2563EB', 'm₁');
        drawMass(x2Px, '#DCFCE7', '#059669', 'm₂');

        ctx.fillStyle = '#334155';
        ctx.font = '11px Inter, system-ui, sans-serif';
        ctx.fillText(
          `Peak Energy Transfer: ${sim.energyTransferPct.toFixed(1)}% (β=${props.coupledBeta.toFixed(2)})`,
          leftX + 12,
          cardY + cardH - 14,
          leftW - 24,
        );
      } else {
        ctx.fillText('Phase Oscillator Circle & Kuramoto Order r(t)', leftX + 12, cardY + 22, leftW - 24);
        const cx = leftX + leftW * 0.5;
        const cy = cardY + cardH * 0.52;
        const R = Math.min(leftW, cardH) * 0.3;

        ctx.strokeStyle = '#CBD5E1';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(cx, cy, R, 0, Math.PI * 2);
        ctx.stroke();

        // Plot two phase rotors derived from cur.q1 = sin(th1) & phaseDiff
        const th1 = Math.atan2(cur.q1, Math.cos(props.omega1 * cur.t + 0.2));
        const th2 = th1 - cur.phaseDiff;

        const drawRotor = (ang: number, col: string, lbl: string) => {
          const rx = cx + R * Math.cos(ang);
          const ry = cy - R * Math.sin(ang);
          drawArrow2D(ctx, cx, cy, rx, ry, col, 2.2);
          ctx.fillStyle = col;
          ctx.beginPath();
          ctx.arc(rx, ry, 7, 0, Math.PI * 2);
          ctx.fill();
          ctx.font = 'bold 11px Inter, system-ui, sans-serif';
          ctx.fillText(lbl, rx + (Math.cos(ang) >= 0 ? 10 : -22), ry + 4);
        };
        drawRotor(th1, '#2563EB', 'θ₁');
        drawRotor(th2, '#059669', 'θ₂');

        ctx.fillStyle = sim.isSynchronized ? '#047857' : '#DC2626';
        ctx.font = 'bold 11px Inter, system-ui, sans-serif';
        ctx.fillText(
          sim.isSynchronized
            ? `Phase Locked (K ≥ |Δω| = ${sim.criticalCoupling.toFixed(2)}) | r=${cur.orderParam.toFixed(2)}`
            : `Phase Drift (K < |Δω| = ${sim.criticalCoupling.toFixed(2)}) | r=${cur.orderParam.toFixed(2)}`,
          leftX + 12,
          cardY + cardH - 14,
          leftW - 24,
        );
      }

      // Right Card: Energy E1(t)/E2(t) OR Adler Phase Difference psi(t)
      ctx.fillStyle = '#0F172A';
      ctx.font = 'bold 12px Inter, system-ui, sans-serif';
      const gx = rightX + 34;
      const gw = rightW - 50;
      const gy = cardY + 46;
      const gh = cardH - 94;

      if (props.coupledMode === 'coupled-duffing') {
        ctx.fillText('Oscillator Energies E₁(t) (Blue) & E₂(t) (Green)', rightX + 12, cardY + 22, rightW - 24);
        const eMax = Math.max(0.5, ...sim.samples.map((s) => Math.max(s.energy1, s.energy2) * 1.12));

        ctx.strokeStyle = '#CBD5E1';
        ctx.beginPath();
        ctx.moveTo(gx, gy);
        ctx.lineTo(gx, gy + gh);
        ctx.lineTo(gx + gw, gy + gh);
        ctx.stroke();

        const plotE = (pick: (s: typeof sim.samples[number]) => number, col: string) => {
          ctx.strokeStyle = col;
          ctx.lineWidth = 2;
          ctx.beginPath();
          sim.samples.forEach((s, i) => {
            const px = gx + (i / Math.max(1, sim.samples.length - 1)) * gw;
            const py = gy + gh - (pick(s) / eMax) * gh;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          });
          ctx.stroke();
        };
        plotE((s) => s.energy1, '#2563EB');
        plotE((s) => s.energy2, '#059669');

        const pxH = gx + (idx / Math.max(1, sim.samples.length - 1)) * gw;
        ctx.fillStyle = '#DC2626';
        ctx.beginPath();
        ctx.arc(pxH, gy + gh - (cur.energy1 / eMax) * gh, 4.2, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#334155';
        ctx.font = '11px Inter, system-ui, sans-serif';
        ctx.fillText(
          sim.energyTransferPct < 60
            ? 'Nonlinear Detuning: Partial Self-Trapping Breather'
            : 'Resonant Beating: Strong Inter-Oscillator Energy Flow',
          rightX + 12,
          cardY + cardH - 14,
          rightW - 24,
        );
      } else {
        ctx.fillText('Adler Phase Difference ψ(t) = θ₁ − θ₂ (rad)', rightX + 12, cardY + 22, rightW - 24);
        const mid = gy + gh * 0.5;
        ctx.strokeStyle = '#CBD5E1';
        ctx.beginPath();
        ctx.moveTo(gx, mid);
        ctx.lineTo(gx + gw, mid);
        ctx.stroke();

        ctx.strokeStyle = '#2563EB';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        sim.samples.forEach((s, i) => {
          const px = gx + (i / Math.max(1, sim.samples.length - 1)) * gw;
          const py = mid - (s.phaseDiff / Math.PI) * (gh * 0.45);
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        });
        ctx.stroke();

        ctx.fillStyle = '#DC2626';
        ctx.beginPath();
        ctx.arc(
          gx + (idx / Math.max(1, sim.samples.length - 1)) * gw,
          mid - (cur.phaseDiff / Math.PI) * (gh * 0.45),
          4.5,
          0,
          Math.PI * 2,
        );
        ctx.fill();

        ctx.fillStyle = '#334155';
        ctx.font = '11px Inter, system-ui, sans-serif';
        ctx.fillText(
          `Δω=${(props.omega1 - props.omega2).toFixed(2)} | K=${props.couplingK.toFixed(2)} | Final r=${sim.finalOrderParam.toFixed(2)}`,
          rightX + 12,
          cardY + cardH - 14,
          rightW - 24,
        );
      }
      return;
    }

    // =========================================================================
    // MODE 4: Periodic Solution Stability (Floquet Unit Circle & Poincare)
    // =========================================================================
    const stab = analyzePeriodicStability({
      driveRatio: props.stabDriveRatio,
      nonlinearityBeta: props.stabBeta,
      dampingZeta: props.stabZeta,
      driveAmp: props.stabDriveAmp,
      perturbationEps: 0.25,
    });

    // Left Card: Complex Unit Circle |mu| = 1
    ctx.fillStyle = '#0F172A';
    ctx.font = 'bold 12px Inter, system-ui, sans-serif';
    ctx.fillText('Floquet Multiplier Unit Disk (|μ| ≤ 1)', leftX + 12, cardY + 22, leftW - 24);

    const cx = leftX + leftW * 0.5;
    const cy = cardY + cardH * 0.52;
    const unitR = Math.min(leftW, cardH) * 0.3;

    ctx.fillStyle = 'rgba(239, 246, 255, 0.7)';
    ctx.strokeStyle = '#2563EB';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(cx, cy, unitR, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.strokeStyle = '#CBD5E1';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(leftX + 22, cy);
    ctx.lineTo(leftX + leftW - 22, cy);
    ctx.moveTo(cx, cardY + 42);
    ctx.lineTo(cx, cardY + cardH - 38);
    ctx.stroke();

    // Landmarks +1 (Fold) and -1 (Flip)
    ctx.fillStyle = '#D97706';
    ctx.beginPath();
    ctx.arc(cx + unitR, cy, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.font = '10px Inter, system-ui, sans-serif';
    ctx.fillText('+1 Fold', cx + unitR + 6, cy - 4);

    ctx.fillStyle = '#64748B';
    ctx.beginPath();
    ctx.arc(cx - unitR, cy, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillText('−1 Flip', cx - unitR - 38, cy - 4);

    // Plot mu1 and mu2
    const plotMu = (re: number, im: number, label: string) => {
      const mag = Math.hypot(re, im);
      const col = mag <= 1.005 ? '#059669' : '#DC2626';
      const clampedScale = Math.min(1.38, mag) / Math.max(1e-6, mag);
      const px = cx + re * clampedScale * unitR;
      const py = cy - im * clampedScale * unitR;
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.arc(px, py, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.fillStyle = col;
      ctx.font = 'bold 11px Inter, system-ui, sans-serif';
      ctx.fillText(label, px + 8, py - 4);
    };
    plotMu(stab.mu1Re, stab.mu1Im, 'μ₁');
    plotMu(stab.mu2Re, stab.mu2Im, 'μ₂');

    ctx.fillStyle = stab.isStable ? '#047857' : '#B91C1C';
    ctx.font = 'bold 11px Inter, system-ui, sans-serif';
    ctx.fillText(`${stab.bifurcationType} (|μ_max| = ${stab.maxMultiplierMag.toFixed(3)})`, leftX + 12, cardY + cardH - 14, leftW - 24);

    // Right Card: Poincare Perturbation Norm Decay ||delta x_k||
    ctx.fillStyle = '#0F172A';
    ctx.font = 'bold 12px Inter, system-ui, sans-serif';
    ctx.fillText('Poincaré Section Deviation ||δx_k|| vs. Cycle k', rightX + 12, cardY + 22, rightW - 24);

    const gx = rightX + 36;
    const gw = rightW - 56;
    const gy = cardY + 46;
    const gh = cardH - 94;
    const maxNorm = Math.max(0.35, ...stab.poincarePoints.map((p) => p.perturbationNorm * 1.15));

    ctx.strokeStyle = '#475569';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(gx, gy);
    ctx.lineTo(gx, gy + gh);
    ctx.lineTo(gx + gw, gy + gh);
    ctx.stroke();

    ctx.strokeStyle = stab.isStable ? '#059669' : '#DC2626';
    ctx.lineWidth = 2.1;
    ctx.beginPath();
    stab.poincarePoints.forEach((p, i) => {
      const px = gx + (i / Math.max(1, stab.poincarePoints.length - 1)) * gw;
      const py = gy + gh - (Math.min(maxNorm, p.perturbationNorm) / maxNorm) * gh;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    });
    ctx.stroke();

    const activeCycle = Math.floor(timeS * 2.5) % stab.poincarePoints.length;
    stab.poincarePoints.forEach((p, i) => {
      const px = gx + (i / Math.max(1, stab.poincarePoints.length - 1)) * gw;
      const py = gy + gh - (Math.min(maxNorm, p.perturbationNorm) / maxNorm) * gh;
      ctx.fillStyle = i === activeCycle ? '#0F172A' : stab.isStable ? '#059669' : '#DC2626';
      ctx.beginPath();
      ctx.arc(px, py, i === activeCycle ? 5 : 3, 0, Math.PI * 2);
      ctx.fill();
    });

    ctx.fillStyle = '#334155';
    ctx.font = '11px Inter, system-ui, sans-serif';
    ctx.fillText(
      `Cycle k=${activeCycle} | ||δx_k||=${stab.poincarePoints[activeCycle].perturbationNorm.toFixed(3)} | Re(λ)=${stab.floquetExponent.toFixed(3)}`,
      rightX + 12,
      cardY + cardH - 14,
      rightW - 24,
    );
  }, [displayOptions, mode, props, size, timeS]);

  return (
    <div ref={containerRef} className="w-full rounded-xl overflow-hidden border border-slate-200 bg-slate-50">
      <canvas
        ref={canvasRef}
        data-testid="ocm-simulation-canvas"
        style={{ width: size.width, height: size.height, display: 'block' }}
      />
    </div>
  );
}
