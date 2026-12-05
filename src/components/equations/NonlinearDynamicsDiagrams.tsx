import type { PracticeQuestion, TopicDiagramSpec } from '../../types/physics';

export const NONLINEAR_DYNAMICS_DIAGRAM_KINDS = new Set<string>([
  'nd-linear-nonlinear',
  'nd-nonlinear-eom',
  'nd-equilibrium-points',
  'nd-stability-analysis',
  'nd-jacobian-linearization',
  'nd-phase-space',
  'nd-phase-portraits',
  'nd-limit-cycles',
  'nd-bifurcations-overview',
  'nd-saddle-node',
  'nd-pitchfork-bifurcation',
  'nd-hopf-bifurcation',
  'nd-poincare-maps',
  'nd-strange-attractors',
  'nd-deterministic-chaos',
  'nd-sensitive-dependence',
  'nd-lyapunov-exponents',
  'nd-logistic-map',
  'nd-driven-damped-pendulum',
  'nd-double-pendulum',
  'nd-hamiltonian-chaos',
  'nd-kam-theory',
]);

export function NonlinearDynamicsTopicSvgContent({ kind }: { kind: TopicDiagramSpec['kind'] }) {
  switch (kind) {
    case 'nd-linear-nonlinear':
      return (
        <>
          <text x="16" y="22" fontSize="11" fontWeight="700" fill="#0F172A">
            Superposition Failure in Nonlinear Laws
          </text>
          <rect x="20" y="36" width="145" height="148" rx="8" fill="#EFF6FF" stroke="#93C5FD" />
          <text x="92" y="54" fontSize="10" fontWeight="700" fill="#1D4ED8" textAnchor="middle">
            Linear: L(x₁ + x₂) = Lx₁ + Lx₂
          </text>
          <line x1="34" y1="158" x2="152" y2="68" stroke="#2563EB" strokeWidth="2.5" />
          <text x="92" y="174" fontSize="9.5" fill="#1E40AF" textAnchor="middle">
            Frequency independent of A
          </text>

          <rect x="192" y="36" width="148" height="148" rx="8" fill="#FEF2F2" stroke="#FCA5A5" />
          <text x="266" y="54" fontSize="10" fontWeight="700" fill="#B91C1C" textAnchor="middle">
            Nonlinear: f(x₁ + x₂) ≠ fx₁ + fx₂
          </text>
          <path d="M 206 160 Q 260 154 324 68" fill="none" stroke="#DC2626" strokeWidth="2.6" />
          <text x="266" y="174" fontSize="9.5" fill="#991B1B" textAnchor="middle">
            Harmonics &amp; mode mixing
          </text>
        </>
      );

    case 'nd-nonlinear-eom':
      return (
        <>
          <text x="16" y="22" fontSize="11" fontWeight="700" fill="#0F172A">
            Nonlinear Restoring Force &amp; Asymmetric Potential
          </text>
          <line x1="36" y1="168" x2="328" y2="168" stroke="#64748B" strokeWidth="1.5" />
          <line x1="180" y1="36" x2="180" y2="184" stroke="#64748B" strokeWidth="1.5" />
          {/* Harmonic reference */}
          <path d="M 86 58 Q 180 218 274 58" fill="none" stroke="#94A3B8" strokeWidth="1.8" strokeDasharray="5 4" />
          {/* Double-well Duffing potential */}
          <path
            d="M 64 46 C 96 176 130 162 180 112 C 230 162 264 176 296 46"
            fill="none"
            stroke="#2563EB"
            strokeWidth="2.8"
          />
          <circle cx="118" cy="147" r="4" fill="#059669" />
          <circle cx="242" cy="147" r="4" fill="#059669" />
          <circle cx="180" cy="112" r="4" fill="#DC2626" />
          <text x="278" y="64" fontSize="9.5" fill="#64748B">Harmonic</text>
          <text x="212" y="102" fontSize="9.5" fontWeight="700" fill="#DC2626">Barrier (0,0)</text>
          <text x="82" y="182" fontSize="9.5" fontWeight="700" fill="#059669">V(x) = -½x² + ¼x⁴</text>
        </>
      );

    case 'nd-equilibrium-points':
      return (
        <>
          <text x="16" y="22" fontSize="11" fontWeight="700" fill="#0F172A">
            Nullclines &amp; Equilibrium Intersections (ẋ = 0, ẏ = 0)
          </text>
          <line x1="34" y1="112" x2="332" y2="112" stroke="#94A3B8" strokeWidth="1.4" />
          <line x1="180" y1="34" x2="180" y2="190" stroke="#94A3B8" strokeWidth="1.4" />
          {/* x-nullcline */}
          <path d="M 52 172 Q 180 112 308 52" fill="none" stroke="#2563EB" strokeWidth="2.4" />
          {/* y-nullcline */}
          <path d="M 52 62 C 130 176 230 48 308 160" fill="none" stroke="#D97706" strokeWidth="2.4" />
          <circle cx="94" cy="152" r="4.5" fill="#059669" />
          <circle cx="180" cy="112" r="4.5" fill="#DC2626" />
          <circle cx="266" cy="72" r="4.5" fill="#059669" />
          <text x="274" y="48" fontSize="9.5" fontWeight="700" fill="#2563EB">ẋ = 0</text>
          <text x="282" y="176" fontSize="9.5" fontWeight="700" fill="#D97706">ẏ = 0</text>
          <text x="190" y="128" fontSize="9.5" fontWeight="700" fill="#DC2626">Equilibria x*</text>
        </>
      );

    case 'nd-stability-analysis':
      return (
        <>
          <text x="16" y="22" fontSize="11" fontWeight="700" fill="#0F172A">
            Lyapunov Stability vs. Asymptotic Attraction
          </text>
          <rect x="20" y="38" width="150" height="148" rx="8" fill="#ECFDF5" stroke="#6EE7B7" />
          <text x="95" y="56" fontSize="10" fontWeight="700" fill="#065F46" textAnchor="middle">
            Asymptotically Stable
          </text>
          <path
            d="M 142 74 C 154 128 84 156 64 114 C 54 90 92 78 112 96 C 122 108 106 122 95 112"
            fill="none"
            stroke="#059669"
            strokeWidth="2.3"
          />
          <circle cx="95" cy="112" r="4.5" fill="#065F46" />
          <text x="95" y="174" fontSize="9.5" fill="#047857" textAnchor="middle">
            Perturbations decay to x*
          </text>

          <rect x="190" y="38" width="150" height="148" rx="8" fill="#FEF2F2" stroke="#FCA5A5" />
          <text x="265" y="56" fontSize="10" fontWeight="700" fill="#991B1B" textAnchor="middle">
            Unstable (Saddle / Source)
          </text>
          <path d="M 218 76 Q 262 112 216 154" fill="none" stroke="#DC2626" strokeWidth="2.2" />
          <path d="M 312 76 Q 268 112 314 154" fill="none" stroke="#DC2626" strokeWidth="2.2" />
          <circle cx="265" cy="112" r="4.5" fill="#991B1B" />
          <text x="265" y="174" fontSize="9.5" fill="#B91C1C" textAnchor="middle">
            Nearby orbits escape
          </text>
        </>
      );

    case 'nd-jacobian-linearization':
      return (
        <>
          <text x="16" y="22" fontSize="11" fontWeight="700" fill="#0F172A">
            Poincaré Diagram: Trace τ vs. Determinant Δ
          </text>
          <line x1="40" y1="138" x2="330" y2="138" stroke="#475569" strokeWidth="1.6" />
          <line x1="185" y1="34" x2="185" y2="188" stroke="#475569" strokeWidth="1.6" />
          {/* Parabola Delta = tau^2 / 4 */}
          <path d="M 65 44 Q 185 232 305 44" fill="none" stroke="#2563EB" strokeWidth="2.4" />
          <rect x="42" y="140" width="286" height="44" fill="#FEE2E2" fillOpacity="0.45" />
          <text x="240" y="168" fontSize="10" fontWeight="700" fill="#DC2626">Saddles (Δ &lt; 0)</text>
          <text x="92" y="68" fontSize="9.5" fontWeight="700" fill="#059669">Stable Spirals</text>
          <text x="220" y="68" fontSize="9.5" fontWeight="700" fill="#D97706">Unstable Spirals</text>
          <text x="58" y="122" fontSize="9" fill="#047857">Stable Nodes</text>
          <text x="248" y="122" fontSize="9" fill="#B45309">Unstable Nodes</text>
          <text x="190" y="42" fontSize="9.5" fontWeight="700" fill="#0F172A">Δ</text>
          <text x="322" y="132" fontSize="9.5" fontWeight="700" fill="#0F172A">τ</text>
        </>
      );

    case 'nd-phase-space':
      return (
        <>
          <text x="16" y="22" fontSize="11" fontWeight="700" fill="#0F172A">
            Vector Field Flow &amp; Non-Crossing Trajectories
          </text>
          <line x1="36" y1="112" x2="328" y2="112" stroke="#94A3B8" strokeWidth="1.3" />
          <line x1="180" y1="34" x2="180" y2="188" stroke="#94A3B8" strokeWidth="1.3" />
          {[72, 126, 180, 234, 288].map((gx) =>
            [62, 112, 162].map((gy) => (
              <line
                key={`${gx}-${gy}`}
                x1={gx - 9}
                y1={gy + (gx > 180 ? -5 : 5)}
                x2={gx + 9}
                y2={gy - (gy > 112 ? 7 : -7)}
                stroke="#CBD5E1"
                strokeWidth="1.7"
              />
            )),
          )}
          <ellipse cx="180" cy="112" rx="95" ry="48" fill="none" stroke="#2563EB" strokeWidth="2.4" />
          <ellipse cx="180" cy="112" rx="52" ry="26" fill="none" stroke="#059669" strokeWidth="2" />
          <circle cx="242" cy="73" r="4" fill="#2563EB" />
          <text x="248" y="66" fontSize="9.5" fontWeight="700" fill="#2563EB">
            Unique state (x(t), v(t))
          </text>
        </>
      );

    case 'nd-phase-portraits':
      return (
        <>
          <text x="16" y="22" fontSize="11" fontWeight="700" fill="#0F172A">
            Phase Portrait: Double-Well Basins &amp; Separatrix
          </text>
          <line x1="32" y1="112" x2="328" y2="112" stroke="#94A3B8" strokeWidth="1.2" />
          <line x1="180" y1="34" x2="180" y2="188" stroke="#94A3B8" strokeWidth="1.2" />
          {/* Figure-8 homoclinic separatrix */}
          <path
            d="M 180 112 C 130 48 64 60 64 112 C 64 164 130 176 180 112 C 230 48 296 60 296 112 C 296 164 230 176 180 112 Z"
            fill="none"
            stroke="#DC2626"
            strokeWidth="2.2"
            strokeDasharray="5 3"
          />
          <ellipse cx="114" cy="112" rx="28" ry="20" fill="none" stroke="#2563EB" strokeWidth="2" />
          <ellipse cx="246" cy="112" rx="28" ry="20" fill="none" stroke="#059669" strokeWidth="2" />
          <circle cx="114" cy="112" r="3.5" fill="#2563EB" />
          <circle cx="246" cy="112" r="3.5" fill="#059669" />
          <circle cx="180" cy="112" r="4" fill="#DC2626" />
          <text x="180" y="182" fontSize="9.5" fontWeight="700" fill="#DC2626" textAnchor="middle">
            Separatrix divides bounded vs. unbounded motion
          </text>
        </>
      );

    case 'nd-limit-cycles':
      return (
        <>
          <text x="16" y="22" fontSize="11" fontWeight="700" fill="#0F172A">
            Isolated Limit Cycle Attractor (Van der Pol)
          </text>
          <line x1="40" y1="112" x2="320" y2="112" stroke="#94A3B8" strokeWidth="1.2" />
          <line x1="180" y1="34" x2="180" y2="188" stroke="#94A3B8" strokeWidth="1.2" />
          {/* Limit cycle loop */}
          <path
            d="M 248 112 C 248 68 214 54 180 54 C 134 54 112 78 112 112 C 112 156 146 170 180 170 C 226 170 248 146 248 112 Z"
            fill="none"
            stroke="#0F172A"
            strokeWidth="3"
          />
          {/* Inner spiral */}
          <path
            d="M 180 112 C 194 112 194 94 176 92 C 154 90 144 122 164 140 C 194 156 234 140 244 116"
            fill="none"
            stroke="#059669"
            strokeWidth="2"
            strokeDasharray="4 3"
          />
          {/* Outer spiral */}
          <path
            d="M 304 54 C 292 140 264 172 212 170"
            fill="none"
            stroke="#2563EB"
            strokeWidth="2"
            strokeDasharray="4 3"
          />
          <circle cx="180" cy="112" r="4" fill="#DC2626" />
          <text x="262" y="84" fontSize="9.5" fontWeight="700" fill="#0F172A">Closed cycle Γ</text>
          <text x="48" y="180" fontSize="9.5" fill="#059669">Inner spirals grow; outer shrink</text>
        </>
      );

    case 'nd-bifurcations-overview':
      return (
        <>
          <text x="16" y="22" fontSize="11" fontWeight="700" fill="#0F172A">
            Control Parameter Threshold r = r_c Splits Qualitative Topology
          </text>
          <line x1="40" y1="158" x2="324" y2="158" stroke="#475569" strokeWidth="1.6" />
          <line x1="180" y1="38" x2="180" y2="178" stroke="#94A3B8" strokeWidth="1.4" strokeDasharray="4 3" />
          <rect x="44" y="48" width="126" height="98" rx="6" fill="#F1F5F9" />
          <rect x="190" y="48" width="130" height="98" rx="6" fill="#EEF2FF" />
          <line x1="56" y1="108" x2="180" y2="108" stroke="#2563EB" strokeWidth="2.8" />
          <path d="M 180 108 Q 242 64 310 56" fill="none" stroke="#059669" strokeWidth="2.6" />
          <path d="M 180 108 Q 242 152 310 154" fill="none" stroke="#059669" strokeWidth="2.6" />
          <line x1="180" y1="108" x2="310" y2="108" stroke="#DC2626" strokeWidth="2.2" strokeDasharray="4 4" />
          <circle cx="180" cy="108" r="4.5" fill="#7C3AED" />
          <text x="180" y="192" fontSize="9.5" fontWeight="700" fill="#7C3AED" textAnchor="middle">
            Critical threshold r = r_c (Re λ = 0)
          </text>
        </>
      );

    case 'nd-saddle-node':
      return (
        <>
          <text x="16" y="22" fontSize="11" fontWeight="700" fill="#0F172A">
            Saddle-Node Bifurcation: ẋ = r − x²
          </text>
          <line x1="36" y1="114" x2="326" y2="114" stroke="#64748B" strokeWidth="1.5" />
          <line x1="170" y1="36" x2="170" y2="186" stroke="#64748B" strokeWidth="1.5" />
          <path d="M 170 114 Q 230 56 306 46" fill="none" stroke="#2563EB" strokeWidth="2.8" />
          <path d="M 170 114 Q 230 172 306 182" fill="none" stroke="#DC2626" strokeWidth="2.4" strokeDasharray="5 4" />
          <circle cx="170" cy="114" r="4.5" fill="#7C3AED" />
          <text x="86" y="102" fontSize="9.5" fontWeight="700" fill="#64748B">No equilibria (r &lt; 0)</text>
          <text x="236" y="54" fontSize="9.5" fontWeight="700" fill="#2563EB">Stable +√r</text>
          <text x="236" y="182" fontSize="9.5" fontWeight="700" fill="#DC2626">Unstable -√r</text>
          <text x="322" y="108" fontSize="9.5" fill="#334155">r</text>
        </>
      );

    case 'nd-pitchfork-bifurcation':
      return (
        <>
          <text x="16" y="22" fontSize="11" fontWeight="700" fill="#0F172A">
            Supercritical Pitchfork: ẋ = r x − x³
          </text>
          <line x1="38" y1="114" x2="326" y2="114" stroke="#64748B" strokeWidth="1.4" />
          <line x1="172" y1="36" x2="172" y2="188" stroke="#64748B" strokeWidth="1.4" />
          <line x1="52" y1="114" x2="172" y2="114" stroke="#2563EB" strokeWidth="2.8" />
          <line x1="172" y1="114" x2="312" y2="114" stroke="#DC2626" strokeWidth="2.2" strokeDasharray="5 4" />
          <path d="M 172 114 Q 236 52 312 46" fill="none" stroke="#059669" strokeWidth="2.8" />
          <path d="M 172 114 Q 236 176 312 182" fill="none" stroke="#059669" strokeWidth="2.8" />
          <circle cx="172" cy="114" r="4.5" fill="#7C3AED" />
          <text x="220" y="48" fontSize="9.5" fontWeight="700" fill="#059669">Symmetry-broken ±√r</text>
          <text x="58" y="104" fontSize="9.5" fontWeight="700" fill="#2563EB">Symmetric x*=0</text>
        </>
      );

    case 'nd-hopf-bifurcation':
      return (
        <>
          <text x="16" y="22" fontSize="11" fontWeight="700" fill="#0F172A">
            Hopf Bifurcation: Conjugate Eigenvalues Cross Re(λ)=0
          </text>
          <rect x="20" y="38" width="146" height="148" rx="8" fill="#F8FAFC" stroke="#CBD5E1" />
          <text x="93" y="56" fontSize="10" fontWeight="700" fill="#475569" textAnchor="middle">
            Eigenvalue Plane
          </text>
          <line x1="36" y1="112" x2="152" y2="112" stroke="#94A3B8" strokeWidth="1.3" />
          <line x1="94" y1="64" x2="94" y2="174" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="4 3" />
          <circle cx="72" cy="84" r="3.5" fill="#64748B" />
          <circle cx="72" cy="140" r="3.5" fill="#64748B" />
          <circle cx="116" cy="84" r="4" fill="#DC2626" />
          <circle cx="116" cy="140" r="4" fill="#DC2626" />
          <line x1="75" y1="84" x2="110" y2="84" stroke="#DC2626" strokeWidth="1.8" />
          <line x1="75" y1="140" x2="110" y2="140" stroke="#DC2626" strokeWidth="1.8" />
          <text x="94" y="182" fontSize="9" fill="#DC2626" textAnchor="middle">Re(λ) turns positive</text>

          <rect x="186" y="38" width="154" height="148" rx="8" fill="#ECFDF5" stroke="#6EE7B7" />
          <text x="263" y="56" fontSize="10" fontWeight="700" fill="#065F46" textAnchor="middle">
            Born Limit Cycle ρ* = √μ
          </text>
          <circle cx="263" cy="116" r="40" fill="none" stroke="#059669" strokeWidth="2.8" />
          <circle cx="263" cy="116" r="3.5" fill="#DC2626" />
          <text x="263" y="176" fontSize="9" fill="#047857" textAnchor="middle">Self-oscillation (μ &gt; 0)</text>
        </>
      );

    case 'nd-poincare-maps':
      return (
        <>
          <text x="16" y="22" fontSize="11" fontWeight="700" fill="#0F172A">
            Poincaré Surface of Section Σ Reducible to Discrete Map
          </text>
          <polygon points="150,46 250,36 250,164 150,174" fill="#DBEAFE" fillOpacity="0.65" stroke="#2563EB" strokeWidth="1.8" />
          <path d="M 52 96 C 110 42 292 48 310 108 C 324 154 114 166 76 112" fill="none" stroke="#0F172A" strokeWidth="2.2" />
          <circle cx="202" cy="56" r="4.5" fill="#DC2626" />
          <circle cx="198" cy="147" r="4.5" fill="#059669" />
          <text x="200" y="184" fontSize="9.5" fontWeight="700" fill="#1D4ED8" textAnchor="middle">
            Section Σ: xₙ₊₁ = P(xₙ)
          </text>
          <text x="210" y="60" fontSize="9.5" fontWeight="700" fill="#DC2626">x₀</text>
          <text x="208" y="150" fontSize="9.5" fontWeight="700" fill="#059669">x₁ = P(x₀)</text>
        </>
      );

    case 'nd-strange-attractors':
      return (
        <>
          <text x="16" y="22" fontSize="11" fontWeight="700" fill="#0F172A">
            Lorenz Strange Attractor: Two-Wing Fractal Geometry
          </text>
          <path
            d="M 180 132 C 138 78 72 64 78 112 C 84 156 154 148 180 120 C 206 148 276 156 282 112 C 288 64 222 78 180 132 Z"
            fill="none"
            stroke="#2563EB"
            strokeWidth="2.4"
          />
          <path
            d="M 180 124 C 146 90 92 78 96 112 C 100 142 152 138 180 116 C 208 138 260 142 264 112 C 268 78 214 90 180 124 Z"
            fill="none"
            stroke="#7C3AED"
            strokeWidth="1.9"
          />
          <circle cx="118" cy="112" r="3" fill="#0F172A" />
          <circle cx="242" cy="112" r="3" fill="#0F172A" />
          <text x="180" y="180" fontSize="9.5" fontWeight="700" fill="#1E40AF" textAnchor="middle">
            Zero-volume trapping set with non-integer dimension D ≈ 2.06
          </text>
        </>
      );

    case 'nd-deterministic-chaos':
      return (
        <>
          <text x="16" y="22" fontSize="11" fontWeight="700" fill="#0F172A">
            Aperiodic Bounded Motion from Deterministic ODEs
          </text>
          <line x1="32" y1="162" x2="328" y2="162" stroke="#64748B" strokeWidth="1.4" />
          <line x1="36" y1="38" x2="36" y2="174" stroke="#64748B" strokeWidth="1.4" />
          <polyline
            points="40,118 58,54 78,142 96,136 112,72 132,150 148,88 164,126 184,48 206,144 228,108 248,60 272,146 296,68 318,132"
            fill="none"
            stroke="#DC2626"
            strokeWidth="2.3"
          />
          <line x1="36" y1="46" x2="326" y2="46" stroke="#94A3B8" strokeWidth="1.2" strokeDasharray="4 4" />
          <line x1="36" y1="154" x2="326" y2="154" stroke="#94A3B8" strokeWidth="1.2" strokeDasharray="4 4" />
          <text x="180" y="186" fontSize="9.5" fontWeight="700" fill="#991B1B" textAnchor="middle">
            Exact rules, zero random noise, never repeats
          </text>
        </>
      );

    case 'nd-sensitive-dependence':
      return (
        <>
          <text x="16" y="22" fontSize="11" fontWeight="700" fill="#0F172A">
            Butterfly Effect: Exponential Divergence of δ(t) ≈ δ₀ e^(λt)
          </text>
          <line x1="34" y1="164" x2="328" y2="164" stroke="#64748B" strokeWidth="1.4" />
          <line x1="38" y1="38" x2="38" y2="174" stroke="#64748B" strokeWidth="1.4" />
          <path d="M 42 120 Q 100 72 156 124 T 242 74 T 320 132" fill="none" stroke="#2563EB" strokeWidth="2.3" />
          <path d="M 42 122 Q 100 74 158 118 Q 204 54 246 144 Q 288 62 322 70" fill="none" stroke="#DC2626" strokeWidth="2.3" strokeDasharray="5 3" />
          <text x="148" y="48" fontSize="9.5" fontWeight="700" fill="#059669">Predictable horizon t_p</text>
          <line x1="156" y1="54" x2="156" y2="164" stroke="#059669" strokeWidth="1.5" strokeDasharray="4 3" />
          <text x="242" y="186" fontSize="9.5" fontWeight="700" fill="#DC2626" textAnchor="middle">
            Tiny Δx₀ → macroscopic divergence
          </text>
        </>
      );

    case 'nd-lyapunov-exponents':
      return (
        <>
          <text x="16" y="22" fontSize="11" fontWeight="700" fill="#0F172A">
            Lyapunov Exponent λ = lim (1/t) ln(|δ(t)| / δ₀)
          </text>
          <line x1="42" y1="164" x2="322" y2="164" stroke="#64748B" strokeWidth="1.5" />
          <line x1="42" y1="38" x2="42" y2="174" stroke="#64748B" strokeWidth="1.5" />
          {/* Positive slope + saturation */}
          <polyline
            points="44,154 78,136 112,118 148,96 184,74 216,58 258,56 314,58"
            fill="none"
            stroke="#DC2626"
            strokeWidth="2.6"
          />
          {/* Negative Lyapunov */}
          <polyline
            points="44,110 110,128 180,146 250,158 314,162"
            fill="none"
            stroke="#059669"
            strokeWidth="2.3"
            strokeDasharray="5 3"
          />
          <text x="116" y="88" fontSize="9.5" fontWeight="700" fill="#DC2626">Slope λ &gt; 0 (Chaos)</text>
          <text x="184" y="140" fontSize="9.5" fontWeight="700" fill="#059669">λ &lt; 0 (Attractor)</text>
          <text x="48" y="48" fontSize="9.5" fill="#334155">ln(δ/δ₀)</text>
        </>
      );

    case 'nd-logistic-map':
      return (
        <>
          <text x="16" y="22" fontSize="11" fontWeight="700" fill="#0F172A">
            Logistic Map Period-Doubling Cascade (δ ≈ 4.669)
          </text>
          <line x1="36" y1="164" x2="326" y2="164" stroke="#64748B" strokeWidth="1.4" />
          <line x1="36" y1="36" x2="36" y2="174" stroke="#64748B" strokeWidth="1.4" />
          <path d="M 44 128 Q 92 108 134 102" fill="none" stroke="#2563EB" strokeWidth="2.4" />
          <path d="M 134 102 Q 168 74 202 68" fill="none" stroke="#2563EB" strokeWidth="2" />
          <path d="M 134 102 Q 168 132 202 142" fill="none" stroke="#2563EB" strokeWidth="2" />
          <path d="M 202 68 L 244 54 M 202 68 L 244 82" stroke="#7C3AED" strokeWidth="1.8" />
          <path d="M 202 142 L 244 128 M 202 142 L 244 156" stroke="#7C3AED" strokeWidth="1.8" />
          <rect x="252" y="48" width="66" height="110" fill="#DC2626" fillOpacity="0.14" stroke="#DC2626" strokeDasharray="3 3" />
          <text x="285" y="106" fontSize="9.5" fontWeight="700" fill="#B91C1C" textAnchor="middle">
            Chaos
          </text>
          <text x="134" y="182" fontSize="9" fill="#1D4ED8">r=3</text>
          <text x="200" y="182" fontSize="9" fill="#7C3AED">r=3.45</text>
          <text x="268" y="182" fontSize="9" fill="#DC2626">r∞ ≈ 3.57</text>
        </>
      );

    case 'nd-driven-damped-pendulum':
      return (
        <>
          <text x="16" y="22" fontSize="11" fontWeight="700" fill="#0F172A">
            Driven Damped Pendulum &amp; Stroboscopic Poincaré Section
          </text>
          <rect x="18" y="38" width="146" height="148" rx="8" fill="#F8FAFC" stroke="#CBD5E1" />
          <circle cx="91" cy="64" r="4" fill="#334155" />
          <line x1="91" y1="64" x2="128" y2="118" stroke="#2563EB" strokeWidth="2.8" />
          <circle cx="128" cy="118" r="10" fill="#2563EB" />
          <path d="M 62 128 Q 92 148 122 128" fill="none" stroke="#D97706" strokeWidth="2" />
          <text x="91" y="170" fontSize="9.5" fontWeight="700" fill="#1E40AF" textAnchor="middle">
            F cos(Ωt) + damping γθ̇
          </text>

          <rect x="182" y="38" width="158" height="148" rx="8" fill="#EEF2FF" stroke="#A5B4FC" />
          <text x="261" y="56" fontSize="9.5" fontWeight="700" fill="#3730A3" textAnchor="middle">
            Strobe at t = 2πn/Ω
          </text>
          <path
            d="M 206 146 C 228 84 268 78 308 124 C 280 152 246 132 226 112"
            fill="none"
            stroke="#7C3AED"
            strokeWidth="2.4"
          />
          <circle cx="236" cy="96" r="2.8" fill="#DC2626" />
          <circle cx="268" cy="98" r="2.8" fill="#DC2626" />
          <circle cx="294" cy="126" r="2.8" fill="#DC2626" />
          <text x="261" y="172" fontSize="9" fill="#4338CA" textAnchor="middle">
            Strange chaotic attractor in (θ, ω)
          </text>
        </>
      );

    case 'nd-double-pendulum':
      return (
        <>
          <text x="16" y="22" fontSize="11" fontWeight="700" fill="#0F172A">
            Double Pendulum: High-Energy Conservative Chaos
          </text>
          <circle cx="136" cy="48" r="4" fill="#0F172A" />
          <line x1="136" y1="48" x2="188" y2="96" stroke="#2563EB" strokeWidth="2.8" />
          <circle cx="188" cy="96" r="8" fill="#2563EB" />
          <line x1="188" y1="96" x2="150" y2="154" stroke="#059669" strokeWidth="2.8" />
          <circle cx="150" cy="154" r="8" fill="#059669" />
          {/* Ghost twin pendulum */}
          <line x1="136" y1="48" x2="194" y2="90" stroke="#DC2626" strokeWidth="1.8" strokeDasharray="4 3" />
          <line x1="194" y1="90" x2="254" y2="118" stroke="#DC2626" strokeWidth="1.8" strokeDasharray="4 3" />
          <circle cx="254" cy="118" r="6.5" fill="#DC2626" fillOpacity="0.8" />
          <text x="236" y="64" fontSize="9.5" fontWeight="700" fill="#DC2626">Twin δ₀ = 10⁻³ rad</text>
          <text x="180" y="186" fontSize="9.5" fontWeight="700" fill="#0F172A" textAnchor="middle">
            Constant E, rapid loss of phase predictability
          </text>
        </>
      );

    case 'nd-hamiltonian-chaos':
      return (
        <>
          <text x="16" y="22" fontSize="11" fontWeight="700" fill="#0F172A">
            Hamiltonian Chaos: Area-Preserving Stochastic Web
          </text>
          <rect x="44" y="40" width="272" height="132" rx="6" fill="#F8FAFC" stroke="#94A3B8" />
          <ellipse cx="180" cy="106" rx="112" ry="44" fill="none" stroke="#2563EB" strokeWidth="2" />
          <ellipse cx="180" cy="106" rx="58" ry="24" fill="none" stroke="#059669" strokeWidth="2" />
          {/* Island chain */}
          <ellipse cx="102" cy="106" rx="14" ry="18" fill="none" stroke="#7C3AED" strokeWidth="1.8" />
          <ellipse cx="258" cy="106" rx="14" ry="18" fill="none" stroke="#7C3AED" strokeWidth="1.8" />
          {/* Stochastic dots */}
          {[
            [68, 66], [84, 58], [134, 52], [220, 54], [286, 68], [292, 140], [140, 158], [224, 156],
          ].map(([dx, dy], i) => (
            <circle key={i} cx={dx} cy={dy} r="2.3" fill="#DC2626" />
          ))}
          <text x="180" y="190" fontSize="9.5" fontWeight="700" fill="#334155" textAnchor="middle">
            No attractors (∇·v = 0): islands coexisting with chaotic sea
          </text>
        </>
      );

    case 'nd-kam-theory':
    default:
      return (
        <>
          <text x="16" y="22" fontSize="11" fontWeight="700" fill="#0F172A">
            KAM Theorem: Survival of Irrational Tori Under Perturbation
          </text>
          <rect x="20" y="40" width="150" height="142" rx="8" fill="#EFF6FF" stroke="#93C5FD" />
          <text x="95" y="58" fontSize="10" fontWeight="700" fill="#1D4ED8" textAnchor="middle">
            Small ε (K &lt; K_c)
          </text>
          <path d="M 32 82 Q 95 72 158 82" fill="none" stroke="#2563EB" strokeWidth="2" />
          <path d="M 32 108 Q 95 98 158 108" fill="none" stroke="#2563EB" strokeWidth="2" />
          <path d="M 32 134 Q 95 124 158 134" fill="none" stroke="#059669" strokeWidth="2.2" />
          <text x="95" y="166" fontSize="9" fill="#1E40AF" textAnchor="middle">
            Golden-ratio tori persist
          </text>

          <rect x="190" y="40" width="150" height="142" rx="8" fill="#FEF2F2" stroke="#FCA5A5" />
          <text x="265" y="58" fontSize="10" fontWeight="700" fill="#B91C1C" textAnchor="middle">
            Large ε (K &gt; K_c ≈ 0.97)
          </text>
          <ellipse cx="235" cy="112" rx="18" ry="12" fill="none" stroke="#7C3AED" strokeWidth="1.8" />
          <ellipse cx="295" cy="112" rx="18" ry="12" fill="none" stroke="#7C3AED" strokeWidth="1.8" />
          {[
            [208, 82], [228, 76], [262, 86], [296, 80], [320, 96], [214, 142], [268, 138], [312, 144],
          ].map(([dx, dy], i) => (
            <circle key={i} cx={dx} cy={dy} r="2.2" fill="#DC2626" />
          ))}
          <text x="265" y="166" fontSize="9" fill="#991B1B" textAnchor="middle">
            Tori dissolve into global chaos
          </text>
        </>
      );
  }
}

