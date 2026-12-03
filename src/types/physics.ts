export type AppRoute =
  | 'home'
  | 'explore'
  | 'subject'
  | 'chapter'
  | 'simulations'
  | 'resources'
  | 'practice'
  | 'tutor'
  | 'about';

export type SimulationId =
  | 'representation'
  | 'addition'
  | 'subtraction'
  | 'resolution'
  | 'unit-vectors'
  | 'dot-product'
  | 'cross-product'
  | 'displacement'
  | 'kinematics-motion'
  | 'kinematics-velocity'
  | 'kinematics-acceleration'
  | 'kinematics-constant-accel'
  | 'kinematics-integrals'
  | 'kinematics2d-vectors'
  | 'kinematics2d-projectile'
  | 'kinematics2d-circular'
  | 'kinematics2d-relative'
  | 'circular-polar-vectors'
  | 'circular-accel-integral'
  | 'circular-angular-3d'
  | 'circular-central-coriolis'
  | 'newton-force-mass'
  | 'newton-inertial-frames'
  | 'newton-impulse-constraints'
  | 'newton-third-law'
  | 'forces-gravity-tension'
  | 'forces-spring-friction'
  | 'forces-drag-terminal'
  | 'forces-pulley-curved'
  | 'energy-work-theorem'
  | 'energy-potential-wells'
  | 'energy-conservation-dissipation'
  | 'energy-power-effective'
  | 'momentum-impulse-conservation'
  | 'momentum-center-of-mass'
  | 'momentum-collisions-1d2d'
  | 'momentum-ballistic-rocket'
  | 'rotational-angular-kinematics'
  | 'rotational-linear-coupling'
  | 'rotational-rolling-motion'
  | 'rotational-relative-motion'
  | 'torque-moment-arm'
  | 'torque-particle-origins'
  | 'torque-angular-impulse'
  | 'torque-conservation-apps'
  | 'inertia-discrete-continuous'
  | 'inertia-theorems-shapes'
  | 'inertia-composite-bodies'
  | 'inertia-products-tensor'
  | 'rb-translation-rolling'
  | 'rb-pendulums'
  | 'rb-gyroscope-top'
  | 'rb-euler-dzhanibekov'
  | 'statics-concurrent-couples'
  | 'statics-centroid-gravity'
  | 'statics-ladder-beam'
  | 'statics-truss-stability'
  | 'elasticity-stress-poisson'
  | 'elasticity-moduli-bulk'
  | 'elasticity-beam-torsion'
  | 'elasticity-buckling'
  | 'grav-universal-field'
  | 'grav-continuous-shapes'
  | 'grav-shell-gauss'
  | 'grav-poisson-binding'
  | 'cf-areal-effective'
  | 'cf-circular-stability'
  | 'cf-binet-laws'
  | 'cf-bertrand-scattering'
  | 'orb-two-body-kepler'
  | 'orb-vis-viva-satellites'
  | 'orb-hohmann-transfer'
  | 'orb-lagrange-tidal'
  | 'shm-kinematics-energy'
  | 'shm-springs-vertical'
  | 'shm-pendulums-coords'
  | 'shm-superposition-lissajous'
  | 'df-damped-regimes'
  | 'df-decrement-q'
  | 'df-forced-resonance'
  | 'df-power-impedance'
  | 'co-two-spring-modes'
  | 'co-eigen-orthogonality'
  | 'co-beats-energy'
  | 'co-chain-continuous'
  | 'mw-traveling-string'
  | 'mw-longitudinal-sound-rods'
  | 'mw-reflection-superposition'
  | 'mw-dispersion-doppler-modes'
  | 'af-translating-elevator'
  | 'af-rotating-frame-kinematics'
  | 'af-platform-puck-fictitious'
  | 'af-earth-foucault-cyclone'
  | 'cv-functionals-variation'
  | 'cv-stationary-action-euler'
  | 'cv-constraints-isoperimetric'
  | 'cv-mechanical-applications';

export interface Vector2D {
  x: number;
  y: number;
}

export interface Vector3D {
  x: number;
  y: number;
  z: number;
}

export interface PolarVector {
  magnitude: number;
  angleDeg: number;
}

export interface SubjectItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  status: 'available' | 'coming-soon';
  chapterIds: string[];
  resourceIds: string[];
  accentColor: string;
}

