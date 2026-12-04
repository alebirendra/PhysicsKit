import { useEffect, useRef } from 'react';
import type { DisplayOptionsState } from '../../components/simulation/SimulationWorkspace';
import {
  solveActionPerturbation,
  solveBrachistochrone,
  solveCatenaryChain,
  solveDidoIsoperimetric,
  solveFunctionalVariation,
  solveRotatingHoopLagrangian,
  solveTransversalityLine,
} from '../../services/physics/calculusVariationsMath';

export type CalculusVariationsCanvasMode =
  | 'cv-functionals-variation'
  | 'cv-stationary-action-euler'
  | 'cv-constraints-isoperimetric'
  | 'cv-mechanical-applications';

export type StationaryFocusMode = 'brachistochrone' | 'action';
export type ConstraintFocusMode = 'dido' | 'catenary';
export type MechanicalFocusMode = 'hoop' | 'transversality';

interface CalculusVariationsCanvasProps {
  mode: CalculusVariationsCanvasMode;
  timeS: number;
  displayOptions: DisplayOptionsState;
  // Functionals & variation
  functionalKind: 'arc-length' | 'harmonic-dirichlet';
  spanX: number;
  yStart: number;
  yEnd: number;
  epsilon: number;
  harmonicMode: number;
  stiffnessK: number;
  // Stationary action & Brachistochrone
  stationaryFocus: StationaryFocusMode;
  brachXEndM: number;
  brachYDropM: number;
  trialExponentP: number;
  actionSystemKind: 'gravity' | 'harmonic';
  actionMassKg: number;
  actionDurationS: number;
  actionXEndM: number;
  actionOmegaRadS: number;
  // Constraints & Isoperimetric
  constraintFocus: ConstraintFocusMode;
  didoSpanB: number;
  didoArcLengthL: number;
  catSpanB: number;
  catLengthL: number;
  catDensityKgM: number;
  // Mechanical applications & Boundary
  mechanicalFocus: MechanicalFocusMode;
  hoopMassKg: number;
  hoopRadiusM: number;
  hoopOmegaRadS: number;
  transYStartM: number;
  wallSlope: number;
  wallInterceptM: number;
  trialOffsetX: number;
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

export function CalculusVariationsCanvas(props: CalculusVariationsCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(340, rect.width || 560);
    const h = Math.max(300, rect.height || 380);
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

    const padX = 24;
    ctx.font = '600 11.5px Inter, system-ui, sans-serif';

    if (props.mode === 'cv-functionals-variation') {
      const res = solveFunctionalVariation({
        functionalKind: props.functionalKind,
        spanX: props.spanX,
        yStart: props.yStart,
        yEnd: props.yEnd,
        epsilon: props.epsilon,
        harmonicMode: props.harmonicMode,
        stiffnessK: props.stiffnessK,
      });

      ctx.fillStyle = '#0F172A';
      ctx.fillText(
        props.functionalKind === 'arc-length'
          ? 'Arc-Length Functional J[y] = ∫ √(1 + y′²) dx'
          : 'Harmonic Functional J[y] = ∫ (y′² − k²y²) dx',
        padX,
        24,
      );

      // Left plot: curves y*(x) vs y(x) = y*(x) + eps*eta(x)
      const pLeft = padX + 12;
      const pRight = w * 0.6;
      const pTop = 52;
      const pBot = h - 42;
      const plotW = pRight - pLeft;
      const plotH = pBot - pTop;

      const allY = res.samples.flatMap((s) => [s.yExtremal, s.yTrial]);
      const yMin = Math.min(-0.5, ...allY) - 0.5;
      const yMax = Math.max(2.5, ...allY) + 0.5;
      const mapX = (x: number) => pLeft + (x / props.spanX) * plotW;
      const mapY = (y: number) => pBot - ((y - yMin) / (yMax - yMin)) * plotH;

      // Axes
      ctx.strokeStyle = '#94A3B8';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(pLeft, pBot);
      ctx.lineTo(pRight, pBot);
      ctx.moveTo(pLeft, pTop);
      ctx.lineTo(pLeft, pBot);
      ctx.stroke();

      // Shaded variation ribbon + arrows
      if (props.displayOptions.showComponents && Math.abs(props.epsilon) > 0.04) {
        for (let i = 6; i < res.samples.length - 4; i += 6) {
          const pt = res.samples[i];
          const sx = mapX(pt.x);
          drawArrow(ctx, sx, mapY(pt.yExtremal), sx, mapY(pt.yTrial), '#DC2626', 1.7);
        }
      }

      // Extremal y*(x)
      ctx.strokeStyle = '#059669';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      res.samples.forEach((pt, idx) => {
        const sx = mapX(pt.x);
        const sy = mapY(pt.yExtremal);
        if (idx === 0) ctx.moveTo(sx, sy);
        else ctx.lineTo(sx, sy);
      });
      ctx.stroke();

      // Trial path
      ctx.strokeStyle = '#2563EB';
      ctx.lineWidth = 2.4;
      ctx.setLineDash([6, 4]);
      ctx.beginPath();
      res.samples.forEach((pt, idx) => {
        const sx = mapX(pt.x);
        const sy = mapY(pt.yTrial);
        if (idx === 0) ctx.moveTo(sx, sy);
        else ctx.lineTo(sx, sy);
      });
      ctx.stroke();
      ctx.setLineDash([]);

      // Endpoints
      const firstPt = res.samples[0];
      const lastPt = res.samples[res.samples.length - 1];
      [firstPt, lastPt].forEach((pt) => {
        ctx.fillStyle = '#0F172A';
        ctx.beginPath();
        ctx.arc(mapX(pt.x), mapY(pt.yExtremal), 5, 0, Math.PI * 2);
        ctx.fill();
      });

      if (props.displayOptions.showAxisLabels) {
        ctx.fillStyle = '#475569';
        ctx.fillText('x', pRight - 6, pBot + 16);
        ctx.fillText('y(x)', pLeft - 14, pTop - 8);
      }

      // Right inset: J(epsilon) valley
      const iLeft = w * 0.67;
      const iRight = w - padX;
      const iTop = 58;
      const iBot = h - 54;
      ctx.fillStyle = '#FFFFFF';
      ctx.strokeStyle = '#CBD5E1';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.roundRect(iLeft - 10, iTop - 16, iRight - iLeft + 20, iBot - iTop + 34, 8);
      ctx.fill();
      ctx.stroke();

      const jVals = res.sweepEps.map((p) => p.j);
      const jMin = Math.min(...jVals);
      const jMax = Math.max(...jVals, jMin + 0.25);
      const mapEX = (e: number) => iLeft + ((e + 1.5) / 3.0) * (iRight - iLeft);
      const mapJY = (j: number) => iBot - 10 - ((j - jMin) / (jMax - jMin)) * (iBot - iTop - 22);

      // Zero line eps=0
      ctx.strokeStyle = '#CBD5E1';
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(mapEX(0), iTop);
      ctx.lineTo(mapEX(0), iBot);
      ctx.stroke();
      ctx.setLineDash([]);

      // Horizontal tangent at eps=0
      const j0Y = mapJY(res.jExtremal);
      ctx.strokeStyle = '#059669';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(mapEX(0) - 24, j0Y);
      ctx.lineTo(mapEX(0) + 24, j0Y);
      ctx.stroke();

      ctx.strokeStyle = '#2563EB';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      res.sweepEps.forEach((pt, idx) => {
        const sx = mapEX(pt.eps);
        const sy = mapJY(pt.j);
        if (idx === 0) ctx.moveTo(sx, sy);
        else ctx.lineTo(sx, sy);
      });
      ctx.stroke();

      // Current epsilon marker
      ctx.fillStyle = '#DC2626';
      ctx.beginPath();
      ctx.arc(mapEX(props.epsilon), mapJY(res.jTrial), 5.5, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#1E293B';
      ctx.fillText('J(ε) Sensitivity', iLeft + 10, iTop - 1);
      ctx.fillStyle = '#059669';
      ctx.fillText('δJ/δε|₀ = 0', iLeft + 10, iBot + 11);

      ctx.fillStyle = '#059669';
      ctx.fillText(`y*(x) extremal · J* = ${res.jExtremal.toFixed(3)}`, padX, h - 14);
      ctx.fillStyle = '#2563EB';
      ctx.fillText(`Trial J = ${res.jTrial.toFixed(3)}`, w * 0.38, h - 14);
    } else if (props.mode === 'cv-stationary-action-euler') {
      if (props.stationaryFocus === 'brachistochrone') {
        const res = solveBrachistochrone({
          xEndM: props.brachXEndM,
          yDropM: props.brachYDropM,
          trialExponentP: props.trialExponentP,
        });

        ctx.fillStyle = '#0F172A';
        ctx.fillText('Brachistochrone Race: Cycloid vs. Ramp vs. Power Trial', padX, 24);

        const pLeft = padX + 18;
        const pRight = w - padX - 18;
        const pTop = 52;
        const pBot = h - 46;
        const maxY = Math.max(props.brachYDropM, res.cycloidMaxDepthM) * 1.1;

        const mapX = (x: number) => pLeft + (x / props.brachXEndM) * (pRight - pLeft);
        const mapY = (y: number) => pTop + (y / maxY) * (pBot - pTop);

        // Start/End pins
        ctx.strokeStyle = '#94A3B8';
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.moveTo(pLeft, pTop);
        ctx.lineTo(pRight, pTop);
        ctx.stroke();
        ctx.setLineDash([]);

        // Straight ramp
        ctx.strokeStyle = '#64748B';
        ctx.lineWidth = 2;
        ctx.beginPath();
        res.straightCurve.forEach((pt, idx) => {
          const sx = mapX(pt.x);
          const sy = mapY(pt.y);
          if (idx === 0) ctx.moveTo(sx, sy);
          else ctx.lineTo(sx, sy);
        });
        ctx.stroke();

        // Power trial curve
        ctx.strokeStyle = '#2563EB';
        ctx.lineWidth = 2.2;
        ctx.setLineDash([5, 4]);
        ctx.beginPath();
        res.trialCurve.forEach((pt, idx) => {
          const sx = mapX(pt.x);
          const sy = mapY(pt.y);
          if (idx === 0) ctx.moveTo(sx, sy);
          else ctx.lineTo(sx, sy);
        });
        ctx.stroke();
        ctx.setLineDash([]);

        // Cycloid extremal
        ctx.strokeStyle = '#DC2626';
        ctx.lineWidth = 3;
        ctx.beginPath();
        res.cycloidCurve.forEach((pt, idx) => {
          const sx = mapX(pt.x);
          const sy = mapY(pt.y);
          if (idx === 0) ctx.moveTo(sx, sy);
          else ctx.lineTo(sx, sy);
        });
        ctx.stroke();

        // Animated beads racing over period maxTime + 0.6s pause
        const maxT = Math.max(res.cycloidTimeS, res.straightTimeS, res.trialTimeS);
        const loopT = props.timeS % (maxT + 0.7);
        const interpCurve = (curve: { x: number; y: number }[], frac: number) => {
          const clamped = Math.max(0, Math.min(1, frac));
          const pos = clamped * (curve.length - 1);
          const i0 = Math.floor(pos);
          const i1 = Math.min(curve.length - 1, i0 + 1);
          const f = pos - i0;
          return {
            x: curve[i0].x * (1 - f) + curve[i1].x * f,
            y: curve[i0].y * (1 - f) + curve[i1].y * f,
          };
        };

        // Approximate non-uniform motion parameter using progress^(0.72) for gravity speed-up
        const cycBead = interpCurve(res.cycloidCurve, Math.pow(Math.min(1, loopT / res.cycloidTimeS), 0.72));
        const strBead = interpCurve(res.straightCurve, Math.pow(Math.min(1, loopT / res.straightTimeS), 0.5));
        const triBead = interpCurve(res.trialCurve, Math.pow(Math.min(1, loopT / res.trialTimeS), 0.65));

        [
          { pt: strBead, color: '#475569' },
          { pt: triBead, color: '#2563EB' },
          { pt: cycBead, color: '#DC2626' },
        ].forEach((b) => {
          ctx.fillStyle = b.color;
          ctx.beginPath();
          ctx.arc(mapX(b.pt.x), mapY(b.pt.y), 6.5, 0, Math.PI * 2);
          ctx.fill();
        });

        // Endpoint circles
        ctx.fillStyle = '#0F172A';
        ctx.beginPath();
        ctx.arc(mapX(0), mapY(0), 5, 0, Math.PI * 2);
        ctx.arc(mapX(props.brachXEndM), mapY(props.brachYDropM), 5, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#DC2626';
        ctx.fillText(`Cycloid: ${res.cycloidTimeS.toFixed(3)} s`, padX, h - 14);
        ctx.fillStyle = '#2563EB';
        ctx.fillText(`Trial (p=${props.trialExponentP.toFixed(1)}): ${res.trialTimeS.toFixed(3)} s`, w * 0.36, h - 14);
        ctx.fillStyle = '#475569';
        ctx.fillText(`Ramp: ${res.straightTimeS.toFixed(3)} s`, w * 0.72, h - 14);
      } else {
        const res = solveActionPerturbation({
          systemKind: props.actionSystemKind,
          massKg: props.actionMassKg,
          durationS: props.actionDurationS,
          xEndM: props.actionXEndM,
          epsilonM: props.epsilon,
          omegaRadS: props.actionOmegaRadS,
        });

        ctx.fillStyle = '#0F172A';
        ctx.fillText(
          `Hamilton's Principle δS = 0 · ${props.actionSystemKind === 'gravity' ? 'Uniform Gravity' : 'Harmonic Potential'}`,
          padX,
          24,
        );

        const pLeft = padX + 16;
        const pRight = w * 0.6;
        const pTop = 52;
        const pBot = h - 42;
        const allX = res.samples.flatMap((s) => [s.xTrue, s.xTrial]);
        const xMin = Math.min(-1, ...allX) - 0.6;
        const xMax = Math.max(1, ...allX) + 0.6;

        const mapT = (t: number) => pLeft + (t / props.actionDurationS) * (pRight - pLeft);
        const mapPos = (x: number) => pBot - ((x - xMin) / (xMax - xMin)) * (pBot - pTop);

        ctx.strokeStyle = '#94A3B8';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(pLeft, pBot);
        ctx.lineTo(pRight, pBot);
        ctx.moveTo(pLeft, pTop);
        ctx.lineTo(pLeft, pBot);
        ctx.stroke();

        ctx.strokeStyle = '#059669';
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        res.samples.forEach((s, idx) => {
          const px = mapT(s.t);
          const py = mapPos(s.xTrue);
          if (idx === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        });
        ctx.stroke();

        ctx.strokeStyle = '#2563EB';
        ctx.lineWidth = 2.2;
        ctx.setLineDash([5, 4]);
        ctx.beginPath();
        res.samples.forEach((s, idx) => {
          const px = mapT(s.t);
          const py = mapPos(s.xTrial);
          if (idx === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        });
        ctx.stroke();
        ctx.setLineDash([]);

        // Animated physical vs virtual particle markers
        const frac = Number.isFinite(props.timeS) ? ((((props.timeS * 0.45) % 1) + 1) % 1) : 0;
        const idx = Math.max(0, Math.min(res.samples.length - 1, Math.floor(frac * (res.samples.length - 1))));
        const curS = res.samples[idx];
        ctx.fillStyle = '#059669';
        ctx.beginPath();
        ctx.arc(mapT(curS.t), mapPos(curS.xTrue), 5.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#2563EB';
        ctx.beginPath();
        ctx.arc(mapT(curS.t), mapPos(curS.xTrial), 5.5, 0, Math.PI * 2);
        ctx.fill();

        // Action valley inset on right
        const iLeft = w * 0.67;
        const iRight = w - padX;
        const iTop = 58;
        const iBot = h - 54;
        ctx.fillStyle = '#FFFFFF';
        ctx.strokeStyle = '#CBD5E1';
        ctx.beginPath();
        ctx.roundRect(iLeft - 10, iTop - 16, iRight - iLeft + 20, iBot - iTop + 34, 8);
        ctx.fill();
        ctx.stroke();

        const sVals = res.sweepEps.map((p) => p.s);
        const sMin = Math.min(...sVals);
        const sMax = Math.max(...sVals, sMin + 0.5);
        const mapEX = (e: number) => iLeft + ((e + 1.5) / 3.0) * (iRight - iLeft);
        const mapSY = (s: number) => iBot - 10 - ((s - sMin) / (sMax - sMin)) * (iBot - iTop - 22);

        ctx.strokeStyle = '#2563EB';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        res.sweepEps.forEach((pt, idx2) => {
          const sx = mapEX(pt.eps);
          const sy = mapSY(pt.s);
          if (idx2 === 0) ctx.moveTo(sx, sy);
          else ctx.lineTo(sx, sy);
        });
        ctx.stroke();

        ctx.fillStyle = '#DC2626';
        ctx.beginPath();
        ctx.arc(mapEX(props.epsilon), mapSY(res.sTrialJS), 5.5, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#0F172A';
        ctx.fillText('Action S(ε)', iLeft + 12, iTop - 1);
        ctx.fillStyle = '#059669';
        ctx.fillText(`True S* = ${res.sExtremalJS.toFixed(2)} J·s`, padX, h - 14);
        ctx.fillStyle = '#2563EB';
        ctx.fillText(`Trial ΔS = +${res.deltaSJS.toFixed(2)} J·s`, w * 0.36, h - 14);
      }
    } else if (props.mode === 'cv-constraints-isoperimetric') {
      if (props.constraintFocus === 'dido') {
        const res = solveDidoIsoperimetric({
          spanB: props.didoSpanB,
          arcLengthL: props.didoArcLengthL,
        });

        ctx.fillStyle = '#0F172A';
        ctx.fillText("Dido's Isoperimetric Theorem · Fixed Perimeter L, Max Area A", padX, 24);

        const pLeft = padX + 24;
        const pRight = w - padX - 24;
        const pBot = h - 46;
        const pTop = 50;
        const maxY = Math.max(1.2, ...res.circleCurve.map((p) => p.y), ...res.parabolaCurve.map((p) => p.y)) * 1.15;
        const halfB = res.spanB * 0.5;
        const scale = Math.min((pRight - pLeft) / res.spanB, (pBot - pTop) / maxY);
        const cx = w * 0.5;
        const mapX = (x: number) => cx + x * scale;
        const mapY = (y: number) => pBot - y * scale;

        // Shoreline chord
        ctx.strokeStyle = '#334155';
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.moveTo(mapX(-halfB * 1.15), pBot);
        ctx.lineTo(mapX(halfB * 1.15), pBot);
        ctx.stroke();

        // Circular arc optimal region
        ctx.fillStyle = 'rgba(37, 99, 235, 0.14)';
        ctx.strokeStyle = '#2563EB';
        ctx.lineWidth = 2.8;
        ctx.beginPath();
        res.circleCurve.forEach((pt, idx) => {
          const sx = mapX(pt.x);
          const sy = mapY(pt.y);
          if (idx === 0) ctx.moveTo(sx, sy);
          else ctx.lineTo(sx, sy);
        });
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Parabola of identical arc length
        ctx.strokeStyle = '#DC2626';
        ctx.lineWidth = 2.2;
        ctx.setLineDash([5, 4]);
        ctx.beginPath();
        res.parabolaCurve.forEach((pt, idx) => {
          const sx = mapX(pt.x);
          const sy = mapY(pt.y);
          if (idx === 0) ctx.moveTo(sx, sy);
          else ctx.lineTo(sx, sy);
        });
        ctx.stroke();
        ctx.setLineDash([]);

        // Coastline pegs
        ctx.fillStyle = '#0F172A';
        ctx.beginPath();
        ctx.arc(mapX(-halfB), pBot, 5, 0, Math.PI * 2);
        ctx.arc(mapX(halfB), pBot, 5, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#1D4ED8';
        ctx.fillText(`Circular Arc Area: ${res.optimalAreaM2.toFixed(2)} m²`, padX, h - 14);
        ctx.fillStyle = '#DC2626';
        ctx.fillText(`Parabola (same L): ${res.parabolaAreaM2.toFixed(2)} m²`, w * 0.54, h - 14);
      } else {
        const res = solveCatenaryChain({
          spanB: props.catSpanB,
          cableLengthL: props.catLengthL,
          linearDensityKgPerM: props.catDensityKgM,
        });

        ctx.fillStyle = '#0F172A';
        ctx.fillText('Suspended Catenary Cable · Minimum U with Fixed Length L', padX, 24);

        const pTop = 64;
        const pBot = h - 42;
        const maxSag = Math.max(0.8, res.sagDepthM * 1.15);
        const scale = Math.min((w - 2 * padX - 60) / res.spanB, (pBot - pTop) / maxSag);
        const cx = w * 0.5;
        const mapX = (x: number) => cx + x * scale;
        const mapY = (y: number) => pTop - y * scale; // y <= 0 goes downward

        // Anchor line
        ctx.strokeStyle = '#CBD5E1';
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.moveTo(mapX(-res.spanB * 0.5), pTop);
        ctx.lineTo(mapX(res.spanB * 0.5), pTop);
        ctx.stroke();
        ctx.setLineDash([]);

        // Matching-sag parabola comparison
        ctx.strokeStyle = '#94A3B8';
        ctx.lineWidth = 2;
        ctx.setLineDash([5, 4]);
        ctx.beginPath();
        res.parabolaCurve.forEach((pt, idx) => {
          const sx = mapX(pt.x);
          const sy = mapY(pt.y);
          if (idx === 0) ctx.moveTo(sx, sy);
          else ctx.lineTo(sx, sy);
        });
        ctx.stroke();
        ctx.setLineDash([]);

        // True catenary
        ctx.strokeStyle = '#2563EB';
        ctx.lineWidth = 3;
        ctx.beginPath();
        res.catenaryCurve.forEach((pt, idx) => {
          const sx = mapX(pt.x);
          const sy = mapY(pt.y);
          if (idx === 0) ctx.moveTo(sx, sy);
          else ctx.lineTo(sx, sy);
        });
        ctx.stroke();

        // Anchor posts
        ctx.fillStyle = '#0F172A';
        ctx.beginPath();
        ctx.arc(mapX(-res.spanB * 0.5), pTop, 5.5, 0, Math.PI * 2);
        ctx.arc(mapX(res.spanB * 0.5), pTop, 5.5, 0, Math.PI * 2);
        ctx.fill();

        // Sag indicator
        const sagY = mapY(-res.sagDepthM);
        drawArrow(ctx, cx, pTop, cx, sagY, '#DC2626', 1.8);
        ctx.fillStyle = '#DC2626';
        ctx.fillText(`sag = ${res.sagDepthM.toFixed(2)} m`, cx + 8, (pTop + sagY) * 0.5);

        ctx.fillStyle = '#1D4ED8';
        ctx.fillText(`Catenary a = ${res.catenaryParamA.toFixed(2)} m`, padX, h - 14);
        ctx.fillStyle = '#475569';
        ctx.fillText(`Potential Energy U = ${res.potentialEnergyJ.toFixed(1)} J`, w * 0.52, h - 14);
      }
    } else if (props.mode === 'cv-mechanical-applications') {
      if (props.mechanicalFocus === 'hoop') {
        const res = solveRotatingHoopLagrangian({
          massKg: props.hoopMassKg,
          radiusM: props.hoopRadiusM,
          omegaRadS: props.hoopOmegaRadS,
        });

        ctx.fillStyle = '#0F172A';
        ctx.fillText('Bead on Rotating Vertical Hoop · Pitchfork Bifurcation', padX, 24);

        const cx = w * 0.3;
        const cy = h * 0.53;
        const hoopPx = Math.min(w * 0.22, h * 0.34);

        // Vertical spin axis
        ctx.strokeStyle = '#64748B';
        ctx.setLineDash([4, 3]);
        ctx.beginPath();
        ctx.moveTo(cx, cy - hoopPx - 20);
        ctx.lineTo(cx, cy + hoopPx + 18);
        ctx.stroke();
        ctx.setLineDash([]);

        // Circular wire hoop (slightly foreshortened ellipse for 3D rotation hint)
        const foreshorten = 0.72 + 0.28 * Math.abs(Math.cos(props.timeS * Math.min(4, props.hoopOmegaRadS) * 0.7));
        ctx.strokeStyle = '#334155';
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.ellipse(cx, cy, hoopPx * foreshorten, hoopPx, 0, 0, Math.PI * 2);
        ctx.stroke();

        // Bead oscillating lightly around equilibrium theta_0
        const eqRad = (res.eqAngleDeg * Math.PI) / 180;
        const oscAmp = 0.08 * Math.sin(props.timeS * Math.max(1.8, res.smallOscFreqRadS));
        const th = eqRad + oscAmp;
        const bx = cx + hoopPx * foreshorten * Math.sin(th);
        const by = cy + hoopPx * Math.cos(th);

        ctx.strokeStyle = '#94A3B8';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(bx, by);
        ctx.stroke();

        ctx.fillStyle = '#DC2626';
        ctx.beginPath();
        ctx.arc(bx, by, 7.5, 0, Math.PI * 2);
        ctx.fill();

        // Right inset: Effective potential U_eff(theta)
        const iLeft = w * 0.56;
        const iRight = w - padX;
        const iTop = 54;
        const iBot = h - 48;
        ctx.fillStyle = '#FFFFFF';
        ctx.strokeStyle = '#CBD5E1';
        ctx.beginPath();
        ctx.roundRect(iLeft - 12, iTop - 14, iRight - iLeft + 24, iBot - iTop + 28, 8);
        ctx.fill();
        ctx.stroke();

        const uVals = res.potentialCurve.map((p) => p.uEffJ);
        const uMin = Math.min(...uVals);
        const uMax = Math.max(...uVals, uMin + 0.4);
        const mapDeg = (d: number) => iLeft + ((d + 110) / 220) * (iRight - iLeft);
        const mapU = (u: number) => iBot - 10 - ((u - uMin) / (uMax - uMin)) * (iBot - iTop - 22);

        ctx.strokeStyle = '#CBD5E1';
        ctx.setLineDash([3, 3]);
        ctx.beginPath();
        ctx.moveTo(mapDeg(0), iTop);
        ctx.lineTo(mapDeg(0), iBot);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.strokeStyle = '#2563EB';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        res.potentialCurve.forEach((pt, idx) => {
          const sx = mapDeg(pt.thetaDeg);
          const sy = mapU(pt.uEffJ);
          if (idx === 0) ctx.moveTo(sx, sy);
          else ctx.lineTo(sx, sy);
        });
        ctx.stroke();

        // Plot +/- eqAngle minima
        const eqAngles = res.isBifurcated ? [-res.eqAngleDeg, res.eqAngleDeg] : [0];
        eqAngles.forEach((deg) => {
          const thR = (deg * Math.PI) / 180;
          const uAt =
            -res.massKg * 9.81 * res.radiusM * Math.cos(thR) -
            0.5 * res.massKg * res.omegaRadS ** 2 * res.radiusM ** 2 * Math.sin(thR) ** 2;
          ctx.fillStyle = '#DC2626';
          ctx.beginPath();
          ctx.arc(mapDeg(deg), mapU(uAt), 5, 0, Math.PI * 2);
          ctx.fill();
        });

        ctx.fillStyle = '#1E293B';
        ctx.fillText('Effective Potential U_eff(θ)', iLeft + 4, iTop);
        ctx.fillStyle = res.isBifurcated ? '#DC2626' : '#059669';
        ctx.fillText(
          res.isBifurcated
            ? `Bifurcated ω > ω_c (${res.criticalOmegaRadS.toFixed(2)} rad/s): θ₀ = ±${res.eqAngleDeg.toFixed(1)}°`
            : `Single Well ω ≤ ω_c (${res.criticalOmegaRadS.toFixed(2)} rad/s): θ₀ = 0°`,
          padX,
          h - 14,
        );
      } else {
        const res = solveTransversalityLine({
          yStartM: props.transYStartM,
          wallSlope: props.wallSlope,
          wallInterceptM: props.wallInterceptM,
          trialEndXM: undefined,
        });
        const trialRes = solveTransversalityLine({
          yStartM: props.transYStartM,
          wallSlope: props.wallSlope,
          wallInterceptM: props.wallInterceptM,
          trialEndXM: res.optimalEndX + props.trialOffsetX,
        });

        ctx.fillStyle = '#0F172A';
        ctx.fillText('Transversality Boundary Condition · Sliding End on y = mx + c', padX, 24);

        const pLeft = padX + 20;
        const pRight = w - padX - 20;
        const pTop = 52;
        const pBot = h - 42;

        const minX = Math.min(-1, res.optimalEndX, trialRes.xEndM) - 1;
        const maxX = Math.max(4, res.optimalEndX, trialRes.xEndM) + 1.5;
        const wallY1 = props.wallSlope * minX + props.wallInterceptM;
        const wallY2 = props.wallSlope * maxX + props.wallInterceptM;
        const minY = Math.min(-3, props.transYStartM, res.optimalEndY, trialRes.trialEndY, wallY1, wallY2) - 0.8;
        const maxY = Math.max(3, props.transYStartM, res.optimalEndY, trialRes.trialEndY, wallY1, wallY2) + 0.8;
        const scale = Math.min((pRight - pLeft) / (maxX - minX), (pBot - pTop) / (maxY - minY));
        const cx = (pLeft + pRight) * 0.5 - ((minX + maxX) * 0.5) * scale;
        const cy = (pTop + pBot) * 0.5 + ((minY + maxY) * 0.5) * scale;

        const mapX = (x: number) => cx + x * scale;
        const mapY = (y: number) => cy - y * scale;

        // Target line wall
        ctx.strokeStyle = '#334155';
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.moveTo(mapX(minX), mapY(wallY1));
        ctx.lineTo(mapX(maxX), mapY(wallY2));
        ctx.stroke();

        // Trial slanted segment
        ctx.strokeStyle = '#2563EB';
        ctx.lineWidth = 2;
        ctx.setLineDash([5, 4]);
        ctx.beginPath();
        ctx.moveTo(mapX(0), mapY(props.transYStartM));
        ctx.lineTo(mapX(trialRes.xEndM), mapY(trialRes.trialEndY));
        ctx.stroke();
        ctx.setLineDash([]);

        // Optimal orthogonal segment
        ctx.strokeStyle = '#059669';
        ctx.lineWidth = 2.8;
        ctx.beginPath();
        ctx.moveTo(mapX(0), mapY(props.transYStartM));
        ctx.lineTo(mapX(res.optimalEndX), mapY(res.optimalEndY));
        ctx.stroke();

        // Pins
        ctx.fillStyle = '#0F172A';
        ctx.beginPath();
        ctx.arc(mapX(0), mapY(props.transYStartM), 5.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#059669';
        ctx.beginPath();
        ctx.arc(mapX(res.optimalEndX), mapY(res.optimalEndY), 5.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#2563EB';
        ctx.beginPath();
        ctx.arc(mapX(trialRes.xEndM), mapY(trialRes.trialEndY), 5, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#059669';
        ctx.fillText(`Orthogonal L_min = ${res.optimalLengthM.toFixed(2)} m (90°)`, padX, h - 14);
        ctx.fillStyle = '#2563EB';
        ctx.fillText(`Trial L = ${trialRes.trialLengthM.toFixed(2)} m`, w * 0.56, h - 14);
      }
    }

    ctx.restore();
  }, [props]);

  return (
    <canvas
      ref={canvasRef}
      data-testid="cv-canvas"
      className="w-full h-[360px] sm:h-[400px] block rounded-lg border border-slate-200 bg-slate-50"
      aria-label="Calculus of Variations interactive physics canvas"
    />
  );
}
