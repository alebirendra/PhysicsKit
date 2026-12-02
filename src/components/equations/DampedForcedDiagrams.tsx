import type { PracticeQuestion, TopicDiagramSpec } from '../../types/physics';

function SvgArrow({
  x1,
  y1,
  x2,
  y2,
  color,
  strokeWidth = 2.4,
  dashed = false,
  id,
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  color: string;
  strokeWidth?: number;
  dashed?: boolean;
  id: string;
}) {
  return (
    <g>
      <defs>
        <marker
          id={id}
          viewBox="0 0 10 10"
          refX="8.5"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill={color} />
        </marker>
      </defs>
      <line
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        stroke={color}
        strokeWidth={strokeWidth}
        strokeDasharray={dashed ? '5 4' : undefined}
        markerEnd={`url(#${id})`}
        strokeLinecap="round"
      />
    </g>
  );
}

function springPath(x1: number, y1: number, x2: number, y2: number, coils = 6, amp = 6): string {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy);
  if (len < 1e-3) return `M ${x1} ${y1}`;
  const ux = dx / len;
  const uy = dy / len;
  const nx = -uy;
  const ny = ux;
  const pts: string[] = [`M ${x1.toFixed(1)} ${y1.toFixed(1)}`];
  const lead = 10;
  const bodyLen = Math.max(8, len - 2 * lead);
  pts.push(`L ${(x1 + ux * lead).toFixed(1)} ${(y1 + uy * lead).toFixed(1)}`);
  const steps = coils * 2;
  for (let i = 1; i < steps; i++) {
    const s = lead + (i / steps) * bodyLen;
    const side = i % 2 === 1 ? amp : -amp;
    const px = x1 + ux * s + nx * side;
    const py = y1 + uy * s + ny * side;
    pts.push(`L ${px.toFixed(1)} ${py.toFixed(1)}`);
  }
  pts.push(`L ${(x2 - ux * lead).toFixed(1)} ${(y2 - uy * lead).toFixed(1)}`);
  pts.push(`L ${x2.toFixed(1)} ${y2.toFixed(1)}`);
  return pts.join(' ');
}

export const DAMPED_FORCED_DIAGRAM_KINDS = new Set<string>([
  'df-damped-motion',
  'df-linear-damping',
  'df-underdamped',
  'df-critical-damping',
  'df-overdamped',
  'df-log-decrement',
  'df-quality-factor',
  'df-forced-oscillations',
  'df-steady-state',
  'df-transient-response',
  'df-resonance',
  'df-phase-difference',
  'df-power-absorption',
  'df-frequency-response',
  'df-mechanical-impedance',
]);

