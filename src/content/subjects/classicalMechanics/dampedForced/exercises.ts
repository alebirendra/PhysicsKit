import type { PracticeQuestion } from '../../../../types/physics';

export const DAMPED_FORCED_EXERCISES: PracticeQuestion[] = [
  {
    id: 'df-q1',
    chapterId: 'damped-forced-oscillations',
    topicId: 'df-damped-harmonic-motion',
    difficulty: 'Easy',
    type: 'numerical',
    prompt:
      'A damped spring oscillator begins with mechanical energy $E_0 = 12.0\\text{ J}$. After $6.0\\text{ s}$, its oscillation amplitude has fallen to $50\\%$ of its initial value. How much mechanical energy (in $\\text{J}$) remains?',
    numericAnswer: 3.0,
    numericTolerance: 0.05,
    unit: 'J',
    explanation:
      'Because mechanical energy scales as the square of amplitude ($E \\propto A^2$), halving amplitude reduces energy to $(0.50)^2 E_0 = 0.25 \\times 12.0 = 3.0\\text{ J}$.',
  },
  {
    id: 'df-q2',
    chapterId: 'damped-forced-oscillations',
    topicId: 'df-linear-damping',
    difficulty: 'Easy',
    type: 'numerical',
    prompt:
      'A $2.0\\text{ kg}$ mass on a $k = 50\\text{ N/m}$ spring experiences linear viscous drag $F_d = -b v$ with $b = 6.0\\text{ N}\\cdot\\text{s/m}$. Compute the dimensionless damping ratio $\\zeta = \\gamma/\\omega_0$.',
    numericAnswer: 0.3,
    numericTolerance: 0.01,
    unit: '',
    explanation:
      'We have $\\omega_0 = \\sqrt{k/m} = \\sqrt{50/2.0} = 5.0\\text{ rad/s}$ and $\\gamma = b/(2m) = 6.0/4.0 = 1.5\\text{ s}^{-1}$, giving $\\zeta = 1.5/5.0 = 0.30$.',
  },
  {
    id: 'df-q3',
    chapterId: 'damped-forced-oscillations',
    topicId: 'df-underdamped-oscillations',
    difficulty: 'Medium',
    type: 'numerical',
    prompt:
      'An underdamped oscillator has undamped natural frequency $\\omega_0 = 5.0\\text{ rad/s}$ and damping rate $\\gamma = 3.0\\text{ s}^{-1}$. Find its damped angular frequency $\\omega_d$ in $\\text{rad/s}$.',
    numericAnswer: 4.0,
    numericTolerance: 0.05,
    unit: 'rad/s',
    explanation:
      'Using $\\omega_d = \\sqrt{\\omega_0^2 - \\gamma^2} = \\sqrt{5.0^2 - 3.0^2} = \\sqrt{16} = 4.0\\text{ rad/s}$.',
  },
  {
    id: 'df-q4',
    chapterId: 'damped-forced-oscillations',
    topicId: 'df-critically-damped',
    difficulty: 'Easy',
    type: 'numerical',
    prompt:
      'A precision suspension uses a $3.0\\text{ kg}$ mass and a spring with stiffness $k = 75\\text{ N/m}$. What viscous damping coefficient $b_{\\text{crit}}$ (in $\\text{N}\\cdot\\text{s/m}$) achieves critical damping?',
    numericAnswer: 30,
    numericTolerance: 0.5,
    unit: 'N·s/m',
    explanation:
      'Critical damping occurs at $b_{\\text{crit}} = 2\\sqrt{km} = 2\\sqrt{(75)(3.0)} = 2\\sqrt{225} = 30\\text{ N}\\cdot\\text{s/m}$.',
  },
  {
    id: 'df-q5',
    chapterId: 'damped-forced-oscillations',
    topicId: 'df-overdamped-oscillations',
    difficulty: 'Medium',
    type: 'numerical',
    prompt:
      'An overdamped oscillator has $\\omega_0 = 6.0\\text{ rad/s}$ and $\\gamma = 10.0\\text{ s}^{-1}$. Find the magnitude $|r_1|$ (in $\\text{s}^{-1}$) of its slower exponential decay root.',
    numericAnswer: 2.0,
    numericTolerance: 0.05,
    unit: 's^-1',
    explanation:
      'The characteristic roots are $r_{1,2} = -\\gamma \\pm \\sqrt{\\gamma^2 - \\omega_0^2} = -10.0 \\pm \\sqrt{100 - 36} = -10.0 \\pm 8.0$, so the slower root is $r_1 = -2.0\\text{ s}^{-1}$ ($|r_1| = 2.0\\text{ s}^{-1}$).',
  },
  {
    id: 'df-q6',
    chapterId: 'damped-forced-oscillations',
    topicId: 'df-logarithmic-decrement',
    difficulty: 'Medium',
    type: 'diagram',
    diagram: {
      kind: 'df-underdamped-peaks',
      title: 'Underdamped Ringdown Peaks Across N Cycles',
    },
    prompt:
      'In the ringdown diagram, an oscillator starts at crest $x_0 = 10.0\\text{ cm}$ and decays to crest $x_4 = 3.68\\text{ cm}$ ($e^{-1} \\times 10.0\\text{ cm}$) after $N = 4$ cycles. What is the logarithmic decrement $\\delta$?',
    numericAnswer: 0.25,
    numericTolerance: 0.01,
    unit: '',
    explanation:
      'Averaging across $N = 4$ cycles gives $\\delta = \\frac{1}{N}\\ln(x_0/x_N) = \\frac{1}{4}\\ln(e) = 0.25$.',
  },
  {
    id: 'df-q7',
    chapterId: 'damped-forced-oscillations',
    topicId: 'df-quality-factor',
    difficulty: 'Medium',
    type: 'numerical',
    prompt:
      'A high-Q mechanical resonator has $\\omega_0 = 400\\text{ rad/s}$ and quality factor $Q = 100$. What is its energy relaxation time constant $\\tau$ in $\\text{s}$?',
    numericAnswer: 0.25,
    numericTolerance: 0.01,
    unit: 's',
    explanation:
      'Since $Q = \\omega_0\\tau$, the energy relaxation time is $\\tau = Q/\\omega_0 = 100/400 = 0.25\\text{ s}$.',
  },
  {
    id: 'df-q8',
    chapterId: 'damped-forced-oscillations',
    topicId: 'df-forced-harmonic-oscillations',
    difficulty: 'Easy',
    type: 'true-false',
    prompt:
      'True or False: After the initial transient decays, a linearly damped oscillator driven by $F(t) = F_0\\cos(\\omega t)$ oscillates at its damped natural frequency $\\omega_d$ rather than the driving frequency $\\omega$.',
    options: ['True', 'False'],
    correctOptionIndex: 1,
    explanation:
      'False. The homogeneous transient at $\\omega_d$ decays exponentially, and the steady-state response always locks onto the external driving frequency $\\omega$.',
  },
  {
    id: 'df-q9',
    chapterId: 'damped-forced-oscillations',
    topicId: 'df-steady-state-response',
    difficulty: 'Medium',
    type: 'numerical',
    prompt:
      'A $1.0\\text{ kg}$ oscillator ($\\omega_0 = 5.0\\text{ rad/s}$, $\\gamma = 1.5\\text{ s}^{-1}$) is driven by $F_0 = 25\\text{ N}$ right at $\\omega = 5.0\\text{ rad/s}$. Find its steady-state displacement amplitude $A$ in $\\text{m}$.',
    numericAnswer: 1.67,
    numericTolerance: 0.04,
    unit: 'm',
    explanation:
      'At $\\omega = \\omega_0$, $(\\omega_0^2 - \\omega^2) = 0$, so $A = \\frac{F_0/m}{2\\gamma\\omega_0} = \\frac{25/1.0}{2(1.5)(5.0)} = \\frac{25}{15} \\approx 1.67\\text{ m}$.',
  },
  {
    id: 'df-q10',
    chapterId: 'damped-forced-oscillations',
    topicId: 'df-transient-response',
    difficulty: 'Medium',
    type: 'multiple-choice',
    prompt:
      'Suppose a driven oscillator starts from rest ($x_0 = 0, v_0 = 0$) and has steady-state value $x_{\\text{ss}}(0) = +0.18\\text{ m}$ at $t = 0$. What must the transient displacement $x_{\\text{tr}}(0)$ equal at $t = 0$?',
    options: ['-0.18 m', '+0.18 m', '0 m', '+0.36 m'],
    correctOptionIndex: 0,
    explanation:
      'Total displacement satisfies $x(0) = x_{\\text{tr}}(0) + x_{\\text{ss}}(0) = 0$, so $x_{\\text{tr}}(0) = -x_{\\text{ss}}(0) = -0.18\\text{ m}$.',
  },
  {
    id: 'df-q11',
    chapterId: 'damped-forced-oscillations',
    topicId: 'df-resonance',
    difficulty: 'Hard',
    type: 'numerical',
    prompt:
      'An oscillator has natural frequency $\\omega_0 = 10.0\\text{ rad/s}$ and damping rate $\\gamma = 3.0\\text{ s}^{-1}$. At what driving angular frequency $\\omega_{\\text{res}}$ (in $\\text{rad/s}$) does steady-state displacement amplitude reach its maximum?',
    numericAnswer: 9.06,
    numericTolerance: 0.08,
    unit: 'rad/s',
    explanation:
      'Amplitude resonance occurs at $\\omega_{\\text{res}} = \\sqrt{\\omega_0^2 - 2\\gamma^2} = \\sqrt{100 - 2(9)} = \\sqrt{82} \\approx 9.06\\text{ rad/s}$.',
  },
  {
    id: 'df-q12',
    chapterId: 'damped-forced-oscillations',
    topicId: 'df-phase-difference',
    difficulty: 'Medium',
    type: 'numerical',
    prompt:
      'A driven oscillator with $\\omega_0 = 10.0\\text{ rad/s}$ and $\\gamma = 2.0\\text{ s}^{-1}$ is driven at $\\omega = 8.0\\text{ rad/s}$. Find its steady-state phase lag $\\phi$ in degrees.',
    numericAnswer: 41.6,
    numericTolerance: 1.0,
    unit: 'deg',
    explanation:
      '$\\tan\\phi = \\frac{2\\gamma\\omega}{\\omega_0^2 - \\omega^2} = \\frac{2(2.0)(8.0)}{100 - 64} = \\frac{32}{36} = 0.8889$, so $\\phi = \\arctan(0.8889) \\approx 41.6^\\circ$.',
  },
  {
    id: 'df-q13',
    chapterId: 'damped-forced-oscillations',
    topicId: 'df-power-absorption',
    difficulty: 'Medium',
    type: 'diagram',
    diagram: {
      kind: 'df-resonance-bandwidth',
      title: 'Resonance Power Spectrum & Half-Power Bandwidth',
    },
    prompt:
      'The power resonance curve peaks at $\\langle P\\rangle_{\\max} = 24.0\\text{ W}$ at $\\omega_0 = 50\\text{ rad/s}$, with half-power points at $\\omega_1 = 48\\text{ rad/s}$ and $\\omega_2 = 52\\text{ rad/s}$. Calculate the quality factor $Q$.',
    numericAnswer: 12.5,
    numericTolerance: 0.2,
    unit: '',
    explanation:
      'The FWHM bandwidth is $\\Delta\\omega = \\omega_2 - \\omega_1 = 52 - 48 = 4.0\\text{ rad/s}$, so $Q = \\omega_0 / \\Delta\\omega = 50 / 4.0 = 12.5$.',
  },
  {
    id: 'df-q14',
    chapterId: 'damped-forced-oscillations',
    topicId: 'df-frequency-response',
    difficulty: 'Hard',
    type: 'numerical',
    prompt:
      'A vibration-isolation table ($f_0 = 4.0\\text{ Hz}$, $\\zeta = 0.20$) is mounted on a floor vibrating at $f = 12.0\\text{ Hz}$ ($u = 3.0$). What is the dimensionless amplitude gain $|H(u)| = A / (F_0/k)$?',
    numericAnswer: 0.124,
    numericTolerance: 0.005,
    unit: '',
    explanation:
      'With $u = 3.0$ and $2\\zeta u = 1.2$, $|H(3.0)| = \\frac{1}{\\sqrt{(1 - 9)^2 + 1.2^2}} = \\frac{1}{\\sqrt{65.44}} \\approx 0.124$.',
  },
  {
    id: 'df-q15',
    chapterId: 'damped-forced-oscillations',
    topicId: 'df-mechanical-impedance',
    difficulty: 'Hard',
    type: 'diagram',
    diagram: {
      kind: 'df-impedance-phasor',
      title: 'Complex Mechanical Impedance Triangle',
    },
    prompt:
      'In the impedance triangle shown, $R_m = b = 8.0\\text{ N}\\cdot\\text{s/m}$ and net reactance $X_m = \\omega m - k/\\omega = 6.0\\text{ N}\\cdot\\text{s/m}$. If driving force amplitude is $F_0 = 50\\text{ N}$, find the steady-state velocity amplitude $v_{\\max}$ in $\\text{m/s}$.',
    numericAnswer: 5.0,
    numericTolerance: 0.1,
    unit: 'm/s',
    explanation:
      'Impedance magnitude is $|Z_m| = \\sqrt{R_m^2 + X_m^2} = \\sqrt{8.0^2 + 6.0^2} = 10.0\\text{ N}\\cdot\\text{s/m}$, so $v_{\\max} = F_0 / |Z_m| = 50 / 10.0 = 5.0\\text{ m/s}$.',
  },
];
