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

export const CALCULUS_VARIATIONS_DIAGRAM_KINDS = new Set<TopicDiagramSpec['kind']>([
  'cv-functionals',
  'cv-variational-principles',
  'cv-first-variation',
  'cv-stationary-action',
  'cv-euler-lagrange',
  'cv-boundary-conditions',
  'cv-variational-constraints',
  'cv-lagrange-multipliers',
  'cv-isoperimetric-problems',
  'cv-mechanical-applications',
]);

export function CalculusVariationsTopicSvgContent({
  kind,
}: {
  kind: TopicDiagramSpec['kind'];
  w: number;
  h: number;
}) {
  switch (kind) {
    case 'cv-functionals':
      return (
        <>
          <line x1="42" y1="158" x2="226" y2="158" stroke="#64748B" strokeWidth="1.5" />
          <line x1="42" y1="32" x2="42" y2="158" stroke="#64748B" strokeWidth="1.5" />
          <path d="M 62 126 Q 130 48 198 84" fill="none" stroke="#2563EB" strokeWidth="2.5" />
          <path d="M 62 126 Q 134 114 198 84" fill="none" stroke="#059669" strokeWidth="2.2" strokeDasharray="5 3" />
          <circle cx="62" cy="126" r="4.5" fill="#0F172A" />
          <circle cx="198" cy="84" r="4.5" fill="#0F172A" />
          <text x="128" y="64" fontSize="10.5" fontWeight="700" fill="#2563EB" textAnchor="middle">y₁(x) → J[y₁]</text>
          <text x="140" y="130" fontSize="10.5" fontWeight="700" fill="#059669" textAnchor="middle">y₂(x) → J[y₂]</text>
          <SvgArrow x1={212} y1={96} x2={252} y2={96} color="#475569" strokeWidth={2.2} id="cv-fn-map" />
          <rect x="256" y="64" width="84" height="66" rx="8" fill="#EFF6FF" stroke="#93C5FD" strokeWidth="1.6" />
          <text x="298" y="88" fontSize="10.5" fontWeight="700" fill="#1D4ED8" textAnchor="middle">J[y] ∈ ℝ</text>
          <text x="298" y="108" fontSize="9.5" fontWeight="600" fill="#334155" textAnchor="middle">Curve → Number</text>
          <text x="180" y="186" fontSize="10" fontWeight="600" fill="#475569" textAnchor="middle">
            J[y] = ∫ F(x, y, y′) dx maps entire paths to scalars
          </text>
        </>
      );

    case 'cv-variational-principles':
      return (
        <>
          <line x1="50" y1="38" x2="292" y2="160" stroke="#94A3B8" strokeWidth="1.8" strokeDasharray="5 4" />
          <path d="M 50 38 Q 92 152 292 160" fill="none" stroke="#DC2626" strokeWidth="2.8" />
          <path d="M 50 38 Q 160 118 292 160" fill="none" stroke="#2563EB" strokeWidth="1.8" strokeDasharray="3 3" />
          <circle cx="50" cy="38" r="5" fill="#0F172A" />
          <circle cx="292" cy="160" r="5" fill="#0F172A" />
          <circle cx="118" cy="128" r="6" fill="#DC2626" />
          <text x="64" y="34" fontSize="10" fontWeight="700" fill="#0F172A">A (0, 0)</text>
          <text x="278" y="176" fontSize="10" fontWeight="700" fill="#0F172A" textAnchor="middle">B (x_f, y_f)</text>
          <text x="194" y="92" fontSize="10" fontWeight="600" fill="#64748B">Straight ramp (longer T)</text>
          <text x="138" y="152" fontSize="10.5" fontWeight="700" fill="#DC2626">Cycloid (minimum time T*)</text>
          <text x="180" y="196" fontSize="10" fontWeight="600" fill="#1D4ED8" textAnchor="middle">
            Variational optimum balances steeper gain of speed v = √(2gy)
          </text>
        </>
      );

    case 'cv-first-variation':
      return (
        <>
          <line x1="42" y1="158" x2="210" y2="158" stroke="#64748B" strokeWidth="1.4" />
          <path d="M 54 128 Q 126 116 196 92" fill="none" stroke="#0F172A" strokeWidth="2.4" />
          <path d="M 54 128 Q 126 50 196 92" fill="none" stroke="#2563EB" strokeWidth="2.2" strokeDasharray="5 3" />
          <SvgArrow x1={126} y1={115} x2={126} y2={76} color="#DC2626" strokeWidth={2.2} id="cv-fv-eta" />
          <text x="134" y="98" fontSize="10" fontWeight="700" fill="#DC2626">ε η(x)</text>
          <text x="114" y="138" fontSize="10" fontWeight="700" fill="#0F172A">y*(x)</text>
          <circle cx="54" cy="128" r="4" fill="#0F172A" />
          <circle cx="196" cy="92" r="4" fill="#0F172A" />

          {/* Right inset: J(eps) parabola */}
          <line x1="232" y1="152" x2="340" y2="152" stroke="#64748B" strokeWidth="1.3" />
          <line x1="286" y1="42" x2="286" y2="158" stroke="#64748B" strokeWidth="1.3" />
          <path d="M 242 56 Q 286 168 330 56" fill="none" stroke="#059669" strokeWidth="2.4" />
          <circle cx="286" cy="112" r="4.5" fill="#DC2626" />
          <line x1="256" y1="112" x2="316" y2="112" stroke="#DC2626" strokeWidth="1.6" strokeDasharray="3 3" />
          <text x="286" y="34" fontSize="10" fontWeight="700" fill="#059669" textAnchor="middle">J(ε)</text>
          <text x="286" y="172" fontSize="9.5" fontWeight="700" fill="#DC2626" textAnchor="middle">dJ/dε|₀ = 0</text>
        </>
      );

    case 'cv-stationary-action':
      return (
        <>
          <line x1="48" y1="158" x2="318" y2="158" stroke="#64748B" strokeWidth="1.5" />
          <line x1="48" y1="30" x2="48" y2="158" stroke="#64748B" strokeWidth="1.5" />
          <text x="322" y="162" fontSize="10" fill="#64748B">t</text>
          <text x="38" y="36" fontSize="10" fill="#64748B">q</text>
          <path d="M 74 134 C 138 66, 224 44, 294 86" fill="none" stroke="#2563EB" strokeWidth="2.8" />
          <path d="M 74 134 C 120 34, 240 16, 294 86" fill="none" stroke="#94A3B8" strokeWidth="1.7" strokeDasharray="5 4" />
          <path d="M 74 134 C 156 116, 224 98, 294 86" fill="none" stroke="#94A3B8" strokeWidth="1.7" strokeDasharray="5 4" />
          <circle cx="74" cy="134" r="5" fill="#0F172A" />
          <circle cx="294" cy="86" r="5" fill="#0F172A" />
          <text x="182" y="54" fontSize="10.5" fontWeight="700" fill="#2563EB" textAnchor="middle">Physical path: δS = 0</text>
          <text x="182" y="128" fontSize="9.5" fontWeight="600" fill="#64748B" textAnchor="middle">Virtual paths (δq = 0 at t₁, t₂)</text>
          <text x="180" y="186" fontSize="10.5" fontWeight="700" fill="#0F172A" textAnchor="middle">
            S[q] = ∫ (T − U) dt  stationary along true motion
          </text>
        </>
      );

    case 'cv-euler-lagrange':
      return (
        <>
          <rect x="24" y="26" width="312" height="156" rx="10" fill="#EFF6FF" stroke="#93C5FD" strokeWidth="1.6" />
          <text x="180" y="52" fontSize="11.5" fontWeight="700" fill="#1D4ED8" textAnchor="middle">
            Integrating δJ by Parts
          </text>
          <text x="180" y="80" fontSize="10.5" fontWeight="600" fill="#1E293B" textAnchor="middle">
            δJ = ∫ [ ∂F/∂y − d/dx(∂F/∂y′) ] η(x) dx = 0
          </text>
          <SvgArrow x1={180} y1={90} x2={180} y2={116} color="#2563EB" strokeWidth={2.4} id="cv-el-dn" />
          <rect x="58" y="122" width="244" height="44" rx="8" fill="#FFFFFF" stroke="#2563EB" strokeWidth="2" />
          <text x="180" y="149" fontSize="11.5" fontWeight="800" fill="#0F172A" textAnchor="middle">
            ∂F/∂y − d/dx(∂F/∂y′) = 0
          </text>
        </>
      );

    case 'cv-boundary-conditions':
      return (
        <>
          <rect x="20" y="26" width="148" height="152" rx="8" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.5" />
          <text x="94" y="46" fontSize="10" fontWeight="700" fill="#1E293B" textAnchor="middle">Dirichlet (Fixed Ends)</text>
          <path d="M 38 134 Q 94 74 150 94" fill="none" stroke="#2563EB" strokeWidth="2.4" />
          <path d="M 38 134 Q 94 46 150 94" fill="none" stroke="#94A3B8" strokeWidth="1.6" strokeDasharray="4 3" />
          <circle cx="38" cy="134" r="4.5" fill="#0F172A" />
          <circle cx="150" cy="94" r="4.5" fill="#0F172A" />
          <text x="94" y="160" fontSize="9.5" fontWeight="600" fill="#2563EB" textAnchor="middle">η(a) = η(b) = 0</text>

          <rect x="190" y="26" width="150" height="152" rx="8" fill="#ECFDF5" stroke="#6EE7B7" strokeWidth="1.5" />
          <text x="265" y="46" fontSize="10" fontWeight="700" fill="#047857" textAnchor="middle">Natural (Free End)</text>
          <line x1="316" y1="58" x2="316" y2="152" stroke="#475569" strokeWidth="2" />
          <line x1="210" y1="104" x2="316" y2="104" stroke="#059669" strokeWidth="2.6" />
          <circle cx="210" cy="104" r="4.5" fill="#0F172A" />
          <circle cx="316" cy="104" r="4.5" fill="#DC2626" />
          <rect x="306" y="94" width="10" height="10" fill="none" stroke="#059669" strokeWidth="1.4" />
          <text x="262" y="160" fontSize="9.5" fontWeight="700" fill="#047857" textAnchor="middle">[∂F/∂y′] = 0 ⇒ ⊥</text>
        </>
      );

    case 'cv-variational-constraints':
      return (
        <>
          <rect x="30" y="26" width="300" height="152" rx="10" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.5" />
          <path d="M 62 126 Q 180 54 298 118" fill="none" stroke="#2563EB" strokeWidth="2.6" />
          <path d="M 62 126 Q 180 96 298 118" fill="none" stroke="#DC2626" strokeWidth="2" strokeDasharray="5 4" />
          <circle cx="62" cy="126" r="4.5" fill="#0F172A" />
          <circle cx="298" cy="118" r="4.5" fill="#0F172A" />
          <text x="180" y="54" fontSize="10.5" fontWeight="700" fill="#2563EB" textAnchor="middle">
            Admissible Variations Satisfy g(x, y, y′) = 0
          </text>
          <text x="180" y="150" fontSize="10" fontWeight="600" fill="#334155" textAnchor="middle">
            Holonomic (q_i = f_i) vs. Isoperimetric (∫ G dx = C)
          </text>
        </>
      );

    case 'cv-lagrange-multipliers':
      return (
        <>
          <ellipse cx="164" cy="104" rx="92" ry="54" fill="none" stroke="#93C5FD" strokeWidth="1.6" />
          <ellipse cx="164" cy="104" rx="64" ry="38" fill="none" stroke="#60A5FA" strokeWidth="1.6" />
          <path d="M 60 156 Q 160 132 292 64" fill="none" stroke="#DC2626" strokeWidth="2.4" />
          <circle cx="212" cy="102" r="5" fill="#0F172A" />
          <SvgArrow x1={212} y1={102} x2={242} y2={132} color="#2563EB" strokeWidth={2.4} id="cv-lm-df" />
          <SvgArrow x1={212} y1={102} x2={186} y2={76} color="#DC2626" strokeWidth={2.4} id="cv-lm-dg" />
          <text x="248" y="138" fontSize="10" fontWeight="700" fill="#2563EB">δJ</text>
          <text x="166" y="72" fontSize="10" fontWeight="700" fill="#DC2626">−λ δK</text>
          <text x="180" y="188" fontSize="10.5" fontWeight="700" fill="#0F172A" textAnchor="middle">
            δ(J + λK) = 0 ⇒ colinear variational gradients
          </text>
        </>
      );

    case 'cv-isoperimetric-problems':
      return (
        <>
          <line x1="62" y1="152" x2="298" y2="152" stroke="#475569" strokeWidth="2.2" />
          {/* Dido Semicircle */}
          <path d="M 86 152 A 94 94 0 0 1 274 152 Z" fill="#EFF6FF" fillOpacity="0.7" stroke="#2563EB" strokeWidth="2.6" />
          {/* Inferior Triangle */}
          <path d="M 86 152 L 180 68 L 274 152" fill="none" stroke="#94A3B8" strokeWidth="1.6" strokeDasharray="4 3" />
          <circle cx="86" cy="152" r="4" fill="#0F172A" />
          <circle cx="274" cy="152" r="4" fill="#0F172A" />
          <text x="180" y="114" fontSize="11" fontWeight="700" fill="#1D4ED8" textAnchor="middle">Max Area A = ∫ y dx</text>
          <text x="180" y="134" fontSize="10" fontWeight="600" fill="#2563EB" textAnchor="middle">Fixed Perimeter L = ∫ √(1 + y′²) dx</text>
          <text x="180" y="182" fontSize="10" fontWeight="600" fill="#334155" textAnchor="middle">
            Dido’s Solution: Constant-curvature circular arc (κ = λ)
          </text>
        </>
      );

    case 'cv-mechanical-applications':
      return (
        <>
          {/* Rotating Hoop & Bead */}
          <line x1="150" y1="22" x2="150" y2="182" stroke="#64748B" strokeWidth="1.6" strokeDasharray="4 3" />
          <path d="M 134 32 C 142 40, 158 40, 166 32" fill="none" stroke="#2563EB" strokeWidth="2" />
          <text x="172" y="34" fontSize="10.5" fontWeight="700" fill="#2563EB">ω</text>
          <circle cx="150" cy="102" r="56" fill="none" stroke="#475569" strokeWidth="2.4" />
          <line x1="150" y1="102" x2="190" y2="142" stroke="#94A3B8" strokeWidth="1.5" />
          <circle cx="190" cy="142" r="7" fill="#DC2626" />
          <text x="164" y="132" fontSize="10.5" fontWeight="700" fill="#0F172A">θ</text>
          <text x="174" y="116" fontSize="10" fontWeight="600" fill="#475569">R</text>
          <text x="278" y="84" fontSize="10" fontWeight="700" fill="#1D4ED8" textAnchor="middle">L = T(θ̇, ω) − U(θ)</text>
          <text x="278" y="106" fontSize="10" fontWeight="600" fill="#DC2626" textAnchor="middle">cos θ₀ = g / (ω²R)</text>
          <text x="278" y="126" fontSize="9.5" fontWeight="600" fill="#475569" textAnchor="middle">when ω &gt; √(g/R)</text>
        </>
      );

    default:
      return null;
  }
}

