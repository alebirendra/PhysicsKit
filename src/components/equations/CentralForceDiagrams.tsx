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

export const CENTRAL_FORCE_DIAGRAM_KINDS = new Set<string>([
  'cf-definition',
  'cf-properties',
  'cf-angular-momentum',
  'cf-planar-motion',
  'cf-areal-velocity',
  'cf-effective-potential',
  'cf-radial-eq',
  'cf-binet-eq',
  'cf-circular-orbits',
  'cf-orbit-stability',
  'cf-inverse-square',
  'cf-inverse-cube',
  'cf-harmonic-potential',
  'cf-bertrand-theorem',
  'cf-scattering',
]);

export function CentralForceTopicSvgContent({
  kind,
}: {
  kind: TopicDiagramSpec['kind'];
  w?: number;
  h?: number;
}) {
  if (kind === 'cf-definition') {
    const cx = 115;
    const cy = 112;
    return (
      <>
        {[34, 58, 82].map((r) => (
          <circle
            key={r}
            cx={cx}
            cy={cy}
            r={r}
            fill="none"
            stroke="#CBD5E1"
            strokeWidth="1.2"
            strokeDasharray="4 3"
          />
        ))}
        <circle cx={cx} cy={cy} r="9" fill="#0F172A" />
        <text x={cx} y={cy + 19} fontSize="10" fontWeight="700" fill="#0F172A" textAnchor="middle">
          O
        </text>
        <SvgArrow x1={cx + 58} y1={cy - 40} x2={cx + 22} y2={cy - 15} color="#2563EB" id="cfd-f1" />
        <SvgArrow x1={cx - 64} y1={cy - 22} x2={cx - 24} y2={cy - 8} color="#2563EB" id="cfd-f2" />
        <SvgArrow x1={cx + 12} y1={cy + 68} x2={cx + 5} y2={cy + 26} color="#2563EB" id="cfd-f3" />
        <circle cx={cx + 58} cy={cy - 40} r="5.5" fill="#1D4ED8" />
        <text x={cx + 76} y={cy - 42} fontSize="10" fontWeight="700" fill="#1D4ED8">
          F = f(r)r̂
        </text>

        <rect x="224" y="34" width="118" height="150" rx="8" fill="#F8FAFC" stroke="#E2E8F0" />
        <text x="283" y="54" fontSize="10.5" fontWeight="700" fill="#0F172A" textAnchor="middle">
          Central Force Rules
        </text>
        <text x="234" y="78" fontSize="9.5" fill="#1E40AF" fontWeight="600">
          1. Strictly along r̂
        </text>
        <text x="234" y="96" fontSize="9" fill="#475569">
          f(r) &lt; 0: Attractive
        </text>
        <text x="234" y="112" fontSize="9" fill="#475569">
          f(r) &gt; 0: Repulsive
        </text>
        <text x="234" y="136" fontSize="9.5" fill="#0F766E" fontWeight="600">
          2. Magnitude = |f(r)|
        </text>
        <text x="234" y="154" fontSize="9" fill="#475569">
          Depends only on r
        </text>
        <text x="234" y="170" fontSize="9" fill="#475569">
          (Spherical isotropy)
        </text>
      </>
    );
  }

  if (kind === 'cf-properties') {
    return (
      <>
        <circle cx="96" cy="112" r="72" fill="none" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="4 3" />
        <circle cx="96" cy="112" r="36" fill="none" stroke="#64748B" strokeWidth="1.5" strokeDasharray="4 3" />
        <circle cx="96" cy="112" r="6" fill="#0F172A" />
        <text x="96" y="128" fontSize="9.5" fontWeight="700" fill="#0F172A" textAnchor="middle">
          O
        </text>
        <path d="M 132 112 Q 145 72 156 72" fill="none" stroke="#2563EB" strokeWidth="2.3" />
        <path d="M 132 112 Q 112 152 156 72" fill="none" stroke="#059669" strokeWidth="2.3" />
        <circle cx="132" cy="112" r="4" fill="#0F172A" />
        <circle cx="156" cy="72" r="4.5" fill="#D97706" />
        <text x="163" y="69" fontSize="9.5" fontWeight="700" fill="#B45309">
          r₂
        </text>
        <text x="136" y="124" fontSize="9.5" fontWeight="700" fill="#0F172A">
          r₁
        </text>
        <text x="96" y="200" fontSize="9.5" fontWeight="600" fill="#1D4ED8" textAnchor="middle">
          W₁ = W₂ = U(r₁) − U(r₂)
        </text>

        <line x1="204" y1="30" x2="204" y2="195" stroke="#E2E8F0" strokeWidth="1.2" />
        <text x="278" y="42" fontSize="10.5" fontWeight="700" fill="#0F172A" textAnchor="middle">
          Two-Body Reduction
        </text>
        <circle cx="238" cy="96" r="14" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2" />
        <text x="238" y="100" fontSize="9.5" fontWeight="700" fill="#1E40AF" textAnchor="middle">
          m₁
        </text>
        <circle cx="318" cy="134" r="11" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" />
        <text x="318" y="138" fontSize="9" fontWeight="700" fill="#B45309" textAnchor="middle">
          m₂
        </text>
        <line x1="251" y1="102" x2="307" y2="128" stroke="#64748B" strokeWidth="1.5" strokeDasharray="3 3" />
        <circle cx="274" cy="113" r="4" fill="#DC2626" />
        <text x="276" y="103" fontSize="9" fontWeight="700" fill="#DC2626">
          CM
        </text>
        <text x="278" y="176" fontSize="9.5" fontWeight="700" fill="#0F172A" textAnchor="middle">
          μ = m₁m₂ / (m₁ + m₂)
        </text>
        <text x="278" y="192" fontSize="9" fill="#475569" textAnchor="middle">
          μ r̈ = f(r) r̂
        </text>
      </>
    );
  }

  if (kind === 'cf-angular-momentum') {
    return (
      <>
        <ellipse cx="170" cy="114" rx="110" ry="62" fill="#EFF6FF" fillOpacity="0.4" stroke="#2563EB" strokeWidth="2.2" />
        <circle cx="122" cy="114" r="8" fill="#D97706" />
        <text x="122" y="132" fontSize="10" fontWeight="700" fill="#B45309" textAnchor="middle">
          O (Focus)
        </text>
        {/* Periapsis */}
        <circle cx="60" cy="114" r="5" fill="#DC2626" />
        <SvgArrow x1={60} y1={114} x2={60} y2={62} color="#DC2626" id="cfa-vp" />
        <text x="36" y="88" fontSize="9.5" fontWeight="700" fill="#DC2626">
          v_p (fast)
        </text>
        <SvgArrow x1={60} y1={114} x2={98} y2={114} color="#059669" id="cfa-fp" />
        <text x="79" y="130" fontSize="9" fontWeight="700" fill="#059669" textAnchor="middle">
          r_p
        </text>
        {/* Apoapsis */}
        <circle cx="280" cy="114" r="5" fill="#1D4ED8" />
        <SvgArrow x1={280} y1={114} x2={280} y2={146} color="#1D4ED8" id="cfa-va" />
        <text x="312" y="138" fontSize="9.5" fontWeight="700" fill="#1D4ED8" textAnchor="middle">
          v_a (slow)
        </text>
        <text x="180" y="34" fontSize="10.5" fontWeight="700" fill="#0F172A" textAnchor="middle">
          τ = r × F = 0  ⇒  L = m r_p v_p = m r_a v_a = const
        </text>
        <text x="180" y="198" fontSize="9.5" fontWeight="600" fill="#475569" textAnchor="middle">
          L̂ points straight out of the orbital plane (invariant)
        </text>
      </>
    );
  }

  if (kind === 'cf-planar-motion') {
    return (
      <>
        <polygon points="48,150 156,74 316,96 208,176" fill="#DBEAFE" fillOpacity="0.45" stroke="#2563EB" strokeWidth="1.8" />
        <ellipse cx="182" cy="124" rx="76" ry="30" transform="rotate(-12 182 124)" fill="none" stroke="#1D4ED8" strokeWidth="2.2" />
        <circle cx="158" cy="126" r="6" fill="#0F172A" />
        <text x="148" y="141" fontSize="10" fontWeight="700" fill="#0F172A">
          O
        </text>
        <SvgArrow x1={158} y1={126} x2={158} y2={38} color="#DC2626" strokeWidth={2.8} id="cfp-L" />
        <text x="167" y="52" fontSize="11" fontWeight="700" fill="#DC2626">
          L = const (Normal)
        </text>
        <SvgArrow x1={158} y1={126} x2={228} y2={106} color="#059669" id="cfp-r" />
        <circle cx="228" cy="106" r="4.5" fill="#059669" />
        <text x="200" y="106" fontSize="9.5" fontWeight="700" fill="#059669">
          r(t)
        </text>
        <SvgArrow x1={228} y1={106} x2={252} y2={132} color="#D97706" id="cfp-v" />
        <text x="256" y="138" fontSize="9.5" fontWeight="700" fill="#B45309">
          v(t)
        </text>
        <text x="180" y="200" fontSize="10" fontWeight="700" fill="#1E40AF" textAnchor="middle">
          r(t) · L = 0 ⇒ Invariable 2D Orbital Plane
        </text>
      </>
    );
  }

  if (kind === 'cf-areal-velocity') {
    return (
      <>
        <ellipse cx="180" cy="112" rx="116" ry="64" fill="none" stroke="#2563EB" strokeWidth="2.2" />
        <circle cx="122" cy="112" r="6.5" fill="#0F172A" />
        <text x="122" y="130" fontSize="10" fontWeight="700" fill="#0F172A" textAnchor="middle">
          O
        </text>
        {/* Sector near periapsis (wide angle, short r) */}
        <path d="M 122 112 L 88 64 A 116 64 0 0 0 88 160 Z" fill="#F59E0B" fillOpacity="0.35" stroke="#D97706" strokeWidth="1.5" />
        <text x="86" y="114" fontSize="9.5" fontWeight="700" fill="#B45309" textAnchor="middle">
          ΔA₁
        </text>
        {/* Sector near apoapsis (narrow angle, long r) */}
        <path d="M 122 112 L 293 95 A 116 64 0 0 1 293 129 Z" fill="#10B981" fillOpacity="0.35" stroke="#059669" strokeWidth="1.5" />
        <text x="248" y="115" fontSize="9.5" fontWeight="700" fill="#065F46" textAnchor="middle">
          ΔA₂
        </text>
        <text x="180" y="28" fontSize="10.5" fontWeight="700" fill="#0F172A" textAnchor="middle">
          Equal Time Δt  ⇒  ΔA₁ = ΔA₂
        </text>
        <text x="180" y="198" fontSize="10" fontWeight="700" fill="#0F766E" textAnchor="middle">
          dA/dt = ½ r² θ̇ = L / (2m) = const
        </text>
      </>
    );
  }

  if (kind === 'cf-effective-potential') {
    return (
      <>
        <line x1="48" y1="112" x2="332" y2="112" stroke="#64748B" strokeWidth="1.5" />
        <line x1="56" y1="22" x2="56" y2="196" stroke="#64748B" strokeWidth="1.5" />
        {/* Centrifugal barrier +L^2/2mr^2 */}
        <path d="M 70 28 Q 92 92 315 109" fill="none" stroke="#D97706" strokeWidth="1.8" strokeDasharray="5 3" />
        <text x="108" y="40" fontSize="9" fontWeight="700" fill="#B45309">
          +L²/(2mr²)
        </text>
        {/* Attractive potential U(r) */}
        <path d="M 72 192 Q 94 128 315 116" fill="none" stroke="#94A3B8" strokeWidth="1.8" strokeDasharray="4 4" />
        <text x="106" y="186" fontSize="9" fontWeight="700" fill="#64748B">
          U(r) = −k/r
        </text>
        {/* Effective potential U_eff */}
        <path d="M 76 32 Q 92 178 142 154 Q 204 124 315 117" fill="none" stroke="#2563EB" strokeWidth="2.8" />
        <text x="242" y="144" fontSize="10" fontWeight="700" fill="#1D4ED8">
          U_eff(r)
        </text>
        {/* Total Energy line E < 0 */}
        <line x1="56" y1="136" x2="296" y2="136" stroke="#DC2626" strokeWidth="2" strokeDasharray="6 3" />
        <text x="64" y="131" fontSize="9.5" fontWeight="700" fill="#DC2626">
          E &lt; 0
        </text>
        <circle cx="94" cy="136" r="4" fill="#DC2626" />
        <circle cx="215" cy="136" r="4" fill="#DC2626" />
        <text x="94" y="106" fontSize="9" fontWeight="700" fill="#0F172A" textAnchor="middle">
          r_min
        </text>
        <text x="215" y="106" fontSize="9" fontWeight="700" fill="#0F172A" textAnchor="middle">
          r_max
        </text>
        <text x="334" y="116" fontSize="9.5" fontWeight="700" fill="#475569">
          r
        </text>
      </>
    );
  }

  if (kind === 'cf-radial-eq') {
    const cx = 92;
    const cy = 148;
    const px = 212;
    const py = 82;
    return (
      <>
        <circle cx={cx} cy={cy} r="7" fill="#0F172A" />
        <text x={cx} y={cy + 18} fontSize="10" fontWeight="700" fill="#0F172A" textAnchor="middle">
          O
        </text>
        <path d="M 118 168 Q 208 134 252 44" fill="none" stroke="#94A3B8" strokeWidth="2" strokeDasharray="5 3" />
        <line x1={cx} y1={cy} x2={px} y2={py} stroke="#64748B" strokeWidth="1.6" />
        <text x="148" y="128" fontSize="10" fontWeight="700" fill="#475569">
          r
        </text>
        <circle cx={px} cy={py} r="6" fill="#1D4ED8" />
        <SvgArrow x1={px} y1={py} x2={px + 48} y2={py - 26} color="#059669" id="cfr-rhat" />
        <text x={px + 52} y={py - 24} fontSize="10" fontWeight="700" fill="#059669">
          r̂ (+L²/mr³)
        </text>
        <SvgArrow x1={px} y1={py} x2={px - 26} y2={py - 48} color="#D97706" id="cfr-that" />
        <text x={px - 32} y={py - 52} fontSize="10" fontWeight="700" fill="#B45309">
          θ̂ (F_θ = 0)
        </text>
        <SvgArrow x1={px} y1={py} x2={px - 44} y2={py + 24} color="#DC2626" id="cfr-f" />
        <text x={px - 46} y={py + 38} fontSize="10" fontWeight="700" fill="#DC2626" textAnchor="middle">
          f(r) r̂
        </text>
        <text x="180" y="200" fontSize="10" fontWeight="700" fill="#0F172A" textAnchor="middle">
          m r̈ = f(r) + L² / (m r³)
        </text>
      </>
    );
  }

  if (kind === 'cf-binet-eq') {
    return (
      <>
        <ellipse cx="90" cy="112" rx="54" ry="38" fill="#EFF6FF" fillOpacity="0.45" stroke="#2563EB" strokeWidth="2.2" />
        <circle cx="64" cy="112" r="5" fill="#0F172A" />
        <line x1="64" y1="112" x2="112" y2="82" stroke="#059669" strokeWidth="2" />
        <text x="90" y="92" fontSize="9.5" fontWeight="700" fill="#059669">
          r(θ)
        </text>
        <text x="90" y="176" fontSize="9.5" fontWeight="700" fill="#1D4ED8" textAnchor="middle">
          Orbit r(θ)
        </text>

        <SvgArrow x1={154} y1={112} x2={182} y2={112} color="#64748B" id="cfb-map" />
        <text x="168" y="102" fontSize="9" fontWeight="700" fill="#475569" textAnchor="middle">
          u = 1/r
        </text>

        <line x1="196" y1="156" x2="342" y2="156" stroke="#64748B" strokeWidth="1.4" />
        <line x1="202" y1="42" x2="202" y2="162" stroke="#64748B" strokeWidth="1.4" />
        <line x1="202" y1="98" x2="338" y2="98" stroke="#94A3B8" strokeWidth="1.2" strokeDasharray="4 3" />
        <path
          d="M 202 68 Q 224 68 238 98 T 272 128 T 306 98 T 338 68"
          fill="none"
          stroke="#DC2626"
          strokeWidth="2.4"
        />
        <text x="272" y="34" fontSize="9.5" fontWeight="700" fill="#DC2626" textAnchor="middle">
          u″ + u = −(m / L²u²) f(1/u)
        </text>
        <text x="272" y="176" fontSize="9" fill="#475569" textAnchor="middle">
          Angle θ (0 → 2π)
        </text>
      </>
    );
  }

  if (kind === 'cf-circular-orbits') {
    return (
      <>
        <circle cx="102" cy="112" r="56" fill="#EFF6FF" fillOpacity="0.4" stroke="#2563EB" strokeWidth="2.4" />
        <circle cx="102" cy="112" r="6" fill="#0F172A" />
        <text x="102" y="128" fontSize="9.5" fontWeight="700" fill="#0F172A" textAnchor="middle">
          O
        </text>
        <circle cx="158" cy="112" r="5" fill="#1D4ED8" />
        <SvgArrow x1={158} y1={112} x2={158} y2={62} color="#059669" id="cfc-v" />
        <text x="166" y="74" fontSize="9.5" fontWeight="700" fill="#059669">
          v₀
        </text>
        <SvgArrow x1={158} y1={112} x2={116} y2={112} color="#DC2626" id="cfc-f" />
        <text x="134" y="104" fontSize="9" fontWeight="700" fill="#DC2626" textAnchor="middle">
          f(r₀)
        </text>
        <text x="102" y="192" fontSize="9.5" fontWeight="700" fill="#1D4ED8" textAnchor="middle">
          r₀^(n+3) = L² / (m k)
        </text>

        <line x1="200" y1="36" x2="200" y2="188" stroke="#E2E8F0" strokeWidth="1.2" />
        <path d="M 218 46 Q 238 164 278 148 Q 312 134 344 126" fill="none" stroke="#2563EB" strokeWidth="2.4" />
        <circle cx="268" cy="151" r="4.5" fill="#DC2626" />
        <line x1="268" y1="151" x2="268" y2="184" stroke="#94A3B8" strokeDasharray="3 3" />
        <text x="268" y="196" fontSize="9.5" fontWeight="700" fill="#DC2626" textAnchor="middle">
          r₀ (dU_eff/dr = 0)
        </text>
        <text x="278" y="34" fontSize="10" fontWeight="700" fill="#0F172A" textAnchor="middle">
          Circular Equilibrium
        </text>
      </>
    );
  }

  if (kind === 'cf-orbit-stability') {
    return (
      <>
        <text x="95" y="28" fontSize="10.5" fontWeight="700" fill="#059669" textAnchor="middle">
          Stable (n &gt; −3)
        </text>
        <path d="M 32 48 Q 76 168 158 106" fill="none" stroke="#059669" strokeWidth="2.6" />
        <circle cx="88" cy="134" r="4.5" fill="#059669" />
        <text x="95" y="156" fontSize="9.5" fontWeight="700" fill="#065F46" textAnchor="middle">
          U_eff″(r₀) &gt; 0
        </text>
        <text x="95" y="176" fontSize="9" fill="#475569" textAnchor="middle">
          Restoring radial bounce
        </text>

        <line x1="180" y1="26" x2="180" y2="196" stroke="#E2E8F0" strokeWidth="1.2" />

        <text x="270" y="28" fontSize="10.5" fontWeight="700" fill="#DC2626" textAnchor="middle">
          Unstable (n &lt; −3)
        </text>
        <path d="M 204 166 Q 262 66 336 138" fill="none" stroke="#DC2626" strokeWidth="2.6" />
        <circle cx="268" cy="96" r="4.5" fill="#DC2626" />
        <SvgArrow x1={260} y1={98} x2={224} y2={128} color="#DC2626" strokeWidth={1.8} id="cfos-in" />
        <SvgArrow x1={276} y1={98} x2={316} y2={122} color="#DC2626" strokeWidth={1.8} id="cfos-out" />
        <text x="270" y="176" fontSize="9.5" fontWeight="700" fill="#DC2626" textAnchor="middle">
          U_eff″(r₀) &lt; 0 (Ridge)
        </text>
      </>
    );
  }

  if (kind === 'cf-inverse-square') {
    const fx = 112;
    const fy = 112;
    return (
      <>
        <circle cx={fx} cy={fy} r="28" fill="none" stroke="#059669" strokeWidth="2" />
        <ellipse cx="144" cy="112" rx="60" ry="48" fill="none" stroke="#2563EB" strokeWidth="2.3" />
        <path d="M 190 36 Q 48 112 190 188" fill="none" stroke="#D97706" strokeWidth="2.1" strokeDasharray="5 3" />
        <path d="M 164 26 Q 68 112 164 198" fill="none" stroke="#DC2626" strokeWidth="2.1" />
        <circle cx={fx} cy={fy} r="6" fill="#0F172A" />
        <text x={fx - 12} y={fy + 15} fontSize="9.5" fontWeight="700" fill="#0F172A">
          O
        </text>
        <text x="268" y="54" fontSize="9.5" fontWeight="700" fill="#059669">
          e = 0: Circle
        </text>
        <text x="268" y="80" fontSize="9.5" fontWeight="700" fill="#2563EB">
          0 &lt; e &lt; 1: Ellipse (E &lt; 0)
        </text>
        <text x="268" y="106" fontSize="9.5" fontWeight="700" fill="#D97706">
          e = 1: Parabola (E = 0)
        </text>
        <text x="268" y="132" fontSize="9.5" fontWeight="700" fill="#DC2626">
          e &gt; 1: Hyperbola (E &gt; 0)
        </text>
        <text x="180" y="206" fontSize="9.5" fontWeight="700" fill="#0F172A" textAnchor="middle">
          r(θ) = p / (1 + e cos θ)
        </text>
      </>
    );
  }

  if (kind === 'cf-inverse-cube') {
    return (
      <>
        <text x="92" y="28" fontSize="10" fontWeight="700" fill="#059669" textAnchor="middle">
          L² &gt; mk (β² &gt; 0)
        </text>
        <circle cx="92" cy="112" r="5" fill="#0F172A" />
        <path d="M 30 62 Q 112 104 152 62" fill="none" stroke="#059669" strokeWidth="2.5" />
        <text x="92" y="182" fontSize="9.5" fill="#065F46" fontWeight="700" textAnchor="middle">
          Scattering Spiral
        </text>

        <line x1="180" y1="24" x2="180" y2="196" stroke="#E2E8F0" strokeWidth="1.2" />

        <text x="270" y="28" fontSize="10" fontWeight="700" fill="#DC2626" textAnchor="middle">
          L² &lt; mk (β² &lt; 0)
        </text>
        <circle cx="270" cy="112" r="5" fill="#DC2626" />
        <path
          d="M 332 112 C 332 62 222 62 222 112 C 222 146 300 146 300 112 C 300 94 256 94 268 112"
          fill="none"
          stroke="#DC2626"
          strokeWidth="2.4"
        />
        <text x="270" y="182" fontSize="9.5" fill="#DC2626" fontWeight="700" textAnchor="middle">
          Inward Plunge to r = 0
        </text>
      </>
    );
  }

  if (kind === 'cf-harmonic-potential') {
    return (
      <>
        <ellipse cx="160" cy="112" rx="92" ry="48" fill="#ECFDF5" fillOpacity="0.55" stroke="#059669" strokeWidth="2.5" />
        <circle cx="160" cy="112" r="6" fill="#0F172A" />
        <text x="160" y="128" fontSize="10" fontWeight="700" fill="#0F172A" textAnchor="middle">
          O (Center)
        </text>
        <circle cx="160" cy="64" r="4" fill="#DC2626" />
        <circle cx="160" cy="160" r="4" fill="#DC2626" />
        <text x="218" y="62" fontSize="9" fontWeight="700" fill="#DC2626">
          2 Periapses (r_min)
        </text>
        <circle cx="68" cy="112" r="4" fill="#2563EB" />
        <circle cx="252" cy="112" r="4" fill="#2563EB" />
        <text x="298" y="115" fontSize="9" fontWeight="700" fill="#2563EB" textAnchor="middle">
          2 Apoapses
        </text>
        <text x="160" y="198" fontSize="10" fontWeight="700" fill="#065F46" textAnchor="middle">
          U(r) = ½ k r²  ⇒  Centered Ellipse (ω_r / ω_θ = 2)
        </text>
      </>
    );
  }

  if (kind === 'cf-bertrand-theorem') {
    return (
      <>
        {/* n = -2 */}
        <ellipse cx="66" cy="108" rx="40" ry="28" fill="none" stroke="#2563EB" strokeWidth="2.2" />
        <circle cx="48" cy="108" r="4" fill="#0F172A" />
        <text x="66" y="160" fontSize="9.5" fontWeight="700" fill="#1D4ED8" textAnchor="middle">
          n = −2 (1:1 Closed)
        </text>

        {/* n = +1 */}
        <ellipse cx="180" cy="108" rx="40" ry="24" fill="none" stroke="#059669" strokeWidth="2.2" />
        <circle cx="180" cy="108" r="4" fill="#0F172A" />
        <text x="180" y="160" fontSize="9.5" fontWeight="700" fill="#059669" textAnchor="middle">
          n = +1 (2:1 Closed)
        </text>

        {/* Other n: Rosette */}
        <g transform="translate(294, 108)">
          {[0, 36, 72, 108, 144].map((deg) => (
            <ellipse
              key={deg}
              cx="8"
              cy="0"
              rx="32"
              ry="16"
              transform={`rotate(${deg})`}
              fill="none"
              stroke="#D97706"
              strokeWidth="1.4"
              strokeOpacity="0.85"
            />
          ))}
          <circle cx="0" cy="0" r="4" fill="#0F172A" />
        </g>
        <text x="294" y="160" fontSize="9.5" fontWeight="700" fill="#B45309" textAnchor="middle">
          Other n: Rosette
        </text>
        <text x="180" y="196" fontSize="10" fontWeight="700" fill="#0F172A" textAnchor="middle">
          Bertrand&apos;s Theorem: Only −k/r and ½kr² Close All Bound Orbits
        </text>
      </>
    );
  }

  // cf-scattering
  return (
    <>
      <line x1="28" y1="148" x2="332" y2="148" stroke="#94A3B8" strokeWidth="1.2" strokeDasharray="4 4" />
      <circle cx="188" cy="148" r="7" fill="#DC2626" />
      <text x="188" y="166" fontSize="10" fontWeight="700" fill="#DC2626" textAnchor="middle">
        Target O
      </text>
      {/* Incoming dashed asymptote */}
      <line x1="28" y1="98" x2="188" y2="98" stroke="#64748B" strokeWidth="1.4" strokeDasharray="4 3" />
      {/* Impact parameter b bracket */}
      <line x1="56" y1="98" x2="56" y2="148" stroke="#059669" strokeWidth="2" />
      <text x="44" y="126" fontSize="10.5" fontWeight="700" fill="#059669">
        b
      </text>
      {/* Repulsive hyperbolic path */}
      <path d="M 28 98 Q 168 96 292 36" fill="none" stroke="#2563EB" strokeWidth="2.8" />
      <SvgArrow x1={250} y1={56} x2={292} y2={36} color="#2563EB" id="cfs-out" />
      {/* Outgoing asymptote reference */}
      <line x1="158" y1="98" x2="292" y2="98" stroke="#94A3B8" strokeWidth="1.2" strokeDasharray="3 3" />
      <path d="M 230 98 A 42 42 0 0 0 218 72" fill="none" stroke="#D97706" strokeWidth="2" />
      <text x="242" y="88" fontSize="10" fontWeight="700" fill="#B45309">
        θ_scat
      </text>
      <text x="180" y="198" fontSize="9.5" fontWeight="700" fill="#0F172A" textAnchor="middle">
        tan(θ_scat / 2) = k / (2 E b)   •   r_min at turning radius
      </text>
    </>
  );
}

