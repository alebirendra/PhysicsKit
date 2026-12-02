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

export const GRAVITATION_DIAGRAM_KINDS = new Set<string>([
  'grav-universal-law',
  'grav-field-lines',
  'grav-potential-well',
  'grav-potential-energy',
  'grav-continuous-dist',
  'grav-spherical-bodies',
  'grav-shell-theorem',
  'grav-gauss-law',
  'grav-poisson-eq',
  'grav-laplace-eq',
  'grav-self-energy',
  'grav-binding-energy',
]);

export function GravitationTopicSvgContent({
  kind,
  w,
  h,
}: {
  kind: TopicDiagramSpec['kind'];
  w: number;
  h: number;
}) {
  if (kind === 'grav-universal-law') {
    return (
      <>
        <circle cx="95" cy="96" r="26" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2.4" />
        <text x="95" y="100" fontSize="11" fontWeight="700" fill="#1E40AF" textAnchor="middle">m₁</text>
        <circle cx="290" cy="96" r="18" fill="#FEE2E2" stroke="#DC2626" strokeWidth="2.4" />
        <text x="290" y="100" fontSize="11" fontWeight="700" fill="#991B1B" textAnchor="middle">m₂</text>
        <line x1="95" y1="142" x2="290" y2="142" stroke="#64748B" strokeWidth="1.5" strokeDasharray="4 3" />
        <text x="192" y="156" fontSize="10.5" fontWeight="700" fill="#334155" textAnchor="middle">r</text>
        <SvgArrow x1={122} y1={96} x2={166} y2={96} color="#059669" strokeWidth={2.8} id="gv-f21" />
        <SvgArrow x1={270} y1={96} x2={226} y2={96} color="#059669" strokeWidth={2.8} id="gv-f12" />
        <text x="150" y="82" fontSize="10" fontWeight="700" fill="#059669" textAnchor="middle">F₂₁</text>
        <text x="242" y="82" fontSize="10" fontWeight="700" fill="#059669" textAnchor="middle">F₁₂</text>
        <text x="192" y="34" fontSize="11" fontWeight="700" fill="#0F172A" textAnchor="middle">
          |F₁₂| = |F₂₁| = G m₁ m₂ / r²
        </text>
      </>
    );
  }

  if (kind === 'grav-field-lines') {
    const cx = w * 0.5;
    const cy = h * 0.52;
    const angles = [0, 45, 90, 135, 180, 225, 270, 315];
    return (
      <>
        <circle cx={cx} cy={cy} r="22" fill="#1E40AF" />
        <text x={cx} y={cy + 4} fontSize="11" fontWeight="700" fill="#FFFFFF" textAnchor="middle">M</text>
        {angles.map((deg, idx) => {
          const rad = (deg * Math.PI) / 180;
          const x1 = cx + Math.cos(rad) * 82;
          const y1 = cy + Math.sin(rad) * 82;
          const x2 = cx + Math.cos(rad) * 32;
          const y2 = cy + Math.sin(rad) * 32;
          return <SvgArrow key={deg} x1={x1} y1={y1} x2={x2} y2={y2} color="#2563EB" strokeWidth={2.2} id={`gv-fl-${idx}`} />;
        })}
        <text x={w * 0.5} y="24" fontSize="10.5" fontWeight="700" fill="#0F172A" textAnchor="middle">
          g(r) = −(GM/r²) r̂ (Converging Inward)
        </text>
      </>
    );
  }

  if (kind === 'grav-potential-well') {
    return (
      <>
        <line x1="48" y1="42" x2="340" y2="42" stroke="#64748B" strokeWidth="1.6" strokeDasharray="4 3" />
        <text x="342" y="46" fontSize="9.5" fontWeight="700" fill="#475569">Φ = 0</text>
        <line x1="194" y1="26" x2="194" y2="178" stroke="#94A3B8" strokeWidth="1.5" />
        <path
          d="M 52 54 Q 145 58 176 168 M 336 54 Q 243 58 212 168"
          fill="none"
          stroke="#2563EB"
          strokeWidth="3"
        />
        <circle cx="194" cy="128" r="14" fill="#DBEAFE" stroke="#1E40AF" strokeWidth="2" />
        <text x="194" y="132" fontSize="10" fontWeight="700" fill="#1E40AF" textAnchor="middle">M</text>
        <text x="194" y="24" fontSize="10.5" fontWeight="700" fill="#1E40AF" textAnchor="middle">
          Potential Well Φ(r) = −GM / r
        </text>
        <text x="275" y="122" fontSize="9.5" fontWeight="700" fill="#DC2626">g = −∇Φ</text>
      </>
    );
  }

  if (kind === 'grav-potential-energy') {
    return (
      <>
        <line x1="42" y1="60" x2="230" y2="60" stroke="#64748B" strokeWidth="1.6" strokeDasharray="4 3" />
        <text x="234" y="64" fontSize="9.5" fontWeight="700" fill="#475569">E = 0 (Escape)</text>
        <path d="M 60 174 Q 90 88 225 66" fill="none" stroke="#2563EB" strokeWidth="3" />
        <text x="172" y="96" fontSize="10" fontWeight="700" fill="#2563EB">U(r) = −GMm/r</text>
        <line x1="56" y1="112" x2="215" y2="112" stroke="#059669" strokeWidth="2.4" />
        <text x="135" y="106" fontSize="9.5" fontWeight="700" fill="#059669" textAnchor="middle">
          Bound Circular E = −GMm/(2r) &lt; 0
        </text>
        <rect x="260" y="74" width="22" height="86" fill="#DBEAFE" stroke="#2563EB" strokeWidth="1.5" />
        <rect x="292" y="117" width="22" height="43" fill="#DCFCE7" stroke="#059669" strokeWidth="1.5" />
        <text x="271" y="174" fontSize="9" fontWeight="700" fill="#1E40AF" textAnchor="middle">U</text>
        <text x="303" y="174" fontSize="9" fontWeight="700" fill="#059669" textAnchor="middle">K=−U/2</text>
      </>
    );
  }

  if (kind === 'grav-continuous-dist') {
    return (
      <>
        <ellipse cx="96" cy="96" rx="22" ry="56" fill="none" stroke="#2563EB" strokeWidth="4" />
        <circle cx="96" cy="40" r="5" fill="#DC2626" />
        <circle cx="96" cy="152" r="5" fill="#DC2626" />
        <text x="72" y="38" fontSize="9.5" fontWeight="700" fill="#DC2626">dm</text>
        <text x="72" y="156" fontSize="9.5" fontWeight="700" fill="#DC2626">dm</text>
        <line x1="40" y1="96" x2="328" y2="96" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="4 3" />
        <circle cx="242" cy="96" r="5.5" fill="#0F172A" />
        <SvgArrow x1={242} y1={96} x2={182} y2={72} color="#D97706" strokeWidth={2} dashed id="gv-dg1" />
        <SvgArrow x1={242} y1={96} x2={182} y2={120} color="#D97706" strokeWidth={2} dashed id="gv-dg2" />
        <SvgArrow x1={242} y1={96} x2={156} y2={96} color="#059669" strokeWidth={3} id="gv-gnet" />
        <text x="200" y="88" fontSize="10" fontWeight="700" fill="#059669">g_z = ∫ dg cosθ</text>
        <text x="242" y="114" fontSize="10" fontWeight="700" fill="#0F172A" textAnchor="middle">P(z)</text>
      </>
    );
  }

  if (kind === 'grav-spherical-bodies') {
    return (
      <>
        <line x1="56" y1="158" x2="334" y2="158" stroke="#334155" strokeWidth="1.8" />
        <line x1="56" y1="36" x2="56" y2="158" stroke="#334155" strokeWidth="1.8" />
        <line x1="160" y1="42" x2="160" y2="158" stroke="#94A3B8" strokeWidth="1.4" strokeDasharray="4 3" />
        <polyline points="56,158 160,52" fill="none" stroke="#2563EB" strokeWidth="3.2" />
        <path d="M 160 52 Q 210 124 328 148" fill="none" stroke="#DC2626" strokeWidth="3.2" />
        <circle cx="160" cy="52" r="4.5" fill="#0F172A" />
        <text x="160" y="174" fontSize="10" fontWeight="700" fill="#334155" textAnchor="middle">r = R</text>
        <text x="102" y="92" fontSize="10" fontWeight="700" fill="#2563EB">g ∝ r</text>
        <text x="245" y="102" fontSize="10" fontWeight="700" fill="#DC2626">g ∝ 1/r²</text>
        <text x="48" y="34" fontSize="10" fontWeight="700" fill="#0F172A">g(r)</text>
      </>
    );
  }

  if (kind === 'grav-shell-theorem') {
    return (
      <>
        <circle cx="194" cy="96" r="64" fill="none" stroke="#2563EB" strokeWidth="7" strokeOpacity="0.82" />
        <circle cx="168" cy="96" r="4.5" fill="#0F172A" />
        <polygon points="168,96 135,70 135,122" fill="rgba(220,38,38,0.16)" stroke="#DC2626" strokeWidth="1.4" />
        <polygon points="168,96 254,56 254,136" fill="rgba(5,150,105,0.16)" stroke="#059669" strokeWidth="1.4" />
        <text x="168" y="84" fontSize="9.5" fontWeight="700" fill="#0F172A" textAnchor="middle">P</text>
        <text x="112" y="99" fontSize="9.5" fontWeight="700" fill="#DC2626" textAnchor="end">dm₁</text>
        <text x="266" y="99" fontSize="9.5" fontWeight="700" fill="#059669">dm₂</text>
        <text x="194" y="180" fontSize="10" fontWeight="700" fill="#1E40AF" textAnchor="middle">
          dm₁/r₁² = dm₂/r₂² ⇒ g_inside = 0
        </text>
      </>
    );
  }

  if (kind === 'grav-gauss-law') {
    return (
      <>
        <circle cx="194" cy="96" r="56" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2.2" />
        <circle cx="194" cy="96" r="36" fill="rgba(217,119,6,0.14)" stroke="#D97706" strokeWidth="2.4" strokeDasharray="5 4" />
        <SvgArrow x1={230} y1={96} x2={208} y2={96} color="#DC2626" strokeWidth={2.4} id="gv-gl1" />
        <SvgArrow x1={158} y1={96} x2={180} y2={96} color="#DC2626" strokeWidth={2.4} id="gv-gl2" />
        <SvgArrow x1={194} y1={60} x2={194} y2={82} color="#DC2626" strokeWidth={2.4} id="gv-gl3" />
        <SvgArrow x1={194} y1={132} x2={194} y2={110} color="#DC2626" strokeWidth={2.4} id="gv-gl4" />
        <text x="266" y="76" fontSize="10" fontWeight="700" fill="#D97706">Gaussian S(r)</text>
        <text x="194" y="174" fontSize="10" fontWeight="700" fill="#0F172A" textAnchor="middle">
          ∮ g · dA = −4πG M_enc
        </text>
      </>
    );
  }

  if (kind === 'grav-poisson-eq') {
    return (
      <>
        <rect x="64" y="42" width="110" height="114" rx="8" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.8" />
        <text x="119" y="60" fontSize="10" fontWeight="700" fill="#B45309" textAnchor="middle">ρ &gt; 0 (Matter)</text>
        <text x="119" y="144" fontSize="9.5" fontWeight="700" fill="#B45309" textAnchor="middle">∇²Φ = 4πGρ</text>
        <rect x="200" y="42" width="114" height="114" rx="8" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="1.8" />
        <text x="257" y="60" fontSize="10" fontWeight="700" fill="#475569" textAnchor="middle">ρ = 0 (Vacuum)</text>
        <text x="257" y="144" fontSize="9.5" fontWeight="700" fill="#475569" textAnchor="middle">∇²Φ = 0</text>
        <path d="M 74 114 Q 119 138 164 110 Q 220 74 304 68" fill="none" stroke="#2563EB" strokeWidth="3" />
      </>
    );
  }

  if (kind === 'grav-laplace-eq') {
    return (
      <>
        <circle cx="120" cy="96" r="34" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2.4" />
        <text x="120" y="100" fontSize="10" fontWeight="700" fill="#1E40AF" textAnchor="middle">ρ &gt; 0</text>
        <circle cx="258" cy="96" r="34" fill="none" stroke="#64748B" strokeWidth="2.2" strokeDasharray="5 4" />
        <circle cx="258" cy="96" r="4" fill="#0F172A" />
        <text x="258" y="84" fontSize="9.5" fontWeight="700" fill="#0F172A" textAnchor="middle">Φ(P) = Φ_avg</text>
        <text x="258" y="154" fontSize="10" fontWeight="700" fill="#334155" textAnchor="middle">
          ∇²Φ = 0 ⇒ No Empty-Space Minima
        </text>
      </>
    );
  }

  if (kind === 'grav-self-energy') {
    return (
      <>
        <circle cx="152" cy="98" r="36" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2.2" />
        <circle cx="152" cy="98" r="52" fill="none" stroke="#DC2626" strokeWidth="3.5" strokeDasharray="6 4" />
        <text x="152" y="102" fontSize="10.5" fontWeight="700" fill="#1E40AF" textAnchor="middle">M(r)</text>
        <text x="216" y="72" fontSize="10" fontWeight="700" fill="#DC2626">shell dm</text>
        <SvgArrow x1={274} y1={98} x2={212} y2={98} color="#DC2626" strokeWidth={2.4} id="gv-se1" />
        <text x="245" y="120" fontSize="9.5" fontWeight="700" fill="#334155">dU = −GM(r)dm/r</text>
        <text x="194" y="176" fontSize="10" fontWeight="700" fill="#0F172A" textAnchor="middle">
          U_uniform = −3GM² / (5R)
        </text>
      </>
    );
  }

  // grav-binding-energy
  return (
    <>
      <circle cx="96" cy="96" r="36" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2.4" />
      <text x="96" y="100" fontSize="10" fontWeight="700" fill="#1E40AF" textAnchor="middle">Bound M, R</text>
      <SvgArrow x1={146} y1={96} x2={216} y2={96} color="#059669" strokeWidth={2.8} id="gv-be1" />
      <text x="181" y="84" fontSize="10" fontWeight="700" fill="#059669" textAnchor="middle">+E_b</text>
      <circle cx="256" cy="64" r="6" fill="#64748B" />
      <circle cx="298" cy="76" r="6" fill="#64748B" />
      <circle cx="272" cy="116" r="6" fill="#64748B" />
      <circle cx="318" cy="118" r="6" fill="#64748B" />
      <text x="285" y="148" fontSize="9.5" fontWeight="700" fill="#475569" textAnchor="middle">Dispersed (U = 0)</text>
      <text x="194" y="176" fontSize="10" fontWeight="700" fill="#0F172A" textAnchor="middle">
        E_b = −U_self = k_g GM² / R
      </text>
    </>
  );
}

