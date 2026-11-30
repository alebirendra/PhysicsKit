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

export const COMMON_FORCES_DIAGRAM_KINDS = new Set<string>([
  'forces-gravitation',
  'forces-weight-normal',
  'forces-tension-cables',
  'forces-spring-hooke',
  'forces-static-friction',
  'forces-kinetic-friction',
  'forces-rolling-friction',
  'forces-fluid-drag',
  'forces-linear-drag',
  'forces-quadratic-drag',
  'forces-terminal-velocity',
  'forces-inclined-plane',
  'forces-connected-bodies',
  'forces-pulley-system',
  'forces-atwood-machine',
  'forces-curved-surfaces',
  'forces-contact-constraints',
]);

export function CommonForcesTopicSvgContent({
  kind,
  w,
  h,
}: {
  kind: TopicDiagramSpec['kind'];
  w: number;
  h: number;
}) {
  if (kind === 'forces-gravitation') {
    return (
      <>
        <line x1="88" y1="108" x2="272" y2="108" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="5 4" />
        <circle cx="88" cy="108" r="30" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2.2" />
        <text x="88" y="112" fontSize="12" fontWeight="700" fill="#1E40AF" textAnchor="middle">m₁</text>
        <circle cx="272" cy="108" r="20" fill="#FEE2E2" stroke="#DC2626" strokeWidth="2.2" />
        <text x="272" y="112" fontSize="11" fontWeight="700" fill="#991B1B" textAnchor="middle">m₂</text>
        <SvgArrow x1={120} y1={108} x2={168} y2={108} color="#2563EB" strokeWidth={2.6} id="cfg-f12" />
        <SvgArrow x1={250} y1={108} x2={202} y2={108} color="#DC2626" strokeWidth={2.6} id="cfg-f21" />
        <text x="148" y="96" fontSize="10" fontWeight="700" fill="#2563EB" textAnchor="middle">F₁₂</text>
        <text x="220" y="96" fontSize="10" fontWeight="700" fill="#DC2626" textAnchor="middle">F₂₁ = −F₁₂</text>
        <line x1="88" y1="156" x2="272" y2="156" stroke="#475569" strokeWidth="1.5" />
        <line x1="88" y1="150" x2="88" y2="162" stroke="#475569" strokeWidth="1.5" />
        <line x1="272" y1="150" x2="272" y2="162" stroke="#475569" strokeWidth="1.5" />
        <text x="180" y="172" fontSize="11" fontWeight="700" fill="#334155" textAnchor="middle">
          r (center-to-center) · F = G m₁ m₂ / r²
        </text>
      </>
    );
  }

  if (kind === 'forces-weight-normal') {
    return (
      <>
        {/* Flat table left */}
        <line x1="26" y1="146" x2="152" y2="146" stroke="#475569" strokeWidth="2.5" />
        <rect x="66" y="108" width="46" height="38" rx="4" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2" />
        <SvgArrow x1={89} y1={127} x2={89} y2={62} color="#059669" strokeWidth={2.6} id="cfwn-n1" />
        <SvgArrow x1={89} y1={127} x2={89} y2={188} color="#DC2626" strokeWidth={2.6} id="cfwn-w1" />
        <text x="100" y="72" fontSize="11" fontWeight="700" fill="#059669">N = mg</text>
        <text x="100" y="182" fontSize="11" fontWeight="700" fill="#DC2626">W = mg</text>

        {/* Tilted ramp right */}
        <polygon points="196,158 334,158 334,82" fill="#F1F5F9" stroke="#64748B" strokeWidth="1.8" />
        <rect
          x="248"
          y="88"
          width="38"
          height="26"
          rx="3"
          fill="#DBEAFE"
          stroke="#2563EB"
          strokeWidth="1.8"
          transform="rotate(-29 267 101)"
        />
        <SvgArrow x1={267} y1={101} x2={240} y2={52} color="#059669" strokeWidth={2.5} id="cfwn-n2" />
        <SvgArrow x1={267} y1={101} x2={267} y2={166} color="#DC2626" strokeWidth={2.5} id="cfwn-w2" />
        <text x="206" y="54" fontSize="10" fontWeight="700" fill="#059669">N = mg cos θ</text>
        <text x="275" y="152" fontSize="10" fontWeight="700" fill="#DC2626">mg</text>
        <text x="220" y="152" fontSize="10" fill="#334155">θ</text>
      </>
    );
  }

  if (kind === 'forces-tension-cables') {
    return (
      <>
        <line x1="40" y1="34" x2="320" y2="34" stroke="#334155" strokeWidth="3" />
        <line x1="82" y1="34" x2="178" y2="108" stroke="#475569" strokeWidth="2.2" />
        <line x1="278" y1="34" x2="178" y2="108" stroke="#475569" strokeWidth="2.2" />
        <line x1="178" y1="108" x2="178" y2="146" stroke="#334155" strokeWidth="2.2" />
        <rect x="154" y="146" width="48" height="34" rx="4" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2" />
        <text x="178" y="167" fontSize="11" fontWeight="700" fill="#1E40AF" textAnchor="middle">m</text>
        <circle cx="178" cy="108" r="4.5" fill="#0F172A" />
        <SvgArrow x1={178} y1={108} x2={112} y2={58} color="#059669" strokeWidth={2.6} id="cft-t1" />
        <SvgArrow x1={178} y1={108} x2={244} y2={58} color="#2563EB" strokeWidth={2.6} id="cft-t2" />
        <SvgArrow x1={178} y1={108} x2={178} y2={194} color="#DC2626" strokeWidth={2.5} id="cft-mg" />
        <text x="98" y="84" fontSize="11" fontWeight="700" fill="#059669">T₁</text>
        <text x="246" y="84" fontSize="11" fontWeight="700" fill="#2563EB">T₂</text>
        <text x="212" y="182" fontSize="11" fontWeight="700" fill="#DC2626">mg</text>
        <text x="108" y="48" fontSize="10" fill="#475569">α</text>
        <text x="240" y="48" fontSize="10" fill="#475569">β</text>
      </>
    );
  }

  if (kind === 'forces-spring-hooke') {
    return (
      <>
        {/* Wall */}
        <line x1="42" y1="36" x2="42" y2="112" stroke="#334155" strokeWidth="3.5" />
        <line x1="42" y1="112" x2="328" y2="112" stroke="#94A3B8" strokeWidth="1.8" />
        {/* Equilibrium dashed line */}
        <line x1="176" y1="34" x2="176" y2="128" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="4 4" />
        <text x="176" y="28" fontSize="10" fill="#64748B" textAnchor="middle">x = 0 (relaxed)</text>
        {/* Coils stretched to x = 236 */}
        <polyline
          points="42,84 68,84 80,68 96,100 112,68 128,100 144,68 160,100 176,68 192,100 208,68 220,84 238,84"
          fill="none"
          stroke="#475569"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <rect x="238" y="64" width="44" height="48" rx="4" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2" />
        <text x="260" y="92" fontSize="11" fontWeight="700" fill="#1E40AF" textAnchor="middle">m</text>
        <SvgArrow x1={238} y1={84} x2={182} y2={84} color="#DC2626" strokeWidth={2.8} id="cfs-fs" />
        <text x="206" y="54" fontSize="11" fontWeight="700" fill="#DC2626" textAnchor="middle">Fₛ = −k Δx</text>
        <SvgArrow x1={176} y1={134} x2={260} y2={134} color="#059669" strokeWidth={2.2} id="cfs-dx" />
        <text x="218" y="150" fontSize="11" fontWeight="700" fill="#059669" textAnchor="middle">+Δx</text>
        <text x="180" y="182" fontSize="11" fontWeight="600" fill="#334155" textAnchor="middle">
          Restoring force always opposes displacement from equilibrium
        </text>
      </>
    );
  }

  if (kind === 'forces-static-friction') {
    return (
      <>
        <line x1="48" y1="168" x2="328" y2="168" stroke="#64748B" strokeWidth="1.5" />
        <line x1="48" y1="24" x2="48" y2="168" stroke="#64748B" strokeWidth="1.5" />
        {/* Static ramp 1:1 */}
        <line x1="48" y1="168" x2="188" y2="48" stroke="#2563EB" strokeWidth="2.8" />
        {/* Drop to kinetic plateau */}
        <line x1="188" y1="48" x2="188" y2="82" stroke="#94A3B8" strokeWidth="1.6" strokeDasharray="4 3" />
        <line x1="188" y1="82" x2="314" y2="82" stroke="#059669" strokeWidth="2.8" />
        <circle cx="188" cy="48" r="4.5" fill="#DC2626" />
        <text x="12" y="34" fontSize="10" fontWeight="700" fill="#0F172A">f</text>
        <text x="292" y="184" fontSize="10" fontWeight="700" fill="#0F172A">Fapp</text>
        <text x="188" y="38" fontSize="10" fontWeight="700" fill="#DC2626" textAnchor="middle">fₛ,ₘₐₓ = μₛ N</text>
        <text x="256" y="72" fontSize="10" fontWeight="700" fill="#059669" textAnchor="middle">Kinetic: fₖ = μₖ N</text>
        <text x="114" y="128" fontSize="10" fontWeight="700" fill="#2563EB">Static: fₛ = Fapp</text>
      </>
    );
  }

  if (kind === 'forces-kinetic-friction') {
    return (
      <>
        <line x1="30" y1="146" x2="330" y2="146" stroke="#475569" strokeWidth="2.5" />
        <rect x="132" y="96" width="76" height="50" rx="4" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2" />
        <text x="170" y="125" fontSize="12" fontWeight="700" fill="#1E40AF" textAnchor="middle">m</text>
        <SvgArrow x1={208} y1={120} x2={290} y2={120} color="#059669" strokeWidth={2.6} id="cfkf-v" />
        <SvgArrow x1={132} y1={136} x2={58} y2={136} color="#DC2626" strokeWidth={2.8} id="cfkf-fk" />
        <SvgArrow x1={170} y1={96} x2={170} y2={42} color="#0284C7" strokeWidth={2.4} id="cfkf-n" />
        <SvgArrow x1={170} y1={146} x2={170} y2={192} color="#334155" strokeWidth={2.4} id="cfkf-mg" />
        <text x="254" y="108" fontSize="11" fontWeight="700" fill="#059669" textAnchor="middle">Motion v</text>
        <text x="90" y="124" fontSize="11" fontWeight="700" fill="#DC2626" textAnchor="middle">fₖ = μₖ N</text>
        <text x="180" y="54" fontSize="10" fontWeight="700" fill="#0284C7">N</text>
        <text x="180" y="186" fontSize="10" fontWeight="700" fill="#334155">mg</text>
      </>
    );
  }

  if (kind === 'forces-rolling-friction') {
    return (
      <>
        <line x1="34" y1="154" x2="326" y2="154" stroke="#475569" strokeWidth="2.5" />
        {/* Slight surface flattening / rolling wheel */}
        <circle cx="170" cy="100" r="52" fill="#EFF6FF" stroke="#2563EB" strokeWidth="2.6" />
        <circle cx="170" cy="100" r="6" fill="#0F172A" />
        {/* Forward shifted normal point */}
        <SvgArrow x1={170} y1={100} x2={244} y2={100} color="#059669" strokeWidth={2.4} id="cfrf-v" />
        <SvgArrow x1={188} y1={154} x2={188} y2={76} color="#0284C7" strokeWidth={2.5} id="cfrf-n" />
        <SvgArrow x1={170} y1={100} x2={170} y2={184} color="#334155" strokeWidth={2.4} id="cfrf-mg" />
        <SvgArrow x1={170} y1={154} x2={106} y2={154} color="#DC2626" strokeWidth={2.6} id="cfrf-fr" />
        <text x="248" y="96" fontSize="11" fontWeight="700" fill="#059669">v, ω</text>
        <text x="196" y="78" fontSize="10" fontWeight="700" fill="#0284C7">N (shifted +d)</text>
        <text x="134" y="172" fontSize="10" fontWeight="700" fill="#DC2626" textAnchor="middle">fᵣ = μᵣ N</text>
        <text x="178" y="184" fontSize="10" fontWeight="700" fill="#334155">mg</text>
      </>
    );
  }

  if (kind === 'forces-fluid-drag') {
    return (
      <>
        {/* Streamlines curving around sphere */}
        <path d="M 48 64 Q 170 42 302 64" fill="none" stroke="#93C5FD" strokeWidth="1.8" />
        <path d="M 48 84 Q 170 52 302 84" fill="none" stroke="#60A5FA" strokeWidth="1.8" />
        <path d="M 48 128 Q 170 160 302 128" fill="none" stroke="#60A5FA" strokeWidth="1.8" />
        <path d="M 48 148 Q 170 170 302 148" fill="none" stroke="#93C5FD" strokeWidth="1.8" />
        <circle cx="172" cy="106" r="24" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2.4" />
        <SvgArrow x1={196} y1={106} x2={268} y2={106} color="#059669" strokeWidth={2.6} id="cffd-v" />
        <SvgArrow x1={148} y1={106} x2={76} y2={106} color="#DC2626" strokeWidth={2.8} id="cffd-fd" />
        <text x="256" y="96" fontSize="11" fontWeight="700" fill="#059669">v (body)</text>
        <text x="108" y="96" fontSize="11" fontWeight="700" fill="#DC2626" textAnchor="middle">Fdrag</text>
        <text x="180" y="186" fontSize="10" fontWeight="600" fill="#334155" textAnchor="middle">
          Viscous shear + pressure wake oppose velocity v
        </text>
      </>
    );
  }

  if (kind === 'forces-linear-drag' || kind === 'forces-quadratic-drag') {
    const isLinear = kind === 'forces-linear-drag';
    return (
      <>
        <line x1="48" y1="168" x2="328" y2="168" stroke="#64748B" strokeWidth="1.5" />
        <line x1="48" y1="28" x2="48" y2="168" stroke="#64748B" strokeWidth="1.5" />
        {/* Terminal velocity asymptote */}
        <line x1="48" y1="54" x2="324" y2="54" stroke="#DC2626" strokeWidth="1.6" strokeDasharray="5 4" />
        {isLinear ? (
          <>
            <path d="M 48 168 C 92 90 156 59 320 55" fill="none" stroke="#2563EB" strokeWidth="2.8" />
            <line x1="48" y1="168" x2="112" y2="54" stroke="#94A3B8" strokeWidth="1.4" strokeDasharray="3 3" />
            <circle cx="112" cy="96" r="4.5" fill="#059669" />
            <text x="122" y="106" fontSize="10" fontWeight="700" fill="#059669">t = τ: 63.2% vₜ</text>
            <text x="190" y="148" fontSize="11" fontWeight="700" fill="#2563EB">v(t) = vₜ (1 − e⁻ᵗ/ᵀ)</text>
          </>
        ) : (
          <>
            <path d="M 48 168 C 96 106 146 62 320 55" fill="none" stroke="#059669" strokeWidth="2.8" />
            <text x="190" y="148" fontSize="11" fontWeight="700" fill="#059669">v(t) = vₜ tanh(t / τq)</text>
          </>
        )}
        <text x="18" y="58" fontSize="10" fontWeight="700" fill="#DC2626">vₜ</text>
        <text x="16" y="34" fontSize="10" fontWeight="700" fill="#0F172A">v</text>
        <text x="316" y="184" fontSize="10" fontWeight="700" fill="#0F172A">t</text>
      </>
    );
  }

  if (kind === 'forces-terminal-velocity') {
    return (
      <>
        <circle cx="180" cy="105" r="22" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2.4" />
        <SvgArrow x1={180} y1={83} x2={180} y2={28} color="#059669" strokeWidth={2.8} id="cftv-fd" />
        <SvgArrow x1={180} y1={127} x2={180} y2={182} color="#DC2626" strokeWidth={2.8} id="cftv-mg" />
        <text x="192" y="52" fontSize="11" fontWeight="700" fill="#059669">Fdrag = mg</text>
        <text x="192" y="168" fontSize="11" fontWeight="700" fill="#DC2626">Weight = mg</text>
        <text x="64" y="108" fontSize="11" fontWeight="700" fill="#0F172A">a = 0</text>
        <text x="236" y="108" fontSize="11" fontWeight="700" fill="#2563EB">v = vₜ = const</text>
      </>
    );
  }

  if (kind === 'forces-inclined-plane') {
    return (
      <>
        <polygon points="48,170 314,170 314,56" fill="#F1F5F9" stroke="#64748B" strokeWidth="1.8" />
        <rect
          x="164"
          y="78"
          width="46"
          height="30"
          rx="4"
          fill="#DBEAFE"
          stroke="#2563EB"
          strokeWidth="2"
          transform="rotate(-23 187 93)"
        />
        <SvgArrow x1={187} y1={93} x2={164} y2={38} color="#059669" strokeWidth={2.5} id="cfip-n" />
        <SvgArrow x1={187} y1={93} x2={244} y2={68} color="#D97706" strokeWidth={2.5} id="cfip-f" />
        <SvgArrow x1={187} y1={93} x2={187} y2={166} color="#DC2626" strokeWidth={2.5} id="cfip-mg" />
        <text x="150" y="34" fontSize="10" fontWeight="700" fill="#059669">N = mg cos θ</text>
        <text x="252" y="68" fontSize="10" fontWeight="700" fill="#B45309">f = μ N</text>
        <text x="196" y="156" fontSize="10" fontWeight="700" fill="#DC2626">mg</text>
        <text x="86" y="160" fontSize="11" fill="#334155">θ</text>
      </>
    );
  }

  if (kind === 'forces-connected-bodies') {
    return (
      <>
        {/* Table + pulley */}
        <rect x="34" y="108" width="210" height="76" fill="#F1F5F9" stroke="#94A3B8" strokeWidth="1.6" />
        <circle cx="256" cy="94" r="14" fill="#E2E8F0" stroke="#475569" strokeWidth="2.2" />
        <rect x="86" y="72" width="54" height="36" rx="4" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2" />
        <text x="113" y="94" fontSize="11" fontWeight="700" fill="#1E40AF" textAnchor="middle">m₁</text>
        <line x1="140" y1="84" x2="256" y2="80" stroke="#334155" strokeWidth="2" />
        <line x1="270" y1="94" x2="270" y2="136" stroke="#334155" strokeWidth="2" />
        <rect x="250" y="136" width="40" height="36" rx="4" fill="#FEE2E2" stroke="#DC2626" strokeWidth="2" />
        <text x="270" y="158" fontSize="11" fontWeight="700" fill="#991B1B" textAnchor="middle">m₂</text>
        <SvgArrow x1={140} y1={84} x2={194} y2={82} color="#059669" strokeWidth={2.4} id="cfcb-t1" />
        <SvgArrow x1={270} y1={136} x2={270} y2={106} color="#059669" strokeWidth={2.4} id="cfcb-t2" />
        <text x="176" y="72" fontSize="10" fontWeight="700" fill="#059669">T</text>
        <text x="282" y="124" fontSize="10" fontWeight="700" fill="#059669">T</text>
        <text x="176" y="42" fontSize="11" fontWeight="700" fill="#0F172A" textAnchor="middle">
          Shared |a| and rope tension T
        </text>
      </>
    );
  }

  if (kind === 'forces-pulley-system') {
    return (
      <>
        <line x1="80" y1="26" x2="260" y2="26" stroke="#334155" strokeWidth="3.5" />
        {/* Fixed top pulley */}
        <circle cx="144" cy="54" r="16" fill="#E2E8F0" stroke="#475569" strokeWidth="2" />
        <line x1="144" y1="26" x2="144" y2="54" stroke="#334155" strokeWidth="2.2" />
        {/* Movable bottom pulley */}
        <circle cx="176" cy="118" r="16" fill="#E2E8F0" stroke="#475569" strokeWidth="2" />
        {/* 2 vertical supporting strands */}
        <line x1="160" y1="54" x2="160" y2="118" stroke="#059669" strokeWidth="2.2" />
        <line x1="192" y1="26" x2="192" y2="118" stroke="#059669" strokeWidth="2.2" />
        {/* Pull strand */}
        <line x1="128" y1="54" x2="108" y2="130" stroke="#2563EB" strokeWidth="2.2" />
        <SvgArrow x1={113} y1={110} x2={103} y2={150} color="#2563EB" strokeWidth={2.6} id="cfps-f" />
        <line x1="176" y1="134" x2="176" y2="152" stroke="#334155" strokeWidth="2" />
        <rect x="150" y="152" width="52" height="32" rx="4" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2" />
        <text x="176" y="172" fontSize="11" fontWeight="700" fill="#1E40AF" textAnchor="middle">mg</text>
        <text x="72" y="142" fontSize="10" fontWeight="700" fill="#2563EB">F = mg/2</text>
        <text x="236" y="88" fontSize="10" fontWeight="700" fill="#059669">2 strands (IMA = 2)</text>
      </>
    );
  }

  if (kind === 'forces-atwood-machine') {
    return (
      <>
        <line x1="110" y1="26" x2="250" y2="26" stroke="#334155" strokeWidth="3.5" />
        <line x1="180" y1="26" x2="180" y2="58" stroke="#334155" strokeWidth="2.5" />
        <circle cx="180" cy="58" r="24" fill="#E2E8F0" stroke="#475569" strokeWidth="2.2" />
        <line x1="156" y1="58" x2="156" y2="120" stroke="#334155" strokeWidth="2" />
        <line x1="204" y1="58" x2="204" y2="146" stroke="#334155" strokeWidth="2" />
        <rect x="136" y="120" width="40" height="32" rx="4" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2" />
        <text x="156" y="140" fontSize="11" fontWeight="700" fill="#1E40AF" textAnchor="middle">m₁</text>
        <rect x="182" y="146" width="44" height="38" rx="4" fill="#FEE2E2" stroke="#DC2626" strokeWidth="2" />
        <text x="204" y="169" fontSize="11" fontWeight="700" fill="#991B1B" textAnchor="middle">m₂</text>
        <SvgArrow x1={124} y1={144} x2={124} y2={112} color="#059669" strokeWidth={2.2} id="cfam-a1" />
        <SvgArrow x1={238} y1={148} x2={238} y2={180} color="#DC2626" strokeWidth={2.2} id="cfam-a2" />
        <text x="108" y="132" fontSize="10" fontWeight="700" fill="#059669">a↑</text>
        <text x="246" y="168" fontSize="10" fontWeight="700" fill="#DC2626">a↓</text>
        <text x="278" y="88" fontSize="10" fontWeight="700" fill="#334155">m₂ &gt; m₁</text>
      </>
    );
  }

  if (kind === 'forces-curved-surfaces') {
    return (
      <>
        {/* Smooth hill crest & valley curve */}
        <path d="M 30 144 Q 110 42 182 114 T 330 116" fill="none" stroke="#475569" strokeWidth="2.8" />
        {/* Car at hill crest */}
        <circle cx="110" cy="84" r="9" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2" />
        <SvgArrow x1={110} y1={75} x2={110} y2={42} color="#059669" strokeWidth={2.3} id="cfcs-n1" />
        <SvgArrow x1={110} y1={93} x2={110} y2={140} color="#DC2626" strokeWidth={2.5} id="cfcs-mg1" />
        <text x="110" y="34" fontSize="10" fontWeight="700" fill="#059669" textAnchor="middle">N = m(g − v²/R)</text>

        {/* Car at valley dip */}
        <circle cx="256" cy="140" r="9" fill="#FEE2E2" stroke="#DC2626" strokeWidth="2" />
        <SvgArrow x1={256} y1={131} x2={256} y2={66} color="#059669" strokeWidth={2.8} id="cfcs-n2" />
        <SvgArrow x1={256} y1={149} x2={256} y2={182} color="#DC2626" strokeWidth={2.3} id="cfcs-mg2" />
        <text x="256" y="56" fontSize="10" fontWeight="700" fill="#059669" textAnchor="middle">N = m(g + v²/R)</text>
      </>
    );
  }

  // forces-contact-constraints
  return (
    <>
      <line x1="36" y1="158" x2={w - 36} y2="158" stroke="#475569" strokeWidth="2.5" />
      <rect x="136" y="106" width="88" height="52" rx="4" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2" />
      <circle cx="180" cy="158" r="4" fill="#0F172A" />
      <line x1="180" y1="68" x2="118" y2="68" stroke="#CBD5E1" strokeWidth="1.5" strokeDasharray="4 3" />
      <line x1="118" y1="68" x2="118" y2="158" stroke="#CBD5E1" strokeWidth="1.5" strokeDasharray="4 3" />
      <SvgArrow x1={180} y1={158} x2={180} y2={68} color="#059669" strokeWidth={2.5} id="cfcc-n" />
      <SvgArrow x1={180} y1={158} x2={118} y2={158} color="#D97706" strokeWidth={2.5} id="cfcc-f" />
      <SvgArrow x1={180} y1={158} x2={118} y2={68} color="#DC2626" strokeWidth={3} id="cfcc-r" />
      <text x="192" y="76" fontSize="11" fontWeight="700" fill="#059669">N (⊥ constraint)</text>
      <text x="92" y="176" fontSize="11" fontWeight="700" fill="#B45309" textAnchor="middle">f (∥ friction)</text>
      <text x="86" y="64" fontSize="11" fontWeight="700" fill="#DC2626">R = N + f</text>
      <text x={w / 2} y={h - 14} fontSize="10" fill="#475569" textAnchor="middle">
        Normal + friction form the total surface contact force R
      </text>
    </>
  );
}

