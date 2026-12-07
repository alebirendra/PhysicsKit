import { useEffect, useRef, useState } from 'react';
import type { DisplayOptionsState } from '../../components/simulation/SimulationWorkspace';
import {
  simulateRollingSlipTransition,
  simulateSignoriniFriction,
  solveEccentricImpact,
  solveSimultaneousImpacts,
  type RestitutionLaw,
  type RollingSlipInput,
} from '../../services/physics/contactImpactMath';

export type ContactImpactCanvasMode =
  | 'cim-unilateral-friction'
  | 'cim-impulse-restitution'
  | 'cim-simultaneous-cradle'
  | 'cim-rolling-slip-contact';

export interface ContactImpactCanvasProps {
  mode: ContactImpactCanvasMode;
  timeS: number;
  displayOptions: DisplayOptionsState;
  // 1. Unilateral & Friction
  inclineDeg: number;
  muStatic: number;
  muKinetic: number;
  externalTangentialForce: number;
  initialGap: number;
  // 2. Impulse & Restitution
  impactOffset: number;
  restitutionLaw: RestitutionLaw;
  restitutionE: number;
  impactMu: number;
  impactOmega0: number;
  // 3. Simultaneous Cradle
  sphereCount: number;
  movingCount: number;
  cradleRestitution: number;
  solverMode: 'simultaneous-lcp' | 'sequential-pairwise';
  // 4. Rolling & Slipping
  rollingShape: RollingSlipInput['shape'];
  rollingV0: number;
  rollingOmega0: number;
  rollingMu: number;
}

