import type { PracticeQuestion, TopicDiagramSpec } from '../../types/physics';

function SvgArrow({
  x1,
  y1,
  x2,
  y2,
  color,
  strokeWidth = 2.5,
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

export const MOMENTUM_DIAGRAM_KINDS = new Set<string>([
  'mom-linear-momentum',
  'mom-impulse',
  'mom-impulse-theorem',
  'mom-conservation',
  'mom-center-of-mass',
  'mom-cm-motion',
  'mom-cm-frame',
  'mom-collisions-impact',
  'mom-elastic-collision',
  'mom-inelastic-collision',
  'mom-perfectly-inelastic',
  'mom-restitution',
  'mom-1d-collisions',
  'mom-2d-collisions',
  'mom-ballistic-pendulum',
  'mom-variable-mass',
  'mom-rocket-equation',
]);

export function MomentumTopicSvgContent({
  kind,
  w,
  h,
}: {
  kind: TopicDiagramSpec['kind'];
  w: number;
  h: number;
}) {
  if (kind === 'mom-linear-momentum') {
    return (
      <>
        <line x1="28" y1="90" x2={w - 28} y2="90" stroke="#CBD5E1" strokeWidth="1.5" />
        <rect x="64" y="54" width="38" height="36" rx="5" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2" />
        <text x="83" y="76" fontSize="10" fontWeight="700" fill="#1E40AF" textAnchor="middle">m</text>
        <SvgArrow x1={102} y1={72} x2={182} y2={72} color="#059669" strokeWidth={2.5} id="mlm-v1" />
        <SvgArrow x1={102} y1={46} x2={196} y2={46} color="#2563EB" strokeWidth={2.8} id="mlm-p1" />
        <text x="142" y="86" fontSize="10" fontWeight="700" fill="#059669" textAnchor="middle">v</text>
        <text x="148" y="38" fontSize="10" fontWeight="700" fill="#2563EB" textAnchor="middle">p = mv</text>

        <line x1="28" y1="158" x2={w - 28} y2="158" stroke="#CBD5E1" strokeWidth="1.5" />
        <rect x="52" y="114" width="60" height="44" rx="5" fill="#FEE2E2" stroke="#DC2626" strokeWidth="2" />
        <text x="82" y="140" fontSize="10" fontWeight="700" fill="#991B1B" textAnchor="middle">3m</text>
        <SvgArrow x1={112} y1={136} x2={166} y2={136} color="#059669" strokeWidth={2.4} id="mlm-v2" />
        <SvgArrow x1={112} y1={110} x2={290} y2={110} color="#DC2626" strokeWidth={3} id="mlm-p2" />
        <text x="140" y="150" fontSize="10" fontWeight="700" fill="#059669" textAnchor="middle">v</text>
        <text x="200" y="102" fontSize="10" fontWeight="700" fill="#DC2626" textAnchor="middle">3p = (3m)v</text>
        <text x={w / 2} y="186" fontSize="10" fontWeight="600" fill="#475569" textAnchor="middle">
          Momentum scales linearly with both mass m and velocity v
        </text>
      </>
    );
  }

  if (kind === 'mom-impulse') {
    const gx0 = 54;
    const gy0 = 152;
    return (
      <>
        <line x1={gx0} y1={gy0} x2={w - 30} y2={gy0} stroke="#64748B" strokeWidth="1.6" />
        <line x1={gx0} y1="26" x2={gx0} y2={gy0} stroke="#64748B" strokeWidth="1.6" />
        <path d={`M 88 ${gy0} Q 180 18 272 ${gy0} Z`} fill="#DBEAFE" fillOpacity="0.88" stroke="#2563EB" strokeWidth="2.5" />
        <rect x="88" y="88" width="184" height={gy0 - 88} fill="none" stroke="#DC2626" strokeWidth="1.8" strokeDasharray="5 4" />
        <text x={gx0 - 20} y="38" fontSize="11" fontWeight="700" fill="#0F172A">F(t)</text>
        <text x={w - 26} y={gy0 + 4} fontSize="11" fill="#475569">t</text>
        <text x="180" y="126" fontSize="11" fontWeight="700" fill="#1D4ED8" textAnchor="middle">Area J = ∫ F(t) dt</text>
        <text x="280" y="88" fontSize="10" fontWeight="700" fill="#DC2626">Favg</text>
        <text x="88" y={gy0 + 16} fontSize="10" fill="#64748B" textAnchor="middle">tᵢ</text>
        <text x="272" y={gy0 + 16} fontSize="10" fill="#64748B" textAnchor="middle">tf</text>
      </>
    );
  }

  if (kind === 'mom-impulse-theorem') {
    return (
      <>
        <line x1="24" y1="138" x2={w - 24} y2="138" stroke="#64748B" strokeWidth="2" />
        <circle cx="72" cy="122" r="14" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2" />
        <SvgArrow x1={88} y1={122} x2={136} y2={122} color="#2563EB" strokeWidth={2.5} id="mit-pi" />
        <text x="112" y="108" fontSize="10" fontWeight="700" fill="#2563EB" textAnchor="middle">pᵢ</text>

        <rect x="150" y="54" width="60" height="40" rx="6" fill="#FEE2E2" stroke="#DC2626" strokeWidth="1.8" />
        <text x="180" y="72" fontSize="10" fontWeight="700" fill="#DC2626" textAnchor="middle">+ Impulse J</text>
        <text x="180" y="86" fontSize="9" fill="#991B1B" textAnchor="middle">∫F dt</text>

        <circle cx="242" cy="122" r="14" fill="#D1FAE5" stroke="#059669" strokeWidth="2" />
        <SvgArrow x1={258} y1={122} x2={334} y2={122} color="#059669" strokeWidth={2.8} id="mit-pf" />
        <text x="296" y="108" fontSize="10" fontWeight="700" fill="#059669" textAnchor="middle">pf = pᵢ + J</text>
        <text x={w / 2} y="176" fontSize="10" fontWeight="700" fill="#0F172A" textAnchor="middle">
          J = Favg Δt = Δp = pf − pᵢ
        </text>
      </>
    );
  }

  if (kind === 'mom-conservation') {
    return (
      <>
        <rect x="24" y="24" width={w - 48} height="64" rx="8" fill="#F8FAFC" stroke="#CBD5E1" />
        <text x="36" y="42" fontSize="10" fontWeight="700" fill="#334155">Before (Fext = 0)</text>
        <rect x="76" y="50" width="38" height="28" rx="4" fill="#DBEAFE" stroke="#2563EB" strokeWidth="1.8" />
        <text x="95" y="68" fontSize="10" fontWeight="700" fill="#1E40AF" textAnchor="middle">m₁</text>
        <SvgArrow x1={114} y1={64} x2={170} y2={64} color="#2563EB" strokeWidth={2.4} id="mc-p1" />
        <rect x="220" y="48" width="44" height="30" rx="4" fill="#FEE2E2" stroke="#DC2626" strokeWidth="1.8" />
        <text x="242" y="67" fontSize="10" fontWeight="700" fill="#991B1B" textAnchor="middle">m₂</text>
        <text x="296" y="67" fontSize="10" fontWeight="700" fill="#059669" textAnchor="middle">Ptot = const</text>

        <rect x="24" y="104" width={w - 48} height="68" rx="8" fill="#ECFDF5" stroke="#A7F3D0" />
        <text x="36" y="122" fontSize="10" fontWeight="700" fill="#065F46">After (Internal F₁₂ = −F₂₁ cancels)</text>
        <rect x="84" y="134" width="38" height="28" rx="4" fill="#DBEAFE" stroke="#2563EB" strokeWidth="1.8" />
        <SvgArrow x1={84} y1={148} x2={46} y2={148} color="#2563EB" strokeWidth={2.2} id="mc-p1f" />
        <rect x="218" y="132" width="44" height="30" rx="4" fill="#FEE2E2" stroke="#DC2626" strokeWidth="1.8" />
        <SvgArrow x1={262} y1={147} x2={326} y2={147} color="#DC2626" strokeWidth={2.5} id="mc-p2f" />
        <text x={w / 2} y="190" fontSize="10" fontWeight="700" fill="#0F172A" textAnchor="middle">
          p₁ᵢ + p₂ᵢ = p₁f + p₂f
        </text>
      </>
    );
  }

  if (kind === 'mom-center-of-mass') {
    return (
      <>
        <line x1="36" y1="142" x2={w - 30} y2="142" stroke="#64748B" strokeWidth="1.8" />
        <line x1="48" y1="30" x2="48" y2="156" stroke="#94A3B8" strokeWidth="1.4" />
        <line x1="78" y1="108" x2="274" y2="82" stroke="#94A3B8" strokeWidth="2" strokeDasharray="5 4" />
        <circle cx="78" cy="108" r="10" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2" />
        <text x="78" y="112" fontSize="9" fontWeight="700" fill="#1E40AF" textAnchor="middle">m₁</text>
        <circle cx="274" cy="82" r="18" fill="#FEE2E2" stroke="#DC2626" strokeWidth="2" />
        <text x="274" y="86" fontSize="10" fontWeight="700" fill="#991B1B" textAnchor="middle">3m₁</text>
        {/* CM closer to heavy mass */}
        <circle cx="225" cy="89" r="7" fill="#059669" stroke="#FFFFFF" strokeWidth="2" />
        <text x="225" y="72" fontSize="10" fontWeight="700" fill="#059669" textAnchor="middle">CM</text>
        <SvgArrow x1={48} y1={142} x2={221} y2={92} color="#059669" strokeWidth={2.2} id="mcm-rcm" />
        <text x="142" y="128" fontSize="10" fontWeight="700" fill="#059669">Rcm = Σ mᵢrᵢ / M</text>
        <text x={w / 2} y="176" fontSize="10" fill="#475569" textAnchor="middle">
          Center of mass sits 3× closer to the heavier mass 3m₁
        </text>
      </>
    );
  }

  if (kind === 'mom-cm-motion') {
    return (
      <>
        {/* Smooth parabolic trajectory of CM vs spinning fragments */}
        <path d="M 48 156 Q 175 24 306 156" fill="none" stroke="#059669" strokeWidth="2.8" />
        <circle cx="175" cy="90" r="6" fill="#059669" />
        <circle cx="228" cy="108" r="5" fill="#F59E0B" />
        <text x="228" y="96" fontSize="9" fontWeight="700" fill="#B45309" textAnchor="middle">Burst!</text>
        {/* Fragment trajectories diverging */}
        <path d="M 228 108 Q 258 64 294 64" fill="none" stroke="#2563EB" strokeWidth="2" strokeDasharray="4 3" />
        <path d="M 228 108 Q 272 132 316 172" fill="none" stroke="#DC2626" strokeWidth="2" strokeDasharray="4 3" />
        <circle cx="294" cy="64" r="5" fill="#2563EB" />
        <circle cx="316" cy="172" r="6" fill="#DC2626" />
        <circle cx="268" cy="126" r="5" fill="#059669" />
        <text x="152" y="54" fontSize="10" fontWeight="700" fill="#059669" textAnchor="middle">CM follows Fext = M acm</text>
        <text x="180" y="182" fontSize="10" fill="#475569" textAnchor="middle">
          Internal explosion forces cannot alter Rcm trajectory
        </text>
      </>
    );
  }

  if (kind === 'mom-cm-frame') {
    return (
      <>
        <rect x="24" y="26" width="146" height="148" rx="8" fill="#F8FAFC" stroke="#CBD5E1" />
        <text x="97" y="44" fontSize="10" fontWeight="700" fill="#334155" textAnchor="middle">Lab Frame</text>
        <circle cx="62" cy="104" r="10" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2" />
        <SvgArrow x1={74} y1={104} x2={136} y2={104} color="#2563EB" strokeWidth={2.4} id="mcf-lv1" />
        <circle cx="132" cy="136" r="10" fill="#FEE2E2" stroke="#DC2626" strokeWidth="2" />
        <text x="97" y="160" fontSize="9" fill="#475569" textAnchor="middle">Vcm = (p₁+p₂)/M ≠ 0</text>

        <rect x="190" y="26" width="146" height="148" rx="8" fill="#ECFDF5" stroke="#A7F3D0" />
        <text x="263" y="44" fontSize="10" fontWeight="700" fill="#065F46" textAnchor="middle">CM Frame (P′ = 0)</text>
        <circle cx="236" cy="104" r="10" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2" />
        <SvgArrow x1={246} y1={104} x2={290} y2={104} color="#2563EB" strokeWidth={2.4} id="mcf-cv1" />
        <circle cx="292" cy="136" r="10" fill="#FEE2E2" stroke="#DC2626" strokeWidth="2" />
        <SvgArrow x1={282} y1={136} x2={238} y2={136} color="#DC2626" strokeWidth={2.4} id="mcf-cv2" />
        <text x="263" y="160" fontSize="9" fontWeight="700" fill="#065F46" textAnchor="middle">p₁′ = −p₂′ always</text>
      </>
    );
  }

  if (kind === 'mom-collisions-impact') {
    return (
      <>
        <text x={w / 2} y="30" fontSize="10" fontWeight="700" fill="#0F172A" textAnchor="middle">
          Brief Contact Phase: Compression → Restitution
        </text>
        <line x1="28" y1="146" x2={w - 28} y2="146" stroke="#64748B" strokeWidth="2" />
        <ellipse cx="146" cy="122" rx="22" ry="24" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2" />
        <ellipse cx="192" cy="122" rx="22" ry="24" fill="#FEE2E2" stroke="#DC2626" strokeWidth="2" />
        <SvgArrow x1={164} y1={90} x2={122} y2={90} color="#2563EB" strokeWidth={2.4} id="mci-f21" />
        <SvgArrow x1={174} y1={90} x2={216} y2={90} color="#DC2626" strokeWidth={2.4} id="mci-f12" />
        <text x="120" y="78" fontSize="10" fontWeight="700" fill="#2563EB" textAnchor="middle">F₂₁</text>
        <text x="218" y="78" fontSize="10" fontWeight="700" fill="#DC2626" textAnchor="middle">F₁₂ = −F₂₁</text>
        <text x={w / 2} y="176" fontSize="10" fill="#475569" textAnchor="middle">
          Internal impulse dominates external forces over short Δt
        </text>
      </>
    );
  }

  if (kind === 'mom-elastic-collision') {
    return (
      <>
        <rect x="26" y="26" width={w - 52} height="136" rx="8" fill="#F8FAFC" stroke="#CBD5E1" />
        <text x={w / 2} y="48" fontSize="11" fontWeight="700" fill="#059669" textAnchor="middle">
          Elastic Collision (e = 1): Both P and K Conserved
        </text>
        <circle cx="88" cy="86" r="14" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2" />
        <SvgArrow x1={104} y1={86} x2={156} y2={86} color="#2563EB" strokeWidth={2.5} id="mec-v1" />
        <circle cx="242" cy="86" r="14" fill="#FEE2E2" stroke="#DC2626" strokeWidth="2" />
        <text x="168" y="78" fontSize="10" fontWeight="700" fill="#2563EB">v₁ᵢ = v</text>
        <text x="242" y="112" fontSize="9" fill="#64748B" textAnchor="middle">v₂ᵢ = 0</text>

        <circle cx="144" cy="136" r="14" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2" />
        <text x="144" y="156" fontSize="9" fill="#2563EB" textAnchor="middle">v₁f = 0</text>
        <circle cx="256" cy="136" r="14" fill="#FEE2E2" stroke="#DC2626" strokeWidth="2" />
        <SvgArrow x1={272} y1={136} x2={322} y2={136} color="#DC2626" strokeWidth={2.5} id="mec-v2" />
        <text x="298" y="124" fontSize="10" fontWeight="700" fill="#DC2626" textAnchor="middle">v₂f = v</text>
        <text x={w / 2} y="186" fontSize="10" fontWeight="600" fill="#334155" textAnchor="middle">
          Equal masses (m₁ = m₂) swap velocities completely with ΔK = 0
        </text>
      </>
    );
  }

  if (kind === 'mom-inelastic-collision') {
    return (
      <>
        <text x={w / 2} y="28" fontSize="11" fontWeight="700" fill="#B45309" textAnchor="middle">
          Inelastic Collision (0 &lt; e &lt; 1): P Conserved, ΔK &lt; 0
        </text>
        {/* Energy bar before vs after */}
        <rect x="64" y="52" width="54" height="96" rx="4" fill="#2563EB" />
        <text x="91" y="164" fontSize="10" fontWeight="700" fill="#1E40AF" textAnchor="middle">Kinitial</text>

        <rect x="196" y="84" width="54" height="64" rx="4" fill="#059669" />
        <rect x="196" y="52" width="54" height="32" rx="4" fill="#FCA5A5" stroke="#DC2626" strokeDasharray="3 2" />
        <text x="223" y="164" fontSize="10" fontWeight="700" fill="#065F46" textAnchor="middle">Kfinal</text>
        <text x="262" y="72" fontSize="10" fontWeight="700" fill="#DC2626">Heat &amp; Deformation</text>
        <text x={w / 2} y="188" fontSize="10" fill="#475569" textAnchor="middle">
          Momentum stays exact while permanent deformation/sound drains kinetic energy
        </text>
      </>
    );
  }

  if (kind === 'mom-perfectly-inelastic') {
    return (
      <>
        <line x1="28" y1="84" x2={w - 28} y2="84" stroke="#CBD5E1" strokeWidth="1.5" />
        <rect x="52" y="54" width="38" height="30" rx="4" fill="#DBEAFE" stroke="#2563EB" strokeWidth="1.8" />
        <text x="71" y="73" fontSize="10" fontWeight="700" fill="#1E40AF" textAnchor="middle">m₁</text>
        <SvgArrow x1={90} y1={69} x2={146} y2={69} color="#2563EB" strokeWidth={2.4} id="mpi-v1" />
        <rect x="194" y="50" width="48" height="34" rx="4" fill="#FEE2E2" stroke="#DC2626" strokeWidth="1.8" />
        <text x="218" y="71" fontSize="10" fontWeight="700" fill="#991B1B" textAnchor="middle">m₂</text>
        <text x="264" y="70" fontSize="9" fill="#64748B">Before</text>

        <line x1="28" y1="148" x2={w - 28} y2="148" stroke="#CBD5E1" strokeWidth="1.5" />
        <rect x="128" y="114" width="84" height="34" rx="5" fill="#DDD6FE" stroke="#7C3AED" strokeWidth="2" />
        <text x="170" y="135" fontSize="10" fontWeight="700" fill="#5B21B6" textAnchor="middle">m₁ + m₂ (stuck)</text>
        <SvgArrow x1={212} y1={131} x2={268} y2={131} color="#7C3AED" strokeWidth={2.6} id="mpi-vf" />
        <text x="292" y="135" fontSize="10" fontWeight="700" fill="#7C3AED">vf</text>
        <text x={w / 2} y="178" fontSize="10" fontWeight="700" fill="#0F172A" textAnchor="middle">
          e = 0 ⇒ vf = (m₁v₁ᵢ + m₂v₂ᵢ) / (m₁ + m₂)
        </text>
      </>
    );
  }

  if (kind === 'mom-restitution') {
    return (
      <>
        <line x1="40" y1="150" x2={w - 40} y2="150" stroke="#334155" strokeWidth="2.5" />
        <line x1="68" y1="36" x2="68" y2="150" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="4 3" />
        <circle cx="68" cy="48" r="10" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2" />
        <SvgArrow x1={68} y1={60} x2={68} y2={136} color="#2563EB" strokeWidth={2.4} id="mr-drop" />
        <text x="78" y="46" fontSize="10" fontWeight="700" fill="#2563EB">h₀</text>

        <path d="M 68 140 Q 130 56 172 68 Q 214 56 266 140" fill="none" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="4 3" />
        <circle cx="172" cy="78" r="10" fill="#D1FAE5" stroke="#059669" strokeWidth="2" />
        <line x1="172" y1="78" x2="172" y2="150" stroke="#059669" strokeWidth="1.5" strokeDasharray="4 3" />
        <text x="186" y="76" fontSize="10" fontWeight="700" fill="#059669">h₁ = e² h₀</text>

        <circle cx="272" cy="112" r="10" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" />
        <text x="288" y="116" fontSize="10" fontWeight="700" fill="#B45309">h₂ = e⁴ h₀</text>
        <text x={w / 2} y="178" fontSize="10" fontWeight="700" fill="#0F172A" textAnchor="middle">
          e = |v₂f − v₁f| / |v₁ᵢ − v₂ᵢ| = √(h₁ / h₀)
        </text>
      </>
    );
  }

  if (kind === 'mom-1d-collisions') {
    return (
      <>
        <text x={w / 2} y="28" fontSize="10" fontWeight="700" fill="#0F172A" textAnchor="middle">
          1D Head-On Spectrum: Heavy vs. Light Target
        </text>
        <rect x="34" y="48" width={w - 68} height="50" rx="6" fill="#EFF6FF" stroke="#BFDBFE" />
        <circle cx="72" cy="73" r="16" fill="#2563EB" />
        <text x="72" y="77" fontSize="9" fontWeight="700" fill="#FFFFFF" textAnchor="middle">M</text>
        <SvgArrow x1={92} y1={73} x2={132} y2={73} color="#2563EB" strokeWidth={2.2} id="m1d-h1" />
        <circle cx="204" cy="73" r="8" fill="#059669" />
        <SvgArrow x1={214} y1={73} x2={302} y2={73} color="#059669" strokeWidth={2.5} id="m1d-h2" />
        <text x="260" y="64" fontSize="9" fontWeight="700" fill="#059669" textAnchor="middle">v₂f ≈ 2v₁ᵢ</text>

        <rect x="34" y="110" width={w - 68} height="54" rx="6" fill="#FEF2F2" stroke="#FECACA" />
        <circle cx="114" cy="137" r="8" fill="#DC2626" />
        <SvgArrow x1={104} y1={137} x2={52} y2={137} color="#DC2626" strokeWidth={2.4} id="m1d-l1" />
        <text x="76" y="126" fontSize="9" fontWeight="700" fill="#DC2626" textAnchor="middle">rebound ≈ −v₁ᵢ</text>
        <circle cx="238" cy="137" r="20" fill="#475569" />
        <text x="238" y="141" fontSize="9" fontWeight="700" fill="#FFFFFF" textAnchor="middle">M ≫ m</text>
      </>
    );
  }

  if (kind === 'mom-2d-collisions') {
    return (
      <>
        <line x1="36" y1="104" x2={w - 30} y2="104" stroke="#94A3B8" strokeWidth="1.4" strokeDasharray="5 4" />
        <circle cx="152" cy="104" r="9" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2" />
        <SvgArrow x1={52} y1={104} x2={140} y2={104} color="#2563EB" strokeWidth={2.8} id="m2d-in" />
        <text x="90" y="94" fontSize="10" fontWeight="700" fill="#2563EB" textAnchor="middle">p₁ᵢ</text>

        <SvgArrow x1={160} y1={98} x2={256} y2={46} color="#059669" strokeWidth={2.6} id="m2d-p1" />
        <SvgArrow x1={160} y1={110} x2={244} y2={164} color="#DC2626" strokeWidth={2.6} id="m2d-p2" />
        <text x="218" y="54" fontSize="10" fontWeight="700" fill="#059669">p₁f (θ₁)</text>
        <text x="214" y="168" fontSize="10" fontWeight="700" fill="#DC2626">p₂f (θ₂)</text>
        <text x="192" y="96" fontSize="9" fill="#059669">θ₁</text>
        <text x="192" y="122" fontSize="9" fill="#DC2626">θ₂</text>
        <text x={w / 2} y="186" fontSize="10" fontWeight="700" fill="#0F172A" textAnchor="middle">
          Σ px = const,  Σ py = 0  (and θ₁ + θ₂ = 90° if m₁ = m₂, e = 1)
        </text>
      </>
    );
  }

  if (kind === 'mom-ballistic-pendulum') {
    return (
      <>
        {/* Pivot */}
        <circle cx="180" cy="24" r="4" fill="#334155" />
        <line x1="180" y1="24" x2="180" y2="146" stroke="#64748B" strokeWidth="2" />
        <rect x="156" y="132" width="48" height="32" rx="4" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2" />
        <text x="180" y="152" fontSize="10" fontWeight="700" fill="#1E40AF" textAnchor="middle">M</text>

        {/* Incoming bullet */}
        <circle cx="62" cy="148" r="5" fill="#DC2626" />
        <SvgArrow x1={70} y1={148} x2={148} y2={148} color="#DC2626" strokeWidth={2.6} id="mbp-v" />
        <text x="108" y="138" fontSize="10" fontWeight="700" fill="#DC2626" textAnchor="middle">m, v</text>

        {/* Swung position */}
        <line x1="180" y1="24" x2="278" y2="104" stroke="#059669" strokeWidth="2" strokeDasharray="4 3" />
        <rect x="262" y="92" width="42" height="28" rx="4" fill="#D1FAE5" stroke="#059669" strokeWidth="2" transform="rotate(-35 283 106)" />
        <line x1="204" y1="148" x2="316" y2="148" stroke="#94A3B8" strokeWidth="1.2" strokeDasharray="3 3" />
        <line x1="310" y1="148" x2="310" y2="106" stroke="#D97706" strokeWidth="2" />
        <text x="322" y="132" fontSize="10" fontWeight="700" fill="#B45309">h</text>
        <text x={w / 2} y="186" fontSize="10" fontWeight="700" fill="#0F172A" textAnchor="middle">
          1) mv = (m + M)V  →  2) ½(m + M)V² = (m + M)gh
        </text>
      </>
    );
  }

  if (kind === 'mom-variable-mass') {
    return (
      <>
        <rect x="52" y="70" width="90" height="44" rx="8" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2" />
        <text x="97" y="96" fontSize="11" fontWeight="700" fill="#1E40AF" textAnchor="middle">M(t), v(t)</text>
        <SvgArrow x1={142} y1={92} x2={204} y2={92} color="#059669" strokeWidth={2.6} id="mvm-v" />
        <text x="174" y="80" fontSize="10" fontWeight="700" fill="#059669" textAnchor="middle">v + dv</text>

        {/* Ejected chunk dm */}
        <circle cx="242" cy="126" r="10" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" />
        <text x="242" y="130" fontSize="9" fontWeight="700" fill="#92400E" textAnchor="middle">|dm|</text>
        <SvgArrow x1={230} y1={126} x2={166} y2={126} color="#DC2626" strokeWidth={2.4} id="mvm-ex" />
        <text x="196" y="144" fontSize="10" fontWeight="700" fill="#DC2626" textAnchor="middle">vex (relative)</text>

        <text x={w / 2} y="36" fontSize="11" fontWeight="700" fill="#0F172A" textAnchor="middle">
          Constant-Mass System = Rocket + Ejected Mass dm
        </text>
        <text x={w / 2} y="178" fontSize="10" fill="#475569" textAnchor="middle">
          Track the fixed total mass before &amp; after ejection over dt
        </text>
      </>
    );
  }

  // mom-rocket-equation
  return (
    <>
      <g transform="translate(88, 108)">
        <polygon points="-24,-20 28,-20 56,0 28,20 -24,20" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2" />
        <polygon points="-24,-12 -48,-24 -36,0 -48,24 -24,12" fill="#F97316" stroke="#EA580C" strokeWidth="1.5" />
        <text x="4" y="4" fontSize="10" fontWeight="700" fill="#1E40AF" textAnchor="middle">m(t)</text>
      </g>
      <SvgArrow x1={148} y1={108} x2={224} y2={108} color="#059669" strokeWidth={2.8} id="mre-th" />
      <text x="188" y="96" fontSize="10" fontWeight="700" fill="#059669" textAnchor="middle">Fthrust = −vex dm/dt</text>

      {/* Mini log curve */}
      <rect x="236" y="44" width="100" height="84" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
      <path d="M 248 114 Q 266 74 324 58" fill="none" stroke="#2563EB" strokeWidth="2.4" />
      <text x="286" y="142" fontSize="9" fontWeight="700" fill="#2563EB" textAnchor="middle">Δv = vex ln(m₀/mf)</text>
      <text x={w / 2} y="182" fontSize="10" fontWeight="700" fill="#0F172A" textAnchor="middle">
        Tsiolkovsky Rocket Equation (zero external force)
      </text>
    </>
  );
}

