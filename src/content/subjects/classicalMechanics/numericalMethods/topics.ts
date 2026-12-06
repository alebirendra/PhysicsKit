import type { TopicItem } from '../../../../types/physics';

export const NUMERICAL_METHODS_TOPICS: TopicItem[] = [
  {
    id: 'nm-numerical-eom',
    chapterId: 'numerical-methods',
    order: 1,
    sectionNumber: '32.1',
    title: 'Numerical solution of equations of motion',
    shortDescription:
      'Converting continuous second-order Newton or Euler-Lagrange ODEs into discrete first-order state-space time stepping.',
    conceptIntro:
      'While idealized harmonic oscillators and two-body Kepler orbits admit closed-form analytic solutions, real mechanical systems—coupled anharmonic pendulums, N-body gravitating clusters, and aerodynamic drag—rarely have elementary antiderivatives. Numerical methods approximate continuous trajectories $\\mathbf{y}(t)$ on a discrete time mesh $t_n = n\\Delta t$ by advancing a finite first-order system.',
    physicalInterpretation:
      'Instead of knowing the whole path at once, a computer walks forward millisecond by millisecond using instantaneous velocity and force.',
    mathematicalFormulation: {
      summary:
        'Every second-order equation $\\ddot{q} = a(q, \\dot{q}, t)$ splits cleanly into two coupled first-order state equations in phase vector $\\mathbf{y} = (q, v)^T$.',
      equations: [
        {
          label: 'State-Space Reduction',
          latex:
            '\\begin{aligned} \\mathbf{y}(t) &= \\begin{pmatrix} q(t) \\\\ v(t) \\end{pmatrix} \\\\ \\frac{d\\mathbf{y}}{dt} &= \\begin{pmatrix} v \\\\ F(q, v, t)/m \\end{pmatrix} \\end{aligned}',
          context: 'First-order state form lets universal explicit and symplectic steppers integrate any mechanical system.',
        },
      ],
    },
    visualExplanation: {
      description:
        'A smooth phase curve is discretized at equal steps t_0, t_1, t_2, ..., t_n with local slope arrows advancing state vector y.',
      diagram: {
        kind: 'nm-numerical-eom',
        caption: 'Discretizing continuous second-order mechanics into first-order state-space steps.',
      },
    },
    workedExample: {
      title: 'State Vector Form of a Damped Duffing Oscillator',
      problem:
        'Rewrite $\\ddot{x} + 0.2\\dot{x} + x + x^3 = 0$ as a first-order system for state vector $(y_1, y_2) = (x, \\dot{x})$.',
      given: ['y_1 = x', 'y_2 = \\dot{x}'],
      steps: [
        {
          explanation: 'Solve the original ODE for highest derivative ẏ₂ = ẍ in terms of y₁ and y₂.',
          math: '\\dot{y}_1 = y_2, \\quad \\dot{y}_2 = -0.2\\,y_2 - y_1 - y_1^3',
        },
      ],
      answer: 'ẏ = (y₂, −0.2y₂ − y₁ − y₁³)ᵀ.',
    },
    simulationId: 'nm-euler-rk4',
    checkYourUnderstanding: {
      prompt: 'How many coupled first-order scalar ODEs result from reducing a 3D particle equation m r̈ = F(r, ṙ, t)?',
      options: ['6 first-order equations (3 position + 3 velocity)', '3 equations', '2 equations', '1 equation'],
      correctIndex: 0,
      explanation: 'Each spatial coordinate x, y, z splits into two state variables (coordinate and velocity), giving 2×3 = 6.',
    },
    keywords: ['state space', 'discretization', 'ODE reduction', 'equations of motion', '32.1'],
  },
  {
    id: 'nm-ivp',
    chapterId: 'numerical-methods',
    order: 2,
    sectionNumber: '32.2',
    title: 'Initial-value problems',
    shortDescription:
      'Well-posed Cauchy conditions y(t₀) = y₀ and Picard-Lindelöf uniqueness across smooth phase-space vector fields.',
    conceptIntro:
      'Solving an initial-value problem (IVP) requires specifying both initial state $\\mathbf{y}(t_0) = \\mathbf{y}_0$—such as initial position $x_0$ and velocity $v_0$—and a deterministic force law $\\dot{\\mathbf{y}} = \\mathbf{f}(t, \\mathbf{y})$. When $\\mathbf{f}$ is Lipschitz continuous in $\\mathbf{y}$, the Picard–Lindelöf theorem guarantees a unique solution curve through $\\mathbf{y}_0$.',
    physicalInterpretation:
      'Phase-space trajectories of well-posed smooth mechanics never cross one another—once initial position and velocity are fixed, future motion is uniquely determined.',
    mathematicalFormulation: {
      summary:
        'Uniqueness depends on a bounded Lipschitz slope constant $L = \\sup |\\partial \\mathbf{f}/\\partial \\mathbf{y}|$.',
      equations: [
        {
          label: 'Cauchy IVP & Uniqueness',
          latex:
            '\\begin{aligned} \\frac{d\\mathbf{y}}{dt} &= \\mathbf{f}(t, \\mathbf{y}), \\quad \\mathbf{y}(t_0) = \\mathbf{y}_0 \\\\ \\|\\mathbf{f}(t,\\mathbf{y}_1) - \\mathbf{f}(t,\\mathbf{y}_2)\\| &\\le L\\|\\mathbf{y}_1 - \\mathbf{y}_2\\| \\end{aligned}',
          context: 'Small Lipschitz constant L allows larger stable integration steps Δt.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Non-intersecting phase-space integral curves radiate smoothly from distinct initial conditions y(t_0).',
      diagram: {
        kind: 'nm-ivp',
        caption: 'Unique non-crossing trajectories seeded by distinct initial conditions (q₀, p₀).',
      },
    },
    workedExample: {
      title: 'Lipschitz Bound for a Simple Pendulum',
      problem:
        'Find the Lipschitz constant $L$ for the force derivative $f(\\theta) = -(g/L_{\\text{arm}})\\sin\\theta$ with $g/L_{\\text{arm}} = 10\\text{ s}^{-2}$.',
      given: ['\\frac{\\partial f}{\\partial\\theta} = -10\\cos\\theta'],
      steps: [
        {
          explanation: 'Bound the maximum magnitude of ∂f/∂θ over all angles θ.',
          math: 'L = \\max_\\theta |\\!-10\\cos\\theta| = 10\\text{ s}^{-2}',
        },
      ],
      answer: 'L = 10 s⁻², confirming global uniqueness across all angles.',
    },
    simulationId: 'nm-euler-rk4',
    checkYourUnderstanding: {
      prompt: 'Why can two distinct classical mechanics trajectories never cross cleanly at the exact same point (q, p) in autonomous phase space?',
      options: [
        'By Picard–Lindelöf uniqueness, one point (q, p) fixes a single unique tangent f(q, p)',
        'Energy always vanishes at intersections',
        'Time stops moving forward at crossings',
        'Mass becomes negative on crossing curves',
      ],
      correctIndex: 0,
      explanation: 'At any regular phase point, vector field f(q, p) specifies one unique forward and backward history.',
    },
    keywords: ['initial value problem', 'Lipschitz', 'Picard-Lindelof', 'uniqueness', '32.2'],
  },
  {
    id: 'nm-euler-method',
    chapterId: 'numerical-methods',
    order: 3,
    sectionNumber: '32.3',
    title: 'Euler method',
    shortDescription:
      'First-order forward tangent stepping yₙ₊₁ = yₙ + Δt f(tₙ, yₙ), O(Δt) global error, and oscillator energy inflation.',
    conceptIntro:
      'The forward (explicit) Euler method freezes the derivative $\\mathbf{f}(t_n, \\mathbf{y}_n)$ across the entire step $\\Delta t$, stepping linearly along the initial tangent. While trivial to code, its local truncation error is $O(\\Delta t^2)$ and global error is $O(\\Delta t)$—worse, on any harmonic oscillator it systematically overshoots outward in phase space, pumping artificial energy at every step.',
    physicalInterpretation:
      'Walking along a tangent to a circle always steps outside the circle; after one full orbit the radial error compounds into an outward spiral.',
    mathematicalFormulation: {
      summary:
        'Applying explicit Euler to $\\ddot{x} = -\\omega_0^2 x$ multiplies total mechanical energy by $1 + (\\omega_0\\Delta t)^2$ every single step.',
      equations: [
        {
          label: 'Explicit Euler Step & Energy Amplification',
          latex:
            '\\begin{aligned} \\mathbf{y}_{n+1} &= \\mathbf{y}_n + \\Delta t\\,\\mathbf{f}(t_n, \\mathbf{y}_n) \\\\ E_{n+1} &= \\big(1 + \\omega_0^2 \\Delta t^2\\big) E_n \\end{aligned}',
          context: 'Explicit Euler is unconditionally unstable for undamped oscillators at any nonzero Δt.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Tangent steps march straight ahead off circular phase contours, spiraling outward with monotonically growing amplitude.',
      diagram: {
        kind: 'nm-euler-method',
        caption: 'Explicit Euler tangent stepping spiraling outside the true constant-energy circle.',
      },
    },
    workedExample: {
      title: 'One Harmonic Step with Explicit Euler',
      problem:
        'For $\\ddot{x} = -x$ ($\\omega_0 = 1$) starting at $x_0 = 1, v_0 = 0$ with step $\\Delta t = 0.2\\text{ s}$, compute $(x_1, v_1)$ and the new energy $E_1 / E_0$.',
      given: ['x_0 = 1', 'v_0 = 0', '\\Delta t = 0.2'],
      steps: [
        {
          explanation: 'Evaluate Euler updates for x₁ and v₁, then take the energy ratio 1 + (ω₀Δt)².',
          math: 'x_1 = 1 + 0.2(0) = 1.0, \\quad v_1 = 0 - 0.2(1) = -0.2, \\quad \\frac{E_1}{E_0} = 1 + 0.2^2 = 1.04',
        },
      ],
      answer: 'x₁ = 1.0, v₁ = −0.2, gaining 4% artificial energy in one step.',
    },
    simulationId: 'nm-euler-rk4',
    checkYourUnderstanding: {
      prompt: 'When explicit Euler integrates a simple harmonic oscillator (ω₀ > 0) with finite step Δt > 0, what happens to total energy E over many cycles?',
      options: [
        'It grows exponentially by (1 + ω₀²Δt²) per step',
        'It stays strictly bounded near E₀',
        'It decays smoothly to zero',
        'It oscillates below E₀ forever',
      ],
      correctIndex: 0,
      explanation: 'Every explicit Euler tangent step jumps radially outward from the circular phase contour, inflating energy monotonically.',
    },
    keywords: ['Euler method', 'forward Euler', 'truncation error', 'energy blowup', '32.3'],
  },
  {
    id: 'nm-modified-euler',
    chapterId: 'numerical-methods',
    order: 4,
    sectionNumber: '32.4',
    title: 'Modified Euler method',
    shortDescription:
      'Heun’s second-order predictor-corrector averaging slopes at start and predicted end to attain O(Δt²) global accuracy.',
    conceptIntro:
      'Instead of trusting only the tangent slope at the start of the interval, the Modified Euler (Heun) method takes a trial Euler prediction $\\tilde{\\mathbf{y}}_{n+1}$, evaluates the derivative $\\mathbf{k}_2$ at the endpoint, and averages $\\frac{1}{2}(\\mathbf{k}_1 + \\mathbf{k}_2)$. This midpoint cancellation eliminates the quadratic local error term, upgrading global convergence to second order $O(\\Delta t^2)$.',
    physicalInterpretation:
      'Checking the slope at both the departure point and the estimated landing point lets the step bend cleanly with orbital curvature.',
    mathematicalFormulation: {
      summary:
        'Heun’s predictor-corrector is the canonical two-stage explicit Runge–Kutta method (RK2).',
      equations: [
        {
          label: 'Modified Euler (Heun) Predictor-Corrector',
          latex:
            '\\begin{aligned} \\mathbf{k}_1 &= \\mathbf{f}(t_n, \\mathbf{y}_n) \\\\ \\mathbf{k}_2 &= \\mathbf{f}(t_n + \\Delta t, \\mathbf{y}_n + \\Delta t\\,\\mathbf{k}_1) \\\\ \\mathbf{y}_{n+1} &= \\mathbf{y}_n + \\frac{\\Delta t}{2}(\\mathbf{k}_1 + \\mathbf{k}_2) \\end{aligned}',
          context: 'Halving step Δt slashes global error by a factor of 4.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Slope vectors k₁ at the left edge and predicted k₂ at the right edge combine into an accurate chord across the curved trajectory.',
      diagram: {
        kind: 'nm-modified-euler',
        caption: 'Modified Euler averaging start slope k₁ and predicted endpoint slope k₂.',
      },
    },
    workedExample: {
      title: 'Heun Update for Harmonic Oscillator',
      problem:
        'Repeat the $\\ddot{x} = -x$ step from $x_0 = 1, v_0 = 0$ with $\\Delta t = 0.2\\text{ s}$ using Modified Euler.',
      given: ['\\mathbf{k}_1 = (0, -1)', '\\mathbf{y}_0 + 0.2\\mathbf{k}_1 = (1, -0.2)'],
      steps: [
        {
          explanation: 'Evaluate k₂ at the predicted state (1, −0.2) and average k₁ with k₂.',
          math: '\\mathbf{k}_2 = (-0.2, -1), \\quad x_1 = 1 + 0.1(0 - 0.2) = 0.98, \\quad v_1 = -0.2',
        },
      ],
      answer: 'x₁ = 0.98 (close to cos 0.2 = 0.98007!), v₁ = −0.2.',
    },
    simulationId: 'nm-euler-rk4',
    checkYourUnderstanding: {
      prompt: 'If you cut time step Δt in half for Modified Euler (Heun’s RK2) on a smooth fixed-interval problem, by what factor does global error shrink?',
      options: ['Approximately factor 4 (O(Δt²))', 'Factor 2 (O(Δt))', 'Factor 16 (O(Δt⁴))', 'Error stays constant'],
      correctIndex: 0,
      explanation: 'Second-order convergence scales global error as Δt², so (1/2)² = 1/4.',
    },
    keywords: ['modified Euler', 'Heun method', 'predictor corrector', 'RK2', '32.4'],
  },
  {
    id: 'nm-runge-kutta',
    chapterId: 'numerical-methods',
    order: 5,
    sectionNumber: '32.5',
    title: 'Runge-Kutta methods',
    shortDescription:
      'General multi-stage Butcher tableau family matching high-order Taylor expansions without symbolic derivative algebra.',
    conceptIntro:
      'Explicit Taylor series integrators achieve high precision but demand tedious analytic derivatives $\\ddot{f}, \\dddot{f}, \\dots$ of complicated force fields. Runge–Kutta (RK) methods match Taylor expansions through order $p$ purely by probing $\\mathbf{f}(t, \\mathbf{y})$ at cleverly weighted intermediate sub-steps summarized compactly in a Butcher tableau.',
    physicalInterpretation:
      'Instead of differentiating complex forces analytically, RK schemes sample the force landscape at strategic trial probes across a single time step.',
    mathematicalFormulation: {
      summary:
        'An $s$-stage explicit RK step weights internal stage slopes $\\mathbf{k}_i$ via node offsets $c_i$, matrix $a_{ij}$, and final weights $b_i$.',
      equations: [
        {
          label: 'General s-Stage Explicit Runge–Kutta Form',
          latex:
            '\\begin{aligned} \\mathbf{k}_i &= \\mathbf{f}\\!\\left(t_n + c_i \\Delta t,\\, \\mathbf{y}_n + \\Delta t\\sum_{j=1}^{i-1} a_{ij}\\mathbf{k}_j\\right) \\\\ \\mathbf{y}_{n+1} &= \\mathbf{y}_n + \\Delta t\\sum_{i=1}^{s} b_i\\mathbf{k}_i \\end{aligned}',
          context: 'Row-sum consistency requires ∑_i b_i = 1 and ∑_j a_{ij} = c_i.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Butcher tableau structure connects sub-interval nodes c_i, stage coupling matrix a_ij, and quadrature weights b_i.',
      diagram: {
        kind: 'nm-runge-kutta',
        caption: 'Butcher tableau architecture organizing multi-stage Runge–Kutta slopes.',
      },
    },
    workedExample: {
      title: 'Checking Quadrature Consistency',
      problem:
        'Verify that the three-stage Heun RK3 weights $b_1 = 1/4, b_2 = 0, b_3 = 3/4$ satisfy zeroth-order step consistency.',
      given: ['b = (\\tfrac{1}{4}, 0, \\tfrac{3}{4})'],
      steps: [
        {
          explanation: 'Sum the final quadrature weights b_i.',
          math: '\\sum_{i=1}^{3} b_i = \\frac{1}{4} + 0 + \\frac{3}{4} = 1',
        },
      ],
      answer: 'Weights sum exactly to 1, ensuring exact integration of constant velocities.',
    },
    simulationId: 'nm-euler-rk4',
    checkYourUnderstanding: {
      prompt: 'What is the primary practical advantage of Runge–Kutta methods over explicit high-order Taylor series integration?',
      options: [
        'They require only evaluations of force f(t, y) without symbolic higher-order partial derivatives',
        'They use zero force evaluations per step',
        'They require infinite memory of past steps',
        'They turn chaotic equations into linear oscillators',
      ],
      correctIndex: 0,
      explanation: 'Evaluating f at staged predictor points automatically mimics higher-order Taylor terms.',
    },
    keywords: ['Runge-Kutta', 'Butcher tableau', 'multi-stage', 'quadrature', '32.5'],
  },
  {
    id: 'nm-rk4',
    chapterId: 'numerical-methods',
    order: 6,
    sectionNumber: '32.6',
    title: 'Fourth-order Runge-Kutta method',
    shortDescription:
      'Classic four-stage RK4 weighting k₁ + 2k₂ + 2k₃ + k₄ for Simpson-like fourth-order O(Δt⁴) global precision.',
    conceptIntro:
      'Classic fourth-order Runge–Kutta (RK4) strikes a celebrated sweet spot between simplicity and precision. Evaluating one start slope $\\mathbf{k}_1$, two midpoint slopes $\\mathbf{k}_2, \\mathbf{k}_3$, and one end slope $\\mathbf{k}_4$ averages them with Simpson weights $(1, 2, 2, 1)/6$, achieving local error $O(\\Delta t^5)$ and global error $O(\\Delta t^4)$.',
    physicalInterpretation:
      'Like Simpson’s rule in quadrature, doubling weight at the interval center captures cubic curvature across the step, letting RK4 track orbits 1000× closer than Euler at equal Δt.',
    mathematicalFormulation: {
      summary:
        'Reducing RK4 step $\\Delta t$ by a factor of 10 shrinks global truncation error by a factor of $10^4 = 10{,}000$.',
      equations: [
        {
          label: 'Classic RK4 Algorithm',
          latex:
            '\\begin{aligned} \\mathbf{k}_1 &= \\mathbf{f}(t_n, \\mathbf{y}_n), \\quad \\mathbf{k}_2 = \\mathbf{f}(t_n + \\tfrac{h}{2}, \\mathbf{y}_n + \\tfrac{h}{2}\\mathbf{k}_1) \\\\ \\mathbf{k}_3 &= \\mathbf{f}(t_n + \\tfrac{h}{2}, \\mathbf{y}_n + \\tfrac{h}{2}\\mathbf{k}_2), \\quad \\mathbf{k}_4 = \\mathbf{f}(t_n + h, \\mathbf{y}_n + h\\mathbf{k}_3) \\\\ \\mathbf{y}_{n+1} &= \\mathbf{y}_n + \\frac{h}{6}(\\mathbf{k}_1 + 2\\mathbf{k}_2 + 2\\mathbf{k}_3 + \\mathbf{k}_4) \\end{aligned}',
          context: 'Four stages give exact stability on imaginary axis up to |ω₀ h| ≤ √8 ≈ 2.828.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Four staged sample probes across [t_n, t_n + h] place twin corrected evaluations at the midpoint before taking a 1:2:2:1 weighted jump.',
      diagram: {
        kind: 'nm-rk4',
        caption: 'Classic four-stage RK4 slope sampling at start, corrected midpoints, and endpoint.',
      },
    },
    workedExample: {
      title: 'Accuracy Gain from Step Halving in RK4',
      problem:
        'An RK4 integration with $\\Delta t = 0.1\\text{ s}$ finishes with position error $3.2\\times 10^{-5}\\text{ m}$. Estimate the expected global error if $\\Delta t$ is halved to $0.05\\text{ s}$.',
      given: ['\\text{err}(h) \\propto h^4', 'h_{\\text{new}} = h/2'],
      steps: [
        {
          explanation: 'Scale global error by (1/2)⁴ = 1/16.',
          math: '\\text{err}(0.05) \\approx \\frac{3.2\\times 10^{-5}}{2^4} = 2.0\\times 10^{-6}\\text{ m}',
        },
      ],
      answer: 'Approximately 2.0 × 10⁻⁶ m (16-fold error reduction).',
    },
    simulationId: 'nm-euler-rk4',
    checkYourUnderstanding: {
      prompt: 'In the classic RK4 update formula y_{n+1} = y_n + (h/6)(k₁ + 2k₂ + 2k₃ + k₄), what is the global error order in step size h?',
      options: ['Fourth order O(h⁴)', 'Second order O(h²)', 'First order O(h)', 'Fifth order O(h⁵)'],
      correctIndex: 0,
      explanation: 'Local error per step is O(h⁵), so summing ~T/h steps yields global error O(h⁴).',
    },
    keywords: ['RK4', 'fourth order', 'Simpson weights', 'Runge-Kutta', '32.6'],
  },
  {
    id: 'nm-adaptive-stepping',
    chapterId: 'numerical-methods',
    order: 7,
    sectionNumber: '32.7',
    title: 'Adaptive time-stepping methods',
    shortDescription:
      'Automatic step-size control via embedded RK45 pairs or step doubling to shrink Δt during steep accelerations.',
    conceptIntro:
      'Highly eccentric comets or stiff bouncing collisions spend long intervals drifting gently followed by violent bursts near closest approach. Fixed-step solvers either waste millions of tiny steps on flat segments or fail catastrophically during spikes. Adaptive algorithms estimate local error on the fly—comparing two embedded orders (Dormand–Prince RK45) or comparing one full step $h$ against two half steps $h/2$—and rescale $\\Delta t$ to match target tolerance $\\varepsilon$.',
    physicalInterpretation:
      'Think of a careful driver braking sharply through tight hairpins (tiny $\\Delta t$) and accelerating smoothly along open highways (large $\\Delta t$).',
    mathematicalFormulation: {
      summary:
        'Comparing full step $\\mathbf{y}^{(1)}$ and twin half-step $\\mathbf{y}^{(2)}$ estimates local truncation error and adapts step size smoothly.',
      equations: [
        {
          label: 'Step-Doubling Error & Optimal Rescaling',
          latex:
            '\\begin{aligned} e_{\\text{loc}} &\\approx \\frac{\\|\\mathbf{y}^{(2)} - \\mathbf{y}^{(1)}\\|}{2^p - 1} \\\\ h_{\\text{next}} &= 0.9\\,h\\left(\\frac{\\text{tol}}{e_{\\text{loc}}}\\right)^{1/(p+1)} \\end{aligned}',
          context: 'For RK4 (p=4), 2^4 − 1 = 15 yields both the error estimate and a 5th-order Richardson correction.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Time mesh dots pack tightly near fast trajectory curvature spikes while stretching cleanly across slow turning segments.',
      diagram: {
        kind: 'nm-adaptive-stepping',
        caption: 'Adaptive time mesh clustering small Δt at high acceleration while expanding across smooth regions.',
      },
    },
    workedExample: {
      title: 'Computing Rescaled Step Size',
      problem:
        'An adaptive RK4 stepper using step $h = 0.08\\text{ s}$ detects local error $e_{\\text{loc}} = 1.6\\times 10^{-5}$ while target tolerance is $\\text{tol} = 10^{-6}$. Find the new trial step size $h_{\\text{next}}$.',
      given: ['p = 4', 'h = 0.08', '\\text{tol}/e_{\\text{loc}} = 1/16'],
      steps: [
        {
          explanation: 'Apply the 1/(p+1) = 1/5 scaling rule with safety factor 0.9.',
          math: 'h_{\\text{next}} = 0.9(0.08)(1/16)^{1/5} \\approx 0.072 \\times 0.574 \\approx 0.041\\text{ s}',
        },
      ],
      answer: 'Shrink step from 0.080 s to ~0.041 s and retry.',
    },
    simulationId: 'nm-adaptive-oscillator',
    checkYourUnderstanding: {
      prompt: 'When an adaptive step-doubling solver finds local truncation error much smaller than requested tolerance (e_loc ≪ tol), what action does it take?',
      options: [
        'Accepts the step and cautiously increases Δt for the next step',
        'Halts the simulation immediately',
        'Shrinks Δt to zero',
        'Reverses time direction',
      ],
      correctIndex: 0,
      explanation: 'Accepting the step and scaling Δt upward avoids wasting computational effort on easy, smooth intervals.',
    },
    keywords: ['adaptive step', 'RK45', 'Dormand-Prince', 'step doubling', '32.7'],
  },
  {
    id: 'nm-oscillators',
    chapterId: 'numerical-methods',
    order: 8,
    sectionNumber: '32.8',
    title: 'Numerical integration of oscillators',
    shortDescription:
      'Phase lag, amplitude distortion, and stiff nonlinear Duffing frequency response under finite-step time integration.',
    conceptIntro:
      'Oscillators repeat endlessly, making them harsh stress tests for numerical integrators: even tiny single-step amplitude or phase errors compound coherently across thousands of periods. Non-symplectic schemes exhibit artificial damping or blow-up along limit cycles and centers, whereas nonlinear oscillators like Duffing springs ($\\ddot{x} + x + \\mu x^3 = 0$) also demand rapid step adjustment when large $\\mu$ stiffens turning points.',
    physicalInterpretation:
      'Watching a pendulum simulation drift faster or pump itself higher with each swing reveals purely numerical phase and amplitude artifacts.',
    mathematicalFormulation: {
      summary:
        'Each integrator modifies the effective natural frequency $\\omega_{\\text{num}}$ and radial damping $\\gamma_{\\text{num}}$ slightly.',
      equations: [
        {
          label: 'Nonlinear Duffing & Numerical Phase Drift',
          latex:
            '\\begin{aligned} \\ddot{x} + \\omega_0^2 x + \\mu x^3 &= 0 \\\\ \\Delta\\phi(t) &= (\\omega_{\\text{num}} - \\omega_{\\text{exact}})t \\end{aligned}',
          context: 'Higher-order RK4 and adaptive steppers track stiff turning accelerations with minimal phase error.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Comparing exact closed anharmonic loops against non-symplectic spirals and accurate adaptive-step tracks.',
      diagram: {
        kind: 'nm-oscillators',
        caption: 'Nonlinear oscillator waveform showing tight adaptive points at steep anharmonic accelerations.',
      },
    },
    workedExample: {
      title: 'Step Bound on a Stiff Oscillator',
      problem:
        'A linear oscillator has angular frequency $\\omega_0 = 20\\text{ rad/s}$ ($T \\approx 0.314\\text{ s}$). To resolve each cycle with at least 25 steps, how large can $\\Delta t$ be?',
      given: ['T = 2\\pi/20 \\approx 0.3142\\text{ s}', 'N_{\\text{per cycle}} = 25'],
      steps: [
        {
          explanation: 'Divide period T by desired steps per cycle.',
          math: '\\Delta t \\le \\frac{T}{25} = \\frac{0.3142}{25} \\approx 0.0126\\text{ s}',
        },
      ],
      answer: 'Δt ≤ 0.0126 s (~12.6 ms).',
    },
    simulationId: 'nm-adaptive-oscillator',
    checkYourUnderstanding: {
      prompt: 'Why do nonlinear oscillators with large stiffening term μx³ benefit strongly from adaptive time-stepping?',
      options: [
        'Instantaneous stiffness ω_eff = √(1 + 3μx²) spikes near turning extremes x_max, requiring smaller Δt there',
        'Adaptive solvers convert x³ into linear x',
        'Energy vanishes automatically near x = 0',
        'Turning points have infinite period',
      ],
      correctIndex: 0,
      explanation: 'Velocity reversals at large amplitude experience extreme restoring jerk, demanding finer temporal resolution.',
    },
    keywords: ['numerical oscillators', 'Duffing', 'phase error', 'amplitude drift', '32.8'],
  },
  {
    id: 'nm-central-force',
    chapterId: 'numerical-methods',
    order: 9,
    sectionNumber: '32.9',
    title: 'Numerical solution of central-force problems',
    shortDescription:
      'Integrating inverse-square planetary ellipses while controlling artificial aphelion precession and perihelion energy spikes.',
    conceptIntro:
      'In inverse-square gravity $\\ddot{\\mathbf{r}} = -\\mu\\mathbf{r}/|\\mathbf{r}|^3$, eccentric orbits dive close to $r_p = a(1-e)$ where acceleration surges as $r^{-2}$. Non-symplectic fixed integrators break conservation of the Laplace–Runge–Lenz vector, causing ideal closed ellipses to precess artificially or spiral inward/outward, whereas symplectic Velocity-Verlet preserves angular momentum identically and bounds energy cleanly.',
    physicalInterpretation:
      'Even a 0.1% energy leak every perihelion pass causes an eccentric comet orbit to either precess wildly like a rosette or tear open into an escape hyperbola.',
    mathematicalFormulation: {
      summary:
        'Symplectic splitting conserves discrete angular momentum $\\mathbf{L}_n = \\mathbf{r}_n \\times \\mathbf{v}_n$ to machine precision.',
      equations: [
        {
          label: 'Kepler Central-Force Integrator',
          latex:
            '\\begin{aligned} \\ddot{\\mathbf{r}} &= -\\frac{GM}{|\\mathbf{r}|^3}\\mathbf{r} \\\\ \\mathbf{L}_{n+1} &= \\mathbf{r}_{n+1} \\times \\mathbf{v}_{n+1} = \\mathbf{L}_n \\quad (\\text{Verlet}) \\end{aligned}',
          context: 'Explicit Verlet updates preserve exact central-force angular momentum on every discrete step.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Closed Velocity-Verlet planetary ellipse around focus M contrasted with spiraling non-symplectic Euler orbit.',
      diagram: {
        kind: 'nm-central-force',
        caption: 'Closed Kepler ellipse integrated via symplectic Velocity-Verlet vs. spiraling explicit Euler drift.',
      },
    },
    workedExample: {
      title: 'Perihelion Speed for Prescribed Eccentricity',
      problem:
        'A unit-mass planet orbits a fixed star ($GM = 1$) starting at perihelion $r_p = 1 - e$ with eccentricity $e = 0.5$. Compute its required initial speed $v_p$.',
      given: ['\\mu = 1', 'e = 0.5', 'r_p = 0.5'],
      steps: [
        {
          explanation: 'Use vis-viva / conic perihelion relation v_p² = (μ/r_p)(1 + e).',
          math: 'v_p = \\sqrt{\\frac{1}{0.5}(1 + 0.5)} = \\sqrt{3} \\approx 1.732',
        },
      ],
      answer: 'v_p = √3 ≈ 1.732.',
    },
    simulationId: 'nm-central-chaos',
    checkYourUnderstanding: {
      prompt: 'Which conserved vector of the ideal 1/r² Kepler problem is identically preserved to floating-point roundoff by Velocity-Verlet?',
      options: [
        'Specific angular momentum L = r × v',
        'Instantaneous radius |r| on eccentric ellipses',
        'Cartesian velocity component v_x',
        'Acceleration magnitude |a|',
      ],
      correctIndex: 0,
      explanation: 'Because every kick is strictly parallel to r_n, r_n × Δv = 0 leaves r × v exact.',
    },
    keywords: ['central force', 'Kepler orbit', 'perihelion', 'precession', '32.9'],
  },
  {
    id: 'nm-rigid-body',
    chapterId: 'numerical-methods',
    order: 10,
    sectionNumber: '32.10',
    title: 'Numerical rigid-body dynamics',
    shortDescription:
      'Integrating Euler’s rotational equations alongside unit quaternions q on SO(3) without Euler-angle gimbal lock.',
    conceptIntro:
      'Numerical rigid-body dynamics evolves both body-frame angular velocity $\\boldsymbol{\\omega}$ via Euler’s torque equations and 3D orientation $R \\in SO(3)$. Representing orientation with Euler angles introduces coordinate singularities (gimbal lock) near pitch $\\pm 90^\\circ$, so flight simulators and physics engines propagate unit quaternions $\\dot{q} = \\frac{1}{2}\\Omega(\\boldsymbol{\\omega})q$ and renormalize $|q| = 1$.',
    physicalInterpretation:
      'Updating a 4-component unit quaternion spins a spacecraft or asymmetric tennis racket smoothly through any tumbling orientation without ever hitting a pole singularity.',
    mathematicalFormulation: {
      summary:
        'Coupled Euler dynamics preserves $|\\mathbf{L}| = \\sqrt{I_1^2\\omega_1^2 + I_2^2\\omega_2^2 + I_3^2\\omega_3^2}$ while quaternion propagation avoids singularities.',
      equations: [
        {
          label: 'Euler Spin & Unit-Quaternion Kinematics',
          latex:
            '\\begin{aligned} I_i\\dot{\\omega}_i &= (I_j - I_k)\\omega_j\\omega_k + \\tau_i \\\\ \\dot{\\mathbf{q}}_{\\text{rot}} &= \\frac{1}{2}\\,(0, \\boldsymbol{\\omega})\\otimes\\mathbf{q}_{\\text{rot}}, \\quad \\|\\mathbf{q}_{\\text{rot}}\\| = 1 \\end{aligned}',
          context: 'Intermediate-axis Dzhanibekov flips appear accurately when RK4 integrates Euler’s coupled ODEs.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Polhode intersection of angular momentum sphere and kinetic energy ellipsoid alongside singularity-free quaternion orientation.',
      diagram: {
        kind: 'nm-rigid-body',
        caption: 'Polhode angular-velocity trajectory on the energy ellipsoid conserving |L|.',
      },
    },
    workedExample: {
      title: 'Checking Torque-Free Rotational Rate',
      problem:
        'An asymmetric body has principal inertias $(I_1, I_2, I_3) = (1, 2, 3)\\text{ kg}\\cdot\\text{m}^2$ and instantaneous spin $\\boldsymbol{\\omega} = (1, 1, 1)\\text{ rad/s}$. Compute $\\dot{\\omega}_1$ under zero external torque.',
      given: ['I_1 = 1', 'I_2 = 2', 'I_3 = 3', '\\omega_2 = \\omega_3 = 1'],
      steps: [
        {
          explanation: 'Substitute into Euler’s first-axis equation I₁ω̇₁ = (I₂ − I₃)ω₂ω₃.',
          math: '\\dot{\\omega}_1 = \\frac{(2 - 3)(1)(1)}{1} = -1\\text{ rad/s}^2',
        },
      ],
      answer: 'ω̇₁ = −1 rad/s².',
    },
    simulationId: 'nm-symplectic-verlet',
    checkYourUnderstanding: {
      prompt: 'Why do 3D rigid-body physics engines overwhelmingly propagate unit quaternions rather than Euler angles (φ, θ, ψ)?',
      options: [
        'Quaternions completely avoid gimbal-lock singularities and keep uniform step conditioning everywhere on SO(3)',
        'Euler angles cannot describe rotations about the z-axis',
        'Quaternions automatically double kinetic energy',
        'Quaternions work only in two dimensions',
      ],
      correctIndex: 0,
      explanation: 'Unit quaternions double-cover SO(3) smoothly without any singular polar configurations.',
    },
    keywords: ['rigid body', 'Euler equations', 'quaternion', 'gimbal lock', '32.10'],
  },
  {
    id: 'nm-symplectic',
    chapterId: 'numerical-methods',
    order: 11,
    sectionNumber: '32.11',
    title: 'Symplectic integrators',
    shortDescription:
      'Structure-preserving canonical steps whose Jacobian satisfies MᵀJM = J, guaranteeing exact phase-space area conservation.',
    conceptIntro:
      'Standard explicit Runge–Kutta integrators chase high local accuracy yet slowly bleed or inject mechanical energy over thousands of cycles because they ignore Hamiltonian symplectic geometry. Symplectic integrators compose shear kicks and drifts whose combined Jacobian satisfies $M^T J M = J$, conserving exact phase-space volume and orbiting an exact nearby "shadow Hamiltonian" $\\tilde{H} = H + O(\\Delta t^p)$.',
    physicalInterpretation:
      'Because a symplectic step traces a slightly modified conservative Hamiltonian cleanly, orbital energy merely wobbles around $E_0$ instead of drifting away forever.',
    mathematicalFormulation: {
      summary:
        'A discrete map $(q_n, p_n)\\mapsto (q_{n+1}, p_{n+1})$ is symplectic iff $\\det(M) = 1$ (in 1 DOF) and $\\partial q_{n+1}/\\partial q_n \\cdot \\partial p_{n+1}/\\partial p_n - \\dots = 1$.',
      equations: [
        {
          label: 'Symplectic Jacobian & Shadow Hamiltonian',
          latex:
            '\\begin{aligned} M^T J M &= J, \\quad J = \\begin{pmatrix} 0 & I \\\\ -I & 0 \\end{pmatrix} \\\\ \\tilde{H}(q, p) &= H(q, p) + \\Delta t^p H_p(q, p) + \\dots \\end{aligned}',
          context: 'Zero secular energy drift holds over astronomically long integration times.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Comparison of bounded oscillating shadow-Hamiltonian energy error in symplectic methods vs. secular RK4 drift and Euler blow-up.',
      diagram: {
        kind: 'nm-symplectic',
        caption: 'Bounded symplectic shadow-Hamiltonian oscillations vs. monotonic non-symplectic drift.',
      },
    },
    workedExample: {
      title: 'Symplectic Determinant of a Kick-Drift Map',
      problem:
        'A discrete leapfrog step composes kick $p\' = p + h F(q)$ ($q\'=q$) with drift $q_{n+1} = q\' + h p\'/m$ ($p_{n+1}=p\'$). Show that its total phase-space Jacobian determinant equals 1.',
      given: ['M_{\\text{kick}} = \\begin{pmatrix} 1 & 0 \\\\ hF\'(q) & 1 \\end{pmatrix}', 'M_{\\text{drift}} = \\begin{pmatrix} 1 & h/m \\\\ 0 & 1 \\end{pmatrix}'],
      steps: [
        {
          explanation: 'Evaluate det(M_drift · M_kick) = det(M_drift) · det(M_kick).',
          math: '\\det(M_{\\text{total}}) = 1 \\times 1 = 1',
        },
      ],
      answer: 'det(M) = 1 identically for all force laws F(q) and any step h.',
    },
    simulationId: 'nm-symplectic-verlet',
    checkYourUnderstanding: {
      prompt: 'Why does a 2nd-order symplectic integrator beat even a 4th-order standard RK4 solver over 10,000 planetary orbits?',
      options: [
        'Symplectic structure bounds energy error around a conserved shadow Hamiltonian with zero secular drift',
        'Symplectic integrators force Δt = 0 automatically',
        'RK4 diverges after 2 steps on any circle',
        'Symplectic solvers require zero force evaluations',
      ],
      correctIndex: 0,
      explanation: 'Even tiny per-orbit dissipative RK4 errors accumulate secularly, whereas symplectic energy errors stay bounded.',
    },
    keywords: ['symplectic integrator', 'Liouville', 'shadow Hamiltonian', 'structure preserving', '32.11'],
  },
  {
    id: 'nm-verlet-algorithms',
    chapterId: 'numerical-methods',
    order: 12,
    sectionNumber: '32.12',
    title: 'Verlet and velocity-Verlet algorithms',
    shortDescription:
      'Time-reversible second-order symplectic position-Verlet and Kick-Drift-Kick velocity-Verlet updates.',
    conceptIntro:
      'Størmer–Verlet and Velocity-Verlet are the workhorses of molecular dynamics and orbital astrodynamics. Standard position Verlet advances $q_{n+1} = 2q_n - q_{n-1} + a(q_n)\\Delta t^2$, while Velocity-Verlet stores $(q_n, v_n)$ cleanly at synchronous timestamps via a symmetric half-kick, full position drift, and second half-kick—requiring only one new force evaluation per step.',
    physicalInterpretation:
      'Straddling acceleration updates symmetrically at the midpoint makes the discrete algorithm invariant under time reversal $\\Delta t \\mapsto -\\Delta t$.',
    mathematicalFormulation: {
      summary:
        'Velocity-Verlet achieves $O(\\Delta t^2)$ global accuracy, exact time reversibility, and symplectic area preservation with 1 force call per step.',
      equations: [
        {
          label: 'Kick-Drift-Kick Velocity-Verlet',
          latex:
            '\\begin{aligned} v_{n+1/2} &= v_n + \\frac{\\Delta t}{2} a(q_n) \\\\ q_{n+1} &= q_n + \\Delta t\\,v_{n+1/2} \\\\ v_{n+1} &= v_{n+1/2} + \\frac{\\Delta t}{2} a(q_{n+1}) \\end{aligned}',
          context: 'Synchronous q_n and v_n make energy diagnostics trivial at every single timestamp.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Symmetric three-stage Kick-Drift-Kick timeline illustrating half-step momentum updates bracketing full-step coordinate drift.',
      diagram: {
        kind: 'nm-verlet-algorithms',
        caption: 'Symmetric Kick-Drift-Kick structure of the Velocity-Verlet algorithm.',
      },
    },
    workedExample: {
      title: 'One Velocity-Verlet Step on a Harmonic Spring',
      problem:
        'Apply one Velocity-Verlet step with $\\Delta t = 0.2\\text{ s}$ to $a(q) = -q$ from $q_0 = 1, v_0 = 0$. Compare energy $E_1$ to $E_0 = 0.5$.',
      given: ['a_0 = -1', '\\Delta t = 0.2'],
      steps: [
        {
          explanation: 'Execute half-kick, drift, re-evaluate force a₁ = −q₁, and finish second half-kick.',
          math: 'v_{1/2} = -0.1, \\; q_1 = 0.98, \\; a_1 = -0.98, \\; v_1 = -0.198 \\implies E_1 = 0.4998',
        },
      ],
      answer: 'q₁ = 0.98, v₁ = −0.198, energy stays within 0.04% of E₀.',
    },
    simulationId: 'nm-symplectic-verlet',
    checkYourUnderstanding: {
      prompt: 'How many force evaluations a(q) per time step does Velocity-Verlet require once initialization a(q₀) is known?',
      options: ['Exactly 1 new force evaluation (a(q_{n+1}) reuses into the next step)', '4 evaluations', '2 distinct evaluations', '8 evaluations'],
      correctIndex: 0,
      explanation: 'The newly computed a(q_{n+1}) serves directly as the starting acceleration a_n of step n+1.',
    },
    keywords: ['Verlet', 'velocity-Verlet', 'leapfrog', 'time reversible', '32.12'],
  },
  {
    id: 'nm-energy-errors',
    chapterId: 'numerical-methods',
    order: 13,
    sectionNumber: '32.13',
    title: 'Energy conservation and numerical errors',
    shortDescription:
      'Balancing truncation error O(h^p) against IEEE-754 floating-point roundoff limits and monitoring Hamiltonian invariants.',
    conceptIntro:
      'Total numerical error splits into two competing sources: discretization truncation error shrinking as $\\Delta t^p$, and finite-precision IEEE-754 roundoff error growing as $N_{\\text{steps}}\\epsilon_{\\text{mach}} \\propto \\Delta t^{-1}$ when $\\Delta t$ becomes absurdly tiny. Monitoring conserved physical invariants—total energy $E$, momentum $\\mathbf{P}$, and angular momentum $\\mathbf{L}$—provides an automatic truthfulness check on any simulation.',
    physicalInterpretation:
      'Making time step $\\Delta t$ smaller helps only up to the sweet spot where cumulative roundoff noise overtakes truncation accuracy.',
    mathematicalFormulation: {
      summary:
        'Total error combines decreasing truncation scaling $C_1\\Delta t^p$ and increasing roundoff accumulation $C_2\\epsilon_{\\text{mach}}/\\Delta t$.',
      equations: [
        {
          label: 'Truncation vs. Roundoff Trade-Off',
          latex:
            '\\begin{aligned} \\varepsilon_{\\text{tot}}(\\Delta t) &\\approx C_1 \\Delta t^p + \\frac{C_2 \\epsilon_{\\text{mach}}}{\\Delta t} \\\\ \\Delta E(t) &= \\frac{E_{\\text{num}}(t) - E_0}{E_0} \\end{aligned}',
          context: 'Double precision (64-bit IEEE-754) provides machine epsilon ε_mach ≈ 2.22 × 10^-16.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Log-log error U-curve plotting truncation slope p descending from the right until intersecting rising floating-point roundoff on the left.',
      diagram: {
        kind: 'nm-energy-errors',
        caption: 'V-shaped log-log trade-off between truncation error O(Δt^p) and roundoff accumulation.',
      },
    },
    workedExample: {
      title: 'Optimal Step Size for Double-Precision RK4',
      problem:
        'Roughly estimate the optimal step size $h^*$ where truncation error $h^4$ balances single-step roundoff $\\epsilon_{\\text{mach}}/h$ with $\\epsilon_{\\text{mach}} \\approx 10^{-16}$.',
      given: ['h^4 \\sim 10^{-16}/h \\implies h^5 \\sim 10^{-16}'],
      steps: [
        {
          explanation: 'Take the fifth root of 10^{-16}.',
          math: 'h^* \\sim (10^{-16})^{1/5} \\approx 6\\times 10^{-4}',
        },
      ],
      answer: 'Optimal step balances around Δt ~ 10⁻³–10⁻⁴ in double precision.',
    },
    simulationId: 'nm-symplectic-verlet',
    checkYourUnderstanding: {
      prompt: 'What happens to total integration error if you shrink Δt all the way down to 10⁻¹³ in double precision over a long 100-second run?',
      options: [
        'Roundoff noise over 10¹⁵ arithmetic additions overwhelms accuracy and degrades the solution',
        'Accuracy hits exact zero identically',
        'Truncation error grows linearly with 1/Δt',
        'Energy conservation improves infinitely',
      ],
      correctIndex: 0,
      explanation: 'At ultra-tiny Δt, adding trillions of tiny rounded increments accumulates catastrophic cancellation and random-walk roundoff.',
    },
    keywords: ['energy drift', 'roundoff error', 'truncation error', 'IEEE-754', '32.13'],
  },
  {
    id: 'nm-stability-convergence',
    chapterId: 'numerical-methods',
    order: 14,
    sectionNumber: '32.14',
    title: 'Stability and convergence',
    shortDescription:
      'Dahlquist test equation ẏ = λy, amplification factor |R(z)| ≤ 1, absolute stability regions, and Lax equivalence.',
    conceptIntro:
      'Accuracy alone does not prevent numerical explosion: a solver must also be linearly stable at step size $\\Delta t$. Testing $\\mathbf{y}_{n+1} = R(\\lambda \\Delta t)\\mathbf{y}_n$ on the scalar Dahlquist model $\\dot{y} = \\lambda y$ maps each integrator’s absolute stability region $|R(z)| \\le 1$ in the complex $z = \\lambda\\Delta t$ plane, dictating maximum safe time steps for damped and oscillatory modes.',
    physicalInterpretation:
      'Pure oscillators sit on the imaginary axis $z = \\pm i\\omega_0\\Delta t$: Euler falls strictly outside the stability disk (always grows!), while RK4 encloses imaginary modes up to $\\omega_0\\Delta t \\le 2.828$.',
    mathematicalFormulation: {
      summary:
        'Stability plus consistency implies convergence (Lax–Richtmyer principle) as $\\Delta t \\to 0$.',
      equations: [
        {
          label: 'Dahlquist Amplification Functions',
          latex:
            '\\begin{aligned} R_{\\text{Euler}}(z) &= 1 + z, \\quad |R_{\\text{Euler}}(i\\omega h)| = \\sqrt{1 + (\\omega h)^2} > 1 \\\\ R_{\\text{RK4}}(z) &= 1 + z + \\frac{z^2}{2} + \\frac{z^3}{6} + \\frac{z^4}{24} \\end{aligned}',
          context: 'For real decay λ = −γ < 0, explicit Euler demands γΔt ≤ 2 while RK4 permits γΔt ≤ 2.785.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Nested stability regions in the complex z = λΔt plane showing Euler’s circle tangent at z = 0 vs. RK4 enclosing part of the imaginary axis.',
      diagram: {
        kind: 'nm-stability-convergence',
        caption: 'Absolute stability regions |R(z)| ≤ 1 in complex z = λΔt plane for Euler, RK2, and RK4.',
      },
    },
    workedExample: {
      title: 'Maximum Euler Step for Stiff Damping',
      problem:
        'A strongly overdamped velocity relaxes as $\\dot{v} = -50\\,v$ ($\\lambda = -50\\text{ s}^{-1}$). What maximum step $\\Delta t_{\\max}$ keeps explicit Euler bounded?',
      given: ['z = -50\\Delta t', '|1 + z| \\le 1'],
      steps: [
        {
          explanation: 'Require 1 − 50Δt ≥ −1 for non-growing decay.',
          math: '50\\Delta t \\le 2 \\implies \\Delta t_{\\max} = 0.04\\text{ s}',
        },
      ],
      answer: 'Δt_max = 0.04 s (40 ms); larger steps flip sign and blow up exponentially.',
    },
    simulationId: 'nm-euler-rk4',
    checkYourUnderstanding: {
      prompt: 'For pure harmonic oscillation z = iω₀Δt on the imaginary axis, how does explicit Euler’s amplification factor |R(z)| behave for any Δt > 0?',
      options: [
        'Strictly greater than 1 (|1 + iω₀Δt| = √(1 + ω₀²Δt²) > 1), making explicit Euler unconditionally unstable',
        'Strictly equal to 1 for small Δt',
        'Strictly less than 1 whenever Δt < 2/ω₀',
        'Equals zero at Δt = 1/ω₀',
      ],
      correctIndex: 0,
      explanation: 'Euler’s stability circle |1 + z| ≤ 1 is tangent to the imaginary axis only at z = 0, excluding all positive Δt.',
    },
    keywords: ['Dahlquist', 'stability region', 'convergence', 'stiffness', '32.14'],
  },
  {
    id: 'nm-chaos-sensitivity',
    chapterId: 'numerical-methods',
    order: 15,
    sectionNumber: '32.15',
    title: 'Chaos and numerical sensitivity',
    shortDescription:
      'Lyapunov exponential divergence δ(t) ~ δ₀ exp(λ₁ t), finite predictability horizons, and shadowing lemma on chaotic attractors.',
    conceptIntro:
      'When integrating chaotic systems such as a double pendulum or Lorenz attractor, positive Lyapunov exponent $\\lambda_1 > 0$ multiplies any tiny floating-point roundoff $\\delta_0 \\sim 10^{-15}$ by $e^{\\lambda_1 t}$ at every instant. Thus no individual numerical trajectory tracks the true microstate past the Lyapunov horizon $t_p \\approx \\frac{1}{\\lambda_1}\\ln(\\Delta/\\delta_0)$—yet by the Anosov–Bowen shadowing lemma, it faithfully shadows a genuine nearby physical trajectory.',
    physicalInterpretation:
      'Even changing double-precision rounding order splits twin chaotic trajectories completely after ~15–20 Lyapunov times, while still reproducing exact attractor statistics.',
    mathematicalFormulation: {
      summary:
        'Each decade of precision gains only $\\Delta t_p = \\ln(10)/\\lambda_1$ additional seconds of deterministic forecast.',
      equations: [
        {
          label: 'Lyapunov Error Amplification & Horizon',
          latex:
            '\\begin{aligned} \\|\\delta\\mathbf{y}(t)\\| &\\approx \\delta_0\\,e^{\\lambda_1 t} \\\\ t_{\\text{horizon}} &\\approx \\frac{1}{\\lambda_1}\\ln\\!\\left(\\frac{\\Delta_{\\text{macro}}}{\\delta_0}\\right) \\end{aligned}',
          context: 'Reducing initial error from 10^-2 to 10^-6 adds roughly (4 ln 10)/λ₁ seconds of predictability.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Twin chaotic trajectories overlap tightly up to predictability horizon t_p before branching dramatically across opposite attractor lobes.',
      diagram: {
        kind: 'nm-chaos-sensitivity',
        caption: 'Exponential Lyapunov growth separating twin trajectories past predictability horizon t_p.',
      },
    },
    workedExample: {
      title: 'Doubling Precision vs. Forecast Horizon',
      problem:
        'A chaotic pendulum has leading Lyapunov exponent $\\lambda_1 = 0.90\\text{ s}^{-1}$. How many extra seconds of forecast horizon are gained by shrinking initial error from $\\delta_0 = 10^{-3}$ to $10^{-6}$?',
      given: ['\\lambda_1 = 0.90\\text{ s}^{-1}', '\\delta_A / \\delta_B = 10^3'],
      steps: [
        {
          explanation: 'Evaluate Δt_horizon = (1/λ₁) ln(10³).',
          math: '\\Delta t_p = \\frac{\\ln(1000)}{0.90} \\approx \\frac{6.908}{0.90} \\approx 7.68\\text{ s}',
        },
      ],
      answer: 'Roughly 7.7 extra seconds despite improving accuracy by 1000×.',
    },
    simulationId: 'nm-central-chaos',
    checkYourUnderstanding: {
      prompt: 'Improving numerical solver precision by a factor of 1,000,000× (6 extra digits) extends deterministic forecasting on a chaotic system only by:',
      options: [
        'A modest additive logarithmic increment (6 ln 10)/λ₁',
        'A factor of 1,000,000× in forecast duration',
        'Forever—all chaos vanishes at 64-bit precision',
        'Zero change because roundoff always dominates immediately at t = 0',
      ],
      correctIndex: 0,
      explanation: 'Exponential separation exp(λ₁t) turns multiplicative precision gains into merely additive logarithmic time gains.',
    },
    keywords: ['chaos', 'Lyapunov exponent', 'predictability horizon', 'shadowing lemma', '32.15'],
  },
  {
    id: 'nm-computational-vis',
    chapterId: 'numerical-methods',
    order: 16,
    sectionNumber: '32.16',
    title: 'Computational visualization',
    shortDescription:
      'Diagnostic phase portraits, log-error convergence plots, Poincaré sections, and real-time invariant animations.',
    conceptIntro:
      'Raw tables of $(t_n, q_n, p_n)$ hide qualitative dynamics until transformed into purposeful scientific visualizations: multi-panel dashboards pairing real-space animation with $(q, p)$ phase portraits, log-log $\\Delta t$ convergence slopes validating solver order $p$, energy-drift time series detecting non-symplectic decay, and Poincaré return slices exposing hidden tori and chaotic webs.',
    physicalInterpretation:
      'Looking at a phase portrait and an energy-error ribbon simultaneously immediately tells an engineer whether a spiral is real friction or a broken numerical step.',
    mathematicalFormulation: {
      summary:
        'A log-log plot of global error versus step size $\\Delta t$ yields a straight line whose slope equals the integrator convergence order $p$.',
      equations: [
        {
          label: 'Log-Log Order Verification & Diagnostics',
          latex:
            '\\begin{aligned} \\ln \\varepsilon(\\Delta t) &\\approx \\ln C + p\\,\\ln(\\Delta t) \\\\ p &= \\frac{\\ln(\\varepsilon_1 / \\varepsilon_2)}{\\ln(\\Delta t_1 / \\Delta t_2)} \\end{aligned}',
          context: 'Measuring slope p ≈ 1 (Euler), 2 (Verlet/RK2), or 4 (RK4) verifies bug-free solver implementation.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Log-log convergence slopes (1, 2, 4) paired with side-by-side phase orbit and live energy diagnostic strips.',
      diagram: {
        kind: 'nm-computational-vis',
        caption: 'Log-log error-vs-Δt slopes validating order 1, order 2, and order 4 convergence.',
      },
    },
    workedExample: {
      title: 'Extracting Solver Order from Log-Log Errors',
      problem:
        'Running a solver at $\\Delta t_1 = 0.1$ gives error $\\varepsilon_1 = 2.4\\times 10^{-4}$, and at $\\Delta t_2 = 0.05$ gives $\\varepsilon_2 = 1.5\\times 10^{-5}$. Identify its empirical convergence order $p$.',
      given: ['\\varepsilon_1 / \\varepsilon_2 = 16', '\\Delta t_1 / \\Delta t_2 = 2'],
      steps: [
        {
          explanation: 'Take base-2 logarithm of the error ratio.',
          math: 'p = \\frac{\\ln 16}{\\ln 2} = 4',
        },
      ],
      answer: 'Empirical order p = 4, confirming fourth-order convergence.',
    },
    simulationId: 'nm-central-chaos',
    checkYourUnderstanding: {
      prompt: 'How do computational physicists verify quickly that a newly coded integrator truly achieves fourth-order accuracy rather than silently degrading to first order?',
      options: [
        'Plot log(global error) vs. log(Δt) on a known test problem and check that slope p ≈ 4',
        'Check only whether the animation draws smooth lines at Δt = 0.5',
        'Switch to 8-bit integer arithmetic',
        'Remove initial velocity from every run',
      ],
      correctIndex: 0,
      explanation: 'Even subtle off-by-half-step bugs drop convergence order from p=4 down to p=1 or p=2 immediately on a log-log Δt convergence sweep.',
    },
    keywords: ['visualization', 'convergence plot', 'log-log slope', 'diagnostics', '32.16'],
  },
];
