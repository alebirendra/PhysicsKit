import type { TopicItem } from '../../../../types/physics';

export const DAMPED_FORCED_TOPICS: TopicItem[] = [
  {
    id: 'df-damped-harmonic-motion',
    chapterId: 'damped-forced-oscillations',
    order: 1,
    sectionNumber: '19.1',
    title: 'Damped harmonic motion',
    shortDescription:
      'Real oscillators lose mechanical energy to friction or fluid drag, producing decaying amplitude governed by mass, stiffness, and damping.',
    conceptIntro:
      'Ideal simple harmonic motion runs forever without losing energy, yet every macroscopic clock, car suspension, bridge cable, and quartz resonator experiences dissipative forces that convert mechanical motion into thermal energy.',
    physicalInterpretation:
      'Because dissipative drag always opposes instantaneous velocity, it performs negative work during every cycle, causing mechanical energy E(t) = K + U to decrease monotonically toward zero unless externally replenished.',
    mathematicalFormulation: {
      summary:
        'Combining Hooke’s restoring force $-kx$ with a resistive drag force $F_d(v)$ gives the general equation of damped harmonic motion.',
      equations: [
        {
          label: 'Damped Newton Second Law',
          latex: 'm\\ddot{x} + kx - F_d(\\dot{x}) = 0',
          context: 'Whenever F_d opposes velocity, energy dissipates at rate dE/dt = F_d · v ≤ 0.',
        },
        {
          label: 'Instantaneous Energy Dissipation Rate',
          latex: '\\begin{aligned} \\frac{dE}{dt} &= \\frac{d}{dt}\\left(\\frac{1}{2}m\\dot{x}^2 + \\frac{1}{2}kx^2\\right) \\\\ &= F_d\\dot{x} \\le 0 \\end{aligned}',
          context: 'Energy vanishes only at turning points (v = 0) or once the oscillator comes to rest.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Comparing an undamped sinusoid against a damped oscillator shows amplitude shrinking inside a decaying envelope while instantaneous mechanical energy steps down smoothly.',
      diagram: {
        kind: 'df-damped-motion',
        caption: 'Resistive forces drain mechanical energy each cycle, shrinking oscillation amplitude over time.',
      },
    },
    workedExample: {
      title: 'Cycle-by-Cycle Energy Loss in a Damped Oscillator',
      problem:
        'A spring-mass oscillator starts with initial mechanical energy $E_0 = 4.00\\text{ J}$. After $5.0\\text{ s}$ its amplitude has dropped to $40\\%$ of its initial value. How much mechanical energy remains, and how much heat was dissipated?',
      given: ['E_0 = 4.00\\text{ J}', 'A(5\\text{ s}) / A_0 = 0.40'],
      steps: [
        {
          explanation: 'Mechanical energy scales with the square of amplitude: $E \\propto A^2$.',
          math: '\\begin{aligned} E(5\\text{ s}) &= E_0\\left(\\frac{A}{A_0}\\right)^2 \\\\ &= 4.00(0.40)^2 = 0.64\\text{ J} \\end{aligned}',
        },
        {
          explanation: 'Subtract remaining mechanical energy from $E_0$ to get dissipated thermal energy.',
          math: '\\begin{aligned} E_{\\text{lost}} &= E_0 - E(5\\text{ s}) \\\\ &= 4.00 - 0.64 = 3.36\\text{ J} \\end{aligned}',
        },
      ],
      answer: '$E(5\\text{ s}) = 0.64\\text{ J}$ remains; $3.36\\text{ J}$ was dissipated.',
    },
    simulationId: 'df-damped-regimes',
    checkYourUnderstanding: {
      prompt: 'At what instant during a damped oscillation cycle is the instantaneous rate of mechanical energy loss |dE/dt| equal to zero?',
      options: [
        'At the turning points where velocity is zero',
        'At equilibrium where speed is maximum',
        'At half the maximum displacement',
        'Energy loss is strictly constant at all instants',
      ],
      correctIndex: 0,
      explanation: 'Since dE/dt = -bv^2 for linear drag, energy loss pauses momentarily at turning points where v = 0 and peaks as the mass sweeps through equilibrium.',
    },
    keywords: ['damped harmonic motion', 'energy dissipation', 'resistive force', '19.1'],
  },
  {
    id: 'df-linear-damping',
    chapterId: 'damped-forced-oscillations',
    order: 2,
    sectionNumber: '19.2',
    title: 'Linear damping',
    shortDescription:
      'Viscous drag proportional to velocity, F_d = −b v, yields a linear constant-coefficient differential equation parameterized by ω₀ and γ = b/(2m).',
    conceptIntro:
      'At low Reynolds numbers—such as oil dashpots, electromagnetic eddy-current brakes, and microscopic MEMS cantilevers—resistive force is accurately linear in velocity: $F_d = -b\\dot{x}$.',
    physicalInterpretation:
      'Introducing the natural undamped frequency ω₀ = √(k/m) and damping rate γ = b/(2m) puts all linear oscillators into a universal two-parameter form whose behavior depends on the dimensionless damping ratio ζ = γ/ω₀.',
    mathematicalFormulation: {
      summary:
        'Dividing $m\\ddot{x} + b\\dot{x} + kx = 0$ by $m$ yields the canonical second-order linear ODE and characteristic equation.',
      equations: [
        {
          label: 'Canonical Linear Damping ODE',
          latex: '\\begin{aligned} \\ddot{x} + 2\\gamma\\dot{x} + \\omega_0^2 x &= 0 \\\\ \\omega_0 = \\sqrt{\\frac{k}{m}}, \\quad \\gamma &= \\frac{b}{2m} \\\\ \\zeta = \\frac{\\gamma}{\\omega_0} &= \\frac{b}{2\\sqrt{km}} \\end{aligned}',
          context: 'The dimensionless damping ratio ζ classifies whether roots of r² + 2γr + ω₀² = 0 are complex, repeated, or real.',
        },
        {
          label: 'Characteristic Roots',
          latex: 'r_{1,2} = -\\gamma \\pm \\sqrt{\\gamma^2 - \\omega_0^2}',
          context: 'Complex conjugate roots (γ < ω₀) oscillate; real roots (γ ≥ ω₀) decay without oscillating.',
        },
      ],
    },
    visualExplanation: {
      description:
        'A mass connected to both a parallel spring k and dashpot b experiences restoring force −kx and viscous drag −bv simultaneously.',
      diagram: {
        kind: 'df-linear-damping',
        caption: 'Parallel spring-dashpot model: Hooke stiffness k and viscous damper b define ω₀ and γ.',
      },
    },
    workedExample: {
      title: 'Computing Natural Frequency, Damping Rate, and Ratio ζ',
      problem:
        'A $2.0\\text{ kg}$ block hangs from a spring of stiffness $k = 50\\text{ N/m}$ immersed in oil with linear damping coefficient $b = 4.0\\text{ N}\\cdot\\text{s/m}$. Find $\\omega_0$, $\\gamma$, and $\\zeta$.',
      given: ['m = 2.0\\text{ kg}', 'k = 50\\text{ N/m}', 'b = 4.0\\text{ N}\\cdot\\text{s/m}'],
      steps: [
        {
          explanation: 'Compute undamped natural angular frequency $\\omega_0$ and damping parameter $\\gamma$.',
          math: '\\begin{aligned} \\omega_0 &= \\sqrt{\\frac{50}{2.0}} = 5.0\\text{ rad/s} \\\\ \\gamma &= \\frac{4.0}{2(2.0)} = 1.0\\text{ s}^{-1} \\end{aligned}',
        },
        {
          explanation: 'Form the dimensionless damping ratio $\\zeta = \\gamma / \\omega_0$.',
          math: '\\zeta = \\frac{1.0}{5.0} = 0.20 < 1',
        },
      ],
      answer: '$\\omega_0 = 5.0\\text{ rad/s}$, $\\gamma = 1.0\\text{ s}^{-1}$, $\\zeta = 0.20$ (underdamped).',
    },
    simulationId: 'df-damped-regimes',
    checkYourUnderstanding: {
      prompt: 'If both the spring constant k and mass m are quadrupled while damping coefficient b is kept constant, how does the damping ratio ζ = b/(2√(km)) change?',
      options: ['It drops to one-fourth of its value', 'It halves', 'It stays unchanged', 'It quadruples'],
      correctIndex: 0,
      explanation: 'Multiplying both k and m by 4 multiplies √(km) by 4, so ζ = b/(2√(km)) decreases by a factor of 4.',
    },
    keywords: ['linear damping', 'viscous drag', 'damping ratio', 'characteristic equation', '19.2'],
  },
  {
    id: 'df-underdamped-oscillations',
    chapterId: 'damped-forced-oscillations',
    order: 3,
    sectionNumber: '19.3',
    title: 'Underdamped oscillations',
    shortDescription:
      'When γ < ω₀ (ζ < 1), the system oscillates back and forth at reduced frequency ω_d = √(ω₀² − γ²) inside an exponential envelope e^(−γt).',
    conceptIntro:
      'Lightly damped structures—musical strings, suspension struts with weak shocks, and quartz tuning forks—complete many oscillations before dying out, oscillating slightly slower than their undamped natural frequency.',
    physicalInterpretation:
      'Viscous drag lengthens each swing slightly, lowering the quasi-frequency from ω₀ to ω_d = √(ω₀² − γ²). Meanwhile the amplitude envelope shrinks exponentially with amplitude decay time τ_A = 1/γ and energy relaxation time τ_E = 1/(2γ).',
    mathematicalFormulation: {
      summary:
        'Complex roots $r = -\\gamma \\pm i\\omega_d$ combine via Euler’s formula into a decaying sinusoid.',
      equations: [
        {
          label: 'Underdamped Displacement & Frequency',
          latex: '\\begin{aligned} x(t) &= A_0 e^{-\\gamma t}\\cos(\\omega_d t + \\phi) \\\\ \\omega_d &= \\sqrt{\\omega_0^2 - \\gamma^2} = \\omega_0\\sqrt{1 - \\zeta^2} \\end{aligned}',
          context: 'Period T_d = 2π/ω_d is slightly longer than T₀ = 2π/ω₀.',
        },
        {
          label: 'Decaying Energy Envelope (Weak Damping)',
          latex: '\\begin{aligned} E(t) &\\approx E_0 e^{-2\\gamma t} = E_0 e^{-t/\\tau} \\\\ \\tau &= \\frac{1}{2\\gamma} = \\frac{m}{b} \\end{aligned}',
          context: 'Energy decays twice as fast as displacement amplitude because E scales as A².',
        },
      ],
    },
    visualExplanation: {
      description:
        'The curve x(t) oscillates symmetrically between the upper and lower exponential envelopes ±A₀ e^(−γt), crossing zero at uniform intervals T_d/2.',
      diagram: {
        kind: 'df-underdamped',
        caption: 'Underdamped waveform bounded by ±A₀ e^(−γt) with shifted angular frequency ω_d < ω₀.',
      },
    },
    workedExample: {
      title: 'Damped Frequency and Amplitude After 4 Seconds',
      problem:
        'An underdamped oscillator has $\\omega_0 = 10.0\\text{ rad/s}$, $\\gamma = 0.50\\text{ s}^{-1}$, and starts from rest at $x(0) = 0.20\\text{ m}$. Find $\\omega_d$ and the envelope amplitude at $t = 4.0\\text{ s}$.',
      given: ['\\omega_0 = 10.0\\text{ rad/s}', '\\gamma = 0.50\\text{ s}^{-1}', 'x_0 = 0.20\\text{ m}, v_0 = 0'],
      steps: [
        {
          explanation: 'Calculate the damped angular frequency $\\omega_d$.',
          math: '\\begin{aligned} \\omega_d &= \\sqrt{10.0^2 - 0.50^2} \\\\ &= \\sqrt{99.75} \\approx 9.987\\text{ rad/s} \\end{aligned}',
        },
        {
          explanation: 'Evaluate the amplitude envelope $A(t) = A_0 e^{-\\gamma t}$ (with $A_0 \\approx 0.200\\text{ m}$).',
          math: '\\begin{aligned} A(4.0) &\\approx 0.20\\,e^{-(0.50)(4.0)} \\\\ &= 0.20\\,e^{-2} \\approx 0.0271\\text{ m} \\end{aligned}',
        },
      ],
      answer: '$\\omega_d \\approx 9.99\\text{ rad/s}$; envelope amplitude at $4.0\\text{ s}$ is $0.0271\\text{ m}$.',
    },
    simulationId: 'df-damped-regimes',
    checkYourUnderstanding: {
      prompt: 'For an underdamped oscillator with γ = 0.20 s⁻¹, how does the energy relaxation time τ compare to the amplitude decay time 1/γ?',
      options: [
        'τ is half as long (2.5 s vs. 5.0 s)',
        'τ is twice as long (10 s vs. 5.0 s)',
        'They are equal (5.0 s)',
        'τ depends on the initial amplitude A₀',
      ],
      correctIndex: 0,
      explanation: 'Since E ∝ x² ∝ e^(-2γt), the energy decay time constant is τ = 1/(2γ) = 2.5 s, half of 1/γ = 5.0 s.',
    },
    keywords: ['underdamped', 'damped frequency', 'exponential envelope', 'relaxation time', '19.3'],
  },
  {
    id: 'df-critically-damped',
    chapterId: 'damped-forced-oscillations',
    order: 4,
    sectionNumber: '19.4',
    title: 'Critically damped oscillations',
    shortDescription:
      'When γ = ω₀ (b = 2√(km)), the characteristic equation has a double root r = −ω₀, returning the system to equilibrium fastest without overshoot from rest.',
    conceptIntro:
      'Precision analog needle meters, automatic door closers, and shock absorbers are tuned near critical damping so disturbances vanish in the shortest possible time rather than ringing back and forth.',
    physicalInterpretation:
      'Critical damping sits on the knife-edge separating oscillatory complex roots from sluggish real roots. From rest (v₀ = 0), x(t) decays monotonically; with a strong initial kick toward equilibrium, it can cross zero at most once before settling.',
    mathematicalFormulation: {
      summary:
        'A repeated characteristic root $r = -\\gamma = -\\omega_0$ requires multiplying the second independent solution by $t$.',
      equations: [
        {
          label: 'Critical Damping Threshold & General Solution',
          latex: '\\begin{aligned} b_{\\text{crit}} &= 2\\sqrt{km}, \\qquad \\gamma = \\omega_0 \\\\ x(t) &= (C_1 + C_2 t)e^{-\\omega_0 t} \\end{aligned}',
          context: 'Matching initial state fixes C₁ = x₀ and C₂ = v₀ + ω₀ x₀.',
        },
        {
          label: 'Zero-Crossing Condition',
          latex: 'x(t^*) = 0 \\implies t^* = -\\frac{x_0}{v_0 + \\omega_0 x_0} > 0',
          context: 'At most one zero crossing occurs, and only if v₀ is sufficiently opposite to x₀.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Starting from rest at x₀ > 0, the critically damped curve drops smoothly to equilibrium faster than any overdamped curve without crossing zero.',
      diagram: {
        kind: 'df-critical-damping',
        caption: 'Critically damped motion x(t) = (C₁ + C₂t)e^(−ω₀t) returns to equilibrium rapidly with no ringing.',
      },
    },
    workedExample: {
      title: 'Critical Damping Coefficient & Trajectory from Rest',
      problem:
        'A $4.0\\text{ kg}$ instrument head on a $k = 100\\text{ N/m}$ suspension must be critically damped. Find $b_{\\text{crit}}$ and $x(0.40\\text{ s})$ if released from rest at $x_0 = 0.12\\text{ m}$.',
      given: ['m = 4.0\\text{ kg}', 'k = 100\\text{ N/m}', 'x_0 = 0.12\\text{ m}, v_0 = 0'],
      steps: [
        {
          explanation: 'Compute $\\omega_0 = \\sqrt{k/m}$ and critical damping constant $b_{\\text{crit}} = 2\\sqrt{km}$.',
          math: '\\begin{aligned} \\omega_0 &= \\sqrt{\\frac{100}{4.0}} = 5.0\\text{ rad/s} \\\\ b_{\\text{crit}} &= 2\\sqrt{(100)(4.0)} = 40\\text{ N}\\cdot\\text{s/m} \\end{aligned}',
        },
        {
          explanation: 'Find $C_1 = x_0$, $C_2 = v_0 + \\omega_0 x_0 = 0.60\\text{ m/s}$, and evaluate at $t = 0.40\\text{ s}$.',
          math: '\\begin{aligned} x(0.40) &= (0.12 + 0.60\\cdot 0.40)e^{-(5.0)(0.40)} \\\\ &= 0.36\\,e^{-2} \\approx 0.0487\\text{ m} \\end{aligned}',
        },
      ],
      answer: '$b_{\\text{crit}} = 40\\text{ N}\\cdot\\text{s/m}$ and $x(0.40\\text{ s}) \\approx 0.0487\\text{ m}$.',
    },
    simulationId: 'df-damped-regimes',
    checkYourUnderstanding: {
      prompt: 'Can a critically damped oscillator released with a large initial velocity toward equilibrium ever cross x = 0?',
      options: [
        'Yes, at most once before decaying asymptotically back to zero',
        'No, it can never cross x = 0 under any initial conditions',
        'Yes, it crosses zero infinitely many times with shrinking amplitude',
        'Only if b > b_crit',
      ],
      correctIndex: 0,
      explanation: 'Because C₁ + C₂t is linear in t, it has at most one positive root t* = -x₀/(v₀ + ω₀x₀), so a strong inward push can overshoot once.',
    },
    keywords: ['critically damped', 'b_crit', 'double root', 'fastest return', '19.4'],
  },
  {
    id: 'df-overdamped-oscillations',
    chapterId: 'damped-forced-oscillations',
    order: 5,
    sectionNumber: '19.5',
    title: 'Overdamped oscillations',
    shortDescription:
      'When γ > ω₀ (ζ > 1), heavy drag yields two negative real exponents and slow, non-oscillatory creep dominated by the slower mode r₁.',
    conceptIntro:
      'Submerging a pendulum in thick syrup or installing heavy hydraulic dampers creates an overdamped regime in which viscous friction overwhelms restoring inertia.',
    physicalInterpretation:
      'Two exponential modes decay at different rates: the fast mode e^(r₂t) dies out quickly, leaving the slow mode e^(r₁t) to govern the long tail. Increasing b further actually slows the return because −r₁ ≈ ω₀²/(2γ) = k/b shrinks.',
    mathematicalFormulation: {
      summary:
        'Distinct negative real roots $r_1, r_2 < 0$ combine linearly without trigonometric terms.',
      equations: [
        {
          label: 'Overdamped General Solution',
          latex: '\\begin{aligned} x(t) &= C_1 e^{r_1 t} + C_2 e^{r_2 t} \\\\ r_{1,2} &= -\\gamma \\pm \\sqrt{\\gamma^2 - \\omega_0^2} \\end{aligned}',
          context: 'Both r₁ and r₂ are strictly negative, with |r₁| < γ < |r₂|.',
        },
        {
          label: 'Slow-Mode Asymptotic Rate (γ ≫ ω₀)',
          latex: '|r_1| = \\gamma - \\sqrt{\\gamma^2 - \\omega_0^2} \\approx \\frac{\\omega_0^2}{2\\gamma} = \\frac{k}{b}',
          context: 'In the high-viscosity limit, inertial mass m drops out and spring stiffness balances drag: b v ≈ −k x.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Side-by-side trajectories from the same initial displacement show underdamped ringing, rapid critical settling, and sluggish overdamped creep.',
      diagram: {
        kind: 'df-overdamped',
        caption: 'Overdamped curve (ζ > 1) creeps back more slowly than critical damping due to its small |r₁| tail.',
      },
    },
    workedExample: {
      title: 'Overdamped Decay Roots & Long-Time Tail',
      problem:
        'A $1.0\\text{ kg}$ mass on a $k = 16\\text{ N/m}$ spring has $b = 10\\text{ N}\\cdot\\text{s/m}$. Verify it is overdamped and find the two decay rates $r_1, r_2$.',
      given: ['m = 1.0\\text{ kg}', 'k = 16\\text{ N/m}', 'b = 10\\text{ N}\\cdot\\text{s/m}'],
      steps: [
        {
          explanation: 'Compute $\\omega_0$ and $\\gamma$ to compare $\\gamma$ against $\\omega_0$.',
          math: '\\begin{aligned} \\omega_0 &= \\sqrt{16} = 4.0\\text{ rad/s} \\\\ \\gamma &= \\frac{10}{2(1.0)} = 5.0\\text{ s}^{-1} > \\omega_0 \\end{aligned}',
        },
        {
          explanation: 'Evaluate the characteristic roots $r_{1,2} = -\\gamma \\pm \\sqrt{\\gamma^2 - \\omega_0^2}$.',
          math: '\\begin{aligned} r_{1,2} &= -5.0 \\pm \\sqrt{25 - 16} = -5.0 \\pm 3.0 \\\\ r_1 &= -2.0\\text{ s}^{-1}, \\quad r_2 = -8.0\\text{ s}^{-1} \\end{aligned}',
        },
      ],
      answer: 'Overdamped ($\\zeta = 1.25 > 1$) with roots $r_1 = -2.0\\text{ s}^{-1}$ and $r_2 = -8.0\\text{ s}^{-1}$.',
    },
    simulationId: 'df-damped-regimes',
    checkYourUnderstanding: {
      prompt: 'Why does making damping coefficient b much larger than b_crit slow down the return to equilibrium?',
      options: [
        'Heavy drag restricts velocity so the slow decay rate |r₁| ≈ k/b decreases as b grows',
        'Overdamped systems store extra potential energy in the dashpot',
        'Larger b increases the oscillation frequency ω_d',
        'Because r₂ becomes positive when γ > ω₀',
      ],
      correctIndex: 0,
      explanation: 'At large γ, one root approaches -ω₀²/(2γ) = -k/b, so stronger drag chokes velocity and creates a long creeping tail.',
    },
    keywords: ['overdamped', 'real roots', 'slow decay mode', 'heavy drag', '19.5'],
  },
  {
    id: 'df-logarithmic-decrement',
    chapterId: 'damped-forced-oscillations',
    order: 6,
    sectionNumber: '19.6',
    title: 'Logarithmic decrement',
    shortDescription:
      'The logarithmic decrement δ = ln(x_n / x_{n+1}) = γ T_d measures the fractional decay per oscillation cycle directly from successive peak amplitudes.',
    conceptIntro:
      'When characterizing a real vibrating beam, tuning fork, or building sway in the lab, damping b is rarely known directly; engineers instead measure how successive peak heights shrink over time.',
    physicalInterpretation:
      'Taking the natural logarithm of the ratio of two peaks separated by one damped period T_d isolates the dimensionless exponent γ T_d, giving a clean experimental readout of ζ and γ.',
    mathematicalFormulation: {
      summary:
        'Since consecutive positive peaks occur one period $T_d$ apart, their ratio depends solely on $\\gamma T_d$.',
      equations: [
        {
          label: 'Logarithmic Decrement Definition',
          latex: '\\begin{aligned} \\delta &= \\ln\\left(\\frac{x_n}{x_{n+1}}\\right) = \\gamma T_d \\\\ &= \\frac{1}{N}\\ln\\left(\\frac{x_n}{x_{n+N}}\\right) \\end{aligned}',
          context: 'Averaging across N cycles reduces measurement noise when damping is light.',
        },
        {
          label: 'Exact Relation to Damping Ratio ζ',
          latex: '\\begin{aligned} \\delta &= \\frac{2\\pi \\zeta}{\\sqrt{1 - \\zeta^2}} \\\\ \\zeta &= \\frac{\\delta}{\\sqrt{4\\pi^2 + \\delta^2}} \\end{aligned}',
          context: 'For light damping (ζ ≪ 1), δ ≈ 2π ζ.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Successive crests x₀, x₁, x₂ separated by T_d drop by a constant multiplicative factor e^(−δ) each cycle.',
      diagram: {
        kind: 'df-log-decrement',
        caption: 'Peaks separated by T_d shrink by ratio e^(−δ), yielding δ = (1/N) ln(x₀/x_N).',
      },
    },
    workedExample: {
      title: 'Extracting Damping Ratio from Measured Ringdown Peaks',
      problem:
        'A vibrating cantilever beam starts at peak $x_0 = 8.0\\text{ mm}$ and drops to $x_5 = 2.94\\text{ mm}$ after $N = 5$ full cycles. Find the logarithmic decrement $\\delta$ and damping ratio $\\zeta$.',
      given: ['x_0 = 8.0\\text{ mm}', 'x_5 = 2.94\\text{ mm}', 'N = 5'],
      steps: [
        {
          explanation: 'Compute $\\delta$ using the $N$-cycle logarithmic ratio.',
          math: '\\begin{aligned} \\delta &= \\frac{1}{5}\\ln\\left(\\frac{8.0}{2.94}\\right) \\\\ &= \\frac{\\ln(2.721)}{5} \\approx 0.200 \\end{aligned}',
        },
        {
          explanation: 'Convert $\\delta$ to damping ratio $\\zeta$.',
          math: '\\begin{aligned} \\zeta &= \\frac{0.200}{\\sqrt{4\\pi^2 + 0.200^2}} \\\\ &\\approx \\frac{0.200}{6.286} \\approx 0.0318 \\end{aligned}',
        },
      ],
      answer: '$\\delta \\approx 0.200$ and $\\zeta \\approx 0.0318$ ($3.18\\%$ critical damping).',
    },
    simulationId: 'df-decrement-q',
    checkYourUnderstanding: {
      prompt: 'If peak displacement drops by a factor of e after 10 full oscillation cycles, what is the logarithmic decrement δ?',
      options: ['0.10', '1.0', '2π / 10', '10'],
      correctIndex: 0,
      explanation: 'δ = (1/10) ln(e) = 1/10 = 0.10.',
    },
    keywords: ['logarithmic decrement', 'peak ratio', 'ringdown', 'damping ratio', '19.6'],
  },
  {
    id: 'df-quality-factor',
    chapterId: 'damped-forced-oscillations',
    order: 7,
    sectionNumber: '19.7',
    title: 'Quality factor',
    shortDescription:
      'The quality factor Q = 2π (energy stored / energy lost per cycle) = ω₀/(2γ) measures how sharply resonant and lightly damped an oscillator is.',
    conceptIntro:
      'Pendulum clocks have Q ~ 10², quartz wristwatches achieve Q ~ 10⁴–10⁵, and superconducting microwave cavities exceed Q ~ 10¹⁰. A high Q means negligible fractional energy loss per cycle.',
    physicalInterpretation:
      'Equivalently, Q counts roughly how many radians of phase (or Q/π cycles) elapse before stored mechanical energy decays by 1/e. High Q oscillators ring for many cycles and display razor-sharp resonance peaks.',
    mathematicalFormulation: {
      summary:
        'For any lightly damped oscillator, energetic, temporal, and frequency-domain definitions of $Q$ coincide closely.',
      equations: [
        {
          label: 'Energy & Parameter Definitions of Q',
          latex: '\\begin{aligned} Q &= 2\\pi\\frac{E}{\\Delta E_{\\text{cycle}}} \\\\ &\\approx \\frac{\\omega_0}{2\\gamma} = \\frac{1}{2\\zeta} = \\omega_0\\tau \\end{aligned}',
          context: 'Energy relaxation time is τ = Q / ω₀, and amplitude decay time is 2Q / ω₀.',
        },
        {
          label: 'Link to Logarithmic Decrement',
          latex: 'Q \\approx \\frac{\\pi}{\\delta} \\qquad (\\zeta \\ll 1)',
          context: 'Measuring δ immediately yields Q ≈ π/δ for weakly damped systems.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Comparing low-Q vs. high-Q ringdowns and their corresponding energy decay τ = Q/ω₀ illustrates why high-Q resonators sustain many oscillations.',
      diagram: {
        kind: 'df-quality-factor',
        caption: 'High Q corresponds to slow fractional energy loss per cycle and long ringdown τ = Q/ω₀.',
      },
    },
    workedExample: {
      title: 'Quality Factor of a Quartz Resonator',
      problem:
        'A quartz resonator oscillating at $f_0 = 32\\,768\\text{ Hz}$ has an energy decay time constant $\\tau = 0.25\\text{ s}$. Calculate its quality factor $Q$ and energy lost per cycle.',
      given: ['f_0 = 32\\,768\\text{ Hz}', '\\tau = 0.25\\text{ s}'],
      steps: [
        {
          explanation: 'Compute $\\omega_0 = 2\\pi f_0$ and multiply by energy decay time $\\tau$.',
          math: '\\begin{aligned} Q &= \\omega_0\\tau = 2\\pi(32\\,768)(0.25) \\\\ &\\approx 5.15 \\times 10^4 \\end{aligned}',
        },
        {
          explanation: 'Invert $Q = 2\\pi E / \\Delta E_{\\text{cycle}}$ to find fractional loss per cycle.',
          math: '\\begin{aligned} \\frac{\\Delta E_{\\text{cycle}}}{E} &= \\frac{2\\pi}{Q} \\\\ &\\approx 1.22 \\times 10^{-4} \\;\\;(0.0122\\%) \\end{aligned}',
        },
      ],
      answer: '$Q \\approx 5.15 \\times 10^4$; only $0.0122\\%$ of stored energy is lost per cycle.',
    },
    simulationId: 'df-decrement-q',
    checkYourUnderstanding: {
      prompt: 'Approximately how many full oscillation cycles does a high-Q oscillator complete while its mechanical energy drops to 1/e of its initial value?',
      options: ['Q / (2π) cycles', '2π Q cycles', 'Q² cycles', 'π / Q cycles'],
      correctIndex: 0,
      explanation: 'Since τ = Q / ω₀ = Q T₀ / (2π), the number of cycles during one energy relaxation time τ is τ / T₀ = Q / (2π).',
    },
    keywords: ['quality factor', 'Q factor', 'energy per cycle', 'resonance sharpness', '19.7'],
  },
  {
    id: 'df-forced-harmonic-oscillations',
    chapterId: 'damped-forced-oscillations',
    order: 8,
    sectionNumber: '19.8',
    title: 'Forced harmonic oscillations',
    shortDescription:
      'Applying a periodic external force F(t) = F₀ cos(ωt) drives an oscillator into sustained vibration governed by an inhomogeneous linear ODE.',
    conceptIntro:
      'Without continuous external forcing, every real damped oscillator eventually stops. Acoustic speakers, skyscrapers in periodic wind vortices, and seismic sensors are all driven damped oscillators.',
    physicalInterpretation:
      'The external driver injects energy at driving frequency ω while the damper drains energy. By linearity, the general motion is the superposition of the decaying homogeneous solution (transient) and a particular solution oscillating at ω.',
    mathematicalFormulation: {
      summary:
        'Adding sinusoidal drive $F_0\\cos(\\omega t)$ gives an inhomogeneous linear equation solved by complex phasors.',
      equations: [
        {
          label: 'Driven Damped Equation of Motion',
          latex: '\\ddot{x} + 2\\gamma\\dot{x} + \\omega_0^2 x = \\frac{F_0}{m}\\cos(\\omega t)',
          context: 'Superposition splits the solution cleanly: x(t) = x_tr(t) + x_ss(t).',
        },
        {
          label: 'Complex Phasor Ansatz',
          latex: '\\begin{aligned} \\tilde{x}(t) &= \\tilde{A} e^{i\\omega t} \\\\ \\tilde{A} &= \\frac{F_0/m}{(\\omega_0^2 - \\omega^2) + i(2\\gamma\\omega)} \\end{aligned}',
          context: 'Taking x_ss(t) = Re[x̃(t)] gives both steady amplitude and phase lag in one step.',
        },
      ],
    },
    visualExplanation: {
      description:
        'A harmonic exciter applies F₀ cos(ωt) to the spring-mass-damper system, yielding a steady oscillation at the drive frequency ω.',
      diagram: {
        kind: 'df-forced-oscillations',
        caption: 'External harmonic driver F₀ cos(ωt) continuously supplies energy against viscous damping b.',
      },
    },
    workedExample: {
      title: 'Setting Up the Driven Equation & Driving Acceleration Scale',
      problem:
        'A $2.5\\text{ kg}$ shaker table ($k = 40\\text{ N/m}$, $b = 2.0\\text{ N}\\cdot\\text{s/m}$) is driven by $F(t) = 15\\cos(6.0 t)\\text{ N}$. Identify $\\omega_0$, $\\gamma$, and $F_0/m$.',
      given: ['m = 2.5\\text{ kg}', 'k = 40\\text{ N/m}', 'b = 2.0\\text{ N}\\cdot\\text{s/m}', 'F_0 = 15\\text{ N}'],
      steps: [
        {
          explanation: 'Compute natural frequency $\\omega_0$ and damping rate $\\gamma$.',
          math: '\\begin{aligned} \\omega_0 &= \\sqrt{\\frac{40}{2.5}} = 4.0\\text{ rad/s} \\\\ \\gamma &= \\frac{2.0}{2(2.5)} = 0.40\\text{ s}^{-1} \\end{aligned}',
        },
        {
          explanation: 'Divide driving amplitude by mass to form the inhomogeneous forcing term.',
          math: '\\begin{aligned} \\frac{F_0}{m} &= \\frac{15}{2.5} = 6.0\\text{ m/s}^2 \\\\ \\ddot{x} &+ 0.80\\dot{x} + 16 x = 6.0\\cos(6.0 t) \\end{aligned}',
        },
      ],
      answer: '$\\omega_0 = 4.0\\text{ rad/s}$, $\\gamma = 0.40\\text{ s}^{-1}$, and forcing amplitude $F_0/m = 6.0\\text{ m/s}^2$.',
    },
    simulationId: 'df-forced-resonance',
    checkYourUnderstanding: {
      prompt: 'After all transients die away, at what angular frequency does a linearly damped oscillator driven by F₀ cos(ωt) oscillate?',
      options: [
        'At the driving frequency ω',
        'At the undamped natural frequency ω₀',
        'At the damped natural frequency ω_d',
        'At the beat frequency |ω − ω₀|',
      ],
      correctIndex: 0,
      explanation: 'The steady-state particular solution always locks to the external driving frequency ω, regardless of ω₀ or ω_d.',
    },
    keywords: ['forced oscillations', 'driven oscillator', 'inhomogeneous ODE', 'phasor', '19.8'],
  },
  {
    id: 'df-steady-state-response',
    chapterId: 'damped-forced-oscillations',
    order: 9,
    sectionNumber: '19.9',
    title: 'Steady-state response',
    shortDescription:
      'Once transients decay (t ≫ 1/γ), the oscillator settles into a unique periodic steady state x_ss(t) = A(ω) cos(ωt − φ) independent of initial conditions.',
    conceptIntro:
      'No matter how a driven oscillator is initially displaced or struck, friction erases memory of its starting state over a few decay times 1/γ, leaving a universal steady oscillation.',
    physicalInterpretation:
      'In the low-frequency limit ω ≪ ω₀, the spring dominates and A ≈ F₀/k (quasi-static stretch). In the high-frequency limit ω ≫ ω₀, inertia dominates and A ≈ F₀/(mω²) falls off rapidly.',
    mathematicalFormulation: {
      summary:
        'Taking the modulus of the complex phasor amplitude yields the steady-state amplitude $A(\\omega)$.',
      equations: [
        {
          label: 'Steady-State Amplitude & Trajectory',
          latex: '\\begin{aligned} x_{\\text{ss}}(t) &= A(\\omega)\\cos(\\omega t - \\phi) \\\\ A(\\omega) &= \\frac{F_0 / m}{\\sqrt{(\\omega_0^2 - \\omega^2)^2 + (2\\gamma\\omega)^2}} \\end{aligned}',
          context: 'Notice that A(ω) scales linearly with F₀ and depends on ω, ω₀, and γ — never on x₀ or v₀.',
        },
        {
          label: 'Asymptotic Limits of A(ω)',
          latex: '\\begin{aligned} A(\\omega \\to 0) &= \\frac{F_0}{k} \\\\ A(\\omega \\gg \\omega_0) &\\approx \\frac{F_0}{m\\omega^2} \\end{aligned}',
          context: 'Stiffness controls low-frequency motion; mass controls high-frequency isolation.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Steady-state sinusoidal response x_ss(t) oscillates at drive frequency ω with constant amplitude A(ω) and phase lag φ behind the driving force.',
      diagram: {
        kind: 'df-steady-state',
        caption: 'Steady-state x_ss(t) matches the driver period 2π/ω with fixed amplitude A(ω) and phase lag φ.',
      },
    },
    workedExample: {
      title: 'Steady-State Amplitude Away from Resonance',
      problem:
        'Using the shaker from 19.8 ($m = 2.5\\text{ kg}$, $\\omega_0 = 4.0\\text{ rad/s}$, $\\gamma = 0.40\\text{ s}^{-1}$, $F_0 = 15\\text{ N}$ driven at $\\omega = 6.0\\text{ rad/s}$), find its steady-state amplitude $A$.',
      given: ['F_0/m = 6.0\\text{ m/s}^2', '\\omega_0 = 4.0\\text{ rad/s}', '\\gamma = 0.40\\text{ s}^{-1}', '\\omega = 6.0\\text{ rad/s}'],
      steps: [
        {
          explanation: 'Evaluate $(\\omega_0^2 - \\omega^2)$ and $(2\\gamma\\omega)$.',
          math: '\\begin{aligned} \\omega_0^2 - \\omega^2 &= 16 - 36 = -20\\text{ s}^{-2} \\\\ 2\\gamma\\omega &= 2(0.40)(6.0) = 4.8\\text{ s}^{-1} \\end{aligned}',
        },
        {
          explanation: 'Compute the denominator square root and steady amplitude $A$.',
          math: '\\begin{aligned} A &= \\frac{6.0}{\\sqrt{(-20)^2 + 4.8^2}} \\\\ &= \\frac{6.0}{\\sqrt{423.04}} \\approx 0.292\\text{ m} \\end{aligned}',
        },
      ],
      answer: 'The steady-state amplitude is $A \\approx 0.292\\text{ m}$.',
    },
    simulationId: 'df-forced-resonance',
    checkYourUnderstanding: {
      prompt: 'If a driven oscillator in steady state is disturbed by giving the mass a brief impulse, what happens long after the impulse?',
      options: [
        'It returns to the exact same steady-state amplitude A(ω) and phase φ',
        'Its steady-state amplitude increases permanently',
        'Its oscillation frequency shifts permanently to ω_d',
        'The phase lag φ reverses sign permanently',
      ],
      correctIndex: 0,
      explanation: 'Any perturbation excites a homogeneous transient that decays exponentially as e^(-γt), restoring the exact same steady state.',
    },
    keywords: ['steady-state response', 'amplitude formula', 'asymptotic limits', '19.9'],
  },
  {
    id: 'df-transient-response',
    chapterId: 'damped-forced-oscillations',
    order: 10,
    sectionNumber: '19.10',
    title: 'Transient response',
    shortDescription:
      'During the first few decay times t ≲ 3/γ, total motion x(t) = x_tr(t) + x_ss(t) blends decaying natural oscillations at ω_d with the driven steady state at ω.',
    conceptIntro:
      'When you flip on a motor or hit a tuning key, the system cannot jump instantaneously to the steady-state amplitude and phase; the homogeneous transient bridges the gap between initial conditions (x₀, v₀) and the long-time steady state.',
    physicalInterpretation:
      'Because x_tr and x_ss oscillate at different frequencies (ω_d vs. ω), they initially interfere constructively and destructively—producing temporary beats or startup overshoot even when starting from rest at x₀ = 0, v₀ = 0.',
    mathematicalFormulation: {
      summary:
        'Total displacement sums the decaying free solution and the steady-state sinusoid, fixing $C_1, C_2$ at $t = 0$.',
      equations: [
        {
          label: 'Complete Driven Solution',
          latex: '\\begin{aligned} x(t) &= \\underbrace{e^{-\\gamma t}\\big(C_1\\cos\\omega_d t + C_2\\sin\\omega_d t\\big)}_{x_{\\text{tr}}(t)} \\\\ &\\quad + \\underbrace{A\\cos(\\omega t - \\phi)}_{x_{\\text{ss}}(t)} \\end{aligned}',
          context: 'At t = 0, x_tr(0) = x₀ − x_ss(0) and v_tr(0) = v₀ − v_ss(0).',
        },
        {
          label: 'Zero-State Startup Envelope (at Resonance)',
          latex: '\\begin{aligned} x(t) &\\approx A_{\\text{res}}(1 - e^{-\\gamma t})\\sin(\\omega_0 t) \\\\ &\\quad (x_0 = 0,\\; v_0 = 0) \\end{aligned}',
          context: 'Starting from rest at resonance, amplitude grows smoothly from 0 toward A_res with time constant 1/γ.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Plotting x_tr(t), x_ss(t), and their sum x(t) reveals temporary modulation and overshoot during startup before x(t) merges seamlessly onto x_ss(t).',
      diagram: {
        kind: 'df-transient-response',
        caption: 'Total displacement x(t) starts at (x₀, v₀) via decaying transient x_tr(t) before locking onto x_ss(t).',
      },
    },
    workedExample: {
      title: 'Initial Transient Constants from Zero Initial State',
      problem:
        'A driven underdamped oscillator starts from rest at $x(0) = 0, v(0) = 0$ while its steady-state solution satisfies $x_{\\text{ss}}(0) = +0.10\\text{ m}$ and $\\dot{x}_{\\text{ss}}(0) = 0$. Find $x_{\\text{tr}}(0)$ and $\\dot{x}_{\\text{tr}}(0)$.',
      given: ['x(0) = 0', '\\dot{x}(0) = 0', 'x_{\\text{ss}}(0) = 0.10\\text{ m}', '\\dot{x}_{\\text{ss}}(0) = 0'],
      steps: [
        {
          explanation: 'Enforce $x(0) = x_{\\text{tr}}(0) + x_{\\text{ss}}(0) = 0$.',
          math: 'x_{\\text{tr}}(0) = 0 - 0.10 = -0.10\\text{ m}',
        },
        {
          explanation: 'Enforce $\\dot{x}(0) = \\dot{x}_{\\text{tr}}(0) + \\dot{x}_{\\text{ss}}(0) = 0$.',
          math: '\\dot{x}_{\\text{tr}}(0) = 0 - 0 = 0\\text{ m/s}',
        },
      ],
      answer: '$x_{\\text{tr}}(0) = -0.10\\text{ m}$ and $\\dot{x}_{\\text{tr}}(0) = 0\\text{ m/s}$ so the sum begins smoothly from rest.',
    },
    simulationId: 'df-forced-resonance',
    checkYourUnderstanding: {
      prompt: 'When an oscillator starts completely at rest (x₀ = 0, v₀ = 0) and a periodic force turns on, why can temporary beating appear at early times?',
      options: [
        'Because x_tr at frequency ω_d must cancel x_ss at frequency ω at t = 0, and the two frequencies interfere as x_tr decays',
        'Because the spring constant k oscillates at early times',
        'Because friction turns positive during the first cycle',
        'Beating only appears if ω = ω₀ exactly',
      ],
      correctIndex: 0,
      explanation: 'At t = 0, x_tr = -x_ss ≠ 0, so the transient mode at ω_d coexists with the forced mode at ω until e^(-γt) damps the transient away.',
    },
    keywords: ['transient response', 'startup beats', 'initial conditions', 'homogeneous solution', '19.10'],
  },
  {
    id: 'df-resonance',
    chapterId: 'damped-forced-oscillations',
    order: 11,
    sectionNumber: '19.11',
    title: 'Resonance',
    shortDescription:
      'Amplitude peaks sharply near the natural frequency at ω_res = √(ω₀² − 2γ²), with peak magnification proportional to the quality factor Q.',
    conceptIntro:
      'Pushing a playground swing in sync with its natural rhythm builds dramatic motion from gentle pushes. The same resonance phenomenon enables radio tuners and MRI coils—and can shatter bridges or glassware if unmitigated.',
    physicalInterpretation:
      'Damping slightly lowers the amplitude-resonance frequency ω_res below ω₀ because the denominator has a γ²ω² term. By contrast, velocity amplitude v_max = ω A(ω) peaks at exactly ω = ω₀.',
    mathematicalFormulation: {
      summary:
        'Minimizing $g(\\omega) = (\\omega_0^2 - \\omega^2)^2 + 4\\gamma^2\\omega^2$ with respect to $\\omega^2$ locates the exact amplitude resonance peak.',
      equations: [
        {
          label: 'Amplitude Resonance Frequency & Peak',
          latex: '\\begin{aligned} \\omega_{\\text{res}} &= \\sqrt{\\omega_0^2 - 2\\gamma^2} \\quad (\\zeta < 1/\\sqrt{2}) \\\\ A_{\\max} &= \\frac{F_0/m}{2\\gamma\\sqrt{\\omega_0^2 - \\gamma^2}} \\\\ &\\approx Q\\frac{F_0}{k} \\end{aligned}',
          context: 'For ζ ≥ 1/√2, amplitude decreases monotonically from ω = 0 with no resonance peak.',
        },
        {
          label: 'Velocity Resonance Peak',
          latex: '\\begin{aligned} \\omega_{\\text{vel,res}} &= \\omega_0 \\\\ v_{\\max} &= \\frac{F_0}{b} \\end{aligned}',
          context: 'At ω = ω₀, inertia and spring forces cancel exactly, leaving only damper resistance b.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Plotting steady-state amplitude A(ω) for multiple damping ratios shows a tall sharp peak near ω₀ for high Q and a flattened, lower-frequency peak as γ rises.',
      diagram: {
        kind: 'df-resonance',
        caption: 'Amplitude curves A(ω): high-Q oscillators peak steeply near ω₀ with magnification ≈ Q(F₀/k).',
      },
    },
    workedExample: {
      title: 'Amplitude Magnification at Resonance',
      problem:
        'A lightly damped MEMS resonator ($k = 200\\text{ N/m}$, $Q = 40$) is driven by a tiny periodic force $F_0 = 0.050\\text{ N}$ near $\\omega_0$. Compare static deflection $F_0/k$ with the resonance amplitude $A_{\\max}$.',
      given: ['k = 200\\text{ N/m}', 'Q = 40', 'F_0 = 0.050\\text{ N}'],
      steps: [
        {
          explanation: 'Compute static deflection $A_{\\text{static}} = F_0/k$.',
          math: '\\begin{aligned} A_{\\text{static}} &= \\frac{0.050}{200} \\\\ &= 2.50 \\times 10^{-4}\\text{ m} = 0.250\\text{ mm} \\end{aligned}',
        },
        {
          explanation: 'Scale by the quality factor $Q = 40$ for light damping ($\\gamma \\ll \\omega_0$).',
          math: '\\begin{aligned} A_{\\max} &\\approx Q\\,A_{\\text{static}} \\\\ &= 40(0.250\\text{ mm}) = 10.0\\text{ mm} \\end{aligned}',
        },
      ],
      answer: 'Static deflection is $0.250\\text{ mm}$, magnified $40\\times$ to $10.0\\text{ mm}$ at resonance.',
    },
    simulationId: 'df-forced-resonance',
    checkYourUnderstanding: {
      prompt: 'For a moderately damped oscillator with ζ = 0.30, how does the amplitude-resonance frequency ω_res compare to ω₀ and ω_d?',
      options: [
        'ω_res < ω_d < ω₀',
        'ω_d < ω_res < ω₀',
        'ω_res = ω₀ exactly',
        'ω_res > ω₀',
      ],
      correctIndex: 0,
      explanation: 'Since ω_res = √(ω₀² − 2γ²), ω_d = √(ω₀² − γ²), and ω₀ = √(ω₀²), we always have ω_res < ω_d < ω₀.',
    },
    keywords: ['resonance', 'resonance frequency', 'magnification', 'quality factor', '19.11'],
  },
  {
    id: 'df-phase-difference',
    chapterId: 'damped-forced-oscillations',
    order: 12,
    sectionNumber: '19.12',
    title: 'Phase difference',
    shortDescription:
      'Displacement always lags the driving force by phase angle φ ∈ (0, π), passing smoothly through φ = π/2 (90°) right at ω = ω₀.',
    conceptIntro:
      'Push a heavy pendulum slowly back and forth and it moves in step with your hand. Shake it far faster than its natural frequency and it actually moves opposite to your hand!',
    physicalInterpretation:
      'At ω ≪ ω₀, displacement is in phase with the driver (φ → 0°). At exact natural frequency ω = ω₀, displacement lags the driver by 90° so velocity is perfectly in phase with force. Above ω₀, φ approaches 180° (anti-phase).',
    mathematicalFormulation: {
      summary:
        'Using the two-argument arctangent resolves the quadrant of $\\phi \\in (0, \\pi)$ continuously across $\\omega = \\omega_0$.',
      equations: [
        {
          label: 'Steady-State Phase Lag Formula',
          latex: '\\begin{aligned} \\tan\\phi &= \\frac{2\\gamma\\omega}{\\omega_0^2 - \\omega^2} \\\\ \\phi &= \\operatorname{atan2}(2\\gamma\\omega,\\; \\omega_0^2 - \\omega^2) \\end{aligned}',
          context: 'Using atan2 avoids sign jumps when ω crosses ω₀.',
        },
        {
          label: 'Three Characteristic Phase Regimes',
          latex: '\\begin{aligned} \\phi(\\omega \\ll \\omega_0) &\\to 0, \\qquad \\phi(\\omega_0) = \\frac{\\pi}{2} \\\\ \\phi(\\omega \\gg \\omega_0) &\\to \\pi \\end{aligned}',
          context: 'Lower damping makes the transition from 0° to 180° steeper across ω₀.',
        },
      ],
    },
    visualExplanation: {
      description:
        'The phase-lag curves φ(ω) sweep from 0° to 180° through the universal pivot point (ω/ω₀ = 1, φ = 90°), becoming step-like at high Q.',
      diagram: {
        kind: 'df-phase-difference',
        caption: 'All damping curves cross φ = 90° at ω = ω₀, transitioning from in-phase (0°) to out-of-phase (180°).',
      },
    },
    workedExample: {
      title: 'Determining Phase Lag Above Natural Frequency',
      problem:
        'An oscillator with $\\omega_0 = 10\\text{ rad/s}$ and $\\gamma = 1.5\\text{ s}^{-1}$ is driven at $\\omega = 12\\text{ rad/s}$. Find the phase lag $\\phi$ in degrees.',
      given: ['\\omega_0 = 10\\text{ rad/s}', '\\gamma = 1.5\\text{ s}^{-1}', '\\omega = 12\\text{ rad/s}'],
      steps: [
        {
          explanation: 'Compute the imaginary and real denominator parts $2\\gamma\\omega$ and $\\omega_0^2 - \\omega^2$.',
          math: '\\begin{aligned} 2\\gamma\\omega &= 2(1.5)(12) = 36\\text{ s}^{-1} \\\\ \\omega_0^2 - \\omega^2 &= 100 - 144 = -44\\text{ s}^{-2} \\end{aligned}',
        },
        {
          explanation: 'Since $\\omega_0^2 - \\omega^2 < 0$, $\\phi$ lies in the second quadrant ($90^\\circ < \\phi < 180^\\circ$).',
          math: '\\begin{aligned} \\phi &= \\operatorname{atan2}(36, -44) \\\\ &= 180^\\circ - \\arctan\\!\\left(\\frac{36}{44}\\right) \\approx 140.7^\\circ \\end{aligned}',
        },
      ],
      answer: 'Displacement lags the driving force by $\\phi \\approx 140.7^\\circ$.',
    },
    simulationId: 'df-forced-resonance',
    checkYourUnderstanding: {
      prompt: 'When a driven oscillator operates right at its undamped natural frequency ω = ω₀, what is the phase relationship between driving force F(t) and velocity v(t)?',
      options: [
        'Velocity is exactly in phase with the driving force (0° lag)',
        'Velocity lags the driving force by 90°',
        'Velocity leads the driving force by 180°',
        'Velocity lags the driving force by 45°',
      ],
      correctIndex: 0,
      explanation: 'At ω = ω₀, displacement lags force by 90° (cos(ωt − π/2) = sin ωt), so velocity v = dx/dt ∝ cos(ωt) is strictly in phase with F(t)!',
    },
    keywords: ['phase difference', 'phase lag', '90 degrees', 'in-phase velocity', '19.12'],
  },
  {
    id: 'df-power-absorption',
    chapterId: 'damped-forced-oscillations',
    order: 13,
    sectionNumber: '19.13',
    title: 'Power absorption',
    shortDescription:
      'Average power absorbed from the driver, ⟨P⟩ = ½ F₀ ω A sin φ, balances viscous dissipation and peaks sharply at ω = ω₀.',
    conceptIntro:
      'In steady state, total cycle-averaged mechanical energy remains constant because every joule delivered by the external driver is drained by the dashpot.',
    physicalInterpretation:
      'Only the velocity component in phase with F(t) transfers net work per cycle. That is why ⟨P⟩ contains sin φ and achieves its exact maximum ⟨P⟩_max = F₀²/(2b) when φ = 90° at ω = ω₀.',
    mathematicalFormulation: {
      summary:
        'Averaging $P(t) = F(t)\\dot{x}(t)$ over one full period $2\\pi/\\omega$ yields the absorbed power spectrum.',
      equations: [
        {
          label: 'Cycle-Averaged Power Absorbed',
          latex: '\\begin{aligned} \\langle P(\\omega)\\rangle &= \\frac{1}{2}F_0\\omega A(\\omega)\\sin\\phi \\\\ &= \\frac{F_0^2}{2m}\\frac{2\\gamma\\omega^2}{(\\omega_0^2 - \\omega^2)^2 + (2\\gamma\\omega)^2} \\end{aligned}',
          context: 'At ω = ω₀, sin φ = 1 and ⟨P⟩_max = F₀² / (2b).',
        },
        {
          label: 'Lorentzian Power Approximation & FWHM Bandwidth',
          latex: '\\begin{aligned} \\langle P(\\omega)\\rangle &\\approx \\langle P\\rangle_{\\max}\\frac{\\gamma^2}{(\\omega - \\omega_0)^2 + \\gamma^2} \\\\ \\Delta\\omega_{\\text{FWHM}} &= 2\\gamma = \\frac{\\omega_0}{Q} \\end{aligned}',
          context: 'Half-power frequencies satisfy |ω − ω₀| ≈ γ, defining bandwidth Δω = ω₀/Q.',
        },
      ],
    },
    visualExplanation: {
      description:
        'The Lorentzian power absorption curve ⟨P(ω)⟩ peaks symmetrically at ω = ω₀ with full-width at half-maximum Δω = 2γ.',
      diagram: {
        kind: 'df-power-absorption',
        caption: 'Power absorption peaks at ω = ω₀ with peak F₀²/(2b) and half-power bandwidth Δω = 2γ = ω₀/Q.',
      },
    },
    workedExample: {
      title: 'Peak Power Absorption and Half-Power Bandwidth',
      problem:
        'A $0.50\\text{ kg}$ speaker cone with $k = 200\\text{ N/m}$ and $b = 1.0\\text{ N}\\cdot\\text{s/m}$ is driven with $F_0 = 4.0\\text{ N}$. Find the resonance frequency $\\omega_0$, peak average power $\\langle P\\rangle_{\\max}$, and bandwidth $\\Delta\\omega$.',
      given: ['m = 0.50\\text{ kg}', 'k = 200\\text{ N/m}', 'b = 1.0\\text{ N}\\cdot\\text{s/m}', 'F_0 = 4.0\\text{ N}'],
      steps: [
        {
          explanation: 'Compute natural frequency $\\omega_0$ and damping rate $\\gamma$.',
          math: '\\begin{aligned} \\omega_0 &= \\sqrt{\\frac{200}{0.50}} = 20\\text{ rad/s} \\\\ \\gamma &= \\frac{1.0}{2(0.50)} = 1.0\\text{ s}^{-1} \\end{aligned}',
        },
        {
          explanation: 'Compute peak average power at $\\omega = \\omega_0$ and FWHM bandwidth.',
          math: '\\begin{aligned} \\langle P\\rangle_{\\max} &= \\frac{F_0^2}{2b} = \\frac{16}{2.0} = 8.0\\text{ W} \\\\ \\Delta\\omega &= 2\\gamma = 2.0\\text{ rad/s} \\end{aligned}',
        },
      ],
      answer: '$\\omega_0 = 20\\text{ rad/s}$, $\\langle P\\rangle_{\\max} = 8.0\\text{ W}$, and $\\Delta\\omega = 2.0\\text{ rad/s}$ ($Q = 10$).',
    },
    simulationId: 'df-power-impedance',
    checkYourUnderstanding: {
      prompt: 'At the half-power frequencies where ⟨P⟩ drops to ½ ⟨P⟩_max, what is the phase lag φ between displacement and force?',
      options: [
        '45° below ω₀ and 135° above ω₀',
        '30° below ω₀ and 150° above ω₀',
        '0° below ω₀ and 180° above ω₀',
        '60° below ω₀ and 120° above ω₀',
      ],
      correctIndex: 0,
      explanation: 'Since ⟨P⟩ = ⟨P⟩_max sin²φ (or cos²θ_v), ⟨P⟩ = ½ ⟨P⟩_max when sin φ = 1/√2, i.e., φ = 45° or 135°.',
    },
    keywords: ['power absorption', 'Lorentzian', 'bandwidth', 'FWHM', 'half-power', '19.13'],
  },
  {
    id: 'df-frequency-response',
    chapterId: 'damped-forced-oscillations',
    order: 14,
    sectionNumber: '19.14',
    title: 'Frequency response',
    shortDescription:
      'Normalized frequency response H(iω) maps amplitude gain A/A_static and phase φ across frequency ratio u = ω/ω₀, revealing low-pass isolation and resonant gain.',
    conceptIntro:
      'Mechanical engineers characterize mounts, seismometers, and acoustic filters via dimensionless frequency-response plots (Bode magnitude and phase) rather than repeating calculations for every force level.',
    physicalInterpretation:
      'Dividing amplitude by static stretch A_st = F₀/k expresses magnification purely in terms of frequency ratio u = ω/ω₀ and damping ratio ζ. Seismic isolation requires operating at u > √2 so transmissibility drops below 1.',
    mathematicalFormulation: {
      summary:
        'Writing $u = \\omega/\\omega_0$ and $\\zeta = \\gamma/\\omega_0$ collapses all linear oscillators onto universal transfer-function curves.',
      equations: [
        {
          label: 'Dimensionless Transfer Magnitude & Phase',
          latex: '\\begin{aligned} |H(u)| = \\frac{A(\\omega)}{F_0/k} &= \\frac{1}{\\sqrt{(1 - u^2)^2 + (2\\zeta u)^2}} \\\\ \\phi(u) &= \\operatorname{atan2}(2\\zeta u,\\; 1 - u^2) \\end{aligned}',
          context: 'At u = 1, the magnification equals |H(1)| = 1/(2ζ) = Q.',
        },
        {
          label: 'High-Frequency Roll-Off',
          latex: '|H(u)| \\approx u^{-2} \\qquad (u \\gg 1)',
          context: 'On a log-log plot, amplitude attenuates at −40 dB per decade above resonance.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Stacked magnitude |H(u)| and phase φ(u) Bode response plots illustrate resonance magnification at u ≈ 1 and −40 dB/decade attenuation for u ≫ 1.',
      diagram: {
        kind: 'df-frequency-response',
        caption: 'Universal frequency response |H(u)| and phase φ(u) versus normalized frequency u = ω/ω₀.',
      },
    },
    workedExample: {
      title: 'Vibration Isolation Attenuation Factor',
      problem:
        'An optical table with natural frequency $f_0 = 2.0\\text{ Hz}$ and $\\zeta = 0.10$ experiences floor vibration at $f = 10\\text{ Hz}$. Calculate its dimensionless frequency response $|H(u)|$.',
      given: ['u = f/f_0 = 10/2.0 = 5.0', '\\zeta = 0.10'],
      steps: [
        {
          explanation: 'Evaluate $(1 - u^2)$ and $(2\\zeta u)$.',
          math: '\\begin{aligned} 1 - u^2 &= 1 - 25 = -24 \\\\ 2\\zeta u &= 2(0.10)(5.0) = 1.0 \\end{aligned}',
        },
        {
          explanation: 'Compute normalized magnification $|H(5.0)|$.',
          math: '\\begin{aligned} |H(5.0)| &= \\frac{1}{\\sqrt{(-24)^2 + 1.0^2}} \\\\ &= \\frac{1}{\\sqrt{577}} \\approx 0.0416 \\;\\;(-27.6\\text{ dB}) \\end{aligned}',
        },
      ],
      answer: 'The normalized amplitude gain is $|H| \\approx 0.0416$ (about $95.8\\%$ attenuation).',
    },
    simulationId: 'df-power-impedance',
    checkYourUnderstanding: {
      prompt: 'For a lightly damped machine mount, above what frequency ratio u = ω/ω₀ does the steady-state amplitude fall below the static deflection F₀/k?',
      options: ['u > √2 ≈ 1.414', 'u > 1', 'u > 2', 'u > 0.5'],
      correctIndex: 0,
      explanation: 'Setting (1 − u²)² = 1 gives u² = 2, so for ζ ≪ 1 attenuation |H| < 1 begins above u = √2.',
    },
    keywords: ['frequency response', 'transfer function', 'Bode plot', 'vibration isolation', '19.14'],
  },
  {
    id: 'df-mechanical-impedance',
    chapterId: 'damped-forced-oscillations',
    order: 15,
    sectionNumber: '19.15',
    title: 'Mechanical impedance',
    shortDescription:
      'Complex mechanical impedance Z_m = F̃ / ṽ = R_m + i(ωm − k/ω) generalizes Ohm’s law to mechanics, unifying resistance, inertial reactance, and stiffness reactance.',
    conceptIntro:
      'Just as AC circuits oppose current via complex impedance Z = R + i(ωL − 1/(ωC)), mechanical oscillators oppose velocity via complex mechanical impedance Z_m = R_m + i X_m.',
    physicalInterpretation:
      'Mechanical resistance R_m = b dissipates real power, inertial mass m resists rapid acceleration (+iωm, velocity lags force), and spring compliance resists slow displacement (−ik/ω, velocity leads force). At resonance, reactances cancel completely (X_m = 0).',
    mathematicalFormulation: {
      summary:
        'Expressing the steady-state force-to-velocity ratio in phasor space yields impedance magnitude $|Z_m|$ and power factor $\\cos\\theta_v$.',
      equations: [
        {
          label: 'Complex Mechanical Impedance',
          latex: '\\begin{aligned} Z_m &= \\frac{\\tilde{F}}{\\tilde{v}} = R_m + i X_m \\\\ R_m &= b, \\qquad X_m = \\omega m - \\frac{k}{\\omega} \\end{aligned}',
          context: 'Units of mechanical impedance are N·s/m (kg/s), called mechanical ohms.',
        },
        {
          label: 'Velocity Amplitude, Phase & Power Factor',
          latex: '\\begin{aligned} |Z_m| &= \\sqrt{b^2 + \\left(\\omega m - \\frac{k}{\\omega}\\right)^2} \\\\ v_{\\max} &= \\frac{F_0}{|Z_m|}, \\qquad \\tan\\theta_v = \\frac{X_m}{R_m} \\\\ \\langle P\\rangle &= \\frac{1}{2}F_0 v_{\\max}\\cos\\theta_v \\end{aligned}',
          context: 'Mechanical-electrical analogy: F ↔ V, v ↔ I, m ↔ L, b ↔ R, and 1/k ↔ C.',
        },
      ],
    },
    visualExplanation: {
      description:
        'In the complex impedance plane, real resistance b lies along the horizontal axis while inertial (+ωm) and elastic (−k/ω) reactances oppose vertically to form Z_m.',
      diagram: {
        kind: 'df-mechanical-impedance',
        caption: 'Mechanical impedance triangle (R_m, X_m, |Z_m|): X_m = 0 minimizes |Z_m| = b at velocity resonance.',
      },
    },
    workedExample: {
      title: 'Mechanical Impedance & Velocity Amplitude Calculation',
      problem:
        'A $2.0\\text{ kg}$ block ($k = 50\\text{ N/m}$, $b = 6.0\\text{ N}\\cdot\\text{s/m}$) is driven by $F_0 = 20\\text{ N}$ at $\\omega = 8.0\\text{ rad/s}$. Find $X_m$, $|Z_m|$, $v_{\\max}$, and average power $\\langle P\\rangle$.',
      given: ['m = 2.0\\text{ kg}', 'k = 50\\text{ N/m}', 'b = 6.0\\text{ N}\\cdot\\text{s/m}', '\\omega = 8.0\\text{ rad/s}', 'F_0 = 20\\text{ N}'],
      steps: [
        {
          explanation: 'Compute mass reactance $\\omega m$, stiffness reactance $k/\\omega$, and net reactance $X_m$.',
          math: '\\begin{aligned} X_m &= (8.0)(2.0) - \\frac{50}{8.0} \\\\ &= 16.0 - 6.25 = +9.75\\text{ N}\\cdot\\text{s/m} \\end{aligned}',
        },
        {
          explanation: 'Find impedance magnitude $|Z_m|$ and peak velocity $v_{\\max} = F_0/|Z_m|$.',
          math: '\\begin{aligned} |Z_m| &= \\sqrt{6.0^2 + 9.75^2} \\approx 11.45\\text{ N}\\cdot\\text{s/m} \\\\ v_{\\max} &= \\frac{20}{11.45} \\approx 1.75\\text{ m/s} \\end{aligned}',
        },
        {
          explanation: 'Compute dissipated real power via $\\langle P\\rangle = \\tfrac{1}{2}b v_{\\max}^2$.',
          math: '\\langle P\\rangle = \\frac{1}{2}(6.0)(1.747)^2 \\approx 9.16\\text{ W}',
        },
      ],
      answer: '$X_m = +9.75\\text{ N}\\cdot\\text{s/m}$, $|Z_m| \\approx 11.45\\text{ N}\\cdot\\text{s/m}$, $v_{\\max} \\approx 1.75\\text{ m/s}$, $\\langle P\\rangle \\approx 9.16\\text{ W}$.',
    },
    simulationId: 'df-power-impedance',
    checkYourUnderstanding: {
      prompt: 'In the mechanical-to-electrical impedance analogy (where force corresponds to voltage and velocity corresponds to current), which electrical element corresponds to spring stiffness k?',
      options: [
        'Reciprocal capacitance 1/C (so spring compliance 1/k corresponds to C)',
        'Inductance L',
        'Electrical resistance R',
        'Magnetic flux Φ_B',
      ],
      correctIndex: 0,
      explanation: 'Mechanical reactance -k/ω matches capacitive reactance -1/(ωC), making spring compliance 1/k analogous to capacitance C while mass m matches inductance L.',
    },
    keywords: ['mechanical impedance', 'reactance', 'resistance', 'power factor', 'RLC analogy', '19.15'],
  },
];
