import { useEffect, useRef, useState } from 'react';
import {
  analyzeStressStrainCurve,
  type BucklingBoundaryCondition,
  type ElasticitySupportType,
  solveAxialAndPoisson,
  solveBeamBending,
  solveCylinderTorsion,
  solveElasticConstants,
  solveEulerBuckling,
  solveShearAndBulk,
} from '../../services/physics/elasticityMath';
import { formatNum } from '../../services/physics/vectorMath';

export type ElasticityCanvasMode =
  | 'elasticity-stress-poisson'
  | 'elasticity-moduli-bulk'
  | 'elasticity-beam-torsion'
  | 'elasticity-buckling';

interface ElasticityCanvasProps {
  mode: ElasticityCanvasMode;
  // Mode 1: Stress, Hooke's Law & Poisson + Elastic-Plastic
  stressSubMode: 'tensile-poisson' | 'elastic-plastic-curve';
  axialForceKN: number;
  barLengthM: number;
  barWidthMm: number;
  youngsGPa: number;
  poissonNu: number;
  curveStrainPct: number;
  yieldMPa: number;
  utsMPa: number;
  // Mode 2: Shear, Bulk & Moduli Links
  moduliSubMode: 'shear-bulk' | 'constants-sweep';
  shearForceKN: number;
  shearAreaCm2: number;
  shearHeightCm: number;
  pressureMPa: number;
  // Mode 3: Beam Bending & Cylinder Torsion
  structSubMode: 'beam-bending' | 'cylinder-torsion';
  beamSupport: ElasticitySupportType;
  beamSpanM: number;
  beamLoadN: number;
  beamHeightCm: number;
  torqueNm: number;
  shaftRadiusMm: number;
  shaftLengthM: number;
  hollowInnerFrac: number;
  // Mode 4: Euler Buckling
  bucklingBc: BucklingBoundaryCondition;
  colLengthM: number;
  colWidthMm: number;
  colLoadKN: number;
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
  lineWidth = 2.4,
  dashed = false,
) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy);
  if (len < 3) return;
  const angle = Math.atan2(dy, dx);
  const headLen = Math.min(9, len * 0.35);

  ctx.save();
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = lineWidth;
  ctx.lineCap = 'round';
  if (dashed) ctx.setLineDash([5, 4]);
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();

  ctx.setLineDash([]);
  ctx.beginPath();
  ctx.moveTo(x2, y2);
  ctx.lineTo(x2 - headLen * Math.cos(angle - Math.PI / 6), y2 - headLen * Math.sin(angle - Math.PI / 6));
  ctx.lineTo(x2 - headLen * Math.cos(angle + Math.PI / 6), y2 - headLen * Math.sin(angle + Math.PI / 6));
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
  ctx.font = '700 10.5px "IBM Plex Mono", monospace';
  const tw = ctx.measureText(text).width;
  const pw = tw + 16;
  const ph = 22;
  ctx.fillStyle = bg;
  ctx.strokeStyle = border;
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.roundRect(x, y, pw, ph, 6);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = fg;
  ctx.textBaseline = 'middle';
  ctx.fillText(text, x + 8, y + ph / 2);
  ctx.restore();
}

