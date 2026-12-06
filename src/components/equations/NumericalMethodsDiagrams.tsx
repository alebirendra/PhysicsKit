import type { PracticeQuestion, TopicDiagramSpec } from '../../types/physics';

export const NUMERICAL_METHODS_DIAGRAM_KINDS = new Set<string>([
  'nm-numerical-eom',
  'nm-ivp',
  'nm-euler-method',
  'nm-modified-euler',
  'nm-runge-kutta',
  'nm-rk4',
  'nm-adaptive-stepping',
  'nm-oscillators',
  'nm-central-force',
  'nm-rigid-body',
  'nm-symplectic',
  'nm-verlet-algorithms',
  'nm-energy-errors',
  'nm-stability-convergence',
  'nm-chaos-sensitivity',
  'nm-computational-vis',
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

export function NumericalMethodsTopicSvgContent({
  kind,
  w,
}: {
  kind: TopicDiagramSpec['kind'];
  w: number;
  h: number;
}) {
  if (kind === 'nm-numerical-eom') {
    return (
      <>
        <text x={w / 2} y="20" fontSize="11" fontWeight="700" fill="#0F172A" textAnchor="middle">
          State-Space Reduction: m q̈ = F(q, v, t) → First-Order Mesh Stepping
        </text>
        <rect x="24" y="42" width="126" height="118" rx="8" fill="#EFF6FF" stroke="#2563EB" strokeWidth="1.5" />
        <text x="87" y="64" fontSize="10" fontWeight="700" fill="#1E40AF" textAnchor="middle">2nd-Order ODE</text>
        <text x="87" y="92" fontSize="11" fontWeight="700" fill="#0F172A" textAnchor="middle">q̈ = F(q, q̇)/m</text>
        <text x="87" y="118" fontSize="10" fontWeight="600" fill="#334155" textAnchor="middle">y = (q, v)ᵀ</text>
        <text x="87" y="140" fontSize="9.5" fill="#1D4ED8" textAnchor="middle">ẏ = (v, a(q, v))</text>

        <Arrow x1={154} y1={101} x2={182} y2={101} color="#059669" id="nm-eom-arr" />

        <rect x="186" y="42" width="150" height="118" rx="8" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="1.5" />
        <text x="261" y="60" fontSize="9.5" fontWeight="700" fill="#047857" textAnchor="middle">Discrete Time Mesh</text>
        <path d="M 200 132 Q 250 116 320 74" fill="none" stroke="#CBD5E1" strokeWidth="2" strokeDasharray="4 3" />
        <polyline points="200,132 238,122 278,104 318,76" fill="none" stroke="#2563EB" strokeWidth="2.3" />
        {[
          [200, 132, 't₀'],
          [238, 122, 't₁'],
          [278, 104, 't₂'],
          [318, 76, 't₃'],
        ].map(([cx, cy, lbl]) => (
          <g key={String(lbl)}>
            <circle cx={Number(cx)} cy={Number(cy)} r="4" fill="#DC2626" />
            <text x={Number(cx)} y={Number(cy) + 15} fontSize="8.5" fontWeight="700" fill="#334155" textAnchor="middle">
              {lbl}
            </text>
          </g>
        ))}
        <text x="261" y="178" fontSize="9.5" fontWeight="600" fill="#475569" textAnchor="middle">
          Uniform mesh steps Δt advance (qₙ, vₙ)
        </text>
      </>
    );
  }

  if (kind === 'nm-ivp') {
    return (
      <>
        <text x={w / 2} y="20" fontSize="11" fontWeight="700" fill="#0F172A" textAnchor="middle">
          Picard–Lindelöf Uniqueness: Non-Crossing Phase Orbits
        </text>
        <line x1="48" y1="108" x2="320" y2="108" stroke="#94A3B8" strokeWidth="1.5" />
        <line x1="184" y1="34" x2="184" y2="180" stroke="#94A3B8" strokeWidth="1.5" />
        <ellipse cx="184" cy="108" rx="46" ry="30" fill="none" stroke="#2563EB" strokeWidth="2.2" />
        <ellipse cx="184" cy="108" rx="82" ry="52" fill="none" stroke="#059669" strokeWidth="2.2" />
        <ellipse cx="184" cy="108" rx="116" ry="70" fill="none" stroke="#7C3AED" strokeWidth="2" strokeDasharray="5 3" />
        <circle cx="230" cy="108" r="4.5" fill="#2563EB" />
        <circle cx="266" cy="108" r="4.5" fill="#059669" />
        <text x="242" y="99" fontSize="8.5" fontWeight="700" fill="#1E40AF">y₀⁽¹⁾</text>
        <text x="278" y="99" fontSize="8.5" fontWeight="700" fill="#047857">y₀⁽²⁾</text>
        <Arrow x1={184} y1={56} x2={206} y2={58} color="#059669" id="nm-ivp-arr" />
        <text x="326" y="112" fontSize="10" fontWeight="700" fill="#334155">q</text>
        <text x="192" y="42" fontSize="10" fontWeight="700" fill="#334155">p</text>
        <text x={w / 2} y="196" fontSize="9.5" fontWeight="600" fill="#475569" textAnchor="middle">
          Lipschitz f(q, p) ⇒ unique tangent at each state (trajectories never cross)
        </text>
      </>
    );
  }

  if (kind === 'nm-euler-method') {
    return (
      <>
        <text x={w / 2} y="20" fontSize="11" fontWeight="700" fill="#0F172A" textAnchor="middle">
          Explicit Euler Outward Spiral on Constant-Energy Orbit
        </text>
        <circle cx="155" cy="112" r="44" fill="none" stroke="#059669" strokeWidth="2.2" strokeDasharray="5 3" />
        <circle cx="155" cy="112" r="3" fill="#475569" />
        <polyline
          points="199,112 199,78 164,46 106,54 78,108 104,166 178,176 232,126"
          fill="none"
          stroke="#DC2626"
          strokeWidth="2.4"
        />
        <circle cx="199" cy="112" r="4.5" fill="#059669" />
        <circle cx="232" cy="126" r="4.5" fill="#DC2626" />
        <text x="206" y="110" fontSize="9" fontWeight="700" fill="#059669">(q₀, p₀)</text>
        <text x="242" y="132" fontSize="9.5" fontWeight="700" fill="#DC2626">Euler Spiral</text>
        <rect x="234" y="42" width="110" height="58" rx="6" fill="#FEF2F2" stroke="#FCA5A5" />
        <text x="289" y="60" fontSize="9" fontWeight="700" fill="#991B1B" textAnchor="middle">Energy Inflation</text>
        <text x="289" y="77" fontSize="9.5" fontWeight="700" fill="#DC2626" textAnchor="middle">Eₙ₊₁ = (1+ω²h²)Eₙ</text>
        <text x="289" y="92" fontSize="8.5" fill="#7F1D1D" textAnchor="middle">Global err O(Δt)</text>
      </>
    );
  }

  if (kind === 'nm-modified-euler') {
    return (
      <>
        <text x={w / 2} y="20" fontSize="11" fontWeight="700" fill="#0F172A" textAnchor="middle">
          Modified Euler (Heun): Averaging Initial k₁ &amp; Predicted k₂
        </text>
        <line x1="48" y1="164" x2="318" y2="164" stroke="#64748B" strokeWidth="1.5" />
        <line x1="48" y1="36" x2="48" y2="164" stroke="#64748B" strokeWidth="1.5" />
        <path d="M 76 142 Q 186 126 286 58" fill="none" stroke="#0F172A" strokeWidth="2.4" />
        <line x1="76" y1="142" x2="286" y2="112" stroke="#94A3B8" strokeWidth="2" strokeDasharray="5 4" />
        <Arrow x1={76} y1={142} x2={150} y2={132} color="#D97706" strokeWidth={2.3} id="nm-me-k1" />
        <Arrow x1={286} y1={112} x2={326} y2={70} color="#059669" strokeWidth={2.3} id="nm-me-k2" />
        <line x1="76" y1="142" x2="286" y2="62" stroke="#2563EB" strokeWidth="2.5" />
        <circle cx="76" cy="142" r="4.5" fill="#0F172A" />
        <circle cx="286" cy="112" r="4.5" fill="#94A3B8" />
        <circle cx="286" cy="62" r="4.5" fill="#2563EB" />
        <text x="112" y="150" fontSize="9.5" fontWeight="700" fill="#B45309">k₁ (Euler trial)</text>
        <text x="278" y="128" fontSize="9" fontWeight="700" fill="#64748B">ỹₙ₊₁</text>
        <text x="304" y="64" fontSize="9.5" fontWeight="700" fill="#047857">k₂</text>
        <text x="166" y="88" fontSize="10" fontWeight="700" fill="#1D4ED8">½(k₁+k₂) chord</text>
        <text x="76" y="178" fontSize="9.5" fill="#334155" textAnchor="middle">tₙ</text>
        <text x="286" y="178" fontSize="9.5" fill="#334155" textAnchor="middle">tₙ + Δt</text>
      </>
    );
  }

  if (kind === 'nm-runge-kutta') {
    return (
      <>
        <text x={w / 2} y="20" fontSize="11" fontWeight="700" fill="#0F172A" textAnchor="middle">
          Butcher Tableau Structure for s-Stage Runge–Kutta
        </text>
        <rect x="44" y="38" width="272" height="134" rx="8" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.5" />
        <line x1="112" y1="48" x2="112" y2="162" stroke="#334155" strokeWidth="2" />
        <line x1="56" y1="132" x2="304" y2="132" stroke="#334155" strokeWidth="2" />
        <text x="82" y="72" fontSize="10.5" fontWeight="700" fill="#2563EB" textAnchor="middle">c₁ = 0</text>
        <text x="82" y="95" fontSize="10.5" fontWeight="700" fill="#2563EB" textAnchor="middle">c₂ = ½</text>
        <text x="82" y="118" fontSize="10.5" fontWeight="700" fill="#2563EB" textAnchor="middle">c₃ = ½</text>
        <text x="210" y="76" fontSize="10.5" fontWeight="700" fill="#059669" textAnchor="middle">
          Lower-Triangular Stage Matrix aᵢⱼ
        </text>
        <text x="210" y="102" fontSize="10" fill="#334155" textAnchor="middle">
          kᵢ = f(tₙ + cᵢh, yₙ + h ∑ aᵢⱼ kⱼ)
        </text>
        <text x="82" y="152" fontSize="10" fontWeight="700" fill="#7C3AED" textAnchor="middle">Weights</text>
        <text x="210" y="152" fontSize="10.5" fontWeight="700" fill="#7C3AED" textAnchor="middle">
          b₁, b₂, …, bₛ  (∑ bᵢ = 1)
        </text>
        <text x={w / 2} y="192" fontSize="9.5" fontWeight="600" fill="#475569" textAnchor="middle">
          Stages replace analytic Taylor derivatives via weighted force probes
        </text>
      </>
    );
  }

  if (kind === 'nm-rk4') {
    return (
      <>
        <text x={w / 2} y="20" fontSize="11" fontWeight="700" fill="#0F172A" textAnchor="middle">
          Classic RK4: Simpson-Weighted Probes k₁ + 2k₂ + 2k₃ + k₄
        </text>
        <line x1="44" y1="158" x2="322" y2="158" stroke="#64748B" strokeWidth="1.5" />
        <path d="M 60 136 C 145 128 215 92 300 48" fill="none" stroke="#0F172A" strokeWidth="2.5" />
        <line x1="180" y1="36" x2="180" y2="158" stroke="#CBD5E1" strokeWidth="1.5" strokeDasharray="4 3" />
        <line x1="300" y1="36" x2="300" y2="158" stroke="#CBD5E1" strokeWidth="1.5" strokeDasharray="4 3" />
        <Arrow x1={60} y1={136} x2={108} y2={130} color="#2563EB" strokeWidth={2.4} id="nm-rk4-1" />
        <Arrow x1={180} y1={108} x2={228} y2={90} color="#059669" strokeWidth={2.4} id="nm-rk4-2" />
        <Arrow x1={180} y1={96} x2={228} y2={74} color="#D97706" strokeWidth={2.4} id="nm-rk4-3" />
        <Arrow x1={300} y1={48} x2={336} y2={28} color="#DC2626" strokeWidth={2.4} id="nm-rk4-4" />
        <circle cx="60" cy="136" r="4" fill="#2563EB" />
        <circle cx="180" cy="108" r="4" fill="#059669" />
        <circle cx="180" cy="96" r="4" fill="#D97706" />
        <circle cx="300" cy="48" r="4.5" fill="#DC2626" />
        <text x="66" y="122" fontSize="9.5" fontWeight="700" fill="#2563EB">k₁ (w=1)</text>
        <text x="150" y="124" fontSize="9.5" fontWeight="700" fill="#059669">k₂ (w=2)</text>
        <text x="150" y="82" fontSize="9.5" fontWeight="700" fill="#D97706">k₃ (w=2)</text>
        <text x="272" y="40" fontSize="9.5" fontWeight="700" fill="#DC2626">k₄ (w=1)</text>
        <text x="60" y="174" fontSize="9.5" fill="#334155" textAnchor="middle">tₙ</text>
        <text x="180" y="174" fontSize="9.5" fill="#334155" textAnchor="middle">tₙ + h/2</text>
        <text x="300" y="174" fontSize="9.5" fill="#334155" textAnchor="middle">tₙ + h</text>
      </>
    );
  }

  if (kind === 'nm-adaptive-stepping') {
    const dots = [
      [40, 126], [84, 122], [126, 112], [150, 96], [164, 72], [174, 48],
      [184, 48], [194, 72], [208, 96], [232, 112], [274, 122], [318, 126],
    ];
    return (
      <>
        <text x={w / 2} y="20" fontSize="11" fontWeight="700" fill="#0F172A" textAnchor="middle">
          Adaptive Mesh: Tiny Δt Near Acceleration Spikes, Large Δt Elsewhere
        </text>
        <line x1="28" y1="142" x2="332" y2="142" stroke="#64748B" strokeWidth="1.5" />
        <polyline
          points={dots.map(([x, y]) => `${x},${y}`).join(' ')}
          fill="none"
          stroke="#2563EB"
          strokeWidth="2.2"
        />
        {dots.map(([x, y], idx) => (
          <g key={idx}>
            <line x1={x} y1={y} x2={x} y2="142" stroke="#CBD5E1" strokeWidth="1" />
            <circle cx={x} cy={y} r="3.4" fill={Math.abs(x - 179) < 35 ? '#DC2626' : '#059669'} />
          </g>
        ))}
        <rect x="134" y="150" width="90" height="22" rx="4" fill="#FEF2F2" stroke="#FCA5A5" />
        <text x="179" y="165" fontSize="8.5" fontWeight="700" fill="#DC2626" textAnchor="middle">
          Dense tiny Δt
        </text>
        <text x="72" y="165" fontSize="8.5" fontWeight="700" fill="#047857" textAnchor="middle">Large Δt</text>
        <text x="286" y="165" fontSize="8.5" fontWeight="700" fill="#047857" textAnchor="middle">Large Δt</text>
      </>
    );
  }

  if (kind === 'nm-oscillators') {
    return (
      <>
        <text x={w / 2} y="20" fontSize="11" fontWeight="700" fill="#0F172A" textAnchor="middle">
          Nonlinear Duffing Oscillator Phase Errors &amp; Adaptive Tracking
        </text>
        <line x1="34" y1="108" x2="328" y2="108" stroke="#94A3B8" strokeWidth="1.2" />
        <path
          d="M 38 108 Q 74 44 108 108 T 178 108 T 248 108 T 318 108"
          fill="none"
          stroke="#2563EB"
          strokeWidth="2.4"
        />
        <path
          d="M 38 108 Q 76 54 114 108 T 192 108 T 272 108"
          fill="none"
          stroke="#DC2626"
          strokeWidth="2"
          strokeDasharray="5 3"
        />
        <circle cx="74" cy="76" r="4" fill="#2563EB" />
        <circle cx="143" cy="140" r="4" fill="#2563EB" />
        <circle cx="213" cy="76" r="4" fill="#2563EB" />
        <text x="90" y="54" fontSize="9.5" fontWeight="700" fill="#1D4ED8">Exact / Adaptive</text>
        <text x="206" y="162" fontSize="9.5" fontWeight="700" fill="#DC2626">Coarse Fixed-Step Phase Lag Δφ</text>
        <text x={w / 2} y="192" fontSize="9.5" fill="#475569" textAnchor="middle">
          Stiff turning points ω_eff = √(1 + 3μx²) demand fine Δt near |x_max|
        </text>
      </>
    );
  }

  if (kind === 'nm-central-force') {
    return (
      <>
        <text x={w / 2} y="20" fontSize="11" fontWeight="700" fill="#0F172A" textAnchor="middle">
          Kepler Orbit: Closed Verlet Ellipse vs. Spiraling Euler
        </text>
        <circle cx="150" cy="108" r="7" fill="#D97706" />
        <text x="150" y="126" fontSize="9" fontWeight="700" fill="#B45309" textAnchor="middle">Star M</text>
        <ellipse cx="186" cy="108" rx="84" ry="52" fill="none" stroke="#059669" strokeWidth="2.4" />
        <path
          d="M 102 108 C 102 52 270 46 276 108 C 282 172 104 180 94 112 C 86 38 290 34 304 108"
          fill="none"
          stroke="#DC2626"
          strokeWidth="1.9"
          strokeDasharray="5 3"
        />
        <circle cx="102" cy="108" r="4" fill="#059669" />
        <text x="64" y="102" fontSize="9" fontWeight="700" fill="#047857">Perihelion rₚ</text>
        <text x="274" y="56" fontSize="9.5" fontWeight="700" fill="#059669">Symplectic Verlet (Closed)</text>
        <text x="260" y="166" fontSize="9.5" fontWeight="700" fill="#DC2626">Explicit Euler Drift</text>
      </>
    );
  }

  if (kind === 'nm-rigid-body') {
    return (
      <>
        <text x={w / 2} y="20" fontSize="11" fontWeight="700" fill="#0F172A" textAnchor="middle">
          Rigid-Body Polhode on Energy Ellipsoid &amp; Quaternion SO(3)
        </text>
        <ellipse cx="145" cy="112" rx="82" ry="56" fill="#EFF6FF" stroke="#2563EB" strokeWidth="2" />
        <ellipse cx="145" cy="112" rx="54" ry="20" fill="none" stroke="#059669" strokeWidth="2.2" />
        <ellipse cx="145" cy="112" rx="22" ry="44" fill="none" stroke="#DC2626" strokeWidth="2" strokeDasharray="4 3" />
        <Arrow x1={145} y1={112} x2={145} y2={42} color="#7C3AED" strokeWidth={2.5} id="nm-rb-l" />
        <text x="154" y="50" fontSize="9.5" fontWeight="700" fill="#7C3AED">L (conserved)</text>
        <rect x="242" y="56" width="100" height="96" rx="8" fill="#F8FAFC" stroke="#CBD5E1" />
        <text x="292" y="76" fontSize="9.5" fontWeight="700" fill="#0F172A" textAnchor="middle">Unit Quaternion</text>
        <text x="292" y="98" fontSize="9.5" fontWeight="700" fill="#2563EB" textAnchor="middle">q̇ = ½ Ω(ω) q</text>
        <text x="292" y="118" fontSize="9" fontWeight="700" fill="#059669" textAnchor="middle">‖q‖ = 1</text>
        <text x="292" y="138" fontSize="8.5" fill="#475569" textAnchor="middle">No gimbal lock</text>
      </>
    );
  }

  if (kind === 'nm-symplectic') {
    return (
      <>
        <text x={w / 2} y="20" fontSize="11" fontWeight="700" fill="#0F172A" textAnchor="middle">
          Long-Horizon Energy Drift: Bounded Symplectic vs. Secular RK4
        </text>
        <line x1="46" y1="108" x2="326" y2="108" stroke="#64748B" strokeWidth="1.5" />
        <line x1="46" y1="36" x2="46" y2="174" stroke="#64748B" strokeWidth="1.5" />
        <path
          d="M 46 108 Q 66 94 86 108 T 126 108 T 166 108 T 206 108 T 246 108 T 286 108 T 326 108"
          fill="none"
          stroke="#059669"
          strokeWidth="2.4"
        />
        <line x1="46" y1="108" x2="322" y2="152" stroke="#D97706" strokeWidth="2.2" />
        <path d="M 46 108 Q 160 102 250 42" fill="none" stroke="#DC2626" strokeWidth="2.2" strokeDasharray="5 3" />
        <text x="218" y="48" fontSize="9.5" fontWeight="700" fill="#DC2626">Euler +ΔE blowup</text>
        <text x="234" y="96" fontSize="9.5" fontWeight="700" fill="#059669">Verlet (Bounded)</text>
        <text x="228" y="164" fontSize="9.5" fontWeight="700" fill="#B45309">RK4 secular drift</text>
        <text x="20" y="46" fontSize="9" fontWeight="700" fill="#334155">ΔE/E₀</text>
      </>
    );
  }

  if (kind === 'nm-verlet-algorithms') {
    return (
      <>
        <text x={w / 2} y="20" fontSize="11" fontWeight="700" fill="#0F172A" textAnchor="middle">
          Kick–Drift–Kick Symmetry of Velocity-Verlet
        </text>
        <rect x="26" y="54" width="90" height="72" rx="8" fill="#EFF6FF" stroke="#2563EB" strokeWidth="1.6" />
        <text x="71" y="76" fontSize="9.5" fontWeight="700" fill="#1E40AF" textAnchor="middle">1. Half-Kick</text>
        <text x="71" y="98" fontSize="9" fill="#0F172A" textAnchor="middle">vₙ₊½ = vₙ + ½aₙh</text>
        <text x="71" y="114" fontSize="8.5" fill="#64748B" textAnchor="middle">t → t + h/2</text>

        <Arrow x1={120} y1={90} x2={134} y2={90} color="#334155" id="nm-va-1" />

        <rect x="136" y="54" width="88" height="72" rx="8" fill="#ECFDF5" stroke="#059669" strokeWidth="1.6" />
        <text x="180" y="76" fontSize="9.5" fontWeight="700" fill="#065F46" textAnchor="middle">2. Full Drift</text>
        <text x="180" y="98" fontSize="9" fill="#0F172A" textAnchor="middle">qₙ₊₁ = qₙ + vₙ₊½h</text>
        <text x="180" y="114" fontSize="8.5" fill="#64748B" textAnchor="middle">1 force eval aₙ₊₁</text>

        <Arrow x1={228} y1={90} x2={242} y2={90} color="#334155" id="nm-va-2" />

        <rect x="244" y="54" width="90" height="72" rx="8" fill="#EFF6FF" stroke="#2563EB" strokeWidth="1.6" />
        <text x="289" y="76" fontSize="9.5" fontWeight="700" fill="#1E40AF" textAnchor="middle">3. Half-Kick</text>
        <text x="289" y="98" fontSize="9" fill="#0F172A" textAnchor="middle">vₙ₊₁ = vₙ₊½ + ½aₙ₊₁h</text>
        <text x="289" y="114" fontSize="8.5" fill="#64748B" textAnchor="middle">Time-reversible</text>

        <text x={w / 2} y="162" fontSize="10" fontWeight="700" fill="#047857" textAnchor="middle">
          Synchronous (qₙ₊₁, vₙ₊₁) · Symplectic det(M) = 1 · Order O(Δt²)
        </text>
      </>
    );
  }

  if (kind === 'nm-energy-errors') {
    return (
      <>
        <text x={w / 2} y="20" fontSize="11" fontWeight="700" fill="#0F172A" textAnchor="middle">
          Total Numerical Error: Truncation O(hᵖ) vs. Roundoff O(ε/h)
        </text>
        <line x1="48" y1="164" x2="322" y2="164" stroke="#64748B" strokeWidth="1.5" />
        <line x1="48" y1="36" x2="48" y2="164" stroke="#64748B" strokeWidth="1.5" />
        <line x1="60" y1="48" x2="210" y2="156" stroke="#DC2626" strokeWidth="1.8" strokeDasharray="4 3" />
        <line x1="150" y1="156" x2="310" y2="44" stroke="#2563EB" strokeWidth="1.8" strokeDasharray="4 3" />
        <path d="M 60 50 Q 178 158 310 46" fill="none" stroke="#0F172A" strokeWidth="2.8" />
        <circle cx="180" cy="134" r="4.5" fill="#059669" />
        <text x="180" y="152" fontSize="9.5" fontWeight="700" fill="#047857" textAnchor="middle">Optimal h*</text>
        <text x="96" y="48" fontSize="9" fontWeight="700" fill="#DC2626">Roundoff ∝ ε/h</text>
        <text x="242" y="48" fontSize="9" fontWeight="700" fill="#1D4ED8">Truncation ∝ hᵖ</text>
        <text x="296" y="178" fontSize="9.5" fill="#334155">log h</text>
        <text x="20" y="48" fontSize="9.5" fill="#334155">log ε</text>
      </>
    );
  }

  if (kind === 'nm-stability-convergence') {
    return (
      <>
        <text x={w / 2} y="20" fontSize="11" fontWeight="700" fill="#0F172A" textAnchor="middle">
          Dahlquist Stability Regions |R(z)| ≤ 1 in Complex z = λΔt Plane
        </text>
        <line x1="46" y1="110" x2="320" y2="110" stroke="#94A3B8" strokeWidth="1.5" />
        <line x1="254" y1="32" x2="254" y2="186" stroke="#334155" strokeWidth="1.8" />
        <ellipse cx="188" cy="110" rx="68" ry="68" fill="#EFF6FF" fillOpacity="0.65" stroke="#2563EB" strokeWidth="2" />
        <circle cx="220" cy="110" r="34" fill="#FEE2E2" fillOpacity="0.8" stroke="#DC2626" strokeWidth="2" />
        <text x="220" y="106" fontSize="9" fontWeight="700" fill="#991B1B" textAnchor="middle">Euler</text>
        <text x="220" y="120" fontSize="8.5" fill="#DC2626" textAnchor="middle">|1+z|≤1</text>
        <text x="148" y="84" fontSize="9.5" fontWeight="700" fill="#1D4ED8" textAnchor="middle">RK4 Region</text>
        <text x="262" y="48" fontSize="9" fontWeight="700" fill="#059669">Im(z) = iω₀h</text>
        <text x="304" y="124" fontSize="9" fontWeight="700" fill="#334155">Re(z)</text>
      </>
    );
  }

  if (kind === 'nm-chaos-sensitivity') {
    return (
      <>
        <text x={w / 2} y="20" fontSize="11" fontWeight="700" fill="#0F172A" textAnchor="middle">
          Chaotic Twin Divergence: δ(t) ≈ δ₀ exp(λ₁ t) &amp; Predictability Horizon tₚ
        </text>
        <line x1="46" y1="160" x2="324" y2="160" stroke="#64748B" strokeWidth="1.5" />
        <line x1="46" y1="36" x2="46" y2="160" stroke="#64748B" strokeWidth="1.5" />
        <line x1="46" y1="64" x2="320" y2="64" stroke="#94A3B8" strokeWidth="1.4" strokeDasharray="4 4" />
        <path
          d="M 48 148 L 128 144 C 165 138 192 104 218 68 L 316 66"
          fill="none"
          stroke="#DC2626"
          strokeWidth="2.5"
        />
        <line x1="214" y1="38" x2="214" y2="160" stroke="#059669" strokeWidth="1.8" strokeDasharray="4 3" />
        <circle cx="214" cy="64" r="4.5" fill="#059669" />
        <text x="214" y="176" fontSize="9.5" fontWeight="700" fill="#047857" textAnchor="middle">Horizon tₚ</text>
        <text x="128" y="56" fontSize="9" fontWeight="700" fill="#475569">Saturation Δ_macro</text>
        <text x="128" y="132" fontSize="9.5" fontWeight="700" fill="#DC2626">exp(λ₁ t) growth</text>
      </>
    );
  }

  // nm-computational-vis
  return (
    <>
      <text x={w / 2} y="20" fontSize="11" fontWeight="700" fill="#0F172A" textAnchor="middle">
        Log–Log Convergence Diagnostic Slopes Validating Solver Order p
      </text>
      <line x1="50" y1="164" x2="322" y2="164" stroke="#64748B" strokeWidth="1.5" />
      <line x1="50" y1="36" x2="50" y2="164" stroke="#64748B" strokeWidth="1.5" />
      <line x1="80" y1="74" x2="292" y2="48" stroke="#DC2626" strokeWidth="2.4" />
      <line x1="80" y1="112" x2="292" y2="62" stroke="#D97706" strokeWidth="2.4" />
      <line x1="80" y1="156" x2="292" y2="80" stroke="#059669" strokeWidth="2.6" />
      <text x="180" y="52" fontSize="9.5" fontWeight="700" fill="#DC2626">Euler (slope 1)</text>
      <text x="176" y="84" fontSize="9.5" fontWeight="700" fill="#B45309">RK2 / Verlet (slope 2)</text>
      <text x="184" y="136" fontSize="9.5" fontWeight="700" fill="#047857">RK4 (slope 4)</text>
      <text x="288" y="178" fontSize="9.5" fill="#334155">log Δt</text>
      <text x="20" y="48" fontSize="9.5" fill="#334155">log ε</text>
    </>
  );
}

export function NumericalMethodsPracticeSvgContent({
  diagram,
}: {
  diagram: Extract<NonNullable<PracticeQuestion['diagram']>, { title: string }>;
}) {
  if (diagram.kind === 'nm-euler-rk4-step-q') {
    return (
      <>
        <line x1="44" y1="156" x2="296" y2="156" stroke="#64748B" strokeWidth="1.5" />
        <line x1="44" y1="26" x2="44" y2="156" stroke="#64748B" strokeWidth="1.5" />
        <line x1="90" y1="126" x2="238" y2="54" stroke="#059669" strokeWidth="2.6" />
        <circle cx="90" cy="126" r="4.5" fill="#059669" />
        <circle cx="238" cy="54" r="4.5" fill="#059669" />
        <line x1="90" y1="126" x2="90" y2="156" stroke="#CBD5E1" strokeDasharray="4 3" />
        <line x1="238" y1="54" x2="238" y2="156" stroke="#CBD5E1" strokeDasharray="4 3" />
        <text x="90" y="172" fontSize="9.5" fontWeight="700" fill="#334155" textAnchor="middle">Δt = 0.1 s</text>
        <text x="238" y="172" fontSize="9.5" fontWeight="700" fill="#334155" textAnchor="middle">Δt = 0.2 s</text>
        <text x="238" y="44" fontSize="9.5" fontWeight="700" fill="#047857" textAnchor="middle">64×10⁻⁶ m</text>
        <text x="90" y="114" fontSize="9.5" fontWeight="700" fill="#DC2626" textAnchor="middle">ε₂ = ?</text>
        <text x="165" y="102" fontSize="9.5" fontWeight="700" fill="#059669" textAnchor="middle">RK4 slope = 4</text>
      </>
    );
  }

  if (diagram.kind === 'nm-verlet-symplectic-q') {
    return (
      <>
        <text x="160" y="20" fontSize="10" fontWeight="700" fill="#0F172A" textAnchor="middle">
          Symplectic Phase Area Conservation MᵀJM = J
        </text>
        <rect x="44" y="64" width="66" height="54" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2" />
        <text x="77" y="95" fontSize="9.5" fontWeight="700" fill="#1E40AF" textAnchor="middle">A₀ = 2.50</text>
        <Arrow x1={122} y1={91} x2={170} y2={91} color="#059669" id="nm-pq-v" />
        <text x="146" y="82" fontSize="8.5" fontWeight="700" fill="#047857" textAnchor="middle">10⁴ cycles</text>
        <polygon points="184,126 248,126 284,60 220,60" fill="#D1FAE5" stroke="#059669" strokeWidth="2" />
        <text x="234" y="96" fontSize="9" fontWeight="700" fill="#065F46" textAnchor="middle">A = 2.50</text>
        <text x="160" y="164" fontSize="9.5" fontWeight="700" fill="#334155" textAnchor="middle">
          Phase area = det(M)·A₀  ⇒  det(M) = ?
        </text>
      </>
    );
  }

  // nm-stability-region-q
  return (
    <>
      <line x1="28" y1="98" x2="296" y2="98" stroke="#94A3B8" strokeWidth="1.4" />
      <line x1="226" y1="26" x2="226" y2="170" stroke="#334155" strokeWidth="1.6" />
      <circle cx="174" cy="98" r="52" fill="#FEE2E2" fillOpacity="0.7" stroke="#DC2626" strokeWidth="2.2" />
      <circle cx="122" cy="98" r="4" fill="#DC2626" />
      <circle cx="226" cy="98" r="4" fill="#0F172A" />
      <text x="122" y="86" fontSize="9.5" fontWeight="700" fill="#991B1B" textAnchor="middle">z = −2</text>
      <text x="236" y="90" fontSize="9.5" fontWeight="700" fill="#0F172A">0</text>
      <text x="174" y="162" fontSize="9" fontWeight="700" fill="#DC2626" textAnchor="middle">
        Real interval −2 ≤ −γΔt ≤ 0  (γ = 25 s⁻¹)
      </text>
    </>
  );
}
