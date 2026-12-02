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
  const lead = Math.min(9, len * 0.16);
  const bodyLen = Math.max(6, len - 2 * lead);
  const pts: string[] = [`M ${x1.toFixed(1)} ${y1.toFixed(1)}`];
  pts.push(`L ${(x1 + ux * lead).toFixed(1)} ${(y1 + uy * lead).toFixed(1)}`);
  const steps = coils * 2;
  for (let i = 1; i < steps; i += 1) {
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

export const COUPLED_OSCILLATIONS_DIAGRAM_KINDS = new Set<string>([
  'co-coupled-oscillators',
  'co-two-coupled',
  'co-normal-coords',
  'co-normal-modes',
  'co-normal-frequencies',
  'co-eigenvalue',
  'co-orthogonality',
  'co-coupled-pendulums',
  'co-coupled-springs',
  'co-energy-transfer',
  'co-beating',
  'co-many-particle',
  'co-continuous-modes',
]);

export function CoupledOscillationsTopicSvgContent({
  kind,
  w,
  h,
}: {
  kind: TopicDiagramSpec['kind'];
  w: number;
  h: number;
}) {
  if (kind === 'co-coupled-oscillators') {
    return (
      <>
        <line x1="28" y1="68" x2="28" y2="146" stroke="#334155" strokeWidth="3.5" />
        <line x1={w - 28} y1="68" x2={w - 28} y2="146" stroke="#334155" strokeWidth="3.5" />
        <line x1="28" y1="146" x2={w - 28} y2="146" stroke="#94A3B8" strokeWidth="1.5" />

        <path d={springPath(28, 120, 96, 120, 5, 6)} fill="none" stroke="#64748B" strokeWidth="1.8" />
        <rect x="96" y="96" width="44" height="48" rx="5" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2" />
        <text x="118" y="124" fontSize="11" fontWeight="700" fill="#1E40AF" textAnchor="middle">m₁</text>

        <path d={springPath(140, 120, 224, 120, 6, 7)} fill="none" stroke="#D97706" strokeWidth="2.1" />
        <text x="182" y="102" fontSize="10" fontWeight="700" fill="#B45309" textAnchor="middle">k_c</text>

        <rect x="224" y="96" width="44" height="48" rx="5" fill="#FEE2E2" stroke="#DC2626" strokeWidth="2" />
        <text x="246" y="124" fontSize="11" fontWeight="700" fill="#991B1B" textAnchor="middle">m₂</text>
        <path d={springPath(268, 120, w - 28, 120, 5, 6)} fill="none" stroke="#64748B" strokeWidth="1.8" />

        <text x="62" y="102" fontSize="10" fontWeight="600" fill="#475569" textAnchor="middle">k₁</text>
        <text x={w - 62} y="102" fontSize="10" fontWeight="600" fill="#475569" textAnchor="middle">k₂</text>

        <SvgArrow x1={118} y1={72} x2={152} y2={72} color="#2563EB" strokeWidth={2.2} id="co-x1" />
        <text x="135" y="62" fontSize="10" fontWeight="700" fill="#2563EB" textAnchor="middle">x₁</text>

        <SvgArrow x1={246} y1={72} x2={278} y2={72} color="#DC2626" strokeWidth={2.2} id="co-x2" />
        <text x="262" y="62" fontSize="10" fontWeight="700" fill="#DC2626" textAnchor="middle">x₂</text>

        <text x={w / 2} y="176" fontSize="10" fontWeight="600" fill="#334155" textAnchor="middle">
          Coupling force on m₁: F_c = k_c (x₂ − x₁)
        </text>
      </>
    );
  }

  if (kind === 'co-two-coupled') {
    return (
      <>
        <rect x="28" y="22" width={w - 56} height="48" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
        <text x={w / 2} y="42" fontSize="10" fontWeight="700" fill="#0F172A" textAnchor="middle">
          Coupled Physical Coordinates: x₁(t), x₂(t)
        </text>
        <text x={w / 2} y="59" fontSize="9.5" fill="#475569" textAnchor="middle">
          m ẍ₁ = −(k+k_c)x₁ + k_c x₂  |  m ẍ₂ = k_c x₁ − (k+k_c)x₂
        </text>

        <SvgArrow x1={118} y1={70} x2={96} y2={98} color="#2563EB" strokeWidth={2} id="ctc-l" />
        <SvgArrow x1={242} y1={70} x2={264} y2={98} color="#DC2626" strokeWidth={2} id="ctc-r" />

        <rect x="24" y="102" width="146" height="82" rx="6" fill="#EFF6FF" stroke="#93C5FD" />
        <text x="97" y="122" fontSize="10" fontWeight="700" fill="#1D4ED8" textAnchor="middle">Sum: x₊ = x₁ + x₂</text>
        <text x="97" y="144" fontSize="10" fill="#1E3A8A" textAnchor="middle">ẍ₊ + (k/m) x₊ = 0</text>
        <text x="97" y="166" fontSize="9.5" fontWeight="600" fill="#2563EB" textAnchor="middle">ω₁ = √(k / m)</text>

        <rect x="190" y="102" width="146" height="82" rx="6" fill="#FEF2F2" stroke="#FCA5A5" />
        <text x="263" y="122" fontSize="10" fontWeight="700" fill="#B91C1C" textAnchor="middle">Diff: x₋ = x₁ − x₂</text>
        <text x="263" y="144" fontSize="10" fill="#7F1D1D" textAnchor="middle">ẍ₋ + ((k+2k_c)/m)x₋ = 0</text>
        <text x="263" y="166" fontSize="9.5" fontWeight="600" fill="#DC2626" textAnchor="middle">ω₂ = √((k+2k_c)/m)</text>
      </>
    );
  }

  if (kind === 'co-normal-coords') {
    const cx = 180;
    const cy = 108;
    return (
      <>
        <line x1="60" y1={cy} x2="300" y2={cy} stroke="#94A3B8" strokeWidth="1.4" />
        <line x1={cx} y1="22" x2={cx} y2="192" stroke="#94A3B8" strokeWidth="1.4" />
        <text x="306" y={cy + 4} fontSize="10" fontWeight="700" fill="#475569">x₁</text>
        <text x={cx + 6} y="28" fontSize="10" fontWeight="700" fill="#475569">x₂</text>

        {/* Equipotential ellipse rotated 45 deg */}
        <ellipse
          cx={cx}
          cy={cy}
          rx="74"
          ry="34"
          transform={`rotate(-45 ${cx} ${cy})`}
          fill="#EFF6FF"
          fillOpacity="0.65"
          stroke="#60A5FA"
          strokeWidth="1.8"
        />
        <ellipse
          cx={cx}
          cy={cy}
          rx="46"
          ry="21"
          transform={`rotate(-45 ${cx} ${cy})`}
          fill="none"
          stroke="#93C5FD"
          strokeWidth="1.4"
          strokeDasharray="4 3"
        />

        {/* Normal coordinate principal axes q1 (45 deg) and q2 (135 deg) */}
        <SvgArrow x1={cx - 58} y1={cy + 58} x2={cx + 66} y2={cy - 66} color="#2563EB" strokeWidth={2.4} id="nc-q1" />
        <SvgArrow x1={cx + 46} y1={cy + 46} x2={cx - 52} y2={cy - 52} color="#DC2626" strokeWidth={2.4} id="nc-q2" />
        <text x={cx + 70} y={cy - 64} fontSize="10" fontWeight="700" fill="#2563EB">q₁ (soft)</text>
        <text x={cx - 110} y={cy - 54} fontSize="10" fontWeight="700" fill="#DC2626">q₂ (stiff)</text>
      </>
    );
  }

  if (kind === 'co-normal-modes') {
    return (
      <>
        {/* Mode 1 row */}
        <text x="24" y="28" fontSize="10" fontWeight="700" fill="#2563EB">Mode 1 (In-Phase, ω₁): x₁ = +x₂</text>
        <line x1="24" y1="74" x2={w - 24} y2="74" stroke="#CBD5E1" strokeWidth="1.5" />
        <path d={springPath(28, 60, 102, 60, 4, 5)} fill="none" stroke="#64748B" strokeWidth="1.6" />
        <rect x="102" y="44" width="32" height="30" rx="4" fill="#DBEAFE" stroke="#2563EB" strokeWidth="1.8" />
        <path d={springPath(134, 60, 232, 60, 6, 5)} fill="none" stroke="#94A3B8" strokeWidth="1.6" />
        <rect x="232" y="44" width="32" height="30" rx="4" fill="#DBEAFE" stroke="#2563EB" strokeWidth="1.8" />
        <path d={springPath(264, 60, w - 28, 60, 4, 5)} fill="none" stroke="#64748B" strokeWidth="1.6" />
        <SvgArrow x1={118} y1={38} x2={146} y2={38} color="#2563EB" strokeWidth={2.2} id="cnm-1a" />
        <SvgArrow x1={248} y1={38} x2={276} y2={38} color="#2563EB" strokeWidth={2.2} id="cnm-1b" />

        {/* Mode 2 row */}
        <text x="24" y="114" fontSize="10" fontWeight="700" fill="#DC2626">Mode 2 (Antisymmetric, ω₂): x₁ = −x₂</text>
        <line x1="24" y1="166" x2={w - 24} y2="166" stroke="#CBD5E1" strokeWidth="1.5" />
        <path d={springPath(28, 152, 84, 152, 4, 5)} fill="none" stroke="#64748B" strokeWidth="1.6" />
        <rect x="84" y="136" width="32" height="30" rx="4" fill="#FEE2E2" stroke="#DC2626" strokeWidth="1.8" />
        <path d={springPath(116, 152, 244, 152, 8, 6)} fill="none" stroke="#D97706" strokeWidth="2" />
        <circle cx="180" cy="152" r="4" fill="#0F172A" />
        <text x="180" y="184" fontSize="9.5" fontWeight="700" fill="#0F172A" textAnchor="middle">Node (v = 0)</text>
        <rect x="244" y="136" width="32" height="30" rx="4" fill="#FEE2E2" stroke="#DC2626" strokeWidth="1.8" />
        <path d={springPath(276, 152, w - 28, 152, 4, 5)} fill="none" stroke="#64748B" strokeWidth="1.6" />
        <SvgArrow x1={100} y1={130} x2={70} y2={130} color="#DC2626" strokeWidth={2.2} id="cnm-2a" />
        <SvgArrow x1={260} y1={130} x2={290} y2={130} color="#DC2626" strokeWidth={2.2} id="cnm-2b" />
      </>
    );
  }

  if (kind === 'co-normal-frequencies') {
    const gx0 = 56;
    const gx1 = w - 34;
    const gy0 = 30;
    const gy1 = 172;
    const y1 = 128;
    const pts2: string[] = [];
    for (let i = 0; i <= 40; i += 1) {
      const f = i / 40;
      const x = gx0 + f * (gx1 - gx0);
      const y = y1 - 80 * (Math.sqrt(1 + 2.2 * f) - 1);
      pts2.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`);
    }
    return (
      <>
        <line x1={gx0} y1={gy1} x2={gx1} y2={gy1} stroke="#64748B" strokeWidth="1.6" />
        <line x1={gx0} y1={gy0} x2={gx0} y2={gy1} stroke="#64748B" strokeWidth="1.6" />
        <text x={gx1 - 4} y={gy1 + 16} fontSize="10" fontWeight="600" fill="#475569" textAnchor="end">Coupling k_c</text>
        <text x="16" y="42" fontSize="10" fontWeight="700" fill="#0F172A">ω</text>

        <line x1={gx0} y1={y1} x2={gx1} y2={y1} stroke="#2563EB" strokeWidth="2.5" />
        <path d={pts2.join(' ')} fill="none" stroke="#DC2626" strokeWidth="2.5" />

        <text x={gx1 - 6} y={y1 + 14} fontSize="10" fontWeight="700" fill="#2563EB" textAnchor="end">ω₁ = √(k/m)</text>
        <text x={gx1 - 6} y="54" fontSize="10" fontWeight="700" fill="#DC2626" textAnchor="end">ω₂ = √((k+2k_c)/m)</text>

        <SvgArrow x1={238} y1={y1 - 4} x2={238} y2={78} color="#059669" strokeWidth={1.8} id="cnf-gap" />
        <text x="246" y="102" fontSize="9.5" fontWeight="700" fill="#059669">Splitting Δω</text>
      </>
    );
  }

  if (kind === 'co-eigenvalue') {
    const ox = 110;
    const oy = 166;
    return (
      <>
        <line x1="36" y1={oy} x2="320" y2={oy} stroke="#CBD5E1" strokeWidth="1.4" />
        <line x1={ox} y1="20" x2={ox} y2="188" stroke="#CBD5E1" strokeWidth="1.4" />

        {/* Invariant ray v1 */}
        <line x1={ox} y1={oy} x2="292" y2="90" stroke="#93C5FD" strokeWidth="1.5" strokeDasharray="4 3" />
        <SvgArrow x1={ox} y1={oy} x2={252} y2={106} color="#2563EB" strokeWidth={2.5} id="cev-dv1" />
        <SvgArrow x1={ox} y1={oy} x2={192} y2={132} color="#1D4ED8" strokeWidth={3} id="cev-v1" />
        <text x="260" y="104" fontSize="10" fontWeight="700" fill="#2563EB">D v₁ = ω₁² v₁</text>

        {/* Invariant ray v2 */}
        <line x1={ox} y1={oy} x2="54" y2="28" stroke="#FCA5A5" strokeWidth="1.5" strokeDasharray="4 3" />
        <SvgArrow x1={ox} y1={oy} x2={64} y2={52} color="#DC2626" strokeWidth={2.5} id="cev-dv2" />
        <SvgArrow x1={ox} y1={oy} x2={88} y2={112} color="#991B1B" strokeWidth={3} id="cev-v2" />
        <text x="72" y="48" fontSize="10" fontWeight="700" fill="#DC2626">D v₂ = ω₂² v₂</text>

        <text x="232" y="42" fontSize="10" fontWeight="700" fill="#334155">Invariant Eigendirections</text>
      </>
    );
  }

  if (kind === 'co-orthogonality') {
    return (
      <>
        {/* Left: Physical space non-orthogonal */}
        <rect x="20" y="20" width="150" height="168" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
        <text x="95" y="38" fontSize="10" fontWeight="700" fill="#334155" textAnchor="middle">Physical Space (x₁, x₂)</text>
        <line x1="42" y1="142" x2="154" y2="142" stroke="#CBD5E1" strokeWidth="1.2" />
        <line x1="82" y1="54" x2="82" y2="168" stroke="#CBD5E1" strokeWidth="1.2" />
        <SvgArrow x1={82} y1={142} x2={140} y2={92} color="#2563EB" strokeWidth={2.4} id="co-o1" />
        <SvgArrow x1={82} y1={142} x2={44} y2={78} color="#DC2626" strokeWidth={2.4} id="co-o2" />
        <text x="144" y="88" fontSize="9.5" fontWeight="700" fill="#2563EB">v₁</text>
        <text x="36" y="72" fontSize="9.5" fontWeight="700" fill="#DC2626">v₂</text>
        <text x="95" y="178" fontSize="9.5" fontWeight="600" fill="#64748B" textAnchor="middle">v₁ · v₂ ≠ 0</text>

        {/* Right: Mass-weighted orthogonal */}
        <rect x="190" y="20" width="150" height="168" rx="6" fill="#EFF6FF" stroke="#93C5FD" />
        <text x="265" y="38" fontSize="10" fontWeight="700" fill="#1D4ED8" textAnchor="middle">M-Weighted Space</text>
        <line x1="212" y1="142" x2="324" y2="142" stroke="#BFDBFE" strokeWidth="1.2" />
        <line x1="254" y1="54" x2="254" y2="168" stroke="#BFDBFE" strokeWidth="1.2" />
        <SvgArrow x1={254} y1={142} x2={306} y2={106} color="#2563EB" strokeWidth={2.4} id="co-m1" />
        <SvgArrow x1={254} y1={142} x2={218} y2={90} color="#DC2626" strokeWidth={2.4} id="co-m2" />
        <path d="M 263 136 L 257 127 L 248 133" fill="none" stroke="#059669" strokeWidth="1.8" />
        <text x="265" y="178" fontSize="9.5" fontWeight="700" fill="#059669" textAnchor="middle">v₁ᵀ M v₂ = 0 (90°)</text>
      </>
    );
  }

  if (kind === 'co-coupled-pendulums') {
    const p1x = 122;
    const p2x = 238;
    const py = 28;
    const b1x = 140;
    const b1y = 162;
    const b2x = 252;
    const b2y = 162;
    const ax1 = (p1x + b1x) / 2;
    const ax2 = (p2x + b2x) / 2;
    const ay = (py + b1y) / 2;
    return (
      <>
        <line x1="76" y1={py} x2="284" y2={py} stroke="#334155" strokeWidth="3.5" />
        <line x1={p1x} y1={py} x2={p1x} y2="168" stroke="#CBD5E1" strokeWidth="1.2" strokeDasharray="4 3" />
        <line x1={p2x} y1={py} x2={p2x} y2="168" stroke="#CBD5E1" strokeWidth="1.2" strokeDasharray="4 3" />

        <line x1={p1x} y1={py} x2={b1x} y2={b1y} stroke="#1E40AF" strokeWidth="2.2" />
        <line x1={p2x} y1={py} x2={b2x} y2={b2y} stroke="#991B1B" strokeWidth="2.2" />

        <path d={springPath(ax1, ay, ax2, ay, 6, 6)} fill="none" stroke="#D97706" strokeWidth="2" />
        <text x={(ax1 + ax2) / 2} y={ay - 10} fontSize="10" fontWeight="700" fill="#B45309" textAnchor="middle">k_c at ℓ_c</text>

        <circle cx={b1x} cy={b1y} r="12" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2" />
        <text x={b1x} y={b1y + 4} fontSize="10" fontWeight="700" fill="#1E40AF" textAnchor="middle">m</text>
        <circle cx={b2x} cy={b2y} r="12" fill="#FEE2E2" stroke="#DC2626" strokeWidth="2" />
        <text x={b2x} y={b2y + 4} fontSize="10" fontWeight="700" fill="#991B1B" textAnchor="middle">m</text>

        <text x={p1x + 12} y="76" fontSize="10" fontWeight="700" fill="#2563EB">θ₁</text>
        <text x={p2x + 10} y="76" fontSize="10" fontWeight="700" fill="#DC2626">θ₂</text>
        <text x={w / 2} y="196" fontSize="10" fontWeight="600" fill="#334155" textAnchor="middle">
          ω₁ = √(g/L),   ω₂ = √(g/L + 2k_c(ℓ_c/L)²/m)
        </text>
      </>
    );
  }

  if (kind === 'co-coupled-springs') {
    return (
      <>
        <text x="24" y="28" fontSize="10" fontWeight="700" fill="#2563EB">Fixed-Wall Pair (k₁, k₂ &gt; 0): ω₁, ω₂ &gt; 0</text>
        <line x1="28" y1="42" x2="28" y2="82" stroke="#334155" strokeWidth="3" />
        <line x1={w - 28} y1="42" x2={w - 28} y2="82" stroke="#334155" strokeWidth="3" />
        <path d={springPath(28, 62, 92, 62, 4, 5)} fill="none" stroke="#64748B" strokeWidth="1.6" />
        <rect x="92" y="48" width="32" height="28" rx="4" fill="#DBEAFE" stroke="#2563EB" strokeWidth="1.8" />
        <path d={springPath(124, 62, 236, 62, 7, 5)} fill="none" stroke="#D97706" strokeWidth="1.8" />
        <rect x="236" y="48" width="32" height="28" rx="4" fill="#FEE2E2" stroke="#DC2626" strokeWidth="1.8" />
        <path d={springPath(268, 62, w - 28, 62, 4, 5)} fill="none" stroke="#64748B" strokeWidth="1.6" />

        <text x="24" y="118" fontSize="10" fontWeight="700" fill="#059669">Free-End Diatomic Molecule (k₁ = k₂ = 0)</text>
        <circle cx="106" cy="154" r="15" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2" />
        <text x="106" y="158" fontSize="10" fontWeight="700" fill="#1E40AF" textAnchor="middle">m₁</text>
        <path d={springPath(121, 154, 239, 154, 7, 6)} fill="none" stroke="#059669" strokeWidth="2" />
        <circle cx="254" cy="154" r="15" fill="#FEE2E2" stroke="#DC2626" strokeWidth="2" />
        <text x="254" y="158" fontSize="10" fontWeight="700" fill="#991B1B" textAnchor="middle">m₂</text>
        <text x={w / 2} y="190" fontSize="10" fontWeight="700" fill="#059669" textAnchor="middle">
          ω₁ = 0 (CM drift),   ω₂ = √(k_c / μ)
        </text>
      </>
    );
  }

  if (kind === 'co-energy-transfer') {
    const gx0 = 46;
    const gx1 = w - 26;
    const gyTop = 40;
    const gyBot = 166;
    const p1: string[] = [];
    const p2: string[] = [];
    for (let i = 0; i <= 80; i += 1) {
      const f = i / 80;
      const x = gx0 + f * (gx1 - gx0);
      const e1 = Math.pow(Math.cos(Math.PI * f), 2);
      const e2 = Math.pow(Math.sin(Math.PI * f), 2);
      p1.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${(gyBot - e1 * (gyBot - gyTop)).toFixed(1)}`);
      p2.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${(gyBot - e2 * (gyBot - gyTop)).toFixed(1)}`);
    }
    const tx = gx0 + 0.5 * (gx1 - gx0);
    return (
      <>
        <line x1={gx0} y1={gyBot} x2={gx1} y2={gyBot} stroke="#64748B" strokeWidth="1.5" />
        <line x1={gx0} y1={gyTop - 10} x2={gx0} y2={gyBot} stroke="#64748B" strokeWidth="1.5" />
        <line x1={gx0} y1={gyTop} x2={gx1} y2={gyTop} stroke="#0F172A" strokeWidth="1.3" strokeDasharray="4 3" />
        <line x1={tx} y1={gyTop} x2={tx} y2={gyBot} stroke="#94A3B8" strokeWidth="1.2" strokeDasharray="3 3" />

        <path d={p1.join(' ')} fill="none" stroke="#2563EB" strokeWidth="2.4" />
        <path d={p2.join(' ')} fill="none" stroke="#DC2626" strokeWidth="2.4" />

        <text x={gx0 + 6} y={gyTop - 14} fontSize="10" fontWeight="700" fill="#0F172A">E_tot = const</text>
        <text x={gx0 + 26} y="78" fontSize="10" fontWeight="700" fill="#2563EB">E₁(t)</text>
        <text x={tx - 24} y="66" fontSize="10" fontWeight="700" fill="#DC2626">E₂(t)</text>
        <text x={tx} y={gyBot + 16} fontSize="9.5" fontWeight="700" fill="#334155" textAnchor="middle">
          t_transfer = π/(ω₂ − ω₁)
        </text>
      </>
    );
  }

  if (kind === 'co-beating') {
    const gx0 = 36;
    const gx1 = w - 24;
    const mid1 = 70;
    const mid2 = 152;
    const amp = 32;
    const carrier1: string[] = [];
    const envTop1: string[] = [];
    const envBot1: string[] = [];
    const carrier2: string[] = [];
    for (let i = 0; i <= 140; i += 1) {
      const f = i / 140;
      const x = gx0 + f * (gx1 - gx0);
      const slow = Math.PI * f;
      const fast = 16 * Math.PI * f;
      const y1 = mid1 - amp * Math.cos(slow) * Math.cos(fast);
      const y2 = mid2 - amp * Math.sin(slow) * Math.sin(fast);
      carrier1.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y1.toFixed(1)}`);
      carrier2.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y2.toFixed(1)}`);
      envTop1.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${(mid1 - amp * Math.abs(Math.cos(slow))).toFixed(1)}`);
      envBot1.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${(mid1 + amp * Math.abs(Math.cos(slow))).toFixed(1)}`);
    }
    return (
      <>
        <text x={gx0} y="24" fontSize="10" fontWeight="700" fill="#2563EB">x₁(t) = x₀ cos(ω_mod t) cos(ω_avg t)</text>
        <line x1={gx0} y1={mid1} x2={gx1} y2={mid1} stroke="#CBD5E1" strokeWidth="1.2" />
        <path d={envTop1.join(' ')} fill="none" stroke="#93C5FD" strokeWidth="1.4" strokeDasharray="4 3" />
        <path d={envBot1.join(' ')} fill="none" stroke="#93C5FD" strokeWidth="1.4" strokeDasharray="4 3" />
        <path d={carrier1.join(' ')} fill="none" stroke="#2563EB" strokeWidth="1.8" />

        <text x={gx0} y="114" fontSize="10" fontWeight="700" fill="#DC2626">x₂(t) = x₀ sin(ω_mod t) sin(ω_avg t)</text>
        <line x1={gx0} y1={mid2} x2={gx1} y2={mid2} stroke="#CBD5E1" strokeWidth="1.2" />
        <path d={carrier2.join(' ')} fill="none" stroke="#DC2626" strokeWidth="1.8" />
      </>
    );
  }

  if (kind === 'co-many-particle') {
    const N = 6;
    const xL = 38;
    const xR = w - 38;
    const chainY = 58;
    const pts = Array.from({ length: N }, (_, i) => {
      const j = i + 1;
      const x = xL + (j / (N + 1)) * (xR - xL);
      const u = 18 * Math.sin((j * 2 * Math.PI) / (N + 1));
      return { x, y: chainY - u };
    });

    const gx0 = 64;
    const gx1 = w - 42;
    const gy0 = 104;
    const gy1 = 178;
    const disp: string[] = [];
    for (let i = 0; i <= 40; i += 1) {
      const f = i / 40;
      const x = gx0 + f * (gx1 - gx0);
      const y = gy1 - (gy1 - gy0) * Math.sin(0.5 * f * Math.PI);
      disp.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`);
    }

    return (
      <>
        <text x="24" y="22" fontSize="10" fontWeight="700" fill="#1E40AF">Discrete N = 6 Chain (Mode n = 2)</text>
        <line x1={xL} y1={chainY - 22} x2={xL} y2={chainY + 22} stroke="#334155" strokeWidth="3" />
        <line x1={xR} y1={chainY - 22} x2={xR} y2={chainY + 22} stroke="#334155" strokeWidth="3" />
        <line x1={xL} y1={chainY} x2={xR} y2={chainY} stroke="#CBD5E1" strokeWidth="1.2" strokeDasharray="3 3" />
        {pts.map((p, idx) => (
          <g key={idx}>
            {idx === 0 && <line x1={xL} y1={chainY} x2={p.x} y2={p.y} stroke="#64748B" strokeWidth="1.6" />}
            {idx > 0 && <line x1={pts[idx - 1].x} y1={pts[idx - 1].y} x2={p.x} y2={p.y} stroke="#64748B" strokeWidth="1.6" />}
            {idx === pts.length - 1 && <line x1={p.x} y1={p.y} x2={xR} y2={chainY} stroke="#64748B" strokeWidth="1.6" />}
            <circle cx={p.x} cy={p.y} r="6" fill="#2563EB" stroke="#1E3A8A" strokeWidth="1.2" />
          </g>
        ))}

        {/* Dispersion mini graph */}
        <line x1={gx0} y1={gy1} x2={gx1} y2={gy1} stroke="#64748B" strokeWidth="1.4" />
        <line x1={gx0} y1={gy0 - 8} x2={gx0} y2={gy1} stroke="#64748B" strokeWidth="1.4" />
        <line x1={gx0} y1={gy0} x2={gx1} y2={gy0} stroke="#DC2626" strokeWidth="1.2" strokeDasharray="4 3" />
        <path d={disp.join(' ')} fill="none" stroke="#059669" strokeWidth="2.4" />
        <text x="20" y={gy0 + 6} fontSize="9.5" fontWeight="700" fill="#DC2626">2√(k/m)</text>
        <text x={gx1} y={gy1 + 14} fontSize="9.5" fontWeight="600" fill="#475569" textAnchor="end">κa = π</text>
        <text x="195" y="132" fontSize="9.5" fontWeight="700" fill="#059669">ω_n = 2√(k/m) sin(κ_n a / 2)</text>
      </>
    );
  }

  // co-continuous-modes
  const x0 = 56;
  const x1 = w - 42;
  const drawMode = (modeN: number, cy: number, color: string, label: string) => {
    const pos: string[] = [];
    const neg: string[] = [];
    for (let i = 0; i <= 70; i += 1) {
      const f = i / 70;
      const x = x0 + f * (x1 - x0);
      const yOff = 17 * Math.sin(modeN * Math.PI * f);
      pos.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${(cy - yOff).toFixed(1)}`);
      neg.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${(cy + yOff).toFixed(1)}`);
    }
    return (
      <g key={modeN}>
        <line x1={x0} y1={cy} x2={x1} y2={cy} stroke="#CBD5E1" strokeWidth="1.2" />
        <path d={pos.join(' ')} fill="none" stroke={color} strokeWidth="2.2" />
        <path d={neg.join(' ')} fill="none" stroke={color} strokeWidth="1.4" strokeDasharray="4 3" />
        <circle cx={x0} cy={cy} r="3" fill="#0F172A" />
        <circle cx={x1} cy={cy} r="3" fill="#0F172A" />
        <text x="22" y={cy + 4} fontSize="9.5" fontWeight="700" fill={color}>{label}</text>
      </g>
    );
  };
  return (
    <>
      {drawMode(1, 46, '#2563EB', 'n=1')}
      {drawMode(2, 104, '#059669', 'n=2')}
      {drawMode(3, 162, '#DC2626', 'n=3')}
      <text x={w / 2} y="196" fontSize="10" fontWeight="700" fill="#334155" textAnchor="middle">
        Continuous String Harmonics: ωₙ = n π c / L
      </text>
    </>
  );
}

