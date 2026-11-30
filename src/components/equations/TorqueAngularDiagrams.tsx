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

export const TORQUE_ANGULAR_DIAGRAM_KINDS = new Set<string>([
  'torque-moment-force',
  'torque-moment-arm',
  'angmom-particle',
  'angmom-system',
  'angmom-torque-theorem',
  'angmom-conservation',
  'angmom-impulse',
  'angmom-origins',
  'angmom-orbital-spin',
  'angmom-applications',
]);

export function TorqueAngularTopicSvgContent({
  kind,
  w,
  h,
}: {
  kind: TopicDiagramSpec['kind'];
  w: number;
  h: number;
}) {
  if (kind === 'torque-moment-force') {
    return (
      <>
        {/* Pivot and rigid wrench bar */}
        <line x1="68" y1="138" x2="230" y2="96" stroke="#CBD5E1" strokeWidth="14" strokeLinecap="round" />
        <circle cx="68" cy="138" r="6" fill="#0F172A" />
        <text x="54" y="156" fontSize="11" fontWeight="700" fill="#0F172A">O (Pivot)</text>

        {/* Position vector r and Force vector F */}
        <SvgArrow x1={68} y1={138} x2={224} y2={98} color="#2563EB" strokeWidth={2.5} id="tmf-r" />
        <text x="148" y="132" fontSize="11" fontWeight="700" fill="#2563EB">r</text>

        <SvgArrow x1={230} y1={96} x2={292} y2={38} color="#DC2626" strokeWidth={2.6} id="tmf-f" />
        <text x="296" y="42" fontSize="11" fontWeight="700" fill="#DC2626">F</text>

        {/* Radial & Tangential force components */}
        <SvgArrow x1={230} y1={96} x2={278} y2={84} color="#64748B" strokeWidth={1.8} dashed id="tmf-fr" />
        <SvgArrow x1={230} y1={96} x2={216} y2={42} color="#059669" strokeWidth={2.3} id="tmf-ft" />
        <text x="190" y="54" fontSize="10" fontWeight="700" fill="#059669">F⊥ = F sinφ</text>
        <text x="274" y="96" fontSize="9.5" fill="#475569">F∥ (no τ)</text>

        {/* Out-of-page CCW torque symbol */}
        <circle cx="68" cy="60" r="14" fill="#EFF6FF" stroke="#2563EB" strokeWidth="1.8" />
        <circle cx="68" cy="60" r="3.5" fill="#2563EB" />
        <text x="90" y="64" fontSize="10" fontWeight="700" fill="#1D4ED8">τ = r × F (+z out of page)</text>
      </>
    );
  }

  if (kind === 'torque-moment-arm') {
    return (
      <>
        {/* Pivot O */}
        <circle cx="72" cy="138" r="6" fill="#0F172A" />
        <text x="64" y="156" fontSize="11" fontWeight="700" fill="#0F172A">O</text>

        {/* Extended Line of Action */}
        <line x1="120" y1="184" x2="318" y2="28" stroke="#FCA5A5" strokeWidth="1.8" strokeDasharray="5 4" />
        <text x="274" y="34" fontSize="9.5" fontWeight="600" fill="#B91C1C">Line of action</text>

        {/* Position r */}
        <SvgArrow x1={72} y1={138} x2={228} y2={98} color="#2563EB" strokeWidth={2.5} id="tma-r" />
        <text x="148" y="132" fontSize="11" fontWeight="700" fill="#2563EB">r</text>

        {/* Force F along line of action */}
        <SvgArrow x1={232} y1={96} x2={290} y2={50} color="#DC2626" strokeWidth={2.6} id="tma-f" />
        <text x="294" y="58" fontSize="11" fontWeight="700" fill="#DC2626">F</text>

        {/* Moment arm perpendicular r_perp from O to line of action */}
        <line x1="72" y1="138" x2="132" y2="174" stroke="#059669" strokeWidth="0" />
        <line x1="72" y1="138" x2="152" y2="158" stroke="#059669" strokeWidth="2.4" strokeDasharray="4 3" />
        <rect x="144" y="148" width="9" height="9" fill="none" stroke="#059669" strokeWidth="1.4" />
        <text x="108" y="174" fontSize="10.5" fontWeight="700" fill="#059669">r⊥ = r sinφ</text>

        <text x={w / 2} y="24" fontSize="10.5" fontWeight="700" fill="#0F172A" textAnchor="middle">
          τ = r⊥ F = (perpendicular lever arm) × (force)
        </text>
      </>
    );
  }

  if (kind === 'angmom-particle') {
    return (
      <>
        {/* Straight trajectory y = 62 px */}
        <line x1="36" y1="62" x2="324" y2="62" stroke="#94A3B8" strokeWidth="1.8" strokeDasharray="5 4" />
        <circle cx="88" cy="154" r="5" fill="#0F172A" />
        <text x="78" y="172" fontSize="11" fontWeight="700" fill="#0F172A">O</text>

        {/* Swept equal area triangles */}
        <polygon points="88,154 110,62 178,62" fill="#DBEAFE" opacity="0.7" />
        <polygon points="88,154 200,62 268,62" fill="#D1FAE5" opacity="0.7" />

        {/* Moment arm r_perp */}
        <line x1="88" y1="154" x2="88" y2="62" stroke="#059669" strokeWidth="2" strokeDasharray="4 3" />
        <text x="58" y="112" fontSize="10" fontWeight="700" fill="#059669">r⊥</text>

        {/* Position r and momentum p */}
        <SvgArrow x1={88} y1={154} x2={200} y2={62} color="#2563EB" strokeWidth={2.4} id="amp-r" />
        <circle cx="200" cy="62" r="5.5" fill="#0F172A" />
        <SvgArrow x1={200} y1={62} x2={272} y2={62} color="#DC2626" strokeWidth={2.6} id="amp-p" />

        <text x="152" y="122" fontSize="10.5" fontWeight="700" fill="#2563EB">r(t)</text>
        <text x="234" y="48" fontSize="10.5" fontWeight="700" fill="#DC2626">p = m v</text>
        <text x={w / 2} y="24" fontSize="10.5" fontWeight="700" fill="#0F172A" textAnchor="middle">
          L = r × p = −r⊥ p k̂ (constant along straight path!)
        </text>
      </>
    );
  }

  if (kind === 'angmom-system') {
    return (
      <>
        <circle cx="56" cy="144" r="5" fill="#0F172A" />
        <text x="48" y="162" fontSize="10.5" fontWeight="700" fill="#0F172A">O</text>

        {/* Three particles with internal pairs canceling */}
        <circle cx="176" cy="68" r="9" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2" />
        <circle cx="272" cy="86" r="10" fill="#FEE2E2" stroke="#DC2626" strokeWidth="2" />
        <circle cx="222" cy="150" r="8" fill="#D1FAE5" stroke="#059669" strokeWidth="2" />

        {/* Internal action-reaction colinear force pairs */}
        <line x1="184" y1="70" x2="262" y2="84" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="4 3" />
        <SvgArrow x1={188} y1={71} x2={212} y2={75} color="#64748B" strokeWidth={1.8} id="ams-f12" />
        <SvgArrow x1={260} y1={83} x2={236} y2={79} color="#64748B" strokeWidth={1.8} id="ams-f21" />

        {/* Position & Momenta */}
        <SvgArrow x1={56} y1={144} x2={167} y2={72} color="#2563EB" strokeWidth={1.8} dashed id="ams-r1" />
        <SvgArrow x1={176} y1={68} x2={212} y2={38} color="#2563EB" strokeWidth={2.2} id="ams-p1" />
        <SvgArrow x1={272} y1={86} x2={316} y2={116} color="#DC2626" strokeWidth={2.2} id="ams-p2" />
        <SvgArrow x1={222} y1={150} x2={176} y2={162} color="#059669" strokeWidth={2.2} id="ams-p3" />

        <text x="176" y="54" fontSize="10" fontWeight="700" fill="#2563EB">m₁</text>
        <text x="272" y="70" fontSize="10" fontWeight="700" fill="#DC2626">m₂</text>
        <text x="228" y="168" fontSize="10" fontWeight="700" fill="#059669">m₃</text>

        <text x={w / 2} y="24" fontSize="10.5" fontWeight="700" fill="#0F172A" textAnchor="middle">
          L = Σ rᵢ × pᵢ · Internal Collinear Torques Cancel (Σ τᵢₙₜ = 0)
        </text>
      </>
    );
  }

  if (kind === 'angmom-torque-theorem') {
    return (
      <>
        {/* Spinning disk */}
        <circle cx="104" cy="106" r="56" fill="#EFF6FF" stroke="#2563EB" strokeWidth="2.4" />
        <circle cx="104" cy="106" r="4" fill="#0F172A" />
        <line x1="104" y1="106" x2="160" y2="106" stroke="#475569" strokeWidth="2" />
        <SvgArrow x1={160} y1={106} x2={160} y2={58} color="#DC2626" strokeWidth={2.6} id="att-f" />
        <text x="166" y="70" fontSize="10" fontWeight="700" fill="#DC2626">F_ext</text>
        <text x="128" y="120" fontSize="10" fontWeight="700" fill="#334155">R</text>
        <text x="104" y="182" fontSize="10" fontWeight="700" fill="#2563EB" textAnchor="middle">τ_ext = dL/dt = Iα</text>

        {/* Right side: L(t) slope diagram */}
        <line x1="210" y1="158" x2="338" y2="158" stroke="#64748B" strokeWidth="1.6" />
        <line x1="210" y1="36" x2="210" y2="158" stroke="#64748B" strokeWidth="1.6" />
        <line x1="218" y1="142" x2="328" y2="54" stroke="#059669" strokeWidth="2.6" />
        <text x="274" y="80" fontSize="10" fontWeight="700" fill="#059669">Slope = τ_ext</text>
        <text x="206" y="28" fontSize="10" fontWeight="700" fill="#0F172A">L(t)</text>
        <text x="334" y="172" fontSize="10" fill="#334155">t</text>
      </>
    );
  }

  if (kind === 'angmom-conservation') {
    return (
      <>
        {/* Wide arms state I1, omega1 */}
        <text x="92" y="28" fontSize="10.5" fontWeight="700" fill="#2563EB" textAnchor="middle">Before: Large I₁</text>
        <line x1="92" y1="54" x2="92" y2="158" stroke="#CBD5E1" strokeWidth="1.8" strokeDasharray="4 3" />
        <line x1="36" y1="98" x2="148" y2="98" stroke="#334155" strokeWidth="3.2" />
        <circle cx="36" cy="98" r="9" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2" />
        <circle cx="148" cy="98" r="9" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2" />
        <path d="M 62 66 A 32 10 0 1 1 122 66" fill="none" stroke="#2563EB" strokeWidth="2" />
        <text x="92" y="176" fontSize="10" fontWeight="700" fill="#0F172A" textAnchor="middle">ω₁ small · L = I₁ω₁</text>

        {/* Arrow between states */}
        <SvgArrow x1={164} y1={98} x2={204} y2={98} color="#475569" strokeWidth={2.4} id="ac-arrow" />
        <text x="184" y="88" fontSize="9" fontWeight="700" fill="#475569" textAnchor="middle">τ_ext=0</text>

        {/* Pulled in state I2, omega2 */}
        <text x="272" y="28" fontSize="10.5" fontWeight="700" fill="#059669" textAnchor="middle">After: Small I₂</text>
        <line x1="272" y1="54" x2="272" y2="158" stroke="#CBD5E1" strokeWidth="1.8" strokeDasharray="4 3" />
        <line x1="244" y1="98" x2="300" y2="98" stroke="#334155" strokeWidth="3.2" />
        <circle cx="244" cy="98" r="9" fill="#D1FAE5" stroke="#059669" strokeWidth="2" />
        <circle cx="300" cy="98" r="9" fill="#D1FAE5" stroke="#059669" strokeWidth="2" />
        <path d="M 244 64 A 28 10 0 1 1 300 64" fill="none" stroke="#059669" strokeWidth="2.6" />
        <text x="272" y="176" fontSize="10" fontWeight="700" fill="#059669" textAnchor="middle">ω₂ = (I₁/I₂)ω₁ (faster!)</text>
      </>
    );
  }

  if (kind === 'angmom-impulse') {
    return (
      <>
        <line x1="48" y1="158" x2="322" y2="158" stroke="#64748B" strokeWidth="1.6" />
        <line x1="48" y1="28" x2="48" y2="158" stroke="#64748B" strokeWidth="1.6" />

        {/* Torque pulse curve and shaded area */}
        <path d="M 76 158 Q 168 24 260 158 Z" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2.5" />
        <line x1="76" y1="84" x2="260" y2="84" stroke="#DC2626" strokeWidth="2" strokeDasharray="5 4" />

        <text x="168" y="118" fontSize="11" fontWeight="700" fill="#1E40AF" textAnchor="middle">Area = Jθ = ∫ τ dt</text>
        <text x="168" y="135" fontSize="10" fontWeight="700" fill="#1D4ED8" textAnchor="middle">= L_f − L_i = ΔL</text>
        <text x="266" y="78" fontSize="10" fontWeight="700" fill="#DC2626">τ_avg</text>
        <text x="24" y="40" fontSize="10" fontWeight="700" fill="#0F172A">τ(t)</text>
        <text x="74" y="173" fontSize="10" fill="#334155">tᵢ</text>
        <text x="256" y="173" fontSize="10" fill="#334155">tf</text>
      </>
    );
  }

  if (kind === 'angmom-origins') {
    return (
      <>
        <circle cx="58" cy="148" r="5" fill="#0F172A" />
        <text x="44" y="166" fontSize="10.5" fontWeight="700" fill="#0F172A">O</text>

        <circle cx="150" cy="148" r="5" fill="#059669" />
        <text x="144" y="166" fontSize="10.5" fontWeight="700" fill="#059669">O′</text>

        {/* Displacement between origins r_O' */}
        <SvgArrow x1={58} y1={148} x2={146} y2={148} color="#059669" strokeWidth={2.2} id="ao-ro" />
        <text x="102" y="140" fontSize="10" fontWeight="700" fill="#059669" textAnchor="middle">r_O′</text>

        {/* System / particle at top */}
        <circle cx="240" cy="64" r="10" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2" />
        <SvgArrow x1={58} y1={148} x2={232} y2={70} color="#2563EB" strokeWidth={2.2} id="ao-r" />
        <SvgArrow x1={150} y1={148} x2={236} y2={72} color="#D97706" strokeWidth={2.2} dashed id="ao-rp" />
        <SvgArrow x1={240} y1={64} x2={316} y2={64} color="#DC2626" strokeWidth={2.5} id="ao-p" />

        <text x="130" y="96" fontSize="10" fontWeight="700" fill="#2563EB">r</text>
        <text x="205" y="114" fontSize="10" fontWeight="700" fill="#D97706">r′</text>
        <text x="282" y="54" fontSize="10.5" fontWeight="700" fill="#DC2626">P</text>
        <text x={w / 2} y="24" fontSize="10.5" fontWeight="700" fill="#0F172A" textAnchor="middle">
          L_O′ = L_O − r_O′ × P (equal for all origins if P = 0)
        </text>
      </>
    );
  }

  if (kind === 'angmom-orbital-spin') {
    return (
      <>
        <circle cx="72" cy="112" r="6" fill="#0F172A" />
        <text x="64" y="132" fontSize="10.5" fontWeight="700" fill="#0F172A">O</text>

        {/* Circular orbit arc */}
        <circle cx="72" cy="112" r="168" fill="none" stroke="#CBD5E1" strokeWidth="1.5" strokeDasharray="5 4" clipPath="inset(0)" />
        <path d="M 218 42 A 168 168 0 0 1 218 182" fill="none" stroke="#94A3B8" strokeWidth="1.8" strokeDasharray="5 4" />

        {/* Orbiting spinning rigid disk */}
        <circle cx="240" cy="112" r="34" fill="#EFF6FF" stroke="#2563EB" strokeWidth="2.2" />
        <circle cx="240" cy="112" r="4" fill="#0F172A" />
        <line x1="214" y1="94" x2="266" y2="130" stroke="#64748B" strokeWidth="1.5" />

        {/* Orbital R_CM and V_CM */}
        <SvgArrow x1={72} y1={112} x2={236} y2={112} color="#2563EB" strokeWidth={2.4} id="aos-rcm" />
        <text x="148" y="104" fontSize="10.5" fontWeight="700" fill="#2563EB">R_CM</text>
        <SvgArrow x1={240} y1={112} x2={240} y2={42} color="#DC2626" strokeWidth={2.5} id="aos-vcm" />
        <text x="248" y="48" fontSize="10" fontWeight="700" fill="#DC2626">V_CM</text>

        {/* Spin arc */}
        <path d="M 224 88 A 28 28 0 0 1 264 102" fill="none" stroke="#059669" strokeWidth="2.4" />
        <text x="278" y="106" fontSize="10" fontWeight="700" fill="#059669">ω_spin</text>

        <text x={w / 2} y="22" fontSize="10.5" fontWeight="700" fill="#0F172A" textAnchor="middle">
          L_total = R_CM × P (Orbital) + I_CM ω_spin (Spin)
        </text>
      </>
    );
  }

  // angmom-applications (Elliptical orbit equal areas + Gyroscope)
  return (
    <>
      <ellipse cx="144" cy="108" rx="108" ry="62" fill="#F8FAFC" stroke="#64748B" strokeWidth="1.8" />
      <circle cx="88" cy="108" r="9" fill="#F59E0B" stroke="#D97706" strokeWidth="1.5" />
      <text x="88" y="128" fontSize="9.5" fontWeight="700" fill="#92400E" textAnchor="middle">Sun</text>

      {/* Perihelion wedge vs Aphelion wedge */}
      <path d="M 88 108 L 36 108 A 108 62 0 0 1 48 76 Z" fill="#DBEAFE" opacity="0.85" />
      <path d="M 88 108 L 252 108 A 108 62 0 0 1 250 92 Z" fill="#D1FAE5" opacity="0.85" />

      {/* Fast perihelion arrow vs slow aphelion arrow */}
      <circle cx="36" cy="108" r="5" fill="#2563EB" />
      <SvgArrow x1={36} y1={108} x2={36} y2={52} color="#2563EB" strokeWidth={2.5} id="aa-vp" />
      <text x="22" y="46" fontSize="10" fontWeight="700" fill="#2563EB">v_p (fast)</text>

      <circle cx="252" cy="108" r="5" fill="#059669" />
      <SvgArrow x1={252} y1={108} x2={252} y2={84} color="#059669" strokeWidth={2.2} id="aa-va" />
      <text x="260" y="92" fontSize="10" fontWeight="700" fill="#059669">v_a (slow)</text>

      <text x={w / 2} y="24" fontSize="10.5" fontWeight="700" fill="#0F172A" textAnchor="middle">
        Central Force (τ = 0) ⇒ r_p v_p = r_a v_a &amp; Equal Areas in Δt
      </text>
    </>
  );
}

