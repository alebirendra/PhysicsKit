import type { PracticeQuestion } from '../../../../types/physics';

export const ROTATIONAL_EXERCISES: PracticeQuestion[] = [
  {
    id: 'rot-q1',
    chapterId: 'rotational-motion',
    topicId: 'angular-displacement',
    difficulty: 'Easy',
    type: 'numerical',
    prompt:
      'A pulley of radius $r = 0.25\\text{ m}$ unwinds $1.50\\text{ m}$ of rope without slipping. Through what angular displacement $\\Delta\\theta$ (in radians) does the pulley turn?',
    numericAnswer: 6,
    numericTolerance: 0.1,
    unit: 'rad',
    explanation:
      '$\\Delta\\theta = \\frac{s}{r} = \\frac{1.50\\text{ m}}{0.25\\text{ m}} = 6.0\\text{ rad}$.',
  },
  {
    id: 'rot-q2',
    chapterId: 'rotational-motion',
    topicId: 'angular-velocity',
    difficulty: 'Easy',
    type: 'numerical',
    prompt:
      'A centrifuge spins steadily at $300\\text{ rpm}$ (revolutions per minute). Express its angular speed $\\omega$ in $\\text{rad/s}$ (use $\\pi \\approx 3.1416$).',
    numericAnswer: 31.42,
    numericTolerance: 0.3,
    unit: 'rad/s',
    explanation:
      '$\\omega = 300\\times \\frac{2\\pi}{60} = 10\\pi \\approx 31.42\\text{ rad/s}$.',
  },
  {
    id: 'rot-q3',
    chapterId: 'rotational-motion',
    topicId: 'angular-acceleration',
    difficulty: 'Medium',
    type: 'conceptual',
    prompt:
      'A flywheel is spinning clockwise ($\\omega = -25\\text{ rad/s}$) while its angular acceleration is positive ($\\alpha = +5.0\\text{ rad/s}^2$). What happens to the flywheel’s motion during the next second?',
    options: [
      'It speeds up clockwise',
      'It slows down while still spinning clockwise',
      'It immediately reverses to counterclockwise',
      'Its speed remains constant',
    ],
    correctOptionIndex: 1,
    explanation:
      'Because $\\omega < 0$ and $\\alpha > 0$ have opposite signs ($\\omega\\alpha < 0$), the angular velocity magnitude decreases—the wheel is slowing down.',
  },
  {
    id: 'rot-q4',
    chapterId: 'rotational-motion',
    topicId: 'rotational-equations-of-motion',
    difficulty: 'Hard',
    type: 'numerical',
    prompt:
      'A motor starts from rest ($\\omega_0 = 0$) with time-varying angular acceleration $\\alpha(t) = 6.0t\\text{ rad/s}^2$. How many radians does the shaft rotate during the first $t = 2.0\\text{ s}$?',
    numericAnswer: 8,
    numericTolerance: 0.1,
    unit: 'rad',
    explanation:
      '$\\omega(t) = \\int_0^t 6.0t\'\\,dt\' = 3.0t^2$, and $\\theta(2.0) = \\int_0^2 3.0t^2\\,dt = [t^3]_0^2 = 8.0\\text{ rad}$.',
  },
  {
    id: 'rot-q5',
    chapterId: 'rotational-motion',
    topicId: 'constant-angular-acceleration',
    difficulty: 'Medium',
    type: 'numerical',
    prompt:
      'A grindstone initially spinning at $\\omega_0 = 16\\text{ rad/s}$ slows at constant $\\alpha = -2.0\\text{ rad/s}^2$ until it comes to rest. What total angular displacement $\\Delta\\theta$ (in radians) does it turn through while stopping?',
    numericAnswer: 64,
    numericTolerance: 0.5,
    unit: 'rad',
    explanation:
      'Using $\\omega^2 = \\omega_0^2 + 2\\alpha\\Delta\\theta$: $0 = 16^2 + 2(-2.0)\\Delta\\theta \\implies \\Delta\\theta = 256 / 4.0 = 64\\text{ rad}$.',
  },
  {
    id: 'rot-q6',
    chapterId: 'rotational-motion',
    topicId: 'linear-and-angular-quantities',
    difficulty: 'Hard',
    type: 'diagram',
    prompt:
      'A point on the rim at $r = 0.50\\text{ m}$ has instantaneous angular velocity $\\omega = 4.0\\text{ rad/s}$ and angular acceleration $\\alpha = 6.0\\text{ rad/s}^2$. What is the magnitude of its total linear acceleration $a_{\\text{total}}$ (in $\\text{m/s}^2$)?',
    diagram: {
      kind: 'rot-wheel-kinematics',
      title: 'Rotating wheel rim tangential and centripetal acceleration',
    },
    numericAnswer: 8.54,
    numericTolerance: 0.15,
    unit: 'm/s²',
    explanation:
      '$a_t = r\\alpha = 0.50(6.0) = 3.0\\text{ m/s}^2$ and $a_c = r\\omega^2 = 0.50(16) = 8.0\\text{ m/s}^2$, so $a_{\\text{total}} = \\sqrt{3^2 + 8^2} = \\sqrt{73} \\approx 8.54\\text{ m/s}^2$.',
  },
  {
    id: 'rot-q7',
    chapterId: 'rotational-motion',
    topicId: 'rotational-motion-fixed-axes',
    difficulty: 'Medium',
    type: 'diagram',
    prompt:
      'Two meshing gears have radii $r_1 = 0.15\\text{ m}$ and $r_2 = 0.45\\text{ m}$. If gear 1 spins at $\\omega_1 = 20\\text{ rad/s}$, what is the angular speed $|\\omega_2|$ of gear 2?',
    diagram: {
      kind: 'rot-gear-coupling',
      title: 'Two externally meshing gears of radii r1 and r2',
    },
    options: ['6.67 rad/s', '13.3 rad/s', '20.0 rad/s', '60.0 rad/s'],
    correctOptionIndex: 0,
    explanation:
      'Matching tooth speed gives $r_1|\\omega_1| = r_2|\\omega_2| \\implies |\\omega_2| = (0.15/0.45)(20) = 6.67\\text{ rad/s}$.',
  },
  {
    id: 'rot-q8',
    chapterId: 'rotational-motion',
    topicId: 'rolling-motion',
    difficulty: 'Medium',
    type: 'numerical',
    prompt:
      'A wheel of radius $R = 0.40\\text{ m}$ translates forward at $v_{\\text{CM}} = 7.0\\text{ m/s}$ while spinning clockwise at $\\omega = 12.5\\text{ rad/s}$. What is the forward speed of the bottom contact point relative to the ground (in m/s)?',
    numericAnswer: 2,
    numericTolerance: 0.05,
    unit: 'm/s',
    explanation:
      '$v_{\\text{bottom}} = v_{\\text{CM}} - \\omega R = 7.0 - (12.5)(0.40) = 7.0 - 5.0 = 2.0\\text{ m/s}$.',
  },
  {
    id: 'rot-q9',
    chapterId: 'rotational-motion',
    topicId: 'rolling-without-slipping',
    difficulty: 'Easy',
    type: 'diagram',
    prompt:
      'A bicycle wheel rolls smoothly along level pavement without slipping at axle speed $v_{\\text{CM}} = 6.0\\text{ m/s}$. What is the instantaneous horizontal speed of the very top point of the tire relative to the road?',
    diagram: {
      kind: 'rot-rolling-vectors',
      title: 'Pure rolling wheel velocity profile',
    },
    options: ['0 m/s', '6.0 m/s', '8.5 m/s', '12.0 m/s'],
    correctOptionIndex: 3,
    explanation:
      'Without slipping, $\\omega R = v_{\\text{CM}}$, so $v_{\\text{top}} = v_{\\text{CM}} + \\omega R = 2v_{\\text{CM}} = 12.0\\text{ m/s}$.',
  },
  {
    id: 'rot-q10',
    chapterId: 'rotational-motion',
    topicId: 'rolling-with-slipping',
    difficulty: 'Hard',
    type: 'numerical',
    prompt:
      'A uniform solid cylinder ($I = \\tfrac{1}{2}MR^2$) is launched across a rough floor ($\\mu_k = 0.20, g = 10\\text{ m/s}^2$) at $v_0 = 12\\text{ m/s}$ with no initial rotation ($\\omega_0 = 0$). After what time $t^*$ (in seconds) does pure rolling without slipping begin?',
    numericAnswer: 2,
    numericTolerance: 0.05,
    unit: 's',
    explanation:
      'For a solid cylinder, $t^* = \\frac{v_0}{3\\mu_k g} = \\frac{12}{3(0.20)(10)} = \\frac{12}{6.0} = 2.0\\text{ s}$ (at $v^* = 8.0\\text{ m/s}$).',
  },
  {
    id: 'rot-q11',
    chapterId: 'rotational-motion',
    topicId: 'relative-rotational-motion',
    difficulty: 'Medium',
    type: 'numerical',
    prompt:
      'Turntable A spins at $+2.0\\text{ rad/s}$ (CCW) while concentric arm B spins at $-4.0\\text{ rad/s}$ (CW). What is the magnitude of the relative angular velocity $|\\omega_{B/A}|$ (in rad/s)?',
    numericAnswer: 6,
    numericTolerance: 0.05,
    unit: 'rad/s',
    explanation:
      '$\\omega_{B/A} = \\omega_B - \\omega_A = -4.0 - (+2.0) = -6.0\\text{ rad/s}$, so $|\\omega_{B/A}| = 6.0\\text{ rad/s}$.',
  },
];
