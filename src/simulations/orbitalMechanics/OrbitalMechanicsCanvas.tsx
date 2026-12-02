import { useEffect, useRef } from 'react';
import {
  solveGeostationarySatellite,
  solveHohmannTransfer,
  solveKeplerOrbit,
  solveRestricted3BodyAndLagrange,
  solveTidalAndPrecession,
  solveTwoBodyReduction,
} from '../../services/physics/orbitalMechanicsMath';
import { formatNum } from '../../services/physics/vectorMath';

export type OrbitalCanvasMode =
  | 'orb-two-body-kepler'
  | 'orb-vis-viva-satellites'
  | 'orb-hohmann-transfer'
  | 'orb-lagrange-tidal';

interface OrbitalMechanicsCanvasProps {
  mode: OrbitalCanvasMode;
  // Mode 1: Two-Body & Kepler
  tbSubMode: 'two-body' | 'kepler-conics';
  m1Solar: number;
  m2Solar: number;
  separationAU: number;
  phaseDeg: number;
  muKepler: number;
  semiLatusP: number;
  eccentricity: number;
  trueAnomalyDeg: number;
  // Mode 2: Vis-Viva & Satellites
  planetMass1e24: number;
  planetRadiusKm: number;
  rotPeriodHours: number;
  satAltitudeKm: number;
  // Mode 3: Hohmann Transfer
  hohmannMu1e5: number;
  r1Km: number;
  r2Km: number;
  transferFrac: number;
  // Mode 4: Lagrange, Tides & Precession
  ltSubMode: 'lagrange' | 'tides' | 'precession';
  massRatioMu: number;
  tidalHostMass1e24: number;
  tidalHostRadKm: number;
  tidalMoonRadKm: number;
  tidalDistKm: number;
  densityRatio: number;
  precEcc: number;
  precAdvanceDeg: number;
  precOrbits: number;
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
  width = 2.2,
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
  const bw = tw + 14;
  const bh = 21;
  ctx.fillStyle = bg;
  ctx.strokeStyle = border;
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.roundRect(x, y, bw, bh, 5);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = fg;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, x + 7, y + bh / 2);
  ctx.restore();
}