function drawGrid(ctx: CanvasRenderingContext2D, w: number, h: number, step = 36) {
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

function drawArrow2D(
  ctx: CanvasRenderingContext2D,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  color: string,
  lineWidth = 2.2,
) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy);
  if (len < 3) return;
  const ux = dx / len;
  const uy = dy / len;
  const head = Math.min(8, Math.max(5, len * 0.22));
  ctx.save();
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = lineWidth;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x2, y2);
  ctx.lineTo(x2 - head * (ux + 0.42 * uy), y2 - head * (uy - 0.42 * ux));
  ctx.lineTo(x2 - head * (ux - 0.42 * uy), y2 - head * (uy + 0.42 * ux));
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export function ContactImpactCanvas(props: ContactImpactCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [size, setSize] = useState({ width: 760, height: 430 });

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const ro = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = Math.max(360, Math.round(entry.contentRect.width));
        const h = Math.max(350, Math.min(470, Math.round(w * 0.55)));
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
    canvas.width = Math.round(size.width * dpr);
    canvas.height = Math.round(size.height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const w = size.width;
    const h = size.height;
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = '#F8FAFC';
    ctx.fillRect(0, 0, w, h);

    if (props.displayOptions.showGrid) {
      drawGrid(ctx, w, h, 36);
    }

    const pad = 16;
    const gap = 14;
    const leftW = Math.round((w - 2 * pad - gap) * 0.53);
    const rightX = pad + leftW + gap;
    const rightW = w - pad - rightX;
    const cardH = h - 2 * pad;

    // ------------------------------------------------------------------
    // 1. UNILATERAL CONSTRAINTS & COULOMB FRICTION CONE
    // ------------------------------------------------------------------
    if (props.mode === 'cim-unilateral-friction') {
      const sim = simulateSignoriniFriction({
        mass: 2.0,
        gravity: 9.81,
        inclineDeg: props.inclineDeg,
        externalTangentialForce: props.externalTangentialForce,
        muStatic: props.muStatic,
        muKinetic: props.muKinetic,
        initialGap: props.initialGap,
        initialVelN: 0,
        initialVelT: 0,
        complianceStiffness: 4000,
        totalTime: 2.2,
      });

      drawCard(ctx, pad, pad, leftW, cardH);
      drawCard(ctx, rightX, pad, rightW, cardH);

      ctx.fillStyle = '#0F172A';
      ctx.font = 'bold 11.5px sans-serif';
      ctx.fillText('Unilateral Ramp Contact & Normal/Friction Vectors', pad + 12, pad + 21, leftW - 24);
      ctx.fillText('Coulomb Friction Cone & Signorini State', rightX + 12, pad + 21, rightW - 24);

      const frac = ((props.timeS * 0.35) % 1 + 1) % 1;
      const idx = Math.min(sim.samples.length - 1, Math.floor(frac * (sim.samples.length - 1)));
      const cur = sim.samples[idx] ?? sim.samples[0];

      // Draw inclined plane in left card
      const cx = pad + leftW * 0.5;
      const cy = pad + cardH * 0.58;
      const theta = (props.inclineDeg * Math.PI) / 180;
      const rampLen = Math.min(leftW, cardH) * 0.68;

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(theta);
      // Ramp surface
      ctx.fillStyle = '#E2E8F0';
      ctx.strokeStyle = '#64748B';
      ctx.lineWidth = 1.6;
      ctx.fillRect(-rampLen * 0.55, 0, rampLen * 1.1, 14);
      ctx.strokeRect(-rampLen * 0.55, 0, rampLen * 1.1, 14);

      // Block displaced tangentially and separated vertically by gap
      const slidePx = Math.max(-rampLen * 0.32, Math.min(rampLen * 0.36, (cur.posT % 1.4) * 42));
      const gapPx = Math.min(64, cur.gap * 95);
      const bx = slidePx;
      const by = -gapPx;

      ctx.fillStyle = cur.regime === 'separated' ? '#FEF3C7' : cur.regime === 'stick' ? '#D1FAE5' : '#FEE2E2';
      ctx.strokeStyle = cur.regime === 'separated' ? '#D97706' : cur.regime === 'stick' ? '#059669' : '#DC2626';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(bx - 24, by - 32, 48, 32, 5);
      ctx.fill();
      ctx.stroke();

      // Gap dashed bracket
      if (gapPx > 2) {
        ctx.strokeStyle = '#D97706';
        ctx.setLineDash([3, 3]);
        ctx.beginPath();
        ctx.moveTo(bx, 0);
        ctx.lineTo(bx, by);
        ctx.stroke();
        ctx.setLineDash([]);
      }

      // Normal & Friction arrows
      if (cur.normalForce > 0.1) {
        const nLen = Math.min(68, 22 + cur.normalForce * 1.8);
        drawArrow2D(ctx, bx, by, bx, by - nLen, '#2563EB', 2.4);
        if (props.displayOptions.showVectorLabels) {
          ctx.fillStyle = '#2563EB';
          ctx.font = 'bold 10px sans-serif';
          ctx.fillText('λ_n', bx + 6, by - nLen + 8);
        }
      }
      if (Math.abs(cur.frictionForce) > 0.1) {
        const fLen = Math.sign(cur.frictionForce) * Math.min(54, 16 + Math.abs(cur.frictionForce) * 2.2);
        drawArrow2D(ctx, bx, by - 3, bx + fLen, by - 3, '#DC2626', 2.2);
        if (props.displayOptions.showVectorLabels) {
          ctx.fillStyle = '#DC2626';
          ctx.font = 'bold 10px sans-serif';
          ctx.fillText('λ_t', bx + fLen + (fLen > 0 ? 4 : -22), by - 8);
        }
      }
      ctx.restore();

      ctx.fillStyle = cur.regime === 'stick' ? '#047857' : cur.regime === 'slip' ? '#B91C1C' : '#B45309';
      ctx.font = 'bold 10.5px sans-serif';
      ctx.fillText(
        cur.regime === 'separated'
          ? `Flight Phase: g_n = ${cur.gap.toFixed(3)} m, λ_n = 0`
          : cur.regime === 'stick'
            ? `Active Stick: g_n = 0, |λ_t| ≤ μ_s λ_n (v_t = 0)`
            : `Kinetic Slip: v_t = ${cur.velT.toFixed(2)} m/s, λ_t = ±μ_k λ_n`,
        pad + 14,
        pad + cardH - 14,
        leftW - 28,
      );

      // Right Card: Coulomb Cone in (lambda_t, lambda_n) space
      const cxR = rightX + rightW * 0.5;
      const baseYR = pad + cardH - 72;
      const topYR = pad + 48;
      const coneH = baseYR - topYR;
      const maxLoad = Math.max(25, sim.steadyNormalForce * 1.35);
      const maxTan = maxLoad * Math.max(0.85, props.muStatic * 1.35);
      const scaleN = coneH / maxLoad;
      const scaleT = (rightW * 0.38) / maxTan;

      const xConeEdge = props.muStatic * maxLoad * scaleT;
      ctx.fillStyle = 'rgba(37, 99, 235, 0.08)';
      ctx.strokeStyle = '#2563EB';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(cxR, baseYR);
      ctx.lineTo(cxR - xConeEdge, topYR);
      ctx.lineTo(cxR + xConeEdge, topYR);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Axes
      ctx.strokeStyle = '#94A3B8';
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.moveTo(rightX + 24, baseYR);
      ctx.lineTo(rightX + rightW - 24, baseYR);
      ctx.moveTo(cxR, baseYR);
      ctx.lineTo(cxR, topYR - 8);
      ctx.stroke();

      // Current contact force dot in cone
      const pxF = cxR + cur.frictionForce * scaleT;
      const pyF = baseYR - cur.normalForce * scaleN;
      ctx.fillStyle = cur.regime === 'stick' ? '#059669' : '#DC2626';
      ctx.beginPath();
      ctx.arc(pxF, pyF, 5.2, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#1D4ED8';
      ctx.font = 'bold 10px sans-serif';
      ctx.fillText('Stick Cone |λ_t| ≤ μ_s λ_n', cxR - 58, topYR + 16);

      ctx.fillStyle = '#334155';
      ctx.font = '10.5px sans-serif';
      ctx.fillText(
        `max(g_n λ_n) = ${sim.complementarityProductMax.toExponential(1)} | θ_crit = ${sim.criticalAngleDeg.toFixed(1)}°`,
        rightX + 14,
        pad + cardH - 36,
        rightW - 28,
      );
      ctx.fillText(
        `λ_n = ${cur.normalForce.toFixed(1)} N | f_drive = ${sim.requiredTangentialForce.toFixed(1)} N | cap = ${sim.maxFrictionStatic.toFixed(1)} N`,
        rightX + 14,
        pad + cardH - 16,
        rightW - 28,
      );
      return;
    }

    // ------------------------------------------------------------------
    // 2. ECCENTRIC RIGID-BODY IMPULSE & RESTITUTION LAWS
    // ------------------------------------------------------------------
    if (props.mode === 'cim-impulse-restitution') {
      const m = 2.0;
      const I = 0.25;
      const imp = solveEccentricImpact({
        mass: m,
        inertia: I,
        impactOffset: props.impactOffset,
        muFriction: props.impactMu,
        restitution: props.restitutionE,
        law: props.restitutionLaw,
        vnPre: -4.0,
        vtPre: 0.4,
        omegaPre: props.impactOmega0,
      });

      drawCard(ctx, pad, pad, leftW, cardH);
      drawCard(ctx, rightX, pad, rightW, cardH);

      ctx.fillStyle = '#0F172A';
      ctx.font = 'bold 11.5px sans-serif';
      ctx.fillText('2D Eccentric Rigid Body Impact', pad + 12, pad + 21, leftW - 24);
      ctx.fillText(`Darboux–Keller v_n(P_n) [${props.restitutionLaw.toUpperCase()}]`, rightX + 12, pad + 21, rightW - 24);

      const cx = pad + leftW * 0.5;
      const groundY = pad + cardH * 0.72;
      const cycle = ((props.timeS * 0.55) % 1 + 1) % 1; // 0..0.45 approach, 0.45..0.55 impact, 0.55..1 rebound
      const sPhase = cycle < 0.48 ? -(0.48 - cycle) / 0.48 : (cycle - 0.48) / 0.52;
      const isPost = cycle >= 0.48;

      // Ground line
      ctx.strokeStyle = '#475569';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(pad + 24, groundY);
      ctx.lineTo(pad + leftW - 24, groundY);
      ctx.stroke();

      // Contact peg triangle
      const pegX = cx + props.impactOffset * 120;
      ctx.fillStyle = '#CBD5E1';
      ctx.strokeStyle = '#475569';
      ctx.beginPath();
      ctx.moveTo(pegX, groundY - 26);
      ctx.lineTo(pegX - 10, groundY);
      ctx.lineTo(pegX + 10, groundY);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Rigid bar body position and tilt
      const hLift = isPost
        ? Math.max(0, imp.vnPost * sPhase * 12)
        : Math.max(0, -sPhase * 42);
      const tilt = isPost
        ? Math.max(-0.48, Math.min(0.48, imp.omegaPost * sPhase * 0.09))
        : Math.max(-0.25, Math.min(0.25, props.impactOmega0 * sPhase * 0.05));
      const cmX = cx + (isPost ? Math.max(-40, Math.min(40, imp.vtPost * sPhase * 6)) : 0);
      const cmY = groundY - 38 - hLift;

      ctx.save();
      ctx.translate(cmX, cmY);
      ctx.rotate(-tilt);
      ctx.fillStyle = '#DBEAFE';
      ctx.strokeStyle = '#2563EB';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(-72, -11, 144, 22, 5);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#0F172A';
      ctx.beginPath();
      ctx.arc(0, 0, 3.8, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Impulse vector at peg when near impact
      if (cycle > 0.42 && cycle < 0.65) {
        drawArrow2D(ctx, pegX, groundY - 26, pegX + Math.max(-35, Math.min(35, imp.tangentialImpulse * 8)), groundY - 76, '#DC2626', 2.6);
        if (props.displayOptions.showVectorLabels) {
          ctx.fillStyle = '#DC2626';
          ctx.font = 'bold 10px sans-serif';
          ctx.fillText('P = (P_t, P_n)', pegX + 8, groundY - 68);
        }
      }

      // Lever arm marker
      ctx.strokeStyle = '#059669';
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(cx, groundY + 14);
      ctx.lineTo(pegX, groundY + 14);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = '#047857';
      ctx.font = 'bold 10px sans-serif';
      ctx.fillText(`d = ${props.impactOffset.toFixed(2)} m | m_eff = ${imp.effectiveNormalMass.toFixed(2)} kg`, pad + 14, pad + cardH - 14, leftW - 28);

      // Right card: v_n vs P_n impulse-work diagram
      const rx = rightX + 40;
      const ry = pad + 42;
      const rw = rightW - 56;
      const rh = cardH - 120;
      const midY = ry + rh * 0.52;

      const maxPn = Math.max(0.5, imp.normalImpulseTotal * 1.12);
      const maxVn = Math.max(4.5, Math.abs(imp.vnPost) * 1.25);

      ctx.strokeStyle = '#94A3B8';
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.moveTo(rx, ry);
      ctx.lineTo(rx, ry + rh);
      ctx.moveTo(rx, midY);
      ctx.lineTo(rx + rw, midY);
      ctx.stroke();

      // Shade compression work and restitution work areas
      const toPx = (pn: number) => rx + (pn / maxPn) * rw;
      const toPy = (vn: number) => midY - (vn / maxVn) * (rh * 0.45);

      ctx.fillStyle = 'rgba(220, 38, 38, 0.14)';
      ctx.beginPath();
      ctx.moveTo(toPx(0), midY);
      imp.impulseTrajectory.forEach((pt) => {
        if (pt.pn <= imp.normalImpulseCompression + 1e-6) {
          ctx.lineTo(toPx(pt.pn), toPy(pt.vn));
        }
      });
      ctx.lineTo(toPx(imp.normalImpulseCompression), midY);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = 'rgba(16, 185, 129, 0.16)';
      ctx.beginPath();
      ctx.moveTo(toPx(imp.normalImpulseCompression), midY);
      imp.impulseTrajectory.forEach((pt) => {
        if (pt.pn >= imp.normalImpulseCompression - 1e-6) {
          ctx.lineTo(toPx(pt.pn), toPy(pt.vn));
        }
      });
      ctx.lineTo(toPx(imp.normalImpulseTotal), midY);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = '#2563EB';
      ctx.lineWidth = 2.3;
      ctx.beginPath();
      imp.impulseTrajectory.forEach((pt, idxT) => {
        const px = toPx(pt.pn);
        const py = toPy(pt.vn);
        if (idxT === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.stroke();

      ctx.fillStyle = '#B91C1C';
      ctx.font = 'bold 10px sans-serif';
      ctx.fillText('|W_c|', toPx(imp.normalImpulseCompression * 0.32), midY + 20);
      ctx.fillStyle = '#047857';
      ctx.fillText('W_r', toPx(imp.normalImpulseCompression + (imp.normalImpulseTotal - imp.normalImpulseCompression) * 0.42), midY - 14);

      ctx.fillStyle = imp.energyIncreaseViolation ? '#B91C1C' : '#334155';
      ctx.font = '10.5px sans-serif';
      ctx.fillText(
        `ΔKE = ${(-imp.energyDissipated).toFixed(2)} J (${imp.energyIncreaseViolation ? 'ENERGY VIOLATION!' : 'Passive ΔKE ≤ 0'})`,
        rightX + 14,
        pad + cardH - 36,
        rightW - 28,
      );
      ctx.fillText(
        `Slip: ${imp.tangentialRegime} | v_n⁺ = ${imp.vnPost.toFixed(2)} m/s | e_* = ${imp.strongeWorkRatio.toFixed(2)}`,
        rightX + 14,
        pad + cardH - 16,
        rightW - 28,
      );
      return;
    }

    // ------------------------------------------------------------------
    // 3. SIMULTANEOUS IMPACTS & NEWTON'S CRADLE (DELASSUS LCP VS WAVE)
    // ------------------------------------------------------------------
    if (props.mode === 'cim-simultaneous-cradle') {
      const sim = solveSimultaneousImpacts({
        sphereCount: props.sphereCount,
        mass: 1.0,
        movingCount: props.movingCount,
        vImpact: 3.0,
        restitution: props.cradleRestitution,
        solverMode: props.solverMode,
      });

      drawCard(ctx, pad, pad, leftW, cardH);
      drawCard(ctx, rightX, pad, rightW, cardH);

      ctx.fillStyle = '#0F172A';
      ctx.font = 'bold 11.5px sans-serif';
      ctx.fillText(
        props.solverMode === 'sequential-pairwise'
          ? 'Newton Cradle (Sequential Elastic Wave)'
          : 'Simultaneous Rigid Delassus LCP Solve',
        pad + 12,
        pad + 21,
        leftW - 24,
      );
      ctx.fillText('Post-Impact Velocity Distribution vᵢ⁺', rightX + 12, pad + 21, rightW - 24);

      // Animate t in [-0.7, +0.7]
      const cycle = ((props.timeS * 0.45) % 1 + 1) % 1;
      const tAnim = -0.65 + cycle * 1.3;
      const N = sim.postVelocities.length;
      const rPx = Math.min(20, (leftW - 90) / (N * 2.4));
      const spacingPx = rPx * 2.02;
      const cx = pad + leftW * 0.5;
      const topBarY = pad + 54;
      const ballY = pad + cardH * 0.62;
      const startX = cx - ((N - 1) * spacingPx) / 2;

      // Overhead support rail
      ctx.strokeStyle = '#64748B';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(pad + 32, topBarY);
      ctx.lineTo(pad + leftW - 32, topBarY);
      ctx.stroke();

      const preVel = Array.from({ length: N }, (_, i) => (i < props.movingCount ? 3.0 : 0));
      for (let i = 0; i < N; i++) {
        const restX = startX + i * spacingPx;
        const vel = tAnim < 0 ? preVel[i] : sim.postVelocities[i];
        const bx = restX + vel * tAnim * 26;

        ctx.strokeStyle = '#94A3B8';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(restX, topBarY);
        ctx.lineTo(bx, ballY);
        ctx.stroke();

        ctx.fillStyle = i < props.movingCount ? '#DBEAFE' : vel > 0.3 ? '#D1FAE5' : '#F1F5F9';
        ctx.strokeStyle = i < props.movingCount ? '#2563EB' : vel > 0.3 ? '#059669' : '#475569';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(bx, ballY, rPx, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#0F172A';
        ctx.font = 'bold 10px sans-serif';
        ctx.fillText(`${i + 1}`, bx - 3, ballY + 4);
      }

      ctx.fillStyle = '#0F172A';
      ctx.font = 'bold 10.5px sans-serif';
      ctx.fillText(
        `N = ${N} spheres | K = ${props.movingCount} incoming | Active rebounds: ${sim.reboundCount}`,
        pad + 14,
        pad + cardH - 14,
        leftW - 28,
      );

      // Right card: Bar chart of post velocities v_i^+
      const rx = rightX + 36;
      const ry = pad + 44;
      const rw = rightW - 54;
      const rh = cardH - 122;

      ctx.strokeStyle = '#94A3B8';
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.moveTo(rx, ry);
      ctx.lineTo(rx, ry + rh);
      ctx.lineTo(rx + rw, ry + rh);
      ctx.stroke();

      const maxV = Math.max(3.2, ...sim.postVelocities.map((v) => Math.abs(v)));
      const barSlot = rw / N;
      sim.postVelocities.forEach((v, i) => {
        const bh = (Math.max(0, v) / maxV) * (rh - 18);
        const bx = rx + i * barSlot + barSlot * 0.2;
        const bw = barSlot * 0.6;
        ctx.fillStyle = v > 0.2 ? '#2563EB' : '#CBD5E1';
        ctx.beginPath();
        ctx.roundRect(bx, ry + rh - bh, bw, Math.max(3, bh), [4, 4, 0, 0]);
        ctx.fill();
        ctx.fillStyle = '#334155';
        ctx.font = '10px sans-serif';
        ctx.fillText(`m${i + 1}`, bx + bw * 0.25, ry + rh + 14);
      });

      ctx.fillStyle = '#334155';
      ctx.font = '10.5px sans-serif';
      ctx.fillText(
        `Momentum Drift ΔP = ${sim.momentumError.toExponential(1)} | KE Retained = ${sim.energyRetentionPct.toFixed(1)}%`,
        rightX + 14,
        pad + cardH - 36,
        rightW - 28,
      );
      ctx.fillText(
        `LCP Complementarity Residual: ${sim.lcpComplementarityResidual.toExponential(1)}`,
        rightX + 14,
        pad + cardH - 16,
        rightW - 28,
      );
      return;
    }

    // ------------------------------------------------------------------
    // 4. ROLLING & SLIPPING CONTACT TRANSITION
    // ------------------------------------------------------------------
    const sim = simulateRollingSlipTransition({
      shape: props.rollingShape,
      mass: 1.5,
      radius: 0.25,
      v0: props.rollingV0,
      omega0: props.rollingOmega0,
      muKinetic: props.rollingMu,
    });

    drawCard(ctx, pad, pad, leftW, cardH);
    drawCard(ctx, rightX, pad, rightW, cardH);

    ctx.fillStyle = '#0F172A';
    ctx.font = 'bold 11.5px sans-serif';
    ctx.fillText('Rolling-to-Slipping Contact Kinematics', pad + 12, pad + 21, leftW - 24);
    ctx.fillText('Linear v(t) vs. Rim Speed Rω(t)', rightX + 12, pad + 21, rightW - 24);

    const frac = ((props.timeS * 0.28) % 1 + 1) % 1;
    const idx = Math.min(sim.samples.length - 1, Math.floor(frac * (sim.samples.length - 1)));
    const cur = sim.samples[idx] ?? sim.samples[0];

    const floorY = pad + cardH * 0.68;
    ctx.strokeStyle = '#475569';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(pad + 22, floorY);
    ctx.lineTo(pad + leftW - 22, floorY);
    ctx.stroke();

    const rPx = 42;
    const trackLen = leftW - 120;
    const maxPos = Math.max(1e-3, ...sim.samples.map((s) => Math.abs(s.x)));
    const wheelX = pad + 60 + ((cur.x % maxPos + maxPos) % maxPos) / maxPos * (trackLen * 0.85);
    const wheelY = floorY - rPx;

    ctx.save();
    ctx.translate(wheelX, wheelY);
    ctx.rotate(cur.theta);
    ctx.fillStyle = cur.isPureRolling ? '#D1FAE5' : '#DBEAFE';
    ctx.strokeStyle = cur.isPureRolling ? '#059669' : '#2563EB';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.arc(0, 0, rPx, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    // Spokes so spin is visibly clear
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 1.6;
    for (let k = 0; k < 4; k++) {
      const ang = (k * Math.PI) / 4;
      ctx.beginPath();
      ctx.moveTo(-rPx * Math.cos(ang), -rPx * Math.sin(ang));
      ctx.lineTo(rPx * Math.cos(ang), rPx * Math.sin(ang));
      ctx.stroke();
    }
    ctx.restore();

    // CM velocity arrow
    drawArrow2D(ctx, wheelX, wheelY, wheelX + Math.max(-50, Math.min(64, cur.v * 7)), wheelY, '#2563EB', 2.4);
    if (!cur.isPureRolling && Math.abs(cur.frictionForce) > 0.05) {
      const fArrow = Math.sign(cur.frictionForce) * 44;
      drawArrow2D(ctx, wheelX, floorY, wheelX + fArrow, floorY, '#DC2626', 2.6);
      if (props.displayOptions.showVectorLabels) {
        ctx.fillStyle = '#DC2626';
        ctx.font = 'bold 10px sans-serif';
        ctx.fillText('f_k', wheelX + fArrow + (fArrow > 0 ? 4 : -18), floorY + 14);
      }
    }

    ctx.fillStyle = cur.isPureRolling ? '#047857' : '#B91C1C';
    ctx.font = 'bold 10.5px sans-serif';
    ctx.fillText(
      cur.isPureRolling
        ? `Pure Rolling Locked (v_c = 0): v_f = ${cur.v.toFixed(2)} m/s`
        : `Slipping: v_c = v − Rω = ${cur.vContact.toFixed(2)} m/s`,
      pad + 14,
      pad + cardH - 14,
      leftW - 28,
    );

    // Right Card: v(t) and R*omega(t) plot
    const rx = rightX + 38;
    const ry = pad + 42;
    const rw = rightW - 54;
    const rh = cardH - 120;
    const R = 0.25;
    const vVals = sim.samples.flatMap((s) => [s.v, R * s.omega]);
    const vMin = Math.min(0, ...vVals) - 0.5;
    const vMax = Math.max(1, ...vVals) + 0.5;
    const toPx = (t: number) => rx + (t / Math.max(1e-3, sim.samples[sim.samples.length - 1].t)) * rw;
    const toPy = (val: number) => ry + rh - ((val - vMin) / Math.max(1e-3, vMax - vMin)) * (rh - 8);

    ctx.strokeStyle = '#94A3B8';
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(rx, ry);
    ctx.lineTo(rx, ry + rh);
    ctx.lineTo(rx + rw, ry + rh);
    ctx.stroke();

    // v(t) curve
    ctx.strokeStyle = '#2563EB';
    ctx.lineWidth = 2.3;
    ctx.beginPath();
    sim.samples.forEach((s, i) => {
      const px = toPx(s.t);
      const py = toPy(s.v);
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    });
    ctx.stroke();

    // R*omega(t) curve
    ctx.strokeStyle = '#059669';
    ctx.lineWidth = 2.3;
    ctx.setLineDash([5, 3]);
    ctx.beginPath();
    sim.samples.forEach((s, i) => {
      const px = toPx(s.t);
      const py = toPy(R * s.omega);
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    });
    ctx.stroke();
    ctx.setLineDash([]);

    // Current time marker
    const curX = toPx(cur.t);
    ctx.fillStyle = '#DC2626';
    ctx.beginPath();
    ctx.arc(curX, toPy(cur.v), 4, 0, Math.PI * 2);
    ctx.fill();

    ctx.font = 'bold 10px sans-serif';
    ctx.fillStyle = '#2563EB';
    ctx.fillText('v(t)', rx + 6, ry + 13);
    ctx.fillStyle = '#059669';
    ctx.fillText('Rω(t)', rx + 42, ry + 13);

    ctx.fillStyle = '#334155';
    ctx.font = '10.5px sans-serif';
    ctx.fillText(
      `t_roll = ${sim.transitionTime.toFixed(2)} s | v_f = ${sim.finalLinearVel.toFixed(2)} m/s | β = ${sim.beta.toFixed(2)}`,
      rightX + 14,
      pad + cardH - 36,
      rightW - 28,
    );
    ctx.fillText(
      `KE Lost to Slip: ${sim.energyDissipated.toFixed(1)} J (${sim.energyLossPct.toFixed(1)}%)`,
      rightX + 14,
      pad + cardH - 16,
      rightW - 28,
    );
  }, [size, props]);

  return (
    <div ref={containerRef} className="w-full overflow-hidden rounded-lg border border-slate-200 bg-white">
      <canvas
        ref={canvasRef}
        data-testid="cim-simulation-canvas"
        style={{ width: size.width, height: size.height }}
        className="block w-full"
      />
    </div>
  );
}