export function DampedForcedTopicSvgContent({
  kind,
}: {
  kind: TopicDiagramSpec['kind'];
  w?: number;
  h?: number;
}) {
  if (kind === 'df-damped-motion') {
    const undampedPts = Array.from({ length: 90 }, (_, i) => {
      const t = i / 89;
      const x = 36 + t * 288;
      const y = 84 - 46 * Math.cos(t * 5 * Math.PI);
      return `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
    }).join(' ');
    const dampedPts = Array.from({ length: 90 }, (_, i) => {
      const t = i / 89;
      const x = 36 + t * 288;
      const y = 84 - 46 * Math.exp(-2.1 * t) * Math.cos(t * 5 * Math.PI);
      return `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
    }).join(' ');
    const energyPts = Array.from({ length: 60 }, (_, i) => {
      const t = i / 59;
      const x = 36 + t * 288;
      const y = 186 - 34 * Math.exp(-4.0 * t);
      return `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
    }).join(' ');

    return (
      <>
        <line x1="36" y1="84" x2="328" y2="84" stroke="#CBD5E1" strokeWidth="1.2" />
        <line x1="36" y1="26" x2="36" y2="140" stroke="#94A3B8" strokeWidth="1.2" />
        <path d={undampedPts} fill="none" stroke="#94A3B8" strokeWidth="1.4" strokeDasharray="4 3" />
        <path d={dampedPts} fill="none" stroke="#2563EB" strokeWidth="2.4" />
        <text x="165" y="24" fontSize="9.5" fontWeight="700" fill="#64748B">Ideal SHM (b = 0)</text>
        <text x="242" y="54" fontSize="9.5" fontWeight="700" fill="#2563EB">Damped x(t)</text>

        <line x1="36" y1="186" x2="328" y2="186" stroke="#CBD5E1" strokeWidth="1.2" />
        <path d={energyPts} fill="none" stroke="#DC2626" strokeWidth="2.2" />
        <text x="44" y="160" fontSize="9.5" fontWeight="700" fill="#DC2626">Energy E(t) decays monotonically</text>
      </>
    );
  }

  if (kind === 'df-linear-damping') {
    return (
      <>
        {/* Wall */}
        <line x1="42" y1="36" x2="42" y2="164" stroke="#334155" strokeWidth="3.5" />
        {/* Upper branch: Spring k */}
        <path d={springPath(42, 72, 184, 72, 7, 7)} fill="none" stroke="#2563EB" strokeWidth="2.2" />
        <text x="112" y="52" fontSize="10" fontWeight="700" fill="#2563EB" textAnchor="middle">Spring F_s = −kx</text>

        {/* Lower branch: Dashpot b */}
        <line x1="42" y1="128" x2="100" y2="128" stroke="#475569" strokeWidth="2.2" />
        <rect x="100" y="114" width="44" height="28" rx="3" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.8" />
        <line x1="124" y1="118" x2="124" y2="138" stroke="#D97706" strokeWidth="3" />
        <line x1="124" y1="128" x2="184" y2="128" stroke="#475569" strokeWidth="2.2" />
        <text x="114" y="160" fontSize="10" fontWeight="700" fill="#B45309" textAnchor="middle">Dashpot F_d = −bv</text>

        {/* Mass m */}
        <rect x="184" y="56" width="54" height="88" rx="6" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="2.2" />
        <text x="211" y="104" fontSize="12" fontWeight="700" fill="#1E3A8A" textAnchor="middle">m</text>
        <SvgArrow x1={238} y1={100} x2={304} y2={100} color="#059669" strokeWidth={2.5} id="df-ld-v" />
        <text x="272" y="88" fontSize="10" fontWeight="700" fill="#059669" textAnchor="middle">x(t), v(t)</text>
        <text x="170" y="192" fontSize="9.5" fontWeight="700" fill="#334155" textAnchor="middle">
          ω₀ = √(k/m) · γ = b/(2m) · ζ = γ/ω₀
        </text>
      </>
    );
  }

  if (kind === 'df-underdamped') {
    const wave = Array.from({ length: 110 }, (_, i) => {
      const t = i / 109;
      const x = 36 + t * 284;
      const y = 104 - 66 * Math.exp(-2.2 * t) * Math.cos(t * 7.2 * Math.PI);
      return `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
    }).join(' ');
    const envTop = Array.from({ length: 60 }, (_, i) => {
      const t = i / 59;
      const x = 36 + t * 284;
      const y = 104 - 66 * Math.exp(-2.2 * t);
      return `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
    }).join(' ');
    const envBot = Array.from({ length: 60 }, (_, i) => {
      const t = i / 59;
      const x = 36 + t * 284;
      const y = 104 + 66 * Math.exp(-2.2 * t);
      return `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
    }).join(' ');

    return (
      <>
        <line x1="36" y1="104" x2="326" y2="104" stroke="#94A3B8" strokeWidth="1.2" />
        <line x1="36" y1="24" x2="36" y2="184" stroke="#94A3B8" strokeWidth="1.2" />
        <path d={envTop} fill="none" stroke="#DC2626" strokeWidth="1.6" strokeDasharray="5 3" />
        <path d={envBot} fill="none" stroke="#DC2626" strokeWidth="1.6" strokeDasharray="5 3" />
        <path d={wave} fill="none" stroke="#2563EB" strokeWidth="2.4" />
        <text x="196" y="42" fontSize="10" fontWeight="700" fill="#DC2626">±A₀ e^(−γt)</text>
        <text x="232" y="168" fontSize="10" fontWeight="700" fill="#2563EB">ω_d = √(ω₀² − γ²)</text>
      </>
    );
  }

  if (kind === 'df-critical-damping') {
    const critPts = Array.from({ length: 65 }, (_, i) => {
      const t = (i / 64) * 5;
      const x = 36 + (i / 64) * 282;
      const y = 156 - 116 * (1 + 2.2 * t) * Math.exp(-2.2 * t);
      return `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
    }).join(' ');
    const kickPts = Array.from({ length: 65 }, (_, i) => {
      const t = (i / 64) * 5;
      const x = 36 + (i / 64) * 282;
      const y = 156 - 116 * (1 - 1.6 * t) * Math.exp(-2.2 * t);
      return `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
    }).join(' ');

    return (
      <>
        <line x1="36" y1="156" x2="324" y2="156" stroke="#64748B" strokeWidth="1.4" />
        <line x1="36" y1="26" x2="36" y2="188" stroke="#64748B" strokeWidth="1.4" />
        <path d={critPts} fill="none" stroke="#059669" strokeWidth="2.6" />
        <path d={kickPts} fill="none" stroke="#D97706" strokeWidth="2" strokeDasharray="5 3" />
        <text x="122" y="64" fontSize="10" fontWeight="700" fill="#059669">v₀ = 0: Fastest return, zero overshoot</text>
        <text x="116" y="182" fontSize="9.5" fontWeight="700" fill="#B45309">Large inward kick: at most 1 zero crossing</text>
      </>
    );
  }

  if (kind === 'df-overdamped') {
    const underPts = Array.from({ length: 85 }, (_, i) => {
      const t = (i / 84) * 6;
      const x = 36 + (i / 84) * 282;
      const y = 144 - 96 * Math.exp(-0.7 * t) * Math.cos(3.4 * t);
      return `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
    }).join(' ');
    const critPts = Array.from({ length: 70 }, (_, i) => {
      const t = (i / 69) * 6;
      const x = 36 + (i / 69) * 282;
      const y = 144 - 96 * (1 + 2.0 * t) * Math.exp(-2.0 * t);
      return `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
    }).join(' ');
    const overPts = Array.from({ length: 70 }, (_, i) => {
      const t = (i / 69) * 6;
      const x = 36 + (i / 69) * 282;
      const val = 1.2 * Math.exp(-0.55 * t) - 0.2 * Math.exp(-3.3 * t);
      const y = 144 - 96 * val;
      return `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
    }).join(' ');

    return (
      <>
        <line x1="36" y1="144" x2="324" y2="144" stroke="#64748B" strokeWidth="1.4" />
        <line x1="36" y1="26" x2="36" y2="188" stroke="#64748B" strokeWidth="1.4" />
        <path d={underPts} fill="none" stroke="#2563EB" strokeWidth="1.8" />
        <path d={critPts} fill="none" stroke="#059669" strokeWidth="2.4" />
        <path d={overPts} fill="none" stroke="#DC2626" strokeWidth="2.5" />
        <text x="180" y="54" fontSize="9.5" fontWeight="700" fill="#DC2626">Overdamped (ζ &gt; 1): slow tail</text>
        <text x="130" y="96" fontSize="9.5" fontWeight="700" fill="#059669">Critical (ζ = 1)</text>
        <text x="188" y="176" fontSize="9.5" fontWeight="700" fill="#2563EB">Underdamped (ζ &lt; 1)</text>
      </>
    );
  }

  if (kind === 'df-log-decrement') {
    const wave = Array.from({ length: 100 }, (_, i) => {
      const t = i / 99;
      const x = 38 + t * 276;
      const y = 122 - 78 * Math.exp(-1.45 * t) * Math.cos(t * 6 * Math.PI);
      return `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
    }).join(' ');
    const p0x = 38;
    const p0y = 122 - 78;
    const p1x = 38 + 276 / 3;
    const p1y = 122 - 78 * Math.exp(-1.45 / 3);
    const p2x = 38 + (2 * 276) / 3;
    const p2y = 122 - 78 * Math.exp((-2 * 1.45) / 3);

    return (
      <>
        <line x1="38" y1="122" x2="322" y2="122" stroke="#94A3B8" strokeWidth="1.2" />
        <path d={wave} fill="none" stroke="#2563EB" strokeWidth="2.3" />
        <circle cx={p0x} cy={p0y} r="4.5" fill="#DC2626" />
        <circle cx={p1x} cy={p1y} r="4.5" fill="#DC2626" />
        <circle cx={p2x} cy={p2y} r="4.5" fill="#DC2626" />
        <line x1={p0x} y1={p0y - 10} x2={p1x} y2={p0y - 10} stroke="#059669" strokeWidth="1.6" />
        <text x={(p0x + p1x) / 2} y={p0y - 15} fontSize="9.5" fontWeight="700" fill="#059669" textAnchor="middle">T_d</text>
        <text x={p0x + 8} y={p0y + 10} fontSize="9.5" fontWeight="700" fill="#DC2626">x₀</text>
        <text x={p1x + 8} y={p1y - 4} fontSize="9.5" fontWeight="700" fill="#DC2626">x₁</text>
        <text x={p2x + 8} y={p2y - 4} fontSize="9.5" fontWeight="700" fill="#DC2626">x₂</text>
        <text x="170" y="190" fontSize="10" fontWeight="700" fill="#334155" textAnchor="middle">
          δ = ln(x₀/x₁) = ln(x₁/x₂) = γ T_d
        </text>
      </>
    );
  }

  if (kind === 'df-quality-factor') {
    const highQ = Array.from({ length: 120 }, (_, i) => {
      const t = i / 119;
      const x = 34 + t * 288;
      const y = 66 - 30 * Math.exp(-0.55 * t) * Math.cos(t * 12 * Math.PI);
      return `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
    }).join(' ');
    const lowQ = Array.from({ length: 120 }, (_, i) => {
      const t = i / 119;
      const x = 34 + t * 288;
      const y = 148 - 30 * Math.exp(-4.2 * t) * Math.cos(t * 10 * Math.PI);
      return `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
    }).join(' ');

    return (
      <>
        <line x1="34" y1="66" x2="322" y2="66" stroke="#CBD5E1" strokeWidth="1.2" />
        <path d={highQ} fill="none" stroke="#059669" strokeWidth="2" />
        <text x="40" y="28" fontSize="10" fontWeight="700" fill="#059669">High Q (e.g. Q = 20): minimal loss per cycle</text>

        <line x1="34" y1="148" x2="322" y2="148" stroke="#CBD5E1" strokeWidth="1.2" />
        <path d={lowQ} fill="none" stroke="#D97706" strokeWidth="2.2" />
        <text x="40" y="114" fontSize="10" fontWeight="700" fill="#B45309">Low Q (e.g. Q = 2): rapid decay in 1–2 cycles</text>
      </>
    );
  }

  if (kind === 'df-forced-oscillations') {
    return (
      <>
        <line x1="36" y1="42" x2="36" y2="162" stroke="#334155" strokeWidth="3.5" />
        <path d={springPath(36, 74, 154, 74, 6, 6)} fill="none" stroke="#2563EB" strokeWidth="2.2" />
        <line x1="36" y1="126" x2="84" y2="126" stroke="#475569" strokeWidth="2" />
        <rect x="84" y="114" width="38" height="24" rx="3" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.8" />
        <line x1="104" y1="126" x2="154" y2="126" stroke="#475569" strokeWidth="2" />
        <rect x="154" y="60" width="52" height="80" rx="6" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="2.2" />
        <text x="180" y="104" fontSize="12" fontWeight="700" fill="#1E3A8A" textAnchor="middle">m</text>

        <SvgArrow x1={206} y1={100} x2={278} y2={100} color="#DC2626" strokeWidth={2.8} id="df-fo-f" />
        <circle cx="294" cy="100" r="14" fill="#FEE2E2" stroke="#DC2626" strokeWidth="2" />
        <text x="294" y="104" fontSize="10" fontWeight="700" fill="#991B1B" textAnchor="middle">ω</text>
        <text x="246" y="84" fontSize="10" fontWeight="700" fill="#DC2626" textAnchor="middle">F₀ cos(ωt)</text>
        <text x="170" y="186" fontSize="9.5" fontWeight="700" fill="#334155" textAnchor="middle">
          ẍ + 2γẋ + ω₀²x = (F₀/m) cos(ωt)
        </text>
      </>
    );
  }

  if (kind === 'df-steady-state') {
    const drivePts = Array.from({ length: 90 }, (_, i) => {
      const t = i / 89;
      const x = 36 + t * 284;
      const y = 104 - 48 * Math.cos(t * 4 * Math.PI);
      return `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
    }).join(' ');
    const respPts = Array.from({ length: 90 }, (_, i) => {
      const t = i / 89;
      const x = 36 + t * 284;
      const y = 104 - 58 * Math.cos(t * 4 * Math.PI - 1.15);
      return `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
    }).join(' ');

    return (
      <>
        <line x1="36" y1="104" x2="326" y2="104" stroke="#94A3B8" strokeWidth="1.2" />
        <path d={drivePts} fill="none" stroke="#DC2626" strokeWidth="1.8" strokeDasharray="5 3" />
        <path d={respPts} fill="none" stroke="#2563EB" strokeWidth="2.5" />
        <SvgArrow x1={36} y1={42} x2={62} y2={42} color="#059669" strokeWidth={2} id="df-ss-phi" />
        <text x="72" y="45" fontSize="10" fontWeight="700" fill="#059669">Phase lag φ</text>
        <text x="256" y="34" fontSize="9.5" fontWeight="700" fill="#DC2626">Driver F(t)</text>
        <text x="234" y="178" fontSize="9.5" fontWeight="700" fill="#2563EB">Steady x_ss(t) = A cos(ωt − φ)</text>
      </>
    );
  }

  if (kind === 'df-transient-response') {
    const ssPts = Array.from({ length: 100 }, (_, i) => {
      const t = (i / 99) * 8;
      const x = 36 + (i / 99) * 284;
      const y = 106 - 44 * Math.cos(3.4 * t - 1.4);
      return `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
    }).join(' ');
    const totPts = Array.from({ length: 100 }, (_, i) => {
      const t = (i / 99) * 8;
      const x = 36 + (i / 99) * 284;
      const xss = 44 * Math.cos(3.4 * t - 1.4);
      const xtr = -44 * Math.exp(-0.5 * t) * Math.cos(2.6 * t - 1.4);
      const y = 106 - (xss + xtr);
      return `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
    }).join(' ');

    return (
      <>
        <line x1="36" y1="106" x2="326" y2="106" stroke="#94A3B8" strokeWidth="1.2" />
        <path d={ssPts} fill="none" stroke="#94A3B8" strokeWidth="1.7" strokeDasharray="4 3" />
        <path d={totPts} fill="none" stroke="#2563EB" strokeWidth="2.4" />
        <rect x="36" y="24" width="128" height="160" fill="#FEF3C7" fillOpacity="0.28" />
        <text x="100" y="40" fontSize="9.5" fontWeight="700" fill="#B45309" textAnchor="middle">Transient zone</text>
        <text x="242" y="40" fontSize="9.5" fontWeight="700" fill="#059669" textAnchor="middle">Steady-state regime</text>
        <text x="170" y="192" fontSize="9.5" fontWeight="700" fill="#2563EB" textAnchor="middle">x(t) = x_tr(t) + x_ss(t)</text>
      </>
    );
  }

  if (kind === 'df-resonance') {
    const curve = (zeta: number) =>
      Array.from({ length: 90 }, (_, i) => {
        const u = 0.05 + (i / 89) * 2.15;
        const x = 44 + (u / 2.2) * 276;
        const h = 1 / Math.hypot(1 - u * u, 2 * zeta * u);
        const y = 170 - Math.min(136, h * 26);
        return `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
      }).join(' ');

    const xRes = 44 + (1 / 2.2) * 276;
    return (
      <>
        <line x1="44" y1="170" x2="324" y2="170" stroke="#64748B" strokeWidth="1.4" />
        <line x1="44" y1="24" x2="44" y2="170" stroke="#64748B" strokeWidth="1.4" />
        <line x1={xRes} y1="28" x2={xRes} y2="170" stroke="#94A3B8" strokeDasharray="4 3" strokeWidth="1.3" />
        <path d={curve(0.1)} fill="none" stroke="#DC2626" strokeWidth="2.5" />
        <path d={curve(0.25)} fill="none" stroke="#2563EB" strokeWidth="2.1" />
        <path d={curve(0.55)} fill="none" stroke="#059669" strokeWidth="2" />
        <text x={xRes} y="185" fontSize="10" fontWeight="700" fill="#334155" textAnchor="middle">ω/ω₀ = 1</text>
        <text x="200" y="42" fontSize="9.5" fontWeight="700" fill="#DC2626">ζ = 0.10 (High Q)</text>
        <text x="200" y="62" fontSize="9.5" fontWeight="700" fill="#2563EB">ζ = 0.25</text>
        <text x="200" y="82" fontSize="9.5" fontWeight="700" fill="#059669">ζ = 0.55</text>
      </>
    );
  }

  if (kind === 'df-phase-difference') {
    const phiCurve = (zeta: number) =>
      Array.from({ length: 90 }, (_, i) => {
        const u = 0.04 + (i / 89) * 2.16;
        const x = 44 + (u / 2.2) * 276;
        const phi = Math.atan2(2 * zeta * u, 1 - u * u);
        const y = 170 - (phi / Math.PI) * 130;
        return `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
      }).join(' ');

    const xRes = 44 + (1 / 2.2) * 276;
    const y90 = 170 - 65;
    return (
      <>
        <line x1="44" y1="170" x2="324" y2="170" stroke="#64748B" strokeWidth="1.4" />
        <line x1="44" y1="30" x2="44" y2="170" stroke="#64748B" strokeWidth="1.4" />
        <line x1="44" y1={y90} x2="320" y2={y90} stroke="#CBD5E1" strokeDasharray="4 3" />
        <line x1={xRes} y1="34" x2={xRes} y2="170" stroke="#CBD5E1" strokeDasharray="4 3" />
        <path d={phiCurve(0.08)} fill="none" stroke="#DC2626" strokeWidth="2.4" />
        <path d={phiCurve(0.35)} fill="none" stroke="#2563EB" strokeWidth="2.1" />
        <circle cx={xRes} cy={y90} r="4.5" fill="#0F172A" />
        <text x="24" y="44" fontSize="9" fontWeight="700" fill="#475569">180°</text>
        <text x="26" y={y90 + 3} fontSize="9" fontWeight="700" fill="#0F172A">90°</text>
        <text x="30" y="172" fontSize="9" fontWeight="700" fill="#475569">0°</text>
        <text x={xRes} y="186" fontSize="9.5" fontWeight="700" fill="#334155" textAnchor="middle">ω = ω₀</text>
        <text x="196" y="76" fontSize="9.5" fontWeight="700" fill="#DC2626">Small ζ: sharp jump</text>
        <text x="196" y="128" fontSize="9.5" fontWeight="700" fill="#2563EB">Larger ζ: gradual</text>
      </>
    );
  }

  if (kind === 'df-power-absorption') {
    const pPts = Array.from({ length: 100 }, (_, i) => {
      const u = 0.2 + (i / 99) * 1.6;
      const x = 44 + ((u - 0.2) / 1.6) * 276;
      const z = 0.14;
      const p = (4 * z * z * u * u) / (Math.pow(1 - u * u, 2) + 4 * z * z * u * u);
      const y = 170 - p * 126;
      return `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
    }).join(' ');
    const x0 = 44 + ((1 - 0.2) / 1.6) * 276;
    const xL = 44 + ((0.86 - 0.2) / 1.6) * 276;
    const xR = 44 + ((1.14 - 0.2) / 1.6) * 276;

    return (
      <>
        <line x1="44" y1="170" x2="324" y2="170" stroke="#64748B" strokeWidth="1.4" />
        <line x1="44" y1="30" x2="44" y2="170" stroke="#64748B" strokeWidth="1.4" />
        <path d={pPts} fill="none" stroke="#059669" strokeWidth="2.6" />
        <line x1={xL} y1="107" x2={xR} y2="107" stroke="#DC2626" strokeWidth="2" />
        <circle cx={xL} cy="107" r="3.5" fill="#DC2626" />
        <circle cx={xR} cy="107" r="3.5" fill="#DC2626" />
        <text x={x0} y="96" fontSize="9.5" fontWeight="700" fill="#DC2626" textAnchor="middle">Δω = 2γ</text>
        <text x={x0} y="34" fontSize="10" fontWeight="700" fill="#059669" textAnchor="middle">⟨P⟩_max = F₀²/(2b)</text>
        <text x={x0} y="185" fontSize="9.5" fontWeight="700" fill="#334155" textAnchor="middle">ω = ω₀</text>
      </>
    );
  }

  if (kind === 'df-frequency-response') {
    const magPts = Array.from({ length: 85 }, (_, i) => {
      const u = 0.05 + (i / 84) * 2.35;
      const x = 44 + (u / 2.4) * 276;
      const h = 1 / Math.hypot(1 - u * u, 2 * 0.22 * u);
      const y = 104 - Math.min(72, h * 26);
      return `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
    }).join(' ');
    const xIso = 44 + (Math.SQRT2 / 2.4) * 276;

    return (
      <>
        <line x1="44" y1="104" x2="322" y2="104" stroke="#64748B" strokeWidth="1.3" />
        <line x1="44" y1="24" x2="44" y2="104" stroke="#64748B" strokeWidth="1.3" />
        <line x1="44" y1="78" x2="322" y2="78" stroke="#94A3B8" strokeDasharray="4 3" />
        <line x1={xIso} y1="26" x2={xIso} y2="178" stroke="#059669" strokeDasharray="4 3" strokeWidth="1.3" />
        <path d={magPts} fill="none" stroke="#2563EB" strokeWidth="2.4" />
        <text x="190" y="42" fontSize="9.5" fontWeight="700" fill="#2563EB">|H(u)| = A/(F₀/k)</text>
        <text x={xIso + 6} y="164" fontSize="9.5" fontWeight="700" fill="#059669">Isolation u &gt; √2</text>
        <text x="52" y="142" fontSize="9.5" fontWeight="600" fill="#475569">Roll-off ~ u⁻² (−40 dB/dec)</text>
      </>
    );
  }

  // df-mechanical-impedance
  const ox = 86;
  const oy = 128;
  return (
    <>
      <line x1="46" y1={oy} x2="306" y2={oy} stroke="#94A3B8" strokeWidth="1.3" />
      <line x1={ox} y1="24" x2={ox} y2="188" stroke="#94A3B8" strokeWidth="1.3" />
      <SvgArrow x1={ox} y1={oy} x2={226} y2={oy} color="#2563EB" strokeWidth={2.6} id="df-mi-r" />
      <SvgArrow x1={226} y1={oy} x2={226} y2={50} color="#D97706" strokeWidth={2.4} id="df-mi-x" />
      <SvgArrow x1={ox} y1={oy} x2={226} y2={50} color="#DC2626" strokeWidth={2.8} id="df-mi-z" />
      <text x="156" y={oy + 16} fontSize="10" fontWeight="700" fill="#2563EB" textAnchor="middle">R_m = b</text>
      <text x="234" y="92" fontSize="10" fontWeight="700" fill="#B45309">X_m = ωm − k/ω</text>
      <text x="142" y="76" fontSize="10.5" fontWeight="700" fill="#DC2626" textAnchor="end">|Z_m|</text>
      <text x={ox + 26} y={oy - 10} fontSize="10" fontWeight="700" fill="#334155">θ_v</text>
    </>
  );
}

