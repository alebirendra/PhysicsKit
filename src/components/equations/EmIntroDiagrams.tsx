import type { PracticeQuestion, TopicDiagramSpec } from '../../types/physics';

export const EM_INTRO_DIAGRAM_KINDS = new Set<TopicDiagramSpec['kind']>([
  'em-intro-historical',
  'em-intro-scope',
  'em-intro-phenomena',
  'em-intro-charge-properties',
  'em-intro-positive-negative',
  'em-intro-conductors-insulators',
  'em-intro-quantization',
  'em-intro-conservation',
  'em-intro-coulomb',
  'em-intro-em-interactions',
  'em-intro-quantities',
  'em-intro-si-units',
  'em-intro-constants',
  'em-intro-micro-macro',
  'em-intro-relativistic',
]);

function EmArrow({
  x1,
  y1,
  x2,
  y2,
  color,
  strokeWidth = 2.0,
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

export function EmIntroTopicSvgContent({
  kind,
}: {
  kind: TopicDiagramSpec['kind'];
  w: number;
  h: number;
}) {
  if (kind === 'em-intro-historical') {
    return (
      <>
        <text x="16" y="24" fontSize="11" fontWeight="700" fill="#0F172A">
          Unification of Electricity, Magnetism &amp; Light
        </text>
        <line x1="28" y1="98" x2="332" y2="98" stroke="#94A3B8" strokeWidth="2" />
        {[
          { x: 42, y: 98, yr: '1785', name: 'Coulomb', c: '#2563EB' },
          { x: 112, y: 98, yr: '1820', name: 'Ørsted', c: '#0284C7' },
          { x: 182, y: 98, yr: '1831', name: 'Faraday', c: '#059669' },
          { x: 252, y: 98, yr: '1865', name: 'Maxwell', c: '#D97706' },
          { x: 318, y: 98, yr: '1905', name: 'Einstein', c: '#DC2626' },
        ].map((node, i) => (
          <g key={node.yr}>
            <circle cx={node.x} cy={node.y} r="6.5" fill={node.c} />
            <text
              x={node.x}
              y={i % 2 === 0 ? 74 : 124}
              fontSize="9.5"
              fontWeight="700"
              fill={node.c}
              textAnchor="middle"
            >
              {node.yr}
            </text>
            <text
              x={node.x}
              y={i % 2 === 0 ? 85 : 136}
              fontSize="9.5"
              fontWeight="600"
              fill="#334155"
              textAnchor="middle"
            >
              {node.name}
            </text>
          </g>
        ))}
        <rect x="64" y="150" width="232" height="24" rx="5" fill="#EFF6FF" stroke="#93C5FD" />
        <text x="180" y="166" fontSize="9.5" fontWeight="700" fill="#1D4ED8" textAnchor="middle">
          Static E + Steady B → Dynamic Waves c = 1/√(ε₀μ₀)
        </text>
      </>
    );
  }

  if (kind === 'em-intro-scope') {
    return (
      <>
        <text x="16" y="24" fontSize="11" fontWeight="700" fill="#0F172A">
          Domain of Classical Electromagnetism (ħ → 0)
        </text>
        <rect x="26" y="64" width="76" height="62" rx="6" fill="#FEF2F2" stroke="#FCA5A5" />
        <text x="64" y="88" fontSize="9.5" fontWeight="700" fill="#B91C1C" textAnchor="middle">Atomic QED</text>
        <text x="64" y="102" fontSize="8.5" fill="#7F1D1D" textAnchor="middle">&lt; 10⁻¹⁰ m</text>
        <text x="64" y="116" fontSize="8" fill="#991B1B" textAnchor="middle">Single Photons</text>

        <rect x="110" y="54" width="142" height="82" rx="6" fill="#EFF6FF" stroke="#2563EB" strokeWidth="1.8" />
        <text x="181" y="76" fontSize="10" fontWeight="700" fill="#1D4ED8" textAnchor="middle">Classical Maxwell</text>
        <text x="181" y="92" fontSize="8.5" fill="#1E40AF" textAnchor="middle">10⁻⁷ m → 10⁸ m</text>
        <text x="181" y="108" fontSize="8.5" fill="#334155" textAnchor="middle">Chips, Motors, Lasers,</text>
        <text x="181" y="121" fontSize="8.5" fill="#334155" textAnchor="middle">Antennas &amp; Fields</text>

        <rect x="260" y="64" width="76" height="62" rx="6" fill="#ECFDF5" stroke="#6EE7B7" />
        <text x="298" y="88" fontSize="9.5" fontWeight="700" fill="#047857" textAnchor="middle">Astrophysics</text>
        <text x="298" y="102" fontSize="8.5" fill="#065F46" textAnchor="middle">&gt; 10⁹ m</text>
        <text x="298" y="116" fontSize="8" fill="#065F46" textAnchor="middle">Magnetospheres</text>

        <text x="180" y="162" fontSize="9.5" fontWeight="600" fill="#475569" textAnchor="middle">
          Valid whenever N_γ ≫ 1 and E ≪ E_crit ≈ 1.3 × 10¹⁸ V/m
        </text>
      </>
    );
  }

  if (kind === 'em-intro-phenomena') {
    return (
      <>
        <text x="16" y="24" fontSize="11" fontWeight="700" fill="#0F172A">
          Electric Monopole Field vs. Magnetic Closed Loops
        </text>
        {/* Left: +q to -q */}
        <circle cx="52" cy="100" r="10" fill="#FEE2E2" stroke="#DC2626" strokeWidth="1.6" />
        <text x="52" y="104" fontSize="11" fontWeight="700" fill="#DC2626" textAnchor="middle">+</text>
        <circle cx="144" cy="100" r="10" fill="#DBEAFE" stroke="#2563EB" strokeWidth="1.6" />
        <text x="144" y="104" fontSize="11" fontWeight="700" fill="#2563EB" textAnchor="middle">−</text>
        <EmArrow x1={62} y1={100} x2={132} y2={100} color="#DC2626" strokeWidth={2} id="em-ph-e1" />
        <path d="M 56 90 Q 98 54 140 90" fill="none" stroke="#EF4444" strokeWidth="1.6" />
        <path d="M 56 110 Q 98 146 140 110" fill="none" stroke="#EF4444" strokeWidth="1.6" />
        <text x="98" y="160" fontSize="9.5" fontWeight="700" fill="#DC2626" textAnchor="middle">∇·E = ρ/ε₀ (Sources)</text>

        {/* Right: closed B loops around current I */}
        <line x1="264" y1="42" x2="264" y2="146" stroke="#0F172A" strokeWidth="2.8" />
        <EmArrow x1={264} y1={146} x2={264} y2={42} color="#0F172A" strokeWidth={2.4} id="em-ph-i" />
        <ellipse cx="264" cy="96" rx="44" ry="18" fill="none" stroke="#0284C7" strokeWidth="2" />
        <ellipse cx="264" cy="96" rx="64" ry="27" fill="none" stroke="#38BDF8" strokeWidth="1.5" strokeDasharray="4 3" />
        <text x="276" y="54" fontSize="10" fontWeight="700" fill="#0F172A">I</text>
        <text x="264" y="160" fontSize="9.5" fontWeight="700" fill="#0284C7" textAnchor="middle">∇·B = 0 (Closed Loops)</text>
      </>
    );
  }

  if (kind === 'em-intro-charge-properties') {
    return (
      <>
        <text x="16" y="24" fontSize="11" fontWeight="700" fill="#0F172A">
          Four Fundamental Axioms of Electric Charge q
        </text>
        <circle cx="180" cy="100" r="20" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2" />
        <text x="180" y="105" fontSize="13" fontWeight="700" fill="#1D4ED8" textAnchor="middle">q</text>

        {[
          { x: 24, y: 40, t: '1. Scalar Additivity', s: 'Q = Σ qᵢ' },
          { x: 214, y: 40, t: '2. Quantization', s: 'q = n e (n ∈ ℤ)' },
          { x: 24, y: 126, t: '3. Conservation', s: '∂ₜρ + ∇·J = 0' },
          { x: 214, y: 126, t: '4. Boost Invariance', s: 'q′ = q (∀ v < c)' },
        ].map((card) => (
          <g key={card.t}>
            <rect x={card.x} y={card.y} width="122" height="44" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
            <text x={card.x + 61} y={card.y + 18} fontSize="9.5" fontWeight="700" fill="#0F172A" textAnchor="middle">
              {card.t}
            </text>
            <text x={card.x + 61} y={card.y + 34} fontSize="9" fontWeight="600" fill="#0284C7" textAnchor="middle">
              {card.s}
            </text>
          </g>
        ))}
      </>
    );
  }

  if (kind === 'em-intro-positive-negative') {
    return (
      <>
        <text x="16" y="24" fontSize="11" fontWeight="700" fill="#0F172A">
          Polarity Rules &amp; Neutral Dipole Polarization
        </text>
        {/* Top row: repulsion & attraction */}
        <circle cx="52" cy="64" r="10" fill="#FEE2E2" stroke="#DC2626" strokeWidth="1.6" />
        <text x="52" y="68" fontSize="11" fontWeight="700" fill="#DC2626" textAnchor="middle">+</text>
        <EmArrow x1={40} y1={64} x2={20} y2={64} color="#DC2626" id="em-pn-1" />
        <circle cx="110" cy="64" r="10" fill="#FEE2E2" stroke="#DC2626" strokeWidth="1.6" />
        <text x="110" y="68" fontSize="11" fontWeight="700" fill="#DC2626" textAnchor="middle">+</text>
        <EmArrow x1={122} y1={64} x2={142} y2={64} color="#DC2626" id="em-pn-2" />
        <text x="81" y="88" fontSize="9" fontWeight="700" fill="#DC2626" textAnchor="middle">Like: Repel</text>

        <circle cx="222" cy="64" r="10" fill="#FEE2E2" stroke="#DC2626" strokeWidth="1.6" />
        <text x="222" y="68" fontSize="11" fontWeight="700" fill="#DC2626" textAnchor="middle">+</text>
        <EmArrow x1={234} y1={64} x2={254} y2={64} color="#059669" id="em-pn-3" />
        <circle cx="298" cy="64" r="10" fill="#DBEAFE" stroke="#2563EB" strokeWidth="1.6" />
        <text x="298" y="68" fontSize="11" fontWeight="700" fill="#2563EB" textAnchor="middle">−</text>
        <EmArrow x1={286} y1={64} x2={266} y2={64} color="#059669" id="em-pn-4" />
        <text x="260" y="88" fontSize="9" fontWeight="700" fill="#059669" textAnchor="middle">Unlike: Attract</text>

        {/* Bottom: neutral induction */}
        <rect x="48" y="118" width="54" height="22" rx="4" fill="#FEE2E2" stroke="#DC2626" />
        <text x="75" y="133" fontSize="10" fontWeight="700" fill="#DC2626" textAnchor="middle">+ + + Rod</text>
        <ellipse cx="222" cy="129" rx="46" ry="16" fill="#F1F5F9" stroke="#64748B" strokeWidth="1.6" />
        <text x="192" y="133" fontSize="11" fontWeight="700" fill="#2563EB" textAnchor="middle">− −</text>
        <text x="250" y="133" fontSize="11" fontWeight="700" fill="#DC2626" textAnchor="middle">+ +</text>
        <EmArrow x1={174} y1={129} x2={132} y2={129} color="#059669" id="em-pn-ind" />
        <text x="180" y="166" fontSize="9" fontWeight="600" fill="#334155" textAnchor="middle">
          Neutral speck polarizes → net inward attraction F_net &gt; 0
        </text>
      </>
    );
  }

  if (kind === 'em-intro-conductors-insulators') {
    return (
      <>
        <text x="16" y="24" fontSize="11" fontWeight="700" fill="#0F172A">
          Electronic Band Gaps &amp; Charge Mobility
        </text>
        {/* Conductor */}
        <rect x="28" y="48" width="84" height="36" rx="3" fill="#DBEAFE" stroke="#2563EB" />
        <rect x="28" y="76" width="84" height="42" rx="3" fill="#93C5FD" fillOpacity="0.65" stroke="#1D4ED8" />
        <text x="70" y="136" fontSize="9.5" fontWeight="700" fill="#1D4ED8" textAnchor="middle">Conductor</text>
        <text x="70" y="150" fontSize="8.5" fill="#475569" textAnchor="middle">Overlap (E_g = 0)</text>

        {/* Semiconductor */}
        <rect x="138" y="48" width="84" height="26" rx="3" fill="#E0F2FE" stroke="#0284C7" />
        <rect x="138" y="92" width="84" height="26" rx="3" fill="#BAE6FD" stroke="#0369A1" />
        <EmArrow x1={180} y1={91} x2={180} y2={76} color="#D97706" strokeWidth={1.8} id="em-band-sc" />
        <text x="196" y="86" fontSize="8.5" fontWeight="700" fill="#B45309">1.1 eV</text>
        <text x="180" y="136" fontSize="9.5" fontWeight="700" fill="#0284C7" textAnchor="middle">Semiconductor</text>
        <text x="180" y="150" fontSize="8.5" fill="#475569" textAnchor="middle">Tunable n(T)</text>

        {/* Insulator */}
        <rect x="248" y="42" width="84" height="20" rx="3" fill="#F1F5F9" stroke="#64748B" />
        <rect x="248" y="102" width="84" height="20" rx="3" fill="#CBD5E1" stroke="#475569" />
        <text x="290" y="86" fontSize="8.5" fontWeight="700" fill="#B91C1C" textAnchor="middle">Gap &gt; 5 eV</text>
        <text x="290" y="136" fontSize="9.5" fontWeight="700" fill="#334155" textAnchor="middle">Insulator</text>
        <text x="290" y="150" fontSize="8.5" fill="#475569" textAnchor="middle">Bound Dipoles</text>
      </>
    );
  }

  if (kind === 'em-intro-quantization') {
    return (
      <>
        <text x="16" y="24" fontSize="11" fontWeight="700" fill="#0F172A">
          Millikan Droplet Balance &amp; Discrete Ladder q = ne
        </text>
        {/* Left: Oil drop plates */}
        <rect x="28" y="54" width="118" height="10" rx="2" fill="#475569" />
        <rect x="28" y="140" width="118" height="10" rx="2" fill="#475569" />
        <circle cx="87" cy="102" r="9" fill="#FDE68A" stroke="#D97706" strokeWidth="1.8" />
        <EmArrow x1={87} y1={92} x2={87} y2={70} color="#2563EB" strokeWidth={2.2} id="em-mil-qe" />
        <EmArrow x1={87} y1={112} x2={87} y2={134} color="#DC2626" strokeWidth={2.2} id="em-mil-mg" />
        <text x="102" y="82" fontSize="9.5" fontWeight="700" fill="#2563EB">qE = neE</text>
        <text x="102" y="130" fontSize="9.5" fontWeight="700" fill="#DC2626">mg</text>

        {/* Right: Discrete charge ladder */}
        <line x1="200" y1="46" x2="200" y2="156" stroke="#64748B" strokeWidth="1.6" />
        {[
          { y: 54, label: '+2e' },
          { y: 78, label: '+1e' },
          { y: 102, label: '0' },
          { y: 126, label: '−1e' },
          { y: 150, label: '−2e' },
        ].map((rung) => (
          <g key={rung.label}>
            <line x1="194" y1={rung.y} x2="256" y2={rung.y} stroke="#0284C7" strokeWidth="2.4" />
            <text x="266" y={rung.y + 3} fontSize="9.5" fontWeight="700" fill="#0F172A">
              {rung.label}
            </text>
          </g>
        ))}
        <text x="225" y="172" fontSize="9" fill="#64748B" textAnchor="middle">Non-integer levels forbidden</text>
      </>
    );
  }

  if (kind === 'em-intro-conservation') {
    return (
      <>
        <text x="16" y="24" fontSize="11" fontWeight="700" fill="#0F172A">
          Local Continuity &amp; Isolated Contact Equalization
        </text>
        {/* Left: Control Volume */}
        <ellipse cx="92" cy="102" rx="54" ry="38" fill="#EFF6FF" stroke="#2563EB" strokeWidth="2" strokeDasharray="5 3" />
        <text x="92" y="100" fontSize="10.5" fontWeight="700" fill="#1D4ED8" textAnchor="middle">Q(t) = ∫ ρ dV</text>
        <EmArrow x1={134} y1={84} x2={168} y2={70} color="#DC2626" id="em-con-j1" />
        <EmArrow x1={142} y1={108} x2={176} y2={116} color="#DC2626" id="em-con-j2" />
        <text x="168" y="64" fontSize="9.5" fontWeight="700" fill="#DC2626">J</text>
        <text x="92" y="160" fontSize="9" fontWeight="600" fill="#334155" textAnchor="middle">∂ρ/∂t + ∇·J = 0</text>

        {/* Right: Equal spheres */}
        <circle cx="222" cy="82" r="18" fill="#FEE2E2" stroke="#DC2626" strokeWidth="1.8" />
        <circle cx="308" cy="82" r="18" fill="#DBEAFE" stroke="#2563EB" strokeWidth="1.8" />
        <line x1="240" y1="82" x2="290" y2="82" stroke="#059669" strokeWidth="2.5" strokeDasharray="3 2" />
        <text x="222" y="86" fontSize="9.5" fontWeight="700" fill="#DC2626" textAnchor="middle">+6 μC</text>
        <text x="308" y="86" fontSize="9.5" fontWeight="700" fill="#2563EB" textAnchor="middle">−2 μC</text>
        <text x="265" y="128" fontSize="9.5" fontWeight="700" fill="#059669" textAnchor="middle">
          After Contact: +2 μC | +2 μC
        </text>
        <text x="265" y="144" fontSize="9" fill="#475569" textAnchor="middle">Total Q = +4 μC Unchanged</text>
      </>
    );
  }

  if (kind === 'em-intro-coulomb') {
    return (
      <>
        <text x="16" y="24" fontSize="11" fontWeight="700" fill="#0F172A">
          Vector Superposition of Inverse-Square Coulomb Forces
        </text>
        <circle cx="52" cy="140" r="11" fill="#FEE2E2" stroke="#DC2626" strokeWidth="1.8" />
        <text x="52" y="144" fontSize="10" fontWeight="700" fill="#DC2626" textAnchor="middle">+q₁</text>
        <circle cx="52" cy="64" r="11" fill="#DBEAFE" stroke="#2563EB" strokeWidth="1.8" />
        <text x="52" y="68" fontSize="10" fontWeight="700" fill="#2563EB" textAnchor="middle">−q₂</text>

        <line x1="63" y1="134" x2="180" y2="96" stroke="#CBD5E1" strokeWidth="1.4" strokeDasharray="4 3" />
        <line x1="63" y1="68" x2="180" y2="96" stroke="#CBD5E1" strokeWidth="1.4" strokeDasharray="4 3" />

        <circle cx="180" cy="96" r="10" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.8" />
        <text x="180" y="100" fontSize="10" fontWeight="700" fill="#B45309" textAnchor="middle">+q₀</text>

        <EmArrow x1={188} y1={93} x2={252} y2={72} color="#DC2626" strokeWidth={2.2} id="em-cou-f1" />
        <EmArrow x1={172} y1={94} x2={122} y2={82} color="#2563EB" strokeWidth={2.2} id="em-cou-f2" />
        <EmArrow x1={180} y1={96} x2={208} y2={58} color="#059669" strokeWidth={2.8} id="em-cou-fn" />
        <text x="258" y="75" fontSize="9.5" fontWeight="700" fill="#DC2626">F₁</text>
        <text x="114" y="76" fontSize="9.5" fontWeight="700" fill="#2563EB">F₂</text>
        <text x="214" y="54" fontSize="10" fontWeight="700" fill="#059669">F_net = F₁ + F₂</text>
        <text x="252" y="148" fontSize="9.5" fontWeight="600" fill="#334155" textAnchor="middle">
          Proton F_e / F_G ≈ 1.24 × 10³⁶
        </text>
      </>
    );
  }

  if (kind === 'em-intro-em-interactions') {
    return (
      <>
        <text x="16" y="24" fontSize="11" fontWeight="700" fill="#0F172A">
          Lorentz Force Velocity Selector: F = q(E + v × B)
        </text>
        <rect x="86" y="46" width="188" height="10" fill="#FEE2E2" stroke="#DC2626" />
        <rect x="86" y="142" width="188" height="10" fill="#DBEAFE" stroke="#2563EB" />
        <EmArrow x1={116} y1={62} x2={116} y2={136} color="#FCA5A5" strokeWidth={1.6} id="em-lor-e1" />
        <EmArrow x1={244} y1={62} x2={244} y2={136} color="#FCA5A5" strokeWidth={1.6} id="em-lor-e2" />
        <text x="96" y="78" fontSize="9.5" fontWeight="700" fill="#DC2626">E</text>
        <text x="256" y="78" fontSize="9.5" fontWeight="700" fill="#0284C7">B ⊙ (Out)</text>

        <line x1="40" y1="99" x2="310" y2="99" stroke="#CBD5E1" strokeWidth="1.5" strokeDasharray="4 3" />
        <circle cx="176" cy="99" r="7" fill="#0F172A" />
        <EmArrow x1={184} y1={99} x2={228} y2={99} color="#059669" strokeWidth={2.4} id="em-lor-v" />
        <EmArrow x1={176} y1={106} x2={176} y2={135} color="#DC2626" strokeWidth={2.2} id="em-lor-fe" />
        <EmArrow x1={176} y1={92} x2={176} y2={63} color="#0284C7" strokeWidth={2.2} id="em-lor-fb" />
        <text x="232" y="103" fontSize="9.5" fontWeight="700" fill="#059669">v = E/B</text>
        <text x="184" y="132" fontSize="9" fontWeight="700" fill="#DC2626">qE</text>
        <text x="184" y="70" fontSize="9" fontWeight="700" fill="#0284C7">qvB</text>
      </>
    );
  }

  if (kind === 'em-intro-quantities') {
    return (
      <>
        <text x="16" y="24" fontSize="11" fontWeight="700" fill="#0F172A">
          Taxonomy of Fundamental Electromagnetic Quantities
        </text>
        {[
          { x: 20, title: 'Sources', items: ['Charge q (C)', 'Current I (A)', 'Densities ρ, J'], bg: '#EFF6FF', br: '#3B82F6' },
          { x: 128, title: 'Fields & Flux', items: ['E (V/m), V (V)', 'B (T), Φ_B (Wb)', 'Energy U_e, U_B'], bg: '#ECFDF5', br: '#10B981' },
          { x: 236, title: 'Circuit Ratios', items: ['C = Q/V (F)', 'R = V/I (Ω)', 'L = Φ_B/I (H)'], bg: '#FFFBEB', br: '#F59E0B' },
        ].map((col) => (
          <g key={col.title}>
            <rect x={col.x} y="48" width="102" height="106" rx="7" fill={col.bg} stroke={col.br} strokeWidth="1.5" />
            <text x={col.x + 51} y="68" fontSize="10" fontWeight="700" fill="#0F172A" textAnchor="middle">
              {col.title}
            </text>
            <line x1={col.x + 12} y1="76" x2={col.x + 90} y2="76" stroke={col.br} strokeOpacity="0.4" />
            {col.items.map((item, idx) => (
              <text key={item} x={col.x + 51} y={96 + idx * 20} fontSize="9" fontWeight="600" fill="#334155" textAnchor="middle">
                {item}
              </text>
            ))}
          </g>
        ))}
      </>
    );
  }

  if (kind === 'em-intro-si-units') {
    return (
      <>
        <text x="16" y="24" fontSize="11" fontWeight="700" fill="#0F172A">
          SI Base Dimension Matrix: [kg, m, s, A]
        </text>
        <rect x="24" y="42" width="312" height="128" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
        {[
          { y: 64, q: 'q (C)', v: '[ 0,  0,  1,  1 ]', c: '#2563EB' },
          { y: 86, q: 'V (Volt)', v: '[ 1,  2, −3, −1 ]', c: '#0284C7' },
          { y: 108, q: 'E (V/m)', v: '[ 1,  1, −3, −1 ]', c: '#059669' },
          { y: 130, q: 'B (Tesla)', v: '[ 1,  0, −2, −1 ]', c: '#D97706' },
          { y: 152, q: 'Ω (Ohm)', v: '[ 1,  2, −3, −2 ]', c: '#DC2626' },
        ].map((row) => (
          <g key={row.q}>
            <text x="44" y={row.y} fontSize="10" fontWeight="700" fill={row.c}>{row.q}</text>
            <text x="220" y={row.y} fontSize="10" fontFamily="monospace" fontWeight="700" fill="#0F172A" textAnchor="middle">
              {row.v}
            </text>
          </g>
        ))}
      </>
    );
  }

  if (kind === 'em-intro-constants') {
    return (
      <>
        <text x="16" y="24" fontSize="11" fontWeight="700" fill="#0F172A">
          Vacuum Electromagnetic Constants Triangle
        </text>
        <polygon points="180,48 64,148 296,148" fill="#EFF6FF" stroke="#2563EB" strokeWidth="2" />
        <circle cx="180" cy="48" r="18" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.8" />
        <text x="180" y="52" fontSize="10.5" fontWeight="700" fill="#0F172A" textAnchor="middle">c</text>

        <circle cx="64" cy="148" r="18" fill="#FFFFFF" stroke="#2563EB" strokeWidth="1.8" />
        <text x="64" y="152" fontSize="10.5" fontWeight="700" fill="#2563EB" textAnchor="middle">ε₀</text>

        <circle cx="296" cy="148" r="18" fill="#FFFFFF" stroke="#059669" strokeWidth="1.8" />
        <text x="296" y="152" fontSize="10.5" fontWeight="700" fill="#059669" textAnchor="middle">μ₀</text>

        <text x="180" y="140" fontSize="9.5" fontWeight="700" fill="#1D4ED8" textAnchor="middle">
          Z₀ = √(μ₀/ε₀) ≈ 376.73 Ω
        </text>
        <text x="180" y="102" fontSize="9.5" fontWeight="700" fill="#DC2626" textAnchor="middle">
          ε₀ μ₀ = 1/c²
        </text>
        <text x="180" y="172" fontSize="9" fill="#475569" textAnchor="middle">
          k_e = 1/(4πε₀) ≈ 8.988 × 10⁹ N·m²/C²
        </text>
      </>
    );
  }

  if (kind === 'em-intro-micro-macro') {
    return (
      <>
        <text x="16" y="24" fontSize="11" fontWeight="700" fill="#0F172A">
          Microscopic Spikes → Macroscopic Volume Averaging
        </text>
        {/* Left: jagged microscopic */}
        <polyline
          points="24,132 42,60 56,132 72,56 88,132 104,64 120,132 136,58 152,132"
          fill="none"
          stroke="#DC2626"
          strokeWidth="1.9"
        />
        <text x="88" y="156" fontSize="9" fontWeight="700" fill="#DC2626" textAnchor="middle">
          Microscopic E_micro (0.1 nm)
        </text>

        <EmArrow x1={160} y1={96} x2={198} y2={96} color="#0F172A" id="em-mm-arr" />
        <text x="179" y="86" fontSize="8.5" fontWeight="700" fill="#0F172A" textAnchor="middle">⟨·⟩_V</text>

        {/* Right: smooth macroscopic + dipoles */}
        <path d="M 208 110 Q 272 78 334 94" fill="none" stroke="#2563EB" strokeWidth="2.8" />
        <circle cx="242" cy="128" r="14" fill="#EFF6FF" stroke="#3B82F6" strokeDasharray="3 2" />
        <text x="242" y="131" fontSize="8.5" fontWeight="700" fill="#1D4ED8" textAnchor="middle">+−</text>
        <circle cx="298" cy="128" r="14" fill="#EFF6FF" stroke="#3B82F6" strokeDasharray="3 2" />
        <text x="298" y="131" fontSize="8.5" fontWeight="700" fill="#1D4ED8" textAnchor="middle">+−</text>
        <text x="272" y="156" fontSize="9" fontWeight="700" fill="#2563EB" textAnchor="middle">
          Macroscopic D = ε₀E + P
        </text>
      </>
    );
  }

  if (kind === 'em-intro-relativistic') {
    return (
      <>
        <text x="16" y="24" fontSize="11" fontWeight="700" fill="#0F172A">
          Relativistic Field Boost: Rest E → Boosted E′ + B′
        </text>
        {/* Left: Rest charge isotropic */}
        <circle cx="80" cy="100" r="7" fill="#DC2626" />
        <EmArrow x1={80} y1={91} x2={80} y2={58} color="#DC2626" id="em-rel-1" />
        <EmArrow x1={80} y1={109} x2={80} y2={142} color="#DC2626" id="em-rel-2" />
        <EmArrow x1={71} y1={100} x2={38} y2={100} color="#DC2626" id="em-rel-3" />
        <EmArrow x1={89} y1={100} x2={122} y2={100} color="#DC2626" id="em-rel-4" />
        <text x="80" y="164" fontSize="9" fontWeight="700" fill="#334155" textAnchor="middle">Rest Frame (B = 0)</text>

        {/* Right: Boosted E' + B' */}
        <circle cx="256" cy="100" r="7" fill="#2563EB" />
        <EmArrow x1={256} y1={91} x2={256} y2={46} color="#DC2626" strokeWidth={2.5} id="em-rel-5" />
        <EmArrow x1={256} y1={109} x2={256} y2={154} color="#DC2626" strokeWidth={2.5} id="em-rel-6" />
        <EmArrow x1={247} y1={100} x2={230} y2={100} color="#DC2626" strokeWidth={1.6} id="em-rel-7" />
        <EmArrow x1={265} y1={100} x2={282} y2={100} color="#DC2626" strokeWidth={1.6} id="em-rel-8" />
        <ellipse cx="256" cy="100" rx="16" ry="38" fill="none" stroke="#0284C7" strokeWidth="1.8" strokeDasharray="4 2" />
        <text x="292" y="64" fontSize="9" fontWeight="700" fill="#0284C7">B′ ring</text>
        <text x="256" y="169" fontSize="9" fontWeight="700" fill="#1D4ED8" textAnchor="middle">Boosted v ≈ 0.8c</text>
      </>
    );
  }

  return null;
}

export function EmIntroPracticeSvgContent({
  diagram,
}: {
  diagram: Extract<PracticeQuestion['diagram'], { title: string }>;
}) {
  if (diagram.kind === 'em-intro-charge-transfer-q') {
    return (
      <>
        <text x="16" y="24" fontSize="10.5" fontWeight="700" fill="#0F172A">
          Sequential Contact of Three Identical Isolated Spheres
        </text>
        <circle cx="62" cy="84" r="22" fill="#FEE2E2" stroke="#DC2626" strokeWidth="1.8" />
        <text x="62" y="88" fontSize="10" fontWeight="700" fill="#DC2626" textAnchor="middle">A: +10 μC</text>

        <circle cx="160" cy="84" r="22" fill="#DBEAFE" stroke="#2563EB" strokeWidth="1.8" />
        <text x="160" y="88" fontSize="10" fontWeight="700" fill="#2563EB" textAnchor="middle">B: −4 μC</text>

        <circle cx="258" cy="84" r="22" fill="#F1F5F9" stroke="#64748B" strokeWidth="1.8" />
        <text x="258" y="88" fontSize="10" fontWeight="700" fill="#334155" textAnchor="middle">C: 0 μC</text>

        <EmArrow x1={86} y1={84} x2={136} y2={84} color="#059669" strokeWidth={2.2} id="pq-em-1" />
        <EmArrow x1={184} y1={108} x2={234} y2={108} color="#D97706" strokeWidth={2.2} id="pq-em-2" />
        <text x="111" y="74" fontSize="9" fontWeight="700" fill="#059669" textAnchor="middle">Step 1</text>
        <text x="209" y="124" fontSize="9" fontWeight="700" fill="#D97706" textAnchor="middle">Step 2</text>
        <text x="160" y="162" fontSize="10" fontWeight="700" fill="#0F172A" textAnchor="middle">
          Find final charge q_C after Step 2
        </text>
      </>
    );
  }

  if (diagram.kind === 'em-intro-coulomb-lorentz-q') {
    return (
      <>
        <text x="16" y="24" fontSize="10.5" fontWeight="700" fill="#0F172A">
          Crossed Uniform Fields: Undeflected Flight (F_y = 0)
        </text>
        <rect x="70" y="46" width="180" height="8" fill="#FEE2E2" stroke="#DC2626" />
        <rect x="70" y="136" width="180" height="8" fill="#DBEAFE" stroke="#2563EB" />
        <circle cx="160" cy="95" r="7" fill="#0F172A" />
        <EmArrow x1={168} y1={95} x2={232} y2={95} color="#059669" strokeWidth={2.4} id="pq-lor-v" />
        <EmArrow x1={160} y1={88} x2={160} y2={58} color="#DC2626" strokeWidth={2.2} id="pq-lor-fe" />
        <EmArrow x1={160} y1={102} x2={160} y2={132} color="#0284C7" strokeWidth={2.2} id="pq-lor-fb" />
        <text x="236" y="98" fontSize="9.5" fontWeight="700" fill="#059669">v_x = ?</text>
        <text x="170" y="72" fontSize="9" fontWeight="700" fill="#DC2626">E_y = 9.0 kV/m</text>
        <text x="170" y="126" fontSize="9" fontWeight="700" fill="#0284C7">B_z = 0.15 T</text>
      </>
    );
  }

  if (diagram.kind === 'em-intro-relativistic-boost-q') {
    return (
      <>
        <text x="16" y="24" fontSize="10.5" fontWeight="700" fill="#0F172A">
          Lorentz Boost Along +x (β = 0.60, γ = 1.25)
        </text>
        <rect x="24" y="46" width="124" height="92" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
        <text x="86" y="64" fontSize="9.5" fontWeight="700" fill="#0F172A" textAnchor="middle">Lab Frame S</text>
        <text x="86" y="88" fontSize="9.5" fill="#DC2626" textAnchor="middle">E_y = 10 V/m</text>
        <text x="86" y="108" fontSize="9.5" fill="#0284C7" textAnchor="middle">cB_z = 6.0 V/m</text>

        <EmArrow x1={152} y1={92} x2={182} y2={92} color="#059669" strokeWidth={2.4} id="pq-rel-b" />
        <text x="167" y="82" fontSize="8.5" fontWeight="700" fill="#059669" textAnchor="middle">v=0.6c</text>

        <rect x="188" y="46" width="114" height="92" rx="6" fill="#EFF6FF" stroke="#3B82F6" />
        <text x="245" y="64" fontSize="9.5" fontWeight="700" fill="#1D4ED8" textAnchor="middle">Boosted S′</text>
        <text x="245" y="90" fontSize="10" fontWeight="700" fill="#DC2626" textAnchor="middle">E′_y = ?</text>
        <text x="245" y="110" fontSize="9.5" fill="#0284C7" textAnchor="middle">cB′_z = 0</text>
        <text x="160" y="164" fontSize="9" fontWeight="600" fill="#475569" textAnchor="middle">
          Invariant: E² − c²B² = 100 − 36 = 64
        </text>
      </>
    );
  }

  return null;
}
