import { useEffect, useRef, useState } from 'react';
import {
  bulletRodInelasticCapture,
  ellipticalOrbitKeplerState,
  instantPulseTorque,
  particleAngularMomentum2D,
  skaterAngularMomentumState,
  torqueAndMomentArm,
  torqueImpulseTheoremStep,
  type TorquePulseShape,
} from '../../services/physics/torqueAngularMath';
import { formatNum } from '../../services/physics/vectorMath';

export type TorqueAngularCanvasMode =
  | 'torque-moment-arm'
  | 'torque-particle-origins'
  | 'torque-angular-impulse'
  | 'torque-conservation-apps';

interface TorqueAngularCanvasProps {
  mode: TorqueAngularCanvasMode;
  tNow: number;
  // Mode 1: Torque & Moment Arm
  leverRx: number;
  leverRy: number;
  forceMag: number;
  forceAngleDeg: number;
  // Mode 2: Particle, Origins & Orbital/Spin
  particleSubMode: 'particle' | 'orbital-spin';
  ptMass: number;
  ptY: number;
  ptVx: number;
  shiftOx: number;
  shiftOy: number;
  orbMass: number;
  orbRadius: number;
  orbVCm: number;
  orbOmegaSpin: number;
  // Mode 3: Torque-Angular Momentum Theorem & Impulse
  impShape: TorquePulseShape;
  impInertia: number;
  impOmega0: number;
  impPeakTorque: number;
  impDuration: number;
  // Mode 4: Conservation Applications
  appSubMode: 'skater' | 'bullet-rod' | 'orbit';
  skaterR1: number;
  skaterR2: number;
  skaterOmega1: number;
  bulletMass: number;
  bulletSpeed: number;
  bulletImpactD: number;
  rodMass: number;
  pivotAtCenter: boolean;
  orbitEccentricity: number;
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
  let rx = x - w / 2;
  if (align === 'left') rx = x - 4;
  if (align === 'right') rx = x - w + 4;
  ctx.fillStyle = 'rgba(255, 255, 255, 0.92)';
  ctx.fillRect(rx, y - 9, w, 18);
  ctx.fillStyle = color;
  ctx.fillText(text, x, y);
  ctx.restore();
}

function drawCurvedSpinArrow(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  radius: number,
  startAngle: number,
  sweepSigned: number,
  color: string,
) {
  if (Math.abs(sweepSigned) < 0.08) return;
  const endAngle = startAngle + sweepSigned;
  const ccw = sweepSigned < 0; // Canvas y points down; negative angle delta is visual CCW
  ctx.save();
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.arc(cx, cy, radius, startAngle, endAngle, ccw);
  ctx.stroke();

  const tx = cx + radius * Math.cos(endAngle);
  const ty = cy + radius * Math.sin(endAngle);
  const tangentAngle = endAngle + (sweepSigned >= 0 ? Math.PI / 2 : -Math.PI / 2);
  const hl = 8;
  ctx.beginPath();
  ctx.moveTo(tx, ty);
  ctx.lineTo(tx - hl * Math.cos(tangentAngle - Math.PI / 6), ty - hl * Math.sin(tangentAngle - Math.PI / 6));
  ctx.lineTo(tx - hl * Math.cos(tangentAngle + Math.PI / 6), ty - hl * Math.sin(tangentAngle + Math.PI / 6));
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawRightAngleMark(
  ctx: CanvasRenderingContext2D,
  vx: number,
  vy: number,
  u1x: number,
  u1y: number,
  u2x: number,
  u2y: number,
  size: number,
  color: string,
) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(vx + u1x * size, vy + u1y * size);
  ctx.lineTo(vx + (u1x + u2x) * size, vy + (u1y + u2y) * size);
  ctx.lineTo(vx + u2x * size, vy + u2y * size);
  ctx.stroke();
  ctx.restore();
}