export function TorqueAngularPracticeSvgContent({
  diagram,
}: {
  diagram: Extract<NonNullable<PracticeQuestion['diagram']>, { title: string }>;
}) {
  if (diagram.kind === 'torque-wrench-arm') {
    return (
      <>
        <circle cx="64" cy="134" r="6" fill="#0F172A" />
        <text x="56" y="152" fontSize="10" fontWeight="700" fill="#0F172A">O</text>
        <line x1="64" y1="134" x2="220" y2="134" stroke="#CBD5E1" strokeWidth="10" strokeLinecap="round" />
        <SvgArrow x1={64} y1={134} x2={214} y2={134} color="#2563EB" strokeWidth={2.3} id="pq-twa-r" />
        <SvgArrow x1={220} y1={134} x2={266} y2={62} color="#DC2626" strokeWidth={2.6} id="pq-twa-f" />
        <path d="M 192 134 A 28 28 0 0 1 236 108" fill="none" stroke="#475569" strokeWidth="1.5" />
        <text x="136" y="124" fontSize="10" fontWeight="700" fill="#2563EB">r = 0.40 m</text>
        <text x="234" y="128" fontSize="10" fontWeight="700" fill="#334155">30°</text>
        <text x="230" y="54" fontSize="10" fontWeight="700" fill="#DC2626">F = 50 N</text>
        <text x="160" y="30" fontSize="10" fontWeight="700" fill="#0F172A" textAnchor="middle">
          Find magnitude of torque τ about O
        </text>
      </>
    );
  }

  if (diagram.kind === 'angmom-origin-shift') {
    return (
      <>
        <line x1="36" y1="146" x2="284" y2="146" stroke="#94A3B8" strokeWidth="1.4" />
        <circle cx="76" cy="146" r="4.5" fill="#0F172A" />
        <text x="68" y="164" fontSize="10" fontWeight="700" fill="#0F172A">O (0,0)</text>
        <circle cx="176" cy="146" r="4.5" fill="#059669" />
        <text x="164" y="164" fontSize="10" fontWeight="700" fill="#059669">O′ (2,0)</text>

        <circle cx="76" cy="64" r="7" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2" />
        <SvgArrow x1={76} y1={64} x2={170} y2={64} color="#DC2626" strokeWidth={2.5} id="pq-aos-p" />
        <line x1="76" y1="146" x2="76" y2="64" stroke="#2563EB" strokeWidth="2" strokeDasharray="4 3" />
        <text x="84" y="108" fontSize="10" fontWeight="700" fill="#2563EB">y = 3.0 m</text>
        <text x="128" y="52" fontSize="10" fontWeight="700" fill="#DC2626">p = 4.0 kg·m/s (î)</text>
        <text x="160" y="28" fontSize="10" fontWeight="700" fill="#0F172A" textAnchor="middle">
          Compare Lz about O and O′
        </text>
      </>
    );
  }

  // angmom-bullet-rod
  return (
    <>
      {/* Vertical rod pivoted at top */}
      <circle cx="176" cy="40" r="5" fill="#0F172A" />
      <text x="186" y="44" fontSize="10" fontWeight="700" fill="#0F172A">Pivot (I_rod = ⅓ML²)</text>
      <rect x="171" y="40" width="10" height="114" rx="2" fill="#E2E8F0" stroke="#475569" strokeWidth="1.8" />
      <text x="192" y="102" fontSize="10" fontWeight="700" fill="#334155">M, L</text>

      {/* Incoming bullet hitting bottom end */}
      <circle cx="64" cy="146" r="5.5" fill="#DC2626" />
      <SvgArrow x1={72} y1={146} x2={156} y2={146} color="#DC2626" strokeWidth={2.5} id="pq-abr-v" />
      <text x="114" y="136" fontSize="10" fontWeight="700" fill="#DC2626" textAnchor="middle">m, v₀</text>
      <text x="114" y="168" fontSize="9.5" fill="#475569" textAnchor="middle">Embeds at tip d = L</text>
    </>
  );
}
