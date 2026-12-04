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

export const HAMILTONIAN_MECHANICS_DIAGRAM_KINDS = new Set<TopicDiagramSpec['kind']>([
  'hm-formulation',
  'hm-legendre-transforms',
  'hm-canonical-momentum',
  'hm-hamiltonian-function',
  'hm-hamiltons-equations',
  'hm-phase-space',
  'hm-phase-trajectories',
  'hm-hamilton-jacobi',
  'hm-principal-function',
  'hm-characteristic-function',
  'hm-poisson-brackets',
  'hm-fundamental-brackets',
  'hm-canonical-transforms',
  'hm-generating-functions',
  'hm-liouville-theorem',
  'hm-symplectic-structure',
  'hm-action-angle',
  'hm-integrable-systems',
  'hm-applications',
]);

export function HamiltonianMechanicsTopicSvgContent({
  kind,
}: {
  kind: TopicDiagramSpec['kind'];
  w: number;
  h: number;
}) {
  switch (kind) {
    case 'hm-formulation':
      return (
        <>
          <rect x="24" y="34" width="132" height="116" rx="8" fill="#EFF6FF" stroke="#3B82F6" strokeWidth="1.8" />
          <text x="90" y="54" fontSize="10.5" fontWeight="700" fill="#1D4ED8" textAnchor="middle">Lagrangian View</text>
          <text x="90" y="76" fontSize="10" fill="#1E3A8A" textAnchor="middle">L(q, q̇, t)</text>
          <text x="90" y="98" fontSize="9.5" fill="#475569" textAnchor="middle">n 2nd-order ODEs</text>
          <text x="90" y="118" fontSize="9.5" fill="#475569" textAnchor="middle">Tangent bundle TQ</text>

          <SvgArrow x1={162} y1={92} x2={198} y2={92} color="#0F172A" strokeWidth={2.3} id="hm-form-tr" />
          <text x="180" y="82" fontSize="9" fontWeight="700" fill="#0F172A" textAnchor="middle">Legendre</text>

          <rect x="204" y="34" width="132" height="116" rx="8" fill="#ECFDF5" stroke="#10B981" strokeWidth="1.8" />
          <text x="270" y="54" fontSize="10.5" fontWeight="700" fill="#047857" textAnchor="middle">Hamiltonian View</text>
          <text x="270" y="76" fontSize="10" fill="#065F46" textAnchor="middle">H(q, p, t)</text>
          <text x="270" y="98" fontSize="9.5" fill="#475569" textAnchor="middle">2n 1st-order ODEs</text>
          <text x="270" y="118" fontSize="9.5" fill="#475569" textAnchor="middle">Phase space T*Q</text>

          <text x="180" y="182" fontSize="10" fontWeight="600" fill="#475569" textAnchor="middle">
            Exchanging velocities q̇ for momenta p turns 2nd-order ODEs into symmetric 1st-order flows
          </text>
        </>
      );

    case 'hm-legendre-transforms':
      return (
        <>
          <line x1="48" y1="158" x2="316" y2="158" stroke="#64748B" strokeWidth="1.5" />
          <line x1="80" y1="170" x2="80" y2="28" stroke="#64748B" strokeWidth="1.5" />
          <text x="322" y="162" fontSize="10" fontWeight="700" fill="#334155">q̇</text>
          <text x="72" y="24" fontSize="10" fontWeight="700" fill="#334155">L(q̇)</text>

          <path d="M 80 158 Q 186 154 282 46" fill="none" stroke="#2563EB" strokeWidth="2.6" />
          <line x1="128" y1="168" x2="296" y2="62" stroke="#D97706" strokeWidth="2" strokeDasharray="5 3" />
          <circle cx="222" cy="109" r="5" fill="#2563EB" />
          <line x1="80" y1="198" x2="178" y2="136" stroke="none" />
          <line x1="80" y1="109" x2="222" y2="109" stroke="#94A3B8" strokeWidth="1.2" strokeDasharray="3 3" />
          <line x1="222" y1="109" x2="222" y2="158" stroke="#94A3B8" strokeWidth="1.2" strokeDasharray="3 3" />
          <circle cx="80" cy="198" r="0" />
          <circle cx="144" cy="158" r="4" fill="#DC2626" />
          <text x="224" y="172" fontSize="9.5" fontWeight="700" fill="#1D4ED8" textAnchor="middle">q̇₀</text>
          <text x="234" y="54" fontSize="10" fontWeight="700" fill="#B45309">Slope p = ∂L/∂q̇</text>
          <text x="228" y="128" fontSize="10" fontWeight="700" fill="#DC2626">Intercept −H(p)</text>
          <text x="180" y="196" fontSize="10" fontWeight="600" fill="#475569" textAnchor="middle">
            Convex dual H(p) = sup(p q̇ − L) records the negative y-intercept of slope p
          </text>
        </>
      );

    case 'hm-canonical-momentum':
      return (
        <>
          <rect x="26" y="34" width="144" height="122" rx="8" fill="#EFF6FF" stroke="#3B82F6" strokeWidth="1.7" />
          <text x="98" y="54" fontSize="10.5" fontWeight="700" fill="#1D4ED8" textAnchor="middle">Kinetic Momentum</text>
          <SvgArrow x1={52} y1={104} x2={134} y2={88} color="#2563EB" strokeWidth={2.6} id="hm-cm-kin" />
          <text x="98" y="136" fontSize="10" fill="#1E3A8A" textAnchor="middle">m v (gauge-invariant)</text>

          <rect x="190" y="34" width="144" height="122" rx="8" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.7" />
          <text x="262" y="54" fontSize="10.5" fontWeight="700" fill="#B45309" textAnchor="middle">Canonical Momentum</text>
          <SvgArrow x1={210} y1={116} x2={276} y2={104} color="#2563EB" strokeWidth={2.2} id="hm-cm-k2" />
          <SvgArrow x1={276} y1={104} x2={312} y2={76} color="#DC2626" strokeWidth={2.2} id="hm-cm-qa" />
          <SvgArrow x1={210} y1={116} x2={312} y2={76} color="#059669" strokeWidth={2.4} id="hm-cm-p" />
          <text x="298" y="102" fontSize="9.5" fontWeight="700" fill="#DC2626">+qA</text>
          <text x="254" y="82" fontSize="9.5" fontWeight="700" fill="#047857">p = ∂L/∂q̇</text>
          <text x="262" y="140" fontSize="9.5" fill="#78350F" textAnchor="middle">p = mv + qA</text>

          <text x="180" y="184" fontSize="10" fontWeight="600" fill="#475569" textAnchor="middle">
            Canonical momentum pᵢ = ∂L/∂q̇ᵢ includes potential coupling terms such as qA
          </text>
        </>
      );

    case 'hm-hamiltonian-function':
      return (
        <>
          <rect x="34" y="36" width="292" height="120" rx="10" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.6" />
          <rect x="50" y="54" width="112" height="84" rx="8" fill="#DBEAFE" stroke="#2563EB" strokeWidth="1.6" />
          <text x="106" y="78" fontSize="10.5" fontWeight="700" fill="#1D4ED8" textAnchor="middle">Natural System</text>
          <text x="106" y="100" fontSize="10" fill="#1E3A8A" textAnchor="middle">H = T + U</text>
          <text x="106" y="120" fontSize="9.5" fill="#475569" textAnchor="middle">Static constraints</text>

          <rect x="198" y="54" width="112" height="84" rx="8" fill="#FCE7F3" stroke="#DB2777" strokeWidth="1.6" />
          <text x="254" y="78" fontSize="10.5" fontWeight="700" fill="#BE185D" textAnchor="middle">Moving Frame</text>
          <text x="254" y="100" fontSize="10" fill="#9D174D" textAnchor="middle">H = T₂ − T₀ + U</text>
          <text x="254" y="120" fontSize="9.5" fill="#475569" textAnchor="middle">H ≠ T + U in general</text>

          <text x="180" y="182" fontSize="10" fontWeight="600" fill="#475569" textAnchor="middle">
            H(q, p, t) = Σ pᵢ q̇ᵢ − L; conserved when ∂H/∂t = 0
          </text>
        </>
      );

    case 'hm-hamiltons-equations':
      return (
        <>
          <circle cx="180" cy="96" r="54" fill="none" stroke="#2563EB" strokeWidth="2.4" />
          <line x1="66" y1="96" x2="294" y2="96" stroke="#94A3B8" strokeWidth="1.4" />
          <line x1="180" y1="26" x2="180" y2="168" stroke="#94A3B8" strokeWidth="1.4" />
          <text x="302" y="100" fontSize="10.5" fontWeight="700" fill="#334155">q</text>
          <text x="186" y="28" fontSize="10.5" fontWeight="700" fill="#334155">p</text>

          <circle cx="180" cy="42" r="5" fill="#059669" />
          <SvgArrow x1={180} y1={42} x2={228} y2={42} color="#059669" strokeWidth={2.4} id="hm-he-q" />
          <text x="256" y="42" fontSize="9.5" fontWeight="700" fill="#047857">q̇ = ∂H/∂p</text>

          <circle cx="234" cy="96" r="5" fill="#DC2626" />
          <SvgArrow x1={234} y1={96} x2={234} y2={140} color="#DC2626" strokeWidth={2.4} id="hm-he-p" />
          <text x="278" y="138" fontSize="9.5" fontWeight="700" fill="#DC2626" textAnchor="middle">ṗ = −∂H/∂q</text>

          <text x="180" y="188" fontSize="10" fontWeight="600" fill="#475569" textAnchor="middle">
            Hamilton’s canonical vector field flows along level contours H = const
          </text>
        </>
      );

    case 'hm-phase-space':
      return (
        <>
          <line x1="48" y1="154" x2="318" y2="154" stroke="#64748B" strokeWidth="1.6" />
          <line x1="66" y1="170" x2="66" y2="24" stroke="#64748B" strokeWidth="1.6" />
          <ellipse cx="192" cy="92" rx="92" ry="44" fill="#EFF6FF" fillOpacity="0.6" stroke="#2563EB" strokeWidth="2.2" />
          <ellipse cx="192" cy="92" rx="56" ry="26" fill="none" stroke="#059669" strokeWidth="2" />
          <circle cx="192" cy="92" r="4" fill="#0F172A" />
          <circle cx="268" cy="66" r="5.5" fill="#DC2626" />
          <text x="278" y="60" fontSize="10" fontWeight="700" fill="#DC2626">(q(t), p(t))</text>
          <text x="322" y="158" fontSize="10" fontWeight="700" fill="#334155">q</text>
          <text x="58" y="24" fontSize="10" fontWeight="700" fill="#334155">p</text>
          <text x="180" y="188" fontSize="10" fontWeight="600" fill="#475569" textAnchor="middle">
            Every instantaneous state corresponds to a unique point in 2n-dimensional (q, p) phase space
          </text>
        </>
      );

    case 'hm-phase-trajectories':
      return (
        <>
          <line x1="36" y1="96" x2="324" y2="96" stroke="#94A3B8" strokeWidth="1.4" />
          <line x1="180" y1="24" x2="180" y2="168" stroke="#94A3B8" strokeWidth="1.4" />
          {/* Pendulum eye separatrix */}
          <path d="M 48 96 Q 180 28 312 96" fill="none" stroke="#DC2626" strokeWidth="2.2" strokeDasharray="5 3" />
          <path d="M 48 96 Q 180 164 312 96" fill="none" stroke="#DC2626" strokeWidth="2.2" strokeDasharray="5 3" />
          <ellipse cx="180" cy="96" rx="52" ry="24" fill="none" stroke="#2563EB" strokeWidth="2.2" />
          <path d="M 42 52 Q 180 16 318 52" fill="none" stroke="#059669" strokeWidth="2" />
          <circle cx="180" cy="96" r="4" fill="#2563EB" />
          <circle cx="48" cy="96" r="4.5" fill="#DC2626" />
          <circle cx="312" cy="96" r="4.5" fill="#DC2626" />
          <text x="180" y="18" fontSize="9.5" fontWeight="700" fill="#047857" textAnchor="middle">Rotation E &gt; 2mgL</text>
          <text x="276" y="70" fontSize="9.5" fontWeight="700" fill="#DC2626">Separatrix</text>
          <text x="180" y="188" fontSize="10" fontWeight="600" fill="#475569" textAnchor="middle">
            Non-intersecting phase orbits divide libration from rotation across the separatrix
          </text>
        </>
      );

    case 'hm-hamilton-jacobi':
      return (
        <>
          <path d="M 52 140 Q 90 96 52 50" fill="none" stroke="#D97706" strokeWidth="2" />
          <path d="M 116 144 Q 158 96 116 46" fill="none" stroke="#D97706" strokeWidth="2" />
          <path d="M 184 148 Q 228 96 184 42" fill="none" stroke="#D97706" strokeWidth="2" />
          <path d="M 252 150 Q 296 96 252 40" fill="none" stroke="#D97706" strokeWidth="2" />
          <SvgArrow x1={60} y1={96} x2={296} y2={96} color="#2563EB" strokeWidth={2.8} id="hm-hj-ray" />
          <text x="130" y="38" fontSize="10" fontWeight="700" fill="#B45309">S = const fronts</text>
          <text x="262" y="84" fontSize="10" fontWeight="700" fill="#1D4ED8">p = ∇S</text>
          <text x="180" y="182" fontSize="10" fontWeight="600" fill="#475569" textAnchor="middle">
            H(q, ∂S/∂q, t) + ∂S/∂t = 0 propagates action wavefronts orthogonal to rays
          </text>
        </>
      );

    case 'hm-principal-function':
      return (
        <>
          <line x1="46" y1="146" x2="316" y2="146" stroke="#64748B" strokeWidth="1.5" />
          <line x1="66" y1="164" x2="66" y2="28" stroke="#64748B" strokeWidth="1.5" />
          <text x="322" y="150" fontSize="10" fontWeight="700" fill="#334155">t</text>
          <text x="58" y="24" fontSize="10" fontWeight="700" fill="#334155">q</text>

          <path d="M 80 124 C 140 120, 200 50, 290 48" fill="none" stroke="#2563EB" strokeWidth="2.6" />
          <circle cx="80" cy="124" r="4.5" fill="#059669" />
          <circle cx="290" cy="48" r="4.5" fill="#DC2626" />
          <text x="86" y="138" fontSize="9.5" fontWeight="700" fill="#047857">(q₀, t₀)</text>
          <text x="284" y="38" fontSize="9.5" fontWeight="700" fill="#DC2626" textAnchor="middle">(q, t)</text>
          <rect x="128" y="112" width="168" height="26" rx="6" fill="#EFF6FF" stroke="#93C5FD" />
          <text x="212" y="129" fontSize="9.5" fontWeight="700" fill="#1D4ED8" textAnchor="middle">
            S(q, α, t) = ∫ L dt, p = ∂S/∂q
          </text>
          <text x="180" y="186" fontSize="10" fontWeight="600" fill="#475569" textAnchor="middle">
            Hamilton’s principal function generates a transformation to constant (β, α)
          </text>
        </>
      );

    case 'hm-characteristic-function':
      return (
        <>
          <rect x="34" y="34" width="292" height="122" rx="8" fill="#F8FAFC" stroke="#CBD5E1" />
          <text x="180" y="58" fontSize="11" fontWeight="700" fill="#0F172A" textAnchor="middle">
            Time-Independent Separation: S(q, E, t) = W(q, E) − E t
          </text>
          <rect x="54" y="74" width="114" height="62" rx="7" fill="#EFF6FF" stroke="#3B82F6" />
          <text x="111" y="98" fontSize="10" fontWeight="700" fill="#1D4ED8" textAnchor="middle">W(q, E) = ∫ p dq</text>
          <text x="111" y="118" fontSize="9" fill="#475569" textAnchor="middle">Abbreviated action</text>

          <SvgArrow x1={174} y1={105} x2={198} y2={105} color="#0F172A" strokeWidth={2.2} id="hm-hc-sep" />

          <rect x="204" y="74" width="102" height="62" rx="7" fill="#ECFDF5" stroke="#10B981" />
          <text x="255" y="98" fontSize="10" fontWeight="700" fill="#047857" textAnchor="middle">t − t₀ = ∂W/∂E</text>
          <text x="255" y="118" fontSize="9" fill="#475569" textAnchor="middle">Orbit quadrature</text>

          <text x="180" y="182" fontSize="10" fontWeight="600" fill="#475569" textAnchor="middle">
            When ∂H/∂t = 0, H(q, ∂W/∂q) = E solves both shape and travel time
          </text>
        </>
      );

    case 'hm-poisson-brackets':
      return (
        <>
          <rect x="28" y="32" width="304" height="124" rx="8" fill="#F8FAFC" stroke="#CBD5E1" />
          <text x="180" y="56" fontSize="11" fontWeight="700" fill="#0F172A" textAnchor="middle">
            {'{f, g} = Σ (∂f/∂qᵢ ∂g/∂pᵢ − ∂f/∂pᵢ ∂g/∂qᵢ)'}
          </text>
          <rect x="46" y="74" width="124" height="64" rx="6" fill="#EFF6FF" stroke="#3B82F6" />
          <text x="108" y="98" fontSize="10" fontWeight="700" fill="#1D4ED8" textAnchor="middle">{'df/dt = {f, H} + ∂f/∂t'}</text>
          <text x="108" y="120" fontSize="9" fill="#475569" textAnchor="middle">Time evolution law</text>

          <rect x="190" y="74" width="124" height="64" rx="6" fill="#ECFDF5" stroke="#10B981" />
          <text x="252" y="98" fontSize="10" fontWeight="700" fill="#047857" textAnchor="middle">{'{f, H} = 0 ⇒ f = const'}</text>
          <text x="252" y="120" fontSize="9" fill="#475569" textAnchor="middle">Exact invariant test</text>

          <text x="180" y="182" fontSize="10" fontWeight="600" fill="#475569" textAnchor="middle">
            Poisson brackets govern dynamics, symmetries, and Lie algebra of observables
          </text>
        </>
      );

    case 'hm-fundamental-brackets':
      return (
        <>
          <rect x="30" y="32" width="300" height="126" rx="8" fill="#EFF6FF" stroke="#3B82F6" strokeWidth="1.6" />
          <text x="180" y="58" fontSize="11" fontWeight="700" fill="#1D4ED8" textAnchor="middle">
            Canonical Bracket Algebra
          </text>
          <text x="106" y="90" fontSize="11" fontWeight="700" fill="#0F172A" textAnchor="middle">{'{qᵢ, pⱼ} = δᵢⱼ'}</text>
          <text x="252" y="90" fontSize="11" fontWeight="700" fill="#0F172A" textAnchor="middle">{'{qᵢ, qⱼ} = {pᵢ, pⱼ} = 0'}</text>
          <line x1="56" y1="108" x2="304" y2="108" stroke="#BFDBFE" strokeWidth="1.4" />
          <text x="180" y="134" fontSize="10.5" fontWeight="700" fill="#047857" textAnchor="middle">
            {'{Lₓ, Lᵧ} = L_z   &   Jacobi: {A,{B,C}}+cyc = 0'}
          </text>
          <text x="180" y="184" fontSize="10" fontWeight="600" fill="#475569" textAnchor="middle">
            Canonical coordinates obey antisymmetric unit brackets independent of chart choice
          </text>
        </>
      );

    case 'hm-canonical-transforms':
      return (
        <>
          <ellipse cx="92" cy="94" rx="54" ry="38" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2.2" />
          <text x="92" y="98" fontSize="10.5" fontWeight="700" fill="#1D4ED8" textAnchor="middle">(q, p) Area A</text>

          <SvgArrow x1={154} y1={94} x2={204} y2={94} color="#0F172A" strokeWidth={2.4} id="hm-ct-map" />
          <text x="179" y="82" fontSize="9.5" fontWeight="700" fill="#0F172A" textAnchor="middle">{'{Q,P}=1'}</text>

          <path d="M 218 118 L 252 56 L 332 70 L 298 132 Z" fill="#D1FAE5" stroke="#059669" strokeWidth="2.2" />
          <text x="275" y="98" fontSize="10" fontWeight="700" fill="#047857" textAnchor="middle">(Q, P) Area A</text>

          <text x="180" y="182" fontSize="10" fontWeight="600" fill="#475569" textAnchor="middle">
            Canonical transformations preserve Hamilton’s equations and oriented phase area
          </text>
        </>
      );

    case 'hm-generating-functions':
      return (
        <>
          <rect x="26" y="28" width="144" height="60" rx="7" fill="#EFF6FF" stroke="#3B82F6" />
          <text x="98" y="50" fontSize="10" fontWeight="700" fill="#1D4ED8" textAnchor="middle">F₁(q, Q, t)</text>
          <text x="98" y="70" fontSize="9.2" fill="#334155" textAnchor="middle">p = ∂F₁/∂q, P = −∂F₁/∂Q</text>

          <rect x="190" y="28" width="144" height="60" rx="7" fill="#ECFDF5" stroke="#10B981" />
          <text x="262" y="50" fontSize="10" fontWeight="700" fill="#047857" textAnchor="middle">F₂(q, P, t)</text>
          <text x="262" y="70" fontSize="9.2" fill="#334155" textAnchor="middle">p = ∂F₂/∂q, Q = ∂F₂/∂P</text>

          <rect x="26" y="102" width="144" height="60" rx="7" fill="#FEF3C7" stroke="#D97706" />
          <text x="98" y="124" fontSize="10" fontWeight="700" fill="#B45309" textAnchor="middle">F₃(p, Q, t)</text>
          <text x="98" y="144" fontSize="9.2" fill="#334155" textAnchor="middle">q = −∂F₃/∂p, P = −∂F₃/∂Q</text>

          <rect x="190" y="102" width="144" height="60" rx="7" fill="#FCE7F3" stroke="#DB2777" />
          <text x="262" y="124" fontSize="10" fontWeight="700" fill="#BE185D" textAnchor="middle">F₄(p, P, t)</text>
          <text x="262" y="144" fontSize="9.2" fill="#334155" textAnchor="middle">q = −∂F₄/∂p, Q = ∂F₄/∂P</text>

          <text x="180" y="186" fontSize="10" fontWeight="600" fill="#475569" textAnchor="middle">
            Four Legendre-linked generating functions produce every canonical map with K = H + ∂F/∂t
          </text>
        </>
      );

    case 'hm-liouville-theorem':
      return (
        <>
          <rect x="44" y="58" width="58" height="58" rx="6" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2.2" />
          <text x="73" y="90" fontSize="10" fontWeight="700" fill="#1D4ED8" textAnchor="middle">Ω(0)</text>

          <SvgArrow x1={112} y1={87} x2={166} y2={87} color="#0F172A" strokeWidth={2.2} id="hm-liouv-ar" />
          <text x="139" y="76" fontSize="9.5" fontWeight="700" fill="#0F172A" textAnchor="middle">Φ_t</text>

          <polygon points="184,118 228,46 312,56 268,128" fill="#D1FAE5" stroke="#059669" strokeWidth="2.2" />
          <text x="248" y="90" fontSize="10" fontWeight="700" fill="#047857" textAnchor="middle">Ω(t): Vol = Vol₀</text>

          <text x="180" y="176" fontSize="10" fontWeight="600" fill="#475569" textAnchor="middle">
            Divergence-free Hamiltonian flow (∇·v = 0) acts like an incompressible phase fluid
          </text>
        </>
      );

    case 'hm-symplectic-structure':
      return (
        <>
          <rect x="34" y="34" width="292" height="120" rx="8" fill="#F8FAFC" stroke="#CBD5E1" />
          <text x="180" y="60" fontSize="11" fontWeight="700" fill="#0F172A" textAnchor="middle">
            Symplectic 2-Form ω = Σ dqᵢ ∧ dpᵢ
          </text>
          <rect x="54" y="78" width="112" height="56" rx="6" fill="#EFF6FF" stroke="#3B82F6" />
          <text x="110" y="102" fontSize="10.5" fontWeight="700" fill="#1D4ED8" textAnchor="middle">ż = J ∇H(z)</text>
          <text x="110" y="122" fontSize="9" fill="#475569" textAnchor="middle">J = [[0, I], [−I, 0]]</text>

          <rect x="194" y="78" width="112" height="56" rx="6" fill="#ECFDF5" stroke="#10B981" />
          <text x="250" y="102" fontSize="10.5" fontWeight="700" fill="#047857" textAnchor="middle">Mᵀ J M = J</text>
          <text x="250" y="122" fontSize="9" fill="#475569" textAnchor="middle">det(M) = +1</text>

          <text x="180" y="182" fontSize="10" fontWeight="600" fill="#475569" textAnchor="middle">
            Symplectic matrices preserve the skew-symmetric bilinear form ω across phase flow
          </text>
        </>
      );

    case 'hm-action-angle':
      return (
        <>
          <circle cx="96" cy="92" r="46" fill="#EFF6FF" stroke="#2563EB" strokeWidth="2.2" />
          <SvgArrow x1={96} y1={92} x2={128} y2={62} color="#DC2626" strokeWidth={2.2} id="hm-aa-rad" />
          <text x="96" y="152" fontSize="9.5" fontWeight="700" fill="#1D4ED8" textAnchor="middle">I = (1/2π) ∮ p dq</text>

          <SvgArrow x1={154} y1={92} x2={194} y2={92} color="#0F172A" strokeWidth={2.2} id="hm-aa-tr" />

          <line x1="210" y1="130" x2="326" y2="130" stroke="#64748B" strokeWidth="1.4" />
          <line x1="218" y1="142" x2="218" y2="42" stroke="#64748B" strokeWidth="1.4" />
          <line x1="218" y1="74" x2="320" y2="74" stroke="#059669" strokeWidth="2.6" />
          <circle cx="272" cy="74" r="5" fill="#059669" />
          <text x="272" y="60" fontSize="9.5" fontWeight="700" fill="#047857" textAnchor="middle">I = const, θ̇ = ∂H/∂I</text>
          <text x="326" y="142" fontSize="9.5" fill="#334155">θ</text>
          <text x="208" y="42" fontSize="9.5" fill="#334155">I</text>

          <text x="180" y="184" fontSize="10" fontWeight="600" fill="#475569" textAnchor="middle">
            Closed phase orbits flatten into straight horizontal flow θ(t) = ω(I)t + θ₀
          </text>
        </>
      );

    case 'hm-integrable-systems':
      return (
        <>
          <ellipse cx="180" cy="90" rx="108" ry="52" fill="#EFF6FF" fillOpacity="0.6" stroke="#2563EB" strokeWidth="2.2" />
          <ellipse cx="180" cy="90" rx="52" ry="18" fill="#FFFFFF" stroke="#2563EB" strokeWidth="1.8" />
          <path d="M 96 68 Q 160 120 264 68" fill="none" stroke="#059669" strokeWidth="2.2" />
          <path d="M 114 114 Q 180 42 246 114" fill="none" stroke="#D97706" strokeWidth="2.0" strokeDasharray="4 3" />
          <text x="180" y="160" fontSize="9.8" fontWeight="700" fill="#1D4ED8" textAnchor="middle">
            n commuting invariants {'{Fᵢ, Fⱼ} = 0'} confine flow to invariant n-torus Tⁿ
          </text>
          <text x="180" y="184" fontSize="10" fontWeight="600" fill="#475569" textAnchor="middle">
            Liouville–Arnold theorem guarantees quasi-periodic motion on nested tori
          </text>
        </>
      );

    case 'hm-applications':
      return (
        <>
          <rect x="26" y="34" width="96" height="114" rx="8" fill="#EFF6FF" stroke="#3B82F6" />
          <text x="74" y="64" fontSize="10" fontWeight="700" fill="#1D4ED8" textAnchor="middle">Symplectic</text>
          <text x="74" y="80" fontSize="10" fontWeight="700" fill="#1D4ED8" textAnchor="middle">Integrators</text>
          <text x="74" y="106" fontSize="9" fill="#475569" textAnchor="middle">Planetary &amp; MD</text>
          <text x="74" y="122" fontSize="9" fill="#475569" textAnchor="middle">simulations</text>

          <rect x="132" y="34" width="96" height="114" rx="8" fill="#ECFDF5" stroke="#10B981" />
          <text x="180" y="64" fontSize="10" fontWeight="700" fill="#047857" textAnchor="middle">Statistical</text>
          <text x="180" y="80" fontSize="10" fontWeight="700" fill="#047857" textAnchor="middle">Mechanics</text>
          <text x="180" y="106" fontSize="9" fill="#475569" textAnchor="middle">Phase volume</text>
          <text x="180" y="122" fontSize="9" fill="#475569" textAnchor="middle">&amp; entropy</text>

          <rect x="238" y="34" width="96" height="114" rx="8" fill="#FEF3C7" stroke="#D97706" />
          <text x="286" y="64" fontSize="10" fontWeight="700" fill="#B45309" textAnchor="middle">Quantum</text>
          <text x="286" y="80" fontSize="10" fontWeight="700" fill="#B45309" textAnchor="middle">Mechanics</text>
          <text x="286" y="106" fontSize="9" fill="#475569" textAnchor="middle">{'{q,p} → [q̂,p̂]/iℏ'}</text>
          <text x="286" y="122" fontSize="9" fill="#475569" textAnchor="middle">Bohr–Sommerfeld</text>

          <text x="180" y="182" fontSize="10" fontWeight="600" fill="#475569" textAnchor="middle">
            Hamiltonian geometry bridges celestial mechanics, statistical physics, and quantum theory
          </text>
        </>
      );

    default:
      return null;
  }
}

