import type { PracticeQuestion, TopicDiagramSpec } from '../../types/physics';

export const VARIATIONAL_GEOMETRIC_DIAGRAM_KINDS = new Set<TopicDiagramSpec['kind']>([
  'vgm-hamiltons-principle',
  'vgm-maupertuis-principle',
  'vgm-jacobis-principle',
  'vgm-routhian-reduction',
  'vgm-reduced-config-spaces',
  'vgm-symplectic-geometry',
  'vgm-poisson-manifolds',
  'vgm-integrability-action-angle',
  'vgm-geometric-phases',
  'vgm-rigid-body-apps',
]);

function Arrow({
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

export function VariationalGeometricTopicSvgContent({
  kind,
}: {
  kind: TopicDiagramSpec['kind'];
  w: number;
  h: number;
}) {
  if (kind === 'vgm-hamiltons-principle') {
    return (
      <>
        <text x="18" y="24" fontSize="11" fontWeight="700" fill="#0F172A">
          Hamilton's Stationary Action: δS = 0 (Fixed t₁, t₂)
        </text>
        {/* Left: trial paths */}
        <path d="M 38 144 Q 108 58 178 72" fill="none" stroke="#94A3B8" strokeWidth="1.6" strokeDasharray="4 3" />
        <path d="M 38 144 Q 108 158 178 72" fill="none" stroke="#94A3B8" strokeWidth="1.6" strokeDasharray="4 3" />
        <path d="M 38 144 Q 108 104 178 72" fill="none" stroke="#2563EB" strokeWidth="2.6" />
        <circle cx="38" cy="144" r="4.5" fill="#0F172A" />
        <circle cx="178" cy="72" r="4.5" fill="#0F172A" />
        <text x="32" y="164" fontSize="9.5" fontWeight="700" fill="#0F172A">q(t₁)</text>
        <text x="166" y="60" fontSize="9.5" fontWeight="700" fill="#0F172A">q(t₂)</text>
        <text x="108" y="100" fontSize="9.5" fontWeight="700" fill="#2563EB" textAnchor="middle">q*(t)</text>
        <text x="110" y="148" fontSize="9" fill="#64748B" textAnchor="middle">q + εη(t)</text>

        {/* Right: S(eps) parabola */}
        <line x1="210" y1="156" x2="342" y2="156" stroke="#64748B" strokeWidth="1.4" />
        <line x1="276" y1="48" x2="276" y2="162" stroke="#CBD5E1" strokeWidth="1.4" strokeDasharray="3 3" />
        <path d="M 222 60 Q 276 196 330 60" fill="none" stroke="#059669" strokeWidth="2.4" />
        <circle cx="276" cy="128" r="4.5" fill="#DC2626" />
        <text x="276" y="174" fontSize="9.5" fontWeight="700" fill="#0F172A" textAnchor="middle">ε = 0 (δS = 0)</text>
        <text x="220" y="54" fontSize="9.5" fontWeight="700" fill="#059669">S(ε)</text>
      </>
    );
  }

  if (kind === 'vgm-maupertuis-principle') {
    return (
      <>
        <text x="18" y="24" fontSize="11" fontWeight="700" fill="#0F172A">
          Maupertuis Isoenergetic Action W = ∫ √(2m(E−V)) ds
        </text>
        {/* Concentric potential well contours */}
        <ellipse cx="180" cy="108" rx="92" ry="52" fill="#EFF6FF" stroke="#93C5FD" strokeWidth="1.4" strokeDasharray="4 3" />
        <ellipse cx="180" cy="108" rx="56" ry="32" fill="#DBEAFE" stroke="#60A5FA" strokeWidth="1.4" />
        <ellipse cx="180" cy="108" rx="26" ry="15" fill="#BFDBFE" stroke="#2563EB" strokeWidth="1.4" />
        {/* Geodesic bending ray */}
        <path d="M 42 74 Q 175 112 318 148" fill="none" stroke="#DC2626" strokeWidth="2.6" />
        <path d="M 42 74 L 318 74" fill="none" stroke="#94A3B8" strokeWidth="1.4" strokeDasharray="4 3" />
        <circle cx="42" cy="74" r="4.5" fill="#0F172A" />
        <circle cx="318" cy="148" r="4.5" fill="#0F172A" />
        <text x="180" y="112" fontSize="9" fontWeight="700" fill="#1D4ED8" textAnchor="middle">V &lt; 0 (High n)</text>
        <text x="242" y="148" fontSize="9.5" fontWeight="700" fill="#DC2626">ΔW = 0 (H = E)</text>
      </>
    );
  }

  if (kind === 'vgm-jacobis-principle') {
    return (
      <>
        <text x="18" y="24" fontSize="11" fontWeight="700" fill="#0F172A">
          Jacobi–Maupertuis Conformal Metric g_ij^J = 2(E − V) a_ij
        </text>
        {/* Curved mesh lines */}
        <path d="M 40 66 Q 180 46 320 66" fill="none" stroke="#CBD5E1" strokeWidth="1.4" />
        <path d="M 40 104 Q 180 142 320 104" fill="none" stroke="#CBD5E1" strokeWidth="1.4" />
        <path d="M 40 146 Q 180 176 320 146" fill="none" stroke="#CBD5E1" strokeWidth="1.4" />
        <path d="M 110 46 Q 100 108 110 168" fill="none" stroke="#CBD5E1" strokeWidth="1.4" />
        <path d="M 180 46 Q 180 108 180 168" fill="none" stroke="#CBD5E1" strokeWidth="1.4" />
        <path d="M 250 46 Q 260 108 250 168" fill="none" stroke="#CBD5E1" strokeWidth="1.4" />
        {/* Geodesic curves */}
        <path d="M 48 84 Q 180 124 314 90" fill="none" stroke="#2563EB" strokeWidth="2.6" />
        <path d="M 48 122 Q 180 148 314 128" fill="none" stroke="#059669" strokeWidth="2.0" />
        <text x="180" y="102" fontSize="9.5" fontWeight="700" fill="#2563EB" textAnchor="middle">Geodesic: δ ∫ ds_J = 0</text>
        <text x="180" y="176" fontSize="9.5" fill="#475569" textAnchor="middle">Hill Region: V(q) &lt; E</text>
      </>
    );
  }

  if (kind === 'vgm-routhian-reduction') {
    return (
      <>
        <text x="18" y="24" fontSize="11" fontWeight="700" fill="#0F172A">
          Routhian Reduction: L(q, q̇, ψ̇) → R(q, q̇; μ) = ½mq̇² − V_eff
        </text>
        <line x1="44" y1="154" x2="316" y2="154" stroke="#475569" strokeWidth="1.6" />
        <line x1="60" y1="42" x2="60" y2="164" stroke="#475569" strokeWidth="1.6" />
        <path d="M 78 52 C 92 152, 134 152, 298 112" fill="none" stroke="#2563EB" strokeWidth="2.5" />
        {/* Energy line */}
        <line x1="64" y1="110" x2="294" y2="110" stroke="#DC2626" strokeWidth="1.8" strokeDasharray="5 3" />
        <circle cx="122" cy="134" r="4.5" fill="#059669" />
        <text x="122" y="170" fontSize="9.5" fontWeight="700" fill="#059669" textAnchor="middle">q_min(μ)</text>
        <text x="312" y="103" fontSize="9.5" fontWeight="700" fill="#DC2626" textAnchor="end">E = const</text>
        <text x="334" y="74" fontSize="9.5" fontWeight="700" fill="#2563EB" textAnchor="end">V_eff(q) = V(q) + μ²/(2mq²)</text>
      </>
    );
  }

  if (kind === 'vgm-reduced-config-spaces') {
    return (
      <>
        <text x="18" y="24" fontSize="11" fontWeight="700" fill="#0F172A">
          Quotient Bundle Q → Q/G &amp; Mechanical Connection A
        </text>
        {/* Fiber bundle vertical fibers */}
        {[92, 180, 268].map((x, idx) => (
          <g key={x}>
            <line x1={x} y1="48" x2={x} y2="132" stroke="#93C5FD" strokeWidth="2" strokeDasharray="4 3" />
            <circle cx={x} cy="154" r="4" fill="#0F172A" />
            <text x={x} y="44" fontSize="8.5" fill="#2563EB" textAnchor="middle">G_{idx + 1}</text>
          </g>
        ))}
        {/* Horizontal lift */}
        <path d="M 92 88 Q 180 72 268 106" fill="none" stroke="#DC2626" strokeWidth="2.4" />
        {/* Base quotient shape space */}
        <path d="M 52 154 Q 180 144 308 154" fill="none" stroke="#0F172A" strokeWidth="2.4" />
        <Arrow x1={180} y1={108} x2={180} y2={140} color="#64748B" id="vgm-rcs-proj" />
        <text x="180" y="174" fontSize="9.5" fontWeight="700" fill="#0F172A" textAnchor="middle">Reduced Shape Space Q/G</text>
        <text x="236" y="74" fontSize="9" fontWeight="700" fill="#DC2626">Horizontal Lift (A)</text>
      </>
    );
  }

  if (kind === 'vgm-symplectic-geometry') {
    return (
      <>
        <text x="18" y="24" fontSize="11" fontWeight="700" fill="#0F172A">
          Symplectic 2-Form ω = dq ∧ dp Conservation (det F = 1)
        </text>
        <line x1="48" y1="158" x2="322" y2="158" stroke="#475569" strokeWidth="1.5" />
        <line x1="180" y1="42" x2="180" y2="168" stroke="#475569" strokeWidth="1.5" />
        {/* Initial patch */}
        <ellipse cx="116" cy="94" rx="28" ry="22" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2" />
        {/* Sheared symplectic filament */}
        <path
          d="M 218 68 C 246 58, 286 98, 276 132 C 266 154, 224 128, 212 96 Z"
          fill="#DCFCE7"
          stroke="#059669"
          strokeWidth="2.2"
        />
        <Arrow x1={148} y1={94} x2={206} y2={94} color="#0F172A" id="vgm-symp-map" />
        <text x="116" y="98" fontSize="9.5" fontWeight="700" fill="#1D4ED8" textAnchor="middle">Area Ω₀</text>
        <text x="246" y="106" fontSize="9.5" fontWeight="700" fill="#047857" textAnchor="middle">Area = Ω₀</text>
        <text x="177" y="84" fontSize="9" fontWeight="700" fill="#0F172A" textAnchor="middle">Φ_t</text>
      </>
    );
  }

  if (kind === 'vgm-poisson-manifolds') {
    return (
      <>
        <text x="18" y="24" fontSize="11" fontWeight="700" fill="#0F172A">
          Lie–Poisson Sphere ||Π||² = C Foliation &amp; Polhodes
        </text>
        {/* Outer Casimir sphere */}
        <circle cx="178" cy="108" r="56" fill="#EFF6FF" stroke="#2563EB" strokeWidth="2" />
        <ellipse cx="178" cy="108" rx="56" ry="18" fill="none" stroke="#93C5FD" strokeWidth="1.4" strokeDasharray="4 3" />
        {/* Polhode loops */}
        <ellipse cx="178" cy="70" rx="22" ry="8" fill="none" stroke="#059669" strokeWidth="2" />
        <ellipse cx="178" cy="146" rx="22" ry="8" fill="none" stroke="#059669" strokeWidth="2" />
        <path d="M 128 84 Q 178 108 228 132" fill="none" stroke="#DC2626" strokeWidth="1.8" strokeDasharray="3 3" />
        <path d="M 128 132 Q 178 108 228 84" fill="none" stroke="#DC2626" strokeWidth="1.8" strokeDasharray="3 3" />
        <circle cx="178" cy="108" r="3.5" fill="#DC2626" />
        <text x="244" y="88" fontSize="9.5" fontWeight="700" fill="#2563EB">Symplectic Leaf</text>
        <text x="244" y="102" fontSize="9" fill="#475569">||Π||² = Casimir</text>
        <text x="244" y="126" fontSize="9" fontWeight="700" fill="#DC2626">I₂ Saddle</text>
      </>
    );
  }

  if (kind === 'vgm-integrability-action-angle') {
    return (
      <>
        <text x="18" y="24" fontSize="11" fontWeight="700" fill="#0F172A">
          Liouville–Arnold Invariant Torus T² (I₁, I₂; θ₁, θ₂)
        </text>
        <ellipse cx="178" cy="108" rx="98" ry="48" fill="#EFF6FF" stroke="#2563EB" strokeWidth="2.2" />
        <ellipse cx="178" cy="108" rx="40" ry="16" fill="#FFFFFF" stroke="#2563EB" strokeWidth="2" />
        {/* Torus winding curve */}
        <path
          d="M 88 108 C 110 72, 160 66, 200 84 C 242 102, 260 132, 224 146 C 186 156, 130 144, 102 120"
          fill="none"
          stroke="#DC2626"
          strokeWidth="2.2"
        />
        <text x="178" y="52" fontSize="9.5" fontWeight="700" fill="#DC2626" textAnchor="middle">θ̇_k = ω_k(I), İ_k = 0</text>
        <text x="178" y="174" fontSize="9.5" fontWeight="700" fill="#1D4ED8" textAnchor="middle">I_k = (2π)⁻¹ ∮ p·dq</text>
      </>
    );
  }

  if (kind === 'vgm-geometric-phases') {
    return (
      <>
        <text x="18" y="24" fontSize="11" fontWeight="700" fill="#0F172A">
          Spherical Parallel Transport &amp; Hannay Holonomy ΔΦ = −Ω
        </text>
        <circle cx="136" cy="108" r="54" fill="#EFF6FF" stroke="#64748B" strokeWidth="1.6" />
        {/* Latitude cap at theta0 */}
        <ellipse cx="136" cy="80" rx="44" ry="12" fill="#FEF3C7" fillOpacity="0.8" stroke="#D97706" strokeWidth="2" />
        <line x1="136" y1="108" x2="136" y2="52" stroke="#94A3B8" strokeWidth="1.4" strokeDasharray="3 3" />
        <line x1="136" y1="108" x2="180" y2="80" stroke="#475569" strokeWidth="1.4" />
        {/* Rotated vectors */}
        <Arrow x1={96} y1={80} x2={96} y2={58} color="#2563EB" id="vgm-gp-v0" />
        <Arrow x1={96} y1={80} x2={114} y2={66} color="#DC2626" id="vgm-gp-v1" />
        <text x="154" y="96" fontSize="9" fontWeight="700" fill="#0F172A">θ₀</text>
        <text x="206" y="88" fontSize="9.5" fontWeight="700" fill="#D97706">Solid Angle Ω</text>
        <text x="206" y="106" fontSize="9.5" fontWeight="700" fill="#DC2626">ΔΦ = −2π(1−cosθ₀)</text>
      </>
    );
  }

  return (
    <>
      <text x="18" y="24" fontSize="11" fontWeight="700" fill="#0F172A">
        Montgomery Rigid-Body Phase: ΔΦ = 2ET/||L|| − Ω_polhode
      </text>
      <circle cx="122" cy="108" r="52" fill="#EFF6FF" stroke="#2563EB" strokeWidth="2" />
      <ellipse cx="122" cy="76" rx="26" ry="12" fill="#FEE2E2" stroke="#DC2626" strokeWidth="2" />
      <text x="122" y="79" fontSize="8.5" fontWeight="700" fill="#991B1B" textAnchor="middle">Ω_pol</text>
      <Arrow x1={196} y1={108} x2={252} y2={108} color="#0F172A" id="vgm-rb-map" />
      <rect x="260" y="66" width="80" height="84" rx="8" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.6" />
      <line x1="300" y1="142" x2="300" y2="74" stroke="#059669" strokeWidth="2" />
      <path d="M 280 96 A 20 8 0 0 1 320 96" fill="none" stroke="#DC2626" strokeWidth="2.2" />
      <text x="300" y="132" fontSize="9" fontWeight="700" fill="#047857" textAnchor="middle">ΔΦ Twist</text>
      <text x="122" y="174" fontSize="9" fill="#475569" textAnchor="middle">Body Sphere Π(t)</text>
    </>
  );
}

export function VariationalGeometricPracticeSvgContent({
  diagram,
}: {
  diagram: Extract<PracticeQuestion['diagram'], { title: string }>;
}) {
  if (diagram.kind === 'vgm-jacobi-metric-q') {
    return (
      <>
        <ellipse cx="180" cy="102" rx="86" ry="48" fill="#EFF6FF" stroke="#93C5FD" strokeWidth="1.5" strokeDasharray="4 3" />
        <ellipse cx="180" cy="102" rx="44" ry="26" fill="#DBEAFE" stroke="#2563EB" strokeWidth="1.5" />
        <path d="M 38 88 Q 180 124 316 144" fill="none" stroke="#DC2626" strokeWidth="2.6" />
        <text x="180" y="94" fontSize="9.5" fontWeight="700" fill="#1D4ED8" textAnchor="middle">V(q) &lt; 0</text>
        <text x="316" y="162" fontSize="9.5" fontWeight="700" fill="#DC2626" textAnchor="end">Jacobi Geodesic</text>
      </>
    );
  }

  if (diagram.kind === 'vgm-routhian-effective-q') {
    return (
      <>
        <line x1="48" y1="152" x2="318" y2="152" stroke="#475569" strokeWidth="1.6" />
        <line x1="64" y1="40" x2="64" y2="162" stroke="#475569" strokeWidth="1.6" />
        <path d="M 80 48 C 96 150, 146 150, 304 114" fill="none" stroke="#2563EB" strokeWidth="2.5" />
        <circle cx="134" cy="134" r="5" fill="#059669" />
        <line x1="134" y1="134" x2="134" y2="152" stroke="#059669" strokeWidth="1.4" strokeDasharray="3 3" />
        <text x="134" y="168" fontSize="10" fontWeight="700" fill="#059669" textAnchor="middle">r_min = μ²/(mk)</text>
        <text x="334" y="72" fontSize="9.5" fontWeight="700" fill="#2563EB" textAnchor="end">V_eff(r) = −k/r + μ²/(2mr²)</text>
      </>
    );
  }

  return (
    <>
      <circle cx="132" cy="108" r="54" fill="#EFF6FF" stroke="#64748B" strokeWidth="1.6" />
      <ellipse cx="132" cy="80" rx="44" ry="12" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" />
      <line x1="132" y1="108" x2="132" y2="54" stroke="#94A3B8" strokeWidth="1.4" strokeDasharray="3 3" />
      <line x1="132" y1="108" x2="176" y2="80" stroke="#0F172A" strokeWidth="1.6" />
      <text x="154" y="92" fontSize="10" fontWeight="700" fill="#0F172A">θ₀ = 60°</text>
      <text x="206" y="98" fontSize="9.5" fontWeight="700" fill="#DC2626">|ΔΦ| = 2π(1−cosθ₀)</text>
    </>
  );
}
