import type { PracticeQuestion, TopicDiagramSpec } from '../../types/physics';

export const EM_ELECTRIC_FIELD_DIAGRAM_KINDS = new Set<string>([
  'em-ef-concept',
  'em-ef-intensity',
  'em-ef-point-charge',
  'em-ef-multiple-charges',
  'em-ef-superposition',
  'em-ef-continuous-dist',
  'em-ef-charged-rod',
  'em-ef-circular-ring',
  'em-ef-charged-disk',
  'em-ef-infinite-line',
  'em-ef-infinite-sheet',
  'em-ef-spherical-dist',
  'em-ef-dipole',
  'em-ef-dipole-field',
  'em-ef-dipole-axial-equatorial',
  'em-ef-dipole-uniform',
  'em-ef-dipole-nonuniform',
  'em-ef-field-lines',
  'em-ef-field-line-properties',
  'em-ef-flux',
  'em-ef-visualization',
]);

function ArrowLine({
  x1,
  y1,
  x2,
  y2,
  color,
  width = 2.2,
  dashed = false,
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  color: string;
  width?: number;
  dashed?: boolean;
}) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy);
  if (len < 2) return null;
  const ux = dx / len;
  const uy = dy / len;
  const hs = 6.5;
  const bx = x2 - hs * ux;
  const by = y2 - hs * uy;
  const px = -uy * (hs * 0.55);
  const py = ux * (hs * 0.55);
  return (
    <g>
      <line
        x1={x1}
        y1={y1}
        x2={bx}
        y2={by}
        stroke={color}
        strokeWidth={width}
        strokeDasharray={dashed ? '4 3' : undefined}
      />
      <polygon
        points={`${x2},${y2} ${bx + px},${by + py} ${bx - px},${by - py}`}
        fill={color}
      />
    </g>
  );
}

