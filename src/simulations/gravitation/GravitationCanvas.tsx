import { useEffect, useRef } from 'react';
import {
  type ContinuousMassShape,
  type PoissonRegionModel,
  type SelfEnergyModel,
  type SphericalBodyModel,
  solveContinuousDistribution,
  solveGravityPotentialAndEnergy,
  solvePoissonLaplace,
  solveSelfAndBindingEnergy,
  solveSphericalShellGauss,
  solveUniversalGravitation,
} from '../../services/physics/gravitationMath';
import { formatNum } from '../../services/physics/vectorMath';

export type GravitationCanvasMode =
  | 'grav-universal-field'
  | 'grav-continuous-shapes'
  | 'grav-shell-gauss'
  | 'grav-poisson-binding';

interface GravitationCanvasProps {
  mode: GravitationCanvasMode;
  // Mode 1: Universal Law, Field & Potential Energy
  univSubMode: 'two-body' | 'potential-energy';
  planetMass_1e24: number;
  probeMassKg: number;
  separationKm: number;
  planetRadiusKm: number;
  rRatio: number;
  launchSpeedKmS: number;
  // Mode 2: Continuous Distributions
  contShape: ContinuousMassShape;
  contMassExp: number; // 10^contMassExp kg
  contSizeM: number;
  contDistM: number;
  // Mode 3: Shell Theorem & Gauss Law
  shellModel: SphericalBodyModel;
  shellInnerFrac: number;
  shellProbeRatio: number;
  // Mode 4: Poisson/Laplace & Self-Energy
  fieldSubMode: 'poisson-laplace' | 'self-binding';
  poissonModel: PoissonRegionModel;
  selfModel: SelfEnergyModel;
  // Display flags
  showGrid: boolean;
  showAxisLabels: boolean;
  showLabels: boolean;
  showComponents: boolean;
  zoom: number;
  ariaLabel: string;
}

function drawArrow(
  ctx: CanvasRenderingContext2D,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  color: string,
  width = 2.4,
  head = 8,
  dashed = false,
) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy);
  if (len < 3) return;
  const ang = Math.atan2(dy, dx);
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
  ctx.lineTo(x2 - head * Math.cos(ang - 0.38), y2 - head * Math.sin(ang - 0.38));
  ctx.lineTo(x2 - head * Math.cos(ang + 0.38), y2 - head * Math.sin(ang + 0.38));
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawBadge(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  text: string,
  bg: string,
  border: string,
  fg: string,
) {
  ctx.save();
  ctx.font = '700 10px "IBM Plex Mono", monospace';
  const tw = ctx.measureText(text).width;
  const bw = tw + 16;
  const bh = 22;
  ctx.fillStyle = bg;
  ctx.strokeStyle = border;
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.roundRect(x, y, bw, bh, 6);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = fg;
  ctx.fillText(text, x + 8, y + 14.5);
  ctx.restore();
}

