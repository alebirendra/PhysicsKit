import { useEffect, useRef, useState } from 'react';
import type { DisplayOptionsState } from '../../components/simulation/SimulationWorkspace';
import {
  solveContinuousNoetherShift,
  solveEmGaugeTransform,
  solveHelicalScrewSymmetry,
  solveLaplaceRungeLenz,
  solveTimeTranslationEnergy,
  solveTwoBodySymmetries,
  type TwoBodySymmetryRegime,
} from '../../services/physics/symmetryConservationMath';

export type SymmetryCanvasMode =
  | 'sc-continuous-noether'
  | 'sc-spacetime-conservations'
  | 'sc-gauge-invariance'
  | 'sc-generalized-invariants';

export type NoetherFocusMode = 'galilean-boost' | 'space-translation';
export type SpacetimeFocusMode = 'time-energy' | 'space-rotation';
export type GaugeFocusMode = 'em-gauge' | 'total-derivative';
export type GeneralizedFocusMode = 'lrl-orbit' | 'helical-screw';

export interface SymmetryConservationCanvasProps {
  mode: SymmetryCanvasMode;
  timeS: number;
  isPlaying: boolean;
  displayOptions: DisplayOptionsState;
  // 1. Continuous & Noether
  noetherFocus: NoetherFocusMode;
  noetherMassKg: number;
  noetherSpringK: number;
  noetherX0M: number;
  noetherV0Ms: number;
  // 2. Spacetime Conservations
  spacetimeFocus: SpacetimeFocusMode;
  timeK0Nm: number;
  timeModAlpha: number;
  timeDriveOmega: number;
  twoBodyRegime: TwoBodySymmetryRegime;
  twoBodyKExt: number;
  twoBodyKInt: number;
  // 3. Gauge Invariance
  gaugeFocus: GaugeFocusMode;
  gaugeMixGamma: number;
  gaugeScalarShiftV: number;
  gaugeBzT: number;
  gaugeEyVm: number;
  totalDerivScaleC: number;
  // 4. Generalized Conservation Laws
  genFocus: GeneralizedFocusMode;
  lrlDeltaPert: number;
  lrlEccentricity: number;
  lrlMu: number;
  helixPitchAlpha: number;
  helixU0J: number;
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
  color: string,
) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy);
  if (len < 6) return;
  const ux = dx / len;
  const uy = dy / len;
  const nx = -uy;
  const ny = ux;
  const lead = Math.min(12, len * 0.14);
  const usable = Math.max(4, len - 2 * lead);

  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = 2;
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

function getSampleIndex(tS: number, tMax: number, length: number): number {
  if (length <= 1 || !Number.isFinite(tS) || !Number.isFinite(tMax) || tMax <= 0) {
    return 0;
  }
  const wrapped = ((tS % tMax) + tMax) % tMax;
  return Math.max(0, Math.min(length - 1, Math.floor((wrapped / tMax) * (length - 1))));
}

