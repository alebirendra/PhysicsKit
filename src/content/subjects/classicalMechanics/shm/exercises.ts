import type { PracticeQuestion } from '../../../../types/physics';

export const SHM_EXERCISES: PracticeQuestion[] = [
  {
    id: 'shm-q1',
    chapterId: 'oscillations',
    topicId: 'shm-periodic-motion',
    difficulty: 'Easy',
    type: 'numerical',
    prompt:
      'A precision tuning fork completes $2200$ full oscillations in $5.0\\text{ s}$. What is its frequency $f$ in $\\text{Hz}$?',
    numericAnswer: 440,
    numericTolerance: 1,
    unit: 'Hz',
    explanation:
      'Frequency is cycles per second: $f = N/\\Delta t = 2200 / 5.0\\text{ s} = 440\\text{ Hz}$.',
  },
  {
    id: 'shm-q2',
    chapterId: 'oscillations',
    topicId: 'shm-definition',
    difficulty: 'Easy',
    type: 'numerical',
    prompt:
      'A particle undergoes simple harmonic motion with amplitude $A = 0.40\\text{ m}$ and angular frequency $\\omega = 5.0\\text{ rad/s}$. Find its maximum speed $v_{\\max}$ in $\\text{m/s}$.',
    numericAnswer: 2.0,
    numericTolerance: 0.05,
    unit: 'm/s',
    explanation:
      'Maximum speed occurs at equilibrium: $v_{\\max} = A\\omega = (0.40\\text{ m})(5.0\\text{ rad/s}) = 2.0\\text{ m/s}$.',
  },
  {
    id: 'shm-q3',
    chapterId: 'oscillations',
    topicId: 'shm-differential-equation',
    difficulty: 'Medium',
    type: 'numerical',
    prompt:
      'A harmonic oscillator satisfies $\\ddot{x} + 25x = 0$ (SI units), starting at $x(0) = 0.060\\text{ m}$ with initial velocity $v(0) = 0.40\\text{ m/s}$. Compute its oscillation amplitude $A$ in $\\text{m}$.',
    numericAnswer: 0.1,
    numericTolerance: 0.005,
    unit: 'm',
    explanation:
      'From $\\omega^2 = 25$ we get $\\omega = 5.0\\text{ rad/s}$. Then $A = \\sqrt{x_0^2 + (v_0/\\omega)^2} = \\sqrt{0.060^2 + (0.40/5.0)^2} = \\sqrt{0.060^2 + 0.080^2} = 0.10\\text{ m}$.',
  },
  {
    id: 'shm-q4',
    chapterId: 'oscillations',
    topicId: 'shm-amplitude-frequency-phase',
    difficulty: 'Easy',
    type: 'true-false',
    prompt:
      'True or False: In ideal simple harmonic motion $x(t) = A\\cos(\\omega t + \\phi)$, velocity $v(t)$ reaches its maximum magnitude at the same instant acceleration $a(t)$ reaches its maximum magnitude.',
    options: ['True', 'False'],
    correctOptionIndex: 1,
    explanation:
      'False. Velocity peaks at equilibrium ($x = 0$), where acceleration $a = -\\omega^2 x = 0$; acceleration peaks at the turning points $x = \\pm A$, where velocity is zero.',
  },
  {
    id: 'shm-q5',
    chapterId: 'oscillations',
    topicId: 'shm-energy',
    difficulty: 'Medium',
    type: 'diagram',
    diagram: {
      kind: 'shm-vt-energy-graph',
      title: 'Parabolic Potential Energy Well U(x) & Turning Points',
    },
    prompt:
      'In the energy diagram, a spring-mass oscillator has amplitude $A = 0.40\\text{ m}$ and total energy $E = 8.0\\text{ J}$. What is the potential energy $U$ (in $\\text{J}$) when the mass passes $x = +0.20\\text{ m}$?',
    numericAnswer: 2.0,
    numericTolerance: 0.05,
    unit: 'J',
    explanation:
      'Since $U(x) = \\tfrac{1}{2}kx^2 = E(x/A)^2$, at $x = A/2 = 0.20\\text{ m}$ we obtain $U = 8.0\\times (0.5)^2 = 2.0\\text{ J}$ (leaving $K = 6.0\\text{ J}$).',
  },
  {
    id: 'shm-q6',
    chapterId: 'oscillations',
    topicId: 'shm-energy',
    difficulty: 'Medium',
    type: 'numerical',
    prompt:
      'A $2.0\\text{ kg}$ block attached to a spring ($k = 50\\text{ N/m}$) oscillates with amplitude $A = 0.60\\text{ m}$. Calculate its total mechanical energy $E$ in $\\text{J}$.',
    numericAnswer: 9.0,
    numericTolerance: 0.1,
    unit: 'J',
    explanation:
      'Total mechanical energy depends only on stiffness and amplitude: $E = \\tfrac{1}{2}kA^2 = \\tfrac{1}{2}(50)(0.60)^2 = 9.0\\text{ J}$.',
  },
  {
    id: 'shm-q7',
    chapterId: 'oscillations',
    topicId: 'shm-spring-mass-systems',
    difficulty: 'Medium',
    type: 'numerical',
    prompt:
      'Two springs of constants $k_1 = 30\\text{ N/m}$ and $k_2 = 60\\text{ N/m}$ are connected in series to a $5.0\\text{ kg}$ block on a frictionless surface. Find the angular frequency $\\omega$ of oscillation in $\\text{rad/s}$.',
    numericAnswer: 2.0,
    numericTolerance: 0.05,
    unit: 'rad/s',
    explanation:
      'In series, $k_{\\text{eff}} = \\frac{k_1 k_2}{k_1 + k_2} = \\frac{30\\cdot 60}{30 + 60} = 20\\text{ N/m}$, so $\\omega = \\sqrt{k_{\\text{eff}}/m} = \\sqrt{20/5.0} = 2.0\\text{ rad/s}$.',
  },
  {
    id: 'shm-q8',
    chapterId: 'oscillations',
    topicId: 'shm-vertical-spring-oscillations',
    difficulty: 'Medium',
    type: 'diagram',
    diagram: {
      kind: 'shm-vertical-spring-eq',
      title: 'Vertical Spring Static Extension Δy_eq and Oscillation',
    },
    prompt:
      'In the vertical spring setup shown, a $3.0\\text{ kg}$ mass stretches the spring statically by $\\Delta y_{\\text{eq}} = 0.15\\text{ m}$ ($g = 9.8\\text{ m/s}^2$). What is the spring constant $k$ in $\\text{N/m}$?',
    numericAnswer: 196,
    numericTolerance: 3,
    unit: 'N/m',
    explanation:
      'At static equilibrium $k\\Delta y_{\\text{eq}} = mg \\implies k = \\frac{3.0\\times 9.8}{0.15} = 196\\text{ N/m}$.',
  },
  {
    id: 'shm-q9',
    chapterId: 'oscillations',
    topicId: 'shm-simple-pendulum',
    difficulty: 'Easy',
    type: 'conceptual',
    prompt:
      'How must the length $L$ of a simple pendulum be changed to double its small-angle period $T$?',
    options: [
      'Increase L by a factor of 4',
      'Double L',
      'Increase L by a factor of √2',
      'Halve L',
    ],
    correctOptionIndex: 0,
    explanation:
      'Because $T = 2\\pi\\sqrt{L/g} \\propto \\sqrt{L}$, quadrupling length $L$ multiplies the period by $\\sqrt{4} = 2$.',
  },
  {
    id: 'shm-q10',
    chapterId: 'oscillations',
    topicId: 'shm-simple-pendulum',
    difficulty: 'Hard',
    type: 'numerical',
    prompt:
      'A simple pendulum has small-angle period $T_0 = 2.000\\text{ s}$. Using the leading anharmonic correction $T \\approx T_0(1 + \\tfrac{1}{16}\\theta_0^2)$, estimate its period in seconds when released from $\\theta_0 = 0.80\\text{ rad}$ ($\\approx 45.8^\\circ$).',
    numericAnswer: 2.08,
    numericTolerance: 0.015,
    unit: 's',
    explanation:
      'Compute $T \\approx 2.000\\left(1 + \\frac{0.80^2}{16}\\right) = 2.000(1 + 0.040) = 2.08\\text{ s}$.',
  },
  {
    id: 'shm-q11',
    chapterId: 'oscillations',
    topicId: 'shm-physical-pendulum',
    difficulty: 'Hard',
    type: 'diagram',
    diagram: {
      kind: 'shm-pendulum-compound',
      title: 'Physical Pendulum Pivoted at Distance d from CM',
    },
    prompt:
      'A uniform rigid rod of length $L = 1.50\\text{ m}$ ($I_{\\text{cm}} = \\tfrac{1}{12}mL^2$) is pivoted at one end ($d = 0.75\\text{ m}$). Find the equivalent simple pendulum length $L_{\\text{eq}} = I/(md)$ in meters.',
    numericAnswer: 1.0,
    numericTolerance: 0.02,
    unit: 'm',
    explanation:
      'About one end, $I = \\tfrac{1}{3}mL^2$ and $d = L/2$, so $L_{\\text{eq}} = \\frac{(1/3)mL^2}{m(L/2)} = \\frac{2}{3}L = \\frac{2}{3}(1.50) = 1.00\\text{ m}$.',
  },
  {
    id: 'shm-q12',
    chapterId: 'oscillations',
    topicId: 'shm-torsional-pendulum',
    difficulty: 'Medium',
    type: 'numerical',
    prompt:
      'A flat circular disk of rotational inertia $I = 0.20\\text{ kg}\\cdot\\text{m}^2$ hangs from a torsion wire with constant $\\kappa = 1.80\\text{ N}\\cdot\\text{m/rad}$. What is its angular frequency $\\omega$ in $\\text{rad/s}$?',
    numericAnswer: 3.0,
    numericTolerance: 0.05,
    unit: 'rad/s',
    explanation:
      'For a torsional pendulum, $\\omega = \\sqrt{\\kappa/I} = \\sqrt{1.80 / 0.20} = \\sqrt{9.0} = 3.0\\text{ rad/s}$.',
  },
  {
    id: 'shm-q13',
    chapterId: 'oscillations',
    topicId: 'shm-coordinate-systems',
    difficulty: 'Medium',
    type: 'numerical',
    prompt:
      'A small bead oscillates near the bottom of a frictionless circular bowl of radius $R = 2.45\\text{ m}$ using arc-length coordinate $s = R\\theta$ ($g = 9.80\\text{ m/s}^2$). Find its small-oscillation angular frequency $\\omega$ in $\\text{rad/s}$.',
    numericAnswer: 2.0,
    numericTolerance: 0.05,
    unit: 'rad/s',
    explanation:
      'Along the circular arc, $\\ddot{s} + (g/R)s = 0$, giving $\\omega = \\sqrt{g/R} = \\sqrt{9.80 / 2.45} = 2.0\\text{ rad/s}$.',
  },
  {
    id: 'shm-q14',
    chapterId: 'oscillations',
    topicId: 'shm-superposition-oscillations',
    difficulty: 'Medium',
    type: 'numerical',
    prompt:
      'Two collinear oscillations of equal frequency have amplitudes $A_1 = 5.0\\text{ cm}$ and $A_2 = 12.0\\text{ cm}$ with a relative phase difference $\\delta = 90^\\circ$. Compute the resultant amplitude $A_{\\text{res}}$ in $\\text{cm}$.',
    numericAnswer: 13.0,
    numericTolerance: 0.2,
    unit: 'cm',
    explanation:
      'Phasor addition gives $A_{\\text{res}} = \\sqrt{A_1^2 + A_2^2 + 2A_1 A_2\\cos 90^\\circ} = \\sqrt{5^2 + 12^2} = 13.0\\text{ cm}$.',
  },
  {
    id: 'shm-q15',
    chapterId: 'oscillations',
    topicId: 'shm-superposition-oscillations',
    difficulty: 'Hard',
    type: 'numerical',
    prompt:
      'Two tuning forks sounding simultaneously have frequencies $f_1 = 256.0\\text{ Hz}$ and $f_2 = 260.0\\text{ Hz}$. How many beats per second ($f_{\\text{beat}}$ in $\\text{Hz}$) are heard?',
    numericAnswer: 4.0,
    numericTolerance: 0.1,
    unit: 'Hz',
    explanation:
      'Collinear superposition produces an amplitude beat envelope oscillating at $f_{\\text{beat}} = |f_2 - f_1| = |260.0 - 256.0| = 4.0\\text{ Hz}$.',
  },
];
