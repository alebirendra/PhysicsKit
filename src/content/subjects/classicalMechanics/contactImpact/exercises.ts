import type { PracticeQuestion } from '../../../../types/physics';

export const CONTACT_IMPACT_EXERCISES: PracticeQuestion[] = [
  {
    id: 'cim-q1',
    chapterId: 'contact-impact-mechanics',
    topicId: 'cim-unilateral-constraints',
    difficulty: 'Easy',
    type: 'conceptual',
    prompt:
      'Under Signorini–Fichera unilateral complementarity ($g_n \\ge 0,\\; \\lambda_n \\ge 0,\\; g_n\\lambda_n = 0$), which state is physically impossible for a non-adhesive block resting on a rigid floor?',
    diagram: {
      kind: 'cim-signorini-cone-q',
      title: 'Signorini complementarity (g_n, λ_n) & Coulomb friction cone',
    },
    options: [
      'Positive gap $g_n > 0$ with positive downward tensile floor pull $\\lambda_n < 0$',
      'Zero gap $g_n = 0$ with positive normal push $\\lambda_n = mg > 0$',
      'Positive gap $g_n > 0$ with zero floor force $\\lambda_n = 0$',
      'Zero gap $g_n = 0$ right at impending liftoff with $\\lambda_n = 0$',
    ],
    correctOptionIndex: 0,
    explanation:
      'A unilateral non-adhesive floor cannot pull ($\lambda_n < 0$) and cannot exert force across an open gap ($g_n > 0$).',
  },
  {
    id: 'cim-q2',
    chapterId: 'contact-impact-mechanics',
    topicId: 'cim-unilateral-constraints',
    difficulty: 'Medium',
    type: 'numerical',
    prompt:
      'A coin rests unattached on a piston oscillating vertically at $\\omega = 25\\text{ rad/s}$ ($g = 9.81\\text{ m/s}^2$). What maximum oscillation amplitude $A_{\\text{max}}$ (in millimeters) allows the coin to stay in continuous unilateral contact?',
    numericAnswer: 15.7,
    numericTolerance: 0.3,
    unit: 'mm',
    explanation:
      'Liftoff occurs when peak downward plate acceleration equals g: $A_{\\text{max}} = g/\\omega^2 = 9.81 / 625 = 0.0157\\text{ m} = 15.7\\text{ mm}$.',
  },
  {
    id: 'cim-q3',
    chapterId: 'contact-impact-mechanics',
    topicId: 'cim-frictional-contact',
    difficulty: 'Easy',
    type: 'numerical',
    prompt:
      'A crate sits on a flat steel ramp whose static friction coefficient is $\\mu_s = 0.58$. At what critical tilt angle $\\theta_c$ (in degrees) does the crate reach the boundary of the Coulomb friction cone and begin slipping?',
    numericAnswer: 30.1,
    numericTolerance: 0.4,
    unit: '°',
    explanation:
      'Slipping begins when $\\tan\\theta_c = \\mu_s = 0.58$, giving $\\theta_c = \\arctan(0.58) \\approx 30.1^\\circ$.',
  },
  {
    id: 'cim-q4',
    chapterId: 'contact-impact-mechanics',
    topicId: 'cim-impact-dynamics',
    difficulty: 'Medium',
    type: 'numerical',
    prompt:
      'A uniform rod ($m = 4.0\\text{ kg}$, $I_{\\text{cm}} = 0.48\\text{ kg}\\cdot\\text{m}^2$) hits a rigid peg vertically at lever distance $d = 0.40\\text{ m}$ from its center of mass. What is the effective normal contact mass $m_{\\text{eff}}$ (in kg)?',
    diagram: {
      kind: 'cim-eccentric-impulse-q',
      title: 'Eccentric rigid-body normal impact with lever arm d',
    },
    numericAnswer: 1.71,
    numericTolerance: 0.05,
    unit: 'kg',
    explanation:
      '$m_{\\text{eff}}^{-1} = 1/m + d^2/I_{\\text{cm}} = 1/4 + 0.16/0.48 = 0.25 + 0.3333 = 0.5833\\text{ kg}^{-1} \\implies m_{\\text{eff}} = 12/7 \\approx 1.714\\text{ kg}$.',
  },
  {
    id: 'cim-q5',
    chapterId: 'contact-impact-mechanics',
    topicId: 'cim-impulse-collision',
    difficulty: 'Hard',
    type: 'multiple-choice',
    prompt:
      'In Darboux–Keller incremental impact space, an eccentric rough impact reaches $v_t = 0$ mid-compression with Delassus coupling $|W_{nt}/W_{tt}| = 0.55$. If the friction coefficient is $\\mu = 0.35$, what happens immediately afterward?',
    options: [
      'Slip reverses direction ($v_t$ crosses zero) because the required sticking ratio $0.55$ exceeds $\\mu = 0.35$',
      'The contact remains permanently stuck at $v_t = 0$',
      'Normal impulse $P_n$ becomes negative',
      'Both $v_n$ and $v_t$ drop to zero permanently',
    ],
    correctOptionIndex: 0,
    explanation:
      'Sticking requires $|dP_t/dP_n| = |W_{nt}/W_{tt}| \\le \\mu$. Since $0.55 > 0.35$, friction saturates and drives slip reversal.',
  },
  {
    id: 'cim-q6',
    chapterId: 'contact-impact-mechanics',
    topicId: 'cim-restitution-laws',
    difficulty: 'Hard',
    type: 'numerical',
    prompt:
      'Using Stronge’s energetic restitution law ($e_* = 0.75$), an impact absorbs $|W_c| = 16.0\\text{ J}$ of normal deformation work during compression. How much normal work $W_r$ (in Joules) is recovered during restitution?',
    numericAnswer: 9.0,
    numericTolerance: 0.1,
    unit: 'J',
    explanation:
      'Stronge’s energetic definition sets $W_r / |W_c| = e_*^2$, so $W_r = (0.75)^2(16.0) = 0.5625 \\times 16.0 = 9.0\\text{ J}$.',
  },
  {
    id: 'cim-q7',
    chapterId: 'contact-impact-mechanics',
    topicId: 'cim-simultaneous-impacts',
    difficulty: 'Medium',
    type: 'multiple-choice',
    prompt:
      'For a 1D chain of 4 identical spheres ($m$ each) with 3 internal contacts, what is the $(1,2)$ off-diagonal coupling term $W_{12}$ of the symmetric Delassus matrix $\\mathbf{W} = \\mathbf{J}M^{-1}\\mathbf{J}^T$?',
    options: [
      '$-1/m$ (because sphere 2 sits between contacts 1 and 2 with opposite sign entries $+1$ and $-1$)',
      '$+2/m$',
      '$0$',
      '$-2/m$',
    ],
    correctOptionIndex: 0,
    explanation:
      'Row 1 of $\\mathbf{J}$ has $+1$ on mass 2 and Row 2 has $-1$ on mass 2, yielding $W_{12} = (+1)(-1)/m = -1/m$.',
  },
  {
    id: 'cim-q8',
    chapterId: 'contact-impact-mechanics',
    topicId: 'cim-rolling-slipping',
    difficulty: 'Medium',
    type: 'numerical',
    prompt:
      'A uniform solid cylinder ($\\beta = I/(mR^2) = 0.50$) is launched along a rough horizontal floor at $v_0 = 9.0\\text{ m/s}$ with zero initial spin ($\\omega_0 = 0$). What is its constant center-of-mass speed $v_f$ (in m/s) once pure rolling begins?',
    diagram: {
      kind: 'cim-rolling-transition-q',
      title: 'Slip-to-roll transition under kinetic friction μ_k mg',
    },
    numericAnswer: 6.0,
    numericTolerance: 0.05,
    unit: 'm/s',
    explanation:
      'Conserving angular momentum about the floor contact point gives $v_f = (v_0 + \\beta R\\omega_0)/(1 + \\beta) = 9.0 / (1 + 0.50) = 6.0\\text{ m/s}$.',
  },
  {
    id: 'cim-q9',
    chapterId: 'contact-impact-mechanics',
    topicId: 'cim-rigid-body-contact',
    difficulty: 'Hard',
    type: 'true-false',
    prompt:
      'True or False: When a solid billiard ball ($\\beta = 2/5$) is launched sliding without spin ($\\omega_0 = 0$) until pure rolling begins, exactly 2/7 (about 28.6%) of its initial kinetic energy is dissipated by kinetic friction regardless of the value of $\\mu_k > 0$.',
    options: ['True', 'False'],
    correctOptionIndex: 0,
    explanation:
      'True! $K_f / K_i = \\frac{1}{2}m(1+\\beta)v_f^2 / (\\frac{1}{2}mv_0^2) = 1/(1+\\beta) = 5/7$, so fraction lost is $\\beta/(1+\\beta) = 2/7$, independent of $\\mu_k$ and $g$.',
  },
];
