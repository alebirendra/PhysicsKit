import { useEffect, useRef } from 'react';
import type { DisplayOptionsState } from '../../components/simulation/SimulationWorkspace';
import {
  evaluateComplexPhasorSum,
  evaluateCurvilinearMetrics,
  evaluateDeltaSifting,
  evaluateField2D,
  evaluateFourierSeries,
  evaluateHelmholtzTorus,
  solvePoissonBvp2D,
  verifyIntegralTheoremsDisk,
  type CoordinateSystemId,
  type FieldPresetId,
  type FourierWaveform,
} from '../../services/physics/emMathToolsMath';

export type EmMathCanvasMode =
  | 'em-math-vector-calculus'
  | 'em-math-coordinates'
  | 'em-math-delta-fourier-phasor'
  | 'em-math-helmholtz-bvp';

interface EmMathToolsCanvasProps {
  mode: EmMathCanvasMode;
  timeS: number;
  displayOptions: DisplayOptionsState;
  // Lab 1: Vector Calculus
  fieldPreset: FieldPresetId;
  fieldStrength: number;
  loopRadius: number;
  // Lab 2: Coordinates
  coordSystem: CoordinateSystemId;
  coordQ1: number;
  coordQ2: number;
  coordQ3: number;
  // Lab 3: Delta, Fourier & Phasor
  dfpSubmode: 'delta' | 'fourier' | 'phasor';
  deltaEps: number;
  deltaX0: number;
  deltaScaleA: number;
  fourierWave: FourierWaveform;
  fourierN: number;
  phasorAmp1: number;
  phasorAmp2: number;
  phasorPhase2Deg: number;
  phasorOmega: number;
  // Lab 4: Helmholtz & BVP
  bvpSubmode: 'poisson-bvp' | 'helmholtz';
  bvpVTop: number;
  bvpRho: number;
  helmAlpha: number;
  helmBeta: number;
}

function drawArrow(
  ctx: CanvasRenderingContext2D,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  color: string,
  width = 2.0,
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

  const head = 6.5;
  ctx.beginPath();
  ctx.moveTo(x2, y2);
  ctx.lineTo(x2 - head * ux + 3.2 * uy, y2 - head * uy - 3.2 * ux);
  ctx.lineTo(x2 - head * ux - 3.2 * uy, y2 - head * uy + 3.2 * ux);
  ctx.closePath();
  ctx.fill();

  if (label) {
    ctx.font = '700 10.5px ui-sans-serif, system-ui, sans-serif';
    ctx.fillText(label, x2 + 6, y2 - 4);
  }
  ctx.restore();
}