export function DampedForcedPracticeSvgContent({
  diagram,
}: {
  diagram: Extract<PracticeQuestion['diagram'], { title: string }>;
}) {
  if (diagram.kind === 'df-underdamped-peaks') {
    const wave = Array.from({ length: 110 }, (_, i) => {
      const t = i / 109;
      const x = 32 + t * 256;
      const y = 114 - 72 * Math.exp(-t) * Math.cos(t * 8 * Math.PI);
      return `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
    }).join(' ');
    const x0 = 32;
    const y0 = 114 - 72;
    const x4 = 32 + 256;
    const y4 = 114 - 72 * Math.exp(-1);

    return (
      <>
        <line x1="32" y1="114" x2="294" y2="114" stroke="#94A3B8" strokeWidth="1.2" />
        <path d={wave} fill="none" stroke="#2563EB" strokeWidth="2.2" />
        <circle cx={x0} cy={y0} r="4.5" fill="#DC2626" />
        <circle cx={x4} cy={y4} r="4.5" fill="#DC2626" />
        <text x={x0 + 6} y={y0 - 6} fontSize="9.5" fontWeight="700" fill="#DC2626">x₀ = 10.0 cm</text>
        <text x={x4 - 4} y={y4 - 8} fontSize="9.5" fontWeight="700" fill="#DC2626" textAnchor="end">x₄ = 3.68 cm</text>
        <text x="160" y="172" fontSize="10" fontWeight="700" fill="#334155" textAnchor="middle">N = 4 complete cycles</text>
      </>
    );
  }

  if (diagram.kind === 'df-resonance-bandwidth') {
    const pPts = Array.from({ length: 100 }, (_, i) => {
      const w = 40 + (i / 99) * 20;
      const x = 34 + ((w - 40) / 20) * 252;
      const gamma = 2;
      const p = 1 / (1 + Math.pow((w - 50) / gamma, 2));
      const y = 152 - p * 110;
      return `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
    }).join(' ');
    const x0 = 34 + 0.5 * 252;
    const x1 = 34 + ((48 - 40) / 20) * 252;
    const x2 = 34 + ((52 - 40) / 20) * 252;

    return (
      <>
        <line x1="34" y1="152" x2="290" y2="152" stroke="#64748B" strokeWidth="1.3" />
        <line x1="34" y1="30" x2="34" y2="152" stroke="#64748B" strokeWidth="1.3" />
        <path d={pPts} fill="none" stroke="#059669" strokeWidth="2.5" />
        <line x1={x1} y1="97" x2={x2} y2="97" stroke="#DC2626" strokeWidth="2" />
        <circle cx={x1} cy="97" r="3.8" fill="#DC2626" />
        <circle cx={x2} cy="97" r="3.8" fill="#DC2626" />
        <text x={x0} y="32" fontSize="9.5" fontWeight="700" fill="#059669" textAnchor="middle">⟨P⟩_max = 24.0 W at ω₀ = 50</text>
        <text x={x1 - 6} y="92" fontSize="9" fontWeight="700" fill="#DC2626" textAnchor="end">ω₁ = 48</text>
        <text x={x2 + 6} y="92" fontSize="9" fontWeight="700" fill="#DC2626" textAnchor="start">ω₂ = 52</text>
        <text x={x0} y="172" fontSize="9.5" fontWeight="700" fill="#334155" textAnchor="middle">ω (rad/s)</text>
      </>
    );
  }

  // df-impedance-phasor
  return (
    <>
      <line x1="56" y1="138" x2="270" y2="138" stroke="#94A3B8" strokeWidth="1.2" />
      <line x1="70" y1="30" x2="70" y2="158" stroke="#94A3B8" strokeWidth="1.2" />
      <SvgArrow x1={70} y1={138} x2={206} y2={138} color="#2563EB" strokeWidth={2.5} id="pq-df-r" />
      <SvgArrow x1={206} y1={138} x2={206} y2={56} color="#D97706" strokeWidth={2.5} id="pq-df-x" />
      <SvgArrow x1={70} y1={138} x2={206} y2={56} color="#DC2626" strokeWidth={2.8} id="pq-df-z" />
      <text x="138" y="156" fontSize="10" fontWeight="700" fill="#2563EB" textAnchor="middle">R_m = 8.0 N·s/m</text>
      <text x="212" y="98" fontSize="9.5" fontWeight="700" fill="#B45309">X_m = 6.0</text>
      <text x="130" y="84" fontSize="10" fontWeight="700" fill="#DC2626" textAnchor="end">|Z_m|</text>
      <text x="160" y="26" fontSize="10" fontWeight="700" fill="#334155" textAnchor="middle">F₀ = 50 N, v_max = F₀ / |Z_m|</text>
    </>
  );
}
