import type { TopicItem } from '../../../../types/physics';

export const OSCILLATING_COUPLED_TOPICS: TopicItem[] = [
  {
    id: 'ocm-parametric-oscillations',
    chapterId: 'oscillating-coupled-mechanics',
    order: 1,
    sectionNumber: '37.1',
    title: 'Parametric oscillations',
    shortDescription:
      'Modulate an oscillator parameter—such as pendulum length or spring stiffness—periodically in time rather than applying an additive external force.',
    conceptIntro:
      'In ordinary forced resonance, an external force f(t) appears on the right-hand side of ẍ + ω₀²x = f(t)/m, growing linearly from rest even if x(0)=ẋ(0)=0. In parametric oscillation, a system parameter itself varies in time—ẍ + ω(t)²x = 0—multiplying the state variable x so the origin x=0 remains an equilibrium that can abruptly turn unstable.',
    physicalInterpretation:
      'Think of pumping a playground swing by standing and squatting twice per swing cycle: raising your center of mass near the bottom (peak speed) does positive work against centrifugal tension, while lowering it near the turnaround costs far less energy. Net work is positive only if initial swing amplitude is nonzero.',
    mathematicalFormulation: {
      summary:
        'Replacing a constant natural frequency ω₀ with a time-periodic modulation yields a linear homogeneous Hill differential equation:',
      equations: [
        {
          label: 'Hill Parametric Oscillator Equation',
          latex: '\\ddot{x} + 2\\zeta\\omega_0\\dot{x} + \\omega_0^2\\bigl(1 + h\\cos\\Omega t\\bigr)x = 0',
          context: 'Modulation depth h multiplies x(t) directly rather than entering as an additive forcing term.',
        },
        {
          label: 'Pumped Pendulum Effective Frequency',
          latex: '\\ddot{\\theta} + \\frac{g + \\ddot{z}_p(t)}{L}\\theta = 0',
          context: 'Vertical pivot acceleration z̈_p(t) = −a₀Ω² cos(Ωt) modulates the restoring gravity term g_eff(t)/L.',
        },
      ],
    },
    visualExplanation: {
      description:
        'A vertically driven pendulum pivot pumps energy twice per natural cycle by modulating effective gravity g_eff(t).',
      diagram: {
        kind: 'ocm-parametric-oscillations',
        caption: 'Parametric excitation: modulating stiffness/length at frequency Ω ≈ 2ω₀ amplifies small perturbations exponentially.',
      },
    },
    workedExample: {
      title: 'Swing pumping frequency and modulation depth',
      problem:
        'A rigid pendulum of length L = 1.60 m (g = 9.81 m/s²) has its pivot oscillated vertically with z_p(t) = A cos(Ωt) where A = 0.08 m. Find the principal parametric drive frequency Ω and dimensionless modulation depth h.',
      given: ['L = 1.60 m', 'A = 0.08 m', 'g = 9.81 m/s²'],
      steps: [
        {
          explanation: 'Compute the unmodulated natural frequency ω₀ and set principal drive Ω = 2ω₀:',
          math: '\\omega_0 = \\sqrt{\\frac{g}{L}} = \\sqrt{\\frac{9.81}{1.60}} = 2.476\\text{ rad/s} \\implies \\Omega = 2\\omega_0 = 4.952\\text{ rad/s}',
        },
        {
          explanation: 'Substitute z̈_p = −AΩ² cos(Ωt) into ω₀²(1 − (AΩ²/g) cos Ωt) and use Ω² = 4g/L:',
          math: 'h = \\frac{A\\Omega^2}{g} = \\frac{4A}{L} = \\frac{4(0.08)}{1.60} = 0.20',
        },
      ],
      answer: 'Ω = 4.95 rad/s (twice ω₀) with modulation depth h = 0.20 (20% stiffness swing).',
    },
    simulationId: 'ocm-mathieu-parametric',
    checkYourUnderstanding: {
      prompt: 'How does parametric excitation differ fundamentally from ordinary additive forced resonance when x(0) = 0 and ẋ(0) = 0?',
      options: [
        'x(t) ≡ 0 remains an exact equilibrium under parametric excitation, whereas additive forcing immediately drives nonzero motion',
        'Parametric excitation only operates at Ω = ω₀ and never at 2ω₀',
        'Parametric oscillators cannot exchange energy with a vertically vibrating pivot',
        'Additive forcing causes exponential growth e^{σt} even in damped linear systems',
      ],
      correctIndex: 0,
      explanation: 'Because the parametric term is proportional to x(t), a perfectly stationary oscillator stays at zero; instability amplifies arbitrarily small perturbations.',
    },
    keywords: ['parametric oscillations', 'Hill equation', 'swing pumping', 'time-periodic stiffness', '37.1'],
  },
  {
    id: 'ocm-mathieu-equation',
    chapterId: 'oscillating-coupled-mechanics',
    order: 2,
    sectionNumber: '37.2',
    title: 'Mathieu equation',
    shortDescription:
      'Reduce single-harmonic parametric modulation to the canonical Mathieu equation and classify bounded vs. unbounded solutions via Floquet multipliers.',
    conceptIntro:
      'When parametric modulation contains a single cosine harmonic, rescaling dimensionless time τ = Ωt/2 reduces the dynamics to Mathieu’s canonical equation: x″ + (δ + ε cos 2τ)x = 0. Here δ = (2ω₀/Ω)² measures frequency-squared ratio while ε = hδ measures modulation strength.',
    physicalInterpretation:
      'Floquet’s theorem proves that advancing the state (x, x′) across one drive period T = π produces a constant linear 2×2 monodromy matrix Φ(T) whose eigenvalues μ₁, μ₂ satisfy μ₁μ₂ = 1 (undamped) or e^{−2πζ} (damped). Whenever the trace |Tr Φ(T)| > 1 + det Φ(T), one multiplier leaves the unit circle and solutions grow exponentially.',
    mathematicalFormulation: {
      summary:
        'Canonical dimensionless Mathieu equation and Floquet monodromy trace criterion across one period T = π:',
      equations: [
        {
          label: 'Canonical Mathieu Form',
          latex: '\\frac{d^2 x}{d\\tau^2} + \\bigl(\\delta + \\varepsilon \\cos 2\\tau\\bigr)x = 0, \\quad \\tau = \\frac{\\Omega t}{2}',
          context: 'Rescaling puts the principal parametric resonance right at δ = (2ω₀/Ω)² = 1.',
        },
        {
          label: 'Floquet Monodromy & Stability Index',
          latex: '\\mathbf{x}(\\tau + \\pi) = \\Phi(\\pi)\\mathbf{x}(\\tau), \\quad \\mu^2 - \\Delta\\,\\mu + 1 = 0, \\quad \\Delta = \\operatorname{Tr}\\Phi(\\pi)',
          context: 'For undamped Mathieu (det Φ = 1), solutions stay bounded if |Δ| < 2 and grow as e^{σ τ} when |Δ| > 2.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Ince–Strutt stability chart in the (δ, ε) parameter plane highlighting wedge-shaped instability tongues rooted at δ = n².',
      diagram: {
        kind: 'ocm-mathieu-equation',
        caption: 'Ince–Strutt diagram: shaded Mathieu instability tongues emanate from δ = 1, 4, 9 as ε increases.',
      },
    },
    workedExample: {
      title: 'Converting physical pendulum parameters into (δ, ε) coordinates',
      problem:
        'A parametrically excited torsion wire has natural frequency ω₀ = 10 rad/s and undergoes 12% stiffness modulation k(t) = k₀(1 + 0.12 cos Ωt) driven at Ω = 20.5 rad/s. Find (δ, ε) and check whether it lies inside the first undamped tongue δ = 1 ± ε/2.',
      given: ['ω₀ = 10 rad/s', 'Ω = 20.5 rad/s', 'h = 0.12'],
      steps: [
        {
          explanation: 'Evaluate the dimensionless frequency parameter δ = (2ω₀/Ω)²:',
          math: '\\delta = \\left(\\frac{20}{20.5}\\right)^2 = (0.9756)^2 = 0.9518',
        },
        {
          explanation: 'Evaluate ε = hδ and compare δ against the first-order tongue interval [1 − ε/2, 1 + ε/2]:',
          math: '\\varepsilon = 0.12(0.9518) = 0.1142 \\implies 1 - \\frac{\\varepsilon}{2} = 0.9429 < 0.9518 < 1.0571',
        },
      ],
      answer: '(δ, ε) = (0.952, 0.114), which falls squarely inside the principal n = 1 instability tongue.',
    },
    simulationId: 'ocm-mathieu-parametric',
    checkYourUnderstanding: {
      prompt: 'For the undamped Mathieu equation, what happens when the trace of the monodromy matrix Δ = Tr Φ(π) equals −2.4?',
      options: [
        'One Floquet multiplier has |μ| > 1 and negative real part, driving exponential period-2τ parametric growth',
        'Both Floquet multipliers lie strictly inside the unit circle so motion decays',
        'Both multipliers equal +i and −i giving neutral beating',
        'Determinant det Φ vanishes because energy is lost',
      ],
      correctIndex: 0,
      explanation: 'Whenever |Δ| > 2 in an area-preserving system (det Φ = 1), one eigenvalue satisfies |μ₁| > 1; Δ < −2 produces flip/subharmonic oscillation of period 2π in τ.',
    },
    keywords: ['Mathieu equation', 'Ince-Strutt chart', 'Floquet theorem', 'monodromy trace', '37.2'],
  },
  {
    id: 'ocm-parametric-resonance',
    chapterId: 'oscillating-coupled-mechanics',
    order: 3,
    sectionNumber: '37.3',
    title: 'Parametric resonance',
    shortDescription:
      'Analyze the hierarchy of instability tongues Ω ≈ 2ω₀/n, exponential growth rates, and the critical modulation threshold imposed by damping.',
    conceptIntro:
      'Parametric resonance occurs across a discrete hierarchy of drive frequencies Ω = 2ω₀/n (δ = n²) for n = 1, 2, 3, …. The n = 1 principal tongue (Ω ≈ 2ω₀) is widest and grows fastest, with bandwidth scaling linearly in h, whereas higher-order tongues narrow as hⁿ and are quickly suppressed by viscous damping.',
    physicalInterpretation:
      'Unlike forced resonance—where damping merely caps peak steady amplitude—viscous damping creates a sharp threshold h_crit below which parametric resonance disappears completely. The parametric pumping rate σ = hω₀/4 must beat the viscous decay rate ζ ω₀ before instability can ignite.',
    mathematicalFormulation: {
      summary:
        'Growth rate, bandwidth, and damping threshold around the principal parametric tongue Ω = 2ω₀ + ΔΩ:',
      equations: [
        {
          label: 'Principal Tongue Boundary & Growth Rate',
          latex: '\\sigma = \\sqrt{\\left(\\frac{h\\omega_0}{4}\\right)^2 - \\left(\\frac{\\Omega - 2\\omega_0}{2}\\right)^2} - \\zeta\\omega_0',
          context: 'Instability (σ > 0) requires beating both frequency detuning and viscous damping ζ.',
        },
        {
          label: 'Damping Threshold at Exact Tuning (Ω = 2ω₀)',
          latex: 'h_{\\text{crit}} = 4\\zeta \\quad \\bigl(\\text{or } \\varepsilon_{\\text{crit}} = 4\\zeta\\bigr)',
          context: 'For h < 4ζ, even exact 2:1 parametric tuning decays exponentially to zero.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Comparison of undamped vs. damped Ince–Strutt tongues showing how viscosity lifts each tongue tip off the ε = 0 axis.',
      diagram: {
        kind: 'ocm-parametric-resonance',
        caption: 'Damping lifts the tongue vertex to a threshold ε_crit = 4ζ and narrows higher-order n ≥ 2 tongues.',
      },
    },
    workedExample: {
      title: 'Minimum modulation depth to excite Faraday-like damped parametric swing',
      problem:
        'A micro-resonator with quality factor Q = 50 (ζ = 1/(2Q) = 0.01) is parametrically pumped at Ω = 2ω₀. What minimum relative stiffness modulation h_crit triggers parametric instability, and what is the growth exponent if h = 0.10 and ω₀ = 100 rad/s?',
      given: ['Q = 50 ⇒ ζ = 0.01', 'Ω = 2ω₀', 'h = 0.10', 'ω₀ = 100 rad/s'],
      steps: [
        {
          explanation: 'Use the exact principal threshold h_crit = 4ζ:',
          math: 'h_{\\text{crit}} = 4(0.01) = 0.04\\; (4\\%)',
        },
        {
          explanation: 'Evaluate the exponential growth rate σ = ω₀(h/4 − ζ) at h = 0.10:',
          math: '\\sigma = 100\\left(\\frac{0.10}{4} - 0.01\\right) = 100(0.025 - 0.01) = 1.5\\text{ s}^{-1}',
        },
      ],
      answer: 'Threshold h_crit = 4%; at h = 10%, amplitude grows as e^{1.5t}.',
    },
    simulationId: 'ocm-mathieu-parametric',
    checkYourUnderstanding: {
      prompt: 'If a parametric oscillator has damping ratio ζ = 0.025 and is driven exactly at Ω = 2ω₀, what minimum modulation depth h is needed to destabilize x = 0?',
      options: ['h > 0.10', 'h > 0.025', 'h > 0.05', 'Any h > 0 suffices at exact resonance'],
      correctIndex: 0,
      explanation: 'At exact principal tuning Ω = 2ω₀, the damping threshold is h_crit = 4ζ = 4(0.025) = 0.10.',
    },
    keywords: ['parametric resonance', 'damping threshold', 'instability tongue', 'exponential growth', '37.3'],
  },
  {
    id: 'ocm-nonlinear-oscillators',
    chapterId: 'oscillating-coupled-mechanics',
    order: 4,
    sectionNumber: '37.4',
    title: 'Nonlinear oscillators',
    shortDescription:
      'Contrast amplitude-dependent periods, harmonic generation, and topological phase-plane saddles/centers against linear superposition.',
    conceptIntro:
      'Real oscillators deviate from Hooke’s law F = −kx whenever amplitudes become large: pendulums soften at large angle (sin θ ≈ θ − θ³/6), buckled beams stiffen, and biological/electronic feedback creates nonlinear damping. Once nonlinearity enters, linear superposition fails, frequency depends on amplitude ω(A), and waveforms distort into odd/even harmonics.',
    physicalInterpretation:
      'In the phase plane (x, ẋ), a conservative nonlinear oscillator moves along level sets of constant total energy E = ½ ẋ² + V(x). Wells produce nested closed loops around centers, while local potential maxima become saddle points connected by separatrices dividing bounded librations from unbounded rotations.',
    mathematicalFormulation: {
      summary:
        'General autonomous conservative oscillator and first-order amplitude-frequency backbone shift via Lindstedt–Poincaré:',
      equations: [
        {
          label: 'Conservative Nonlinear Energy & Period',
          latex: '\\frac{1}{2}\\dot{x}^2 + V(x) = E \\implies T(E) = \\sqrt{2}\\int_{x_{\\min}}^{x_{\\max}} \\frac{dx}{\\sqrt{E - V(x)}}',
          context: 'Unlike SHM, period T(E) varies continuously with total energy E.',
        },
        {
          label: 'Weak Cubic Frequency Correction',
          latex: '\\ddot{x} + \\omega_0^2 x + \\beta x^3 = 0 \\implies \\omega(A) \\approx \\omega_0 + \\frac{3\\beta}{8\\omega_0}A^2',
          context: 'Hardening springs (β > 0) oscillate faster at large amplitude; softening springs (β < 0) slow down.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Phase-plane comparison showing isochronous SHM circles versus distorted nonlinear energy contours and amplitude-dependent frequency shift.',
      diagram: {
        kind: 'ocm-nonlinear-oscillators',
        caption: 'Amplitude-dependent period ω(A) bends equal-phase spokes and breaks linear superposition.',
      },
    },
    workedExample: {
      title: 'Pendulum softening frequency shift at 30° amplitude',
      problem:
        'A simple pendulum of small-angle frequency ω₀ = 5.0 rad/s is released from rest at θ₀ = 0.52 rad (≈ 30°). Expanding sin θ ≈ θ − θ³/6 gives β = −ω₀²/6. Estimate its oscillation frequency ω(θ₀).',
      given: ['ω₀ = 5.0 rad/s', 'θ₀ = 0.52 rad', 'β = −ω₀²/6'],
      steps: [
        {
          explanation: 'Substitute β = −ω₀²/6 into the cubic frequency shift formula ω(A) ≈ ω₀(1 + 3β A²/(8ω₀²)):',
          math: '\\omega(\\theta_0) \\approx \\omega_0\\left(1 - \\frac{\\theta_0^2}{16}\\right)',
        },
        {
          explanation: 'Evaluate numerically at θ₀ = 0.52 rad:',
          math: '\\omega = 5.0\\left(1 - \\frac{0.2704}{16}\\right) = 5.0(0.9831) = 4.916\\text{ rad/s}',
        },
      ],
      answer: 'ω ≈ 4.92 rad/s (about 1.7% slower than small-angle SHM due to trigonometric softening).',
    },
    simulationId: 'ocm-duffing-vdp',
    checkYourUnderstanding: {
      prompt: 'For a conservative oscillator ẍ + x + βx³ = 0 with β > 0, how does the period T change as initial release amplitude A increases?',
      options: [
        'T decreases because the cubic restoring stiffness strengthens at larger displacement',
        'T increases without bound as amplitude grows',
        'T stays strictly equal to 2π independent of amplitude',
        'The oscillator decays to zero in finite time',
      ],
      correctIndex: 0,
      explanation: 'With β > 0 (hardening spring), ω(A) ≈ 1 + (3β/8)A² rises with A, shortening the period T = 2π/ω(A).',
    },
    keywords: ['nonlinear oscillators', 'amplitude-dependent frequency', 'phase plane', 'softening', '37.4'],
  },
  {
    id: 'ocm-duffing-oscillator',
    chapterId: 'oscillating-coupled-mechanics',
    order: 5,
    sectionNumber: '37.5',
    title: 'Duffing oscillator',
    shortDescription:
      'Solve the driven damped Duffing equation, bend the resonance backbone curve, and explain jump phenomena and bistable hysteresis.',
    conceptIntro:
      'The Duffing oscillator ẍ + 2ζω₀ ẋ + αx + βx³ = F cos(Ωt) is the canonical driven nonlinear resonator—modeling buckled arches (α < 0, β > 0 double-well), MEMS beams, and large-angle pendulums. Its cubic term bends the resonant peak toward higher frequencies when β > 0 (hardening) or lower frequencies when β < 0 (softening).',
    physicalInterpretation:
      'When drive amplitude F exceeds a critical threshold, the bent resonance peak overhangs into a three-root region containing two stable oscillation states (high-amplitude upper branch and low-amplitude lower branch) separated by an unstable saddle orbit. Sweeping Ω upward vs. downward causes sudden discontinuous amplitude jumps and hysteresis.',
    mathematicalFormulation: {
      summary:
        'Harmonic balance amplitude-frequency equation relating drive amplitude F, detuning Ω, and response amplitude A:',
      equations: [
        {
          label: 'Driven Damped Duffing Equation',
          latex: '\\ddot{x} + 2\\zeta\\omega_0\\dot{x} + \\alpha x + \\beta x^3 = F\\cos\\Omega t',
          context: 'Supports both monostable (α > 0) and double-well bistable (α < 0, β > 0) regimes.',
        },
        {
          label: 'Harmonic Balance Resonance Curve',
          latex: '\\left[\\left(\\alpha - \\Omega^2 + \\frac{3}{4}\\beta A^2\\right)^2 + (2\\zeta\\omega_0\\Omega)^2\\right]A^2 = F^2',
          context: 'Backbone ridge follows Ω_peak² ≈ α + (3/4)β A², folding into bistability above critical forcing F_crit.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Frequency-response amplitude A(Ω) curving toward higher Ω for hardening β > 0, creating upward/downward jump hysteresis arrows.',
      diagram: {
        kind: 'ocm-duffing-oscillator',
        caption: 'Duffing overhang and bistable jump: sweeping Ω up vs. down traces a hysteretic loop around the unstable branch.',
      },
    },
    workedExample: {
      title: 'Backbone peak frequency of a hardening MEMS beam',
      problem:
        'A hardening Duffing resonator has α = 1.0, β = 0.80, damping ζ = 0.05 (ω₀ = 1.0), and reaches steady resonant peak amplitude A_max = 1.25. Using the backbone relation Ω_peak² ≈ α + (3/4)β A_max², estimate the bent resonant frequency Ω_peak and check F required at resonance.',
      given: ['α = 1.0', 'β = 0.80', 'ζ = 0.05', 'A_max = 1.25'],
      steps: [
        {
          explanation: 'Compute the shifted peak drive frequency along the backbone where the detuning bracket vanishes:',
          math: '\\Omega_{\\text{peak}}^2 = 1.0 + \\frac{3}{4}(0.80)(1.25)^2 = 1.0 + 0.9375 = 1.9375 \\implies \\Omega_{\\text{peak}} = 1.392',
        },
        {
          explanation: 'At the backbone ridge, F equals the damping term 2ζω₀ Ω_peak A_max:',
          math: 'F = 2(0.05)(1.0)(1.392)(1.25) = 0.174',
        },
      ],
      answer: 'Peak bends up from 1.00 to Ω_peak ≈ 1.39 under drive F ≈ 0.174.',
    },
    simulationId: 'ocm-duffing-vdp',
    checkYourUnderstanding: {
      prompt: 'In a strongly driven hardening Duffing oscillator (β > 0), what occurs when drive frequency Ω is slowly swept upward past the tip of the overhanging peak?',
      options: [
        'Amplitude jumps abruptly downward from the upper resonant branch to the low-amplitude branch',
        'Amplitude smoothly increases forever along the backbone',
        'Amplitude jumps abruptly upward onto an even higher branch',
        'The oscillator stops moving immediately at Ω = √α',
      ],
      correctIndex: 0,
      explanation: 'At the upper fold bifurcation where the bent upper branch meets the unstable middle branch, sweeping Ω higher forces a sudden drop down to the lower branch.',
    },
    keywords: ['Duffing oscillator', 'backbone curve', 'bistability', 'jump phenomenon', 'hysteresis', '37.5'],
  },
  {
    id: 'ocm-van-der-pol',
    chapterId: 'oscillating-coupled-mechanics',
    order: 6,
    sectionNumber: '37.6',
    title: 'Van der Pol oscillator',
    shortDescription:
      'Analyze self-sustained nonlinear damping feeding small vibrations and damping large ones onto an isolated attracting limit cycle.',
    conceptIntro:
      'Unlike conservative oscillators whose closed orbits depend on initial energy, a Van der Pol oscillator ẍ − μ(1 − x²)ẋ + x = 0 injects energy at small amplitude (|x| < 1, negative damping) and dissipates energy at large amplitude (|x| > 1, positive damping). Every nonzero initial state spirals inward or outward onto a single isolated periodic orbit called a limit cycle.',
    physicalInterpretation:
      'Liénard’s theorem guarantees existence and uniqueness of this attracting loop. For weak nonlinearity (μ ≪ 1), the limit cycle is nearly a circle of radius A = 2 with frequency ω ≈ 1; for strong relaxation regimes (μ ≫ 1), slow tension buildup alternates with ultra-fast voltage/slip snap-backs like heartbeats or stick-slip violin strings.',
    mathematicalFormulation: {
      summary:
        'Van der Pol differential equation, slow amplitude flow (Krylov–Bogoliubov), and relaxation period scaling:',
      equations: [
        {
          label: 'Van der Pol Self-Excited Equation',
          latex: '\\ddot{x} - \\mu\\bigl(1 - x^2\\bigr)\\dot{x} + \\omega_0^2 x = 0, \\quad \\mu > 0',
          context: 'Negative damping inside |x| < 1 destabilizes the origin into self-sustained oscillation.',
        },
        {
          label: 'Averaged Amplitude Envelope (μ ≪ 1)',
          latex: '\\dot{A} = \\frac{\\mu}{2}\\,A\\left(1 - \\frac{A^2}{4}\\right) \\implies A(t) \\to A^* = 2',
          context: 'Any nonzero seed amplitude converges exponentially to A* = 2 independently of initial conditions.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Phase portrait showing trajectories starting both inside (r < 2) and outside (r > 2) spiraling onto the unique attracting Van der Pol limit cycle.',
      diagram: {
        kind: 'ocm-van-der-pol',
        caption: 'Attracting Van der Pol limit cycle: active energy pumping inside |x| < 1 balances dissipation outside |x| > 1.',
      },
    },
    workedExample: {
      title: 'Averaged settling onto the Van der Pol limit cycle and relaxation period',
      problem:
        'Consider ẍ − μ(1 − x²)ẋ + x = 0 with μ = 0.2 and initial state x(0) = 0.4, ẋ(0) = 0. Find the linear growth rate near the origin, the steady limit cycle radius A*, and compare with the stiff relaxation period formula T ≈ (3 − 2 ln 2)μ if μ were raised to μ = 6.',
      given: ['μ = 0.2', 'A₀ = 0.4', 'Relaxation test μ_stiff = 6'],
      steps: [
        {
          explanation: 'Linearize ẍ − μẋ + x = 0 near x = 0: growth rate σ = μ/2:',
          math: '\\sigma = \\frac{\\mu}{2} = 0.10\\text{ s}^{-1}, \\qquad A^* = 2.0',
        },
        {
          explanation: 'In the stiff Liénard relaxation limit μ = 6, slow cubic drift fixes the period:',
          math: 'T_{\\text{relax}} \\approx (3 - 2\\ln 2)\\mu = (1.6137)(6) \\approx 9.68',
        },
      ],
      answer: 'For μ = 0.2, tiny motions grow at σ = 0.10 s⁻¹ onto A* = 2.0; at μ = 6, relaxation oscillations have period T ≈ 9.68.',
    },
    simulationId: 'ocm-duffing-vdp',
    checkYourUnderstanding: {
      prompt: 'Why does the Van der Pol oscillator settle to the same steady amplitude A* = 2 whether released at x(0) = 0.1 or x(0) = 4.0?',
      options: [
        'Net work over one cycle is positive for A < 2 and negative for A > 2, creating a globally attracting limit cycle',
        'Total mechanical energy E = ½ẋ² + ½x² is strictly conserved',
        'Linear viscous damping brings every state to x = 0',
        'External periodic forcing locks the amplitude to 2',
      ],
      correctIndex: 0,
      explanation: 'Self-sustained pumping inside |x| < 1 and dissipation outside |x| > 1 make A* = 2 the unique attracting periodic solution.',
    },
    keywords: ['Van der Pol', 'limit cycle', 'self-excited', 'relaxation oscillation', '37.6'],
  },
  {
    id: 'ocm-coupled-nonlinear',
    chapterId: 'oscillating-coupled-mechanics',
    order: 7,
    sectionNumber: '37.7',
    title: 'Coupled nonlinear oscillators',
    shortDescription:
      'Analyze how cubic nonlinearity breaks linear normal-mode decoupling, generating mode-mixing, nonlinear localization, and discrete breathers.',
    conceptIntro:
      'For two linear coupled oscillators, coordinate transformation into symmetric and antisymmetric normal modes completely decouples the motion for all time. Adding cubic stiffness βxᵢ³ destroys global decoupling: normal modes interact, mode frequencies shift asymmetrically with amplitude, and sufficiently strong nonlinearity can trap energy on a single oscillator rather than letting it spread.',
    physicalInterpretation:
      'Think of two identical Duffing pendulums linked by a weak spring κ. At low energy, energy sloshes smoothly back and forth via linear beating. At high energy (βA² ≫ κ), the excited oscillator detunes its own frequency out of resonance with its neighbor—locking most energy onto one mass as a localized nonlinear mode (discrete breather).',
    mathematicalFormulation: {
      summary:
        'Coupled two-body Duffing equations and nonlinear localization threshold comparing detuning shift against coupling κ:',
      equations: [
        {
          label: 'Coupled Duffing System',
          latex: '\\ddot{x}_1 + \\omega_0^2 x_1 + \\beta x_1^3 + \\kappa(x_1 - x_2) = 0, \\quad \\ddot{x}_2 + \\omega_0^2 x_2 + \\beta x_2^3 + \\kappa(x_2 - x_1) = 0',
          context: 'Coupling spring κ exchanges energy at rate ~ κ/ω₀ unless nonlinear detuning breaks resonance.',
        },
        {
          label: 'Breather Localization Criterion',
          latex: '|\\Delta\\omega_{\\text{NL}}| = \\frac{3|\\beta| A_1^2}{8\\omega_0} \\gtrsim \\frac{\\kappa}{\\omega_0} \\implies \\text{Self-Trapping}',
          context: 'When nonlinear frequency shift exceeds inter-oscillator coupling bandwidth, energy remains localized.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Symmetric/antisymmetric modal energy plots comparing clean periodic beats at small β against self-trapped localized energy when βA² > κ.',
      diagram: {
        kind: 'ocm-coupled-nonlinear',
        caption: 'Mode symmetry breaking: strong nonlinearity detunes oscillator 1 from 2 and suppresses full energy transfer.',
      },
    },
    workedExample: {
      title: 'Critical amplitude for nonlinear self-trapping in coupled Duffing oscillators',
      problem:
        'Two identical oscillators with ω₀ = 1.0, cubic stiffness β = 0.60, and linear spring coupling κ = 0.15 start with all energy on oscillator 1 (x₁(0) = A₀, x₂(0) = 0). Estimate the amplitude A_crit above which self-trapping suppresses full energy transfer.',
      given: ['ω₀ = 1.0', 'β = 0.60', 'κ = 0.15'],
      steps: [
        {
          explanation: 'Equate the nonlinear frequency shift (3β/8)A² to the linear normal-mode splitting κ:',
          math: '\\frac{3}{8}\\beta A_{\\text{crit}}^2 \\approx \\kappa \\implies A_{\\text{crit}}^2 \\approx \\frac{8\\kappa}{3\\beta}',
        },
        {
          explanation: 'Plug in κ = 0.15 and β = 0.60:',
          math: 'A_{\\text{crit}}^2 = \\frac{8(0.15)}{3(0.60)} = \\frac{1.2}{1.8} = 0.667 \\implies A_{\\text{crit}} \\approx 0.82',
        },
      ],
      answer: 'Above A_crit ≈ 0.82, oscillator 1 detunes out of resonance with oscillator 2 and traps most energy locally.',
    },
    simulationId: 'ocm-coupled-sync',
    checkYourUnderstanding: {
      prompt: 'Why can two identical coupled Duffing oscillators fail to transfer 100% of their energy back and forth when initial amplitude is very large?',
      options: [
        'Amplitude-dependent frequency shift detunes the excited oscillator out of resonance with the unexcited neighbor',
        'Cubic springs violate Newton’s third law between the two masses',
        'Linear coupling κ turns negative at large displacement',
        'Total energy decays to zero in a conservative cubic system',
      ],
      correctIndex: 0,
      explanation: 'Nonlinear self-detuning ω(A₁) ≠ ω(0) breaks the 1:1 frequency match required for complete resonant beating.',
    },
    keywords: ['coupled nonlinear oscillators', 'discrete breather', 'self-trapping', 'mode mixing', '37.7'],
  },
  {
    id: 'ocm-energy-synchronization',
    chapterId: 'oscillating-coupled-mechanics',
    order: 8,
    sectionNumber: '37.8',
    title: 'Energy transfer and synchronization',
    shortDescription:
      'Quantify inter-oscillator energy beating and derive Adler’s phase-locking criterion K ≥ |ω₁ − ω₂| for mutual synchronization.',
    conceptIntro:
      'Two interacting oscillators can coordinate either conservatively (reversible energy transfer between coupled wells) or dissipatively (mutual frequency locking and synchronization of self-sustained oscillators like Huygens’ pendulum clocks or Kuramoto networks). Synchronization locks differing natural frequencies ω₁ ≠ ω₂ onto a single common compromise frequency once coupling K overcomes detuning Δω.',
    physicalInterpretation:
      'Reducing two weakly coupled limit-cycle oscillators to their phase angles θ₁, θ₂ yields Adler’s equation for phase difference ψ = θ₁ − θ₂: ψ̇ = Δω − K sin ψ. Inside the Arnold synchronization tongue |Δω| ≤ K, ψ converges to a constant phase offset arcsin(Δω/K) and order parameter r = |cos(ψ/2)| locks steady; outside, ψ slips continuously in phase-drift beats.',
    mathematicalFormulation: {
      summary:
        'Adler phase-locking differential equation, critical coupling threshold, and Kuramoto two-oscillator order parameter:',
      equations: [
        {
          label: 'Adler Phase-Difference Dynamics',
          latex: '\\dot{\\psi} = \\Delta\\omega - K\\sin\\psi, \\quad \\psi = \\theta_1 - \\theta_2, \\quad \\Delta\\omega = \\omega_1 - \\omega_2',
          context: 'Stable fixed point ψ* = arcsin(Δω/K) exists iff coupling exceeds frequency mismatch |Δω| ≤ K.',
        },
        {
          label: 'Order Parameter & Unlocked Beat Frequency',
          latex: 'r(t) = \\frac{1}{2}|e^{i\\theta_1} + e^{i\\theta_2}| = \\left|\\cos\\frac{\\psi}{2}\\right|, \\quad \\Omega_{\\text{slip}} = \\sqrt{\\Delta\\omega^2 - K^2}\\;(|\\Delta\\omega|>K)',
          context: 'Outside the Arnold tongue, phase difference accumulates 2π phase slips with mean drift rate Ω_slip.',
        },
      ],
    },
    visualExplanation: {
      description:
        'V-shaped Arnold synchronization tongue in the (Δω, K) plane separating locked phase equilibrium from periodic phase-slip drift.',
      diagram: {
        kind: 'ocm-energy-synchronization',
        caption: 'Arnold tongue |Δω| ≤ K: inside the wedge, two mismatched oscillators lock frequencies; outside, ψ(t) drifts.',
      },
    },
    workedExample: {
      title: 'Critical coupling and steady phase lag for two mismatched clocks',
      problem:
        'Two slightly mismatched clocks oscillate at natural frequencies ω₁ = 6.45 rad/s and ω₂ = 6.00 rad/s and interact via a wooden beam with phase-coupling strength K = 0.65 rad/s. Check whether they synchronize and find their locked phase lag ψ*.',
      given: ['ω₁ = 6.45 rad/s', 'ω₂ = 6.00 rad/s', 'K = 0.65 rad/s'],
      steps: [
        {
          explanation: 'Compute frequency mismatch Δω = ω₁ − ω₂ and compare to coupling K:',
          math: '\\Delta\\omega = 6.45 - 6.00 = 0.45\\text{ rad/s} < K = 0.65\\text{ rad/s} \\implies \\text{Phase Locked!}',
        },
        {
          explanation: 'Solve Adler equilibrium 0 = Δω − K sin ψ* for the steady phase offset:',
          math: '\\psi^* = \\arcsin\\left(\\frac{0.45}{0.65}\\right) = \\arcsin(0.6923) \\approx 0.765\\text{ rad}\\; (43.8^\\circ)',
        },
      ],
      answer: 'They lock onto mean frequency 6.225 rad/s with the faster clock leading by ψ* ≈ 43.8°.',
    },
    simulationId: 'ocm-coupled-sync',
    checkYourUnderstanding: {
      prompt: 'For two Kuramoto phase oscillators with mismatch Δω = 0.50 rad/s and coupling K = 0.30 rad/s, what behavior occurs?',
      options: [
        'Phase drift: |Δω| > K lies outside the Arnold tongue, so ψ(t) continuously slips past 2π at rate √(Δω² − K²) = 0.40 rad/s',
        'Exact phase locking with ψ* = 0°',
        'Anti-phase synchronization with constant ψ* = 180°',
        'Immediate decay of both oscillators to zero amplitude',
      ],
      correctIndex: 0,
      explanation: 'Since K = 0.30 < Δω = 0.50, Adler’s equation has no fixed point and the relative phase drifts monotonically.',
    },
    keywords: ['synchronization', 'Adler equation', 'Arnold tongue', 'Kuramoto', 'energy transfer', '37.8'],
  },
  {
    id: 'ocm-periodic-stability',
    chapterId: 'oscillating-coupled-mechanics',
    order: 9,
    sectionNumber: '37.9',
    title: 'Stability of periodic solutions',
    shortDescription:
      'Linearize around a periodic orbit using Poincaré return maps and classify stability and bifurcations via Floquet multipliers in the unit disk.',
    conceptIntro:
      'To judge whether a periodic orbit x*(t + T) = x*(t) resists small disturbances, we take stroboscopic snapshots once every period T on a Poincaré surface of section Σ. The orbit is a fixed point x₀ = P(x₀) of the return map P, and linearizing small deviations δx_{k+1} = D P(x₀) δx_k yields the monodromy Floquet multipliers μᵢ.',
    physicalInterpretation:
      'If all transverse Floquet multipliers stay strictly inside the complex unit circle (|μᵢ| < 1), perturbations decay geometrically onto the periodic orbit (orbital asymptotic stability). An instability occurs precisely when a multiplier crosses the unit circle |μ| = 1 along three universal routes: saddle-node fold (μ = +1), period-doubling flip (μ = −1), or Neimark–Sacker torus bifurcation (μ = e^{±iθ}).',
    mathematicalFormulation: {
      summary:
        'Poincaré monodromy linearization, Floquet exponents λᵢ, and the three codimension-1 bifurcation crossings on |μ| = 1:',
      equations: [
        {
          label: 'Poincaré Return Map Linearization',
          latex: '\\delta\\mathbf{x}_{k+1} = \\mathbf{M}\\,\\delta\\mathbf{x}_k, \\quad \\mu_i = e^{\\lambda_i T}, \\quad \\text{Stable} \\iff |\\mu_i| < 1\\;(\\operatorname{Re}\\lambda_i < 0)',
          context: 'Liouville’s trace formula links det M = exp(∫₀ᵀ div f dt) directly to phase-space damping.',
        },
        {
          label: 'Unit-Circle Bifurcation Crossings',
          latex: '\\mu = +1\\;(\\text{Fold/Tangent}), \\quad \\mu = -1\\;(\\text{Period-Doubling}), \\quad \\mu = e^{\\pm i\\theta}\\;(\\text{Torus})',
          context: 'Determines whether a periodic orbit jumps, doubles its period to 2T, or spawns quasi-periodic torus motion.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Complex unit circle |μ| = 1 showing stable interior multipliers vs. the three boundary instability crossings (+1, −1, and conjugate pair).',
      diagram: {
        kind: 'ocm-periodic-stability',
        caption: 'Floquet unit disk: periodic orbits are stable iff all multipliers lie strictly inside |μ| < 1.',
      },
    },
    workedExample: {
      title: 'Computing Floquet exponent and stability from a Poincaré Jacobian',
      problem:
        'A driven nonlinear resonator of drive period T = 4.0 s has stroboscopic Poincaré Jacobian trace Tr M = −1.10 and determinant det M = 0.30. Find both Floquet multipliers μ₁, μ₂, verify whether the periodic orbit is stable, and compute the dominant Floquet exponent Re(λ).',
      given: ['T = 4.0 s', 'Tr M = −1.10', 'det M = 0.30'],
      steps: [
        {
          explanation: 'Solve the characteristic quadratic μ² − (Tr M)μ + det M = 0:',
          math: '\\mu^2 + 1.10\\mu + 0.30 = 0 \\implies (\\mu + 0.50)(\\mu + 0.60) = 0 \\implies \\mu_1 = -0.60,\\; \\mu_2 = -0.50',
        },
        {
          explanation: 'Both |μᵢ| < 1 so the orbit is stable; compute dominant Floquet decay exponent from |μ₁| = 0.60:',
          math: '\\operatorname{Re}(\\lambda_1) = \\frac{\\ln|\\mu_1|}{T} = \\frac{\\ln(0.60)}{4.0} = \\frac{-0.5108}{4.0} = -0.128\\text{ s}^{-1}',
        },
      ],
      answer: 'Multipliers μ = −0.60, −0.50 lie inside |μ| < 1, confirming asymptotic stability with decay rate Re(λ₁) = −0.128 s⁻¹.',
    },
    simulationId: 'ocm-floquet-stability',
    checkYourUnderstanding: {
      prompt: 'If a real Floquet multiplier exits the unit disk by passing through μ = −1 as a drive parameter is increased, what new dynamical state emerges?',
      options: [
        'Period-doubling (flip) bifurcation creating a stable orbit of period 2T',
        'Saddle-node annihilation of the orbit through μ = +1',
        'Conservative Hamiltonian center with zero damping',
        'Static equilibrium at x = 0 with zero oscillation',
      ],
      correctIndex: 0,
      explanation: 'At μ = −1, small perturbations invert sign on each drive cycle (δx_{k+1} ≈ −δx_k), repeating only every two periods (period 2T).',
    },
    keywords: ['periodic stability', 'Floquet multiplier', 'Poincaré map', 'period-doubling', 'unit circle', '37.9'],
  },
];
