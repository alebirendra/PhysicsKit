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

export const STATICS_DIAGRAM_KINDS = new Set<string>([
  'statics-conditions',
  'statics-translational',
  'statics-rotational',
  'statics-concurrent',
  'statics-nonconcurrent',
  'statics-moments-couples',
  'statics-center-gravity',
  'statics-centroid',
  'statics-limiting-friction',
  'statics-ladder-beam',
  'statics-truss-frame',
  'statics-stability',
]);

export function StaticsTopicSvgContent({
  kind,
  w,
  h,
}: {
  kind: TopicDiagramSpec['kind'];
  w: number;
  h: number;
}) {
  if (kind === 'statics-conditions') {
    return (
      <>
        <rect x="64" y="96" width="232" height="18" rx="3" fill="#E2E8F0" stroke="#334155" strokeWidth="2" />
        <polygon points="74,114 64,134 84,134" fill="#2563EB" />
        <circle cx="282" cy="124" r="9" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2" />
        <SvgArrow x1={74} y1={146} x2={74} y2={116} color="#059669" strokeWidth={2.5} id="sc-ra" />
        <SvgArrow x1={282} y1={146} x2={282} y2={134} color="#059669" strokeWidth={2.5} id="sc-rb" />
        <SvgArrow x1={164} y1={50} x2={164} y2={95} color="#DC2626" strokeWidth={2.6} id="sc-w" />
        <SvgArrow x1={222} y1={60} x2={222} y2={95} color="#D97706" strokeWidth={2.4} id="sc-p" />
        <text x="58" y="158" fontSize="10" fontWeight="700" fill="#059669">R_A</text>
        <text x="274" y="158" fontSize="10" fontWeight="700" fill="#059669">R_B</text>
        <text x="164" y="42" fontSize="10" fontWeight="700" fill="#DC2626" textAnchor="middle">W_beam</text>
        <text x="228" y="54" fontSize="10" fontWeight="700" fill="#D97706">Load P</text>
        <text x={w / 2} y={h - 12} fontSize="10" fontWeight="700" fill="#1E40AF" textAnchor="middle">
          ΣFx = 0, ΣFy = 0, and Στ_O = 0 hold simultaneously
        </text>
      </>
    );
  }

  if (kind === 'statics-translational') {
    return (
      <>
        <circle cx="110" cy="96" r="6" fill="#0F172A" />
        <SvgArrow x1={110} y1={96} x2={52} y2={58} color="#2563EB" strokeWidth={2.5} id="st-t1" />
        <SvgArrow x1={110} y1={96} x2={168} y2={48} color="#059669" strokeWidth={2.5} id="st-t2" />
        <SvgArrow x1={110} y1={96} x2={110} y2={156} color="#DC2626" strokeWidth={2.5} id="st-w" />
        <text x="44" y="52" fontSize="10" fontWeight="700" fill="#2563EB">T₁</text>
        <text x="172" y="48" fontSize="10" fontWeight="700" fill="#059669">T₂</text>
        <text x="118" y="152" fontSize="10" fontWeight="700" fill="#DC2626">W</text>

        <SvgArrow x1={236} y1={142} x2={236} y2={62} color="#DC2626" strokeWidth={2.4} id="st-pw" />
        <SvgArrow x1={236} y1={62} x2={302} y2={92} color="#2563EB" strokeWidth={2.4} id="st-pt1" />
        <SvgArrow x1={302} y1={92} x2={236} y2={142} color="#059669" strokeWidth={2.4} id="st-pt2" />
        <text x="272" y="156" fontSize="9.5" fontWeight="700" fill="#334155" textAnchor="middle">
          Closed Polygon
        </text>
        <text x={w / 2} y={h - 10} fontSize="10" fontWeight="700" fill="#0F172A" textAnchor="middle">
          Head-to-tail sum returns to start: ΣF = 0
        </text>
      </>
    );
  }

  if (kind === 'statics-rotational') {
    return (
      <>
        <line x1="68" y1="30" x2="68" y2="162" stroke="#475569" strokeWidth="4" />
        <rect x="68" y="106" width="198" height="14" rx="2" fill="#E2E8F0" stroke="#334155" strokeWidth="2" />
        <circle cx="68" cy="113" r="6" fill="#2563EB" />
        <text x="48" y="117" fontSize="10" fontWeight="700" fill="#1D4ED8">Pin O</text>
        <line x1="68" y1="42" x2="218" y2="106" stroke="#059669" strokeWidth="2.4" />
        <SvgArrow x1={218} y1={106} x2={156} y2={79} color="#059669" strokeWidth={2.8} id="sr-t" />
        <SvgArrow x1={167} y1={120} x2={167} y2={158} color="#DC2626" strokeWidth={2.3} id="sr-wb" />
        <SvgArrow x1={256} y1={120} x2={256} y2={166} color="#D97706" strokeWidth={2.6} id="sr-ws" />
        <text x="164" y="72" fontSize="10" fontWeight="700" fill="#059669">T</text>
        <text x="174" y="154" fontSize="9.5" fontWeight="700" fill="#DC2626">W_boom</text>
        <text x="262" y="154" fontSize="9.5" fontWeight="700" fill="#D97706">W_sign</text>
        <text x={w / 2} y={h - 10} fontSize="10" fontWeight="700" fill="#1E40AF" textAnchor="middle">
          Pivot at O eliminates O_x and O_y from Στ_O = 0
        </text>
      </>
    );
  }

  if (kind === 'statics-concurrent') {
    return (
      <>
        <circle cx="176" cy="94" r="6" fill="#0F172A" />
        <SvgArrow x1={176} y1={94} x2={106} y2={46} color="#2563EB" strokeWidth={2.5} id="sco-1" />
        <SvgArrow x1={176} y1={94} x2={254} y2={54} color="#059669" strokeWidth={2.5} id="sco-2" />
        <SvgArrow x1={176} y1={94} x2={176} y2={158} color="#DC2626" strokeWidth={2.5} id="sco-3" />
        <path d="M 152 77 A 28 28 0 0 1 200 78" fill="none" stroke="#64748B" strokeWidth="1.5" />
        <text x="176" y="64" fontSize="10" fontWeight="700" fill="#475569" textAnchor="middle">γ</text>
        <text x="142" y="114" fontSize="10" fontWeight="700" fill="#475569">β</text>
        <text x="206" y="114" fontSize="10" fontWeight="700" fill="#475569">α</text>
        <text x="92" y="42" fontSize="10" fontWeight="700" fill="#2563EB">F₁</text>
        <text x="262" y="52" fontSize="10" fontWeight="700" fill="#059669">F₂</text>
        <text x="184" y="156" fontSize="10" fontWeight="700" fill="#DC2626">F₃</text>
        <text x={w / 2} y={h - 10} fontSize="10" fontWeight="700" fill="#0F172A" textAnchor="middle">
          Lami&apos;s Theorem: F₁/sinα = F₂/sinβ = F₃/sinγ
        </text>
      </>
    );
  }

  if (kind === 'statics-nonconcurrent') {
    return (
      <>
        <rect x="64" y="62" width="160" height="72" rx="6" fill="#EFF6FF" stroke="#2563EB" strokeWidth="2" />
        <SvgArrow x1={96} y1={62} x2={96} y2={26} color="#059669" strokeWidth={2.5} id="snc-1" />
        <SvgArrow x1={192} y1={134} x2={192} y2={166} color="#DC2626" strokeWidth={2.5} id="snc-2" />
        <SvgArrow x1={224} y1={84} x2={276} y2={84} color="#D97706" strokeWidth={2.5} id="snc-3" />
        <circle cx="96" cy="116" r="4.5" fill="#0F172A" />
        <text x="86" y="130" fontSize="10" fontWeight="700" fill="#0F172A">O</text>
        <text x="104" y="34" fontSize="10" fontWeight="700" fill="#059669">F₁</text>
        <text x="200" y="162" fontSize="10" fontWeight="700" fill="#DC2626">F₂</text>
        <text x="282" y="88" fontSize="10" fontWeight="700" fill="#D97706">F₃</text>
        <text x={w / 2} y={h - 10} fontSize="10" fontWeight="700" fill="#1E40AF" textAnchor="middle">
          Equivalent system at O: Resultant R = ΣF + Moment M_O = Στ_O
        </text>
      </>
    );
  }

  if (kind === 'statics-moments-couples') {
    return (
      <>
        <line x1="94" y1="98" x2="262" y2="98" stroke="#334155" strokeWidth="4" strokeLinecap="round" />
        <SvgArrow x1={94} y1={98} x2={94} y2={156} color="#DC2626" strokeWidth={2.6} id="smc-f1" />
        <SvgArrow x1={262} y1={98} x2={262} y2={40} color="#2563EB" strokeWidth={2.6} id="smc-f2" />
        <line x1="94" y1="84" x2="262" y2="84" stroke="#64748B" strokeWidth="1.4" strokeDasharray="3 3" />
        <text x="178" y="76" fontSize="10" fontWeight="700" fill="#0F172A" textAnchor="middle">d_⊥</text>
        <text x="74" y="150" fontSize="10" fontWeight="700" fill="#DC2626">−F</text>
        <text x="270" y="48" fontSize="10" fontWeight="700" fill="#2563EB">+F</text>
        <path d="M 156 122 A 22 22 0 1 0 198 116" fill="none" stroke="#059669" strokeWidth="2.2" />
        <text x="178" y="138" fontSize="10" fontWeight="700" fill="#059669" textAnchor="middle">C = F d_⊥</text>
        <text x={w / 2} y={h - 10} fontSize="10" fontWeight="700" fill="#1E40AF" textAnchor="middle">
          Pure couple torque C is identical about every pivot point
        </text>
      </>
    );
  }

  if (kind === 'statics-center-gravity') {
    return (
      <>
        <rect x="148" y="34" width="44" height="128" rx="3" fill="#EFF6FF" stroke="#2563EB" strokeWidth="2" />
        <SvgArrow x1={198} y1={46} x2={198} y2={66} color="#DC2626" strokeWidth={2} id="scg-1" />
        <SvgArrow x1={198} y1={94} x2={198} y2={122} color="#DC2626" strokeWidth={2.3} id="scg-2" />
        <SvgArrow x1={198} y1={134} x2={198} y2={170} color="#DC2626" strokeWidth={2.7} id="scg-3" />
        <circle cx="170" cy="96" r="4.5" fill="#059669" />
        <circle cx="170" cy="112" r="4.5" fill="#DC2626" />
        <text x="136" y="99" fontSize="10" fontWeight="700" fill="#059669" textAnchor="end">CM (H/2)</text>
        <text x="136" y="116" fontSize="10" fontWeight="700" fill="#DC2626" textAnchor="end">CG (lower)</text>
        <text x="210" y="60" fontSize="9.5" fill="#475569">weaker g aloft</text>
        <text x="210" y="156" fontSize="9.5" fill="#475569">stronger g below</text>
        <text x={w / 2} y={h - 10} fontSize="10" fontWeight="700" fill="#0F172A" textAnchor="middle">
          Non-uniform g(y) separates CG from CM
        </text>
      </>
    );
  }

  if (kind === 'statics-centroid') {
    return (
      <>
        <rect x="78" y="42" width="204" height="112" rx="4" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2.2" />
        <circle cx="226" cy="98" r="30" fill="#F8FAFC" stroke="#DC2626" strokeWidth="2" strokeDasharray="4 3" />
        <circle cx="180" cy="98" r="3.5" fill="#64748B" />
        <circle cx="152" cy="98" r="5" fill="#059669" />
        <text x="180" y="88" fontSize="9.5" fill="#64748B" textAnchor="middle">Base C₀</text>
        <text x="148" y="116" fontSize="10" fontWeight="700" fill="#059669" textAnchor="middle">Centroid C</text>
        <text x="226" y="102" fontSize="9.5" fontWeight="700" fill="#DC2626" textAnchor="middle">−A_hole</text>
        <text x={w / 2} y={h - 10} fontSize="10" fontWeight="700" fill="#1E40AF" textAnchor="middle">
          Cutout removes +x area, shifting centroid opposite (−x)
        </text>
      </>
    );
  }

  if (kind === 'statics-limiting-friction') {
    return (
      <>
        <line x1="48" y1="146" x2="312" y2="146" stroke="#64748B" strokeWidth="2.5" />
        <rect x="138" y="106" width="84" height="40" rx="4" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2" />
        <polygon points="180,146 138,44 222,44" fill="#FEF3C7" fillOpacity="0.6" stroke="#D97706" strokeWidth="1.4" strokeDasharray="4 3" />
        <SvgArrow x1={180} y1={146} x2={180} y2={50} color="#059669" strokeWidth={2.3} id="slf-n" />
        <SvgArrow x1={180} y1={146} x2={140} y2={146} color="#DC2626" strokeWidth={2.5} id="slf-fs" />
        <SvgArrow x1={180} y1={146} x2={140} y2={50} color="#D97706" strokeWidth={2.6} id="slf-r" />
        <text x="186" y="64" fontSize="10" fontWeight="700" fill="#059669">N</text>
        <text x="122" y="160" fontSize="10" fontWeight="700" fill="#DC2626">f_s ≤ μ_s N</text>
        <text x="126" y="66" fontSize="10" fontWeight="700" fill="#D97706">R_max</text>
        <text x="234" y="70" fontSize="9.5" fontWeight="700" fill="#B45309">ϕ_s = arctan μ_s</text>
        <text x={w / 2} y={h - 10} fontSize="10" fontWeight="700" fill="#0F172A" textAnchor="middle">
          Contact force R stays inside the friction cone until slip
        </text>
      </>
    );
  }

  if (kind === 'statics-ladder-beam') {
    return (
      <>
        <line x1="94" y1="28" x2="94" y2="156" stroke="#475569" strokeWidth="3.5" />
        <line x1="94" y1="156" x2="294" y2="156" stroke="#475569" strokeWidth="3.5" />
        <line x1="94" y1="48" x2="246" y2="156" stroke="#2563EB" strokeWidth="5" strokeLinecap="round" />
        <SvgArrow x1={94} y1={48} x2={144} y2={48} color="#059669" strokeWidth={2.5} id="slb-nw" />
        <SvgArrow x1={246} y1={156} x2={246} y2={112} color="#059669" strokeWidth={2.5} id="slb-nf" />
        <SvgArrow x1={246} y1={156} x2={196} y2={156} color="#DC2626" strokeWidth={2.6} id="slb-fs" />
        <SvgArrow x1={170} y1={102} x2={170} y2={146} color="#0F172A" strokeWidth={2.2} id="slb-mg" />
        <text x="148" y="46" fontSize="10" fontWeight="700" fill="#059669">N_w</text>
        <text x="254" y="122" fontSize="10" fontWeight="700" fill="#059669">N_f</text>
        <text x="208" y="170" fontSize="10" fontWeight="700" fill="#DC2626">f_s = N_w</text>
        <text x="176" y="136" fontSize="10" fontWeight="700" fill="#0F172A">W_tot</text>
        <text x="218" y="148" fontSize="10" fill="#334155">θ</text>
        <text x={w / 2} y={h - 8} fontSize="10" fontWeight="700" fill="#1E40AF" textAnchor="middle">
          Minimum safe angle prevents f_s from exceeding μ_s N_f
        </text>
      </>
    );
  }

  if (kind === 'statics-truss-frame') {
    return (
      <>
        <line x1="68" y1="146" x2="292" y2="146" stroke="#2563EB" strokeWidth="4" />
        <line x1="68" y1="146" x2="180" y2="54" stroke="#DC2626" strokeWidth="4" />
        <line x1="292" y1="146" x2="180" y2="54" stroke="#DC2626" strokeWidth="4" />
        <line x1="180" y1="54" x2="180" y2="146" stroke="#94A3B8" strokeWidth="2.8" strokeDasharray="5 4" />
        <circle cx="68" cy="146" r="5" fill="#0F172A" />
        <circle cx="180" cy="146" r="5" fill="#0F172A" />
        <circle cx="292" cy="146" r="5" fill="#0F172A" />
        <circle cx="180" cy="54" r="5" fill="#0F172A" />
        <SvgArrow x1={180} y1={22} x2={180} y2={48} color="#0F172A" strokeWidth={2.5} id="stf-p" />
        <text x="188" y="34" fontSize="10" fontWeight="700" fill="#0F172A">Load P_B</text>
        <text x="106" y="88" fontSize="10" fontWeight="700" fill="#DC2626">Compression (C)</text>
        <text x="122" y="164" fontSize="10" fontWeight="700" fill="#2563EB">Tension (T)</text>
        <text x="188" y="114" fontSize="9.5" fontWeight="700" fill="#64748B">Zero-force (P_D=0)</text>
        <text x={w / 2} y={h - 8} fontSize="10" fontWeight="700" fill="#1E40AF" textAnchor="middle">
          Two-force pin-jointed bars carry pure axial tension or compression
        </text>
      </>
    );
  }

  return (
    <>
      <line x1="48" y1="158" x2="312" y2="96" stroke="#64748B" strokeWidth="2.5" />
      <g transform="rotate(-13 180 128)">
        <rect x="148" y="42" width="44" height="86" rx="4" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2.2" />
        <circle cx="170" cy="85" r="4" fill="#DC2626" />
      </g>
      <line x1="160" y1="88" x2="160" y2="156" stroke="#DC2626" strokeWidth="2" strokeDasharray="4 3" />
      <text x="172" y="76" fontSize="10" fontWeight="700" fill="#DC2626">CM</text>
      <text x="98" y="116" fontSize="9.5" fontWeight="700" fill="#B91C1C">Plumb line</text>
      <text x={w / 2} y={h - 10} fontSize="10" fontWeight="700" fill="#0F172A" textAnchor="middle">
        Tipping starts when tan θ &gt; w/h (d²U/dq² &lt; 0)
      </text>
    </>
  );
}

