import type { PracticeQuestion, TopicDiagramSpec } from '../../types/physics';

function SvgArrow({
  x1,
  y1,
  x2,
  y2,
  color,
  strokeWidth = 2.5,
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

export const MOMENT_INERTIA_DIAGRAM_KINDS = new Set<string>([
  'moi-definition',
  'moi-continuous',
  'moi-gyration',
  'moi-parallel-axis',
  'moi-perpendicular-axis',
  'moi-rods',
  'moi-rings',
  'moi-disks',
  'moi-cylinders',
  'moi-spheres',
  'moi-spherical-shells',
  'moi-composite',
  'moi-products',
  'moi-tensor',
]);

export function MomentOfInertiaTopicSvgContent({
  kind,
  w,
  h,
}: {
  kind: TopicDiagramSpec['kind'];
  w: number;
  h: number;
}) {
  if (kind === 'moi-definition') {
    return (
      <>
        <ellipse cx="176" cy="112" rx="108" ry="62" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="1.8" />
        <line x1="176" y1="22" x2="176" y2="190" stroke="#0F172A" strokeWidth="2.4" strokeDasharray="5 3" />
        <circle cx="176" cy="112" r="4" fill="#0F172A" />
        <text x="184" y="34" fontSize="10.5" fontWeight="700" fill="#0F172A">Axis</text>

        <circle cx="248" cy="84" r="9" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2" />
        <text x="262" y="88" fontSize="10" fontWeight="700" fill="#1D4ED8">m₁</text>
        <line x1="176" y1="84" x2="239" y2="84" stroke="#2563EB" strokeWidth="2" />
        <text x="208" y="78" fontSize="10" fontWeight="700" fill="#2563EB" textAnchor="middle">r₁</text>

        <circle cx="104" cy="134" r="11" fill="#DCFCE7" stroke="#059669" strokeWidth="2" />
        <text x="82" y="154" fontSize="10" fontWeight="700" fill="#047857">m₂</text>
        <line x1="176" y1="134" x2="115" y2="134" stroke="#059669" strokeWidth="2" />
        <text x="145" y="128" fontSize="10" fontWeight="700" fill="#059669" textAnchor="middle">r₂</text>

        <text x={w / 2} y="196" fontSize="10.5" fontWeight="700" fill="#0F172A" textAnchor="middle">
          I = Σ mᵢ rᵢ²  (weights far from axis dominate)
        </text>
      </>
    );
  }

  if (kind === 'moi-continuous') {
    return (
      <>
        <ellipse cx="180" cy="108" rx="108" ry="60" fill="#EFF6FF" stroke="#2563EB" strokeWidth="2" />
        <line x1="180" y1="24" x2="180" y2="186" stroke="#0F172A" strokeWidth="2.2" />
        {/* Highlighted mass element dm at perpendicular radius r */}
        <rect x="234" y="88" width="18" height="22" rx="3" fill="#DC2626" stroke="#991B1B" strokeWidth="1.5" />
        <line x1="180" y1="99" x2="234" y2="99" stroke="#DC2626" strokeWidth="2.2" />
        <text x="207" y="92" fontSize="10" fontWeight="700" fill="#DC2626" textAnchor="middle">r⊥</text>
        <text x="260" y="102" fontSize="10.5" fontWeight="700" fill="#991B1B">dm = ρ dV</text>
        <text x={w / 2} y="194" fontSize="10.5" fontWeight="700" fill="#1E40AF" textAnchor="middle">
          I = ∫ r² dm = ∫ r² ρ dV
        </text>
      </>
    );
  }

  if (kind === 'moi-gyration') {
    const cx = 178;
    const cy = 104;
    return (
      <>
        <ellipse cx={cx} cy={cy} rx="104" ry="56" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="1.8" />
        <circle cx={cx} cy={cy} r="58" fill="none" stroke="#D97706" strokeWidth="2.6" strokeDasharray="6 4" />
        <circle cx={cx} cy={cy} r="4.5" fill="#0F172A" />
        <SvgArrow x1={cx} y1={cy} x2={cx + 58} y2={cy} color="#D97706" strokeWidth={2.4} id="mg-k" />
        <text x={cx + 30} y={cy - 9} fontSize="10.5" fontWeight="700" fill="#B45309" textAnchor="middle">k = √(I/M)</text>
        <text x={cx} y="34" fontSize="10" fontWeight="700" fill="#475569" textAnchor="middle">Extended body (mass M, inertia I)</text>
        <text x={w / 2} y="188" fontSize="10" fontWeight="700" fill="#B45309" textAnchor="middle">
          Thin ring of mass M at radius k matches I = Mk²
        </text>
      </>
    );
  }

  if (kind === 'moi-parallel-axis') {
    return (
      <>
        <ellipse cx="172" cy="108" rx="92" ry="54" fill="#EFF6FF" stroke="#2563EB" strokeWidth="2" />
        {/* CM axis */}
        <line x1="172" y1="30" x2="172" y2="180" stroke="#059669" strokeWidth="2.5" />
        <circle cx="172" cy="108" r="5" fill="#059669" />
        <text x="166" y="24" fontSize="10" fontWeight="700" fill="#059669" textAnchor="end">CM Axis (I_CM)</text>

        {/* Parallel shifted axis */}
        <line x1="252" y1="30" x2="252" y2="180" stroke="#DC2626" strokeWidth="2.5" strokeDasharray="5 3" />
        <circle cx="252" cy="108" r="4.5" fill="#DC2626" />
        <text x="256" y="24" fontSize="10" fontWeight="700" fill="#DC2626">Parallel Axis (I)</text>

        <SvgArrow x1={174} y1={108} x2={249} y2={108} color="#0F172A" strokeWidth={2.2} id="mpa-d" />
        <text x="212" y="99" fontSize="11" fontWeight="700" fill="#0F172A" textAnchor="middle">d</text>
        <text x={w / 2} y="196" fontSize="10.5" fontWeight="700" fill="#0F172A" textAnchor="middle">
          I = I_CM + M d²  (I is minimum through CM)
        </text>
      </>
    );
  }

  if (kind === 'moi-perpendicular-axis') {
    const ox = 178;
    const oy = 116;
    return (
      <>
        {/* Thin planar lamina skewed in xy plane */}
        <polygon points="82,136 226,154 276,96 132,78" fill="#EFF6FF" stroke="#2563EB" strokeWidth="2" />
        <circle cx={ox} cy={oy} r="4.5" fill="#0F172A" />
        <SvgArrow x1={ox} y1={oy} x2={292} y2={129} color="#059669" strokeWidth={2.2} id="mpax-x" />
        <SvgArrow x1={ox} y1={oy} x2={220} y2={66} color="#D97706" strokeWidth={2.2} id="mpax-y" />
        <SvgArrow x1={ox} y1={oy} x2={ox} y2={28} color="#DC2626" strokeWidth={2.6} id="mpax-z" />
        <text x="296" y="132" fontSize="10.5" fontWeight="700" fill="#059669">x (I_x)</text>
        <text x="226" y="64" fontSize="10.5" fontWeight="700" fill="#D97706">y (I_y)</text>
        <text x={ox + 8} y="34" fontSize="10.5" fontWeight="700" fill="#DC2626">z (I_z = I_x + I_y)</text>
        <text x={w / 2} y="188" fontSize="10" fontWeight="700" fill="#334155" textAnchor="middle">
          Valid only for flat planar laminas (z = 0)
        </text>
      </>
    );
  }

  if (kind === 'moi-rods') {
    return (
      <>
        {/* Rod center axis */}
        <rect x="64" y="54" width="228" height="14" rx="4" fill="#DBEAFE" stroke="#2563EB" strokeWidth="1.8" />
        <line x1="178" y1="30" x2="178" y2="88" stroke="#059669" strokeWidth="2.4" />
        <text x="186" y="42" fontSize="10" fontWeight="700" fill="#059669">Center: I = (1/12)ML²</text>

        {/* Rod end axis */}
        <rect x="64" y="128" width="228" height="14" rx="4" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.8" />
        <line x1="64" y1="104" x2="64" y2="162" stroke="#DC2626" strokeWidth="2.4" />
        <text x="74" y="116" fontSize="10" fontWeight="700" fill="#DC2626">End: I = (1/3)ML² (4× center)</text>
        <text x={w / 2} y="188" fontSize="10" fill="#475569" textAnchor="middle">
          I_end = (1/12)ML² + M(L/2)² = (1/3)ML²
        </text>
      </>
    );
  }

  if (kind === 'moi-rings') {
    return (
      <>
        {/* Ring around symmetry z-axis */}
        <circle cx="102" cy="102" r="48" fill="none" stroke="#2563EB" strokeWidth="9" />
        <circle cx="102" cy="102" r="4" fill="#0F172A" />
        <text x="102" y="34" fontSize="10" fontWeight="700" fill="#1D4ED8" textAnchor="middle">Symmetry Axis z</text>
        <text x="102" y="176" fontSize="10.5" fontWeight="700" fill="#1D4ED8" textAnchor="middle">I_z = MR²</text>

        {/* Ring about diameter */}
        <circle cx="254" cy="102" r="48" fill="none" stroke="#059669" strokeWidth="9" />
        <line x1="194" y1="102" x2="314" y2="102" stroke="#DC2626" strokeWidth="2.2" strokeDasharray="4 3" />
        <text x="254" y="34" fontSize="10" fontWeight="700" fill="#047857" textAnchor="middle">Diameter Axis</text>
        <text x="254" y="176" fontSize="10.5" fontWeight="700" fill="#DC2626" textAnchor="middle">I_dia = ½MR²</text>
      </>
    );
  }

  if (kind === 'moi-disks') {
    return (
      <>
        {/* Concentric annular ring integration */}
        <circle cx="110" cy="104" r="54" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2" />
        <circle cx="110" cy="104" r="36" fill="none" stroke="#DC2626" strokeWidth="7" strokeOpacity="0.7" />
        <circle cx="110" cy="104" r="4" fill="#0F172A" />
        <SvgArrow x1={110} y1={104} x2={146} y2={104} color="#DC2626" strokeWidth={2} id="md-r" />
        <text x="110" y="30" fontSize="10" fontWeight="700" fill="#1D4ED8" textAnchor="middle">Annular Slice dm</text>
        <text x="110" y="182" fontSize="10.5" fontWeight="700" fill="#1D4ED8" textAnchor="middle">I_z = ½MR²</text>

        {/* Diameter of disk */}
        <circle cx="256" cy="104" r="54" fill="#DCFCE7" stroke="#059669" strokeWidth="2" />
        <line x1="192" y1="104" x2="320" y2="104" stroke="#DC2626" strokeWidth="2.4" strokeDasharray="5 3" />
        <text x="256" y="30" fontSize="10" fontWeight="700" fill="#047857" textAnchor="middle">Diameter (Perp-Axis)</text>
        <text x="256" y="182" fontSize="10.5" fontWeight="700" fill="#DC2626" textAnchor="middle">I_dia = ¼MR²</text>
      </>
    );
  }

  if (kind === 'moi-cylinders') {
    return (
      <>
        {/* Solid cylinder */}
        <ellipse cx="104" cy="60" rx="44" ry="14" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2" />
        <path d="M 60 60 L 60 144 A 44 14 0 0 0 148 144 L 148 60" fill="#EFF6FF" stroke="#2563EB" strokeWidth="2" />
        <line x1="104" y1="30" x2="104" y2="168" stroke="#0F172A" strokeWidth="2" strokeDasharray="4 3" />
        <text x="104" y="188" fontSize="10" fontWeight="700" fill="#1D4ED8" textAnchor="middle">Solid: ½MR²</text>

        {/* Annular thick-walled cylinder */}
        <ellipse cx="254" cy="60" rx="48" ry="15" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" />
        <ellipse cx="254" cy="60" rx="22" ry="7" fill="#FFFFFF" stroke="#D97706" strokeWidth="1.6" />
        <path d="M 206 60 L 206 144 A 48 15 0 0 0 302 144 L 302 60" fill="#FFFBEB" stroke="#D97706" strokeWidth="2" />
        <line x1="254" y1="30" x2="254" y2="168" stroke="#0F172A" strokeWidth="2" strokeDasharray="4 3" />
        <text x="254" y="188" fontSize="10" fontWeight="700" fill="#B45309" textAnchor="middle">Hollow: ½M(R₁² + R₂²)</text>
      </>
    );
  }

  if (kind === 'moi-spheres') {
    return (
      <>
        <circle cx="176" cy="102" r="58" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2.2" />
        {/* Disk slice at height z */}
        <ellipse cx="176" cy="76" rx="51" ry="12" fill="#93C5FD" fillOpacity="0.65" stroke="#1D4ED8" strokeWidth="1.8" />
        <line x1="176" y1="22" x2="176" y2="180" stroke="#0F172A" strokeWidth="2.2" strokeDasharray="5 3" />
        <line x1="176" y1="102" x2="227" y2="76" stroke="#DC2626" strokeWidth="2" />
        <text x="206" y="102" fontSize="10" fontWeight="700" fill="#DC2626">R</text>
        <text x="234" y="78" fontSize="10" fontWeight="700" fill="#1E40AF">r = √(R² − z²)</text>
        <text x={w / 2} y="196" fontSize="10.5" fontWeight="700" fill="#1D4ED8" textAnchor="middle">
          Solid Sphere: I = (2/5)MR² = 0.40 MR²
        </text>
      </>
    );
  }

  if (kind === 'moi-spherical-shells') {
    return (
      <>
        <circle cx="176" cy="102" r="58" fill="#FEF3C7" fillOpacity="0.55" stroke="#D97706" strokeWidth="6" />
        <circle cx="176" cy="102" r="50" fill="#FFFFFF" stroke="#F59E0B" strokeWidth="1.2" strokeDasharray="3 3" />
        {/* Equatorial band element */}
        <ellipse cx="176" cy="82" rx="52" ry="11" fill="none" stroke="#DC2626" strokeWidth="3.2" />
        <line x1="176" y1="22" x2="176" y2="180" stroke="#0F172A" strokeWidth="2.2" strokeDasharray="5 3" />
        <text x="238" y="84" fontSize="10" fontWeight="700" fill="#DC2626">Ring strip dm</text>
        <text x={w / 2} y="196" fontSize="10.5" fontWeight="700" fill="#B45309" textAnchor="middle">
          Spherical Shell: I = (2/3)MR² ≈ 0.67 MR²
        </text>
      </>
    );
  }

  if (kind === 'moi-composite') {
    return (
      <>
        {/* Plate with circular cutout */}
        <rect x="74" y="54" width="212" height="96" rx="6" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2.2" />
        <circle cx="226" cy="102" r="28" fill="#FFFFFF" stroke="#DC2626" strokeWidth="2.2" strokeDasharray="5 3" />
        <circle cx="180" cy="102" r="4.5" fill="#059669" />
        <line x1="180" y1="30" x2="180" y2="172" stroke="#059669" strokeWidth="2" strokeDasharray="4 3" />
        <text x="132" y="80" fontSize="10" fontWeight="700" fill="#1D4ED8">+I_plate</text>
        <text x="226" y="106" fontSize="10" fontWeight="700" fill="#DC2626" textAnchor="middle">−I_hole</text>
        <text x={w / 2} y="192" fontSize="10.5" fontWeight="700" fill="#0F172A" textAnchor="middle">
          I_total = Σ (I_CM,i + mᵢ dᵢ²)  (holes subtract)
        </text>
      </>
    );
  }

  if (kind === 'moi-products') {
    const ox = 180;
    const oy = 104;
    return (
      <>
        <line x1="56" y1={oy} x2={w - 46} y2={oy} stroke="#64748B" strokeWidth="1.6" />
        <line x1={ox} y1="22" x2={ox} y2={h - 24} stroke="#64748B" strokeWidth="1.6" />
        {/* Q1 & Q3 (+xy) vs Q2 & Q4 (-xy) */}
        <circle cx={ox + 58} cy={oy - 44} r="8" fill="#2563EB" />
        <circle cx={ox - 58} cy={oy + 44} r="8" fill="#2563EB" />
        <text x={ox + 72} y={oy - 42} fontSize="10" fontWeight="700" fill="#2563EB">(+x, +y): P_xy &gt; 0</text>
        <text x={ox - 72} y={oy + 48} fontSize="10" fontWeight="700" fill="#2563EB" textAnchor="end">(−x, −y): P_xy &gt; 0</text>
        <text x={w / 2} y="196" fontSize="10" fontWeight="700" fill="#0F172A" textAnchor="middle">
          I_xy = −∫ x y dm  (vanishes on symmetry planes)
        </text>
      </>
    );
  }

  // moi-tensor
  const cx = 132;
  const cy = 110;
  return (
    <>
      {/* Spinning skewed rotor showing omega vs misaligned L */}
      <line x1={cx} y1="26" x2={cx} y2="180" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="4 3" />
      <line x1="74" y1="68" x2="190" y2="152" stroke="#475569" strokeWidth="5" strokeLinecap="round" />
      <circle cx="74" cy="68" r="8" fill="#DC2626" />
      <circle cx="190" cy="152" r="8" fill="#DC2626" />
      <SvgArrow x1={cx} y1={cy} x2={cx} y2={38} color="#059669" strokeWidth={2.6} id="mt-w" />
      <SvgArrow x1={cx} y1={cy} x2={cx + 58} y2={48} color="#2563EB" strokeWidth={2.8} id="mt-l" />
      <text x={cx - 10} y="48" fontSize="10.5" fontWeight="700" fill="#059669" textAnchor="end">ω</text>
      <text x={cx + 64} y="50" fontSize="10.5" fontWeight="700" fill="#2563EB">L = I·ω</text>

      {/* Compact 3x3 Tensor Card */}
      <rect x="218" y="48" width="122" height="106" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
      <text x="279" y="68" fontSize="10" fontWeight="700" fill="#0F172A" textAnchor="middle">3×3 Inertia Tensor</text>
      <text x="279" y="92" fontSize="10" fontFamily="monospace" fill="#1E40AF" textAnchor="middle">[ Ixx  Ixy  Ixz ]</text>
      <text x="279" y="112" fontSize="10" fontFamily="monospace" fill="#1E40AF" textAnchor="middle">[ Iyx  Iyy  Iyz ]</text>
      <text x="279" y="132" fontSize="10" fontFamily="monospace" fill="#1E40AF" textAnchor="middle">[ Izx  Izy  Izz ]</text>
    </>
  );
}

export function MomentOfInertiaPracticeSvgContent({
  diagram,
}: {
  diagram: Extract<PracticeQuestion['diagram'], { title: string }>;
}) {
  if (diagram.kind === 'moi-parallel-shift') {
    return (
      <>
        <circle cx="136" cy="96" r="52" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2.2" />
        <circle cx="136" cy="96" r="4" fill="#059669" />
        <line x1="136" y1="26" x2="136" y2="168" stroke="#059669" strokeWidth="2.2" />
        <text x="132" y="20" fontSize="9.5" fontWeight="700" fill="#059669" textAnchor="end">CM Axis</text>

        <line x1="188" y1="26" x2="188" y2="168" stroke="#DC2626" strokeWidth="2.4" strokeDasharray="5 3" />
        <circle cx="188" cy="96" r="4" fill="#DC2626" />
        <text x="194" y="20" fontSize="9.5" fontWeight="700" fill="#DC2626">Rim Axis (d = R)</text>

        <SvgArrow x1={138} y1={96} x2={184} y2={96} color="#0F172A" strokeWidth={2} id="pq-mps-d" />
        <text x="161" y="88" fontSize="10" fontWeight="700" fill="#0F172A" textAnchor="middle">R</text>
        <text x="242" y="92" fontSize="10" fontWeight="700" fill="#1E40AF">M = 4.0 kg</text>
        <text x="242" y="108" fontSize="10" fontWeight="700" fill="#1E40AF">R = 0.50 m</text>
      </>
    );
  }

  if (diagram.kind === 'moi-composite-cutout') {
    return (
      <>
        <circle cx="152" cy="98" r="64" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2.2" />
        <circle cx="184" cy="98" r="32" fill="#FFFFFF" stroke="#DC2626" strokeWidth="2.2" strokeDasharray="5 3" />
        <circle cx="152" cy="98" r="4" fill="#0F172A" />
        <circle cx="184" cy="98" r="3.5" fill="#DC2626" />
        <line x1="152" y1="98" x2="184" y2="98" stroke="#DC2626" strokeWidth="1.8" />
        <text x="168" y="90" fontSize="9.5" fontWeight="700" fill="#DC2626" textAnchor="middle">R/2</text>
        <text x="152" y="182" fontSize="10" fontWeight="700" fill="#0F172A" textAnchor="middle">
          Disk (R, M_full) with tangent hole (r = R/2) about center O
        </text>
      </>
    );
  }

  // moi-product-weights
  const ox = 160;
  const oy = 96;
  return (
    <>
      <line x1="40" y1={oy} x2="280" y2={oy} stroke="#64748B" strokeWidth="1.5" />
      <line x1={ox} y1="20" x2={ox} y2="172" stroke="#64748B" strokeWidth="1.5" />
      <circle cx={ox + 56} cy={oy - 40} r="7" fill="#2563EB" />
      <circle cx={ox - 56} cy={oy + 40} r="7" fill="#2563EB" />
      <text x={ox + 66} y={oy - 36} fontSize="10" fontWeight="700" fill="#1D4ED8">m = 2 kg at (+1, +2)</text>
      <text x={ox - 66} y={oy + 44} fontSize="10" fontWeight="700" fill="#1D4ED8" textAnchor="end">m = 2 kg at (−1, −2)</text>
      <text x={ox} y="186" fontSize="10" fontWeight="700" fill="#0F172A" textAnchor="middle">
        Find product of inertia I_xy = −Σ mᵢ xᵢ yᵢ
      </text>
    </>
  );
}
