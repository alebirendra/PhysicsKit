import { useEffect, useRef } from 'react';
import type { DisplayOptionsState } from '../../components/simulation/SimulationWorkspace';
import {
  type AcousticMedium,
  type BoundaryType,
  type DispersionLaw,
  solveContinuousStringModes,
  solveDispersionAndDoppler,
  solveLongitudinalAndSound,
  solveReflectionAndStanding,
  solveTravelingStringWave,
} from '../../services/physics/mechanicalWavesMath';

export type MechanicalWavesCanvasMode =
  | 'mw-traveling-string'
  | 'mw-longitudinal-sound-rods'
  | 'mw-reflection-superposition'
  | 'mw-dispersion-doppler-modes';

export type DispersionDopplerFocus = 'dispersion' | 'doppler' | 'continuous-modes';

interface MechanicalWavesCanvasProps {
  mode: MechanicalWavesCanvasMode;
  timeS: number;
  displayOptions: DisplayOptionsState;

  // Traveling wave params
  amplitudeM: number;
  frequencyHz: number;
  tensionN: number;
  mu1KgM: number;
  direction: 1 | -1;
  xProbeM: number;

  // Reflection & standing params
  boundaryType: BoundaryType;
  mu2KgM: number;
  phaseDiffDeg: number;
  stringLengthM: number;
  harmonicN: number;

  // Longitudinal / sound / rod params
  acousticMedium: AcousticMedium;
  temperatureC: number;
  bulkModulusGPa: number;
  youngsModulusGPa: number;
  densityKgM3: number;
  displacementUm: number;
  sourcePowerW: number;
  distanceM: number;

  // Dispersion / Doppler / Continuous modes params
  dispersionFocus: DispersionDopplerFocus;
  dispersionLaw: DispersionLaw;
  k0: number;
  deltaK: number;
  dopplerVsMS: number;
  dopplerVoMS: number;
  modeA1: number;
  modeA2: number;
  modeA3: number;
  modeA4: number;
}

function drawArrow(
  ctx: CanvasRenderingContext2D,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  color: string,
  width = 2.2
) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy);
  if (len < 2) return;
  const angle = Math.atan2(dy, dx);
  const head = Math.min(8, len * 0.35);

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