export function CoupledOscillationsPracticeSvgContent({
  diagram,
}: {
  diagram: Extract<NonNullable<PracticeQuestion['diagram']>, { title: string }>;
}) {
  if (diagram.kind === 'co-two-oscillator-modes') {
    return (
      <>
        <text x="16" y="24" fontSize="10" fontWeight="700" fill="#2563EB">Mode 1 (+1, +1): k = 16 N/m, m = 1 kg</text>
        <path d={springPath(22, 54, 78, 54, 4, 5)} fill="none" stroke="#64748B" strokeWidth="1.5" />
        <rect x="78" y="40" width="32" height="28" rx="4" fill="#DBEAFE" stroke="#2563EB" strokeWidth="1.8" />
        <path d={springPath(110, 54, 210, 54, 6, 5)} fill="none" stroke="#94A3B8" strokeWidth="1.6" />
        <rect x="210" y="40" width="32" height="28" rx="4" fill="#DBEAFE" stroke="#2563EB" strokeWidth="1.8" />
        <path d={springPath(242, 54, 298, 54, 4, 5)} fill="none" stroke="#64748B" strokeWidth="1.5" />
        <SvgArrow x1={94} y1={34} x2={122} y2={34} color="#2563EB" strokeWidth={2} id="pq-co-m1a" />
        <SvgArrow x1={226} y1={34} x2={254} y2={34} color="#2563EB" strokeWidth={2} id="pq-co-m1b" />

        <text x="16" y="102" fontSize="10" fontWeight="700" fill="#DC2626">Mode 2 (+1, −1): k_c = 10 N/m</text>
        <path d={springPath(22, 136, 72, 136, 4, 5)} fill="none" stroke="#64748B" strokeWidth="1.5" />
        <rect x="72" y="122" width="32" height="28" rx="4" fill="#FEE2E2" stroke="#DC2626" strokeWidth="1.8" />
        <path d={springPath(104, 136, 216, 136, 7, 6)} fill="none" stroke="#D97706" strokeWidth="2" />
        <rect x="216" y="122" width="32" height="28" rx="4" fill="#FEE2E2" stroke="#DC2626" strokeWidth="1.8" />
        <path d={springPath(248, 136, 298, 136, 4, 5)} fill="none" stroke="#64748B" strokeWidth="1.5" />
        <SvgArrow x1={88} y1={116} x2={60} y2={116} color="#DC2626" strokeWidth={2} id="pq-co-m2a" />
        <SvgArrow x1={232} y1={116} x2={260} y2={116} color="#DC2626" strokeWidth={2} id="pq-co-m2b" />
        <text x="160" y="176" fontSize="10" fontWeight="700" fill="#0F172A" textAnchor="middle">ω₂ = ?</text>
      </>
    );
  }

  if (diagram.kind === 'co-beating-energy-transfer') {
    const gx0 = 38;
    const gx1 = 294;
    const gyTop = 40;
    const gyBot = 148;
    const p1: string[] = [];
    const p2: string[] = [];
    for (let i = 0; i <= 70; i += 1) {
      const f = i / 70;
      const x = gx0 + f * (gx1 - gx0);
      const e1 = Math.pow(Math.cos(Math.PI * f), 2);
      const e2 = Math.pow(Math.sin(Math.PI * f), 2);
      p1.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${(gyBot - e1 * (gyBot - gyTop)).toFixed(1)}`);
      p2.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${(gyBot - e2 * (gyBot - gyTop)).toFixed(1)}`);
    }
    const tx = 0.5 * (gx0 + gx1);
    return (
      <>
        <line x1={gx0} y1={gyBot} x2={gx1} y2={gyBot} stroke="#64748B" strokeWidth="1.4" />
        <line x1={gx0} y1={gyTop - 10} x2={gx0} y2={gyBot} stroke="#64748B" strokeWidth="1.4" />
        <line x1={tx} y1={gyTop} x2={tx} y2={gyBot} stroke="#94A3B8" strokeWidth="1.2" strokeDasharray="3 3" />
        <path d={p1.join(' ')} fill="none" stroke="#2563EB" strokeWidth="2.2" />
        <path d={p2.join(' ')} fill="none" stroke="#DC2626" strokeWidth="2.2" />
        <text x="166" y="24" fontSize="9.5" fontWeight="700" fill="#0F172A" textAnchor="middle">
          ω₁ = 4.00 rad/s,  ω₂ = 4.25 rad/s
        </text>
        <text x={tx} y={gyBot + 18} fontSize="10" fontWeight="700" fill="#DC2626" textAnchor="middle">
          t_transfer = ?
        </text>
      </>
    );
  }

  // co-chain-dispersion
  const gx0 = 48;
  const gx1 = 290;
  const gyTop = 44;
  const gyBot = 156;
  const disp: string[] = [];
  for (let i = 0; i <= 50; i += 1) {
    const f = i / 50;
    const x = gx0 + f * (gx1 - gx0);
    const y = gyBot - (gyBot - gyTop) * Math.sin(0.5 * f * Math.PI);
    disp.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  return (
    <>
      <line x1={gx0} y1={gyBot} x2={gx1} y2={gyBot} stroke="#64748B" strokeWidth="1.4" />
      <line x1={gx0} y1={gyTop - 16} x2={gx0} y2={gyBot} stroke="#64748B" strokeWidth="1.4" />
      <line x1={gx0} y1={gyTop} x2={gx1} y2={gyTop} stroke="#DC2626" strokeWidth="1.6" strokeDasharray="5 3" />
      <path d={disp.join(' ')} fill="none" stroke="#059669" strokeWidth="2.5" />
      <text x="168" y="24" fontSize="9.5" fontWeight="700" fill="#0F172A" textAnchor="middle">
        m = 1.0 kg,  k = 25 N/m
      </text>
      <text x={gx0 + 6} y={gyTop - 6} fontSize="10" fontWeight="700" fill="#DC2626">
        ω_max = 2√(k/m) = ?
      </text>
      <text x={gx1} y={gyBot + 16} fontSize="9.5" fill="#475569" textAnchor="end">κa = π</text>
    </>
  );
}
