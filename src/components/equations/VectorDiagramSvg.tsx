import type { PracticeQuestion, TopicDiagramSpec } from '../../types/physics';
import {
  COMMON_FORCES_DIAGRAM_KINDS,
  CommonForcesPracticeSvgContent,
  CommonForcesTopicSvgContent,
} from './CommonForcesDiagrams';
import {
  WORK_ENERGY_DIAGRAM_KINDS,
  WorkEnergyPracticeSvgContent,
  WorkEnergyTopicSvgContent,
} from './WorkEnergyDiagrams';
import {
  MOMENTUM_DIAGRAM_KINDS,
  MomentumPracticeSvgContent,
  MomentumTopicSvgContent,
} from './MomentumDiagrams';
import {
  ROTATIONAL_DIAGRAM_KINDS,
  RotationalPracticeSvgContent,
  RotationalTopicSvgContent,
} from './RotationalDiagrams';
import {
  TORQUE_ANGULAR_DIAGRAM_KINDS,
  TorqueAngularPracticeSvgContent,
  TorqueAngularTopicSvgContent,
} from './TorqueAngularDiagrams';
import {
  MOMENT_INERTIA_DIAGRAM_KINDS,
  MomentOfInertiaPracticeSvgContent,
  MomentOfInertiaTopicSvgContent,
} from './MomentOfInertiaDiagrams';
import {
  RIGID_BODY_DIAGRAM_KINDS,
  RigidBodyPracticeSvgContent,
  RigidBodyTopicSvgContent,
} from './RigidBodyDiagrams';
import {
  STATICS_DIAGRAM_KINDS,
  StaticsPracticeSvgContent,
  StaticsTopicSvgContent,
} from './StaticsDiagrams';
import {
  ELASTICITY_DIAGRAM_KINDS,
  ElasticityPracticeSvgContent,
  ElasticityTopicSvgContent,
} from './ElasticityDiagrams';
import {
  GRAVITATION_DIAGRAM_KINDS,
  GravitationPracticeSvgContent,
  GravitationTopicSvgContent,
} from './GravitationDiagrams';
import {
  CENTRAL_FORCE_DIAGRAM_KINDS,
  CentralForcePracticeSvgContent,
  CentralForceTopicSvgContent,
} from './CentralForceDiagrams';
import {
  ORBITAL_MECHANICS_DIAGRAM_KINDS,
  OrbitalMechanicsPracticeSvgContent,
  OrbitalMechanicsTopicSvgContent,
} from './OrbitalMechanicsDiagrams';
import {
  SHM_DIAGRAM_KINDS,
  ShmPracticeSvgContent,
  ShmTopicSvgContent,
} from './ShmDiagrams';
import {
  DAMPED_FORCED_DIAGRAM_KINDS,
  DampedForcedPracticeSvgContent,
  DampedForcedTopicSvgContent,
} from './DampedForcedDiagrams';
import {
  COUPLED_OSCILLATIONS_DIAGRAM_KINDS,
  CoupledOscillationsPracticeSvgContent,
  CoupledOscillationsTopicSvgContent,
} from './CoupledOscillationsDiagrams';
import {
  MECHANICAL_WAVES_DIAGRAM_KINDS,
  MechanicalWavesPracticeSvgContent,
  MechanicalWavesTopicSvgContent,
} from './MechanicalWavesDiagrams';
import {
  ACCELERATING_FRAMES_DIAGRAM_KINDS,
  AcceleratingFramesPracticeSvgContent,
  AcceleratingFramesTopicSvgContent,
} from './AcceleratingFramesDiagrams';
import {
  CALCULUS_VARIATIONS_DIAGRAM_KINDS,
  CalculusVariationsPracticeSvgContent,
  CalculusVariationsTopicSvgContent,
} from './CalculusVariationsDiagrams';
import {
  LAGRANGIAN_MECHANICS_DIAGRAM_KINDS,
  LagrangianMechanicsPracticeSvgContent,
  LagrangianMechanicsTopicSvgContent,
} from './LagrangianMechanicsDiagrams';
import {
  SYMMETRY_CONSERVATION_DIAGRAM_KINDS,
  SymmetryConservationPracticeSvgContent,
  SymmetryConservationTopicSvgContent,
} from './SymmetryConservationDiagrams';
import {
  HAMILTONIAN_MECHANICS_DIAGRAM_KINDS,
  HamiltonianMechanicsPracticeSvgContent,
  HamiltonianMechanicsTopicSvgContent,
} from './HamiltonianMechanicsDiagrams';
import {
  PERTURBATION_THEORY_DIAGRAM_KINDS,
  PerturbationTheoryPracticeSvgContent,
  PerturbationTheoryTopicSvgContent,
} from './PerturbationTheoryDiagrams';
import {
  NONLINEAR_DYNAMICS_DIAGRAM_KINDS,
  NonlinearDynamicsPracticeSvgContent,
  NonlinearDynamicsTopicSvgContent,
} from './NonlinearDynamicsDiagrams';
import {
  CONTINUUM_MECHANICS_DIAGRAM_KINDS,
  ContinuumMechanicsPracticeSvgContent,
  ContinuumMechanicsTopicSvgContent,
} from './ContinuumMechanicsDiagrams';
import {
  SPECIAL_RELATIVITY_DIAGRAM_KINDS,
  SpecialRelativityPracticeSvgContent,
  SpecialRelativityTopicSvgContent,
} from './SpecialRelativityDiagrams';
import {
  STATISTICAL_MECHANICS_DIAGRAM_KINDS,
  StatisticalMechanicsPracticeSvgContent,
  StatisticalMechanicsTopicSvgContent,
} from './StatisticalMechanicsDiagrams';
import {
  NUMERICAL_METHODS_DIAGRAM_KINDS,
  NumericalMethodsPracticeSvgContent,
  NumericalMethodsTopicSvgContent,
} from './NumericalMethodsDiagrams';
import {
  MOLECULAR_DYNAMICS_DIAGRAM_KINDS,
  MolecularDynamicsPracticeSvgContent,
  MolecularDynamicsTopicSvgContent,
} from './MolecularDynamicsDiagrams';
import {
  CELESTIAL_MECHANICS_DIAGRAM_KINDS,
  CelestialMechanicsPracticeSvgContent,
  CelestialMechanicsTopicSvgContent,
} from './CelestialMechanicsDiagrams';
import {
  ADVANCED_RIGID_BODY_DIAGRAM_KINDS,
  AdvancedRigidBodyPracticeSvgContent,
  AdvancedRigidBodyTopicSvgContent,
} from './AdvancedRigidBodyDiagrams';
import {
  CONTACT_IMPACT_DIAGRAM_KINDS,
  ContactImpactPracticeSvgContent,
  ContactImpactTopicSvgContent,
} from './ContactImpactDiagrams';
import {
  OSCILLATING_COUPLED_DIAGRAM_KINDS,
  OscillatingCoupledPracticeSvgContent,
  OscillatingCoupledTopicSvgContent,
} from './OscillatingCoupledDiagrams';
import {
  VARIATIONAL_GEOMETRIC_DIAGRAM_KINDS,
  VariationalGeometricPracticeSvgContent,
  VariationalGeometricTopicSvgContent,
} from './VariationalGeometricDiagrams';
import {
  EM_INTRO_DIAGRAM_KINDS,
  EmIntroPracticeSvgContent,
  EmIntroTopicSvgContent,
} from './EmIntroDiagrams';
import {
  EM_MATH_TOOLS_DIAGRAM_KINDS,
  EmMathToolsPracticeSvgContent,
  EmMathToolsTopicSvgContent,
} from './EmMathToolsDiagrams';
import {
  EM_COULOMB_DIAGRAM_KINDS,
  EmCoulombPracticeSvgContent,
  EmCoulombTopicSvgContent,
} from './EmCoulombDiagrams';
import {
  EM_ELECTRIC_FIELD_DIAGRAM_KINDS,
  EmElectricFieldPracticeSvgContent,
  EmElectricFieldTopicSvgContent,
} from './EmElectricFieldDiagrams';

interface TopicDiagramSvgProps {
  spec: TopicDiagramSpec;
}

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

const KINEMATICS_DIAGRAM_KINDS = new Set<string>([
  'kinematics-intro',
  'position-axis',
  'time-interval',
  'displacement-1d',
  'avg-velocity-secant',
  'inst-velocity-tangent',
  'avg-acceleration-secant',
  'inst-acceleration-tangent',
  'constant-accel-trio',
  'area-at-graph',
  'area-vt-graph',
  'indefinite-integral-antiderivative',
  'area-function-ftc',
  'definite-integral-accel',
  'definite-integral-velocity',
]);

const KINEMATICS_2D_DIAGRAM_KINDS = new Set<string>([
  'kin2d-intro',
  'position-2d',
  'displacement-2d',
  'avg-velocity-2d',
  'inst-velocity-2d',
  'acceleration-2d-decomp',
  'projectile-axes',
  'projectile-parabola',
  'projectile-range-height',
  'circular-uniform',
  'circular-nonuniform',
  'relative-velocity-2d',
]);

const CIRCULAR_MOTION_DIAGRAM_KINDS = new Set<string>([
  'central-orbits-scattering',
  'polar-unit-vectors',
  'chord-velocity-limit',
  'circular-radial-tangential',
  'example-circular-kinematics',
  'ucm-period-frequency',
  'geom-radial-accel',
  'angular-velocity-rhr',
  'example-angular-velocity',
  'angular-accel-vector',
  'example-angular-integration',
  'polar-noncircular-coriolis',
  'example-spiral-motion',
]);

const NEWTON_DIAGRAM_KINDS = new Set<string>([
  'newton-standard-body',
  'newton-force-superposition',
  'newton-post-equilibrium',
  'newton-mass-calibration',
  'newton-inertial-frames',
  'newton-impulse-momentum',
  'newton-constraint-forces',
  'newton-third-law-pairs',
  'newton-momentum-conservation',
  'newton-action-reaction-id',
  'newton-fundamental-forces',
  'newton-free-body-diagram',
  'newton-multiple-force-system',
  'newton-applications-incline',
]);

