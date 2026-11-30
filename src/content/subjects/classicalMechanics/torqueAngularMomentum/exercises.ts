import type { PracticeQuestion } from '../../../../types/physics';

export const TORQUE_ANGULAR_EXERCISES: PracticeQuestion[] = [
  {
    id: 'torque-q1',
    chapterId: 'torque-angular-momentum',
    topicId: 'torque-and-moment-of-force',
    difficulty: 'Easy',
    type: 'numerical',
    prompt:
      'A force vector $\\vec{F} = (4.0\\hat{i} + 10.0\\hat{j})\\text{ N}$ is applied at position $\\vec{r} = (2.0\\hat{i} + 1.5\\hat{j})\\text{ m}$ relative to pivot $O$. What is the signed $z$-component of torque $\\tau_z$ (in $\\text{N}\\cdot\\text{m}$)?',
    numericAnswer: 14,
    numericTolerance: 0.1,
    unit: 'N·m',
    explanation:
      '$\\tau_z = x F_y - y F_x = (2.0)(10.0) - (1.5)(4.0) = 20.0 - 6.0 = +14.0\\text{ N}\\cdot\\text{m}$.',
  },
  {
    id: 'torque-q2',
    chapterId: 'torque-angular-momentum',
    topicId: 'moment-arm',
    difficulty: 'Medium',
    type: 'diagram',
    prompt:
      'A mechanic pulls on a wrench of length $r = 0.40\\text{ m}$ with a force $F = 50\\text{ N}$ inclined at $\\phi = 30^\\circ$ to the wrench handle, producing a counterclockwise turn. What is the torque magnitude (in $\\text{N}\\cdot\\text{m}$)?',
    diagram: {
      kind: 'torque-wrench-arm',
      title: 'Wrench force F at angle φ = 30° with perpendicular moment arm r⊥',
    },
    numericAnswer: 10,
    numericTolerance: 0.2,
    unit: 'N·m',
    explanation:
      'The moment arm is $r_{\\perp} = r\\sin 30^\\circ = 0.40(0.50) = 0.20\\text{ m}$, so $\\tau = r_{\\perp} F = (0.20\\text{ m})(50\\text{ N}) = 10.0\\text{ N}\\cdot\\text{m}$.',
  },
  {
    id: 'torque-q3',
    chapterId: 'torque-angular-momentum',
    topicId: 'angular-momentum-particle',
    difficulty: 'Easy',
    type: 'numerical',
    prompt:
      'A $1.5\\text{ kg}$ drone flies along the straight horizontal path $y = +4.0\\text{ m}$ with constant velocity $\\vec{v} = (+6.0\\hat{i})\\text{ m/s}$. What is the magnitude of its angular momentum $|L_z|$ about the origin $(0,0)$ (in $\\text{kg}\\cdot\\text{m}^2/\\text{s}$)?',
    numericAnswer: 36,
    numericTolerance: 0.2,
    unit: 'kg·m²/s',
    explanation:
      'With perpendicular offset $d_{\\perp} = 4.0\\text{ m}$, $|L_z| = m v d_{\\perp} = (1.5)(6.0)(4.0) = 36.0\\text{ kg}\\cdot\\text{m}^2/\\text{s}$.',
  },
  {
    id: 'torque-q4',
    chapterId: 'torque-angular-momentum',
    topicId: 'angular-momentum-system',
    difficulty: 'Medium',
    type: 'numerical',
    prompt:
      'Two point masses $m_1 = 2.0\\text{ kg}$ at radius $r_1 = 1.0\\text{ m}$ and $m_2 = 1.5\\text{ kg}$ at radius $r_2 = 2.0\\text{ m}$ are mounted on a light rigid rod rotating counterclockwise at $\\omega = 3.0\\text{ rad/s}$ about its pivot. Find the total angular momentum $L_z$ (in $\\text{kg}\\cdot\\text{m}^2/\\text{s}$).',
    numericAnswer: 24,
    numericTolerance: 0.2,
    unit: 'kg·m²/s',
    explanation:
      '$I = m_1 r_1^2 + m_2 r_2^2 = 2.0(1)^2 + 1.5(2)^2 = 8.0\\text{ kg}\\cdot\\text{m}^2$, so $L_z = I\\omega = 8.0(3.0) = 24.0\\text{ kg}\\cdot\\text{m}^2/\\text{s}$.',
  },
  {
    id: 'torque-q5',
    chapterId: 'torque-angular-momentum',
    topicId: 'torque-angular-momentum-theorem',
    difficulty: 'Medium',
    type: 'numerical',
    prompt:
      'The angular momentum of a gyroscope rotor varies with time as $L_z(t) = 3.0t^2 + 2.0t$ (in SI units). What is the net external torque $\\tau_{\\text{net},z}$ acting on the rotor at $t = 2.5\\text{ s}$ (in $\\text{N}\\cdot\\text{m}$)?',
    numericAnswer: 17,
    numericTolerance: 0.1,
    unit: 'N·m',
    explanation:
      '$\\tau_{\\text{net},z}(t) = \\frac{dL_z}{dt} = 6.0t + 2.0$, so at $t = 2.5\\text{ s}$, $\\tau_{\\text{net},z} = 6.0(2.5) + 2.0 = 17.0\\text{ N}\\cdot\\text{m}$.',
  },
  {
    id: 'torque-q6',
    chapterId: 'torque-angular-momentum',
    topicId: 'conservation-of-angular-momentum',
    difficulty: 'Medium',
    type: 'multiple-choice',
    prompt:
      'A horizontal turntable ($I_1 = 6.0\\text{ kg}\\cdot\\text{m}^2$) spins at $\\omega_1 = 5.0\\text{ rad/s}$ on frictionless bearings. A stationary concentric disk ($I_2 = 4.0\\text{ kg}\\cdot\\text{m}^2$) is gently dropped onto it until both spin together. What are their final angular speed $\\omega_f$ and change in rotational kinetic energy?',
    options: [
      '3.0 rad/s; kinetic energy increases by 30 J',
      '3.0 rad/s; kinetic energy decreases by 30 J',
      '2.5 rad/s; kinetic energy decreases by 45 J',
      '5.0 rad/s; kinetic energy is conserved',
    ],
    correctOptionIndex: 1,
    explanation:
      '$L = 6.0(5.0) = 30\\text{ kg}\\cdot\\text{m}^2/\\text{s}$, so $\\omega_f = 30/(6.0+4.0) = 3.0\\text{ rad/s}$. $K_i = \\frac{1}{2}(6.0)(25) = 75\\text{ J}$ and $K_f = \\frac{1}{2}(10.0)(9) = 45\\text{ J}$, losing $30\\text{ J}$.',
  },
  {
    id: 'torque-q7',
    chapterId: 'torque-angular-momentum',
    topicId: 'angular-impulse',
    difficulty: 'Medium',
    type: 'numerical',
    prompt:
      'A wheel with rotational inertia $I = 4.0\\text{ kg}\\cdot\\text{m}^2$ starts at $\\omega_0 = 2.0\\text{ rad/s}$ and experiences a symmetric triangular torque pulse peaking at $\\tau_{\\text{peak}} = 16\\text{ N}\\cdot\\text{m}$ for duration $\\Delta t = 2.0\\text{ s}$. What is its final angular velocity $\\omega_f$ (in $\\text{rad/s}$)?',
    numericAnswer: 6,
    numericTolerance: 0.1,
    unit: 'rad/s',
    explanation:
      'Triangular angular impulse is $\\mathcal{J}_z = \\frac{1}{2}\\tau_{\\text{peak}}\\Delta t = \\frac{1}{2}(16)(2.0) = 16\\text{ N}\\cdot\\text{m}\\cdot\\text{s}$, so $\\omega_f = 2.0 + 16/4.0 = 6.0\\text{ rad/s}$.',
  },
  {
    id: 'torque-q8',
    chapterId: 'torque-angular-momentum',
    topicId: 'angular-momentum-origins',
    difficulty: 'Hard',
    type: 'diagram',
    prompt:
      'A particle system has total linear momentum $\\vec{P} = (+5.0\\hat{i})\\text{ kg}\\cdot\\text{m/s}$ and angular momentum $L_{O,z} = +12\\text{ kg}\\cdot\\text{m}^2/\\text{s}$ about origin $O(0,0)$. What is its angular momentum $L_{O\',z}$ (in $\\text{kg}\\cdot\\text{m}^2/\\text{s}$) about the shifted origin $O\'(2.0\\text{ m}, -3.0\\text{ m})$?',
    diagram: {
      kind: 'angmom-origin-shift',
      title: 'Origin shift from O(0,0) to O′(2, −3) for a system with total momentum P = +5 î',
    },
    numericAnswer: -3,
    numericTolerance: 0.2,
    unit: 'kg·m²/s',
    explanation:
      'Using $L_{O\',z} = L_{O,z} - (x_{O\'} P_y - y_{O\'} P_x) = 12 - [2.0(0) - (-3.0)(5.0)] = 12 - 15 = -3.0\\text{ kg}\\cdot\\text{m}^2/\\text{s}$.',
  },
  {
    id: 'torque-q9',
    chapterId: 'torque-angular-momentum',
    topicId: 'orbital-and-spin-angular-momentum',
    difficulty: 'Hard',
    type: 'conceptual',
    prompt:
      'A uniform solid cylinder ($I_{\\text{CM}} = \\frac{1}{2}MR^2$) rolls without slipping along the floor ($v_{\\text{CM}} = \\omega R$). What is the ratio of its SPIN angular momentum magnitude to its ORBITAL angular momentum magnitude about a point fixed on the floor?',
    options: ['1 : 4', '1 : 2', '2 : 3', '1 : 1'],
    correctOptionIndex: 1,
    explanation:
      '$|L_{\\text{orb}}| = M R v_{\\text{CM}} = M R^2 \\omega$, while $|L_{\\text{spin}}| = I_{\\text{CM}}\\omega = \\frac{1}{2}MR^2\\omega$, giving a ratio of $1:2$.',
  },
  {
    id: 'torque-q10',
    chapterId: 'torque-angular-momentum',
    topicId: 'applications-angular-momentum',
    difficulty: 'Hard',
    type: 'diagram',
    prompt:
      'A $0.050\\text{ kg}$ clay dart traveling horizontally at $v_0 = 20\\text{ m/s}$ strikes and sticks to the bottom tip ($d = L = 1.0\\text{ m}$) of a vertical uniform rod of mass $M = 1.50\\text{ kg}$ hinged frictionlessly at its top end ($I_{\\text{rod}} = \\frac{1}{3}ML^2$). Find the angular speed $\\omega_f$ immediately after impact (in $\\text{rad/s}$).',
    diagram: {
      kind: 'angmom-bullet-rod',
      title: 'Clay dart hitting tip of top-pivoted uniform rod',
    },
    numericAnswer: 1.82,
    numericTolerance: 0.08,
    unit: 'rad/s',
    explanation:
      '$L_i = m v_0 d = 0.050(20)(1.0) = 1.00\\text{ kg}\\cdot\\text{m}^2/\\text{s}$, and $I_{\\text{tot}} = \\frac{1}{3}(1.50)(1.0)^2 + 0.050(1.0)^2 = 0.55\\text{ kg}\\cdot\\text{m}^2$, so $\\omega_f = 1.00 / 0.55 \\approx 1.82\\text{ rad/s}$.',
  },
];
