import type { PracticeQuestion, TopicDiagramSpec } from '../../types/physics';

function SvgArrow({
  x1,
  y1,
  x2,
  y2,
  color,
  strokeWidth = 2.4,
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

export const ORBITAL_MECHANICS_DIAGRAM_KINDS = new Set<string>([
  'orb-two-body',
  'orb-one-body-reduction',
  'orb-kepler-first',
  'orb-kepler-second',
  'orb-kepler-third',
  'orb-elliptical',
  'orb-parabolic',
  'orb-hyperbolic',
  'orb-energy',
  'orb-escape-velocity',
  'orb-circular-velocity',
  'orb-orbital-period',
  'orb-vis-viva',
  'orb-geostationary',
  'orb-satellite-motion',
  'orb-hohmann-transfer',
  'orb-restricted-3body',
  'orb-lagrange-points',
  'orb-tidal-forces',
  'orb-precession',
]);

export function OrbitalMechanicsTopicSvgContent({
  kind,
}: {
  kind: TopicDiagramSpec['kind'];
  w?: number;
  h?: number;
}) {
  if (kind === 'orb-two-body') {
    return (
      <>
        <line x1="34" y1="168" x2="320" y2="168" stroke="#CBD5E1" strokeWidth="1.2" />
        <line x1="58" y1="24" x2="58" y2="180" stroke="#CBD5E1" strokeWidth="1.2" />
        <text x="48" y="182" fontSize="10" fontWeight="700" fill="#475569">
          O
        </text>
        <line x1="58" y1="168" x2="112" y2="96" stroke="#64748B" strokeWidth="1.6" strokeDasharray="4 3" />
        <line x1="58" y1="168" x2="262" y2="66" stroke="#64748B" strokeWidth="1.6" strokeDasharray="4 3" />
        <line x1="58" y1="168" x2="162" y2="86" stroke="#059669" strokeWidth="2.2" />
        <line x1="112" y1="96" x2="262" y2="66" stroke="#D97706" strokeWidth="2.4" />
        <SvgArrow x1={112} y1={96} x2={160} y2={86} color="#2563EB" id="otb-f12" />
        <SvgArrow x1={262} y1={66} x2={214} y2={76} color="#DC2626" id="otb-f21" />
        <circle cx="112" cy="96" r="11" fill="#F59E0B" stroke="#B45309" strokeWidth="1.8" />
        <circle cx="262" cy="66" r="7" fill="#2563EB" stroke="#1E40AF" strokeWidth="1.6" />
        <circle cx="162" cy="86" r="4.5" fill="#059669" />
        <text x="112" y="79" fontSize="10" fontWeight="700" fill="#92400E" textAnchor="middle">
          m₁
        </text>
        <text x="262" y="52" fontSize="10" fontWeight="700" fill="#1E40AF" textAnchor="middle">
          m₂
        </text>
        <text x="164" y="103" fontSize="9.5" fontWeight="700" fill="#059669">
          CM (R)
        </text>
        <text x="200" y="54" fontSize="9.5" fontWeight="700" fill="#B45309">
          r = r₂ − r₁
        </text>
        <text x="186" y="192" fontSize="9.5" fontWeight="700" fill="#0F172A" textAnchor="middle">
          F₁₂ = −F₂₁   •   R̈ = 0 in isolated space
        </text>
      </>
    );
  }

  if (kind === 'orb-one-body-reduction') {
    return (
      <>
        {/* Left: Barycentric two orbits */}
        <ellipse cx="102" cy="98" rx="28" ry="20" fill="none" stroke="#D97706" strokeWidth="2" />
        <ellipse cx="102" cy="98" rx="68" ry="48" fill="none" stroke="#2563EB" strokeWidth="2" strokeDasharray="5 3" />
        <circle cx="102" cy="98" r="4.5" fill="#0F172A" />
        <circle cx="74" cy="98" r="8" fill="#F59E0B" />
        <circle cx="170" cy="98" r="5" fill="#2563EB" />
        <text x="102" y="164" fontSize="9.5" fontWeight="700" fill="#334155" textAnchor="middle">
          m₁r₁ = m₂r₂ about CM
        </text>

        <SvgArrow x1={184} y1={98} x2={214} y2={98} color="#059669" id="oobr-eq" />
        <text x="199" y="88" fontSize="9.5" fontWeight="700" fill="#059669" textAnchor="middle">
          equiv.
        </text>

        {/* Right: Reduced mass around fixed M = m1 + m2 */}
        <ellipse cx="282" cy="98" rx="58" ry="42" fill="none" stroke="#059669" strokeWidth="2.4" />
        <circle cx="260" cy="98" r="9.5" fill="#F59E0B" stroke="#B45309" strokeWidth="1.6" />
        <circle cx="332" cy="76" r="5" fill="#059669" />
        <line x1="260" y1="98" x2="332" y2="76" stroke="#0F172A" strokeWidth="1.4" />
        <text x="260" y="118" fontSize="9" fontWeight="700" fill="#92400E" textAnchor="middle">
          M = m₁+m₂
        </text>
        <text x="334" y="66" fontSize="9.5" fontWeight="700" fill="#059669">
          μ
        </text>
        <text x="180" y="192" fontSize="9.5" fontWeight="700" fill="#0F172A" textAnchor="middle">
          μ r̈ = −G m₁ m₂ r̂ / r²   with   μ = m₁m₂ / (m₁ + m₂)
        </text>
      </>
    );
  }

  if (kind === 'orb-kepler-first') {
    const cx = 180;
    const cy = 104;
    return (
      <>
        <ellipse cx={cx} cy={cy} rx="118" ry="68" fill="#EFF6FF" fillOpacity="0.45" stroke="#2563EB" strokeWidth="2.4" />
        <line x1={cx - 118} y1={cy} x2={cx + 118} y2={cy} stroke="#94A3B8" strokeWidth="1.2" strokeDasharray="4 3" />
        <line x1={cx} y1={cy - 68} x2={cx} y2={cy + 68} stroke="#CBD5E1" strokeWidth="1.2" />
        {/* Focus F1 at cx - c, c = sqrt(118^2 - 68^2) ≈ 96 */}
        <circle cx={cx - 96} cy={cy} r="9" fill="#F59E0B" stroke="#B45309" strokeWidth="1.6" />
        <circle cx={cx + 96} cy={cy} r="3.5" fill="none" stroke="#64748B" strokeWidth="1.5" />
        <text x={cx - 96} y={cy + 22} fontSize="9.5" fontWeight="700" fill="#92400E" textAnchor="middle">
          F₁ (Sun)
        </text>
        <text x={cx + 96} y={cy + 18} fontSize="9" fill="#64748B" textAnchor="middle">
          F₂ (empty)
        </text>
        {/* Planet at theta ~ 55 deg */}
        <circle cx={cx + 22} cy={cy - 67} r="5.5" fill="#2563EB" />
        <line x1={cx - 96} y1={cy} x2={cx + 22} y2={cy - 67} stroke="#DC2626" strokeWidth="2" />
        <text x={cx - 38} y={cy - 42} fontSize="9.5" fontWeight="700" fill="#DC2626">
          r(θ)
        </text>
        <text x={cx - 64} y={cy - 7} fontSize="9" fontWeight="700" fill="#475569">
          θ
        </text>
        <text x="180" y="194" fontSize="9.5" fontWeight="700" fill="#0F172A" textAnchor="middle">
          r(θ) = p / (1 + e cos θ)   •   c = e a
        </text>
      </>
    );
  }

  if (kind === 'orb-kepler-second') {
    const cx = 180;
    const cy = 104;
    const fx = 108;
    return (
      <>
        <ellipse cx={cx} cy={cy} rx="116" ry="66" fill="none" stroke="#2563EB" strokeWidth="2.2" />
        {/* Fast perihelion sector */}
        <path
          d={`M ${fx} ${cy} L 68 82 A 116 66 0 0 0 68 126 Z`}
          fill="#F59E0B"
          fillOpacity="0.35"
          stroke="#D97706"
          strokeWidth="1.6"
        />
        {/* Slow aphelion sector */}
        <path
          d={`M ${fx} ${cy} L 294 92 A 116 66 0 0 1 294 116 Z`}
          fill="#10B981"
          fillOpacity="0.35"
          stroke="#059669"
          strokeWidth="1.6"
        />
        <circle cx={fx} cy={cy} r="8" fill="#F59E0B" stroke="#B45309" strokeWidth="1.6" />
        <text x="82" y="72" fontSize="9.5" fontWeight="700" fill="#B45309" textAnchor="middle">
          Area ΔA₁
        </text>
        <text x="234" y="88" fontSize="9.5" fontWeight="700" fill="#065F46" textAnchor="middle">
          Area ΔA₂ = ΔA₁
        </text>
        <SvgArrow x1={68} y1={82} x2={82} y2={54} color="#DC2626" id="oks-vp" />
        <SvgArrow x1={294} y1={116} x2={288} y2={136} color="#059669" id="oks-va" />
        <text x="92" y="54" fontSize="9" fontWeight="700" fill="#DC2626">
          v_p (fast)
        </text>
        <text x="294" y="148" fontSize="9" fontWeight="700" fill="#059669" textAnchor="end">
          v_a (slow)
        </text>
        <text x="180" y="194" fontSize="9.5" fontWeight="700" fill="#0F172A" textAnchor="middle">
          dA/dt = L / (2μ) = const   ⇒   r_p v_p = r_a v_a
        </text>
      </>
    );
  }

  if (kind === 'orb-kepler-third') {
    return (
      <>
        <line x1="56" y1="164" x2="322" y2="164" stroke="#64748B" strokeWidth="1.6" />
        <line x1="56" y1="24" x2="56" y2="164" stroke="#64748B" strokeWidth="1.6" />
        <line x1="68" y1="154" x2="306" y2="34" stroke="#2563EB" strokeWidth="2.8" />
        {[
          { x: 96, y: 140, lbl: 'Mercury' },
          { x: 140, y: 118, lbl: 'Earth' },
          { x: 192, y: 92, lbl: 'Mars' },
          { x: 266, y: 54, lbl: 'Jupiter' },
        ].map((p) => (
          <g key={p.lbl}>
            <circle cx={p.x} cy={p.y} r="4.5" fill="#DC2626" />
            <text x={p.x - 4} y={p.y - 9} fontSize="8.5" fontWeight="700" fill="#0F172A" textAnchor="middle">
              {p.lbl}
            </text>
          </g>
        ))}
        <text x="322" y="178" fontSize="9.5" fontWeight="700" fill="#475569" textAnchor="end">
          log₁₀(a / AU)
        </text>
        <text x="64" y="34" fontSize="9.5" fontWeight="700" fill="#0F172A">
          log₁₀(T / yr)
        </text>
        <text x="218" y="138" fontSize="10" fontWeight="700" fill="#1D4ED8">
          Slope = 3/2  (T² ∝ a³)
        </text>
        <text x="180" y="196" fontSize="9.5" fontWeight="700" fill="#0F172A" textAnchor="middle">
          T² = [4π² / G(m₁ + m₂)] a³
        </text>
      </>
    );
  }

  if (kind === 'orb-elliptical') {
    const cx = 180;
    const cy = 100;
    return (
      <>
        <ellipse cx={cx} cy={cy} rx="116" ry="68" fill="#EFF6FF" fillOpacity="0.4" stroke="#2563EB" strokeWidth="2.4" />
        <line x1={cx - 116} y1={cy} x2={cx + 116} y2={cy} stroke="#64748B" strokeWidth="1.4" />
        <line x1={cx} y1={cy - 68} x2={cx} y2={cy} stroke="#059669" strokeWidth="2" />
        {/* Focus */}
        <circle cx={cx - 94} cy={cy} r="7.5" fill="#F59E0B" stroke="#B45309" strokeWidth="1.5" />
        {/* Semi-major axis brace */}
        <line x1={cx} y1={cy - 74} x2={cx + 116} y2={cy - 74} stroke="#DC2626" strokeWidth="1.6" />
        <text x={cx + 58} y={cy - 79} fontSize="9.5" fontWeight="700" fill="#DC2626" textAnchor="middle">
          a
        </text>
        <text x={cx + 8} y={cy - 34} fontSize="9.5" fontWeight="700" fill="#059669">
          b = a√(1−e²)
        </text>
        {/* Semi-latus rectum p */}
        <line x1={cx - 94} y1={cy} x2={cx - 94} y2={cy - 40} stroke="#7C3AED" strokeWidth="2.2" />
        <text x={cx - 101} y={cy - 20} fontSize="9.5" fontWeight="700" fill="#7C3AED" textAnchor="end">
          p
        </text>
        <circle cx={cx - 116} cy={cy} r="4" fill="#DC2626" />
        <circle cx={cx + 116} cy={cy} r="4" fill="#2563EB" />
        <text x={cx - 122} y={cy + 16} fontSize="9" fontWeight="700" fill="#DC2626" textAnchor="end">
          r_p
        </text>
        <text x={cx + 122} y={cy + 16} fontSize="9" fontWeight="700" fill="#2563EB">
          r_a
        </text>
        <text x="180" y="192" fontSize="9.5" fontWeight="700" fill="#0F172A" textAnchor="middle">
          r_p = a(1−e),  r_a = a(1+e),  a = (r_p + r_a)/2
        </text>
      </>
    );
  }

  if (kind === 'orb-parabolic') {
    const fx = 110;
    const fy = 104;
    return (
      <>
        <line x1="32" y1={fy} x2="332" y2={fy} stroke="#CBD5E1" strokeWidth="1.2" strokeDasharray="4 3" />
        {/* Parabola opening right: x = x0 + k y^2 */}
        <path
          d="M 304 26 Q -42 104 304 182"
          fill="none"
          stroke="#059669"
          strokeWidth="2.6"
        />
        <circle cx={fx} cy={fy} r="8" fill="#F59E0B" stroke="#B45309" strokeWidth="1.6" />
        <circle cx="131" cy="104" r="4.5" fill="#0F172A" />
        <line x1={fx} y1={fy} x2="188" y2="56" stroke="#2563EB" strokeWidth="1.8" />
        <circle cx="188" cy="56" r="5" fill="#2563EB" />
        <SvgArrow x1={188} y1={56} x2={244} y2={42} color="#059669" id="opb-v" />
        <text x="248" y="42" fontSize="9.5" fontWeight="700" fill="#059669">
          v = v_esc = √(2μ/r)
        </text>
        <text x="110" y="122" fontSize="9" fontWeight="700" fill="#92400E" textAnchor="middle">
          Focus
        </text>
        <text x="242" y="140" fontSize="9.5" fontWeight="700" fill="#047857">
          r(θ) = p / (1 + cos θ)
        </text>
        <text x="180" y="196" fontSize="9.5" fontWeight="700" fill="#0F172A" textAnchor="middle">
          e = 1,  E = 0  (r → ∞ as v → 0)
        </text>
      </>
    );
  }

  if (kind === 'orb-hyperbolic') {
    const fx = 148;
    const fy = 104;
    return (
      <>
        {/* Asymptotes */}
        <line x1="76" y1="176" x2="292" y2="32" stroke="#94A3B8" strokeWidth="1.4" strokeDasharray="4 4" />
        <line x1="76" y1="32" x2="292" y2="176" stroke="#94A3B8" strokeWidth="1.4" strokeDasharray="4 4" />
        <line x1="36" y1={fy} x2="326" y2={fy} stroke="#CBD5E1" strokeWidth="1.2" />
        {/* Hyperbolic branch around focus */}
        <path d="M 288 26 Q 94 104 288 182" fill="none" stroke="#DC2626" strokeWidth="2.8" />
        <circle cx={fx} cy={fy} r="8.5" fill="#F59E0B" stroke="#B45309" strokeWidth="1.6" />
        <circle cx="191" cy="104" r="4.5" fill="#0F172A" />
        <SvgArrow x1={244} y1={52} x2={288} y2={26} color="#DC2626" id="ohp-vinf" />
        <text x="292" y="34" fontSize="9.5" fontWeight="700" fill="#DC2626">
          v_∞ &gt; 0
        </text>
        <text x="190" y="120" fontSize="9" fontWeight="700" fill="#0F172A" textAnchor="middle">
          r_p
        </text>
        <text x="240" y="92" fontSize="9.5" fontWeight="700" fill="#475569">
          δ turn
        </text>
        <text x="180" y="196" fontSize="9.5" fontWeight="700" fill="#0F172A" textAnchor="middle">
          e &gt; 1,  E = ½v_∞² &gt; 0   •   sin(δ/2) = 1/e
        </text>
      </>
    );
  }

  if (kind === 'orb-energy') {
    const fx = 92;
    const fy = 104;
    return (
      <>
        <circle cx={fx} cy={fy} r="8" fill="#F59E0B" stroke="#B45309" strokeWidth="1.5" />
        {/* Circle e=0, Ellipse e=0.6, Parabola e=1, Hyperbola e=1.5 sharing r_p */}
        <circle cx={fx} cy={fy} r="36" fill="none" stroke="#0284C7" strokeWidth="2" />
        <ellipse cx={fx + 32} cy={fy} rx="68" ry="54" fill="none" stroke="#2563EB" strokeWidth="2.2" />
        <path d="M 196 22 Q -22 104 196 186" fill="none" stroke="#059669" strokeWidth="2.2" strokeDasharray="5 3" />
        <path d="M 164 20 Q -12 104 164 188" fill="none" stroke="#DC2626" strokeWidth="2.2" />
        <text x="218" y="42" fontSize="9.5" fontWeight="700" fill="#DC2626">
          E &gt; 0  (e &gt; 1) Hyperbola
        </text>
        <text x="218" y="64" fontSize="9.5" fontWeight="700" fill="#059669">
          E = 0  (e = 1) Parabola
        </text>
        <text x="218" y="86" fontSize="9.5" fontWeight="700" fill="#2563EB">
          E &lt; 0  (0 &lt; e &lt; 1) Ellipse
        </text>
        <text x="218" y="108" fontSize="9.5" fontWeight="700" fill="#0284C7">
          E = E_min  (e = 0) Circle
        </text>
        <text x="180" y="196" fontSize="9.5" fontWeight="700" fill="#0F172A" textAnchor="middle">
          e = √(1 + 2 E L² / (μ G² M² m²))
        </text>
      </>
    );
  }

  if (kind === 'orb-escape-velocity') {
    const cx = 132;
    const cy = 112;
    return (
      <>
        <circle cx={cx} cy={cy} r="38" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2.2" />
        <text x={cx} y={cy + 4} fontSize="10" fontWeight="700" fill="#1E40AF" textAnchor="middle">
          Planet (M, R)
        </text>
        <circle cx={cx + 38} cy={cy} r="5" fill="#0F172A" />
        <path d={`M ${cx + 38} ${cy} Q ${cx + 104} ${cy - 64} 330 28`} fill="none" stroke="#059669" strokeWidth="2.4" strokeDasharray="5 3" />
        <SvgArrow x1={cx + 38} y1={cy} x2={cx + 76} y2={cy - 44} color="#DC2626" id="oev-v" />
        <text x={cx + 80} y={cy - 46} fontSize="10" fontWeight="700" fill="#DC2626">
          v_esc = √(2GM/R)
        </text>
        <text x="276" y="72" fontSize="9.5" fontWeight="700" fill="#059669">
          r → ∞, v → 0
        </text>
        <text x="180" y="192" fontSize="9.5" fontWeight="700" fill="#0F172A" textAnchor="middle">
          ½ m v_esc² − G M m / R = 0   ⇒   v_esc = √2 v_c
        </text>
      </>
    );
  }

  if (kind === 'orb-circular-velocity') {
    const cx = 166;
    const cy = 100;
    const r = 64;
    return (
      <>
        <circle cx={cx} cy={cy} r="22" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2" />
        <circle cx={cx} cy={cy} r={r} fill="none" stroke="#0284C7" strokeWidth="2.2" strokeDasharray="5 3" />
        <line x1={cx} y1={cy} x2={cx + r} y2={cy} stroke="#64748B" strokeWidth="1.5" />
        <circle cx={cx + r} cy={cy} r="5.5" fill="#0F172A" />
        <SvgArrow x1={cx + r} y1={cy} x2={cx + r} y2={cy - 54} color="#059669" id="ocv-v" />
        <SvgArrow x1={cx + r} y1={cy} x2={cx + r - 38} y2={cy} color="#DC2626" id="ocv-fg" />
        <text x={cx + r + 8} y={cy - 44} fontSize="10" fontWeight="700" fill="#059669">
          v_c = √(GM/r)
        </text>
        <text x={cx + 26} y={cy + 14} fontSize="9.5" fontWeight="700" fill="#DC2626">
          F_g = mv_c²/r
        </text>
        <text x="180" y="192" fontSize="9.5" fontWeight="700" fill="#0F172A" textAnchor="middle">
          K = −½ U   •   E = −G M m / (2r)
        </text>
      </>
    );
  }

  if (kind === 'orb-orbital-period') {
    return (
      <>
        <circle cx="90" cy="100" r="14" fill="#F59E0B" stroke="#B45309" strokeWidth="1.6" />
        <circle cx="90" cy="100" r="38" fill="none" stroke="#2563EB" strokeWidth="2" />
        <circle cx="90" cy="100" r="76" fill="none" stroke="#059669" strokeWidth="2" strokeDasharray="5 3" />
        <circle cx="128" cy="100" r="4.5" fill="#2563EB" />
        <circle cx="166" cy="100" r="5" fill="#059669" />
        <text x="128" y="88" fontSize="9" fontWeight="700" fill="#2563EB" textAnchor="middle">
          r₁, T₁
        </text>
        <text x="174" y="90" fontSize="9" fontWeight="700" fill="#059669">
          r₂ = 4r₁
        </text>
        <rect x="206" y="42" width="136" height="114" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
        <text x="274" y="64" fontSize="10" fontWeight="700" fill="#0F172A" textAnchor="middle">
          Period Scaling
        </text>
        <text x="274" y="88" fontSize="10" fontWeight="700" fill="#2563EB" textAnchor="middle">
          T = 2π √(a³ / μ)
        </text>
        <text x="274" y="112" fontSize="9.5" fontWeight="700" fill="#059669" textAnchor="middle">
          a → 4a ⇒ T → 8T
        </text>
        <text x="274" y="136" fontSize="9" fill="#475569" textAnchor="middle">
          Independent of e!
        </text>
      </>
    );
  }

  if (kind === 'orb-vis-viva') {
    const cx = 180;
    const cy = 98;
    return (
      <>
        <ellipse cx={cx} cy={cy} rx="112" ry="64" fill="none" stroke="#2563EB" strokeWidth="2.4" />
        <circle cx={cx - 92} cy={cy} r="8" fill="#F59E0B" stroke="#B45309" strokeWidth="1.6" />
        <circle cx={cx + 38} cy={cy - 59} r="5.5" fill="#0F172A" />
        <line x1={cx - 92} y1={cy} x2={cx + 38} y2={cy - 59} stroke="#DC2626" strokeWidth="2" />
        <SvgArrow x1={cx + 38} y1={cy - 59} x2={cx - 12} y2={cy - 68} color="#059669" id="ovv-v" />
        <text x={cx - 28} y={cy - 34} fontSize="9.5" fontWeight="700" fill="#DC2626">
          r
        </text>
        <text x={cx - 14} y={cy - 74} fontSize="10" fontWeight="700" fill="#059669">
          v(r)
        </text>
        <line x1={cx} y1={cy + 64} x2={cx + 112} y2={cy + 64} stroke="#64748B" strokeWidth="1.5" />
        <text x={cx + 56} y={cy + 78} fontSize="9.5" fontWeight="700" fill="#475569" textAnchor="middle">
          a
        </text>
        <text x="180" y="194" fontSize="10" fontWeight="700" fill="#0F172A" textAnchor="middle">
          v² = μ (2/r − 1/a)   •   Specific Energy ε = −μ/(2a)
        </text>
      </>
    );
  }

  if (kind === 'orb-geostationary') {
    const cx = 166;
    const cy = 100;
    return (
      <>
        <circle cx={cx} cy={cy} r="26" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2" />
        <text x={cx} y={cy + 4} fontSize="9.5" fontWeight="700" fill="#1E40AF" textAnchor="middle">
          Earth
        </text>
        <path d={`M ${cx - 16} ${cy - 30} A 34 34 0 0 1 ${cx + 16} ${cy - 30}`} fill="none" stroke="#0284C7" strokeWidth="1.8" />
        <text x={cx} y={cy - 36} fontSize="8.5" fontWeight="700" fill="#0284C7" textAnchor="middle">
          ω_Earth (24 h)
        </text>
        <circle cx={cx} cy={cy} r="72" fill="none" stroke="#059669" strokeWidth="2.2" strokeDasharray="5 3" />
        <line x1={cx} y1={cy} x2={cx + 72} y2={cy} stroke="#64748B" strokeWidth="1.4" strokeDasharray="3 3" />
        <rect x={cx + 68} y={cy - 6} width="12" height="12" rx="2" fill="#DC2626" />
        <text x={cx + 86} y={cy - 4} fontSize="9.5" fontWeight="700" fill="#DC2626">
          GEO Sat
        </text>
        <text x={cx + 86} y={cy + 10} fontSize="8.5" fill="#475569">
          r = 42,164 km
        </text>
        <text x={cx + 86} y={cy + 22} fontSize="8.5" fill="#475569">
          h = 35,786 km
        </text>
        <text x="180" y="192" fontSize="9.5" fontWeight="700" fill="#0F172A" textAnchor="middle">
          T_orb = T_sidereal = 23h 56m 4s  (i = 0°, e = 0)
        </text>
      </>
    );
  }

  if (kind === 'orb-satellite-motion') {
    return (
      <>
        <rect x="28" y="34" width="304" height="132" rx="6" fill="#EFF6FF" stroke="#93C5FD" strokeWidth="1.5" />
        <line x1="28" y1="100" x2="332" y2="100" stroke="#94A3B8" strokeWidth="1.2" strokeDasharray="4 3" />
        <text x="36" y="94" fontSize="8.5" fontWeight="700" fill="#64748B">
          Equator
        </text>
        {/* Orbit 1 ground track */}
        <path d="M 32 100 Q 104 38 176 100 T 308 100" fill="none" stroke="#2563EB" strokeWidth="2.4" />
        {/* Orbit 2 shifted westward */}
        <path d="M 32 128 Q 76 42 146 100 T 278 100" fill="none" stroke="#DC2626" strokeWidth="2" strokeDasharray="5 3" />
        <SvgArrow x1={176} y1={100} x2={146} y2={100} color="#059669" id="osm-shift" />
        <text x="161" y="116" fontSize="9" fontWeight="700" fill="#059669" textAnchor="middle">
          Δλ West
        </text>
        <text x="180" y="188" fontSize="9.5" fontWeight="700" fill="#0F172A" textAnchor="middle">
          Earth rotates eastward ⇒ Ground track precesses westward by ω_E T
        </text>
      </>
    );
  }

  if (kind === 'orb-hohmann-transfer') {
    const cx = 166;
    const cy = 102;
    return (
      <>
        <circle cx={cx} cy={cy} r="10" fill="#F59E0B" stroke="#B45309" strokeWidth="1.5" />
        <circle cx={cx} cy={cy} r="36" fill="none" stroke="#2563EB" strokeWidth="2" />
        <circle cx={cx} cy={cy} r="76" fill="none" stroke="#059669" strokeWidth="2" />
        {/* Transfer ellipse from (cx - 36, cy) to (cx + 76, cy): center at cx + 20, rx = 56, ry = 52 */}
        <path
          d={`M ${cx - 36} ${cy} A 56 52 0 0 1 ${cx + 76} ${cy}`}
          fill="none"
          stroke="#DC2626"
          strokeWidth="2.6"
          strokeDasharray="6 4"
        />
        <circle cx={cx - 36} cy={cy} r="4.5" fill="#DC2626" />
        <circle cx={cx + 76} cy={cy} r="4.5" fill="#DC2626" />
        <SvgArrow x1={cx - 36} y1={cy} x2={cx - 36} y2={cy - 34} color="#DC2626" id="oht-dv1" />
        <SvgArrow x1={cx + 76} y1={cy} x2={cx + 76} y2={cy + 34} color="#DC2626" id="oht-dv2" />
        <text x={cx - 42} y={cy - 22} fontSize="9.5" fontWeight="700" fill="#DC2626" textAnchor="end">
          Δv₁ burn
        </text>
        <text x={cx + 82} y={cy + 26} fontSize="9.5" fontWeight="700" fill="#DC2626">
          Δv₂ burn
        </text>
        <text x={cx + 20} y={cy - 56} fontSize="9" fontWeight="700" fill="#DC2626" textAnchor="middle">
          Transfer Ellipse (a_tx = (r₁+r₂)/2)
        </text>
        <text x="180" y="194" fontSize="9.5" fontWeight="700" fill="#0F172A" textAnchor="middle">
          t_transfer = π √(a_tx³ / μ)   •   Δv_tot = Δv₁ + Δv₂
        </text>
      </>
    );
  }

  if (kind === 'orb-restricted-3body') {
    return (
      <>
        {/* Zero-velocity lobe contours */}
        <ellipse cx="180" cy="100" rx="134" ry="74" fill="#EFF6FF" fillOpacity="0.4" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="4 4" />
        <path
          d="M 76 100 C 76 58 176 58 198 88 C 212 72 268 70 268 100 C 268 130 212 128 198 112 C 176 142 76 142 76 100 Z"
          fill="#DCFCE7"
          fillOpacity="0.5"
          stroke="#059669"
          strokeWidth="2"
        />
        <circle cx="126" cy="100" r="14" fill="#F59E0B" stroke="#B45309" strokeWidth="1.6" />
        <circle cx="238" cy="100" r="7" fill="#2563EB" stroke="#1E40AF" strokeWidth="1.5" />
        <circle cx="198" cy="100" r="3.5" fill="#DC2626" />
        <text x="126" y="126" fontSize="9" fontWeight="700" fill="#92400E" textAnchor="middle">
          M₁ (1−μ)
        </text>
        <text x="238" y="120" fontSize="9" fontWeight="700" fill="#1E40AF" textAnchor="middle">
          M₂ (μ)
        </text>
        <text x="198" y="76" fontSize="8.5" fontWeight="700" fill="#DC2626" textAnchor="middle">
          L₁ Neck
        </text>
        <text x="180" y="192" fontSize="9.5" fontWeight="700" fill="#0F172A" textAnchor="middle">
          Jacobi Integral: C_J = 2Ω(x,y) − v² = const   (Allowed: 2Ω ≥ C_J)
        </text>
      </>
    );
  }

  if (kind === 'orb-lagrange-points') {
    const cx = 166;
    const cy = 102;
    return (
      <>
        <circle cx={cx} cy={cy} r="62" fill="none" stroke="#94A3B8" strokeWidth="1.4" strokeDasharray="4 4" />
        <line x1="60" y1={cy} x2="296" y2={cy} stroke="#CBD5E1" strokeWidth="1.2" />
        {/* Primary and Secondary */}
        <circle cx={cx - 10} cy={cy} r="11" fill="#F59E0B" stroke="#B45309" strokeWidth="1.5" />
        <circle cx={cx + 62} cy={cy} r="6" fill="#2563EB" stroke="#1E40AF" strokeWidth="1.5" />
        {/* Equilateral triangle to L4, L5 */}
        <polygon
          points={`${cx - 10},${cy} ${cx + 62},${cy} ${cx + 26},${cy - 62}`}
          fill="none"
          stroke="#059669"
          strokeWidth="1.3"
          strokeDasharray="3 3"
        />
        <polygon
          points={`${cx - 10},${cy} ${cx + 62},${cy} ${cx + 26},${cy + 62}`}
          fill="none"
          stroke="#059669"
          strokeWidth="1.3"
          strokeDasharray="3 3"
        />
        {[
          { x: cx + 41, y: cy, lbl: 'L₁', dy: -9, col: '#DC2626' },
          { x: cx + 84, y: cy, lbl: 'L₂', dy: -9, col: '#DC2626' },
          { x: cx - 72, y: cy, lbl: 'L₃', dy: -9, col: '#DC2626' },
          { x: cx + 26, y: cy - 62, lbl: 'L₄ (stable)', dy: -8, col: '#059669' },
          { x: cx + 26, y: cy + 62, lbl: 'L₅ (stable)', dy: 14, col: '#059669' },
        ].map((pt) => (
          <g key={pt.lbl}>
            <circle cx={pt.x} cy={pt.y} r="4" fill={pt.col} />
            <text x={pt.x} y={pt.y + pt.dy} fontSize="9" fontWeight="700" fill={pt.col} textAnchor="middle">
              {pt.lbl}
            </text>
          </g>
        ))}
        <text x="180" y="194" fontSize="9.5" fontWeight="700" fill="#0F172A" textAnchor="middle">
          Collinear L₁–L₃ (unstable saddles)  •  Triangular L₄, L₅ (stable if 27μ(1−μ) &lt; 1)
        </text>
      </>
    );
  }

  if (kind === 'orb-tidal-forces') {
    return (
      <>
        <circle cx="82" cy="100" r="24" fill="#F59E0B" stroke="#B45309" strokeWidth="1.8" />
        <text x="82" y="104" fontSize="9.5" fontWeight="700" fill="#78350F" textAnchor="middle">
          Host M
        </text>
        {/* Tidally elongated moon */}
        <ellipse cx="238" cy="100" rx="52" ry="34" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2.2" />
        <circle cx="238" cy="100" r="3.5" fill="#0F172A" />
        {/* Quadrupolar tidal vectors */}
        <SvgArrow x1={186} y1={100} x2={150} y2={100} color="#DC2626" id="otf-l" />
        <SvgArrow x1={290} y1={100} x2={326} y2={100} color="#DC2626" id="otf-r" />
        <SvgArrow x1={238} y1={66} x2={238} y2={88} color="#059669" id="otf-t" />
        <SvgArrow x1={238} y1={134} x2={238} y2={112} color="#059669" id="otf-b" />
        <text x="150" y="88" fontSize="9" fontWeight="700" fill="#DC2626">
          Stretch
        </text>
        <text x="308" y="88" fontSize="9" fontWeight="700" fill="#DC2626">
          Stretch
        </text>
        <text x="238" y="56" fontSize="9" fontWeight="700" fill="#059669" textAnchor="middle">
          Squeeze (−GMR/r³)
        </text>
        <text x="180" y="190" fontSize="9.5" fontWeight="700" fill="#0F172A" textAnchor="middle">
          Δg_tidal = 2 G M R / r³   •   Roche Limit d_R ≈ 2.44 R_M (ρ_M/ρ_m)^(1/3)
        </text>
      </>
    );
  }

  // orb-precession
  const cx = 176;
  const cy = 102;
  return (
    <>
      <circle cx={cx} cy={cy} r="8" fill="#F59E0B" stroke="#B45309" strokeWidth="1.6" />
      {[-22, 0, 22].map((deg, idx) => (
        <ellipse
          key={deg}
          cx={cx + 28 * Math.cos((deg * Math.PI) / 180)}
          cy={cy + 28 * Math.sin((deg * Math.PI) / 180)}
          rx="74"
          ry="44"
          fill="none"
          stroke={idx === 0 ? '#94A3B8' : idx === 1 ? '#2563EB' : '#DC2626'}
          strokeWidth={idx === 2 ? '2.4' : '1.8'}
          strokeDasharray={idx === 0 ? '4 4' : undefined}
          transform={`rotate(${deg} ${cx} ${cy})`}
        />
      ))}
      <SvgArrow x1={cx - 46} y1={cy - 18} x2={cx - 46} y2={cy + 16} color="#DC2626" id="opr-adv" />
      <text x={cx - 56} y={cy + 2} fontSize="9.5" fontWeight="700" fill="#DC2626" textAnchor="end">
        Δφ &gt; 0
      </text>
      <text x="180" y="192" fontSize="9.5" fontWeight="700" fill="#0F172A" textAnchor="middle">
        Apsidal Advance: Δφ_GR = 6πGM / [c² a (1 − e²)] per orbit
      </text>
    </>
  );
}

export function OrbitalMechanicsPracticeSvgContent({
  diagram,
}: {
  diagram: Extract<PracticeQuestion['diagram'], { title: string }>;
}) {
  if (diagram.kind === 'orb-two-body-barycenter') {
    return (
      <>
        <ellipse cx="122" cy="100" rx="34" ry="26" fill="none" stroke="#D97706" strokeWidth="2" />
        <ellipse cx="122" cy="100" rx="102" ry="72" fill="none" stroke="#2563EB" strokeWidth="2" strokeDasharray="5 3" />
        <line x1="88" y1="100" x2="224" y2="100" stroke="#475569" strokeWidth="1.6" />
        <circle cx="122" cy="100" r="4.5" fill="#059669" />
        <circle cx="88" cy="100" r="9.5" fill="#F59E0B" stroke="#B45309" strokeWidth="1.6" />
        <circle cx="224" cy="100" r="6" fill="#2563EB" stroke="#1E40AF" strokeWidth="1.5" />
        <text x="122" y="118" fontSize="9" fontWeight="700" fill="#059669" textAnchor="middle">
          CM
        </text>
        <text x="88" y="84" fontSize="9.5" fontWeight="700" fill="#92400E" textAnchor="middle">
          m₁ = 3M☉
        </text>
        <text x="224" y="86" fontSize="9.5" fontWeight="700" fill="#1E40AF" textAnchor="middle">
          m₂ = 1M☉
        </text>
        <text x="105" y="94" fontSize="8.5" fontWeight="700" fill="#DC2626" textAnchor="middle">
          r₁=?
        </text>
        <text x="160" y="188" fontSize="9.5" fontWeight="700" fill="#0F172A" textAnchor="middle">
          Total Separation d = r₁ + r₂ = 12.0 AU
        </text>
      </>
    );
  }

  if (diagram.kind === 'orb-hohmann-transfer') {
    const cx = 148;
    const cy = 100;
    return (
      <>
        <circle cx={cx} cy={cy} r="8.5" fill="#F59E0B" stroke="#B45309" strokeWidth="1.5" />
        <circle cx={cx} cy={cy} r="32" fill="none" stroke="#2563EB" strokeWidth="2" />
        <circle cx={cx} cy={cy} r="72" fill="none" stroke="#059669" strokeWidth="2" />
        <path
          d={`M ${cx - 32} ${cy} A 52 46 0 0 1 ${cx + 72} ${cy}`}
          fill="none"
          stroke="#DC2626"
          strokeWidth="2.5"
          strokeDasharray="5 3"
        />
        <circle cx={cx - 32} cy={cy} r="4" fill="#DC2626" />
        <circle cx={cx + 72} cy={cy} r="4" fill="#DC2626" />
        <text x={cx - 36} y={cy + 14} fontSize="8.5" fontWeight="700" fill="#2563EB" textAnchor="end">
          r₁ = 8,000 km
        </text>
        <text x={cx + 76} y={cy + 14} fontSize="8.5" fontWeight="700" fill="#059669">
          r₂ = 32,000 km
        </text>
        <text x={cx + 20} y={cy - 52} fontSize="9" fontWeight="700" fill="#DC2626" textAnchor="middle">
          Transfer Ellipse (a_tx = ?)
        </text>
      </>
    );
  }

  // orb-lagrange-points-map
  const cx = 152;
  const cy = 102;
  return (
    <>
      <circle cx={cx} cy={cy} r="58" fill="none" stroke="#94A3B8" strokeWidth="1.3" strokeDasharray="4 4" />
      <line x1="56" y1={cy} x2="266" y2={cy} stroke="#CBD5E1" strokeWidth="1.2" />
      <circle cx={cx - 8} cy={cy} r="9" fill="#F59E0B" stroke="#B45309" strokeWidth="1.5" />
      <circle cx={cx + 58} cy={cy} r="5" fill="#2563EB" />
      <circle cx={cx + 38} cy={cy} r="3.5" fill="#DC2626" />
      <circle cx={cx + 78} cy={cy} r="3.5" fill="#DC2626" />
      <circle cx={cx - 66} cy={cy} r="3.5" fill="#DC2626" />
      <circle cx={cx + 25} cy={cy - 56} r="4" fill="#059669" />
      <circle cx={cx + 25} cy={cy + 56} r="4" fill="#059669" />
      <text x={cx + 38} y={cy - 8} fontSize="8.5" fontWeight="700" fill="#DC2626" textAnchor="middle">
        L₁
      </text>
      <text x={cx + 78} y={cy - 8} fontSize="8.5" fontWeight="700" fill="#DC2626" textAnchor="middle">
        L₂
      </text>
      <text x={cx - 66} y={cy - 8} fontSize="8.5" fontWeight="700" fill="#DC2626" textAnchor="middle">
        L₃
      </text>
      <text x={cx + 25} y={cy - 66} fontSize="9" fontWeight="700" fill="#059669" textAnchor="middle">
        L₄ (60°)
      </text>
      <text x={cx + 25} y={cy + 70} fontSize="9" fontWeight="700" fill="#059669" textAnchor="middle">
        L₅ (60°)
      </text>
    </>
  );
}
