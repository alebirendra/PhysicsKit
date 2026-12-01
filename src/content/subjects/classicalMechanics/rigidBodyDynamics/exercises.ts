import type { PracticeQuestion } from '../../../../types/physics';

export const RIGID_BODY_EXERCISES: PracticeQuestion[] = [
  {
    id: 'rb-q1',
    chapterId: 'rigid-body-dynamics',
    topicId: 'rigid-body-motion',
    difficulty: 'Easy',
    type: 'numerical',
    prompt:
      'A rigid bar translates horizontally at $v_{\\text{CM}} = 4.0\\text{ m/s}$ while spinning at $\\omega = 6.0\\text{ rad/s}$ about its center. A point on the advancing rim sits at radius $r = 0.50\\text{ m}$ where $\\vec{\\omega}\\times\\vec{r}\'$ points in the same direction as $\\vec{v}_{\\text{CM}}$. What is that point’s total speed (in $\\text{m/s}$)?',
    numericAnswer: 7,
    numericTolerance: 0.1,
    unit: 'm/s',
    explanation:
      '$v = v_{\\text{CM}} + \\omega r = 4.0 + (6.0)(0.50) = 7.0\\text{ m/s}$.',
  },
  {
    id: 'rb-q2',
    chapterId: 'rigid-body-dynamics',
    topicId: 'translation-and-rotation',
    difficulty: 'Easy',
    type: 'numerical',
    prompt:
      'A wheel of radius $R = 0.40\\text{ m}$ rolls without slipping along a straight track at center speed $v_{\\text{CM}} = 9.0\\text{ m/s}$. What is the instantaneous speed of the topmost point on its rim (in $\\text{m/s}$)?',
    numericAnswer: 18,
    numericTolerance: 0.1,
    unit: 'm/s',
    explanation:
      'Measured from the bottom contact Instantaneous Center (IC), the top rim sits at distance $2R$, so $v_{\\text{top}} = 2v_{\\text{CM}} = 18.0\\text{ m/s}$.',
  },
  {
    id: 'rb-q3',
    chapterId: 'rigid-body-dynamics',
    topicId: 'rotational-kinetic-energy',
    difficulty: 'Easy',
    type: 'numerical',
    prompt:
      'A rotor of moment of inertia $I = 0.50\\text{ kg}\\cdot\\text{m}^2$ spins about a fixed axle at $\\omega = 12\\text{ rad/s}$. What is its rotational kinetic energy $K_{\\text{rot}}$ (in $\\text{J}$)?',
    numericAnswer: 36,
    numericTolerance: 0.2,
    unit: 'J',
    explanation:
      '$K_{\\text{rot}} = \\frac{1}{2}I\\omega^2 = 0.5(0.50)(12)^2 = 0.25(144) = 36\\text{ J}$.',
  },
  {
    id: 'rb-q4',
    chapterId: 'rigid-body-dynamics',
    topicId: 'general-rigid-body-kinetic-energy',
    difficulty: 'Medium',
    type: 'numerical',
    prompt:
      'A solid bowling ball ($M = 5.0\\text{ kg}$, $I_{\\text{CM}} = \\frac{2}{5}MR^2$) rolls without slipping down an alley at $v_{\\text{CM}} = 4.0\\text{ m/s}$. Using König’s theorem, what is its total kinetic energy $K$ (in $\\text{J}$)?',
    numericAnswer: 56,
    numericTolerance: 0.2,
    unit: 'J',
    explanation:
      '$K = \\frac{1}{2}Mv_{\\text{CM}}^2(1 + \\frac{2}{5}) = \\frac{7}{10}(5.0)(16) = 56.0\\text{ J}$.',
  },
  {
    id: 'rb-q5',
    chapterId: 'rigid-body-dynamics',
    topicId: 'rolling-body-dynamics',
    difficulty: 'Medium',
    type: 'diagram',
    prompt:
      'A uniform solid cylinder ($c = 1/2$) of mass $M = 6.0\\text{ kg}$ rolls without slipping down a $30^\\circ$ incline ($\\sin 30^\\circ = 0.50$, $g = 9.81\\text{ m/s}^2$). What is its center-of-mass acceleration $a_{\\text{CM}}$ (in $\\text{m/s}^2$)?',
    diagram: {
      kind: 'rb-rolling-incline',
      title: 'Solid cylinder rolling without slipping down a 30° incline',
    },
    numericAnswer: 3.27,
    numericTolerance: 0.05,
    unit: 'm/s²',
    explanation:
      '$a_{\\text{CM}} = \\frac{g\\sin 30^\\circ}{1 + 1/2} = \\frac{9.81(0.50)}{1.5} = 3.27\\text{ m/s}^2$.',
  },
  {
    id: 'rb-q6',
    chapterId: 'rigid-body-dynamics',
    topicId: 'rolling-body-dynamics',
    difficulty: 'Hard',
    type: 'numerical',
    prompt:
      'A thin circular hoop ($c = 1$) rolls down a $45^\\circ$ ramp ($\\tan 45^\\circ = 1$). What minimum coefficient of static friction $\\mu_{\\text{crit}}$ is required so it rolls without slipping?',
    numericAnswer: 0.5,
    numericTolerance: 0.01,
    unit: '',
    explanation:
      '$\\mu_{\\text{crit}} = \\frac{c}{1 + c}\\tan\\theta = \\frac{1}{1 + 1}(1) = 0.50$.',
  },
  {
    id: 'rb-q7',
    chapterId: 'rigid-body-dynamics',
    topicId: 'rotational-equations-of-motion',
    difficulty: 'Medium',
    type: 'numerical',
    prompt:
      'A solid disk yo-yo ($c = 1/2$) unwinds vertically from rest on a light string. Taking $g = 9.81\\text{ m/s}^2$, what is its downward acceleration $a_{\\text{CM}}$ (in $\\text{m/s}^2$)?',
    numericAnswer: 6.54,
    numericTolerance: 0.06,
    unit: 'm/s²',
    explanation:
      '$a_{\\text{CM}} = \\frac{g}{1 + c} = \\frac{9.81}{1.5} = 6.54\\text{ m/s}^2$.',
  },
  {
    id: 'rb-q8',
    chapterId: 'rigid-body-dynamics',
    topicId: 'physical-pendulum',
    difficulty: 'Medium',
    type: 'diagram',
    prompt:
      'A uniform slender rod of length $L = 1.50\\text{ m}$ swings as a physical pendulum about a pivot located at one end ($d = L/2$). What is its equivalent simple-pendulum length $L_{\\text{eq}} = I/(Md)$ (in $\\text{m}$)?',
    diagram: {
      kind: 'rb-physical-pendulum-q',
      title: 'Uniform rod of length L = 1.50 m pivoted at one end',
    },
    numericAnswer: 1.0,
    numericTolerance: 0.02,
    unit: 'm',
    explanation:
      '$L_{\\text{eq}} = \\frac{\\frac{1}{3}ML^2}{M(L/2)} = \\frac{2}{3}L = \\frac{2}{3}(1.50) = 1.00\\text{ m}$.',
  },
  {
    id: 'rb-q9',
    chapterId: 'rigid-body-dynamics',
    topicId: 'compound-pendulum',
    difficulty: 'Medium',
    type: 'conceptual',
    prompt:
      'On a Kater reversible pendulum, two unequal pivot distances $d_1 \\ne d_2$ on opposite sides of the center of mass yield the exact same oscillation period $T$. What equals $d_1 + d_2$?',
    options: [
      'Half of the equivalent simple-pendulum length',
      'The exact equivalent simple-pendulum length L_eq = gT²/(4π²)',
      'The radius of gyration k_CM',
      'Zero',
    ],
    correctOptionIndex: 1,
    explanation:
      'When $T(d_1) = T(d_2)$ with $d_1 \\ne d_2$, $d_1 d_2 = k_{\\text{CM}}^2$, so $L_{\\text{eq}} = d_1 + k_{\\text{CM}}^2/d_1 = d_1 + d_2$.',
  },
  {
    id: 'rb-q10',
    chapterId: 'rigid-body-dynamics',
    topicId: 'torsional-pendulum',
    difficulty: 'Easy',
    type: 'numerical',
    prompt:
      'A torsional pendulum has rotor inertia $I = 0.25\\text{ kg}\\cdot\\text{m}^2$ suspended from a wire with torsion constant $\\kappa = 4.0\\text{ N}\\cdot\\text{m/rad}$. What is its angular oscillation frequency $\\omega_n = \\sqrt{\\kappa/I}$ (in $\\text{rad/s}$)?',
    numericAnswer: 4.0,
    numericTolerance: 0.05,
    unit: 'rad/s',
    explanation:
      '$\\omega_n = \\sqrt{\\kappa/I} = \\sqrt{4.0 / 0.25} = \\sqrt{16} = 4.0\\text{ rad/s}$.',
  },
  {
    id: 'rb-q11',
    chapterId: 'rigid-body-dynamics',
    topicId: 'gyroscopic-motion',
    difficulty: 'Medium',
    type: 'diagram',
    prompt:
      'A gyroscope flywheel of mass $M = 1.0\\text{ kg}$ and spin inertia $I_s = 0.010\\text{ kg}\\cdot\\text{m}^2$ sits at offset $d = 0.20\\text{ m}$ from its pivot and spins at $\\omega_s = 100\\text{ rad/s}$. Taking $g = 9.81\\text{ m/s}^2$, find its steady precession rate $\\Omega_p$ (in $\\text{rad/s}$).',
    diagram: {
      kind: 'rb-gyroscope-precession',
      title: 'Flywheel gyroscope at pivot offset d = 0.20 m precessing under gravity',
    },
    numericAnswer: 1.96,
    numericTolerance: 0.04,
    unit: 'rad/s',
    explanation:
      '$\\Omega_p = \\frac{Mgd}{I_s\\omega_s} = \\frac{1.0(9.81)(0.20)}{(0.010)(100)} = \\frac{1.962}{1.0} \\approx 1.96\\text{ rad/s}$.',
  },
  {
    id: 'rb-q12',
    chapterId: 'rigid-body-dynamics',
    topicId: 'precession-and-nutation',
    difficulty: 'Hard',
    type: 'multiple-choice',
    prompt:
      'What condition guarantees that a vertical "sleeping" symmetric top ($I_3$ spin, $I_1$ transverse inertia about pivot) remains stably upright against small tilts?',
    options: [
      'L₃² ≥ 4 M g d I₁',
      'L₃ = 0',
      'I₁ ≥ 4 I₃',
      'Only when M = 0',
    ],
    correctOptionIndex: 0,
    explanation:
      'Expanding the effective potential $U_{\\text{eff}}(\\theta)$ around $\\theta = 0$ shows positive curvature only when $L_3^2 \\ge 4 M g d I_1$.',
  },
  {
    id: 'rb-q13',
    chapterId: 'rigid-body-dynamics',
    topicId: 'eulers-equations',
    difficulty: 'Medium',
    type: 'numerical',
    prompt:
      'A torque-free body ($I_1 = 2$, $I_2 = 5$, $I_3 = 8\\text{ kg}\\cdot\\text{m}^2$) has instantaneous body angular velocity $\\vec{\\omega} = (0, 2.0, 3.0)\\text{ rad/s}$. Using Euler’s first equation $I_1\\dot{\\omega}_1 = (I_2 - I_3)\\omega_2\\omega_3$, find $\\dot{\\omega}_1$ (in $\\text{rad/s}^2$).',
    numericAnswer: -9,
    numericTolerance: 0.1,
    unit: 'rad/s²',
    explanation:
      '$\\dot{\\omega}_1 = \\frac{(5 - 8)(2.0)(3.0)}{2} = \\frac{-18}{2} = -9.0\\text{ rad/s}^2$.',
  },
  {
    id: 'rb-q14',
    chapterId: 'rigid-body-dynamics',
    topicId: 'symmetric-asymmetric-tops',
    difficulty: 'Medium',
    type: 'numerical',
    prompt:
      'A flat symmetric disk ($I_1 = I_2 = 1.0$, $I_3 = 2.0\\text{ kg}\\cdot\\text{m}^2$) is tossed torque-free with axial spin $\\omega_3 = 8.0\\text{ rad/s}$. What is its body-frame precession frequency $\\Omega_{\\text{body}} = \\frac{I_3 - I_1}{I_1}\\omega_3$ (in $\\text{rad/s}$)?',
    numericAnswer: 8,
    numericTolerance: 0.1,
    unit: 'rad/s',
    explanation:
      '$\\Omega_{\\text{body}} = \\frac{2.0 - 1.0}{1.0}(8.0) = 8.0\\text{ rad/s}$.',
  },
  {
    id: 'rb-q15',
    chapterId: 'rigid-body-dynamics',
    topicId: 'intermediate-axis-instability',
    difficulty: 'Medium',
    type: 'conceptual',
    prompt:
      'An asymmetric spacecraft has principal moments $I_1 < I_2 < I_3$. If it is spun up torque-free with a slight wobble, rotation about which principal axis exhibits exponential Dzhanibekov flips?',
    options: [
      'The minor axis I₁ (smallest moment of inertia)',
      'The intermediate axis I₂',
      'The major axis I₃ (largest moment of inertia)',
      'All three axes are equally unstable',
    ],
    correctOptionIndex: 1,
    explanation:
      'In Euler’s linearized equations, only the intermediate axis $I_2$ yields a positive growth sign $(I_2 - I_1)(I_3 - I_2) > 0$, driving periodic $180^\\circ$ flips.',
  },
];
