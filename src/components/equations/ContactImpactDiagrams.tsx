import type { PracticeQuestion, TopicDiagramSpec } from '../../types/physics';

export const CONTACT_IMPACT_DIAGRAM_KINDS = new Set<TopicDiagramSpec['kind']>([
  'cim-unilateral-constraints',
  'cim-contact-forces',
  'cim-frictional-contact',
  'cim-impact-dynamics',
  'cim-impulse-collision',
  'cim-restitution-laws',
  'cim-simultaneous-impacts',
  'cim-rolling-slipping',
  'cim-rigid-body-contact',
]);

function Arrow({
  x1,
  y1,
  x2,
  y2,
  color,
  strokeWidth = 2.2,
  id,
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  color: string;
  strokeWidth?: number;
  id: string;
}) {
  return (
    <>
      <defs>
        <marker
          id={id}
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill={color} />
        </marker>
      </defs>
      <line
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        stroke={color}
        strokeWidth={strokeWidth}
        markerEnd={`url(#${id})`}
      />
    </>
  );
}

export function ContactImpactTopicSvgContent({
  kind,
  w,
  h,
}: {
  kind: TopicDiagramSpec['kind'];
  w: number;
  h: number;
}) {
  if (kind === 'cim-unilateral-constraints') {
    return (
      <>
        <text x="18" y="24" fontSize="11" fontWeight="700" fill="#0F172A">
          Signorini Complementarity (g_n ≥ 0, λ_n ≥ 0, g_n λ_n = 0)
        </text>
        {/* Left schematic: Block & surface with gap g_n */}
        <rect x="24" y="138" width="128" height="16" rx="2" fill="#E2E8F0" stroke="#64748B" />
        <rect x="64" y="76" width="48" height="36" rx="4" fill="#DBEAFE" stroke="#2563EB" strokeWidth="1.8" />
        <line x1="88" y1="112" x2="88" y2="138" stroke="#059669" strokeWidth="1.6" strokeDasharray="3 2" />
        <text x="95" y="129" fontSize="10" fontWeight="700" fill="#059669">g_n ≥ 0</text>
        <Arrow x1={88} y1={146} x2={88} y2={116} color="#DC2626" id="cim-uc-ln" />
        <text x="26" y="128" fontSize="10" fontWeight="700" fill="#DC2626">λ_n ≥ 0</text>
        <text x="24" y="176" fontSize="9.5" fill="#475569">No penetration / No adhesion</text>

        {/* Right graph: L-shaped complementarity */}
        <line x1="204" y1="156" x2="336" y2="156" stroke="#64748B" strokeWidth="1.5" />
        <line x1="204" y1="44" x2="204" y2="156" stroke="#64748B" strokeWidth="1.5" />
        <line x1="204" y1="54" x2="204" y2="156" stroke="#2563EB" strokeWidth="4" />
        <line x1="204" y1="156" x2="326" y2="156" stroke="#2563EB" strokeWidth="4" />
        <circle cx="204" cy="156" r="4.5" fill="#DC2626" />
        <text x="316" y="172" fontSize="10" fontWeight="700" fill="#0F172A">g_n</text>
        <text x="178" y="54" fontSize="10" fontWeight="700" fill="#0F172A">λ_n</text>
        <text x="214" y="76" fontSize="9.5" fontWeight="600" fill="#1D4ED8">Contact (g_n = 0)</text>
        <text x="234" y="146" fontSize="9.5" fontWeight="600" fill="#1D4ED8">Flight (λ_n = 0)</text>
      </>
    );
  }

  if (kind === 'cim-contact-forces') {
    return (
      <>
        <text x="18" y="24" fontSize="11" fontWeight="700" fill="#0F172A">
          Hertz–Hunt–Crossley Compliant Contact Patch
        </text>
        {/* Deformed sphere pressing flat plane */}
        <rect x="44" y="136" width="272" height="20" rx="2" fill="#E2E8F0" stroke="#64748B" />
        <path
          d="M 108 58 A 72 72 0 1 1 252 58 A 72 72 0 0 1 232 136 L 128 136 A 72 72 0 0 1 108 58 Z"
          fill="#DBEAFE"
          fillOpacity="0.65"
          stroke="#2563EB"
          strokeWidth="2"
        />
        {/* Undeformed ghost arc */}
        <path d="M 128 136 Q 180 160 232 136" fill="none" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="4 3" />
        {/* Pressure dome */}
        <path d="M 130 136 Q 180 92 230 136" fill="#FEE2E2" fillOpacity="0.8" stroke="#DC2626" strokeWidth="2" />
        <Arrow x1={180} y1={136} x2={180} y2={98} color="#DC2626" id="cim-cf-p" />
        <text x="186" y="114" fontSize="10" fontWeight="700" fill="#DC2626">p(r) = p₀√(1−r²/a²)</text>
        <line x1="128" y1="168" x2="232" y2="168" stroke="#0F172A" strokeWidth="1.4" />
        <text x="166" y="182" fontSize="10" fontWeight="700" fill="#0F172A">2a (patch)</text>
        <text x="242" y="150" fontSize="10" fontWeight="700" fill="#059669">δ</text>
        <text x="28" y="196" fontSize="9.5" fill="#334155">F_n = k_H δ^(3/2)(1 + c_hc δ̇)</text>
      </>
    );
  }

  if (kind === 'cim-frictional-contact') {
    const apexX = 166;
    const apexY = 164;
    return (
      <>
        <text x="18" y="24" fontSize="11" fontWeight="700" fill="#0F172A">
          Coulomb Friction Cone (||λ_t|| ≤ μ λ_n)
        </text>
        {/* Cone walls */}
        <polygon points={`${apexX},${apexY} 96,58 236,58`} fill="#DBEAFE" fillOpacity="0.5" stroke="#2563EB" strokeWidth="2" />
        <ellipse cx={apexX} cy="58" rx="70" ry="16" fill="#EFF6FF" stroke="#2563EB" strokeWidth="2" />
        <line x1={apexX} y1={apexY} x2={apexX} y2="38" stroke="#64748B" strokeWidth="1.5" strokeDasharray="3 3" />
        <text x={apexX + 4} y="42" fontSize="10" fontWeight="700" fill="#475569">λ_n</text>
        <Arrow x1={apexX} y1={apexY} x2={148} y2={88} color="#059669" id="cim-fc-stick" />
        <text x="106" y="114" fontSize="9.5" fontWeight="700" fill="#047857">Stick (Interior)</text>
        <Arrow x1={apexX} y1={apexY} x2={224} y2={68} color="#DC2626" id="cim-fc-slip" />
        <text x="234" y="88" fontSize="9.5" fontWeight="700" fill="#DC2626">Slip (Boundary)</text>
        <text x="242" y="114" fontSize="9.5" fill="#475569">tan α = μ</text>
        <text x="20" y="188" fontSize="9.5" fill="#334155">Sliding sets λ_t = −μ λ_n (v_t / ||v_t||)</text>
      </>
    );
  }

  if (kind === 'cim-impact-dynamics') {
    return (
      <>
        <text x="18" y="24" fontSize="11" fontWeight="700" fill="#0F172A">
          Asymptotic Impact Limit (Δt → 0) & Velocity Jump
        </text>
        {/* Left: Sharp force spike */}
        <line x1="28" y1="156" x2="164" y2="156" stroke="#64748B" strokeWidth="1.5" />
        <line x1="38" y1="42" x2="38" y2="156" stroke="#64748B" strokeWidth="1.5" />
        <path d="M 38 156 L 82 156 Q 94 46 106 156 L 154 156" fill="#FEE2E2" stroke="#DC2626" strokeWidth="2.2" />
        <text x="106" y="64" fontSize="10" fontWeight="700" fill="#DC2626">P_n = ∫F_n dt</text>
        <text x="84" y="172" fontSize="9.5" fill="#475569">Δt → 0</text>
        <text x="26" y="50" fontSize="10" fontWeight="700" fill="#DC2626">F_n</text>

        {/* Right: Step jump in velocity */}
        <line x1="196" y1="110" x2="338" y2="110" stroke="#94A3B8" strokeWidth="1.2" strokeDasharray="3 3" />
        <line x1="206" y1="42" x2="206" y2="162" stroke="#64748B" strokeWidth="1.5" />
        <line x1="206" y1="162" x2="338" y2="162" stroke="#64748B" strokeWidth="1.5" />
        <path d="M 206 144 L 268 144 L 268 64 L 330 64" fill="none" stroke="#2563EB" strokeWidth="2.5" />
        <text x="214" y="138" fontSize="10" fontWeight="700" fill="#1D4ED8">v_n⁻ &lt; 0</text>
        <text x="276" y="56" fontSize="10" fontWeight="700" fill="#1D4ED8">v_n⁺ &gt; 0</text>
        <text x="196" y="182" fontSize="9.5" fill="#334155">M(q̇⁺ − q̇⁻) = W_n P_n + W_t P_t</text>
      </>
    );
  }

  if (kind === 'cim-impulse-collision') {
    return (
      <>
        <text x="18" y="24" fontSize="11" fontWeight="700" fill="#0F172A">
          Darboux–Keller Velocity Space (v_t, v_n)
        </text>
        <line x1="180" y1="38" x2="180" y2="180" stroke="#64748B" strokeWidth="1.5" />
        <line x1="40" y1="112" x2="328" y2="112" stroke="#64748B" strokeWidth="1.5" />
        <text x="314" y="126" fontSize="10" fontWeight="700" fill="#0F172A">v_t</text>
        <text x="186" y="46" fontSize="10" fontWeight="700" fill="#0F172A">v_n</text>
        {/* Trajectory hitting stick axis v_t = 0 and climbing */}
        <path d="M 284 166 L 180 120 L 180 58" fill="none" stroke="#2563EB" strokeWidth="2.6" />
        {/* Reversal dashed path */}
        <path d="M 180 120 L 118 58" fill="none" stroke="#DC2626" strokeWidth="2" strokeDasharray="4 3" />
        <circle cx="284" cy="166" r="4.5" fill="#0F172A" />
        <circle cx="180" cy="120" r="4.5" fill="#059669" />
        <text x="246" y="178" fontSize="9.5" fontWeight="700" fill="#0F172A">(v_t⁻, v_n⁻)</text>
        <text x="188" y="128" fontSize="9.5" fontWeight="700" fill="#059669">Stick (v_t = 0)</text>
        <text x="188" y="64" fontSize="9.5" fontWeight="700" fill="#2563EB">|W_nt/W_tt| ≤ μ</text>
        <text x="58" y="64" fontSize="9.5" fontWeight="700" fill="#DC2626">Slip reversal</text>
      </>
    );
  }

  if (kind === 'cim-restitution-laws') {
    return (
      <>
        <text x="18" y="24" fontSize="11" fontWeight="700" fill="#0F172A">
          Normal Velocity vs. Impulse Work (Stronge e_*² = W_r / |W_c|)
        </text>
        <line x1="48" y1="106" x2="332" y2="106" stroke="#475569" strokeWidth="1.5" />
        <line x1="48" y1="42" x2="48" y2="176" stroke="#475569" strokeWidth="1.5" />
        {/* Compression negative triangle */}
        <polygon points="48,166 196,106 48,106" fill="#FEE2E2" fillOpacity="0.85" stroke="#DC2626" strokeWidth="2" />
        {/* Restitution positive triangle */}
        <polygon points="196,106 286,58 286,106" fill="#D1FAE5" fillOpacity="0.85" stroke="#059669" strokeWidth="2" />
        <line x1="196" y1="106" x2="286" y2="58" stroke="#059669" strokeWidth="2.4" />
        <text x="86" y="124" fontSize="10" fontWeight="700" fill="#B91C1C">|W_c| (Comp.)</text>
        <text x="218" y="96" fontSize="10" fontWeight="700" fill="#047857">W_r = e_*²|W_c|</text>
        <text x="190" y="122" fontSize="9.5" fontWeight="700" fill="#0F172A">P_c</text>
        <text x="282" y="122" fontSize="9.5" fontWeight="700" fill="#0F172A">P_f</text>
        <text x="314" y="120" fontSize="10" fill="#475569">P_n</text>
        <text x="18" y="54" fontSize="10" fontWeight="700" fill="#0F172A">v_n</text>
      </>
    );
  }

  if (kind === 'cim-simultaneous-impacts') {
    const ys = 96;
    const xs = [64, 122, 166, 210, 294];
    return (
      <>
        <text x="18" y="24" fontSize="11" fontWeight="700" fill="#0F172A">
          Multi-Body Cradle & Delassus Coupling W Λ + b ≥ 0
        </text>
        {/* Top bar */}
        <line x1="48" y1="42" x2="312" y2="42" stroke="#475569" strokeWidth="3" />
        {xs.map((cx, i) => (
          <g key={i}>
            <line x1={cx} y1="42" x2={cx} y2={ys} stroke="#94A3B8" strokeWidth="1.4" />
            <circle
              cx={cx}
              cy={ys}
              r="21"
              fill={i === 0 ? '#DBEAFE' : i === 4 ? '#D1FAE5' : '#F1F5F9'}
              stroke={i === 0 ? '#2563EB' : i === 4 ? '#059669' : '#475569'}
              strokeWidth="2"
            />
            <text x={cx - 4} y={ys + 4} fontSize="10" fontWeight="700" fill="#0F172A">
              {i + 1}
            </text>
          </g>
        ))}
        <Arrow x1={88} y1={ys} x2={116} y2={ys} color="#2563EB" id="cim-si-in" />
        <Arrow x1={318} y1={ys} x2={346} y2={ys} color="#059669" id="cim-si-out" />
        <text x="48" y="138" fontSize="10" fontWeight="700" fill="#2563EB">v⁻</text>
        <text x="314" y="138" fontSize="10" fontWeight="700" fill="#059669">v⁺</text>
        <text x="34" y="168" fontSize="9.5" fill="#334155">
          Tridiagonal W_ii = 2/m, W_ij = −1/m couples contacts Λ₁…Λ_{4}
        </text>
      </>
    );
  }

  if (kind === 'cim-rolling-slipping') {
    return (
      <>
        <text x="18" y="24" fontSize="11" fontWeight="700" fill="#0F172A">
          Slip-to-Roll Transition: v(t) & Rω(t) → v_f
        </text>
        {/* Axes */}
        <line x1="48" y1="164" x2="332" y2="164" stroke="#64748B" strokeWidth="1.5" />
        <line x1="48" y1="42" x2="48" y2="164" stroke="#64748B" strokeWidth="1.5" />
        {/* v(t) decreasing linearly then flat */}
        <path d="M 48 58 L 210 104 L 324 104" fill="none" stroke="#2563EB" strokeWidth="2.5" />
        {/* R*omega(t) increasing linearly then flat */}
        <path d="M 48 164 L 210 104 L 324 104" fill="none" stroke="#059669" strokeWidth="2.5" strokeDasharray="5 3" />
        <line x1="210" y1="54" x2="210" y2="164" stroke="#94A3B8" strokeWidth="1.4" strokeDasharray="3 3" />
        <circle cx="210" cy="104" r="4.5" fill="#DC2626" />
        <text x="58" y="58" fontSize="10" fontWeight="700" fill="#2563EB">v(t)</text>
        <text x="72" y="142" fontSize="10" fontWeight="700" fill="#059669">Rω(t)</text>
        <text x="196" y="180" fontSize="10" fontWeight="700" fill="#DC2626">t_roll</text>
        <text x="228" y="96" fontSize="10" fontWeight="700" fill="#0F172A">v_f = Rω_f</text>
        <text x="234" y="146" fontSize="9.5" fill="#475569">Pure Rolling (v_c = 0)</text>
      </>
    );
  }

  // cim-rigid-body-contact
  return (
    <>
      <text x="18" y="24" fontSize="11" fontWeight="700" fill="#0F172A">
        Unified Rigid-Body Contact Kinematics (J_c Twist & Wrench)
      </text>
      <line x1="36" y1="164" x2="324" y2="164" stroke="#475569" strokeWidth="2.2" />
      <circle cx="176" cy="108" r="56" fill="#DBEAFE" fillOpacity="0.65" stroke="#2563EB" strokeWidth="2.2" />
      <circle cx="176" cy="108" r="4" fill="#0F172A" />
      <circle cx="176" cy="164" r="4" fill="#DC2626" />
      {/* Lever arm r_c */}
      <Arrow x1={176} y1={108} x2={176} y2={159} color="#475569" id="cim-rbc-rc" />
      {/* Normal & friction reaction at contact */}
      <Arrow x1={176} y1={164} x2={176} y2={122} color="#059669" id="cim-rbc-ln" />
      <Arrow x1={176} y1={164} x2={116} y2={164} color="#DC2626" id="cim-rbc-lt" />
      {/* CM velocity & spin */}
      <Arrow x1={176} y1={108} x2={252} y2={108} color="#2563EB" id="cim-rbc-v" />
      <text x="256" y="112" fontSize="10" fontWeight="700" fill="#2563EB">v_cm, ω</text>
      <text x="184" y="138" fontSize="10" fontWeight="700" fill="#059669">r_c, λ_n</text>
      <text x="108" y="180" fontSize="10" fontWeight="700" fill="#DC2626">λ_t</text>
      <text x="234" y="182" fontSize="9.5" fill="#334155">v_c = J_c (v_cm, ω)ᵀ</text>
    </>
  );
}

