import type { PracticeQuestion, TopicDiagramSpec } from '../../types/physics';

export const ADVANCED_RIGID_BODY_DIAGRAM_KINDS = new Set<string>([
  'arg-rotation-matrices',
  'arg-euler-angles',
  'arg-quaternions',
  'arg-angular-velocity-reps',
  'arg-euler-equations-body',
  'arg-torque-free-motion',
  'arg-symmetric-top',
  'arg-heavy-symmetric-top',
  'arg-gyroscopic-precession',
  'arg-nutation',
  'arg-stability-rotation',
  'arg-aerospace-applications',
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

export function AdvancedRigidBodyTopicSvgContent({
  kind,
  w,
}: {
  kind: TopicDiagramSpec['kind'];
  w: number;
  h: number;
}) {
  if (kind === 'arg-rotation-matrices') {
    return (
      <>
        <text x={w / 2} y="19" fontSize="11" fontWeight="700" fill="#0F172A" textAnchor="middle">
          Orthogonal Rotation Matrix R ∈ SO(3)
        </text>
        <rect x="14" y="30" width="160" height="154" rx="8" fill="#EFF6FF" stroke="#93C5FD" />
        <text x="94" y="46" fontSize="9.5" fontWeight="700" fill="#1D4ED8" textAnchor="middle">
          Body Frame vs. Inertial
        </text>
        <circle cx="84" cy="126" r="3.5" fill="#0F172A" />
        <Arrow x1={84} y1={126} x2={152} y2={126} color="#94A3B8" strokeWidth={1.6} dashed id="rm-e1" />
        <Arrow x1={84} y1={126} x2={84} y2={62} color="#94A3B8" strokeWidth={1.6} dashed id="rm-e3" />
        <Arrow x1={84} y1={126} x2={52} y2={154} color="#94A3B8" strokeWidth={1.6} dashed id="rm-e2" />
        <Arrow x1={84} y1={126} x2={140} y2={106} color="#2563EB" strokeWidth={2.4} id="rm-b1" />
        <Arrow x1={84} y1={126} x2={108} y2={66} color="#059669" strokeWidth={2.4} id="rm-b3" />
        <Arrow x1={84} y1={126} x2={44} y2={120} color="#EA580C" strokeWidth={2.4} id="rm-b2" />
        <text x="146" y="102" fontSize="9.5" fontWeight="700" fill="#2563EB">b₁</text>
        <text x="114" y="66" fontSize="9.5" fontWeight="700" fill="#059669">b₃</text>
        <text x="34" y="114" fontSize="9.5" fontWeight="700" fill="#EA580C">b₂</text>
        <text x="94" y="172" fontSize="9" fill="#1E3A8A" textAnchor="middle">R = [b₁ | b₂ | b₃]</text>

        <rect x="184" y="30" width="162" height="154" rx="8" fill="#F8FAFC" stroke="#CBD5E1" />
        <text x="265" y="46" fontSize="9.5" fontWeight="700" fill="#0F172A" textAnchor="middle">
          Rodrigues Axis-Angle (n̂, θ)
        </text>
        <Arrow x1={230} y1={144} x2={300} y2={64} color="#7C3AED" strokeWidth={2.3} id="rm-n" />
        <ellipse cx="265" cy="108" rx="34" ry="14" fill="none" stroke="#2563EB" strokeWidth="1.8" transform="rotate(-38 265 108)" />
        <text x="306" y="68" fontSize="9.5" fontWeight="700" fill="#7C3AED">n̂</text>
        <text x="265" y="160" fontSize="9" fill="#334155" textAnchor="middle">RᵀR = I₃,  det(R) = +1</text>
        <text x="265" y="174" fontSize="8.5" fill="#64748B" textAnchor="middle">Non-commutative: R₂R₁ ≠ R₁R₂</text>
      </>
    );
  }

  if (kind === 'arg-euler-angles') {
    return (
      <>
        <text x={w / 2} y="19" fontSize="11" fontWeight="700" fill="#0F172A" textAnchor="middle">
          ZXZ Euler Angles &amp; Gimbal Lock Singularity
        </text>
        <rect x="14" y="30" width="166" height="154" rx="8" fill="#F8FAFC" stroke="#CBD5E1" />
        <ellipse cx="97" cy="128" rx="64" ry="26" fill="#EFF6FF" stroke="#3B82F6" strokeWidth="1.6" />
        <ellipse cx="97" cy="128" rx="52" ry="20" fill="none" stroke="#EA580C" strokeWidth="1.8" transform="rotate(-28 97 128)" />
        <Arrow x1={97} y1={142} x2={97} y2={48} color="#475569" strokeWidth={2.1} id="ea-Z" />
        <Arrow x1={97} y1={128} x2={132} y2={60} color="#059669" strokeWidth={2.4} id="ea-b3" />
        <line x1="48" y1="154" x2="146" y2="102" stroke="#DC2626" strokeWidth="1.6" strokeDasharray="4 3" />
        <text x="103" y="54" fontSize="9.5" fontWeight="700" fill="#475569">Z</text>
        <text x="136" y="64" fontSize="9.5" fontWeight="700" fill="#059669">b₃</text>
        <text x="115" y="88" fontSize="9.5" fontWeight="700" fill="#EA580C">θ</text>
        <text x="42" y="166" fontSize="8.8" fontWeight="700" fill="#DC2626">Line of Nodes N</text>

        <rect x="188" y="30" width="158" height="154" rx="8" fill="#FEF2F2" stroke="#FCA5A5" />
        <text x="267" y="48" fontSize="9.5" fontWeight="700" fill="#991B1B" textAnchor="middle">
          Gimbal Lock Regime
        </text>
        <circle cx="267" cy="108" r="36" fill="none" stroke="#DC2626" strokeWidth="2.2" />
        <circle cx="267" cy="108" r="28" fill="none" stroke="#2563EB" strokeWidth="1.8" strokeDasharray="4 3" />
        <Arrow x1={267} y1={134} x2={267} y2={64} color="#DC2626" strokeWidth={2.3} id="ea-gl" />
        <text x="267" y="160" fontSize="8.8" fill="#991B1B" textAnchor="middle">ZXZ: θ = 0° or 180°</text>
        <text x="267" y="173" fontSize="8.8" fill="#991B1B" textAnchor="middle">ZYX: pitch θ = ±90°</text>
      </>
    );
  }

  if (kind === 'arg-quaternions') {
    return (
      <>
        <text x={w / 2} y="19" fontSize="11" fontWeight="700" fill="#0F172A" textAnchor="middle">
          Unit Quaternions q ∈ S³ &amp; Geodesic SLERP
        </text>
        <circle cx="112" cy="112" r="58" fill="#EFF6FF" stroke="#3B82F6" strokeWidth="1.8" />
        <ellipse cx="112" cy="112" rx="58" ry="18" fill="none" stroke="#93C5FD" strokeWidth="1.3" strokeDasharray="3 3" />
        <path d="M 68 88 Q 112 66 156 96" fill="none" stroke="#059669" strokeWidth="2.6" />
        <path d="M 68 88 Q 108 134 156 96" fill="none" stroke="#EA580C" strokeWidth="1.8" strokeDasharray="4 3" />
        <circle cx="68" cy="88" r="4" fill="#0F172A" />
        <circle cx="156" cy="96" r="4" fill="#059669" />
        <text x="58" y="80" fontSize="9.5" fontWeight="700" fill="#0F172A">q_A</text>
        <text x="160" y="92" fontSize="9.5" fontWeight="700" fill="#059669">q_B</text>
        <text x="112" y="68" fontSize="9" fontWeight="700" fill="#059669" textAnchor="middle">SLERP (Geodesic)</text>
        <text x="112" y="138" fontSize="8.5" fontWeight="700" fill="#EA580C" textAnchor="middle">Euler Path</text>

        <rect x="192" y="34" width="154" height="148" rx="8" fill="#F8FAFC" stroke="#CBD5E1" />
        <text x="269" y="54" fontSize="9.5" fontWeight="700" fill="#1D4ED8" textAnchor="middle">
          Double Cover SU(2) → SO(3)
        </text>
        <text x="269" y="82" fontSize="9.2" fill="#0F172A" textAnchor="middle">q = (cos θ/2, n̂ sin θ/2)</text>
        <text x="269" y="104" fontSize="9.2" fill="#059669" fontWeight="700" textAnchor="middle">||q||² = q₀² + ||q||² = 1</text>
        <text x="269" y="128" fontSize="9" fill="#334155" textAnchor="middle">q and −q yield identical R</text>
        <text x="269" y="152" fontSize="9" fill="#7C3AED" fontWeight="700" textAnchor="middle">q̇ = ½ q ⊗ (0, ω_B)</text>
        <text x="269" y="168" fontSize="8.5" fill="#64748B" textAnchor="middle">Zero gimbal singularity</text>
      </>
    );
  }

  if (kind === 'arg-angular-velocity-reps') {
    return (
      <>
        <text x={w / 2} y="19" fontSize="11" fontWeight="700" fill="#0F172A" textAnchor="middle">
          Angular Velocity Representations: Space vs. Body
        </text>
        <rect x="16" y="32" width="158" height="150" rx="8" fill="#F8FAFC" stroke="#CBD5E1" />
        <text x="95" y="48" fontSize="9.5" fontWeight="700" fill="#0F172A" textAnchor="middle">Euler Rate Projections</text>
        <circle cx="88" cy="128" r="3.5" fill="#0F172A" />
        <Arrow x1={88} y1={128} x2={88} y2={62} color="#2563EB" strokeWidth={2.2} id="av-phi" />
        <Arrow x1={88} y1={128} x2={138} y2={76} color="#059669" strokeWidth={2.2} id="av-psi" />
        <Arrow x1={88} y1={128} x2={144} y2={136} color="#EA580C" strokeWidth={2.2} id="av-th" />
        <text x="72" y="66" fontSize="9.5" fontWeight="700" fill="#2563EB">φ̇ Z</text>
        <text x="142" y="76" fontSize="9.5" fontWeight="700" fill="#059669">ψ̇ b₃</text>
        <text x="136" y="152" fontSize="9.5" fontWeight="700" fill="#EA580C">θ̇ n̂</text>
        <text x="95" y="172" fontSize="8.8" fill="#334155" textAnchor="middle">ω = φ̇ Z + θ̇ n̂ + ψ̇ b₃</text>

        <rect x="186" y="32" width="160" height="150" rx="8" fill="#EFF6FF" stroke="#93C5FD" />
        <text x="266" y="50" fontSize="9.5" fontWeight="700" fill="#1D4ED8" textAnchor="middle">Poisson Matrix Link</text>
        <text x="266" y="84" fontSize="10" fontWeight="700" fill="#0F172A" textAnchor="middle">Ṙ = R [ω_B]×</text>
        <text x="266" y="108" fontSize="9.5" fill="#1E3A8A" textAnchor="middle">[ω_B]× = Rᵀ Ṙ</text>
        <text x="266" y="132" fontSize="9.5" fill="#059669" fontWeight="700" textAnchor="middle">ω_S = R ω_B</text>
        <text x="266" y="160" fontSize="8.5" fill="#475569" textAnchor="middle">Body-frame components freeze</text>
        <text x="266" y="172" fontSize="8.5" fill="#475569" textAnchor="middle">principal moments I₁, I₂, I₃</text>
      </>
    );
  }

  if (kind === 'arg-euler-equations-body') {
    return (
      <>
        <text x={w / 2} y="19" fontSize="11" fontWeight="700" fill="#0F172A" textAnchor="middle">
          Euler Equations in Principal Body Coordinates
        </text>
        <ellipse cx="110" cy="112" rx="64" ry="42" fill="#EFF6FF" stroke="#2563EB" strokeWidth="2" transform="rotate(-18 110 112)" />
        <Arrow x1={110} y1={112} x2={170} y2={92} color="#2563EB" strokeWidth={2.2} id="ee-b1" />
        <Arrow x1={110} y1={112} x2={92} y2={52} color="#059669" strokeWidth={2.2} id="ee-b3" />
        <Arrow x1={110} y1={112} x2={154} y2={62} color="#EA580C" strokeWidth={2.5} id="ee-w" />
        <Arrow x1={110} y1={112} x2={132} y2={48} color="#7C3AED" strokeWidth={2.3} dashed id="ee-L" />
        <text x="174" y="96" fontSize="9.5" fontWeight="700" fill="#2563EB">b₁ (I₁)</text>
        <text x="72" y="54" fontSize="9.5" fontWeight="700" fill="#059669">b₃ (I₃)</text>
        <text x="160" y="64" fontSize="9.5" fontWeight="700" fill="#EA580C">ω</text>
        <text x="134" y="42" fontSize="9.5" fontWeight="700" fill="#7C3AED">L = I ω</text>

        <rect x="200" y="34" width="146" height="148" rx="8" fill="#F8FAFC" stroke="#CBD5E1" />
        <text x="273" y="54" fontSize="9.5" fontWeight="700" fill="#0F172A" textAnchor="middle">Transport Theorem</text>
        <text x="273" y="78" fontSize="9.5" fill="#1D4ED8" fontWeight="700" textAnchor="middle">I₁ ω̇₁ + (I₃−I₂)ω₂ω₃ = τ₁</text>
        <text x="273" y="102" fontSize="9.5" fill="#059669" fontWeight="700" textAnchor="middle">I₂ ω̇₂ + (I₁−I₃)ω₃ω₁ = τ₂</text>
        <text x="273" y="126" fontSize="9.5" fill="#EA580C" fontWeight="700" textAnchor="middle">I₃ ω̇₃ + (I₂−I₁)ω₁ω₂ = τ₃</text>
        <text x="273" y="156" fontSize="8.5" fill="#475569" textAnchor="middle">L ≠ parallel to ω whenever</text>
        <text x="273" y="168" fontSize="8.5" fill="#475569" textAnchor="middle">spin tilts off principal axes</text>
      </>
    );
  }

  if (kind === 'arg-torque-free-motion') {
    return (
      <>
        <text x={w / 2} y="19" fontSize="11" fontWeight="700" fill="#0F172A" textAnchor="middle">
          Poinsot Ellipsoid Intersection &amp; Polhode Curves
        </text>
        <ellipse cx="145" cy="110" rx="86" ry="56" fill="#EFF6FF" stroke="#2563EB" strokeWidth="2" />
        <ellipse cx="145" cy="110" rx="28" ry="12" fill="none" stroke="#059669" strokeWidth="1.9" transform="translate(0,-34)" />
        <ellipse cx="145" cy="110" rx="22" ry="38" fill="none" stroke="#EA580C" strokeWidth="1.9" transform="translate(-52,0)" />
        <path d="M 88 70 Q 145 110 202 150 M 88 150 Q 145 110 202 70" fill="none" stroke="#DC2626" strokeWidth="2" strokeDasharray="4 3" />
        <circle cx="145" cy="110" r="4" fill="#DC2626" />
        <text x="145" y="48" fontSize="9" fontWeight="700" fill="#059669" textAnchor="middle">Major Axis I₃ Polhode</text>
        <text x="58" y="112" fontSize="9" fontWeight="700" fill="#EA580C" textAnchor="middle">I₁</text>
        <text x="164" y="114" fontSize="9" fontWeight="700" fill="#DC2626">I₂ Saddle</text>

        <rect x="242" y="38" width="104" height="140" rx="8" fill="#F8FAFC" stroke="#CBD5E1" />
        <text x="294" y="58" fontSize="9.2" fontWeight="700" fill="#0F172A" textAnchor="middle">Dual Invariants</text>
        <text x="294" y="84" fontSize="9" fill="#2563EB" fontWeight="700" textAnchor="middle">Σ Iᵢ ωᵢ² = 2T</text>
        <text x="294" y="108" fontSize="9" fill="#7C3AED" fontWeight="700" textAnchor="middle">Σ Iᵢ² ωᵢ² = ||L||²</text>
        <text x="294" y="138" fontSize="8.3" fill="#475569" textAnchor="middle">Rolls without slip</text>
        <text x="294" y="152" fontSize="8.3" fill="#475569" textAnchor="middle">on invariable plane</text>
        <text x="294" y="166" fontSize="8.3" fill="#475569" textAnchor="middle">⊥ fixed L_S</text>
      </>
    );
  }

  if (kind === 'arg-symmetric-top') {
    return (
      <>
        <text x={w / 2} y="19" fontSize="11" fontWeight="700" fill="#0F172A" textAnchor="middle">
          Torque-Free Symmetric Top: Space Cone &amp; Body Cone
        </text>
        <line x1="150" y1="168" x2="150" y2="34" stroke="#7C3AED" strokeWidth="2.4" />
        <ellipse cx="150" cy="54" rx="24" ry="8" fill="#F3E8FF" stroke="#7C3AED" strokeWidth="1.6" />
        <line x1="150" y1="168" x2="126" y2="54" stroke="#7C3AED" strokeWidth="1.2" strokeDasharray="3 2" />
        <line x1="150" y1="168" x2="174" y2="54" stroke="#7C3AED" strokeWidth="1.2" strokeDasharray="3 2" />

        <ellipse cx="206" cy="70" rx="34" ry="12" fill="#EFF6FF" stroke="#2563EB" strokeWidth="1.9" transform="rotate(26 206 70)" />
        <line x1="150" y1="168" x2="216" y2="52" stroke="#059669" strokeWidth="2.5" />
        <Arrow x1={150} y1={168} x2={174} y2={58} color="#EA580C" strokeWidth={2.5} id="st-w" />
        <text x="142" y="34" fontSize="10" fontWeight="700" fill="#7C3AED" textAnchor="end">L (fixed)</text>
        <text x="220" y="50" fontSize="10" fontWeight="700" fill="#059669">b₃</text>
        <text x="179" y="54" fontSize="10" fontWeight="700" fill="#EA580C">ω</text>
        <text x="96" y="76" fontSize="9" fontWeight="700" fill="#7C3AED">Space Cone</text>
        <text x="242" y="88" fontSize="9" fontWeight="700" fill="#2563EB">Body Cone</text>
        <text x="180" y="182" fontSize="9.2" fill="#334155" textAnchor="middle">
          L, ω, b₃ always coplanar · Ω_b = ((I₃ − I₁)/I₁) ω₃
        </text>
      </>
    );
  }

  if (kind === 'arg-heavy-symmetric-top') {
    return (
      <>
        <text x={w / 2} y="19" fontSize="11" fontWeight="700" fill="#0F172A" textAnchor="middle">
          Heavy Symmetric Top &amp; 1D Effective Potential Well
        </text>
        {/* Top on left */}
        <line x1="88" y1="168" x2="88" y2="42" stroke="#64748B" strokeWidth="1.5" strokeDasharray="4 3" />
        <line x1="88" y1="168" x2="128" y2="64" stroke="#2563EB" strokeWidth="2.6" />
        <ellipse cx="116" cy="96" rx="28" ry="10" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="1.8" transform="rotate(21 116 96)" />
        <Arrow x1={116} y1={96} x2={116} y2={138} color="#DC2626" strokeWidth={2.2} id="hst-mg" />
        <text x="122" y="132" fontSize="9" fontWeight="700" fill="#DC2626">Mg</text>
        <text x="96" y="114" fontSize="9.5" fontWeight="700" fill="#0F172A">θ</text>
        <text x="132" y="64" fontSize="9.5" fontWeight="700" fill="#1D4ED8">b₃</text>

        {/* U_eff well on right */}
        <rect x="176" y="34" width="170" height="142" rx="8" fill="#F8FAFC" stroke="#CBD5E1" />
        <line x1="194" y1="154" x2="334" y2="154" stroke="#94A3B8" strokeWidth="1.3" />
        <path d="M 206 46 Q 222 146 264 134 Q 308 122 324 46" fill="none" stroke="#2563EB" strokeWidth="2.3" />
        <line x1="202" y1="92" x2="326" y2="92" stroke="#DC2626" strokeWidth="1.8" strokeDasharray="4 3" />
        <circle cx="215" cy="92" r="3.5" fill="#059669" />
        <circle cx="314" cy="92" r="3.5" fill="#059669" />
        <text x="215" y="167" fontSize="9" fontWeight="700" fill="#059669" textAnchor="middle">u₁</text>
        <text x="314" y="167" fontSize="9" fontWeight="700" fill="#059669" textAnchor="middle">u₂</text>
        <text x="264" y="84" fontSize="9" fontWeight="700" fill="#DC2626" textAnchor="middle">E&apos; = const</text>
        <text x="264" y="48" fontSize="9" fontWeight="700" fill="#2563EB" textAnchor="middle">U_eff(u = cos θ)</text>
      </>
    );
  }

  if (kind === 'arg-gyroscopic-precession') {
    return (
      <>
        <text x={w / 2} y="19" fontSize="11" fontWeight="700" fill="#0F172A" textAnchor="middle">
          Gyroscopic Precession: dL/dt = τ Steers L Sideways
        </text>
        <ellipse cx="170" cy="112" rx="108" ry="34" fill="#EFF6FF" stroke="#93C5FD" strokeWidth="1.6" strokeDasharray="5 3" />
        <circle cx="170" cy="112" r="4" fill="#0F172A" />
        <Arrow x1={170} y1={112} x2={264} y2={112} color="#2563EB" strokeWidth={2.7} id="gp-L1" />
        <Arrow x1={170} y1={112} x2={252} y2={88} color="#7C3AED" strokeWidth={2.4} dashed id="gp-L2" />
        <Arrow x1={264} y1={112} x2={252} y2={88} color="#DC2626" strokeWidth={2.5} id="gp-dL" />
        <Arrow x1={170} y1={112} x2={170} y2={42} color="#059669" strokeWidth={2.1} id="gp-z" />
        <text x="220" y="126" fontSize="9.5" fontWeight="700" fill="#2563EB">L(t)</text>
        <text x="268" y="96" fontSize="9.5" fontWeight="700" fill="#DC2626">dL = τ dt</text>
        <text x="178" y="50" fontSize="9.5" fontWeight="700" fill="#059669">Ω_p Z</text>
        <text x="175" y="172" fontSize="9.5" fontWeight="700" fill="#0F172A" textAnchor="middle">
          Slow Root: Ω_slow ≈ Mgl / (I₃ ω₃)   |   Fast Root: Ω_fast ≈ I₃ ω₃ / ((I₁−I₃)cos θ)
        </text>
      </>
    );
  }

  if (kind === 'arg-nutation') {
    return (
      <>
        <text x={w / 2} y="19" fontSize="11" fontWeight="700" fill="#0F172A" textAnchor="middle">
          Nutation Bands Between Latitudes θ₁ and θ₂
        </text>
        <rect x="14" y="32" width="104" height="144" rx="7" fill="#EFF6FF" stroke="#93C5FD" />
        <text x="66" y="48" fontSize="9" fontWeight="700" fill="#1D4ED8" textAnchor="middle">A: Wavy (u* &gt; u₂)</text>
        <line x1="22" y1="68" x2="110" y2="68" stroke="#94A3B8" strokeDasharray="3 2" />
        <line x1="22" y1="140" x2="110" y2="140" stroke="#94A3B8" strokeDasharray="3 2" />
        <path d="M 24 68 C 36 68, 38 140, 50 140 C 62 140, 64 68, 76 68 C 88 68, 90 140, 108 140" fill="none" stroke="#2563EB" strokeWidth="2.2" />

        <rect x="128" y="32" width="104" height="144" rx="7" fill="#ECFDF5" stroke="#6EE7B7" />
        <text x="180" y="48" fontSize="9" fontWeight="700" fill="#047857" textAnchor="middle">B: Cuspidal (φ̇₀=0)</text>
        <line x1="136" y1="68" x2="224" y2="68" stroke="#94A3B8" strokeDasharray="3 2" />
        <line x1="136" y1="140" x2="224" y2="140" stroke="#94A3B8" strokeDasharray="3 2" />
        <path d="M 138 68 Q 144 140 162 140 Q 178 140 180 68 Q 182 140 198 140 Q 216 140 222 68" fill="none" stroke="#059669" strokeWidth="2.2" />

        <rect x="242" y="32" width="104" height="144" rx="7" fill="#FFF7ED" stroke="#FDBA74" />
        <text x="294" y="48" fontSize="9" fontWeight="700" fill="#C2410C" textAnchor="middle">C: Looping</text>
        <line x1="250" y1="68" x2="338" y2="68" stroke="#94A3B8" strokeDasharray="3 2" />
        <line x1="250" y1="140" x2="338" y2="140" stroke="#94A3B8" strokeDasharray="3 2" />
        <path d="M 252 136 C 272 136, 282 68, 272 68 C 262 68, 272 136, 294 136 C 314 136, 324 68, 314 68 C 304 68, 314 136, 336 136" fill="none" stroke="#EA580C" strokeWidth="2.1" />
      </>
    );
  }

  if (kind === 'arg-stability-rotation') {
    return (
      <>
        <text x={w / 2} y="19" fontSize="11" fontWeight="700" fill="#0F172A" textAnchor="middle">
          Rigid Dzhanibekov Instability vs. Major-Axis Damping
        </text>
        <rect x="14" y="32" width="160" height="148" rx="8" fill="#FEF2F2" stroke="#FCA5A5" />
        <text x="94" y="48" fontSize="9.2" fontWeight="700" fill="#991B1B" textAnchor="middle">
          Intermediate Axis I₂ Flip
        </text>
        <line x1="30" y1="148" x2="162" y2="148" stroke="#94A3B8" strokeWidth="1.2" />
        <path d="M 32 76 L 68 76 Q 76 76 80 112 Q 84 144 92 144 L 122 144 Q 130 144 134 112 Q 138 76 146 76 L 160 76" fill="none" stroke="#DC2626" strokeWidth="2.3" />
        <text x="94" y="167" fontSize="8.8" fill="#991B1B" textAnchor="middle">ω₂ flips +Ω ↔ −Ω periodically</text>

        <rect x="184" y="32" width="162" height="148" rx="8" fill="#ECFDF5" stroke="#6EE7B7" />
        <text x="265" y="48" fontSize="9.2" fontWeight="700" fill="#047857" textAnchor="middle">
          Explorer-1 Energy Sink Rule
        </text>
        <path d="M 196 72 Q 238 82 266 116 Q 294 142 334 144" fill="none" stroke="#059669" strokeWidth="2.4" />
        <line x1="196" y1="146" x2="334" y2="146" stroke="#64748B" strokeDasharray="4 3" />
        <text x="265" y="138" fontSize="8.5" fontWeight="700" fill="#047857" textAnchor="middle">T → L²/(2I_max) (Major axis)</text>
        <text x="265" y="167" fontSize="8.5" fill="#065F46" textAnchor="middle">I_min spin destabilizes under flex</text>
      </>
    );
  }

  // arg-aerospace-applications
  return (
    <>
      <text x={w / 2} y="19" fontSize="11" fontWeight="700" fill="#0F172A" textAnchor="middle">
        Aerospace Reaction Wheels, CMGs &amp; Gravity-Gradient
      </text>
      <rect x="14" y="32" width="162" height="148" rx="8" fill="#EFF6FF" stroke="#93C5FD" />
      <text x="95" y="48" fontSize="9.2" fontWeight="700" fill="#1D4ED8" textAnchor="middle">Reaction Wheel / CMG Bus</text>
      <rect x="64" y="80" width="62" height="44" rx="6" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2" />
      <circle cx="95" cy="102" r="13" fill="#FFFFFF" stroke="#EA580C" strokeWidth="2.2" />
      <Arrow x1={95} y1={102} x2={95} y2={62} color="#EA580C" strokeWidth={2.2} id="ae-hw" />
      <text x="114" y="64" fontSize="9" fontWeight="700" fill="#EA580C">h_w</text>
      <text x="95" y="148" fontSize="8.8" fill="#1E3A8A" textAnchor="middle">I_s ω + h_w = const</text>
      <text x="95" y="164" fontSize="8.3" fill="#475569" textAnchor="middle">CMG torque: τ = −γ̇ × h_w</text>

      <rect x="186" y="32" width="160" height="148" rx="8" fill="#F8FAFC" stroke="#CBD5E1" />
      <text x="266" y="48" fontSize="9.2" fontWeight="700" fill="#0F172A" textAnchor="middle">Gravity-Gradient Boom</text>
      <line x1="266" y1="62" x2="266" y2="152" stroke="#94A3B8" strokeWidth="1.2" strokeDasharray="3 3" />
      <line x1="248" y1="74" x2="284" y2="140" stroke="#059669" strokeWidth="3.2" />
      <circle cx="248" cy="74" r="6" fill="#059669" />
      <circle cx="284" cy="140" r="7" fill="#059669" />
      <text x="266" y="168" fontSize="8.5" fill="#047857" fontWeight="700" textAnchor="middle">
        τ_gg ∝ −n²(I_r − I_y)sin 2θ
      </text>
    </>
  );
}

export function AdvancedRigidBodyPracticeSvgContent({
  diagram,
}: {
  diagram: Extract<NonNullable<PracticeQuestion['diagram']>, { title: string }>;
}) {
  if (diagram.kind === 'arg-euler-gimbal-q') {
    return (
      <>
        <text x="160" y="18" fontSize="10.5" fontWeight="700" fill="#0F172A" textAnchor="middle">
          ZYX Yaw–Pitch–Roll Approaching θ_pitch = 90°
        </text>
        <circle cx="120" cy="102" r="54" fill="none" stroke="#2563EB" strokeWidth="2.2" />
        <circle cx="120" cy="102" r="44" fill="none" stroke="#DC2626" strokeWidth="2.2" strokeDasharray="5 3" />
        <Arrow x1={120} y1={150} x2={120} y2={38} color="#2563EB" strokeWidth={2.4} id="pq-gl-z" />
        <Arrow x1={128} y1={150} x2={128} y2={42} color="#DC2626" strokeWidth={2.4} id="pq-gl-x" />
        <text x="140" y="54" fontSize="9.5" fontWeight="700" fill="#2563EB">Outer Yaw Z</text>
        <text x="140" y="70" fontSize="9.5" fontWeight="700" fill="#DC2626">Inner Roll X′ (aligned)</text>
        <rect x="200" y="74" width="106" height="58" rx="6" fill="#FEF2F2" stroke="#FCA5A5" />
        <text x="253" y="96" fontSize="9.5" fontWeight="700" fill="#991B1B" textAnchor="middle">θ_pitch → 90°</text>
        <text x="253" y="114" fontSize="9" fill="#991B1B" textAnchor="middle">cos θ → 0</text>
      </>
    );
  }

  if (diagram.kind === 'arg-poinsot-dzhanibekov-q') {
    return (
      <>
        <text x="160" y="18" fontSize="10.5" fontWeight="700" fill="#0F172A" textAnchor="middle">
          Poinsot Polhode Map (I₁ &lt; I₂ &lt; I₃)
        </text>
        <ellipse cx="160" cy="102" rx="92" ry="56" fill="#EFF6FF" stroke="#2563EB" strokeWidth="2" />
        <ellipse cx="160" cy="68" rx="34" ry="12" fill="none" stroke="#059669" strokeWidth="1.8" />
        <ellipse cx="160" cy="136" rx="34" ry="12" fill="none" stroke="#059669" strokeWidth="1.8" />
        <path d="M 96 66 Q 160 102 224 138 M 96 138 Q 160 102 224 66" fill="none" stroke="#DC2626" strokeWidth="2.2" strokeDasharray="4 3" />
        <circle cx="160" cy="102" r="4.5" fill="#DC2626" />
        <text x="160" y="64" fontSize="9" fontWeight="700" fill="#059669" textAnchor="middle">+b₃ (Major)</text>
        <text x="160" y="148" fontSize="9" fontWeight="700" fill="#059669" textAnchor="middle">−b₃ (Major)</text>
        <text x="170" y="106" fontSize="9.5" fontWeight="700" fill="#DC2626">+b₂ (Middle I₂)</text>
      </>
    );
  }

  // arg-heavy-top-nutation-q
  return (
    <>
      <text x="160" y="18" fontSize="10.5" fontWeight="700" fill="#0F172A" textAnchor="middle">
        Heavy Top Nutation Trace Regimes
      </text>
      <line x1="24" y1="46" x2="296" y2="46" stroke="#94A3B8" strokeDasharray="3 2" />
      <line x1="24" y1="154" x2="296" y2="154" stroke="#94A3B8" strokeDasharray="3 2" />
      <text x="16" y="50" fontSize="9" fill="#475569">θ₁</text>
      <text x="16" y="158" fontSize="9" fill="#475569">θ₂</text>
      {/* Trace A */}
      <path d="M 28 52 C 42 52, 46 84, 62 84 C 78 84, 82 52, 96 52" fill="none" stroke="#2563EB" strokeWidth="2.1" />
      <text x="62" y="38" fontSize="8.8" fontWeight="700" fill="#2563EB" textAnchor="middle">A: Wavy</text>
      {/* Trace B: Cusps */}
      <path d="M 118 46 Q 126 116 144 116 Q 160 116 162 46 Q 164 116 182 116 Q 198 116 202 46" fill="none" stroke="#059669" strokeWidth="2.2" />
      <text x="160" y="38" fontSize="8.8" fontWeight="700" fill="#059669" textAnchor="middle">B: Cuspidal</text>
      {/* Trace C: Looping */}
      <path d="M 218 148 C 242 148, 254 58, 242 58 C 230 58, 242 148, 268 148 C 282 148, 290 120, 294 96" fill="none" stroke="#EA580C" strokeWidth="2.1" />
      <text x="256" y="38" fontSize="8.8" fontWeight="700" fill="#EA580C" textAnchor="middle">C: Looping</text>
    </>
  );
}
