import type { PracticeQuestion, TopicDiagramSpec } from '../../types/physics';

export const EM_MATH_TOOLS_DIAGRAM_KINDS = new Set<TopicDiagramSpec['kind']>([
  'em-math-scalars-vectors',
  'em-math-vector-algebra',
  'em-math-vector-diff',
  'em-math-vector-int',
  'em-math-gradient',
  'em-math-divergence',
  'em-math-curl',
  'em-math-laplacian',
  'em-math-line-integral',
  'em-math-surface-integral',
  'em-math-volume-integral',
  'em-math-flux-circulation',
  'em-math-divergence-theorem',
  'em-math-stokes-theorem',
  'em-math-greens-theorem',
  'em-math-curvilinear',
  'em-math-cartesian',
  'em-math-cylindrical',
  'em-math-spherical',
  'em-math-delta-function',
  'em-math-fourier',
  'em-math-phasors',
  'em-math-tensors',
  'em-math-helmholtz',
  'em-math-bvp',
  'em-math-laplace-poisson',
]);

function MathArrow({
  x1,
  y1,
  x2,
  y2,
  color,
  strokeWidth = 2.0,
  id,
  dashed = false,
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  color: string;
  strokeWidth?: number;
  id: string;
  dashed?: boolean;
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
        strokeDasharray={dashed ? '4 3' : undefined}
        markerEnd={`url(#${id})`}
      />
    </>
  );
}

