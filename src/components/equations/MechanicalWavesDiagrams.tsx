import type { PracticeQuestion, TopicDiagramSpec } from '../../types/physics';

function SvgArrow({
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

function sinePath(
  xStart: number,
  xEnd: number,
  yCenter: number,
  amp: number,
  cycles: number,
  phase = 0,
  steps = 80
): string {
  const pts: string[] = [];
  for (let i = 0; i <= steps; i += 1) {
    const u = i / steps;
    const x = xStart + u * (xEnd - xStart);
    const y = yCenter - amp * Math.sin(u * cycles * 2 * Math.PI + phase);
    pts.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  return pts.join(' ');
}

export const MECHANICAL_WAVES_DIAGRAM_KINDS = new Set<string>([
  'mw-wave-motion',
  'mw-wave-types',
  'mw-traveling-waves',
  'mw-wave-equation',
  'mw-wave-speed',
  'mw-string-transverse',
  'mw-longitudinal',
  'mw-sound-waves',
  'mw-energy-power',
  'mw-intensity',
  'mw-reflection-transmission',
  'mw-superposition',
  'mw-standing-waves',
  'mw-string-resonance',
  'mw-rods-fluids',
  'mw-dispersion-group',
  'mw-doppler',
  'mw-continuous-modes',
]);

export function MechanicalWavesTopicSvgContent({
  kind,
  w,
  h,
}: {
  kind: TopicDiagramSpec['kind'];
  w: number;
  h: number;
}) {
  if (kind === 'mw-wave-motion') {
    return (
      <>
        <line x1="28" y1="112" x2={w - 28} y2="112" stroke="#CBD5E1" strokeWidth="1.5" strokeDasharray="4 4" />
        <path d={sinePath(32, w - 32, 112, 42, 2.2, 0)} fill="none" stroke="#2563EB" strokeWidth="2.8" />
        <SvgArrow x1={120} y1={44} x2={228} y2={44} color="#059669" strokeWidth={2.4} id="mw-wm-v" />
        <text x="174" y="34" fontSize="10" fontWeight="700" fill="#059669" textAnchor="middle">
          Energy &amp; phase travel at v
        </text>
        <circle cx="152" cy="72" r="5" fill="#DC2626" />
        <SvgArrow x1={152} y1={72} x2={152} y2={104} color="#DC2626" strokeWidth={2.2} id="mw-wm-vy" />
        <SvgArrow x1={152} y1={104} x2={152} y2={72} color="#DC2626" strokeWidth={1.6} id="mw-wm-vy2" />
        <text x="162" y="96" fontSize="9.5" fontWeight="700" fill="#DC2626">
          Medium element oscillates locally
        </text>
        <text x={w / 2} y="182" fontSize="10" fontWeight="600" fill="#334155" textAnchor="middle">
          Wave propagates disturbance without net transport of mass
        </text>
      </>
    );
  }

  if (kind === 'mw-wave-types') {
    return (
      <>
        <rect x="20" y="20" width={w - 40} height="74" rx="6" fill="#EFF6FF" stroke="#BFDBFE" />
        <text x="32" y="37" fontSize="10" fontWeight="700" fill="#1D4ED8">
          Transverse: particle oscillation ⟂ wave velocity v
        </text>
        <line x1="36" y1="66" x2={w - 50} y2="66" stroke="#94A3B8" strokeWidth="1" />
        <path d={sinePath(36, w - 70, 66, 17, 2.5, 0)} fill="none" stroke="#2563EB" strokeWidth="2.4" />
        <SvgArrow x1={296} y1={66} x2={330} y2={66} color="#1D4ED8" strokeWidth={2.2} id="mw-wt-tv" />
        <SvgArrow x1={110} y1={82} x2={110} y2={48} color="#DC2626" strokeWidth={2} id="mw-wt-ty" />

        <rect x="20" y="106" width={w - 40} height="82" rx="6" fill="#F0FDF4" stroke="#BBF7D0" />
        <text x="32" y="123" fontSize="10" fontWeight="700" fill="#047857">
          Longitudinal: compression &amp; rarefaction ∥ wave velocity v
        </text>
        {Array.from({ length: 24 }, (_, idx) => {
          const u = idx / 23;
          const x = 40 + u * 244 + 7 * Math.sin(u * 4 * Math.PI);
          return <line key={idx} x1={x} y1="138" x2={x} y2="170" stroke="#059669" strokeWidth="1.8" />;
        })}
        <SvgArrow x1={296} y1={154} x2={330} y2={154} color="#047857" strokeWidth={2.2} id="mw-wt-lv" />
        <text x="86" y="182" fontSize="9" fontWeight="700" fill="#065F46">Compression</text>
        <text x="194" y="182" fontSize="9" fontWeight="700" fill="#065F46">Rarefaction</text>
      </>
    );
  }

  if (kind === 'mw-traveling-waves') {
    return (
      <>
        <line x1="28" y1="120" x2={w - 28} y2="120" stroke="#94A3B8" strokeWidth="1.4" />
        <path d={sinePath(32, w - 32, 120, 42, 2.0, 0)} fill="none" stroke="#94A3B8" strokeWidth="2" strokeDasharray="5 4" />
        <path d={sinePath(32, w - 32, 120, 42, 2.0, -0.55)} fill="none" stroke="#2563EB" strokeWidth="2.8" />
        <SvgArrow x1={72} y1={66} x2={100} y2={66} color="#DC2626" strokeWidth={2.3} id="mw-tw-shift" />
        <text x="108" y="64" fontSize="9.5" fontWeight="700" fill="#DC2626">Profile shifted by Δx = v Δt</text>
        <line x1="176" y1="158" x2="320" y2="158" stroke="#059669" strokeWidth="2" />
        <line x1="176" y1="152" x2="176" y2="164" stroke="#059669" strokeWidth="2" />
        <line x1="320" y1="152" x2="320" y2="164" stroke="#059669" strokeWidth="2" />
        <text x="248" y="174" fontSize="10" fontWeight="700" fill="#059669" textAnchor="middle">λ = 2π / k</text>
        <text x="48" y="34" fontSize="10" fontWeight="700" fill="#1E40AF">y(x,t) = A sin(kx − ωt + φ₀)</text>
      </>
    );
  }

  if (kind === 'mw-wave-equation') {
    return (
      <>
        <line x1="28" y1="132" x2={w - 28} y2="132" stroke="#CBD5E1" strokeWidth="1.4" />
        <path d="M 36 146 Q 112 146 164 62 Q 216 -18 288 146" fill="none" stroke="#2563EB" strokeWidth="2.6" />
        <rect x="150" y="66" width="28" height="12" rx="2" fill="#FEE2E2" stroke="#DC2626" strokeWidth="1.8" transform="rotate(-10 164 72)" />
        <SvgArrow x1={178} y1={70} x2={212} y2={58} color="#059669" strokeWidth={2.2} id="mw-we-tr" />
        <SvgArrow x1={150} y1={74} x2={118} y2={92} color="#059669" strokeWidth={2.2} id="mw-we-tl" />
        <SvgArrow x1={164} y1={78} x2={164} y2={118} color="#DC2626" strokeWidth={2.4} id="mw-we-f" />
        <text x="218" y="56" fontSize="9.5" fontWeight="700" fill="#059669">T sin θ₂</text>
        <text x="86" y="96" fontSize="9.5" fontWeight="700" fill="#059669">T sin θ₁</text>
        <text x="172" y="114" fontSize="9.5" fontWeight="700" fill="#DC2626">F_y = T (∂²y/∂x²) dx</text>
        <text x={w / 2} y="182" fontSize="10.5" fontWeight="700" fill="#0F172A" textAnchor="middle">
          ∂²y/∂t² = (T/μ) ∂²y/∂x² = v² ∂²y/∂x²
        </text>
      </>
    );
  }

  if (kind === 'mw-wave-speed') {
    return (
      <>
        <rect x="24" y="28" width="148" height="146" rx="8" fill="#EFF6FF" stroke="#BFDBFE" />
        <text x="98" y="48" fontSize="10.5" fontWeight="700" fill="#1D4ED8" textAnchor="middle">Wave Speed v</text>
        <text x="98" y="84" fontSize="12" fontWeight="700" fill="#0F172A" textAnchor="middle">v = √(Restoring / Inertia)</text>
        <text x="98" y="116" fontSize="10" fill="#334155" textAnchor="middle">String: √(T / μ)</text>
        <text x="98" y="136" fontSize="10" fill="#334155" textAnchor="middle">Rod: √(Y / ρ)</text>
        <text x="98" y="156" fontSize="10" fill="#334155" textAnchor="middle">Fluid: √(B / ρ)</text>

        <rect x="188" y="28" width="148" height="146" rx="8" fill="#ECFDF5" stroke="#A7F3D0" />
        <text x="262" y="48" fontSize="10.5" fontWeight="700" fill="#047857" textAnchor="middle">Kinematic Identity</text>
        <text x="262" y="88" fontSize="13" fontWeight="700" fill="#065F46" textAnchor="middle">v = λ f = ω / k</text>
        <text x="262" y="122" fontSize="9.5" fill="#334155" textAnchor="middle">Medium fixes speed v;</text>
        <text x="262" y="139" fontSize="9.5" fill="#334155" textAnchor="middle">Source fixes frequency f;</text>
        <text x="262" y="156" fontSize="9.5" fill="#334155" textAnchor="middle">Wavelength adjusts λ = v / f</text>
      </>
    );
  }

  if (kind === 'mw-string-transverse') {
    return (
      <>
        <path d="M 48 136 Q 180 42 312 136" fill="none" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="4 4" />
        <path d="M 106 86 Q 180 46 254 86" fill="none" stroke="#2563EB" strokeWidth="3.2" />
        <circle cx="180" cy="144" r="3.5" fill="#475569" />
        <line x1="180" y1="144" x2="112" y2="82" stroke="#64748B" strokeWidth="1.4" strokeDasharray="3 3" />
        <line x1="180" y1="144" x2="248" y2="82" stroke="#64748B" strokeWidth="1.4" strokeDasharray="3 3" />
        <SvgArrow x1={180} y1={66} x2={180} y2={116} color="#DC2626" strokeWidth={2.5} id="mw-st-rad" />
        <text x="180" y="34" fontSize="10" fontWeight="700" fill="#1D4ED8" textAnchor="middle">
          In pulse-rest frame: string flows around arc R
        </text>
        <text x="190" y="106" fontSize="9.5" fontWeight="700" fill="#DC2626">2T sin θ ≈ μ Δs (v² / R)</text>
        <text x={w / 2} y="182" fontSize="10.5" fontWeight="700" fill="#0F172A" textAnchor="middle">
          v = √(T / μ) independent of amplitude (small slope)
        </text>
      </>
    );
  }

  if (kind === 'mw-longitudinal') {
    return (
      <>
        <text x={w / 2} y="26" fontSize="10" fontWeight="700" fill="#0F172A" textAnchor="middle">
          Longitudinal Displacement s(x,t) vs. Pressure Deviation ΔP(x,t)
        </text>
        <line x1="36" y1="74" x2={w - 32} y2="74" stroke="#94A3B8" strokeWidth="1.2" />
        <path d={sinePath(36, w - 36, 74, 24, 1.5, 0)} fill="none" stroke="#2563EB" strokeWidth="2.4" />
        <text x="42" y="48" fontSize="9.5" fontWeight="700" fill="#2563EB">Displacement s(x)</text>

        <line x1="36" y1="146" x2={w - 32} y2="146" stroke="#94A3B8" strokeWidth="1.2" />
        <path d={sinePath(36, w - 36, 146, 24, 1.5, -Math.PI / 2)} fill="none" stroke="#DC2626" strokeWidth="2.4" />
        <text x="42" y="118" fontSize="9.5" fontWeight="700" fill="#DC2626">ΔP = −B ∂s/∂x (90° phase shift)</text>
        <text x={w / 2} y="188" fontSize="9.5" fill="#334155" textAnchor="middle">
          Peak compression ΔP_max occurs at displacement nodes (s = 0)
        </text>
      </>
    );
  }

  if (kind === 'mw-sound-waves') {
    return (
      <>
        <rect x="28" y="54" width="38" height="72" rx="4" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2" />
        <text x="47" y="94" fontSize="9.5" fontWeight="700" fill="#1E40AF" textAnchor="middle">Piston</text>
        <rect x="66" y="48" width="268" height="84" fill="#F8FAFC" stroke="#64748B" strokeWidth="1.8" />
        {[90, 102, 114, 145, 178, 196, 206, 216, 250, 286, 300, 312].map((x, idx) => (
          <line key={idx} x1={x} y1="54" x2={x} y2="126" stroke="#0284C7" strokeWidth="1.8" opacity={0.75} />
        ))}
        <text x="102" y="148" fontSize="9" fontWeight="700" fill="#DC2626" textAnchor="middle">High P</text>
        <text x="162" y="148" fontSize="9" fontWeight="700" fill="#64748B" textAnchor="middle">Low P</text>
        <text x="206" y="148" fontSize="9" fontWeight="700" fill="#DC2626" textAnchor="middle">High P</text>
        <text x={w / 2} y="176" fontSize="10" fontWeight="700" fill="#0F172A" textAnchor="middle">
          v_sound = √(γRT / M)  ·  ΔP_max = ρ v ω s_max
        </text>
      </>
    );
  }

  if (kind === 'mw-energy-power') {
    return (
      <>
        <line x1="30" y1="88" x2={w - 30} y2="88" stroke="#94A3B8" strokeWidth="1.2" />
        <path d={sinePath(32, w - 32, 88, 30, 2, 0)} fill="none" stroke="#2563EB" strokeWidth="2.5" />
        <circle cx="152" cy="88" r="5" fill="#DC2626" />
        <text x="152" y="114" fontSize="9" fontWeight="700" fill="#DC2626" textAnchor="middle">
          Max v_y &amp; max slope ⇒ max K &amp; U
        </text>
        <path
          d="M 32 162 Q 72 126 112 162 T 192 162 T 272 162 T 328 162"
          fill="#DCFCE7"
          stroke="#059669"
          strokeWidth="2.2"
        />
        <text x="180" y="142" fontSize="9.5" fontWeight="700" fill="#047857" textAnchor="middle">
          P(x,t) = μ ω² A² v cos²(kx − ωt)
        </text>
        <text x={w / 2} y="186" fontSize="10" fontWeight="700" fill="#0F172A" textAnchor="middle">
          ⟨P⟩ = ½ μ ω² A² v  (Kinetic + Elastic energy equally shared)
        </text>
      </>
    );
  }

  if (kind === 'mw-intensity') {
    return (
      <>
        <circle cx="88" cy="102" r="7" fill="#DC2626" />
        <text x="88" y="84" fontSize="9.5" fontWeight="700" fill="#DC2626" textAnchor="middle">Source P</text>
        <path d="M 136 52 A 68 68 0 0 1 136 152" fill="none" stroke="#2563EB" strokeWidth="2.2" />
        <path d="M 218 28 A 144 144 0 0 1 218 176" fill="none" stroke="#059669" strokeWidth="2.2" />
        <rect x="148" y="86" width="16" height="24" fill="#DBEAFE" stroke="#2563EB" strokeWidth="1.5" />
        <rect x="236" y="74" width="32" height="48" fill="#D1FAE5" stroke="#059669" strokeWidth="1.5" />
        <text x="156" y="76" fontSize="9.5" fontWeight="700" fill="#1D4ED8" textAnchor="middle">r₁ → A₀</text>
        <text x="252" y="64" fontSize="9.5" fontWeight="700" fill="#047857" textAnchor="middle">2r₁ → 4A₀</text>
        <text x="278" y="144" fontSize="10" fontWeight="700" fill="#0F172A">I = P / (4πr²)</text>
        <text x="278" y="162" fontSize="9.5" fontWeight="600" fill="#475569">β = 10 log₁₀(I/I₀)</text>
      </>
    );
  }

  if (kind === 'mw-reflection-transmission') {
    return (
      <>
        <line x1="180" y1="30" x2="180" y2="162" stroke="#64748B" strokeWidth="1.5" strokeDasharray="4 4" />
        <text x="180" y="24" fontSize="9.5" fontWeight="700" fill="#334155" textAnchor="middle">Junction (Z₁ → Z₂)</text>
        <line x1="24" y1="88" x2="180" y2="88" stroke="#2563EB" strokeWidth="2.5" />
        <line x1="180" y1="88" x2={w - 24} y2="88" stroke="#059669" strokeWidth="5.2" />
        <path d="M 52 88 Q 78 44 104 88" fill="none" stroke="#2563EB" strokeWidth="2.5" />
        <SvgArrow x1={104} y1={56} x2={136} y2={56} color="#2563EB" strokeWidth={2} id="mw-rt-in" />
        <text x="78" y="44" fontSize="9" fontWeight="700" fill="#1D4ED8" textAnchor="middle">Incident yᵢ</text>

        <line x1="24" y1="142" x2="180" y2="142" stroke="#94A3B8" strokeWidth="1.4" />
        <line x1="180" y1="142" x2={w - 24} y2="142" stroke="#94A3B8" strokeWidth="2.6" />
        <path d="M 88 142 Q 112 168 136 142" fill="none" stroke="#DC2626" strokeWidth="2.3" />
        <path d="M 224 142 Q 248 106 272 142" fill="none" stroke="#059669" strokeWidth="2.6" />
        <text x="112" y="178" fontSize="9" fontWeight="700" fill="#DC2626" textAnchor="middle">Reflected (Z₂&gt;Z₁ inverted)</text>
        <text x="260" y="178" fontSize="9" fontWeight="700" fill="#047857" textAnchor="middle">Transmitted (upright)</text>
      </>
    );
  }

  if (kind === 'mw-superposition') {
    return (
      <>
        <line x1="30" y1="106" x2={w - 30} y2="106" stroke="#94A3B8" strokeWidth="1.2" />
        <path d={sinePath(30, w - 30, 106, 22, 2, 0)} fill="none" stroke="#2563EB" strokeWidth="1.9" strokeDasharray="4 3" />
        <path d={sinePath(30, w - 30, 106, 22, 2, 0.9)} fill="none" stroke="#059669" strokeWidth="1.9" strokeDasharray="4 3" />
        <path
          d={(() => {
            const pts: string[] = [];
            for (let i = 0; i <= 80; i += 1) {
              const u = i / 80;
              const x = 30 + u * (w - 60);
              const th = u * 2 * 2 * Math.PI;
              const y = 106 - 22 * (Math.sin(th) + Math.sin(th + 0.9));
              pts.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`);
            }
            return pts.join(' ');
          })()}
          fill="none"
          stroke="#DC2626"
          strokeWidth="2.8"
        />
        <text x="36" y="30" fontSize="9.5" fontWeight="700" fill="#2563EB">y₁</text>
        <text x="58" y="30" fontSize="9.5" fontWeight="700" fill="#059669">+ y₂ (phase Δφ)</text>
        <text x="150" y="30" fontSize="9.5" fontWeight="700" fill="#DC2626">= Resultant A_res = 2A cos(Δφ/2)</text>
        <text x={w / 2} y="182" fontSize="10" fill="#334155" textAnchor="middle">
          Δφ = 2mπ constructive  ·  Δφ = (2m+1)π destructive
        </text>
      </>
    );
  }

  if (kind === 'mw-standing-waves') {
    return (
      <>
        <line x1="34" y1="104" x2={w - 34} y2="104" stroke="#94A3B8" strokeWidth="1.4" />
        <path d={sinePath(34, w - 34, 104, 48, 1.5, 0)} fill="none" stroke="#2563EB" strokeWidth="2.6" />
        <path d={sinePath(34, w - 34, 104, -48, 1.5, 0)} fill="none" stroke="#2563EB" strokeWidth="2" strokeDasharray="5 4" />
        <path d={sinePath(34, w - 34, 104, 24, 1.5, 0)} fill="none" stroke="#93C5FD" strokeWidth="1.5" />
        {[34, 131.3, 228.7, 326].map((nx, idx) => (
          <circle key={idx} cx={nx} cy="104" r="4.5" fill="#DC2626" />
        ))}
        <text x="131" y="122" fontSize="9.5" fontWeight="700" fill="#DC2626" textAnchor="middle">Node (N)</text>
        <text x="83" y="44" fontSize="9.5" fontWeight="700" fill="#1D4ED8" textAnchor="middle">Antinode (A)</text>
        <text x={w / 2} y="182" fontSize="10" fontWeight="700" fill="#0F172A" textAnchor="middle">
          y(x,t) = 2A sin(kx) cos(ωt)  ·  Node spacing = λ / 2
        </text>
      </>
    );
  }

  if (kind === 'mw-string-resonance') {
    return (
      <>
        <line x1="36" y1="30" x2="36" y2="168" stroke="#334155" strokeWidth="3" />
        <line x1={w - 36} y1="30" x2={w - 36} y2="168" stroke="#334155" strokeWidth="3" />
        {[1, 2, 3].map((n, idx) => {
          const yc = 52 + idx * 46;
          return (
            <g key={n}>
              <line x1="36" y1={yc} x2={w - 36} y2={yc} stroke="#CBD5E1" strokeWidth="1" />
              <path d={sinePath(36, w - 36, yc, 14, n / 2, 0)} fill="none" stroke="#2563EB" strokeWidth="2.1" />
              <path d={sinePath(36, w - 36, yc, -14, n / 2, 0)} fill="none" stroke="#93C5FD" strokeWidth="1.5" strokeDasharray="4 3" />
              <text x="44" y={yc - 16} fontSize="9" fontWeight="700" fill="#1E40AF">
                n={n}: f_{n} = {n}f₁, λ_{n} = 2L/{n}
              </text>
            </g>
          );
        })}
        <text x={w / 2} y="188" fontSize="10" fontWeight="700" fill="#0F172A" textAnchor="middle">
          f_n = (n / 2L) √(T / μ)
        </text>
      </>
    );
  }

  if (kind === 'mw-rods-fluids') {
    return (
      <>
        <rect x="22" y="28" width="148" height="142" rx="8" fill="#FFF7ED" stroke="#FED7AA" />
        <text x="96" y="48" fontSize="10" fontWeight="700" fill="#C2410C" textAnchor="middle">Solid Elastic Rod</text>
        <rect x="42" y="72" width="108" height="24" rx="2" fill="#FDBA74" stroke="#EA580C" strokeWidth="1.8" />
        <SvgArrow x1={26} y1={84} x2={42} y2={84} color="#EA580C" strokeWidth={2.2} id="mw-rf-rod" />
        <text x="96" y="124" fontSize="11.5" fontWeight="700" fill="#9A3412" textAnchor="middle">v_rod = √(Y / ρ)</text>
        <text x="96" y="148" fontSize="9" fill="#475569" textAnchor="middle">Uniaxial stress (lateral free)</text>

        <rect x="190" y="28" width="148" height="142" rx="8" fill="#EFF6FF" stroke="#BFDBFE" />
        <text x="264" y="48" fontSize="10" fontWeight="700" fill="#1D4ED8" textAnchor="middle">Fluid Column</text>
        <rect x="210" y="70" width="108" height="28" rx="4" fill="#93C5FD" stroke="#2563EB" strokeWidth="1.8" />
        <text x="264" y="124" fontSize="11.5" fontWeight="700" fill="#1E40AF" textAnchor="middle">v_fluid = √(B / ρ)</text>
        <text x="264" y="148" fontSize="9" fill="#475569" textAnchor="middle">Volumetric bulk compression B</text>
      </>
    );
  }

  if (kind === 'mw-dispersion-group') {
    return (
      <>
        <line x1="28" y1="104" x2={w - 28} y2="104" stroke="#94A3B8" strokeWidth="1.2" />
        <path
          d={(() => {
            const pts: string[] = [];
            for (let i = 0; i <= 160; i += 1) {
              const u = i / 160;
              const x = 30 + u * (w - 60);
              const env = Math.sin(u * Math.PI * 2);
              const car = Math.sin(u * Math.PI * 24);
              const y = 104 - 42 * env * car;
              pts.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`);
            }
            return pts.join(' ');
          })()}
          fill="none"
          stroke="#2563EB"
          strokeWidth="1.8"
        />
        <path d={sinePath(30, w - 30, 104, 42, 1.0, 0)} fill="none" stroke="#DC2626" strokeWidth="2.2" strokeDasharray="5 3" />
        <path d={sinePath(30, w - 30, 104, -42, 1.0, 0)} fill="none" stroke="#DC2626" strokeWidth="2.2" strokeDasharray="5 3" />
        <SvgArrow x1={96} y1={34} x2={156} y2={34} color="#DC2626" strokeWidth={2.4} id="mw-dg-vg" />
        <text x="164" y="38" fontSize="9.5" fontWeight="700" fill="#DC2626">Envelope: v_g = dω/dk</text>
        <SvgArrow x1={96} y1={168} x2={194} y2={168} color="#2563EB" strokeWidth={2.2} id="mw-dg-vp" />
        <text x="200" y="172" fontSize="9.5" fontWeight="700" fill="#1D4ED8">Carrier crest: v_p = ω/k</text>
      </>
    );
  }

  if (kind === 'mw-doppler') {
    return (
      <>
        <circle cx="206" cy="100" r="64" fill="none" stroke="#93C5FD" strokeWidth="1.8" />
        <circle cx="192" cy="100" r="44" fill="none" stroke="#60A5FA" strokeWidth="1.8" />
        <circle cx="178" cy="100" r="24" fill="none" stroke="#2563EB" strokeWidth="2" />
        <circle cx="164" cy="100" r="6" fill="#DC2626" />
        <SvgArrow x1={164} y1={100} x2={132} y2={100} color="#DC2626" strokeWidth={2.4} id="mw-dp-vs" />
        <text x="116" y="92" fontSize="9.5" fontWeight="700" fill="#DC2626" textAnchor="end">v_s</text>
        <text x="86" y="148" fontSize="9.5" fontWeight="700" fill="#1D4ED8" textAnchor="middle">λ′ compressed (f′ &gt; f)</text>
        <text x="276" y="148" fontSize="9.5" fontWeight="700" fill="#475569" textAnchor="middle">λ′ stretched (f′ &lt; f)</text>
        <text x={w / 2} y="184" fontSize="10" fontWeight="700" fill="#0F172A" textAnchor="middle">
          f′ = f (v ± v_o) / (v ∓ v_s)
        </text>
      </>
    );
  }

  // mw-continuous-modes
  return (
    <>
      <line x1="32" y1="112" x2={w - 32} y2="112" stroke="#94A3B8" strokeWidth="1.2" />
      <path d={sinePath(32, w - 32, 112, 26, 0.5, 0)} fill="none" stroke="#93C5FD" strokeWidth="1.8" strokeDasharray="4 3" />
      <path d={sinePath(32, w - 32, 112, 18, 1.0, 0)} fill="none" stroke="#6EE7B7" strokeWidth="1.8" strokeDasharray="4 3" />
      <path
        d={(() => {
          const pts: string[] = [];
          for (let i = 0; i <= 80; i += 1) {
            const u = i / 80;
            const x = 32 + u * (w - 64);
            const y = 112 - (26 * Math.sin(Math.PI * u) + 18 * Math.sin(2 * Math.PI * u) + 10 * Math.sin(3 * Math.PI * u));
            pts.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`);
          }
          return pts.join(' ');
        })()}
        fill="none"
        stroke="#0F172A"
        strokeWidth="2.8"
      />
      <circle cx="32" cy="112" r="4" fill="#334155" />
      <circle cx={w - 32} cy="112" r="4" fill="#334155" />
      <text x={w / 2} y="34" fontSize="10" fontWeight="700" fill="#0F172A" textAnchor="middle">
        y(x,t) = Σ φₙ(x) [Aₙ cos(ωₙt) + Bₙ sin(ωₙt)]
      </text>
      <text x={w / 2} y="182" fontSize="10" fill="#334155" textAnchor="middle">
        Orthogonal eigenfunctions φₙ(x) form a complete Fourier basis
      </text>
    </>
  );
}

export function MechanicalWavesPracticeSvgContent({
  diagram,
}: {
  diagram: Extract<NonNullable<PracticeQuestion['diagram']>, { title: string }>;
}) {
  if (diagram.kind === 'mw-traveling-snapshot') {
    return (
      <>
        <line x1="36" y1="100" x2="296" y2="100" stroke="#64748B" strokeWidth="1.5" />
        <line x1="36" y1="24" x2="36" y2="168" stroke="#64748B" strokeWidth="1.5" />
        <path d={sinePath(36, 276, 100, 48, 1.5, 0)} fill="none" stroke="#2563EB" strokeWidth="2.6" />
        <SvgArrow x1={184} y1={34} x2={244} y2={34} color="#DC2626" strokeWidth={2.4} id="pq-mw-v" />
        <text x="214" y="26" fontSize="10" fontWeight="700" fill="#DC2626" textAnchor="middle">v = 12 m/s (+x)</text>
        <line x1="36" y1="158" x2="196" y2="158" stroke="#059669" strokeWidth="2" />
        <line x1="196" y1="100" x2="196" y2="164" stroke="#059669" strokeWidth="1.4" strokeDasharray="3 3" />
        <text x="116" y="174" fontSize="10" fontWeight="700" fill="#059669" textAnchor="middle">λ = 2.4 m</text>
        <text x="14" y="54" fontSize="9.5" fontWeight="700" fill="#2563EB">+4 cm</text>
        <text x="14" y="150" fontSize="9.5" fontWeight="700" fill="#2563EB">-4 cm</text>
      </>
    );
  }

  if (diagram.kind === 'mw-string-boundary-reflection') {
    return (
      <>
        <line x1="160" y1="28" x2="160" y2="154" stroke="#64748B" strokeWidth="1.5" strokeDasharray="4 4" />
        <line x1="20" y1="100" x2="160" y2="100" stroke="#2563EB" strokeWidth="2.6" />
        <line x1="160" y1="100" x2="300" y2="100" stroke="#059669" strokeWidth="5.2" />
        <path d="M 48 100 Q 76 52 104 100" fill="none" stroke="#2563EB" strokeWidth="2.6" />
        <SvgArrow x1={108} y1={68} x2={142} y2={68} color="#2563EB" strokeWidth={2.2} id="pq-mw-inc" />
        <text x="90" y="34" fontSize="10" fontWeight="700" fill="#1D4ED8" textAnchor="middle">String 1: Z₁ = 1.0 kg/s</text>
        <text x="234" y="34" fontSize="10" fontWeight="700" fill="#047857" textAnchor="middle">String 2: Z₂ = 3.0 kg/s</text>
        <text x="160" y="176" fontSize="10" fontWeight="700" fill="#0F172A" textAnchor="middle">Incident amplitude Aᵢ = 8.0 cm</text>
      </>
    );
  }

  // mw-standing-doppler-profile
  return (
    <>
      <line x1="36" y1="36" x2="36" y2="148" stroke="#334155" strokeWidth="3.2" />
      <line x1="284" y1="36" x2="284" y2="148" stroke="#334155" strokeWidth="3.2" />
      <line x1="36" y1="92" x2="284" y2="92" stroke="#94A3B8" strokeWidth="1.2" />
      <path d={sinePath(36, 284, 92, 36, 1.5, 0)} fill="none" stroke="#2563EB" strokeWidth="2.5" />
      <path d={sinePath(36, 284, 92, -36, 1.5, 0)} fill="none" stroke="#93C5FD" strokeWidth="1.8" strokeDasharray="4 3" />
      {[36, 118.7, 201.3, 284].map((nx, idx) => (
        <circle key={idx} cx={nx} cy="92" r="4" fill="#DC2626" />
      ))}
      <text x="160" y="30" fontSize="10" fontWeight="700" fill="#1E40AF" textAnchor="middle">
        Standing String L = 1.2 m (T = 72 N, μ = 0.02 kg/m)
      </text>
      <text x="160" y="174" fontSize="10" fontWeight="700" fill="#DC2626" textAnchor="middle">
        Third Harmonic (n = 3)
      </text>
    </>
  );
}
