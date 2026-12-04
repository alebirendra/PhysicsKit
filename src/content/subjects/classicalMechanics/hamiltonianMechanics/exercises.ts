import type { PracticeQuestion } from '../../../../types/physics';

export const HAMILTONIAN_MECHANICS_EXERCISES: PracticeQuestion[] = [
  {
    id: 'hm-q1',
    chapterId: 'hamiltonian-mechanics',
    topicId: 'hm-legendre-transforms',
    difficulty: 'Easy',
    type: 'numerical',
    prompt:
      'A 1D particle of mass $m = 2.0\\text{ kg}$ moves with velocity $\\dot{q} = 3.0\\text{ m/s}$ in potential $U(q) = 5.0\\text{ J}$. Evaluate the Legendre identity $H(p) + L(\\dot{q}) = p\\,\\dot{q}$ (in J).',
    numericAnswer: 18.0,
    numericTolerance: 0.1,
    unit: 'J',
    explanation:
      'Canonical momentum is $p = m\\dot{q} = 2.0\\times 3.0 = 6.0\\text{ kg}\\cdot\\text{m/s}$, so $p\\dot{q} = 6.0\\times 3.0 = 18.0\\text{ J}$ (confirming $H = 9 + 5 = 14\\text{ J}$ and $L = 9 - 5 = 4\\text{ J}$, sum $18\\text{ J}$).',
  },
  {
    id: 'hm-q2',
    chapterId: 'hamiltonian-mechanics',
    topicId: 'hm-canonical-momentum',
    difficulty: 'Medium',
    type: 'multiple-choice',
    prompt:
      'A particle of mass $m$ and charge $q$ moves along $x$ in a magnetic vector potential $A_x(y) = -B_0 y$. Which expression equals its canonical momentum $p_x$?',
    options: [
      '$p_x = m\\dot{x} - q B_0 y$',
      '$p_x = m\\dot{x} + q B_0 y$',
      '$p_x = m\\dot{x}$',
      '$p_x = -q B_0 \\dot{y}$',
    ],
    correctOptionIndex: 0,
    explanation:
      'Differentiating $L = \\frac{1}{2}m(\\dot{x}^2 + \\dot{y}^2) + q\\dot{x}A_x$ with respect to $\\dot{x}$ gives $p_x = m\\dot{x} + qA_x = m\\dot{x} - qB_0 y$.',
  },
  {
    id: 'hm-q3',
    chapterId: 'hamiltonian-mechanics',
    topicId: 'hm-hamiltonian-function',
    difficulty: 'Medium',
    type: 'conceptual',
    prompt:
      'For a bead sliding smoothly along a hoop forced to spin at constant angular velocity $\\omega_0$, why is $H$ strictly conserved while total mechanical energy $T + U$ fluctuates?',
    options: [
      'Because $H = T_2 - T_0 + U$ has no explicit time dependence ($\\partial H/\\partial t = 0$), whereas driving forces perform work changing $T + U$',
      'Because kinetic energy $T$ is always negative on a hoop',
      'Because $H$ is never related to velocities',
      'Because gravity disappears when $\\omega_0 > 0$',
    ],
    correctOptionIndex: 0,
    explanation:
      'With time-dependent coordinate maps, $H$ equals the Jacobi integral $T_2 - T_0 + U$ rather than $T + U$; since $\\partial L/\\partial t = -\\partial H/\\partial t = 0$, $H$ is conserved.',
  },
  {
    id: 'hm-q4',
    chapterId: 'hamiltonian-mechanics',
    topicId: 'hm-hamiltons-equations',
    difficulty: 'Easy',
    type: 'multiple-choice',
    prompt:
      'Given the 1D anharmonic Hamiltonian $H(q, p) = \\frac{p^2}{2m} + \\frac{1}{2}kq^2 + \\frac{1}{4}\\beta q^4$, what does Hamilton’s equation $\\dot{p} = -\\partial H/\\partial q$ give?',
    options: [
      '$\\dot{p} = -kq - \\beta q^3$',
      '$\\dot{p} = +kq + \\beta q^3$',
      '$\\dot{p} = \\frac{p}{m}$',
      '$\\dot{p} = -kq - \\frac{1}{4}\\beta q^4$',
    ],
    correctOptionIndex: 0,
    explanation:
      'Taking $-\\partial H/\\partial q$ differentiates $\\frac{1}{2}kq^2 + \\frac{1}{4}\\beta q^4$ to yield $-kq - \\beta q^3$.',
  },
  {
    id: 'hm-q5',
    chapterId: 'hamiltonian-mechanics',
    topicId: 'hm-phase-trajectories',
    difficulty: 'Medium',
    type: 'diagram',
    prompt:
      'Inspect the pendulum phase portrait diagram with $m = 1.0\\text{ kg}$, $L = 1.0\\text{ m}$, and $g = 4.9\\text{ m/s}^2$. Calculate the exact separatrix energy $E_{\\text{sep}} = 2mgL$ (in J) separating libration from continuous rotation.',
    diagram: {
      kind: 'hm-phase-separatrix',
      title: 'Pendulum phase-space separatrix E_sep = 2 m g L',
    },
    numericAnswer: 9.8,
    numericTolerance: 0.05,
    unit: 'J',
    explanation:
      'At the upright unstable saddle ($\\theta = \\pm\\pi$, $p_\\theta = 0$), potential energy is $mgL(1 - \\cos\\pi) = 2mgL = 2(1.0)(4.9)(1.0) = 9.8\\text{ J}$.',
  },
  {
    id: 'hm-q6',
    chapterId: 'hamiltonian-mechanics',
    topicId: 'hm-principal-function',
    difficulty: 'Easy',
    type: 'true-false',
    prompt:
      'True or False: When a Hamiltonian system does not depend explicitly on time ($\\partial H/\\partial t = 0$), Hamilton’s principal function separates as $S(q, E, t) = W(q, E) - E t$.',
    options: ['True', 'False'],
    correctOptionIndex: 0,
    explanation:
      'True! Setting $S = W(q, E) - Et$ converts $\\partial S/\\partial t = -E$ and reduces the Hamilton–Jacobi PDE to $H(q, \\partial W/\\partial q) = E$.',
  },
  {
    id: 'hm-q7',
    chapterId: 'hamiltonian-mechanics',
    topicId: 'hm-poisson-brackets',
    difficulty: 'Hard',
    type: 'numerical',
    prompt:
      'A particle moves in a 2D anisotropic trap $H = \\frac{p_x^2 + p_y^2}{2m} + \\frac{1}{2}k_x x^2 + \\frac{1}{2}k_y y^2$ with $k_x = 8.0\\text{ N/m}$ and $k_y = 3.0\\text{ N/m}$. At the instant $(x, y) = (2.0\\text{ m}, 1.5\\text{ m})$, evaluate $dL_z/dt = \\{L_z, H\\}$ (in N·m).',
    numericAnswer: 15.0,
    numericTolerance: 0.1,
    unit: 'N·m',
    explanation:
      'Using $\\{L_z, H\\} = (k_x - k_y)x y = (8.0 - 3.0)(2.0)(1.5) = 5.0\\times 3.0 = 15.0\\text{ N}\\cdot\\text{m}$.',
  },
  {
    id: 'hm-q8',
    chapterId: 'hamiltonian-mechanics',
    topicId: 'hm-fundamental-brackets',
    difficulty: 'Medium',
    type: 'multiple-choice',
    prompt:
      'In 3D mechanics, what does the Poisson bracket $\\{L_z, x\\}$ evaluate to, where $L_z = x p_y - y p_x$?',
    options: ['$y$', '$-y$', '$x$', '$0$'],
    correctOptionIndex: 0,
    explanation:
      '$\\{x p_y - y p_x, x\\} = -y\\{p_x, x\\} = -y(-1) = +y$ (notice $x$ rotates toward $+y$ under a $z$-axis generator!). Wait: let us verify sign: $\\{L_z, x\\} = (\\partial L_z/\\partial x)(\\partial x/\\partial p_x) - (\\partial L_z/\\partial p_x)(\\partial x/\\partial x) = 0 - (-y)(1) = +y$. Exact!',
  },
  {
    id: 'hm-q9',
    chapterId: 'hamiltonian-mechanics',
    topicId: 'hm-canonical-transforms',
    difficulty: 'Hard',
    type: 'multiple-choice',
    prompt:
      'For what nonzero constant $c$ is the transformation $Q = q^2$, $P = \\frac{c\\,p}{q}$ ($q > 0$) strictly canonical?',
    options: ['$c = \\frac{1}{2}$', '$c = 2$', '$c = 1$', '$c = -1$'],
    correctOptionIndex: 0,
    explanation:
      'Evaluating $\\{Q, P\\} = (\\partial Q/\\partial q)(\\partial P/\\partial p) - 0 = (2q)(c/q) = 2c$. Setting $2c = 1$ gives $c = 1/2$.',
  },
  {
    id: 'hm-q10',
    chapterId: 'hamiltonian-mechanics',
    topicId: 'hm-liouville-theorem',
    difficulty: 'Easy',
    type: 'diagram',
    prompt:
      'Inspect the Liouville phase-space ensemble diagram. An initial square region of area $A_0 = 0.25$ evolves under exact Hamiltonian equations to time $t = 12\\text{ s}$ into a strongly sheared parallelogram. What is its phase-space area $A(12\\text{ s})$?',
    diagram: {
      kind: 'hm-liouville-patch',
      title: 'Liouville area-preserving shear in phase space',
    },
    numericAnswer: 0.25,
    numericTolerance: 0.005,
    unit: 'unit²',
    explanation:
      'By Liouville’s theorem, $\\nabla_z \\cdot \\dot{z} = 0$ identically, so phase-space area is strictly preserved: $A(12\\text{ s}) = A_0 = 0.25$.',
  },
  {
    id: 'hm-q11',
    chapterId: 'hamiltonian-mechanics',
    topicId: 'hm-action-angle',
    difficulty: 'Medium',
    type: 'diagram',
    prompt:
      'Inspect the harmonic oscillator phase ellipse diagram with total energy $E = 12.0\\text{ J}$ and natural angular frequency $\\omega_0 = 4.0\\text{ rad/s}$. Using $I = \\frac{1}{2\\pi}\\oint p\\,dq$, compute the action variable $I$ (in J·s).',
    diagram: {
      kind: 'hm-canonical-action',
      title: 'Harmonic oscillator action integral I = (1/2π) ∮ p dq',
    },
    numericAnswer: 3.0,
    numericTolerance: 0.05,
    unit: 'J·s',
    explanation:
      'For a 1D harmonic oscillator, the phase ellipse encloses area $\\oint p\\,dq = 2\\pi E / \\omega_0$, so $I = E / \\omega_0 = 12.0 / 4.0 = 3.0\\text{ J}\\cdot\\text{s}$.',
  },
  {
    id: 'hm-q12',
    chapterId: 'hamiltonian-mechanics',
    topicId: 'hm-symplectic-structure',
    difficulty: 'Medium',
    type: 'conceptual',
    prompt:
      'Why does the symplectic condition $M^T J M = J$ automatically guarantee Liouville volume conservation ($|\\det M| = 1$)?',
    options: [
      'Taking determinants gives $(\\det M)^2 (\\det J) = \\det J \\implies (\\det M)^2 = 1$, and orientation preservation fixes $\\det M = +1$',
      'Symplectic matrices are always diagonal with entries equal to 0',
      'J has determinant equal to 0',
      'Only linear maps satisfy det(M) = 1',
    ],
    correctOptionIndex: 0,
    explanation:
      'Since $\\det J = +1 \\neq 0$, $\\det(M^T J M) = (\\det M)^2 = 1$, and connectedness to the identity ensures $\\det M = +1$ (Pfaffian invariance).',
  },
];
