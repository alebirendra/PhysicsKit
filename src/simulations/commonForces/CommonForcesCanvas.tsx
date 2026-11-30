import { useEffect, useRef, useState } from 'react';
import {
  atwoodMachine,
  curvedSurfaceDynamics,
  frictionForceAnalysis,
  halfAtwoodConnectedBodies,
  hangingTwoAngleTension,
  hookesLawForce,
  linearDragStep,
  pulleyMechanicalAdvantage,
  quadraticDragStep,
  universalGravitation,
} from '../../services/physics/commonForcesMath';
import { formatNum } from '../../services/physics/vectorMath';

export type CommonForcesCanvasMode =
  | 'forces-gravity-tension'
  | 'forces-spring-friction'
  | 'forces-drag-terminal'
  | 'forces-pulley-curved';

interface CommonForcesCanvasProps {
  mode: CommonForcesCanvasMode;
  tNow: number;
  // Mode 1: Gravity & Tension
  gravSubMode: 'gravity' | 'tension';
  gravM1Kg: number; // in 10^10 kg scale for visible tabletop/astro demo
  gravM2Kg: number;
  gravDistM: number;
  cableMassKg: number;
  cableAlphaDeg: number;
  cableBetaDeg: number;
  // Mode 2: Spring & Friction
  springFricSubMode: 'spring' | 'friction';
  springK: number;
  springMassKg: number;
  springAmpM: number;
  fricMassKg: number;
  fricPullN: number;
  fricMuS: number;
  fricMuK: number;
  fricMuR: number;
  fricKind: 'sliding' | 'rolling';
  // Mode 3: Fluid Drag & Terminal Velocity
  dragLawMode: 'both' | 'linear' | 'quadratic';
  dragMassKg: number;
  dragLinearB: number;
  dragQuadC: number;
  // Mode 4: Inclines, Connected Bodies, Pulleys, Atwood & Curved Surfaces
  mechSubMode: 'atwood' | 'connected' | 'pulley' | 'curved';
  atwoodM1Kg: number;
  atwoodM2Kg: number;
  inclineDeg: number;
  inclineMuK: number;
  pulleyStrands: number;
  pulleyLoadKg: number;
  pulleyEff: number;
  curvedGeom: 'hill-crest' | 'valley-dip' | 'banked-curve';
  curvedSpeedMs: number;
  curvedRadiusM: number;
  curvedMassKg: number;
  curvedBankDeg: number;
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
  lineWidth = 2.5,
  dashed = false,
) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy);
  if (len < 3) return;
  const headLen = Math.min(10, Math.max(6, len * 0.24));
  const angle = Math.atan2(dy, dx);

  ctx.save();
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = lineWidth;
  ctx.lineCap = 'round';
  if (dashed) ctx.setLineDash([5, 4]);

  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2 - headLen * 0.65 * Math.cos(angle), y2 - headLen * 0.65 * Math.sin(angle));
  ctx.stroke();

  ctx.setLineDash([]);
  ctx.beginPath();
  ctx.moveTo(x2, y2);
  ctx.lineTo(x2 - headLen * Math.cos(angle - Math.PI / 7), y2 - headLen * Math.sin(angle - Math.PI / 7));
  ctx.lineTo(x2 - headLen * Math.cos(angle + Math.PI / 7), y2 - headLen * Math.sin(angle + Math.PI / 7));
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawTag(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  color: string,
  align: CanvasTextAlign = 'center',
) {
  ctx.save();
  ctx.font = '600 11px "Plus Jakarta Sans", system-ui, sans-serif';
  const metrics = ctx.measureText(text);
  const padX = 6;
  const boxW = metrics.width + padX * 2;
  const boxH = 18;
  const bx = align === 'center' ? x - boxW / 2 : align === 'left' ? x : x - boxW;
  const by = y - 13;
  ctx.fillStyle = 'rgba(255, 255, 255, 0.92)';
  ctx.strokeStyle = 'rgba(203, 213, 225, 0.9)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.roundRect(bx, by, boxW, boxH, 4);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = color;
  ctx.textAlign = 'left';
  ctx.fillText(text, bx + padX, y);
  ctx.restore();
}

function drawSpringZigzag(
  ctx: CanvasRenderingContext2D,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  coils = 9,
  amp = 9,
) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy);
  if (len < 10) return;
  const ux = dx / len;
  const uy = dy / len;
  const nx = -uy;
  const ny = ux;
  const lead = 12;
  const bodyLen = Math.max(8, len - 2 * lead);

  ctx.save();
  ctx.strokeStyle = '#475569';
  ctx.lineWidth = 2.2;
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x1 + ux * lead, y1 + uy * lead);
  const steps = coils * 2;
  for (let i = 1; i < steps; i += 1) {
    const frac = i / steps;
    const s = lead + frac * bodyLen;
    const side = i % 2 === 1 ? amp : -amp;
    ctx.lineTo(x1 + ux * s + nx * side, y1 + uy * s + ny * side);
  }
  ctx.lineTo(x2 - ux * lead, y2 - uy * lead);
  ctx.lineTo(x2, y2);
  ctx.stroke();
  ctx.restore();
}

