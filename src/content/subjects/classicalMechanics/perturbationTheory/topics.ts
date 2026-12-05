import type { TopicItem } from '../../../../types/physics';

export const PERTURBATION_THEORY_TOPICS: TopicItem[] = [
  {
    id: 'pt-intro-methods',
    chapterId: 'perturbation-theory',
    order: 1,
    sectionNumber: '27.1',
    title: 'Introduction to perturbation methods',
    shortDescription:
      'Constructing systematic approximate solutions to nonlinear or unsolvable mechanical problems as power series around an exactly solvable base system.',
    conceptIntro:
      'Outside a handful of textbook potentials—the harmonic oscillator, Kepler problem, and free rigid rotor—nearly every equation of motion in physics defies closed-form analytical solution. Perturbation theory bridges this gap by splitting a difficult system $H = H_0 + \\varepsilon H_1$ into an exactly solvable unperturbed problem $H_0$ and a small disturbance $\\varepsilon H_1$, expanding observables in powers of $\\varepsilon$.',
    physicalInterpretation:
      'Planetary orbits in the solar system are almost pure Kepler ellipses ($H_0$) gently tugged by Jupiter’s gravity ($\\varepsilon H_1$), and slightly anharmonic crystals behave almost like harmonic springs. Perturbation theory turns these small physical departures into quantitative orbital precessions, frequency shifts, and stability criteria.',
    mathematicalFormulation: {
      summary:
        'An exact problem $L_0(x) + \\varepsilon N(x) = 0$ is mapped into an ordered hierarchy of linear problems $L_0(x_n) = \\text{known}(x_0,\\dots,x_{n-1})$ by matching equal powers of $\\varepsilon$.',
      equations: [
        {
          label: 'Perturbative Decomposition & Ansatz',
          latex:
            '\\begin{aligned} H &= H_0 + \\varepsilon H_1 \\\\ x(t;\\varepsilon) &= x_0(t) + \\varepsilon x_1(t) + \\varepsilon^2 x_2(t) + \\dots \\end{aligned}',
          context: 'Each coefficient xₙ(t) solves a linear inhomogeneous problem forced only by lower orders.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Starting from the unperturbed orbit $x_0(t)$ of $H_0$, successive corrections $\\varepsilon x_1 + \\varepsilon^2 x_2$ pull the curve toward the true nonlinear solution.',
      diagram: {
        kind: 'pt-intro-methods',
        caption: 'Perturbation theory adds systematic linear corrections around an exactly solvable base solution.',
      },
    },
    workedExample: {
      title: 'Perturbative Splitting of a Slightly Relativistic Oscillator',
      problem:
        'Write the Hamiltonian of a 1D harmonic oscillator with small quartic relativistic kinetic correction $T(p) \\approx \\frac{p^2}{2m} - \\frac{p^4}{8m^3 c^2}$ as $H_0 + \\varepsilon H_1$.',
      given: ['H(q, p) = \\frac{p^2}{2m} + \\frac{1}{2}m\\omega_0^2 q^2 - \\frac{p^4}{8m^3 c^2}'],
      steps: [
        {
          explanation: 'Identify the exactly solvable simple harmonic oscillator part as $H_0$.',
          math: 'H_0(q, p) = \\frac{p^2}{2m} + \\frac{1}{2}m\\omega_0^2 q^2',
        },
        {
          explanation: 'Factor out the small dimensionless ratio $\\varepsilon \\sim \\frac{E_0}{m c^2}$ into $\\varepsilon H_1$.',
          math: '\\varepsilon H_1(p) = -\\frac{p^4}{8m^3 c^2}',
        },
      ],
      answer: 'H = (p²/2m + ½mω₀²q²) − p⁴/(8m³c²) splits cleanly into harmonic H₀ plus weak quartic momentum perturbation εH₁.',
    },
    simulationId: 'pt-regular-secular',
    checkYourUnderstanding: {
      prompt: 'What makes a perturbation hierarchy computationally tractable compared with the original nonlinear ODE?',
      options: [
        'Each order solves a linear equation forced only by already-known lower-order solutions',
        'Every nonlinear term disappears completely from all orders',
        'Higher orders require no initial or boundary conditions',
        'The small parameter ε must always exceed unity',
      ],
      correctIndex: 0,
      explanation: 'Matching powers of ε decouples nonlinear products into linear inhomogeneous ODEs driven solely by lower-order solutions.',
    },
    keywords: ['perturbation methods', 'solvable base', 'hamiltonian splitting', '27.1'],
  },
  {
    id: 'pt-small-parameters',
    chapterId: 'perturbation-theory',
    order: 2,
    sectionNumber: '27.2',
    title: 'Small parameters',
    shortDescription:
      'Nondimensionalizing equations of motion to uncover the true dimensionless expansion parameter ε ≪ 1.',
    conceptIntro:
      'Whether a force or term is “small” cannot be judged from dimensional coefficients alone: a spring constant $\\beta = 0.01\\text{ N/m}^3$ can dominate at large displacements or vanish at microscopic ones. Before expanding, you must rescale coordinates and time by natural problem scales ($x = A\\tilde{x}$, $t = \\omega_0^{-1}\\tilde{t}$) so every remaining parameter is dimensionless.',
    physicalInterpretation:
      'For the Duffing oscillator $\\ddot{x} + \\omega_0^2 x + \\beta x^3 = 0$ with initial amplitude $A$, the true small parameter is $\\varepsilon = \\frac{\\beta A^2}{\\omega_0^2}$, the ratio of maximum cubic restoring force to maximum linear restoring force. Doubling the amplitude quadruples the effective nonlinearity.',
    mathematicalFormulation: {
      summary:
        'Rescaling dependent and independent variables strips units away and identifies $\\varepsilon$ as a ratio of competing energies, timescales, or forces.',
      equations: [
        {
          label: 'Duffing Dimensionless Reduction',
          latex:
            '\\begin{aligned} x &= A\\tilde{x}, \\quad \\tilde{t} = \\omega_0 t, \\quad \\varepsilon = \\frac{\\beta A^2}{\\omega_0^2} \\\\ &\\implies \\frac{d^2\\tilde{x}}{d\\tilde{t}^2} + \\tilde{x} + \\varepsilon \\tilde{x}^3 = 0 \\end{aligned}',
          context: 'Valid whenever nonlinear force |β A³| ≪ linear restoring force mω₀²A.',
        },
        {
          label: 'Asymptotic Ordering Gauge',
          latex: 'f(\\varepsilon) = O(\\varepsilon^n) \\iff \\lim_{\\varepsilon\\to 0} \\left|\\frac{f(\\varepsilon)}{\\varepsilon^n}\\right| < \\infty',
          context: 'Landau big-O notation defines the asymptotic hierarchy as ε → 0.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Only inside the dimensionless regime $\\varepsilon \\ll 1$ does a low-order truncation closely hug the exact response.',
      diagram: {
        kind: 'pt-small-parameters',
        caption: 'Nondimensionalization isolates ε ≪ 1 as the ratio of competing physical scales.',
      },
    },
    workedExample: {
      title: 'Dimensionless Small Parameter for a Pendulum',
      problem:
        'A simple pendulum satisfies $\\ddot{\\theta} + \\frac{g}{\\ell}\\sin\\theta = 0$ with amplitude $\\theta_0 \\ll 1$. Identify the dimensionless small parameter $\\varepsilon$ entering the cubic correction.',
      given: ['\\theta = \\theta_0 \\tilde{\\theta}, \\quad \\sin\\theta \\approx \\theta - \\frac{1}{6}\\theta^3'],
      steps: [
        {
          explanation: 'Set natural frequency $\\omega_0 = \\sqrt{g/\\ell}$ and dimensionless time $\\tilde{t} = \\omega_0 t$.',
          math: '\\frac{d^2\\tilde{\\theta}}{d\\tilde{t}^2} + \\tilde{\\theta} - \\frac{\\theta_0^2}{6}\\tilde{\\theta}^3 = 0',
        },
        {
          explanation: 'Read off the dimensionless parameter measuring nonlinearity.',
          math: '\\varepsilon = \\frac{\\theta_0^2}{6} \\quad (\\text{or } \\varepsilon = \\theta_0^2)',
        },
      ],
      answer: 'Rescaling by θ₀ yields dimensionless parameter ε = θ₀²/6, showing finite-amplitude effects scale quadratically with θ₀.',
    },
    simulationId: 'pt-regular-secular',
    checkYourUnderstanding: {
      prompt: 'For the oscillator ẍ + ω₀²x + βx³ = 0 started from rest at x(0) = A, what is the dimensionless small parameter controlling nonlinearity?',
      options: ['ε = β A² / ω₀²', 'ε = β alone', 'ε = ω₀ / A', 'ε = A / β'],
      correctIndex: 0,
      explanation: 'Comparing the cubic acceleration βA³ to the linear acceleration ω₀²A gives the dimensionless ratio ε = βA²/ω₀².',
    },
    keywords: ['small parameter', 'nondimensionalization', 'scaling', '27.2'],
  },
  {
    id: 'pt-regular-perturbation',
    chapterId: 'perturbation-theory',
    order: 3,
    sectionNumber: '27.3',
    title: 'Regular perturbation theory',
    shortDescription:
      'Power-series expansions that converge smoothly onto the unperturbed root or trajectory as ε → 0 without boundary layers.',
    conceptIntro:
      'A perturbation problem is called regular when the $\\varepsilon = 0$ limit retains the full algebraic degree or differential order of the problem, so solutions deform smoothly with $\\varepsilon$. Substituting a straightforward Taylor ansatz $x(\\varepsilon) = x_0 + \\varepsilon x_1 + \\varepsilon^2 x_2 + \\dots$ and equating coefficients of $\\varepsilon^n$ directly yields each correction.',
    physicalInterpretation:
      'Regular perturbations behave like nudging a marble resting at the bottom of a smooth bowl: a tiny sideways tilt shifts the equilibrium slightly without creating sudden jumps or missing solutions. Singular perturbations, by contrast, multiply the highest derivative or degree by $\\varepsilon$, destroying roots when $\\varepsilon \\to 0$.',
    mathematicalFormulation: {
      summary:
        'Expanding an algebraic root or finite-time ODE trajectory in powers of $\\varepsilon$ produces a sequence of solvable linear relations.',
      equations: [
        {
          label: 'Regular Algebraic Root Expansion',
          latex:
            '\\begin{aligned} F(x, \\varepsilon) &= 0, \\quad x = x_0 + \\varepsilon x_1 + \\dots \\\\ x_1 &= -\\frac{(\\partial F/\\partial \\varepsilon)_0}{(\\partial F/\\partial x)_0} \\end{aligned}',
          context: 'Valid whenever (∂F/∂x)₀ ≠ 0 at the unperturbed root x₀.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Each added term in a regular series hugs the true curve $x(\\varepsilon)$ closer across the regular domain near $\\varepsilon = 0$.',
      diagram: {
        kind: 'pt-regular-perturbation',
        caption: 'Regular perturbation series converge smoothly around ε = 0 when the highest order/degree does not vanish.',
      },
    },
    workedExample: {
      title: 'Regular Expansion of a Perturbed Polynomial Root',
      problem:
        'Find the regular two-term expansion near $x_0 = 1$ for $x^2 + \\varepsilon x - 1 = 0$.',
      given: ['x(\\varepsilon) = x_0 + \\varepsilon x_1 + O(\\varepsilon^2), \\quad x_0 = 1'],
      steps: [
        {
          explanation: 'Substitute $x = 1 + \\varepsilon x_1$ and discard $O(\\varepsilon^2)$ terms.',
          math: '(1 + 2\\varepsilon x_1) + \\varepsilon(1) - 1 + O(\\varepsilon^2) = 0',
        },
        {
          explanation: 'Equate the $O(\\varepsilon)$ coefficient to zero.',
          math: '2x_1 + 1 = 0 \\implies x_1 = -\\frac{1}{2}',
        },
      ],
      answer: 'x(ε) = 1 − ½ε + O(ε²), matching the exact root ½(−ε + √(4 + ε²)) to first order.',
    },
    simulationId: 'pt-regular-secular',
    checkYourUnderstanding: {
      prompt: 'Which equation is a SINGULAR rather than regular perturbation problem as ε → 0?',
      options: [
        'ε x² + x − 1 = 0',
        'x² + ε x − 1 = 0',
        'x² + x − 2 + ε = 0',
        'ẍ + x + ε x³ = 0 on 0 ≤ t ≤ 1',
      ],
      correctIndex: 0,
      explanation: 'In εx² + x − 1 = 0, setting ε = 0 drops the degree from 2 to 1, sending the second root off to −1/ε → −∞.',
    },
    keywords: ['regular perturbation', 'taylor expansion', 'implicit function', '27.3'],
  },
  {
    id: 'pt-first-order',
    chapterId: 'perturbation-theory',
    order: 4,
    sectionNumber: '27.4',
    title: 'First-order perturbation',
    shortDescription:
      'Deriving the O(ε) trajectory, frequency, or energy shift by integrating the linear variational equation forced by x₀(t).',
    conceptIntro:
      'At order $\\varepsilon^1$, the unknown correction $x_1(t)$ obeys the linearized unperturbed operator evaluated along $x_0(t)$ and driven by $-H_1$ or $-N(x_0)$. Initial conditions belong entirely to $x_0$ unless specified otherwise, leaving homogeneous initial conditions $x_1(0) = \\dot{x}_1(0) = 0$ (or matching adjusted boundary values).',
    physicalInterpretation:
      'First-order perturbation acts like computing the response of a linear spring when pushed by a force whose profile is evaluated along the unperturbed oscillation $x_0(t)$. Over short intervals $t \\ll 1/\\varepsilon$, $x_0 + \\varepsilon x_1$ captures the dominant waveform distortion.',
    mathematicalFormulation: {
      summary:
        'For $\\ddot{x} + \\omega_0^2 x + \\varepsilon f(x, \\dot{x}) = 0$, the $O(\\varepsilon)$ ODE is a driven simple harmonic oscillator with $x_1(0) = \\dot{x}_1(0) = 0$.',
      equations: [
        {
          label: 'First-Order Driven Equation',
          latex: '\\begin{aligned} \\ddot{x}_0 + \\omega_0^2 x_0 &= 0 \\\\ \\ddot{x}_1 + \\omega_0^2 x_1 &= -f(x_0, \\dot{x}_0) \\end{aligned}',
          context: 'Initial conditions: x₀(0) = x(0), ẋ₀(0) = ẋ(0), and x₁(0) = ẋ₁(0) = 0.',
        },
        {
          label: 'Harmonic First-Order Energy Shift',
          latex: '\\begin{aligned} \\Delta E_1 &= \\langle \\varepsilon H_1 \\rangle_{x_0} \\\\ &= \\frac{1}{T_0}\\int_0^{T_0} \\varepsilon H_1(q_0, p_0)\\,dt \\end{aligned}',
          context: 'Time-averaging the perturbing Hamiltonian over the unperturbed cycle yields the O(ε) energy shift.',
        },
      ],
    },
    visualExplanation: {
      description:
        'At early times, adding $\\varepsilon x_1(t)$ tilts the amplitude and introduces harmonic overtones toward the exact nonlinear curve.',
      diagram: {
        kind: 'pt-first-order',
        caption: 'First-order perturbation solves a linear harmonic oscillator driven by the zeroth-order trajectory.',
      },
    },
    workedExample: {
      title: 'First-Order Energy Shift of a Soft Quartic Perturbation',
      problem:
        'A harmonic oscillator $H_0 = \\frac{p^2}{2m} + \\frac{1}{2}m\\omega_0^2 q^2$ with energy $E_0 = \\frac{1}{2}m\\omega_0^2 A^2$ experiences $\\varepsilon H_1 = \\frac{1}{4}\\varepsilon q^4$. Compute its first-order average perturbation energy $\\langle \\varepsilon H_1 \\rangle$.',
      given: ['q_0(t) = A\\cos(\\omega_0 t), \\quad \\langle \\cos^4(\\omega_0 t) \\rangle = \\frac{3}{8}'],
      steps: [
        {
          explanation: 'Evaluate $\\varepsilon H_1$ along the unperturbed trajectory $q_0(t) = A\\cos(\\omega_0 t)$.',
          math: '\\varepsilon H_1(q_0(t)) = \\frac{1}{4}\\varepsilon A^4 \\cos^4(\\omega_0 t)',
        },
        {
          explanation: 'Average over one unperturbed period using $\\langle \\cos^4 \\theta \\rangle = 3/8$.',
          math: '\\Delta E_1 = \\frac{1}{4}\\varepsilon A^4 \\cdot \\frac{3}{8} = \\frac{3}{32}\\varepsilon A^4',
        },
      ],
      answer: 'The first-order energy shift is ΔE₁ = (3/32) ε A⁴.',
    },
    simulationId: 'pt-regular-secular',
    checkYourUnderstanding: {
      prompt: 'When applying regular perturbation x = x₀ + εx₁ with exact initial position x(0) = A, what initial condition does x₁(0) satisfy?',
      options: ['x₁(0) = 0', 'x₁(0) = A', 'x₁(0) = ε A', 'x₁(0) = −A'],
      correctIndex: 0,
      explanation: 'Because x₀(0) = A already matches the full initial condition independent of ε, every higher term satisfies xₙ(0) = 0 for n ≥ 1.',
    },
    keywords: ['first-order perturbation', 'linearized equation', 'energy shift', '27.4'],
  },
  {
    id: 'pt-higher-order',
    chapterId: 'perturbation-theory',
    order: 5,
    sectionNumber: '27.5',
    title: 'Higher-order perturbation',
    shortDescription:
      'Iterating to O(ε²) and beyond, and why physical perturbation expansions are typically asymptotic rather than convergent.',
    conceptIntro:
      'Carrying an expansion to second or third order refines frequency shifts, nonlinear overtones, and level curves. Crucially, however, most perturbation series in mechanics and quantum field theory have zero radius of convergence: terms initially shrink like $\\varepsilon^n$, hit a minimum near $N^* \\sim 1/\\varepsilon$, and then grow factorially ($n!\\,\\varepsilon^n$).',
    physicalInterpretation:
      'An asymptotic series resembles approaching a horizon carefully: the first few steps bring you extraordinarily close to the exact answer, whereas adding infinitely many terms eventually overshoots because a negative $\\varepsilon$ changes stability (such as turning a stable $x^4$ well upside down into an unstable $-\varepsilon x^4$ hill).',
    mathematicalFormulation: {
      summary:
        'A Poincar\u00e9 asymptotic expansion satisfies $|x(\\varepsilon) - \\sum_{n=0}^N \\varepsilon^n x_n| = O(\\varepsilon^{N+1})$ for fixed $N$ as $\\varepsilon \\to 0$, even when the $N \\to \\infty$ sum diverges.',
      equations: [
        {
          label: 'Second-Order Recursive Equation',
          latex: '\\begin{aligned} \\ddot{x}_2 + \\omega_0^2 x_2 &= -3 x_0^2 x_1 \\\\ &\\quad\\text{(for Duffing }+\\varepsilon x^3\\text{)} \\end{aligned}',
          context: 'At O(ε²), x₁ feeds nonlinearly with x₀ to generate 5ω harmonics and frequency curvature ω₂.',
        },
        {
          label: 'Asymptotic Truncation Condition',
          latex: '\\begin{aligned} \\left| f(\\varepsilon) - \\sum_{n=0}^{N} a_n \\varepsilon^n \\right| &\\ll |a_N \\varepsilon^N| \\\\ N_{\\text{opt}} &\\approx \\frac{c}{\\varepsilon} \\end{aligned}',
          context: 'Optimal accuracy is achieved by truncating right before terms start growing.',
        },
      ],
    },
    visualExplanation: {
      description:
        'The error of an asymptotic perturbation series decreases steeply up to an optimal order $N^* \\sim 1/\\varepsilon$ before turning upward.',
      diagram: {
        kind: 'pt-higher-order',
        caption: 'Asymptotic series reach peak accuracy at optimal truncation N* ~ 1/ε rather than N → ∞.',
      },
    },
    workedExample: {
      title: 'Dyson-Argument Optimal Truncation Order',
      problem:
        'A perturbation series has term magnitudes $|a_n \\varepsilon^n| \\approx n!\\,(0.05)^n$. Estimate the optimal truncation order $N^*$ that minimizes the remainder.',
      given: ['|t_n| = n!\\,(0.05)^n'],
      steps: [
        {
          explanation: 'Successive terms shrink while the ratio $|t_{n+1}/t_n| < 1$ and grow once $|t_{n+1}/t_n| > 1$.',
          math: '\\frac{|t_{n+1}|}{|t_n|} = (n + 1)\\varepsilon = 0.05(n+1) \\approx 1',
        },
        {
          explanation: 'Solve for the crossover index $N^*$.',
          math: 'N^* \\approx \\frac{1}{0.05} = 20',
        },
      ],
      answer: 'Truncating near N* ≈ 20 terms gives minimum error (~ e⁻²⁰ ≈ 2×10⁻⁹); adding further terms degrades accuracy.',
    },
    simulationId: 'pt-regular-secular',
    checkYourUnderstanding: {
      prompt: 'Why do anharmonic oscillator series such as x₀ + εx₁ + ε²x₂ + … typically diverge as N → ∞ even though low-order truncations are highly accurate?',
      options: [
        'Changing the sign of ε flips a confining well into an unstable runaway potential, forcing the radius of convergence at ε = 0 to be zero',
        'Because computers run out of floating-point precision after n = 2',
        'Because Newton’s laws cease to apply at second order',
        'Because ω₀ vanishes at O(ε²)',
      ],
      correctIndex: 0,
      explanation: 'Dyson’s analyticity argument shows that any instability at negative ε precludes Taylor convergence in a disk around ε = 0, making the series asymptotic.',
    },
    keywords: ['higher-order perturbation', 'asymptotic series', 'optimal truncation', '27.5'],
  },
  {
    id: 'pt-secular-terms',
    chapterId: 'perturbation-theory',
    order: 6,
    sectionNumber: '27.6',
    title: 'Secular terms',
    shortDescription:
      'Resonant forcing at ω₀ inside O(ε) equations produces spurious t sin(ω₀t) terms that destroy long-time regular approximations.',
    conceptIntro:
      'When solving the Duffing oscillator $\\ddot{x} + \\omega_0^2 x + \\varepsilon x^3 = 0$ via naive regular perturbation, the cubic forcing $-x_0^3 = -A^3\\cos^3(\\omega_0 t)$ splits into $-\\frac{3}{4}A^3\\cos(\\omega_0 t) - \\frac{1}{4}A^3\\cos(3\\omega_0 t)$. Because $\\cos(\\omega_0 t)$ matches the natural frequency $\\omega_0$ of the left-hand side, its particular solution grows linearly with time: $x_1 \\propto t\\sin(\\omega_0 t)$.',
    physicalInterpretation:
      'Physically, a conservative Duffing oscillator conserves energy $E = \\frac{1}{2}\\dot{x}^2 + \\frac{1}{2}\\omega_0^2 x^2 + \\frac{1}{4}\\varepsilon x^4$, so its true amplitude stays strictly bounded forever. The secular growth happens solely because the nonlinearity shifts the oscillation frequency from $\\omega_0$ to $\\omega(\\varepsilon)$, and a fixed-frequency cosine series tries to expand $\\cos(\\omega_0 t + \\varepsilon\\omega_1 t) \\approx \\cos(\\omega_0 t) - \\varepsilon \\omega_1 t \\sin(\\omega_0 t)$!',
    mathematicalFormulation: {
      summary:
        'Resonant driving on the homogeneous solution produces a secular term $\\varepsilon t \\sin(\\omega_0 t)$ that violates ordering once $\\varepsilon t \\sim O(1)$.',
      equations: [
        {
          label: 'Duffing Regular First-Order Solution',
          latex:
            '\\begin{aligned} x_{\\text{reg}}(t) &= A\\cos(\\omega_0 t) - \\frac{3\\varepsilon A^3}{8\\omega_0} t\\sin(\\omega_0 t) \\\\ &\\quad + \\frac{\\varepsilon A^3}{32\\omega_0^2}(\\cos 3\\omega_0 t - \\cos\\omega_0 t) \\end{aligned}',
          context: 'Breaks down completely at breakdown time t_break ~ 8ω₀ / (3 ε A²).',
        },
        {
          label: 'Origin via Phase Expansion',
          latex:
            '\\begin{aligned} \\cos\\big((\\omega_0 + \\varepsilon\\omega_1)t\\big) &= \\cos(\\omega_0 t) \\\\ &\\quad - \\varepsilon\\omega_1 t\\sin(\\omega_0 t) + O(\\varepsilon^2 t^2) \\end{aligned}',
          context: 'A harmless frequency shift masquerades as unbounded amplitude growth when expanded in ε at fixed t.',
        },
      ],
    },
    visualExplanation: {
      description:
        'The red naive series grows linearly without bound along an expanding cone $\\propto \\varepsilon t$, diverging sharply from the bounded blue exact orbit.',
      diagram: {
        kind: 'pt-secular-terms',
        caption: 'Secular terms grow linearly with time and ruin regular perturbation past t ~ 1/ε.',
      },
    },
    workedExample: {
      title: 'Computing the Breakdown Timescale of Naive Perturbation',
      problem:
        'For $\\ddot{x} + 4x + 0.1 x^3 = 0$ with $x(0) = 1, \\dot{x}(0) = 0$, find the time $t_{\\text{break}}$ at which the secular correction $\\varepsilon |x_{1,\\text{sec}}|$ reaches the zeroth-order amplitude $A = 1$.',
      given: ['\\omega_0 = 2.0\\text{ rad/s}, \\quad \\varepsilon = 0.1, \\quad A = 1.0'],
      steps: [
        {
          explanation: 'Write the secular amplitude envelope from $x_{1,\\text{sec}}(t) = -\\frac{3A^3}{8\\omega_0} t \\sin(\\omega_0 t)$.',
          math: '\\text{Envelope}(t) = \\varepsilon \\frac{3 A^3}{8\\omega_0} t',
        },
        {
          explanation: 'Set $\\text{Envelope}(t_{\\text{break}}) = A$ and solve for $t_{\\text{break}}$.',
          math: 't_{\\text{break}} = \\frac{8\\omega_0}{3\\varepsilon A^2} = \\frac{8(2.0)}{3(0.1)(1)^2} \\approx 53.3\\text{ s}',
        },
      ],
      answer: 'The regular perturbation breaks down completely by t_break ≈ 53.3 s (and already loses phase accuracy well before then).',
    },
    simulationId: 'pt-regular-secular',
    checkYourUnderstanding: {
      prompt: 'Why does the secular term −(3εA³/8ω₀) t sin(ω₀t) appear in regular perturbation of the conservative Duffing oscillator?',
      options: [
        'Because expanding a shifted frequency cos((ω₀ + εω₁)t) at fixed ω₀ turns a bounded phase shift into unbounded t sin(ω₀t)',
        'Because a quartic potential injects continuous energy into the oscillator',
        'Because sin(ω₀t) is zero at t = 0',
        'Because 3ω₀ is smaller than ω₀',
      ],
      correctIndex: 0,
      explanation: 'A nonlinear spring shifts the period rather than pumping energy; forcing an unshifted ω₀ series produces spurious secular terms.',
    },
    keywords: ['secular terms', 'nonuniform validity', 'duffing breakdown', '27.6'],
  },
  {
    id: 'pt-lindstedt-poincare',
    chapterId: 'perturbation-theory',
    order: 7,
    sectionNumber: '27.7',
    title: 'Lindstedt-Poincaré method',
    shortDescription:
      'Straining the time coordinate τ = ω(ε)t to eliminate secular terms order by order and obtain uniformly periodic orbits.',
    conceptIntro:
      'To cure secular divergence on periodic conservative oscillators, Poincar\u00e9 and Lindstedt allowed the oscillation frequency itself to vary with $\\varepsilon$: introduce a strained time variable $\\tau = \\omega t$ with $\\omega(\\varepsilon) = \\omega_0 + \\varepsilon\\omega_1 + \\varepsilon^2\\omega_2 + \\dots$. Demanding that every $x_n(\\tau)$ stay purely periodic in $\\tau$ fixes $\\omega_1, \\omega_2$ uniquely.',
    physicalInterpretation:
      'A hardening cubic spring ($\\varepsilon > 0$) becomes stiffer at large amplitude, snapping the mass back faster and raising the oscillation frequency by $\\varepsilon\\omega_1 = \\frac{3\\varepsilon A^2}{8\\omega_0}$. Once the clock runs at this corrected frequency $\\omega(\\varepsilon)$, the expansion stays locked in phase for hundreds of cycles.',
    mathematicalFormulation: {
      summary:
        'Transforming $d^2/dt^2 \\to \\omega^2 d^2/d\\tau^2$ exposes free coefficients $\\omega_1, \\omega_2$ that cancel the resonant $\\cos\\tau$ source at each order.',
      equations: [
        {
          label: 'Strained-Time Duffing Equation',
          latex:
            '\\begin{aligned} \\omega^2 \\frac{d^2 x}{d\\tau^2} + \\omega_0^2 x + \\varepsilon x^3 &= 0 \\\\ \\omega &= \\omega_0 + \\varepsilon\\omega_1 + \\varepsilon^2\\omega_2 + \\dots \\end{aligned}',
          context: 'Requiring no τ sin τ secular term at O(ε) and O(ε²) determines ω₁ and ω₂.',
        },
        {
          label: 'Lindstedt–Poincaré Frequency Shift',
          latex:
            '\\omega(\\varepsilon) = \\omega_0 + \\frac{3\\varepsilon A^2}{8\\omega_0} - \\frac{21\\varepsilon^2 A^4}{256\\omega_0^3} + O(\\varepsilon^3)',
          context: 'Uniformly valid periodic solution: x(t) = A cos(ωt) + (εA³/32ω₀²)(cos 3ωt − cos ωt).',
        },
      ],
    },
    visualExplanation: {
      description:
        'Running on strained time $\\tau = \\omega(\\varepsilon)t$ keeps the amplitude strictly bounded while accurately advancing the oscillation phase ahead of $\\omega_0 t$.',
      diagram: {
        kind: 'pt-lindstedt-poincare',
        caption: 'Lindstedt–Poincaré removes secular growth by absorbing the nonlinear period shift into τ = ω(ε)t.',
      },
    },
    workedExample: {
      title: 'Frequency Shift of a Hardening Duffing Oscillator',
      problem:
        'An oscillator satisfies $\\ddot{x} + 4x + 0.2 x^3 = 0$ with $x(0) = 1.5, \\dot{x}(0) = 0$. Compute the first-order Lindstedt frequency $\\omega_0 + \\varepsilon\\omega_1$.',
      given: ['\\omega_0 = 2.0\\text{ rad/s}, \\quad \\varepsilon = 0.2, \\quad A = 1.5'],
      steps: [
        {
          explanation: 'Apply the secular-cancellation formula $\\omega_1 = \\frac{3A^2}{8\\omega_0}$.',
          math: '\\varepsilon\\omega_1 = \\frac{3(0.2)(1.5)^2}{8(2.0)} = \\frac{1.35}{16} \\approx 0.0844\\text{ rad/s}',
        },
        {
          explanation: 'Add to $\\omega_0$ to obtain the corrected frequency.',
          math: '\\omega \\approx 2.0 + 0.0844 = 2.0844\\text{ rad/s}',
        },
      ],
      answer: 'The corrected nonlinear frequency is approximately 2.084 rad/s (with O(ε²) correction shifting it to 2.082 rad/s).',
    },
    simulationId: 'pt-lindstedt-multiscale',
    checkYourUnderstanding: {
      prompt: 'How does the Lindstedt–Poincaré method select the values of ω₁, ω₂, … in ω = ω₀ + εω₁ + ε²ω₂ + …?',
      options: [
        'By setting the coefficients of resonant cos τ and sin τ terms to zero at each order so secular terms never appear',
        'By minimizing the kinetic energy at t = 0',
        'By forcing x₁(t) to grow linearly with time',
        'By setting ω₀ equal to zero',
      ],
      correctIndex: 0,
      explanation: 'Zeroing the resonant driving harmonic at each perturbation order removes t sin τ / t cos τ blow-up and uniquely determines ωₙ.',
    },
    keywords: ['lindstedt-poincare', 'strained coordinate', 'frequency shift', '27.7'],
  },
  {
    id: 'pt-multiple-scale',
    chapterId: 'perturbation-theory',
    order: 8,
    sectionNumber: '27.8',
    title: 'Multiple-scale analysis',
    shortDescription:
      'Separating fast oscillation time T₀ = t from slow modulation time T₁ = εt to capture transient damping, growth, and limit cycles.',
    conceptIntro:
      'Lindstedt–Poincar\u00e9 works only for purely periodic orbits whose amplitude never changes. Whenever an oscillator slowly damps out, grows toward a self-sustained limit cycle (such as the Van der Pol oscillator), or exchanges energy via slow beating, amplitude and phase evolve on a slow timescale $T_1 = \\varepsilon t$ alongside the fast carrier $T_0 = t$.',
    physicalInterpretation:
      'Treating $T_0 = t$ and $T_1 = \\varepsilon t$ as independent variables splits derivatives via the chain rule $\\frac{d}{dt} = \\partial_{T_0} + \\varepsilon\\partial_{T_1}$. Eliminating secular growth in the fast variable $T_0$ yields an exact slow-flow differential equation governing the amplitude envelope $A(T_1)$ and phase $\\phi(T_1)$.',
    mathematicalFormulation: {
      summary:
        'Promoting $A$ and $\\phi$ to functions of slow time $T_1 = \\varepsilon t$ converts solvability (secularity) conditions into first-order slow evolution ODEs.',
      equations: [
        {
          label: 'Two-Timing Derivative Expansion',
          latex:
            '\\begin{aligned} \\frac{d}{dt} &= \\partial_{T_0} + \\varepsilon\\partial_{T_1} \\\\ \\frac{d^2}{dt^2} &= \\partial_{T_0}^2 + 2\\varepsilon\\partial_{T_0}\\partial_{T_1} + O(\\varepsilon^2) \\end{aligned}',
          context: 'Fast oscillations occur in T₀ = t while envelope evolution occurs in T₁ = εt.',
        },
        {
          label: 'Van der Pol Slow Amplitude Flow',
          latex:
            '\\begin{aligned} \\frac{dA}{dT_1} &= \\frac{1}{2}A\\left(1 - \\frac{A^2}{4}\\right) \\\\ A(t) &= \\frac{2}{\\sqrt{1 + (4/A_0^2 - 1)e^{-\\varepsilon t}}} \\end{aligned}',
          context: 'Predicts universal convergence from any A₀ > 0 onto the limit cycle A = 2.',
        },
      ],
    },
    visualExplanation: {
      description:
        'The dashed gold envelope $A(\\varepsilon t)$ varies smoothly over long timescales while bounding the rapid blue carrier oscillations on timescale $T_0 = t$.',
      diagram: {
        kind: 'pt-multiple-scale',
        caption: 'Multiple-scale analysis separates fast oscillation T₀ = t from slow amplitude modulation T₁ = εt.',
      },
    },
    workedExample: {
      title: 'Two-Timing Solution of Weak Linear Damping',
      problem:
        'Use multiple scales ($T_0 = t$, $T_1 = \\varepsilon t$) on $\\ddot{x} + 2\\varepsilon\\dot{x} + x = 0$ with $x(0) = A_0, \\dot{x}(0) = 0$ to derive the slow decay envelope.',
      given: ['x_0(T_0, T_1) = A(T_1)\\cos(T_0 + \\phi(T_1))'],
      steps: [
        {
          explanation: 'Write the $O(\\varepsilon)$ equation after applying $\\frac{d}{dt} = \\partial_{T_0} + \\varepsilon\\partial_{T_1}$.',
          math: '\\partial_{T_0}^2 x_1 + x_1 = -2\\partial_{T_0}\\partial_{T_1} x_0 - 2\\partial_{T_0} x_0 = 2(A\' + A)\\sin\\theta + 2A\\phi\'\\cos\\theta',
        },
        {
          explanation: 'Set both resonant coefficients to zero to eliminate secular growth in $T_0$.',
          math: '\\frac{dA}{dT_1} = -A, \\quad \\frac{d\\phi}{dT_1} = 0 \\implies A(t) = A_0 e^{-\\varepsilon t}',
        },
      ],
      answer: 'x(t) ≈ A₀ e^(−εt) cos(t), reproducing the exact exponential damping envelope cleanly.',
    },
    simulationId: 'pt-lindstedt-multiscale',
    checkYourUnderstanding: {
      prompt: 'For the Van der Pol oscillator ẍ − ε(1 − x²)ẋ + x = 0, what limit-cycle amplitude A* satisfies dA/dT₁ = 0?',
      options: ['A* = 2', 'A* = 1', 'A* = 4', 'A* = √2'],
      correctIndex: 0,
      explanation: 'Setting ½A(1 − A²/4) = 0 for A > 0 gives A² = 4, so the stable self-sustained limit cycle has amplitude A* = 2.',
    },
    keywords: ['multiple-scale analysis', 'two-timing', 'van der pol', 'slow envelope', '27.8'],
  },
  {
    id: 'pt-averaging-methods',
    chapterId: 'perturbation-theory',
    order: 9,
    sectionNumber: '27.9',
    title: 'Averaging methods',
    shortDescription:
      'Krylov–Bogoliubov averaging replaces rapidly oscillating forcing terms by their cycle-averaged drift over the fast phase φ.',
    conceptIntro:
      'Instead of solving PDE-like derivative chains in multiple variables, Krylov–Bogoliubov averaging rewrites $\\ddot{x} + \\omega_0^2 x = \\varepsilon F(x, \\dot{x})$ in polar amplitude-phase coordinates $(a(t), \\psi(t))$ with $x = a\\cos(\\omega_0 t + \\psi)$ and $\\dot{x} = -a\\omega_0\\sin(\\omega_0 t + \\psi)$. Because $a$ and $\\psi$ vary slowly at rate $O(\\varepsilon)$, fast zero-mean oscillations cancel over one period $2\\pi$.',
    physicalInterpretation:
      'If a small breeze pushes a heavy swing both slightly forward and slightly backward within each cycle, only the net cycle-averaged work and impulse accumulate over many periods. Averaging strips away the jittery micro-wobbles to expose the smooth secular drift.',
    mathematicalFormulation: {
      summary:
        'Averaging the slow variation equations over one fast phase cycle $\\theta = \\omega_0 t + \\psi \\in [0, 2\\pi)$ yields closed ODEs for the mean amplitude $\\bar{a}$ and phase $\\bar{\\psi}$.',
      equations: [
        {
          label: 'Krylov–Bogoliubov Polar Equations',
          latex:
            '\\begin{aligned} \\dot{a} &= -\\frac{\\varepsilon}{\\omega_0} F(a\\cos\\theta, -a\\omega_0\\sin\\theta)\\sin\\theta \\\\ \\dot{\\psi} &= -\\frac{\\varepsilon}{a\\omega_0} F(a\\cos\\theta, -a\\omega_0\\sin\\theta)\\cos\\theta \\end{aligned}',
          context: 'Exact Lagrange variation-of-parameters form prior to averaging over θ.',
        },
        {
          label: 'Cycle-Averaged Drift Approximation',
          latex:
            '\\dot{\\bar{a}} = -\\frac{\\varepsilon}{2\\pi\\omega_0}\\int_0^{2\\pi} F(\\bar{a}\\cos\\theta, -\\bar{a}\\omega_0\\sin\\theta)\\sin\\theta\\,d\\theta',
          context: 'Tracks the exact trajectory within O(ε) over long intervals t ~ O(1/ε).',
        },
      ],
    },
    visualExplanation: {
      description:
        'The smooth green averaged amplitude $\\bar{a}(t)$ passes right down the centerline of the fast oscillating blue trajectory $a(t)$.',
      diagram: {
        kind: 'pt-averaging-methods',
        caption: 'Krylov–Bogoliubov averaging smooths out high-frequency O(ε) ripples to reveal secular amplitude and phase drift.',
      },
    },
    workedExample: {
      title: 'Averaged Frequency Drift of Duffing via Krylov–Bogoliubov',
      problem:
        'Apply the averaged phase formula to $F(x, \\dot{x}) = -x^3$ with $\\omega_0 = 1$ to recover the frequency shift $\\dot{\\bar{\\psi}}$.',
      given: ['F = -\\bar{a}^3 \\cos^3\\theta, \\quad \\frac{1}{2\\pi}\\int_0^{2\\pi} \\cos^4\\theta\\,d\\theta = \\frac{3}{8}'],
      steps: [
        {
          explanation: 'Insert $F = -\\bar{a}^3\\cos^3\\theta$ into the averaged $\\dot{\\bar{\\psi}}$ equation with $\\omega_0 = 1$.',
          math: '\\dot{\\bar{\\psi}} = -\\frac{\\varepsilon}{2\\pi \\bar{a}}\\int_0^{2\\pi} (-\\bar{a}^3\\cos^3\\theta)\\cos\\theta\\,d\\theta',
        },
        {
          explanation: 'Evaluate the cycle average of $\\cos^4\\theta$.',
          math: '\\dot{\\bar{\\psi}} = \\varepsilon \\bar{a}^2 \\left(\\frac{3}{8}\\right) = \\frac{3}{8}\\varepsilon \\bar{a}^2',
        },
      ],
      answer: 'The effective oscillation frequency is ω_eff = 1 + ψ̇ = 1 + (3/8) ε ā², matching Lindstedt–Poincaré identically.',
    },
    simulationId: 'pt-lindstedt-multiscale',
    checkYourUnderstanding: {
      prompt: 'For a conservative restoring perturbation F(x) = −f(x) that depends only on position x = a cos θ, what does the averaged amplitude drift ā̇ equal?',
      options: [
        'Zero, because f(a cos θ) sin θ is an odd periodic integrand whose cycle average vanishes',
        'A constant proportional to a²',
        'Always positive so amplitude grows indefinitely',
        'Equal to ω₀',
      ],
      correctIndex: 0,
      explanation: 'Conservative forces f(a cos θ) are even in θ while sin θ is odd, so ∫₀^{2π} f(a cos θ) sin θ dθ = 0—amplitude never drifts on average.',
    },
    keywords: ['averaging methods', 'krylov-bogoliubov', 'secular drift', '27.9'],
  },
  {
    id: 'pt-canonical-perturbation',
    chapterId: 'perturbation-theory',
    order: 10,
    sectionNumber: '27.10',
    title: 'Canonical perturbation theory',
    shortDescription:
      'Using near-identity canonical generating functions S(J′, θ) = J′θ + ε S₁(J′, θ) to eliminate angle dependence from H₀ + εH₁.',
    conceptIntro:
      'Rather than solving perturbed trajectories directly, canonical perturbation theory transforms action-angle variables $(J, \\theta)$ into new coordinates $(J\', \\theta\')$ via a Type-2 generating function $S(J\', \\theta) = J\'\\theta + \\varepsilon S_1(J\', \\theta) + \\dots$ tailored so that the new Hamiltonian $K(J\')$ becomes cyclic in $\\theta\'$ up to higher order.',
    physicalInterpretation:
      'A weak anharmonicity $\\varepsilon H_1(J, \\theta)$ causes the unperturbed action $J(t)$ to ripple periodically during each cycle. Choosing $S_1$ cleanly subtracts out that reversible angle ripple, yielding a flatter perturbed invariant $J\'$ and a Hamiltonian frequency $\\omega(J\') = \\partial K/\\partial J\'$ that automatically preserves symplectic structure.',
    mathematicalFormulation: {
      summary:
        'Matching powers in $K(J\') = H_0\\big(J\' + \\varepsilon \\partial_\\theta S_1\\big) + \\varepsilon H_1(J\', \\theta)$ splits $H_1$ into its angle average $\\langle H_1 \\rangle_\\theta$ and a zero-mean oscillating part absorbed into $S_1$.',
      equations: [
        {
          label: 'Homological Equation for Generating Function S₁',
          latex:
            '\\begin{aligned} \\omega_0(J\') \\frac{\\partial S_1}{\\partial \\theta} &= \\langle H_1 \\rangle_\\theta - H_1(J\', \\theta) \\\\ K_1(J\') &= \\langle H_1(J\', \\theta) \\rangle_\\theta \\end{aligned}',
          context: 'Angle-averaging yields K₁(J′) directly without computing S₁, while solving for S₁ supplies the corrected action J′.',
        },
        {
          label: 'Transformed Action & Perturbed Frequency',
          latex:
            '\\begin{aligned} J &= J\' + \\varepsilon\\frac{\\partial S_1}{\\partial \\theta} \\\\ \\omega(J\') &= \\omega_0(J\') + \\varepsilon\\frac{\\partial \\langle H_1 \\rangle}{\\partial J\'} + O(\\varepsilon^2) \\end{aligned}',
          context: 'Preserves exact canonical Poisson brackets {θ′, J′} = 1.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Removing the oscillating angle part of $\\varepsilon H_1$ cancels the red ripple in bare $J(t)$, revealing the nearly constant green invariant $J\'$.',
      diagram: {
        kind: 'pt-canonical-perturbation',
        caption: 'Near-identity canonical transformations flatten the fluctuating action J into the perturbed constant J′.',
      },
    },
    workedExample: {
      title: 'Action-Angle Frequency Shift of a Quartic Perturbation',
      problem:
        'Given $H_0 = \\omega_0 J$ ($m = 1$) and $\\varepsilon H_1 = \\frac{\\varepsilon}{4}q^4$ with $q = \\sqrt{\\frac{2J}{\\omega_0}}\\sin\\theta$, find $K_1(J\')$ and the first-order frequency $\\omega(J\')$.',
      given: ['\\langle \\sin^4\\theta \\rangle_\\theta = \\frac{3}{8}'],
      steps: [
        {
          explanation: 'Express $H_1(J\', \\theta)$ and average over $\\theta \\in [0, 2\\pi)$ to get $K_1(J\')$.',
          math: 'K_1(J\') = \\frac{1}{4}\\left(\\frac{2J\'}{\\omega_0}\\right)^2 \\langle \\sin^4\\theta \\rangle = \\frac{(J\')^2}{\\omega_0^2} \\cdot \\frac{3}{8} = \\frac{3(J\')^2}{8\\omega_0^2}',
        },
        {
          explanation: 'Differentiate $K(J\') = \\omega_0 J\' + \\varepsilon K_1(J\')$ with respect to $J\'$.',
          math: '\\omega(J\') = \\omega_0 + \\frac{3\\varepsilon J\'}{4\\omega_0^2}',
        },
      ],
      answer: 'K₁(J′) = 3(J′)²/(8ω₀²) and ω(J′) = ω₀ + 3εJ′/(4ω₀²), matching the Lindstedt frequency when J′ ≈ ½ω₀A².',
    },
    simulationId: 'pt-canonical-adiabatic',
    checkYourUnderstanding: {
      prompt: 'In first-order canonical perturbation theory, what determines the O(ε) term K₁(J′) of the new cyclic Hamiltonian K(J′)?',
      options: [
        'The cycle average ⟨H₁(J′, θ)⟩_θ of the perturbing Hamiltonian over the unperturbed angle θ',
        'The instantaneous value of H₁ at θ = 0',
        'Only the kinetic energy of H₀',
        'The time derivative ∂H₀/∂t',
      ],
      correctIndex: 0,
      explanation: 'Because ∂S₁/∂θ must be periodic with zero angle mean, averaging the homological equation forces K₁(J′) = ⟨H₁⟩_θ.',
    },
    keywords: ['canonical perturbation', 'generating function', 'homological equation', '27.10'],
  },
  {
    id: 'pt-adiabatic-invariants',
    chapterId: 'perturbation-theory',
    order: 11,
    sectionNumber: '27.11',
    title: 'Adiabatic invariants',
    shortDescription:
      'Quantities such as the phase-space action I = ∮ p dq / (2π) = E/ω that remain conserved when parameters vary slowly compared to the oscillation period.',
    conceptIntro:
      'When a pendulum’s string is slowly shortened or a magnetic field slowly compresses a cyclotron orbit, energy $E(t)$ is definitely not conserved because the external agent performs work. Yet if the parameter $\\lambda(t)$ changes over a timescale much slower than one oscillation period ($\\epsilon_{\\text{ad}} = |\\dot{\\omega}|/\\omega^2 \\ll 1$), the phase-space area enclosed by one cycle remains conserved to all polynomial orders!',
    physicalInterpretation:
      'Imagine pulling a swinging pendulum string upward very gently: its frequency rises from $\\omega_1$ to $\\omega_2$ and its energy $E$ increases in exact proportion so that $I = E/\\omega$ stays fixed. Snap the string upward abruptly ($\\epsilon_{\\text{ad}} \\sim 1$), however, and the phase ellipse cannot track the change, breaking adiabatic invariance.',
    mathematicalFormulation: {
      summary:
        'Averaging $\\dot{I}$ over fast oscillation phases cancels the linear drift $\\langle dI/dt \\rangle = 0$, conserving $I$ up to $O(\\epsilon_{\\text{ad}})$ oscillations and exponentially small net shift.',
      equations: [
        {
          label: 'Harmonic Oscillator Action Invariant',
          latex:
            '\\begin{aligned} I(t) &= \\frac{1}{2\\pi}\\oint p\\,dq = \\frac{E(t)}{\\omega(t)} \\approx \\text{const} \\\\ \\epsilon_{\\text{ad}} &= \\frac{|\\dot{\\omega}|}{\\omega^2} \\ll 1 \\end{aligned}',
          context: 'Energy scales linearly with frequency E₂/E₁ = ω₂/ω₁ during a slow parameter ramp.',
        },
      ],
    },
    visualExplanation: {
      description:
        'As frequency increases slowly from $\\omega_1$ to $\\omega_2$, the phase ellipse squeezes in $q$ and stretches in $p$, keeping its enclosed area $2\\pi I$ invariant.',
      diagram: {
        kind: 'pt-adiabatic-invariants',
        caption: 'Slow parameter changes deform the phase ellipse while conserving its enclosed action area 2πI.',
      },
    },
    workedExample: {
      title: 'Energy Gain of a Slowly Stiffened Oscillator',
      problem:
        'A harmonic oscillator initially has energy $E_1 = 5.0\\text{ J}$ and frequency $\\omega_1 = 2.0\\text{ rad/s}$. If the spring constant is slowly increased until $\\omega_2 = 6.0\\text{ rad/s}$, find its final energy $E_2$.',
      given: ['E_1 = 5.0\\text{ J}, \\quad \\omega_1 = 2.0\\text{ rad/s}, \\quad \\omega_2 = 6.0\\text{ rad/s}'],
      steps: [
        {
          explanation: 'Equate the adiabatic invariant $I = E/\\omega$ before and after the slow ramp.',
          math: '\\frac{E_2}{\\omega_2} = \\frac{E_1}{\\omega_1}',
        },
        {
          explanation: 'Solve for $E_2$.',
          math: 'E_2 = E_1 \\frac{\\omega_2}{\\omega_1} = 5.0 \\times \\frac{6.0}{2.0} = 15.0\\text{ J}',
        },
      ],
      answer: 'The final energy triples to E₂ = 15.0 J while the action I = E/ω remains fixed at 2.5 J·s.',
    },
    simulationId: 'pt-canonical-adiabatic',
    checkYourUnderstanding: {
      prompt: 'When does a slowly varied harmonic oscillator maintain I = E(t)/ω(t) ≈ const?',
      options: [
        'When the dimensionless adiabaticity parameter |ω̇|/ω² ≪ 1 throughout the change',
        'Only when the total mechanical energy E(t) stays constant',
        'Only when the change happens instantaneously (t_ramp → 0)',
        'When the damping coefficient exceeds ω',
      ],
      correctIndex: 0,
      explanation: 'Adiabatic invariance holds whenever the fractional change in frequency per oscillation period (2π |ω̇|/ω²) is small.',
    },
    keywords: ['adiabatic invariants', 'action area', 'slow ramp', '27.11'],
  },
  {
    id: 'pt-resonance-nonlinear',
    chapterId: 'perturbation-theory',
    order: 12,
    sectionNumber: '27.12',
    title: 'Resonance and nonlinear response',
    shortDescription:
      'Frequency-amplitude bending along the backbone curve, bistable steady-state branches, and hysteresis jumps in driven Duffing oscillators.',
    conceptIntro:
      'In a driven damped linear oscillator, the resonance peak stays upright at $\\Omega = \\omega_0$ regardless of driving amplitude. Adding cubic nonlinearity ($\\ddot{x} + \\gamma\\dot{x} + \\omega_0^2 x + \\varepsilon x^3 = F_0\\cos\\Omega t$) bends the resonance peak along the amplitude-dependent backbone curve $\\Omega_{\\text{bb}}(A) \\approx \\sqrt{\\omega_0^2 + \\frac{3}{4}\\varepsilon A^2}$, creating a multi-valued bistable overhang above critical forcing.',
    physicalInterpretation:
      'Inside the bistable overhang, two distinct stable oscillation amplitudes coexist at the exact same driving frequency $\\Omega$—separated by an unstable saddle branch. Sweeping $\\Omega$ upward carries the system along the high-amplitude curve until a sudden downward jump cliff, whereas sweeping downward follows the low-amplitude branch until jumping up, producing classic nonlinear hysteresis.',
    mathematicalFormulation: {
      summary:
        'Harmonic balance / multiple-scale analysis near primary resonance yields a cubic polynomial in $A^2$ whose roots trace upper, unstable middle, and lower response branches.',
      equations: [
        {
          label: 'Duffing Nonlinear Frequency-Response Equation',
          latex: '\\left[\\left(\\omega_0^2 - \\Omega^2 + \\frac{3}{4}\\varepsilon A^2\\right)^2 + (\\gamma\\Omega)^2\\right] A^2 = F_0^2',
          context: 'At strong forcing F₀, this equation yields 3 real positive roots A inside the fold region.',
        },
        {
          label: 'Nonlinear Backbone Curve',
          latex: '\\Omega_{\\text{bb}}(A) = \\sqrt{\\omega_0^2 + \\frac{3}{4}\\varepsilon A^2}',
          context: 'Bends right for hardening springs (ε > 0) and left for softening springs (ε < 0).',
        },
      ],
    },
    visualExplanation: {
      description:
        'For hardening nonlinearity ($\\varepsilon > 0$), the resonance curve leans right along the dashed backbone, leaving two stable solid blue branches and an unstable dashed red middle branch.',
      diagram: {
        kind: 'pt-resonance-nonlinear',
        caption: 'Nonlinear Duffing resonance leans along the backbone curve and creates bistable hysteresis jumps.',
      },
    },
    workedExample: {
      title: 'Locating the Backbone Frequency at Large Amplitude',
      problem:
        'A driven Duffing MEMS resonator has $\\omega_0 = 2.0\\text{ rad/s}$ and hardening nonlinearity $\\varepsilon = 0.8\\text{ m}^{-2}\\text{s}^{-2}$. At what driving frequency does the backbone curve reach amplitude $A = 2.5\\text{ m}$?',
      given: ['\\omega_0 = 2.0, \\quad \\varepsilon = 0.8, \\quad A = 2.5'],
      steps: [
        {
          explanation: 'Evaluate the amplitude-dependent natural frequency along the backbone curve.',
          math: '\\Omega_{\\text{bb}}^2 = \\omega_0^2 + \\frac{3}{4}\\varepsilon A^2 = 4.0 + 0.75(0.8)(6.25) = 4.0 + 3.75 = 7.75',
        },
        {
          explanation: 'Take the square root to obtain $\\Omega_{\\text{bb}}$.',
          math: '\\Omega_{\\text{bb}} = \\sqrt{7.75} \\approx 2.78\\text{ rad/s}',
        },
      ],
      answer: 'The nonlinear resonance peak leans up to Ω_bb ≈ 2.78 rad/s at A = 2.5 m.',
    },
    simulationId: 'pt-nonlinear-resonance',
    checkYourUnderstanding: {
      prompt: 'Inside the overhang region of a driven Duffing oscillator with 3 steady-state amplitude roots A₁ < A₂ < A₃, which branches are physically observable in steady state?',
      options: [
        'The lowest branch A₁ and the highest branch A₃ (while the middle root A₂ is unstable)',
        'Only the middle branch A₂',
        'All three branches are unstable and diverge',
        'Only A₁ can ever be reached regardless of frequency sweep direction',
      ],
      correctIndex: 0,
      explanation: 'A₁ and A₃ are stable attractors reached depending on initial history (sweep direction), separated by the unstable saddle branch A₂.',
    },
    keywords: ['nonlinear resonance', 'duffing hysteresis', 'backbone curve', 'bistability', '27.12'],
  },
];