function NewtonTopicSvgContent({ kind, w, h }: { kind: TopicDiagramSpec['kind']; w: number; h: number }) {
  if (kind === 'newton-standard-body') {
    return (
      <>
        <line x1="24" y1="146" x2={w - 24} y2="146" stroke="#64748B" strokeWidth="2" />
        {/* Standard 1 kg block */}
        <rect x="76" y="102" width="56" height="44" rx="5" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2" />
        <text x="104" y="128" fontSize="11" fontWeight="700" fill="#1E40AF" textAnchor="middle">m_s = 1 kg</text>
        {/* Spring pull */}
        <path d="M 132 124 L 146 116 L 154 132 L 162 116 L 170 132 L 178 124 L 194 124" fill="none" stroke="#475569" strokeWidth="2" />
        <SvgArrow x1={194} y1={124} x2={276} y2={124} color="#DC2626" strokeWidth={2.8} id="nsb-f" />
        <SvgArrow x1={76} y1={72} x2={172} y2={72} color="#059669" strokeWidth={2.5} id="nsb-a" />
        <text x="235" y="114" fontSize="11" fontWeight="700" fill="#DC2626" textAnchor="middle">F = m_s a_s</text>
        <text x="124" y="62" fontSize="11" fontWeight="700" fill="#059669" textAnchor="middle">a_s (observed)</text>
        <text x={w / 2} y="170" fontSize="10" fill="#64748B" textAnchor="middle">Frictionless calibration track</text>
      </>
    );
  }

  if (kind === 'newton-force-superposition') {
    const ox = 86;
    const oy = 148;
    return (
      <>
        <polygon points={`${ox},${oy} 226,${oy} 276,72 136,72`} fill="#EFF6FF" stroke="#93C5FD" strokeWidth="1.2" strokeDasharray="4 3" />
        <circle cx={ox} cy={oy} r="6" fill="#0F172A" />
        <SvgArrow x1={ox} y1={oy} x2={224} y2={oy} color="#2563EB" strokeWidth={2.6} id="nfs-f1" />
        <SvgArrow x1={ox} y1={oy} x2={136} y2={74} color="#059669" strokeWidth={2.6} id="nfs-f2" />
        <SvgArrow x1={ox} y1={oy} x2={274} y2={74} color="#DC2626" strokeWidth={3} id="nfs-net" />
        <text x="164" y={oy + 18} fontSize="11" fontWeight="700" fill="#2563EB">F₁</text>
        <text x="98" y="100" fontSize="11" fontWeight="700" fill="#059669">F₂</text>
        <text x="278" y="68" fontSize="11" fontWeight="700" fill="#DC2626">F_net = F₁ + F₂</text>
        <text x="206" y="42" fontSize="10" fontWeight="600" fill="#334155">a_net = a₁ + a₂</text>
      </>
    );
  }

  if (kind === 'newton-post-equilibrium') {
    const cx = 180;
    const cy = 108;
    return (
      <>
        <circle cx={cx} cy={cy} r="10" fill="#E2E8F0" stroke="#334155" strokeWidth="2.5" />
        <SvgArrow x1={cx} y1={cy} x2={cx + 98} y2={cy} color="#2563EB" strokeWidth={2.6} id="npe-f1" />
        <SvgArrow x1={cx} y1={cy} x2={cx + 38} y2={cy - 68} color="#059669" strokeWidth={2.6} id="npe-f2" />
        <SvgArrow x1={cx} y1={cy} x2={cx - 122} y2={cy + 62} color="#DC2626" strokeWidth={2.8} id="npe-fg" />
        <text x={cx + 98} y={cy + 16} fontSize="11" fontWeight="700" fill="#2563EB">F₁</text>
        <text x={cx + 46} y={cy - 70} fontSize="11" fontWeight="700" fill="#059669">F₂</text>
        <text x={cx - 134} y={cy + 76} fontSize="11" fontWeight="700" fill="#DC2626">F_g = −(F₁ + F₂)</text>
        <text x={w / 2} y="26" fontSize="10" fontWeight="700" fill="#334155" textAnchor="middle">Post equilibrium: ΣF = 0 (top view)</text>
      </>
    );
  }

  if (kind === 'newton-mass-calibration') {
    return (
      <>
        <line x1="28" y1="78" x2={w - 28} y2="78" stroke="#CBD5E1" strokeWidth="1.5" />
        <line x1="28" y1="158" x2={w - 28} y2="158" stroke="#CBD5E1" strokeWidth="1.5" />
        <rect x="64" y="44" width="38" height="34" rx="4" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2" />
        <text x="83" y="65" fontSize="10" fontWeight="700" fill="#1E40AF" textAnchor="middle">m_s</text>
        <SvgArrow x1={102} y1={61} x2={220} y2={61} color="#2563EB" strokeWidth={2.6} id="nmc-as" />
        <text x="228" y="65" fontSize="10" fontWeight="700" fill="#2563EB">a_s (large)</text>
        <rect x="52" y="114" width="62" height="44" rx="4" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" />
        <text x="83" y="140" fontSize="10" fontWeight="700" fill="#92400E" textAnchor="middle">m_in = 3m_s</text>
        <SvgArrow x1={114} y1={136} x2={154} y2={136} color="#D97706" strokeWidth={2.6} id="nmc-ain" />
        <text x="162" y="140" fontSize="10" fontWeight="700" fill="#D97706">a_in = a_s / 3</text>
        <text x={w / 2} y="188" fontSize="10" fontWeight="600" fill="#334155" textAnchor="middle">Equal force F  ⇒  m_in = m_s (a_s / a_in)</text>
      </>
    );
  }

  if (kind === 'newton-inertial-frames') {
    return (
      <>
        <rect x="26" y="28" width="144" height="148" rx="8" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.2" />
        <text x="98" y="46" fontSize="10" fontWeight="700" fill="#059669" textAnchor="middle">Inertial (A_frame = 0)</text>
        <circle cx="98" cy="108" r="7" fill="#0F172A" />
        <SvgArrow x1={98} y1={108} x2={146} y2={108} color="#059669" strokeWidth={2.4} id="nif-in" />
        <text x="98" y="146" fontSize="10" fill="#334155" textAnchor="middle">F_net = 0 ⇒ v = const</text>

        <rect x="188" y="28" width="146" height="148" rx="8" fill="#FFF7ED" stroke="#FDBA74" strokeWidth="1.2" />
        <text x="261" y="46" fontSize="10" fontWeight="700" fill="#C2410C" textAnchor="middle">Accelerating Train</text>
        <SvgArrow x1={222} y1={66} x2={298} y2={66} color="#D97706" strokeWidth={2.2} id="nif-tr" />
        <text x="260" y="61" fontSize="9" fontWeight="700" fill="#D97706" textAnchor="middle">A_frame →</text>
        <circle cx="272" cy="116" r="7" fill="#0F172A" />
        <SvgArrow x1={272} y1={116} x2={212} y2={116} color="#DC2626" strokeWidth={2.5} id="nif-ps" />
        <text x="261" y="146" fontSize="10" fill="#9A3412" textAnchor="middle">Apparent −m A_frame</text>
      </>
    );
  }

  if (kind === 'newton-impulse-momentum') {
    const gx0 = 56;
    const gy0 = 152;
    return (
      <>
        <line x1={gx0} y1={gy0} x2={w - 36} y2={gy0} stroke="#64748B" strokeWidth="1.5" />
        <line x1={gx0} y1="30" x2={gx0} y2={gy0} stroke="#64748B" strokeWidth="1.5" />
        <path d={`M 92 ${gy0} Q 180 20 268 ${gy0} Z`} fill="#DBEAFE" fillOpacity="0.88" stroke="#2563EB" strokeWidth="2.4" />
        <line x1="92" y1="86" x2="268" y2="86" stroke="#DC2626" strokeWidth="1.8" strokeDasharray="5 4" />
        <text x={gx0 - 24} y="42" fontSize="11" fontWeight="700" fill="#0F172A">F(t)</text>
        <text x={w - 30} y={gy0 + 4} fontSize="11" fill="#475569">t</text>
        <text x="180" y="122" fontSize="11" fontWeight="700" fill="#1D4ED8" textAnchor="middle">Area I = ∫F dt = Δp</text>
        <text x="276" y="84" fontSize="10" fontWeight="700" fill="#DC2626">F_avg</text>
        <text x="92" y={gy0 + 16} fontSize="10" fill="#64748B" textAnchor="middle">t₁</text>
        <text x="268" y={gy0 + 16} fontSize="10" fill="#64748B" textAnchor="middle">t₂</text>
      </>
    );
  }

  if (kind === 'newton-constraint-forces') {
    return (
      <>
        {/* Flat table */}
        <line x1="20" y1="156" x2="112" y2="156" stroke="#334155" strokeWidth="2.5" />
        <rect x="46" y="124" width="40" height="32" rx="3" fill="#DBEAFE" stroke="#2563EB" strokeWidth="1.6" />
        <SvgArrow x1={66} y1={124} x2={66} y2={82} color="#059669" strokeWidth={2.2} id="ncf-n1" />
        <SvgArrow x1={66} y1={144} x2={66} y2={184} color="#0F172A" strokeWidth={2.2} id="ncf-mg1" />
        <text x="74" y="84" fontSize="9" fontWeight="700" fill="#059669">N = mg</text>
        <text x="66" y="24" fontSize="10" fontWeight="700" fill="#334155" textAnchor="middle">Table</text>

        {/* Incline */}
        <polygon points="130,156 226,156 226,96" fill="#F1F5F9" stroke="#64748B" strokeWidth="1.5" />
        <rect x="164" y="106" width="28" height="20" rx="2" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.6" transform="rotate(-32 178 116)" />
        <SvgArrow x1={176} y1={116} x2={154} y2={80} color="#059669" strokeWidth={2.2} id="ncf-n2" />
        <SvgArrow x1={176} y1={116} x2={176} y2={152} color="#0F172A" strokeWidth={2} id="ncf-mg2" />
        <text x="150" y="72" fontSize="9" fontWeight="700" fill="#059669">N = mg cos θ</text>
        <text x="180" y="24" fontSize="10" fontWeight="700" fill="#334155" textAnchor="middle">Incline</text>

        {/* Gas molecules wall */}
        <rect x="248" y="64" width="84" height="92" fill="#EFF6FF" stroke="#334155" strokeWidth="2" />
        <circle cx="298" cy="96" r="4" fill="#DC2626" />
        <SvgArrow x1={298} y1={96} x2={326} y2={96} color="#DC2626" strokeWidth={2} id="ncf-g1" />
        <circle cx="286" cy="130" r="4" fill="#2563EB" />
        <SvgArrow x1={328} y1={130} x2={296} y2={130} color="#2563EB" strokeWidth={2} id="ncf-g2" />
        <text x="290" y="24" fontSize="10" fontWeight="700" fill="#334155" textAnchor="middle">Gas Wall</text>
        <text x="290" y="176" fontSize="9" fontWeight="700" fill="#DC2626" textAnchor="middle">Δp_x = 2mv_x</text>
      </>
    );
  }

  if (kind === 'newton-third-law-pairs') {
    return (
      <>
        <line x1="24" y1="146" x2={w - 24} y2="146" stroke="#94A3B8" strokeWidth="2" />
        <rect x="78" y="102" width="44" height="44" rx="5" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2" />
        <text x="100" y="128" fontSize="11" fontWeight="700" fill="#1E40AF" textAnchor="middle">m₁</text>
        <rect x="220" y="88" width="66" height="58" rx="5" fill="#FEE2E2" stroke="#DC2626" strokeWidth="2" />
        <text x="253" y="121" fontSize="11" fontWeight="700" fill="#991B1B" textAnchor="middle">m₂</text>
        {/* Equal and opposite interaction arrows */}
        <SvgArrow x1={78} y1={124} x2={26} y2={124} color="#2563EB" strokeWidth={2.8} id="ntl-f12" />
        <SvgArrow x1={286} y1={124} x2={338} y2={124} color="#DC2626" strokeWidth={2.8} id="ntl-f21" />
        <text x="52" y="112" fontSize="10" fontWeight="700" fill="#2563EB" textAnchor="middle">F₁,₂</text>
        <text x="312" y="112" fontSize="10" fontWeight="700" fill="#DC2626" textAnchor="middle">F₂,₁ = −F₁,₂</text>
        <text x={w / 2} y="46" fontSize="11" fontWeight="700" fill="#334155" textAnchor="middle">|F₁,₂| = |F₂,₁|  while  a₁ / a₂ = m₂ / m₁</text>
      </>
    );
  }

  if (kind === 'newton-momentum-conservation') {
    return (
      <>
        {/* Before collision */}
        <text x="28" y="28" fontSize="10" fontWeight="700" fill="#334155">Before (Isolated System)</text>
        <line x1="26" y1="84" x2={w - 26} y2="84" stroke="#CBD5E1" strokeWidth="1.5" />
        <rect x="52" y="52" width="38" height="32" rx="4" fill="#DBEAFE" stroke="#2563EB" strokeWidth="1.8" />
        <text x="71" y="72" fontSize="10" fontWeight="700" fill="#1E40AF" textAnchor="middle">m₁</text>
        <SvgArrow x1={90} y1={68} x2={148} y2={68} color="#2563EB" strokeWidth={2.4} id="nmc-p1i" />
        <text x="120" y="58" fontSize="10" fontWeight="700" fill="#2563EB" textAnchor="middle">p₁ᵢ</text>
        <rect x="206" y="48" width="46" height="36" rx="4" fill="#FEE2E2" stroke="#DC2626" strokeWidth="1.8" />
        <text x="229" y="70" fontSize="10" fontWeight="700" fill="#991B1B" textAnchor="middle">m₂</text>
        <text x="292" y="70" fontSize="10" fill="#64748B" textAnchor="middle">p_tot = const</text>

        {/* After collision */}
        <text x="28" y="114" fontSize="10" fontWeight="700" fill="#059669">After (F_ext = 0 ⇒ Δp₁ + Δp₂ = 0)</text>
        <line x1="26" y1="168" x2={w - 26} y2="168" stroke="#CBD5E1" strokeWidth="1.5" />
        <rect x="86" y="136" width="38" height="32" rx="4" fill="#DBEAFE" stroke="#2563EB" strokeWidth="1.8" />
        <text x="105" y="156" fontSize="10" fontWeight="700" fill="#1E40AF" textAnchor="middle">m₁</text>
        <SvgArrow x1={86} y1={152} x2={52} y2={152} color="#2563EB" strokeWidth={2.2} id="nmc-p1f" />
        <rect x="220" y="132" width="46" height="36" rx="4" fill="#FEE2E2" stroke="#DC2626" strokeWidth="1.8" />
        <text x="243" y="154" fontSize="10" fontWeight="700" fill="#991B1B" textAnchor="middle">m₂</text>
        <SvgArrow x1={266} y1={150} x2={334} y2={150} color="#DC2626" strokeWidth={2.6} id="nmc-p2f" />
        <text x="302" y="140" fontSize="10" fontWeight="700" fill="#DC2626" textAnchor="middle">p₂_f</text>
        <text x={w / 2} y="192" fontSize="10" fontWeight="700" fill="#0F172A" textAnchor="middle">p₁ᵢ + p₂ᵢ = p₁_f + p₂_f</text>
      </>
    );
  }

  if (kind === 'newton-action-reaction-id') {
    return (
      <>
        {/* Book on table */}
        <rect x="132" y="56" width="96" height="32" rx="4" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2" />
        <text x="180" y="76" fontSize="11" fontWeight="700" fill="#1E40AF" textAnchor="middle">Book</text>
        <rect x="78" y="92" width="204" height="16" rx="3" fill="#E2E8F0" stroke="#475569" strokeWidth="1.8" />
        <text x="180" y="104" fontSize="9" fontWeight="700" fill="#334155" textAnchor="middle">Table Surface</text>

        {/* Contact pair: N_table_on_book and N_book_on_table */}
        <SvgArrow x1={156} y1={56} x2={156} y2={22} color="#059669" strokeWidth={2.4} id="nari-nb" />
        <SvgArrow x1={204} y1={108} x2={204} y2={144} color="#059669" strokeWidth={2.4} id="nari-nt" />
        <text x="148" y="34" fontSize="9" fontWeight="700" fill="#059669" textAnchor="end">N (Table→Book)</text>
        <text x="212" y="138" fontSize="9" fontWeight="700" fill="#059669" textAnchor="start">N' (Book→Table)</text>

        {/* Gravity pair */}
        <ellipse cx="180" cy="176" rx="68" ry="18" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.5" />
        <text x="180" y="180" fontSize="10" fontWeight="700" fill="#92400E" textAnchor="middle">Earth</text>
        <SvgArrow x1={156} y1={88} x2={156} y2={146} color="#DC2626" strokeWidth={2.2} id="nari-gb" />
        <SvgArrow x1={180} y1={158} x2={180} y2={126} color="#DC2626" strokeWidth={2.2} id="nari-ge" />
        <text x="148" y="138" fontSize="9" fontWeight="700" fill="#DC2626" textAnchor="end">W (Earth→Book)</text>
        <text x="256" y="180" fontSize="9" fontWeight="700" fill="#DC2626">W' (Book→Earth)</text>
      </>
    );
  }

  if (kind === 'newton-fundamental-forces') {
    return (
      <>
        {/* 4 compact cards illustrating gravity, normal, tension, friction */}
        <rect x="20" y="24" width="152" height="74" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
        <text x="30" y="42" fontSize="10" fontWeight="700" fill="#0F172A">Gravity &amp; Normal</text>
        <rect x="76" y="54" width="40" height="24" rx="3" fill="#DBEAFE" stroke="#2563EB" />
        <SvgArrow x1={96} y1={54} x2={96} y2={30} color="#059669" strokeWidth={2} id="nff-n" />
        <SvgArrow x1={96} y1={78} x2={96} y2={94} color="#DC2626" strokeWidth={2} id="nff-w" />
        <text x="104" y="44" fontSize="9" fontWeight="700" fill="#059669">N</text>
        <text x="104" y="92" fontSize="9" fontWeight="700" fill="#DC2626">mg</text>

        <rect x="188" y="24" width="152" height="74" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
        <text x="198" y="42" fontSize="10" fontWeight="700" fill="#0F172A">Rope Tension T</text>
        <line x1="264" y1="48" x2="264" y2="70" stroke="#475569" strokeWidth="2" />
        <rect x="248" y="70" width="32" height="20" rx="3" fill="#FEF3C7" stroke="#D97706" />
        <SvgArrow x1={264} y1={70} x2={264} y2={48} color="#2563EB" strokeWidth={2.2} id="nff-t" />
        <text x="272" y="60" fontSize="9" fontWeight="700" fill="#2563EB">T</text>

        <rect x="20" y="110" width="152" height="76" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
        <text x="30" y="128" fontSize="10" fontWeight="700" fill="#0F172A">Friction (f ≤ μ_s N)</text>
        <line x1="34" y1="168" x2="158" y2="168" stroke="#64748B" strokeWidth="2" />
        <rect x="74" y="142" width="42" height="26" rx="3" fill="#E0E7FF" stroke="#4F46E5" />
        <SvgArrow x1={116} y1={155} x2={154} y2={155} color="#2563EB" strokeWidth={2} id="nff-pull" />
        <SvgArrow x1={74} y1={164} x2={38} y2={164} color="#DC2626" strokeWidth={2.2} id="nff-fr" />
        <text x="52" y="156" fontSize="9" fontWeight="700" fill="#DC2626">f_s, f_k</text>

        <rect x="188" y="110" width="152" height="76" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
        <text x="198" y="128" fontSize="10" fontWeight="700" fill="#0F172A">Elastic Spring (−kx)</text>
        <line x1="202" y1="138" x2="202" y2="176" stroke="#334155" strokeWidth="3" />
        <path d="M 202 157 L 214 149 L 222 165 L 230 149 L 238 165 L 246 157 L 260 157" fill="none" stroke="#475569" strokeWidth="1.8" />
        <rect x="260" y="143" width="34" height="28" rx="3" fill="#DCFCE7" stroke="#059669" />
        <SvgArrow x1={260} y1={157} x2={224} y2={157} color="#059669" strokeWidth={2.2} id="nff-sp" />
        <text x="298" y="162" fontSize="9" fontWeight="700" fill="#059669">F_s = −kx</text>
      </>
    );
  }

  if (kind === 'newton-free-body-diagram') {
    return (
      <>
        {/* Physical setup on left */}
        <text x="86" y="28" fontSize="10" fontWeight="700" fill="#475569" textAnchor="middle">Physical Scene</text>
        <line x1="22" y1="154" x2="156" y2="154" stroke="#334155" strokeWidth="2.5" />
        <rect x="58" y="114" width="52" height="40" rx="4" fill="#E2E8F0" stroke="#475569" strokeWidth="1.8" />
        <line x1="110" y1="128" x2="150" y2="108" stroke="#2563EB" strokeWidth="2" />
        <text x="84" y="138" fontSize="11" fontWeight="700" fill="#0F172A" textAnchor="middle">m</text>

        {/* Isolated FBD on right */}
        <rect x="176" y="20" width="164" height="168" rx="8" fill="#FFFFFF" stroke="#2563EB" strokeWidth="1.6" strokeDasharray="5 3" />
        <text x="258" y="38" fontSize="10" fontWeight="700" fill="#1D4ED8" textAnchor="middle">Isolated FBD of m</text>
        <circle cx="256" cy="112" r="6" fill="#0F172A" />
        <SvgArrow x1={256} y1={112} x2={256} y2={54} color="#059669" strokeWidth={2.5} id="nfbd-n" />
        <SvgArrow x1={256} y1={112} x2={256} y2={168} color="#0F172A" strokeWidth={2.5} id="nfbd-mg" />
        <SvgArrow x1={256} y1={112} x2={316} y2={84} color="#2563EB" strokeWidth={2.5} id="nfbd-t" />
        <SvgArrow x1={256} y1={112} x2={198} y2={112} color="#DC2626" strokeWidth={2.5} id="nfbd-f" />
        <text x="264" y="62" fontSize="10" fontWeight="700" fill="#059669">N</text>
        <text x="264" y="168" fontSize="10" fontWeight="700" fill="#0F172A">mg</text>
        <text x="312" y="78" fontSize="10" fontWeight="700" fill="#2563EB">T</text>
        <text x="192" y="104" fontSize="10" fontWeight="700" fill="#DC2626">f_k</text>
      </>
    );
  }

  if (kind === 'newton-multiple-force-system') {
    return (
      <>
        <line x1="24" y1="142" x2={w - 24} y2="142" stroke="#64748B" strokeWidth="2.5" />
        {/* Trailing block m1 */}
        <rect x="64" y="102" width="46" height="40" rx="4" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2" />
        <text x="87" y="126" fontSize="11" fontWeight="700" fill="#1E40AF" textAnchor="middle">m₁</text>
        {/* Connecting taut rope */}
        <line x1="110" y1="122" x2="188" y2="122" stroke="#334155" strokeWidth="2.4" />
        <SvgArrow x1={110} y1={112} x2={146} y2={112} color="#059669" strokeWidth={2.2} id="nmfs-t1" />
        <SvgArrow x1={188} y1={112} x2={152} y2={112} color="#059669" strokeWidth={2.2} id="nmfs-t2" />
        <text x="128" y="102" fontSize="10" fontWeight="700" fill="#059669" textAnchor="middle">T</text>
        <text x="170" y="102" fontSize="10" fontWeight="700" fill="#059669" textAnchor="middle">−T</text>

        {/* Lead block m2 */}
        <rect x="188" y="96" width="54" height="46" rx="4" fill="#FEE2E2" stroke="#DC2626" strokeWidth="2" />
        <text x="215" y="123" fontSize="11" fontWeight="700" fill="#991B1B" textAnchor="middle">m₂</text>
        <SvgArrow x1={242} y1={119} x2={322} y2={119} color="#DC2626" strokeWidth={3} id="nmfs-f" />
        <text x="284" y="108" fontSize="11" fontWeight="700" fill="#DC2626" textAnchor="middle">F_drive</text>

        <text x={w / 2} y="42" fontSize="11" fontWeight="700" fill="#0F172A" textAnchor="middle">Shared Acceleration: a = F_net / (m₁ + m₂)</text>
        <text x={w / 2} y="174" fontSize="10" fontWeight="600" fill="#475569" textAnchor="middle">Internal tension T cancels in system FBD, solved via m₁ FBD</text>
      </>
    );
  }

  // newton-applications-incline
  return (
    <>
      <polygon points="48,168 308,168 308,68" fill="#F1F5F9" stroke="#64748B" strokeWidth="1.8" />
      <rect
        x="162"
        y="76"
        width="44"
        height="28"
        rx="3"
        fill="#DBEAFE"
        stroke="#2563EB"
        strokeWidth="1.8"
        transform="rotate(-21 184 90)"
      />
      {/* Normal N, gravity mg, kinetic friction f_k */}
      <SvgArrow x1={184} y1={90} x2={160} y2={34} color="#059669" strokeWidth={2.5} id="nai-n" />
      <SvgArrow x1={184} y1={90} x2={184} y2={162} color="#0F172A" strokeWidth={2.5} id="nai-mg" />
      <SvgArrow x1={184} y1={90} x2={236} y2={70} color="#D97706" strokeWidth={2.5} id="nai-fk" />
      <SvgArrow x1={184} y1={90} x2={126} y2={112} color="#DC2626" strokeWidth={2.4} dashed id="nai-par" />
      <text x="150" y="34" fontSize="10" fontWeight="700" fill="#059669" textAnchor="end">N = mg cos θ</text>
      <text x="192" y="158" fontSize="10" fontWeight="700" fill="#0F172A">mg</text>
      <text x="242" y="68" fontSize="10" fontWeight="700" fill="#D97706">f_k = μ_k N</text>
      <text x="86" y="106" fontSize="10" fontWeight="700" fill="#DC2626">mg sin θ</text>
      <text x="84" y="160" fontSize="10" fill="#334155">θ</text>
    </>
  );
}

