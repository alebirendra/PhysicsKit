import { useEffect, useRef } from 'react';
import type { DisplayOptionsState } from '../../components/simulation/SimulationWorkspace';
import {
  sampleFoucaultRosette,
  sampleRotatingPlatformTrajectory,
  solveRotatingFrameKinematics,
  solveRotatingPlatformMotion,
  solveTerrestrialCoriolisAndFoucault,
  solveTranslatingAccelFrame,
} from '../../services/physics/acceleratingFramesMath';

export type AcceleratingFramesCanvasMode =
  | 'af-translating-elevator'
  | 'af-rotating-frame-kinematics'
  | 'af-platform-puck-fictitious'
  | 'af-earth-foucault-cyclone';

export type EarthFocusMode = 'foucault' | 'falling' | 'cyclone';

interface AcceleratingFramesCanvasProps {
  mode: AcceleratingFramesCanvasMode;
  timeS: number;
  displayOptions: DisplayOptionsState;
  // Translating / accelerating elevator + plumb bob
  massKg: number;
  a0xMS2: number;
  a0yMS2: number;
  // Rotating kinematics
  omegaRadS: number;
  alphaRadS2: number;
  radiusM: number;
  vRelMagMS: number;
  vRelAngleDeg: number;
  // Turntable puck motion
  vRad0MS: number;
  vTan0MS: number;
  muStatic: number;
  // Earth applications
  earthFocus: EarthFocusMode;
  latitudeDeg: number;
  dropHeightM: number;
  pendulumLengthM: number;
  pressureGradPaPerM: number;
}