export function ContactImpactPracticeSvgContent({
  diagram,
}: {
  diagram: Extract<PracticeQuestion['diagram'], { title: string }>;
}) {
  if (diagram.kind === 'cim-signorini-cone-q') {
    return (
      <>
        <rect x="28" y="130" width="136" height="16" fill="#E2E8F0" stroke="#64748B" />
        <rect x="72" y="72" width="48" height="36" rx="4" fill="#DBEAFE" stroke="#2563EB" strokeWidth="1.8" />
        <line x1="96" y1="108" x2="96" y2="130" stroke="#059669" strokeWidth="1.6" strokeDasharray="3 2" />
        <text x="102" y="122" fontSize="10" fontWeight="700" fill="#059669">g_n ≥ 0</text>
        <Arrow x1={96} y1={142} x2={96} y2={112} color="#DC2626" id="cim-pq-sc" />
        <text x="42" y="122" fontSize="10" fontWeight="700" fill="#DC2626">λ_n ≥ 0</text>
        <line x1="202" y1="146" x2="316" y2="146" stroke="#2563EB" strokeWidth="3.5" />
        <line x1="202" y1="54" x2="202" y2="146" stroke="#2563EB" strokeWidth="3.5" />
        <text x="210" y="68" fontSize="10" fontWeight="700" fill="#1D4ED8">g_n λ_n = 0</text>
      </>
    );
  }

  if (diagram.kind === 'cim-eccentric-impulse-q') {
    return (
      <>
        <rect x="64" y="76" width="212" height="18" rx="4" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2" />
        <circle cx="170" cy="85" r="4" fill="#0F172A" />
        <text x="164" y="68" fontSize="10" fontWeight="700" fill="#0F172A">CM</text>
        <polygon points="238,94 228,128 248,128" fill="#E2E8F0" stroke="#475569" strokeWidth="1.5" />
        <Arrow x1={238} y1={134} x2={238} y2={98} color="#DC2626" id="cim-pq-imp" />
        <text x="246" y="114" fontSize="10" fontWeight="700" fill="#DC2626">P_n</text>
        <line x1="170" y1="108" x2="238" y2="108" stroke="#059669" strokeWidth="1.6" />
        <text x="196" y="122" fontSize="10" fontWeight="700" fill="#059669">d = 0.4 m</text>
      </>
    );
  }

  // cim-rolling-transition-q
  return (
    <>
      <line x1="36" y1="146" x2="308" y2="146" stroke="#475569" strokeWidth="2" />
      <circle cx="114" cy="108" r="38" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2" />
      <circle cx="114" cy="108" r="3.5" fill="#0F172A" />
      <Arrow x1={114} y1={108} x2={182} y2={108} color="#2563EB" id="cim-pq-v0" />
      <Arrow x1={114} y1={146} x2={68} y2={146} color="#DC2626" id="cim-pq-fk" />
      <text x="186" y="112" fontSize="10" fontWeight="700" fill="#2563EB">v₀ = 9 m/s, ω₀ = 0</text>
      <text x="58" y="164" fontSize="10" fontWeight="700" fill="#DC2626">f_k = μ_k mg</text>
      <text x="210" y="140" fontSize="10" fontWeight="700" fill="#059669">→ v_f = Rω_f</text>
    </>
  );
}