function CircularMotionTopicSvgContent({ kind, w, h }: { kind: TopicDiagramSpec['kind']; w: number; h: number }) {
  const cx = 175;
  const cy = 108;

  if (kind === 'central-orbits-scattering') {
    return (
      <>
        <circle cx={140} cy={cy} r="6" fill="#DC2626" />
        <ellipse cx={155} cy={cy} rx="64" ry="44" fill="none" stroke="#2563EB" strokeWidth="2" />
        <path d="M 38 42 Q 195 104 38 172" fill="none" stroke="#D97706" strokeWidth="2.4" />
        <SvgArrow x1={182} y1={72} x2={208} y2={58} color="#DC2626" strokeWidth={2.2} id="cm-f-rep" />
        <text x="148" y="60" fontSize="10" fontWeight="700" fill="#2563EB">Bound Ellipse (e &lt; 1)</text>
        <text x="210" y="54" fontSize="10" fontWeight="700" fill="#DC2626">F_r = m a_r</text>
        <text x="28" y="34" fontSize="10" fontWeight="700" fill="#D97706">Rutherford Hyperbola (e &gt; 1)</text>
      </>
    );
  }

  if (kind === 'polar-unit-vectors') {
    const r = 64;
    const px = cx + r * Math.cos(Math.PI / 4);
    const py = cy - r * Math.sin(Math.PI / 4);
    return (
      <>
        <line x1="50" y1={cy} x2={w - 40} y2={cy} stroke="#CBD5E1" strokeWidth="1.2" />
        <line x1={cx} y1="18" x2={cx} y2={h - 18} stroke="#CBD5E1" strokeWidth="1.2" />
        <circle cx={cx} cy={cy} r={r} fill="none" stroke="#94A3B8" strokeWidth="1.8" strokeDasharray="4 4" />
        <line x1={cx} y1={cy} x2={px} y2={py} stroke="#64748B" strokeWidth="1.6" />
        <circle cx={px} cy={py} r="5" fill="#0F172A" />
        <SvgArrow x1={px} y1={py} x2={px + 34} y2={py - 34} color="#0284C7" strokeWidth={2.6} id="puv-r" />
        <SvgArrow x1={px} y1={py} x2={px - 34} y2={py - 34} color="#059669" strokeWidth={2.6} id="puv-th" />
        <text x={px + 38} y={py - 32} fontSize="11" fontWeight="700" fill="#0284C7">r̂</text>
        <text x={px - 48} y={py - 34} fontSize="11" fontWeight="700" fill="#059669">θ̂</text>
        <text x={cx + 22} y={cy - 8} fontSize="10" fill="#475569">θ</text>
      </>
    );
  }

  if (kind === 'chord-velocity-limit') {
    const r = 74;
    const p1x = cx + r * Math.cos(0.25);
    const p1y = cy - r * Math.sin(0.25);
    const p2x = cx + r * Math.cos(1.05);
    const p2y = cy - r * Math.sin(1.05);
    return (
      <>
        <path d={`M ${cx + r} ${cy} A ${r} ${r} 0 0 0 ${cx - 10} ${cy - r}`} fill="none" stroke="#94A3B8" strokeWidth="1.8" strokeDasharray="4 4" />
        <line x1={cx} y1={cy} x2={p1x} y2={p1y} stroke="#2563EB" strokeWidth="2" />
        <line x1={cx} y1={cy} x2={p2x} y2={p2y} stroke="#2563EB" strokeWidth="2" />
        <SvgArrow x1={p1x} y1={p1y} x2={p2x} y2={p2y} color="#DC2626" strokeWidth={2.6} id="cvl-dr" />
        <text x={cx + 26} y={cy - 18} fontSize="10" fontWeight="600" fill="#334155">Δθ</text>
        <text x={(p1x + p2x) / 2 + 8} y={(p1y + p2y) / 2 - 4} fontSize="10" fontWeight="700" fill="#DC2626">|Δr| = 2R sin(Δθ/2)</text>
        <text x={cx + 38} y={cy + 14} fontSize="10" fill="#2563EB">R</text>
      </>
    );
  }

  if (kind === 'circular-radial-tangential' || kind === 'example-circular-kinematics') {
    const r = 64;
    const px = cx + r * Math.cos(Math.PI / 5);
    const py = cy - r * Math.sin(Math.PI / 5);
    return (
      <>
        <circle cx={cx} cy={cy} r={r} fill="none" stroke="#94A3B8" strokeWidth="1.8" strokeDasharray="4 4" />
        <line x1={cx} y1={cy} x2={px} y2={py} stroke="#CBD5E1" strokeWidth="1.5" />
        <circle cx={px} cy={py} r="5" fill="#0F172A" />
        <SvgArrow x1={px} y1={py} x2={px - 46} y2={py + 34} color="#DC2626" strokeWidth={2.5} id="crt-ar" />
        <SvgArrow x1={px} y1={py} x2={px - 26} y2={py - 36} color="#D97706" strokeWidth={2.5} id="crt-at" />
        <SvgArrow x1={px} y1={py} x2={px - 72} y2={py - 2} color="#4F46E5" strokeWidth={2.8} id="crt-a" />
        <text x={px - 66} y={py + 46} fontSize="10" fontWeight="700" fill="#DC2626">a_r = −Rω²</text>
        <text x={px - 18} y={py - 40} fontSize="10" fontWeight="700" fill="#D97706">a_θ = Rα</text>
        <text x={px - 96} y={py - 8} fontSize="10" fontWeight="700" fill="#4F46E5">a</text>
      </>
    );
  }

  if (kind === 'ucm-period-frequency') {
    return (
      <>
        <circle cx={cx} cy={cy} r="62" fill="none" stroke="#2563EB" strokeWidth="2.5" />
        <circle cx={cx} cy={cy} r="3.5" fill="#475569" />
        <line x1={cx} y1={cy} x2={cx + 62} y2={cy} stroke="#64748B" strokeWidth="1.5" />
        <circle cx={cx + 62} cy={cy} r="5.5" fill="#059669" />
        <SvgArrow x1={cx + 62} y1={cy} x2={cx + 62} y2={cy - 48} color="#059669" strokeWidth={2.5} id="upf-v" />
        <text x={cx + 16} y={cy + 14} fontSize="10" fill="#334155">R</text>
        <text x={cx + 70} y={cy - 32} fontSize="10" fontWeight="700" fill="#059669">v = 2πR / T</text>
        <text x="36" y="34" fontSize="10" fontWeight="700" fill="#2563EB">T = 1/f = 2π/ω</text>
      </>
    );
  }

  if (kind === 'geom-radial-accel') {
    return (
      <>
        <text x="34" y="30" fontSize="10" fontWeight="700" fill="#2563EB">Position Triangle</text>
        <line x1="56" y1="150" x2="128" y2="122" stroke="#2563EB" strokeWidth="2" />
        <line x1="56" y1="150" x2="112" y2="76" stroke="#2563EB" strokeWidth="2" />
        <SvgArrow x1={128} y1={122} x2={112} y2={76} color="#0F172A" strokeWidth={2.2} id="gra-dr" />
        <text x="128" y="102" fontSize="10" fontWeight="700" fill="#0F172A">Δr</text>

        <text x="206" y="30" fontSize="10" fontWeight="700" fill="#059669">Velocity Triangle</text>
        <SvgArrow x1={226} y1={142} x2={264} y2={72} color="#059669" strokeWidth={2.2} id="gra-v1" />
        <SvgArrow x1={226} y1={142} x2={210} y2={74} color="#0284C7" strokeWidth={2.2} id="gra-v2" />
        <SvgArrow x1={264} y1={72} x2={210} y2={74} color="#DC2626" strokeWidth={2.6} id="gra-dv" />
        <text x="220" y="62" fontSize="10" fontWeight="700" fill="#DC2626">Δv → −r̂</text>
      </>
    );
  }

  if (kind === 'angular-velocity-rhr' || kind === 'example-angular-velocity' || kind === 'angular-accel-vector') {
    const isAccel = kind === 'angular-accel-vector';
    return (
      <>
        <ellipse cx={cx} cy="134" rx="88" ry="30" fill="#EFF6FF" stroke="#93C5FD" strokeWidth="1.8" />
        <line x1={cx} y1="172" x2={cx} y2="28" stroke="#94A3B8" strokeWidth="1.5" />
        <SvgArrow x1={cx} y1={134} x2={cx} y2={42} color="#7C3AED" strokeWidth={3} id="rhr-w" />
        {isAccel && <SvgArrow x1={cx + 12} y1={134} x2={cx + 12} y2={76} color="#D97706" strokeWidth={2.5} id="rhr-a" />}
        <SvgArrow x1={cx} y1={134} x2={cx + 68} y2={146} color="#2563EB" strokeWidth={2.4} id="rhr-r" />
        <SvgArrow x1={cx + 68} y1={146} x2={cx + 96} y2={122} color="#059669" strokeWidth={2.5} id="rhr-v" />
        <text x={cx + 18} y="54" fontSize="11" fontWeight="700" fill="#7C3AED">ω (+k̂)</text>
        {isAccel && <text x={cx + 22} y="82" fontSize="10" fontWeight="700" fill="#D97706">α</text>}
        <text x={cx + 36} y="156" fontSize="10" fontWeight="700" fill="#2563EB">r</text>
        <text x={cx + 98} y="120" fontSize="10" fontWeight="700" fill="#059669">v = ω × r</text>
      </>
    );
  }

  if (kind === 'example-angular-integration') {
    return (
      <>
        <rect x="34" y="42" width="136" height="128" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
        <polygon points="46,66 132,126 46,126" fill="#FEE2E2" />
        <line x1="46" y1="66" x2="156" y2="142" stroke="#DC2626" strokeWidth="2.5" />
        <text x="44" y="58" fontSize="10" fontWeight="700" fill="#DC2626">α(t): Area = Δω</text>

        <rect x="190" y="42" width="136" height="128" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
        <path d="M 202 150 Q 256 76 312 104 L 312 150 Z" fill="#D1FAE5" />
        <path d="M 202 150 Q 256 76 312 104" fill="none" stroke="#059669" strokeWidth="2.5" />
        <text x="200" y="58" fontSize="10" fontWeight="700" fill="#059669">ω(t): Area = Δθ</text>
      </>
    );
  }

  // polar-noncircular-coriolis & example-spiral-motion
  return (
    <>
      <circle cx="150" cy="116" r="4" fill="#475569" />
      <path
        d="M 158 116 Q 178 96 164 78 Q 140 60 116 84 Q 90 118 128 156 Q 176 184 226 132"
        fill="none"
        stroke="#2563EB"
        strokeWidth="2.4"
      />
      <line x1="150" y1="116" x2="226" y2="132" stroke="#94A3B8" strokeWidth="1.5" />
      <circle cx="226" cy="132" r="5" fill="#0F172A" />
      <SvgArrow x1={226} y1={132} x2={252} y2={92} color="#059669" strokeWidth={2.5} id="sp-v" />
      <SvgArrow x1={226} y1={132} x2={242} y2={76} color="#D97706" strokeWidth={2.6} id="sp-cor" />
      <SvgArrow x1={226} y1={132} x2={174} y2={121} color="#DC2626" strokeWidth={2.4} id="sp-cent" />
      <text x="256" y="96" fontSize="10" fontWeight="700" fill="#059669">v = ṙ r̂ + rθ̇ θ̂</text>
      <text x="204" y="68" fontSize="10" fontWeight="700" fill="#D97706">2 ṙ θ̇ θ̂ (Coriolis)</text>
      <text x="150" y="142" fontSize="10" fontWeight="700" fill="#DC2626">−rθ̇² r̂</text>
    </>
  );
}