export function MomentumPracticeSvgContent({
  diagram,
}: {
  diagram: Extract<PracticeQuestion['diagram'], { title: string }>;
}) {
  if (diagram.kind === 'mom-impulse-pulse') {
    const gx0 = 46;
    const gy0 = 152;
    return (
      <>
        <line x1={gx0} y1={gy0} x2="296" y2={gy0} stroke="#64748B" strokeWidth="1.6" />
        <line x1={gx0} y1="26" x2={gx0} y2={gy0} stroke="#64748B" strokeWidth="1.6" />
        <polygon points={`${gx0},${gy0} 126,44 206,44 266,${gy0}`} fill="#DBEAFE" fillOpacity="0.85" stroke="#2563EB" strokeWidth="2.4" />
        <line x1="126" y1="44" x2="126" y2={gy0} stroke="#94A3B8" strokeDasharray="3 3" />
        <line x1="206" y1="44" x2="206" y2={gy0} stroke="#94A3B8" strokeDasharray="3 3" />
        <text x="26" y="48" fontSize="10" fontWeight="700" fill="#2563EB">40 N</text>
        <text x={gx0 - 4} y={gy0 + 15} fontSize="10" fill="#475569">0</text>
        <text x="120" y={gy0 + 15} fontSize="10" fill="#475569">0.2</text>
        <text x="200" y={gy0 + 15} fontSize="10" fill="#475569">0.5</text>
        <text x="260" y={gy0 + 15} fontSize="10" fill="#475569">0.7 s</text>
        <text x="166" y="106" fontSize="10" fontWeight="700" fill="#1E40AF" textAnchor="middle">Area J = ?</text>
      </>
    );
  }

  if (diagram.kind === 'mom-2d-scatter') {
    return (
      <>
        <line x1="28" y1="104" x2="296" y2="104" stroke="#94A3B8" strokeWidth="1.4" strokeDasharray="5 4" />
        <circle cx="144" cy="104" r="8" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2" />
        <SvgArrow x1={48} y1={104} x2={132} y2={104} color="#2563EB" strokeWidth={2.6} id="pq-m2d-in" />
        <text x="90" y="94" fontSize="10" fontWeight="700" fill="#2563EB" textAnchor="middle">p₁ᵢ = 10 kg·m/s</text>
        <SvgArrow x1={152} y1={98} x2={236} y2={48} color="#059669" strokeWidth={2.5} id="pq-m2d-1" />
        <SvgArrow x1={152} y1={110} x2={228} y2={166} color="#DC2626" strokeWidth={2.5} id="pq-m2d-2" />
        <text x="218" y="42" fontSize="10" fontWeight="700" fill="#059669">37° (p₁f = 8)</text>
        <text x="214" y="176" fontSize="10" fontWeight="700" fill="#DC2626">53° (p₂f = ?)</text>
      </>
    );
  }

  // mom-ballistic-swing
  return (
    <>
      <circle cx="164" cy="22" r="4" fill="#334155" />
      <line x1="164" y1="22" x2="164" y2="144" stroke="#64748B" strokeWidth="2" />
      <rect x="142" y="132" width="44" height="28" rx="4" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2" />
      <text x="164" y="150" fontSize="10" fontWeight="700" fill="#1E40AF" textAnchor="middle">1.98 kg</text>
      <circle cx="54" cy="146" r="4.5" fill="#DC2626" />
      <SvgArrow x1={62} y1={146} x2={134} y2={146} color="#DC2626" strokeWidth={2.4} id="pq-mbs-b" />
      <text x="98" y="136" fontSize="10" fontWeight="700" fill="#DC2626" textAnchor="middle">20 g, v = ?</text>
      <line x1="164" y1="22" x2="256" y2="96" stroke="#059669" strokeWidth="2" strokeDasharray="4 3" />
      <rect x="242" y="88" width="36" height="24" rx="3" fill="#D1FAE5" stroke="#059669" strokeWidth="1.8" transform="rotate(-35 260 100)" />
      <line x1="186" y1="146" x2="294" y2="146" stroke="#94A3B8" strokeDasharray="3 3" />
      <line x1="288" y1="146" x2="288" y2="100" stroke="#D97706" strokeWidth="2" />
      <text x="294" y="128" fontSize="10" fontWeight="700" fill="#B45309">h = 0.80 m</text>
    </>
  );
}
