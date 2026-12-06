import type { PracticeQuestion, TopicDiagramSpec } from '../../types/physics';

export const CELESTIAL_MECHANICS_DIAGRAM_KINDS = new Set<string>([
  'cel-two-three-body',
  'cel-nbody-problem',
  'cel-cr3bp',
  'cel-lagrange-points',
  'cel-hill-regions',
  'cel-roche-limit',
  'cel-tidal-interactions',
  'cel-orbital-perturbations',
  'cel-secular-perturbations',
  'cel-orbital-resonances',
  'cel-planetary-stability',
]);

function Arrow({
  x1,
  y1,
  x2,
  y2,
  color,
  strokeWidth = 2.1,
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
        strokeDasharray={dashed ? '4 3' : undefined}
        markerEnd={`url(#${id})`}
        strokeLinecap="round"
      />
    </g>
  );
}

export function CelestialMechanicsTopicSvgContent({
  kind,
  w,
}: {
  kind: TopicDiagramSpec['kind'];
  w: number;
  h: number;
}) {
  if (kind === 'cel-two-three-body') {
    return (
      <>
        <text x={w / 2} y="19" fontSize="11" fontWeight="700" fill="#0F172A" textAnchor="middle">
          Integrable 2-Body vs. Non-Integrable 3-Body Systems
        </text>
        <rect x="14" y="30" width="156" height="154" rx="8" fill="#EFF6FF" stroke="#93C5FD" />
        <text x="92" y="47" fontSize="10" fontWeight="700" fill="#1D4ED8" textAnchor="middle">
          Two-Body Barycentric
        </text>
        <ellipse cx="92" cy="108" rx="34" ry="22" fill="none" stroke="#3B82F6" strokeWidth="1.6" strokeDasharray="3 3" />
        <ellipse cx="92" cy="108" rx="60" ry="38" fill="none" stroke="#F59E0B" strokeWidth="1.8" />
        <line x1="60" y1="98" x2="148" y2="125" stroke="#64748B" strokeWidth="1.3" strokeDasharray="3 2" />
        <circle cx="92" cy="108" r="3" fill="#0F172A" />
        <circle cx="60" cy="98" r="7.5" fill="#2563EB" />
        <circle cx="148" cy="125" r="5" fill="#F59E0B" />
        <text x="92" y="165" fontSize="9.5" fill="#1E3A8A" textAnchor="middle">
          m₁r₁ = m₂r₂ (100% integrable)
        </text>

        <rect x="184" y="30" width="162" height="154" rx="8" fill="#FFF7ED" stroke="#FDBA74" />
        <text x="265" y="47" fontSize="10" fontWeight="700" fill="#C2410C" textAnchor="middle">
          Three-Body Figure-8
        </text>
        <path
          d="M 210 110 C 210 72, 260 72, 265 110 C 270 148, 320 148, 320 110 C 320 72, 270 72, 265 110 C 260 148, 210 148, 210 110"
          fill="none"
          stroke="#EA580C"
          strokeWidth="2.1"
        />
        <circle cx="216" cy="96" r="5.5" fill="#0EA5E9" />
        <circle cx="265" cy="110" r="5.5" fill="#F59E0B" />
        <circle cx="314" cy="124" r="5.5" fill="#E11D48" />
        <text x="265" y="165" fontSize="9.5" fill="#9A3412" textAnchor="middle">
          Coupled r_ij⁻¹ pairs (No analytic闭 form)
        </text>
      </>
    );
  }

  if (kind === 'cel-nbody-problem') {
    const pts = [
      { x: 64, y: 76, r: 8, c: '#2563EB', l: 'm₁' },
      { x: 146, y: 58, r: 6.5, c: '#F59E0B', l: 'm₂' },
      { x: 128, y: 144, r: 7, c: '#E11D48', l: 'm₃' },
      { x: 56, y: 138, r: 5.5, c: '#7C3AED', l: 'm₄' },
    ];
    return (
      <>
        <text x={w / 2} y="19" fontSize="11" fontWeight="700" fill="#0F172A" textAnchor="middle">
          N-Body Pairwise Forces & Virial Equilibrium
        </text>
        <rect x="16" y="30" width="166" height="154" rx="8" fill="#F8FAFC" stroke="#CBD5E1" />
        {pts.map((p1, i) =>
          pts.slice(i + 1).map((p2, j) => (
            <line
              key={`${i}-${j}`}
              x1={p1.x}
              y1={p1.y}
              x2={p2.x}
              y2={p2.y}
              stroke="#94A3B8"
              strokeWidth="1.2"
              strokeDasharray="3 2"
            />
          )),
        )}
        <circle cx="102" cy="102" r="3.5" fill="#0F172A" />
        <text x="108" y="106" fontSize="9" fontWeight="700" fill="#0F172A">COM</text>
        {pts.map((p) => (
          <g key={p.l}>
            <circle cx={p.x} cy={p.y} r={p.r} fill={p.c} />
            <text x={p.x + p.r + 3} y={p.y + 3} fontSize="9.5" fontWeight="700" fill={p.c}>{p.l}</text>
          </g>
        ))}
        <text x="99" y="172" fontSize="9.5" fill="#334155" textAnchor="middle">
          N(N−1)/2 pairwise couplings
        </text>

        <rect x="194" y="30" width="152" height="154" rx="8" fill="#EFF6FF" stroke="#93C5FD" />
        <text x="270" y="48" fontSize="10" fontWeight="700" fill="#1D4ED8" textAnchor="middle">
          Virial Balance: 2K + U = 0
        </text>
        <line x1="212" y1="112" x2="332" y2="112" stroke="#64748B" strokeWidth="1.4" />
        <rect x="224" y="76" width="26" height="36" rx="2" fill="#10B981" />
        <text x="237" y="70" fontSize="9.5" fontWeight="700" fill="#047857" textAnchor="middle">+K</text>
        <rect x="260" y="112" width="26" height="58" rx="2" fill="#EF4444" />
        <text x="273" y="180" fontSize="9.5" fontWeight="700" fill="#B91C1C" textAnchor="middle">U = −2K</text>
        <rect x="296" y="112" width="26" height="36" rx="2" fill="#3B82F6" />
        <text x="309" y="159" fontSize="9.5" fontWeight="700" fill="#1D4ED8" textAnchor="middle">E = −K</text>
      </>
    );
  }

  if (kind === 'cel-cr3bp') {
    return (
      <>
        <text x={w / 2} y="19" fontSize="11" fontWeight="700" fill="#0F172A" textAnchor="middle">
          Synodic Rotating CR3BP Geometry (ω = 1)
        </text>
        <line x1="26" y1="114" x2="336" y2="114" stroke="#94A3B8" strokeWidth="1.4" />
        <line x1="154" y1="32" x2="154" y2="184" stroke="#94A3B8" strokeWidth="1.4" />
        <circle cx="154" cy="114" r="3" fill="#0F172A" />
        <text x="159" y="126" fontSize="9" fill="#334155">COM</text>

        <circle cx="116" cy="114" r="14" fill="#2563EB" />
        <text x="116" y="142" fontSize="10" fontWeight="700" fill="#1D4ED8" textAnchor="middle">m₁ = 1−μ</text>
        <text x="116" y="154" fontSize="9" fill="#475569" textAnchor="middle">(−μ, 0)</text>

        <circle cx="268" cy="114" r="8" fill="#F59E0B" />
        <text x="268" y="142" fontSize="10" fontWeight="700" fill="#B45309" textAnchor="middle">m₂ = μ</text>
        <text x="268" y="154" fontSize="9" fill="#475569" textAnchor="middle">(1−μ, 0)</text>

        <circle cx="212" cy="60" r="4.5" fill="#E11D48" />
        <line x1="116" y1="114" x2="212" y2="60" stroke="#3B82F6" strokeWidth="1.4" strokeDasharray="3 2" />
        <line x1="268" y1="114" x2="212" y2="60" stroke="#F59E0B" strokeWidth="1.4" strokeDasharray="3 2" />
        <text x="152" y="78" fontSize="9.5" fontWeight="700" fill="#2563EB">r₁</text>
        <text x="247" y="83" fontSize="9.5" fontWeight="700" fill="#D97706">r₂</text>
        <Arrow x1={212} y1={60} x2={176} y2={48} color="#059669" id="cr3bp-v" />
        <text x="165" y="42" fontSize="9.5" fontWeight="700" fill="#059669">v_syn</text>

        <rect x="24" y="166" width="312" height="22" rx="4" fill="#ECFDF5" stroke="#A7F3D0" />
        <text x="180" y="180" fontSize="10" fontWeight="700" fill="#047857" textAnchor="middle">
          Jacobi Invariant: C_J = 2Ω_eff(x, y) − (ẋ² + ẏ²) = const
        </text>
      </>
    );
  }

  if (kind === 'cel-lagrange-points') {
    return (
      <>
        <text x={w / 2} y="19" fontSize="11" fontWeight="700" fill="#0F172A" textAnchor="middle">
          Five Equilibrium Lagrange Points (L₁ – L₅)
        </text>
        <circle cx="162" cy="112" r="56" fill="none" stroke="#CBD5E1" strokeWidth="1.3" strokeDasharray="4 3" />
        <line x1="28" y1="112" x2="332" y2="112" stroke="#94A3B8" strokeWidth="1.2" />
        <polygon points="154,112 224,112 189,52" fill="none" stroke="#10B981" strokeWidth="1.3" strokeDasharray="3 2" />
        <polygon points="154,112 224,112 189,172" fill="none" stroke="#10B981" strokeWidth="1.3" strokeDasharray="3 2" />

        <circle cx="154" cy="112" r="12" fill="#2563EB" />
        <text x="154" y="116" fontSize="9" fontWeight="700" fill="#FFFFFF" textAnchor="middle">m₁</text>
        <circle cx="224" cy="112" r="6.5" fill="#F59E0B" />
        <text x="234" y="125" fontSize="9" fontWeight="700" fill="#B45309">m₂</text>

        <circle cx="201" cy="112" r="4" fill="#DC2626" />
        <text x="201" y="102" fontSize="9.5" fontWeight="700" fill="#DC2626" textAnchor="middle">L₁</text>

        <circle cx="256" cy="112" r="4" fill="#DC2626" />
        <text x="260" y="102" fontSize="9.5" fontWeight="700" fill="#DC2626">L₂</text>

        <circle cx="94" cy="112" r="4" fill="#DC2626" />
        <text x="94" y="102" fontSize="9.5" fontWeight="700" fill="#DC2626" textAnchor="middle">L₃</text>

        <circle cx="189" cy="52" r="5" fill="#059669" />
        <text x="198" y="50" fontSize="10" fontWeight="700" fill="#047857">L₄ (60°)</text>

        <circle cx="189" cy="172" r="5" fill="#059669" />
        <text x="198" y="177" fontSize="10" fontWeight="700" fill="#047857">L₅ (−60°)</text>

        <text x="28" y="48" fontSize="9" fontWeight="700" fill="#DC2626">L₁, L₂, L₃: Saddles</text>
        <text x="28" y="64" fontSize="9" fontWeight="700" fill="#047857">L₄, L₅: Stable if μ &lt; 0.0385</text>
      </>
    );
  }

  if (kind === 'cel-hill-regions') {
    return (
      <>
        <text x={w / 2} y="19" fontSize="11" fontWeight="700" fill="#0F172A" textAnchor="middle">
          Hill Zero-Velocity Forbidden Regions (2Ω_eff &lt; C_J)
        </text>
        <rect x="20" y="28" width="320" height="156" rx="8" fill="#E2E8F0" stroke="#94A3B8" />
        {/* Allowed outer ocean + inner dumbbell lobes joined by L1 neck */}
        <path
          d="M 20 28 H 340 V 184 H 20 Z M 95 108 A 70 50 0 1 0 235 108 A 70 50 0 1 0 95 108 Z"
          fill="#F8FAFC"
          fillRule="evenodd"
        />
        <ellipse cx="132" cy="108" rx="46" ry="34" fill="#DBEAFE" stroke="#2563EB" strokeWidth="1.6" />
        <ellipse cx="222" cy="108" rx="30" ry="24" fill="#DBEAFE" stroke="#2563EB" strokeWidth="1.6" />
        <rect x="172" y="99" width="26" height="18" fill="#DBEAFE" />
        <circle cx="128" cy="108" r="10" fill="#1D4ED8" />
        <circle cx="224" cy="108" r="6" fill="#F59E0B" />
        <circle cx="185" cy="108" r="3.5" fill="#DC2626" />
        <text x="185" y="94" fontSize="9.5" fontWeight="700" fill="#DC2626" textAnchor="middle">L₁ neck open</text>
        <text x="275" y="108" fontSize="9.5" fontWeight="700" fill="#334155">Forbidden Ring</text>
        <text x="180" y="176" fontSize="9.5" fontWeight="700" fill="#1E3A8A" textAnchor="middle">
          C_L2 &lt; C_J &lt; C_L1: Inter-body transfer open, outer escape blocked
        </text>
      </>
    );
  }

  if (kind === 'cel-roche-limit') {
    return (
      <>
        <text x={w / 2} y="19" fontSize="11" fontWeight="700" fill="#0F172A" textAnchor="middle">
          Rigid vs. Fluid Roche Limits &amp; Ring Belt Formation
        </text>
        <circle cx="56" cy="112" r="30" fill="#1D4ED8" />
        <text x="56" y="116" fontSize="10" fontWeight="700" fill="#FFFFFF" textAnchor="middle">Primary R_p</text>

        <line x1="138" y1="36" x2="138" y2="176" stroke="#DC2626" strokeWidth="2" strokeDasharray="5 3" />
        <text x="138" y="33" fontSize="9.5" fontWeight="700" fill="#DC2626" textAnchor="middle">d_rigid ≈ 1.26 R_p</text>

        <line x1="232" y1="36" x2="232" y2="176" stroke="#D97706" strokeWidth="2" strokeDasharray="5 3" />
        <text x="232" y="33" fontSize="9.5" fontWeight="700" fill="#D97706" textAnchor="middle">d_fluid ≈ 2.44 R_p</text>

        {/* Disrupted ring pebbles */}
        <circle cx="104" cy="96" r="2.6" fill="#EF4444" />
        <circle cx="112" cy="108" r="2.4" fill="#EF4444" />
        <circle cx="107" cy="122" r="2.8" fill="#EF4444" />
        <circle cx="120" cy="115" r="2.2" fill="#EF4444" />
        <text x="112" y="148" fontSize="8.8" fontWeight="700" fill="#B91C1C" textAnchor="middle">Ring Debris</text>

        {/* Stretched ellipsoid in fluid zone */}
        <ellipse cx="186" cy="112" rx="18" ry="9" fill="#FDE68A" stroke="#D97706" strokeWidth="1.8" />
        <text x="186" y="148" fontSize="8.8" fontWeight="700" fill="#B45309" textAnchor="middle">Stretched Fluid</text>

        {/* Intact moon beyond d_fluid */}
        <circle cx="294" cy="112" r="13" fill="#6EE7B7" stroke="#059669" strokeWidth="1.8" />
        <text x="294" y="148" fontSize="8.8" fontWeight="700" fill="#047857" textAnchor="middle">Intact Moon</text>
      </>
    );
  }

  if (kind === 'cel-tidal-interactions') {
    return (
      <>
        <text x={w / 2} y="19" fontSize="11" fontWeight="700" fill="#0F172A" textAnchor="middle">
          Tidal Phase Lag (δ) &amp; Angular Momentum Transfer
        </text>
        <line x1="40" y1="110" x2="320" y2="110" stroke="#94A3B8" strokeWidth="1.3" strokeDasharray="4 3" />
        <g transform="rotate(-22 126 110)">
          <ellipse cx="126" cy="110" rx="52" ry="30" fill="#BFDBFE" stroke="#2563EB" strokeWidth="1.8" />
        </g>
        <circle cx="126" cy="110" r="26" fill="#1D4ED8" fillOpacity="0.88" />
        <text x="126" y="114" fontSize="9.5" fontWeight="700" fill="#FFFFFF" textAnchor="middle">ω_spin &gt; n</text>

        <path d="M 164 110 A 38 38 0 0 0 160 94" fill="none" stroke="#DC2626" strokeWidth="1.6" />
        <text x="172" y="98" fontSize="10" fontWeight="700" fill="#DC2626">δ &gt; 0</text>

        <circle cx="286" cy="110" r="11" fill="#F59E0B" />
        <Arrow x1={286} y1={110} x2={286} y2={62} color="#059669" id="tide-tau" />
        <text x="255" y="56" fontSize="9.5" fontWeight="700" fill="#059669">τ_orb &gt; 0 (da/dt &gt; 0)</text>
        <text x="180" y="176" fontSize="9.5" fill="#334155" textAnchor="middle">
          Leading bulge pulls moon forward while braking planetary spin
        </text>
      </>
    );
  }

  if (kind === 'cel-orbital-perturbations') {
    return (
      <>
        <text x={w / 2} y="19" fontSize="11" fontWeight="700" fill="#0F172A" textAnchor="middle">
          Osculating Ellipse &amp; Gauss (R, T, N) Perturbation Frame
        </text>
        <ellipse cx="164" cy="110" rx="108" ry="52" fill="none" stroke="#2563EB" strokeWidth="1.8" />
        <ellipse cx="176" cy="108" rx="104" ry="48" fill="none" stroke="#93C5FD" strokeWidth="1.4" strokeDasharray="4 3" transform="rotate(8 176 108)" />
        <circle cx="118" cy="110" r="9" fill="#F59E0B" />
        <line x1="118" y1="110" x2="236" y2="71" stroke="#64748B" strokeWidth="1.4" strokeDasharray="3 2" />
        <circle cx="236" cy="71" r="5" fill="#0F172A" />
        <Arrow x1={236} y1={71} x2={278} y2={57} color="#DC2626" id="rtn-r" />
        <Arrow x1={236} y1={71} x2={212} y2={42} color="#059669" id="rtn-t" />
        <Arrow x1={236} y1={71} x2={236} y2={30} color="#7C3AED" id="rtn-n" />
        <text x="282" y="59" fontSize="9.5" fontWeight="700" fill="#DC2626">R (Radial)</text>
        <text x="148" y="42" fontSize="9.5" fontWeight="700" fill="#059669">T (Transverse)</text>
        <text x="242" y="34" fontSize="9.5" fontWeight="700" fill="#7C3AED">N (Normal)</text>
        <text x="180" y="182" fontSize="9.5" fill="#334155" textAnchor="middle">
          Instantaneous Keplerian conic shifts slowly under perturbing (R, T, N)
        </text>
      </>
    );
  }

  if (kind === 'cel-secular-perturbations') {
    return (
      <>
        <text x={w / 2} y="19" fontSize="11" fontWeight="700" fill="#0F172A" textAnchor="middle">
          J₂ Nodal/Apsidal Precession &amp; Kozai–Lidov Cycles
        </text>
        <rect x="14" y="30" width="160" height="154" rx="8" fill="#EFF6FF" stroke="#93C5FD" />
        <text x="94" y="47" fontSize="9.8" fontWeight="700" fill="#1D4ED8" textAnchor="middle">
          J₂ Oblateness Precession
        </text>
        <ellipse cx="94" cy="110" rx="54" ry="26" fill="none" stroke="#94A3B8" strokeWidth="1.4" transform="rotate(-18 94 110)" />
        <ellipse cx="94" cy="110" rx="54" ry="26" fill="none" stroke="#2563EB" strokeWidth="2" transform="rotate(14 94 110)" />
        <ellipse cx="94" cy="110" rx="18" ry="11" fill="#F59E0B" />
        <text x="94" y="160" fontSize="9" fill="#1E3A8A" textAnchor="middle">
          Ω̇ &lt; 0, ω̇ = 0 at i = 63.43°
        </text>

        <rect x="186" y="30" width="160" height="154" rx="8" fill="#F5F3FF" stroke="#C4B5FD" />
        <text x="266" y="47" fontSize="9.8" fontWeight="700" fill="#6D28D9" textAnchor="middle">
          Kozai–Lidov (e, i) Trade-off
        </text>
        <line x1="204" y1="150" x2="334" y2="150" stroke="#64748B" strokeWidth="1.3" />
        <path d="M 206 140 Q 238 66, 270 140 T 334 140" fill="none" stroke="#E11D48" strokeWidth="2" />
        <path d="M 206 72 Q 238 142, 270 72 T 334 72" fill="none" stroke="#7C3AED" strokeWidth="2" strokeDasharray="4 2" />
        <text x="218" y="64" fontSize="9" fontWeight="700" fill="#7C3AED">i(t)</text>
        <text x="242" y="92" fontSize="9" fontWeight="700" fill="#E11D48">e(t)</text>
        <text x="266" y="172" fontSize="9" fill="#5B21B6" textAnchor="middle">
          √(1 − e²) cos i = const
        </text>
      </>
    );
  }

  if (kind === 'cel-orbital-resonances') {
    return (
      <>
        <text x={w / 2} y="19" fontSize="11" fontWeight="700" fill="#0F172A" textAnchor="middle">
          Mean-Motion Resonance Phase Island (φ_res, φ̇_res)
        </text>
        <line x1="26" y1="108" x2="334" y2="108" stroke="#64748B" strokeWidth="1.4" />
        <line x1="180" y1="34" x2="180" y2="176" stroke="#64748B" strokeWidth="1.4" />
        {/* Separatrix eye */}
        <path d="M 52 108 Q 180 42 308 108 Q 180 174 52 108" fill="#DBEAFE" fillOpacity="0.55" stroke="#DC2626" strokeWidth="2" strokeDasharray="5 3" />
        {/* Librating ellipse */}
        <ellipse cx="180" cy="108" rx="68" ry="22" fill="none" stroke="#059669" strokeWidth="2.2" />
        <circle cx="180" cy="108" r="3.5" fill="#059669" />
        {/* Circulating lines */}
        <path d="M 38 56 Q 180 34 322 56" fill="none" stroke="#2563EB" strokeWidth="1.9" />
        <path d="M 38 160 Q 180 182 322 160" fill="none" stroke="#2563EB" strokeWidth="1.9" />
        <text x="292" y="45" fontSize="9.5" fontWeight="700" fill="#2563EB">Circulation</text>
        <text x="180" y="102" fontSize="9.5" fontWeight="700" fill="#047857" textAnchor="middle">Libration Island</text>
        <text x="180" y="189" fontSize="9.5" fill="#334155" textAnchor="middle">
          φ_res = pλ₂ − qλ₁ − (p−q)ϖ trapped inside separatrix
        </text>
      </>
    );
  }

  // cel-planetary-stability
  return (
    <>
      <text x={w / 2} y="19" fontSize="11" fontWeight="700" fill="#0F172A" textAnchor="middle">
        Gladman Hill Stability &amp; Resonance Overlap Chaos
      </text>
      <rect x="26" y="40" width="96" height="92" rx="4" fill="#FEE2E2" stroke="#FCA5A5" />
      <rect x="122" y="40" width="102" height="92" rx="4" fill="#FEF3C7" stroke="#FCD34D" />
      <rect x="224" y="40" width="110" height="92" rx="4" fill="#DCFCE7" stroke="#86EFAC" />

      <text x="74" y="64" fontSize="9.5" fontWeight="700" fill="#B91C1C" textAnchor="middle">Unstable</text>
      <text x="74" y="79" fontSize="8.8" fill="#991B1B" textAnchor="middle">Orbital Crossing</text>
      <text x="173" y="64" fontSize="9.5" fontWeight="700" fill="#B45309" textAnchor="middle">Multi-Planet</text>
      <text x="173" y="79" fontSize="8.8" fill="#92400E" textAnchor="middle">Resonance Chaos</text>
      <text x="279" y="64" fontSize="9.5" fontWeight="700" fill="#047857" textAnchor="middle">KAM Tori</text>
      <text x="279" y="79" fontSize="8.8" fill="#065F46" textAnchor="middle">Gyr Survival</text>

      <line x1="122" y1="36" x2="122" y2="146" stroke="#DC2626" strokeWidth="2.2" />
      <line x1="224" y1="36" x2="224" y2="146" stroke="#059669" strokeWidth="1.8" strokeDasharray="4 2" />
      <text x="122" y="160" fontSize="9.5" fontWeight="700" fill="#DC2626" textAnchor="middle">2√3 ≈ 3.46 R_H</text>
      <text x="224" y="160" fontSize="9.5" fontWeight="700" fill="#059669" textAnchor="middle">~8–10 R_H</text>
      <text x="180" y="182" fontSize="9.5" fill="#334155" textAnchor="middle">
        Dimensionless Separation Δa / R_H
      </text>
    </>
  );
}

