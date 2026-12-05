import { useEffect, useRef, useState } from 'react';
import type { DisplayOptionsState } from '../../components/simulation/SimulationWorkspace';
import {
  solveCauchyStressAndElasticity,
  solveContinuumWaveSpeeds,
  solveDeformationAndStrain,
  solveNavierStokesChannelFlow,
  solveRankineVortex,
  solveVenturiBernoulli,
} from '../../services/physics/continuumMechanicsMath';

export type ContinuumCanvasMode =
  | 'cm-kinematics-strain'
  | 'cm-cauchy-stress-elastic'
  | 'cm-euler-bernoulli-vortex'
  | 'cm-navier-stokes-waves';

export type IdealFluidSubMode = 'venturi' | 'vortex';
export type ViscousWaveSubMode = 'viscous' | 'waves';

export interface ContinuumMechanicsCanvasProps {
  mode: ContinuumCanvasMode;
  timeS: number;
  displayOptions: DisplayOptionsState;
  // 1. Kinematics & Strain
  strainEx: number;
  strainEy: number;
  strainGamma: number;
  // 2. Cauchy Stress & Elasticity
  sigmaX: number;
  sigmaY: number;
  tauXY: number;
  cutAngleDeg: number;
  youngsGPa: number;
  poissonNu: number;
  // 3. Euler, Bernoulli & Vortex
  fluidSubMode: IdealFluidSubMode;
  inletSpeed: number;
  areaRatio: number;
  vortexGamma: number;
  vortexRadius: number;
  // 4. Navier-Stokes & Waves
  vwSubMode: ViscousWaveSubMode;
  pressureGrad: number;
  topPlateSpeed: number;
  viscosity: number;
  waveNu: number;
  waveDensity: number;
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
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(x2, y2);
  ctx.lineTo(x2 - head * ux + 0.45 * head * uy, y2 - head * uy - 0.45 * head * ux);
  ctx.lineTo(x2 - head * ux - 0.45 * head * uy, y2 - head * uy + 0.45 * head * ux);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export function ContinuumMechanicsCanvas(props: ContinuumMechanicsCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [canvasBox, setCanvasBox] = useState({ width: 580, height: 400 });

  useEffect(() => {
    const el = canvasRef.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    const obs = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      const w = Math.max(320, Math.round(entry.contentRect.width));
      const h = Math.max(320, Math.round(entry.contentRect.height));
      setCanvasBox((prev) => (prev.width === w && prev.height === h ? prev : { width: w, height: h }));
    });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = window.devicePixelRatio || 1;
    const w = canvasBox.width;
    const h = canvasBox.height;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    ctx.fillStyle = '#F8FAFC';
    ctx.fillRect(0, 0, w, h);
    if (props.displayOptions.showGrid) drawGrid(ctx, w, h);

    const pad = 12;

    if (props.mode === 'cm-kinematics-strain') {
      const animFrac = 0.5 + 0.5 * Math.sin(props.timeS * 1.3);
      const res = solveDeformationAndStrain({
        ex: props.strainEx * animFrac,
        ey: props.strainEy * animFrac,
        gamma: props.strainGamma * animFrac,
      });

      const leftW = Math.round((w - 3 * pad) * 0.57);
      const rightW = w - 3 * pad - leftW;
      const cardH = h - 2 * pad;

      // Left: Reference vs Deformed Material Grid
      drawCard(ctx, pad, pad, leftW, cardH);
      ctx.fillStyle = '#0F172A';
      ctx.font = 'bold 11.5px Inter, system-ui, sans-serif';
      ctx.fillText('Deformation Gradient x = F X', pad + 12, pad + 20);

      // Status pill
      ctx.fillStyle = '#EFF6FF';
      ctx.beginPath();
      ctx.roundRect(pad + leftW - 92, pad + 8, 80, 18, 9);
      ctx.fill();
      ctx.fillStyle = '#1D4ED8';
      ctx.font = 'bold 10px Inter, system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(`J = ${res.jacobianJ.toFixed(2)}`, pad + leftW - 52, pad + 20);
      ctx.textAlign = 'left';

      const cx = pad + leftW * 0.48;
      const cy = pad + cardH * 0.54;
      const sc = Math.min(leftW, cardH) * 0.25;

      if (props.displayOptions.showAxisLabels) {
        ctx.strokeStyle = '#CBD5E1';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(pad + 16, cy);
        ctx.lineTo(pad + leftW - 16, cy);
        ctx.moveTo(cx, pad + 34);
        ctx.lineTo(cx, pad + cardH - 20);
        ctx.stroke();
      }

      // Draw undeformed dashed grid
      ctx.save();
      ctx.strokeStyle = '#94A3B8';
      ctx.lineWidth = 1.1;
      ctx.setLineDash([4, 3]);
      for (const gl of res.gridLines) {
        ctx.beginPath();
        ctx.moveTo(cx + gl.refStart.x * sc, cy - gl.refStart.y * sc);
        ctx.lineTo(cx + gl.refEnd.x * sc, cy - gl.refEnd.y * sc);
        ctx.stroke();
      }
      ctx.restore();

      // Draw deformed shaded body + grid
      const [[F11, F12], [F21, F22]] = res.F;
      const toPx = (X: number, Y: number) => ({
        x: cx + (F11 * X + F12 * Y) * sc,
        y: cy - (F21 * X + F22 * Y) * sc,
      });
      const c0 = toPx(-1, -1);
      const c1 = toPx(1, -1);
      const c2 = toPx(1, 1);
      const c3 = toPx(-1, 1);
      ctx.fillStyle = 'rgba(37, 99, 235, 0.12)';
      ctx.beginPath();
      ctx.moveTo(c0.x, c0.y);
      ctx.lineTo(c1.x, c1.y);
      ctx.lineTo(c2.x, c2.y);
      ctx.lineTo(c3.x, c3.y);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = '#2563EB';
      ctx.lineWidth = 1.8;
      for (const gl of res.gridLines) {
        ctx.beginPath();
        ctx.moveTo(cx + gl.defStart.x * sc, cy - gl.defStart.y * sc);
        ctx.lineTo(cx + gl.defEnd.x * sc, cy - gl.defEnd.y * sc);
        ctx.stroke();
      }

      // Diagonal material fiber dX -> dx
      const refTip = { x: cx + sc, y: cy - sc };
      const defTip = toPx(1, 1);
      drawArrow(ctx, cx, cy, refTip.x, refTip.y, '#64748B', 1.6);
      drawArrow(ctx, cx, cy, defTip.x, defTip.y, '#DC2626', 2.4);

      if (props.displayOptions.showVectorLabels) {
        ctx.fillStyle = '#475569';
        ctx.font = 'bold 10px Inter, system-ui, sans-serif';
        ctx.fillText('Ref Ω₀ (dashed)', pad + 14, pad + cardH - 12);
        ctx.fillStyle = '#DC2626';
        ctx.fillText('Fiber dx = F dX', defTip.x - 36, Math.max(pad + 38, defTip.y - 8));
      }

      // Right: Finite E vs Linear eps Strain Bars
      const rx = 2 * pad + leftW;
      drawCard(ctx, rx, pad, rightW, cardH);
      ctx.fillStyle = '#0F172A';
      ctx.font = 'bold 11.5px Inter, system-ui, sans-serif';
      ctx.fillText('Finite E vs Linear ε', rx + 12, pad + 20);

      const items = [
        { label: 'E_xx vs ε_xx', fin: res.greenLagrangeE[0][0], lin: res.infinitesimalEps[0][0] },
        { label: 'E_yy vs ε_yy', fin: res.greenLagrangeE[1][1], lin: res.infinitesimalEps[1][1] },
        { label: 'E_xy vs ε_xy', fin: res.greenLagrangeE[0][1], lin: res.infinitesimalEps[0][1] },
      ];
      const maxStrain = 0.9;
      items.forEach((it, idx) => {
        const y0 = pad + 52 + idx * 96;
        ctx.fillStyle = '#334155';
        ctx.font = 'bold 10.5px Inter, system-ui, sans-serif';
        ctx.fillText(it.label, rx + 12, y0);

        const barW = rightW - 24;
        const midX = rx + 12 + barW * 0.5;
        ctx.strokeStyle = '#94A3B8';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(midX, y0 + 8);
        ctx.lineTo(midX, y0 + 54);
        ctx.stroke();

        // Finite Green-Lagrange bar
        const wFin = Math.max(-barW * 0.45, Math.min(barW * 0.45, (it.fin / maxStrain) * (barW * 0.45)));
        ctx.fillStyle = '#2563EB';
        ctx.fillRect(wFin >= 0 ? midX : midX + wFin, y0 + 12, Math.abs(wFin), 14);
        ctx.fillStyle = '#1D4ED8';
        ctx.font = '10px Inter, system-ui, sans-serif';
        ctx.fillText(`E = ${it.fin.toFixed(3)}`, rx + 12, y0 + 23);

        // Infinitesimal eps bar
        const wLin = Math.max(-barW * 0.45, Math.min(barW * 0.45, (it.lin / maxStrain) * (barW * 0.45)));
        ctx.fillStyle = '#059669';
        ctx.fillRect(wLin >= 0 ? midX : midX + wLin, y0 + 34, Math.abs(wLin), 14);
        ctx.fillStyle = '#047857';
        ctx.fillText(`ε = ${it.lin.toFixed(3)}`, rx + 12, y0 + 45);
      });

      ctx.fillStyle = '#475569';
      ctx.font = '10px Inter, system-ui, sans-serif';
      ctx.fillText(`Dilatation θ = ${res.dilatation.toFixed(3)}`, rx + 12, pad + cardH - 14);
      return;
    }

    if (props.mode === 'cm-cauchy-stress-elastic') {
      const res = solveCauchyStressAndElasticity({
        sigmaX: props.sigmaX,
        sigmaY: props.sigmaY,
        tauXY: props.tauXY,
        cutAngleDeg: props.cutAngleDeg,
        youngsGPa: props.youngsGPa,
        poissonNu: props.poissonNu,
      });

      const leftW = Math.round((w - 3 * pad) * 0.5);
      const rightW = w - 3 * pad - leftW;
      const cardH = h - 2 * pad;

      // Left: Cut plane & Cauchy Traction Vector
      drawCard(ctx, pad, pad, leftW, cardH);
      ctx.fillStyle = '#0F172A';
      ctx.font = 'bold 11.5px Inter, system-ui, sans-serif';
      ctx.fillText('Cauchy Cut Plane t = σ n̂', pad + 12, pad + 20);

      const cx = pad + leftW * 0.48;
      const cy = pad + cardH * 0.54;
      const boxR = Math.min(leftW, cardH) * 0.23;

      // Stressed square block rotated conceptually by alpha
      const alpha = (props.cutAngleDeg * Math.PI) / 180;
      const nx = res.normalVec.nx;
      const ny = res.normalVec.ny;
      const txAxis = -ny;
      const tyAxis = nx;

      // Draw cut plane line through origin
      ctx.strokeStyle = '#1E293B';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(cx - txAxis * boxR * 1.15, cy + tyAxis * boxR * 1.15);
      ctx.lineTo(cx + txAxis * boxR * 1.15, cy - tyAxis * boxR * 1.15);
      ctx.stroke();

      // Material half-space shading on negative normal side
      ctx.fillStyle = 'rgba(15, 23, 42, 0.08)';
      ctx.beginPath();
      ctx.moveTo(cx - txAxis * boxR * 1.15, cy + tyAxis * boxR * 1.15);
      ctx.lineTo(cx + txAxis * boxR * 1.15, cy - tyAxis * boxR * 1.15);
      ctx.lineTo(cx + txAxis * boxR * 1.15 - nx * boxR * 0.85, cy - tyAxis * boxR * 1.15 + ny * boxR * 0.85);
      ctx.lineTo(cx - txAxis * boxR * 1.15 - nx * boxR * 0.85, cy + tyAxis * boxR * 1.15 + ny * boxR * 0.85);
      ctx.closePath();
      ctx.fill();

      // Unit normal vector n
      drawArrow(ctx, cx, cy, cx + nx * 46, cy - ny * 46, '#64748B', 2.0);
      // Cauchy traction vector t (scaled)
      const tScale = boxR * 0.9 / Math.max(40, res.tractionMagnitude, Math.abs(res.sigma1), 100);
      const tEndX = cx + res.tractionVec.tx * tScale;
      const tEndY = cy - res.tractionVec.ty * tScale;
      drawArrow(ctx, cx, cy, tEndX, tEndY, '#DC2626', 2.8);

      // Normal & shear projections
      const nTipX = cx + nx * res.sigmaN * tScale;
      const nTipY = cy - ny * res.sigmaN * tScale;
      drawArrow(ctx, cx, cy, nTipX, nTipY, '#2563EB', 2.2);
      drawArrow(ctx, nTipX, nTipY, tEndX, tEndY, '#059669', 2.0);

      if (props.displayOptions.showVectorLabels) {
        ctx.fillStyle = '#475569';
        ctx.font = 'bold 10px Inter, system-ui, sans-serif';
        ctx.fillText('n̂', cx + nx * 52, cy - ny * 52);
        ctx.fillStyle = '#DC2626';
        ctx.fillText(`t (${res.tractionMagnitude.toFixed(0)} MPa)`, Math.min(pad + leftW - 76, tEndX + 6), tEndY - 6);
        ctx.fillStyle = '#2563EB';
        ctx.fillText(`σ_n = ${res.sigmaN.toFixed(1)}`, pad + 12, pad + cardH - 28);
        ctx.fillStyle = '#059669';
        ctx.fillText(`τ_n = ${res.tauN.toFixed(1)} MPa`, pad + 12, pad + cardH - 12);
      }

      // Right: Mohr's Circle
      const rx = 2 * pad + leftW;
      drawCard(ctx, rx, pad, rightW, cardH);
      ctx.fillStyle = '#0F172A';
      ctx.font = 'bold 11.5px Inter, system-ui, sans-serif';
      ctx.fillText("Mohr's Stress Circle", rx + 12, pad + 20);

      const mCx = rx + rightW * 0.5;
      const mCy = pad + cardH * 0.5;
      const maxSpan = Math.max(120, Math.abs(res.sigma1), Math.abs(res.sigma2), res.mohrRadius * 1.4);
      const mScale = (Math.min(rightW, cardH) * 0.34) / maxSpan;

      // Axes (sigma vs tau)
      ctx.strokeStyle = '#94A3B8';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(rx + 14, mCy);
      ctx.lineTo(rx + rightW - 14, mCy);
      ctx.moveTo(mCx, pad + 34);
      ctx.lineTo(mCx, pad + cardH - 44);
      ctx.stroke();

      const circleCx = mCx + res.sigmaCenter * mScale;
      const rPx = Math.max(6, res.mohrRadius * mScale);
      ctx.strokeStyle = '#2563EB';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(circleCx, mCy, rPx, 0, 2 * Math.PI);
      ctx.stroke();

      // Current plane point (sigmaN, tauN)
      const ptX = mCx + res.sigmaN * mScale;
      const ptY = mCy - res.tauN * mScale;
      ctx.strokeStyle = '#94A3B8';
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(circleCx, mCy);
      ctx.lineTo(ptX, ptY);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.fillStyle = '#DC2626';
      ctx.beginPath();
      ctx.arc(ptX, ptY, 5, 0, 2 * Math.PI);
      ctx.fill();

      // Principal points sigma1, sigma2
      ctx.fillStyle = '#059669';
      ctx.beginPath();
      ctx.arc(mCx + res.sigma1 * mScale, mCy, 3.8, 0, 2 * Math.PI);
      ctx.arc(mCx + res.sigma2 * mScale, mCy, 3.8, 0, 2 * Math.PI);
      ctx.fill();

      ctx.fillStyle = '#334155';
      ctx.font = '10px Inter, system-ui, sans-serif';
      ctx.fillText(`σ₁ = ${res.sigma1.toFixed(1)}, σ₂ = ${res.sigma2.toFixed(1)} MPa`, rx + 12, pad + cardH - 26);
      ctx.fillText(`G = ${res.shearModulusGPa.toFixed(1)} GPa, λ = ${res.lameLambdaGPa.toFixed(1)} GPa`, rx + 12, pad + cardH - 11);
      return;
    }

    if (props.mode === 'cm-euler-bernoulli-vortex') {
      if (props.fluidSubMode === 'venturi') {
        const res = solveVenturiBernoulli({
          inletSpeed: props.inletSpeed,
          areaRatio: props.areaRatio,
          density: 1000,
          inletPressureKPa: 120,
        });

        const topH = Math.round((h - 3 * pad) * 0.52);
        const botH = h - 3 * pad - topH;
        const fullW = w - 2 * pad;

        // Top: Venturi Pipe & Animated Streamline Particles
        drawCard(ctx, pad, pad, fullW, topH);
        ctx.fillStyle = '#0F172A';
        ctx.font = 'bold 11.5px Inter, system-ui, sans-serif';
        ctx.fillText('Venturi Continuity (A₁v₁ = A₂v₂)', pad + 12, pad + 20);

        const midY = pad + topH * 0.54;
        const maxHalfH = topH * 0.34;
        const pipeX0 = pad + 24;
        const pipeW = fullW - 48;

        // Fill fluid region
        ctx.fillStyle = '#EFF6FF';
        ctx.beginPath();
        res.stations.forEach((s, idx) => {
          const px = pipeX0 + ((s.x + 1) / 2) * pipeW;
          const py = midY - s.areaNorm * maxHalfH;
          if (idx === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        });
        for (let i = res.stations.length - 1; i >= 0; i--) {
          const s = res.stations[i];
          const px = pipeX0 + ((s.x + 1) / 2) * pipeW;
          const py = midY + s.areaNorm * maxHalfH;
          ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();

        // Walls
        ctx.strokeStyle = '#1E293B';
        ctx.lineWidth = 2.4;
        for (const sign of [-1, 1]) {
          ctx.beginPath();
          res.stations.forEach((s, idx) => {
            const px = pipeX0 + ((s.x + 1) / 2) * pipeW;
            const py = midY + sign * s.areaNorm * maxHalfH;
            if (idx === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          });
          ctx.stroke();
        }

        // Animated streamline particles accelerating through throat
        const lanes = [-0.6, 0, 0.6];
        for (const lane of lanes) {
          ctx.strokeStyle = 'rgba(37, 99, 235, 0.35)';
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          res.stations.forEach((s, idx) => {
            const px = pipeX0 + ((s.x + 1) / 2) * pipeW;
            const py = midY + lane * s.areaNorm * maxHalfH;
            if (idx === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          });
          ctx.stroke();

          for (let k = 0; k < 5; k++) {
            const phase = ((props.timeS * (props.inletSpeed * 0.25) + k / 5) % 1 + 1) % 1;
            const xNorm = -1 + 2 * phase;
            const stIdx = Math.min(res.stations.length - 1, Math.floor(phase * (res.stations.length - 1)));
            const st = res.stations[stIdx];
            const px = pipeX0 + ((xNorm + 1) / 2) * pipeW;
            const py = midY + lane * st.areaNorm * maxHalfH;
            ctx.fillStyle = Math.abs(xNorm) < 0.22 ? '#DC2626' : '#2563EB';
            ctx.beginPath();
            ctx.arc(px, py, 3.6, 0, 2 * Math.PI);
            ctx.fill();
          }
        }

        // Bottom: Bernoulli Pressure & Kinetic Head
        const by = 2 * pad + topH;
        drawCard(ctx, pad, by, fullW, botH);
        ctx.fillStyle = '#0F172A';
        ctx.font = 'bold 11.5px Inter, system-ui, sans-serif';
        ctx.fillText('Bernoulli Trade-Off: Static p(x) vs Dynamic ½ρv²', pad + 12, by + 20);

        const pMax = 135;
        const pMin = Math.min(0, ...res.stations.map((s) => s.pressureKPa)) - 10;
        const plotTop = by + 34;
        const plotBot = by + botH - 22;
        const mapP = (pVal: number) => plotBot - ((pVal - pMin) / (pMax - pMin)) * (plotBot - plotTop);

        // Static pressure curve (blue)
        ctx.strokeStyle = '#2563EB';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        res.stations.forEach((s, idx) => {
          const px = pipeX0 + ((s.x + 1) / 2) * pipeW;
          const py = mapP(s.pressureKPa);
          if (idx === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        });
        ctx.stroke();

        // Dynamic pressure curve (red)
        ctx.strokeStyle = '#DC2626';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        res.stations.forEach((s, idx) => {
          const px = pipeX0 + ((s.x + 1) / 2) * pipeW;
          const py = mapP(s.dynamicPressureKPa);
          if (idx === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        });
        ctx.stroke();

        ctx.fillStyle = '#2563EB';
        ctx.font = 'bold 10px Inter, system-ui, sans-serif';
        ctx.fillText(`p_throat = ${res.throatPressureKPa.toFixed(1)} kPa`, pad + 12, by + botH - 8);
        ctx.fillStyle = '#DC2626';
        ctx.fillText(`Δp = ${res.pressureDropKPa.toFixed(1)} kPa`, pad + fullW - 108, by + botH - 8);
        return;
      }

      // Rankine Vortex & Kelvin Circulation
      const vRes = solveRankineVortex({
        circulationGamma: props.vortexGamma,
        coreRadius: props.vortexRadius,
      });
      const leftW = Math.round((w - 3 * pad) * 0.54);
      const rightW = w - 3 * pad - leftW;
      const cardH = h - 2 * pad;

      drawCard(ctx, pad, pad, leftW, cardH);
      ctx.fillStyle = '#0F172A';
      ctx.font = 'bold 11.5px Inter, system-ui, sans-serif';
      ctx.fillText('Rankine Vortex & Circulation Γ', pad + 12, pad + 20);

      const cx = pad + leftW * 0.5;
      const cy = pad + cardH * 0.54;
      const rScale = Math.min(leftW, cardH) * 0.14;
      const corePx = props.vortexRadius * rScale;

      // Rotational core
      ctx.fillStyle = 'rgba(220, 38, 38, 0.14)';
      ctx.beginPath();
      ctx.arc(cx, cy, corePx, 0, 2 * Math.PI);
      ctx.fill();
      ctx.strokeStyle = '#DC2626';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Outer Kelvin loop
      ctx.strokeStyle = '#2563EB';
      ctx.lineWidth = 1.6;
      ctx.setLineDash([5, 4]);
      ctx.beginPath();
      ctx.arc(cx, cy, corePx * 1.9, 0, 2 * Math.PI);
      ctx.stroke();
      ctx.setLineDash([]);

      // Orbiting tracer particles
      [0.55, 1.0, 1.6, 2.2].forEach((rMult, ringIdx) => {
        const rr = props.vortexRadius * rMult;
        const speed = rr <= props.vortexRadius
          ? (props.vortexGamma * rr) / (2 * Math.PI * props.vortexRadius * props.vortexRadius)
          : props.vortexGamma / (2 * Math.PI * rr);
        const omega = speed / Math.max(0.1, rr);
        for (let k = 0; k < 4; k++) {
          const ang = (k * Math.PI) / 2 + props.timeS * omega * 0.45 + ringIdx * 0.3;
          const px = cx + Math.cos(ang) * rr * rScale;
          const py = cy - Math.sin(ang) * rr * rScale;
          ctx.fillStyle = rr <= props.vortexRadius ? '#DC2626' : '#2563EB';
          ctx.beginPath();
          ctx.arc(px, py, 3.6, 0, 2 * Math.PI);
          ctx.fill();
        }
      });

      ctx.fillStyle = '#DC2626';
      ctx.font = 'bold 10px Inter, system-ui, sans-serif';
      ctx.fillText(`Core ω_z = ${vRes.coreVorticity.toFixed(2)} s⁻¹`, pad + 12, pad + cardH - 12);

      // Right: v_theta(r) profile
      const rx = 2 * pad + leftW;
      drawCard(ctx, rx, pad, rightW, cardH);
      ctx.fillStyle = '#0F172A';
      ctx.font = 'bold 11.5px Inter, system-ui, sans-serif';
      ctx.fillText('Speed Profile v_θ(r)', rx + 12, pad + 20);

      const gx0 = rx + 26;
      const gx1 = rx + rightW - 14;
      const gy0 = pad + 42;
      const gy1 = pad + cardH - 34;
      ctx.strokeStyle = '#94A3B8';
      ctx.beginPath();
      ctx.moveTo(gx0, gy1);
      ctx.lineTo(gx1, gy1);
      ctx.moveTo(gx0, gy0);
      ctx.lineTo(gx0, gy1);
      ctx.stroke();

      const maxV = Math.max(0.5, vRes.maxTangentialSpeed * 1.15);
      const rMax = vRes.profile[vRes.profile.length - 1]?.r || 3;
      ctx.strokeStyle = '#2563EB';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      vRes.profile.forEach((pt, idx) => {
        const px = gx0 + (pt.r / rMax) * (gx1 - gx0);
        const py = gy1 - (pt.vTheta / maxV) * (gy1 - gy0);
        if (idx === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.stroke();

      ctx.fillStyle = '#475569';
      ctx.font = '10px Inter, system-ui, sans-serif';
      ctx.fillText('r ≤ R: ∝ r | r > R: ∝ 1/r', rx + 12, pad + cardH - 12);
      return;
    }

    // 4. Navier-Stokes Channel Flow & Continuum Waves
    if (props.vwSubMode === 'viscous') {
      const res = solveNavierStokesChannelFlow({
        pressureGrad: props.pressureGrad,
        topPlateSpeed: props.topPlateSpeed,
        viscosity: props.viscosity,
        halfHeight: 0.1,
        density: 1000,
      });

      const leftW = Math.round((w - 3 * pad) * 0.58);
      const rightW = w - 3 * pad - leftW;
      const cardH = h - 2 * pad;

      drawCard(ctx, pad, pad, leftW, cardH);
      ctx.fillStyle = '#0F172A';
      ctx.font = 'bold 11.5px Inter, system-ui, sans-serif';
      ctx.fillText('Navier-Stokes Channel u(y)', pad + 12, pad + 20);

      // Reynolds regime badge
      const isTurb = res.reynoldsNumber > 2300;
      ctx.fillStyle = isTurb ? '#FEF2F2' : '#ECFDF5';
      ctx.beginPath();
      ctx.roundRect(pad + leftW - 96, pad + 8, 84, 18, 9);
      ctx.fill();
      ctx.fillStyle = isTurb ? '#B91C1C' : '#047857';
      ctx.font = 'bold 10px Inter, system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(`Re = ${res.reynoldsNumber.toFixed(0)}`, pad + leftW - 54, pad + 20);
      ctx.textAlign = 'left';

      const yTop = pad + 54;
      const yBot = pad + cardH - 36;
      const xOrigin = pad + 56;
      const maxBarW = leftW - 88;
      const uNormScale = Math.max(0.5, res.maxSpeed);

      // Plates
      ctx.strokeStyle = '#1E293B';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(pad + 18, yBot);
      ctx.lineTo(pad + leftW - 18, yBot);
      ctx.stroke();

      ctx.strokeStyle = '#2563EB';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(pad + 18, yTop);
      ctx.lineTo(pad + leftW - 18, yTop);
      ctx.stroke();

      // Velocity curve & profile arrows
      ctx.fillStyle = 'rgba(37, 99, 235, 0.14)';
      ctx.beginPath();
      ctx.moveTo(xOrigin, yBot);
      res.profile.forEach((pt) => {
        const py = 0.5 * (yTop + yBot) - pt.yNorm * 0.5 * (yBot - yTop);
        const px = xOrigin + (pt.u / uNormScale) * maxBarW * 0.72;
        ctx.lineTo(px, py);
      });
      ctx.lineTo(xOrigin, yTop);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = '#2563EB';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      res.profile.forEach((pt, idx) => {
        const py = 0.5 * (yTop + yBot) - pt.yNorm * 0.5 * (yBot - yTop);
        const px = xOrigin + (pt.u / uNormScale) * maxBarW * 0.72;
        if (idx === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.stroke();

      // Advected particles along profile
      for (let i = 1; i < res.profile.length - 1; i += 3) {
        const pt = res.profile[i];
        const py = 0.5 * (yTop + yBot) - pt.yNorm * 0.5 * (yBot - yTop);
        const arrowX = xOrigin + (pt.u / uNormScale) * maxBarW * 0.72;
        drawArrow(ctx, xOrigin, py, arrowX, py, '#059669', 1.6);

        const travel = (((props.timeS * pt.u * 0.45) % 1) + 1) % 1;
        const dotX = pad + 24 + travel * (leftW - 48);
        ctx.fillStyle = '#DC2626';
        ctx.beginPath();
        ctx.arc(dotX, py, 3.2, 0, 2 * Math.PI);
        ctx.fill();
      }

      ctx.fillStyle = '#475569';
      ctx.font = '10px Inter, system-ui, sans-serif';
      ctx.fillText('No-slip wall: u(-h) = 0', pad + 14, pad + cardH - 12);

      // Right: Viscous Shear Stress Profile tau(y)
      const rx = 2 * pad + leftW;
      drawCard(ctx, rx, pad, rightW, cardH);
      ctx.fillStyle = '#0F172A';
      ctx.font = 'bold 11.5px Inter, system-ui, sans-serif';
      ctx.fillText('Shear Stress τ(y)', rx + 12, pad + 20);

      const tauZeroX = rx + rightW * 0.5;
      ctx.strokeStyle = '#94A3B8';
      ctx.beginPath();
      ctx.moveTo(tauZeroX, yTop);
      ctx.lineTo(tauZeroX, yBot);
      ctx.stroke();

      const maxTau = Math.max(2, ...res.profile.map((p) => Math.abs(p.shearPa)));
      ctx.strokeStyle = '#DC2626';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      res.profile.forEach((pt, idx) => {
        const py = 0.5 * (yTop + yBot) - pt.yNorm * 0.5 * (yBot - yTop);
        const px = tauZeroX + (pt.shearPa / maxTau) * (rightW * 0.36);
        if (idx === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.stroke();

      ctx.fillStyle = '#334155';
      ctx.font = '10px Inter, system-ui, sans-serif';
      ctx.fillText(`u_mean = ${res.meanSpeed.toFixed(2)} m/s`, rx + 12, pad + cardH - 26);
      ctx.fillText(`τ_wall = ${Math.abs(res.wallShearBottom).toFixed(1)} Pa`, rx + 12, pad + cardH - 11);
      return;
    }

    // Continuum Elastic & Acoustic Waves (P-wave vs S-wave)
    const wRes = solveContinuumWaveSpeeds({
      youngsGPa: 70,
      poissonNu: props.waveNu,
      densityKgM3: props.waveDensity,
      wavelengthM: 1.0,
    });
    const fullW = w - 2 * pad;
    const halfH = Math.round((h - 3 * pad) * 0.5);

    // Top: Longitudinal P-Wave
    drawCard(ctx, pad, pad, fullW, halfH);
    ctx.fillStyle = '#0F172A';
    ctx.font = 'bold 11.5px Inter, system-ui, sans-serif';
    ctx.fillText(`Longitudinal P-Wave (c_P = ${wRes.cP.toFixed(0)} m/s)`, pad + 12, pad + 20);

    const pRate = 2.4 * (wRes.cP / Math.max(1000, wRes.cS));
    const xLeft = pad + 24;
    const xSpan = fullW - 48;
    const numPlanes = 34;
    for (let i = 0; i <= numPlanes; i++) {
      const xEq = xLeft + (i / numPlanes) * xSpan;
      const kPhase = (i / numPlanes) * 4 * Math.PI - props.timeS * pRate;
      const disp = 8.5 * Math.sin(kPhase);
      const xPos = xEq + disp;
      const compression = Math.cos(kPhase);
      ctx.strokeStyle = compression > 0.35 ? '#DC2626' : '#2563EB';
      ctx.lineWidth = compression > 0.35 ? 2.4 : 1.5;
      ctx.beginPath();
      ctx.moveTo(xPos, pad + 38);
      ctx.lineTo(xPos, pad + halfH - 20);
      ctx.stroke();
    }

    // Bottom: Transverse Shear S-Wave
    const by = 2 * pad + halfH;
    drawCard(ctx, pad, by, fullW, halfH);
    ctx.fillStyle = '#0F172A';
    ctx.font = 'bold 11.5px Inter, system-ui, sans-serif';
    ctx.fillText(`Transverse Shear S-Wave (c_S = ${wRes.cS.toFixed(0)} m/s)`, pad + 12, by + 20);

    const midY = by + halfH * 0.56;
    ctx.strokeStyle = '#CBD5E1';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(xLeft, midY);
    ctx.lineTo(xLeft + xSpan, midY);
    ctx.stroke();

    ctx.strokeStyle = '#059669';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    for (let i = 0; i <= 80; i++) {
      const xEq = xLeft + (i / 80) * xSpan;
      const yDisp = 28 * Math.sin((i / 80) * 4 * Math.PI - props.timeS * 2.4);
      if (i === 0) ctx.moveTo(xEq, midY - yDisp);
      else ctx.lineTo(xEq, midY - yDisp);
    }
    ctx.stroke();

    for (let i = 0; i <= 16; i++) {
      const xEq = xLeft + (i / 16) * xSpan;
      const yDisp = 28 * Math.sin((i / 16) * 4 * Math.PI - props.timeS * 2.4);
      ctx.fillStyle = '#047857';
      ctx.beginPath();
      ctx.arc(xEq, midY - yDisp, 3.2, 0, 2 * Math.PI);
      ctx.fill();
    }

    ctx.fillStyle = '#334155';
    ctx.font = '10px Inter, system-ui, sans-serif';
    ctx.fillText(`Ratio c_P / c_S = ${wRes.ratioCpCs.toFixed(3)}   |   Bulk Fluid Speed c_a = ${wRes.cFluid.toFixed(0)} m/s`, pad + 12, by + halfH - 10);
  }, [props, canvasBox]);

  return (
    <canvas
      ref={canvasRef}
      data-testid="continuum-mechanics-canvas"
      aria-label="Interactive Continuum Mechanics simulation canvas"
      className="w-full h-[380px] sm:h-[420px] rounded-lg border border-slate-200 bg-slate-50 block"
    />
  );
}