export function EmMathToolsTopicSvgContent({
  kind,
}: {
  kind: TopicDiagramSpec['kind'];
  w: number;
  h: number;
}) {
  if (kind === 'em-math-scalars-vectors') {
    return (
      <>
        <text x="16" y="22" fontSize="11" fontWeight="700" fill="#0F172A">
          Scalar Potential Contours V(r) vs. Field Vectors E(r)
        </text>
        <rect x="20" y="36" width="144" height="132" rx="8" fill="#EFF6FF" stroke="#BFDBFE" />
        <text x="30" y="54" fontSize="10" fontWeight="700" fill="#1D4ED8">Scalar V(r)</text>
        <circle cx="92" cy="108" r="14" fill="none" stroke="#2563EB" strokeWidth="1.5" />
        <circle cx="92" cy="108" r="30" fill="none" stroke="#3B82F6" strokeWidth="1.4" />
        <circle cx="92" cy="108" r="46" fill="none" stroke="#60A5FA" strokeWidth="1.2" />
        <text x="80" y="112" fontSize="10" fontWeight="700" fill="#1E3A8A">+9V</text>
        <text x="112" y="78" fontSize="9" fill="#1D4ED8">4V</text>

        <rect x="184" y="36" width="156" height="132" rx="8" fill="#FFFBEB" stroke="#FDE68A" />
        <text x="194" y="54" fontSize="10" fontWeight="700" fill="#B45309">Vector Field E(r)</text>
        <MathArrow x1={262} y1={108} x2={302} y2={108} color="#DC2626" id="emm-sv1" />
        <MathArrow x1={262} y1={108} x2={222} y2={108} color="#DC2626" id="emm-sv2" />
        <MathArrow x1={262} y1={108} x2={262} y2={68} color="#DC2626" id="emm-sv3" />
        <MathArrow x1={262} y1={108} x2={262} y2={148} color="#DC2626" id="emm-sv4" />
        <MathArrow x1={262} y1={108} x2={290} y2={80} color="#DC2626" id="emm-sv5" />
        <MathArrow x1={262} y1={108} x2={234} y2={136} color="#DC2626" id="emm-sv6" />
        <circle cx="262" cy="108" r="4" fill="#DC2626" />
        <text x="274" y="72" fontSize="9" fontWeight="700" fill="#991B1B">E = −∇V</text>
      </>
    );
  }

  if (kind === 'em-math-vector-algebra') {
    return (
      <>
        <text x="16" y="22" fontSize="11" fontWeight="700" fill="#0F172A">
          BAC–CAB Double Cross Product: A × (B × C)
        </text>
        <polygon points="56,144 198,144 258,104 116,104" fill="#DBEAFE" opacity="0.55" stroke="#93C5FD" />
        <MathArrow x1={88} y1={134} x2={206} y2={134} color="#2563EB" strokeWidth={2.4} id="emm-b1" />
        <MathArrow x1={88} y1={134} x2={156} y2={92} color="#059669" strokeWidth={2.4} id="emm-c1" />
        <MathArrow x1={88} y1={134} x2={88} y2={50} color="#7C3AED" strokeWidth={2.2} id="emm-bc" />
        <MathArrow x1={88} y1={134} x2={278} y2={112} color="#DC2626" strokeWidth={2.6} id="emm-bac" />
        <text x="200" y="154" fontSize="10" fontWeight="700" fill="#1D4ED8">B</text>
        <text x="158" y="88" fontSize="10" fontWeight="700" fill="#047857">C</text>
        <text x="96" y="56" fontSize="10" fontWeight="700" fill="#6D28D9">B × C</text>
        <text x="236" y="132" fontSize="10" fontWeight="700" fill="#B91C1C">B(A·C) − C(A·B)</text>
      </>
    );
  }

  if (kind === 'em-math-vector-diff') {
    return (
      <>
        <text x="16" y="22" fontSize="11" fontWeight="700" fill="#0F172A">
          Derivative of a Constant-Length Rotating Vector
        </text>
        <path d="M 100 156 A 92 92 0 0 1 256 76" fill="none" stroke="#CBD5E1" strokeWidth="1.8" strokeDasharray="4 4" />
        <MathArrow x1={120} y1={154} x2={208} y2={122} color="#2563EB" strokeWidth={2.5} id="emm-vd1" />
        <MathArrow x1={120} y1={154} x2={182} y2={88} color="#0284C7" strokeWidth={2.5} id="emm-vd2" />
        <MathArrow x1={208} y1={122} x2={182} y2={88} color="#DC2626" strokeWidth={2.5} id="emm-vd3" />
        <text x="176" y="146" fontSize="10" fontWeight="700" fill="#2563EB">A(t)</text>
        <text x="130" y="100" fontSize="10" fontWeight="700" fill="#0284C7">A(t+dt)</text>
        <text x="212" y="96" fontSize="10" fontWeight="700" fill="#DC2626">dA ⊥ A</text>
        <rect x="246" y="48" width="96" height="58" rx="6" fill="#FEF2F2" stroke="#FECACA" />
        <text x="256" y="68" fontSize="9.5" fontWeight="700" fill="#991B1B">|A| = const</text>
        <text x="256" y="84" fontSize="9.5" fill="#B91C1C">A · (dA/dt) = 0</text>
      </>
    );
  }

  if (kind === 'em-math-vector-int') {
    return (
      <>
        <text x="16" y="22" fontSize="11" fontWeight="700" fill="#0F172A">
          Component Superposition: Symmetry Cancellation on a Ring
        </text>
        <ellipse cx="110" cy="112" rx="34" ry="52" fill="none" stroke="#2563EB" strokeWidth="2.5" />
        <line x1="60" y1="112" x2="316" y2="112" stroke="#64748B" strokeWidth="1.4" strokeDasharray="4 3" />
        <circle cx="110" cy="60" r="4.5" fill="#DC2626" />
        <circle cx="110" cy="164" r="4.5" fill="#DC2626" />
        <circle cx="222" cy="112" r="4.5" fill="#0F172A" />
        <MathArrow x1={222} y1={112} x2={288} y2={142} color="#0284C7" strokeWidth={2.1} id="emm-vi1" />
        <MathArrow x1={222} y1={112} x2={288} y2={82} color="#0284C7" strokeWidth={2.1} id="emm-vi2" />
        <MathArrow x1={222} y1={112} x2={326} y2={112} color="#DC2626" strokeWidth={2.8} id="emm-vi3" />
        <text x="98" y="52" fontSize="9.5" fontWeight="700" fill="#DC2626">+dq</text>
        <text x="98" y="177" fontSize="9.5" fontWeight="700" fill="#DC2626">+dq</text>
        <text x="272" y="76" fontSize="9.5" fill="#0284C7">dE₂</text>
        <text x="272" y="156" fontSize="9.5" fill="#0284C7">dE₁</text>
        <text x="292" y="106" fontSize="10" fontWeight="700" fill="#B91C1C">E_net ẑ</text>
      </>
    );
  }

  if (kind === 'em-math-gradient') {
    return (
      <>
        <text x="16" y="22" fontSize="11" fontWeight="700" fill="#0F172A">
          Gradient Vectors &amp; Equipotential Contours (E = −∇V)
        </text>
        <path d="M 60 156 Q 112 72 60 36" fill="none" stroke="#93C5FD" strokeWidth="2" />
        <path d="M 118 156 Q 168 72 118 36" fill="none" stroke="#60A5FA" strokeWidth="2" />
        <path d="M 176 156 Q 222 72 176 36" fill="none" stroke="#3B82F6" strokeWidth="2" />
        <path d="M 224 156 Q 266 72 224 36" fill="none" stroke="#1D4ED8" strokeWidth="2" />
        <MathArrow x1={144} y1={96} x2={196} y2={96} color="#059669" strokeWidth={2.6} id="emm-gr1" />
        <MathArrow x1={144} y1={96} x2={88} y2={96} color="#DC2626" strokeWidth={2.6} id="emm-gr2" />
        <text x="50" y="172" fontSize="9.5" fill="#3B82F6">2 V</text>
        <text x="108" y="172" fontSize="9.5" fill="#2563EB">4 V</text>
        <text x="166" y="172" fontSize="9.5" fill="#1D4ED8">6 V</text>
        <text x="214" y="172" fontSize="9.5" fill="#1E3A8A">8 V</text>
        <text x="172" y="84" fontSize="10" fontWeight="700" fill="#047857">+∇V</text>
        <text x="72" y="84" fontSize="10" fontWeight="700" fill="#DC2626">E = −∇V</text>
        <text x="256" y="96" fontSize="9.5" fill="#334155">Steeper ∇V</text>
      </>
    );
  }

  if (kind === 'em-math-divergence') {
    return (
      <>
        <text x="16" y="22" fontSize="11" fontWeight="700" fill="#0F172A">
          Local Divergence: Sources, Sinks &amp; Solenoidal Flow
        </text>
        <rect x="20" y="48" width="94" height="114" rx="8" fill="#FEF2F2" stroke="#FECACA" />
        <text x="34" y="66" fontSize="10" fontWeight="700" fill="#B91C1C">∇·E &gt; 0 (+ρ)</text>
        <MathArrow x1={67} y1={114} x2={97} y2={114} color="#DC2626" id="emm-dv1" />
        <MathArrow x1={67} y1={114} x2={37} y2={114} color="#DC2626" id="emm-dv2" />
        <MathArrow x1={67} y1={114} x2={67} y2={84} color="#DC2626" id="emm-dv3" />
        <MathArrow x1={67} y1={114} x2={67} y2={144} color="#DC2626" id="emm-dv4" />

        <rect x="132" y="48" width="94" height="114" rx="8" fill="#EFF6FF" stroke="#BFDBFE" />
        <text x="146" y="66" fontSize="10" fontWeight="700" fill="#1D4ED8">∇·E &lt; 0 (−ρ)</text>
        <MathArrow x1={148} y1={114} x2={172} y2={114} color="#2563EB" id="emm-dv5" />
        <MathArrow x1={210} y1={114} x2={186} y2={114} color="#2563EB" id="emm-dv6" />
        <MathArrow x1={179} y1={84} x2={179} y2={106} color="#2563EB" id="emm-dv7" />
        <MathArrow x1={179} y1={144} x2={179} y2={122} color="#2563EB" id="emm-dv8" />

        <rect x="244" y="48" width="96" height="114" rx="8" fill="#ECFDF5" stroke="#A7F3D0" />
        <text x="256" y="66" fontSize="10" fontWeight="700" fill="#047857">∇·B = 0</text>
        <MathArrow x1={254} y1={96} x2={328} y2={96} color="#059669" id="emm-dv9" />
        <MathArrow x1={254} y1={118} x2={328} y2={118} color="#059669" id="emm-dv10" />
        <MathArrow x1={254} y1={140} x2={328} y2={140} color="#059669" id="emm-dv11" />
      </>
    );
  }

  if (kind === 'em-math-curl') {
    return (
      <>
        <text x="16" y="22" fontSize="11" fontWeight="700" fill="#0F172A">
          Curl Paddlewheel: Local Vorticity (∇ × F)
        </text>
        <circle cx="118" cy="108" r="52" fill="none" stroke="#93C5FD" strokeWidth="1.5" strokeDasharray="4 4" />
        <MathArrow x1={164} y1={108} x2={164} y2={68} color="#2563EB" strokeWidth={2.4} id="emm-cr1" />
        <MathArrow x1={118} y1={60} x2={78} y2={60} color="#2563EB" strokeWidth={2.4} id="emm-cr2" />
        <MathArrow x1={72} y1={108} x2={72} y2={148} color="#2563EB" strokeWidth={2.4} id="emm-cr3" />
        <MathArrow x1={118} y1={156} x2={158} y2={156} color="#2563EB" strokeWidth={2.4} id="emm-cr4" />
        <line x1="100" y1="108" x2="136" y2="108" stroke="#0F172A" strokeWidth="2.5" />
        <line x1="118" y1="90" x2="118" y2="126" stroke="#0F172A" strokeWidth="2.5" />
        <circle cx="118" cy="108" r="5" fill="#DC2626" />
        <text x="206" y="88" fontSize="10" fontWeight="700" fill="#B91C1C">∇ × F points +ẑ</text>
        <text x="206" y="106" fontSize="9.5" fill="#334155">(Right-hand thumb rule)</text>
        <text x="206" y="130" fontSize="9.5" fill="#1D4ED8">Faraday: ∇×E = −∂B/∂t</text>
        <text x="206" y="146" fontSize="9.5" fill="#047857">Ampère: ∇×B = μ₀J + …</text>
      </>
    );
  }

  if (kind === 'em-math-laplacian') {
    return (
      <>
        <text x="16" y="22" fontSize="11" fontWeight="700" fill="#0F172A">
          Laplacian Mean-Value Curvature Stencil (∇²V)
        </text>
        <circle cx="112" cy="106" r="10" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2" />
        <circle cx="112" cy="54" r="8" fill="#F8FAFC" stroke="#475569" strokeWidth="1.5" />
        <circle cx="112" cy="158" r="8" fill="#F8FAFC" stroke="#475569" strokeWidth="1.5" />
        <circle cx="60" cy="106" r="8" fill="#F8FAFC" stroke="#475569" strokeWidth="1.5" />
        <circle cx="164" cy="106" r="8" fill="#F8FAFC" stroke="#475569" strokeWidth="1.5" />
        <line x1="112" y1="62" x2="112" y2="96" stroke="#64748B" strokeWidth="1.5" />
        <line x1="112" y1="116" x2="112" y2="150" stroke="#64748B" strokeWidth="1.5" />
        <line x1="68" y1="106" x2="102" y2="106" stroke="#64748B" strokeWidth="1.5" />
        <line x1="122" y1="106" x2="156" y2="106" stroke="#64748B" strokeWidth="1.5" />
        <text x="106" y="110" fontSize="9.5" fontWeight="700" fill="#1E3A8A">V₀</text>
        <text x="124" y="57" fontSize="9" fill="#334155">V_N</text>
        <text x="124" y="161" fontSize="9" fill="#334155">V_S</text>
        <text x="42" y="109" fontSize="9" fill="#334155">V_W</text>
        <text x="176" y="109" fontSize="9" fill="#334155">V_E</text>

        <rect x="206" y="54" width="136" height="106" rx="8" fill="#F8FAFC" stroke="#CBD5E1" />
        <text x="216" y="76" fontSize="9.5" fontWeight="700" fill="#0F172A">Laplace (ρ = 0):</text>
        <text x="216" y="92" fontSize="9.5" fill="#2563EB">V₀ = ¼(V_N+V_S+V_E+V_W)</text>
        <text x="216" y="118" fontSize="9.5" fontWeight="700" fill="#B91C1C">Poisson (+ρ):</text>
        <text x="216" y="134" fontSize="9.5" fill="#DC2626">∇²V = −ρ/ε₀ &lt; 0</text>
        <text x="216" y="148" fontSize="9" fill="#475569">(V₀ bulges above mean)</text>
      </>
    );
  }

  if (kind === 'em-math-line-integral') {
    return (
      <>
        <text x="16" y="22" fontSize="11" fontWeight="700" fill="#0F172A">
          Path Line Integral: ΔV = −∫ E · dl
        </text>
        <path d="M 52 146 C 110 48, 224 166, 296 64" fill="none" stroke="#2563EB" strokeWidth="2.8" />
        <circle cx="52" cy="146" r="5" fill="#0F172A" />
        <circle cx="296" cy="64" r="5" fill="#0F172A" />
        <MathArrow x1={154} y1={104} x2={198} y2={114} color="#059669" strokeWidth={2.5} id="emm-li1" />
        <MathArrow x1={154} y1={104} x2={196} y2={70} color="#DC2626" strokeWidth={2.5} id="emm-li2" />
        <text x="44" y="164" fontSize="10" fontWeight="700" fill="#0F172A">A</text>
        <text x="302" y="66" fontSize="10" fontWeight="700" fill="#0F172A">B</text>
        <text x="200" y="122" fontSize="10" fontWeight="700" fill="#047857">dl</text>
        <text x="200" y="70" fontSize="10" fontWeight="700" fill="#DC2626">E</text>
        <text x="108" y="162" fontSize="9.5" fill="#334155">Electrostatic ∮ E·dl = 0</text>
      </>
    );
  }

  if (kind === 'em-math-surface-integral') {
    return (
      <>
        <text x="16" y="22" fontSize="11" fontWeight="700" fill="#0F172A">
          Oriented Surface Patch &amp; Field Flux Φ = ∬ F · da
        </text>
        <path d="M 76 138 Q 160 88 264 128 L 236 168 Q 144 134 52 170 Z" fill="#DBEAFE" opacity="0.7" stroke="#2563EB" strokeWidth="2" />
        <MathArrow x1={164} y1={124} x2={164} y2={58} color="#0F172A" strokeWidth={2.5} id="emm-si1" />
        <MathArrow x1={164} y1={124} x2={224} y2={62} color="#DC2626" strokeWidth={2.6} id="emm-si2" />
        <text x="148" y="54" fontSize="10" fontWeight="700" fill="#0F172A">da = n̂ da</text>
        <text x="228" y="64" fontSize="10" fontWeight="700" fill="#DC2626">E</text>
        <text x="180" y="92" fontSize="10" fill="#475569">θ</text>
        <text x="236" y="162" fontSize="9.5" fontWeight="600" fill="#1D4ED8">dΦ = E cos θ da</text>
      </>
    );
  }

  if (kind === 'em-math-volume-integral') {
    return (
      <>
        <text x="16" y="22" fontSize="11" fontWeight="700" fill="#0F172A">
          Volume Integration Q = ∭ ρ(r) dτ over 3D Cells
        </text>
        <ellipse cx="146" cy="110" rx="92" ry="52" fill="#EFF6FF" stroke="#3B82F6" strokeWidth="2" strokeDasharray="5 3" />
        <rect x="124" y="88" width="44" height="36" fill="#93C5FD" stroke="#1D4ED8" strokeWidth="1.8" />
        <polygon points="124,88 140,74 184,74 168,88" fill="#BFDBFE" stroke="#1D4ED8" strokeWidth="1.5" />
        <polygon points="168,88 184,74 184,110 168,124" fill="#60A5FA" stroke="#1D4ED8" strokeWidth="1.5" />
        <text x="132" y="110" fontSize="10" fontWeight="700" fill="#1E3A8A">dτ</text>
        <text x="250" y="88" fontSize="10" fontWeight="700" fill="#0F172A">dτ = h₁h₂h₃ dq₁dq₂dq₃</text>
        <text x="250" y="108" fontSize="9.5" fill="#2563EB">dQ = ρ(r) dτ</text>
        <text x="250" y="126" fontSize="9.5" fill="#059669">dU = ½ε₀E² dτ</text>
      </>
    );
  }

  if (kind === 'em-math-flux-circulation') {
    return (
      <>
        <text x="16" y="22" fontSize="11" fontWeight="700" fill="#0F172A">
          Twin Maxwell Diagnostics: Flux Φ vs. Circulation Γ
        </text>
        <rect x="18" y="42" width="152" height="126" rx="8" fill="#EFF6FF" stroke="#BFDBFE" />
        <text x="48" y="60" fontSize="10" fontWeight="700" fill="#1D4ED8">Surface Flux Φ</text>
        <circle cx="94" cy="110" r="28" fill="none" stroke="#2563EB" strokeWidth="2" strokeDasharray="4 3" />
        <MathArrow x1={94} y1={110} x2={136} y2={110} color="#DC2626" id="emm-fc1" />
        <MathArrow x1={94} y1={110} x2={52} y2={110} color="#DC2626" id="emm-fc2" />
        <MathArrow x1={94} y1={110} x2={94} y2={68} color="#DC2626" id="emm-fc3" />
        <MathArrow x1={94} y1={110} x2={94} y2={152} color="#DC2626" id="emm-fc4" />
        <text x="44" y="160" fontSize="9" fill="#1E3A8A">∯ E·da = Q/ε₀</text>

        <rect x="186" y="42" width="156" height="126" rx="8" fill="#ECFDF5" stroke="#A7F3D0" />
        <text x="210" y="60" fontSize="10" fontWeight="700" fill="#047857">Loop Circulation Γ</text>
        <circle cx="264" cy="110" r="30" fill="none" stroke="#059669" strokeWidth="2.2" />
        <MathArrow x1={294} y1={110} x2={294} y2={90} color="#059669" id="emm-fc5" />
        <MathArrow x1={234} y1={110} x2={234} y2={130} color="#059669" id="emm-fc6" />
        <circle cx="264" cy="110" r="5" fill="#D97706" />
        <text x="272" y="114" fontSize="9" fontWeight="700" fill="#92400E">I_enc</text>
        <text x="214" y="160" fontSize="9" fill="#065F46">∮ B·dl = μ₀I + …</text>
      </>
    );
  }

  if (kind === 'em-math-divergence-theorem') {
    return (
      <>
        <text x="16" y="22" fontSize="11" fontWeight="700" fill="#0F172A">
          Divergence Theorem: Interior Pair Cancellation
        </text>
        <rect x="52" y="54" width="74" height="84" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2" />
        <rect x="126" y="54" width="74" height="84" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2" />
        <MathArrow x1={126} y1={84} x2={150} y2={84} color="#64748B" id="emm-dt1" />
        <MathArrow x1={126} y1={106} x2={102} y2={106} color="#64748B" id="emm-dt2" />
        <MathArrow x1={52} y1={96} x2={20} y2={96} color="#DC2626" strokeWidth={2.5} id="emm-dt3" />
        <MathArrow x1={200} y1={96} x2={232} y2={96} color="#DC2626" strokeWidth={2.5} id="emm-dt4" />
        <text x="80" y="154" fontSize="9.5" fill="#475569">Shared wall cancels</text>
        <text x="242" y="86" fontSize="10" fontWeight="700" fill="#B91C1C">∭ (∇·F) dτ</text>
        <text x="242" y="106" fontSize="10" fontWeight="700" fill="#B91C1C">= ∯ F · da</text>
      </>
    );
  }

  if (kind === 'em-math-stokes-theorem') {
    return (
      <>
        <text x="16" y="22" fontSize="11" fontWeight="700" fill="#0F172A">
          Stokes’ Theorem: Open Dome Cap vs. Boundary Loop ∂S
        </text>
        <path d="M 60 124 Q 150 28 240 124" fill="#DBEAFE" opacity="0.65" stroke="#2563EB" strokeWidth="2" />
        <ellipse cx="150" cy="124" rx="90" ry="24" fill="#EFF6FF" stroke="#DC2626" strokeWidth="2.4" />
        <MathArrow x1={146} y1={148} x2={166} y2={148} color="#DC2626" id="emm-st1" />
        <MathArrow x1={150} y1={68} x2={150} y2={32} color="#059669" strokeWidth={2.4} id="emm-st2" />
        <text x="158" y="42" fontSize="10" fontWeight="700" fill="#047857">n̂ (RHR)</text>
        <text x="244" y="128" fontSize="10" fontWeight="700" fill="#B91C1C">∂S</text>
        <text x="90" y="168" fontSize="9.5" fontWeight="700" fill="#1E3A8A">∬_S (∇×F)·da = ∮_∂S F·dl</text>
      </>
    );
  }

  if (kind === 'em-math-greens-theorem') {
    return (
      <>
        <text x="16" y="22" fontSize="11" fontWeight="700" fill="#0F172A">
          Green’s Theorem &amp; Uniqueness via Boundary Derivatives
        </text>
        <ellipse cx="116" cy="108" rx="74" ry="48" fill="#ECFDF5" stroke="#059669" strokeWidth="2.4" />
        <MathArrow x1={116} y1={156} x2={140} y2={156} color="#059669" id="emm-gt1" />
        <MathArrow x1={116} y1={60} x2={92} y2={60} color="#059669" id="emm-gt2" />
        <text x="72" y="112" fontSize="10" fontWeight="700" fill="#065F46">∂_x Q − ∂_y P</text>
        <rect x="210" y="54" width="132" height="106" rx="8" fill="#F8FAFC" stroke="#CBD5E1" />
        <text x="220" y="76" fontSize="9.5" fontWeight="700" fill="#0F172A">2D Circulation:</text>
        <text x="220" y="92" fontSize="9" fill="#047857">∮(P dx+Q dy) = ∬ curl_z</text>
        <text x="220" y="120" fontSize="9.5" fontWeight="700" fill="#1D4ED8">Green’s 2nd Identity:</text>
        <text x="220" y="136" fontSize="9" fill="#1E40AF">∭(φ∇²ψ − ψ∇²φ)</text>
        <text x="220" y="150" fontSize="9" fill="#1E40AF">= ∯(φ∂_nψ − ψ∂_nφ)</text>
      </>
    );
  }

  if (kind === 'em-math-curvilinear') {
    return (
      <>
        <text x="16" y="22" fontSize="11" fontWeight="700" fill="#0F172A">
          Orthogonal Curvilinear Metric Brick (h₁, h₂, h₃)
        </text>
        <path d="M 86 140 Q 140 120 198 134" fill="none" stroke="#2563EB" strokeWidth="2.4" />
        <path d="M 86 140 Q 98 92 114 58" fill="none" stroke="#059669" strokeWidth="2.4" />
        <path d="M 86 140 Q 112 108 142 94" fill="none" stroke="#D97706" strokeWidth="2.4" />
        <MathArrow x1={86} y1={140} x2={132} y2={126} color="#2563EB" id="emm-cu1" />
        <MathArrow x1={86} y1={140} x2={98} y2={92} color="#059669" id="emm-cu2" />
        <MathArrow x1={86} y1={140} x2={126} y2={106} color="#D97706" id="emm-cu3" />
        <text x="142" y="148" fontSize="9.5" fontWeight="700" fill="#1D4ED8">ds₁ = h₁ dq₁ (ê₁)</text>
        <text x="36" y="88" fontSize="9.5" fontWeight="700" fill="#047857">ds₂ = h₂ dq₂ (ê₂)</text>
        <text x="128" y="88" fontSize="9.5" fontWeight="700" fill="#B45309">ds₃ = h₃ dq₃ (ê₃)</text>
        <text x="220" y="96" fontSize="10" fontWeight="700" fill="#0F172A">dτ = h₁h₂h₃ dq₁dq₂dq₃</text>
        <text x="220" y="114" fontSize="9.5" fill="#475569">All angles = 90°</text>
      </>
    );
  }

  if (kind === 'em-math-cartesian') {
    return (
      <>
        <text x="16" y="22" fontSize="11" fontWeight="700" fill="#0F172A">
          Cartesian Coordinates: Spatially Constant Basis (1, 1, 1)
        </text>
        <line x1="60" y1="146" x2="290" y2="146" stroke="#CBD5E1" strokeWidth="1" />
        <line x1="60" y1="96" x2="290" y2="96" stroke="#CBD5E1" strokeWidth="1" />
        <line x1="120" y1="42" x2="120" y2="164" stroke="#CBD5E1" strokeWidth="1" />
        <line x1="220" y1="42" x2="220" y2="164" stroke="#CBD5E1" strokeWidth="1" />
        {[
          { x: 120, y: 146, tag: '1' },
          { x: 220, y: 96, tag: '2' },
        ].map((pt) => (
          <g key={pt.tag}>
            <MathArrow x1={pt.x} y1={pt.y} x2={pt.x + 36} y2={pt.y} color="#DC2626" id={`emm-ca-x-${pt.tag}`} />
            <MathArrow x1={pt.x} y1={pt.y} x2={pt.x} y2={pt.y - 36} color="#059669" id={`emm-ca-z-${pt.tag}`} />
            <MathArrow x1={pt.x} y1={pt.y} x2={pt.x + 22} y2={pt.y - 20} color="#2563EB" id={`emm-ca-y-${pt.tag}`} />
          </g>
        ))}
        <text x="158" y="156" fontSize="9.5" fontWeight="700" fill="#DC2626">x̂</text>
        <text x="108" y="108" fontSize="9.5" fontWeight="700" fill="#059669">ẑ</text>
        <text x="260" y="96" fontSize="9.5" fontWeight="700" fill="#DC2626">x̂ (same!)</text>
      </>
    );
  }

  if (kind === 'em-math-cylindrical') {
    return (
      <>
        <text x="16" y="22" fontSize="11" fontWeight="700" fill="#0F172A">
          Cylindrical Coordinates (ρ, φ, z) &amp; Scale Factors (1, ρ, 1)
        </text>
        <ellipse cx="144" cy="144" rx="76" ry="22" fill="#EFF6FF" stroke="#3B82F6" strokeWidth="1.8" />
        <ellipse cx="144" cy="64" rx="76" ry="22" fill="none" stroke="#93C5FD" strokeWidth="1.5" strokeDasharray="4 3" />
        <line x1="68" y1="64" x2="68" y2="144" stroke="#93C5FD" strokeWidth="1.5" />
        <line x1="220" y1="64" x2="220" y2="144" stroke="#93C5FD" strokeWidth="1.5" />
        <line x1="144" y1="36" x2="144" y2="168" stroke="#64748B" strokeWidth="1.4" />
        <line x1="144" y1="144" x2="200" y2="156" stroke="#0F172A" strokeWidth="1.8" />
        <circle cx="200" cy="108" r="4.5" fill="#DC2626" />
        <line x1="200" y1="108" x2="200" y2="156" stroke="#94A3B8" strokeWidth="1.3" strokeDasharray="3 3" />
        <MathArrow x1={200} y1={108} x2={234} y2={116} color="#2563EB" id="emm-cy1" />
        <MathArrow x1={200} y1={108} x2={216} y2={82} color="#059669" id="emm-cy2" />
        <MathArrow x1={200} y1={108} x2={200} y2={74} color="#DC2626" id="emm-cy3" />
        <text x="238" y="120" fontSize="10" fontWeight="700" fill="#1D4ED8">ρ̂</text>
        <text x="220" y="84" fontSize="10" fontWeight="700" fill="#047857">φ̂</text>
        <text x="188" y="76" fontSize="10" fontWeight="700" fill="#DC2626">ẑ</text>
        <text x="248" y="148" fontSize="9.5" fill="#334155">dτ = ρ dρ dφ dz</text>
      </>
    );
  }

  if (kind === 'em-math-spherical') {
    return (
      <>
        <text x="16" y="22" fontSize="11" fontWeight="700" fill="#0F172A">
          Spherical Coordinates (r, θ, φ) &amp; Area Patch r² sin θ dθ dφ
        </text>
        <circle cx="132" cy="110" r="60" fill="#EFF6FF" stroke="#3B82F6" strokeWidth="1.8" />
        <ellipse cx="132" cy="110" rx="60" ry="18" fill="none" stroke="#93C5FD" strokeWidth="1.4" strokeDasharray="3 3" />
        <line x1="132" y1="40" x2="132" y2="174" stroke="#64748B" strokeWidth="1.3" />
        <line x1="132" y1="110" x2="172" y2="76" stroke="#0F172A" strokeWidth="2" />
        <circle cx="172" cy="76" r="4.5" fill="#DC2626" />
        <MathArrow x1={172} y1={76} x2={204} y2={50} color="#DC2626" id="emm-sp1" />
        <MathArrow x1={172} y1={76} x2={198} y2={104} color="#2563EB" id="emm-sp2" />
        <MathArrow x1={172} y1={76} x2={156} y2={50} color="#059669" id="emm-sp3" />
        <text x="208" y="52" fontSize="10" fontWeight="700" fill="#DC2626">r̂</text>
        <text x="202" y="112" fontSize="10" fontWeight="700" fill="#1D4ED8">θ̂</text>
        <text x="148" y="48" fontSize="10" fontWeight="700" fill="#047857">φ̂</text>
        <text x="136" y="76" fontSize="9.5" fill="#334155">θ</text>
        <text x="228" y="138" fontSize="9.5" fontWeight="700" fill="#0F172A">h = (1, r, r sin θ)</text>
        <text x="228" y="154" fontSize="9" fill="#475569">dτ = r² sin θ dr dθ dφ</text>
      </>
    );
  }

  if (kind === 'em-math-delta-function') {
    return (
      <>
        <text x="16" y="22" fontSize="11" fontWeight="700" fill="#0F172A">
          Nascent Dirac Delta Sequence δε(x − x₀) → δ(x − x₀)
        </text>
        <line x1="36" y1="152" x2="324" y2="152" stroke="#64748B" strokeWidth="1.6" />
        <path d="M 52 151 Q 124 148 168 110 Q 212 148 284 151" fill="none" stroke="#93C5FD" strokeWidth="2" />
        <path d="M 102 151 Q 152 146 168 74 Q 184 146 234 151" fill="none" stroke="#2563EB" strokeWidth="2.2" />
        <path d="M 142 151 Q 160 144 168 42 Q 176 144 194 151" fill="#DBEAFE" opacity="0.7" stroke="#DC2626" strokeWidth="2.4" />
        <text x="162" y="168" fontSize="10" fontWeight="700" fill="#0F172A">x₀</text>
        <text x="184" y="48" fontSize="9.5" fontWeight="700" fill="#DC2626">ε → 0, ∫ δ dx = 1</text>
        <text x="206" y="70" fontSize="9" fill="#1E3A8A">∇²(1/r) = −4π δ³(r)</text>
      </>
    );
  }

  if (kind === 'em-math-fourier') {
    return (
      <>
        <text x="16" y="22" fontSize="11" fontWeight="700" fill="#0F172A">
          Fourier Synthesis &amp; Orthogonal Spectral Harmonics
        </text>
        <line x1="26" y1="106" x2="210" y2="106" stroke="#94A3B8" strokeWidth="1.2" />
        <polyline points="30,106 30,66 118,66 118,146 204,146 204,106" fill="none" stroke="#94A3B8" strokeWidth="1.8" strokeDasharray="4 3" />
        <path d="M 30 106 Q 48 56 74 66 Q 100 76 118 106 Q 136 136 162 146 Q 188 156 204 106" fill="none" stroke="#2563EB" strokeWidth="2.4" />
        <rect x="228" y="50" width="112" height="106" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
        <text x="236" y="68" fontSize="9.5" fontWeight="700" fill="#0F172A">Spectrum |B_n|</text>
        <rect x="244" y="84" width="14" height="60" fill="#2563EB" />
        <rect x="270" y="124" width="14" height="20" fill="#0284C7" />
        <rect x="296" y="132" width="14" height="12" fill="#0D9488" />
        <text x="242" y="154" fontSize="8.5" fill="#334155">n=1</text>
        <text x="272" y="154" fontSize="8.5" fill="#334155">3</text>
        <text x="298" y="154" fontSize="8.5" fill="#334155">5</text>
      </>
    );
  }

  if (kind === 'em-math-phasors') {
    return (
      <>
        <text x="16" y="22" fontSize="11" fontWeight="700" fill="#0F172A">
          Complex Phasor Addition in the Argand Plane
        </text>
        <line x1="120" y1="44" x2="120" y2="168" stroke="#CBD5E1" strokeWidth="1.4" />
        <line x1="40" y1="128" x2="246" y2="128" stroke="#CBD5E1" strokeWidth="1.4" />
        <MathArrow x1={120} y1={128} x2={196} y2={128} color="#2563EB" strokeWidth={2.5} id="emm-ph1" />
        <MathArrow x1={196} y1={128} x2={196} y2={58} color="#059669" strokeWidth={2.5} id="emm-ph2" />
        <MathArrow x1={120} y1={128} x2={196} y2={58} color="#DC2626" strokeWidth={2.8} id="emm-ph3" />
        <text x="150" y="142" fontSize="10" fontWeight="700" fill="#1D4ED8">Ẽ₁</text>
        <text x="204" y="96" fontSize="10" fontWeight="700" fill="#047857">Ẽ₂</text>
        <text x="132" y="84" fontSize="10" fontWeight="700" fill="#DC2626">Ẽ_tot</text>
        <text x="234" y="142" fontSize="9" fill="#64748B">Re</text>
        <text x="126" y="52" fontSize="9" fill="#64748B">Im</text>
        <text x="242" y="96" fontSize="9.5" fill="#0F172A">E(t) = Re[Ẽ e^(jωt)]</text>
      </>
    );
  }

  if (kind === 'em-math-tensors') {
    return (
      <>
        <text x="16" y="22" fontSize="11" fontWeight="700" fill="#0F172A">
          Levi-Civita ε_ijk Contraction &amp; Stress Tensor T_ij
        </text>
        <circle cx="96" cy="108" r="42" fill="none" stroke="#93C5FD" strokeWidth="2" />
        <circle cx="96" cy="66" r="12" fill="#2563EB" />
        <circle cx="132" cy="129" r="12" fill="#059669" />
        <circle cx="60" cy="129" r="12" fill="#D97706" />
        <text x="92" y="70" fontSize="10" fontWeight="700" fill="#FFFFFF">1</text>
        <text x="128" y="133" fontSize="10" fontWeight="700" fill="#FFFFFF">2</text>
        <text x="56" y="133" fontSize="10" fontWeight="700" fill="#FFFFFF">3</text>
        <text x="72" y="168" fontSize="9.5" fontWeight="700" fill="#1D4ED8">Cyclic +1 / Anti −1</text>

        <rect x="176" y="54" width="166" height="106" rx="8" fill="#F8FAFC" stroke="#CBD5E1" />
        <text x="186" y="76" fontSize="9.5" fontWeight="700" fill="#0F172A">Index Contraction:</text>
        <text x="186" y="94" fontSize="9.5" fill="#2563EB">ε_ijk ε_lmk = δ_il δ_jm − δ_im δ_jl</text>
        <text x="186" y="122" fontSize="9.5" fontWeight="700" fill="#B91C1C">Maxwell Stress Tensor:</text>
        <text x="186" y="138" fontSize="9.5" fill="#DC2626">T_ij = ε₀(E_i E_j − ½δ_ij E²)</text>
      </>
    );
  }

  if (kind === 'em-math-helmholtz') {
    return (
      <>
        <text x="16" y="22" fontSize="11" fontWeight="700" fill="#0F172A">
          Helmholtz Decomposition: F = −∇U + ∇ × W
        </text>
        <rect x="16" y="48" width="96" height="114" rx="8" fill="#EFF6FF" stroke="#BFDBFE" />
        <text x="26" y="66" fontSize="9.5" fontWeight="700" fill="#1D4ED8">Source (−∇U)</text>
        <MathArrow x1={64} y1={114} x2={92} y2={114} color="#DC2626" id="emm-hl1" />
        <MathArrow x1={64} y1={114} x2={36} y2={114} color="#DC2626" id="emm-hl2" />
        <MathArrow x1={64} y1={114} x2={64} y2={86} color="#DC2626" id="emm-hl3" />
        <MathArrow x1={64} y1={114} x2={64} y2={142} color="#DC2626" id="emm-hl4" />

        <text x="120" y="114" fontSize="16" fontWeight="700" fill="#334155">+</text>

        <rect x="140" y="48" width="96" height="114" rx="8" fill="#ECFDF5" stroke="#A7F3D0" />
        <text x="150" y="66" fontSize="9.5" fontWeight="700" fill="#047857">Curl (∇×W)</text>
        <circle cx="188" cy="114" r="24" fill="none" stroke="#059669" strokeWidth="2.2" />
        <MathArrow x1={212} y1={114} x2={212} y2={98} color="#059669" id="emm-hl5" />

        <text x="244" y="114" fontSize="16" fontWeight="700" fill="#334155">=</text>

        <rect x="264" y="48" width="80" height="114" rx="8" fill="#FFFBEB" stroke="#FDE68A" />
        <text x="278" y="66" fontSize="9.5" fontWeight="700" fill="#B45309">Total F</text>
        <text x="272" y="106" fontSize="9" fill="#92400E">∇·F fixes U</text>
        <text x="272" y="124" fontSize="9" fill="#92400E">∇×F fixes W</text>
      </>
    );
  }

  if (kind === 'em-math-bvp') {
    return (
      <>
        <text x="16" y="22" fontSize="11" fontWeight="700" fill="#0F172A">
          Dirichlet vs. Neumann Boundary Conditions on Cavity ∂V
        </text>
        <rect x="44" y="54" width="144" height="106" fill="#EFF6FF" stroke="#1E40AF" strokeWidth="3" />
        <line x1="44" y1="54" x2="188" y2="54" stroke="#DC2626" strokeWidth="4" />
        <text x="86" y="48" fontSize="9.5" fontWeight="700" fill="#DC2626">V = V₀ (Dirichlet)</text>
        <text x="72" y="110" fontSize="10" fontWeight="700" fill="#1E3A8A">∇²V = −ρ/ε₀</text>
        <text x="80" y="172" fontSize="9.5" fill="#1E40AF">V = 0 grounded</text>
        <rect x="206" y="54" width="136" height="106" rx="8" fill="#F8FAFC" stroke="#CBD5E1" />
        <text x="216" y="78" fontSize="9.5" fontWeight="700" fill="#0F172A">Uniqueness:</text>
        <text x="216" y="96" fontSize="9" fill="#334155">1st: V given on ∂V</text>
        <text x="216" y="114" fontSize="9" fill="#334155">2nd: ∂V/∂n or Q_i given</text>
        <text x="216" y="138" fontSize="9" fontWeight="700" fill="#047857">Hollow cavity V = const</text>
      </>
    );
  }

  // 'em-math-laplace-poisson'
  return (
    <>
      <text x="16" y="22" fontSize="11" fontWeight="700" fill="#0F172A">
        Laplace (∇²V = 0) vs. Poisson (∇²V = −ρ/ε₀) Profiles
      </text>
      <line x1="42" y1="152" x2="320" y2="152" stroke="#64748B" strokeWidth="1.5" />
      <line x1="42" y1="42" x2="42" y2="152" stroke="#64748B" strokeWidth="1.5" />
      <line x1="42" y1="152" x2="292" y2="68" stroke="#2563EB" strokeWidth="2.4" strokeDasharray="5 3" />
      <path d="M 42 152 Q 168 38 292 68" fill="none" stroke="#DC2626" strokeWidth="2.6" />
      <text x="204" y="120" fontSize="9.5" fontWeight="700" fill="#2563EB">Laplace (linear / flat)</text>
      <text x="108" y="64" fontSize="9.5" fontWeight="700" fill="#DC2626">Poisson (+ρ dome)</text>
      <text x="26" y="52" fontSize="9.5" fontWeight="700" fill="#0F172A">V</text>
    </>
  );
}

