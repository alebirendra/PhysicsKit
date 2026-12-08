import type { PracticeQuestion, TopicDiagramSpec } from '../../types/physics';

export const EM_COULOMB_DIAGRAM_KINDS = new Set<string>([
  'em-coulomb-electric-charge',
  'em-coulomb-charge-properties',
  'em-coulomb-quantization',
  'em-coulomb-conservation',
  'em-coulomb-charging-friction',
  'em-coulomb-charging-conduction',
  'em-coulomb-charging-induction',
  'em-coulomb-law-scalar',
  'em-coulomb-law-vector',
  'em-coulomb-superposition',
  'em-coulomb-multiple-charges',
  'em-coulomb-continuous-force',
  'em-coulomb-line-charge',
  'em-coulomb-surface-charge',
  'em-coulomb-volume-charge',
  'em-coulomb-electrostatic-equilibrium',
  'em-coulomb-applications',
]);

export function EmCoulombTopicSvgContent({
  kind,
  w,
  h,
}: {
  kind: TopicDiagramSpec['kind'];
  w: number;
  h: number;
}) {
  switch (kind) {
    case 'em-coulomb-electric-charge':
      return (
        <>
          <rect x="20" y="22" width="90" height="148" rx="8" fill="#F8FAFC" stroke="#CBD5E1" />
          <circle cx="65" cy="92" r="32" fill="none" stroke="#94A3B8" strokeDasharray="3 3" />
          <circle cx="65" cy="92" r="10" fill="#DC2626" />
          <circle cx="35" cy="82" r="4.5" fill="#2563EB" />
          <circle cx="95" cy="102" r="4.5" fill="#2563EB" />
          <text x="65" y="42" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0F172A">Neutral</text>
          <text x="65" y="156" textAnchor="middle" fontSize="10" fill="#475569">Nₚ = Nₑ (Q=0)</text>

          <rect x="125" y="22" width="90" height="148" rx="8" fill="#FEF2F2" stroke="#FCA5A5" />
          <circle cx="170" cy="92" r="32" fill="none" stroke="#F87171" strokeDasharray="3 3" />
          <circle cx="170" cy="92" r="10" fill="#DC2626" />
          <circle cx="144" cy="76" r="4.5" fill="#2563EB" />
          <text x="170" y="42" textAnchor="middle" fontSize="10" fontWeight="700" fill="#991B1B">+ Ion</text>
          <text x="170" y="156" textAnchor="middle" fontSize="10" fill="#B91C1C">Nₑ &lt; Nₚ (+e)</text>

          <rect x="230" y="22" width="90" height="148" rx="8" fill="#EFF6FF" stroke="#93C5FD" />
          <circle cx="275" cy="92" r="32" fill="none" stroke="#60A5FA" strokeDasharray="3 3" />
          <circle cx="275" cy="92" r="10" fill="#DC2626" />
          <circle cx="246" cy="76" r="4.5" fill="#2563EB" />
          <circle cx="304" cy="76" r="4.5" fill="#2563EB" />
          <circle cx="275" cy="124" r="4.5" fill="#2563EB" />
          <text x="275" y="42" textAnchor="middle" fontSize="10" fontWeight="700" fill="#1E40AF">− Ion</text>
          <text x="275" y="156" textAnchor="middle" fontSize="10" fill="#1D4ED8">Nₑ &gt; Nₚ (−e)</text>
        </>
      );

    case 'em-coulomb-charge-properties':
      return (
        <>
          <ellipse cx="100" cy="96" rx="72" ry="56" fill="#EFF6FF" stroke="#2563EB" strokeWidth="1.5" strokeDasharray="5 3" />
          <circle cx="72" cy="76" r="11" fill="#DC2626" />
          <text x="72" y="80" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#FFF">+5q</text>
          <circle cx="126" cy="82" r="11" fill="#2563EB" />
          <text x="126" y="86" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#FFF">−2q</text>
          <circle cx="96" cy="120" r="11" fill="#DC2626" />
          <text x="96" y="124" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#FFF">+1q</text>
          <text x="100" y="170" textAnchor="middle" fontSize="10" fontWeight="700" fill="#1E40AF">Q = +4q (Additive)</text>

          <line x1="190" y1="30" x2="190" y2="170" stroke="#CBD5E1" strokeDasharray="4 4" />
          <rect x="205" y="46" width="118" height="44" rx="8" fill="#F8FAFC" stroke="#94A3B8" />
          <text x="264" y="65" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0F172A">Rest Frame S</text>
          <text x="264" y="81" textAnchor="middle" fontSize="10" fill="#059669">q = +e</text>

          <rect x="205" y="110" width="118" height="44" rx="8" fill="#ECFDF5" stroke="#059669" />
          <text x="264" y="129" textAnchor="middle" fontSize="10" fontWeight="700" fill="#065F46">Moving S&apos; (v=0.8c)</text>
          <text x="264" y="145" textAnchor="middle" fontSize="10" fontWeight="700" fill="#059669">q&apos; = q = +e</text>
        </>
      );

    case 'em-coulomb-quantization':
      return (
        <>
          <line x1="56" y1="24" x2="56" y2="172" stroke="#64748B" strokeWidth="1.5" />
          {[0, 1, 2, 3, 4].map((n) => {
            const y = 156 - n * 28;
            return (
              <g key={n}>
                <line x1="56" y1={y} x2="210" y2={y} stroke={n === 0 ? '#64748B' : '#2563EB'} strokeWidth="2.5" />
                <text x="22" y={y + 4} fontSize="10" fontWeight="700" fill="#0F172A">+{n}e</text>
              </g>
            );
          })}
          <circle cx="132" cy="72" r="5" fill="#059669" />
          <text x="220" y="76" fontSize="10" fontWeight="700" fill="#059669">Allowed (q = 3e)</text>
          <line x1="70" y1="86" x2="196" y2="86" stroke="#DC2626" strokeDasharray="3 3" strokeWidth="1.5" />
          <text x="220" y="90" fontSize="10" fontWeight="600" fill="#DC2626">Forbidden (2.5e)</text>
          <text x="172" y="182" textAnchor="middle" fontSize="10" fill="#475569">Discrete Quantum Ladder q = n·e</text>
        </>
      );

    case 'em-coulomb-conservation':
      return (
        <>
          <rect x="20" y="26" width="136" height="142" rx="10" fill="#F8FAFC" stroke="#94A3B8" />
          <text x="88" y="45" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0F172A">Before Contact</text>
          <circle cx="58" cy="96" r="22" fill="#FEE2E2" stroke="#DC2626" strokeWidth="1.5" />
          <text x="58" y="100" textAnchor="middle" fontSize="10" fontWeight="700" fill="#991B1B">+12 μC</text>
          <circle cx="118" cy="96" r="22" fill="#DBEAFE" stroke="#2563EB" strokeWidth="1.5" />
          <text x="118" y="100" textAnchor="middle" fontSize="10" fontWeight="700" fill="#1E40AF">−4 μC</text>
          <text x="88" y="152" textAnchor="middle" fontSize="10" fontWeight="700" fill="#059669">Sum = +8 μC</text>

          <line x1="162" y1="96" x2="180" y2="96" stroke="#0F172A" strokeWidth="2.5" />
          <polygon points="180,91 190,96 180,101" fill="#0F172A" />

          <rect x="194" y="26" width="136" height="142" rx="10" fill="#ECFDF5" stroke="#059669" />
          <text x="262" y="45" textAnchor="middle" fontSize="10" fontWeight="700" fill="#065F46">After Separation</text>
          <circle cx="232" cy="96" r="22" fill="#FEE2E2" stroke="#DC2626" strokeWidth="1.5" />
          <text x="232" y="100" textAnchor="middle" fontSize="10" fontWeight="700" fill="#991B1B">+4 μC</text>
          <circle cx="292" cy="96" r="22" fill="#FEE2E2" stroke="#DC2626" strokeWidth="1.5" />
          <text x="292" y="100" textAnchor="middle" fontSize="10" fontWeight="700" fill="#991B1B">+4 μC</text>
          <text x="262" y="152" textAnchor="middle" fontSize="10" fontWeight="700" fill="#059669">Sum = +8 μC</text>
        </>
      );

    case 'em-coulomb-charging-friction':
      return (
        <>
          <rect x="34" y="48" width="110" height="38" rx="12" fill="#FEE2E2" stroke="#DC2626" strokeWidth="1.8" />
          <text x="89" y="71" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#991B1B">Glass Rod (+Q)</text>
          <path d="M 192 48 Q 254 34 304 54 L 296 138 Q 238 152 186 134 Z" fill="#DBEAFE" stroke="#2563EB" strokeWidth="1.8" />
          <text x="246" y="96" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#1E40AF">Silk Cloth (−Q)</text>

          <line x1="148" y1="68" x2="188" y2="86" stroke="#D97706" strokeWidth="2.5" strokeDasharray="4 2" />
          <polygon points="184,90 194,89 188,80" fill="#D97706" />
          <text x="150" y="42" fontSize="10" fontWeight="700" fill="#B45309">e⁻ transfer</text>
          <text x="172" y="168" textAnchor="middle" fontSize="10" fill="#475569">Triboelectric Series: q(glass) + q(silk) = 0</text>
        </>
      );

    case 'em-coulomb-charging-conduction':
      return (
        <>
          <circle cx="96" cy="96" r="24" fill="#FEE2E2" stroke="#DC2626" strokeWidth="2" />
          <text x="96" y="93" textAnchor="middle" fontSize="10" fontWeight="700" fill="#991B1B">Rₐ</text>
          <text x="96" y="106" textAnchor="middle" fontSize="9.5" fill="#991B1B">+3 μC</text>

          <line x1="120" y1="96" x2="210" y2="96" stroke="#0F172A" strokeWidth="2.5" />
          <text x="165" y="88" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#059669">Vₐ = Vᵦ</text>

          <circle cx="252" cy="96" r="42" fill="#FEE2E2" stroke="#DC2626" strokeWidth="2" />
          <text x="252" y="92" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#991B1B">Rᵦ = 2Rₐ</text>
          <text x="252" y="108" textAnchor="middle" fontSize="10" fill="#991B1B">+6 μC</text>
          <text x="170" y="168" textAnchor="middle" fontSize="10" fill="#475569">Potential match splits total charge: q&apos; ∝ R</text>
        </>
      );

    case 'em-coulomb-charging-induction':
      return (
        <>
          <rect x="20" y="72" width="62" height="36" rx="6" fill="#FEE2E2" stroke="#DC2626" strokeWidth="1.8" />
          <text x="51" y="94" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#991B1B">+q₀ Rod</text>

          <circle cx="182" cy="90" r="42" fill="#F8FAFC" stroke="#334155" strokeWidth="2" />
          <path d="M 140 90 A 42 42 0 0 1 182 48 L 182 132 A 42 42 0 0 1 140 90" fill="#DBEAFE" fillOpacity="0.6" />
          <text x="158" y="94" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1D4ED8">−q_ind</text>

          <line x1="224" y1="90" x2="278" y2="90" stroke="#059669" strokeWidth="2" />
          <line x1="278" y1="90" x2="278" y2="132" stroke="#059669" strokeWidth="2" />
          <line x1="264" y1="132" x2="292" y2="132" stroke="#059669" strokeWidth="2.5" />
          <line x1="269" y1="138" x2="287" y2="138" stroke="#059669" strokeWidth="2" />
          <line x1="274" y1="144" x2="282" y2="144" stroke="#059669" strokeWidth="1.5" />
          <text x="278" y="78" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#047857">Ground</text>
          <text x="172" y="168" textAnchor="middle" fontSize="10" fill="#475569">Cut ground before removing rod → net −q_ind trapped</text>
        </>
      );

    case 'em-coulomb-law-scalar':
      return (
        <>
          <line x1="48" y1="154" x2="310" y2="154" stroke="#64748B" strokeWidth="1.5" />
          <line x1="48" y1="22" x2="48" y2="154" stroke="#64748B" strokeWidth="1.5" />
          <path d="M 74 30 Q 112 118 296 146" fill="none" stroke="#2563EB" strokeWidth="2.8" />
          <circle cx="96" cy="70" r="4" fill="#DC2626" />
          <circle cx="152" cy="126" r="4" fill="#059669" />
          <line x1="96" y1="70" x2="96" y2="154" stroke="#CBD5E1" strokeDasharray="3 3" />
          <line x1="152" y1="126" x2="152" y2="154" stroke="#CBD5E1" strokeDasharray="3 3" />
          <text x="96" y="168" textAnchor="middle" fontSize="10" fill="#DC2626">r</text>
          <text x="152" y="168" textAnchor="middle" fontSize="10" fill="#059669">2r</text>
          <text x="108" y="64" fontSize="10" fontWeight="700" fill="#DC2626">F₀</text>
          <text x="164" y="118" fontSize="10" fontWeight="700" fill="#059669">F₀ / 4</text>
          <text x="210" y="54" fontSize="11" fontWeight="700" fill="#1D4ED8">F(r) ∝ 1 / r²</text>
          <text x="18" y="34" fontSize="10" fontWeight="700" fill="#0F172A">F</text>
        </>
      );

    case 'em-coulomb-law-vector':
      return (
        <>
          <circle cx="46" cy="156" r="3.5" fill="#0F172A" />
          <text x="34" y="168" fontSize="10" fontWeight="700" fill="#0F172A">O</text>
          <line x1="46" y1="156" x2="132" y2="108" stroke="#64748B" strokeWidth="2" />
          <line x1="46" y1="156" x2="242" y2="70" stroke="#64748B" strokeWidth="2" />
          <line x1="132" y1="108" x2="242" y2="70" stroke="#059669" strokeWidth="2.5" strokeDasharray="4 3" />
          <line x1="242" y1="70" x2="296" y2="51" stroke="#DC2626" strokeWidth="2.8" />
          <polygon points="292,46 303,48 296,57" fill="#DC2626" />
          <line x1="132" y1="108" x2="78" y2="127" stroke="#DC2626" strokeWidth="2.8" />
          <polygon points="82,132 71,130 78,121" fill="#DC2626" />

          <circle cx="132" cy="108" r="8" fill="#DC2626" />
          <text x="132" y="111.5" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#FFF">+q₁</text>
          <circle cx="242" cy="70" r="8" fill="#DC2626" />
          <text x="242" y="73.5" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#FFF">+q₂</text>
          <text x="180" y="76" fontSize="10" fontWeight="700" fill="#059669">r₁₂ = r₂ − r₁</text>
          <text x="284" y="38" fontSize="10.5" fontWeight="700" fill="#DC2626">F₁₂</text>
          <text x="72" y="146" fontSize="10.5" fontWeight="700" fill="#DC2626">F₂₁ = −F₁₂</text>
        </>
      );

    case 'em-coulomb-superposition':
      return (
        <>
          <circle cx="64" cy="144" r="8" fill="#DC2626" />
          <text x="48" y="160" fontSize="10" fontWeight="700" fill="#991B1B">+q₁</text>
          <circle cx="152" cy="156" r="8" fill="#2563EB" />
          <text x="152" y="175" textAnchor="middle" fontSize="10" fontWeight="700" fill="#1E40AF">−q₂</text>
          <circle cx="152" cy="96" r="9" fill="#059669" />
          <text x="136" y="88" fontSize="10" fontWeight="700" fill="#065F46">+q₀</text>

          <line x1="152" y1="96" x2="226" y2="54" stroke="#DC2626" strokeWidth="2.2" />
          <polygon points="222,49 233,50 227,59" fill="#DC2626" />
          <line x1="152" y1="96" x2="152" y2="134" stroke="#2563EB" strokeWidth="2.2" />
          <polygon points="147,132 152,142 157,132" fill="#2563EB" />

          <line x1="226" y1="54" x2="226" y2="96" stroke="#94A3B8" strokeDasharray="3 3" />
          <line x1="152" y1="138" x2="226" y2="96" stroke="#94A3B8" strokeDasharray="3 3" />
          <line x1="152" y1="96" x2="226" y2="96" stroke="#0F172A" strokeWidth="3" />
          <polygon points="222,91 232,96 222,101" fill="#0F172A" />

          <text x="202" y="44" fontSize="10" fontWeight="700" fill="#DC2626">F₁₀</text>
          <text x="160" y="130" fontSize="10" fontWeight="700" fill="#2563EB">F₂₀</text>
          <text x="242" y="100" fontSize="10.5" fontWeight="700" fill="#0F172A">F_net = F₁₀ + F₂₀</text>
        </>
      );

    case 'em-coulomb-multiple-charges':
      return (
        <>
          <rect x="96" y="42" width="104" height="104" fill="#F8FAFC" stroke="#CBD5E1" strokeDasharray="4 4" />
          <circle cx="96" cy="42" r="8" fill="#DC2626" />
          <circle cx="96" cy="146" r="8" fill="#DC2626" />
          <circle cx="200" cy="146" r="8" fill="#DC2626" />
          <circle cx="200" cy="42" r="9" fill="#059669" />
          <text x="82" y="45" textAnchor="end" fontSize="10" fontWeight="700" fill="#991B1B">+q</text>
          <text x="82" y="149" textAnchor="end" fontSize="10" fontWeight="700" fill="#991B1B">+q</text>
          <text x="214" y="149" fontSize="10" fontWeight="700" fill="#991B1B">+q</text>
          <text x="212" y="54" fontSize="10" fontWeight="700" fill="#065F46">+q₀</text>

          <line x1="200" y1="42" x2="262" y2="42" stroke="#DC2626" strokeWidth="2" />
          <line x1="200" y1="42" x2="200" y2="12" stroke="#DC2626" strokeWidth="2" />
          <line x1="200" y1="42" x2="278" y2="12" stroke="#0F172A" strokeWidth="2.8" />
          <polygon points="274,7 285,9 278,18" fill="#0F172A" />
          <text x="288" y="22" fontSize="10" fontWeight="700" fill="#0F172A">F_net (45°)</text>
          <text x="148" y="174" textAnchor="middle" fontSize="10" fill="#475569">Symmetric Corner Square Superposition</text>
        </>
      );

    case 'em-coulomb-continuous-force':
      return (
        <>
          <path d="M 48 92 Q 56 42 126 50 Q 178 56 156 128 Q 124 162 66 138 Z" fill="#EFF6FF" stroke="#2563EB" strokeWidth="2" />
          <rect x="108" y="84" width="16" height="16" fill="#F59E0B" stroke="#B45309" strokeWidth="1.5" />
          <text x="116" y="76" textAnchor="middle" fontSize="10" fontWeight="700" fill="#B45309">dq&apos;</text>
          <circle cx="272" cy="70" r="7" fill="#DC2626" />
          <text x="272" y="92" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#991B1B">q₀</text>

          <line x1="124" y1="90" x2="264" y2="71" stroke="#64748B" strokeDasharray="4 3" strokeWidth="1.8" />
          <line x1="272" y1="70" x2="318" y2="63" stroke="#059669" strokeWidth="2.8" />
          <polygon points="315,58 326,62 317,69" fill="#059669" />
          <text x="200" y="68" textAnchor="middle" fontSize="10" fill="#475569">r − r&apos;</text>
          <text x="298" y="54" fontSize="10.5" fontWeight="700" fill="#059669">dF</text>
          <text x="170" y="176" textAnchor="middle" fontSize="10" fill="#475569">F = ∫ dF (component-wise integration over dq&apos;)</text>
        </>
      );

    case 'em-coulomb-line-charge':
      return (
        <>
          <line x1="54" y1="142" x2="286" y2="142" stroke="#2563EB" strokeWidth="6" strokeLinecap="round" />
          <rect x="92" y="136" width="12" height="12" fill="#F59E0B" />
          <rect x="236" y="136" width="12" height="12" fill="#F59E0B" />
          <text x="98" y="160" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#B45309">−x&apos;</text>
          <text x="242" y="160" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#B45309">+x&apos;</text>
          <text x="170" y="160" textAnchor="middle" fontSize="9.5" fill="#1D4ED8">λ = Q / L</text>

          <circle cx="170" cy="64" r="6.5" fill="#DC2626" />
          <text x="184" y="68" fontSize="10.5" fontWeight="700" fill="#991B1B">+q₀</text>
          <line x1="98" y1="136" x2="170" y2="64" stroke="#94A3B8" strokeDasharray="3 3" />
          <line x1="242" y1="136" x2="170" y2="64" stroke="#94A3B8" strokeDasharray="3 3" />

          <line x1="170" y1="64" x2="206" y2="28" stroke="#059669" strokeWidth="2" />
          <line x1="170" y1="64" x2="134" y2="28" stroke="#059669" strokeWidth="2" />
          <line x1="170" y1="64" x2="170" y2="18" stroke="#0F172A" strokeWidth="2.8" />
          <polygon points="165,20 170,10 175,20" fill="#0F172A" />
          <text x="184" y="24" fontSize="10" fontWeight="700" fill="#0F172A">F_y (dF_x cancels)</text>
        </>
      );

    case 'em-coulomb-surface-charge':
      return (
        <>
          <ellipse cx="140" cy="128" rx="100" ry="30" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2" />
          <ellipse cx="140" cy="128" rx="64" ry="19" fill="none" stroke="#F59E0B" strokeWidth="5" strokeOpacity="0.8" />
          <circle cx="140" cy="48" r="6.5" fill="#DC2626" />
          <line x1="140" y1="128" x2="140" y2="22" stroke="#64748B" strokeDasharray="3 3" />
          <line x1="140" y1="48" x2="140" y2="16" stroke="#0F172A" strokeWidth="2.8" />
          <polygon points="135,18 140,8 145,18" fill="#0F172A" />

          <text x="154" y="24" fontSize="10" fontWeight="700" fill="#0F172A">F_z</text>
          <text x="154" y="52" fontSize="10" fontWeight="700" fill="#991B1B">+q₀ at z</text>
          <text x="262" y="106" fontSize="10" fontWeight="700" fill="#B45309">dA = 2πr&apos; dr&apos;</text>
          <text x="262" y="122" fontSize="10" fill="#1D4ED8">σ = Q / (πR²)</text>
        </>
      );

    case 'em-coulomb-volume-charge':
      return (
        <>
          <line x1="48" y1="150" x2="314" y2="150" stroke="#64748B" strokeWidth="1.5" />
          <line x1="48" y1="22" x2="48" y2="150" stroke="#64748B" strokeWidth="1.5" />
          <line x1="146" y1="36" x2="146" y2="150" stroke="#CBD5E1" strokeDasharray="3 3" />
          <text x="146" y="164" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0F172A">r = R</text>

          {/* Solid sphere: linear inside, 1/r^2 outside */}
          <polyline points="48,150 146,42" fill="none" stroke="#2563EB" strokeWidth="2.8" />
          <path d="M 146 42 Q 190 118 304 140" fill="none" stroke="#2563EB" strokeWidth="2.8" />
          {/* Hollow shell: zero inside */}
          <line x1="48" y1="148" x2="146" y2="148" stroke="#DC2626" strokeWidth="2.5" strokeDasharray="5 3" />

          <text x="192" y="48" fontSize="10" fontWeight="700" fill="#2563EB">Solid Sphere (F ∝ r)</text>
          <text x="60" y="138" fontSize="10" fontWeight="700" fill="#DC2626">Shell (F = 0)</text>
          <text x="24" y="34" fontSize="10" fontWeight="700" fill="#0F172A">F</text>
        </>
      );

    case 'em-coulomb-electrostatic-equilibrium':
      return (
        <>
          {/* Left: Collinear balance */}
          <line x1="18" y1="96" x2="164" y2="96" stroke="#94A3B8" strokeWidth="1.5" />
          <circle cx="32" cy="96" r="8" fill="#DC2626" />
          <circle cx="150" cy="96" r="10" fill="#DC2626" />
          <circle cx="71" cy="96" r="5.5" fill="#059669" />
          <text x="32" y="118" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#991B1B">+q</text>
          <text x="71" y="82" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#065F46">x_eq</text>
          <text x="150" y="118" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#991B1B">+4q</text>
          <text x="90" y="156" textAnchor="middle" fontSize="9.5" fill="#475569">Earnshaw Saddle</text>

          {/* Right: Hanging pith balls */}
          <circle cx="256" cy="24" r="3.5" fill="#0F172A" />
          <line x1="256" y1="24" x2="216" y2="128" stroke="#475569" strokeWidth="1.8" />
          <line x1="256" y1="24" x2="296" y2="128" stroke="#475569" strokeWidth="1.8" />
          <line x1="256" y1="24" x2="256" y2="132" stroke="#CBD5E1" strokeDasharray="3 3" />
          <circle cx="216" cy="128" r="7" fill="#DC2626" />
          <circle cx="296" cy="128" r="7" fill="#DC2626" />
          <line x1="216" y1="128" x2="190" y2="128" stroke="#2563EB" strokeWidth="2" />
          <line x1="216" y1="128" x2="216" y2="156" stroke="#0F172A" strokeWidth="2" />
          <text x="262" y="72" fontSize="9.5" fontWeight="700" fill="#475569">θ</text>
          <text x="192" y="122" fontSize="9" fontWeight="700" fill="#2563EB">F_e</text>
          <text x="222" y="156" fontSize="9" fontWeight="700" fill="#0F172A">mg</text>
        </>
      );

    case 'em-coulomb-applications':
      return (
        <>
          <rect x="100" y="34" width="110" height="12" rx="2" fill="#FEE2E2" stroke="#DC2626" />
          <rect x="100" y="134" width="110" height="12" rx="2" fill="#DBEAFE" stroke="#2563EB" />
          <text x="155" y="26" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#991B1B">+ Plate (E downward)</text>
          <text x="155" y="162" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#1E40AF">− Plate (Length L)</text>

          <line x1="24" y1="90" x2="310" y2="90" stroke="#CBD5E1" strokeDasharray="4 4" />
          <line x1="308" y1="24" x2="308" y2="162" stroke="#0F172A" strokeWidth="2.5" />
          <text x="314" y="42" fontSize="9.5" fontWeight="700" fill="#0F172A">Paper</text>

          <line x1="34" y1="90" x2="100" y2="90" stroke="#059669" strokeWidth="2.5" />
          <path d="M 100 90 Q 155 92 210 110" fill="none" stroke="#059669" strokeWidth="2.5" />
          <line x1="210" y1="110" x2="308" y2="146" stroke="#059669" strokeWidth="2.5" />
          <circle cx="34" cy="90" r="5" fill="#059669" />
          <circle cx="308" cy="146" r="4.5" fill="#DC2626" />
          <text x="58" y="80" fontSize="9.5" fontWeight="700" fill="#065F46">v₀</text>
          <text x="272" y="114" fontSize="9.5" fontWeight="700" fill="#DC2626">Y_tot</text>
        </>
      );

    default:
      return (
        <text x={w / 2} y={h / 2} textAnchor="middle" fontSize="12" fill="#64748B">
          Diagram preview unavailable
        </text>
      );
  }
}

