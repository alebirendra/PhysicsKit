import type { PracticeQuestion } from '../../../../types/physics';

export const WORK_ENERGY_EXERCISES: PracticeQuestion[] = [
  {
    id: 'we-q1',
    chapterId: 'work-energy',
    topicId: 'definition-of-work',
    difficulty: 'Easy',
    type: 'conceptual',
    prompt:
      'A satellite moves in a uniform circular orbit around Earth at constant speed under inward gravitational force. How much work does gravity do on the satellite during one quarter-orbit?',
    options: [
      'Positive, equal to $mgr$',
      'Negative, equal to $-mgr$',
      'Zero, because gravity is always perpendicular to instantaneous velocity $d\\vec{r}$',
      'Equal to $\\tfrac{1}{2}mv^2$',
    ],
    correctOptionIndex: 2,
    explanation:
      'Along a circular orbit, gravitational force $\\vec{F}_g$ points radially inward while $d\\vec{r}$ is tangent, so $\\vec{F}_g\\cdot d\\vec{r} = 0$ everywhere.',
  },
  {
    id: 'we-q2',
    chapterId: 'work-energy',
    topicId: 'work-done-by-constant-forces',
    difficulty: 'Easy',
    type: 'numerical',
    prompt:
      'A hiker pulls a sled $8.0\\text{ m}$ across level snow with a constant tension of $50\\text{ N}$ angled $60^\\circ$ above horizontal. Calculate the work done by the tension force (in J).',
    numericAnswer: 200,
    numericTolerance: 2,
    unit: 'J',
    explanation:
      '$W = Fd\\cos\\theta = 50(8.0)\\cos 60^\\circ = 400(0.5) = 200\\text{ J}$.',
  },
  {
    id: 'we-q3',
    chapterId: 'work-energy',
    topicId: 'work-done-by-variable-forces',
    difficulty: 'Medium',
    type: 'diagram',
    prompt:
      'The graph shows a variable horizontal force $F(x)$ acting on a cart from $x = 0$ to $x = 10\\text{ m}$: rising linearly to $12\\text{ N}$ at $4\\text{ m}$, holding $12\\text{ N}$ until $8\\text{ m}$, and dropping linearly to $0$ at $10\\text{ m}$. How much total work does $F(x)$ perform?',
    diagram: {
      kind: 'energy-force-distance',
      title: 'Force versus position trapezoid area',
    },
    options: ['60 J', '72 J', '84 J', '120 J'],
    correctOptionIndex: 2,
    explanation:
      'Area is a trapezoid with top base $4\\text{ m}$, bottom base $10\\text{ m}$, and height $12\\text{ N}$: $W = \\tfrac{1}{2}(4 + 10)(12) = 84\\text{ J}$.',
  },
  {
    id: 'we-q4',
    chapterId: 'work-energy',
    topicId: 'work-as-a-line-integral',
    difficulty: 'Hard',
    type: 'numerical',
    prompt:
      'Compute the line-integral work $\\int_C \\vec{F}\\cdot d\\vec{r}$ done by $\\vec{F} = (3x^2\\hat{i} + 2y\\hat{j})\\text{ N}$ along a curve from $(0, 0)$ to $(2, 3)\\text{ m}$ (in J).',
    numericAnswer: 17,
    numericTolerance: 0.2,
    unit: 'J',
    explanation:
      '$W = \\int_0^2 3x^2\\,dx + \\int_0^3 2y\\,dy = [x^3]_0^2 + [y^2]_0^3 = 8 + 9 = 17\\text{ J}$.',
  },
  {
    id: 'we-q5',
    chapterId: 'work-energy',
    topicId: 'kinetic-energy',
    difficulty: 'Easy',
    type: 'multiple-choice',
    prompt:
      'Two cars have masses $m$ and $2m$, moving at speeds $2v$ and $v$ respectively. How do their kinetic energies compare?',
    options: [
      'They have equal kinetic energy',
      'The lighter, faster car has twice the kinetic energy ($2:1$)',
      'The heavier, slower car has twice the kinetic energy ($1:2$)',
      'The lighter car has four times the kinetic energy ($4:1$)',
    ],
    correctOptionIndex: 1,
    explanation:
      '$K_1 = \\tfrac{1}{2}m(2v)^2 = 2mv^2$, whereas $K_2 = \\tfrac{1}{2}(2m)v^2 = mv^2$, giving a $2:1$ ratio.',
  },
  {
    id: 'we-q6',
    chapterId: 'work-energy',
    topicId: 'work-energy-theorem',
    difficulty: 'Medium',
    type: 'numerical',
    prompt:
      'A $4.0\\text{ kg}$ block moving at $3.0\\text{ m/s}$ receives $+54\\text{ J}$ of net mechanical work. What is its final speed (in m/s)?',
    numericAnswer: 6,
    numericTolerance: 0.1,
    unit: 'm/s',
    explanation:
      '$K_i = \\tfrac{1}{2}(4.0)(3.0)^2 = 18\\text{ J}$, so $K_f = 18 + 54 = 72\\text{ J}$ and $v_f = \\sqrt{2(72)/4.0} = 6.0\\text{ m/s}$.',
  },
  {
    id: 'we-q7',
    chapterId: 'work-energy',
    topicId: 'conservative-and-nonconservative-forces',
    difficulty: 'Easy',
    type: 'true-false',
    prompt:
      'True or False: For any closed round-trip path starting and ending at the exact same point, the net work done by a nonconservative force such as kinetic friction must equal zero.',
    options: ['True', 'False'],
    correctOptionIndex: 1,
    explanation:
      'False. Zero closed-loop work ($\u222E \\vec{F}\\cdot d\\vec{r} = 0$) defines conservative forces; kinetic friction opposes motion throughout the entire loop, yielding strictly negative net work.',
  },
  {
    id: 'we-q8',
    chapterId: 'work-energy',
    topicId: 'potential-energy',
    difficulty: 'Medium',
    type: 'numerical',
    prompt:
      'A particle moves along the $x$-axis in potential energy $U(x) = 3x^2 - 12x + 5\\text{ J}$. What is the force $F_x$ acting on it at $x = 3.0\\text{ m}$ (in N)?',
    numericAnswer: -6,
    numericTolerance: 0.1,
    unit: 'N',
    explanation:
      '$F_x = -dU/dx = -(6x - 12) = 12 - 6x$. At $x = 3.0\\text{ m}$, $F_x = 12 - 18 = -6\\text{ N}$.',
  },
  {
    id: 'we-q9',
    chapterId: 'work-energy',
    topicId: 'gravitational-potential-energy',
    difficulty: 'Easy',
    type: 'numerical',
    prompt:
      'Taking $g = 9.8\\text{ m/s}^2$, how much gravitational potential energy does a $5.0\\text{ kg}$ stone gain when carried from floor level up a $4.0\\text{ m}$ staircase (in J)?',
    numericAnswer: 196,
    numericTolerance: 1,
    unit: 'J',
    explanation:
      '$\\Delta U_g = mg\\Delta y = 5.0(9.8)(4.0) = 196\\text{ J}$.',
  },
  {
    id: 'we-q10',
    chapterId: 'work-energy',
    topicId: 'elastic-potential-energy',
    difficulty: 'Medium',
    type: 'numerical',
    prompt:
      'How much work must an external agent perform to stretch a spring ($k = 500\\text{ N/m}$) from $x_i = 0.10\\text{ m}$ to $x_f = 0.30\\text{ m}$ (in J)?',
    numericAnswer: 20,
    numericTolerance: 0.3,
    unit: 'J',
    explanation:
      '$W_{\\text{ext}} = \\Delta U_s = \\tfrac{1}{2}(500)(0.30^2 - 0.10^2) = 250(0.08) = 20\\text{ J}$.',
  },
  {
    id: 'we-q11',
    chapterId: 'work-energy',
    topicId: 'potential-energy-diagrams',
    difficulty: 'Medium',
    type: 'diagram',
    prompt:
      'In the potential-energy diagram shown, the particle has total mechanical energy $E = 10\\text{ J}$. Point $A$ sits at $U = 2\\text{ J}$ and barrier peak $B$ sits at $U = 14\\text{ J}$. If the particle starts at $A$, what are its kinetic energy at $A$ and its behavior toward $B$?',
    diagram: {
      kind: 'energy-pe-well',
      title: 'Potential energy well and barrier',
    },
    options: [
      '$K_A = 8\\text{ J}$; it crosses peak $B$ easily',
      '$K_A = 8\\text{ J}$; peak $B$ lies in a forbidden region so the particle reflects before $B$',
      '$K_A = 12\\text{ J}$; it stops permanently at $B$',
      '$K_A = 10\\text{ J}$; it tunnels classically over $B$',
    ],
    correctOptionIndex: 1,
    explanation:
      '$K_A = E - U_A = 10 - 2 = 8\\text{ J}$. Since $U_B = 14\\text{ J} > E = 10\\text{ J}$, the barrier is classically forbidden and the particle turns back before reaching $B$.',
  },
  {
    id: 'we-q12',
    chapterId: 'work-energy',
    topicId: 'equilibrium-and-stability',
    difficulty: 'Hard',
    type: 'multiple-choice',
    prompt:
      'A particle has potential energy $U(x) = x^3 - 12x\\text{ J}$. Which statement correctly identifies its equilibrium positions and stability?',
    options: [
      'Unstable at $x = -2\\text{ m}$; stable at $x = +2\\text{ m}$',
      'Stable at $x = -2\\text{ m}$; unstable at $x = +2\\text{ m}$',
      'Both $x = \\pm 2\\text{ m}$ are stable minima',
      'Only $x = 0$ is an equilibrium point',
    ],
    correctOptionIndex: 0,
    explanation:
      '$U\'(x) = 3x^2 - 12 = 0 \\implies x = \\pm 2$. Checking $U\'\'(x) = 6x$: $U\'\'(-2) = -12 < 0$ (unstable) and $U\'\'(+2) = +12 > 0$ (stable).',
  },
  {
    id: 'we-q13',
    chapterId: 'work-energy',
    topicId: 'conservation-of-mechanical-energy',
    difficulty: 'Easy',
    type: 'numerical',
    prompt:
      'A $1.5\\text{ kg}$ ball is thrown straight upward at $14\\text{ m/s}$ without air resistance ($g = 9.8\\text{ m/s}^2$). Using energy conservation, find its maximum rise height (in m).',
    numericAnswer: 10,
    numericTolerance: 0.15,
    unit: 'm',
    explanation:
      '$\\tfrac{1}{2}mv_i^2 = mgh \\implies h = v_i^2/(2g) = 196 / 19.6 = 10.0\\text{ m}$.',
  },
  {
    id: 'we-q14',
    chapterId: 'work-energy',
    topicId: 'dissipative-forces',
    difficulty: 'Medium',
    type: 'numerical',
    prompt:
      'A $2.0\\text{ kg}$ puck slides across rough ice at $8.0\\text{ m/s}$ and comes to rest after sliding $16\\text{ m}$. What magnitude of kinetic friction force slowed the puck (in N)?',
    numericAnswer: 4,
    numericTolerance: 0.1,
    unit: 'N',
    explanation:
      'Initial kinetic energy $K_i = \\tfrac{1}{2}(2.0)(8.0)^2 = 64\\text{ J}$ dissipates as $f_k d = 16 f_k$, so $f_k = 64/16 = 4.0\\text{ N}$.',
  },
  {
    id: 'we-q15',
    chapterId: 'work-energy',
    topicId: 'power-and-efficiency',
    difficulty: 'Medium',
    type: 'numerical',
    prompt:
      'A winch lifts a $300\\text{ kg}$ load vertically at steady speed $2.0\\text{ m/s}$ ($g = 10\\text{ m/s}^2$). If the electric motor operates at $75\\%$ efficiency, what electrical input power does it draw (in W)?',
    numericAnswer: 8000,
    numericTolerance: 50,
    unit: 'W',
    explanation:
      'Mechanical output power is $P_{\\text{out}} = mgv = 300(10)(2.0) = 6000\\text{ W}$; input power is $P_{\\text{in}} = 6000 / 0.75 = 8000\\text{ W}$.',
  },
  {
    id: 'we-q16',
    chapterId: 'work-energy',
    topicId: 'energy-methods-in-mechanics',
    difficulty: 'Hard',
    type: 'diagram',
    prompt:
      'As shown, a $2.0\\text{ kg}$ block slides from rest down a frictionless $5.0\\text{ m}$ drop ($g = 10\\text{ m/s}^2$), loses $20\\text{ J}$ crossing a rough strip, and compresses a bumper spring ($k = 400\\text{ N/m}$). What is the maximum compression of the spring (in m)?',
    diagram: {
      kind: 'energy-ramp-spring',
      title: 'Height drop, friction loss, and spring bumper compression',
    },
    numericAnswer: 0.632,
    numericTolerance: 0.02,
    unit: 'm',
    explanation:
      'Initial $U_g = 2.0(10)(5.0) = 100\\text{ J}$; after $20\\text{ J}$ loss, $80\\text{ J} = \\tfrac{1}{2}(400)x^2 \\implies x = \\sqrt{0.40} \\approx 0.632\\text{ m}$.',
  },
  {
    id: 'we-q17',
    chapterId: 'work-energy',
    topicId: 'effective-potential-energy',
    difficulty: 'Hard',
    type: 'numerical',
    prompt:
      'A $1.0\\text{ kg}$ body orbits under effective potential $U_{\\text{eff}}(r) = -\\frac{20}{r} + \\frac{100}{2r^2}\\text{ J}$ (with $k_G = 20\\text{ N}\\cdot\\text{m}^2$ and $L = 10\\text{ kg}\\cdot\\text{m}^2/\\text{s}$). Find the circular-orbit equilibrium radius $r_0$ (in m).',
    numericAnswer: 5,
    numericTolerance: 0.1,
    unit: 'm',
    explanation:
      'Setting $dU_{\\text{eff}}/dr = 20/r^2 - 100/r^3 = 0$ gives $r_0 = L^2/(m k_G) = 100 / 20 = 5.0\\text{ m}$.',
  },
];
