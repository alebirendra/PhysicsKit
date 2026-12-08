import { useEffect, useRef } from 'react';
import type { DisplayOptionsState } from '../../components/simulation/SimulationWorkspace';
import {
  computeDipoleInExternalField,
  computeElectricDipoleField,
  computeElectricFlux,
  computeFiniteRodElectricField,
  computeMultiChargeElectricField,
  computeRingDiskSheetElectricField,
  computeSphericalElectricField,
  traceFieldLine2D,
} from '../../services/physics/emElectricFieldMath';

export type EmElectricFieldCanvasMode =
  | 'em-ef-point-superposition'
  | 'em-ef-continuous-distributions'
  | 'em-ef-dipole-dynamics'
  | 'em-ef-lines-flux';

interface EmElectricFieldCanvasProps {
  mode: EmElectricFieldCanvasMode;
  timeS: number;
  displayOptions: DisplayOptionsState;
  // Lab 1: Point & Superposition
  q1: number;
  q2: number;
  q0: number;
  probeX: number;
  probeY: number;
  // Lab 2: Continuous Distributions
  contCategory: 'rod-line' | 'ring-disk-sheet' | 'sphere-shell';
  rodLineMode: 'rod' | 'infinite-line';
  planarMode: 'ring' | 'disk' | 'infinite-sheet';
  sphereMode: 'solid-sphere' | 'spherical-shell';
  totalQ: number;
  geomSize: number;
  probeDist: number;
  // Lab 3: Dipole
  dipoleSubmode: 'field' | 'external';
  dipCharge: number;
  dipSep: number;
  dipProbeR: number;
  dipAngleDeg: number;
  extMoment: number;
  extE0: number;
  extThetaDeg: number;
  extGrad: number;
  // Lab 4: Lines & Flux
  linesSubmode: 'lines' | 'flux';
  linesPreset: 'dipole' | 'asymmetric' | 'same-sign';
  showEquipotentials: boolean;
  fluxE: number;
  fluxArea: number;
  fluxAngleDeg: number;
}

function drawArrow(
  ctx: CanvasRenderingContext2D,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  color: string,
  width = 2.2,
  label?: string,
  labelOffset?: { dx: number; dy: number },
) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy);
  if (len < 3) return;
  const ux = dx / len;
  const uy = dy / len;
  ctx.save();
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = width;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();

  const head = 7;
  ctx.beginPath();
  ctx.moveTo(x2, y2);
  ctx.lineTo(x2 - head * ux + 3.4 * uy, y2 - head * uy - 3.4 * ux);
  ctx.lineTo(x2 - head * ux - 3.4 * uy, y2 - head * uy + 3.4 * ux);
  ctx.closePath();
  ctx.fill();

  if (label) {
    ctx.font = '700 10.5px ui-sans-serif, system-ui, sans-serif';
    ctx.fillText(label, x2 + (labelOffset?.dx ?? 6), y2 + (labelOffset?.dy ?? -4));
  }
  ctx.restore();
}

function drawBadge(ctx: CanvasRenderingContext2D, text: string, x: number, y: number, color = '#0F172A') {
  ctx.save();
  ctx.font = '700 10.5px ui-sans-serif, system-ui, sans-serif';
  const w = ctx.measureText(text).width + 12;
  ctx.fillStyle = 'rgba(255,255,255,0.9)';
  ctx.strokeStyle = '#CBD5E1';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.roundRect(x - 6, y - 13, w, 18, 4);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = color;
  ctx.fillText(text, x, y);
  ctx.restore();
}

