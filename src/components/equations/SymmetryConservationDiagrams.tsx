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

export const SYMMETRY_CONSERVATION_DIAGRAM_KINDS = new Set<TopicDiagramSpec['kind']>([
  'sc-symmetry-systems',
  'sc-continuous-transforms',
  'sc-time-translation',
  'sc-space-translation',
  'sc-rotational-symmetry',
  'sc-noethers-theorem',
  'sc-energy-conservation',
  'sc-linear-momentum',
  'sc-angular-momentum',
  'sc-gauge-transformations',
  'sc-generalized-conservation',
]);

export function SymmetryConservationTopicSvgContent({
  kind,
}: {
  kind: TopicDiagramSpec['kind'];
  w: number;
  h: number;
}) {
  switch (kind) {
    case 'sc-symmetry-systems':
      return (
        <>
          <rect x="26" y="28" width="136" height="122" rx="8" fill="#EFF6FF" stroke="#3B82F6" strokeWidth="1.8" />
          <text x="94" y="47" fontSize="10.5" fontWeight="700" fill="#1D4ED8" textAnchor="middle">Original State</text>
          <path d="M 48 118 Q 94 60 140 112" fill="none" stroke="#2563EB" strokeWidth="2.4" />
          <circle cx="94" cy="86" r="6" fill="#2563EB" />
          <text x="94" y="136" fontSize="9.5" fontWeight="600" fill="#1E3A8A" textAnchor="middle">L(q, q̇, t)</text>

          <SvgArrow x1={168} y1={88} x2={192} y2={88} color="#0F172A" strokeWidth={2.4} id="sc-sym-ar" />
          <text x="180" y="76" fontSize="9.5" fontWeight="700" fill="#0F172A" textAnchor="middle">T</text>

          <rect x="198" y="28" width="136" height="122" rx="8" fill="#ECFDF5" stroke="#10B981" strokeWidth="1.8" />
          <text x="266" y="47" fontSize="10.5" fontWeight="700" fill="#047857" textAnchor="middle">Transformed State</text>
          <path d="M 220 118 Q 266 60 312 112" fill="none" stroke="#059669" strokeWidth="2.4" />
          <circle cx="266" cy="86" r="6" fill="#059669" />
          <text x="266" y="136" fontSize="9.5" fontWeight="600" fill="#065F46" textAnchor="middle">δL = dF/dt ⇒ Same EOM</text>

          <text x="180" y="178" fontSize="10" fontWeight="600" fill="#475569" textAnchor="middle">
            A physical symmetry maps allowed trajectories onto allowed trajectories
          </text>
        </>
      );

    case 'sc-continuous-transforms':
      return (
        <>
          <path d="M 52 142 Q 160 112 292 64" fill="none" stroke="#2563EB" strokeWidth="2.6" />
          <path d="M 52 114 Q 160 84 292 36" fill="none" stroke="#D97706" strokeWidth="2.4" strokeDasharray="5 3" />
          <SvgArrow x1={116} y1={122} x2={116} y2={95} color="#DC2626" strokeWidth={2.2} id="sc-ct-1" />
          <SvgArrow x1={212} y1={94} x2={212} y2={67} color="#DC2626" strokeWidth={2.2} id="sc-ct-2" />
          <circle cx="116" cy="122" r="4" fill="#2563EB" />
          <circle cx="116" cy="95" r="4" fill="#D97706" />
          <circle cx="212" cy="94" r="4" fill="#2563EB" />
          <circle cx="212" cy="67" r="4" fill="#D97706" />
          <text x="148" y="113" fontSize="10" fontWeight="700" fill="#DC2626">δqᵢ = ε ξᵢ(q)</text>
          <text x="270" y="102" fontSize="10" fontWeight="700" fill="#1D4ED8">q(t)</text>
          <text x="260" y="32" fontSize="10" fontWeight="700" fill="#B45309">q&apos;(t; ε)</text>
          <rect x="64" y="150" width="232" height="24" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
          <text x="180" y="166" fontSize="9.5" fontWeight="700" fill="#334155" textAnchor="middle">
            Smooth 1-parameter Lie family ε ∈ ℝ (ε → 0 generator ξᵢ)
          </text>
        </>
      );

    case 'sc-time-translation':
      return (
        <>
          <line x1="44" y1="138" x2="318" y2="138" stroke="#64748B" strokeWidth="1.6" />
          <line x1="44" y1="138" x2="44" y2="30" stroke="#64748B" strokeWidth="1.6" />
          <text x="322" y="142" fontSize="10" fontWeight="700" fill="#475569">t</text>
          <text x="34" y="34" fontSize="10" fontWeight="700" fill="#475569">q</text>

          <path d="M 62 96 Q 92 46 122 96 T 182 96 T 242 96" fill="none" stroke="#2563EB" strokeWidth="2.4" />
          <path d="M 98 96 Q 128 46 158 96 T 218 96 T 278 96" fill="none" stroke="#059669" strokeWidth="2.2" strokeDasharray="5 3" />
          <SvgArrow x1={92} y1={60} x2={128} y2={60} color="#DC2626" strokeWidth={2.2} id="sc-tt-sh" />
          <text x="110" y="48" fontSize="10" fontWeight="700" fill="#DC2626" textAnchor="middle">t → t + ε</text>
          <text x="180" y="160" fontSize="10" fontWeight="700" fill="#047857" textAnchor="middle">
            ∂L/∂t = 0  ⇒  Uniform laws across all epochs
          </text>
          <text x="180" y="182" fontSize="9.5" fill="#475569" textAnchor="middle">
            Time-shifted experiment reproduces identical curve
          </text>
        </>
      );

    case 'sc-space-translation':
      return (
        <>
          <rect x="44" y="54" width="112" height="72" rx="8" fill="#EFF6FF" stroke="#3B82F6" strokeWidth="1.6" />
          <circle cx="76" cy="90" r="8" fill="#2563EB" />
          <circle cx="126" cy="90" r="8" fill="#2563EB" />
          <line x1="84" y1="90" x2="118" y2="90" stroke="#1E40AF" strokeWidth="2" strokeDasharray="3 2" />
          <text x="100" y="72" fontSize="9.5" fontWeight="700" fill="#1D4ED8" textAnchor="middle">|r₁ − r₂|</text>

          <SvgArrow x1={162} y1={90} x2={198} y2={90} color="#DC2626" strokeWidth={2.5} id="sc-st-ar" />
          <text x="180" y="80" fontSize="10" fontWeight="700" fill="#DC2626" textAnchor="middle">+ δr</text>

          <rect x="204" y="54" width="112" height="72" rx="8" fill="#ECFDF5" stroke="#10B981" strokeWidth="1.6" />
          <circle cx="236" cy="90" r="8" fill="#059669" />
          <circle cx="286" cy="90" r="8" fill="#059669" />
          <line x1="244" y1="90" x2="278" y2="90" stroke="#065F46" strokeWidth="2" strokeDasharray="3 2" />
          <text x="260" y="72" fontSize="9.5" fontWeight="700" fill="#047857" textAnchor="middle">|r₁&apos; − r₂&apos;| = |r₁ − r₂|</text>

          <text x="180" y="154" fontSize="10" fontWeight="700" fill="#0F172A" textAnchor="middle">
            Homogeneous space: U(|r₁ − r₂|) depends only on separation
          </text>
          <text x="180" y="176" fontSize="9.5" fill="#475569" textAnchor="middle">
            Uniform translation rᵢ → rᵢ + ε n̂ leaves L invariant
          </text>
        </>
      );

    case 'sc-rotational-symmetry':
      return (
        <>
          <circle cx="145" cy="100" r="56" fill="none" stroke="#CBD5E1" strokeWidth="1.8" strokeDasharray="4 3" />
          <circle cx="145" cy="100" r="6" fill="#0F172A" />
          <line x1="145" y1="100" x2="195" y2="76" stroke="#2563EB" strokeWidth="2.4" />
          <circle cx="195" cy="76" r="6.5" fill="#2563EB" />
          <line x1="145" y1="100" x2="174" y2="52" stroke="#059669" strokeWidth="2.2" strokeDasharray="4 3" />
          <circle cx="174" cy="52" r="5.5" fill="#059669" />
          <SvgArrow x1={194} y1={72} x2={179} y2={56} color="#DC2626" strokeWidth={2.2} id="sc-rot-dr" />
          <text x="206" y="64" fontSize="9.5" fontWeight="700" fill="#DC2626">δr = δφ × r</text>
          <text x="145" y="117" fontSize="9.5" fontWeight="700" fill="#0F172A" textAnchor="middle">O</text>

          <rect x="228" y="42" width="114" height="96" rx="8" fill="#F8FAFC" stroke="#CBD5E1" />
          <text x="285" y="64" fontSize="10" fontWeight="700" fill="#1D4ED8" textAnchor="middle">Isotropic Space</text>
          <text x="285" y="84" fontSize="9.5" fill="#334155" textAnchor="middle">U = U(r)</text>
          <text x="285" y="104" fontSize="9.5" fontWeight="700" fill="#047857" textAnchor="middle">δL = 0 under SO(3)</text>
          <text x="285" y="124" fontSize="9.5" fontWeight="700" fill="#DC2626" textAnchor="middle">⇒ L = r × p const</text>

          <text x="180" y="182" fontSize="10" fontWeight="600" fill="#475569" textAnchor="middle">
            Rotation about axis n̂ preserves distances and kinetic energy
          </text>
        </>
      );

    case 'sc-noethers-theorem':
      return (
        <>
          <rect x="24" y="34" width="96" height="58" rx="8" fill="#EFF6FF" stroke="#3B82F6" strokeWidth="1.6" />
          <text x="72" y="56" fontSize="10" fontWeight="700" fill="#1D4ED8" textAnchor="middle">Symmetry</text>
          <text x="72" y="74" fontSize="9" fill="#1E3A8A" textAnchor="middle">δL = d(εF)/dt</text>

          <SvgArrow x1={124} y1={63} x2={144} y2={63} color="#0F172A" strokeWidth={2.2} id="sc-nt-1" />

          <rect x="148" y="34" width="84" height="58" rx="8" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.6" />
          <text x="190" y="56" fontSize="10" fontWeight="700" fill="#B45309" textAnchor="middle">Euler-Lagrange</text>
          <text x="190" y="74" fontSize="9" fill="#92400E" textAnchor="middle">d(pᵢ)/dt = ∂L/∂qᵢ</text>

          <SvgArrow x1={236} y1={63} x2={256} y2={63} color="#0F172A" strokeWidth={2.2} id="sc-nt-2" />

          <rect x="260" y="34" width="78" height="58" rx="8" fill="#ECFDF5" stroke="#10B981" strokeWidth="1.6" />
          <text x="299" y="56" fontSize="10" fontWeight="700" fill="#047857" textAnchor="middle">Conserved</text>
          <text x="299" y="74" fontSize="9" fontWeight="700" fill="#065F46" textAnchor="middle">dQ/dt = 0</text>

          <rect x="34" y="110" width="292" height="44" rx="8" fill="#0F172A" />
          <text x="180" y="136" fontSize="11" fontWeight="700" fill="#F8FAFC" textAnchor="middle">
            Q = Σ pᵢ ξᵢ − h τ − F  =  constant along trajectory
          </text>
          <text x="180" y="178" fontSize="9.5" fill="#475569" textAnchor="middle">
            Every differentiable symmetry generates an exact conservation law
          </text>
        </>
      );

    case 'sc-energy-conservation':
      return (
        <>
          <line x1="48" y1="142" x2="312" y2="142" stroke="#64748B" strokeWidth="1.6" />
          <line x1="48" y1="142" x2="48" y2="30" stroke="#64748B" strokeWidth="1.6" />
          <text x="316" y="146" fontSize="10" fontWeight="700" fill="#475569">t</text>
          <text x="34" y="34" fontSize="10" fontWeight="700" fill="#475569">E</text>

          <line x1="56" y1="62" x2="300" y2="62" stroke="#059669" strokeWidth="2.8" />
          <text x="180" y="50" fontSize="10" fontWeight="700" fill="#047857" textAnchor="middle">
            Autonomous (∂L/∂t = 0): h = T + U = const
          </text>

          <path d="M 56 122 C 110 88, 160 130, 210 82 S 270 116, 300 78" fill="none" stroke="#DC2626" strokeWidth="2.4" strokeDasharray="5 3" />
          <text x="195" y="128" fontSize="9.5" fontWeight="700" fill="#DC2626" textAnchor="middle">
            Time-driven U(q,t): dh/dt = −∂L/∂t ≠ 0
          </text>
          <text x="180" y="178" fontSize="9.5" fill="#475569" textAnchor="middle">
            Time-translation invariance directly implies energy conservation
          </text>
        </>
      );

    case 'sc-linear-momentum':
      return (
        <>
          <circle cx="96" cy="86" r="14" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2" />
          <text x="96" y="90" fontSize="10" fontWeight="700" fill="#1E40AF" textAnchor="middle">m₁</text>
          <SvgArrow x1={112} y1={86} x2={156} y2={86} color="#2563EB" strokeWidth={2.4} id="sc-lm-p1" />
          <text x="134" y="76" fontSize="9.5" fontWeight="700" fill="#1D4ED8" textAnchor="middle">F₂₁</text>

          <circle cx="246" cy="86" r="16" fill="#D1FAE5" stroke="#059669" strokeWidth="2" />
          <text x="246" y="90" fontSize="10" fontWeight="700" fill="#065F46" textAnchor="middle">m₂</text>
          <SvgArrow x1={228} y1={86} x2={184} y2={86} color="#059669" strokeWidth={2.4} id="sc-lm-p2" />
          <text x="206" y="76" fontSize="9.5" fontWeight="700" fill="#047857" textAnchor="middle">F₁₂</text>

          <rect x="64" y="120" width="232" height="32" rx="7" fill="#F8FAFC" stroke="#CBD5E1" />
          <text x="180" y="140" fontSize="10" fontWeight="700" fill="#0F172A" textAnchor="middle">
            Σ ∂L/∂rᵢ = 0  ⇒  P = Σ pᵢ = const
          </text>
          <text x="180" y="178" fontSize="9.5" fill="#475569" textAnchor="middle">
            Internal forces cancel in pairs whenever total potential is translation invariant
          </text>
        </>
      );

    case 'sc-angular-momentum':
      return (
        <>
          <circle cx="92" cy="118" r="5" fill="#0F172A" />
          <text x="82" y="132" fontSize="10" fontWeight="700" fill="#0F172A">O</text>
          <ellipse cx="164" cy="98" rx="92" ry="44" fill="none" stroke="#93C5FD" strokeWidth="2" />
          <SvgArrow x1={92} y1={118} x2={212} y2={64} color="#2563EB" strokeWidth={2.4} id="sc-am-r" />
          <text x="148" y="84" fontSize="10" fontWeight="700" fill="#1D4ED8">r</text>
          <circle cx="216" cy="62" r="7" fill="#2563EB" />
          <SvgArrow x1={216} y1={62} x2={166} y2={42} color="#059669" strokeWidth={2.4} id="sc-am-p" />
          <text x="182" y="38" fontSize="10" fontWeight="700" fill="#047857">p</text>

          <SvgArrow x1={92} y1={118} x2={92} y2={36} color="#DC2626" strokeWidth={2.8} id="sc-am-l" />
          <text x="100" y="44" fontSize="10.5" fontWeight="700" fill="#DC2626">L = r × p = const</text>

          <text x="180" y="176" fontSize="9.5" fill="#475569" textAnchor="middle">
            Rotational invariance about O forces τ = r × F = 0 and keeps L fixed
          </text>
        </>
      );

    case 'sc-gauge-transformations':
      return (
        <>
          <rect x="26" y="34" width="144" height="58" rx="8" fill="#EFF6FF" stroke="#3B82F6" strokeWidth="1.6" />
          <text x="98" y="54" fontSize="10" fontWeight="700" fill="#1D4ED8" textAnchor="middle">Gauge A: (A, φ)</text>
          <text x="98" y="72" fontSize="9.5" fill="#1E3A8A" textAnchor="middle">L, p = mv + qA</text>

          <rect x="190" y="34" width="144" height="58" rx="8" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.6" />
          <text x="262" y="54" fontSize="10" fontWeight="700" fill="#B45309" textAnchor="middle">Gauge B: (A+∇χ, φ−∂ₜχ)</text>
          <text x="262" y="72" fontSize="9.5" fill="#92400E" textAnchor="middle">L&apos; = L + q dχ/dt</text>

          <SvgArrow x1={98} y1={96} x2={148} y2={122} color="#2563EB" strokeWidth={2.2} id="sc-gt-1" />
          <SvgArrow x1={262} y1={96} x2={212} y2={122} color="#D97706" strokeWidth={2.2} id="sc-gt-2" />

          <rect x="82" y="124" width="196" height="36" rx="8" fill="#ECFDF5" stroke="#10B981" strokeWidth="1.8" />
          <text x="180" y="146" fontSize="10.5" fontWeight="700" fill="#047857" textAnchor="middle">
            Identical E, B &amp; Physical Path r(t)
          </text>
          <text x="180" y="182" fontSize="9.5" fill="#475569" textAnchor="middle">
            Total time derivatives dΛ/dt shift L and p without changing motion
          </text>
        </>
      );

    case 'sc-generalized-conservation':
      return (
        <>
          <ellipse cx="176" cy="96" rx="98" ry="54" fill="#EFF6FF" fillOpacity="0.45" stroke="#2563EB" strokeWidth="2.2" />
          <circle cx="222" cy="96" r="7" fill="#D97706" />
          <text x="222" y="114" fontSize="9.5" fontWeight="700" fill="#B45309" textAnchor="middle">Focus M</text>
          <circle cx="96" cy="60" r="6" fill="#2563EB" />
          <text x="86" y="52" fontSize="9.5" fontWeight="700" fill="#1D4ED8">m</text>
          <SvgArrow x1={222} y1={96} x2={292} y2={96} color="#DC2626" strokeWidth={2.8} id="sc-gc-lrl" />
          <text x="276" y="84" fontSize="10" fontWeight="700" fill="#DC2626">A = p × L − mk r̂</text>
          <text x="176" y="176" fontSize="9.5" fill="#475569" textAnchor="middle">
            Hidden SO(4) symmetry of 1/r locks Laplace-Runge-Lenz vector A
          </text>
        </>
      );

    default:
      return null;
  }
}