function KinematicsTopicSvgContent({ kind, w, h }: { kind: TopicDiagramSpec['kind']; w: number; h: number }) {
  const gx0 = 46;
  const gx1 = w - 24;
  const gy0 = 26;
  const gy1 = h - 30;

  if (kind === 'kinematics-intro') {
    return (
      <>
        <line x1="28" y1="42" x2={w - 28} y2="42" stroke="#64748B" strokeWidth="1.5" />
        <circle cx="160" cy="42" r="3.5" fill="#475569" />
        <text x="155" y="57" fontSize="10" fill="#64748B">0</text>
        <circle cx="240" cy="42" r="6" fill="#2563EB" />
        <SvgArrow x1={240} y1={42} x2={290} y2={42} color="#059669" strokeWidth={2.5} id="ki-v" />
        <text x="275" y="33" fontSize="10" fontWeight="700" fill="#059669">v(t)</text>
        <text x="233" y="28" fontSize="10" fontWeight="700" fill="#2563EB">x(t)</text>

        {/* Three stacked mini graphs x(t), v(t), a(t) */}
        <rect x="28" y="72" width="92" height="112" rx="5" fill="#F8FAFC" stroke="#CBD5E1" />
        <path d="M 38 164 Q 74 150 110 88" fill="none" stroke="#2563EB" strokeWidth="2.5" />
        <text x="36" y="88" fontSize="10" fontWeight="700" fill="#2563EB">x(t)</text>
        <text x="48" y="177" fontSize="9" fill="#64748B">slope = v</text>

        <rect x="134" y="72" width="92" height="112" rx="5" fill="#F8FAFC" stroke="#CBD5E1" />
        <line x1="144" y1="158" x2="216" y2="92" stroke="#059669" strokeWidth="2.5" />
        <text x="142" y="88" fontSize="10" fontWeight="700" fill="#059669">v(t)</text>
        <text x="148" y="177" fontSize="9" fill="#64748B">slope = a</text>

        <rect x="240" y="72" width="92" height="112" rx="5" fill="#F8FAFC" stroke="#CBD5E1" />
        <line x1="250" y1="114" x2="322" y2="114" stroke="#DC2626" strokeWidth="2.5" />
        <text x="248" y="88" fontSize="10" fontWeight="700" fill="#DC2626">a(t)</text>
        <text x="252" y="177" fontSize="9" fill="#64748B">area = Δv</text>
      </>
    );
  }

  if (kind === 'position-axis') {
    const ay = 108;
    const ox = 165;
    return (
      <>
        <SvgArrow x1={26} y1={ay} x2={w - 22} y2={ay} color="#475569" strokeWidth={2} id="pos-axis" />
        <text x={w - 28} y={ay - 10} fontSize="11" fontWeight="700" fill="#334155">+x (m)</text>
        {[-4, -3, -2, -1, 0, 1, 2, 3, 4, 5].map((tick) => {
          const tx = ox + tick * 28;
          return (
            <g key={tick}>
              <line x1={tx} y1={ay - 6} x2={tx} y2={ay + 6} stroke="#64748B" strokeWidth={tick === 0 ? 2 : 1.2} />
              <text x={tx - 4} y={ay + 20} fontSize="10" fill="#475569">{tick}</text>
            </g>
          );
        })}
        <text x={ox - 4} y={ay - 12} fontSize="10" fontWeight="700" fill="#0F172A">O</text>
        <circle cx={ox - 3 * 28} cy={ay} r="5.5" fill="#D97706" />
        <text x={ox - 3 * 28 - 22} y={ay - 14} fontSize="11" fontWeight="700" fill="#B45309">x₁ = −3 m</text>
        <circle cx={ox + 5 * 28} cy={ay} r="5.5" fill="#2563EB" />
        <text x={ox + 5 * 28 - 24} y={ay - 14} fontSize="11" fontWeight="700" fill="#1D4ED8">x₂ = +5 m</text>
      </>
    );
  }

  if (kind === 'time-interval') {
    const ty = 122;
    return (
      <>
        <SvgArrow x1={30} y1={ty} x2={w - 22} y2={ty} color="#475569" strokeWidth={2} id="ti-axis" />
        <text x={w - 28} y={ty + 18} fontSize="11" fontWeight="700" fill="#334155">t (s)</text>
        <rect x="96" y="64" width="164" height={ty - 64} fill="#DBEAFE" fillOpacity="0.65" />
        <line x1="96" y1="54" x2="96" y2={ty + 8} stroke="#2563EB" strokeWidth="2" strokeDasharray="4 3" />
        <line x1="260" y1="54" x2="260" y2={ty + 8} stroke="#2563EB" strokeWidth="2" strokeDasharray="4 3" />
        <circle cx="96" cy={ty} r="4.5" fill="#1D4ED8" />
        <circle cx="260" cy={ty} r="4.5" fill="#1D4ED8" />
        <text x="90" y={ty + 22} fontSize="11" fontWeight="700" fill="#1D4ED8">t₁</text>
        <text x="254" y={ty + 22} fontSize="11" fontWeight="700" fill="#1D4ED8">t₂</text>
        <SvgArrow x1={102} y1={84} x2={254} y2={84} color="#1D4ED8" strokeWidth={2} id="ti-span" />
        <text x="148" y="76" fontSize="12" fontWeight="700" fill="#1E40AF">Δt = t₂ − t₁</text>
      </>
    );
  }

  if (kind === 'displacement-1d') {
    const axY = 142;
    return (
      <>
        <SvgArrow x1={26} y1={axY} x2={w - 22} y2={axY} color="#64748B" strokeWidth={1.8} id="d1-axis" />
        <text x={w - 26} y={axY + 16} fontSize="11" fill="#475569">x</text>
        {/* Out-and-back dashed path */}
        <path
          d="M 76 112 L 296 112 C 314 112 314 82 296 82 L 204 82"
          fill="none"
          stroke="#64748B"
          strokeWidth="2.2"
          strokeDasharray="6 4"
        />
        <text x="150" y="72" fontSize="10" fontWeight="600" fill="#475569">Total distance d (path length)</text>
        {/* Direct displacement */}
        <circle cx="76" cy={axY} r="4.5" fill="#0F172A" />
        <circle cx="204" cy={axY} r="4.5" fill="#2563EB" />
        <SvgArrow x1={76} y1={axY} x2={198} y2={axY} color="#DC2626" strokeWidth={3} id="d1-dx" />
        <text x="70" y={axY + 18} fontSize="11" fontWeight="700" fill="#0F172A">x₁</text>
        <text x="198" y={axY + 18} fontSize="11" fontWeight="700" fill="#2563EB">x₂</text>
        <text x="116" y={axY - 10} fontSize="11" fontWeight="700" fill="#DC2626">Δx = x₂ − x₁</text>
      </>
    );
  }

  if (kind === 'avg-velocity-secant' || kind === 'avg-acceleration-secant') {
    const isVel = kind === 'avg-velocity-secant';
    const p1 = { x: 96, y: 150 };
    const p2 = { x: 274, y: 54 };
    return (
      <>
        <line x1={gx0} y1={gy1} x2={gx1} y2={gy1} stroke="#94A3B8" strokeWidth="1.5" />
        <line x1={gx0} y1={gy0} x2={gx0} y2={gy1} stroke="#94A3B8" strokeWidth="1.5" />
        <text x={gx1 - 6} y={gy1 + 14} fontSize="11" fill="#475569">t</text>
        <text x={gx0 - 18} y={gy0 + 8} fontSize="11" fontWeight="700" fill="#0F172A">{isVel ? 'x' : 'v'}</text>
        <path
          d={`M ${gx0 + 12} ${gy1 - 12} Q 185 148 310 38`}
          fill="none"
          stroke={isVel ? '#2563EB' : '#059669'}
          strokeWidth="2.5"
        />
        {/* Secant & rise/run triangle */}
        <line x1={p1.x} y1={p1.y} x2={p2.x} y2={p1.y} stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="4 4" />
        <line x1={p2.x} y1={p1.y} x2={p2.x} y2={p2.y} stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="4 4" />
        <line x1={p1.x - 16} y1={p1.y + 9} x2={p2.x + 18} y2={p2.y - 10} stroke="#DC2626" strokeWidth="2.5" />
        <circle cx={p1.x} cy={p1.y} r="4.5" fill="#DC2626" />
        <circle cx={p2.x} cy={p2.y} r="4.5" fill="#DC2626" />
        <text x="176" y={p1.y + 14} fontSize="10" fontWeight="600" fill="#475569">Δt</text>
        <text x={p2.x + 6} y="106" fontSize="10" fontWeight="600" fill="#DC2626">{isVel ? 'Δx' : 'Δv'}</text>
        <text x="128" y="82" fontSize="11" fontWeight="700" fill="#DC2626">
          {isVel ? 'Secant slope = v_avg' : 'Secant slope = a_avg'}
        </text>
      </>
    );
  }

  if (kind === 'inst-velocity-tangent' || kind === 'inst-acceleration-tangent') {
    const isVel = kind === 'inst-velocity-tangent';
    const px = 178;
    const py = 114;
    return (
      <>
        <line x1={gx0} y1={gy1} x2={gx1} y2={gy1} stroke="#94A3B8" strokeWidth="1.5" />
        <line x1={gx0} y1={gy0} x2={gx0} y2={gy1} stroke="#94A3B8" strokeWidth="1.5" />
        <text x={gx1 - 6} y={gy1 + 14} fontSize="11" fill="#475569">t</text>
        <text x={gx0 - 18} y={gy0 + 8} fontSize="11" fontWeight="700" fill="#0F172A">{isVel ? 'x' : 'v'}</text>
        <path
          d={`M ${gx0 + 12} 166 Q 165 152 308 38`}
          fill="none"
          stroke={isVel ? '#2563EB' : '#059669'}
          strokeWidth="2.5"
        />
        {/* Fading secant */}
        <line x1={px} y1={py} x2={278} y2={58} stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="4 3" />
        <circle cx={278} cy={58} r="3.5" fill="#94A3B8" />
        {/* Tangent line */}
        <line x1="92" y1="164" x2="266" y2="62" stroke="#DC2626" strokeWidth="2.5" />
        <circle cx={px} cy={py} r="5" fill="#DC2626" />
        <text x="190" y="132" fontSize="10" fontWeight="600" fill="#64748B">Δt → 0</text>
        <text x="108" y="88" fontSize="11" fontWeight="700" fill="#DC2626">
          {isVel ? 'Tangent slope = dx/dt' : 'Tangent slope = dv/dt'}
        </text>
      </>
    );
  }

  if (kind === 'constant-accel-trio') {
    return (
      <>
        <rect x="24" y="34" width="96" height="138" rx="5" fill="#F8FAFC" stroke="#CBD5E1" />
        <line x1="34" y1="138" x2="110" y2="138" stroke="#94A3B8" />
        <line x1="34" y1="80" x2="110" y2="80" stroke="#DC2626" strokeWidth="2.5" />
        <text x="34" y="52" fontSize="10" fontWeight="700" fill="#DC2626">a(t) = const</text>

        <rect x="132" y="34" width="96" height="138" rx="5" fill="#F8FAFC" stroke="#CBD5E1" />
        <line x1="142" y1="138" x2="218" y2="138" stroke="#94A3B8" />
        <line x1="142" y1="134" x2="218" y2="64" stroke="#059669" strokeWidth="2.5" />
        <text x="142" y="52" fontSize="10" fontWeight="700" fill="#059669">v(t) = v₀ + at</text>

        <rect x="240" y="34" width="96" height="138" rx="5" fill="#F8FAFC" stroke="#CBD5E1" />
        <line x1="250" y1="138" x2="326" y2="138" stroke="#94A3B8" />
        <path d="M 250 138 Q 288 134 326 60" fill="none" stroke="#2563EB" strokeWidth="2.5" />
        <text x="248" y="52" fontSize="10" fontWeight="700" fill="#2563EB">x(t) = parabola</text>
      </>
    );
  }

  if (kind === 'area-at-graph') {
    return (
      <>
        <line x1={gx0} y1={gy1} x2={gx1} y2={gy1} stroke="#94A3B8" strokeWidth="1.5" />
        <line x1={gx0} y1={gy0} x2={gx0} y2={gy1} stroke="#94A3B8" strokeWidth="1.5" />
        <rect x="96" y="76" width="176" height={gy1 - 76} fill="#FEE2E2" fillOpacity="0.8" />
        <line x1={gx0} y1="76" x2={gx1 - 14} y2="76" stroke="#DC2626" strokeWidth="2.5" />
        <line x1="96" y1="76" x2="96" y2={gy1} stroke="#DC2626" strokeWidth="1.5" strokeDasharray="4 3" />
        <line x1="272" y1="76" x2="272" y2={gy1} stroke="#DC2626" strokeWidth="1.5" strokeDasharray="4 3" />
        <text x={gx0 - 20} y={gy0 + 10} fontSize="11" fontWeight="700" fill="#DC2626">a</text>
        <text x={gx1 - 6} y={gy1 + 14} fontSize="11" fill="#475569">t</text>
        <text x="90" y={gy1 + 15} fontSize="10" fill="#334155">t₁</text>
        <text x="266" y={gy1 + 15} fontSize="10" fill="#334155">t₂</text>
        <text x="128" y="132" fontSize="12" fontWeight="700" fill="#991B1B">Area = a Δt = Δv</text>
      </>
    );
  }

  if (kind === 'area-vt-graph') {
    const base = gy1;
    const v0y = 126;
    const vfy = 52;
    return (
      <>
        <line x1={gx0} y1={base} x2={gx1} y2={base} stroke="#94A3B8" strokeWidth="1.5" />
        <line x1={gx0} y1={gy0} x2={gx0} y2={base} stroke="#94A3B8" strokeWidth="1.5" />
        {/* Lower rectangle v0*t */}
        <rect x={gx0} y={v0y} width="228" height={base - v0y} fill="#DBEAFE" fillOpacity="0.85" />
        {/* Upper triangle 1/2 a t^2 */}
        <polygon points={`${gx0},${v0y} ${gx0 + 228},${v0y} ${gx0 + 228},${vfy}`} fill="#D1FAE5" fillOpacity="0.9" />
        <line x1={gx0} y1={v0y} x2={gx0 + 228} y2={v0y} stroke="#2563EB" strokeWidth="1.2" strokeDasharray="4 3" />
        <line x1={gx0} y1={v0y} x2={gx0 + 228} y2={vfy} stroke="#059669" strokeWidth="2.8" />
        <line x1={gx0 + 228} y1={vfy} x2={gx0 + 228} y2={base} stroke="#475569" strokeWidth="1.5" strokeDasharray="4 3" />
        <text x={gx0 - 20} y={gy0 + 8} fontSize="11" fontWeight="700" fill="#059669">v</text>
        <text x={gx0 - 20} y={v0y + 4} fontSize="10" fill="#1D4ED8">v₀</text>
        <text x="126" y="156" fontSize="11" fontWeight="700" fill="#1E40AF">Rectangle: v₀t</text>
        <text x="180" y="106" fontSize="11" fontWeight="700" fill="#047857">Triangle: ½at²</text>
      </>
    );
  }

  if (kind === 'indefinite-integral-antiderivative') {
    return (
      <>
        <line x1={gx0} y1={gy1} x2={gx1} y2={gy1} stroke="#94A3B8" strokeWidth="1.5" />
        <line x1={gx0} y1={gy0} x2={gx0} y2={gy1} stroke="#94A3B8" strokeWidth="1.5" />
        <text x={gx0 - 24} y={gy0 + 8} fontSize="11" fontWeight="700" fill="#0F172A">v(t)</text>
        <text x={gx1 - 6} y={gy1 + 14} fontSize="11" fill="#475569">t</text>
        <path d={`M ${gx0} 156 Q 170 144 306 94`} fill="none" stroke="#94A3B8" strokeWidth="2" />
        <path d={`M ${gx0} 122 Q 170 110 306 60`} fill="none" stroke="#2563EB" strokeWidth="2.8" />
        <path d={`M ${gx0} 88 Q 170 76 306 26`} fill="none" stroke="#94A3B8" strokeWidth="2" />
        <text x="242" y="128" fontSize="10" fill="#64748B">C₁ = 0</text>
        <text x="234" y="88" fontSize="11" fontWeight="700" fill="#1D4ED8">C₂ = v₀</text>
        <text x="242" y="50" fontSize="10" fill="#64748B">C₃</text>
        <text x="64" y="42" fontSize="11" fontWeight="600" fill="#334155">Same slope a(t), shifted by C</text>
      </>
    );
  }

  if (kind === 'area-function-ftc') {
    return (
      <>
        <line x1={gx0} y1={gy1} x2={gx1} y2={gy1} stroke="#94A3B8" strokeWidth="1.5" />
        <line x1={gx0} y1={gy0} x2={gx0} y2={gy1} stroke="#94A3B8" strokeWidth="1.5" />
        <path
          d={`M 78 ${gy1} L 78 134 Q 155 110 232 76 L 232 ${gy1} Z`}
          fill="#DBEAFE"
          fillOpacity="0.8"
        />
        {/* Thin strip dt */}
        <rect x="232" y="72" width="16" height={gy1 - 72} fill="#FDE68A" stroke="#D97706" strokeWidth="1.2" />
        <path d="M 56 140 Q 160 110 310 46" fill="none" stroke="#2563EB" strokeWidth="2.5" />
        <text x="72" y={gy1 + 15} fontSize="10" fill="#334155">t₀</text>
        <text x="228" y={gy1 + 15} fontSize="10" fontWeight="700" fill="#1D4ED8">t</text>
        <text x="246" y={gy1 + 15} fontSize="10" fontWeight="700" fill="#B45309">t+dt</text>
        <text x="128" y="152" fontSize="11" fontWeight="700" fill="#1E40AF">F(t)</text>
        <text x="252" y="114" fontSize="10" fontWeight="700" fill="#B45309">dF ≈ f(t)dt</text>
      </>
    );
  }

  if (kind === 'definite-integral-accel') {
    const bars = [
      { x: 76, w: 36, h: 42 },
      { x: 112, w: 36, h: 56 },
      { x: 148, w: 36, h: 74 },
      { x: 184, w: 36, h: 94 },
      { x: 220, w: 36, h: 114 },
      { x: 256, w: 36, h: 132 },
    ];
    return (
      <>
        <line x1={gx0} y1={gy1} x2={gx1} y2={gy1} stroke="#94A3B8" strokeWidth="1.5" />
        <line x1={gx0} y1={gy0} x2={gx0} y2={gy1} stroke="#94A3B8" strokeWidth="1.5" />
        {bars.map((b, i) => (
          <rect
            key={i}
            x={b.x}
            y={gy1 - b.h}
            width={b.w}
            height={b.h}
            fill="#FEE2E2"
            stroke="#EF4444"
            strokeWidth="1"
          />
        ))}
        <path d="M 60 152 Q 178 118 308 42" fill="none" stroke="#B91C1C" strokeWidth="2.5" />
        <text x={gx0 - 24} y={gy0 + 8} fontSize="11" fontWeight="700" fill="#B91C1C">a(t)</text>
        <text x="72" y={gy1 + 15} fontSize="10" fill="#334155">t₁</text>
        <text x="286" y={gy1 + 15} fontSize="10" fill="#334155">t₂</text>
        <text x="86" y="54" fontSize="11" fontWeight="700" fill="#991B1B">Σ a(tᵢ) Δt → ∫ a(t) dt = Δv</text>
      </>
    );
  }

  // definite-integral-velocity
  const zeroY = 110;
  return (
    <>
      <line x1={gx0} y1={zeroY} x2={gx1} y2={zeroY} stroke="#64748B" strokeWidth="1.5" />
      <line x1={gx0} y1={gy0} x2={gx0} y2={gy1} stroke="#94A3B8" strokeWidth="1.5" />
      {/* Positive lobe */}
      <polygon points={`72,${zeroY} 72,54 196,${zeroY}`} fill="#DBEAFE" fillOpacity="0.9" />
      {/* Negative lobe */}
      <polygon points={`196,${zeroY} 288,${zeroY} 288,154`} fill="#FFE4E6" fillOpacity="0.9" />
      <line x1="72" y1="54" x2="288" y2="154" stroke="#0F172A" strokeWidth="2.5" />
      <text x={gx0 - 24} y={gy0 + 8} fontSize="11" fontWeight="700" fill="#0F172A">v(t)</text>
      <text x={gx1 - 6} y={zeroY - 6} fontSize="10" fill="#475569">t</text>
      <text x="96" y="96" fontSize="11" fontWeight="700" fill="#1D4ED8">+Δx₁</text>
      <text x="234" y="132" fontSize="11" fontWeight="700" fill="#BE123C">−Δx₂</text>
      <text x="150" y="42" fontSize="10" fontWeight="600" fill="#334155">Δx = ∫ v(t) dt</text>
    </>
  );
}

