import type { PracticeQuestion, TopicDiagramSpec } from '../../types/physics';

export const OSCILLATING_COUPLED_DIAGRAM_KINDS = new Set<TopicDiagramSpec['kind']>([
  'ocm-parametric-oscillations',
  'ocm-mathieu-equation',
  'ocm-parametric-resonance',
  'ocm-nonlinear-oscillators',
  'ocm-duffing-oscillator',
  'ocm-van-der-pol',
  'ocm-coupled-nonlinear',
  'ocm-energy-synchronization',
  'ocm-periodic-stability',
]);

function Arrow({
  x1,
  y1,
  x2,
  y2,
  color,
  strokeWidth = 2.1,
  id,
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  color: string;
  strokeWidth?: number;
  id: string;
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
        markerEnd={`url(#${id})`}
      />
    </>
  );
}

export function OscillatingCoupledTopicSvgContent({
  kind,
  w,
}: {
  kind: TopicDiagramSpec['kind'];
  w: number;
  h: number;
}) {
  if (kind === 'ocm-parametric-oscillations') {
    return (
      <>
        <text x="18" y="24" fontSize="11" fontWeight="700" fill="#0F172A">
          Parametric Pumping at Ω = 2ω₀ (Modulated Pivot)
        </text>
        {/* Left: vertically oscillated pendulum */}
        <line x1="78" y1="44" x2="128" y2="44" stroke="#64748B" strokeWidth="2" />
        <Arrow x1={103} y1={58} x2={103} y2={34} color="#059669" id="ocm-po-z1" />
        <Arrow x1={103} y1={62} x2={103} y2={84} color="#059669" id="ocm-po-z2" />
        <text x="116" y="64" fontSize="9.5" fontWeight="700" fill="#059669">z_p(t)</text>
        <line x1="103" y1="54" x2="146" y2="144" stroke="#2563EB" strokeWidth="2.2" />
        <line x1="103" y1="54" x2="103" y2="154" stroke="#CBD5E1" strokeWidth="1.4" strokeDasharray="3 3" />
        <circle cx="146" cy="144" r="12" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2" />
        <text x="146" y="148" fontSize="9.5" fontWeight="700" fill="#1D4ED8" textAnchor="middle">m</text>
        <text x="48" y="176" fontSize="9.5" fill="#475569">g_eff(t) = g + z̈_p(t)</text>

        {/* Right: growing parametric waveform vs time */}
        <line x1="190" y1="122" x2="340" y2="122" stroke="#64748B" strokeWidth="1.4" />
        <path
          d="M 190 122 C 202 112, 212 132, 224 122 C 236 104, 246 142, 258 122 C 270 90, 282 158, 294 122 C 306 70, 318 176, 330 122"
          fill="none"
          stroke="#DC2626"
          strokeWidth="2.2"
        />
        <path d="M 190 116 Q 264 102 332 62" fill="none" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="4 3" />
        <text x="202" y="72" fontSize="10" fontWeight="700" fill="#DC2626">x(t) ~ e^(σt)</text>
        <text x="262" y="176" fontSize="9.5" fill="#475569" textAnchor="middle">Ω ≈ 2ω₀</text>
      </>
    );
  }

  if (kind === 'ocm-mathieu-equation') {
    return (
      <>
        <text x="18" y="24" fontSize="11" fontWeight="700" fill="#0F172A">
          Ince–Strutt Stability Tongues: x″ + (δ + ε cos 2τ)x = 0
        </text>
        <line x1="36" y1="162" x2="338" y2="162" stroke="#475569" strokeWidth="1.6" />
        <line x1="48" y1="42" x2="48" y2="168" stroke="#475569" strokeWidth="1.6" />
        {/* n=1 tongue at delta=1 */}
        <polygon points="118,162 84,54 152,54" fill="#FEE2E2" stroke="#DC2626" strokeWidth="1.8" />
        {/* n=2 tongue at delta=4 */}
        <polygon points="214,162 198,54 236,54" fill="#FEE2E2" stroke="#DC2626" strokeWidth="1.6" />
        {/* n=3 tongue at delta=9 */}
        <polygon points="300,162 293,54 307,54" fill="#FEE2E2" stroke="#DC2626" strokeWidth="1.4" />
        <text x="118" y="96" fontSize="9.5" fontWeight="700" fill="#991B1B" textAnchor="middle">Unstable</text>
        <text x="118" y="109" fontSize="9" fontWeight="700" fill="#991B1B" textAnchor="middle">n = 1</text>
        <text x="118" y="177" fontSize="9.5" fontWeight="700" fill="#0F172A" textAnchor="middle">δ = 1</text>
        <text x="216" y="177" fontSize="9.5" fontWeight="700" fill="#0F172A" textAnchor="middle">δ = 4</text>
        <text x="300" y="177" fontSize="9.5" fontWeight="700" fill="#0F172A" textAnchor="middle">δ = 9</text>
        <text x="34" y="54" fontSize="10" fontWeight="700" fill="#0F172A">ε</text>
        <text x="166" y="136" fontSize="9.5" fontWeight="600" fill="#059669">Bounded (|Δ|&lt;2)</text>
      </>
    );
  }

  if (kind === 'ocm-parametric-resonance') {
    return (
      <>
        <text x="18" y="24" fontSize="11" fontWeight="700" fill="#0F172A">
          Viscous Damping Threshold ε_crit = 4ζ at δ = 1
        </text>
        <line x1="56" y1="164" x2="324" y2="164" stroke="#475569" strokeWidth="1.6" />
        <line x1="68" y1="42" x2="68" y2="168" stroke="#475569" strokeWidth="1.6" />
        {/* Undamped boundary dashed */}
        <polyline points="122,48 188,164 254,48" fill="none" stroke="#94A3B8" strokeWidth="1.6" strokeDasharray="4 3" />
        {/* Damped threshold hyperbola lifted to epsilon_crit */}
        <path
          d="M 134 48 Q 188 184 242 48"
          fill="#FEE2E2"
          fillOpacity="0.7"
          stroke="#DC2626"
          strokeWidth="2.3"
        />
        <circle cx="188" cy="116" r="4" fill="#DC2626" />
        <line x1="68" y1="116" x2="188" y2="116" stroke="#2563EB" strokeWidth="1.5" strokeDasharray="3 3" />
        <text x="76" y="110" fontSize="9.5" fontWeight="700" fill="#2563EB">ε_crit = 4ζ</text>
        <text x="188" y="74" fontSize="9.5" fontWeight="700" fill="#991B1B" textAnchor="middle">σ &gt; 0 (Growth)</text>
        <text x="188" y="180" fontSize="10" fontWeight="700" fill="#0F172A" textAnchor="middle">δ = 1 (Ω = 2ω₀)</text>
      </>
    );
  }

  if (kind === 'ocm-nonlinear-oscillators') {
    return (
      <>
        <text x="18" y="24" fontSize="11" fontWeight="700" fill="#0F172A">
          Amplitude-Dependent Frequency ω(A) &amp; Phase Portrait
        </text>
        {/* Left: phase portrait nested contours */}
        <line x1="26" y1="112" x2="168" y2="112" stroke="#94A3B8" strokeWidth="1.3" />
        <line x1="97" y1="48" x2="97" y2="176" stroke="#94A3B8" strokeWidth="1.3" />
        <ellipse cx="97" cy="112" rx="22" ry="22" fill="none" stroke="#2563EB" strokeWidth="1.8" />
        <ellipse cx="97" cy="112" rx="42" ry="38" fill="none" stroke="#059669" strokeWidth="2" />
        <ellipse cx="97" cy="112" rx="62" ry="50" fill="none" stroke="#DC2626" strokeWidth="2" />
        <text x="160" y="106" fontSize="9.5" fontWeight="700" fill="#0F172A">x</text>
        <text x="103" y="54" fontSize="9.5" fontWeight="700" fill="#0F172A">ẋ</text>

        {/* Right: omega(A) backbone curve */}
        <line x1="202" y1="164" x2="338" y2="164" stroke="#475569" strokeWidth="1.5" />
        <line x1="202" y1="46" x2="202" y2="164" stroke="#475569" strokeWidth="1.5" />
        <path d="M 202 114 Q 268 106 326 60" fill="none" stroke="#2563EB" strokeWidth="2.3" />
        <path d="M 202 114 Q 268 124 326 154" fill="none" stroke="#DC2626" strokeWidth="2.1" strokeDasharray="5 3" />
        <text x="274" y="64" fontSize="9.5" fontWeight="700" fill="#2563EB">Hardening (β &gt; 0)</text>
        <text x="268" y="156" fontSize="9.5" fontWeight="700" fill="#DC2626">Softening (β &lt; 0)</text>
        <text x="330" y="177" fontSize="9.5" fontWeight="700" fill="#0F172A" textAnchor="end">Amplitude A</text>
      </>
    );
  }

  if (kind === 'ocm-duffing-oscillator') {
    return (
      <>
        <text x="18" y="24" fontSize="11" fontWeight="700" fill="#0F172A">
          Duffing Resonance Bending &amp; Jump Hysteresis
        </text>
        <line x1="44" y1="164" x2="328" y2="164" stroke="#475569" strokeWidth="1.6" />
        <line x1="56" y1="42" x2="56" y2="168" stroke="#475569" strokeWidth="1.6" />
        {/* Backbone dashed curve */}
        <path d="M 148 164 Q 204 128 268 56" fill="none" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="4 3" />
        {/* Upper stable branch */}
        <path d="M 68 152 Q 160 132 256 62" fill="none" stroke="#2563EB" strokeWidth="2.5" />
        {/* Unstable middle overhang */}
        <path d="M 256 62 Q 248 92 206 130" fill="none" stroke="#DC2626" strokeWidth="2" strokeDasharray="4 3" />
        {/* Lower stable branch */}
        <path d="M 206 130 Q 258 148 320 156" fill="none" stroke="#2563EB" strokeWidth="2.5" />
        {/* Jump arrows */}
        <Arrow x1={256} y1={68} x2={256} y2={140} color="#D97706" id="ocm-duf-dn" />
        <Arrow x1={206} y1={128} x2={206} y2={88} color="#059669" id="ocm-duf-up" />
        <text x="264" y="102" fontSize="9.5" fontWeight="700" fill="#D97706">Jump Down</text>
        <text x="148" y="90" fontSize="9.5" fontWeight="700" fill="#059669">Jump Up</text>
        <text x="314" y="179" fontSize="10" fontWeight="700" fill="#0F172A" textAnchor="end">Drive Ω</text>
        <text x="40" y="54" fontSize="10" fontWeight="700" fill="#0F172A">A</text>
      </>
    );
  }

  if (kind === 'ocm-van-der-pol') {
    return (
      <>
        <text x="18" y="24" fontSize="11" fontWeight="700" fill="#0F172A">
          Van der Pol Self-Excited Attracting Limit Cycle (A* = 2)
        </text>
        <line x1="60" y1="112" x2="300" y2="112" stroke="#CBD5E1" strokeWidth="1.4" />
        <line x1="180" y1="40" x2="180" y2="182" stroke="#CBD5E1" strokeWidth="1.4" />
        {/* Attracting limit cycle */}
        <ellipse cx="180" cy="112" rx="68" ry="52" fill="#EFF6FF" fillOpacity="0.65" stroke="#2563EB" strokeWidth="2.8" />
        {/* Inner spiral out */}
        <path
          d="M 184 112 C 194 104, 188 92, 174 96 C 154 102, 160 132, 186 134 C 216 136, 226 96, 196 76"
          fill="none"
          stroke="#059669"
          strokeWidth="1.8"
        />
        {/* Outer spiral in */}
        <path
          d="M 278 66 C 282 128, 240 176, 172 172 C 110 168, 92 108, 126 70"
          fill="none"
          stroke="#DC2626"
          strokeWidth="1.8"
          strokeDasharray="5 3"
        />
        <text x="180" y="196" fontSize="9.5" fontWeight="700" fill="#1D4ED8" textAnchor="middle">
          Energy gain (|x| &lt; 1) balances loss (|x| &gt; 1)
        </text>
      </>
    );
  }

  if (kind === 'ocm-coupled-nonlinear') {
    return (
      <>
        <text x="18" y="24" fontSize="11" fontWeight="700" fill="#0F172A">
          Coupled Duffing Oscillators &amp; Nonlinear Self-Trapping
        </text>
        {/* Two boxes connected by spring kappa */}
        <rect x="34" y="72" width="38" height="32" rx="4" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2" />
        <text x="53" y="92" fontSize="10" fontWeight="700" fill="#1D4ED8" textAnchor="middle">m₁, β</text>
        <polyline
          points="72,88 84,80 96,96 108,80 120,96 132,88"
          fill="none"
          stroke="#475569"
          strokeWidth="1.8"
        />
        <text x="102" y="73" fontSize="9.5" fontWeight="700" fill="#475569" textAnchor="middle">κ</text>
        <rect x="132" y="72" width="38" height="32" rx="4" fill="#ECFDF5" stroke="#059669" strokeWidth="2" />
        <text x="151" y="92" fontSize="10" fontWeight="700" fill="#047857" textAnchor="middle">m₂, β</text>

        {/* Right: E1 vs E2 breather localization */}
        <line x1="196" y1="160" x2="338" y2="160" stroke="#475569" strokeWidth="1.4" />
        <line x1="196" y1="54" x2="196" y2="160" stroke="#475569" strokeWidth="1.4" />
        <path d="M 196 68 Q 232 82 268 74 T 334 78" fill="none" stroke="#2563EB" strokeWidth="2.3" />
        <path d="M 196 158 Q 232 142 268 150 T 334 146" fill="none" stroke="#059669" strokeWidth="2" strokeDasharray="4 3" />
        <text x="272" y="64" fontSize="9.5" fontWeight="700" fill="#2563EB">E₁ localized (βA² &gt; κ)</text>
        <text x="272" y="138" fontSize="9.5" fontWeight="700" fill="#059669">E₂ suppressed</text>
      </>
    );
  }

  if (kind === 'ocm-energy-synchronization') {
    return (
      <>
        <text x="18" y="24" fontSize="11" fontWeight="700" fill="#0F172A">
          Arnold Synchronization Tongue: ψ̇ = Δω − K sin ψ
        </text>
        <line x1="48" y1="162" x2="312" y2="162" stroke="#475569" strokeWidth="1.6" />
        <line x1="180" y1="42" x2="180" y2="168" stroke="#475569" strokeWidth="1.6" />
        <polygon points="180,162 84,54 276,54" fill="#DCFCE7" stroke="#059669" strokeWidth="2.2" />
        <text x="180" y="96" fontSize="10" fontWeight="700" fill="#047857" textAnchor="middle">
          Synchronized
        </text>
        <text x="180" y="110" fontSize="9.5" fontWeight="700" fill="#047857" textAnchor="middle">
          |Δω| ≤ K (Locked)
        </text>
        <text x="72" y="128" fontSize="9.5" fontWeight="600" fill="#DC2626" textAnchor="middle">Phase Drift</text>
        <text x="288" y="128" fontSize="9.5" fontWeight="600" fill="#DC2626" textAnchor="middle">Phase Drift</text>
        <text x="188" y="48" fontSize="10" fontWeight="700" fill="#0F172A">K</text>
        <text x="308" y="177" fontSize="10" fontWeight="700" fill="#0F172A" textAnchor="end">Δω = ω₁ − ω₂</text>
      </>
    );
  }

  // ocm-periodic-stability
  return (
    <>
      <text x="18" y="24" fontSize="11" fontWeight="700" fill="#0F172A">
        Floquet Multiplier Unit Circle (|μ| = 1)
      </text>
      <line x1="88" y1="114" x2="272" y2="114" stroke="#CBD5E1" strokeWidth="1.4" />
      <line x1="180" y1="42" x2="180" y2="186" stroke="#CBD5E1" strokeWidth="1.4" />
      <circle cx="180" cy="114" r="56" fill="#EFF6FF" fillOpacity="0.65" stroke="#2563EB" strokeWidth="2.2" />
      {/* Stable interior pair */}
      <circle cx="152" cy="94" r="4" fill="#059669" />
      <circle cx="152" cy="134" r="4" fill="#059669" />
      <text x="128" y="110" fontSize="9" fontWeight="700" fill="#059669" textAnchor="end">|μ| &lt; 1</text>
      {/* Crossings at +1 and -1 */}
      <circle cx="236" cy="114" r="4.5" fill="#D97706" />
      <text x="244" y="110" fontSize="9.5" fontWeight="700" fill="#D97706">+1 (Fold)</text>
      <circle cx="124" cy="114" r="4.5" fill="#DC2626" />
      <text x="116" y="128" fontSize="9.5" fontWeight="700" fill="#DC2626" textAnchor="end">−1 (Flip 2T)</text>
      <circle cx="212" cy="68" r="4" fill="#7C3AED" />
      <text x="220" y="66" fontSize="9" fontWeight="700" fill="#7C3AED">e^(±iθ) Torus</text>
      <text x={w / 2} y="198" fontSize="9" fill="#475569" textAnchor="middle">
        Asymptotically stable iff all Floquet multipliers stay inside |μ| &lt; 1
      </text>
    </>
  );
}