export function SymmetryConservationCanvas(props: SymmetryConservationCanvasProps) {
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
    const w = canvasBox.width;
    const h = canvasBox.height;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);

    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.fillStyle = '#F8FAFC';
    ctx.fillRect(0, 0, w, h);

    if (props.displayOptions.showGrid) {
      drawGrid(ctx, w, h);
    }

    ctx.font = '600 11px system-ui, -apple-system, sans-serif';
    const pad = 16;

    // =========================================================================
    // 1. CONTINUOUS TRANSFORMATIONS & NOETHER'S THEOREM
    // =========================================================================
    if (props.mode === 'sc-continuous-noether') {
      const tMax = 5.0;
      const res = solveContinuousNoetherShift({
        mode: props.noetherFocus,
        massKg: props.noetherMassKg,
        springK: props.noetherSpringK,
        x0M: props.noetherX0M,
        v0Ms: props.noetherV0Ms,
        tMaxS: tMax,
        steps: 180,
      });

      const idx = getSampleIndex(props.timeS, tMax, res.points.length);
      const cur = res.points[idx];

      // Top physical track
      const trackY = 92;
      const trackLeft = pad + 26;
      const trackRight = w - pad - 26;
      const trackMid = (trackLeft + trackRight) / 2;
      const xScale = (trackRight - trackLeft) / 26;

      ctx.fillStyle = '#FFFFFF';
      ctx.strokeStyle = '#CBD5E1';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.roundRect(pad, 14, w - 2 * pad, 134, 10);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#0F172A';
      ctx.fillText(
        props.noetherFocus === 'galilean-boost'
          ? 'Galilean Boost: x′ = x + εt (F = mx)'
          : 'Space Shift: x′ = x + ε (F = 0)',
        pad + 12,
        34,
      );

      ctx.save();
      ctx.textAlign = 'right';
      ctx.fillStyle = res.isExactSymmetry ? '#047857' : '#B45309';
      ctx.fillText(
        res.isExactSymmetry ? '● EXACT SYMMETRY (Q CONST)' : '▲ BROKEN BY SPRING (δL ≠ 0)',
        w - pad - 12,
        34,
      );
      ctx.restore();

      // Axis line
      ctx.strokeStyle = '#64748B';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(trackLeft, trackY);
      ctx.lineTo(trackRight, trackY);
      ctx.stroke();

      const maxXRange = Math.max(8, ...res.points.map((pt) => Math.abs(pt.x) + 1));
      const pxPerM = (trackRight - trackLeft) / (2 * maxXRange);
      const mapX = (xVal: number) => Math.max(trackLeft + 14, Math.min(trackRight - 14, trackMid + xVal * pxPerM));

      if (props.noetherFocus === 'space-translation' && props.noetherSpringK > 0) {
        ctx.fillStyle = '#475569';
        ctx.fillRect(trackMid - 3, trackY - 18, 6, 36);
        drawSpringSegment(ctx, trackMid, trackY, mapX(cur.x), trackY, 8, 7, '#64748B');
      } else {
        // Ghost reference shifted path
        const shiftPx = props.noetherFocus === 'galilean-boost' ? 1.1 * cur.t * pxPerM : 22;
        const ghostX = Math.max(trackLeft + 14, Math.min(trackRight - 14, mapX(cur.x) + shiftPx));
        ctx.save();
        ctx.strokeStyle = '#D97706';
        ctx.setLineDash([4, 3]);
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.arc(ghostX, trackY - 24, 11, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#B45309';
        ctx.fillText('q′(ε)', ghostX - 12, trackY - 40);
        ctx.restore();
      }

      const bx = mapX(cur.x);
      ctx.fillStyle = '#2563EB';
      ctx.beginPath();
      ctx.arc(bx, trackY, 12, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.fillText('m', bx - 5, trackY + 4);

      if (props.displayOptions.showVectorLabels) {
        drawArrow(ctx, bx, trackY - 18, bx + Math.max(-55, Math.min(55, cur.v * 11)), trackY - 18, '#059669', 2.4);
        ctx.fillStyle = '#047857';
        ctx.fillText(`v=${cur.v.toFixed(2)} m/s`, bx - 22, trackY + 28);
      }

      // Origin tick
      ctx.strokeStyle = '#94A3B8';
      ctx.beginPath();
      ctx.moveTo(trackMid, trackY - 8);
      ctx.lineTo(trackMid, trackY + 8);
      ctx.stroke();
      ctx.fillStyle = '#64748B';
      ctx.fillText('x = 0', trackMid - 14, trackY + 22);

      // Bottom charts: Left = Q(t), Right = delta L/eps vs dF/dt / eps
      const chartTop = 164;
      const chartH = h - chartTop - 16;
      const chartW = (w - 3 * pad) / 2;

      const drawSeriesBox = (
        xBox: number,
        title: string,
        seriesA: number[],
        seriesB: number[] | null,
        labelA: string,
        labelB: string | null,
        colorA: string,
        colorB: string,
      ) => {
        ctx.fillStyle = '#FFFFFF';
        ctx.strokeStyle = '#CBD5E1';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.roundRect(xBox, chartTop, chartW, chartH, 10);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#0F172A';
        ctx.fillText(title, xBox + 12, chartTop + 20);

        const allVals = seriesB ? [...seriesA, ...seriesB] : [...seriesA];
        const minV = Math.min(...allVals);
        const maxV = Math.max(...allVals);
        const span = Math.max(0.5, maxV - minV);
        const midV = 0.5 * (maxV + minV);
        const gx0 = xBox + 14;
        const gw = chartW - 28;
        const gy0 = chartTop + 38;
        const gh = chartH - 58;

        const mapT = (i: number) => gx0 + (i / (res.points.length - 1)) * gw;
        const mapY = (v: number) => gy0 + gh * 0.5 - ((v - midV) / (span * 1.3)) * gh;

        // Zero reference if in range
        if (minV <= 0 && maxV >= 0) {
          const zY = mapY(0);
          ctx.strokeStyle = '#E2E8F0';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(gx0, zY);
          ctx.lineTo(gx0 + gw, zY);
          ctx.stroke();
        }

        const plot = (arr: number[], col: string, dashed = false) => {
          ctx.save();
          ctx.strokeStyle = col;
          ctx.lineWidth = 2.3;
          if (dashed) ctx.setLineDash([5, 3]);
          ctx.beginPath();
          arr.forEach((v, i) => {
            const sx = mapT(i);
            const sy = mapY(v);
            if (i === 0) ctx.moveTo(sx, sy);
            else ctx.lineTo(sx, sy);
          });
          ctx.stroke();
          ctx.restore();
        };

        plot(seriesA, colorA, false);
        if (seriesB) plot(seriesB, colorB, true);

        const cx = mapT(idx);
        ctx.fillStyle = colorA;
        ctx.beginPath();
        ctx.arc(cx, mapY(seriesA[idx]), 4.5, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = colorA;
        ctx.fillText(labelA, xBox + 12, chartTop + chartH - 8);
        if (labelB) {
          ctx.fillStyle = colorB;
          ctx.fillText(labelB, xBox + chartW * 0.52, chartTop + chartH - 8);
        }
      };

      drawSeriesBox(
        pad,
        props.noetherFocus === 'galilean-boost' ? 'Noether Boost Charge Q = pt − mx' : 'Momentum Charge Q = p(t)',
        res.points.map((pt) => pt.noetherCharge),
        null,
        `Q = ${cur.noetherCharge.toFixed(2)}`,
        null,
        res.isExactSymmetry ? '#059669' : '#2563EB',
        '#DC2626',
      );

      drawSeriesBox(
        pad * 2 + chartW,
        'Symmetry Condition: δL/ε vs dF/dt / ε',
        res.points.map((pt) => pt.deltaLOverEps),
        res.points.map((pt) => pt.dFdtOverEps),
        `δL/ε = ${cur.deltaLOverEps.toFixed(2)}`,
        `dF/dt/ε = ${cur.dFdtOverEps.toFixed(2)}`,
        '#2563EB',
        '#D97706',
      );
      void xScale;
    }

    // =========================================================================
    // 2. SPACETIME SYMMETRIES: TIME ENERGY & SPACE/ROTATION TWO-BODY
    // =========================================================================
    else if (props.mode === 'sc-spacetime-conservations') {
      if (props.spacetimeFocus === 'time-energy') {
        const tMax = 6.0;
        const res = solveTimeTranslationEnergy({
          massKg: 1.0,
          k0Nm: props.timeK0Nm,
          modAlpha: props.timeModAlpha,
          driveOmegaRadS: props.timeDriveOmega,
          x0M: 1.15,
          v0Ms: 0.4,
          tMaxS: tMax,
          steps: 240,
        });
        const idx = getSampleIndex(props.timeS, tMax, res.points.length);
        const cur = res.points[idx];

        // Top oscillator stage
        ctx.fillStyle = '#FFFFFF';
        ctx.strokeStyle = '#CBD5E1';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.roundRect(pad, 14, w - 2 * pad, 134, 10);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#0F172A';
        ctx.fillText(
          `Time Symmetry: k(t) = k₀(1 + α sin Ωt)`,
          pad + 12,
          34,
        );
        ctx.save();
        ctx.textAlign = 'right';
        ctx.fillStyle = res.isAutonomous ? '#047857' : '#DC2626';
        ctx.fillText(
          res.isAutonomous ? '● AUTONOMOUS (E CONST)' : '▲ DRIVEN (dE/dt = −∂L/∂t)',
          w - pad - 12,
          34,
        );
        ctx.restore();

        const wallX = pad + 40;
        const midX = w * 0.52;
        const yTrack = 92;
        ctx.fillStyle = '#334155';
        ctx.fillRect(wallX - 6, yTrack - 24, 6, 48);

        const pxPerM = (w * 0.36) / 2.2;
        const massX = midX + cur.x * pxPerM;
        drawSpringSegment(
          ctx,
          wallX,
          yTrack,
          massX - 15,
          yTrack,
          9,
          6 + (cur.kInst / props.timeK0Nm) * 2.5,
          res.isAutonomous ? '#059669' : '#D97706',
        );

        ctx.fillStyle = '#2563EB';
        ctx.beginPath();
        ctx.roundRect(massX - 15, yTrack - 15, 30, 30, 6);
        ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.fillText('m', massX - 5, yTrack + 4);

        ctx.fillStyle = '#475569';
        ctx.fillText(`k(t) = ${cur.kInst.toFixed(2)} N/m`, pad + 14, 134);
        ctx.fillText(`E(t) = ${cur.energyJ.toFixed(2)} J`, w * 0.44, 134);
        ctx.fillText(`−∂L/∂t = ${cur.negPartialLPartialT.toFixed(2)} W`, w - pad - 140, 134);

        // Bottom Energy h(t) chart
        const cTop = 164;
        const cH = h - cTop - 16;
        ctx.fillStyle = '#FFFFFF';
        ctx.strokeStyle = '#CBD5E1';
        ctx.beginPath();
        ctx.roundRect(pad, cTop, w - 2 * pad, cH, 10);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#0F172A';
        ctx.fillText('Total Energy h(t) = T + U  vs.  Kinetic Energy T(t)', pad + 12, cTop + 20);

        const allE = res.points.map((p) => p.energyJ);
        const maxE = Math.max(1, ...allE) * 1.15;
        const gx0 = pad + 20;
        const gw = w - 2 * pad - 40;
        const gy0 = cTop + 34;
        const gh = cH - 54;
        const mapT = (i: number) => gx0 + (i / (res.points.length - 1)) * gw;
        const mapE = (e: number) => gy0 + gh - (e / maxE) * gh;

        // T(t) curve
        ctx.strokeStyle = '#93C5FD';
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        res.points.forEach((pt, i) => {
          const sx = mapT(i);
          const sy = mapE(pt.kineticJ);
          if (i === 0) ctx.moveTo(sx, sy);
          else ctx.lineTo(sx, sy);
        });
        ctx.stroke();

        // E(t) curve
        ctx.strokeStyle = res.isAutonomous ? '#059669' : '#DC2626';
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        res.points.forEach((pt, i) => {
          const sx = mapT(i);
          const sy = mapE(pt.energyJ);
          if (i === 0) ctx.moveTo(sx, sy);
          else ctx.lineTo(sx, sy);
        });
        ctx.stroke();

        ctx.fillStyle = res.isAutonomous ? '#059669' : '#DC2626';
        ctx.beginPath();
        ctx.arc(mapT(idx), mapE(cur.energyJ), 4.5, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = res.isAutonomous ? '#047857' : '#DC2626';
        ctx.fillText(`h(t) = ${cur.energyJ.toFixed(2)} J`, pad + 16, cTop + cH - 8);
        ctx.fillStyle = '#2563EB';
        ctx.fillText(`T(t) = ${cur.kineticJ.toFixed(2)} J`, pad + 150, cTop + cH - 8);
      } else {
        // Two-body space & rotation symmetry
        const tMax = 5.5;
        const res = solveTwoBodySymmetries({
          regime: props.twoBodyRegime,
          m1Kg: 1.2,
          m2Kg: 1.8,
          kIntNm: props.twoBodyKInt,
          r0M: 1.1,
          kExtNm: props.twoBodyKExt,
          tMaxS: tMax,
          steps: 240,
        });
        const idx = getSampleIndex(props.timeS, tMax, res.points.length);
        const cur = res.points[idx];

        const leftW = Math.round((w - 3 * pad) * 0.54);
        const rightX = pad * 2 + leftW;
        const rightW = w - rightX - pad;

        // Left 2D arena
        ctx.fillStyle = '#FFFFFF';
        ctx.strokeStyle = '#CBD5E1';
        ctx.beginPath();
        ctx.roundRect(pad, 14, leftW, h - 28, 10);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#0F172A';
        ctx.fillText(
          props.twoBodyRegime === 'free-space'
            ? 'Free Space (P & L_z conserved)'
            : props.twoBodyRegime === 'isotropic-trap'
            ? 'Isotropic Trap (L_z conserved, P breaks)'
            : 'Anisotropic Trap (Both P & L_z break)',
          pad + 12,
          34,
        );

        const cx = pad + leftW * 0.5;
        const cy = h * 0.53;
        const maxCoord = Math.max(
          2.2,
          ...res.points.map((p) => Math.max(Math.abs(p.x1), Math.abs(p.y1), Math.abs(p.x2), Math.abs(p.y2))),
        );
        const scale = Math.min(leftW, h - 70) / (2.3 * maxCoord);
        const mapX = (xVal: number) => cx + xVal * scale;
        const mapY = (yVal: number) => cy - yVal * scale;

        // Draw trap equipotential ellipses if external trap exists
        if (props.twoBodyRegime !== 'free-space') {
          const kyFactor = props.twoBodyRegime === 'anisotropic-trap' ? 1 / Math.sqrt(2.4) : 1;
          ctx.save();
          ctx.strokeStyle = props.twoBodyRegime === 'isotropic-trap' ? '#A7F3D0' : '#FDE68A';
          ctx.lineWidth = 1.4;
          [0.8, 1.5, 2.2].forEach((r) => {
            ctx.beginPath();
            ctx.ellipse(cx, cy, r * scale, r * kyFactor * scale, 0, 0, Math.PI * 2);
            ctx.stroke();
          });
          ctx.restore();
        }

        // Trails
        ctx.strokeStyle = 'rgba(37, 99, 235, 0.35)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        for (let i = 0; i <= idx; i++) {
          const sx = mapX(res.points[i].x1);
          const sy = mapY(res.points[i].y1);
          if (i === 0) ctx.moveTo(sx, sy);
          else ctx.lineTo(sx, sy);
        }
        ctx.stroke();

        ctx.strokeStyle = 'rgba(5, 150, 105, 0.35)';
        ctx.beginPath();
        for (let i = 0; i <= idx; i++) {
          const sx = mapX(res.points[i].x2);
          const sy = mapY(res.points[i].y2);
          if (i === 0) ctx.moveTo(sx, sy);
          else ctx.lineTo(sx, sy);
        }
        ctx.stroke();

        const x1p = mapX(cur.x1);
        const y1p = mapY(cur.y1);
        const x2p = mapX(cur.x2);
        const y2p = mapY(cur.y2);
        drawSpringSegment(ctx, x1p, y1p, x2p, y2p, 7, 5, '#64748B');

        ctx.fillStyle = '#2563EB';
        ctx.beginPath();
        ctx.arc(x1p, y1p, 8, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#059669';
        ctx.beginPath();
        ctx.arc(x2p, y2p, 9.5, 0, Math.PI * 2);
        ctx.fill();

        // Origin marker
        ctx.fillStyle = '#0F172A';
        ctx.beginPath();
        ctx.arc(cx, cy, 3, 0, Math.PI * 2);
        ctx.fill();

        // Right stacked charts: Px(t) & Lz(t)
        const halfH = (h - 40) / 2;
        const drawStatPanel = (
          yTop: number,
          title: string,
          badge: string,
          conserved: boolean,
          vals: number[],
          col: string,
        ) => {
          ctx.fillStyle = '#FFFFFF';
          ctx.strokeStyle = '#CBD5E1';
          ctx.beginPath();
          ctx.roundRect(rightX, yTop, rightW, halfH, 10);
          ctx.fill();
          ctx.stroke();

          ctx.fillStyle = '#0F172A';
          ctx.fillText(title, rightX + 10, yTop + 18);
          ctx.save();
          ctx.textAlign = 'right';
          ctx.fillStyle = conserved ? '#047857' : '#DC2626';
          ctx.fillText(badge, rightX + rightW - 10, yTop + 18);
          ctx.restore();

          const minV = Math.min(...vals);
          const maxV = Math.max(...vals);
          const mid = 0.5 * (minV + maxV);
          const span = Math.max(0.4, maxV - minV);
          const gx0 = rightX + 12;
          const gw = rightW - 24;
          const gy0 = yTop + 30;
          const gh = halfH - 46;

          ctx.strokeStyle = col;
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          vals.forEach((v, i) => {
            const sx = gx0 + (i / (vals.length - 1)) * gw;
            const sy = gy0 + gh * 0.5 - ((v - mid) / (span * 1.4)) * gh;
            if (i === 0) ctx.moveTo(sx, sy);
            else ctx.lineTo(sx, sy);
          });
          ctx.stroke();

          const cxPt = gx0 + (idx / (vals.length - 1)) * gw;
          const cyPt = gy0 + gh * 0.5 - ((vals[idx] - mid) / (span * 1.4)) * gh;
          ctx.fillStyle = col;
          ctx.beginPath();
          ctx.arc(cxPt, cyPt, 4, 0, Math.PI * 2);
          ctx.fill();
        };

        drawStatPanel(
          14,
          `P_x = ${cur.pxTot.toFixed(2)}`,
          res.pConserved ? '● CONST' : '▲ VARIES',
          res.pConserved,
          res.points.map((p) => p.pxTot),
          '#2563EB',
        );
        drawStatPanel(
          14 + halfH + 12,
          `L_z = ${cur.lzTot.toFixed(2)}`,
          res.lzConserved ? '● CONST' : '▲ VARIES',
          res.lzConserved,
          res.points.map((p) => p.lzTot),
          '#059669',
        );
      }
    }

    // =========================================================================
    // 3. GAUGE TRANSFORMATIONS & INVARIANT DYNAMICS
    // =========================================================================
    else if (props.mode === 'sc-gauge-invariance') {
      if (props.gaugeFocus === 'em-gauge') {
        const tMax = 4.5;
        const res = solveEmGaugeTransform({
          chargeC: 1.0,
          massKg: 1.0,
          eyVm: props.gaugeEyVm,
          bzT: props.gaugeBzT,
          vx0Ms: 1.8,
          vy0Ms: 0.5,
          gaugeMixGamma: props.gaugeMixGamma,
          scalarShiftV: props.gaugeScalarShiftV,
          tMaxS: tMax,
          steps: 200,
        });
        const idx = getSampleIndex(props.timeS, tMax, res.points.length);
        const cur = res.points[idx];

        const leftW = Math.round((w - 3 * pad) * 0.53);
        const rightX = pad * 2 + leftW;
        const rightW = w - rightX - pad;

        ctx.fillStyle = '#FFFFFF';
        ctx.strokeStyle = '#CBD5E1';
        ctx.beginPath();
        ctx.roundRect(pad, 14, leftW, h - 28, 10);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#0F172A';
        ctx.fillText('Gauge-Invariant Physical Orbit r(t)', pad + 12, 34);

        const minX = Math.min(...res.points.map((p) => p.x)) - 0.5;
        const maxX = Math.max(...res.points.map((p) => p.x)) + 0.5;
        const minY = Math.min(...res.points.map((p) => p.y)) - 0.5;
        const maxY = Math.max(...res.points.map((p) => p.y)) + 0.5;
        const span = Math.max(2.5, maxX - minX, maxY - minY);
        const midX = 0.5 * (minX + maxX);
        const midY = 0.5 * (minY + maxY);
        const cx = pad + leftW * 0.5;
        const cy = h * 0.53;
        const sc = Math.min(leftW - 44, h - 92) / span;
        const mapX = (xv: number) => cx + (xv - midX) * sc;
        const mapY = (yv: number) => cy - (yv - midY) * sc;

        // Draw magnetic field symbols + gauge vector field A' arrows
        if (props.displayOptions.showComponents) {
          for (let gx = -1; gx <= 1; gx++) {
            for (let gy = -1; gy <= 1; gy++) {
              const wx = midX + gx * span * 0.28;
              const wy = midY + gy * span * 0.28;
              const ax = -props.gaugeBzT * wy * (1 - 0.5 * props.gaugeMixGamma);
              const ay = 0.5 * props.gaugeMixGamma * props.gaugeBzT * wx;
              const px = mapX(wx);
              const py = mapY(wy);
              drawArrow(ctx, px, py, px + ax * 8, py - ay * 8, 'rgba(217, 119, 6, 0.55)', 1.5);
            }
          }
        }

        // Physical trajectory
        ctx.strokeStyle = '#2563EB';
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        res.points.forEach((pt, i) => {
          const sx = mapX(pt.x);
          const sy = mapY(pt.y);
          if (i === 0) ctx.moveTo(sx, sy);
          else ctx.lineTo(sx, sy);
        });
        ctx.stroke();

        const qx = mapX(cur.x);
        const qy = mapY(cur.y);
        ctx.fillStyle = '#2563EB';
        ctx.beginPath();
        ctx.arc(qx, qy, 7, 0, Math.PI * 2);
        ctx.fill();
        drawArrow(ctx, qx, qy, qx + cur.vx * 16, qy - cur.vy * 16, '#059669', 2.2);

        ctx.fillStyle = '#047857';
        ctx.fillText('● GAUGE-INVARIANT PATH r(t)', pad + 12, h - 22);

        // Right panels: p_x' vs p_x(base), and L' vs L
        const halfH = (h - 40) / 2;
        const drawCompare = (
          yTop: number,
          title: string,
          sBase: number[],
          sGauge: number[],
          labBase: string,
          labGauge: string,
        ) => {
          ctx.fillStyle = '#FFFFFF';
          ctx.strokeStyle = '#CBD5E1';
          ctx.beginPath();
          ctx.roundRect(rightX, yTop, rightW, halfH, 10);
          ctx.fill();
          ctx.stroke();

          ctx.fillStyle = '#0F172A';
          ctx.fillText(title, rightX + 10, yTop + 18);

          const all = [...sBase, ...sGauge];
          const minV = Math.min(...all);
          const maxV = Math.max(...all);
          const mid = 0.5 * (minV + maxV);
          const sp = Math.max(0.5, maxV - minV);
          const gx0 = rightX + 12;
          const gw = rightW - 24;
          const gy0 = yTop + 30;
          const gh = halfH - 52;

          const plotLine = (arr: number[], col: string, dash: boolean) => {
            ctx.save();
            ctx.strokeStyle = col;
            ctx.lineWidth = 2.2;
            if (dash) ctx.setLineDash([4, 3]);
            ctx.beginPath();
            arr.forEach((v, i) => {
              const sx = gx0 + (i / (arr.length - 1)) * gw;
              const sy = gy0 + gh * 0.5 - ((v - mid) / (sp * 1.3)) * gh;
              if (i === 0) ctx.moveTo(sx, sy);
              else ctx.lineTo(sx, sy);
            });
            ctx.stroke();
            ctx.restore();
          };

          plotLine(sBase, '#2563EB', true);
          plotLine(sGauge, '#D97706', false);
          ctx.fillStyle = '#1D4ED8';
          ctx.fillText(labBase, rightX + 10, yTop + halfH - 8);
          ctx.fillStyle = '#B45309';
          ctx.fillText(labGauge, rightX + rightW * 0.5, yTop + halfH - 8);
        };

        drawCompare(
          14,
          'Canonical p_x (Gauge-Dependent)',
          res.points.map((p) => p.pxBase),
          res.points.map((p) => p.pxCanon),
          `p₀=${cur.pxBase.toFixed(2)}`,
          `p′=${cur.pxCanon.toFixed(2)}`,
        );
        drawCompare(
          14 + halfH + 12,
          'Lagrangian L′ = L + q dχ/dt',
          res.points.map((p) => p.lagrangianBase),
          res.points.map((p) => p.lagrangianGauged),
          `L=${cur.lagrangianBase.toFixed(2)}`,
          `L′=${cur.lagrangianGauged.toFixed(2)}`,
        );
      } else {
        // Total time-derivative gauge: L' = L + d/dt(c x^2 / 2) = L + c x v
        const tMax = 5.0;
        const omega = 2.0;
        const amp = 1.2;
        const c = props.totalDerivScaleC;
        const n = 160;
        const pts = Array.from({ length: n + 1 }, (_, i) => {
          const t = (i / n) * tMax;
          const x = amp * Math.cos(omega * t);
          const v = -amp * omega * Math.sin(omega * t);
          const lBase = 0.5 * v * v - 0.5 * omega * omega * x * x;
          const dLambda = c * x * v;
          const lPrime = lBase + dLambda;
          return { t, x, v, lBase, lPrime, pBase: v, pPrime: v + c * x };
        });
        const idx = getSampleIndex(props.timeS, tMax, pts.length);
        const cur = pts[idx];

        ctx.fillStyle = '#FFFFFF';
        ctx.strokeStyle = '#CBD5E1';
        ctx.beginPath();
        ctx.roundRect(pad, 14, w - 2 * pad, 130, 10);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#0F172A';
        ctx.fillText('Gauge Shift: L′ = L + d(½c x²)/dt', pad + 12, 34);
        ctx.save();
        ctx.textAlign = 'right';
        ctx.fillStyle = '#047857';
        ctx.fillText('● EOM UNCHANGED (ẍ = −ω²x)', w - pad - 12, 34);
        ctx.restore();

        const wallX = pad + 40;
        const midX = w * 0.52;
        const yTrack = 92;
        ctx.fillStyle = '#334155';
        ctx.fillRect(wallX - 6, yTrack - 22, 6, 44);
        const mx = midX + cur.x * (w * 0.16);
        drawSpringSegment(ctx, wallX, yTrack, mx - 14, yTrack, 8, 6, '#64748B');
        ctx.fillStyle = '#2563EB';
        ctx.beginPath();
        ctx.roundRect(mx - 14, yTrack - 14, 28, 28, 6);
        ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.fillText('m', mx - 5, yTrack + 4);

        const cTop = 160;
        const cH = h - cTop - 16;
        ctx.fillStyle = '#FFFFFF';
        ctx.strokeStyle = '#CBD5E1';
        ctx.beginPath();
        ctx.roundRect(pad, cTop, w - 2 * pad, cH, 10);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#0F172A';
        ctx.fillText('L(t) vs L′(t) = L + c x ẋ  (identical motion, shifted action)', pad + 12, cTop + 20);

        const all = [...pts.map((p) => p.lBase), ...pts.map((p) => p.lPrime)];
        const minV = Math.min(...all);
        const maxV = Math.max(...all);
        const mid = 0.5 * (minV + maxV);
        const sp = Math.max(0.5, maxV - minV);
        const gx0 = pad + 20;
        const gw = w - 2 * pad - 40;
        const gy0 = cTop + 34;
        const gh = cH - 54;

        const plot = (arr: number[], col: string, dash: boolean) => {
          ctx.save();
          ctx.strokeStyle = col;
          ctx.lineWidth = 2.4;
          if (dash) ctx.setLineDash([5, 3]);
          ctx.beginPath();
          arr.forEach((v, i) => {
            const sx = gx0 + (i / n) * gw;
            const sy = gy0 + gh * 0.5 - ((v - mid) / (sp * 1.25)) * gh;
            if (i === 0) ctx.moveTo(sx, sy);
            else ctx.lineTo(sx, sy);
          });
          ctx.stroke();
          ctx.restore();
        };

        plot(pts.map((p) => p.lBase), '#2563EB', true);
        plot(pts.map((p) => p.lPrime), '#D97706', false);
        ctx.fillStyle = '#1D4ED8';
        ctx.fillText(`L = ${cur.lBase.toFixed(2)} J`, pad + 14, cTop + cH - 8);
        ctx.fillStyle = '#B45309';
        ctx.fillText(`L′ = ${cur.lPrime.toFixed(2)} J`, pad + 140, cTop + cH - 8);
        ctx.fillStyle = '#047857';
        ctx.fillText(`p′ = ${cur.pPrime.toFixed(2)} (vs p=${cur.pBase.toFixed(2)})`, pad + 270, cTop + cH - 8);
      }
    }

    // =========================================================================
    // 4. GENERALIZED CONSERVATION LAWS (LRL VECTOR & HELICAL SCREW)
    // =========================================================================
    else if (props.mode === 'sc-generalized-invariants') {
      if (props.genFocus === 'lrl-orbit') {
        const tMax = 10.0;
        const res = solveLaplaceRungeLenz({
          massKg: 1.0,
          muParam: props.lrlMu,
          deltaPert: props.lrlDeltaPert,
          rPeriM: 0.75,
          eccentricityTarget: props.lrlEccentricity,
          tMaxS: tMax,
          steps: 900,
        });
        const idx = getSampleIndex(props.timeS, tMax, res.points.length);
        const cur = res.points[idx];

        const leftW = Math.round((w - 3 * pad) * 0.56);
        const rightX = pad * 2 + leftW;
        const rightW = w - rightX - pad;

        ctx.fillStyle = '#FFFFFF';
        ctx.strokeStyle = '#CBD5E1';
        ctx.beginPath();
        ctx.roundRect(pad, 14, leftW, h - 28, 10);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#0F172A';
        ctx.fillText('Kepler Orbit & LRL Vector A', pad + 12, 34);

        const maxR = Math.max(1.8, ...res.points.map((p) => Math.max(Math.abs(p.x), Math.abs(p.y))));
        const cx = pad + leftW * 0.52;
        const cy = h * 0.54;
        const sc = Math.min(leftW - 36, h - 90) / (2.25 * maxR);
        const mapX = (xv: number) => cx + xv * sc;
        const mapY = (yv: number) => cy - yv * sc;

        // Orbit trail
        ctx.strokeStyle = 'rgba(37, 99, 235, 0.7)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        for (let i = 0; i <= idx; i++) {
          const sx = mapX(res.points[i].x);
          const sy = mapY(res.points[i].y);
          if (i === 0) ctx.moveTo(sx, sy);
          else ctx.lineTo(sx, sy);
        }
        ctx.stroke();

        // Central star M
        ctx.fillStyle = '#D97706';
        ctx.beginPath();
        ctx.arc(cx, cy, 8, 0, Math.PI * 2);
        ctx.fill();

        // Orbiting body m
        const bx = mapX(cur.x);
        const by = mapY(cur.y);
        ctx.fillStyle = '#2563EB';
        ctx.beginPath();
        ctx.arc(bx, by, 6, 0, Math.PI * 2);
        ctx.fill();

        // LRL vector from focus
        const aNorm = Math.max(1e-4, cur.lrlMag);
        const arrowLen = Math.min(leftW * 0.36, Math.max(24, (cur.lrlMag / (props.lrlMu + 1e-4)) * 95));
        const axEnd = cx + (cur.axLrl / aNorm) * arrowLen;
        const ayEnd = cy - (cur.ayLrl / aNorm) * arrowLen;
        drawArrow(ctx, cx, cy, axEnd, ayEnd, '#DC2626', 2.8);
        ctx.fillStyle = '#DC2626';
        ctx.fillText('A', axEnd + 5, ayEnd - 4);

        ctx.fillStyle = res.isHiddenSymmetryExact ? '#047857' : '#B45309';
        ctx.fillText(
          res.isHiddenSymmetryExact ? '● EXACT 1/r (A LOCKED)' : `▲ PRECESSING Δφ=${cur.lrlAngleDeg.toFixed(1)}°`,
          pad + 12,
          h - 22,
        );

        // Right panels: L_z vs LRL angle
        const halfH = (h - 40) / 2;
        const drawPanel = (yTop: number, title: string, status: string, good: boolean, vals: number[], col: string) => {
          ctx.fillStyle = '#FFFFFF';
          ctx.strokeStyle = '#CBD5E1';
          ctx.beginPath();
          ctx.roundRect(rightX, yTop, rightW, halfH, 10);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = '#0F172A';
          ctx.fillText(title, rightX + 10, yTop + 18);
          ctx.save();
          ctx.textAlign = 'right';
          ctx.fillStyle = good ? '#047857' : '#D97706';
          ctx.fillText(status, rightX + rightW - 10, yTop + 18);
          ctx.restore();

          const minV = Math.min(...vals);
          const maxV = Math.max(...vals);
          const mid = 0.5 * (minV + maxV);
          const sp = Math.max(1.0, maxV - minV);
          const gx0 = rightX + 12;
          const gw = rightW - 24;
          const gy0 = yTop + 30;
          const gh = halfH - 46;

          ctx.strokeStyle = col;
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          vals.forEach((v, i) => {
            const sx = gx0 + (i / (vals.length - 1)) * gw;
            const sy = gy0 + gh * 0.5 - ((v - mid) / (sp * 1.4)) * gh;
            if (i === 0) ctx.moveTo(sx, sy);
            else ctx.lineTo(sx, sy);
          });
          ctx.stroke();
        };

        drawPanel(14, `L_z = ${cur.lz.toFixed(2)}`, '● CONST', true, res.points.map((p) => p.lz), '#059669');
        drawPanel(
          14 + halfH + 12,
          `φ_LRL = ${cur.lrlAngleDeg.toFixed(1)}°`,
          res.isHiddenSymmetryExact ? '● LOCKED' : '▲ ROTATES',
          res.isHiddenSymmetryExact,
          res.points.map((p) => p.lrlAngleDeg),
          '#DC2626',
        );
      } else {
        // Helical screw symmetry: U(phi - z/alpha)
        const tMax = 6.0;
        const res = solveHelicalScrewSymmetry({
          massKg: 1.0,
          radiusM: 0.9,
          pitchAlphaMPerRad: props.helixPitchAlpha,
          u0J: props.helixU0J,
          phiDot0RadS: 2.1,
          vz0Ms: 0.7,
          tMaxS: tMax,
          steps: 240,
        });
        const idx = getSampleIndex(props.timeS, tMax, res.points.length);
        const cur = res.points[idx];

        const leftW = Math.round((w - 3 * pad) * 0.48);
        const rightX = pad * 2 + leftW;
        const rightW = w - rightX - pad;

        ctx.fillStyle = '#FFFFFF';
        ctx.strokeStyle = '#CBD5E1';
        ctx.beginPath();
        ctx.roundRect(pad, 14, leftW, h - 28, 10);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#0F172A';
        ctx.fillText('Helical Cylinder Groove U(φ − z/α)', pad + 12, 34);

        const cx = pad + leftW * 0.5;
        const cylW = leftW * 0.52;
        const cylTop = 58;
        const cylBot = h - 46;
        ctx.strokeStyle = '#94A3B8';
        ctx.lineWidth = 1.6;
        ctx.strokeRect(cx - cylW / 2, cylTop, cylW, cylBot - cylTop);

        // Helical groove strands
        ctx.strokeStyle = '#CBD5E1';
        ctx.lineWidth = 1.5;
        for (let strand = 0; strand < 3; strand++) {
          ctx.beginPath();
          for (let s = 0; s <= 120; s++) {
            const ph = (s / 120) * Math.PI * 4 + strand * 2.1;
            const px = cx + Math.sin(ph) * (cylW * 0.48);
            const py = cylBot - ((s / 120) * (cylBot - cylTop));
            if (s === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          ctx.stroke();
        }

        const beadX = cx + Math.sin(cur.phi) * (cylW * 0.48);
        const zNorm = ((cur.z % 4) + 4) % 4;
        const beadY = cylBot - (zNorm / 4) * (cylBot - cylTop);
        ctx.fillStyle = '#2563EB';
        ctx.beginPath();
        ctx.arc(beadX, beadY, 7.5, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#047857';
        ctx.fillText(`● Q_helix = p_φ + α p_z = ${cur.qHelix.toFixed(2)}`, pad + 12, h - 22);

        // Right chart showing oscillating p_phi and p_z vs strictly flat Q_helix
        ctx.fillStyle = '#FFFFFF';
        ctx.strokeStyle = '#CBD5E1';
        ctx.beginPath();
        ctx.roundRect(rightX, 14, rightW, h - 28, 10);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#0F172A';
        ctx.fillText('Momenta Vary; Q_helix = const', rightX + 10, 34);

        const all = [
          ...res.points.map((p) => p.pPhi),
          ...res.points.map((p) => p.pz),
          ...res.points.map((p) => p.qHelix),
        ];
        const minV = Math.min(...all);
        const maxV = Math.max(...all);
        const mid = 0.5 * (minV + maxV);
        const sp = Math.max(0.5, maxV - minV);
        const gx0 = rightX + 14;
        const gw = rightW - 28;
        const gy0 = 54;
        const gh = h - 108;

        const plot = (arr: number[], col: string, dash: boolean, lw = 2) => {
          ctx.save();
          ctx.strokeStyle = col;
          ctx.lineWidth = lw;
          if (dash) ctx.setLineDash([4, 3]);
          ctx.beginPath();
          arr.forEach((v, i) => {
            const sx = gx0 + (i / (arr.length - 1)) * gw;
            const sy = gy0 + gh * 0.5 - ((v - mid) / (sp * 1.25)) * gh;
            if (i === 0) ctx.moveTo(sx, sy);
            else ctx.lineTo(sx, sy);
          });
          ctx.stroke();
          ctx.restore();
        };

        plot(res.points.map((p) => p.pPhi), '#2563EB', true, 1.8);
        plot(res.points.map((p) => p.pz), '#D97706', true, 1.8);
        plot(res.points.map((p) => p.qHelix), '#059669', false, 3.0);

        ctx.fillStyle = '#047857';
        ctx.fillText(`Q_helix = ${cur.qHelix.toFixed(2)}`, rightX + 12, h - 24);
        ctx.save();
        ctx.textAlign = 'center';
        ctx.fillStyle = '#1D4ED8';
        ctx.fillText(`p_φ=${cur.pPhi.toFixed(2)}`, rightX + rightW * 0.56, h - 24);
        ctx.textAlign = 'right';
        ctx.fillStyle = '#B45309';
        ctx.fillText(`p_z=${cur.pz.toFixed(2)}`, rightX + rightW - 12, h - 24);
        ctx.restore();
      }
    }

    ctx.restore();
  }, [props, canvasBox]);

  return (
    <canvas
      ref={canvasRef}
      data-testid="sc-canvas"
      className="w-full h-[360px] sm:h-[400px] block rounded-lg border border-slate-200 bg-slate-50"
      aria-label="Symmetry and Conservation Laws interactive physics canvas"
    />
  );
}