function Kinematics2DTopicSvgContent({ kind, w, h }: { kind: TopicDiagramSpec['kind']; w: number; h: number }) {
  const ox = 56;
  const oy = h - 34;

  if (kind === 'kin2d-intro') {
    return (
      <>
        <line x1={ox} y1={oy} x2={w - 24} y2={oy} stroke="#64748B" strokeWidth="1.5" />
        <line x1={ox} y1={24} x2={ox} y2={oy} stroke="#64748B" strokeWidth="1.5" />
        <text x={w - 20} y={oy + 4} fontSize="11" fill="#475569">x</text>
        <text x={ox - 16} y="28" fontSize="11" fill="#475569">y</text>
        <path d={`M ${ox + 16} ${oy - 14} Q 150 40 290 128`} fill="none" stroke="#2563EB" strokeWidth="2.5" />
        {/* Point P and axis shadows */}
        <circle cx="192" cy="79" r="5" fill="#0F172A" />
        <line x1="192" y1="79" x2="192" y2={oy} stroke="#059669" strokeWidth="1.5" strokeDasharray="4 3" />
        <line x1="192" y1="79" x2={ox} y2="79" stroke="#D97706" strokeWidth="1.5" strokeDasharray="4 3" />
        <circle cx="192" cy={oy} r="4" fill="#059669" />
        <circle cx={ox} cy="79" r="4" fill="#D97706" />
        <text x="176" y={oy + 16} fontSize="11" fontWeight="700" fill="#059669">x(t)</text>
        <text x={ox - 30} y="83" fontSize="11" fontWeight="700" fill="#D97706">y(t)</text>
        <text x="198" y="70" fontSize="11" fontWeight="700" fill="#0F172A">r(t)</text>
      </>
    );
  }

  if (kind === 'position-2d') {
    return (
      <>
        <line x1={ox} y1={oy} x2={w - 24} y2={oy} stroke="#94A3B8" strokeWidth="1.5" />
        <line x1={ox} y1={22} x2={ox} y2={oy} stroke="#94A3B8" strokeWidth="1.5" />
        <path d={`M ${ox + 26} ${oy - 16} Q 168 42 296 96`} fill="none" stroke="#94A3B8" strokeWidth="2" strokeDasharray="5 4" />
        <line x1="216" y1="68" x2="216" y2={oy} stroke="#CBD5E1" strokeWidth="1.5" strokeDasharray="4 3" />
        <line x1={ox} y1="68" x2="216" y2="68" stroke="#CBD5E1" strokeWidth="1.5" strokeDasharray="4 3" />
        <SvgArrow x1={ox} y1={oy} x2={212} y2={71} color="#2563EB" strokeWidth={3} id="p2d-r" />
        <circle cx="216" cy="68" r="5" fill="#2563EB" />
        <text x="118" y="114" fontSize="12" fontWeight="700" fill="#2563EB">r(t) = x(t)î + y(t)ĵ</text>
        <text x={ox - 12} y={oy + 14} fontSize="10" fill="#475569">O</text>
        <text x="200" y={oy + 16} fontSize="10" fontWeight="600" fill="#475569">x(t)</text>
        <text x={ox - 28} y="72" fontSize="10" fontWeight="600" fill="#475569">y(t)</text>
      </>
    );
  }

  if (kind === 'displacement-2d' || kind === 'avg-velocity-2d') {
    const p1 = { x: 132, y: 120 };
    const p2 = { x: 268, y: 66 };
    return (
      <>
        <line x1={ox} y1={oy} x2={w - 22} y2={oy} stroke="#94A3B8" strokeWidth="1.5" />
        <line x1={ox} y1={22} x2={ox} y2={oy} stroke="#94A3B8" strokeWidth="1.5" />
        <path d="M 88 152 Q 178 36 302 88" fill="none" stroke="#94A3B8" strokeWidth="2" strokeDasharray="5 4" />
        <SvgArrow x1={ox} y1={oy} x2={p1.x} y2={p1.y} color="#64748B" strokeWidth={2} id="d2d-r1" />
        <SvgArrow x1={ox} y1={oy} x2={p2.x} y2={p2.y} color="#2563EB" strokeWidth={2} id="d2d-r2" />
        <SvgArrow x1={p1.x} y1={p1.y} x2={p2.x} y2={p2.y} color="#DC2626" strokeWidth={3} id="d2d-dr" />
        <circle cx={p1.x} cy={p1.y} r="4" fill="#64748B" />
        <circle cx={p2.x} cy={p2.y} r="4" fill="#2563EB" />
        <text x="86" y="148" fontSize="10" fontWeight="700" fill="#64748B">r₁</text>
        <text x="190" y="128" fontSize="10" fontWeight="700" fill="#2563EB">r₂</text>
        <text x="168" y="84" fontSize="11" fontWeight="700" fill="#DC2626">
          {kind === 'avg-velocity-2d' ? 'v_avg ∥ Δr' : 'Δr = r₂ − r₁'}
        </text>
      </>
    );
  }

  if (kind === 'inst-velocity-2d') {
    const px = 178;
    const py = 74;
    return (
      <>
        <line x1={ox} y1={oy} x2={w - 22} y2={oy} stroke="#94A3B8" strokeWidth="1.5" />
        <line x1={ox} y1={22} x2={ox} y2={oy} stroke="#94A3B8" strokeWidth="1.5" />
        <path d="M 76 158 Q 174 34 302 128" fill="none" stroke="#2563EB" strokeWidth="2.5" />
        <line x1={px} y1={py} x2="262" y2="108" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="4 3" />
        <SvgArrow x1={px} y1={py} x2={260} y2={62} color="#059669" strokeWidth={3} id="iv2d-v" />
        <circle cx={px} cy={py} r="5" fill="#0F172A" />
        <text x="234" y="54" fontSize="11" fontWeight="700" fill="#059669">v(t) = dr/dt (tangent)</text>
        <text x="228" y="124" fontSize="10" fill="#64748B">secants → tangent</text>
      </>
    );
  }

  if (kind === 'acceleration-2d-decomp') {
    const px = 176;
    const py = 68;
    return (
      <>
        <path d="M 64 152 Q 174 28 296 124" fill="none" stroke="#2563EB" strokeWidth="2.5" />
        <circle cx={px} cy={py} r="5" fill="#0F172A" />
        <SvgArrow x1={px} y1={py} x2={258} y2={66} color="#059669" strokeWidth={2.5} id="ad-v" />
        <SvgArrow x1={px} y1={py} x2={228} y2={67} color="#D97706" strokeWidth={2.5} id="ad-par" />
        <SvgArrow x1={px} y1={py} x2={176} y2={138} color="#4F46E5" strokeWidth={2.5} id="ad-perp" />
        <SvgArrow x1={px} y1={py} x2={228} y2={138} color="#DC2626" strokeWidth={3} id="ad-a" />
        <line x1="228" y1="67" x2="228" y2="138" stroke="#94A3B8" strokeWidth="1.2" strokeDasharray="3 3" />
        <line x1="176" y1="138" x2="228" y2="138" stroke="#94A3B8" strokeWidth="1.2" strokeDasharray="3 3" />
        <text x="262" y="64" fontSize="11" fontWeight="700" fill="#059669">v</text>
        <text x="210" y="56" fontSize="10" fontWeight="700" fill="#B45309">a_∥</text>
        <text x="150" y="124" fontSize="10" fontWeight="700" fill="#4F46E5">a_⊥</text>
        <text x="234" y="144" fontSize="12" fontWeight="700" fill="#DC2626">a = a_∥ + a_⊥</text>
      </>
    );
  }

  if (kind === 'projectile-axes') {
    const gy = h - 32;
    return (
      <>
        <line x1="28" y1={gy} x2={w - 22} y2={gy} stroke="#475569" strokeWidth="2" />
        <path d={`M 48 ${gy} Q 180 18 312 ${gy}`} fill="none" stroke="#2563EB" strokeWidth="2.5" strokeDasharray="5 4" />
        {/* Sample points along parabola */}
        <circle cx="96" cy="108" r="4" fill="#0F172A" />
        <SvgArrow x1={96} y1={108} x2={140} y2={108} color="#059669" strokeWidth={2} id="pa-vx1" />
        <SvgArrow x1={96} y1={108} x2={96} y2={68} color="#D97706" strokeWidth={2} id="pa-vy1" />
        <circle cx="180" cy="64" r="4.5" fill="#0F172A" />
        <SvgArrow x1={180} y1={64} x2={224} y2={64} color="#059669" strokeWidth={2.5} id="pa-vx2" />
        <text x="154" y="48" fontSize="10" fontWeight="700" fill="#059669">Apex: v_y = 0, v_x = const</text>
        <circle cx="264" cy="108" r="4" fill="#0F172A" />
        <SvgArrow x1={264} y1={108} x2={308} y2={108} color="#059669" strokeWidth={2} id="pa-vx3" />
        <SvgArrow x1={264} y1={108} x2={264} y2={148} color="#DC2626" strokeWidth={2} id="pa-vy3" />
        <text x="72" y="132" fontSize="10" fill="#D97706">v_y &gt; 0</text>
        <text x="272" y="146" fontSize="10" fill="#DC2626">v_y &lt; 0</text>
      </>
    );
  }

  if (kind === 'projectile-parabola') {
    const gy = h - 32;
    return (
      <>
        <line x1="28" y1={gy} x2={w - 22} y2={gy} stroke="#475569" strokeWidth="2" />
        <line x1="48" y1="22" x2="48" y2={gy} stroke="#94A3B8" strokeWidth="1.5" />
        <path d={`M 48 ${gy} Q 176 20 306 ${gy}`} fill="none" stroke="#2563EB" strokeWidth="2.8" />
        {/* Obstacle wall at x = 236 */}
        <rect x="234" y="114" width="12" height={gy - 114} fill="#CBD5E1" stroke="#64748B" />
        <circle cx="240" cy="92" r="4.5" fill="#059669" />
        <line x1="48" y1="92" x2="240" y2="92" stroke="#94A3B8" strokeWidth="1.2" strokeDasharray="4 3" />
        <text x="218" y="82" fontSize="10" fontWeight="700" fill="#059669">y(x)</text>
        <text x="228" y={gy + 15} fontSize="10" fill="#475569">x</text>
        <text x="76" y="44" fontSize="11" fontWeight="700" fill="#1D4ED8">y(x) = x tanθ₀ − gx²/(2v₀²cos²θ₀)</text>
      </>
    );
  }

  if (kind === 'projectile-range-height') {
    const gy = h - 32;
    return (
      <>
        <line x1="28" y1={gy} x2={w - 22} y2={gy} stroke="#475569" strokeWidth="2" />
        {/* 60 deg high arc */}
        <path d={`M 48 ${gy} Q 158 -24 268 ${gy}`} fill="none" stroke="#93C5FD" strokeWidth="2.2" strokeDasharray="5 3" />
        {/* 30 deg low arc */}
        <path d={`M 48 ${gy} Q 158 106 268 ${gy}`} fill="none" stroke="#2563EB" strokeWidth="2.5" />
        {/* 45 deg max range */}
        <path d={`M 48 ${gy} Q 182 32 316 ${gy}`} fill="none" stroke="#059669" strokeWidth="2.2" />
        <line x1="158" y1="78" x2="158" y2={gy} stroke="#64748B" strokeWidth="1.2" strokeDasharray="3 3" />
        <text x="164" y="96" fontSize="10" fontWeight="700" fill="#1E40AF">H_max</text>
        <text x="252" y={gy + 16} fontSize="10" fontWeight="700" fill="#2563EB">R (30°, 60°)</text>
        <text x="296" y={gy - 12} fontSize="10" fontWeight="700" fill="#059669">R_max (45°)</text>
      </>
    );
  }

  if (kind === 'circular-uniform' || kind === 'circular-nonuniform') {
    const cx = 178;
    const cy = 108;
    const r = 68;
    const px = cx + r * Math.cos(Math.PI / 5);
    const py = cy - r * Math.sin(Math.PI / 5);
    const isNonUniform = kind === 'circular-nonuniform';
    return (
      <>
        <circle cx={cx} cy={cy} r={r} fill="none" stroke="#94A3B8" strokeWidth="2" strokeDasharray="5 4" />
        <circle cx={cx} cy={cy} r="3.5" fill="#475569" />
        <line x1={cx} y1={cy} x2={px} y2={py} stroke="#CBD5E1" strokeWidth="1.5" />
        <circle cx={px} cy={py} r="5.5" fill="#2563EB" />
        {/* Velocity tangent */}
        <SvgArrow x1={px} y1={py} x2={px - 34} y2={py - 46} color="#059669" strokeWidth={2.5} id="cu-v" />
        {/* Centripetal a_c inward */}
        <SvgArrow x1={px} y1={py} x2={px - 44} y2={py + 32} color="#DC2626" strokeWidth={2.5} id="cu-ac" />
        <text x={px - 28} y={py - 48} fontSize="11" fontWeight="700" fill="#059669">v</text>
        <text x={px - 58} y={py + 44} fontSize="11" fontWeight="700" fill="#DC2626">a_c = v²/R</text>
        {isNonUniform && (
          <>
            <SvgArrow x1={px} y1={py} x2={px - 22} y2={py - 30} color="#D97706" strokeWidth={2.5} id="cu-at" />
            <SvgArrow x1={px} y1={py} x2={px - 66} y2={py + 2} color="#4F46E5" strokeWidth={3} id="cu-anet" />
            <text x={px + 6} y={py - 20} fontSize="10" fontWeight="700" fill="#D97706">a_t</text>
            <text x={px - 102} y={py + 4} fontSize="11" fontWeight="700" fill="#4F46E5">a = a_c + a_t</text>
          </>
        )}
      </>
    );
  }

  // relative-velocity-2d
  return (
    <>
      <rect x="34" y="42" width={w - 68} height="122" fill="#EFF6FF" stroke="#93C5FD" strokeWidth="1.5" />
      <line x1="34" y1="42" x2={w - 34} y2="42" stroke="#334155" strokeWidth="2.5" />
      <line x1="34" y1="164" x2={w - 34} y2="164" stroke="#334155" strokeWidth="2.5" />
      <SvgArrow x1={120} y1={146} x2={120} y2={66} color="#2563EB" strokeWidth={2.5} id="rv-bw" />
      <SvgArrow x1={120} y1={66} x2={198} y2={66} color="#059669" strokeWidth={2.5} id="rv-wg" />
      <SvgArrow x1={120} y1={146} x2={198} y2={66} color="#DC2626" strokeWidth={3} id="rv-bg" />
      <text x="64" y="108" fontSize="11" fontWeight="700" fill="#2563EB">v_BW</text>
      <text x="148" y="58" fontSize="11" fontWeight="700" fill="#059669">v_WG</text>
      <text x="172" y="118" fontSize="11" fontWeight="700" fill="#DC2626">v_BG = v_BW + v_WG</text>
    </>
  );
}