export interface LearningResource {
  id: string;
  subjectId: string;
  title: string;
  authorOrSource: string;
  type: 'Interactive Textbook' | 'Simulation Suite' | 'Problem Bank';
  description: string;
  chapterIds: string[];
  status: 'available' | 'coming-soon';
}

export interface ChapterModuleRef {
  id: string;
  kind: 'lesson' | 'simulation' | 'exercise-set' | 'demonstration';
  title: string;
  refId: string;
}

export interface ChapterItem {
  id: string;
  subjectId: string;
  resourceId: string;
  number: number;
  title: string;
  summary: string;
  estimatedMinutes: number;
  status: 'available' | 'coming-soon';
  learningObjectives: string[];
  keyEquations: { label: string; latex: string; meaning: string }[];
  topicIds: string[];
  simulationIds: SimulationId[];
  modules: ChapterModuleRef[];
}

export interface WorkedExample {
  title: string;
  problem: string;
  given: string[];
  steps: { explanation: string; math: string }[];
  answer: string;
}

export interface TopicDiagramSpec {
  kind:
    | 'vector-arrow'
    | 'scalar-vs-vector'
    | 'graphical-scale'
    | 'magnitude-direction'
    | 'head-to-tail'
    | 'parallelogram'
    | 'subtraction'
    | 'resolution'
    | 'components'
    | 'unit-vectors'
    | 'displacement'
    | 'dot-product'
    | 'cross-product'
    | 'inclined-plane'
    | 'kinematics-intro'
    | 'position-axis'
    | 'time-interval'
    | 'displacement-1d'
    | 'avg-velocity-secant'
    | 'inst-velocity-tangent'
    | 'avg-acceleration-secant'
    | 'inst-acceleration-tangent'
    | 'constant-accel-trio'
    | 'area-at-graph'
    | 'area-vt-graph'
    | 'indefinite-integral-antiderivative'
    | 'area-function-ftc'
    | 'definite-integral-accel'
    | 'definite-integral-velocity'
    | 'kin2d-intro'
    | 'position-2d'
    | 'displacement-2d'
    | 'avg-velocity-2d'
    | 'inst-velocity-2d'
    | 'acceleration-2d-decomp'
    | 'projectile-axes'
    | 'projectile-parabola'
    | 'projectile-range-height'
    | 'circular-uniform'
    | 'circular-nonuniform'
    | 'relative-velocity-2d'
    | 'central-orbits-scattering'
    | 'polar-unit-vectors'
    | 'chord-velocity-limit'
    | 'circular-radial-tangential'
    | 'example-circular-kinematics'
    | 'ucm-period-frequency'
    | 'geom-radial-accel'
    | 'angular-velocity-rhr'
    | 'example-angular-velocity'
    | 'angular-accel-vector'
    | 'example-angular-integration'
    | 'polar-noncircular-coriolis'
    | 'example-spiral-motion'
    | 'newton-standard-body'
    | 'newton-force-superposition'
    | 'newton-post-equilibrium'
    | 'newton-mass-calibration'
    | 'newton-inertial-frames'
    | 'newton-impulse-momentum'
    | 'newton-constraint-forces'
    | 'newton-third-law-pairs'
    | 'newton-momentum-conservation'
    | 'newton-action-reaction-id'
    | 'newton-fundamental-forces'
    | 'newton-free-body-diagram'
    | 'newton-multiple-force-system'
    | 'newton-applications-incline'
    | 'forces-gravitation'
    | 'forces-weight-normal'
    | 'forces-tension-cables'
    | 'forces-spring-hooke'
    | 'forces-static-friction'
    | 'forces-kinetic-friction'
    | 'forces-rolling-friction'
    | 'forces-fluid-drag'
    | 'forces-linear-drag'
    | 'forces-quadratic-drag'
    | 'forces-terminal-velocity'
    | 'forces-inclined-plane'
    | 'forces-connected-bodies'
    | 'forces-pulley-system'
    | 'forces-atwood-machine'
    | 'forces-curved-surfaces'
    | 'forces-contact-constraints'
    | 'energy-definition-work'
    | 'energy-constant-work'
    | 'energy-variable-work'
    | 'energy-line-integral'
    | 'energy-kinetic'
    | 'energy-work-theorem'
    | 'energy-conservative-paths'
    | 'energy-potential-general'
    | 'energy-gravitational-pe'
    | 'energy-elastic-pe'
    | 'energy-pe-diagram'
    | 'energy-equilibrium-stability'
    | 'energy-conservation-mech'
    | 'energy-dissipative-forces'
    | 'energy-power-efficiency'
    | 'energy-methods-mechanics'
    | 'energy-effective-potential'
    | 'mom-linear-momentum'
    | 'mom-impulse'
    | 'mom-impulse-theorem'
    | 'mom-conservation'
    | 'mom-center-of-mass'
    | 'mom-cm-motion'
    | 'mom-cm-frame'
    | 'mom-collisions-impact'
    | 'mom-elastic-collision'
    | 'mom-inelastic-collision'
    | 'mom-perfectly-inelastic'
    | 'mom-restitution'
    | 'mom-1d-collisions'
    | 'mom-2d-collisions'
    | 'mom-ballistic-pendulum'
    | 'mom-variable-mass'
    | 'mom-rocket-equation'
    | 'rot-angular-displacement'
    | 'rot-angular-velocity'
    | 'rot-angular-acceleration'
    | 'rot-equations-of-motion'
    | 'rot-constant-alpha'
    | 'rot-linear-angular'
    | 'rot-fixed-axis'
    | 'rot-rolling-motion'
    | 'rot-rolling-no-slip'
    | 'rot-rolling-with-slip'
    | 'rot-relative-rotation'
    | 'torque-moment-force'
    | 'torque-moment-arm'
    | 'angmom-particle'
    | 'angmom-system'
    | 'angmom-torque-theorem'
    | 'angmom-conservation'
    | 'angmom-impulse'
    | 'angmom-origins'
    | 'angmom-orbital-spin'
    | 'angmom-applications'
    | 'moi-definition'
    | 'moi-continuous'
    | 'moi-gyration'
    | 'moi-parallel-axis'
    | 'moi-perpendicular-axis'
    | 'moi-rods'
    | 'moi-rings'
    | 'moi-disks'
    | 'moi-cylinders'
    | 'moi-spheres'
    | 'moi-spherical-shells'
    | 'moi-composite'
    | 'moi-products'
    | 'moi-tensor'
    | 'rb-motion'
    | 'rb-translation-rotation'
    | 'rb-rotational-ke'
    | 'rb-general-ke'
    | 'rb-rolling-dynamics'
    | 'rb-equations-motion'
    | 'rb-physical-pendulum'
    | 'rb-compound-pendulum'
    | 'rb-torsional-pendulum'
    | 'rb-gyroscope'
    | 'rb-precession-nutation'
    | 'rb-euler-equations'
    | 'rb-torque-free'
    | 'rb-symmetric-asymmetric'
    | 'rb-intermediate-axis'
    | 'statics-conditions'
    | 'statics-translational'
    | 'statics-rotational'
    | 'statics-concurrent'
    | 'statics-nonconcurrent'
    | 'statics-moments-couples'
    | 'statics-center-gravity'
    | 'statics-centroid'
    | 'statics-limiting-friction'
    | 'statics-ladder-beam'
    | 'statics-truss-frame'
    | 'statics-stability'
    | 'elast-elastic-plastic'
    | 'elast-stress-strain'
    | 'elast-normal-stress'
    | 'elast-shear-stress'
    | 'elast-longitudinal-strain'
    | 'elast-lateral-strain'
    | 'elast-hookes-law'
    | 'elast-youngs-modulus'
    | 'elast-bulk-modulus'
    | 'elast-shear-modulus'
    | 'elast-poissons-ratio'
    | 'elast-constants-relations'
    | 'elast-potential-energy'
    | 'elast-bending-beams'
    | 'elast-torsion-cylinders'
    | 'elast-stability-buckling'
    | 'grav-universal-law'
    | 'grav-field-lines'
    | 'grav-potential-well'
    | 'grav-potential-energy'
    | 'grav-continuous-dist'
    | 'grav-spherical-bodies'
    | 'grav-shell-theorem'
    | 'grav-gauss-law'
    | 'grav-poisson-eq'
    | 'grav-laplace-eq'
    | 'grav-self-energy'
    | 'grav-binding-energy'
    | 'cf-definition'
    | 'cf-properties'
    | 'cf-angular-momentum'
    | 'cf-planar-motion'
    | 'cf-areal-velocity'
    | 'cf-effective-potential'
    | 'cf-radial-eq'
    | 'cf-binet-eq'
    | 'cf-circular-orbits'
    | 'cf-orbit-stability'
    | 'cf-inverse-square'
    | 'cf-inverse-cube'
    | 'cf-harmonic-potential'
    | 'cf-bertrand-theorem'
    | 'cf-scattering'
    | 'orb-two-body'
    | 'orb-one-body-reduction'
    | 'orb-kepler-first'
    | 'orb-kepler-second'
    | 'orb-kepler-third'
    | 'orb-elliptical'
    | 'orb-parabolic'
    | 'orb-hyperbolic'
    | 'orb-energy'
    | 'orb-escape-velocity'
    | 'orb-circular-velocity'
    | 'orb-orbital-period'
    | 'orb-vis-viva'
    | 'orb-geostationary'
    | 'orb-satellite-motion'
    | 'orb-hohmann-transfer'
    | 'orb-restricted-3body'
    | 'orb-lagrange-points'
    | 'orb-tidal-forces'
    | 'orb-precession'
    | 'shm-periodic-motion'
    | 'shm-phase-phasor'
    | 'shm-differential-eq'
    | 'shm-amplitude-freq-phase'
    | 'shm-energy-well'
    | 'shm-spring-mass'
    | 'shm-vertical-spring'
    | 'shm-simple-pendulum'
    | 'shm-physical-pendulum'
    | 'shm-torsional-pendulum'
    | 'shm-coordinate-systems'
    | 'shm-superposition'
    | 'df-damped-motion'
    | 'df-linear-damping'
    | 'df-underdamped'
    | 'df-critical-damping'
    | 'df-overdamped'
    | 'df-log-decrement'
    | 'df-quality-factor'
    | 'df-forced-oscillations'
    | 'df-steady-state'
    | 'df-transient-response'
    | 'df-resonance'
    | 'df-phase-difference'
    | 'df-power-absorption'
    | 'df-frequency-response'
    | 'df-mechanical-impedance'
    | 'co-coupled-oscillators'
    | 'co-two-coupled'
    | 'co-normal-coords'
    | 'co-normal-modes'
    | 'co-normal-frequencies'
    | 'co-eigenvalue'
    | 'co-orthogonality'
    | 'co-coupled-pendulums'
    | 'co-coupled-springs'
    | 'co-energy-transfer'
    | 'co-beating'
    | 'co-many-particle'
    | 'co-continuous-modes'
    | 'mw-wave-motion'
    | 'mw-wave-types'
    | 'mw-traveling-waves'
    | 'mw-wave-equation'
    | 'mw-wave-speed'
    | 'mw-string-transverse'
    | 'mw-longitudinal'
    | 'mw-sound-waves'
    | 'mw-energy-power'
    | 'mw-intensity'
    | 'mw-reflection-transmission'
    | 'mw-superposition'
    | 'mw-standing-waves'
    | 'mw-string-resonance'
    | 'mw-rods-fluids'
    | 'mw-dispersion-group'
    | 'mw-doppler'
    | 'mw-continuous-modes'
    | 'af-inertial-noninertial'
    | 'af-translating-frames'
    | 'af-accelerating-frames'
    | 'af-rotating-frames'
    | 'af-relative-velocity'
    | 'af-relative-acceleration'
    | 'af-centrifugal-force'
    | 'af-coriolis-force'
    | 'af-euler-force'
    | 'af-fictitious-forces'
    | 'af-rotating-platforms'
    | 'af-earth-applications'
    | 'af-falling-deflection'
    | 'af-foucault-pendulum'
    | 'af-atmospheric-oceanic'
    | 'cv-functionals'
    | 'cv-variational-principles'
    | 'cv-first-variation'
    | 'cv-stationary-action'
    | 'cv-euler-lagrange'
    | 'cv-boundary-conditions'
    | 'cv-variational-constraints'
    | 'cv-lagrange-multipliers'
    | 'cv-isoperimetric-problems'
    | 'cv-mechanical-applications';
  caption: string;
}