export function CommonForcesPracticeSvgContent({
  diagram,
}: {
  diagram: Extract<NonNullable<PracticeQuestion['diagram']>, { title: string }>;
}) {
  if (diagram.kind === 'forces-atwood-pulley') {
    return (
      <>
        <line x1="100" y1="22" x2="220" y2="22" stroke="#334155" strokeWidth="3" />
        <line x1="160" y1="22" x2="160" y2="52" stroke="#334155" strokeWidth="2.2" />
        <circle cx="160" cy="52" r="20" fill="#E2E8F0" stroke="#475569" strokeWidth="2" />
        <line x1="140" y1="52" x2="140" y2="108" stroke="#334155" strokeWidth="2" />
        <line x1="180" y1="52" x2="180" y2="128" stroke="#334155" strokeWidth="2" />
        <rect x="122" y="108" width="36" height="32" rx="4" fill="#DBEAFE" stroke="#2563EB" strokeWidth="1.8" />
        <text x="140" y="128" fontSize="10" fontWeight="700" fill="#1E40AF" textAnchor="middle">4 kg</text>
        <rect x="162" y="128" width="36" height="36" rx="4" fill="#FEE2E2" stroke="#DC2626" strokeWidth="1.8" />
        <text x="180" y="150" fontSize="10" fontWeight="700" fill="#991B1B" textAnchor="middle">6 kg</text>
        <text x="242" y="114" fontSize="10" fontWeight="700" fill="#0F172A">g = 9.8 m/s²</text>
        <text x="242" y="132" fontSize="10" fontWeight="700" fill="#059669">a = ?, T = ?</text>
      </>
    );
  }

  if (diagram.kind === 'forces-spring-friction') {
    return (
      <>
        <line x1="34" y1="36" x2="34" y2="136" stroke="#334155" strokeWidth="3" />
        <line x1="34" y1="136" x2="292" y2="136" stroke="#475569" strokeWidth="2" />
        <polyline
          points="34,114 54,114 64,100 76,128 88,100 100,128 112,100 122,114 142,114"
          fill="none"
          stroke="#475569"
          strokeWidth="2"
        />
        <rect x="142" y="96" width="46" height="40" rx="4" fill="#DBEAFE" stroke="#2563EB" strokeWidth="1.8" />
        <text x="165" y="120" fontSize="10" fontWeight="700" fill="#1E40AF" textAnchor="middle">5 kg</text>
        <SvgArrow x1={188} y1={116} x2={256} y2={116} color="#059669" strokeWidth={2.4} id="pq-fsf-pull" />
        <text x="224" y="104" fontSize="10" fontWeight="700" fill="#059669" textAnchor="middle">k = 200 N/m</text>
        <text x="165" y="160" fontSize="10" fontWeight="700" fill="#DC2626" textAnchor="middle">
          Δx = 0.15 m · μₛ = 0.70
        </text>
      </>
    );
  }

  // forces-curved-track
  return (
    <>
      <path d="M 34 150 Q 160 32 286 150" fill="none" stroke="#475569" strokeWidth="2.5" />
      <circle cx="160" cy="84" r="8" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2" />
      <SvgArrow x1={160} y1={76} x2={160} y2={42} color="#059669" strokeWidth={2.3} id="pq-fct-n" />
      <SvgArrow x1={160} y1={92} x2={160} y2={140} color="#DC2626" strokeWidth={2.4} id="pq-fct-mg" />
      <text x="172" y="54" fontSize="10" fontWeight="700" fill="#059669">N = ?</text>
      <text x="172" y="132" fontSize="10" fontWeight="700" fill="#DC2626">mg</text>
      <text x="160" y="168" fontSize="10" fontWeight="700" fill="#334155" textAnchor="middle">
        Hill Crest: R = 40 m, v = 14 m/s, m = 800 kg
      </text>
    </>
  );
}
