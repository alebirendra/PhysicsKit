import type { TopicItem } from '../../../../types/physics';

export const SHM_TOPICS: TopicItem[] = [
  {
    id: 'shm-periodic-motion',
    chapterId: 'oscillations',
    order: 1,
    sectionNumber: '18.1',
    title: 'Periodic motion',
    shortDescription:
      'Any motion that repeats identically after a fixed fundamental period T is periodic, characterized by period T and frequency f = 1/T.',
    conceptIntro:
      'From vibrating quartz crystals and planetary orbits to beating hearts and swinging pendulums, nature abounds with systems that cycle endlessly back and forth around a stable equilibrium configuration.',
    physicalInterpretation:
      'Periodic motion requires two ingredients: a restoring tendency pulling the system back toward equilibrium whenever displaced, and inertia carrying it past equilibrium so oscillation repeats at period T.',
    mathematicalFormulation: {
      summary:
        'A dynamical observable $q(t)$ is strictly periodic with period $T > 0$ if adding $T$ shifts every state—position, velocity, and acceleration—back onto itself.',
      equations: [
        {
          label: 'Periodicity Condition',
          latex: 'q(t + T) = q(t) \\quad \\forall\\, t \\in \\mathbb{R}',
          context: 'The smallest positive constant T satisfying this identity is the fundamental period.',
        },
        {
          label: 'Frequency and Angular Frequency',
          latex: 'f = \\frac{1}{T}, \\qquad \\omega = 2\\pi f = \\frac{2\\pi}{T}',
          context: 'Frequency f is measured in hertz (cycles/s), while ω measures phase rate in rad/s.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Comparing a general periodic waveform (e.g., sawtooth or triangular pulse) with a pure sinusoid shows that both share a repeat interval T, though only the sinusoid represents simple harmonic motion.',
      diagram: {
        kind: 'shm-periodic-motion',
        caption: 'Periodic waveforms repeat identically every period T = 1/f; SHM is the cleanest sinusoidal subset.',
      },
    },
    workedExample: {
      title: 'Clock Escapement Frequency & Angular Rate',
      problem:
        'A mechanical balance wheel completes 150 full oscillations in 30.0 s. Determine its period $T$, frequency $f$, and angular frequency $\\omega$.',
      given: ['N = 150\\text{ cycles}', '\\Delta t = 30.0\\text{ s}'],
      steps: [
        {
          explanation: 'Compute frequency $f$ as cycles per unit time.',
          math: 'f = \\frac{N}{\\Delta t} = \\frac{150}{30.0\\text{ s}} = 5.00\\text{ Hz}',
        },
        {
          explanation: 'Invert to obtain the period $T$ and multiply by $2\\pi$ for $\\omega$.',
          math: 'T = \\frac{1}{f} = 0.200\\text{ s}, \\qquad \\omega = 2\\pi f = 10\\pi \\approx 31.4\\text{ rad/s}',
        },
      ],
      answer: '$T = 0.200\\text{ s}$, $f = 5.00\\text{ Hz}$, $\\omega = 31.4\\text{ rad/s}$.',
    },
    simulationId: 'shm-kinematics-energy',
    checkYourUnderstanding: {
      prompt: 'If a periodic oscillator doubles its frequency f while keeping its motion strictly periodic, what happens to its period T?',
      options: ['T is halved', 'T doubles', 'T quadruples', 'T stays unchanged'],
      correctIndex: 0,
      explanation: 'Period and frequency are exact reciprocals: T = 1/f, so doubling f cuts the cycle duration T in half.',
    },
    keywords: ['periodic motion', 'period', 'frequency', 'oscillation', '18.1'],
  },
  {
    id: 'shm-definition',
    chapterId: 'oscillations',
    order: 2,
    sectionNumber: '18.2',
    title: 'Simple harmonic motion',
    shortDescription:
      'Simple harmonic motion occurs when the restoring force (or acceleration) is directly proportional to displacement and opposite in sign: a = −ω²x.',
    conceptIntro:
      'Whenever any smooth potential energy well $U(x)$ is expanded in a Taylor series near a stable minimum $x_0$, the leading restoring term is quadratic—making Hooke-like linear restoring force universal for small oscillations.',
    physicalInterpretation:
      'Unlike an oscillator bouncing between hard walls, an SHM particle accelerates smoothly toward the center, reaches peak speed at x = 0, and decelerates symmetrically out to the turning points ±A.',
    mathematicalFormulation: {
      summary:
        'A linear restoring force $F = -kx$ (or Taylor-approximated minimum $U(x) \\approx \\tfrac{1}{2}k_{\\text{eff}}x^2$) defines sinusoidal motion.',
      equations: [
        {
          label: 'Linear Restoring Force Law',
          latex: '\\begin{aligned} F(x) &= -k x \\implies a(x) = -\\omega^2 x \\\\ \\omega &= \\sqrt{\\frac{k}{m}} \\end{aligned}',
          context: 'The minus sign guarantees acceleration always points toward equilibrium x = 0.',
        },
        {
          label: 'Sinusoidal Solution & Phasor Projection',
          latex: 'x(t) = A\\cos(\\omega t + \\phi), \\qquad v(t) = -A\\omega\\sin(\\omega t + \\phi)',
          context: 'Equivalent to the horizontal x-projection of a point orbiting a circle of radius A at angular speed ω.',
        },
      ],
    },
    visualExplanation: {
      description:
        'As a reference phasor of length A rotates counterclockwise at constant rate ω on the circle of radius A, its shadow on the horizontal x-axis executes exact SHM.',
      diagram: {
        kind: 'shm-phase-phasor',
        caption: 'Reference circle projection: uniform circular motion at angular speed ω projects onto x(t) = A cos(ωt + φ).',
      },
    },
    workedExample: {
      title: 'Maximum Speed & Acceleration from Phasor Geometry',
      problem:
        'A particle moves in SHM along the x-axis with amplitude $A = 0.25\\text{ m}$ and angular frequency $\\omega = 8.0\\text{ rad/s}$. Find its maximum speed $v_{\\max}$ and acceleration when $x = +0.15\\text{ m}$.',
      given: ['A = 0.25\\text{ m}', '\\omega = 8.0\\text{ rad/s}', 'x = +0.15\\text{ m}'],
      steps: [
        {
          explanation: 'Maximum speed occurs as the particle crosses equilibrium ($x = 0$).',
          math: 'v_{\\max} = A\\omega = (0.25\\text{ m})(8.0\\text{ rad/s}) = 2.0\\text{ m/s}',
        },
        {
          explanation: 'Evaluate instantaneous acceleration from the defining SHM proportionality $a = -\\omega^2 x$.',
          math: 'a = -(8.0)^2 (0.15\\text{ m}) = -9.6\\text{ m/s}^2',
        },
      ],
      answer: '$v_{\\max} = 2.0\\text{ m/s}$, and $a = -9.6\\text{ m/s}^2$ directed back toward equilibrium.',
    },
    simulationId: 'shm-kinematics-energy',
    checkYourUnderstanding: {
      prompt: 'At the positive turning point x = +A of simple harmonic motion, which statement about velocity v and acceleration a is true?',
      options: [
        'v = 0 and a = −ω²A (maximum magnitude toward equilibrium)',
        'v = ωA and a = 0',
        'v = 0 and a = 0',
        'v = −ωA and a = +ω²A',
      ],
      correctIndex: 0,
      explanation: 'At the extreme x = +A the particle reverses direction (v = 0), while the restoring force −kA produces maximum inward acceleration a = −ω²A.',
    },
    keywords: ['simple harmonic motion', 'SHM', 'restoring force', 'phasor', '18.2'],
  },
  {
    id: 'shm-differential-equation',
    chapterId: 'oscillations',
    order: 3,
    sectionNumber: '18.3',
    title: 'Differential equation of SHM',
    shortDescription:
      'Newton’s second law with a linear restoring force yields the second-order homogeneous ODE d²x/dt² + ω²x = 0.',
    conceptIntro:
      'Every harmonic oscillator in classical and quantum physics—springs, pendulums, LC circuits, acoustic cavities—is governed by the exact same linear differential equation.',
    physicalInterpretation:
      'Because the equation is linear and homogeneous with constant coefficients, any two independent solutions can be superposed with arbitrary weights $C_1, C_2$ to match any initial position $x_0$ and velocity $v_0$.',
    mathematicalFormulation: {
      summary:
        'Solving $\\ddot{x} + \\omega^2 x = 0$ via the characteristic equation $r^2 + \\omega^2 = 0$ gives oscillatory roots $r = \\pm i\\omega$.',
      equations: [
        {
          label: 'Harmonic Oscillator Differential Equation',
          latex: '\\frac{d^2 x}{dt^2} + \\omega^2 x = 0',
          context: 'Second-order linear ODE requiring two initial conditions (x₀, v₀) for a unique trajectory.',
        },
        {
          label: 'General Solution Forms',
          latex: '\\begin{aligned} x(t) &= c_1\\cos(\\omega t) + c_2\\sin(\\omega t) \\\\ &= A\\cos(\\omega t + \\phi) \\end{aligned}',
          context: 'Quadrature coefficients match initial values directly: c₁ = x₀ and c₂ = v₀/ω.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Notice that differentiating $x(t)$ twice flips its curvature sign: wherever $x > 0$ (concave down), $\\ddot{x} < 0$, pulling the curve back across the t-axis.',
      diagram: {
        kind: 'shm-differential-eq',
        caption: 'Phase portrait & curve curvature: ẍ = −ω²x maps phase space trajectories onto closed ellipses.',
      },
    },
    workedExample: {
      title: 'Solving Initial Conditions via Quadrature Coefficients',
      problem:
        'An oscillator satisfies $\\ddot{x} + 16x = 0$ with initial position $x(0) = 0.30\\text{ m}$ and initial velocity $v(0) = 1.60\\text{ m/s}$. Write $x(t)$ in amplitude-phase form.',
      given: ['\\omega^2 = 16 \\implies \\omega = 4.0\\text{ rad/s}', 'x_0 = 0.30\\text{ m}', 'v_0 = 1.60\\text{ m/s}'],
      steps: [
        {
          explanation: 'Identify $c_1 = x_0$ and $c_2 = v_0/\\omega$.',
          math: 'c_1 = 0.30\\text{ m}, \\qquad c_2 = \\frac{1.60}{4.0} = 0.40\\text{ m}',
        },
        {
          explanation: 'Convert $(c_1, c_2)$ into amplitude $A = \\sqrt{c_1^2 + c_2^2}$ and phase $\\tan\\phi = -c_2/c_1$.',
          math: 'A = \\sqrt{0.30^2 + 0.40^2} = 0.50\\text{ m}, \\qquad \\phi = \\arctan\\!\\left(-\\frac{0.40}{0.30}\\right) \\approx -0.927\\text{ rad}',
        },
      ],
      answer: '$x(t) = (0.50\\text{ m})\\cos(4.0t - 0.927\\text{ rad})$.',
    },
    simulationId: 'shm-kinematics-energy',
    checkYourUnderstanding: {
      prompt: 'Which function is NOT a valid solution to the differential equation d²x/dt² + 9x = 0?',
      options: [
        'x(t) = 4 e^(−3t)',
        'x(t) = 5 cos(3t)',
        'x(t) = 2 cos(3t) − 7 sin(3t)',
        'x(t) = 3 sin(3t + π/4)',
      ],
      correctIndex: 0,
      explanation: 'For x(t) = 4e^(−3t), d²x/dt² = +36e^(−3t) = +9x rather than −9x; exponential decay solves r² − 9 = 0, not r² + 9 = 0.',
    },
    keywords: ['differential equation', 'ODE', 'initial conditions', 'phase portrait', '18.3'],
  },
  {
    id: 'shm-amplitude-frequency-phase',
    chapterId: 'oscillations',
    order: 4,
    sectionNumber: '18.4',
    title: 'Amplitude, frequency, and phase',
    shortDescription:
      'Amplitude A and phase constant φ depend solely on how motion is started, whereas ω, f, and T are fixed intrinsically by system inertia and stiffness (isochronism).',
    conceptIntro:
      'Pulling a guitar string slightly farther back doubles the loudness (amplitude $A$) without changing the pitch (frequency $f$)—this independence of period from amplitude is called isochronism.',
    physicalInterpretation:
      'Initial position and velocity determine both the energy (fixing $A$) and the starting point along the cycle (fixing $\\phi$), while $k/m$ alone dictates how fast the phasor rotates.',
    mathematicalFormulation: {
      summary:
        'Three independent numbers characterize any sinusoidal trajectory $x(t) = A\\cos(\\omega t + \\phi)$: peak excursion $A$, rate $\\omega$, and initial phase $\\phi$.',
      equations: [
        {
          label: 'Amplitude from Initial State',
          latex: 'A = \\sqrt{x_0^2 + \\left(\\frac{v_0}{\\omega}\\right)^2}',
          context: 'Larger initial stretch or kick increases amplitude while keeping ω unchanged.',
        },
        {
          label: 'Phase Angle & Quarter-Cycle Shifts',
          latex: '\\begin{aligned} \\tan\\phi &= -\\frac{v_0}{\\omega x_0} \\\\ v(t) &= \\omega A\\cos\\!\\left(\\omega t + \\phi + \\frac{\\pi}{2}\\right) \\end{aligned}',
          context: 'Velocity leads position by π/2 (90°), and acceleration leads position by π (180°).',
        },
      ],
    },
    visualExplanation: {
      description:
        'Stacking $x(t)$, $v(t)$, and $a(t)$ horizontally reveals constant $\\pi/2$ phase shifts between curves even as amplitude $A$ and phase constant $\\phi$ shift the waveforms.',
      diagram: {
        kind: 'shm-amplitude-freq-phase',
        caption: 'Kinematics trio x(t), v(t), a(t): v leads x by 90° (T/4) and a is 180° out of phase with x.',
      },
    },
    workedExample: {
      title: 'Extracting Amplitude, Frequency, and Phase from x(t)',
      problem:
        'A glider oscillates according to $x(t) = (0.12\\text{ m})\\cos(5\\pi t - \\pi/3)$. Determine its amplitude, frequency, period, and initial position $x(0)$.',
      given: ['A = 0.12\\text{ m}', '\\omega = 5\\pi\\text{ rad/s}', '\\phi = -\\pi/3\\text{ rad}'],
      steps: [
        {
          explanation: 'Read $A$ directly and divide $\\omega$ by $2\\pi$ to get frequency $f$.',
          math: 'f = \\frac{5\\pi}{2\\pi} = 2.5\\text{ Hz}, \\qquad T = \\frac{1}{f} = 0.40\\text{ s}',
        },
        {
          explanation: 'Evaluate at $t = 0$.',
          math: 'x(0) = 0.12\\cos(-\\pi/3) = 0.12(0.5) = +0.060\\text{ m}',
        },
      ],
      answer: '$A = 0.12\\text{ m}$, $f = 2.5\\text{ Hz}$, $T = 0.40\\text{ s}$, and $x(0) = +0.060\\text{ m}$.',
    },
    simulationId: 'shm-kinematics-energy',
    checkYourUnderstanding: {
      prompt: 'If you double the amplitude A of an ideal spring-mass oscillator (keeping k and m constant), what happens to its period T and maximum speed v_max?',
      options: [
        'T stays the same; v_max doubles',
        'Both T and v_max double',
        'T doubles; v_max stays the same',
        'T is halved; v_max doubles',
      ],
      correctIndex: 0,
      explanation: 'By isochronism T = 2π√(m/k) is independent of A, while v_max = ωA scales linearly with A.',
    },
    keywords: ['amplitude', 'frequency', 'phase constant', 'isochronism', '18.4'],
  },
  {
    id: 'shm-energy',
    chapterId: 'oscillations',
    order: 5,
    sectionNumber: '18.5',
    title: 'Energy of SHM',
    shortDescription:
      'Mechanical energy E = K + U = ½kA² remains strictly constant, sloshing smoothly between elastic potential energy ½kx² and kinetic energy ½mv² twice per period.',
    conceptIntro:
      'In frictionless harmonic motion, no work is dissipated: potential energy at the turnaround limits transforms completely into kinetic energy through the center and back again.',
    physicalInterpretation:
      'Because $K \\propto \\sin^2(\\omega t + \\phi)$ and $U \\propto \\cos^2(\\omega t + \\phi)$, both energy reservoirs cycle at twice the mechanical frequency ($2f$), and their time averages over any full period are exactly equal: $\\langle K \\rangle = \\langle U \\rangle = \\tfrac{1}{2}E$.',
    mathematicalFormulation: {
      summary:
        'Using $\\sin^2\\theta + \\cos^2\\theta = 1$ proves total energy is independent of time and quadratic in amplitude.',
      equations: [
        {
          label: 'Total Mechanical Energy',
          latex: '\\begin{aligned} E &= K + U = \\frac{1}{2}mv^2 + \\frac{1}{2}kx^2 \\\\ &= \\frac{1}{2}kA^2 = \\frac{1}{2}m\\omega^2 A^2 \\end{aligned}',
          context: 'Total energy quadruples when amplitude A doubles.',
        },
        {
          label: 'Speed as a Function of Position',
          latex: '\\begin{aligned} v(x) &= \\pm\\omega\\sqrt{A^2 - x^2} \\\\ \\langle K \\rangle &= \\langle U \\rangle = \\frac{1}{4}kA^2 \\end{aligned}',
          context: 'At x = ±A/√2, kinetic and potential energy split 50%–50%.',
        },
      ],
    },
    visualExplanation: {
      description:
        'The parabolic potential well $U(x) = \\tfrac{1}{2}kx^2$ intersects the horizontal total-energy line $E$ at the classical turning points $x = \\pm A$; the vertical gap $E - U(x)$ is the instantaneous kinetic energy $K(x)$.',
      diagram: {
        kind: 'shm-energy-well',
        caption: 'Parabolic energy diagram: U(x) + K(x) = E = ½kA², with turning points at x = ±A and 50/50 split at ±A/√2.',
      },
    },
    workedExample: {
      title: 'Position Where Kinetic Energy Equals Potential Energy',
      problem:
        'An SHM oscillator has amplitude $A = 0.20\\text{ m}$ and total mechanical energy $E = 4.0\\text{ J}$. At what displacement $|x|$ is $K = 3U$?',
      given: ['A = 0.20\\text{ m}', 'E = 4.0\\text{ J}', 'K = 3U'],
      steps: [
        {
          explanation: 'Substitute $K = 3U$ into $E = K + U$.',
          math: 'E = 3U + U = 4U \\implies U = \\frac{E}{4}',
        },
        {
          explanation: 'Relate $U/E = (x/A)^2$ to solve for $|x|$.',
          math: '\\frac{\\tfrac{1}{2}kx^2}{\\tfrac{1}{2}kA^2} = \\frac{1}{4} \\implies |x| = \\frac{A}{2} = 0.10\\text{ m}',
        },
      ],
      answer: '$|x| = 0.10\\text{ m}$ (half the amplitude, where $U = 1.0\\text{ J}$ and $K = 3.0\\text{ J}$).',
    },
    simulationId: 'shm-kinematics-energy',
    checkYourUnderstanding: {
      prompt: 'If a harmonic oscillator’s amplitude is tripled (A → 3A) at fixed k and m, how does its total mechanical energy E change?',
      options: ['E increases by a factor of 9', 'E increases by a factor of 3', 'E increases by a factor of √3', 'E stays unchanged'],
      correctIndex: 0,
      explanation: 'Since E = ½kA², tripling the amplitude scales stored mechanical energy by 3² = 9.',
    },
    keywords: ['SHM energy', 'potential energy', 'kinetic energy', 'turning points', '18.5'],
  },
  {
    id: 'shm-spring-mass-systems',
    chapterId: 'oscillations',
    order: 6,
    sectionNumber: '18.6',
    title: 'Spring-mass systems',
    shortDescription:
      'Combinations of springs in parallel, in series, or connected to two masses reduce to a single effective spring constant k_eff and effective mass.',
    conceptIntro:
      'Practical mechanical suspensions and atomic lattices rarely consist of a single spring and brick—multiple elastic couplings add in series or parallel, and reduced mass handles two oscillating bodies simultaneously.',
    physicalInterpretation:
      'Springs in parallel share the same stretch $x$ and add their forces ($k_{\\text{eff}} = k_1 + k_2$), becoming stiffer. Springs in series share the same tension $F$ and add their stretches ($1/k_{\\text{eff}} = 1/k_1 + 1/k_2$), becoming softer.',
    mathematicalFormulation: {
      summary:
        'Combining stiffnesses or two coupled masses always produces an effective SHM oscillator with $\\omega = \\sqrt{k_{\\text{eff}}/\\mu}$.',
      equations: [
        {
          label: 'Parallel & Series Effective Stiffness',
          latex: '\\begin{aligned} k_{\\parallel} &= k_1 + k_2 \\\\ \\frac{1}{k_{\\text{series}}} &= \\frac{1}{k_1} + \\frac{1}{k_2} = \\frac{k_1 + k_2}{k_1 k_2} \\end{aligned}',
          context: 'Note also a block sandwiched between two wall springs acts in parallel (both resist motion)!',
        },
        {
          label: 'Single vs. Two-Mass Reduced System',
          latex: '\\begin{aligned} T &= 2\\pi\\sqrt{\\frac{m}{k_{\\text{eff}}}} \\\\ \\mu &= \\frac{m_1 m_2}{m_1 + m_2} \\;(\\text{free diatomic pair}) \\end{aligned}',
          context: 'Two masses m₁, m₂ linked by one spring vibrate relative to their CM with reduced mass μ.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Comparing parallel springs (side-by-side or straddling a mass) against end-to-end series springs makes it immediately clear why $k_{\\parallel} > k_i$ while $k_{\\text{series}} < \\min(k_1, k_2)$.',
      diagram: {
        kind: 'shm-spring-mass',
        caption: 'Parallel springs sum forces (k_eff = k₁ + k₂), whereas series springs sum extensions (k_eff⁻¹ = k₁⁻¹ + k₂⁻¹).',
      },
    },
    workedExample: {
      title: 'Period of Identical Springs in Series vs. Parallel',
      problem:
        'A mass $m = 2.0\\text{ kg}$ hangs from two identical springs each of constant $k = 50\\text{ N/m}$. Compare the angular frequency $\\omega_{\\parallel}$ (parallel) with $\\omega_{\\text{series}}$ (series).',
      given: ['m = 2.0\\text{ kg}', 'k_1 = k_2 = 50\\text{ N/m}'],
      steps: [
        {
          explanation: 'Compute $k_{\\text{eff}}$ for parallel and series arrangements.',
          math: 'k_{\\parallel} = 50 + 50 = 100\\text{ N/m}, \\qquad k_{\\text{series}} = \\frac{50\\cdot 50}{50 + 50} = 25\\text{ N/m}',
        },
        {
          explanation: 'Evaluate $\\omega = \\sqrt{k_{\\text{eff}}/m}$ for both configurations.',
          math: '\\omega_{\\parallel} = \\sqrt{\\frac{100}{2.0}} = 7.07\\text{ rad/s}, \\qquad \\omega_{\\text{series}} = \\sqrt{\\frac{25}{2.0}} = 3.54\\text{ rad/s}',
        },
      ],
      answer: '$\\omega_{\\parallel} = 7.07\\text{ rad/s}$ is exactly twice $\\omega_{\\text{series}} = 3.54\\text{ rad/s}$.',
    },
    simulationId: 'shm-springs-vertical',
    checkYourUnderstanding: {
      prompt: 'A block of mass m sits on a frictionless table attached to wall-mounted spring k₁ on its left and wall-mounted spring k₂ on its right. What is k_eff for small horizontal displacements?',
      options: ['k₁ + k₂', 'k₁k₂/(k₁ + k₂)', '|k₁ − k₂|', '√(k₁k₂)'],
      correctIndex: 0,
      explanation: 'When displaced by x, one spring stretches by x and the other compresses by x—both push back in the same direction, yielding F = −(k₁ + k₂)x.',
    },
    keywords: ['spring-mass system', 'series springs', 'parallel springs', 'effective spring constant', '18.6'],
  },
  {
    id: 'shm-vertical-spring-oscillations',
    chapterId: 'oscillations',
    order: 7,
    sectionNumber: '18.7',
    title: 'Vertical spring oscillations',
    shortDescription:
      'Gravity shifts the equilibrium stretch downward by Δy_eq = mg/k without changing the oscillation frequency ω = √(k/m).',
    conceptIntro:
      'Hanging a mass vertically introduces a constant downward gravitational force $mg$ alongside Hooke’s law—yet surprisingly, the stopwatch period matches a horizontal setup with the exact same spring and mass.',
    physicalInterpretation:
      'Because gravity is spatially uniform, adding $-mg$ shifts the minimum of the combined potential energy $U_{\\text{tot}}(y) = \\tfrac{1}{2}ky^2 - mgy$ to $y_{\\text{eq}} = mg/k$ while leaving its curvature $d^2 U_{\\text{tot}}/dy^2 = k$ untouched.',
    mathematicalFormulation: {
      summary:
        'Defining displacement $y\' = y - y_{\\text{eq}}$ about the static hang position eliminates gravity from both Newton’s second law and the quadratic energy well.',
      equations: [
        {
          label: 'Static Extension & Shifted Equation of Motion',
          latex: '\\begin{aligned} y_{\\text{eq}} &= \\frac{mg}{k} \\\\ m\\ddot{y}\' &= mg - k(y_{\\text{eq}} + y\') = -ky\' \\end{aligned}',
          context: 'Oscillation frequency ω = √(k/m) is completely independent of g.',
        },
        {
          label: 'Combined Gravitational + Elastic Potential',
          latex: '\\begin{aligned} U_{\\text{tot}}(y\') &= \\frac{1}{2}k(y_{\\text{eq}} + y\')^2 - mgy\' \\\\ &= \\frac{1}{2}ky\'^2 + \\text{const} \\end{aligned}',
          context: 'Measuring potential from equilibrium restores the pure ½ky\'² parabola.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Side-by-side comparison shows the unstretched spring length $L_0$, the loaded static equilibrium shifted down by $\\Delta y_{\\text{eq}} = mg/k$, and symmetric $\\pm A$ oscillations centered on $y_{\\text{eq}}$.',
      diagram: {
        kind: 'shm-vertical-spring',
        caption: 'Vertical spring: static hang shifts center downward by Δy_eq = mg/k, leaving ω = √(k/m) unaltered.',
      },
    },
    workedExample: {
      title: 'Drop from Natural Spring Length',
      problem:
        'A $1.5\\text{ kg}$ mass is attached to an unstretched vertical spring of constant $k = 60\\text{ N/m}$ and released from rest ($y = 0$). Find the maximum downward stretch and oscillation frequency.',
      given: ['m = 1.5\\text{ kg}', 'k = 60\\text{ N/m}', 'g = 9.80\\text{ m/s}^2'],
      steps: [
        {
          explanation: 'Locate the static equilibrium extension $y_{\\text{eq}} = mg/k$. Since release is from $y = 0$ at rest, the amplitude equals $A = y_{\\text{eq}}$.',
          math: 'y_{\\text{eq}} = \\frac{(1.5)(9.80)}{60} = 0.245\\text{ m} = A',
        },
        {
          explanation: 'Maximum stretch is $y_{\\max} = y_{\\text{eq}} + A = 2y_{\\text{eq}}$, and $f = \\frac{1}{2\\pi}\\sqrt{k/m}$.',
          math: 'y_{\\max} = 0.490\\text{ m}, \\qquad f = \\frac{1}{2\\pi}\\sqrt{\\frac{60}{1.5}} = 1.01\\text{ Hz}',
        },
      ],
      answer: 'Maximum stretch is $0.490\\text{ m}$ below natural length, oscillating at $f = 1.01\\text{ Hz}$.',
    },
    simulationId: 'shm-springs-vertical',
    checkYourUnderstanding: {
      prompt: 'An astronaut brings a vertical spring-mass oscillator from Earth (g = 9.8 m/s²) to the Moon (g = 1.6 m/s²). How do its equilibrium extension Δy_eq and period T change?',
      options: [
        'Δy_eq decreases; T stays identical',
        'Both Δy_eq and T increase',
        'Both Δy_eq and T decrease',
        'Δy_eq stays identical; T increases',
      ],
      correctIndex: 0,
      explanation: 'Static stretch Δy_eq = mg/k shrinks with lunar gravity, whereas T = 2π√(m/k) does not depend on g at all.',
    },
    keywords: ['vertical spring', 'static extension', 'equilibrium shift', 'gravity', '18.7'],
  },
  {
    id: 'shm-simple-pendulum',
    chapterId: 'oscillations',
    order: 8,
    sectionNumber: '18.8',
    title: 'Simple pendulum',
    shortDescription:
      'For small angular amplitudes θ₀ ≪ 1 rad, a point bob on a massless rod of length L executes SHM with T = 2π√(L/g), independent of bob mass.',
    conceptIntro:
      'Galileo famously noticed while watching cathedral chandeliers that small swings take practically the same duration regardless of amplitude or hanging weight—launching precision timekeeping.',
    physicalInterpretation:
      'Gravity supplies a tangential restoring torque $\\tau = -mgL\\sin\\theta$. Only when $\\sin\\theta \\approx \\theta$ is the torque linear in angle; at large angles $\\sin\\theta < \\theta$ softens the restoring force slightly, lengthening the period.',
    mathematicalFormulation: {
      summary:
        'Applying rotational Newton’s second law $I\\ddot{\\theta} = \\tau$ with $I = mL^2$ cancels mass $m$ completely from the equation of motion.',
      equations: [
        {
          label: 'Exact Equation & Small-Angle SHM Limit',
          latex: '\\begin{aligned} \\ddot{\\theta} + \\frac{g}{L}\\sin\\theta &= 0 \\\\ \\xrightarrow{\\theta \\ll 1} \\quad \\ddot{\\theta} + \\frac{g}{L}\\theta &= 0 \\end{aligned}',
          context: 'Small-angle angular frequency is ω = √(g/L) and period T₀ = 2π√(L/g).',
        },
        {
          label: 'Large-Angle Anharmonic Correction',
          latex: 'T(\\theta_0) \\approx T_0\\left(1 + \\frac{1}{16}\\theta_0^2 + \\frac{11}{3072}\\theta_0^4 + \\cdots\\right)',
          context: 'At θ₀ = 30° (0.524 rad), the period increases by about 1.7% over T₀.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Resolving weight $mg$ along the radial string ($mg\\cos\\theta$, balanced by tension) and tangential arc ($-mg\\sin\\theta$) isolates the small-angle restoring component.',
      diagram: {
        kind: 'shm-simple-pendulum',
        caption: 'Simple pendulum forces: radial tension cancels mg cos θ while −mg sin θ drives angular oscillation.',
      },
    },
    workedExample: {
      title: 'Seconds Pendulum Length on Earth',
      problem:
        'A “seconds pendulum” requires $1.00\\text{ s}$ for each single swing from one side to the other (full period $T = 2.00\\text{ s}$). Calculate its length $L$ where $g = 9.81\\text{ m/s}^2$.',
      given: ['T = 2.00\\text{ s}', 'g = 9.81\\text{ m/s}^2'],
      steps: [
        {
          explanation: 'Invert $T = 2\\pi\\sqrt{L/g}$ to express length $L$ explicitly.',
          math: 'L = \\frac{g T^2}{4\\pi^2}',
        },
        {
          explanation: 'Insert $T = 2.00\\text{ s}$ and $g = 9.81\\text{ m/s}^2$.',
          math: 'L = \\frac{(9.81)(4.00)}{4\\pi^2} = \\frac{9.81}{\\pi^2} \\approx 0.994\\text{ m}',
        },
      ],
      answer: '$L \\approx 0.994\\text{ m}$ (nearly 1 meter—historically considered as a standard unit of length).',
    },
    simulationId: 'shm-pendulums-coords',
    checkYourUnderstanding: {
      prompt: 'A brass sphere and a wooden sphere of equal radius (same center-to-pivot length L) swing through 5° arcs. Ignoring air drag, how do their periods compare?',
      options: [
        'They have identical periods',
        'The heavier brass bob has a shorter period',
        'The heavier brass bob has a longer period',
        'The period scales as √m',
      ],
      correctIndex: 0,
      explanation: 'Gravitational torque (∝ m) and rotational inertia (I = mL²) both scale with m, so mass cancels cleanly from T = 2π√(L/g).',
    },
    keywords: ['simple pendulum', 'small-angle approximation', 'large-angle correction', 'isochronism', '18.8'],
  },
  {
    id: 'shm-physical-pendulum',
    chapterId: 'oscillations',
    order: 9,
    sectionNumber: '18.9',
    title: 'Physical pendulum',
    shortDescription:
      'Any extended rigid body pivoted at distance d from its center of mass oscillates for small angles with T = 2π√(I / mgd) and equivalent simple length L_eq = I/(md).',
    conceptIntro:
      'Real pendulums—metronome bars, swinging legs, bell clappers—distribute mass over finite volume rather than concentrating it at a point, requiring the full rotational inertia $I$ about the pivot.',
    physicalInterpretation:
      'Using the parallel-axis theorem $I = I_{\\text{cm}} + md^2$ reveals a remarkable trade-off: placing the pivot right at the CM ($d \\to 0$) removes gravitational torque ($T \\to \\infty$), while pivoting very far away increases inertia faster than torque ($T \\to \\infty$). A unique minimum period occurs at $d = k_g = \\sqrt{I_{\\text{cm}}/m}$.',
    mathematicalFormulation: {
      summary:
        'Torques act as if total mass $m$ sits at the CM distance $d$ from pivot $O$, while inertia equals $I = I_{\\text{cm}} + md^2$.',
      equations: [
        {
          label: 'Physical Pendulum Period & Equivalent Length',
          latex: '\\begin{aligned} T &= 2\\pi\\sqrt{\\frac{I}{mgd}} = 2\\pi\\sqrt{\\frac{I_{\\text{cm}} + md^2}{mgd}} \\\\ L_{\\text{eq}} &= \\frac{I}{md} = d + \\frac{k_g^2}{d} \\end{aligned}',
          context: 'Here k_g = √(I_cm/m) is the centroidal radius of gyration.',
        },
        {
          label: 'Minimum Period & Center of Oscillation',
          latex: '\\begin{aligned} \\frac{dT}{dd} &= 0 \\implies d_{\\min} = k_g \\\\ T_{\\min} &= 2\\pi\\sqrt{\\frac{2k_g}{g}} \\end{aligned}',
          context: 'Two conjugate pivots d₁ and d₂ with d₁d₂ = k_g² yield identical periods (Kater’s principle).',
        },
      ],
    },
    visualExplanation: {
      description:
        'Plotting $T(d)$ versus pivot offset $d$ illustrates the U-shaped curve: period diverges as $d \\to 0$ and $d \\to \\infty$, dipping to its global minimum exactly when $d = k_g$.',
      diagram: {
        kind: 'shm-physical-pendulum',
        caption: 'Physical pendulum of inertia I = I_cm + md² pivoted at O, with minimum period at pivot offset d = k_g.',
      },
    },
    workedExample: {
      title: 'Uniform Rod Pivoted at One End',
      problem:
        'A uniform rigid meter stick of length $L = 1.20\\text{ m}$ swings with small amplitude about a frictionless horizontal pin at one end ($d = L/2$). Find its equivalent simple length $L_{\\text{eq}}$ and period $T$.',
      given: ['L = 1.20\\text{ m}', 'd = L/2 = 0.60\\text{ m}', 'I = \\frac{1}{3}mL^2', 'g = 9.81\\text{ m/s}^2'],
      steps: [
        {
          explanation: 'Compute $L_{\\text{eq}} = I/(md)$.',
          math: 'L_{\\text{eq}} = \\frac{\\tfrac{1}{3}mL^2}{m(L/2)} = \\frac{2}{3}L = 0.800\\text{ m}',
        },
        {
          explanation: 'Insert $L_{\\text{eq}}$ into $T = 2\\pi\\sqrt{L_{\\text{eq}}/g}$.',
          math: 'T = 2\\pi\\sqrt{\\frac{0.800}{9.81}} = 1.79\\text{ s}',
        },
      ],
      answer: 'A rod pivoted at one end matches a simple pendulum of length $\\tfrac{2}{3}L = 0.800\\text{ m}$ with $T = 1.79\\text{ s}$.',
    },
    simulationId: 'shm-pendulums-coords',
    checkYourUnderstanding: {
      prompt: 'For a rigid body with centroidal radius of gyration k_g = √(I_cm/m), at which pivot distance d from the center of mass is its small-angle period shortest?',
      options: ['d = k_g', 'd = 0 (at CM)', 'd = 2 k_g', 'd → ∞'],
      correctIndex: 0,
      explanation: 'Minimizing L_eq = d + k_g²/d gives 1 − k_g²/d² = 0, so the shortest period occurs when d = k_g.',
    },
    keywords: ['physical pendulum', 'radius of gyration', 'equivalent length', 'parallel-axis theorem', '18.9'],
  },
  {
    id: 'shm-torsional-pendulum',
    chapterId: 'oscillations',
    order: 10,
    sectionNumber: '18.10',
    title: 'Torsional pendulum',
    shortDescription:
      'An elastic suspension fiber exerts a restoring twist torque τ = −κθ, producing exact SHM at all elastic angles with T = 2π√(I / κ).',
    conceptIntro:
      'Cavendish used a torsional pendulum in 1798 to weigh Earth because elastic wire twist obeys Hooke’s rotational law cleanly across sizable angles without relying on gravity to restore equilibrium.',
    physicalInterpretation:
      'Unlike the simple pendulum (which requires $\\sin\\theta \\approx \\theta$), a linearly elastic torsion wire preserves strict linearity $\\tau = -\\kappa\\theta$ up to substantial twist angles, making it naturally isochronous even for wide swings.',
    mathematicalFormulation: {
      summary:
        'Rotational inertia $I$ replaces mass $m$ and torsional constant $\\kappa = GJ/L$ replaces linear spring constant $k$.',
      equations: [
        {
          label: 'Torsional Equation of Motion & Period',
          latex: '\\begin{aligned} I\\ddot{\\theta} &= -\\kappa\\theta \\implies \\omega = \\sqrt{\\frac{\\kappa}{I}} \\\\ T &= 2\\pi\\sqrt{\\frac{I}{\\kappa}} \\end{aligned}',
          context: 'Here κ (in N·m/rad) depends on wire shear modulus G, radius r, and length L: κ = πGr⁴/(2L).',
        },
        {
          label: 'Torsional Energy Balance',
          latex: 'E = \\frac{1}{2}I\\dot{\\theta}^2 + \\frac{1}{2}\\kappa\\theta^2 = \\frac{1}{2}\\kappa\\theta_0^2',
          context: 'Period is strictly independent of amplitude θ₀ throughout the linear elastic regime.',
        },
      ],
    },
    visualExplanation: {
      description:
        'A horizontal disk suspended by a thin vertical wire twists back and forth through angle $\\pm\\theta_0$ as elastic shear strain in the fiber stores and releases $\\tfrac{1}{2}\\kappa\\theta^2$.',
      diagram: {
        kind: 'shm-torsional-pendulum',
        caption: 'Torsional pendulum: twisted suspension fiber applies τ = −κθ to disk of inertia I, giving T = 2π√(I/κ).',
      },
    },
    workedExample: {
      title: 'Measuring Unknown Moment of Inertia via Torsion',
      problem:
        'A symmetric rotor suspended on a wire of torsion constant $\\kappa = 0.250\\text{ N}\\cdot\\text{m/rad}$ oscillates with period $T = 1.57\\text{ s}$ ($\\pi/2\\text{ s}$). Find the rotor’s moment of inertia $I$.',
      given: ['\\kappa = 0.250\\text{ N}\\cdot\\text{m/rad}', 'T = \\pi/2\\text{ s} \\implies \\omega = 4.00\\text{ rad/s}'],
      steps: [
        {
          explanation: 'Use $\\omega = 2\\pi/T = \\sqrt{\\kappa/I}$ and solve for $I$.',
          math: 'I = \\frac{\\kappa}{\\omega^2} = \\frac{\\kappa T^2}{4\\pi^2}',
        },
        {
          explanation: 'Substitute $\\omega = 4.00\\text{ rad/s}$ and $\\kappa = 0.250\\text{ N}\\cdot\\text{m/rad}$.',
          math: 'I = \\frac{0.250}{16.0} = 1.56\\times 10^{-2}\\text{ kg}\\cdot\\text{m}^2',
        },
      ],
      answer: '$I = 0.0156\\text{ kg}\\cdot\\text{m}^2$.',
    },
    simulationId: 'shm-pendulums-coords',
    checkYourUnderstanding: {
      prompt: 'Unlike a simple pendulum at large angles, why does an ideal torsional pendulum keep the same period at θ₀ = 5° and θ₀ = 45°?',
      options: [
        'Because restoring torque τ = −κθ stays strictly linear in θ (no sin θ nonlinearity)',
        'Because gravity cancels at large angles',
        'Because I increases proportionally with θ₀',
        'Because κ vanishes at θ = 0',
      ],
      correctIndex: 0,
      explanation: 'Wire twist remains proportional to θ across wide elastic angles, so θ̈ + (κ/I)θ = 0 holds without a small-angle approximation.',
    },
    keywords: ['torsional pendulum', 'torsion constant', 'shear modulus', 'rotational SHM', '18.10'],
  },
  {
    id: 'shm-coordinate-systems',
    chapterId: 'oscillations',
    order: 11,
    sectionNumber: '18.11',
    title: 'SHM in different coordinate systems',
    shortDescription:
      'Whether parameterized by Cartesian displacement x, arc length s, angle θ, or complex rotating phasor z = Ae^{i(ωt+φ)}, SHM obeys the same coordinate-invariant equation q̈ + ω²q = 0.',
    conceptIntro:
      'Choosing natural generalized coordinates turns curved tracks, rotating links, and 2D isotropic harmonic traps into transparent harmonic equations without losing sight of geometric unity.',
    physicalInterpretation:
      'A bead sliding inside a circular bowl oscillates in arc length $s = R\\theta$; a shadow on a screen tracks Cartesian $x = R\\cos\\theta$; and complex/polar coordinates turn differentiation $\\frac{d}{dt}$ into a simple $90^\\circ$ rotation by factor $i\\omega$.',
    mathematicalFormulation: {
      summary:
        'Any generalized coordinate $q$ whose Lagrangian or effective potential is quadratic near equilibrium obeys identical harmonic kinematics.',
      equations: [
        {
          label: 'Generalized Coordinate & Arc-Length Equivalence',
          latex: '\\ddot{q} + \\omega^2 q = 0 \\quad (q \\in \\{x,\\, y,\\, s = R\\theta,\\, \\theta\\})',
          context: 'In a circular trough of radius R, tangential gravity g sin(s/R) yields ω = √(g/R).',
        },
        {
          label: 'Complex Phasor & Polar Projection',
          latex: '\\begin{aligned} z(t) &= A e^{i(\\omega t + \\phi)} \\\\ x(t) &= \\operatorname{Re}(z) = A\\cos(\\omega t + \\phi) \\\\ y(t) &= \\operatorname{Im}(z) = A\\sin(\\omega t + \\phi) \\end{aligned}',
          context: '2D isotropic harmonic potential U(r) = ½kr² decomposes into independent x and y SHMs, tracing an ellipse in polar (r, θ).',
        },
      ],
    },
    visualExplanation: {
      description:
        'Mapping Cartesian $x(t)$, curved arc $s(t) = R\\theta(t)$, and polar/complex phasor $z(t) = Ae^{i(\\omega t + \\phi)}$ side by side highlights that they are different geometric views of one equation.',
      diagram: {
        kind: 'shm-coordinate-systems',
        caption: 'Generalized SHM coordinates: Cartesian x, curved track arc s = Rθ, and complex phasor z = A e^{i(ωt+φ)}.',
      },
    },
    workedExample: {
      title: 'Bead Oscillating in a Smooth Parabolic vs. Circular Bowl',
      problem:
        'A small bead of mass $m$ slides frictionlessly near the bottom of a vertical circular hoop of radius $R = 0.490\\text{ m}$ ($s = R\\theta$). Find its small-oscillation angular frequency $\\omega$ in generalized coordinate $s$.',
      given: ['R = 0.490\\text{ m}', 'g = 9.80\\text{ m/s}^2', 's = R\\theta'],
      steps: [
        {
          explanation: 'Tangential restoring force along the circular arc is $F_s = -mg\\sin(s/R) \\approx -(mg/R)s$.',
          math: 'm\\ddot{s} + \\frac{mg}{R}s = 0 \\implies \\ddot{s} + \\frac{g}{R}s = 0',
        },
        {
          explanation: 'Evaluate $\\omega = \\sqrt{g/R}$.',
          math: '\\omega = \\sqrt{\\frac{9.80}{0.490}} = \\sqrt{20.0} \\approx 4.47\\text{ rad/s}',
        },
      ],
      answer: '$\\omega = 4.47\\text{ rad/s}$ ($T = 1.40\\text{ s}$), identical to a simple pendulum of length $R$.',
    },
    simulationId: 'shm-pendulums-coords',
    checkYourUnderstanding: {
      prompt: 'When representing SHM as the real part of a complex phasor z(t) = A e^{i(ωt + φ)}, what geometric operation corresponds to taking the time derivative dz/dt = v_complex?',
      options: [
        'Multiplying length by ω and rotating counterclockwise by +90° (factor iω)',
        'Dividing length by ω and rotating by −90°',
        'Reflecting z across the real axis',
        'Scaling length by ω² without rotation',
      ],
      correctIndex: 0,
      explanation: 'Differentiating e^{i(ωt+φ)} brings down iω = ω e^{iπ/2}, scaling magnitude by ω and advancing phase by +90°.',
    },
    keywords: ['generalized coordinates', 'complex phasor', 'polar coordinates', 'arc length', '18.11'],
  },
  {
    id: 'shm-superposition-oscillations',
    chapterId: 'oscillations',
    order: 12,
    sectionNumber: '18.12',
    title: 'Superposition of oscillations',
    shortDescription:
      'Because d²x/dt² + ω²x = 0 is linear, oscillations add directly: collinear SHMs produce phasor interference or beats, while perpendicular SHMs trace 2D Lissajous curves.',
    conceptIntro:
      'Linearity is the gateway from single oscillators to acoustics, optics, and Fourier analysis—combining just two pure sinusoids generates everything from constructive silence-breaking beats to intricate figure-eight Lissajous patterns.',
    physicalInterpretation:
      'When two collinear vibrations share the same frequency ($\\omega_1 = \\omega_2$), their phasors add like 2D vectors to form one SHM of amplitude $\\sqrt{A_1^2 + A_2^2 + 2A_1 A_2\\cos\\delta}$. When frequencies differ slightly, the relative phase drifts continuously, creating amplitude-modulated beats at $f_{\\text{beat}} = |f_1 - f_2|$.',
    mathematicalFormulation: {
      summary:
        'Collinear addition combines $x_1(t) + x_2(t)$ on one axis; perpendicular addition plots $(x(t), y(t))$ in the 2D plane.',
      equations: [
        {
          label: 'Collinear Equal-Frequency Phasor Sum',
          latex: '\\begin{aligned} A_{\\text{res}} &= \\sqrt{A_1^2 + A_2^2 + 2A_1 A_2\\cos\\delta} \\\\ \\tan\\phi_{\\text{res}} &= \\frac{A_2\\sin\\delta}{A_1 + A_2\\cos\\delta} \\end{aligned}',
          context: 'Constructive interference at δ = 0° (A₁ + A₂); destructive at δ = 180° (|A₁ − A₂|).',
        },
        {
          label: 'Beats & Perpendicular Lissajous Curve',
          latex: '\\begin{aligned} f_{\\text{beat}} &= |f_1 - f_2| \\\\ x &= A_x\\cos(\\omega_x t + \\delta), \\quad y = A_y\\cos(\\omega_y t) \\end{aligned}',
          context: 'Closed Lissajous loops appear whenever ω_y / ω_x is a rational fraction p/q.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Left: two nearby collinear frequencies produce a slowly pulsing beat envelope. Right: orthogonal oscillations with integer frequency ratios such as $2:1$ trace closed Lissajous figures.',
      diagram: {
        kind: 'shm-superposition',
        caption: 'Collinear beats f_beat = |f₁ − f₂| alongside a closed 2D Lissajous curve formed by perpendicular SHMs.',
      },
    },
    workedExample: {
      title: 'Phasor Resultant & Beat Frequency',
      problem:
        'Two collinear SHMs have amplitudes $A_1 = 3.0\\text{ cm}$ and $A_2 = 4.0\\text{ cm}$ with phase difference $\\delta = 90^\\circ$ at equal frequency $\\omega = 10\\text{ rad/s}$. Find the resultant amplitude $A_{\\text{res}}$, and then find the beat frequency if $f_2$ shifts from $5.0\\text{ Hz}$ to $5.4\\text{ Hz}$.',
      given: ['A_1 = 3.0\\text{ cm}', 'A_2 = 4.0\\text{ cm}', '\\delta = 90^\\circ', 'f_1 = 5.0\\text{ Hz},\\; f_2 = 5.4\\text{ Hz}'],
      steps: [
        {
          explanation: 'Use the law of cosines for equal-frequency phasor addition ($\\cos 90^\\circ = 0$).',
          math: 'A_{\\text{res}} = \\sqrt{3.0^2 + 4.0^2 + 2(3.0)(4.0)\\cos 90^\\circ} = 5.0\\text{ cm}',
        },
        {
          explanation: 'For slightly detuned frequencies, compute the beat modulation rate.',
          math: 'f_{\\text{beat}} = |f_2 - f_1| = |5.4 - 5.0| = 0.40\\text{ Hz}',
        },
      ],
      answer: 'Resultant amplitude $A_{\\text{res}} = 5.0\\text{ cm}$; beat frequency $f_{\\text{beat}} = 0.40\\text{ Hz}$ ($T_{\\text{beat}} = 2.5\\text{ s}$).',
    },
    simulationId: 'shm-superposition-lissajous',
    checkYourUnderstanding: {
      prompt: 'Two perpendicular oscillators of equal amplitude A_x = A_y = A and equal frequency ω_x = ω_y = ω have relative phase δ = 90°. What path does (x(t), y(t)) trace?',
      options: [
        'A circle of radius A',
        'A diagonal straight line y = x',
        'A figure-eight curve',
        'A parabola opening upward',
      ],
      correctIndex: 0,
      explanation: 'With x = A cos(ωt + π/2) = −A sin(ωt) and y = A cos(ωt), x² + y² = A² traces an exact circle.',
    },
    keywords: ['superposition', 'beats', 'phasor addition', 'Lissajous figure', '18.12'],
  },
];
