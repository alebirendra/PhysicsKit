import { useEffect, useRef, useState } from 'react';
import type { DisplayOptionsState } from '../../components/simulation/SimulationWorkspace';
import {
  evaluateRocheAndTides,
  simulateNBodySystem,
  simulatePerturbationsAndResonance,
  solveLagrangePointsAndHill,
  type CR3BPTrajectoryPreset,
  type NBodyPreset,
  type ResonanceRatio,
} from '../../services/physics/celestialMechanicsMath';

export type CelestialMechanicsCanvasMode =
  | 'cel-nbody-three-body'
  | 'cel-cr3bp-lagrange-hill'
  | 'cel-roche-tides'
  | 'cel-perturbations-resonances';

export interface CelestialMechanicsCanvasProps {
  mode: CelestialMechanicsCanvasMode;
  timeS: number;
  displayOptions: DisplayOptionsState;
  // 1. 2/3/N-body
  nbodyPreset: NBodyPreset;
  massRatio: number;
  eccentricityFactor: number;
  nbodyTimeSpan: number;
  // 2. CR3BP / Lagrange / Hill
  massParamMu: number;
  jacobiC: number;
  cr3bpPreset: CR3BPTrajectoryPreset;
  showHillForbidden: boolean;
  // 3. Roche & Tides
  densityRatio: number;
  separationRp: number;
  loveNumberK2: number;
  phaseLagDeg: number;
  tideEccentricity: number;
  // 4. Perturbations & Resonances
  j2Coeff: number;
  inclinationDeg: number;
  eccentricity0: number;
  resonanceRatio: ResonanceRatio;
  resonanceDetuning: number;
  planetMassSumRatio: number;
  semiMajorGapRatio: number;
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

export function CelestialMechanicsCanvas(props: CelestialMechanicsCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [size, setSize] = useState({ width: 760, height: 440 });

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const ro = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = Math.max(360, Math.round(entry.contentRect.width));
        const h = Math.max(340, Math.min(480, Math.round(w * 0.56)));
        setSize({ width: w, height: h });
      }
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(size.width * dpr);
    canvas.height = Math.round(size.height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const w = size.width;
    const h = size.height;
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = '#F8FAFC';
    ctx.fillRect(0, 0, w, h);

    if (props.displayOptions.showGrid) {
      drawGrid(ctx, w, h, 36);
    }

    const pad = 16;
    const gap = 14;
    const leftW = Math.round((w - 2 * pad - gap) * 0.53);
    const rightX = pad + leftW + gap;
    const rightW = w - pad - rightX;
    const cardH = h - 2 * pad;

    if (props.mode === 'cel-nbody-three-body') {
      const res = simulateNBodySystem({
        preset: props.nbodyPreset,
        massRatio: props.massRatio,
        eccentricityFactor: props.eccentricityFactor,
        totalTime: props.nbodyTimeSpan,
        dt: 0.005,
      });

      drawCard(ctx, pad, pad, leftW, cardH);
      drawCard(ctx, rightX, pad, rightW, cardH);

      ctx.fillStyle = '#0F172A';
      ctx.font = 'bold 11.5px sans-serif';
      ctx.fillText('Barycentric N-Body Orbits', pad + 12, pad + 21);
      ctx.fillText('Energy & Angular Momentum', rightX + 12, pad + 21);

      // Left plot bounds
      let maxExtent = 1.6;
      for (const b of res.bodies) {
        for (const p of b.trail) {
          maxExtent = Math.max(maxExtent, Math.abs(p.x), Math.abs(p.y));
        }
      }
      const zoom = Math.max(0.5, props.displayOptions.zoom);
      const cx = pad + leftW * 0.5;
      const cy = pad + cardH * 0.54;
      const scale = ((Math.min(leftW, cardH) * 0.37) / maxExtent) * zoom;

      // Crosshair at barycenter (0, 0)
      ctx.save();
      ctx.strokeStyle = '#CBD5E1';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(pad + 18, cy);
      ctx.lineTo(pad + leftW - 18, cy);
      ctx.moveTo(cx, pad + 34);
      ctx.lineTo(cx, pad + cardH - 18);
      ctx.stroke();

      ctx.fillStyle = '#0F172A';
      ctx.beginPath();
      ctx.arc(cx, cy, 3.2, 0, Math.PI * 2);
      ctx.fill();
      if (props.displayOptions.showAxisLabels) {
        ctx.font = '10px sans-serif';
        ctx.fillStyle = '#475569';
        ctx.fillText('COM (0,0)', cx + 6, cy - 5);
      }

      const trailLen = res.bodies[0]?.trail.length ?? 1;
      const frac = ((props.timeS * 0.18) % 1 + 1) % 1;
      const idx = Math.min(trailLen - 1, Math.max(1, Math.floor(frac * (trailLen - 1))));

      for (const b of res.bodies) {
        ctx.strokeStyle = b.color;
        ctx.lineWidth = 1.8;
        ctx.globalAlpha = 0.72;
        ctx.beginPath();
        for (let k = 0; k < b.trail.length; k++) {
          const px = cx + b.trail[k].x * scale;
          const py = cy - b.trail[k].y * scale;
          if (k === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.stroke();

        ctx.globalAlpha = 1;
        const cur = b.trail[idx] ?? b.trail[b.trail.length - 1];
        const bx = cx + cur.x * scale;
        const by = cy - cur.y * scale;
        const rad = Math.max(4.5, Math.min(11, 4 + Math.cbrt(b.mass) * 3.8));
        ctx.fillStyle = b.color;
        ctx.beginPath();
        ctx.arc(bx, by, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 1.4;
        ctx.stroke();

        if (props.displayOptions.showVectorLabels) {
          ctx.fillStyle = '#0F172A';
          ctx.font = 'bold 10px sans-serif';
          ctx.fillText(b.label, bx + rad + 4, by + 3);
        }
      }
      ctx.restore();

      // Right plot: K(t), U(t), E(t)
      const plotX = rightX + 38;
      const plotY = pad + 42;
      const plotW = rightW - 54;
      const plotH = cardH - 96;

      let eMin = -1;
      let eMax = 1;
      for (const s of res.history) {
        eMin = Math.min(eMin, s.potential, s.total, s.kinetic);
        eMax = Math.max(eMax, s.potential, s.total, s.kinetic);
      }
      const span = Math.max(0.5, eMax - eMin) * 1.15;
      const midE = 0.5 * (eMax + eMin);
      const yMin = midE - 0.5 * span;
      const yMax = midE + 0.5 * span;
      const toPy = (val: number) => plotY + ((yMax - val) / (yMax - yMin)) * plotH;

      ctx.strokeStyle = '#94A3B8';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(plotX, plotY);
      ctx.lineTo(plotX, plotY + plotH);
      ctx.lineTo(plotX + plotW, plotY + plotH);
      ctx.stroke();

      const zeroY = toPy(0);
      if (zeroY >= plotY && zeroY <= plotY + plotH) {
        ctx.save();
        ctx.strokeStyle = '#CBD5E1';
        ctx.setLineDash([4, 3]);
        ctx.beginPath();
        ctx.moveTo(plotX, zeroY);
        ctx.lineTo(plotX + plotW, zeroY);
        ctx.stroke();
        ctx.restore();
      }

      const drawSeries = (getter: (s: typeof res.history[number]) => number, color: string, width = 2) => {
        ctx.save();
        ctx.strokeStyle = color;
        ctx.lineWidth = width;
        ctx.beginPath();
        res.history.forEach((s, i) => {
          const sx = plotX + (i / Math.max(1, res.history.length - 1)) * plotW;
          const sy = toPy(getter(s));
          if (i === 0) ctx.moveTo(sx, sy);
          else ctx.lineTo(sx, sy);
        });
        ctx.stroke();
        ctx.restore();
      };

      drawSeries((s) => s.kinetic, '#059669', 1.8);
      drawSeries((s) => s.potential, '#E11D48', 1.8);
      drawSeries((s) => s.total, '#1D4ED8', 2.4);

      ctx.font = 'bold 10px sans-serif';
      ctx.fillStyle = '#059669';
      ctx.fillText('K(t)', plotX + 6, plotY + 13);
      ctx.fillStyle = '#1D4ED8';
      ctx.fillText('E_tot', plotX + 46, plotY + 13);
      ctx.fillStyle = '#E11D48';
      ctx.fillText('U(t)', plotX + 94, plotY + 13);

      ctx.fillStyle = '#334155';
      ctx.font = '10.5px sans-serif';
      ctx.fillText(
        `ΔE/E₀: ${res.energyDriftPct.toFixed(3)}% | ΔLz: ${res.angMomentumDriftPct.toFixed(3)}%`,
        rightX + 14,
        pad + cardH - 28,
      );
      ctx.fillText(
        `Barycenter drift: ${res.barycenterDrift.toExponential(1)}`,
        rightX + 14,
        pad + cardH - 12,
      );
      return;
    }

    if (props.mode === 'cel-cr3bp-lagrange-hill') {
      const res = solveLagrangePointsAndHill({
        massParamMu: props.massParamMu,
        jacobiC: props.jacobiC,
        preset: props.cr3bpPreset,
      });

      drawCard(ctx, pad, pad, leftW, cardH);
      drawCard(ctx, rightX, pad, rightW, cardH);

      ctx.fillStyle = '#0F172A';
      ctx.font = 'bold 11.5px sans-serif';
      ctx.fillText('CR3BP Synodic & Hill Regions', pad + 12, pad + 21);
      ctx.fillText('Jacobi Energy Gateways', rightX + 12, pad + 21);

      const mapSize = Math.min(leftW - 28, cardH - 48);
      const mapX = pad + 0.5 * (leftW - mapSize);
      const mapY = pad + 32;
      const toScreenX = (x: number) =>
        mapX + ((x - res.gridMin) / (res.gridMax - res.gridMin)) * mapSize;
      const toScreenY = (y: number) =>
        mapY + ((res.gridMax - y) / (res.gridMax - res.gridMin)) * mapSize;

      // Hill forbidden heatmap
      const n = res.gridSize;
      const cell = mapSize / n;
      if (props.showHillForbidden) {
        for (let gy = 0; gy < n; gy++) {
          for (let gx = 0; gx < n; gx++) {
            const twoOm = res.twoOmegaGrid[gy * n + gx];
            if (twoOm < props.jacobiC) {
              const depth = Math.min(1, (props.jacobiC - twoOm) * 1.4);
              ctx.fillStyle = `rgba(100, 116, 139, ${(0.18 + 0.36 * depth).toFixed(2)})`;
              const sx = mapX + gx * cell;
              const sy = mapY + (n - 1 - gy) * cell;
              ctx.fillRect(sx, sy, cell + 0.6, cell + 0.6);
            }
          }
        }
      }

      ctx.strokeStyle = '#94A3B8';
      ctx.lineWidth = 1;
      ctx.strokeRect(mapX, mapY, mapSize, mapSize);

      // Synodic axes
      ctx.beginPath();
      ctx.moveTo(mapX, toScreenY(0));
      ctx.lineTo(mapX + mapSize, toScreenY(0));
      ctx.moveTo(toScreenX(0), mapY);
      ctx.lineTo(toScreenX(0), mapY + mapSize);
      ctx.stroke();

      // Trajectory
      ctx.save();
      ctx.strokeStyle = '#2563EB';
      ctx.lineWidth = 1.9;
      ctx.beginPath();
      res.trajectory.forEach((pt, idx) => {
        const px = toScreenX(pt.x);
        const py = toScreenY(pt.y);
        if (idx === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.stroke();

      // Animated particle dot
      const tIdx = Math.floor((((props.timeS * 0.25) % 1 + 1) % 1) * (res.trajectory.length - 1));
      const pNow = res.trajectory[tIdx] ?? res.trajectory[0];
      if (pNow) {
        ctx.fillStyle = '#0284C7';
        ctx.beginPath();
        ctx.arc(toScreenX(pNow.x), toScreenY(pNow.y), 4.2, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      // Primaries
      const p1x = toScreenX(res.primary1.x);
      const p1y = toScreenY(0);
      const p2x = toScreenX(res.primary2.x);
      const p2y = toScreenY(0);
      ctx.fillStyle = '#1D4ED8';
      ctx.beginPath();
      ctx.arc(p1x, p1y, 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#F59E0B';
      ctx.beginPath();
      ctx.arc(p2x, p2y, Math.max(4, 3 + 7 * Math.cbrt(res.mu)), 0, Math.PI * 2);
      ctx.fill();

      // Lagrange points
      for (const lp of res.lagrangePoints) {
        const lx = toScreenX(lp.x);
        const ly = toScreenY(lp.y);
        const col = lp.linearlyStable ? '#059669' : '#DC2626';
        ctx.fillStyle = col;
        ctx.beginPath();
        ctx.arc(lx, ly, 3.6, 0, Math.PI * 2);
        ctx.fill();
        if (props.displayOptions.showVectorLabels) {
          ctx.font = 'bold 9.5px sans-serif';
          ctx.fillText(lp.name, lx + 5, ly - 4);
        }
      }

      // Right card: Jacobi threshold ladder
      const barX = rightX + 36;
      const barW = 26;
      const barTop = pad + 48;
      const barH = cardH - 120;
      const cMin = 2.75;
      const cMax = 3.85;
      const toCBarY = (c: number) =>
        barTop + Math.max(0, Math.min(1, (cMax - c) / (cMax - cMin))) * barH;

      ctx.fillStyle = '#E2E8F0';
      ctx.fillRect(barX, barTop, barW, barH);
      ctx.strokeStyle = '#94A3B8';
      ctx.strokeRect(barX, barTop, barW, barH);

      const thresholds = res.lagrangePoints.slice(0, 4).map((lp) => ({
        name: lp.name === 'L4' ? 'L₄,L₅' : lp.name,
        jacobiC: lp.jacobiC,
        tickY: toCBarY(lp.jacobiC),
        labelY: toCBarY(lp.jacobiC),
        color: lp.name === 'L4' ? '#059669' : '#64748B',
      }));
      // Enforce >= 15px vertical separation between adjacent labels
      for (let i = 1; i < thresholds.length; i++) {
        if (thresholds[i].labelY - thresholds[i - 1].labelY < 15) {
          thresholds[i].labelY = thresholds[i - 1].labelY + 15;
        }
      }

      thresholds.forEach((item) => {
        ctx.strokeStyle = item.color;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(barX - 5, item.tickY);
        ctx.lineTo(barX + barW + 4, item.tickY);
        ctx.lineTo(barX + barW + 11, item.labelY);
        ctx.stroke();
        ctx.fillStyle = '#334155';
        ctx.font = 'bold 10px sans-serif';
        ctx.fillText(`${item.name}: ${item.jacobiC.toFixed(3)}`, barX + barW + 15, item.labelY + 3);
      });

      const curCY = toCBarY(props.jacobiC);
      ctx.fillStyle = '#2563EB';
      ctx.fillRect(barX - 8, curCY - 2.5, barW + 16, 5);
      ctx.font = 'bold 10.5px sans-serif';
      ctx.fillText(`C_J = ${props.jacobiC.toFixed(2)}`, rightX + 14, pad + cardH - 42);

      ctx.fillStyle = res.l4Stable ? '#047857' : '#B91C1C';
      ctx.font = '10.5px sans-serif';
      ctx.fillText(
        `L₄/L₅: ${res.l4Stable ? 'Stable' : 'Unstable'} (μ_R = ${res.routhCriticalMu.toFixed(4)})`,
        rightX + 14,
        pad + cardH - 24,
      );
      ctx.fillStyle = '#475569';
      ctx.fillText(
        props.showHillForbidden ? 'Shaded = 2Ω_eff < C_J (forbidden)' : 'Hill shading hidden',
        rightX + 14,
        pad + cardH - 9,
      );
      return;
    }

    if (props.mode === 'cel-roche-tides') {
      const res = evaluateRocheAndTides({
        densityRatio: props.densityRatio,
        separationRp: props.separationRp,
        loveNumberK2: props.loveNumberK2,
        phaseLagDeg: props.phaseLagDeg,
        eccentricity: props.tideEccentricity,
      });

      drawCard(ctx, pad, pad, leftW, cardH);
      drawCard(ctx, rightX, pad, rightW, cardH);

      ctx.fillStyle = '#0F172A';
      ctx.font = 'bold 11.5px sans-serif';
      ctx.fillText('Roche Zone & Tidal Bulge', pad + 12, pad + 21);
      ctx.fillText('Tidal Dissipation & Torque', rightX + 12, pad + 21);

      const pxOrigin = pad + 70;
      const pyOrigin = pad + cardH * 0.52;
      const rpPx = Math.max(24, (leftW - 110) / 4.6);

      // Orbit line
      ctx.strokeStyle = '#CBD5E1';
      ctx.lineWidth = 1.2;
      ctx.setLineDash([4, 3]);
      ctx.beginPath();
      ctx.moveTo(pxOrigin, pyOrigin);
      ctx.lineTo(pxOrigin + 4.4 * rpPx, pyOrigin);
      ctx.stroke();
      ctx.setLineDash([]);

      // Roche circles
      const rRigPx = res.rigidRocheRp * rpPx;
      const rFluPx = res.fluidRocheRp * rpPx;

      ctx.save();
      ctx.strokeStyle = '#DC2626';
      ctx.lineWidth = 1.6;
      ctx.setLineDash([5, 3]);
      ctx.beginPath();
      ctx.arc(pxOrigin, pyOrigin, rRigPx, -0.75, 0.75);
      ctx.stroke();

      ctx.strokeStyle = '#D97706';
      ctx.beginPath();
      ctx.arc(pxOrigin, pyOrigin, rFluPx, -0.68, 0.68);
      ctx.stroke();
      ctx.restore();

      ctx.font = 'bold 9.5px sans-serif';
      ctx.fillStyle = '#DC2626';
      ctx.fillText('d_rig', pxOrigin + rRigPx - 14, pyOrigin - rRigPx * 0.68 - 6);
      ctx.fillStyle = '#D97706';
      ctx.fillText('d_flu', pxOrigin + rFluPx - 14, pyOrigin - rFluPx * 0.65 - 6);

      // Quadrupole tidal bulge on primary rotated by delta
      const deltaRad = (props.phaseLagDeg * Math.PI) / 180;
      const stretch = 1 + Math.min(0.45, res.bulgeAmplitude * 1.4);
      ctx.save();
      ctx.translate(pxOrigin, pyOrigin);
      ctx.rotate(-deltaRad * 2.0);
      ctx.fillStyle = 'rgba(59, 130, 246, 0.24)';
      ctx.strokeStyle = '#2563EB';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.ellipse(0, 0, rpPx * stretch, rpPx / Math.sqrt(stretch), 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();

      // Solid planet core
      ctx.fillStyle = '#1D4ED8';
      ctx.beginPath();
      ctx.arc(pxOrigin, pyOrigin, rpPx * 0.88, 0, Math.PI * 2);
      ctx.fill();

      // Satellite at d / R_p
      const satX = pxOrigin + props.separationRp * rpPx;
      const satBaseR = Math.max(9, rpPx * 0.36);
      if (res.status === 'Disrupted (< Rigid)') {
        const spin = props.timeS * 1.1;
        ctx.fillStyle = '#EF4444';
        for (let k = 0; k < 14; k++) {
          const ang = (k / 14) * Math.PI * 2 + spin;
          const dr = ((k % 3) - 1) * 5;
          const sx = satX + Math.cos(ang) * (satBaseR * 0.9 + dr);
          const sy = pyOrigin + Math.sin(ang) * (satBaseR * 1.6 + dr);
          ctx.beginPath();
          ctx.arc(sx, sy, 2.8, 0, Math.PI * 2);
          ctx.fill();
        }
      } else {
        const satStretch =
          res.status === 'Fluid Deformation Zone'
            ? 1.55
            : 1 + Math.min(0.28, 0.35 / (props.separationRp ** 2));
        ctx.fillStyle = res.status === 'Fluid Deformation Zone' ? '#FBBF24' : '#10B981';
        ctx.strokeStyle = '#0F172A';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.ellipse(
          satX,
          pyOrigin,
          satBaseR * satStretch,
          satBaseR / Math.sqrt(satStretch),
          0,
          0,
          Math.PI * 2,
        );
        ctx.fill();
        ctx.stroke();
      }

      ctx.fillStyle = '#0F172A';
      ctx.font = 'bold 10.5px sans-serif';
      ctx.fillText(`Status: ${res.status}`, pad + 14, pad + cardH - 14);

      // Right card: Heating curve P(r/Rp) + torque direction
      const pX = rightX + 38;
      const pY = pad + 44;
      const pW = rightW - 54;
      const pH = cardH - 122;
      const maxP = Math.max(0.05, ...res.heatingCurve.map((c) => c.power));

      ctx.strokeStyle = '#94A3B8';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(pX, pY);
      ctx.lineTo(pX, pY + pH);
      ctx.lineTo(pX + pW, pY + pH);
      ctx.stroke();

      ctx.strokeStyle = '#E11D48';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      res.heatingCurve.forEach((pt, i) => {
        const x = pX + ((pt.rRp - 1.15) / 3.35) * pW;
        const y = pY + pH - (pt.power / maxP) * (pH - 8);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.stroke();

      const curX = pX + ((Math.max(1.15, Math.min(4.5, props.separationRp)) - 1.15) / 3.35) * pW;
      const curY = pY + pH - (res.tidalHeatingNormalized / maxP) * (pH - 8);
      ctx.fillStyle = '#2563EB';
      ctx.beginPath();
      ctx.arc(curX, Math.max(pY + 4, curY), 4.8, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#334155';
      ctx.font = '10.5px sans-serif';
      ctx.fillText(`d_rig = ${res.rigidRocheRp.toFixed(2)} R_p | d_flu = ${res.fluidRocheRp.toFixed(2)} R_p`, rightX + 14, pad + cardH - 42);
      ctx.fillText(`Migration: ${res.migrationDirection}`, rightX + 14, pad + cardH - 25);
      ctx.fillText(`Tidal Torque τ_norm: ${res.tidalTorqueNormalized.toFixed(3)}`, rightX + 14, pad + cardH - 9);
      return;
    }

    // 4. Perturbations & Resonances
    const res = simulatePerturbationsAndResonance({
      j2Coeff: props.j2Coeff,
      inclinationDeg: props.inclinationDeg,
      eccentricity0: props.eccentricity0,
      resonanceRatio: props.resonanceRatio,
      resonanceDetuning: props.resonanceDetuning,
      planetMassSumRatio: props.planetMassSumRatio,
      semiMajorGapRatio: props.semiMajorGapRatio,
    });

    drawCard(ctx, pad, pad, leftW, cardH);
    drawCard(ctx, rightX, pad, rightW, cardH);

    ctx.fillStyle = '#0F172A';
    ctx.font = 'bold 11.5px sans-serif';
    ctx.fillText('Secular Kozai & J₂ Precession', pad + 12, pad + 21);
    ctx.fillText('Resonance Phase & Hill Check', rightX + 12, pad + 21);

    // Left plot: e(t) and i(t)/90
    const lx = pad + 38;
    const ly = pad + 42;
    const lw = leftW - 54;
    const lh = cardH - 108;

    ctx.strokeStyle = '#94A3B8';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(lx, ly);
    ctx.lineTo(lx, ly + lh);
    ctx.lineTo(lx + lw, ly + lh);
    ctx.stroke();

    ctx.strokeStyle = '#E11D48';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    res.secularSeries.forEach((pt, idx) => {
      const x = lx + (idx / Math.max(1, res.secularSeries.length - 1)) * lw;
      const y = ly + lh - Math.min(1, pt.ecc) * (lh - 10);
      if (idx === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.stroke();

    ctx.strokeStyle = '#7C3AED';
    ctx.lineWidth = 2.0;
    ctx.setLineDash([4, 3]);
    ctx.beginPath();
    res.secularSeries.forEach((pt, idx) => {
      const x = lx + (idx / Math.max(1, res.secularSeries.length - 1)) * lw;
      const y = ly + lh - Math.min(1, pt.incDeg / 90) * (lh - 10);
      if (idx === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.font = 'bold 10px sans-serif';
    ctx.fillStyle = '#E11D48';
    ctx.fillText('e(t)', lx + 8, ly + 14);
    ctx.fillStyle = '#7C3AED';
    ctx.fillText('i(t)/90°', lx + 46, ly + 14);

    ctx.fillStyle = '#334155';
    ctx.font = '10.5px sans-serif';
    ctx.fillText(`J₂ Ω̇ = ${res.nodalRate.toFixed(2)} | ω̇ = ${res.apsidalRate.toFixed(2)}`, pad + 14, pad + cardH - 36);
    ctx.fillText(
      `Kozai (>39.2°): ${res.kozaiActive ? 'Active' : 'Weak'} | i_crit = 63.4°`,
      pad + 14,
      pad + cardH - 16,
    );

    // Right plot: Resonance pendulum phase space (phiDeg in [-180, 180], phiDot in [-3.5, 3.5])
    const rx = rightX + 34;
    const ry = pad + 44;
    const rw = rightW - 50;
    const rh = cardH - 134;
    const midY = ry + 0.5 * rh;

    ctx.strokeStyle = '#94A3B8';
    ctx.lineWidth = 1;
    ctx.strokeRect(rx, ry, rw, rh);
    ctx.beginPath();
    ctx.moveTo(rx, midY);
    ctx.lineTo(rx + rw, midY);
    ctx.moveTo(rx + 0.5 * rw, ry);
    ctx.lineTo(rx + 0.5 * rw, ry + rh);
    ctx.stroke();

    // Separatrix curve phiDot = +/- 2 * 1.2 * cos(phi/2)
    const omegaLib = 1.2;
    const yScale = (rh * 0.44) / 3.8;
    const toPhiX = (deg: number) => rx + ((deg + 180) / 360) * rw;
    const toPhiY = (v: number) => midY - Math.max(-3.8, Math.min(3.8, v)) * yScale;

    ctx.save();
    ctx.strokeStyle = '#DC2626';
    ctx.lineWidth = 1.4;
    ctx.setLineDash([4, 3]);
    for (const sign of [1, -1]) {
      ctx.beginPath();
      for (let d = -180; d <= 180; d += 6) {
        const rad = (d * Math.PI) / 180;
        const vSep = sign * 2 * omegaLib * Math.cos(0.5 * rad);
        const sx = toPhiX(d);
        const sy = toPhiY(vSep);
        if (d === -180) ctx.moveTo(sx, sy);
        else ctx.lineTo(sx, sy);
      }
      ctx.stroke();
    }
    ctx.restore();

    // Trajectory dots/lines (avoid wrap jump)
    ctx.strokeStyle = res.isLibrating ? '#059669' : '#2563EB';
    ctx.lineWidth = 2.0;
    ctx.beginPath();
    res.resonancePhaseSeries.forEach((pt, idx) => {
      const sx = toPhiX(pt.phiDeg);
      const sy = toPhiY(pt.phiDot);
      const prev = res.resonancePhaseSeries[idx - 1];
      if (idx === 0 || (prev && Math.abs(pt.phiDeg - prev.phiDeg) > 160)) {
        ctx.moveTo(sx, sy);
      } else {
        ctx.lineTo(sx, sy);
      }
    });
    ctx.stroke();

    const rIdx = Math.floor((((props.timeS * 0.25) % 1 + 1) % 1) * (res.resonancePhaseSeries.length - 1));
    const rNow = res.resonancePhaseSeries[rIdx] ?? res.resonancePhaseSeries[0];
    if (rNow) {
      ctx.fillStyle = res.isLibrating ? '#047857' : '#1D4ED8';
      ctx.beginPath();
      ctx.arc(toPhiX(rNow.phiDeg), toPhiY(rNow.phiDot), 4.5, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.fillStyle = res.isLibrating ? '#047857' : '#1D4ED8';
    ctx.font = 'bold 10.5px sans-serif';
    ctx.fillText(
      `Resonance ${props.resonanceRatio}: ${res.isLibrating ? 'Librating (Locked)' : 'Circulating'}`,
      rightX + 14,
      pad + cardH - 54,
    );

    ctx.fillStyle = res.hillStable ? '#047857' : '#B91C1C';
    ctx.font = '10.5px sans-serif';
    ctx.fillText(
      `Δa / R_H = ${res.deltaAOverHill.toFixed(2)} vs 2√3 = ${res.gladmanThreshold.toFixed(2)}`,
      rightX + 14,
      pad + cardH - 36,
    );
    ctx.fillStyle = '#334155';
    ctx.fillText(
      res.hillStable ? 'Two-planet Hill stable' : 'Hill crossing risk (< 3.46 R_H)',
      rightX + 14,
      pad + cardH - 18,
    );
  }, [size, props]);

  return (
    <div ref={containerRef} className="w-full overflow-hidden rounded-lg border border-slate-200 bg-white">
      <canvas
        ref={canvasRef}
        style={{ width: size.width, height: size.height }}
        className="block w-full"
      />
    </div>
  );
}
