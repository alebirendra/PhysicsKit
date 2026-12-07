import type { PracticeQuestion } from '../../../../types/physics';

export const OSCILLATING_COUPLED_EXERCISES: PracticeQuestion[] = [
  {
    id: 'ocm-q1',
    chapterId: 'oscillating-coupled-mechanics',
    topicId: 'ocm-parametric-oscillations',
    difficulty: 'Easy',
    type: 'conceptual',
    prompt:
      'Why does a child pumping a swing stand up twice per complete back-and-forth oscillation cycle rather than once per cycle?',
    options: [
      'Parametric resonance has its widest principal tongue at drive frequency $\\Omega = 2\\omega_0$, doing positive work on both passes through the bottom',
      'Standing up once per cycle matches $\\Omega = \\omega_0/2$ where damping vanishes',
      'Raising the center of mass applies an additive external horizontal torque independent of angle $\\theta$',
      'Gravity switches sign at the highest turnaround points',
    ],
    correctOptionIndex: 0,
    explanation:
      'Standing up at the bottom (twice per full swing) modulates the effective pendulum length at $\\Omega = 2\\omega_0$, corresponding to the principal $\\delta = 1$ Mathieu parametric resonance.',
  },
  {
    id: 'ocm-q2',
    chapterId: 'oscillating-coupled-mechanics',
    topicId: 'ocm-mathieu-equation',
    difficulty: 'Medium',
    type: 'numerical',
    prompt:
      'A parametrically excited beam with natural frequency $\\omega_0 = 12\\text{ rad/s}$ is modulated at drive frequency $\\Omega = 24\\text{ rad/s}$ with relative stiffness amplitude $h = 0.28$. Using the Ince–Strutt first-order tongue boundary $\\delta = 1 \\pm \\varepsilon/2$, compute the upper critical $\\delta_+$ boundary.',
    diagram: {
      kind: 'ocm-ince-strutt-q',
      title: 'Ince–Strutt stability tongues in the (δ, ε) Mathieu parameter plane',
    },
    numericAnswer: 1.14,
    numericTolerance: 0.02,
    unit: '',
    explanation:
      'At $\\Omega = 2\\omega_0$, $\\delta = (2\\omega_0/\\Omega)^2 = 1.0$, so $\\varepsilon = h\\delta = 0.28$. The upper boundary is $\\delta_+ = 1 + \\varepsilon/2 = 1 + 0.14 = 1.14$.',
  },
  {
    id: 'ocm-q3',
    chapterId: 'oscillating-coupled-mechanics',
    topicId: 'ocm-parametric-resonance',
    difficulty: 'Medium',
    type: 'numerical',
    prompt:
      'A MEMS torsional oscillator with viscous damping ratio $\\zeta = 0.04$ is modulated parametrically at $\\Omega = 2\\omega_0$. What minimum modulation depth $h_{\\text{crit}}$ is required to trigger parametric resonance?',
    numericAnswer: 0.16,
    numericTolerance: 0.01,
    unit: '',
    explanation:
      'The pumping growth rate at exact 2:1 tuning is $\\sigma = \\omega_0(h/4 - \\zeta)$, so instability ($\\sigma > 0$) requires $h_{\\text{crit}} = 4\\zeta = 4(0.04) = 0.16$.',
  },
  {
    id: 'ocm-q4',
    chapterId: 'oscillating-coupled-mechanics',
    topicId: 'ocm-nonlinear-oscillators',
    difficulty: 'Easy',
    type: 'numerical',
    prompt:
      'An undamped cubic oscillator $\\ddot{x} + x + 0.40\\,x^3 = 0$ is released from rest at $x(0) = 0.50$. Using the first-order Lindstedt–Poincaré frequency shift $\\omega(A) \\approx 1 + \\frac{3\\beta}{8}A^2$, estimate $\\omega(0.50)$.',
    numericAnswer: 1.0375,
    numericTolerance: 0.01,
    unit: 'rad/s',
    explanation:
      '$\\omega(0.50) \\approx 1 + \\frac{3(0.40)}{8}(0.50)^2 = 1 + 0.15(0.25) = 1.0375\\text{ rad/s}$.',
  },
  {
    id: 'ocm-q5',
    chapterId: 'oscillating-coupled-mechanics',
    topicId: 'ocm-duffing-oscillator',
    difficulty: 'Medium',
    type: 'diagram',
    prompt:
      'In the left panel of the Duffing–Van der Pol diagram, the resonance amplitude curve $A(\\Omega)$ bends toward higher frequency $\\Omega$ with a dashed unstable middle branch. What causes this rightward overhang?',
    diagram: {
      kind: 'ocm-duffing-vdp-q',
      title: 'Hardening Duffing resonance overhang vs. Van der Pol limit cycle',
    },
    options: [
      'Positive cubic hardening stiffness ($\\beta > 0$) raises the effective oscillation frequency as amplitude $A$ increases, creating bistable jump hysteresis',
      'Negative cubic softening stiffness ($\\beta < 0$) lowers natural frequency at high amplitude',
      'Linear viscous damping reverses sign whenever $\\Omega > \\omega_0$',
      'Self-excited Van der Pol negative damping eliminates all steady-state branches',
    ],
    correctOptionIndex: 0,
    explanation:
      'Hardening nonlinearity ($\\beta > 0$) shifts the backbone $\\Omega_{\\text{peak}}^2 \\approx \\alpha + \\frac{3}{4}\\beta A^2$ rightward, making $A(\\Omega)$ triple-valued over the overhang window.',
  },
  {
    id: 'ocm-q6',
    chapterId: 'oscillating-coupled-mechanics',
    topicId: 'ocm-van-der-pol',
    difficulty: 'Easy',
    type: 'conceptual',
    prompt:
      'Why does the unforced Van der Pol oscillator $\\ddot{x} - \\mu(1 - x^2)\\dot{x} + x = 0$ ($\\mu > 0$) always settle onto the same closed phase-plane loop from both $x(0) = 0.05$ and $x(0) = 5.0$?',
    options: [
      'Active energy injection inside $|x| < 1$ and dissipation outside $|x| > 1$ balance exclusively on one isolated attracting limit cycle ($A^* \\approx 2$)',
      'Hamiltonian phase-volume conservation forces all trajectories onto a fixed radius $r = 2$',
      'Viscous damping only acts when velocity $\\dot{x}$ is positive',
      'Parametric resonance locks the amplitude to the forcing amplitude $F$',
    ],
    correctOptionIndex: 0,
    explanation:
      'Van der Pol damping changes sign at $|x| = 1$: inner orbits spiral outward and outer orbits spiral inward onto the unique limit cycle.',
  },
  {
    id: 'ocm-q7',
    chapterId: 'oscillating-coupled-mechanics',
    topicId: 'ocm-coupled-nonlinear',
    difficulty: 'Hard',
    type: 'numerical',
    prompt:
      'Two coupled identical Duffing oscillators ($\\omega_0 = 1$, $\\beta = 0.80$, $\\kappa = 0.24$) start with only oscillator 1 excited ($x_1(0) = A_0$, $x_2(0) = 0$). Estimate the critical initial amplitude $A_{\\text{crit}} = \\sqrt{8\\kappa / (3\\beta)}$ above which nonlinear self-trapping suppresses full energy transfer.',
    numericAnswer: 0.894,
    numericTolerance: 0.03,
    unit: '',
    explanation:
      'Self-trapping occurs once nonlinear detuning $\\frac{3}{8}\\beta A^2$ reaches coupling $\\kappa$: $A_{\\text{crit}} = \\sqrt{8(0.24)/(3\\cdot 0.80)} = \\sqrt{0.80} \\approx 0.894$.',
  },
  {
    id: 'ocm-q8',
    chapterId: 'oscillating-coupled-mechanics',
    topicId: 'ocm-energy-synchronization',
    difficulty: 'Medium',
    type: 'numerical',
    prompt:
      'Two phase-coupled oscillators satisfy Adler’s equation $\\dot{\\psi} = \\Delta\\omega - K\\sin\\psi$ with natural frequency difference $\\Delta\\omega = 0.40\\text{ rad/s}$ and coupling $K = 0.80\\text{ rad/s}$. Find the steady synchronized phase difference $\\psi^*$ (in degrees).',
    numericAnswer: 30.0,
    numericTolerance: 0.5,
    unit: '°',
    explanation:
      'At phase-locked equilibrium $\\dot{\\psi} = 0$, $\\sin\\psi^* = \\Delta\\omega / K = 0.40 / 0.80 = 0.50$, giving $\\psi^* = 30.0^\\circ$.',
  },
  {
    id: 'ocm-q9',
    chapterId: 'oscillating-coupled-mechanics',
    topicId: 'ocm-periodic-stability',
    difficulty: 'Hard',
    type: 'diagram',
    prompt:
      'In the Poincaré Floquet stability diagram, a dominant multiplier moves along the negative real axis and crosses $|\\mu| = 1$ at $\\mu = -1$. What bifurcation takes place?',
    diagram: {
      kind: 'ocm-floquet-unit-circle-q',
      title: 'Complex unit circle |μ| = 1 and Poincaré bifurcation crossings',
    },
    options: [
      'A period-doubling (flip) bifurcation replacing the period-$T$ orbit with a period-$2T$ oscillation',
      'A tangent saddle-node bifurcation occurring at $\\mu = +1$',
      'An immediate return to linear simple harmonic equilibrium at $x = 0$',
      'A Neimark–Sacker bifurcation requiring complex conjugate multipliers off the real axis',
    ],
    correctOptionIndex: 0,
    explanation:
      'Crossing $\\mu = -1$ flips the sign of perturbations every drive cycle ($\\delta x_{k+1} \\approx -\\delta x_k$), generating a subharmonic period-$2T$ orbit.',
  },
];