export function TopicDiagramSvg({ spec }: TopicDiagramSvgProps) {
  const w = 360;
  const h = 210;
  const ox = 110;
  const oy = 148;
  const isKinematics = KINEMATICS_DIAGRAM_KINDS.has(spec.kind);
  const isKinematics2D = KINEMATICS_2D_DIAGRAM_KINDS.has(spec.kind);
  const isCircularMotion = CIRCULAR_MOTION_DIAGRAM_KINDS.has(spec.kind);
  const isNewton = NEWTON_DIAGRAM_KINDS.has(spec.kind);
  const isCommonForces = COMMON_FORCES_DIAGRAM_KINDS.has(spec.kind);
  const isWorkEnergy = WORK_ENERGY_DIAGRAM_KINDS.has(spec.kind);
  const isMomentum = MOMENTUM_DIAGRAM_KINDS.has(spec.kind);
  const isRotational = ROTATIONAL_DIAGRAM_KINDS.has(spec.kind);
  const isTorqueAngular = TORQUE_ANGULAR_DIAGRAM_KINDS.has(spec.kind);
  const isMomentInertia = MOMENT_INERTIA_DIAGRAM_KINDS.has(spec.kind);
  const isRigidBody = RIGID_BODY_DIAGRAM_KINDS.has(spec.kind);
  const isStatics = STATICS_DIAGRAM_KINDS.has(spec.kind);
  const isElasticity = ELASTICITY_DIAGRAM_KINDS.has(spec.kind);
  const isGravitation = GRAVITATION_DIAGRAM_KINDS.has(spec.kind);
  const isCentralForce = CENTRAL_FORCE_DIAGRAM_KINDS.has(spec.kind);
  const isOrbitalMechanics = ORBITAL_MECHANICS_DIAGRAM_KINDS.has(spec.kind);
  const isShm = SHM_DIAGRAM_KINDS.has(spec.kind);
  const isDampedForced = DAMPED_FORCED_DIAGRAM_KINDS.has(spec.kind);
  const isCoupledOscillations = COUPLED_OSCILLATIONS_DIAGRAM_KINDS.has(spec.kind);
  const isMechanicalWaves = MECHANICAL_WAVES_DIAGRAM_KINDS.has(spec.kind);
  const isAcceleratingFrames = ACCELERATING_FRAMES_DIAGRAM_KINDS.has(spec.kind);
  const isCalculusVariations = CALCULUS_VARIATIONS_DIAGRAM_KINDS.has(spec.kind);
  const isLagrangianMechanics = LAGRANGIAN_MECHANICS_DIAGRAM_KINDS.has(spec.kind);
  const isSymmetryConservation = SYMMETRY_CONSERVATION_DIAGRAM_KINDS.has(spec.kind);
  const isHamiltonianMechanics = HAMILTONIAN_MECHANICS_DIAGRAM_KINDS.has(spec.kind);
  const isPerturbationTheory = PERTURBATION_THEORY_DIAGRAM_KINDS.has(spec.kind);
  const isNonlinearDynamics = NONLINEAR_DYNAMICS_DIAGRAM_KINDS.has(spec.kind);
  const isContinuumMechanics = CONTINUUM_MECHANICS_DIAGRAM_KINDS.has(spec.kind);
  const isSpecialRelativity = SPECIAL_RELATIVITY_DIAGRAM_KINDS.has(spec.kind);
  const isStatisticalMechanics = STATISTICAL_MECHANICS_DIAGRAM_KINDS.has(spec.kind);
  const isNumericalMethods = NUMERICAL_METHODS_DIAGRAM_KINDS.has(spec.kind);
  const isMolecularDynamics = MOLECULAR_DYNAMICS_DIAGRAM_KINDS.has(spec.kind);
  const isCelestialMechanics = CELESTIAL_MECHANICS_DIAGRAM_KINDS.has(spec.kind);
  const isAdvancedRigidBody = ADVANCED_RIGID_BODY_DIAGRAM_KINDS.has(spec.kind);
  const isContactImpact = CONTACT_IMPACT_DIAGRAM_KINDS.has(spec.kind);
  const isOscillatingCoupled = OSCILLATING_COUPLED_DIAGRAM_KINDS.has(spec.kind);
  const isVariationalGeometric = VARIATIONAL_GEOMETRIC_DIAGRAM_KINDS.has(spec.kind);
  const isEmIntro = EM_INTRO_DIAGRAM_KINDS.has(spec.kind);
  const isEmMathTools = EM_MATH_TOOLS_DIAGRAM_KINDS.has(spec.kind);
  const isEmCoulomb = EM_COULOMB_DIAGRAM_KINDS.has(spec.kind);
  const isEmElectricField = EM_ELECTRIC_FIELD_DIAGRAM_KINDS.has(spec.kind);

  return (
    <figure className="rounded-lg border border-slate-200 bg-white p-3">
      <svg
        viewBox={`0 0 ${w} ${h}`}
        className="w-full h-auto max-h-56"
        role="img"
        aria-label={spec.caption}
      >
        <defs>
          <pattern id={`grid-${spec.kind}`} width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#F1F5F9" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width={w} height={h} fill={`url(#grid-${spec.kind})`} rx="6" />

        {isKinematics ? (
          <KinematicsTopicSvgContent kind={spec.kind} w={w} h={h} />
        ) : isKinematics2D ? (
          <Kinematics2DTopicSvgContent kind={spec.kind} w={w} h={h} />
        ) : isCircularMotion ? (
          <CircularMotionTopicSvgContent kind={spec.kind} w={w} h={h} />
        ) : isNewton ? (
          <NewtonTopicSvgContent kind={spec.kind} w={w} h={h} />
        ) : isCommonForces ? (
          <CommonForcesTopicSvgContent kind={spec.kind} w={w} h={h} />
        ) : isWorkEnergy ? (
          <WorkEnergyTopicSvgContent kind={spec.kind} w={w} h={h} />
        ) : isMomentum ? (
          <MomentumTopicSvgContent kind={spec.kind} w={w} h={h} />
        ) : isRotational ? (
          <RotationalTopicSvgContent kind={spec.kind} w={w} h={h} />
        ) : isTorqueAngular ? (
          <TorqueAngularTopicSvgContent kind={spec.kind} w={w} h={h} />
        ) : isMomentInertia ? (
          <MomentOfInertiaTopicSvgContent kind={spec.kind} w={w} h={h} />
        ) : isRigidBody ? (
          <RigidBodyTopicSvgContent kind={spec.kind} w={w} h={h} />
        ) : isStatics ? (
          <StaticsTopicSvgContent kind={spec.kind} w={w} h={h} />
        ) : isElasticity ? (
          <ElasticityTopicSvgContent kind={spec.kind} w={w} h={h} />
        ) : isGravitation ? (
          <GravitationTopicSvgContent kind={spec.kind} w={w} h={h} />
        ) : isCentralForce ? (
          <CentralForceTopicSvgContent kind={spec.kind} w={w} h={h} />
        ) : isOrbitalMechanics ? (
          <OrbitalMechanicsTopicSvgContent kind={spec.kind} w={w} h={h} />
        ) : isShm ? (
          <ShmTopicSvgContent kind={spec.kind} w={w} h={h} />
        ) : isDampedForced ? (
          <DampedForcedTopicSvgContent kind={spec.kind} w={w} h={h} />
        ) : isCoupledOscillations ? (
          <CoupledOscillationsTopicSvgContent kind={spec.kind} w={w} h={h} />
        ) : isMechanicalWaves ? (
          <MechanicalWavesTopicSvgContent kind={spec.kind} w={w} h={h} />
        ) : isAcceleratingFrames ? (
          <AcceleratingFramesTopicSvgContent kind={spec.kind} w={w} h={h} />
        ) : isCalculusVariations ? (
          <CalculusVariationsTopicSvgContent kind={spec.kind} w={w} h={h} />
        ) : isLagrangianMechanics ? (
          <LagrangianMechanicsTopicSvgContent kind={spec.kind} w={w} h={h} />
        ) : isSymmetryConservation ? (
          <SymmetryConservationTopicSvgContent kind={spec.kind} w={w} h={h} />
        ) : isHamiltonianMechanics ? (
          <HamiltonianMechanicsTopicSvgContent kind={spec.kind} w={w} h={h} />
        ) : isPerturbationTheory ? (
          <PerturbationTheoryTopicSvgContent kind={spec.kind} />
        ) : isNonlinearDynamics ? (
          <NonlinearDynamicsTopicSvgContent kind={spec.kind} />
        ) : isContinuumMechanics ? (
          <ContinuumMechanicsTopicSvgContent kind={spec.kind} />
        ) : isSpecialRelativity ? (
          <SpecialRelativityTopicSvgContent kind={spec.kind} w={w} h={h} />
        ) : isStatisticalMechanics ? (
          <StatisticalMechanicsTopicSvgContent kind={spec.kind} w={w} h={h} />
        ) : isNumericalMethods ? (
          <NumericalMethodsTopicSvgContent kind={spec.kind} w={w} h={h} />
        ) : isMolecularDynamics ? (
          <MolecularDynamicsTopicSvgContent kind={spec.kind} w={w} h={h} />
        ) : isCelestialMechanics ? (
          <CelestialMechanicsTopicSvgContent kind={spec.kind} w={w} h={h} />
        ) : isAdvancedRigidBody ? (
          <AdvancedRigidBodyTopicSvgContent kind={spec.kind} w={w} h={h} />
        ) : isContactImpact ? (
          <ContactImpactTopicSvgContent kind={spec.kind} w={w} h={h} />
        ) : isOscillatingCoupled ? (
          <OscillatingCoupledTopicSvgContent kind={spec.kind} w={w} h={h} />
        ) : isVariationalGeometric ? (
          <VariationalGeometricTopicSvgContent kind={spec.kind} w={w} h={h} />
        ) : isEmIntro ? (
          <EmIntroTopicSvgContent kind={spec.kind} w={w} h={h} />
        ) : isEmMathTools ? (
          <EmMathToolsTopicSvgContent kind={spec.kind} w={w} h={h} />
        ) : isEmCoulomb ? (
          <EmCoulombTopicSvgContent kind={spec.kind} w={w} h={h} />
        ) : isEmElectricField ? (
          <EmElectricFieldTopicSvgContent kind={spec.kind} w={w} h={h} />
        ) : spec.kind === 'scalar-vs-vector' ? (
          <>
            <text x="24" y="34" fontSize="11" fontWeight="600" fill="#475569">
              Distance (Scalar path): 7.0 m
            </text>
            <path
              d="M 48 145 Q 110 40 190 95 T 295 85"
              fill="none"
              stroke="#64748B"
              strokeWidth="2.5"
              strokeDasharray="6 4"
            />
            <circle cx="48" cy="145" r="4.5" fill="#0F172A" />
            <circle cx="295" cy="85" r="4.5" fill="#0F172A" />
            <SvgArrow x1={48} y1={145} x2={288} y2={87} color="#2563EB" strokeWidth={3} id="sv-disp" />
            <text x="148" y="138" fontSize="12" fontWeight="600" fill="#2563EB">
              Displacement Δr (Vector)
            </text>
          </>
        ) : spec.kind === 'inclined-plane' ? (
          <>
            <polygon points="48,168 308,168 308,68" fill="#F1F5F9" stroke="#94A3B8" strokeWidth="1.5" />
            <rect
              x="162"
              y="76"
              width="42"
              height="28"
              rx="3"
              fill="#DBEAFE"
              stroke="#2563EB"
              strokeWidth="1.5"
              transform="rotate(-21 183 90)"
            />
            <SvgArrow x1={183} y1={90} x2={183} y2={162} color="#0F172A" id="inc-mg" />
            <SvgArrow x1={183} y1={90} x2={132} y2={110} color="#DC2626" id="inc-par" />
            <SvgArrow x1={183} y1={90} x2={208} y2={152} color="#059669" id="inc-perp" />
            <text x="192" y="158" fontSize="11" fontWeight="600" fill="#0F172A">mg</text>
            <text x="92" y="106" fontSize="11" fontWeight="600" fill="#DC2626">mg sin θ</text>
            <text x="216" y="145" fontSize="11" fontWeight="600" fill="#059669">mg cos θ</text>
            <text x="80" y="160" fontSize="11" fill="#475569">θ</text>
          </>
        ) : spec.kind === 'cross-product' ? (
          <>
            <polygon points="150,145 258,145 292,102 184,102" fill="#DBEAFE" fillOpacity="0.65" stroke="#93C5FD" strokeWidth="1.5" />
            <SvgArrow x1={150} y1={145} x2={255} y2={145} color="#2563EB" strokeWidth={2.5} id="cp-a" />
            <SvgArrow x1={150} y1={145} x2={184} y2={102} color="#059669" strokeWidth={2.5} id="cp-b" />
            <SvgArrow x1={150} y1={145} x2={150} y2={42} color="#DC2626" strokeWidth={3} id="cp-r" />
            <text x="256" y="162" fontSize="12" fontWeight="700" fill="#2563EB">A</text>
            <text x="188" y="96" fontSize="12" fontWeight="700" fill="#059669">B</text>
            <text x="160" y="48" fontSize="12" fontWeight="700" fill="#DC2626">A × B (⊥ plane)</text>
            <text x="212" y="128" fontSize="10" fill="#1E40AF">Area = AB sin θ</text>
          </>
        ) : spec.kind === 'unit-vectors' ? (
          <>
            <line x1="150" y1="142" x2="290" y2="142" stroke="#CBD5E1" strokeWidth="1.5" />
            <line x1="150" y1="142" x2="150" y2="28" stroke="#CBD5E1" strokeWidth="1.5" />
            <line x1="150" y1="142" x2="72" y2="188" stroke="#CBD5E1" strokeWidth="1.5" />
            <SvgArrow x1={150} y1={142} x2={212} y2={142} color="#2563EB" id="uv-i" />
            <SvgArrow x1={150} y1={142} x2={150} y2={80} color="#059669" id="uv-j" />
            <SvgArrow x1={150} y1={142} x2={106} y2={168} color="#D97706" id="uv-k" />
            <SvgArrow x1={150} y1={142} x2={245} y2={62} color="#0F172A" strokeWidth={2.5} id="uv-v" />
            <text x="216" y="156" fontSize="12" fontWeight="700" fill="#2563EB">î (x)</text>
            <text x="158" y="84" fontSize="12" fontWeight="700" fill="#059669">ĵ (y)</text>
            <text x="86" y="176" fontSize="12" fontWeight="700" fill="#D97706">k̂ (z)</text>
            <text x="250" y="60" fontSize="12" fontWeight="700" fill="#0F172A">A</text>
          </>
        ) : (
          <>
            <line x1="28" y1={oy} x2={w - 24} y2={oy} stroke="#94A3B8" strokeWidth="1.5" />
            <line x1={ox} y1="20" x2={ox} y2={h - 20} stroke="#94A3B8" strokeWidth="1.5" />
            <text x={w - 22} y={oy + 4} fontSize="11" fill="#64748B">x</text>
            <text x={ox + 6} y="26" fontSize="11" fill="#64748B">y</text>

            {(spec.kind === 'vector-arrow' || spec.kind === 'graphical-scale') && (
              <>
                <SvgArrow x1={ox} y1={oy} x2={248} y2={58} color="#2563EB" strokeWidth={3} id="va-main" />
                <path d={`M ${ox + 34} ${oy} A 34 34 0 0 0 ${ox + 28} ${oy - 20}`} fill="none" stroke="#64748B" strokeWidth="1.5" />
                <text x={ox + 38} y={oy - 10} fontSize="11" fill="#475569">θ</text>
                <text x="254" y="56" fontSize="12" fontWeight="700" fill="#2563EB">A</text>
                <text x={ox - 34} y={oy + 15} fontSize="10" fill="#64748B">(0, 0)</text>
              </>
            )}

            {(spec.kind === 'magnitude-direction' || spec.kind === 'resolution' || spec.kind === 'components') && (
              <>
                <line x1={ox} y1={58} x2={248} y2={58} stroke="#CBD5E1" strokeWidth="1.5" strokeDasharray="4 4" />
                <line x1={248} y1={oy} x2={248} y2={58} stroke="#CBD5E1" strokeWidth="1.5" strokeDasharray="4 4" />
                <SvgArrow x1={ox} y1={oy} x2={248} y2={oy} color="#059669" strokeWidth={2.5} id="res-x" />
                <SvgArrow x1={ox} y1={oy} x2={ox} y2={58} color="#D97706" strokeWidth={2.5} id="res-y" />
                <SvgArrow x1={ox} y1={oy} x2={248} y2={58} color="#2563EB" strokeWidth={3} id="res-a" />
                <text x="172" y={oy + 18} fontSize="11" fontWeight="600" fill="#059669">Ax = A cos θ</text>
                <text x={ox - 78} y="102" fontSize="11" fontWeight="600" fill="#D97706">Ay = A sin θ</text>
                <text x="254" y="56" fontSize="12" fontWeight="700" fill="#2563EB">A</text>
              </>
            )}

            {(spec.kind === 'head-to-tail' || spec.kind === 'parallelogram') && (
              <>
                <SvgArrow x1={ox} y1={oy} x2={208} y2={114} color="#2563EB" strokeWidth={2.5} id="add-a" />
                <SvgArrow x1={208} y1={114} x2={264} y2={48} color="#059669" strokeWidth={2.5} id="add-b" />
                <SvgArrow x1={ox} y1={oy} x2={264} y2={48} color="#DC2626" strokeWidth={3} id="add-r" />
                <text x="155" y="144" fontSize="12" fontWeight="700" fill="#2563EB">A</text>
                <text x="242" y="88" fontSize="12" fontWeight="700" fill="#059669">B</text>
                <text x="176" y="84" fontSize="12" fontWeight="700" fill="#DC2626">R = A + B</text>
              </>
            )}

            {spec.kind === 'subtraction' && (
              <>
                <SvgArrow x1={ox} y1={oy} x2={232} y2={88} color="#2563EB" strokeWidth={2.5} id="sub-a" />
                <SvgArrow x1={ox} y1={oy} x2={176} y2={128} color="#94A3B8" strokeWidth={2} dashed id="sub-b" />
                <SvgArrow x1={232} y1={88} x2={166} y2={108} color="#059669" strokeWidth={2} dashed id="sub-nb" />
                <SvgArrow x1={ox} y1={oy} x2={166} y2={108} color="#DC2626" strokeWidth={3} id="sub-r" />
                <text x="236" y="84" fontSize="11" fontWeight="700" fill="#2563EB">A</text>
                <text x="178" y="142" fontSize="11" fill="#64748B">B</text>
                <text x="196" y="76" fontSize="11" fontWeight="600" fill="#059669">-B</text>
                <text x="128" y="102" fontSize="11" fontWeight="700" fill="#DC2626">A - B</text>
              </>
            )}

            {spec.kind === 'displacement' && (
              <>
                <SvgArrow x1={ox} y1={oy} x2={180} y2={98} color="#64748B" strokeWidth={2} id="dp-r1" />
                <SvgArrow x1={ox} y1={oy} x2={262} y2={58} color="#2563EB" strokeWidth={2.5} id="dp-r2" />
                <SvgArrow x1={180} y1={98} x2={262} y2={58} color="#DC2626" strokeWidth={3} id="dp-dr" />
                <circle cx={180} cy={98} r="4" fill="#64748B" />
                <circle cx={262} cy={58} r="4" fill="#2563EB" />
                <text x="134" y="114" fontSize="11" fontWeight="600" fill="#64748B">r₁</text>
                <text x="200" y="114" fontSize="11" fontWeight="600" fill="#2563EB">r₂</text>
                <text x="218" y="68" fontSize="12" fontWeight="700" fill="#DC2626">Δr</text>
              </>
            )}

            {spec.kind === 'dot-product' && (
              <>
                <SvgArrow x1={ox} y1={oy} x2={265} y2={oy} color="#059669" strokeWidth={2.5} id="dp-b" />
                <SvgArrow x1={ox} y1={oy} x2={212} y2={62} color="#2563EB" strokeWidth={2.5} id="dp-a" />
                <line x1={212} y1={62} x2={212} y2={oy} stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="4 4" />
                <line x1={ox} y1={oy - 3} x2={212} y2={oy - 3} stroke="#DC2626" strokeWidth="4" />
                <text x="270" y={oy + 4} fontSize="12" fontWeight="700" fill="#059669">B</text>
                <text x="218" y="60" fontSize="12" fontWeight="700" fill="#2563EB">A</text>
                <text x="136" y={oy + 18} fontSize="11" fontWeight="600" fill="#DC2626">A cos θ</text>
                <text x={ox + 28} y={oy - 14} fontSize="11" fill="#475569">θ</text>
              </>
            )}
          </>
        )}
      </svg>
      <figcaption className="mt-2 text-xs text-slate-600 leading-relaxed">{spec.caption}</figcaption>
    </figure>
  );
}

