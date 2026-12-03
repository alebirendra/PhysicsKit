import type { PracticeQuestion } from '../../../../types/physics';

export const MECHANICAL_WAVES_EXERCISES: PracticeQuestion[] = [
  {
    id: 'mw-q1',
    chapterId: 'mechanical-waves',
    topicId: 'mw-wave-motion',
    difficulty: 'Easy',
    type: 'conceptual',
    prompt:
      'As a transverse mechanical pulse travels down a taut rope from left to right, what is the net horizontal displacement of a painted ribbon tied to the rope after the pulse has completely passed?',
    options: [
      'Zero: each mass element oscillates locally and returns to equilibrium',
      'Equal to one wavelength $\\lambda$ to the right',
      'Equal to the pulse width $v \\Delta t$ to the right',
      'Negative one amplitude $-A$ toward the source',
    ],
    correctOptionIndex: 0,
    explanation:
      'Mechanical waves transport energy, momentum, and phase pattern across the medium without net bulk transport of the rope material itself.',
  },
  {
    id: 'mw-q2',
    chapterId: 'mechanical-waves',
    topicId: 'mw-wave-types',
    difficulty: 'Easy',
    type: 'true-false',
    prompt:
      'True or False: Pure shear (transverse) acoustic waves cannot propagate cleanly inside the bulk interior of an inviscid fluid because fluids lack shear restoring stiffness.',
    options: ['True', 'False'],
    correctOptionIndex: 0,
    explanation:
      'True. Shear waves require a nonzero shear modulus $G$; ideal fluids resist only volume compression ($B > 0$), so bulk waves in fluids are longitudinal.',
  },
  {
    id: 'mw-q3',
    chapterId: 'mechanical-waves',
    topicId: 'mw-traveling-waves',
    difficulty: 'Easy',
    type: 'diagram',
    prompt:
      'Inspect the traveling-wave snapshot moving in the $+x$ direction at $v = 12\\text{ m/s}$ with $\\lambda = 2.4\\text{ m}$ and $A = 4.0\\text{ cm}$. Calculate the angular frequency $\\omega$ of the wave (in rad/s).',
    diagram: {
      kind: 'mw-traveling-snapshot',
      title: 'Traveling sinusoidal wave snapshot with wavelength and propagation arrow',
    },
    numericAnswer: 31.42,
    numericTolerance: 0.3,
    unit: 'rad/s',
    explanation:
      'Frequency is $f = v/\\lambda = 12/2.4 = 5.0\\text{ Hz}$, giving $\\omega = 2\\pi f = 10\\pi \\approx 31.42\\text{ rad/s}$.',
  },
  {
    id: 'mw-q4',
    chapterId: 'mechanical-waves',
    topicId: 'mw-wave-equation',
    difficulty: 'Medium',
    type: 'numerical',
    prompt:
      'A string displacement is $y(x,t) = 0.030\\sin(4.0 x - 24 t)\\text{ m}$. Using the linear wave equation $\\partial^2 y/\\partial t^2 = v^2\\,\\partial^2 y/\\partial x^2$, determine the wave propagation speed $v$ (in m/s).',
    numericAnswer: 6.0,
    numericTolerance: 0.05,
    unit: 'm/s',
    explanation:
      'Differentiating twice gives $\\partial^2 y/\\partial t^2 = -24^2 y$ and $\\partial^2 y/\\partial x^2 = -4.0^2 y$, so $v = \\omega/k = 24/4.0 = 6.0\\text{ m/s}$.',
  },
  {
    id: 'mw-q5',
    chapterId: 'mechanical-waves',
    topicId: 'mw-wave-speed',
    difficulty: 'Easy',
    type: 'numerical',
    prompt:
      'A mechanical wave of frequency $f = 250\\text{ Hz}$ enters a medium where its speed doubles from $340\\text{ m/s}$ to $680\\text{ m/s}$ while frequency stays constant. Find the new wavelength $\\lambda\'$ (in m).',
    numericAnswer: 2.72,
    numericTolerance: 0.03,
    unit: 'm',
    explanation:
      'With constant frequency fixed by the source, $\\lambda\' = v\'/f = 680 / 250 = 2.72\\text{ m}$.',
  },
  {
    id: 'mw-q6',
    chapterId: 'mechanical-waves',
    topicId: 'mw-string-transverse',
    difficulty: 'Medium',
    type: 'numerical',
    prompt:
      'A $2.5\\text{ m}$ guitar wire of total mass $10\\text{ g}$ is stretched to tension $T = 90\\text{ N}$. Calculate the speed of transverse waves on the wire (in m/s).',
    numericAnswer: 150,
    numericTolerance: 1.5,
    unit: 'm/s',
    explanation:
      'Linear density is $\\mu = 0.010\\text{ kg} / 2.5\\text{ m} = 0.0040\\text{ kg/m}$, so $v = \\sqrt{T/\\mu} = \\sqrt{90/0.0040} = \\sqrt{22500} = 150\\text{ m/s}$.',
  },
  {
    id: 'mw-q7',
    chapterId: 'mechanical-waves',
    topicId: 'mw-longitudinal',
    difficulty: 'Medium',
    type: 'multiple-choice',
    prompt:
      'For a harmonic longitudinal wave $s(x,t) = s_{\\max}\\cos(kx - \\omega t)$ in a fluid of bulk modulus $B$, where does the pressure fluctuation $\\Delta P = -B\\,\\partial s/\\partial x$ attain its maximum magnitude?',
    options: [
      'At displacement nodes ($s = 0$), 90° out of phase with $s$',
      'At displacement antinodes ($|s| = s_{\\max}$), in phase with $s$',
      'Only at $x = 0$ regardless of time',
      'Halfway between compression and rarefaction',
    ],
    correctOptionIndex: 0,
    explanation:
      '$\\Delta P = B k s_{\\max}\\sin(kx - \\omega t)$ is 90° shifted from $\\cos(kx - \\omega t)$, peaking where displacement passes through zero (maximum spatial gradient).',
  },
  {
    id: 'mw-q8',
    chapterId: 'mechanical-waves',
    topicId: 'mw-sound-waves',
    difficulty: 'Medium',
    type: 'numerical',
    prompt:
      'A sound wave in air ($\\rho = 1.20\\text{ kg/m}^3$, $v = 340\\text{ m/s}$) has angular frequency $\\omega = 2000\\text{ rad/s}$ and pressure amplitude $\\Delta P_{\\max} = 4.08\\text{ Pa}$. Compute the molecular displacement amplitude $s_{\\max}$ in $\\mu\\text{m}$.',
    numericAnswer: 5.0,
    numericTolerance: 0.1,
    unit: 'μm',
    explanation:
      '$\\Delta P_{\\max} = \\rho v \\omega s_{\\max} \\implies s_{\\max} = 4.08 / (1.20 \\times 340 \\times 2000) = 5.0 \\times 10^{-6}\\text{ m} = 5.0\\,\\mu\\text{m}$.',
  },
  {
    id: 'mw-q9',
    chapterId: 'mechanical-waves',
    topicId: 'mw-energy-power',
    difficulty: 'Medium',
    type: 'numerical',
    prompt:
      'A string with $\\mu = 0.020\\text{ kg/m}$ carries waves at $v = 50\\text{ m/s}$ with amplitude $A = 0.010\\text{ m}$ and angular frequency $\\omega = 100\\text{ rad/s}$. Find the average transmitted power $\\langle P\\rangle$ (in W).',
    numericAnswer: 0.5,
    numericTolerance: 0.02,
    unit: 'W',
    explanation:
      '$\\langle P\\rangle = \\frac{1}{2}\\mu\\omega^2 A^2 v = 0.5(0.020)(100^2)(0.010^2)(50) = 0.50\\text{ W}$.',
  },
  {
    id: 'mw-q10',
    chapterId: 'mechanical-waves',
    topicId: 'mw-intensity',
    difficulty: 'Easy',
    type: 'numerical',
    prompt:
      'An isotropic point speaker emits $4\\pi\\text{ W}$ of acoustic power uniformly in all directions. Using $I_0 = 10^{-12}\\text{ W/m}^2$, compute the sound intensity level $\\beta$ at distance $r = 100\\text{ m}$ (in dB).',
    numericAnswer: 80,
    numericTolerance: 0.5,
    unit: 'dB',
    explanation:
      '$I = P/(4\\pi r^2) = 4\\pi / (4\\pi \\cdot 10^4) = 10^{-4}\\text{ W/m}^2$, so $\\beta = 10\\log_{10}(10^{-4}/10^{-12}) = 80\\text{ dB}$.',
  },
  {
    id: 'mw-q11',
    chapterId: 'mechanical-waves',
    topicId: 'mw-reflection-transmission',
    difficulty: 'Hard',
    type: 'diagram',
    prompt:
      'An incident pulse of amplitude $A_i = 8.0\\text{ cm}$ travels along String 1 ($Z_1 = 1.0\\text{ kg/s}$) toward a junction with heavier String 2 ($Z_2 = 3.0\\text{ kg/s}$). Find the magnitude of the reflected pulse amplitude $|A_r|$ (in cm).',
    diagram: {
      kind: 'mw-string-boundary-reflection',
      title: 'Two strings joined at impedance boundary Z1 to Z2',
    },
    numericAnswer: 4.0,
    numericTolerance: 0.1,
    unit: 'cm',
    explanation:
      'Amplitude reflection coefficient $r = (Z_1 - Z_2)/(Z_1 + Z_2) = (1 - 3)/4 = -0.50$, so the reflected pulse is inverted with amplitude $|A_r| = 0.50(8.0) = 4.0\\text{ cm}$.',
  },
  {
    id: 'mw-q12',
    chapterId: 'mechanical-waves',
    topicId: 'mw-superposition',
    difficulty: 'Medium',
    type: 'numerical',
    prompt:
      'Two coherent harmonic waves of equal amplitude $A = 5.0\\text{ cm}$, frequency, and direction interfere with a constant phase difference $\\Delta\\phi = 2\\pi/3$. Find the resultant wave amplitude (in cm).',
    numericAnswer: 5.0,
    numericTolerance: 0.1,
    unit: 'cm',
    explanation:
      '$A_{\\text{res}} = 2A|\\cos(\\Delta\\phi/2)| = 2(5.0)|\\cos(\\pi/3)| = 10.0(0.5) = 5.0\\text{ cm}$.',
  },
  {
    id: 'mw-q13',
    chapterId: 'mechanical-waves',
    topicId: 'mw-standing-waves',
    difficulty: 'Easy',
    type: 'numerical',
    prompt:
      'A standing wave $y(x,t) = 0.08\\sin(5\\pi x)\\cos(40\\pi t)\\text{ m}$ forms on a long string. Compute the distance between two adjacent nodes (in m).',
    numericAnswer: 0.2,
    numericTolerance: 0.005,
    unit: 'm',
    explanation:
      'With $k = 5\\pi\\text{ m}^{-1}$, $\\lambda = 2\\pi/k = 0.40\\text{ m}$, so adjacent nodes are separated by $\\lambda/2 = 0.20\\text{ m}$.',
  },
  {
    id: 'mw-q14',
    chapterId: 'mechanical-waves',
    topicId: 'mw-string-resonance',
    difficulty: 'Medium',
    type: 'diagram',
    prompt:
      'The $L = 1.2\\text{ m}$ string shown has tension $T = 72\\text{ N}$ and linear mass density $\\mu = 0.020\\text{ kg/m}$, and vibrates in its third harmonic ($n = 3$). Compute the resonant frequency $f_3$ (in Hz).',
    diagram: {
      kind: 'mw-standing-doppler-profile',
      title: 'Fixed-end string resonating in its third harmonic',
    },
    numericAnswer: 75,
    numericTolerance: 0.5,
    unit: 'Hz',
    explanation:
      'Wave speed is $v = \\sqrt{72/0.020} = 60\\text{ m/s}$, so $f_3 = 3v/(2L) = 3(60)/2.4 = 75\\text{ Hz}$.',
  },
  {
    id: 'mw-q15',
    chapterId: 'mechanical-waves',
    topicId: 'mw-rods-fluids',
    difficulty: 'Medium',
    type: 'numerical',
    prompt:
      'An aluminum rod has Young’s modulus $Y = 70.2\\text{ GPa}$ and density $\\rho = 2700\\text{ kg/m}^3$. Compute the longitudinal wave speed along the thin rod (in m/s).',
    numericAnswer: 5099,
    numericTolerance: 25,
    unit: 'm/s',
    explanation:
      '$v_{\\text{rod}} = \\sqrt{Y/\\rho} = \\sqrt{7.02\\times 10^{10}/2700} = \\sqrt{2.6\\times 10^7} \\approx 5099\\text{ m/s}$.',
  },
  {
    id: 'mw-q16',
    chapterId: 'mechanical-waves',
    topicId: 'mw-dispersion-group',
    difficulty: 'Hard',
    type: 'multiple-choice',
    prompt:
      'Gravity waves on deep water satisfy the dispersion relation $\\omega(k) = \\sqrt{g k}$. What is the exact ratio of group velocity $v_g = d\\omega/dk$ to phase velocity $v_p = \\omega/k$?',
    options: [
      '$v_g / v_p = 1/2$',
      '$v_g / v_p = 1$',
      '$v_g / v_p = 2$',
      '$v_g / v_p = \\sqrt{2}$',
    ],
    correctOptionIndex: 0,
    explanation:
      '$v_p = \\sqrt{g/k}$ whereas $v_g = \\frac{d}{dk}(g^{1/2}k^{1/2}) = \\frac{1}{2}\\sqrt{g/k} = \\frac{1}{2}v_p$.',
  },
  {
    id: 'mw-q17',
    chapterId: 'mechanical-waves',
    topicId: 'mw-doppler',
    difficulty: 'Medium',
    type: 'numerical',
    prompt:
      'An ambulance siren emits $f = 500\\text{ Hz}$ while driving directly toward a stationary pedestrian at $v_s = 34\\text{ m/s}$ in still air ($v = 340\\text{ m/s}$). Calculate the frequency heard by the pedestrian (in Hz).',
    numericAnswer: 555.6,
    numericTolerance: 1.5,
    unit: 'Hz',
    explanation:
      'With stationary observer ($v_o = 0$) and approaching source, $f\' = f\\frac{v}{v - v_s} = 500 \\times \\frac{340}{340 - 34} = 500 \\times \\frac{10}{9} \\approx 555.6\\text{ Hz}$.',
  },
  {
    id: 'mw-q18',
    chapterId: 'mechanical-waves',
    topicId: 'mw-continuous-modes',
    difficulty: 'Hard',
    type: 'conceptual',
    prompt:
      'When a stretched string of length $L$ fixed at both ends is plucked into a symmetric triangle with peak at $x = L/2$ and released from rest, which normal-mode amplitudes $A_n$ vanish identically?',
    options: [
      'All even modes ($n = 2, 4, 6, \\dots$) vanish because their eigenfunctions are antisymmetric about $x = L/2$',
      'All odd modes ($n = 1, 3, 5, \\dots$) vanish because their antinode sits at $x = L/2$',
      'Only $n = 1$ survives; all higher harmonics are zero',
      'No modes vanish because triangle functions are non-sinusoidal',
    ],
    correctOptionIndex: 0,
    explanation:
      'Since $\\sin(n\\pi x/L)$ has a node at $x = L/2$ and is odd about the midpoint for even $n$, the Fourier projection $\\int_0^L y(x,0)\\sin(n\\pi x/L)\\,dx$ is identically zero for every even $n$.',
  },
];