export function MechanicalWavesCanvas(props: MechanicalWavesCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = canvas.clientWidth || 720;
    const h = canvas.clientHeight || 470;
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

    const padX = 26;
    const plotW = w - padX * 2;

    if (props.mode === 'mw-traveling-string') {
      const res = solveTravelingStringWave({
        amplitudeM: props.amplitudeM,
        frequencyHz: props.frequencyHz,
        tensionN: props.tensionN,
        linearDensityKgM: props.mu1KgM,
        direction: props.direction,
        phase0Rad: 0,
        xProbeM: props.xProbeM,
        timeS: props.timeS,
      });

      const xSpanM = 6.0;
      const topCenterY = 148;
      const ampPxScale = 86 / Math.max(0.05, 0.12);

      // Top panel: Traveling String
      ctx.fillStyle = '#0F172A';
      ctx.font = '600 11.5px Inter, system-ui, sans-serif';
      ctx.fillText(
        `String y(x,t) · v=${res.waveSpeed.toFixed(1)} m/s (${props.direction > 0 ? '+x' : '−x'}), λ=${res.wavelengthM.toFixed(2)} m`,
        padX,
        28
      );

      ctx.strokeStyle = '#CBD5E1';
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(padX, topCenterY);
      ctx.lineTo(padX + plotW, topCenterY);
      ctx.stroke();

      // Wave curve
      ctx.save();
      ctx.strokeStyle = '#2563EB';
      ctx.lineWidth = 2.8;
      ctx.beginPath();
      const samples = 220;
      for (let i = 0; i <= samples; i += 1) {
        const xm = (i / samples) * xSpanM;
        const ph = res.wavenumberK * xm - props.direction * res.omegaRadS * props.timeS;
        const ym = props.amplitudeM * Math.sin(ph);
        const px = padX + (xm / xSpanM) * plotW;
        const py = topCenterY - ym * ampPxScale;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
      ctx.restore();

      // Direction arrow
      if (props.direction > 0) {
        drawArrow(ctx, w - 132, 46, w - 62, 46, '#059669', 2.4);
      } else {
        drawArrow(ctx, w - 62, 46, w - 132, 46, '#059669', 2.4);
      }
      ctx.fillStyle = '#059669';
      ctx.font = '600 11px Inter, system-ui, sans-serif';
      ctx.fillText('wave v', w - 115, 39);

      // Probe bead
      const probeXFrac = Math.min(1, Math.max(0, props.xProbeM / xSpanM));
      const probePx = padX + probeXFrac * plotW;
      const probePy = topCenterY - res.yProbeM * ampPxScale;

      ctx.strokeStyle = '#94A3B8';
      ctx.setLineDash([4, 3]);
      ctx.beginPath();
      ctx.moveTo(probePx, topCenterY - 94);
      ctx.lineTo(probePx, topCenterY + 94);
      ctx.stroke();
      ctx.setLineDash([]);

      // Particle velocity vector vy
      const vyArrowPx = Math.max(-72, Math.min(72, res.vyProbeMS * 18));
      if (Math.abs(vyArrowPx) > 3) {
        drawArrow(ctx, probePx, probePy, probePx, probePy - vyArrowPx, '#DC2626', 2.4);
      }
      ctx.fillStyle = '#DC2626';
      ctx.beginPath();
      ctx.arc(probePx, probePy, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 1.6;
      ctx.stroke();

      if (props.displayOptions.showAxisLabels) {
        ctx.fillStyle = '#475569';
        ctx.font = '500 11px Inter, system-ui, sans-serif';
        ctx.fillText('x = 0 m', padX, topCenterY + 96);
        ctx.fillText(`x_probe = ${props.xProbeM.toFixed(2)} m`, Math.min(w - 150, probePx + 8), probePy - 10);
        ctx.fillText(`x = ${xSpanM.toFixed(0)} m`, padX + plotW - 44, topCenterY + 96);
      }

      // Bottom panel: Linear Energy Density u(x,t)
      const botBaseY = h - 46;
      const botHeight = 118;
      ctx.fillStyle = '#0F172A';
      ctx.font = '600 11.5px Inter, system-ui, sans-serif';
      ctx.fillText(
        `Energy Density u(x,t) · ⟨P⟩ = ${res.avgPowerW.toFixed(2)} W`,
        padX,
        botBaseY - botHeight - 16
      );

      ctx.strokeStyle = '#CBD5E1';
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(padX, botBaseY);
      ctx.lineTo(padX + plotW, botBaseY);
      ctx.stroke();

      const uMax = Math.max(0.05, props.mu1KgM * res.omegaRadS * res.omegaRadS * props.amplitudeM * props.amplitudeM);
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(padX, botBaseY);
      for (let i = 0; i <= samples; i += 1) {
        const xm = (i / samples) * xSpanM;
        const ph = res.wavenumberK * xm - props.direction * res.omegaRadS * props.timeS;
        const uVal = uMax * Math.cos(ph) * Math.cos(ph);
        const px = padX + (xm / xSpanM) * plotW;
        const py = botBaseY - (uVal / uMax) * botHeight;
        ctx.lineTo(px, py);
      }
      ctx.lineTo(padX + plotW, botBaseY);
      ctx.closePath();
      ctx.fillStyle = 'rgba(16, 185, 129, 0.16)';
      ctx.fill();
      ctx.strokeStyle = '#059669';
      ctx.lineWidth = 2.2;
      ctx.stroke();
      ctx.restore();

      // Average line
      const avgY = botBaseY - 0.5 * botHeight;
      ctx.strokeStyle = '#D97706';
      ctx.lineWidth = 1.6;
      ctx.setLineDash([6, 4]);
      ctx.beginPath();
      ctx.moveTo(padX, avgY);
      ctx.lineTo(padX + plotW, avgY);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = '#B45309';
      ctx.font = '600 11px Inter, system-ui, sans-serif';
      ctx.fillText(`⟨u⟩ = ½ u_max = ${(0.5 * uMax).toFixed(2)} J/m`, padX + 8, avgY - 6);
      return;
    }

    if (props.mode === 'mw-longitudinal-sound-rods') {
      const rhoEff = props.acousticMedium === 'air-gas' ? 1.21 * (293.15 / (props.temperatureC + 273.15)) : props.densityKgM3;
      const res = solveLongitudinalAndSound({
        medium: props.acousticMedium,
        temperatureK: props.temperatureC + 273.15,
        gammaGas: 1.4,
        molarMassKgMol: 0.02897,
        bulkModulusGPa: props.bulkModulusGPa,
        youngsModulusGPa: props.youngsModulusGPa,
        densityKgM3: rhoEff,
        frequencyHz: props.frequencyHz * 100, // audio/acoustic band Hz
        displacementAmpM: props.displacementUm * 1e-6,
        sourcePowerW: props.sourcePowerW,
        distanceM: props.distanceM,
      });

      const mediumTitle =
        props.acousticMedium === 'air-gas'
          ? `Air (${props.temperatureC.toFixed(0)} °C)`
          : props.acousticMedium === 'liquid-fluid'
            ? `Liquid (B=${props.bulkModulusGPa.toFixed(1)} GPa)`
            : `Solid Rod (Y=${props.youngsModulusGPa.toFixed(0)} GPa)`;

      ctx.fillStyle = '#0F172A';
      ctx.font = '600 11.5px Inter, system-ui, sans-serif';
      ctx.fillText(
        `${mediumTitle} · v=${res.waveSpeedMS.toFixed(0)} m/s, Z=${res.acousticImpedance.toFixed(0)}`,
        padX,
        28
      );

      // Top bar: Animated Longitudinal Compressions/Rarefactions (planar slices)
      const sliceTop = 52;
      const sliceBot = 126;
      ctx.strokeStyle = '#CBD5E1';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(padX, sliceTop, plotW, sliceBot - sliceTop);

      const nPlanes = 48;
      const cycles = 2.5;
      const phaseShift = props.timeS * props.frequencyHz * 2.2;
      for (let i = 0; i < nPlanes; i += 1) {
        const u = i / (nPlanes - 1);
        const eqX = padX + 10 + u * (plotW - 20);
        const disp = Math.cos(u * cycles * 2 * Math.PI - phaseShift);
        const px = eqX + disp * 9;
        const densityGlow = Math.sin(u * cycles * 2 * Math.PI - phaseShift);
        ctx.strokeStyle = densityGlow > 0.3 ? '#DC2626' : densityGlow < -0.3 ? '#93C5FD' : '#2563EB';
        ctx.lineWidth = densityGlow > 0.3 ? 2.4 : 1.5;
        ctx.beginPath();
        ctx.moveTo(px, sliceTop + 6);
        ctx.lineTo(px, sliceBot - 6);
        ctx.stroke();
      }
      ctx.fillStyle = '#475569';
      ctx.font = '500 10.5px Inter, system-ui, sans-serif';
      ctx.fillText('Axial slices: red = compression, blue = rarefaction', padX, sliceBot + 16);

      // Middle: Quadrature plot s(x) vs Delta P(x)
      const midY = 238;
      ctx.strokeStyle = '#CBD5E1';
      ctx.beginPath();
      ctx.moveTo(padX, midY);
      ctx.lineTo(padX + plotW, midY);
      ctx.stroke();

      const samples = 200;
      ctx.strokeStyle = '#2563EB';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      for (let i = 0; i <= samples; i += 1) {
        const u = i / samples;
        const px = padX + u * plotW;
        const py = midY - 46 * Math.cos(u * cycles * 2 * Math.PI - phaseShift);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();

      ctx.strokeStyle = '#DC2626';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      for (let i = 0; i <= samples; i += 1) {
        const u = i / samples;
        const px = padX + u * plotW;
        const py = midY - 46 * Math.sin(u * cycles * 2 * Math.PI - phaseShift);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();

      ctx.fillStyle = '#2563EB';
      ctx.font = '600 11px Inter, system-ui, sans-serif';
      ctx.fillText('s(x, t) displacement', padX, midY - 54);
      ctx.fillStyle = '#DC2626';
      ctx.fillText('ΔP = −B ∂s/∂x (90°)', padX + 132, midY - 54);

      // Bottom: Spherical intensity & dB gauge
      const gTop = 326;
      ctx.fillStyle = '#0F172A';
      ctx.font = '600 12px Inter, system-ui, sans-serif';
      ctx.fillText(
        `3D Inverse-Square Sound Level at r = ${props.distanceM.toFixed(1)} m: ${res.soundLevelDb.toFixed(1)} dB`,
        padX,
        gTop
      );

      const barW = plotW;
      const barY = gTop + 14;
      ctx.fillStyle = '#F1F5F9';
      ctx.fillRect(padX, barY, barW, 24);
      const frac = Math.min(1, Math.max(0, res.soundLevelDb / 140));
      ctx.fillStyle = res.soundLevelDb > 110 ? '#DC2626' : res.soundLevelDb > 80 ? '#D97706' : '#059669';
      ctx.fillRect(padX, barY, barW * frac, 24);
      ctx.strokeStyle = '#CBD5E1';
      ctx.strokeRect(padX, barY, barW, 24);

      ctx.fillStyle = '#475569';
      ctx.font = '500 10.5px Inter, system-ui, sans-serif';
      ctx.fillText('0 dB (Threshold)', padX, barY + 40);
      ctx.fillText('70 dB', padX + barW * 0.48, barY + 40);
      ctx.fillText('140 dB', padX + barW - 38, barY + 40);
      return;
    }

    if (props.mode === 'mw-reflection-superposition') {
      const res = solveReflectionAndStanding({
        amplitude1M: props.amplitudeM,
        amplitude2M: props.amplitudeM,
        phaseDiffRad: (props.phaseDiffDeg * Math.PI) / 180,
        frequencyHz: props.frequencyHz,
        tensionN: props.tensionN,
        mu1KgM: props.mu1KgM,
        mu2KgM: props.mu2KgM,
        boundaryType: props.boundaryType,
        stringLengthM: props.stringLengthM,
        harmonicN: props.harmonicN,
        xProbeM: props.xProbeM,
        timeS: props.timeS,
      });

      // Top half: Boundary Junction Reflection/Transmission
      const topY = 128;
      const juncX = padX + plotW * 0.5;
      const bName = props.boundaryType === 'impedance-step' ? 'Junction' : props.boundaryType === 'fixed' ? 'Fixed' : 'Free';
      ctx.fillStyle = '#0F172A';
      ctx.font = '600 11.5px Inter, system-ui, sans-serif';
      ctx.fillText(
        `Reflection (${bName}) · r = ${res.reflectionCoeff.toFixed(2)}, τ = ${res.transmissionCoeff.toFixed(2)}`,
        padX,
        28
      );

      // Draw medium lines
      ctx.strokeStyle = '#94A3B8';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(padX, topY);
      ctx.lineTo(juncX, topY);
      ctx.stroke();

      if (props.boundaryType === 'impedance-step') {
        ctx.strokeStyle = '#64748B';
        ctx.lineWidth = Math.min(6, Math.max(1.5, 2.5 * Math.sqrt(props.mu2KgM / props.mu1KgM)));
        ctx.beginPath();
        ctx.moveTo(juncX, topY);
        ctx.lineTo(padX + plotW, topY);
        ctx.stroke();
      } else if (props.boundaryType === 'fixed') {
        ctx.fillStyle = '#334155';
        ctx.fillRect(juncX - 4, topY - 46, 8, 92);
      } else {
        ctx.strokeStyle = '#475569';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(juncX, topY - 46);
        ctx.lineTo(juncX, topY + 46);
        ctx.stroke();
      }

      // Animated pulse cycle across junction (period 3.2s)
      const cycleT = (props.timeS % 3.2) / 3.2; // 0..1
      const pulseCenterU = cycleT * 1.4 - 0.15; // crosses junction at u = 0.5
      const gaussian = (u: number, center: number, sigma: number) =>
        Math.exp(-Math.pow((u - center) / sigma, 2));

      const ampScale = 52;
      ctx.strokeStyle = '#2563EB';
      ctx.lineWidth = 2.8;
      ctx.beginPath();
      const samples = 220;
      for (let i = 0; i <= samples; i += 1) {
        const u = i / samples; // 0..1 across total plotW
        const px = padX + u * plotW;
        let disp = 0;
        if (u <= 0.5) {
          // Incident right-moving + reflected left-moving
          const inc = gaussian(u, pulseCenterU, 0.065);
          const reflCenter = 1.0 - pulseCenterU;
          const refl = res.reflectionCoeff * gaussian(u, reflCenter, 0.065);
          disp = inc + refl;
        } else if (props.boundaryType === 'impedance-step') {
          // Transmitted width scales by v2/v1
          const speedRatio = res.v2 / res.v1;
          const tCenter = 0.5 + (pulseCenterU - 0.5) * speedRatio;
          disp = res.transmissionCoeff * gaussian(u, tCenter, 0.065 * speedRatio);
        }
        const py = topY - disp * ampScale;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();

      if (props.boundaryType === 'free') {
        const uFree = 0.5;
        const ringDisp = 2 * gaussian(uFree, pulseCenterU, 0.065);
        ctx.fillStyle = '#059669';
        ctx.beginPath();
        ctx.arc(juncX, topY - ringDisp * ampScale, 6, 0, Math.PI * 2);
        ctx.fill();
      }

      // Bottom half: Standing Wave Harmonic & Resonance on Fixed String
      const botY = 342;
      ctx.fillStyle = '#0F172A';
      ctx.font = '600 11.5px Inter, system-ui, sans-serif';
      ctx.fillText(
        `Standing Mode n=${props.harmonicN} · L=${props.stringLengthM.toFixed(1)}m · f=${res.fnHz.toFixed(1)}Hz, λ=${res.lambdaNM.toFixed(2)}m`,
        padX,
        242
      );

      // Walls
      ctx.fillStyle = '#334155';
      ctx.fillRect(padX - 5, botY - 58, 6, 116);
      ctx.fillRect(padX + plotW - 1, botY - 58, 6, 116);

      ctx.strokeStyle = '#CBD5E1';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(padX, botY);
      ctx.lineTo(padX + plotW, botY);
      ctx.stroke();

      // Standing envelope +/-
      const envScale = 52;
      ctx.save();
      ctx.strokeStyle = '#93C5FD';
      ctx.lineWidth = 1.5;
      ctx.setLineDash([5, 4]);
      for (const sgn of [1, -1]) {
        ctx.beginPath();
        for (let i = 0; i <= 180; i += 1) {
          const u = i / 180;
          const px = padX + u * plotW;
          const py = botY - sgn * envScale * Math.sin(props.harmonicN * Math.PI * u);
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.stroke();
      }
      ctx.restore();

      // Active standing string curve
      const omegaSt = 2 * Math.PI * Math.min(4.5, Math.max(0.6, res.fnHz / 15));
      const timeFactor = Math.cos(omegaSt * props.timeS);
      ctx.strokeStyle = '#2563EB';
      ctx.lineWidth = 3;
      ctx.beginPath();
      for (let i = 0; i <= 180; i += 1) {
        const u = i / 180;
        const px = padX + u * plotW;
        const py = botY - envScale * Math.sin(props.harmonicN * Math.PI * u) * timeFactor;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();

      // Draw Nodes
      for (let m = 0; m <= props.harmonicN; m += 1) {
        const nx = padX + (m / props.harmonicN) * plotW;
        ctx.fillStyle = '#DC2626';
        ctx.beginPath();
        ctx.arc(nx, botY, 4.5, 0, Math.PI * 2);
        ctx.fill();
      }
      return;
    }

    // Mode 4: mw-dispersion-doppler-modes
    const dRes = solveDispersionAndDoppler({
      law: props.dispersionLaw,
      k0: props.k0,
      deltaK: props.deltaK,
      omega0Param: props.dispersionLaw === 'deep-water' ? 9.8 : 20,
      cRef: 12,
      dopplerSourceFreqHz: 440,
      soundSpeedMS: 340,
      vSourceMS: props.dopplerVsMS,
      vObserverMS: props.dopplerVoMS,
    });

    if (props.dispersionFocus === 'dispersion') {
      const cy = 225;
      ctx.fillStyle = '#0F172A';
      ctx.font = '600 11.5px Inter, system-ui, sans-serif';
      ctx.fillText(
        `Dispersion (${props.dispersionLaw}) · v_p=${dRes.phaseVelocityMS.toFixed(2)}, v_g=${dRes.groupVelocityMS.toFixed(2)} m/s`,
        padX,
        28
      );

      ctx.strokeStyle = '#CBD5E1';
      ctx.beginPath();
      ctx.moveTo(padX, cy);
      ctx.lineTo(padX + plotW, cy);
      ctx.stroke();

      const xSpan = 40;
      const ampPx = 110;
      const dkHalf = 0.5 * props.deltaK;
      const dOmegaHalf = 0.5 * dRes.groupVelocityMS * props.deltaK;

      // Dashed envelope
      ctx.save();
      ctx.strokeStyle = '#DC2626';
      ctx.lineWidth = 2;
      ctx.setLineDash([6, 4]);
      for (const sgn of [1, -1]) {
        ctx.beginPath();
        for (let i = 0; i <= 240; i += 1) {
          const xm = (i / 240) * xSpan;
          const env = Math.cos(dkHalf * xm - dOmegaHalf * props.timeS);
          const px = padX + (xm / xSpan) * plotW;
          const py = cy - sgn * ampPx * Math.abs(env);
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.stroke();
      }
      ctx.restore();

      // Carrier wave inside envelope
      ctx.strokeStyle = '#2563EB';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      for (let i = 0; i <= 300; i += 1) {
        const xm = (i / 300) * xSpan;
        const env = Math.cos(dkHalf * xm - dOmegaHalf * props.timeS);
        const car = Math.sin(props.k0 * xm - dRes.omega0 * props.timeS);
        const px = padX + (xm / xSpan) * plotW;
        const py = cy - ampPx * env * car;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();

      // Track group peak & carrier crest dots
      const gX = ((dRes.groupVelocityMS * props.timeS) % xSpan + xSpan) % xSpan;
      const pX = ((dRes.phaseVelocityMS * props.timeS) % xSpan + xSpan) % xSpan;
      ctx.fillStyle = '#DC2626';
      ctx.beginPath();
      ctx.arc(padX + (gX / xSpan) * plotW, cy - ampPx, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillText('Group peak (v_g)', padX + 8, 62);

      ctx.fillStyle = '#2563EB';
      ctx.beginPath();
      ctx.arc(padX + (pX / xSpan) * plotW, cy + ampPx + 14, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillText('Phase marker (v_p)', padX + 8, 80);
      return;
    }

    if (props.dispersionFocus === 'doppler') {
      const cy = 240;
      const cx0 = w * 0.48;
      ctx.fillStyle = '#0F172A';
      ctx.font = '600 11.5px Inter, system-ui, sans-serif';
      ctx.fillText(
        `Doppler (v=340 m/s) · f₀=440 Hz → f′=${dRes.dopplerObservedFreqHz.toFixed(1)} Hz`,
        padX,
        28
      );

      // Animate emitted wavefront circles over 8 intervals
      const vsNorm = props.dopplerVsMS / 340;
      const scaleR = 160;
      const numRings = 8;
      const subPhase = (props.timeS * 1.4) % 1;

      const srcNowX = cx0 + vsNorm * scaleR * 0.35;
      for (let n = 0; n < numRings; n += 1) {
        const age = (n + subPhase) / numRings; // 0..1
        const emitX = srcNowX - vsNorm * scaleR * age;
        const radius = scaleR * age;
        if (radius > 2) {
          ctx.strokeStyle = `rgba(37, 99, 235, ${1 - age * 0.72})`;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(emitX, cy, radius, 0, Math.PI * 2);
          ctx.stroke();
        }
      }

      // Source dot + velocity arrow
      ctx.fillStyle = '#DC2626';
      ctx.beginPath();
      ctx.arc(srcNowX, cy, 7, 0, Math.PI * 2);
      ctx.fill();
      if (Math.abs(props.dopplerVsMS) > 2) {
        drawArrow(ctx, srcNowX, cy - 18, srcNowX + Math.sign(props.dopplerVsMS) * 44, cy - 18, '#DC2626', 2.4);
      }
      ctx.fillStyle = '#DC2626';
      ctx.font = '600 11px Inter, system-ui, sans-serif';
      ctx.fillText(`Source (${props.dopplerVsMS.toFixed(0)} m/s)`, srcNowX - 38, cy - 28);

      // Stationary/Moving Observer on right
      const obsX = w - 68;
      ctx.fillStyle = '#059669';
      ctx.beginPath();
      ctx.arc(obsX, cy, 7, 0, Math.PI * 2);
      ctx.fill();
      if (Math.abs(props.dopplerVoMS) > 2) {
        drawArrow(ctx, obsX, cy - 18, obsX - Math.sign(props.dopplerVoMS) * 44, cy - 18, '#059669', 2.4);
      }
      ctx.fillText(`Observer (${props.dopplerVoMS > 0 ? 'toward' : props.dopplerVoMS < 0 ? 'away' : 'rest'})`, obsX - 64, cy + 28);
      return;
    }

    // dispersionFocus === 'continuous-modes'
    const modesSys = solveContinuousStringModes({
      lengthM: props.stringLengthM,
      waveSpeedMS: 24,
      modeAmps: [props.modeA1, props.modeA2, props.modeA3, props.modeA4],
      timeS: props.timeS * 0.45,
    });

    const cy = 195;
    const ampPx = 115;
    ctx.fillStyle = '#0F172A';
    ctx.font = '600 12px Inter, system-ui, sans-serif';
    ctx.fillText(
      `Continuous Normal-Mode Superposition · f₁ = ${modesSys.fundamentalHz.toFixed(2)} Hz`,
      padX,
      28
    );

    ctx.strokeStyle = '#CBD5E1';
    ctx.beginPath();
    ctx.moveTo(padX, cy);
    ctx.lineTo(padX + plotW, cy);
    ctx.stroke();

    // Dashed component modes
    if (props.displayOptions.showComponents) {
      const colors = ['#93C5FD', '#6EE7B7', '#FCD34D', '#F9A8D4'];
      modesSys.modes.forEach((m, idx) => {
        if (m.amplitude <= 0.005) return;
        ctx.save();
        ctx.strokeStyle = colors[idx];
        ctx.lineWidth = 1.6;
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        for (let i = 0; i <= 160; i += 1) {
          const u = i / 160;
          const x = u * props.stringLengthM;
          const yVal = m.amplitude * Math.sin((m.n * Math.PI * x) / props.stringLengthM) * Math.cos(m.omegaRadS * props.timeS * 0.45);
          const px = padX + u * plotW;
          const py = cy - yVal * ampPx;
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.stroke();
        ctx.restore();
      });
    }

    // Total waveform
    ctx.strokeStyle = '#0F172A';
    ctx.lineWidth = 3;
    ctx.beginPath();
    for (let i = 0; i <= 200; i += 1) {
      const u = i / 200;
      const x = u * props.stringLengthM;
      const px = padX + u * plotW;
      const py = cy - modesSys.evalY(x) * ampPx;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();

    // Clamped ends
    ctx.fillStyle = '#334155';
    ctx.beginPath();
    ctx.arc(padX, cy, 5, 0, Math.PI * 2);
    ctx.arc(padX + plotW, cy, 5, 0, Math.PI * 2);
    ctx.fill();

    // Modal Energy Share Bar Chart at bottom
    const barBaseY = h - 42;
    ctx.fillStyle = '#0F172A';
    ctx.font = '600 11.5px Inter, system-ui, sans-serif';
    ctx.fillText('Modal Energy Distribution (Parseval Shares)', padX, barBaseY - 76);
    const barColors = ['#2563EB', '#059669', '#D97706', '#DB2777'];
    modesSys.modes.forEach((m, idx) => {
      const bx = padX + idx * (plotW / 4) + 12;
      const bw = plotW / 4 - 24;
      const bh = 54 * m.energyShare;
      ctx.fillStyle = barColors[idx];
      ctx.fillRect(bx, barBaseY - bh, bw, bh);
      ctx.strokeStyle = '#CBD5E1';
      ctx.strokeRect(bx, barBaseY - 54, bw, 54);
      ctx.fillStyle = '#334155';
      ctx.font = '600 10.5px Inter, system-ui, sans-serif';
      ctx.fillText(`n=${m.n} (${(m.energyShare * 100).toFixed(0)}%)`, bx + 4, barBaseY + 16);
    });
  }, [props]);

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-[460px] block rounded-lg bg-white"
      aria-label="Mechanical waves interactive physics canvas"
    />
  );
}