export function HamiltonianMechanicsPracticeSvgContent({
  diagram,
}: {
  diagram: PracticeQuestion['diagram'];
}) {
  if (!diagram) return null;

  if (diagram.kind === 'hm-phase-separatrix') {
    return (
      <>
        <line x1="30" y1="92" x2="290" y2="92" stroke="#64748B" strokeWidth="1.4" />
        <line x1="160" y1="22" x2="160" y2="152" stroke="#64748B" strokeWidth="1.4" />
        <path d="M 48 92 Q 160 28 272 92" fill="none" stroke="#DC2626" strokeWidth="2.2" strokeDasharray="5 3" />
        <path d="M 48 92 Q 160 156 272 92" fill="none" stroke="#DC2626" strokeWidth="2.2" strokeDasharray="5 3" />
        <ellipse cx="160" cy="92" rx="48" ry="22" fill="none" stroke="#2563EB" strokeWidth="2.2" />
        <circle cx="160" cy="92" r="4" fill="#2563EB" />
        <circle cx="48" cy="92" r="4.5" fill="#DC2626" />
        <circle cx="272" cy="92" r="4.5" fill="#DC2626" />
        <text x="160" y="42" fontSize="10" fontWeight="700" fill="#DC2626" textAnchor="middle">Separatrix E = 2 m g L</text>
        <text x="48" y="80" fontSize="9.5" fontWeight="700" fill="#DC2626" textAnchor="middle">−π</text>
        <text x="272" y="80" fontSize="9.5" fontWeight="700" fill="#DC2626" textAnchor="middle">+π</text>
        <text x="160" y="172" fontSize="10" fontWeight="600" fill="#475569" textAnchor="middle">
          Pendulum phase space (θ, p_θ) with E = 2mgL separatrix boundary
        </text>
      </>
    );
  }

  if (diagram.kind === 'hm-liouville-patch') {
    return (
      <>
        <rect x="28" y="54" width="64" height="58" rx="4" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2" />
        <text x="60" y="86" fontSize="10" fontWeight="700" fill="#1D4ED8" textAnchor="middle">A₀ = 0.25</text>

        <SvgArrow x1={102} y1={83} x2={152} y2={83} color="#0F172A" strokeWidth={2.2} id="hm-pq-liouv" />
        <text x="127" y="72" fontSize="9.5" fontWeight="700" fill="#0F172A" textAnchor="middle">Symplectic</text>

        <polygon points="168,110 210,44 294,54 252,120" fill="#D1FAE5" stroke="#059669" strokeWidth="2" />
        <text x="231" y="86" fontSize="10" fontWeight="700" fill="#047857" textAnchor="middle">A(t) = ?</text>

        <text x="160" y="168" fontSize="10" fontWeight="600" fill="#475569" textAnchor="middle">
          Liouville phase-space fluid deformation under exact Hamiltonian flow
        </text>
      </>
    );
  }

  if (diagram.kind === 'hm-canonical-action') {
    return (
      <>
        <ellipse cx="160" cy="86" rx="88" ry="44" fill="#EFF6FF" stroke="#2563EB" strokeWidth="2.2" />
        <line x1="56" y1="86" x2="264" y2="86" stroke="#64748B" strokeWidth="1.4" />
        <line x1="160" y1="28" x2="160" y2="144" stroke="#64748B" strokeWidth="1.4" />
        <text x="258" y="80" fontSize="10" fontWeight="700" fill="#1D4ED8">q_max</text>
        <text x="168" y="38" fontSize="10" fontWeight="700" fill="#1D4ED8">p_max</text>
        <text x="160" y="104" fontSize="10" fontWeight="700" fill="#047857" textAnchor="middle">
          Area = ∮ p dq = 2π I
        </text>
        <text x="160" y="168" fontSize="10" fontWeight="600" fill="#475569" textAnchor="middle">
          Harmonic oscillator phase ellipse enclosing area ∮ p dq = 2π E / ω
        </text>
      </>
    );
  }

  return null;
}