export function EmMathToolsCanvas(props: EmMathToolsCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const w = canvas.clientWidth || 720;
    const h = canvas.clientHeight || 420;
    if (canvas.width !== Math.floor(w * dpr) || canvas.height !== Math.floor(h * dpr)) {
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
    }

    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, w, h);

    // Subtle background & grid
    ctx.fillStyle = '#F8FAFC';
    ctx.fillRect(0, 0, w, h);
    if (props.displayOptions.showGrid) {
      ctx.strokeStyle = '#E2E8F0';
      ctx.lineWidth = 1;
      for (let x = 24; x < w; x += 32) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      for (let y = 24; y < h; y += 32) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }
    }

    if (props.mode === 'em-math-vector-calculus') {
      const plotW = Math.min(w * 0.62, 430);
      const cx = plotW * 0.5 + 16;
      const cy = h * 0.52;
      const scale = Math.min(plotW, h) / 5.4;

      // Potential background tiles
      const nx = 28;
      const ny = 24;
      const cellPx = (5.0 * scale) / nx;
      for (let ix = 0; ix < nx; ix += 1) {
        const x = -2.5 + ((ix + 0.5) * 5.0) / nx;
        for (let iy = 0; iy < ny; iy += 1) {
          const y = 2.5 - ((iy + 0.5) * 5.0) / ny;
          const s = evaluateField2D(props.fieldPreset, x, y, props.fieldStrength);
          const normPhi = Math.max(-1, Math.min(1, s.scalarPhi / (2.5 * Math.max(0.5, props.fieldStrength))));
          ctx.fillStyle =
            normPhi >= 0
              ? `rgba(239, 68, 68, ${0.18 * normPhi})`
              : `rgba(37, 99, 235, ${0.18 * -normPhi})`;
          ctx.fillRect(cx + x * scale - cellPx * 0.5, cy - y * scale - cellPx * 0.5, cellPx + 1, cellPx + 1);
        }
      }

      // Vector field arrows
      for (let gx = -2.1; gx <= 2.11; gx += 0.6) {
        for (let gy = -1.8; gy <= 1.81; gy += 0.6) {
          const s = evaluateField2D(props.fieldPreset, gx, gy, props.fieldStrength);
          const mag = Math.hypot(s.fx, s.fy);
          if (mag < 0.05) continue;
          const capped = Math.min(22, 9 + 5 * mag);
          const ux = s.fx / mag;
          const uy = s.fy / mag;
          const px = cx + gx * scale;
          const py = cy - gy * scale;
          drawArrow(ctx, px, py, px + ux * capped, py - uy * capped, '#2563EB', 1.5);
        }
      }

      // Loop boundary of radius R
      const rPx = props.loopRadius * scale;
      ctx.fillStyle = 'rgba(16, 185, 129, 0.09)';
      ctx.beginPath();
      ctx.arc(cx, cy, rPx, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#059669';
      ctx.lineWidth = 2.4;
      ctx.stroke();

      // Animated normal/tangent probes around perimeter
      const probes = 8;
      for (let i = 0; i < probes; i += 1) {
        const th = (i * 2 * Math.PI) / probes + props.timeS * 0.35;
        const px = cx + rPx * Math.cos(th);
        const py = cy - rPx * Math.sin(th);
        drawArrow(ctx, px, py, px + 18 * Math.cos(th), py - 18 * Math.sin(th), '#DC2626', 1.8);
        drawArrow(ctx, px, py, px - 18 * Math.sin(th), py - 18 * Math.cos(th), '#047857', 1.8);
      }

      // Right bar comparison card for Gauss & Stokes theorem checks
      const check = verifyIntegralTheoremsDisk(props.fieldPreset, props.loopRadius, props.fieldStrength, 120);
      const cardX = plotW + 30;
      const cardW = Math.max(180, w - cardX - 18);
      ctx.fillStyle = '#FFFFFF';
      ctx.strokeStyle = '#CBD5E1';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.roundRect(cardX, 24, cardW, h - 48, 10);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#0F172A';
      ctx.font = '700 12px ui-sans-serif, system-ui, sans-serif';
      ctx.fillText('Integral Theorem Parity', cardX + 14, 48);

      const maxVal = Math.max(
        5,
        Math.abs(check.boundaryFlux),
        Math.abs(check.volumeDivergenceIntegral),
        Math.abs(check.boundaryCirculation),
        Math.abs(check.surfaceCurlIntegral),
      );

      const bars = [
        { label: 'Boundary Flux ∮ F·n̂ ds', val: check.boundaryFlux, col: '#DC2626' },
        { label: 'Disk Integral ∬ (∇·F) dA', val: check.volumeDivergenceIntegral, col: '#F87171' },
        { label: 'Circulation ∮ F·dl', val: check.boundaryCirculation, col: '#059669' },
        { label: 'Curl Flux ∬ (∇×F)_z dA', val: check.surfaceCurlIntegral, col: '#34D399' },
      ];
      bars.forEach((b, idx) => {
        const y0 = 78 + idx * 72;
        ctx.fillStyle = '#334155';
        ctx.font = '600 10.5px ui-sans-serif, system-ui, sans-serif';
        ctx.fillText(b.label, cardX + 14, y0);
        const barMax = cardW - 28;
        ctx.fillStyle = '#F1F5F9';
        ctx.fillRect(cardX + 14, y0 + 8, barMax, 14);
        const frac = Math.min(1, Math.abs(b.val) / maxVal);
        ctx.fillStyle = b.col;
        ctx.fillRect(cardX + 14, y0 + 8, Math.max(2, frac * barMax), 14);
        ctx.fillStyle = '#0F172A';
        ctx.font = '700 10.5px ui-monospace, monospace';
        ctx.fillText(b.val.toFixed(2), cardX + 14, y0 + 36);
      });

      if (props.displayOptions.showAxisLabels) {
        ctx.fillStyle = '#0F172A';
        ctx.font = '700 12px ui-sans-serif, system-ui, sans-serif';
        ctx.fillText(`Loop Radius R = ${props.loopRadius.toFixed(2)} m (Red = n̂, Green = dl)`, 16, 22);
      }
    } else if (props.mode === 'em-math-coordinates') {
      const m = evaluateCurvilinearMetrics(props.coordSystem, props.coordQ1, props.coordQ2, props.coordQ3);
      const ox = w * 0.44;
      const oy = h * 0.58;
      const scale3d = Math.min(w, h) * 0.12;

      // Simple isometric 3D->2D projector (z up, x down-left, y down-right)
      const proj = (p: { x: number; y: number; z: number }) => ({
        px: ox + (p.y - p.x * 0.72) * scale3d,
        py: oy + (-p.z + p.x * 0.42 + p.y * 0.28) * scale3d,
      });

      const o2 = proj({ x: 0, y: 0, z: 0 });
      const axX = proj({ x: 3.4, y: 0, z: 0 });
      const axY = proj({ x: 0, y: 3.4, z: 0 });
      const axZ = proj({ x: 0, y: 0, z: 3.2 });
      drawArrow(ctx, o2.px, o2.py, axX.px, axX.py, '#94A3B8', 1.6, 'x');
      drawArrow(ctx, o2.px, o2.py, axY.px, axY.py, '#94A3B8', 1.6, 'y');
      drawArrow(ctx, o2.px, o2.py, axZ.px, axZ.py, '#94A3B8', 1.6, 'z');

      // Reference shell/cylinder visual cues
      if (props.coordSystem === 'cylindrical') {
        const r = Math.max(0.2, props.coordQ1);
        ctx.strokeStyle = 'rgba(37, 99, 235, 0.35)';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        for (let i = 0; i <= 48; i += 1) {
          const ang = (i * 2 * Math.PI) / 48;
          const pt = proj({ x: r * Math.cos(ang), y: r * Math.sin(ang), z: props.coordQ3 });
          if (i === 0) ctx.moveTo(pt.px, pt.py);
          else ctx.lineTo(pt.px, pt.py);
        }
        ctx.stroke();
      } else if (props.coordSystem === 'spherical') {
        const r = Math.max(0.2, props.coordQ1);
        ctx.strokeStyle = 'rgba(37, 99, 235, 0.32)';
        ctx.lineWidth = 1.6;
        // Latitude ring at theta
        const ringR = r * Math.sin(props.coordQ2);
        const ringZ = r * Math.cos(props.coordQ2);
        ctx.beginPath();
        for (let i = 0; i <= 48; i += 1) {
          const ang = (i * 2 * Math.PI) / 48;
          const pt = proj({ x: ringR * Math.cos(ang), y: ringR * Math.sin(ang), z: ringZ });
          if (i === 0) ctx.moveTo(pt.px, pt.py);
          else ctx.lineTo(pt.px, pt.py);
        }
        ctx.stroke();
      }

      const p2 = proj(m.cartesianPosition);
      drawArrow(ctx, o2.px, o2.py, p2.px, p2.py, '#0F172A', 2.2);
      ctx.fillStyle = '#0F172A';
      ctx.beginPath();
      ctx.arc(p2.px, p2.py, 5.5, 0, Math.PI * 2);
      ctx.fill();

      // Orthonormal local basis triad at point P
      const bLen = 1.25;
      const e1Tip = proj({
        x: m.cartesianPosition.x + bLen * m.basisE1.x,
        y: m.cartesianPosition.y + bLen * m.basisE1.y,
        z: m.cartesianPosition.z + bLen * m.basisE1.z,
      });
      const e2Tip = proj({
        x: m.cartesianPosition.x + bLen * m.basisE2.x,
        y: m.cartesianPosition.y + bLen * m.basisE2.y,
        z: m.cartesianPosition.z + bLen * m.basisE2.z,
      });
      const e3Tip = proj({
        x: m.cartesianPosition.x + bLen * m.basisE3.x,
        y: m.cartesianPosition.y + bLen * m.basisE3.y,
        z: m.cartesianPosition.z + bLen * m.basisE3.z,
      });

      drawArrow(ctx, p2.px, p2.py, e1Tip.px, e1Tip.py, '#DC2626', 2.6, m.unitLabels[0]);
      drawArrow(ctx, p2.px, p2.py, e2Tip.px, e2Tip.py, '#059669', 2.6, m.unitLabels[1]);
      drawArrow(ctx, p2.px, p2.py, e3Tip.px, e3Tip.py, '#2563EB', 2.6, m.unitLabels[2]);

      // Info badge box on top-right
      ctx.fillStyle = '#FFFFFF';
      ctx.strokeStyle = '#CBD5E1';
      ctx.beginPath();
      ctx.roundRect(w - 224, 18, 206, 128, 8);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#0F172A';
      ctx.font = '700 11.5px ui-sans-serif, system-ui, sans-serif';
      ctx.fillText('Metric Scale Factors', w - 210, 40);
      ctx.font = '600 11px ui-monospace, monospace';
      ctx.fillStyle = '#DC2626';
      ctx.fillText(`h(${m.coordLabels[0]}) = ${m.scaleFactors[0].toFixed(2)}`, w - 210, 62);
      ctx.fillStyle = '#047857';
      ctx.fillText(`h(${m.coordLabels[1]}) = ${m.scaleFactors[1].toFixed(2)}`, w - 210, 82);
      ctx.fillStyle = '#1D4ED8';
      ctx.fillText(`h(${m.coordLabels[2]}) = ${m.scaleFactors[2].toFixed(2)}`, w - 210, 102);
      ctx.fillStyle = '#0F172A';
      ctx.fillText(`dτ factor = ${m.jacobianVolumeFactor.toFixed(2)}`, w - 210, 126);
    } else if (props.mode === 'em-math-delta-fourier-phasor') {
      if (props.dfpSubmode === 'delta') {
        const res = evaluateDeltaSifting(props.deltaEps, props.deltaX0, props.deltaScaleA);
        const xMin = -3.0;
        const xMax = 3.0;
        const baseY = h * 0.8;
        const pxX = (x: number) => 48 + ((x - xMin) / (xMax - xMin)) * (w - 96);

        ctx.strokeStyle = '#64748B';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(48, baseY);
        ctx.lineTo(w - 48, baseY);
        ctx.stroke();

        // Draw test function f(x) = cos(x) + 0.25*x^2
        ctx.strokeStyle = '#059669';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        for (let i = 0; i <= 160; i += 1) {
          const x = xMin + ((xMax - xMin) * i) / 160;
          const fx = Math.cos(x) + 0.25 * x * x;
          const py = baseY - fx * 62;
          if (i === 0) ctx.moveTo(pxX(x), py);
          else ctx.lineTo(pxX(x), py);
        }
        ctx.stroke();

        // Draw Gaussian delta spike
        const maxSpikeScale = Math.min(220, (h * 0.62) / Math.max(0.8, res.peakHeight));
        ctx.fillStyle = 'rgba(220, 38, 38, 0.16)';
        ctx.strokeStyle = '#DC2626';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(pxX(xMin), baseY);
        for (let i = 0; i <= 200; i += 1) {
          const x = xMin + ((xMax - xMin) * i) / 200;
          const dx = x - props.deltaX0;
          const val =
            Math.exp(-(dx * dx) / (2 * props.deltaEps * props.deltaEps)) /
            (Math.sqrt(2 * Math.PI) * props.deltaEps);
          ctx.lineTo(pxX(x), baseY - val * maxSpikeScale);
        }
        ctx.lineTo(pxX(xMax), baseY);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Dot on f(x0)
        const targetPy = baseY - res.exactTarget * 62;
        ctx.fillStyle = '#047857';
        ctx.beginPath();
        ctx.arc(pxX(props.deltaX0), targetPy, 5.5, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#0F172A';
        ctx.font = '700 12px ui-sans-serif, system-ui, sans-serif';
        ctx.fillText(
          `δ_ε(x − ${props.deltaX0.toFixed(1)}) sifting f(x) = cos(x) + 0.25x²   |   Sifted ≈ ${res.siftedIntegral.toFixed(3)} (exact ${res.exactTarget.toFixed(3)})`,
          20,
          24,
        );
      } else if (props.dfpSubmode === 'fourier') {
        const fRes = evaluateFourierSeries(props.fourierWave, props.fourierN, 140);
        const topH = h * 0.6;
        const cy = topH * 0.55;
        const ampPx = topH * 0.34;
        const left = 48;
        const right = w - 48;

        ctx.strokeStyle = '#94A3B8';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(left, cy);
        ctx.lineTo(right, cy);
        ctx.stroke();

        // Exact wave dashed
        ctx.strokeStyle = '#94A3B8';
        ctx.lineWidth = 1.8;
        ctx.setLineDash([5, 4]);
        ctx.beginPath();
        fRes.xs.forEach((x, i) => {
          const px = left + ((x + Math.PI) / (2 * Math.PI)) * (right - left);
          const py = cy - fRes.exactWave[i] * ampPx;
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        });
        ctx.stroke();
        ctx.setLineDash([]);

        // Partial Fourier sum solid
        ctx.strokeStyle = '#2563EB';
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        fRes.xs.forEach((x, i) => {
          const px = left + ((x + Math.PI) / (2 * Math.PI)) * (right - left);
          const py = cy - fRes.partialSum[i] * ampPx;
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        });
        ctx.stroke();

        // Bottom spectrum bars
        const specTop = topH + 18;
        const specBase = h - 28;
        const specH = specBase - specTop;
        ctx.fillStyle = '#0F172A';
        ctx.font = '700 11px ui-sans-serif, system-ui, sans-serif';
        ctx.fillText(`Harmonic Spectrum |b_n| (N = ${props.fourierN}, RMS power ratio ${(100 * fRes.rmsPowerPartial / fRes.rmsPowerExact).toFixed(1)}%)`, left, specTop);

        const maxBarW = Math.min(22, (right - left) / Math.max(8, props.fourierN + 2));
        fRes.coefficientsCn.forEach((c, idx) => {
          const bx = left + idx * ((right - left) / Math.max(8, props.fourierN));
          const mag = Math.min(1.4, Math.abs(c.bn));
          const bh = (mag / 1.35) * (specH - 18);
          ctx.fillStyle = c.bn >= 0 ? '#0284C7' : '#DC2626';
          ctx.fillRect(bx, specBase - bh, Math.max(4, maxBarW * 0.72), bh);
        });
      } else {
        // Rotating Complex Phasors + projected wave
        const ph = evaluateComplexPhasorSum(
          props.phasorAmp1,
          0,
          props.phasorAmp2,
          props.phasorPhase2Deg,
          props.phasorOmega,
          props.timeS,
        );
        const cx = Math.min(w * 0.28, 170);
        const cy = h * 0.52;
        const scale = Math.min(w, h) * 0.085;

        ctx.strokeStyle = '#CBD5E1';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(cx - 120, cy);
        ctx.lineTo(cx + 120, cy);
        ctx.moveTo(cx, cy - 120);
        ctx.lineTo(cx, cy + 120);
        ctx.stroke();

        const ang1 = props.phasorOmega * props.timeS;
        const ang2 = props.phasorOmega * props.timeS + (props.phasorPhase2Deg * Math.PI) / 180;
        const p1 = { x: cx + props.phasorAmp1 * Math.cos(ang1) * scale, y: cy - props.phasorAmp1 * Math.sin(ang1) * scale };
        const p2Tip = {
          x: p1.x + props.phasorAmp2 * Math.cos(ang2) * scale,
          y: p1.y - props.phasorAmp2 * Math.sin(ang2) * scale,
        };
        drawArrow(ctx, cx, cy, p1.x, p1.y, '#2563EB', 2.4, 'Ã₁');
        drawArrow(ctx, p1.x, p1.y, p2Tip.x, p2Tip.y, '#059669', 2.4, 'Ã₂');
        drawArrow(ctx, cx, cy, p2Tip.x, p2Tip.y, '#DC2626', 2.8, 'Ã_tot');

        // Real-time projection line onto waveform on right
        const waveX0 = cx + 150;
        const waveW = w - waveX0 - 24;
        ctx.strokeStyle = '#94A3B8';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(waveX0, cy);
        ctx.lineTo(waveX0 + waveW, cy);
        ctx.stroke();

        // Connector from vertical Re projection? Note standard plot: vertical axis shows Re[E e^{jwt}]
        const yMarker = cy - ph.instantaneousSum * scale;
        ctx.setLineDash([4, 3]);
        ctx.strokeStyle = '#DC2626';
        ctx.beginPath();
        ctx.moveTo(waveX0, yMarker);
        ctx.lineTo(p2Tip.x, p2Tip.y);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.strokeStyle = '#DC2626';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        for (let i = 0; i <= 120; i += 1) {
          const dt = (i / 120) * ((4 * Math.PI) / Math.max(0.5, props.phasorOmega));
          const tSample = props.timeS - dt;
          const val = evaluateComplexPhasorSum(
            props.phasorAmp1,
            0,
            props.phasorAmp2,
            props.phasorPhase2Deg,
            props.phasorOmega,
            tSample,
          ).instantaneousSum;
          const px = waveX0 + (i / 120) * waveW;
          const py = cy - val * scale;
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.stroke();

        ctx.fillStyle = '#0F172A';
        ctx.font = '700 12px ui-sans-serif, system-ui, sans-serif';
        ctx.fillText(`Argand Phasors & Resulting Wave |Ã_tot| = ${ph.sumAmplitude.toFixed(2)}`, 18, 24);
      }
    } else {
      // 'em-math-helmholtz-bvp'
      if (props.bvpSubmode === 'poisson-bvp') {
        const res = solvePoissonBvp2D({ gridSize: 17, vTop: props.bvpVTop, rhoCenter: props.bvpRho, iterations: 180 });
        const boxSize = Math.min(h - 68, w * 0.56);
        const bx0 = 36;
        const by0 = 38;
        const cell = boxSize / res.size;
        let maxAbsV = Math.max(1, Math.abs(props.bvpVTop));
        for (const row of res.potential) {
          for (const val of row) if (Math.abs(val) > maxAbsV) maxAbsV = Math.abs(val);
        }

        for (let i = 0; i < res.size; i += 1) {
          for (let j = 0; j < res.size; j += 1) {
            const vNorm = res.potential[i][j] / maxAbsV;
            ctx.fillStyle =
              vNorm >= 0
                ? `rgba(220, 38, 38, ${0.08 + 0.72 * Math.min(1, vNorm)})`
                : `rgba(37, 99, 235, ${0.08 + 0.72 * Math.min(1, -vNorm)})`;
            ctx.fillRect(bx0 + j * cell, by0 + i * cell, cell + 0.6, cell + 0.6);
          }
        }
        ctx.strokeStyle = '#0F172A';
        ctx.lineWidth = 2.5;
        ctx.strokeRect(bx0, by0, boxSize, boxSize);

        // Hot top plate highlight
        ctx.strokeStyle = '#DC2626';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(bx0, by0);
        ctx.lineTo(bx0 + boxSize, by0);
        ctx.stroke();

        // Electric field E = -grad V arrows on interior grid
        for (let i = 2; i < res.size - 2; i += 3) {
          for (let j = 2; j < res.size - 2; j += 3) {
            const ex = -(res.potential[i][j + 1] - res.potential[i][j - 1]) * 0.5;
            const ey = -(res.potential[i - 1][j] - res.potential[i + 1][j]) * 0.5; // note row 0 is top (y=1)
            const mag = Math.hypot(ex, ey);
            if (mag < 0.05) continue;
            const px = bx0 + (j + 0.5) * cell;
            const py = by0 + (i + 0.5) * cell;
            const len = Math.min(16, 6 + 3 * mag);
            drawArrow(ctx, px, py, px + (ex / mag) * len, py - (ey / mag) * len, '#0F172A', 1.4);
          }
        }

        // Right-side center vertical slice profile V(0.5, y)
        const profX = bx0 + boxSize + 36;
        const profW = Math.max(150, w - profX - 24);
        ctx.fillStyle = '#FFFFFF';
        ctx.strokeStyle = '#CBD5E1';
        ctx.beginPath();
        ctx.roundRect(profX, by0, profW, boxSize, 8);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#0F172A';
        ctx.font = '700 11px ui-sans-serif, system-ui, sans-serif';
        ctx.fillText('Center Slice V(0.5, y)', profX + 12, by0 + 22);

        const midCol = Math.floor(res.size / 2);
        ctx.strokeStyle = '#2563EB';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        for (let i = 0; i < res.size; i += 1) {
          const val = res.potential[i][midCol];
          const px = profX + 20 + ((val + maxAbsV * 0.25) / (maxAbsV * 1.35)) * (profW - 36);
          const py = by0 + 36 + (i / (res.size - 1)) * (boxSize - 52);
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.stroke();

        ctx.fillStyle = '#0F172A';
        ctx.font = '700 12px ui-sans-serif, system-ui, sans-serif';
        ctx.fillText(`2D Boundary-Value Solver (V_top = ${props.bvpVTop.toFixed(1)} V, ρ₀ = ${props.bvpRho.toFixed(0)})`, 18, 22);
      } else {
        // Helmholtz orthogonal split
        const helm = evaluateHelmholtzTorus(props.helmAlpha, props.helmBeta);
        const panelW = (w - 64) / 3;
        const topY = 56;
        const panelH = h - 118;
        const panels = [
          { title: 'Irrotational (−∇U)', a: props.helmAlpha, b: 0, col: '#DC2626' },
          { title: 'Solenoidal (∇×W)', a: 0, b: props.helmBeta, col: '#059669' },
          { title: 'Total Field F', a: props.helmAlpha, b: props.helmBeta, col: '#2563EB' },
        ];
        panels.forEach((p, idx) => {
          const x0 = 18 + idx * (panelW + 14);
          ctx.fillStyle = '#FFFFFF';
          ctx.strokeStyle = '#CBD5E1';
          ctx.beginPath();
          ctx.roundRect(x0, topY, panelW, panelH, 8);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = p.col;
          ctx.font = '700 11px ui-sans-serif, system-ui, sans-serif';
          ctx.fillText(p.title, x0 + 10, topY + 18);

          const gxN = 5;
          const gyN = 5;
          for (let ix = 0; ix < gxN; ix += 1) {
            const x = -2.2 + (4.4 * ix) / (gxN - 1);
            for (let iy = 0; iy < gyN; iy += 1) {
              const y = -2.2 + (4.4 * iy) / (gyN - 1);
              const fx = p.a * Math.sin(x) * Math.cos(y) + p.b * Math.sin(x) * Math.cos(y);
              const fy = p.a * Math.cos(x) * Math.sin(y) - p.b * Math.cos(x) * Math.sin(y);
              const mag = Math.hypot(fx, fy);
              if (mag < 0.05) continue;
              const px = x0 + 22 + (ix / (gxN - 1)) * (panelW - 44);
              const py = topY + 38 + (iy / (gyN - 1)) * (panelH - 54);
              const len = Math.min(16, 4 + 4.5 * mag);
              drawArrow(ctx, px, py, px + (fx / mag) * len, py - (fy / mag) * len, p.col, 1.5);
            }
          }
        });

        // Bottom L2 energy bar
        const barY = h - 42;
        const barW = w - 36;
        ctx.fillStyle = '#E2E8F0';
        ctx.fillRect(18, barY, barW, 14);
        ctx.fillStyle = '#DC2626';
        ctx.fillRect(18, barY, helm.irrotationalFraction * barW, 14);
        ctx.fillStyle = '#059669';
        ctx.fillRect(18 + helm.irrotationalFraction * barW, barY, helm.solenoidalFraction * barW, 14);
        ctx.fillStyle = '#0F172A';
        ctx.font = '700 11px ui-sans-serif, system-ui, sans-serif';
        ctx.fillText(
          `Orthogonal L² Energy Share: ${(helm.irrotationalFraction * 100).toFixed(0)}% Irrotational + ${(helm.solenoidalFraction * 100).toFixed(0)}% Solenoidal`,
          18,
          24,
        );
      }
    }

    ctx.restore();
  }, [props]);

  return (
    <canvas
      ref={canvasRef}
      data-testid="em-math-tools-canvas"
      className="w-full h-[380px] sm:h-[420px] rounded-lg border border-slate-200 bg-slate-50 block"
    />
  );
}
