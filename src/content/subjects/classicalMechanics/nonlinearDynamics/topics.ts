import type { TopicItem } from '../../../../types/physics';

export const NONLINEAR_DYNAMICS_TOPICS: TopicItem[] = [
  {
    id: 'nd-linear-nonlinear',
    chapterId: 'nonlinear-dynamics-chaos',
    order: 1,
    sectionNumber: '28.1',
    title: 'Linear and nonlinear systems',
    shortDescription:
      'Why superposition fails in nonlinear dynamics and how mode coupling creates frequency shifts, harmonics, and multi-stability.',
    conceptIntro:
      'In a linear dynamical system $\\dot{\\mathbf{x}} = A\\mathbf{x}$, any linear combination $c_1\\mathbf{x}_1(t) + c_2\\mathbf{x}_2(t)$ of solutions is again a solution, allowing complex motions to be broken cleanly into independent normal modes or Fourier waves. Real mechanical, biological, and geophysical systems break this rule: once amplitudes grow, forces depend nonlinearly on state variables, coupling modes together and invalidating superposition.',
    physicalInterpretation:
      'Because responses no longer scale proportionally with inputs, nonlinear systems exhibit hallmarks impossible in linear mechanics: oscillation frequencies depend on amplitude, two completely different steady states can coexist for the same forcing, and tiny pushes can switch a system permanently between distinct attractors.',
    mathematicalFormulation: {
      summary:
        'Linearity requires additivity and homogeneity under $L$; any quadratic, cubic, or trigonometric term in the state $\\mathbf{x}$ violates this identity.',
      equations: [
        {
          label: 'Superposition Criterion vs. Nonlinearity',
          latex:
            '\\begin{aligned} L(a\\mathbf{x}_1 + b\\mathbf{x}_2) &= a L(\\mathbf{x}_1) + b L(\\mathbf{x}_2) \\\\ f(a\\mathbf{x}_1 + b\\mathbf{x}_2) &\\neq a f(\\mathbf{x}_1) + b f(\\mathbf{x}_2) \\end{aligned}',
          context: 'Superposition holds only for linear operators; nonlinear flows generate harmonics and intermodulation.',
        },
        {
          label: 'General Autonomous Flow',
          latex: '\\dot{\\mathbf{x}} = \\mathbf{f}(\\mathbf{x}; \\mu), \\quad \\mathbf{x} \\in \\mathbb{R}^n',
          context: 'Autonomous state velocity depends nonlinearly on x and control parameters μ.',
        },
      ],
    },
    visualExplanation: {
      description:
        'A linear restoring force produces proportional scaling and fixed periods, whereas a nonlinear restoring force bends response curves and generates higher harmonics.',
      diagram: {
        kind: 'nd-linear-nonlinear',
        caption: 'Linear operators obey superposition; nonlinear terms couple amplitudes and break proportional scaling.',
      },
    },
    workedExample: {
      title: 'Harmonic Generation from a Quadratic Nonlinearity',
      problem:
        'Suppose a displacement $x(t) = A\\cos(\\omega t)$ passes through a quadratic nonlinear force $f(x) = \\alpha x^2$. What frequencies appear in $f(x(t))$?',
      given: ['x(t) = A\\cos(\\omega t)', 'f(x) = \\alpha x^2'],
      steps: [
        {
          explanation: 'Substitute $x(t)$ into $f(x)$ and apply the double-angle identity.',
          math: 'f(x) = \\alpha A^2 \\cos^2(\\omega t) = \\frac{\\alpha A^2}{2}\\bigl(1 + \\cos(2\\omega t)\\bigr)',
        },
      ],
      answer: 'Both a DC offset (0 Hz) and a second harmonic (2ω) appear—breaking linear single-frequency response.',
    },
    simulationId: 'nd-phase-stability',
    checkYourUnderstanding: {
      prompt: 'Which feature is strictly impossible in an autonomous linear ODE $\\dot{\\mathbf{x}} = A\\mathbf{x}$ with constant $A$?',
      options: [
        'Multiple isolated equilibrium points with different stability types',
        'Exponential decay to the origin',
        'Pure harmonic circular trajectories',
        'Real distinct eigenvalues',
      ],
      correctIndex: 0,
      explanation: 'A non-singular linear system has only one equilibrium at the origin; nonlinearities are required for multiple isolated fixed points or limit cycles.',
    },
    keywords: ['linear vs nonlinear', 'superposition', 'harmonics', '28.1'],
  },
  {
    id: 'nd-nonlinear-eom',
    chapterId: 'nonlinear-dynamics-chaos',
    order: 2,
    sectionNumber: '28.2',
    title: 'Nonlinear equations of motion',
    shortDescription:
      'Converting higher-order Newtonian and Lagrangian ODEs into canonical first-order vector fields on phase space.',
    conceptIntro:
      'Nonlinear equations of motion arise whenever geometry, material elasticity, or drag departs from ideal Hookean proportionality—examples include the large-angle pendulum ($\\sin\\theta$), the double-well Duffing oscillator ($x - x^3$), and the self-excited Van der Pol oscillator. To analyze any $n$-th order ODE geometrically, we rewrite it as a first-order system $\\dot{\\mathbf{x}} = \\mathbf{f}(\\mathbf{x})$.',
    physicalInterpretation:
      'Casting $\\ddot{x} = g(x, \\dot{x})$ into the pair $\\dot{x} = v,\\ \\dot{v} = g(x, v)$ reveals that the instantaneous state of the mechanical system is completely specified by position and velocity $(x, v)$, and the equations of motion simply define a velocity arrow at every point of that plane.',
    mathematicalFormulation: {
      summary:
        'A second-order mechanical law reduces immediately to a 2D autonomous system, while time-dependent forcing adds a cyclic phase variable $\\phi = \\Omega t$.',
      equations: [
        {
          label: 'State-Space Reduction',
          latex:
            '\\begin{aligned} \\dot{x} &= v \\\\ \\dot{v} &= -\\frac{1}{m}\\frac{\\partial V}{\\partial x} - \\gamma(x, v)v \\end{aligned}',
          context: 'Rewrites conservative plus nonlinearly damped 1-DOF mechanics into a 2D vector field.',
        },
        {
          label: 'Double-Well Duffing Example',
          latex: '\\dot{x} = v, \\quad \\dot{v} = x - x^3 - \\gamma v',
          context: 'Potential V(x) = -x²/2 + x⁴/4 gives two symmetric wells separated by an unstable barrier.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Comparing a parabolic harmonic well with a quartic double-well Duffing potential shows how cubic restoring terms create multiple minima and a central barrier.',
      diagram: {
        kind: 'nd-nonlinear-eom',
        caption: 'Nonlinear potentials V(x) produce multiple equilibria and amplitude-dependent oscillation speeds.',
      },
    },
    workedExample: {
      title: 'State-Space Form of the Pendulum',
      problem:
        'Rewrite the damped nonlinear pendulum equation $\\ddot{\\theta} + \\gamma \\dot{\\theta} + \\omega_0^2 \\sin\\theta = 0$ as a first-order system.',
      given: ['\\ddot{\\theta} + \\gamma \\dot{\\theta} + \\omega_0^2 \\sin\\theta = 0'],
      steps: [
        {
          explanation: 'Define $x_1 = \\theta$ and $x_2 = \\dot{\\theta}$.',
          math: '\\dot{x}_1 = x_2, \\quad \\dot{x}_2 = -\\omega_0^2 \\sin x_1 - \\gamma x_2',
        },
      ],
      answer: 'The 2D autonomous vector field is (ẋ₁, ẋ₂) = (x₂, -ω₀² sin x₁ - γ x₂).',
    },
    simulationId: 'nd-phase-stability',
    checkYourUnderstanding: {
      prompt: 'How many first-order scalar ODEs are needed to represent a 2-DOF autonomous mechanical system (like the double pendulum) in state space?',
      options: ['4 first-order ODEs', '2 first-order ODEs', '3 first-order ODEs', '6 first-order ODEs'],
      correctIndex: 0,
      explanation: 'Two generalized coordinates and two generalized velocities/momenta form a 4-dimensional phase space (θ₁, θ₂, p₁, p₂).',
    },
    keywords: ['nonlinear ODE', 'state space', 'vector field', 'duffing', '28.2'],
  },
  {
    id: 'nd-equilibrium-points',
    chapterId: 'nonlinear-dynamics-chaos',
    order: 3,
    sectionNumber: '28.3',
    title: 'Equilibrium points',
    shortDescription:
      'Locating fixed points via simultaneous zeros of the phase velocity and geometric intersections of nullclines.',
    conceptIntro:
      'Equilibrium points (or fixed points) $\\mathbf{x}^*$ are states where all time derivatives vanish identically: $\\mathbf{f}(\\mathbf{x}^*) = \\mathbf{0}$. Once placed exactly at $\\mathbf{x}^*$, a system remains stationary forever. Geometrically in 2D, equilibria lie where the $x$-nullcline ($\\dot{x}=0$) crosses the $v$-nullcline ($\\dot{v}=0$).',
    physicalInterpretation:
      'Nullclines partition the phase plane into distinct sign sectors where flow points solely up-right, up-left, down-right, or down-left. Finding every equilibrium first gives the skeleton around which all trajectories organize.',
    mathematicalFormulation: {
      summary:
        'Fixed points solve a coupled algebraic system $\\mathbf{f}(\\mathbf{x}^*) = \\mathbf{0}$; in mechanical systems with $\\dot{x}=v$, equilibria always lie on the zero-velocity axis $v=0$.',
      equations: [
        {
          label: 'Fixed-Point Condition',
          latex:
            '\\begin{aligned} f_1(x^*, v^*) &= 0 \\\\ f_2(x^*, v^*) &= 0 \\end{aligned}',
          context: 'Simultaneous intersection of both nullcline curves defines every equilibrium.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Plotting the curves where $\\dot{x}=0$ and $\\dot{y}=0$ reveals every equilibrium as a clean crossing point between nullclines.',
      diagram: {
        kind: 'nd-equilibrium-points',
        caption: 'Equilibria occur exclusively at the intersections of the x-nullcline and y-nullcline.',
      },
    },
    workedExample: {
      title: 'Equilibria of the Double-Well Oscillator',
      problem:
        'Find all equilibrium points $(x^*, v^*)$ of $\\dot{x} = v$, $\\dot{v} = x - x^3 - \\gamma v$.',
      given: ['\\dot{x} = v', '\\dot{v} = x - x^3 - \\gamma v'],
      steps: [
        {
          explanation: 'Setting $\\dot{x} = 0$ enforces $v^* = 0$.',
          math: 'v^* = 0',
        },
        {
          explanation: 'Substitute $v^*=0$ into $\\dot{v}=0$ to find $x^*$.',
          math: 'x^* - (x^*)^3 = x^*(1 - (x^*)^2) = 0 \\implies x^* \\in \\{-1, 0, +1\\}',
        },
      ],
      answer: 'There are three equilibria: (-1, 0), (0, 0), and (+1, 0).',
    },
    simulationId: 'nd-phase-stability',
    checkYourUnderstanding: {
      prompt: 'For any damped mechanical system obeying $\\dot{x} = v$ and $\\dot{v} = F(x)/m - \\gamma v$, where must every equilibrium point lie?',
      options: [
        'On the horizontal axis v = 0 where net static force F(x*) = 0',
        'Anywhere on the curve v = F(x)/(mγ)',
        'Only at the origin (0, 0)',
        'Where velocity reaches its local maximum',
      ],
      correctIndex: 0,
      explanation: 'Since dx/dt = v must vanish at an equilibrium, every fixed point has v* = 0, leaving F(x*) = 0.',
    },
    keywords: ['equilibrium points', 'fixed points', 'nullclines', '28.3'],
  },
  {
    id: 'nd-stability-analysis',
    chapterId: 'nonlinear-dynamics-chaos',
    order: 4,
    sectionNumber: '28.4',
    title: 'Stability analysis',
    shortDescription:
      'Distinguishing Lyapunov stability, asymptotic attraction, and instability via perturbations and Lyapunov functions.',
    conceptIntro:
      'Knowing where a system can rest tells us nothing about whether nature will ever keep it there. An equilibrium $\\mathbf{x}^*$ is **Lyapunov stable** if trajectories starting close enough to $\\mathbf{x}^*$ stay close for all future time, and **asymptotically stable** if they also converge back to $\\mathbf{x}^*$ as $t \\to \\infty$.',
    physicalInterpretation:
      'A frictionless marble at the bottom of a bowl is Lyapunov stable (neutral oscillations stay nearby), a damped marble at the bottom is asymptotically stable (returns to rest), and a marble balanced at the peak of an inverted bowl is unstable because arbitrary microscopic gusts send it away.',
    mathematicalFormulation: {
      summary:
        'Even without solving the ODE, if a positive-definite Lyapunov function $V(\\mathbf{x})$ decreases monotonically along trajectories ($\\dot{V} \\le 0$), the minimum at $\\mathbf{x}^*$ is stable.',
      equations: [
        {
          label: 'Lyapunov Direct Stability Test',
          latex:
            '\\begin{aligned} V(\\mathbf{x}^*) = 0, \\quad &V(\\mathbf{x}) > 0 \\text{ near } \\mathbf{x}^* \\\\ \\dot{V}(\\mathbf{x}) = \\nabla V \\cdot \\mathbf{f}(\\mathbf{x}) &\\le 0 \\end{aligned}',
          context: 'Strict inequality dV/dt < 0 guarantees asymptotic attraction to x*.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Asymptotically stable equilibria act as sinks pulling nearby trajectories inward, while saddles or sources deflect trajectories outward.',
      diagram: {
        kind: 'nd-stability-analysis',
        caption: 'Asymptotic stability pulls perturbations back to x*, whereas instability amplifies tiny offsets.',
      },
    },
    workedExample: {
      title: 'Energy as a Lyapunov Function for Damped Oscillations',
      problem:
        'Show that total mechanical energy $E(x, v) = \\frac{1}{2}v^2 + U(x)$ guarantees stability of a local potential minimum $U(x^*) = 0$ under linear damping $\\dot{v} = -U\'(x) - \\gamma v$ ($\\gamma > 0$).',
      given: ['E = \\frac{1}{2}v^2 + U(x)', '\\dot{x} = v, \\quad \\dot{v} = -U\'(x) - \\gamma v'],
      steps: [
        {
          explanation: 'Compute the time derivative $\\dot{E}$ along any trajectory.',
          math: '\\dot{E} = v\\dot{v} + U\'(x)\\dot{x} = v(-U\'(x)-\\gamma v) + U\'(x)v = -\\gamma v^2 \\le 0',
        },
      ],
      answer: 'Since E > 0 away from (x*, 0) and dE/dt = -γv² ≤ 0 (vanishing only on v=0, where U\'(x)≠0 prevents lingering), (x*, 0) is asymptotically stable.',
    },
    simulationId: 'nd-phase-stability',
    checkYourUnderstanding: {
      prompt: 'An undamped simple harmonic oscillator origin (0, 0) has closed elliptical orbits around it. How is (0, 0) classified?',
      options: [
        'Lyapunov stable (neutrally stable), but not asymptotically stable',
        'Asymptotically stable',
        'Unstable saddle',
        'Strange attractor',
      ],
      correctIndex: 0,
      explanation: 'Orbits remain bounded near (0, 0) forever (Lyapunov stable), yet they never shrink down onto the origin.',
    },
    keywords: ['stability analysis', 'lyapunov stability', 'asymptotic stability', '28.4'],
  },
  {
    id: 'nd-jacobian-linearization',
    chapterId: 'nonlinear-dynamics-chaos',
    order: 5,
    sectionNumber: '28.5',
    title: 'Linearization and Jacobian matrix',
    shortDescription:
      'Computing the Jacobian matrix at fixed points and classifying saddles, nodes, spirals, and centers via trace and determinant.',
    conceptIntro:
      'Near an isolated fixed point $\\mathbf{x}^*$, writing $\\mathbf{x} = \\mathbf{x}^* + \\boldsymbol{\\eta}$ and keeping first-order Taylor terms yields the linear system $\\dot{\\boldsymbol{\\eta}} = J(\\mathbf{x}^*)\\boldsymbol{\\eta}$, where $J_{ij} = \\partial f_i / \\partial x_j$ is the **Jacobian matrix**. By the Hartman–Grobman theorem, whenever all eigenvalues have nonzero real part (hyperbolic fixed point), the true nonlinear portrait locally mirrors this linear flow.',
    physicalInterpretation:
      'In 2D, stability needs no explicit quadratic formula solves: the trace $\\tau = \\text{tr}(J)$ measures local divergence rate (damping vs. pumping), while the determinant $\\Delta = \\det(J)$ separates hyperbolic saddles ($\\Delta < 0$) from restoring/repelling foci and nodes ($\\Delta > 0$).',
    mathematicalFormulation: {
      summary:
        'Eigenvalues solve $\\lambda^2 - \\tau\\lambda + \\Delta = 0$, neatly organizing every non-degenerate 2D equilibrium on the $(\\tau, \\Delta)$ plane.',
      equations: [
        {
          label: '2D Jacobian & Characteristic Equation',
          latex:
            '\\begin{aligned} J &= \\begin{pmatrix} \\partial_x f_1 & \\partial_v f_1 \\\\ \\partial_x f_2 & \\partial_v f_2 \\end{pmatrix}_{\\mathbf{x}^*} \\\\ \\lambda_{\\pm} &= \\frac{\\tau \\pm \\sqrt{\\tau^2 - 4\\Delta}}{2} \\end{aligned}',
          context: 'τ = tr(J) and Δ = det(J); non-hyperbolic centers (τ=0, Δ>0) can be broken by higher-order nonlinearities.',
        },
      ],
    },
    visualExplanation: {
      description:
        'The trace-determinant Poincaré plane divides 2D fixed points into saddles (Δ < 0), nodes (τ² > 4Δ), spirals (τ² < 4Δ), and the borderline centers (τ = 0).',
      diagram: {
        kind: 'nd-jacobian-linearization',
        caption: 'Trace τ vs. determinant Δ completely classifies every generic 2D equilibrium.',
      },
    },
    workedExample: {
      title: 'Classifying the Van der Pol Origin',
      problem:
        'Compute the Jacobian and classify the origin $(0,0)$ of $\\dot{x} = v$, $\\dot{v} = \\mu(1-x^2)v - x$ for $\\mu = 0.8$.',
      given: ['\\mu = 0.8', '(x^*, v^*) = (0, 0)'],
      steps: [
        {
          explanation: 'Evaluate partial derivatives at $(0, 0)$.',
          math: 'J(0,0) = \\begin{pmatrix} 0 & 1 \\\\ -1 & \\mu \\end{pmatrix} = \\begin{pmatrix} 0 & 1 \\\\ -1 & 0.8 \\end{pmatrix}',
        },
        {
          explanation: 'Compute $\\tau$, $\\Delta$, and discriminant $\\tau^2 - 4\\Delta$.',
          math: '\\tau = 0.8 > 0, \\quad \\Delta = 1 > 0, \\quad \\tau^2 - 4\\Delta = 0.64 - 4 = -3.36 < 0',
        },
      ],
      answer: 'Since τ > 0, Δ > 0, and τ² - 4Δ < 0, the origin is an unstable spiral with eigenvalues 0.4 ± 0.917i.',
    },
    simulationId: 'nd-phase-stability',
    checkYourUnderstanding: {
      prompt: 'If a 2D equilibrium has trace τ = -3 and determinant Δ = -2, what type of fixed point is it?',
      options: ['Saddle point', 'Stable node', 'Stable spiral', 'Unstable spiral'],
      correctIndex: 0,
      explanation: 'Because det(J) = λ₁λ₂ = -2 < 0, the two eigenvalues are real with opposite signs—always a saddle.',
    },
    keywords: ['jacobian matrix', 'linearization', 'trace determinant', 'hartman-grobman', '28.5'],
  },
  {
    id: 'nd-phase-space',
    chapterId: 'nonlinear-dynamics-chaos',
    order: 6,
    sectionNumber: '28.6',
    title: 'Phase-space analysis',
    shortDescription:
      'Viewing dynamics globally as geometric vector-field flows governed by existence, uniqueness, and phase-volume divergence.',
    conceptIntro:
      'Rather than chasing explicit formulas $x(t)$—which rarely exist for nonlinear systems—**phase-space analysis** studies the geometry of all solutions simultaneously. Each point in state space represents a complete instantaneous configuration, and the differential equation assigns a unique tangent vector $\\mathbf{f}(\\mathbf{x})$ telling that state where to move next.',
    physicalInterpretation:
      'By Picard–Lindelöf uniqueness for smooth flows, two distinct phase trajectories can **never intersect** in finite time! This single topological constraint forbids trajectories in a 2D plane from twisting into knots or crossing barriers—which is why chaos requires at least 3 continuous dimensions (or a discrete map).',
    mathematicalFormulation: {
      summary:
        'Liouville’s divergence formula $\\dot{\\mathcal{V}} = \\int (\\nabla\\cdot\\mathbf{f})\\,d\\mathcal{V}$ tells immediately whether a phase-space ensemble preserves volume (conservative) or shrinks onto lower-dimensional attractors (dissipative).',
      equations: [
        {
          label: 'Phase-Space Divergence Rate',
          latex:
            '\\begin{aligned} \\nabla \\cdot \\mathbf{f} &= \\sum_{i=1}^n \\frac{\\partial f_i}{\\partial x_i} \\\\ \\frac{1}{\\mathcal{V}}\\frac{d\\mathcal{V}}{dt} &= \\nabla \\cdot \\mathbf{f} \\end{aligned}',
          context: 'Negative divergence shrinks phase volumes onto attractors; zero divergence preserves Hamiltonian volume.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Smooth vector-field arrows weave nested non-crossing solution curves through the 2D phase plane.',
      diagram: {
        kind: 'nd-phase-space',
        caption: 'Uniqueness prevents autonomous phase trajectories from ever crossing one another.',
      },
    },
    workedExample: {
      title: 'Dissipative Contraction in Damped Mechanics',
      problem:
        'Compute the phase-space divergence $\\nabla\\cdot\\mathbf{f}$ for $\\dot{x}=v$, $\\dot{v} = -U\'(x) - \\gamma v$.',
      given: ['f_1 = v', 'f_2 = -U\'(x) - \\gamma v'],
      steps: [
        {
          explanation: 'Sum partial derivatives with respect to $x$ and $v$.',
          math: '\\nabla \\cdot \\mathbf{f} = \\frac{\\partial v}{\\partial x} + \\frac{\\partial}{\\partial v}(-U\'(x)-\\gamma v) = -\\gamma',
        },
      ],
      answer: 'Phase areas shrink exponentially as A(t) = A(0) exp(-γt) whenever γ > 0.',
    },
    simulationId: 'nd-phase-stability',
    checkYourUnderstanding: {
      prompt: 'Why is deterministic chaos impossible in any smooth 2D autonomous ODE $\\dot{x} = f_1(x,y),\\ \\dot{y} = f_2(x,y)$?',
      options: [
        'Non-crossing trajectories in 2D can only approach fixed points, limit cycles, or infinity (Poincaré–Bendixson theorem)',
        '2D systems always conserve mechanical energy',
        'Every 2D ODE has an exact trigonometric closed-form solution',
        'Jacobians do not exist in two dimensions',
      ],
      correctIndex: 0,
      explanation: 'In 2D, non-intersecting curves partition the plane cleanly; stretching and folding into a strange attractor requires at least 3 dimensions.',
    },
    keywords: ['phase space', 'uniqueness', 'divergence', 'poincare-bendixson', '28.6'],
  },
  {
    id: 'nd-phase-portraits',
    chapterId: 'nonlinear-dynamics-chaos',
    order: 7,
    sectionNumber: '28.7',
    title: 'Phase portraits',
    shortDescription:
      'Constructing global phase portraits from local Jacobians, stable/unstable manifolds, separatrices, and basins of attraction.',
    conceptIntro:
      'A **phase portrait** stitches together local equilibrium behaviors, nullcline flow directions, and global invariant curves—especially the stable and unstable manifolds of saddle points—into one complete qualitative map. Special trajectories called **separatrices** slice phase space into separate basins of attraction.',
    physicalInterpretation:
      'In a double-well potential with light damping, the two valleys $(-1,0)$ and $(+1,0)$ act as competing attractors. Starting on one side of the swirling separatrix settles into the left well, while shifting the initial position across that thin boundary swaps the final resting state to the right well.',
    mathematicalFormulation: {
      summary:
        'A basin of attraction $\\mathcal{B}(A)$ is the set of all initial states converging to attractor $A$, bounded topologically by saddle separatrices.',
      equations: [
        {
          label: 'Double-Well Lyapunov & Basin Boundary',
          latex:
            '\\begin{aligned} E(x,v) &= \\frac{1}{2}v^2 - \\frac{1}{2}x^2 + \\frac{1}{4}x^4 \\\\ \\mathcal{B}(x^*) &= \\{\\mathbf{x}_0 : \\lim_{t\\to\\infty}\\mathbf{x}(t;\\mathbf{x}_0) = \\mathbf{x}^*\\} \\end{aligned}',
          context: 'Without damping, E=0 forms the figure-8 homoclinic separatrix; damping turns it into spiraling basin boundaries.',
        },
      ],
    },
    visualExplanation: {
      description:
        'A figure-8 separatrix through the central saddle divides trapped oscillations inside each well from large-amplitude orbits spanning both wells.',
      diagram: {
        kind: 'nd-phase-portraits',
        caption: 'Separatrices organize global phase portraits into distinct dynamical regimes and basins of attraction.',
      },
    },
    workedExample: {
      title: 'Separating Bounded and Unbounded Pendulum Orbits',
      problem:
        'For the undamped pendulum $\\ddot{\\theta} + \\omega_0^2 \\sin\\theta = 0$, at what threshold energy $E_c$ does libration transition into continuous rotation?',
      given: ['E = \\frac{1}{2}mL^2\\dot{\\theta}^2 + mgL(1 - \\cos\\theta)', '\\omega_0^2 = g/L'],
      steps: [
        {
          explanation: 'Evaluate the potential energy at the inverted saddle equilibrium $\\theta = \\pi$, $\\dot{\\theta} = 0$.',
          math: 'E_c = mgL(1 - \\cos\\pi) = 2mgL',
        },
      ],
      answer: 'E = 2mgL defines the pendulum separatrix: E < 2mgL oscillates back and forth, while E > 2mgL rotates over the top.',
    },
    simulationId: 'nd-phase-stability',
    checkYourUnderstanding: {
      prompt: 'What geometric curve separates two competing basins of attraction in a damped bistable oscillator?',
      options: [
        'The stable manifold (separatrix) entering an intermediate saddle equilibrium',
        'The horizontal axis v = 0',
        'A circle of constant kinetic energy',
        'The x-nullcline curve',
      ],
      correctIndex: 0,
      explanation: 'Trajectories on the saddle’s stable manifold flow into the saddle point itself, cleanly dividing initial conditions on either side.',
    },
    keywords: ['phase portrait', 'separatrix', 'basins of attraction', 'manifolds', '28.7'],
  },
  {
    id: 'nd-limit-cycles',
    chapterId: 'nonlinear-dynamics-chaos',
    order: 8,
    sectionNumber: '28.8',
    title: 'Limit cycles',
    shortDescription:
      'Self-sustained isolated periodic attractors born from nonlinear amplitude-dependent damping, independent of initial conditions.',
    conceptIntro:
      'Conservative harmonic oscillators admit continuous families of closed orbits whose amplitude depends on initial energy. A **limit cycle**, by contrast, is an *isolated* closed trajectory: nearby paths spiral inward from outside or outward from inside, locking onto a single robust amplitude and frequency regardless of how the oscillator was started.',
    physicalInterpretation:
      'Limit cycles power nearly every self-sustaining rhythm in physics and biology: bowed violin strings, escapement clocks, vacuum-tube circuits, beating hearts, and aeroelastic wing flutter. Energy is pumped in at small amplitudes and dissipated at large amplitudes until net cycle work balances to zero.',
    mathematicalFormulation: {
      summary:
        'The Van der Pol equation models negative damping inside $|x|<1$ and positive damping outside $|x|>1$, producing a unique attracting cycle of amplitude $A \\approx 2$.',
      equations: [
        {
          label: 'Van der Pol Limit-Cycle Oscillator',
          latex:
            '\\begin{aligned} \\ddot{x} - \\mu(1 - x^2)\\dot{x} + x &= 0 \\\\ \\oint_{\\Gamma} \\mu(1 - x^2)\\dot{x}^2\\,dt &= 0 \\end{aligned}',
          context: 'Average power injected over one cycle Γ vanishes exactly on the limit cycle.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Trajectories starting inside spiral outward while trajectories starting outside spiral inward, both collapsing onto the closed loop Γ.',
      diagram: {
        kind: 'nd-limit-cycles',
        caption: 'An attracting limit cycle draws in trajectories from both inside and outside.',
      },
    },
    workedExample: {
      title: 'Amplitude of a Rayleigh–Stuart Oscillator',
      problem:
        'An oscillator obeys polar equations $\\dot{\\rho} = \\rho(4 - \\rho^2)$, $\\dot{\\theta} = 3$. Find the attracting limit-cycle radius and period.',
      given: ['\\dot{\\rho} = \\rho(4 - \\rho^2)', '\\dot{\\theta} = 3'],
      steps: [
        {
          explanation: 'Set $\\dot{\\rho} = 0$ for $\\rho > 0$ to find the periodic orbit radius.',
          math: '\\rho^* = 2',
        },
        {
          explanation: 'Verify stability from $d\\dot{\\rho}/d\\rho$ at $\\rho^*=2$ and compute period $T = 2\\pi/\\dot{\\theta}$.',
          math: '\\frac{d\\dot{\\rho}}{d\\rho}\\Big|_2 = 4 - 3(4) = -8 < 0, \\quad T = \\frac{2\\pi}{3}',
        },
      ],
      answer: 'All nonzero initial states converge onto a stable circular limit cycle of radius ρ* = 2 and period 2π/3.',
    },
    simulationId: 'nd-phase-stability',
    checkYourUnderstanding: {
      prompt: 'How does an attracting limit cycle differ fundamentally from an undamped harmonic oscillator’s periodic orbit?',
      options: [
        'Its amplitude is fixed internally by energy balance rather than set by initial conditions',
        'It exists only in conservative Hamiltonian systems',
        'Its trajectory crosses itself twice per cycle',
        'It decays asymptotically to the origin (0, 0)',
      ],
      correctIndex: 0,
      explanation: 'Any tiny kick off a limit cycle decays right back to the same isolated closed curve Γ.',
    },
    keywords: ['limit cycle', 'van der pol', 'self-oscillation', 'attractor', '28.8'],
  },
  {
    id: 'nd-bifurcations-overview',
    chapterId: 'nonlinear-dynamics-chaos',
    order: 9,
    sectionNumber: '28.9',
    title: 'Bifurcations',
    shortDescription:
      'Sudden qualitative reorganizations of phase portraits as a smooth control parameter crosses a non-hyperbolic threshold.',
    conceptIntro:
      'As an external control knob $\\mu$ (such as load, drive power, Reynolds number, or temperature gradient) varies smoothly, a system’s phase portrait usually deforms gently without changing topology. Yet at critical values $\\mu = \\mu_c$, fixed points can collide, swap stability, split into new branches, or spawn oscillations—a qualitative jump called a **bifurcation**.',
    physicalInterpretation:
      'Bifurcations explain how continuous parameter drift triggers abrupt physical transitions: a ruler snapping sideways under compression, smooth fluid flow breaking into oscillating eddies, or laser emission switching on above a pumping threshold.',
    mathematicalFormulation: {
      summary:
        'A local bifurcation requires hyperbolicity to fail at $\\mu_c$ so at least one Jacobian eigenvalue has zero real part.',
      equations: [
        {
          label: 'Non-Hyperbolic Criticality Condition',
          latex:
            '\\begin{aligned} \\mathbf{f}(\\mathbf{x}^*, \\mu_c) &= \\mathbf{0} \\\\ \\text{Re}\\,\\lambda_k\\bigl(J(\\mathbf{x}^*, \\mu_c)\\bigr) &= 0 \\end{aligned}',
          context: 'Zero real eigenvalue triggers saddle-node/pitchfork; pure imaginary pair triggers Hopf oscillation.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Crossing a critical parameter r_c restructures the equilibrium landscape, trading one branch for multiple or oscillatory attractors.',
      diagram: {
        kind: 'nd-bifurcations-overview',
        caption: 'At r = r_c, structural stability breaks and the steady-state diagram branches qualitatively.',
      },
    },
    workedExample: {
      title: 'Identifying a Bifurcation Parameter Value',
      problem:
        'Find the critical value $r_c$ at which the equilibrium $x^*=0$ of $\\dot{x} = (r - 3)x - x^3$ loses stability.',
      given: ['\\dot{x} = (r - 3)x - x^3'],
      steps: [
        {
          explanation: 'Evaluate the derivative $f\'(0) = \\lambda$ at $x^* = 0$ and set it to zero.',
          math: '\\lambda(0) = r - 3 = 0 \\implies r_c = 3',
        },
      ],
      answer: 'At r_c = 3, the origin crosses from stable (r < 3) to unstable (r > 3).',
    },
    simulationId: 'nd-bifurcations',
    checkYourUnderstanding: {
      prompt: 'What mathematical event signals a local bifurcation of an equilibrium point x*(μ) at μ = μ_c?',
      options: [
        'At least one eigenvalue of the Jacobian crosses the imaginary axis (Re λ = 0)',
        'All eigenvalues become purely negative and real',
        'The control parameter μ equals zero',
        'Total energy equals infinity',
      ],
      correctIndex: 0,
      explanation: 'By Hartman–Grobman, hyperbolic equilibria cannot change qualitative type until an eigenvalue hits Re(λ) = 0.',
    },
    keywords: ['bifurcations', 'control parameter', 'structural stability', '28.9'],
  },
  {
    id: 'nd-saddle-node',
    chapterId: 'nonlinear-dynamics-chaos',
    order: 10,
    sectionNumber: '28.10',
    title: 'Saddle-node bifurcation',
    shortDescription:
      'Creation or annihilation of a stable-unstable equilibrium pair at a fold point, accompanied by slow critical bottlenecks.',
    conceptIntro:
      'The **saddle-node bifurcation** is the universal mechanism by which equilibrium points are created or destroyed. Near the fold threshold $r = 0$, the generic normal form is $\\dot{x} = r - x^2$: for $r < 0$ no equilibria exist, at $r = 0$ a half-stable fixed point appears, and for $r > 0$ it splits into one stable node ($+\\sqrt{r}$) and one unstable saddle/repeller ($-\\sqrt{r}$).',
    physicalInterpretation:
      'Running $r$ backward past $0$ annihilates the stable operating state completely, causing the system to collapse discontinuously elsewhere—known as a tipping point. Just past annihilation ($r \\lesssim 0$), trajectories linger inside a narrow “ghost bottleneck” for time $T \\propto |r|^{-1/2}$.',
    mathematicalFormulation: {
      summary:
        'Equilibria exist solely on one side of the critical parameter, forming a parabolic fold curve $r = x^2$.',
      equations: [
        {
          label: 'Saddle-Node Normal Form & Branches',
          latex:
            '\\begin{aligned} \\dot{x} &= r - x^2 \\\\ x^*_{\\pm} &= \\pm\\sqrt{r} \\quad (r \\ge 0) \\end{aligned}',
          context: 'Upper branch +√r has eigenvalue -2√r < 0 (stable); lower branch -√r has +2√r > 0 (unstable).',
        },
      ],
    },
    visualExplanation: {
      description:
        'No fixed points exist for r < 0; at r = 0 a parabola folds open into stable (+√r) and unstable (-√r) equilibrium branches.',
      diagram: {
        kind: 'nd-saddle-node',
        caption: 'Saddle-node fold: two opposite-stability fixed points are born together at r = 0.',
      },
    },
    workedExample: {
      title: 'Overdamped Josephson / Pendulum Tipping Point',
      problem:
        'A strongly damped pendulum driven by constant torque obeys $\\dot{\\theta} = \\Gamma - \\sin\\theta$. At what torque $\\Gamma_c$ do equilibria disappear via a saddle-node bifurcation?',
      given: ['\\dot{\\theta} = \\Gamma - \\sin\\theta'],
      steps: [
        {
          explanation: 'Equilibria satisfy $\\sin\\theta^* = \\Gamma$, and fold tangency requires $\\frac{d}{d\\theta}(\\Gamma - \\sin\\theta) = -\\cos\\theta^* = 0$.',
          math: '\\theta^* = \\frac{\\pi}{2} \\implies \\Gamma_c = \\sin(\\pi/2) = 1',
        },
      ],
      answer: 'At Γ_c = 1, the stable rest angle and unstable top angle collide at θ = π/2 and annihilate, triggering continuous rotation for Γ > 1.',
    },
    simulationId: 'nd-bifurcations',
    checkYourUnderstanding: {
      prompt: 'For dx/dt = r - x², how does the bottleneck passage time T across the narrow gap near x = 0 scale when r = -ε (0 < ε ≪ 1)?',
      options: ['T ∝ ε⁻¹/²', 'T ∝ ε', 'T is independent of ε', 'T ∝ ln(1/ε)'],
      correctIndex: 0,
      explanation: 'Integrating dx/(r - x²) from -∞ to +∞ for r = -ε yields T = π/√ε ∝ ε⁻¹/² (critical slowing down).',
    },
    keywords: ['saddle-node bifurcation', 'fold', 'tipping point', 'ghost bottleneck', '28.10'],
  },
  {
    id: 'nd-pitchfork-bifurcation',
    chapterId: 'nonlinear-dynamics-chaos',
    order: 11,
    sectionNumber: '28.11',
    title: 'Pitchfork bifurcation',
    shortDescription:
      'Spontaneous symmetry breaking in reflection-invariant systems as an origin loses stability to twin symmetric equilibria.',
    conceptIntro:
      'Physical laws with left-right mirror symmetry ($x \\mapsto -x$) forbid odd quadratic terms and instead undergo **pitchfork bifurcations** governed by $\\dot{x} = rx - x^3$ (supercritical) or $\\dot{x} = rx + x^3$ (subcritical). In the supercritical case, the symmetric state $x^*=0$ turns unstable at $r=0$ while two mirror-image stable states $x^* = \\pm\\sqrt{r}$ emerge.',
    physicalInterpretation:
      'Buckling of an elastic beam, magnetization of an Ising ferromagnet below the Curie temperature, and bead rotation inside a spinning hoop all exemplify pitchfork symmetry breaking: the equations remain perfectly symmetric, yet the system must choose either $+\\sqrt{r}$ or $-\\sqrt{r}$.',
    mathematicalFormulation: {
      summary:
        'Mirror symmetry forces odd polynomials in $x$; cubic saturation stabilizes the newborn asymmetric branches.',
      equations: [
        {
          label: 'Supercritical Pitchfork & Quartic Potential',
          latex:
            '\\begin{aligned} \\dot{x} &= r x - x^3 = -\\frac{dV}{dx} \\\\ V(x) &= -\\frac{1}{2}r x^2 + \\frac{1}{4}x^4 \\end{aligned}',
          context: 'Single well V(x) at r < 0 splits smoothly into symmetric double wells at x* = ±√r for r > 0.',
        },
      ],
    },
    visualExplanation: {
      description:
        'The central branch $x^*=0$ changes from solid stable to dashed unstable at $r=0$, spawning upper and lower stable prongs.',
      diagram: {
        kind: 'nd-pitchfork-bifurcation',
        caption: 'Supercritical pitchfork: symmetry breaking yields twin symmetric stable branches ±√r.',
      },
    },
    workedExample: {
      title: 'Stability of Symmetric vs. Asymmetric Branches',
      problem:
        'Evaluate the eigenvalue $\\lambda = f\'(x^*)$ on the twin branches $x^* = \\pm\\sqrt{r}$ of $\\dot{x} = rx - x^3$ for $r > 0$.',
      given: ['f(x) = r x - x^3', 'x^* = \\pm\\sqrt{r}'],
      steps: [
        {
          explanation: 'Differentiate $f(x)$ and substitute $(x^*)^2 = r$.',
          math: 'f\'(x^*) = r - 3(x^*)^2 = r - 3r = -2r < 0',
        },
      ],
      answer: 'Both symmetry-broken branches x* = ±√r are linearly stable with eigenvalue λ = -2r, twice the instability rate λ = +r of the origin.',
    },
    simulationId: 'nd-bifurcations',
    checkYourUnderstanding: {
      prompt: 'What symmetry property of the ODE dx/dt = f(x) typically produces a pitchfork bifurcation rather than a saddle-node or transcritical bifurcation?',
      options: [
        'Odd reflection symmetry f(-x) = -f(x)',
        'Pure time-translation symmetry only',
        'Even parity f(-x) = +f(x)',
        'Constant positive divergence',
      ],
      correctIndex: 0,
      explanation: 'Odd symmetry eliminates x² terms, forcing the Taylor expansion to start with rx ± x³.',
    },
    keywords: ['pitchfork bifurcation', 'symmetry breaking', 'buckling', '28.11'],
  },
  {
    id: 'nd-hopf-bifurcation',
    chapterId: 'nonlinear-dynamics-chaos',
    order: 12,
    sectionNumber: '28.12',
    title: 'Hopf bifurcation',
    shortDescription:
      'Birth of a periodic limit cycle when a complex-conjugate pair of eigenvalues crosses the imaginary axis.',
    conceptIntro:
      'Unlike saddle-node and pitchfork transitions—where a single real eigenvalue hits zero—a **Hopf bifurcation** occurs in dimensions $n \\ge 2$ when a complex-conjugate eigenvalue pair $\\lambda = \\mu \\pm i\\omega$ ($\omega \\neq 0$) crosses the imaginary axis cleanly from $\\mu < 0$ to $\\mu > 0$. The resting spiral loses stability and gives birth to a self-sustained oscillation.',
    physicalInterpretation:
      'Hopf bifurcations explain how steady systems suddenly start humming or oscillating: aeroelastic flutter of bridges above a critical wind speed, self-excited laser pulsing, Bénard convection rolls oscillating, and neuronal firing onset.',
    mathematicalFormulation: {
      summary:
        'In polar coordinates around the fixed point, the supercritical Hopf normal form separates amplitude growth from angular rotation.',
      equations: [
        {
          label: 'Hopf Normal Form (Polar)',
          latex:
            '\\begin{aligned} \\dot{\\rho} &= \\mu\\rho - \\rho^3 \\\\ \\dot{\\theta} &= \\omega + b\\rho^2 \\end{aligned}',
          context: 'At μ > 0, radius grows to ρ* = √μ while phase advances steadily near frequency ω.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Left: conjugate eigenvalues cross from the left half-plane into the right half-plane. Right: a stable circular limit cycle of radius √μ emerges.',
      diagram: {
        kind: 'nd-hopf-bifurcation',
        caption: 'Supercritical Hopf bifurcation turns a stable spiral into an unstable core encircled by a limit cycle.',
      },
    },
    workedExample: {
      title: 'Birth Radius of a Hopf Limit Cycle',
      problem:
        'In the system $\\dot{x} = \\mu x - 4y - (x^2+y^2)x$, $\\dot{y} = 4x + \\mu y - (x^2+y^2)y$, find the limit-cycle radius and period for $\\mu = 0.25$.',
      given: ['\\mu = 0.25', '\\omega = 4'],
      steps: [
        {
          explanation: 'Convert to polar coordinates $\\rho^2 = x^2+y^2$ so $\\dot{\\rho} = \\mu\\rho - \\rho^3$ and $\\dot{\\theta} = 4$.',
          math: '\\rho^* = \\sqrt{\\mu} = \\sqrt{0.25} = 0.5, \\quad T = \\frac{2\\pi}{4} = \\frac{\\pi}{2}',
        },
      ],
      answer: 'At μ = 0.25, trajectories spiral onto a circular limit cycle of radius ρ* = 0.5 and period π/2.',
    },
    simulationId: 'nd-bifurcations',
    checkYourUnderstanding: {
      prompt: 'Near a supercritical Hopf bifurcation at μ > 0, how does the oscillation amplitude ρ* scale with control parameter excess μ?',
      options: ['ρ* ∝ √μ', 'ρ* ∝ μ', 'ρ* ∝ μ²', 'ρ* jumps immediately to a fixed nonzero value independent of μ'],
      correctIndex: 0,
      explanation: 'Balancing μρ - ρ³ = 0 gives ρ* = √μ, growing continuously from zero as a square root.',
    },
    keywords: ['hopf bifurcation', 'limit cycle birth', 'complex eigenvalues', '28.12'],
  },
  {
    id: 'nd-poincare-maps',
    chapterId: 'nonlinear-dynamics-chaos',
    order: 13,
    sectionNumber: '28.13',
    title: 'Poincaré maps',
    shortDescription:
      'Slicing continuous flows with a transverse surface of section (or stroboscopic drive clock) to reduce trajectories to discrete iterations.',
    conceptIntro:
      'Visualizing tangled 3D or 4D trajectories directly is difficult. Henri Poincaré showed that choosing an $(n-1)$-dimensional surface of section $\\Sigma$ transverse to the flow turns continuous differential evolution into a discrete **Poincaré map** $\\mathbf{x}_{k+1} = \\mathbf{P}(\\mathbf{x}_k)$ recording consecutive directed crossings.',
    physicalInterpretation:
      'For periodically driven oscillators, stroboscopically flashing a camera once per drive period $T_D = 2\\pi/\\Omega$ creates an effortless Poincaré section: a period-1 orbit prints 1 stationary dot, a period-2 orbit prints 2 alternating dots, quasiperiodic motion traces a smooth closed loop, and chaos paints an intricate fractal cloud.',
    mathematicalFormulation: {
      summary:
        'Stability of a periodic orbit $\\Gamma$ in continuous time reduces exactly to fixed-point stability of $\\mathbf{P}$ via Floquet multipliers inside the unit circle.',
      equations: [
        {
          label: 'First-Return Map & Stability Criterion',
          latex:
            '\\begin{aligned} \\mathbf{x}_{k+1} &= \\mathbf{P}(\\mathbf{x}_k) \\\\ |\\nu_j(D\\mathbf{P})| &< 1 \\quad (\\text{stable cycle}) \\end{aligned}',
          context: 'Period-1 fixed points satisfy P(x*) = x*; multipliers ν_j leaving the unit circle trigger bifurcations.',
        },
      ],
    },
    visualExplanation: {
      description:
        'A continuous 3D orbit pierces the transverse plane $\\Sigma$ sequentially at points $x_0, x_1 = P(x_0), \\dots$.',
      diagram: {
        kind: 'nd-poincare-maps',
        caption: 'Poincaré sections compress continuous periodic orbits into discrete fixed points or low-period cycles.',
      },
    },
    workedExample: {
      title: 'Interpreting a Stroboscopic Poincaré Section',
      problem:
        'A driven damped pendulum forced at $\\Omega = \\frac{2}{3}\\text{ rad/s}$ is sampled every $T_D = 2\\pi/\\Omega$ seconds after transients settle. You observe exactly 3 repeating points in $(\\theta, \\dot{\\theta})$. What motion is the pendulum executing?',
      given: ['\\text{Sample interval } T_D = 2\\pi/\\Omega', '3 \\text{ distinct repeating points}'],
      steps: [
        {
          explanation: 'Three distinct crossings before returning to the first point indicate the true oscillation period is $3T_D$.',
          math: 'T_{\\text{orbit}} = 3 T_D = \\frac{6\\pi}{\\Omega}',
        },
      ],
      answer: 'The pendulum is locked into a subharmonic period-3 cycle oscillating at one-third of the driving frequency.',
    },
    simulationId: 'nd-pendulum-kam',
    checkYourUnderstanding: {
      prompt: 'What appears in a stroboscopic Poincaré section if a driven oscillator settles into a purely period-1 steady state locked to the drive?',
      options: [
        'A single isolated fixed point',
        'A dense solid disk',
        'Two horizontal parallel lines',
        'A filled torus cross-section',
      ],
      correctIndex: 0,
      explanation: 'At every drive period T_D, the trajectory returns to the exact same phase-space point (θ*, ω*).',
    },
    keywords: ['poincare map', 'surface of section', 'stroboscopic', 'floquet multipliers', '28.13'],
  },
  {
    id: 'nd-strange-attractors',
    chapterId: 'nonlinear-dynamics-chaos',
    order: 14,
    sectionNumber: '28.14',
    title: 'Strange attractors',
    shortDescription:
      'Dissipative invariant sets with zero volume, infinite fractal folding, and sensitive trajectories trapped within a bounded region.',
    conceptIntro:
      'Fixed points (dimension 0), limit cycles (dimension 1), and quasiperiodic tori (dimension 2) are smooth geometric manifolds. Yet 3D dissipative flows like the Lorenz atmospheric convection equations collapse zero-volume sheets onto **strange attractors**—bounded invariant sets possessing fractal self-similar layers and non-integer Hausdorff dimension.',
    physicalInterpretation:
      'Think of baker’s dough: dissipation squeezes phase-space volume to zero ($\\nabla\\cdot\\mathbf{f} < 0$), while chaos stretches trajectories horizontally along the attractor and folds them back inside the bounded butterfly lobes so they never escape to infinity and never repeat.',
    mathematicalFormulation: {
      summary:
        'Edward Lorenz’s simplified Rayleigh–Bénard thermal convection model exhibits a famous two-wing strange attractor for $\\sigma=10,\\ \\beta=8/3,\\ \\rho > 24.74$.',
      equations: [
        {
          label: 'Lorenz Equations & Volume Contraction',
          latex:
            '\\begin{aligned} \\dot{x} &= \\sigma(y - x) \\\\ \\dot{y} &= x(\\rho - z) - y \\\\ \\dot{z} &= x y - \\beta z \\\\ \\nabla \\cdot \\mathbf{f} &= -(\\sigma + 1 + \\beta) < 0 \\end{aligned}',
          context: 'At standard values (σ=10, β=8/3), phase volumes shrink at rate -13.67 while attractor dimension is D ≈ 2.06.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Trajectories spiral unpredictably around one convective wing before flipping cleanly across to the opposite wing without ever intersecting.',
      diagram: {
        kind: 'nd-strange-attractors',
        caption: 'Lorenz strange attractor: zero volume in 3D, yet infinitely folded fractal leaves of dimension ~2.06.',
      },
    },
    workedExample: {
      title: 'Phase-Volume Collapse Rate in the Lorenz Flow',
      problem:
        'For Lorenz parameters $\\sigma = 10$, $\\rho = 28$, $\\beta = 8/3$, how rapidly does an initial unit phase-space cube shrink in volume?',
      given: ['\\sigma = 10', '\\beta = 8/3'],
      steps: [
        {
          explanation: 'Compute the constant divergence $\\nabla\\cdot\\mathbf{f} = -(\\sigma + 1 + \\beta)$.',
          math: '\\nabla \\cdot \\mathbf{f} = -(10 + 1 + 8/3) = -\\frac{41}{3} \\approx -13.67\\text{ s}^{-1}',
        },
      ],
      answer: 'Any 3D ellipsoid shrinks exponentially as V(t) = V(0) exp(-13.67 t), collapsing by 10⁶ in just 1 second onto the fractal attractor.',
    },
    simulationId: 'nd-maps-chaos-lorenz',
    checkYourUnderstanding: {
      prompt: 'How can trajectories on a Lorenz attractor diverge from each other exponentially while remaining trapped inside a bounded volume that shrinks to zero?',
      options: [
        'Volumes shrink along one contracting direction while trajectories stretch along another direction and repeatedly fold back',
        'Total divergence changes sign randomly every second',
        'Trajectories cross themselves in 3D phase space',
        'Phase-space volume expands to infinity',
      ],
      correctIndex: 0,
      explanation: 'Stretching plus folding within a contracting 3D flow creates infinitely thin fractal sheets (one positive, two negative Lyapunov directions whose sum is negative).',
    },
    keywords: ['strange attractor', 'lorenz attractor', 'fractal dimension', '28.14'],
  },
  {
    id: 'nd-deterministic-chaos',
    chapterId: 'nonlinear-dynamics-chaos',
    order: 15,
    sectionNumber: '28.15',
    title: 'Deterministic chaos',
    shortDescription:
      'Bounded, sustained aperiodic behavior emerging purely from exact noise-free differential or difference equations.',
    conceptIntro:
      'Before the 1960s, erratic time series were assumed to stem either from external random noise or from interactions among thousands of independent degrees of freedom. **Deterministic chaos** shatters that view: even a low-dimensional system with just three state variables and zero stochastic noise can evolve in a completely bounded, forever aperiodic, apparently random manner.',
    physicalInterpretation:
      '“Deterministic” means the governing rule uniquely determines future states from exact initial data; “chaotic” means long-term orbits never settle into periodic repetition and exhibit broad continuous Fourier power spectra indistinguishable from white or colored noise.',
    mathematicalFormulation: {
      summary:
        'Chaos is mathematically characterized by three ingredients (Devaney / Strogatz): bounded aperiodic long-term orbits, deterministic dynamics, and sensitive dependence on initial conditions.',
      equations: [
        {
          label: 'Three Hallmarks of Chaos',
          latex:
            '\\begin{aligned} &\\text{1. Deterministic: } \\dot{\\mathbf{x}} = \\mathbf{f}(\\mathbf{x}) \\\\ &\\text{2. Bounded & aperiodic as } t\\to\\infty \\\\ &\\text{3. } \\lambda_{\\max} > 0 \\text{ (exponential sensitivity)} \\end{aligned}',
          context: 'All three hold simultaneously without any random forcing term.',
        },
      ],
    },
    visualExplanation: {
      description:
        'An erratic time signal bounces indefinitely between fixed upper and lower bounds without settling into a repeating wave.',
      diagram: {
        kind: 'nd-deterministic-chaos',
        caption: 'Chaotic time series: strictly bounded and deterministic, yet aperiodic for all t > 0.',
      },
    },
    workedExample: {
      title: 'Distinguishing Quasiperiodicity from Chaos',
      problem:
        'An orbit $x(t) = \\cos(t) + \\cos(\\sqrt{2}\\,t)$ never repeats identically. Why is it *not* chaotic?',
      given: ['x(t) = \\cos(t) + \\cos(\\sqrt{2}\\,t)'],
      steps: [
        {
          explanation: 'Inspect its power spectrum and response to a tiny shift in initial phase $\\delta_0$.',
          math: '|\\Delta x(t)| \\le |\\Delta\\phi_1| + |\\Delta\\phi_2| = \\text{const (no } e^{\\lambda t}\\text{ growth)}',
        },
      ],
      answer: 'Although aperiodic (quasiperiodic on a 2-torus), nearby trajectories stay within δ₀ forever (λ = 0) rather than diverging exponentially.',
    },
    simulationId: 'nd-maps-chaos-lorenz',
    checkYourUnderstanding: {
      prompt: 'Which observable distinguishes true deterministic chaos from quasiperiodic multi-frequency oscillation?',
      options: [
        'Positive maximal Lyapunov exponent (exponential separation of nearby orbits)',
        'Absence of an exact repeating period',
        'Bounded displacement amplitude',
        'Two non-commensurate oscillation frequencies',
      ],
      correctIndex: 0,
      explanation: 'Quasiperiodic orbits never repeat either, but their separation grows at most linearly or stays bounded (λ_max = 0), whereas chaos has λ_max > 0.',
    },
    keywords: ['deterministic chaos', 'aperiodic', 'continuous spectrum', '28.15'],
  },
  {
    id: 'nd-sensitive-dependence',
    chapterId: 'nonlinear-dynamics-chaos',
    order: 16,
    sectionNumber: '28.16',
    title: 'Sensitive dependence on initial conditions',
    shortDescription:
      'How exponential amplification of initial measurement errors imposes a fundamental logarithmic horizon on practical prediction.',
    conceptIntro:
      'If two nearly identical chaotic trajectories begin separated by a microscopic uncertainty $\\delta_0 = \\|\\Delta\\mathbf{x}(0)\\|$, their separation grows exponentially as $\\|\\Delta\\mathbf{x}(t)\\| \\approx \\delta_0 e^{\\lambda t}$ until reaching the attractor’s global size. Beyond this **predictability horizon** $t_p$, the trajectories become completely uncorrelated.',
    physicalInterpretation:
      'Lorenz’s famous “butterfly effect” highlights the brutal tyranny of logarithms: reducing your initial weather measurement error by a factor of $1{,}000$ only buys an extra $\\Delta t_p = \\lambda^{-1}\\ln(1000)$ days of reliable forecast—not a thousandfold longer forecast!',
    mathematicalFormulation: {
      summary:
        'A tolerance limit $\\delta_{\\text{tol}}$ defines the practical predictability time $t_p$ logarithmically in terms of initial precision $\\delta_0$.',
      equations: [
        {
          label: 'Predictability Horizon Formula',
          latex:
            '\\begin{aligned} \\|\\delta(t)\\| &\\approx \\delta_0 e^{\\lambda t} \\\\ t_p &= \\frac{1}{\\lambda}\\ln\\!\\left(\\frac{\\delta_{\\text{tol}}}{\\delta_0}\\right) \\end{aligned}',
          context: 'Improving initial precision by 10× extends the forecast horizon only by ln(10)/λ.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Two twin trajectories start virtually overlapping, track identically up to horizon t_p, and then diverge onto totally unrelated attractor wings.',
      diagram: {
        kind: 'nd-sensitive-dependence',
        caption: 'Twin orbits stay synchronized up to predictability horizon t_p before diverging macroscopically.',
      },
    },
    workedExample: {
      title: 'Extending a Chaotic Forecast Horizon',
      problem:
        'A chaotic fluid flow has $\\lambda = 0.5\\text{ day}^{-1}$ and loses usefulness when error hits $\\delta_{\\text{tol}} = 10^{-1}$. If initial uncertainty $\\delta_0 = 10^{-4}$ is improved to $10^{-7}$, how many extra forecast days are gained?',
      given: ['\\lambda = 0.5\\text{ day}^{-1}', '\\delta_0: 10^{-4} \\to 10^{-7}'],
      steps: [
        {
          explanation: 'Compute $\\Delta t_p = \\frac{1}{\\lambda}\\ln(\\delta_{0,\\text{old}}/\\delta_{0,\\text{new}})$.',
          math: '\\Delta t_p = \\frac{1}{0.5}\\ln(10^3) = 2 \\times 6.908 \\approx 13.8\\text{ days}',
        },
      ],
      answer: 'A 1000-fold improvement in sensor accuracy extends predictability by only ~13.8 days.',
    },
    simulationId: 'nd-maps-chaos-lorenz',
    checkYourUnderstanding: {
      prompt: 'Suppose a chaotic system has λ = 1 s⁻¹ and current predictability horizon t_p = 10 s. Roughly what happens if you make the initial measurement 100 times more accurate?',
      options: [
        't_p increases modestly by ln(100) ≈ 4.6 s',
        't_p increases by a factor of 100 to 1000 s',
        'The system ceases to be chaotic',
        't_p doubles to 20 s',
      ],
      correctIndex: 0,
      explanation: 'Predictability time scales logarithmically with initial accuracy: Δt_p = (1/λ) ln(100) ≈ 4.6 s.',
    },
    keywords: ['sensitive dependence', 'butterfly effect', 'predictability horizon', '28.16'],
  },
  {
    id: 'nd-lyapunov-exponents',
    chapterId: 'nonlinear-dynamics-chaos',
    order: 17,
    sectionNumber: '28.17',
    title: 'Lyapunov exponents',
    shortDescription:
      'Quantitative spectrum of average exponential stretching and contraction rates along tangent directions of an attractor.',
    conceptIntro:
      'To turn sensitive dependence into an exact invariant number, we track how an infinitesimal tangent sphere of initial displacements deforms along an orbit $\\mathbf{x}(t)$. Each principal axis stretches or shrinks asymptotically at an average exponential rate $\\lambda_i$ called a **Lyapunov exponent**, ordered $\\lambda_1 \\ge \\lambda_2 \\ge \\dots \\ge \\lambda_n$.',
    physicalInterpretation:
      'A positive maximal exponent ($\\lambda_1 > 0$) is the definitive quantitative fingerprint of chaos. In a continuous bounded flow that never hits a fixed point, one exponent along the flow direction is always zero ($\\lambda_\\parallel = 0$), and for any dissipative system the sum $\\sum \\lambda_i = \\langle\\nabla\\cdot\\mathbf{f}\\rangle < 0$.',
    mathematicalFormulation: {
      summary:
        'For 1D maps $x_{n+1} = f(x_n)$, $\\lambda$ averages $\\ln|f\'(x_k)|$ along the orbit; for continuous ODEs, periodic tangent renormalization avoids numerical overflow.',
      equations: [
        {
          label: 'Lyapunov Definitions (ODE & 1D Map)',
          latex:
            '\\begin{aligned} \\lambda_1 &= \\lim_{t\\to\\infty}\\frac{1}{t}\\ln\\frac{\\|\\delta\\mathbf{x}(t)\\|}{\\|\\delta\\mathbf{x}(0)\\|} \\\\ \\lambda_{\\text{1D}} &= \\lim_{N\\to\\infty}\\frac{1}{N}\\sum_{k=0}^{N-1}\\ln|f\'(x_k)| \\end{aligned}',
          context: 'λ > 0 signals chaos; λ < 0 signals periodic stability; λ = 0 signals neutrally stable or bifurcation points.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Plotting ln(|δ(t)|/δ₀) against time shows an initial linear ramp of slope λ > 0 before saturation at the attractor width.',
      diagram: {
        kind: 'nd-lyapunov-exponents',
        caption: 'The slope of ln(δ/δ₀) vs. t yields the maximal Lyapunov exponent λ₁.',
      },
    },
    workedExample: {
      title: 'Lyapunov Exponent of a Superstable vs. Chaotic Map',
      problem:
        'Calculate the exact Lyapunov exponent of the period-1 fixed point $x^* = 1 - 1/r$ of the logistic map $f(x) = rx(1-x)$ at $r = 2.8$.',
      given: ['f\'(x) = r(1 - 2x)', 'r = 2.8'],
      steps: [
        {
          explanation: 'Find $x^* = 1 - 1/2.8 = 1.8/2.8 = 9/14$, then evaluate $f\'(x^*)$.',
          math: 'f\'(x^*) = r(1 - 2(1 - 1/r)) = 2 - r = 2 - 2.8 = -0.8',
        },
        {
          explanation: 'Take the natural logarithm of $|f\'(x^*)|$.',
          math: '\\lambda = \\ln|-0.8| = \\ln(0.8) \\approx -0.223',
        },
      ],
      answer: 'Since λ ≈ -0.223 < 0, perturbations contract exponentially toward the stable fixed point.',
    },
    simulationId: 'nd-maps-chaos-lorenz',
    checkYourUnderstanding: {
      prompt: 'For a non-fixed-point chaotic attractor in a 3D continuous autonomous dissipative ODE, what are the signs of the three Lyapunov exponents (λ₁, λ₂, λ₃)?',
      options: ['(+, 0, −)', '(+, +, +)', '(−, −, −)', '(0, 0, −)'],
      correctIndex: 0,
      explanation: 'One exponent is positive (chaos), one is zero (neutral shift along the flow vector), and the third is negative strongly enough that λ₁ + 0 + λ₃ < 0.',
    },
    keywords: ['lyapunov exponents', 'lyapunov spectrum', 'renormalization', '28.17'],
  },
  {
    id: 'nd-logistic-map',
    chapterId: 'nonlinear-dynamics-chaos',
    order: 18,
    sectionNumber: '28.18',
    title: 'Logistic map',
    shortDescription:
      'The canonical 1D discrete model illustrating period-doubling cascades to chaos and Feigenbaum’s universal constant δ ≈ 4.669.',
    conceptIntro:
      'Robert May’s **logistic map** $x_{n+1} = r x_n (1 - x_n)$ ($x_n \\in [0,1]$, $r \\in [0,4]$) demonstrates how the simplest possible quadratic recursion generates an astonishingly rich cascade into chaos. As $r$ rises past $3$, the stable population splits into a period-2 cycle, then period-4, period-8, and so on until full chaos erupts at $r_\\infty \\approx 3.56995$.',
    physicalInterpretation:
      'Mitchell Feigenbaum discovered that the ratio of successive parameter intervals $\\delta = \\lim_{k\\to\\infty} \\frac{r_k - r_{k-1}}{r_{k+1} - r_k} = 4.6692016\\dots$ is a **universal constant** shared by *every* unimodal quadratic-maximum map—allowing engineers to predict chaotic onset in fluid convection, lasers, and circuits without solving PDEs.',
    mathematicalFormulation: {
      summary:
        'Each period-doubling bifurcation occurs when the multiplier $f\'(x^*)$ of the composite $2^k$-iterate crosses $-1$.',
      equations: [
        {
          label: 'Logistic Recursion & Feigenbaum Ratio',
          latex:
            '\\begin{aligned} x_{n+1} &= r x_n (1 - x_n) \\\\ \\delta &= \\lim_{k\\to\\infty}\\frac{r_k - r_{k-1}}{r_{k+1} - r_k} \\approx 4.6692 \\end{aligned}',
          context: 'Period-1 → 2 at r₁=3.0; 2 → 4 at r₂≈3.4495; chaos accumulates at r∞ ≈ 3.56995 with periodic windows inside.',
        },
      ],
    },
    visualExplanation: {
      description:
        'The bifurcation tree splits cleanly at $r=3$, doubles repeatedly toward $r_\\infty \\approx 3.57$, and opens into dense chaotic bands punctured by period-3 windows.',
      diagram: {
        kind: 'nd-logistic-map',
        caption: 'Period-doubling route to chaos in the logistic map xₙ₊₁ = r xₙ(1 - xₙ).',
      },
    },
    workedExample: {
      title: 'Period-Doubling Threshold at r = 3',
      problem:
        'Prove algebraically that the non-zero fixed point $x^* = 1 - 1/r$ loses stability at $r_1 = 3$.',
      given: ['x^* = 1 - 1/r', 'f\'(x) = r(1 - 2x)'],
      steps: [
        {
          explanation: 'Evaluate the derivative at $x^*$ and find where $|f\'(x^*)| = 1$.',
          math: 'f\'(x^*) = r\\left(1 - 2 + \\frac{2}{r}\\right) = 2 - r',
        },
        {
          explanation: 'For $r > 1$, stability holds when $-1 < 2 - r < 1$.',
          math: '2 - r = -1 \\implies r_1 = 3',
        },
      ],
      answer: 'At r₁ = 3, the multiplier crosses -1 (flip bifurcation), destabilizing x* into an oscillating period-2 cycle.',
    },
    simulationId: 'nd-maps-chaos-lorenz',
    checkYourUnderstanding: {
      prompt: 'Even deep inside the chaotic regime r > 3.57 of the logistic map, narrow white vertical gaps (such as at r ≈ 3.83) appear in the bifurcation diagram. What are they?',
      options: [
        'Periodic windows (e.g., period-3 cycles) where λ drops back below zero',
        'Numerical integration failures where x escapes [0, 1]',
        'Points where r equals zero',
        'Fixed points at x* = 0',
      ],
      correctIndex: 0,
      explanation: 'At r ≈ 3.8284, a tangent (saddle-node) bifurcation births a stable period-3 window that then period-doubles (3, 6, 12...) back into chaos.',
    },
    keywords: ['logistic map', 'period doubling', 'feigenbaum constant', 'cobweb diagram', '28.18'],
  },
  {
    id: 'nd-driven-damped-pendulum',
    chapterId: 'nonlinear-dynamics-chaos',
    order: 19,
    sectionNumber: '28.19',
    title: 'Driven damped pendulum',
    shortDescription:
      'Transition from phase-locked periodic swings to symmetry breaking, period-doubling cascades, and chaotic tumbling under periodic torque.',
    conceptIntro:
      'A linear damped pendulum driven by a sinusoid settles predictably to one unique oscillation at the driving frequency. Retaining the physical $\\sin\\theta$ torque changes everything: the **driven damped pendulum** $\\ddot{\\theta} + \\gamma\\dot{\\theta} + \\sin\\theta = F\\cos(\\Omega t)$ lives in 3D extended phase space $(\\theta, \\dot{\\theta}, \\phi=\\Omega t)$ and displays hysteresis, symmetry-breaking tilts, period doubling, and deterministic chaotic tumbling.',
    physicalInterpretation:
      'Viewed through a stroboscopic Poincaré section at drive phase $\\phi = 0 \\pmod{2\\pi}$, moderate forcing locks smoothly into left/right tilted periodic orbits, whereas stronger forcing fractures those dots into a layered fractal chaotic attractor.',
    mathematicalFormulation: {
      summary:
        'Writing the forced ODE in dimensionless variables reveals three governing parameters: damping $\\gamma$, drive amplitude $F$, and drive frequency ratio $\\Omega$.',
      equations: [
        {
          label: 'Forced Pendulum & Extended State Space',
          latex:
            '\\begin{aligned} \\dot{\\theta} &= \\omega \\\\ \\dot{\\omega} &= F\\cos\\phi - \\gamma\\omega - \\sin\\theta \\\\ \\dot{\\phi} &= \\Omega \\end{aligned}',
          context: 'Phase space is the 3D cylinder S¹ × ℝ × S¹, easily satisfying the Poincaré–Bendixson dimension ≥ 3 rule for chaos.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Left: forced damped pendulum driven at frequency Ω. Right: strobing once per cycle traces a layered strange attractor in (θ, ω).',
      diagram: {
        kind: 'nd-driven-damped-pendulum',
        caption: 'Stroboscopic Poincaré sampling exposes strange fractal geometry in the chaotic driven pendulum.',
      },
    },
    workedExample: {
      title: 'Why the Driven Pendulum Needs Extended 3D Space for Chaos',
      problem:
        'An undriven damped pendulum cannot exhibit chaos, yet adding $F\\cos(\\Omega t)$ makes chaos possible. Why?',
      given: ['\\ddot{\\theta} + \\gamma\\dot{\\theta} + \\sin\\theta = F\\cos(\\Omega t)'],
      steps: [
        {
          explanation: 'Count independent first-order state variables when $F \\neq 0$.',
          math: '\\text{State} = (\\theta, \\omega, \\phi=\\Omega t) \\implies \\text{dimension } n = 3',
        },
      ],
      answer: 'Time-dependent forcing supplies a third state coordinate φ = Ωt, lifting the flow out of 2D where Poincaré–Bendixson forbids chaos.',
    },
    simulationId: 'nd-pendulum-kam',
    checkYourUnderstanding: {
      prompt: 'For fixed damping γ = 0.5 and drive frequency Ω = 2/3, how does the driven pendulum commonly enter chaos as torque amplitude F increases?',
      options: [
        'Through symmetry breaking followed by a period-doubling cascade (1 → 2 → 4 → ... → chaos)',
        'Only by increasing damping γ to infinity',
        'By reversing time symmetry',
        'Without ever having a stable periodic state at small F',
      ],
      correctIndex: 0,
      explanation: 'At low F, a symmetric oscillation locks to the drive; raising F breaks left-right symmetry and cascades through period doublings into chaos.',
    },
    keywords: ['driven damped pendulum', 'stroboscopic map', 'chaos transition', '28.19'],
  },
  {
    id: 'nd-double-pendulum',
    chapterId: 'nonlinear-dynamics-chaos',
    order: 20,
    sectionNumber: '28.20',
    title: 'Double pendulum',
    shortDescription:
      'Two coupled hinged pendulums conserving exact mechanical energy while displaying dramatic high-energy conservative chaos.',
    conceptIntro:
      'Attaching a second swinging bob to the end of a first pendulum requires no external motor and no friction to generate mesmerizing unpredictability. Because its two angles $(\\theta_1, \\theta_2)$ and conjugate momenta $(p_1, p_2)$ evolve in a **4-dimensional phase space**, total energy conservation confines trajectories only to a 3D hypersurface—leaving ample room for wild chaotic tumbling.',
    physicalInterpretation:
      'At very tiny angles, the double pendulum decouples neatly into two regular normal modes (in-phase and out-of-phase). Once released near horizontal or inverted angles, centrifugal and gravitational couplings exchange energy erratically between arms, flipping unpredictably after only a few swings.',
    mathematicalFormulation: {
      summary:
        'Obtained via the Euler–Lagrange equations, the coupled nonlinear accelerations depend sensitively on the angle difference $\\Delta = \\theta_1 - \\theta_2$.',
      equations: [
        {
          label: 'Double-Pendulum Lagrangian & Energy',
          latex:
            '\\begin{aligned} L &= \\frac{1}{2}(m_1+m_2)L_1^2\\dot{\\theta}_1^2 + \\frac{1}{2}m_2 L_2^2\\dot{\\theta}_2^2 \\\\ &\\quad + m_2 L_1 L_2 \\dot{\\theta}_1\\dot{\\theta}_2\\cos(\\theta_1-\\theta_2) - V \\\\ E &= T + V = \\text{const} \\end{aligned}',
          context: 'With no explicit time dependence, energy E is conserved identically even during chaotic flips.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Twin double pendulums released just 0.001 rad apart swing identically at first, then rapidly split into opposite orientations while conserving identical energy.',
      diagram: {
        kind: 'nd-double-pendulum',
        caption: 'Identical-energy twin double pendulums diverge rapidly at large release angles.',
      },
    },
    workedExample: {
      title: 'Phase-Space Dimension on a Constant-Energy Shell',
      problem:
        'For an isolated double pendulum, why is the system integrable at tiny amplitudes yet chaotic at large energies?',
      given: ['\\dim(\\text{Phase Space}) = 4', 'E = T + V = \\text{const}'],
      steps: [
        {
          explanation: 'Compare the number of degrees of freedom ($N=2$) against known conserved quantities.',
          math: '\\text{Only } 1 \\text{ exact invariant } (E) < N = 2 \\text{ DOF}',
        },
      ],
      answer: 'At tiny angles a second approximate invariant (normal-mode energy) makes it integrable; at high energy that symmetry breaks, leaving a chaotic 3D energy shell.',
    },
    simulationId: 'nd-pendulum-kam',
    checkYourUnderstanding: {
      prompt: 'During chaotic motion of an ideal frictionless double pendulum, what happens to its total mechanical energy E?',
      options: [
        'It remains strictly constant at all times',
        'It grows exponentially along with λ₁',
        'It shrinks exponentially to zero',
        'It fluctuates randomly around zero',
      ],
      correctIndex: 0,
      explanation: 'Chaos does not require dissipation: the double pendulum is a conservative autonomous Hamiltonian system, so dE/dt = 0 identically.',
    },
    keywords: ['double pendulum', 'conservative chaos', '4d phase space', '28.20'],
  },
  {
    id: 'nd-hamiltonian-chaos',
    chapterId: 'nonlinear-dynamics-chaos',
    order: 21,
    sectionNumber: '28.21',
    title: 'Hamiltonian chaos',
    shortDescription:
      'Area-preserving chaotic seas and resonant Poincaré–Birkhoff island chains in conservative symplectic dynamics without attractors.',
    conceptIntro:
      'Because Hamiltonian phase flows obey Liouville’s theorem ($\\nabla\\cdot\\mathbf{f} = 0$, $\\det(DM) = 1$), **Hamiltonian systems cannot possess attractors**. No volumes ever shrink onto a limit cycle or strange attractor; instead, conservative phase space becomes a rich mosaic where smooth regular orbits sit beside resonant **elliptic islands** surrounded by chaotic **stochastic seas**.',
    physicalInterpretation:
      'Hamiltonian chaos governs beam stability in particle accelerators, planetary eccentricity drift in the solar system, and magnetic field-line wandering inside tokamak fusion reactors. Its canonical toy model is the area-preserving **Chirikov standard map** on a 2-torus.',
    mathematicalFormulation: {
      summary:
        'The Chirikov standard map models a periodically kicked rotor whose Jacobian determinant is identically $1$, preserving phase area on every step.',
      equations: [
        {
          label: 'Chirikov Standard Map',
          latex:
            '\\begin{aligned} p_{n+1} &= p_n + K\\sin\\theta_n \\\\ \\theta_{n+1} &= (\\theta_n + p_{n+1}) \\bmod 2\\pi \\\\ \\det\\!\\left(\\frac{\\partial(\\theta_{n+1}, p_{n+1})}{\\partial(\\theta_n, p_n)}\\right) &= 1 \\end{aligned}',
          context: 'K=0 is integrable free rotation; increasing K breaks separatrix layers into growing chaotic webs.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Regular smooth curves trap concentric elliptic island chains while points initialized near unstable resonances wander across a speckled stochastic web.',
      diagram: {
        kind: 'nd-hamiltonian-chaos',
        caption: 'Mixed conservative phase space: regular KAM curves, island chains, and a stochastic sea.',
      },
    },
    workedExample: {
      title: 'Verifying Symplectic Area Preservation in the Standard Map',
      problem:
        'Compute the Jacobian determinant of the Chirikov standard map $(\\theta_n, p_n) \\mapsto (\\theta_{n+1}, p_{n+1})$ for arbitrary kick $K$.',
      given: ['p_{n+1} = p_n + K\\sin\\theta_n', '\\theta_{n+1} = \\theta_n + p_{n+1}'],
      steps: [
        {
          explanation: 'Evaluate the $2\\times 2$ Jacobian matrix entries using the chain rule for $\\theta_{n+1}$.',
          math: 'J = \\begin{pmatrix} 1 + K\\cos\\theta_n & 1 \\\\ K\\cos\\theta_n & 1 \\end{pmatrix}',
        },
        {
          explanation: 'Take $\\det(J)$.',
          math: '\\det(J) = (1 + K\\cos\\theta_n)(1) - 1\\cdot(K\\cos\\theta_n) = 1',
        },
      ],
      answer: 'det(J) = 1 identically for all K, proving exact phase-area preservation and forbidding attracting fixed points.',
    },
    simulationId: 'nd-pendulum-kam',
    checkYourUnderstanding: {
      prompt: 'Why can a Hamiltonian system never have an attracting fixed point or a strange attractor?',
      options: [
        'Liouville’s theorem enforces zero phase-space divergence (area/volume preservation), so volumes cannot contract',
        'Hamiltonian systems cannot exhibit positive Lyapunov exponents',
        'Every Hamiltonian system has only linear equations of motion',
        'Phase trajectories in Hamiltonian systems always intersect at right angles',
      ],
      correctIndex: 0,
      explanation: 'Attractors require shrinking neighborhoods of initial conditions, which contradicts Liouville volume preservation (∑ λ_i = 0).',
    },
    keywords: ['hamiltonian chaos', 'chirikov standard map', 'area preserving', 'poincare-birkhoff', '28.21'],
  },
  {
    id: 'nd-kam-theory',
    chapterId: 'nonlinear-dynamics-chaos',
    order: 22,
    sectionNumber: '28.22',
    title: 'KAM theory',
    shortDescription:
      'Kolmogorov–Arnold–Moser survival of sufficiently irrational invariant tori under weak non-integrable perturbations until critical global chaos.',
    conceptIntro:
      'In Chapter 26 we saw that an integrable Hamiltonian confines orbits cleanly onto $N$-tori with winding frequencies $\\boldsymbol{\\omega}$. When a weak perturbation $\\varepsilon H_1$ destroys integrability, early physicists feared all tori would shatter into ergodic chaos. The **Kolmogorov–Arnold–Moser (KAM) theorem** proved otherwise: tori whose frequency ratios are *sufficiently irrational* deform smoothly and survive!',
    physicalInterpretation:
      'Resonant tori with simple rational frequency ratios ($1:2$, $2:3$) break first into tiny island-and-chaos chains—creating, for instance, the **Kirkwood gaps** in the asteroid belt where asteroids resonate with Jupiter. Meanwhile, the most irrational “golden mean” torus ($\\omega_1/\\omega_2 = \\phi = (1+\\sqrt{5})/2$) acts as the final impenetrable barrier holding back global chaos until Greene’s critical threshold $K_c \\approx 0.971635$ in the standard map.',
    mathematicalFormulation: {
      summary:
        'A torus survives small perturbations whenever its frequencies obey a Diophantine non-resonance bound guarding against small-denominator blowup.',
      equations: [
        {
          label: 'KAM Diophantine Condition & Critical Threshold',
          latex:
            '\\begin{aligned} |\\mathbf{k}\\cdot\\boldsymbol{\\omega}| &\\ge \\frac{\\gamma}{\\|\\mathbf{k}\\|^{\\tau}} \\quad (\\mathbf{k}\\in\\mathbb{Z}^N\\setminus\\{\\mathbf{0}\\}) \\\\ K_c &\\approx 0.971635 \\quad (\\text{Standard Map}) \\end{aligned}',
          context: 'For K < K_c, surviving KAM curves block vertical momentum diffusion across phase space.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Below K_c, smooth wavy KAM curves span the full horizontal phase torus and cage chaos locally; above K_c, the last golden torus dissolves, connecting stochastic transport globally.',
      diagram: {
        kind: 'nd-kam-theory',
        caption: 'KAM transition: smooth golden-ratio invariant curves isolate chaotic pockets until breaking at K > K_c.',
      },
    },
    workedExample: {
      title: 'Why Resonant Tori Break First Under Perturbation',
      problem:
        'In perturbative canonical series, correction denominators take the form $\\mathbf{k}\\cdot\\boldsymbol{\\omega} = k_1\\omega_1 + k_2\\omega_2$. Why is the golden ratio $\\omega_1/\\omega_2 = \\frac{1+\\sqrt{5}}{2}$ maximally resistant to breakup?',
      given: ['\\text{Denominator } |k_1\\omega_1 + k_2\\omega_2|', '\\phi = \\frac{1+\\sqrt{5}}{2} = [1; 1, 1, 1, \\dots]'],
      steps: [
        {
          explanation: 'Compare rational approximants $p/q$ to $\\phi$ versus a rational $1/2$ or $\\pi$.',
          math: '\\left|\\phi - \\frac{p}{q}\\right| \\gtrsim \\frac{1}{\\sqrt{5}\\,q^2} \\quad (\\text{worst-approximable irrational})',
        },
      ],
      answer: 'Because φ has an all-ones continued fraction, rational multiples k₁/k₂ approach it more slowly than any other real number, keeping small denominators largest.',
    },
    simulationId: 'nd-pendulum-kam',
    checkYourUnderstanding: {
      prompt: 'In the Chirikov standard map, what major dynamical change happens when the kick strength K exceeds Greene’s critical threshold K_c ≈ 0.9716?',
      options: [
        'The last spanning golden-ratio KAM torus breaks, allowing global chaotic momentum diffusion across all p',
        'Every periodic orbit disappears simultaneously',
        'Phase-space area ceases to be conserved',
        'All orbits collapse onto the origin (0, 0)',
      ],
      correctIndex: 0,
      explanation: 'While unbroken KAM curves span θ ∈ [0, 2π), they form impenetrable walls bounding p; once the last golden KAM curve shatters at K_c, chaotic trajectories wander freely across the whole cylinder.',
    },
    keywords: ['KAM theorem', 'diophantine condition', 'golden torus', 'kirkwood gaps', '28.22'],
  },
];
