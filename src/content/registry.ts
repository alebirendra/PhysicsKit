import type {
  ChapterItem,
  LearningResource,
  PracticeQuestion,
  SimulationConfig,
  SimulationId,
  SubjectItem,
  TopicItem,
} from '../types/physics';
import { VECTORS_TOPICS } from './subjects/classicalMechanics/vectors/topics';
import { VECTORS_EXERCISES } from './subjects/classicalMechanics/vectors/exercises';
import { KINEMATICS_TOPICS } from './subjects/classicalMechanics/kinematics/topics';
import { KINEMATICS_EXERCISES } from './subjects/classicalMechanics/kinematics/exercises';
import { KINEMATICS_2D_TOPICS } from './subjects/classicalMechanics/kinematics2d/topics';
import { KINEMATICS_2D_EXERCISES } from './subjects/classicalMechanics/kinematics2d/exercises';
import { CIRCULAR_MOTION_TOPICS } from './subjects/classicalMechanics/circularMotion/topics';
import { CIRCULAR_MOTION_EXERCISES } from './subjects/classicalMechanics/circularMotion/exercises';
import { NEWTONS_LAWS_TOPICS } from './subjects/classicalMechanics/newtonsLaws/topics';
import { NEWTONS_LAWS_EXERCISES } from './subjects/classicalMechanics/newtonsLaws/exercises';
import { COMMON_FORCES_TOPICS } from './subjects/classicalMechanics/commonForces/topics';
import { COMMON_FORCES_EXERCISES } from './subjects/classicalMechanics/commonForces/exercises';
import { WORK_ENERGY_TOPICS } from './subjects/classicalMechanics/workEnergy/topics';
import { WORK_ENERGY_EXERCISES } from './subjects/classicalMechanics/workEnergy/exercises';
import { MOMENTUM_TOPICS } from './subjects/classicalMechanics/momentum/topics';
import { MOMENTUM_EXERCISES } from './subjects/classicalMechanics/momentum/exercises';
import { ROTATIONAL_TOPICS } from './subjects/classicalMechanics/rotationalMotion/topics';
import { ROTATIONAL_EXERCISES } from './subjects/classicalMechanics/rotationalMotion/exercises';
import { TORQUE_ANGULAR_TOPICS } from './subjects/classicalMechanics/torqueAngularMomentum/topics';
import { TORQUE_ANGULAR_EXERCISES } from './subjects/classicalMechanics/torqueAngularMomentum/exercises';
import { MOMENT_INERTIA_TOPICS } from './subjects/classicalMechanics/momentOfInertia/topics';
import { MOMENT_INERTIA_EXERCISES } from './subjects/classicalMechanics/momentOfInertia/exercises';
import { RIGID_BODY_TOPICS } from './subjects/classicalMechanics/rigidBodyDynamics/topics';
import { RIGID_BODY_EXERCISES } from './subjects/classicalMechanics/rigidBodyDynamics/exercises';
import { STATICS_TOPICS } from './subjects/classicalMechanics/statics/topics';
import { STATICS_EXERCISES } from './subjects/classicalMechanics/statics/exercises';
import { ELASTICITY_TOPICS } from './subjects/classicalMechanics/elasticity/topics';
import { ELASTICITY_EXERCISES } from './subjects/classicalMechanics/elasticity/exercises';
import { GRAVITATION_TOPICS } from './subjects/classicalMechanics/gravitation/topics';
import { GRAVITATION_EXERCISES } from './subjects/classicalMechanics/gravitation/exercises';
import { CENTRAL_FORCE_TOPICS } from './subjects/classicalMechanics/centralForce/topics';
import { CENTRAL_FORCE_EXERCISES } from './subjects/classicalMechanics/centralForce/exercises';
import { ORBITAL_MECHANICS_TOPICS } from './subjects/classicalMechanics/orbitalMechanics/topics';
import { ORBITAL_MECHANICS_EXERCISES } from './subjects/classicalMechanics/orbitalMechanics/exercises';
import { SHM_TOPICS } from './subjects/classicalMechanics/shm/topics';
import { SHM_EXERCISES } from './subjects/classicalMechanics/shm/exercises';
import { DAMPED_FORCED_TOPICS } from './subjects/classicalMechanics/dampedForced/topics';
import { DAMPED_FORCED_EXERCISES } from './subjects/classicalMechanics/dampedForced/exercises';
import { COUPLED_OSCILLATIONS_TOPICS } from './subjects/classicalMechanics/coupledOscillations/topics';
import { COUPLED_OSCILLATIONS_EXERCISES } from './subjects/classicalMechanics/coupledOscillations/exercises';
import { MECHANICAL_WAVES_TOPICS } from './subjects/classicalMechanics/mechanicalWaves/topics';
import { MECHANICAL_WAVES_EXERCISES } from './subjects/classicalMechanics/mechanicalWaves/exercises';
import { ACCELERATING_FRAMES_TOPICS } from './subjects/classicalMechanics/acceleratingFrames/topics';
import { ACCELERATING_FRAMES_EXERCISES } from './subjects/classicalMechanics/acceleratingFrames/exercises';
import { CALCULUS_VARIATIONS_TOPICS } from './subjects/classicalMechanics/calculusVariations/topics';
import { CALCULUS_VARIATIONS_EXERCISES } from './subjects/classicalMechanics/calculusVariations/exercises';
import { LAGRANGIAN_MECHANICS_TOPICS } from './subjects/classicalMechanics/lagrangianMechanics/topics';
import { LAGRANGIAN_MECHANICS_EXERCISES } from './subjects/classicalMechanics/lagrangianMechanics/exercises';
import { SYMMETRY_CONSERVATION_TOPICS } from './subjects/classicalMechanics/symmetryConservation/topics';
import { SYMMETRY_CONSERVATION_EXERCISES } from './subjects/classicalMechanics/symmetryConservation/exercises';
import { HAMILTONIAN_MECHANICS_TOPICS } from './subjects/classicalMechanics/hamiltonianMechanics/topics';
import { HAMILTONIAN_MECHANICS_EXERCISES } from './subjects/classicalMechanics/hamiltonianMechanics/exercises';
import { PERTURBATION_THEORY_TOPICS } from './subjects/classicalMechanics/perturbationTheory/topics';
import { PERTURBATION_THEORY_EXERCISES } from './subjects/classicalMechanics/perturbationTheory/exercises';
import { NONLINEAR_DYNAMICS_TOPICS } from './subjects/classicalMechanics/nonlinearDynamics/topics';
import { NONLINEAR_DYNAMICS_EXERCISES } from './subjects/classicalMechanics/nonlinearDynamics/exercises';
import { CONTINUUM_MECHANICS_TOPICS } from './subjects/classicalMechanics/continuumMechanics/topics';
import { CONTINUUM_MECHANICS_EXERCISES } from './subjects/classicalMechanics/continuumMechanics/exercises';
import { SPECIAL_RELATIVITY_TOPICS } from './subjects/classicalMechanics/specialRelativity/topics';
import { SPECIAL_RELATIVITY_EXERCISES } from './subjects/classicalMechanics/specialRelativity/exercises';
import { STATISTICAL_MECHANICS_TOPICS } from './subjects/classicalMechanics/statisticalMechanics/topics';
import { STATISTICAL_MECHANICS_EXERCISES } from './subjects/classicalMechanics/statisticalMechanics/exercises';
import { NUMERICAL_METHODS_TOPICS } from './subjects/classicalMechanics/numericalMethods/topics';
import { NUMERICAL_METHODS_EXERCISES } from './subjects/classicalMechanics/numericalMethods/exercises';
import { MOLECULAR_DYNAMICS_TOPICS } from './subjects/classicalMechanics/molecularDynamics/topics';
import { MOLECULAR_DYNAMICS_EXERCISES } from './subjects/classicalMechanics/molecularDynamics/exercises';
import { CELESTIAL_MECHANICS_TOPICS } from './subjects/classicalMechanics/celestialMechanics/topics';
import { CELESTIAL_MECHANICS_EXERCISES } from './subjects/classicalMechanics/celestialMechanics/exercises';
import { ADVANCED_RIGID_BODY_TOPICS } from './subjects/classicalMechanics/advancedRigidBody/topics';
import { ADVANCED_RIGID_BODY_EXERCISES } from './subjects/classicalMechanics/advancedRigidBody/exercises';
import { CONTACT_IMPACT_TOPICS } from './subjects/classicalMechanics/contactImpact/topics';
import { CONTACT_IMPACT_EXERCISES } from './subjects/classicalMechanics/contactImpact/exercises';
import { OSCILLATING_COUPLED_TOPICS } from './subjects/classicalMechanics/oscillatingCoupled/topics';
import { OSCILLATING_COUPLED_EXERCISES } from './subjects/classicalMechanics/oscillatingCoupled/exercises';
import { VARIATIONAL_GEOMETRIC_TOPICS } from './subjects/classicalMechanics/variationalGeometric/topics';
import { VARIATIONAL_GEOMETRIC_EXERCISES } from './subjects/classicalMechanics/variationalGeometric/exercises';
import { EM_INTRO_TOPICS } from './subjects/electricityMagnetism/emIntro/topics';
import { EM_INTRO_EXERCISES } from './subjects/electricityMagnetism/emIntro/exercises';
import { EM_MATH_TOOLS_TOPICS } from './subjects/electricityMagnetism/emMathTools/topics';
import { EM_MATH_TOOLS_EXERCISES } from './subjects/electricityMagnetism/emMathTools/exercises';
import { EM_COULOMB_TOPICS } from './subjects/electricityMagnetism/emCoulomb/topics';
import { EM_COULOMB_EXERCISES } from './subjects/electricityMagnetism/emCoulomb/exercises';
import { EM_ELECTRIC_FIELD_TOPICS } from './subjects/electricityMagnetism/emElectricField/topics';
import { EM_ELECTRIC_FIELD_EXERCISES } from './subjects/electricityMagnetism/emElectricField/exercises';

export const SUBJECTS: SubjectItem[] = [
  {
    id: 'classical-mechanics',
    title: 'Classical Mechanics',
    subtitle: 'Motion, Forces, Energy & Spatial Geometry',
    description:
      'Build rock-solid geometric and mathematical intuition for how objects move, interact, balance, and rotate in 2D and 3D space.',
    status: 'available',
    chapterIds: [
      'vectors',
      'kinematics',
      'kinematics-2d',
      'circular-motion',
      'dynamics',
      'common-forces',
      'work-energy',
      'momentum',
      'rotational-motion',
      'torque-angular-momentum',
      'moment-of-inertia',
      'rigid-body-dynamics',
      'statics',
      'elasticity',
      'gravitation',
      'central-force-motion',
      'orbital-mechanics',
      'oscillations',
      'damped-forced-oscillations',
      'coupled-oscillations',
      'mechanical-waves',
      'accelerating-frames',
      'calculus-of-variations',
      'lagrangian-mechanics',
      'symmetry-conservation',
      'hamiltonian-mechanics',
      'perturbation-theory',
      'nonlinear-dynamics-chaos',
      'continuum-mechanics',
      'special-relativity',
      'statistical-mechanics',
      'numerical-methods',
      'molecular-dynamics',
      'celestial-mechanics',
      'advanced-rigid-body-dynamics',
      'contact-impact-mechanics',
      'oscillating-coupled-mechanics',
      'variational-geometric-mechanics',
    ],
    resourceIds: [
      'cm-foundations-text',
      'vector-lab-suite',
      'kinematics-lab-suite',
      'kinematics2d-lab-suite',
      'circular-lab-suite',
      'newtons-laws-lab-suite',
      'common-forces-lab-suite',
      'work-energy-lab-suite',
      'momentum-lab-suite',
      'rotational-lab-suite',
      'torque-angular-lab-suite',
      'moment-of-inertia-lab-suite',
      'rigid-body-lab-suite',
      'statics-lab-suite',
      'elasticity-lab-suite',
      'gravitation-lab-suite',
      'central-force-lab-suite',
      'orbital-mechanics-lab-suite',
      'shm-lab-suite',
      'damped-forced-lab-suite',
      'coupled-oscillations-lab-suite',
      'mechanical-waves-lab-suite',
      'accelerating-frames-lab-suite',
      'calculus-variations-lab-suite',
      'lagrangian-mechanics-lab-suite',
      'symmetry-conservation-lab-suite',
      'hamiltonian-mechanics-lab-suite',
      'perturbation-theory-lab-suite',
      'nonlinear-dynamics-lab-suite',
      'continuum-mechanics-lab-suite',
      'special-relativity-lab-suite',
      'statistical-mechanics-lab-suite',
      'numerical-methods-lab-suite',
      'molecular-dynamics-lab-suite',
      'celestial-mechanics-lab-suite',
      'advanced-rigid-body-lab-suite',
      'contact-impact-lab-suite',
      'oscillating-coupled-lab-suite',
      'variational-geometric-lab-suite',
      'cm-problem-bank',
    ],
    accentColor: '#2563EB',
  },
  {
    id: 'electricity-magnetism',
    title: 'Electricity and Magnetism',
    subtitle: 'Fields, Potential, Circuits & Maxwell’s Equations',
    description:
      'Explore electric charge, Coulomb & Lorentz interactions, electric fields, continuous distributions, dipole mechanics, electric flux, and electromagnetic SI dimensions.',
    status: 'available',
    chapterIds: ['em-intro', 'em-math-tools', 'em-coulomb', 'em-electric-field'],
    resourceIds: [
      'em-foundations-text',
      'em-intro-lab-suite',
      'em-math-tools-lab-suite',
      'em-coulomb-lab-suite',
      'em-electric-field-lab-suite',
      'em-problem-bank',
    ],
    accentColor: '#0284C7',
  },
  {
    id: 'waves-optics',
    title: 'Waves and Optics',
    subtitle: 'Superposition, Interference, Diffraction & Lenses',
    description:
      'Explore traveling waves, standing harmonics, ray tracing, and wave interference patterns.',
    status: 'coming-soon',
    chapterIds: [],
    resourceIds: [],
    accentColor: '#0D9488',
  },
  {
    id: 'thermodynamics',
    title: 'Thermodynamics',
    subtitle: 'Temperature, Heat Engines, Entropy & Kinetic Theory',
    description:
      'Connect microscopic particle collisions to macroscopic pressure-volume cycles and entropy.',
    status: 'coming-soon',
    chapterIds: [],
    resourceIds: [],
    accentColor: '#D97706',
  },
  {
    id: 'modern-physics',
    title: 'Modern Physics',
    subtitle: 'Relativity, Quantum Mechanics & Atomic Structure',
    description:
      'Investigate spacetime intervals, wave-particle duality, potential wells, and atomic transitions.',
    status: 'coming-soon',
    chapterIds: [],
    resourceIds: [],
    accentColor: '#4F46E5',
  },
];

export const LEARNING_RESOURCES: LearningResource[] = [
  {
    id: 'cm-foundations-text',
    subjectId: 'classical-mechanics',
    title: 'Classical Mechanics: Visual Foundations',
    authorOrSource: 'PhysicsKit Curriculum Series',
    type: 'Interactive Textbook',
    description:
      'A structured, intuition-first interactive textbook pairing geometric diagrams with live parameter labs and worked derivations.',
    chapterIds: ['vectors', 'kinematics', 'kinematics-2d', 'circular-motion', 'dynamics', 'common-forces', 'work-energy', 'momentum', 'rotational-motion', 'torque-angular-momentum', 'moment-of-inertia', 'rigid-body-dynamics', 'statics', 'elasticity', 'gravitation', 'central-force-motion', 'orbital-mechanics', 'oscillations', 'damped-forced-oscillations', 'coupled-oscillations', 'mechanical-waves', 'accelerating-frames', 'calculus-of-variations', 'lagrangian-mechanics', 'symmetry-conservation', 'hamiltonian-mechanics', 'perturbation-theory', 'nonlinear-dynamics-chaos', 'continuum-mechanics', 'special-relativity', 'statistical-mechanics', 'numerical-methods', 'molecular-dynamics', 'celestial-mechanics', 'advanced-rigid-body-dynamics', 'contact-impact-mechanics', 'oscillating-coupled-mechanics', 'variational-geometric-mechanics'],
    status: 'available',
  },
  {
    id: 'vector-lab-suite',
    subjectId: 'classical-mechanics',
    title: 'Vector Geometry & Spatial Calculus Lab',
    authorOrSource: 'PhysicsKit Simulation Engine',
    type: 'Simulation Suite',
    description:
      'Eight real-time 2D and 3D interactive mathematical workspaces covering representation, addition, projection, dot products, and cross products.',
    chapterIds: ['vectors'],
    status: 'available',
  },
  {
    id: 'kinematics-lab-suite',
    subjectId: 'classical-mechanics',
    title: '1D Kinematics & Integral Calculus Lab',
    authorOrSource: 'PhysicsKit Simulation Engine',
    type: 'Simulation Suite',
    description:
      'Five interactive 1D motion, secant/tangent slope, area-under-curve, and Riemann integration workspaces.',
    chapterIds: ['kinematics'],
    status: 'available',
  },
  {
    id: 'kinematics2d-lab-suite',
    subjectId: 'classical-mechanics',
    title: '2D Kinematics, Projectile & Circular Lab',
    authorOrSource: 'PhysicsKit Simulation Engine',
    type: 'Simulation Suite',
    description:
      'Four interactive 2D motion labs covering planar r/v/a decomposition, projectile parabolas, circular acceleration, and river-boat relative velocity.',
    chapterIds: ['kinematics-2d'],
    status: 'available',
  },
  {
    id: 'circular-lab-suite',
    subjectId: 'classical-mechanics',
    title: 'Circular, Polar & Coriolis Motion Lab',
    authorOrSource: 'PhysicsKit Simulation Engine',
    type: 'Simulation Suite',
    description:
      'Four interactive labs exploring rotating polar unit vectors, geometric chord limits, angular integral graphs, 3D right-hand rule cross products, spirals, and Rutherford scattering.',
    chapterIds: ['circular-motion'],
    status: 'available',
  },
  {
    id: 'newtons-laws-lab-suite',
    subjectId: 'classical-mechanics',
    title: "Newton's Laws, FBDs & Momentum Conservation Lab",
    authorOrSource: 'PhysicsKit Simulation Engine',
    type: 'Simulation Suite',
    description:
      'Four interactive labs covering force and inertial mass calibration, particle equilibrium, Galilean inertial vs. accelerating frames, momentum formulation F = dp/dt, coupled multi-body systems, friction inclines, Third Law pairs, and conservation of momentum.',
    chapterIds: ['dynamics'],
    status: 'available',
  },
  {
    id: 'common-forces-lab-suite',
    subjectId: 'classical-mechanics',
    title: 'Common Forces, Drag, Pulleys & Curved Motion Lab',
    authorOrSource: 'PhysicsKit Simulation Engine',
    type: 'Simulation Suite',
    description:
      'Four interactive labs covering universal gravitation, two-cable tension, Hooke’s law springs, static/kinetic/rolling friction, linear and quadratic fluid drag, terminal velocity, Atwood machines, multi-strand pulleys, and curved track dynamics.',
    chapterIds: ['common-forces'],
    status: 'available',
  },
  {
    id: 'work-energy-lab-suite',
    subjectId: 'classical-mechanics',
    title: 'Work, Energy, Potential Wells & Effective Potential Lab',
    authorOrSource: 'PhysicsKit Simulation Engine',
    type: 'Simulation Suite',
    description:
      'Four interactive labs exploring constant and variable work, 2D line integrals, potential-energy diagrams and stability, dissipative ramp-spring conservation, power efficiency, and orbital effective potential.',
    chapterIds: ['work-energy'],
    status: 'available',
  },
  {
    id: 'momentum-lab-suite',
    subjectId: 'classical-mechanics',
    title: 'Linear Momentum, Collisions & Rocket Lab',
    authorOrSource: 'PhysicsKit Simulation Engine',
    type: 'Simulation Suite',
    description:
      'Four interactive labs covering time-varying impulse pulses and momentum conservation, 2-body center of mass vs. CM-frame kinematics, 1D/2D collisions with restitution e, ballistic pendulums, and Tsiolkovsky rocket propulsion.',
    chapterIds: ['momentum'],
    status: 'available',
  },
  {
    id: 'rotational-lab-suite',
    subjectId: 'classical-mechanics',
    title: 'Rotational Kinematics, Gear Coupling & Rolling Lab',
    authorOrSource: 'PhysicsKit Simulation Engine',
    type: 'Simulation Suite',
    description:
      'Four interactive labs covering angular kinematics with constant/variable α, rigid-body linear coupling and gear trains, pure vs. slipping rolling motion, and relative rotational frames.',
    chapterIds: ['rotational-motion'],
    status: 'available',
  },
  {
    id: 'torque-angular-lab-suite',
    subjectId: 'classical-mechanics',
    title: 'Torque, Angular Impulse & Conservation Lab',
    authorOrSource: 'PhysicsKit Simulation Engine',
    type: 'Simulation Suite',
    description:
      'Four interactive labs exploring torque and moment-arm geometry, particle angular momentum and origin shifts, orbital + spin decomposition, torque pulses and angular impulse, and skater / bullet–rod / Kepler conservation applications.',
    chapterIds: ['torque-angular-momentum'],
    status: 'available',
  },
  {
    id: 'moment-of-inertia-lab-suite',
    subjectId: 'classical-mechanics',
    title: 'Moment of Inertia, Theorems & Tensor Lab',
    authorOrSource: 'PhysicsKit Simulation Engine',
    type: 'Simulation Suite',
    description:
      'Four interactive labs exploring discrete summation and radius of gyration, Riemann mass integrals, parallel/perpendicular axis theorems, standard shape rolling races, composite cutouts, products of inertia, and the 3D inertia tensor.',
    chapterIds: ['moment-of-inertia'],
    status: 'available',
  },
  {
    id: 'rigid-body-lab-suite',
    subjectId: 'classical-mechanics',
    title: 'Rigid-Body Dynamics, Pendulums, Gyroscopes & Euler Instability Lab',
    authorOrSource: 'PhysicsKit Simulation Engine',
    type: 'Simulation Suite',
    description:
      'Four interactive labs covering König kinetic energy and rolling incline dynamics, physical/Kater and torsional pendulums, gyroscopic precession and nutation, and 3D torque-free Euler / Dzhanibekov intermediate-axis flips.',
    chapterIds: ['rigid-body-dynamics'],
    status: 'available',
  },
  {
    id: 'statics-lab-suite',
    subjectId: 'classical-mechanics',
    title: 'Statics of Particles & Rigid Bodies Lab',
    authorOrSource: 'PhysicsKit Simulation Engine',
    type: 'Simulation Suite',
    description:
      'Four interactive labs covering concurrent force polygons and pure couples, composite cutout centroids and gravity gradients, leaning ladder friction and beam shear/moment diagrams, plus Method of Joints trusses and mechanical stability.',
    chapterIds: ['statics'],
    status: 'available',
  },
  {
    id: 'elasticity-lab-suite',
    subjectId: 'classical-mechanics',
    title: 'Elasticity, Moduli, Bending, Torsion & Buckling Lab',
    authorOrSource: 'PhysicsKit Simulation Engine',
    type: 'Simulation Suite',
    description:
      'Four interactive labs exploring axial stress and Poisson necking, elastic-plastic unloading curves, shear and bulk moduli relations, Euler-Bernoulli beam bending, cylindrical shaft torsion, and Euler column buckling.',
    chapterIds: ['elasticity'],
    status: 'available',
  },
  {
    id: 'gravitation-lab-suite',
    subjectId: 'classical-mechanics',
    title: 'Newtonian Gravitation, Shell Theorem, Gauss & Binding Lab',
    authorOrSource: 'PhysicsKit Simulation Engine',
    type: 'Simulation Suite',
    description:
      'Four interactive labs exploring inverse-square gravity and escape energy wells, continuous rings/disks/rods, Newton’s Shell Theorem and Gauss’s law, Poisson vs. Laplace potential curvature, and planetary gravitational self/binding energy.',
    chapterIds: ['gravitation'],
    status: 'available',
  },
  {
    id: 'central-force-lab-suite',
    subjectId: 'classical-mechanics',
    title: 'Central-Force Orbits, Binet, Bertrand & Scattering Lab',
    authorOrSource: 'PhysicsKit Simulation Engine',
    type: 'Simulation Suite',
    description:
      'Four interactive labs exploring angular momentum conservation and areal sweep, effective potential energy wells, circular orbit stability vs. power exponent n, Binet conics/spirals/harmonic ellipses, Bertrand closure, and Rutherford scattering cross sections.',
    chapterIds: ['central-force-motion'],
    status: 'available',
  },
  {
    id: 'orbital-mechanics-lab-suite',
    subjectId: 'classical-mechanics',
    title: 'Keplerian Orbits, Hohmann Transfers & Three-Body Lab',
    authorOrSource: 'PhysicsKit Simulation Engine',
    type: 'Simulation Suite',
    description:
      'Four interactive labs exploring two-body barycentric reduction, Keplerian conic trajectories and energy, vis-viva and geostationary satellites, Hohmann orbital transfers, restricted three-body Lagrange points L₁–L₅, tidal Roche limits, and apsidal precession.',
    chapterIds: ['orbital-mechanics'],
    status: 'available',
  },
  {
    id: 'shm-lab-suite',
    subjectId: 'classical-mechanics',
    title: 'Simple Harmonic Motion, Pendulums & Lissajous Lab',
    authorOrSource: 'PhysicsKit Simulation Engine',
    type: 'Simulation Suite',
    description:
      'Four interactive labs exploring reference phasor projection and parabolic energy wells, series/parallel and vertical spring systems, simple, physical, and torsional pendulums, generalized SHM coordinates, and collinear beats vs. 2D Lissajous superposition.',
    chapterIds: ['oscillations'],
    status: 'available',
  },
  {
    id: 'damped-forced-lab-suite',
    subjectId: 'classical-mechanics',
    title: 'Damped, Resonance & Mechanical Impedance Lab',
    authorOrSource: 'PhysicsKit Simulation Engine',
    type: 'Simulation Suite',
    description:
      'Four interactive labs exploring underdamped, critically damped, and overdamped motion, logarithmic decrement and Q-factor ringdown, transient + steady forced oscillations, amplitude/phase resonance, absorbed power bandwidth, and complex mechanical impedance.',
    chapterIds: ['damped-forced-oscillations'],
    status: 'available',
  },
  {
    id: 'coupled-oscillations-lab-suite',
    subjectId: 'classical-mechanics',
    title: 'Coupled Oscillations, Normal Modes & Dispersion Lab',
    authorOrSource: 'PhysicsKit Simulation Engine',
    type: 'Simulation Suite',
    description:
      'Four interactive labs exploring two-mass coupled springs and normal coordinates, eigenvalue formulation and M-orthogonality, coupled pendulums, weak-coupling energy beats, and N-particle lattice chains converging toward continuous string harmonics.',
    chapterIds: ['coupled-oscillations'],
    status: 'available',
  },
  {
    id: 'mechanical-waves-lab-suite',
    subjectId: 'classical-mechanics',
    title: 'Mechanical Waves, Acoustics & Dispersion Lab',
    authorOrSource: 'PhysicsKit Simulation Engine',
    type: 'Simulation Suite',
    description:
      'Four interactive wave laboratories covering traveling string waves and energy flux, longitudinal sound and rod acoustics, boundary reflection and standing resonance, and dispersive wave packets, Doppler shifts, and continuous Fourier normal modes.',
    chapterIds: ['mechanical-waves'],
    status: 'available',
  },
  {
    id: 'accelerating-frames-lab-suite',
    subjectId: 'classical-mechanics',
    title: 'Non-Inertial Frames, Coriolis & Foucault Lab',
    authorOrSource: 'PhysicsKit Simulation Engine',
    type: 'Simulation Suite',
    description:
      'Four interactive reference-frame laboratories exploring accelerating elevators and plumb-bob tilts, rotating transport kinematics (centrifugal, Coriolis, and Euler forces), dual-view turntable puck trajectories, and terrestrial Foucault precession, falling-body drift, and cyclones.',
    chapterIds: ['accelerating-frames'],
    status: 'available',
  },
  {
    id: 'calculus-variations-lab-suite',
    subjectId: 'classical-mechanics',
    title: 'Calculus of Variations & Stationary Action Lab',
    authorOrSource: 'PhysicsKit Simulation Engine',
    type: 'Simulation Suite',
    description:
      'Four interactive variational laboratories exploring functional perturbations and the first variation δJ = 0, Bernoulli’s brachistochrone race and Hamilton’s action principle, Dido’s isoperimetric arc and the hanging catenary, and transversality conditions alongside rotating-hoop Lagrangian bifurcations.',
    chapterIds: ['calculus-of-variations'],
    status: 'available',
  },
  {
    id: 'lagrangian-mechanics-lab-suite',
    subjectId: 'classical-mechanics',
    title: 'Lagrangian Mechanics & Analytical Dynamics Lab',
    authorOrSource: 'PhysicsKit Simulation Engine',
    type: 'Simulation Suite',
    description:
      'Four interactive analytical-mechanics laboratories exploring generalized coordinates, virtual work and D’Alembert’s principle, holonomic constraints with Lagrange multipliers, cyclic coordinates and electromagnetic velocity potentials, and coupled spring & double pendulums.',
    chapterIds: ['lagrangian-mechanics'],
    status: 'available',
  },
  {
    id: 'symmetry-conservation-lab-suite',
    subjectId: 'classical-mechanics',
    title: 'Symmetry, Noether’s Theorem & Gauge Invariance Lab',
    authorOrSource: 'PhysicsKit Simulation Engine',
    type: 'Simulation Suite',
    description:
      'Four interactive laboratories connecting continuous transformations and Noether’s theorem, time/space/rotational symmetry breaking, electromagnetic gauge invariance, and generalized conservation laws including the Laplace–Runge–Lenz vector and helical screw charges.',
    chapterIds: ['symmetry-conservation'],
    status: 'available',
  },
  {
    id: 'hamiltonian-mechanics-lab-suite',
    subjectId: 'classical-mechanics',
    title: 'Hamiltonian Phase Space, Poisson & Symplectic Lab',
    authorOrSource: 'PhysicsKit Simulation Engine',
    type: 'Simulation Suite',
    description:
      'Four interactive laboratories exploring Legendre transformations and phase portraits, Liouville phase-area conservation under symplectic Verlet integration, canonical transformations and action-angle variables, plus Hamilton–Jacobi wavefronts and Poisson brackets.',
    chapterIds: ['hamiltonian-mechanics'],
    status: 'available',
  },
  {
    id: 'perturbation-theory-lab-suite',
    subjectId: 'classical-mechanics',
    title: 'Asymptotic, Lindstedt & Nonlinear Resonance Lab',
    authorOrSource: 'PhysicsKit Simulation Engine',
    type: 'Simulation Suite',
    description:
      'Four interactive laboratories exploring regular vs. secular divergence, Lindstedt–Poincaré strained time and two-timing Van der Pol envelopes, canonical perturbation S₁ and adiabatic action invariants, plus driven Duffing resonance hysteresis.',
    chapterIds: ['perturbation-theory'],
    status: 'available',
  },
  {
    id: 'nonlinear-dynamics-lab-suite',
    subjectId: 'classical-mechanics',
    title: 'Phase Space, Bifurcation & Chaos Lab',
    authorOrSource: 'PhysicsKit Simulation Engine',
    type: 'Simulation Suite',
    description:
      'Four interactive laboratories exploring Jacobian stability and limit cycles, saddle-node/pitchfork/Hopf bifurcations, Lorenz butterfly divergence and Feigenbaum logistic cobwebs, plus driven pendulums, double pendulums, and KAM tori.',
    chapterIds: ['nonlinear-dynamics-chaos'],
    status: 'available',
  },
  {
    id: 'continuum-mechanics-lab-suite',
    subjectId: 'classical-mechanics',
    title: 'Continuum Deformation, Stress & Fluid Lab',
    authorOrSource: 'PhysicsKit Simulation Engine',
    type: 'Simulation Suite',
    description:
      'Four interactive laboratories exploring deformation gradients and Green–Lagrange strain, Cauchy cut-plane tractions and Mohr circles, Venturi Bernoulli pressure and Rankine vortices, plus viscous Navier–Stokes channel flow and elastic P/S waves.',
    chapterIds: ['continuum-mechanics'],
    status: 'available',
  },
  {
    id: 'special-relativity-lab-suite',
    subjectId: 'classical-mechanics',
    title: 'Spacetime, Lorentz Boosts & Relativistic Mechanics Lab',
    authorOrSource: 'PhysicsKit Simulation Engine',
    type: 'Simulation Suite',
    description:
      'Four interactive laboratories exploring Minkowski spacetime geometry and Lorentz boosts, animated light-clock time dilation and length contraction, relativistic velocity addition and momentum γm₀v, plus the energy-momentum mass shell and hyperbolic particle dynamics.',
    chapterIds: ['special-relativity'],
    status: 'available',
  },
  {
    id: 'statistical-mechanics-lab-suite',
    subjectId: 'classical-mechanics',
    title: 'Statistical Ensembles, Liouville Flow & Entropy Lab',
    authorOrSource: 'PhysicsKit Simulation Engine',
    type: 'Simulation Suite',
    description:
      'Four interactive laboratories exploring incompressible Liouville phase-space evolution, microcanonical/canonical/grand-canonical partition sums, Maxwell-Boltzmann speed distributions and equipartition modes, plus ergodic torus exploration and Boltzmann entropy relaxation.',
    chapterIds: ['statistical-mechanics'],
    status: 'available',
  },
  {
    id: 'numerical-methods-lab-suite',
    subjectId: 'classical-mechanics',
    title: 'Numerical Integration, Symplectic Verlet & Chaos Lab',
    authorOrSource: 'PhysicsKit Simulation Engine',
    type: 'Simulation Suite',
    description:
      'Four interactive computational laboratories comparing Euler, Modified Euler, and RK4 stability, adaptive step-size control on stiff Van der Pol oscillators, symplectic Verlet vs. RK4 long-term energy preservation, plus Kepler orbit precession and double-pendulum Lyapunov divergence.',
    chapterIds: ['numerical-methods'],
    status: 'available',
  },
  {
    id: 'molecular-dynamics-lab-suite',
    subjectId: 'classical-mechanics',
    title: 'Classical Molecular Dynamics Simulation Lab',
    authorOrSource: 'PhysicsKit Simulation Engine',
    type: 'Simulation Suite',
    description:
      'Four interactive atomistic laboratories exploring Lennard-Jones and screened Coulomb forces, periodic boundary conditions with Verlet neighbor lists, Berendsen/Langevin thermostats and NPT barostats, plus radial distribution g(r) and diffusive mean-square displacement.',
    chapterIds: ['molecular-dynamics'],
    status: 'available',
  },
  {
    id: 'celestial-mechanics-lab-suite',
    subjectId: 'classical-mechanics',
    title: 'Celestial Mechanics & Three-Body Lab',
    authorOrSource: 'PhysicsKit Simulation Engine',
    type: 'Simulation Suite',
    description:
      'Four interactive astrodynamics laboratories exploring 2/3/N-body gravitational choreography, CR3BP Lagrange equilibria and Hill zero-velocity regions, rigid vs. fluid Roche disruption with tidal bulges, plus J₂/Kozai secular cycles, orbital resonances, and Gladman Hill stability.',
    chapterIds: ['celestial-mechanics'],
    status: 'available',
  },
  {
    id: 'advanced-rigid-body-lab-suite',
    subjectId: 'classical-mechanics',
    title: 'Advanced Rigid-Body & Gyroscopic Dynamics Lab',
    authorOrSource: 'PhysicsKit Simulation Engine',
    type: 'Simulation Suite',
    description:
      'Four interactive 3D rotational dynamics laboratories exploring SO(3) rotation matrices, Euler gimbal lock, singularity-free quaternion SLERP, Poinsot inertia ellipsoids and Dzhanibekov intermediate-axis flips, heavy symmetric top nutation wells, and Explorer-1 / reaction-wheel aerospace attitude control.',
    chapterIds: ['advanced-rigid-body-dynamics'],
    status: 'available',
  },
  {
    id: 'contact-impact-lab-suite',
    subjectId: 'classical-mechanics',
    title: 'Contact and Impact Mechanics Lab',
    authorOrSource: 'PhysicsKit Simulation Engine',
    type: 'Simulation Suite',
    description:
      'Four interactive nonsmooth mechanics laboratories exploring Signorini unilateral complementarity and Coulomb friction cones, Darboux–Keller impulse trajectories across Newton/Poisson/Stronge restitution laws, simultaneous multi-body Delassus LCP cradle impacts, and rolling-slipping kinematics.',
    chapterIds: ['contact-impact-mechanics'],
    status: 'available',
  },
  {
    id: 'oscillating-coupled-lab-suite',
    subjectId: 'classical-mechanics',
    title: 'Mechanics of Oscillating & Coupled Systems Lab',
    authorOrSource: 'PhysicsKit Simulation Engine',
    type: 'Simulation Suite',
    description:
      'Four interactive laboratories covering Mathieu parametric resonance & Ince–Strutt tongues, Duffing hysteresis backbones & Van der Pol limit cycles, coupled nonlinear oscillators & Adler phase synchronization, and Poincaré Floquet unit-disk stability.',
    chapterIds: ['oscillating-coupled-mechanics'],
    status: 'available',
  },
  {
    id: 'variational-geometric-lab-suite',
    subjectId: 'classical-mechanics',
    title: 'Variational & Geometric Mechanics Lab',
    authorOrSource: 'PhysicsKit Simulation Engine',
    type: 'Simulation Suite',
    description:
      'Four interactive geometric mechanics laboratories exploring Hamilton fixed-endpoint stationary action and Jacobi–Maupertuis conformal geodesics, Routhian cyclic reduction and quotient shape wells, symplectic 2-form area preservation vs. Lie–Poisson Casimir rigid-body flow, and Liouville–Arnold invariant tori with Hannay/Foucault geometric phases.',
    chapterIds: ['variational-geometric-mechanics'],
    status: 'available',
  },
  {
    id: 'cm-problem-bank',
    subjectId: 'classical-mechanics',
    title: 'Applied Mechanics Problem Companion',
    authorOrSource: 'PhysicsKit Assessment Bank',
    type: 'Problem Bank',
    description:
      'Graded conceptual, numerical, and diagram exercises calibrated across Easy, Medium, and Hard difficulty tiers.',
    chapterIds: ['vectors', 'kinematics', 'kinematics-2d', 'circular-motion', 'dynamics', 'common-forces', 'work-energy', 'momentum', 'rotational-motion', 'torque-angular-momentum', 'moment-of-inertia', 'rigid-body-dynamics', 'statics', 'elasticity', 'gravitation', 'central-force-motion', 'orbital-mechanics', 'oscillations', 'damped-forced-oscillations', 'coupled-oscillations', 'mechanical-waves', 'accelerating-frames', 'calculus-of-variations', 'lagrangian-mechanics', 'symmetry-conservation', 'hamiltonian-mechanics', 'perturbation-theory', 'nonlinear-dynamics-chaos', 'continuum-mechanics', 'special-relativity', 'statistical-mechanics', 'numerical-methods', 'molecular-dynamics', 'celestial-mechanics', 'advanced-rigid-body-dynamics', 'contact-impact-mechanics', 'oscillating-coupled-mechanics', 'variational-geometric-mechanics'],
    status: 'available',
  },
  {
    id: 'em-foundations-text',
    subjectId: 'electricity-magnetism',
    title: 'Foundations of Classical Electromagnetism',
    authorOrSource: 'PhysicsKit Open Curriculum',
    type: 'Interactive Textbook',
    description:
      'Structured visual derivations of charge conservation & quantization, vector calculus & curvilinear coordinates, Coulomb & Lorentz forces, electric fields, continuous charge geometries, dipole dynamics, and electric flux.',
    chapterIds: ['em-intro', 'em-math-tools', 'em-coulomb', 'em-electric-field'],
    status: 'available',
  },
  {
    id: 'em-intro-lab-suite',
    subjectId: 'electricity-magnetism',
    title: 'Introduction to Electricity & Magnetism Lab',
    authorOrSource: 'PhysicsKit Simulation Engine',
    type: 'Simulation Suite',
    description:
      'Four interactive laboratories covering charge quantization & sphere redistribution, Coulomb vs. gravity and Lorentz trajectories, SI dimensional synthesis (ε₀, μ₀, c, Z₀), and relativistic E–B Lorentz boosts.',
    chapterIds: ['em-intro'],
    status: 'available',
  },
  {
    id: 'em-math-tools-lab-suite',
    subjectId: 'electricity-magnetism',
    title: 'Mathematical Tools for Electromagnetism Lab',
    authorOrSource: 'PhysicsKit Simulation Engine',
    type: 'Simulation Suite',
    description:
      'Four interactive laboratories exploring Gauss/Stokes disk integral parity, orthogonal Cartesian/cylindrical/spherical metrics, Dirac delta/Fourier/phasor synthesis, and 2D Poisson/Laplace & Helmholtz decompositions.',
    chapterIds: ['em-math-tools'],
    status: 'available',
  },
  {
    id: 'em-coulomb-lab-suite',
    subjectId: 'electricity-magnetism',
    title: "Electric Charge & Coulomb's Law Lab",
    authorOrSource: 'PhysicsKit Simulation Engine',
    type: 'Simulation Suite',
    description:
      'Four interactive laboratories exploring charge quantization & friction/conduction/induction transfer, 2D vector superposition, continuous line/disk/sphere integrations, and electrostatic equilibrium & inkjet deflection.',
    chapterIds: ['em-coulomb'],
    status: 'available',
  },
  {
    id: 'em-electric-field-lab-suite',
    subjectId: 'electricity-magnetism',
    title: 'Electric Field Lab',
    authorOrSource: 'PhysicsKit Simulation Engine',
    type: 'Simulation Suite',
    description:
      'Four interactive laboratories exploring multi-charge E-field superposition, continuous rod/ring/disk/line/sheet/sphere fields, electric dipole torque & gradient forces, and electric field lines & flux.',
    chapterIds: ['em-electric-field'],
    status: 'available',
  },
  {
    id: 'em-problem-bank',
    subjectId: 'electricity-magnetism',
    title: 'Electromagnetism Problem Companion',
    authorOrSource: 'PhysicsKit Assessment Bank',
    type: 'Problem Bank',
    description:
      'Graded conceptual, numerical, and diagram exercises spanning charge foundations, vector calculus theorems, Coulomb superposition, continuous charge distributions, dipole mechanics, and electric flux.',
    chapterIds: ['em-intro', 'em-math-tools', 'em-coulomb', 'em-electric-field'],
    status: 'available',
  },
];

export const CHAPTERS: ChapterItem[] = [
  {
    id: 'vectors',
    subjectId: 'classical-mechanics',
    resourceId: 'cm-foundations-text',
    number: 1,
    title: 'Vectors',
    summary:
      'Master directional quantities in 2D and 3D space—from graphical arrows and trigonometric components to unit vectors, dot products, and 3D cross products.',
    estimatedMinutes: 90,
    status: 'available',
    learningObjectives: [
      'Distinguish scalar quantities from directional vector quantities in physical contexts.',
      'Convert fluently between polar (magnitude, angle) and Cartesian (Ax, Ay) coordinates.',
      'Combine and subtract vectors both geometrically (head-to-tail, parallelogram) and algebraically.',
      'Resolve any vector into orthogonal rectangular components and express it with unit vectors i, j, k.',
      'Compute and physically interpret dot products (work, projection) and 3D cross products (torque, right-hand rule).',
    ],
    keyEquations: [
      {
        label: 'Magnitude & Angle',
        latex: 'A = \\sqrt{A_x^2 + A_y^2}, \\quad \\theta = \\operatorname{atan2}(A_y, A_x)',
        meaning: 'Links rectangular coordinates to arrow length and direction.',
      },
      {
        label: 'Vector Resolution',
        latex: 'A_x = A\\cos\\theta, \\quad A_y = A\\sin\\theta',
        meaning: 'Projects a vector onto perpendicular horizontal and vertical axes.',
      },
      {
        label: 'Vector Addition',
        latex: 'R_x = A_x + B_x, \\quad R_y = A_y + B_y, \\quad R = \\sqrt{R_x^2 + R_y^2}',
        meaning: 'Computes the resultant vector from independent axis sums.',
      },
      {
        label: 'Unit Vector Form',
        latex: '\\vec{A} = A_x\\hat{i} + A_y\\hat{j} + A_z\\hat{k}',
        meaning: 'Expresses any 3D vector as a linear combination of standard basis unit vectors.',
      },
      {
        label: 'Dot Product',
        latex: '\\vec{A} \\cdot \\vec{B} = |\\vec{A}||\\vec{B}|\\cos\\theta = A_x B_x + A_y B_y',
        meaning: 'Measures directional alignment; fundamental to mechanical work.',
      },
      {
        label: 'Cross Product',
        latex: '|\\vec{A} \\times \\vec{B}| = |\\vec{A}||\\vec{B}|\\sin\\theta',
        meaning: 'Produces a perpendicular 3D vector scaled by the spanned parallelogram area.',
      },
    ],
    topicIds: VECTORS_TOPICS.map((t) => t.id),
    simulationIds: [
      'representation',
      'addition',
      'subtraction',
      'resolution',
      'unit-vectors',
      'dot-product',
      'cross-product',
      'displacement',
    ],
    modules: [
      ...VECTORS_TOPICS.map((t) => ({
        id: `mod-${t.id}`,
        kind: 'lesson' as const,
        title: `${t.order}. ${t.title}`,
        refId: t.id,
      })),
      {
        id: 'mod-vec-lab',
        kind: 'simulation',
        title: 'Interactive Vector Simulation Lab',
        refId: 'representation',
      },
      {
        id: 'mod-vec-practice',
        kind: 'exercise-set',
        title: 'Vectors Practice & Quiz Set',
        refId: 'vectors',
      },
    ],
  },
  {
    id: 'kinematics',
    subjectId: 'classical-mechanics',
    resourceId: 'cm-foundations-text',
    number: 2,
    title: 'One Dimensional Kinematics',
    summary:
      'Describe straight-line motion through position, time intervals, displacement, secant/tangent velocity and acceleration, constant-a equations, graph areas, and definite/indefinite integrals.',
    estimatedMinutes: 110,
    status: 'available',
    learningObjectives: [
      'Distinguish signed 1D position coordinates, elapsed time intervals, displacement, and total distance traveled.',
      'Connect average velocity and average acceleration (secant slopes) to instantaneous derivatives (tangent slopes).',
      'Predict speeding up vs. slowing down from the relative algebraic signs of velocity and acceleration.',
      'Derive and apply constant-acceleration kinematics via rectangle + triangle areas under a–t and v–t graphs.',
      'Use indefinite and definite integrals (and Riemann sums) of a(t) and v(t) to recover Δv and Δx for varying acceleration.',
    ],
    keyEquations: [
      {
        label: 'Displacement & Time Interval',
        latex: '\\Delta x = x_2 - x_1, \\quad \\Delta t = t_2 - t_1',
        meaning: 'Signed net position change and elapsed duration between two clock readings.',
      },
      {
        label: 'Average & Instantaneous Velocity',
        latex: 'v_{\\text{avg}} = \\frac{\\Delta x}{\\Delta t}, \\quad v(t) = \\frac{dx}{dt}',
        meaning: 'Secant slope across an interval vs. tangent slope at an instant.',
      },
      {
        label: 'Average & Instantaneous Acceleration',
        latex: 'a_{\\text{avg}} = \\frac{\\Delta v}{\\Delta t}, \\quad a(t) = \\frac{dv}{dt} = \\frac{d^2x}{dt^2}',
        meaning: 'Rate of change of velocity; governs whether speed grows or diminishes.',
      },
      {
        label: 'Constant Acceleration Kinematics',
        latex: 'v = v_0 + at, \\quad x = x_0 + v_0t + \\tfrac{1}{2}at^2, \\quad v^2 = v_0^2 + 2a\\Delta x',
        meaning: 'Exact motion equations when acceleration is uniform in time.',
      },
      {
        label: 'Change of Velocity as Integral',
        latex: '\\Delta v = v(t_2) - v(t_1) = \\int_{t_1}^{t_2} a(t)\\,dt',
        meaning: 'Signed area under the acceleration–time curve.',
      },
      {
        label: 'Displacement as Integral',
        latex: '\\Delta x = x(t_2) - x(t_1) = \\int_{t_1}^{t_2} v(t)\\,dt',
        meaning: 'Signed area under the velocity–time curve (distinct from total distance ∫|v(t)|dt).',
      },
    ],
    topicIds: KINEMATICS_TOPICS.map((t) => t.id),
    simulationIds: [
      'kinematics-motion',
      'kinematics-velocity',
      'kinematics-acceleration',
      'kinematics-constant-accel',
      'kinematics-integrals',
    ],
    modules: [
      ...KINEMATICS_TOPICS.map((t) => ({
        id: `mod-${t.id}`,
        kind: 'lesson' as const,
        title: `${t.sectionNumber ?? `${t.order}.`} ${t.title}`,
        refId: t.id,
      })),
      {
        id: 'mod-kin-lab',
        kind: 'simulation',
        title: 'Interactive 1D Kinematics Lab',
        refId: 'kinematics-motion',
      },
      {
        id: 'mod-kin-practice',
        kind: 'exercise-set',
        title: '1D Kinematics Practice & Quiz Set',
        refId: 'kinematics',
      },
    ],
  },
  {
    id: 'kinematics-2d',
    subjectId: 'classical-mechanics',
    resourceId: 'cm-foundations-text',
    number: 3,
    title: 'Two Dimensional Kinematics',
    summary:
      'Extend motion into a plane using position, displacement, tangent velocity, parallel/perpendicular acceleration, parabolic projectile flight, circular motion, and 2D relative velocity.',
    estimatedMinutes: 115,
    status: 'available',
    learningObjectives: [
      'Analyze curved planar motion by separating independent x(t) and y(t) equations sharing clock time t.',
      'Connect chord displacement Δr and average velocity v_avg to tangent instantaneous velocity v(t) = dr/dt.',
      'Decompose acceleration into speed-changing a_∥ and trajectory-curving a_⊥ components.',
      'Derive and apply projectile trajectory y(x), flight time, peak height H_max, and horizontal range R.',
      'Compute centripetal and tangential acceleration in uniform/non-uniform circular motion and transform velocities across frames.',
    ],
    keyEquations: [
      {
        label: 'Planar Position & Velocity',
        latex: '\\vec{r}(t) = x(t)\\hat{i} + y(t)\\hat{j}, \\quad \\vec{v}(t) = \\frac{d\\vec{r}}{dt}',
        meaning: 'Locates a particle in 2D and gives its tangent velocity vector.',
      },
      {
        label: 'Acceleration Decomposition',
        latex: '\\vec{a} = \\vec{a}_\\parallel + \\vec{a}_\\perp, \\quad a_\\parallel = \\frac{dv}{dt}, \\; a_\\perp = \\frac{v^2}{R_{\\text{curv}}}',
        meaning: 'Separates speed-changing acceleration from direction-bending acceleration.',
      },
      {
        label: 'Parabolic Projectile Path',
        latex: 'y(x) = y_0 + (\\tan\\theta_0)x - \\frac{g x^2}{2v_0^2\\cos^2\\theta_0}',
        meaning: 'Exact quadratic trajectory obtained by eliminating time t.',
      },
      {
        label: 'Level-Ground Range & Peak Height',
        latex: 'R = \\frac{v_0^2\\sin(2\\theta_0)}{g}, \\quad H_{\\max} = \\frac{v_0^2\\sin^2\\theta_0}{2g}',
        meaning: 'Horizontal landing span and apex elevation over flat terrain.',
      },
      {
        label: 'Circular Motion Acceleration',
        latex: 'a_c = \\frac{v^2}{R}, \\quad |\\vec{a}| = \\sqrt{a_c^2 + a_t^2}',
        meaning: 'Inward centripetal pull combined orthogonally with tangential speed change.',
      },
      {
        label: '2D Relative Velocity',
        latex: '\\vec{v}_{PA} = \\vec{v}_{PB} + \\vec{v}_{BA}',
        meaning: 'Galilean velocity addition across moving 2D reference frames.',
      },
    ],
    topicIds: KINEMATICS_2D_TOPICS.map((t) => t.id),
    simulationIds: [
      'kinematics2d-vectors',
      'kinematics2d-projectile',
      'kinematics2d-circular',
      'kinematics2d-relative',
    ],
    modules: [
      ...KINEMATICS_2D_TOPICS.map((t) => ({
        id: `mod-${t.id}`,
        kind: 'lesson' as const,
        title: `${t.sectionNumber ?? `${t.order}.`} ${t.title}`,
        refId: t.id,
      })),
      {
        id: 'mod-kin2d-lab',
        kind: 'simulation',
        title: 'Interactive 2D Kinematics Lab',
        refId: 'kinematics2d-projectile',
      },
      {
        id: 'mod-kin2d-practice',
        kind: 'exercise-set',
        title: '2D Kinematics Practice & Quiz Set',
        refId: 'kinematics-2d',
      },
    ],
  },
  {
    id: 'circular-motion',
    subjectId: 'classical-mechanics',
    resourceId: 'cm-foundations-text',
    number: 4,
    title: 'Circular Motion',
    summary:
      'Master central motion, rotating polar unit vectors, geometric velocity and radial acceleration derivations, 3D right-hand angular vectors, angular integration, and Coriolis spiral kinematics.',
    estimatedMinutes: 125,
    status: 'available',
    learningObjectives: [
      'Classify central conic orbits (circular, elliptical, parabolic, and hyperbolic Rutherford scattering) governed by $F_r = m a_r$.',
      'Use rotating polar unit vectors $\\hat{r}$ and $\\hat{\\theta}$ and their derivatives to derive $\\vec{v} = R\\omega\\hat{\\theta}$ and $\\vec{a} = -R\\omega^2\\hat{r} + R\\alpha\\hat{\\theta}$.',
      'Prove circular speed $v = R\\omega$ and centripetal acceleration $|a_r| = v^2/R$ geometrically using isosceles position and velocity triangles.',
      'Apply 3D right-handed angular velocity $\\vec{\\omega}$ and angular acceleration $\\vec{\\alpha}$ via $\\vec{v} = \\vec{\\omega} \\times \\vec{r}$ and integrate $\\alpha(t) \\to \\omega(t) \\to \\theta(t)$.',
      'Derive full polar acceleration on non-circular and spiral trajectories, identifying the transverse Coriolis term $2\\dot{r}\\dot{\\theta}\\hat{\\theta}$.',
    ],
    keyEquations: [
      {
        label: 'Polar Basis Derivatives',
        latex: '\\frac{d\\hat{r}}{dt} = \\dot{\\theta}\\hat{\\theta}, \\quad \\frac{d\\hat{\\theta}}{dt} = -\\dot{\\theta}\\hat{r}',
        meaning: 'Time rates of change of the rotating polar unit vectors.',
      },
      {
        label: 'Circular Kinematics (Constant R)',
        latex: '\\vec{v} = R\\omega\\hat{\\theta}, \\quad \\vec{a} = -R\\omega^2\\hat{r} + R\\alpha\\hat{\\theta}',
        meaning: 'Separates inward radial acceleration from tangential speed-changing acceleration.',
      },
      {
        label: 'Period & Frequency (UCM)',
        latex: 'T = \\frac{1}{f} = \\frac{2\\pi}{\\omega} = \\frac{2\\pi R}{v}, \\quad |a_r| = 4\\pi^2 f^2 R',
        meaning: 'Connects rotational cycle time and frequency to orbital speed and centripetal pull.',
      },
      {
        label: '3D Right-Hand Angular Vectors',
        latex: '\\vec{v} = \\vec{\\omega} \\times \\vec{r}, \\quad \\vec{a} = \\vec{\\alpha} \\times \\vec{r} + \\vec{\\omega} \\times (\\vec{\\omega} \\times \\vec{r})',
        meaning: 'Expresses circular velocity and acceleration cleanly in 3D right-handed coordinates.',
      },
      {
        label: 'Angular Integration',
        latex: '\\omega(t) = \\omega_0 + \\int_0^t \\alpha(t\')\\,dt\', \\quad \\theta(t) = \\theta_0 + \\int_0^t \\omega(t\')\\,dt\'',
        meaning: 'Recovers angular velocity and swept angle for time-varying angular acceleration.',
      },
      {
        label: 'Non-Circular Polar & Coriolis Acceleration',
        latex: '\\vec{a} = (\\ddot{r} - r\\dot{\\theta}^2)\\hat{r} + (r\\ddot{\\theta} + 2\\dot{r}\\dot{\\theta})\\hat{\\theta}',
        meaning: 'General planar polar acceleration featuring centripetal −rθ̇² and Coriolis 2ṙθ̇ terms.',
      },
    ],
    topicIds: CIRCULAR_MOTION_TOPICS.map((t) => t.id),
    simulationIds: [
      'circular-polar-vectors',
      'circular-accel-integral',
      'circular-angular-3d',
      'circular-central-coriolis',
    ],
    modules: [
      ...CIRCULAR_MOTION_TOPICS.map((t) => ({
        id: `mod-${t.id}`,
        kind: 'lesson' as const,
        title: `${t.sectionNumber ?? `${t.order}.`} ${t.title}`,
        refId: t.id,
      })),
      {
        id: 'mod-circ-lab',
        kind: 'simulation',
        title: 'Interactive Circular Motion Lab',
        refId: 'circular-polar-vectors',
      },
      {
        id: 'mod-circ-practice',
        kind: 'exercise-set',
        title: 'Circular Motion Practice & Quiz Set',
        refId: 'circular-motion',
      },
    ],
  },
  {
    id: 'dynamics',
    subjectId: 'classical-mechanics',
    resourceId: 'cm-foundations-text',
    number: 5,
    title: "Newton's Laws of Motion",
    summary:
      'Master the concept of force, inertial reference frames, Newton’s three laws, momentum formulation F = dp/dt, conservation of momentum, action-reaction pairs, fundamental mechanical forces, free-body diagrams, equilibrium, coupled systems, and dynamics applications.',
    estimatedMinutes: 145,
    status: 'available',
    learningObjectives: [
      'Define force operationally (F = m_s a_s), distinguish inertial from non-inertial frames, and apply Newton’s three laws of motion.',
      'Connect F_net = dp/dt and impulse I = Δp to conservation of total linear momentum in isolated collisions and recoil.',
      'Identify true action-reaction pairs cleanly and model gravity, normal support, rope tension, friction (μ_s, μ_k), and elastic springs.',
      'Construct clean free-body diagrams (FBDs) to solve particle equilibrium (ΣF = 0) and coupled multiple-force systems.',
      'Apply Newton’s laws systematically to rough inclined planes, elevator apparent weight N = m(g + a_y), and constraint pressure.',
    ],
    keyEquations: [
      {
        label: 'Operational Force & Newton’s Second Law',
        latex: '\\vec{F}_{\\text{net}} = \\sum \\vec{F}_i = m\\vec{a}, \\quad m_{\\text{in}} = m_s\\frac{a_s}{a_{\\text{in}}}',
        meaning: 'Links net external force to acceleration and calibrates inertial mass.',
      },
      {
        label: 'Galilean Frame Transformation',
        latex: '\\vec{v}\' = \\vec{v} - \\vec{V}_{\\text{frame}}, \\quad \\vec{a}\' = \\vec{a} - \\vec{A}_{\\text{frame}}',
        meaning: 'Acceleration is invariant across inertial frames; accelerating frames introduce −m A_frame.',
      },
      {
        label: 'Momentum Formulation & Conservation',
        latex: '\\vec{F}_{\\text{net}} = \\frac{d\\vec{p}}{dt}, \\quad \\sum \\vec{p}_i = \\sum \\vec{p}_f \\;(\\vec{F}_{\\text{ext}} = \\vec{0})',
        meaning: 'Impulse equals momentum change; isolated systems preserve total linear momentum.',
      },
      {
        label: "Newton's Third Law (Action–Reaction)",
        latex: '\\vec{F}_{1,2} = -\\vec{F}_{2,1}',
        meaning: 'Equal and opposite forces act on distinct interacting bodies.',
      },
      {
        label: 'Particle Equilibrium & Friction',
        latex: '\\sum \\vec{F} = \\vec{0}, \\quad f_s \\le \\mu_s N, \\quad f_k = \\mu_k N',
        meaning: 'Zero acceleration requires closed force balance; static and kinetic friction oppose sliding.',
      },
      {
        label: 'Inclines, Coupled Blocks & Apparent Weight',
        latex: 'a_\\parallel = g(\\sin\\theta - \\mu_k\\cos\\theta), \\quad N_{\\text{elev}} = m(g + a_y)',
        meaning: 'Core FBD solutions for ramps with friction and accelerating elevators.',
      },
    ],
    topicIds: NEWTONS_LAWS_TOPICS.map((t) => t.id),
    simulationIds: [
      'newton-force-mass',
      'newton-inertial-frames',
      'newton-impulse-constraints',
      'newton-third-law',
    ],
    modules: [
      ...NEWTONS_LAWS_TOPICS.map((t) => ({
        id: `mod-${t.id}`,
        kind: 'lesson' as const,
        title: `${t.sectionNumber ?? `${t.order}.`} ${t.title}`,
        refId: t.id,
      })),
      {
        id: 'mod-newton-lab',
        kind: 'simulation',
        title: "Interactive Newton's Laws Lab",
        refId: 'newton-force-mass',
      },
      {
        id: 'mod-newton-practice',
        kind: 'exercise-set',
        title: "Newton's Laws Practice & Quiz Set",
        refId: 'dynamics',
      },
    ],
  },
  {
    id: 'common-forces',
    subjectId: 'classical-mechanics',
    resourceId: 'cm-foundations-text',
    number: 6,
    title: 'Common Forces and Their Applications',
    summary:
      'Master gravitational attraction, weight and normal reactions, cable tension, Hooke’s law springs, static/kinetic/rolling friction, linear and quadratic fluid drag, terminal velocity, inclined planes, connected bodies, pulley hoists, Atwood machines, curved tracks, and constraint forces.',
    estimatedMinutes: 170,
    status: 'available',
    learningObjectives: [
      'Apply Newton’s universal gravitation F = Gm₁m₂/r², contrast weight mg with normal reaction N, and solve two-cable tension equilibrium.',
      'Model Hooke’s law restoring forces Fₛ = −kΔx alongside static, kinetic, and rolling friction regimes.',
      'Solve linear (Fdrag = bv) and quadratic (Fdrag = cv²) fluid resistance equations to predict exponential/tanh growth toward terminal velocity vₜ.',
      'Solve inclined-plane systems, half-Atwood connected bodies, multi-strand pulleys (IMA = n), and ideal Atwood machines.',
      'Determine surface contact reactions on hill crests, valley dips, vertical loops, and banked curves using radial Newton II.',
    ],
    keyEquations: [
      {
        label: 'Gravitation, Springs & Friction',
        latex: 'F_g = \\frac{Gm_1 m_2}{r^2}, \\quad F_s = -k\\Delta x, \\quad f_s \\le \\mu_s N, \\; f_k = \\mu_k N',
        meaning: 'Core force laws for gravity, elastic springs, and dry surface friction.',
      },
      {
        label: 'Linear & Quadratic Fluid Drag',
        latex: 'v_{\\text{lin}}(t) = v_t(1 - e^{-t/\\tau}), \\quad v_{\\text{quad}}(t) = v_t\\tanh(t/\\tau_q)',
        meaning: 'Velocity approaches terminal equilibrium when fluid drag balances weight.',
      },
      {
        label: 'Atwood Machine & Pulleys',
        latex: 'a = \\frac{m_2 - m_1}{m_1 + m_2}g, \\quad T = \\frac{2m_1 m_2}{m_1 + m_2}g, \\quad F_{\\text{ideal}} = \\frac{mg}{n}',
        meaning: 'Exact coupled mass dynamics and multi-strand mechanical advantage.',
      },
      {
        label: 'Curved Tracks & Total Contact',
        latex: 'N_{\\text{crest}} = m\\!\\left(g - \\frac{v^2}{R}\\right), \\quad v_{\\text{bank}} = \\sqrt{gR\\tan\\theta}',
        meaning: 'Radial constraint support over hills, dips, and banked roadway turns.',
      },
    ],
    topicIds: COMMON_FORCES_TOPICS.map((t) => t.id),
    simulationIds: [
      'forces-gravity-tension',
      'forces-spring-friction',
      'forces-drag-terminal',
      'forces-pulley-curved',
    ],
    modules: [
      ...COMMON_FORCES_TOPICS.map((t) => ({
        id: `mod-${t.id}`,
        kind: 'lesson' as const,
        title: `${t.sectionNumber ?? `${t.order}.`} ${t.title}`,
        refId: t.id,
      })),
      {
        id: 'mod-cf-lab',
        kind: 'simulation',
        title: 'Interactive Common Forces Lab',
        refId: 'forces-gravity-tension',
      },
      {
        id: 'mod-cf-practice',
        kind: 'exercise-set',
        title: 'Common Forces Practice & Quiz Set',
        refId: 'common-forces',
      },
    ],
  },
  {
    id: 'work-energy',
    subjectId: 'classical-mechanics',
    resourceId: 'cm-foundations-text',
    number: 7,
    title: 'Work, Energy, and Power',
    summary:
      'Master mechanical work via dot products and line integrals, kinetic energy and the work-energy theorem, conservative forces, gravitational and elastic potential energy, potential-energy diagrams and stability, conservation and dissipation, power and efficiency, energy methods, and effective potential energy.',
    estimatedMinutes: 175,
    status: 'available',
    learningObjectives: [
      'Compute mechanical work for constant forces ($W = \\vec{F}\\cdot\\Delta\\vec{r}$), 1D variable forces ($\\int F\\,dx$), and 2D/3D curved line integrals.',
      'Apply the Work–Energy Theorem ($W_{\\text{net}} = \\Delta K$) and contrast path-independent conservative forces with dissipative forces.',
      'Construct potential-energy functions $U_g = mgy$ and $U_s = \\tfrac{1}{2}kx^2$, locate turning points, and test equilibrium stability via $d^2U/dx^2$.',
      'Solve multi-stage mechanics systems with conservation of mechanical energy ($K + U$) and friction thermal accounting ($\\Delta E_{\\text{th}} = f_k d$).',
      'Calculate instantaneous power ($P = \\vec{F}\\cdot\\vec{v}$) and efficiency $\\eta$, and analyze central orbits via effective potential $U_{\\text{eff}}(r)$.',
    ],
    keyEquations: [
      {
        label: 'Work & Line Integral',
        latex: 'W = \\int_C \\vec{F}\\cdot d\\vec{r}, \\quad W_{\\text{const}} = Fd\\cos\\theta',
        meaning: 'Measures scalar energy transfer along straight or curved paths.',
      },
      {
        label: 'Kinetic Energy & Work–Energy Theorem',
        latex: 'K = \\tfrac{1}{2}mv^2, \\quad W_{\\text{net}} = \\Delta K = K_f - K_i',
        meaning: 'Net work equals total change in translational kinetic energy.',
      },
      {
        label: 'Potential Energy & Equilibrium Stability',
        latex: 'F_x = -\\frac{dU}{dx}, \\quad U_g = mgy, \\quad U_s = \\tfrac{1}{2}kx^2',
        meaning: 'Force points downhill on U(x); local minima with U″ > 0 are stable.',
      },
      {
        label: 'Conservation, Power & Effective Potential',
        latex: 'K_i + U_i - f_k d = K_f + U_f, \\quad P = \\vec{F}\\cdot\\vec{v}, \\quad U_{\\text{eff}} = U(r) + \\frac{L^2}{2mr^2}',
        meaning: 'Energy balance with dissipation, power delivery rate, and radial orbital potential.',
      },
    ],
    topicIds: WORK_ENERGY_TOPICS.map((t) => t.id),
    simulationIds: [
      'energy-work-theorem',
      'energy-potential-wells',
      'energy-conservation-dissipation',
      'energy-power-effective',
    ],
    modules: [
      ...WORK_ENERGY_TOPICS.map((t) => ({
        id: `mod-${t.id}`,
        kind: 'lesson' as const,
        title: `${t.sectionNumber ?? `${t.order}.`} ${t.title}`,
        refId: t.id,
      })),
      {
        id: 'mod-we-lab',
        kind: 'simulation',
        title: 'Interactive Work, Energy & Power Lab',
        refId: 'energy-work-theorem',
      },
      {
        id: 'mod-we-practice',
        kind: 'exercise-set',
        title: 'Work, Energy & Power Practice & Quiz Set',
        refId: 'work-energy',
      },
    ],
  },
  {
    id: 'momentum',
    subjectId: 'classical-mechanics',
    resourceId: 'cm-foundations-text',
    number: 8,
    title: 'Linear Momentum and Collisions',
    summary:
      'Master linear momentum, impulse and the impulse-momentum theorem, momentum conservation, center of mass and CM reference frames, elastic/inelastic/perfectly inelastic collisions, coefficient of restitution, 1D and 2D collisions, ballistic pendulums, variable-mass systems, and the rocket equation.',
    estimatedMinutes: 175,
    status: 'available',
    learningObjectives: [
      'Relate net force, time-varying impulse ($\\vec{J} = \\int \\vec{F}\\,dt$), and momentum change ($\\Delta\\vec{p}$), and apply conservation of total momentum ($\\vec{P}_i = \\vec{P}_f$) to isolated interactions.',
      'Locate the center of mass of discrete and continuous systems, track $\\vec{A}_{\\text{CM}} = \\vec{F}_{\\text{ext}}/M$, and decompose kinetic energy into $K_{\\text{CM}} + K_{\\text{rel}}$ inside the CM frame.',
      'Classify and solve 1D and 2D collisions across the full restitution spectrum $e \\in [0, 1]$ from perfectly inelastic ($e = 0$) to perfectly elastic ($e = 1$).',
      'Analyze multi-stage collision-plus-swing mechanics in a ballistic pendulum by separating momentum conservation at impact from mechanical energy conservation during swing.',
      'Formulate variable-mass thrust and integrate Tsiolkovsky’s rocket equation $\\Delta v = v_{\\text{ex}}\\ln(m_0/m_f)$.',
    ],
    keyEquations: [
      {
        label: 'Impulse–Momentum Theorem',
        latex: '\\vec{p} = m\\vec{v}, \\qquad \\vec{J} = \\int_{t_i}^{t_f}\\vec{F}\\,dt = \\Delta\\vec{p}',
        meaning: 'Force integrated over time equals total momentum transfer.',
      },
      {
        label: 'Center of Mass & König Decomposition',
        latex: '\\vec{R}_{\\text{CM}} = \\frac{\\sum m_i\\vec{r}_i}{M}, \\qquad K = \\tfrac{1}{2}MV_{\\text{CM}}^2 + \\tfrac{1}{2}\\mu v_{\\text{rel}}^2',
        meaning: 'Splits motion into conserved bulk CM translation and internal relative energy.',
      },
      {
        label: 'Coefficient of Restitution & 1D Collision',
        latex: 'e = \\frac{|v_{2f} - v_{1f}|}{|v_{1i} - v_{2i}|}, \\qquad v_{1f} = \\frac{(m_1 - e m_2)v_{1i} + (1+e)m_2 v_{2i}}{m_1 + m_2}',
        meaning: 'Bridges perfectly inelastic (e = 0) and perfectly elastic (e = 1) impacts.',
      },
      {
        label: 'Ballistic Pendulum & Rocket Equation',
        latex: 'v_b = \\frac{m+M}{m}\\sqrt{2gh}, \\qquad \\Delta v = v_{\\text{ex}}\\ln\\!\\left(\\frac{m_0}{m_f}\\right)',
        meaning: 'Coupled impact-swing calibration and variable-mass logarithmic spacecraft propulsion.',
      },
    ],
    topicIds: MOMENTUM_TOPICS.map((t) => t.id),
    simulationIds: [
      'momentum-impulse-conservation',
      'momentum-center-of-mass',
      'momentum-collisions-1d2d',
      'momentum-ballistic-rocket',
    ],
    modules: [
      ...MOMENTUM_TOPICS.map((t) => ({
        id: `mod-${t.id}`,
        kind: 'lesson' as const,
        title: `${t.sectionNumber ?? `${t.order}.`} ${t.title}`,
        refId: t.id,
      })),
      {
        id: 'mod-mom-lab',
        kind: 'simulation',
        title: 'Interactive Momentum & Collisions Lab',
        refId: 'momentum-impulse-conservation',
      },
      {
        id: 'mod-mom-practice',
        kind: 'exercise-set',
        title: 'Linear Momentum & Collisions Practice Set',
        refId: 'momentum',
      },
    ],
  },
  {
    id: 'rotational-motion',
    subjectId: 'classical-mechanics',
    resourceId: 'cm-foundations-text',
    number: 9,
    title: 'Rotational Kinematics',
    summary:
      'Master angular displacement, velocity, and acceleration; constant and calculus rotational kinematics; linear-to-angular coupling; rolling with and without slipping; and relative rotational motion.',
    estimatedMinutes: 135,
    status: 'available',
    learningObjectives: [
      'Measure angular displacement Δθ in dimensionless radians and relate arc length s = rΔθ.',
      'Differentiate and integrate angular velocity ω = dθ/dt and angular acceleration α = dω/dt, including constant-α kinematics.',
      'Connect linear rim speed v = ωr, tangential acceleration at = αr, and centripetal acceleration ac = ω²r across rigid disks and coupled gear trains.',
      'Analyze rolling motion as translation plus rotation, distinguish pure rolling (vCM = ωR) from slipping transition dynamics, and compare rotating observers via ωrel = ωB − ωA.',
    ],
    keyEquations: [
      {
        label: 'Rotational Differential & Integral Laws',
        latex: '\\omega = \\frac{d\\theta}{dt}, \\qquad \\alpha = \\frac{d\\omega}{dt}, \\qquad \\Delta\\theta = \\int_{t_0}^t \\omega\\,dt',
        meaning: 'Instantaneous angular rate and slope-integral calculus connecting θ(t), ω(t), and α(t).',
      },
      {
        label: 'Constant Angular Acceleration',
        latex: '\\omega = \\omega_0 + \\alpha t, \\quad \\Delta\\theta = \\omega_0 t + \\tfrac{1}{2}\\alpha t^2, \\quad \\omega^2 = \\omega_0^2 + 2\\alpha\\Delta\\theta',
        meaning: 'Closed-form rotational kinematic relations whenever angular acceleration α is uniform.',
      },
      {
        label: 'Rigid-Body Linear & Rolling Coupling',
        latex: 'v_t = \\omega r, \\quad a_t = \\alpha r, \\quad a_c = \\omega^2 r, \\quad v_{\\text{CM}} = \\omega R\\;(\\text{no slip})',
        meaning: 'Local rim kinematics and the pure rolling contact constraint vbottom = vCM − ωR = 0.',
      },
    ],
    topicIds: ROTATIONAL_TOPICS.map((t) => t.id),
    simulationIds: [
      'rotational-angular-kinematics',
      'rotational-linear-coupling',
      'rotational-rolling-motion',
      'rotational-relative-motion',
    ],
    modules: [
      ...ROTATIONAL_TOPICS.map((t) => ({
        id: `mod-${t.id}`,
        kind: 'lesson' as const,
        title: `${t.sectionNumber ?? `${t.order}.`} ${t.title}`,
        refId: t.id,
      })),
      {
        id: 'mod-rot-lab',
        kind: 'simulation',
        title: 'Interactive Rotational Kinematics Lab',
        refId: 'rotational-angular-kinematics',
      },
      {
        id: 'mod-rot-practice',
        kind: 'exercise-set',
        title: 'Rotational Kinematics Practice Set',
        refId: 'rotational-motion',
      },
    ],
  },
  {
    id: 'torque-angular-momentum',
    subjectId: 'classical-mechanics',
    resourceId: 'cm-foundations-text',
    number: 10,
    title: 'Torque and Angular Momentum',
    summary:
      'Master torque and moment-arm geometry, particle and multi-body angular momentum, the torque-angular momentum theorem, angular impulse, origin-shift invariance, orbital vs. spin decomposition, and conservation applications.',
    estimatedMinutes: 140,
    status: 'available',
    learningObjectives: [
      'Compute torque τ = r × F via tangential force F⊥ = F sin φ and perpendicular moment arm r⊥ = r sin φ.',
      'Evaluate angular momentum L = r × p for straight-line particles, multi-particle systems, and symmetric rigid rotors (L = Iω).',
      'Apply τ_net,ext = dL/dt and the angular impulse-momentum theorem ∫τ dt = ΔL across transient torque pulses.',
      'Transform L between origins (L_O′ = L_O − r_O′ × P), separate L into orbital + spin components, and apply conservation to skaters, bullet-rod pivots, and elliptical orbits.',
    ],
    keyEquations: [
      {
        label: 'Torque & Moment Arm',
        latex: '\\vec{\\tau} = \\vec{r} \\times \\vec{F}, \\qquad \\tau = r F \\sin\\phi = r_{\\perp} F = r F_{\\perp}',
        meaning: 'Signed turning tendency about pivot O using lever distance or perpendicular line-of-action arm.',
      },
      {
        label: 'Angular Momentum & Rotational Second Law',
        latex: '\\vec{L} = \\vec{r} \\times \\vec{p}, \\qquad \\vec{\\tau}_{\\text{net,ext}} = \\frac{d\\vec{L}}{dt}, \\qquad \\vec{\\mathcal{J}} = \\int \\vec{\\tau}\\,dt = \\Delta\\vec{L}',
        meaning: 'Links net external torque and time-integrated angular impulse directly to changes in L.',
      },
      {
        label: 'Origin Shift, Orbital + Spin & Conservation',
        latex: '\\vec{L}_{O\'} = \\vec{L}_O - \\vec{r}_{O\'} \\times \\vec{P}, \\qquad \\vec{L}_O = \\vec{L}_{\\text{orb}} + \\vec{L}_{\\text{spin}}, \\qquad I_1\\omega_1 = I_2\\omega_2',
        meaning: 'Relates reference origins, center-of-mass orbital/spin splitting, and zero-torque conservation.',
      },
    ],
    topicIds: TORQUE_ANGULAR_TOPICS.map((t) => t.id),
    simulationIds: [
      'torque-moment-arm',
      'torque-particle-origins',
      'torque-angular-impulse',
      'torque-conservation-apps',
    ],
    modules: [
      ...TORQUE_ANGULAR_TOPICS.map((t) => ({
        id: `mod-${t.id}`,
        kind: 'lesson' as const,
        title: `${t.sectionNumber ?? `${t.order}.`} ${t.title}`,
        refId: t.id,
      })),
      {
        id: 'mod-torque-lab',
        kind: 'simulation',
        title: 'Interactive Torque & Angular Momentum Lab',
        refId: 'torque-moment-arm',
      },
      {
        id: 'mod-torque-practice',
        kind: 'exercise-set',
        title: 'Torque and Angular Momentum Practice Set',
        refId: 'torque-angular-momentum',
      },
    ],
  },
  {
    id: 'moment-of-inertia',
    subjectId: 'classical-mechanics',
    resourceId: 'cm-foundations-text',
    number: 11,
    title: 'Moment of Inertia',
    summary:
      'Master discrete and continuous moments of inertia, radius of gyration, the parallel- and perpendicular-axis theorems, standard rigid shapes (rods, rings, disks, cylinders, spheres, shells), composite cutouts, products of inertia, and the 3D inertia tensor.',
    estimatedMinutes: 155,
    status: 'available',
    learningObjectives: [
      'Compute rotational inertia for discrete particles ($I = \\sum m_i r_i^2$), continuous distributions ($I = \\int r^2\\,dm$), and summarize any rotor by its radius of gyration $k = \\sqrt{I/M}$.',
      'Shift center-of-mass inertias cleanly with the parallel-axis theorem ($I = I_{\\text{CM}} + Md^2$) and relate planar lamina axes via the perpendicular-axis theorem ($I_z = I_x + I_y$).',
      'Derive and apply moments of inertia for thin rods, hoops, flat disks, solid/annular cylinders, solid spheres, and hollow spherical shells—including rolling incline races.',
      'Combine positive parts and negative cutouts using composite superposition, evaluate products of inertia $I_{xy}$, and compute $\\vec{L} = \\mathbf{I}\\vec{\\omega}$ from the $3\\times 3$ inertia tensor.',
    ],
    keyEquations: [
      {
        label: 'Discrete, Continuous & Radius of Gyration',
        latex: 'I = \\sum_i m_i r_i^2 = \\int r_{\\perp}^2\\,dm, \\qquad k = \\sqrt{\\frac{I}{M}}',
        meaning: 'Measures rotational resistance weighted by squared distance to the axis.',
      },
      {
        label: 'Parallel & Perpendicular Axis Theorems',
        latex: 'I = I_{\\text{CM}} + M d^2, \\qquad I_z = I_x + I_y \\;(\\text{planar lamina})',
        meaning: 'Shifts axes away from CM or sums orthogonal in-plane lamina inertias.',
      },
      {
        label: 'Standard Symmetric Bodies (CM Axis)',
        latex: 'I_{\\text{rod}} = \\tfrac{1}{12}ML^2, \\quad I_{\\text{disk}} = \\tfrac{1}{2}MR^2, \\quad I_{\\text{sph}} = \\tfrac{2}{5}MR^2, \\quad I_{\\text{shell}} = \\tfrac{2}{3}MR^2',
        meaning: 'Mass concentrated farther out gives a larger dimensionless shape factor.',
      },
      {
        label: 'Composite Bodies & 3D Inertia Tensor',
        latex: 'I_{\\text{total}} = \\sum_k \\bigl(I_{\\text{CM},k} + m_k d_k^2\\bigr), \\qquad I_{xy} = -\\sum_i m_i x_i y_i, \\qquad \\vec{L} = \\mathbf{I}\\vec{\\omega}',
        meaning: 'Superposes positive/cutout parts and couples angular velocity to off-axis wobble.',
      },
    ],
    topicIds: MOMENT_INERTIA_TOPICS.map((t) => t.id),
    simulationIds: [
      'inertia-discrete-continuous',
      'inertia-theorems-shapes',
      'inertia-composite-bodies',
      'inertia-products-tensor',
    ],
    modules: [
      ...MOMENT_INERTIA_TOPICS.map((t) => ({
        id: `mod-${t.id}`,
        kind: 'lesson' as const,
        title: `${t.sectionNumber ?? `${t.order}.`} ${t.title}`,
        refId: t.id,
      })),
      {
        id: 'mod-moi-lab',
        kind: 'simulation',
        title: 'Interactive Moment of Inertia Lab',
        refId: 'inertia-discrete-continuous',
      },
      {
        id: 'mod-moi-practice',
        kind: 'exercise-set',
        title: 'Moment of Inertia Practice Set',
        refId: 'moment-of-inertia',
      },
    ],
  },
  {
    id: 'rigid-body-dynamics',
    subjectId: 'classical-mechanics',
    resourceId: 'cm-foundations-text',
    number: 12,
    title: 'Rigid-Body Dynamics',
    summary:
      'Master 6-DOF rigid-body motion, translation-rotation decomposition, König kinetic energy, rolling dynamics, rotational equations of motion, physical/compound/torsional pendulums, gyroscopic precession and nutation, Euler’s equations, torque-free Poinsot rotation, symmetric/asymmetric tops, and intermediate-axis (Dzhanibekov) instability.',
    estimatedMinutes: 170,
    status: 'available',
    learningObjectives: [
      'Decompose planar and 3D rigid motion into CM translation plus rotation about CM, and compute total kinetic energy via König’s theorem ($K = \\tfrac{1}{2}Mv_{\\text{CM}}^2 + \\tfrac{1}{2}I_{\\text{CM}}\\omega^2$).',
      'Solve rolling-body incline accelerations ($a = g\\sin\\theta / (1 + c)$) and verify static friction traction thresholds ($\\mu_s \\ge \\mu_{\\text{crit}}$).',
      'Derive and apply small-angle periods for physical, Kater compound, and torsional pendulums ($T = 2\\pi\\sqrt{I/(Mgd)}$, $T = 2\\pi\\sqrt{I/\\kappa}$).',
      'Explain gyroscopic steady precession ($\\Omega_p = Mgd / (I_s\\omega_s)$) and nutation oscillations from gravitational torque $\\vec{\\tau} = d\\vec{L}/dt$.',
      'Integrate Euler’s equations for torque-free symmetric and asymmetric rotors, predicting stability on $I_1, I_3$ and Dzhanibekov flips on the intermediate axis $I_2$.',
    ],
    keyEquations: [
      {
        label: "König's Theorem & Rolling Incline",
        latex: 'K = \\tfrac{1}{2}Mv_{\\text{CM}}^2 + \\tfrac{1}{2}I_{\\text{CM}}\\omega^2, \\qquad a_{\\text{CM}} = \\frac{g\\sin\\theta}{1 + I_{\\text{CM}}/(MR^2)}',
        meaning: 'Splits rigid-body energy cleanly and predicts rolling acceleration down an incline.',
      },
      {
        label: 'Physical & Torsional Pendulums',
        latex: 'T_{\\text{phys}} = 2\\pi\\sqrt{\\frac{I}{Mgd}}, \\qquad T_{\\text{tors}} = 2\\pi\\sqrt{\\frac{I}{\\kappa}}',
        meaning: 'Governs small-angle oscillations of extended gravitational and twisted-wire oscillators.',
      },
      {
        label: 'Gyroscopic Steady Precession',
        latex: '\\Omega_p = \\frac{Mgd}{I_s\\omega_s}, \\qquad \\vec{\\tau}_{\\text{ext}} = \\vec{\\Omega}_p \\times \\vec{L}_s',
        meaning: 'Gravity swings the horizontal tip of spin angular momentum rather than dropping the rotor.',
      },
      {
        label: "Euler's Equations & Dzhanibekov Instability",
        latex: 'I_i\\dot{\\omega}_i + (I_k - I_j)\\omega_j\\omega_k = \\tau_i, \\qquad \\sigma = \\Omega_0\\sqrt{\\frac{(I_2 - I_1)(I_3 - I_2)}{I_1 I_3}}',
        meaning: 'Body-frame rotational equations predicting stable minor/major spin and intermediate-axis flips.',
      },
    ],
    topicIds: RIGID_BODY_TOPICS.map((t) => t.id),
    simulationIds: [
      'rb-translation-rolling',
      'rb-pendulums',
      'rb-gyroscope-top',
      'rb-euler-dzhanibekov',
    ],
    modules: [
      ...RIGID_BODY_TOPICS.map((t) => ({
        id: `mod-${t.id}`,
        kind: 'lesson' as const,
        title: `${t.sectionNumber ?? `${t.order}.`} ${t.title}`,
        refId: t.id,
      })),
      {
        id: 'mod-rb-lab',
        kind: 'simulation',
        title: 'Interactive Rigid-Body Dynamics Lab',
        refId: 'rb-translation-rolling',
      },
      {
        id: 'mod-rb-practice',
        kind: 'exercise-set',
        title: 'Rigid-Body Dynamics Practice Set',
        refId: 'rigid-body-dynamics',
      },
    ],
  },
  {
    id: 'statics',
    subjectId: 'classical-mechanics',
    resourceId: 'cm-foundations-text',
    number: 13,
    title: 'Statics of Particles and Rigid Bodies',
    summary:
      'Master translational and rotational equilibrium, concurrent Lami triangles, nonconcurrent force-couple reductions, moments and pure couples, center of gravity vs. centroid, limiting static friction, ladders and loaded beams, Method-of-Joints trusses and frames, and mechanical stability.',
    estimatedMinutes: 165,
    status: 'available',
    learningObjectives: [
      'Apply the dual static equilibrium equations $\\sum \\vec{F} = \\vec{0}$ and $\\sum \\vec{\\tau}_O = \\vec{0}$ (plus pivot invariance) across concurrent and nonconcurrent systems.',
      'Calculate pure force couples $C = F d_\\perp$ and reduce arbitrary coplanar loads to an equivalent force-couple pair at any reference point.',
      'Locate composite area centroids via negative-cutout superposition and distinguish Center of Gravity from Center of Mass in non-uniform gravity.',
      'Solve limiting static friction cones, leaning ladders, simply supported beam reactions with shear/moment profiles, Method-of-Joints trusses, and block tipping vs. sliding stability.',
    ],
    keyEquations: [
      {
        label: 'Planar Equilibrium & Pure Couples',
        latex: '\\sum \\vec{F} = \\vec{0}, \\quad \\sum \\vec{\\tau}_O = \\vec{0}, \\quad |\\vec{C}| = F d_{\\perp}',
        meaning: 'Locks translation and rotation simultaneously; pure couples produce identical torque about every pivot.',
      },
      {
        label: 'Centroid & Center of Gravity',
        latex: '\\bar{x} = \\frac{\\sum s_k A_k x_k}{\\sum s_k A_k}, \\qquad \\vec{R}_{\\text{CG}} = \\frac{\\int \\vec{r}\\,g(\\vec{r})\\,dm}{\\int g(\\vec{r})\\,dm}',
        meaning: 'Signed-area cutout superposition and weight-averaged spatial position.',
      },
      {
        label: 'Limiting Friction & Leaning Ladder',
        latex: 'f_s \\le \\mu_s N, \\qquad \\tan\\theta_{\\min} = \\frac{\\tfrac{1}{2}m_L + s\\,m_c}{\\mu_s(m_L + m_c)}',
        meaning: 'Friction cone boundary and critical inclination angle before a ladder slips.',
      },
      {
        label: 'Trusses & Mechanical Stability',
        latex: 'm + r = 2j, \\qquad \\tan\\theta_{\\text{tip}} = \\frac{w}{h}, \\qquad \\frac{d^2U}{dq^2} > 0',
        meaning: 'Static determinacy for pin-jointed trusses and plumb-line / potential-energy stability criteria.',
      },
    ],
    topicIds: STATICS_TOPICS.map((t) => t.id),
    simulationIds: [
      'statics-concurrent-couples',
      'statics-centroid-gravity',
      'statics-ladder-beam',
      'statics-truss-stability',
    ],
    modules: [
      ...STATICS_TOPICS.map((t) => ({
        id: `mod-${t.id}`,
        kind: 'lesson' as const,
        title: `${t.sectionNumber ?? `${t.order}.`} ${t.title}`,
        refId: t.id,
      })),
      {
        id: 'mod-statics-lab',
        kind: 'simulation',
        title: 'Interactive Statics Lab',
        refId: 'statics-concurrent-couples',
      },
      {
        id: 'mod-statics-practice',
        kind: 'exercise-set',
        title: 'Statics Practice Set',
        refId: 'statics',
      },
    ],
  },
  {
    id: 'elasticity',
    subjectId: 'classical-mechanics',
    resourceId: 'cm-foundations-text',
    number: 14,
    title: 'Elasticity and Deformation',
    summary:
      'Master elastic and plastic deformation, normal and shear stress, longitudinal and lateral strain, Hooke’s law, Young’s, bulk, and shear moduli, Poisson’s ratio, isotropic elastic constant identities, elastic strain energy, beam bending, cylinder torsion, and Euler column buckling.',
    estimatedMinutes: 175,
    status: 'available',
    learningObjectives: [
      'Distinguish reversible Hookean elasticity below the yield point from permanent plastic set and unloading recovery along slope $E$.',
      'Compute normal stress ($\\sigma = F_\\perp/A$), shear stress ($\\tau = F_\\parallel/A$), longitudinal strain ($\\varepsilon_\\parallel = \\Delta L/L_0$), lateral strain ($\\varepsilon_\\perp = -\\nu\\varepsilon_\\parallel$), and stored strain energy density ($u = \\frac{1}{2}\\sigma\\varepsilon$).',
      'Relate Young’s modulus $E$, bulk modulus $K$, shear modulus $G$, and Poisson’s ratio $\\nu$ via $E = 2G(1+\\nu) = 3K(1-2\\nu)$ and $9/E = 3/G + 1/K$.',
      'Solve Euler-Bernoulli beam bending ($\\sigma = -My/I$, $\\delta_{\\max}$), circular shaft torsion ($\\phi = TL/(GJ)$, $\\tau = Tr/J$), and Euler column buckling ($P_{\\text{cr}} = \\pi^2 E I / (KL)^2$).',
    ],
    keyEquations: [
      {
        label: "Hooke's Law & Poisson's Ratio",
        latex: '\\sigma = E\\varepsilon_{\\parallel}, \\quad \\tau = G\\gamma, \\quad \\Delta P = -K\\frac{\\Delta V}{V_0}, \\quad \\nu = -\\frac{\\varepsilon_{\\perp}}{\\varepsilon_{\\parallel}}',
        meaning: 'Linear constitutive laws connecting stress, strain, and transverse contraction.',
      },
      {
        label: 'Isotropic Moduli Identities & Energy',
        latex: '\\frac{9}{E} = \\frac{3}{G} + \\frac{1}{K}, \\qquad u = \\frac{1}{2}\\sigma\\varepsilon = \\frac{\\sigma^2}{2E}',
        meaning: 'Only two elastic constants are independent; stored energy equals area under σ–ε.',
      },
      {
        label: 'Beam Bending & Shaft Torsion',
        latex: '\\sigma(y) = -\\frac{My}{I}, \\quad \\delta_{\\text{simply}} = \\frac{PL^3}{48EI}, \\quad \\phi = \\frac{TL}{GJ}, \\quad \\tau_{\\max} = \\frac{TR}{J}',
        meaning: 'Governs flexural fiber stress, deflection, and circular torsional twist.',
      },
      {
        label: 'Euler Column Buckling',
        latex: 'P_{\\text{cr}} = \\frac{\\pi^2 E I_{\\min}}{(K L)^2}',
        meaning: 'Predicts critical axial load for sudden lateral elastic instability.',
      },
    ],
    topicIds: ELASTICITY_TOPICS.map((t) => t.id),
    simulationIds: [
      'elasticity-stress-poisson',
      'elasticity-moduli-bulk',
      'elasticity-beam-torsion',
      'elasticity-buckling',
    ],
    modules: [
      ...ELASTICITY_TOPICS.map((t) => ({
        id: `mod-${t.id}`,
        kind: 'lesson' as const,
        title: `${t.sectionNumber ?? `${t.order}.`} ${t.title}`,
        refId: t.id,
      })),
      {
        id: 'mod-elasticity-lab',
        kind: 'simulation',
        title: 'Interactive Elasticity & Deformation Lab',
        refId: 'elasticity-stress-poisson',
      },
      {
        id: 'mod-elasticity-practice',
        kind: 'exercise-set',
        title: 'Elasticity and Deformation Practice Set',
        refId: 'elasticity',
      },
    ],
  },
  {
    id: 'gravitation',
    subjectId: 'classical-mechanics',
    resourceId: 'cm-foundations-text',
    number: 15,
    title: 'Newtonian Gravitation',
    summary:
      'Master universal inverse-square gravitation, vector field g(r), scalar potential Φ(r), orbital/escape potential energy, continuous mass distributions, spherical bodies and the Shell Theorem, Gauss’s law, Poisson’s and Laplace’s equations, and gravitational self/binding energy.',
    estimatedMinutes: 155,
    status: 'available',
    learningObjectives: [
      'Apply Newton’s universal law of gravitation, local field superposition g = Σ(−Gmᵢr̂ᵢ/rᵢ²), and scalar potential Φ(r) = −GM/r with escape criteria.',
      'Integrate continuous rings, disks, and rods, and determine interior vs. exterior spherical fields via Newton’s Shell Theorem and Gauss’s law ∮ g · dA = −4πG M_enc.',
      'Distinguish Poisson’s equation ∇²Φ = 4πGρ inside matter from Laplace’s equation ∇²Φ = 0 in vacuum, and evaluate planetary self-energy U_self = −k_g GM²/R and binding energy E_b.',
    ],
    keyEquations: [
      {
        label: 'Universal Force, Field & Potential',
        latex: '\\mathbf{g}(\\mathbf{r}) = -\\frac{GM}{r^2}\\hat{\\mathbf{r}}, \\qquad \\Phi(r) = -\\frac{GM}{r}, \\qquad U(r) = m\\Phi(r)',
        meaning: 'Vector field is the negative gradient of scalar potential; bound orbits satisfy E = K + U < 0.',
      },
      {
        label: 'Gauss’s Law & Shell Theorem',
        latex: '\\oint_{S} \\mathbf{g}\\cdot d\\mathbf{A} = -4\\pi G M_{\\text{enc}}, \\qquad g_{\\text{shell}}(r < R) = 0',
        meaning: 'Only enclosed concentric mass contributes radially inward; hollow spherical cavities are force-free.',
      },
      {
        label: 'Poisson & Laplace Equations',
        latex: '\\nabla^2 \\Phi = 4\\pi G \\rho(\\mathbf{r}) \\quad (\\text{matter}), \\qquad \\nabla^2 \\Phi = 0 \\quad (\\text{vacuum})',
        meaning: 'Relates local potential curvature directly to mass density and guarantees smoothness in empty space.',
      },
      {
        label: 'Gravitational Self & Binding Energy',
        latex: 'U_{\\text{self}} = -k_g\\frac{GM^2}{R}, \\qquad E_b = -U_{\\text{self}} = \\frac{3GM^2}{5R}\\;(\\text{uniform})',
        meaning: 'Total energy released in assembling a self-gravitating body or needed to disperse it to infinity.',
      },
    ],
    topicIds: GRAVITATION_TOPICS.map((t) => t.id),
    simulationIds: [
      'grav-universal-field',
      'grav-continuous-shapes',
      'grav-shell-gauss',
      'grav-poisson-binding',
    ],
    modules: [
      ...GRAVITATION_TOPICS.map((t) => ({
        id: `mod-${t.id}`,
        kind: 'lesson' as const,
        title: `${t.sectionNumber ?? `${t.order}.`} ${t.title}`,
        refId: t.id,
      })),
      {
        id: 'mod-gravitation-lab',
        kind: 'simulation',
        title: 'Interactive Newtonian Gravitation Lab',
        refId: 'grav-universal-field',
      },
      {
        id: 'mod-gravitation-practice',
        kind: 'exercise-set',
        title: 'Newtonian Gravitation Practice Set',
        refId: 'gravitation',
      },
    ],
  },
  {
    id: 'central-force-motion',
    subjectId: 'classical-mechanics',
    resourceId: 'cm-foundations-text',
    number: 16,
    title: 'Central-Force Motion',
    summary:
      'Master central forces, angular momentum conservation, planar orbital reduction, Kepler’s equal-areas law, effective potential energy wells, the radial equation of motion, Binet’s equation, circular orbits and stability, inverse-square/inverse-cube/harmonic potentials, Bertrand’s theorem, and central-potential scattering.',
    estimatedMinutes: 175,
    status: 'available',
    learningObjectives: [
      'Derive conservation of vector angular momentum, planar confinement (r · L = 0), and constant areal velocity dA/dt = L/(2m) for any central force F(r) = f(r)r̂.',
      'Formulate 1D radial dynamics via effective potential U_eff(r) = U(r) + L²/(2mr²) and transform orbital geometry using Binet’s equation u″ + u = −(m/L²u²)f(1/u).',
      'Determine circular orbit existence and curvature stability criteria (n > −3, ω_r/ω_θ = √(n + 3)), and contrast inverse-square conics, inverse-cube Cotes spirals, and origin-centered harmonic ellipses.',
      'Explain Bertrand’s uniqueness theorem for closed orbits (n = −2 and n = +1) and calculate Rutherford hyperbolic deflection angles and differential cross sections dσ/dΩ.',
    ],
    keyEquations: [
      {
        label: 'Central Force, Areal Velocity & Effective Potential',
        latex: '\\vec{F} = f(r)\\hat{\\mathbf{r}}, \\qquad \\frac{dA}{dt} = \\frac{L}{2m}, \\qquad U_{\\text{eff}}(r) = U(r) + \\frac{L^2}{2mr^2}',
        meaning: 'Zero central torque locks motion to a fixed plane and creates a centrifugal barrier.',
      },
      {
        label: "Radial ODE & Binet's Orbit Equation",
        latex: 'm\\ddot{r} = f(r) + \\frac{L^2}{mr^3}, \\qquad \\frac{d^2 u}{d\\theta^2} + u = -\\frac{m}{L^2 u^2}f\\!\\left(\\frac{1}{u}\\right)\\;\\left(u = \\frac{1}{r}\\right)',
        meaning: 'Separates radial acceleration and maps force laws directly into polar trajectory geometry.',
      },
      {
        label: 'Circular Stability & Bertrand Closure',
        latex: 'U_{\\text{eff}}\'\'(r_0) = \\frac{L^2}{mr_0^4}(n + 3) > 0, \\qquad \\frac{\\omega_r}{\\omega_\\theta} = \\sqrt{n + 3}',
        meaning: 'Only n = −2 (−k/r) and n = +1 (½kr²) guarantee closed bounded orbits for all eccentricities.',
      },
      {
        label: 'Central-Potential Scattering (Rutherford)',
        latex: 'b = \\frac{k}{2E}\\cot\\!\\left(\\frac{\\theta_{\\text{scat}}}{2}\\right), \\qquad \\frac{d\\sigma}{d\\Omega} = \\left(\\frac{k}{4E}\\right)^{\\!2}\\frac{1}{\\sin^4(\\theta/2)}',
        meaning: 'Links impact parameter b to hyperbolic deflection angle and differential cross section.',
      },
    ],
    topicIds: CENTRAL_FORCE_TOPICS.map((t) => t.id),
    simulationIds: [
      'cf-areal-effective',
      'cf-circular-stability',
      'cf-binet-laws',
      'cf-bertrand-scattering',
    ],
    modules: [
      ...CENTRAL_FORCE_TOPICS.map((t) => ({
        id: `mod-${t.id}`,
        kind: 'lesson' as const,
        title: `${t.sectionNumber ?? `${t.order}.`} ${t.title}`,
        refId: t.id,
      })),
      {
        id: 'mod-central-force-lab',
        kind: 'simulation',
        title: 'Interactive Central-Force Motion Lab',
        refId: 'cf-areal-effective',
      },
      {
        id: 'mod-central-force-practice',
        kind: 'exercise-set',
        title: 'Central-Force Motion Practice Set',
        refId: 'central-force-motion',
      },
    ],
  },
  {
    id: 'orbital-mechanics',
    subjectId: 'classical-mechanics',
    resourceId: 'cm-foundations-text',
    number: 17,
    title: 'Keplerian and Orbital Mechanics',
    summary:
      'Master two-body reduction, Kepler’s three laws, elliptical/parabolic/hyperbolic trajectories, orbital energy, escape and circular speeds, vis-viva calculations, geostationary satellites, Hohmann transfers, the restricted three-body problem, Lagrange points, tidal forces, and orbital precession.',
    estimatedMinutes: 195,
    status: 'available',
    learningObjectives: [
      'Reduce the isolated two-body gravitational system into stationary barycentric motion plus an equivalent one-body equation with reduced mass μ = m₁m₂/(m₁ + m₂).',
      'Apply Kepler’s three laws, conic geometry, orbital energy, circular/escape speeds, and the vis-viva equation v² = μ(2/r − 1/a) across elliptical, parabolic, and hyperbolic flights.',
      'Engineer synchronous geostationary orbits, calculate satellite ground tracks, and optimize two-impulse Hohmann transfer Δv budgets and phase leads.',
      'Analyze the circular restricted three-body Jacobi integral, locate and classify collinear (L₁–L₃) and triangular (L₄, L₅) Lagrange points, and compute tidal Roche limits and apsidal precession.',
    ],
    keyEquations: [
      {
        label: 'Two-Body Reduction & Kepler Third Law',
        latex: '\\mu = \\frac{m_1 m_2}{m_1 + m_2}, \\qquad T^2 = \\frac{4\\pi^2}{G(m_1 + m_2)}a^3',
        meaning: 'Reduces mutual binary attraction to an exact one-body problem with total mass M = m₁ + m₂.',
      },
      {
        label: 'Conic Orbit & Vis-Viva Equation',
        latex: 'r(\\theta) = \\frac{p}{1 + e\\cos\\theta}, \\qquad v^2 = GM\\left(\\frac{2}{r} - \\frac{1}{a}\\right)',
        meaning: 'Connects eccentricity e and orbital energy ε = −GM/(2a) to local speed at every radius r.',
      },
      {
        label: 'Hohmann Transfer & Geostationary Radius',
        latex: 'a_{\\text{tx}} = \\frac{r_1 + r_2}{2}, \\qquad r_{\\text{GEO}} = \\left(\\frac{GM T_{\\text{sid}}^2}{4\\pi^2}\\right)^{\\!1/3}',
        meaning: 'Minimizes two-impulse transfer fuel and locks equatorial satellite period to planetary rotation.',
      },
      {
        label: 'Tidal Gradient, Roche Limit & GR Precession',
        latex: '\\Delta g_{\\text{tidal}} = \\frac{2GMR_m}{r^3}, \\qquad \\Delta\\varphi_{\\text{GR}} = \\frac{6\\pi GM}{c^2 a(1-e^2)}',
        meaning: 'Governs tidal disruption inside d_R and relativistic prograde advance of planetary perihelia.',
      },
    ],
    topicIds: ORBITAL_MECHANICS_TOPICS.map((t) => t.id),
    simulationIds: [
      'orb-two-body-kepler',
      'orb-vis-viva-satellites',
      'orb-hohmann-transfer',
      'orb-lagrange-tidal',
    ],
    modules: [
      ...ORBITAL_MECHANICS_TOPICS.map((t) => ({
        id: `mod-${t.id}`,
        kind: 'lesson' as const,
        title: `${t.sectionNumber ?? `${t.order}.`} ${t.title}`,
        refId: t.id,
      })),
      {
        id: 'mod-orbital-mechanics-lab',
        kind: 'simulation',
        title: 'Interactive Orbital Mechanics Lab',
        refId: 'orb-two-body-kepler',
      },
      {
        id: 'mod-orbital-mechanics-practice',
        kind: 'exercise-set',
        title: 'Keplerian & Orbital Mechanics Practice Set',
        refId: 'orbital-mechanics',
      },
    ],
  },
  {
    id: 'oscillations',
    subjectId: 'classical-mechanics',
    resourceId: 'cm-foundations-text',
    number: 18,
    title: 'Simple Harmonic Motion',
    summary:
      'Master periodic motion, the harmonic oscillator equation ẍ + ω²x = 0, phase circles, energy conservation, horizontal and vertical spring systems, simple/physical/torsional pendulums, generalized SHM coordinates, beats, and 2D Lissajous superposition.',
    estimatedMinutes: 155,
    status: 'available',
    learningObjectives: [
      'Derive and solve ẍ + ω²x = 0 in both quadrature and amplitude-phase forms from initial conditions (x₀, v₀).',
      'Track energy exchange K(t) + U(t) = ½kA² across a full cycle and explain why gravity shifts vertical spring equilibrium without changing ω.',
      'Compare simple, physical (T = 2π√(I/mgd), minimum at d = k_g), and torsional (T = 2π√(I/κ)) pendulums.',
      'Unify SHM across Cartesian, arc-length, angular, and complex phasor coordinates and analyze collinear beats and 2D Lissajous curves.',
    ],
    keyEquations: [
      {
        label: 'SHM Equation & General Solution',
        latex: '\\frac{d^2 x}{dt^2} + \\omega^2 x = 0 \\implies x(t) = A\\cos(\\omega t + \\phi), \\qquad v(t) = -\\omega A\\sin(\\omega t + \\phi)',
        meaning: 'Governs any linear restoring force around a stable equilibrium minimum.',
      },
      {
        label: 'Energy & Vertical Spring Equivalence',
        latex: 'E = \\frac{1}{2}mv^2 + \\frac{1}{2}kx^2 = \\frac{1}{2}kA^2, \\qquad \\Delta y_{\\text{eq}} = \\frac{mg}{k}',
        meaning: 'Total energy scales with A²; gravity shifts equilibrium length without altering ω = √(k/m).',
      },
      {
        label: 'Simple, Physical & Torsional Periods',
        latex: 'T_{\\text{simple}} = 2\\pi\\sqrt{\\frac{L}{g}}, \\qquad T_{\\text{phys}} = 2\\pi\\sqrt{\\frac{I}{mgd}}, \\qquad T_{\\text{tors}} = 2\\pi\\sqrt{\\frac{I}{\\kappa}}',
        meaning: 'Three realizations of rotational harmonic motion sharing an effective restoring stiffness.',
      },
      {
        label: 'Phasor Resultant & Beat Rate',
        latex: 'A_{\\text{res}} = \\sqrt{A_1^2 + A_2^2 + 2A_1 A_2\\cos\\delta}, \\qquad f_{\\text{beat}} = |f_1 - f_2|',
        meaning: 'Describes constructive/destructive interference and slow beat modulation of collinear waves.',
      },
    ],
    topicIds: SHM_TOPICS.map((t) => t.id),
    simulationIds: [
      'shm-kinematics-energy',
      'shm-springs-vertical',
      'shm-pendulums-coords',
      'shm-superposition-lissajous',
    ],
    modules: [
      ...SHM_TOPICS.map((t) => ({
        id: `mod-${t.id}`,
        kind: 'lesson' as const,
        title: `${t.sectionNumber ?? `${t.order}.`} ${t.title}`,
        refId: t.id,
      })),
      {
        id: 'mod-shm-lab',
        kind: 'simulation',
        title: 'Interactive Simple Harmonic Motion Lab',
        refId: 'shm-kinematics-energy',
      },
      {
        id: 'mod-shm-practice',
        kind: 'exercise-set',
        title: 'Simple Harmonic Motion Practice Set',
        refId: 'oscillations',
      },
    ],
  },
  {
    id: 'damped-forced-oscillations',
    subjectId: 'classical-mechanics',
    resourceId: 'cm-foundations-text',
    number: 19,
    title: 'Damped and Forced Oscillations',
    summary:
      'Analyze linear viscous damping across underdamped, critically damped, and overdamped regimes, logarithmic decrement, quality factor Q, transient and steady forced response, amplitude/phase resonance, power absorption, and complex mechanical impedance.',
    estimatedMinutes: 170,
    status: 'available',
    learningObjectives: [
      'Solve ẍ + 2γẋ + ω₀²x = 0 and classify underdamped (ζ < 1), critically damped (ζ = 1), and overdamped (ζ > 1) dynamics.',
      'Quantify ringdown decay via logarithmic decrement δ = γ T_d and quality factor Q = ω₀/(2γ) = 2πE/ΔE.',
      'Decompose forced oscillations x(t) = x_tr(t) + x_ss(t) and compute steady amplitude A(ω), phase lag φ(ω), and resonance peaks.',
      'Calculate average power absorbed ⟨P(ω)⟩, FWHM bandwidth Δω = 2γ, frequency response |H(u)|, and complex mechanical impedance Z_m.',
    ],
    keyEquations: [
      {
        label: 'Damped Oscillator & Regimes',
        latex: '\\begin{aligned} \\ddot{x} + 2\\gamma\\dot{x} + \\omega_0^2 x &= 0 \\\\ \\omega_d = \\sqrt{\\omega_0^2 - \\gamma^2}, \\quad \\zeta &= \\frac{\\gamma}{\\omega_0} \\end{aligned}',
        meaning: 'Viscous drag −bv sets γ = b/(2m); ζ < 1 oscillates, ζ = 1 returns fastest from rest, ζ > 1 creeps slowly.',
      },
      {
        label: 'Logarithmic Decrement & Quality Factor',
        latex: '\\begin{aligned} \\delta &= \\ln\\!\\left(\\frac{x_n}{x_{n+1}}\\right) = \\gamma T_d \\\\ Q &= \\frac{\\omega_0}{2\\gamma} = \\frac{1}{2\\zeta} \\approx \\frac{\\pi}{\\delta} \\end{aligned}',
        meaning: 'Measures cycle-by-cycle amplitude decay and sharpness of energy storage.',
      },
      {
        label: 'Steady Forced Amplitude & Phase Lag',
        latex: '\\begin{aligned} A(\\omega) &= \\frac{F_0/m}{\\sqrt{(\\omega_0^2 - \\omega^2)^2 + (2\\gamma\\omega)^2}} \\\\ \\tan\\phi &= \\frac{2\\gamma\\omega}{\\omega_0^2 - \\omega^2} \\end{aligned}',
        meaning: 'Steady oscillation locks to driving frequency ω with phase lag crossing 90° at ω = ω₀.',
      },
      {
        label: 'Power Absorption & Mechanical Impedance',
        latex: '\\begin{aligned} \\langle P\\rangle &= \\frac{1}{2}F_0 v_{\\max}\\cos\\theta_v \\\\ Z_m &= b + i\\!\\left(\\omega m - \\frac{k}{\\omega}\\right) \\end{aligned}',
        meaning: 'Resonance cancels reactive terms (ωm = k/ω), maximizing power transfer ⟨P⟩_max = F₀²/(2b).',
      },
    ],
    topicIds: DAMPED_FORCED_TOPICS.map((t) => t.id),
    simulationIds: [
      'df-damped-regimes',
      'df-decrement-q',
      'df-forced-resonance',
      'df-power-impedance',
    ],
    modules: [
      ...DAMPED_FORCED_TOPICS.map((t) => ({
        id: `mod-${t.id}`,
        kind: 'lesson' as const,
        title: `${t.sectionNumber ?? `${t.order}.`} ${t.title}`,
        refId: t.id,
      })),
      {
        id: 'mod-df-lab',
        kind: 'simulation',
        title: 'Interactive Damped & Forced Oscillations Lab',
        refId: 'df-damped-regimes',
      },
      {
        id: 'mod-df-practice',
        kind: 'exercise-set',
        title: 'Damped & Forced Oscillations Practice Set',
        refId: 'damped-forced-oscillations',
      },
    ],
  },
  {
    id: 'coupled-oscillations',
    subjectId: 'classical-mechanics',
    resourceId: 'cm-foundations-text',
    number: 20,
    title: 'Coupled Oscillations and Normal Modes',
    summary:
      'Master coupled linear oscillators, normal coordinates and normal modes, characteristic normal frequencies, matrix eigenvalue formulation, M-orthogonality, coupled pendulums and spring topologies, energy transfer and beating phenomena, N-particle chains, and the continuous string limit.',
    estimatedMinutes: 165,
    status: 'available',
    learningObjectives: [
      'Formulate coupled equations of motion M ẍ + K x = 0 and decouple symmetric two-oscillator systems via sum and difference coordinates.',
      'Solve the generalized eigenvalue problem K v = ω² M v, verify mass-weighted orthogonality vᵢᵀ M vⱼ = δᵢⱼ, and project initial conditions onto normal coordinates qᵢ.',
      'Analyze coupled pendulums and anchored vs. free diatomic spring systems, plus track weak-coupling beat energy transfer t_transfer = π / (ω₂ − ω₁).',
      'Compute normal frequencies of an N-particle lattice chain and take the continuum limit N → ∞ to recover continuous string standing-wave harmonics.',
    ],
    keyEquations: [
      {
        label: 'Matrix Eigenvalue & M-Orthogonality',
        latex: '\\begin{aligned} \\mathbf{K}\\mathbf{v}_n &= \\omega_n^2\\mathbf{M}\\mathbf{v}_n \\\\ \\mathbf{v}_i^T\\mathbf{M}\\mathbf{v}_j &= \\delta_{ij} \\end{aligned}',
        meaning: 'Reduces arbitrary coupled linear systems into mutually M-orthogonal normal modes.',
      },
      {
        label: 'Normal Coordinate Superposition',
        latex: '\\begin{aligned} \\mathbf{x}(t) &= \\sum_{n=1}^N q_n(t)\\mathbf{v}_n \\\\ \\ddot{q}_n + \\omega_n^2 q_n &= 0 \\end{aligned}',
        meaning: 'Each normal coordinate oscillates independently with conserved modal energy.',
      },
      {
        label: 'Weak-Coupling Beats & Energy Transfer',
        latex: '\\begin{aligned} x_1(t) &= x_0\\cos(\\omega_{\\text{mod}} t)\\cos(\\omega_{\\text{avg}} t) \\\\ t_{\\text{transfer}} &= \\frac{\\pi}{\\omega_2 - \\omega_1} \\end{aligned}',
        meaning: 'Phase drift between nearly degenerate modes transfers mechanical energy smoothly between oscillators.',
      },
      {
        label: 'N-Particle Chain & Continuous Limit',
        latex: '\\begin{aligned} \\omega_n &= 2\\sqrt{\\frac{k}{m}}\\sin\\!\\left(\\frac{n\\pi}{2(N + 1)}\\right) \\\\ \\omega_n^{\\text{str}} &= \\frac{n\\pi c}{L} \\end{aligned}',
        meaning: 'Discrete lattice dispersion curves flatten at 2√(k/m) and linearize to string harmonics as N → ∞.',
      },
    ],
    topicIds: COUPLED_OSCILLATIONS_TOPICS.map((t) => t.id),
    simulationIds: [
      'co-two-spring-modes',
      'co-eigen-orthogonality',
      'co-beats-energy',
      'co-chain-continuous',
    ],
    modules: [
      ...COUPLED_OSCILLATIONS_TOPICS.map((t) => ({
        id: `mod-${t.id}`,
        kind: 'lesson' as const,
        title: `${t.sectionNumber ?? `${t.order}.`} ${t.title}`,
        refId: t.id,
      })),
      {
        id: 'mod-co-lab',
        kind: 'simulation',
        title: 'Interactive Coupled Oscillations Lab',
        refId: 'co-two-spring-modes',
      },
      {
        id: 'mod-co-practice',
        kind: 'exercise-set',
        title: 'Coupled Oscillations Practice Set',
        refId: 'coupled-oscillations',
      },
    ],
  },
  {
    id: 'mechanical-waves',
    subjectId: 'classical-mechanics',
    resourceId: 'cm-foundations-text',
    number: 21,
    title: 'Mechanical Waves',
    summary:
      'Explore wave propagation, transverse vs. longitudinal modes, the 1D wave equation, wave speed across strings, fluids, and solid rods, energy flux and acoustic intensity, reflection and interference, standing resonance, dispersion and group velocity, the Doppler effect, and continuous normal modes.',
    estimatedMinutes: 185,
    status: 'available',
    learningObjectives: [
      'Derive and interpret the 1D linear wave equation ∂²y/∂t² = v² ∂²y/∂x² alongside wave speeds v = √(T/μ), √(Y/ρ), √(B/ρ), and √(γRT/M).',
      'Quantify wave energy density, average string power ⟨P⟩ = ½ μ ω² A² v, acoustic pressure ΔP_max = ρ v ω s_max, and inverse-square decibel levels.',
      'Analyze impedance boundary reflection/transmission (r, τ), coherent interference, standing wave nodes, and quantized string harmonics f_n = nv/(2L).',
      'Distinguish phase velocity ω/k from group velocity dω/dk in dispersive media, compute acoustic Doppler shifts, and project initial conditions onto Fourier normal modes.',
    ],
    keyEquations: [
      {
        label: '1D Wave Equation & String Speed',
        latex: '\\begin{aligned} \\frac{\\partial^2 y}{\\partial t^2} &= v^2 \\frac{\\partial^2 y}{\\partial x^2} \\\\ v &= \\sqrt{\\frac{T}{\\mu}} = \\lambda f \\end{aligned}',
        meaning: 'Links local acceleration to spatial curvature; medium stiffness and inertia fix wave speed v.',
      },
      {
        label: 'String Power & Spherical Sound Intensity',
        latex: '\\begin{aligned} \\langle P\\rangle &= \\frac{1}{2}\\mu\\omega^2 A^2 v \\\\ I &= \\frac{\\langle P\\rangle}{4\\pi r^2}, \\quad \\beta = 10\\log_{10}\\!\\left(\\frac{I}{I_0}\\right) \\end{aligned}',
        meaning: 'Energy transmission scales with ω²A²v in 1D strings and dilutes geometrically as 1/r² in 3D.',
      },
      {
        label: 'Boundary Coefficients & String Harmonics',
        latex: '\\begin{aligned} r &= \\frac{Z_1 - Z_2}{Z_1 + Z_2}, \\quad \\tau = \\frac{2Z_1}{Z_1 + Z_2} \\\\ f_n &= \\frac{n}{2L}\\sqrt{\\frac{T}{\\mu}} \\end{aligned}',
        meaning: 'Governs pulse reflection/inversion at junctions and discrete standing resonances on clamped strings.',
      },
      {
        label: 'Group Velocity, Doppler Shift & Normal Modes',
        latex: '\\begin{aligned} v_g &= \\frac{d\\omega}{dk}, \\quad f\' = f\\frac{v \\pm v_o}{v \\mp v_s} \\\\ y(x,t) &= \\sum_{n=1}^{\\infty} A_n\\sin\\!\\left(\\frac{n\\pi x}{L}\\right)\\cos(\\omega_n t) \\end{aligned}',
        meaning: 'Tracks dispersive energy transport, moving-source pitch shifts, and orthogonal continuous modal expansions.',
      },
    ],
    topicIds: MECHANICAL_WAVES_TOPICS.map((t) => t.id),
    simulationIds: [
      'mw-traveling-string',
      'mw-longitudinal-sound-rods',
      'mw-reflection-superposition',
      'mw-dispersion-doppler-modes',
    ],
    modules: [
      ...MECHANICAL_WAVES_TOPICS.map((t) => ({
        id: `mod-${t.id}`,
        kind: 'lesson' as const,
        title: `${t.sectionNumber ?? `${t.order}.`} ${t.title}`,
        refId: t.id,
      })),
      {
        id: 'mod-mw-lab',
        kind: 'simulation',
        title: 'Interactive Mechanical Waves Lab',
        refId: 'mw-traveling-string',
      },
      {
        id: 'mod-mw-practice',
        kind: 'exercise-set',
        title: 'Mechanical Waves Practice Set',
        refId: 'mechanical-waves',
      },
    ],
  },
  {
    id: 'accelerating-frames',
    subjectId: 'classical-mechanics',
    resourceId: 'cm-foundations-text',
    number: 22,
    title: 'Dynamics in Accelerating Frames',
    summary:
      'Analyze inertial vs. non-inertial frames, Galilean translation, linearly accelerating effective gravity g_eff = g − a₀, rotating transport kinematics, centrifugal, Coriolis, and Euler fictitious forces, turntable motion, falling-body eastward drift, Foucault pendulums, and geophysical cyclones.',
    estimatedMinutes: 170,
    status: 'available',
    learningObjectives: [
      'Distinguish Galilean uniformly translating frames (a′ = a) from linearly accelerating frames exhibiting effective gravity g_eff = g − a₀.',
      'Derive and apply the rotating transport theorem (dQ/dt)_I = (dQ/dt)_R + ω × Q to recover velocity and acceleration transformations.',
      'Decompose fictitious forces into centrifugal −m ω×(ω×r), zero-work Coriolis −2m(ω×v_R), and angular-acceleration Euler −m(ω̇×r) terms.',
      'Explain Earth-frame phenomena including plumb-line tilt, eastward falling deflection Δx_east, Foucault pendulum precession Ω = −ω sin λ, and cyclone rotation.',
    ],
    keyEquations: [
      {
        label: 'Linear Acceleration & Effective Gravity',
        latex: '\\begin{aligned} m\\mathbf{a}\' &= \\mathbf{F}_{\\text{real}} - m\\mathbf{a}_0 \\\\ \\mathbf{g}_{\\text{eff}} &= \\mathbf{g} - \\mathbf{a}_0 \\end{aligned}',
        meaning: 'Uniform frame acceleration acts locally like an opposing gravitational field.',
      },
      {
        label: 'Rotating Transport & Acceleration',
        latex: '\\begin{aligned} \\mathbf{v}_I &= \\mathbf{v}_R + \\boldsymbol{\\omega}\\times\\mathbf{r} \\\\ \\mathbf{a}_I &= \\mathbf{a}_R + 2\\boldsymbol{\\omega}\\times\\mathbf{v}_R + \\boldsymbol{\\omega}\\times(\\boldsymbol{\\omega}\\times\\mathbf{r}) + \\dot{\\boldsymbol{\\omega}}\\times\\mathbf{r} \\end{aligned}',
        meaning: 'Relates inertial and rotating-frame derivatives via frame angular velocity ω.',
      },
      {
        label: 'Centrifugal, Coriolis & Euler Forces',
        latex: '\\begin{aligned} \\mathbf{F}_{\\text{cf}} &= -m\\boldsymbol{\\omega}\\times(\\boldsymbol{\\omega}\\times\\mathbf{r}), \\quad \\mathbf{F}_{\\text{cor}} = -2m(\\boldsymbol{\\omega}\\times\\mathbf{v}_R) \\\\ \\mathbf{F}_{\\text{Euler}} &= -m(\\dot{\\boldsymbol{\\omega}}\\times\\mathbf{r}) \\end{aligned}',
        meaning: 'Three rotational fictitious forces appearing inside spinning reference frames.',
      },
      {
        label: 'Terrestrial Drift, Foucault & Geostrophy',
        latex: '\\begin{aligned} \\Delta x_{\\text{east}} &= \\frac{1}{3}\\omega\\cos\\lambda\\sqrt{\\frac{8h^3}{g}} \\\\ \\Omega_{\\text{prec}} &= -\\omega\\sin\\lambda, \\quad v_{\\text{geo}} = \\frac{1}{\\rho|f|}\\left|\\frac{\\partial P}{\\partial n}\\right| \\end{aligned}',
        meaning: 'Quantifies falling-body deflection, Foucault plane rotation, and large-scale weather winds.',
      },
    ],
    topicIds: ACCELERATING_FRAMES_TOPICS.map((t) => t.id),
    simulationIds: [
      'af-translating-elevator',
      'af-rotating-frame-kinematics',
      'af-platform-puck-fictitious',
      'af-earth-foucault-cyclone',
    ],
    modules: [
      ...ACCELERATING_FRAMES_TOPICS.map((t) => ({
        id: `mod-${t.id}`,
        kind: 'lesson' as const,
        title: `${t.sectionNumber ?? `${t.order}.`} ${t.title}`,
        refId: t.id,
      })),
      {
        id: 'mod-af-lab',
        kind: 'simulation',
        title: 'Interactive Accelerating Frames Lab',
        refId: 'af-translating-elevator',
      },
      {
        id: 'mod-af-practice',
        kind: 'exercise-set',
        title: 'Accelerating Frames Practice Set',
        refId: 'accelerating-frames',
      },
    ],
  },
  {
    id: 'calculus-of-variations',
    subjectId: 'classical-mechanics',
    resourceId: 'cm-foundations-text',
    number: 23,
    title: 'Calculus of Variations',
    summary:
      'Master functionals, variational principles, the first variation δJ = 0, Hamilton’s stationary action, the Euler-Lagrange equation and Beltrami identity, Dirichlet vs. natural and transversality boundary conditions, holonomic and integral constraints with Lagrange multipliers, Dido’s isoperimetric arc, catenaries, and Lagrangian mechanics.',
    estimatedMinutes: 165,
    status: 'available',
    learningObjectives: [
      'Contrast ordinary functions with functionals J[y] = ∫ F(x, y, y′) dx and compute the first variation δJ around trial curves y + εη.',
      'Derive the Euler-Lagrange ODE and Beltrami first integral from δJ = 0, including Hamilton’s stationary action δS = 0 for L = T − U.',
      'Distinguish clamped Dirichlet boundaries from free natural boundaries and sliding-curve transversality conditions.',
      'Enforce pointwise and global isoperimetric constraints via Lagrange multipliers to solve Dido’s problem, catenary cables, and generalized mechanical systems.',
    ],
    keyEquations: [
      {
        label: 'Functional & First Variation',
        latex: '\\begin{aligned} J[y] &= \\int_{x_1}^{x_2} F(x, y, y\')\\,dx \\\\ \\delta J &= \\varepsilon\\left.\\frac{dJ[y + \\varepsilon\\eta]}{d\\varepsilon}\\right|_0 = 0 \\end{aligned}',
        meaning: 'Stationarity requires zero linear sensitivity to every admissible virtual curve shift.',
      },
      {
        label: 'Euler-Lagrange & Beltrami Identity',
        latex: '\\begin{aligned} \\frac{\\partial F}{\\partial y} - \\frac{d}{dx}\\left(\\frac{\\partial F}{\\partial y\'}\\right) &= 0 \\\\ F - y\'\\frac{\\partial F}{\\partial y\'} &= C \\quad (\\partial F/\\partial x = 0) \\end{aligned}',
        meaning: 'Turns global path optimization into a local second-order ODE (or conserved first integral).',
      },
      {
        label: 'Hamilton’s Stationary Action',
        latex: '\\begin{aligned} S[q] &= \\int_{t_1}^{t_2} L(q, \\dot{q}, t)\\,dt, \\quad L = T - U \\\\ \\delta S &= 0 \\implies \\frac{d}{dt}\\left(\\frac{\\partial L}{\\partial \\dot{q}_i}\\right) - \\frac{\\partial L}{\\partial q_i} = 0 \\end{aligned}',
        meaning: 'Physical dynamics in any generalized coordinates follow directly from δS = 0.',
      },
      {
        label: 'Lagrange Multipliers & Transversality',
        latex: '\\begin{aligned} F^* &= F + \\lambda G \\quad (\\text{when } \\textstyle\\int G\\,dx = C) \\\\ \\Bigl[F &+ (\\psi\' - y\')\\frac{\\partial F}{\\partial y\'}\\Bigr]_{x_2} = 0 \\end{aligned}',
        meaning: 'Enforces isoperimetric side constraints and determines free or gliding endpoint slopes.',
      },
    ],
    topicIds: CALCULUS_VARIATIONS_TOPICS.map((t) => t.id),
    simulationIds: [
      'cv-functionals-variation',
      'cv-stationary-action-euler',
      'cv-constraints-isoperimetric',
      'cv-mechanical-applications',
    ],
    modules: [
      ...CALCULUS_VARIATIONS_TOPICS.map((t) => ({
        id: `mod-${t.id}`,
        kind: 'lesson' as const,
        title: `${t.sectionNumber ?? `${t.order}.`} ${t.title}`,
        refId: t.id,
      })),
      {
        id: 'mod-cv-lab',
        kind: 'simulation',
        title: 'Interactive Calculus of Variations Lab',
        refId: 'cv-functionals-variation',
      },
      {
        id: 'mod-cv-practice',
        kind: 'exercise-set',
        title: 'Calculus of Variations Practice Set',
        refId: 'calculus-of-variations',
      },
    ],
  },
  {
    id: 'lagrangian-mechanics',
    subjectId: 'classical-mechanics',
    resourceId: 'cm-foundations-text',
    number: 24,
    title: 'Lagrangian Mechanics',
    summary:
      'Formulate dynamics in arbitrary generalized coordinates across configuration space using virtual displacements, D’Alembert’s principle, Euler-Lagrange equations, holonomic vs. nonholonomic constraints with Lagrange multipliers, cyclic coordinates, Jacobi’s energy function, electromagnetic velocity-dependent potentials, and coupled pendulum systems.',
    estimatedMinutes: 210,
    status: 'available',
    learningObjectives: [
      'Select minimal generalized coordinates q_i and measure configuration-space dimension n = 3N − k under holonomic constraints.',
      'Derive Lagrange’s equations cleanly from virtual work and D’Alembert’s principle without calculating idle constraint reactions.',
      'Reintroduce constraint forces λ_α(t) via Lagrange multipliers and contrast holonomic constraints with Pfaffian nonholonomic rolling conditions.',
      'Exploit cyclic coordinates (Noether momenta), Jacobi’s energy function h, velocity-dependent electromagnetic Lagrangians, and coupled multi-DOF pendulums.',
    ],
    keyEquations: [
      {
        label: 'D’Alembert & Virtual Work',
        latex: '\\sum_{i=1}^N (\\mathbf{F}_i^{(a)} - \\dot{\\mathbf{p}}_i)\\cdot\\delta\\mathbf{r}_i = 0, \\quad Q_j = \\sum_i \\mathbf{F}_i^{(a)}\\cdot\\frac{\\partial\\mathbf{r}_i}{\\partial q_j}',
        meaning: 'Eliminates ideal constraint forces orthogonal to every virtual displacement δr_i.',
      },
      {
        label: 'Euler-Lagrange Equations',
        latex: 'L(q, \\dot{q}, t) = T - U, \\quad \\frac{d}{dt}\\left(\\frac{\\partial L}{\\partial \\dot{q}_j}\\right) - \\frac{\\partial L}{\\partial q_j} = Q_j^{\\text{nc}} + \\sum_\\alpha \\lambda_\\alpha a_{\\alpha j}',
        meaning: 'Governs motion in any curvilinear coordinates while recovering constraint forces via λ_α.',
      },
      {
        label: 'Cyclic Momenta & Energy Function',
        latex: '\\frac{\\partial L}{\\partial q_j} = 0 \\implies p_j = \\frac{\\partial L}{\\partial \\dot{q}_j} = \\text{const}, \\quad h = \\sum_j \\dot{q}_j p_j - L',
        meaning: 'Symmetry generates conserved canonical momentum; time-translation invariance conserves h.',
      },
      {
        label: 'Electromagnetic Lagrangian',
        latex: 'L = \\frac{1}{2}m\\dot{\\mathbf{r}}^2 + q\\dot{\\mathbf{r}}\\cdot\\mathbf{A}(\\mathbf{r},t) - q\\phi(\\mathbf{r},t), \\quad \\mathbf{p} = m\\mathbf{v} + q\\mathbf{A}',
        meaning: 'Reproduces the full Lorentz force using a velocity-dependent generalized potential U = q(φ − v·A).',
      },
    ],
    topicIds: LAGRANGIAN_MECHANICS_TOPICS.map((t) => t.id),
    simulationIds: [
      'lm-coords-virtual-work',
      'lm-constraints-multipliers',
      'lm-cyclic-energy-em',
      'lm-pendulums-coupled',
    ],
    modules: [
      ...LAGRANGIAN_MECHANICS_TOPICS.map((t) => ({
        id: `mod-${t.id}`,
        kind: 'lesson' as const,
        title: `${t.sectionNumber ?? `${t.order}.`} ${t.title}`,
        refId: t.id,
      })),
      {
        id: 'mod-lm-lab',
        kind: 'simulation',
        title: 'Interactive Lagrangian Mechanics Lab',
        refId: 'lm-coords-virtual-work',
      },
      {
        id: 'mod-lm-practice',
        kind: 'exercise-set',
        title: 'Lagrangian Mechanics Practice Set',
        refId: 'lagrangian-mechanics',
      },
    ],
  },
  {
    id: 'symmetry-conservation',
    subjectId: 'classical-mechanics',
    resourceId: 'cm-foundations-text',
    number: 25,
    title: 'Symmetry and Conservation Laws',
    summary:
      'Discover how continuous symmetries generate exact conservation laws via Noether’s theorem: unify time-translation invariance with energy, spatial homogeneity with linear momentum, isotropy with angular momentum, electromagnetic gauge transformations, and hidden dynamical symmetries such as the Laplace–Runge–Lenz vector.',
    estimatedMinutes: 150,
    status: 'available',
    learningObjectives: [
      'Distinguish discrete symmetries from smooth one-parameter continuous transformations and extract infinitesimal generators (ξᵢ, τ).',
      'Apply Noether’s master identity δ(L dt) = d(εF) to derive conserved charges Q = Σ pᵢξᵢ − hτ − F including Galilean boost invariants.',
      'Connect spacetime symmetries (time translation, spatial translation, and rotation) to energy, linear momentum, and angular momentum—and diagnose partial symmetry breaking.',
      'Analyze Lagrangian total-derivative shifts, electromagnetic gauge transformations (A + ∇χ, φ − ∂ₜχ), and generalized invariants like the Laplace–Runge–Lenz vector and helical screw charges.',
    ],
    keyEquations: [
      {
        label: 'Noether’s Theorem & Conserved Charge',
        latex: '\\delta(L\\,dt) = \\epsilon\\frac{dF}{dt}dt \\implies Q = \\sum_i p_i\\xi_i - h\\tau - F = \\text{const}',
        meaning: 'Every differentiable continuous symmetry up to a boundary derivative generates an exact constant of motion.',
      },
      {
        label: 'Spacetime Conservation Pillars',
        latex: '\\frac{dh}{dt} = -\\frac{\\partial L}{\\partial t}, \\quad \\dot{\\mathbf{P}} = \\sum_a \\frac{\\partial L}{\\partial \\mathbf{r}_a}, \\quad \\dot{\\mathbf{L}} = \\sum_a \\mathbf{r}_a \\times \\mathbf{F}_a',
        meaning: 'Homogeneity of time, homogeneity of space, and isotropy of space directly produce E, P, and L conservation.',
      },
      {
        label: 'Electromagnetic Gauge Invariance',
        latex: '\\mathbf{A}\' = \\mathbf{A} + \\nabla\\chi, \\quad \\phi\' = \\phi - \\frac{\\partial\\chi}{\\partial t} \\implies L\' = L + q\\frac{d\\chi}{dt}',
        meaning: 'Shifts canonical momentum p′ = p + q∇χ while leaving E, B, and trajectories r(t) strictly invariant.',
      },
      {
        label: 'Laplace–Runge–Lenz (LRL) Vector',
        latex: '\\mathbf{A} = \\mathbf{p}\\times\\mathbf{L} - mk\\hat{\\mathbf{r}}, \\quad |\\mathbf{A}| = mke',
        meaning: 'Hidden SO(4) symmetry invariant locking orbital orientation for pure 1/r potentials.',
      },
    ],
    topicIds: SYMMETRY_CONSERVATION_TOPICS.map((t) => t.id),
    simulationIds: [
      'sc-continuous-noether',
      'sc-spacetime-conservations',
      'sc-gauge-invariance',
      'sc-generalized-invariants',
    ],
    modules: [
      ...SYMMETRY_CONSERVATION_TOPICS.map((t) => ({
        id: `mod-${t.id}`,
        kind: 'lesson' as const,
        title: `${t.sectionNumber ?? `${t.order}.`} ${t.title}`,
        refId: t.id,
      })),
      {
        id: 'mod-sc-lab',
        kind: 'simulation',
        title: 'Interactive Symmetry & Conservation Lab',
        refId: 'sc-continuous-noether',
      },
      {
        id: 'mod-sc-practice',
        kind: 'exercise-set',
        title: 'Symmetry & Conservation Practice Set',
        refId: 'symmetry-conservation',
      },
    ],
  },
  {
    id: 'hamiltonian-mechanics',
    subjectId: 'classical-mechanics',
    resourceId: 'cm-foundations-text',
    number: 26,
    title: 'Hamiltonian Mechanics',
    summary:
      'Transition from tangent velocity configuration space to phase space via Legendre transformations: formulate Hamilton’s canonical equations, explore phase portraits and separatrices, compute Poisson brackets, design canonical transformations with generating functions, verify Liouville’s symplectic volume theorem, and solve integrable systems using Hamilton–Jacobi theory and action-angle variables.',
    estimatedMinutes: 185,
    status: 'available',
    learningObjectives: [
      'Convert Lagrangians into Hamiltonians H(q, p, t) via Legendre transformations and derive Hamilton’s symmetric first-order equations in canonical phase space.',
      'Sketch and interpret phase trajectories, elliptic centers, hyperbolic saddle points, and separatrices across harmonic, pendulum, and double-well systems.',
      'Apply Hamilton–Jacobi equations using principal function S(q, α, t) and characteristic function W(q, α), and solve integrable dynamics with action-angle variables (θ, I).',
      'Compute Poisson brackets {f, g}, verify fundamental bracket relations {qᵢ, pⱼ} = δᵢⱼ, generate canonical transformations via F₁–F₄, and explain Liouville’s symplectic phase-volume theorem.',
    ],
    keyEquations: [
      {
        label: 'Legendre Transform & Hamiltonian',
        latex: 'H(q,p,t) = \\sum_i p_i\\dot{q}_i - L(q,\\dot{q},t), \\quad p_i = \\frac{\\partial L}{\\partial\\dot{q}_i}',
        meaning: 'Trades velocity variables for canonical momenta while preserving full dynamical equivalence.',
      },
      {
        label: "Hamilton's Canonical Equations",
        latex: '\\dot{q}_i = \\frac{\\partial H}{\\partial p_i}, \\quad \\dot{p}_i = -\\frac{\\partial H}{\\partial q_i}, \\quad \\frac{dH}{dt} = \\frac{\\partial H}{\\partial t}',
        meaning: 'Doubles the coordinate count to 2n symmetric first-order flow equations in phase space.',
      },
      {
        label: 'Poisson Brackets & Symplectic J',
        latex: '\\{f,g\\} = \\sum_i \\left(\\frac{\\partial f}{\\partial q_i}\\frac{\\partial g}{\\partial p_i} - \\frac{\\partial f}{\\partial p_i}\\frac{\\partial g}{\\partial q_i}\\right), \\quad \\dot{z} = J\\nabla H',
        meaning: 'Algebraic commutator governing time evolution df/dt = {f,H} + ∂_t f and Hamiltonian vector fields.',
      },
      {
        label: 'Hamilton–Jacobi & Action-Angle',
        latex: 'H\\!\\left(q, \\frac{\\partial S}{\\partial q}, t\\right) + \\frac{\\partial S}{\\partial t} = 0, \\quad I = \\frac{1}{2\\pi}\\oint p\\,dq, \\quad \\omega(I) = \\frac{\\partial H}{\\partial I}',
        meaning: 'Maps dynamics to trivial coordinates via S and yields exact frequencies on invariant tori directly from H(I).',
      },
    ],
    topicIds: HAMILTONIAN_MECHANICS_TOPICS.map((t) => t.id),
    simulationIds: [
      'hm-phase-portrait',
      'hm-liouville-symplectic',
      'hm-canonical-action-angle',
      'hm-hamilton-jacobi-poisson',
    ],
    modules: [
      ...HAMILTONIAN_MECHANICS_TOPICS.map((t) => ({
        id: `mod-${t.id}`,
        kind: 'lesson' as const,
        title: `${t.sectionNumber ?? `${t.order}.`} ${t.title}`,
        refId: t.id,
      })),
      {
        id: 'mod-hm-lab',
        kind: 'simulation',
        title: 'Interactive Hamiltonian Mechanics Lab',
        refId: 'hm-phase-portrait',
      },
      {
        id: 'mod-hm-practice',
        kind: 'exercise-set',
        title: 'Hamiltonian Mechanics Practice Set',
        refId: 'hamiltonian-mechanics',
      },
    ],
  },
  {
    id: 'perturbation-theory',
    subjectId: 'classical-mechanics',
    resourceId: 'cm-foundations-text',
    number: 27,
    title: 'Perturbation Theory',
    summary:
      'Approximate nearly solvable nonlinear systems systematically using small-parameter expansions, Lindstedt–Poincaré strained time, multiple-scale envelopes, Krylov–Bogoliubov averaging, canonical perturbation, adiabatic invariants, and nonlinear resonance.',
    estimatedMinutes: 95,
    status: 'available',
    learningObjectives: [
      'Nondimensionalize mechanical equations to isolate the dimensionless small parameter ε ≪ 1 and diagnose regular vs. secular breakdown.',
      'Eliminate secular t sin(ω₀t) terms with Lindstedt–Poincaré frequency shifts, two-timing slow envelopes, and Krylov–Bogoliubov averaging.',
      'Construct first-order canonical generating functions S₁(J′, θ) and determine when slow parameter ramps preserve adiabatic action I = E/ω.',
      'Analyze backbone curvature, bistable 3-root overhangs, and hysteresis jumps in driven nonlinear Duffing resonators.',
    ],
    keyEquations: [
      {
        label: 'Asymptotic Expansion & Secular Breakdown',
        latex: 'x(t;\\varepsilon) = x_0(t) + \\varepsilon x_1(t) + \\dots, \\qquad t_{\\text{break}} \\sim \\frac{8\\omega_0}{3|\\varepsilon|A^2}',
        meaning: 'Naive regular series capture short-time distortions but fail when resonant forcing drives secular O(εt) growth.',
      },
      {
        label: 'Lindstedt–Poincaré & Multiple-Scale Flow',
        latex: '\\omega(\\varepsilon) = \\omega_0 + \\frac{3\\varepsilon A^2}{8\\omega_0}, \\qquad \\frac{d}{dt} = \\partial_{T_0} + \\varepsilon\\partial_{T_1}',
        meaning: 'Absorbing period shifts into τ = ωt or slow time T₁ = εt restores uniform long-time validity.',
      },
      {
        label: 'Canonical Perturbation & Adiabatic Action',
        latex: '\\omega_0 \\frac{\\partial S_1}{\\partial \\theta} = \\langle H_1 \\rangle_\\theta - H_1, \\qquad I = \\frac{1}{2\\pi}\\oint p\\,dq = \\frac{E(t)}{\\omega(t)}',
        meaning: 'Near-identity generating functions flatten bare action ripples while slow ramps conserve phase-space area 2πI.',
      },
    ],
    topicIds: PERTURBATION_THEORY_TOPICS.map((t) => t.id),
    simulationIds: [
      'pt-regular-secular',
      'pt-lindstedt-multiscale',
      'pt-canonical-adiabatic',
      'pt-nonlinear-resonance',
    ],
    modules: [
      ...PERTURBATION_THEORY_TOPICS.map((t) => ({
        id: `mod-${t.id}`,
        kind: 'lesson' as const,
        title: `${t.sectionNumber ?? `${t.order}.`} ${t.title}`,
        refId: t.id,
      })),
      {
        id: 'mod-pt-lab',
        kind: 'simulation',
        title: 'Interactive Perturbation Theory Lab',
        refId: 'pt-regular-secular',
      },
      {
        id: 'mod-pt-practice',
        kind: 'exercise-set',
        title: 'Perturbation Theory Practice Set',
        refId: 'perturbation-theory',
      },
    ],
  },
  {
    id: 'nonlinear-dynamics-chaos',
    subjectId: 'classical-mechanics',
    resourceId: 'cm-foundations-text',
    number: 28,
    title: 'Nonlinear Dynamics and Chaos',
    summary:
      'Master phase-plane geometry, Jacobian stability, limit cycles, local bifurcations, Poincaré sections, strange attractors, Lyapunov exponents, the logistic map, chaotic pendulums, and Hamiltonian KAM theory.',
    estimatedMinutes: 130,
    status: 'available',
    learningObjectives: [
      'Locate equilibria via nullclines and classify fixed points using Jacobian trace-determinant invariants.',
      'Analyze saddle-node, pitchfork, and Hopf bifurcations as control parameters cross stability thresholds.',
      'Quantify deterministic chaos on Lorenz attractors and logistic maps using Lyapunov exponents and Feigenbaum cascades.',
      'Contrast dissipative chaotic attractors with area-preserving Hamiltonian chaos and surviving KAM tori.',
    ],
    keyEquations: [
      {
        label: 'Jacobian Linearization & Divergence',
        latex: '\\dot{\\boldsymbol{\\eta}} = J(\\mathbf{x}^*)\\boldsymbol{\\eta}, \\qquad \\lambda_{\\pm} = \\frac{\\tau \\pm \\sqrt{\\tau^2 - 4\\Delta}}{2}',
        meaning: 'Trace τ = tr(J) and determinant Δ = det(J) classify every non-degenerate 2D equilibrium.',
      },
      {
        label: 'Lyapunov Divergence & Predictability Horizon',
        latex: '\\|\\delta(t)\\| \\approx \\delta_0 e^{\\lambda_1 t}, \\qquad t_p = \\frac{1}{\\lambda_1}\\ln\\!\\left(\\frac{\\delta_{\\text{tol}}}{\\delta_0}\\right)',
        meaning: 'Positive maximal Lyapunov exponent λ₁ > 0 bounds reliable forecasting logarithmically in precision.',
      },
      {
        label: 'Chirikov Standard Map (KAM Torus)',
        latex: 'p_{n+1} = p_n + K\\sin\\theta_n, \\qquad \\theta_{n+1} = \\theta_n + p_{n+1} \\pmod{2\\pi}',
        meaning: 'Area-preserving det(J)=1 map exhibiting invariant KAM curves below Greene’s threshold Kc ≈ 0.9716.',
      },
    ],
    topicIds: NONLINEAR_DYNAMICS_TOPICS.map((t) => t.id),
    simulationIds: [
      'nd-phase-stability',
      'nd-bifurcations',
      'nd-maps-chaos-lorenz',
      'nd-pendulum-kam',
    ],
    modules: [
      ...NONLINEAR_DYNAMICS_TOPICS.map((t) => ({
        id: `mod-${t.id}`,
        kind: 'lesson' as const,
        title: `${t.sectionNumber ?? `${t.order}.`} ${t.title}`,
        refId: t.id,
      })),
      {
        id: 'mod-nd-lab',
        kind: 'simulation',
        title: 'Interactive Nonlinear Dynamics & Chaos Lab',
        refId: 'nd-phase-stability',
      },
      {
        id: 'mod-nd-practice',
        kind: 'exercise-set',
        title: 'Nonlinear Dynamics & Chaos Practice Set',
        refId: 'nonlinear-dynamics-chaos',
      },
    ],
  },
  {
    id: 'continuum-mechanics',
    subjectId: 'classical-mechanics',
    resourceId: 'cm-foundations-text',
    number: 29,
    title: 'Continuum Mechanics',
    summary:
      'Bridge discrete matter to macroscopic fields across Lagrangian/Eulerian kinematics, deformation gradients, Cauchy stress, conservation laws, isotropic elasticity, ideal Euler/Bernoulli fluids, Navier–Stokes viscous flow, and continuum waves.',
    estimatedMinutes: 145,
    status: 'available',
    learningObjectives: [
      'Translate between material Lagrangian descriptions, spatial Eulerian fields, deformation gradients F, and finite vs. infinitesimal strain tensors.',
      'Apply Cauchy’s stress theorem t = σ·n̂ and universal conservation laws of mass, linear/angular momentum, and energy.',
      'Close continuum systems with isotropic Hookean elasticity and Newtonian fluid constitutive relations.',
      'Solve inviscid Euler/Bernoulli/vorticity problems, laminar Navier–Stokes profiles, boundary layers, and elastic P/S waves.',
    ],
    keyEquations: [
      {
        label: 'Cauchy’s Equation of Motion & Symmetry',
        latex: '\\begin{aligned} \\rho\\frac{D\\mathbf{v}}{Dt} &= \\nabla\\cdot\\boldsymbol{\\sigma} + \\rho\\mathbf{b} \\\\ \\boldsymbol{\\sigma} &= \\boldsymbol{\\sigma}^T \\end{aligned}',
        meaning: 'Universal momentum balance and angular-momentum symmetry holding across all solids and fluids.',
      },
      {
        label: 'Navier–Stokes & Continuity Equations',
        latex: '\\begin{aligned} \\rho(\\partial_t\\mathbf{v} + \\mathbf{v}\\cdot\\nabla\\mathbf{v}) &= -\\nabla p + \\mu\\nabla^2\\mathbf{v} + \\rho\\mathbf{g} \\\\ \\nabla\\cdot\\mathbf{v} &= 0 \\end{aligned}',
        meaning: 'Governing PDEs of incompressible viscous fluid flow balancing inertia, pressure, and viscous diffusion.',
      },
      {
        label: 'Elastic Wave Speeds',
        latex: '\\begin{aligned} c_P &= \\sqrt{\\frac{\\lambda + 2\\mu}{\\rho}} \\\\ c_S &= \\sqrt{\\frac{\\mu}{\\rho}} \\end{aligned}',
        meaning: 'Longitudinal P-waves propagate faster than transverse shear S-waves in isotropic elastic media.',
      },
    ],
    topicIds: CONTINUUM_MECHANICS_TOPICS.map((t) => t.id),
    simulationIds: [
      'cm-kinematics-strain',
      'cm-cauchy-stress-elastic',
      'cm-euler-bernoulli-vortex',
      'cm-navier-stokes-waves',
    ],
    modules: [
      ...CONTINUUM_MECHANICS_TOPICS.map((t) => ({
        id: `mod-${t.id}`,
        kind: 'lesson' as const,
        title: `${t.sectionNumber ?? `${t.order}.`} ${t.title}`,
        refId: t.id,
      })),
      {
        id: 'mod-cm-lab',
        kind: 'simulation',
        title: 'Interactive Continuum Mechanics Lab',
        refId: 'cm-kinematics-strain',
      },
      {
        id: 'mod-cm-practice',
        kind: 'exercise-set',
        title: 'Continuum Mechanics Practice Set',
        refId: 'continuum-mechanics',
      },
    ],
  },
  {
    id: 'special-relativity',
    subjectId: 'classical-mechanics',
    resourceId: 'cm-foundations-text',
    number: 30,
    title: 'Special Relativity and Classical Mechanics',
    summary:
      'Transition from Galilean boosts to Einstein’s postulates, Lorentz transformations, spacetime simultaneity, time dilation, length contraction, relativistic velocity composition, relativistic momentum and energy, the invariant energy-momentum relation, the Newtonian low-speed limit, and relativistic dynamics F = dp/dt.',
    estimatedMinutes: 130,
    status: 'available',
    learningObjectives: [
      'Contrast Galilean relativity against Einstein’s postulates and pinpoint why Newtonian mechanics breaks down near speed c.',
      'Compute Lorentz boosts, invariant spacetime intervals, simultaneity offsets, time dilation, and length contraction.',
      'Compose relativistic velocities, evaluate p = γm₀v and E = γm₀c², and apply E² = (pc)² + (m₀c²)².',
      'Recover Newtonian ½m₀v² in the v ≪ c limit and distinguish longitudinal γ³m₀ vs. transverse γm₀ dynamics.',
    ],
    keyEquations: [
      {
        label: 'Lorentz Boost & Spacetime Interval',
        latex: '\\begin{aligned} x\' &= \\gamma(x - \\beta ct) \\\\ ct\' &= \\gamma(ct - \\beta x) \\\\ s^2 &= (ct)^2 - x^2 \\end{aligned}',
        meaning: 'Hyperbolic spacetime rotation preserving vacuum light speed c across all inertial frames.',
      },
      {
        label: 'Relativistic Velocity, Time & Length',
        latex: '\\begin{aligned} \\Delta t &= \\gamma\\Delta\\tau, \\quad L = \\frac{L_0}{\\gamma} \\\\ u_x &= \\frac{u_x\' + v}{1 + v u_x\'/c^2} \\end{aligned}',
        meaning: 'Moving clocks run slow, moving parallel lengths contract, and speeds stay strictly below c.',
      },
      {
        label: 'Energy-Momentum Dispersion & Force',
        latex: '\\begin{aligned} E &= \\gamma m_0 c^2, \\quad \\mathbf{p} = \\gamma m_0 \\mathbf{v} \\\\ E^2 &= (pc)^2 + (m_0 c^2)^2 \\end{aligned}',
        meaning: 'Unifies massive particles and massless photons while collapsing smoothly to Newtonian ½m₀v² for v ≪ c.',
      },
    ],
    topicIds: SPECIAL_RELATIVITY_TOPICS.map((t) => t.id),
    simulationIds: [
      'sr-lorentz-minkowski',
      'sr-dilation-contraction',
      'sr-velocity-momentum',
      'sr-energy-dynamics',
    ],
    modules: [
      ...SPECIAL_RELATIVITY_TOPICS.map((t) => ({
        id: `mod-${t.id}`,
        kind: 'lesson' as const,
        title: `${t.sectionNumber ?? `${t.order}.`} ${t.title}`,
        refId: t.id,
      })),
      {
        id: 'mod-sr-lab',
        kind: 'simulation',
        title: 'Interactive Special Relativity Lab',
        refId: 'sr-lorentz-minkowski',
      },
      {
        id: 'mod-sr-practice',
        kind: 'exercise-set',
        title: 'Special Relativity Practice Set',
        refId: 'special-relativity',
      },
    ],
  },
  {
    id: 'statistical-mechanics',
    subjectId: 'classical-mechanics',
    resourceId: 'cm-foundations-text',
    number: 31,
    title: 'Statistical Mechanics and Classical Dynamics',
    summary:
      'Connect 6N Hamiltonian trajectories to thermodynamics through microstates and macrostates, phase-space density ρ(q,p,t), Liouville’s equation, microcanonical/canonical/grand-canonical ensembles, partition functions, equipartition, Maxwell–Boltzmann speeds, ergodicity, Boltzmann entropy, and coarse-grained irreversibility.',
    estimatedMinutes: 140,
    status: 'available',
    learningObjectives: [
      'Contrast 6N deterministic phase-space dynamics against coarse-grained macroscopic observables and combinatorial microstate multiplicities Ω.',
      'Prove phase-space incompressibility ∂ρ/∂t + {ρ, H} = 0 from Hamilton’s equations and verify area preservation.',
      'Evaluate microcanonical, canonical, and grand canonical weights alongside thermodynamic derivatives from partition functions Z and 𝒵.',
      'Apply equipartition, Maxwell–Boltzmann characteristic speed ordering, the ergodic hypothesis, and Boltzmann entropy S = k_B ln Ω.',
    ],
    keyEquations: [
      {
        label: 'Liouville Equation & Ensemble Weights',
        latex: '\\begin{aligned} \\frac{\\partial\\rho}{\\partial t} + \\{\\rho, H\\} &= 0 \\\\ P_s &= \\frac{e^{-\\beta E_s}}{Z}, \\quad F = -k_B T\\ln Z \\end{aligned}',
        meaning: 'Governs incompressible phase-fluid transport and equilibrium Boltzmann thermostat statistics.',
      },
      {
        label: 'Equipartition & Maxwell–Boltzmann Speeds',
        latex: '\\begin{aligned} U_{\\text{quad}} &= \\frac{f}{2}N k_B T \\\\ v_p < \\langle v \\rangle &< v_{\\text{rms}} = \\sqrt{\\frac{3k_B T}{m}} \\end{aligned}',
        meaning: 'Assigns ½ k_B T per quadratic mode and establishes exact thermal velocity ratios.',
      },
      {
        label: 'Boltzmann Entropy & Ergodicity',
        latex: '\\begin{aligned} S &= k_B \\ln \\Omega(E, V, N) \\\\ \\overline{A}_T &= \\langle A \\rangle_{\\text{mc}} \\end{aligned}',
        meaning: 'Unifies combinatorial irreversibility with long-time averaging across accessible phase space.',
      },
    ],
    topicIds: STATISTICAL_MECHANICS_TOPICS.map((t) => t.id),
    simulationIds: [
      'sm-phase-liouville',
      'sm-ensembles-partition',
      'sm-equipartition-maxwell',
      'sm-ergodic-entropy',
    ],
    modules: [
      ...STATISTICAL_MECHANICS_TOPICS.map((t) => ({
        id: `mod-${t.id}`,
        kind: 'lesson' as const,
        title: `${t.sectionNumber ?? `${t.order}.`} ${t.title}`,
        refId: t.id,
      })),
      {
        id: 'mod-sm-lab',
        kind: 'simulation',
        title: 'Interactive Statistical Mechanics Lab',
        refId: 'sm-phase-liouville',
      },
      {
        id: 'mod-sm-practice',
        kind: 'exercise-set',
        title: 'Statistical Mechanics Practice Set',
        refId: 'statistical-mechanics',
      },
    ],
  },
  {
    id: 'numerical-methods',
    subjectId: 'classical-mechanics',
    resourceId: 'cm-foundations-text',
    number: 32,
    title: 'Numerical Methods for Classical Mechanics',
    summary:
      'Integrate equations of motion on discrete time meshes through initial-value state reductions, Euler and Modified Euler schemes, Runge-Kutta and RK4 stepping, adaptive tolerance control, oscillator and central-force orbits, rigid-body quaternion kinematics, symplectic Velocity-Verlet conservation, numerical stability, and chaotic shadow trajectories.',
    estimatedMinutes: 150,
    status: 'available',
    learningObjectives: [
      'Reduce arbitrary second-order Newton and Euler-Lagrange ODEs to first-order state-space initial-value systems ẏ = f(t, y).',
      'Compare local and global truncation scaling across Explicit Euler O(Δt), Modified Euler O(Δt²), and Classical RK4 O(Δt⁴).',
      'Design adaptive step-size controllers for stiff systems and geometric Velocity-Verlet symplectic steppers for long-horizon Hamiltonian flow.',
      'Diagnose numerical energy drift, linear stability boundaries |R(hλ)| ≤ 1, quaternion norm preservation, and chaotic Lyapunov divergence.',
    ],
    keyEquations: [
      {
        label: 'Fourth-Order Runge-Kutta (RK4)',
        latex: '\\mathbf{y}_{n+1} = \\mathbf{y}_n + \\frac{\\Delta t}{6}\\left(\\mathbf{k}_1 + 2\\mathbf{k}_2 + 2\\mathbf{k}_3 + \\mathbf{k}_4\\right)',
        meaning: 'Combines four weighted slope stages per step to achieve fourth-order global accuracy O(Δt⁴).',
      },
      {
        label: 'Velocity-Verlet Symplectic Integrator',
        latex: '\\begin{aligned} x_{n+1} &= x_n + v_n\\Delta t + \\frac{1}{2}a_n\\Delta t^2 \\\\ v_{n+1} &= v_n + \\frac{1}{2}(a_n + a_{n+1})\\Delta t \\end{aligned}',
        meaning: 'Time-reversible, volume-preserving phase-space stepper that bounds Hamiltonian energy error indefinitely.',
      },
      {
        label: 'Linear Stability & Shadow Horizon',
        latex: '|R(h\\lambda)| \\le 1, \\quad \\|\\delta\\mathbf{z}(t)\\| \\approx \\|\\delta\\mathbf{z}_0\\| e^{\\lambda_{\\max} t}',
        meaning: 'Controls explicit step stability along oscillatory modes and finite predictability horizons in chaos.',
      },
    ],
    topicIds: NUMERICAL_METHODS_TOPICS.map((t) => t.id),
    simulationIds: [
      'nm-euler-rk4',
      'nm-adaptive-oscillator',
      'nm-symplectic-verlet',
      'nm-central-chaos',
    ],
    modules: [
      ...NUMERICAL_METHODS_TOPICS.map((t) => ({
        id: `mod-${t.id}`,
        kind: 'lesson' as const,
        title: `${t.sectionNumber ?? `${t.order}.`} ${t.title}`,
        refId: t.id,
      })),
      {
        id: 'mod-nm-lab',
        kind: 'simulation',
        title: 'Interactive Numerical Methods Lab',
        refId: 'nm-euler-rk4',
      },
      {
        id: 'mod-nm-practice',
        kind: 'exercise-set',
        title: 'Numerical Methods Practice Set',
        refId: 'numerical-methods',
      },
    ],
  },
  {
    id: 'molecular-dynamics',
    subjectId: 'classical-mechanics',
    resourceId: 'cm-foundations-text',
    number: 33,
    title: 'Classical Molecular Dynamics',
    summary:
      'Simulate interacting many-atom liquids and solids from Lennard-Jones and screened Coulomb potentials through periodic minimum-image boxes, Verlet neighbor lists, NVE Velocity-Verlet integration, NVT thermostats and NPT barostats, virial pressure, radial distribution functions g(r), mean-square displacement, Einstein diffusion, and block statistical uncertainty.',
    estimatedMinutes: 170,
    status: 'available',
    learningObjectives: [
      'Formulate atomistic N-body dynamics from classical pair potentials (Lennard-Jones 12-6, Coulomb, and Yukawa screening) and reduced dimensionless MD units.',
      'Implement periodic boundary conditions, minimum-image vector conventions, and Verlet neighbor-skin lists to eliminate surface artifacts in O(N) time.',
      'Distinguish microcanonical NVE Velocity-Verlet trajectories from Berendsen/Langevin NVT thermostats and isotropic NPT barostats via kinetic temperature and virial pressure.',
      'Extract local solvation structure g(r) and self-diffusion constants D from unwrapped mean-square displacement slopes.',
      'Quantify correlated trajectory error bars using statistical inefficiency and block-averaging plateau analysis.',
    ],
    keyEquations: [
      {
        label: 'Lennard-Jones 12-6 Potential',
        latex: 'U_{\\text{LJ}}(r) = 4\\varepsilon\\left[\\left(\\frac{\\sigma}{r}\\right)^{12} - \\left(\\frac{\\sigma}{r}\\right)^6\\right], \\quad r_{\\min} = 2^{1/6}\\sigma',
        meaning: 'Pairs short-range Pauli repulsion with long-range London dispersion attraction.',
      },
      {
        label: 'Minimum-Image Convention',
        latex: '\\Delta x_{\\text{mic}} = \\Delta x - L\\,\\operatorname{round}\\!\\left(\\frac{\\Delta x}{L}\\right)',
        meaning: 'Measures shortest separation across periodic box images when cutoff r_c < L/2.',
      },
      {
        label: 'Kinetic Temperature & Virial Pressure',
        latex: 'T = \\frac{2K}{N_{\\text{dof}} k_B}, \\quad P = \\rho k_B T + \\frac{1}{d V}\\sum_{i<j}\\mathbf{r}_{ij}\\cdot\\mathbf{F}_{ij}',
        meaning: 'Links atomic velocities and intermolecular pair virials to macroscopic thermodynamic state.',
      },
      {
        label: 'Radial Distribution Function',
        latex: 'g(r) = \\frac{V}{N^2}\\left\\langle \\sum_{i\\neq j}\\delta\\!\\left(\\mathbf{r}-\\mathbf{r}_{ij}\\right)\\right\\rangle',
        meaning: 'Measures normalized pair density in spherical or circular coordination shells around an atom.',
      },
      {
        label: 'Einstein Self-Diffusion Relation',
        latex: '\\text{MSD}(t) = \\langle |\\mathbf{r}_{\\text{unw}}(t) - \\mathbf{r}_{\\text{unw}}(0)|^2 \\rangle \\xrightarrow{t\\gg \\tau_c} 2dDt',
        meaning: 'Extracts macroscopic diffusion coefficient D from the linear asymptotic slope of unwrapped displacements.',
      },
      {
        label: 'Block-Averaging Standard Error',
        latex: '\\sigma_{\\bar{A}} = \\sqrt{\\frac{\\tau_{\\text{corr}}}{T}\\,\\sigma_A^2} = \\sqrt{\\frac{s}{N_s}\\,\\sigma_A^2}',
        meaning: 'Corrects naive trajectory error bars for serial autocorrelation time τ_corr.',
      },
    ],
    topicIds: MOLECULAR_DYNAMICS_TOPICS.map((t) => t.id),
    simulationIds: [
      'md-lennard-jones-forces',
      'md-pbc-verlet',
      'md-nvt-thermostat-barostat',
      'md-structure-transport',
    ],
    modules: [
      ...MOLECULAR_DYNAMICS_TOPICS.map((t) => ({
        id: `mod-${t.id}`,
        kind: 'lesson' as const,
        title: `${t.sectionNumber ?? `${t.order}.`} ${t.title}`,
        refId: t.id,
      })),
      {
        id: 'mod-md-lab',
        kind: 'simulation',
        title: 'Interactive Classical Molecular Dynamics Lab',
        refId: 'md-lennard-jones-forces',
      },
      {
        id: 'mod-md-practice',
        kind: 'exercise-set',
        title: 'Classical Molecular Dynamics Practice Set',
        refId: 'molecular-dynamics',
      },
    ],
  },
  {
    id: 'celestial-mechanics',
    subjectId: 'classical-mechanics',
    resourceId: 'cm-foundations-text',
    number: 34,
    title: 'Celestial Mechanics',
    summary:
      'Master gravitational multi-body dynamics from integrable two-body barycenters through coupled three-body and N-body orbits, the Circular Restricted Three-Body Problem, collinear L₁–L₃ and equilateral L₄/L₅ Lagrange points, Hill zero-velocity forbidden regions, rigid vs. fluid Roche limits, tidal phase-lag migration, J₂/Kozai secular perturbations, mean-motion resonances, and Gladman planetary Hill stability.',
    estimatedMinutes: 130,
    status: 'available',
    learningObjectives: [
      'Contrast integrable two-body barycentric motion with non-integrable three-body and N-body gravitational dynamics and the virial Lagrange–Jacobi identity.',
      'Derive co-rotating synodic CR3BP equations, locate L₁–L₅ Lagrange equilibria, and map Hill zero-velocity gateway thresholds via the Jacobi constant C_J.',
      'Calculate rigid versus fluid Roche limits, tidal phase-lag spin-orbit migration torque direction, and eccentric tidal dissipation heating.',
      'Analyze J₂ nodal/apsidal precession, Kozai–Lidov eccentricity-inclination exchanges, pendulum resonance libration, and Gladman planetary Hill stability.',
    ],
    keyEquations: [
      {
        label: 'Jacobi Constant & Synodic Potential',
        latex: 'C_J = 2\\Omega_{\\text{eff}}(x,y) - v^2, \\quad \\Omega_{\\text{eff}} = \\frac{x^2+y^2}{2} + \\frac{1-\\mu}{r_1} + \\frac{\\mu}{r_2}',
        meaning: 'Strictly conserved rotating-frame integral defining zero-velocity Hill boundaries.',
      },
      {
        label: 'Rigid & Fluid Roche Limits',
        latex: 'd_{\\text{rigid}} \\approx 1.26\\,R_p\\!\\left(\\frac{\\rho_p}{\\rho_s}\\right)^{1/3}, \\quad d_{\\text{fluid}} \\approx 2.44\\,R_p\\!\\left(\\frac{\\rho_p}{\\rho_s}\\right)^{1/3}',
        meaning: 'Threshold distances below which primary tidal shear disrupts self-gravitating moons.',
      },
      {
        label: 'Quadrupole Tidal Torque',
        latex: '\\tau_{\\text{tide}} = \\frac{3}{2}\\frac{k_2 G M_s^2 R_p^5}{r^6}\\sin(2\\delta)',
        meaning: 'Phase-lagged bulge transfers angular momentum between planetary spin and orbital radius.',
      },
      {
        label: 'J₂ Secular Precession Rates',
        latex: '\\dot{\\Omega} = -\\frac{3}{2}n J_2\\!\\left(\\frac{R_p}{p}\\right)^2\\cos i, \\quad \\dot{\\omega} = \\frac{3}{4}n J_2\\!\\left(\\frac{R_p}{p}\\right)^2(5\\cos^2 i - 1)',
        meaning: 'Equatorial oblateness drives retrograde nodes and flips apsidal precession at 63.43°.',
      },
      {
        label: 'Gladman Planetary Hill Stability',
        latex: 'R_H = \\frac{a_1+a_2}{2}\\left(\\frac{m_1+m_2}{3M_*}\\right)^{1/3}, \\quad \\Delta a \\ge 2\\sqrt{3}\\,R_H',
        meaning: 'Analytical separation threshold protecting coplanar circular two-planet pairs from close crossing.',
      },
    ],
    topicIds: CELESTIAL_MECHANICS_TOPICS.map((t) => t.id),
    simulationIds: [
      'cel-nbody-three-body',
      'cel-cr3bp-lagrange-hill',
      'cel-roche-tides',
      'cel-perturbations-resonances',
    ],
    modules: [
      ...CELESTIAL_MECHANICS_TOPICS.map((t) => ({
        id: `mod-${t.id}`,
        kind: 'lesson' as const,
        title: `${t.sectionNumber ?? `${t.order}.`} ${t.title}`,
        refId: t.id,
      })),
      {
        id: 'mod-cel-lab',
        kind: 'simulation',
        title: 'Interactive Celestial Mechanics Lab',
        refId: 'cel-nbody-three-body',
      },
      {
        id: 'mod-cel-practice',
        kind: 'exercise-set',
        title: 'Celestial Mechanics Practice Set',
        refId: 'celestial-mechanics',
      },
    ],
  },
  {
    id: 'advanced-rigid-body-dynamics',
    subjectId: 'classical-mechanics',
    resourceId: 'cm-foundations-text',
    number: 35,
    title: 'Advanced Rigid-Body and Gyroscopic Dynamics',
    summary:
      'Master 3D rotational kinematics and gyroscopic mechanics from SO(3) direction cosine matrices, ZXZ/ZYX Euler angles, gimbal lock, and unit quaternions through principal-frame Euler equations, Poinsot polhode ellipsoids, torque-free symmetric cones, heavy top effective potentials, gyroscopic precession, nutation regimes, intermediate-axis and damped major-axis stability, and aerospace reaction-wheel / gravity-gradient control.',
    estimatedMinutes: 135,
    status: 'available',
    learningObjectives: [
      'Represent 3D attitude using orthogonal SO(3) matrices, Euler angle sequences (diagnosing gimbal lock), and singularity-free unit quaternions with SLERP geodesics.',
      'Derive Euler’s equations in principal body coordinates and interpret torque-free Poinsot polhode intersections and symmetric body/space cones.',
      'Reduce the heavy symmetric top to a 1D effective potential well U_eff(u = cos θ) governing steady precession, wavy, cuspidal, and looping nutation.',
      'Prove the Tennis Racket / Dzhanibekov instability, Explorer-1 damped major-axis spin selection, and reaction-wheel / gravity-gradient spacecraft stabilization.',
    ],
    keyEquations: [
      {
        label: 'Quaternion Kinematics',
        latex: '\\dot{\\mathbf{q}} = \\frac{1}{2}\\,\\mathbf{q} \\otimes (0, \\boldsymbol{\\omega}_B), \\quad \\mathbf{v}_I = \\mathbf{q}\\otimes \\mathbf{v}_B \\otimes \\mathbf{q}^*',
        meaning: 'Singularity-free unit-quaternion propagation and 3D vector rotation on S³ → SO(3).',
      },
      {
        label: 'Euler’s Principal-Axis Equations',
        latex: 'I_1\\dot{\\omega}_1 - (I_2 - I_3)\\omega_2\\omega_3 = \\tau_1, \\quad \\text{(cyclic } 1,2,3\\text{)}',
        meaning: 'Body-frame rotational equations of motion coupling principal spin components.',
      },
      {
        label: 'Symmetric Top Body Precession',
        latex: '\\Omega_b = \\frac{I_3 - I_1}{I_1}\\omega_3, \\quad \\Omega_s = \\frac{L}{I_1}',
        meaning: 'Exact torque-free wobble frequencies of an axisymmetric body about symmetry axis e₃ and fixed L.',
      },
      {
        label: 'Heavy Top Effective Potential',
        latex: 'U_{\\text{eff}}(u) = \\frac{(p_\\phi - p_\\psi u)^2}{2I_1(1 - u^2)} + Mgl\\,u, \\quad u = \\cos\\theta',
        meaning: 'Governs nutation turning points u₁ ≤ cos θ ≤ u₂ and steady gyroscopic precession.',
      },
      {
        label: 'Linearized Principal-Axis Stability',
        latex: '\\sigma^2 = \\frac{(I_1 - I_2)(I_3 - I_1)}{I_2 I_3}\\omega_0^2, \\quad T_{\\min} = \\frac{L^2}{2I_{\\max}}',
        meaning: 'Intermediate axis has exponential growth (σ² > 0); internal dissipation selects maximum inertia I_max.',
      },
    ],
    topicIds: ADVANCED_RIGID_BODY_TOPICS.map((t) => t.id),
    simulationIds: [
      'arg-attitude-kinematics',
      'arg-torque-free-polhode',
      'arg-heavy-top-nutation',
      'arg-aerospace-stability',
    ],
    modules: [
      ...ADVANCED_RIGID_BODY_TOPICS.map((t) => ({
        id: `mod-${t.id}`,
        kind: 'lesson' as const,
        title: `${t.sectionNumber ?? `${t.order}.`} ${t.title}`,
        refId: t.id,
      })),
      {
        id: 'mod-arg-lab',
        kind: 'simulation',
        title: 'Interactive Advanced Rigid-Body Dynamics Lab',
        refId: 'arg-attitude-kinematics',
      },
      {
        id: 'mod-arg-practice',
        kind: 'exercise-set',
        title: 'Advanced Rigid-Body Dynamics Practice Set',
        refId: 'advanced-rigid-body-dynamics',
      },
    ],
  },
  {
    id: 'contact-impact-mechanics',
    subjectId: 'classical-mechanics',
    resourceId: 'cm-foundations-text',
    number: 36,
    title: 'Contact and Impact Mechanics',
    summary:
      'Master nonsmooth rigid-body and compliant contact dynamics from Signorini unilateral complementarity, Hertzian normal contact, and Coulomb friction cones through impulse-momentum jumps, Newton/Poisson/Stronge restitution laws, multi-contact Delassus LCP networks, rolling-slipping transitions, and contact-Jacobian rigid-body solvers.',
    estimatedMinutes: 120,
    status: 'available',
    learningObjectives: [
      'Formulate unilateral contact gaps and non-negative normal reactions using the Signorini complementarity relation gₙ ≥ 0, λₙ ≥ 0, gₙλₙ = 0.',
      'Analyze Coulomb static-kinetic friction cones and Hertzian / Kelvin–Voigt compliant contact force laws.',
      'Solve 2D eccentric rigid-body collisions in impulse space and compare Newton kinematic, Poisson kinetic, and Stronge energetic restitution.',
      'Compute simultaneous multi-contact impulses via the Delassus matrix and track rolling-slipping convergence and contact-Jacobian rigid-body dynamics.',
    ],
    keyEquations: [
      {
        label: 'Signorini Complementarity',
        latex: 'g_n \\ge 0, \\quad \\lambda_n \\ge 0, \\quad g_n\\lambda_n = 0',
        meaning: 'Bodies never interpenetrate, normal contact only pushes, and force vanishes whenever a gap opens.',
      },
      {
        label: 'Coulomb Friction Cone',
        latex: '\\|\\boldsymbol{\\lambda}_T\\| \\le \\mu_s \\lambda_n \\;(\\mathbf{v}_T = 0), \\quad \\boldsymbol{\\lambda}_T = -\\mu_k \\lambda_n \\frac{\\mathbf{v}_T}{\\|\\mathbf{v}_T\\|}',
        meaning: 'Tangential reaction lies inside the static cone at stick and opposes slip on the boundary.',
      },
      {
        label: 'Delassus Effective Mass & Impulse',
        latex: '\\mathbf{v}_c^+ = \\mathbf{v}_c^- + \\mathbf{G}\\,\\boldsymbol{\\Lambda}, \\quad \\mathbf{G} = \\mathbf{J}\\mathbf{M}^{-1}\\mathbf{J}^T',
        meaning: 'Inverse Delassus operator maps impulsive contact reactions to instantaneous contact-velocity jumps.',
      },
      {
        label: 'Stronge Energetic Restitution',
        latex: 'e_*^2 = -\\frac{W_{\\text{rest}}}{W_{\\text{comp}}}, \\quad \\Delta E \\le 0',
        meaning: 'Work-ratio restitution guarantees strictly non-positive energy dissipation even during eccentric frictional slip reversal.',
      },
      {
        label: 'Rolling Transition Time',
        latex: 't_{\\text{roll}} = \\frac{|v_0 - R\\omega_0|}{\\mu_k g\\,(1 + 1/k)}, \\quad I = k m R^2',
        meaning: 'Slip velocity decays linearly under constant kinetic friction until pure rolling v = Rω begins.',
      },
    ],
    topicIds: CONTACT_IMPACT_TOPICS.map((t) => t.id),
    simulationIds: [
      'cim-unilateral-friction',
      'cim-impulse-restitution',
      'cim-simultaneous-cradle',
      'cim-rolling-slip-contact',
    ],
    modules: [
      ...CONTACT_IMPACT_TOPICS.map((t) => ({
        id: `mod-${t.id}`,
        kind: 'lesson' as const,
        title: `${t.sectionNumber ?? `${t.order}.`} ${t.title}`,
        refId: t.id,
      })),
      {
        id: 'mod-cim-lab',
        kind: 'simulation',
        title: 'Interactive Contact and Impact Mechanics Lab',
        refId: 'cim-unilateral-friction',
      },
      {
        id: 'mod-cim-practice',
        kind: 'exercise-set',
        title: 'Contact and Impact Mechanics Practice Set',
        refId: 'contact-impact-mechanics',
      },
    ],
  },
  {
    id: 'oscillating-coupled-mechanics',
    subjectId: 'classical-mechanics',
    resourceId: 'cm-foundations-text',
    number: 37,
    title: 'Mechanics of Oscillating and Coupled Systems',
    summary:
      'Master parametric excitation, Mathieu’s equation, Ince–Strutt instability tongues, and damping thresholds alongside nonlinear Duffing hysteresis, Van der Pol limit cycles, coupled nonlinear mode-locking and self-trapping breathers, Adler synchronization, and Floquet unit-disk stability of periodic orbits.',
    estimatedMinutes: 125,
    status: 'available',
    learningObjectives: [
      'Reduce time-periodic parameter modulation to the canonical Mathieu equation and map bounded vs. exponentially growing tongues on the Ince–Strutt chart.',
      'Calculate the critical parametric modulation depth h_crit = 4ζ imposed by viscous damping at principal resonance Ω = 2ω₀.',
      'Contrast driven Duffing hardening/softening resonance overhangs and jump hysteresis against self-excited Van der Pol limit cycles.',
      'Quantify nonlinear self-trapping in coupled Duffing systems, Adler’s synchronization wedge K ≥ |Δω|, and Poincaré Floquet multipliers inside |μ| < 1.',
    ],
    keyEquations: [
      {
        label: 'Canonical Mathieu Equation',
        latex: '\\frac{d^2 x}{d\\tau^2} + \\bigl(\\delta + \\varepsilon\\cos 2\\tau\\bigr)x = 0, \\quad \\varepsilon_{\\text{crit}} = 4\\zeta',
        meaning: 'Principal parametric resonance occurs at δ = 1 (Ω = 2ω₀) whenever modulation overcomes viscous damping.',
      },
      {
        label: 'Duffing Harmonic Balance',
        latex: '\\left[\\left(\\alpha - \\Omega^2 + \\frac{3}{4}\\beta A^2\\right)^2 + (2\\zeta\\omega_0\\Omega)^2\\right]A^2 = F^2',
        meaning: 'Backbone ridge bends with βA² to create multi-valued bistable hysteresis.',
      },
      {
        label: 'Van der Pol Limit Cycle',
        latex: '\\ddot{x} - \\mu(1 - x^2)\\dot{x} + \\omega_0^2 x = 0, \\quad \\dot{A} \\approx \\frac{\\mu}{2}A\\left(1 - \\frac{A^2}{4}\\right)',
        meaning: 'Active pumping inside |x| < 1 and dissipation outside |x| > 1 attract orbits onto A* = 2.',
      },
      {
        label: 'Adler Synchronization Criterion',
        latex: '\\dot{\\psi} = \\Delta\\omega - K\\sin\\psi \\implies |\\Delta\\omega| \\le K \\;(\\text{Phase Locked})',
        meaning: 'Mismatched self-sustained oscillators lock onto a shared compromise frequency inside the Arnold tongue.',
      },
      {
        label: 'Floquet Stability Disk',
        latex: '\\delta\\mathbf{x}_{k+1} = \\mathbf{M}\\,\\delta\\mathbf{x}_k, \\quad \\text{Orbitally Stable} \\iff |\\mu_i| < 1',
        meaning: 'Poincaré monodromy crossings at μ = +1 (fold), −1 (flip), or e^{±iθ} (torus) classify periodic bifurcations.',
      },
    ],
    topicIds: OSCILLATING_COUPLED_TOPICS.map((t) => t.id),
    simulationIds: [
      'ocm-mathieu-parametric',
      'ocm-duffing-vdp',
      'ocm-coupled-sync',
      'ocm-floquet-stability',
    ],
    modules: [
      ...OSCILLATING_COUPLED_TOPICS.map((t) => ({
        id: `mod-${t.id}`,
        kind: 'lesson' as const,
        title: `${t.sectionNumber ?? `${t.order}.`} ${t.title}`,
        refId: t.id,
      })),
      {
        id: 'mod-ocm-lab',
        kind: 'simulation',
        title: 'Interactive Oscillating & Coupled Systems Lab',
        refId: 'ocm-mathieu-parametric',
      },
      {
        id: 'mod-ocm-practice',
        kind: 'exercise-set',
        title: 'Oscillating and Coupled Systems Practice Set',
        refId: 'oscillating-coupled-mechanics',
      },
    ],
  },
  {
    id: 'variational-geometric-mechanics',
    subjectId: 'classical-mechanics',
    resourceId: 'cm-foundations-text',
    number: 38,
    title: 'Further Variational and Geometric Mechanics',
    summary:
      'Unify Hamilton, Maupertuis, and Jacobi variational principles with Routhian reduction on quotient configuration spaces, symplectic 2-form geometry, degenerate Lie–Poisson manifolds, Liouville–Arnold integrability in action-angle tori, Hannay geometric holonomy, and rigid-body Montgomery phases.',
    estimatedMinutes: 145,
    status: 'available',
    learningObjectives: [
      'Contrast Hamilton’s isochronous fixed-endpoint action δS = 0 with Maupertuis’ isoenergetic abbreviated action ΔW = 0 and Jacobi’s Riemannian geodesic metric.',
      'Reduce symmetric Lagrangians via the partial Routhian transform onto quotient shape spaces Q/G with effective potentials and mechanical connection curvature.',
      'Formulate Hamiltonian evolution via closed nondegenerate symplectic 2-forms ω = dq ∧ dp and degenerate Lie–Poisson brackets foliated by Casimir invariants.',
      'Solve completely integrable systems in action-angle tori (I, θ) and compute adiabatic Hannay–Foucault and rigid-body Montgomery geometric phases.',
    ],
    keyEquations: [
      {
        label: "Jacobi–Maupertuis Geodesic Metric",
        latex: 'ds_{\\text{J}}^2 = 2\\bigl(E - V(\\mathbf{q})\\bigr)\\,a_{ij}(\\mathbf{q})\\,dq^i dq^j, \\quad \\delta\\int ds_{\\text{J}} = 0',
        meaning: 'Geometrizes conservative dynamics into curvature geodesics on the Hill region {q : V(q) < E}.',
      },
      {
        label: 'Routhian Partial Legendre Transform',
        latex: 'R(q, \\dot{q}; \\mu) = L - \\mu_a \\dot{\\psi}^a, \\quad \\frac{d}{dt}\\frac{\\partial R}{\\partial \\dot{q}} - \\frac{\\partial R}{\\partial q} = 0',
        meaning: 'Eliminates cyclic velocities in favor of conserved Noether momenta μ_a.',
      },
      {
        label: 'Symplectic Form & Lie–Poisson Bracket',
        latex: '\\iota_{X_H}\\omega = dH \\;(\\omega = dq \\wedge dp), \\quad \\dot{\\mathbf{\\Pi}} = \\mathbf{\\Pi} \\times \\mathbf{I}^{-1}\\mathbf{\\Pi}',
        meaning: 'Preserves oriented phase-space area (det F = 1) and Casimir spheres ||Π||² = C.',
      },
      {
        label: 'Action-Angle Tori & Hannay Holonomy',
        latex: 'I_k = \\frac{1}{2\\pi}\\oint p\\,dq, \\quad \\Delta\\Phi_{\\text{geom}} = -\\Omega_{\\text{solid}} = -2\\pi(1 - \\cos\\theta_0)',
        meaning: 'Integrable motion winds linearly on invariant tori while closed loops shift angle by a purely geometric solid angle.',
      },
    ],
    topicIds: VARIATIONAL_GEOMETRIC_TOPICS.map((t) => t.id),
    simulationIds: [
      'vgm-action-geodesics',
      'vgm-routhian-reduction',
      'vgm-symplectic-poisson',
      'vgm-action-angle-phases',
    ],
    modules: [
      ...VARIATIONAL_GEOMETRIC_TOPICS.map((t) => ({
        id: `mod-${t.id}`,
        kind: 'lesson' as const,
        title: `${t.sectionNumber ?? `${t.order}.`} ${t.title}`,
        refId: t.id,
      })),
      {
        id: 'mod-vgm-lab',
        kind: 'simulation',
        title: 'Interactive Variational & Geometric Mechanics Lab',
        refId: 'vgm-action-geodesics',
      },
      {
        id: 'mod-vgm-practice',
        kind: 'exercise-set',
        title: 'Variational and Geometric Mechanics Practice Set',
        refId: 'variational-geometric-mechanics',
      },
    ],
  },
  {
    id: 'em-intro',
    subjectId: 'electricity-magnetism',
    resourceId: 'em-foundations-text',
    number: 1,
    title: 'Introduction to Electricity and Magnetism',
    summary:
      'Trace the historical unification of electricity, magnetism, and light; examine electric charge quantization, conservation, and material conduction; compare Coulomb and Lorentz forces; master SI electromagnetic units and constants (ε₀, μ₀, c, Z₀); and connect microscopic atomic carriers to macroscopic and relativistic electromagnetism.',
    estimatedMinutes: 150,
    status: 'available',
    learningObjectives: [
      'Explain how Oersted, Faraday, Maxwell, and Hertz unified electricity, magnetism, and optics into classical electrodynamics.',
      'Apply charge quantization q = ne, net-charge conservation, and material conduction models across conductors, insulators, and semiconductors.',
      'Compare electrostatic Coulomb interactions against gravity and compute electromagnetic trajectories under the Lorentz force F = q(E + v × B).',
      'Verify electromagnetic SI base dimensions ([M, L, T, I]), fundamental constants ε₀μ₀ = 1/c² and Z₀ = √(μ₀/ε₀), macroscopic averaging, and Lorentz boosts of E and B.',
    ],
    keyEquations: [
      {
        label: 'Quantization & Conservation',
        latex: 'q = n\\,e\\quad (n\\in\\mathbb{Z}), \\qquad \\sum Q_{\\text{initial}} = \\sum Q_{\\text{final}}',
        meaning: 'Free macroscopic charge comes in integer multiples of e and never changes in total inside an isolated system.',
      },
      {
        label: 'Coulomb & Lorentz Force Laws',
        latex: '\\mathbf{F}_{12} = \\frac{1}{4\\pi\\varepsilon_0}\\frac{q_1 q_2}{r^2}\\hat{\\mathbf{r}}, \\qquad \\mathbf{F} = q(\\mathbf{E} + \\mathbf{v}\\times\\mathbf{B})',
        meaning: 'Governs static inverse-square interactions and full relativistic electromagnetic dynamics on moving charges.',
      },
      {
        label: 'Vacuum Constants & Impedance',
        latex: 'c = \\frac{1}{\\sqrt{\\mu_0\\varepsilon_0}} \\approx 2.998\\times 10^8\\,\\text{m/s}, \\qquad Z_0 = \\sqrt{\\frac{\\mu_0}{\\varepsilon_0}} \\approx 376.73\\,\\Omega',
        meaning: 'Binds electrostatic and magnetostatic constants directly to the speed of light and free-space wave impedance.',
      },
      {
        label: 'Relativistic Field Transformation',
        latex: "\\mathbf{E}'_\\perp = \\gamma(\\mathbf{E}_\\perp + \\mathbf{v}\\times\\mathbf{B}), \\qquad \\mathbf{B}'_\\perp = \\gamma\\!\\left(\\mathbf{B}_\\perp - \\frac{\\mathbf{v}\\times\\mathbf{E}}{c^2}\\right)",
        meaning: 'Demonstrates that electric and magnetic fields are observer-dependent projections of a single electromagnetic field tensor.',
      },
    ],
    topicIds: EM_INTRO_TOPICS.map((t) => t.id),
    simulationIds: [
      'em-intro-charge-conservation',
      'em-intro-coulomb-lorentz',
      'em-intro-units-constants',
      'em-intro-relativistic-fields',
    ],
    modules: [
      ...EM_INTRO_TOPICS.map((t) => ({
        id: `mod-${t.id}`,
        kind: 'lesson' as const,
        title: `${t.sectionNumber ?? `${t.order}.`} ${t.title}`,
        refId: t.id,
      })),
      {
        id: 'mod-em-intro-lab',
        kind: 'simulation',
        title: 'Interactive Introduction to E&M Lab',
        refId: 'em-intro-charge-conservation',
      },
      {
        id: 'mod-em-intro-practice',
        kind: 'exercise-set',
        title: 'Introduction to Electricity and Magnetism Practice Set',
        refId: 'em-intro',
      },
    ],
  },
  {
    id: 'em-math-tools',
    subjectId: 'electricity-magnetism',
    resourceId: 'em-foundations-text',
    number: 2,
    title: 'Mathematical Tools for Electromagnetism',
    summary:
      'Master vector algebra and differentiation; gradient, divergence, curl, and Laplacian operators; line, surface, and volume integrals; Gauss, Stokes, and Green theorems; orthogonal cylindrical and spherical metrics; Dirac delta functions, Fourier harmonics, complex phasors, Levi-Civita tensors, Helmholtz decomposition, and Laplace/Poisson boundary-value problems.',
    estimatedMinutes: 210,
    status: 'available',
    learningObjectives: [
      'Apply dot, cross, and BAC–CAB triple vector identities along with gradient, divergence, curl, and Laplacian operators across electromagnetic fields.',
      'Convert seamlessly between integral flux/circulation laws and local differential operators via Gauss’s Divergence Theorem, Stokes’ Theorem, and Green’s identities.',
      'Construct orthogonal curvilinear scale factors (h₁, h₂, h₃) and differential operators in Cartesian, cylindrical (ρ, φ, z), and spherical (r, θ, φ) coordinates.',
      'Use Dirac delta distributions, Fourier series/transforms, complex phasors, Levi-Civita tensors, Helmholtz decomposition, and uniqueness theorems to solve Laplace and Poisson BVPs.',
    ],
    keyEquations: [
      {
        label: 'Integral Theorems (Gauss & Stokes)',
        latex: '\\iiint_{\\mathcal{V}} (\\nabla\\cdot\\mathbf{F})\\,d\\tau = \\oiint_{\\partial\\mathcal{V}} \\mathbf{F}\\cdot d\\mathbf{a}, \\qquad \\iint_S (\\nabla\\times\\mathbf{F})\\cdot d\\mathbf{a} = \\oint_{\\partial S} \\mathbf{F}\\cdot d\\mathbf{l}',
        meaning: 'Bridges local source/vortex densities to closed-surface flux and loop circulation.',
      },
      {
        label: 'Curvilinear Gradient & Volume Metric',
        latex: '\\nabla V = \\sum_{i=1}^3 \\frac{1}{h_i}\\frac{\\partial V}{\\partial q_i}\\hat{e}_i, \\qquad d\\tau = h_1 h_2 h_3\\,dq_1\\,dq_2\\,dq_3',
        meaning: 'Unifies Cartesian (1,1,1), cylindrical (1,ρ,1), and spherical (1,r,r sin θ) vector calculus.',
      },
      {
        label: 'Dirac Delta & Poisson Kernel',
        latex: '\\nabla^2\\!\\left(\\frac{1}{|\\mathbf{r}-\\mathbf{r}\'|}\\right) = -4\\pi\\delta^3(\\mathbf{r}-\\mathbf{r}\'), \\qquad \\delta(g(x)) = \\sum_k \\frac{\\delta(x-x_k)}{|g\'(x_k)|}',
        meaning: 'Captures point-charge singularities rigorosly inside Poisson’s differential equation.',
      },
      {
        label: 'Helmholtz & Laplace/Poisson PDEs',
        latex: '\\mathbf{F} = -\\nabla U + \\nabla\\times\\mathbf{W}, \\qquad \\nabla^2 V = -\\frac{\\rho}{\\varepsilon_0}',
        meaning: 'Guarantees unique field reconstruction from divergence, curl, and boundary conditions.',
      },
    ],
    topicIds: EM_MATH_TOOLS_TOPICS.map((t) => t.id),
    simulationIds: [
      'em-math-vector-calculus',
      'em-math-coordinates',
      'em-math-delta-fourier-phasor',
      'em-math-helmholtz-bvp',
    ],
    modules: [
      ...EM_MATH_TOOLS_TOPICS.map((t) => ({
        id: `mod-${t.id}`,
        kind: 'lesson' as const,
        title: `${t.sectionNumber ?? `${t.order}.`} ${t.title}`,
        refId: t.id,
      })),
      {
        id: 'mod-em-math-tools-lab',
        kind: 'simulation',
        title: 'Interactive E&M Mathematical Tools Lab',
        refId: 'em-math-vector-calculus',
      },
      {
        id: 'mod-em-math-tools-practice',
        kind: 'exercise-set',
        title: 'Mathematical Tools for Electromagnetism Practice Set',
        refId: 'em-math-tools',
      },
    ],
  },
  {
    id: 'em-coulomb',
    subjectId: 'electricity-magnetism',
    resourceId: 'em-foundations-text',
    number: 3,
    title: "Electric Charge and Coulomb's Law",
    summary:
      'Explore electric charge properties, quantization, conservation, charging by friction/conduction/induction, scalar and vector Coulomb’s law, multi-charge superposition, continuous line/surface/volume integrations, electrostatic equilibrium, and industrial electrostatic applications.',
    estimatedMinutes: 175,
    status: 'available',
    learningObjectives: [
      'Explain charge quantization ($q = ne$), Lorentz frame invariance, scalar additivity, and closed-system charge conservation.',
      'Contrast triboelectric friction, equipotential conduction sharing, and grounded electrostatic induction.',
      'Apply vector Coulomb’s law and linear superposition across 2D and 3D point-charge clusters and symmetry axes.',
      'Integrate continuous linear ($\\lambda$), surface ($\\sigma$), and volume ($\\rho$) charge distributions and solve electrostatic equilibrium and deflection applications.',
    ],
    keyEquations: [
      {
        label: 'Quantization & Conservation',
        latex:
          '{\\small \\begin{aligned} q &= n\\,e, \\quad \\sum_i q_{i,\\text{init}} = \\sum_j q_{j,\\text{final}} \\\\ \\frac{\\partial\\rho}{\\partial t} + \\nabla\\cdot\\mathbf{J} &= 0 \\end{aligned}}',
        meaning: 'Free charges appear in exact integer quanta of e while global and local total charge never alter.',
      },
      {
        label: "Vector Coulomb's Law & Superposition",
        latex:
          '{\\small \\mathbf{F}_{\\text{net}}(\\mathbf{r}_0) = \\frac{q_0}{4\\pi\\varepsilon_0}\\sum_{i=1}^N q_i \\frac{\\mathbf{r}_0 - \\mathbf{r}_i}{|\\mathbf{r}_0 - \\mathbf{r}_i|^3}}',
        meaning: 'Sums independent inverse-square central force vectors across all discrete source charges.',
      },
      {
        label: 'Continuous Charge Force Integral',
        latex:
          '{\\small \\begin{aligned} \\mathbf{F} &= \\frac{q_0}{4\\pi\\varepsilon_0}\\int \\frac{\\mathbf{r} - \\mathbf{r}\'}{|\\mathbf{r} - \\mathbf{r}\'|^3}\\,dq\' \\\\ dq\' &\\in \\{\\lambda\\,dl\',\\; \\sigma\\,dA\',\\; \\rho\\,dV\'\\} \\end{aligned}}',
        meaning: 'Projects differential Coulomb elements into fixed components before integrating across rods, disks, and spheres.',
      },
      {
        label: 'Equilibrium & Electrostatic Deflection',
        latex:
          '{\\small \\begin{aligned} x_{\\text{eq}} &= \\frac{d}{1 + \\sqrt{q_2/q_1}} \\\\ \\tan\\theta\\sin^2\\theta &= \\frac{k_e |q_1 q_2|}{4 m g L^2} \\\\ Y_{\\text{tot}} &= \\frac{q E L}{m v_0^2}\\left(\\frac{L}{2} + D\\right) \\end{aligned}}',
        meaning: 'Governs collinear balance, hanging charged pendulums, and inkjet/precipitator beam steering.',
      },
    ],
    topicIds: EM_COULOMB_TOPICS.map((t) => t.id),
    simulationIds: [
      'em-coulomb-charge-charging',
      'em-coulomb-point-superposition',
      'em-coulomb-continuous-distributions',
      'em-coulomb-equilibrium-apps',
    ],
    modules: [
      ...EM_COULOMB_TOPICS.map((t) => ({
        id: `mod-${t.id}`,
        kind: 'lesson' as const,
        title: `${t.sectionNumber ?? `${t.order}.`} ${t.title}`,
        refId: t.id,
      })),
      {
        id: 'mod-em-coulomb-lab',
        kind: 'simulation',
        title: "Interactive Electric Charge & Coulomb's Law Lab",
        refId: 'em-coulomb-charge-charging',
      },
      {
        id: 'mod-em-coulomb-practice',
        kind: 'exercise-set',
        title: "Electric Charge and Coulomb's Law Practice Set",
        refId: 'em-coulomb',
      },
    ],
  },
  {
    id: 'em-electric-field',
    subjectId: 'electricity-magnetism',
    resourceId: 'em-foundations-text',
    number: 4,
    title: 'Electric Field',
    summary:
      'Develop the local field paradigm from point charges and superposition through uniformly charged rods, rings, disks, infinite lines, plane sheets, spherical shells, electric dipoles in uniform and nonuniform fields, field line geometry, and electric flux.',
    estimatedMinutes: 205,
    status: 'available',
    learningObjectives: [
      'Define electric field intensity E = F/q0 and compute net field vectors by linear superposition over discrete point charges.',
      'Integrate continuous charge geometries—finite rods, rings, disks, infinite lines, infinite sheets, and spheres—along symmetry axes.',
      'Derive axial, equatorial, and polar electric dipole fields, uniform-field torque τ = p × E, and nonuniform gradient forces F = (p · ∇)E.',
      'Interpret field-line rules, topological flux conservation, tilted-surface flux Φₑ = ∫ E · dA, and equipotential field visualization.',
    ],
    keyEquations: [
      {
        label: 'Electric Field Intensity & Superposition',
        latex:
          '{\\small \\begin{aligned} \\mathbf{E}(\\mathbf{r}) &= \\lim_{q_0\\to 0}\\frac{\\mathbf{F}}{q_0} \\\\ &= \\frac{1}{4\\pi\\varepsilon_0}\\sum_{i=1}^N q_i\\frac{\\mathbf{r}-\\mathbf{r}_i}{|\\mathbf{r}-\\mathbf{r}_i|^3} \\end{aligned}}',
        meaning: 'Local force per unit positive test charge summed linearly over discrete source charges.',
      },
      {
        label: 'Continuous Symmetry Benchmarks',
        latex:
          '{\\small \\begin{aligned} E_{\\text{ring}} &= \\frac{k_e Q z}{(z^2+R^2)^{3/2}}, \\quad E_{\\text{line}} = \\frac{\\lambda}{2\\pi\\varepsilon_0 r} \\\\ E_{\\text{disk}} &= \\frac{\\sigma}{2\\varepsilon_0}\\left(1-\\frac{z}{\\sqrt{z^2+R^2}}\\right), \\quad E_{\\text{sheet}} = \\frac{\\sigma}{2\\varepsilon_0} \\end{aligned}}',
        meaning: 'Exact on-axis and asymptotic fields linking finite rings/disks to infinite plane sheets and wires.',
      },
      {
        label: 'Dipole Field, Torque & Gradient Force',
        latex:
          '{\\small \\begin{aligned} \\mathbf{E}_{\\text{dip}} &= \\frac{p}{4\\pi\\varepsilon_0 r^3}(2\\cos\\theta\\,\\hat{\\mathbf{r}} + \\sin\\theta\\,\\hat{\\boldsymbol{\\theta}}) \\\\ \\boldsymbol{\\tau} &= \\mathbf{p}\\times\\mathbf{E}, \\quad U = -\\mathbf{p}\\cdot\\mathbf{E}, \\quad \\mathbf{F} = (\\mathbf{p}\\cdot\\nabla)\\mathbf{E} \\end{aligned}}',
        meaning: 'Far-field 1/r³ dipole pattern, alignment torque in uniform fields, and net attraction in field gradients.',
      },
      {
        label: 'Electric Flux & Field Line Topology',
        latex:
          '{\\small \\Phi_E = \\int_S \\mathbf{E}\\cdot d\\mathbf{A} = \\int_S E\\cos\\theta\\,dA, \\qquad \\Phi_{\\text{closed}} = \\frac{Q_{\\text{enc}}}{\\varepsilon_0}}',
        meaning: 'Surface integral counting net field lines piercing oriented area elements and closed Gaussian enclosures.',
      },
    ],
    topicIds: EM_ELECTRIC_FIELD_TOPICS.map((t) => t.id),
    simulationIds: [
      'em-ef-point-superposition',
      'em-ef-continuous-distributions',
      'em-ef-dipole-dynamics',
      'em-ef-lines-flux',
    ],
    modules: [
      ...EM_ELECTRIC_FIELD_TOPICS.map((t) => ({
        id: `mod-${t.id}`,
        kind: 'lesson' as const,
        title: `${t.sectionNumber ?? `${t.order}.`} ${t.title}`,
        refId: t.id,
      })),
      {
        id: 'mod-em-ef-lab',
        kind: 'simulation',
        title: 'Interactive Electric Field Lab',
        refId: 'em-ef-point-superposition',
      },
      {
        id: 'mod-em-ef-practice',
        kind: 'exercise-set',
        title: 'Electric Field Practice Set',
        refId: 'em-electric-field',
      },
    ],
  },
];

export const SIMULATIONS: SimulationConfig[] = [
  {
    id: 'representation',
    chapterId: 'vectors',
    title: 'Vector Representation',
    shortTitle: 'Representation',
    summary: 'Drag the vector tip directly on the Cartesian plane or adjust magnitude and angle to observe live component coordinates.',
    dimension: '2D',
    learningObjectives: [
      'Relate a vector’s geometric arrow length and angle to its Cartesian coordinates (Ax, Ay).',
      'Observe how quadrant signs change as the standard polar angle sweeps from 0° to 360°.',
    ],
    relatedTopics: ['Introduction to Vectors', 'Graphical Representation of Vectors', 'Magnitude and Direction'],
    keyEquationLatex: '\\vec{A} = (A_x, A_y) = (A\\cos\\theta,\\, A\\sin\\theta)',
    quickCheck: {
      prompt: 'If you drag the tip of A to (-3, -4), what are its magnitude and quadrant?',
      options: ['Magnitude 5 in Quadrant III', 'Magnitude 7 in Quadrant III', 'Magnitude 5 in Quadrant II', 'Magnitude 1 in Quadrant IV'],
      correctIndex: 0,
      explanation: 'Both coordinates are negative (Quadrant III), and $\\sqrt{(-3)^2 + (-4)^2} = 5$.',
    },
  },
  {
    id: 'addition',
    chapterId: 'vectors',
    title: 'Vector Addition',
    shortTitle: 'Addition',
    summary: 'Combine two adjustable vectors A and B into resultant R = A + B using either the head-to-tail or parallelogram geometric construction.',
    dimension: '2D',
    learningObjectives: [
      'Compare the head-to-tail and parallelogram methods for adding two vectors.',
      'Verify that algebraic component sums Rx = Ax + Bx and Ry = Ay + By match the geometric resultant.',
    ],
    relatedTopics: ['Vector Addition', 'Applications of Vectors'],
    keyEquationLatex: 'R_x = A_x + B_x,\\; R_y = A_y + B_y,\\; R = \\sqrt{R_x^2 + R_y^2}',
    quickCheck: {
      prompt: 'When are the head-to-tail and parallelogram methods guaranteed to produce the same resultant R?',
      options: [
        'Only when A and B are perpendicular',
        'Always, for any pair of vectors A and B',
        'Only when |A| = |B|',
        'Only in Quadrant I',
      ],
      correctIndex: 1,
      explanation: 'Translating B to the tip of A forms one half of the exact parallelogram whose diagonal is R = A + B.',
    },
  },
  {
    id: 'subtraction',
    chapterId: 'vectors',
    title: 'Vector Subtraction',
    shortTitle: 'Subtraction',
    summary: 'Visualize A - B by flipping vector B into -B and performing head-to-tail addition A + (-B).',
    dimension: '2D',
    learningObjectives: [
      'Interpret the negative vector -B as a 180° reversal of B with unchanged magnitude.',
      'Connect A - B geometrically to both A + (-B) and the tip-to-tip difference arrow.',
    ],
    relatedTopics: ['Vector Subtraction', 'Position and Displacement Vectors'],
    keyEquationLatex: '\\vec{D} = \\vec{A} - \\vec{B} = \\vec{A} + (-\\vec{B})',
    quickCheck: {
      prompt: 'If vector B = (3, -2), what is the negative vector -B?',
      options: ['(-3, -2)', '(3, 2)', '(-3, 2)', '(2, -3)'],
      correctIndex: 2,
      explanation: 'Negating a vector reverses the sign of every component: $-(3, -2) = (-3, 2)$.',
    },
  },
  {
    id: 'resolution',
    chapterId: 'vectors',
    title: 'Resolution of Vectors',
    shortTitle: 'Resolution',
    summary: 'Animate perpendicular projections onto the x and y axes and inspect how Ax = A cos(θ) and Ay = A sin(θ) vary with angle.',
    dimension: '2D',
    learningObjectives: [
      'Visualize how a single vector decomposes into independent orthogonal shadows Ax and Ay.',
      'Predict at which angles Ax or Ay vanishes or reaches maximum magnitude.',
    ],
    relatedTopics: ['Resolution of Vectors', 'Rectangular Components'],
    keyEquationLatex: 'A_x = A\\cos\\theta, \\quad A_y = A\\sin\\theta',
    quickCheck: {
      prompt: 'As θ increases from 0° to 90° for a fixed magnitude A, how do Ax and Ay behave?',
      options: [
        'Both Ax and Ay increase',
        'Ax decreases while Ay increases',
        'Ax increases while Ay decreases',
        'Both stay constant',
      ],
      correctIndex: 1,
      explanation: 'Between 0° and 90°, $\\cos\\theta$ decreases from 1 to 0 while $\\sin\\theta$ increases from 0 to 1.',
    },
  },
  {
    id: 'unit-vectors',
    chapterId: 'vectors',
    title: 'Unit Vectors (i, j, k)',
    shortTitle: 'Unit Vectors',
    summary: 'Construct vectors in 2D or full 3D space using standard basis unit vectors i, j, and k, and inspect the normalized unit direction vector.',
    dimension: '2D/3D',
    learningObjectives: [
      'Express any 2D or 3D vector as A = Ax i + Ay j + Az k.',
      'Verify that the normalized unit vector û = A / |A| always maintains magnitude 1.',
    ],
    relatedTopics: ['Unit Vectors', 'Rectangular Components'],
    keyEquationLatex: '\\vec{A} = A_x\\hat{i} + A_y\\hat{j} + A_z\\hat{k}, \\quad \\hat{u} = \\frac{\\vec{A}}{|\\vec{A}|}',
    quickCheck: {
      prompt: 'If you double every component (Ax, Ay, Az) of vector A, what happens to its unit vector û = A / |A|?',
      options: [
        'Its magnitude doubles to 2',
        'It reverses direction',
        'It stays completely unchanged with magnitude 1',
        'It becomes zero',
      ],
      correctIndex: 2,
      explanation: 'Both the vector and its magnitude double, so the factor of 2 cancels out and the pure direction unit vector û is unchanged.',
    },
  },
  {
    id: 'dot-product',
    chapterId: 'vectors',
    title: 'Dot Product Explorer',
    shortTitle: 'Dot Product',
    summary: 'Adjust two vectors to explore how the enclosed angle θ governs A · B = AB cos(θ) and the scalar projection of A onto B.',
    dimension: '2D',
    learningObjectives: [
      'Observe why perpendicular vectors always yield A · B = 0.',
      'See how acute angles give positive dot products and obtuse angles give negative dot products.',
    ],
    relatedTopics: ['Dot Product (Scalar Product)', 'Applications of Vectors'],
    keyEquationLatex: '\\vec{A} \\cdot \\vec{B} = |\\vec{A}||\\vec{B}|\\cos\\theta = A_x B_x + A_y B_y',
    quickCheck: {
      prompt: 'What sign does the dot product A · B have when the angle between A and B is 120°?',
      options: ['Positive', 'Zero', 'Negative', 'Undefined'],
      correctIndex: 2,
      explanation: 'For angles between $90^\\circ$ and $180^\\circ$, $\\cos\\theta < 0$, making the dot product negative.',
    },
  },
  {
    id: 'cross-product',
    chapterId: 'vectors',
    title: '3D Cross Product & Right-Hand Rule',
    shortTitle: 'Cross Product 3D',
    summary: 'Orbit freely in 3D space to visualize A, B, their spanned parallelogram area, and the perpendicular resultant A × B.',
    dimension: '3D',
    learningObjectives: [
      'Verify visually that A × B is strictly perpendicular to the plane containing A and B.',
      'Relate |A × B| = AB sin(θ) to the area of the spanned parallelogram and the right-hand rule.',
    ],
    relatedTopics: ['Cross Product (Vector Product)', 'Unit Vectors'],
    keyEquationLatex: '|\\vec{A} \\times \\vec{B}| = |\\vec{A}||\\vec{B}|\\sin\\theta',
    quickCheck: {
      prompt: 'When are two non-zero 3D vectors guaranteed to have a cross product of zero?',
      options: [
        'When they are perpendicular (90°)',
        'When they are parallel (0°) or antiparallel (180°)',
        'When they have equal lengths',
        'When they lie in the xy-plane',
      ],
      correctIndex: 1,
      explanation: 'Since $\\sin(0^\\circ) = \\sin(180^\\circ) = 0$, parallel and antiparallel vectors span zero area and give $\\vec{A} \\times \\vec{B} = \\vec{0}$.',
    },
  },
  {
    id: 'displacement',
    chapterId: 'vectors',
    title: 'Position and Displacement',
    shortTitle: 'Displacement',
    summary: 'Drag an object’s initial position r1 and final position r2 to observe the coordinate-independent displacement vector Δr = r2 - r1.',
    dimension: '2D',
    learningObjectives: [
      'Distinguish position vectors anchored at the origin from the displacement vector connecting r1 to r2.',
      'Verify that Δr = r2 - r1 gives both straight-line distance and heading.',
    ],
    relatedTopics: ['Position and Displacement Vectors', 'Vector Subtraction', 'Scalars and Vectors'],
    keyEquationLatex: '\\Delta\\vec{r} = \\vec{r}_2 - \\vec{r}_1 = (x_2 - x_1)\\hat{i} + (y_2 - y_1)\\hat{j}',
    quickCheck: {
      prompt: 'If an object starts at (4, 3) and returns to (4, 3) after wandering around the grid, what is Δr?',
      options: ['(8, 6)', '(4, 3)', '(0, 0)', '5 units'],
      correctIndex: 2,
      explanation: 'Because initial and final positions match ($\\vec{r}_2 = \\vec{r}_1$), $\\Delta\\vec{r} = \\vec{0} = (0, 0)$.',
    },
  },
  {
    id: 'kinematics-motion',
    chapterId: 'kinematics',
    title: '1D Position, Time Interval & Displacement',
    shortTitle: '1D Motion',
    summary: 'Track a moving particle along a straight 1D axis while comparing signed displacement Δx against total path distance d over [t₁, t₂].',
    dimension: '1D',
    learningObjectives: [
      'Interpret signed coordinates x(t₁) and x(t₂) on a directed number line.',
      'Observe how direction reversals make total distance exceed |Δx|.',
    ],
    relatedTopics: ['Introduction', 'Position', 'Time interval', 'Displacement'],
    keyEquationLatex: '\\begin{aligned} \\Delta x &= x(t_2) - x(t_1) \\\\ d &= \\int_{t_1}^{t_2} |v(t)|\\,dt \\end{aligned}',
    quickCheck: {
      prompt: 'When does total distance traveled d strictly exceed |Δx|?',
      options: [
        'Whenever initial position x₀ is negative',
        'Whenever the particle reverses direction inside [t₁, t₂]',
        'Whenever velocity is constant and positive',
        'Whenever Δt > 1 s',
      ],
      correctIndex: 1,
      explanation: 'A direction reversal cancels part of the net displacement Δx while adding positively to path distance d.',
    },
  },
  {
    id: 'kinematics-velocity',
    chapterId: 'kinematics',
    title: 'Average vs. Instantaneous Velocity',
    shortTitle: 'Velocity & Slopes',
    summary: 'Compare the secant line slope v_avg across [t₁, t₂] against the instantaneous tangent line v(t) = dx/dt as Δt shrinks.',
    dimension: '1D',
    learningObjectives: [
      'Relate average velocity Δx/Δt to the secant chord on an x–t graph.',
      'Watch the secant slope converge to the tangent slope dx/dt as Δt → 0.',
    ],
    relatedTopics: ['Average velocity', 'Instantaneous velocity'],
    keyEquationLatex: '\\begin{aligned} v_{\\text{avg}} &= \\frac{x(t_2) - x(t_1)}{t_2 - t_1} \\\\ v(t) &= \\frac{dx}{dt} \\end{aligned}',
    quickCheck: {
      prompt: 'What happens to the secant line on x(t) as you shrink t₁ and t₂ tightly around instant t?',
      options: [
        'Its slope approaches zero',
        'It becomes vertical',
        'Its slope converges to the instantaneous velocity v(t) = dx/dt',
        'It equals the area under x(t)',
      ],
      correctIndex: 2,
      explanation: 'By the limit definition of the derivative, shrinking Δt → 0 turns the secant chord into the tangent line.',
    },
  },
  {
    id: 'kinematics-acceleration',
    chapterId: 'kinematics',
    title: 'Average & Instantaneous Acceleration',
    shortTitle: 'Acceleration',
    summary: 'Explore secant a_avg and tangent a(t) = dv/dt on v(t), and see how the signs of v and a determine speeding up vs. slowing down.',
    dimension: '1D',
    learningObjectives: [
      'Distinguish average acceleration Δv/Δt from instantaneous slope dv/dt.',
      'Identify speeding up (v·a > 0) versus slowing down (v·a < 0).',
    ],
    relatedTopics: ['Average acceleration', 'Instantaneous acceleration'],
    keyEquationLatex: '\\begin{aligned} a_{\\text{avg}} &= \\frac{\\Delta v}{\\Delta t} \\\\ a(t) &= \\frac{dv}{dt} = \\frac{d^2x}{dt^2} \\end{aligned}',
    quickCheck: {
      prompt: 'If a particle has v = -6 m/s and a = -2 m/s² at instant t, what is its speed doing?',
      options: [
        'Slowing down because a is negative',
        'Speeding up in the -x direction because v and a share the same sign',
        'Remaining constant',
        'Reversing immediately',
      ],
      correctIndex: 1,
      explanation: 'Speed increases whenever v and a point in the same direction (v·a > 0).',
    },
  },
  {
    id: 'kinematics-constant-accel',
    chapterId: 'kinematics',
    title: 'Constant Acceleration & Graph Areas',
    shortTitle: 'Constant Accel & Areas',
    summary: 'Inspect synchronized a–t, v–t, and x–t graphs with live shaded areas Δv = aΔt and Δx = v₁Δt + ½a(Δt)².',
    dimension: '1D',
    learningObjectives: [
      'Connect the rectangular area under a(t) to Δv.',
      'Decompose the trapezoid area under v(t) into a rectangle plus triangle yielding Δx.',
    ],
    relatedTopics: ['Constant acceleration', 'Area under the a–t graph', 'Area under the v–t graph'],
    keyEquationLatex: '\\begin{aligned} \\Delta v &= a\\Delta t \\\\ \\Delta x &= v_1\\Delta t + \\tfrac{1}{2}a(\\Delta t)^2 \\end{aligned}',
    quickCheck: {
      prompt: 'In the v–t trapezoid decomposition, what does the triangular upper piece ½a(Δt)² represent?',
      options: [
        'Initial velocity',
        'Additional displacement caused by changing velocity at rate a',
        'Total acceleration',
        'Elapsed time',
      ],
      correctIndex: 1,
      explanation: 'The rectangle v₁Δt is displacement at constant initial velocity; the triangle ½a(Δt)² adds the extra displacement from acceleration.',
    },
  },
  {
    id: 'kinematics-integrals',
    chapterId: 'kinematics',
    title: 'Indefinite & Definite Integrals in Kinematics',
    shortTitle: 'Integrals & Riemann',
    summary: 'Vary jerk j and Riemann subintervals N to watch midpoint rectangles converge to ∫a(t)dt = Δv and ∫v(t)dt = Δx, alongside antiderivative shifts + C.',
    dimension: '1D',
    learningObjectives: [
      'See how initial condition C selects a single curve from the antiderivative family ∫a(t)dt + C.',
      'Compare N-bin Riemann midpoint sums against exact definite integrals of a(t) and v(t).',
    ],
    relatedTopics: [
      'Change of velocity as the indefinite integral',
      'Area as the indefinite integral',
      'Definite integral of acceleration',
      'Displacement as the definite integral of velocity',
    ],
    keyEquationLatex: '\\begin{aligned} v(t_2) - v(t_1) &= \\int_{t_1}^{t_2} a(t)\\,dt \\\\ x(t_2) - x(t_1) &= \\int_{t_1}^{t_2} v(t)\\,dt \\end{aligned}',
    quickCheck: {
      prompt: 'When v(t) crosses zero inside [t₁, t₂], how does ∫v(t)dt differ from ∫|v(t)|dt?',
      options: [
        'They are always identical',
        '∫v(t)dt gives signed net displacement Δx, while ∫|v(t)|dt gives total distance traveled',
        '∫v(t)dt gives acceleration',
        '∫|v(t)|dt can be negative',
      ],
      correctIndex: 1,
      explanation: 'Negative velocity lobes subtract in ∫v(t)dt (displacement) but add positively in ∫|v(t)|dt (distance).',
    },
  },
  {
    id: 'kinematics2d-vectors',
    chapterId: 'kinematics-2d',
    title: '2D Position, Velocity & Acceleration Vectors',
    shortTitle: '2D Vectors & a∥/a⊥',
    summary:
      'Trace a planar trajectory r(t), compare chord displacement Δr against tangent velocity v(t), and decompose a into parallel a∥ and normal a⊥.',
    dimension: '2D',
    learningObjectives: [
      'See how v(t) = dr/dt always points tangent to the curved 2D path.',
      'Separate acceleration into speed-changing a∥ and direction-turning a⊥.',
    ],
    relatedTopics: [
      'Introduction to Two-Dimensional Motion',
      'Position Vector in Two Dimensions',
      'Displacement Vector in Two Dimensions',
      'Instantaneous Velocity Vector',
      'Average & Instantaneous Acceleration Vectors',
    ],
    keyEquationLatex:
      '\\begin{aligned} \\vec{v}(t) &= \\frac{d\\vec{r}}{dt} \\\\ \\vec{a} &= \\vec{a}_\\parallel + \\vec{a}_\\perp \\end{aligned}',
    quickCheck: {
      prompt: 'When a_∥ is negative while a_⊥ is non-zero, what is the moving particle doing?',
      options: [
        'Speeding up in a straight line',
        'Slowing down while curving along its trajectory',
        'Moving at constant speed around a circle',
        'Stationary at the origin',
      ],
      correctIndex: 1,
      explanation: 'Negative a_∥ opposes velocity v so speed drops, while non-zero a_⊥ bends the path.',
    },
  },
  {
    id: 'kinematics2d-projectile',
    chapterId: 'kinematics-2d',
    title: 'Projectile Motion & Parabolic Trajectory Lab',
    shortTitle: 'Projectile Motion',
    summary:
      'Launch projectiles from ground or elevated cliffs, inspect live vx and vy components, and compare complementary launch angles.',
    dimension: '2D',
    learningObjectives: [
      'Verify that vx stays constant throughout flight while vy changes at −g.',
      'Observe complementary angles (θ₀ and 90° − θ₀) matching horizontal range R on level ground.',
    ],
    relatedTopics: [
      'Projectile Motion: Equations & Independence of Axes',
      'Parabolic Trajectory Equation',
      'Time of Flight, Maximum Height & Horizontal Range',
    ],
    keyEquationLatex:
      '\\begin{aligned} x(t) &= (v_0\\cos\\theta_0)t \\\\ y(t) &= y_0 + v_{0y}t - \\tfrac{1}{2}gt^2 \\end{aligned}',
    quickCheck: {
      prompt: 'With y₀ = 0, launching at 30° vs. 60° at the same speed v₀ gives:',
      options: [
        'Greater range at 30°',
        'Greater range at 60°',
        'Identical horizontal range R, with higher H_max at 60°',
        'Identical flight time',
      ],
      correctIndex: 2,
      explanation: 'Complementary angles share sin(2θ₀), producing equal range R, while 60° has larger vertical velocity.',
    },
  },
  {
    id: 'kinematics2d-circular',
    chapterId: 'kinematics-2d',
    title: 'Uniform & Non-Uniform Circular Motion',
    shortTitle: 'Circular Motion',
    summary:
      'Explore radial centripetal acceleration a_c = v²/R and tangential acceleration a_t combining into net acceleration a = a_c + a_t.',
    dimension: '2D',
    learningObjectives: [
      'Visualize inward centripetal acceleration perpendicular to tangent velocity v.',
      'Add tangential acceleration a_t to see how net acceleration tilts ahead or behind the radius.',
    ],
    relatedTopics: [
      'Uniform Circular Motion & Centripetal Acceleration',
      'Non-Uniform Circular Motion',
    ],
    keyEquationLatex:
      '\\begin{aligned} a_c &= \\frac{v^2}{R} \\\\ |\\vec{a}| &= \\sqrt{a_c^2 + a_t^2} \\end{aligned}',
    quickCheck: {
      prompt: 'If a particle moves on a circle at constant speed (a_t = 0) and you double its speed v, centripetal acceleration a_c:',
      options: ['Doubles', 'Quadruples', 'Halves', 'Stays the same'],
      correctIndex: 1,
      explanation: 'Because a_c = v²/R depends on the square of speed, doubling v increases a_c by 2² = 4.',
    },
  },
  {
    id: 'kinematics2d-relative',
    chapterId: 'kinematics-2d',
    title: '2D Relative Velocity & River Crossing Lab',
    shortTitle: 'Relative Velocity',
    summary:
      'Steer a boat across a flowing river to observe v_BG = v_BW + v_WG, crossing time independence, and exact upstream zero-drift steering.',
    dimension: '2D',
    learningObjectives: [
      'Construct the Galilean velocity addition triangle v_BG = v_BW + v_WG.',
      'Find the upstream steering angle α* = arcsin(v_WG / v_BW) that eliminates downstream drift.',
    ],
    relatedTopics: ['Relative Velocity in Two Dimensions'],
    keyEquationLatex:
      '\\begin{aligned} \\vec{v}_{BG} &= \\vec{v}_{BW} + \\vec{v}_{WG} \\\\ t_{\\text{cross}} &= \\frac{W}{v_{BW}\\cos\\alpha} \\end{aligned}',
    quickCheck: {
      prompt: 'Which steering angle crosses a river in the shortest possible time?',
      options: [
        'Aiming straight across (α = 0°)',
        'Aiming at the zero-drift angle α*',
        'Aiming 45° upstream',
        'Aiming 45° downstream',
      ],
      correctIndex: 0,
      explanation: 'Aiming straight across (α = 0°) maximizes the cross-river component v_BW cos α = v_BW, minimizing W / v_BW.',
    },
  },
  {
    id: 'circular-polar-vectors',
    chapterId: 'circular-motion',
    title: 'Polar Unit Vectors & Geometric Chord Limit',
    shortTitle: 'Polar Vectors & Chord',
    summary:
      'Watch rotating unit vectors r̂ and θ̂ track circular motion while comparing the finite chord Δr and velocity triangle Δv against exact tangent limits.',
    dimension: '2D',
    learningObjectives: [
      'Observe how r̂ and θ̂ rotate with the particle so d r̂/dt = ω θ̂ and d θ̂/dt = −ω r̂.',
      'Shrink chord step Δt to see |Δr|/Δt → Rω and Δv → −r̂ in the velocity triangle.',
    ],
    relatedTopics: [
      'Velocity, Polar Unit Vectors & Angular Velocity',
      'Geometric Derivation of Velocity: Chord & Tangent Limit',
      'Geometric Interpretation of Radial Acceleration',
    ],
    keyEquationLatex:
      '\\begin{aligned} \\frac{d\\hat{r}}{dt} &= \\dot{\\theta}\\hat{\\theta} \\\\ |\\Delta\\vec{r}| &= 2R\\sin\\left(\\frac{\\Delta\\theta}{2}\\right) \\end{aligned}',
    quickCheck: {
      prompt: 'As the chord time step Δt shrinks toward zero, which direction does the velocity difference Δv = v₂ − v₁ approach?',
      options: [
        'Parallel to velocity v₁',
        'Radially outward (+r̂)',
        'Radially inward toward the center (−r̂)',
        'Along the z-axis (+k̂)',
      ],
      correctIndex: 2,
      explanation: 'In uniform circular motion, Δv in the isosceles velocity triangle becomes perpendicular to v, pointing radially inward along −r̂.',
    },
  },
  {
    id: 'circular-accel-integral',
    chapterId: 'circular-motion',
    title: 'Circular Acceleration, Period & Angular Integrals',
    shortTitle: 'Accel & Integrals',
    summary:
      'Explore radial a_r = −Rω² and tangential a_θ = Rα vectors alongside live shaded integral curves α(t) → ω(t) → θ(t) and UCM period/frequency readouts.',
    dimension: '2D',
    learningObjectives: [
      'Connect shaded area under α(t) to Δω and shaded area under ω(t) to swept radians Δθ.',
      'See how growing ω causes inward radial acceleration −Rω² to dominate tangential acceleration Rα.',
    ],
    relatedTopics: [
      'Tangential and Radial Acceleration',
      'Circular Motion Kinematics',
      'Period and Frequency for Uniform Circular Motion',
      'Integration and Circular Motion Kinematics',
    ],
    keyEquationLatex:
      '\\begin{aligned} a_r &= -R\\omega^2 \\\\ \\omega(t) &= \\omega_0 + \\int_0^t \\alpha\\,dt\' \\end{aligned}',
    quickCheck: {
      prompt: 'When angular acceleration α(t) passes through zero while ω(t) ≠ 0 (as in Example 4.3 at t = 2 s), what is the net acceleration?',
      options: [
        'Completely zero',
        'Purely tangential a_θ',
        'Purely inward radial a_r = −Rω²',
        'Equal to γR',
      ],
      correctIndex: 2,
      explanation: 'At the instant α = 0, tangential acceleration a_θ = Rα vanishes, leaving only inward radial acceleration a_r = −Rω².',
    },
  },
  {
    id: 'circular-angular-3d',
    chapterId: 'circular-motion',
    title: '3D Angular Velocity & Right-Hand Rule',
    shortTitle: '3D Angular & RHR',
    summary:
      'Orbit a 3D frame to inspect axial vectors ω and α along ±k̂, cross-product velocity v = ω × r, and linear speed v = ω r sin φ across latitudes.',
    dimension: '3D',
    learningObjectives: [
      'Verify the right-hand rule linking counterclockwise (+k̂) and clockwise (−k̂) rotation to axial vector ω.',
      'Adjust polar latitude angle φ to confirm that linear speed depends on perpendicular radius r_⊥ = r sin φ.',
    ],
    relatedTopics: [
      'Angular Velocity Vector & Right-Handed System',
      'Angular Velocity Vector & Spinning Axis',
      'Angular Acceleration Vector',
    ],
    keyEquationLatex:
      '\\begin{aligned} \\vec{v} &= \\vec{\\omega} \\times \\vec{r} \\\\ \\vec{a} &= \\vec{\\alpha}\\times\\vec{r} + \\vec{\\omega}\\times\\vec{v} \\end{aligned}',
    quickCheck: {
      prompt: 'If a point on a spinning globe moves from the equator (φ = 90°) to latitude 60° N (φ = 30° from axis), its linear speed v = ω r sin φ:',
      options: ['Doubles', 'Halves', 'Becomes zero', 'Stays identical'],
      correctIndex: 1,
      explanation: 'Because sin 30° = 0.5 while sin 90° = 1, the perpendicular distance r_⊥ halves and so does linear speed.',
    },
  },
  {
    id: 'circular-central-coriolis',
    chapterId: 'circular-motion',
    title: 'Central Orbits, Rutherford Scattering & Coriolis Spiral',
    shortTitle: 'Coriolis & Orbits',
    summary:
      'Switch between expanding spirals displaying radial ṙ r̂ and Coriolis 2ṙθ̇ θ̂ vectors, and conic central orbits from bound ellipses to hyperbolic Rutherford scattering.',
    dimension: '2D',
    learningObjectives: [
      'Identify the Coriolis acceleration 2ṙθ̇ θ̂ on non-circular linear and exponential spirals.',
      'Compare bound elliptical orbits (e < 1) with repulsive hyperbolic Rutherford scattering (e > 1).',
    ],
    relatedTopics: [
      'Central Motion, Orbit Types & Rutherford Scattering',
      'Non-Circular Central Planar Motion & Coriolis Term',
      'Spiral Motion',
    ],
    keyEquationLatex:
      '\\begin{aligned} \\vec{a}_r &= (\\ddot{r} - r\\dot{\\theta}^2)\\hat{r} \\\\ \\vec{a}_\\theta &= (r\\ddot{\\theta} + 2\\dot{r}\\dot{\\theta})\\hat{\\theta} \\end{aligned}',
    quickCheck: {
      prompt: 'On an outward spiral with constant angular speed (θ̈ = 0) and positive ṙ, which term provides the entire transverse acceleration a_θ?',
      options: [
        'Centripetal term −rθ̇²',
        'Coriolis term 2ṙθ̇',
        'Radial second derivative r̈',
        'Tangential Euler term rθ̈',
      ],
      correctIndex: 1,
      explanation: 'With θ̈ = 0, rθ̈ vanishes and only the Coriolis coupling term 2ṙθ̇ remains along θ̂.',
    },
  },
  {
    id: 'newton-force-mass',
    chapterId: 'dynamics',
    title: 'Force, Second Law & Particle Equilibrium',
    shortTitle: 'Force & Equilibrium',
    summary:
      'Compare accelerations of a 1 kg standard body and unknown test mass under equal spring force, or close the vector polygon for a particle in static equilibrium.',
    dimension: '2D',
    learningObjectives: [
      'Measure inertial mass m_in = m_s (a_s / a_in) from acceleration ratios under an identical force.',
      'Close the vector force polygon ΣF = F₁ + F₂ + F_g = 0 for a particle in static equilibrium.',
    ],
    relatedTopics: [
      'Concept of force',
      "Newton's second law",
      'Equilibrium of a particle',
    ],
    keyEquationLatex:
      '\\begin{aligned} m_{\\text{in}} &= m_s \\frac{a_s}{a_{\\text{in}}} \\\\ \\sum \\vec{F} &= \\vec{F}_1 + \\vec{F}_2 + \\vec{F}_g = \\vec{0} \\end{aligned}',
    quickCheck: {
      prompt:
        'A calibrated spring accelerates a 1.0 kg standard body at 6.0 m/s² and an unknown block at 2.0 m/s². What is the block’s inertial mass?',
      options: ['0.33 kg', '2.0 kg', '3.0 kg', '12.0 kg'],
      correctIndex: 2,
      explanation: 'Using $m_{\\text{in}} = m_s (a_s / a_{\\text{in}}) = 1.0 \\times (6.0 / 2.0) = 3.0\\text{ kg}$.',
    },
  },
  {
    id: 'newton-inertial-frames',
    chapterId: 'dynamics',
    title: "Inertial Reference Frames & Newton's First Law",
    shortTitle: 'Inertial Frames',
    summary:
      'Observe a frictionless puck simultaneously from the ground inertial frame S and a train cabin S′ as frame acceleration A_frame shifts from 0 (First Law) to non-zero.',
    dimension: '2D',
    learningObjectives: [
      'Verify Galilean invariance: when A_frame = 0, no horizontal deflection or pseudo-force appears inside the train.',
      'See how non-zero train acceleration creates an apparent pseudo-force −m A_frame in S′.',
    ],
    relatedTopics: ['Inertial reference frames', "Newton's first law"],
    keyEquationLatex:
      '\\begin{aligned} \\vec{v}\' &= \\vec{v} - \\vec{V}_{\\text{train}} \\\\ \\vec{a}\' &= \\vec{a} - \\vec{A}_{\\text{frame}} \\end{aligned}',
    quickCheck: {
      prompt:
        'When a train travels straight at constant velocity (A_frame = 0), how does a puck on a frictionless table behave inside the cabin?',
      options: [
        'It accelerates backward at −V₀/t',
        'It stays completely at rest or glides at constant velocity, identical to the ground frame',
        'It experiences a forward fictitious force',
        'It floats upward',
      ],
      correctIndex: 1,
      explanation: 'Any constant-velocity straight-line frame is an inertial frame, so Newton’s First Law holds identically.',
    },
  },
  {
    id: 'newton-impulse-constraints',
    chapterId: 'dynamics',
    title: 'Momentum (dp/dt), FBDs, Friction & Coupled Systems',
    shortTitle: 'Momentum & Applications',
    summary:
      'Explore F(t) impulse areas I = Δp alongside interactive FBDs for rough inclines (μ_k), coupled two-block tension systems, and gas wall pressure.',
    dimension: '2D',
    learningObjectives: [
      'Connect shaded area under rectangle, triangle, or half-sine F(t) pulses directly to Δp.',
      'Compare N = mg cos θ and kinetic friction f_k = μ_k N on a ramp with coupled two-block tension T.',
    ],
    relatedTopics: [
      "Momentum formulation of Newton's second law",
      'Fundamental forces in mechanics',
      'Free-body diagrams',
      'Multiple-force systems',
      "Applications of Newton's laws",
    ],
    keyEquationLatex:
      '\\begin{aligned} \\vec{I} &= \\int \\vec{F}(t)\\,dt = \\Delta\\vec{p} \\\\ a_\\parallel &= g(\\sin\\theta - \\mu_k\\cos\\theta) \\end{aligned}',
    quickCheck: {
      prompt:
        'On a frictionless 30° incline, what supplies the perpendicular constraint force keeping a block from sinking into the ramp?',
      options: [
        'A fixed constant force equal to mg',
        'A normal force N = mg cos 30° perpendicular to the ramp surface',
        'A downward force mg sin 30°',
        'Static friction',
      ],
      correctIndex: 1,
      explanation: 'The ramp automatically exerts N = mg cos θ perpendicular to its surface so perpendicular acceleration remains zero.',
    },
  },
  {
    id: 'newton-third-law',
    chapterId: 'dynamics',
    title: 'Action-Reaction Pairs & Conservation of Momentum',
    shortTitle: '3rd Law & Momentum',
    summary:
      'Switch between equal-and-opposite Third Law interaction pushes (F₁,₂ = −F₂,₁) and isolated two-body collisions demonstrating exact momentum conservation.',
    dimension: '1D',
    learningObjectives: [
      'Verify that |F₁,₂| = |F₂,₁| stays strictly equal even when m₁ and m₂ differ greatly.',
      'Confirm that total momentum p₁ + p₂ stays strictly conserved across both elastic and inelastic collisions.',
    ],
    relatedTopics: [
      "Newton's third law",
      'Conservation of momentum',
      'Action-reaction pairs',
    ],
    keyEquationLatex:
      '\\begin{aligned} \\vec{F}_{1,2} &= -\\vec{F}_{2,1} \\\\ \\sum m\\vec{v}_i &= \\sum m\\vec{v}_f \\end{aligned}',
    quickCheck: {
      prompt:
        'A 50 kg skater pushes a 150 kg crate across frictionless ice with 240 N. Compared to the force on the crate, the force on the skater is:',
      options: [
        'Three times larger in magnitude',
        'One-third as large in magnitude',
        'Strictly equal in magnitude (240 N) in the opposite direction',
        'Zero because the crate is heavier',
      ],
      correctIndex: 2,
      explanation: 'By Newton’s Third Law, interaction forces are always equal in magnitude (240 N) and opposite; only the resulting accelerations differ.',
    },
  },
  {
    id: 'forces-gravity-tension',
    chapterId: 'common-forces',
    title: 'Universal Gravitation & Cable Tension Lab',
    shortTitle: 'Gravity & Tension',
    summary:
      'Compare Newton’s inverse-square gravitational attraction F = Gm₁m₂/r² with asymmetric two-cable suspension equilibrium.',
    dimension: '2D',
    learningObjectives: [
      'Verify inverse-square gravitational scaling when center distance r doubles or triples.',
      'Observe how steeper cables carry a larger share of vertical load while balancing horizontal tension.',
    ],
    relatedTopics: [
      'Gravitational force',
      'Weight and normal reaction',
      'Tension in strings and cables',
      'Contact forces and constraint forces',
    ],
    keyEquationLatex:
      '\\begin{aligned} F_g &= \\frac{G m_1 m_2}{r^2} \\\\ T_1\\cos\\alpha &= T_2\\cos\\beta \\end{aligned}',
    quickCheck: {
      prompt:
        'When a hanging sign is supported by two cables at 30° (left) and 60° (right) above horizontal, which cable carries the greater tension?',
      options: [
        'The 30° cable carries more tension',
        'The steeper 60° cable carries more tension',
        'Both cables carry equal tension',
        'Neither cable carries vertical tension',
      ],
      correctIndex: 1,
      explanation: 'Since $T_1\\cos 30^\\circ = T_2\\cos 60^\\circ$, $T_2 = \\sqrt{3}\\,T_1 > T_1$.',
    },
  },
  {
    id: 'forces-spring-friction',
    chapterId: 'common-forces',
    title: "Hooke's Law & Friction Regimes Lab",
    shortTitle: 'Springs & Friction',
    summary:
      'Explore linear elastic restoring forces Fₛ = −kΔx and compare self-adjusting static hold, kinetic sliding, and rolling resistance.',
    dimension: '1D',
    learningObjectives: [
      'Relate spring stiffness k and extension Δx to restoring force and stored elastic energy.',
      'Identify the breakaway threshold fₛ,max = μₛ N separating static equilibrium from kinetic sliding and rolling drag.',
    ],
    relatedTopics: [
      "Spring force and Hooke's law",
      'Static friction',
      'Kinetic friction',
      'Rolling friction',
    ],
    keyEquationLatex:
      '\\begin{aligned} F_s &= -k\\Delta x \\\\ f_s \\le \\mu_s N, \\; f_k &= \\mu_k N \\end{aligned}',
    quickCheck: {
      prompt:
        'A 10 kg crate sits on a floor with μₛ = 0.50 (g = 10 m/s²). If you pull horizontally with 38 N, what is the friction force?',
      options: ['50 N', '38 N', '30 N', '0 N'],
      correctIndex: 1,
      explanation: 'Because $38\\text{ N} < f_{s,\\max} = 50\\text{ N}$, static friction matches the pull at $38\\text{ N}$.',
    },
  },
  {
    id: 'forces-drag-terminal',
    chapterId: 'common-forces',
    title: 'Fluid Drag & Terminal Velocity Lab',
    shortTitle: 'Fluid Drag & vₜ',
    summary:
      'Simulate falling bodies under linear (bv) and quadratic (cv²) fluid resistance side by side as upward drag grows to balance weight mg.',
    dimension: '1D',
    learningObjectives: [
      'Contrast exponential linear-drag relaxation v(t) = vₜ(1 − e⁻ᵗ/ᵀ) with quadratic-drag vₜ tanh(t/τq).',
      'Observe acceleration dropping to zero once upward fluid drag equals downward weight mg.',
    ],
    relatedTopics: [
      'Fluid resistance and drag',
      'Linear drag',
      'Quadratic drag',
      'Terminal velocity',
    ],
    keyEquationLatex:
      '\\begin{aligned} v_{\\text{lin}} &= v_t(1 - e^{-t/\\tau}) \\\\ v_{\\text{quad}} &= v_t\\tanh(t/\\tau_q) \\end{aligned}',
    quickCheck: {
      prompt:
        'At terminal velocity during vertical fall through air, what is the net acceleration of the falling sphere?',
      options: ['g downward', 'g/2 downward', 'Zero (drag equals mg)', '2g upward'],
      correctIndex: 2,
      explanation: 'At terminal speed $F_{\\text{drag}} = mg$, so $\\sum F = 0$ and $a = 0$.',
    },
  },
  {
    id: 'forces-pulley-curved',
    chapterId: 'common-forces',
    title: 'Atwood, Pulleys, Connected Ramps & Curved Tracks',
    shortTitle: 'Pulleys & Curves',
    summary:
      'Switch between an Atwood machine, rough inclined connected bodies, n-strand pulley hoists, and hill-crest/valley/banked curved tracks.',
    dimension: '2D',
    learningObjectives: [
      'Verify Atwood acceleration a = (m₂ − m₁)g/(m₁ + m₂) and tension T = 2m₁m₂g/(m₁ + m₂).',
      'Determine surface normal reaction N = m(g ± v²/R) and critical crest liftoff speed √(gR).',
    ],
    relatedTopics: [
      'Inclined-plane problems',
      'Connected bodies',
      'Pulley systems',
      'Atwood machine',
      'Motion on curved surfaces',
    ],
    keyEquationLatex:
      '\\begin{aligned} a &= \\frac{m_2 - m_1}{m_1 + m_2}g \\\\ N_{\\text{crest}} &= m\\!\\left(g - \\frac{v^2}{R}\\right) \\end{aligned}',
    quickCheck: {
      prompt:
        'Over a hill crest of radius R = 40 m (g = 10 m/s²), at what speed does a car momentarily lose contact with the road (N = 0)?',
      options: ['10 m/s', '20 m/s', '40 m/s', '400 m/s'],
      correctIndex: 1,
      explanation: 'Setting $N = m(g - v^2/R) = 0$ yields $v = \\sqrt{gR} = \\sqrt{400} = 20\\text{ m/s}$.',
    },
  },
  {
    id: 'energy-work-theorem',
    chapterId: 'work-energy',
    title: 'Work, Line Integrals & Kinetic Energy Lab',
    shortTitle: 'Work & Kinetic Energy',
    summary:
      'Compare constant-force dot product work W = Fd cos θ and kinetic energy gain ΔK against variable spring integrals and 2D conservative vs. friction paths.',
    dimension: '2D',
    learningObjectives: [
      'Watch how force angle θ toggles work between positive acceleration, perpendicular zero work, and negative braking.',
      'Compare path-independent conservative line integrals against path-length-dependent friction work.',
    ],
    relatedTopics: [
      'Definition of work',
      'Work done by constant forces',
      'Work done by variable forces',
      'Work as a line integral',
      'Kinetic energy',
      'Work-energy theorem',
    ],
    keyEquationLatex:
      '\\begin{aligned} W &= \\int_C \\vec{F}\\cdot d\\vec{r} \\\\ W_{\\text{net}} &= K_f - K_i \\end{aligned}',
    quickCheck: {
      prompt:
        'When a constant force pushes perpendicular (θ = 90°) to an object’s displacement, what happens to its kinetic energy?',
      options: [
        'Kinetic energy doubles',
        'Kinetic energy stays unchanged because W = 0',
        'Kinetic energy drops to zero',
        'Kinetic energy equals Fd',
      ],
      correctIndex: 1,
      explanation: 'Since $W = Fd\\cos 90^\\circ = 0$, the Work–Energy Theorem gives $\\Delta K = 0$.',
    },
  },
  {
    id: 'energy-potential-wells',
    chapterId: 'work-energy',
    title: 'Potential-Energy Diagrams & Stability Lab',
    shortTitle: 'Potential Wells',
    summary:
      'Explore a quartic double-well U(x) = a x⁴ − b x², adjust total energy E to locate turning points and forbidden zones, and inspect stable vs. unstable equilibria.',
    dimension: '1D',
    learningObjectives: [
      'Read kinetic energy K = E − U(x), turning points, and classically forbidden flanks directly from U(x).',
      'Distinguish stable minima (U″ > 0) from unstable central barrier peaks (U″ < 0) via live force arrows F = −dU/dx.',
    ],
    relatedTopics: [
      'Conservative and nonconservative forces',
      'Potential energy',
      'Potential-energy diagrams',
      'Equilibrium and stability',
    ],
    keyEquationLatex:
      '\\begin{aligned} K(x) &= E - U(x) \\\\ F_x &= -\\frac{dU}{dx} \\end{aligned}',
    quickCheck: {
      prompt:
        'On a double-well diagram U(x) = a x⁴ − b x², what characterizes the central peak at x = 0?',
      options: [
        'Stable equilibrium (U″ > 0)',
        'Unstable equilibrium (U″ < 0)',
        'Neutral equilibrium everywhere',
        'Infinite kinetic energy',
      ],
      correctIndex: 1,
      explanation: 'At $x = 0$, $dU/dx = 0$ and $d^2U/dx^2 = -2b < 0$, making it an unstable local maximum.',
    },
  },
  {
    id: 'energy-conservation-dissipation',
    chapterId: 'work-energy',
    title: 'Mechanical Energy Conservation & Dissipation Lab',
    shortTitle: 'Conservation & Ramp',
    summary:
      'Drop a block down an adjustable incline with kinetic friction μₖ into a bumper spring k while watching Ug, K, Us, and thermal loss Eth balance.',
    dimension: '2D',
    learningObjectives: [
      'Verify that K + Ug + Us stays constant when μₖ = 0.',
      'Track thermal dissipation Eth = fk d draining peak speed and spring compression when friction acts.',
    ],
    relatedTopics: [
      'Gravitational potential energy',
      'Elastic potential energy',
      'Conservation of mechanical energy',
      'Dissipative forces',
      'Energy methods in mechanics',
    ],
    keyEquationLatex:
      '\\begin{aligned} K_i + U_i &= K_f + U_f + \\Delta E_{\\text{th}} \\\\ U_s &= \\tfrac{1}{2}kx^2 \\end{aligned}',
    quickCheck: {
      prompt:
        'If a block slides from height h down a rough ramp (μₖ > 0) into a horizontal bumper spring, how does peak spring compression compare to the frictionless case?',
      options: [
        'It is larger because friction adds heat',
        'It is identical regardless of friction',
        'It is smaller because thermal loss ΔEth reduces available mechanical energy',
        'It doubles',
      ],
      correctIndex: 2,
      explanation: 'Dissipative friction transfers $f_k d$ into thermal energy, leaving less energy for $\\tfrac{1}{2}kx_{\\max}^2$.',
    },
  },
  {
    id: 'energy-power-effective',
    chapterId: 'work-energy',
    title: 'Power, Efficiency & Effective Potential Lab',
    shortTitle: 'Power & Orbits',
    summary:
      'Switch between motor power flow P = Fv cos θ with efficiency η and central-force effective potential Ueff(r) governing circular, elliptical, and unbound orbits.',
    dimension: '2D',
    learningObjectives: [
      'Connect mechanical output power Fv cos θ and efficiency η to required input power and waste heat.',
      'Predict circular equilibrium radius r₀ and bound radial turning points from Ueff(r) = −kG/r + L²/(2mr²).',
    ],
    relatedTopics: [
      'Power and efficiency',
      'Effective potential energy',
    ],
    keyEquationLatex:
      '\\begin{aligned} P &= \\vec{F}\\cdot\\vec{v}, \\; \\eta = \\frac{P_{\\text{out}}}{P_{\\text{in}}} \\\\ U_{\\text{eff}}(r) &= -\\frac{k_G}{r} + \\frac{L^2}{2mr^2} \\end{aligned}',
    quickCheck: {
      prompt:
        'In a central inverse-square gravity well with angular momentum L > 0, what orbit corresponds to E = Ueff,min at radius r₀?',
      options: [
        'Unbound hyperbolic escape',
        'Radial straight-line fall into r = 0',
        'Exact circular orbit at constant radius r₀',
        'Parabolic escape orbit',
      ],
      correctIndex: 2,
      explanation: 'When $E = U_{\\text{eff}}(r_0)$, radial kinetic energy $\\tfrac{1}{2}m\\dot{r}^2 = 0$ identically, locking the planet at constant radius $r_0$.',
    },
  },
  {
    id: 'momentum-impulse-conservation',
    chapterId: 'momentum',
    title: 'Impulse Pulse & Momentum Conservation Lab',
    shortTitle: 'Impulse & Conservation',
    summary:
      'Explore triangular/rectangular/Gaussian F(t) impulse areas J = Δp and live 1D recoil or explosion momentum conservation.',
    dimension: '1D',
    learningObjectives: [
      'Connect the area under F(t) directly to Δp = m(vf − vi) and compare peak vs. average impact force.',
      'Verify that internal spring or recoil forces keep total system momentum P = p₁ + p₂ constant.',
    ],
    relatedTopics: [
      'Linear momentum',
      'Impulse',
      'Impulse-momentum theorem',
      'Conservation of linear momentum',
    ],
    keyEquationLatex:
      '\\begin{aligned} \\vec{J} &= \\int_{t_i}^{t_f}\\vec{F}(t)\\,dt = \\Delta\\vec{p} \\\\ \\vec{P}_i &= \\vec{P}_f \\end{aligned}',
    quickCheck: {
      prompt:
        'If an airbag doubles the stopping duration Δt of a crash dummy for the same initial velocity, how does the impulse J and peak impact force change?',
      options: [
        'J doubles and peak force doubles',
        'J stays the same and peak/average force halves',
        'J halves and peak force halves',
        'Both stay unchanged',
      ],
      correctIndex: 1,
      explanation: 'Total $\\Delta p$ (and thus $J$) depends only on initial and final velocities; doubling $\\Delta t$ cuts $F_{\\text{avg}} = J / \\Delta t$ in half.',
    },
  },
  {
    id: 'momentum-center-of-mass',
    chapterId: 'momentum',
    title: 'Center of Mass & CM Reference Frame Lab',
    shortTitle: 'Center of Mass & Frame',
    summary:
      'Track Xcm and Vcm alongside live Lab-frame vs. CM-frame velocities and König kinetic energy decomposition K = Kcm + Krel.',
    dimension: '1D',
    learningObjectives: [
      'Observe Xcm moving steadily at Vcm = (p₁ + p₂)/(m₁ + m₂) regardless of internal velocity differences.',
      'Contrast Lab-frame momenta with equal-and-opposite CM-frame momenta p₁* + p₂* = 0.',
    ],
    relatedTopics: [
      'Center of mass',
      'Motion of the center of mass',
      'Center-of-mass reference frame',
    ],
    keyEquationLatex:
      '\\begin{aligned} X_{\\text{CM}} &= \\frac{m_1 x_1 + m_2 x_2}{m_1 + m_2} \\\\ K &= \\tfrac{1}{2}M V_{\\text{CM}}^2 + \\tfrac{1}{2}\\mu v_{\\text{rel}}^2 \\end{aligned}',
    quickCheck: {
      prompt:
        'In the center-of-mass reference frame of an isolated two-cart system, what is always true about their individual momenta p₁* and p₂*?',
      options: [
        'Both momenta point in the same direction',
        'They have equal magnitudes and opposite directions (p₁* = −p₂*)',
        'The heavier cart always has greater momentum magnitude',
        'Kinetic energy in the CM frame is zero',
      ],
      correctIndex: 1,
      explanation: 'By definition $P^* = p_1^* + p_2^* = 0$ in the CM frame, so $\\vec{p}_1^* = -\\vec{p}_2^*$ at all times.',
    },
  },
  {
    id: 'momentum-collisions-1d2d',
    chapterId: 'momentum',
    title: '1D Restitution & 2D Oblique Collisions Lab',
    shortTitle: '1D & 2D Collisions',
    summary:
      'Sweep the coefficient of restitution e from 0 (sticking) to 1 (elastic) in 1D, or scatter pucks in 2D oblique coordinates to verify px and py conservation.',
    dimension: '2D',
    learningObjectives: [
      'Classify elastic (e = 1), inelastic (0 < e < 1), and perfectly inelastic (e = 0) impacts and inspect ΔK = Kcm? No—ΔK = ½μ(1−e²)vrel².',
      'Verify vector conservation px,i = px,f and py,i = py,f and the 90° elastic equal-mass separation angle in 2D.',
    ],
    relatedTopics: [
      'Collisions and impact',
      'Elastic collisions',
      'Inelastic collisions',
      'Perfectly inelastic collisions',
      'Coefficient of restitution',
      'One-dimensional collisions',
      'Two-dimensional collisions',
    ],
    keyEquationLatex:
      '\\begin{aligned} e &= \\frac{|v_{2f} - v_{1f}|}{|v_{1i} - v_{2i}|} \\\\ \\vec{p}_{1i} + \\vec{p}_{2i} &= \\vec{p}_{1f} + \\vec{p}_{2f} \\end{aligned}',
    quickCheck: {
      prompt:
        'Two identical billiard balls (m₁ = m₂) collide elastically in 2D with target initially at rest and nonzero scattering angle. What angle separates their post-collision velocities?',
      options: ['45°', '60°', '90°', '180°'],
      correctIndex: 2,
      explanation: 'With $m_1 = m_2$, momentum conservation $\\vec{v}_{1i} = \\vec{v}_{1f} + \\vec{v}_{2f}$ and kinetic energy conservation $v_{1i}^2 = v_{1f}^2 + v_{2f}^2$ force $\\vec{v}_{1f}\\cdot\\vec{v}_{2f} = 0$, i.e. $90^\\circ$.',
    },
  },
  {
    id: 'momentum-ballistic-rocket',
    chapterId: 'momentum',
    title: 'Ballistic Pendulum & Tsiolkovsky Rocket Lab',
    shortTitle: 'Pendulum & Rocket',
    summary:
      'Switch between two-stage ballistic pendulum capture + swing height h and continuous propellant ejection obeying Δv = vex ln(m₀/mf).',
    dimension: '2D',
    learningObjectives: [
      'Separate non-energy-conserving inelastic projectile capture from energy-conserving pendulum swing.',
      'Track fuel depletion m(t), rising rocket acceleration a(t) = Fthrust/m(t), and logarithmic Δv curve.',
    ],
    relatedTopics: [
      'Ballistic pendulum',
      'Variable-mass systems',
      'Rocket propulsion and the rocket equation',
    ],
    keyEquationLatex:
      '\\begin{aligned} v_b &= \\frac{m+M}{m}\\sqrt{2gh} \\\\ \\Delta v &= v_{\\text{ex}}\\ln\\!\\left(\\frac{m_0}{m_f}\\right) \\end{aligned}',
    quickCheck: {
      prompt:
        'In a ballistic pendulum, why is mechanical energy NOT conserved during the initial bullet-block impact, even though it IS conserved during the upward swing?',
      options: [
        'Gravity does negative work during the instant of impact',
        'Internal wood deformation converts most kinetic energy into heat during the inelastic embedment',
        'Tension performs net positive work during the swing',
        'Momentum increases during the swing',
      ],
      correctIndex: 1,
      explanation: 'During impact, friction and wood deformation dissipate a fraction $M/(m+M)$ of initial kinetic energy into thermal energy; afterward only conservative gravity acts.',
    },
  },
  {
    id: 'rotational-angular-kinematics',
    chapterId: 'rotational-motion',
    title: 'Angular Kinematics & Constant-α Flywheel Lab',
    shortTitle: 'Angular Kinematics',
    summary:
      'Explore signed angular displacement Δθ in radians, ω(t), and constant or time-varying angular acceleration α(t) on a sweeping flywheel.',
    dimension: '2D',
    learningObjectives: [
      'Track signed angular sweep Δθ and revolutions alongside live ω(t) and α(t) time plots.',
      'Compare constant angular acceleration reversals against linearly ramping α(t) = α₀ + jθ t.',
    ],
    relatedTopics: [
      'Angular displacement',
      'Angular velocity',
      'Angular acceleration',
      'Rotational equations of motion',
      'Constant angular acceleration',
    ],
    keyEquationLatex:
      '\\begin{aligned} \\omega(t) &= \\omega_0 + \\alpha t \\\\ \\Delta\\theta(t) &= \\omega_0 t + \\tfrac{1}{2}\\alpha t^2 \\end{aligned}',
    quickCheck: {
      prompt: 'A flywheel begins with ω₀ = +6 rad/s and decelerates uniformly at α = −2 rad/s². How long until it instantaneously stops (ω = 0)?',
      options: ['1.5 s', '2.0 s', '3.0 s', '6.0 s'],
      correctIndex: 2,
      explanation: 'Setting $\\omega = \\omega_0 + \\alpha t = 0$ gives $t = -\\omega_0/\\alpha = -6/(-2) = 3.0\\text{ s}$.',
    },
  },
  {
    id: 'rotational-linear-coupling',
    chapterId: 'rotational-motion',
    title: 'Linear–Angular Coupling & Gear Train Lab',
    shortTitle: 'Coupling & Gears',
    summary:
      'Inspect rim tangential vs. centripetal acceleration on a rotating disk, or couple meshing gears and belt drives at shared pitch speed.',
    dimension: '2D',
    learningObjectives: [
      'Decompose total point acceleration a = √(at² + ac²) into tangential and inward radial components at varying radii.',
      'Contrast opposite-spin meshing gears with same-spin belt drives sharing tangential speed v = ω₁r₁ = ω₂r₂.',
    ],
    relatedTopics: [
      'Linear and angular quantities',
      'Rotational motion about fixed axes',
    ],
    keyEquationLatex:
      '\\begin{aligned} v_t &= \\omega r, \\quad a_t = \\alpha r \\\\ a_c &= \\omega^2 r, \\quad \\omega_1 r_1 = |\\omega_2| r_2 \\end{aligned}',
    quickCheck: {
      prompt: 'Two meshing gears of radii r₁ = 0.25 m and r₂ = 0.50 m spin without tooth slip. If gear 1 turns at +4.0 rad/s CCW, what is ω₂?',
      options: ['+2.0 rad/s CCW', '−2.0 rad/s CW', '+8.0 rad/s CCW', '−8.0 rad/s CW'],
      correctIndex: 1,
      explanation: 'External meshing reverses spin direction and halves angular speed: $\\omega_2 = -(r_1/r_2)\\omega_1 = -(0.25/0.50)(4.0) = -2.0\\text{ rad/s}$.',
    },
  },
  {
    id: 'rotational-rolling-motion',
    chapterId: 'rotational-motion',
    title: 'Rolling Motion, Cycloid & Slipping Lab',
    shortTitle: 'Rolling & Slipping',
    summary:
      'Compare pure rolling (vCM = ωR) rim cycloids and velocity vectors against forward-skid or burnout slipping evolution toward pure rolling.',
    dimension: '2D',
    learningObjectives: [
      'Verify vtop = 2vCM, vaxle = vCM, and vbottom = 0 during pure rolling without slipping.',
      'Observe how kinetic friction drives vCM(t) and ω(t)R together until slip stops at transition time t*.',
    ],
    relatedTopics: [
      'Rolling motion',
      'Rolling without slipping',
      'Rolling with slipping',
    ],
    keyEquationLatex:
      '\\begin{aligned} v_{\\text{top}} &= v_{\\text{CM}} + \\omega R \\\\ v_{\\text{bot}} &= v_{\\text{CM}} - \\omega R \\\\ v_{\\text{CM}}(t) &= \\omega(t)R \\;\\;(t \\ge t^*) \\end{aligned}',
    quickCheck: {
      prompt: 'For a wheel rolling forward without slipping at center speed vCM = 6 m/s, what is the instantaneous ground-frame speed of its topmost point?',
      options: ['0 m/s', '6 m/s', '8.5 m/s', '12 m/s'],
      correctIndex: 3,
      explanation: 'At the top, translational velocity $+v_{\\text{CM}}$ and rotational rim velocity $+\\omega R = +v_{\\text{CM}}$ add to $2v_{\\text{CM}} = 12\\text{ m/s}$.',
    },
  },
  {
    id: 'rotational-relative-motion',
    chapterId: 'rotational-motion',
    title: 'Relative Rotational Motion & Rotating Frame Lab',
    shortTitle: 'Relative Rotation',
    summary:
      'Contrast ground-frame rotation rates ωA, ωB with relative angular speed ωrel = ωB − ωA and trace apparent Coriolis spirals on a turntable.',
    dimension: '2D',
    learningObjectives: [
      'Compute relative angular velocity ωB/A = ωB − ωA between co-axial rotating arms and rendezvous intervals.',
      'Compare a straight radial path in the ground frame against its curved spiral track inside a rotating turntable frame.',
    ],
    relatedTopics: [
      'Relative rotational motion',
      'Angular velocity',
    ],
    keyEquationLatex:
      '\\begin{aligned} \\omega_{B/A} &= \\omega_B - \\omega_A \\\\ \\Delta\\theta_{\\text{rel}}(t) &= (\\omega_B - \\omega_A)t \\end{aligned}',
    quickCheck: {
      prompt: 'Arm A rotates at +2 rad/s CCW and arm B at −3 rad/s CW. What is the angular velocity of B relative to A?',
      options: ['−1 rad/s', '+1 rad/s', '−5 rad/s', '+5 rad/s'],
      correctIndex: 2,
      explanation: '$\\omega_{B/A} = \\omega_B - \\omega_A = (-3) - (+2) = -5\\text{ rad/s}$.',
    },
  },
  {
    id: 'torque-moment-arm',
    chapterId: 'torque-angular-momentum',
    title: 'Torque & Moment Arm Geometry Lab',
    shortTitle: 'Torque & Moment Arm',
    summary:
      'Manipulate lever coordinates (rx, ry), force magnitude |F|, and force angle to inspect τ = r × F, the perpendicular moment arm r⊥, and F⊥ vs. F∥.',
    dimension: '2D',
    learningObjectives: [
      'Compare torque calculated via tangential force r F⊥ against perpendicular moment arm r⊥ F.',
      'Observe how sliding a force along its line of action leaves r⊥ and torque τz invariant.',
    ],
    relatedTopics: [
      'Torque and moment of force',
      'Moment arm',
    ],
    keyEquationLatex:
      '\\begin{aligned} \\tau_z &= x F_y - y F_x \\\\ |\\tau| &= r F\\sin\\phi = r_{\\perp} F \\end{aligned}',
    quickCheck: {
      prompt: 'For a fixed force magnitude F and pivot O, which adjustment doubles the torque?',
      options: [
        'Doubling the force component parallel to r',
        'Doubling the perpendicular moment arm r⊥',
        'Sliding F along its own line of action to double r',
        'Aligning F parallel to r (φ = 0°)',
      ],
      correctIndex: 1,
      explanation: 'Since $\\tau = r_{\\perp}F$, doubling the perpendicular moment arm $r_{\\perp}$ doubles torque directly.',
    },
  },
  {
    id: 'torque-particle-origins',
    chapterId: 'torque-angular-momentum',
    title: 'Particle Angular Momentum, Origin Shifts & Orbital/Spin Lab',
    shortTitle: 'Particle, Origins & Spin',
    summary:
      'Explore constant straight-line angular momentum L = m v d⊥ with equal-area sweeps, origin transformation L_O′ = L_O − r_O′ × P, and rolling orbital + spin decomposition.',
    dimension: '2D',
    learningObjectives: [
      'Verify that a straight-line particle moving at offset d⊥ carries constant L_O and sweeps equal areas per unit time.',
      'Contrast orbital CM angular momentum L_orb against internal spin L_spin and track how shifting origin O → O′ transforms L.',
    ],
    relatedTopics: [
      'Angular momentum of a particle',
      'Angular momentum of a system',
      'Angular momentum about different origins',
      'Orbital and spin angular momentum',
    ],
    keyEquationLatex:
      '\\begin{aligned} L_{O\'} &= L_O - (x_{O\'}P_y - y_{O\'}P_x) \\\\ \\vec{L}_O &= \\vec{R}_{\\text{CM}}\\times M\\vec{V}_{\\text{CM}} + I_{\\text{CM}}\\vec{\\omega} \\end{aligned}',
    quickCheck: {
      prompt: 'When is a system’s angular momentum identical about every origin in space?',
      options: [
        'Whenever its total linear momentum P_tot = 0',
        'Whenever it accelerates along a straight line',
        'Only when net torque is large',
        'Only for point masses on the x-axis',
      ],
      correctIndex: 0,
      explanation: 'From $\\vec{L}_{O\'} = \\vec{L}_O - \\vec{r}_{O\'} \\times \\vec{P}_{\\text{tot}}$, $\\vec{P}_{\\text{tot}} = \\vec{0}$ makes the origin-shift cross product vanish everywhere.',
    },
  },
  {
    id: 'torque-angular-impulse',
    chapterId: 'torque-angular-momentum',
    title: 'Torque–Angular Momentum Theorem & Impulse Lab',
    shortTitle: 'Angular Impulse',
    summary:
      'Compare square, triangular, and half-sine torque bursts τ(t) driving a flywheel, seeing live shaded area J_ang = ΔL and slope dL/dt = τ(t).',
    dimension: '2D',
    learningObjectives: [
      'Relate the shaded area under τ(t) directly to angular impulse J_ang and total change ΔL = I(ωf − ω0).',
      'Observe how slope dL/dt peaks wherever instantaneous torque τ(t) is largest.',
    ],
    relatedTopics: [
      'Torque-angular momentum theorem',
      'Angular impulse',
    ],
    keyEquationLatex:
      '\\begin{aligned} \\vec{\\tau}_{\\text{net,ext}} &= \\frac{d\\vec{L}}{dt} \\\\ \\mathcal{J}_z &= \\int_{t_i}^{t_f}\\tau_z(t)\\,dt = \\Delta L_z \\end{aligned}',
    quickCheck: {
      prompt: 'If a torque pulse peaks at 10 N·m for 2.0 s with a symmetric triangular profile, what angular impulse is delivered?',
      options: ['5.0 N·m·s', '10.0 N·m·s', '12.7 N·m·s', '20.0 N·m·s'],
      correctIndex: 1,
      explanation: 'The triangular area under $\\tau(t)$ is $\\frac{1}{2}(10\\text{ N}\\cdot\\text{m})(2.0\\text{ s}) = 10.0\\text{ N}\\cdot\\text{m}\\cdot\\text{s}$.',
    },
  },
  {
    id: 'torque-conservation-apps',
    chapterId: 'torque-angular-momentum',
    title: 'Conservation Applications: Skater, Bullet–Rod & Kepler Orbit Lab',
    shortTitle: 'Conservation Apps',
    summary:
      'Simulate three classic zero-torque systems: deformable skater tuck (I₁ω₁ = I₂ω₂), inelastic bullet–rod capture about a pivot pin, and elliptical orbit equal-area wedges.',
    dimension: '2D',
    learningObjectives: [
      'Contrast conserved L against changing rotational kinetic energy in skater arm tucks and inelastic bullet–rod captures.',
      'Connect Kepler’s equal-areas law and r_p v_p = r_a v_a directly to central-force conservation of angular momentum.',
    ],
    relatedTopics: [
      'Conservation of angular momentum',
      'Applications of angular momentum conservation',
    ],
    keyEquationLatex:
      '\\begin{aligned} I_1\\omega_1 &= I_2\\omega_2 \\\\ m v_0 d &= (I_{\\text{rod}} + m d^2)\\omega_f \\\\ r_p v_p &= r_a v_a \\end{aligned}',
    quickCheck: {
      prompt: 'During an inelastic bullet–rod capture about a frictionless pivot pin, why is angular momentum about the pivot conserved even though linear momentum is not?',
      options: [
        'Gravity cancels the bullet momentum',
        'The pivot pin force exerts an impulse (changing P) at zero moment arm (r = 0, so τ_pin = 0)',
        'Kinetic energy is conserved during embedment',
        'The rod has infinite rotational inertia',
      ],
      correctIndex: 1,
      explanation: 'Because the pin reaction acts directly at the pivot ($r = 0$), it generates zero torque about the pivot while still changing the system’s linear momentum.',
    },
  },
  {
    id: 'inertia-discrete-continuous',
    chapterId: 'moment-of-inertia',
    title: 'Discrete Masses, Gyration & Integral Slices Lab',
    shortTitle: 'Discrete & Integral I',
    summary:
      'Shift a movable pivot across two adjustable point masses to track I = Σ mᵢrᵢ² and radius of gyration k = √(I/M), or refine N Riemann slices for rods and disks.',
    dimension: '2D',
    learningObjectives: [
      'Observe the minimum rotational inertia at the center of mass and the quadratic rise of mᵢrᵢ² as pivot offset grows.',
      'Compare midpoint Riemann slice sums for uniform rods and concentric annular disk rings against exact analytic integrals.',
    ],
    relatedTopics: [
      'Definition of moment of inertia',
      'Continuous mass distributions',
      'Radius of gyration',
    ],
    keyEquationLatex:
      '\\begin{aligned} I &= \\sum_i m_i r_i^2 = M k^2 \\\\ I_{\\text{cont}} &= \\int r^2\\,dm \\end{aligned}',
    quickCheck: {
      prompt: 'For two fixed point masses on a light rod, which pivot placement minimizes total moment of inertia I and radius of gyration k?',
      options: [
        'At the lighter mass',
        'At the heavier mass',
        'At the system center of mass',
        'At the far end of the rod',
      ],
      correctIndex: 2,
      explanation: 'By Steiner’s theorem $I = I_{\\text{CM}} + Md^2$, rotational inertia reaches its strict global minimum when the axis passes through the center of mass ($d = 0$).',
    },
  },
  {
    id: 'inertia-theorems-shapes',
    chapterId: 'moment-of-inertia',
    title: 'Parallel/Perpendicular Theorems & Standard Shapes Lab',
    shortTitle: 'Theorems & Shapes',
    summary:
      'Inspect the Steiner parabola I(d) = I_CM + Md² alongside the perpendicular-axis identity Iz = Ix + Iy, or race solid spheres, disks, shells, and rings down an incline.',
    dimension: '2D',
    learningObjectives: [
      'Verify how shifting any axis off-center adds Md² quadratically while planar lamina satisfy Iz = Ix + Iy.',
      'Explain why lower shape factor c = I/(MR²) wins a pure rolling incline race regardless of mass or radius.',
    ],
    relatedTopics: [
      'Parallel-axis theorem',
      'Perpendicular-axis theorem',
      'Moments of inertia of rods',
      'Moments of inertia of rings',
      'Moments of inertia of disks',
      'Moments of inertia of cylinders',
      'Moments of inertia of spheres',
      'Moments of inertia of spherical shells',
    ],
    keyEquationLatex:
      '\\begin{aligned} I &= I_{\\text{CM}} + Md^2 \\\\ I_z &= I_x + I_y \\\\ a_{\\text{roll}} &= \\frac{g\\sin\\theta}{1 + I/(MR^2)} \\end{aligned}',
    quickCheck: {
      prompt: 'Released simultaneously from rest at the top of an incline without slipping, which object reaches the bottom first?',
      options: [
        'Thin circular ring (c = 1)',
        'Hollow spherical shell (c = 2/3)',
        'Uniform solid disk (c = 1/2)',
        'Uniform solid sphere (c = 2/5)',
      ],
      correctIndex: 3,
      explanation: 'A solid sphere has the smallest shape factor $c = 2/5$, reserving the smallest share of energy in rotation so $a = \\frac{5}{7}g\\sin\\theta$ is largest.',
    },
  },
  {
    id: 'inertia-composite-bodies',
    chapterId: 'moment-of-inertia',
    title: 'Composite Bodies & Negative-Mass Cutout Lab',
    shortTitle: 'Composite Bodies',
    summary:
      'Assemble barbells, T-beams, and circular plates with eccentric drilled holes using positive and negative-mass superposition plus parallel-axis shifts.',
    dimension: '2D',
    learningObjectives: [
      'Apply negative-mass superposition to subtract a drilled hole’s inertia and parallel-axis offset accurately.',
      'Track how asymmetric additions or cutouts shift the composite center of mass and minimum-inertia axis.',
    ],
    relatedTopics: [
      'Composite bodies',
      'Parallel-axis theorem',
    ],
    keyEquationLatex:
      '\\begin{aligned} I_{\\text{tot}} &= \\sum_k s_k(I_k + m_k d_k^2) \\\\ x_{\\text{CM}} &= \\frac{\\sum s_k m_k x_k}{\\sum s_k m_k} \\end{aligned}',
    quickCheck: {
      prompt: 'When subtracting an off-center circular hole of mass m_h located at distance d from the disk center, how do you compute I_cutout about the disk center?',
      options: [
        'Subtract only ½ m_h r_h²',
        'Subtract (½ m_h r_h² + m_h d²) using the parallel-axis theorem',
        'Add m_h d² to the full disk inertia',
        'Ignore the hole if r_h < d',
      ],
      correctIndex: 1,
      explanation: 'Both the hole’s own spin inertia $\\tfrac{1}{2}m_h r_h^2$ and its parallel-axis offset term $m_h d^2$ must be evaluated about the common axis before subtracting.',
    },
  },
  {
    id: 'inertia-products-tensor',
    chapterId: 'moment-of-inertia',
    title: 'Products of Inertia & 3D Inertia Tensor Lab',
    shortTitle: 'Tensor & Wobble 3D',
    summary:
      'Spin balanced and skewed point-mass pairs in 3D about the z-axis to watch off-diagonal products Ixz, Iyz tilt angular momentum L away from ω.',
    dimension: '3D',
    learningObjectives: [
      'Connect off-diagonal products of inertia Ixy = −Σ mᵢxᵢyᵢ to dynamic imbalance and bearing wobble.',
      'Observe how adding balancing counterweights zeroes Ixz and Iyz so L = Izz ω aligns purely along the spin axis.',
    ],
    relatedTopics: [
      'Products of inertia',
      'Inertia tensor',
    ],
    keyEquationLatex:
      '\\begin{aligned} I_{ij} &= \\sum m(r^2\\delta_{ij} - x_i x_j) \\\\ \\vec{L} &= \\mathbf{I}\\vec{\\omega} \\end{aligned}',
    quickCheck: {
      prompt: 'When a rotor spins purely about the z-axis (ω = (0, 0, ωz)), what condition guarantees angular momentum L points strictly parallel to ω with zero bearing wobble?',
      options: [
        'Ixx = Iyy = Izz',
        'Total mass M = 1 kg',
        'Both products of inertia Ixz = 0 and Iyz = 0',
        'ωz must be negative',
      ],
      correctIndex: 2,
      explanation: 'For $\\vec{\\omega} = (0,0,\\omega_z)$, $\\vec{L} = (I_{xz}\\omega_z,\\, I_{yz}\\omega_z,\\, I_{zz}\\omega_z)$, so $\\vec{L}\\parallel\\vec{\\omega}$ requires $I_{xz} = I_{yz} = 0$.',
    },
  },
  {
    id: 'rb-translation-rolling',
    chapterId: 'rigid-body-dynamics',
    title: 'Translation, König Kinetic Energy & Rolling Incline Lab',
    shortTitle: 'Rolling & König KE',
    summary:
      'Compare pure rolling incline acceleration a = g sin θ / (1 + c) and static friction traction μ_crit across shapes, or inspect Instantaneous Center velocity arrows and König K_trans + K_rot energy split.',
    dimension: '2D',
    learningObjectives: [
      'Observe why rolling shapes divide gravitational energy between K_trans and K_rot according to shape factor c = I_CM/(MR²).',
      'Verify that the bottom contact point serves as the Instantaneous Center of Zero Velocity during pure rolling.',
    ],
    relatedTopics: [
      'Rigid-body motion',
      'Translation and rotation',
      'Rotational kinetic energy',
      'General rigid-body kinetic energy',
      'Rolling-body dynamics',
    ],
    keyEquationLatex:
      '\\begin{aligned} K &= \\tfrac{1}{2}Mv_{\\text{CM}}^2 + \\tfrac{1}{2}I_{\\text{CM}}\\omega^2 \\\\ a_{\\text{CM}} &= \\frac{g\\sin\\theta}{1 + c} \\end{aligned}',
    quickCheck: {
      prompt:
        'A uniform solid disk (c = 1/2) rolls without slipping down an incline. What fraction of its total kinetic energy is rotational?',
      options: ['1/2 (50%)', '1/3 (33.3%)', '2/5 (40%)', '2/7 (28.6%)'],
      correctIndex: 1,
      explanation: 'The rotational share is $c/(1+c) = (1/2)/(1 + 1/2) = 1/3$ ($33.3\\%$).',
    },
  },
  {
    id: 'rb-pendulums',
    chapterId: 'rigid-body-dynamics',
    title: 'Physical, Compound (Kater) & Torsional Pendulum Lab',
    shortTitle: 'Extended Pendulums',
    summary:
      'Explore physical pendulum pivot offset d, Kater conjugate pivot d₂ = k_CM²/d₁, rod-plus-bob compound bodies, and twisted-wire torsional oscillators.',
    dimension: '2D',
    learningObjectives: [
      'Locate the minimum-period pivot d = k_CM and its conjugate Kater partner d₂ = k_CM²/d₁ sharing the exact same period T.',
      'Measure unknown rigid-body inertia I_test on a torsional pendulum via period shifts T = 2π√(I/κ).',
    ],
    relatedTopics: [
      'Rotational equations of motion',
      'Physical pendulum',
      'Compound pendulum',
      'Torsional pendulum',
    ],
    keyEquationLatex:
      '\\begin{aligned} T &= 2\\pi\\sqrt{\\frac{I}{Mgd}} \\\\ L_{\\text{eq}} &= d + \\frac{k_{\\text{CM}}^2}{d} \\\\ T_{\\text{tors}} &= 2\\pi\\sqrt{\\frac{I}{\\kappa}} \\end{aligned}',
    quickCheck: {
      prompt:
        'For a uniform meter stick pivoted at d₁ = 0.25 m from its CM, at what conjugate offset d₂ on the opposite side of CM does it swing with the exact same period?',
      options: ['d₂ = 0.12 m', 'd₂ = 0.25 m', 'd₂ = 0.333 m', 'd₂ = 0.50 m'],
      correctIndex: 2,
      explanation: 'Since $k_{\\text{CM}}^2 = L^2/12 = 1/12\\text{ m}^2$, the conjugate Kater offset is $d_2 = k_{\\text{CM}}^2/d_1 = (1/12)/0.25 = 1/3\\text{ m} \\approx 0.333\\text{ m}$.',
    },
  },
  {
    id: 'rb-gyroscope-top',
    chapterId: 'rigid-body-dynamics',
    title: '3D Gyroscope Precession & Nutation Lab',
    shortTitle: 'Gyroscope 3D',
    summary:
      'Orbit a spinning 3D gyroscope tilted at angle θ₀ under gravity torque τ = Mgd sin θ to inspect horizontal spin angular momentum L_s, steady precession Ω_p, and bobbing nutation loops.',
    dimension: '3D',
    learningObjectives: [
      'Verify why gravitational torque τ = r × Mg swings L_s sideways along Ω_p rather than tipping the axle straight downward.',
      'Explore how faster rotor spin ω_s reduces steady precession rate Ω_p = Mgd / (I_s ω_s) and stabilizes tilt.',
    ],
    relatedTopics: [
      'Gyroscopic motion',
      'Precession and nutation',
    ],
    keyEquationLatex:
      '\\begin{aligned} \\Omega_p &= \\frac{Mgd}{I_s\\omega_s} \\\\ \\vec{\\tau}_{\\text{ext}} &= \\vec{\\Omega}_p \\times \\vec{L}_s \\end{aligned}',
    quickCheck: {
      prompt:
        'If you double the wheel spin speed ω_s of a rapidly spinning gyroscope while keeping mass and pivot distance fixed, how does steady precession rate Ω_p change?',
      options: ['Doubles', 'Quadruples', 'Halves', 'Stays unchanged'],
      correctIndex: 2,
      explanation: 'Since $\\Omega_p = Mgd / (I_s \\omega_s)$, doubling $\\omega_s$ cuts the steady precession rate in half.',
    },
  },
  {
    id: 'rb-euler-dzhanibekov',
    chapterId: 'rigid-body-dynamics',
    title: "Euler's Equations & Dzhanibekov Intermediate-Axis Instability",
    shortTitle: 'Euler & Dzhanibekov 3D',
    summary:
      'Integrate full 3D torque-free Euler equations on an asymmetric T-handle wingnut and symmetric top, watching ω(t) trace Poinsot intersection curves and triggering periodic 180° Dzhanibekov flips around I₂.',
    dimension: '3D',
    learningObjectives: [
      'Contrast stable wobble around the minor (I₁) and major (I₃) principal axes against exponential 180° flips around the intermediate axis (I₂).',
      'Verify exact conservation of rotational kinetic energy K and angular momentum magnitude |L| throughout every flip cycle.',
    ],
    relatedTopics: [
      "Euler's equations of rigid-body motion",
      'Torque-free rigid-body rotation',
      'Symmetric and asymmetric tops',
      'Intermediate-axis instability',
    ],
    keyEquationLatex:
      '\\begin{aligned} I_i\\dot{\\omega}_i &= (I_j - I_k)\\omega_j\\omega_k \\\\ \\sigma &= \\Omega_0\\sqrt{\\tfrac{(I_2-I_1)(I_3-I_2)}{I_1 I_3}} \\end{aligned}',
    quickCheck: {
      prompt:
        'For an asymmetric rigid spacecraft with principal inertias I₁ < I₂ < I₃ spinning torque-free in orbit, rotation is unstable and flips 180° repeatedly when initiated near:',
      options: [
        'The minor inertia axis I₁',
        'The intermediate inertia axis I₂',
        'The major inertia axis I₃',
        'Every principal axis equally',
      ],
      correctIndex: 1,
      explanation: 'Only the intermediate principal axis ($I_1 < I_2 < I_3$) yields a real positive exponential growth rate $\\sigma$ in linearized Euler equations.',
    },
  },
  {
    id: 'statics-concurrent-couples',
    chapterId: 'statics',
    title: 'Concurrent Forces, Moments & Pure Couples Lab',
    shortTitle: 'Concurrent & Couples',
    summary:
      'Adjust suspension cable angles α, β to close Lami’s force polygon, or test pivot invariance of a pure force couple (+F, −F) by shifting reference point P.',
    dimension: '2D',
    learningObjectives: [
      'Verify that concurrent cable tensions close a head-to-tail polygon and satisfy Fx = 0, Fy = 0.',
      'Observe that shifting pivot P leaves a pure couple’s torque τ = F d_⊥ strictly unchanged.',
    ],
    relatedTopics: [
      'Conditions of equilibrium',
      'Translational equilibrium',
      'Rotational equilibrium',
      'Equilibrium of concurrent forces',
      'Equilibrium of nonconcurrent forces',
      'Moments and couples',
    ],
    keyEquationLatex:
      '\\begin{aligned} \\sum \\vec{F} &= \\vec{0}, \\quad \\sum \\vec{\\tau}_O = \\vec{0} \\\\ |\\vec{C}| &= F\\,d_{\\perp} \\end{aligned}',
    quickCheck: {
      prompt: 'When you shift your torque reference pivot P across the plane for a pure force couple (+F, −F), what happens to the total torque τ_P?',
      options: [
        'It grows linearly with distance from the bar',
        'It drops to zero at the origin',
        'It stays strictly constant regardless of where P is placed',
        'It reverses direction when x_P becomes negative',
      ],
      correctIndex: 2,
      explanation: 'A pure couple produces zero net force, so the pivot-shift cross product $\\vec{r}_P \\times \\sum \\vec{F}$ vanishes identically.',
    },
  },
  {
    id: 'statics-centroid-gravity',
    chapterId: 'statics',
    title: 'Composite Cutout Centroid & Gravity Gradient CG Lab',
    shortTitle: 'Centroid & CG',
    summary:
      'Move and resize a circular hole inside a rectangular plate to track negative-area centroid shifts, or introduce an altitude gravity gradient g(y) separating CG below CM.',
    dimension: '2D',
    learningObjectives: [
      'Apply negative-area superposition (−A_hole) to shift the composite centroid away from cutouts.',
      'Distinguish Center of Mass from Center of Gravity whenever g(y) varies across a tall structure.',
    ],
    relatedTopics: [
      'Center of gravity',
      'Center of mass and centroid',
    ],
    keyEquationLatex:
      '\\begin{aligned} \\bar{x} &= \\frac{\\sum s_k A_k x_k}{\\sum s_k A_k} \\\\ y_{\\text{CG}} &= \\frac{\\int y\\,g(y)\\,dm}{\\int g(y)\\,dm} \\end{aligned}',
    quickCheck: {
      prompt: 'Why does a tall uniform tower in a decreasing vertical gravity field g(y) = g₀(1 − αy) have y_CG < y_CM?',
      options: [
        'Upper floors have lower mass density',
        'Lower slices experience stronger gravity and carry larger local weight per unit mass',
        'Air pressure pushes downward on the roof',
        'The base has a wider centroid than the roof',
      ],
      correctIndex: 1,
      explanation: 'Because $g(y)$ is larger near the bottom, lower mass elements carry heavier gravitational weights $dm\\,g(y)$, pulling CG down.',
    },
  },
  {
    id: 'statics-ladder-beam',
    chapterId: 'statics',
    title: 'Leaning Ladder Friction & Loaded Beam Diagrams Lab',
    shortTitle: 'Ladder & Beam',
    summary:
      'Climb a ladder to watch required floor friction approach μ_s N_f and find θ_min, or slide point/uniform loads across a simply supported beam to inspect live Shear V(x) and Moment M(x).',
    dimension: '2D',
    learningObjectives: [
      'Predict the exact climbing fraction or tilt angle where a leaning ladder hits limiting static friction.',
      'Relate concentrated and distributed beam loads to pin/roller reactions and peak bending moment M_max.',
    ],
    relatedTopics: [
      'Static friction and limiting equilibrium',
      'Ladders and beams',
    ],
    keyEquationLatex:
      '\\begin{aligned} f_s &= N_w \\le \\mu_s N_f \\\\ R_B &= \\frac{Pa + \\tfrac{1}{2}wL^2}{L} \\end{aligned}',
    quickCheck: {
      prompt: 'On a simply supported beam carrying a single downward load P at distance a = 0.75L from left pin A, which support carries the larger vertical reaction?',
      options: [
        'Left pin A (R_A = 0.75 P)',
        'Right roller B (R_B = 0.75 P)',
        'Both supports carry 0.50 P equally',
        'Neither carries vertical reaction',
      ],
      correctIndex: 1,
      explanation: 'Moments about $A$ give $R_B L = P(0.75L) \\implies R_B = 0.75 P$, because the load sits closer to $B$.',
    },
  },
  {
    id: 'statics-truss-stability',
    chapterId: 'statics',
    title: 'Method-of-Joints Truss & Mechanical Stability Lab',
    shortTitle: 'Truss & Stability',
    summary:
      'Solve Tension/Compression/Zero-Force members in a 4-joint triangular truss under apex, bottom, and wind loads, or test sliding vs. tipping stability and U(θ) curvature on a tilted block.',
    dimension: '2D',
    learningObjectives: [
      'Distinguish Tension (blue), Compression (red), and Zero-Force bracing bars via Method of Joints.',
      'Compare critical sliding angle arctan(μ_s) against tipping angle arctan(w/h) and U″ curvature.',
    ],
    relatedTopics: [
      'Trusses and frames',
      'Mechanical stability',
    ],
    keyEquationLatex:
      '\\begin{aligned} m + r &= 2j \\\\ \\tan\\theta_{\\text{tip}} &= \\frac{w}{h}, \\; \\tan\\theta_{\\text{slide}} = \\mu_s \\end{aligned}',
    quickCheck: {
      prompt: 'When an unloaded bottom-chord center joint D connects two horizontal collinear bars AD and DC to one vertical bar BD, what is F_BD?',
      options: [
        'Equal to the apex load P_B',
        'Half the horizontal tension',
        'Zero (a zero-force member)',
        'Equal to the wind load H_B',
      ],
      correctIndex: 2,
      explanation: 'Vertical force balance at joint $D$ has only $F_{BD}$ along $y$, so with $P_D = 0$, $F_{BD} = 0$ identically.',
    },
  },
  {
    id: 'elasticity-stress-poisson',
    chapterId: 'elasticity',
    title: "Stress, Hooke's Law & Poisson",
    shortTitle: 'Stress & Poisson',
    summary:
      'Pull an elastic bar to inspect axial elongation, lateral Poisson necking, and strain energy density, or sweep strain along the full ductile elastic–plastic curve.',
    dimension: '2D',
    learningObjectives: [
      'Relate normal stress σ = F/A to axial strain ε∥ = σ/E and transverse contraction ε⊥ = −νε∥.',
      'Contrast reversible Hookean elasticity and unloading recovery against permanent plastic strain.',
    ],
    relatedTopics: [
      'Elastic and plastic deformation',
      'Normal stress',
      "Hooke's law",
      "Young's modulus",
      "Poisson's ratio",
      'Elastic potential energy',
    ],
    keyEquationLatex:
      '\\begin{aligned} \\sigma &= E\\varepsilon_{\\parallel} \\\\ \\varepsilon_{\\perp} &= -\\nu\\varepsilon_{\\parallel}, \\; u = \\tfrac{1}{2}\\sigma\\varepsilon_{\\parallel} \\end{aligned}',
    quickCheck: {
      prompt: 'When a metal bar is loaded beyond its yield stress and then unloaded completely, how much strain recovers?',
      options: [
        'All of the strain recovers to zero',
        'None of it recovers',
        'Only the elastic component σ/E recovers along slope E',
        'Twice the plastic strain recovers',
      ],
      correctIndex: 2,
      explanation: 'Elastic atomic bond stretching σ/E rebounds along the initial slope E, leaving permanent plastic slip ε_pl.',
    },
  },
  {
    id: 'elasticity-moduli-bulk',
    chapterId: 'elasticity',
    title: 'Shear, Bulk & Moduli Links',
    shortTitle: 'Shear & Bulk',
    summary:
      'Compare tangential shear skew γ = τ/G against isotropic hydrostatic compression ΔV/V = −ΔP/K, and sweep Poisson’s ratio ν to watch G/E and K/E respond.',
    dimension: '2D',
    learningObjectives: [
      'Distinguish constant-volume angular shear distortion (G) from uniform volumetric compression (K).',
      'Verify why an isotropic elastic material has only two independent constants via 9/E = 3/G + 1/K.',
    ],
    relatedTopics: [
      'Shear stress',
      'Bulk modulus',
      'Shear modulus',
      "Poisson's ratio",
      'Relations between elastic constants',
    ],
    keyEquationLatex:
      '\\begin{aligned} G &= \\frac{E}{2(1+\\nu)}, \\; K = \\frac{E}{3(1-2\\nu)} \\\\ \\frac{9}{E} &= \\frac{3}{G} + \\frac{1}{K} \\end{aligned}',
    quickCheck: {
      prompt: 'As Poisson’s ratio ν approaches 0.5 for an elastomer, how do K and G behave for fixed E?',
      options: [
        'K → 0 while G → ∞',
        'K → ∞ (incompressible) while G approaches E/3',
        'Both K and G approach zero',
        'K equals G at ν = 0.5',
      ],
      correctIndex: 1,
      explanation: 'Because $K = E/[3(1 - 2\\nu)]$, the denominator vanishes as $\\nu \\to 0.5$ so $K \\to \\infty$, while $G = E/[2(1+\\nu)] \\to E/3$.',
    },
  },
  {
    id: 'elasticity-beam-torsion',
    chapterId: 'elasticity',
    title: 'Beam Bending & Cylinder Torsion',
    shortTitle: 'Bending & Torsion',
    summary:
      'Inspect Euler-Bernoulli deflection profiles, neutral-axis stress distributions σ(y) = −My/I, and twisted solid/hollow drive shafts under torque T.',
    dimension: '2D/3D',
    learningObjectives: [
      'Locate the stress-free neutral axis and see how beam height h³ dominates flexural rigidity EI.',
      'Compute cylindrical shaft twist φ = TL/(GJ) and radial shear stress τ(r) = Tr/J.',
    ],
    relatedTopics: [
      'Bending of beams',
      'Torsion of cylinders',
    ],
    keyEquationLatex:
      '\\begin{aligned} \\sigma(y) &= -\\frac{My}{I}, \\; \\delta_{\\text{simply}} = \\frac{PL^3}{48EI} \\\\ \\phi &= \\frac{TL}{GJ}, \\; \\tau_{\\max} = \\frac{TR}{J} \\end{aligned}',
    quickCheck: {
      prompt: 'Where in a symmetric rectangular cross-section does bending normal stress equal zero?',
      options: [
        'At the top outer fibers',
        'At the bottom outer fibers',
        'Along the centroidal neutral axis (y = 0)',
        'At the pinned supports only',
      ],
      correctIndex: 2,
      explanation: 'Since $\\sigma(y) = -My/I$, normal bending stress passes through zero at the centroidal neutral axis $y = 0$.',
    },
  },
  {
    id: 'elasticity-buckling',
    chapterId: 'elasticity',
    title: 'Elastic Stability & Buckling',
    shortTitle: 'Euler Buckling',
    summary:
      'Test slender column stability against Euler’s critical buckling threshold P_cr = π²EI/(KL)² across pinned, fixed-free, fixed-pinned, and fixed-fixed end supports.',
    dimension: '2D',
    learningObjectives: [
      'Contrast stable axial compression (P < P_cr) against sudden lateral bifurcation (P ≥ P_cr).',
      'Compare how boundary condition factor K ∈ {2.0, 1.0, 0.7, 0.5} shifts critical buckling load by up to 16×.',
    ],
    relatedTopics: [
      'Elastic stability and buckling',
    ],
    keyEquationLatex:
      '\\begin{aligned} P_{\\text{cr}} &= \\frac{\\pi^2 E I_{\\min}}{(K L)^2} \\\\ \\sigma_{\\text{cr}} &= \\frac{\\pi^2 E}{\\lambda^2} \\end{aligned}',
    quickCheck: {
      prompt: 'Which column end condition yields the highest Euler buckling load for fixed length L and cross-section?',
      options: [
        'Fixed–free flagpole (K = 2.0)',
        'Pinned–pinned (K = 1.0)',
        'Fixed–pinned (K = 0.7)',
        'Fixed–fixed clamped at both ends (K = 0.5)',
      ],
      correctIndex: 3,
      explanation: 'Clamping both ends halves the effective length ($K = 0.5$), multiplying $P_{\\text{cr}} \\propto 1/K^2$ by $4\\times$ over pinned-pinned.',
    },
  },
  {
    id: 'grav-universal-field',
    chapterId: 'gravitation',
    title: 'Universal Law, Field & Potential Energy',
    shortTitle: 'Field & Potential',
    summary:
      'Vary source mass M₁, probe mass m₂, and separation r to explore inverse-square gravitational attraction, circular/escape speeds, and negative U(r) energy wells.',
    dimension: '2D',
    learningObjectives: [
      'Verify inverse-square scaling g ∝ 1/r² and mutual action-reaction symmetry F₁₂ = −F₂₁.',
      'Contrast bound states (E = K + U < 0) against the escape threshold E ≥ 0 (v_esc = √2 v_circ).',
    ],
    relatedTopics: [
      "Newton's universal law of gravitation",
      'Gravitational field',
      'Gravitational potential',
      'Gravitational potential energy',
    ],
    keyEquationLatex:
      '\\begin{aligned} \\mathbf{g} &= -\\frac{GM}{r^2}\\hat{\\mathbf{r}}, \\; \\Phi = -\\frac{GM}{r} \\\\ E &= \\frac{1}{2}mv^2 - \\frac{GMm}{r} \\end{aligned}',
    quickCheck: {
      prompt: 'If a spacecraft doubles its orbital distance r from Earth’s center, by what factor does Earth’s gravitational field g(r) change?',
      options: ['1/2', '1/4', '1/8', '2'],
      correctIndex: 1,
      explanation: 'Since $g(r) = GM/r^2$, doubling $r$ reduces the field by $1/2^2 = 1/4$.',
    },
  },
  {
    id: 'grav-continuous-shapes',
    chapterId: 'gravitation',
    title: 'Continuous Mass Distributions',
    shortTitle: 'Ring, Disk & Rod',
    summary:
      'Compare exact integrated axial fields of rings, disks, and finite rods against the point-mass 1/z² asymptote and locate the ring peak at z = a/√2.',
    dimension: '2D',
    learningObjectives: [
      'Observe transverse symmetry cancellation leaving axial pull g_z along the symmetry axis.',
      'Compare near-field finiteness (ring zero at center, disk limit 2πGσ) against far-field point-mass recovery.',
    ],
    relatedTopics: [
      'Gravitational field of continuous distributions',
    ],
    keyEquationLatex:
      '\\begin{aligned} g_{\\text{ring}} &= \\frac{GMz}{(z^2+a^2)^{3/2}} \\\\ g_{\\text{rod}} &= \\frac{GM}{d(d+L)} \\end{aligned}',
    quickCheck: {
      prompt: 'Where along the central axis z ≥ 0 does the gravitational field of a uniform thin ring of radius a reach its maximum?',
      options: ['At z = 0', 'At z = a/√2', 'At z = a', 'At z → ∞'],
      correctIndex: 1,
      explanation: 'Differentiating $z(z^2+a^2)^{-3/2}$ sets $a^2 - 2z^2 = 0$, giving maximum axial gravity at $z = a/\\sqrt{2}$.',
    },
  },
  {
    id: 'grav-shell-gauss',
    chapterId: 'gravitation',
    title: "Shell Theorem & Gauss's Law",
    shortTitle: 'Shell & Gauss',
    summary:
      'Sweep a spherical Gaussian surface S(r) inside cavities, solid walls, and exterior space to verify M_enc(r), flux Φ_g = −4πG M_enc, and constant cavity potential.',
    dimension: '2D',
    learningObjectives: [
      'Confirm that g(r) = 0 and Φ(r) is flat inside hollow spherical shells regardless of position.',
      'Watch g(r) rise linearly inside uniform spheres before decaying as 1/r² outside.',
    ],
    relatedTopics: [
      'Gravitational field of spherical bodies',
      'Shell theorem',
      "Gauss's law for gravitation",
    ],
    keyEquationLatex:
      '\\begin{aligned} \\oint \\mathbf{g}\\cdot d\\mathbf{A} &= -4\\pi G M_{\\text{enc}} \\\\ g_{\\text{shell}}(r < R) &= 0 \\end{aligned}',
    quickCheck: {
      prompt: 'Inside a uniform spherical planet of radius R, how does gravitational field magnitude g(r) vary with distance r from the center?',
      options: ['Constant g₀', 'Proportional to r', 'Proportional to 1/r²', 'Zero everywhere inside'],
      correctIndex: 1,
      explanation: 'Enclosed mass scales as $r^3$ while inverse-square area scales as $1/r^2$, leaving $g(r) \\propto r$.',
    },
  },
  {
    id: 'grav-poisson-binding',
    chapterId: 'gravitation',
    title: 'Poisson, Laplace & Binding Energy',
    shortTitle: 'Poisson & Binding',
    summary:
      'Contrast Poisson’s interior curvature ∇²Φ = 4πGρ against Laplace’s vacuum cancellation ∇²Φ = 0, and compare planetary binding energy E_b = k_g GM²/R across density profiles.',
    dimension: '2D',
    learningObjectives: [
      'Verify the radial Laplacian identity Φ\'\' + (2/r)Φ\' = 4πGρ inside matter vs. 0 in cavities and vacuum.',
      'Compare structural factor k_g across uniform spheres (3/5), differentiated core-mantle models, and n=1 polytropes (3/4).',
    ],
    relatedTopics: [
      "Poisson's equation",
      "Laplace's equation",
      'Gravitational self-energy',
      'Gravitational binding energy',
    ],
    keyEquationLatex:
      '\\begin{aligned} \\nabla^2\\Phi &= 4\\pi G\\rho \\;\\;(\\text{vacuum: } 0) \\\\ E_b &= -U_{\\text{self}} = k_g\\frac{GM^2}{R} \\end{aligned}',
    quickCheck: {
      prompt: 'How does central concentration (higher density toward the core) affect gravitational binding energy E_b for fixed total mass M and radius R?',
      options: [
        'It lowers E_b below (3/5)GM²/R.',
        'It leaves E_b identical to a uniform sphere.',
        'It increases factor k_g and raises E_b.',
        'It makes U_self positive.',
      ],
      correctIndex: 2,
      explanation: 'Packing mass deeper inside the potential well releases more assembly energy, increasing $k_g$ above $0.60$.',
    },
  },
  {
    id: 'cf-areal-effective',
    chapterId: 'central-force-motion',
    title: 'Areal Velocity & Effective Potential',
    shortTitle: 'Areal & U_eff',
    summary:
      'Explore angular momentum conservation L = mrv sin φ, equal swept areas dA/dt = L/(2m), and the 1D centrifugal-barrier effective potential well U_eff(r).',
    dimension: '2D',
    learningObjectives: [
      'Verify that areal velocity dA/dt = L/(2m) remains strictly invariant around eccentric orbits.',
      'Locate radial turning points r_min and r_max where horizontal energy E intersects U_eff(r).',
    ],
    relatedTopics: [
      'Definition of central forces',
      'Conservation of angular momentum',
      'Areal velocity',
      'Effective potential',
    ],
    keyEquationLatex:
      '\\begin{aligned} \\frac{dA}{dt} &= \\frac{L}{2m} = \\text{const} \\\\ U_{\\text{eff}}(r) &= U(r) + \\frac{L^2}{2mr^2} \\end{aligned}',
    quickCheck: {
      prompt: 'At a radial turning point (periapsis r_min or apoapsis r_max) on an effective potential diagram, which quantity vanishes?',
      options: ['Angular momentum L', 'Radial velocity ṙ', 'Transverse speed v_⊥', 'Centrifugal barrier'],
      correctIndex: 1,
      explanation: 'At E = U_eff(r), radial kinetic energy ½mṙ² = 0 so radial speed ṙ stops while transverse motion L/(mr) continues.',
    },
  },
  {
    id: 'cf-circular-stability',
    chapterId: 'central-force-motion',
    title: 'Circular Orbits & Curvature Stability',
    shortTitle: 'Circular Stability',
    summary:
      'Vary power exponent n in f(r) = −k rⁿ and radial perturbation δr to test the U_eff″(r₀) > 0 stability threshold (n > −3) and inspect precessing rosettes.',
    dimension: '2D',
    learningObjectives: [
      'Confirm that circular orbits collapse or run away whenever attractive force exponent n ≤ −3.',
      'Connect radial-to-orbital frequency ratio √(n + 3) directly to apsidal angle Δθ_aps = π/√(n + 3).',
    ],
    relatedTopics: ['Circular orbits', 'Stability of circular orbits'],
    keyEquationLatex:
      '\\begin{aligned} U_{\\text{eff}}\'\'(r_0) &= \\frac{L^2}{mr_0^4}(n + 3) > 0 \\\\ \\frac{\\omega_r}{\\omega_\\theta} &= \\sqrt{n + 3} \\end{aligned}',
    quickCheck: {
      prompt: 'For attractive power-law forces f(r) = −k rⁿ, what is the stability boundary separating oscillating rosettes from unstable collapse?',
      options: ['n > −1', 'n > −2', 'n > −3', 'n > 0'],
      correctIndex: 2,
      explanation: 'Second derivative U_eff″(r₀) is proportional to (n + 3), turning positive strictly when n > −3.',
    },
  },
  {
    id: 'cf-binet-laws',
    chapterId: 'central-force-motion',
    title: "Binet's Equation & Force Laws",
    shortTitle: 'Binet & Conics',
    summary:
      'Compare inverse-square conics (−k/r²), inverse-cube Cotes spirals (−k/r³), and origin-centered harmonic ellipses (−kr) alongside reciprocal waveform u(θ) = 1/r.',
    dimension: '2D',
    learningObjectives: [
      'Contrast focus-centered Kepler conics against center-symmetric isotropic harmonic ellipses.',
      'Observe the critical L² = mk boundary separating inverse-cube scattering from inward plunge.',
    ],
    relatedTopics: [
      "Binet's equation",
      'Inverse-square force',
      'Inverse-cube force',
      'Harmonic central-force potential',
    ],
    keyEquationLatex:
      '\\begin{aligned} \\frac{d^2u}{d\\theta^2} + u &= -\\frac{m}{L^2u^2}f\\!\\left(\\frac{1}{u}\\right) \\\\ r(\\theta) &= \\frac{p}{1 + e\\cos\\theta} \\end{aligned}',
    quickCheck: {
      prompt: 'Under an attractive inverse-cube force f(r) = −k/r³, when does a particle plunge endlessly inward to r = 0?',
      options: ['Whenever E > 0', 'Whenever L² < mk (β² < 0)', 'Whenever L² > mk', 'Never; centrifugal barrier always stops it'],
      correctIndex: 1,
      explanation: 'For U_eff(r) = (L² − mk)/(2mr²), L² < mk makes the net coefficient negative all the way down to r → 0.',
    },
  },
  {
    id: 'cf-bertrand-scattering',
    chapterId: 'central-force-motion',
    title: "Bertrand's Theorem & Scattering",
    shortTitle: 'Bertrand & Scattering',
    summary:
      'Verify why only n = −2 and n = +1 guarantee closed bounded orbits, and explore repulsive/attractive hyperbolic scattering deflection θ_scat and Rutherford cross section dσ/dΩ.',
    dimension: '2D',
    learningObjectives: [
      'Test bound trajectories across exponents n to isolate the two unique closed Bertrand potentials.',
      'Tune impact parameter b and energy E to measure hyperbolic deflection angle θ_scat and r_min.',
    ],
    relatedTopics: ["Bertrand's theorem", 'Scattering in central potentials'],
    keyEquationLatex:
      '\\begin{aligned} n \\in \\{-2, +1\\} &: \\text{Closed Orbits} \\\\ \\tan\\!\\left(\\frac{\\theta_{\\text{scat}}}{2}\\right) &= \\frac{k}{2Eb} \\end{aligned}',
    quickCheck: {
      prompt: 'If a particle enters a repulsive 1/r² scatterer with smaller impact parameter b (more head-on aim), how do θ_scat and r_min respond?',
      options: [
        'θ_scat increases and r_min decreases',
        'θ_scat decreases and r_min increases',
        'Both increase',
        'Both decrease',
      ],
      correctIndex: 0,
      explanation: 'Smaller impact parameter passes closer to target O (smaller r_min) where the repulsive force is stronger, producing a larger deflection angle θ_scat.',
    },
  },
  {
    id: 'orb-two-body-kepler',
    chapterId: 'orbital-mechanics',
    title: 'Two-Body Reduction & Kepler Conics',
    shortTitle: 'Two-Body & Kepler',
    summary:
      'Switch between barycentric two-body orbits (m₁, m₂ around CM) with equivalent reduced mass μ and interactive Keplerian conics (circle, ellipse, parabola, hyperbola) with specific energy.',
    dimension: '2D',
    learningObjectives: [
      'Verify the barycentric lever identity m₁r₁ = m₂r₂ and reduced-mass equivalence μ = m₁m₂/(m₁+m₂).',
      'Morph eccentricity e across bound ellipses (e < 1), escape parabolas (e = 1), and hyperbolic flybys (e > 1).',
    ],
    relatedTopics: ['Two-body problem', 'Reduction to an equivalent one-body problem', "Kepler's first law", 'Orbital energy'],
    keyEquationLatex:
      '\\begin{aligned} \\mu &= \\frac{m_1 m_2}{m_1 + m_2} \\\\ r(\\theta) &= \\frac{p}{1 + e\\cos\\theta} \\end{aligned}',
    quickCheck: {
      prompt: 'If star 1 has three times the mass of star 2 (m₁ = 3 m₂), how does its orbital radius r₁ around the barycenter compare to r₂?',
      options: ['r₁ = r₂ / 3', 'r₁ = 3 r₂', 'r₁ = r₂', 'r₁ = 9 r₂'],
      correctIndex: 0,
      explanation: 'Because m₁ r₁ = m₂ r₂ around the center of mass, the more massive star orbits closer to the CM by r₁ = (m₂/m₁) r₂ = r₂/3.',
    },
  },
  {
    id: 'orb-vis-viva-satellites',
    chapterId: 'orbital-mechanics',
    title: 'Vis-Viva, Circular & Geostationary Orbits',
    shortTitle: 'Vis-Viva & Satellites',
    summary:
      'Compare circular velocity v_c(r) and escape velocity v_esc(r) = √2 v_c across planetary altitudes, and lock a satellite onto the synchronous geostationary radius r_GEO.',
    dimension: '2D',
    learningObjectives: [
      'Inspect how circular speed and orbital period vary with planetary mass M, radius R, and altitude h.',
      'Solve the geostationary synchronization condition T_orb = T_rot to locate Earth’s 35,786 km ring.',
    ],
    relatedTopics: ['Circular orbital velocity', 'Escape velocity', 'Vis-viva equation', 'Geostationary orbits', 'Satellite motion'],
    keyEquationLatex:
      '\\begin{aligned} v^2 &= GM\\left(\\frac{2}{r} - \\frac{1}{a}\\right) \\\\ r_{\\text{GEO}} &= \\left(\\frac{GM T_{\\text{rot}}^2}{4\\pi^2}\\right)^{1/3} \\end{aligned}',
    quickCheck: {
      prompt: 'At any circular orbit radius r, what ratio relates local escape speed v_esc to circular orbital speed v_c?',
      options: ['v_esc = √2 v_c', 'v_esc = 2 v_c', 'v_esc = v_c / √2', 'v_esc = 4 v_c'],
      correctIndex: 0,
      explanation: 'Since v_c = √(GM/r) and v_esc = √(2GM/r), escape requires exactly √2 times the local circular speed.',
    },
  },
  {
    id: 'orb-hohmann-transfer',
    chapterId: 'orbital-mechanics',
    title: 'Hohmann Orbital Transfers',
    shortTitle: 'Hohmann Transfer',
    summary:
      'Design minimum-energy two-impulse coplanar transfers between circular radii r₁ and r₂, tracking periapsis Δv₁, apoapsis Δv₂, transfer time, and rendezvous phase lead.',
    dimension: '2D',
    learningObjectives: [
      'Compute both prograde impulses Δv₁ and Δv₂ using the vis-viva equation on transfer ellipse a_tx = (r₁ + r₂)/2.',
      'Track target satellite angular advance and launch phase lead φ_lead across the half-ellipse flight.',
    ],
    relatedTopics: ['Orbital transfer', 'Vis-viva equation', 'Orbital period'],
    keyEquationLatex:
      '\\begin{aligned} a_{\\text{tx}} &= \\frac{r_1 + r_2}{2} \\\\ t_{\\text{tx}} &= \\pi\\sqrt{\\frac{a_{\\text{tx}}^3}{\\mu}} \\end{aligned}',
    quickCheck: {
      prompt: 'Along an outward Hohmann transfer from r₁ to r₂ > r₁, where is the spacecraft moving faster than a circular orbit at the same radius?',
      options: [
        'At departure periapsis r₁ (v_p > v_c1)',
        'At arrival apoapsis r₂ (v_a > v_c2)',
        'Nowhere along the transfer',
        'At both endpoints equally',
      ],
      correctIndex: 0,
      explanation: 'Raising apoapsis requires boosting speed above v_c1 at r₁; by apoapsis r₂, the probe lags behind v_c2 and needs a second Δv₂ boost.',
    },
  },
  {
    id: 'orb-lagrange-tidal',
    chapterId: 'orbital-mechanics',
    title: 'Lagrange Points, Tides & Precession',
    shortTitle: 'Lagrange & Tides',
    summary:
      'Explore CR3BP equilibrium points L₁–L₅ and the Gascheau stability threshold, quadrupolar tidal forces inside the Roche limit, and relativistic/oblateness apsidal precession rosettes.',
    dimension: '2D',
    learningObjectives: [
      'Locate collinear saddles L₁–L₃ and test the triangular stability criterion 27μ(1−μ) < 1 for L₄ and L₅.',
      'Visualize tidal elongation Δg ∝ 1/r³ relative to the Roche limit and prograde periapsis precession.',
    ],
    relatedTopics: ['Restricted three-body problem', 'Lagrange points', 'Tidal forces', 'Precession of orbits'],
    keyEquationLatex:
      '\\begin{aligned} 27\\mu(1-\\mu) &< 1 \\;\\;(L_{4,5}\\text{ stable}) \\\\ \\Delta g_{\\text{tidal}} &= \\frac{2GMR_m}{r^3} \\end{aligned}',
    quickCheck: {
      prompt: 'Which two Lagrange points can trap spacecraft or Trojan asteroids stably without active propulsion when 27μ(1−μ) < 1?',
      options: ['L₄ and L₅', 'L₁ and L₂', 'L₂ and L₃', 'L₁ and L₃'],
      correctIndex: 0,
      explanation: 'Collinear points L₁–L₃ are always unstable saddles; Coriolis deflection stabilizes L₄ and L₅ for small mass ratios μ < 0.0385.',
    },
  },
  {
    id: 'shm-kinematics-energy',
    chapterId: 'oscillations',
    title: 'SHM Kinematics, Phasor Circle & Energy Well',
    shortTitle: 'SHM & Energy',
    summary:
      'Synchronize a rotating reference phasor circle with a horizontal oscillator, inspect x(t), v(t), and a(t) phase shifts, and watch kinetic and potential energy exchange inside U(x) = ½kx².',
    dimension: '2D',
    learningObjectives: [
      'Relate uniform circular phasor projection directly to x(t) = A cos(ωt + φ), v(t), and a(t).',
      'Verify energy conservation K(t) + U(t) = ½kA² across turning points and equilibrium crossings.',
    ],
    relatedTopics: ['Periodic motion', 'Simple harmonic motion', 'Differential equation of SHM', 'Amplitude, frequency, and phase', 'Energy of SHM'],
    keyEquationLatex:
      '\\begin{aligned} x(t) &= A\\cos(\\omega t + \\phi) \\\\ E &= \\frac{1}{2}mv^2 + \\frac{1}{2}kx^2 = \\frac{1}{2}kA^2 \\end{aligned}',
    quickCheck: {
      prompt: 'At displacement x = +A/√2 in SHM, what fraction of total mechanical energy E is kinetic energy K?',
      options: ['50% (E/2)', '25% (E/4)', '75% (3E/4)', '0%'],
      correctIndex: 0,
      explanation: 'At x = ±A/√2, U = ½k(A²/2) = E/2, leaving K = E − U = E/2 (equal 50%–50% split).',
    },
  },
  {
    id: 'shm-springs-vertical',
    chapterId: 'oscillations',
    title: 'Horizontal, Series/Parallel & Vertical Springs',
    shortTitle: 'Springs & Vertical',
    summary:
      'Switch between single, parallel, series, and vertical gravity-loaded springs to compare effective stiffness k_eff, static stretch Δy_eq = mg/k, and equilibrium-centered SHM energy.',
    dimension: '2D',
    learningObjectives: [
      'Contrast parallel stiffness k_eff = k₁ + k₂ against series stiffness k_eff = k₁k₂/(k₁ + k₂).',
      'Observe that gravity shifts vertical equilibrium downward by mg/k without changing ω = √(k/m).',
    ],
    relatedTopics: ['Spring-mass systems', 'Vertical spring oscillations'],
    keyEquationLatex:
      '\\begin{aligned} k_{\\parallel} &= k_1 + k_2 \\\\ \\frac{1}{k_{\\text{ser}}} &= \\frac{1}{k_1} + \\frac{1}{k_2} \\\\ \\Delta y_{\\text{eq}} &= \\frac{mg}{k}, \\; \\omega = \\sqrt{\\frac{k}{m}} \\end{aligned}',
    quickCheck: {
      prompt: 'Hanging twice the mass on a vertical spring changes its static equilibrium extension Δy_eq and period T by what factors?',
      options: [
        'Δy_eq doubles; T increases by √2',
        'Both Δy_eq and T double',
        'Δy_eq stays same; T doubles',
        'Both increase by √2',
      ],
      correctIndex: 0,
      explanation: 'Since Δy_eq = mg/k ∝ m and T = 2π√(m/k) ∝ √m, doubling mass doubles static stretch and scales period by √2.',
    },
  },
  {
    id: 'shm-pendulums-coords',
    chapterId: 'oscillations',
    title: 'Simple, Physical, Torsional Pendulums & Coordinates',
    shortTitle: 'Pendulums & Coords',
    summary:
      'Compare simple pendulums (with large-angle correction), physical pendulums showing the minimum-period pivot d = k_g, torsional wire oscillators, and curved/phasor coordinate SHM.',
    dimension: '2D',
    learningObjectives: [
      'Identify the physical pendulum minimum period at pivot offset d = k_g = √(I_cm/m).',
      'Verify that Cartesian x, arc length s = Rθ, and complex phasors obey the identical equation q̈ + ω²q = 0.',
    ],
    relatedTopics: ['Simple pendulum', 'Physical pendulum', 'Torsional pendulum', 'SHM in different coordinate systems'],
    keyEquationLatex:
      '\\begin{aligned} T_{\\text{phys}} &= 2\\pi\\sqrt{\\frac{I_{\\text{cm}} + md^2}{mgd}} \\\\ T_{\\text{tors}} &= 2\\pi\\sqrt{\\frac{I}{\\kappa}} \\end{aligned}',
    quickCheck: {
      prompt: 'Why is the physical pendulum period curve T(d) U-shaped, diverging as d → 0 and as d → ∞?',
      options: [
        'Torque vanishes as d → 0 while inertia I ~ md² dominates as d → ∞',
        'Gravity reverses sign at d = k_g',
        'Mass cancels only at d = k_g',
        'Damping diverges at d = 0',
      ],
      correctIndex: 0,
      explanation: 'From L_eq = d + k_g²/d, the k_g²/d term diverges near the CM (no gravity lever arm) and d dominates far away, giving a minimum at d = k_g.',
    },
  },
  {
    id: 'shm-superposition-lissajous',
    chapterId: 'oscillations',
    title: 'Superposition, Beats & 2D Lissajous Figures',
    shortTitle: 'Superposition & Lissajous',
    summary:
      'Combine two harmonic oscillations either collinearly (to visualize phasor vector sum and beat envelopes f_beat = |f₁ − f₂|) or perpendicularly (to trace 2D Lissajous curves).',
    dimension: '2D',
    learningObjectives: [
      'Measure beat modulation frequency f_beat = |f₁ − f₂| as two collinear frequencies diverge.',
      'Construct ellipses, circles, and figure-eight Lissajous curves by tuning frequency ratios ω_y:ω_x and phase δ.',
    ],
    relatedTopics: ['Superposition of oscillations'],
    keyEquationLatex:
      '\\begin{aligned} A_{\\text{res}}^2 &= A_1^2 + A_2^2 + 2A_1 A_2\\cos\\delta \\\\ x(t) &= A_x\\cos(\\omega_x t) \\\\ y(t) &= A_y\\cos(\\omega_y t + \\delta) \\end{aligned}',
    quickCheck: {
      prompt: 'When two perpendicular oscillations satisfy ω_y = 2 ω_x and δ = 0°, what characteristic closed Lissajous curve appears?',
      options: ['A figure-eight curve', 'A circle', 'A diagonal straight line', 'An unclosed spiral'],
      correctIndex: 0,
      explanation: 'With rational 2:1 frequency ratio and zero relative phase offset, the trajectory doubles vertically per horizontal cycle, tracing a symmetric figure-eight.',
    },
  },
  {
    id: 'df-damped-regimes',
    chapterId: 'damped-forced-oscillations',
    title: 'Damped Regimes: Under, Critical & Overdamped',
    shortTitle: 'Damping Regimes',
    summary:
      'Explore linear viscous damping F_d = −bv across underdamped (ζ < 1), critically damped (ζ = 1), and overdamped (ζ > 1) motion with live energy decay.',
    dimension: '1D',
    learningObjectives: [
      'Compare oscillatory envelope decay against fastest non-oscillatory critical return and sluggish overdamped creep.',
      'Observe how initial velocity v₀ toward equilibrium can trigger a single zero crossing even at critical damping.',
    ],
    relatedTopics: [
      'Damped harmonic motion',
      'Linear damping',
      'Underdamped oscillations',
      'Critically damped oscillations',
      'Overdamped oscillations',
    ],
    keyEquationLatex:
      '\\begin{aligned} \\ddot{x} + 2\\gamma\\dot{x} + \\omega_0^2 x &= 0 \\\\ \\zeta &= \\frac{b}{2\\sqrt{km}} \\\\ \\omega_d &= \\sqrt{\\omega_0^2 - \\gamma^2} \\end{aligned}',
    quickCheck: {
      prompt: 'Which damping ratio ζ returns a mass released from rest at x₀ to equilibrium fastest without oscillating?',
      options: ['ζ = 1 (critically damped)', 'ζ = 0.2 (underdamped)', 'ζ = 3.0 (overdamped)', 'ζ = 0 (undamped)'],
      correctIndex: 0,
      explanation: 'Critical damping (b = 2√(km), ζ = 1) eliminates ringing while avoiding the slow creeping tail r₁ ≈ −k/b of heavy overdamping.',
    },
  },
  {
    id: 'df-decrement-q',
    chapterId: 'damped-forced-oscillations',
    title: 'Logarithmic Decrement & Quality Factor Q',
    shortTitle: 'Decrement & Q',
    summary:
      'Measure successive ringdown crests x₀, x₁, x₂ to extract logarithmic decrement δ = γ T_d, quality factor Q = ω₀/(2γ), and energy decay constant τ.',
    dimension: '1D',
    learningObjectives: [
      'Extract δ = (1/N) ln(x₀/x_N) from decaying peaks and verify δ ≈ 2πζ at weak damping.',
      'Relate quality factor Q = 2πE/ΔE_cycle directly to energy relaxation time τ = Q/ω₀.',
    ],
    relatedTopics: ['Logarithmic decrement', 'Quality factor'],
    keyEquationLatex:
      '\\begin{aligned} \\delta &= \\ln\\!\\left(\\frac{x_n}{x_{n+1}}\\right) = \\gamma T_d \\\\ Q &= \\frac{\\omega_0}{2\\gamma} = \\omega_0\\tau \\end{aligned}',
    quickCheck: {
      prompt: 'Doubling viscous damping b in a lightly damped oscillator causes its quality factor Q to:',
      options: ['Halve', 'Double', 'Quadruple', 'Remain unchanged'],
      correctIndex: 0,
      explanation: 'Since γ = b/(2m) and Q = ω₀/(2γ), doubling b doubles γ and cuts Q in half.',
    },
  },
  {
    id: 'df-forced-resonance',
    chapterId: 'damped-forced-oscillations',
    title: 'Forced Oscillations, Transients & Resonance',
    shortTitle: 'Forced & Resonance',
    summary:
      'Watch startup transients x_tr(t) merge onto steady-state vibration x_ss(t) while sweeping driving frequency ω across amplitude and phase resonance.',
    dimension: '2D',
    learningObjectives: [
      'Distinguish the decaying homogeneous transient at ω_d from the persistent steady state locked to driving frequency ω.',
      'Locate amplitude resonance ω_res = √(ω₀² − 2γ²) and track phase lag φ crossing 90° at ω = ω₀.',
    ],
    relatedTopics: [
      'Forced harmonic oscillations',
      'Steady-state response',
      'Transient response',
      'Resonance',
      'Phase difference',
    ],
    keyEquationLatex:
      '\\begin{aligned} x(t) &= x_{\\text{tr}}(t) + A\\cos(\\omega t - \\phi) \\\\ \\omega_{\\text{res}} &= \\sqrt{\\omega_0^2 - 2\\gamma^2} \\\\ \\tan\\phi &= \\frac{2\\gamma\\omega}{\\omega_0^2 - \\omega^2} \\end{aligned}',
    quickCheck: {
      prompt: 'Right at ω = ω₀, what is the steady-state phase lag φ of displacement behind driving force F₀ cos(ωt)?',
      options: ['90° (π/2 rad)', '0°', '45°', '180°'],
      correctIndex: 0,
      explanation: 'When ω = ω₀, ω₀² − ω² = 0 so tan φ → +∞ and displacement lags force by 90°, putting velocity in phase with force.',
    },
  },
  {
    id: 'df-power-impedance',
    chapterId: 'damped-forced-oscillations',
    title: 'Power Absorption, Bandwidth & Mechanical Impedance',
    shortTitle: 'Power & Impedance',
    summary:
      'Inspect the Lorentzian power spectrum ⟨P(ω)⟩, FWHM bandwidth Δω = 2γ, and complex mechanical impedance phasor triangle Z_m = R_m + i X_m.',
    dimension: '2D',
    learningObjectives: [
      'Verify that absorbed power peaks at ⟨P⟩_max = F₀²/(2b) when ω = ω₀ and reactive impedance vanishes (X_m = 0).',
      'Relate power factor cos θ_v = R_m/|Z_m| and half-power bandwidth Δω = ω₀/Q to system damping.',
    ],
    relatedTopics: ['Power absorption', 'Frequency response', 'Mechanical impedance'],
    keyEquationLatex:
      '\\begin{aligned} Z_m &= b + i\\!\\left(\\omega m - \\frac{k}{\\omega}\\right) \\\\ v_{\\max} &= \\frac{F_0}{|Z_m|} \\\\ \\langle P\\rangle &= \\frac{1}{2}F_0 v_{\\max}\\cos\\theta_v \\\\ \\Delta\\omega &= 2\\gamma \\end{aligned}',
    quickCheck: {
      prompt: 'When driving frequency matches ω = √(k/m), what happens to the net mechanical reactance X_m = ωm − k/ω?',
      options: [
        'It vanishes (X_m = 0), minimizing |Z_m| = b and maximizing velocity and power',
        'It becomes infinite',
        'It equals R_m = b',
        'It turns mechanical resistance negative',
      ],
      correctIndex: 0,
      explanation: 'At ω = ω₀, mass reactance ωm balances stiffness reactance k/ω, so X_m = 0, power factor equals 1, and velocity peaks at F₀/b.',
    },
  },
  {
    id: 'co-two-spring-modes',
    chapterId: 'coupled-oscillations',
    title: 'Two-Mass Coupled Springs & Normal Modes',
    shortTitle: 'Two Coupled Modes',
    summary:
      'Adjust masses m₁, m₂ and springs k₁, k₂, k_c to watch two coupled blocks evolve via decoupled normal coordinates q₁(t) and q₂(t) with live modal energy decomposition.',
    dimension: '2D',
    learningObjectives: [
      'Isolate pure symmetric (+,+) and antisymmetric (+,−) normal modes where both blocks cross zero simultaneously.',
      'Compare conserved modal energies E_mode,1, E_mode,2 against oscillating local block energies E₁(t), E₂(t).',
    ],
    relatedTopics: [
      'Coupled oscillators',
      'Two coupled oscillators',
      'Normal coordinates',
      'Normal modes',
      'Normal frequencies',
      'Coupled spring systems',
    ],
    keyEquationLatex:
      '\\begin{aligned} \\mathbf{M}\\ddot{\\mathbf{x}} + \\mathbf{K}\\mathbf{x} &= \\mathbf{0} \\\\ \\mathbf{x}(t) &= q_1(t)\\mathbf{v}_1 + q_2(t)\\mathbf{v}_2 \\end{aligned}',
    quickCheck: {
      prompt: 'For identical outer springs k₁ = k₂ = k and masses m₁ = m₂ = m, which normal mode leaves the central coupling spring k_c completely unstretched?',
      options: [
        'In-phase Mode 1 (x₁ = +x₂)',
        'Antisymmetric Mode 2 (x₁ = −x₂)',
        'Only when x₁ = 0 and x₂ = A',
        'Neither mode leaves k_c unstretched',
      ],
      correctIndex: 0,
      explanation: 'When x₁ = x₂ at all instants, spring extension x₂ − x₁ = 0 identically, so ω₁ = √(k/m) is independent of k_c.',
    },
  },
  {
    id: 'co-eigen-orthogonality',
    chapterId: 'coupled-oscillations',
    title: 'Eigenvalue Modes, M-Orthogonality & Coupled Pendulums',
    shortTitle: 'Eigen & Pendulums',
    summary:
      'Animate two spring-coupled pendulums alongside physical vs. mass-weighted eigenvector space to verify M-orthogonality v₁ᵀ M v₂ = 0 even when m₁ ≠ m₂.',
    dimension: '2D',
    learningObjectives: [
      'Observe how spring attachment ratio ℓ_c/L tunes antisymmetric frequency ω₂ without shifting in-phase frequency ω₁ = √(g/L).',
      'Verify that unequal masses tilt eigenvectors away from 90° in Euclidean space while keeping exact orthogonality in M-weighted coordinates.',
    ],
    relatedTopics: [
      'Eigenvalue formulation',
      'Mode orthogonality',
      'Coupled pendulums',
    ],
    keyEquationLatex:
      '\\begin{aligned} \\mathbf{K}\\mathbf{v}_n &= \\omega_n^2\\mathbf{M}\\mathbf{v}_n \\\\ \\mathbf{v}_1^T\\mathbf{M}\\mathbf{v}_2 &= 0 \\\\ \\omega_{2,\\text{pend}}^2 &= \\frac{g}{L} + \\frac{2k_c}{m}\\!\\left(\\frac{\\ell_c}{L}\\right)^2 \\end{aligned}',
    quickCheck: {
      prompt: 'When m₁ ≠ m₂, why is the Euclidean dot product v₁ · v₂ generally nonzero while v₁ᵀ M v₂ = 0 holds exactly?',
      options: [
        'D = M⁻¹K is symmetric only under the kinetic-energy mass inner product M',
        'Because potential energy depends only on velocities',
        'Because eigenvalues become complex when m₁ ≠ m₂',
        'Because coupling stiffness vanishes',
      ],
      correctIndex: 0,
      explanation: 'Mass-weighted coordinates transform K v = ω² M v into a symmetric matrix problem, guaranteeing M-orthogonality rather than Euclidean orthogonality.',
    },
  },
  {
    id: 'co-beats-energy',
    chapterId: 'coupled-oscillations',
    title: 'Weak-Coupling Beats & Energy Transfer',
    shortTitle: 'Beats & Energy',
    summary:
      'Release mass 1 from rest with mass 2 at equilibrium under weak coupling k_c ≪ k to watch fast carrier waves inside slow modulation envelopes and full energy handover at t_transfer.',
    dimension: '2D',
    learningObjectives: [
      'Measure carrier frequency ω_avg = ½(ω₁ + ω₂) and modulation envelope rate ω_mod = ½(ω₂ − ω₁).',
      'Confirm that mass 1 comes momentarily to rest at t_transfer = π/(ω₂ − ω₁) as energy shifts to mass 2.',
    ],
    relatedTopics: [
      'Energy transfer between oscillators',
      'Beating phenomena',
    ],
    keyEquationLatex:
      '\\begin{aligned} x_1(t) &= x_0\\cos(\\omega_{\\text{mod}} t)\\cos(\\omega_{\\text{avg}} t) \\\\ x_2(t) &= x_0\\sin(\\omega_{\\text{mod}} t)\\sin(\\omega_{\\text{avg}} t) \\\\ t_{\\text{transfer}} &= \\frac{\\pi}{\\omega_2 - \\omega_1} \\end{aligned}',
    quickCheck: {
      prompt: 'Starting with x₁(0) = x₀ and x₂(0) = 0 from rest, what fraction of total energy resides in each normal mode?',
      options: [
        '50% in Mode 1 and 50% in Mode 2',
        '100% in Mode 1 and 0% in Mode 2',
        '75% in Mode 1 and 25% in Mode 2',
        'Depends on k_c/k',
      ],
      correctIndex: 0,
      explanation: 'Since (x₀, 0) = ½x₀(1, 1) + ½x₀(1, −1), equal amplitudes excite both normal modes equally.',
    },
  },
  {
    id: 'co-chain-continuous',
    chapterId: 'coupled-oscillations',
    title: 'Many-Particle Chains & Continuous String Modes',
    shortTitle: 'Chain & Continuous',
    summary:
      'Explore normal modes n = 1…N of an N-bead fixed-end chain and compare its sinusoidal lattice dispersion curve against the continuous wave equation limit ω = cκ.',
    dimension: '2D',
    learningObjectives: [
      'Inspect standing mode shapes u_j,n = sin(jnπ/(N+1)) and verify the lattice cutoff frequency ω_max = 2√(k/m).',
      'Observe how discrete frequencies bend below the continuous harmonic line at short wavelengths yet converge as N grows.',
    ],
    relatedTopics: [
      'Many-particle oscillations',
      'Continuous systems and normal modes',
    ],
    keyEquationLatex:
      '\\begin{aligned} \\omega_n &= 2\\sqrt{\\frac{k}{m}}\\sin\\!\\left(\\frac{n\\pi}{2(N+1)}\\right) \\\\ \\frac{\\partial^2 u}{\\partial t^2} &= c^2\\frac{\\partial^2 u}{\\partial x^2} \\end{aligned}',
    quickCheck: {
      prompt: 'For a fixed-end chain of N = 7 beads oscillating in mode n = 4, which bead sits at a stationary center node with zero displacement?',
      options: ['Bead j = 4', 'Bead j = 1', 'Bead j = 2', 'No bead is stationary'],
      correctIndex: 0,
      explanation: 'For N = 7, n = 4, u₄ ∝ sin(4 · 4π / 8) = sin(2π) = 0, placing a stationary node at the center bead j = 4.',
    },
  },
  {
    id: 'mw-traveling-string',
    chapterId: 'mechanical-waves',
    title: 'Traveling Waves, Wave Equation & String Power',
    shortTitle: 'Traveling String & Power',
    summary:
      'Manipulate tension T, linear density μ, frequency f, and amplitude A to observe wave speed v = √(T/μ), local particle SHM v_y, and spatial energy density u(x,t).',
    dimension: '1D',
    learningObjectives: [
      'Distinguish horizontal wave propagation speed v = ω/k from vertical particle SHM velocity v_y = ∂y/∂t.',
      'Observe how linear energy density u(x,t) pulses at 2ω and averages to ⟨P⟩ = ½ μ ω² A² v.',
    ],
    relatedTopics: [
      'Wave motion',
      'Traveling waves',
      'Wave equation',
      'Wave speed',
      'Transverse waves on strings',
      'Energy and power transmission',
    ],
    keyEquationLatex:
      '\\begin{aligned} v &= \\sqrt{\\frac{T}{\\mu}} = \\frac{\\omega}{k} \\\\ \\langle P\\rangle &= \\frac{1}{2}\\mu\\omega^2 A^2 v \\end{aligned}',
    quickCheck: {
      prompt: 'Doubling both amplitude A and frequency f on a tensioned string multiplies average transmitted power ⟨P⟩ by:',
      options: ['4', '8', '16', '2'],
      correctIndex: 2,
      explanation: 'Because ⟨P⟩ ∝ f² A², doubling both multiplies average power by 2² × 2² = 16.',
    },
  },
  {
    id: 'mw-longitudinal-sound-rods',
    chapterId: 'mechanical-waves',
    title: 'Longitudinal Sound Waves, Rods & Acoustic Intensity',
    shortTitle: 'Sound, Rods & Decibels',
    summary:
      'Compare longitudinal compressions across ideal gas, liquid fluids, and elastic rods alongside 90°-shifted pressure ΔP(x,t) and inverse-square decibel levels.',
    dimension: '2D',
    learningObjectives: [
      'Verify quadrature between particle displacement s(x,t) and acoustic gauge pressure ΔP = −B ∂s/∂x.',
      'Compare longitudinal wave speeds √(γRT/M), √(B/ρ), and √(Y/ρ) and spherical decibel attenuation.',
    ],
    relatedTopics: [
      'Types of mechanical waves',
      'Longitudinal waves',
      'Sound waves',
      'Wave intensity',
      'Waves in rods and fluids',
    ],
    keyEquationLatex:
      '\\begin{aligned} v_{\\text{rod}} &= \\sqrt{Y/\\rho} \\\\ v_{\\text{sound}} &= \\sqrt{\\gamma RT/M} \\\\ \\Delta P_{\\max} &= \\rho v\\omega s_{\\max} \\end{aligned}',
    quickCheck: {
      prompt: 'At a displacement node (s = 0) of a longitudinal sound wave, the instantaneous pressure deviation ΔP is:',
      options: ['At maximum compression or rarefaction magnitude', 'Identically zero', 'Half maximum', 'Undefined'],
      correctIndex: 0,
      explanation: 'Since ΔP = −B ∂s/∂x is shifted 90° from s, spatial slope and pressure amplitude peak at displacement zeros.',
    },
  },
  {
    id: 'mw-reflection-superposition',
    chapterId: 'mechanical-waves',
    title: 'Boundary Reflection, Interference & Standing Resonance',
    shortTitle: 'Reflection & Standing',
    summary:
      'Explore pulse inversion and transmission across impedance steps Z₁ → Z₂ alongside quantized fixed-string standing harmonics f_n = n v/(2L).',
    dimension: '1D',
    learningObjectives: [
      'Observe phase inversion (r < 0) when entering a denser string (Z₂ > Z₁) versus upright reflection at free ends.',
      'Match harmonic index n to node count n + 1 and standing resonance frequency f_n = n v / (2L).',
    ],
    relatedTopics: [
      'Reflection and transmission',
      'Superposition and interference',
      'Standing waves',
      'Resonance in strings',
    ],
    keyEquationLatex:
      '\\begin{aligned} r &= \\frac{Z_1 - Z_2}{Z_1 + Z_2} \\\\ \\tau &= \\frac{2Z_1}{Z_1 + Z_2} \\\\ f_n &= \\frac{n v}{2L} \\end{aligned}',
    quickCheck: {
      prompt: 'Across an impedance junction where Z₂ = 3 Z₁, what fraction of incident wave energy reflects back?',
      options: ['25%', '50%', '75%', '100%'],
      correctIndex: 0,
      explanation: 'Amplitude reflection coefficient r = (1 − 3)/(1 + 3) = −0.5, so reflected power fraction is r² = 0.25 (25%).',
    },
  },
  {
    id: 'mw-dispersion-doppler-modes',
    chapterId: 'mechanical-waves',
    title: 'Dispersion (v_p vs v_g), Doppler Effect & Normal Modes',
    shortTitle: 'Dispersion, Doppler & Modes',
    summary:
      'Switch between dispersive wave packets separating phase speed v_p from group speed v_g, moving-source Doppler wavefronts, and continuous Fourier string mode synthesis.',
    dimension: '2D',
    learningObjectives: [
      'Contrast deep-water normal dispersion (v_g = ½ v_p) against waveguide/stiff-string anomalous dispersion (v_g > v_p).',
      'Track asymmetric Doppler wavefront compression and Fourier Parseval energy shares across continuous string normal modes.',
    ],
    relatedTopics: [
      'Dispersion and group velocity',
      'Doppler effect',
      'Normal modes of continuous systems',
    ],
    keyEquationLatex:
      '\\begin{aligned} v_p &= \\frac{\\omega}{k}, \\quad v_g = \\frac{d\\omega}{dk} \\\\ f\' &= f\\frac{v \\pm v_o}{v \\mp v_s} \\end{aligned}',
    quickCheck: {
      prompt: 'For deep-water gravity waves (ω = √(gk)), how does packet group velocity v_g compare to crest phase velocity v_p?',
      options: ['v_g = ½ v_p', 'v_g = v_p', 'v_g = 2 v_p', 'v_g = 0'],
      correctIndex: 0,
      explanation: 'Differentiating ω = g¹/² k¹/² gives dω/dk = ½ √(g/k) = ½ (ω/k) = ½ v_p.',
    },
  },
  {
    id: 'af-translating-elevator',
    chapterId: 'accelerating-frames',
    title: 'Translating & Accelerating Cabin (g_eff = g − a₀)',
    shortTitle: 'Accelerating Cabin',
    summary:
      'Adjust horizontal railcar and vertical elevator accelerations to observe plumb-bob tilt, floor scale weight N, and free-fall weightlessness.',
    dimension: '2D',
    learningObjectives: [
      'Relate apparent weight N = m(g + a₀y) and free-fall weightlessness directly to g_eff = g − a₀.',
      'Verify that horizontal frame acceleration tilts any hanging plumb bob backward by tan θ = a₀x / (g + a₀y).',
    ],
    relatedTopics: [
      'Inertial and non-inertial frames',
      'Translating reference frames',
      'Accelerating reference frames',
    ],
    keyEquationLatex:
      '\\begin{aligned} \\mathbf{g}_{\\text{eff}} &= \\mathbf{g} - \\mathbf{a}_0 \\\\ \\tan\\theta &= \\frac{a_{0x}}{g + a_{0y}} \\\\ N &= m(g + a_{0y}) \\end{aligned}',
    quickCheck: {
      prompt: 'When an elevator accelerates downward freely at a₀ᵧ = −g with zero horizontal acceleration, what happens to the apparent gravity g_eff?',
      options: ['g_eff = 0 (complete local weightlessness)', 'g_eff doubles to 2g', 'g_eff tilts 45° sideways', 'g_eff remains unchanged at 9.81 m/s²'],
      correctIndex: 0,
      explanation: 'Subtracting a₀ = −g ĵ from g = −g ĵ gives g_eff = g − a₀ = 0 identically inside the cabin.',
    },
  },
  {
    id: 'af-rotating-frame-kinematics',
    chapterId: 'accelerating-frames',
    title: 'Rotating Transport: Centrifugal, Coriolis & Euler',
    shortTitle: 'Rotating Transport',
    summary:
      'Inspect live vector decomposition of inertial velocity, centrifugal acceleration, Coriolis force, and angular-acceleration Euler force inside a spinning frame.',
    dimension: '2D',
    learningObjectives: [
      'Apply the transport theorem v_I = v_R + ω × r and verify F_cor ⊥ v_R performs zero work.',
      'Separate steady-spin centrifugal forces from azimuthal Euler forces appearing when α = dω/dt ≠ 0.',
    ],
    relatedTopics: [
      'Rotating reference frames',
      'Relative velocity in rotating frames',
      'Relative acceleration in rotating frames',
      'Euler force',
    ],
    keyEquationLatex:
      '\\begin{aligned} \\mathbf{F}_{\\text{fict}} &= -m\\boldsymbol{\\omega}\\times(\\boldsymbol{\\omega}\\times\\mathbf{r}) \\\\ &\\quad - 2m(\\boldsymbol{\\omega}\\times\\mathbf{v}_R) \\\\ &\\quad - m(\\dot{\\boldsymbol{\\omega}}\\times\\mathbf{r}) \\end{aligned}',
    quickCheck: {
      prompt: 'Which fictitious force disappears immediately when angular velocity ω becomes constant (dω/dt = 0)?',
      options: ['The Euler force −m(ω̇ × r)', 'The centrifugal force', 'The Coriolis force', 'All fictitious forces disappear'],
      correctIndex: 0,
      explanation: 'Only the Euler force depends on angular acceleration ω̇ = dω/dt; centrifugal and Coriolis forces persist at constant ω.',
    },
  },
  {
    id: 'af-platform-puck-fictitious',
    chapterId: 'accelerating-frames',
    title: 'Turntable Puck Motion & Centrifugal Slip Threshold',
    shortTitle: 'Rotating Platform',
    summary:
      'Compare a free puck’s straight inertial path side-by-side against its curved rotating-deck Coriolis spiral and check the coin slip limit ω_crit.',
    dimension: '2D',
    learningObjectives: [
      'Reconcile straight zero-force inertial motion with curved trajectories observed by riders on a spinning turntable.',
      'Compute the static friction threshold ω_crit = √(μ_s g / r₀) beyond which centrifugal force overcomes friction.',
    ],
    relatedTopics: [
      'Centrifugal force',
      'Coriolis force',
      'Fictitious forces',
      'Motion on rotating platforms',
    ],
    keyEquationLatex:
      '\\begin{aligned} r_R(t) &= r_I(t) \\\\ \\omega_{\\text{crit}} &= \\sqrt{\\frac{\\mu_s g}{r_0}} \\\\ U_{\\text{cf}} &= -\\frac{1}{2}m\\omega^2 r^2 \\end{aligned}',
    quickCheck: {
      prompt: 'For a frictionless puck gliding straight across a spinning carousel in the inertial lab frame, how does its distance r(t) from the center compare between frames?',
      options: ['Identical at every instant t in both frames', 'Larger in the rotating frame', 'Zero in the inertial frame', 'Oscillates twice per rotation only in the rotating frame'],
      correctIndex: 0,
      explanation: 'Pure frame rotation is orthogonal and preserves Euclidean radius r = √(x² + y²) identically across frames.',
    },
  },
  {
    id: 'af-earth-foucault-cyclone',
    chapterId: 'accelerating-frames',
    title: 'Earth Frame: Foucault Pendulum, Falling Drift & Cyclones',
    shortTitle: 'Earth & Foucault',
    summary:
      'Switch between Foucault pendulum rosette precession, eastward deflection of falling bodies, and geostrophic cyclone winds across Earth latitudes.',
    dimension: '2D',
    learningObjectives: [
      'Observe Foucault precession Ω_prec = −ω sin λ reversing sense between Northern and Southern Hemispheres and halting at the Equator.',
      'Contrast equator-peaking falling-body eastward drift (∝ cos λ) against pole-peaking cyclone Coriolis parameter f = 2ω sin λ.',
    ],
    relatedTopics: [
      'Applications to Earth',
      'Deflection of falling bodies',
      'Foucault pendulum',
      'Atmospheric and oceanic circulation',
    ],
    keyEquationLatex:
      '\\begin{aligned} \\Omega_{\\text{prec}} &= -\\omega\\sin\\lambda \\\\ \\Delta x_{\\text{east}} &= \\frac{1}{3}\\omega\\cos\\lambda\\sqrt{\\frac{8h^3}{g}} \\\\ v_{\\text{geo}} &= \\frac{1}{\\rho|f|}\\left|\\frac{\\partial P}{\\partial n}\\right| \\end{aligned}',
    quickCheck: {
      prompt: 'Where on Earth does a freely falling body experience the LARGEST eastward Coriolis deflection for a fixed drop height h?',
      options: ['At the Equator (λ = 0°)', 'At the North Pole (λ = +90°)', 'At 45° N latitude', 'Deflection is identical at every latitude'],
      correctIndex: 0,
      explanation: 'Falling eastward deflection scales with cos λ, reaching its maximum at λ = 0° and vanishing at the poles.',
    },
  },
  {
    id: 'cv-functionals-variation',
    chapterId: 'calculus-of-variations',
    title: 'Functionals & First Variation Sensitivity (δJ = 0)',
    shortTitle: 'First Variation',
    summary:
      'Perturb extremal curves y*(x) with ε sin(mπx/X) to inspect arc-length and harmonic functionals alongside the live sensitivity curve J(ε).',
    dimension: '2D',
    learningObjectives: [
      'Observe dJ/dε|_0 = 0 at the Euler-Lagrange extremal despite varying amplitude ε or harmonic mode m.',
      'Compare Euclidean arc length against harmonic Dirichlet functionals with positive second variation.',
    ],
    relatedTopics: [
      'Functionals',
      'First variation',
      'Euler-Lagrange equation',
    ],
    keyEquationLatex:
      '\\begin{aligned} J[y] &= \\int_0^X F\\,dx \\\\ y_\\varepsilon &= y^* + \\varepsilon\\eta \\\\ \\left.\\frac{dJ}{d\\varepsilon}\\right|_0 &= 0 \\end{aligned}',
    quickCheck: {
      prompt: 'At a smooth stationary curve y*(x) of J[y], what is the value of the first derivative dJ(y* + εη)/dε evaluated at ε = 0?',
      options: ['Exactly 0 for every admissible variation η(x)', 'Equal to J[y*]', 'Strictly positive for sin(πx/X)', 'Equal to η′(X) − η′(0)'],
      correctIndex: 0,
      explanation: 'Stationarity means the linear first-order response δJ vanishes identically for every smooth endpoint-preserving variation η.',
    },
  },
  {
    id: 'cv-stationary-action-euler',
    chapterId: 'calculus-of-variations',
    title: 'Brachistochrone Race & Stationary Action (δS = 0)',
    shortTitle: 'Brachistochrone & Action',
    summary:
      'Race frictionless beads down the cycloid brachistochrone, straight ramp, and power curves, or perturb Hamilton’s action S = ∫(T − U) dt.',
    dimension: '2D',
    learningObjectives: [
      'See why dipping steeply on the inverted cycloid beats the shorter straight-line path in total descent time.',
      'Verify that any short-time fixed-endpoint virtual path perturbation raises Hamilton’s action S[x].',
    ],
    relatedTopics: [
      'Variational principles',
      'Stationary action',
      'Euler-Lagrange equation',
    ],
    keyEquationLatex:
      '\\begin{aligned} T[y] &= \\int \\sqrt{\\frac{1+y\'^2}{2gy}}\\,dx \\\\ S[q] &= \\int_{t_1}^{t_2} (T - U)\\,dt \\\\ \\delta S &= 0 \\end{aligned}',
    quickCheck: {
      prompt: 'Why does the inverted cycloid beat the straight inclined ramp in the brachistochrone race?',
      options: [
        'Its steep initial drop accelerates the bead earlier, raising speed v = √(2gy) across the middle span',
        'Its geometric arc length is shorter than a straight line',
        'Gravity does greater total work along a curved ramp',
        'Kinetic friction disappears only on cycloids',
      ],
      correctIndex: 0,
      explanation: 'Total work and final speed depend only on drop height y_f, so gaining speed earlier via a steeper descent reduces integral ∫ ds/v.',
    },
  },
  {
    id: 'cv-constraints-isoperimetric',
    chapterId: 'calculus-of-variations',
    title: 'Dido’s Isoperimetric Arc & Hanging Catenary Rope',
    shortTitle: 'Dido & Catenary',
    summary:
      'Explore integral constraints with Lagrange multipliers: compare Dido’s maximum-area circular arc against a parabola and trace hanging catenaries.',
    dimension: '2D',
    learningObjectives: [
      'Compare enclosed area of a constant-curvature circular arc against a parabola of identical perimeter L.',
      'Observe how cable length L controls catenary sag, parameter a = H/(μg), and gravitational energy.',
    ],
    relatedTopics: [
      'Variational problems with constraints',
      'Lagrange multipliers',
      'Isoperimetric problems',
    ],
    keyEquationLatex:
      '\\begin{aligned} F^* &= F + \\lambda G \\\\ \\kappa &= \\lambda = \\frac{1}{R} \\\\ y(x) &= a\\cosh\\!\\left(\\frac{x}{a}\\right) \\end{aligned}',
    quickCheck: {
      prompt: 'In Dido’s coastline fence problem, what geometric meaning does the Lagrange multiplier λ carry in F* = y + λ√(1 + y′²)?',
      options: [
        'Constant curvature κ = 1/R along the circular arc',
        'Slope of the coastline baseline',
        'Total enclosed area divided by L²',
        'Zero everywhere along a semicircle',
      ],
      correctIndex: 0,
      explanation: 'Beltrami’s identity applied to F* forces radius R = |λ|, making curvature κ = 1/R constant everywhere.',
    },
  },
  {
    id: 'cv-mechanical-applications',
    chapterId: 'calculus-of-variations',
    title: 'Transversality Boundaries & Rotating Hoop Lagrangian',
    shortTitle: 'Boundaries & Hoop',
    summary:
      'Inspect pitchfork symmetry breaking of a bead on a spinning vertical hoop and verify 90° transversality for sliding-wall shortest paths.',
    dimension: '2D',
    learningObjectives: [
      'Identify the critical hoop spin ω_c = √(g/R) where θ₀ = 0 splits into symmetric equilibria cos θ₀ = g/(ω²R).',
      'Verify that free endpoints along target curves y = ψ(x) satisfy orthogonal transversality 1 + y′ψ′ = 0.',
    ],
    relatedTopics: [
      'Boundary conditions',
      'Applications to mechanical systems',
    ],
    keyEquationLatex:
      '\\begin{aligned} \\omega_c &= \\sqrt{g/R} \\\\ \\cos\\theta_0 &= \\frac{g}{\\omega^2 R} \\\\ 1 + y\'\\psi\' &= 0 \\end{aligned}',
    quickCheck: {
      prompt: 'When a hoop of radius R spins below ω_c = √(g/R), where does the stable equilibrium of the bead lie?',
      options: ['At the bottom θ₀ = 0', 'At θ₀ = 90°', 'At cos θ₀ = g/(ω²R)', 'At the top θ₀ = 180°'],
      correctIndex: 0,
      explanation: 'Below ω_c = √(g/R), the effective potential has a single stable minimum at θ₀ = 0; bifurcation begins only above ω_c.',
    },
  },
  {
    id: 'lm-coords-virtual-work',
    chapterId: 'lagrangian-mechanics',
    title: 'Generalized Coordinates, Virtual Work & D’Alembert Principle',
    shortTitle: 'Coords & Virtual Work',
    summary:
      'Manipulate a slider-crank linkage and pivoted D’Alembert lever to observe Jacobians ∂x/∂θ₁, generalized torques Q_θ, and zero constraint virtual work.',
    dimension: '2D',
    learningObjectives: [
      'Compute generalized torque Q_θ = F · (∂x/∂θ₁) directly from kinematic coordinate transformations.',
      'Verify why ideal fulcrum reactions do zero virtual work under δθ while unbalanced moments create inertial torque −Iθ̈.',
    ],
    relatedTopics: [
      'Generalized coordinates',
      'Generalized forces',
      'Principle of virtual work',
      "D'Alembert's principle",
    ],
    keyEquationLatex:
      '\\begin{aligned} Q_j &= \\sum_i \\mathbf{F}_i\\cdot\\frac{\\partial\\mathbf{r}_i}{\\partial q_j} \\\\ \\delta W &= (F_1 l_1 - F_2 l_2)\\,\\delta\\theta = I\\ddot{\\theta}\\,\\delta\\theta \\end{aligned}',
    quickCheck: {
      prompt: 'Why does the fulcrum reaction force R disappear from the virtual work equation δW = 0 of an ideal balanced lever?',
      options: [
        'Its point of application undergoes zero virtual displacement (δr_pivot = 0)',
        'Gravity cancels the normal reaction before taking derivatives',
        'Virtual displacements violate Newton’s third law',
        'R points parallel to the lever arm',
      ],
      correctIndex: 0,
      explanation: 'Ideal pivot supports stay fixed during admissible virtual rotations, so δr_pivot = 0 and R · δr_pivot = 0 identically.',
    },
  },
  {
    id: 'lm-constraints-multipliers',
    chapterId: 'lagrangian-mechanics',
    title: 'Holonomic Constraints & Lagrange Multipliers',
    shortTitle: 'Constraints & λ',
    summary:
      'Track normal reaction λ(θ) = N on a smooth hemispherical dome until detachment and inspect recoil coupled dynamics on a frictionless sliding wedge.',
    dimension: '2D',
    learningObjectives: [
      'Use an undetermined Lagrange multiplier λ to compute the exact normal contact force N(θ) along a spherical constraint.',
      'Write the two-DOF Lagrangian L(X, s, Ẋ, ṡ) of a block sliding on a free wedge and confirm conserved horizontal momentum.',
    ],
    relatedTopics: [
      'Holonomic constraints',
      'Nonholonomic constraints',
      'Lagrange multipliers',
    ],
    keyEquationLatex:
      '\\begin{aligned} N(\\theta) &= mg(3\\cos\\theta - 2\\cos\\theta_0) \\\\ \\ddot{X} &= -\\frac{mg\\sin\\alpha\\cos\\alpha}{M + m\\sin^2\\alpha} \\end{aligned}',
    quickCheck: {
      prompt: 'Starting from rest near the top (θ₀ ≈ 0°) of a frictionless dome, at what angle does the Lagrange multiplier λ = N drop to zero?',
      options: ['θ_c = arccos(2/3) ≈ 48.2°', 'θ_c = 45.0°', 'θ_c = 60.0°', 'θ_c = 90.0°'],
      correctIndex: 0,
      explanation: 'Setting λ = mg(3 cos θ − 2) = 0 yields cos θ_c = 2/3, giving θ_c ≈ 48.19° independent of mass m and radius R.',
    },
  },
  {
    id: 'lm-cyclic-energy-em',
    chapterId: 'lagrangian-mechanics',
    title: 'Cyclic Coordinates, Energy Function & Electromagnetic Lagrangian',
    shortTitle: 'Cyclic & E×B Lab',
    summary:
      'Watch angular momentum p_θ stay flat as r(t) oscillates on a table-hole system, and contrast conserved canonical p_x with oscillating mv_x in crossed E×B fields.',
    dimension: '2D',
    learningObjectives: [
      'Identify ignorable cyclic coordinates (∂L/∂q = 0) and confirm exact conservation of conjugate momentum p = ∂L/∂q̇.',
      'Explain why Landau-gauge canonical momentum p_x = mv_x − qBy stays strictly constant during E×B cycloidal motion.',
    ],
    relatedTopics: [
      'Cyclic coordinates',
      'Conservation of generalized momentum',
      'Energy function',
      'Electromagnetic Lagrangian',
    ],
    keyEquationLatex:
      '\\begin{aligned} p_\\theta &= mr^2\\dot{\\theta} = \\text{const} \\\\ p_x &= mv_x - qB_z y = \\text{const} \\end{aligned}',
    quickCheck: {
      prompt: 'In crossed fields E_y ĵ and B_z k̂ with Landau vector potential A = (−B_z y, 0, 0), why is canonical momentum p_x conserved while kinetic mv_x oscillates?',
      options: [
        'L does not depend explicitly on x (∂L/∂x = 0), so p_x = mv_x − qB_z y is invariant',
        'Magnetic forces perform work along the y-axis',
        'Electric field E_y equals zero along cycloid cusps',
        'Kinetic momentum mv_x equals canonical momentum in all gauges',
      ],
      correctIndex: 0,
      explanation: 'Because x is cyclic in L = ½mv² − qB_z y v_x + qE_y y, Lagrange’s equation gives dp_x/dt = 0 while −qB_z y compensates changes in mv_x.',
    },
  },
  {
    id: 'lm-pendulums-coupled',
    chapterId: 'lagrangian-mechanics',
    title: 'Elastic Spring Pendulum & Coupled Double Pendulum',
    shortTitle: 'Coupled Pendulums',
    summary:
      'Explore parametric bounce-swing energy transfer in a 2-DOF elastic spring pendulum and RK4 energy-conserving chaos in a double pendulum.',
    dimension: '2D',
    learningObjectives: [
      'Formulate coupled Euler-Lagrange equations directly in polar (r, θ) and angular (θ₁, θ₂) coordinates without resolving tension forces.',
      'Observe Coriolis-like 2ṙθ̇ coupling in the spring pendulum and sensitive dependence alongside E = T + U conservation in the double pendulum.',
    ],
    relatedTopics: [
      'Lagrange\'s equations of motion',
      'Applications to pendulums and coupled systems',
      'Advantages of Lagrangian mechanics',
    ],
    keyEquationLatex:
      '\\begin{aligned} m\\ddot{r} &= mr\\dot{\\theta}^2 + mg\\cos\\theta - k(r - l_0) \\\\ L &= T(\\theta_1,\\theta_2,\\dot{\\theta}_1,\\dot{\\theta}_2) - U(\\theta_1,\\theta_2) \\end{aligned}',
    quickCheck: {
      prompt: 'When formulating the double pendulum with inextensible rods l₁ and l₂, how many generalized coordinates are needed?',
      options: ['Two coordinates (θ₁, θ₂)', 'Four Cartesian coordinates (x₁, y₁, x₂, y₂)', 'Six generalized coordinates', 'One radial coordinate r'],
      correctIndex: 0,
      explanation: 'Two masses in a plane start with 4 coordinates, and two rigid-rod holonomic constraints leave 4 − 2 = 2 independent generalized coordinates (θ₁, θ₂).',
    },
  },
  {
    id: 'sc-continuous-noether',
    chapterId: 'symmetry-conservation',
    title: 'Continuous Symmetries & Noether’s Theorem',
    shortTitle: 'Noether & Boosts',
    summary:
      'Compare Galilean boost quasi-symmetry (conserving Q = p t − m x via F = m x) with space-translation symmetry breaking in an origin-pinned trap.',
    dimension: '1D',
    learningObjectives: [
      'Verify δL = d(εF)/dt directly for a Galilean boost and confirm invariance of Q = pt − mx.',
      'Observe how turning on spring stiffness k > 0 breaks spatial translation symmetry and makes δL/ε = −kx nonzero.',
    ],
    relatedTopics: ['Symmetry in physical systems', 'Continuous transformations', "Noether's theorem"],
    keyEquationLatex:
      '\\begin{aligned} Q &= p\\xi - h\\tau - F \\\\ Q_{\\text{boost}} &= pt - mx = \\text{const} \\end{aligned}',
    quickCheck: {
      prompt: 'For a free particle undergoing a Galilean boost x′ = x + εt, what boundary term F makes δL = ε dF/dt?',
      options: ['F = m x', 'F = 0', 'F = ½ k x²', 'F = −E t'],
      correctIndex: 0,
      explanation: 'Expanding L(ẋ + ε) gives δL = m ẋ ε = ε d(m x)/dt, identifying F = m x.',
    },
  },
  {
    id: 'sc-spacetime-conservations',
    chapterId: 'symmetry-conservation',
    title: 'Spacetime Symmetries: Energy, Momentum & Rotation',
    shortTitle: 'Spacetime Symmetries',
    summary:
      'Test time-translation modulation k(t) against energy drift −∂L/∂t and contrast free, isotropic, and anisotropic traps in a two-body planar system.',
    dimension: '2D',
    learningObjectives: [
      'Verify dE/dt = −∂L/∂t when external spring stiffness varies with time.',
      'Distinguish isotropic traps (which break P but preserve L_z) from anisotropic traps (which break both P and L_z while preserving E).',
    ],
    relatedTopics: [
      'Time-translation symmetry',
      'Space-translation symmetry',
      'Rotational symmetry',
      'Conservation of energy',
      'Conservation of linear momentum',
      'Conservation of angular momentum',
    ],
    keyEquationLatex:
      '\\begin{aligned} \\frac{dh}{dt} &= -\\frac{\\partial L}{\\partial t} \\\\ \\mathbf{L} &= \\sum \\mathbf{r}_a\\times\\mathbf{p}_a \\end{aligned}',
    quickCheck: {
      prompt: 'Which symmetry survives when two interacting bodies sit in an origin-centered isotropic trap U_ext = ½k(r₁² + r₂²)?',
      options: [
        'Rotational and time-translation symmetries (conserving L_z and E while P oscillates)',
        'Space-translation symmetry (conserving P)',
        'Only space-translation symmetry',
        'No continuous symmetries remain',
      ],
      correctIndex: 0,
      explanation: 'An isotropic origin-centered trap singles out the origin (breaking P) yet stays invariant under rotations about O (conserving L_z) and time shifts (conserving E).',
    },
  },
  {
    id: 'sc-gauge-invariance',
    chapterId: 'symmetry-conservation',
    title: 'Gauge Transformations & Invariant Dynamics',
    shortTitle: 'Gauge Invariance',
    summary:
      'Mix electromagnetic potentials smoothly between Landau and symmetric gauges (χ = ½γB_z x y − Δφ t) or add d(½cx²)/dt to verify identical trajectories r(t).',
    dimension: '2D',
    learningObjectives: [
      'See canonical momentum p′ and Lagrangian L′ shift smoothly with gauge parameter γ while physical orbit r(t) stays frozen.',
      'Confirm the exact gauge shift identity L′ − L = q dχ/dt numerically along cycloidal orbits.',
    ],
    relatedTopics: ['Gauge transformations', 'Symmetry in physical systems'],
    keyEquationLatex:
      '\\begin{aligned} \\mathbf{A}\' &= \\mathbf{A} + \\nabla\\chi, \\quad \\phi\' = \\phi - \\partial_t\\chi \\\\ L\' &= L + q\\frac{d\\chi}{dt} \\end{aligned}',
    quickCheck: {
      prompt: 'When switching from Landau gauge to symmetric gauge in uniform B_z, what happens to the particle’s physical trajectory r(t)?',
      options: [
        'It remains strictly unchanged because E, B, and the Lorentz force are gauge-invariant',
        'Its cyclotron radius doubles',
        'It drifts perpendicular to E×B',
        'Its kinetic speed v(t) changes sign',
      ],
      correctIndex: 0,
      explanation: 'Gauge transformations re-parameterize potentials without changing electric/magnetic fields or Euler–Lagrange equations.',
    },
  },
  {
    id: 'sc-generalized-invariants',
    chapterId: 'symmetry-conservation',
    title: 'Generalized Conservation Laws: LRL Vector & Helical Screw',
    shortTitle: 'LRL & Helical',
    summary:
      'Observe the Laplace–Runge–Lenz vector A stay locked for 1/r orbits or precess under δ/r² perturbations, alongside conserved helical charge Q_helix = p_φ + α p_z.',
    dimension: '2D',
    learningObjectives: [
      'Connect closed non-precessing Kepler ellipses to hidden SO(4) symmetry conserving the LRL vector A.',
      'Verify that coupled helical symmetry conserves Q_helix = p_φ + α p_z even though p_φ and p_z individually vary.',
    ],
    relatedTopics: ['Generalized conservation laws', "Noether's theorem"],
    keyEquationLatex:
      '\\begin{aligned} \\mathbf{A} &= \\mathbf{p}\\times\\mathbf{L} - mk\\hat{\\mathbf{r}} \\\\ Q_{\\text{helix}} &= p_\\phi + \\alpha p_z \\end{aligned}',
    quickCheck: {
      prompt: 'For a bead moving in helical potential U(φ − z/α), why is Q_helix = p_φ + α p_z conserved while p_φ and p_z vary?',
      options: [
        'The combined screw shift (δφ = ε, δz = αε) leaves U invariant even though pure φ and z shifts do not',
        'Gravity cancels along the cylinder',
        'The cylinder radius R shrinks to zero',
        'Helical motion forbids kinetic energy changes',
      ],
      correctIndex: 0,
      explanation: 'Under the coupled generator ξ_φ = 1, ξ_z = α, the phase φ − z/α is unchanged, giving conserved Noether charge p_φ + α p_z.',
    },
  },
  {
    id: 'hm-phase-portrait',
    chapterId: 'hamiltonian-mechanics',
    title: 'Phase Space, Separatrix & Legendre Duality Lab',
    shortTitle: 'Phase & Legendre',
    summary:
      'Compare harmonic ellipses, pendulum libration vs. rotation across the separatrix, and double-well homoclinic loops while verifying Legendre duality H + L = p q̇.',
    dimension: '2D',
    learningObjectives: [
      'Trace first-order Hamiltonian flow vectors (q̇, ṗ) tangent to constant-H contours across centers, saddles, and separatrices.',
      'Verify exact Legendre transformation identity H(q, p) + L(q, q̇) = p q̇ at every instant along the orbit.',
    ],
    relatedTopics: [
      'Hamiltonian formulation',
      'Legendre transformations',
      'Canonical momentum',
      'Hamiltonian function',
      "Hamilton's equations",
      'Phase space',
      'Phase trajectories',
    ],
    keyEquationLatex:
      '\\begin{aligned} H(q,p) &= p\\dot{q} - L(q,\\dot{q}) \\\\ \\dot{q} &= \\frac{\\partial H}{\\partial p}, \\quad \\dot{p} = -\\frac{\\partial H}{\\partial q} \\end{aligned}',
    quickCheck: {
      prompt: 'Across an autonomous Hamiltonian contour plot H(q, p) = E, how is the phase flow velocity vector (q̇, ṗ) oriented relative to level curves of H?',
      options: [
        'Strictly tangent to the constant-energy contour everywhere',
        'Strictly perpendicular pointing toward higher H',
        'Spiral inward toward fixed-point centers',
        'Constant in magnitude and direction everywhere',
      ],
      correctIndex: 0,
      explanation: 'Because ∇H · (q̇, ṗ) = (∂H/∂q)(∂H/∂p) + (∂H/∂p)(−∂H/∂q) = 0, the Hamiltonian flow is always orthogonal to ∇H and tangent to constant-H contours.',
    },
  },
  {
    id: 'hm-liouville-symplectic',
    chapterId: 'hamiltonian-mechanics',
    title: 'Liouville Theorem & Symplectic Verlet Flow Lab',
    shortTitle: 'Liouville & Verlet',
    summary:
      'Advect a multi-point cloud of initial conditions through phase space to watch symplectic Velocity-Verlet preserve area identically while explicit Euler artificially inflates energy and area.',
    dimension: '2D',
    learningObjectives: [
      'Verify Liouville’s theorem div(q̇, ṗ) = 0 as an initial phase patch stretches into filaments yet preserves exact area A(t) = A(0).',
      'Contrast symplectic Jacobian det(M) = 1 stability against non-symplectic Euler spiral blow-up at finite step Δt.',
    ],
    relatedTopics: ["Liouville's theorem", 'Symplectic structure'],
    keyEquationLatex:
      '\\begin{aligned} \\nabla\\cdot\\dot{\\mathbf{z}} &= \\frac{\\partial^2 H}{\\partial q\\partial p} - \\frac{\\partial^2 H}{\\partial p\\partial q} = 0 \\\\ M^T J M &= J \\implies \\det(M) = 1 \\end{aligned}',
    quickCheck: {
      prompt: 'Why does a symplectic integrator preserve long-term orbital stability far better than explicit Euler integration?',
      options: [
        'Each discrete step is a canonical map preserving the symplectic 2-form dp ∧ dq and exact phase area',
        'Symplectic steps enforce Δt = 0 automatically',
        'Explicit Euler sets gravitational acceleration to zero',
        'Symplectic integrators add artificial friction to damp errors',
      ],
      correctIndex: 0,
      explanation: 'Velocity-Verlet composes shear maps whose Jacobian satisfies MᵀJM = J (det M = 1), preventing artificial secular growth of phase area or energy.',
    },
  },
  {
    id: 'hm-canonical-action-angle',
    chapterId: 'hamiltonian-mechanics',
    title: 'Canonical Transforms & Action-Angle Invariant Tori',
    shortTitle: 'Action-Angle',
    summary:
      'Verify area-preserving canonical shear maps (Q = q, P = p − αq) and map anharmonic phase loops onto uniform-speed action-angle circles where I = (1/2π)∮p dq and θ̇ = ω(I).',
    dimension: '2D',
    learningObjectives: [
      'Observe a canonical transformation preserve enclosed phase loop area ∮ P dQ = ∮ p dq with fundamental bracket {Q, P} = 1.',
      'Compare amplitude-independent SHO frequency against nonlinear hardening ω(I) growth in a quartic anharmonic oscillator.',
    ],
    relatedTopics: [
      'Canonical transformations',
      'Generating functions',
      'Action-angle variables',
      'Integrable systems',
    ],
    keyEquationLatex:
      '\\begin{aligned} I &= \\frac{1}{2\\pi}\\oint p\\,dq \\\\ \\omega(I) &= \\frac{\\partial H}{\\partial I}, \\; \\{Q, P\\} = 1 \\end{aligned}',
    quickCheck: {
      prompt: 'In an integrable 1-DOF system written in action-angle variables (θ, I) where H = H(I) alone, how does angle θ(t) evolve?',
      options: [
        'Linearly in time at constant frequency θ̇ = ∂H/∂I = ω(I)',
        'Sinusoidally with frequency varying inside each cycle',
        'Exponentially toward a saddle point',
        'Action I oscillates while θ stays fixed',
      ],
      correctIndex: 0,
      explanation: 'Since I is constant (İ = −∂H/∂θ = 0), θ̇ = ∂H/∂I depends only on the conserved value of I, making angle progression strictly linear.',
    },
  },
  {
    id: 'hm-hamilton-jacobi-poisson',
    chapterId: 'hamiltonian-mechanics',
    title: 'Hamilton–Jacobi Wavefronts & Poisson Brackets Lab',
    shortTitle: 'HJ & Poisson',
    summary:
      'Inspect moving constant-S action wavefronts orthogonal to trajectories alongside characteristic function W = S + Et, or test Poisson bracket invariants {Lz, H} in 2D oscillators.',
    dimension: '2D',
    learningObjectives: [
      'Connect constant-S wavefront evolution S(q, t) = W(q) − Et to classical trajectories traveling along p = ∇S.',
      'Confirm numerically that Poisson bracket {Lz, H} = (kx − ky)xy vanishes for isotropic symmetry and predicts dLz/dt when anisotropic.',
    ],
    relatedTopics: [
      'Hamilton-Jacobi theory',
      "Hamilton's principal function",
      "Hamilton's characteristic function",
      'Poisson brackets',
      'Fundamental Poisson bracket relations',
      'Applications of Hamiltonian mechanics',
    ],
    keyEquationLatex:
      '\\begin{aligned} S(q,t) &= W(q) - E t \\\\ \\{L_z, H\\} &= (k_x - k_y)\\,x y \\end{aligned}',
    quickCheck: {
      prompt: 'When does the 2D oscillator angular momentum Lz satisfy {Lz, H} = 0 identically along every orbit?',
      options: [
        'Only when the oscillator is isotropic (kx = ky)',
        'Whenever kx ≠ ky',
        'Only when the orbit passes through the origin',
        'Never, because Lz depends on velocities',
      ],
      correctIndex: 0,
      explanation: 'From {Lz, H} = (kx − ky)xy, rotational symmetry requires kx = ky so H depends only on x² + y² and {Lz, H} vanishes everywhere.',
    },
  },
  {
    id: 'pt-regular-secular',
    chapterId: 'perturbation-theory',
    title: 'Regular Perturbation & Secular Drift',
    shortTitle: 'Regular & Secular',
    summary:
      'Compare exact Duffing numerical dynamics against 0th-order x₀ and naive 1st-order x₀ + εx₁ series to watch secular t sin(ω₀t) terms grow past breakdown time t_break.',
    dimension: '1D',
    learningObjectives: [
      'Observe how a bounded conservative anharmonic orbit triggers unbounded secular growth in fixed-frequency Taylor series.',
      'Estimate breakdown time t_break = 8ω₀/(3|ε|A²) cleanly from the secular coefficient.',
    ],
    relatedTopics: [
      'Introduction to perturbation methods',
      'Small parameters',
      'Regular perturbation theory',
      'First-order perturbation',
      'Higher-order perturbation',
      'Secular terms',
    ],
    keyEquationLatex:
      '\\begin{aligned} x_1(t) &= -\\frac{3A^3}{8\\omega_0} t\\sin(\\omega_0 t) \\\\ &\\quad + \\frac{A^3}{32\\omega_0^2}\\big(\\cos 3\\omega_0 t \\\\ &\\qquad\\qquad - \\cos\\omega_0 t\\big) \\end{aligned}',
    quickCheck: {
      prompt: 'Why does x_reg(t) = x₀ + εx₁ blow up linearly even though exact Duffing motion stays strictly bounded?',
      options: [
        'Resonant cos(ω₀t) forcing inside −x₀³ drives secular amplitude growth ∝ ε t sin(ω₀t)',
        'Because RK4 adds artificial energy every cycle',
        'Because ω₀ vanishes at t_break',
        'Because A cannot exceed 1 m',
      ],
      correctIndex: 0,
      explanation: 'Expanding a frequency-shifted cosine in fixed ω₀ creates a spurious linear-in-t term that grows without bound.',
    },
  },
  {
    id: 'pt-lindstedt-multiscale',
    chapterId: 'perturbation-theory',
    title: 'Lindstedt–Poincaré & Multiple Scales',
    shortTitle: 'Lindstedt & Scales',
    summary:
      'Eliminate secular drift on conservative Duffing orbits via strained time τ = ω(ε)t, or track transient self-excited Van der Pol trajectories inside two-timing slow envelopes.',
    dimension: '2D',
    learningObjectives: [
      'Verify that Lindstedt strained frequency ω = ω₀ + εω₁ + ε²ω₂ removes phase drift across many cycles.',
      'Explore slow envelope relaxation dA/dT₁ = ½A(1 − A²/4) onto the r = 2 Van der Pol limit cycle.',
    ],
    relatedTopics: [
      'Lindstedt-Poincaré method',
      'Multiple-scale analysis',
      'Averaging methods',
    ],
    keyEquationLatex:
      '\\begin{aligned} \\omega &= \\omega_0 + \\tfrac{3\\varepsilon A^2}{8\\omega_0} - \\tfrac{21\\varepsilon^2 A^4}{256\\omega_0^3} \\\\ A(t) &= \\frac{2}{\\sqrt{1 + (4/A_0^2 - 1)e^{-\\varepsilon t}}} \\end{aligned}',
    quickCheck: {
      prompt: 'What universal limit-cycle radius does the Van der Pol amplitude A(εt) approach regardless of initial A₀ > 0?',
      options: ['A* = 2', 'A* = 1', 'A* = 4', 'A* = 0'],
      correctIndex: 0,
      explanation: 'At A* = 2 the linear anti-damping gain matches cubic saturation per cycle, giving dA/dT₁ = 0.',
    },
  },
  {
    id: 'pt-canonical-adiabatic',
    chapterId: 'perturbation-theory',
    title: 'Canonical PT & Adiabatic Invariants',
    shortTitle: 'Canonical & Adiabatic',
    summary:
      'Measure adiabatic invariance I = E/ω across slow vs. abrupt frequency ramps, or verify how a canonical generating function S₁ flattens bare action ripples.',
    dimension: '2D',
    learningObjectives: [
      'Contrast slow adiabatic ramps (ε_ad ≪ 1, constant I) with sudden jumps where I changes.',
      'See how J′ = J − ε ∂S₁/∂θ removes θ-dependent oscillations from the bare harmonic action.',
    ],
    relatedTopics: [
      'Canonical perturbation theory',
      'Adiabatic invariants',
    ],
    keyEquationLatex:
      '\\begin{aligned} I(t) &= \\frac{E(t)}{\\omega(t)} \\approx \\text{const} \\\\ J\' &= J - \\varepsilon\\frac{\\partial S_1}{\\partial \\theta} \\\\ K_1(J\') &= \\langle H_1 \\rangle_\\theta \\end{aligned}',
    quickCheck: {
      prompt: 'When an oscillator frequency is slowly doubled (ω₂ = 2ω₁), how does its energy E₂ compare to E₁?',
      options: ['E₂ = 2 E₁ (action I = E/ω stays fixed)', 'E₂ = E₁', 'E₂ = ½ E₁', 'E₂ = 4 E₁'],
      correctIndex: 0,
      explanation: 'Slow ramps preserve I = E/ω, forcing E to scale directly in proportion to ω.',
    },
  },
  {
    id: 'pt-nonlinear-resonance',
    chapterId: 'perturbation-theory',
    title: 'Nonlinear Duffing Resonance & Hysteresis',
    shortTitle: 'Nonlinear Resonance',
    summary:
      'Trace bent frequency-response curves A(Ω) with stable/unstable overhang branches, backbone tuning, and upward vs. downward jump hysteresis.',
    dimension: '2D',
    learningObjectives: [
      'Visualize how cubic nonlinearity bends resonance along Ω_bb(A) = √(ω₀² + ¾εA²).',
      'Test bistability by switching between upper and lower initial seed states inside the 3-root fold.',
    ],
    relatedTopics: [
      'Resonance and nonlinear response',
      'Secular terms',
      'Multiple-scale analysis',
    ],
    keyEquationLatex:
      '\\begin{aligned} &\\big[(\\omega_0^2 - \\Omega^2 + \\tfrac{3}{4}\\varepsilon A^2)^2 \\\\ &\\quad + (\\gamma\\Omega)^2\\big] A^2 = F_0^2 \\\\ &\\Omega_{\\text{bb}} = \\sqrt{\\omega_0^2 + \\tfrac{3}{4}\\varepsilon A^2} \\end{aligned}',
    quickCheck: {
      prompt: 'For a hardening spring (ε > 0), which direction does the Duffing resonance peak bend?',
      options: [
        'Toward higher frequencies (Ω > ω₀)',
        'Toward lower frequencies (Ω < ω₀)',
        'Remains strictly vertical at Ω = ω₀',
        'Splits symmetrically to both 0 and 2ω₀',
      ],
      correctIndex: 0,
      explanation: 'A hardening spring stiffens at large amplitude, raising its effective resonant frequency along Ω_bb > ω₀.',
    },
  },
  {
    id: 'nd-phase-stability',
    chapterId: 'nonlinear-dynamics-chaos',
    title: 'Phase Portraits, Jacobians & Limit Cycles',
    shortTitle: 'Phase & Limit Cycles',
    summary:
      'Explore 2D nonlinear phase portraits, nullcline intersections, trace-determinant Jacobian classification, double-well separatrices, and Van der Pol limit cycles.',
    dimension: '2D',
    learningObjectives: [
      'Inspect how vector fields and nullclines organize global phase trajectories.',
      'Observe how negative vs. positive nonlinearity μ turns the origin into a spiral source feeding a robust limit cycle.',
    ],
    relatedTopics: [
      'Linearization and Jacobian matrix',
      'Phase portraits',
      'Limit cycles',
    ],
    keyEquationLatex:
      '\\begin{aligned} \\dot{x} &= v \\\\ \\dot{v} &= \\mu(1 - x^2)v - x \\\\ \\lambda &= \\tfrac{1}{2}(\\tau \\pm \\sqrt{\\tau^2 - 4\\Delta}) \\end{aligned}',
    quickCheck: {
      prompt: 'In the Van der Pol oscillator with μ > 0, what happens to trajectories started very close to the origin (0, 0)?',
      options: [
        'They spiral outward onto the attracting limit cycle of amplitude ~2',
        'They collapse directly into (0, 0)',
        'They escape monotonically to infinity',
        'They oscillate with fixed small initial radius forever',
      ],
      correctIndex: 0,
      explanation: 'At μ > 0, tr(J) = μ > 0 makes the origin an unstable spiral, pumping amplitude up until cubic damping saturates at the limit cycle.',
    },
  },
  {
    id: 'nd-bifurcations',
    chapterId: 'nonlinear-dynamics-chaos',
    title: 'Saddle-Node, Pitchfork & Hopf Bifurcations',
    shortTitle: 'Bifurcation Trees',
    summary:
      'Sweep the control parameter r across critical thresholds to trigger equilibrium annihilation, pitchfork symmetry breaking, and Hopf limit-cycle birth.',
    dimension: '2D',
    learningObjectives: [
      'Distinguish fold creation/annihilation (saddle-node) from mirror symmetry breaking (pitchfork).',
      'Observe continuous amplitude growth ρ* = √r following a supercritical Hopf transition.',
    ],
    relatedTopics: [
      'Bifurcations',
      'Saddle-node bifurcation',
      'Pitchfork bifurcation',
      'Hopf bifurcation',
    ],
    keyEquationLatex:
      '\\begin{aligned} \\dot{x} &= r - x^2 \\quad (\\text{Saddle}) \\\\ \\dot{x} &= rx - x^3 \\quad (\\text{Pitchfork}) \\\\ \\dot{\\rho} &= r\\rho - \\rho^3 \\quad (\\text{Hopf}) \\end{aligned}',
    quickCheck: {
      prompt: 'For the supercritical pitchfork dx/dt = rx - x³ at r > 0, what are the stable equilibrium points?',
      options: [
        'Two symmetric branches x* = ±√r',
        'Only the origin x* = 0',
        'No real equilibrium points exist',
        'A periodic orbit of radius r',
      ],
      correctIndex: 0,
      explanation: 'At r > 0, x*=0 turns unstable (λ = r > 0) while the twin branches x* = ±√r satisfy λ = -2r < 0.',
    },
  },
  {
    id: 'nd-maps-chaos-lorenz',
    chapterId: 'nonlinear-dynamics-chaos',
    title: 'Lorenz Chaos, Logistic Map & Lyapunov Growth',
    shortTitle: 'Lorenz & Logistic Map',
    summary:
      'Measure sensitive dependence and finite-time Lyapunov exponents on the Lorenz strange attractor, or trace Feigenbaum period doubling in the logistic cobweb map.',
    dimension: '2D/3D',
    learningObjectives: [
      'Visualize twin Lorenz trajectories diverging exponentially across butterfly lobes above ρ > 24.74.',
      'Connect Feigenbaum period doublings in the logistic map to sign flips of the 1D Lyapunov exponent λ(r).',
    ],
    relatedTopics: [
      'Strange attractors',
      'Sensitive dependence on initial conditions',
      'Lyapunov exponents',
      'Logistic map',
    ],
    keyEquationLatex:
      '\\begin{aligned} x_{n+1} &= r x_n (1 - x_n) \\\\ \\lambda_1 &= \\lim_{t\\to\\infty}\\frac{1}{t}\\ln\\frac{\\|\\delta(t)\\|}{\\delta_0} \\\\ \\delta_{\\text{F}} &\\approx 4.6692 \\end{aligned}',
    quickCheck: {
      prompt: 'What does a positive Lyapunov exponent λ₁ > 0 signify for nearby trajectories on a bounded attractor?',
      options: [
        'Exponential divergence of nearby orbits (deterministic chaos)',
        'Exponential convergence onto a periodic orbit',
        'Strict phase-space volume expansion to infinity',
        'Exact time-periodicity',
      ],
      correctIndex: 0,
      explanation: 'Positive λ₁ means initial separation δ₀ multiplies as δ₀ exp(λ₁t), erasing predictability beyond horizon t_p.',
    },
  },
  {
    id: 'nd-pendulum-kam',
    chapterId: 'nonlinear-dynamics-chaos',
    title: 'Driven Pendulum, Double Pendulum & KAM Tori',
    shortTitle: 'Pendulums & KAM Chaos',
    summary:
      'Compare dissipative stroboscopic Poincaré chaos in the driven pendulum, energy-conserving twin double-pendulum divergence, and Chirikov standard-map KAM breakup.',
    dimension: '2D/3D',
    learningObjectives: [
      'Identify periodic vs. chaotic transitions on stroboscopic Poincaré maps.',
      'Observe how surviving golden KAM curves block global momentum diffusion until K crosses Kc ≈ 0.9716.',
    ],
    relatedTopics: [
      'Poincaré maps',
      'Driven damped pendulum',
      'Double pendulum',
      'Hamiltonian chaos',
      'KAM theory',
    ],
    keyEquationLatex:
      '\\begin{aligned} \\ddot{\\theta} &+ \\gamma\\dot{\\theta} + \\sin\\theta = F\\cos(\\Omega t) \\\\ p_{n+1} &= p_n + K\\sin\\theta_n \\\\ \\theta_{n+1} &= \\theta_n + p_{n+1} \\pmod{2\\pi} \\end{aligned}',
    quickCheck: {
      prompt: 'Why does the Chirikov standard map exhibit mixed regular curves and chaotic seas instead of collapsing onto a point attractor?',
      options: [
        'Its Jacobian determinant is 1 everywhere, preserving phase-space area (Liouville’s theorem)',
        'Its forcing amplitude F is always zero',
        'It has negative trace everywhere',
        'It violates uniqueness of trajectories',
      ],
      correctIndex: 0,
      explanation: 'Area preservation forbids attracting fixed points or strange attractors, leaving invariant KAM curves beside chaotic webs.',
    },
  },
  {
    id: 'cm-kinematics-strain',
    chapterId: 'continuum-mechanics',
    title: 'Kinematics, Deformation Gradient & Strain',
    shortTitle: 'Deformation & Strain',
    summary:
      'Manipulate axial stretches and shear γ to visualize deformation mapping x = F X, Jacobian area change det(F), and finite Green–Lagrange vs. linear Cauchy strain.',
    dimension: '2D',
    learningObjectives: [
      'See how deformation gradient F maps material fibers dx = F dX and scales volume by J = det(F).',
      'Compare quadratic finite Green–Lagrange strain E against infinitesimal Cauchy strain ε under simple shear.',
    ],
    relatedTopics: [
      'Material and spatial descriptions',
      'Deformation gradient',
      'Strain tensors',
    ],
    keyEquationLatex:
      '\\begin{aligned} \\mathbf{F} &= \\mathbf{I} + \\nabla_X\\mathbf{u},\\quad J = \\det\\mathbf{F} \\\\ \\mathbf{E} &= \\tfrac{1}{2}(\\mathbf{F}^T\\mathbf{F} - \\mathbf{I}) \\\\ \\boldsymbol{\\varepsilon} &= \\tfrac{1}{2}(\\nabla\\mathbf{u} + \\nabla\\mathbf{u}^T) \\end{aligned}',
    quickCheck: {
      prompt: 'Under simple shear (x = X + γY, y = Y), what happens to the local area Jacobian J = det(F)?',
      options: [
        'J stays exactly equal to 1 (area-preserving)',
        'J grows linearly with γ',
        'J shrinks to zero as γ approaches 1',
        'J turns negative for positive γ',
      ],
      correctIndex: 0,
      explanation: 'The upper-triangular matrix [[1, γ], [0, 1]] has determinant 1 regardless of shear γ.',
    },
  },
  {
    id: 'cm-cauchy-stress-elastic',
    chapterId: 'continuum-mechanics',
    title: 'Cauchy Stress, Traction & Elastic Continua',
    shortTitle: 'Cauchy Stress & Elasticity',
    summary:
      'Rotate an internal cut plane through a stressed solid to inspect Cauchy traction t = σ·n̂, normal/shear components, Mohr’s circle, and Lamé elastic moduli.',
    dimension: '2D',
    learningObjectives: [
      'Decompose Cauchy traction t(n̂) into normal σ_n and tangential shear τ_n as plane orientation α rotates.',
      'Locate principal stresses σ₁, σ₂ where shear vanishes on Mohr’s circle and evaluate Lamé parameters.',
    ],
    relatedTopics: [
      'Stress tensors',
      'Cauchy stress theorem',
      'Constitutive relations',
      'Elastic continua',
    ],
    keyEquationLatex:
      '\\begin{aligned} \\mathbf{t}(\\hat{\\mathbf{n}}) &= \\boldsymbol{\\sigma}\\cdot\\hat{\\mathbf{n}} \\\\ \\boldsymbol{\\sigma} &= \\lambda(\\text{tr}\\,\\boldsymbol{\\varepsilon})\\mathbf{I} + 2\\mu\\boldsymbol{\\varepsilon} \\\\ G &= \\frac{E}{2(1+\\nu)} \\end{aligned}',
    quickCheck: {
      prompt: 'On Mohr’s stress circle, what geometric feature locates the principal stresses σ₁ and σ₂?',
      options: [
        'Where the circle intersects the horizontal shear-free axis (τ = 0)',
        'The highest vertical peak of the circle',
        'The origin (0, 0)',
        'Only when τ_xy equals σ_xx',
      ],
      correctIndex: 0,
      explanation: 'Principal planes have zero shear stress, corresponding to the horizontal-axis intercepts σ₁, σ₂.',
    },
  },
  {
    id: 'cm-euler-bernoulli-vortex',
    chapterId: 'continuum-mechanics',
    title: 'Continuity, Bernoulli & Vortex Circulation',
    shortTitle: 'Euler, Bernoulli & Vortex',
    summary:
      'Explore inviscid mass continuity and Bernoulli pressure drop through a Venturi throat, or inspect solid-body core vorticity and irrotational circulation in a Rankine vortex.',
    dimension: '2D',
    learningObjectives: [
      'Verify that Venturi constriction accelerates flow via A₁v₁ = A₂v₂ and trades static pressure p for dynamic head ½ρv².',
      'Contrast uniform core vorticity inside a Rankine vortex with its irrotational 1/r outer velocity profile.',
    ],
    relatedTopics: [
      'Continuity equation',
      'Euler equations',
      "Bernoulli's theorem",
      'Vorticity and circulation',
    ],
    keyEquationLatex:
      '\\begin{aligned} A_1 v_1 &= A_2 v_2 \\\\ p + \\tfrac{1}{2}\\rho v^2 &= \\text{const} \\\\ \\Gamma &= \\oint \\mathbf{v}\\cdot d\\mathbf{l} = \\pi R^2 \\omega_z \\end{aligned}',
    quickCheck: {
      prompt: 'When steady water enters a smooth Venturi throat of one-half the inlet area, how does its speed change?',
      options: [
        'It doubles (v₂ = 2v₁)',
        'It halves (v₂ = v₁ / 2)',
        'It quadruples (v₂ = 4v₁)',
        'It stays unchanged',
      ],
      correctIndex: 0,
      explanation: 'Incompressible continuity A₁v₁ = A₂v₂ gives v₂ = (A₁/A₂)v₁ = 2v₁.',
    },
  },
  {
    id: 'cm-navier-stokes-waves',
    chapterId: 'continuum-mechanics',
    title: 'Navier-Stokes Flow & Continuum Waves',
    shortTitle: 'Navier-Stokes & Waves',
    summary:
      'Simulate exact viscous Couette–Poiseuille channel velocity and wall shear stress profiles, or compare faster longitudinal P-waves against transverse shear S-waves.',
    dimension: '2D',
    learningObjectives: [
      'Tune pressure gradient, upper plate speed, and viscosity μ to transition between Poiseuille parabolas and Couette shear.',
      'See why longitudinal compressional P-waves travel faster than transverse S-waves in elastic solids.',
    ],
    relatedTopics: [
      'Navier-Stokes equations',
      'Viscous fluid flow',
      'Boundary conditions',
      'Waves in continuous media',
    ],
    keyEquationLatex:
      '\\begin{aligned} \\rho\\frac{D\\mathbf{v}}{Dt} &= -\\nabla p + \\mu\\nabla^2\\mathbf{v} \\\\ c_P &= \\sqrt{\\frac{\\lambda+2\\mu}{\\rho}} \\\\ c_S &= \\sqrt{\\frac{\\mu}{\\rho}} \\end{aligned}',
    quickCheck: {
      prompt: 'For pure pressure-driven Poiseuille flow between stationary plates, where does fluid velocity peak?',
      options: [
        'At the channel centerline y = 0',
        'Right against the stationary walls y = ±h',
        'At y = ±h/2 only',
        'Velocity is strictly uniform across y',
      ],
      correctIndex: 0,
      explanation: 'No-slip boundaries hold speed at zero on both walls, maximizing parabolic u(y) = u_max(1 − y²/h²) at the midpoint y = 0.',
    },
  },
  {
    id: 'sr-lorentz-minkowski',
    chapterId: 'special-relativity',
    title: 'Lorentz Boosts & Minkowski Spacetime',
    shortTitle: 'Lorentz & Minkowski',
    summary:
      'Tilt boosted (x\', ct\') axes symmetrically toward the light cone to visualize Lorentz transformations, invariant hyperbolas, and the relativity of simultaneity.',
    dimension: '2D',
    learningObjectives: [
      'See how Lorentz boosts skew space and time axes symmetrically while leaving x = ±ct light cones invariant.',
      'Track boosted event coordinates along constant invariant-interval hyperbolas s² = (ct)² − x².',
    ],
    relatedTopics: [
      'Galilean transformations',
      'Principle of relativity',
      'Lorentz transformations',
      'Relativity of simultaneity',
    ],
    keyEquationLatex:
      '\\begin{aligned} x\' &= \\gamma(x - \\beta ct) \\\\ ct\' &= \\gamma(ct - \\beta x) \\\\ s^2 &= (ct)^2 - x^2 \\end{aligned}',
    quickCheck: {
      prompt: 'Along the invariant Minkowski light cone (x = ct), what is the spacetime interval s²?',
      options: [
        'Zero (s² = 0) in every inertial frame',
        'Strictly positive and equal to (ct)²',
        'Negative and equal to −x²',
        'Dependent on boost speed β',
      ],
      correctIndex: 0,
      explanation: 'Every inertial observer measures light speed c, so (ct)² − x² = 0 remains exact in all frames.',
    },
  },
  {
    id: 'sr-dilation-contraction',
    chapterId: 'special-relativity',
    title: 'Time Dilation & Length Contraction',
    shortTitle: 'Dilation & Contraction',
    summary:
      'Compare a stationary vertical light clock against a moving diagonal light clock and watch moving rods contract to L = L₀/γ.',
    dimension: '2D',
    learningObjectives: [
      'Trace why constant light speed c lengthens the photon zigzag path and forces moving clocks to tick slowly (Δt = γΔτ).',
      'Measure how longitudinal lengths shrink by 1/γ relative to rest length L₀ as β → 1.',
    ],
    relatedTopics: [
      'Time dilation',
      'Length contraction',
    ],
    keyEquationLatex:
      '\\begin{aligned} \\Delta t &= \\gamma\\Delta\\tau_0 \\\\ L &= \\frac{L_0}{\\gamma} = L_0\\sqrt{1-\\beta^2} \\end{aligned}',
    quickCheck: {
      prompt: 'At β = 0.6 (γ = 1.25), how does a moving spaceship\'s measured length compare to its rest length L₀?',
      options: [
        '0.80 L₀',
        '1.25 L₀',
        '0.60 L₀',
        '0.64 L₀',
      ],
      correctIndex: 0,
      explanation: 'L = L₀/γ = L₀/1.25 = 0.80 L₀.',
    },
  },
  {
    id: 'sr-velocity-momentum',
    chapterId: 'special-relativity',
    title: 'Relativistic Velocity Addition & Momentum',
    shortTitle: 'Velocity & Momentum',
    summary:
      'Contrast Einstein velocity composition against linear Galilean addition and inspect how p = γm₀v diverges steeply near the c barrier.',
    dimension: '2D',
    learningObjectives: [
      'Confirm that relativistic velocity composition asymptotically caps total speed below c for any subluminal inputs.',
      'Compare linear classical momentum mv with relativistic four-momentum spatial component γm₀v.',
    ],
    relatedTopics: [
      'Limitations of Galilean mechanics',
      'Relativistic velocity addition',
      'Relativistic momentum',
    ],
    keyEquationLatex:
      '\\begin{aligned} u &= \\frac{u\' + v}{1 + v u\'/c^2} \\\\ \\mathbf{p} &= \\gamma m_0 \\mathbf{v} \\end{aligned}',
    quickCheck: {
      prompt: 'If both frame boost v = 0.5c and probe velocity u\' = 0.5c point forward, what is u/c?',
      options: [
        '0.80c',
        '1.00c',
        '0.90c',
        '0.75c',
      ],
      correctIndex: 0,
      explanation: '(0.5 + 0.5)/(1 + 0.25) = 1.0/1.25 = 0.80c.',
    },
  },
  {
    id: 'sr-energy-dynamics',
    chapterId: 'special-relativity',
    title: 'Energy-Momentum Shell & Particle Dynamics',
    shortTitle: 'Energy & Dynamics',
    summary:
      'Inspect the invariant dispersion hyperbola E² = (pc)² + (m₀c²)², compare relativistic vs. Newtonian kinetic energy, and watch constant-force hyperbolic motion.',
    dimension: '2D',
    learningObjectives: [
      'Visualize rest energy m₀c², momentum pc, and total energy E as sides of an invariant Lorentz right triangle.',
      'Verify Newtonian ½m₀v² convergence at low β and sub-luminal hyperbolic v(t) under constant force F = dp/dt.',
    ],
    relatedTopics: [
      'Relativistic energy',
      'Energy-momentum relation',
      'Newtonian limit of relativistic mechanics',
      'Relativistic particle dynamics',
    ],
    keyEquationLatex:
      '\\begin{aligned} E &= \\gamma m_0 c^2 \\\\ E^2 &= (pc)^2 + (m_0 c^2)^2 \\\\ F_\\parallel &= \\gamma^3 m_0 a_\\parallel \\end{aligned}',
    quickCheck: {
      prompt: 'A constant 1D force F accelerates a particle from rest. What does its velocity v(t) approach as t grows large?',
      options: [
        'It approaches c asymptotically along a hyperbolic trajectory without crossing c',
        'It increases linearly forever past c',
        'It hits a steady speed of 0.5c',
        'Acceleration stays constant at F/m₀',
      ],
      correctIndex: 0,
      explanation: 'p = Ft grows linearly while v = p/√(m₀² + (p/c)²) approaches c asymptotically.',
    },
  },
  {
    id: 'sm-phase-liouville',
    chapterId: 'statistical-mechanics',
    title: 'Phase-Space Density & Liouville Flow',
    shortTitle: 'Liouville Flow',
    summary:
      'Advect a multi-point cloud of initial states through anharmonic phase space to see filamentation occur without compressing or expanding enclosed phase area A(t).',
    dimension: '2D',
    learningObjectives: [
      'Verify div(q̇, ṗ) = 0 and symplectic area conservation A(t) = A(0) across nonlinear shearing.',
      'Observe how coarse filamentation visually spreads across phase space without altering fine density ρ.',
    ],
    relatedTopics: [
      'Phase-space distributions',
      'Liouville equation',
      'Statistical interpretation of classical mechanics',
    ],
    keyEquationLatex:
      '\\begin{aligned} \\frac{\\partial\\rho}{\\partial t} + \\{\\rho, H\\} &= 0 \\\\ A(t) &= \\oint p\\,dq = A(0) \\end{aligned}',
    quickCheck: {
      prompt: 'When an anharmonic phase-space droplet stretches into long swirling filaments, what happens to its exact enclosed phase area A(t)?',
      options: [
        'It stays strictly equal to A(0) by Liouville’s theorem',
        'It shrinks exponentially to zero',
        'It grows quadratically with time',
        'It doubles on every oscillation cycle',
      ],
      correctIndex: 0,
      explanation: 'Hamiltonian flow is divergence-free, preserving fine-grained phase-space area identically.',
    },
  },
  {
    id: 'sm-ensembles-partition',
    chapterId: 'statistical-mechanics',
    title: 'Statistical Ensembles & Partition Explorer',
    shortTitle: 'Ensembles & Z',
    summary:
      'Compare microcanonical binomial counting (NVE), canonical Boltzmann level ladders (NVT), and grand canonical open orbital occupancy (μVT) side by side.',
    dimension: '2D',
    learningObjectives: [
      'Contrast sharp microcanonical binomial multiplicity Ω(N, n_L) against Boltzmann level weights.',
      'Connect canonical energy variance and partition derivatives directly to entropy and heat capacity C_V.',
    ],
    relatedTopics: [
      'Statistical ensembles',
      'Microcanonical ensemble',
      'Canonical ensemble',
      'Grand canonical ensemble',
      'Partition function',
    ],
    keyEquationLatex:
      '\\begin{aligned} Z &= \\sum_n e^{-\\beta E_n}, \\quad F = -k_B T\\ln Z \\\\ \\langle N\\rangle &= k_B T\\frac{\\partial\\ln\\mathcal{Z}}{\\partial\\mu} \\end{aligned}',
    quickCheck: {
      prompt: 'Raising temperature T in the canonical ensemble while holding level spacing ΔE fixed causes high-energy populations and partition function Z to:',
      options: [
        'Increase smoothly as thermal factor exp(−ΔE / k_B T) approaches 1',
        'Collapse to zero at high T',
        'Stay frozen at ground state P₀ = 1',
        'Become negative',
      ],
      correctIndex: 0,
      explanation: 'Higher T lowers β = 1/(k_B T), boosting Boltzmann weights across excited levels and raising Z.',
    },
  },
  {
    id: 'sm-equipartition-maxwell',
    chapterId: 'statistical-mechanics',
    title: 'Equipartition & Maxwell-Boltzmann Lab',
    shortTitle: 'Maxwell-Boltzmann',
    summary:
      'Vary gas temperature T, molar mass M, and active quadratic degrees of freedom f to explore speed curve skewness v_p < ⟨v⟩ < v_rms and heat capacity C_V = (f/2)R.',
    dimension: '2D',
    learningObjectives: [
      'Verify why spherical phase-shell weighting shifts most probable speed v_p upward from zero.',
      'Track how monatomic (f=3), rigid diatomic (f=5), and vibrating diatomic (f=7) modes store thermal energy.',
    ],
    relatedTopics: [
      'Equipartition theorem',
      'Maxwell-Boltzmann distribution',
    ],
    keyEquationLatex:
      '\\begin{aligned} v_p &= \\sqrt{\\frac{2RT}{M}} < \\langle v\\rangle < v_{\\text{rms}} = \\sqrt{\\frac{3RT}{M}} \\\\ C_V &= \\frac{f}{2}R \\end{aligned}',
    quickCheck: {
      prompt: 'If absolute temperature T of an ideal gas is quadrupled (T → 4T), how does its root-mean-square speed v_rms change?',
      options: [
        'Doubles (2 × v_rms)',
        'Quadruples (4 × v_rms)',
        'Halves (0.5 × v_rms)',
        'Increases by √2',
      ],
      correctIndex: 0,
      explanation: 'Because v_rms = √(3RT/M) scales with √T, quadrupling T doubles molecular speeds.',
    },
  },
  {
    id: 'sm-ergodic-entropy',
    chapterId: 'statistical-mechanics',
    title: 'Ergodic Winding & Boltzmann Entropy Lab',
    shortTitle: 'Ergodic & Entropy',
    summary:
      'Switch between rational commensurate torus loops and irrational dense trajectories to measure the ergodic gap alongside monotonic Boltzmann entropy relaxation S = k_B ln Ω.',
    dimension: '2D',
    learningObjectives: [
      'Observe how rational frequency ratios trap time averages away from microcanonical ensemble predictions.',
      'Follow coarse-grained Ehrenfest entropy S(t)/k_B climbing monotonically toward S_max/k_B.',
    ],
    relatedTopics: [
      'Microstates and macrostates',
      'Ergodic hypothesis',
      'Boltzmann entropy',
      'Statistical interpretation of classical mechanics',
    ],
    keyEquationLatex:
      '\\begin{aligned} \\overline{A}_T &= \\frac{1}{T}\\int_0^T A(\\mathbf{z}(t))\\,dt \\\\ S(n_L) &= k_B \\ln\\binom{N}{n_L} \\end{aligned}',
    quickCheck: {
      prompt: 'Why does an irrational frequency ratio ω₂/ω₁ eliminate the ergodic gap on the flat phase torus?',
      options: [
        'The orbit never repeats and fills the torus uniformly in proportion to phase area',
        'Total energy drops to zero after one oscillation',
        'Frequency ratio forces particle mass to vanish',
        'Time averages ignore the second coordinate',
      ],
      correctIndex: 0,
      explanation: 'By Kronecker–Weyl equidistribution, an irrational winding covers the entire torus evenly.',
    },
  },
  {
    id: 'nm-euler-rk4',
    chapterId: 'numerical-methods',
    title: 'Euler, Modified Euler & RK4 Integrator Lab',
    shortTitle: 'Euler vs. RK4',
    summary:
      'Compare explicit Euler energy blow-up, Heun second-order accuracy, and classical RK4 fourth-order precision against exact harmonic phase orbits as step size Δt varies.',
    dimension: '2D',
    learningObjectives: [
      'Observe explicit Euler spiraling outward in phase space due to positive amplification |1 + iωΔt| > 1.',
      'Verify fourth-order O(Δt⁴) global error reduction when halving step size in RK4.',
    ],
    relatedTopics: [
      'Numerical solution of equations of motion',
      'Initial-value problems',
      'Euler method',
      'Modified Euler method',
      'Runge-Kutta methods',
      'Fourth-order Runge-Kutta method',
      'Stability and convergence',
    ],
    keyEquationLatex:
      '\\begin{aligned} \\mathbf{y}_{n+1} &= \\mathbf{y}_n + \\frac{\\Delta t}{6}\\big(\\mathbf{k}_1 + 2\\mathbf{k}_2 \\\\ &\\quad + 2\\mathbf{k}_3 + \\mathbf{k}_4\\big) \\end{aligned}',
    quickCheck: {
      prompt: 'When you halve step size Δt → Δt/2 in fourth-order RK4, global truncation error at fixed final time T drops approximately by a factor of:',
      options: ['16 (2⁴)', '2', '4', '8'],
      correctIndex: 0,
      explanation: 'RK4 has global order O(Δt⁴), so halving Δt multiplies error by (1/2)⁴ = 1/16.',
    },
  },
  {
    id: 'nm-adaptive-oscillator',
    chapterId: 'numerical-methods',
    title: 'Adaptive Stepping & Stiff Oscillator Lab',
    shortTitle: 'Adaptive & Rigid',
    summary:
      'Adjust local error tolerance and Van der Pol stiffness μ to watch embedded adaptive RK45 shrink Δt across sharp relaxation spikes while inspecting torque-free rigid-body inertia.',
    dimension: '2D',
    learningObjectives: [
      'Contrast constant-Δt inefficiency with embedded tolerance-controlled adaptive step sizing.',
      'See how step size Δt(t) tightens automatically whenever acceleration curvature surges.',
    ],
    relatedTopics: [
      'Adaptive time-stepping methods',
      'Numerical integration of oscillators',
      'Numerical rigid-body dynamics',
    ],
    keyEquationLatex:
      '\\Delta t_{\\text{new}} = 0.9\\,\\Delta t\\left(\\frac{\\text{tol}}{\\|\\mathbf{e}\\|}\\right)^{1/5}',
    quickCheck: {
      prompt: 'Why does an adaptive integrator shrink step size Δt during the fast jump phase of a stiff Van der Pol oscillator?',
      options: [
        'Local curvature spikes raise error estimate ‖e‖ above tol, triggering step rejection and smaller Δt',
        'Total time horizon reverses sign at inflection points',
        'Nonlinearity μ forces kinetic energy to diverge to infinity',
        'Adaptive methods only allow power-of-ten step counts',
      ],
      correctIndex: 0,
      explanation: 'Rapid transitions create large higher derivatives; adaptive control reduces Δt only where needed to stay under tol.',
    },
  },
  {
    id: 'nm-symplectic-verlet',
    chapterId: 'numerical-methods',
    title: 'Symplectic Velocity-Verlet vs. RK4 Energy Lab',
    shortTitle: 'Symplectic Verlet',
    summary:
      'Integrate a large-amplitude nonlinear pendulum over long horizons to contrast RK4 secular energy drift against bounded symplectic energy oscillation in Velocity-Verlet.',
    dimension: '2D',
    learningObjectives: [
      'Observe non-symplectic RK4 exhibiting monotonic secular drift in long-time Hamiltonian integrations.',
      'Confirm that Velocity-Verlet preserves a nearby shadow Hamiltonian with zero secular drift.',
    ],
    relatedTopics: [
      'Symplectic integrators',
      'Verlet and velocity-Verlet algorithms',
      'Energy conservation and numerical errors',
    ],
    keyEquationLatex:
      '\\begin{aligned} v_{n+1} &= v_n + \\frac{1}{2}(a_n + a_{n+1})\\Delta t \\\\ |\\Delta E/E_0| &\\le C\\Delta t^2 \\end{aligned}',
    quickCheck: {
      prompt: 'Over 10,000 orbital periods, why is second-order Velocity-Verlet preferred over non-symplectic fourth-order RK4?',
      options: [
        'Verlet preserves phase-space symplectic 2-form so energy error stays bounded instead of drifting secularly',
        'Verlet uses floating-point numbers with double the bit width',
        'RK4 cannot evaluate gravitational square roots',
        'Verlet enforces zero truncation error at every step',
      ],
      correctIndex: 0,
      explanation: 'Symplectic integrators conserve a perturbed shadow Hamiltonian exactly, preventing long-term energy spiral.',
    },
  },
  {
    id: 'nm-central-chaos',
    chapterId: 'numerical-methods',
    title: 'Central-Force Orbits & Chaotic Sensitivity Lab',
    shortTitle: 'Orbits & Chaos',
    summary:
      'Tune Kepler eccentricity and step size to separate Euler orbital spiral from Velocity-Verlet closed ellipses while tracking exponential Lyapunov divergence between twin double pendulums.',
    dimension: '2D',
    learningObjectives: [
      'Contrast non-symplectic perihelion drift against Verlet angular momentum and eccentricity fidelity.',
      'Measure logarithmic divergence ln ‖δz(t)‖ and predictability horizon in chaotic double-pendulum integration.',
    ],
    relatedTopics: [
      'Numerical solution of central-force problems',
      'Chaos and numerical sensitivity',
      'Computational visualization',
    ],
    keyEquationLatex:
      '\\begin{aligned} \\mathbf{a} &= -\\frac{\\mu}{r^3}\\mathbf{r} \\\\ \\lambda_{\\max} &\\approx \\frac{1}{t}\\ln\\frac{\\|\\delta\\mathbf{z}(t)\\|}{\\|\\delta\\mathbf{z}_0\\|} \\end{aligned}',
    quickCheck: {
      prompt: 'If a chaotic double pendulum has Lyapunov exponent λ ≈ 1.8 s⁻¹ and machine precision δ₀ ≈ 10⁻¹⁶, roughly when does pointwise numerical prediction saturate?',
      options: [
        'Near t_p ≈ ln(10¹⁶)/1.8 ≈ 20 seconds regardless of minor step tweaks',
        'Never, because double precision is exact for analytic ODEs',
        'Only after 10¹⁶ years',
        'At t = 0.01 seconds before the first swing',
      ],
      correctIndex: 0,
      explanation: 'Round-off noise grows as 10⁻¹⁶ e^{λt}, crossing O(1) radians around ln(10¹⁶)/λ ≈ 20 s.',
    },
  },
  {
    id: 'md-lennard-jones-forces',
    chapterId: 'molecular-dynamics',
    title: 'Lennard-Jones & Screened Coulomb Potentials Lab',
    shortTitle: 'LJ & Coulomb',
    summary:
      'Tune well depth ε, core diameter σ, shifted cutoff r_c, and Yukawa Debye screening κ to inspect steep r⁻¹² repulsion, r⁻⁶ attraction, force zeros at 2^(1/6)σ, and long-range electrostatic screening.',
    dimension: '2D',
    learningObjectives: [
      'Locate the equilibrium force zero r_min = 2^(1/6)σ and inflection separation where attractive force peaks.',
      'Compare unshifted truncation against shifted potential U_shift(r) and bare 1/r vs. screened Yukawa electrostatics.',
    ],
    relatedTopics: [
      'Introduction to molecular dynamics',
      'Classical many-particle systems',
      'Interatomic potentials',
      'Lennard-Jones potential',
      'Coulomb interactions',
    ],
    keyEquationLatex:
      '\\begin{aligned} U_{\\text{LJ}} &= 4\\varepsilon\\big[(\\sigma/r)^{12}-(\\sigma/r)^6\\big] \\\\ U_{\\text{Yuk}} &= \\frac{q_1 q_2}{r}e^{-\\kappa r} \\end{aligned}',
    quickCheck: {
      prompt: 'Why does raw potential truncation U(r > r_c) = 0 without shifting distort microcanonical NVE energy conservation?',
      options: [
        'Each atom crossing r = r_c experiences an unphysical step discontinuity (delta impulse) in potential energy',
        'Pauli repulsion disappears at r = 2^(1/6)σ',
        'Kinetic temperature becomes negative inside the core',
        'Debye screening length diverges to infinity',
      ],
      correctIndex: 0,
      explanation: 'A step jump ΔU at r_c creates an impulsive error every time a pair enters or exits the cutoff sphere.',
    },
  },
  {
    id: 'md-pbc-verlet',
    chapterId: 'molecular-dynamics',
    title: 'Periodic Boundaries, Neighbor Lists & NVE Box Lab',
    shortTitle: 'PBC & Verlet Box',
    summary:
      'Simulate a 2D Lennard-Jones fluid inside a periodic simulation box with minimum-image wrapping, Verlet neighbor-skin radius r_list, and Velocity-Verlet NVE energy conservation.',
    dimension: '2D',
    learningObjectives: [
      'Observe atoms seamlessly wrapping across opposite box boundaries while minimum-image vectors avoid wall collisions.',
      'Compare O(N²) all-pairs force checks against O(N) Verlet neighbor-list candidates inside the skin circle.',
    ],
    relatedTopics: [
      'Equations of motion',
      'Time integration algorithms',
      'Periodic boundary conditions',
      'Neighbor lists',
      'Microcanonical ensemble simulations',
    ],
    keyEquationLatex:
      '\\begin{aligned} \\Delta x_{\\text{mic}} &= \\Delta x \\\\ &\\quad - L\\operatorname{round}(\\Delta x/L) \\\\ N_{\\text{list}} &\\ll \\tfrac{1}{2}N(N-1) \\end{aligned}',
    quickCheck: {
      prompt: 'What is the maximum valid interaction cutoff r_c in a cubic or square periodic box of side length L?',
      options: ['r_c < L/2 (half the box length)', 'r_c = L', 'r_c = 2L', 'r_c = 0.9 L'],
      correctIndex: 0,
      explanation: 'When r_c < L/2, each particle interacts with at most one nearest periodic image of any neighbor.',
    },
  },
  {
    id: 'md-nvt-thermostat-barostat',
    chapterId: 'molecular-dynamics',
    title: 'Thermostats, Barostats & Virial Pressure Lab',
    shortTitle: 'NVT & NPT Control',
    summary:
      'Switch between NVE, Berendsen velocity rescaling, Langevin stochastic thermostatting, and isotropic NPT barostat box-scaling while monitoring kinetic temperature and virial pressure.',
    dimension: '2D',
    learningObjectives: [
      'Contrast NVE energy conservation against Berendsen exponential relaxation and canonical Langevin fluctuations.',
      'Track instantaneous kinetic temperature T(t), virial pressure P(t), and dynamic box length L(t) in NPT equilibration.',
    ],
    relatedTopics: [
      'Thermostats',
      'Barostats',
      'Temperature and pressure calculations',
    ],
    keyEquationLatex:
      '\\begin{aligned} T &= \\frac{2K}{N_{\\text{dof}}k_B} \\\\ P &= \\rho k_B T \\\\ &\\quad + \\frac{1}{2A}\\sum_{i<j}\\mathbf{r}_{ij}\\cdot\\mathbf{F}_{ij} \\end{aligned}',
    quickCheck: {
      prompt: 'Why does a Berendsen weak-coupling thermostat not sample the exact canonical NVT ensemble despite matching target average temperature?',
      options: [
        'It suppresses natural canonical kinetic-energy fluctuations rather than generating Maxwell-Boltzmann variance',
        'It reverses the sign of the intermolecular virial sum',
        'It removes all center-of-mass momentum drift at t = 0',
        'It forces every atom to have identical speed',
      ],
      correctIndex: 0,
      explanation: 'Deterministic velocity rescaling damps energy fluctuations, making variance narrower than true canonical k_B T² C_V.',
    },
  },
  {
    id: 'md-structure-transport',
    chapterId: 'molecular-dynamics',
    title: 'Radial Distribution g(r), MSD & Block Statistics Lab',
    shortTitle: 'g(r), MSD & Stats',
    summary:
      'Adjust fluid density ρ* and temperature T* to inspect coordination peaks in g(r), ballistic-to-diffusive t² → 4Dt crossover in unwrapped MSD, Einstein diffusion D*, and block-averaging error convergence.',
    dimension: '2D',
    learningObjectives: [
      'Interpret the excluded core g(r < σ) = 0, first solvation peak, and coordination number n₁.',
      'Measure self-diffusion D* from the linear asymptotic MSD slope and diagnose serial correlation via block error plateaus.',
    ],
    relatedTopics: [
      'Radial distribution functions',
      'Mean-square displacement',
      'Diffusion and transport',
      'Statistical analysis of trajectories',
    ],
    keyEquationLatex:
      '\\begin{aligned} g(r) &\\xrightarrow{r\\to\\infty} 1 \\\\ \\text{MSD}(t) &\\xrightarrow{\\text{2D}} 4 D t \\end{aligned}',
    quickCheck: {
      prompt: 'Why must atomic coordinates be unwrapped across periodic boundaries before computing mean-square displacement MSD(t)?',
      options: [
        'Wrapped coordinates stay bounded inside [0, L), preventing MSD from growing as 2dDt during diffusion',
        'Unwrapping changes the Lennard-Jones well depth ε',
        'Wrapped coordinates always have zero kinetic energy',
        'Minimum-image distance diverges as r → ∞',
      ],
      correctIndex: 0,
      explanation: 'Wrapping resets coordinates at box walls, capping |r_wrap(t) - r(0)|² near L²/6 instead of growing linearly in time.',
    },
  },
  {
    id: 'cel-nbody-three-body',
    chapterId: 'celestial-mechanics',
    title: 'Two-Body, Three-Body & N-Body Gravitational Orbits Lab',
    shortTitle: '2/3/N-Body Orbits',
    summary:
      'Simulate two-body barycentric ellipses, the Chenciner–Montgomery figure-8 three-body choreography, equilateral Lagrange triangles, and hierarchical 4-body systems while verifying total energy and angular momentum conservation.',
    dimension: '2D',
    learningObjectives: [
      'Compare integrable barycentric two-body motion against coupled three-body and hierarchical N-body trajectories.',
      'Track virial kinetic-potential exchange K(t), U(t), total energy E(t), angular momentum L_z, and barycenter invariance.',
    ],
    relatedTopics: [
      'Two-body and three-body systems',
      'N-body gravitational problem',
    ],
    keyEquationLatex:
      '\\begin{aligned} \\ddot{\\mathbf{r}}_i &= -G\\sum_{j\\neq i}\\frac{m_j\\mathbf{r}_{ij}}{|\\mathbf{r}_{ij}|^3} \\\\ 2K + U &= \\frac{1}{2}\\ddot{I} \\end{aligned}',
    quickCheck: {
      prompt: 'For an isolated N-body gravitational system with zero net external force, which center-of-mass quantity remains constant?',
      options: [
        'Barycenter position (in COM rest frame), linear momentum P, angular momentum L, and total energy E',
        'Individual kinetic energy of the heaviest star',
        'Pairwise distance between every two bodies in all chaotic orbits',
        'Only the gravitational potential U(t)',
      ],
      correctIndex: 0,
      explanation: 'Internal Newton third-law pairs cancel strictly, conserving P, L, E, and keeping the barycenter stationary in its rest frame.',
    },
  },
  {
    id: 'cel-cr3bp-lagrange-hill',
    chapterId: 'celestial-mechanics',
    title: 'CR3BP, Lagrange Points & Hill Zero-Velocity Regions Lab',
    shortTitle: 'CR3BP & Hill Regions',
    summary:
      'Explore synodic Circular Restricted Three-Body dynamics across tadpole, horseshoe, and L₁ gateway trajectories while tuning mass ratio μ and Jacobi constant C_J to open or seal Hill zero-velocity bottlenecks.',
    dimension: '2D',
    learningObjectives: [
      'Locate collinear saddle equilibria L₁–L₃ and equilateral points L₄, L₅ and test Routh stability across μ_Routh ≈ 0.03852.',
      'Observe forbidden Hill regions 2Ω_eff(x, y) < C_J shrink sequentially as C_J drops below C_{L1}, C_{L2}, and C_{L3}.',
    ],
    relatedTopics: [
      'Restricted three-body problem',
      'Lagrange points',
      'Hill’s regions',
    ],
    keyEquationLatex:
      '\\begin{aligned} C_J &= 2\\Omega_{\\text{eff}} - v^2 \\\\ L_4,L_5 &= \\left(\\tfrac{1}{2}-\\mu, \\pm\\tfrac{\\sqrt{3}}{2}\\right) \\end{aligned}',
    quickCheck: {
      prompt: 'In what order do Hill zero-velocity neck gateways unlock as a spacecraft’s Jacobi constant C_J decreases?',
      options: [
        'L₁ opens first, followed by L₂, then L₃, and finally L₄/L₅ vanish',
        'L₄ and L₅ open before L₁',
        'L₃ opens first regardless of mass parameter μ',
        'All five equilibria unlock at identical Jacobi value C_J = 3',
      ],
      correctIndex: 0,
      explanation: 'The Lagrange constants satisfy C_{L1} > C_{L2} > C_{L3} > C_{L4} = C_{L5} whenever 0 < μ < 0.5.',
    },
  },
  {
    id: 'cel-roche-tides',
    chapterId: 'celestial-mechanics',
    title: 'Roche Limits, Tidal Bulges & Phase-Lag Migration Lab',
    shortTitle: 'Roche Limit & Tides',
    summary:
      'Vary orbital separation d/R_p, density ratio ρ_p/ρ_s, Love number k₂, and tidal lag δ to cross the fluid and rigid Roche boundaries, flip orbital migration between outward expansion and inward decay, and inspect tidal heating power.',
    dimension: '2D',
    learningObjectives: [
      'Distinguish the rigid Roche threshold (1.26 R_p (ρ_p/ρ_s)^{1/3}) from the self-consistently elongated fluid limit (2.44 R_p (ρ_p/ρ_s)^{1/3}).',
      'Connect positive vs. negative tidal phase lag δ to angular momentum transfer direction and steep 1/r^{15/2} tidal heating.',
    ],
    relatedTopics: [
      'Roche limit',
      'Tidal interactions',
    ],
    keyEquationLatex:
      '\\begin{aligned} d_{\\text{flu}} &\\approx 2.44 R_p\\!\\left(\\frac{\\rho_p}{\\rho_s}\\right)^{1/3} \\\\ \\tau &\\propto \\frac{k_2}{r^6}\\sin(2\\delta) \\end{aligned}',
    quickCheck: {
      prompt: 'If a planet orbits slower than its moon (ω_spin < n_orb), giving negative phase lag δ < 0, what happens to the moon’s orbit?',
      options: [
        'Tidal torque brakes the moon’s orbital motion, causing inward orbital decay (da/dt < 0)',
        'The moon migrates outward indefinitely',
        'The Roche limit vanishes',
        'Tidal torque pushes the moon perpendicular to the orbital plane',
      ],
      correctIndex: 0,
      explanation: 'A lagging bulge pulls backward on the moon, draining orbital angular momentum and spiraling the moon inward (as with Phobos).',
    },
  },
  {
    id: 'cel-perturbations-resonances',
    chapterId: 'celestial-mechanics',
    title: 'Orbital Perturbations, Kozai Cycles & Resonances Lab',
    shortTitle: 'Perturbations & Resonances',
    summary:
      'Analyze J₂ nodal and apsidal precession across critical inclination 63.4°, Kozai–Lidov eccentricity cycles above 39.2°, pendulum phase-island libration across 2:1 / 3:2 / 4:3 / 5:2 resonances, and Gladman planetary Hill stability.',
    dimension: '2D',
    learningObjectives: [
      'Verify retrograde nodal drift Ω̇ < 0 and the apsidal precession sign flip across i_crit = 63.43°.',
      'Separate bounded resonant angle libration from circulation across the pendulum separatrix and evaluate Δa / R_H stability.',
    ],
    relatedTopics: [
      'Orbital perturbations',
      'Secular perturbations',
      'Orbital resonances',
      'Planetary stability',
    ],
    keyEquationLatex:
      '\\begin{aligned} \\dot{\\omega} &\\propto J_2(5\\cos^2 i - 1) \\\\ \\Delta a &\\ge 2\\sqrt{3}\\,R_H \\end{aligned}',
    quickCheck: {
      prompt: 'Why is i_crit ≈ 63.43° prized for elliptical Molniya communication satellites orbiting an oblate Earth?',
      options: [
        '5 cos² i − 1 = 0 eliminates J₂ apsidal rotation (ω̇ = 0), freezing apogee over the target hemisphere',
        'Nodal precession becomes infinite at 63.43°',
        'Atmospheric drag turns positive at 63.43°',
        'Earth’s gravitational constant G drops to zero there',
      ],
      correctIndex: 0,
      explanation: 'At cos² i = 1/5, secular J₂ rotation of the argument of periapsis vanishes identically.',
    },
  },
  {
    id: 'arg-attitude-kinematics',
    chapterId: 'advanced-rigid-body-dynamics',
    title: 'SO(3) Matrices, Euler Gimbal Lock & Quaternion SLERP Lab',
    shortTitle: 'Attitude & Quaternions',
    summary:
      'Compare ZXZ and ZYX Euler angles against direction cosine matrices in SO(3) and shortest-arc unit-quaternion SLERP trajectories, including direct gimbal-lock diagnostics.',
    dimension: '3D',
    learningObjectives: [
      'Inspect orthogonality (RᵀR = I) and det(R) = +1 across 3D attitude parameterizations.',
      'Trigger ZYX (±90° pitch) and ZXZ (0°/180° nutation) gimbal-lock singularities while tracking smooth SLERP geodesics.',
    ],
    relatedTopics: [
      'Rotation matrices',
      'Euler angles',
      'Quaternions',
      'Angular velocity representations',
    ],
    keyEquationLatex:
      '\\begin{aligned} \\mathbf{q} &= (\\cos\\tfrac{\\theta}{2},\\,\\hat{\\mathbf{u}}\\sin\\tfrac{\\theta}{2}) \\\\ R^T R &= I,\\; \\det R = +1 \\end{aligned}',
    quickCheck: {
      prompt: 'Why do spacecraft attitude computers integrate unit quaternions rather than ZYX Euler angles?',
      options: [
        'Quaternions avoid the θ = ±90° gimbal-lock coordinate singularity and eliminate trig drift via normalization',
        'Quaternions have only 2 real components',
        'Euler angles cannot represent rotations larger than 45°',
        'Quaternions violate conservation of angular momentum',
      ],
      correctIndex: 0,
      explanation: 'Unit quaternions double-cover SO(3) smoothly everywhere without singularities and re-project to unit norm cleanly.',
    },
  },
  {
    id: 'arg-torque-free-polhode',
    chapterId: 'advanced-rigid-body-dynamics',
    title: 'Torque-Free Euler Equations, Poinsot Ellipsoid & Polhodes Lab',
    shortTitle: 'Torque-Free & Polhode',
    summary:
      'Explore Poinsot inertia ellipsoids, polhode trajectories ω(t), symmetric top body/space precession cones, and dramatic 180° Dzhanibekov intermediate-axis flips.',
    dimension: '3D',
    learningObjectives: [
      'Visualize how simultaneous conservation of kinetic energy T and |L| confines ω(t) to closed or separatrix-adjacent polhodes.',
      'Contrast stable minor/major-axis oscillations and symmetric cone precession against unstable intermediate-axis inversions.',
    ],
    relatedTopics: [
      'Euler equations in body coordinates',
      'Torque-free motion',
      'Symmetric top',
    ],
    keyEquationLatex:
      '\\begin{aligned} I_1\\dot{\\omega}_1 &= (I_2-I_3)\\omega_2\\omega_3 \\\\ \\Omega_b &= \\frac{I_3-I_1}{I_1}\\omega_3 \\end{aligned}',
    quickCheck: {
      prompt: 'For a torque-free asymmetric rigid body with I₁ < I₂ < I₃, which spin regime produces repeated 180° Dzhanibekov flips?',
      options: [
        'Spinning nearly along the intermediate principal axis e₂',
        'Spinning nearly along the minimum inertia axis e₁',
        'Spinning nearly along the maximum inertia axis e₃',
        'Only when all three inertias satisfy I₁ = I₂ = I₃',
      ],
      correctIndex: 0,
      explanation: 'The polhode near the intermediate axis lies adjacent to the saddle separatrix connecting +I₂ω₀ and −I₂ω₀, causing periodic 180° flips.',
    },
  },
  {
    id: 'arg-heavy-top-nutation',
    chapterId: 'advanced-rigid-body-dynamics',
    title: 'Heavy Symmetric Top, Gyroscopic Precession & Nutation Well Lab',
    shortTitle: 'Heavy Top & Nutation',
    summary:
      'Examine the 3D spinning top unit-sphere tip locus (steady precession, wavy, cuspidal, and looping nutation) alongside the 1D effective potential U_eff(u = cos θ) turning points.',
    dimension: '3D',
    learningObjectives: [
      'Trace nutation bounds u₁ ≤ cos θ ≤ u₂ on U_eff(u) as spin ψ̇ and initial precession φ̇₀ vary.',
      'Reproduce cuspidal release from rest (φ̇₀ = 0) and high-spin slow gyroscopic precession Ω ≈ Mgl/(I₃ω₃).',
    ],
    relatedTopics: [
      'Heavy symmetric top',
      'Gyroscopic precession',
      'Nutation',
    ],
    keyEquationLatex:
      '\\begin{aligned} U_{\\text{eff}}(u) &= \\frac{(p_\\phi - p_\\psi u)^2}{2I_1(1-u^2)} + Mgl u \\\\ \\Omega_{\\text{slow}} &\\approx \\frac{Mgl}{I_3\\omega_3} \\end{aligned}',
    quickCheck: {
      prompt: 'When a fast-spinning heavy top is released from rest at θ₀ (φ̇₀ = 0, θ̇₀ = 0), what curve does its symmetry axis trace on the unit sphere?',
      options: [
        'A cuspidal pattern where it initially drops downward and rebounds smoothly through sharp upper cusps at θ₀',
        'A purely horizontal circle at constant θ₀ without dipping',
        'Vertical oscillation through θ = 0° only',
        'Exponential outward spiral to θ = 180°',
      ],
      correctIndex: 0,
      explanation: 'Because p_φ = p_ψ cos θ₀, φ̇ = 0 at u = u₀ = cos θ₀, creating sharp vertical cusps at the upper turning angle θ₀.',
    },
  },
  {
    id: 'arg-aerospace-stability',
    chapterId: 'advanced-rigid-body-dynamics',
    title: 'Rotation Stability, Explorer-1 Damping & Aerospace Control Lab',
    shortTitle: 'Stability & Aerospace',
    summary:
      'Test principal-axis linearized stability, Explorer-1 internal energy dissipation settling onto the maximum-inertia axis, reaction-wheel momentum-exchange slews, and gravity-gradient libration.',
    dimension: '3D',
    learningObjectives: [
      'Verify that internal flexible damping drains rotational energy T at constant |L|, destabilizing minor-axis spin in favor of I_max.',
      'Observe exact internal angular momentum conservation I_s ω + h_w = const during reaction-wheel slews and passive nadir locking via gravity gradient.',
    ],
    relatedTopics: [
      'Stability of rigid-body rotation',
      'Applications in aerospace engineering',
    ],
    keyEquationLatex:
      '\\begin{aligned} T_{\\min} &= \\frac{L^2}{2I_{\\max}} \\\\ I_s\\omega + h_w &= \\text{const} \\end{aligned}',
    quickCheck: {
      prompt: 'Why did Explorer-1 transition from spinning about its slim minor axis into an end-over-end flat spin about its major inertia axis?',
      options: [
        'Flexible whip antennas dissipated rotational kinetic energy T at constant |L|, minimizing T = |L|²/(2I) at I_max',
        'Solar radiation pressure doubled I₁',
        'Reaction wheels ran out of fuel',
        'Earth’s magnetic field reversed the spin rate without changing energy',
      ],
      correctIndex: 0,
      explanation: 'Internal viscoelastic flexing cannot exert an external torque (so |L| stays fixed), so draining energy drives the body to its minimum-energy state I_max.',
    },
  },
  {
    id: 'cim-unilateral-friction',
    chapterId: 'contact-impact-mechanics',
    title: 'Signorini Complementarity & Coulomb Friction Cone Lab',
    shortTitle: 'Unilateral & Friction',
    summary:
      'Drive a block across a rough ramp with harmonic normal forcing to inspect Signorini gap-reaction complementarity (gₙλₙ = 0), Hertzian micro-indentation, and transitions between static stick, slip, and liftoff.',
    dimension: '2D',
    learningObjectives: [
      'Verify that the unilateral gap gₙ and normal reaction λₙ never coexist strictly positive at the same instant.',
      'Observe the contact reaction vector (λ_T, λ_n) remaining inside the static cone |λ_T| ≤ μ_s λ_n during stick and locking onto the kinetic cone boundary during slip.',
    ],
    relatedTopics: [
      'Unilateral constraints',
      'Contact forces',
      'Frictional contact',
    ],
    keyEquationLatex:
      '\\begin{aligned} g_n \\ge 0,\\;\\lambda_n \\ge 0,\\;g_n\\lambda_n &= 0 \\\\ |\\lambda_T| &\\le \\mu_s \\lambda_n \\end{aligned}',
    quickCheck: {
      prompt: 'For a block on an incline of angle θ with static friction coefficient μs, what happens as soon as tan θ exceeds μs?',
      options: [
        'Static friction saturates at μs N and the block breaks away into kinetic slip down the ramp',
        'Normal reaction λn becomes negative to pull the block onto the ramp',
        'Gap distance gₙ jumps upward instantaneously without external lift',
        'Tangential reaction reverses direction while velocity stays zero',
      ],
      correctIndex: 0,
      explanation: 'Required static hold force mg sin θ exceeds the cone cap μs mg cos θ when tan θ > μs, triggering slip along the ramp.',
    },
  },
  {
    id: 'cim-impulse-restitution',
    chapterId: 'contact-impact-mechanics',
    title: '2D Eccentric Impact & Restitution Laws Lab',
    shortTitle: 'Impulse & Restitution',
    summary:
      'Compare Newton kinematic, Poisson kinetic, and Stronge energetic restitution on an eccentric colliding rod/block and trace the Darboux–Keller impulse trajectory (P_T, P_n) across stick and slip-reversal regimes.',
    dimension: '2D',
    learningObjectives: [
      'See how offset contact lever arm d couples linear and angular impulses via the effective normal mass m_eff.',
      'Identify why Newton restitution can create unphysical energy gain during slip reversal whereas Stronge energetic restitution always satisfies ΔE ≤ 0.',
    ],
    relatedTopics: [
      'Impact dynamics',
      'Impulse-based collision models',
      'Restitution laws',
    ],
    keyEquationLatex:
      '\\begin{aligned} \\Delta v_n &= \\left(\\frac{1}{m} + \\frac{d^2}{I}\\right) P_n \\\\ e_*^2 &= -\\frac{W_{\\text{rest}}}{W_{\\text{comp}}} \\end{aligned}',
    quickCheck: {
      prompt: 'How does Stronge’s energetic restitution coefficient e* guarantee thermodynamic consistency even when tangential slip reverses mid-impact?',
      options: [
        'It defines e*² as the ratio of normal restitution work released to compression work absorbed, forcing ΔE ≤ 0',
        'It assumes friction coefficient μ equals zero during compression',
        'It forces post-impact angular velocity ω⁺ to equal zero',
        'It replaces normal impulse with elastic spring stiffness k',
      ],
      correctIndex: 0,
      explanation: 'Defining restitution through mechanical work (-W_rest / W_comp = e*²) prevents Newton-law energy artifacts under coupled normal-tangential slip reversal.',
    },
  },
  {
    id: 'cim-simultaneous-cradle',
    chapterId: 'contact-impact-mechanics',
    title: 'Multi-Body Simultaneous Impacts & Delassus LCP Lab',
    shortTitle: 'Multi-Body Impacts',
    summary:
      'Contrast sequential pairwise impulse propagation against a coupled Delassus linear complementarity (LCP) solve across a chain of N spheres with adjustable restitution and gap spacing.',
    dimension: '2D',
    learningObjectives: [
      'Observe crisp momentum transfer across N touching spheres vs. dispersed trailing velocities when finite initial gaps decouple impacts.',
      'Inspect how the Delassus matrix G = J M⁻¹ Jᵀ couples neighboring contacts into an algebraic LCP system.',
    ],
    relatedTopics: [
      'Multiple simultaneous impacts',
      'Impulse-based collision models',
    ],
    keyEquationLatex:
      '\\begin{aligned} \\mathbf{v}_c^+ &= \\mathbf{v}_c^- + \\mathbf{G}\\boldsymbol{\\Lambda} \\\\ \\mathbf{G} &= \\mathbf{J}\\mathbf{M}^{-1}\\mathbf{J}^T \\end{aligned}',
    quickCheck: {
      prompt: 'When three identical elastic spheres sit in tight simultaneous contact and sphere 1 strikes sphere 2, what must be solved instead of an isolated two-body formula?',
      options: [
        'A coupled Delassus linear complementarity problem (LCP) linking contact impulses Λ₁ and Λ₂ simultaneously',
        'A single-particle conservation of angular momentum equation',
        'Hertzian static equilibrium with zero impulse',
        'Coulomb rolling resistance independent of mass',
      ],
      correctIndex: 0,
      explanation: 'Zero initial gaps mean adjacent contacts couple instantaneously through off-diagonal terms of the Delassus matrix G = J M⁻¹ Jᵀ.',
    },
  },
  {
    id: 'cim-rolling-slip-contact',
    chapterId: 'contact-impact-mechanics',
    title: 'Rolling-Slipping Transition & Rigid-Body Contact Lab',
    shortTitle: 'Rolling & Rigid Contact',
    summary:
      'Launch a solid sphere, disk, spherical shell, or hoop with independent initial translational speed v₀ and spin ω₀ to track kinetic friction decaying slip v_c = v − Rω to pure rolling.',
    dimension: '2D',
    learningObjectives: [
      'Measure how the dimensionless inertia factor k = I/(mR²) sets both transition time t_roll and asymptotic rolling speed v_roll.',
      'Compare kinetic energy dissipated by slip friction across low-inertia spheres (k = 2/5) and high-inertia hoops (k = 1).',
    ],
    relatedTopics: [
      'Rolling and slipping contact',
      'Rigid-body contact dynamics',
    ],
    keyEquationLatex:
      '\\begin{aligned} v_c(t) &= v(t) - R\\omega(t) \\\\ v_{\\text{roll}} &= \\frac{v_0 + k R\\omega_0}{1 + k} \\end{aligned}',
    quickCheck: {
      prompt: 'A solid sphere (k = 2/5) and a thin hoop (k = 1) of equal mass and radius are launched purely sliding at speed v₀ without initial spin on a flat table. Which reaches a faster final rolling speed?',
      options: [
        'The solid sphere reaches 5/7 v₀, faster than the hoop at 1/2 v₀',
        'The thin hoop reaches 5/7 v₀, faster than the solid sphere',
        'Both settle to exactly v₀ regardless of inertia factor k',
        'Both stop completely before rolling begins',
      ],
      correctIndex: 0,
      explanation: 'Pure rolling speed v_roll = v₀/(1 + k) decreases as rotational inertia factor k grows, so the sphere (5/7 v₀ ≈ 0.714 v₀) outpaces the hoop (0.500 v₀).',
    },
  },
  {
    id: 'ocm-mathieu-parametric',
    chapterId: 'oscillating-coupled-mechanics',
    title: 'Mathieu Parametric Resonance & Ince–Strutt Tongues Lab',
    shortTitle: 'Mathieu & Parametric',
    summary:
      'Drive Mathieu’s parametric equation across the (δ, ε) Ince–Strutt plane to watch principal n = 1 (Ω = 2ω₀) and higher-order tongues destabilize a swinging pivot once modulation beats viscous damping 4ζ.',
    dimension: '2D',
    learningObjectives: [
      'Locate principal (δ = 1), secondary (δ = 4), and tertiary (δ = 9) parametric instability wedges on the Ince–Strutt chart.',
      'Observe how viscous damping lifts each tongue tip off ε = 0 to ε_crit = 4ζ and stabilizes weakly modulated systems.',
    ],
    relatedTopics: [
      'Parametric oscillations',
      'Mathieu equation',
      'Parametric resonance',
    ],
    keyEquationLatex:
      '\\begin{aligned} x\'\' + (\\delta + \\varepsilon\\cos 2\\tau)x &= 0 \\\\ \\varepsilon_{\\text{crit}} &= 4\\zeta \\end{aligned}',
    quickCheck: {
      prompt: 'Why does parametric instability vanish completely when modulation strength ε drops below 4ζ at δ = 1?',
      options: [
        'Viscous dissipation rate exceeds parametric energy pumping per half-cycle',
        'Natural frequency ω₀ drops identically to zero',
        'Floquet determinant det Φ jumps above 2',
        'Cosine forcing shifts the equilibrium from x = 0 to x = 2',
      ],
      correctIndex: 0,
      explanation: 'Parametric excitation scales with x and must beat viscous decay rate ζ; for ε < 4ζ, all multipliers stay inside the unit disk.',
    },
  },
  {
    id: 'ocm-duffing-vdp',
    chapterId: 'oscillating-coupled-mechanics',
    title: 'Duffing Resonance Overhang & Van der Pol Limit Cycles Lab',
    shortTitle: 'Duffing & Van der Pol',
    summary:
      'Switch between a driven Duffing resonator (bending A(Ω) into bistable jump hysteresis) and a self-excited Van der Pol oscillator spiraling onto its attracting limit cycle.',
    dimension: '2D',
    learningObjectives: [
      'See cubic hardening (β > 0) tilt the frequency-response curve toward higher Ω while softening (β < 0) tilts it downward.',
      'Verify that Van der Pol trajectories converge onto the unique attracting limit cycle A* ≈ 2 from both tiny and large initial displacements.',
    ],
    relatedTopics: [
      'Nonlinear oscillators',
      'Duffing oscillator',
      'Van der Pol oscillator',
    ],
    keyEquationLatex:
      '{\\small \\begin{aligned} \\ddot{x}+2\\zeta\\dot{x}+x+\\beta x^3 &= F_0\\cos\\Omega t \\\\ \\ddot{x}-\\mu(1-x^2)\\dot{x}+x &= 0 \\end{aligned}}',
    quickCheck: {
      prompt: 'In the driven Duffing oscillator, why does the frequency-response curve develop three amplitude solutions over an interval of Ω?',
      options: [
        'The nonlinear backbone curve Ω² ≈ α + ¾βA² bends past vertical, folding into two stable branches and one unstable middle branch',
        'Linear damping splits the single peak into three independent modes',
        'External forcing F₀ oscillates between positive and negative signs',
        'Phase space expands from 2D to 4D inside a single degree of freedom',
      ],
      correctIndex: 0,
      explanation: 'Amplitude-dependent resonance frequency shifts the peak horizontally until it overhangs, yielding bistable upper and lower stable states.',
    },
  },
  {
    id: 'ocm-coupled-sync',
    chapterId: 'oscillating-coupled-mechanics',
    title: 'Coupled Nonlinear Oscillators & Adler Synchronization Lab',
    shortTitle: 'Coupled & Sync',
    summary:
      'Explore Kuramoto–Adler mutual phase locking across mismatched oscillators (|Δω| ≤ K) alongside conservative coupled Duffing energy beating vs. nonlinear breather self-trapping.',
    dimension: '2D',
    learningObjectives: [
      'Measure the exact Adler synchronization transition at K = |ω₁ − ω₂| using live phase rotors and order parameter r(t).',
      'Demonstrate how strong cubic nonlinearity β suppresses full energy transfer in coupled Duffing oscillators via self-detuning.',
    ],
    relatedTopics: [
      'Coupled nonlinear oscillators',
      'Energy transfer and synchronization',
    ],
    keyEquationLatex:
      '\\begin{aligned} \\dot{\\psi} &= \\Delta\\omega - K\\sin\\psi \\\\ r &= \\left|\\cos(\\psi/2)\\right| \\end{aligned}',
    quickCheck: {
      prompt: 'When two phase oscillators with ω₁ = 1.4 rad/s and ω₂ = 1.0 rad/s are coupled with K = 0.6 rad/s, what happens to their phase difference ψ = θ₁ − θ₂?',
      options: [
        'ψ converges to a constant locked offset arcsin(0.4/0.6) ≈ 41.8° inside the Arnold tongue',
        'ψ grows monotonically without bound in continuous phase drift',
        'Both oscillators freeze at zero instantaneous frequency',
        'Order parameter r oscillates symmetrically down to zero every π seconds',
      ],
      correctIndex: 0,
      explanation: 'Since K = 0.6 > |Δω| = 0.4, Adler’s equation possesses a stable fixed point ψ* = arcsin(Δω/K).',
    },
  },
  {
    id: 'ocm-floquet-stability',
    chapterId: 'oscillating-coupled-mechanics',
    title: 'Poincaré Maps & Floquet Unit-Disk Stability Lab',
    shortTitle: 'Periodic Stability',
    summary:
      'Track eigenvalues (μ₁, μ₂) of the Poincaré return-map Jacobian inside and outside the complex unit disk |μ| = 1 and observe perturbation decay or bifurcation across drive cycles.',
    dimension: '2D',
    learningObjectives: [
      'Connect asymptotic orbital stability directly to the Floquet multiplier bound |μ_max| < 1 (Re(λ) < 0).',
      'Distinguish fold (+1), period-doubling (−1), and Neimark–Sacker torus crossings on the unit circle.',
    ],
    relatedTopics: [
      'Stability of periodic solutions',
    ],
    keyEquationLatex:
      '\\begin{aligned} \\delta\\mathbf{x}_{k+1} &= \\mathbf{M}\\,\\delta\\mathbf{x}_k \\\\ \\mu_i &= e^{\\lambda_i T} \\end{aligned}',
    quickCheck: {
      prompt: 'What does a complex conjugate pair of Floquet multipliers with magnitude |μ| = 0.82 signify about a periodic orbit?',
      options: [
        'The periodic orbit is asymptotically stable, and nearby perturbed states spiral back onto it across Poincaré cycles',
        'The periodic orbit undergoes an immediate period-doubling flip to period 2T',
        'Perturbations grow exponentially without bound',
        'The system must be completely undamped and Hamiltonian',
      ],
      correctIndex: 0,
      explanation: 'Because |μ| = 0.82 < 1, deviations shrink by 18% per drive period while rotating in angle on the Poincaré section.',
    },
  },
  {
    id: 'vgm-action-geodesics',
    chapterId: 'variational-geometric-mechanics',
    title: "Hamilton Action & Jacobi–Maupertuis Geodesics Lab",
    shortTitle: 'Action & Geodesics',
    summary:
      'Compare Hamilton’s fixed-endpoint stationary action S(ε) across trial paths against Jacobi–Maupertuis Riemannian geodesics curving through potential wells.',
    dimension: '2D',
    learningObjectives: [
      'Verify directly that any nonzero fixed-endpoint perturbation ε ≠ 0 raises Hamilton’s action S(ε) above the exact trajectory extremum.',
      'Observe how increasing (E − V(q)) acts as a mechanical refractive index n(q) = √(2m(E − V)), deflecting Jacobi geodesics toward potential minima.',
    ],
    relatedTopics: [
      "Hamilton's principle",
      "Maupertuis' principle",
      "Jacobi's principle",
    ],
    keyEquationLatex:
      '{\\small \\begin{aligned} \\delta \\int L\\,dt &= 0 \\\\ ds_{\\text{J}}^2 &= 2(E - V)\\,a_{ij}dq^i dq^j \\end{aligned}}',
    quickCheck: {
      prompt: 'How do Jacobi’s principle and Maupertuis’ principle eliminate explicit time t from the variational determination of an orbit’s shape?',
      options: [
        'They hold total energy E fixed along competing curves so ds_J = √(2m(E − V)) ds defines a purely spatial geodesic metric',
        'They require endpoint travel time t₂ − t₁ to remain fixed while varying energy E',
        'They replace kinetic energy T with zero throughout phase space',
        'They assume potential energy V(q) depends explicitly on velocity q̇',
      ],
      correctIndex: 0,
      explanation: 'Fixing energy E reduces spatial trajectories to unparameterized Riemannian geodesics minimizing Jacobi arc length ∫ ds_J.',
    },
  },
  {
    id: 'vgm-routhian-reduction',
    chapterId: 'variational-geometric-mechanics',
    title: 'Routhian Cyclic Reduction & Quotient Shape Space Lab',
    shortTitle: 'Routhian Reduction',
    summary:
      'Freeze cyclic angular momentum p_ψ = μ via a partial Legendre transform to collapse 2-DOF orbital and spherical-pendulum motion onto 1D shape wells V_eff(q; μ).',
    dimension: '2D',
    learningObjectives: [
      'Observe how larger conserved cyclic momentum p_ψ deepens or lifts the centrifugal barrier μ²/(2mq²) and shifts the equilibrium radius q_min.',
      'Track full cyclic coordinate reconstruction ψ(t) = ∫ −(∂R/∂μ) dt driven directly by reduced 1D radial oscillations.',
    ],
    relatedTopics: [
      'Routhian reduction',
      'Reduced configuration spaces',
    ],
    keyEquationLatex:
      '{\\small \\begin{aligned} R(q, \\dot{q}; \\mu) &= L - \\mu\\dot{\\psi} \\\\ V_{\\text{eff}}(q) &= V(q) + \\frac{\\mu^2}{2 m(q)} \\end{aligned}}',
    quickCheck: {
      prompt: 'After forming the Routhian R(r, ṙ; μ) = ½ m ṙ² − V_eff(r; μ) for central-force motion, how many second-order differential equations remain to solve for radial motion?',
      options: [
        'Just one reduced Euler–Lagrange equation in shape coordinate r(t), followed by simple time quadrature for cyclic angle θ(t)',
        'Four coupled nonlinear phase-space equations',
        'Two independent equations with time-varying angular momentum μ(t)',
        'Zero differential equations since r(t) must remain constant for all energies E',
      ],
      correctIndex: 0,
      explanation: 'Routhian reduction decouples cyclic symmetry angle θ into an explicit integral θ̇ = μ/(mr²) once 1D shape motion r(t) is solved.',
    },
  },
  {
    id: 'vgm-symplectic-poisson',
    chapterId: 'variational-geometric-mechanics',
    title: 'Symplectic 2-Form & Lie–Poisson Rigid-Body Lab',
    shortTitle: 'Symplectic & Poisson',
    summary:
      'Test symplectic phase-space area conservation ω = dq ∧ dp (Verlet vs. explicit Euler) alongside 3D Lie–Poisson rigid-body orbits on Casimir angular-momentum spheres.',
    dimension: '2D',
    learningObjectives: [
      'Contrast exact symplectic determinant preservation (Ω(t)/Ω₀ = 1.000) against artificial phase-area inflation under explicit Euler.',
      'Verify Casimir invariant conservation ||Π||² = const on the Lie–Poisson sphere and see intermediate-axis saddle instability.',
    ],
    relatedTopics: [
      'Symplectic geometry',
      'Poisson manifolds',
      'Applications to rigid-body dynamics',
    ],
    keyEquationLatex:
      '{\\small \\begin{aligned} \\iota_{X_H}\\omega &= dH, \\;\\det\\mathbf{F}=1 \\\\ \\dot{\\mathbf{\\Pi}} &= \\mathbf{\\Pi} \\times \\mathbf{I}^{-1}\\mathbf{\\Pi} \\end{aligned}}',
    quickCheck: {
      prompt: 'Why do Lie–Poisson trajectories of a torque-free rigid body stay strictly confined to spheres ||Π||² = const in ℝ³?',
      options: [
        'C(Π) = ||Π||² is a Casimir invariant of the so(3)* bracket ({C, f} = 0 for all f), foliating ℝ³ into 2D symplectic leaves',
        'External aerodynamic drag damps the magnitude of angular momentum onto a single sphere',
        'Symplectic geometry prohibits any 3D motion from preserving kinetic energy H',
        'Principal moments of inertia I₁, I₂, I₃ are forced equal inside Poisson manifolds',
      ],
      correctIndex: 0,
      explanation: 'Because C = ||Π||² lies in the null space of the Lie–Poisson tensor, dC/dt = {C, H} = 0 identically for every Hamiltonian H(Π).',
    },
  },
  {
    id: 'vgm-action-angle-phases',
    chapterId: 'variational-geometric-mechanics',
    title: 'Action-Angle Tori & Hannay Geometric Phases Lab',
    shortTitle: 'Action-Angle & Phases',
    summary:
      'Explore rational vs. quasi-periodic winding on Liouville–Arnold invariant tori (I, θ) alongside Foucault–Hannay spherical parallel-transport holonomy.',
    dimension: '2D',
    learningObjectives: [
      'Distinguish periodic torus orbits (rational ω₁/ω₂) from ergodic quasi-periodic orbits that densely fill T² when ω₁/ω₂ is irrational.',
      'Measure spherical holonomy ΔΦ = −2π(1 − cos θ₀) around closed latitude cones and confirm independence from loop traversal rate.',
    ],
    relatedTopics: [
      'Integrability and action-angle coordinates',
      'Geometric phases',
    ],
    keyEquationLatex:
      '{\\small \\begin{aligned} I_k &= \\frac{1}{2\\pi}\\oint p\\,dq \\\\ \\Delta\\Phi &= -2\\pi(1 - \\cos\\theta_0) \\end{aligned}}',
    quickCheck: {
      prompt: 'When an integrable system’s parameters complete a slow closed loop returning to their initial state, what determines the geometric Hannay angle Δθ_H?',
      options: [
        'The enclosed parameter-space flux (or spherical solid angle Ω) independent of how slowly the loop is traversed',
        'The total elapsed clock time T multiplied by the instantaneous oscillation frequency ω₀',
        'Non-conservative viscous damping accumulated over the cycle',
        'Only the initial angle θ(0) at the start of the experiment',
      ],
      correctIndex: 0,
      explanation: 'Hannay angles equal line integrals ∮ A_H·dR = ∬ dA_H, making them strictly geometric and reparameterization-invariant.',
    },
  },
  {
    id: 'em-intro-charge-conservation',
    chapterId: 'em-intro',
    title: 'Charge Quantization, Transfer & Conduction Lab',
    shortTitle: 'Charge & Conduction',
    summary:
      'Snap free charge to elementary units ±e, balance two-sphere contact charge conservation, and inspect mobile electron density n_e across insulators, silicon semiconductors, and metals.',
    dimension: '2D',
    learningObjectives: [
      'Verify q = ne quantization and exact total charge conservation Q_tot = Q_A + Q_B during contact equalization.',
      'Compare how carrier density n_e and mobility determine conductivity across copper, silicon, and glass.',
    ],
    relatedTopics: [
      'Electric charge and its properties',
      'Conductors, insulators, and semiconductors',
      'Quantization of electric charge',
      'Conservation of electric charge',
    ],
    keyEquationLatex:
      '{\\small \\begin{aligned} q &= n\\,e, \\quad Q_{\\text{eq}} = \\frac{Q_A + Q_B}{2} \\\\ \\sigma &= n_e e \\mu_e + n_h e \\mu_h \\end{aligned}}',
    quickCheck: {
      prompt: 'Two identical conducting spheres carrying +12e and −4e are briefly touched and separated. What charge remains on each sphere?',
      options: [
        '+4e on each sphere (conserving total net charge +8e)',
        '+8e on each sphere',
        '+16e on one sphere and −8e on the other',
        '0e on both spheres because opposite charges annihilate',
      ],
      correctIndex: 0,
      explanation: 'Total charge Q_tot = +12e − 4e = +8e is conserved and splits equally between identical conducting spheres.',
    },
  },
  {
    id: 'em-intro-coulomb-lorentz',
    chapterId: 'em-intro',
    title: 'Coulomb Interaction & Lorentz Dynamics Lab',
    shortTitle: 'Coulomb & Lorentz',
    summary:
      'Integrate live particle trajectories in crossed E_y and B_z fields alongside exact inverse-square Coulomb-vs.-gravity force magnitude comparisons.',
    dimension: '2D',
    learningObjectives: [
      'Predict E × B drift cycloids, Larmor cyclotron circles, and straight-line velocity selection at v_x = E_y / B_z.',
      'Quantify why electrostatic repulsion overwhelms Newtonian gravity at atomic and subatomic scales.',
    ],
    relatedTopics: [
      'Electric and magnetic phenomena',
      'Coulomb interaction',
      'Electromagnetic interactions',
    ],
    keyEquationLatex:
      '{\\small \\begin{aligned} \\mathbf{F} &= q(\\mathbf{E} + \\mathbf{v}\\times\\mathbf{B}) \\\\ \\frac{F_E}{F_G} &= \\frac{k_e q_1 q_2}{G m_1 m_2} \\end{aligned}}',
    quickCheck: {
      prompt: 'A charge q enters crossed uniform fields E = E_y ĵ and B = B_z k̂ with velocity v = (E_y/B_z) î. What path does it follow?',
      options: [
        'A straight horizontal line because electric force qE_y cancels magnetic force −qv_x B_z',
        'A tight closed circle of radius mv/(qB_z)',
        'Parabolic upward acceleration independent of B_z',
        'Immediate deceleration to rest',
      ],
      correctIndex: 0,
      explanation: 'Since v × B = (v_x î) × (B_z k̂) = −v_x B_z ĵ, choosing v_x = E_y/B_z makes F_y = q(E_y − v_x B_z) = 0.',
    },
  },
  {
    id: 'em-intro-units-constants',
    chapterId: 'em-intro',
    title: 'SI Dimensions & Electromagnetic Constants Lab',
    shortTitle: 'SI Units & Constants',
    summary:
      'Audit SI base-exponent decompositions [M, L, T, I] across q, E, B, Φ_B, and R, and synthesize vacuum speed c = 1/√(μ₀ε₀) and free-space impedance Z₀ = √(μ₀/ε₀).',
    dimension: '2D',
    learningObjectives: [
      'Verify dimensional identities such as [V]/[A] = [Ω] and [L/R] = [s] using the four electromagnetic base units kg, m, s, A.',
      'Observe how shifting relative permittivity ε_r and permeability μ_r alters medium wave speed v = c/√(ε_r μ_r) and impedance Z = Z₀√(μ_r/ε_r).',
    ],
    relatedTopics: [
      'Fundamental electromagnetic quantities',
      'SI units and dimensions',
      'Electromagnetic constants',
    ],
    keyEquationLatex:
      '{\\small \\begin{aligned} c &= \\frac{1}{\\sqrt{\\mu_0\\varepsilon_0}}, \\quad Z_0 = \\sqrt{\\frac{\\mu_0}{\\varepsilon_0}} \\\\ [\\Omega] &= \\text{kg}\\cdot\\text{m}^2\\cdot\\text{s}^{-3}\\cdot\\text{A}^{-2} \\end{aligned}}',
    quickCheck: {
      prompt: 'Which combination of vacuum permeability μ₀ and vacuum permittivity ε₀ has SI dimensions of electrical resistance (Ω)?',
      options: [
        '√(μ₀/ε₀) = Z₀ ≈ 376.73 Ω',
        '1 / √(μ₀ε₀)',
        'μ₀ ε₀',
        '√(ε₀/μ₀)',
      ],
      correctIndex: 0,
      explanation: 'Since [E] = V/m and [H] = A/m, their ratio E/H = √(μ₀/ε₀) carries units of V/A = Ω.',
    },
  },
  {
    id: 'em-intro-relativistic-fields',
    chapterId: 'em-intro',
    title: 'Micro–Macro Averaging & Relativistic Fields Lab',
    shortTitle: 'Micro–Macro & Relativity',
    summary:
      'Contrast smooth macroscopic fields against atomic lattice fluctuations, then boost frame speed β = v/c to watch static E fields mix into moving-frame magnetic fields B′ and invariant |E|² − c²|B|² stay locked.',
    dimension: '2D',
    learningObjectives: [
      'Transform perpendicular E and B components under Lorentz boosts and confirm invariance of |E|² − c²|B|² and E·B.',
      'Observe relativistic pancake compression of a fast-moving point charge’s electric field lines.',
    ],
    relatedTopics: [
      'Scope of classical electromagnetism',
      'Microscopic and macroscopic descriptions',
      'Classical and relativistic electromagnetism',
    ],
    keyEquationLatex:
      '{\\small \\begin{aligned} \\mathbf{E}\'_\\perp &= \\gamma(\\mathbf{E}_\\perp + \\mathbf{v}\\times\\mathbf{B}) \\\\ |\\mathbf{E}\'|^2 - c^2|\\mathbf{B}\'|^2 &= |\\mathbf{E}|^2 - c^2|\\mathbf{B}|^2 \\end{aligned}}',
    quickCheck: {
      prompt: 'In frame S, a region has a purely electric field E = E_y ĵ and zero magnetic field (B = 0). What does an observer moving along +x at speed v measure?',
      options: [
        'Both a boosted electric field E′_y = γE_y and a nonzero magnetic field B′_z = −γ(v/c²)E_y',
        'Still zero magnetic field because B = 0 is Lorentz-invariant',
        'Zero electric field at any speed v > 0',
        'A purely longitudinal magnetic field B′_x along the boost axis',
      ],
      correctIndex: 0,
      explanation: 'Lorentz transformation mixes space and time components of F^{μν}, generating B′_⊥ = −(γ/c²)(v × E) whenever v is perpendicular to E.',
    },
  },
  {
    id: 'em-math-vector-calculus',
    chapterId: 'em-math-tools',
    title: 'Vector Calculus & Integral Theorems Lab',
    shortTitle: 'Vector Calculus & Theorems',
    summary:
      'Explore equipotential contours, gradients, divergence, and curl across 2D vector fields while checking Gauss’s Divergence Theorem and Stokes’/Green’s Theorem directly over variable circular loops.',
    dimension: '2D',
    learningObjectives: [
      'Contrast irrotational source fields (∇·F > 0, ∇×F = 0) against divergence-free vortex fields (∇·F = 0, ∇×F ≠ 0).',
      'Verify numerically that closed-loop normal flux matches integrated area divergence and tangential circulation matches integrated curl.',
    ],
    relatedTopics: [
      'Gradient of scalar fields',
      'Divergence of vector fields',
      'Curl of vector fields',
      "Divergence theorem (Gauss's theorem)",
      "Stokes' theorem",
      "Green's theorem",
    ],
    keyEquationLatex:
      '{\\small \\begin{aligned} \\oint_{\\partial D} \\mathbf{F}\\cdot\\hat{n}\\,ds &= \\iint_D (\\nabla\\cdot\\mathbf{F})\\,dA \\\\ \\oint_{\\partial D} \\mathbf{F}\\cdot d\\mathbf{l} &= \\iint_D (\\nabla\\times\\mathbf{F})_z\\,dA \\end{aligned}}',
    quickCheck: {
      prompt: 'For a pure vortex field F = k(−y x̂ + x ŷ) around a circular disk of radius R = 2 m, which integral theorem gives a nonzero value?',
      options: [
        'Stokes’/Green’s circulation integral ∮ F · dl = ∬ (∇ × F)_z dA = 8πk',
        'Gauss’s flux integral ∮ F · n̂ ds = ∬ (∇ · F) dA',
        'Both flux and circulation vanish identically',
        'Neither theorem applies to closed disks',
      ],
      correctIndex: 0,
      explanation:
        'A swirling vortex has zero divergence (zero net outward flux) but constant curl (∇×F)_z = 2k, yielding circulation 2k(πR²) = 8πk.',
    },
  },
  {
    id: 'em-math-coordinates',
    chapterId: 'em-math-tools',
    title: 'Orthogonal Curvilinear Coordinates & Metrics Lab',
    shortTitle: 'Curvilinear Coordinates',
    summary:
      'Rotate through Cartesian (x, y, z), cylindrical (ρ, φ, z), and spherical (r, θ, φ) coordinates to track local orthonormal triads, metric scale factors (h₁, h₂, h₃), and Jacobian volume factors.',
    dimension: '3D',
    learningObjectives: [
      'Visualize how cylindrical (ρ̂, φ̂) and spherical (r̂, θ̂, φ̂) unit vectors rotate smoothly with position.',
      'Calculate scale factors h₁, h₂, h₃ and volume Jacobians dτ = h₁h₂h₃ dq₁dq₂dq₃ at arbitrary angles.',
    ],
    relatedTopics: [
      'Volume integrals',
      'Orthogonal curvilinear coordinates',
      'Cartesian coordinates',
      'Cylindrical coordinates',
      'Spherical coordinates',
    ],
    keyEquationLatex:
      '{\\small \\begin{aligned} h_i &= \\left|\\frac{\\partial\\mathbf{r}}{\\partial q_i}\\right| \\\\ d\\tau &= h_1 h_2 h_3\\,dq_1\\,dq_2\\,dq_3 \\end{aligned}}',
    quickCheck: {
      prompt: 'As polar colatitude θ approaches 0° (the north +z pole) at fixed spherical radius r = 3 m, what happens to azimuthal scale factor h_φ = r sin θ?',
      options: [
        'h_φ shrinks to 0 because circles of constant latitude collapse onto the z-axis',
        'h_φ grows to infinity',
        'h_φ remains fixed at 3 m',
        'h_r drops to zero while h_φ stays constant',
      ],
      correctIndex: 0,
      explanation:
        'Azimuthal circles around the z-axis have radius ρ = r sin θ, which vanishes cleanly at the poles θ = 0 and θ = π.',
    },
  },
  {
    id: 'em-math-delta-fourier-phasor',
    chapterId: 'em-math-tools',
    title: 'Dirac Delta, Fourier Harmonics & Complex Phasors Lab',
    shortTitle: 'Delta, Fourier & Phasors',
    summary:
      'Narrow a nascent Gaussian delta function δε(x − x₀) to verify unit area and sifting, synthesize square/sawtooth/triangle waveforms via orthogonal Fourier harmonics, and sum rotating complex phasors.',
    dimension: '2D',
    learningObjectives: [
      'Confirm that shrinking ε concentrates δε(x − x₀) onto f(x₀) while δ(a(x − x₀)) divides the integral by |a|.',
      'Inspect Gibbs overshoots and Parseval power convergence across harmonic order N, alongside Argand phasor addition.',
    ],
    relatedTopics: [
      'Delta function and its properties',
      'Fourier series and Fourier transforms',
      'Complex numbers and phasors',
    ],
    keyEquationLatex:
      '{\\footnotesize \\begin{aligned} \\int f(x)\\delta(x-x_0)\\,dx &= f(x_0) \\\\ E(t) &= \\operatorname{Re}[\\tilde{E}\\,e^{j\\omega t}] \\end{aligned}}',
    quickCheck: {
      prompt: 'When summing a truncated Fourier sine series for a discontinuous square wave, what happens near the jump as harmonics N increase?',
      options: [
        'Mean-square error and Parseval power converge smoothly, while an ~9% Gibbs overshoot spike narrows toward the jump',
        'The overshoot grows linearly to infinity with N',
        'Even harmonics dominate over odd harmonics',
        'Total energy drops to zero as N grows',
      ],
      correctIndex: 0,
      explanation:
        'Discontinuous jumps always exhibit the ~9% Gibbs overshoot peak right beside the discontinuity, even as integrated L² error shrinks to zero.',
    },
  },
  {
    id: 'em-math-helmholtz-bvp',
    chapterId: 'em-math-tools',
    title: 'Helmholtz Decomposition & Laplace/Poisson BVP Lab',
    shortTitle: 'Helmholtz & BVP',
    summary:
      'Solve 2D Laplace (∇²V = 0) and Poisson (∇²V = −ρ/ε₀) boundary-value grids via iterative relaxation and decompose mixed vector fields into L²-orthogonal irrotational and solenoidal sectors.',
    dimension: '2D',
    learningObjectives: [
      'Verify Laplace’s mean-value property inside a grounded cavity and see how interior charge ρ raises an electrostatic potential dome.',
      'Adjust irrotational (−∇U) and solenoidal (∇×W) weights to verify exact orthogonality in Helmholtz decomposition.',
    ],
    relatedTopics: [
      'Laplacian operator',
      'Tensor notation',
      'Helmholtz theorem',
      'Boundary-value problems',
      'Laplace and Poisson differential equations',
    ],
    keyEquationLatex:
      '{\\small \\begin{aligned} \\mathbf{F} &= -\\nabla U + \\nabla\\times\\mathbf{W} \\\\ \\nabla^2 V &= -\\frac{\\rho}{\\varepsilon_0} \\end{aligned}}',
    quickCheck: {
      prompt: 'When solving Laplace’s equation (ρ = 0) inside a square box with top plate at V_top = 16 V and three walls grounded at 0 V, what happens to center potential V_center if we also turn on negative interior charge ρ < 0?',
      options: [
        'V_center drops below the charge-free Laplace value of 4.0 V because ∇²V = −ρ/ε₀ > 0 pulls potential downward',
        'V_center jumps above 16 V',
        'V_center stays fixed at 4.0 V regardless of ρ',
        'All four walls flip to 16 V',
      ],
      correctIndex: 0,
      explanation:
        'Negative interior charge gives positive curvature ∇²V > 0, creating a downward potential dip relative to surrounding walls.',
    },
  },
  {
    id: 'em-coulomb-charge-charging',
    chapterId: 'em-coulomb',
    title: 'Quantization, Conservation & Charging Mechanisms Lab',
    shortTitle: 'Charge & Charging',
    summary:
      'Step electron imbalances along discrete Millikan quantum rungs q = n·e and compare triboelectric friction, equipotential sphere conduction, and grounded induction.',
    dimension: '2D',
    learningObjectives: [
      'Verify discrete quantization q = n·e and electron mass shift Δm = −n m_e.',
      'Track exact closed-system charge conservation across friction, unequal-radius conduction sharing, and grounded induction.',
    ],
    relatedTopics: [
      'Electric charge',
      'Properties of electric charge',
      'Quantization of charge',
      'Conservation of charge',
      'Charging by friction',
      'Charging by conduction',
      'Charging by induction',
    ],
    keyEquationLatex:
      '{\\small \\begin{aligned} q &= n\\,e \\\\ q_B\' &= \\frac{R_B}{R_A + R_B}(q_A + q_B) \\end{aligned}}',
    quickCheck: {
      prompt: 'When a +12 μC conducting sphere of radius R touches a neutral conducting sphere of radius 2R, how does total charge split at equilibrium?',
      options: [
        '+4 μC on the radius-R sphere and +8 μC on the radius-2R sphere so both reach equal potential V = k_e q / R',
        '+6 μC on each sphere because charge always splits half-and-half regardless of radius',
        '+12 μC stays on the original sphere',
        '+9.6 μC on the radius-R sphere and +2.4 μC on the 2R sphere',
      ],
      correctIndex: 0,
      explanation: 'Equating V_A = k_e q_A\'/R = V_B = k_e q_B\'/(2R) demands q_B\' = 2 q_A\', splitting +12 μC into +4 μC and +8 μC.',
    },
  },
  {
    id: 'em-coulomb-point-superposition',
    chapterId: 'em-coulomb',
    title: "Vector Coulomb's Law & Multi-Charge Superposition Lab",
    shortTitle: 'Vector & Superposition',
    summary:
      'Adjust source charges q₁, q₂ and target position (x₀, y₀) to visualize pairwise force vectors F₁₀, F₂₀, parallelogram construction, and resultant F_net.',
    dimension: '2D',
    learningObjectives: [
      'Verify inverse-square attenuation and automatic attractive/repulsive direction reversal from signed products q₁ q₀.',
      'Observe lateral component cancellation on symmetry axes and vector parallelogram summation in 2D space.',
    ],
    relatedTopics: [
      "Coulomb's law",
      "Vector form of Coulomb's law",
      'Superposition principle',
      'Forces between multiple point charges',
    ],
    keyEquationLatex:
      '{\\small \\begin{aligned} \\mathbf{F}_{10} &= \\frac{k_e q_1 q_0 (\\mathbf{r}_0 - \\mathbf{r}_1)}{|\\mathbf{r}_0 - \\mathbf{r}_1|^3} \\\\ \\mathbf{F}_{\\text{net}} &= \\mathbf{F}_{10} + \\mathbf{F}_{20} \\end{aligned}}',
    quickCheck: {
      prompt: 'With q₁ = +4 μC at (−1.4, +1.0) m and q₂ = +4 μC at (−1.4, −1.0) m, where does F_net point when q₀ = +2 μC sits on the x-axis (y₀ = 0)?',
      options: [
        'Purely along +x̂ because symmetric vertical pushes F₁₀,y and F₂₀,y cancel identically',
        'Purely along +ŷ toward the upper source charge',
        'Zero everywhere along the x-axis',
        'At 45 degrees above the x-axis',
      ],
      correctIndex: 0,
      explanation: 'Mirror symmetry across y = 0 makes y-components equal and opposite, leaving only the doubled horizontal push along +x̂.',
    },
  },
  {
    id: 'em-coulomb-continuous-distributions',
    chapterId: 'em-coulomb',
    title: 'Continuous Charge Integration Lab (Line λ, Surface σ, Volume ρ)',
    shortTitle: 'Continuous λ/σ/ρ',
    summary:
      'Compare numerical slice integration against closed-form Coulomb formulas for a finite charged rod, circular ring/disk, hollow spherical shell, and uniform solid sphere.',
    dimension: '2D/3D',
    learningObjectives: [
      'See horizontal differential pairs dF_x cancel along a finite rod bisector while dF_y integrates cleanly.',
      'Compare the axial ring peak at z = R/√2, constant near-sheet disk force, and Shell Theorem zero interior shell force vs. linear solid-sphere force.',
    ],
    relatedTopics: [
      'Electric force in continuous charge distributions',
      'Line charge distributions',
      'Surface charge distributions',
      'Volume charge distributions',
    ],
    keyEquationLatex:
      '{\\small \\begin{aligned} F_{\\text{rod}} &= \\frac{k_e q_0 Q}{y\\sqrt{y^2 + (L/2)^2}} \\\\ F_{\\text{disk}} &= \\frac{q_0\\sigma}{2\\varepsilon_0}\\left(1 - \\frac{|z|}{\\sqrt{R^2+z^2}}\\right) \\end{aligned}}',
    quickCheck: {
      prompt: 'Using the Shell Theorem slider in Sphere mode, how does force inside a hollow spherical shell (r < R) differ from inside a uniform solid sphere?',
      options: [
        'A hollow shell produces F = 0 everywhere inside (r < R), whereas a uniform solid sphere grows linearly F ∝ r from the center',
        'Both produce zero force everywhere inside r < R',
        'A hollow shell produces 1/r^2 force inside while a solid sphere produces zero',
        'Both peak at infinity as r approaches zero',
      ],
      correctIndex: 0,
      explanation: 'Zero charge lies enclosed inside r < R for a hollow shell (F = 0), whereas enclosed charge Q(r/R)^3 inside a solid sphere yields linear force F ∝ r.',
    },
  },
  {
    id: 'em-coulomb-equilibrium-apps',
    chapterId: 'em-coulomb',
    title: 'Electrostatic Equilibrium, Hanging Spheres & Inkjet Lab',
    shortTitle: 'Equilibrium & Apps',
    summary:
      'Locate collinear 3-charge Earnshaw saddle equilibria, solve hanging charged pith-ball tension-Coulomb angles, and steer inkjet micro-droplets through deflection plates.',
    dimension: '2D',
    learningObjectives: [
      'Locate zero-force balance points between same-sign and opposite-sign collinear source pairs.',
      'Solve string-stabilized pith-ball angles and compute parabolic plate deflection + drift magnification.',
    ],
    relatedTopics: [
      'Electrostatic equilibrium',
      "Applications of Coulomb's law",
    ],
    keyEquationLatex:
      '{\\small \\begin{aligned} x_{\\text{eq}} &= \\frac{d}{1 + \\sqrt{q_2/q_1}} \\\\ Y_{\\text{tot}} &= \\frac{q E L}{m v_0^2}\\left(\\frac{L}{2} + D\\right) \\end{aligned}}',
    quickCheck: {
      prompt: 'In the inkjet plate deflection mode, what happens to final screen deflection Y_tot if horizontal droplet speed v₀ is doubled while field E stays fixed?',
      options: [
        'Y_tot shrinks to 1/4 of its prior value because deflection scales inversely with v₀²',
        'Y_tot halves linearly with 1/v₀',
        'Y_tot doubles because kinetic energy quadruples',
        'Y_tot stays unchanged because transit distance L is constant',
      ],
      correctIndex: 0,
      explanation: 'Transit time t = L/v₀ halves, so both y_exit ∝ t² and exit slope v_y/v₀ ∝ E L / v₀² shrink by factor 1/4.',
    },
  },
  {
    id: 'em-ef-point-superposition',
    chapterId: 'em-electric-field',
    title: 'Point Charge & Superposition Field Lab',
    shortTitle: 'Point & Superposition E',
    summary:
      'Manipulate two source charges and a live test probe P on the xy-plane to inspect vector superposition, test-charge force F = q₀E, and equilibrium null points.',
    dimension: '2D',
    learningObjectives: [
      'Relate electric field intensity E(r) to the force per unit positive test charge F = q₀E.',
      'Compare individual source contributions E₁, E₂ with the net resultant field E_net and field magnitude contours.',
    ],
    relatedTopics: [
      'Concept of electric field',
      'Electric field intensity',
      'Electric field due to a point charge',
      'Electric field due to multiple charges',
      'Superposition of electric fields',
    ],
    keyEquationLatex:
      '{\\footnotesize \\begin{aligned} \\mathbf{E}_{\\text{net}} &= \\sum_{i=1}^2 \\frac{k_e q_i (\\mathbf{r}-\\mathbf{r}_i)}{|\\mathbf{r}-\\mathbf{r}_i|^3} \\\\ \\mathbf{F} &= q_0\\mathbf{E}_{\\text{net}} \\end{aligned}}',
    quickCheck: {
      prompt: 'At a probe point P in a two-charge field, how does E_net change if you triple the positive test charge q₀ without moving q₁ or q₂?',
      options: [
        'E_net stays unchanged while force F triples',
        'Both E_net and force F triple',
        'E_net drops to 1/3 while force F stays constant',
        'E_net reverses direction when q₀ exceeds q₁',
      ],
      correctIndex: 0,
      explanation: 'Electric field intensity E depends solely on source charges and position; doubling or tripling test charge q₀ only scales F = q₀E.',
    },
  },
  {
    id: 'em-ef-continuous-distributions',
    chapterId: 'em-electric-field',
    title: 'Continuous Distributions Field Lab',
    shortTitle: 'Continuous E-Fields',
    summary:
      'Switch between uniformly charged rod, ring, disk, infinite line, infinite plane sheet, and insulating/conducting sphere geometries to compare analytic field laws and axial profiles.',
    dimension: '2D',
    learningObjectives: [
      'Compare finite rod, ring, and disk formulas against their infinite-line and infinite-sheet asymptotic limits.',
      'Distinguish linear interior growth E ∝ r inside a uniform insulating sphere from 1/r² exterior falloff and conductor interior zero.',
    ],
    relatedTopics: [
      'Electric field of continuous charge distributions',
      'Electric field of a uniformly charged rod',
      'Electric field of a circular ring',
      'Electric field of a uniformly charged disk',
      'Electric field of an infinite line charge',
      'Electric field of an infinite plane sheet',
      'Electric field of spherical charge distributions',
    ],
    keyEquationLatex:
      '{\\footnotesize \\begin{aligned} E_{\\text{ring}} &= \\frac{k_e Q z}{(z^2+R^2)^{3/2}} \\\\ E_{\\text{disk}} &= \\frac{\\sigma}{2\\varepsilon_0}\\!\\left(1-\\frac{z}{\\sqrt{z^2+R^2}}\\right) \\\\ E_{\\text{line}} &= \\frac{\\lambda}{2\\pi\\varepsilon_0 r},\\; E_{\\text{in}} = \\frac{k_e Q r}{R^3} \\end{aligned}}',
    quickCheck: {
      prompt: 'For a uniformly charged circular ring of radius R, at what axial distance z does |E_z| reach its maximum?',
      options: [
        'At z = R / √2 ≈ 0.707 R',
        'At z = 0 right at the center of the ring',
        'At z = R equal to the ring radius',
        'At z = √2 R beyond the ring radius',
      ],
      correctIndex: 0,
      explanation: 'Setting d/dz [z (z² + R²)⁻³/²] = 0 yields R² − 2z² = 0, giving z = R / √2.',
    },
  },
  {
    id: 'em-ef-dipole-dynamics',
    chapterId: 'em-electric-field',
    title: 'Electric Dipole Field, Torque & Gradient Lab',
    shortTitle: 'Dipole & Torque',
    summary:
      'Inspect exact and far-field dipole vectors on axial, equatorial, and general polar angles, measure restoring torque τ = p × E in uniform fields, and observe gradient pull F = p ∂E/∂x.',
    dimension: '2D',
    learningObjectives: [
      'Verify why axial dipole fields are twice as strong as equatorial dipole fields at equal distance r >> d.',
      'Compute dipole torque τ = pE sinθ, potential energy U = −pE cosθ, and net translational pull in nonuniform field gradients.',
    ],
    relatedTopics: [
      'Electric dipole',
      'Electric field of a dipole',
      'Electric field on axial and equatorial lines',
      'Electric dipole in a uniform electric field',
      'Electric dipole in a nonuniform electric field',
    ],
    keyEquationLatex:
      '{\\footnotesize \\begin{aligned} E_{\\text{ax}} &\\approx \\frac{2k_e p}{r^3},\\quad E_{\\text{eq}} \\approx \\frac{k_e p}{r^3} \\\\ \\tau &= -pE\\sin\\theta,\\; U = -pE\\cos\\theta \\\\ F_x &= p\\cos\\theta\\,\\frac{\\partial E_x}{\\partial x} \\end{aligned}}',
    quickCheck: {
      prompt: 'An electric dipole is oriented perpendicular to a uniform electric field (θ = 90°). What are the net force and net torque magnitude on it?',
      options: [
        'Net force is zero; torque magnitude is maximum (τ = pE)',
        'Both net force and net torque are zero',
        'Net force is qE along E; torque is zero',
        'Potential energy U = −pE is at its minimum',
      ],
      correctIndex: 0,
      explanation: 'Equal and opposite forces ±qE cancel in a uniform field (F_net = 0), while lever arm sin 90° = 1 maximizes torque τ = pE.',
    },
  },
  {
    id: 'em-ef-lines-flux',
    chapterId: 'em-electric-field',
    title: 'Field Lines, Equipotentials & Electric Flux Lab',
    shortTitle: 'Field Lines & Flux',
    summary:
      'Trace streamlines and equipotential contours for asymmetric charge pairs (seeing field-line density rules and zero-crossing topology) or tilt a planar area element to measure electric flux Φₑ = E A cosθ.',
    dimension: '2D',
    learningObjectives: [
      'Observe how field lines originate on + charges, terminate on − charges in proportion to |q|, and cross equipotential contours orthogonally.',
      'Relate tilted area projection A_eff = A cosθ directly to electric flux Φₑ = E A cosθ.',
    ],
    relatedTopics: [
      'Electric field lines',
      'Properties of electric field lines',
      'Electric flux',
      'Electric field visualization',
    ],
    keyEquationLatex:
      '{\\footnotesize \\begin{aligned} \\Phi_E &= \\mathbf{E}\\cdot\\mathbf{A} = E A\\cos\\theta \\\\ \\frac{N_1}{N_2} &= \\frac{|q_1|}{|q_2|} \\end{aligned}}',
    quickCheck: {
      prompt: 'If a flat square loop of area A is rotated until its plane lies parallel to a uniform electric field E, what is the electric flux Φₑ through it?',
      options: [
        'Zero, because the normal vector n̂ is at θ = 90° to E (cos 90° = 0)',
        'Maximum (+EA), because the entire loop sits inside the field',
        'Half maximum (0.5 EA)',
        'Infinite, because field lines skim the whole surface',
      ],
      correctIndex: 0,
      explanation: 'Flux counts field lines piercing the surface along its normal n̂; when the surface is edge-on (θ = 90°), zero lines pass through.',
    },
  },
];

export const TOPICS: TopicItem[] = [
  ...VECTORS_TOPICS,
  ...KINEMATICS_TOPICS,
  ...KINEMATICS_2D_TOPICS,
  ...CIRCULAR_MOTION_TOPICS,
  ...NEWTONS_LAWS_TOPICS,
  ...COMMON_FORCES_TOPICS,
  ...WORK_ENERGY_TOPICS,
  ...MOMENTUM_TOPICS,
  ...ROTATIONAL_TOPICS,
  ...TORQUE_ANGULAR_TOPICS,
  ...MOMENT_INERTIA_TOPICS,
  ...RIGID_BODY_TOPICS,
  ...STATICS_TOPICS,
  ...ELASTICITY_TOPICS,
  ...GRAVITATION_TOPICS,
  ...CENTRAL_FORCE_TOPICS,
  ...ORBITAL_MECHANICS_TOPICS,
  ...SHM_TOPICS,
  ...DAMPED_FORCED_TOPICS,
  ...COUPLED_OSCILLATIONS_TOPICS,
  ...MECHANICAL_WAVES_TOPICS,
  ...ACCELERATING_FRAMES_TOPICS,
  ...CALCULUS_VARIATIONS_TOPICS,
  ...LAGRANGIAN_MECHANICS_TOPICS,
  ...SYMMETRY_CONSERVATION_TOPICS,
  ...HAMILTONIAN_MECHANICS_TOPICS,
  ...PERTURBATION_THEORY_TOPICS,
  ...NONLINEAR_DYNAMICS_TOPICS,
  ...CONTINUUM_MECHANICS_TOPICS,
  ...SPECIAL_RELATIVITY_TOPICS,
  ...STATISTICAL_MECHANICS_TOPICS,
  ...NUMERICAL_METHODS_TOPICS,
  ...MOLECULAR_DYNAMICS_TOPICS,
  ...CELESTIAL_MECHANICS_TOPICS,
  ...ADVANCED_RIGID_BODY_TOPICS,
  ...CONTACT_IMPACT_TOPICS,
  ...OSCILLATING_COUPLED_TOPICS,
  ...VARIATIONAL_GEOMETRIC_TOPICS,
  ...EM_INTRO_TOPICS,
  ...EM_MATH_TOOLS_TOPICS,
  ...EM_COULOMB_TOPICS,
  ...EM_ELECTRIC_FIELD_TOPICS,
];
export const PRACTICE_QUESTIONS: PracticeQuestion[] = [
  ...VECTORS_EXERCISES,
  ...KINEMATICS_EXERCISES,
  ...KINEMATICS_2D_EXERCISES,
  ...CIRCULAR_MOTION_EXERCISES,
  ...NEWTONS_LAWS_EXERCISES,
  ...COMMON_FORCES_EXERCISES,
  ...WORK_ENERGY_EXERCISES,
  ...MOMENTUM_EXERCISES,
  ...ROTATIONAL_EXERCISES,
  ...TORQUE_ANGULAR_EXERCISES,
  ...MOMENT_INERTIA_EXERCISES,
  ...RIGID_BODY_EXERCISES,
  ...STATICS_EXERCISES,
  ...ELASTICITY_EXERCISES,
  ...GRAVITATION_EXERCISES,
  ...CENTRAL_FORCE_EXERCISES,
  ...ORBITAL_MECHANICS_EXERCISES,
  ...SHM_EXERCISES,
  ...DAMPED_FORCED_EXERCISES,
  ...COUPLED_OSCILLATIONS_EXERCISES,
  ...MECHANICAL_WAVES_EXERCISES,
  ...ACCELERATING_FRAMES_EXERCISES,
  ...CALCULUS_VARIATIONS_EXERCISES,
  ...LAGRANGIAN_MECHANICS_EXERCISES,
  ...SYMMETRY_CONSERVATION_EXERCISES,
  ...HAMILTONIAN_MECHANICS_EXERCISES,
  ...PERTURBATION_THEORY_EXERCISES,
  ...NONLINEAR_DYNAMICS_EXERCISES,
  ...CONTINUUM_MECHANICS_EXERCISES,
  ...SPECIAL_RELATIVITY_EXERCISES,
  ...STATISTICAL_MECHANICS_EXERCISES,
  ...NUMERICAL_METHODS_EXERCISES,
  ...MOLECULAR_DYNAMICS_EXERCISES,
  ...CELESTIAL_MECHANICS_EXERCISES,
  ...ADVANCED_RIGID_BODY_EXERCISES,
  ...CONTACT_IMPACT_EXERCISES,
  ...OSCILLATING_COUPLED_EXERCISES,
  ...VARIATIONAL_GEOMETRIC_EXERCISES,
  ...EM_INTRO_EXERCISES,
  ...EM_MATH_TOOLS_EXERCISES,
  ...EM_COULOMB_EXERCISES,
  ...EM_ELECTRIC_FIELD_EXERCISES,
];

export function getSubjectById(id: string): SubjectItem | undefined {
  return SUBJECTS.find((s) => s.id === id);
}

export function getChapterById(id: string): ChapterItem | undefined {
  return CHAPTERS.find((c) => c.id === id);
}

export function getTopicsForChapter(chapterId: string): TopicItem[] {
  return TOPICS.filter((t) => t.chapterId === chapterId).sort((a, b) => a.order - b.order);
}

export function getSimulationById(id: SimulationId): SimulationConfig | undefined {
  return SIMULATIONS.find((s) => s.id === id);
}

export function getQuestionsForChapter(chapterId: string): PracticeQuestion[] {
  return PRACTICE_QUESTIONS.filter((q) => q.chapterId === chapterId);
}
