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

export const ACCELERATING_FRAMES_DIAGRAM_KINDS = new Set<TopicDiagramSpec['kind']>([
  'af-inertial-noninertial',
  'af-translating-frames',
  'af-accelerating-frames',
  'af-rotating-frames',
  'af-relative-velocity',
  'af-relative-acceleration',
  'af-centrifugal-force',
  'af-coriolis-force',
  'af-euler-force',
  'af-fictitious-forces',
  'af-rotating-platforms',
  'af-earth-applications',
  'af-falling-deflection',
  'af-foucault-pendulum',
  'af-atmospheric-oceanic',
]);

export function AcceleratingFramesTopicSvgContent({
  kind,
}: {
  kind: TopicDiagramSpec['kind'];
  w: number;
  h: number;
}) {
  switch (kind) {
    case 'af-inertial-noninertial':
      return (
        <>
          <rect x="20" y="28" width="142" height="154" rx="8" fill="#EFF6FF" stroke="#93C5FD" strokeWidth="1.6" />
          <text x="91" y="46" fontSize="10.5" fontWeight="700" fill="#1D4ED8" textAnchor="middle">
            Inertial Frame S
          </text>
          <line x1="40" y1="158" x2="144" y2="158" stroke="#64748B" strokeWidth="1.4" />
          <line x1="40" y1="62" x2="40" y2="158" stroke="#64748B" strokeWidth="1.4" />
          <SvgArrow x1={52} y1={134} x2={136} y2={82} color="#2563EB" strokeWidth={2.4} id="af-in-p1" />
          <text x="92" y="126" fontSize="10" fontWeight="600" fill="#1E40AF" textAnchor="middle">
            F = 0 ⇒ a = 0
          </text>

          <rect x="196" y="28" width="144" height="154" rx="8" fill="#FEF2F2" stroke="#FCA5A5" strokeWidth="1.6" />
          <text x="268" y="46" fontSize="10.5" fontWeight="700" fill="#B91C1C" textAnchor="middle">
            Accelerating S&apos; (a₀)
          </text>
          <SvgArrow x1={290} y1={62} x2={326} y2={62} color="#DC2626" strokeWidth={2.2} id="af-in-a0" />
          <text x="268" y="65" fontSize="9.5" fontWeight="700" fill="#DC2626" textAnchor="middle">
            a₀ →
          </text>
          <path d="M 314 146 Q 272 138 228 86" fill="none" stroke="#DC2626" strokeWidth="2.4" />
          <circle cx="228" cy="86" r="4.5" fill="#DC2626" />
          <SvgArrow x1={228} y1={86} x2={204} y2={86} color="#D97706" strokeWidth={2.2} id="af-in-fict" />
          <text x="272" y="164" fontSize="10" fontWeight="600" fill="#991B1B" textAnchor="middle">
            F_fict = −m a₀
          </text>
        </>
      );

    case 'af-translating-frames':
      return (
        <>
          {/* Frame S */}
          <line x1="42" y1="162" x2="178" y2="162" stroke="#475569" strokeWidth="1.8" />
          <line x1="42" y1="42" x2="42" y2="162" stroke="#475569" strokeWidth="1.8" />
          <text x="34" y="176" fontSize="10.5" fontWeight="700" fill="#334155">O (S)</text>
          {/* Frame S' */}
          <line x1="158" y1="138" x2="322" y2="138" stroke="#2563EB" strokeWidth="1.8" />
          <line x1="158" y1="38" x2="158" y2="138" stroke="#2563EB" strokeWidth="1.8" />
          <text x="152" y="154" fontSize="10.5" fontWeight="700" fill="#1D4ED8">O&apos; (S&apos;)</text>
          <SvgArrow x1={42} y1={162} x2={156} y2={138} color="#059669" strokeWidth={2.3} id="af-tr-R" />
          <text x="102" y="166" fontSize="10" fontWeight="700" fill="#047857" textAnchor="middle">
            R(t) = v₀t
          </text>
          {/* Particle P */}
          <circle cx="276" cy="64" r="5" fill="#DC2626" />
          <text x="288" y="62" fontSize="11" fontWeight="700" fill="#0F172A">P</text>
          <SvgArrow x1={42} y1={162} x2={272} y2={66} color="#0F172A" strokeWidth={2.2} id="af-tr-r" />
          <SvgArrow x1={158} y1={138} x2={272} y2={67} color="#2563EB" strokeWidth={2.2} id="af-tr-rp" />
          <text x="130" y="96" fontSize="10.5" fontWeight="700" fill="#0F172A">r = r&apos; + v₀t</text>
          <text x="234" y="114" fontSize="10.5" fontWeight="700" fill="#2563EB">r&apos;</text>
          <text x="242" y="176" fontSize="10" fontWeight="600" fill="#475569" textAnchor="middle">
            v₀ = const ⇒ a&apos; = a (Inertial)
          </text>
        </>
      );

    case 'af-accelerating-frames':
      return (
        <>
          <rect x="64" y="34" width="212" height="128" rx="8" fill="#F8FAFC" stroke="#475569" strokeWidth="2" />
          <circle cx="106" cy="172" r="10" fill="#334155" />
          <circle cx="234" cy="172" r="10" fill="#334155" />
          <SvgArrow x1={282} y1={96} x2={340} y2={96} color="#DC2626" strokeWidth={2.6} id="af-acc-a0" />
          <text x="312" y="84" fontSize="11" fontWeight="700" fill="#DC2626" textAnchor="middle">a₀</text>
          {/* Vertical dashed reference */}
          <line x1="176" y1="36" x2="176" y2="146" stroke="#94A3B8" strokeWidth="1.4" strokeDasharray="4 4" />
          {/* Tilted pendulum */}
          <line x1="176" y1="36" x2="136" y2="112" stroke="#1E293B" strokeWidth="2.2" />
          <circle cx="136" cy="112" r="7" fill="#2563EB" />
          <text x="164" y="76" fontSize="10.5" fontWeight="700" fill="#334155">θ</text>
          <SvgArrow x1={136} y1={112} x2={136} y2={154} color="#0F172A" strokeWidth={2.1} id="af-acc-mg" />
          <SvgArrow x1={136} y1={112} x2={96} y2={112} color="#D97706" strokeWidth={2.1} id="af-acc-ma0" />
          <SvgArrow x1={136} y1={112} x2={176} y2={38} color="#059669" strokeWidth={2.2} id="af-acc-T" />
          <text x="148" y="152" fontSize="10" fontWeight="700" fill="#0F172A">mg</text>
          <text x="88" y="102" fontSize="10" fontWeight="700" fill="#D97706">−ma₀</text>
          <text x="166" y="48" fontSize="10" fontWeight="700" fill="#059669">T</text>
          <text x="180" y="196" fontSize="10.5" fontWeight="700" fill="#1D4ED8" textAnchor="middle">
            tan θ = a₀ / g   ·   g_eff = g − a₀
          </text>
        </>
      );

    case 'af-rotating-frames':
      return (
        <>
          <circle cx="150" cy="112" r="72" fill="#EFF6FF" fillOpacity="0.45" stroke="#93C5FD" strokeWidth="1.6" strokeDasharray="5 4" />
          <line x1="56" y1="112" x2="278" y2="112" stroke="#94A3B8" strokeWidth="1.4" />
          <line x1="150" y1="22" x2="150" y2="192" stroke="#94A3B8" strokeWidth="1.4" />
          <text x="284" y="116" fontSize="10" fill="#64748B">x (inertial)</text>
          <text x="156" y="30" fontSize="10" fill="#64748B">y</text>
          {/* Rotating axes */}
          <SvgArrow x1={150} y1={112} x2={224} y2={68} color="#2563EB" strokeWidth={2.4} id="af-rot-e1" />
          <SvgArrow x1={150} y1={112} x2={106} y2={38} color="#059669" strokeWidth={2.4} id="af-rot-e2" />
          <text x="230" y="66" fontSize="11" fontWeight="700" fill="#2563EB">ê₁ (x&apos;)</text>
          <text x="86" y="34" fontSize="11" fontWeight="700" fill="#059669">ê₂ (y&apos;)</text>
          <path d="M 192 112 A 42 42 0 0 0 186 91" fill="none" stroke="#D97706" strokeWidth="2" />
          <text x="198" y="102" fontSize="10.5" fontWeight="700" fill="#D97706">θ = ωt</text>
          <text x="292" y="54" fontSize="10.5" fontWeight="700" fill="#0F172A" textAnchor="middle">
            dêᵢ/dt = ω × êᵢ
          </text>
          <text x="292" y="72" fontSize="9.5" fill="#475569" textAnchor="middle">
            ω = ω k̂ (CCW)
          </text>
        </>
      );

    case 'af-relative-velocity':
      return (
        <>
          <circle cx="96" cy="146" r="4.5" fill="#0F172A" />
          <text x="82" y="162" fontSize="10.5" fontWeight="700" fill="#334155">O</text>
          <circle cx="192" cy="96" r="5" fill="#DC2626" />
          <SvgArrow x1={96} y1={146} x2={188} y2={98} color="#64748B" strokeWidth={2} id="af-rv-r" />
          <text x="138" y="136" fontSize="11" fontWeight="700" fill="#475569">r</text>
          {/* v_R, omega x r, v_I parallelogram */}
          <SvgArrow x1={192} y1={96} x2={264} y2={76} color="#059669" strokeWidth={2.4} id="af-rv-vr" />
          <SvgArrow x1={192} y1={96} x2={152} y2={38} color="#D97706" strokeWidth={2.4} id="af-rv-wx" />
          <SvgArrow x1={192} y1={96} x2={224} y2={20} color="#2563EB" strokeWidth={2.8} id="af-rv-vi" />
          <line x1="264" y1="76" x2="224" y2="20" stroke="#94A3B8" strokeWidth="1.2" strokeDasharray="4 3" />
          <line x1="152" y1="38" x2="224" y2="20" stroke="#94A3B8" strokeWidth="1.2" strokeDasharray="4 3" />
          <text x="270" y="80" fontSize="10.5" fontWeight="700" fill="#059669">v_R</text>
          <text x="122" y="34" fontSize="10.5" fontWeight="700" fill="#D97706">ω × r</text>
          <text x="232" y="24" fontSize="11" fontWeight="700" fill="#2563EB">v_I = v_R + ω × r</text>
        </>
      );

    case 'af-relative-acceleration':
      return (
        <>
          <rect x="24" y="24" width="312" height="162" rx="8" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.5" />
          <circle cx="98" cy="112" r="6" fill="#0F172A" />
          <SvgArrow x1={98} y1={112} x2={194} y2={112} color="#2563EB" strokeWidth={2.5} id="af-ra-cf" />
          <SvgArrow x1={98} y1={112} x2={148} y2={50} color="#DC2626" strokeWidth={2.5} id="af-ra-cor" />
          <SvgArrow x1={98} y1={112} x2={98} y2={166} color="#D97706" strokeWidth={2.5} id="af-ra-eu" />
          <SvgArrow x1={98} y1={112} x2={244} y2={100} color="#059669" strokeWidth={2.8} id="af-ra-ar" />
          <text x="200" y="126" fontSize="10" fontWeight="700" fill="#2563EB">−ω×(ω×r)</text>
          <text x="156" y="48" fontSize="10" fontWeight="700" fill="#DC2626">−2(ω×v_R)</text>
          <text x="106" y="168" fontSize="10" fontWeight="700" fill="#D97706">−ω̇×r</text>
          <text x="250" y="96" fontSize="10.5" fontWeight="700" fill="#059669">a_R</text>
          <text x="254" y="150" fontSize="9.8" fontWeight="600" fill="#334155" textAnchor="middle">
            a_R = a_I − 2ω×v_R
          </text>
          <text x="254" y="165" fontSize="9.8" fontWeight="600" fill="#334155" textAnchor="middle">
            − ω×(ω×r) − ω̇×r
          </text>
        </>
      );

    case 'af-centrifugal-force':
      return (
        <>
          <line x1="120" y1="24" x2="120" y2="188" stroke="#475569" strokeWidth="2" strokeDasharray="5 4" />
          <text x="128" y="34" fontSize="10.5" fontWeight="700" fill="#475569">Spin Axis ω</text>
          <path d="M 104 48 C 110 56, 130 56, 136 48" fill="none" stroke="#2563EB" strokeWidth="2" />
          <circle cx="120" cy="146" r="3.5" fill="#0F172A" />
          <circle cx="242" cy="84" r="7" fill="#DC2626" />
          <SvgArrow x1={120} y1={146} x2={236} y2={88} color="#64748B" strokeWidth={1.8} id="af-cf-r" />
          <line x1="120" y1="84" x2="242" y2="84" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="3 3" />
          <SvgArrow x1={242} y1={84} x2={326} y2={84} color="#DC2626" strokeWidth={2.8} id="af-cf-f" />
          <text x="178" y="128" fontSize="10.5" fontWeight="600" fill="#475569">r</text>
          <text x="180" y="76" fontSize="10.5" fontWeight="700" fill="#2563EB">r_⊥</text>
          <text x="284" y="72" fontSize="10.5" fontWeight="700" fill="#DC2626" textAnchor="middle">
            F_cf = mω² r_⊥
          </text>
          <text x="242" y="168" fontSize="10" fontWeight="600" fill="#475569" textAnchor="middle">
            U_cf = −½ m ω² r_⊥² (radially outward)
          </text>
        </>
      );

    case 'af-coriolis-force':
      return (
        <>
          <circle cx="136" cy="108" r="74" fill="#EFF6FF" stroke="#93C5FD" strokeWidth="1.8" />
          <circle cx="136" cy="108" r="4" fill="#0F172A" />
          {/* CCW spin arc */}
          <path d="M 88 60 A 68 68 0 0 0 72 124" fill="none" stroke="#2563EB" strokeWidth="2.2" />
          <text x="48" y="74" fontSize="10.5" fontWeight="700" fill="#2563EB">ω (CCW)</text>
          <circle cx="166" cy="78" r="6" fill="#0F172A" />
          <SvgArrow x1={166} y1={78} x2={212} y2={36} color="#059669" strokeWidth={2.5} id="af-cor-vr" />
          <SvgArrow x1={166} y1={78} x2={212} y2={122} color="#DC2626" strokeWidth={2.8} id="af-cor-fc" />
          <text x="220" y="42" fontSize="10.5" fontWeight="700" fill="#059669">v_R</text>
          <text x="220" y="132" fontSize="10.5" fontWeight="700" fill="#DC2626">F_cor = −2m(ω×v_R)</text>
          <text x="236" y="182" fontSize="10" fontWeight="600" fill="#475569" textAnchor="middle">
            Always ⊥ v_R (rightward when ω &gt; 0)
          </text>
        </>
      );

    case 'af-euler-force':
      return (
        <>
          <circle cx="144" cy="108" r="72" fill="#FFFBEB" stroke="#FCD34D" strokeWidth="1.8" />
          <circle cx="144" cy="108" r="4" fill="#0F172A" />
          <line x1="144" y1="108" x2="206" y2="80" stroke="#64748B" strokeWidth="1.6" />
          <circle cx="206" cy="80" r="6" fill="#D97706" />
          <SvgArrow x1={206} y1={80} x2={180} y2={28} color="#2563EB" strokeWidth={2.2} id="af-eu-acc" />
          <SvgArrow x1={206} y1={80} x2={236} y2={136} color="#DC2626" strokeWidth={2.8} id="af-eu-f" />
          <text x="172" y="24" fontSize="10.5" fontWeight="700" fill="#2563EB">ω̇ × r (spin-up)</text>
          <text x="242" y="144" fontSize="10.5" fontWeight="700" fill="#DC2626">F_Euler = −m(ω̇ × r)</text>
          <text x="180" y="196" fontSize="10" fontWeight="600" fill="#92400E" textAnchor="middle">
            Non-zero only when angular velocity changes (dω/dt ≠ 0)
          </text>
        </>
      );

    case 'af-fictitious-forces':
      return (
        <>
          <rect x="24" y="26" width="144" height="154" rx="8" fill="#ECFDF5" stroke="#6EE7B7" strokeWidth="1.6" />
          <text x="96" y="46" fontSize="10.5" fontWeight="700" fill="#047857" textAnchor="middle">Real Interactions</text>
          <text x="96" y="72" fontSize="10" fill="#065F46" textAnchor="middle">Gravity m g</text>
          <text x="96" y="94" fontSize="10" fill="#065F46" textAnchor="middle">Normal N · Tension T</text>
          <text x="96" y="116" fontSize="10" fill="#065F46" textAnchor="middle">Spring −k x · Friction</text>
          <text x="96" y="152" fontSize="9.5" fontWeight="600" fill="#047857" textAnchor="middle">Has Newton 3rd-Law pair</text>

          <rect x="192" y="26" width="144" height="154" rx="8" fill="#FEF2F2" stroke="#FCA5A5" strokeWidth="1.6" />
          <text x="264" y="46" fontSize="10.5" fontWeight="700" fill="#B91C1C" textAnchor="middle">Fictitious Forces</text>
          <text x="264" y="72" fontSize="10" fill="#991B1B" textAnchor="middle">Translational: −m a₀</text>
          <text x="264" y="94" fontSize="10" fill="#991B1B" textAnchor="middle">Centrifugal: −m ω×(ω×r)</text>
          <text x="264" y="116" fontSize="10" fill="#991B1B" textAnchor="middle">Coriolis: −2m (ω×v_R)</text>
          <text x="264" y="138" fontSize="10" fill="#991B1B" textAnchor="middle">Euler: −m (ω̇×r)</text>
          <text x="264" y="162" fontSize="9.5" fontWeight="600" fill="#B91C1C" textAnchor="middle">No 3rd-Law reaction partner</text>
        </>
      );

    case 'af-rotating-platforms':
      return (
        <>
          <circle cx="96" cy="108" r="62" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="1.6" />
          <text x="96" y="34" fontSize="10.5" fontWeight="700" fill="#334155" textAnchor="middle">Inertial Lab View</text>
          <SvgArrow x1={52} y1={134} x2={140} y2={78} color="#2563EB" strokeWidth={2.6} id="af-rp-i" />
          <text x="96" y="186" fontSize="10" fontWeight="600" fill="#2563EB" textAnchor="middle">Straight line (F = 0)</text>

          <circle cx="262" cy="108" r="62" fill="#EFF6FF" stroke="#93C5FD" strokeWidth="1.6" />
          <text x="262" y="34" fontSize="10.5" fontWeight="700" fill="#1D4ED8" textAnchor="middle">Turntable View (ω CCW)</text>
          <path d="M 224 132 Q 272 126 286 72" fill="none" stroke="#DC2626" strokeWidth="2.6" />
          <circle cx="286" cy="72" r="4.5" fill="#DC2626" />
          <text x="262" y="186" fontSize="10" fontWeight="600" fill="#DC2626" textAnchor="middle">Curved Coriolis spiral</text>
        </>
      );

    case 'af-earth-applications':
      return (
        <>
          <circle cx="152" cy="116" r="70" fill="#EFF6FF" stroke="#3B82F6" strokeWidth="1.8" />
          <line x1="152" y1="24" x2="152" y2="196" stroke="#475569" strokeWidth="1.6" strokeDasharray="4 3" />
          <line x1="72" y1="116" x2="232" y2="116" stroke="#94A3B8" strokeWidth="1.4" />
          <text x="162" y="32" fontSize="10.5" fontWeight="700" fill="#334155">ω_Earth</text>
          <circle cx="204" cy="70" r="5" fill="#0F172A" />
          <line x1="152" y1="116" x2="204" y2="70" stroke="#64748B" strokeWidth="1.4" />
          <text x="174" y="110" fontSize="10" fill="#334155">λ</text>
          <SvgArrow x1={204} y1={70} x2={170} y2={100} color="#0F172A" strokeWidth={2.2} id="af-ea-g0" />
          <SvgArrow x1={204} y1={70} x2={252} y2={70} color="#D97706" strokeWidth={2.2} id="af-ea-cf" />
          <SvgArrow x1={204} y1={70} x2={220} y2={102} color="#DC2626" strokeWidth={2.4} id="af-ea-geff" />
          <text x="256" y="74" fontSize="10" fontWeight="700" fill="#D97706">mω²R cos λ</text>
          <text x="254" y="114" fontSize="10" fontWeight="700" fill="#DC2626">g_eff (plumb)</text>
          <text x="258" y="182" fontSize="9.8" fontWeight="600" fill="#475569" textAnchor="middle">
            Deflects slightly toward Equator
          </text>
        </>
      );

    case 'af-falling-deflection':
      return (
        <>
          <line x1="68" y1="172" x2="310" y2="172" stroke="#475569" strokeWidth="2" />
          <rect x="92" y="38" width="22" height="134" fill="#E2E8F0" stroke="#64748B" strokeWidth="1.6" />
          <line x1="138" y1="38" x2="138" y2="172" stroke="#94A3B8" strokeWidth="1.4" strokeDasharray="4 4" />
          <path d="M 138 38 Q 144 115 182 172" fill="none" stroke="#DC2626" strokeWidth="2.6" />
          <circle cx="182" cy="172" r="4.5" fill="#DC2626" />
          <SvgArrow x1={154} y1={108} x2={198} y2={108} color="#2563EB" strokeWidth={2.3} id="af-fd-cor" />
          <text x="76" y="106" fontSize="10.5" fontWeight="700" fill="#334155">h</text>
          <text x="204" y="112" fontSize="10" fontWeight="700" fill="#2563EB">Eastward F_cor</text>
          <text x="160" y="188" fontSize="10" fontWeight="700" fill="#DC2626">Δx_east = ⅓ ω cos λ √(8h³/g)</text>
        </>
      );

    case 'af-foucault-pendulum':
      return (
        <>
          <circle cx="140" cy="108" r="68" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.6" />
          <line x1="64" y1="108" x2="216" y2="108" stroke="#CBD5E1" strokeWidth="1" />
          <line x1="140" y1="32" x2="140" y2="184" stroke="#CBD5E1" strokeWidth="1" />
          {/* Precessing swing petals */}
          <line x1="78" y1="108" x2="202" y2="108" stroke="#94A3B8" strokeWidth="1.6" strokeDasharray="4 3" />
          <line x1="86" y1="78" x2="194" y2="138" stroke="#2563EB" strokeWidth="2" />
          <line x1="108" y1="54" x2="172" y2="162" stroke="#DC2626" strokeWidth="2.3" />
          <path d="M 184 82 A 52 52 0 0 1 192 122" fill="none" stroke="#D97706" strokeWidth="2.4" />
          <text x="276" y="76" fontSize="10.5" fontWeight="700" fill="#0F172A" textAnchor="middle">
            Ω_prec = −ω sin λ
          </text>
          <text x="276" y="96" fontSize="10" fontWeight="600" fill="#D97706" textAnchor="middle">
            CW in North Hemisphere
          </text>
          <text x="276" y="116" fontSize="10" fontWeight="600" fill="#2563EB" textAnchor="middle">
            T_prec = 24 h / |sin λ|
          </text>
        </>
      );

    case 'af-atmospheric-oceanic':
      return (
        <>
          <circle cx="152" cy="108" r="14" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2" />
          <text x="152" y="112" fontSize="12" fontWeight="800" fill="#1D4ED8" textAnchor="middle">L</text>
          <circle cx="152" cy="108" r="44" fill="none" stroke="#93C5FD" strokeWidth="1.4" strokeDasharray="4 3" />
          <circle cx="152" cy="108" r="68" fill="none" stroke="#BFDBFE" strokeWidth="1.4" strokeDasharray="4 3" />
          <SvgArrow x1={220} y1={108} x2={176} y2={108} color="#059669" strokeWidth={2.4} id="af-ao-pg" />
          <SvgArrow x1={220} y1={108} x2={264} y2={108} color="#DC2626" strokeWidth={2.4} id="af-ao-cor" />
          <SvgArrow x1={220} y1={108} x2={220} y2={58} color="#2563EB" strokeWidth={2.6} id="af-ao-v" />
          <text x="192" y="126" fontSize="9.5" fontWeight="700" fill="#059669">−∇P</text>
          <text x="272" y="112" fontSize="9.5" fontWeight="700" fill="#DC2626">F_cor</text>
          <text x="228" y="60" fontSize="10" fontWeight="700" fill="#2563EB">v_geo (CCW)</text>
          <text x="260" y="190" fontSize="9.5" fontWeight="600" fill="#334155" textAnchor="middle">
            Northern Hemisphere Geostrophic Balance
          </text>
        </>
      );

    default:
      return null;
  }
}