export function CalculusVariationsPracticeSvgContent({
  diagram,
}: {
  diagram: Extract<NonNullable<PracticeQuestion['diagram']>, { title: string }>;
}) {
  if (diagram.kind === 'cv-variation-curve') {
    return (
      <>
        <line x1="38" y1="146" x2="278" y2="146" stroke="#64748B" strokeWidth="1.5" />
        <line x1="38" y1="24" x2="38" y2="146" stroke="#64748B" strokeWidth="1.5" />
        <line x1="56" y1="126" x2="248" y2="66" stroke="#0F172A" strokeWidth="2.4" />
        <path d="M 56 126 Q 152 30 248 66" fill="none" stroke="#2563EB" strokeWidth="2.2" strokeDasharray="5 3" />
        <circle cx="56" cy="126" r="4.5" fill="#0F172A" />
        <circle cx="248" cy="66" r="4.5" fill="#0F172A" />
        <text x="56" y="162" fontSize="10" fontWeight="700" fill="#334155" textAnchor="middle">(0, 0)</text>
        <text x="248" y="54" fontSize="10" fontWeight="700" fill="#334155" textAnchor="middle">(4, 3)</text>
        <text x="156" y="42" fontSize="10" fontWeight="700" fill="#2563EB" textAnchor="middle">Trial: y(x) = y*(x) + ε sin(πx/4)</text>
        <text x="160" y="178" fontSize="10" fontWeight="600" fill="#0F172A" textAnchor="middle">Extremal length L* = ?</text>
      </>
    );
  }

  if (diagram.kind === 'cv-catenary-dido') {
    return (
      <>
        <line x1="48" y1="144" x2="272" y2="144" stroke="#475569" strokeWidth="2.2" />
        <path d="M 76 144 A 84 84 0 0 1 244 144 Z" fill="#EFF6FF" stroke="#2563EB" strokeWidth="2.5" />
        <circle cx="76" cy="144" r="4.5" fill="#0F172A" />
        <circle cx="244" cy="144" r="4.5" fill="#0F172A" />
        <text x="160" y="96" fontSize="10.5" fontWeight="700" fill="#1D4ED8" textAnchor="middle">Semicircle R = 2.0 m</text>
        <text x="160" y="114" fontSize="10" fontWeight="600" fill="#2563EB" textAnchor="middle">Fixed arc length L = πR</text>
        <text x="160" y="174" fontSize="10" fontWeight="700" fill="#0F172A" textAnchor="middle">Max enclosed area A_max = ?</text>
      </>
    );
  }

  if (diagram.kind === 'cv-hoop-equilibrium') {
    return (
      <>
        <line x1="112" y1="20" x2="112" y2="162" stroke="#64748B" strokeWidth="1.6" strokeDasharray="4 3" />
        <circle cx="112" cy="92" r="52" fill="none" stroke="#475569" strokeWidth="2.3" />
        <line x1="112" y1="92" x2="146" y2="130" stroke="#94A3B8" strokeWidth="1.5" />
        <circle cx="146" cy="130" r="6.5" fill="#DC2626" />
        <text x="122" y="122" fontSize="10" fontWeight="700" fill="#0F172A">θ₀</text>
        <text x="228" y="72" fontSize="10" fontWeight="700" fill="#1D4ED8" textAnchor="middle">R = 0.50 m</text>
        <text x="228" y="92" fontSize="10" fontWeight="700" fill="#DC2626" textAnchor="middle">ω = 6.26 rad/s</text>
        <text x="228" y="112" fontSize="10" fontWeight="600" fill="#334155" textAnchor="middle">g = 9.81 m/s²</text>
        <text x="160" y="178" fontSize="10" fontWeight="700" fill="#0F172A" textAnchor="middle">Equilibrium θ₀ (deg) = ?</text>
      </>
    );
  }

  return null;
}