export function TorqueAngularCanvas(props: TorqueAngularCanvasProps) {
  const {
    mode,
    tNow,
    leverRx,
    leverRy,
    forceMag,
    forceAngleDeg,
    particleSubMode,
    ptMass,
    ptY,
    ptVx,
    shiftOx,
    shiftOy,
    orbMass,
    orbRadius,
    orbVCm,
    orbOmegaSpin,
    impShape,
    impInertia,
    impOmega0,
    impPeakTorque,
    impDuration,
    appSubMode,
    skaterR1,
    skaterR2,
    skaterOmega1,
    bulletMass,
    bulletSpeed,
    bulletImpactD,
    rodMass,
    pivotAtCenter,
    orbitEccentricity,
    showGrid,
    showAxisLabels,
    showLabels,
    showComponents,
    zoom,
    ariaLabel,
  } = props;

  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [size, setSize] = useState({ width: 700, height: 470 });

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const ro = new ResizeObserver((entries) => {
      const rect = entries[0]?.contentRect;
      if (rect && rect.width > 120 && rect.height > 120) {
        setSize({ width: rect.width, height: rect.height });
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
    canvas.width = Math.round(size.width * dpr);
    canvas.height = Math.round(size.height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const W = size.width;
    const H = size.height;

    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, W, H);

    const drawGridAndAxes = (ox: number, oy: number, pxPerUnit: number, unitLabel = 'm') => {
      if (showGrid) {
        ctx.save();
        ctx.strokeStyle = '#F1F5F9';
        ctx.lineWidth = 1;
        const step = pxPerUnit;
        for (let x = ox % step; x < W; x += step) {
          ctx.beginPath();
          ctx.moveTo(x, 0);
          ctx.lineTo(x, H);
          ctx.stroke();
        }
        for (let y = oy % step; y < H; y += step) {
          ctx.beginPath();
          ctx.moveTo(0, y);
          ctx.lineTo(W, y);
          ctx.stroke();
        }
        ctx.restore();
      }
      if (showAxisLabels) {
        ctx.save();
        ctx.strokeStyle = '#CBD5E1';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(12, oy);
        ctx.lineTo(W - 12, oy);
        ctx.moveTo(ox, 12);
        ctx.lineTo(ox, H - 12);
        ctx.stroke();
        ctx.fillStyle = '#64748B';
        ctx.font = '500 10px "JetBrains Mono", monospace';
        ctx.fillText(`x (${unitLabel})`, W - 44, oy - 6);
        ctx.fillText(`y (${unitLabel})`, ox + 6, 20);
        ctx.restore();
      }
    };

    // =========================================================================
    // MODE 1: TORQUE & MOMENT ARM (10.1 & 10.2)
    // =========================================================================
    if (mode === 'torque-moment-arm') {
      const ox = W * 0.42;
      const oy = H * 0.56;
      const scale = 68 * zoom;
      drawGridAndAxes(ox, oy, scale, 'm');

      const fRad = (forceAngleDeg * Math.PI) / 180;
      const fx = forceMag * Math.cos(fRad);
      const fy = forceMag * Math.sin(fRad);
      const res = torqueAndMomentArm(leverRx, leverRy, fx, fy);

      const toPx = (wx: number, wy: number) => ({ x: ox + wx * scale, y: oy - wy * scale });
      const pO = toPx(0, 0);
      const pR = toPx(leverRx, leverRy);
      const forceDrawScale = 0.045; // 40 N -> 1.8 m visually
      const pFEnd = toPx(leverRx + fx * forceDrawScale, leverRy + fy * forceDrawScale);
      const pFoot = toPx(res.lineFootX, res.lineFootY);

      // Extended dashed line of action
      if (res.fMag > 1e-4) {
        const ux = fx / res.fMag;
        const uy = fy / res.fMag;
        const lineA = toPx(leverRx - ux * 5.2, leverRy - uy * 5.2);
        const lineB = toPx(leverRx + ux * 5.2, leverRy + uy * 5.2);
        ctx.save();
        ctx.strokeStyle = '#94A3B8';
        ctx.lineWidth = 1.4;
        ctx.setLineDash([5, 5]);
        ctx.beginPath();
        ctx.moveTo(lineA.x, lineA.y);
        ctx.lineTo(lineB.x, lineB.y);
        ctx.stroke();
        ctx.restore();
        if (showLabels) {
          drawTag(ctx, 'Line of action', Math.min(W - 64, Math.max(64, pFEnd.x + ux * 26)), Math.min(H - 22, Math.max(24, pFEnd.y - uy * 26)), '#64748B');
        }
      }

      // Moment arm perpendicular segment O -> Foot
      if (res.momentArm > 0.05) {
        ctx.save();
        ctx.strokeStyle = '#7C3AED';
        ctx.lineWidth = 2.4;
        ctx.setLineDash([6, 4]);
        ctx.beginPath();
        ctx.moveTo(pO.x, pO.y);
        ctx.lineTo(pFoot.x, pFoot.y);
        ctx.stroke();
        ctx.restore();

        // Right angle box at Foot
        const dArm = Math.hypot(pFoot.x - pO.x, pFoot.y - pO.y);
        const fScreenLen = Math.hypot(pFEnd.x - pR.x, pFEnd.y - pR.y);
        if (dArm > 14 && fScreenLen > 8) {
          const uArmX = (pO.x - pFoot.x) / dArm;
          const uArmY = (pO.y - pFoot.y) / dArm;
          const uFx = (pFEnd.x - pR.x) / fScreenLen;
          const uFy = (pFEnd.y - pR.y) / fScreenLen;
          drawRightAngleMark(ctx, pFoot.x, pFoot.y, uArmX, uArmY, uFx, uFy, 9, '#7C3AED');
        }

        if (showLabels) {
          drawTag(
            ctx,
            `r⊥ = ${formatNum(res.momentArm, 2)} m`,
            (pO.x + pFoot.x) / 2 - 22,
            (pO.y + pFoot.y) / 2 - 14,
            '#7C3AED',
          );
        }
      }

      // Wrench / lever bar backdrop
      ctx.save();
      ctx.strokeStyle = '#E2E8F0';
      ctx.lineWidth = 14;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(pO.x, pO.y);
      ctx.lineTo(pR.x, pR.y);
      ctx.stroke();
      ctx.restore();

      // Position vector r
      drawArrow(ctx, pO.x, pO.y, pR.x, pR.y, '#059669', 3);
      if (showLabels && res.rMag > 0.1) {
        drawTag(ctx, `r = ${formatNum(res.rMag, 2)} m`, (pO.x + pR.x) / 2 + 16, (pO.y + pR.y) / 2 + 20, '#059669');
      }

      // Radial and tangential force components at pR
      if (showComponents && res.rMag > 1e-4 && res.fMag > 1e-4) {
        const rUx = leverRx / res.rMag;
        const rUy = leverRy / res.rMag;
        const tUx = -rUy;
        const tUy = rUx;
        const fRadSigned = (leverRx * fx + leverRy * fy) / res.rMag;
        const fPerpSigned = res.tauZ / res.rMag;
        const pPar = toPx(leverRx + rUx * fRadSigned * forceDrawScale, leverRy + rUy * fRadSigned * forceDrawScale);
        const pPerp = toPx(leverRx + tUx * fPerpSigned * forceDrawScale, leverRy + tUy * fPerpSigned * forceDrawScale);

        drawArrow(ctx, pR.x, pR.y, pPar.x, pPar.y, '#94A3B8', 1.8, true);
        drawArrow(ctx, pR.x, pR.y, pPerp.x, pPerp.y, '#D97706', 2.4, true);
        if (showLabels && Math.abs(fPerpSigned) > 2) {
          drawTag(ctx, `F⊥ = ${formatNum(Math.abs(fPerpSigned), 1)} N`, pPerp.x, pPerp.y - 12, '#B45309');
        }
      }

      // Applied force F
      drawArrow(ctx, pR.x, pR.y, pFEnd.x, pFEnd.y, '#2563EB', 3.2);
      if (showLabels) {
        drawTag(ctx, `F = ${formatNum(forceMag, 0)} N`, pFEnd.x + 8, pFEnd.y - 12, '#1D4ED8', 'left');
      }

      // Pivot pin + curved torque arc around O
      ctx.save();
      ctx.fillStyle = '#0F172A';
      ctx.beginPath();
      ctx.arc(pO.x, pO.y, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      if (showLabels) {
        drawTag(ctx, 'Pivot O', pO.x, pO.y + 20, '#0F172A');
      }

      if (Math.abs(res.tauZ) > 0.2) {
        const arcDir = res.tauZ > 0 ? -Math.PI * 0.72 : Math.PI * 0.72; // canvas y inverted -> negative angle = CCW
        drawCurvedSpinArrow(ctx, pO.x, pO.y, 26, Math.PI * 0.15, arcDir, res.tauZ > 0 ? '#059669' : '#DC2626');
      }

      // Floating summary pill inside canvas top-left
      drawTag(
        ctx,
        `τz = ${res.tauZ >= 0 ? '+' : ''}${formatNum(res.tauZ, 2)} N·m (${res.sense})  |  φ = ${formatNum(res.phiDeg, 1)}°`,
        W / 2,
        22,
        res.tauZ >= 0 ? '#065F46' : '#991B1B',
      );
      return;
    }

    // =========================================================================
    // MODE 2: PARTICLE, ORIGINS & ORBITAL / SPIN (10.3, 10.4, 10.8, 10.9)
    // =========================================================================
    if (mode === 'torque-particle-origins') {
      const ox = W * 0.42;
      const oy = H * 0.62;
      const scale = 54 * zoom;
      drawGridAndAxes(ox, oy, scale, 'm');

      const toPx = (wx: number, wy: number) => ({ x: ox + wx * scale, y: oy - wy * scale });
      const pO = toPx(0, 0);

      if (particleSubMode === 'particle') {
        const pOPrime = toPx(shiftOx, shiftOy);
        // Particle coasts horizontally from x = -4.5 to +4.5 wrapping smoothly
        const xSpan = 8.4;
        const xMin = -4.2;
        const xNow = ptVx >= 0
          ? xMin + (((ptVx * tNow) % xSpan) + xSpan) % xSpan
          : -xMin - (((Math.abs(ptVx) * tNow) % xSpan) + xSpan) % xSpan;

        const resO = particleAngularMomentum2D(xNow, ptY, ptMass, ptVx, 0);
        const resOp = particleAngularMomentum2D(xNow - shiftOx, ptY - shiftOy, ptMass, ptVx, 0);

        // Straight trajectory line y = ptY
        const trackL = toPx(-5.5, ptY);
        const trackR = toPx(5.5, ptY);
        ctx.save();
        ctx.strokeStyle = '#94A3B8';
        ctx.lineWidth = 1.6;
        ctx.setLineDash([6, 4]);
        ctx.beginPath();
        ctx.moveTo(trackL.x, trackL.y);
        ctx.lineTo(trackR.x, trackR.y);
        ctx.stroke();
        ctx.restore();

        // Equal-area swept triangle over dt = 0.6 s anchored at O
        const dtSlice = 0.55;
        const xSegStart = Math.max(-4.0, Math.min(3.5, xNow - ptVx * dtSlice));
        const pSegA = toPx(xSegStart, ptY);
        const pSegB = toPx(xNow, ptY);
        ctx.save();
        ctx.fillStyle = 'rgba(37, 99, 235, 0.14)';
        ctx.strokeStyle = 'rgba(37, 99, 235, 0.45)';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(pO.x, pO.y);
        ctx.lineTo(pSegA.x, pSegA.y);
        ctx.lineTo(pSegB.x, pSegB.y);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();

        // Perpendicular offset d_perp from O to trajectory
        const pFoot = toPx(0, ptY);
        ctx.save();
        ctx.strokeStyle = '#7C3AED';
        ctx.lineWidth = 1.8;
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.moveTo(pO.x, pO.y);
        ctx.lineTo(pFoot.x, pFoot.y);
        ctx.stroke();
        ctx.restore();
        if (showLabels && Math.abs(ptY) > 0.25) {
          drawTag(ctx, `d⊥ = ${formatNum(Math.abs(ptY), 1)} m`, pO.x - 42, (pO.y + pFoot.y) / 2, '#7C3AED');
        }

        // Vector r from O and r' from O'
        drawArrow(ctx, pO.x, pO.y, pSegB.x, pSegB.y, '#059669', 2.4);
        drawArrow(ctx, pOPrime.x, pOPrime.y, pSegB.x, pSegB.y, '#D97706', 2.2, true);

        // Velocity / momentum vector
        const vDraw = Math.max(-2.6, Math.min(2.6, ptVx * 0.35));
        const pVTip = toPx(xNow + vDraw, ptY);
        drawArrow(ctx, pSegB.x, pSegB.y, pVTip.x, pVTip.y, '#2563EB', 3);

        // Particle dot
        ctx.save();
        ctx.fillStyle = '#1D4ED8';
        ctx.beginPath();
        ctx.arc(pSegB.x, pSegB.y, 8, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.restore();

        // Origins O and O'
        ctx.save();
        ctx.fillStyle = '#0F172A';
        ctx.beginPath();
        ctx.arc(pO.x, pO.y, 5.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#D97706';
        ctx.beginPath();
        ctx.arc(pOPrime.x, pOPrime.y, 5.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        if (showLabels) {
          drawTag(ctx, 'O (0,0)', pO.x, pO.y + 16, '#0F172A');
          drawTag(ctx, `O′ (${formatNum(shiftOx, 1)}, ${formatNum(shiftOy, 1)})`, pOPrime.x, pOPrime.y + 16, '#B45309');
          drawTag(ctx, `p = ${formatNum(ptMass * ptVx, 1)} kg·m/s`, pVTip.x, pVTip.y - 16, '#1D4ED8');
          drawTag(ctx, 'Equal ΔA = (L/2m)Δt', (pO.x + pSegA.x + pSegB.x) / 3, (pO.y + pSegB.y) / 2, '#2563EB');
        }

        drawTag(
          ctx,
          `L_O,z = ${formatNum(resO.lZ, 1)}  |  L_O′,z = ${formatNum(resOp.lZ, 1)} kg·m²/s`,
          W / 2,
          22,
          '#0F172A',
        );
      } else {
        // Sub-mode: Orbital + Spin Angular Momentum of a Translating & Spinning Disk
        const yGround = 0;
        const groundPt = toPx(0, yGround);
        ctx.save();
        ctx.strokeStyle = '#475569';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(20, groundPt.y);
        ctx.lineTo(W - 20, groundPt.y);
        ctx.stroke();
        ctx.restore();

        const xCm = -3.0 + ((orbVCm * tNow) % 6.2 + 6.2) % 6.2;
        const yCm = orbRadius;
        const pCm = toPx(xCm, yCm);
        const rPx = orbRadius * scale;
        const thetaSpin = orbOmegaSpin * tNow;

        // Dashed orbital position vector R_CM from O
        drawArrow(ctx, pO.x, pO.y, pCm.x, pCm.y, '#059669', 2.4, true);

        // Spinning disk body
        ctx.save();
        ctx.fillStyle = '#DBEAFE';
        ctx.strokeStyle = '#1D4ED8';
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.arc(pCm.x, pCm.y, rPx, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Cross spokes rotating with thetaSpin (canvas y inverted -> -thetaSpin)
        ctx.strokeStyle = '#60A5FA';
        ctx.lineWidth = 2;
        for (let k = 0; k < 4; k++) {
          const a = -thetaSpin + (k * Math.PI) / 2;
          ctx.beginPath();
          ctx.moveTo(pCm.x, pCm.y);
          ctx.lineTo(pCm.x + rPx * 0.92 * Math.cos(a), pCm.y + rPx * 0.92 * Math.sin(a));
          ctx.stroke();
        }
        ctx.restore();

        // V_CM arrow
        const pVcmEnd = toPx(xCm + Math.max(-2.4, Math.min(2.4, orbVCm * 0.42)), yCm);
        drawArrow(ctx, pCm.x, pCm.y, pVcmEnd.x, pVcmEnd.y, '#2563EB', 3);

        // Spin curved arrow around CM
        if (Math.abs(orbOmegaSpin) > 0.15) {
          drawCurvedSpinArrow(
            ctx,
            pCm.x,
            pCm.y,
            rPx + 14,
            -Math.PI * 0.75,
            orbOmegaSpin > 0 ? -Math.PI * 0.75 : Math.PI * 0.75,
            '#7C3AED',
          );
        }

        // Ground origin O
        ctx.save();
        ctx.fillStyle = '#0F172A';
        ctx.beginPath();
        ctx.arc(pO.x, pO.y, 5.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        const lOrbZ = -orbMass * yCm * orbVCm;
        const iCm = 0.5 * orbMass * orbRadius * orbRadius;
        const lSpinZ = iCm * orbOmegaSpin;
        const lTotZ = lOrbZ + lSpinZ;

        if (showLabels) {
          drawTag(ctx, 'O (0,0)', pO.x, pO.y + 16, '#0F172A');
          drawTag(ctx, 'R_CM', (pO.x + pCm.x) / 2, (pO.y + pCm.y) / 2 + 12, '#059669');
          drawTag(ctx, `V_CM = ${formatNum(orbVCm, 1)} m/s`, pVcmEnd.x, pVcmEnd.y - 16, '#1D4ED8');
          drawTag(ctx, `ω_spin = ${formatNum(orbOmegaSpin, 1)} rad/s`, pCm.x, pCm.y - rPx - 24, '#7C3AED');
        }

        drawTag(
          ctx,
          `L_orb = ${formatNum(lOrbZ, 2)}  +  L_spin = ${formatNum(lSpinZ, 2)}  =  L_tot = ${formatNum(lTotZ, 2)} kg·m²/s`,
          W / 2,
          22,
          '#0F172A',
        );
      }
      return;
    }

    // =========================================================================
    // MODE 3: TORQUE–ANGULAR MOMENTUM THEOREM & ANGULAR IMPULSE (10.5 & 10.7)
    // =========================================================================
    if (mode === 'torque-angular-impulse') {
      const step = torqueImpulseTheoremStep(impInertia, impOmega0, impPeakTorque, impDuration, tNow, impShape);
      const wheelCx = W * 0.22;
      const wheelCy = H * 0.52;
      const wheelR = Math.min(W * 0.145, H * 0.27);

      // Compute approximate angle theta(t) via 24-slice trapezoidal integration
      const nInt = 24;
      let thetaNow = 0;
      const dtInt = Math.max(0.001, tNow) / nInt;
      for (let i = 0; i < nInt; i++) {
        const tm = (i + 0.5) * dtInt;
        const st = torqueImpulseTheoremStep(impInertia, impOmega0, impPeakTorque, impDuration, tm, impShape);
        thetaNow += st.omegaNow * dtInt;
      }

      // Left Flywheel Card
      ctx.save();
      ctx.fillStyle = '#F8FAFC';
      ctx.strokeStyle = '#E2E8F0';
      ctx.lineWidth = 1.2;
      ctx.fillRect(14, 16, W * 0.39, H - 32);
      ctx.strokeRect(14, 16, W * 0.39, H - 32);

      // Flywheel disk
      ctx.fillStyle = '#EFF6FF';
      ctx.strokeStyle = '#2563EB';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(wheelCx, wheelCy, wheelR, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      for (let k = 0; k < 4; k++) {
        const a = -thetaNow + (k * Math.PI) / 2;
        ctx.strokeStyle = k === 0 ? '#059669' : '#93C5FD';
        ctx.lineWidth = k === 0 ? 3.5 : 2;
        ctx.beginPath();
        ctx.moveTo(wheelCx, wheelCy);
        ctx.lineTo(wheelCx + wheelR * 0.9 * Math.cos(a), wheelCy + wheelR * 0.9 * Math.sin(a));
        ctx.stroke();
      }
      ctx.fillStyle = '#0F172A';
      ctx.beginPath();
      ctx.arc(wheelCx, wheelCy, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      if (Math.abs(step.tauNow) > 0.2) {
        drawCurvedSpinArrow(
          ctx,
          wheelCx,
          wheelCy,
          wheelR + 18,
          -Math.PI * 0.72,
          step.tauNow > 0 ? -Math.PI * 0.7 : Math.PI * 0.7,
          '#D97706',
        );
      }

      if (showLabels) {
        drawTag(ctx, `Flywheel (I = ${formatNum(impInertia, 1)} kg·m²)`, wheelCx, 36, '#0F172A');
        drawTag(ctx, `τ(t) = ${formatNum(step.tauNow, 1)} N·m`, wheelCx, wheelCy - wheelR - 28, '#B45309');
        drawTag(ctx, `ω(t) = ${formatNum(step.omegaNow, 2)} rad/s`, wheelCx, wheelCy + wheelR + 26, '#1D4ED8');
        drawTag(ctx, `L(t) = ${formatNum(step.lNow, 2)} kg·m²/s`, wheelCx, wheelCy + wheelR + 48, '#059669');
      }

      // Right Top Plot: τ(t) vs t with shaded angular impulse area J_ang
      const gx = W * 0.44;
      const gw = W * 0.53;
      const tMax = Math.max(impDuration * 1.35, 3.0);

      const drawPulseGraph = (
        gy: number,
        gh: number,
        title: string,
        yMin: number,
        yMax: number,
        fn: (t: number) => number,
        lineColor: string,
        fillArea: boolean,
      ) => {
        ctx.save();
        ctx.fillStyle = '#FFFFFF';
        ctx.strokeStyle = '#E2E8F0';
        ctx.lineWidth = 1.2;
        ctx.fillRect(gx, gy, gw, gh);
        ctx.strokeRect(gx, gy, gw, gh);

        const padL = 44;
        const padR = 14;
        const padT = 26;
        const padB = 24;
        const pw = gw - padL - padR;
        const ph = gh - padT - padB;
        const toX = (t: number) => gx + padL + (t / tMax) * pw;
        const toY = (v: number) => gy + padT + ph - ((v - yMin) / Math.max(1e-4, yMax - yMin)) * ph;
        const yZero = toY(0);

        // Zero baseline
        if (yZero >= gy + padT && yZero <= gy + padT + ph) {
          ctx.strokeStyle = '#CBD5E1';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(gx + padL, yZero);
          ctx.lineTo(gx + padL + pw, yZero);
          ctx.stroke();
        }

        // Shaded area from 0..min(tNow, tMax)
        const nPts = 80;
        if (fillArea && tNow > 0) {
          ctx.fillStyle = 'rgba(217, 119, 6, 0.22)';
          ctx.beginPath();
          ctx.moveTo(toX(0), yZero);
          const tEnd = Math.min(tNow, tMax);
          for (let i = 0; i <= nPts; i++) {
            const tt = (i / nPts) * tEnd;
            ctx.lineTo(toX(tt), toY(fn(tt)));
          }
          ctx.lineTo(toX(tEnd), yZero);
          ctx.closePath();
          ctx.fill();
        }

        // Curve
        ctx.strokeStyle = lineColor;
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        for (let i = 0; i <= nPts; i++) {
          const tt = (i / nPts) * tMax;
          const xx = toX(tt);
          const yy = toY(fn(tt));
          if (i === 0) ctx.moveTo(xx, yy);
          else ctx.lineTo(xx, yy);
        }
        ctx.stroke();

        // Live cursor
        const tC = Math.min(tNow, tMax);
        const cx = toX(tC);
        const cy = toY(fn(tC));
        ctx.strokeStyle = '#94A3B8';
        ctx.setLineDash([3, 3]);
        ctx.beginPath();
        ctx.moveTo(cx, gy + padT);
        ctx.lineTo(cx, gy + padT + ph);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = lineColor;
        ctx.beginPath();
        ctx.arc(cx, cy, 4.5, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#0F172A';
        ctx.font = '700 11px "Plus Jakarta Sans", system-ui, sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText(title, gx + 10, gy + 16);
        ctx.fillStyle = '#64748B';
        ctx.font = '500 10px "JetBrains Mono", monospace';
        ctx.fillText(formatNum(yMax, 1), gx + 8, gy + padT + 4);
        ctx.fillText(formatNum(yMin, 1), gx + 8, gy + padT + ph);
        ctx.textAlign = 'right';
        ctx.fillText(`t = ${formatNum(tNow, 2)} s`, gx + gw - 10, gy + 16);
        ctx.restore();
      };

      const tauCeiling = Math.max(4, Math.abs(impPeakTorque) * 1.2);
      const tauMinPlot = impPeakTorque < 0 ? -tauCeiling : -2;
      const tauMaxPlot = impPeakTorque >= 0 ? tauCeiling : 2;
      drawPulseGraph(
        16,
        H * 0.45,
        `τ(t) Pulse · J_ang = ${formatNum(step.impulseNow, 2)} N·m·s`,
        tauMinPlot,
        tauMaxPlot,
        (t) => instantPulseTorque(impPeakTorque, impDuration, t, impShape),
        '#D97706',
        true,
      );

      const lLo = Math.min(0, step.l0, step.lFinal) - 2;
      const lHi = Math.max(4, step.l0, step.lFinal) + 2;
      drawPulseGraph(
        H * 0.52,
        H * 0.44,
        `L(t) · Slope dL/dt = τ(t)`,
        lLo,
        lHi,
        (t) => torqueImpulseTheoremStep(impInertia, impOmega0, impPeakTorque, impDuration, t, impShape).lNow,
        '#059669',
        false,
      );
      return;
    }

    // =========================================================================
    // MODE 4: CONSERVATION APPLICATIONS (10.6 & 10.10)
    // =========================================================================
    if (appSubMode === 'skater') {
      const sk = skaterAngularMomentumState(1.2, 2.0, skaterR1, skaterR2, skaterOmega1);
      // Smooth tuck transition between t = 0.8 s and t = 2.0 s
      const u = Math.max(0, Math.min(1, (tNow - 0.8) / 1.2));
      const smoothU = u * u * (3 - 2 * u);
      const rCurrent = skaterR1 + (skaterR2 - skaterR1) * smoothU;
      const iCurrent = 1.2 + 2.0 * rCurrent * rCurrent;
      const omegaCurrent = sk.lConst / iCurrent;

      // Approximate phase angle theta(t)
      const nSub = 20;
      let theta = 0;
      const dtSub = Math.max(0.001, tNow) / nSub;
      for (let i = 0; i < nSub; i++) {
        const tm = (i + 0.5) * dtSub;
        const uu = Math.max(0, Math.min(1, (tm - 0.8) / 1.2));
        const su = uu * uu * (3 - 2 * uu);
        const rr = skaterR1 + (skaterR2 - skaterR1) * su;
        const ii = 1.2 + 2.0 * rr * rr;
        theta += (sk.lConst / ii) * dtSub;
      }

      const cx = W * 0.31;
      const cy = H * 0.55;
      const rScale = 122 * zoom;
      const bx = W * 0.62;
      const bw = W * 0.35;
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 0, bx - 10, H);
      ctx.clip();
      drawGridAndAxes(cx, cy, rScale * 0.6, 'm');
      ctx.restore();

      // Outer & inner dashed orbit rings
      ctx.save();
      ctx.strokeStyle = '#CBD5E1';
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.arc(cx, cy, skaterR1 * rScale, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = '#A7F3D0';
      ctx.beginPath();
      ctx.arc(cx, cy, skaterR2 * rScale, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // Central torso cylinder + rotating extendable arm bar + 2 arm masses
      const ax = Math.cos(-theta) * rCurrent * rScale;
      const ay = Math.sin(-theta) * rCurrent * rScale;
      ctx.save();
      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 7;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(cx - ax, cy - ay);
      ctx.lineTo(cx + ax, cy + ay);
      ctx.stroke();

      ctx.fillStyle = '#DBEAFE';
      ctx.strokeStyle = '#2563EB';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(cx, cy, 22, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Two arm masses
      for (const sgn of [-1, 1]) {
        ctx.fillStyle = '#059669';
        ctx.beginPath();
        ctx.arc(cx + sgn * ax, cy + sgn * ay, 11, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      drawCurvedSpinArrow(ctx, cx, cy, rCurrent * rScale + 20, -Math.PI * 0.7, -Math.PI * 0.65, '#7C3AED');

      // Right side Bar Chart comparing State 1 vs State 2 (L constant, ω & K jump)
      ctx.save();
      ctx.fillStyle = '#F8FAFC';
      ctx.strokeStyle = '#E2E8F0';
      ctx.fillRect(bx, 34, bw, H - 68);
      ctx.strokeRect(bx, 34, bw, H - 68);

      const bars = [
        { label: `I(t) = ${formatNum(iCurrent, 2)} kg·m²`, frac: iCurrent / Math.max(sk.i1, sk.i2, 1), color: '#64748B' },
        { label: `ω(t) = ${formatNum(omegaCurrent, 2)} rad/s`, frac: omegaCurrent / Math.max(sk.omega1, sk.omega2, 1), color: '#2563EB' },
        { label: `L = ${formatNum(sk.lConst, 2)} (const)`, frac: 0.82, color: '#059669' },
        { label: `K_rot = ${formatNum(0.5 * iCurrent * omegaCurrent * omegaCurrent, 1)} J`, frac: (0.5 * iCurrent * omegaCurrent * omegaCurrent) / Math.max(sk.k1, sk.k2, 1), color: '#D97706' },
      ];
      bars.forEach((b, idx) => {
        const yTop = 64 + idx * 82;
        ctx.fillStyle = '#0F172A';
        ctx.font = '600 11px "Plus Jakarta Sans", system-ui, sans-serif';
        ctx.fillText(b.label, bx + 14, yTop);
        ctx.fillStyle = '#E2E8F0';
        ctx.fillRect(bx + 14, yTop + 10, bw - 28, 18);
        ctx.fillStyle = b.color;
        ctx.fillRect(bx + 14, yTop + 10, (bw - 28) * Math.min(1, Math.max(0.08, b.frac)), 18);
      });
      ctx.restore();

      if (showLabels) {
        drawTag(ctx, `r(t) = ${formatNum(rCurrent, 2)} m`, cx, cy - rCurrent * rScale - 34, '#059669');
        drawTag(ctx, `I₁ω₁ = I₂ω₂ = ${formatNum(sk.lConst, 2)} kg·m²/s`, bx + bw / 2, 18, '#0F172A');
      }
      return;
    }

    if (appSubMode === 'bullet-rod') {
      const rodLengthM = 1.6;
      const cap = bulletRodInelasticCapture(bulletMass, bulletSpeed, bulletImpactD, rodMass, rodLengthM, pivotAtCenter);
      const tImpact = 1.0;
      const pxPivot = W * 0.48;
      const pyPivot = pivotAtCenter ? H * 0.50 : H * 0.24;
      const pxPerM = 155 * zoom;

      const rodAngle = tNow <= tImpact ? 0 : Math.min(Math.PI * 0.45, cap.omegaFinal * (tNow - tImpact) * 0.25);

      ctx.save();
      // Draw rod rotated CCW by rodAngle (vertical down = +y in canvas, rotating toward +x = -rodAngle from +pi/2)
      ctx.translate(pxPivot, pyPivot);
      ctx.rotate(-rodAngle);

      const yTop = pivotAtCenter ? -(rodLengthM * 0.5) * pxPerM : 0;
      const yBot = pivotAtCenter ? (rodLengthM * 0.5) * pxPerM : rodLengthM * pxPerM;

      ctx.strokeStyle = '#CBD5E1';
      ctx.lineWidth = 14;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(0, yTop);
      ctx.lineTo(0, yBot);
      ctx.stroke();

      ctx.strokeStyle = '#64748B';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, yTop);
      ctx.lineTo(0, yBot);
      ctx.stroke();

      // Embedded bullet if after impact
      if (tNow > tImpact) {
        ctx.fillStyle = '#DC2626';
        ctx.beginPath();
        ctx.arc(0, bulletImpactD * pxPerM, 7, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      // Approaching bullet before impact
      if (tNow <= tImpact) {
        const bx = pxPivot - (tImpact - tNow) * 210;
        const by = pyPivot + bulletImpactD * pxPerM;
        drawArrow(ctx, bx - 44, by, bx - 10, by, '#DC2626', 2.4);
        ctx.save();
        ctx.fillStyle = '#DC2626';
        ctx.beginPath();
        ctx.arc(bx, by, 7, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
        if (showLabels) {
          drawTag(ctx, `m = ${formatNum(bulletMass, 2)} kg, v₀ = ${formatNum(bulletSpeed, 0)} m/s`, bx - 25, by - 18, '#B91C1C');
        }
      }

      // Dashed distance marker d from pivot to impact height
      ctx.save();
      ctx.strokeStyle = '#7C3AED';
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(pxPivot + 24, pyPivot);
      ctx.lineTo(pxPivot + 24, pyPivot + bulletImpactD * pxPerM);
      ctx.stroke();
      ctx.restore();
      if (showLabels && bulletImpactD > 0.15) {
        drawTag(ctx, `d = ${formatNum(bulletImpactD, 2)} m`, pxPivot + 64, pyPivot + bulletImpactD * pxPerM * 0.5, '#7C3AED');
      }

      // Pivot pin marker
      ctx.save();
      ctx.fillStyle = '#0F172A';
      ctx.beginPath();
      ctx.arc(pxPivot, pyPivot, 6.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      if (showLabels) {
        drawTag(ctx, 'Frictionless Pivot (τ_pin = 0)', pxPivot, pyPivot - 18, '#0F172A');
        drawTag(
          ctx,
          `L_pivot = ${formatNum(cap.lInitial, 2)} kg·m²/s (conserved)  |  ω_f = ${formatNum(cap.omegaFinal, 2)} rad/s  |  ΔK_loss = ${formatNum(cap.fractionLostPct, 1)}%`,
          W / 2,
          H - 22,
          '#059669',
        );
      }
      return;
    }

    // Sub-mode: Elliptical Kepler Orbit (Equal Areas & r_p v_p = r_a v_a)
    const a = 2.4;
    const e = orbitEccentricity;
    const b = a * Math.sqrt(1 - e * e);
    const c = a * e;
    const scale = 88 * zoom;
    const cxCenter = W * 0.5;
    const cyCenter = H * 0.52;
    const sunX = cxCenter + c * scale; // focus at right so perihelion is on the right
    const sunY = cyCenter;

    drawGridAndAxes(sunX, sunY, scale, 'AU');

    // Orbit ellipse
    ctx.save();
    ctx.strokeStyle = '#CBD5E1';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(cxCenter, cyCenter, a * scale, b * scale, 0, 0, Math.PI * 2);
    ctx.stroke();

    // Two equal-time shaded wedges: perihelion (near theta=0) vs aphelion (near theta=pi)
    const drawOrbitWedge = (thetaCenter: number, dThetaHalf: number, fill: string, stroke: string) => {
      ctx.fillStyle = fill;
      ctx.strokeStyle = stroke;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(sunX, sunY);
      const steps = 18;
      for (let i = 0; i <= steps; i++) {
        const th = thetaCenter - dThetaHalf + (2 * dThetaHalf * i) / steps;
        const rr = (a * (1 - e * e)) / (1 + e * Math.cos(th));
        ctx.lineTo(sunX + rr * scale * Math.cos(th), sunY - rr * scale * Math.sin(th));
      }
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    };

    // Equal area dA = 0.5 r^2 dTheta => dTheta proportional to 1 / r^2
    const rPeri = a * (1 - e);
    const rAph = a * (1 + e);
    const dThPeri = 0.24 * Math.pow(a / rPeri, 2) * 0.55;
    const dThAph = 0.24 * Math.pow(a / rAph, 2) * 0.55;
    drawOrbitWedge(0, Math.min(0.85, dThPeri), 'rgba(220, 38, 38, 0.16)', 'rgba(220, 38, 38, 0.5)');
    drawOrbitWedge(Math.PI, Math.min(0.45, dThAph), 'rgba(37, 99, 235, 0.16)', 'rgba(37, 99, 235, 0.5)');
    ctx.restore();

    // Advance true anomaly using simple Kepler area-rate step from tNow
    let nu = 0.35;
    const nOrbit = 60;
    const dtOrb = (tNow * 2.2) / nOrbit;
    for (let i = 0; i < nOrbit; i++) {
      const rr = (a * (1 - e * e)) / (1 + e * Math.cos(nu));
      nu += (2.0 * Math.sqrt(1 - e * e) * (a * a) / (rr * rr)) * dtOrb;
    }

    const kep = ellipticalOrbitKeplerState(a, e, nu);
    const px = sunX + kep.rNow * scale * Math.cos(nu);
    const py = sunY - kep.rNow * scale * Math.sin(nu);

    // Position vector r from Sun focus
    drawArrow(ctx, sunX, sunY, px, py, '#059669', 2.4);

    // Tangent velocity direction in ellipse polar coordinates: dr/dnu
    const pParam = a * (1 - e * e);
    const drDnu = (pParam * e * Math.sin(nu)) / Math.pow(1 + e * Math.cos(nu), 2);
    const txRaw = drDnu * Math.cos(nu) - kep.rNow * Math.sin(nu);
    const tyRaw = drDnu * Math.sin(nu) + kep.rNow * Math.cos(nu);
    const tMag = Math.hypot(txRaw, tyRaw) || 1;
    const vArrowLen = kep.speedFactorNow * 42;
    drawArrow(ctx, px, py, px + (txRaw / tMag) * vArrowLen, py - (tyRaw / tMag) * vArrowLen, '#2563EB', 2.8);

    // Sun & Planet dots
    ctx.save();
    ctx.fillStyle = '#F59E0B';
    ctx.beginPath();
    ctx.arc(sunX, sunY, 11, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#B45309';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = '#1D4ED8';
    ctx.beginPath();
    ctx.arc(px, py, 7.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    if (showLabels) {
      drawTag(ctx, 'Central Mass (τ = 0)', sunX, sunY + 22, '#B45309');
      drawTag(ctx, `Perihelion (v_p = ${formatNum(kep.vPerihelionFactor, 2)} v₀)`, sunX + rPeri * scale - 22, sunY - 26, '#B91C1C');
      drawTag(ctx, `Aphelion (v_a = ${formatNum(kep.vAphelionFactor, 2)} v₀)`, sunX - rAph * scale + 28, sunY - 26, '#1D4ED8');
      drawTag(
        ctx,
        `e = ${formatNum(e, 2)}  |  r_p v_p = r_a v_a  |  v_p / v_a = ${formatNum(kep.speedRatioVpOverVa, 2)}`,
        W / 2,
        22,
        '#0F172A',
      );
    }
  }, [
    mode,
    tNow,
    leverRx,
    leverRy,
    forceMag,
    forceAngleDeg,
    particleSubMode,
    ptMass,
    ptY,
    ptVx,
    shiftOx,
    shiftOy,
    orbMass,
    orbRadius,
    orbVCm,
    orbOmegaSpin,
    impShape,
    impInertia,
    impOmega0,
    impPeakTorque,
    impDuration,
    appSubMode,
    skaterR1,
    skaterR2,
    skaterOmega1,
    bulletMass,
    bulletSpeed,
    bulletImpactD,
    rodMass,
    pivotAtCenter,
    orbitEccentricity,
    showGrid,
    showAxisLabels,
    showLabels,
    showComponents,
    zoom,
    size,
  ]);

  return (
    <div ref={containerRef} className="w-full h-[460px] sm:h-[490px]">
      <canvas
        ref={canvasRef}
        data-testid="torque-angular-canvas"
        aria-label={ariaLabel}
        role="img"
        className="w-full h-full block rounded-lg"
      />
    </div>
  );
}
