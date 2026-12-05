import type { PracticeQuestion } from '../../../../types/physics';

export const NONLINEAR_DYNAMICS_EXERCISES: PracticeQuestion[] = [
  {
    id: 'nd-q1',
    chapterId: 'nonlinear-dynamics-chaos',
    topicId: 'nd-equilibrium-points',
    difficulty: 'Easy',
    type: 'numerical',
    prompt:
      'Find the largest positive equilibrium position $x^*$ of the autonomous system $\\dot{x} = v$, $\\dot{v} = 9x - x^3 - 0.5v$.',
    numericAnswer: 3,
    numericTolerance: 0.05,
    unit: 'm',
    explanation:
      'At an equilibrium, ẋ = v = 0 and 9x - x³ = x(9 - x²) = 0, giving x* ∈ {-3, 0, +3}. The largest positive equilibrium is x* = 3 m.',
  },
  {
    id: 'nd-q2',
    chapterId: 'nonlinear-dynamics-chaos',
    topicId: 'nd-jacobian-linearization',
    difficulty: 'Easy',
    type: 'diagram',
    prompt:
      'Using the Jacobian matrix $J = \\begin{pmatrix} 0 & 1 \\\\ -5 & -2 \\end{pmatrix}$ shown in the phase diagram, classify the equilibrium point at the origin.',
    diagram: {
      kind: 'nd-jacobian-stability',
      title: 'Linearized equilibrium with tr(J) = -2, det(J) = 5',
    },
    options: ['Stable spiral', 'Saddle point', 'Unstable spiral', 'Stable node'],
    correctOptionIndex: 0,
    explanation:
      'Here τ = tr(J) = -2 < 0, Δ = det(J) = +5 > 0, and discriminant τ² - 4Δ = 4 - 20 = -16 < 0. Negative trace with negative discriminant gives complex eigenvalues λ = -1 ± 2i, a stable spiral.',
  },
  {
    id: 'nd-q3',
    chapterId: 'nonlinear-dynamics-chaos',
    topicId: 'nd-linear-nonlinear',
    difficulty: 'Easy',
    type: 'true-false',
    prompt:
      'True or False: In a nonlinear oscillator such as the undamped Duffing oscillator, doubling the initial displacement leaves the oscillation period unchanged.',
    options: ['True', 'False'],
    correctOptionIndex: 1,
    explanation:
      'False. Amplitude-independent period (isochronism) holds only for strictly linear harmonic oscillators. Nonlinear restoring forces shift frequency with amplitude.',
  },
  {
    id: 'nd-q4',
    chapterId: 'nonlinear-dynamics-chaos',
    topicId: 'nd-phase-space',
    difficulty: 'Medium',
    type: 'numerical',
    prompt:
      'Compute the constant phase-space divergence rate $\\nabla\\cdot\\mathbf{f}$ (in $\\text{s}^{-1}$) for the Lorenz equations with $\\sigma = 10$ and $\\beta = 3$.',
    numericAnswer: -14,
    numericTolerance: 0.05,
    unit: 's⁻¹',
    explanation:
      'For the Lorenz system, ∂ẋ/∂x + ∂ẏ/∂y + ∂ż/∂z = -σ - 1 - β = -10 - 1 - 3 = -14 s⁻¹.',
  },
  {
    id: 'nd-q5',
    chapterId: 'nonlinear-dynamics-chaos',
    topicId: 'nd-limit-cycles',
    difficulty: 'Medium',
    type: 'numerical',
    prompt:
      'An oscillator described in polar coordinates obeys $\\dot{\\rho} = \\rho(9 - \\rho^2)$ and $\\dot{\\theta} = 2$. What is the radius $\\rho^*$ of its attracting limit cycle?',
    numericAnswer: 3,
    numericTolerance: 0.05,
    unit: 'units',
    explanation:
      'Setting dρ/dt = 0 for ρ > 0 yields 9 - ρ² = 0, so ρ* = 3. Because f\'(3) = 9 - 3(9) = -18 < 0, the cycle at ρ* = 3 is asymptotically stable.',
  },
  {
    id: 'nd-q6',
    chapterId: 'nonlinear-dynamics-chaos',
    topicId: 'nd-pitchfork-bifurcation',
    difficulty: 'Medium',
    type: 'multiple-choice',
    prompt:
      'Consider the supercritical pitchfork system $\\dot{x} = rx - x^3$ at $r = 0.64$. Which statement describes its equilibria and stability?',
    options: [
      'x* = 0 is unstable, while x* = ±0.8 are both stable',
      'x* = 0 is stable, while x* = ±0.8 are unstable',
      'Only x* = 0 exists and it is stable',
      'There are no real fixed points for r > 0',
    ],
    correctOptionIndex: 0,
    explanation:
      'For r > 0, f\'(0) = r = +0.64 > 0 (unstable), whereas the symmetric branches x* = ±√0.64 = ±0.8 have f\'(±0.8) = -2r = -1.28 < 0 (stable).',
  },
  {
    id: 'nd-q7',
    chapterId: 'nonlinear-dynamics-chaos',
    topicId: 'nd-hopf-bifurcation',
    difficulty: 'Medium',
    type: 'conceptual',
    prompt:
      'How does the Jacobian eigenvalue spectrum at the origin behave as a parameter $\\mu$ crosses a generic supercritical Hopf bifurcation?',
    options: [
      'A complex-conjugate eigenvalue pair crosses the imaginary axis from Re(λ) < 0 to Re(λ) > 0 with Im(λ) ≠ 0',
      'A single real eigenvalue crosses zero while all others remain positive',
      'Two real eigenvalues collide at the origin and turn into a saddle',
      'Every eigenvalue remains identically zero across all μ',
    ],
    correctOptionIndex: 0,
    explanation:
      'Unlike saddle-node or pitchfork bifurcations (one real λ hitting 0), a Hopf bifurcation occurs when complex-conjugate eigenvalues cross Re(λ) = 0 with nonzero frequency ω.',
  },
  {
    id: 'nd-q8',
    chapterId: 'nonlinear-dynamics-chaos',
    topicId: 'nd-logistic-map',
    difficulty: 'Medium',
    type: 'diagram',
    prompt:
      'In the period-doubling cascade diagram shown for the logistic map $x_{n+1} = r x_n(1-x_n)$, what periodicity does the stable attractor have immediately between $r_1 = 3.0$ and $r_2 \\approx 3.449$?',
    diagram: {
      kind: 'nd-logistic-feigenbaum',
      title: 'Logistic map period-doubling cascade thresholds',
    },
    options: ['Period-2 cycle', 'Period-1 fixed point', 'Period-4 cycle', 'Chaotic band'],
    correctOptionIndex: 0,
    explanation:
      'At r₁ = 3, the fixed point destabilizes via a flip bifurcation into an alternating period-2 cycle that persists until r₂ = 1 + √6 ≈ 3.4495.',
  },
  {
    id: 'nd-q9',
    chapterId: 'nonlinear-dynamics-chaos',
    topicId: 'nd-lyapunov-exponents',
    difficulty: 'Hard',
    type: 'numerical',
    prompt:
      'Calculate the exact 1D Lyapunov exponent $\\lambda$ of the fixed point $x^* = 1 - 1/r$ of the logistic map at $r = 2.5$ (where $|f\'(x^*)| = |2 - r|$).',
    numericAnswer: -0.693,
    numericTolerance: 0.02,
    unit: 'step⁻¹',
    explanation:
      'At r = 2.5, f\'(x*) = 2 - 2.5 = -0.5. Thus λ = ln|f\'(x*)| = ln(0.5) = -ln(2) ≈ -0.693 per iteration.',
  },
  {
    id: 'nd-q10',
    chapterId: 'nonlinear-dynamics-chaos',
    topicId: 'nd-sensitive-dependence',
    difficulty: 'Hard',
    type: 'diagram',
    prompt:
      'For the chaotic divergence curve plotted in the diagram ($\\lambda = 0.90\\text{ s}^{-1}$, $\\delta_0 = 10^{-6}$, tolerance $\\delta_c = 10^{-2}$), compute the predictability horizon $t_p = \\frac{1}{\\lambda}\\ln(\\delta_c/\\delta_0)$.',
    diagram: {
      kind: 'nd-lorenz-lyapunov',
      title: 'Exponential separation growth up to predictability horizon',
    },
    numericAnswer: 10.23,
    numericTolerance: 0.15,
    unit: 's',
    explanation:
      't_p = (1 / 0.90) * ln(10⁻² / 10⁻⁶) = ln(10⁴) / 0.90 = 9.2103 / 0.90 ≈ 10.23 s.',
  },
  {
    id: 'nd-q11',
    chapterId: 'nonlinear-dynamics-chaos',
    topicId: 'nd-poincare-maps',
    difficulty: 'Medium',
    type: 'multiple-choice',
    prompt:
      'If a continuous 3D trajectory winds smoothly around an invariant 2-torus with an irrational frequency ratio (quasiperiodic motion), what pattern does its intersection trace on a 2D Poincaré surface of section?',
    options: [
      'A dense closed curve (smooth loop)',
      'A single isolated fixed point',
      'Two alternating points only',
      'A curve escaping monotonically to infinity',
    ],
    correctOptionIndex: 0,
    explanation:
      'Successive irrational rotations step around the cross-section of the torus without closing, densely tracing out a smooth 1D loop on the Poincaré plane.',
  },
  {
    id: 'nd-q12',
    chapterId: 'nonlinear-dynamics-chaos',
    topicId: 'nd-double-pendulum',
    difficulty: 'Medium',
    type: 'true-false',
    prompt:
      'True or False: In an ideal frictionless double pendulum swinging chaotically at high energy, the maximal Lyapunov exponent can be positive even though total mechanical energy $E = T + V$ is strictly conserved.',
    options: ['True', 'False'],
    correctOptionIndex: 0,
    explanation:
      'True. Chaotic divergence requires only boundedness and non-integrability in dimension ≥ 3 (on the 3D energy shell inside 4D phase space), not dissipation.',
  },
  {
    id: 'nd-q13',
    chapterId: 'nonlinear-dynamics-chaos',
    topicId: 'nd-hamiltonian-chaos',
    difficulty: 'Hard',
    type: 'multiple-choice',
    prompt:
      'Which statement accurately contrasts dissipative chaos (e.g., Lorenz) with conservative Hamiltonian chaos (e.g., Chirikov standard map)?',
    options: [
      'Hamiltonian chaos preserves phase-space volume (det J = 1) and exhibits mixed island/chaotic seas with zero attractors, whereas dissipative chaos contracts volume onto strange attractors',
      'Hamiltonian systems can have strange attractors as long as E > 0',
      'Dissipative systems always conserve phase volume',
      'Hamiltonian chaos cannot yield positive Lyapunov exponents',
    ],
    correctOptionIndex: 0,
    explanation:
      'Liouville’s theorem requires area/volume preservation in Hamiltonian flows, prohibiting attractors and forcing mixed regular KAM regions alongside chaotic seas.',
  },
  {
    id: 'nd-q14',
    chapterId: 'nonlinear-dynamics-chaos',
    topicId: 'nd-kam-theory',
    difficulty: 'Hard',
    type: 'conceptual',
    prompt:
      'According to the KAM theorem, which invariant tori of an integrable Hamiltonian survive longest as a weak non-integrable perturbation $\\varepsilon$ grows?',
    options: [
      'Tori with sufficiently irrational (Diophantine) frequency ratios farthest from low-order resonances, especially golden-mean ratios',
      'Tori with exact 1:1 or 2:1 integer frequency resonances',
      'Only tori sitting directly at unstable hyperbolic saddle points',
      'Every torus breaks simultaneously at any arbitrarily tiny ε > 0',
    ],
    correctOptionIndex: 0,
    explanation:
      'Low-order rational resonances suffer small-denominator resonances and break first into Poincaré–Birkhoff islands, while golden-ratio Diophantine tori persist up to critical perturbation thresholds.',
  },
];
