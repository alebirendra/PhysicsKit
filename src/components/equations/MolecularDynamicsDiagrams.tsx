import type { PracticeQuestion, TopicDiagramSpec } from '../../types/physics';

export const MOLECULAR_DYNAMICS_DIAGRAM_KINDS = new Set<string>([
  'md-intro-md',
  'md-many-particle',
  'md-interatomic-potentials',
  'md-lennard-jones',
  'md-coulomb-interactions',
  'md-equations-of-motion',
  'md-time-integration',
  'md-periodic-boundary',
  'md-neighbor-lists',
  'md-microcanonical-nve',
  'md-thermostats',
  'md-barostats',
  'md-temperature-pressure',
  'md-radial-distribution',
  'md-msd',
  'md-diffusion-transport',
  'md-statistical-analysis',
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

export function MolecularDynamicsTopicSvgContent({
  kind,
  w,
}: {
  kind: TopicDiagramSpec['kind'];
  w: number;
  h: number;
}) {
  if (kind === 'md-intro-md') {
    return (
      <>
        <text x={w / 2} y="20" fontSize="11" fontWeight="700" fill="#0F172A" textAnchor="middle">
          Classical Molecular Dynamics Simulation Cycle
        </text>
        <rect x="26" y="42" width="118" height="44" rx="7" fill="#EFF6FF" stroke="#2563EB" strokeWidth="1.5" />
        <text x="85" y="61" fontSize="9.5" fontWeight="700" fill="#1E40AF" textAnchor="middle">1. Initialize State</text>
        <text x="85" y="76" fontSize="8.5" fill="#334155" textAnchor="middle">r(0), v(0) ~ Maxwell</text>

        <Arrow x1={148} y1={64} x2={208} y2={64} color="#2563EB" id="md-loop-1" />

        <rect x="214" y="42" width="120" height="44" rx="7" fill="#FEF2F2" stroke="#DC2626" strokeWidth="1.5" />
        <text x="274" y="61" fontSize="9.5" fontWeight="700" fill="#991B1B" textAnchor="middle">2. Force Evaluation</text>
        <text x="274" y="76" fontSize="8.5" fill="#334155" textAnchor="middle">F_i = −∇_i U(r^N)</text>

        <Arrow x1={274} y1={89} x2={274} y2={116} color="#DC2626" id="md-loop-2" />

        <rect x="214" y="120" width="120" height="44" rx="7" fill="#ECFDF5" stroke="#059669" strokeWidth="1.5" />
        <text x="274" y="139" fontSize="9.5" fontWeight="700" fill="#065F46" textAnchor="middle">3. Verlet Integration</text>
        <text x="274" y="154" fontSize="8.5" fill="#334155" textAnchor="middle">Advance r, v by Δt</text>

        <Arrow x1={210} y1={142} x2={148} y2={142} color="#059669" id="md-loop-3" />

        <rect x="26" y="120" width="118" height="44" rx="7" fill="#FFFBEB" stroke="#D97706" strokeWidth="1.5" />
        <text x="85" y="139" fontSize="9.5" fontWeight="700" fill="#92400E" textAnchor="middle">4. Observables</text>
        <text x="85" y="154" fontSize="8.5" fill="#334155" textAnchor="middle">T, P, g(r), MSD, D</text>

        <Arrow x1={180} y1={114} x2={212} y2={88} color="#64748B" dashed id="md-loop-4" />
        <text x="180" y="182" fontSize="9" fontWeight="600" fill="#475569" textAnchor="middle">
          Repeat Steps 2–4 for 10⁵–10⁸ Δt Steps
        </text>
      </>
    );
  }

  if (kind === 'md-many-particle') {
    return (
      <>
        <text x={w / 2} y="20" fontSize="11" fontWeight="700" fill="#0F172A" textAnchor="middle">
          6N Phase Space &amp; Classical Validity (λ_th ≪ σ)
        </text>
        <rect x="24" y="38" width="152" height="122" rx="8" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="1.5" />
        <text x="100" y="56" fontSize="9.5" fontWeight="700" fill="#1E40AF" textAnchor="middle">Classical Nuclei</text>
        {[
          [64, 92],
          [116, 78],
          [92, 128],
          [140, 118],
        ].map(([cx, cy], idx) => (
          <g key={idx}>
            <circle cx={cx} cy={cy} r="13" fill="#DBEAFE" fillOpacity="0.5" stroke="#93C5FD" strokeDasharray="3 2" />
            <circle cx={cx} cy={cy} r="5.5" fill="#2563EB" />
          </g>
        ))}
        <text x="100" y="150" fontSize="8.5" fill="#334155" textAnchor="middle">σ ≫ λ_th wavepacket</text>

        <rect x="192" y="38" width="144" height="122" rx="8" fill="#EFF6FF" stroke="#2563EB" strokeWidth="1.4" />
        <text x="264" y="58" fontSize="9.5" fontWeight="700" fill="#1E40AF" textAnchor="middle">Reduced LJ Scales</text>
        <text x="264" y="82" fontSize="9.5" fontWeight="600" fill="#0F172A" textAnchor="middle">Length: r* = r / σ</text>
        <text x="264" y="102" fontSize="9.5" fontWeight="600" fill="#059669" textAnchor="middle">Energy: U* = U / ε</text>
        <text x="264" y="122" fontSize="9.5" fontWeight="600" fill="#D97706" textAnchor="middle">Temp: T* = k_B T / ε</text>
        <text x="264" y="142" fontSize="9" fontWeight="600" fill="#6D28D9" textAnchor="middle">Time: t* = t√(ε/mσ²)</text>
        <text x={w / 2} y="180" fontSize="9" fontWeight="600" fill="#475569" textAnchor="middle">
          Born-Oppenheimer PES replaces explicit electrons with U(r^N)
        </text>
      </>
    );
  }

  if (kind === 'md-interatomic-potentials') {
    return (
      <>
        <text x={w / 2} y="20" fontSize="11" fontWeight="700" fill="#0F172A" textAnchor="middle">
          Force-Field Terms: Bonded vs. Pair Non-Bonded
        </text>
        <rect x="22" y="36" width="150" height="130" rx="8" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.5" />
        <text x="97" y="54" fontSize="9.5" fontWeight="700" fill="#1E40AF" textAnchor="middle">Bonded Interactions</text>
        <line x1="48" y1="112" x2="96" y2="82" stroke="#0F172A" strokeWidth="3" />
        <line x1="96" y1="82" x2="146" y2="112" stroke="#0F172A" strokeWidth="3" />
        <path d="M 76 95 A 22 22 0 0 0 116 95" fill="none" stroke="#DC2626" strokeWidth="2" />
        <circle cx="48" cy="112" r="8" fill="#2563EB" />
        <circle cx="96" cy="82" r="9" fill="#059669" />
        <circle cx="146" cy="112" r="8" fill="#2563EB" />
        <text x="97" y="114" fontSize="9" fontWeight="700" fill="#DC2626" textAnchor="middle">θ</text>
        <text x="97" y="148" fontSize="8.5" fill="#334155" textAnchor="middle">Bond r₀ + Angle θ₀</text>

        <rect x="188" y="36" width="150" height="130" rx="8" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.5" />
        <text x="263" y="54" fontSize="9.5" fontWeight="700" fill="#7C3AED" textAnchor="middle">Non-Bonded Pair</text>
        <circle cx="222" cy="100" r="11" fill="#D97706" />
        <circle cx="304" cy="100" r="11" fill="#D97706" />
        <line x1="234" y1="100" x2="292" y2="100" stroke="#7C3AED" strokeWidth="2" strokeDasharray="4 3" />
        <text x="263" y="92" fontSize="9" fontWeight="700" fill="#7C3AED" textAnchor="middle">r_ij</text>
        <text x="263" y="148" fontSize="8.5" fill="#334155" textAnchor="middle">LJ (r⁻¹² − r⁻⁶) + q_i q_j / r</text>
      </>
    );
  }

  if (kind === 'md-lennard-jones') {
    return (
      <>
        <text x={w / 2} y="20" fontSize="11" fontWeight="700" fill="#0F172A" textAnchor="middle">
          Lennard-Jones 12–6 Potential U(r)
        </text>
        <line x1="52" y1="108" x2="334" y2="108" stroke="#64748B" strokeWidth="1.5" />
        <line x1="52" y1="30" x2="52" y2="178" stroke="#64748B" strokeWidth="1.5" />
        <path
          d="M 88 34 C 98 112 108 158 128 158 C 154 158 186 122 292 110"
          fill="none"
          stroke="#2563EB"
          strokeWidth="2.8"
        />
        <line x1="128" y1="108" x2="128" y2="158" stroke="#DC2626" strokeDasharray="3 3" strokeWidth="1.5" />
        <circle cx="128" cy="158" r="4" fill="#DC2626" />
        <circle cx="96" cy="108" r="3.5" fill="#059669" />
        <line x1="252" y1="90" x2="252" y2="124" stroke="#D97706" strokeWidth="1.5" strokeDasharray="3 3" />
        <text x="90" y="100" fontSize="9.5" fontWeight="700" fill="#059669">σ</text>
        <text x="128" y="174" fontSize="9.5" fontWeight="700" fill="#DC2626" textAnchor="middle">r_min = 2¹/⁶σ</text>
        <text x="166" y="156" fontSize="9.5" fontWeight="700" fill="#1E40AF">depth −ε</text>
        <text x="252" y="84" fontSize="9.5" fontWeight="700" fill="#D97706" textAnchor="middle">r_c</text>
        <text x="28" y="108" fontSize="9.5" fontWeight="600" fill="#334155">0</text>
        <text x="330" y="122" fontSize="9.5" fontWeight="600" fill="#334155">r</text>
        <text x="16" y="42" fontSize="9.5" fontWeight="600" fill="#334155">U(r)</text>
      </>
    );
  }

  if (kind === 'md-coulomb-interactions') {
    return (
      <>
        <text x={w / 2} y="20" fontSize="11" fontWeight="700" fill="#0F172A" textAnchor="middle">
          Ewald Summation &amp; Screened Coulomb Splitting
        </text>
        <line x1="48" y1="158" x2="330" y2="158" stroke="#64748B" strokeWidth="1.5" />
        <line x1="48" y1="32" x2="48" y2="158" stroke="#64748B" strokeWidth="1.5" />
        <path d="M 58 42 Q 110 112 315 128" fill="none" stroke="#94A3B8" strokeWidth="2.4" strokeDasharray="5 3" />
        <path d="M 58 44 Q 95 142 225 156" fill="none" stroke="#2563EB" strokeWidth="2.6" />
        <path d="M 52 94 Q 155 104 315 128" fill="none" stroke="#059669" strokeWidth="2.4" />
        <text x="246" y="114" fontSize="9" fontWeight="700" fill="#475569">Bare 1/r</text>
        <text x="155" y="144" fontSize="9" fontWeight="700" fill="#2563EB">Real-space erfc(αr)/r</text>
        <text x="218" y="88" fontSize="9" fontWeight="700" fill="#059669">Reciprocal erf(αr)/r</text>
        <text x="322" y="172" fontSize="9" fill="#334155">r</text>
      </>
    );
  }

  if (kind === 'md-equations-of-motion') {
    return (
      <>
        <text x={w / 2} y="20" fontSize="11" fontWeight="700" fill="#0F172A" textAnchor="middle">
          Newton&apos;s Third Law Pair Force Symmetry
        </text>
        <circle cx="110" cy="104" r="18" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2" />
        <text x="110" y="108" fontSize="11" fontWeight="700" fill="#1E40AF" textAnchor="middle">i</text>
        <circle cx="250" cy="104" r="18" fill="#D1FAE5" stroke="#059669" strokeWidth="2" />
        <text x="250" y="108" fontSize="11" fontWeight="700" fill="#065F46" textAnchor="middle">j</text>
        <line x1="128" y1="104" x2="232" y2="104" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="4 3" />
        <Arrow x1={92} y1={104} x2={38} y2={104} color="#DC2626" strokeWidth={2.6} id="md-eom-fij" />
        <Arrow x1={268} y1={104} x2={322} y2={104} color="#DC2626" strokeWidth={2.6} id="md-eom-fji" />
        <text x="64" y="92" fontSize="10" fontWeight="700" fill="#DC2626" textAnchor="middle">F_ij</text>
        <text x="296" y="92" fontSize="10" fontWeight="700" fill="#DC2626" textAnchor="middle">F_ji = −F_ij</text>
        <text x={w / 2} y="162" fontSize="9.5" fontWeight="600" fill="#334155" textAnchor="middle">
          Σ F_i = 0 ⇒ Total Momentum P = Σ m_i v_i stays conserved
        </text>
      </>
    );
  }

  if (kind === 'md-time-integration') {
    return (
      <>
        <text x={w / 2} y="20" fontSize="11" fontWeight="700" fill="#0F172A" textAnchor="middle">
          Velocity-Verlet Half-Kick → Drift → Force → Half-Kick
        </text>
        <line x1="36" y1="108" x2="324" y2="108" stroke="#64748B" strokeWidth="2" />
        {[
          [56, 't', 'v(t)'],
          [146, 't+Δt/2', 'v(t+Δt/2)'],
          [236, 't+Δt', 'r(t+Δt), a(t+Δt)'],
          [314, 'v(t+Δt)', 'Kick #2'],
        ].map(([cx, topLbl, botLbl]) => (
          <g key={String(topLbl)}>
            <circle cx={Number(cx)} cy="108" r="5" fill="#2563EB" />
            <text x={Number(cx)} y="92" fontSize="9" fontWeight="700" fill="#1E40AF" textAnchor="middle">
              {topLbl}
            </text>
            <text x={Number(cx)} y="132" fontSize="8.5" fill="#334155" textAnchor="middle">
              {botLbl}
            </text>
          </g>
        ))}
        <path d="M 56 102 Q 100 54 146 102" fill="none" stroke="#059669" strokeWidth="2" />
        <text x="100" y="64" fontSize="8.5" fontWeight="700" fill="#059669" textAnchor="middle">+½a(t)Δt</text>
        <path d="M 146 102 Q 190 54 236 102" fill="none" stroke="#D97706" strokeWidth="2" />
        <text x="190" y="64" fontSize="8.5" fontWeight="700" fill="#D97706" textAnchor="middle">r + v_½Δt</text>
        <path d="M 236 102 Q 275 54 314 102" fill="none" stroke="#DC2626" strokeWidth="2" />
        <text x="275" y="64" fontSize="8.5" fontWeight="700" fill="#DC2626" textAnchor="middle">+½a₁Δt</text>
      </>
    );
  }

  if (kind === 'md-periodic-boundary') {
    return (
      <>
        <text x={w / 2} y="20" fontSize="11" fontWeight="700" fill="#0F172A" textAnchor="middle">
          Periodic Boundary Conditions &amp; Minimum Image (r_c &lt; L/2)
        </text>
        <rect x="64" y="38" width="112" height="112" fill="#F8FAFC" stroke="#94A3B8" strokeDasharray="4 3" />
        <rect x="176" y="38" width="112" height="112" fill="#EFF6FF" stroke="#2563EB" strokeWidth="2" />
        <circle cx="192" cy="94" r="38" fill="#93C5FD" fillOpacity="0.25" stroke="#2563EB" strokeDasharray="3 3" />
        <circle cx="192" cy="94" r="6" fill="#2563EB" />
        <circle cx="158" cy="94" r="6" fill="#DC2626" />
        <circle cx="270" cy="94" r="5" fill="#94A3B8" stroke="#64748B" strokeDasharray="2 2" />
        <Arrow x1={192} y1={94} x2={164} y2={94} color="#DC2626" strokeWidth={2.2} id="md-pbc-mic" />
        <text x="232" y="54" fontSize="9.5" fontWeight="700" fill="#1E40AF" textAnchor="middle">Primary Box L</text>
        <text x="120" y="54" fontSize="9" fill="#64748B" textAnchor="middle">Replica</text>
        <text x="176" y="82" fontSize="8.5" fontWeight="700" fill="#DC2626" textAnchor="middle">MIC</text>
        <text x="270" y="112" fontSize="8" fill="#64748B" textAnchor="middle">far copy</text>
        <text x={w / 2} y="176" fontSize="9" fontWeight="600" fill="#334155" textAnchor="middle">
          Atom i couples to nearest image j within sphere r_c &lt; L/2
        </text>
      </>
    );
  }

  if (kind === 'md-neighbor-lists') {
    return (
      <>
        <text x={w / 2} y="20" fontSize="11" fontWeight="700" fill="#0F172A" textAnchor="middle">
          Verlet Neighbor Skin r_list = r_c + Δr_skin &amp; Linked Cells
        </text>
        <circle cx="116" cy="108" r="64" fill="#FEF3C7" fillOpacity="0.45" stroke="#D97706" strokeWidth="1.6" strokeDasharray="5 3" />
        <circle cx="116" cy="108" r="44" fill="#DBEAFE" fillOpacity="0.65" stroke="#2563EB" strokeWidth="2" />
        <circle cx="116" cy="108" r="5.5" fill="#2563EB" />
        <circle cx="138" cy="96" r="4.5" fill="#059669" />
        <circle cx="164" cy="124" r="4.5" fill="#D97706" />
        <circle cx="190" cy="74" r="4.5" fill="#94A3B8" />
        <text x="116" y="76" fontSize="8.5" fontWeight="700" fill="#1E40AF" textAnchor="middle">r_c</text>
        <text x="116" y="52" fontSize="8.5" fontWeight="700" fill="#B45309" textAnchor="middle">r_list = r_c + skin</text>

        <rect x="220" y="46" width="114" height="114" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="1.5" />
        <line x1="258" y1="46" x2="258" y2="160" stroke="#CBD5E1" strokeWidth="1.2" />
        <line x1="296" y1="46" x2="296" y2="160" stroke="#CBD5E1" strokeWidth="1.2" />
        <line x1="220" y1="84" x2="334" y2="84" stroke="#CBD5E1" strokeWidth="1.2" />
        <line x1="220" y1="122" x2="334" y2="122" stroke="#CBD5E1" strokeWidth="1.2" />
        <rect x="258" y="84" width="38" height="38" fill="#DBEAFE" fillOpacity="0.8" stroke="#2563EB" />
        <circle cx="277" cy="103" r="4" fill="#2563EB" />
        <text x="277" y="176" fontSize="8.5" fontWeight="600" fill="#334155" textAnchor="middle">Linked Cells → O(N)</text>
      </>
    );
  }

  if (kind === 'md-microcanonical-nve') {
    return (
      <>
        <text x={w / 2} y="20" fontSize="11" fontWeight="700" fill="#0F172A" textAnchor="middle">
          NVE Conservation: Total Energy E = K(t) + U(t) = Const
        </text>
        <line x1="46" y1="164" x2="332" y2="164" stroke="#64748B" strokeWidth="1.5" />
        <line x1="46" y1="34" x2="46" y2="164" stroke="#64748B" strokeWidth="1.5" />
        <path d="M 52 132 Q 92 106 132 128 T 212 118 T 292 126 T 326 122" fill="none" stroke="#DC2626" strokeWidth="2.2" />
        <path d="M 52 96 Q 92 122 132 100 T 212 110 T 292 102 T 326 106" fill="none" stroke="#2563EB" strokeWidth="2.2" />
        <line x1="52" y1="58" x2="326" y2="58" stroke="#059669" strokeWidth="2.8" />
        <text x="252" y="50" fontSize="9.5" fontWeight="700" fill="#059669">E_total = K + U</text>
        <text x="260" y="96" fontSize="9" fontWeight="700" fill="#2563EB">K(t)</text>
        <text x="260" y="142" fontSize="9" fontWeight="700" fill="#DC2626">U(t)</text>
        <text x="326" y="178" fontSize="9" fill="#334155">Time t</text>
      </>
    );
  }

  if (kind === 'md-thermostats') {
    return (
      <>
        <text x={w / 2} y="20" fontSize="11" fontWeight="700" fill="#0F172A" textAnchor="middle">
          Thermostat Convergence &amp; Canonical Fluctuations (NVT)
        </text>
        <line x1="46" y1="162" x2="332" y2="162" stroke="#64748B" strokeWidth="1.5" />
        <line x1="46" y1="34" x2="46" y2="162" stroke="#64748B" strokeWidth="1.5" />
        <line x1="46" y1="84" x2="332" y2="84" stroke="#059669" strokeWidth="1.8" strokeDasharray="5 3" />
        <path d="M 50 144 Q 112 86 210 85 L 326 84" fill="none" stroke="#2563EB" strokeWidth="2.4" />
        <path
          d="M 50 144 Q 90 100 130 82 L 154 92 L 178 75 L 204 89 L 230 78 L 258 91 L 286 76 L 312 87 L 326 82"
          fill="none"
          stroke="#DC2626"
          strokeWidth="2.2"
        />
        <text x="292" y="70" fontSize="9" fontWeight="700" fill="#059669">T_target</text>
        <text x="206" y="114" fontSize="9" fontWeight="700" fill="#2563EB">Berendsen (overdamped)</text>
        <text x="204" y="54" fontSize="9" fontWeight="700" fill="#DC2626">Langevin / Nosé-Hoover NVT</text>
      </>
    );
  }

  if (kind === 'md-barostats') {
    return (
      <>
        <text x={w / 2} y="20" fontSize="11" fontWeight="700" fill="#0F172A" textAnchor="middle">
          NPT Barostat Volume Scaling (L → μL)
        </text>
        <rect x="44" y="48" width="96" height="96" fill="#FEE2E2" stroke="#DC2626" strokeWidth="2" />
        <circle cx="76" cy="82" r="7" fill="#DC2626" />
        <circle cx="108" cy="112" r="7" fill="#DC2626" />
        <text x="92" y="162" fontSize="9" fontWeight="700" fill="#991B1B" textAnchor="middle">Compressed P &gt; P₀</text>

        <Arrow x1={148} y1={96} x2={188} y2={96} color="#059669" strokeWidth={2.5} id="md-bar-arr" />
        <text x="168" y="84" fontSize="9" fontWeight="700" fill="#059669" textAnchor="middle">μ &gt; 1</text>

        <rect x="198" y="38" width="122" height="116" fill="#EFF6FF" stroke="#2563EB" strokeWidth="2" />
        <circle cx="236" cy="78" r="7" fill="#2563EB" />
        <circle cx="282" cy="118" r="7" fill="#2563EB" />
        <text x="259" y="170" fontSize="9" fontWeight="700" fill="#1E40AF" textAnchor="middle">Equilibrated P → P₀</text>
      </>
    );
  }

  if (kind === 'md-temperature-pressure') {
    return (
      <>
        <text x={w / 2} y="20" fontSize="11" fontWeight="700" fill="#0F172A" textAnchor="middle">
          Kinetic Equipartition T &amp; Clausius Virial Pressure P
        </text>
        <rect x="24" y="42" width="146" height="122" rx="8" fill="#EFF6FF" stroke="#2563EB" strokeWidth="1.5" />
        <text x="97" y="64" fontSize="9.5" fontWeight="700" fill="#1E40AF" textAnchor="middle">Kinetic Temperature</text>
        <text x="97" y="94" fontSize="10" fontWeight="700" fill="#0F172A" textAnchor="middle">⟨K⟩ = ½ N_f k_B T</text>
        <Arrow x1={58} y1={134} x2={92} y2={116} color="#2563EB" id="md-tp-v1" />
        <Arrow x1={128} y1={120} x2={104} y2={144} color="#2563EB" id="md-tp-v2" />
        <text x="97" y="156" fontSize="8.5" fill="#475569" textAnchor="middle">velocity magnitudes</text>

        <rect x="190" y="42" width="146" height="122" rx="8" fill="#ECFDF5" stroke="#059669" strokeWidth="1.5" />
        <text x="263" y="64" fontSize="9.5" fontWeight="700" fill="#065F46" textAnchor="middle">Virial Pressure</text>
        <text x="263" y="94" fontSize="9.5" fontWeight="700" fill="#0F172A" textAnchor="middle">P = ρk_BT + Σ(r·F)/(dV)</text>
        <circle cx="240" cy="128" r="6" fill="#DC2626" />
        <circle cx="286" cy="128" r="6" fill="#DC2626" />
        <Arrow x1={236} y1={128} x2={212} y2={128} color="#DC2626" id="md-tp-f1" />
        <Arrow x1={290} y1={128} x2={314} y2={128} color="#DC2626" id="md-tp-f2" />
        <text x="263" y="156" fontSize="8.5" fill="#475569" textAnchor="middle">collisional pair virial</text>
      </>
    );
  }

  if (kind === 'md-radial-distribution') {
    return (
      <>
        <text x={w / 2} y="20" fontSize="11" fontWeight="700" fill="#0F172A" textAnchor="middle">
          Radial Distribution Function g(r) &amp; Solvation Shells
        </text>
        <circle cx="88" cy="108" r="48" fill="none" stroke="#93C5FD" strokeWidth="1.5" strokeDasharray="3 3" />
        <circle cx="88" cy="108" r="28" fill="none" stroke="#2563EB" strokeWidth="2" />
        <circle cx="88" cy="108" r="6" fill="#DC2626" />
        {[0, 60, 120, 180, 240, 300].map((deg) => {
          const rad = (deg * Math.PI) / 180;
          return (
            <circle key={deg} cx={88 + 28 * Math.cos(rad)} cy={108 + 28 * Math.sin(rad)} r="4" fill="#2563EB" />
          );
        })}

        <line x1="164" y1="158" x2="340" y2="158" stroke="#64748B" strokeWidth="1.5" />
        <line x1="164" y1="36" x2="164" y2="158" stroke="#64748B" strokeWidth="1.5" />
        <line x1="164" y1="118" x2="340" y2="118" stroke="#94A3B8" strokeDasharray="4 3" />
        <path
          d="M 164 158 L 194 158 C 204 158 212 46 220 46 C 228 46 238 134 252 134 C 266 134 274 96 286 96 C 298 96 310 120 336 118"
          fill="none"
          stroke="#2563EB"
          strokeWidth="2.6"
        />
        <text x="150" y="121" fontSize="9" fontWeight="700" fill="#64748B">1</text>
        <text x="220" y="38" fontSize="8.5" fontWeight="700" fill="#1E40AF" textAnchor="middle">1st peak</text>
        <text x="286" y="88" fontSize="8.5" fontWeight="700" fill="#059669" textAnchor="middle">2nd</text>
        <text x="334" y="172" fontSize="9" fill="#334155">r/σ</text>
      </>
    );
  }

  if (kind === 'md-msd') {
    return (
      <>
        <text x={w / 2} y="20" fontSize="11" fontWeight="700" fill="#0F172A" textAnchor="middle">
          Mean-Square Displacement Regimes (Unwrapped r)
        </text>
        <line x1="48" y1="162" x2="332" y2="162" stroke="#64748B" strokeWidth="1.5" />
        <line x1="48" y1="34" x2="48" y2="162" stroke="#64748B" strokeWidth="1.5" />
        <path d="M 48 162 Q 86 154 128 118 L 318 46" fill="none" stroke="#2563EB" strokeWidth="2.8" />
        <path d="M 48 162 Q 82 136 138 134 L 318 134" fill="none" stroke="#D97706" strokeWidth="2.4" strokeDasharray="5 3" />
        <text x="86" y="150" fontSize="8.5" fontWeight="700" fill="#059669">~ t² ballistic</text>
        <text x="218" y="64" fontSize="9" fontWeight="700" fill="#2563EB">Liquid: 2dDt</text>
        <text x="224" y="124" fontSize="9" fontWeight="700" fill="#D97706">Crystal: plateau</text>
        <text x="318" y="176" fontSize="9" fill="#334155">Lag t</text>
      </>
    );
  }

  if (kind === 'md-diffusion-transport') {
    return (
      <>
        <text x={w / 2} y="20" fontSize="11" fontWeight="700" fill="#0F172A" textAnchor="middle">
          Green-Kubo Velocity Autocorrelation ⟨v(0)·v(t)⟩
        </text>
        <line x1="46" y1="120" x2="332" y2="120" stroke="#64748B" strokeWidth="1.5" />
        <line x1="46" y1="36" x2="46" y2="166" stroke="#64748B" strokeWidth="1.5" />
        <path d="M 46 46 Q 92 78 160 108 T 320 120" fill="none" stroke="#2563EB" strokeWidth="2.4" />
        <path d="M 46 46 C 72 90 96 150 130 148 C 166 146 210 116 320 120" fill="none" stroke="#DC2626" strokeWidth="2.4" />
        <text x="190" y="76" fontSize="9" fontWeight="700" fill="#2563EB">Gas (exponential decay)</text>
        <text x="150" y="164" fontSize="9" fontWeight="700" fill="#DC2626">Dense Liquid (cage rebound)</text>
        <text x="264" y="110" fontSize="8.5" fontWeight="700" fill="#059669">∫ C_vv dt = dD</text>
      </>
    );
  }

  // md-statistical-analysis
  return (
    <>
      <text x={w / 2} y="20" fontSize="11" fontWeight="700" fill="#0F172A" textAnchor="middle">
        Equilibration Burn-In &amp; Block-Averaging Error Plateau
      </text>
      <rect x="26" y="42" width="142" height="118" rx="8" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.4" />
      <rect x="28" y="44" width="46" height="114" fill="#FEE2E2" fillOpacity="0.6" />
      <path d="M 30 60 Q 52 104 74 110 L 92 106 L 110 114 L 132 108 L 160 111" fill="none" stroke="#2563EB" strokeWidth="2.2" />
      <text x="51" y="56" fontSize="8" fontWeight="700" fill="#991B1B" textAnchor="middle">Burn-in</text>
      <text x="120" y="56" fontSize="8" fontWeight="700" fill="#065F46" textAnchor="middle">Production</text>

      <rect x="184" y="42" width="152" height="118" rx="8" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.4" />
      <line x1="202" y1="142" x2="326" y2="142" stroke="#64748B" strokeWidth="1.4" />
      <line x1="202" y1="62" x2="202" y2="142" stroke="#64748B" strokeWidth="1.4" />
      <path d="M 206 134 C 228 96 254 80 322 78" fill="none" stroke="#059669" strokeWidth="2.5" />
      <line x1="202" y1="78" x2="324" y2="78" stroke="#DC2626" strokeDasharray="3 3" strokeWidth="1.5" />
      <text x="264" y="70" fontSize="8.5" fontWeight="700" fill="#DC2626" textAnchor="middle">True SEM Plateau</text>
      <text x="264" y="156" fontSize="8" fill="#334155" textAnchor="middle">Block Size B →</text>
    </>
  );
}

export function MolecularDynamicsPracticeSvgContent({
  diagram,
}: {
  diagram: Extract<NonNullable<PracticeQuestion['diagram']>, { title: string }>;
}) {
  if (diagram.kind === 'md-lj-well-q') {
    return (
      <>
        <text x="160" y="20" fontSize="10.5" fontWeight="700" fill="#0F172A" textAnchor="middle">
          Lennard-Jones 12–6 Potential (σ = 1.0 Å, ε = 1.2 kJ/mol)
        </text>
        <line x1="44" y1="98" x2="296" y2="98" stroke="#64748B" strokeWidth="1.5" />
        <line x1="44" y1="30" x2="44" y2="168" stroke="#64748B" strokeWidth="1.5" />
        <path
          d="M 80 34 C 92 104 102 146 122 146 C 150 146 184 108 282 100"
          fill="none"
          stroke="#2563EB"
          strokeWidth="2.5"
        />
        <circle cx="90" cy="98" r="3.5" fill="#059669" />
        <circle cx="122" cy="146" r="4" fill="#DC2626" />
        <line x1="122" y1="98" x2="122" y2="146" stroke="#DC2626" strokeDasharray="3 3" strokeWidth="1.4" />
        <text x="84" y="90" fontSize="9.5" fontWeight="700" fill="#059669">σ = 1.0 Å</text>
        <text x="126" y="164" fontSize="9.5" fontWeight="700" fill="#DC2626">r_min = ? (F = 0)</text>
        <text x="160" y="138" fontSize="9" fontWeight="700" fill="#1E40AF">U_min = −ε</text>
      </>
    );
  }

  if (diagram.kind === 'md-pbc-min-image-q') {
    return (
      <>
        <text x="160" y="20" fontSize="10.5" fontWeight="700" fill="#0F172A" textAnchor="middle">
          Minimum Image Convention in Square Box L = 12σ
        </text>
        <rect x="64" y="38" width="192" height="114" fill="#EFF6FF" stroke="#2563EB" strokeWidth="2" />
        <line x1="80" y1="108" x2="240" y2="108" stroke="#94A3B8" strokeDasharray="4 3" strokeWidth="1.5" />
        <circle cx="80" cy="108" r="6" fill="#2563EB" />
        <circle cx="240" cy="108" r="6" fill="#DC2626" />
        <text x="80" y="96" fontSize="9.5" fontWeight="700" fill="#1E40AF" textAnchor="middle">A (1σ, 2σ)</text>
        <text x="234" y="96" fontSize="9.5" fontWeight="700" fill="#DC2626" textAnchor="middle">B (11σ, 2σ)</text>
        <text x="160" y="126" fontSize="9" fill="#475569" textAnchor="middle">Raw Δx = 10σ</text>
        <text x="160" y="172" fontSize="9.5" fontWeight="700" fill="#059669" textAnchor="middle">
          Wrap across periodic boundary L = 12σ → d_MIC = ?
        </text>
      </>
    );
  }

  return (
    <>
      <text x="160" y="20" fontSize="10.5" fontWeight="700" fill="#0F172A" textAnchor="middle">
        2D Mean-Square Displacement Linear Diffusive Regime
      </text>
      <line x1="44" y1="154" x2="294" y2="154" stroke="#64748B" strokeWidth="1.5" />
      <line x1="44" y1="34" x2="44" y2="154" stroke="#64748B" strokeWidth="1.5" />
      <path d="M 44 154 Q 72 148 112 124 L 270 50" fill="none" stroke="#2563EB" strokeWidth="2.6" />
      <circle cx="112" cy="124" r="4" fill="#DC2626" />
      <circle cx="270" cy="50" r="4" fill="#DC2626" />
      <text x="116" y="138" fontSize="9" fontWeight="700" fill="#DC2626">(t=4τ, 2.4σ²)</text>
      <text x="228" y="44" fontSize="9" fontWeight="700" fill="#DC2626">(t=14τ, 8.4σ²)</text>
      <text x="190" y="106" fontSize="9.5" fontWeight="700" fill="#1E40AF">slope = 4D*</text>
    </>
  );
}