export function EmElectricFieldCanvas(props: EmElectricFieldCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    const w = Math.max(320, Math.round(rect.width));
    const h = Math.max(320, Math.round(rect.height));
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = '#F8FAFC';
    ctx.fillRect(0, 0, w, h);

    if (props.displayOptions.showGrid) {
      ctx.strokeStyle = '#E2E8F0';
      ctx.lineWidth = 1;
      for (let x = 0; x <= w; x += 32) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      for (let y = 0; y <= h; y += 32) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }
    }

    const { mode, displayOptions, timeS } = props;

    if (mode === 'em-ef-point-superposition') {
      const ox = w * 0.52;
      const oy = h * 0.52;
      const scale = 68 * displayOptions.zoom;
      const toPx = (x: number, y: number) => ({ x: ox + x * scale, y: oy - y * scale });

      const sources = [
        { x: -1.4, y: 0.9, q_uC: props.q1 },
        { x: -1.4, y: -0.9, q_uC: props.q2 },
      ];
      const probe = { x: props.probeX, y: props.probeY };

      // Background sampled E-field vector grid
      for (let gx = -3.2; gx <= 3.2; gx += 0.8) {
        for (let gy = -2.0; gy <= 2.0; gy += 0.8) {
          const skip = sources.some((s) => Math.hypot(gx - s.x, gy - s.y) < 0.45);
          if (skip) continue;
          const res = computeMultiChargeElectricField({ x: gx, y: gy }, sources);
          const mag = res.netE.magnitudeVm;
          if (mag < 1) continue;
          const p = toPx(gx, gy);
          const len = Math.min(20, 7 + 3.5 * Math.log10(1 + mag / 500));
          const ux = res.netE.x / mag;
          const uy = -res.netE.y / mag;
          drawArrow(ctx, p.x, p.y, p.x + ux * len, p.y + uy * len, 'rgba(2,132,199,0.28)', 1.3);
        }
      }

      if (displayOptions.showAxisLabels) {
        ctx.strokeStyle = '#94A3B8';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(20, oy);
        ctx.lineTo(w - 20, oy);
        ctx.moveTo(ox, 28);
        ctx.lineTo(ox, h - 20);
        ctx.stroke();
      }

      ctx.fillStyle = '#0F172A';
      ctx.font = '700 12px ui-sans-serif, system-ui, sans-serif';
      ctx.fillText('2D Point-Charge E-Field Superposition (E = E₁ + E₂)', 16, 24);

      const sup = computeMultiChargeElectricField(probe, sources, props.q0);
      const pProbe = toPx(probe.x, probe.y);

      sources.forEach((src, i) => {
        const sp = toPx(src.x, src.y);
        ctx.strokeStyle = '#CBD5E1';
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.moveTo(sp.x, sp.y);
        ctx.lineTo(pProbe.x, pProbe.y);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.fillStyle = src.q_uC >= 0 ? '#DC2626' : '#2563EB';
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, 13, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#FFF';
        ctx.font = '700 9.5px ui-sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(`q${i + 1}`, sp.x, sp.y + 3.5);
        ctx.textAlign = 'left';
        ctx.fillStyle = '#334155';
        ctx.font = '600 9.5px ui-sans-serif';
        ctx.fillText(`${src.q_uC > 0 ? '+' : ''}${src.q_uC.toFixed(1)} μC`, sp.x - 18, sp.y + (i === 0 ? -18 : 26));
      });

      const scaleArrow = (ex: number, ey: number) => {
        const mag = Math.hypot(ex, ey);
        if (mag < 1e-6) return { dx: 0, dy: 0 };
        const pxLen = Math.min(115, 22 + 24 * Math.log10(1 + mag / 1500));
        return { dx: (ex / mag) * pxLen, dy: -(ey / mag) * pxLen };
      };

      const v1 = scaleArrow(sup.contributions[0].exVm, sup.contributions[0].eyVm);
      const v2 = scaleArrow(sup.contributions[1].exVm, sup.contributions[1].eyVm);
      const vNet = scaleArrow(sup.netE.x, sup.netE.y);

      if (displayOptions.showComponents) {
        drawArrow(
          ctx,
          pProbe.x,
          pProbe.y,
          pProbe.x + v1.dx,
          pProbe.y + v1.dy,
          '#DC2626',
          2.2,
          displayOptions.showVectorLabels ? 'E₁' : undefined,
          { dx: v1.dx >= 0 ? 6 : -22, dy: v1.dy >= 0 ? 12 : -6 },
        );
        drawArrow(
          ctx,
          pProbe.x,
          pProbe.y,
          pProbe.x + v2.dx,
          pProbe.y + v2.dy,
          '#2563EB',
          2.2,
          displayOptions.showVectorLabels ? 'E₂' : undefined,
          { dx: v2.dx >= 0 ? 6 : -22, dy: v2.dy >= 0 ? 14 : -8 },
        );
      }

      if (displayOptions.showResultant) {
        drawArrow(
          ctx,
          pProbe.x,
          pProbe.y,
          pProbe.x + vNet.dx,
          pProbe.y + vNet.dy,
          '#0F172A',
          3.2,
          displayOptions.showVectorLabels ? 'E_net' : undefined,
          { dx: vNet.dx >= 0 ? 8 : -38, dy: 4 },
        );
      }

      // Test charge force indicator F = q0 * E
      if (Math.abs(props.q0) > 0.05) {
        const fDir = props.q0 >= 0 ? 1 : -1;
        const fPxLen = Math.min(80, Math.hypot(vNet.dx, vNet.dy) * 0.72);
        const netMag = sup.netE.magnitudeVm || 1;
        const fxPx = ((fDir * sup.netE.x) / netMag) * fPxLen;
        const fyPx = -((fDir * sup.netE.y) / netMag) * fPxLen;
        drawArrow(
          ctx,
          pProbe.x,
          pProbe.y,
          pProbe.x + fxPx,
          pProbe.y + fyPx,
          '#059669',
          2.4,
          displayOptions.showVectorLabels ? 'F = q₀E' : undefined,
          { dx: fxPx >= 0 ? 10 : -48, dy: fyPx >= 0 ? -12 : 18 },
        );
      }

      ctx.fillStyle = '#059669';
      ctx.beginPath();
      ctx.arc(pProbe.x, pProbe.y, 7.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      drawBadge(
        ctx,
        `|E_net| = ${(sup.netE.magnitudeVm / 1000).toFixed(2)} kN/C`,
        w - 196,
        24,
        '#0369A1',
      );
    } else if (mode === 'em-ef-continuous-distributions') {
      ctx.fillStyle = '#0F172A';
      ctx.font = '700 12px ui-sans-serif, system-ui, sans-serif';
      const subTitle =
        props.contCategory === 'rod-line'
          ? props.rodLineMode === 'rod'
            ? 'Uniform Finite Rod (Bisector Slice Integral)'
            : 'Infinite Straight Line Charge (Cylindrical 1/r Field)'
          : props.contCategory === 'ring-disk-sheet'
          ? props.planarMode === 'ring'
            ? 'Uniform Charged Ring (Axial Peak at z = R/√2)'
            : props.planarMode === 'disk'
            ? 'Uniform Charged Disk (Concentric Ring Integral)'
            : 'Infinite Plane Sheet (Distance-Independent σ/2ε₀)'
          : props.sphereMode === 'solid-sphere'
          ? 'Uniform Solid Insulating Sphere (Linear Inside, 1/r² Outside)'
          : 'Hollow Spherical Shell (Shell Theorem: E = 0 Inside)';
      ctx.fillText(subTitle, 16, 24);

      const leftW = w * 0.52;
      const cx = leftW * 0.5;
      const cy = h * 0.56;

      // Left zone: Geometry & probe E-vector
      if (props.contCategory === 'rod-line') {
        const halfPx = props.rodLineMode === 'rod' ? Math.min(120, props.geomSize * 54) : leftW * 0.44;
        const rodY = h * 0.74;
        ctx.fillStyle = props.totalQ >= 0 ? '#FEE2E2' : '#DBEAFE';
        ctx.strokeStyle = props.totalQ >= 0 ? '#DC2626' : '#2563EB';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(cx - halfPx, rodY - 7, halfPx * 2, 14, 4);
        ctx.fill();
        ctx.stroke();

        // Highlight differential slice sweeping across rod
        const pulse = (Math.sin(timeS * 2) + 1) * 0.5;
        const sliceX = cx - halfPx + pulse * (halfPx * 2 - 12);
        ctx.fillStyle = props.totalQ >= 0 ? '#DC2626' : '#2563EB';
        ctx.fillRect(sliceX, rodY - 7, 12, 14);

        const py = rodY - Math.min(150, props.probeDist * 58);
        ctx.strokeStyle = '#CBD5E1';
        ctx.setLineDash([4, 3]);
        ctx.beginPath();
        ctx.moveTo(sliceX + 6, rodY - 7);
        ctx.lineTo(cx, py);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.fillStyle = '#0F172A';
        ctx.beginPath();
        ctx.arc(cx, py, 5.5, 0, Math.PI * 2);
        ctx.fill();
        const dir = props.totalQ >= 0 ? -1 : 1;
        drawArrow(ctx, cx, py, cx, py + dir * 56, '#0284C7', 2.8, 'E(y)', { dx: 8, dy: 0 });
        ctx.fillStyle = '#475569';
        ctx.font = '600 10px ui-sans-serif';
        ctx.fillText(`y = ${props.probeDist.toFixed(2)} m`, cx + 10, (rodY + py) * 0.5);
      } else if (props.contCategory === 'ring-disk-sheet') {
        const rx = 24;
        const ry = props.planarMode === 'infinite-sheet' ? 88 : Math.min(82, props.geomSize * 46);
        const shapeX = leftW * 0.28;
        ctx.strokeStyle = props.totalQ >= 0 ? '#DC2626' : '#2563EB';
        ctx.fillStyle = props.totalQ >= 0 ? 'rgba(254,226,226,0.75)' : 'rgba(219,234,254,0.75)';
        ctx.lineWidth = props.planarMode === 'ring' ? 5 : 2;
        ctx.beginPath();
        ctx.ellipse(shapeX, cy, rx, ry, 0, 0, Math.PI * 2);
        if (props.planarMode !== 'ring') ctx.fill();
        ctx.stroke();

        ctx.strokeStyle = '#94A3B8';
        ctx.setLineDash([4, 3]);
        ctx.beginPath();
        ctx.moveTo(shapeX - 42, cy);
        ctx.lineTo(leftW - 14, cy);
        ctx.stroke();
        ctx.setLineDash([]);

        const pzX = shapeX + Math.min(130, props.probeDist * 52);
        ctx.fillStyle = '#0F172A';
        ctx.beginPath();
        ctx.arc(pzX, cy, 5.5, 0, Math.PI * 2);
        ctx.fill();
        const dir = props.totalQ >= 0 ? 1 : -1;
        drawArrow(ctx, pzX, cy, pzX + dir * 56, cy, '#0284C7', 2.8, 'E_z', { dx: 6, dy: -8 });
        ctx.fillStyle = '#475569';
        ctx.font = '600 10px ui-sans-serif';
        ctx.fillText(`z = ${props.probeDist.toFixed(2)} m`, shapeX + 28, cy + 20);
      } else {
        const sR = Math.min(76, props.geomSize * 42);
        const scX = leftW * 0.44;
        ctx.fillStyle =
          props.sphereMode === 'solid-sphere'
            ? props.totalQ >= 0
              ? 'rgba(254,226,226,0.8)'
              : 'rgba(219,234,254,0.8)'
            : 'rgba(248,250,252,0.4)';
        ctx.strokeStyle = props.totalQ >= 0 ? '#DC2626' : '#2563EB';
        ctx.lineWidth = props.sphereMode === 'spherical-shell' ? 4 : 2;
        ctx.beginPath();
        ctx.arc(scX, cy, sR, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        const prPx = (props.probeDist / Math.max(0.2, props.geomSize)) * sR;
        ctx.strokeStyle = '#059669';
        ctx.setLineDash([4, 3]);
        ctx.beginPath();
        ctx.arc(scX, cy, Math.min(126, prPx), 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);

        const dotX = scX + Math.min(126, prPx);
        ctx.fillStyle = '#0F172A';
        ctx.beginPath();
        ctx.arc(dotX, cy, 5, 0, Math.PI * 2);
        ctx.fill();
        const res = computeSphericalElectricField(props.sphereMode, props.totalQ, props.geomSize, props.probeDist);
        if (res.numericalE.magnitudeVm > 1) {
          const dir = props.totalQ >= 0 ? 1 : -1;
          drawArrow(ctx, dotX, cy, dotX + dir * 42, cy, '#0284C7', 2.6, 'E(r)', { dx: 5, dy: -8 });
        } else {
          drawBadge(ctx, 'E = 0 inside shell', scX - 50, cy + sR + 24, '#059669');
        }
      }

      // Right zone: Radial/Axial E-profile graph
      const gx = w * 0.56;
      const gw = w * 0.39;
      const gyTop = 58;
      const gyBot = h - 46;
      const gh = gyBot - gyTop;

      ctx.fillStyle = '#FFFFFF';
      ctx.strokeStyle = '#CBD5E1';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.roundRect(gx, gyTop, gw, gh, 8);
      ctx.fill();
      ctx.stroke();

      ctx.strokeStyle = '#94A3B8';
      ctx.beginPath();
      ctx.moveTo(gx + 34, gyTop + 18);
      ctx.lineTo(gx + 34, gyBot - 26);
      ctx.lineTo(gx + gw - 14, gyBot - 26);
      ctx.stroke();

      const maxD = 3.0;
      const plotW = gw - 52;
      const plotH = gh - 52;
      const plotX0 = gx + 36;
      const plotY0 = gyBot - 28;

      const evalMag = (d: number) => {
        if (props.contCategory === 'rod-line') {
          if (props.rodLineMode === 'rod') {
            return computeFiniteRodElectricField(props.totalQ, props.geomSize, 0, d, 80).numericalE.magnitudeVm;
          }
          const lam = (props.totalQ * 1e-6) / Math.max(0.1, props.geomSize);
          return Math.abs(lam) / (2 * Math.PI * 8.8541878e-12 * Math.max(0.15, d));
        }
        if (props.contCategory === 'ring-disk-sheet') {
          return computeRingDiskSheetElectricField(props.planarMode, props.totalQ, props.geomSize, d, 80).numericalE
            .magnitudeVm;
        }
        return computeSphericalElectricField(props.sphereMode, props.totalQ, props.geomSize, d).numericalE.magnitudeVm;
      };

      const samples: Array<{ d: number; val: number }> = [];
      let peak = 1;
      for (let i = 1; i <= 60; i += 1) {
        const d = (i / 60) * maxD;
        const val = evalMag(d);
        if (val > peak) peak = val;
        samples.push({ d, val });
      }

      ctx.strokeStyle = '#0284C7';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      samples.forEach((s, idx) => {
        const px = plotX0 + (s.d / maxD) * plotW;
        const py = plotY0 - (s.val / peak) * plotH;
        if (idx === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.stroke();

      const curVal = evalMag(props.probeDist);
      const curPx = plotX0 + (Math.min(maxD, props.probeDist) / maxD) * plotW;
      const curPy = plotY0 - (Math.min(peak, curVal) / peak) * plotH;
      ctx.fillStyle = '#DC2626';
      ctx.beginPath();
      ctx.arc(curPx, curPy, 5.5, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#0F172A';
      ctx.font = '700 10.5px ui-sans-serif';
      ctx.fillText('|E| Profile vs. Distance', gx + 12, gyTop + 16);
      ctx.fillStyle = '#64748B';
      ctx.font = '600 9.5px ui-sans-serif';
      ctx.fillText('0', plotX0 - 4, plotY0 + 14);
      ctx.fillText(`${maxD.toFixed(1)} m`, plotX0 + plotW - 22, plotY0 + 14);
    } else if (mode === 'em-ef-dipole-dynamics') {
      if (props.dipoleSubmode === 'field') {
        ctx.fillStyle = '#0F172A';
        ctx.font = '700 12px ui-sans-serif, system-ui, sans-serif';
        ctx.fillText('Electric Dipole Field: Exact Pair vs. 1/r³ Far-Field Limit', 16, 24);

        const cx = w * 0.48;
        const cy = h * 0.54;
        const scale = 88 * displayOptions.zoom;

        const sepPx = Math.max(24, props.dipSep * scale);
        const pxMinus = { x: cx - sepPx / 2, y: cy };
        const pxPlus = { x: cx + sepPx / 2, y: cy };

        // Sample dipole field grid
        for (let gx = -2.8; gx <= 2.8; gx += 0.7) {
          for (let gy = -1.6; gy <= 1.6; gy += 0.7) {
            if (Math.hypot(gx, gy) < props.dipSep * 0.7 + 0.35) continue;
            const dRes = computeElectricDipoleField(props.dipCharge, props.dipSep, gx, gy);
            const mag = dRes.exactE.magnitudeVm;
            if (mag < 1) continue;
            const sx = cx + gx * scale;
            const sy = cy - gy * scale;
            const len = Math.min(18, 6 + 3 * Math.log10(1 + mag / 200));
            drawArrow(
              ctx,
              sx,
              sy,
              sx + (dRes.exactE.x / mag) * len,
              sy - (dRes.exactE.y / mag) * len,
              'rgba(2,132,199,0.28)',
              1.3,
            );
          }
        }

        // Dipole bar and moment arrow
        ctx.strokeStyle = '#0F172A';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(pxMinus.x, pxMinus.y);
        ctx.lineTo(pxPlus.x, pxPlus.y);
        ctx.stroke();

        ctx.fillStyle = '#2563EB';
        ctx.beginPath();
        ctx.arc(pxMinus.x, pxMinus.y, 12, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#DC2626';
        ctx.beginPath();
        ctx.arc(pxPlus.x, pxPlus.y, 12, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#FFF';
        ctx.font = '700 9.5px ui-sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('−q', pxMinus.x, pxMinus.y + 3.5);
        ctx.fillText('+q', pxPlus.x, pxPlus.y + 3.5);
        ctx.textAlign = 'left';

        drawArrow(ctx, cx - 22, cy - 24, cx + 24, cy - 24, '#059669', 2.4, 'p = qd', { dx: 6, dy: 4 });

        const rad = (props.dipAngleDeg * Math.PI) / 180;
        const obsX = props.dipProbeR * Math.cos(rad);
        const obsY = props.dipProbeR * Math.sin(rad);
        const pObs = { x: cx + obsX * scale, y: cy - obsY * scale };

        ctx.strokeStyle = '#94A3B8';
        ctx.setLineDash([4, 3]);
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(pObs.x, pObs.y);
        ctx.stroke();
        ctx.setLineDash([]);

        const dField = computeElectricDipoleField(props.dipCharge, props.dipSep, obsX, obsY);
        const eMag = dField.exactE.magnitudeVm || 1;
        const arrowLen = Math.min(84, 24 + 18 * Math.log10(1 + eMag / 300));
        drawArrow(
          ctx,
          pObs.x,
          pObs.y,
          pObs.x + (dField.exactE.x / eMag) * arrowLen,
          pObs.y - (dField.exactE.y / eMag) * arrowLen,
          '#DC2626',
          2.8,
          'E_exact',
          { dx: 6, dy: -6 },
        );

        const farMag = dField.farFieldE.magnitudeVm || 1;
        drawArrow(
          ctx,
          pObs.x,
          pObs.y,
          pObs.x + (dField.farFieldE.x / farMag) * (arrowLen * 0.85),
          pObs.y - (dField.farFieldE.y / farMag) * (arrowLen * 0.85),
          '#059669',
          2.0,
          'E_far (1/r³)',
          { dx: 6, dy: 14 },
        );

        ctx.fillStyle = '#0F172A';
        ctx.beginPath();
        ctx.arc(pObs.x, pObs.y, 5.5, 0, Math.PI * 2);
        ctx.fill();

        drawBadge(
          ctx,
          `Exact / Far = ${dField.farFieldRatio.toFixed(3)}`,
          w - 175,
          24,
          '#0369A1',
        );
      } else {
        ctx.fillStyle = '#0F172A';
        ctx.font = '700 12px ui-sans-serif, system-ui, sans-serif';
        ctx.fillText(
          props.extGrad === 0
            ? 'Electric Dipole in Uniform Field (τ = pE sin θ, F_net = 0)'
            : 'Electric Dipole in Nonuniform Field (Net Pull F = p cos θ dE/dx)',
          16,
          24,
        );

        const cx = w * 0.34;
        const cy = h * 0.52;
        const isNonUniform = Math.abs(props.extGrad) > 1;

        // Draw external field lines (parallel or converging/diverging)
        for (let row = -2; row <= 2; row += 1) {
          const yOff = row * 38;
          if (!isNonUniform) {
            drawArrow(ctx, 28, cy + yOff, w * 0.62, cy + yOff, '#CBD5E1', 1.7);
          } else {
            const slope = props.extGrad > 0 ? 0.68 : 1.32;
            ctx.strokeStyle = '#CBD5E1';
            ctx.lineWidth = 1.7;
            ctx.beginPath();
            ctx.moveTo(28, cy + yOff);
            ctx.quadraticCurveTo(w * 0.33, cy + yOff * (0.5 + 0.5 * slope), w * 0.62, cy + yOff * slope);
            ctx.stroke();
            drawArrow(
              ctx,
              w * 0.58,
              cy + yOff * slope,
              w * 0.63,
              cy + yOff * slope,
              '#94A3B8',
              1.7,
            );
          }
        }

        const th = (props.extThetaDeg * Math.PI) / 180;
        const arm = 58;
        const xPlus = cx + arm * Math.cos(th);
        const yPlus = cy - arm * Math.sin(th);
        const xMinus = cx - arm * Math.cos(th);
        const yMinus = cy + arm * Math.sin(th);

        ctx.strokeStyle = '#0F172A';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(xMinus, yMinus);
        ctx.lineTo(xPlus, yPlus);
        ctx.stroke();

        const res = computeDipoleInExternalField(props.extMoment, props.extE0, props.extThetaDeg, props.extGrad);
        const fLeftLen = Math.max(26, 46 - props.extGrad * 0.015);
        const fRightLen = Math.max(26, 46 + props.extGrad * 0.015);
        drawArrow(ctx, xPlus, yPlus, xPlus + fRightLen, yPlus, '#DC2626', 2.4, '+qE', { dx: 6, dy: -4 });
        drawArrow(ctx, xMinus, yMinus, xMinus - fLeftLen, yMinus, '#2563EB', 2.4, '−qE', { dx: -32, dy: -4 });

        ctx.fillStyle = '#2563EB';
        ctx.beginPath();
        ctx.arc(xMinus, yMinus, 11, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#DC2626';
        ctx.beginPath();
        ctx.arc(xPlus, yPlus, 11, 0, Math.PI * 2);
        ctx.fill();

        // Potential energy U(theta) = -p E cos(theta) inset on right
        const ux = w * 0.66;
        const uw = w * 0.3;
        const uy = 62;
        const uh = h - 108;
        ctx.fillStyle = '#FFFFFF';
        ctx.strokeStyle = '#CBD5E1';
        ctx.beginPath();
        ctx.roundRect(ux, uy, uw, uh, 8);
        ctx.fill();
        ctx.stroke();

        const uMidY = uy + uh * 0.52;
        ctx.strokeStyle = '#94A3B8';
        ctx.beginPath();
        ctx.moveTo(ux + 16, uMidY);
        ctx.lineTo(ux + uw - 12, uMidY);
        ctx.stroke();

        ctx.strokeStyle = '#059669';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        for (let deg = -180; deg <= 180; deg += 6) {
          const px = ux + 16 + ((deg + 180) / 360) * (uw - 28);
          const py = uMidY - (-Math.cos((deg * Math.PI) / 180)) * (uh * 0.34);
          if (deg === -180) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.stroke();

        const dotX = ux + 16 + ((props.extThetaDeg + 180) / 360) * (uw - 28);
        const dotY = uMidY - (-Math.cos(th)) * (uh * 0.34);
        ctx.fillStyle = '#DC2626';
        ctx.beginPath();
        ctx.arc(dotX, dotY, 5.5, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#0F172A';
        ctx.font = '700 10.5px ui-sans-serif';
        ctx.fillText('Potential U(θ) = −pE cos θ', ux + 10, uy + 18);
        ctx.fillStyle = '#475569';
        ctx.font = '600 9.5px ui-sans-serif';
        ctx.fillText(`F_net = ${(res.netForceX_N * 1e3).toFixed(3)} mN`, ux + 10, uy + uh + 20);
      }
    } else {
      // Lab 4: Field Lines & Flux
      if (props.linesSubmode === 'lines') {
        ctx.fillStyle = '#0F172A';
        ctx.font = '700 12px ui-sans-serif, system-ui, sans-serif';
        ctx.fillText('Electric Field Lines & Orthogonal Equipotentials', 16, 24);

        const cx = w * 0.5;
        const cy = h * 0.52;
        const scale = 88 * displayOptions.zoom;
        const toPx = (x: number, y: number) => ({ x: cx + x * scale, y: cy - y * scale });

        const sources =
          props.linesPreset === 'dipole'
            ? [
                { x: -1.1, y: 0, q_uC: 4 },
                { x: 1.1, y: 0, q_uC: -4 },
              ]
            : props.linesPreset === 'asymmetric'
            ? [
                { x: -1.1, y: 0, q_uC: 8 },
                { x: 1.1, y: 0, q_uC: -4 },
              ]
            : [
                { x: -1.1, y: 0, q_uC: 4 },
                { x: 1.1, y: 0, q_uC: 4 },
              ];

        // Equipotential pixel contour lines via scalar sampling grid
        if (props.showEquipotentials) {
          const levels = [-18000, -9000, -4500, 4500, 9000, 18000];
          const step = 6;
          for (let px = 16; px < w - 16; px += step) {
            for (let py = 36; py < h - 20; py += step) {
              const wx = (px - cx) / scale;
              const wy = (cy - py) / scale;
              let pot = 0;
              let nearCharge = false;
              sources.forEach((s) => {
                const r = Math.hypot(wx - s.x, wy - s.y);
                if (r < 0.22) nearCharge = true;
                else pot += (8.99e9 * s.q_uC * 1e-6) / r;
              });
              if (nearCharge) continue;
              const closeToLevel = levels.some((lv) => Math.abs(pot - lv) < Math.abs(lv) * 0.08 + 420);
              if (closeToLevel) {
                ctx.fillStyle = pot >= 0 ? 'rgba(220,38,38,0.18)' : 'rgba(37,99,235,0.18)';
                ctx.fillRect(px, py, 3, 3);
              }
            }
          }
        }

        // Trace field lines radially from positive sources (and back from negative if asymmetric)
        const bounds = { minX: -3.2, maxX: 3.2, minY: -2.0, maxY: 2.0 };
        sources.forEach((src) => {
          const nLines = Math.abs(src.q_uC) >= 7 ? 16 : 10;
          const dir: 1 | -1 = src.q_uC >= 0 ? 1 : -1;
          for (let k = 0; k < nLines; k += 1) {
            const ang = ((k + 0.5) * 2 * Math.PI) / nLines;
            const sx = src.x + 0.16 * Math.cos(ang);
            const sy = src.y + 0.16 * Math.sin(ang);
            const pts = traceFieldLine2D(sources, sx, sy, dir, bounds, 0.06, 140);
            if (pts.length < 3) continue;
            ctx.strokeStyle = '#0284C7';
            ctx.lineWidth = 1.65;
            ctx.beginPath();
            pts.forEach((pt, idx) => {
              const p = toPx(pt.x, pt.y);
              if (idx === 0) ctx.moveTo(p.x, p.y);
              else ctx.lineTo(p.x, p.y);
            });
            ctx.stroke();

            // Midpoint direction arrowhead
            const mid = Math.floor(pts.length * 0.45);
            if (mid > 0 && mid < pts.length - 1) {
              const pA = toPx(pts[mid - 1].x, pts[mid - 1].y);
              const pB = toPx(pts[mid + 1].x, pts[mid + 1].y);
              const ux = (pB.x - pA.x) * dir;
              const uy = (pB.y - pA.y) * dir;
              const l = Math.hypot(ux, uy) || 1;
              drawArrow(ctx, pA.x, pA.y, pA.x + (ux / l) * 9, pA.y + (uy / l) * 9, '#0369A1', 1.8);
            }
          }
        });

        sources.forEach((src) => {
          const sp = toPx(src.x, src.y);
          ctx.fillStyle = src.q_uC >= 0 ? '#DC2626' : '#2563EB';
          ctx.beginPath();
          ctx.arc(sp.x, sp.y, 13, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#FFF';
          ctx.font = '700 10px ui-sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText(`${src.q_uC > 0 ? '+' : ''}${src.q_uC}μC`, sp.x, sp.y + 3.5);
          ctx.textAlign = 'left';
        });
      } else {
        ctx.fillStyle = '#0F172A';
        ctx.font = '700 12px ui-sans-serif, system-ui, sans-serif';
        ctx.fillText('Electric Flux Through an Oriented Surface (Φ_E = E A cos θ)', 16, 24);

        const cy = h * 0.54;
        const cx = w * 0.48;
        const rayCount = 7;
        for (let i = -3; i <= 3; i += 1) {
          const ry = cy + i * 28;
          const phase = (timeS * 38) % 44;
          drawArrow(ctx, 44 + phase * 0.2, ry, w - 44, ry, 'rgba(2,132,199,0.55)', 1.8);
        }

        const th = (props.fluxAngleDeg * Math.PI) / 180;
        // Surface plane lies perpendicular to normal tilted by theta
        const surfHalf = 58 * Math.sqrt(props.fluxArea);
        const dxSurf = -Math.sin(th) * surfHalf;
        const dySurf = Math.cos(th) * surfHalf;

        ctx.fillStyle = 'rgba(16,185,129,0.22)';
        ctx.strokeStyle = '#059669';
        ctx.lineWidth = 3.5;
        ctx.beginPath();
        ctx.moveTo(cx - dxSurf - 12, cy - dySurf + 10);
        ctx.lineTo(cx - dxSurf + 12, cy - dySurf - 10);
        ctx.lineTo(cx + dxSurf + 12, cy + dySurf - 10);
        ctx.lineTo(cx + dxSurf - 12, cy + dySurf + 10);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Outward normal vector n̂
        const nx = Math.cos(th) * 76;
        const ny = -Math.sin(th) * 76;
        drawArrow(ctx, cx, cy, cx + nx, cy + ny, '#059669', 2.8, 'n̂ (A)', { dx: 8, dy: 2 });

        // Reference horizontal E ray for angle arc
        ctx.strokeStyle = '#0F172A';
        ctx.setLineDash([4, 3]);
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + 82, cy);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.fillStyle = '#0F172A';
        ctx.font = '700 10.5px ui-sans-serif';
        ctx.fillText(`θ = ${props.fluxAngleDeg}°`, cx + 48, cy + (props.fluxAngleDeg >= 0 ? -12 : 18));

        const flux = computeElectricFlux(props.fluxE, props.fluxArea, props.fluxAngleDeg);
        drawBadge(
          ctx,
          `Φ_E = ${flux.fluxNm2C.toFixed(1)} N·m²/C (A_eff = ${flux.effectiveAreaM2.toFixed(2)} m²)`,
          18,
          h - 18,
          flux.fluxNm2C >= 0 ? '#047857' : '#B91C1C',
        );
        void rayCount;
      }
    }

    ctx.restore();
  }, [props]);

  return (
    <canvas
      ref={canvasRef}
      data-testid="em-ef-canvas"
      className="w-full h-full block rounded-xl border border-slate-200 bg-slate-50"
      style={{ minHeight: 390 }}
    />
  );
}
