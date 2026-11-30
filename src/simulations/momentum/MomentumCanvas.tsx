import { useEffect, useRef, useState } from 'react';
import {
  ballisticPendulumAnalysis,
  centerOfMassTwoBody,
  collision1DWithRestitution,
  impulseForceAtTime,
  impulseMomentumTheorem,
  obliqueCollision2DTargetAtRest,
  solveMomentumConservation1D,
  tsiolkovskyRocketState,
  type ImpulsePulseShape,
} from '../../services/physics/momentumMath';
import { formatNum } from '../../services/physics/vectorMath';

export type MomentumCanvasMode =
  | 'momentum-impulse-conservation'
  | 'momentum-center-of-mass'
  | 'momentum-collisions-1d2d'
  | 'momentum-ballistic-rocket';

interface MomentumCanvasProps {
  mode: MomentumCanvasMode;
  tNow: number;
  // Mode 1: Impulse & Conservation
  impulseSubMode: 'impulse' | 'conservation';
  impMassKg: number;
  impVInitMs: number;
  impPeakForceN: number;
  impDurationS: number;
  impShape: ImpulsePulseShape;
  consM1Kg: number;
  consV1InitMs: number;
  consM2Kg: number;
  consV2InitMs: number;
  consV1FinalMs: number;
  // Mode 2: Center of Mass & CM Frame
  cmFrameMode: 'lab' | 'cm';
  cmM1Kg: number;
  cmV1Ms: number;
  cmM2Kg: number;
  cmV2Ms: number;
  // Mode 3: 1D & 2D Collisions
  collisionSubMode: '1d' | '2d';
  colM1Kg: number;
  colV1Ms: number;
  colM2Kg: number;
  colV2Ms: number;
  colRestitutionE: number;
  col2DTheta1Deg: number;
  // Mode 4: Ballistic Pendulum & Rocket Equation
  rocketSubMode: 'ballistic' | 'rocket';
  bpBulletMassG: number;
  bpBulletSpeedMs: number;
  bpBlockMassKg: number;
  bpLengthM: number;
  rktM0Kg: number;
  rktDryMassKg: number;
  rktVexMs: number;
  rktBurnRateKgS: number;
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
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  const w = ctx.measureText(text).width + 10;
  const bx = align === 'center' ? x - w / 2 : align === 'left' ? x - 4 : x - w + 4;
  ctx.fillStyle = 'rgba(255,255,255,0.92)';
  ctx.fillRect(bx, y - 9, w, 18);
  ctx.fillStyle = color;
  ctx.fillText(text, x, y);
  ctx.restore();
}

function drawGrid(ctx: CanvasRenderingContext2D, w: number, h: number, zoom: number) {
  const step = 36 * Math.max(0.75, Math.min(1.4, zoom));
  ctx.save();
  ctx.strokeStyle = '#F1F5F9';
  ctx.lineWidth = 1;
  for (let x = (w / 2) % step; x < w; x += step) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
    ctx.stroke();
  }
  for (let y = (h / 2) % step; y < h; y += step) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }
  ctx.restore();
}

function drawBar(
  ctx: CanvasRenderingContext2D,
  x: number,
  baseY: number,
  barW: number,
  maxH: number,
  val: number,
  maxVal: number,
  color: string,
  label: string,
  valText: string,
) {
  const frac = maxVal > 0 ? Math.min(1, Math.max(0, Math.abs(val) / maxVal)) : 0;
  const barH = Math.max(2, frac * maxH);
  ctx.save();
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.roundRect(x, baseY - barH, barW, barH, [4, 4, 0, 0]);
  ctx.fill();
  ctx.fillStyle = '#334155';
  ctx.font = '600 10px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(label, x + barW / 2, baseY + 14);
  ctx.fillStyle = color;
  ctx.font = '700 10px "JetBrains Mono", monospace';
  ctx.fillText(valText, x + barW / 2, baseY - barH - 7);
  ctx.restore();
}

