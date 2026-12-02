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

function springPath(x1: number, y1: number, x2: number, y2: number, coils = 7, amp = 7): string {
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

export const SHM_DIAGRAM_KINDS = new Set<string>([
  'shm-periodic-motion',
  'shm-phase-phasor',
  'shm-differential-eq',
  'shm-amplitude-freq-phase',
  'shm-energy-well',
  'shm-spring-mass',
  'shm-vertical-spring',
  'shm-simple-pendulum',
  'shm-physical-pendulum',
  'shm-torsional-pendulum',
  'shm-coordinate-systems',
  'shm-superposition',
]);

export function ShmTopicSvgContent({
  kind,
}: {
  kind: TopicDiagramSpec['kind'];
  w?: number;
  h?: number;
}) {
  if (kind === 'shm-periodic-motion') {
    const sinPts = Array.from({ length: 70 }, (_, i) => {
      const t = i / 69;
      const x = 36 + t * 288;
      const y = 70 - 24 * Math.sin(t * 4 * Math.PI);
      return `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
    }).join(' ');

    return (
      <>
        <line x1="32" y1="70" x2="328" y2="70" stroke="#CBD5E1" strokeWidth="1.2" />
        <line x1="32" y1="142" x2="328" y2="142" stroke="#CBD5E1" strokeWidth="1.2" />
        <path d={sinPts} fill="none" stroke="#2563EB" strokeWidth="2.4" />
        {/* Triangular periodic wave */}
        <path
          d="M 36 142 L 72 118 L 144 166 L 180 142 L 216 118 L 288 166 L 324 142"
          fill="none"
          stroke="#059669"
          strokeWidth="2.2"
        />
        {/* Period bracket */}
        <line x1="36" y1="28" x2="36" y2="176" stroke="#94A3B8" strokeWidth="1.1" strokeDasharray="4 3" />
        <line x1="180" y1="28" x2="180" y2="176" stroke="#94A3B8" strokeWidth="1.1" strokeDasharray="4 3" />
        <SvgArrow x1={108} y1={32} x2={38} y2={32} color="#D97706" strokeWidth={1.8} id="pm-tl" />
        <SvgArrow x1={108} y1={32} x2={178} y2={32} color="#D97706" strokeWidth={1.8} id="pm-tr" />
        <text x="108" y="25" fontSize="10" fontWeight="700" fill="#B45309" textAnchor="middle">
          Period T = 1/f
        </text>
        <text x="304" y="42" fontSize="9.5" fontWeight="700" fill="#2563EB" textAnchor="end">
          SHM sinusoid
        </text>
        <text x="304" y="182" fontSize="9.5" fontWeight="700" fill="#059669" textAnchor="end">
          General periodic
        </text>
      </>
    );
  }

  if (kind === 'shm-phase-phasor') {
    const cx = 106;
    const cy = 96;
    const R = 56;
    const theta = -Math.PI / 4;
    const px = cx + R * Math.cos(theta);
    const py = cy + R * Math.sin(theta);
    const projY = 172;

    return (
      <>
        <circle cx={cx} cy={cy} r={R} fill="#EFF6FF" fillOpacity="0.5" stroke="#93C5FD" strokeWidth="1.8" />
        <line x1={cx - R - 14} y1={cy} x2={cx + R + 16} y2={cy} stroke="#CBD5E1" strokeWidth="1.2" />
        <line x1={cx} y1={cy - R - 14} x2={cx} y2={projY + 12} stroke="#CBD5E1" strokeWidth="1.2" />
        <SvgArrow x1={cx} y1={cy} x2={px} y2={py} color="#2563EB" strokeWidth={2.6} id="pp-rad" />
        <circle cx={px} cy={py} r="4.5" fill="#2563EB" />
        {/* Projection line */}
        <line x1={px} y1={py} x2={px} y2={projY} stroke="#DC2626" strokeWidth="1.6" strokeDasharray="4 3" />
        <line x1={cx - R - 10} y1={projY} x2={cx + R + 12} y2={projY} stroke="#64748B" strokeWidth="1.8" />
        <circle cx={px} cy={projY} r="5.5" fill="#DC2626" />
        <text x={cx + 28} y={cy - 10} fontSize="10" fontWeight="700" fill="#1E40AF">
          ωt + φ
        </text>
        <text x={px + 6} y={projY - 8} fontSize="10" fontWeight="700" fill="#DC2626">
          x = A cos(ωt + φ)
        </text>
        {/* Right side waveform */}
        <line x1="196" y1={cy} x2="336" y2={cy} stroke="#CBD5E1" strokeWidth="1.2" />
        <path
          d={Array.from({ length: 48 }, (_, i) => {
            const u = i / 47;
            const x = 200 + u * 130;
            const y = cy - R * Math.cos(u * 2.5 * Math.PI + Math.PI / 4);
            return `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
          }).join(' ')}
          fill="none"
          stroke="#2563EB"
          strokeWidth="2.3"
        />
        <text x="266" y="34" fontSize="10" fontWeight="700" fill="#0F172A" textAnchor="middle">
          Phase Projection → SHM
        </text>
      </>
    );
  }

  if (kind === 'shm-differential-eq') {
    const cx = 180;
    const cy = 104;
    return (
      <>
        <line x1="40" y1={cy} x2="320" y2={cy} stroke="#94A3B8" strokeWidth="1.4" />
        <line x1={cx} y1="24" x2={cx} y2="184" stroke="#94A3B8" strokeWidth="1.4" />
        <ellipse cx={cx} cy={cy} rx="98" ry="58" fill="none" stroke="#2563EB" strokeWidth="2.5" />
        <ellipse cx={cx} cy={cy} rx="62" ry="37" fill="none" stroke="#059669" strokeWidth="1.8" strokeDasharray="5 3" />
        <SvgArrow x1={cx + 72} y1={cy - 38} x2={cx + 90} y2={cy - 18} color="#DC2626" strokeWidth={2.2} id="deq-dir" />
        <text x="316" y={cy - 6} fontSize="10" fontWeight="700" fill="#475569">
          x
        </text>
        <text x={cx + 8} y="30" fontSize="10" fontWeight="700" fill="#475569">
          v = ẋ
        </text>
        <text x={cx + 76} y="54" fontSize="10" fontWeight="700" fill="#2563EB">
          (x₀, v₀) → A
        </text>
        <text x={cx} y="196" fontSize="10" fontWeight="700" fill="#0F172A" textAnchor="middle">
          ẍ + ω²x = 0   •   Closed Phase Ellipses
        </text>
      </>
    );
  }

  if (kind === 'shm-amplitude-freq-phase') {
    const mkWave = (y0: number, amp: number, shift: number, fn: (a: number) => number) =>
      Array.from({ length: 65 }, (_, i) => {
        const u = i / 64;
        const x = 52 + u * 270;
        const y = y0 - amp * fn(u * 2.5 * Math.PI + shift);
        return `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
      }).join(' ');

    return (
      <>
        <line x1="48" y1="46" x2="328" y2="46" stroke="#E2E8F0" strokeWidth="1.2" />
        <line x1="48" y1="102" x2="328" y2="102" stroke="#E2E8F0" strokeWidth="1.2" />
        <line x1="48" y1="158" x2="328" y2="158" stroke="#E2E8F0" strokeWidth="1.2" />
        <path d={mkWave(46, 20, 0, Math.cos)} fill="none" stroke="#2563EB" strokeWidth="2.3" />
        <path d={mkWave(102, 20, 0, (a) => -Math.sin(a))} fill="none" stroke="#059669" strokeWidth="2.3" />
        <path d={mkWave(158, 20, 0, (a) => -Math.cos(a))} fill="none" stroke="#DC2626" strokeWidth="2.3" />
        <text x="14" y="50" fontSize="10" fontWeight="700" fill="#2563EB">
          x(t)
        </text>
        <text x="14" y="106" fontSize="10" fontWeight="700" fill="#059669">
          v(t)
        </text>
        <text x="14" y="162" fontSize="10" fontWeight="700" fill="#DC2626">
          a(t)
        </text>
        <text x="200" y="194" fontSize="9.5" fontWeight="700" fill="#334155" textAnchor="middle">
          v leads x by 90° (T/4)   •   a is 180° opposite x
        </text>
      </>
    );
  }

  if (kind === 'shm-energy-well') {
    const cx = 180;
    const yBase = 168;
    const paraPts = Array.from({ length: 61 }, (_, i) => {
      const u = (i - 30) / 30; // -1..1
      const x = cx + u * 116;
      const y = yBase - u * u * 124;
      return `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
    }).join(' ');

    const xTurn = 96; // where u = 96/116
    const eY = yBase - (96 / 116) * (96 / 116) * 124;
    const xSample = cx + 48;
    const uSample = 48 / 116;
    const uSampleY = yBase - uSample * uSample * 124;

    return (
      <>
        <line x1="42" y1={yBase} x2="318" y2={yBase} stroke="#94A3B8" strokeWidth="1.4" />
        <line x1={cx} y1="24" x2={cx} y2="178" stroke="#94A3B8" strokeWidth="1.4" />
        <path d={paraPts} fill="none" stroke="#2563EB" strokeWidth="2.6" />
        <line x1={cx - xTurn} y1={eY} x2={cx + xTurn} y2={eY} stroke="#0F172A" strokeWidth="2.2" strokeDasharray="6 3" />
        {/* Sample K and U bars */}
        <line x1={xSample} y1={yBase} x2={xSample} y2={uSampleY} stroke="#D97706" strokeWidth="4" />
        <line x1={xSample} y1={uSampleY} x2={xSample} y2={eY} stroke="#059669" strokeWidth="4" />
        <circle cx={cx - xTurn} cy={eY} r="4" fill="#DC2626" />
        <circle cx={cx + xTurn} cy={eY} r="4" fill="#DC2626" />
        <text x={cx + xTurn + 6} y={eY + 4} fontSize="10" fontWeight="700" fill="#0F172A">
          E = ½kA²
        </text>
        <text x={xSample + 7} y={(yBase + uSampleY) / 2 + 4} fontSize="9.5" fontWeight="700" fill="#B45309">
          U(x)
        </text>
        <text x={xSample + 7} y={(uSampleY + eY) / 2 + 4} fontSize="9.5" fontWeight="700" fill="#059669">
          K(x)
        </text>
        <text x={cx - xTurn} y={yBase + 14} fontSize="10" fontWeight="700" fill="#DC2626" textAnchor="middle">
          −A
        </text>
        <text x={cx + xTurn} y={yBase + 14} fontSize="10" fontWeight="700" fill="#DC2626" textAnchor="middle">
          +A
        </text>
      </>
    );
  }

  if (kind === 'shm-spring-mass') {
    return (
      <>
        {/* Top: Parallel */}
        <rect x="28" y="28" width="10" height="58" fill="#64748B" />
        <path d={springPath(38, 42, 162, 42, 6, 5)} fill="none" stroke="#2563EB" strokeWidth="2" />
        <path d={springPath(38, 72, 162, 72, 6, 5)} fill="none" stroke="#059669" strokeWidth="2" />
        <rect x="162" y="34" width="44" height="46" rx="4" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="1.8" />
        <text x="184" y="61" fontSize="10" fontWeight="700" fill="#1E3A8A" textAnchor="middle">
          m
        </text>
        <text x="275" y="60" fontSize="10" fontWeight="700" fill="#1E40AF" textAnchor="middle">
          Parallel: k_eff = k₁ + k₂
        </text>

        {/* Bottom: Series */}
        <rect x="28" y="118" width="10" height="46" fill="#64748B" />
        <path d={springPath(38, 141, 108, 141, 5, 5)} fill="none" stroke="#2563EB" strokeWidth="2" />
        <circle cx="108" cy="141" r="3" fill="#334155" />
        <path d={springPath(108, 141, 178, 141, 5, 5)} fill="none" stroke="#059669" strokeWidth="2" />
        <rect x="178" y="122" width="42" height="38" rx="4" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.8" />
        <text x="199" y="145" fontSize="10" fontWeight="700" fill="#92400E" textAnchor="middle">
          m
        </text>
        <text x="284" y="144" fontSize="10" fontWeight="700" fill="#B45309" textAnchor="middle">
          Series: 1/k₁ + 1/k₂
        </text>
      </>
    );
  }

  if (kind === 'shm-vertical-spring') {
    return (
      <>
        <rect x="44" y="18" x2="290" width="248" height="8" fill="#475569" />
        {/* Natural length */}
        <path d={springPath(86, 26, 86, 86, 6, 6)} fill="none" stroke="#94A3B8" strokeWidth="2" />
        <line x1="68" y1="86" x2="314" y2="86" stroke="#94A3B8" strokeWidth="1.2" strokeDasharray="4 3" />
        <text x="86" y="102" fontSize="9.5" fontWeight="700" fill="#64748B" textAnchor="middle">
          Natural L₀
        </text>

        {/* Static equilibrium */}
        <path d={springPath(180, 26, 180, 122, 7, 6)} fill="none" stroke="#2563EB" strokeWidth="2.2" />
        <rect x="164" y="122" width="32" height="24" rx="4" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="1.8" />
        <line x1="150" y1="134" x2="314" y2="134" stroke="#059669" strokeWidth="1.4" strokeDasharray="4 3" />
        <SvgArrow x1={134} y1={86} x2={134} y2={134} color="#D97706" strokeWidth={2} id="vs-eq" />
        <text x="108" y="114" fontSize="9.5" fontWeight="700" fill="#B45309">
          Δy_eq = mg/k
        </text>

        {/* Oscillating */}
        <path d={springPath(274, 26, 274, 152, 8, 6)} fill="none" stroke="#059669" strokeWidth="2.2" />
        <rect x="258" y="152" width="32" height="24" rx="4" fill="#D1FAE5" stroke="#059669" strokeWidth="1.8" />
        <text x="274" y="194" fontSize="9.5" fontWeight="700" fill="#047857" textAnchor="middle">
          y′ around y_eq: ω = √(k/m)
        </text>
      </>
    );
  }

  if (kind === 'shm-simple-pendulum') {
    const px = 168;
    const py = 26;
    const bx = 236;
    const by = 140;
    return (
      <>
        <rect x="118" y="18" width="100" height="8" fill="#475569" />
        <line x1={px} y1={py} x2={px} y2="180" stroke="#94A3B8" strokeWidth="1.3" strokeDasharray="5 4" />
        <line x1={px} y1={py} x2={bx} y2={by} stroke="#0F172A" strokeWidth="2.2" />
        <circle cx={bx} cy={by} r="10" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2" />
        <SvgArrow x1={bx} y1={by} x2={bx} y2={by + 48} color="#0F172A" strokeWidth={2.2} id="sp-mg" />
        <SvgArrow x1={bx} y1={by} x2={bx - 30} y2={by + 17} color="#DC2626" strokeWidth={2.4} id="sp-tan" />
        <SvgArrow x1={bx} y1={by} x2={bx - 24} y2={by - 40} color="#059669" strokeWidth={2.2} id="sp-t" />
        <text x={px + 12} y="68" fontSize="10" fontWeight="700" fill="#475569">
          θ
        </text>
        <text x={bx + 8} y={by + 44} fontSize="10" fontWeight="700" fill="#0F172A">
          mg
        </text>
        <text x={bx - 78} y={by + 22} fontSize="10" fontWeight="700" fill="#DC2626">
          −mg sin θ
        </text>
        <text x={bx - 42} y={by - 32} fontSize="10" fontWeight="700" fill="#059669">
          T
        </text>
        <text x="86" y="176" fontSize="10" fontWeight="700" fill="#1E40AF">
          T₀ = 2π√(L/g)
        </text>
      </>
    );
  }

  if (kind === 'shm-physical-pendulum') {
    return (
      <>
        <g transform="translate(86, 98) rotate(-22)">
          <ellipse cx="0" cy="0" rx="34" ry="62" fill="#EFF6FF" stroke="#2563EB" strokeWidth="2.2" />
          <circle cx="0" cy="-38" r="4" fill="#DC2626" />
          <circle cx="0" cy="4" r="4.5" fill="#0F172A" />
          <line x1="0" y1="-38" x2="0" y2="4" stroke="#059669" strokeWidth="2" />
          <text x="8" y="-36" fontSize="10" fontWeight="700" fill="#DC2626">
            O
          </text>
          <text x="9" y="8" fontSize="10" fontWeight="700" fill="#0F172A">
            CM
          </text>
          <text x="-18" y="-14" fontSize="10" fontWeight="700" fill="#059669">
            d
          </text>
        </g>
        {/* Period T(d) curve */}
        <line x1="176" y1="164" x2="332" y2="164" stroke="#94A3B8" strokeWidth="1.4" />
        <line x1="176" y1="30" x2="176" y2="164" stroke="#94A3B8" strokeWidth="1.4" />
        <path
          d="M 186 42 Q 214 148 250 132 T 324 58"
          fill="none"
          stroke="#2563EB"
          strokeWidth="2.4"
        />
        <circle cx="232" cy="134" r="4" fill="#DC2626" />
        <line x1="232" y1="134" x2="232" y2="164" stroke="#DC2626" strokeWidth="1.2" strokeDasharray="3 3" />
        <text x="232" y="177" fontSize="9.5" fontWeight="700" fill="#DC2626" textAnchor="middle">
          d_min = k_g
        </text>
        <text x="254" y="32" fontSize="10" fontWeight="700" fill="#0F172A" textAnchor="middle">
          T = 2π√(I / mgd)
        </text>
      </>
    );
  }

  if (kind === 'shm-torsional-pendulum') {
    return (
      <>
        <rect x="132" y="16" width="96" height="8" fill="#475569" />
        <line x1="180" y1="24" x2="180" y2="128" stroke="#334155" strokeWidth="2.6" />
        <ellipse cx="180" cy="132" rx="78" ry="22" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2.2" />
        <line x1="180" y1="132" x2="246" y2="140" stroke="#DC2626" strokeWidth="2" />
        <path d="M 218 92 A 42 14 0 1 1 148 92" fill="none" stroke="#059669" strokeWidth="2" />
        <SvgArrow x1={154} y1={90} x2={146} y2={93} color="#059669" strokeWidth={2} id="tp-arc" />
        <text x="206" y="72" fontSize="10" fontWeight="700" fill="#334155">
          Wire (κ)
        </text>
        <text x="218" y="150" fontSize="10" fontWeight="700" fill="#DC2626">
          θ
        </text>
        <text x="180" y="182" fontSize="10" fontWeight="700" fill="#0F172A" textAnchor="middle">
          τ = −κθ   •   T = 2π√(I/κ)
        </text>
      </>
    );
  }

  if (kind === 'shm-coordinate-systems') {
    return (
      <>
        {/* Curved bowl s = R theta */}
        <path d="M 38 72 Q 108 176 178 72" fill="none" stroke="#64748B" strokeWidth="2.4" />
        <circle cx="148" cy="108" r="6" fill="#DC2626" />
        <path d="M 108 124 Q 128 122 146 112" fill="none" stroke="#059669" strokeWidth="2" />
        <text x="108" y="148" fontSize="9.5" fontWeight="700" fill="#059669" textAnchor="middle">
          s = Rθ
        </text>
        <text x="108" y="182" fontSize="9.5" fontWeight="700" fill="#334155" textAnchor="middle">
          Curved coordinate s̈ + (g/R)s = 0
        </text>

        {/* Complex phasor plane */}
        <circle cx="272" cy="96" r="48" fill="#EFF6FF" stroke="#93C5FD" strokeWidth="1.6" />
        <line x1="216" y1="96" x2="328" y2="96" stroke="#94A3B8" strokeWidth="1.2" />
        <line x1="272" y1="40" x2="272" y2="152" stroke="#94A3B8" strokeWidth="1.2" />
        <SvgArrow x1={272} y1={96} x2={306} y2={62} color="#2563EB" strokeWidth={2.5} id="cs-z" />
        <text x="308" y="58" fontSize="9.5" fontWeight="700" fill="#2563EB">
          z = Ae^i(ωt+φ)
        </text>
        <text x="272" y="182" fontSize="9.5" fontWeight="700" fill="#1E40AF" textAnchor="middle">
          Re(z) = x(t)
        </text>
      </>
    );
  }

  // shm-superposition
  const beatPts = Array.from({ length: 85 }, (_, i) => {
    const u = i / 84;
    const x = 22 + u * 168;
    const y = 98 - 44 * Math.cos(u * Math.PI * 2) * Math.cos(u * Math.PI * 12);
    return `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
  }).join(' ');
  const envTop = Array.from({ length: 50 }, (_, i) => {
    const u = i / 49;
    const x = 22 + u * 168;
    const y = 98 - 44 * Math.abs(Math.cos(u * Math.PI * 2));
    return `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
  }).join(' ');

  const lissPts = Array.from({ length: 80 }, (_, i) => {
    const th = (i / 79) * 2 * Math.PI;
    const x = 276 + 52 * Math.sin(th);
    const y = 98 - 46 * Math.sin(2 * th);
    return `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
  }).join(' ');

  return (
    <>
      <line x1="20" y1="98" x2="192" y2="98" stroke="#CBD5E1" strokeWidth="1.2" />
      <path d={beatPts} fill="none" stroke="#2563EB" strokeWidth="1.8" />
      <path d={envTop} fill="none" stroke="#DC2626" strokeWidth="1.5" strokeDasharray="4 3" />
      <text x="106" y="34" fontSize="9.5" fontWeight="700" fill="#1E40AF" textAnchor="middle">
        Collinear Beats: f_beat = |f₁ − f₂|
      </text>

      <line x1="216" y1="98" x2="338" y2="98" stroke="#CBD5E1" strokeWidth="1.2" />
      <line x1="276" y1="42" x2="276" y2="154" stroke="#CBD5E1" strokeWidth="1.2" />
      <path d={lissPts} fill="none" stroke="#059669" strokeWidth="2.3" />
      <text x="276" y="34" fontSize="9.5" fontWeight="700" fill="#047857" textAnchor="middle">
        2D Lissajous (2:1)
      </text>
    </>
  );
}

export function ShmPracticeSvgContent({
  diagram,
}: {
  diagram: Extract<PracticeQuestion['diagram'], { title: string }>;
}) {
  if (diagram.kind === 'shm-vt-energy-graph') {
    const cx = 160;
    const yBase = 154;
    const paraPts = Array.from({ length: 51 }, (_, i) => {
      const u = (i - 25) / 25;
      const x = cx + u * 96;
      const y = yBase - u * u * 100;
      return `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
    }).join(' ');

    return (
      <>
        <line x1="40" y1={yBase} x2="280" y2={yBase} stroke="#94A3B8" strokeWidth="1.4" />
        <line x1={cx} y1="26" x2={cx} y2="168" stroke="#94A3B8" strokeWidth="1.4" />
        <path d={paraPts} fill="none" stroke="#2563EB" strokeWidth="2.5" />
        <line x1={cx - 88} y1="70" x2={cx + 88} y2="70" stroke="#0F172A" strokeWidth="2" strokeDasharray="5 3" />
        <line x1={cx + 44} y1={yBase} x2={cx + 44} y2="133" stroke="#D97706" strokeWidth="3.5" />
        <text x={cx + 94} y="74" fontSize="10" fontWeight="700" fill="#0F172A">
          E = 8.0 J
        </text>
        <text x={cx + 88} y="168" fontSize="9.5" fontWeight="700" fill="#DC2626" textAnchor="start">
          A = 0.40 m
        </text>
        <text x={cx + 42} y="168" fontSize="9.5" fontWeight="700" fill="#B45309" textAnchor="middle">
          x = 0.20 m
        </text>
        <text x="160" y="20" fontSize="10" fontWeight="700" fill="#334155" textAnchor="middle">
          Find U(0.20 m)
        </text>
      </>
    );
  }

  if (diagram.kind === 'shm-vertical-spring-eq') {
    return (
      <>
        <rect x="64" y="20" width="192" height="8" fill="#475569" />
        <path d={springPath(112, 28, 112, 76, 6, 5)} fill="none" stroke="#94A3B8" strokeWidth="2" />
        <line x1="88" y1="76" x2="246" y2="76" stroke="#94A3B8" strokeWidth="1.2" strokeDasharray="4 3" />
        <text x="72" y="72" fontSize="9.5" fontWeight="700" fill="#64748B">
          L₀
        </text>
        <path d={springPath(206, 28, 206, 118, 7, 5)} fill="none" stroke="#2563EB" strokeWidth="2.3" />
        <rect x="188" y="118" width="36" height="28" rx="4" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="1.8" />
        <text x="206" y="136" fontSize="10" fontWeight="700" fill="#1E3A8A" textAnchor="middle">
          3.0 kg
        </text>
        <SvgArrow x1={164} y1={76} x2={164} y2={132} color="#DC2626" strokeWidth={2.2} id="pq-vseq" />
        <text x="114" y="110" fontSize="9.5" fontWeight="700" fill="#DC2626">
          Δy_eq = 0.15 m
        </text>
        <text x="160" y="176" fontSize="10" fontWeight="700" fill="#0F172A" textAnchor="middle">
          Static Vertical Equilibrium (k = ?)
        </text>
      </>
    );
  }

  return (
    <>
      <rect x="110" y="20" width="100" height="7" fill="#475569" />
      <g transform="translate(160, 27) rotate(-22)">
        <rect x="-8" y="0" width="16" height="126" rx="4" fill="#EFF6FF" stroke="#2563EB" strokeWidth="2" />
        <circle cx="0" cy="4" r="3.5" fill="#DC2626" />
        <circle cx="0" cy="63" r="4" fill="#0F172A" />
        <text x="12" y="12" fontSize="9.5" fontWeight="700" fill="#DC2626">
          Pivot O
        </text>
        <text x="12" y="66" fontSize="9.5" fontWeight="700" fill="#0F172A">
          CM (d = 0.75 m)
        </text>
      </g>
      <text x="160" y="178" fontSize="10" fontWeight="700" fill="#1E40AF" textAnchor="middle">
        Uniform Rod L = 1.50 m • L_eq = ?
      </text>
    </>
  );
}
