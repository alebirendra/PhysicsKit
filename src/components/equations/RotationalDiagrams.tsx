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

export const ROTATIONAL_DIAGRAM_KINDS = new Set<string>([
  'rot-angular-displacement',
  'rot-angular-velocity',
  'rot-angular-acceleration',
  'rot-equations-of-motion',
  'rot-constant-alpha',
  'rot-linear-angular',
  'rot-fixed-axis',
  'rot-rolling-motion',
  'rot-rolling-no-slip',
  'rot-rolling-with-slip',
  'rot-relative-rotation',
]);

export function RotationalTopicSvgContent({
  kind,
  w,
  h,
}: {
  kind: TopicDiagramSpec['kind'];
  w: number;
  h: number;
}) {
  if (kind === 'rot-angular-displacement') {
    const cx = 148;
    const cy = 122;
    const R = 64;
    const x1 = cx + R * Math.cos(-0.26);
    const y1 = cy + R * Math.sin(-0.26);
    const x2 = cx + R * Math.cos(-1.05);
    const y2 = cy + R * Math.sin(-1.05);
    return (
      <>
        <circle cx={cx} cy={cy} r={R} fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.6" />
        <line x1={cx} y1={cy} x2={cx + R + 22} y2={cy} stroke="#94A3B8" strokeWidth="1.4" strokeDasharray="4 3" />
        <line x1={cx} y1={cy} x2={x1} y2={y1} stroke="#64748B" strokeWidth="2" />
        <line x1={cx} y1={cy} x2={x2} y2={y2} stroke="#2563EB" strokeWidth="2.5" />
        <path
          d={`M ${x1} ${y1} A ${R} ${R} 0 0 0 ${x2} ${y2}`}
          fill="none"
          stroke="#059669"
          strokeWidth="3.5"
        />
        <path
          d={`M ${cx + 34 * Math.cos(-0.26)} ${cy + 34 * Math.sin(-0.26)} A 34 34 0 0 0 ${cx + 34 * Math.cos(-1.05)} ${cy + 34 * Math.sin(-1.05)}`}
          fill="none"
          stroke="#2563EB"
          strokeWidth="2.2"
        />
        <circle cx={cx} cy={cy} r="3.5" fill="#0F172A" />
        <circle cx={x1} cy={y1} r="4" fill="#64748B" />
        <circle cx={x2} cy={y2} r="4.5" fill="#2563EB" />
        <text x={cx + 38} y={cy - 18} fontSize="10" fontWeight="700" fill="#1D4ED8">Δθ = θ₂ − θ₁</text>
        <text x={cx + 58} y={cy - 54} fontSize="10" fontWeight="700" fill="#059669">s = r Δθ</text>
        <text x={cx + 36} y={cy + 14} fontSize="10" fill="#64748B">θ = 0 ref</text>
        <text x="278" y="88" fontSize="10" fontWeight="700" fill="#0F172A" textAnchor="middle">1 rad ≈ 57.3°</text>
        <text x="278" y="104" fontSize="9.5" fill="#475569" textAnchor="middle">2π rad = 1 rev</text>
      </>
    );
  }

  if (kind === 'rot-angular-velocity') {
    const cx = 136;
    const cy = 114;
    const R = 56;
    return (
      <>
        <ellipse cx={cx} cy={cy} rx={R} ry={28} fill="#EFF6FF" stroke="#2563EB" strokeWidth="2" />
        <SvgArrow x1={cx} y1={cy} x2={cx} y2={32} color="#DC2626" strokeWidth={2.8} id="rav-w" />
        <path
          d={`M ${cx - 38} ${cy - 4} A 38 18 0 0 0 ${cx + 38} ${cy - 4}`}
          fill="none"
          stroke="#059669"
          strokeWidth="2.4"
        />
        <SvgArrow x1={cx + 32} y1={cy - 10} x2={cx + 42} y2={cy - 3} color="#059669" strokeWidth={2.2} id="rav-spin" />
        <text x={cx + 12} y="48" fontSize="11" fontWeight="700" fill="#DC2626">ω (RHR thumb)</text>
        <text x={cx} y={cy + 48} fontSize="10" fontWeight="700" fill="#059669" textAnchor="middle">CCW curl (ω &gt; 0)</text>
        <rect x="224" y="54" width="114" height="94" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
        <text x="281" y="76" fontSize="10" fontWeight="700" fill="#0F172A" textAnchor="middle">Rate &amp; Period</text>
        <text x="281" y="96" fontSize="10" fontWeight="600" fill="#2563EB" textAnchor="middle">ω = dθ/dt</text>
        <text x="281" y="116" fontSize="10" fontWeight="600" fill="#059669" textAnchor="middle">ω = 2π / T = 2πf</text>
        <text x="281" y="136" fontSize="9.5" fill="#64748B" textAnchor="middle">Unit: rad/s</text>
      </>
    );
  }

  if (kind === 'rot-angular-acceleration') {
    return (
      <>
        <rect x="28" y="34" width="144" height="142" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
        <text x="100" y="54" fontSize="10.5" fontWeight="700" fill="#059669" textAnchor="middle">Speeding Up (ω·α &gt; 0)</text>
        <circle cx="100" cy="112" r="40" fill="#ECFDF5" stroke="#059669" strokeWidth="2" />
        <path d="M 100 66 A 46 46 0 0 0 58 96" fill="none" stroke="#2563EB" strokeWidth="2.4" />
        <SvgArrow x1={62} y1={90} x2={56} y2={102} color="#2563EB" strokeWidth={2.2} id="raa-w1" />
        <path d="M 100 158 A 46 46 0 0 0 142 128" fill="none" stroke="#DC2626" strokeWidth="2.4" />
        <SvgArrow x1={138} y1={134} x2={144} y2={122} color="#DC2626" strokeWidth={2.2} id="raa-a1" />
        <text x="72" y="112" fontSize="10" fontWeight="700" fill="#2563EB">ω (+)</text>
        <text x="108" y="112" fontSize="10" fontWeight="700" fill="#DC2626">α (+)</text>

        <rect x="188" y="34" width="144" height="142" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
        <text x="260" y="54" fontSize="10.5" fontWeight="700" fill="#D97706" textAnchor="middle">Slowing Down (ω·α &lt; 0)</text>
        <circle cx="260" cy="112" r="40" fill="#FFFBEB" stroke="#D97706" strokeWidth="2" />
        <path d="M 260 66 A 46 46 0 0 0 218 96" fill="none" stroke="#2563EB" strokeWidth="2.4" />
        <SvgArrow x1={222} y1={90} x2={216} y2={102} color="#2563EB" strokeWidth={2.2} id="raa-w2" />
        <path d="M 260 158 A 46 46 0 0 1 218 128" fill="none" stroke="#DC2626" strokeWidth="2.4" />
        <SvgArrow x1={222} y1={134} x2={216} y2={122} color="#DC2626" strokeWidth={2.2} id="raa-a2" />
        <text x="232" y="112" fontSize="10" fontWeight="700" fill="#2563EB">ω (+)</text>
        <text x="268" y="112" fontSize="10" fontWeight="700" fill="#DC2626">α (−)</text>
      </>
    );
  }

  if (kind === 'rot-equations-of-motion') {
    return (
      <>
        <rect x="26" y="42" width="88" height="118" rx="6" fill="#EFF6FF" stroke="#2563EB" strokeWidth="1.8" />
        <text x="70" y="66" fontSize="11" fontWeight="700" fill="#1E40AF" textAnchor="middle">θ(t)</text>
        <path d="M 38 138 Q 70 124 102 78" fill="none" stroke="#2563EB" strokeWidth="2.4" />
        <text x="70" y="150" fontSize="9.5" fill="#475569" textAnchor="middle">angle (rad)</text>

        <rect x="136" y="42" width="88" height="118" rx="6" fill="#ECFDF5" stroke="#059669" strokeWidth="1.8" />
        <text x="180" y="66" fontSize="11" fontWeight="700" fill="#047857" textAnchor="middle">ω(t)</text>
        <path d="M 148 138 L 212 82" fill="none" stroke="#059669" strokeWidth="2.4" />
        <text x="180" y="150" fontSize="9.5" fill="#475569" textAnchor="middle">Δθ = ∫ω dt</text>

        <rect x="246" y="42" width="88" height="118" rx="6" fill="#FEF2F2" stroke="#DC2626" strokeWidth="1.8" />
        <text x="290" y="66" fontSize="11" fontWeight="700" fill="#B91C1C" textAnchor="middle">α(t)</text>
        <path d="M 258 106 Q 290 88 322 114" fill="none" stroke="#DC2626" strokeWidth="2.4" />
        <text x="290" y="150" fontSize="9.5" fill="#475569" textAnchor="middle">Δω = ∫α dt</text>

        <SvgArrow x1={114} y1={84} x2={136} y2={84} color="#0F172A" strokeWidth={1.8} id="reo-d1" />
        <text x="125" y="76" fontSize="8.5" fontWeight="700" fill="#0F172A" textAnchor="middle">d/dt</text>
        <SvgArrow x1={224} y1={84} x2={246} y2={84} color="#0F172A" strokeWidth={1.8} id="reo-d2" />
        <text x="235" y="76" fontSize="8.5" fontWeight="700" fill="#0F172A" textAnchor="middle">d/dt</text>

        <SvgArrow x1={246} y1={124} x2={224} y2={124} color="#059669" strokeWidth={1.8} id="reo-i1" />
        <text x="235" y="116" fontSize="8.5" fontWeight="700" fill="#059669" textAnchor="middle">∫dt</text>
        <SvgArrow x1={136} y1={124} x2={114} y2={124} color="#2563EB" strokeWidth={1.8} id="reo-i2" />
        <text x="125" y="116" fontSize="8.5" fontWeight="700" fill="#2563EB" textAnchor="middle">∫dt</text>
      </>
    );
  }

  if (kind === 'rot-constant-alpha') {
    const gx0 = 48;
    const gx1 = 196;
    const gy0 = 152;
    return (
      <>
        <line x1={gx0} y1={gy0} x2={gx1} y2={gy0} stroke="#64748B" strokeWidth="1.5" />
        <line x1={gx0} y1="36" x2={gx0} y2={gy0} stroke="#64748B" strokeWidth="1.5" />
        <polygon points={`${gx0},${gy0} ${gx0},114 184,52 184,${gy0}`} fill="#DBEAFE" fillOpacity="0.8" />
        <line x1={gx0} y1="114" x2="184" y2="52" stroke="#2563EB" strokeWidth="2.6" />
        <line x1={gx0} y1="114" x2="184" y2="114" stroke="#94A3B8" strokeWidth="1.4" strokeDasharray="4 3" />
        <text x="34" y="116" fontSize="10" fontWeight="700" fill="#2563EB">ω₀</text>
        <text x="188" y="54" fontSize="10" fontWeight="700" fill="#2563EB">ω</text>
        <text x="114" y="132" fontSize="10" fontWeight="700" fill="#1E40AF" textAnchor="middle">Area = Δθ</text>
        <text x="128" y="70" fontSize="10" fontWeight="700" fill="#DC2626">slope = α</text>
        <text x="184" y={gy0 + 16} fontSize="10" fill="#64748B" textAnchor="middle">t</text>

        <rect x="212" y="34" width="128" height="140" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
        <text x="276" y="54" fontSize="10" fontWeight="700" fill="#0F172A" textAnchor="middle">Linear ↔ Angular</text>
        <text x="276" y="78" fontSize="9.5" fill="#475569" textAnchor="middle">x  ↔  θ</text>
        <text x="276" y="98" fontSize="9.5" fill="#475569" textAnchor="middle">v  ↔  ω</text>
        <text x="276" y="118" fontSize="9.5" fill="#475569" textAnchor="middle">a  ↔  α</text>
        <text x="276" y="144" fontSize="9.5" fontWeight="700" fill="#2563EB" textAnchor="middle">ω² = ω₀² + 2αΔθ</text>
      </>
    );
  }

  if (kind === 'rot-linear-angular') {
    const cx = 132;
    const cy = 114;
    const R = 64;
    const px = cx + R * Math.cos(-0.65);
    const py = cy + R * Math.sin(-0.65);
    return (
      <>
        <circle cx={cx} cy={cy} r={R} fill="#F8FAFC" stroke="#94A3B8" strokeWidth="1.6" strokeDasharray="5 4" />
        <line x1={cx} y1={cy} x2={px} y2={py} stroke="#0F172A" strokeWidth="2.2" />
        <circle cx={cx} cy={cy} r="3.5" fill="#0F172A" />
        <circle cx={px} cy={py} r="5" fill="#2563EB" />
        {/* Centripetal a_c inward */}
        <SvgArrow x1={px} y1={py} x2={px - 40 * Math.cos(-0.65)} y2={py - 40 * Math.sin(-0.65)} color="#DC2626" strokeWidth={2.5} id="rla-ac" />
        {/* Tangential v_t and a_t */}
        <SvgArrow x1={px} y1={py} x2={px + 38 * Math.sin(-0.65)} y2={py - 38 * Math.cos(-0.65)} color="#059669" strokeWidth={2.5} id="rla-vt" />
        <SvgArrow x1={px} y1={py} x2={px + 24 * Math.sin(-0.65) - 40 * Math.cos(-0.65)} y2={py - 24 * Math.cos(-0.65) - 40 * Math.sin(-0.65)} color="#D97706" strokeWidth={2.3} dashed id="rla-atot" />
        <text x={cx + 22} y={cy - 10} fontSize="10" fontWeight="700" fill="#0F172A">r</text>
        <text x={px - 44} y={py - 26} fontSize="10" fontWeight="700" fill="#059669">v = rω</text>
        <text x={px - 56} y={py + 30} fontSize="10" fontWeight="700" fill="#DC2626">ac = rω²</text>
        <text x="274" y="76" fontSize="10" fontWeight="700" fill="#059669" textAnchor="middle">vt = rω</text>
        <text x="274" y="96" fontSize="10" fontWeight="700" fill="#D97706" textAnchor="middle">at = rα</text>
        <text x="274" y="116" fontSize="10" fontWeight="700" fill="#DC2626" textAnchor="middle">ac = rω² = v²/r</text>
        <text x="274" y="140" fontSize="9.5" fill="#475569" textAnchor="middle">a = √(at² + ac²)</text>
      </>
    );
  }

  if (kind === 'rot-fixed-axis') {
    const cx = 112;
    const cy = 112;
    return (
      <>
        <circle cx={cx} cy={cy} r="68" fill="#EFF6FF" stroke="#2563EB" strokeWidth="2" />
        <circle cx={cx} cy={cy} r="34" fill="none" stroke="#94A3B8" strokeWidth="1.2" strokeDasharray="4 3" />
        <line x1={cx} y1={cy} x2={cx + 68} y2={cy} stroke="#334155" strokeWidth="2" />
        <circle cx={cx} cy={cy} r="4.5" fill="#0F172A" />
        <circle cx={cx + 34} cy={cy} r="4.5" fill="#059669" />
        <circle cx={cx + 68} cy={cy} r="4.5" fill="#DC2626" />
        <SvgArrow x1={cx + 34} y1={cy} x2={cx + 34} y2={cy - 28} color="#059669" strokeWidth={2.4} id="rfa-v1" />
        <SvgArrow x1={cx + 68} y1={cy} x2={cx + 68} y2={cy - 56} color="#DC2626" strokeWidth={2.6} id="rfa-v2" />
        <text x={cx + 22} y={cy - 34} fontSize="10" fontWeight="700" fill="#059669">v₁ = r₁ω</text>
        <text x={cx + 74} y={cy - 44} fontSize="10" fontWeight="700" fill="#DC2626">v₂ = r₂ω</text>

        <rect x="218" y="46" width="120" height="122" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
        <text x="278" y="68" fontSize="10" fontWeight="700" fill="#0F172A" textAnchor="middle">Rigid Body Rule</text>
        <text x="278" y="92" fontSize="10" fontWeight="700" fill="#2563EB" textAnchor="middle">All points share</text>
        <text x="278" y="108" fontSize="10" fontWeight="700" fill="#2563EB" textAnchor="middle">identical θ, ω, α</text>
        <text x="278" y="134" fontSize="9.5" fill="#475569" textAnchor="middle">Coupled gears:</text>
        <text x="278" y="150" fontSize="10" fontWeight="700" fill="#DC2626" textAnchor="middle">r₁ω₁ = r₂ω₂</text>
      </>
    );
  }

  if (kind === 'rot-rolling-motion') {
    const yC = 114;
    const R = 36;
    return (
      <>
        {/* Translation */}
        <circle cx="72" cy={yC} r={R} fill="#EFF6FF" stroke="#2563EB" strokeWidth="1.8" />
        <SvgArrow x1={72} y1={yC - R} x2={104} y2={yC - R} color="#059669" strokeWidth={2.2} id="rrm-t1" />
        <SvgArrow x1={72} y1={yC} x2={104} y2={yC} color="#059669" strokeWidth={2.2} id="rrm-t2" />
        <SvgArrow x1={72} y1={yC + R} x2={104} y2={yC + R} color="#059669" strokeWidth={2.2} id="rrm-t3" />
        <text x="72" y="42" fontSize="10" fontWeight="700" fill="#059669" textAnchor="middle">Translation (vcm)</text>
        <text x="124" y={yC + 4} fontSize="15" fontWeight="700" fill="#334155" textAnchor="middle">+</text>

        {/* Rotation */}
        <circle cx="176" cy={yC} r={R} fill="#FEF2F2" stroke="#DC2626" strokeWidth="1.8" />
        <SvgArrow x1={176} y1={yC - R} x2={208} y2={yC - R} color="#DC2626" strokeWidth={2.2} id="rrm-r1" />
        <circle cx="176" cy={yC} r="3" fill="#0F172A" />
        <SvgArrow x1={176} y1={yC + R} x2={144} y2={yC + R} color="#DC2626" strokeWidth={2.2} id="rrm-r3" />
        <text x="176" y="42" fontSize="10" fontWeight="700" fill="#DC2626" textAnchor="middle">Rotation (ωR)</text>
        <text x="230" y={yC + 4} fontSize="15" fontWeight="700" fill="#334155" textAnchor="middle">=</text>

        {/* Combined */}
        <circle cx="282" cy={yC} r={R} fill="#F8FAFC" stroke="#0F172A" strokeWidth="2.2" />
        <SvgArrow x1={282} y1={yC - R} x2={336} y2={yC - R} color="#2563EB" strokeWidth={2.6} id="rrm-c1" />
        <SvgArrow x1={282} y1={yC} x2={314} y2={yC} color="#2563EB" strokeWidth={2.4} id="rrm-c2" />
        <circle cx="282" cy={yC + R} r="4" fill="#DC2626" />
        <text x="282" y="42" fontSize="10" fontWeight="700" fill="#1E40AF" textAnchor="middle">Combined Lab Motion</text>
        <text x="282" y="176" fontSize="9.5" fontWeight="700" fill="#DC2626" textAnchor="middle">v_bot = vcm − ωR</text>
      </>
    );
  }

  if (kind === 'rot-rolling-no-slip') {
    const cx = 148;
    const cy = 104;
    const R = 50;
    const gnd = cy + R;
    return (
      <>
        <line x1="26" y1={gnd} x2={w - 26} y2={gnd} stroke="#475569" strokeWidth="2" />
        <circle cx={cx} cy={cy} r={R} fill="#EFF6FF" stroke="#2563EB" strokeWidth="2.4" />
        <circle cx={cx} cy={cy} r="3.5" fill="#0F172A" />
        {/* Instantaneous velocity vectors: top 2v, center v, right sqrt(2)v, bottom 0 */}
        <SvgArrow x1={cx} y1={cy - R} x2={cx + 88} y2={cy - R} color="#2563EB" strokeWidth={2.8} id="rrns-top" />
        <SvgArrow x1={cx} y1={cy} x2={cx + 44} y2={cy} color="#059669" strokeWidth={2.5} id="rrns-cm" />
        <SvgArrow x1={cx + R} y1={cy} x2={cx + R + 44} y2={cy + 44} color="#D97706" strokeWidth={2.3} id="rrns-front" />
        <circle cx={cx} cy={gnd} r="5" fill="#DC2626" />

        <text x={cx + 94} y={cy - R + 4} fontSize="10" fontWeight="700" fill="#1D4ED8">v_top = 2 vcm</text>
        <text x={cx + 50} y={cy - 6} fontSize="10" fontWeight="700" fill="#059669">vcm = ωR</text>
        <text x={cx + R + 48} y={cy + 44} fontSize="10" fontWeight="700" fill="#B45309">√2 vcm</text>
        <text x={cx} y={gnd + 18} fontSize="10.5" fontWeight="700" fill="#DC2626" textAnchor="middle">
          Contact P: v = 0 (Instantaneous Pivot)
        </text>
      </>
    );
  }

  if (kind === 'rot-rolling-with-slip') {
    return (
      <>
        <line x1="28" y1="154" x2={w - 28} y2="154" stroke="#64748B" strokeWidth="1.6" />
        <line x1="48" y1="36" x2="48" y2="154" stroke="#64748B" strokeWidth="1.6" />
        {/* v_cm(t) slowing from 18 down to 12 */}
        <polyline points="48,54 206,96 318,96" fill="none" stroke="#2563EB" strokeWidth="2.8" />
        {/* omega*R rising from 0 up to 12 */}
        <polyline points="48,154 206,96 318,96" fill="none" stroke="#059669" strokeWidth="2.8" />
        <line x1="206" y1="42" x2="206" y2="154" stroke="#DC2626" strokeWidth="1.6" strokeDasharray="5 4" />
        <circle cx="206" cy="96" r="5" fill="#DC2626" />
        <text x="118" y="64" fontSize="10" fontWeight="700" fill="#2563EB">vcm(t) drops</text>
        <text x="112" y="138" fontSize="10" fontWeight="700" fill="#059669">ω(t)R spins up</text>
        <text x="206" y="34" fontSize="10" fontWeight="700" fill="#DC2626" textAnchor="middle">t* (Pure Roll)</text>
        <text x="266" y="84" fontSize="10" fontWeight="700" fill="#0F172A" textAnchor="middle">vcm = ωR = v*</text>
        <text x="126" y="176" fontSize="9.5" fill="#D97706" textAnchor="middle">Slipping phase (fk active)</text>
      </>
    );
  }

  // rot-relative-rotation (9.11)
  const cx = 136;
  const cy = 110;
  return (
    <>
      <circle cx={cx} cy={cy} r="66" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.8" />
      <circle cx={cx} cy={cy} r="44" fill="#EFF6FF" fillOpacity="0.5" stroke="#93C5FD" strokeWidth="1.2" />
      <circle cx={cx} cy={cy} r="4" fill="#0F172A" />
      {/* Arm A at -25 deg */}
      <SvgArrow x1={cx} y1={cy} x2={cx + 58 * Math.cos(-0.44)} y2={cy + 58 * Math.sin(-0.44)} color="#2563EB" strokeWidth={2.6} id="rrr-a" />
      {/* Arm B at -75 deg */}
      <SvgArrow x1={cx} y1={cy} x2={cx + 62 * Math.cos(-1.31)} y2={cy + 62 * Math.sin(-1.31)} color="#DC2626" strokeWidth={2.6} id="rrr-b" />
      <path
        d={`M ${cx + 32 * Math.cos(-0.44)} ${cy + 32 * Math.sin(-0.44)} A 32 32 0 0 0 ${cx + 32 * Math.cos(-1.31)} ${cy + 32 * Math.sin(-1.31)}`}
        fill="none"
        stroke="#059669"
        strokeWidth="2.4"
      />
      <text x={cx + 64} y={cy - 18} fontSize="10" fontWeight="700" fill="#2563EB">Frame A (ωA)</text>
      <text x={cx + 16} y="38" fontSize="10" fontWeight="700" fill="#DC2626">Body B (ωB)</text>
      <text x={cx + 34} y={cy - 44} fontSize="10" fontWeight="700" fill="#059669">Δθ_rel</text>

      <rect x="224" y="54" width="114" height="106" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
      <text x="281" y="76" fontSize="10" fontWeight="700" fill="#0F172A" textAnchor="middle">Relative Rate</text>
      <text x="281" y="98" fontSize="10" fontWeight="700" fill="#059669" textAnchor="middle">ωB/A = ωB − ωA</text>
      <text x="281" y="122" fontSize="9.5" fill="#475569" textAnchor="middle">Alignment period:</text>
      <text x="281" y="140" fontSize="10" fontWeight="700" fill="#2563EB" textAnchor="middle">Tsyn = 2π / |ωB−ωA|</text>
    </>
  );
}