export function EmMathToolsPracticeSvgContent({
  diagram,
}: {
  diagram: Extract<NonNullable<PracticeQuestion['diagram']>, { title: string }>;
}) {
  if (diagram.kind === 'em-math-flux-gauss-q') {
    return (
      <>
        <text x="14" y="22" fontSize="10.5" fontWeight="700" fill="#0F172A">
          Closed Gaussian Cylinder Flux Partition
        </text>
        <ellipse cx="160" cy="54" rx="56" ry="16" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2" />
        <ellipse cx="160" cy="144" rx="56" ry="16" fill="#FEE2E2" stroke="#DC2626" strokeWidth="2" />
        <line x1="104" y1="54" x2="104" y2="144" stroke="#2563EB" strokeWidth="2" />
        <line x1="216" y1="54" x2="216" y2="144" stroke="#2563EB" strokeWidth="2" />
        <MathArrow x1={160} y1={54} x2={160} y2={26} color="#1D4ED8" strokeWidth={2.2} id="pq-em2-top" />
        <MathArrow x1={160} y1={144} x2={160} y2={172} color="#DC2626" strokeWidth={2.2} id="pq-em2-bot" />
        <MathArrow x1={216} y1={98} x2={252} y2={98} color="#059669" strokeWidth={2.2} id="pq-em2-side" />
        <text x="172" y="38" fontSize="9.5" fontWeight="700" fill="#1D4ED8">Φ_top = +14</text>
        <text x="172" y="176" fontSize="9.5" fontWeight="700" fill="#B91C1C">Φ_bot = −6</text>
        <text x="224" y="88" fontSize="9.5" fontWeight="700" fill="#047857">Φ_side = +28</text>
      </>
    );
  }

  if (diagram.kind === 'em-math-spherical-jacobian-q') {
    return (
      <>
        <text x="14" y="22" fontSize="10.5" fontWeight="700" fill="#0F172A">
          Spherical Latitude Ring Radius h_φ = r sin θ
        </text>
        <circle cx="140" cy="108" r="56" fill="#EFF6FF" stroke="#3B82F6" strokeWidth="1.8" />
        <line x1="140" y1="36" x2="140" y2="176" stroke="#64748B" strokeWidth="1.5" />
        <ellipse cx="140" cy="80" rx="48" ry="12" fill="none" stroke="#059669" strokeWidth="2" />
        <line x1="140" y1="108" x2="188" y2="80" stroke="#DC2626" strokeWidth="2.2" />
        <line x1="140" y1="80" x2="188" y2="80" stroke="#059669" strokeWidth="2.2" />
        <text x="145" y="90" fontSize="9.5" fontWeight="700" fill="#0F172A">60°</text>
        <text x="168" y="104" fontSize="9.5" fontWeight="700" fill="#DC2626">r = 3 m</text>
        <text x="196" y="76" fontSize="9.5" fontWeight="700" fill="#047857">h_φ = ?</text>
      </>
    );
  }

  // 'em-math-laplace-bvp-q'
  return (
    <>
      <text x="14" y="22" fontSize="10.5" fontWeight="700" fill="#0F172A">
        5-Point Discrete Laplace Relaxation Stencil (∇²V = 0)
      </text>
      <line x1="160" y1="54" x2="160" y2="158" stroke="#64748B" strokeWidth="1.8" />
      <line x1="88" y1="106" x2="232" y2="106" stroke="#64748B" strokeWidth="1.8" />
      <circle cx="160" cy="106" r="14" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2.2" />
      <circle cx="160" cy="54" r="11" fill="#FEF2F2" stroke="#DC2626" strokeWidth="1.8" />
      <circle cx="160" cy="158" r="11" fill="#ECFDF5" stroke="#059669" strokeWidth="1.8" />
      <circle cx="88" cy="106" r="11" fill="#FFFBEB" stroke="#D97706" strokeWidth="1.8" />
      <circle cx="232" cy="106" r="11" fill="#F1F5F9" stroke="#475569" strokeWidth="1.8" />
      <text x="150" y="110" fontSize="10" fontWeight="700" fill="#1E3A8A">V_C</text>
      <text x="148" y="38" fontSize="9.5" fontWeight="700" fill="#B91C1C">N: 12 V</text>
      <text x="148" y="179" fontSize="9.5" fontWeight="700" fill="#047857">S: 4 V</text>
      <text x="42" y="110" fontSize="9.5" fontWeight="700" fill="#B45309">W: 8 V</text>
      <text x="248" y="110" fontSize="9.5" fontWeight="700" fill="#334155">E: 0 V</text>
    </>
  );
}