export function CommonForcesCanvas(props: CommonForcesCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [size, setSize] = useState({ width: 760, height: 470 });

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const ro = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = Math.max(320, Math.round(entry.contentRect.width));
        const h = Math.max(360, Math.min(540, Math.round(w * 0.62)));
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
    const { width: w, height: h } = size;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    ctx.fillStyle = '#F8FAFC';
    ctx.fillRect(0, 0, w, h);

    if (props.showGrid) {
      const step = 32 * props.zoom;
      ctx.strokeStyle = '#E2E8F0';
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let x = (w / 2) % step; x < w; x += step) {
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
      }
      for (let y = (h / 2) % step; y < h; y += step) {
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
      }
      ctx.stroke();
    }

    // 1. GRAVITY & TENSION
    if (props.mode === 'forces-gravity-tension') {
      if (props.gravSubMode === 'gravity') {
        const cy = h * 0.44;
        const pxSpan = Math.min(w * 0.62, Math.max(120, props.gravDistM * 38 * props.zoom));
        const x1 = w / 2 - pxSpan / 2;
        const x2 = w / 2 + pxSpan / 2;
        const r1 = 18 + Math.sqrt(props.gravM1Kg) * 5;
        const r2 = 16 + Math.sqrt(props.gravM2Kg) * 5;

        const res = universalGravitation(props.gravM1Kg * 1e6, props.gravM2Kg * 1e6, props.gravDistM);
        const arrowLen = Math.min(pxSpan * 0.42, Math.max(26, res.forceMag * 6.5));

        ctx.save();
        ctx.strokeStyle = '#94A3B8';
        ctx.setLineDash([5, 4]);
        ctx.beginPath();
        ctx.moveTo(x1, cy);
        ctx.lineTo(x2, cy);
        ctx.stroke();
        ctx.restore();

        // Masses
        ctx.fillStyle = '#DBEAFE';
        ctx.strokeStyle = '#2563EB';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.arc(x1, cy, r1, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#FEE2E2';
        ctx.strokeStyle = '#DC2626';
        ctx.beginPath();
        ctx.arc(x2, cy, r2, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        if (props.showLabels) {
          ctx.fillStyle = '#1E40AF';
          ctx.font = '700 12px "Plus Jakarta Sans", system-ui, sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText(`m₁ = ${formatNum(props.gravM1Kg, 1)}×10⁶ kg`, x1, cy - r1 - 10);
          ctx.fillStyle = '#991B1B';
          ctx.fillText(`m₂ = ${formatNum(props.gravM2Kg, 1)}×10⁶ kg`, x2, cy - r2 - 10);
        }

        drawArrow(ctx, x1 + r1 + 4, cy, x1 + r1 + 4 + arrowLen, cy, '#2563EB', 3);
        drawArrow(ctx, x2 - r2 - 4, cy, x2 - r2 - 4 - arrowLen, cy, '#DC2626', 3);

        if (props.showLabels) {
          drawTag(ctx, `F₁₂ = ${formatNum(res.forceMag, 2)} N`, x1 + r1 + 4 + arrowLen / 2, cy - 16, '#1D4ED8');
          drawTag(ctx, `F₂₁ = ${formatNum(res.forceMag, 2)} N`, x2 - r2 - 4 - arrowLen / 2, cy + 28, '#B91C1C');
        }

        // Distance bracket
        const dimY = cy + Math.max(r1, r2) + 42;
        ctx.strokeStyle = '#475569';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(x1, dimY);
        ctx.lineTo(x2, dimY);
        ctx.moveTo(x1, dimY - 6);
        ctx.lineTo(x1, dimY + 6);
        ctx.moveTo(x2, dimY - 6);
        ctx.lineTo(x2, dimY + 6);
        ctx.stroke();
        drawTag(ctx, `r = ${formatNum(props.gravDistM, 1)} m`, w / 2, dimY + 24, '#0F172A');

        // 1/r^2 mini curve at bottom
        const gx = 36;
        const gy = h - 98;
        const gw = w - 72;
        const gh = 64;
        ctx.fillStyle = 'rgba(255,255,255,0.9)';
        ctx.strokeStyle = '#E2E8F0';
        ctx.beginPath();
        ctx.roundRect(gx, gy, gw, gh, 8);
        ctx.fill();
        ctx.stroke();

        const fRef = universalGravitation(props.gravM1Kg * 1e6, props.gravM2Kg * 1e6, 2).forceMag;
        ctx.strokeStyle = '#2563EB';
        ctx.lineWidth = 2;
        ctx.beginPath();
        for (let i = 0; i <= 80; i += 1) {
          const rVal = 2 + (i / 80) * 10;
          const fVal = universalGravitation(props.gravM1Kg * 1e6, props.gravM2Kg * 1e6, rVal).forceMag;
          const px = gx + 14 + (i / 80) * (gw - 28);
          const py = gy + gh - 12 - Math.min(1, fVal / Math.max(1e-6, fRef)) * (gh - 24);
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.stroke();

        const dotFrac = Math.min(1, Math.max(0, (props.gravDistM - 2) / 10));
        const dotX = gx + 14 + dotFrac * (gw - 28);
        const dotY = gy + gh - 12 - Math.min(1, res.forceMag / Math.max(1e-6, fRef)) * (gh - 24);
        ctx.fillStyle = '#DC2626';
        ctx.beginPath();
        ctx.arc(dotX, dotY, 4.5, 0, Math.PI * 2);
        ctx.fill();
        drawTag(ctx, 'Inverse-Square F(r) Curve', gx + 96, gy + 18, '#334155');
        return;
      }

      // Two-cable tension equilibrium
      const ceilY = 46;
      const knotX = w * 0.5;
      const knotY = h * 0.53;
      const alphaRad = (props.cableAlphaDeg * Math.PI) / 180;
      const betaRad = (props.cableBetaDeg * Math.PI) / 180;
      const leftAnchorX = Math.max(40, knotX - (knotY - ceilY) / Math.tan(alphaRad));
      const rightAnchorX = Math.min(w - 40, knotX + (knotY - ceilY) / Math.tan(betaRad));

      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(32, ceilY);
      ctx.lineTo(w - 32, ceilY);
      ctx.stroke();

      ctx.strokeStyle = '#64748B';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(leftAnchorX, ceilY);
      ctx.lineTo(knotX, knotY);
      ctx.lineTo(rightAnchorX, ceilY);
      ctx.moveTo(knotX, knotY);
      ctx.lineTo(knotX, knotY + 42);
      ctx.stroke();

      ctx.fillStyle = '#DBEAFE';
      ctx.strokeStyle = '#2563EB';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(knotX - 28, knotY + 42, 56, 38, 6);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#1E40AF';
      ctx.font = '700 12px "Plus Jakarta Sans", system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(`${formatNum(props.cableMassKg, 0)} kg`, knotX, knotY + 65);

      const tRes = hangingTwoAngleTension(props.cableMassKg, props.cableAlphaDeg, props.cableBetaDeg);
      const forceScale = 105 / Math.max(tRes.weight, tRes.tLeft, tRes.tRight);
      const t1EndX = knotX + tRes.tLeftX * forceScale;
      const t1EndY = knotY - tRes.tLeftY * forceScale;
      const t2EndX = knotX + tRes.tRightX * forceScale;
      const t2EndY = knotY - tRes.tRightY * forceScale;
      const wEndY = knotY + tRes.weight * forceScale;

      if (props.showComponents) {
        ctx.save();
        ctx.setLineDash([4, 4]);
        ctx.strokeStyle = '#059669';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(t1EndX, t1EndY);
        ctx.lineTo(t1EndX, knotY);
        ctx.moveTo(t1EndX, t1EndY);
        ctx.lineTo(knotX, t1EndY);
        ctx.stroke();

        ctx.strokeStyle = '#2563EB';
        ctx.beginPath();
        ctx.moveTo(t2EndX, t2EndY);
        ctx.lineTo(t2EndX, knotY);
        ctx.moveTo(t2EndX, t2EndY);
        ctx.lineTo(knotX, t2EndY);
        ctx.stroke();
        ctx.restore();
      }

      drawArrow(ctx, knotX, knotY, t1EndX, t1EndY, '#059669', 3);
      drawArrow(ctx, knotX, knotY, t2EndX, t2EndY, '#2563EB', 3);
      drawArrow(ctx, knotX, knotY, knotX, wEndY, '#DC2626', 3);

      ctx.fillStyle = '#0F172A';
      ctx.beginPath();
      ctx.arc(knotX, knotY, 5, 0, Math.PI * 2);
      ctx.fill();

      if (props.showLabels) {
        drawTag(ctx, `α = ${props.cableAlphaDeg}°`, leftAnchorX + 30, ceilY + 20, '#475569');
        drawTag(ctx, `β = ${props.cableBetaDeg}°`, rightAnchorX - 30, ceilY + 20, '#475569');
        drawTag(ctx, `T₁ = ${formatNum(tRes.tLeft, 1)} N`, t1EndX - 36, t1EndY + 4, '#047857');
        drawTag(ctx, `T₂ = ${formatNum(tRes.tRight, 1)} N`, t2EndX + 38, t2EndY + 4, '#1D4ED8');
        drawTag(ctx, `mg = ${formatNum(tRes.weight, 1)} N`, knotX, wEndY + 20, '#B91C1C');
      }
      return;
    }

    // 2. SPRING & FRICTION
    if (props.mode === 'forces-spring-friction') {
      if (props.springFricSubMode === 'spring') {
        const wallX = 56;
        const floorY = h * 0.44;
        const eqX = w * 0.46;
        const omega = Math.sqrt(props.springK / Math.max(0.2, props.springMassKg));
        const dxM = props.springAmpM * Math.cos(omega * props.tNow);
        const pxPerM = 280 * props.zoom;
        const blockX = eqX + dxM * pxPerM;
        const sp = hookesLawForce(props.springK, dxM);

        // Wall & floor
        ctx.strokeStyle = '#334155';
        ctx.lineWidth = 3.5;
        ctx.beginPath();
        ctx.moveTo(wallX, floorY - 76);
        ctx.lineTo(wallX, floorY);
        ctx.lineTo(w - 36, floorY);
        ctx.stroke();

        // Equilibrium marker
        ctx.save();
        ctx.strokeStyle = '#94A3B8';
        ctx.setLineDash([5, 4]);
        ctx.beginPath();
        ctx.moveTo(eqX, floorY - 78);
        ctx.lineTo(eqX, floorY + 28);
        ctx.stroke();
        ctx.restore();
        if (props.showAxisLabels) {
          drawTag(ctx, 'x = 0 (eq)', eqX, floorY - 84, '#475569');
        }

        drawSpringZigzag(ctx, wallX, floorY - 24, blockX - 24, floorY - 24, 10, 10);

        ctx.fillStyle = '#DBEAFE';
        ctx.strokeStyle = '#2563EB';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.roundRect(blockX - 24, floorY - 48, 48, 48, 6);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#1E40AF';
        ctx.font = '700 12px "Plus Jakarta Sans", system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(`${formatNum(props.springMassKg, 1)} kg`, blockX, floorY - 20);

        // Force arrow F_s = -k dx
        const arrowPx = Math.max(-130, Math.min(130, sp.restoringForce * 0.85));
        if (Math.abs(arrowPx) > 4) {
          drawArrow(ctx, blockX, floorY - 24, blockX + arrowPx, floorY - 24, '#DC2626', 3);
          if (props.showLabels) {
            drawTag(
              ctx,
              `Fₛ = ${formatNum(sp.restoringForce, 1)} N`,
              blockX + arrowPx * 0.6,
              floorY - 68,
              '#B91C1C',
            );
          }
        }

        // Hooke's Law F_s vs dx plot below
        const gx = w * 0.14;
        const gy = h * 0.58;
        const gw = w * 0.72;
        const gh = h * 0.34;
        const cx = gx + gw / 2;
        const cy = gy + gh / 2;
        ctx.fillStyle = 'rgba(255,255,255,0.92)';
        ctx.strokeStyle = '#CBD5E1';
        ctx.beginPath();
        ctx.roundRect(gx, gy, gw, gh, 8);
        ctx.fill();
        ctx.stroke();

        ctx.strokeStyle = '#94A3B8';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(gx + 16, cy);
        ctx.lineTo(gx + gw - 16, cy);
        ctx.moveTo(cx, gy + 10);
        ctx.lineTo(cx, gy + gh - 10);
        ctx.stroke();

        const maxX = Math.max(0.45, props.springAmpM * 1.15);
        const maxF = props.springK * maxX;
        const dotX = cx + (dxM / maxX) * (gw / 2 - 24);
        const dotY = cy - (sp.restoringForce / Math.max(1, maxF)) * (gh / 2 - 14);

        // Shaded elastic energy triangle
        ctx.fillStyle = 'rgba(37, 99, 235, 0.14)';
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(dotX, cy);
        ctx.lineTo(dotX, dotY);
        ctx.closePath();
        ctx.fill();

        // Line F_s = -k x
        ctx.strokeStyle = '#2563EB';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(cx - (gw / 2 - 24), cy - (gh / 2 - 14));
        ctx.lineTo(cx + (gw / 2 - 24), cy + (gh / 2 - 14));
        ctx.stroke();

        ctx.fillStyle = '#DC2626';
        ctx.beginPath();
        ctx.arc(dotX, dotY, 5, 0, Math.PI * 2);
        ctx.fill();
        drawTag(ctx, `Uₛ = ${formatNum(sp.potentialEnergy, 2)} J`, gx + 88, gy + 24, '#1D4ED8');
        drawTag(ctx, 'Fₛ vs Δx (slope = −k)', gx + gw - 90, gy + 24, '#334155');
        return;
      }

      // Friction sub-mode (static, kinetic, rolling)
      const fRes = frictionForceAnalysis(
        props.fricMassKg,
        props.fricPullN,
        props.fricMuS,
        props.fricMuK,
        props.fricMuR,
        props.fricKind,
      );
      const floorY = h * 0.45;
      const dispM = Math.min(3.5, 0.5 * fRes.accel * props.tNow * props.tNow);
      const bodyX = w * 0.28 + dispM * 64;

      ctx.strokeStyle = '#475569';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(28, floorY);
      ctx.lineTo(w - 28, floorY);
      ctx.stroke();

      if (props.fricKind === 'rolling') {
        ctx.fillStyle = '#EFF6FF';
        ctx.strokeStyle = '#2563EB';
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.arc(bodyX, floorY - 30, 30, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        // Rolling spoke
        const rot = dispM / 0.35;
        ctx.beginPath();
        ctx.moveTo(bodyX, floorY - 30);
        ctx.lineTo(bodyX + 26 * Math.cos(rot), floorY - 30 + 26 * Math.sin(rot));
        ctx.stroke();
      } else {
        ctx.fillStyle = '#DBEAFE';
        ctx.strokeStyle = '#2563EB';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.roundRect(bodyX - 34, floorY - 50, 68, 50, 6);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#1E40AF';
        ctx.font = '700 12px "Plus Jakarta Sans", system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(`${formatNum(props.fricMassKg, 1)} kg`, bodyX, floorY - 21);
      }

      const fScale = 1.1;
      const pullLen = Math.min(140, props.fricPullN * fScale);
      const fricLen = Math.min(140, fRes.activeFrictionMag * fScale);
      drawArrow(ctx, bodyX + 34, floorY - 25, bodyX + 34 + pullLen, floorY - 25, '#2563EB', 3);
      drawArrow(ctx, bodyX - 34, floorY - 12, bodyX - 34 - fricLen, floorY - 12, '#DC2626', 3);
      drawArrow(ctx, bodyX, floorY - 50, bodyX, floorY - 102, '#059669', 2.4);

      if (props.showLabels) {
        drawTag(ctx, `Fapp = ${formatNum(props.fricPullN, 1)} N`, bodyX + 44 + pullLen * 0.5, floorY - 40, '#1D4ED8');
        drawTag(ctx, `f = ${formatNum(fRes.activeFrictionMag, 1)} N`, bodyX - 44 - fricLen * 0.5, floorY + 24, '#B91C1C');
        drawTag(ctx, `N = ${formatNum(fRes.normalMag, 1)} N`, bodyX, floorY - 110, '#047857');
      }

      // Live friction vs applied pull chart
      const gx = w * 0.12;
      const gy = h * 0.58;
      const gw = w * 0.76;
      const gh = h * 0.34;
      ctx.fillStyle = 'rgba(255,255,255,0.92)';
      ctx.strokeStyle = '#CBD5E1';
      ctx.beginPath();
      ctx.roundRect(gx, gy, gw, gh, 8);
      ctx.fill();
      ctx.stroke();

      const axX = gx + 42;
      const axY = gy + gh - 22;
      const plotW = gw - 64;
      const plotH = gh - 42;
      ctx.strokeStyle = '#64748B';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(axX, gy + 14);
      ctx.lineTo(axX, axY);
      ctx.lineTo(axX + plotW, axY);
      ctx.stroke();

      const maxApp = Math.max(120, fRes.maxStaticFriction * 1.6);
      const maxFricY = Math.max(80, fRes.maxStaticFriction * 1.25);
      const toPlot = (fApp: number, fVal: number) => ({
        x: axX + Math.min(1, fApp / maxApp) * plotW,
        y: axY - Math.min(1, fVal / maxFricY) * plotH,
      });

      if (props.fricKind === 'rolling') {
        const pRoll = toPlot(fRes.rollingFriction, fRes.rollingFriction);
        const pEnd = toPlot(maxApp, fRes.rollingFriction);
        ctx.strokeStyle = '#059669';
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.moveTo(axX, axY);
        ctx.lineTo(pRoll.x, pRoll.y);
        ctx.lineTo(pEnd.x, pEnd.y);
        ctx.stroke();
      } else {
        const pPeak = toPlot(fRes.maxStaticFriction, fRes.maxStaticFriction);
        const pKinStart = toPlot(fRes.maxStaticFriction, fRes.kineticFriction);
        const pKinEnd = toPlot(maxApp, fRes.kineticFriction);
        ctx.strokeStyle = '#2563EB';
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.moveTo(axX, axY);
        ctx.lineTo(pPeak.x, pPeak.y);
        ctx.stroke();
        ctx.strokeStyle = '#059669';
        ctx.beginPath();
        ctx.moveTo(pKinStart.x, pKinStart.y);
        ctx.lineTo(pKinEnd.x, pKinEnd.y);
        ctx.stroke();
      }

      const op = toPlot(props.fricPullN, fRes.activeFrictionMag);
      ctx.fillStyle = '#DC2626';
      ctx.beginPath();
      ctx.arc(op.x, op.y, 5, 0, Math.PI * 2);
      ctx.fill();

      const stateLabel =
        fRes.regime === 'static-hold'
          ? 'STATIC HOLD (a = 0)'
          : fRes.regime === 'impending-slip'
            ? 'IMPENDING SLIP'
            : fRes.regime === 'rolling'
              ? 'ROLLING RESISTANCE'
              : 'KINETIC SLIDING';
      drawTag(ctx, stateLabel, gx + gw - 96, gy + 24, '#0F172A');
      return;
    }

    // 3. FLUID DRAG & TERMINAL VELOCITY
    if (props.mode === 'forces-drag-terminal') {
      const lin = linearDragStep(props.dragMassKg, props.dragLinearB, props.tNow);
      const quad = quadraticDragStep(props.dragMassKg, props.dragQuadC, props.tNow);

      // Left column: falling spheres drop chamber
      const dropX = 28;
      const dropY = 24;
      const dropW = Math.min(230, w * 0.31);
      const dropH = h - 48;
      ctx.fillStyle = 'rgba(239, 246, 255, 0.72)';
      ctx.strokeStyle = '#93C5FD';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.roundRect(dropX, dropY, dropW, dropH, 10);
      ctx.fill();
      ctx.stroke();

      const maxFallM = Math.max(18, lin.terminalVelocity * 2.5, quad.terminalVelocity * 2.5);
      const weight = props.dragMassKg * 9.8;

      if (props.dragLawMode === 'both' || props.dragLawMode === 'linear') {
        const sx = props.dragLawMode === 'both' ? dropX + dropW * 0.34 : dropX + dropW * 0.5;
        const sy = dropY + 38 + Math.min(dropH - 76, (lin.distance / maxFallM) * (dropH - 76));
        ctx.fillStyle = '#DBEAFE';
        ctx.strokeStyle = '#2563EB';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.arc(sx, sy, 14, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        const fdLen = Math.min(48, (lin.dragForce / Math.max(1, weight)) * 42);
        drawArrow(ctx, sx, sy + 14, sx, sy + 56, '#DC2626', 2.4);
        drawArrow(ctx, sx, sy - 14, sx, sy - 14 - fdLen, '#059669', 2.4);
        if (props.showLabels) drawTag(ctx, 'Linear', sx, dropY + 20, '#1D4ED8');
      }

      if (props.dragLawMode === 'both' || props.dragLawMode === 'quadratic') {
        const sx = props.dragLawMode === 'both' ? dropX + dropW * 0.68 : dropX + dropW * 0.5;
        const sy = dropY + 38 + Math.min(dropH - 76, (quad.distance / maxFallM) * (dropH - 76));
        ctx.fillStyle = '#D1FAE5';
        ctx.strokeStyle = '#059669';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.arc(sx, sy, 14, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        const fdLen = Math.min(48, (quad.dragForce / Math.max(1, weight)) * 42);
        drawArrow(ctx, sx, sy + 14, sx, sy + 56, '#DC2626', 2.4);
        drawArrow(ctx, sx, sy - 14, sx, sy - 14 - fdLen, '#059669', 2.4);
        if (props.showLabels) drawTag(ctx, 'Quadratic', sx, dropY + 20, '#047857');
      }

      // Right chart: v(t) vs t
      const gx = dropX + dropW + 24;
      const gy = 24;
      const gw = w - gx - 24;
      const gh = h - 48;
      ctx.fillStyle = 'rgba(255,255,255,0.94)';
      ctx.strokeStyle = '#CBD5E1';
      ctx.beginPath();
      ctx.roundRect(gx, gy, gw, gh, 10);
      ctx.fill();
      ctx.stroke();

      const ox = gx + 48;
      const oy = gy + gh - 34;
      const pw = gw - 74;
      const ph = gh - 64;
      ctx.strokeStyle = '#64748B';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(ox, gy + 24);
      ctx.lineTo(ox, oy);
      ctx.lineTo(ox + pw, oy);
      ctx.stroke();

      const tMax = 10;
      const vMax = Math.max(
        5,
        (props.dragLawMode !== 'quadratic' ? lin.terminalVelocity : 0) * 1.12,
        (props.dragLawMode !== 'linear' ? quad.terminalVelocity : 0) * 1.12,
      );

      if (props.dragLawMode !== 'quadratic') {
        const yVt = oy - (lin.terminalVelocity / vMax) * ph;
        ctx.save();
        ctx.strokeStyle = '#93C5FD';
        ctx.setLineDash([5, 4]);
        ctx.beginPath();
        ctx.moveTo(ox, yVt);
        ctx.lineTo(ox + pw, yVt);
        ctx.stroke();
        ctx.restore();

        ctx.strokeStyle = '#2563EB';
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        for (let i = 0; i <= 100; i += 1) {
          const ti = (i / 100) * tMax;
          const vi = linearDragStep(props.dragMassKg, props.dragLinearB, ti).velocity;
          const px = ox + (ti / tMax) * pw;
          const py = oy - (vi / vMax) * ph;
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.stroke();

        const dotX = ox + (Math.min(tMax, props.tNow) / tMax) * pw;
        const dotY = oy - (lin.velocity / vMax) * ph;
        ctx.fillStyle = '#2563EB';
        ctx.beginPath();
        ctx.arc(dotX, dotY, 5, 0, Math.PI * 2);
        ctx.fill();
      }

      if (props.dragLawMode !== 'linear') {
        const yVt = oy - (quad.terminalVelocity / vMax) * ph;
        ctx.save();
        ctx.strokeStyle = '#6EE7B7';
        ctx.setLineDash([5, 4]);
        ctx.beginPath();
        ctx.moveTo(ox, yVt);
        ctx.lineTo(ox + pw, yVt);
        ctx.stroke();
        ctx.restore();

        ctx.strokeStyle = '#059669';
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        for (let i = 0; i <= 100; i += 1) {
          const ti = (i / 100) * tMax;
          const vi = quadraticDragStep(props.dragMassKg, props.dragQuadC, ti).velocity;
          const px = ox + (ti / tMax) * pw;
          const py = oy - (vi / vMax) * ph;
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.stroke();

        const dotX = ox + (Math.min(tMax, props.tNow) / tMax) * pw;
        const dotY = oy - (quad.velocity / vMax) * ph;
        ctx.fillStyle = '#059669';
        ctx.beginPath();
        ctx.arc(dotX, dotY, 5, 0, Math.PI * 2);
        ctx.fill();
      }

      if (props.showAxisLabels) {
        drawTag(ctx, 'v (m/s)', ox - 6, gy + 22, '#334155');
        drawTag(ctx, 'Time t (s)', ox + pw - 30, oy + 22, '#334155');
      }
      return;
    }

    // 4. PULLEYS, ATWOOD, CONNECTED INCLINE, AND CURVED SURFACES
    if (props.mechSubMode === 'atwood') {
      const res = atwoodMachine(props.atwoodM1Kg, props.atwoodM2Kg);
      const px = w / 2;
      const py = 74;
      const pr = 30;
      const travel = Math.max(-52, Math.min(52, 0.5 * res.accel * props.tNow * props.tNow * 24));
      const y1 = 210 - travel;
      const y2 = 210 + travel;

      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(px - 90, 26);
      ctx.lineTo(px + 90, 26);
      ctx.moveTo(px, 26);
      ctx.lineTo(px, py);
      ctx.stroke();

      ctx.fillStyle = '#E2E8F0';
      ctx.strokeStyle = '#475569';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.arc(px, py, pr, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Pulley spokes rotating
      const rot = travel / pr;
      ctx.beginPath();
      ctx.moveTo(px - pr * Math.cos(rot), py - pr * Math.sin(rot));
      ctx.lineTo(px + pr * Math.cos(rot), py + pr * Math.sin(rot));
      ctx.stroke();

      // Ropes & Blocks
      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(px - pr, py);
      ctx.lineTo(px - pr, y1);
      ctx.moveTo(px + pr, py);
      ctx.lineTo(px + pr, y2);
      ctx.stroke();

      ctx.fillStyle = '#DBEAFE';
      ctx.strokeStyle = '#2563EB';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(px - pr - 24, y1, 48, 42, 6);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#FEE2E2';
      ctx.strokeStyle = '#DC2626';
      ctx.beginPath();
      ctx.roundRect(px + pr - 24, y2, 48, 42, 6);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#0F172A';
      ctx.font = '700 12px "Plus Jakarta Sans", system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(`m₁=${formatNum(props.atwoodM1Kg, 1)}`, px - pr, y1 + 25);
      ctx.fillText(`m₂=${formatNum(props.atwoodM2Kg, 1)}`, px + pr, y2 + 25);

      drawArrow(ctx, px - pr, y1, px - pr, y1 - 46, '#059669', 2.6);
      drawArrow(ctx, px + pr, y2, px + pr, y2 - 46, '#059669', 2.6);
      drawArrow(ctx, px - pr, y1 + 42, px - pr, y1 + 42 + props.atwoodM1Kg * 4.5, '#2563EB', 2.6);
      drawArrow(ctx, px + pr, y2 + 42, px + pr, y2 + 42 + props.atwoodM2Kg * 4.5, '#DC2626', 2.6);

      if (props.showLabels) {
        drawTag(ctx, `T = ${formatNum(res.tension, 1)} N`, px - pr - 54, y1 - 24, '#047857');
        drawTag(ctx, `T = ${formatNum(res.tension, 1)} N`, px + pr + 54, y2 - 24, '#047857');
        drawTag(ctx, `a = ${formatNum(res.accel, 2)} m/s²`, px, h - 26, '#0F172A');
      }
      return;
    }

    if (props.mechSubMode === 'connected') {
      const res = halfAtwoodConnectedBodies(
        props.atwoodM1Kg,
        props.atwoodM2Kg,
        props.inclineDeg,
        props.inclineMuK * 1.25,
        props.inclineMuK,
      );
      const rad = (props.inclineDeg * Math.PI) / 180;
      const baseRightX = w * 0.68;
      const baseY = h * 0.78;
      const rampLen = Math.min(w * 0.52, 340);
      const topX = baseRightX;
      const topY = baseY - rampLen * Math.sin(rad);
      const leftX = baseRightX - rampLen * Math.cos(rad);

      ctx.fillStyle = '#F1F5F9';
      ctx.strokeStyle = '#64748B';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(leftX, baseY);
      ctx.lineTo(baseRightX, baseY);
      ctx.lineTo(topX, topY);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Pulley at apex
      const pulleyX = topX + 12;
      const pulleyY = topY - 12;
      ctx.fillStyle = '#E2E8F0';
      ctx.strokeStyle = '#475569';
      ctx.beginPath();
      ctx.arc(pulleyX, pulleyY, 13, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      const shift = res.isMoving
        ? (res.direction === 'm2-down' ? 1 : -1) * Math.min(46, 0.5 * res.accelMag * props.tNow * props.tNow * 18)
        : 0;
      const sAlong = rampLen * 0.52 + shift;
      const bx = leftX + sAlong * Math.cos(rad);
      const by = baseY - sAlong * Math.sin(rad);

      // Rope along ramp + vertical drop
      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(bx, by - 16);
      ctx.lineTo(pulleyX - 8, pulleyY - 8);
      ctx.stroke();

      const hangY = pulleyY + 86 + shift;
      ctx.beginPath();
      ctx.moveTo(pulleyX + 13, pulleyY);
      ctx.lineTo(pulleyX + 13, hangY);
      ctx.stroke();

      ctx.save();
      ctx.translate(bx, by);
      ctx.rotate(-rad);
      ctx.fillStyle = '#DBEAFE';
      ctx.strokeStyle = '#2563EB';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(-24, -34, 48, 34, 5);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#1E40AF';
      ctx.font = '700 11px "Plus Jakarta Sans", system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(`m₁=${formatNum(props.atwoodM1Kg, 1)}`, 0, -13);
      ctx.restore();

      ctx.fillStyle = '#FEE2E2';
      ctx.strokeStyle = '#DC2626';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(pulleyX - 9, hangY, 44, 38, 5);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#991B1B';
      ctx.font = '700 11px "Plus Jakarta Sans", system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(`m₂=${formatNum(props.atwoodM2Kg, 1)}`, pulleyX + 13, hangY + 23);

      drawTag(
        ctx,
        res.isMoving ? `${res.direction === 'm2-down' ? 'm₂ descending' : 'm₁ sliding down'} · a = ${formatNum(res.accelMag, 2)} m/s²` : 'Static Equilibrium (a = 0)',
        w * 0.44,
        36,
        '#0F172A',
      );
      return;
    }

    if (props.mechSubMode === 'pulley') {
      const res = pulleyMechanicalAdvantage(props.pulleyLoadKg, props.pulleyStrands, props.pulleyEff);
      const cx = w * 0.48;
      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(cx - 120, 32);
      ctx.lineTo(cx + 120, 32);
      ctx.stroke();

      const liftPx = Math.min(48, props.tNow * 14);
      const topY = 74;
      const botY = 230 - liftPx;

      // Top & bottom pulley blocks
      ctx.fillStyle = '#E2E8F0';
      ctx.strokeStyle = '#475569';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(cx, topY, 26, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(cx, botY, 26, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Draw supporting strands cleanly spaced
      const n = props.pulleyStrands;
      ctx.strokeStyle = '#059669';
      ctx.lineWidth = 2.2;
      for (let i = 0; i < n; i += 1) {
        const sx = cx - 18 + (i / Math.max(1, n - 1)) * 36;
        ctx.beginPath();
        ctx.moveTo(sx, i % 2 === 0 ? topY : 32);
        ctx.lineTo(sx, botY);
        ctx.stroke();
      }

      // Effort pull strand
      ctx.strokeStyle = '#2563EB';
      ctx.beginPath();
      ctx.moveTo(cx - 26, topY);
      ctx.lineTo(cx - 76, topY + 110);
      ctx.stroke();
      drawArrow(ctx, cx - 64, topY + 84, cx - 84, topY + 132, '#2563EB', 3);

      // Load block
      ctx.fillStyle = '#DBEAFE';
      ctx.strokeStyle = '#2563EB';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.roundRect(cx - 42, botY + 34, 84, 52, 6);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#1E40AF';
      ctx.font = '700 12px "Plus Jakarta Sans", system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(`Load ${formatNum(res.loadWeight, 0)} N`, cx, botY + 64);

      if (props.showLabels) {
        drawTag(ctx, `Effort F = ${formatNum(res.actualEffort, 1)} N`, cx - 108, topY + 150, '#1D4ED8');
        drawTag(ctx, `${n} supporting strands · IMA = ${n}`, cx + 115, (topY + botY) / 2, '#047857');
      }
      return;
    }

    // Curved track mode (Hill crest, valley dip, banked curve)
    const cRes = curvedSurfaceDynamics(
      props.curvedMassKg,
      props.curvedSpeedMs,
      props.curvedRadiusM,
      props.curvedGeom,
      props.curvedBankDeg,
    );

    if (props.curvedGeom === 'banked-curve') {
      const rad = (props.curvedBankDeg * Math.PI) / 180;
      const cx = w * 0.5;
      const cy = h * 0.62;
      const halfSpan = 150;
      ctx.fillStyle = '#E2E8F0';
      ctx.strokeStyle = '#475569';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(cx - halfSpan, cy + halfSpan * Math.tan(rad) * 0.5);
      ctx.lineTo(cx + halfSpan, cy - halfSpan * Math.tan(rad) * 0.5);
      ctx.lineTo(cx + halfSpan, cy + halfSpan * Math.tan(rad) * 0.5);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(-rad);
      ctx.fillStyle = '#DBEAFE';
      ctx.strokeStyle = '#2563EB';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.roundRect(-28, -32, 56, 32, 6);
      ctx.fill();
      ctx.stroke();
      ctx.restore();

      const vecScale = 95 / Math.max(cRes.normalMag, cRes.weight);
      const nx = -Math.sin(rad) * cRes.normalMag * vecScale;
      const ny = -Math.cos(rad) * cRes.normalMag * vecScale;
      drawArrow(ctx, cx, cy - 12, cx + nx, cy - 12 + ny, '#059669', 3);
      drawArrow(ctx, cx, cy - 12, cx, cy - 12 + cRes.weight * vecScale, '#DC2626', 3);
      if (props.showComponents) {
        drawArrow(ctx, cx, cy - 12, cx + nx, cy - 12, '#2563EB', 2.4, true);
      }
      if (props.showLabels) {
        drawTag(ctx, `N = ${formatNum(cRes.normalMag, 0)} N`, cx + nx - 12, cy - 26 + ny, '#047857');
        drawTag(ctx, `mg = ${formatNum(cRes.weight, 0)} N`, cx + 52, cy + cRes.weight * vecScale - 10, '#B91C1C');
        drawTag(ctx, `Ideal Speed: ${formatNum(cRes.criticalSpeed, 1)} m/s`, w / 2, 34, '#0F172A');
      }
      return;
    }

    // Hill crest or Valley dip
    const isCrest = props.curvedGeom === 'hill-crest';
    const arcCenterY = isCrest ? h * 0.92 : h * 0.14;
    const arcR = 230;
    ctx.strokeStyle = '#475569';
    ctx.lineWidth = 4;
    ctx.beginPath();
    if (isCrest) {
      ctx.arc(w / 2, arcCenterY, arcR, Math.PI * 1.18, Math.PI * 1.82);
    } else {
      ctx.arc(w / 2, arcCenterY, arcR, Math.PI * 0.18, Math.PI * 0.82);
    }
    ctx.stroke();

    const sweep = Math.sin(props.tNow * 1.1) * 0.24;
    const theta = isCrest ? Math.PI * 1.5 + sweep : Math.PI * 0.5 - sweep;
    const carX = w / 2 + arcR * Math.cos(theta);
    const carY = arcCenterY + arcR * Math.sin(theta) - (isCrest ? 14 : -14);

    ctx.fillStyle = cRes.isContactLost ? '#FEE2E2' : '#DBEAFE';
    ctx.strokeStyle = cRes.isContactLost ? '#DC2626' : '#2563EB';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.arc(carX, carY, 14, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    const maxF = Math.max(cRes.weight, cRes.normalMag, 1);
    const scale = 88 / maxF;
    drawArrow(ctx, carX, carY, carX, carY + cRes.weight * scale, '#DC2626', 3);
    if (!cRes.isContactLost) {
      drawArrow(ctx, carX, carY, carX, carY - cRes.normalMag * scale, '#059669', 3);
    }

    if (props.showLabels) {
      drawTag(
        ctx,
        cRes.isContactLost ? 'CONTACT LOST (N = 0)' : `N = ${formatNum(cRes.normalMag, 0)} N`,
        carX,
        carY - (cRes.isContactLost ? 28 : cRes.normalMag * scale + 18),
        cRes.isContactLost ? '#B91C1C' : '#047857',
      );
      drawTag(ctx, `mg = ${formatNum(cRes.weight, 0)} N`, carX + 54, carY + cRes.weight * scale, '#B91C1C');
    }
  }, [props, size]);

  return (
    <div ref={containerRef} className="w-full">
      <canvas
        ref={canvasRef}
        data-testid={`canvas-${props.mode}`}
        role="img"
        aria-label={props.ariaLabel}
        style={{ width: size.width, height: size.height }}
        className="block rounded-xl border border-slate-200 bg-slate-50"
      />
    </div>
  );
}