export function AcceleratingFramesPracticeSvgContent({
  diagram,
}: {
  diagram: Extract<NonNullable<PracticeQuestion['diagram']>, { title: string }>;
}) {
  if (diagram.kind === 'af-elevator-scale') {
    return (
      <>
        <rect x="64" y="24" width="124" height="138" rx="8" fill="#EFF6FF" stroke="#3B82F6" strokeWidth="2" />
        <line x1="126" y1="10" x2="126" y2="24" stroke="#475569" strokeWidth="3" />
        <rect x="96" y="144" width="60" height="10" rx="2" fill="#334155" />
        <rect x="106" y="104" width="40" height="40" rx="4" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="1.8" />
        <text x="126" y="128" fontSize="10" fontWeight="700" fill="#1E40AF" textAnchor="middle">60 kg</text>
        <SvgArrow x1={210} y1={134} x2={210} y2={54} color="#DC2626" strokeWidth={2.6} id="pq-af-el" />
        <text x="220" y="96" fontSize="10" fontWeight="700" fill="#DC2626">a₀ = +2.2 m/s²</text>
        <text x="160" y="180" fontSize="10" fontWeight="600" fill="#334155" textAnchor="middle">
          Scale reading N = m(g + a₀) = ?
        </text>
      </>
    );
  }

  if (diagram.kind === 'af-rotating-coriolis-vector') {
    return (
      <>
        <circle cx="118" cy="96" r="64" fill="#EFF6FF" stroke="#93C5FD" strokeWidth="1.8" />
        <circle cx="118" cy="96" r="3.5" fill="#0F172A" />
        <path d="M 74 54 A 58 58 0 0 0 62 112" fill="none" stroke="#2563EB" strokeWidth="2.2" />
        <text x="26" y="64" fontSize="10" fontWeight="700" fill="#2563EB">ω = 2 rad/s</text>
        <circle cx="168" cy="96" r="5" fill="#DC2626" />
        <SvgArrow x1={168} y1={96} x2={216} y2={96} color="#059669" strokeWidth={2.5} id="pq-af-vr" />
        <SvgArrow x1={168} y1={96} x2={168} y2={146} color="#DC2626" strokeWidth={2.5} id="pq-af-fc" />
        <text x="222" y="100" fontSize="10" fontWeight="700" fill="#059669">v_R = 3 m/s</text>
        <text x="176" y="156" fontSize="10" fontWeight="700" fill="#DC2626">|F_cor| = ? (m = 2 kg)</text>
      </>
    );
  }

  if (diagram.kind === 'af-foucault-falling-body') {
    return (
      <>
        <line x1="40" y1="156" x2="292" y2="156" stroke="#475569" strokeWidth="2" />
        <rect x="64" y="34" width="22" height="122" fill="#E2E8F0" stroke="#64748B" strokeWidth="1.6" />
        <line x1="112" y1="34" x2="112" y2="156" stroke="#94A3B8" strokeWidth="1.4" strokeDasharray="4 3" />
        <path d="M 112 34 Q 118 104 152 156" fill="none" stroke="#DC2626" strokeWidth="2.5" />
        <circle cx="152" cy="156" r="4.5" fill="#DC2626" />
        <text x="48" y="96" fontSize="10" fontWeight="700" fill="#334155">h</text>
        <text x="184" y="76" fontSize="10" fontWeight="700" fill="#1D4ED8">Latitude λ = 45° N</text>
        <text x="184" y="96" fontSize="10" fontWeight="700" fill="#DC2626">T_prec = 24h / sin λ</text>
        <text x="160" y="176" fontSize="10" fontWeight="600" fill="#475569" textAnchor="middle">
          Eastward deflection &amp; Foucault precession
        </text>
      </>
    );
  }

  return null;
}