function drawArrow(
  ctx: CanvasRenderingContext2D,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  color: string,
  width = 2.4,
  dashed = false,
) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy);
  if (len < 2) return;
  const ang = Math.atan2(dy, dx);
  const head = Math.min(10, Math.max(6, len * 0.25));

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
  ctx.lineTo(x2 - head * Math.cos(ang - 0.42), y2 - head * Math.sin(ang - 0.42));
  ctx.lineTo(x2 - head * Math.cos(ang + 0.42), y2 - head * Math.sin(ang + 0.42));
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export function AcceleratingFramesCanvas(props: AcceleratingFramesCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(320, rect.width || 560);
    const h = Math.max(280, rect.height || 380);
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    }

    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, w, h);

    // Subtle background & grid
    ctx.fillStyle = '#F8FAFC';
    ctx.fillRect(0, 0, w, h);
    if (props.displayOptions.showGrid) {
      ctx.strokeStyle = '#E2E8F0';
      ctx.lineWidth = 1;
      for (let x = 24; x < w; x += 28) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      for (let y = 24; y < h; y += 28) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }
    }

    const padX = 24;
    ctx.font = '600 11.5px Inter, system-ui, sans-serif';

    if (props.mode === 'af-translating-elevator') {
      const res = solveTranslatingAccelFrame({
        massKg: props.massKg,
        a0xMS2: props.a0xMS2,
        a0yMS2: props.a0yMS2,
      });

      ctx.fillStyle = '#0F172A';
      ctx.fillText('Accelerating Cabin · g_eff = g − a₀', padX, 24);

      const cabW = Math.min(260, w * 0.56);
      const cabH = Math.min(210, h * 0.58);
      const cx = w * 0.5;
      const cy = h * 0.54;
      const cabX = cx - cabW / 2;
      const cabY = cy - cabH / 2;

      // Elevator cable / motion guide
      ctx.strokeStyle = '#94A3B8';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(cx, 38);
      ctx.lineTo(cx, cabY);
      ctx.stroke();

      // Cabin frame
      ctx.fillStyle = '#FFFFFF';
      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.roundRect(cabX, cabY, cabW, cabH, 10);
      ctx.fill();
      ctx.stroke();

      // Frame acceleration vector outside cabin
      const aScale = 6;
      const axVec = props.a0xMS2 * aScale;
      const ayVec = -props.a0yMS2 * aScale;
      if (Math.hypot(axVec, ayVec) > 3) {
        drawArrow(ctx, cabX + cabW + 16, cy, cabX + cabW + 16 + axVec, cy + ayVec, '#DC2626', 2.6);
        if (props.displayOptions.showVectorLabels) {
          ctx.fillStyle = '#DC2626';
          ctx.fillText('a₀', Math.min(w - 28, cabX + cabW + 20 + axVec), cy + ayVec - 6);
        }
      }

      // Vertical reference inside cabin
      const anchorX = cx;
      const anchorY = cabY + 14;
      ctx.strokeStyle = '#CBD5E1';
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(anchorX, anchorY);
      ctx.lineTo(anchorX, cabY + cabH - 36);
      ctx.stroke();
      ctx.setLineDash([]);

      // Plumb bob tilted backward along -g_eff
      const cordLen = cabH * 0.44;
      const tiltRad = (res.plumbTiltDeg * Math.PI) / 180;
      const bobX = anchorX - cordLen * Math.sin(tiltRad);
      const bobY = anchorY + cordLen * Math.cos(tiltRad);

      if (res.isFreeFallWeightless) {
        // Bob floats gently near midpoint
        const floatY = anchorY + cordLen * 0.55 + Math.sin(props.timeS * 2.5) * 6;
        ctx.strokeStyle = '#94A3B8';
        ctx.setLineDash([3, 3]);
        ctx.beginPath();
        ctx.moveTo(anchorX, anchorY);
        ctx.lineTo(anchorX, floatY);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = '#2563EB';
        ctx.beginPath();
        ctx.arc(anchorX, floatY, 10, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#1D4ED8';
        ctx.fillText('Free-fall weightlessness (g_eff = 0)', padX, h - 18);
      } else {
        ctx.strokeStyle = '#1E293B';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(anchorX, anchorY);
        ctx.lineTo(bobX, bobY);
        ctx.stroke();
        ctx.fillStyle = '#2563EB';
        ctx.beginPath();
        ctx.arc(bobX, bobY, 10, 0, Math.PI * 2);
        ctx.fill();

        const fScale = 4.5;
        if (props.displayOptions.showComponents) {
          // Real mg downward
          drawArrow(ctx, bobX, bobY, bobX, bobY + 9.81 * fScale, '#0F172A', 2);
          // Fictitious -a0
          drawArrow(ctx, bobX, bobY, bobX - props.a0xMS2 * fScale, bobY + props.a0yMS2 * fScale, '#D97706', 2);
        }
        // Effective g_eff direction
        drawArrow(ctx, bobX, bobY, bobX + res.gEffX * fScale, bobY - res.gEffY * fScale, '#059669', 2.4);

        if (props.displayOptions.showVectorLabels) {
          ctx.fillStyle = '#059669';
          ctx.fillText('g_eff', bobX + res.gEffX * fScale + 6, bobY - res.gEffY * fScale);
          ctx.fillStyle = '#0F172A';
          ctx.fillText(`Tilt: ${res.plumbTiltDeg.toFixed(1)}°`, padX, h - 18);
        }
      }

      // Floor scale block on bottom right of cabin
      const scaleW = 74;
      const scaleH = 10;
      ctx.fillStyle = '#334155';
      ctx.fillRect(cx - scaleW / 2, cabY + cabH - scaleH - 4, scaleW, scaleH);
      ctx.fillStyle = '#1E40AF';
      ctx.fillText(`N = ${res.verticalScaleN.toFixed(0)} N`, cx + 44, cabY + cabH - 8);
    } else if (props.mode === 'af-rotating-frame-kinematics') {
      const phi = (props.vRelAngleDeg * Math.PI) / 180;
      const vRelVec = {
        x: props.vRelMagMS * Math.cos(phi),
        y: props.vRelMagMS * Math.sin(phi),
        z: 0,
      };
      const theta = (props.omegaRadS * props.timeS) % (Math.PI * 2);
      const rVec = { x: props.radiusM, y: 0, z: 0 };
      const kin = solveRotatingFrameKinematics({
        massKg: props.massKg,
        rM: rVec,
        vRelMS: vRelVec,
        omegaRadS: { x: 0, y: 0, z: props.omegaRadS },
        alphaRadS2: { x: 0, y: 0, z: props.alphaRadS2 },
      });

      ctx.fillStyle = '#0F172A';
      ctx.fillText('Rotating Frame Transport & Fictitious Forces', padX, 24);

      const cx = w * 0.48;
      const cy = h * 0.54;
      const diskR = Math.min(w, h) * 0.36;

      // Rotating disk
      ctx.fillStyle = '#EFF6FF';
      ctx.strokeStyle = '#93C5FD';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(cx, cy, diskR, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Reference radial spokes rotating visually
      for (let i = 0; i < 4; i += 1) {
        const ang = theta + (i * Math.PI) / 2;
        ctx.strokeStyle = i === 0 ? '#64748B' : '#CBD5E1';
        ctx.lineWidth = i === 0 ? 1.8 : 1;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + diskR * Math.cos(ang), cy - diskR * Math.sin(ang));
        ctx.stroke();
      }

      // Particle placed on rotating +e1 axis (horizontally right in frame coords, or spun with theta)
      const rNorm = Math.min(0.85, Math.max(0.2, props.radiusM / 5));
      const px = cx + diskR * rNorm;
      const py = cy;

      ctx.fillStyle = '#0F172A';
      ctx.beginPath();
      ctx.arc(px, py, 6.5, 0, Math.PI * 2);
      ctx.fill();

      // Scale accelerations cleanly so vectors remain visible inside viewport
      const maxVec = Math.max(
        1,
        Math.hypot(kin.centrifugalAccelMS2.x, kin.centrifugalAccelMS2.y),
        Math.hypot(kin.coriolisAccelMS2.x, kin.coriolisAccelMS2.y),
        Math.hypot(kin.eulerAccelMS2.x, kin.eulerAccelMS2.y),
      );
      const aScale = Math.min(70 / maxVec, 4.5);
      const vScale = 8;

      // Relative velocity v_R
      drawArrow(ctx, px, py, px + vRelVec.x * vScale, py - vRelVec.y * vScale, '#059669', 2.4);
      // Centrifugal accel
      drawArrow(
        ctx,
        px,
        py,
        px + kin.centrifugalAccelMS2.x * aScale,
        py - kin.centrifugalAccelMS2.y * aScale,
        '#2563EB',
        2.6,
      );
      // Coriolis accel
      drawArrow(
        ctx,
        px,
        py,
        px + kin.coriolisAccelMS2.x * aScale,
        py - kin.coriolisAccelMS2.y * aScale,
        '#DC2626',
        2.6,
      );
      // Euler accel
      drawArrow(
        ctx,
        px,
        py,
        px + kin.eulerAccelMS2.x * aScale,
        py - kin.eulerAccelMS2.y * aScale,
        '#D97706',
        2.5,
      );

      if (props.displayOptions.showVectorLabels) {
        ctx.fillStyle = '#059669';
        ctx.fillText('v_R', px + vRelVec.x * vScale + 5, py - vRelVec.y * vScale);
        ctx.fillStyle = '#2563EB';
        ctx.fillText('a_cf', px + kin.centrifugalAccelMS2.x * aScale + 4, py - kin.centrifugalAccelMS2.y * aScale + 12);
        ctx.fillStyle = '#DC2626';
        ctx.fillText('a_cor', px + kin.coriolisAccelMS2.x * aScale + 4, py - kin.coriolisAccelMS2.y * aScale - 6);
        if (Math.abs(props.alphaRadS2) > 0.05) {
          ctx.fillStyle = '#D97706';
          ctx.fillText('a_Euler', px + kin.eulerAccelMS2.x * aScale + 4, py - kin.eulerAccelMS2.y * aScale + 12);
        }
      }

      // Legend bottom
      ctx.fillStyle = '#334155';
      ctx.fillText(`v_R (green) · a_cf (blue) · a_cor (red) · a_Euler (amber)`, padX, h - 16);
    } else if (props.mode === 'af-platform-puck-fictitious') {
      const tLoop = props.timeS % 2.4;
      const traj = sampleRotatingPlatformTrajectory(
        {
          massKg: props.massKg,
          omegaRadS: props.omegaRadS,
          r0M: props.radiusM,
          vRad0MS: props.vRad0MS,
          vTan0MS: props.vTan0MS,
          muStatic: props.muStatic,
        },
        2.4,
        75,
      );
      const cur = solveRotatingPlatformMotion({
        massKg: props.massKg,
        omegaRadS: props.omegaRadS,
        r0M: props.radiusM,
        vRad0MS: props.vRad0MS,
        vTan0MS: props.vTan0MS,
        muStatic: props.muStatic,
        tS: tLoop,
      });

      ctx.fillStyle = '#0F172A';
      ctx.fillText('Free Puck: Inertial vs. Rotating Deck', padX, 24);

      const diskR = Math.min(w * 0.21, h * 0.34);
      const leftCx = w * 0.27;
      const rightCx = w * 0.73;
      const cy = h * 0.54;

      const maxExtent = Math.max(
        4,
        ...traj.map((p) => Math.max(Math.hypot(p.xInertialM, p.yInertialM), Math.hypot(p.xRotM, p.yRotM))),
      );
      const scale = (diskR * 0.88) / maxExtent;

      // Left disk: Inertial Frame
      ctx.fillStyle = '#FFFFFF';
      ctx.strokeStyle = '#94A3B8';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.arc(leftCx, cy, diskR, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Rotating spoke on left disk to illustrate deck spinning under inertial puck
      const deckAng = props.omegaRadS * tLoop;
      ctx.strokeStyle = '#CBD5E1';
      ctx.beginPath();
      ctx.moveTo(leftCx, cy);
      ctx.lineTo(leftCx + diskR * Math.cos(deckAng), cy - diskR * Math.sin(deckAng));
      ctx.stroke();

      // Straight inertial trajectory
      ctx.strokeStyle = '#2563EB';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      traj.forEach((p, idx) => {
        const sx = leftCx + p.xInertialM * scale;
        const sy = cy - p.yInertialM * scale;
        if (idx === 0) ctx.moveTo(sx, sy);
        else ctx.lineTo(sx, sy);
      });
      ctx.stroke();

      ctx.fillStyle = '#2563EB';
      ctx.beginPath();
      ctx.arc(leftCx + cur.point.xInertialM * scale, cy - cur.point.yInertialM * scale, 5.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#1E40AF';
      ctx.fillText('Inertial (Straight)', leftCx - 48, cy + diskR + 22);

      // Right disk: Rotating Frame
      ctx.fillStyle = '#EFF6FF';
      ctx.strokeStyle = '#3B82F6';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.arc(rightCx, cy, diskR, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Fixed deck crosshairs
      ctx.strokeStyle = '#CBD5E1';
      ctx.beginPath();
      ctx.moveTo(rightCx - diskR, cy);
      ctx.lineTo(rightCx + diskR, cy);
      ctx.moveTo(rightCx, cy - diskR);
      ctx.lineTo(rightCx, cy + diskR);
      ctx.stroke();

      // Curved Coriolis path
      ctx.strokeStyle = '#DC2626';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      traj.forEach((p, idx) => {
        const sx = rightCx + p.xRotM * scale;
        const sy = cy - p.yRotM * scale;
        if (idx === 0) ctx.moveTo(sx, sy);
        else ctx.lineTo(sx, sy);
      });
      ctx.stroke();

      const rx = rightCx + cur.point.xRotM * scale;
      const ry = cy - cur.point.yRotM * scale;
      ctx.fillStyle = '#DC2626';
      ctx.beginPath();
      ctx.arc(rx, ry, 5.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#B91C1C';
      ctx.fillText('Rotating (Curved)', rightCx - 46, cy + diskR + 22);

      // Coin slip warning banner top-right
      ctx.fillStyle = cur.coinSlips ? '#B91C1C' : '#047857';
      ctx.fillText(
        cur.coinSlips
          ? `Coin slips (ω > ${cur.slipCriticalOmegaRadS.toFixed(2)} rad/s)`
          : `Coin holds (ω_crit = ${cur.slipCriticalOmegaRadS.toFixed(2)} rad/s)`,
        padX,
        h - 16,
      );
    } else if (props.mode === 'af-earth-foucault-cyclone') {
      const earth = solveTerrestrialCoriolisAndFoucault({
        latitudeDeg: props.latitudeDeg,
        dropHeightM: props.dropHeightM,
        pendulumLengthM: props.pendulumLengthM,
        pressureGradientPaPerM: props.pressureGradPaPerM,
      });

      if (props.earthFocus === 'foucault') {
        ctx.fillStyle = '#0F172A';
        ctx.fillText(`Foucault Rosette · Lat ${props.latitudeDeg.toFixed(0)}°`, padX, 24);

        const cx = w * 0.5;
        const cy = h * 0.54;
        const R = Math.min(w, h) * 0.34;

        ctx.fillStyle = '#FFFFFF';
        ctx.strokeStyle = '#CBD5E1';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(cx, cy, R, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Compass marks
        ctx.fillStyle = '#64748B';
        ctx.fillText('N', cx - 4, cy - R - 8);
        ctx.fillText('S', cx - 4, cy + R + 16);
        ctx.fillText('E', cx + R + 8, cy + 4);
        ctx.fillText('W', cx - R - 18, cy + 4);

        // Exaggerated visual rosette so precession is immediately visible in real time
        const hrsWindow = 10;
        const boost = 18;
        const pts = sampleFoucaultRosette(
          props.latitudeDeg,
          props.pendulumLengthM,
          R * 0.88,
          hrsWindow,
          200,
          boost,
        );
        ctx.strokeStyle = '#93C5FD';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        pts.forEach((p, idx) => {
          const px = cx + p.xEastM;
          const py = cy - p.yNorthM;
          if (idx === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        });
        ctx.stroke();

        // Active swing plane vector
        const phi = earth.foucaultPrecessionRadS * (props.timeS * 4000);
        const bobSwing = Math.cos(props.timeS * 3.2) * R * 0.88;
        const bx = cx + bobSwing * Math.cos(phi);
        const by = cy - bobSwing * Math.sin(phi);

        ctx.strokeStyle = '#DC2626';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(cx - R * 0.88 * Math.cos(phi), cy + R * 0.88 * Math.sin(phi));
        ctx.lineTo(cx + R * 0.88 * Math.cos(phi), cy - R * 0.88 * Math.sin(phi));
        ctx.stroke();

        ctx.fillStyle = '#DC2626';
        ctx.beginPath();
        ctx.arc(bx, by, 6.5, 0, Math.PI * 2);
        ctx.fill();

        const senseText =
          Math.abs(props.latitudeDeg) < 0.5
            ? 'No horizontal precession at Equator'
            : props.latitudeDeg > 0
              ? 'Clockwise precession (NH)'
              : 'Counterclockwise precession (SH)';
        ctx.fillStyle = '#1E40AF';
        ctx.fillText(senseText, padX, h - 16);
      } else if (props.earthFocus === 'falling') {
        ctx.fillStyle = '#0F172A';
        ctx.fillText(`Falling Deflection · h = ${props.dropHeightM.toFixed(0)} m`, padX, 24);

        const topY = 52;
        const floorY = h - 48;
        const plumbX = w * 0.42;

        // Tower silhouette
        ctx.fillStyle = '#E2E8F0';
        ctx.strokeStyle = '#64748B';
        ctx.lineWidth = 1.6;
        ctx.fillRect(plumbX - 46, topY, 26, floorY - topY);
        ctx.strokeRect(plumbX - 46, topY, 26, floorY - topY);

        // Ground
        ctx.strokeStyle = '#334155';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(padX, floorY);
        ctx.lineTo(w - padX, floorY);
        ctx.stroke();

        // Plumb vertical dashed line
        ctx.strokeStyle = '#94A3B8';
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.moveTo(plumbX, topY);
        ctx.lineTo(plumbX, floorY);
        ctx.stroke();
        ctx.setLineDash([]);

        // Exaggerated eastward cubic-in-t curve
        const maxVisualShift = Math.min(110, 12 + earth.fallingEastDeflectionM * 1800);
        ctx.strokeStyle = '#DC2626';
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        for (let i = 0; i <= 40; i += 1) {
          const u = i / 40; // normalized time t / t_fall
          const y = topY + u * u * (floorY - topY);
          const x = plumbX + u * u * u * maxVisualShift;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();

        const uAnim = (props.timeS * 0.45) % 1;
        const animX = plumbX + uAnim * uAnim * uAnim * maxVisualShift;
        const animY = topY + uAnim * uAnim * (floorY - topY);
        ctx.fillStyle = '#DC2626';
        ctx.beginPath();
        ctx.arc(animX, animY, 6, 0, Math.PI * 2);
        ctx.fill();

        drawArrow(ctx, plumbX + 10, (topY + floorY) * 0.5, plumbX + 68, (topY + floorY) * 0.5, '#2563EB', 2.2);
        ctx.fillStyle = '#2563EB';
        ctx.fillText('Eastward Coriolis F_cor', plumbX + 74, (topY + floorY) * 0.5 + 4);
        ctx.fillStyle = '#B91C1C';
        ctx.fillText(
          `Δx_east = ${(earth.fallingEastDeflectionM * 100).toFixed(2)} cm`,
          padX,
          h - 18,
        );
      } else {
        // Cyclone geostrophic circulation
        ctx.fillStyle = '#0F172A';
        ctx.fillText(`Low-Pressure Cyclone · Lat ${props.latitudeDeg.toFixed(0)}°`, padX, 24);

        const cx = w * 0.5;
        const cy = h * 0.54;
        const maxR = Math.min(w, h) * 0.36;

        [0.35, 0.65, 0.95].forEach((frac) => {
          ctx.strokeStyle = '#CBD5E1';
          ctx.lineWidth = 1.4;
          ctx.setLineDash([4, 4]);
          ctx.beginPath();
          ctx.arc(cx, cy, maxR * frac, 0, Math.PI * 2);
          ctx.stroke();
          ctx.setLineDash([]);
        });

        ctx.fillStyle = '#DBEAFE';
        ctx.strokeStyle = '#2563EB';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(cx, cy, 18, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#1D4ED8';
        ctx.fillText('L', cx - 4, cy + 4);

        const dirSign = Math.abs(props.latitudeDeg) < 0.5 ? 0 : props.latitudeDeg > 0 ? 1 : -1;
        // Draw orbiting geostrophic wind parcels
        const numParcels = 8;
        for (let i = 0; i < numParcels; i += 1) {
          const rRing = i % 2 === 0 ? maxR * 0.55 : maxR * 0.82;
          const baseAng = (i / numParcels) * Math.PI * 2;
          const ang = baseAng + dirSign * props.timeS * 1.1;
          const px = cx + rRing * Math.cos(ang);
          const py = cy - rRing * Math.sin(ang);
          const vx = dirSign === 0 ? -Math.cos(ang) * 18 : -dirSign * Math.sin(ang) * 24;
          const vy = dirSign === 0 ? Math.sin(ang) * 18 : -dirSign * Math.cos(ang) * 24;
          drawArrow(ctx, px, py, px + vx, py + vy, '#2563EB', 2.2);
        }

        // Force balance annotation on right parcel
        if (dirSign !== 0) {
          const px = cx + maxR * 0.65;
          const py = cy;
          drawArrow(ctx, px, py, px - 34, py, '#059669', 2.2);
          drawArrow(ctx, px, py, px + 34, py, '#DC2626', 2.2);
          ctx.fillStyle = '#059669';
          ctx.fillText('−∇P', px - 42, py - 10);
          ctx.fillStyle = '#DC2626';
          ctx.fillText('F_cor', px + 14, py - 10);
        }

        ctx.fillStyle = '#1E40AF';
        ctx.fillText(
          dirSign === 0
            ? 'Equator (f = 0): direct radial inflow'
            : dirSign > 0
              ? 'Northern Hemisphere: CCW Cyclone'
              : 'Southern Hemisphere: CW Cyclone',
          padX,
          h - 16,
        );
      }
    }

    ctx.restore();
  }, [props]);

  return (
    <canvas
      ref={canvasRef}
      data-testid="af-canvas"
      className="w-full h-[360px] sm:h-[400px] block rounded-lg border border-slate-200 bg-slate-50"
      aria-label="Dynamics in Accelerating Frames interactive physics canvas"
    />
  );
}
