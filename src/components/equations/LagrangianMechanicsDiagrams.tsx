import type { PracticeQuestion, TopicDiagramSpec } from '../../types/physics';

function SvgArrow({
  x1,
  y1,
  x2,
  y2,
  color,
  strokeWidth = 2.2,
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

export const LAGRANGIAN_MECHANICS_DIAGRAM_KINDS = new Set<TopicDiagramSpec['kind']>([
  'lm-generalized-coordinates',
  'lm-degrees-of-freedom',
  'lm-configuration-space',
  'lm-generalized-velocities',
  'lm-generalized-momentum',
  'lm-generalized-forces',
  'lm-virtual-displacement',
  'lm-virtual-work',
  'lm-principle-virtual-work',
  'lm-dalemberts-principle',
  'lm-lagrangian-function',
  'lm-lagrange-equations',
  'lm-holonomic-constraints',
  'lm-nonholonomic-constraints',
  'lm-lagrange-multipliers',
  'lm-cyclic-coordinates',
  'lm-generalized-momentum-conservation',
  'lm-energy-function',
  'lm-velocity-potentials',
  'lm-electromagnetic-lagrangian',
  'lm-pendulum-coupled-apps',
  'lm-advantages',
]);

export function LagrangianMechanicsTopicSvgContent({
  kind,
}: {
  kind: TopicDiagramSpec['kind'];
  w: number;
  h: number;
}) {
  switch (kind) {
    case 'lm-generalized-coordinates':
      return (
        <>
          <line x1="78" y1="30" x2="78" y2="146" stroke="#CBD5E1" strokeWidth="1.5" strokeDasharray="4 3" />
          <line x1="78" y1="30" x2="150" y2="122" stroke="#0F172A" strokeWidth="2.8" />
          <circle cx="78" cy="30" r="4.5" fill="#0F172A" />
          <circle cx="150" cy="122" r="9" fill="#2563EB" />
          <path d="M 78 72 A 42 42 0 0 0 104 63" fill="none" stroke="#DC2626" strokeWidth="2.2" />
          <text x="98" y="84" fontSize="11" fontWeight="700" fill="#DC2626">q₁ = θ</text>
          <text x="156" y="138" fontSize="9.5" fontWeight="700" fill="#1D4ED8">(x, y) = (l sin θ, −l cos θ)</text>
          <rect x="196" y="42" width="138" height="58" rx="8" fill="#EFF6FF" stroke="#93C5FD" strokeWidth="1.4" />
          <text x="265" y="64" fontSize="10.5" fontWeight="700" fill="#1D4ED8" textAnchor="middle">1 angle θ replaces</text>
          <text x="265" y="82" fontSize="10.5" fontWeight="700" fill="#1D4ED8" textAnchor="middle">x, y + constraint x²+y²=l²</text>
          <text x="180" y="182" fontSize="10" fontWeight="600" fill="#475569" textAnchor="middle">
            Generalized coordinates qⱼ automatically absorb geometric constraints
          </text>
        </>
      );

    case 'lm-degrees-of-freedom':
      return (
        <>
          <rect x="28" y="28" width="142" height="126" rx="8" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.4" />
          <text x="99" y="48" fontSize="10.5" fontWeight="700" fill="#0F172A" textAnchor="middle">3N − k Counting</text>
          <text x="99" y="72" fontSize="10" fontWeight="600" fill="#2563EB" textAnchor="middle">Free particle: 3 − 0 = 3</text>
          <text x="99" y="96" fontSize="10" fontWeight="600" fill="#059669" textAnchor="middle">2D Pendulum: 3 − 2 = 1</text>
          <text x="99" y="120" fontSize="10" fontWeight="600" fill="#7C3AED" textAnchor="middle">Double pend.: 6 − 4 = 2</text>
          <text x="99" y="142" fontSize="10" fontWeight="600" fill="#D97706" textAnchor="middle">Rigid body: 6 DOF</text>

          <line x1="258" y1="34" x2="294" y2="82" stroke="#0F172A" strokeWidth="2.4" />
          <line x1="294" y1="82" x2="250" y2="132" stroke="#2563EB" strokeWidth="2.4" />
          <circle cx="258" cy="34" r="4" fill="#0F172A" />
          <circle cx="294" cy="82" r="7" fill="#059669" />
          <circle cx="250" cy="132" r="7" fill="#2563EB" />
          <text x="304" y="80" fontSize="10" fontWeight="700" fill="#059669">θ₁</text>
          <text x="262" y="138" fontSize="10" fontWeight="700" fill="#2563EB">θ₂</text>
          <text x="180" y="182" fontSize="10" fontWeight="600" fill="#475569" textAnchor="middle">
            Minimum independent coordinates f = 3N − k span physical states
          </text>
        </>
      );

    case 'lm-configuration-space':
      return (
        <>
          <line x1="48" y1="152" x2="188" y2="152" stroke="#64748B" strokeWidth="1.6" />
          <line x1="48" y1="36" x2="48" y2="152" stroke="#64748B" strokeWidth="1.6" />
          <text x="192" y="156" fontSize="10.5" fontWeight="700" fill="#334155">q₁</text>
          <text x="36" y="42" fontSize="10.5" fontWeight="700" fill="#334155">q₂</text>
          <path d="M 66 132 Q 112 48 168 68" fill="none" stroke="#2563EB" strokeWidth="2.6" />
          <circle cx="66" cy="132" r="4.5" fill="#059669" />
          <circle cx="116" cy="82" r="5" fill="#DC2626" />
          <circle cx="168" cy="68" r="4.5" fill="#0F172A" />
          <text x="128" y="88" fontSize="10" fontWeight="700" fill="#DC2626">q(t)</text>

          <ellipse cx="272" cy="96" rx="54" ry="42" fill="#EFF6FF" stroke="#60A5FA" strokeWidth="1.6" />
          <ellipse cx="272" cy="96" rx="22" ry="14" fill="#FFFFFF" stroke="#60A5FA" strokeWidth="1.4" />
          <path d="M 230 96 A 42 28 0 0 1 314 96" fill="none" stroke="#DC2626" strokeWidth="2" strokeDasharray="4 3" />
          <text x="272" y="46" fontSize="10" fontWeight="700" fill="#1D4ED8" textAnchor="middle">Torus T² (θ₁, θ₂)</text>
          <text x="180" y="182" fontSize="10" fontWeight="600" fill="#475569" textAnchor="middle">
            N-body system collapses into a single moving point q(t) on manifold Q
          </text>
        </>
      );

    case 'lm-generalized-velocities':
      return (
        <>
          <line x1="40" y1="146" x2="184" y2="146" stroke="#64748B" strokeWidth="1.5" />
          <line x1="40" y1="32" x2="40" y2="146" stroke="#64748B" strokeWidth="1.5" />
          <path d="M 60 124 Q 116 112 162 56" fill="none" stroke="#2563EB" strokeWidth="2.4" />
          <circle cx="116" cy="100" r="5" fill="#0F172A" />
          <SvgArrow x1={116} y1={100} x2={162} y2={68} color="#DC2626" strokeWidth={2.5} id="lm-gv-v" />
          <SvgArrow x1={116} y1={100} x2={156} y2={100} color="#059669" strokeWidth={2.2} id="lm-gv-1" />
          <text x="166" y="66" fontSize="10" fontWeight="700" fill="#DC2626">ṙ = Σ (∂r/∂qⱼ) q̇ⱼ</text>
          <text x="160" y="114" fontSize="9.5" fontWeight="700" fill="#059669">∂r/∂q₁</text>
          <rect x="208" y="42" width="128" height="84" rx="8" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.4" />
          <text x="272" y="66" fontSize="10" fontWeight="700" fill="#0F172A" textAnchor="middle">Chain Rule Identity</text>
          <text x="272" y="88" fontSize="10.5" fontWeight="700" fill="#2563EB" textAnchor="middle">∂ṙ / ∂q̇ⱼ = ∂r / ∂qⱼ</text>
          <text x="272" y="110" fontSize="9.5" fontWeight="600" fill="#64748B" textAnchor="middle">(Dot cancellation)</text>
          <text x="180" y="182" fontSize="10" fontWeight="600" fill="#475569" textAnchor="middle">
            Tangent vectors ∂r/∂qⱼ span admissible velocity directions in space
          </text>
        </>
      );

    case 'lm-generalized-momentum':
      return (
        <>
          <circle cx="116" cy="96" r="54" fill="none" stroke="#94A3B8" strokeWidth="1.8" strokeDasharray="5 3" />
          <line x1="116" y1="96" x2="156" y2="60" stroke="#0F172A" strokeWidth="2.2" />
          <circle cx="156" cy="60" r="6" fill="#2563EB" />
          <SvgArrow x1={156} y1={60} x2={122} y2={28} color="#DC2626" strokeWidth={2.5} id="lm-gm-v" />
          <text x="108" y="34" fontSize="10" fontWeight="700" fill="#DC2626">v</text>
          <text x="136" y="88" fontSize="10" fontWeight="700" fill="#0F172A">r</text>
          <rect x="200" y="38" width="136" height="102" rx="8" fill="#EFF6FF" stroke="#93C5FD" strokeWidth="1.4" />
          <text x="268" y="60" fontSize="10.5" fontWeight="700" fill="#1D4ED8" textAnchor="middle">pⱼ = ∂L / ∂q̇ⱼ</text>
          <text x="268" y="84" fontSize="10" fontWeight="600" fill="#334155" textAnchor="middle">pₓ = m ẋ (linear)</text>
          <text x="268" y="106" fontSize="10" fontWeight="600" fill="#059669" textAnchor="middle">p_θ = m r² θ̇ (angular)</text>
          <text x="268" y="128" fontSize="10" fontWeight="600" fill="#7C3AED" textAnchor="middle">p_EM = m v + q A</text>
          <text x="180" y="182" fontSize="10" fontWeight="600" fill="#475569" textAnchor="middle">
            Canonical conjugate momentum generalizes linear, angular, and field momenta
          </text>
        </>
      );

    case 'lm-generalized-forces':
      return (
        <>
          <line x1="36" y1="138" x2="178" y2="138" stroke="#64748B" strokeWidth="1.6" />
          <rect x="122" y="114" width="38" height="24" rx="4" fill="#DBEAFE" stroke="#2563EB" strokeWidth="1.8" />
          <line x1="68" y1="76" x2="141" y2="126" stroke="#0F172A" strokeWidth="2.4" />
          <circle cx="68" cy="76" r="4.5" fill="#0F172A" />
          <SvgArrow x1={160} y1={126} x2={208} y2={126} color="#DC2626" strokeWidth={2.6} id="lm-gf-f" />
          <text x="190" y="114" fontSize="10.5" fontWeight="700" fill="#DC2626">F_slider</text>
          <rect x="220" y="42" width="118" height="84" rx="8" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.4" />
          <text x="279" y="66" fontSize="10.5" fontWeight="700" fill="#0F172A" textAnchor="middle">Virtual Projection</text>
          <text x="279" y="88" fontSize="10.5" fontWeight="700" fill="#2563EB" textAnchor="middle">Qⱼ = Σ Fᵢ · ∂rᵢ/∂qⱼ</text>
          <text x="279" y="112" fontSize="9.5" fontWeight="600" fill="#059669" textAnchor="middle">Q_θ has units N·m</text>
          <text x="180" y="182" fontSize="10" fontWeight="600" fill="#475569" textAnchor="middle">
            Qⱼ matches physical units so Qⱼ δqⱼ always represents work in Joules
          </text>
        </>
      );

    case 'lm-virtual-displacement':
      return (
        <>
          <path d="M 48 136 Q 150 56 266 100" fill="none" stroke="#64748B" strokeWidth="2" strokeDasharray="5 3" />
          <circle cx="142" cy="88" r="6" fill="#0F172A" />
          <SvgArrow x1={142} y1={88} x2={204} y2={86} color="#059669" strokeWidth={2.5} id="lm-vd-dr" />
          <SvgArrow x1={142} y1={88} x2={142} y2={34} color="#DC2626" strokeWidth={2.5} id="lm-vd-n" />
          <text x="210" y="90" fontSize="11" fontWeight="700" fill="#059669">δr (tangent, δt = 0)</text>
          <text x="152" y="44" fontSize="11" fontWeight="700" fill="#DC2626">N (constraint force)</text>
          <path d="M 142 74 L 156 74 L 156 88" fill="none" stroke="#334155" strokeWidth="1.4" />
          <text x="180" y="182" fontSize="10" fontWeight="600" fill="#475569" textAnchor="middle">
            Instantaneous (δt = 0) admissible variation δr stays orthogonal to smooth N
          </text>
        </>
      );

    case 'lm-virtual-work':
      return (
        <>
          <line x1="60" y1="138" x2="296" y2="138" stroke="#94A3B8" strokeWidth="2" />
          <circle cx="110" cy="138" r="4" fill="#475569" />
          <circle cx="246" cy="112" r="7" fill="#2563EB" />
          <SvgArrow x1={246} y1={112} x2={288} y2={104} color="#059669" strokeWidth={2.4} id="lm-vw-dr" />
          <SvgArrow x1={246} y1={112} x2={246} y2={58} color="#2563EB" strokeWidth={2.4} id="lm-vw-f" />
          <SvgArrow x1={246} y1={112} x2={236} y2={156} color="#94A3B8" strokeWidth={2.2} id="lm-vw-n" />
          <text x="254" y="64" fontSize="10" fontWeight="700" fill="#2563EB">F_applied</text>
          <text x="292" y="108" fontSize="10" fontWeight="700" fill="#059669">δr</text>
          <text x="206" y="158" fontSize="10" fontWeight="700" fill="#64748B">N · δr = 0</text>
          <text x="180" y="182" fontSize="10" fontWeight="600" fill="#475569" textAnchor="middle">
            δW = Σ Fᵢ · δrᵢ decomposes into applied work + zero constraint work
          </text>
        </>
      );

    case 'lm-principle-virtual-work':
      return (
        <>
          <line x1="48" y1="112" x2="292" y2="96" stroke="#0F172A" strokeWidth="3.2" />
          <line x1="48" y1="100" x2="292" y2="108" stroke="#94A3B8" strokeWidth="1.6" strokeDasharray="5 3" />
          <polygon points="150,105 138,136 162,136" fill="#CBD5E1" stroke="#475569" strokeWidth="1.6" />
          <SvgArrow x1={62} y1={112} x2={62} y2={156} color="#DC2626" strokeWidth={2.6} id="lm-pvw-1" />
          <SvgArrow x1={276} y1={97} x2={276} y2={132} color="#2563EB" strokeWidth={2.6} id="lm-pvw-2" />
          <text x="72" y="150" fontSize="10" fontWeight="700" fill="#DC2626">F₁ (L₁)</text>
          <text x="284" y="130" fontSize="10" fontWeight="700" fill="#2563EB">F₂ (L₂)</text>
          <text x="180" y="54" fontSize="11" fontWeight="700" fill="#0F172A" textAnchor="middle">
            Static Equilibrium ⇔ δW⁽ᵃ⁾ = (F₁L₁ − F₂L₂) δθ = 0
          </text>
          <text x="180" y="182" fontSize="10" fontWeight="600" fill="#475569" textAnchor="middle">
            Pivot force R cancels automatically without solving joint reactions
          </text>
        </>
      );

    case 'lm-dalemberts-principle':
      return (
        <>
          <rect x="44" y="42" width="272" height="92" rx="10" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.5" />
          <text x="180" y="72" fontSize="12" fontWeight="700" fill="#0F172A" textAnchor="middle">
            Σ ( Fᵢ⁽ᵃ⁾ − ṗᵢ ) · δrᵢ = 0
          </text>
          <text x="116" y="108" fontSize="10.5" fontWeight="700" fill="#2563EB" textAnchor="middle">Applied Force Fᵢ⁽ᵃ⁾</text>
          <text x="246" y="108" fontSize="10.5" fontWeight="700" fill="#DC2626" textAnchor="middle">Reversed Inertia −ṗᵢ</text>
          <SvgArrow x1={96} y1={116} x2={156} y2={116} color="#2563EB" strokeWidth={2.4} id="lm-da-1" />
          <SvgArrow x1={264} y1={116} x2={204} y2={116} color="#DC2626" strokeWidth={2.4} id="lm-da-2" />
          <text x="180" y="182" fontSize="10" fontWeight="600" fill="#475569" textAnchor="middle">
            Dynamics turned into instantaneous equilibrium of active + inertial forces
          </text>
        </>
      );

    case 'lm-lagrangian-function':
      return (
        <>
          <rect x="34" y="46" width="122" height="72" rx="8" fill="#EFF6FF" stroke="#93C5FD" strokeWidth="1.5" />
          <text x="95" y="74" fontSize="11.5" fontWeight="700" fill="#1D4ED8" textAnchor="middle">Kinetic T(q, q̇, t)</text>
          <text x="95" y="96" fontSize="10" fontWeight="600" fill="#334155" textAnchor="middle">½ Σ mᵢ |vᵢ|²</text>

          <text x="180" y="90" fontSize="18" fontWeight="700" fill="#0F172A" textAnchor="middle">−</text>

          <rect x="204" y="46" width="122" height="72" rx="8" fill="#FEF3C7" stroke="#FCD34D" strokeWidth="1.5" />
          <text x="265" y="74" fontSize="11.5" fontWeight="700" fill="#B45309" textAnchor="middle">Potential U(q, q̇, t)</text>
          <text x="265" y="96" fontSize="10" fontWeight="600" fill="#334155" textAnchor="middle">Configuration scalar</text>

          <text x="180" y="148" fontSize="12" fontWeight="700" fill="#059669" textAnchor="middle">
            L = T − U   (Single Scalar Generator)
          </text>
          <text x="180" y="182" fontSize="10" fontWeight="600" fill="#475569" textAnchor="middle">
            Difference T − U (not sum T + U) generates Newton’s laws upon δS = 0
          </text>
        </>
      );

    case 'lm-lagrange-equations':
      return (
        <>
          <rect x="38" y="38" width="284" height="70" rx="10" fill="#EFF6FF" stroke="#2563EB" strokeWidth="1.8" />
          <text x="180" y="68" fontSize="13" fontWeight="700" fill="#1E3A8A" textAnchor="middle">
            d/dt (∂L / ∂q̇ⱼ) − ∂L / ∂qⱼ = Qⱼⁿᶜ
          </text>
          <text x="180" y="94" fontSize="10" fontWeight="600" fill="#334155" textAnchor="middle">
            Covariant form identical in Cartesian, Polar, Spherical, or Curved coords
          </text>
          <text x="98" y="138" fontSize="10.5" fontWeight="700" fill="#059669" textAnchor="middle">Rate of pⱼ = dpⱼ/dt</text>
          <text x="262" y="138" fontSize="10.5" fontWeight="700" fill="#DC2626" textAnchor="middle">Generalized Force ∂L/∂qⱼ</text>
          <text x="180" y="182" fontSize="10" fontWeight="600" fill="#475569" textAnchor="middle">
            One scalar equation per independent coordinate q₁, …, q_f
          </text>
        </>
      );

    case 'lm-holonomic-constraints':
      return (
        <>
          <circle cx="144" cy="108" r="56" fill="#F1F5F9" stroke="#64748B" strokeWidth="2" />
          <circle cx="176" cy="61" r="6" fill="#DC2626" />
          <SvgArrow x1={176} y1={61} x2={198} y2={28} color="#059669" strokeWidth={2.4} id="lm-hc-n" />
          <text x="208" y="34" fontSize="10" fontWeight="700" fill="#059669">f(r, t) = x² + y² − R² = 0</text>
          <text x="258" y="88" fontSize="10" fontWeight="600" fill="#1D4ED8" textAnchor="middle">Restricts position</text>
          <text x="258" y="106" fontSize="10" fontWeight="600" fill="#1D4ED8" textAnchor="middle">manifold directly</text>
          <text x="258" y="124" fontSize="10" fontWeight="600" fill="#059669" textAnchor="middle">(Reduces DOF by 1)</text>
          <text x="180" y="182" fontSize="10" fontWeight="600" fill="#475569" textAnchor="middle">
            Integrable constraint f(q₁,…,q_n, t) = 0 slices out lower-dimensional surface
          </text>
        </>
      );

    case 'lm-nonholonomic-constraints':
      return (
        <>
          <ellipse cx="110" cy="100" rx="22" ry="36" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2" transform="rotate(-24 110 100)" />
          <SvgArrow x1={110} y1={100} x2={156} y2={80} color="#059669" strokeWidth={2.5} id="lm-nh-v" />
          <text x="160" y="76" fontSize="10" fontWeight="700" fill="#059669">v ∥ skate blade</text>
          <rect x="204" y="40" width="132" height="96" rx="8" fill="#FFF7ED" stroke="#FDBA74" strokeWidth="1.5" />
          <text x="270" y="64" fontSize="10" fontWeight="700" fill="#C2410C" textAnchor="middle">Velocity Constraint</text>
          <text x="270" y="88" fontSize="10" fontWeight="700" fill="#0F172A" textAnchor="middle">ẏ cos φ − ẋ sin φ = 0</text>
          <text x="270" y="110" fontSize="9.5" fontWeight="600" fill="#475569" textAnchor="middle">Non-integrable:</text>
          <text x="270" y="124" fontSize="9.5" fontWeight="600" fill="#475569" textAnchor="middle">cannot drop (x, y)</text>
          <text x="180" y="182" fontSize="10" fontWeight="600" fill="#475569" textAnchor="middle">
            Inequalities (sphere lift-off r ≥ R) and rolling planes stay velocity-level
          </text>
        </>
      );

    case 'lm-lagrange-multipliers':
      return (
        <>
          <polygon points="62,150 226,150 90,72" fill="#E2E8F0" stroke="#475569" strokeWidth="2" />
          <rect x="130" y="80" width="32" height="22" rx="3" fill="#DBEAFE" stroke="#2563EB" strokeWidth="1.8" transform="rotate(29.7 146 91)" />
          <SvgArrow x1={148} y1={88} x2={174} y2={44} color="#059669" strokeWidth={2.5} id="lm-lm-n" />
          <SvgArrow x1={116} y1={134} x2={68} y2={134} color="#DC2626" strokeWidth={2.4} id="lm-lm-rec" />
          <text x="184" y="50" fontSize="10.5" fontWeight="700" fill="#059669">λ ∂f/∂q = N</text>
          <text x="60" y="122" fontSize="10" fontWeight="700" fill="#DC2626">M recoil Ẍ</text>
          <text x="268" y="88" fontSize="10.5" fontWeight="700" fill="#1D4ED8" textAnchor="middle">d/dt(∂L/∂q̇ⱼ) − ∂L/∂qⱼ</text>
          <text x="268" y="108" fontSize="10.5" fontWeight="700" fill="#059669" textAnchor="middle">= Σ λₖ aₖⱼ</text>
          <text x="180" y="182" fontSize="10" fontWeight="600" fill="#475569" textAnchor="middle">
            Undetermined multipliers λ_k recover exact unknown normal and tension forces
          </text>
        </>
      );

    case 'lm-cyclic-coordinates':
      return (
        <>
          <line x1="36" y1="68" x2="212" y2="68" stroke="#64748B" strokeWidth="2" />
          <circle cx="144" cy="68" r="5" fill="#0F172A" />
          <ellipse cx="110" cy="68" rx="48" ry="18" fill="none" stroke="#2563EB" strokeWidth="2" strokeDasharray="4 3" />
          <circle cx="158" cy="68" r="6" fill="#2563EB" />
          <line x1="144" y1="68" x2="144" y2="136" stroke="#334155" strokeWidth="2" />
          <rect x="130" y="136" width="28" height="22" rx="4" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.8" />
          <text x="144" y="151" fontSize="10" fontWeight="700" fill="#92400E" textAnchor="middle">M</text>
          <rect x="220" y="42" width="120" height="86" rx="8" fill="#EFF6FF" stroke="#93C5FD" strokeWidth="1.4" />
          <text x="280" y="66" fontSize="10.5" fontWeight="700" fill="#1D4ED8" textAnchor="middle">∂L / ∂θ = 0</text>
          <text x="280" y="90" fontSize="10" fontWeight="700" fill="#059669" textAnchor="middle">⇒ p_θ = ∂L / ∂θ̇</text>
          <text x="280" y="112" fontSize="10" fontWeight="700" fill="#059669" textAnchor="middle">= m r² θ̇ = const</text>
          <text x="180" y="182" fontSize="10" fontWeight="600" fill="#475569" textAnchor="middle">
            Missing (ignorable) coordinate q_k immediately creates a conserved momentum
          </text>
        </>
      );

    case 'lm-generalized-momentum-conservation':
      return (
        <>
          <rect x="34" y="34" width="132" height="114" rx="8" fill="#EFF6FF" stroke="#93C5FD" strokeWidth="1.4" />
          <text x="100" y="56" fontSize="10.5" fontWeight="700" fill="#1D4ED8" textAnchor="middle">Continuous Symmetry</text>
          <text x="100" y="84" fontSize="10" fontWeight="600" fill="#334155" textAnchor="middle">Space Shift δx</text>
          <text x="100" y="108" fontSize="10" fontWeight="600" fill="#334155" textAnchor="middle">Rotation δφ</text>
          <text x="100" y="132" fontSize="10" fontWeight="600" fill="#334155" textAnchor="middle">Time Shift δt</text>

          <SvgArrow x1={170} y1={84} x2={198} y2={84} color="#059669" strokeWidth={2.2} id="lm-noe-1" />
          <SvgArrow x1={170} y1={108} x2={198} y2={108} color="#059669" strokeWidth={2.2} id="lm-noe-2" />
          <SvgArrow x1={170} y1={132} x2={198} y2={132} color="#059669" strokeWidth={2.2} id="lm-noe-3" />

          <rect x="202" y="34" width="132" height="114" rx="8" fill="#ECFDF5" stroke="#6EE7B7" strokeWidth="1.4" />
          <text x="268" y="56" fontSize="10.5" fontWeight="700" fill="#047857" textAnchor="middle">Noether Invariant</text>
          <text x="268" y="84" fontSize="10" fontWeight="700" fill="#065F46" textAnchor="middle">Linear P = const</text>
          <text x="268" y="108" fontSize="10" fontWeight="700" fill="#065F46" textAnchor="middle">Angular L = const</text>
          <text x="268" y="132" fontSize="10" fontWeight="700" fill="#065F46" textAnchor="middle">Energy h = const</text>
          <text x="180" y="182" fontSize="10" fontWeight="600" fill="#475569" textAnchor="middle">
            Every differentiable invariance of L yields an exact first integral of motion
          </text>
        </>
      );

    case 'lm-energy-function':
      return (
        <>
          <rect x="34" y="38" width="292" height="96" rx="10" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.5" />
          <text x="180" y="64" fontSize="12" fontWeight="700" fill="#0F172A" textAnchor="middle">
            h(q, q̇, t) = Σ q̇ⱼ (∂L/∂q̇ⱼ) − L
          </text>
          <text x="180" y="90" fontSize="10.5" fontWeight="700" fill="#059669" textAnchor="middle">
            dh / dt = − ∂L / ∂t   (conserved if ∂L/∂t = 0)
          </text>
          <text x="180" y="114" fontSize="10" fontWeight="600" fill="#DC2626" textAnchor="middle">
            h = T + U only when T = T₂ (time-independent constraints)
          </text>
          <text x="180" y="182" fontSize="10" fontWeight="600" fill="#475569" textAnchor="middle">
            Rotating hoops conserve h = T − U_eff − … even when T + U varies!
          </text>
        </>
      );

    case 'lm-velocity-potentials':
      return (
        <>
          <rect x="34" y="42" width="292" height="92" rx="10" fill="#EFF6FF" stroke="#93C5FD" strokeWidth="1.5" />
          <text x="180" y="70" fontSize="11.5" fontWeight="700" fill="#1E3A8A" textAnchor="middle">
            Qⱼ = − ∂U/∂qⱼ + d/dt (∂U / ∂q̇ⱼ)
          </text>
          <text x="180" y="96" fontSize="10.5" fontWeight="600" fill="#334155" textAnchor="middle">
            Linear velocity form U(q, q̇) = U₀(q) − Σ Aⱼ(q) q̇ⱼ
          </text>
          <text x="180" y="118" fontSize="10" fontWeight="600" fill="#059669" textAnchor="middle">
            Preserves L = T − U structure for non-dissipative magnetic forces
          </text>
          <text x="180" y="182" fontSize="10" fontWeight="600" fill="#475569" textAnchor="middle">
            Velocity-dependent generalized potentials handle forces perpendicular to v
          </text>
        </>
      );

    case 'lm-electromagnetic-lagrangian':
      return (
        <>
          <line x1="36" y1="138" x2="210" y2="138" stroke="#64748B" strokeWidth="1.6" />
          <line x1="56" y1="32" x2="56" y2="148" stroke="#64748B" strokeWidth="1.6" />
          <path
            d="M 56 138 Q 76 62 96 138 Q 116 62 136 138 Q 156 62 176 138 Q 196 62 210 130"
            fill="none"
            stroke="#2563EB"
            strokeWidth="2.5"
          />
          <SvgArrow x1={42} y1={104} x2={42} y2={62} color="#DC2626" strokeWidth={2.2} id="lm-em-e" />
          <text x="30" y="54" fontSize="10" fontWeight="700" fill="#DC2626">E</text>
          <circle cx="196" cy="48" r="10" fill="none" stroke="#059669" strokeWidth="1.8" />
          <circle cx="196" cy="48" r="3" fill="#059669" />
          <text x="210" y="52" fontSize="10" fontWeight="700" fill="#059669">B (out)</text>
          <rect x="220" y="66" width="122" height="72" rx="8" fill="#EFF6FF" stroke="#93C5FD" strokeWidth="1.4" />
          <text x="281" y="88" fontSize="9.5" fontWeight="700" fill="#1D4ED8" textAnchor="middle">L = ½mv² + qv·A − qφ</text>
          <text x="281" y="110" fontSize="9.5" fontWeight="700" fill="#059669" textAnchor="middle">p = mv + qA</text>
          <text x="281" y="128" fontSize="9.5" fontWeight="600" fill="#475569" textAnchor="middle">E×B Drift = E/B</text>
          <text x="180" y="182" fontSize="10" fontWeight="600" fill="#475569" textAnchor="middle">
            Landau gauge A = (−By, 0, 0) makes x cyclic ⇒ canonical pₓ = mvₓ − qBy = const
          </text>
        </>
      );

    case 'lm-pendulum-coupled-apps':
      return (
        <>
          <line x1="76" y1="34" x2="108" y2="86" stroke="#0F172A" strokeWidth="2.6" />
          <line x1="108" y1="86" x2="148" y2="132" stroke="#2563EB" strokeWidth="2.6" />
          <circle cx="76" cy="34" r="4" fill="#0F172A" />
          <circle cx="108" cy="86" r="7" fill="#DC2626" />
          <circle cx="148" cy="132" r="7" fill="#2563EB" />
          <path d="M 108 120 Q 154 152 178 108" fill="none" stroke="#93C5FD" strokeWidth="1.8" strokeDasharray="4 3" />
          <text x="108" y="24" fontSize="10" fontWeight="700" fill="#0F172A" textAnchor="middle">Double Pendulum (θ₁, θ₂)</text>

          <line x1="258" y1="34" x2="258" y2="48" stroke="#475569" strokeWidth="2" />
          <path
            d="M 258 48 L 250 56 L 266 64 L 250 72 L 266 80 L 250 88 L 258 96 L 258 118"
            fill="none"
            stroke="#059669"
            strokeWidth="2.2"
          />
          <circle cx="258" cy="34" r="4" fill="#0F172A" />
          <circle cx="258" cy="126" r="8" fill="#059669" />
          <text x="258" y="24" fontSize="10" fontWeight="700" fill="#059669" textAnchor="middle">Spring Pendulum (r, θ)</text>
          <text x="180" y="182" fontSize="10" fontWeight="600" fill="#475569" textAnchor="middle">
            Coupled kinetic terms and parametric bounce-swing modes emerge cleanly from L
          </text>
        </>
      );

    case 'lm-advantages':
    default:
      return (
        <>
          <rect x="28" y="34" width="142" height="114" rx="8" fill="#FEF2F2" stroke="#FCA5A5" strokeWidth="1.4" />
          <text x="99" y="56" fontSize="10.5" fontWeight="700" fill="#B91C1C" textAnchor="middle">Newtonian Vectors</text>
          <text x="99" y="80" fontSize="9.5" fontWeight="600" fill="#7F1D1D" textAnchor="middle">3D vector forces + joints</text>
          <text x="99" y="102" fontSize="9.5" fontWeight="600" fill="#7F1D1D" textAnchor="middle">Unknown N, T reactions</text>
          <text x="99" y="124" fontSize="9.5" fontWeight="600" fill="#7F1D1D" textAnchor="middle">Coordinate-specific axes</text>

          <SvgArrow x1={174} y1={90} x2={188} y2={90} color="#059669" strokeWidth={2.5} id="lm-adv" />

          <rect x="192" y="34" width="142" height="114" rx="8" fill="#ECFDF5" stroke="#6EE7B7" strokeWidth="1.4" />
          <text x="263" y="56" fontSize="10.5" fontWeight="700" fill="#047857" textAnchor="middle">Lagrangian Scalars</text>
          <text x="263" y="80" fontSize="9.5" fontWeight="600" fill="#065F46" textAnchor="middle">Scalar energy L = T − U</text>
          <text x="263" y="102" fontSize="9.5" fontWeight="600" fill="#065F46" textAnchor="middle">Workless N eliminated</text>
          <text x="263" y="124" fontSize="9.5" fontWeight="600" fill="#065F46" textAnchor="middle">Symmetry ⇒ Conservation</text>
          <text x="180" y="182" fontSize="10" fontWeight="600" fill="#475569" textAnchor="middle">
            Scalar invariance bridges Classical, Continuum, EM, and Quantum Field Theory
          </text>
        </>
      );
  }
}

export const LAGRANGIAN_MECHANICS_PRACTICE_DIAGRAM_KINDS = new Set<
  NonNullable<PracticeQuestion['diagram']>['kind']
>(['lm-wedge-block', 'lm-sphere-detach', 'lm-em-potential-diagram']);

export function LagrangianMechanicsPracticeSvgContent({
  diagram,
}: {
  diagram: NonNullable<PracticeQuestion['diagram']>;
}) {
  if (diagram.kind === 'lm-wedge-block') {
    return (
      <>
        <line x1="28" y1="150" x2="292" y2="150" stroke="#475569" strokeWidth="2.4" />
        <polygon points="74,150 250,150 106,58" fill="#E2E8F0" stroke="#334155" strokeWidth="2" />
        <rect
          x="148"
          y="78"
          width="36"
          height="24"
          rx="3"
          fill="#DBEAFE"
          stroke="#2563EB"
          strokeWidth="2"
          transform="rotate(32.5 166 90)"
        />
        <SvgArrow x1={168} y1={88} x2={196} y2={44} color="#059669" strokeWidth={2.4} id="lmp-wb-n" />
        <SvgArrow x1={74} y1={134} x2={34} y2={134} color="#DC2626" strokeWidth={2.4} id="lmp-wb-x" />
        <text x="204" y="46" fontSize="10.5" fontWeight="700" fill="#059669">N</text>
        <text x="34" y="124" fontSize="10" fontWeight="700" fill="#DC2626">M recoil Ẍ</text>
        <text x="148" y="138" fontSize="10.5" fontWeight="700" fill="#0F172A" textAnchor="middle">
          Wedge M = 6 kg, Block m = 2 kg
        </text>
        <text x="220" y="142" fontSize="10" fontWeight="700" fill="#334155">α = 30°</text>
        <text x="160" y="174" fontSize="9.5" fontWeight="600" fill="#475569" textAnchor="middle">
          Frictionless horizontal floor · Find wedge normal N
        </text>
      </>
    );
  }

  if (diagram.kind === 'lm-sphere-detach') {
    const cx = 148;
    const cy = 148;
    const R = 82;
    const th = (48.19 * Math.PI) / 180;
    const bx = cx + R * Math.sin(th);
    const by = cy - R * Math.cos(th);
    return (
      <>
        <line x1="34" y1={cy} x2="286" y2={cy} stroke="#64748B" strokeWidth="1.8" />
        <path d={`M ${cx - R} ${cy} A ${R} ${R} 0 0 1 ${cx + R} ${cy}`} fill="#F1F5F9" stroke="#334155" strokeWidth="2.2" />
        <line x1={cx} y1={cy} x2={cx} y2={cy - R - 10} stroke="#94A3B8" strokeWidth="1.3" strokeDasharray="4 3" />
        <line x1={cx} y1={cy} x2={bx} y2={by} stroke="#2563EB" strokeWidth="1.8" />
        <circle cx={bx} cy={by} r="6.5" fill="#DC2626" />
        <SvgArrow x1={bx} y1={by} x2={bx + 28} y2={by - 25} color="#059669" strokeWidth={2.2} id="lmp-sd-n" />
        <SvgArrow x1={bx} y1={by} x2={bx} y2={by + 36} color="#0F172A" strokeWidth={2.2} id="lmp-sd-mg" />
        <text x={bx + 32} y={by - 24} fontSize="10" fontWeight="700" fill="#059669">N = λ = 0</text>
        <text x={bx + 8} y={by + 36} fontSize="10" fontWeight="700" fill="#0F172A">mg</text>
        <text x={cx + 16} y={cy - 38} fontSize="10" fontWeight="700" fill="#2563EB">θ_c</text>
        <text x="160" y="174" fontSize="9.5" fontWeight="600" fill="#475569" textAnchor="middle">
          Smooth dome (θ₀ = 0°): Find detachment angle θ_c
        </text>
      </>
    );
  }

  // lm-em-potential-diagram
  return (
    <>
      <line x1="36" y1="126" x2="286" y2="126" stroke="#64748B" strokeWidth="1.5" />
      <line x1="56" y1="28" x2="56" y2="142" stroke="#64748B" strokeWidth="1.5" />
      <path
        d="M 56 126 Q 82 54 108 126 Q 134 54 160 126 Q 186 54 212 126 Q 238 54 264 126"
        fill="none"
        stroke="#2563EB"
        strokeWidth="2.4"
      />
      <SvgArrow x1={38} y1={98} x2={38} y2={52} color="#DC2626" strokeWidth={2.2} id="lmp-em-e" />
      <text x="26" y="46" fontSize="10" fontWeight="700" fill="#DC2626">E_y</text>
      <text x="184" y="40" fontSize="9.5" fontWeight="700" fill="#059669" textAnchor="middle">B_z (out), E_y = 6.0 V/m, B_z = 1.5 T</text>
      <text x="160" y="174" fontSize="9.5" fontWeight="600" fill="#475569" textAnchor="middle">
        Cycloid motion in L = ½mv² − qB_z y vₓ + qE_y y · Find drift v_d
      </text>
    </>
  );
}
