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

export const ELASTICITY_DIAGRAM_KINDS = new Set<string>([
  'elast-elastic-plastic',
  'elast-stress-strain',
  'elast-normal-stress',
  'elast-shear-stress',
  'elast-longitudinal-strain',
  'elast-lateral-strain',
  'elast-hookes-law',
  'elast-youngs-modulus',
  'elast-bulk-modulus',
  'elast-shear-modulus',
  'elast-poissons-ratio',
  'elast-constants-relations',
  'elast-potential-energy',
  'elast-bending-beams',
  'elast-torsion-cylinders',
  'elast-stability-buckling',
]);

export function ElasticityTopicSvgContent({
  kind,
  w,
  h,
}: {
  kind: TopicDiagramSpec['kind'];
  w: number;
  h: number;
}) {
  if (kind === 'elast-elastic-plastic') {
    return (
      <>
        <line x1="48" y1="162" x2="328" y2="162" stroke="#64748B" strokeWidth="1.6" />
        <line x1="48" y1="24" x2="48" y2="162" stroke="#64748B" strokeWidth="1.6" />
        <rect x="48" y="34" width="60" height="128" fill="#EFF6FF" fillOpacity="0.8" />
        {/* Curve */}
        <path
          d="M 48 162 L 106 72 C 134 52 192 42 238 44 C 272 45 294 64 304 82"
          fill="none"
          stroke="#2563EB"
          strokeWidth="2.6"
        />
        {/* Unloading line */}
        <line x1="186" y1="48" x2="112" y2="162" stroke="#DC2626" strokeWidth="2" strokeDasharray="5 3" />
        <circle cx="106" cy="72" r="4.5" fill="#059669" />
        <circle cx="186" cy="48" r="4.5" fill="#D97706" />
        <circle cx="238" cy="44" r="4.5" fill="#7C3AED" />
        <circle cx="304" cy="82" r="4.5" fill="#DC2626" />
        <text x="26" y="38" fontSize="10" fontWeight="700" fill="#0F172A">σ</text>
        <text x="332" y="166" fontSize="10" fontWeight="700" fill="#0F172A">ε</text>
        <text x="78" y="148" fontSize="9" fontWeight="700" fill="#1D4ED8" textAnchor="middle">Elastic</text>
        <text x="114" y="66" fontSize="9.5" fontWeight="700" fill="#059669">σ_y (Yield)</text>
        <text x="238" y="34" fontSize="9.5" fontWeight="700" fill="#7C3AED" textAnchor="middle">UTS</text>
        <text x="308" y="96" fontSize="9" fontWeight="700" fill="#DC2626">Fracture</text>
        <text x="112" y="178" fontSize="9.5" fontWeight="700" fill="#DC2626" textAnchor="middle">ε_plastic</text>
        <text x={w / 2} y={h - 10} fontSize="9.5" fontWeight="600" fill="#475569" textAnchor="middle">
          Unloading recovers σ/E parallel to initial slope E
        </text>
      </>
    );
  }

  if (kind === 'elast-stress-strain') {
    return (
      <>
        <rect x="34" y="42" width="108" height="22" rx="3" fill="#DBEAFE" stroke="#2563EB" strokeWidth="1.8" />
        <SvgArrow x1={144} y1={53} x2={182} y2={53} color="#2563EB" strokeWidth={2.2} id="ess-f1" />
        <text x="88" y="57" fontSize="9.5" fontWeight="700" fill="#1E40AF" textAnchor="middle">Area A, L₀</text>
        <text x="166" y="43" fontSize="9.5" fontWeight="700" fill="#2563EB">F</text>

        <rect x="34" y="94" width="144" height="36" rx="3" fill="#DCFCE7" stroke="#059669" strokeWidth="1.8" />
        <SvgArrow x1={180} y1={112} x2={228} y2={112} color="#059669" strokeWidth={2.2} id="ess-f2" />
        <text x="106" y="116" fontSize="9.5" fontWeight="700" fill="#065F46" textAnchor="middle">Area 2A, 2L₀</text>
        <text x="206" y="102" fontSize="9.5" fontWeight="700" fill="#059669">2F</text>

        <line x1="252" y1="150" x2="338" y2="150" stroke="#64748B" strokeWidth="1.5" />
        <line x1="252" y1="36" x2="252" y2="150" stroke="#64748B" strokeWidth="1.5" />
        <line x1="252" y1="150" x2="328" y2="48" stroke="#DC2626" strokeWidth="2.6" />
        <circle cx="294" cy="93" r="4.5" fill="#2563EB" />
        <text x="240" y="42" fontSize="9.5" fontWeight="700" fill="#0F172A">σ</text>
        <text x="334" y="164" fontSize="9.5" fontWeight="700" fill="#0F172A">ε</text>
        <text x="296" y="114" fontSize="9.5" fontWeight="700" fill="#DC2626">Same (ε, σ)</text>
        <text x={w / 2} y={h - 14} fontSize="10" fontWeight="700" fill="#1E40AF" textAnchor="middle">
          Stress = F/A &amp; Strain = ΔL/L₀ normalize specimen size
        </text>
      </>
    );
  }

  if (kind === 'elast-normal-stress') {
    return (
      <>
        <text x="100" y="30" fontSize="10" fontWeight="700" fill="#2563EB" textAnchor="middle">Tensile (+σ = F/A)</text>
        <rect x="52" y="54" width="96" height="44" rx="4" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2" />
        <line x1="100" y1="48" x2="100" y2="104" stroke="#1E40AF" strokeWidth="1.8" strokeDasharray="4 3" />
        <SvgArrow x1={52} y1={76} x2={22} y2={76} color="#2563EB" strokeWidth={2.6} id="ens-tl" />
        <SvgArrow x1={148} y1={76} x2={178} y2={76} color="#2563EB" strokeWidth={2.6} id="ens-tr" />
        <text x="18" y="66" fontSize="9.5" fontWeight="700" fill="#2563EB">F</text>
        <text x="172" y="66" fontSize="9.5" fontWeight="700" fill="#2563EB">F</text>

        <text x="266" y="30" fontSize="10" fontWeight="700" fill="#DC2626" textAnchor="middle">Compressive (−σ)</text>
        <rect x="218" y="54" width="96" height="44" rx="4" fill="#FEE2E2" stroke="#DC2626" strokeWidth="2" />
        <SvgArrow x1={190} y1={76} x2={217} y2={76} color="#DC2626" strokeWidth={2.6} id="ens-cl" />
        <SvgArrow x1={342} y1={76} x2={315} y2={76} color="#DC2626" strokeWidth={2.6} id="ens-cr" />

        <rect x="64" y="132" width="232" height="32" rx="4" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="1.5" />
        <line x1="164" y1="132" x2="196" y2="164" stroke="#D97706" strokeWidth="2.2" />
        <text x="180" y="182" fontSize="10" fontWeight="700" fill="#B45309" textAnchor="middle">
          Oblique plane θ=45° carries τ_max = σ/2
        </text>
      </>
    );
  }

  if (kind === 'elast-shear-stress') {
    return (
      <>
        <line x1="60" y1="154" x2="300" y2="154" stroke="#334155" strokeWidth="3" />
        <rect x="116" y="74" width="128" height="80" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" />
        <SvgArrow x1={128} y1={62} x2={236} y2={62} color="#DC2626" strokeWidth={2.8} id="esht-top" />
        <SvgArrow x1={232} y1={166} x2={124} y2={166} color="#2563EB" strokeWidth={2.8} id="esht-bot" />
        <text x="182" y="50" fontSize="10.5" fontWeight="700" fill="#DC2626" textAnchor="middle">
          F_∥ tangent to top area A
        </text>
        <text x="180" y="118" fontSize="11" fontWeight="700" fill="#92400E" textAnchor="middle">
          τ = F_∥ / A
        </text>
        <text x="180" y="186" fontSize="10" fontWeight="700" fill="#2563EB" textAnchor="middle">
          Opposite base reaction −F_∥
        </text>
      </>
    );
  }

  if (kind === 'elast-longitudinal-strain') {
    return (
      <>
        <line x1="56" y1="42" x2="56" y2="162" stroke="#334155" strokeWidth="3" />
        <rect x="56" y="68" width="164" height="44" fill="#F1F5F9" stroke="#64748B" strokeWidth="1.6" strokeDasharray="5 3" />
        <rect x="56" y="72" width="218" height="36" fill="#DBEAFE" fillOpacity="0.82" stroke="#2563EB" strokeWidth="2.2" />
        <SvgArrow x1={276} y1={90} x2={326} y2={90} color="#DC2626" strokeWidth={2.8} id="els-f" />
        <text x="302" y="80" fontSize="10" fontWeight="700" fill="#DC2626">F</text>
        <line x1="56" y1="132" x2="220" y2="132" stroke="#475569" strokeWidth="1.6" />
        <line x1="220" y1="132" x2="274" y2="132" stroke="#059669" strokeWidth="2.6" />
        <line x1="220" y1="62" x2="220" y2="140" stroke="#059669" strokeWidth="1.4" strokeDasharray="3 3" />
        <line x1="274" y1="62" x2="274" y2="140" stroke="#059669" strokeWidth="1.4" strokeDasharray="3 3" />
        <text x="138" y="148" fontSize="10.5" fontWeight="700" fill="#475569" textAnchor="middle">L₀</text>
        <text x="247" y="148" fontSize="10.5" fontWeight="700" fill="#059669" textAnchor="middle">ΔL</text>
        <text x={w / 2} y={h - 14} fontSize="10.5" fontWeight="700" fill="#1E40AF" textAnchor="middle">
          ε_∥ = ΔL / L₀ (dimensionless axial strain)
        </text>
      </>
    );
  }

  if (kind === 'elast-lateral-strain') {
    return (
      <>
        <rect x="64" y="48" width="170" height="86" fill="none" stroke="#94A3B8" strokeWidth="1.8" strokeDasharray="5 4" />
        <rect x="64" y="62" width="224" height="58" fill="#DCFCE7" fillOpacity="0.85" stroke="#059669" strokeWidth="2.2" />
        <SvgArrow x1={150} y1={34} x2={150} y2={60} color="#DC2626" strokeWidth={2.2} id="elats-top" />
        <SvgArrow x1={150} y1={148} x2={150} y2={122} color="#DC2626" strokeWidth={2.2} id="elats-bot" />
        <SvgArrow x1={288} y1={91} x2={332} y2={91} color="#2563EB" strokeWidth={2.6} id="elats-pull" />
        <text x="158" y="44" fontSize="9.5" fontWeight="700" fill="#DC2626">Δw &lt; 0</text>
        <text x="308" y="80" fontSize="10" fontWeight="700" fill="#2563EB">ε_∥ &gt; 0</text>
        <text x="28" y="94" fontSize="10" fontWeight="700" fill="#475569">w₀</text>
        <text x={w / 2} y={h - 16} fontSize="10" fontWeight="700" fill="#065F46" textAnchor="middle">
          Lateral ε_⊥ = Δw/w₀ opposes axial stretch; ΔV/V₀ = ε_∥ + 2ε_⊥
        </text>
      </>
    );
  }

  if (kind === 'elast-hookes-law') {
    return (
      <>
        <line x1="42" y1="152" x2="178" y2="152" stroke="#64748B" strokeWidth="1.5" />
        <line x1="42" y1="32" x2="42" y2="152" stroke="#64748B" strokeWidth="1.5" />
        <line x1="42" y1="152" x2="150" y2="54" stroke="#2563EB" strokeWidth="2.8" />
        <path d="M 150 54 Q 166 44 176 46" fill="none" stroke="#94A3B8" strokeWidth="2" strokeDasharray="4 3" />
        <circle cx="150" cy="54" r="4" fill="#DC2626" />
        <text x="28" y="40" fontSize="10" fontWeight="700" fill="#0F172A">σ</text>
        <text x="174" y="166" fontSize="10" fontWeight="700" fill="#0F172A">ε</text>
        <text x="108" y="88" fontSize="10" fontWeight="700" fill="#2563EB" textAnchor="end">σ = Eε</text>
        <text x="148" y="38" fontSize="9" fontWeight="700" fill="#DC2626" textAnchor="middle">Prop. limit</text>

        <line x1="208" y1="54" x2="208" y2="136" stroke="#334155" strokeWidth="3" />
        <path
          d="M 208 95 L 222 83 L 234 107 L 246 83 L 258 107 L 270 83 L 282 95 L 302 95"
          fill="none"
          stroke="#059669"
          strokeWidth="2.3"
        />
        <SvgArrow x1={302} y1={95} x2={342} y2={95} color="#DC2626" strokeWidth={2.5} id="ehook-f" />
        <text x="275" y="132" fontSize="10" fontWeight="700" fill="#059669" textAnchor="middle">
          k_eff = E A / L₀
        </text>
        <text x={w / 2} y={h - 10} fontSize="10" fontWeight="700" fill="#1E40AF" textAnchor="middle">
          Uniform bar acts as linear Hookean spring inside proportional limit
        </text>
      </>
    );
  }

  if (kind === 'elast-youngs-modulus') {
    return (
      <>
        <line x1="54" y1="162" x2="320" y2="162" stroke="#64748B" strokeWidth="1.6" />
        <line x1="54" y1="26" x2="54" y2="162" stroke="#64748B" strokeWidth="1.6" />
        <line x1="54" y1="162" x2="134" y2="34" stroke="#2563EB" strokeWidth="2.8" />
        <line x1="54" y1="162" x2="238" y2="54" stroke="#059669" strokeWidth="2.6" />
        <line x1="54" y1="162" x2="310" y2="108" stroke="#D97706" strokeWidth="2.5" />
        <text x="140" y="42" fontSize="10" fontWeight="700" fill="#2563EB">Steel (E ≈ 200 GPa)</text>
        <text x="242" y="58" fontSize="10" fontWeight="700" fill="#059669">Aluminum (70 GPa)</text>
        <text x="256" y="128" fontSize="10" fontWeight="700" fill="#B45309">Bone / Concrete (~25 GPa)</text>
        <text x="34" y="34" fontSize="10" fontWeight="700" fill="#0F172A">σ</text>
        <text x="326" y="166" fontSize="10" fontWeight="700" fill="#0F172A">ε</text>
        <text x={w / 2} y={h - 12} fontSize="10" fontWeight="700" fill="#334155" textAnchor="middle">
          Slope E = σ / ε measures intrinsic axial stiffness
        </text>
      </>
    );
  }

  if (kind === 'elast-bulk-modulus') {
    return (
      <>
        <rect x="116" y="46" width="128" height="96" rx="4" fill="none" stroke="#94A3B8" strokeWidth="1.6" strokeDasharray="5 4" />
        <rect x="134" y="60" width="92" height="68" rx="4" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2.2" />
        <SvgArrow x1={76} y1={94} x2={130} y2={94} color="#DC2626" strokeWidth={2.5} id="ebm-l" />
        <SvgArrow x1={284} y1={94} x2={230} y2={94} color="#DC2626" strokeWidth={2.5} id="ebm-r" />
        <SvgArrow x1={180} y1={16} x2={180} y2={56} color="#DC2626" strokeWidth={2.5} id="ebm-t" />
        <SvgArrow x1={180} y1={172} x2={180} y2={132} color="#DC2626" strokeWidth={2.5} id="ebm-b" />
        <text x="180" y="98" fontSize="11" fontWeight="700" fill="#1E40AF" textAnchor="middle">V₀ − |ΔV|</text>
        <text x="72" y="84" fontSize="10" fontWeight="700" fill="#DC2626">ΔP</text>
        <text x="278" y="84" fontSize="10" fontWeight="700" fill="#DC2626">ΔP</text>
        <text x={w / 2} y={h - 12} fontSize="10" fontWeight="700" fill="#0F172A" textAnchor="middle">
          K = −ΔP / (ΔV/V₀),   compressibility β = 1/K
        </text>
      </>
    );
  }

  if (kind === 'elast-shear-modulus') {
    return (
      <>
        <line x1="68" y1="154" x2="296" y2="154" stroke="#334155" strokeWidth="3" />
        <rect x="116" y="62" width="112" height="92" fill="none" stroke="#94A3B8" strokeWidth="1.6" strokeDasharray="5 4" />
        <polygon points="116,154 228,154 268,62 156,62" fill="#FEF3C7" fillOpacity="0.88" stroke="#D97706" strokeWidth="2.2" />
        <SvgArrow x1={166} y1={48} x2={264} y2={48} color="#DC2626" strokeWidth={2.5} id="esgm-f" />
        <line x1="116" y1="42" x2="156" y2="42" stroke="#2563EB" strokeWidth="2" />
        <text x="136" y="34" fontSize="10" fontWeight="700" fill="#2563EB" textAnchor="middle">Δx</text>
        <text x="216" y="38" fontSize="10" fontWeight="700" fill="#DC2626">F_∥</text>
        <text x="134" y="106" fontSize="10.5" fontWeight="700" fill="#B45309">γ</text>
        <text x="96" y="112" fontSize="10" fontWeight="700" fill="#475569">h</text>
        <text x={w / 2} y={h - 14} fontSize="10" fontWeight="700" fill="#92400E" textAnchor="middle">
          Shear modulus G = τ / γ,  γ ≈ Δx / h
        </text>
      </>
    );
  }

  if (kind === 'elast-poissons-ratio') {
    return (
      <>
        <text x="68" y="30" fontSize="10" fontWeight="700" fill="#475569" textAnchor="middle">Cork (ν ≈ 0)</text>
        <rect x="44" y="44" width="48" height="106" rx="3" fill="#F1F5F9" stroke="#64748B" strokeWidth="1.8" />
        <text x="68" y="102" fontSize="9.5" fontWeight="700" fill="#334155" textAnchor="middle">Δw ≈ 0</text>

        <text x="180" y="30" fontSize="10" fontWeight="700" fill="#2563EB" textAnchor="middle">Steel (ν ≈ 0.3)</text>
        <rect x="156" y="44" width="48" height="90" fill="none" stroke="#94A3B8" strokeDasharray="4 3" />
        <rect x="162" y="44" width="36" height="114" rx="3" fill="#DBEAFE" stroke="#2563EB" strokeWidth="1.8" />
        <text x="180" y="102" fontSize="9.5" fontWeight="700" fill="#1E40AF" textAnchor="middle">−0.3 ε_∥</text>

        <text x="292" y="30" fontSize="10" fontWeight="700" fill="#059669" textAnchor="middle">Rubber (ν ≈ 0.5)</text>
        <rect x="268" y="44" width="48" height="90" fill="none" stroke="#94A3B8" strokeDasharray="4 3" />
        <rect x="277" y="44" width="30" height="122" rx="3" fill="#DCFCE7" stroke="#059669" strokeWidth="1.8" />
        <text x="292" y="104" fontSize="9.5" fontWeight="700" fill="#065F46" textAnchor="middle">ΔV ≈ 0</text>

        <text x={w / 2} y={h - 12} fontSize="10" fontWeight="700" fill="#0F172A" textAnchor="middle">
          ν = −ε_⊥ / ε_∥,   −1 &lt; ν &lt; 0.5 for stable isotropic solids
        </text>
      </>
    );
  }

  if (kind === 'elast-constants-relations') {
    return (
      <>
        <line x1="56" y1="158" x2="316" y2="158" stroke="#64748B" strokeWidth="1.6" />
        <line x1="56" y1="24" x2="56" y2="158" stroke="#64748B" strokeWidth="1.6" />
        {/* K/E rises as 1/(3(1-2nu)) */}
        <path d="M 56 140 Q 210 132 272 28" fill="none" stroke="#DC2626" strokeWidth="2.6" />
        {/* G/E drops slightly from 0.5 to 0.33 */}
        <path d="M 56 131 Q 180 136 296 141" fill="none" stroke="#2563EB" strokeWidth="2.6" />
        <line x1="296" y1="26" x2="296" y2="158" stroke="#94A3B8" strokeWidth="1.4" strokeDasharray="4 3" />
        <text x="282" y="38" fontSize="9.5" fontWeight="700" fill="#DC2626" textAnchor="end">K/E → ∞ (ν→0.5)</text>
        <text x="176" y="124" fontSize="9.5" fontWeight="700" fill="#2563EB">G/E = 1/[2(1+ν)]</text>
        <text x="296" y="172" fontSize="9.5" fontWeight="700" fill="#475569" textAnchor="middle">0.5</text>
        <text x="56" y="172" fontSize="9.5" fill="#475569" textAnchor="middle">0</text>
        <text x={w / 2} y={h - 10} fontSize="10" fontWeight="700" fill="#0F172A" textAnchor="middle">
          9/E = 3/G + 1/K  (only 2 independent constants)
        </text>
      </>
    );
  }

  if (kind === 'elast-potential-energy') {
    return (
      <>
        <line x1="58" y1="154" x2="312" y2="154" stroke="#64748B" strokeWidth="1.6" />
        <line x1="58" y1="28" x2="58" y2="154" stroke="#64748B" strokeWidth="1.6" />
        <polygon points="58,154 268,154 268,46" fill="#DBEAFE" fillOpacity="0.88" />
        <line x1="58" y1="154" x2="268" y2="46" stroke="#2563EB" strokeWidth="2.8" />
        <line x1="268" y1="46" x2="268" y2="154" stroke="#1D4ED8" strokeWidth="1.5" strokeDasharray="4 3" />
        <text x="38" y="38" fontSize="10.5" fontWeight="700" fill="#0F172A">σ</text>
        <text x="316" y="158" fontSize="10.5" fontWeight="700" fill="#0F172A">ε</text>
        <text x="268" y="169" fontSize="10" fontWeight="700" fill="#1D4ED8" textAnchor="middle">ε_final</text>
        <text x="192" y="128" fontSize="11" fontWeight="700" fill="#1E40AF" textAnchor="middle">
          u = ½ σ ε = σ² / (2E)
        </text>
        <text x={w / 2} y={h - 12} fontSize="10" fontWeight="600" fill="#475569" textAnchor="middle">
          Area under σ–ε equals stored elastic energy per unit volume
        </text>
      </>
    );
  }

  if (kind === 'elast-bending-beams') {
    return (
      <>
        <polygon points="44,116 34,136 54,136" fill="#334155" />
        <polygon points="316,116 306,136 326,136" fill="#334155" />
        {/* Bent beam */}
        <path
          d="M 44 96 Q 180 124 316 96 L 316 116 Q 180 144 44 116 Z"
          fill="#DBEAFE"
          stroke="#2563EB"
          strokeWidth="2"
        />
        <path d="M 44 106 Q 180 134 316 106" fill="none" stroke="#475569" strokeWidth="1.6" strokeDasharray="5 3" />
        <SvgArrow x1={180} y1={40} x2={180} y2={104} color="#DC2626" strokeWidth={2.8} id="ebb-p" />
        <text x="188" y="54" fontSize="10.5" fontWeight="700" fill="#DC2626">Load P</text>
        <text x="180" y="92" fontSize="9.5" fontWeight="700" fill="#DC2626" textAnchor="middle">Compression top (−σ)</text>
        <text x="180" y="154" fontSize="9.5" fontWeight="700" fill="#059669" textAnchor="middle">Tension bottom (+σ)</text>
        <text x={w / 2} y={h - 14} fontSize="10" fontWeight="700" fill="#1E40AF" textAnchor="middle">
          Neutral axis (σ = 0);  σ(y) = −My / I
        </text>
      </>
    );
  }

  if (kind === 'elast-torsion-cylinders') {
    return (
      <>
        <line x1="48" y1="48" x2="48" y2="148" stroke="#334155" strokeWidth="4" />
        <rect x="48" y="64" width="212" height="68" fill="#EFF6FF" stroke="#2563EB" strokeWidth="2" />
        <ellipse cx="260" cy="98" rx="18" ry="34" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="2.2" />
        <line x1="48" y1="98" x2="260" y2="98" stroke="#64748B" strokeWidth="1.2" strokeDasharray="4 4" />
        {/* Helical twisted line */}
        <path d="M 48 64 Q 154 68 258 112" fill="none" stroke="#DC2626" strokeWidth="2.4" />
        <line x1="260" y1="98" x2="260" y2="64" stroke="#94A3B8" strokeWidth="1.4" strokeDasharray="3 3" />
        <line x1="260" y1="98" x2="275" y2="114" stroke="#DC2626" strokeWidth="2" />
        <text x="284" y="102" fontSize="10.5" fontWeight="700" fill="#DC2626">φ</text>
        <path d="M 284 74 A 24 24 0 0 1 284 126" fill="none" stroke="#059669" strokeWidth="2.4" />
        <text x="314" y="102" fontSize="10.5" fontWeight="700" fill="#059669">T</text>
        <text x={w / 2} y={h - 16} fontSize="10" fontWeight="700" fill="#1E40AF" textAnchor="middle">
          φ = TL / (GJ),   τ(r) = Tr / J,   J = πR⁴ / 2
        </text>
      </>
    );
  }

  // elast-stability-buckling
  return (
    <>
      <line x1="44" y1="168" x2="316" y2="168" stroke="#64748B" strokeWidth="2" />
      <text x="90" y="28" fontSize="10" fontWeight="700" fill="#059669" textAnchor="middle">P &lt; P_cr (Stable)</text>
      <line x1="90" y1="54" x2="90" y2="168" stroke="#059669" strokeWidth="5" strokeLinecap="round" />
      <SvgArrow x1={90} y1={32} x2={90} y2={52} color="#059669" strokeWidth={2.5} id="esb-s" />

      <text x="242" y="28" fontSize="10" fontWeight="700" fill="#DC2626" textAnchor="middle">P ≥ P_cr (Buckled)</text>
      <line x1="242" y1="54" x2="242" y2="168" stroke="#CBD5E1" strokeWidth="1.5" strokeDasharray="4 4" />
      <path d="M 242 54 Q 290 111 242 168" fill="none" stroke="#DC2626" strokeWidth="5" strokeLinecap="round" />
      <SvgArrow x1={242} y1={32} x2={242} y2={52} color="#DC2626" strokeWidth={2.5} id="esb-b" />
      <text x={w / 2} y={h - 14} fontSize="10" fontWeight="700" fill="#0F172A" textAnchor="middle">
        Euler Buckling: P_cr = π² E I_min / (K L)²
      </text>
    </>
  );
}