export function CentralForcePracticeSvgContent({
  diagram,
}: {
  diagram: Extract<PracticeQuestion['diagram'], { title: string }>;
}) {
  if (diagram.kind === 'cf-areal-sweep') {
    return (
      <>
        <ellipse cx="160" cy="100" rx="108" ry="62" fill="#EFF6FF" fillOpacity="0.45" stroke="#2563EB" strokeWidth="2.2" />
        <circle cx="96" cy="100" r="6" fill="#0F172A" />
        <text x="96" y="116" fontSize="9.5" fontWeight="700" fill="#0F172A" textAnchor="middle">
          O
        </text>
        <circle cx="52" cy="100" r="4.5" fill="#DC2626" />
        <line x1="96" y1="100" x2="52" y2="100" stroke="#059669" strokeWidth="2" />
        <text x="74" y="92" fontSize="9" fontWeight="700" fill="#059669" textAnchor="middle">
          r_p = 2.0 m
        </text>
        <SvgArrow x1={52} y1={100} x2={52} y2={52} color="#DC2626" id="cfpq-vp" />
        <text x="58" y="54" fontSize="9" fontWeight="700" fill="#DC2626">
          v_p = 9.0 m/s
        </text>
        <path d="M 96 100 L 265 86 A 108 62 0 0 1 265 114 Z" fill="#10B981" fillOpacity="0.32" stroke="#059669" strokeWidth="1.5" />
        <text x="218" y="103" fontSize="9" fontWeight="700" fill="#065F46" textAnchor="middle">
          ΔA / Δt = L/(2m)
        </text>
      </>
    );
  }

  if (diagram.kind === 'cf-ueff-stability-curve') {
    return (
      <>
        <line x1="42" y1="98" x2="296" y2="98" stroke="#64748B" strokeWidth="1.5" />
        <line x1="48" y1="22" x2="48" y2="178" stroke="#64748B" strokeWidth="1.5" />
        <path d="M 64 26 Q 82 174 134 146 Q 194 114 286 104" fill="none" stroke="#2563EB" strokeWidth="2.8" />
        <circle cx="110" cy="151" r="4.5" fill="#DC2626" />
        <line x1="110" y1="151" x2="110" y2="98" stroke="#94A3B8" strokeDasharray="3 3" />
        <text x="110" y="90" fontSize="9.5" fontWeight="700" fill="#DC2626" textAnchor="middle">
          r₀
        </text>
        <text x="196" y="52" fontSize="10" fontWeight="700" fill="#1E40AF" textAnchor="middle">
          f(r) = −k rⁿ  (n = −2.0)
        </text>
        <text x="196" y="68" fontSize="9" fill="#475569" textAnchor="middle">
          ω_r / ω_θ = √(n + 3)
        </text>
      </>
    );
  }

  // cf-rutherford-impact
  return (
    <>
      <line x1="26" y1="138" x2="296" y2="138" stroke="#94A3B8" strokeWidth="1.2" strokeDasharray="4 4" />
      <circle cx="164" cy="138" r="6" fill="#DC2626" />
      <text x="164" y="155" fontSize="9.5" fontWeight="700" fill="#DC2626" textAnchor="middle">
        O (k = 12)
      </text>
      <line x1="26" y1="88" x2="164" y2="88" stroke="#64748B" strokeWidth="1.4" strokeDasharray="4 3" />
      <line x1="56" y1="88" x2="56" y2="138" stroke="#059669" strokeWidth="2" />
      <text x="48" y="116" fontSize="9.5" fontWeight="700" fill="#059669" textAnchor="end">
        b = 2 m
      </text>
      <path d="M 26 88 Q 144 86 248 26" fill="none" stroke="#2563EB" strokeWidth="2.6" />
      <SvgArrow x1={212} y1={46} x2={248} y2={26} color="#2563EB" id="cfpq-out" />
      <text x="208" y="76" fontSize="9.5" fontWeight="700" fill="#B45309">
        θ_scat = ?
      </text>
      <text x="96" y="78" fontSize="9" fontWeight="700" fill="#1D4ED8">
        E = 3.0 J
      </text>
    </>
  );
}
