import type { PracticeQuestion } from '../../../../types/physics';

export const MOMENTUM_EXERCISES: PracticeQuestion[] = [
  {
    id: 'mom-q1',
    chapterId: 'momentum',
    topicId: 'linear-momentum',
    difficulty: 'Easy',
    type: 'numerical',
    prompt:
      'A $0.40\\text{ kg}$ soccer ball is kicked from rest to a speed of $25\\text{ m/s}$. What is the magnitude of its linear momentum (in $\\text{kg}\\cdot\\text{m/s}$)?',
    numericAnswer: 10,
    numericTolerance: 0.2,
    unit: 'kg·m/s',
    explanation:
      '$p = mv = (0.40\\text{ kg})(25\\text{ m/s}) = 10\\text{ kg}\\cdot\\text{m/s}$.',
  },
  {
    id: 'mom-q2',
    chapterId: 'momentum',
    topicId: 'impulse',
    difficulty: 'Medium',
    type: 'diagram',
    prompt:
      'The graph shows a trapezoidal horizontal force pulse $F(t)$ acting on a cart from $t = 0$ to $0.7\\text{ s}$, rising linearly to $40\\text{ N}$ at $0.2\\text{ s}$, holding flat until $0.5\\text{ s}$, and dropping linearly to $0$ at $0.7\\text{ s}$. What total impulse $J$ does this force deliver?',
    diagram: {
      kind: 'mom-impulse-pulse',
      title: 'Trapezoidal force-time impulse graph',
    },
    options: ['12 N·s', '16 N·s', '20 N·s', '28 N·s'],
    correctOptionIndex: 2,
    explanation:
      'Trapezoid area $J = \\tfrac{1}{2}(b_{\\text{top}} + b_{\\text{bottom}})F_{\\text{peak}} = \\tfrac{1}{2}(0.3 + 0.7)(40) = 20\\text{ N}\\cdot\\text{s}$.',
  },
  {
    id: 'mom-q3',
    chapterId: 'momentum',
    topicId: 'impulse-momentum-theorem',
    difficulty: 'Medium',
    type: 'numerical',
    prompt:
      'A $0.50\\text{ kg}$ rubber ball strikes a vertical wall horizontally at $+14\\text{ m/s}$ and rebounds straight back at $-10\\text{ m/s}$ during a $0.0080\\text{ s}$ contact. What is the magnitude of the average force exerted by the wall (in N)?',
    numericAnswer: 1500,
    numericTolerance: 20,
    unit: 'N',
    explanation:
      '$|\\Delta p| = m|v_f - v_i| = 0.50|-10 - 14| = 12\\text{ N}\\cdot\\text{s}$, so $F_{\\text{avg}} = 12 / 0.0080 = 1500\\text{ N}$.',
  },
  {
    id: 'mom-q4',
    chapterId: 'momentum',
    topicId: 'conservation-of-linear-momentum',
    difficulty: 'Easy',
    type: 'numerical',
    prompt:
      'A $50\\text{ kg}$ astronaut floating at rest throws a $2.0\\text{ kg}$ wrench forward at $+5.0\\text{ m/s}$. What is the astronaut’s recoil speed (in m/s)?',
    numericAnswer: 0.2,
    numericTolerance: 0.02,
    unit: 'm/s',
    explanation:
      '$0 = 50 v_a + 2.0(5.0) \\implies |v_a| = 10 / 50 = 0.20\\text{ m/s}$.',
  },
  {
    id: 'mom-q5',
    chapterId: 'momentum',
    topicId: 'center-of-mass',
    difficulty: 'Easy',
    type: 'numerical',
    prompt:
      'Three particles lie along the $x$-axis: $2.0\\text{ kg}$ at $x = 0$, $3.0\\text{ kg}$ at $x = 2.0\\text{ m}$, and $5.0\\text{ kg}$ at $x = 6.0\\text{ m}$. Find the $x$-coordinate of the center of mass (in m).',
    numericAnswer: 3.6,
    numericTolerance: 0.1,
    unit: 'm',
    explanation:
      '$X_{\\text{CM}} = \\frac{2.0(0) + 3.0(2.0) + 5.0(6.0)}{2.0 + 3.0 + 5.0} = \\frac{36}{10} = 3.6\\text{ m}$.',
  },
  {
    id: 'mom-q6',
    chapterId: 'momentum',
    topicId: 'motion-of-the-center-of-mass',
    difficulty: 'Medium',
    type: 'conceptual',
    prompt:
      'A firework shell fired into the air bursts into dozens of glowing fragments near the top of its arc. Neglecting air resistance, how does the center of mass of all the fragments move after the burst (before any hit the ground)?',
    options: [
      'It drops straight vertically downward from the burst point',
      'It stays frozen motionless in mid-air',
      'It continues along the exact same parabolic path the intact shell would have followed',
      'It accelerates upward due to explosion thrust',
    ],
    correctOptionIndex: 2,
    explanation:
      'Internal explosive forces sum to zero; gravity remains the only external force, so $\\vec{A}_{\\text{CM}} = \\vec{g}$ continues the original parabola.',
  },
  {
    id: 'mom-q7',
    chapterId: 'momentum',
    topicId: 'center-of-mass-reference-frame',
    difficulty: 'Hard',
    type: 'numerical',
    prompt:
      'A $3.0\\text{ kg}$ glider moving at $+6.0\\text{ m/s}$ collides with a stationary $6.0\\text{ kg}$ glider. Calculate the center-of-mass kinetic energy $K_{\\text{CM}}$ (in J) that cannot be dissipated by internal collision forces.',
    numericAnswer: 18,
    numericTolerance: 0.5,
    unit: 'J',
    explanation:
      '$V_{\\text{CM}} = \\frac{3.0(6.0)}{9.0} = 2.0\\text{ m/s}$, so $K_{\\text{CM}} = \\tfrac{1}{2}(9.0)(2.0)^2 = 18\\text{ J}$ (out of $54\\text{ J}$ total).',
  },
  {
    id: 'mom-q8',
    chapterId: 'momentum',
    topicId: 'collisions-and-impact',
    difficulty: 'Easy',
    type: 'true-false',
    prompt:
      'True or False: During a brief collision between two bodies, the impulse approximation relies on internal contact forces being vastly larger than external forces like gravity over the short impact time $\\Delta t$.',
    options: ['True', 'False'],
    correctOptionIndex: 0,
    explanation:
      'True. Because $\\Delta t$ is tiny, external impulses $F_{\\text{ext}}\\Delta t$ are negligible compared to internal collision impulses, conserving total momentum across the impact.',
  },
  {
    id: 'mom-q9',
    chapterId: 'momentum',
    topicId: 'elastic-collisions',
    difficulty: 'Medium',
    type: 'numerical',
    prompt:
      'A $2.0\\text{ kg}$ air-track glider moving at $+9.0\\text{ m/s}$ collides elastically ($e = 1$) head-on with a stationary $4.0\\text{ kg}$ glider. What is the final speed of the $4.0\\text{ kg}$ glider (in m/s)?',
    numericAnswer: 6,
    numericTolerance: 0.1,
    unit: 'm/s',
    explanation:
      '$v_{2f} = \\frac{2m_1}{m_1 + m_2}v_{1i} = \\frac{4.0}{6.0}(9.0) = 6.0\\text{ m/s}$.',
  },
  {
    id: 'mom-q10',
    chapterId: 'momentum',
    topicId: 'inelastic-collisions',
    difficulty: 'Medium',
    type: 'multiple-choice',
    prompt:
      'Two carts collide on a frictionless track and rebound apart, yet measurements show $K_{\\text{final}} = 0.70 K_{\\text{initial}}$. How is this collision classified?',
    options: [
      'Elastic, because the carts separated afterward',
      'Inelastic, because kinetic energy decreased while linear momentum remained conserved',
      'Perfectly inelastic, because any kinetic energy was lost',
      'Impossible without external friction',
    ],
    correctOptionIndex: 1,
    explanation:
      'Whenever $0 < K_f < K_i$ and the objects separate ($e > 0$), the collision is inelastic (not perfectly inelastic, which requires $e = 0$ / sticking together).',
  },
  {
    id: 'mom-q11',
    chapterId: 'momentum',
    topicId: 'perfectly-inelastic-collisions',
    difficulty: 'Easy',
    type: 'numerical',
    prompt:
      'A $3.0\\text{ kg}$ clay block sliding at $+8.0\\text{ m/s}$ collides with and sticks to a stationary $5.0\\text{ kg}$ clay block. What is their common final speed (in m/s)?',
    numericAnswer: 3,
    numericTolerance: 0.1,
    unit: 'm/s',
    explanation:
      '$v_f = \\frac{3.0(8.0)}{3.0 + 5.0} = \\frac{24}{8.0} = 3.0\\text{ m/s}$.',
  },
  {
    id: 'mom-q12',
    chapterId: 'momentum',
    topicId: 'coefficient-of-restitution',
    difficulty: 'Medium',
    type: 'numerical',
    prompt:
      'A squash ball dropped onto a stone slab from $h_0 = 2.50\\text{ m}$ bounces up to $h_1 = 0.90\\text{ m}$. Calculate its coefficient of restitution $e$.',
    numericAnswer: 0.6,
    numericTolerance: 0.03,
    unit: '',
    explanation:
      '$e = \\sqrt{h_1 / h_0} = \\sqrt{0.90 / 2.50} = \\sqrt{0.36} = 0.60$.',
  },
  {
    id: 'mom-q13',
    chapterId: 'momentum',
    topicId: 'one-dimensional-collisions',
    difficulty: 'Medium',
    type: 'conceptual',
    prompt:
      'A bowling ball ($M = 7.0\\text{ kg}$) moving at $5.0\\text{ m/s}$ strikes a tiny stationary marble ($m = 0.010\\text{ kg}$) in a head-on elastic collision. Approximately what speed does the marble acquire?',
    options: ['2.5 m/s', '5.0 m/s', '10 m/s', '3500 m/s'],
    correctOptionIndex: 2,
    explanation:
      'In the heavy-projectile limit $M \\gg m$ with $e = 1$, $v_{2f} = \\frac{2M}{M + m}v_{1i} \\approx 2v_{1i} = 10\\text{ m/s}$.',
  },
  {
    id: 'mom-q14',
    chapterId: 'momentum',
    topicId: 'two-dimensional-collisions',
    difficulty: 'Hard',
    type: 'diagram',
    prompt:
      'In the 2D collision shown, incoming projectile momentum $p_{1i} = 10\\text{ kg}\\cdot\\text{m/s}$ along $+x$ scatters at $37^\\circ$ with $p_{1f} = 8.0\\text{ kg}\\cdot\\text{m/s}$. If the target departs at $53^\\circ$ below $+x$, what is $p_{2f}$?',
    diagram: {
      kind: 'mom-2d-scatter',
      title: 'Oblique 2D momentum scattering diagram',
    },
    options: ['2.0 kg·m/s', '4.8 kg·m/s', '6.0 kg·m/s', '8.0 kg·m/s'],
    correctOptionIndex: 2,
    explanation:
      'Balancing $y$-momentum: $p_{2f}\\sin 53^\\circ = p_{1f}\\sin 37^\\circ = 8.0(0.60) = 4.8$, so $p_{2f} = 4.8 / 0.80 = 6.0\\text{ kg}\\cdot\\text{m/s}$.',
  },
  {
    id: 'mom-q15',
    chapterId: 'momentum',
    topicId: 'ballistic-pendulum',
    difficulty: 'Hard',
    type: 'diagram',
    prompt:
      'In the ballistic pendulum setup shown ($g = 10\\text{ m/s}^2$), a $20\\text{ g}$ ($0.020\\text{ kg}$) bullet embeds in a $1.98\\text{ kg}$ wooden block, swinging it upward by $h = 0.80\\text{ m}$. Calculate the bullet’s impact speed (in m/s).',
    diagram: {
      kind: 'mom-ballistic-swing',
      title: 'Ballistic pendulum swing schematic',
    },
    numericAnswer: 400,
    numericTolerance: 8,
    unit: 'm/s',
    explanation:
      'Stage 2 swing: $V = \\sqrt{2gh} = \\sqrt{2(10)(0.80)} = 4.0\\text{ m/s}$. Stage 1 impact: $v_b = \\frac{0.020 + 1.98}{0.020}(4.0) = 100(4.0) = 400\\text{ m/s}$.',
  },
  {
    id: 'mom-q16',
    chapterId: 'momentum',
    topicId: 'variable-mass-systems',
    difficulty: 'Medium',
    type: 'numerical',
    prompt:
      'Gravel drops vertically from rest onto a conveyor belt at $6.0\\text{ kg/s}$ while the belt maintains a steady speed of $3.0\\text{ m/s}$. What horizontal force must the motor apply to hold belt speed constant (in N)?',
    numericAnswer: 18,
    numericTolerance: 0.3,
    unit: 'N',
    explanation:
      '$F_{\\text{belt}} = v\\frac{dm}{dt} = (3.0\\text{ m/s})(6.0\\text{ kg/s}) = 18\\text{ N}$.',
  },
  {
    id: 'mom-q17',
    chapterId: 'momentum',
    topicId: 'rocket-propulsion-equation',
    difficulty: 'Hard',
    type: 'numerical',
    prompt:
      'A spacecraft starting from rest in deep space burns propellant with exhaust speed $v_{\\text{ex}} = 2500\\text{ m/s}$ until its final dry mass is one-third of its initial mass ($m_0/m_f = 3.0$, $\\ln 3 \\approx 1.0986$). What final speed does it reach (in m/s)?',
    numericAnswer: 2747,
    numericTolerance: 25,
    unit: 'm/s',
    explanation:
      '$\\Delta v = v_{\\text{ex}}\\ln(m_0/m_f) = 2500\\ln(3.0) \\approx 2500(1.0986) \\approx 2747\\text{ m/s}$.',
  },
];
