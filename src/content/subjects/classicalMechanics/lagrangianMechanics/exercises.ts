import type { PracticeQuestion } from '../../../../types/physics';

export const LAGRANGIAN_MECHANICS_EXERCISES: PracticeQuestion[] = [
  {
    id: 'lm-q1',
    chapterId: 'lagrangian-mechanics',
    topicId: 'lm-generalized-coordinates',
    difficulty: 'Easy',
    type: 'conceptual',
    prompt:
      'Why are generalized coordinates $q_1, \\dots, q_f$ preferred over Cartesian coordinates $(x_i, y_i, z_i)$ when formulating constrained mechanical systems?',
    options: [
      'They automatically satisfy holonomic constraints and eliminate redundant coordinates before solving motion',
      'They force all velocities to be constant',
      'They eliminate potential energy $U$ from every system',
      'They only permit straight-line motion',
    ],
    correctOptionIndex: 0,
    explanation:
      'Generalized coordinates parameterize only the allowed configuration manifold, building holonomic constraints directly into the coordinate transformations $\\mathbf{r}_i(q, t)$.',
  },
  {
    id: 'lm-q2',
    chapterId: 'lagrangian-mechanics',
    topicId: 'lm-degrees-of-freedom',
    difficulty: 'Easy',
    type: 'numerical',
    prompt:
      'A mechanical system consists of $N = 3$ particles moving freely in 3D space except that particles 1 and 2 are joined by a rigid rod ($d_{12} = L_1$) and particles 2 and 3 are joined by a rigid rod ($d_{23} = L_2$). Calculate its number of degrees of freedom $f$.',
    numericAnswer: 7,
    numericTolerance: 0.05,
    unit: 'DOF',
    explanation:
      'Three particles in 3D start with $3N = 9$ coordinates. Subtracting the $k = 2$ independent rigid-distance constraints leaves $f = 9 - 2 = 7$ degrees of freedom.',
  },
  {
    id: 'lm-q3',
    chapterId: 'lagrangian-mechanics',
    topicId: 'lm-configuration-space',
    difficulty: 'Medium',
    type: 'multiple-choice',
    prompt:
      'What geometric space represents the configuration space $Q$ of a planar double pendulum whose two arms can rotate freely through full $2\\pi$ revolutions in the $xy$-plane?',
    options: [
      'A 2-torus $T^2 = S^1 \\times S^1$',
      'A 6-dimensional Euclidean space $\\mathbb{R}^6$',
      'A 1-dimensional circle $S^1$',
      'A 3-dimensional solid ball',
    ],
    correctOptionIndex: 0,
    explanation:
      'Each angle $\\theta_1, \\theta_2 \\in S^1$ independently parametrizes a circle, so their combined configuration manifold is the product $S^1 \\times S^1 = T^2$.',
  },
  {
    id: 'lm-q4',
    chapterId: 'lagrangian-mechanics',
    topicId: 'lm-generalized-forces',
    difficulty: 'Medium',
    type: 'numerical',
    prompt:
      'A slider is constrained to move horizontally at $x(\\theta) = 0.50\\cos\\theta$ (in meters) while a constant horizontal force $F = 40.0\\text{ N}$ pushes in the $-x$ direction ($\\mathbf{F} = -40\\hat{\\mathbf{i}}\\text{ N}$). Calculate the generalized torque $Q_\\theta$ at $\\theta = 90^\\circ$ (in N·m).',
    numericAnswer: 20.0,
    numericTolerance: 0.2,
    unit: 'N·m',
    explanation:
      'Using $Q_\\theta = F_x (\\partial x/\\partial\\theta) = (-40.0)(-0.50\\sin\\theta) = 20.0\\sin 90^\\circ = 20.0\\text{ N}\\cdot\\text{m}$.',
  },
  {
    id: 'lm-q5',
    chapterId: 'lagrangian-mechanics',
    topicId: 'lm-virtual-displacement',
    difficulty: 'Easy',
    type: 'true-false',
    prompt:
      'True or False: When a rigid elevator floor rises at constant upward speed $v_0$, a normal reaction $N$ performs zero **virtual work** $\\delta W_N = 0$ even though it performs nonzero actual work $dW_N = N v_0\\,dt$.',
    options: ['True', 'False'],
    correctOptionIndex: 0,
    explanation:
      'True! Virtual displacements hold time frozen ($\\delta t = 0$), locking the moving elevator floor in place ($\text{so } \\delta z = 0$) and making $\\delta W_N = N\\,\\delta z = 0$.',
  },
  {
    id: 'lm-q6',
    chapterId: 'lagrangian-mechanics',
    topicId: 'lm-lagrange-multipliers',
    difficulty: 'Hard',
    type: 'diagram',
    prompt:
      'Examine the wedge-and-block diagram: a frictionless block ($m = 2.0\\text{ kg}$) slides down a movable smooth wedge ($M = 6.0\\text{ kg}$, slope angle $\\alpha = 30^\\circ$) resting on a frictionless horizontal floor ($g = 9.81\\text{ m/s}^2$). Using the Lagrangian multiplier formula $N = M m g \\cos\\alpha / (M + m\\sin^2\\alpha)$, calculate the normal contact force $N$ between block and wedge (in N).',
    diagram: {
      kind: 'lm-wedge-block',
      title: 'Block m = 2 kg sliding down free wedge M = 6 kg at slope 30°',
    },
    numericAnswer: 15.68,
    numericTolerance: 0.25,
    unit: 'N',
    explanation:
      'Substituting $M = 6.0$, $m = 2.0$, $\\alpha = 30^\\circ$: $N = (6.0 \\times 2.0 \\times 9.81 \\cos 30^\\circ) / (6.0 + 2.0(0.5)^2) = 101.95 / 6.5 \\approx 15.68\\text{ N}$.',
  },
  {
    id: 'lm-q7',
    chapterId: 'lagrangian-mechanics',
    topicId: 'lm-dalemberts-principle',
    difficulty: 'Medium',
    type: 'conceptual',
    prompt:
      'How does D’Alembert’s principle transform dynamics into an equation analogous to static virtual work?',
    options: [
      'It combines active forces with reversed inertial forces $-\\dot{\\mathbf{p}}_i$ so $\\sum (\\mathbf{F}_i^{(a)} - \\dot{\\mathbf{p}}_i)\\cdot\\delta\\mathbf{r}_i = 0$',
      'It replaces all kinetic energies with zero',
      'It requires holding all velocities constant in time',
      'It assumes friction acts perpendicularly to every path',
    ],
    correctOptionIndex: 0,
    explanation:
      'Adding reversed inertia $-\\dot{\\mathbf{p}}_i$ turns accelerated motion into instantaneous dynamic equilibrium along virtual displacements, canceling smooth constraint reactions.',
  },
  {
    id: 'lm-q8',
    chapterId: 'lagrangian-mechanics',
    topicId: 'lm-cyclic-coordinates',
    difficulty: 'Medium',
    type: 'numerical',
    prompt:
      'A small puck slides in a circle of radius $r_1 = 0.80\\text{ m}$ on a smooth tabletop at angular speed $\\dot{\\theta}_1 = 5.0\\text{ rad/s}$, tethered through a central hole to a hanging mass. As the cord is slowly drawn downward to radius $r_2 = 0.40\\text{ m}$, find the new angular speed $\\dot{\\theta}_2$ (in rad/s).',
    numericAnswer: 20.0,
    numericTolerance: 0.2,
    unit: 'rad/s',
    explanation:
      'Angle $\\theta$ is cyclic in $L$, so $p_\\theta = mr^2\\dot{\\theta}$ is conserved: $\\dot{\\theta}_2 = \\dot{\\theta}_1 (r_1 / r_2)^2 = 5.0 \\times (0.80/0.40)^2 = 20.0\\text{ rad/s}$.',
  },
  {
    id: 'lm-q9',
    chapterId: 'lagrangian-mechanics',
    topicId: 'lm-holonomic-constraints',
    difficulty: 'Easy',
    type: 'multiple-choice',
    prompt:
      'Which physical constraint is explicitly **rheonomic** (explicitly time-dependent) as well as holonomic?',
    options: [
      'A bead sliding along a frictionless straight wire forced to translate vertically at $y(t) = 2t$',
      'A bead sliding on a stationary circular hoop of radius $R$',
      'A double pendulum hanging from an immobile wall pin',
      'A rolling coin constrained by non-integrable no-slip velocities',
    ],
    correctOptionIndex: 0,
    explanation:
      'A moving wire satisfies $f(y, t) = y - 2t = 0$, which is algebraic in coordinates (holonomic) and explicitly contains $t$ (rheonomic).',
  },
  {
    id: 'lm-q10',
    chapterId: 'lagrangian-mechanics',
    topicId: 'lm-nonholonomic-constraints',
    difficulty: 'Medium',
    type: 'conceptual',
    prompt:
      'Why cannot an equality coordinate elimination remove any degree of freedom when a vertical rolling coin moves without slipping on a flat 2D table?',
    options: [
      'The no-slip differential relations $\\dot{x} = R\\dot{\\psi}\\cos\\phi$, $\\dot{y} = R\\dot{\\psi}\\sin\\phi$ are non-integrable, letting the coin reach any $(x, y, \\phi, \\psi)$ via looped paths',
      'The coin violates conservation of mass',
      'Kinetic energy does not depend on rolling speed',
      'Flat tables always exert zero normal force',
    ],
    correctOptionIndex: 0,
    explanation:
      'Non-integrable Pfaffian velocity constraints reduce accessible instantaneous velocities but leave all configuration coordinates $(x, y, \\phi, \\psi)$ reachable.',
  },
  {
    id: 'lm-q11',
    chapterId: 'lagrangian-mechanics',
    topicId: 'lm-lagrange-multipliers',
    difficulty: 'Medium',
    type: 'diagram',
    prompt:
      'Inspect the dome detachment diagram showing a small mass sliding off a fixed smooth hemisphere from rest near the apex ($\\theta_0 = 0^\\circ$). Using the Lagrange multiplier relation $N(\\theta) = mg(3\\cos\\theta - 2)$, calculate the detachment angle $\\theta_c$ where $N(\\theta_c) = 0$ (in degrees).',
    diagram: {
      kind: 'lm-sphere-detach',
      title: 'Smooth dome release from apex θ₀ = 0° (λ = N = 0 at lift-off)',
    },
    numericAnswer: 48.19,
    numericTolerance: 0.6,
    unit: 'deg',
    explanation:
      'Setting $N(\\theta_c) = mg(3\\cos\\theta_c - 2) = 0$ gives $\\cos\\theta_c = 2/3$, so $\\theta_c = \\arccos(2/3) \\approx 48.19^\\circ$.',
  },
  {
    id: 'lm-q12',
    chapterId: 'lagrangian-mechanics',
    topicId: 'lm-generalized-momentum',
    difficulty: 'Medium',
    type: 'multiple-choice',
    prompt:
      'Given the cylindrical-coordinate Lagrangian $L = \\frac{1}{2}m(\\dot{\\rho}^2 + \\rho^2\\dot{\\phi}^2 + \\dot{z}^2) - U(\\rho, z)$, which statement about canonical momenta is correct?',
    options: [
      '$p_\\phi = m\\rho^2\\dot{\\phi}$ is strictly conserved because $\\phi$ is cyclic',
      '$p_\\rho = m\\dot{\\rho}$ is always conserved regardless of $U(\\rho, z)$',
      '$p_z = m\\dot{z}$ vanishes identically',
      'Conjugate momenta are undefined in cylindrical coordinates',
    ],
    correctOptionIndex: 0,
    explanation:
      'Since $\\phi$ is absent from $L$, $\\partial L/\\partial\\phi = 0 \\implies dp_\\phi/dt = 0$, conserving axial angular momentum $p_\\phi = m\\rho^2\\dot{\\phi}$.',
  },
  {
    id: 'lm-q13',
    chapterId: 'lagrangian-mechanics',
    topicId: 'lm-energy-function',
    difficulty: 'Hard',
    type: 'conceptual',
    prompt:
      'A bead slides on a frictionless circular hoop rotated at **constant** angular speed $\\omega$ by a motor. Why is Jacobi’s energy function $h$ conserved while total mechanical energy $E = T + U$ varies?',
    options: [
      'Because $\\partial L/\\partial t = 0$ (making $h = T_2 - T_0 + U$ constant), whereas the transformation $\\phi = \\omega t$ depends explicitly on time ($T_0 \\neq 0$) so the motor does work',
      'Because $T$ and $U$ are both identically zero',
      'Because gravity disappears on rotating hoops',
      'Because Lagrangian mechanics violates conservation laws',
    ],
    correctOptionIndex: 0,
    explanation:
      'Time-independence of $L(\\theta, \\dot{\\theta})$ ensures $dh/dt = -\\partial L/\\partial t = 0$, while $T = T_2 + T_0$ causes $h = T_2 - T_0 + U$ to differ from $E = T + U$.',
  },
  {
    id: 'lm-q14',
    chapterId: 'lagrangian-mechanics',
    topicId: 'lm-velocity-potentials',
    difficulty: 'Medium',
    type: 'multiple-choice',
    prompt:
      'How does a generalized potential $U(q, \\dot{q}, t)$ generate generalized forces inside $L = T - U$?',
    options: [
      '$Q_j = -\\frac{\\partial U}{\\partial q_j} + \\frac{d}{dt}\\left(\\frac{\\partial U}{\\partial\\dot{q}_j}\\right)$',
      '$Q_j = -\\frac{\\partial U}{\\partial\\dot{q}_j}$ only',
      '$Q_j = +\\frac{\\partial U}{\\partial q_j}$',
      '$Q_j = U / q_j$',
    ],
    correctOptionIndex: 0,
    explanation:
      'Including $+\\frac{d}{dt}(\\partial U/\\partial\\dot{q}_j)$ ensures $(d/dt)(\\partial L/\\partial\\dot{q}_j) - \\partial L/\\partial q_j = 0$ holds with $L = T - U$.',
  },
  {
    id: 'lm-q15',
    chapterId: 'lagrangian-mechanics',
    topicId: 'lm-electromagnetic-lagrangian',
    difficulty: 'Medium',
    type: 'diagram',
    prompt:
      'Inspect the crossed electromagnetic fields diagram: a positive charge moves in uniform $E_y = 6.0\\text{ V/m}$ and perpendicular magnetic field $B_z = 1.5\\text{ T}$ described by $L = \\frac{1}{2}mv^2 - qB_z y v_x + qE_y y$. Calculate the cycloid $\\mathbf{E}\\times\\mathbf{B}$ drift speed $v_d = E_y / B_z$ (in m/s).',
    diagram: {
      kind: 'lm-em-potential-diagram',
      title: 'Crossed E × B trochoid motion in Landau gauge A = (−B_z y, 0, 0)',
    },
    numericAnswer: 4.0,
    numericTolerance: 0.1,
    unit: 'm/s',
    explanation:
      'Taking the $y$-equation of motion yields $m\\ddot{y} = q(E_y - B_z v_x)$, whose time-averaged drift velocity satisfies $\\langle v_x\\rangle = v_d = E_y / B_z = 6.0 / 1.5 = 4.0\\text{ m/s}$.',
  },
];