export function SymmetryConservationPracticeSvgContent({
  diagram,
}: {
  diagram: PracticeQuestion['diagram'];
}) {
  if (!diagram) return null;

  if (diagram.kind === 'sc-noether-shift') {
    return (
      <>
        <rect x="24" y="24" width="272" height="122" rx="8" fill="#F8FAFC" stroke="#CBD5E1" />
        <line x1="48" y1="112" x2="272" y2="112" stroke="#64748B" strokeWidth="1.6" />
        <circle cx="104" cy="112" r="8" fill="#2563EB" />
        <circle cx="176" cy="112" r="8" fill="#059669" />
        <SvgArrow x1={104} y1={86} x2={156} y2={86} color="#2563EB" strokeWidth={2.3} id="sc-p1-v1" />
        <text x="130" y="76" fontSize="10" fontWeight="700" fill="#1D4ED8" textAnchor="middle">x + εt</text>
        <SvgArrow x1={176} y1={86} x2={236} y2={86} color="#059669" strokeWidth={2.3} id="sc-p1-v2" />
        <text x="206" y="76" fontSize="10" fontWeight="700" fill="#047857" textAnchor="middle">δL = d(mx)/dt</text>
        <text x="160" y="50" fontSize="10.5" fontWeight="700" fill="#0F172A" textAnchor="middle">
          Galilean Boost Generator: ξ = t, F = mx
        </text>
        <text x="160" y="166" fontSize="10" fontWeight="600" fill="#475569" textAnchor="middle">
          Noether Charge Q = p·t − m·x = constant
        </text>
      </>
    );
  }

  if (diagram.kind === 'sc-gauge-orbit') {
    return (
      <>
        <circle cx="104" cy="90" r="46" fill="none" stroke="#2563EB" strokeWidth="2.4" />
        <circle cx="150" cy="90" r="5.5" fill="#2563EB" />
        <SvgArrow x1={150} y1={90} x2={150} y2={48} color="#059669" strokeWidth={2.3} id="sc-p2-v" />
        <text x="162" y="54" fontSize="10" fontWeight="700" fill="#047857">v</text>
        <text x="104" y="94" fontSize="10" fontWeight="700" fill="#1D4ED8" textAnchor="middle">B = B₀ k̂</text>

        <rect x="184" y="34" width="116" height="106" rx="8" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.5" />
        <text x="242" y="56" fontSize="10" fontWeight="700" fill="#B45309" textAnchor="middle">Gauge χ = γ B₀ x y / 2</text>
        <text x="242" y="78" fontSize="9.5" fill="#78350F" textAnchor="middle">A&apos; = A + ∇χ</text>
        <text x="242" y="98" fontSize="9.5" fill="#78350F" textAnchor="middle">p&apos; = mv + qA&apos;</text>
        <text x="242" y="122" fontSize="9.5" fontWeight="700" fill="#047857" textAnchor="middle">Orbit r(t) unchanged</text>

        <text x="160" y="166" fontSize="10" fontWeight="600" fill="#475569" textAnchor="middle">
          Gauge shift alters p&apos; and L&apos; while preserving cyclotron orbit
        </text>
      </>
    );
  }

  if (diagram.kind === 'sc-lrl-ellipse') {
    return (
      <>
        <ellipse cx="152" cy="88" rx="86" ry="48" fill="#EFF6FF" fillOpacity="0.5" stroke="#2563EB" strokeWidth="2.2" />
        <circle cx="196" cy="88" r="6" fill="#D97706" />
        <text x="196" y="106" fontSize="9.5" fontWeight="700" fill="#B45309" textAnchor="middle">M</text>
        <SvgArrow x1={196} y1={88} x2={266} y2={88} color="#DC2626" strokeWidth={2.6} id="sc-p3-a" />
        <text x="242" y="78" fontSize="10" fontWeight="700" fill="#DC2626" textAnchor="middle">A (|A|=m²μe)</text>
        <circle cx="238" cy="88" r="4.5" fill="#2563EB" />
        <text x="252" y="106" fontSize="9.5" fontWeight="700" fill="#1D4ED8">r_p</text>
        <text x="160" y="166" fontSize="10" fontWeight="600" fill="#475569" textAnchor="middle">
          Perihelion locks along Laplace-Runge-Lenz vector A for 1/r potential
        </text>
      </>
    );
  }

  return null;
}