export function OrbitalMechanicsCanvas({
  mode,
  tbSubMode,
  m1Solar,
  m2Solar,
  separationAU,
  phaseDeg,
  muKepler,
  semiLatusP,
  eccentricity,
  trueAnomalyDeg,
  planetMass1e24,
  planetRadiusKm,
  rotPeriodHours,
  satAltitudeKm,
  hohmannMu1e5,
  r1Km,
  r2Km,
  transferFrac,
  ltSubMode,
  massRatioMu,
  tidalHostMass1e24,
  tidalHostRadKm,
  tidalMoonRadKm,
  tidalDistKm,
  densityRatio,
  precEcc,
  precAdvanceDeg,
  precOrbits,
  showGrid,
  showAxisLabels,
  showLabels,
  showComponents,
  zoom,
  ariaLabel,
}: OrbitalMechanicsCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    const w = Math.max(640, rect.width || 880);
    const h = Math.max(380, rect.height || 470);
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, w, h);

    if (showGrid) {
      ctx.strokeStyle = '#F1F5F9';
      ctx.lineWidth = 1;
      const step = 28;
      for (let gx = step; gx < w; gx += step) {
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, h);
        ctx.stroke();
      }
      for (let gy = step; gy < h; gy += step) {
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.lineTo(w, gy);
        ctx.stroke();
      }
    }

    const splitX = w * 0.51;
    ctx.strokeStyle = '#E2E8F0';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(splitX, 16);
    ctx.lineTo(splitX, h - 16);
    ctx.stroke();

    const leftCx = splitX * 0.5;
    const leftCy = h * 0.53;
    const rx0 = splitX + 46;
    const rx1 = w - 24;
    const ry0 = 56;
    const ry1 = h - 44;

    // ------------------------------------------------------------
    // MODE 1: TWO-BODY & KEPLER CONICS
    // ------------------------------------------------------------
    if (mode === 'orb-two-body-kepler') {
      if (tbSubMode === 'two-body') {
        const tb = solveTwoBodyReduction(m1Solar, m2Solar, separationAU);
        const maxOrbitPx = Math.min(splitX * 0.37, h * 0.34) * zoom;
        const rMax = Math.max(tb.r1AU, tb.r2AU, 0.25);
        const pxPerAU = maxOrbitPx / rMax;
        const r1Px = tb.r1AU * pxPerAU;
        const r2Px = tb.r2AU * pxPerAU;
        const th = (phaseDeg * Math.PI) / 180;

        const x1 = leftCx - r1Px * Math.cos(th);
        const y1 = leftCy + r1Px * Math.sin(th);
        const x2 = leftCx + r2Px * Math.cos(th);
        const y2 = leftCy - r2Px * Math.sin(th);

        // Orbit circles around barycenter
        if (showComponents) {
          ctx.save();
          ctx.strokeStyle = '#F59E0B';
          ctx.lineWidth = 1.5;
          ctx.setLineDash([4, 4]);
          ctx.beginPath();
          ctx.arc(leftCx, leftCy, Math.max(2, r1Px), 0, Math.PI * 2);
          ctx.stroke();
          ctx.strokeStyle = '#2563EB';
          ctx.beginPath();
          ctx.arc(leftCx, leftCy, Math.max(2, r2Px), 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        }

        // Separation tether
        ctx.strokeStyle = '#94A3B8';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();

        // CM Crosshair
        ctx.strokeStyle = '#059669';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(leftCx - 7, leftCy);
        ctx.lineTo(leftCx + 7, leftCy);
        ctx.moveTo(leftCx, leftCy - 7);
        ctx.lineTo(leftCx, leftCy + 7);
        ctx.stroke();

        // Velocity arrows (v1 opposite v2)
        const v2Len = Math.min(54, Math.max(22, 34 * (tb.r2Ratio / 0.7)));
        const v1Len = v2Len * tb.speedRatioV1ToV2;
        drawArrow(ctx, x1, y1, x1 - Math.sin(th) * v1Len, y1 - Math.cos(th) * v1Len, '#D97706', 2.2, 7);
        drawArrow(ctx, x2, y2, x2 + Math.sin(th) * v2Len, y2 + Math.cos(th) * v2Len, '#059669', 2.2, 7);

        // Bodies
        const rad1 = 8 + Math.min(10, m1Solar * 1.4);
        const rad2 = 6 + Math.min(8, m2Solar * 1.4);
        ctx.fillStyle = '#F59E0B';
        ctx.beginPath();
        ctx.arc(x1, y1, rad1, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#B45309';
        ctx.lineWidth = 1.6;
        ctx.stroke();

        ctx.fillStyle = '#2563EB';
        ctx.beginPath();
        ctx.arc(x2, y2, rad2, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#1E40AF';
        ctx.stroke();

        if (showLabels) {
          ctx.font = '700 10px "IBM Plex Mono", monospace';
          ctx.fillStyle = '#059669';
          ctx.fillText('CM', leftCx + 10, leftCy + 12);
          ctx.fillStyle = '#92400E';
          ctx.fillText(`m₁ (${formatNum(m1Solar, 1)})`, x1 + rad1 + 5, y1 + 4);
          ctx.fillStyle = '#1E40AF';
          ctx.fillText(`m₂ (${formatNum(m2Solar, 1)})`, x2 + rad2 + 5, y2 + 4);
        }

        drawBadge(ctx, 16, 16, `Barycentric Frame (d = ${formatNum(separationAU, 1)} AU)`, '#EFF6FF', '#93C5FD', '#1E40AF');

        // Right panel: Equivalent One-Body Reduction
        ctx.font = '700 12px "IBM Plex Sans", sans-serif';
        ctx.fillStyle = '#0F172A';
        ctx.fillText('Equivalent One-Body Reduction', rx0, 28);

        const eqCx = (rx0 + rx1) / 2;
        const eqCy = h * 0.45;
        const eqRad = Math.min((rx1 - rx0) * 0.34, 92) * zoom;
        ctx.strokeStyle = '#059669';
        ctx.lineWidth = 2;
        ctx.setLineDash([5, 3]);
        ctx.beginPath();
        ctx.arc(eqCx, eqCy, eqRad, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);

        const ex = eqCx + eqRad * Math.cos(th);
        const ey = eqCy - eqRad * Math.sin(th);
        ctx.strokeStyle = '#CBD5E1';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(eqCx, eqCy);
        ctx.lineTo(ex, ey);
        ctx.stroke();

        // Fixed central total mass M
        ctx.fillStyle = '#F59E0B';
        ctx.beginPath();
        ctx.arc(eqCx, eqCy, 12, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#B45309';
        ctx.stroke();

        // Reduced mass mu
        ctx.fillStyle = '#059669';
        ctx.beginPath();
        ctx.arc(ex, ey, 6, 0, Math.PI * 2);
        ctx.fill();

        if (showLabels) {
          ctx.font = '700 10px "IBM Plex Mono", monospace';
          ctx.fillStyle = '#92400E';
          ctx.textAlign = 'center';
          ctx.fillText(`M = ${formatNum(tb.totalMassKg, 2)}`, eqCx, eqCy + 24);
          ctx.fillStyle = '#059669';
          ctx.fillText(`μ = ${formatNum(tb.reducedMassKg, 2)}`, ex, ey - 12);
          ctx.textAlign = 'left';
        }

        // Comparison bars at bottom right
        const barY = h - 98;
        const barW = rx1 - rx0;
        ctx.fillStyle = '#F8FAFC';
        ctx.strokeStyle = '#CBD5E1';
        ctx.beginPath();
        ctx.roundRect(rx0, barY, barW, 66, 6);
        ctx.fill();
        ctx.stroke();

        ctx.font = '700 10px "IBM Plex Mono", monospace';
        ctx.fillStyle = '#334155';
        ctx.fillText(`r₁ / d = m₂ / M = ${formatNum(tb.r1Ratio * 100, 1)}%`, rx0 + 12, barY + 20);
        ctx.fillText(`r₂ / d = m₁ / M = ${formatNum(tb.r2Ratio * 100, 1)}%`, rx0 + 12, barY + 38);
        ctx.fillStyle = '#059669';
        ctx.fillText(`v₁ / v₂ = m₂ / m₁ = ${formatNum(tb.speedRatioV1ToV2, 2)}`, rx0 + 12, barY + 55);
      } else {
        // Kepler Conics & Energy
        const orb = solveKeplerOrbit(muKepler, semiLatusP, eccentricity, trueAnomalyDeg);
        const maxR =
          orb.apoapsis !== null
            ? Math.min(8.5, Math.max(orb.apoapsis, orb.currentRadius, 2.0))
            : Math.min(6.0, Math.max(orb.periapsis * 3.0, orb.currentRadius * 1.15, 2.5));
        const pxPerUnit = (Math.min(splitX * 0.36, h * 0.34) / maxR) * zoom;

        // Shift focus right/left so ellipse stays centered nicely
        const focusOffset =
          orb.eccentricity < 0.995 && orb.apoapsis !== null
            ? ((orb.apoapsis - orb.periapsis) / 2) * pxPerUnit
            : -orb.periapsis * pxPerUnit * 0.5;
        const fx = leftCx + focusOffset;
        const fy = leftCy;

        // Axes through focus
        if (showAxisLabels) {
          ctx.strokeStyle = '#CBD5E1';
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.moveTo(20, fy);
          ctx.lineTo(splitX - 18, fy);
          ctx.moveTo(fx, 28);
          ctx.lineTo(fx, h - 28);
          ctx.stroke();
        }

        // Orbit curve
        ctx.strokeStyle =
          orb.classification === 'Hyperbola'
            ? '#DC2626'
            : orb.classification === 'Parabola'
              ? '#059669'
              : '#2563EB';
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        let started = false;
        for (const pt of orb.points) {
          const px = fx + pt.x * pxPerUnit;
          const py = fy - pt.y * pxPerUnit;
          if (px < 10 || px > splitX - 10 || py < 12 || py > h - 12) {
            started = false;
            continue;
          }
          if (!started) {
            ctx.moveTo(px, py);
            started = true;
          } else {
            ctx.lineTo(px, py);
          }
        }
        ctx.stroke();

        // Empty focus / periapsis markers
        if (showComponents && orb.semiMajorAxis !== null && orb.eccentricity < 0.995) {
          const emptyFx = fx - 2 * orb.eccentricity * orb.semiMajorAxis * pxPerUnit;
          if (emptyFx > 16 && emptyFx < splitX - 16) {
            ctx.strokeStyle = '#64748B';
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.arc(emptyFx, fy, 4, 0, Math.PI * 2);
            ctx.stroke();
            if (showLabels) {
              ctx.font = '700 9px "IBM Plex Mono", monospace';
              ctx.fillStyle = '#64748B';
              ctx.fillText('F₂', emptyFx - 6, fy + 15);
            }
          }
        }

        // Focus star
        ctx.fillStyle = '#F59E0B';
        ctx.beginPath();
        ctx.arc(fx, fy, 8.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#B45309';
        ctx.lineWidth = 1.6;
        ctx.stroke();

        // Active body at trueAnomalyDeg
        const thRad = (trueAnomalyDeg * Math.PI) / 180;
        const bx = fx + orb.currentRadius * Math.cos(thRad) * pxPerUnit;
        const by = fy - orb.currentRadius * Math.sin(thRad) * pxPerUnit;

        if (bx > 14 && bx < splitX - 14 && by > 14 && by < h - 14) {
          ctx.strokeStyle = '#94A3B8';
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.moveTo(fx, fy);
          ctx.lineTo(bx, by);
          ctx.stroke();

          // Tangent velocity direction: dr/dtheta r_hat + r theta_hat
          const vrFactor = orb.eccentricity * Math.sin(thRad);
          const vtFactor = 1 + orb.eccentricity * Math.cos(thRad);
          const vxWorld = vrFactor * Math.cos(thRad) - vtFactor * Math.sin(thRad);
          const vyWorld = vrFactor * Math.sin(thRad) + vtFactor * Math.cos(thRad);
          const vNorm = Math.max(1e-5, Math.hypot(vxWorld, vyWorld));
          const vLen = Math.min(60, Math.max(24, orb.currentSpeed * 12));
          drawArrow(
            ctx,
            bx,
            by,
            bx + (vxWorld / vNorm) * vLen,
            by - (vyWorld / vNorm) * vLen,
            '#059669',
            2.4,
            7,
          );

          ctx.fillStyle = '#0F172A';
          ctx.beginPath();
          ctx.arc(bx, by, 5.5, 0, Math.PI * 2);
          ctx.fill();
        }

        drawBadge(
          ctx,
          16,
          16,
          `${orb.classification} (e = ${formatNum(orb.eccentricity, 2)})`,
          '#EFF6FF',
          '#93C5FD',
          '#1E40AF',
        );

        // Right panel: Potential Well & Specific Energy ε
        ctx.font = '700 12px "IBM Plex Sans", sans-serif';
        ctx.fillStyle = '#0F172A';
        ctx.fillText('Specific Energy ε vs U(r) = −μ/r', rx0, 28);

        const rGraphMax = Math.max(4.5, orb.currentRadius * 1.4);
        const uMin = -muKepler / 0.6;
        const eMax = Math.max(2.0, orb.specificEnergy + 1.2);
        const toGX = (rVal: number) => rx0 + ((rVal - 0.3) / (rGraphMax - 0.3)) * (rx1 - rx0);
        const toGY = (val: number) => {
          const clamped = Math.max(uMin, Math.min(eMax, val));
          return ry0 + ((eMax - clamped) / (eMax - uMin)) * (ry1 - ry0);
        };

        const yZero = toGY(0);
        ctx.strokeStyle = '#94A3B8';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(rx0, yZero);
        ctx.lineTo(rx1, yZero);
        ctx.moveTo(rx0, ry0);
        ctx.lineTo(rx0, ry1);
        ctx.stroke();

        // U(r) = -mu / r curve
        ctx.strokeStyle = '#2563EB';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        for (let i = 0; i <= 120; i++) {
          const rVal = 0.55 + ((rGraphMax - 0.55) * i) / 120;
          const uVal = -muKepler / rVal;
          const px = toGX(rVal);
          const py = toGY(uVal);
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.stroke();

        // Total energy line epsilon
        const yEps = toGY(orb.specificEnergy);
        ctx.strokeStyle = orb.specificEnergy < 0 ? '#059669' : '#DC2626';
        ctx.lineWidth = 2;
        ctx.setLineDash([6, 4]);
        ctx.beginPath();
        ctx.moveTo(rx0, yEps);
        ctx.lineTo(rx1, yEps);
        ctx.stroke();
        ctx.setLineDash([]);

        // Current radius vertical kinetic gap
        if (orb.currentRadius <= rGraphMax) {
          const gxCurr = toGX(orb.currentRadius);
          const gyPot = toGY(-muKepler / orb.currentRadius);
          ctx.strokeStyle = '#D97706';
          ctx.lineWidth = 2.4;
          ctx.beginPath();
          ctx.moveTo(gxCurr, gyPot);
          ctx.lineTo(gxCurr, yEps);
          ctx.stroke();
          ctx.fillStyle = '#0F172A';
          ctx.beginPath();
          ctx.arc(gxCurr, yEps, 4.5, 0, Math.PI * 2);
          ctx.fill();
        }

        if (showAxisLabels) {
          ctx.font = '600 10px "IBM Plex Mono", monospace';
          ctx.fillStyle = '#475569';
          ctx.fillText('r', rx1 - 8, yZero - 6);
          ctx.fillText('0', rx0 - 16, yZero + 4);
          ctx.fillStyle = orb.specificEnergy < 0 ? '#059669' : '#DC2626';
          ctx.fillText(`ε = ${formatNum(orb.specificEnergy, 2)}`, rx1 - 78, yEps - 7);
          ctx.fillStyle = '#2563EB';
          ctx.fillText('−μ/r', rx0 + 44, ry1 - 14);
        }
      }
      return;
    }

    // ------------------------------------------------------------
    // MODE 2: VIS-VIVA & SATELLITES
    // ------------------------------------------------------------
    if (mode === 'orb-vis-viva-satellites') {
      const sat = solveGeostationarySatellite(planetMass1e24, planetRadiusKm, rotPeriodHours, satAltitudeKm);
      const maxRKm = Math.max(sat.geostationaryRadiusKm * 1.15, sat.orbitalRadiusKm * 1.15, planetRadiusKm * 2.5);
      const pxPerKm = (Math.min(splitX * 0.4, h * 0.37) / maxRKm) * zoom;

      const planetPx = Math.max(12, planetRadiusKm * pxPerKm);
      const satPx = sat.orbitalRadiusKm * pxPerKm;
      const geoPx = sat.geostationaryRadiusKm * pxPerKm;

      // Geostationary dashed ring
      if (geoPx < Math.min(splitX * 0.47, h * 0.46)) {
        ctx.save();
        ctx.strokeStyle = '#059669';
        ctx.lineWidth = 1.6;
        ctx.setLineDash([5, 4]);
        ctx.beginPath();
        ctx.arc(leftCx, leftCy, geoPx, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
        if (showLabels) {
          ctx.font = '700 9.5px "IBM Plex Mono", monospace';
          ctx.fillStyle = '#059669';
          ctx.fillText('r_GEO', leftCx + geoPx * 0.72, leftCy - geoPx * 0.72);
        }
      }

      // Active satellite orbit
      ctx.strokeStyle = '#2563EB';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(leftCx, leftCy, satPx, 0, Math.PI * 2);
      ctx.stroke();

      // Central planet
      ctx.fillStyle = '#DBEAFE';
      ctx.strokeStyle = '#2563EB';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(leftCx, leftCy, planetPx, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Satellite position & velocity vector
      const sx = leftCx + satPx;
      const sy = leftCy;
      drawArrow(ctx, sx, sy, sx, sy - Math.min(62, Math.max(26, sat.circularSpeedKmS * 6)), '#059669', 2.5, 7);
      if (showComponents) {
        drawArrow(ctx, sx, sy, sx - 32, sy, '#DC2626', 2, 6);
      }
      ctx.fillStyle = '#DC2626';
      ctx.fillRect(sx - 5, sy - 5, 10, 10);

      if (showLabels) {
        ctx.font = '700 10px "IBM Plex Mono", monospace';
        ctx.fillStyle = '#059669';
        ctx.fillText(`v_c = ${formatNum(sat.circularSpeedKmS, 2)} km/s`, Math.min(splitX - 118, sx + 8), sy - 28);
        ctx.fillStyle = '#1E40AF';
        ctx.textAlign = 'center';
        ctx.fillText('Planet', leftCx, leftCy + 3);
        ctx.textAlign = 'left';
      }

      const isNearGeo = Math.abs(sat.orbitalRadiusKm - sat.geostationaryRadiusKm) < 600;
      drawBadge(
        ctx,
        16,
        16,
        isNearGeo ? 'Synchronous Orbit Lock (1 rev/day)' : `T = ${formatNum(sat.orbitalPeriodHours, 2)} hr`,
        isNearGeo ? '#DCFCE7' : '#EFF6FF',
        isNearGeo ? '#10B981' : '#93C5FD',
        isNearGeo ? '#065F46' : '#1E40AF',
      );

      // Right panel: v_c(r) and v_esc(r) vs r/R_planet
      ctx.font = '700 12px "IBM Plex Sans", sans-serif';
      ctx.fillStyle = '#0F172A';
      ctx.fillText('Orbital & Escape Speed vs r / R', rx0, 28);

      const muKm3S2 = planetMass1e24 * 1e24 * 6.6743e-11 * 1e-9;
      const vMax = Math.sqrt((2 * muKm3S2) / planetRadiusKm) * 1.1;
      const maxRatio = Math.max(8, Math.ceil(maxRKm / planetRadiusKm));
      const toGX = (ratio: number) => rx0 + ((ratio - 1) / (maxRatio - 1)) * (rx1 - rx0);
      const toGY = (v: number) => ry1 - (v / vMax) * (ry1 - ry0);

      ctx.strokeStyle = '#94A3B8';
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(rx0, ry1);
      ctx.lineTo(rx1, ry1);
      ctx.moveTo(rx0, ry0);
      ctx.lineTo(rx0, ry1);
      ctx.stroke();

      // Escape speed curve
      ctx.strokeStyle = '#DC2626';
      ctx.lineWidth = 2;
      ctx.setLineDash([5, 3]);
      ctx.beginPath();
      for (let i = 0; i <= 90; i++) {
        const rat = 1 + ((maxRatio - 1) * i) / 90;
        const vEsc = Math.sqrt((2 * muKm3S2) / (rat * planetRadiusKm));
        const px = toGX(rat);
        const py = toGY(vEsc);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
      ctx.setLineDash([]);

      // Circular speed curve
      ctx.strokeStyle = '#2563EB';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      for (let i = 0; i <= 90; i++) {
        const rat = 1 + ((maxRatio - 1) * i) / 90;
        const vCirc = Math.sqrt(muKm3S2 / (rat * planetRadiusKm));
        const px = toGX(rat);
        const py = toGY(vCirc);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();

      // GEO vertical line
      const geoRat = sat.geostationaryRadiusKm / planetRadiusKm;
      if (geoRat >= 1 && geoRat <= maxRatio) {
        const gxGeo = toGX(geoRat);
        ctx.strokeStyle = '#059669';
        ctx.lineWidth = 1.4;
        ctx.setLineDash([4, 3]);
        ctx.beginPath();
        ctx.moveTo(gxGeo, ry0);
        ctx.lineTo(gxGeo, ry1);
        ctx.stroke();
        ctx.setLineDash([]);
        if (showLabels) {
          ctx.font = '700 9.5px "IBM Plex Mono", monospace';
          ctx.fillStyle = '#059669';
          ctx.fillText('GEO', gxGeo + 4, ry0 + 14);
        }
      }

      // Active satellite dot
      const satRat = sat.orbitalRadiusKm / planetRadiusKm;
      if (satRat >= 1 && satRat <= maxRatio) {
        ctx.fillStyle = '#DC2626';
        ctx.beginPath();
        ctx.arc(toGX(satRat), toGY(sat.circularSpeedKmS), 5, 0, Math.PI * 2);
        ctx.fill();
      }

      if (showAxisLabels) {
        ctx.font = '600 10px "IBM Plex Mono", monospace';
        ctx.fillStyle = '#475569';
        ctx.fillText('r / R', rx1 - 28, ry1 + 18);
        ctx.fillText('km/s', rx0 - 34, ry0 + 6);
        ctx.fillStyle = '#DC2626';
        ctx.fillText('v_esc = √2 v_c', rx0 + 48, ry0 + 18);
        ctx.fillStyle = '#2563EB';
        ctx.fillText('v_c(r)', rx0 + 48, ry0 + 36);
      }
      return;
    }

    // ------------------------------------------------------------
    // MODE 3: HOHMANN TRANSFER
    // ------------------------------------------------------------
    if (mode === 'orb-hohmann-transfer') {
      const hoh = solveHohmannTransfer(hohmannMu1e5 * 1e5, r1Km, r2Km);
      const maxR = Math.max(hoh.r1Km, hoh.r2Km);
      const pxPerKm = (Math.min(splitX * 0.4, h * 0.37) / maxR) * zoom;
      const r1Px = hoh.r1Km * pxPerKm;
      const r2Px = hoh.r2Km * pxPerKm;

      // Departure & target circles
      ctx.strokeStyle = '#2563EB';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(leftCx, leftCy, r1Px, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = '#059669';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(leftCx, leftCy, r2Px, 0, Math.PI * 2);
      ctx.stroke();

      // Transfer half-ellipse from (-r1Px, 0) to (+r2Px, 0)
      const aTx = hoh.transferSemiMajorKm;
      const eTx = Math.abs(hoh.r2Km - hoh.r1Km) / (hoh.r1Km + hoh.r2Km);
      const pTx = aTx * (1 - eTx * eTx);
      const isOutward = hoh.r2Km >= hoh.r1Km;

      ctx.save();
      ctx.strokeStyle = '#DC2626';
      ctx.lineWidth = 2.6;
      ctx.setLineDash([6, 4]);
      ctx.beginPath();
      for (let i = 0; i <= 90; i++) {
        const th = (Math.PI * i) / 90;
        const rKm = isOutward ? pTx / (1 + eTx * Math.cos(th)) : pTx / (1 + eTx * Math.cos(Math.PI - th));
        const ang = Math.PI - th; // starts at left (pi) goes over top to right (0)
        const px = leftCx + rKm * pxPerKm * Math.cos(ang);
        const py = leftCy - rKm * pxPerKm * Math.sin(ang);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
      ctx.restore();

      // Central body
      ctx.fillStyle = '#F59E0B';
      ctx.beginPath();
      ctx.arc(leftCx, leftCy, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#B45309';
      ctx.stroke();

      // Spacecraft along transfer ellipse
      const thShip = transferFrac * Math.PI;
      const rShipKm = isOutward ? pTx / (1 + eTx * Math.cos(thShip)) : pTx / (1 + eTx * Math.cos(Math.PI - thShip));
      const angShip = Math.PI - thShip;
      const sx = leftCx + rShipKm * pxPerKm * Math.cos(angShip);
      const sy = leftCy - rShipKm * pxPerKm * Math.sin(angShip);

      // Burn vectors at periapsis and apoapsis
      if (showComponents) {
        drawArrow(ctx, leftCx - r1Px, leftCy, leftCx - r1Px, leftCy - 32, '#DC2626', 2.2, 7);
        drawArrow(ctx, leftCx + r2Px, leftCy, leftCx + r2Px, leftCy + 32, '#DC2626', 2.2, 7);
      }

      // Target marker advancing toward 0 deg at f=1
      const targetSweep = Math.PI - (hoh.phaseLeadDeg * Math.PI) / 180;
      const targetAng = (1 - transferFrac) * (-targetSweep);
      const tx = leftCx + r2Px * Math.cos(targetAng);
      const ty = leftCy - r2Px * Math.sin(targetAng);
      ctx.fillStyle = '#059669';
      ctx.beginPath();
      ctx.arc(tx, ty, 5, 0, Math.PI * 2);
      ctx.fill();

      // Spacecraft marker
      ctx.fillStyle = '#DC2626';
      ctx.beginPath();
      ctx.arc(sx, sy, 5.5, 0, Math.PI * 2);
      ctx.fill();

      if (showLabels) {
        ctx.font = '700 9.5px "IBM Plex Mono", monospace';
        ctx.fillStyle = '#2563EB';
        ctx.fillText('r₁', leftCx - r1Px * 0.7 - 16, leftCy + r1Px * 0.7 + 12);
        ctx.fillStyle = '#059669';
        ctx.fillText('Target', tx + 7, ty + 4);
        ctx.fillStyle = '#DC2626';
        ctx.fillText('Δv₁', leftCx - r1Px - 26, leftCy - 20);
        ctx.fillText('Δv₂', leftCx + r2Px + 8, leftCy + 26);
      }

      drawBadge(ctx, 16, 16, `Total Δv = ${formatNum(hoh.totalDeltaVKmS, 2)} km/s`, '#FEF2F2', '#FCA5A5', '#991B1B');

      // Right panel: Normalized Delta-V vs r2/r1
      ctx.font = '700 12px "IBM Plex Sans", sans-serif';
      ctx.fillStyle = '#0F172A';
      ctx.fillText('Hohmann Δv / v₁ vs Ratio r₂ / r₁', rx0, 28);

      ctx.strokeStyle = '#94A3B8';
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(rx0, ry1);
      ctx.lineTo(rx1, ry1);
      ctx.moveTo(rx0, ry0);
      ctx.lineTo(rx0, ry1);
      ctx.stroke();

      const ratioMax = 12;
      const toGX = (rat: number) => rx0 + ((rat - 1) / (ratioMax - 1)) * (rx1 - rx0);
      const toGY = (dvNorm: number) => ry1 - (Math.min(0.6, dvNorm) / 0.6) * (ry1 - ry0);

      // Total delta v curve
      ctx.strokeStyle = '#DC2626';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      for (let i = 0; i <= 100; i++) {
        const rat = 1 + ((ratioMax - 1) * i) / 100;
        const dv1 = Math.sqrt(2 * rat / (1 + rat)) - 1;
        const dv2 = Math.sqrt(1 / rat) * (1 - Math.sqrt(2 / (1 + rat)));
        const px = toGX(rat);
        const py = toGY(dv1 + dv2);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();

      // dv1 curve
      ctx.strokeStyle = '#2563EB';
      ctx.lineWidth = 1.8;
      ctx.setLineDash([4, 3]);
      ctx.beginPath();
      for (let i = 0; i <= 100; i++) {
        const rat = 1 + ((ratioMax - 1) * i) / 100;
        const dv1 = Math.sqrt(2 * rat / (1 + rat)) - 1;
        const px = toGX(rat);
        const py = toGY(dv1);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
      ctx.setLineDash([]);

      const currRatio = Math.max(1, Math.min(ratioMax, hoh.r2Km / hoh.r1Km));
      const currNorm = hoh.totalDeltaVKmS / hoh.vCircular1KmS;
      ctx.fillStyle = '#0F172A';
      ctx.beginPath();
      ctx.arc(toGX(currRatio), toGY(currNorm), 5, 0, Math.PI * 2);
      ctx.fill();

      if (showAxisLabels) {
        ctx.font = '600 10px "IBM Plex Mono", monospace';
        ctx.fillStyle = '#475569';
        ctx.fillText('r₂ / r₁', rx1 - 36, ry1 + 18);
        ctx.fillText('Δv/v₁', rx0 - 38, ry0 + 6);
        ctx.fillStyle = '#DC2626';
        ctx.fillText('Total Δv/v₁', rx0 + 18, ry0 + 18);
        ctx.fillStyle = '#2563EB';
        ctx.fillText('Burn 1 (Δv₁/v₁)', rx0 + 18, ry0 + 34);
      }
      return;
    }

    // ------------------------------------------------------------
    // MODE 4: LAGRANGE, TIDES & PRECESSION
    // ------------------------------------------------------------
    if (ltSubMode === 'lagrange') {
      const lres = solveRestricted3BodyAndLagrange(massRatioMu);
      const scale = Math.min(splitX * 0.3, h * 0.31) * zoom;
      const toLX = (x: number) => leftCx + x * scale;
      const toLY = (y: number) => leftCy - y * scale;

      // Orbit circle of secondary around CM (approx radius 1 - mu)
      ctx.strokeStyle = '#CBD5E1';
      ctx.lineWidth = 1.4;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.arc(leftCx, leftCy, (1 - lres.mu) * scale, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);

      // Syzygy axis
      ctx.strokeStyle = '#94A3B8';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(18, leftCy);
      ctx.lineTo(splitX - 18, leftCy);
      ctx.stroke();

      // Equilateral triangles to L4, L5
      const p1x = toLX(lres.xPrimary);
      const p2x = toLX(lres.xSecondary);
      const l4 = lres.lagrangePoints.find((p) => p.id === 'L4')!;
      const l5 = lres.lagrangePoints.find((p) => p.id === 'L5')!;
      if (showComponents) {
        ctx.strokeStyle = lres.l4Stable ? '#10B981' : '#F59E0B';
        ctx.lineWidth = 1.2;
        ctx.setLineDash([3, 3]);
        ctx.beginPath();
        ctx.moveTo(p1x, leftCy);
        ctx.lineTo(toLX(l4.x), toLY(l4.y));
        ctx.lineTo(p2x, leftCy);
        ctx.moveTo(p1x, leftCy);
        ctx.lineTo(toLX(l5.x), toLY(l5.y));
        ctx.lineTo(p2x, leftCy);
        ctx.stroke();
        ctx.setLineDash([]);
      }

      // Primary & secondary
      ctx.fillStyle = '#F59E0B';
      ctx.beginPath();
      ctx.arc(p1x, leftCy, 11, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#2563EB';
      ctx.beginPath();
      ctx.arc(p2x, leftCy, 6.5, 0, Math.PI * 2);
      ctx.fill();

      // Lagrange points
      for (const lp of lres.lagrangePoints) {
        const px = toLX(lp.x);
        const py = toLY(lp.y);
        const isTri = lp.id === 'L4' || lp.id === 'L5';
        const col = isTri ? (lres.l4Stable ? '#059669' : '#D97706') : '#DC2626';
        ctx.fillStyle = col;
        ctx.beginPath();
        ctx.arc(px, py, 4.5, 0, Math.PI * 2);
        ctx.fill();
        if (showLabels) {
          ctx.font = '700 9.5px "IBM Plex Mono", monospace';
          const dy = lp.id === 'L5' ? 14 : -9;
          ctx.fillText(lp.id, px - 6, py + dy);
        }
      }

      drawBadge(
        ctx,
        16,
        16,
        lres.l4Stable ? `L₄/L₅ Stable (μ = ${formatNum(lres.mu, 3)})` : `L₄/L₅ Unstable (27μ(1−μ) ≥ 1)`,
        lres.l4Stable ? '#DCFCE7' : '#FEF2F2',
        lres.l4Stable ? '#10B981' : '#FCA5A5',
        lres.l4Stable ? '#065F46' : '#991B1B',
      );

      // Right panel: Effective Potential Omega(x,0)
      ctx.font = '700 12px "IBM Plex Sans", sans-serif';
      ctx.fillStyle = '#0F172A';
      ctx.fillText('Effective Potential Ω(x, 0) on Axis', rx0, 28);

      const xMin = -1.6;
      const xMax = 1.6;
      const toGX = (xVal: number) => rx0 + ((xVal - xMin) / (xMax - xMin)) * (rx1 - rx0);
      const omegaMax = 4.2;
      const omegaMin = 1.2;
      const toGY = (om: number) => {
        const c = Math.max(omegaMin, Math.min(omegaMax, om));
        return ry1 - ((c - omegaMin) / (omegaMax - omegaMin)) * (ry1 - ry0);
      };

      ctx.strokeStyle = '#94A3B8';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(rx0, ry1);
      ctx.lineTo(rx1, ry1);
      ctx.moveTo(rx0, ry0);
      ctx.lineTo(rx0, ry1);
      ctx.stroke();

      ctx.strokeStyle = '#2563EB';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      let drawStarted = false;
      for (let i = 0; i <= 180; i++) {
        const x = xMin + ((xMax - xMin) * i) / 180;
        const r1 = Math.abs(x + lres.mu);
        const r2 = Math.abs(x - (1 - lres.mu));
        if (r1 < 0.08 || r2 < 0.06) {
          drawStarted = false;
          continue;
        }
        const om = 0.5 * x * x + (1 - lres.mu) / r1 + lres.mu / r2;
        const px = toGX(x);
        const py = toGY(om);
        if (!drawStarted) {
          ctx.moveTo(px, py);
          drawStarted = true;
        } else {
          ctx.lineTo(px, py);
        }
      }
      ctx.stroke();

      for (const lp of lres.lagrangePoints.slice(0, 3)) {
        const px = toGX(lp.x);
        const py = toGY(lp.omegaEffective);
        ctx.fillStyle = '#DC2626';
        ctx.beginPath();
        ctx.arc(px, py, 4.5, 0, Math.PI * 2);
        ctx.fill();
        if (showLabels) {
          ctx.font = '700 9px "IBM Plex Mono", monospace';
          ctx.fillText(lp.id, px - 6, py + 14);
        }
      }

      if (showAxisLabels) {
        ctx.font = '600 10px "IBM Plex Mono", monospace';
        ctx.fillStyle = '#475569';
        ctx.fillText('x / d', rx1 - 30, ry1 + 18);
        ctx.fillText('Ω(x)', rx0 - 34, ry0 + 6);
      }
      return;
    }

    if (ltSubMode === 'tides') {
      const tid = solveTidalAndPrecession(
        tidalHostMass1e24 * 1e24,
        tidalHostRadKm,
        tidalMoonRadKm,
        tidalDistKm,
        densityRatio,
      );
      const maxSpan = Math.max(tidalDistKm * 1.25, tid.rocheLimitKm * 1.25, 35000);
      const scalePx = (splitX * 0.72) / maxSpan;
      const hostX = 64;
      const hostR = Math.max(18, Math.min(44, tidalHostRadKm * scalePx));
      const rochePx = tid.rocheLimitKm * scalePx;
      const moonX = hostX + Math.min(splitX - 96, tidalDistKm * scalePx);
      const insideRoche = tidalDistKm < tid.rocheLimitKm;

      // Roche limit vertical arc
      if (hostX + rochePx < splitX - 24) {
        ctx.save();
        ctx.strokeStyle = '#DC2626';
        ctx.lineWidth = 1.6;
        ctx.setLineDash([5, 4]);
        ctx.beginPath();
        ctx.arc(hostX, leftCy, rochePx, -0.75, 0.75);
        ctx.stroke();
        ctx.restore();
        if (showLabels) {
          ctx.font = '700 9px "IBM Plex Mono", monospace';
          ctx.fillStyle = '#DC2626';
          ctx.fillText('Roche d_R', hostX + rochePx - 14, leftCy - 72);
        }
      }

      // Host body
      ctx.fillStyle = '#F59E0B';
      ctx.beginPath();
      ctx.arc(hostX, leftCy, hostR, 0, Math.PI * 2);
      ctx.fill();

      // Moon with tidal bulge
      const stretch = insideRoche ? 1.48 : Math.min(1.38, 1 + 0.35 * Math.pow(tid.rocheLimitKm / Math.max(1000, tidalDistKm), 2));
      const moonRx = 26 * stretch;
      const moonRy = 26 / Math.sqrt(stretch);
      ctx.fillStyle = insideRoche ? '#FEE2E2' : '#DBEAFE';
      ctx.strokeStyle = insideRoche ? '#DC2626' : '#2563EB';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.ellipse(moonX, leftCy, moonRx, moonRy, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Quadrupolar tidal arrows
      drawArrow(ctx, moonX - moonRx, leftCy, moonX - moonRx - 22, leftCy, '#DC2626', 2, 6);
      drawArrow(ctx, moonX + moonRx, leftCy, moonX + moonRx + 22, leftCy, '#DC2626', 2, 6);
      drawArrow(ctx, moonX, leftCy - moonRy - 18, moonX, leftCy - moonRy, '#059669', 2, 6);
      drawArrow(ctx, moonX, leftCy + moonRy + 18, moonX, leftCy + moonRy, '#059669', 2, 6);

      drawBadge(
        ctx,
        16,
        16,
        insideRoche ? 'Inside Roche Limit (Disruption!)' : `Safe Above Roche (${formatNum(tid.rocheLimitKm, 0)} km)`,
        insideRoche ? '#FEF2F2' : '#ECFDF5',
        insideRoche ? '#FCA5A5' : '#6EE7B7',
        insideRoche ? '#991B1B' : '#065F46',
      );

      // Right panel: Tidal Acceleration 1/r^3 curve
      ctx.font = '700 12px "IBM Plex Sans", sans-serif';
      ctx.fillStyle = '#0F172A';
      ctx.fillText('Tidal Stretching Δg ∝ 1/r³ vs Distance', rx0, 28);

      const rMin = Math.max(10000, tid.rocheLimitKm * 0.55);
      const rMax = Math.max(120000, tidalDistKm * 1.15);
      const gAtMin = solveTidalAndPrecession(tidalHostMass1e24 * 1e24, tidalHostRadKm, tidalMoonRadKm, rMin).differentialTidalAccelMS2;
      const toGX = (rVal: number) => rx0 + ((rVal - rMin) / (rMax - rMin)) * (rx1 - rx0);
      const toGY = (gVal: number) => ry1 - (Math.min(gAtMin, gVal) / gAtMin) * (ry1 - ry0);

      // Shade disruption zone
      const xRoche = toGX(Math.min(rMax, Math.max(rMin, tid.rocheLimitKm)));
      ctx.fillStyle = 'rgba(220, 38, 38, 0.09)';
      ctx.fillRect(rx0, ry0, xRoche - rx0, ry1 - ry0);

      ctx.strokeStyle = '#94A3B8';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(rx0, ry1);
      ctx.lineTo(rx1, ry1);
      ctx.moveTo(rx0, ry0);
      ctx.lineTo(rx0, ry1);
      ctx.stroke();

      ctx.strokeStyle = '#2563EB';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      for (let i = 0; i <= 100; i++) {
        const rv = rMin + ((rMax - rMin) * i) / 100;
        const gv = solveTidalAndPrecession(tidalHostMass1e24 * 1e24, tidalHostRadKm, tidalMoonRadKm, rv).differentialTidalAccelMS2;
        const px = toGX(rv);
        const py = toGY(gv);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();

      ctx.fillStyle = insideRoche ? '#DC2626' : '#059669';
      ctx.beginPath();
      ctx.arc(toGX(tidalDistKm), toGY(tid.differentialTidalAccelMS2), 5, 0, Math.PI * 2);
      ctx.fill();

      if (showAxisLabels) {
        ctx.font = '600 10px "IBM Plex Mono", monospace';
        ctx.fillStyle = '#475569';
        ctx.fillText('r (km)', rx1 - 36, ry1 + 18);
        ctx.fillText('Δg', rx0 - 24, ry0 + 6);
      }
      return;
    }

    // Precession Rosette Sub-mode
    const aPx = Math.min(splitX * 0.36, h * 0.35) * zoom;
    const bPx = aPx * Math.sqrt(1 - precEcc * precEcc);
    const cPx = aPx * precEcc;
    const advRad = (precAdvanceDeg * Math.PI) / 180;

    ctx.fillStyle = '#F59E0B';
    ctx.beginPath();
    ctx.arc(leftCx, leftCy, 8, 0, Math.PI * 2);
    ctx.fill();

    for (let k = 0; k < precOrbits; k++) {
      const rot = k * advRad;
      const isLast = k === precOrbits - 1;
      ctx.save();
      ctx.translate(leftCx, leftCy);
      ctx.rotate(rot);
      ctx.strokeStyle = isLast ? '#DC2626' : k === 0 ? '#2563EB' : 'rgba(37, 99, 235, 0.42)';
      ctx.lineWidth = isLast ? 2.4 : 1.5;
      ctx.beginPath();
      ctx.ellipse(-cPx, 0, aPx, bPx, 0, 0, Math.PI * 2);
      ctx.stroke();

      // Periapsis dot on right side (+a - c)
      ctx.fillStyle = isLast ? '#DC2626' : '#059669';
      ctx.beginPath();
      ctx.arc(aPx - cPx, 0, 3.8, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    drawBadge(
      ctx,
      16,
      16,
      `Prograde Rosette (Δφ = +${formatNum(precAdvanceDeg, 0)}°/orbit)`,
      '#FEF2F2',
      '#FCA5A5',
      '#991B1B',
    );

    // Right panel: GR Precession vs Eccentricity
    ctx.font = '700 12px "IBM Plex Sans", sans-serif';
    ctx.fillStyle = '#0F172A';
    ctx.fillText('GR Advance Δφ_GR vs Eccentricity e', rx0, 28);

    ctx.strokeStyle = '#94A3B8';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(rx0, ry1);
    ctx.lineTo(rx1, ry1);
    ctx.moveTo(rx0, ry0);
    ctx.lineTo(rx0, ry1);
    ctx.stroke();

    const sunMass = 1.9885e30;
    const gMax = solveTidalAndPrecession(sunMass, 696340, 2440, 5.79e7, 1, 0.387, 0.8).relPrecessionArcsecPerOrbit * 1.1;
    const toGX = (eVal: number) => rx0 + (eVal / 0.8) * (rx1 - rx0);
    const toGY = (arc: number) => ry1 - (arc / gMax) * (ry1 - ry0);

    ctx.strokeStyle = '#7C3AED';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    for (let i = 0; i <= 80; i++) {
      const ev = (0.8 * i) / 80;
      const arc = solveTidalAndPrecession(sunMass, 696340, 2440, 5.79e7, 1, 0.387, ev).relPrecessionArcsecPerOrbit;
      const px = toGX(ev);
      const py = toGY(arc);
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();

    const currArc = solveTidalAndPrecession(sunMass, 696340, 2440, 5.79e7, 1, 0.387, precEcc).relPrecessionArcsecPerOrbit;
    ctx.fillStyle = '#DC2626';
    ctx.beginPath();
    ctx.arc(toGX(precEcc), toGY(currArc), 5, 0, Math.PI * 2);
    ctx.fill();

    if (showAxisLabels) {
      ctx.font = '600 10px "IBM Plex Mono", monospace';
      ctx.fillStyle = '#475569';
      ctx.fillText('e', rx1 - 10, ry1 + 18);
      ctx.fillText('Δφ ("/orb)', rx0 - 38, ry0 + 6);
    }
  }, [
    mode,
    tbSubMode,
    m1Solar,
    m2Solar,
    separationAU,
    phaseDeg,
    muKepler,
    semiLatusP,
    eccentricity,
    trueAnomalyDeg,
    planetMass1e24,
    planetRadiusKm,
    rotPeriodHours,
    satAltitudeKm,
    hohmannMu1e5,
    r1Km,
    r2Km,
    transferFrac,
    ltSubMode,
    massRatioMu,
    tidalHostMass1e24,
    tidalHostRadKm,
    tidalMoonRadKm,
    tidalDistKm,
    densityRatio,
    precEcc,
    precAdvanceDeg,
    precOrbits,
    showGrid,
    showAxisLabels,
    showLabels,
    showComponents,
    zoom,
  ]);

  return (
    <canvas
      ref={canvasRef}
      aria-label={ariaLabel}
      className="w-full h-[460px] block rounded-lg bg-white"
    />
  );
}