export function EmCoulombPracticeSvgContent({
  diagram,
}: {
  diagram: Extract<NonNullable<PracticeQuestion['diagram']>, { title: string }>;
}) {
  if (diagram.kind === 'em-coulomb-charging-spheres-q') {
    return (
      <>
        <circle cx="88" cy="96" r="24" fill="#FEE2E2" stroke="#DC2626" strokeWidth="2" />
        <text x="88" y="92" textAnchor="middle" fontSize="10" fontWeight="700" fill="#991B1B">Rₐ = 2 cm</text>
        <text x="88" y="106" textAnchor="middle" fontSize="9.5" fill="#991B1B">+15 μC</text>
        <line x1="112" y1="96" x2="196" y2="96" stroke="#0F172A" strokeWidth="2.5" strokeDasharray="5 3" />
        <text x="154" y="86" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#059669">Thin Wire</text>
        <circle cx="240" cy="96" r="44" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2" />
        <text x="240" y="92" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#1E40AF">Rᵦ = 4 cm</text>
        <text x="240" y="108" textAnchor="middle" fontSize="10" fill="#1E40AF">−3 μC</text>
      </>
    );
  }

  if (diagram.kind === 'em-coulomb-triangle-superposition-q') {
    return (
      <>
        <line x1="64" y1="96" x2="292" y2="96" stroke="#94A3B8" strokeWidth="1.5" />
        <line x1="88" y1="22" x2="88" y2="170" stroke="#94A3B8" strokeWidth="1.5" />
        <circle cx="88" cy="46" r="8" fill="#DC2626" />
        <circle cx="88" cy="146" r="8" fill="#DC2626" />
        <circle cx="220" cy="96" r="8.5" fill="#059669" />
        <line x1="88" y1="46" x2="220" y2="96" stroke="#CBD5E1" strokeDasharray="4 3" strokeWidth="1.5" />
        <line x1="88" y1="146" x2="220" y2="96" stroke="#CBD5E1" strokeDasharray="4 3" strokeWidth="1.5" />
        <line x1="220" y1="96" x2="278" y2="96" stroke="#0F172A" strokeWidth="2.8" />
        <polygon points="274,91 285,96 274,101" fill="#0F172A" />
        <text x="58" y="48" textAnchor="end" fontSize="9.5" fontWeight="700" fill="#991B1B">+3 μC (0, 0.3)</text>
        <text x="58" y="150" textAnchor="end" fontSize="9.5" fontWeight="700" fill="#991B1B">+3 μC (0, −0.3)</text>
        <text x="218" y="116" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#065F46">+2 μC (0.4, 0)</text>
        <text x="272" y="84" fontSize="10" fontWeight="700" fill="#0F172A">F_net,x</text>
      </>
    );
  }

  return (
    <>
      <line x1="72" y1="22" x2="248" y2="22" stroke="#475569" strokeWidth="2.5" />
      <circle cx="160" cy="22" r="3.5" fill="#0F172A" />
      <line x1="160" y1="22" x2="108" y2="128" stroke="#334155" strokeWidth="1.8" />
      <line x1="160" y1="22" x2="212" y2="128" stroke="#334155" strokeWidth="1.8" />
      <line x1="160" y1="22" x2="160" y2="144" stroke="#CBD5E1" strokeDasharray="3 3" />
      <circle cx="108" cy="128" r="8" fill="#DC2626" />
      <circle cx="212" cy="128" r="8" fill="#DC2626" />
      <text x="142" y="68" fontSize="9.5" fontWeight="700" fill="#475569">30°</text>
      <text x="166" y="68" fontSize="9.5" fontWeight="700" fill="#475569">30°</text>
      <text x="116" y="80" fontSize="9.5" fill="#334155">L = 1.0 m</text>
      <text x="108" y="150" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#991B1B">10 g, +q</text>
      <text x="212" y="150" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#991B1B">10 g, +q</text>
    </>
  );
}