export function GravitationCanvas({
  mode,
  univSubMode,
  planetMass_1e24,
  probeMassKg,
  separationKm,
  planetRadiusKm,
  rRatio,
  launchSpeedKmS,
  contShape,
  contMassExp,
  contSizeM,
  contDistM,
  shellModel,
  shellInnerFrac,
  shellProbeRatio,
  fieldSubMode,
  poissonModel,
  selfModel,
  showGrid,
  showAxisLabels,
  showLabels,
  showComponents,
  zoom,
  ariaLabel,
}: GravitationCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(320, rect.width || 542);
    const h = Math.max(260, rect.height || 340);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    // Grid
    if (showGrid) {
      ctx.strokeStyle = '#F1F5F9';
      ctx.lineWidth = 1;
      const step = 24 * zoom;
      for (let x = 0; x < w; x += step) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      for (let y = 0; y < h; y += step) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }
    }

    // ------------------------------------------------------------
    // MODE 1: UNIVERSAL GRAVITATION, FIELD & POTENTIAL ENERGY
    // ------------------------------------------------------------
    if (mode === 'grav-universal-field') {
      if (univSubMode === 'two-body') {
        const res = solveUniversalGravitation(planetMass_1e24, probeMassKg, separationKm, planetRadiusKm);
        drawBadge(
          ctx,
          14,
          12,
          `● INVERSE-SQUARE FIELD: g = ${formatNum(res.fieldAtM2MS2, 2)} m/s²`,
          '#EFF6FF',
          '#BFDBFE',
          '#1D4ED8',
        );

        // Left geometry: M1 & m2 along line
        const cy = h * 0.52;
        const m1x = w * 0.14;
        const m1r = Math.min(34, 18 + Math.cbrt(planetMass_1e24) * 5.5) * zoom;
        const sepFrac = Math.min(1, Math.max(0, (separationKm - 6000) / 24000));
        const m2x = w * (0.31 + sepFrac * 0.17);
        const m2r = Math.min(12, 6 + Math.log10(Math.max(10, probeMassKg)) * 1.4);

        // Field lines around M1
        if (showComponents) {
          for (let a = 0; a < 8; a++) {
            const ang = (a * Math.PI) / 4;
            const rOuter = m1r + 24;
            const rInner = m1r + 5;
            drawArrow(
              ctx,
              m1x + Math.cos(ang) * rOuter,
              cy + Math.sin(ang) * rOuter,
              m1x + Math.cos(ang) * rInner,
              cy + Math.sin(ang) * rInner,
              'rgba(37, 99, 235, 0.35)',
              1.4,
              5,
            );
          }
        }

        // Separation dashed chord
        ctx.strokeStyle = '#94A3B8';
        ctx.lineWidth = 1.4;
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.moveTo(m1x, cy + 52);
        ctx.lineTo(m2x, cy + 52);
        ctx.stroke();
        ctx.setLineDash([]);

        // Bodies
        ctx.fillStyle = '#DBEAFE';
        ctx.strokeStyle = '#2563EB';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.arc(m1x, cy, m1r, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#FEE2E2';
        ctx.strokeStyle = '#DC2626';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(m2x, cy, m2r, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Action-reaction force arrows proportional to log/sqrt of force
        const arrowLen = Math.min(48, Math.max(16, 16 + Math.sqrt(res.fieldAtM2MS2) * 9));
        drawArrow(ctx, m1x + m1r + 3, cy, m1x + m1r + 3 + arrowLen, cy, '#059669', 2.4, 7);
        drawArrow(ctx, m2x - m2r - 3, cy, m2x - m2r - 3 - arrowLen, cy, '#059669', 2.4, 7);

        if (showLabels) {
          ctx.font = '700 10px "IBM Plex Mono", monospace';
          ctx.fillStyle = '#1E40AF';
          ctx.textAlign = 'center';
          ctx.fillText(`M₁=${formatNum(planetMass_1e24, 1)}e24`, m1x, cy - m1r - 10);
          ctx.fillStyle = '#991B1B';
          ctx.fillText(`m₂=${formatNum(probeMassKg, 0)}kg`, m2x, cy - m2r - 10);
          ctx.fillStyle = '#059669';
          ctx.fillText('F₂₁', m1x + m1r + arrowLen * 0.55, cy - 10);
          ctx.fillText('F₁₂', m2x - m2r - arrowLen * 0.55, cy - 10);
          ctx.fillStyle = '#334155';
          ctx.fillText(`r = ${formatNum(separationKm, 0)} km`, (m1x + m2x) * 0.5, cy + 68);
          ctx.textAlign = 'left';
        }

        // Right inset: 1/r^2 curve F/F_ref vs r
        const cx0 = w * 0.57;
        const cy0 = h * 0.80;
        const cw = w * 0.39;
        const ch = h * 0.56;
        ctx.fillStyle = '#F8FAFC';
        ctx.strokeStyle = '#CBD5E1';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.roundRect(cx0 - 18, cy0 - ch - 26, cw + 30, ch + 52, 10);
        ctx.fill();
        ctx.stroke();

        ctx.strokeStyle = '#475569';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(cx0, cy0 - ch);
        ctx.lineTo(cx0, cy0);
        ctx.lineTo(cx0 + cw, cy0);
        ctx.stroke();

        const rMin = 6000;
        const rMax = 30000;
        const rRef = 6371;
        ctx.strokeStyle = '#2563EB';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        for (let i = 0; i <= 50; i++) {
          const rVal = rMin + (i / 50) * (rMax - rMin);
          const norm = Math.min(1.15, (rRef / rVal) * (rRef / rVal));
          const px = cx0 + (i / 50) * cw;
          const py = cy0 - (norm / 1.2) * ch;
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.stroke();

        const curFrac = Math.min(1, Math.max(0, (separationKm - rMin) / (rMax - rMin)));
        const curNorm = Math.min(1.15, res.inverseSquareFactor);
        const dotX = cx0 + curFrac * cw;
        const dotY = cy0 - (curNorm / 1.2) * ch;
        ctx.fillStyle = '#DC2626';
        ctx.beginPath();
        ctx.arc(dotX, dotY, 5, 0, Math.PI * 2);
        ctx.fill();

        if (showAxisLabels) {
          ctx.font = '700 10px "IBM Plex Mono", monospace';
          ctx.fillStyle = '#0F172A';
          ctx.fillText('g / g_ref = (R/r)²', cx0 + 4, cy0 - ch - 10);
          ctx.textAlign = 'right';
          ctx.fillText('r (6k–30k km)', cx0 + cw, cy0 + 18);
          ctx.textAlign = 'left';
        }
        return;
      }

      // Potential & Escape Energy Sub-Mode
      const res = solveGravityPotentialAndEnergy(planetMass_1e24, planetRadiusKm, probeMassKg, rRatio, launchSpeedKmS);
      drawBadge(
        ctx,
        14,
        12,
        res.isBound
          ? `● BOUND STATE (E = ${formatNum(res.totalEnergyGJ, 1)} GJ < 0)`
          : `▲ ESCAPE / UNBOUND (E = +${formatNum(res.totalEnergyGJ, 1)} GJ ≥ 0)`,
        res.isBound ? '#EFF6FF' : '#FEF2F2',
        res.isBound ? '#BFDBFE' : '#FECACA',
        res.isBound ? '#1D4ED8' : '#B91C1C',
      );

      // Left: Planet + probe radius indicator
      const px = w * 0.22;
      const py = h * 0.56;
      const pRad = 32 * zoom;
      const probeDistPx = pRad * Math.min(2.6, Math.max(0.25, rRatio));
      ctx.fillStyle = '#DBEAFE';
      ctx.strokeStyle = '#2563EB';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(px, py, pRad, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Dashed orbit circle at probeDistPx
      ctx.strokeStyle = res.isBound ? '#059669' : '#DC2626';
      ctx.lineWidth = 1.4;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.arc(px, py, probeDistPx, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);

      const prbX = px + probeDistPx;
      ctx.fillStyle = '#0F172A';
      ctx.beginPath();
      ctx.arc(prbX, py, 5, 0, Math.PI * 2);
      ctx.fill();
      drawArrow(ctx, prbX, py, prbX, py - Math.min(52, launchSpeedKmS * 3.2), res.isBound ? '#059669' : '#DC2626', 2.3, 7);

      if (showLabels) {
        ctx.font = '700 10px "IBM Plex Mono", monospace';
        ctx.fillStyle = '#1E40AF';
        ctx.textAlign = 'center';
        ctx.fillText('R', px, py + pRad + 15);
        ctx.fillStyle = '#0F172A';
        ctx.fillText(`r=${formatNum(rRatio, 2)}R`, prbX, py + 18);
        ctx.fillStyle = res.isBound ? '#059669' : '#DC2626';
        ctx.fillText(`v=${formatNum(launchSpeedKmS, 1)}km/s`, prbX, py - Math.min(52, launchSpeedKmS * 3.2) - 8);
        ctx.textAlign = 'left';
      }

      // Right inset: Potential well U(r) + E level line
      const gx = w * 0.56;
      const gyTop = h * 0.24;
      const gw = w * 0.40;
      const gh = h * 0.58;
      ctx.fillStyle = '#F8FAFC';
      ctx.strokeStyle = '#CBD5E1';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.roundRect(gx - 16, gyTop - 20, gw + 28, gh + 44, 10);
      ctx.fill();
      ctx.stroke();

      const zeroY = gyTop + 14;
      ctx.strokeStyle = '#64748B';
      ctx.lineWidth = 1.3;
      ctx.setLineDash([4, 3]);
      ctx.beginPath();
      ctx.moveTo(gx, zeroY);
      ctx.lineTo(gx + gw, zeroY);
      ctx.stroke();
      ctx.setLineDash([]);

      // Normalized potential curve r/R in [0, 3.0]
      // At r=0, Phi = -1.5 Phi_surf -> maps to bottom of chart (zeroY + gh - 20)
      const uSurfMag = Math.abs(solveGravityPotentialAndEnergy(planetMass_1e24, planetRadiusKm, probeMassKg, 1, 0).potentialEnergyGJ);
      const valToY = (eVal: number) => {
        const clamped = Math.max(-1.6 * uSurfMag, Math.min(0.45 * uSurfMag, eVal));
        return zeroY - (clamped / (1.6 * uSurfMag)) * (gh - 28);
      };

      ctx.strokeStyle = '#2563EB';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      for (let i = 0; i <= 60; i++) {
        const rr = (i / 60) * 3.0;
        const sampleU = rr < 1 ? -uSurfMag * 0.5 * (3 - rr * rr) : -uSurfMag / Math.max(1, rr);
        const pxPlot = gx + (rr / 3.0) * gw;
        const pyPlot = valToY(sampleU);
        if (i === 0) ctx.moveTo(pxPlot, pyPlot);
        else ctx.lineTo(pxPlot, pyPlot);
      }
      ctx.stroke();

      // Total energy horizontal bar
      const eLineY = valToY(res.totalEnergyGJ);
      ctx.strokeStyle = res.isBound ? '#059669' : '#DC2626';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(gx, eLineY);
      ctx.lineTo(gx + gw, eLineY);
      ctx.stroke();

      const dotX = gx + (Math.min(3.0, rRatio) / 3.0) * gw;
      const dotY = valToY(res.potentialEnergyGJ);
      ctx.fillStyle = '#1D4ED8';
      ctx.beginPath();
      ctx.arc(dotX, dotY, 4.5, 0, Math.PI * 2);
      ctx.fill();

      if (showAxisLabels) {
        ctx.font = '700 10px "IBM Plex Mono", monospace';
        ctx.fillStyle = '#475569';
        ctx.fillText('E=0', gx + gw - 24, zeroY - 5);
        ctx.fillStyle = '#1E40AF';
        ctx.fillText('U(r)', gx + 4, gyTop + gh - 6);
        ctx.fillStyle = res.isBound ? '#059669' : '#DC2626';
        ctx.fillText('E = K + U', gx + 4, Math.max(gyTop - 4, eLineY - 6));
      }
      return;
    }

    // ------------------------------------------------------------
    // MODE 2: CONTINUOUS MASS DISTRIBUTIONS (RING, DISK, ROD)
    // ------------------------------------------------------------
    if (mode === 'grav-continuous-shapes') {
      const totalMass = Math.pow(10, contMassExp);
      const res = solveContinuousDistribution(contShape, totalMass, contSizeM, contDistM);
      drawBadge(
        ctx,
        14,
        12,
        `● ${contShape.toUpperCase()} ON AXIS: g / g_pt = ${formatNum(res.ratioToPointMass, 3)}`,
        '#EFF6FF',
        '#BFDBFE',
        '#1D4ED8',
      );

      // Left diagram: shape + test point P(z) + dg cancellation
      const axisY = h * 0.56;
      const srcX = w * 0.14;
      ctx.strokeStyle = '#94A3B8';
      ctx.lineWidth = 1.3;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(srcX - 30, axisY);
      ctx.lineTo(w * 0.47, axisY);
      ctx.stroke();
      ctx.setLineDash([]);

      const spanHalf = Math.min(72, 24 + contSizeM * 4.5) * zoom;
      const probeX = srcX + Math.min(w * 0.30, 32 + contDistM * 14);

      if (contShape === 'ring') {
        ctx.strokeStyle = '#2563EB';
        ctx.lineWidth = 4.5;
        ctx.beginPath();
        ctx.ellipse(srcX, axisY, 16, spanHalf, 0, 0, Math.PI * 2);
        ctx.stroke();

        if (showComponents) {
          ctx.fillStyle = '#DC2626';
          ctx.beginPath();
          ctx.arc(srcX, axisY - spanHalf, 4, 0, Math.PI * 2);
          ctx.arc(srcX, axisY + spanHalf, 4, 0, Math.PI * 2);
          ctx.fill();
          drawArrow(ctx, probeX, axisY, (probeX + srcX) * 0.5 + 12, axisY - spanHalf * 0.36, '#D97706', 1.8, 6, true);
          drawArrow(ctx, probeX, axisY, (probeX + srcX) * 0.5 + 12, axisY + spanHalf * 0.36, '#D97706', 1.8, 6, true);
        }
      } else if (contShape === 'disk') {
        ctx.fillStyle = 'rgba(37, 99, 235, 0.22)';
        ctx.strokeStyle = '#2563EB';
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.ellipse(srcX, axisY, 18, spanHalf, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        if (showComponents) {
          drawArrow(ctx, probeX, axisY, (probeX + srcX) * 0.5 + 12, axisY - spanHalf * 0.28, '#D97706', 1.8, 6, true);
          drawArrow(ctx, probeX, axisY, (probeX + srcX) * 0.5 + 12, axisY + spanHalf * 0.28, '#D97706', 1.8, 6, true);
        }
      } else {
        // Rod along horizontal axis ending at srcX
        const rodLenPx = Math.min(72, 24 + contSizeM * 4.5);
        ctx.fillStyle = '#DBEAFE';
        ctx.strokeStyle = '#2563EB';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.roundRect(srcX - rodLenPx, axisY - 8, rodLenPx, 16, 4);
        ctx.fill();
        ctx.stroke();
      }

      ctx.fillStyle = '#0F172A';
      ctx.beginPath();
      ctx.arc(probeX, axisY, 5, 0, Math.PI * 2);
      ctx.fill();
      drawArrow(ctx, probeX, axisY, Math.max(srcX + 18, probeX - 42), axisY, '#059669', 2.8, 8);

      if (showLabels) {
        ctx.font = '700 10px "IBM Plex Mono", monospace';
        ctx.fillStyle = '#059669';
        ctx.fillText('g_z', probeX - 30, axisY - 10);
        ctx.fillStyle = '#0F172A';
        ctx.fillText(`z=${formatNum(contDistM, 1)}m`, probeX - 18, axisY + 20);
      }

      // Right plot: g(z) actual vs point mass 1/z^2
      const gx = w * 0.53;
      const gy = h * 0.80;
      const gw = w * 0.43;
      const gh = h * 0.56;
      ctx.fillStyle = '#F8FAFC';
      ctx.strokeStyle = '#CBD5E1';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.roundRect(gx - 14, gy - gh - 26, gw + 24, gh + 50, 10);
      ctx.fill();
      ctx.stroke();

      ctx.strokeStyle = '#475569';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(gx, gy - gh);
      ctx.lineTo(gx, gy);
      ctx.lineTo(gx + gw, gy);
      ctx.stroke();

      const maxG = Math.max(...res.samples.map((s) => s.gActual), res.fieldMS2, 1e-9);
      const maxD = res.samples[res.samples.length - 1]?.distM ?? 10;

      // Point mass dashed curve
      ctx.strokeStyle = '#94A3B8';
      ctx.lineWidth = 1.6;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      res.samples.forEach((s, i) => {
        const px = gx + (s.distM / maxD) * gw;
        const py = gy - Math.min(1.05, s.gPoint / maxG) * gh * 0.92;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.stroke();
      ctx.setLineDash([]);

      // Exact continuous distribution curve
      ctx.strokeStyle = '#2563EB';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      res.samples.forEach((s, i) => {
        const px = gx + (s.distM / maxD) * gw;
        const py = gy - (s.gActual / maxG) * gh * 0.92;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.stroke();

      // Current marker
      const curX = gx + (contDistM / maxD) * gw;
      const curY = gy - (res.fieldMS2 / maxG) * gh * 0.92;
      ctx.fillStyle = '#DC2626';
      ctx.beginPath();
      ctx.arc(curX, curY, 5, 0, Math.PI * 2);
      ctx.fill();

      if (showAxisLabels) {
        ctx.font = '700 10px "IBM Plex Mono", monospace';
        ctx.fillStyle = '#1E40AF';
        ctx.fillText('Exact g(z)', gx + 4, gy - gh - 10);
        ctx.fillStyle = '#64748B';
        ctx.fillText('vs Point GM/r²', gx + 74, gy - gh - 10);
        ctx.fillStyle = '#0F172A';
        ctx.textAlign = 'right';
        ctx.fillText('Distance (m)', gx + gw, gy + 18);
        ctx.textAlign = 'left';
      }
      return;
    }

    // ------------------------------------------------------------
    // MODE 3: SHELL THEOREM & GAUSS'S LAW
    // ------------------------------------------------------------
    if (mode === 'grav-shell-gauss') {
      const res = solveSphericalShellGauss(shellModel, planetMass_1e24, planetRadiusKm, shellInnerFrac, shellProbeRatio);
      const statusText =
        res.regionLabel === 'cavity'
          ? '● INTERIOR CAVITY: M_enc = 0 ⇒ g = 0'
          : res.regionLabel === 'material'
            ? `● INSIDE MATTER: M_enc = ${formatNum(res.enclosedMassFrac * 100, 1)}% M`
            : `● EXTERIOR (1/r²): Φ_g = −4πGM`;
      drawBadge(
        ctx,
        14,
        12,
        statusText,
        res.regionLabel === 'cavity' ? '#ECFDF5' : '#EFF6FF',
        res.regionLabel === 'cavity' ? '#A7F3D0' : '#BFDBFE',
        res.regionLabel === 'cavity' ? '#047857' : '#1D4ED8',
      );

      // Left concentric spherical cross-section + Gaussian Sphere
      const cx = w * 0.25;
      const cy = h * 0.56;
      const outerPx = 64 * zoom;

      if (shellModel === 'solid-uniform') {
        ctx.fillStyle = '#DBEAFE';
        ctx.strokeStyle = '#2563EB';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.arc(cx, cy, outerPx, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      } else if (shellModel === 'hollow-shell') {
        ctx.fillStyle = '#FFFFFF';
        ctx.strokeStyle = '#2563EB';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.arc(cx, cy, outerPx, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      } else {
        // thick-shell
        const innerPx = outerPx * shellInnerFrac;
        ctx.fillStyle = '#DBEAFE';
        ctx.strokeStyle = '#2563EB';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.arc(cx, cy, outerPx, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#FFFFFF';
        ctx.strokeStyle = '#64748B';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(cx, cy, innerPx, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }

      // Dashed Gaussian Surface S(r)
      const gaussPx = Math.min(outerPx * 1.45, outerPx * shellProbeRatio);
      ctx.strokeStyle = '#D97706';
      ctx.lineWidth = 2.2;
      ctx.setLineDash([5, 4]);
      ctx.beginPath();
      ctx.arc(cx, cy, gaussPx, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);

      // Field arrows on Gaussian surface (only when g > 0)
      if (res.fieldMS2 > 0.01) {
        const len = Math.min(20, Math.max(8, (res.fieldMS2 / Math.max(0.1, res.surfaceFieldMS2)) * 18));
        [0, Math.PI / 2, Math.PI, (3 * Math.PI) / 2].forEach((ang) => {
          const sx = cx + Math.cos(ang) * gaussPx;
          const sy = cy + Math.sin(ang) * gaussPx;
          drawArrow(ctx, sx, sy, sx - Math.cos(ang) * len, sy - Math.sin(ang) * len, '#DC2626', 2, 6);
        });
      }

      if (showLabels) {
        ctx.font = '700 10px "IBM Plex Mono", monospace';
        ctx.fillStyle = '#B45309';
        ctx.textAlign = 'center';
        ctx.fillText(`S(r=${formatNum(shellProbeRatio, 2)}R)`, cx, cy + Math.max(outerPx, gaussPx) + 18);
        ctx.textAlign = 'left';
      }

      // Right dual radial profile: g(r)/g_surf (blue) and |Phi(r)|/|Phi_surf| (emerald)
      const gx = w * 0.56;
      const gy = h * 0.80;
      const gw = w * 0.40;
      const gh = h * 0.56;
      ctx.fillStyle = '#F8FAFC';
      ctx.strokeStyle = '#CBD5E1';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.roundRect(gx - 16, gy - gh - 26, gw + 28, gh + 50, 10);
      ctx.fill();
      ctx.stroke();

      ctx.strokeStyle = '#475569';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(gx, gy - gh);
      ctx.lineTo(gx, gy);
      ctx.lineTo(gx + gw, gy);
      ctx.stroke();

      // Surface marker r = R (ratio 1.0 out of 2.5)
      const rSurfX = gx + (1.0 / 2.5) * gw;
      ctx.strokeStyle = '#CBD5E1';
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(rSurfX, gy - gh);
      ctx.lineTo(rSurfX, gy);
      ctx.stroke();
      ctx.setLineDash([]);

      const maxScale = Math.max(1.6, ...res.profile.map((p) => Math.max(p.gRatio, p.absPhiRatio)));

      // |Phi| curve (emerald)
      if (showComponents) {
        ctx.strokeStyle = '#059669';
        ctx.lineWidth = 2;
        ctx.beginPath();
        res.profile.forEach((p, idx) => {
          const px = gx + (p.rRatio / 2.5) * gw;
          const py = gy - (p.absPhiRatio / maxScale) * gh;
          if (idx === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        });
        ctx.stroke();
      }

      // g curve (blue)
      ctx.strokeStyle = '#2563EB';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      res.profile.forEach((p, idx) => {
        const px = gx + (p.rRatio / 2.5) * gw;
        const py = gy - (p.gRatio / maxScale) * gh;
        if (idx === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.stroke();

      // Probe marker on g(r)
      const curX = gx + (Math.min(2.5, shellProbeRatio) / 2.5) * gw;
      const curY = gy - (res.fieldMS2 / Math.max(0.01, res.surfaceFieldMS2) / maxScale) * gh;
      ctx.fillStyle = '#DC2626';
      ctx.beginPath();
      ctx.arc(curX, curY, 5, 0, Math.PI * 2);
      ctx.fill();

      if (showAxisLabels) {
        ctx.font = '700 10px "IBM Plex Mono", monospace';
        ctx.fillStyle = '#1E40AF';
        ctx.fillText('g(r)/g₀', gx + 2, gy - gh - 10);
        if (showComponents) {
          ctx.fillStyle = '#059669';
          ctx.fillText('|Φ(r)/Φ₀|', gx + 62, gy - gh - 10);
        }
        ctx.fillStyle = '#64748B';
        ctx.fillText('R', rSurfX - 3, gy + 14);
        ctx.fillStyle = '#0F172A';
        ctx.textAlign = 'right';
        ctx.fillText('r / R', gx + gw, gy + 16);
        ctx.textAlign = 'left';
      }
      return;
    }

    // ------------------------------------------------------------
    // MODE 4: POISSON / LAPLACE & SELF / BINDING ENERGY
    // ------------------------------------------------------------
    if (fieldSubMode === 'poisson-laplace') {
      const res = solvePoissonLaplace(poissonModel, planetMass_1e24, planetRadiusKm, shellProbeRatio, 0.45);
      drawBadge(
        ctx,
        14,
        12,
        res.isLaplaceVacuum
          ? '● LAPLACE REGION (ρ = 0 ⇒ ∇²Φ = 0)'
          : `▲ POISSON MATTER REGION (∇²Φ = ${formatNum(res.laplacianPhiS2, 3)}e-6 s⁻²)`,
        res.isLaplaceVacuum ? '#ECFDF5' : '#FEF3C7',
        res.isLaplaceVacuum ? '#A7F3D0' : '#FDE68A',
        res.isLaplaceVacuum ? '#047857' : '#B45309',
      );

      // Left geometry: density sphere / cavity shell + probe point
      const cx = w * 0.24;
      const cy = h * 0.56;
      const outerPx = 62 * zoom;
      ctx.fillStyle = '#FEF3C7';
      ctx.strokeStyle = '#D97706';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(cx, cy, outerPx, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      if (poissonModel === 'central-cavity') {
        ctx.fillStyle = '#FFFFFF';
        ctx.strokeStyle = '#64748B';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(cx, cy, outerPx * 0.45, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }

      const probePx = Math.min(outerPx * 1.45, outerPx * shellProbeRatio);
      ctx.strokeStyle = '#2563EB';
      ctx.lineWidth = 1.6;
      ctx.setLineDash([4, 3]);
      ctx.beginPath();
      ctx.arc(cx, cy, probePx, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = '#DC2626';
      ctx.beginPath();
      ctx.arc(cx + probePx, cy, 5, 0, Math.PI * 2);
      ctx.fill();

      if (showLabels) {
        ctx.font = '700 10px "IBM Plex Mono", monospace';
        ctx.fillStyle = '#0F172A';
        ctx.textAlign = 'center';
        ctx.fillText(`Probe r=${formatNum(shellProbeRatio, 2)}R`, cx, cy + Math.max(outerPx, probePx) + 18);
        ctx.textAlign = 'left';
      }

      // Right bar comparison: d2Phi/dr2 vs (2/r) dPhi/dr vs Net Laplacian
      const bx = w * 0.54;
      const by = h * 0.24;
      const bw = w * 0.42;
      const bh = h * 0.60;
      ctx.fillStyle = '#F8FAFC';
      ctx.strokeStyle = '#CBD5E1';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.roundRect(bx - 12, by - 14, bw + 20, bh + 32, 10);
      ctx.fill();
      ctx.stroke();

      const midY = by + bh * 0.56;
      ctx.strokeStyle = '#64748B';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(bx, midY);
      ctx.lineTo(bx + bw, midY);
      ctx.stroke();

      const maxTerm = Math.max(
        0.5,
        Math.abs(res.radialSecondDerivS2),
        Math.abs(res.curvatureTermS2),
        Math.abs(res.laplacianPhiS2),
      );
      const scaleH = (bh * 0.42) / maxTerm;

      const bars = [
        { label: "Φ''", val: res.radialSecondDerivS2, color: '#2563EB', x: bx + bw * 0.14 },
        { label: "(2/r)Φ'", val: res.curvatureTermS2, color: '#059669', x: bx + bw * 0.45 },
        { label: '∇²Φ', val: res.laplacianPhiS2, color: '#D97706', x: bx + bw * 0.76 },
      ];
      bars.forEach((b) => {
        const barH = b.val * scaleH;
        ctx.fillStyle = b.color;
        if (barH >= 0) ctx.fillRect(b.x - 16, midY - barH, 32, Math.max(2, barH));
        else ctx.fillRect(b.x - 16, midY, 32, Math.max(2, -barH));

        ctx.font = '700 10px "IBM Plex Mono", monospace';
        ctx.fillStyle = '#0F172A';
        ctx.textAlign = 'center';
        ctx.fillText(b.label, b.x, by + bh + 6);
        ctx.fillStyle = b.color;
        ctx.fillText(formatNum(b.val, 2), b.x, barH >= 0 ? midY - barH - 6 : midY - barH + 12);
      });
      ctx.textAlign = 'left';
      if (showAxisLabels) {
        ctx.font = '700 10px "IBM Plex Mono", monospace';
        ctx.fillStyle = '#334155';
        ctx.fillText('∇²Φ = Φ\'\' + (2/r)Φ\'  [10⁻⁶ s⁻²]', bx, by + 2);
      }
      return;
    }

    // Self & Binding Energy Sub-Mode
    const res = solveSelfAndBindingEnergy(selfModel, planetMass_1e24, planetRadiusKm);
    drawBadge(
      ctx,
      14,
      12,
      `● SELF-ENERGY FACTOR k_g = ${formatNum(res.dimensionlessFactorKg, 3)} | E_b = ${formatNum(res.bindingEnergy_1e32J, 2)}e32 J`,
      '#EFF6FF',
      '#BFDBFE',
      '#1D4ED8',
    );

    // Left concentric onion assembly diagram
    const cx = w * 0.24;
    const cy = h * 0.56;
    const maxR = 62 * zoom;
    const rings = [1.0, 0.78, 0.55, 0.34];
    rings.forEach((frac, i) => {
      ctx.fillStyle =
        selfModel === 'polytrope-n1'
          ? `rgba(220, 38, 38, ${0.12 + i * 0.14})`
          : selfModel === 'core-mantle' && frac <= 0.55
            ? 'rgba(217, 119, 6, 0.35)'
            : `rgba(37, 99, 235, ${0.12 + i * 0.10})`;
      ctx.strokeStyle = selfModel === 'polytrope-n1' ? '#DC2626' : '#2563EB';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(cx, cy, maxR * frac, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    });
    drawArrow(ctx, cx + maxR + 28, cy, cx + maxR + 4, cy, '#059669', 2.4, 7);
    if (showLabels) {
      ctx.font = '700 10px "IBM Plex Mono", monospace';
      ctx.fillStyle = '#059669';
      ctx.fillText('dm', cx + maxR + 14, cy - 10);
      ctx.fillStyle = '#1E40AF';
      ctx.textAlign = 'center';
      ctx.fillText(`M=${formatNum(planetMass_1e24, 1)}e24 kg`, cx, cy + maxR + 18);
      ctx.textAlign = 'left';
    }

    // Right comparison bar chart across all 3 structural models
    const gx = w * 0.54;
    const gy = h * 0.80;
    const gw = w * 0.42;
    const gh = h * 0.54;
    ctx.fillStyle = '#F8FAFC';
    ctx.strokeStyle = '#CBD5E1';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.roundRect(gx - 12, gy - gh - 26, gw + 20, gh + 48, 10);
    ctx.fill();
    ctx.stroke();

    ctx.strokeStyle = '#475569';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(gx, gy - gh);
    ctx.lineTo(gx, gy);
    ctx.lineTo(gx + gw, gy);
    ctx.stroke();

    const uni = solveSelfAndBindingEnergy('uniform-sphere', planetMass_1e24, planetRadiusKm);
    const cm = solveSelfAndBindingEnergy('core-mantle', planetMass_1e24, planetRadiusKm);
    const poly = solveSelfAndBindingEnergy('polytrope-n1', planetMass_1e24, planetRadiusKm);
    const models = [
      { key: 'uniform-sphere', name: 'Uniform', val: uni.dimensionlessFactorKg, color: '#2563EB' },
      { key: 'core-mantle', name: 'Core+Mantle', val: cm.dimensionlessFactorKg, color: '#D97706' },
      { key: 'polytrope-n1', name: 'Poly n=1', val: poly.dimensionlessFactorKg, color: '#DC2626' },
    ];
    models.forEach((m, idx) => {
      const xPos = gx + gw * (0.2 + idx * 0.30);
      const barH = (m.val / 0.85) * gh;
      const isSelected = m.key === selfModel;
      ctx.fillStyle = m.color;
      ctx.globalAlpha = isSelected ? 0.92 : 0.38;
      ctx.fillRect(xPos - 18, gy - barH, 36, barH);
      ctx.globalAlpha = 1;
      if (isSelected) {
        ctx.strokeStyle = '#0F172A';
        ctx.lineWidth = 1.8;
        ctx.strokeRect(xPos - 18, gy - barH, 36, barH);
      }
      ctx.font = '700 9.5px "IBM Plex Mono", monospace';
      ctx.fillStyle = '#0F172A';
      ctx.textAlign = 'center';
      ctx.fillText(m.name, xPos, gy + 14);
      ctx.fillStyle = m.color;
      ctx.fillText(`k=${formatNum(m.val, 2)}`, xPos, gy - barH - 6);
    });
    ctx.textAlign = 'left';
    if (showAxisLabels) {
      ctx.font = '700 10px "IBM Plex Mono", monospace';
      ctx.fillStyle = '#0F172A';
      ctx.fillText('Binding Prefactor k_g (E_b = k_g GM²/R)', gx, gy - gh - 10);
    }
  }, [
    mode,
    univSubMode,
    planetMass_1e24,
    probeMassKg,
    separationKm,
    planetRadiusKm,
    rRatio,
    launchSpeedKmS,
    contShape,
    contMassExp,
    contSizeM,
    contDistM,
    shellModel,
    shellInnerFrac,
    shellProbeRatio,
    fieldSubMode,
    poissonModel,
    selfModel,
    showGrid,
    showAxisLabels,
    showLabels,
    showComponents,
    zoom,
  ]);

  return (
    <canvas
      ref={canvasRef}
      role="img"
      aria-label={ariaLabel}
      data-testid="gravitation-canvas"
      className="w-full h-[340px] rounded-xl border border-slate-200 bg-white block"
    />
  );
}
