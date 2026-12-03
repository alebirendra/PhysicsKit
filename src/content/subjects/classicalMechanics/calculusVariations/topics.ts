import type { TopicItem } from '../../../../types/physics';

export const CALCULUS_VARIATIONS_TOPICS: TopicItem[] = [
  {
    id: 'cv-functionals',
    chapterId: 'calculus-of-variations',
    order: 1,
    sectionNumber: '23.1',
    title: 'Functionals',
    shortDescription:
      'A functional maps an entire function or path y(x) to a single real number, such as arc length, descent time, or mechanical action.',
    conceptIntro:
      'Ordinary functions accept numbers and return numbers. A functional $J[y]$ moves one level higher in abstraction: it takes an entire admissible curve $y(x)$ over an interval $[x_1, x_2]$ as its input and evaluates an integral over $x$, $y(x)$, and $y\'(x)$ to return a single real number.',
    physicalInterpretation:
      'Think of stretching an elastic string between two pins or timing a marble rolling down differently shaped ramps. Every choice of profile $y(x)$ produces one scalar readout—its total length, area, gravitational potential energy, or travel time.',
    mathematicalFormulation: {
      summary:
        'A standard first-order local functional integrates a Lagrangian-style integrand $F(x, y, y\')$ along a smooth curve $y \\in C^2([x_1, x_2])$.',
      equations: [
        {
          label: 'General 1D Local Functional',
          latex: 'J[y] = \\int_{x_1}^{x_2} F\\bigl(x, y(x), y\'(x)\\bigr)\\,dx',
          context: 'Square brackets denote dependence on the entire function y(x), not just a single point.',
        },
        {
          label: 'Euclidean Arc-Length Functional',
          latex: 'L[y] = \\int_{x_1}^{x_2} \\sqrt{1 + [y\'(x)]^2}\\,dx',
          context: 'Classical geometric functional whose integrand F depends solely on slope y′.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Distinct admissible paths $y_1(x)$ and $y_2(x)$ joining fixed endpoints map into distinct real values $J[y_1]$ and $J[y_2]$ on the real line.',
      diagram: {
        kind: 'cv-functionals',
        caption: 'Two candidate curves connecting identical endpoints map to separate scalar values of J[y].',
      },
    },
    workedExample: {
      title: 'Comparing Arc-Length Functionals of Straight vs. Parabolic Paths',
      problem:
        'Evaluate the arc-length functional $L[y] = \\int_0^1 \\sqrt{1 + (y\')^2}\\,dx$ along the straight line $y_1(x) = x$ and compare it mentally against the parabolic bow $y_2(x) = x^2$ connecting $(0,0)$ to $(1,1)$.',
      given: ['x_1 = 0, x_2 = 1', 'y_1(x) = x', 'y_2(x) = x^2'],
      steps: [
        {
          explanation: 'Compute $y_1\' = 1$ along the straight line.',
          math: 'L[y_1] = \\int_0^1 \\sqrt{1 + 1^2}\\,dx = \\sqrt{2} \\approx 1.4142',
        },
        {
          explanation: 'Compute $y_2\' = 2x$ along the parabola.',
          math: 'L[y_2] = \\int_0^1 \\sqrt{1 + 4x^2}\\,dx = \\frac{\\sqrt{5}}{2} + \\frac{1}{4}\\ln(2 + \\sqrt{5}) \\approx 1.4789',
        },
      ],
      answer: 'The straight path gives $L[y_1] \\approx 1.4142 < L[y_2] \\approx 1.4789$.',
    },
    simulationId: 'cv-functionals-variation',
    checkYourUnderstanding: {
      prompt: 'What fundamentally distinguishes a functional $J[y]$ from an ordinary real function $f(x)$?',
      options: [
        'A functional’s domain consists of functions or curves rather than real numbers',
        'A functional can only output vector quantities',
        'A functional is always linear in x',
        'A functional cannot depend on derivatives y′(x)',
      ],
      correctIndex: 0,
      explanation: 'Functionals map elements of a function space (curves y(x)) into real scalars.',
    },
    keywords: ['functional', 'arc length', 'calculus of variations', 'integral', '23.1'],
  },
  {
    id: 'cv-variational-principles',
    chapterId: 'calculus-of-variations',
    order: 2,
    sectionNumber: '23.2',
    title: 'Variational principles',
    shortDescription:
      'Variational principles express physical laws globally by selecting paths that extremize quantities like optical time, soap-film area, or descent time.',
    conceptIntro:
      'Instead of marching forward step-by-step via local differential increments, a variational principle evaluates every kinematically possible path between given states and identifies nature’s realized trajectory as the one making a global functional stationary.',
    physicalInterpretation:
      'Light follows Fermat’s principle of stationary optical path time, yielding Snell’s law of refraction; a falling bead in Johann Bernoulli’s brachistochrone chooses an inverted cycloid that plunges steeply early to gain speed; soap films span wire frames by minimizing surface tension area.',
    mathematicalFormulation: {
      summary:
        'Classic variational laws frame geometry, optics, and mechanics as optimization over admissible path spaces.',
      equations: [
        {
          label: 'Brachistochrone Descent-Time Functional',
          latex: 'T[y] = \\int_0^{x_f} \\sqrt{\\frac{1 + [y\'(x)]^2}{2g y(x)}}\\,dx',
          context: 'Minimized when (x, y) traces an inverted cycloid generated by a rolling circle.',
        },
        {
          label: 'Fermat’s Optical Path Principle',
          latex: '\\tau[\\gamma] = \\frac{1}{c}\\int_A^B n(\\mathbf{r})\\,ds, \\quad \\delta\\tau = 0',
          context: 'Recovers straight rays in uniform media and Snell refraction across interfaces.',
        },
      ],
    },
    visualExplanation: {
      description:
        'A straight ramp minimizes geometric distance, whereas the cycloid dips steeply at the start to increase $v = \\sqrt{2gy}$ and minimize total travel time.',
      diagram: {
        kind: 'cv-variational-principles',
        caption: 'Cycloid brachistochrone achieves shorter descent time than the straight incline.',
      },
    },
    workedExample: {
      title: 'Why Speed Gain Beats Shortest Distance in the Brachistochrone',
      problem:
        'A frictionless bead slides from rest at $(0, 0)$ to $(4.0\\text{ m}, 2.0\\text{ m})$ downward ($g = 9.81\\text{ m/s}^2$). Compare the straight-ramp travel time against the cycloid minimum time.',
      given: ['x_f = 4.0\\text{ m}', 'y_f = 2.0\\text{ m}', 'g = 9.81\\text{ m/s}^2'],
      steps: [
        {
          explanation: 'Along the straight ramp, constant acceleration $a_s = g(y_f / L)$ yields straight descent time.',
          math: 'T_{\\text{straight}} = \\sqrt{\\frac{2(x_f^2 + y_f^2)}{g y_f}} = \\sqrt{\\frac{2(16 + 4)}{9.81 \\times 2}} \\approx 1.428\\text{ s}',
        },
        {
          explanation: 'Solving $( \\theta_f - \\sin\\theta_f)/(1 - \\cos\\theta_f) = 2$ gives $\\theta_f \\approx 2.412\\text{ rad}$ and $R = y_f/(1 - \\cos\\theta_f) \\approx 1.146\\text{ m}$.',
          math: 'T_{\\text{cycloid}} = \\theta_f \\sqrt{\\frac{R}{g}} = 2.412\\sqrt{\\frac{1.146}{9.81}} \\approx 0.824\\text{ s}',
        },
      ],
      answer: 'The cycloid finishes in $0.824\\text{ s}$, over $42\\%$ faster than the straight ramp ($1.428\\text{ s}$).',
    },
    simulationId: 'cv-stationary-action-euler',
    checkYourUnderstanding: {
      prompt: 'Which curve solves the brachistochrone problem of fastest frictionless descent under uniform gravity?',
      options: ['An inverted cycloid', 'A straight inclined segment', 'A circular arc', 'A symmetric parabola'],
      correctIndex: 0,
      explanation: 'Beltrami’s identity applied to T[y] yields an inverted cycloid parameterized by x = R(θ − sin θ), y = R(1 − cos θ).',
    },
    keywords: ['variational principle', 'brachistochrone', 'fermat', 'cycloid', '23.2'],
  },
  {
    id: 'cv-first-variation',
    chapterId: 'calculus-of-variations',
    order: 3,
    sectionNumber: '23.3',
    title: 'First variation',
    shortDescription:
      'Replacing y(x) by y(x) + εη(x) turns J[y] into an ordinary function J(ε); vanishing linear sensitivity δJ = 0 defines stationarity.',
    conceptIntro:
      'To optimize over an infinite-dimensional space of curves, we probe along a one-parameter family of neighboring trial curves $y_\\varepsilon(x) = y^*(x) + \\varepsilon \\eta(x)$, where $\\eta(x)$ is an arbitrary smooth variation vanishing at fixed endpoints. Differentiating $J(\\varepsilon)$ at $\\varepsilon = 0$ isolates the linear first-order response.',
    physicalInterpretation:
      'Just as a smooth mountain pass has horizontal tangent $df/dx = 0$, a stationary curve $y^*(x)$ exhibits zero linear change $\\delta J = 0$ under every tiny virtual bump $\\delta y = \\varepsilon \\eta(x)$. Errors appear only at quadratic order $\\mathcal{O}(\\varepsilon^2)$.',
    mathematicalFormulation: {
      summary:
        'The first variation $\\delta J$ is the Gâteaux differential linear in $\\delta y = \\varepsilon\\eta(x)$.',
      equations: [
        {
          label: 'One-Parameter Virtual Variation',
          latex: 'y_\\varepsilon(x) = y(x) + \\varepsilon \\eta(x), \\quad \\delta y = \\varepsilon\\eta(x)',
          context: 'Varying ε sweeps smoothly across neighboring admissible trajectories.',
        },
        {
          label: 'First Variation Integral Formula',
          latex: '\\delta J = \\varepsilon \\left.\\frac{dJ(y + \\varepsilon\\eta)}{d\\varepsilon}\\right|_{\\varepsilon = 0} = \\int_{x_1}^{x_2} \\left(\\frac{\\partial F}{\\partial y}\\delta y + \\frac{\\partial F}{\\partial y\'}\\delta y\'\\right) dx = 0',
          context: 'Notice δ(y′) = (δy)′ because coordinate differentiation and virtual variation commute.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Perturbing $y^*(x)$ by $\\varepsilon\\eta(x)$ shifts the curve vertically while the functional graph $J(\\varepsilon)$ sits flat with zero slope at $\\varepsilon = 0$.',
      diagram: {
        kind: 'cv-first-variation',
        caption: 'Zero first-order slope dJ/dε|₀ = 0 signals a stationary curve y*(x).',
      },
    },
    workedExample: {
      title: 'Computing the First Variation of a Quadratic Functional',
      problem:
        'Compute the first variation $\\delta J$ for $J[y] = \\int_0^L \\bigl[(y\')^2 + 2y\\bigr]\\,dx$ around $y(x)$ under endpoint-preserving variations $\\eta(0) = \\eta(L) = 0$.',
      given: ['F(x, y, y\') = (y\')^2 + 2y', '\\eta(0) = \\eta(L) = 0'],
      steps: [
        {
          explanation: 'Evaluate the partial derivatives $\\partial F/\\partial y = 2$ and $\\partial F/\\partial y\' = 2y\'$.',
          math: '\\delta J = \\varepsilon \\int_0^L (2\\eta + 2y\'\\eta\')\\,dx',
        },
        {
          explanation: 'Integrate $2y\'\\eta\'$ by parts; the boundary term $[2y\'\\eta]_0^L$ vanishes.',
          math: '\\delta J = 2\\varepsilon \\int_0^L (1 - y\'\')\\eta(x)\\,dx = 0 \\implies y\'\' = 1',
        },
      ],
      answer: 'Vanishing first variation yields $\\delta J = 2\\varepsilon\\int_0^L (1 - y\'\')\\eta\\,dx = 0$, giving $y\'\' = 1$.',
    },
    simulationId: 'cv-functionals-variation',
    checkYourUnderstanding: {
      prompt: 'For fixed-endpoint variations $y(x) + \\varepsilon\\eta(x)$, how do the operations $\\delta$ and $d/dx$ interact?',
      options: [
        'They commute: δ(dy/dx) = d(δy)/dx',
        'They obey δ(y′) = −d(δy)/dx',
        'δ(y′) vanishes identically for all smooth η',
        'They differ by a factor of y′',
      ],
      correctIndex: 0,
      explanation: 'Because ε and x are independent parameters, mixed partial derivatives commute: δy′ = εη′ = (δy)′.',
    },
    keywords: ['first variation', 'gateaux derivative', 'virtual displacement', 'stationarity', '23.3'],
  },
  {
    id: 'cv-stationary-action',
    chapterId: 'calculus-of-variations',
    order: 4,
    sectionNumber: '23.4',
    title: 'Stationary action',
    shortDescription:
      'Hamilton’s Principle states that a conservative mechanical system moves along paths making the time integral of L = T − U stationary.',
    conceptIntro:
      'Among all imaginable smooth trajectories $q(t)$ sharing fixed endpoints $q(t_1)$ and $q(t_2)$ at fixed initial and final times, the true physical motion is the one for which Hamilton’s action functional $S[q]$ is stationary: $\\delta S = 0$.',
    physicalInterpretation:
      'At high kinetic energy $T$, motion changes rapidly; high potential energy $U$ penalizes lingering in high-energy zones. Nature strikes the exact balance $L = T - U$ integrated over time—always producing a stationary value (commonly a local minimum for sufficiently short intervals before conjugate caustics).',
    mathematicalFormulation: {
      summary:
        'Hamilton’s Action integrates the Lagrangian $L = T - U$ rather than total mechanical energy $T + U$.',
      equations: [
        {
          label: 'Hamilton’s Principle of Stationary Action',
          latex: 'S[q] = \\int_{t_1}^{t_2} L(q, \\dot{q}, t)\\,dt, \\quad \\delta S = 0',
          context: 'L = T − U for conservative holonomic mechanical systems.',
        },
        {
          label: 'Perturbed Harmonic Action Excess',
          latex: 'S[x^* + \\varepsilon\\eta] = S[x^*] + \\frac{1}{2}m\\varepsilon^2\\int_0^T (\\dot{\\eta}^2 - \\omega^2\\eta^2)\\,dt',
          context: 'Action increases for ωT < π because kinetic penalty outpaces potential shift.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Virtual paths bow above or below the true Newtonian motion $q^*(t)$ while matching endpoints $q(t_1)$ and $q(t_2)$, always yielding larger action for short times.',
      diagram: {
        kind: 'cv-stationary-action',
        caption: 'Physical trajectory makes action S = ∫(T − U) dt stationary among fixed-endpoint virtual paths.',
      },
    },
    workedExample: {
      title: 'Action Excess for a Perturbed Free-Fall Trajectory',
      problem:
        'A $1.0\\text{ kg}$ particle drops from $x(0) = 0$ to $x(2) = -19.62\\text{ m}$ in $T = 2.0\\text{ s}$ ($g = 9.81\\text{ m/s}^2$). Add a perturbation $\\delta x(t) = \\varepsilon\\sin(\\pi t/T)$ with $\\varepsilon = 1.0\\text{ m}$. How much does $S$ increase?',
      given: ['m = 1.0\\text{ kg}', 'T = 2.0\\text{ s}', '\\varepsilon = 1.0\\text{ m}'],
      steps: [
        {
          explanation: 'Because $U = mgx$ is linear in $x$, the quadratic action excess depends solely on $\\frac{1}{2}m\\int_0^T (\\delta\\dot{x})^2\\,dt$.',
          math: '\\Delta S = \\frac{1}{2}m\\varepsilon^2\\left(\\frac{\\pi}{T}\\right)^2 \\int_0^T \\cos^2\\!\\left(\\frac{\\pi t}{T}\\right) dt',
        },
        {
          explanation: 'The average of $\\cos^2$ over one half-period is $\\frac{1}{2}$, leaving $\\int_0^T \\cos^2(\\dots)\\,dt = T/2$.',
          math: '\\Delta S = \\frac{m\\pi^2\\varepsilon^2}{4T} = \\frac{1.0 \\times \\pi^2 \\times 1^2}{4 \\times 2.0} \\approx 1.234\\text{ J}\\cdot\\text{s}',
        },
      ],
      answer: 'The perturbed trajectory increases Hamilton’s action by $\\Delta S \\approx +1.234\\text{ J}\\cdot\\text{s}$.',
    },
    simulationId: 'cv-stationary-action-euler',
    checkYourUnderstanding: {
      prompt: 'Which scalar quantity is integrated in Hamilton’s action functional $S[q]$ for a conservative particle?',
      options: ['The Lagrangian L = T − U', 'Total mechanical energy E = T + U', 'Instantaneous power F · v', 'Kinetic energy squared T²'],
      correctIndex: 0,
      explanation: 'Integrating L = T − U produces Newton’s second law F = −∇U via Euler-Lagrange equations; T + U would flip the sign of force.',
    },
    keywords: ['hamilton principle', 'stationary action', 'least action', 'lagrangian', '23.4'],
  },
  {
    id: 'cv-euler-lagrange',
    chapterId: 'calculus-of-variations',
    order: 5,
    sectionNumber: '23.5',
    title: 'Euler-Lagrange equation',
    shortDescription:
      'Integrating δJ by parts transforms the global stationarity condition δJ = 0 into the local second-order Euler-Lagrange ODE.',
    conceptIntro:
      'Applying integration by parts removes the derivative from $\\eta\'(x)$ inside the first variation integral. Invoking the Fundamental Lemma of Calculus of Variations then forces the bracketed factor multiplying arbitrary $\\eta(x)$ to vanish identically at every interior point.',
    physicalInterpretation:
      'Euler and Lagrange bridged two worldviews: global optimization of an integral turns automatically into a local differential balance law. Whenever $F$ lacks explicit $x$-dependence, Beltrami’s identity integrates the ODE one order further into a conserved first integral.',
    mathematicalFormulation: {
      summary:
        'Stationarity $\\delta J = 0$ holds if and only if $y(x)$ satisfies the Euler-Lagrange equation (plus Beltrami shortcut when $\\partial F/\\partial x = 0$).',
      equations: [
        {
          label: 'Euler-Lagrange Differential Equation',
          latex: '\\frac{\\partial F}{\\partial y} - \\frac{d}{dx}\\left(\\frac{\\partial F}{\\partial y\'}\\right) = 0',
          context: 'General necessary condition for any smooth extremal curve y(x).',
        },
        {
          label: 'Beltrami Identity (When ∂F/∂x = 0)',
          latex: 'F - y\'\\frac{\\partial F}{\\partial y\'} = C = \\text{const}',
          context: 'In mechanics (F = L, x = t), this yields conservation of the Hamiltonian / total energy.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Integration by parts converts $\\delta J = 0$ into a local pointwise requirement that holds at every $x$ along the extremal path.',
      diagram: {
        kind: 'cv-euler-lagrange',
        caption: 'Integrating δJ by parts isolates the Euler-Lagrange differential operator.',
      },
    },
    workedExample: {
      title: 'Deriving Straight Lines via Beltrami’s Identity',
      problem:
        'Apply the Euler-Lagrange equation to the Euclidean arc-length integrand $F(y\') = \\sqrt{1 + (y\')^2}$ to prove the shortest planar curve is linear.',
      given: ['F(x, y, y\') = \\sqrt{1 + (y\')^2}'],
      steps: [
        {
          explanation: 'Notice $F$ does not depend explicitly on $y$, so $\\partial F/\\partial y = 0$.',
          math: '\\frac{d}{dx}\\left(\\frac{\\partial F}{\\partial y\'}\\right) = 0 \\implies \\frac{y\'}{\\sqrt{1 + (y\')^2}} = c',
        },
        {
          explanation: 'Solve algebraically for the slope $y\'(x)$ in terms of constant $c$ ($|c| < 1$).',
          math: 'y\' = \\frac{c}{\\sqrt{1 - c^2}} = m = \\text{const} \\implies y(x) = mx + b',
        },
      ],
      answer: 'The slope $y\'$ is constant everywhere, uniquely recovering the straight line $y = mx + b$.',
    },
    simulationId: 'cv-functionals-variation',
    checkYourUnderstanding: {
      prompt: 'When an integrand $F(y, y\')$ has no explicit dependence on the independent variable $x$, what conserved quantity follows immediately?',
      options: [
        'F − y′(∂F/∂y′) = const (Beltrami identity)',
        '∂F/∂y = 0 everywhere',
        'y′ = 0 along the entire curve',
        'F + y(∂F/∂y) = 0',
      ],
      correctIndex: 0,
      explanation: 'Beltrami’s identity d/dx[F − y′ ∂F/∂y′] = ∂F/∂x reduces to zero when ∂F/∂x = 0.',
    },
    keywords: ['euler-lagrange', 'beltrami identity', 'fundamental lemma', 'partial derivative', '23.5'],
  },
  {
    id: 'cv-boundary-conditions',
    chapterId: 'calculus-of-variations',
    order: 6,
    sectionNumber: '23.6',
    title: 'Boundary conditions',
    shortDescription:
      'When an endpoint is free rather than clamped, the boundary term [∂F/∂y′ · η] must vanish, yielding natural or transversality conditions.',
    conceptIntro:
      'Integration by parts leaves behind a surface evaluation term $\\left[(\\partial F/\\partial y\')\\eta(x)\\right]_{x_1}^{x_2}$. If $y(x_2)$ is clamped (Dirichlet), $\\eta(x_2) = 0$ eliminates the term automatically. If an endpoint can slide freely along a target wall or curve, $\\eta(x_2)$ is arbitrary and the functional’s boundary derivative must supply the missing constraint.',
    physicalInterpretation:
      'For the shortest curve from a fixed pin to a vertical wall, the free endpoint slides until the rope meets the wall at $90^\\circ$ ($y\'(x_2) = 0$). For a loaded beam with an unclamped free tip, zero bending moment $y\'\'(L) = 0$ emerges automatically as a natural boundary condition.',
    mathematicalFormulation: {
      summary:
        'Stationarity on free or sliding endpoints appends boundary orthogonality equations alongside the interior Euler-Lagrange ODE.',
      equations: [
        {
          label: 'Natural Free-Endpoint Condition',
          latex: '\\left.\\frac{\\partial F}{\\partial y\'}\\right|_{x = x_2} = 0 \\quad (\\text{when } y(x_2) \\text{ is unconstrained})',
          context: 'Arises because η(x₂) can take any sign and value when y(x₂) is free.',
        },
        {
          label: 'Transversality Condition Along Target Curve ψ(x)',
          latex: '\\left[F + (\\psi\' - y\')\\frac{\\partial F}{\\partial y\'}\\right]_{x = x_2} = 0',
          context: 'Generalizes orthogonality when the right endpoint glides along y = ψ(x).',
        },
      ],
    },
    visualExplanation: {
      description:
        'Compare fixed Dirichlet endpoints where variations vanish at the pins against a sliding endpoint on a line where stationarity enforces orthogonal intersection.',
      diagram: {
        kind: 'cv-boundary-conditions',
        caption: 'Dirichlet pins lock η = 0, whereas free boundaries impose the natural condition ∂F/∂y′ = 0.',
      },
    },
    workedExample: {
      title: 'Shortest Distance from Origin to a Slanted Wall',
      problem:
        'Find where the shortest path from $(0, 0)$ meets the slanted target line $\\psi(x) = x - 4$ using the transversality condition for $F = \\sqrt{1 + y\'^2}$.',
      given: ['(x_1, y_1) = (0, 0)', '\\psi(x) = x - 4', '\\psi\' = 1'],
      steps: [
        {
          explanation: 'Evaluate transversality for $F = \\sqrt{1 + y\'^2}$ and $\\partial F/\\partial y\' = y\'/\\sqrt{1 + y\'^2}$:',
          math: '\\sqrt{1 + y\'^2} + (\\psi\' - y\')\\frac{y\'}{\\sqrt{1 + y\'^2}} = 0 \\implies 1 + \\psi\' y\' = 0',
        },
        {
          explanation: 'With $\\psi\' = 1$, orthogonality gives $y\' = -1$, so $y = -x$ intersects $y = x - 4$ at $(2, -2)$.',
          math: 'L_{\\min} = \\sqrt{2^2 + (-2)^2} = 2\\sqrt{2} \\approx 2.828\\text{ m}',
        },
      ],
      answer: 'Transversality forces perpendicular entry ($y\'\\psi\' = -1$) at $(2, -2)$ with shortest distance $2\\sqrt{2}\\text{ m}$.',
    },
    simulationId: 'cv-mechanical-applications',
    checkYourUnderstanding: {
      prompt: 'For $J[y] = \\int_0^L \\sqrt{1 + y\'^2}\\,dx$ with fixed left end $y(0) = 2$ and free right end on the vertical line $x = L$, what natural boundary condition holds at $x = L$?',
      options: ['y′(L) = 0 (horizontal, perpendicular to wall)', 'y(L) = 0', 'y′(L) = 1', 'y″(L) = L'],
      correctIndex: 0,
      explanation: 'Setting ∂F/∂y′ = y′ / √(1 + y′²) = 0 at x = L forces slope y′(L) = 0.',
    },
    keywords: ['boundary conditions', 'natural boundary condition', 'transversality', 'dirichlet', '23.6'],
  },
  {
    id: 'cv-variational-constraints',
    chapterId: 'calculus-of-variations',
    order: 7,
    sectionNumber: '23.7',
    title: 'Variational problems with constraints',
    shortDescription:
      'Physical constraints restrict admissible curves—either point-by-point via algebraic relations or globally through fixed integrals.',
    conceptIntro:
      'Real systems rarely enjoy complete geometric freedom. Particles stay glued to tracks, cables carry fixed finite length, and fluids conserve enclosed volume. Constraints reduce the family of allowed trial variations $\\eta(x)$ so that neighboring paths also obey the physical side conditions.',
    physicalInterpretation:
      'A bead sliding on a sphere satisfies a local pointwise constraint $x^2 + y^2 + z^2 = R^2$ at every instant $t$. By contrast, a hanging suspension cable of fixed length $L$ satisfies an integral constraint across the entire span, trading local steepness in one region for slack elsewhere.',
    mathematicalFormulation: {
      summary:
        'Variational side conditions divide cleanly into pointwise (holonomic/differential) constraints and global integral constraints.',
      equations: [
        {
          label: 'Pointwise Algebraic / Holonomic Constraint',
          latex: 'g\\bigl(x, y_1(x), y_2(x)\\bigr) = 0 \\quad \\forall x \\in [x_1, x_2]',
          context: 'Holds identically at every point along the trajectory, such as geodesics constrained to a curved surface.',
        },
        {
          label: 'Global Integral Constraint',
          latex: 'K[y] = \\int_{x_1}^{x_2} G(x, y, y\')\\,dx = C = \\text{const}',
          context: 'Fixes a global invariant like total arc length, enclosed area, or normalization ∫|ψ|²dx = 1.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Unconstrained variations explore the entire plane, while constrained variations restrict candidate trajectories to curves meeting fixed length or surface rules.',
      diagram: {
        kind: 'cv-variational-constraints',
        caption: 'Constrained variations must preserve either pointwise rules or global integrals.',
      },
    },
    workedExample: {
      title: 'Distinguishing Surface Geodesics from Constant-Length Chains',
      problem:
        'Classify each side condition as pointwise algebraic or global integral: (a) an ant walks on a cylinder $x^2 + y^2 = R^2$ along shortest path; (b) a hanging rope of fixed length $L = 8\\text{ m}$ minimizes potential energy.',
      given: ['Surface: x^2 + y^2 - R^2 = 0', 'Cable: \\int \\sqrt{1 + y\'^2}\\,dx = 8\\text{ m}'],
      steps: [
        {
          explanation: 'Case (a) restricts coordinates at every single instant/point without integrating over the span.',
          math: 'g(x, y) = x^2 + y^2 - R^2 = 0 \\quad (\\text{Pointwise holonomic})',
        },
        {
          explanation: 'Case (b) sums differential lengths $ds$ over the full interval to fix total rope length.',
          math: '\\int_a^b \\sqrt{1 + y\'^2}\\,dx = 8\\text{ m} \\quad (\\text{Global integral})',
        },
      ],
      answer: '(a) Pointwise holonomic constraint; (b) Global integral (isoperimetric) constraint.',
    },
    simulationId: 'cv-constraints-isoperimetric',
    checkYourUnderstanding: {
      prompt: 'Why cannot arbitrary independent variations $\\eta(x)$ be plugged straight into $\\delta J = 0$ when an integral constraint $\\int G\\,dx = C$ is active?',
      options: [
        'A single-bump variation η(x) generally violates the fixed integral constraint K[y] = C',
        'Integrals of G always vanish at extremals',
        'Integration by parts fails whenever constraints exist',
        'Euler-Lagrange equations only apply to linear functionals',
      ],
      correctIndex: 0,
      explanation: 'Any admissible perturbation must preserve K[y + δε] = C, coupling variations at different points x.',
    },
    keywords: ['constraints', 'holonomic', 'integral constraint', 'geodesic', '23.7'],
  },
  {
    id: 'cv-lagrange-multipliers',
    chapterId: 'calculus-of-variations',
    order: 8,
    sectionNumber: '23.8',
    title: 'Lagrange multipliers',
    shortDescription:
      'Introducing a constant or function multiplier λ merges constrained extremization into an unconstrained augmented functional J* = J + λK.',
    conceptIntro:
      'To reconcile $\\delta J = 0$ with $\\delta K = 0$, Joseph-Louis Lagrange introduced an auxiliary multiplier $\\lambda$. Two-parameter variations $y + \\varepsilon_1\\eta_1 + \\varepsilon_2\\eta_2$ prove that at a constrained extremum, the variational derivatives of $J$ and $K$ must be proportional everywhere.',
    physicalInterpretation:
      'Physically, a Lagrange multiplier measures the exact generalized constraint force or shadow price needed to uphold the rule. In a hanging cable, $\\lambda$ scales horizontal tension $H$; for a particle on a surface, $\\lambda(t)\\nabla g$ equals the physical normal reaction force keeping the particle on the track.',
    mathematicalFormulation: {
      summary:
        'Augmenting the integrand $F^* = F + \\lambda G$ restores independent variations across all functions.',
      equations: [
        {
          label: 'Augmented Functional (Integral Constraint)',
          latex: 'J^*[y] = \\int_{x_1}^{x_2} \\bigl[F(x, y, y\') + \\lambda G(x, y, y\')\\bigr]\\,dx',
          context: 'Constant multiplier λ balances the side constraint ∫G dx = C.',
        },
        {
          label: 'Augmented Euler-Lagrange Equation',
          latex: '\\frac{\\partial (F + \\lambda G)}{\\partial y} - \\frac{d}{dx}\\left(\\frac{\\partial (F + \\lambda G)}{\\partial y\'}\\right) = 0',
          context: 'Solved together with the original constraint equation to fix integration constants and λ.',
        },
      ],
    },
    visualExplanation: {
      description:
        'At the optimal curve on a constraint manifold, contours of the objective functional touch the constraint surface tangentially so their variational gradients align ($\\delta J + \\lambda\\delta K = 0$).',
      diagram: {
        kind: 'cv-lagrange-multipliers',
        caption: 'Constrained stationarity forces variational gradients δJ and δK to be colinear.',
      },
    },
    workedExample: {
      title: 'Deriving the Hanging Catenary with a Lagrange Multiplier',
      problem:
        'Minimize gravitational potential energy $U[y] = \\rho g\\int_{-b/2}^{b/2} y\\sqrt{1 + y\'^2}\\,dx$ of a uniform rope of fixed length $L = \\int_{-b/2}^{b/2} \\sqrt{1 + y\'^2}\\,dx$.',
      given: ['F = \\rho g y\\sqrt{1 + y\'^2}', 'G = \\sqrt{1 + y\'^2}'],
      steps: [
        {
          explanation: 'Form the augmented integrand $F^* = (\\rho g y + \\lambda)\\sqrt{1 + y\'^2} = \\rho g(y + y_0)\\sqrt{1 + y\'^2}$ where $y_0 = \\lambda/(\\rho g)$.',
          math: '\\text{Since } \\partial F^*/\\partial x = 0, \\quad F^* - y\'\\frac{\\partial F^*}{\\partial y\'} = \\rho g a = \\text{const}',
        },
        {
          explanation: 'Simplifying $\\rho g(y + y_0)/\\sqrt{1 + y\'^2} = \\rho g a$ yields the hyperbolic cosine ODE.',
          math: '\\frac{dy}{dx} = \\sqrt{\\left(\\frac{y + y_0}{a}\\right)^2 - 1} \\implies y(x) = a\\cosh\\!\\left(\\frac{x}{a}\\right) - y_0',
        },
      ],
      answer: 'The constrained minimum energy curve is the catenary $y(x) = a\\cosh(x/a) - y_0$.',
    },
    simulationId: 'cv-constraints-isoperimetric',
    checkYourUnderstanding: {
      prompt: 'When an integral constraint $K[y] = \\int_{x_1}^{x_2} G(x, y, y\')\\,dx = C$ is enforced via $F^* = F + \\lambda G$, what type of object is the Lagrange multiplier $\\lambda$?',
      options: [
        'A single constant scalar across the entire interval [x₁, x₂]',
        'A discontinuous step function switching sign at the midpoint',
        'A zero vector orthogonal to the x-axis',
        'Always equal to y′(x₂) − y′(x₁)',
      ],
      correctIndex: 0,
      explanation: 'Global integral constraints carry a single constant multiplier λ, whereas pointwise algebraic constraints g(x, y) = 0 require a function multiplier λ(x).',
    },
    keywords: ['lagrange multipliers', 'catenary', 'augmented lagrangian', 'constraint force', '23.8'],
  },
  {
    id: 'cv-isoperimetric-problems',
    chapterId: 'calculus-of-variations',
    order: 9,
    sectionNumber: '23.9',
    title: 'Isoperimetric problems',
    shortDescription:
      'Isoperimetric problems extremize geometric or physical integrals under fixed total arc length—solving Queen Dido’s maximum-area riddle with circular arcs.',
    conceptIntro:
      'Named after ancient Greek investigations into shapes of equal perimeter (“iso-perimeter”), these problems maximize an enclosed area or functional while holding boundary arc length fixed. They stand among the oldest and purest triumphs of variational calculus.',
    physicalInterpretation:
      'A flexible fence of length $L$ enclosing land against a straight coastline achieves maximum area only when shaped into a circular arc (a full semicircle if free to pick the span). Similarly, liquid droplets in zero gravity form spheres to enclose fixed volume with minimal surface area.',
    mathematicalFormulation: {
      summary:
        'Using augmented integrand $F^* = y + \\lambda\\sqrt{1 + y\'^2}$, Beltrami’s identity produces constant curvature everywhere along the boundary.',
      equations: [
        {
          label: 'Dido Area Objective & Perimeter Constraint',
          latex: 'A[y] = \\int_{-b/2}^{b/2} y\\,dx, \\quad L[y] = \\int_{-b/2}^{b/2} \\sqrt{1 + y\'^2}\\,dx = L_0',
          context: 'Anchored along straight coastline y = 0 of span b ≤ L₀.',
        },
        {
          label: 'Circular Arc Extremal & Semicircle Limit',
          latex: '(x - x_0)^2 + (y - y_0)^2 = R^2, \\quad R = |\\lambda|, \\quad A_{\\text{semi}} = \\frac{L_0^2}{2\\pi}',
          context: 'Curvature κ = 1/R stays uniform; semicircle achieves global upper bound A_semi.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Among all fences of fixed length $L_0$ joining two coastline pegs, the circular arc bows smoothly to enclose strictly more area than triangles or parabolas.',
      diagram: {
        kind: 'cv-isoperimetric-problems',
        caption: 'Circular arc maximizes enclosed area for a given coastline span and fence length.',
      },
    },
    workedExample: {
      title: 'Maximum Area Enclosed by a Coastline Fence (Dido’s Theorem)',
      problem:
        'A surveyor has $L_0 = 100\\text{ m}$ of fencing to enclose a pasture bounded on one side by a straight riverbank. Find the optimal radius $R$ and maximum enclosed area $A_{\\max}$.',
      given: ['L_0 = 100\\text{ m}'],
      steps: [
        {
          explanation: 'With free span width along the straight riverbank, the optimal circular arc is a semicircle of arc length $L_0 = \\pi R$.',
          math: 'R = \\frac{L_0}{\\pi} = \\frac{100}{\\pi} \\approx 31.83\\text{ m}',
        },
        {
          explanation: 'Compute the area of the semicircle $A_{\\max} = \\frac{1}{2}\\pi R^2 = L_0^2 / (2\\pi)$.',
          math: 'A_{\\max} = \\frac{100^2}{2\\pi} \\approx 1591.5\\text{ m}^2',
        },
      ],
      answer: 'A semicircular fence of radius $31.83\\text{ m}$ encloses a maximum area of $1591.5\\text{ m}^2$.',
    },
    simulationId: 'cv-constraints-isoperimetric',
    checkYourUnderstanding: {
      prompt: 'For fixed length $L_0$ anchored at both ends on a straight shoreline (with span width free to adjust), which shape encloses maximum area?',
      options: ['A semicircle', 'An equilateral triangle', 'A square open on one side', 'A parabolic arch'],
      correctIndex: 0,
      explanation: 'A semicircle has constant curvature everywhere and intersects the straight boundary at 90° (transversality), yielding A = L₀² / (2π).',
    },
    keywords: ['isoperimetric', 'dido problem', 'maximum area', 'semicircle', '23.9'],
  },
  {
    id: 'cv-mechanical-applications',
    chapterId: 'calculus-of-variations',
    order: 10,
    sectionNumber: '23.10',
    title: 'Applications to mechanical systems',
    shortDescription:
      'Generalized coordinates q_i eliminate hidden constraint forces and yield equations of motion directly from the scalar Lagrangian L = T − U.',
    conceptIntro:
      'In multi-body mechanics—pendulums on moving carts, beads sliding on rotating hoops, coupled pulleys, and elastic continua—vector Newton diagrams require tracking awkward internal tensions and normal forces. Variational mechanics replaces forces with two scalar energies $T$ and $U$ expressed directly in unconstrained generalized coordinates $q_i$.',
    physicalInterpretation:
      'Consider a bead sliding frictionlessly along a vertical circular hoop spun at angular speed $\\omega$. Applying Euler-Lagrange to the single angle $\\theta(t)$ automatically captures gravity, centrifugal stiffening, and pitchfork symmetry breaking above $\\omega_c = \\sqrt{g/R}$, without ever drawing a normal force.',
    mathematicalFormulation: {
      summary:
        'Multi-coordinate Euler-Lagrange equations treat Cartesian, polar, and angular generalized coordinates uniformly.',
      equations: [
        {
          label: 'Generalized Euler-Lagrange Equations',
          latex: '\\frac{d}{dt}\\left(\\frac{\\partial L}{\\partial \\dot{q}_i}\\right) - \\frac{\\partial L}{\\partial q_i} = 0, \\quad i = 1, \\dots, n',
          context: 'Invariance under arbitrary coordinate transformations makes mechanics geometric.',
        },
        {
          label: 'Bead on Rotating Vertical Hoop',
          latex: 'L = \\frac{1}{2}mR^2\\bigl(\\dot{\\theta}^2 + \\omega^2\\sin^2\\theta\\bigr) + mgR\\cos\\theta \\implies \\cos\\theta_0 = \\frac{g}{\\omega^2 R}',
          context: 'Stable off-bottom equilibria bifurcate symmetrically once ω > √(g/R).',
        },
      ],
    },
    visualExplanation: {
      description:
        'A bead at polar angle $\\theta$ on a spinning hoop moves inside an effective potential $U_{\\text{eff}}(\\theta)$ whose minimum bifurcates away from $\\theta = 0$ above $\\omega_c$.',
      diagram: {
        kind: 'cv-mechanical-applications',
        caption: 'Lagrangian L(θ, θ̇) captures the rotating-hoop bifurcation without normal forces.',
      },
    },
    workedExample: {
      title: 'Critical Bifurcation and Equilibrium Angle on a Spinning Hoop',
      problem:
        'A bead slides on a smooth vertical hoop of radius $R = 0.50\\text{ m}$ ($g = 9.81\\text{ m/s}^2$). Find the critical angular speed $\\omega_c$ where $\\theta = 0$ destabilizes, and compute the equilibrium tilt $\\theta_0$ at $\\omega = 6.26\\text{ rad/s}$.',
      given: ['R = 0.50\\text{ m}', 'g = 9.81\\text{ m/s}^2', '\\omega = 6.26\\text{ rad/s}'],
      steps: [
        {
          explanation: 'Compute the threshold speed $\\omega_c = \\sqrt{g/R}$ where $U_{\\text{eff}}\'\'(0) = 0$.',
          math: '\\omega_c = \\sqrt{\\frac{9.81}{0.50}} \\approx 4.429\\text{ rad/s}',
        },
        {
          explanation: 'Since $\\omega = 6.26 > \\omega_c$, solve $\\cos\\theta_0 = g / (\\omega^2 R)$.',
          math: '\\cos\\theta_0 = \\frac{9.81}{6.26^2 \\times 0.50} \\approx 0.5007 \\implies \\theta_0 \\approx 60.0^\\circ',
        },
      ],
      answer: 'The bottom point destabilizes above $4.429\\text{ rad/s}$; at $6.26\\text{ rad/s}$, the bead stabilizes at $\\theta_0 \\approx 60.0^\\circ$.',
    },
    simulationId: 'cv-mechanical-applications',
    checkYourUnderstanding: {
      prompt: 'For a bead on a vertical hoop of radius $R$ spinning at angular speed $\\omega < \\sqrt{g/R}$, where does the stable equilibrium sit?',
      options: [
        'At the very bottom θ₀ = 0',
        'At the horizontal equator θ₀ = 90°',
        'At cos θ₀ = g / (ω²R) ≠ 1',
        'Unstable everywhere with no equilibrium',
      ],
      correctIndex: 0,
      explanation: 'Below the critical speed ω_c = √(g/R), gravitational restoring torque outweighs centrifugal destabilization, keeping θ = 0 a single stable minimum.',
    },
    keywords: ['generalized coordinates', 'lagrangian mechanics', 'rotating hoop', 'bifurcation', '23.10'],
  },
];
