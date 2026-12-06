import type { PracticeQuestion, TopicDiagramSpec } from '../../types/physics';

export const STATISTICAL_MECHANICS_DIAGRAM_KINDS = new Set<string>([
  'sm-micro-macro',
  'sm-microstates-macrostates',
  'sm-phase-space-dist',
  'sm-liouville-equation',
  'sm-statistical-ensembles',
  'sm-microcanonical',
  'sm-canonical',
  'sm-grand-canonical',
  'sm-partition-function',
  'sm-equipartition',
  'sm-maxwell-boltzmann',
  'sm-ergodic-hypothesis',
  'sm-boltzmann-entropy',
  'sm-stat-interp-mechanics',
]);

function Arrow({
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

export function StatisticalMechanicsTopicSvgContent({
  kind,
  w,
  h,
}: {
  kind: TopicDiagramSpec['kind'];
  w: number;
  h: number;
}) {
  if (kind === 'sm-micro-macro') {
    const pts = [
      [42, 68], [68, 92], [55, 128], [88, 76], [105, 114], [128, 84],
      [78, 146], [116, 140], [142, 118], [56, 98], [94, 58], [134, 62],
    ];
    return (
      <>
        <text x={w / 2} y="20" fontSize="11" fontWeight="700" fill="#0F172A" textAnchor="middle">
          6N Microscopic Dynamics → Smooth Macroscopic State (P, T, U)
        </text>
        <rect x="24" y="42" width="142" height="126" rx="8" fill="#EFF6FF" stroke="#2563EB" strokeWidth="1.6" />
        <text x="95" y="182" fontSize="9.5" fontWeight="600" fill="#1E40AF" textAnchor="middle">
          Microscopic: (q_i, p_i)
        </text>
        {pts.map(([cx, cy], idx) => (
          <g key={idx}>
            <circle cx={cx} cy={cy} r="3.6" fill="#2563EB" />
            <line
              x1={cx}
              y1={cy}
              x2={cx + (idx % 2 === 0 ? 10 : -9)}
              y2={cy + (idx % 3 === 0 ? -9 : 8)}
              stroke="#60A5FA"
              strokeWidth="1.5"
            />
          </g>
        ))}
        <Arrow x1={174} y1={105} x2={208} y2={105} color="#059669" id="smmm-arr" />
        <text x="191" y="94" fontSize="8.5" fontWeight="700" fill="#047857" textAnchor="middle">
          ⟨·⟩
        </text>
        <rect x="216" y="42" width="122" height="126" rx="8" fill="#ECFDF5" stroke="#059669" strokeWidth="1.6" />
        <text x="277" y="64" fontSize="10" fontWeight="700" fill="#065F46" textAnchor="middle">
          Thermodynamics
        </text>
        <text x="277" y="92" fontSize="10.5" fontWeight="700" fill="#0F172A" textAnchor="middle">P = 101.3 kPa</text>
        <text x="277" y="114" fontSize="10.5" fontWeight="700" fill="#0F172A" textAnchor="middle">T = 300 K</text>
        <text x="277" y="138" fontSize="9.5" fontWeight="600" fill="#047857" textAnchor="middle">σ / ⟨A⟩ ~ 1/√N</text>
        <text x="277" y="182" fontSize="9.5" fontWeight="600" fill="#047857" textAnchor="middle">
          Macroscopic Variables
        </text>
      </>
    );
  }

  if (kind === 'sm-microstates-macrostates') {
    const heights = [6, 18, 44, 84, 108, 84, 44, 18, 6];
    return (
      <>
        <text x={w / 2} y="20" fontSize="11" fontWeight="700" fill="#0F172A" textAnchor="middle">
          Binomial Multiplicity Ω(N, n_L) Peaks Sharply at n_L = N/2
        </text>
        <line x1="46" y1="164" x2="322" y2="164" stroke="#64748B" strokeWidth="1.4" />
        <line x1="46" y1="36" x2="46" y2="164" stroke="#64748B" strokeWidth="1.4" />
        {heights.map((bh, i) => {
          const bx = 62 + i * 27;
          const isPeak = i === 4;
          return (
            <rect
              key={i}
              x={bx}
              y={164 - bh}
              width="20"
              height={bh}
              rx="2.5"
              fill={isPeak ? '#2563EB' : '#93C5FD'}
            />
          );
        })}
        <text x="180" y="47" fontSize="9.5" fontWeight="700" fill="#1D4ED8" textAnchor="middle">
          Equilibrium Ω_max
        </text>
        <text x="184" y="180" fontSize="9.5" fill="#334155" textAnchor="middle">
          Left-half count n_L (0 → N/2 → N)
        </text>
        <text x="24" y="102" fontSize="9.5" fontWeight="600" fill="#334155" textAnchor="middle">Ω</text>
      </>
    );
  }

  if (kind === 'sm-phase-space-dist') {
    return (
      <>
        <text x={w / 2} y="20" fontSize="11" fontWeight="700" fill="#0F172A" textAnchor="middle">
          Ensemble Density ρ(q, p, t) in Γ-Space (∫ ρ dΓ = 1)
        </text>
        <Arrow x1={52} y1={164} x2={316} y2={164} color="#475569" strokeWidth={1.6} id="smpsd-q" />
        <Arrow x1={52} y1={164} x2={52} y2={38} color="#475569" strokeWidth={1.6} id="smpsd-p" />
        <text x="322" y="168" fontSize="10" fontWeight="700" fill="#334155">q</text>
        <text x="46" y="42" fontSize="10" fontWeight="700" fill="#334155" textAnchor="end">p</text>
        <ellipse cx="176" cy="100" rx="76" ry="38" transform="rotate(-14 176 100)" fill="#DBEAFE" stroke="#2563EB" strokeWidth="1.8" />
        <ellipse cx="176" cy="100" rx="44" ry="21" transform="rotate(-14 176 100)" fill="#93C5FD" fillOpacity="0.65" />
        <rect x="192" y="88" width="18" height="14" fill="#DC2626" fillOpacity="0.25" stroke="#DC2626" strokeWidth="1.4" />
        <text x="218" y="84" fontSize="9.5" fontWeight="700" fill="#DC2626">dΓ = dq dp</text>
        <text x="150" y="104" fontSize="10" fontWeight="700" fill="#1E40AF" textAnchor="middle">ρ(q, p, t)</text>
        <text x={w / 2} y={h - 14} fontSize="9.5" fill="#475569" textAnchor="middle">
          ⟨A(t)⟩ = ∫ A(q, p) ρ(q, p, t) dΓ
        </text>
      </>
    );
  }

  if (kind === 'sm-liouville-equation') {
    return (
      <>
        <text x={w / 2} y="20" fontSize="11" fontWeight="700" fill="#0F172A" textAnchor="middle">
          Liouville Theorem: Exact Area Preservation Under Shearing Flow
        </text>
        <Arrow x1={40} y1={164} x2={326} y2={164} color="#475569" strokeWidth={1.5} id="sml-q" />
        <Arrow x1={180} y1={164} x2={180} y2={36} color="#475569" strokeWidth={1.5} id="sml-p" />
        <text x="330" y="168" fontSize="10" fontWeight="700" fill="#334155">q</text>
        <text x="172" y="42" fontSize="10" fontWeight="700" fill="#334155" textAnchor="end">p</text>

        {/* Initial patch */}
        <rect x="92" y="64" width="38" height="34" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2" />
        <text x="111" y="57" fontSize="9" fontWeight="700" fill="#1D4ED8" textAnchor="middle">A(0)</text>

        {/* Sheared patch */}
        <polygon points="222,74 282,58 298,84 238,100" fill="#D1FAE5" stroke="#059669" strokeWidth="2" />
        <text x="268" y="51" fontSize="9" fontWeight="700" fill="#047857" textAnchor="middle">A(t) = A(0)</text>

        <path d="M 134 78 Q 180 56 220 82" fill="none" stroke="#D97706" strokeWidth="2" strokeDasharray="4 3" />
        <text x="180" y="184" fontSize="9.5" fontWeight="600" fill="#475569" textAnchor="middle">
          ∇·(q̇, ṗ) = 0  ⇒  dρ/dt = ∂ρ/∂t + &#123;ρ, H&#125; = 0
        </text>
      </>
    );
  }

  if (kind === 'sm-statistical-ensembles') {
    const boxes = [
      { x: 20, title: 'Microcanonical', vars: 'N, V, E fixed', wall: 'Insulated', stroke: '#2563EB', fill: '#EFF6FF' },
      { x: 130, title: 'Canonical', vars: 'N, V, T fixed', wall: 'Heat Bath', stroke: '#059669', fill: '#ECFDF5' },
      { x: 240, title: 'Grand Canonical', vars: 'μ, V, T fixed', wall: 'Open (E, N)', stroke: '#D97706', fill: '#FFFBEB' },
    ];
    return (
      <>
        <text x={w / 2} y="20" fontSize="11" fontWeight="700" fill="#0F172A" textAnchor="middle">
          Three Classical Gibbs Ensembles &amp; Reservoir Couplings
        </text>
        {boxes.map((b, i) => (
          <g key={i}>
            <rect
              x={b.x}
              y="42"
              width="100"
              height="118"
              rx="8"
              fill={b.fill}
              stroke={b.stroke}
              strokeWidth={i === 2 ? '2' : '2.4'}
              strokeDasharray={i === 2 ? '5 3' : undefined}
            />
            <text x={b.x + 50} y="64" fontSize="10" fontWeight="700" fill="#0F172A" textAnchor="middle">
              {b.title}
            </text>
            <text x={b.x + 50} y="98" fontSize="9.5" fontWeight="700" fill={b.stroke} textAnchor="middle">
              {b.vars}
            </text>
            <text x={b.x + 50} y="128" fontSize="9" fill="#475569" textAnchor="middle">
              {b.wall}
            </text>
          </g>
        ))}
        <text x={w / 2} y="182" fontSize="9.5" fill="#475569" textAnchor="middle">
          All three yield equivalent thermodynamics in the large-N limit
        </text>
      </>
    );
  }

  if (kind === 'sm-microcanonical') {
    return (
      <>
        <text x={w / 2} y="20" fontSize="11" fontWeight="700" fill="#0F172A" textAnchor="middle">
          Microcanonical Energy Shell: E ≤ H(q, p) ≤ E + ΔE
        </text>
        <Arrow x1={48} y1={104} x2={316} y2={104} color="#64748B" strokeWidth={1.4} id="smmc-q" />
        <Arrow x1={180} y1={174} x2={180} y2={34} color="#64748B" strokeWidth={1.4} id="smmc-p" />
        <ellipse cx="180" cy="104" rx="92" ry="54" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2" />
        <ellipse cx="180" cy="104" rx="70" ry="40" fill="#FFFFFF" stroke="#2563EB" strokeWidth="1.6" />
        <text x="180" y="108" fontSize="10" fontWeight="700" fill="#334155" textAnchor="middle">
          H &lt; E (excluded)
        </text>
        <text x="278" y="62" fontSize="9.5" fontWeight="700" fill="#1D4ED8">
          Shell ΔE
        </text>
        <text x={w / 2} y={h - 12} fontSize="9.5" fill="#475569" textAnchor="middle">
          Equal a priori density ρ = 1/Ω inside the constant-energy shell
        </text>
      </>
    );
  }

  if (kind === 'sm-canonical') {
    const probs = [100, 62, 38, 22, 12];
    return (
      <>
        <text x={w / 2} y="20" fontSize="11" fontWeight="700" fill="#0F172A" textAnchor="middle">
          Canonical Boltzmann Populations P_n = e^(-βE_n) / Z
        </text>
        <line x1="56" y1="164" x2="316" y2="164" stroke="#64748B" strokeWidth="1.5" />
        <line x1="56" y1="38" x2="56" y2="164" stroke="#64748B" strokeWidth="1.5" />
        {probs.map((bh, n) => {
          const x = 76 + n * 48;
          return (
            <g key={n}>
              <rect x={x} y={164 - bh} width="30" height={bh} rx="3" fill="#059669" fillOpacity={0.85 - n * 0.1} />
              <text x={x + 15} y={178} fontSize="9.5" fontWeight="600" fill="#334155" textAnchor="middle">
                E_{n}
              </text>
            </g>
          );
        })}
        <path d="M 91 62 Q 175 118 283 152" fill="none" stroke="#DC2626" strokeWidth="2" strokeDasharray="5 3" />
        <text x="228" y="88" fontSize="10" fontWeight="700" fill="#DC2626">exp(−β E_n)</text>
      </>
    );
  }

  if (kind === 'sm-grand-canonical') {
    return (
      <>
        <text x={w / 2} y="20" fontSize="11" fontWeight="700" fill="#0F172A" textAnchor="middle">
          Grand Canonical Open System: Heat + Particle Exchange
        </text>
        <rect x="26" y="42" width="308" height="126" rx="10" fill="#FFFBEB" stroke="#D97706" strokeWidth="1.6" />
        <text x="88" y="64" fontSize="10" fontWeight="700" fill="#B45309" textAnchor="middle">
          Reservoir (T, μ)
        </text>
        <rect x="148" y="58" width="160" height="94" rx="8" fill="#FFFFFF" stroke="#059669" strokeWidth="2" strokeDasharray="5 4" />
        <text x="228" y="86" fontSize="10" fontWeight="700" fill="#065F46" textAnchor="middle">
          Open Subsystem
        </text>
        <text x="228" y="106" fontSize="9.5" fill="#334155" textAnchor="middle">N, E fluctuate</text>
        <text x="228" y="124" fontSize="9.5" fontWeight="700" fill="#047857" textAnchor="middle">P ∝ e^(-β(E−μN))</text>
        <Arrow x1={116} y1={94} x2={152} y2={94} color="#DC2626" id="smgc-e" />
        <Arrow x1={152} y1={118} x2={116} y2={118} color="#2563EB" id="smgc-n" />
        <text x="92" y="97" fontSize="9" fontWeight="700" fill="#DC2626" textAnchor="end">ΔE</text>
        <text x="92" y="121" fontSize="9" fontWeight="700" fill="#2563EB" textAnchor="end">ΔN</text>
        <text x={w / 2} y="186" fontSize="9.5" fill="#475569" textAnchor="middle">
          Permeable diathermal boundary fixes T and chemical potential μ
        </text>
      </>
    );
  }

  if (kind === 'sm-partition-function') {
    const targets = [
      { y: 52, label: 'F = −k_B T ln Z', color: '#2563EB' },
      { y: 92, label: 'U = −∂(ln Z)/∂β', color: '#059669' },
      { y: 132, label: 'S = −∂F/∂T', color: '#7C3AED' },
      { y: 170, label: 'P = −∂F/∂V', color: '#D97706' },
    ];
    return (
      <>
        <text x={w / 2} y="20" fontSize="11" fontWeight="700" fill="#0F172A" textAnchor="middle">
          Partition Function Z(T, V, N) Generates All Thermodynamics
        </text>
        <rect x="28" y="76" width="106" height="62" rx="10" fill="#EFF6FF" stroke="#2563EB" strokeWidth="2" />
        <text x="81" y="103" fontSize="13" fontWeight="700" fill="#1E40AF" textAnchor="middle">Z = Σ e^(-βE)</text>
        <text x="81" y="123" fontSize="9" fill="#334155" textAnchor="middle">Generating Sum</text>
        {targets.map((t, i) => (
          <g key={i}>
            <Arrow x1={138} y1={107} x2={196} y2={t.y} color={t.color} strokeWidth={1.8} id={`smpf-${i}`} />
            <rect x="202" y={t.y - 14} width="136" height="28" rx="6" fill="#F8FAFC" stroke={t.color} strokeWidth="1.5" />
            <text x="270" y={t.y + 4} fontSize="10" fontWeight="700" fill="#0F172A" textAnchor="middle">
              {t.label}
            </text>
          </g>
        ))}
      </>
    );
  }

  if (kind === 'sm-equipartition') {
    const bars = [
      { label: 'Monatomic (f=3)', f: 3, color: '#2563EB' },
      { label: 'Diatomic Rigid (f=5)', f: 5, color: '#059669' },
      { label: 'Diatomic Vib (f=7)', f: 7, color: '#D97706' },
    ];
    return (
      <>
        <text x={w / 2} y="20" fontSize="11" fontWeight="700" fill="#0F172A" textAnchor="middle">
          Equipartition: Each Quadratic Mode Carries ½ k_B T
        </text>
        {bars.map((b, i) => {
          const y = 50 + i * 44;
          const bw = b.f * 24;
          return (
            <g key={i}>
              <text x="24" y={y + 18} fontSize="9.5" fontWeight="700" fill="#334155">
                {b.label}
              </text>
              <rect x="148" y={y + 2} width={bw} height="24" rx="4" fill={b.color} />
              <text x={156 + bw} y={y + 18} fontSize="9.5" fontWeight="700" fill={b.color}>
                {b.f}/2 k_B T
              </text>
            </g>
          );
        })}
        <text x={w / 2} y="188" fontSize="9.5" fill="#475569" textAnchor="middle">
          Molar heat capacity scales step-wise: C_V = (f / 2) R
        </text>
      </>
    );
  }

  if (kind === 'sm-maxwell-boltzmann') {
    return (
      <>
        <text x={w / 2} y="20" fontSize="11" fontWeight="700" fill="#0F172A" textAnchor="middle">
          Maxwell–Boltzmann Speed Curve: v_p &lt; ⟨v⟩ &lt; v_rms
        </text>
        <Arrow x1={46} y1={164} x2={326} y2={164} color="#475569" strokeWidth={1.6} id="smmb-v" />
        <Arrow x1={46} y1={164} x2={46} y2={38} color="#475569" strokeWidth={1.6} id="smmb-f" />
        <path
          d="M 46 164 C 76 160, 102 62, 134 56 C 172 52, 224 140, 312 162"
          fill="#DBEAFE"
          fillOpacity="0.45"
          stroke="#2563EB"
          strokeWidth="2.4"
        />
        {/* v_p */}
        <line x1="134" y1="56" x2="134" y2="164" stroke="#DC2626" strokeWidth="1.6" strokeDasharray="4 3" />
        <text x="130" y="178" fontSize="9.5" fontWeight="700" fill="#DC2626" textAnchor="middle">v_p</text>
        {/* <v> */}
        <line x1="158" y1="68" x2="158" y2="164" stroke="#059669" strokeWidth="1.6" strokeDasharray="4 3" />
        <text x="162" y="178" fontSize="9.5" fontWeight="700" fill="#059669" textAnchor="middle">⟨v⟩</text>
        {/* v_rms */}
        <line x1="184" y1="90" x2="184" y2="164" stroke="#7C3AED" strokeWidth="1.6" strokeDasharray="4 3" />
        <text x="196" y="178" fontSize="9.5" fontWeight="700" fill="#7C3AED" textAnchor="middle">v_rms</text>
        <text x="276" y="74" fontSize="9.5" fontWeight="700" fill="#1E40AF">f(v) ∝ v² e^(-mv²/2kT)</text>
      </>
    );
  }

  if (kind === 'sm-ergodic-hypothesis') {
    return (
      <>
        <text x={w / 2} y="20" fontSize="11" fontWeight="700" fill="#0F172A" textAnchor="middle">
          Ergodic Winding: Rational Closed Loop vs. Irrational Dense Torus
        </text>
        <rect x="28" y="40" width="136" height="122" rx="6" fill="#FEF2F2" stroke="#DC2626" strokeWidth="1.6" />
        <line x1="28" y1="162" x2="164" y2="82" stroke="#DC2626" strokeWidth="2" />
        <line x1="28" y1="82" x2="164" y2="40" stroke="#DC2626" strokeWidth="2" />
        <text x="96" y="178" fontSize="9.5" fontWeight="700" fill="#B91C1C" textAnchor="middle">
          Rational ω₂/ω₁ (Non-ergodic)
        </text>

        <rect x="196" y="40" width="136" height="122" rx="6" fill="#ECFDF5" stroke="#059669" strokeWidth="1.6" />
        {[0, 1, 2, 3, 4, 5].map((k) => (
          <line
            key={k}
            x1={196 + k * 22}
            y1={162}
            x2={Math.min(332, 232 + k * 22)}
            y2={40}
            stroke="#059669"
            strokeWidth="1.5"
            strokeOpacity="0.8"
          />
        ))}
        <text x="264" y="178" fontSize="9.5" fontWeight="700" fill="#047857" textAnchor="middle">
          Irrational ω₂/ω₁ (Dense / Ergodic)
        </text>
      </>
    );
  }

  if (kind === 'sm-boltzmann-entropy') {
    return (
      <>
        <text x={w / 2} y="20" fontSize="11" fontWeight="700" fill="#0F172A" textAnchor="middle">
          Boltzmann Entropy S = k_B ln Ω Relaxes Toward S_max
        </text>
        <Arrow x1={50} y1={164} x2={326} y2={164} color="#475569" strokeWidth={1.6} id="smbe-t" />
        <Arrow x1={50} y1={164} x2={50} y2={38} color="#475569" strokeWidth={1.6} id="smbe-s" />
        <line x1="50" y1="60" x2="318" y2="60" stroke="#94A3B8" strokeWidth="1.4" strokeDasharray="5 4" />
        <text x="282" y="53" fontSize="9.5" fontWeight="700" fill="#475569">S_max = k_B ln Ω_eq</text>
        <path
          d="M 52 158 Q 108 72 204 64 T 318 61"
          fill="none"
          stroke="#2563EB"
          strokeWidth="2.6"
        />
        <text x="188" y="182" fontSize="9.5" fontWeight="600" fill="#334155" textAnchor="middle">
          Relaxation steps / time t →
        </text>
        <text x="32" y="102" fontSize="9.5" fontWeight="700" fill="#334155" textAnchor="middle">S/k_B</text>
      </>
    );
  }

  // Fallback / 31.14 Statistical interpretation of classical mechanics
  return (
    <>
      <text x={w / 2} y="20" fontSize="11" fontWeight="700" fill="#0F172A" textAnchor="middle">
        Coarse-Grained Cell Mixing Raises S_coarse While Fine Area Holds
      </text>
      <rect x="28" y="42" width="124" height="114" rx="6" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="1.4" />
      <rect x="36" y="50" width="26" height="24" fill="#2563EB" fillOpacity="0.8" />
      <text x="90" y="174" fontSize="9.5" fontWeight="700" fill="#1E40AF" textAnchor="middle">
        Initial low S_coarse
      </text>

      <Arrow x1={158} y1={99} x2={198} y2={99} color="#D97706" id="smsim-arr" />
      <text x="178" y="88" fontSize="8.5" fontWeight="700" fill="#B45309" textAnchor="middle">Mixing</text>

      <rect x="206" y="42" width="124" height="114" rx="6" fill="#EFF6FF" stroke="#2563EB" strokeWidth="1.4" />
      <path d="M 216 142 C 234 52, 268 148, 286 58 C 296 122, 314 70, 322 140" fill="none" stroke="#2563EB" strokeWidth="3.2" />
      <text x="268" y="174" fontSize="9.5" fontWeight="700" fill="#047857" textAnchor="middle">
        High S_coarse (same fine area)
      </text>
    </>
  );
}

export function StatisticalMechanicsPracticeSvgContent({
  diagram,
  w,
  h,
}: {
  diagram: Extract<PracticeQuestion['diagram'], { kind: string }>;
  w: number;
  h: number;
}) {
  if (diagram.kind === 'sm-liouville-patch-q') {
    return (
      <>
        <text x={w / 2} y="20" fontSize="11" fontWeight="700" fill="#0F172A" textAnchor="middle">
          Liouville Patch Evolution: Δq₀ = 1.2 m, Δp₀ = 0.8 kg·m/s
        </text>
        <Arrow x1={42} y1={164} x2={326} y2={164} color="#64748B" strokeWidth={1.4} id="pq-sml-q" />
        <Arrow x1={180} y1={164} x2={180} y2={34} color="#64748B" strokeWidth={1.4} id="pq-sml-p" />
        <rect x="74" y="64" width="52" height="44" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2" />
        <text x="100" y="90" fontSize="10" fontWeight="700" fill="#1E40AF" textAnchor="middle">t = 0 s</text>
        <polygon points="214,78 286,58 308,94 236,114" fill="#D1FAE5" stroke="#059669" strokeWidth="2" />
        <text x="262" y="90" fontSize="10" fontWeight="700" fill="#047857" textAnchor="middle">t = 4.0 s</text>
        <path d="M 130 82 Q 174 56 210 86" fill="none" stroke="#D97706" strokeWidth="2" strokeDasharray="4 3" />
        <text x={w / 2} y={h - 14} fontSize="9.5" fill="#334155" textAnchor="middle">
          Find A(t) under conservative Hamiltonian evolution
        </text>
      </>
    );
  }

  if (diagram.kind === 'sm-canonical-ladder-q') {
    return (
      <>
        <text x={w / 2} y="20" fontSize="11" fontWeight="700" fill="#0F172A" textAnchor="middle">
          Three-Level Canonical Ladder: E_n = nΔ, βΔ = 1
        </text>
        <line x1="66" y1="152" x2="180" y2="152" stroke="#0F172A" strokeWidth="2.4" />
        <line x1="66" y1="106" x2="180" y2="106" stroke="#2563EB" strokeWidth="2.4" />
        <line x1="66" y1="60" x2="180" y2="60" stroke="#7C3AED" strokeWidth="2.4" />
        <text x="200" y="156" fontSize="10" fontWeight="700" fill="#0F172A">E₀ = 0 (weight 1)</text>
        <text x="200" y="110" fontSize="10" fontWeight="700" fill="#2563EB">E₁ = Δ (weight e⁻¹)</text>
        <text x="200" y="64" fontSize="10" fontWeight="700" fill="#7C3AED">E₂ = 2Δ (weight e⁻²)</text>
        <text x={w / 2} y={h - 14} fontSize="9.5" fill="#475569" textAnchor="middle">
          P₀ = exp(0) / Z = ?
        </text>
      </>
    );
  }

  return (
    <>
      <text x={w / 2} y="20" fontSize="11" fontWeight="700" fill="#0F172A" textAnchor="middle">
        Maxwell–Boltzmann Gas with Peak Speed v_p = 400 m/s
      </text>
      <Arrow x1={48} y1={164} x2={322} y2={164} color="#475569" strokeWidth={1.6} id="pq-smm-v" />
      <Arrow x1={48} y1={164} x2={48} y2={40} color="#475569" strokeWidth={1.6} id="pq-smm-f" />
      <path
        d="M 48 164 C 78 160, 108 62, 146 58 C 186 55, 232 138, 312 162"
        fill="#DBEAFE"
        fillOpacity="0.45"
        stroke="#2563EB"
        strokeWidth="2.3"
      />
      <line x1="146" y1="58" x2="146" y2="164" stroke="#DC2626" strokeWidth="1.8" strokeDasharray="4 3" />
      <text x="146" y="178" fontSize="9.5" fontWeight="700" fill="#DC2626" textAnchor="middle">v_p = 400 m/s</text>
      <line x1="192" y1="88" x2="192" y2="164" stroke="#7C3AED" strokeWidth="1.8" strokeDasharray="4 3" />
      <text x="218" y="178" fontSize="9.5" fontWeight="700" fill="#7C3AED" textAnchor="middle">v_rms = ?</text>
    </>
  );
}