export function GravitationPracticeSvgContent({ diagram }: { diagram: PracticeQuestion['diagram'] }) {
  if (!diagram || !('title' in diagram)) return null;

  if (diagram.kind === 'grav-inverse-square-pair') {
    return (
      <>
        <line x1="28" y1="138" x2="292" y2="138" stroke="#64748B" strokeWidth="1.6" />
        <line x1="160" y1="26" x2="160" y2="158" stroke="#94A3B8" strokeWidth="1.4" strokeDasharray="4 3" />
        <circle cx="80" cy="138" r="10" fill="#2563EB" />
        <circle cx="240" cy="138" r="10" fill="#2563EB" />
        <circle cx="160" cy="58" r="5" fill="#DC2626" />
        <line x1="80" y1="138" x2="160" y2="58" stroke="#059669" strokeWidth="2" strokeDasharray="4 3" />
        <line x1="240" y1="138" x2="160" y2="58" stroke="#059669" strokeWidth="2" strokeDasharray="4 3" />
        <text x="80" y="160" fontSize="9.5" fontWeight="700" fill="#1E40AF" textAnchor="middle">M at x = −d</text>
        <text x="240" y="160" fontSize="9.5" fontWeight="700" fill="#1E40AF" textAnchor="middle">M at x = +d</text>
        <text x="174" y="54" fontSize="10" fontWeight="700" fill="#DC2626">P (0, d)</text>
        <text x="108" y="92" fontSize="9.5" fontWeight="700" fill="#059669">r = √2 d</text>
      </>
    );
  }

  if (diagram.kind === 'grav-shell-gauss-profile') {
    return (
      <>
        <circle cx="160" cy="90" r="60" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2.4" />
        <circle cx="160" cy="90" r="30" fill="#FFFFFF" stroke="#64748B" strokeWidth="2" />
        <circle cx="160" cy="90" r="48" fill="none" stroke="#DC2626" strokeWidth="2.2" strokeDasharray="5 4" />
        <text x="160" y="94" fontSize="9.5" fontWeight="700" fill="#475569" textAnchor="middle">Cavity 0.5R</text>
        <text x="240" y="52" fontSize="9.5" fontWeight="700" fill="#DC2626">r = 0.8 R</text>
        <text x="160" y="170" fontSize="9.5" fontWeight="700" fill="#1E40AF" textAnchor="middle">
          Thick Shell Wall (0.5R ≤ r ≤ R), Total Mass M
        </text>
      </>
    );
  }

  // grav-self-binding-layers
  return (
    <>
      <circle cx="88" cy="86" r="42" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2.4" />
      <text x="88" y="88" fontSize="9.5" fontWeight="700" fill="#1E40AF" textAnchor="middle">Uniform (k_g=0.60)</text>
      <circle cx="230" cy="86" r="42" fill="#EFF6FF" stroke="#DC2626" strokeWidth="2.4" />
      <circle cx="230" cy="86" r="24" fill="#FEE2E2" stroke="#DC2626" strokeWidth="1.8" />
      <text x="230" y="88" fontSize="9.5" fontWeight="700" fill="#991B1B" textAnchor="middle">n=1 (k_g=0.75)</text>
      <text x="160" y="156" fontSize="9.5" fontWeight="700" fill="#334155" textAnchor="middle">
        Same M and R — Compare E_b = k_g GM² / R
      </text>
    </>
  );
}
