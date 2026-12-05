import type { PracticeQuestion, TopicDiagramSpec } from '../../types/physics';

export const SPECIAL_RELATIVITY_DIAGRAM_KINDS = new Set<string>([
  'sr-galilean',
  'sr-principle-relativity',
  'sr-galilean-limits',
  'sr-lorentz-transforms',
  'sr-simultaneity',
  'sr-time-dilation',
  'sr-length-contraction',
  'sr-velocity-addition',
  'sr-momentum',
  'sr-energy',
  'sr-energy-momentum',
  'sr-newtonian-limit',
  'sr-particle-dynamics',
]);

function Arrow({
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

export function SpecialRelativityTopicSvgContent({
  kind,
  w,
  h,
}: {
  kind: TopicDiagramSpec['kind'];
  w: number;
  h: number;
}) {
  if (kind === 'sr-galilean') {
    return (
      <>
        <text x={w / 2} y="22" fontSize="11" fontWeight="700" fill="#0F172A" textAnchor="middle">
          Galilean Frame Translation: x&apos; = x − vt, t&apos; = t
        </text>
        {/* S axes */}
        <Arrow x1={48} y1={164} x2={48} y2={48} color="#2563EB" id="srg-ys" />
        <Arrow x1={48} y1={164} x2={148} y2={164} color="#2563EB" id="srg-xs" />
        <text x="54" y="54" fontSize="10" fontWeight="700" fill="#2563EB">y (Frame S)</text>
        <text x="148" y="176" fontSize="9.5" fill="#2563EB" textAnchor="end">x</text>

        {/* S' axes shifted by vt */}
        <Arrow x1={174} y1={164} x2={174} y2={58} color="#059669" id="srg-ysp" />
        <Arrow x1={174} y1={164} x2={292} y2={164} color="#059669" id="srg-xsp" />
        <Arrow x1={182} y1={72} x2={236} y2={72} color="#D97706" id="srg-v" />
        <text x="209" y="64" fontSize="10" fontWeight="700" fill="#D97706" textAnchor="middle">v</text>

        {/* Event P */}
        <circle cx="248" cy="106" r="5" fill="#DC2626" />
        <text x="256" y="102" fontSize="10" fontWeight="700" fill="#DC2626">Event P(x, t)</text>
        <Arrow x1={48} y1={134} x2={174} y2={134} color="#64748B" dashed strokeWidth={1.8} id="srg-vt" />
        <text x="111" y="128" fontSize="9.5" fontWeight="700" fill="#475569" textAnchor="middle">vt</text>
        <text x={w / 2} y={h - 14} fontSize="9.5" fill="#475569" textAnchor="middle">
          Universal Newtonian clock: t&apos; = t everywhere
        </text>
      </>
    );
  }

  if (kind === 'sr-principle-relativity') {
    return (
      <>
        <text x={w / 2} y="22" fontSize="11" fontWeight="700" fill="#0F172A" textAnchor="middle">
          Einstein&apos;s Postulates: All Inertial Frames Equivalent &amp; c Invariant
        </text>
        <rect x="26" y="42" width="142" height="122" rx="8" fill="#EFF6FF" stroke="#2563EB" strokeWidth="1.6" />
        <text x="97" y="60" fontSize="10" fontWeight="700" fill="#1E40AF" textAnchor="middle">Lab Frame S</text>
        <circle cx="52" cy="108" r="5" fill="#D97706" />
        <Arrow x1={57} y1={108} x2={146} y2={108} color="#DC2626" id="srpr-c1" />
        <text x="102" y="98" fontSize="10" fontWeight="700" fill="#DC2626" textAnchor="middle">Light pulse: c</text>
        <text x="97" y="148" fontSize="9" fill="#334155" textAnchor="middle">Same laws of physics</text>

        <rect x="192" y="42" width="142" height="122" rx="8" fill="#ECFDF5" stroke="#059669" strokeWidth="1.6" />
        <text x="263" y="60" fontSize="10" fontWeight="700" fill="#065F46" textAnchor="middle">Train Frame S&apos; (v →)</text>
        <circle cx="218" cy="108" r="5" fill="#D97706" />
        <Arrow x1={223} y1={108} x2={312} y2={108} color="#DC2626" id="srpr-c2" />
        <text x="268" y="98" fontSize="10" fontWeight="700" fill="#DC2626" textAnchor="middle">Light pulse: still c</text>
        <text x="263" y="148" fontSize="9" fill="#334155" textAnchor="middle">c = 299,792,458 m/s</text>
      </>
    );
  }

  if (kind === 'sr-galilean-limits') {
    return (
      <>
        <text x={w / 2} y="22" fontSize="11" fontWeight="700" fill="#0F172A" textAnchor="middle">
          Breakup of Galilean Boosts Near Speed c &amp; Wave Equations
        </text>
        <line x1="36" y1="158" x2="324" y2="158" stroke="#64748B" strokeWidth="1.6" />
        <line x1="56" y1="38" x2="56" y2="168" stroke="#64748B" strokeWidth="1.6" />
        {/* Light speed barrier */}
        <line x1="56" y1="78" x2="318" y2="78" stroke="#DC2626" strokeWidth="2" strokeDasharray="5 4" />
        <text x="314" y="72" fontSize="9.5" fontWeight="700" fill="#DC2626" textAnchor="end">Barrier u = c</text>
        {/* Galilean straight line breaking c */}
        <line x1="56" y1="158" x2="296" y2="42" stroke="#94A3B8" strokeWidth="2" strokeDasharray="4 3" />
        <text x="220" y="54" fontSize="9.5" fontWeight="700" fill="#64748B">Galilean u&apos; + v &gt; c (fails)</text>
        {/* Relativistic saturation */}
        <path d="M 56 158 Q 160 94 316 81" fill="none" stroke="#2563EB" strokeWidth="2.8" />
        <text x="228" y="114" fontSize="10" fontWeight="700" fill="#2563EB">Lorentz-covariant</text>
        <text x={w / 2} y={h - 12} fontSize="9" fill="#475569" textAnchor="middle">
          Maxwell&apos;s equations stay invariant under Lorentz boosts, not Galilean shifts
        </text>
      </>
    );
  }

  if (kind === 'sr-lorentz-transforms') {
    return (
      <>
        <text x={w / 2} y="22" fontSize="11" fontWeight="700" fill="#0F172A" textAnchor="middle">
          Minkowski Axis Scissoring &amp; Invariant Hyperbola
        </text>
        {/* Axes S */}
        <Arrow x1={180} y1={174} x2={180} y2={36} color="#334155" strokeWidth={1.8} id="srlt-ct" />
        <Arrow x1={48} y1={152} x2={316} y2={152} color="#334155" strokeWidth={1.8} id="srlt-x" />
        <text x="166" y="46" fontSize="10" fontWeight="700" fill="#334155">ct</text>
        <text x="314" y="166" fontSize="10" fontWeight="700" fill="#334155">x</text>
        {/* Light cone 45 deg */}
        <line x1="80" y1="184" x2="290" y2="42" stroke="#D97706" strokeWidth="1.8" strokeDasharray="4 3" />
        <line x1="280" y1="184" x2="70" y2="42" stroke="#D97706" strokeWidth="1.8" strokeDasharray="4 3" />
        <text x="284" y="48" fontSize="9" fontWeight="700" fill="#D97706">x = ct</text>
        {/* Boosted axes */}
        <Arrow x1={180} y1={152} x2={228} y2={46} color="#2563EB" strokeWidth={2.4} id="srlt-ctp" />
        <Arrow x1={180} y1={152} x2={296} y2={106} color="#059669" strokeWidth={2.4} id="srlt-xp" />
        <text x="234" y="52" fontSize="10" fontWeight="700" fill="#2563EB">ct&apos;</text>
        <text x="302" y="110" fontSize="10" fontWeight="700" fill="#059669">x&apos;</text>
        {/* Hyperbola */}
        <path d="M 102 68 Q 180 112 258 68" fill="none" stroke="#DC2626" strokeWidth="2.2" />
        <text x="92" y="64" fontSize="9" fontWeight="700" fill="#DC2626">(ct)² − x² = s²</text>
      </>
    );
  }

  if (kind === 'sr-simultaneity') {
    return (
      <>
        <text x={w / 2} y="22" fontSize="11" fontWeight="700" fill="#0F172A" textAnchor="middle">
          Relativity of Simultaneity: Δt&apos; = −γv Δx / c² ≠ 0
        </text>
        {/* Horizontal axis x */}
        <line x1="40" y1="146" x2="320" y2="146" stroke="#475569" strokeWidth="1.8" />
        <line x1="180" y1="176" x2="180" y2="38" stroke="#475569" strokeWidth="1.8" />
        {/* Two events A and B simultaneous in S */}
        <circle cx="96" cy="146" r="5" fill="#2563EB" />
        <circle cx="264" cy="146" r="5" fill="#2563EB" />
        <text x="96" y="164" fontSize="10" fontWeight="700" fill="#2563EB" textAnchor="middle">A (t=0)</text>
        <text x="264" y="164" fontSize="10" fontWeight="700" fill="#2563EB" textAnchor="middle">B (t=0)</text>
        {/* Tilted x' axis for S' */}
        <Arrow x1={70} y1={174} x2={300} y2={92} color="#DC2626" strokeWidth={2.5} id="srsim-xp" />
        <text x="304" y="96" fontSize="10" fontWeight="700" fill="#DC2626">t&apos; = 0</text>
        <line x1="264" y1="146" x2="264" y2="105" stroke="#059669" strokeWidth="2" strokeDasharray="3 3" />
        <text x="272" y="128" fontSize="9.5" fontWeight="700" fill="#059669">B occurs earlier in S&apos;!</text>
      </>
    );
  }

  if (kind === 'sr-time-dilation') {
    return (
      <>
        <text x={w / 2} y="22" fontSize="11" fontWeight="700" fill="#0F172A" textAnchor="middle">
          Transverse Light Clock: Δt = γ Δτ
        </text>
        {/* Rest frame left */}
        <rect x="34" y="42" width="110" height="124" rx="8" fill="#EFF6FF" stroke="#93C5FD" />
        <text x="89" y="58" fontSize="9.5" fontWeight="700" fill="#1D4ED8" textAnchor="middle">Rest Clock (Δτ)</text>
        <line x1="64" y1="74" x2="114" y2="74" stroke="#334155" strokeWidth="3" />
        <line x1="64" y1="148" x2="114" y2="148" stroke="#334155" strokeWidth="3" />
        <Arrow x1={89} y1={144} x2={89} y2={78} color="#D97706" strokeWidth={2.2} id="srtd-v1" />
        <text x="98" y="114" fontSize="9.5" fontWeight="700" fill="#B45309">cΔτ/2</text>

        {/* Moving frame right */}
        <rect x="164" y="42" width="174" height="124" rx="8" fill="#FFFBEB" stroke="#FCD34D" />
        <text x="251" y="58" fontSize="9.5" fontWeight="700" fill="#92400E" textAnchor="middle">Moving Clock (v →): Δt = γΔτ</text>
        <path d="M 184 146 L 251 74 L 318 146" fill="none" stroke="#DC2626" strokeWidth="2.4" />
        <line x1="251" y1="74" x2="251" y2="146" stroke="#2563EB" strokeWidth="1.6" strokeDasharray="3 3" />
        <line x1="184" y1="146" x2="318" y2="146" stroke="#059669" strokeWidth="2" />
        <text x="210" y="104" fontSize="9" fontWeight="700" fill="#DC2626" textAnchor="end">cΔt/2</text>
        <text x="251" y="160" fontSize="9" fontWeight="700" fill="#059669" textAnchor="middle">vΔt/2</text>
      </>
    );
  }

  if (kind === 'sr-length-contraction') {
    return (
      <>
        <text x={w / 2} y="22" fontSize="11" fontWeight="700" fill="#0F172A" textAnchor="middle">
          Lorentz–FitzGerald Length Contraction: L = L₀ / γ
        </text>
        {/* Rest rod */}
        <text x="42" y="58" fontSize="10" fontWeight="700" fill="#2563EB">Proper length L₀ (v = 0)</text>
        <rect x="42" y="68" width="248" height="24" rx="5" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2" />
        <text x="166" y="84" fontSize="10" fontWeight="700" fill="#1E40AF" textAnchor="middle">L₀</text>

        {/* Contracted rod */}
        <text x="42" y="122" fontSize="10" fontWeight="700" fill="#DC2626">Measured at speed v = 0.8c (γ = 5/3)</text>
        <rect x="42" y="132" width="149" height="24" rx="5" fill="#FEE2E2" stroke="#DC2626" strokeWidth="2" />
        <text x="116" y="148" fontSize="10" fontWeight="700" fill="#991B1B" textAnchor="middle">L = 0.6 L₀</text>
        <Arrow x1={202} y1={144} x2={266} y2={144} color="#059669" id="srlc-v" />
        <text x="274" y="148" fontSize="10" fontWeight="700" fill="#059669">v</text>
      </>
    );
  }

  if (kind === 'sr-velocity-addition') {
    return (
      <>
        <text x={w / 2} y="22" fontSize="11" fontWeight="700" fill="#0F172A" textAnchor="middle">
          Einstein Velocity Composition: u = (u&apos; + v) / (1 + u&apos;v/c²)
        </text>
        <rect x="48" y="60" width="184" height="60" rx="8" fill="#F1F5F9" stroke="#475569" strokeWidth="1.8" />
        <text x="140" y="82" fontSize="10" fontWeight="700" fill="#334155" textAnchor="middle">Ship S&apos; at v = 0.6c</text>
        <Arrow x1={232} y1={90} x2={292} y2={90} color="#059669" id="srva-v" />
        <circle cx="152" cy="102" r="5" fill="#DC2626" />
        <Arrow x1={157} y1={102} x2={216} y2={102} color="#DC2626" id="srva-up" />
        <text x="186" y="96" fontSize="9.5" fontWeight="700" fill="#DC2626" textAnchor="middle">u&apos; = 0.6c</text>

        <text x={w / 2} y="152" fontSize="10.5" fontWeight="700" fill="#2563EB" textAnchor="middle">
          Lab speed: u = (0.6 + 0.6)/(1 + 0.36) c = 0.882c &lt; c
        </text>
        <text x={w / 2} y="172" fontSize="9.5" fill="#64748B" textAnchor="middle">
          (Galilean sum would give 1.20c, violating light-speed invariance)
        </text>
      </>
    );
  }

  if (kind === 'sr-momentum') {
    return (
      <>
        <text x={w / 2} y="22" fontSize="11" fontWeight="700" fill="#0F172A" textAnchor="middle">
          Relativistic Momentum Diverges as v → c: p = γ m₀ v
        </text>
        <line x1="54" y1="162" x2="314" y2="162" stroke="#64748B" strokeWidth="1.6" />
        <line x1="54" y1="36" x2="54" y2="166" stroke="#64748B" strokeWidth="1.6" />
        <line x1="274" y1="40" x2="274" y2="162" stroke="#DC2626" strokeWidth="1.8" strokeDasharray="4 3" />
        <text x="274" y="176" fontSize="9.5" fontWeight="700" fill="#DC2626" textAnchor="middle">v = c</text>
        {/* Newtonian */}
        <line x1="54" y1="162" x2="294" y2="96" stroke="#94A3B8" strokeWidth="2" strokeDasharray="5 4" />
        <text x="294" y="92" fontSize="9" fontWeight="700" fill="#64748B" textAnchor="end">m₀v (Newton)</text>
        {/* Relativistic */}
        <path d="M 54 162 Q 190 132 246 84 Q 262 64 268 42" fill="none" stroke="#2563EB" strokeWidth="2.8" />
        <text x="218" y="64" fontSize="10" fontWeight="700" fill="#2563EB" textAnchor="end">γ m₀ v → ∞</text>
      </>
    );
  }

  if (kind === 'sr-energy') {
    return (
      <>
        <text x={w / 2} y="22" fontSize="11" fontWeight="700" fill="#0F172A" textAnchor="middle">
          Total Energy E = γm₀c² = m₀c² + K
        </text>
        {/* Stacked energy bar */}
        <rect x="64" y="54" width="84" height="106" rx="4" fill="#DBEAFE" stroke="#2563EB" strokeWidth="1.8" />
        <text x="106" y="112" fontSize="10" fontWeight="700" fill="#1E40AF" textAnchor="middle">Rest Energy</text>
        <text x="106" y="128" fontSize="10" fontWeight="700" fill="#1E40AF" textAnchor="middle">E₀ = m₀c²</text>

        <rect x="204" y="94" width="84" height="66" rx="4" fill="#DBEAFE" stroke="#2563EB" strokeWidth="1.8" />
        <text x="246" y="132" fontSize="10" fontWeight="700" fill="#1E40AF" textAnchor="middle">m₀c²</text>
        <rect x="204" y="44" width="84" height="50" rx="4" fill="#FEE2E2" stroke="#DC2626" strokeWidth="1.8" />
        <text x="246" y="72" fontSize="10" fontWeight="700" fill="#991B1B" textAnchor="middle">K = (γ−1)m₀c²</text>

        <text x="106" y="178" fontSize="9.5" fill="#475569" textAnchor="middle">At rest (v = 0)</text>
        <text x="246" y="178" fontSize="9.5" fill="#475569" textAnchor="middle">At speed v &gt; 0</text>
      </>
    );
  }

  if (kind === 'sr-energy-momentum') {
    return (
      <>
        <text x={w / 2} y="22" fontSize="11" fontWeight="700" fill="#0F172A" textAnchor="middle">
          Invariant Dispersion Triangle: E² = (pc)² + (m₀c²)²
        </text>
        <polygon points="84,154 274,154 274,54" fill="#EFF6FF" stroke="#2563EB" strokeWidth="2.4" />
        <rect x="262" y="142" width="12" height="12" fill="none" stroke="#334155" strokeWidth="1.4" />
        <text x="179" y="172" fontSize="11" fontWeight="700" fill="#059669" textAnchor="middle">pc</text>
        <text x="284" y="108" fontSize="11" fontWeight="700" fill="#D97706">m₀c²</text>
        <text x="160" y="94" fontSize="11.5" fontWeight="700" fill="#DC2626" transform="rotate(-28 160 94)">
          E = γm₀c²
        </text>
      </>
    );
  }

  if (kind === 'sr-newtonian-limit') {
    return (
      <>
        <text x={w / 2} y="22" fontSize="11" fontWeight="700" fill="#0F172A" textAnchor="middle">
          Low-Velocity Correspondence (v ≪ c): K → ½ m₀ v²
        </text>
        <line x1="52" y1="158" x2="318" y2="158" stroke="#64748B" strokeWidth="1.6" />
        <line x1="52" y1="38" x2="52" y2="164" stroke="#64748B" strokeWidth="1.6" />
        <path d="M 52 158 Q 140 154 298 118" fill="none" stroke="#059669" strokeWidth="2.4" strokeDasharray="5 3" />
        <path d="M 52 158 Q 140 152 246 84 L 274 42" fill="none" stroke="#2563EB" strokeWidth="2.8" />
        <circle cx="96" cy="155" r="18" fill="#DCFCE7" fillOpacity="0.45" stroke="#059669" strokeWidth="1.4" />
        <text x="122" y="144" fontSize="9.5" fontWeight="700" fill="#059669">Agreement region v/c ≪ 1</text>
        <text x="278" y="54" fontSize="9.5" fontWeight="700" fill="#2563EB" textAnchor="end">(γ−1)m₀c²</text>
        <text x="304" y="114" fontSize="9.5" fontWeight="700" fill="#059669" textAnchor="end">½m₀v²</text>
      </>
    );
  }

  // sr-particle-dynamics
  return (
    <>
      <text x={w / 2} y="22" fontSize="11" fontWeight="700" fill="#0F172A" textAnchor="middle">
        Relativistic Force F = dp/dt &amp; Hyperbolic Acceleration
      </text>
      <line x1="54" y1="160" x2="314" y2="160" stroke="#64748B" strokeWidth="1.6" />
      <line x1="54" y1="36" x2="54" y2="164" stroke="#64748B" strokeWidth="1.6" />
      {/* Asymptote line at slope 1 (light cone) */}
      <line x1="54" y1="160" x2="296" y2="42" stroke="#D97706" strokeWidth="1.6" strokeDasharray="4 4" />
      {/* Hyperbolic worldline */}
      <path d="M 110 160 Q 112 108 264 46" fill="none" stroke="#2563EB" strokeWidth="2.8" />
      <text x="266" y="48" fontSize="9.5" fontWeight="700" fill="#D97706">x = ct</text>
      <text x="192" y="118" fontSize="10" fontWeight="700" fill="#2563EB">Constant F worldline</text>
      <text x="180" y="178" fontSize="9.5" fill="#475569" textAnchor="middle">
        a_∥ = F_∥ / (γ³ m₀),   a_⊥ = F_⊥ / (γ m₀)
      </text>
    </>
  );
}

export function SpecialRelativityPracticeSvgContent({
  diagram,
  w,
  h,
}: {
  diagram: NonNullable<PracticeQuestion['diagram']>;
  w: number;
  h: number;
}) {
  if (diagram.kind === 'sr-minkowski-boost') {
    return (
      <>
        <text x={w / 2} y="20" fontSize="10" fontWeight="700" fill="#0F172A" textAnchor="middle">
          Lorentz Boost Event (ct = 5 ls, x = 3 ls, β = 0.6)
        </text>
        <line x1="60" y1="158" x2="290" y2="158" stroke="#475569" strokeWidth="1.5" />
        <line x1="80" y1="168" x2="80" y2="34" stroke="#475569" strokeWidth="1.5" />
        <line x1="80" y1="158" x2="206" y2="32" stroke="#D97706" strokeWidth="1.4" strokeDasharray="4 3" />
        <circle cx="152" cy="54" r="5" fill="#DC2626" />
        <text x="162" y="54" fontSize="10" fontWeight="700" fill="#DC2626">(ct=5, x=3)</text>
        <path d="M 80 76 Q 130 76 196 42" fill="none" stroke="#2563EB" strokeWidth="2" />
        <text x={w / 2} y={h - 14} fontSize="9.5" fontWeight="700" fill="#2563EB" textAnchor="middle">
          Invariant interval s² = (ct)² − x²
        </text>
      </>
    );
  }

  if (diagram.kind === 'sr-light-clock-diagram') {
    return (
      <>
        <text x={w / 2} y="20" fontSize="10" fontWeight="700" fill="#0F172A" textAnchor="middle">
          Muon Flight at β = 0.8 (γ = 5/3, τ₀ = 2.2 μs)
        </text>
        <rect x="40" y="64" width="240" height="44" rx="6" fill="#EFF6FF" stroke="#2563EB" strokeWidth="1.8" />
        <circle cx="80" cy="86" r="7" fill="#DC2626" />
        <Arrow x1={90} y1={86} x2={220} y2={86} color="#DC2626" id="srpq-mu" />
        <text x="155" y="79" fontSize="10" fontWeight="700" fill="#DC2626" textAnchor="middle">v = 0.8c</text>
        <text x={w / 2} y={h - 16} fontSize="9.5" fontWeight="700" fill="#059669" textAnchor="middle">
          Lab lifetime t = γ τ₀
        </text>
      </>
    );
  }

  // sr-energy-triangle
  return (
    <>
      <text x={w / 2} y="20" fontSize="10" fontWeight="700" fill="#0F172A" textAnchor="middle">
        Relativistic Dispersion Triangle: pc = 4 MeV, m₀c² = 3 MeV
      </text>
      <polygon points="74,148 242,148 242,50" fill="#EFF6FF" stroke="#2563EB" strokeWidth="2.2" />
      <rect x="230" y="136" width="12" height="12" fill="none" stroke="#334155" strokeWidth="1.4" />
      <text x="158" y="164" fontSize="10.5" fontWeight="700" fill="#059669" textAnchor="middle">pc = 4 MeV</text>
      <text x="248" y="102" fontSize="10.5" fontWeight="700" fill="#D97706">m₀c² = 3 MeV</text>
      <text x="148" y="88" fontSize="10.5" fontWeight="700" fill="#DC2626" transform="rotate(-30 148 88)">
        E = ?
      </text>
    </>
  );
}
