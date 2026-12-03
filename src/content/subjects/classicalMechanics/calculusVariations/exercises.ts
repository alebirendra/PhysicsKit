import type { PracticeQuestion } from '../../../../types/physics';

export const CALCULUS_VARIATIONS_EXERCISES: PracticeQuestion[] = [
  {
    id: 'cv-q1',
    chapterId: 'calculus-of-variations',
    topicId: 'cv-functionals',
    difficulty: 'Easy',
    type: 'conceptual',
    prompt:
      'Which mathematical object accurately describes the Euclidean arc-length integral $L[y] = \\int_a^b \\sqrt{1 + [y\'(x)]^2}\\,dx$?',
    options: [
      'A functional mapping each admissible curve $y(x)$ to a real scalar length',
      'An ordinary real-valued function of a single scalar point $x$',
      'A vector field pointing normal to the curve $y(x)$',
      'A linear algebraic matrix transformation on $\\mathbb{R}^2$',
    ],
    correctOptionIndex: 0,
    explanation:
      'A functional takes an entire curve $y(x)$ over $[a, b]$ as its input and evaluates a definite integral to return a single real number.',
  },
  {
    id: 'cv-q2',
    chapterId: 'calculus-of-variations',
    topicId: 'cv-variational-principles',
    difficulty: 'Easy',
    type: 'true-false',
    prompt:
      'True or False: In Johann Bernoulli’s brachistochrone problem under uniform gravity, a straight line connecting $(0, 0)$ to $(x_f, y_f)$ always yields a shorter descent time than an inverted cycloid.',
    options: ['True', 'False'],
    correctOptionIndex: 1,
    explanation:
      'False. The straight line minimizes geometric arc length, whereas the inverted cycloid plunges steeply early to build speed $v = \\sqrt{2gy}$ and minimizes total travel time.',
  },
  {
    id: 'cv-q3',
    chapterId: 'calculus-of-variations',
    topicId: 'cv-first-variation',
    difficulty: 'Easy',
    type: 'diagram',
    prompt:
      'Inspect the variational path diagram showing the stationary arc-length extremal $y^*(x)$ joining $(0, 0)$ to $(4, 3)$ surrounded by a trial curve $y(x) = y^*(x) + \\varepsilon\\sin(\\pi x/4)$. Calculate the minimum extremal arc length $L^*$ (in m).',
    diagram: {
      kind: 'cv-variation-curve',
      title: 'Arc-length extremal between (0, 0) and (4, 3) with sinusoidal variation',
    },
    numericAnswer: 5.0,
    numericTolerance: 0.05,
    unit: 'm',
    explanation:
      'For the Euclidean arc-length functional, Euler-Lagrange yields $y\'\' = 0$ (a straight line), giving $L^* = \\sqrt{(4 - 0)^2 + (3 - 0)^2} = 5.0\\text{ m}$.',
  },
  {
    id: 'cv-q4',
    chapterId: 'calculus-of-variations',
    topicId: 'cv-stationary-action',
    difficulty: 'Medium',
    type: 'numerical',
    prompt:
      'A $2.0\\text{ kg}$ particle moves vertically in uniform gravity from $x(0) = 0$ to $x(T)$ over $T = 2.0\\text{ s}$. Adding a fixed-endpoint virtual variation $\\delta x(t) = \\varepsilon\\sin(\\pi t/T)$ with $\\varepsilon = 1.0\\text{ m}$ increases Hamilton’s action by $\\Delta S = m\\pi^2\\varepsilon^2 / (4T)$. Calculate $\\Delta S$ (in J·s).',
    numericAnswer: 2.467,
    numericTolerance: 0.05,
    unit: 'J·s',
    explanation:
      'Substituting the parameters yields $\\Delta S = (2.0 \\times \\pi^2 \\times 1.0^2) / (4 \\times 2.0) = \\pi^2 / 4 \\approx 2.467\\text{ J}\\cdot\\text{s}$.',
  },
  {
    id: 'cv-q5',
    chapterId: 'calculus-of-variations',
    topicId: 'cv-euler-lagrange',
    difficulty: 'Medium',
    type: 'multiple-choice',
    prompt:
      'Consider the functional $J[y] = \\int_0^1 \\bigl[\\frac{1}{2}(y\')^2 + 3y\\bigr]\\,dx$ with fixed boundary values $y(0) = 0$ and $y(1) = 0$. Which differential equation does the Euler-Lagrange condition produce?',
    options: [
      '$y\'\'(x) = 3$',
      '$y\'\'(x) = -3$',
      '$y\'(x) = 3x$',
      '$y\'\'(x) + 3y(x) = 0$',
    ],
    correctOptionIndex: 0,
    explanation:
      'With $F = \\frac{1}{2}(y\')^2 + 3y$, we have $\\partial F/\\partial y = 3$ and $\\partial F/\\partial y\' = y\'$, so $\\partial F/\\partial y - (d/dx)(\\partial F/\\partial y\') = 3 - y\'\' = 0 \\implies y\'\' = 3$.',
  },
  {
    id: 'cv-q6',
    chapterId: 'calculus-of-variations',
    topicId: 'cv-boundary-conditions',
    difficulty: 'Medium',
    type: 'numerical',
    prompt:
      'Find the shortest distance $L_{\\min}$ from the fixed origin $(0, 0)$ to a movable endpoint constrained to glide freely along the target line $\\psi(x) = x - 6$ (in m).',
    numericAnswer: 4.243,
    numericTolerance: 0.06,
    unit: 'm',
    explanation:
      'Transversality for Euclidean arc length requires orthogonal entry ($y\'\\psi\' = -1$). With $\\psi\' = 1$, $y = -x$ meets $y = x - 6$ at $(3, -3)$, giving $L_{\\min} = \\sqrt{3^2 + (-3)^2} = 3\\sqrt{2} \\approx 4.243\\text{ m}$.',
  },
  {
    id: 'cv-q7',
    chapterId: 'calculus-of-variations',
    topicId: 'cv-variational-constraints',
    difficulty: 'Easy',
    type: 'conceptual',
    prompt:
      'Which statement best distinguishes a global isoperimetric constraint from a pointwise holonomic constraint in variational problems?',
    options: [
      'An isoperimetric constraint fixes a definite integral $\\int G(x, y, y\')\\,dx = C$ across the whole interval, whereas a holonomic constraint enforces $g(x, y) = 0$ at every point',
      'An isoperimetric constraint eliminates all boundary conditions automatically',
      'A holonomic constraint always requires maximizing enclosed area',
      'Isoperimetric constraints only apply to two-dimensional vectors, not functions',
    ],
    correctOptionIndex: 0,
    explanation:
      'Isoperimetric conditions hold globally as integrals over $[x_1, x_2]$, while holonomic constraints hold locally point-by-point along the trajectory.',
  },
  {
    id: 'cv-q8',
    chapterId: 'calculus-of-variations',
    topicId: 'cv-lagrange-multipliers',
    difficulty: 'Hard',
    type: 'numerical',
    prompt:
      'A uniform hanging chain (linear density $\\mu = 1.0\\text{ kg/m}$) minimizes gravitational potential energy between two level posts under fixed length $L$. Its equilibrium shape is the catenary $y(x) = a\\cosh(x/a)$ with parameter $a = 2.50\\text{ m}$. Calculate the constant horizontal tension $H = \\mu g a$ in the chain ($g = 9.81\\text{ m/s}^2$, in N).',
    numericAnswer: 24.53,
    numericTolerance: 0.25,
    unit: 'N',
    explanation:
      'In the catenary derivation using a Lagrange multiplier $\\lambda$, Beltrami’s constant scales the horizontal tension ratio $a = H / (\\mu g)$, yielding $H = 1.0 \\times 9.81 \\times 2.50 = 24.525\\text{ N}$.',
  },
  {
    id: 'cv-q9',
    chapterId: 'calculus-of-variations',
    topicId: 'cv-isoperimetric-problems',
    difficulty: 'Easy',
    type: 'diagram',
    prompt:
      'Examine the Dido coastline diagram showing a semicircular fence of radius $R = 2.0\\text{ m}$ anchored to a straight shoreline of span $4.0\\text{ m}$ (total fence length $L = \\pi R$). Calculate the maximum enclosed area $A_{\\max}$ (in m²).',
    diagram: {
      kind: 'cv-catenary-dido',
      title: 'Dido semicircle of radius 2.0 m anchored along straight coastline',
    },
    numericAnswer: 6.283,
    numericTolerance: 0.08,
    unit: 'm²',
    explanation:
      'A semicircular fence encloses $A_{\\max} = \\frac{1}{2}\\pi R^2 = \\frac{1}{2}\\pi (2.0)^2 = 2\\pi \\approx 6.283\\text{ m}^2$.',
  },
  {
    id: 'cv-q10',
    chapterId: 'calculus-of-variations',
    topicId: 'cv-mechanical-applications',
    difficulty: 'Hard',
    type: 'diagram',
    prompt:
      'Inspect the rotating vertical hoop diagram ($R = 0.50\\text{ m}$, $g = 9.81\\text{ m/s}^2$) spinning at $\\omega = 6.26\\text{ rad/s} > \\omega_c$. Using the Euler-Lagrange equilibrium relation $\\cos\\theta_0 = g / (\\omega^2 R)$, calculate the stable off-bottom equilibrium angle $\\theta_0$ (in degrees).',
    diagram: {
      kind: 'cv-hoop-equilibrium',
      title: 'Bead equilibrium on vertical hoop of radius 0.50 m spinning at 6.26 rad/s',
    },
    numericAnswer: 60.0,
    numericTolerance: 0.8,
    unit: 'deg',
    explanation:
      'Evaluating $\\cos\\theta_0 = 9.81 / (6.26^2 \\times 0.50) = 9.81 / 19.5938 \\approx 0.5007$ gives $\\theta_0 = \\arccos(0.5007) \\approx 60.0^\\circ$.',
  },
];
