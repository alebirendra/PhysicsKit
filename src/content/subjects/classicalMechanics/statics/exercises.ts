import type { PracticeQuestion } from '../../../../types/physics';

export const STATICS_EXERCISES: PracticeQuestion[] = [
  {
    id: 'stat-q1',
    chapterId: 'statics',
    topicId: 'conditions-of-equilibrium',
    difficulty: 'Easy',
    type: 'conceptual',
    prompt:
      'A uniform horizontal rod experiences two equal and opposite vertical forces $+20\\text{ N}$ at its left end and $-20\\text{ N}$ at its right end ($L = 1.0\\text{ m}$). Which statement accurately describes its state?',
    options: [
      'It is in complete static equilibrium because ΣF = 0',
      'It is in translational equilibrium (ΣF = 0) but NOT rotational equilibrium (Στ ≠ 0)',
      'It is in rotational equilibrium but NOT translational equilibrium',
      'Its center of mass accelerates upward at 20 N/m',
    ],
    correctOptionIndex: 1,
    explanation:
      'The net force sums to zero ($+20 - 20 = 0$), so the center of mass stays stationary, but the forces form a pure couple of $20\\text{ N}\\cdot\\text{m}$ causing angular acceleration.',
  },
  {
    id: 'stat-q2',
    chapterId: 'statics',
    topicId: 'concurrent-forces-equilibrium',
    difficulty: 'Medium',
    type: 'diagram',
    prompt:
      'A $100\\text{ N}$ stage lamp hangs from two symmetrical cables, each rising at $30^\\circ$ above the horizontal ceiling beams. What is the tension $T$ in each cable (in $\\text{N}$)?',
    diagram: {
      kind: 'statics-concurrent-rope',
      title: 'Symmetrical two-cable suspension holding 100 N weight at 30°',
    },
    numericAnswer: 100,
    numericTolerance: 0.5,
    unit: 'N',
    explanation:
      'Vertical equilibrium gives $2T\\sin 30^\\circ = 100\\text{ N}$. Since $\\sin 30^\\circ = 0.5$, $2T(0.5) = T = 100\\text{ N}$.',
  },
  {
    id: 'stat-q3',
    chapterId: 'statics',
    topicId: 'rotational-equilibrium',
    difficulty: 'Easy',
    type: 'numerical',
    prompt:
      'A uniform $4.0\\text{ m}$ seesaw balances horizontally on a central fulcrum. A child weighing $320\\text{ N}$ sits $1.5\\text{ m}$ to the left of the pivot. How far to the right of the pivot (in $\\text{m}$) must a $240\\text{ N}$ child sit for rotational equilibrium?',
    numericAnswer: 2.0,
    numericTolerance: 0.05,
    unit: 'm',
    explanation:
      'Setting $\\sum \\tau_{\\text{pivot}} = 0$ gives $320(1.5) = 240\\,x \\implies x = 480/240 = 2.0\\text{ m}$.',
  },
  {
    id: 'stat-q4',
    chapterId: 'statics',
    topicId: 'concurrent-forces-equilibrium',
    difficulty: 'Medium',
    type: 'numerical',
    prompt:
      'A $120\\text{ N}$ crate hangs from a ceiling rope (Rope 1, vertical) and is pulled sideways by a horizontal rope (Rope 2) until Rope 1 tilts at $37^\\circ$ to the vertical ($\\tan 37^\\circ = 0.75$). What horizontal tension $T_2$ (in $\\text{N}$) holds it there?',
    numericAnswer: 90,
    numericTolerance: 1.0,
    unit: 'N',
    explanation:
      'Since $T_1\\cos 37^\\circ = 120\\text{ N}$ and $T_2 = T_1\\sin 37^\\circ$, dividing gives $T_2 = 120\\tan 37^\\circ = 120(0.75) = 90\\text{ N}$.',
  },
  {
    id: 'stat-q5',
    chapterId: 'statics',
    topicId: 'nonconcurrent-forces-equilibrium',
    difficulty: 'Medium',
    type: 'multiple-choice',
    prompt:
      'Three coplanar non-parallel forces hold an L-shaped bracket completely motionless. If the lines of action of Force 1 and Force 2 cross at point $P$, where must the line of action of Force 3 pass?',
    options: [
      'Through the center of mass only',
      'Parallel to Force 1',
      'Directly through the exact same intersection point P',
      'Perpendicular to Force 2 at the outer corner',
    ],
    correctOptionIndex: 2,
    explanation:
      'Evaluating $\\sum \\tau_P = 0$: since Forces 1 and 2 pass through $P$, they have zero moment about $P$, forcing Force 3’s moment arm about $P$ to be zero too.',
  },
  {
    id: 'stat-q6',
    chapterId: 'statics',
    topicId: 'moments-and-couples',
    difficulty: 'Easy',
    type: 'numerical',
    prompt:
      'A mechanic twists a steering wheel of diameter $0.40\\text{ m}$ with a pure force couple of $+35\\text{ N}$ upward on the right rim and $-35\\text{ N}$ downward on the left rim. What is the torque magnitude (in $\\text{N}\\cdot\\text{m}$) about a point located $5.0\\text{ m}$ away?',
    numericAnswer: 14,
    numericTolerance: 0.2,
    unit: 'N·m',
    explanation:
      'A pure couple is a free vector whose moment $C = F d_\\perp = (35\\text{ N})(0.40\\text{ m}) = 14\\text{ N}\\cdot\\text{m}$ is independent of reference point.',
  },
  {
    id: 'stat-q7',
    chapterId: 'statics',
    topicId: 'center-of-gravity',
    difficulty: 'Medium',
    type: 'conceptual',
    prompt:
      'A $1000\\text{ m}$-tall uniform steel tower stands vertically on a planet whose surface gravity weakens noticeably with altitude. How does the tower’s Center of Gravity compare to its Center of Mass?',
    options: [
      'CG lies slightly BELOW CM because lower sections carry greater weight per unit mass',
      'CG lies slightly ABOVE CM because potential energy increases upward',
      'CG and CM coincide identically because density is uniform',
      'CG shifts horizontally toward the East',
    ],
    correctOptionIndex: 0,
    explanation:
      'Because local $g(y)$ decreases with altitude, lower mass elements experience larger gravitational force $dm\\,g(y)$ than upper ones, shifting CG slightly downward.',
  },
  {
    id: 'stat-q8',
    chapterId: 'statics',
    topicId: 'center-of-mass-and-centroid',
    difficulty: 'Hard',
    type: 'numerical',
    prompt:
      'A uniform circular disk of radius $R = 6.0\\text{ cm}$ centered at $(0, 0)$ has a circular hole of radius $r = 2.0\\text{ cm}$ punched out with its center at $x = +3.0\\text{ cm}$. What is the $x$-coordinate of the remaining plate’s centroid (in $\\text{cm}$)?',
    numericAnswer: -0.375,
    numericTolerance: 0.02,
    unit: 'cm',
    explanation:
      '$\\bar{x} = \\frac{A_1(0) - A_2(3.0)}{A_1 - A_2} = \\frac{-\\pi(2)^2(3.0)}{\\pi(6^2 - 2^2)} = \\frac{-12}{32} = -0.375\\text{ cm}$.',
  },
  {
    id: 'stat-q9',
    chapterId: 'statics',
    topicId: 'static-friction-limiting-equilibrium',
    difficulty: 'Medium',
    type: 'numerical',
    prompt:
      'A wooden block sits on an adjustable ramp with static friction coefficient $\\mu_s = 0.577$ ($\\approx 1/\\sqrt{3}$). At what ramp inclination angle $\\theta$ (in degrees) does the block reach limiting equilibrium on the verge of sliding?',
    numericAnswer: 30,
    numericTolerance: 0.5,
    unit: '°',
    explanation:
      'Limiting slip occurs at the angle of repose $\\theta = \\arctan(\\mu_s) = \\arctan(0.577) \\approx 30.0^\\circ$.',
  },
  {
    id: 'stat-q10',
    chapterId: 'statics',
    topicId: 'ladders-and-beams',
    difficulty: 'Hard',
    type: 'diagram',
    prompt:
      'A uniform $20\\text{ kg}$ ladder ($g = 10\\text{ m/s}^2$) leans at $45^\\circ$ against a frictionless vertical wall. What horizontal normal force $N_w$ (in $\\text{N}$) does the wall exert on the top of the ladder?',
    diagram: {
      kind: 'statics-ladder-wall',
      title: 'Uniform 20 kg ladder at 45° leaning against a smooth vertical wall',
    },
    numericAnswer: 100,
    numericTolerance: 1.0,
    unit: 'N',
    explanation:
      'Taking torques about the floor contact: $N_w L\\sin 45^\\circ = (200)(L/2)\\cos 45^\\circ \\implies N_w = 100\\cot 45^\\circ = 100\\text{ N}$.',
  },
  {
    id: 'stat-q11',
    chapterId: 'statics',
    topicId: 'ladders-and-beams',
    difficulty: 'Medium',
    type: 'diagram',
    prompt:
      'A weightless $10.0\\text{ m}$ simply supported beam rests on a left pin $A$ ($x=0$) and right roller $B$ ($x=10\\text{ m}$). A single downward load $P = 500\\text{ N}$ acts at $x = 7.0\\text{ m}$. Find the upward roller reaction $R_B$ (in $\\text{N}$).',
    diagram: {
      kind: 'statics-beam-loads',
      title: '10 m simply supported beam with 500 N point load at x = 7 m',
    },
    numericAnswer: 350,
    numericTolerance: 1.0,
    unit: 'N',
    explanation:
      'Taking moments about left pin $A$: $R_B(10.0) - 500(7.0) = 0 \\implies R_B = 350\\text{ N}$ (and $R_A = 150\\text{ N}$).',
  },
  {
    id: 'stat-q12',
    chapterId: 'statics',
    topicId: 'trusses-and-frames',
    difficulty: 'Medium',
    type: 'numerical',
    prompt:
      'In a symmetric triangular roof truss ($L = 8\\text{ m}$, $H = 3\\text{ m}$, rafter $\\sin\\theta = 0.60$), the left pin reaction is $A_y = 450\\text{ N}$ upward and $A_x = 0$. What is the compressive force magnitude in slanted rafter $AB$ (in $\\text{N}$)?',
    numericAnswer: 750,
    numericTolerance: 2.0,
    unit: 'N',
    explanation:
      'Vertical equilibrium at pin $A$ gives $A_y + F_{AB}\\sin\\theta = 0 \\implies |F_{AB}| = 450 / 0.60 = 750\\text{ N}$ (compression).',
  },
  {
    id: 'stat-q13',
    chapterId: 'statics',
    topicId: 'trusses-and-frames',
    difficulty: 'Easy',
    type: 'conceptual',
    prompt:
      'At an unloaded intermediate bottom joint $D$ of a truss, two horizontal chord members $AD$ and $DC$ meet collinearly while a single vertical post $BD$ rises upward from $D$. What is the axial force in vertical post $BD$?',
    options: [
      'Equal to half the roof span weight',
      'Strictly zero (a zero-force member)',
      'Equal to the tension in AD',
      'Equal to twice the roller reaction',
    ],
    correctOptionIndex: 1,
    explanation:
      'By $\\sum F_y = 0$ at joint $D$, the horizontal chords have zero vertical components and no external load acts at $D$, forcing $F_{BD} = 0$.',
  },
  {
    id: 'stat-q14',
    chapterId: 'statics',
    topicId: 'mechanical-stability',
    difficulty: 'Medium',
    type: 'multiple-choice',
    prompt:
      'A uniform crate of width $w = 0.60\\text{ m}$ and height $h = 1.20\\text{ m}$ rests on a ramp with $\\mu_s = 0.70$. As you slowly tilt the ramp upward, what happens first?',
    options: [
      'It slides first at 26.6°',
      'It tips over first at 26.6° before reaching the sliding angle of 35.0°',
      'It slides first at 35.0° before tipping at 63.4°',
      'It remains permanently locked regardless of angle',
    ],
    correctOptionIndex: 1,
    explanation:
      '$\\theta_{\\text{tip}} = \\arctan(w/h) = \\arctan(0.50) \\approx 26.6^\\circ$, while $\\theta_{\\text{slide}} = \\arctan(0.70) \\approx 35.0^\\circ$, so the crate tips first.',
  },
  {
    id: 'stat-q15',
    chapterId: 'statics',
    topicId: 'mechanical-stability',
    difficulty: 'Easy',
    type: 'true-false',
    prompt:
      'True or False: At an equilibrium coordinate $q_0$ where $dU/dq = 0$, a negative second derivative $d^2U/dq^2 < 0$ guarantees stable equilibrium.',
    options: ['True', 'False'],
    correctOptionIndex: 1,
    explanation:
      'False. A negative second derivative ($U\'\' < 0$) corresponds to a potential energy peak (local maximum), which is unstable equilibrium.',
  },
];