export function PracticeDiagramSvg({ diagram }: { diagram: NonNullable<PracticeQuestion['diagram']> }) {
  if ('title' in diagram) {
    const w = 320;
    const h = 190;
    return (
      <div className="inline-block rounded-lg border border-slate-200 bg-white p-3">
        <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} role="img" aria-label={diagram.title}>
          <rect width={w} height={h} fill="#F8FAFC" rx="6" />
          {diagram.kind === 'kinematics-xt-secant' && (
            <>
              <line x1="42" y1="158" x2="292" y2="158" stroke="#64748B" strokeWidth="1.5" />
              <line x1="42" y1="22" x2="42" y2="158" stroke="#64748B" strokeWidth="1.5" />
              <path d="M 52 152 Q 160 135 278 36" fill="none" stroke="#2563EB" strokeWidth="2.5" />
              <line x1="82" y1="142" x2="246" y2="56" stroke="#DC2626" strokeWidth="2" strokeDasharray="5 3" />
              <circle cx="82" cy="142" r="4" fill="#DC2626" />
              <circle cx="246" cy="56" r="4" fill="#DC2626" />
              <text x="64" y="172" fontSize="10" fill="#334155">t₁ = 1 s</text>
              <text x="232" y="172" fontSize="10" fill="#334155">t₂ = 5 s</text>
              <text x="86" y="136" fontSize="10" fontWeight="700" fill="#DC2626">(1, 2 m)</text>
              <text x="224" y="46" fontSize="10" fontWeight="700" fill="#DC2626">(5, 14 m)</text>
              <text x="16" y="28" fontSize="10" fontWeight="700" fill="#2563EB">x (m)</text>
            </>
          )}
          {diagram.kind === 'kinematics-vt-trapezoid' && (
            <>
              <line x1="42" y1="158" x2="292" y2="158" stroke="#64748B" strokeWidth="1.5" />
              <line x1="42" y1="22" x2="42" y2="158" stroke="#64748B" strokeWidth="1.5" />
              <rect x="42" y="124" width="218" height="34" fill="#DBEAFE" />
              <polygon points="42,124 260,124 260,44" fill="#D1FAE5" />
              <line x1="42" y1="124" x2="260" y2="44" stroke="#059669" strokeWidth="2.5" />
              <line x1="260" y1="44" x2="260" y2="158" stroke="#475569" strokeWidth="1.5" strokeDasharray="4 3" />
              <text x="10" y="128" fontSize="10" fontWeight="700" fill="#1D4ED8">4</text>
              <text x="6" y="48" fontSize="10" fontWeight="700" fill="#047857">16</text>
              <text x="38" y="172" fontSize="10" fill="#334155">0</text>
              <text x="248" y="172" fontSize="10" fill="#334155">6 s</text>
              <text x="14" y="24" fontSize="10" fontWeight="700" fill="#0F172A">v (m/s)</text>
            </>
          )}
          {diagram.kind === 'kinematics-at-step' && (
            <>
              <line x1="42" y1="112" x2="292" y2="112" stroke="#64748B" strokeWidth="1.5" />
              <line x1="42" y1="22" x2="42" y2="168" stroke="#64748B" strokeWidth="1.5" />
              <rect x="42" y="48" width="132" height="64" fill="#DBEAFE" />
              <rect x="174" y="112" width="88" height="32" fill="#FEE2E2" />
              <polyline
                points="42,48 174,48 174,144 262,144"
                fill="none"
                stroke="#DC2626"
                strokeWidth="2.5"
              />
              <text x="10" y="52" fontSize="10" fontWeight="700" fill="#1D4ED8">+4</text>
              <text x="10" y="148" fontSize="10" fontWeight="700" fill="#B91C1C">−2</text>
              <text x="168" y="126" fontSize="10" fill="#334155">3 s</text>
              <text x="256" y="106" fontSize="10" fill="#334155">5 s</text>
              <text x="10" y="24" fontSize="10" fontWeight="700" fill="#0F172A">a (m/s²)</text>
            </>
          )}
          {diagram.kind === 'kin2d-projectile-flight' && (
            <>
              <line x1="26" y1="158" x2="294" y2="158" stroke="#64748B" strokeWidth="1.8" />
              <path d="M 42 158 Q 160 22 278 158" fill="none" stroke="#2563EB" strokeWidth="2.5" strokeDasharray="5 3" />
              <SvgArrow x1={42} y1={158} x2={98} y2={116} color="#059669" strokeWidth={2.5} id="pq-proj-v0" />
              <circle cx="160" cy="90" r="4.5" fill="#0F172A" />
              <SvgArrow x1={160} y1={90} x2={208} y2={90} color="#059669" strokeWidth={2.5} id="pq-proj-vx" />
              <text x="64" y="114" fontSize="10" fontWeight="700" fill="#059669">v₀ = 20 m/s</text>
              <text x="66" y="150" fontSize="10" fill="#334155">37°</text>
              <text x="140" y="76" fontSize="10" fontWeight="700" fill="#1D4ED8">Apex (v_y = 0)</text>
            </>
          )}
          {diagram.kind === 'kin2d-circular-accel' && (
            <>
              <circle cx="160" cy="96" r="56" fill="none" stroke="#94A3B8" strokeWidth="2" strokeDasharray="4 4" />
              <circle cx="160" cy="96" r="3" fill="#475569" />
              <line x1="160" y1="96" x2="216" y2="96" stroke="#CBD5E1" strokeWidth="1.5" />
              <circle cx="216" cy="96" r="5" fill="#2563EB" />
              <SvgArrow x1={216} y1={96} x2={176} y2={96} color="#DC2626" strokeWidth={2.5} id="pq-circ-ac" />
              <SvgArrow x1={216} y1={96} x2={216} y2={58} color="#D97706" strokeWidth={2.5} id="pq-circ-at" />
              <SvgArrow x1={216} y1={96} x2={176} y2={58} color="#4F46E5" strokeWidth={3} id="pq-circ-a" />
              <text x="166" y="112" fontSize="10" fontWeight="700" fill="#DC2626">a_c = 4</text>
              <text x="224" y="76" fontSize="10" fontWeight="700" fill="#D97706">a_t = 3</text>
              <text x="148" y="52" fontSize="10" fontWeight="700" fill="#4F46E5">|a| = ?</text>
            </>
          )}
          {diagram.kind === 'kin2d-river-boat' && (
            <>
              <rect x="26" y="42" width="268" height="106" fill="#EFF6FF" stroke="#93C5FD" />
              <line x1="26" y1="42" x2="294" y2="42" stroke="#334155" strokeWidth="2.5" />
              <line x1="26" y1="148" x2="294" y2="148" stroke="#334155" strokeWidth="2.5" />
              <SvgArrow x1={108} y1={142} x2={108} y2={58} color="#2563EB" strokeWidth={2.5} id="pq-rb-bw" />
              <SvgArrow x1={108} y1={58} x2={164} y2={58} color="#059669" strokeWidth={2.5} id="pq-rb-wg" />
              <SvgArrow x1={108} y1={142} x2={164} y2={58} color="#DC2626" strokeWidth={2.5} id="pq-rb-bg" />
              <text x="48" y="102" fontSize="10" fontWeight="700" fill="#2563EB">5 m/s</text>
              <text x="120" y="52" fontSize="10" fontWeight="700" fill="#059669">3 m/s</text>
              <text x="218" y="100" fontSize="10" fill="#334155">W = 100 m</text>
            </>
          )}
          {diagram.kind === 'circ-polar-basis' && (
            <>
              <circle cx="150" cy="112" r="56" fill="none" stroke="#94A3B8" strokeWidth="1.8" strokeDasharray="4 4" />
              <line x1="60" y1="112" x2="260" y2="112" stroke="#CBD5E1" strokeWidth="1.4" />
              <line x1="150" y1="112" x2="178" y2="63" stroke="#64748B" strokeWidth="1.6" />
              <circle cx="178" cy="63" r="4.5" fill="#0F172A" />
              <SvgArrow x1={178} y1={63} x2={200} y2={28} color="#0284C7" strokeWidth={2.5} id="pq-cp-r" />
              <SvgArrow x1={178} y1={63} x2={140} y2={42} color="#059669" strokeWidth={2.5} id="pq-cp-v" />
              <text x="166" y="104" fontSize="10" fill="#334155">60°</text>
              <text x="206" y="34" fontSize="10" fontWeight="700" fill="#0284C7">r̂</text>
              <text x="108" y="38" fontSize="10" fontWeight="700" fill="#059669">v = Rω θ̂</text>
            </>
          )}
          {diagram.kind === 'circ-vel-triangle' && (
            <>
              <SvgArrow x1={130} y1={146} x2={182} y2={62} color="#059669" strokeWidth={2.5} id="pq-vt-1" />
              <SvgArrow x1={130} y1={146} x2={148} y2={58} color="#0284C7" strokeWidth={2.5} id="pq-vt-2" />
              <SvgArrow x1={182} y1={62} x2={148} y2={58} color="#DC2626" strokeWidth={2.6} id="pq-vt-dv" />
              <text x="176" y="114" fontSize="10" fontWeight="700" fill="#059669">v₁ = 10 m/s</text>
              <text x="72" y="102" fontSize="10" fontWeight="700" fill="#0284C7">v₂ = 10 m/s</text>
              <text x="148" y="44" fontSize="10" fontWeight="700" fill="#DC2626">Δv (Δθ = 0.2 rad)</text>
            </>
          )}
          {diagram.kind === 'circ-spiral-coriolis' && (
            <>
              <circle cx="130" cy="108" r="3.5" fill="#475569" />
              <path d="M 134 108 Q 160 80 132 58 Q 92 58 94 114 Q 112 162 192 128" fill="none" stroke="#2563EB" strokeWidth="2.4" />
              <circle cx="192" cy="128" r="5" fill="#0F172A" />
              <SvgArrow x1={192} y1={128} x2={228} y2={142} color="#0284C7" strokeWidth={2.3} id="pq-sc-r" />
              <SvgArrow x1={192} y1={128} x2={212} y2={76} color="#D97706" strokeWidth={2.6} id="pq-sc-cor" />
              <text x="218" y="156" fontSize="10" fontWeight="700" fill="#0284C7">ṙ = 2 m/s</text>
              <text x="196" y="66" fontSize="10" fontWeight="700" fill="#D97706">2ṙθ̇ θ̂ = ?</text>
            </>
          )}
          {diagram.kind === 'newton-post-equilibrium' && (
            <>
              <circle cx="160" cy="108" r="9" fill="#E2E8F0" stroke="#334155" strokeWidth="2.2" />
              <SvgArrow x1={160} y1={108} x2={244} y2={108} color="#2563EB" strokeWidth={2.5} id="pq-npe-1" />
              <SvgArrow x1={160} y1={108} x2={160} y2={34} color="#059669" strokeWidth={2.5} id="pq-npe-2" />
              <SvgArrow x1={160} y1={108} x2={82} y2={164} color="#DC2626" strokeWidth={2.6} id="pq-npe-g" />
              <text x="216" y="124" fontSize="10" fontWeight="700" fill="#2563EB">F₁ = 60 î N</text>
              <text x="168" y="44" fontSize="10" fontWeight="700" fill="#059669">F₂ = 80 ĵ N</text>
              <text x="58" y="176" fontSize="10" fontWeight="700" fill="#DC2626">F_g = ?</text>
            </>
          )}
          {diagram.kind === 'newton-incline-constraint' && (
            <>
              <polygon points="48,162 274,162 274,56" fill="#F1F5F9" stroke="#94A3B8" strokeWidth="1.6" />
              <rect x="162" y="76" width="38" height="24" rx="3" fill="#DBEAFE" stroke="#2563EB" strokeWidth="1.6" transform="rotate(-25 181 88)" />
              <SvgArrow x1={181} y1={88} x2={156} y2={38} color="#059669" strokeWidth={2.4} id="pq-nic-n" />
              <SvgArrow x1={181} y1={88} x2={181} y2={152} color="#0F172A" strokeWidth={2.4} id="pq-nic-mg" />
              <text x="148" y="34" fontSize="10" fontWeight="700" fill="#059669">N = ?</text>
              <text x="190" y="142" fontSize="10" fontWeight="700" fill="#0F172A">mg</text>
              <text x="86" y="154" fontSize="10" fill="#334155">37°</text>
            </>
          )}
          {diagram.kind === 'newton-third-law-push' && (
            <>
              <line x1="20" y1="142" x2="300" y2="142" stroke="#94A3B8" strokeWidth="1.8" />
              <rect x="92" y="102" width="36" height="40" rx="4" fill="#DBEAFE" stroke="#2563EB" strokeWidth="1.8" />
              <text x="110" y="126" fontSize="10" fontWeight="700" fill="#1E40AF" textAnchor="middle">40 kg</text>
              <rect x="164" y="88" width="58" height="54" rx="4" fill="#FEE2E2" stroke="#DC2626" strokeWidth="1.8" />
              <text x="193" y="118" fontSize="10" fontWeight="700" fill="#991B1B" textAnchor="middle">80 kg</text>
              <SvgArrow x1={92} y1={122} x2={42} y2={122} color="#2563EB" strokeWidth={2.5} id="pq-ntl-1" />
              <SvgArrow x1={222} y1={122} x2={272} y2={122} color="#DC2626" strokeWidth={2.5} id="pq-ntl-2" />
              <text x="34" y="110" fontSize="10" fontWeight="700" fill="#2563EB">120 N</text>
              <text x="234" y="110" fontSize="10" fontWeight="700" fill="#DC2626">F = ?</text>
            </>
          )}
          {diagram.kind === 'newton-coupled-blocks' && (
            <>
              <line x1="20" y1="142" x2="300" y2="142" stroke="#64748B" strokeWidth="2" />
              <rect x="52" y="106" width="44" height="36" rx="4" fill="#DBEAFE" stroke="#2563EB" strokeWidth="1.8" />
              <text x="74" y="128" fontSize="10" fontWeight="700" fill="#1E40AF" textAnchor="middle">2 kg</text>
              <line x1="96" y1="124" x2="146" y2="124" stroke="#334155" strokeWidth="2.2" />
              <text x="121" y="114" fontSize="10" fontWeight="700" fill="#059669" textAnchor="middle">T = ?</text>
              <rect x="146" y="100" width="54" height="42" rx="4" fill="#FEE2E2" stroke="#DC2626" strokeWidth="1.8" />
              <text x="173" y="125" fontSize="10" fontWeight="700" fill="#991B1B" textAnchor="middle">4 kg</text>
              <SvgArrow x1={200} y1={121} x2={272} y2={121} color="#DC2626" strokeWidth={2.6} id="pq-ncb-f" />
              <text x="238" y="108" fontSize="10" fontWeight="700" fill="#DC2626" textAnchor="middle">30 N</text>
              <text x="160" y="50" fontSize="10" fontWeight="700" fill="#334155" textAnchor="middle">Frictionless Coupled System</text>
            </>
          )}
          {diagram.kind === 'newton-momentum-collision' && (
            <>
              <line x1="20" y1="132" x2="300" y2="132" stroke="#94A3B8" strokeWidth="1.8" />
              <rect x="56" y="92" width="40" height="40" rx="4" fill="#DBEAFE" stroke="#2563EB" strokeWidth="1.8" />
              <text x="76" y="116" fontSize="10" fontWeight="700" fill="#1E40AF" textAnchor="middle">3 kg</text>
              <SvgArrow x1={96} y1={112} x2={148} y2={112} color="#2563EB" strokeWidth={2.5} id="pq-nmc-v" />
              <text x="122" y="100" fontSize="10" fontWeight="700" fill="#2563EB" textAnchor="middle">4 m/s</text>
              <rect x="196" y="96" width="36" height="36" rx="4" fill="#FEE2E2" stroke="#DC2626" strokeWidth="1.8" />
              <text x="214" y="118" fontSize="10" fontWeight="700" fill="#991B1B" textAnchor="middle">1 kg</text>
              <text x="214" y="84" fontSize="10" fill="#64748B" textAnchor="middle">v₂ᵢ = 0</text>
              <text x="160" y="44" fontSize="10" fontWeight="700" fill="#0F172A" textAnchor="middle">Stick Together (v_f = ?)</text>
            </>
          )}
          {(diagram.kind === 'forces-atwood-pulley' ||
            diagram.kind === 'forces-spring-friction' ||
            diagram.kind === 'forces-curved-track') && (
            <CommonForcesPracticeSvgContent diagram={diagram} />
          )}
          {(diagram.kind === 'energy-force-distance' ||
            diagram.kind === 'energy-pe-well' ||
            diagram.kind === 'energy-ramp-spring') && (
            <WorkEnergyPracticeSvgContent diagram={diagram} />
          )}
          {(diagram.kind === 'mom-impulse-pulse' ||
            diagram.kind === 'mom-2d-scatter' ||
            diagram.kind === 'mom-ballistic-swing') && (
            <MomentumPracticeSvgContent diagram={diagram} />
          )}
          {(diagram.kind === 'rot-wheel-kinematics' ||
            diagram.kind === 'rot-gear-coupling' ||
            diagram.kind === 'rot-rolling-vectors') && (
            <RotationalPracticeSvgContent diagram={diagram} />
          )}
          {(diagram.kind === 'torque-wrench-arm' ||
            diagram.kind === 'angmom-origin-shift' ||
            diagram.kind === 'angmom-bullet-rod') && (
            <TorqueAngularPracticeSvgContent diagram={diagram} />
          )}
          {(diagram.kind === 'moi-parallel-shift' ||
            diagram.kind === 'moi-composite-cutout' ||
            diagram.kind === 'moi-product-weights') && (
            <MomentOfInertiaPracticeSvgContent diagram={diagram} />
          )}
          {(diagram.kind === 'rb-rolling-incline' ||
            diagram.kind === 'rb-physical-pendulum-q' ||
            diagram.kind === 'rb-gyroscope-precession') && (
            <RigidBodyPracticeSvgContent diagram={diagram} />
          )}
          {(diagram.kind === 'statics-concurrent-rope' ||
            diagram.kind === 'statics-ladder-wall' ||
            diagram.kind === 'statics-beam-loads') && (
            <StaticsPracticeSvgContent diagram={diagram} />
          )}
          {(diagram.kind === 'elasticity-tensile-poisson' ||
            diagram.kind === 'elasticity-beam-bending' ||
            diagram.kind === 'elasticity-column-buckling') && (
            <ElasticityPracticeSvgContent diagram={diagram} />
          )}
          {(diagram.kind === 'grav-inverse-square-pair' ||
            diagram.kind === 'grav-shell-gauss-profile' ||
            diagram.kind === 'grav-self-binding-layers') && (
            <GravitationPracticeSvgContent diagram={diagram} />
          )}
          {(diagram.kind === 'cf-areal-sweep' ||
            diagram.kind === 'cf-ueff-stability-curve' ||
            diagram.kind === 'cf-rutherford-impact') && (
            <CentralForcePracticeSvgContent diagram={diagram} />
          )}
          {(diagram.kind === 'orb-two-body-barycenter' ||
            diagram.kind === 'orb-hohmann-transfer' ||
            diagram.kind === 'orb-lagrange-points-map') && (
            <OrbitalMechanicsPracticeSvgContent diagram={diagram} />
          )}
          {(diagram.kind === 'shm-vt-energy-graph' ||
            diagram.kind === 'shm-vertical-spring-eq' ||
            diagram.kind === 'shm-pendulum-compound') && (
            <ShmPracticeSvgContent diagram={diagram} />
          )}
          {(diagram.kind === 'df-underdamped-peaks' ||
            diagram.kind === 'df-resonance-bandwidth' ||
            diagram.kind === 'df-impedance-phasor') && (
            <DampedForcedPracticeSvgContent diagram={diagram} />
          )}
          {(diagram.kind === 'co-two-oscillator-modes' ||
            diagram.kind === 'co-beating-energy-transfer' ||
            diagram.kind === 'co-chain-dispersion') && (
            <CoupledOscillationsPracticeSvgContent diagram={diagram} />
          )}
          {(diagram.kind === 'mw-traveling-snapshot' ||
            diagram.kind === 'mw-string-boundary-reflection' ||
            diagram.kind === 'mw-standing-doppler-profile') && (
            <MechanicalWavesPracticeSvgContent diagram={diagram} />
          )}
          {(diagram.kind === 'af-elevator-scale' ||
            diagram.kind === 'af-rotating-coriolis-vector' ||
            diagram.kind === 'af-foucault-falling-body') && (
            <AcceleratingFramesPracticeSvgContent diagram={diagram} />
          )}
          {(diagram.kind === 'cv-variation-curve' ||
            diagram.kind === 'cv-catenary-dido' ||
            diagram.kind === 'cv-hoop-equilibrium') && (
            <CalculusVariationsPracticeSvgContent diagram={diagram} />
          )}
          {(diagram.kind === 'lm-wedge-block' ||
            diagram.kind === 'lm-sphere-detach' ||
            diagram.kind === 'lm-em-potential-diagram') && (
            <LagrangianMechanicsPracticeSvgContent diagram={diagram} />
          )}
          {(diagram.kind === 'sc-noether-shift' ||
            diagram.kind === 'sc-gauge-orbit' ||
            diagram.kind === 'sc-lrl-ellipse') && (
            <SymmetryConservationPracticeSvgContent diagram={diagram} />
          )}
          {(diagram.kind === 'hm-phase-separatrix' ||
            diagram.kind === 'hm-liouville-patch' ||
            diagram.kind === 'hm-canonical-action') && (
            <HamiltonianMechanicsPracticeSvgContent diagram={diagram} />
          )}
          {(diagram.kind === 'pt-secular-lindstedt' ||
            diagram.kind === 'pt-adiabatic-phase-area' ||
            diagram.kind === 'pt-duffing-resonance-bend') && (
            <PerturbationTheoryPracticeSvgContent kind={diagram.kind} />
          )}
          {(diagram.kind === 'nd-jacobian-stability' ||
            diagram.kind === 'nd-logistic-feigenbaum' ||
            diagram.kind === 'nd-lorenz-lyapunov') && (
            <NonlinearDynamicsPracticeSvgContent kind={diagram.kind} />
          )}
          {(diagram.kind === 'cm-cauchy-tetrahedron' ||
            diagram.kind === 'cm-venturi-bernoulli' ||
            diagram.kind === 'cm-poiseuille-profile') && (
            <ContinuumMechanicsPracticeSvgContent kind={diagram.kind} />
          )}
          {(diagram.kind === 'sr-minkowski-boost' ||
            diagram.kind === 'sr-light-clock-diagram' ||
            diagram.kind === 'sr-energy-triangle') && (
            <SpecialRelativityPracticeSvgContent diagram={diagram} w={w} h={h} />
          )}
          {(diagram.kind === 'sm-liouville-patch-q' ||
            diagram.kind === 'sm-canonical-ladder-q' ||
            diagram.kind === 'sm-maxwell-speeds-q') && (
            <StatisticalMechanicsPracticeSvgContent diagram={diagram} w={w} h={h} />
          )}
          {(diagram.kind === 'nm-euler-rk4-step-q' ||
            diagram.kind === 'nm-verlet-symplectic-q' ||
            diagram.kind === 'nm-stability-region-q') && (
            <NumericalMethodsPracticeSvgContent diagram={diagram} />
          )}
          {(diagram.kind === 'md-lj-well-q' ||
            diagram.kind === 'md-pbc-min-image-q' ||
            diagram.kind === 'md-msd-rdf-q') && (
            <MolecularDynamicsPracticeSvgContent diagram={diagram} />
          )}
          {(diagram.kind === 'cel-cr3bp-hill-q' ||
            diagram.kind === 'cel-roche-tides-q' ||
            diagram.kind === 'cel-resonance-secular-q') && (
            <CelestialMechanicsPracticeSvgContent diagram={diagram} />
          )}
          {(diagram.kind === 'arg-euler-gimbal-q' ||
            diagram.kind === 'arg-poinsot-dzhanibekov-q' ||
            diagram.kind === 'arg-heavy-top-nutation-q') && (
            <AdvancedRigidBodyPracticeSvgContent diagram={diagram} />
          )}
          {(diagram.kind === 'cim-signorini-cone-q' ||
            diagram.kind === 'cim-eccentric-impulse-q' ||
            diagram.kind === 'cim-rolling-transition-q') && (
            <ContactImpactPracticeSvgContent diagram={diagram} />
          )}
          {(diagram.kind === 'ocm-ince-strutt-q' ||
            diagram.kind === 'ocm-duffing-vdp-q' ||
            diagram.kind === 'ocm-floquet-unit-circle-q') && (
            <OscillatingCoupledPracticeSvgContent diagram={diagram} />
          )}
          {(diagram.kind === 'vgm-jacobi-metric-q' ||
            diagram.kind === 'vgm-routhian-effective-q' ||
            diagram.kind === 'vgm-hannay-holonomy-q') && (
            <VariationalGeometricPracticeSvgContent diagram={diagram} />
          )}
          {(diagram.kind === 'em-intro-charge-transfer-q' ||
            diagram.kind === 'em-intro-coulomb-lorentz-q' ||
            diagram.kind === 'em-intro-relativistic-boost-q') && (
            <EmIntroPracticeSvgContent diagram={diagram} />
          )}
          {(diagram.kind === 'em-math-flux-gauss-q' ||
            diagram.kind === 'em-math-spherical-jacobian-q' ||
            diagram.kind === 'em-math-laplace-bvp-q') && (
            <EmMathToolsPracticeSvgContent diagram={diagram} />
          )}
          {(diagram.kind === 'em-coulomb-charging-spheres-q' ||
            diagram.kind === 'em-coulomb-triangle-superposition-q' ||
            diagram.kind === 'em-coulomb-hanging-equilibrium-q') && (
            <EmCoulombPracticeSvgContent diagram={diagram} />
          )}
          {(diagram.kind === 'em-ef-superposition-triangle-q' ||
            diagram.kind === 'em-ef-dipole-torque-q' ||
            diagram.kind === 'em-ef-tilted-flux-q') && (
            <EmElectricFieldPracticeSvgContent diagram={diagram} />
          )}
        </svg>
      </div>
    );
  }

  const size = 240;
  const cx = size / 2;
  const cy = size / 2;
  const step = 20;

  const toPx = (vx: number, vy: number) => ({
    x: cx + vx * step,
    y: cy - vy * step,
  });

  const pA = toPx(diagram.ax, diagram.ay);
  const pB = diagram.bx !== undefined && diagram.by !== undefined ? toPx(diagram.bx, diagram.by) : null;

  return (
    <div className="inline-block rounded-lg border border-slate-200 bg-white p-3">
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} role="img" aria-label="Practice vector diagram">
        {Array.from({ length: 11 }, (_, idx) => {
          const offset = (idx - 5) * step;
          return (
            <g key={idx}>
              <line x1={cx + offset} y1={10} x2={cx + offset} y2={size - 10} stroke="#F1F5F9" strokeWidth="1" />
              <line x1={10} y1={cy + offset} x2={size - 10} y2={cy + offset} stroke="#F1F5F9" strokeWidth="1" />
            </g>
          );
        })}
        <line x1={10} y1={cy} x2={size - 10} y2={cy} stroke="#94A3B8" strokeWidth="1.5" />
        <line x1={cx} y1={10} x2={cx} y2={size - 10} stroke="#94A3B8" strokeWidth="1.5" />

        <SvgArrow x1={cx} y1={cy} x2={pA.x} y2={pA.y} color="#2563EB" strokeWidth={2.5} id="pq-a" />
        <circle cx={pA.x} cy={pA.y} r="3" fill="#2563EB" />
        <text x={pA.x + 6} y={pA.y - 6} fontSize="11" fontWeight="600" fill="#1D4ED8">
          {diagram.labelA ?? `(${diagram.ax}, ${diagram.ay})`}
        </text>

        {pB && (
          <>
            <SvgArrow x1={cx} y1={cy} x2={pB.x} y2={pB.y} color="#059669" strokeWidth={2.5} id="pq-b" />
            <circle cx={pB.x} cy={pB.y} r="3" fill="#059669" />
            <text x={pB.x + 6} y={pB.y - 6} fontSize="11" fontWeight="600" fill="#047857">
              {diagram.labelB ?? `(${diagram.bx}, ${diagram.by})`}
            </text>
          </>
        )}
      </svg>
    </div>
  );
}