export function NonlinearDynamicsPracticeSvgContent({
  kind,
}: {
  kind: NonNullable<Extract<PracticeQuestion['diagram'], { title: string }>['kind']>;
}) {
  if (kind === 'nd-jacobian-stability') {
    return (
      <>
        <text x="16" y="20" fontSize="10.5" fontWeight="700" fill="#0F172A">
          Linearized Equilibrium: J = [[0, 1], [-5, -2]]
        </text>
        <line x1="28" y1="104" x2="292" y2="104" stroke="#94A3B8" strokeWidth="1.3" />
        <line x1="160" y1="30" x2="160" y2="174" stroke="#94A3B8" strokeWidth="1.3" />
        <path
          d="M 244 54 C 262 114 196 154 134 128 C 108 112 126 84 156 92 C 176 98 168 112 160 104"
          fill="none"
          stroke="#059669"
          strokeWidth="2.4"
        />
        <circle cx="160" cy="104" r="4.5" fill="#0F172A" />
        <text x="160" y="180" fontSize="9.5" fontWeight="700" fill="#047857" textAnchor="middle">
          tr(J) = -2, det(J) = +5, Δ = τ² - 4det = -16
        </text>
      </>
    );
  }

  if (kind === 'nd-logistic-feigenbaum') {
    return (
      <>
        <text x="16" y="20" fontSize="10.5" fontWeight="700" fill="#0F172A">
          Logistic Map Period-Doubling Window (xₙ₊₁ = r xₙ(1−xₙ))
        </text>
        <line x1="34" y1="154" x2="294" y2="154" stroke="#64748B" strokeWidth="1.4" />
        <line x1="34" y1="34" x2="34" y2="162" stroke="#64748B" strokeWidth="1.4" />
        <path d="M 42 112 L 106 96" stroke="#2563EB" strokeWidth="2.4" />
        <path d="M 106 96 Q 144 68 184 62" fill="none" stroke="#2563EB" strokeWidth="2.2" />
        <path d="M 106 96 Q 144 124 184 134" fill="none" stroke="#2563EB" strokeWidth="2.2" />
        <path d="M 184 62 L 236 48 M 184 62 L 236 74" stroke="#7C3AED" strokeWidth="1.8" />
        <path d="M 184 134 L 236 120 M 184 134 L 236 146" stroke="#7C3AED" strokeWidth="1.8" />
        <circle cx="106" cy="96" r="4" fill="#DC2626" />
        <circle cx="184" cy="62" r="3.5" fill="#7C3AED" />
        <circle cx="184" cy="134" r="3.5" fill="#7C3AED" />
        <text x="106" y="172" fontSize="9.5" fontWeight="700" fill="#DC2626" textAnchor="middle">
          r₁ = 3.0
        </text>
        <text x="184" y="172" fontSize="9.5" fontWeight="700" fill="#7C3AED" textAnchor="middle">
          r₂ ≈ 3.449
        </text>
        <text x="266" y="172" fontSize="9.5" fontWeight="700" fill="#0F172A" textAnchor="middle">
          r_∞ ≈ 3.57
        </text>
      </>
    );
  }

  // nd-lorenz-lyapunov
  return (
    <>
      <text x="16" y="20" fontSize="10.5" fontWeight="700" fill="#0F172A">
        Chaotic Divergence on Attractor: δ(t) = δ₀ e^(λt)
      </text>
      <line x1="38" y1="154" x2="294" y2="154" stroke="#64748B" strokeWidth="1.4" />
      <line x1="38" y1="34" x2="38" y2="162" stroke="#64748B" strokeWidth="1.4" />
      <polyline points="42,144 100,118 158,92 216,66 244,54 292,52" fill="none" stroke="#DC2626" strokeWidth="2.5" />
      <text x="64" y="76" fontSize="9.5" fontWeight="700" fill="#DC2626">λ = 0.90 s⁻¹</text>
      <text x="64" y="92" fontSize="9" fill="#334155">δ₀ = 10⁻⁶, threshold δ_c = 10⁻²</text>
      <text x="168" y="176" fontSize="9.5" fontWeight="700" fill="#1D4ED8" textAnchor="middle">
        Horizon t_p = (1/λ) ln(δ_c / δ₀)
      </text>
    </>
  );
}