export function ElasticityPracticeSvgContent({ diagram }: { diagram: PracticeQuestion['diagram'] }) {
  if (!diagram || !('title' in diagram)) return null;

  if (diagram.kind === 'elasticity-tensile-poisson') {
    return (
      <>
        <line x1="36" y1="46" x2="36" y2="146" stroke="#334155" strokeWidth="3.5" />
        <rect x="36" y="72" width="160" height="48" fill="none" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="4 3" />
        <rect x="36" y="76" width="194" height="40" fill="#DBEAFE" fillOpacity="0.88" stroke="#2563EB" strokeWidth="2.2" />
        <SvgArrow x1={230} y1={96} x2={288} y2={96} color="#DC2626" strokeWidth={2.8} id="epq-tp" />
        <text x="260" y="84" fontSize="10" fontWeight="700" fill="#DC2626" textAnchor="middle">F = 40 kN</text>
        <text x="116" y="100" fontSize="10" fontWeight="700" fill="#1E40AF" textAnchor="middle">L₀ = 2.0 m, 20×20 mm</text>
        <text x="160" y="164" fontSize="9.5" fontWeight="700" fill="#334155" textAnchor="middle">
          E = 200 GPa, ν = 0.30
        </text>
      </>
    );
  }

  if (diagram.kind === 'elasticity-beam-bending') {
    return (
      <>
        <polygon points="36,112 28,128 44,128" fill="#334155" />
        <polygon points="284,112 276,128 292,128" fill="#334155" />
        <path
          d="M 36 96 Q 160 118 284 96 L 284 112 Q 160 134 36 112 Z"
          fill="#DBEAFE"
          stroke="#2563EB"
          strokeWidth="2"
        />
        <SvgArrow x1={160} y1={34} x2={160} y2={98} color="#DC2626" strokeWidth={2.8} id="epq-bb" />
        <text x="168" y="48" fontSize="10" fontWeight="700" fill="#DC2626">P = 1200 N</text>
        <text x="160" y="152" fontSize="9.5" fontWeight="700" fill="#1E40AF" textAnchor="middle">
          L = 4.0 m, b = h = 10 cm, E = 12 GPa
        </text>
      </>
    );
  }

  // elasticity-column-buckling
  return (
    <>
      <line x1="28" y1="150" x2="292" y2="150" stroke="#64748B" strokeWidth="2" />
      <path d="M 94 46 Q 124 98 94 150" fill="none" stroke="#2563EB" strokeWidth="4" />
      <circle cx="94" cy="46" r="4.5" fill="#1E40AF" />
      <circle cx="94" cy="150" r="4.5" fill="#1E40AF" />
      <text x="94" y="168" fontSize="9.5" fontWeight="700" fill="#1E40AF" textAnchor="middle">Pinned (K=1.0, 25 kN)</text>

      <rect x="208" y="42" width="28" height="6" fill="#334155" />
      <rect x="208" y="146" width="28" height="6" fill="#334155" />
      <path d="M 222 48 C 222 76 248 76 248 98 C 248 120 222 120 222 146" fill="none" stroke="#DC2626" strokeWidth="4" />
      <text x="222" y="168" fontSize="9.5" fontWeight="700" fill="#DC2626" textAnchor="middle">Fixed-Fixed (K=0.5)</text>
    </>
  );
}
