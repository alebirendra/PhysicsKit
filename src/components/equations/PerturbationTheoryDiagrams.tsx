export const PERTURBATION_THEORY_DIAGRAM_KINDS = new Set([
  'pt-intro-methods',
  'pt-small-parameters',
  'pt-regular-perturbation',
  'pt-first-order',
  'pt-higher-order',
  'pt-secular-terms',
  'pt-lindstedt-poincare',
  'pt-multiple-scale',
  'pt-averaging-methods',
  'pt-canonical-perturbation',
  'pt-adiabatic-invariants',
  'pt-resonance-nonlinear',
]);

export function PerturbationTheoryTopicSvgContent({
  kind,
}: {
  kind: string;
}) {
  return (
    <>
      {kind === 'pt-intro-methods' && (
        <>
          <rect x="20" y="24" width="112" height="62" rx="8" fill="#EFF6FF" stroke="#2563EB" strokeWidth="1.8" />
          <text x="76" y="45" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#1D4ED8">
            Solvable H₀
          </text>
          <text x="76" y="61" textAnchor="middle" fontSize="9.5" fill="#334155">
            Exact orbit x₀(t)
          </text>
          <text x="76" y="75" textAnchor="middle" fontSize="9" fill="#64748B">
            Order ε⁰
          </text>

          <line x1="132" y1="55" x2="178" y2="55" stroke="#475569" strokeWidth="1.8" />
          <polygon points="178,55 170,51 170,59" fill="#475569" />
          <text x="155" y="47" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#D97706">
            + ε H₁
          </text>

          <rect x="180" y="24" width="120" height="62" rx="8" fill="#FFFBEB" stroke="#D97706" strokeWidth="1.8" />
          <text x="240" y="45" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#B45309">
            Perturbed System
          </text>
          <text x="240" y="61" textAnchor="middle" fontSize="9.5" fill="#334155">
            x₀ + εx₁ + ε²x₂ + …
          </text>
          <text x="240" y="75" textAnchor="middle" fontSize="9" fill="#64748B">
            Iterative corrections
          </text>

          <path d="M 34 150 Q 95 104 160 128 T 288 118" fill="none" stroke="#94A3B8" strokeWidth="2" strokeDasharray="4 3" />
          <path d="M 34 150 Q 95 96 160 120 T 288 106" fill="none" stroke="#059669" strokeWidth="2.5" />
          <text x="42" y="106" fontSize="9.5" fontWeight="700" fill="#059669">
            Asymptotic series x(t; ε)
          </text>
          <text x="190" y="148" fontSize="9.5" fill="#64748B">
            Base solution x₀(t)
          </text>
        </>
      )}

      {kind === 'pt-small-parameters' && (
        <>
          <line x1="36" y1="146" x2="294" y2="146" stroke="#64748B" strokeWidth="1.5" />
          <line x1="36" y1="22" x2="36" y2="146" stroke="#64748B" strokeWidth="1.5" />
          <rect x="36" y="26" width="96" height="120" fill="#DCFCE7" opacity="0.55" />
          <line x1="132" y1="26" x2="132" y2="146" stroke="#16A34A" strokeWidth="1.4" strokeDasharray="4 3" />
          <path d="M 36 140 Q 95 130 142 104 T 274 28" fill="none" stroke="#2563EB" strokeWidth="2.4" />
          <path d="M 36 140 Q 100 133 175 122 T 280 98" fill="none" stroke="#DC2626" strokeWidth="2" strokeDasharray="5 3" />
          <text x="84" y="42" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#15803D">
            ε ≪ 1 regime
          </text>
          <text x="206" y="42" fontSize="9.5" fontWeight="700" fill="#2563EB">
            Exact ratio δ(ε)
          </text>
          <text x="195" y="88" fontSize="9.5" fontWeight="700" fill="#DC2626">
            Truncated O(ε)
          </text>
          <text x="278" y="160" textAnchor="end" fontSize="10" fill="#334155">
            Dimensionless ε
          </text>
          <text x="42" y="34" fontSize="9.5" fontWeight="700" fill="#0F172A">
            Scale
          </text>
        </>
      )}

      {kind === 'pt-regular-perturbation' && (
        <>
          <line x1="34" y1="148" x2="292" y2="148" stroke="#64748B" strokeWidth="1.5" />
          <line x1="34" y1="22" x2="34" y2="148" stroke="#64748B" strokeWidth="1.5" />
          <path d="M 42 54 Q 150 56 282 62" fill="none" stroke="#2563EB" strokeWidth="2.5" />
          <path d="M 42 54 Q 150 66 282 102" fill="none" stroke="#059669" strokeWidth="2.2" />
          <path d="M 42 54 Q 150 86 282 140" fill="none" stroke="#D97706" strokeWidth="2" strokeDasharray="4 3" />
          <text x="205" y="48" fontSize="9.5" fontWeight="700" fill="#2563EB">
            Exact curve x(ε)
          </text>
          <text x="188" y="82" fontSize="9.5" fontWeight="700" fill="#059669">
            x₀ + εx₁ + ε²x₂
          </text>
          <text x="188" y="130" fontSize="9.5" fontWeight="700" fill="#B45309">
            x₀ + εx₁
          </text>
          <text x="276" y="164" textAnchor="end" fontSize="9.5" fill="#334155">
            ε (regular, smooth limit at ε → 0)
          </text>
        </>
      )}

      {kind === 'pt-first-order' && (
        <>
          <line x1="34" y1="92" x2="294" y2="92" stroke="#94A3B8" strokeWidth="1.4" strokeDasharray="3 3" />
          <line x1="34" y1="22" x2="34" y2="156" stroke="#64748B" strokeWidth="1.5" />
          <path
            d="M 34 92 C 58 34, 82 34, 106 92 C 130 150, 154 150, 178 92 C 202 34, 226 34, 250 92 C 266 130, 280 130, 294 92"
            fill="none"
            stroke="#2563EB"
            strokeWidth="2.3"
          />
          <path
            d="M 34 92 C 56 44, 78 44, 102 92 C 126 140, 148 140, 172 92 C 196 44, 218 44, 242 92 C 260 128, 276 128, 294 92"
            fill="none"
            stroke="#DC2626"
            strokeWidth="2"
            strokeDasharray="5 3"
          />
          <line x1="70" y1="48" x2="70" y2="62" stroke="#059669" strokeWidth="2.2" />
          <circle cx="70" cy="48" r="3" fill="#2563EB" />
          <circle cx="70" cy="62" r="3" fill="#DC2626" />
          <text x="80" y="34" fontSize="9.5" fontWeight="700" fill="#059669">
            ε x₁(t) shift
          </text>
          <text x="195" y="30" fontSize="9.5" fontWeight="700" fill="#2563EB">
            x₀(t)
          </text>
          <text x="234" y="30" fontSize="9.5" fontWeight="700" fill="#DC2626">
            x₀ + εx₁
          </text>
        </>
      )}

      {kind === 'pt-higher-order' && (
        <>
          <line x1="38" y1="146" x2="294" y2="146" stroke="#64748B" strokeWidth="1.5" />
          <line x1="38" y1="22" x2="38" y2="146" stroke="#64748B" strokeWidth="1.5" />
          <polyline
            points="58,42 98,74 138,104 178,126 218,128 258,106 286,70"
            fill="none"
            stroke="#4F46E5"
            strokeWidth="2.3"
          />
          {[
            [58, 42, 'N=0'],
            [98, 74, '1'],
            [138, 104, '2'],
            [178, 126, '3'],
            [218, 128, 'N*'],
            [258, 106, '5'],
            [286, 70, '6'],
          ].map(([cx, cy, lbl], idx) => (
            <g key={idx}>
              <circle cx={Number(cx)} cy={Number(cy)} r="4" fill={idx === 4 ? '#059669' : '#4F46E5'} />
              <text x={Number(cx)} y={Number(cy) - 8} textAnchor="middle" fontSize="9" fontWeight="700" fill={idx === 4 ? '#059669' : '#334155'}>
                {lbl}
              </text>
            </g>
          ))}
          <text x="218" y="160" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#059669">
            Optimal asymptotic truncation N* ~ 1/ε
          </text>
          <text x="14" y="32" fontSize="9.5" fontWeight="700" fill="#0F172A">
            |Error|
          </text>
        </>
      )}

      {kind === 'pt-secular-terms' && (
        <>
          <line x1="30" y1="92" x2="294" y2="92" stroke="#94A3B8" strokeWidth="1.3" />
          <line x1="30" y1="20" x2="30" y2="156" stroke="#64748B" strokeWidth="1.5" />
          {/* Secular envelope */}
          <line x1="30" y1="74" x2="290" y2="26" stroke="#DC2626" strokeWidth="1.5" strokeDasharray="4 3" />
          <line x1="30" y1="110" x2="290" y2="158" stroke="#DC2626" strokeWidth="1.5" strokeDasharray="4 3" />
          {/* Growing wave */}
          <path
            d="M 30 92 Q 46 72 62 92 T 94 92 T 126 92 Q 142 54 158 92 T 190 92 T 222 92 Q 238 34 254 92 T 286 92"
            fill="none"
            stroke="#DC2626"
            strokeWidth="2.1"
          />
          {/* Bounded exact wave */}
          <path
            d="M 30 92 Q 46 68 62 92 T 94 92 T 126 92 T 158 92 T 190 92 T 222 92 T 254 92 T 286 92"
            fill="none"
            stroke="#2563EB"
            strokeWidth="2.2"
          />
          <text x="180" y="30" fontSize="9.5" fontWeight="700" fill="#DC2626">
            Secular growth ∝ ε t sin(ω₀t)
          </text>
          <text x="54" y="148" fontSize="9.5" fontWeight="700" fill="#2563EB">
            Bounded exact orbit
          </text>
        </>
      )}

      {kind === 'pt-lindstedt-poincare' && (
        <>
          <line x1="30" y1="96" x2="294" y2="96" stroke="#94A3B8" strokeWidth="1.3" />
          <line x1="30" y1="22" x2="30" y2="152" stroke="#64748B" strokeWidth="1.5" />
          <path
            d="M 30 50 C 56 50, 68 142, 94 142 C 120 142, 132 50, 158 50 C 184 50, 196 142, 222 142 C 248 142, 260 50, 286 50"
            fill="none"
            stroke="#94A3B8"
            strokeWidth="1.8"
            strokeDasharray="4 3"
          />
          <path
            d="M 30 50 C 50 50, 60 142, 80 142 C 100 142, 110 50, 130 50 C 150 50, 160 142, 180 142 C 200 142, 210 50, 230 50 C 250 50, 260 142, 280 142"
            fill="none"
            stroke="#059669"
            strokeWidth="2.5"
          />
          <text x="42" y="34" fontSize="9.5" fontWeight="700" fill="#059669">
            Strained time τ = (ω₀ + εω₁) t
          </text>
          <text x="176" y="158" fontSize="9.5" fill="#64748B">
            Unperturbed ω₀ t
          </text>
        </>
      )}

      {kind === 'pt-multiple-scale' && (
        <>
          <line x1="28" y1="92" x2="294" y2="92" stroke="#94A3B8" strokeWidth="1.3" />
          <line x1="28" y1="20" x2="28" y2="156" stroke="#64748B" strokeWidth="1.5" />
          {/* Slow envelope */}
          <path d="M 28 76 C 95 72, 145 36, 290 34" fill="none" stroke="#D97706" strokeWidth="2.2" strokeDasharray="5 3" />
          <path d="M 28 108 C 95 112, 145 148, 290 150" fill="none" stroke="#D97706" strokeWidth="2.2" strokeDasharray="5 3" />
          {/* Fast modulated wave */}
          <path
            d="M 28 92 Q 38 78 48 92 T 68 92 T 88 92 Q 98 62 108 92 T 128 92 Q 138 46 148 92 T 168 92 Q 178 36 188 92 T 208 92 T 228 92 T 248 92 T 268 92 T 288 92"
            fill="none"
            stroke="#2563EB"
            strokeWidth="2"
          />
          <text x="195" y="27" fontSize="9.5" fontWeight="700" fill="#B45309">
            Slow envelope A(T₁ = εt)
          </text>
          <text x="44" y="148" fontSize="9.5" fontWeight="700" fill="#2563EB">
            Fast carrier T₀ = t
          </text>
        </>
      )}

      {kind === 'pt-averaging-methods' && (
        <>
          <rect x="28" y="24" width="264" height="128" rx="8" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.2" />
          <line x1="42" y1="128" x2="278" y2="128" stroke="#64748B" strokeWidth="1.4" />
          {/* High frequency jitter around smooth averaged trajectory */}
          <path
            d="M 46 112 C 88 80, 165 62, 272 52"
            fill="none"
            stroke="#059669"
            strokeWidth="2.8"
          />
          <path
            d="M 46 112 L 56 100 L 66 108 L 76 88 L 86 96 L 96 78 L 106 88 L 116 72 L 126 82 L 136 67 L 146 77 L 156 64 L 166 73 L 176 60 L 186 69 L 196 57 L 206 66 L 216 55 L 226 63 L 236 53 L 246 61 L 256 51 L 266 58 L 274 49"
            fill="none"
            stroke="#2563EB"
            strokeWidth="1.6"
          />
          <text x="64" y="46" fontSize="9.5" fontWeight="700" fill="#059669">
            Averaged drift ⟨f(ā, φ)⟩_φ
          </text>
          <text x="164" y="108" fontSize="9.5" fontWeight="700" fill="#2563EB">
            Exact oscillating state a(t)
          </text>
        </>
      )}

      {kind === 'pt-canonical-perturbation' && (
        <>
          <line x1="36" y1="142" x2="290" y2="142" stroke="#64748B" strokeWidth="1.5" />
          <line x1="36" y1="22" x2="36" y2="142" stroke="#64748B" strokeWidth="1.5" />
          {/* Rippling bare action J */}
          <path
            d="M 40 76 Q 60 54 80 76 T 120 76 T 160 76 T 200 76 T 240 76 T 280 76"
            fill="none"
            stroke="#DC2626"
            strokeWidth="2"
          />
          {/* Flat transformed action J' */}
          <line x1="40" y1="76" x2="282" y2="76" stroke="#059669" strokeWidth="2.8" />
          <text x="160" y="42" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#DC2626">
            Old action J(θ) ripples via ε H₁
          </text>
          <text x="160" y="106" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#059669">
            New action J′ = J − ε ∂S₁/∂θ ≈ const
          </text>
          <text x="284" y="156" textAnchor="end" fontSize="9.5" fill="#334155">
            Angle θ
          </text>
        </>
      )}

      {kind === 'pt-adiabatic-invariants' && (
        <>
          <ellipse cx="102" cy="88" rx="64" ry="32" fill="#DBEAFE" fillOpacity="0.45" stroke="#2563EB" strokeWidth="2.2" />
          <ellipse cx="218" cy="88" rx="40" ry="51" fill="#D1FAE5" fillOpacity="0.45" stroke="#059669" strokeWidth="2.2" />
          <line x1="168" y1="30" x2="178" y2="30" stroke="#475569" strokeWidth="1.6" />
          <polygon points="178,30 171,26 171,34" fill="#475569" />
          <text x="172" y="21" textAnchor="middle" fontSize="9" fontWeight="700" fill="#334155">
            Slow ω₁ → ω₂
          </text>
          <text x="102" y="92" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#1D4ED8">
            Area 2π I₁
          </text>
          <text x="218" y="92" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#047857">
            Area 2π I₂ = 2π I₁
          </text>
          <text x="160" y="158" textAnchor="middle" fontSize="9.5" fill="#475569">
            Energy E ∝ ω changes, while action I = E/ω stays invariant
          </text>
        </>
      )}

      {kind === 'pt-resonance-nonlinear' && (
        <>
          <line x1="36" y1="148" x2="294" y2="148" stroke="#64748B" strokeWidth="1.5" />
          <line x1="36" y1="20" x2="36" y2="148" stroke="#64748B" strokeWidth="1.5" />
          {/* Backbone */}
          <path d="M 142 148 Q 162 96 232 34" fill="none" stroke="#94A3B8" strokeWidth="1.6" strokeDasharray="4 3" />
          {/* Bent hardening curve */}
          <path d="M 46 136 Q 134 114 218 42" fill="none" stroke="#2563EB" strokeWidth="2.5" />
          <path d="M 218 42 Q 186 84 166 112" fill="none" stroke="#DC2626" strokeWidth="2" strokeDasharray="4 3" />
          <path d="M 166 112 Q 214 128 286 138" fill="none" stroke="#2563EB" strokeWidth="2.5" />
          {/* Jump arrows */}
          <line x1="218" y1="46" x2="218" y2="112" stroke="#D97706" strokeWidth="1.8" strokeDasharray="2 2" />
          <polygon points="218,116 214,108 222,108" fill="#D97706" />
          <text x="234" y="34" fontSize="9.5" fontWeight="700" fill="#64748B">
            Backbone
          </text>
          <text x="64" y="42" fontSize="9.5" fontWeight="700" fill="#DC2626">
            Dashed = unstable overhang
          </text>
          <text x="288" y="162" textAnchor="end" fontSize="9.5" fill="#334155">
            Drive Ω
          </text>
          <text x="16" y="30" fontSize="9.5" fontWeight="700" fill="#0F172A">
            A
          </text>
        </>
      )}
    </>
  );
}