export function OscillatingCoupledPracticeSvgContent({
  diagram,
}: {
  diagram: Extract<PracticeQuestion['diagram'], { title: string }>;
}) {
  if (diagram.kind === 'ocm-ince-strutt-q') {
    return (
      <>
        <line x1="40" y1="158" x2="320" y2="158" stroke="#475569" strokeWidth="1.6" />
        <line x1="56" y1="42" x2="56" y2="164" stroke="#475569" strokeWidth="1.6" />
        <polygon points="150,158 104,52 196,52" fill="#FEE2E2" stroke="#DC2626" strokeWidth="2" />
        <line x1="56" y1="96" x2="210" y2="96" stroke="#2563EB" strokeWidth="1.4" strokeDasharray="4 3" />
        <circle cx="176" cy="96" r="4" fill="#2563EB" />
        <text x="150" y="174" fontSize="10" fontWeight="700" fill="#0F172A" textAnchor="middle">δ = 1</text>
        <text x="42" y="100" fontSize="10" fontWeight="700" fill="#2563EB" textAnchor="end">ε</text>
        <text x="184" y="92" fontSize="9.5" fontWeight="700" fill="#1D4ED8">δ₊ = 1 + ε/2</text>
      </>
    );
  }

  if (diagram.kind === 'ocm-duffing-vdp-q') {
    return (
      <>
        <line x1="36" y1="156" x2="206" y2="156" stroke="#475569" strokeWidth="1.5" />
        <line x1="46" y1="44" x2="46" y2="162" stroke="#475569" strokeWidth="1.5" />
        <path d="M 56 144 Q 112 126 168 62" fill="none" stroke="#2563EB" strokeWidth="2.4" />
        <path d="M 168 62 Q 158 96 132 128" fill="none" stroke="#DC2626" strokeWidth="2" strokeDasharray="4 3" />
        <path d="M 132 128 Q 162 142 196 148" fill="none" stroke="#2563EB" strokeWidth="2.4" />
        <text x="120" y="174" fontSize="9.5" fontWeight="700" fill="#1D4ED8" textAnchor="middle">Duffing A(Ω)</text>

        {/* Right: VdP limit cycle */}
        <ellipse cx="282" cy="108" rx="46" ry="36" fill="#EFF6FF" stroke="#059669" strokeWidth="2.4" />
        <text x="282" y="164" fontSize="9.5" fontWeight="700" fill="#059669" textAnchor="middle">VdP Limit Cycle</text>
      </>
    );
  }

  // ocm-floquet-unit-circle-q
  return (
    <>
      <line x1="76" y1="108" x2="284" y2="108" stroke="#CBD5E1" strokeWidth="1.4" />
      <line x1="180" y1="36" x2="180" y2="178" stroke="#CBD5E1" strokeWidth="1.4" />
      <circle cx="180" cy="108" r="56" fill="#EFF6FF" fillOpacity="0.6" stroke="#2563EB" strokeWidth="2.2" />
      <circle cx="124" cy="108" r="5" fill="#DC2626" />
      <text x="116" y="96" fontSize="10" fontWeight="700" fill="#DC2626" textAnchor="end">μ = −1</text>
      <circle cx="236" cy="108" r="4" fill="#64748B" />
      <text x="244" y="102" fontSize="9.5" fontWeight="600" fill="#475569">+1</text>
    </>
  );
}
