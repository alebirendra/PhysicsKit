import type { PracticeQuestion, TopicDiagramSpec } from '../../types/physics';

function SvgArrow({
  x1,
  y1,
  x2,
  y2,
  color,
  strokeWidth = 2.5,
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

export const WORK_ENERGY_DIAGRAM_KINDS = new Set<string>([
  'energy-definition-work',
  'energy-constant-work',
  'energy-variable-work',
  'energy-line-integral',
  'energy-kinetic',
  'energy-work-theorem',
  'energy-conservative-paths',
  'energy-potential-general',
  'energy-gravitational-pe',
  'energy-elastic-pe',
  'energy-pe-diagram',
  'energy-equilibrium-stability',
  'energy-conservation-mech',
  'energy-dissipative-forces',
  'energy-power-efficiency',
  'energy-methods-mechanics',
  'energy-effective-potential',
]);

export function WorkEnergyTopicSvgContent({
  kind,
  w,
  h,
}: {
  kind: TopicDiagramSpec['kind'];
  w: number;
  h: number;
}) {
  if (kind === 'energy-definition-work') {
    return (
      <>
        <line x1="28" y1="150" x2={w - 28} y2="150" stroke="#64748B" strokeWidth="2.2" />
        <rect x="64" y="114" width="52" height="36" rx="4" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2" />
        <text x="90" y="136" fontSize="11" fontWeight="700" fill="#1E40AF" textAnchor="middle">m</text>
        <SvgArrow x1={116} y1={132} x2={268} y2={132} color="#059669" strokeWidth={2.8} id="we-dw-dr" />
        <SvgArrow x1={90} y1={114} x2={182} y2={50} color="#DC2626" strokeWidth={2.8} id="we-dw-f" />
        <line x1="182" y1="50" x2="182" y2="132" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="4 3" />
        <SvgArrow x1={90} y1={132} x2={182} y2={132} color="#B45309" strokeWidth={2.4} id="we-dw-fpar" />
        <path d="M 122 132 A 32 32 0 0 0 116 113" fill="none" stroke="#475569" strokeWidth="1.5" />
        <text x="128" y="116" fontSize="10" fontWeight="700" fill="#334155">θ</text>
        <text x="188" y="54" fontSize="11" fontWeight="700" fill="#DC2626">F</text>
        <text x="140" y="146" fontSize="10" fontWeight="700" fill="#B45309">F cos θ</text>
        <text x="272" y="136" fontSize="11" fontWeight="700" fill="#059669">Δr</text>
        <text x={w / 2} y="180" fontSize="11" fontWeight="700" fill="#0F172A" textAnchor="middle">
          W = F · Δr = F Δr cos θ (measured in Joules, J)
        </text>
      </>
    );
  }

  if (kind === 'energy-constant-work') {
    return (
      <>
        <line x1="28" y1="146" x2={w - 28} y2="146" stroke="#64748B" strokeWidth="2.2" />
        <rect x="74" y="110" width="48" height="36" rx="4" fill="#EFF6FF" stroke="#2563EB" strokeWidth="2" />
        <SvgArrow x1={122} y1={128} x2={252} y2={128} color="#2563EB" strokeWidth={2.8} id="we-cw-d" />
        <SvgArrow x1={98} y1={110} x2={98} y2={48} color="#059669" strokeWidth={2.4} id="we-cw-n" />
        <SvgArrow x1={98} y1={146} x2={98} y2={182} color="#475569" strokeWidth={2.2} id="we-cw-mg" />
        <SvgArrow x1={122} y1={122} x2={198} y2={76} color="#DC2626" strokeWidth={2.6} id="we-cw-p" />
        <SvgArrow x1={74} y1={138} x2={34} y2={138} color="#D97706" strokeWidth={2.4} id="we-cw-fk" />
        <text x="108" y="54" fontSize="10" fontWeight="700" fill="#059669">N (W = 0, θ = 90°)</text>
        <text x="202" y="76" fontSize="10" fontWeight="700" fill="#DC2626">F (W &gt; 0)</text>
        <text x="48" y="128" fontSize="10" fontWeight="700" fill="#D97706" textAnchor="middle">f (W &lt; 0)</text>
        <text x="256" y="132" fontSize="10" fontWeight="700" fill="#2563EB">d</text>
        <text x={w / 2} y="26" fontSize="10" fontWeight="700" fill="#334155" textAnchor="middle">
          Constant Force: W = F d cos θ (positive, zero, or negative)
        </text>
      </>
    );
  }

  if (kind === 'energy-variable-work') {
    const gx0 = 54;
    const gy0 = 152;
    return (
      <>
        <line x1={gx0} y1={gy0} x2={w - 30} y2={gy0} stroke="#64748B" strokeWidth="1.6" />
        <line x1={gx0} y1="30" x2={gx0} y2={gy0} stroke="#64748B" strokeWidth="1.6" />
        <path
          d={`M 88 ${gy0} L 88 98 Q 144 42 204 82 Q 252 110 278 62 L 278 ${gy0} Z`}
          fill="#DBEAFE"
          fillOpacity="0.82"
        />
        <rect x="164" y="69" width="16" height={gy0 - 69} fill="#2563EB" fillOpacity="0.35" stroke="#1D4ED8" strokeWidth="1.2" />
        <path
          d="M 68 118 Q 144 40 204 82 Q 252 110 296 48"
          fill="none"
          stroke="#2563EB"
          strokeWidth="2.6"
        />
        <text x={gx0 - 28} y="42" fontSize="10" fontWeight="700" fill="#0F172A">F(x)</text>
        <text x={w - 28} y={gy0 + 4} fontSize="11" fill="#475569">x</text>
        <text x="88" y={gy0 + 16} fontSize="10" fill="#334155" textAnchor="middle">x₁</text>
        <text x="278" y={gy0 + 16} fontSize="10" fill="#334155" textAnchor="middle">x₂</text>
        <text x="172" y={gy0 + 16} fontSize="10" fontWeight="700" fill="#1D4ED8" textAnchor="middle">dx</text>
        <text x="196" y="128" fontSize="11" fontWeight="700" fill="#1E40AF" textAnchor="middle">
          W = ∫ F(x) dx
        </text>
      </>
    );
  }

  if (kind === 'energy-line-integral') {
    return (
      <>
        <line x1="40" y1="162" x2={w - 30} y2="162" stroke="#94A3B8" strokeWidth="1.4" />
        <line x1="48" y1="24" x2="48" y2={h - 24} stroke="#94A3B8" strokeWidth="1.4" />
        <path
          d="M 74 148 Q 130 56 206 110 T 296 52"
          fill="none"
          stroke="#2563EB"
          strokeWidth="2.6"
        />
        <circle cx="74" cy="148" r="5" fill="#0F172A" />
        <circle cx="296" cy="52" r="5" fill="#059669" />
        <circle cx="176" cy="94" r="4" fill="#2563EB" />
        <SvgArrow x1={176} y1={94} x2={224} y2={98} color="#059669" strokeWidth={2.5} id="we-li-dr" />
        <SvgArrow x1={176} y1={94} x2={208} y2={48} color="#DC2626" strokeWidth={2.5} id="we-li-f" />
        <text x="68" y="160" fontSize="10" fontWeight="700" fill="#0F172A">A</text>
        <text x="304" y="54" fontSize="10" fontWeight="700" fill="#059669">B</text>
        <text x="214" y="48" fontSize="10" fontWeight="700" fill="#DC2626">F(r)</text>
        <text x="230" y="108" fontSize="10" fontWeight="700" fill="#059669">dr</text>
        <text x={w / 2} y="186" fontSize="11" fontWeight="700" fill="#1E40AF" textAnchor="middle">
          W = ∫_C F · dr = ∫ (Fx dx + Fy dy + Fz dz)
        </text>
      </>
    );
  }

  if (kind === 'energy-kinetic') {
    const gx0 = 56;
    const gy0 = 154;
    return (
      <>
        <line x1={gx0} y1={gy0} x2={w - 32} y2={gy0} stroke="#64748B" strokeWidth="1.6" />
        <line x1={gx0} y1="28" x2={gx0} y2={gy0} stroke="#64748B" strokeWidth="1.6" />
        <path
          d={`M ${gx0} ${gy0} Q 186 150 296 42`}
          fill="none"
          stroke="#2563EB"
          strokeWidth="2.8"
        />
        <circle cx="176" cy="126" r="4.5" fill="#059669" />
        <circle cx="296" cy="42" r="4.5" fill="#DC2626" />
        <line x1="176" y1="126" x2="176" y2={gy0} stroke="#94A3B8" strokeDasharray="3 3" />
        <line x1="296" y1="42" x2="296" y2={gy0} stroke="#94A3B8" strokeDasharray="3 3" />
        <text x={gx0 - 20} y="42" fontSize="11" fontWeight="700" fill="#2563EB">K</text>
        <text x={w - 28} y={gy0 + 4} fontSize="11" fill="#475569">v</text>
        <text x="176" y={gy0 + 16} fontSize="10" fontWeight="700" fill="#059669" textAnchor="middle">v</text>
        <text x="296" y={gy0 + 16} fontSize="10" fontWeight="700" fill="#DC2626" textAnchor="middle">2v</text>
        <text x="180" y="116" fontSize="10" fontWeight="700" fill="#059669">K = ½mv²</text>
        <text x="242" y="42" fontSize="10" fontWeight="700" fill="#DC2626">4K (quadruples!)</text>
      </>
    );
  }

  if (kind === 'energy-work-theorem') {
    return (
      <>
        <rect x="26" y="44" width="84" height="106" rx="8" fill="#EFF6FF" stroke="#2563EB" strokeWidth="1.8" />
        <text x="68" y="66" fontSize="10" fontWeight="700" fill="#1E40AF" textAnchor="middle">Initial State</text>
        <rect x="46" y="102" width="44" height="36" fill="#3B82F6" rx="3" />
        <text x="68" y="92" fontSize="10" fontWeight="700" fill="#1E40AF" textAnchor="middle">K₁ = ½mv₁²</text>

        <SvgArrow x1={120} y1={96} x2={236} y2={96} color="#059669" strokeWidth={3} id="we-wet-arr" />
        <text x="178" y="80" fontSize="11" fontWeight="700" fill="#059669" textAnchor="middle">+ Wnet</text>
        <text x="178" y="118" fontSize="10" fill="#334155" textAnchor="middle">ΣF · Δr</text>

        <rect x="246" y="44" width="88" height="106" rx="8" fill="#ECFDF5" stroke="#059669" strokeWidth="1.8" />
        <text x="290" y="66" fontSize="10" fontWeight="700" fill="#047857" textAnchor="middle">Final State</text>
        <rect x="268" y="76" width="44" height="62" fill="#10B981" rx="3" />
        <text x="290" y="156" fontSize="10" fontWeight="700" fill="#047857" textAnchor="middle">K₂ = K₁ + Wnet</text>
        <text x={w / 2} y="184" fontSize="11" fontWeight="700" fill="#0F172A" textAnchor="middle">
          Wnet = ΔK = ½mv₂² − ½mv₁²
        </text>
      </>
    );
  }

  if (kind === 'energy-conservative-paths') {
    return (
      <>
        <rect x="20" y="24" width="152" height="156" rx="8" fill="#EFF6FF" stroke="#93C5FD" strokeWidth="1.4" />
        <text x="96" y="42" fontSize="10" fontWeight="700" fill="#1D4ED8" textAnchor="middle">Conservative (Gravity)</text>
        <circle cx="48" cy="142" r="5" fill="#0F172A" />
        <circle cx="144" cy="70" r="5" fill="#059669" />
        <path d="M 48 142 Q 72 64 144 70" fill="none" stroke="#2563EB" strokeWidth="2.2" />
        <path d="M 48 142 Q 124 148 144 70" fill="none" stroke="#059669" strokeWidth="2.2" strokeDasharray="4 3" />
        <text x="96" y="166" fontSize="10" fontWeight="700" fill="#1E40AF" textAnchor="middle">W₁ = W₂ (∮ F·dr = 0)</text>

        <rect x="188" y="24" width="152" height="156" rx="8" fill="#FFF7ED" stroke="#FDBA74" strokeWidth="1.4" />
        <text x="264" y="42" fontSize="10" fontWeight="700" fill="#C2410C" textAnchor="middle">Nonconservative (Friction)</text>
        <circle cx="214" cy="142" r="5" fill="#0F172A" />
        <circle cx="314" cy="70" r="5" fill="#DC2626" />
        <line x1="214" y1="142" x2="314" y2="70" stroke="#D97706" strokeWidth="2.4" />
        <path d="M 214 142 L 314 142 L 314 70" fill="none" stroke="#DC2626" strokeWidth="2.2" strokeDasharray="4 3" />
        <text x="264" y="166" fontSize="10" fontWeight="700" fill="#9A3412" textAnchor="middle">|Wlong| &gt; |Wshort|</text>
      </>
    );
  }

  if (kind === 'energy-potential-general') {
    const gx0 = 56;
    const gy0 = 152;
    return (
      <>
        <line x1={gx0} y1={gy0} x2={w - 30} y2={gy0} stroke="#64748B" strokeWidth="1.5" />
        <line x1={gx0} y1="28" x2={gx0} y2={gy0} stroke="#64748B" strokeWidth="1.5" />
        <path d="M 76 144 Q 160 120 286 42" fill="none" stroke="#7C3AED" strokeWidth="2.8" />
        <line x1="156" y1="108" x2="256" y2="62" stroke="#DC2626" strokeWidth="2" />
        <circle cx="206" cy="85" r="5" fill="#0F172A" />
        <SvgArrow x1={206} y1={85} x2={156} y2={85} color="#DC2626" strokeWidth={2.6} id="we-pg-f" />
        <text x={gx0 - 26} y="42" fontSize="11" fontWeight="700" fill="#7C3AED">U(x)</text>
        <text x={w - 28} y={gy0 + 4} fontSize="11" fill="#475569">x</text>
        <text x="150" y="76" fontSize="10" fontWeight="700" fill="#DC2626" textAnchor="middle">F = −dU/dx</text>
        <text x="196" y="176" fontSize="10" fontWeight="700" fill="#334155" textAnchor="middle">
          Force points downhill toward lower potential energy
        </text>
      </>
    );
  }

  if (kind === 'energy-gravitational-pe') {
    return (
      <>
        <line x1="36" y1="158" x2={w - 36} y2="158" stroke="#334155" strokeWidth="2.5" />
        <text x="44" y="174" fontSize="10" fontWeight="700" fill="#475569">Reference level y = 0 (Ug = 0)</text>
        <circle cx="110" cy="54" r="14" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2" />
        <text x="110" y="58" fontSize="10" fontWeight="700" fill="#1E40AF" textAnchor="middle">m</text>
        <line x1="156" y1="54" x2="156" y2="158" stroke="#64748B" strokeWidth="1.5" strokeDasharray="4 3" />
        <line x1="150" y1="54" x2="162" y2="54" stroke="#64748B" strokeWidth="1.5" />
        <line x1="150" y1="158" x2="162" y2="158" stroke="#64748B" strokeWidth="1.5" />
        <text x="168" y="108" fontSize="11" fontWeight="700" fill="#059669">height y</text>
        <SvgArrow x1={110} y1={72} x2={110} y2={116} color="#DC2626" strokeWidth={2.5} id="we-gpe-mg" />
        <text x="86" y="102" fontSize="10" fontWeight="700" fill="#DC2626">mg</text>
        <text x="234" y="92" fontSize="11" fontWeight="700" fill="#1E40AF">Ug = m g y</text>
        <text x="234" y="114" fontSize="10" fill="#475569">Wg = −ΔUg</text>
      </>
    );
  }

  if (kind === 'energy-elastic-pe') {
    return (
      <>
        {/* Top spring schematic */}
        <line x1="36" y1="24" x2="36" y2="76" stroke="#334155" strokeWidth="3" />
        <path d="M 36 50 L 52 40 L 64 60 L 76 40 L 88 60 L 100 40 L 112 50 L 130 50" fill="none" stroke="#475569" strokeWidth="2" />
        <rect x="130" y="34" width="38" height="32" rx="4" fill="#DCFCE7" stroke="#059669" strokeWidth="2" />
        <line x1="104" y1="22" x2="104" y2="82" stroke="#94A3B8" strokeDasharray="3 3" />
        <text x="104" y="94" fontSize="9" fill="#64748B" textAnchor="middle">x = 0</text>
        <text x="149" y="54" fontSize="10" fontWeight="700" fill="#047857" textAnchor="middle">m</text>

        {/* Parabola Us(x) */}
        <line x1="200" y1="158" x2="334" y2="158" stroke="#64748B" strokeWidth="1.5" />
        <line x1="267" y1="36" x2="267" y2="168" stroke="#64748B" strokeWidth="1.5" />
        <path d="M 212 52 Q 267 244 322 52" fill="none" stroke="#2563EB" strokeWidth="2.6" />
        <text x="275" y="46" fontSize="10" fontWeight="700" fill="#2563EB">Us = ½kx²</text>
        <text x="326" y="172" fontSize="10" fill="#475569">+x</text>
        <text x="206" y="172" fontSize="10" fill="#475569">−x</text>
      </>
    );
  }

  if (kind === 'energy-pe-diagram') {
    const gx0 = 44;
    const gy0 = 166;
    return (
      <>
        <line x1={gx0} y1={gy0} x2={w - 24} y2={gy0} stroke="#64748B" strokeWidth="1.5" />
        <line x1={gx0} y1="22" x2={gx0} y2={gy0} stroke="#64748B" strokeWidth="1.5" />
        {/* Forbidden shading left and right */}
        <rect x={gx0} y="30" width="44" height={gy0 - 30} fill="#FEE2E2" fillOpacity="0.65" />
        <rect x="276" y="30" width="60" height={gy0 - 30} fill="#FEE2E2" fillOpacity="0.65" />
        {/* Potential well curve */}
        <path d="M 74 36 Q 112 162 184 134 Q 252 108 292 36" fill="none" stroke="#2563EB" strokeWidth="2.6" />
        {/* Total Energy line */}
        <line x1={gx0} y1="76" x2={w - 24} y2="76" stroke="#059669" strokeWidth="2.2" strokeDasharray="5 4" />
        <circle cx="88" cy="76" r="4" fill="#DC2626" />
        <circle cx="276" cy="76" r="4" fill="#DC2626" />
        <SvgArrow x1={184} y1={76} x2={184} y2={134} color="#D97706" strokeWidth={2.2} id="we-ped-k" />
        <text x={gx0 + 6} y="68" fontSize="10" fontWeight="700" fill="#059669">E = K + U</text>
        <text x="192" y="108" fontSize="10" fontWeight="700" fill="#D97706">K = E − U</text>
        <text x="88" y="178" fontSize="9" fontWeight="700" fill="#DC2626" textAnchor="middle">x min</text>
        <text x="276" y="178" fontSize="9" fontWeight="700" fill="#DC2626" textAnchor="middle">x max</text>
        <text x="306" y="54" fontSize="9" fontWeight="700" fill="#991B1B" textAnchor="middle">Forbidden</text>
      </>
    );
  }

  if (kind === 'energy-equilibrium-stability') {
    return (
      <>
        <path
          d="M 38 74 Q 78 158 118 74 Q 158 32 198 74"
          fill="none"
          stroke="#2563EB"
          strokeWidth="2.6"
        />
        <line x1="220" y1="126" x2="328" y2="126" stroke="#059669" strokeWidth="2.6" />
        <circle cx="78" cy="116" r="6" fill="#059669" />
        <circle cx="158" cy="53" r="6" fill="#DC2626" />
        <circle cx="274" cy="120" r="6" fill="#D97706" />
        <text x="78" y="144" fontSize="10" fontWeight="700" fill="#059669" textAnchor="middle">Stable (U&quot; &gt; 0)</text>
        <text x="158" y="34" fontSize="10" fontWeight="700" fill="#DC2626" textAnchor="middle">Unstable (U&quot; &lt; 0)</text>
        <text x="274" y="146" fontSize="10" fontWeight="700" fill="#B45309" textAnchor="middle">Neutral (U&quot; = 0)</text>
        <text x={w / 2} y="182" fontSize="10" fontWeight="700" fill="#334155" textAnchor="middle">
          Equilibrium at dU/dx = 0; sign of d²U/dx² decides stability
        </text>
      </>
    );
  }

  if (kind === 'energy-conservation-mech') {
    return (
      <>
        {/* Roller coaster hill */}
        <path d="M 36 52 Q 86 52 128 148 Q 166 178 214 96" fill="none" stroke="#334155" strokeWidth="2.8" />
        <circle cx="52" cy="52" r="7" fill="#2563EB" />
        <circle cx="152" cy="162" r="7" fill="#059669" />
        <text x="52" y="36" fontSize="10" fontWeight="700" fill="#2563EB" textAnchor="middle">All Ug</text>
        <text x="152" y="184" fontSize="10" fontWeight="700" fill="#059669" textAnchor="middle">All K</text>

        {/* Bar charts on right */}
        <rect x="236" y="42" width="100" height="128" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
        <text x="286" y="58" fontSize="10" fontWeight="700" fill="#0F172A" textAnchor="middle">E = K + U = const</text>
        <rect x="250" y="76" width="20" height="72" fill="#2563EB" rx="2" />
        <text x="260" y="162" fontSize="9" fill="#2563EB" textAnchor="middle">Top</text>
        <rect x="280" y="112" width="20" height="36" fill="#2563EB" rx="2" />
        <rect x="280" y="76" width="20" height="36" fill="#059669" rx="2" />
        <text x="290" y="162" fontSize="9" fill="#334155" textAnchor="middle">Mid</text>
        <rect x="310" y="76" width="20" height="72" fill="#059669" rx="2" />
        <text x="320" y="162" fontSize="9" fill="#059669" textAnchor="middle">Low</text>
      </>
    );
  }

  if (kind === 'energy-dissipative-forces') {
    return (
      <>
        <line x1="28" y1="142" x2={w - 28} y2="142" stroke="#64748B" strokeWidth="2.4" />
        <rect x="84" y="106" width="50" height="36" rx="4" fill="#FEE2E2" stroke="#DC2626" strokeWidth="2" />
        <SvgArrow x1={134} y1={124} x2={212} y2={124} color="#2563EB" strokeWidth={2.5} id="we-df-v" />
        <SvgArrow x1={84} y1={132} x2={38} y2={132} color="#DC2626" strokeWidth={2.5} id="we-df-f" />
        <text x="176" y="114" fontSize="10" fontWeight="700" fill="#2563EB">Δx</text>
        <text x="58" y="122" fontSize="10" fontWeight="700" fill="#DC2626">fk</text>

        <rect x="228" y="42" width="104" height="84" rx="6" fill="#FFF7ED" stroke="#FDBA74" />
        <text x="280" y="62" fontSize="10" fontWeight="700" fill="#C2410C" textAnchor="middle">Energy Audit</text>
        <text x="280" y="84" fontSize="10" fill="#334155" textAnchor="middle">ΔEmech = −fk d</text>
        <text x="280" y="104" fontSize="10" fontWeight="700" fill="#DC2626" textAnchor="middle">ΔEth = +fk d</text>
        <text x={w / 2} y="176" fontSize="10" fontWeight="700" fill="#0F172A" textAnchor="middle">
          Total energy E = K + U + Eth remains strictly conserved
        </text>
      </>
    );
  }

  if (kind === 'energy-power-efficiency') {
    return (
      <>
        <rect x="24" y="64" width="84" height="62" rx="8" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.8" />
        <text x="66" y="92" fontSize="10" fontWeight="700" fill="#92400E" textAnchor="middle">Input Power</text>
        <text x="66" y="108" fontSize="10" fontWeight="700" fill="#92400E" textAnchor="middle">P in</text>

        <SvgArrow x1={108} y1={95} x2={148} y2={95} color="#D97706" strokeWidth={2.6} id="we-pe-in" />
        <rect x="150" y="54" width="76" height="82" rx="8" fill="#F8FAFC" stroke="#475569" strokeWidth="2" />
        <text x="188" y="90" fontSize="10" fontWeight="700" fill="#0F172A" textAnchor="middle">Machine</text>
        <text x="188" y="106" fontSize="10" fontWeight="700" fill="#2563EB" textAnchor="middle">η = Pout/Pin</text>

        <SvgArrow x1={226} y1={84} x2={266} y2={84} color="#059669" strokeWidth={2.8} id="we-pe-out" />
        <rect x="268" y="54" width="72" height="58" rx="8" fill="#ECFDF5" stroke="#059669" strokeWidth="1.8" />
        <text x="304" y="80" fontSize="10" fontWeight="700" fill="#047857" textAnchor="middle">Useful P</text>
        <text x="304" y="96" fontSize="10" fontWeight="700" fill="#047857" textAnchor="middle">P = F · v</text>

        <SvgArrow x1={188} y1={136} x2={188} y2={166} color="#DC2626" strokeWidth={2.4} id="we-pe-loss" />
        <text x="188" y="182" fontSize="10" fontWeight="700" fill="#DC2626" textAnchor="middle">Waste Heat P loss</text>
      </>
    );
  }

  if (kind === 'energy-methods-mechanics') {
    return (
      <>
        <path d="M 38 48 Q 48 144 128 144 L 240 144" fill="none" stroke="#334155" strokeWidth="2.8" />
        <circle cx="48" cy="64" r="7" fill="#2563EB" />
        <path d="M 240 144 L 252 134 L 260 154 L 268 134 L 276 154 L 284 144 L 298 144" fill="none" stroke="#059669" strokeWidth="2.2" />
        <line x1="298" y1="122" x2="298" y2="166" stroke="#334155" strokeWidth="3" />
        <text x="64" y="64" fontSize="10" fontWeight="700" fill="#2563EB">1. Height h (Ug)</text>
        <text x="164" y="132" fontSize="10" fontWeight="700" fill="#DC2626" textAnchor="middle">2. Rough strip (fk d)</text>
        <text x="268" y="114" fontSize="10" fontWeight="700" fill="#059669" textAnchor="middle">3. Spring (½kx²)</text>
        <text x={w / 2} y="184" fontSize="10" fontWeight="700" fill="#0F172A" textAnchor="middle">
          Energy methods jump straight from initial to final states without time t
        </text>
      </>
    );
  }

  // energy-effective-potential
  const gx0 = 46;
  const gy0 = 112;
  return (
    <>
      <line x1={gx0} y1={gy0} x2={w - 24} y2={gy0} stroke="#64748B" strokeWidth="1.5" />
      <line x1={gx0} y1="22" x2={gx0} y2={h - 22} stroke="#64748B" strokeWidth="1.5" />
      {/* Centrifugal L^2/(2mr^2) dashed */}
      <path d="M 62 32 Q 90 100 318 108" fill="none" stroke="#D97706" strokeWidth="1.8" strokeDasharray="4 3" />
      {/* Gravity -k/r dashed */}
      <path d="M 68 186 Q 112 126 318 118" fill="none" stroke="#0284C7" strokeWidth="1.8" strokeDasharray="4 3" />
      {/* Combined U_eff well */}
      <path d="M 74 28 Q 92 168 134 156 Q 190 132 318 115" fill="none" stroke="#2563EB" strokeWidth="2.8" />
      {/* Negative bound energy E */}
      <line x1={gx0} y1="138" x2={w - 24} y2="138" stroke="#059669" strokeWidth="2" strokeDasharray="5 4" />
      <circle cx="96" cy="138" r="4" fill="#DC2626" />
      <circle cx="204" cy="138" r="4" fill="#DC2626" />
      <circle cx="128" cy="156" r="4" fill="#059669" />
      <text x="116" y="42" fontSize="10" fontWeight="700" fill="#D97706">+L²/(2mr²)</text>
      <text x="122" y="184" fontSize="10" fontWeight="700" fill="#0284C7">−GMm/r</text>
      <text x="274" y="132" fontSize="10" fontWeight="700" fill="#059669">E &lt; 0 (Bound)</text>
      <text x="274" y="102" fontSize="10" fontWeight="700" fill="#2563EB">U eff(r)</text>
      <text x="128" y="172" fontSize="9" fontWeight="700" fill="#059669" textAnchor="middle">r₀</text>
      <text x={w - 22} y={gy0 + 12} fontSize="10" fill="#475569">r</text>
    </>
  );
}

export function WorkEnergyPracticeSvgContent({
  diagram,
}: {
  diagram: Extract<PracticeQuestion['diagram'], { title: string }>;
}) {
  if (diagram.kind === 'energy-force-distance') {
    return (
      <>
        <line x1="42" y1="152" x2="294" y2="152" stroke="#64748B" strokeWidth="1.6" />
        <line x1="42" y1="24" x2="42" y2="152" stroke="#64748B" strokeWidth="1.6" />
        <polygon points="42,152 132,54 222,54 268,152" fill="#DBEAFE" fillOpacity="0.85" />
        <polyline points="42,152 132,54 222,54 268,152" fill="none" stroke="#2563EB" strokeWidth="2.6" />
        <line x1="132" y1="54" x2="132" y2="152" stroke="#94A3B8" strokeDasharray="3 3" />
        <line x1="222" y1="54" x2="222" y2="152" stroke="#94A3B8" strokeDasharray="3 3" />
        <text x="12" y="34" fontSize="10" fontWeight="700" fill="#0F172A">F (N)</text>
        <text x="14" y="58" fontSize="10" fontWeight="700" fill="#2563EB">12</text>
        <text x="42" y="168" fontSize="10" fill="#334155" textAnchor="middle">0</text>
        <text x="132" y="168" fontSize="10" fill="#334155" textAnchor="middle">4</text>
        <text x="222" y="168" fontSize="10" fill="#334155" textAnchor="middle">8</text>
        <text x="268" y="168" fontSize="10" fill="#334155" textAnchor="middle">10 m</text>
        <text x="176" y="112" fontSize="11" fontWeight="700" fill="#1E40AF" textAnchor="middle">W = Area</text>
      </>
    );
  }

  if (diagram.kind === 'energy-pe-well') {
    return (
      <>
        <line x1="42" y1="154" x2="294" y2="154" stroke="#64748B" strokeWidth="1.5" />
        <line x1="42" y1="22" x2="42" y2="154" stroke="#64748B" strokeWidth="1.5" />
        <path d="M 62 38 Q 112 152 162 84 Q 204 28 242 128 Q 266 154 286 44" fill="none" stroke="#2563EB" strokeWidth="2.6" />
        <line x1="42" y1="76" x2="292" y2="76" stroke="#059669" strokeWidth="2" strokeDasharray="5 3" />
        <circle cx="112" cy="116" r="4.5" fill="#059669" />
        <circle cx="196" cy="54" r="4.5" fill="#DC2626" />
        <text x="12" y="34" fontSize="10" fontWeight="700" fill="#2563EB">U(x)</text>
        <text x="256" y="70" fontSize="10" fontWeight="700" fill="#059669">E = 10 J</text>
        <text x="112" y="134" fontSize="9" fontWeight="700" fill="#059669" textAnchor="middle">A (2 J)</text>
        <text x="196" y="44" fontSize="9" fontWeight="700" fill="#DC2626" textAnchor="middle">B (14 J)</text>
      </>
    );
  }

  // energy-ramp-spring
  return (
    <>
      <path d="M 38 42 Q 66 140 144 140 L 236 140" fill="none" stroke="#334155" strokeWidth="2.6" />
      <circle cx="48" cy="56" r="7" fill="#2563EB" />
      <path d="M 236 140 L 246 130 L 254 150 L 262 130 L 270 150 L 278 140 L 290 140" fill="none" stroke="#059669" strokeWidth="2.2" />
      <line x1="290" y1="118" x2="290" y2="162" stroke="#334155" strokeWidth="3" />
      <text x="64" y="58" fontSize="10" fontWeight="700" fill="#2563EB">m = 2 kg, h = 5 m</text>
      <text x="180" y="130" fontSize="10" fontWeight="700" fill="#DC2626" textAnchor="middle">Rough: 20 J loss</text>
      <text x="260" y="112" fontSize="10" fontWeight="700" fill="#059669" textAnchor="middle">k = 400 N/m</text>
    </>
  );
}