export function PerturbationTheoryPracticeSvgContent({
  kind,
}: {
  kind: string;
}) {
  return (
    <>
      {kind === 'pt-secular-lindstedt' && (
        <>
          <line x1="36" y1="100" x2="294" y2="100" stroke="#94A3B8" strokeWidth="1.4" />
          <line x1="36" y1="22" x2="36" y2="164" stroke="#64748B" strokeWidth="1.6" />
          <line x1="36" y1="80" x2="290" y2="30" stroke="#DC2626" strokeWidth="1.5" strokeDasharray="4 3" />
          <line x1="36" y1="120" x2="290" y2="170" stroke="#DC2626" strokeWidth="1.5" strokeDasharray="4 3" />
          <path
            d="M 36 100 Q 52 76 68 100 T 100 100 Q 116 56 132 100 T 164 100 Q 180 42 196 100 T 228 100 Q 244 28 260 100 T 292 100"
            fill="none"
            stroke="#DC2626"
            strokeWidth="2"
          />
          <path
            d="M 36 100 Q 51 74 66 100 T 96 100 T 126 100 T 156 100 T 186 100 T 216 100 T 246 100 T 276 100"
            fill="none"
            stroke="#059669"
            strokeWidth="2.3"
          />
          <text x="48" y="36" fontSize="10" fontWeight="700" fill="#DC2626">
            Regular x₀ + εx₁ (blow-up)
          </text>
          <text x="48" y="156" fontSize="10" fontWeight="700" fill="#059669">
            Lindstedt–Poincaré (bounded, ω = ω₀ + εω₁)
          </text>
        </>
      )}

      {kind === 'pt-adiabatic-phase-area' && (
        <>
          <ellipse cx="98" cy="96" rx="56" ry="30" fill="#DBEAFE" fillOpacity="0.5" stroke="#2563EB" strokeWidth="2.2" />
          <ellipse cx="222" cy="96" rx="32" ry="52.5" fill="#D1FAE5" fillOpacity="0.5" stroke="#059669" strokeWidth="2.2" />
          <text x="98" y="99" textAnchor="middle" fontSize="10" fontWeight="700" fill="#1D4ED8">
            ω₁ = 2 rad/s
          </text>
          <text x="222" y="99" textAnchor="middle" fontSize="10" fontWeight="700" fill="#047857">
            ω₂ = 6 rad/s
          </text>
          <text x="98" y="144" textAnchor="middle" fontSize="9.5" fill="#334155">
            E₁ = 5.0 J
          </text>
          <text x="222" y="164" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#047857">
            E₂ = ? J
          </text>
          <line x1="158" y1="42" x2="184" y2="42" stroke="#475569" strokeWidth="1.8" />
          <polygon points="184,42 176,38 176,46" fill="#475569" />
          <text x="171" y="32" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#475569">
            Slow ramp
          </text>
        </>
      )}

      {kind === 'pt-duffing-resonance-bend' && (
        <>
          <line x1="36" y1="154" x2="294" y2="154" stroke="#64748B" strokeWidth="1.6" />
          <line x1="36" y1="22" x2="36" y2="154" stroke="#64748B" strokeWidth="1.6" />
          <path d="M 140 154 Q 168 102 238 38" fill="none" stroke="#94A3B8" strokeWidth="1.6" strokeDasharray="4 3" />
          <path d="M 48 140 Q 140 118 224 44" fill="none" stroke="#2563EB" strokeWidth="2.4" />
          <path d="M 224 44 Q 190 86 168 118" fill="none" stroke="#DC2626" strokeWidth="2" strokeDasharray="4 3" />
          <path d="M 168 118 Q 218 134 286 144" fill="none" stroke="#2563EB" strokeWidth="2.4" />
          <line x1="186" y1="24" x2="186" y2="154" stroke="#059669" strokeWidth="1.4" strokeDasharray="3 3" />
          <circle cx="186" cy="70" r="4" fill="#2563EB" />
          <circle cx="186" cy="96" r="4" fill="#DC2626" />
          <circle cx="186" cy="122" r="4" fill="#2563EB" />
          <text x="192" y="34" fontSize="9.5" fontWeight="700" fill="#059669">
            Ω in overhang (3 roots)
          </text>
          <text x="140" y="168" textAnchor="middle" fontSize="9.5" fill="#334155">
            ω₀
          </text>
          <text x="288" y="168" textAnchor="end" fontSize="9.5" fill="#334155">
            Ω
          </text>
        </>
      )}
    </>
  );
}
