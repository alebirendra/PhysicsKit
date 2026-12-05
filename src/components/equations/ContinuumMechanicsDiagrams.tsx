import type { PracticeQuestion, TopicDiagramSpec } from '../../types/physics';

export const CONTINUUM_MECHANICS_DIAGRAM_KINDS = new Set<string>([
  'cm-intro',
  'cm-material-spatial',
  'cm-lagrangian-eulerian',
  'cm-deformation-displacement',
  'cm-deformation-gradient',
  'cm-strain-tensors',
  'cm-stress-tensors',
  'cm-cauchy-stress-theorem',
  'cm-mass-conservation',
  'cm-continuity-equation',
  'cm-linear-momentum',
  'cm-angular-momentum',
  'cm-energy-conservation',
  'cm-constitutive-relations',
  'cm-elastic-continua',
  'cm-fluid-mechanics',
  'cm-ideal-fluid',
  'cm-euler-equations',
  'cm-bernoulli-theorem',
  'cm-vorticity-circulation',
  'cm-navier-stokes',
  'cm-viscous-flow',
  'cm-boundary-conditions',
  'cm-waves-continuous',
]);

export function ContinuumMechanicsTopicSvgContent({ kind }: { kind: TopicDiagramSpec['kind'] }) {
  switch (kind) {
    case 'cm-intro':
      return (
        <>
          <text x="16" y="22" fontSize="11" fontWeight="700" fill="#0F172A">
            From Discrete Atoms to Smooth Continuum Fields
          </text>
          <rect x="20" y="38" width="144" height="142" rx="8" fill="#F8FAFC" stroke="#CBD5E1" />
          <text x="92" y="54" fontSize="9.5" fontWeight="700" fill="#475569" textAnchor="middle">
            Microscopic Scale (a ≪ L_RVE)
          </text>
          {[68, 92, 116, 140].map((cx) =>
            [74, 98, 122, 146].map((cy) => (
              <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="5.5" fill="#64748B" />
            )),
          )}
          <rect x="60" y="66" width="88" height="88" fill="none" stroke="#2563EB" strokeWidth="1.8" strokeDasharray="4 3" />
          <text x="92" y="170" fontSize="9" fill="#1D4ED8" textAnchor="middle">
            RVE averaging
          </text>

          <rect x="192" y="38" width="148" height="142" rx="8" fill="#EFF6FF" stroke="#93C5FD" />
          <text x="266" y="54" fontSize="9.5" fontWeight="700" fill="#1D4ED8" textAnchor="middle">
            Continuum ρ(x,t), v(x,t), σ(x,t)
          </text>
          <path d="M 212 138 Q 266 70 322 96 T 326 144 Q 260 162 212 138 Z" fill="#BFDBFE" stroke="#2563EB" strokeWidth="2.2" />
          <circle cx="272" cy="116" r="4" fill="#DC2626" />
          <text x="266" y="170" fontSize="9" fill="#1E40AF" textAnchor="middle">
            Smooth differentiable fields
          </text>
        </>
      );

    case 'cm-material-spatial':
      return (
        <>
          <text x="16" y="22" fontSize="11" fontWeight="700" fill="#0F172A">
            Material (Ω₀) vs. Spatial (Ω_t) Configurations
          </text>
          <ellipse cx="88" cy="116" rx="54" ry="44" fill="#EFF6FF" stroke="#2563EB" strokeWidth="2.2" />
          <text x="88" y="64" fontSize="10" fontWeight="700" fill="#1D4ED8" textAnchor="middle">
            Reference Ω₀ (X)
          </text>
          <circle cx="96" cy="110" r="4" fill="#2563EB" />
          <text x="78" y="102" fontSize="10" fontWeight="700" fill="#1E40AF">X</text>

          <ellipse cx="268" cy="110" rx="58" ry="48" fill="#ECFDF5" stroke="#059669" strokeWidth="2.2" transform="rotate(-14 268 110)" />
          <text x="268" y="52" fontSize="10" fontWeight="700" fill="#047857" textAnchor="middle">
            Current Ω_t (x)
          </text>
          <circle cx="274" cy="104" r="4" fill="#DC2626" />
          <text x="282" y="102" fontSize="10" fontWeight="700" fill="#DC2626">x = χ(X,t)</text>

          <path d="M 102 108 Q 186 68 268 103" fill="none" stroke="#DC2626" strokeWidth="2.2" strokeDasharray="5 3" />
          <text x="184" y="76" fontSize="10" fontWeight="700" fill="#DC2626" textAnchor="middle">
            Motion χ(X, t)
          </text>
        </>
      );

    case 'cm-lagrangian-eulerian':
      return (
        <>
          <text x="16" y="22" fontSize="11" fontWeight="700" fill="#0F172A">
            Material Derivative: D/Dt = ∂/∂t + v·∇
          </text>
          <rect x="20" y="38" width="146" height="142" rx="8" fill="#EFF6FF" stroke="#93C5FD" />
          <text x="93" y="55" fontSize="9.5" fontWeight="700" fill="#1D4ED8" textAnchor="middle">
            Lagrangian (Follow Particle)
          </text>
          <path d="M 38 140 Q 92 80 144 108" fill="none" stroke="#2563EB" strokeWidth="2.5" />
          <circle cx="56" cy="118" r="4.5" fill="#2563EB" />
          <circle cx="116" cy="96" r="4.5" fill="#2563EB" />
          <text x="93" y="168" fontSize="9.5" fill="#1E40AF" textAnchor="middle">
            X fixed: ∂φ(X,t)/∂t
          </text>

          <rect x="192" y="38" width="148" height="142" rx="8" fill="#FFFBEB" stroke="#FCD34D" />
          <text x="266" y="55" fontSize="9.5" fontWeight="700" fill="#B45309" textAnchor="middle">
            Eulerian (Fixed Window x)
          </text>
          <rect x="246" y="90" width="40" height="36" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.8" />
          <line x1="212" y1="108" x2="324" y2="108" stroke="#DC2626" strokeWidth="2.2" />
          <line x1="212" y1="120" x2="324" y2="120" stroke="#DC2626" strokeWidth="1.6" />
          <text x="266" y="168" fontSize="9.5" fill="#92400E" textAnchor="middle">
            Local ∂_t + Advective v·∇
          </text>
        </>
      );

    case 'cm-deformation-displacement':
      return (
        <>
          <text x="16" y="22" fontSize="11" fontWeight="700" fill="#0F172A">
            Displacement Field u(X, t) = x − X
          </text>
          <circle cx="56" cy="164" r="4" fill="#0F172A" />
          <text x="42" y="178" fontSize="10" fill="#475569">Origin O</text>
          <line x1="56" y1="164" x2="152" y2="104" stroke="#2563EB" strokeWidth="2.2" />
          <line x1="56" y1="164" x2="278" y2="74" stroke="#059669" strokeWidth="2.2" />
          <line x1="152" y1="104" x2="278" y2="74" stroke="#DC2626" strokeWidth="2.8" />
          <circle cx="152" cy="104" r="4.5" fill="#2563EB" />
          <circle cx="278" cy="74" r="4.5" fill="#059669" />
          <text x="92" y="122" fontSize="11" fontWeight="700" fill="#2563EB">X</text>
          <text x="180" y="136" fontSize="11" fontWeight="700" fill="#059669">x = X + u</text>
          <text x="208" y="76" fontSize="11" fontWeight="700" fill="#DC2626">u(X, t)</text>
        </>
      );

    case 'cm-deformation-gradient':
      return (
        <>
          <text x="16" y="22" fontSize="11" fontWeight="700" fill="#0F172A">
            Deformation Gradient F = ∂x/∂X Maps Tangent Fibers
          </text>
          <rect x="44" y="76" width="84" height="84" fill="#EFF6FF" stroke="#2563EB" strokeWidth="2" />
          <line x1="44" y1="160" x2="124" y2="160" stroke="#1D4ED8" strokeWidth="2.8" />
          <text x="82" y="178" fontSize="10" fontWeight="700" fill="#1D4ED8" textAnchor="middle">
            dX (Area dA₀)
          </text>

          <polygon points="200,160 296,150 324,72 228,82" fill="#ECFDF5" stroke="#059669" strokeWidth="2.2" />
          <text x="262" y="178" fontSize="10" fontWeight="700" fill="#047857" textAnchor="middle">
            dx = F dX (Vol J = det F)
          </text>
          <path d="M 134 114 L 194 114" stroke="#DC2626" strokeWidth="2.5" strokeDasharray="4 3" />
          <text x="164" y="106" fontSize="11" fontWeight="700" fill="#DC2626" textAnchor="middle">F</text>
        </>
      );

    case 'cm-strain-tensors':
      return (
        <>
          <text x="16" y="22" fontSize="11" fontWeight="700" fill="#0F172A">
            Axial Stretch (ε_xx) vs. Pure Shear Distortion (γ_xy)
          </text>
          <rect x="28" y="54" width="128" height="114" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
          <rect x="52" y="88" width="54" height="54" fill="none" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="4 3" />
          <rect x="52" y="96" width="84" height="46" fill="#DBEAFE" fillOpacity="0.6" stroke="#2563EB" strokeWidth="2.2" />
          <text x="92" y="182" fontSize="9.5" fontWeight="700" fill="#1D4ED8" textAnchor="middle">
            Axial ε_xx = ΔL/L₀
          </text>

          <rect x="196" y="54" width="136" height="114" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
          <rect x="224" y="84" width="60" height="58" fill="none" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="4 3" />
          <polygon points="224,142 284,142 308,84 248,84" fill="#FEE2E2" fillOpacity="0.65" stroke="#DC2626" strokeWidth="2.2" />
          <text x="264" y="182" fontSize="9.5" fontWeight="700" fill="#B91C1C" textAnchor="middle">
            Shear ε_xy = ½(u_x,y + u_y,x)
          </text>
        </>
      );

    case 'cm-stress-tensors':
      return (
        <>
          <text x="16" y="22" fontSize="11" fontWeight="700" fill="#0F172A">
            Symmetric Cauchy Stress Cube σ_ij (9 Components → 6)
          </text>
          <rect x="130" y="64" width="96" height="96" fill="#EFF6FF" stroke="#1E293B" strokeWidth="2.2" />
          <line x1="226" y1="112" x2="282" y2="112" stroke="#2563EB" strokeWidth="2.6" />
          <polygon points="282,112 273,107 273,117" fill="#2563EB" />
          <text x="288" y="116" fontSize="10" fontWeight="700" fill="#2563EB">σ_xx</text>

          <line x1="234" y1="146" x2="234" y2="76" stroke="#DC2626" strokeWidth="2.5" />
          <polygon points="234,76 229,85 239,85" fill="#DC2626" />
          <text x="242" y="82" fontSize="10" fontWeight="700" fill="#DC2626">τ_xy</text>

          <line x1="178" y1="64" x2="178" y2="30" stroke="#059669" strokeWidth="2.6" />
          <polygon points="178,30 173,39 183,39" fill="#059669" />
          <text x="188" y="42" fontSize="10" fontWeight="700" fill="#059669">σ_yy</text>

          <line x1="142" y1="56" x2="212" y2="56" stroke="#DC2626" strokeWidth="2.5" />
          <polygon points="212,56 203,51 203,61" fill="#DC2626" />
          <text x="116" y="58" fontSize="10" fontWeight="700" fill="#DC2626">τ_yx</text>

          <text x="178" y="186" fontSize="10" fontWeight="600" fill="#334155" textAnchor="middle">
            Row i = face normal, Col j = force direction
          </text>
        </>
      );

    case 'cm-cauchy-stress-theorem':
      return (
        <>
          <text x="16" y="22" fontSize="11" fontWeight="700" fill="#0F172A">
            Cauchy Tetrahedron Balance: t(n̂) = σ · n̂
          </text>
          <polygon points="94,158 242,158 94,54" fill="#EFF6FF" stroke="#1E293B" strokeWidth="2.2" />
          <line x1="168" y1="106" x2="220" y2="70" stroke="#2563EB" strokeWidth="2.5" />
          <polygon points="220,70 210,72 216,80" fill="#2563EB" />
          <text x="226" y="72" fontSize="10.5" fontWeight="700" fill="#2563EB">n̂</text>

          <line x1="168" y1="106" x2="246" y2="92" stroke="#DC2626" strokeWidth="2.8" />
          <polygon points="246,92 236,89 238,98" fill="#DC2626" />
          <text x="252" y="98" fontSize="10.5" fontWeight="700" fill="#DC2626">t = σ n̂</text>

          <line x1="94" y1="106" x2="54" y2="106" stroke="#059669" strokeWidth="2.2" />
          <text x="34" y="110" fontSize="10" fontWeight="700" fill="#059669">−t_x</text>
          <line x1="168" y1="158" x2="168" y2="186" stroke="#059669" strokeWidth="2.2" />
          <text x="178" y="182" fontSize="10" fontWeight="700" fill="#059669">−t_y</text>
        </>
      );

    case 'cm-mass-conservation':
      return (
        <>
          <text x="16" y="22" fontSize="11" fontWeight="700" fill="#0F172A">
            Material Mass Conservation: ρ(X,t) J(X,t) = ρ₀(X)
          </text>
          <rect x="34" y="64" width="94" height="94" rx="6" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2.2" />
          <text x="81" y="114" fontSize="11" fontWeight="700" fill="#1D4ED8" textAnchor="middle">dm = ρ₀ dV₀</text>
          <text x="81" y="176" fontSize="9.5" fill="#475569" textAnchor="middle">Volume V₀</text>

          <path d="M 142 110 L 194 110" stroke="#475569" strokeWidth="2.2" strokeDasharray="4 3" />
          <text x="168" y="102" fontSize="9.5" fontWeight="700" fill="#DC2626" textAnchor="middle">J &lt; 1</text>

          <rect x="214" y="80" width="76" height="62" rx="6" fill="#FEE2E2" stroke="#DC2626" strokeWidth="2.2" />
          <text x="252" y="114" fontSize="11" fontWeight="700" fill="#B91C1C" textAnchor="middle">dm = ρ dV</text>
          <text x="252" y="166" fontSize="9.5" fill="#B91C1C" textAnchor="middle">Higher density ρ = ρ₀/J</text>
        </>
      );

    case 'cm-continuity-equation':
      return (
        <>
          <text x="16" y="22" fontSize="11" fontWeight="700" fill="#0F172A">
            Eulerian Control Volume: ∂ρ/∂t + ∇·(ρv) = 0
          </text>
          <rect x="116" y="62" width="128" height="96" rx="8" fill="#EFF6FF" stroke="#2563EB" strokeWidth="2.2" strokeDasharray="5 3" />
          <line x1="48" y1="110" x2="112" y2="110" stroke="#059669" strokeWidth="3" />
          <polygon points="112,110 102,104 102,116" fill="#059669" />
          <text x="64" y="96" fontSize="10" fontWeight="700" fill="#059669">Flux In (ρv)</text>

          <line x1="248" y1="110" x2="314" y2="110" stroke="#DC2626" strokeWidth="3" />
          <polygon points="314,110 304,104 304,116" fill="#DC2626" />
          <text x="260" y="96" fontSize="10" fontWeight="700" fill="#DC2626">Flux Out</text>

          <text x="180" y="114" fontSize="10.5" fontWeight="700" fill="#1D4ED8" textAnchor="middle">
            Fixed V: dM/dt = −∮ ρv·n dS
          </text>
          <text x="180" y="182" fontSize="9.5" fill="#475569" textAnchor="middle">
            Incompressible limit: ∇·v = 0
          </text>
        </>
      );

    case 'cm-linear-momentum':
      return (
        <>
          <text x="16" y="22" fontSize="11" fontWeight="700" fill="#0F172A">
            Cauchy Equation of Motion: ρ Dv/Dt = ∇·σ + ρb
          </text>
          <path d="M 106 112 Q 140 54 220 72 Q 272 114 234 156 Q 152 174 106 112 Z" fill="#EFF6FF" stroke="#2563EB" strokeWidth="2.2" />
          <line x1="234" y1="90" x2="290" y2="66" stroke="#DC2626" strokeWidth="2.6" />
          <polygon points="290,66 280,66 285,74" fill="#DC2626" />
          <text x="272" y="58" fontSize="10" fontWeight="700" fill="#DC2626">Surface t = σ n̂</text>

          <line x1="184" y1="116" x2="184" y2="152" stroke="#059669" strokeWidth="2.6" />
          <polygon points="184,152 179,143 189,143" fill="#059669" />
          <text x="194" y="146" fontSize="10" fontWeight="700" fill="#059669">Body ρb</text>
          <text x="174" y="106" fontSize="10" fontWeight="700" fill="#1D4ED8" textAnchor="middle">ρ Dv/Dt</text>
        </>
      );

    case 'cm-angular-momentum':
      return (
        <>
          <text x="16" y="22" fontSize="11" fontWeight="700" fill="#0F172A">
            Balance of Angular Momentum Requires σ = σᵀ
          </text>
          <rect x="130" y="64" width="94" height="94" fill="#ECFDF5" stroke="#059669" strokeWidth="2.2" />
          <line x1="224" y1="142" x2="224" y2="82" stroke="#DC2626" strokeWidth="2.5" />
          <polygon points="224,82 219,91 229,91" fill="#DC2626" />
          <text x="234" y="114" fontSize="10.5" fontWeight="700" fill="#DC2626">τ_xy</text>

          <line x1="148" y1="64" x2="208" y2="64" stroke="#2563EB" strokeWidth="2.5" />
          <polygon points="208,64 199,59 199,69" fill="#2563EB" />
          <text x="178" y="54" fontSize="10.5" fontWeight="700" fill="#2563EB" textAnchor="middle">τ_yx</text>

          <text x="180" y="182" fontSize="10" fontWeight="700" fill="#047857" textAnchor="middle">
            No net spin torque as Δx → 0 ⇒ τ_xy = τ_yx
          </text>
        </>
      );

    case 'cm-energy-conservation':
      return (
        <>
          <text x="16" y="22" fontSize="11" fontWeight="700" fill="#0F172A">
            First Law: ρ De/Dt = σ:D − ∇·q + ρr
          </text>
          <rect x="86" y="56" width="188" height="106" rx="10" fill="#FFFBEB" stroke="#D97706" strokeWidth="2.2" />
          <text x="180" y="96" fontSize="11" fontWeight="700" fill="#B45309" textAnchor="middle">
            Internal Energy e
          </text>
          <text x="180" y="116" fontSize="10" fill="#92400E" textAnchor="middle">
            Stress Power σ : ∇v (Work → Heat/Strain)
          </text>
          <line x1="26" y1="108" x2="82" y2="108" stroke="#DC2626" strokeWidth="2.6" />
          <text x="52" y="98" fontSize="9.5" fontWeight="700" fill="#DC2626" textAnchor="middle">−∇·q</text>
          <text x="180" y="182" fontSize="9.5" fill="#475569" textAnchor="middle">
            Kinetic energy cancels externally; stress power builds internal energy
          </text>
        </>
      );

    case 'cm-constitutive-relations':
      return (
        <>
          <text x="16" y="22" fontSize="11" fontWeight="700" fill="#0F172A">
            Constitutive Laws Close the Conservation Equations
          </text>
          <line x1="48" y1="166" x2="322" y2="166" stroke="#64748B" strokeWidth="1.5" />
          <line x1="48" y1="36" x2="48" y2="166" stroke="#64748B" strokeWidth="1.5" />
          <line x1="48" y1="166" x2="210" y2="48" stroke="#2563EB" strokeWidth="2.6" />
          <path d="M 48 166 Q 180 120 300 106" fill="none" stroke="#059669" strokeWidth="2.4" strokeDasharray="5 3" />
          <path d="M 48 134 L 288 76" fill="none" stroke="#DC2626" strokeWidth="2.2" />
          <text x="216" y="54" fontSize="9.5" fontWeight="700" fill="#2563EB">Hookean Solid (σ ∝ ε)</text>
          <text x="212" y="102" fontSize="9.5" fontWeight="700" fill="#059669">Power-Law Non-Newtonian</text>
          <text x="216" y="76" fontSize="9.5" fontWeight="700" fill="#DC2626">Bingham Plastic (τ_y)</text>
        </>
      );

    case 'cm-elastic-continua':
      return (
        <>
          <text x="16" y="22" fontSize="11" fontWeight="700" fill="#0F172A">
            Isotropic Linear Elasticity: σ = λ(tr ε)I + 2με
          </text>
          <rect x="24" y="42" width="146" height="138" rx="8" fill="#EFF6FF" stroke="#93C5FD" />
          <text x="97" y="60" fontSize="10" fontWeight="700" fill="#1D4ED8" textAnchor="middle">
            Volumetric K = λ + ⅔μ
          </text>
          <rect x="64" y="78" width="64" height="64" fill="none" stroke="#94A3B8" strokeDasharray="4 3" />
          <rect x="74" y="88" width="44" height="44" fill="#BFDBFE" stroke="#2563EB" strokeWidth="2" />
          <text x="97" y="168" fontSize="9.5" fill="#1E40AF" textAnchor="middle">p = −K (∇·u)</text>

          <rect x="190" y="42" width="150" height="138" rx="8" fill="#ECFDF5" stroke="#6EE7B7" />
          <text x="265" y="60" fontSize="10" fontWeight="700" fill="#047857" textAnchor="middle">
            Shear Modulus μ = G
          </text>
          <polygon points="226,136 286,136 304,84 244,84" fill="#A7F3D0" stroke="#059669" strokeWidth="2" />
          <text x="265" y="168" fontSize="9.5" fill="#047857" textAnchor="middle">σ_dev = 2μ ε_dev</text>
        </>
      );

    case 'cm-fluid-mechanics':
      return (
        <>
          <text x="16" y="22" fontSize="11" fontWeight="700" fill="#0F172A">
            Fluids Cannot Sustain Static Shear Stress: τ → Continuous Flow
          </text>
          <line x1="40" y1="162" x2="320" y2="162" stroke="#334155" strokeWidth="2.5" />
          <line x1="40" y1="62" x2="320" y2="62" stroke="#2563EB" strokeWidth="3" />
          <text x="180" y="52" fontSize="10" fontWeight="700" fill="#2563EB" textAnchor="middle">
            Shear Force F → Moving Plate Velocity U
          </text>
          {[82, 102, 122, 142].map((y, idx) => {
            const len = (162 - y) * 1.4;
            return (
              <line key={idx} x1="90" y1={y} x2={90 + len} y2={y} stroke="#059669" strokeWidth="2.4" />
            );
          })}
          <line x1="90" y1="162" x2="230" y2="62" stroke="#DC2626" strokeWidth="2" strokeDasharray="4 3" />
          <text x="242" y="118" fontSize="10" fontWeight="700" fill="#059669">du/dy ∝ τ</text>
        </>
      );

    case 'cm-ideal-fluid':
      return (
        <>
          <text x="16" y="22" fontSize="11" fontWeight="700" fill="#0F172A">
            Ideal Fluid: μ = 0 ⇒ Isotropic Pressure σ = −p I
          </text>
          <path d="M 38 78 Q 160 76 322 52" fill="none" stroke="#2563EB" strokeWidth="2" />
          <path d="M 38 144 Q 160 144 322 170" fill="none" stroke="#2563EB" strokeWidth="2" />
          <ellipse cx="180" cy="112" rx="46" ry="18" fill="#EFF6FF" stroke="#1E293B" strokeWidth="2.2" />
          <line x1="180" y1="94" x2="180" y2="70" stroke="#DC2626" strokeWidth="2" />
          <line x1="180" y1="130" x2="180" y2="154" stroke="#DC2626" strokeWidth="2" />
          <text x="180" y="116" fontSize="10" fontWeight="700" fill="#1D4ED8" textAnchor="middle">
            Slip Allowed (Zero Shear)
          </text>
        </>
      );

    case 'cm-euler-equations':
      return (
        <>
          <text x="16" y="22" fontSize="11" fontWeight="700" fill="#0F172A">
            Euler Equation: ρ (∂v/∂t + v·∇v) = −∇p + ρg
          </text>
          <rect x="114" y="64" width="132" height="84" rx="8" fill="#EFF6FF" stroke="#2563EB" strokeWidth="2.2" />
          <line x1="60" y1="106" x2="110" y2="106" stroke="#DC2626" strokeWidth="3" />
          <text x="72" y="94" fontSize="10" fontWeight="700" fill="#DC2626">High p₁</text>
          <line x1="250" y1="106" x2="296" y2="106" stroke="#94A3B8" strokeWidth="2" />
          <text x="272" y="94" fontSize="10" fontWeight="700" fill="#475569">Low p₂</text>
          <line x1="140" y1="106" x2="226" y2="106" stroke="#059669" strokeWidth="2.8" />
          <polygon points="226,106 216,101 216,111" fill="#059669" />
          <text x="180" y="172" fontSize="10" fontWeight="700" fill="#047857" textAnchor="middle">
            Pressure gradient −∇p accelerates fluid Dv/Dt
          </text>
        </>
      );

    case 'cm-bernoulli-theorem':
      return (
        <>
          <text x="16" y="22" fontSize="11" fontWeight="700" fill="#0F172A">
            Bernoulli Head Along Streamline: p + ½ρv² + ρgz = const
          </text>
          <path d="M 32 60 L 128 60 Q 180 86 232 60 L 328 60" fill="none" stroke="#1E293B" strokeWidth="2.4" />
          <path d="M 32 162 L 128 162 Q 180 136 232 162 L 328 162" fill="none" stroke="#1E293B" strokeWidth="2.4" />
          <line x1="56" y1="111" x2="112" y2="111" stroke="#2563EB" strokeWidth="2.6" />
          <line x1="146" y1="111" x2="218" y2="111" stroke="#DC2626" strokeWidth="3.2" />
          <text x="80" y="96" fontSize="9.5" fontWeight="700" fill="#2563EB" textAnchor="middle">Slow v₁, High p₁</text>
          <text x="180" y="98" fontSize="9.5" fontWeight="700" fill="#DC2626" textAnchor="middle">Fast v₂, Low p₂</text>
          <text x="180" y="184" fontSize="9.5" fill="#475569" textAnchor="middle">
            Continuity A₁v₁ = A₂v₂ converts pressure energy to kinetic head
          </text>
        </>
      );

    case 'cm-vorticity-circulation':
      return (
        <>
          <text x="16" y="22" fontSize="11" fontWeight="700" fill="#0F172A">
            Vorticity ω = ∇ × v &amp; Kelvin Circulation Γ = ∮ v·dl
          </text>
          <circle cx="136" cy="112" r="56" fill="#EFF6FF" stroke="#2563EB" strokeWidth="2.2" strokeDasharray="5 3" />
          <circle cx="136" cy="112" r="24" fill="#DBEAFE" stroke="#DC2626" strokeWidth="2" />
          <text x="136" y="116" fontSize="10.5" fontWeight="700" fill="#DC2626" textAnchor="middle">ω_z</text>
          <text x="136" y="184" fontSize="9.5" fontWeight="700" fill="#1D4ED8" textAnchor="middle">
            Γ = ∬ ω·dS (Stokes)
          </text>
          <rect x="218" y="64" width="124" height="92" rx="8" fill="#ECFDF5" stroke="#6EE7B7" />
          <text x="280" y="96" fontSize="10" fontWeight="700" fill="#047857" textAnchor="middle">
            Kelvin’s Theorem
          </text>
          <text x="280" y="116" fontSize="9.5" fill="#065F46" textAnchor="middle">
            DΓ/Dt = 0 in ideal
          </text>
          <text x="280" y="132" fontSize="9.5" fill="#065F46" textAnchor="middle">
            barotropic flow
          </text>
        </>
      );

    case 'cm-navier-stokes':
      return (
        <>
          <text x="16" y="22" fontSize="11" fontWeight="700" fill="#0F172A">
            Navier-Stokes: ρ(∂v/∂t + v·∇v) = −∇p + μ∇²v + ρg
          </text>
          <rect x="34" y="48" width="292" height="128" rx="8" fill="#F8FAFC" stroke="#CBD5E1" />
          <text x="180" y="76" fontSize="10.5" fontWeight="700" fill="#1D4ED8" textAnchor="middle">
            Inertia (v·∇v) vs. Viscous Diffusion (ν∇²v)
          </text>
          <rect x="52" y="94" width="116" height="60" rx="6" fill="#DBEAFE" stroke="#2563EB" />
          <text x="110" y="118" fontSize="10" fontWeight="700" fill="#1E40AF" textAnchor="middle">Low Re ≪ 1</text>
          <text x="110" y="136" fontSize="9" fill="#1E40AF" textAnchor="middle">Stokes Viscous Laminar</text>

          <rect x="192" y="94" width="116" height="60" rx="6" fill="#FEE2E2" stroke="#DC2626" />
          <text x="250" y="118" fontSize="10" fontWeight="700" fill="#B91C1C" textAnchor="middle">High Re ≫ 1</text>
          <text x="250" y="136" fontSize="9" fill="#B91C1C" textAnchor="middle">Inertial &amp; Turbulent</text>
        </>
      );

    case 'cm-viscous-flow':
      return (
        <>
          <text x="16" y="22" fontSize="11" fontWeight="700" fill="#0F172A">
            Poiseuille Parabolic Channel Profile: u(y) ∝ h² − y²
          </text>
          <line x1="40" y1="54" x2="320" y2="54" stroke="#1E293B" strokeWidth="3" />
          <line x1="40" y1="168" x2="320" y2="168" stroke="#1E293B" strokeWidth="3" />
          <line x1="112" y1="54" x2="112" y2="168" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="4 3" />
          <path d="M 112 54 Q 290 111 112 168" fill="#DBEAFE" fillOpacity="0.6" stroke="#2563EB" strokeWidth="2.6" />
          <line x1="112" y1="111" x2="198" y2="111" stroke="#DC2626" strokeWidth="2.5" />
          <text x="210" y="115" fontSize="10" fontWeight="700" fill="#DC2626">u_max</text>
          <text x="180" y="186" fontSize="9.5" fill="#475569" textAnchor="middle">No-slip u(±h) = 0; wall shear τ_w largest at boundaries</text>
        </>
      );

    case 'cm-boundary-conditions':
      return (
        <>
          <text x="16" y="22" fontSize="11" fontWeight="700" fill="#0F172A">
            Boundary Conditions: No-Slip, Traction &amp; Kinematic Walls
          </text>
          <line x1="36" y1="154" x2="324" y2="154" stroke="#1E293B" strokeWidth="3" />
          <path d="M 36 154 C 120 154 200 110 324 88" fill="none" stroke="#2563EB" strokeWidth="2.2" strokeDasharray="5 3" />
          <text x="242" y="76" fontSize="9.5" fontWeight="700" fill="#1D4ED8">Boundary layer δ(x)</text>
          {[76, 98, 120, 142].map((y, idx) => (
            <line key={idx} x1="250" y1={y} x2={250 + (154 - y) * 0.7} y2={y} stroke="#059669" strokeWidth="2.2" />
          ))}
          <text x="180" y="176" fontSize="9.5" fontWeight="700" fill="#0F172A" textAnchor="middle">
            Viscous fluid: v = v_wall (no-slip); Solid surface: t = t̄
          </text>
        </>
      );

    case 'cm-waves-continuous':
    default:
      return (
        <>
          <text x="16" y="22" fontSize="11" fontWeight="700" fill="#0F172A">
            Continuum Waves: Faster Longitudinal P vs. Transverse S
          </text>
          <rect x="26" y="42" width="308" height="58" rx="6" fill="#EFF6FF" stroke="#93C5FD" />
          <text x="40" y="62" fontSize="10" fontWeight="700" fill="#1D4ED8">P-Wave: c_P = √((λ+2μ)/ρ)</text>
          {[60, 86, 102, 118, 150, 184, 200, 216, 250, 286, 304].map((x, idx) => (
            <line key={idx} x1={x} y1="70" x2={x} y2="94" stroke="#2563EB" strokeWidth="2" />
          ))}

          <rect x="26" y="114" width="308" height="68" rx="6" fill="#ECFDF5" stroke="#6EE7B7" />
          <text x="40" y="132" fontSize="10" fontWeight="700" fill="#047857">S-Wave: c_S = √(μ/ρ)</text>
          <path d="M 44 156 Q 82 132 120 156 T 196 156 T 272 156 T 320 156" fill="none" stroke="#059669" strokeWidth="2.6" />
        </>
      );
  }
}