export function MomentumCanvas(props: MomentumCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [size, setSize] = useState({ width: 680, height: 420 });

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = Math.max(320, Math.floor(entry.contentRect.width));
        const h = Math.max(360, Math.min(470, Math.floor(w * 0.64)));
        setSize({ width: w, height: h });
      }
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = window.devicePixelRatio || 1;
    canvas.width = size.width * dpr;
    canvas.height = size.height * dpr;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const w = size.width;
    const h = size.height;
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, w, h);

    if (props.showGrid) {
      drawGrid(ctx, w, h, props.zoom);
    }

    if (props.mode === 'momentum-impulse-conservation') {
      if (props.impulseSubMode === 'impulse') {
        const res = impulseMomentumTheorem(
          props.impMassKg,
          props.impVInitMs,
          props.impPeakForceN,
          props.impDurationS,
          props.impShape,
        );
        const animFrac = Math.min(1, Math.max(0, props.tNow / 2.6));
        const tPulseCur = props.impDurationS * animFrac;

        // Top-left: Force pulse F(t) graph
        const leftW = w - 205;
        const gx0 = 56;
        const gx1 = leftW - 20;
        const gyBase = h * 0.48;
        const gyTop = 52;
        const maxF = Math.max(40, props.impPeakForceN * 1.15);

        ctx.save();
        ctx.strokeStyle = '#64748B';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(gx0, gyBase);
        ctx.lineTo(gx1, gyBase);
        ctx.moveTo(gx0, gyTop);
        ctx.lineTo(gx0, gyBase);
        ctx.stroke();

        // Shaded impulse region up to animFrac
        const steps = 64;
        ctx.fillStyle = 'rgba(37, 99, 235, 0.22)';
        ctx.beginPath();
        ctx.moveTo(gx0, gyBase);
        for (let i = 0; i <= steps; i++) {
          const u = (i / steps) * animFrac;
          const fVal = impulseForceAtTime(props.impShape, props.impPeakForceN, props.impDurationS, u * props.impDurationS);
          const px = gx0 + (gx1 - gx0 - 14) * u;
          const py = gyBase - (fVal / maxF) * (gyBase - gyTop - 10);
          ctx.lineTo(px, py);
        }
        ctx.lineTo(gx0 + (gx1 - gx0 - 14) * animFrac, gyBase);
        ctx.closePath();
        ctx.fill();

        // Full F(t) curve
        ctx.strokeStyle = '#2563EB';
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        for (let i = 0; i <= steps; i++) {
          const u = i / steps;
          const fVal = impulseForceAtTime(props.impShape, props.impPeakForceN, props.impDurationS, u * props.impDurationS);
          const px = gx0 + (gx1 - gx0 - 14) * u;
          const py = gyBase - (fVal / maxF) * (gyBase - gyTop - 10);
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.stroke();

        // Favg dashed line
        const fAvgPy = gyBase - (res.fAvgN / maxF) * (gyBase - gyTop - 10);
        ctx.strokeStyle = '#DC2626';
        ctx.lineWidth = 1.8;
        ctx.setLineDash([5, 4]);
        ctx.beginPath();
        ctx.moveTo(gx0, fAvgPy);
        ctx.lineTo(gx1 - 14, fAvgPy);
        ctx.stroke();
        ctx.setLineDash([]);

        if (props.showLabels) {
          drawTag(ctx, `Favg = ${formatNum(res.fAvgN, 1)} N`, gx1 - 14, fAvgPy - 12, '#DC2626', 'right');
          drawTag(ctx, `J = ${formatNum(res.impulseNs, 1)} N·s`, (gx0 + gx1) * 0.5, gyBase - 24, '#1E40AF');
          drawTag(ctx, `Δt = ${formatNum(props.impDurationS, 2)} s`, gx1 - 18, gyBase + 16, '#475569', 'right');
        }
        if (props.showAxisLabels) {
          drawTag(ctx, 'Impulse J = ∫ F(t) dt & Momentum Change Δp (8.1–8.3)', leftW * 0.54, 24, '#0F172A');
          drawTag(ctx, 'F(t)', gx0 - 18, gyTop + 10, '#334155');
        }

        // Bottom-left: Moving puck on track
        const trackY = h - 62;
        ctx.strokeStyle = '#64748B';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(36, trackY);
        ctx.lineTo(leftW - 14, trackY);
        ctx.stroke();

        const puckX = 76 + (leftW - 165) * animFrac;
        ctx.fillStyle = '#DBEAFE';
        ctx.strokeStyle = '#2563EB';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(puckX - 22, trackY - 30, 44, 30, 5);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#1E40AF';
        ctx.font = '700 10px "Plus Jakarta Sans", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(`${formatNum(props.impMassKg, 1)} kg`, puckX, trackY - 12);

        const vCur = props.impVInitMs + ((res.vFinalMs - props.impVInitMs) * animFrac);
        drawArrow(ctx, puckX + 24, trackY - 16, puckX + 24 + Math.min(72, Math.max(20, Math.abs(vCur) * 4.5)), trackY - 16, '#059669', 2.6);
        if (props.showLabels) {
          drawTag(ctx, `v = ${formatNum(vCur, 2)} m/s`, puckX, trackY - 46, '#059669');
          drawTag(ctx, `t = ${formatNum(tPulseCur, 2)} s`, 76, trackY + 18, '#475569', 'left');
        }

        // Right panel: Momentum Bars
        const panelX = w - 182;
        ctx.fillStyle = '#F8FAFC';
        ctx.strokeStyle = '#E2E8F0';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.roundRect(panelX, 42, 164, h - 68, 10);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#0F172A';
        ctx.font = '700 11px "Plus Jakarta Sans", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('Momentum Budget', panelX + 82, 62);

        const maxP = Math.max(15, Math.abs(res.pInitialKgMs), Math.abs(res.pFinalKgMs), Math.abs(res.impulseNs)) * 1.2;
        const baseBarY = h - 50;
        const maxBarH = h - 144;
        drawBar(ctx, panelX + 18, baseBarY, 32, maxBarH, res.pInitialKgMs, maxP, '#2563EB', 'pᵢ', `${formatNum(res.pInitialKgMs, 1)}`);
        drawBar(ctx, panelX + 66, baseBarY, 32, maxBarH, res.impulseNs, maxP, '#D97706', '+J', `${formatNum(res.impulseNs, 1)}`);
        drawBar(ctx, panelX + 114, baseBarY, 32, maxBarH, res.pFinalKgMs, maxP, '#059669', 'pf', `${formatNum(res.pFinalKgMs, 1)}`);
        ctx.restore();
      } else {
        // Two-body conservation track
        const res = solveMomentumConservation1D(
          props.consM1Kg,
          props.consV1InitMs,
          props.consM2Kg,
          props.consV2InitMs,
          props.consV1FinalMs,
        );
        const leftW = w - 196;
        const trackY = h * 0.55;
        const afterImpact = props.tNow >= 1.3;
        const dtPhase = afterImpact ? props.tNow - 1.3 : props.tNow;

        ctx.save();
        ctx.strokeStyle = '#64748B';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(32, trackY);
        ctx.lineTo(leftW - 14, trackY);
        ctx.stroke();

        const cxMid = leftW * 0.5;
        const x1 = afterImpact
          ? cxMid - 32 + props.consV1FinalMs * 24 * dtPhase
          : cxMid - 32 - 60 * (1 - props.tNow / 1.3);
        const x2 = afterImpact
          ? cxMid + 32 + res.v2Final * 24 * dtPhase
          : cxMid + 32 + 60 * (1 - props.tNow / 1.3) * (props.consV2InitMs === 0 ? 0 : 1);

        const c1x = Math.max(54, Math.min(leftW - 56, x1));
        const c2x = Math.max(54, Math.min(leftW - 56, x2));

        // Cart 1
        ctx.fillStyle = '#DBEAFE';
        ctx.strokeStyle = '#2563EB';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(c1x - 22, trackY - 36, 44, 34, 5);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#1E40AF';
        ctx.font = '700 10px "Plus Jakarta Sans", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(`m₁=${formatNum(props.consM1Kg, 0)}kg`, c1x, trackY - 16);

        // Cart 2
        ctx.fillStyle = '#FEE2E2';
        ctx.strokeStyle = '#DC2626';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(c2x - 24, trackY - 40, 48, 38, 5);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#991B1B';
        ctx.fillText(`m₂=${formatNum(props.consM2Kg, 0)}kg`, c2x, trackY - 18);

        const v1Show = afterImpact ? props.consV1FinalMs : props.consV1InitMs;
        const v2Show = afterImpact ? res.v2Final : props.consV2InitMs;
        if (Math.abs(v1Show) > 0.05) {
          const dir = Math.sign(v1Show);
          drawArrow(ctx, c1x, trackY - 52, c1x + dir * Math.min(60, 18 + Math.abs(v1Show) * 5), trackY - 52, '#2563EB', 2.5);
        }
        if (Math.abs(v2Show) > 0.05) {
          const dir = Math.sign(v2Show);
          drawArrow(ctx, c2x, trackY - 58, c2x + dir * Math.min(60, 18 + Math.abs(v2Show) * 5), trackY - 58, '#DC2626', 2.5);
        }

        if (props.showLabels) {
          drawTag(ctx, `v₁ = ${formatNum(v1Show, 1)} m/s`, c1x, trackY - 72, '#2563EB');
          drawTag(ctx, `v₂ = ${formatNum(v2Show, 1)} m/s`, c2x, trackY + 22, '#DC2626');
          drawTag(ctx, afterImpact ? 'After Interaction (Fext = 0)' : 'Before Interaction', leftW * 0.5, 58, '#059669');
        }
        if (props.showAxisLabels) {
          drawTag(ctx, 'Isolated Momentum Conservation Ptot = p₁ + p₂ (8.4)', leftW * 0.5, 24, '#0F172A');
        }

        // Right Panel: p1, p2, Ptot bars
        const panelX = w - 182;
        ctx.fillStyle = '#F8FAFC';
        ctx.strokeStyle = '#E2E8F0';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.roundRect(panelX, 42, 164, h - 68, 10);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#0F172A';
        ctx.font = '700 11px "Plus Jakarta Sans", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('Total Momentum Check', panelX + 82, 62);

        const p1Now = afterImpact ? res.p1Final : res.p1Initial;
        const p2Now = afterImpact ? res.p2Final : res.p2Initial;
        const maxP = Math.max(15, Math.abs(res.p1Initial), Math.abs(res.p2Initial), Math.abs(res.p1Final), Math.abs(res.p2Final), Math.abs(res.pTotal)) * 1.2;
        const baseBarY = h - 50;
        const maxBarH = h - 144;
        drawBar(ctx, panelX + 18, baseBarY, 32, maxBarH, p1Now, maxP, '#2563EB', 'p₁', `${formatNum(p1Now, 1)}`);
        drawBar(ctx, panelX + 66, baseBarY, 32, maxBarH, p2Now, maxP, '#DC2626', 'p₂', `${formatNum(p2Now, 1)}`);
        drawBar(ctx, panelX + 114, baseBarY, 32, maxBarH, res.pTotal, maxP, '#059669', 'Ptot', `${formatNum(res.pTotal, 1)}`);
        ctx.restore();
      }
    } else if (props.mode === 'momentum-center-of-mass') {
      const tAnim = (props.tNow % 3.0) - 1.5; // -1.5..+1.5 s around crossing
      const x1Lab = 0 + props.cmV1Ms * tAnim;
      const x2Lab = 2.0 + props.cmV2Ms * tAnim;
      const cm = centerOfMassTwoBody(
        props.cmM1Kg,
        x1Lab,
        0,
        props.cmV1Ms,
        0,
        props.cmM2Kg,
        x2Lab,
        0,
        props.cmV2Ms,
        0,
      );
      const isCmFrame = props.cmFrameMode === 'cm';
      const xOriginShift = isCmFrame ? cm.xCmM : 0;
      const v1Disp = isCmFrame ? cm.v1RelXMs : props.cmV1Ms;
      const v2Disp = isCmFrame ? cm.v2RelXMs : props.cmV2Ms;

      const leftW = w - 196;
      const trackY = h * 0.56;
      const midX = leftW * 0.5;
      const pxPerM = 28;
      const toPx = (xm: number) => Math.max(46, Math.min(leftW - 28, midX + (xm - xOriginShift) * pxPerM));

      const px1 = toPx(x1Lab);
      const px2 = toPx(x2Lab);
      const pxCm = toPx(cm.xCmM);

      ctx.save();
      ctx.strokeStyle = '#64748B';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(32, trackY);
      ctx.lineTo(leftW - 14, trackY);
      ctx.stroke();

      // CM line & diamond
      ctx.strokeStyle = '#059669';
      ctx.lineWidth = 1.6;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(pxCm, 64);
      ctx.lineTo(pxCm, trackY + 34);
      ctx.stroke();
      ctx.setLineDash([]);

      // Mass 1 & Mass 2 circles
      const r1 = 12 + Math.min(14, props.cmM1Kg * 1.8);
      const r2 = 12 + Math.min(14, props.cmM2Kg * 1.8);
      ctx.fillStyle = '#DBEAFE';
      ctx.strokeStyle = '#2563EB';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(px1, trackY - r1, r1, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#FEE2E2';
      ctx.strokeStyle = '#DC2626';
      ctx.beginPath();
      ctx.arc(px2, trackY - r2, r2, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // CM Diamond
      ctx.fillStyle = '#059669';
      ctx.beginPath();
      ctx.moveTo(pxCm, trackY - 9);
      ctx.lineTo(pxCm + 9, trackY);
      ctx.lineTo(pxCm, trackY + 9);
      ctx.lineTo(pxCm - 9, trackY);
      ctx.closePath();
      ctx.fill();

      // Velocity arrows
      if (Math.abs(v1Disp) > 0.05) {
        drawArrow(ctx, px1, trackY - r1 * 2 - 14, px1 + Math.sign(v1Disp) * Math.min(64, 16 + Math.abs(v1Disp) * 6), trackY - r1 * 2 - 14, '#2563EB', 2.4);
      }
      if (Math.abs(v2Disp) > 0.05) {
        drawArrow(ctx, px2, trackY - r2 * 2 - 34, px2 + Math.sign(v2Disp) * Math.min(64, 16 + Math.abs(v2Disp) * 6), trackY - r2 * 2 - 34, '#DC2626', 2.4);
      }

      if (props.showLabels) {
        drawTag(ctx, `m₁ (${formatNum(v1Disp, 1)} m/s)`, px1, trackY - r1 * 2 - 28, '#2563EB');
        drawTag(ctx, `m₂ (${formatNum(v2Disp, 1)} m/s)`, px2, trackY - r2 * 2 - 50, '#DC2626');
        drawTag(ctx, isCmFrame ? 'CM Fixed (Vcm′ = 0)' : `CM (Vcm = ${formatNum(cm.vxCmMs, 2)} m/s)`, pxCm, trackY + 26, '#059669');
      }
      if (props.showAxisLabels) {
        drawTag(
          ctx,
          isCmFrame ? 'Center-of-Mass Frame: P′ = 0 (8.7)' : 'Lab Frame: Motion of CM (8.5–8.6)',
          leftW * 0.5,
          24,
          '#0F172A',
        );
      }

      // Right Panel: König Energy Split (Kcm + Krel = Ktot)
      const panelX = w - 182;
      ctx.fillStyle = '#F8FAFC';
      ctx.strokeStyle = '#E2E8F0';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.roundRect(panelX, 42, 164, h - 68, 10);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#0F172A';
      ctx.font = '700 11px "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('KE Decomposition', panelX + 82, 62);

      const maxK = Math.max(12, cm.kTotalJ) * 1.2;
      const baseBarY = h - 50;
      const maxBarH = h - 144;
      drawBar(ctx, panelX + 18, baseBarY, 32, maxBarH, cm.kCmJ, maxK, '#059669', 'Kcm', `${formatNum(cm.kCmJ, 0)}`);
      drawBar(ctx, panelX + 66, baseBarY, 32, maxBarH, cm.kInternalJ, maxK, '#D97706', 'Krel', `${formatNum(cm.kInternalJ, 0)}`);
      drawBar(ctx, panelX + 114, baseBarY, 32, maxBarH, cm.kTotalJ, maxK, '#2563EB', 'Ktot', `${formatNum(cm.kTotalJ, 0)}`);
      ctx.restore();
    } else if (props.mode === 'momentum-collisions-1d2d') {
      if (props.collisionSubMode === '1d') {
        const res = collision1DWithRestitution(
          props.colM1Kg,
          props.colV1Ms,
          props.colM2Kg,
          props.colV2Ms,
          props.colRestitutionE,
        );
        const leftW = w - 196;
        const trackY = h * 0.56;
        const impactX = leftW * 0.5;
        const tCol = 1.35;
        const post = props.tNow >= tCol;
        const dt = post ? props.tNow - tCol : props.tNow - tCol;

        const r1 = 15 + Math.min(12, props.colM1Kg * 1.4);
        const r2 = 15 + Math.min(12, props.colM2Kg * 1.4);
        const rawX1 = impactX - r1 - 2 + (post ? res.v1FinalMs : props.colV1Ms) * 20 * dt;
        const rawX2 = impactX + r2 + 2 + (post ? res.v2FinalMs : props.colV2Ms) * 20 * dt;
        const cx1 = Math.max(36 + r1, Math.min(leftW - 24 - r1, rawX1));
        const cx2 = Math.max(36 + r2, Math.min(leftW - 24 - r2, rawX2));

        ctx.save();
        ctx.strokeStyle = '#64748B';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(28, trackY);
        ctx.lineTo(leftW - 14, trackY);
        ctx.stroke();

        // Blocks
        ctx.fillStyle = '#DBEAFE';
        ctx.strokeStyle = '#2563EB';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(cx1 - r1, trackY - r1 * 2, r1 * 2, r1 * 2, 5);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#1E40AF';
        ctx.font = '700 10px "Plus Jakarta Sans", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(`${formatNum(props.colM1Kg, 0)} kg`, cx1, trackY - r1 + 3);

        ctx.fillStyle = '#FEE2E2';
        ctx.strokeStyle = '#DC2626';
        ctx.beginPath();
        ctx.roundRect(cx2 - r2, trackY - r2 * 2, r2 * 2, r2 * 2, 5);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#991B1B';
        ctx.fillText(`${formatNum(props.colM2Kg, 0)} kg`, cx2, trackY - r2 + 3);

        const v1Now = post ? res.v1FinalMs : props.colV1Ms;
        const v2Now = post ? res.v2FinalMs : props.colV2Ms;
        if (Math.abs(v1Now) > 0.05) {
          drawArrow(ctx, cx1, trackY - r1 * 2 - 14, cx1 + Math.sign(v1Now) * Math.min(58, 16 + Math.abs(v1Now) * 5), trackY - r1 * 2 - 14, '#2563EB', 2.4);
        }
        if (Math.abs(v2Now) > 0.05) {
          drawArrow(ctx, cx2, trackY - r2 * 2 - 14, cx2 + Math.sign(v2Now) * Math.min(58, 16 + Math.abs(v2Now) * 5), trackY - r2 * 2 - 14, '#DC2626', 2.4);
        }

        if (props.showLabels) {
          drawTag(ctx, `v₁ = ${formatNum(v1Now, 1)} m/s`, cx1, trackY - r1 * 2 - 32, '#2563EB');
          drawTag(ctx, `v₂ = ${formatNum(v2Now, 1)} m/s`, cx2, trackY + 22, '#DC2626');
          const regLabel =
            res.regime === 'elastic'
              ? 'Elastic (e = 1.00)'
              : res.regime === 'perfectly-inelastic'
                ? 'Perfectly Inelastic (e = 0.00)'
                : `Inelastic (e = ${formatNum(props.colRestitutionE, 2)})`;
          drawTag(ctx, post ? `After Impact · ${regLabel}` : `Approaching · ${regLabel}`, leftW * 0.5, 58, '#059669');
        }
        if (props.showAxisLabels) {
          drawTag(ctx, '1D Collisions & Restitution Spectrum (8.8–8.13)', leftW * 0.5, 24, '#0F172A');
        }

        // Right panel: KE Before vs After & Thermal Loss
        const panelX = w - 182;
        ctx.fillStyle = '#F8FAFC';
        ctx.strokeStyle = '#E2E8F0';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.roundRect(panelX, 42, 164, h - 68, 10);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#0F172A';
        ctx.font = '700 11px "Plus Jakarta Sans", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('Energy Audit', panelX + 82, 62);

        const maxK = Math.max(10, res.kInitialJ) * 1.2;
        const baseBarY = h - 50;
        const maxBarH = h - 144;
        drawBar(ctx, panelX + 18, baseBarY, 32, maxBarH, res.kInitialJ, maxK, '#2563EB', 'Kᵢ', `${formatNum(res.kInitialJ, 0)}`);
        drawBar(ctx, panelX + 66, baseBarY, 32, maxBarH, post ? res.kFinalJ : res.kInitialJ, maxK, '#059669', 'Kf', `${formatNum(post ? res.kFinalJ : res.kInitialJ, 0)}`);
        drawBar(ctx, panelX + 114, baseBarY, 32, maxBarH, post ? res.kLostJ : 0, maxK, '#DC2626', 'Eth', `${formatNum(post ? res.kLostJ : 0, 0)}`);
        ctx.restore();
      } else {
        // 2D Glancing Billiard Collision
        const res = obliqueCollision2DTargetAtRest(
          props.colM1Kg,
          props.colM2Kg,
          Math.max(2, props.colV1Ms),
          props.col2DTheta1Deg,
          props.colRestitutionE,
        );
        const leftW = w - 196;
        const cx = leftW * 0.44;
        const cy = h * 0.52;
        const tCol = 1.1;
        const post = props.tNow >= tCol;
        const dt = post ? props.tNow - tCol : props.tNow - tCol;

        ctx.save();
        // Horizontal reference axis
        ctx.strokeStyle = '#CBD5E1';
        ctx.lineWidth = 1.4;
        ctx.setLineDash([5, 4]);
        ctx.beginPath();
        ctx.moveTo(32, cy);
        ctx.lineTo(leftW - 18, cy);
        ctx.stroke();
        ctx.setLineDash([]);

        const th1 = (props.col2DTheta1Deg * Math.PI) / 180;
        const th2 = (res.theta2Deg * Math.PI) / 180;
        const p1Scale = 20;
        const p2Scale = 20;

        // Dashed path guides
        ctx.strokeStyle = '#A7F3D0';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + 140 * Math.cos(th1), cy - 140 * Math.sin(th1));
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + 140 * Math.cos(th2), cy + 140 * Math.sin(th2));
        ctx.stroke();

        const b1x = post ? cx + res.v1FinalMs * p1Scale * Math.cos(th1) * dt : cx - 18 + Math.max(2, props.colV1Ms) * 18 * dt;
        const b1y = post ? cy - res.v1FinalMs * p1Scale * Math.sin(th1) * dt : cy;
        const b2x = post ? cx + res.v2FinalMs * p2Scale * Math.cos(th2) * dt : cx + 16;
        const b2y = post ? cy + res.v2FinalMs * p2Scale * Math.sin(th2) * dt : cy;

        // Ball 1
        ctx.fillStyle = '#DBEAFE';
        ctx.strokeStyle = '#2563EB';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.arc(Math.max(40, Math.min(leftW - 24, b1x)), Math.max(44, Math.min(h - 32, b1y)), 12, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Ball 2
        ctx.fillStyle = '#FEE2E2';
        ctx.strokeStyle = '#DC2626';
        ctx.beginPath();
        ctx.arc(Math.max(40, Math.min(leftW - 24, b2x)), Math.max(44, Math.min(h - 32, b2y)), 13, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Momentum scatter vectors from impact point
        drawArrow(ctx, 42, cy, cx - 14, cy, '#2563EB', 2.4);
        drawArrow(ctx, cx, cy, cx + 88 * Math.cos(th1), cy - 88 * Math.sin(th1), '#059669', 2.6);
        drawArrow(ctx, cx, cy, cx + 88 * Math.cos(th2), cy + 88 * Math.sin(th2), '#DC2626', 2.6);

        if (props.showLabels) {
          drawTag(ctx, `p₁ᵢ`, 82, cy - 16, '#2563EB');
          drawTag(ctx, `θ₁ = ${formatNum(props.col2DTheta1Deg, 0)}°`, cx + 92 * Math.cos(th1), cy - 92 * Math.sin(th1) - 14, '#059669');
          drawTag(ctx, `θ₂ = ${formatNum(res.theta2Deg, 1)}°`, cx + 92 * Math.cos(th2), cy + 92 * Math.sin(th2) + 16, '#DC2626');
        }
        if (props.showAxisLabels) {
          drawTag(ctx, '2D Glancing Collision: Σpx = const, Σpy = 0 (8.14)', leftW * 0.5, 24, '#0F172A');
        }

        // Right panel: Vector Momentum Check (px vs py)
        const panelX = w - 182;
        ctx.fillStyle = '#F8FAFC';
        ctx.strokeStyle = '#E2E8F0';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.roundRect(panelX, 42, 164, h - 68, 10);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#0F172A';
        ctx.font = '700 11px "Plus Jakarta Sans", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('2D Momentum Balance', panelX + 82, 62);

        const maxP = Math.max(10, res.pInitialX) * 1.2;
        const baseBarY = h - 50;
        const maxBarH = h - 144;
        drawBar(ctx, panelX + 18, baseBarY, 32, maxBarH, res.pInitialX, maxP, '#2563EB', 'px,i', `${formatNum(res.pInitialX, 1)}`);
        drawBar(ctx, panelX + 66, baseBarY, 32, maxBarH, res.pFinalX, maxP, '#059669', 'px,f', `${formatNum(res.pFinalX, 1)}`);
        drawBar(ctx, panelX + 114, baseBarY, 32, maxBarH, Math.abs(res.pFinalY), maxP, '#7C3AED', 'py,f', `${formatNum(res.pFinalY, 1)}`);
        ctx.restore();
      }
    } else {
      // Mode 4: Ballistic Pendulum OR Rocket Equation
      if (props.rocketSubMode === 'ballistic') {
        const mBulletKg = props.bpBulletMassG / 1000;
        const res = ballisticPendulumAnalysis(
          mBulletKg,
          props.bpBulletSpeedMs,
          props.bpBlockMassKg,
          props.bpLengthM,
        );
        const leftW = w - 196;
        const pivotX = leftW * 0.52;
        const pivotY = 48;
        const cordPx = Math.min(h - 140, 140 + props.bpLengthM * 25);

        // Phase: 0..0.95 bullet approaches, 0.95..2.8 pendulum swings to thetaMax
        const tHit = 0.95;
        const hit = props.tNow >= tHit;
        const swingFrac = hit ? Math.sin(Math.min(1, (props.tNow - tHit) / 1.7) * Math.PI * 0.5) : 0;
        const curThetaRad = (res.maxAngleDeg * Math.PI * swingFrac) / 180;

        const bx = pivotX + cordPx * Math.sin(curThetaRad);
        const by = pivotY + cordPx * Math.cos(curThetaRad);

        ctx.save();
        // Ghost equilibrium line
        ctx.strokeStyle = '#CBD5E1';
        ctx.lineWidth = 1.4;
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.moveTo(pivotX, pivotY);
        ctx.lineTo(pivotX, pivotY + cordPx);
        ctx.stroke();
        ctx.setLineDash([]);

        // Height rise marker
        if (hit && swingFrac > 0.08) {
          ctx.strokeStyle = '#D97706';
          ctx.lineWidth = 1.8;
          ctx.beginPath();
          ctx.moveTo(pivotX + 34, pivotY + cordPx);
          ctx.lineTo(bx + 34, pivotY + cordPx);
          ctx.moveTo(bx + 34, pivotY + cordPx);
          ctx.lineTo(bx + 34, by);
          ctx.stroke();
          if (props.showLabels) {
            drawTag(ctx, `h = ${formatNum(res.maxHeightM * swingFrac, 2)} m`, bx + 42, (by + pivotY + cordPx) / 2, '#B45309', 'left');
          }
        }

        // Cord
        ctx.strokeStyle = '#475569';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(pivotX, pivotY);
        ctx.lineTo(bx, by);
        ctx.stroke();

        // Pivot pin
        ctx.fillStyle = '#0F172A';
        ctx.beginPath();
        ctx.arc(pivotX, pivotY, 4.5, 0, Math.PI * 2);
        ctx.fill();

        // Hanging wood block
        ctx.save();
        ctx.translate(bx, by);
        ctx.rotate(-curThetaRad);
        ctx.fillStyle = '#FEF3C7';
        ctx.strokeStyle = '#D97706';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.roundRect(-26, -18, 52, 36, 5);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#92400E';
        ctx.font = '700 10px "Plus Jakarta Sans", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(`M=${formatNum(props.bpBlockMassKg, 1)}kg`, 0, 4);
        ctx.restore();

        // Bullet before impact
        if (!hit) {
          const bulletX = 48 + (pivotX - 30 - 48) * (props.tNow / tHit);
          const bulletY = pivotY + cordPx;
          ctx.fillStyle = '#DC2626';
          ctx.beginPath();
          ctx.arc(bulletX, bulletY, 5, 0, Math.PI * 2);
          ctx.fill();
          drawArrow(ctx, bulletX + 6, bulletY, bulletX + 42, bulletY, '#DC2626', 2.2);
          if (props.showLabels) {
            drawTag(ctx, `${formatNum(props.bpBulletMassG, 0)} g, ${formatNum(props.bpBulletSpeedMs, 0)} m/s`, bulletX, bulletY - 22, '#DC2626');
          }
        }

        if (props.showAxisLabels) {
          drawTag(ctx, 'Ballistic Pendulum: Impact Momentum → Swing Energy (8.15)', leftW * 0.5, 22, '#0F172A');
        }

        // Right panel: Energy Partition (Kinit -> Kafter + Eth)
        const panelX = w - 182;
        ctx.fillStyle = '#F8FAFC';
        ctx.strokeStyle = '#E2E8F0';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.roundRect(panelX, 42, 164, h - 68, 10);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#0F172A';
        ctx.font = '700 11px "Plus Jakarta Sans", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('Two-Stage Energy', panelX + 82, 62);

        const maxE = Math.max(10, res.kInitialJ) * 1.18;
        const baseBarY = h - 50;
        const maxBarH = h - 144;
        const curUg = hit ? res.kAfterImpactJ * (swingFrac * swingFrac) : 0;
        const curK = hit ? Math.max(0, res.kAfterImpactJ - curUg) : res.kInitialJ;
        const curEth = hit ? res.thermalLossJ : 0;
        drawBar(ctx, panelX + 16, baseBarY, 34, maxBarH, curK, maxE, '#2563EB', 'K', `${formatNum(curK, 0)} J`);
        drawBar(ctx, panelX + 65, baseBarY, 34, maxBarH, curUg, maxE, '#059669', 'Ug', `${formatNum(curUg, 0)} J`);
        drawBar(ctx, panelX + 114, baseBarY, 34, maxBarH, curEth, maxE, '#DC2626', 'Eth', `${formatNum(curEth, 0)} J`);
        ctx.restore();
      } else {
        // Tsiolkovsky Rocket Equation & Burn Curve
        const totalBurnS = Math.max(1, (props.rktM0Kg - props.rktDryMassKg) / props.rktBurnRateKgS);
        const tSim = (props.tNow / 3.0) * totalBurnS;
        const rkt = tsiolkovskyRocketState(
          props.rktM0Kg,
          props.rktDryMassKg,
          props.rktVexMs,
          props.rktBurnRateKgS,
          tSim,
          0,
        );
        const rktMax = tsiolkovskyRocketState(
          props.rktM0Kg,
          props.rktDryMassKg,
          props.rktVexMs,
          props.rktBurnRateKgS,
          totalBurnS,
          0,
        );

        const splitX = w * 0.46;
        const rx = splitX * 0.32 + (splitX * 0.48) * (props.tNow / 3.0);
        const ry = h * 0.56;

        ctx.save();
        // Exhaust flame plume
        const plumeLen = 28 + Math.min(48, (rkt.thrustN / 10000) * 14);
        if (rkt.thrustN > 0) {
          ctx.fillStyle = '#FB923C';
          ctx.beginPath();
          ctx.moveTo(rx - 30, ry - 12);
          ctx.lineTo(rx - 30 - plumeLen, ry);
          ctx.lineTo(rx - 30, ry + 12);
          ctx.closePath();
          ctx.fill();
        }

        // Rocket hull
        ctx.fillStyle = '#DBEAFE';
        ctx.strokeStyle = '#2563EB';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(rx - 30, ry - 18);
        ctx.lineTo(rx + 26, ry - 18);
        ctx.lineTo(rx + 52, ry);
        ctx.lineTo(rx + 26, ry + 18);
        ctx.lineTo(rx - 30, ry + 18);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Fuel gauge bar inside hull
        const fuelFrac = (rkt.massCurrentKg - props.rktDryMassKg) / Math.max(1, props.rktM0Kg - props.rktDryMassKg);
        ctx.fillStyle = '#059669';
        ctx.fillRect(rx - 22, ry - 8, 40 * Math.max(0, fuelFrac), 16);

        drawArrow(ctx, rx + 56, ry, rx + 102, ry, '#059669', 2.6);
        if (props.showLabels) {
          drawTag(ctx, `m(t) = ${formatNum(rkt.massCurrentKg, 0)} kg`, rx, ry - 34, '#1E40AF');
          drawTag(ctx, `Thrust = ${formatNum(rkt.thrustN / 1000, 1)} kN`, rx + 54, ry + 32, '#059669');
        }
        if (props.showAxisLabels) {
          drawTag(ctx, 'Variable-Mass Rocket Thrust (8.16–8.17)', splitX * 0.5, 24, '#0F172A');
        }

        // Divider
        ctx.strokeStyle = '#E2E8F0';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(splitX, 20);
        ctx.lineTo(splitX, h - 20);
        ctx.stroke();

        // Right plot: Δv vs time / ln(m0/m)
        const gx0 = splitX + 54;
        const gx1 = w - 26;
        const gyBase = h - 54;
        const gyTop = 58;
        const maxV = Math.max(1000, rktMax.deltaVMs * 1.18);

        ctx.strokeStyle = '#64748B';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(gx0, gyBase);
        ctx.lineTo(gx1, gyBase);
        ctx.moveTo(gx0, gyTop);
        ctx.lineTo(gx0, gyBase);
        ctx.stroke();

        ctx.strokeStyle = '#2563EB';
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        for (let i = 0; i <= 60; i++) {
          const u = i / 60;
          const pt = tsiolkovskyRocketState(
            props.rktM0Kg,
            props.rktDryMassKg,
            props.rktVexMs,
            props.rktBurnRateKgS,
            u * totalBurnS,
            0,
          );
          const px = gx0 + (gx1 - gx0 - 12) * u;
          const py = gyBase - (pt.deltaVMs / maxV) * (gyBase - gyTop - 10);
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.stroke();

        const curPx = gx0 + (gx1 - gx0 - 12) * (props.tNow / 3.0);
        const curPy = gyBase - (rkt.deltaVMs / maxV) * (gyBase - gyTop - 10);
        ctx.fillStyle = '#DC2626';
        ctx.beginPath();
        ctx.arc(curPx, curPy, 5.5, 0, Math.PI * 2);
        ctx.fill();

        if (props.showLabels) {
          drawTag(ctx, `Δv = ${formatNum(rkt.deltaVMs, 0)} m/s`, Math.max(gx0 + 56, Math.min(gx1 - 44, curPx)), curPy - 18, '#DC2626');
          drawTag(ctx, `m₀/m = ${formatNum(rkt.massRatio, 2)}`, (gx0 + gx1) * 0.5, gyBase + 18, '#334155');
        }
        if (props.showAxisLabels) {
          drawTag(ctx, 'Tsiolkovsky Speed Gain Δv = vex ln(m₀/m)', splitX + (w - splitX) * 0.5, 24, '#0F172A');
        }
        ctx.restore();
      }
    }
  }, [props, size]);

  return (
    <div ref={containerRef} className="w-full">
      <canvas
        ref={canvasRef}
        style={{ width: size.width, height: size.height }}
        className="w-full rounded-xl border border-slate-200 bg-white block"
        aria-label={props.ariaLabel}
      />
    </div>
  );
}
