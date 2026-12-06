import { useEffect, useRef, useState } from 'react';
import type { DisplayOptionsState } from '../../components/simulation/SimulationWorkspace';
import {
  logBinomial,
  maxwellSpeedPdf,
  solveEnsemblePartition,
  solveErgodicAndEntropy,
  solveLiouvilleEnsemble,
  solveMaxwellEquipartition,
} from '../../services/physics/statisticalMechanicsMath';

export type StatisticalMechanicsCanvasMode =
  | 'sm-phase-liouville'
  | 'sm-ensembles-partition'
  | 'sm-equipartition-maxwell'
  | 'sm-ergodic-entropy';

export interface StatisticalMechanicsCanvasProps {
  mode: StatisticalMechanicsCanvasMode;
  timeS: number;
  displayOptions: DisplayOptionsState;
  // 1. Phase & Liouville
  alphaAnharmonic: number;
  springK: number;
  patchRadius: number;
  // 2. Ensembles & Partition
  ensembleMode: 'microcanonical' | 'canonical' | 'grand-canonical';
  temperatureK: number;
  levelSpacingMeV: number;
  chemicalPotentialMeV: number;
  leftParticlesN: number;
  // 3. Maxwell & Equipartition
  mbTempK: number;
  molarMassG: number;
  quadraticDof: number;
  // 4. Ergodic & Entropy
  omegaRatio: number;
  totalGasParticles: number;
  swapSpeed: number;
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

export function StatisticalMechanicsCanvas(props: StatisticalMechanicsCanvasProps) {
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

    if (props.mode === 'sm-phase-liouville') {
      const tAnim = props.timeS % 12;
      const res = solveLiouvilleEnsemble({
        timeS: tAnim,
        alphaAnharmonic: props.alphaAnharmonic,
        springK: props.springK,
        mass: 1.0,
        patchRadius: props.patchRadius,
        centerQ: 1.6,
        centerP: 0.4,
      });

      const leftW = Math.floor((W - pad * 3) * 0.62);
      const rightW = W - pad * 3 - leftW;
      const cardH = H - pad * 2;
      drawCard(ctx, pad, pad, leftW, cardH);
      drawCard(ctx, pad * 2 + leftW, pad, rightW, cardH);

      // Left: Phase space (q, p)
      ctx.fillStyle = '#0F172A';
      ctx.font = 'bold 13px sans-serif';
      ctx.fillText('Phase Plane (q, p) & Liouville Flow', pad + 14, pad + 24);

      const cx = pad + leftW * 0.5;
      const cy = pad + cardH * 0.54;
      const scaleQ = (leftW - 56) / 6.2;
      const scaleP = (cardH - 86) / 6.2;
      const toPx = (q: number, p: number) => ({
        x: cx + q * scaleQ,
        y: cy - p * scaleP,
      });

      // Axes
      ctx.strokeStyle = '#94A3B8';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(pad + 20, cy);
      ctx.lineTo(pad + leftW - 20, cy);
      ctx.moveTo(cx, pad + 40);
      ctx.lineTo(cx, pad + cardH - 22);
      ctx.stroke();

      if (props.displayOptions.showAxisLabels) {
        ctx.fillStyle = '#475569';
        ctx.font = '600 11px sans-serif';
        ctx.fillText('q (m)', pad + leftW - 42, cy - 8);
        ctx.fillText('p (kg·m/s)', cx + 8, pad + 52);
      }

      // Iso-energy contours
      const energies = [1.0, 2.5, 5.0];
      ctx.save();
      ctx.strokeStyle = '#E2E8F0';
      ctx.setLineDash([4, 4]);
      for (const E of energies) {
        ctx.beginPath();
        let started = false;
        for (let q = -2.8; q <= 2.8; q += 0.05) {
          const V = 0.5 * props.springK * q * q + 0.25 * props.alphaAnharmonic * q ** 4;
          if (V <= E) {
            const pPos = Math.sqrt(2 * (E - V));
            const pt = toPx(q, pPos);
            if (!started) {
              ctx.moveTo(pt.x, pt.y);
              started = true;
            } else ctx.lineTo(pt.x, pt.y);
          }
        }
        for (let q = 2.8; q >= -2.8; q -= 0.05) {
          const V = 0.5 * props.springK * q * q + 0.25 * props.alphaAnharmonic * q ** 4;
          if (V <= E) {
            const pNeg = -Math.sqrt(2 * (E - V));
            const pt = toPx(q, pNeg);
            ctx.lineTo(pt.x, pt.y);
          }
        }
        ctx.closePath();
        ctx.stroke();
      }
      ctx.restore();

      // Ghost initial circle at t=0
      const initRes = solveLiouvilleEnsemble({
        timeS: 0,
        alphaAnharmonic: props.alphaAnharmonic,
        springK: props.springK,
        mass: 1.0,
        patchRadius: props.patchRadius,
        centerQ: 1.6,
        centerP: 0.4,
      });
      ctx.save();
      ctx.strokeStyle = '#94A3B8';
      ctx.setLineDash([4, 3]);
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      initRes.boundaryPoints.forEach((pt, idx) => {
        const px = toPx(pt.q, pt.p);
        if (idx === 0) ctx.moveTo(px.x, px.y);
        else ctx.lineTo(px.x, px.y);
      });
      ctx.closePath();
      ctx.stroke();
      ctx.restore();

      // Evolved Liouville patch
      ctx.save();
      ctx.fillStyle = 'rgba(37, 99, 235, 0.20)';
      ctx.strokeStyle = '#2563EB';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      res.boundaryPoints.forEach((pt, idx) => {
        const px = toPx(pt.q, pt.p);
        if (idx === 0) ctx.moveTo(px.x, px.y);
        else ctx.lineTo(px.x, px.y);
      });
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      for (const pt of res.interiorPoints) {
        const px = toPx(pt.q, pt.p);
        ctx.fillStyle = '#1D4ED8';
        ctx.beginPath();
        ctx.arc(px.x, px.y, 2.7, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      // Right card: Area Conservation Gauge & Diagnostics
      const rx = pad * 2 + leftW;
      ctx.fillStyle = '#0F172A';
      ctx.font = 'bold 13px sans-serif';
      ctx.fillText('Incompressible Area', rx + 14, pad + 24);

      const barBaseY = pad + 188;
      const barW = Math.min(54, rightW * 0.24);
      const b1x = rx + rightW * 0.28 - barW / 2;
      const b2x = rx + rightW * 0.72 - barW / 2;
      const maxBarH = 112;
      const h1 = maxBarH;
      const h2 = maxBarH * Math.min(1.2, res.areaRatio);

      ctx.strokeStyle = '#CBD5E1';
      ctx.beginPath();
      ctx.moveTo(rx + 18, barBaseY);
      ctx.lineTo(rx + rightW - 18, barBaseY);
      ctx.stroke();

      ctx.fillStyle = '#94A3B8';
      ctx.beginPath();
      ctx.roundRect(b1x, barBaseY - h1, barW, h1, 4);
      ctx.fill();

      ctx.fillStyle = '#059669';
      ctx.beginPath();
      ctx.roundRect(b2x, barBaseY - h2, barW, h2, 4);
      ctx.fill();

      ctx.fillStyle = '#334155';
      ctx.font = '600 11px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('A(0)', b1x + barW / 2, barBaseY + 16);
      ctx.fillText('A(t)', b2x + barW / 2, barBaseY + 16);
      ctx.fillStyle = '#047857';
      ctx.fillText(res.currentArea.toFixed(3), b2x + barW / 2, barBaseY - h2 - 8);
      ctx.fillStyle = '#475569';
      ctx.fillText(res.initialArea.toFixed(3), b1x + barW / 2, barBaseY - h1 - 8);

      ctx.textAlign = 'left';
      ctx.fillStyle = '#0F172A';
      ctx.font = '600 12px sans-serif';
      ctx.fillText(`t = ${tAnim.toFixed(2)} s`, rx + 18, pad + 240);
      ctx.fillText(`A(t)/A(0) = ${(res.areaRatio * 100).toFixed(2)}%`, rx + 18, pad + 262);
      ctx.fillText(`div(q̇, ṗ) = 0.000`, rx + 18, pad + 284);
      ctx.fillStyle = '#2563EB';
      ctx.fillText(`⟨H⟩ = ${res.meanEnergy.toFixed(2)} J`, rx + 18, pad + 306);
    } else if (props.mode === 'sm-ensembles-partition') {
      const res = solveEnsemblePartition({
        temperatureK: props.temperatureK,
        levelSpacingMeV: props.levelSpacingMeV,
        chemicalPotentialMeV: props.chemicalPotentialMeV,
        totalParticlesN: 24,
        leftParticlesN: props.leftParticlesN,
        numLevels: 8,
        ensembleMode: props.ensembleMode,
      });

      const leftW = Math.floor((W - pad * 3) * 0.54);
      const rightW = W - pad * 3 - leftW;
      const cardH = H - pad * 2;
      drawCard(ctx, pad, pad, leftW, cardH);
      drawCard(ctx, pad * 2 + leftW, pad, rightW, cardH);

      // Left Card: Population or Microcanonical Ω
      ctx.fillStyle = '#0F172A';
      ctx.font = 'bold 13px sans-serif';
      const leftTitle =
        props.ensembleMode === 'microcanonical'
          ? 'Microstate Multiplicity ln Ω(N, n_L)'
          : 'Boltzmann Level Weights P_n';
      ctx.fillText(leftTitle, pad + 14, pad + 24);

      const gx = pad + 42;
      const gy = pad + 46;
      const gw = leftW - 64;
      const gh = cardH - 86;

      ctx.strokeStyle = '#94A3B8';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(gx, gy);
      ctx.lineTo(gx, gy + gh);
      ctx.lineTo(gx + gw, gy + gh);
      ctx.stroke();

      if (props.ensembleMode === 'microcanonical') {
        const N = 24;
        const maxLog = logBinomial(N, 12);
        ctx.strokeStyle = '#2563EB';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        for (let k = 0; k <= N; k++) {
          const val = logBinomial(N, k);
          const px = gx + (k / N) * gw;
          const py = gy + gh - (val / maxLog) * (gh - 18);
          if (k === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.stroke();

        const curVal = logBinomial(N, props.leftParticlesN);
        const mx = gx + (props.leftParticlesN / N) * gw;
        const my = gy + gh - (curVal / maxLog) * (gh - 18);
        ctx.fillStyle = '#DC2626';
        ctx.beginPath();
        ctx.arc(mx, my, 5.5, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#0F172A';
        ctx.font = '600 11px sans-serif';
        ctx.fillText(`n_L = ${props.leftParticlesN}`, mx + 8, Math.max(gy + 16, my - 6));
      } else {
        const count = res.levels.length;
        const stepW = gw / count;
        const barW = stepW * 0.62;
        res.levels.forEach((lv, i) => {
          const bh = Math.max(2, lv.probability * (gh - 20));
          const bx = gx + i * stepW + (stepW - barW) * 0.5;
          const by = gy + gh - bh;
          ctx.fillStyle = props.ensembleMode === 'grand-canonical' ? '#D97706' : '#059669';
          ctx.beginPath();
          ctx.roundRect(bx, by, barW, bh, 3);
          ctx.fill();

          ctx.fillStyle = '#475569';
          ctx.font = '600 10px sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText(`n=${lv.level}`, bx + barW / 2, gy + gh + 15);
          if (lv.probability > 0.04) {
            ctx.fillText(`${(lv.probability * 100).toFixed(0)}%`, bx + barW / 2, by - 5);
          }
        });
        ctx.textAlign = 'left';
      }

      // Right Card: Temperature Sweep of Heat Capacity C_V/k_B or <N>
      const rx = pad * 2 + leftW;
      ctx.fillStyle = '#0F172A';
      ctx.font = 'bold 13px sans-serif';
      ctx.fillText(
        props.ensembleMode === 'grand-canonical' ? 'Mean Occupancy ⟨N⟩(μ)' : 'Heat Capacity C_V(T)/k_B',
        rx + 14,
        pad + 24,
      );

      const rgx = rx + 40;
      const rgy = pad + 48;
      const rgw = rightW - 58;
      const rgh = cardH - 90;

      ctx.strokeStyle = '#94A3B8';
      ctx.beginPath();
      ctx.moveTo(rgx, rgy);
      ctx.lineTo(rgx, rgy + rgh);
      ctx.lineTo(rgx + rgw, rgy + rgh);
      ctx.stroke();

      ctx.strokeStyle = '#7C3AED';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      const samples = 50;
      if (props.ensembleMode === 'grand-canonical') {
        for (let i = 0; i <= samples; i++) {
          const mu = -60 + (i / samples) * 180;
          const s = solveEnsemblePartition({
            temperatureK: props.temperatureK,
            levelSpacingMeV: props.levelSpacingMeV,
            chemicalPotentialMeV: mu,
            totalParticlesN: 24,
            leftParticlesN: props.leftParticlesN,
            ensembleMode: 'grand-canonical',
          });
          const px = rgx + (i / samples) * rgw;
          const py = rgy + rgh - (s.meanOccupancyN / 4) * (rgh - 16);
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.stroke();
        const curX = rgx + ((props.chemicalPotentialMeV + 60) / 180) * rgw;
        const curY = rgy + rgh - (res.meanOccupancyN / 4) * (rgh - 16);
        ctx.fillStyle = '#DC2626';
        ctx.beginPath();
        ctx.arc(curX, curY, 5, 0, Math.PI * 2);
        ctx.fill();
      } else {
        for (let i = 0; i <= samples; i++) {
          const T = 30 + (i / samples) * 970;
          const s = solveEnsemblePartition({
            temperatureK: T,
            levelSpacingMeV: props.levelSpacingMeV,
            chemicalPotentialMeV: props.chemicalPotentialMeV,
            totalParticlesN: 24,
            leftParticlesN: props.leftParticlesN,
            ensembleMode: 'canonical',
          });
          const px = rgx + (i / samples) * rgw;
          const py = rgy + rgh - Math.min(1, s.heatCapacityOverKb / 1.1) * (rgh - 16);
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.stroke();
        const curX = rgx + ((props.temperatureK - 30) / 970) * rgw;
        const curY = rgy + rgh - Math.min(1, res.heatCapacityOverKb / 1.1) * (rgh - 16);
        ctx.fillStyle = '#DC2626';
        ctx.beginPath();
        ctx.arc(curX, curY, 5, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (props.mode === 'sm-equipartition-maxwell') {
      const mb = solveMaxwellEquipartition({
        temperatureK: props.mbTempK,
        molarMassGPerMol: props.molarMassG,
        quadraticDof: props.quadraticDof,
      });

      const leftW = Math.floor((W - pad * 3) * 0.62);
      const rightW = W - pad * 3 - leftW;
      const cardH = H - pad * 2;
      drawCard(ctx, pad, pad, leftW, cardH);
      drawCard(ctx, pad * 2 + leftW, pad, rightW, cardH);

      // Left: Speed PDF f(v)
      ctx.fillStyle = '#0F172A';
      ctx.font = 'bold 13px sans-serif';
      ctx.fillText('Maxwell–Boltzmann Speed Distribution f(v)', pad + 14, pad + 24);

      const gx = pad + 40;
      const gy = pad + 52;
      const gw = leftW - 62;
      const gh = cardH - 92;
      const vMax = 2200;
      const yMax = Math.max(mb.pdfPeak * 1.18, 0.0028);

      ctx.strokeStyle = '#94A3B8';
      ctx.beginPath();
      ctx.moveTo(gx, gy);
      ctx.lineTo(gx, gy + gh);
      ctx.lineTo(gx + gw, gy + gh);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(gx, gy + gh);
      for (let i = 0; i <= 140; i++) {
        const v = (i / 140) * vMax;
        const pdf = maxwellSpeedPdf(v, props.mbTempK, props.molarMassG);
        const px = gx + (v / vMax) * gw;
        const py = gy + gh - (pdf / yMax) * gh;
        ctx.lineTo(px, py);
      }
      ctx.lineTo(gx + gw, gy + gh);
      ctx.closePath();
      ctx.fillStyle = 'rgba(37, 99, 235, 0.16)';
      ctx.fill();

      ctx.beginPath();
      for (let i = 0; i <= 140; i++) {
        const v = (i / 140) * vMax;
        const pdf = maxwellSpeedPdf(v, props.mbTempK, props.molarMassG);
        const px = gx + (v / vMax) * gw;
        const py = gy + gh - (pdf / yMax) * gh;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.strokeStyle = '#2563EB';
      ctx.lineWidth = 2.4;
      ctx.stroke();

      // Speed markers
      const markers = [
        { v: mb.mostProbableSpeed, label: `v_p=${Math.round(mb.mostProbableSpeed)}`, color: '#DC2626', rowY: gy + 14 },
        { v: mb.meanSpeed, label: `⟨v⟩=${Math.round(mb.meanSpeed)}`, color: '#059669', rowY: gy + 32 },
        { v: mb.rmsSpeed, label: `v_rms=${Math.round(mb.rmsSpeed)}`, color: '#7C3AED', rowY: gy + 50 },
      ];
      for (const mk of markers) {
        const mx = Math.min(gx + gw - 4, gx + (mk.v / vMax) * gw);
        ctx.save();
        ctx.strokeStyle = mk.color;
        ctx.setLineDash([4, 3]);
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(mx, gy);
        ctx.lineTo(mx, gy + gh);
        ctx.stroke();
        ctx.restore();

        ctx.fillStyle = mk.color;
        ctx.font = 'bold 10.5px sans-serif';
        ctx.fillText(mk.label, Math.min(gx + gw - 68, mx + 4), mk.rowY);
      }

      ctx.fillStyle = '#475569';
      ctx.font = '600 11px sans-serif';
      ctx.fillText('0 m/s', gx, gy + gh + 18);
      ctx.fillText(`${vMax} m/s`, gx + gw - 52, gy + gh + 18);

      // Right: Equipartition Buckets
      const rx = pad * 2 + leftW;
      ctx.fillStyle = '#0F172A';
      ctx.font = 'bold 13px sans-serif';
      ctx.fillText('Equipartition Energy', rx + 14, pad + 24);

      const boxW = rightW - 36;
      const boxH = 26;
      for (let d = 0; d < props.quadraticDof; d++) {
        const by = pad + 48 + d * 34;
        const kindColor = d < 3 ? '#2563EB' : d < 5 ? '#059669' : '#D97706';
        const kindLabel =
          d < 3 ? `Trans q_${d + 1} (½kT)` : d < 5 ? `Rot ω_${d - 2} (½kT)` : `Vib mode ${d - 4} (½kT)`;
        ctx.fillStyle = kindColor;
        ctx.beginPath();
        ctx.roundRect(rx + 18, by, boxW, boxH, 5);
        ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 11px sans-serif';
        ctx.fillText(kindLabel, rx + 28, by + 17);
      }
      ctx.fillStyle = '#0F172A';
      ctx.font = 'bold 12px sans-serif';
      ctx.fillText(`Total: ⟨E⟩ = ${mb.meanEnergyOverKbT.toFixed(1)} k_B T`, rx + 18, pad + cardH - 36);
      ctx.fillStyle = '#475569';
      ctx.fillText(`Molar C_V = ${mb.cvOverR.toFixed(1)} R`, rx + 18, pad + cardH - 16);
    } else {
      // sm-ergodic-entropy
      const tTour = 4 + (props.timeS % 18) * 1.4;
      const swaps = Math.round(((props.timeS * props.swapSpeed) % 16) * 12);
      const erg = solveErgodicAndEntropy({
        timeS: tTour,
        omegaRatio: props.omegaRatio,
        totalGasParticles: props.totalGasParticles,
        elapsedSwaps: swaps,
      });

      const leftW = Math.floor((W - pad * 3) * 0.48);
      const rightW = W - pad * 3 - leftW;
      const cardH = H - pad * 2;
      drawCard(ctx, pad, pad, leftW, cardH);
      drawCard(ctx, pad * 2 + leftW, pad, rightW, cardH);

      // Left: 2D Torus Lissajous Exploration
      ctx.fillStyle = '#0F172A';
      ctx.font = 'bold 13px sans-serif';
      ctx.fillText(
        erg.isCommensurate ? 'Commensurate Orbit (Locked)' : 'Irrational Torus (Ergodic)',
        pad + 14,
        pad + 24,
      );

      const cx = pad + leftW * 0.5;
      const cy = pad + cardH * 0.52;
      const rPx = Math.min(leftW, cardH) * 0.34;
      ctx.strokeStyle = '#E2E8F0';
      ctx.strokeRect(cx - rPx, cy - rPx, rPx * 2, rPx * 2);

      ctx.strokeStyle = erg.isCommensurate ? '#DC2626' : '#059669';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      erg.trajectoryHistory.forEach((pt, idx) => {
        const px = cx + pt.x * rPx;
        const py = cy - pt.y * rPx;
        if (idx === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.stroke();

      const head = erg.trajectoryHistory[erg.trajectoryHistory.length - 1];
      if (head) {
        ctx.fillStyle = '#0F172A';
        ctx.beginPath();
        ctx.arc(cx + head.x * rPx, cy - head.y * rPx, 4.5, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.fillStyle = '#334155';
      ctx.font = '600 11px sans-serif';
      ctx.fillText(
        `Ergodic gap |Ā − ⟨A⟩| = ${erg.ergodicGap.toFixed(3)}`,
        pad + 16,
        pad + cardH - 16,
      );

      // Right: Boltzmann Entropy Relaxation Curve
      const rx = pad * 2 + leftW;
      ctx.fillStyle = '#0F172A';
      ctx.font = 'bold 13px sans-serif';
      ctx.fillText('Boltzmann Entropy S(t) = k_B ln Ω', rx + 14, pad + 24);

      const gx = rx + 40;
      const gy = pad + 50;
      const gw = rightW - 58;
      const gh = cardH - 96;

      ctx.strokeStyle = '#94A3B8';
      ctx.beginPath();
      ctx.moveTo(gx, gy);
      ctx.lineTo(gx, gy + gh);
      ctx.lineTo(gx + gw, gy + gh);
      ctx.stroke();

      // S_max ceiling
      ctx.save();
      ctx.strokeStyle = '#CBD5E1';
      ctx.setLineDash([5, 4]);
      ctx.beginPath();
      ctx.moveTo(gx, gy + 10);
      ctx.lineTo(gx + gw, gy + 10);
      ctx.stroke();
      ctx.restore();

      ctx.strokeStyle = '#2563EB';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      for (let i = 0; i <= 60; i++) {
        const mStep = (i / 60) * 180;
        const stepErg = solveErgodicAndEntropy({
          timeS: tTour,
          omegaRatio: props.omegaRatio,
          totalGasParticles: props.totalGasParticles,
          elapsedSwaps: mStep,
        });
        const px = gx + (i / 60) * gw;
        const py = gy + gh - stepErg.entropyRatio * (gh - 10);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();

      const curX = gx + Math.min(1, swaps / 180) * gw;
      const curY = gy + gh - erg.entropyRatio * (gh - 10);
      ctx.fillStyle = '#DC2626';
      ctx.beginPath();
      ctx.arc(curX, curY, 5, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#0F172A';
      ctx.font = '600 11px sans-serif';
      ctx.fillText(
        `n_L ≈ ${erg.expectedLeftParticles.toFixed(1)} / ${props.totalGasParticles}`,
        rx + 18,
        pad + cardH - 16,
      );
    }

    ctx.restore();
  }, [size, props]);

  return (
    <div ref={containerRef} className="w-full">
      <canvas
        ref={canvasRef}
        style={{ width: size.width, height: size.height }}
        className="rounded-lg border border-slate-200 bg-slate-50 block"
      />
    </div>
  );
}