export function StaticsPracticeSvgContent({
  diagram,
}: {
  diagram: Extract<PracticeQuestion['diagram'], { title: string }>;
}) {
  if (diagram.kind === 'statics-concurrent-rope') {
    return (
      <>
        <line x1="46" y1="32" x2="274" y2="32" stroke="#475569" strokeWidth="3" />
        <line x1="72" y1="32" x2="160" y2="96" stroke="#2563EB" strokeWidth="2.5" />
        <line x1="248" y1="32" x2="160" y2="96" stroke="#2563EB" strokeWidth="2.5" />
        <circle cx="160" cy="96" r="5" fill="#0F172A" />
        <line x1="160" y1="96" x2="160" y2="124" stroke="#334155" strokeWidth="2.2" />
        <rect x="136" y="124" width="48" height="32" rx="4" fill="#FEE2E2" stroke="#DC2626" strokeWidth="2" />
        <text x="160" y="144" fontSize="10.5" fontWeight="700" fill="#991B1B" textAnchor="middle">100 N</text>
        <text x="98" y="54" fontSize="10" fontWeight="700" fill="#2563EB">30°</text>
        <text x="206" y="54" fontSize="10" fontWeight="700" fill="#2563EB">30°</text>
        <text x="160" y="176" fontSize="10" fontWeight="700" fill="#0F172A" textAnchor="middle">
          Find cable tension T
        </text>
      </>
    );
  }

  if (diagram.kind === 'statics-ladder-wall') {
    return (
      <>
        <line x1="76" y1="24" x2="76" y2="152" stroke="#475569" strokeWidth="3" />
        <line x1="76" y1="152" x2="254" y2="152" stroke="#475569" strokeWidth="3" />
        <line x1="76" y1="44" x2="184" y2="152" stroke="#2563EB" strokeWidth="4.5" strokeLinecap="round" />
        <SvgArrow x1={76} y1={44} x2={126} y2={44} color="#059669" strokeWidth={2.5} id="pq-slw-nw" />
        <SvgArrow x1={130} y1={98} x2={130} y2={140} color="#DC2626" strokeWidth={2.3} id="pq-slw-mg" />
        <text x="132" y="44" fontSize="10" fontWeight="700" fill="#059669">N_w = ?</text>
        <text x="138" y="126" fontSize="10" fontWeight="700" fill="#DC2626">20 kg</text>
        <text x="158" y="144" fontSize="10" fill="#334155">45°</text>
        <text x="218" y="96" fontSize="9.5" fill="#64748B">Smooth wall</text>
      </>
    );
  }

  return (
    <>
      <rect x="44" y="90" width="232" height="16" rx="2" fill="#E2E8F0" stroke="#334155" strokeWidth="2" />
      <polygon points="48,106 38,124 58,124" fill="#2563EB" />
      <circle cx="272" cy="115" r="8" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2" />
      <SvgArrow x1={206} y1={38} x2={206} y2={88} color="#DC2626" strokeWidth={2.6} id="pq-sbl-p" />
      <SvgArrow x1={272} y1={148} x2={272} y2={124} color="#059669" strokeWidth={2.4} id="pq-sbl-rb" />
      <text x="206" y="30" fontSize="10" fontWeight="700" fill="#DC2626" textAnchor="middle">P = 500 N (x = 7 m)</text>
      <text x="48" y="142" fontSize="10" fontWeight="700" fill="#1D4ED8" textAnchor="middle">Pin A (0)</text>
      <text x="266" y="164" fontSize="10" fontWeight="700" fill="#059669" textAnchor="middle">R_B = ? (10 m)</text>
    </>
  );
}
