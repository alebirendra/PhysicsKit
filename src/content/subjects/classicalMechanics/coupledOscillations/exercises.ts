import type { PracticeQuestion } from '../../../../types/physics';

export const COUPLED_OSCILLATIONS_EXERCISES: PracticeQuestion[] = [
  {
    id: 'co-q1',
    chapterId: 'coupled-oscillations',
    topicId: 'co-coupled-oscillators',
    difficulty: 'Easy',
    type: 'numerical',
    prompt:
      'Two blocks on a frictionless track are connected by a coupling spring $k_c = 15\\text{ N/m}$. At one instant $x_1 = +0.20\\text{ m}$ and $x_2 = -0.10\\text{ m}$. Calculate the magnitude of the coupling force acting on each block (in N).',
    numericAnswer: 4.5,
    numericTolerance: 0.1,
    unit: 'N',
    explanation:
      'Relative stretch is $|x_2 - x_1| = |-0.10 - 0.20| = 0.30\\text{ m}$, so $|F_c| = k_c |x_2 - x_1| = 15(0.30) = 4.5\\text{ N}$.',
  },
  {
    id: 'co-q2',
    chapterId: 'coupled-oscillations',
    topicId: 'co-two-coupled',
    difficulty: 'Easy',
    type: 'multiple-choice',
    prompt:
      'Two identical oscillators ($m, k$) joined by coupling spring $k_c$ oscillate purely in their symmetric in-phase mode ($x_1 = x_2$). What angular frequency do they exhibit?',
    options: [
      '$\\omega_1 = \\sqrt{k/m}$',
      '$\\omega_1 = \\sqrt{(k + k_c)/m}$',
      '$\\omega_1 = \\sqrt{(k + 2k_c)/m}$',
      '$\\omega_1 = \\sqrt{2k/m}$',
    ],
    correctOptionIndex: 0,
    explanation:
      'Because $x_1(t) = x_2(t)$ at all times, the central spring $k_c$ never stretches or compresses, so each mass feels only its outer spring $k$ and oscillates at $\\sqrt{k/m}$.',
  },
  {
    id: 'co-q3',
    chapterId: 'coupled-oscillations',
    topicId: 'co-normal-coords',
    difficulty: 'Medium',
    type: 'numerical',
    prompt:
      'Two identical $m = 1.0\\text{ kg}$ blocks have $k = 9.0\\text{ N/m}$ and $k_c = 8.0\\text{ N/m}$. If they are released from rest at $x_1(0) = 0.30\\text{ m}$ and $x_2(0) = 0.10\\text{ m}$, find the amplitude of the antisymmetric normal component $\\frac{1}{2}|x_1(0) - x_2(0)|$ (in m).',
    numericAnswer: 0.1,
    numericTolerance: 0.005,
    unit: 'm',
    explanation:
      'Decomposing $(x_1, x_2) = C_1(1, 1) + C_2(1, -1)$ gives $C_2 = \\frac{1}{2}(x_1(0) - x_2(0)) = \\frac{1}{2}(0.30 - 0.10) = 0.10\\text{ m}$.',
  },
  {
    id: 'co-q4',
    chapterId: 'coupled-oscillations',
    topicId: 'co-normal-modes',
    difficulty: 'Medium',
    type: 'diagram',
    prompt:
      'Inspect the two normal-mode displacement profiles for identical coupled masses ($m = 1.0\\text{ kg}, k = 16\\text{ N/m}, k_c = 10\\text{ N/m}$). Calculate the antisymmetric angular frequency $\\omega_2$ (in rad/s).',
    diagram: {
      kind: 'co-two-oscillator-modes',
      title: 'Two-oscillator symmetric and antisymmetric normal modes',
    },
    numericAnswer: 6.0,
    numericTolerance: 0.1,
    unit: 'rad/s',
    explanation:
      'For antisymmetric mode $(+1, -1)$, $\\omega_2 = \\sqrt{(k + 2k_c)/m} = \\sqrt{(16 + 20)/1.0} = \\sqrt{36} = 6.0\\text{ rad/s}$.',
  },
  {
    id: 'co-q5',
    chapterId: 'coupled-oscillations',
    topicId: 'co-normal-frequencies',
    difficulty: 'Hard',
    type: 'numerical',
    prompt:
      'An asymmetric system has $m_1 = 1.0\\text{ kg}$, $m_2 = 2.0\\text{ kg}$, $k_1 = 10\\text{ N/m}$, $k_2 = 20\\text{ N/m}$, and $k_c = 10\\text{ N/m}$. Compute the higher normal frequency $\\omega_2$ (in rad/s).',
    numericAnswer: 5.0,
    numericTolerance: 0.08,
    unit: 'rad/s',
    explanation:
      'The dynamical matrix has diagonal terms $20$ and $15$ with trace $35$ and discriminant $\\sqrt{25 + 200} = 15$, giving $\\omega_2^2 = (35 + 15)/2 = 25 \\implies \\omega_2 = 5.0\\text{ rad/s}$.',
  },
  {
    id: 'co-q6',
    chapterId: 'coupled-oscillations',
    topicId: 'co-eigenvalue',
    difficulty: 'Medium',
    type: 'multiple-choice',
    prompt:
      'Which matrix equation defines the normal-mode angular frequencies $\\omega_n$ and eigenvectors $\\mathbf{v}_n$ of a general linear coupled oscillator?',
    options: [
      '$\\mathbf{K}\\mathbf{v}_n = \\omega_n^2\\mathbf{M}\\mathbf{v}_n$',
      '$\\mathbf{M}\\mathbf{v}_n = \\omega_n\\mathbf{K}\\mathbf{v}_n$',
      '$(\\mathbf{M} + \\mathbf{K})\\mathbf{v}_n = \\mathbf{0}$',
      '$\\mathbf{K}^{-1}\\mathbf{M}\\mathbf{v}_n = \\omega_n^2\\mathbf{v}_n$',
    ],
    correctOptionIndex: 0,
    explanation:
      'Inserting $\\mathbf{x}(t) = \\mathbf{v}_n\\cos(\\omega_n t)$ into $\\mathbf{M}\\ddot{\\mathbf{x}} + \\mathbf{K}\\mathbf{x} = \\mathbf{0}$ yields $(-\\omega_n^2\\mathbf{M} + \\mathbf{K})\\mathbf{v}_n = \\mathbf{0}$, i.e., $\\mathbf{K}\\mathbf{v}_n = \\omega_n^2\\mathbf{M}\\mathbf{v}_n$.',
  },
  {
    id: 'co-q7',
    chapterId: 'coupled-oscillations',
    topicId: 'co-orthogonality',
    difficulty: 'Medium',
    type: 'numerical',
    prompt:
      'For a two-mass system with $m_1 = 2.0\\text{ kg}$ and $m_2 = 6.0\\text{ kg}$, Mode 1 has unnormalized eigenvector $\\mathbf{u}_1 = (1, 1)^T$ and Mode 2 has $\\mathbf{u}_2 = (a, -1)^T$. Using $M$-orthogonality $\\mathbf{u}_1^T\\mathbf{M}\\mathbf{u}_2 = 0$, find the missing component $a$.',
    numericAnswer: 3.0,
    numericTolerance: 0.05,
    unit: 'dim.',
    explanation:
      '$M$-orthogonality requires $m_1(1)(a) + m_2(1)(-1) = 0 \\implies 2.0 a - 6.0 = 0 \\implies a = 3.0$.',
  },
  {
    id: 'co-q8',
    chapterId: 'coupled-oscillations',
    topicId: 'co-coupled-pendulums',
    difficulty: 'Medium',
    type: 'numerical',
    prompt:
      'Two $m = 1.0\\text{ kg}$ pendulums of length $L = 2.45\\text{ m}$ ($g = 9.8\\text{ m/s}^2$) are joined directly at their bobs ($\\ell_c = L$) by a spring $k_c = 2.5\\text{ N/m}$. Compute the antisymmetric normal frequency $\\omega_2$ (in rad/s).',
    numericAnswer: 3.0,
    numericTolerance: 0.05,
    unit: 'rad/s',
    explanation:
      'With $g/L = 9.8/2.45 = 4.0\\text{ s}^{-2}$ and $\\ell_c = L$, $\\omega_2 = \\sqrt{g/L + 2k_c/m} = \\sqrt{4.0 + 5.0} = 3.0\\text{ rad/s}$.',
  },
  {
    id: 'co-q9',
    chapterId: 'coupled-oscillations',
    topicId: 'co-coupled-springs',
    difficulty: 'Easy',
    type: 'numerical',
    prompt:
      'Two free masses $m_1 = 3.0\\text{ kg}$ and $m_2 = 6.0\\text{ kg}$ are connected solely by a spring $k_c = 18\\text{ N/m}$ with no wall attachments ($k_1 = k_2 = 0$). Find the nonzero internal vibrational frequency $\\omega_2$ (in rad/s).',
    numericAnswer: 3.0,
    numericTolerance: 0.05,
    unit: 'rad/s',
    explanation:
      'Reduced mass is $\\mu = (3\\cdot 6)/(3 + 6) = 2.0\\text{ kg}$, so $\\omega_2 = \\sqrt{k_c/\\mu} = \\sqrt{18/2.0} = 3.0\\text{ rad/s}$.',
  },
  {
    id: 'co-q10',
    chapterId: 'coupled-oscillations',
    topicId: 'co-energy-transfer',
    difficulty: 'Hard',
    type: 'diagram',
    prompt:
      'Inspect the weak-coupling energy beat plot where normal frequencies are $\\omega_1 = 4.00\\text{ rad/s}$ and $\\omega_2 = 4.25\\text{ rad/s}$. Calculate the time $t_{\\text{transfer}}$ at which mass 2 first absorbs full energy (in s).',
    diagram: {
      kind: 'co-beating-energy-transfer',
      title: 'Coupled oscillator energy transfer beat envelope',
    },
    numericAnswer: 12.57,
    numericTolerance: 0.2,
    unit: 's',
    explanation:
      'First full energy handover occurs when $(\\omega_2 - \\omega_1)t = \\pi$, giving $t_{\\text{transfer}} = \\pi / (4.25 - 4.00) = 4\\pi \\approx 12.57\\text{ s}$.',
  },
  {
    id: 'co-q11',
    chapterId: 'coupled-oscillations',
    topicId: 'co-beating',
    difficulty: 'Easy',
    type: 'conceptual',
    prompt:
      'When two identical weakly coupled oscillators undergo beats after starting with only mass 1 displaced, what happens to the total mechanical energy $E_1(t) + E_2(t) + U_c(t)$?',
    options: [
      'It remains strictly constant at all instants while energy flows back and forth between the two masses',
      'It drops to zero each time mass 1 stops momentarily',
      'It oscillates at the carrier frequency ω_avg',
      'It doubles whenever mass 2 reaches maximum amplitude',
    ],
    correctOptionIndex: 0,
    explanation:
      'Beats redistribute conservative energy between mass 1, mass 2, and the coupling spring without any net dissipation.',
  },
  {
    id: 'co-q12',
    chapterId: 'coupled-oscillations',
    topicId: 'co-many-particle',
    difficulty: 'Hard',
    type: 'diagram',
    prompt:
      'In the $N = 2$ or $N = 3$ fixed-end coupled spring-mass chain dispersion plot ($m = 1.0\\text{ kg}, k = 25\\text{ N/m}$), calculate the lattice cutoff upper frequency limit $\\omega_{\\max} = 2\\sqrt{k/m}$ (in rad/s).',
    diagram: {
      kind: 'co-chain-dispersion',
      title: 'Discrete coupled chain dispersion curve vs. acoustic line',
    },
    numericAnswer: 10.0,
    numericTolerance: 0.1,
    unit: 'rad/s',
    explanation:
      'The upper cutoff of the nearest-neighbor lattice dispersion curve $\\omega(\\kappa) = 2\\sqrt{k/m}\\sin(\\kappa a/2)$ is $\\omega_{\\max} = 2\\sqrt{25/1.0} = 10.0\\text{ rad/s}$.',
  },
  {
    id: 'co-q13',
    chapterId: 'coupled-oscillations',
    topicId: 'co-continuous-modes',
    difficulty: 'Medium',
    type: 'numerical',
    prompt:
      'A continuous taut string of length $L = 1.50\\text{ m}$ has wave speed $c = 90\\text{ m/s}$. Calculate the frequency of its second harmonic standing-wave normal mode $f_2$ (in Hz).',
    numericAnswer: 60.0,
    numericTolerance: 0.5,
    unit: 'Hz',
    explanation:
      'For fixed ends, $f_n = n c / (2L)$, so $f_2 = 2(90) / (2 \\cdot 1.50) = 60.0\\text{ Hz}$.',
  },
];
