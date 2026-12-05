import type { PracticeQuestion } from '../../../../types/physics';

export const PERTURBATION_THEORY_EXERCISES: PracticeQuestion[] = [
  {
    id: 'pt-q1',
    chapterId: 'perturbation-theory',
    topicId: 'pt-regular-perturbation',
    difficulty: 'Easy',
    type: 'numerical',
    prompt:
      'Use regular perturbation $x(\\varepsilon) = x_0 + \\varepsilon x_1 + O(\\varepsilon^2)$ near $x_0 = 2.0$ for $x^2 + \\varepsilon x - 4 = 0$ with $\\varepsilon = 0.20$. Compute the two-term approximation $x(0.20)$.',
    numericAnswer: 1.9,
    numericTolerance: 0.01,
    unit: '',
    explanation:
      'Expanding $(2 + \\varepsilon x_1)^2 + \\varepsilon(2) - 4 = 0$ gives $4x_1 + 2 = 0 \\implies x_1 = -0.5$. Thus $x(0.20) \\approx 2.0 + 0.20(-0.5) = 1.90$.',
  },
  {
    id: 'pt-q2',
    chapterId: 'perturbation-theory',
    topicId: 'pt-small-parameters',
    difficulty: 'Easy',
    type: 'numerical',
    prompt:
      'A nonlinear oscillator obeys $\\ddot{x} + \\omega_0^2 x + \\beta x^3 = 0$ starting from rest at $x(0) = A = 2.0\\text{ m}$ with $\\omega_0 = 4.0\\text{ rad/s}$ and $\\beta = 0.60\\text{ m}^{-2}\\text{s}^{-2}$. Calculate the dimensionless small parameter $\\varepsilon = \\frac{\\beta A^2}{\\omega_0^2}$.',
    numericAnswer: 0.15,
    numericTolerance: 0.005,
    unit: '',
    explanation:
      '$\\varepsilon = \\frac{0.60 \\times 2.0^2}{4.0^2} = \\frac{2.4}{16} = 0.15$.',
  },
  {
    id: 'pt-q3',
    chapterId: 'perturbation-theory',
    topicId: 'pt-first-order',
    difficulty: 'Medium',
    type: 'multiple-choice',
    prompt:
      'A 1D harmonic oscillator $x_0(t) = A\\cos(\\omega_0 t)$ is perturbed by $\\varepsilon H_1 = \\frac{1}{4}\\varepsilon x^4$. What is its first-order average energy shift $\\Delta E_1 = \\langle \\varepsilon H_1 \\rangle$?',
    options: [
      '$\\frac{3}{32}\\varepsilon A^4$',
      '$\\frac{1}{4}\\varepsilon A^4$',
      '$\\frac{1}{8}\\varepsilon A^4$',
      '$\\frac{3}{8}\\varepsilon A^4$',
    ],
    correctOptionIndex: 0,
    explanation:
      'Since $\\langle \\cos^4(\\omega_0 t) \\rangle = \\frac{3}{8}$, averaging $\\frac{1}{4}\\varepsilon A^4 \\cos^4(\\omega_0 t)$ gives $\\frac{3}{32}\\varepsilon A^4$.',
  },
  {
    id: 'pt-q4',
    chapterId: 'perturbation-theory',
    topicId: 'pt-higher-order',
    difficulty: 'Medium',
    type: 'conceptual',
    prompt:
      'Why does optimal asymptotic truncation stop at finite order $N^* \\sim 1/\\varepsilon$ instead of summing infinitely many perturbation terms?',
    options: [
      'Because asymptotic terms shrink up to $N^*$ and then grow factorially due to zero radius of convergence around $\\varepsilon = 0$',
      'Because all perturbation terms past order 2 are identically zero',
      'Because the unperturbed Hamiltonian changes sign at $N^*$',
      'Because $\\varepsilon$ must become negative past order $N^*$',
    ],
    correctOptionIndex: 0,
    explanation:
      'Divergent asymptotic series approach the true solution tightly around order $N^* \\sim 1/\\varepsilon$ before factorial coefficient growth causes subsequent terms to diverge.',
  },
  {
    id: 'pt-q5',
    chapterId: 'perturbation-theory',
    topicId: 'pt-secular-terms',
    difficulty: 'Medium',
    type: 'diagram',
    prompt:
      'Inspect the comparison between regular perturbation (red) and Lindstedt–Poincar\u00e9 (green) for $\\ddot{x} + \\omega_0^2 x + \\varepsilon x^3 = 0$ with $\\omega_0 = 3.0\\text{ rad/s}$, $\\varepsilon = 0.20$, and $A = 2.0$. Calculate the secular breakdown time $t_{\\text{break}} = \\frac{8\\omega_0}{3\\varepsilon A^2}$ (in s).',
    diagram: {
      kind: 'pt-secular-lindstedt',
      title: 'Secular divergence of regular perturbation vs bounded Lindstedt orbit',
    },
    numericAnswer: 10.0,
    numericTolerance: 0.1,
    unit: 's',
    explanation:
      'Setting the secular term magnitude $\\varepsilon \\frac{3A^3}{8\\omega_0} t = A$ yields $t_{\\text{break}} = \\frac{8(3.0)}{3(0.20)(4.0)} = \\frac{24}{2.4} = 10.0\\text{ s}$.',
  },
  {
    id: 'pt-q6',
    chapterId: 'perturbation-theory',
    topicId: 'pt-lindstedt-poincare',
    difficulty: 'Medium',
    type: 'numerical',
    prompt:
      'For the Duffing oscillator $\\ddot{x} + \\omega_0^2 x + \\varepsilon x^3 = 0$ with $\\omega_0 = 2.5\\text{ rad/s}$, $\\varepsilon = 0.40$, and $A = 2.0$, compute the first-order Lindstedt frequency shift $\\Delta\\omega = \\varepsilon\\omega_1 = \\frac{3\\varepsilon A^2}{8\\omega_0}$ (in rad/s).',
    numericAnswer: 0.24,
    numericTolerance: 0.01,
    unit: 'rad/s',
    explanation:
      '$\\Delta\\omega = \\frac{3(0.40)(2.0^2)}{8(2.5)} = \\frac{4.8}{20} = 0.24\\text{ rad/s}$.',
  },
  {
    id: 'pt-q7',
    chapterId: 'perturbation-theory',
    topicId: 'pt-multiple-scale',
    difficulty: 'Medium',
    type: 'multiple-choice',
    prompt:
      'Using two-timing ($T_0 = t$, $T_1 = \\varepsilon t$), a Rayleigh/Van der Pol self-excited oscillator has slow amplitude equation $\\frac{dA}{dT_1} = \\frac{1}{2}A\\left(1 - \\frac{A^2}{4}\\right)$. If started at $A_0 = 0.8$, what happens to $A(t)$ as $t \\to \\infty$?',
    options: [
      'It grows monotonically toward the stable limit-cycle amplitude $A^* = 2.0$',
      'It decays monotonically to $A = 0$',
      'It grows without bound to $+\\infty$',
      'It stays permanently at $A = 0.8$',
    ],
    correctOptionIndex: 0,
    explanation:
      'Since $1 - 0.8^2/4 > 0$, $dA/dT_1 > 0$ and the envelope converges smoothly onto the fixed point $A^* = 2$.',
  },
  {
    id: 'pt-q8',
    chapterId: 'perturbation-theory',
    topicId: 'pt-averaging-methods',
    difficulty: 'Easy',
    type: 'true-false',
    prompt:
      'True or False: When applying Krylov–Bogoliubov averaging to $\\ddot{x} + \\omega_0^2 x + \\varepsilon x^3 = 0$, the cycle-averaged amplitude drift $\\dot{\\bar{a}}$ vanishes identically while the phase drift $\\dot{\\bar{\\psi}}$ shifts the frequency.',
    options: ['True', 'False'],
    correctOptionIndex: 0,
    explanation:
      'True: $F(x) = -x^3$ is conservative, so $\\int_0^{2\\pi} \\cos^3\\theta\\sin\\theta\\,d\\theta = 0$ (no net amplitude growth), whereas $\\int_0^{2\\pi}\\cos^4\\theta\\,d\\theta \\neq 0$ produces the frequency shift.',
  },
  {
    id: 'pt-q9',
    chapterId: 'perturbation-theory',
    topicId: 'pt-canonical-perturbation',
    difficulty: 'Hard',
    type: 'multiple-choice',
    prompt:
      'In canonical perturbation theory with Type-2 generating function $S(J\', \\theta) = J\'\\theta + \\varepsilon S_1(J\', \\theta)$, which relation determines $S_1(J\', \\theta)$ from $H_1(J\', \\theta)$?',
    options: [
      '$\\omega_0(J\') \\frac{\\partial S_1}{\\partial \\theta} = \\langle H_1 \\rangle_\\theta - H_1(J\', \\theta)$',
      '$\\frac{\\partial S_1}{\\partial J\'} = H_0 + H_1$',
      '$\\omega_0(J\') S_1 = \\langle H_1 \\rangle_\\theta$',
      '$\\frac{\\partial^2 S_1}{\\partial t^2} = -H_1$',
    ],
    correctOptionIndex: 0,
    explanation:
      'Choosing $K_1(J\') = \\langle H_1 \\rangle_\\theta$ eliminates secular growth in $S_1$ and yields the homological PDE $\\omega_0 \\partial_\\theta S_1 = \\langle H_1 \\rangle_\\theta - H_1$.',
  },
  {
    id: 'pt-q10',
    chapterId: 'perturbation-theory',
    topicId: 'pt-adiabatic-invariants',
    difficulty: 'Easy',
    type: 'diagram',
    prompt:
      'Inspect the adiabatic phase-area diagram. A harmonic oscillator starts with energy $E_1 = 5.0\\text{ J}$ at $\\omega_1 = 2.0\\text{ rad/s}$. Its frequency is ramped very slowly ($|\\dot{\\omega}|/\\omega^2 \\ll 1$) to $\\omega_2 = 6.0\\text{ rad/s}$. Calculate the final energy $E_2$ (in J).',
    diagram: {
      kind: 'pt-adiabatic-phase-area',
      title: 'Adiabatic deformation of phase ellipse conserving action I = E/ω',
    },
    numericAnswer: 15.0,
    numericTolerance: 0.1,
    unit: 'J',
    explanation:
      'By adiabatic invariance of $I = E/\\omega$, $E_2 = E_1(\\omega_2/\\omega_1) = 5.0\\times(6.0/2.0) = 15.0\\text{ J}$.',
  },
  {
    id: 'pt-q11',
    chapterId: 'perturbation-theory',
    topicId: 'pt-resonance-nonlinear',
    difficulty: 'Medium',
    type: 'diagram',
    prompt:
      'Inspect the bent nonlinear Duffing resonance diagram with $\\omega_0 = 3.0\\text{ rad/s}$ and hardening parameter $\\varepsilon = 1.0$. Along the backbone curve $\\Omega_{\\text{bb}}(A) = \\sqrt{\\omega_0^2 + \\frac{3}{4}\\varepsilon A^2}$, calculate $\\Omega_{\\text{bb}}$ (in rad/s) when $A = 4.0$.',
    diagram: {
      kind: 'pt-duffing-resonance-bend',
      title: 'Bent hardening Duffing resonance curve and 3-root overhang',
    },
    numericAnswer: 4.583,
    numericTolerance: 0.05,
    unit: 'rad/s',
    explanation:
      '$\\Omega_{\\text{bb}} = \\sqrt{3.0^2 + \\frac{3}{4}(1.0)(4.0^2)} = \\sqrt{9 + 12} = \\sqrt{21} \\approx 4.583\\text{ rad/s}$.',
  },
  {
    id: 'pt-q12',
    chapterId: 'perturbation-theory',
    topicId: 'pt-intro-methods',
    difficulty: 'Hard',
    type: 'numerical',
    prompt:
      'A canonical oscillator has unperturbed action $J\' = 2.0\\text{ J}\\cdot\\text{s}$, $m = 1.0\\text{ kg}$, $\\omega_0 = 2.0\\text{ rad/s}$, and new Hamiltonian $K(J\') = \\omega_0 J\' + \\frac{3\\varepsilon (J\')^2}{8 m^2 \\omega_0^2}$ with $\\varepsilon = 0.25$. Compute the perturbed angular frequency $\\omega(J\') = \\frac{\\partial K}{\\partial J\'}$ (in rad/s).',
    numericAnswer: 2.094,
    numericTolerance: 0.01,
    unit: 'rad/s',
    explanation:
      'Differentiating $K(J\')$ gives $\\omega(J\') = \\omega_0 + \\frac{3\\varepsilon J\'}{4 m^2 \\omega_0^2} = 2.0 + \\frac{3(0.25)(2.0)}{4(1)(4.0)} = 2.0 + \\frac{1.5}{16} = 2.09375\\text{ rad/s}$.',
  },
];