export function CelestialMechanicsPracticeSvgContent({
  diagram,
}: {
  diagram: Extract<NonNullable<PracticeQuestion['diagram']>, { title: string }>;
}) {
  if (diagram.kind === 'cel-cr3bp-hill-q') {
    return (
      <>
        <rect x="16" y="18" width="288" height="154" rx="6" fill="#CBD5E1" stroke="#64748B" />
        <ellipse cx="114" cy="95" rx="54" ry="38" fill="#EFF6FF" stroke="#2563EB" strokeWidth="1.8" />
        <ellipse cx="206" cy="95" rx="34" ry="26" fill="#EFF6FF" stroke="#2563EB" strokeWidth="1.8" />
        <rect x="158" y="84" width="24" height="22" fill="#EFF6FF" />
        <circle cx="108" cy="95" r="10" fill="#1D4ED8" />
        <circle cx="210" cy="95" r="6" fill="#F59E0B" />
        <circle cx="170" cy="95" r="3.5" fill="#DC2626" />
        <text x="170" y="77" fontSize="9.5" fontWeight="700" fill="#DC2626" textAnchor="middle">L₁ (Open)</text>
        <text x="255" y="98" fontSize="9.5" fontWeight="700" fill="#475569">L₂ Sealed</text>
        <text x="160" y="163" fontSize="9.5" fontWeight="700" fill="#0F172A" textAnchor="middle">
          C_L2 &lt; C_J &lt; C_L1
        </text>
      </>
    );
  }

  if (diagram.kind === 'cel-roche-tides-q') {
    return (
      <>
        <line x1="28" y1="98" x2="294" y2="98" stroke="#94A3B8" strokeWidth="1.4" strokeDasharray="4 3" />
        <g transform="rotate(-24 108 98)">
          <ellipse cx="108" cy="98" rx="46" ry="26" fill="#BFDBFE" stroke="#2563EB" strokeWidth="1.8" />
        </g>
        <circle cx="108" cy="98" r="22" fill="#1D4ED8" />
        <text x="108" y="102" fontSize="9" fontWeight="700" fill="#FFFFFF" textAnchor="middle">ω &gt; n</text>
        <text x="154" y="82" fontSize="10" fontWeight="700" fill="#DC2626">δ &gt; 0</text>
        <circle cx="258" cy="98" r="10" fill="#F59E0B" />
        <Arrow x1={258} y1={98} x2={258} y2={52} color="#059669" id="pq-tide-f" />
        <text x="242" y="44" fontSize="9.5" fontWeight="700" fill="#059669">τ_orb &gt; 0</text>
      </>
    );
  }

  // cel-resonance-secular-q
  return (
    <>
      <line x1="24" y1="98" x2="296" y2="98" stroke="#64748B" strokeWidth="1.3" />
      <line x1="160" y1="24" x2="160" y2="168" stroke="#64748B" strokeWidth="1.3" />
      <path d="M 48 98 Q 160 36 272 98 Q 160 160 48 98" fill="#EFF6FF" stroke="#DC2626" strokeWidth="1.8" strokeDasharray="4 3" />
      <ellipse cx="160" cy="98" rx="56" ry="20" fill="none" stroke="#059669" strokeWidth="2.2" />
      <text x="160" y="94" fontSize="9.5" fontWeight="700" fill="#047857" textAnchor="middle">Trajectory A</text>
      <path d="M 32 46 Q 160 28 288 46" fill="none" stroke="#2563EB" strokeWidth="2" />
      <text x="242" y="34" fontSize="9.5" fontWeight="700" fill="#2563EB">Trajectory B</text>
      <text x="160" y="180" fontSize="9.5" fill="#334155" textAnchor="middle">φ_res ∈ [−π, π]</text>
    </>
  );
}