export function ContinuumMechanicsPracticeSvgContent({
  kind,
}: {
  kind: NonNullable<PracticeQuestion['diagram']>['kind'];
}) {
  if (kind === 'cm-cauchy-tetrahedron') {
    return (
      <>
        <text x="12" y="18" fontSize="10" fontWeight="700" fill="#0F172A">
          2D Stress State: σ_xx = 80 MPa, σ_yy = 20 MPa, τ_xy = 40 MPa
        </text>
        <rect x="90" y="46" width="84" height="84" fill="#EFF6FF" stroke="#1E293B" strokeWidth="2" />
        <line x1="174" y1="88" x2="226" y2="88" stroke="#2563EB" strokeWidth="2.5" />
        <polygon points="226,88 218,84 218,92" fill="#2563EB" />
        <text x="232" y="92" fontSize="9.5" fontWeight="700" fill="#2563EB">80 MPa</text>
        <line x1="132" y1="46" x2="132" y2="20" stroke="#059669" strokeWidth="2.2" />
        <text x="140" y="32" fontSize="9.5" fontWeight="700" fill="#059669">20 MPa</text>
        <line x1="180" y1="118" x2="180" y2="62" stroke="#DC2626" strokeWidth="2.2" />
        <text x="188" y="64" fontSize="9.5" fontWeight="700" fill="#DC2626">τ_xy = 40 MPa</text>
        <text x="160" y="166" fontSize="9.5" fontWeight="700" fill="#334155" textAnchor="middle">
          Find σ₁ = ½(σ_x+σ_y) + √[(½(σ_x−σ_y))² + τ_xy²]
        </text>
      </>
    );
  }

  if (kind === 'cm-venturi-bernoulli') {
    return (
      <>
        <text x="12" y="18" fontSize="10" fontWeight="700" fill="#0F172A">
          Horizontal Venturi Contraction (ρ = 1000 kg/m³)
        </text>
        <path d="M 24 48 L 106 48 Q 160 80 214 48 L 296 48" fill="none" stroke="#1E293B" strokeWidth="2.2" />
        <path d="M 24 140 L 106 140 Q 160 108 214 140 L 296 140" fill="none" stroke="#1E293B" strokeWidth="2.2" />
        <line x1="48" y1="94" x2="96" y2="94" stroke="#2563EB" strokeWidth="2.6" />
        <text x="72" y="84" fontSize="9.5" fontWeight="700" fill="#2563EB" textAnchor="middle">A₁, v₁=2 m/s</text>
        <line x1="136" y1="94" x2="192" y2="94" stroke="#DC2626" strokeWidth="2.8" />
        <text x="160" y="82" fontSize="9.5" fontWeight="700" fill="#DC2626" textAnchor="middle">A₂=A₁/2, v₂=?</text>
        <text x="160" y="170" fontSize="9.5" fontWeight="700" fill="#334155" textAnchor="middle">
          Steady incompressible continuity + Bernoulli pressure drop Δp
        </text>
      </>
    );
  }

  // cm-poiseuille-profile
  return (
    <>
      <text x="12" y="18" fontSize="10" fontWeight="700" fill="#0F172A">
        Viscous Channel Flow Between Stationary Plates
      </text>
      <line x1="36" y1="46" x2="284" y2="46" stroke="#1E293B" strokeWidth="2.5" />
      <line x1="36" y1="142" x2="284" y2="142" stroke="#1E293B" strokeWidth="2.5" />
      <path d="M 96 46 Q 260 94 96 142" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2.4" />
      <line x1="96" y1="94" x2="178" y2="94" stroke="#DC2626" strokeWidth="2.5" />
      <text x="184" y="98" fontSize="9.5" fontWeight="700" fill="#DC2626">u_max = 1.5 m/s</text>
      <text x="160" y="168" fontSize="9.5" fontWeight="700" fill="#334155" textAnchor="middle">
        For parabolic Poiseuille flow u(y), what is mean speed u_mean / u_max?
      </text>
    </>
  );
}
