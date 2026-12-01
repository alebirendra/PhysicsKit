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

export const RIGID_BODY_DIAGRAM_KINDS = new Set<string>([
  'rb-motion',
  'rb-translation-rotation',
  'rb-rotational-ke',
  'rb-general-ke',
  'rb-rolling-dynamics',
  'rb-equations-motion',
  'rb-physical-pendulum',
  'rb-compound-pendulum',
  'rb-torsional-pendulum',
  'rb-gyroscope',
  'rb-precession-nutation',
  'rb-euler-equations',
  'rb-torque-free',
  'rb-symmetric-asymmetric',
  'rb-intermediate-axis',
]);

export function RigidBodyTopicSvgContent({
  kind,
  w,
  h,
}: {
  kind: TopicDiagramSpec['kind'];
  w: number;
  h: number;
}) {
  if (kind === 'rb-motion') {
    return (
      <>
        <path
          d="M 86 106 Q 112 46 212 60 Q 282 70 264 134 Q 246 176 146 164 Q 72 152 86 106 Z"
          fill="#EFF6FF"
          stroke="#2563EB"
          strokeWidth="2.2"
        />
        <circle cx="176" cy="112" r="5" fill="#0F172A" />
        <SvgArrow x1={176} y1={112} x2={232} y2={112} color="#059669" strokeWidth={2.5} id="rbm-vcm" />
        <text x="206" y="128" fontSize="10" fontWeight="700" fill="#059669">v_CM</text>

        <line x1="176" y1="112" x2="218" y2="76" stroke="#64748B" strokeWidth="1.6" strokeDasharray="4 3" />
        <circle cx="218" cy="76" r="4" fill="#DC2626" />
        <SvgArrow x1={218} y1={76} x2={274} y2={76} color="#059669" strokeWidth={1.8} dashed id="rbm-vcmi" />
        <SvgArrow x1={218} y1={76} x2={188} y2={42} color="#D97706" strokeWidth={2.1} id="rbm-rot" />
        <SvgArrow x1={218} y1={76} x2={244} y2={42} color="#DC2626" strokeWidth={2.6} id="rbm-vi" />
        <text x="196" y="100" fontSize="9.5" fontWeight="700" fill="#475569">rᵢ′</text>
        <text x="248" y="42" fontSize="10" fontWeight="700" fill="#DC2626">vᵢ = v_CM + ω×rᵢ′</text>
        <text x={w / 2} y={h - 12} fontSize="10" fontWeight="700" fill="#0F172A" textAnchor="middle">
          Pairwise distance dᵢⱼ stays strictly constant (6 DOF in 3D)
        </text>
      </>
    );
  }

  if (kind === 'rb-translation-rotation') {
    return (
      <>
        <line x1="28" y1="158" x2={w - 28} y2="158" stroke="#64748B" strokeWidth="2.2" />
        <circle cx="176" cy="102" r="56" fill="#DBEAFE" fillOpacity="0.65" stroke="#2563EB" strokeWidth="2.4" />
        <circle cx="176" cy="102" r="4" fill="#0F172A" />
        <circle cx="176" cy="158" r="5" fill="#DC2626" />

        <SvgArrow x1={176} y1={46} x2={272} y2={46} color="#059669" strokeWidth={2.6} id="rbtr-top" />
        <SvgArrow x1={176} y1={102} x2={224} y2={102} color="#2563EB" strokeWidth={2.4} id="rbtr-cm" />
        <text x="240" y="38" fontSize="10" fontWeight="700" fill="#059669">v_top = 2v_CM</text>
        <text x="232" y="106" fontSize="10" fontWeight="700" fill="#1D4ED8">v_CM = ωR</text>
        <text x="176" y="176" fontSize="10" fontWeight="700" fill="#DC2626" textAnchor="middle">
          Instantaneous Center (IC): v_contact = 0
        </text>
      </>
    );
  }

  if (kind === 'rb-rotational-ke') {
    const cx = 176;
    const cy = 104;
    return (
      <>
        <circle cx={cx} cy={cy} r="60" fill="#EFF6FF" stroke="#2563EB" strokeWidth="2.4" />
        <circle cx={cx} cy={cy} r="42" fill="none" stroke="#93C5FD" strokeWidth="7" strokeOpacity="0.65" />
        <circle cx={cx} cy={cy} r="5" fill="#0F172A" />
        <SvgArrow x1={cx} y1={cy - 42} x2={cx + 52} y2={cy - 42} color="#DC2626" strokeWidth={2.4} id="rbrke-v" />
        <text x={cx + 56} y={cy - 38} fontSize="10" fontWeight="700" fill="#DC2626">v = ωr</text>
        <path d="M 136 68 A 52 52 0 0 1 216 68" fill="none" stroke="#059669" strokeWidth="2.2" />
        <text x={cx} y={cy - 54} fontSize="10.5" fontWeight="700" fill="#059669" textAnchor="middle">ω</text>
        <text x={w / 2} y={h - 14} fontSize="10.5" fontWeight="700" fill="#1E40AF" textAnchor="middle">
          K_rot = ½ I ω² = ½ ωᵀ I ω
        </text>
      </>
    );
  }

  if (kind === 'rb-general-ke') {
    return (
      <>
        <rect x="44" y="42" width="124" height="24" rx="4" fill="#2563EB" />
        <text x="106" y="58" fontSize="10" fontWeight="700" fill="#FFFFFF" textAnchor="middle">K_trans = ½Mv_CM²</text>
        <rect x="172" y="42" width="84" height="24" rx="4" fill="#059669" />
        <text x="214" y="58" fontSize="10" fontWeight="700" fill="#FFFFFF" textAnchor="middle">K_rot = ½I_CMω²</text>
        <text x="272" y="58" fontSize="10.5" fontWeight="700" fill="#0F172A">= K_total</text>

        <circle cx="176" cy="126" r="40" fill="#EFF6FF" stroke="#2563EB" strokeWidth="2" />
        <line x1="68" y1="166" x2="284" y2="166" stroke="#64748B" strokeWidth="2" />
        <circle cx="176" cy="126" r="4" fill="#0F172A" />
        <circle cx="176" cy="166" r="4" fill="#DC2626" />
        <text x={w / 2} y="190" fontSize="10" fontWeight="700" fill="#0F172A" textAnchor="middle">
          Cross term vanishes identically: Σ mᵢ rᵢ′ = 0 ⇒ K = ½ I_IC ω²
        </text>
      </>
    );
  }

  if (kind === 'rb-rolling-dynamics') {
    return (
      <>
        <polygon points="48,164 294,164 294,64" fill="#F1F5F9" stroke="#64748B" strokeWidth="2" />
        <circle cx="176" cy="88" r="28" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2.4" />
        <circle cx="176" cy="88" r="3.5" fill="#0F172A" />
        <SvgArrow x1={176} y1={88} x2={176} y2={152} color="#0F172A" strokeWidth={2.2} id="rbrd-mg" />
        <SvgArrow x1={188} y1={114} x2={224} y2={100} color="#DC2626" strokeWidth={2.6} id="rbrd-fs" />
        <SvgArrow x1={188} y1={114} x2={166} y2={58} color="#059669" strokeWidth={2.2} id="rbrd-n" />
        <text x="184" y="148" fontSize="10" fontWeight="700" fill="#0F172A">Mg</text>
        <text x="228" y="98" fontSize="10" fontWeight="700" fill="#DC2626">f_s (torque f_s R)</text>
        <text x="148" y="54" fontSize="10" fontWeight="700" fill="#059669">N</text>
        <text x={w / 2} y="190" fontSize="10" fontWeight="700" fill="#1E40AF" textAnchor="middle">
          a_CM = g sinθ / (1 + c),   μ_crit = [c / (1 + c)] tanθ
        </text>
      </>
    );
  }

  if (kind === 'rb-equations-motion') {
    return (
      <>
        <line x1="176" y1="24" x2="176" y2="112" stroke="#475569" strokeWidth="2.2" />
        <circle cx="152" cy="112" r="38" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2.4" />
        <circle cx="152" cy="112" r="14" fill="#93C5FD" stroke="#1D4ED8" strokeWidth="1.6" />
        <SvgArrow x1={176} y1={112} x2={176} y2={62} color="#059669" strokeWidth={2.5} id="rbem-t" />
        <SvgArrow x1={152} y1={112} x2={152} y2={172} color="#DC2626" strokeWidth={2.5} id="rbem-mg" />
        <text x="186" y="72" fontSize="10.5" fontWeight="700" fill="#059669">Tension T</text>
        <text x="160" y="170" fontSize="10.5" fontWeight="700" fill="#DC2626">Mg</text>
        <text x="236" y="102" fontSize="10" fontWeight="700" fill="#1E40AF">Mg − T = Ma</text>
        <text x="236" y="122" fontSize="10" fontWeight="700" fill="#1E40AF">TR = I_CM α</text>
      </>
    );
  }

  if (kind === 'rb-physical-pendulum') {
    return (
      <>
        <line x1="126" y1="30" x2="226" y2="30" stroke="#334155" strokeWidth="3" />
        <line x1="176" y1="30" x2="176" y2="180" stroke="#94A3B8" strokeWidth="1.4" strokeDasharray="4 4" />
        <g transform="rotate(-20 176 36)">
          <ellipse cx="176" cy="108" rx="34" ry="82" fill="#EFF6FF" stroke="#2563EB" strokeWidth="2.2" />
          <circle cx="176" cy="36" r="5" fill="#0F172A" />
          <circle cx="176" cy="102" r="5" fill="#059669" />
          <circle cx="176" cy="146" r="4.5" fill="#D97706" />
          <text x="188" y="40" fontSize="9.5" fontWeight="700" fill="#0F172A">Pivot O</text>
          <text x="188" y="106" fontSize="9.5" fontWeight="700" fill="#059669">CM (d)</text>
          <text x="188" y="150" fontSize="9.5" fontWeight="700" fill="#B45309">L_eq = I/(Md)</text>
        </g>
        <text x={w / 2} y="196" fontSize="10" fontWeight="700" fill="#0F172A" textAnchor="middle">
          T = 2π √(I / Mgd) · Minimum period at d = k_CM
        </text>
      </>
    );
  }

  if (kind === 'rb-compound-pendulum') {
    return (
      <>
        <line x1="130" y1="28" x2="222" y2="28" stroke="#334155" strokeWidth="3" />
        <line x1="176" y1="32" x2="218" y2="148" stroke="#475569" strokeWidth="5" strokeLinecap="round" />
        <circle cx="176" cy="32" r="4.5" fill="#0F172A" />
        <circle cx="192" cy="76" r="4" fill="#D97706" />
        <circle cx="218" cy="148" r="16" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2.2" />
        <circle cx="204" cy="110" r="4.5" fill="#059669" />
        <text x="186" y="34" fontSize="9.5" fontWeight="700" fill="#0F172A">Pivot 1 (d₁)</text>
        <text x="216" y="114" fontSize="9.5" fontWeight="700" fill="#059669">System CM</text>
        <text x="202" y="78" fontSize="9.5" fontWeight="700" fill="#B45309">Kater Pivot 2 (d₂)</text>
        <text x={w / 2} y="192" fontSize="10" fontWeight="700" fill="#1E40AF" textAnchor="middle">
          T(d₁) = T(d₂) ⇒ d₁ + d₂ = L_eq = gT²/(4π²)
        </text>
      </>
    );
  }

  if (kind === 'rb-torsional-pendulum') {
    return (
      <>
        <line x1="120" y1="26" x2="232" y2="26" stroke="#334155" strokeWidth="3" />
        <line x1="176" y1="26" x2="176" y2="112" stroke="#D97706" strokeWidth="3" />
        <ellipse cx="176" cy="118" rx="76" ry="24" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2.2" />
        <line x1="176" y1="118" x2="242" y2="128" stroke="#DC2626" strokeWidth="2.2" />
        <line x1="176" y1="118" x2="252" y2="118" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="4 3" />
        <text x="256" y="128" fontSize="10" fontWeight="700" fill="#DC2626">θ</text>
        <text x="188" y="68" fontSize="10" fontWeight="700" fill="#B45309">Fiber (τ = −κθ)</text>
        <text x={w / 2} y="176" fontSize="10.5" fontWeight="700" fill="#1E40AF" textAnchor="middle">
          Isochronous harmonic twist: T = 2π √(I / κ)
        </text>
      </>
    );
  }

  if (kind === 'rb-gyroscope') {
    return (
      <>
        <line x1="88" y1="138" x2="88" y2="178" stroke="#334155" strokeWidth="3" />
        <polygon points="74,178 102,178 88,162" fill="#475569" />
        <line x1="88" y1="138" x2="250" y2="86" stroke="#475569" strokeWidth="4" strokeLinecap="round" />
        <ellipse cx="196" cy="103" rx="18" ry="44" transform="rotate(-18 196 103)" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2.4" />
        <SvgArrow x1={88} y1={138} x2={276} y2={78} color="#059669" strokeWidth={2.6} id="rbg-l" />
        <SvgArrow x1={196} y1={103} x2={196} y2={156} color="#0F172A" strokeWidth={2.2} id="rbg-mg" />
        <ellipse cx="196" cy="70" rx="68" ry="18" fill="none" stroke="#D97706" strokeWidth="2" strokeDasharray="5 3" />
        <text x="278" y="80" fontSize="10.5" fontWeight="700" fill="#059669">L_s</text>
        <text x="204" y="152" fontSize="10" fontWeight="700" fill="#0F172A">Mg</text>
        <text x="196" y="44" fontSize="10" fontWeight="700" fill="#B45309" textAnchor="middle">Precession circle Ω_p = Mgd / (I_s ω_s)</text>
      </>
    );
  }

  if (kind === 'rb-precession-nutation') {
    return (
      <>
        <ellipse cx="176" cy="102" rx="98" ry="46" fill="none" stroke="#CBD5E1" strokeWidth="1.5" strokeDasharray="4 4" />
        <ellipse cx="176" cy="120" rx="98" ry="46" fill="none" stroke="#CBD5E1" strokeWidth="1.5" strokeDasharray="4 4" />
        <path
          d="M 86 102 Q 108 142 132 102 Q 154 142 178 102 Q 202 142 224 102 Q 246 142 268 102"
          fill="none"
          stroke="#2563EB"
          strokeWidth="2.6"
        />
        <text x="86" y="88" fontSize="10" fontWeight="700" fill="#1D4ED8">θ_min</text>
        <text x="132" y="156" fontSize="10" fontWeight="700" fill="#DC2626">θ_max (nutation dip)</text>
        <text x={w / 2} y="186" fontSize="10" fontWeight="700" fill="#0F172A" textAnchor="middle">
          Zero-push release produces cusped precession + nodding θ(t)
        </text>
      </>
    );
  }

  if (kind === 'rb-euler-equations') {
    const ox = 154;
    const oy = 114;
    return (
      <>
        <SvgArrow x1={ox} y1={oy} x2={ox + 92} y2={oy + 14} color="#2563EB" strokeWidth={2.4} id="rbe-1" />
        <SvgArrow x1={ox} y1={oy} x2={ox + 56} y2={oy - 54} color="#059669" strokeWidth={2.4} id="rbe-2" />
        <SvgArrow x1={ox} y1={oy} x2={ox - 12} y2={oy - 82} color="#DC2626" strokeWidth={2.4} id="rbe-3" />
        <text x={ox + 96} y={oy + 18} fontSize="10" fontWeight="700" fill="#2563EB">ê₁ (I₁)</text>
        <text x={ox + 60} y={oy - 54} fontSize="10" fontWeight="700" fill="#059669">ê₂ (I₂)</text>
        <text x={ox - 8} y={oy - 84} fontSize="10" fontWeight="700" fill="#DC2626">ê₃ (I₃)</text>
        <text x={w / 2} y="188" fontSize="10" fontWeight="700" fill="#0F172A" textAnchor="middle">
          I₁ω̇₁ − (I₂ − I₃)ω₂ω₃ = τ₁  (cyclic in 1, 2, 3)
        </text>
      </>
    );
  }

  if (kind === 'rb-torque-free') {
    const cx = 176;
    const cy = 104;
    return (
      <>
        <ellipse cx={cx} cy={cy} rx="98" ry="62" fill="#EFF6FF" stroke="#2563EB" strokeWidth="2.2" />
        <ellipse cx={cx} cy={cy} rx="32" ry="18" fill="none" stroke="#059669" strokeWidth="2.2" />
        <ellipse cx={cx + 68} cy={cy} rx="14" ry="26" fill="none" stroke="#DC2626" strokeWidth="2" />
        <path d="M 102 68 Q 176 116 250 140" fill="none" stroke="#D97706" strokeWidth="2" strokeDasharray="4 3" />
        <path d="M 102 140 Q 176 92 250 68" fill="none" stroke="#D97706" strokeWidth="2" strokeDasharray="4 3" />
        <text x={cx} y={cy - 24} fontSize="9.5" fontWeight="700" fill="#059669" textAnchor="middle">Stable I₃ polhode</text>
        <text x={cx + 70} y={cy - 32} fontSize="9.5" fontWeight="700" fill="#DC2626" textAnchor="middle">I₁</text>
        <text x={w / 2} y="190" fontSize="10" fontWeight="700" fill="#1E40AF" textAnchor="middle">
          Constant K ellipsoid ∩ Constant L² sphere ⇒ closed polhodes
        </text>
      </>
    );
  }

  if (kind === 'rb-symmetric-asymmetric') {
    return (
      <>
        {/* Space cone */}
        <polygon points="168,144 128,44 208,44" fill="#EFF6FF" fillOpacity="0.6" stroke="#2563EB" strokeWidth="2" />
        {/* Body cone touching along omega */}
        <polygon points="168,144 208,44 268,66" fill="#DCFCE7" fillOpacity="0.7" stroke="#059669" strokeWidth="2" />
        <SvgArrow x1={168} y1={144} x2={168} y2={30} color="#2563EB" strokeWidth={2.5} id="rbsa-l" />
        <SvgArrow x1={168} y1={144} x2={212} y2={42} color="#DC2626" strokeWidth={2.5} id="rbsa-w" />
        <SvgArrow x1={168} y1={144} x2={244} y2={58} color="#059669" strokeWidth={2.2} id="rbsa-e3" />
        <text x="156" y="34" fontSize="10" fontWeight="700" fill="#2563EB" textAnchor="end">L (fixed)</text>
        <text x="214" y="36" fontSize="10" fontWeight="700" fill="#DC2626">ω</text>
        <text x="252" y="58" fontSize="10" fontWeight="700" fill="#059669">ê₃</text>
        <text x={w / 2} y="188" fontSize="10" fontWeight="700" fill="#0F172A" textAnchor="middle">
          Body cone rolls without slipping around space cone along ω
        </text>
      </>
    );
  }

  // rb-intermediate-axis
  return (
    <>
      <line x1="92" y1="104" x2="260" y2="104" stroke="#64748B" strokeWidth="5" strokeLinecap="round" />
      <line x1="176" y1="104" x2="176" y2="52" stroke="#64748B" strokeWidth="5" strokeLinecap="round" />
      <circle cx="176" cy="104" r="5" fill="#0F172A" />
      <SvgArrow x1={176} y1={52} x2={232} y2={52} color="#DC2626" strokeWidth={2.4} id="rbia-flip" />
      <path d="M 140 76 C 110 42, 242 42, 212 76" fill="none" stroke="#D97706" strokeWidth="2.2" strokeDasharray="5 3" />
      <text x="176" y="34" fontSize="10" fontWeight="700" fill="#DC2626" textAnchor="middle">
        Intermediate Axis I₂ flips 180° repeatedly!
      </text>
      <text x={w / 2} y="156" fontSize="10" fontWeight="700" fill="#059669" textAnchor="middle">
        σ = ω₀ √[(I₂ − I₁)(I₃ − I₂) / (I₁ I₃)] &gt; 0
      </text>
      <text x={w / 2} y="178" fontSize="9.5" fill="#475569" textAnchor="middle">
        Minor (I₁) &amp; Major (I₃) axes oscillate stably without flipping
      </text>
    </>
  );
}