export interface QuickCheckQuestion {
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface TopicItem {
  id: string;
  chapterId: string;
  order: number;
  sectionNumber?: string;
  title: string;
  shortDescription: string;
  conceptIntro: string;
  physicalInterpretation: string;
  mathematicalFormulation: {
    summary: string;
    equations: { label: string; latex: string; context: string }[];
  };
  visualExplanation: {
    description: string;
    diagram: TopicDiagramSpec;
  };
  workedExample: WorkedExample;
  simulationId: SimulationId;
  checkYourUnderstanding: QuickCheckQuestion;
  keywords: string[];
}

export interface SimulationConfig {
  id: SimulationId;
  chapterId: string;
  title: string;
  shortTitle: string;
  summary: string;
  dimension: '1D' | '2D' | '3D' | '2D/3D';
  learningObjectives: string[];
  relatedTopics: string[];
  keyEquationLatex: string;
  quickCheck: QuickCheckQuestion;
}

export type QuestionDifficulty = 'Easy' | 'Medium' | 'Hard';
export type QuestionType =
  | 'multiple-choice'
  | 'numerical'
  | 'conceptual'
  | 'diagram'
  | 'true-false';

export interface PracticeQuestion {
  id: string;
  chapterId: string;
  topicId: string;
  difficulty: QuestionDifficulty;
  type: QuestionType;
  prompt: string;
  diagram?:
    | {
        kind: 'single-vector' | 'addition-pair' | 'dot-angle' | 'displacement-pair';
        ax: number;
        ay: number;
        bx?: number;
        by?: number;
        labelA?: string;
        labelB?: string;
      }
    | {
        kind:
          | 'kinematics-vt-trapezoid'
          | 'kinematics-xt-secant'
          | 'kinematics-at-step'
          | 'kin2d-projectile-flight'
          | 'kin2d-circular-accel'
          | 'kin2d-river-boat'
          | 'circ-polar-basis'
          | 'circ-vel-triangle'
          | 'circ-spiral-coriolis'
          | 'newton-post-equilibrium'
          | 'newton-incline-constraint'
          | 'newton-third-law-push'
          | 'newton-coupled-blocks'
          | 'newton-momentum-collision'
          | 'forces-atwood-pulley'
          | 'forces-spring-friction'
          | 'forces-curved-track'
          | 'energy-force-distance'
          | 'energy-pe-well'
          | 'energy-ramp-spring'
          | 'mom-impulse-pulse'
          | 'mom-2d-scatter'
          | 'mom-ballistic-swing'
          | 'rot-wheel-kinematics'
          | 'rot-gear-coupling'
          | 'rot-rolling-vectors'
          | 'torque-wrench-arm'
          | 'angmom-origin-shift'
          | 'angmom-bullet-rod'
          | 'moi-parallel-shift'
          | 'moi-composite-cutout'
          | 'moi-product-weights'
          | 'rb-rolling-incline'
          | 'rb-physical-pendulum-q'
          | 'rb-gyroscope-precession'
          | 'statics-concurrent-rope'
          | 'statics-ladder-wall'
          | 'statics-beam-loads'
          | 'elasticity-tensile-poisson'
          | 'elasticity-beam-bending'
          | 'elasticity-column-buckling'
          | 'grav-inverse-square-pair'
          | 'grav-shell-gauss-profile'
          | 'grav-self-binding-layers'
          | 'cf-areal-sweep'
          | 'cf-ueff-stability-curve'
          | 'cf-rutherford-impact'
          | 'orb-two-body-barycenter'
          | 'orb-hohmann-transfer'
          | 'orb-lagrange-points-map'
          | 'shm-vt-energy-graph'
          | 'shm-vertical-spring-eq'
          | 'shm-pendulum-compound'
          | 'df-underdamped-peaks'
          | 'df-resonance-bandwidth'
          | 'df-impedance-phasor'
          | 'co-two-oscillator-modes'
          | 'co-beating-energy-transfer'
          | 'co-chain-dispersion'
          | 'mw-traveling-snapshot'
          | 'mw-string-boundary-reflection'
          | 'mw-standing-doppler-profile'
          | 'af-elevator-scale'
          | 'af-rotating-coriolis-vector'
          | 'af-foucault-falling-body'
          | 'cv-variation-curve'
          | 'cv-catenary-dido'
          | 'cv-hoop-equilibrium';
        title: string;
      };
  options?: string[];
  correctOptionIndex?: number;
  numericAnswer?: number;
  numericTolerance?: number;
  unit?: string;
  explanation: string;
}

export interface SearchResultItem {
  id: string;
  category: 'Subject' | 'Chapter' | 'Topic' | 'Simulation' | 'Equation' | 'Practice';
  title: string;
  subtitle: string;
  route: AppRoute;
  params?: {
    subjectId?: string;
    chapterId?: string;
    topicId?: string;
    simId?: SimulationId;
    questionId?: string;
  };
}