export function RotationalPracticeSvgContent({
  diagram,
}: {
  diagram: Extract<PracticeQuestion['diagram'], { title: string }>;
}) {
  if (diagram.kind === 'rot-wheel-kinematics') {
    const cx = 132;
    const cy = 108;
    return (
      <>
        <circle cx={cx} cy={cy} r="64" fill="#EFF6FF" stroke="#2563EB" strokeWidth="2.2" />
        <line x1={cx} y1={cy} x2={cx + 64} y2={cy} stroke="#334155" strokeWidth="2" />
        <circle cx={cx} cy={cy} r="4" fill="#0F172A" />
        <circle cx={cx + 64} cy={cy} r="5" fill="#DC2626" />
        <SvgArrow x1={cx + 64} y1={cy} x2={cx + 64} y2={cy - 46} color="#059669" strokeWidth={2.5} id="pq-rwk-at" />
        <SvgArrow x1={cx + 64} y1={cy} x2={cx + 16} y2={cy} color="#DC2626" strokeWidth={2.5} id="pq-rwk-ac" />
        <text x={cx + 32} y={cy + 16} fontSize="10" fontWeight="700" fill="#0F172A" textAnchor="middle">r = 0.50 m</text>
        <text x={cx + 72} y={cy - 34} fontSize="10" fontWeight="700" fill="#059669">at = rα</text>
        <text x={cx + 22} y={cy - 10} fontSize="10" fontWeight="700" fill="#DC2626">ac = rω²</text>
        <text x="252" y="88" fontSize="10" fontWeight="700" fill="#2563EB" textAnchor="middle">ω = 4.0 rad/s</text>
        <text x="252" y="106" fontSize="10" fontWeight="700" fill="#059669" textAnchor="middle">α = 6.0 rad/s²</text>
        <text x="252" y="128" fontSize="10" fontWeight="700" fill="#0F172A" textAnchor="middle">a_total = ?</text>
      </>
    );
  }

  if (diagram.kind === 'rot-gear-coupling') {
    return (
      <>
        <circle cx="96" cy="108" r="30" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2.2" />
        <circle cx="192" cy="108" r="60" fill="#FEE2E2" stroke="#DC2626" strokeWidth="2.2" />
        <circle cx="96" cy="108" r="3.5" fill="#1E40AF" />
        <circle cx="192" cy="108" r="3.5" fill="#991B1B" />
        <text x="96" y="66" fontSize="10" fontWeight="700" fill="#1E40AF" textAnchor="middle">r₁ = 0.15 m</text>
        <text x="96" y="154" fontSize="10" fontWeight="700" fill="#2563EB" textAnchor="middle">ω₁ = 20 rad/s</text>
        <text x="192" y="38" fontSize="10" fontWeight="700" fill="#991B1B" textAnchor="middle">r₂ = 0.45 m</text>
        <text x="192" y="182" fontSize="10" fontWeight="700" fill="#DC2626" textAnchor="middle">|ω₂| = ?</text>
      </>
    );
  }

  // rot-rolling-vectors
  const cx = 136;
  const cy = 104;
  const R = 48;
  return (
    <>
      <line x1="24" y1={cy + R} x2="296" y2={cy + R} stroke="#475569" strokeWidth="2" />
      <circle cx={cx} cy={cy} r={R} fill="#EFF6FF" stroke="#2563EB" strokeWidth="2.2" />
      <SvgArrow x1={cx} y1={cy} x2={cx + 52} y2={cy} color="#059669" strokeWidth={2.5} id="pq-rrv-cm" />
      <SvgArrow x1={cx} y1={cy - R} x2={cx + 96} y2={cy - R} color="#2563EB" strokeWidth={2.6} id="pq-rrv-top" />
      <circle cx={cx} cy={cy + R} r="4.5" fill="#DC2626" />
      <text x={cx + 56} y={cy + 4} fontSize="10" fontWeight="700" fill="#059669">vcm = 6.0 m/s</text>
      <text x={cx + 102} y={cy - R + 4} fontSize="10" fontWeight="700" fill="#1D4ED8">v_top = ?</text>
      <text x={cx} y={cy + R + 18} fontSize="10" fontWeight="700" fill="#DC2626" textAnchor="middle">No slipping (v_bot = 0)</text>
    </>
  );
}