export function RigidBodyPracticeSvgContent({
  diagram,
}: {
  diagram: Extract<PracticeQuestion['diagram'], { title: string }>;
}) {
  if (diagram.kind === 'rb-rolling-incline') {
    return (
      <>
        <polygon points="40,164 286,164 286,58" fill="#F1F5F9" stroke="#64748B" strokeWidth="2" />
        <circle cx="172" cy="82" r="28" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2.4" />
        <circle cx="172" cy="82" r="3.5" fill="#0F172A" />
        <SvgArrow x1={184} y1={108} x2={220} y2={93} color="#DC2626" strokeWidth={2.4} id="pq-rbri-fs" />
        <text x="224" y="90" fontSize="10" fontWeight="700" fill="#DC2626">f_s</text>
        <text x="86" y="154" fontSize="10" fontWeight="700" fill="#334155">30°</text>
        <text x="160" y="186" fontSize="10" fontWeight="700" fill="#1E40AF" textAnchor="middle">
          Solid cylinder (c = 1/2), M = 6.0 kg, pure rolling
        </text>
      </>
    );
  }

  if (diagram.kind === 'rb-physical-pendulum-q') {
    return (
      <>
        <line x1="112" y1="28" x2="208" y2="28" stroke="#334155" strokeWidth="3" />
        <rect x="155" y="28" width="10" height="122" rx="3" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2" />
        <circle cx="160" cy="30" r="4.5" fill="#0F172A" />
        <circle cx="160" cy="89" r="4" fill="#059669" />
        <text x="172" y="42" fontSize="10" fontWeight="700" fill="#0F172A">End Pivot O</text>
        <text x="172" y="92" fontSize="10" fontWeight="700" fill="#059669">CM (d = L/2 = 0.75 m)</text>
        <text x="160" y="178" fontSize="10" fontWeight="700" fill="#1E40AF" textAnchor="middle">
          Uniform rod L = 1.50 m: find L_eq = I/(Md)
        </text>
      </>
    );
  }

  // rb-gyroscope-precession
  return (
    <>
      <line x1="78" y1="126" x2="78" y2="164" stroke="#334155" strokeWidth="3" />
      <line x1="78" y1="126" x2="236" y2="86" stroke="#475569" strokeWidth="4" />
      <ellipse cx="184" cy="99" rx="16" ry="38" transform="rotate(-14 184 99)" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2.2" />
      <SvgArrow x1={78} y1={126} x2={266} y2={78} color="#059669" strokeWidth={2.5} id="pq-rbgp-l" />
      <text x="242" y="74" fontSize="10" fontWeight="700" fill="#059669">ω_s = 100 rad/s</text>
      <text x="134" y="138" fontSize="10" fontWeight="700" fill="#1E40AF">d = 0.20 m, M = 1.0 kg</text>
      <text x="160" y="182" fontSize="10" fontWeight="700" fill="#0F172A" textAnchor="middle">
        I_s = 0.010 kg·m² · Find steady Ω_p
      </text>
    </>
  );
}