export function EmElectricFieldTopicSvgContent({
  kind,
  w,
  h,
}: {
  kind: TopicDiagramSpec['kind'];
  w: number;
  h: number;
}) {
  switch (kind) {
    case 'em-ef-concept':
      return (
        <>
          <circle cx="88" cy="100" r="18" fill="#FEE2E2" stroke="#DC2626" strokeWidth="2" />
          <text x="88" y="104" textAnchor="middle" fontSize="11" fontWeight="700" fill="#991B1B">+Q</text>
          <text x="88" y="138" textAnchor="middle" fontSize="9.5" fill="#64748B">Source creates E(r)</text>
          <circle cx="88" cy="100" r="38" fill="none" stroke="#FCA5A5" strokeDasharray="3 3" />
          <circle cx="88" cy="100" r="62" fill="none" stroke="#FECACA" strokeDasharray="3 3" />
          <ArrowLine x1={116} y1={100} x2={228} y2={100} color="#0284C7" width={2.4} />
          <text x="172" y="90" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0369A1">Field E(r)</text>
          <circle cx="256" cy="100" r="9" fill="#059669" />
          <text x="256" y="104" textAnchor="middle" fontSize="9" fontWeight="700" fill="#FFF">+q₀</text>
          <ArrowLine x1={266} y1={100} x2={316} y2={100} color="#0F172A" width={2.5} />
          <text x="292" y="88" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0F172A">F = q₀E</text>
          <text x="256" y="128" textAnchor="middle" fontSize="9.5" fill="#065F46">Local test probe</text>
        </>
      );

    case 'em-ef-intensity':
      return (
        <>
          <rect x="26" y="34" width="142" height="132" rx="8" fill="#EFF6FF" stroke="#93C5FD" />
          <text x="97" y="54" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#1E40AF">q₀ &gt; 0 Probe</text>
          <ArrowLine x1={52} y1={86} x2={140} y2={86} color="#0284C7" width={2.2} />
          <text x="97" y="79" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#0284C7">E (right)</text>
          <circle cx="62" cy="122" r="9" fill="#DC2626" />
          <text x="62" y="125" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#FFF">+q₀</text>
          <ArrowLine x1={74} y1={122} x2={140} y2={122} color="#059669" width={2.4} />
          <text x="108" y="144" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#047857">F ∥ +E</text>

          <rect x="192" y="34" width="142" height="132" rx="8" fill="#FEF2F2" stroke="#FCA5A5" />
          <text x="263" y="54" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#991B1B">q₀ &lt; 0 Probe</text>
          <ArrowLine x1={218} y1={86} x2={306} y2={86} color="#0284C7" width={2.2} />
          <text x="263" y="79" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#0284C7">E (right)</text>
          <circle cx="294" cy="122" r="9" fill="#2563EB" />
          <text x="294" y="125" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#FFF">−q₀</text>
          <ArrowLine x1={282} y1={122} x2={216} y2={122} color="#DC2626" width={2.4} />
          <text x="252" y="144" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#B91C1C">F ∥ −E</text>
        </>
      );

    case 'em-ef-point-charge':
      return (
        <>
          <circle cx="96" cy="100" r="14" fill="#DC2626" />
          <text x="96" y="104" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#FFF">+q</text>
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
            const rad = (deg * Math.PI) / 180;
            const x1 = 96 + 20 * Math.cos(rad);
            const y1 = 100 - 20 * Math.sin(rad);
            const x2 = 96 + 52 * Math.cos(rad);
            const y2 = 100 - 52 * Math.sin(rad);
            return <ArrowLine key={deg} x1={x1} y1={y1} x2={x2} y2={y2} color="#0284C7" width={1.7} />;
          })}
          <line x1="184" y1="30" x2="184" y2="174" stroke="#CBD5E1" strokeDasharray="4 4" />
          <line x1="202" y1="150" x2="332" y2="150" stroke="#64748B" strokeWidth="1.5" />
          <line x1="202" y1="42" x2="202" y2="150" stroke="#64748B" strokeWidth="1.5" />
          <path d="M 214 48 Q 226 128 326 144" fill="none" stroke="#0284C7" strokeWidth="2.5" />
          <text x="272" y="88" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#0369A1">|E| ∝ 1/r²</text>
          <text x="272" y="168" textAnchor="middle" fontSize="10" fill="#475569">Distance r</text>
        </>
      );

    case 'em-ef-multiple-charges':
      return (
        <>
          <circle cx="72" cy="54" r="10" fill="#DC2626" />
          <text x="72" y="58" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#FFF">+q₁</text>
          <circle cx="72" cy="146" r="10" fill="#2563EB" />
          <text x="72" y="150" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#FFF">−q₂</text>
          <circle cx="204" cy="100" r="4.5" fill="#0F172A" />
          <text x="200" y="86" fontSize="10" fontWeight="700" fill="#0F172A">P</text>
          <line x1="82" y1="58" x2="200" y2="98" stroke="#CBD5E1" strokeDasharray="4 3" />
          <line x1="82" y1="142" x2="200" y2="102" stroke="#CBD5E1" strokeDasharray="4 3" />
          <ArrowLine x1={204} y1={100} x2={278} y2={126} color="#DC2626" width={2} />
          <ArrowLine x1={204} y1={100} x2={148} y2={120} color="#2563EB" width={2} />
          <ArrowLine x1={204} y1={100} x2={222} y2={146} color="#0F172A" width={2.8} />
          <text x="284" y="130" fontSize="10" fontWeight="700" fill="#DC2626">E₁</text>
          <text x="132" y="132" fontSize="10" fontWeight="700" fill="#2563EB">E₂</text>
          <text x="230" y="156" fontSize="10.5" fontWeight="700" fill="#0F172A">E_net = E₁ + E₂</text>
        </>
      );

    case 'em-ef-superposition':
      return (
        <>
          <circle cx="92" cy="54" r="9.5" fill="#DC2626" />
          <circle cx="92" cy="146" r="9.5" fill="#DC2626" />
          <text x="70" y="58" textAnchor="end" fontSize="10" fontWeight="700" fill="#991B1B">+q</text>
          <text x="70" y="150" textAnchor="end" fontSize="10" fontWeight="700" fill="#991B1B">+q</text>
          <circle cx="204" cy="100" r="4.5" fill="#0F172A" />
          <ArrowLine x1={204} y1={100} x2={272} y2={132} color="#94A3B8" width={1.8} />
          <ArrowLine x1={204} y1={100} x2={272} y2={68} color="#94A3B8" width={1.8} />
          <line x1="272" y1="68" x2="272" y2="132" stroke="#CBD5E1" strokeDasharray="3 3" />
          <ArrowLine x1={204} y1={100} x2={316} y2={100} color="#0284C7" width={2.8} />
          <text x="278" y="64" fontSize="9.5" fontWeight="600" fill="#64748B">E₂</text>
          <text x="278" y="142" fontSize="9.5" fontWeight="600" fill="#64748B">E₁</text>
          <text x="260" y="92" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0369A1">E_net (y cancels)</text>
        </>
      );

    case 'em-ef-continuous-dist':
      return (
        <>
          <path d="M 46 132 C 58 68, 128 52, 152 104 C 170 144, 96 168, 46 132 Z" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2" />
          <rect x="92" y="88" width="16" height="16" rx="2" fill="#DC2626" />
          <text x="100" y="82" textAnchor="middle" fontSize="10" fontWeight="700" fill="#991B1B">dq</text>
          <line x1="108" y1="96" x2="236" y2="96" stroke="#64748B" strokeDasharray="4 3" />
          <text x="172" y="86" textAnchor="middle" fontSize="10" fill="#475569">r − r′</text>
          <circle cx="236" cy="96" r="4.5" fill="#0F172A" />
          <ArrowLine x1={236} y1={96} x2={316} y2={96} color="#0284C7" width={2.6} />
          <text x="276" y="84" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#0369A1">dE = kₑdq r̂/r²</text>
          <text x="104" y="168" textAnchor="middle" fontSize="10" fill="#1E40AF">E = ∫ dE (λ, σ, ρ)</text>
        </>
      );

    case 'em-ef-charged-rod':
      return (
        <>
          <rect x="64" y="144" width="232" height="12" rx="3" fill="#FEE2E2" stroke="#DC2626" strokeWidth="1.8" />
          <rect x="108" y="144" width="14" height="12" fill="#DC2626" />
          <rect x="238" y="144" width="14" height="12" fill="#DC2626" />
          <text x="115" y="170" textAnchor="middle" fontSize="9.5" fill="#991B1B">−x: dq</text>
          <text x="245" y="170" textAnchor="middle" fontSize="9.5" fill="#991B1B">+x: dq</text>
          <text x="180" y="172" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0F172A">Uniform Rod L, Q</text>
          <line x1="115" y1="144" x2="180" y2="78" stroke="#CBD5E1" strokeDasharray="3 3" />
          <line x1="245" y1="144" x2="180" y2="78" stroke="#CBD5E1" strokeDasharray="3 3" />
          <circle cx="180" cy="78" r="4.5" fill="#0F172A" />
          <ArrowLine x1={180} y1={78} x2={220} y2={42} color="#94A3B8" width={1.8} />
          <ArrowLine x1={180} y1={78} x2={140} y2={42} color="#94A3B8" width={1.8} />
          <ArrowLine x1={180} y1={78} x2={180} y2={24} color="#0284C7" width={2.8} />
          <text x="244" y="34" fontSize="10" fontWeight="700" fill="#0369A1">E_y = kₑQ / [y√(y²+L²/4)]</text>
        </>
      );

    case 'em-ef-circular-ring':
      return (
        <>
          <ellipse cx="96" cy="100" rx="22" ry="62" fill="none" stroke="#DC2626" strokeWidth="6" />
          <line x1="56" y1="100" x2="316" y2="100" stroke="#64748B" strokeDasharray="4 3" />
          <circle cx="96" cy="38" r="5" fill="#991B1B" />
          <circle cx="96" cy="162" r="5" fill="#991B1B" />
          <line x1="96" y1="38" x2="218" y2="100" stroke="#CBD5E1" strokeDasharray="3 3" />
          <line x1="96" y1="162" x2="218" y2="100" stroke="#CBD5E1" strokeDasharray="3 3" />
          <circle cx="218" cy="100" r="4.5" fill="#0F172A" />
          <ArrowLine x1={218} y1={100} x2={294} y2={100} color="#0284C7" width={2.8} />
          <text x="96" y="26" textAnchor="middle" fontSize="10" fontWeight="700" fill="#991B1B">Ring R, Q</text>
          <text x="258" y="88" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0369A1">E_z = kₑQz/(R²+z²)^(3/2)</text>
          <text x="256" y="122" textAnchor="middle" fontSize="9.5" fill="#475569">Peak at z = R/√2</text>
        </>
      );

    case 'em-ef-charged-disk':
      return (
        <>
          <ellipse cx="92" cy="100" rx="20" ry="62" fill="#FEE2E2" stroke="#DC2626" strokeWidth="2.5" />
          <ellipse cx="92" cy="100" rx="11" ry="34" fill="none" stroke="#B91C1C" strokeWidth="3.5" strokeOpacity="0.7" />
          <line x1="52" y1="100" x2="316" y2="100" stroke="#64748B" strokeDasharray="4 3" />
          <circle cx="212" cy="100" r="4.5" fill="#0F172A" />
          <ArrowLine x1={212} y1={100} x2={294} y2={100} color="#0284C7" width={2.8} />
          <text x="92" y="28" textAnchor="middle" fontSize="10" fontWeight="700" fill="#991B1B">Disk R, σ</text>
          <text x="148" y="138" fontSize="9.5" fill="#B91C1C">Ring dq = σ·2πr dr</text>
          <text x="246" y="84" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0369A1">σ/(2ε₀)[1 − z/√(R²+z²)]</text>
        </>
      );

    case 'em-ef-infinite-line':
      return (
        <>
          <line x1="90" y1="22" x2="90" y2="178" stroke="#DC2626" strokeWidth="5" />
          <text x="72" y="42" textAnchor="end" fontSize="10" fontWeight="700" fill="#991B1B">+λ</text>
          <rect x="90" y="56" width="108" height="88" fill="none" stroke="#059669" strokeWidth="1.6" strokeDasharray="5 3" />
          <ArrowLine x1={198} y1={76} x2={252} y2={76} color="#0284C7" width={2.2} />
          <ArrowLine x1={198} y1={100} x2={252} y2={100} color="#0284C7" width={2.2} />
          <ArrowLine x1={198} y1={124} x2={252} y2={124} color="#0284C7" width={2.2} />
          <text x="282" y="96" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#0369A1">E(r) = λ/(2πε₀r)</text>
          <text x="144" y="160" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#047857">Radial 1/r decay</text>
        </>
      );

    case 'em-ef-infinite-sheet':
      return (
        <>
          <polygon points="154,28 204,46 204,172 154,154" fill="#FEE2E2" stroke="#DC2626" strokeWidth="2" />
          <text x="179" y="106" textAnchor="middle" fontSize="11" fontWeight="700" fill="#991B1B">+σ</text>
          {[58, 96, 134].map((y) => (
            <g key={y}>
              <ArrowLine x1={208} y1={y} x2={288} y2={y} color="#0284C7" width={2.2} />
              <ArrowLine x1={150} y1={y} x2={70} y2={y} color="#0284C7" width={2.2} />
            </g>
          ))}
          <text x="256" y="42" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0369A1">E = σ / (2ε₀)</text>
          <text x="98" y="42" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0369A1">Uniform (no z dep.)</text>
        </>
      );

    case 'em-ef-spherical-dist':
      return (
        <>
          <circle cx="88" cy="100" r="46" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2.5" />
          <circle cx="88" cy="100" r="24" fill="none" stroke="#059669" strokeDasharray="3 3" />
          <text x="88" y="104" textAnchor="middle" fontSize="10" fontWeight="700" fill="#1E40AF">R (Q)</text>
          <line x1="176" y1="150" x2="334" y2="150" stroke="#64748B" strokeWidth="1.5" />
          <line x1="176" y1="36" x2="176" y2="150" stroke="#64748B" strokeWidth="1.5" />
          <line x1="234" y1="46" x2="234" y2="150" stroke="#CBD5E1" strokeDasharray="3 3" />
          {/* Solid sphere linear inside, 1/r^2 outside */}
          <line x1="176" y1="150" x2="234" y2="52" stroke="#2563EB" strokeWidth="2.4" />
          <path d="M 234 52 Q 254 126 326 142" fill="none" stroke="#2563EB" strokeWidth="2.4" />
          {/* Hollow shell 0 inside */}
          <line x1="176" y1="149" x2="234" y2="149" stroke="#DC2626" strokeWidth="2.4" strokeDasharray="5 3" />
          <text x="234" y="166" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#0F172A">r = R</text>
          <text x="284" y="64" fontSize="9.5" fontWeight="700" fill="#2563EB">Solid: E ∝ r (r&lt;R)</text>
          <text x="278" y="80" fontSize="9.5" fontWeight="700" fill="#DC2626">Shell: E = 0 (r&lt;R)</text>
        </>
      );

    case 'em-ef-dipole':
      return (
        <>
          <line x1="110" y1="100" x2="250" y2="100" stroke="#CBD5E1" strokeWidth="2" />
          <circle cx="110" cy="100" r="14" fill="#2563EB" />
          <text x="110" y="104" textAnchor="middle" fontSize="11" fontWeight="700" fill="#FFF">−q</text>
          <circle cx="250" cy="100" r="14" fill="#DC2626" />
          <text x="250" y="104" textAnchor="middle" fontSize="11" fontWeight="700" fill="#FFF">+q</text>
          <ArrowLine x1={132} y1={72} x2={228} y2={72} color="#059669" width={2.8} />
          <text x="180" y="60" textAnchor="middle" fontSize="11" fontWeight="700" fill="#047857">p = qd (from −q to +q)</text>
          <line x1="110" y1="130" x2="250" y2="130" stroke="#475569" strokeWidth="1.5" />
          <text x="180" y="146" textAnchor="middle" fontSize="10" fill="#334155">Separation d</text>
        </>
      );

    case 'em-ef-dipole-field':
      return (
        <>
          <circle cx="118" cy="100" r="11" fill="#2563EB" />
          <text x="118" y="104" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#FFF">−q</text>
          <circle cx="188" cy="100" r="11" fill="#DC2626" />
          <text x="188" y="104" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#FFF">+q</text>
          <line x1="153" y1="100" x2="274" y2="48" stroke="#CBD5E1" strokeDasharray="4 3" />
          <circle cx="274" cy="48" r="4.5" fill="#0F172A" />
          <ArrowLine x1={274} y1={48} x2={318} y2={28} color="#0284C7" width={2.4} />
          <text x="218" y="64" fontSize="9.5" fill="#475569">r, θ</text>
          <text x="260" y="138" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0369A1">|E| ≈ (kₑp/r³)√(1 + 3cos²θ)</text>
        </>
      );

    case 'em-ef-dipole-axial-equatorial':
      return (
        <>
          <circle cx="136" cy="108" r="10" fill="#2563EB" />
          <circle cx="188" cy="108" r="10" fill="#DC2626" />
          <text x="136" y="112" textAnchor="middle" fontSize="9" fontWeight="700" fill="#FFF">−q</text>
          <text x="188" y="112" textAnchor="middle" fontSize="9" fontWeight="700" fill="#FFF">+q</text>
          <ArrowLine x1={148} y1={108} x2={176} y2={108} color="#059669" width={2} />
          {/* Axial field */}
          <circle cx="268" cy="108" r="4" fill="#0F172A" />
          <ArrowLine x1={268} y1={108} x2={330} y2={108} color="#DC2626" width={2.8} />
          <text x="292" y="96" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#B91C1C">Axial: 2kₑp/r³ (∥ p)</text>
          {/* Equatorial field */}
          <circle cx="162" cy="46" r="4" fill="#0F172A" />
          <ArrowLine x1={162} y1={46} x2={116} y2={46} color="#0284C7" width={2.6} />
          <text x="234" y="42" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#0369A1">Equatorial: kₑp/r³ (∥ −p)</text>
        </>
      );

    case 'em-ef-dipole-uniform':
      return (
        <>
          {[46, 100, 154].map((y) => (
            <ArrowLine key={y} x1={42} y1={y} x2={318} y2={y} color="#CBD5E1" width={1.8} />
          ))}
          <text x="314" y="38" textAnchor="end" fontSize="10" fontWeight="700" fill="#64748B">Uniform E</text>
          <line x1="138" y1="126" x2="222" y2="74" stroke="#0F172A" strokeWidth="3.5" />
          <circle cx="138" cy="126" r="10" fill="#2563EB" />
          <circle cx="222" cy="74" r="10" fill="#DC2626" />
          <ArrowLine x1={222} y1={74} x2={278} y2={74} color="#DC2626" width={2.4} />
          <ArrowLine x1={138} y1={126} x2={82} y2={126} color="#2563EB" width={2.4} />
          <text x="254" y="64" fontSize="9.5" fontWeight="700" fill="#DC2626">+qE</text>
          <text x="98" y="142" fontSize="9.5" fontWeight="700" fill="#2563EB">−qE</text>
          <text x="180" y="172" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0369A1">F_net = 0, τ = p × E (pE sin θ)</text>
        </>
      );

    case 'em-ef-dipole-nonuniform':
      return (
        <>
          {/* Diverging field lines: weaker left, denser right */}
          <path d="M 38 42 Q 170 64 316 74" fill="none" stroke="#94A3B8" strokeWidth="1.6" />
          <ArrowLine x1={38} y1={100} x2={316} y2={100} color="#94A3B8" width={1.8} />
          <path d="M 38 158 Q 170 136 316 126" fill="none" stroke="#94A3B8" strokeWidth="1.6" />
          <line x1="116" y1="100" x2="232" y2="100" stroke="#0F172A" strokeWidth="3.5" />
          <circle cx="116" cy="100" r="10" fill="#2563EB" />
          <circle cx="232" cy="100" r="10" fill="#DC2626" />
          <ArrowLine x1={116} y1={100} x2={76} y2={100} color="#2563EB" width={2.4} />
          <ArrowLine x1={232} y1={100} x2={304} y2={100} color="#DC2626" width={2.8} />
          <text x="92" y="88" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#2563EB">qE(x₁)</text>
          <text x="272" y="88" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#DC2626">qE(x₂) &gt; qE(x₁)</text>
          <text x="180" y="172" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0369A1">Net pull F = (p · ∇)E toward stronger E</text>
        </>
      );

    case 'em-ef-field-lines':
      return (
        <>
          <circle cx="110" cy="100" r="11" fill="#DC2626" />
          <text x="110" y="104" textAnchor="middle" fontSize="10" fontWeight="700" fill="#FFF">+q</text>
          <circle cx="250" cy="100" r="11" fill="#2563EB" />
          <text x="250" y="104" textAnchor="middle" fontSize="10" fontWeight="700" fill="#FFF">−q</text>
          <ArrowLine x1={122} y1={100} x2={236} y2={100} color="#0284C7" width={2} />
          <path d="M 115 89 Q 180 44 245 89" fill="none" stroke="#0284C7" strokeWidth="1.9" />
          <path d="M 112 88 Q 180 18 248 88" fill="none" stroke="#0284C7" strokeWidth="1.9" />
          <path d="M 115 111 Q 180 156 245 111" fill="none" stroke="#0284C7" strokeWidth="1.9" />
          <path d="M 112 112 Q 180 182 248 112" fill="none" stroke="#0284C7" strokeWidth="1.9" />
          <polygon points="184,54 176,50 176,58" fill="#0284C7" />
          <polygon points="184,146 176,142 176,150" fill="#0284C7" />
          <text x="180" y="178" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#0369A1">Tangent = Ê; starts on +, ends on −</text>
        </>
      );

    case 'em-ef-field-line-properties':
      return (
        <>
          <rect x="24" y="34" width="144" height="128" rx="8" fill="#EFF6FF" stroke="#93C5FD" />
          <text x="96" y="54" textAnchor="middle" fontSize="10" fontWeight="700" fill="#1E40AF">Density ∝ |E|</text>
          {[76, 92, 108, 124].map((y) => (
            <ArrowLine key={y} x1={44} y1={y} x2={148} y2={y} color="#0284C7" width={1.8} />
          ))}
          <text x="96" y="146" textAnchor="middle" fontSize="9.5" fill="#1D4ED8">Closer lines = stronger E</text>

          <rect x="192" y="34" width="144" height="128" rx="8" fill="#FEF2F2" stroke="#FCA5A5" />
          <text x="264" y="54" textAnchor="middle" fontSize="10" fontWeight="700" fill="#991B1B">Never Cross</text>
          <path d="M 216 126 Q 264 96 312 72" fill="none" stroke="#DC2626" strokeWidth="2.2" />
          <path d="M 216 74 Q 264 96 312 126" fill="none" stroke="#DC2626" strokeWidth="2.2" />
          <circle cx="264" cy="96" r="14" fill="none" stroke="#DC2626" strokeDasharray="3 2" />
          <text x="264" y="146" textAnchor="middle" fontSize="9.5" fill="#B91C1C">Unique E direction at P</text>
        </>
      );

    case 'em-ef-flux':
      return (
        <>
          {[62, 96, 130].map((y) => (
            <ArrowLine key={y} x1={44} y1={y} x2={304} y2={y} color="#0284C7" width={2} />
          ))}
          <polygon points="154,50 198,38 220,142 176,154" fill="#D1FAE5" fillOpacity="0.65" stroke="#059669" strokeWidth="2" />
          <ArrowLine x1={187} y1={96} x2={244} y2={82} color="#059669" width={2.6} />
          <text x="252" y="80" fontSize="10" fontWeight="700" fill="#047857">n̂ (A)</text>
          <text x="224" y="114" fontSize="10" fontWeight="700" fill="#0F172A">θ</text>
          <text x="180" y="176" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0369A1">Φ_E = ∫ E · dA = EA cos θ = Q_enc / ε₀</text>
        </>
      );

    case 'em-ef-visualization':
      return (
        <>
          <circle cx="110" cy="100" r="10" fill="#DC2626" />
          <circle cx="250" cy="100" r="10" fill="#2563EB" />
          {/* Equipotential rings */}
          <circle cx="110" cy="100" r="28" fill="none" stroke="#94A3B8" strokeDasharray="3 3" />
          <circle cx="110" cy="100" r="48" fill="none" stroke="#CBD5E1" strokeDasharray="3 3" />
          <circle cx="250" cy="100" r="28" fill="none" stroke="#94A3B8" strokeDasharray="3 3" />
          <circle cx="250" cy="100" r="48" fill="none" stroke="#CBD5E1" strokeDasharray="3 3" />
          {/* Vector arrow glyph grid + field streamline */}
          <path d="M 118 90 Q 180 42 242 90" fill="none" stroke="#0284C7" strokeWidth="2.4" />
          <path d="M 118 110 Q 180 158 242 110" fill="none" stroke="#0284C7" strokeWidth="2.4" />
          {[56, 180, 304].map((x) =>
            [46, 154].map((y) => (
              <ArrowLine key={`${x}-${y}`} x1={x - 8} y1={y} x2={x + 8} y2={y} color="#059669" width={1.6} />
            )),
          )}
          <text x="180" y="178" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#0F172A">Field arrows + streamlines ⊥ equipotentials</text>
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

export function EmElectricFieldPracticeSvgContent({
  diagram,
}: {
  diagram: Extract<NonNullable<PracticeQuestion['diagram']>, { title: string }>;
}) {
  if (diagram.kind === 'em-ef-superposition-triangle-q') {
    return (
      <>
        <line x1="68" y1="96" x2="294" y2="96" stroke="#94A3B8" strokeWidth="1.5" />
        <line x1="96" y1="22" x2="96" y2="170" stroke="#94A3B8" strokeWidth="1.5" />
        <circle cx="96" cy="44" r="8.5" fill="#DC2626" />
        <circle cx="96" cy="148" r="8.5" fill="#DC2626" />
        <circle cx="222" cy="96" r="5" fill="#0F172A" />
        <line x1="96" y1="44" x2="222" y2="96" stroke="#CBD5E1" strokeDasharray="4 3" />
        <line x1="96" y1="148" x2="222" y2="96" stroke="#CBD5E1" strokeDasharray="4 3" />
        <ArrowLine x1={222} y1={96} x2={284} y2={96} color="#0284C7" width={2.8} />
        <text x="80" y="44" textAnchor="end" fontSize="9.5" fontWeight="700" fill="#991B1B">+4 μC (0, +0.3)</text>
        <text x="80" y="152" textAnchor="end" fontSize="9.5" fontWeight="700" fill="#991B1B">+4 μC (0, −0.3)</text>
        <text x="218" y="116" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#0F172A">P (0.4, 0)</text>
        <text x="276" y="84" fontSize="10" fontWeight="700" fill="#0369A1">E_net</text>
      </>
    );
  }

  if (diagram.kind === 'em-ef-dipole-torque-q') {
    return (
      <>
        {[46, 96, 146].map((y) => (
          <ArrowLine key={y} x1={48} y1={y} x2={292} y2={y} color="#CBD5E1" width={1.8} />
        ))}
        <text x="288" y="38" textAnchor="end" fontSize="9.5" fontWeight="700" fill="#475569">E = 500 N/C (+x)</text>
        <line x1="126" y1="120" x2="214" y2="72" stroke="#0F172A" strokeWidth="3.2" />
        <circle cx="126" cy="120" r="9" fill="#2563EB" />
        <circle cx="214" cy="72" r="9" fill="#DC2626" />
        <text x="116" y="138" fontSize="9.5" fontWeight="700" fill="#1E40AF">−q</text>
        <text x="220" y="68" fontSize="9.5" fontWeight="700" fill="#991B1B">+q</text>
        <text x="192" y="110" fontSize="10" fontWeight="700" fill="#059669">θ = 30°</text>
      </>
    );
  }

  return (
    <>
      {[54, 96, 138].map((y) => (
        <ArrowLine key={y} x1={48} y1={y} x2={292} y2={y} color="#0284C7" width={2} />
      ))}
      <polygon points="150,48 188,36 208,144 170,156" fill="#D1FAE5" fillOpacity="0.65" stroke="#059669" strokeWidth="2" />
      <ArrowLine x1={179} y1={96} x2={236} y2={62} color="#059669" width={2.5} />
      <text x="242" y="60" fontSize="9.5" fontWeight="700" fill="#047857">n̂ (A = 0.25 m²)</text>
      <text x="218" y="88" fontSize="10" fontWeight="700" fill="#0F172A">θ = 60°</text>
      <text x="68" y="42" fontSize="9.5" fontWeight="700" fill="#0369A1">E = 800 N/C</text>
    </>
  );
}
