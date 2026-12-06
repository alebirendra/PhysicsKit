import { useEffect, useRef, useState } from 'react';
import type { DisplayOptionsState } from '../../components/simulation/SimulationWorkspace';
import {
  computeStructureAndTransport,
  evaluateLJCoulomb,
  simulateLJFluidBox,
  simulateThermostatBarostat,
} from '../../services/physics/molecularDynamicsMath';

export type MolecularDynamicsCanvasMode =
  | 'md-lennard-jones-forces'
  | 'md-pbc-verlet'
  | 'md-nvt-thermostat-barostat'
  | 'md-structure-transport';

export interface MolecularDynamicsCanvasProps {
  mode: MolecularDynamicsCanvasMode;
  timeS: number;
  displayOptions: DisplayOptionsState;
  // 1. LJ & Coulomb
  epsilon: number;
  sigma: number;
  cutoffRc: number;
  qProduct: number;
  kappa: number;
  // 2. Fluid Box PBC & Verlet
  numAtoms: number;
  boxLength: number;
  fluidTemp: number;
  usePbc: boolean;
  showNeighborShell: boolean;
  // 3. Thermostat & Barostat
  ensembleMode: 'nve' | 'berendsen-nvt' | 'langevin-nvt' | 'npt-barostat';
  targetTemp: number;
  targetPressure: number;
  couplingTau: number;
  // 4. g(r), MSD & Block Errors
  densityRho: number;
  transportTemp: number;
  maxLagTime: number;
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

export function MolecularDynamicsCanvas(props: MolecularDynamicsCanvasProps) {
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

    const pad = 16;

    if (props.mode === 'md-lennard-jones-forces') {
      const res = evaluateLJCoulomb({
        epsilon: props.epsilon,
        sigma: props.sigma,
        cutoffRc: props.cutoffRc,
        qProduct: props.qProduct,
        kappa: props.kappa,
      });

      const leftW = Math.floor((W - pad * 3) * 0.56);
      const rightW = W - pad * 3 - leftW;
      const cardH = H - pad * 2;
      drawCard(ctx, pad, pad, leftW, cardH);
      drawCard(ctx, pad * 2 + leftW, pad, rightW, cardH);

      // Left Card: U_LJ(r), U_shifted(r), and F_LJ(r)
      const lx = pad + 42;
      const ly = pad + 44;
      const lw = leftW - 58;
      const lh = cardH - 82;

      ctx.fillStyle = '#0F172A';
      ctx.font = 'bold 11.5px sans-serif';
      ctx.fillText('Lennard-Jones U(r) & Force F(r)', pad + 14, pad + 24);

      const rMinPlot = res.samples[0].r;
      const rMaxPlot = res.samples[res.samples.length - 1].r;
      const yMax = Math.max(2.6, 2.2 * props.epsilon);
      const yMin = -Math.max(1.8, 1.5 * props.epsilon);
      const toX = (r: number) => lx + ((r - rMinPlot) / (rMaxPlot - rMinPlot)) * lw;
      const toY = (val: number) => ly + lh - ((val - yMin) / (yMax - yMin)) * lh;

      const yZero = toY(0);
      ctx.strokeStyle = '#94A3B8';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(lx, yZero);
      ctx.lineTo(lx + lw, yZero);
      ctx.moveTo(lx, ly);
      ctx.lineTo(lx, ly + lh);
      ctx.stroke();

      // Cutoff marker
      const xRc = toX(props.cutoffRc);
      ctx.save();
      ctx.strokeStyle = '#D97706';
      ctx.setLineDash([4, 3]);
      ctx.beginPath();
      ctx.moveTo(xRc, ly);
      ctx.lineTo(xRc, ly + lh);
      ctx.stroke();
      ctx.restore();
      ctx.fillStyle = '#B45309';
      ctx.font = 'bold 10px sans-serif';
      ctx.fillText('r_c', xRc + 4, ly + 14);

      const plotCurve = (
        getter: (s: (typeof res.samples)[0]) => number,
        color: string,
        width: number,
        dashed = false,
      ) => {
        ctx.save();
        ctx.strokeStyle = color;
        ctx.lineWidth = width;
        if (dashed) ctx.setLineDash([5, 4]);
        ctx.beginPath();
        res.samples.forEach((s, i) => {
          const px = toX(s.r);
          const py = Math.max(ly, Math.min(ly + lh, toY(getter(s))));
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        });
        ctx.stroke();
        ctx.restore();
      };

      plotCurve((s) => s.uLJ, '#2563EB', 2.4);
      plotCurve((s) => s.uShifted, '#059669', 2.0, true);
      plotCurve((s) => s.fLJ * 0.28, '#DC2626', 1.8);

      // Well minimum marker
      const xm = toX(res.rMin);
      const ym = toY(res.uMin);
      ctx.fillStyle = '#DC2626';
      ctx.beginPath();
      ctx.arc(xm, ym, 4.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.font = '10px sans-serif';
      ctx.fillText(`r_min = ${res.rMin.toFixed(2)}`, xm + 6, Math.min(ly + lh - 6, ym + 12));

      // Legend
      ctx.font = '10px sans-serif';
      ctx.fillStyle = '#2563EB';
      ctx.fillText('— U_LJ(r)', lx + 6, ly + 12);
      ctx.fillStyle = '#059669';
      ctx.fillText('-- U_shift', lx + 74, ly + 12);
      ctx.fillStyle = '#DC2626';
      ctx.fillText('— 0.28 F(r)', lx + 142, ly + 12);
      ctx.fillStyle = '#475569';
      ctx.fillText(`r (${rMinPlot.toFixed(1)} → ${rMaxPlot.toFixed(1)} nm)`, lx + lw - 110, ly + lh + 18);

      // Right Card: Coulomb 1/r vs Screened Yukawa
      const rx0 = pad * 2 + leftW;
      const rx = rx0 + 42;
      const rw = rightW - 56;

      ctx.fillStyle = '#0F172A';
      ctx.font = 'bold 11.5px sans-serif';
      ctx.fillText('Coulomb 1/r vs. Yukawa Screen', rx0 + 14, pad + 24);

      const cMin = -2.2;
      const cMax = 2.2;
      const toCX = (r: number) => rx + ((r - rMinPlot) / (rMaxPlot - rMinPlot)) * rw;
      const toCY = (v: number) => ly + lh - ((v - cMin) / (cMax - cMin)) * lh;

      ctx.strokeStyle = '#94A3B8';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(rx, toCY(0));
      ctx.lineTo(rx + rw, toCY(0));
      ctx.moveTo(rx, ly);
      ctx.lineTo(rx, ly + lh);
      ctx.stroke();

      const plotCoulomb = (
        getter: (s: (typeof res.samples)[0]) => number,
        color: string,
        dashed = false,
      ) => {
        ctx.save();
        ctx.strokeStyle = color;
        ctx.lineWidth = 2.2;
        if (dashed) ctx.setLineDash([5, 4]);
        ctx.beginPath();
        res.samples.forEach((s, i) => {
          const px = toCX(s.r);
          const py = Math.max(ly, Math.min(ly + lh, toCY(getter(s))));
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        });
        ctx.stroke();
        ctx.restore();
      };

      plotCoulomb((s) => s.uCoulomb, '#64748B', true);
      plotCoulomb((s) => s.uScreened, '#7C3AED', false);

      ctx.font = '10px sans-serif';
      ctx.fillStyle = '#475569';
      ctx.fillText('-- Bare q₁q₂ / r', rx + 8, ly + 14);
      ctx.fillStyle = '#7C3AED';
      ctx.fillText(`— Screened (κ = ${props.kappa.toFixed(1)})`, rx + 8, ly + 28);
      ctx.fillStyle = '#334155';
      ctx.fillText('Pair Distance r', rx + rw - 82, ly + lh + 18);
    } else if (props.mode === 'md-pbc-verlet') {
      const animSteps = 12 + Math.floor((props.timeS * 14) % 140);
      const res = simulateLJFluidBox({
        numAtoms: props.numAtoms,
        boxLength: props.boxLength,
        targetTemp: props.fluidTemp,
        cutoffRc: Math.min(2.3, props.boxLength * 0.45),
        dt: 0.006,
        steps: animSteps,
        usePbc: props.usePbc,
        seed: 42,
      });

      const leftW = Math.floor((W - pad * 3) * 0.52);
      const rightW = W - pad * 3 - leftW;
      const cardH = H - pad * 2;
      drawCard(ctx, pad, pad, leftW, cardH);
      drawCard(ctx, pad * 2 + leftW, pad, rightW, cardH);

      // Left Card: 2D Periodic Box
      ctx.fillStyle = '#0F172A';
      ctx.font = 'bold 11.5px sans-serif';
      ctx.fillText(
        props.usePbc ? '2D LJ Periodic Box (PBC)' : '2D LJ Reflecting Box',
        pad + 14,
        pad + 24,
      );

      const boxSide = Math.min(leftW - 44, cardH - 76);
      const bx0 = pad + (leftW - boxSide) / 2;
      const by0 = pad + 42;
      const scale = boxSide / props.boxLength;

      ctx.fillStyle = '#F8FAFC';
      ctx.strokeStyle = props.usePbc ? '#2563EB' : '#475569';
      ctx.lineWidth = 2;
      if (props.usePbc) {
        ctx.save();
        ctx.setLineDash([6, 4]);
        ctx.fillRect(bx0, by0, boxSide, boxSide);
        ctx.strokeRect(bx0, by0, boxSide, boxSide);
        ctx.restore();
      } else {
        ctx.fillRect(bx0, by0, boxSide, boxSide);
        ctx.strokeRect(bx0, by0, boxSide, boxSide);
      }

      const tagged = res.atoms[res.taggedAtomIndex];
      const rcActual = Math.min(2.3, props.boxLength * 0.45);
      const rListActual = Math.min(props.boxLength * 0.49, rcActual + 0.35);

      if (props.showNeighborShell && tagged) {
        const tx = bx0 + tagged.x * scale;
        const ty = by0 + (props.boxLength - tagged.y) * scale;
        ctx.save();
        ctx.beginPath();
        ctx.rect(bx0, by0, boxSide, boxSide);
        ctx.clip();

        ctx.fillStyle = 'rgba(217, 119, 6, 0.12)';
        ctx.strokeStyle = '#D97706';
        ctx.setLineDash([4, 3]);
        ctx.beginPath();
        ctx.arc(tx, ty, rListActual * scale, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = 'rgba(37, 99, 235, 0.14)';
        ctx.strokeStyle = '#2563EB';
        ctx.setLineDash([]);
        ctx.beginPath();
        ctx.arc(tx, ty, rcActual * scale, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }

      const neighborSet = new Set(res.taggedNeighborIndices);
      res.atoms.forEach((atom, i) => {
        const px = bx0 + atom.x * scale;
        const py = by0 + (props.boxLength - atom.y) * scale;
        const isTagged = i === res.taggedAtomIndex;
        const isNeighbor = neighborSet.has(i);

        ctx.fillStyle = isTagged ? '#DC2626' : isNeighbor && props.showNeighborShell ? '#059669' : '#2563EB';
        ctx.beginPath();
        ctx.arc(px, py, Math.max(4, 0.42 * scale), 0, Math.PI * 2);
        ctx.fill();

        // Velocity vector arrow
        ctx.strokeStyle = '#0F172A';
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(px + atom.vx * 8, py - atom.vy * 8);
        ctx.stroke();
      });

      ctx.fillStyle = '#475569';
      ctx.font = '10px sans-serif';
      ctx.fillText(
        `Pairs: ${res.neighborPairsCount} / ${res.allPairsCount} (${res.neighborSpeedupRatio.toFixed(1)}× speedup)`,
        bx0,
        by0 + boxSide + 18,
      );

      // Right Card: Velocity-Verlet NVE Energy Trace
      const rx0 = pad * 2 + leftW;
      const rx = rx0 + 44;
      const ry = pad + 44;
      const rw = rightW - 58;
      const rh = cardH - 82;

      ctx.fillStyle = '#0F172A';
      ctx.font = 'bold 11.5px sans-serif';
      ctx.fillText('NVE Energy: K(t), U(t) & Total E', rx0 + 14, pad + 24);

      const vals = res.history.flatMap((h) => [h.kinetic, h.potential, h.total]);
      const eMin = Math.min(...vals) - 2;
      const eMax = Math.max(...vals) + 2;
      const tMax = Math.max(0.05, res.history[res.history.length - 1].t);

      const toEX = (t: number) => rx + (t / tMax) * rw;
      const toEY = (e: number) => ry + rh - ((e - eMin) / Math.max(1e-4, eMax - eMin)) * rh;

      ctx.strokeStyle = '#94A3B8';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(rx, ry + rh);
      ctx.lineTo(rx + rw, ry + rh);
      ctx.moveTo(rx, ry);
      ctx.lineTo(rx, ry + rh);
      ctx.stroke();

      const drawSeries = (getter: (h: (typeof res.history)[0]) => number, color: string, lw = 2.1) => {
        ctx.strokeStyle = color;
        ctx.lineWidth = lw;
        ctx.beginPath();
        res.history.forEach((h, i) => {
          const px = toEX(h.t);
          const py = toEY(getter(h));
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        });
        ctx.stroke();
      };

      drawSeries((h) => h.potential, '#DC2626', 2.0);
      drawSeries((h) => h.kinetic, '#2563EB', 2.0);
      drawSeries((h) => h.total, '#059669', 2.7);

      ctx.font = '10px sans-serif';
      ctx.fillStyle = '#059669';
      ctx.fillText(`— Total E (drift ${res.energyDriftPct.toFixed(2)}%)`, rx + 6, ry + 12);
      ctx.fillStyle = '#2563EB';
      ctx.fillText('— Kinetic K(t)', rx + 6, ry + 26);
      ctx.fillStyle = '#DC2626';
      ctx.fillText('— Potential U(t)', rx + 100, ry + 26);
      ctx.fillStyle = '#475569';
      ctx.fillText('Simulation time t*', rx + rw - 88, ry + rh + 18);
    } else if (props.mode === 'md-nvt-thermostat-barostat') {
      const res = simulateThermostatBarostat({
        mode: props.ensembleMode,
        targetTemp: props.targetTemp,
        targetPressure: props.targetPressure,
        couplingTau: props.couplingTau,
        initialTemp: 2.4,
        totalSteps: 180,
      });

      const leftW = Math.floor((W - pad * 3) * 0.5);
      const rightW = W - pad * 3 - leftW;
      const cardH = H - pad * 2;
      drawCard(ctx, pad, pad, leftW, cardH);
      drawCard(ctx, pad * 2 + leftW, pad, rightW, cardH);

      // Left Card: Temperature Trajectory T*(t)
      const lx = pad + 42;
      const ly = pad + 44;
      const lw = leftW - 58;
      const lh = cardH - 82;

      ctx.fillStyle = '#0F172A';
      ctx.font = 'bold 11.5px sans-serif';
      ctx.fillText('Temperature T*(t)', pad + 14, pad + 24);

      const tMax = res.series[res.series.length - 1].t;
      const tempMin = 0.0;
      const tempMax = 3.2;
      const toTX = (t: number) => lx + (t / tMax) * lw;
      const toTY = (temp: number) => ly + lh - ((temp - tempMin) / (tempMax - tempMin)) * lh;

      ctx.strokeStyle = '#94A3B8';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(lx, ly + lh);
      ctx.lineTo(lx + lw, ly + lh);
      ctx.moveTo(lx, ly);
      ctx.lineTo(lx, ly + lh);
      ctx.stroke();

      // Target Temp line
      const yTarg = toTY(props.targetTemp);
      ctx.save();
      ctx.strokeStyle = '#059669';
      ctx.setLineDash([5, 4]);
      ctx.beginPath();
      ctx.moveTo(lx, yTarg);
      ctx.lineTo(lx + lw, yTarg);
      ctx.stroke();
      ctx.restore();
      ctx.fillStyle = '#059669';
      ctx.font = 'bold 10px sans-serif';
      ctx.fillText(`T_target = ${props.targetTemp.toFixed(2)}`, lx + 8, yTarg - 6);

      ctx.strokeStyle = '#2563EB';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      res.series.forEach((s, i) => {
        const px = toTX(s.t);
        const py = Math.max(ly, Math.min(ly + lh, toTY(s.temperature)));
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.stroke();

      ctx.fillStyle = '#475569';
      ctx.font = '10px sans-serif';
      ctx.fillText(`σ_T = ${res.tempStdDev.toFixed(3)}`, lx + lw - 68, ly + 14);
      ctx.fillText('Time t*', lx + lw - 42, ly + lh + 18);

      // Right Card: Pressure P*(t) & Box Side L(t)
      const rx0 = pad * 2 + leftW;
      const rx = rx0 + 44;
      const rw = rightW - 58;

      ctx.fillStyle = '#0F172A';
      ctx.font = 'bold 11.5px sans-serif';
      ctx.fillText('Virial P*(t) & Box Size L(t)', rx0 + 14, pad + 24);

      const pMax = 3.6;
      const toPX = (t: number) => rx + (t / tMax) * rw;
      const toPY = (p: number) => ly + lh - (p / pMax) * lh;

      ctx.strokeStyle = '#94A3B8';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(rx, ly + lh);
      ctx.lineTo(rx + rw, ly + lh);
      ctx.moveTo(rx, ly);
      ctx.lineTo(rx, ly + lh);
      ctx.stroke();

      if (props.ensembleMode === 'npt-barostat') {
        const yP = toPY(props.targetPressure);
        ctx.save();
        ctx.strokeStyle = '#D97706';
        ctx.setLineDash([5, 4]);
        ctx.beginPath();
        ctx.moveTo(rx, yP);
        ctx.lineTo(rx + rw, yP);
        ctx.stroke();
        ctx.restore();
        ctx.fillStyle = '#B45309';
        ctx.font = 'bold 10px sans-serif';
        ctx.fillText(`P_target = ${props.targetPressure.toFixed(2)}`, rx + 8, yP - 6);
      }

      ctx.strokeStyle = '#DC2626';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      res.series.forEach((s, i) => {
        const px = toPX(s.t);
        const py = Math.max(ly, Math.min(ly + lh, toPY(s.pressure)));
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.stroke();

      // Box length overlay scaled by 0.25
      ctx.strokeStyle = '#7C3AED';
      ctx.lineWidth = 2.0;
      ctx.beginPath();
      res.series.forEach((s, i) => {
        const px = toPX(s.t);
        const py = Math.max(ly, Math.min(ly + lh, toPY(s.boxLength * 0.25)));
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.stroke();

      ctx.font = '10px sans-serif';
      ctx.fillStyle = '#DC2626';
      ctx.fillText('— Virial P*(t)', rx + 6, ly + 12);
      ctx.fillStyle = '#7C3AED';
      ctx.fillText(`— 0.25 L(t) (L=${res.finalBoxLength.toFixed(2)})`, rx + 6, ly + 25);
      ctx.fillStyle = '#475569';
      ctx.fillText('Time t*', rx + rw - 42, ly + lh + 18);
    } else {
      // md-structure-transport
      const res = computeStructureAndTransport({
        densityRho: props.densityRho,
        temperature: props.transportTemp,
        maxTime: props.maxLagTime,
      });

      const leftW = Math.floor((W - pad * 3) * 0.5);
      const rightW = W - pad * 3 - leftW;
      const cardH = H - pad * 2;
      drawCard(ctx, pad, pad, leftW, cardH);
      drawCard(ctx, pad * 2 + leftW, pad, rightW, cardH);

      // Left Card: Radial Distribution Function g(r)
      const lx = pad + 42;
      const ly = pad + 44;
      const lw = leftW - 58;
      const lh = cardH - 82;

      ctx.fillStyle = '#0F172A';
      ctx.font = 'bold 11.5px sans-serif';
      ctx.fillText(`Radial g(r) (${res.phaseLabel})`, pad + 14, pad + 24);

      const gMax = Math.max(3.4, res.firstPeakG * 1.12);
      const r0 = res.rdf[0].r;
      const r1 = res.rdf[res.rdf.length - 1].r;
      const toGX = (r: number) => lx + ((r - r0) / (r1 - r0)) * lw;
      const toGY = (g: number) => ly + lh - (g / gMax) * lh;

      ctx.strokeStyle = '#94A3B8';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(lx, ly + lh);
      ctx.lineTo(lx + lw, ly + lh);
      ctx.moveTo(lx, ly);
      ctx.lineTo(lx, ly + lh);
      ctx.stroke();

      // Bulk baseline g = 1
      ctx.save();
      ctx.strokeStyle = '#059669';
      ctx.setLineDash([4, 3]);
      ctx.beginPath();
      ctx.moveTo(lx, toGY(1));
      ctx.lineTo(lx + lw, toGY(1));
      ctx.stroke();
      ctx.restore();
      ctx.fillStyle = '#059669';
      ctx.font = 'bold 10px sans-serif';
      ctx.fillText('g = 1', lx + lw - 32, toGY(1) - 5);

      ctx.strokeStyle = '#2563EB';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      res.rdf.forEach((pt, i) => {
        const px = toGX(pt.r);
        const py = toGY(pt.g);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.stroke();

      ctx.fillStyle = '#DC2626';
      ctx.beginPath();
      ctx.arc(toGX(res.firstPeakR), toGY(res.firstPeakG), 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.font = '10px sans-serif';
      ctx.fillText(
        `Peak g(${res.firstPeakR.toFixed(2)}) = ${res.firstPeakG.toFixed(2)} · N_c = ${res.coordinationNumber.toFixed(1)}`,
        lx + 10,
        ly + 14,
      );
      ctx.fillStyle = '#475569';
      ctx.fillText('Pair distance r/σ', lx + lw - 86, ly + lh + 18);

      // Right Card: Mean-Square Displacement & Ballistic/Diffusive References
      const rx0 = pad * 2 + leftW;
      const rx = rx0 + 44;
      const rw = rightW - 58;

      ctx.fillStyle = '#0F172A';
      ctx.font = 'bold 11.5px sans-serif';
      ctx.fillText('Mean-Square Displacement & D*', rx0 + 14, pad + 24);

      const msdMax = Math.max(0.8, res.msdCurve[res.msdCurve.length - 1].diffusiveRef * 1.15);
      const tMax = res.msdCurve[res.msdCurve.length - 1].t;
      const toMX = (t: number) => rx + (t / tMax) * rw;
      const toMY = (m: number) => ly + lh - (m / msdMax) * lh;

      ctx.strokeStyle = '#94A3B8';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(rx, ly + lh);
      ctx.lineTo(rx + rw, ly + lh);
      ctx.moveTo(rx, ly);
      ctx.lineTo(rx, ly + lh);
      ctx.stroke();

      // Diffusive slope reference 4Dt
      ctx.save();
      ctx.strokeStyle = '#D97706';
      ctx.setLineDash([5, 4]);
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      res.msdCurve.forEach((pt, i) => {
        const px = toMX(pt.t);
        const py = Math.max(ly, toMY(pt.diffusiveRef));
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.stroke();
      ctx.restore();

      // Exact MSD(t)
      ctx.strokeStyle = '#2563EB';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      res.msdCurve.forEach((pt, i) => {
        const px = toMX(pt.t);
        const py = Math.max(ly, toMY(pt.msd));
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.stroke();

      ctx.font = '10px sans-serif';
      ctx.fillStyle = '#2563EB';
      ctx.fillText(`— MSD(t) (D* = ${res.diffusionCoeff.toFixed(3)})`, rx + 8, ly + 14);
      ctx.fillStyle = '#B45309';
      ctx.fillText('-- 4 D* t asymptote', rx + 8, ly + 28);
      ctx.fillStyle = '#334155';
      ctx.fillText(`g_ineff ≈ ${res.statisticalInefficiency.toFixed(1)} (block plateau)`, rx + 8, ly + 42);
      ctx.fillStyle = '#475569';
      ctx.fillText('Lag time t*', rx + rw - 58, ly + lh + 18);
    }

    ctx.restore();
  }, [size, props]);

  return (
    <div ref={containerRef} className="w-full">
      <canvas
        ref={canvasRef}
        data-testid="molecular-dynamics-canvas"
        style={{ width: size.width, height: size.height }}
        className="block rounded-xl border border-slate-200 bg-slate-50"
      />
    </div>
  );
}