export function ElasticityCanvas(props: ElasticityCanvasProps) {
  const {
    mode,
    stressSubMode,
    axialForceKN,
    barLengthM,
    barWidthMm,
    youngsGPa,
    poissonNu,
    curveStrainPct,
    yieldMPa,
    utsMPa,
    moduliSubMode,
    shearForceKN,
    shearAreaCm2,
    shearHeightCm,
    pressureMPa,
    structSubMode,
    beamSupport,
    beamSpanM,
    beamLoadN,
    beamHeightCm,
    torqueNm,
    shaftRadiusMm,
    shaftLengthM,
    hollowInnerFrac,
    bucklingBc,
    colLengthM,
    colWidthMm,
    colLoadKN,
    showGrid,
    showAxisLabels,
    showLabels,
    showComponents,
    zoom,
    ariaLabel,
  } = props;

  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [size, setSize] = useState({ width: 760, height: 470 });

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const ro = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = Math.max(320, Math.floor(entry.contentRect.width));
        const h = Math.max(340, Math.min(540, Math.floor(w * 0.62)));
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

    const dpr = window.devicePixelRatio || 1;
    canvas.width = size.width * dpr;
    canvas.height = size.height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const w = size.width;
    const h = size.height;

    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, w, h);

    if (showGrid) {
      const step = 28 * zoom;
      ctx.strokeStyle = '#F1F5F9';
      ctx.lineWidth = 1;
      for (let gx = (w / 2) % step; gx < w; gx += step) {
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, h);
        ctx.stroke();
      }
      for (let gy = (h / 2) % step; gy < h; gy += step) {
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.lineTo(w, gy);
        ctx.stroke();
      }
    }

    // ------------------------------------------------------------------
    // MODE 1: Stress, Hooke's Law, Poisson & Elastic-Plastic Curve
    // ------------------------------------------------------------------
    if (mode === 'elasticity-stress-poisson') {
      if (stressSubMode === 'tensile-poisson') {
        const res = solveAxialAndPoisson(axialForceKN, barLengthM, barWidthMm, barWidthMm, youngsGPa, poissonNu);
        const nearYield = res.normalStressMPa >= yieldMPa * 0.9;

        drawBadge(
          ctx,
          16,
          14,
          nearYield ? '▲ NEAR YIELD LIMIT' : '● HOOKEAN ELASTIC REGIME',
          nearYield ? '#FEF2F2' : '#ECFDF5',
          nearYield ? '#FCA5A5' : '#A7F3D0',
          nearYield ? '#991B1B' : '#065F46',
        );

        // Left wall + Bar geometry (scaled cleanly to leave room for right inset)
        const wallX = 44;
        const barCenterY = h * 0.45;
        const baseLenPx = Math.min(w * 0.25, 86 + barLengthM * 16) * Math.min(1.1, zoom);
        const baseThickPx = Math.min(78, 22 + barWidthMm * 1.1);

        // Exaggerate strain cleanly for visual clarity (capped)
        const visAxialFrac = Math.min(0.26, res.longitudinalStrain * 140);
        const visLatFrac = Math.min(0.32, Math.abs(res.lateralStrain) * 260);
        const newLenPx = baseLenPx * (1 + visAxialFrac);
        const newThickPx = Math.max(14, baseThickPx * (1 - visLatFrac));

        // Fixed wall hatch
        ctx.strokeStyle = '#334155';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(wallX, barCenterY - 72);
        ctx.lineTo(wallX, barCenterY + 72);
        ctx.stroke();
        ctx.lineWidth = 1.2;
        for (let hy = barCenterY - 68; hy <= barCenterY + 68; hy += 12) {
          ctx.beginPath();
          ctx.moveTo(wallX - 10, hy + 8);
          ctx.lineTo(wallX, hy);
          ctx.stroke();
        }

        // Original undeformed outline
        ctx.save();
        ctx.setLineDash([5, 4]);
        ctx.strokeStyle = '#94A3B8';
        ctx.lineWidth = 1.8;
        ctx.strokeRect(wallX, barCenterY - baseThickPx / 2, baseLenPx, baseThickPx);
        ctx.restore();

        // Deformed bar
        ctx.fillStyle = nearYield ? 'rgba(239, 68, 68, 0.16)' : 'rgba(37, 99, 235, 0.15)';
        ctx.strokeStyle = nearYield ? '#DC2626' : '#2563EB';
        ctx.lineWidth = 2.4;
        ctx.fillRect(wallX, barCenterY - newThickPx / 2, newLenPx, newThickPx);
        ctx.strokeRect(wallX, barCenterY - newThickPx / 2, newLenPx, newThickPx);

        // Axial pull force arrow
        drawArrow(ctx, wallX + newLenPx + 4, barCenterY, wallX + newLenPx + 46, barCenterY, '#DC2626', 3);
        if (showLabels) {
          ctx.font = '700 10.5px "IBM Plex Mono", monospace';
          ctx.fillStyle = '#DC2626';
          ctx.fillText(`F=${formatNum(axialForceKN, 0)}kN`, wallX + newLenPx + 6, barCenterY - 12);

          // Dimension callouts for L0 and ΔL
          const dimY = barCenterY + baseThickPx / 2 + 26;
          ctx.strokeStyle = '#475569';
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.moveTo(wallX, dimY);
          ctx.lineTo(wallX + baseLenPx, dimY);
          ctx.stroke();
          ctx.strokeStyle = '#059669';
          ctx.lineWidth = 2.6;
          ctx.beginPath();
          ctx.moveTo(wallX + baseLenPx, dimY);
          ctx.lineTo(wallX + newLenPx, dimY);
          ctx.stroke();

          ctx.fillStyle = '#475569';
          ctx.textAlign = 'center';
          ctx.fillText(`L₀=${formatNum(barLengthM, 1)}m`, wallX + baseLenPx / 2, dimY + 16);
          ctx.fillStyle = '#059669';
          ctx.fillText(`+ΔL=${formatNum(res.deltaLMm, 2)}mm`, wallX + baseLenPx + 24, dimY + 32);

          // Lateral contraction arrows
          if (showComponents && poissonNu > 0.01) {
            const latX = wallX + baseLenPx * 0.48;
            drawArrow(ctx, latX, barCenterY - baseThickPx / 2 - 20, latX, barCenterY - newThickPx / 2 - 2, '#0D9488', 2);
            drawArrow(ctx, latX, barCenterY + baseThickPx / 2 + 20, latX, barCenterY + newThickPx / 2 + 2, '#0D9488', 2);
            ctx.fillStyle = '#0F766E';
            ctx.textAlign = 'center';
            ctx.fillText(`Δw=${formatNum(res.deltaWMm, 3)}mm`, latX, barCenterY - baseThickPx / 2 - 26);
          }
          ctx.textAlign = 'left';
        }

        // Right inset: Strain energy triangle (σ vs ε)
        const gx0 = w * 0.65;
        const gy0 = h * 0.72;
        const gw = w * 0.27;
        const gh = h * 0.44;
        ctx.fillStyle = '#F8FAFC';
        ctx.strokeStyle = '#CBD5E1';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.roundRect(gx0 - 30, gy0 - gh - 24, gw + 46, gh + 54, 10);
        ctx.fill();
        ctx.stroke();

        ctx.strokeStyle = '#475569';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(gx0, gy0 - gh);
        ctx.lineTo(gx0, gy0);
        ctx.lineTo(gx0 + gw, gy0);
        ctx.stroke();

        const maxPlotStress = Math.max(yieldMPa, res.normalStressMPa * 1.15, 300);
        const pxFrac = Math.min(0.92, Math.max(0.08, res.longitudinalStrain / 0.0025));
        const pyFrac = Math.min(0.92, Math.max(0.08, res.normalStressMPa / maxPlotStress));
        const px = gx0 + pxFrac * gw;
        const py = gy0 - pyFrac * gh;

        ctx.fillStyle = 'rgba(37, 99, 235, 0.22)';
        ctx.beginPath();
        ctx.moveTo(gx0, gy0);
        ctx.lineTo(px, gy0);
        ctx.lineTo(px, py);
        ctx.closePath();
        ctx.fill();

        ctx.strokeStyle = '#2563EB';
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.moveTo(gx0, gy0);
        ctx.lineTo(px, py);
        ctx.stroke();

        ctx.fillStyle = '#1D4ED8';
        ctx.beginPath();
        ctx.arc(px, py, 5, 0, Math.PI * 2);
        ctx.fill();

        if (showAxisLabels) {
          ctx.font = '700 10.5px "IBM Plex Mono", monospace';
          ctx.fillStyle = '#0F172A';
          ctx.fillText('σ (MPa)', gx0 - 24, gy0 - gh - 8);
          ctx.fillText('ε', gx0 + gw + 6, gy0 + 4);
        }
        if (showLabels) {
          ctx.font = '700 10.5px "IBM Plex Mono", monospace';
          ctx.fillStyle = '#1E40AF';
          ctx.fillText(`u = ${formatNum(res.energyDensityKJm3, 2)} kJ/m³`, gx0 + 10, gy0 - 16);
          ctx.fillStyle = '#334155';
          ctx.fillText(`σ = ${formatNum(res.normalStressMPa, 1)} MPa`, gx0 + 10, gy0 - gh + 12);
        }
      } else {
        // Elastic-Plastic Curve Mode
        const pt = analyzeStressStrainCurve(curveStrainPct, youngsGPa, yieldMPa, utsMPa);
        const badgeStyles: Record<typeof pt.regime, { label: string; bg: string; border: string; fg: string }> = {
          Elastic: { label: '● ELASTIC (REVERSIBLE)', bg: '#ECFDF5', border: '#A7F3D0', fg: '#065F46' },
          'Strain Hardening (Plastic)': {
            label: '■ PLASTIC STRAIN HARDENING',
            bg: '#FFFBEB',
            border: '#FCD34D',
            fg: '#92400E',
          },
          Necking: { label: '▲ NECKING INSTABILITY', bg: '#FEF2F2', border: '#FCA5A5', fg: '#991B1B' },
          Fractured: { label: '✕ FRACTURED SPECIMEN', bg: '#F1F5F9', border: '#94A3B8', fg: '#334155' },
        };
        const bs = badgeStyles[pt.regime];
        drawBadge(ctx, 16, 14, bs.label, bs.bg, bs.border, bs.fg);

        const padL = 74;
        const padR = 44;
        const padT = 62;
        const padB = 64;
        const plotW = w - padL - padR;
        const plotH = h - padT - padB;
        const maxStrainPct = Math.max(4.0, pt.fractureStrainPct + 0.3);
        const maxStress = Math.max(utsMPa * 1.15, yieldMPa * 1.3, 450);

        const toX = (sPct: number) => padL + (sPct / maxStrainPct) * plotW;
        const toY = (sig: number) => padT + plotH - (sig / maxStress) * plotH;

        // Shaded elastic region
        const xYield = toX(pt.yieldStrainPct);
        ctx.fillStyle = 'rgba(16, 185, 129, 0.08)';
        ctx.fillRect(padL, padT, Math.max(0, xYield - padL), plotH);

        // Axes
        ctx.strokeStyle = '#334155';
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(padL, padT);
        ctx.lineTo(padL, padT + plotH);
        ctx.lineTo(padL + plotW, padT + plotH);
        ctx.stroke();

        // Plot full curve
        ctx.strokeStyle = '#2563EB';
        ctx.lineWidth = 2.8;
        ctx.beginPath();
        const steps = 160;
        let started = false;
        for (let i = 0; i <= steps; i++) {
          const sPct = (i / steps) * (pt.fractureStrainPct - 0.001);
          const sample = analyzeStressStrainCurve(sPct, youngsGPa, yieldMPa, utsMPa);
          const cx = toX(sPct);
          const cy = toY(sample.stressMPa);
          if (!started) {
            ctx.moveTo(cx, cy);
            started = true;
          } else {
            ctx.lineTo(cx, cy);
          }
        }
        ctx.stroke();

        // Key landmarks: Yield, UTS, Fracture
        const yPt = { x: toX(pt.yieldStrainPct), y: toY(yieldMPa) };
        const uPt = { x: toX(pt.ultimateStrainPct), y: toY(utsMPa) };
        const fSample = analyzeStressStrainCurve(pt.fractureStrainPct - 0.002, youngsGPa, yieldMPa, utsMPa);
        const fPt = { x: toX(pt.fractureStrainPct), y: toY(fSample.stressMPa) };

        // Current point & unloading recovery line
        const curX = toX(Math.min(maxStrainPct, pt.strainPct));
        const curY = toY(pt.stressMPa);

        if (showComponents && pt.regime !== 'Elastic' && pt.regime !== 'Fractured') {
          const permX = toX(pt.plasticStrainPct);
          ctx.save();
          ctx.setLineDash([5, 4]);
          ctx.strokeStyle = '#DC2626';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(curX, curY);
          ctx.lineTo(permX, padT + plotH);
          ctx.stroke();
          ctx.restore();

          ctx.fillStyle = '#DC2626';
          ctx.beginPath();
          ctx.arc(permX, padT + plotH, 4.5, 0, Math.PI * 2);
          ctx.fill();
          if (showLabels) {
            ctx.font = '700 10.5px "IBM Plex Mono", monospace';
            ctx.fillText(`ε_plastic = ${formatNum(pt.plasticStrainPct, 2)}%`, permX + 6, padT + plotH - 12);
          }
        }

        // Landmarks
        [
          { p: yPt, color: '#059669', label: `σ_y = ${yieldMPa} MPa`, dx: 8, dy: 14 },
          { p: uPt, color: '#7C3AED', label: `UTS = ${utsMPa} MPa`, dx: 0, dy: -12 },
          { p: fPt, color: '#DC2626', label: 'Fracture', dx: -16, dy: 16 },
        ].forEach((m) => {
          ctx.fillStyle = m.color;
          ctx.beginPath();
          ctx.arc(m.p.x, m.p.y, 4.5, 0, Math.PI * 2);
          ctx.fill();
          if (showLabels) {
            ctx.font = '700 10px "IBM Plex Mono", monospace';
            ctx.fillText(m.label, m.p.x + m.dx, m.p.y + m.dy);
          }
        });

        // Current operating point
        ctx.fillStyle = '#0F172A';
        ctx.beginPath();
        ctx.arc(curX, curY, 6.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 2;
        ctx.stroke();

        if (showAxisLabels) {
          ctx.font = '700 11px "IBM Plex Mono", monospace';
          ctx.fillStyle = '#0F172A';
          ctx.fillText('Stress σ (MPa)', padL - 10, padT - 12);
          ctx.textAlign = 'right';
          ctx.fillText('Engineering Strain ε (%)', padL + plotW, padT + plotH + 34);
          ctx.textAlign = 'left';

          ctx.font = '600 10px "IBM Plex Mono", monospace';
          ctx.fillStyle = '#64748B';
          for (let s = 0; s <= 4; s += 1) {
            const tx = toX(s);
            ctx.fillText(`${s}%`, tx - 8, padT + plotH + 16);
          }
        }
      }
      return;
    }

    // ------------------------------------------------------------------
    // MODE 2: Shear, Bulk & Moduli Links
    // ------------------------------------------------------------------
    if (mode === 'elasticity-moduli-bulk') {
      const sb = solveShearAndBulk(shearForceKN, shearAreaCm2, shearHeightCm, youngsGPa, poissonNu, pressureMPa);

      if (moduliSubMode === 'shear-bulk') {
        drawBadge(
          ctx,
          16,
          14,
          `● ISOTROPIC LINK: G = ${formatNum(sb.constants.shearGPa, 1)} GPa | K = ${formatNum(sb.constants.bulkGPa, 1)} GPa`,
          '#EFF6FF',
          '#BFDBFE',
          '#1E40AF',
        );

        // Left half: Shear Block
        const midX = w * 0.5;
        ctx.strokeStyle = '#E2E8F0';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(midX, 48);
        ctx.lineTo(midX, h - 24);
        ctx.stroke();

        const bx = w * 0.14;
        const by = h * 0.72;
        const bw = Math.min(130, w * 0.22);
        const bh = Math.min(130, h * 0.34);
        const visShiftPx = Math.min(68, Math.max(6, sb.shearStrainRad * 8500));

        // Base plate
        ctx.strokeStyle = '#334155';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(bx - 24, by);
        ctx.lineTo(bx + bw + 66, by);
        ctx.stroke();

        // Undeformed outline
        ctx.save();
        ctx.setLineDash([5, 4]);
        ctx.strokeStyle = '#94A3B8';
        ctx.lineWidth = 1.6;
        ctx.strokeRect(bx, by - bh, bw, bh);
        ctx.restore();

        // Sheared parallelogram
        ctx.fillStyle = 'rgba(217, 119, 6, 0.20)';
        ctx.strokeStyle = '#D97706';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(bx, by);
        ctx.lineTo(bx + bw, by);
        ctx.lineTo(bx + bw + visShiftPx, by - bh);
        ctx.lineTo(bx + visShiftPx, by - bh);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        drawArrow(ctx, bx + visShiftPx + 6, by - bh - 14, bx + visShiftPx + 74, by - bh - 14, '#DC2626', 2.6);
        if (showLabels) {
          ctx.font = '700 11px "IBM Plex Mono", monospace';
          ctx.fillStyle = '#92400E';
          ctx.fillText('PURE SHEAR (G = τ / γ)', bx - 10, 68);
          ctx.fillStyle = '#DC2626';
          ctx.fillText(`F_∥ = ${formatNum(shearForceKN, 0)} kN`, bx + visShiftPx + 10, by - bh - 24);
          ctx.fillStyle = '#1D4ED8';
          ctx.fillText(`γ = ${formatNum(sb.shearStrainRad * 1000, 2)} mrad`, bx + 10, by - bh * 0.45);
          ctx.fillStyle = '#475569';
          ctx.fillText(`Δx = ${formatNum(sb.lateralShiftMm, 3)} mm`, bx + 10, by + 22);
        }

        // Right half: Bulk Hydrostatic Cube
        const cx = w * 0.75;
        const cy = h * 0.56;
        const sidePx = Math.min(104, w * 0.18);
        const shrinkPx = Math.min(sidePx * 0.34, Math.abs(sb.volumetricStrain) * 14000);
        const newSide = Math.max(42, sidePx - shrinkPx);

        ctx.save();
        ctx.setLineDash([5, 4]);
        ctx.strokeStyle = '#94A3B8';
        ctx.lineWidth = 1.6;
        ctx.strokeRect(cx - sidePx / 2, cy - sidePx / 2, sidePx, sidePx);
        ctx.restore();

        ctx.fillStyle = 'rgba(37, 99, 235, 0.18)';
        ctx.strokeStyle = '#2563EB';
        ctx.lineWidth = 2.4;
        ctx.fillRect(cx - newSide / 2, cy - newSide / 2, newSide, newSide);
        ctx.strokeRect(cx - newSide / 2, cy - newSide / 2, newSide, newSide);

        // Inward hydrostatic pressure arrows
        const pGap = 28;
        drawArrow(ctx, cx - sidePx / 2 - pGap, cy, cx - newSide / 2 - 4, cy, '#DC2626', 2.3);
        drawArrow(ctx, cx + sidePx / 2 + pGap, cy, cx + newSide / 2 + 4, cy, '#DC2626', 2.3);
        drawArrow(ctx, cx, cy - sidePx / 2 - pGap, cx, cy - newSide / 2 - 4, '#DC2626', 2.3);
        drawArrow(ctx, cx, cy + sidePx / 2 + pGap, cx, cy + newSide / 2 + 4, '#DC2626', 2.3);

        if (showLabels) {
          ctx.font = '700 10.5px "IBM Plex Mono", monospace';
          ctx.fillStyle = '#1E40AF';
          ctx.fillText('HYDROSTATIC BULK (K)', w * 0.55, 68);
          ctx.fillStyle = '#DC2626';
          ctx.textAlign = 'center';
          ctx.fillText(`ΔP = ${formatNum(pressureMPa, 0)} MPa`, cx, cy - sidePx / 2 - pGap - 8);
          ctx.fillStyle = '#1E3A8A';
          ctx.fillText(`ΔV/V = ${formatNum(sb.volumeChangePct, 3)}%`, cx, cy + 4);
          ctx.textAlign = 'left';
        }
      } else {
        // Constants Sweep Plot: G/E and K/E vs Poisson's ratio ν
        drawBadge(
          ctx,
          16,
          14,
          sb.constants.nu >= 0.45
            ? '▲ NEAR-INCOMPRESSIBLE LIMIT (K → ∞)'
            : '● ISOTROPIC ELASTIC CONSTANTS (2 DOF)',
          sb.constants.nu >= 0.45 ? '#FEF2F2' : '#ECFDF5',
          sb.constants.nu >= 0.45 ? '#FCA5A5' : '#A7F3D0',
          sb.constants.nu >= 0.45 ? '#991B1B' : '#065F46',
        );

        const padL = 72;
        const padR = 44;
        const padT = 66;
        const padB = 64;
        const plotW = w - padL - padR;
        const plotH = h - padT - padB;
        const maxRatio = 6.0;

        const toX = (nuVal: number) => padL + (nuVal / 0.5) * plotW;
        const toY = (ratio: number) => padT + plotH - (Math.min(maxRatio, ratio) / maxRatio) * plotH;

        ctx.strokeStyle = '#334155';
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(padL, padT);
        ctx.lineTo(padL, padT + plotH);
        ctx.lineTo(padL + plotW, padT + plotH);
        ctx.stroke();

        // K/E curve
        ctx.strokeStyle = '#DC2626';
        ctx.lineWidth = 2.8;
        ctx.beginPath();
        for (let i = 0; i <= 120; i++) {
          const nuV = (i / 120) * 0.475;
          const kRatio = 1 / (3 * (1 - 2 * nuV));
          const x = toX(nuV);
          const y = toY(kRatio);
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();

        // G/E curve
        ctx.strokeStyle = '#2563EB';
        ctx.lineWidth = 2.8;
        ctx.beginPath();
        for (let i = 0; i <= 120; i++) {
          const nuV = (i / 120) * 0.49;
          const gRatio = 1 / (2 * (1 + nuV));
          const x = toX(nuV);
          const y = toY(gRatio);
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();

        // Current ν vertical tracker
        const curX = toX(sb.constants.nu);
        ctx.save();
        ctx.setLineDash([5, 4]);
        ctx.strokeStyle = '#0F172A';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(curX, padT);
        ctx.lineTo(curX, padT + plotH);
        ctx.stroke();
        ctx.restore();

        const gRatioCur = sb.constants.shearGPa / sb.constants.youngsGPa;
        const kRatioCur = sb.constants.bulkGPa / sb.constants.youngsGPa;

        ctx.fillStyle = '#2563EB';
        ctx.beginPath();
        ctx.arc(curX, toY(gRatioCur), 5.5, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#DC2626';
        ctx.beginPath();
        ctx.arc(curX, toY(kRatioCur), 5.5, 0, Math.PI * 2);
        ctx.fill();

        if (showLabels) {
          ctx.font = '700 10.5px "IBM Plex Mono", monospace';
          ctx.fillStyle = '#DC2626';
          ctx.fillText(`K/E = ${formatNum(kRatioCur, 2)} (${formatNum(sb.constants.bulkGPa, 1)} GPa)`, padL + 14, padT + 18);
          ctx.fillStyle = '#2563EB';
          ctx.fillText(`G/E = ${formatNum(gRatioCur, 3)} (${formatNum(sb.constants.shearGPa, 1)} GPa)`, padL + 14, padT + 38);
          ctx.fillStyle = '#0F172A';
          ctx.fillText(`ν = ${formatNum(sb.constants.nu, 2)}`, Math.min(curX + 8, padL + plotW - 60), padT + plotH - 14);
        }

        if (showAxisLabels) {
          ctx.font = '700 11px "IBM Plex Mono", monospace';
          ctx.fillStyle = '#0F172A';
          ctx.fillText('Modulus Ratio (K/E, G/E)', padL - 10, padT - 12);
          ctx.textAlign = 'right';
          ctx.fillText("Poisson's Ratio ν (0 → 0.5)", padL + plotW, padT + plotH + 34);
          ctx.textAlign = 'left';
        }
      }
      return;
    }

    // ------------------------------------------------------------------
    // MODE 3: Beam Bending & Cylinder Torsion
    // ------------------------------------------------------------------
    if (mode === 'elasticity-beam-torsion') {
      if (structSubMode === 'beam-bending') {
        const res = solveBeamBending(beamSpanM, beamLoadN, 10, beamHeightCm, youngsGPa, beamSupport);
        drawBadge(
          ctx,
          16,
          14,
          beamSupport === 'simply-supported'
            ? '● SIMPLY SUPPORTED BEAM (MIDSPAN LOAD)'
            : '● CANTILEVER BEAM (TIP LOAD)',
          '#EFF6FF',
          '#BFDBFE',
          '#1E40AF',
        );

        const leftX = 52;
        const rightX = w * 0.56;
        const spanPx = rightX - leftX;
        const baseY = h * 0.38;
        const beamH = Math.max(14, Math.min(34, beamHeightCm * 1.4));
        const visSagMax = Math.min(96, Math.max(12, res.maxDeflectionMm * 2.0));
        const normScale = res.maxDeflectionMm > 1e-6 ? visSagMax / res.maxDeflectionMm : 0;

        // Supports
        if (beamSupport === 'simply-supported') {
          ctx.fillStyle = '#334155';
          ctx.beginPath();
          ctx.moveTo(leftX, baseY + beamH / 2);
          ctx.lineTo(leftX - 11, baseY + beamH / 2 + 20);
          ctx.lineTo(leftX + 11, baseY + beamH / 2 + 20);
          ctx.closePath();
          ctx.fill();

          ctx.fillStyle = '#DBEAFE';
          ctx.strokeStyle = '#2563EB';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(rightX, baseY + beamH / 2 + 10, 9, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();

          drawArrow(ctx, leftX, baseY + beamH / 2 + 52, leftX, baseY + beamH / 2 + 24, '#059669', 2.4);
          drawArrow(ctx, rightX, baseY + beamH / 2 + 52, rightX, baseY + beamH / 2 + 22, '#059669', 2.4);
        } else {
          // Clamped wall at leftX
          ctx.strokeStyle = '#334155';
          ctx.lineWidth = 4;
          ctx.beginPath();
          ctx.moveTo(leftX, baseY - 60);
          ctx.lineTo(leftX, baseY + 80);
          ctx.stroke();
        }

        // Undeformed neutral axis reference
        ctx.save();
        ctx.setLineDash([5, 4]);
        ctx.strokeStyle = '#94A3B8';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(leftX, baseY);
        ctx.lineTo(rightX, baseY);
        ctx.stroke();
        ctx.restore();

        // Draw bent beam polygon
        ctx.fillStyle = 'rgba(37, 99, 235, 0.16)';
        ctx.strokeStyle = '#2563EB';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        res.profile.forEach((pt, idx) => {
          const px = leftX + pt.xNorm * spanPx;
          const py = baseY + pt.deflectionMm * normScale - beamH / 2;
          if (idx === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        });
        for (let i = res.profile.length - 1; i >= 0; i--) {
          const pt = res.profile[i];
          const px = leftX + pt.xNorm * spanPx;
          const py = baseY + pt.deflectionMm * normScale + beamH / 2;
          ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Neutral axis along deformed beam
        if (showComponents) {
          ctx.save();
          ctx.setLineDash([4, 3]);
          ctx.strokeStyle = '#1E293B';
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          res.profile.forEach((pt, idx) => {
            const px = leftX + pt.xNorm * spanPx;
            const py = baseY + pt.deflectionMm * normScale;
            if (idx === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          });
          ctx.stroke();
          ctx.restore();
        }

        // Load arrow P
        const loadX = beamSupport === 'simply-supported' ? leftX + spanPx / 2 : rightX;
        const loadYTip =
          baseY +
          (beamSupport === 'simply-supported'
            ? res.profile[Math.floor(res.profile.length / 2)].deflectionMm
            : res.profile[res.profile.length - 1].deflectionMm) *
            normScale -
          beamH / 2;
        drawArrow(ctx, loadX, loadYTip - 58, loadX, loadYTip - 2, '#DC2626', 3);

        if (showLabels) {
          ctx.font = '700 10.5px "IBM Plex Mono", monospace';
          ctx.fillStyle = '#DC2626';
          ctx.fillText(`P = ${formatNum(beamLoadN, 0)} N`, loadX + 10, loadYTip - 42);
          ctx.fillStyle = '#1E40AF';
          ctx.fillText(`δ_max = ${formatNum(res.maxDeflectionMm, 2)} mm`, leftX + spanPx * 0.25, h * 0.85);
          if (beamSupport === 'simply-supported') {
            ctx.fillStyle = '#059669';
            ctx.fillText(`R_A=${formatNum(res.reactionLeftN, 0)}N`, leftX - 24, baseY + beamH / 2 + 68);
            ctx.fillText(`R_B=${formatNum(res.reactionRightN, 0)}N`, rightX - 24, baseY + beamH / 2 + 68);
          }
        }

        // Right inset: Bending stress profile σ(y) = -My/I across cross-section
        const sx = w * 0.78;
        const sy = h * 0.52;
        const sh = 140;
        ctx.fillStyle = '#F8FAFC';
        ctx.strokeStyle = '#CBD5E1';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.roundRect(sx - 64, sy - sh / 2 - 42, 134, sh + 82, 10);
        ctx.fill();
        ctx.stroke();

        ctx.strokeStyle = '#475569';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(sx, sy - sh / 2);
        ctx.lineTo(sx, sy + sh / 2);
        ctx.moveTo(sx - 44, sy);
        ctx.lineTo(sx + 44, sy);
        ctx.stroke();

        // Linear stress bowtie
        ctx.fillStyle = 'rgba(220, 38, 38, 0.24)';
        ctx.beginPath();
        ctx.moveTo(sx, sy);
        ctx.lineTo(sx - 38, sy - sh / 2);
        ctx.lineTo(sx, sy - sh / 2);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = 'rgba(37, 99, 235, 0.24)';
        ctx.beginPath();
        ctx.moveTo(sx, sy);
        ctx.lineTo(sx + 38, sy + sh / 2);
        ctx.lineTo(sx, sy + sh / 2);
        ctx.closePath();
        ctx.fill();

        ctx.strokeStyle = '#0F172A';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(sx - 38, sy - sh / 2);
        ctx.lineTo(sx + 38, sy + sh / 2);
        ctx.stroke();

        if (showLabels) {
          ctx.font = '700 10px "IBM Plex Mono", monospace';
          ctx.fillStyle = '#0F172A';
          ctx.textAlign = 'center';
          ctx.fillText('σ(y) = −My/I', sx, sy - sh / 2 - 20);
          ctx.fillStyle = '#DC2626';
          ctx.fillText(beamSupport === 'simply-supported' ? 'Compression' : 'Tension', sx - 2, sy - sh / 2 - 6);
          ctx.fillStyle = '#2563EB';
          ctx.fillText(`σ_max=${formatNum(res.maxBendingStressMPa, 1)}MPa`, sx + 3, sy + sh / 2 + 20);
          ctx.textAlign = 'left';
        }
      } else {
        // Cylinder Torsion Mode
        const res = solveCylinderTorsion(torqueNm, shaftRadiusMm, shaftLengthM, 80, hollowInnerFrac);
        drawBadge(
          ctx,
          16,
          14,
          hollowInnerFrac > 0.05
            ? `● HOLLOW SHAFT (r_i/R = ${formatNum(hollowInnerFrac, 2)})`
            : '● SOLID CIRCULAR SHAFT (J = πR⁴/2)',
          '#EFF6FF',
          '#BFDBFE',
          '#1E40AF',
        );

        const wallX = 48;
        const cylLenPx = Math.min(w * 0.33, 106 + shaftLengthM * 24);
        const cylCy = h * 0.5;
        const cylR = Math.max(26, Math.min(62, shaftRadiusMm * 1.25));
        const endX = wallX + cylLenPx;

        // Left wall
        ctx.strokeStyle = '#334155';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(wallX, cylCy - cylR - 26);
        ctx.lineTo(wallX, cylCy + cylR + 26);
        ctx.stroke();

        // Cylinder body
        ctx.fillStyle = 'rgba(37, 99, 235, 0.13)';
        ctx.strokeStyle = '#2563EB';
        ctx.lineWidth = 2.2;
        ctx.fillRect(wallX, cylCy - cylR, cylLenPx, cylR * 2);
        ctx.beginPath();
        ctx.moveTo(wallX, cylCy - cylR);
        ctx.lineTo(endX, cylCy - cylR);
        ctx.moveTo(wallX, cylCy + cylR);
        ctx.lineTo(endX, cylCy + cylR);
        ctx.stroke();

        // Centerline
        ctx.save();
        ctx.setLineDash([5, 4]);
        ctx.strokeStyle = '#64748B';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(wallX, cylCy);
        ctx.lineTo(endX, cylCy);
        ctx.stroke();
        ctx.restore();

        // Right end-face ellipse
        ctx.fillStyle = '#DBEAFE';
        ctx.strokeStyle = '#1D4ED8';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.ellipse(endX, cylCy, 22, cylR, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        if (hollowInnerFrac > 0.05) {
          const ir = cylR * hollowInnerFrac;
          ctx.fillStyle = '#FFFFFF';
          ctx.strokeStyle = '#475569';
          ctx.lineWidth = 1.8;
          ctx.beginPath();
          ctx.ellipse(endX, cylCy, 22 * hollowInnerFrac, ir, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        }

        // Twisted surface generator curve (exaggerated visibly while preserving sign)
        const visPhi = Math.min(1.15, res.twistRad * 14);
        const endTipX = endX + 22 * Math.sin(visPhi);
        const endTipY = cylCy - cylR * Math.cos(visPhi);

        // Reference un-twisted radial line on right face
        ctx.save();
        ctx.setLineDash([4, 3]);
        ctx.strokeStyle = '#94A3B8';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(endX, cylCy);
        ctx.lineTo(endX, cylCy - cylR);
        ctx.stroke();
        ctx.restore();

        // Twisted radius and helix
        ctx.strokeStyle = '#DC2626';
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.moveTo(wallX, cylCy - cylR);
        ctx.quadraticCurveTo(wallX + cylLenPx * 0.55, cylCy - cylR * 0.92, endTipX, endTipY);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(endX, cylCy);
        ctx.lineTo(endTipX, endTipY);
        ctx.stroke();

        // Torque arc arrow
        ctx.strokeStyle = '#059669';
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.arc(endX + 36, cylCy, 26, -Math.PI * 0.4, Math.PI * 0.45);
        ctx.stroke();
        drawArrow(ctx, endX + 46, cylCy + 20, endX + 38, cylCy + 25, '#059669', 2.4);

        if (showLabels) {
          ctx.font = '700 10.5px "IBM Plex Mono", monospace';
          ctx.fillStyle = '#DC2626';
          ctx.fillText(`φ = ${formatNum(res.twistDeg, 2)}° (${formatNum(res.twistRad * 1000, 1)} mrad)`, wallX + 14, cylCy - cylR - 14);
          ctx.fillStyle = '#059669';
          ctx.fillText(`T = ${formatNum(torqueNm, 0)} N·m`, endX + 42, cylCy - 26);
        }

        // Right inset: Radial shear profile τ(r) = Tr / J
        const px0 = w * 0.77;
        const py0 = h * 0.72;
        const ph = 150;
        ctx.fillStyle = '#F8FAFC';
        ctx.strokeStyle = '#CBD5E1';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.roundRect(px0 - 54, py0 - ph - 30, 130, ph + 56, 10);
        ctx.fill();
        ctx.stroke();

        ctx.strokeStyle = '#475569';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(px0, py0);
        ctx.lineTo(px0, py0 - ph);
        ctx.moveTo(px0 - 12, py0);
        ctx.lineTo(px0 + 62, py0);
        ctx.stroke();

        const rInPx = hollowInnerFrac * ph;
        ctx.fillStyle = 'rgba(220, 38, 38, 0.22)';
        ctx.beginPath();
        ctx.moveTo(px0, py0 - rInPx);
        ctx.lineTo(px0 + 52 * hollowInnerFrac, py0 - rInPx);
        ctx.lineTo(px0 + 52, py0 - ph);
        ctx.lineTo(px0, py0 - ph);
        ctx.closePath();
        ctx.fill();

        ctx.strokeStyle = '#DC2626';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(px0 + 52 * hollowInnerFrac, py0 - rInPx);
        ctx.lineTo(px0 + 52, py0 - ph);
        ctx.stroke();

        if (showLabels) {
          ctx.font = '700 10px "IBM Plex Mono", monospace';
          ctx.fillStyle = '#0F172A';
          ctx.fillText('Radial τ(r)', px0 - 30, py0 - ph - 12);
          ctx.fillStyle = '#DC2626';
          ctx.fillText(`τ_max=${formatNum(res.maxShearStressMPa, 1)}MPa`, px0 - 44, py0 + 18);
        }
      }
      return;
    }

    // ------------------------------------------------------------------
    // MODE 4: Elastic Stability & Euler Buckling
    // ------------------------------------------------------------------
    const res = solveEulerBuckling(youngsGPa, colWidthMm, colWidthMm, colLengthM, colLoadKN, bucklingBc);
    drawBadge(
      ctx,
      16,
      14,
      res.isBuckled
        ? `▲ COLUMN BUCKLED (P ≥ P_cr = ${formatNum(res.criticalLoadKN, 1)} kN)`
        : `● STABLE COMPRESSION (SF = ${formatNum(res.safetyFactor, 2)}×)`,
      res.isBuckled ? '#FEF2F2' : '#ECFDF5',
      res.isBuckled ? '#FCA5A5' : '#A7F3D0',
      res.isBuckled ? '#991B1B' : '#065F46',
    );

    // Left column visualizer
    const colX = w * 0.22;
    const botY = h * 0.84;
    const topY = h * 0.22;
    const colPxH = botY - topY;

    // Undeformed axis
    ctx.save();
    ctx.setLineDash([5, 4]);
    ctx.strokeStyle = '#CBD5E1';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(colX, topY);
    ctx.lineTo(colX, botY);
    ctx.stroke();
    ctx.restore();

    // Base & Top constraint graphics
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(colX - 36, botY);
    ctx.lineTo(colX + 36, botY);
    ctx.stroke();

    if (bucklingBc === 'pinned-pinned') {
      ctx.fillStyle = '#DBEAFE';
      ctx.strokeStyle = '#2563EB';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(colX, botY, 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(colX, topY, 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    } else if (bucklingBc === 'fixed-fixed') {
      ctx.fillStyle = '#334155';
      ctx.fillRect(colX - 24, botY - 4, 48, 8);
      ctx.fillRect(colX - 24, topY - 4, 48, 8);
    } else if (bucklingBc === 'fixed-pinned') {
      ctx.fillStyle = '#334155';
      ctx.fillRect(colX - 24, botY - 4, 48, 8);
      ctx.fillStyle = '#DBEAFE';
      ctx.strokeStyle = '#2563EB';
      ctx.beginPath();
      ctx.arc(colX, topY, 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    } else {
      // fixed-free flagpole
      ctx.fillStyle = '#334155';
      ctx.fillRect(colX - 24, botY - 4, 48, 8);
    }

    // Column mode curve
    const amp = res.isBuckled ? Math.min(54, 16 + (res.loadRatio - 1) * 28) : 0;
    const freeTopShift = bucklingBc === 'fixed-free' && res.isBuckled ? amp : 0;

    ctx.strokeStyle = res.isBuckled ? '#DC2626' : '#059669';
    ctx.lineWidth = Math.max(5, Math.min(12, colWidthMm * 0.28));
    ctx.lineCap = 'round';
    ctx.beginPath();
    const nSeg = 48;
    for (let i = 0; i <= nSeg; i++) {
      const s = i / nSeg; // 0 at bottom, 1 at top
      let shape = 0;
      if (bucklingBc === 'pinned-pinned') {
        shape = Math.sin(Math.PI * s);
      } else if (bucklingBc === 'fixed-fixed') {
        shape = 0.5 * (1 - Math.cos(2 * Math.PI * s));
      } else if (bucklingBc === 'fixed-free') {
        shape = 1 - Math.cos((Math.PI / 2) * s);
      } else {
        // fixed-pinned approx mode
        shape = Math.sin(Math.PI * s) * Math.sin((Math.PI / 2) * s);
      }
      const px = colX + amp * shape;
      const py = botY - s * colPxH;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();

    // Compressive load arrow at top
    drawArrow(ctx, colX + freeTopShift, topY - 48, colX + freeTopShift, topY - 8, res.isBuckled ? '#DC2626' : '#059669', 3);
    if (showLabels) {
      ctx.font = '700 10.5px "IBM Plex Mono", monospace';
      ctx.fillStyle = res.isBuckled ? '#DC2626' : '#065F46';
      ctx.fillText(`P = ${formatNum(colLoadKN, 1)} kN`, colX + freeTopShift + 12, topY - 28);
      ctx.fillStyle = '#334155';
      ctx.fillText(`K = ${formatNum(res.effectiveLengthFactor, 1)} (L=${formatNum(colLengthM, 1)}m)`, colX - 42, botY + 24);
    }

    // Right chart: Euler Stability Curve P_cr(L) vs Length L
    const gx0 = w * 0.48;
    const gy0 = h * 0.80;
    const gw = w * 0.46;
    const gh = h * 0.56;

    ctx.fillStyle = '#F8FAFC';
    ctx.strokeStyle = '#CBD5E1';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.roundRect(gx0 - 46, gy0 - gh - 28, gw + 68, gh + 66, 10);
    ctx.fill();
    ctx.stroke();

    const maxL = 4.0;
    const minL = 0.6;
    const pMaxPlot = Math.max(colLoadKN * 1.35, res.criticalLoadKN * 1.45, 80);

    const pToX = (lVal: number) => gx0 + ((lVal - minL) / (maxL - minL)) * gw;
    const pToY = (pVal: number) => gy0 - Math.min(1, pVal / pMaxPlot) * gh;

    // Shaded safe zone below curve
    ctx.fillStyle = 'rgba(16, 185, 129, 0.12)';
    ctx.beginPath();
    ctx.moveTo(pToX(minL), gy0);
    for (let i = 0; i <= 80; i++) {
      const lSample = minL + (i / 80) * (maxL - minL);
      const sample = solveEulerBuckling(youngsGPa, colWidthMm, colWidthMm, lSample, colLoadKN, bucklingBc);
      ctx.lineTo(pToX(lSample), pToY(sample.criticalLoadKN));
    }
    ctx.lineTo(pToX(maxL), gy0);
    ctx.closePath();
    ctx.fill();

    // Axes
    ctx.strokeStyle = '#475569';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(gx0, gy0 - gh);
    ctx.lineTo(gx0, gy0);
    ctx.lineTo(gx0 + gw, gy0);
    ctx.stroke();

    // Critical hyperbola
    ctx.strokeStyle = '#2563EB';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    for (let i = 0; i <= 80; i++) {
      const lSample = minL + (i / 80) * (maxL - minL);
      const sample = solveEulerBuckling(youngsGPa, colWidthMm, colWidthMm, lSample, colLoadKN, bucklingBc);
      const cx = pToX(lSample);
      const cy = pToY(sample.criticalLoadKN);
      if (i === 0) ctx.moveTo(cx, cy);
      else ctx.lineTo(cx, cy);
    }
    ctx.stroke();

    // Operating dot (L, P)
    const opX = pToX(Math.min(maxL, Math.max(minL, colLengthM)));
    const opY = pToY(colLoadKN);
    ctx.fillStyle = res.isBuckled ? '#DC2626' : '#059669';
    ctx.beginPath();
    ctx.arc(opX, opY, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 1.8;
    ctx.stroke();

    if (showLabels) {
      ctx.font = '700 10px "IBM Plex Mono", monospace';
      ctx.fillStyle = '#1E40AF';
      ctx.fillText('P_cr(L) = π²EI / (KL)²', gx0 + 54, gy0 - gh + 18);
      ctx.fillStyle = res.isBuckled ? '#DC2626' : '#059669';
      ctx.fillText(`Operating (${formatNum(colLengthM, 1)}m, ${formatNum(colLoadKN, 0)}kN)`, Math.min(opX + 8, gx0 + gw - 145), Math.max(gy0 - gh + 32, opY - 8));
    }
    if (showAxisLabels) {
      ctx.font = '700 10px "IBM Plex Mono", monospace';
      ctx.fillStyle = '#0F172A';
      ctx.fillText('Load P (kN)', gx0 - 34, gy0 - gh - 10);
      ctx.textAlign = 'right';
      ctx.fillText('Column Length L (m)', gx0 + gw, gy0 + 22);
      ctx.textAlign = 'left';
    }
  }, [
    mode,
    stressSubMode,
    axialForceKN,
    barLengthM,
    barWidthMm,
    youngsGPa,
    poissonNu,
    curveStrainPct,
    yieldMPa,
    utsMPa,
    moduliSubMode,
    shearForceKN,
    shearAreaCm2,
    shearHeightCm,
    pressureMPa,
    structSubMode,
    beamSupport,
    beamSpanM,
    beamLoadN,
    beamHeightCm,
    torqueNm,
    shaftRadiusMm,
    shaftLengthM,
    hollowInnerFrac,
    bucklingBc,
    colLengthM,
    colWidthMm,
    colLoadKN,
    showGrid,
    showAxisLabels,
    showLabels,
    showComponents,
    zoom,
    size,
  ]);

  return (
    <div ref={containerRef} className="w-full">
      <canvas
        ref={canvasRef}
        data-testid="elasticity-canvas"
        aria-label={ariaLabel}
        style={{ width: size.width, height: size.height }}
        className="block rounded-lg border border-slate-200 bg-white"
      />
    </div>
  );
}
