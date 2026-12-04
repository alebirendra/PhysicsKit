import type { TopicItem } from '../../../../types/physics';

export const SYMMETRY_CONSERVATION_TOPICS: TopicItem[] = [
  {
    id: 'sc-symmetry-systems',
    chapterId: 'symmetry-conservation',
    order: 1,
    sectionNumber: '25.1',
    title: 'Symmetry in physical systems',
    shortDescription:
      'A transformation of coordinates and/or time that preserves the form of the equations of motion, typically by leaving the Lagrangian invariant up to a total time derivative.',
    conceptIntro:
      'Symmetry is far more than geometric beauty—it is the organizing backbone of modern physics. In analytical mechanics, a physical system possesses a symmetry when transforming its coordinates and time parameter maps every dynamically allowed trajectory onto another valid trajectory obeying the same Euler–Lagrange equations.',
    physicalInterpretation:
      'If you build an isolated spring–mass oscillator in New York and an identical copy in Tokyo, or run the experiment today versus next Tuesday, the physical laws governing both setups are indistinguishable. That invariance under shifting place or clock zero is a symmetry of space and time.',
    mathematicalFormulation: {
      summary:
        'Under a transformation $q_i \\to q_i\'(q, t)$, $t \\to t\'(q, t)$, the equations of motion remain identical whenever the action $S = \\int L\\,dt$ changes at most by endpoint terms.',
      equations: [
        {
          label: 'Lagrangian Quasi-Invariance Condition',
          latex: 'L(q\', \\dot{q}\', t\')\\,\\frac{dt\'}{dt} = L(q, \\dot{q}, t) + \\frac{d\\Lambda(q, t)}{dt}',
          context: 'Adding a total time derivative dΛ/dt shifts the action only at fixed boundary endpoints and preserves Euler–Lagrange equations.',
        },
        {
          label: 'Action Invariance Criterion',
          latex: '\\delta S = \\int_{t_1}^{t_2} \\delta(L\\,dt) = \\bigl[\\delta\\Lambda\\bigr]_{t_1}^{t_2}',
          context: 'Stationary paths δS = 0 automatically map to stationary paths δS′ = 0.',
        },
      ],
    },
    visualExplanation: {
      description:
        'A symmetry map $T$ carries the original trajectory and Lagrangian $L$ into an equivalent configuration whose dynamics remain unchanged.',
      diagram: {
        kind: 'sc-symmetry-systems',
        caption: 'Symmetry transformations preserve the equations of motion even when L changes by a total derivative.',
      },
    },
    workedExample: {
      title: 'Checking Discrete vs. Continuous Symmetry of a Double Well',
      problem:
        'A particle of mass $m = 1\\text{ kg}$ moves in the 1D potential $U(x) = \\frac{1}{4}(x^2 - 4)^2$. Identify its spatial symmetry and test whether shifting $x \\to x + a$ ($a \\neq 0$) is also a symmetry.',
      given: ['L = \\frac{1}{2}m\\dot{x}^2 - \\frac{1}{4}(x^2 - 4)^2'],
      steps: [
        {
          explanation: 'Test spatial reflection $x \\to -x$: kinetic energy $(-\\dot{x})^2 = \\dot{x}^2$ and potential $((-x)^2 - 4)^2 = (x^2 - 4)^2$ are unchanged.',
          math: 'L(-x, -\\dot{x}) = L(x, \\dot{x}) \\quad \\text{(discrete parity symmetry)}',
        },
        {
          explanation: 'Test continuous shift $x \\to x + a$: $U(x + a) \\neq U(x)$ for $a \\neq 0$, so translation symmetry is broken.',
          math: '\\delta L = -x(x^2 - 4)\\delta a \\neq \\frac{dF}{dt}',
        },
      ],
      answer: 'The double well has discrete reflection symmetry $x \\to -x$, but not continuous translation symmetry.',
    },
    simulationId: 'sc-continuous-noether',
    checkYourUnderstanding: {
      prompt: 'When does a coordinate transformation qualify as a dynamical symmetry of a Lagrangian system?',
      options: [
        'Whenever L transforms into L plus at most a total time derivative dΛ/dt',
        'Only when every velocity becomes zero',
        'Only when potential energy U = 0 everywhere',
        'Whenever energy doubles under the transformation',
      ],
      correctIndex: 0,
      explanation: 'Adding a total time derivative dΛ/dt leaves the Euler–Lagrange equations strictly unchanged.',
    },
    keywords: ['symmetry', 'invariance', 'quasi-invariance', '25.1'],
  },
  {
    id: 'sc-continuous-transforms',
    chapterId: 'symmetry-conservation',
    order: 2,
    sectionNumber: '25.2',
    title: 'Continuous transformations',
    shortDescription:
      'Smooth one-parameter families of transformations q\'(ε), t\'(ε) parameterized by a continuous real number ε whose infinitesimal limit defines symmetry generators.',
    conceptIntro:
      'Unlike discrete flips such as mirror reflection ($x \\to -x$), continuous transformations depend smoothly on a real parameter $\\epsilon$ (for example, shifting by any distance $\\epsilon$ or rotating by any angle $\\epsilon$), with $\\epsilon = 0$ reproducing the identity map.',
    physicalInterpretation:
      'Expanding around $\\epsilon = 0$ isolates the infinitesimal generator $\\xi_i(q, t)$ and $\\tau(q, t)$. Because any finite continuous shift can be built by composing tiny steps $\\epsilon \\to 0$, checking first-order invariance in $\\epsilon$ suffices to prove exact symmetry.',
    mathematicalFormulation: {
      summary:
        'To first order in small parameter $\\epsilon$, any continuous transformation is characterized by its coordinate and time generators $(\\xi_i, \\tau)$.',
      equations: [
        {
          label: 'Infinitesimal Transformation',
          latex: 'q_i\'(t\') = q_i(t) + \\epsilon\\,\\xi_i(q, t) + \\mathcal{O}(\\epsilon^2), \\qquad t\' = t + \\epsilon\\,\\tau(q, t)',
          context: 'Setting ε = 0 recovers the original coordinates and clock time.',
        },
        {
          label: 'Fixed-Time Variation δqᵢ vs. Total Δqᵢ',
          latex: '\\delta q_i(t) \\equiv q_i\'(t) - q_i(t) = \\epsilon(\\xi_i - \\dot{q}_i\\tau)',
          context: 'Separates spatial generator ξᵢ from time-shift contribution −q̇ᵢ τ at fixed coordinate time t.',
        },
      ],
    },
    visualExplanation: {
      description:
        'A smooth 1-parameter family shifts the path $q(t)$ continuously into $q\'(t; \\epsilon)$ via infinitesimal displacement vectors $\\delta q_i$.',
      diagram: {
        kind: 'sc-continuous-transforms',
        caption: 'Continuous Lie families are governed by their first-order infinitesimal generators ξᵢ and τ.',
      },
    },
    workedExample: {
      title: 'Finding the Infinitesimal Generator of Planar Rotation',
      problem:
        'A particle at $(x, y)$ undergoes a counterclockwise rotation by continuous angle $\\epsilon$: $x\' = x\\cos\\epsilon - y\\sin\\epsilon$, $y\' = x\\sin\\epsilon + y\\cos\\epsilon$. Find the generators $(\\xi_x, \\xi_y)$ and $\\tau$.',
      given: ['x\' = x\\cos\\epsilon - y\\sin\\epsilon', 'y\' = x\\sin\\epsilon + y\\cos\\epsilon', 't\' = t'],
      steps: [
        {
          explanation: 'Expand $\\cos\\epsilon = 1 + \\mathcal{O}(\\epsilon^2)$ and $\\sin\\epsilon = \\epsilon + \\mathcal{O}(\\epsilon^2)$ for small $\\epsilon$.',
          math: 'x\' \\approx x - \\epsilon y, \\qquad y\' \\approx y + \\epsilon x',
        },
        {
          explanation: 'Read off the coefficients of $\\epsilon$.',
          math: '\\xi_x = -y, \\qquad \\xi_y = x, \\qquad \\tau = 0',
        },
      ],
      answer: 'The rotational generator is $(\\xi_x, \\xi_y, \\tau) = (-y, x, 0)$, which equals $\\hat{\\mathbf{k}} \\times \\mathbf{r}$.',
    },
    simulationId: 'sc-continuous-noether',
    checkYourUnderstanding: {
      prompt: 'Why are continuous symmetries—and not discrete symmetries like mirror reflection—the ones that yield Noether’s differential conservation laws?',
      options: [
        'Differentiability with respect to parameter ε allows taking first-order variations δS/δε = 0',
        'Discrete reflections change mass into negative mass',
        'Continuous symmetries only exist in 1D systems',
        'Discrete transformations cannot preserve kinetic energy',
      ],
      correctIndex: 0,
      explanation: 'Noether’s theorem differentiates the action with respect to a continuous parameter ε at ε = 0.',
    },
    keywords: ['continuous transformations', 'infinitesimal generator', 'Lie group', '25.2'],
  },
  {
    id: 'sc-time-translation',
    chapterId: 'symmetry-conservation',
    order: 3,
    sectionNumber: '25.3',
    title: 'Time-translation symmetry',
    shortDescription:
      'Homogeneity of time: shifting the clock origin t → t + ε leaves the Lagrangian of an autonomous closed system completely unchanged (∂L/∂t = 0).',
    conceptIntro:
      'Time is said to be homogeneous when nature’s dynamical rules do not depend on the absolute reading of a clock. Shifting every event later by a constant duration $\\epsilon$ ($t \\to t + \\epsilon$) leaves an autonomous Lagrangian $L(q, \\dot{q})$ strictly invariant.',
    physicalInterpretation:
      'If a pendulum hangs from a rigid ceiling in steady gravity, dropping it at 1:00 PM vs. 1:05 PM produces the exact same swing curve shifted by 5 minutes. Conversely, if someone shakes the ceiling height $y_0(t)$ or turns a magnetic field $B(t)$ up and down over time, time-translation symmetry is explicitly broken.',
    mathematicalFormulation: {
      summary:
        'A system is time-translation invariant if and only if $L$ has zero explicit time dependence.',
      equations: [
        {
          label: 'Time-Translation Generator & Variation',
          latex: '\\tau = 1, \\quad \\xi_i = 0 \\quad\\Longrightarrow\\quad \\delta q_i = -\\epsilon\\dot{q}_i',
          context: 'Shifting t\' = t + ε while keeping physical configuration q\'(t\') = q(t) yields δqᵢ = −ε q̇ᵢ at fixed t.',
        },
        {
          label: 'Homogeneity Condition',
          latex: '\\frac{\\partial L}{\\partial t} = 0 \\quad\\Longleftrightarrow\\quad \\delta L = -\\epsilon\\frac{dL}{dt} + \\epsilon\\frac{\\partial L}{\\partial t} = \\frac{d}{dt}(-\\epsilon L)',
          context: 'When ∂L/∂t = 0, shifting time changes L purely by a total time derivative d(−εL)/dt.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Shifting the curve $q(t)$ sideways by $\\epsilon$ yields another valid solution whenever $\\partial L / \\partial t = 0$.',
      diagram: {
        kind: 'sc-time-translation',
        caption: 'Homogeneity of time means identical initial conditions launched at t + ε trace identical trajectories.',
      },
    },
    workedExample: {
      title: 'Testing Time-Translation Symmetry in Two Systems',
      problem:
        'Compare System A: $L_A = \\frac{1}{2}m\\dot{x}^2 - \\frac{1}{2}k_0 x^2$ and System B: $L_B = \\frac{1}{2}m\\dot{x}^2 - \\frac{1}{2}k_0(1 + \\alpha\\sin\\Omega t)x^2$ ($\\alpha > 0$). Which exhibits time-translation symmetry?',
      given: ['L_A(x, \\dot{x})', 'L_B(x, \\dot{x}, t)'],
      steps: [
        {
          explanation: 'Compute $\\partial L/\\partial t$ for both Lagrangians holding $x, \\dot{x}$ fixed.',
          math: '\\frac{\\partial L_A}{\\partial t} = 0, \\qquad \\frac{\\partial L_B}{\\partial t} = -\\frac{1}{2}k_0 \\alpha \\Omega\\cos(\\Omega t)\\,x^2 \\neq 0',
        },
        {
          explanation: 'Only System A satisfies $\\partial L/\\partial t = 0$.',
          math: '\\text{System A is autonomous; System B explicitly breaks time-translation symmetry.}',
        },
      ],
      answer: 'System A possesses time-translation symmetry, whereas System B does not because the external modulator pumps or extracts energy.',
    },
    simulationId: 'sc-spacetime-conservations',
    checkYourUnderstanding: {
      prompt: 'For a bead sliding on a rigid wire hoop rotating at constant angular speed $\\omega_0$, does the Lagrangian $L(\\theta, \\dot{\\theta})$ possess time-translation symmetry?',
      options: [
        'Yes, because constant ω₀ introduces no explicit time t into L(θ, θ̇)',
        'No, because the bead moves in 3D space',
        'No, because centrifugal potential depends on cos²θ',
        'Only if ω₀ = 0',
      ],
      correctIndex: 0,
      explanation: 'With constant ω₀, L = ½mR²(θ̇² + ω₀² sin²θ) + mgR cos θ has ∂L/∂t = 0, so time-translation symmetry holds (conserving Jacobi energy h).',
    },
    keywords: ['time translation', 'homogeneity of time', 'autonomous Lagrangian', '25.3'],
  },
  {
    id: 'sc-space-translation',
    chapterId: 'symmetry-conservation',
    order: 4,
    sectionNumber: '25.4',
    title: 'Space-translation symmetry',
    shortDescription:
      'Homogeneity of space: uniformly shifting every particle in a closed system by the same displacement ε n̂ leaves kinetic energy and mutual separation potentials unchanged.',
    conceptIntro:
      'Empty space is homogeneous: no point in the universe is physically privileged over another. If a closed system of $N$ particles interacts solely through mutual separation vectors $\\mathbf{r}_a - \\mathbf{r}_b$, shifting every particle identically along unit direction $\\hat{\\mathbf{n}}$ leaves its Lagrangian completely invariant.',
    physicalInterpretation:
      'Internal springs, gravity between two stars, or electrostatic forces between two ions depend only on $|\\mathbf{r}_1 - \\mathbf{r}_2|$. Adding an external wall, gravity field $m g z$, or origin-pinned spring $\\frac{1}{2}k x^2$ breaks homogeneity along the direction of that external gradient.',
    mathematicalFormulation: {
      summary:
        'Uniform spatial shift $\\delta\\mathbf{r}_a = \\epsilon\\hat{\\mathbf{n}}$ cancels inside all inter-particle separation vectors while altering velocities by zero.',
      equations: [
        {
          label: 'Uniform Translation Generator',
          latex: '\\delta\\mathbf{r}_a = \\epsilon\\hat{\\mathbf{n}}, \\qquad \\delta\\dot{\\mathbf{r}}_a = \\mathbf{0}, \\qquad a = 1, \\dots, N',
          context: 'All N particles shift together by the identical constant vector ε n̂.',
        },
        {
          label: 'Space-Translation Invariance Condition',
          latex: '\\delta L = \\epsilon\\,\\hat{\\mathbf{n}}\\cdot\\sum_{a=1}^{N}\\frac{\\partial L}{\\partial\\mathbf{r}_a} = -\\epsilon\\,\\hat{\\mathbf{n}}\\cdot\\sum_{a=1}^{N}\\nabla_a U = 0',
          context: 'Vanishes automatically when U depends only on relative positions r_a − r_b.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Shifting a two-particle pair uniformly by $+\\delta\\mathbf{r}$ keeps separation $|\\mathbf{r}_1\' - \\mathbf{r}_2\'| = |\\mathbf{r}_1 - \\mathbf{r}_2|$ unchanged.',
      diagram: {
        kind: 'sc-space-translation',
        caption: 'Homogeneous space guarantees identical internal interactions anywhere in space.',
      },
    },
    workedExample: {
      title: 'Directional Space-Translation Symmetry in a Uniform Gravitational Field',
      problem:
        'A two-particle system moves near Earth’s surface with Lagrangian $L = \\frac{1}{2}m_1|\\dot{\\mathbf{r}}_1|^2 + \\frac{1}{2}m_2|\\dot{\\mathbf{r}}_2|^2 - U_{\\text{int}}(|\\mathbf{r}_1 - \\mathbf{r}_2|) - m_1 g z_1 - m_2 g z_2$. Along which coordinate axes does space-translation symmetry hold?',
      given: ['\\mathbf{g} = -g\\hat{\\mathbf{k}}'],
      steps: [
        {
          explanation: 'Check horizontal shifts $\\delta x_1 = \\delta x_2 = \\epsilon$ and $\\delta y_1 = \\delta y_2 = \\epsilon$: both $|\\mathbf{r}_1 - \\mathbf{r}_2|$ and $z_1, z_2$ are untouched.',
          math: '\\sum_{a=1}^2 \\frac{\\partial L}{\\partial x_a} = 0, \\qquad \\sum_{a=1}^2 \\frac{\\partial L}{\\partial y_a} = 0',
        },
        {
          explanation: 'Check vertical shift $\\delta z_1 = \\delta z_2 = \\epsilon$: gravitational potential increases by $(m_1 + m_2)g\\epsilon$.',
          math: '\\sum_{a=1}^2 \\frac{\\partial L}{\\partial z_a} = -(m_1 + m_2)g \\neq 0',
        },
      ],
      answer: 'Space-translation symmetry holds along $x$ and $y$ (horizontal plane), while vertical $z$-translation symmetry is broken by Earth’s gravity.',
    },
    simulationId: 'sc-spacetime-conservations',
    checkYourUnderstanding: {
      prompt: 'Suppose two masses connected by a spring also sit inside an isotropic external harmonic trap $U_{\\text{ext}} = \\frac{1}{2}k_{\\text{ext}}(r_1^2 + r_2^2)$ centered at the origin. Does space-translation symmetry hold?',
      options: [
        'No—shifting both masses by δr changes their distances from the trap center at the origin',
        'Yes—because the spring depends only on |r₁ − r₂|',
        'Yes—because the trap is isotropic',
        'Only along the x-axis',
      ],
      correctIndex: 0,
      explanation: 'An external origin-centered trap singles out r = 0, breaking spatial homogeneity even though it preserves rotational symmetry around the origin.',
    },
    keywords: ['space translation', 'homogeneity', 'internal potential', '25.4'],
  },
  {
    id: 'sc-rotational-symmetry',
    chapterId: 'symmetry-conservation',
    order: 5,
    sectionNumber: '25.5',
    title: 'Rotational symmetry',
    shortDescription:
      'Isotropy of space: rotating every position and velocity vector identically around an axis n̂ preserves dot products, lengths, and central potentials.',
    conceptIntro:
      'Empty space is isotropic—it has no built-in compass needle or preferred orientation. Rotating an isolated system (both positions $\\mathbf{r}_a$ and velocities $\\dot{\\mathbf{r}}_a$) rigidly by angle $\\delta\\phi$ around unit axis $\\hat{\\mathbf{n}}$ preserves every distance and relative angle.',
    physicalInterpretation:
      'Even when space-translation symmetry is broken by a fixed central star or isotropic central trap $U(r)$ pinned at the origin $O$, rotational symmetry about $O$ remains completely intact. Only an anisotropic field (such as $k_x x^2 + k_y y^2$ with $k_x \\neq k_y$ or a preferred gravity vector $\\mathbf{g}$) breaks rotational symmetry around arbitrary axes.',
    mathematicalFormulation: {
      summary:
        'An infinitesimal rigid rotation by $\\delta\\boldsymbol{\\phi} = \\epsilon\\hat{\\mathbf{n}}$ turns both positions and velocities simultaneously.',
      equations: [
        {
          label: 'Infinitesimal Rotation Generator',
          latex: '\\delta\\mathbf{r}_a = \\epsilon(\\hat{\\mathbf{n}} \\times \\mathbf{r}_a), \\qquad \\delta\\dot{\\mathbf{r}}_a = \\epsilon(\\hat{\\mathbf{n}} \\times \\dot{\\mathbf{r}}_a)',
          context: 'Rotates each particle position and velocity rigidly around axis n̂.',
        },
        {
          label: 'Isotropy Invariance Identity',
          latex: '\\delta|\\dot{\\mathbf{r}}_a|^2 = 2\\dot{\\mathbf{r}}_a \\cdot (\\delta\\boldsymbol{\\phi}\\times\\dot{\\mathbf{r}}_a) = 0, \\qquad \\delta U(r_a, |\\mathbf{r}_a - \\mathbf{r}_b|) = 0',
          context: 'Scalar dot products and radial lengths are strictly invariant under SO(3) rotations.',
        },
      ],
    },
    visualExplanation: {
      description:
        'An infinitesimal rotation $\\delta\\mathbf{r} = \\delta\\boldsymbol{\\phi}\\times\\mathbf{r}$ moves particles tangentially along circles centered on $O$ without changing radial distance $r$.',
      diagram: {
        kind: 'sc-rotational-symmetry',
        caption: 'Isotropic potentials U(r) remain invariant under arbitrary rotations about the center O.',
      },
    },
    workedExample: {
      title: 'Axial vs. Full 3D Rotational Symmetry',
      problem:
        'Consider a charged bead moving in an axially symmetric magnetic mirror potential $U(\\rho, z) = \\frac{1}{2}k_\\rho(x^2 + y^2) + \\frac{1}{2}k_z z^2$ where $k_\\rho \\neq k_z$. Around which axis is rotational symmetry preserved?',
      given: ['\\rho^2 = x^2 + y^2', 'k_\\rho \\neq k_z'],
      steps: [
        {
          explanation: 'Check rotation about the $z$-axis ($\\hat{\\mathbf{n}} = \\hat{\\mathbf{k}}$): $\\delta x = -\\epsilon y$, $\\delta y = \\epsilon x$, $\\delta z = 0$.',
          math: '\\delta(x^2 + y^2) = 2x(-\\epsilon y) + 2y(\\epsilon x) = 0 \\quad\\Longrightarrow\\quad \\delta U = 0',
        },
        {
          explanation: 'Check rotation about the $x$-axis ($\\hat{\\mathbf{n}} = \\hat{\\mathbf{i}}$): $\\delta y = -\\epsilon z$, $\\delta z = \\epsilon y$, mixing $y^2$ and $z^2$ with unequal coefficients.',
          math: '\\delta U = \\epsilon(k_z - k_\\rho) y z \\neq 0',
        },
      ],
      answer: 'Full $SO(3)$ symmetry is broken, leaving only $SO(2)$ axial rotational symmetry about the $z$-axis.',
    },
    simulationId: 'sc-spacetime-conservations',
    checkYourUnderstanding: {
      prompt: 'If a particle moves in the anisotropic 2D harmonic oscillator $U(x, y) = \\frac{1}{2}k x^2 + \\frac{1}{2}(2k)y^2$, which continuous spacetime symmetries survive?',
      options: [
        'Time-translation symmetry only (not space translation or rotation)',
        'Both rotational and space-translation symmetry',
        'Rotational symmetry around the z-axis',
        'None—not even time translation',
      ],
      correctIndex: 0,
      explanation: 'U depends explicitly on x and y unequally, breaking translation and rotation, while ∂U/∂t = 0 preserves time-translation symmetry.',
    },
    keywords: ['rotational symmetry', 'isotropy', 'SO(3)', 'axial symmetry', '25.5'],
  },
  {
    id: 'sc-noethers-theorem',
    chapterId: 'symmetry-conservation',
    order: 6,
    sectionNumber: '25.6',
    title: "Noether's theorem",
    shortDescription:
      'Emmy Noether’s unifying theorem (1918): every differentiable continuous symmetry of the action corresponds to an exact conserved quantity Q along actual physical trajectories.',
    conceptIntro:
      'Until Emmy Noether’s landmark 1918 theorem, conservation laws appeared as separate empirical tricks. Noether’s theorem unifies them into one exact mathematical engine: whenever a continuous transformation changes $L\\,dt$ by at most a total derivative $d(\\epsilon F)$, substituting the Euler–Lagrange equations immediately produces a quantity $Q$ whose time derivative is identically zero.',
    physicalInterpretation:
      'Even when the Lagrangian is not strictly unchanged—for instance under a Galilean boost $x \\to x + \\epsilon t$ where $\\delta L = \\frac{d}{dt}(m x \\epsilon)$—Noether’s formula automatically includes the boundary function $F = m x$ to recover the exact conserved charge $Q = p t - m x$.',
    mathematicalFormulation: {
      summary:
        'Combining coordinate shift $\\xi_i$, time shift $\\tau$, and boundary gauge term $F$ gives the universal Noether invariant $Q$.',
      equations: [
        {
          label: "Noether's Master Identity",
          latex: '\\delta(L\\,dt) = \\epsilon\\,\\frac{dF}{dt}\\,dt \\quad\\Longrightarrow\\quad \\frac{dQ}{dt} = 0',
          context: 'Valid along any physical path satisfying Euler–Lagrange equations.',
        },
        {
          label: 'Conserved Noether Charge Q',
          latex: 'Q = \\sum_{i=1}^{f} p_i\\,\\xi_i - \\left(\\sum_{i=1}^{f} p_i\\dot{q}_i - L\\right)\\tau - F(q, t)',
          context: 'Master formula generating momentum (ξ=1, τ=0, F=0), energy (ξ=0, τ=1, F=0), angular momentum, and Galilean boost invariants.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Symmetry variation plus Euler–Lagrange equations cancels all interior terms, collapsing the entire identity to $dQ/dt = 0$.',
      diagram: {
        kind: 'sc-noethers-theorem',
        caption: 'Noether’s theorem translates continuous quasi-symmetries directly into exact constants of motion Q.',
      },
    },
    workedExample: {
      title: 'Deriving the Galilean Boost Conservation Law via Noether’s Theorem',
      problem:
        'For a free particle $L = \\frac{1}{2}m\\dot{x}^2$, apply an infinitesimal Galilean velocity boost $x\' = x + \\epsilon t$, $t\' = t$ ($\\xi = t$, $\\tau = 0$). Find $F(x)$ and the conserved Noether charge $Q$.',
      given: ['L = \\frac{1}{2}m\\dot{x}^2', '\\xi = t, \\; \\tau = 0'],
      steps: [
        {
          explanation: 'Compute $\\delta\\dot{x} = \\epsilon$ and expand $\\delta L$ to first order in $\\epsilon$.',
          math: '\\delta L = m\\dot{x}(\\epsilon) = \\epsilon\\,\\frac{d}{dt}(mx) \\quad\\Longrightarrow\\quad F(x) = mx',
        },
        {
          explanation: 'Substitute $p = m\\dot{x}$, $\\xi = t$, $\\tau = 0$, and $F = mx$ into $Q = p\\xi - h\\tau - F$.',
          math: 'Q = p t - m x = m(\\dot{x} t - x) = \\text{const}',
        },
      ],
      answer: 'The boost symmetry conserves $Q = p t - m x = -m x_0$, proving the center of mass moves at constant velocity $x = x_0 + (p/m)t$.',
    },
    simulationId: 'sc-continuous-noether',
    checkYourUnderstanding: {
      prompt: 'For the scaling transformation $q\' = e^\\epsilon q \\approx q + \\epsilon q$, $t\' = e^{2\\epsilon}t \\approx t + 2\\epsilon t$ of a free particle $L = \\frac{1}{2}m\\dot{q}^2$ ($F = 0$), what is the conserved Noether charge $Q = p\\xi - h\\tau$?',
      options: [
        'Q = p q − 2 E t',
        'Q = p + E',
        'Q = m q²',
        'Q = 0 identically',
      ],
      correctIndex: 0,
      explanation: 'Here ξ = q and τ = 2t, while h = E = ½m q̇², yielding the virial-like scale charge Q = pq − 2Et = const.',
    },
    keywords: ["Noether's theorem", 'conserved charge', 'Galilean boost', 'quasi-symmetry', '25.6'],
  },
  {
    id: 'sc-energy-conservation',
    chapterId: 'symmetry-conservation',
    order: 7,
    sectionNumber: '25.7',
    title: 'Conservation of energy',
    shortDescription:
      'Setting ξᵢ = 0, τ = 1, F = 0 in Noether’s theorem for ∂L/∂t = 0 yields conservation of the Hamiltonian energy function h = Σ pᵢ q̇ᵢ − L.',
    conceptIntro:
      'When time-translation symmetry holds ($\\partial L/\\partial t = 0$), Noether’s theorem specializes directly to conservation of the energy function $h(q, \\dot{q})$. Whenever constraints are time-independent and potentials are velocity-independent ($U = U(q)$), $h$ equals the familiar mechanical energy $E = T + U$.',
    physicalInterpretation:
      'Note the subtle distinction: if a system uses moving (rheonomic) constraints—like a bead on a wire rotating at constant $\\omega_0$—$T + U$ is not conserved because the wire motor does work, yet $\\partial L/\\partial t = 0$ still holds and conserves the Jacobi integral $h = T_2 - T_0 + U$!',
    mathematicalFormulation: {
      summary:
        'Taking the total time derivative of $h = \\sum p_i\\dot{q}_i - L$ and applying Euler–Lagrange equations directly proves $dh/dt = -\\partial L/\\partial t$.',
      equations: [
        {
          label: 'Energy Rate Equation',
          latex: 'h = \\sum_{i=1}^{f} \\dot{q}_i\\frac{\\partial L}{\\partial\\dot{q}_i} - L, \\qquad \\frac{dh}{dt} = -\\frac{\\partial L}{\\partial t}',
          context: 'Conserved whenever L has no explicit t dependence, even for gyroscopic or rotating-frame terms.',
        },
        {
          label: 'Natural Lagrangian Simplification',
          latex: 'T = T_2(\\dot{q}) \\text{ quadratic}, \\; U = U(q) \\quad\\Longrightarrow\\quad h = T + U = E',
          context: 'Recovers classical total mechanical energy conservation.',
        },
      ],
    },
    visualExplanation: {
      description:
        'An autonomous oscillator ($\\partial L/\\partial t = 0$) traces a perfectly flat energy line $h(t) = E_0$, whereas time-varying stiffness $k(t)$ causes $E(t)$ to rise and fall at rate $-\\partial L/\\partial t$.',
      diagram: {
        kind: 'sc-energy-conservation',
        caption: 'Exact flatness of h(t) signals unbroken time-translation symmetry.',
      },
    },
    workedExample: {
      title: 'Energy Drift Rate in a Time-Modulated Harmonic Trap',
      problem:
        'A $1.0\\text{ kg}$ particle moves in $U(x, t) = \\frac{1}{2}k_0(1 + 0.4\\sin(2t))x^2$ with $k_0 = 10\\text{ N/m}$. At an instant when $t = 0$ and $x = 1.2\\text{ m}$, compute the instantaneous rate $dE/dt$.',
      given: ['k_0 = 10\\text{ N/m}', '\\alpha = 0.4', '\\Omega = 2\\text{ rad/s}', 'x = 1.2\\text{ m}', 't = 0'],
      steps: [
        {
          explanation: 'Use Noether’s rate identity $dE/dt = -\\partial L/\\partial t = +\\partial U/\\partial t$.',
          math: '\\frac{dE}{dt} = \\frac{1}{2}k_0 \\alpha \\Omega\\cos(\\Omega t)\\,x^2',
        },
        {
          explanation: 'Substitute $k_0 = 10$, $\\alpha = 0.4$, $\\Omega = 2$, $t = 0$, $x = 1.2$.',
          math: '\\frac{dE}{dt} = \\frac{1}{2}(10)(0.4)(2)(1)(1.44) = +5.76\\text{ J/s}',
        },
      ],
      answer: 'The trap injects mechanical power at $dE/dt = +5.76\\text{ W}$ strictly equal to $-\\partial L/\\partial t$.',
    },
    simulationId: 'sc-spacetime-conservations',
    checkYourUnderstanding: {
      prompt: 'For a time-dependent Lagrangian $L(x, \\dot{x}, t) = \\frac{1}{2}m\\dot{x}^2 - U(x, t)$, what equals $dE/dt$ along the physical trajectory?',
      options: ['−∂L/∂t = +∂U/∂t', '+∂L/∂t', 'Zero always', '−m ẍ'],
      correctIndex: 0,
      explanation: 'Because dh/dt = −∂L/∂t and L = T − U, energy changes at rate +∂U/∂t.',
    },
    keywords: ['conservation of energy', 'Jacobi integral', 'time translation', '25.7'],
  },
  {
    id: 'sc-linear-momentum',
    chapterId: 'symmetry-conservation',
    order: 8,
    sectionNumber: '25.8',
    title: 'Conservation of linear momentum',
    shortDescription:
      'Space-translation symmetry along direction n̂ implies that the total canonical momentum component P · n̂ stays strictly constant, even when internal forces are complex.',
    conceptIntro:
      'Why do internal collisions, springs, or gravitational pulls inside an isolated spaceship never alter its total momentum? Because space-translation symmetry forces the sum of all partial derivatives $\\sum_a \\partial L/\\partial \\mathbf{r}_a$ to vanish, making total linear momentum $\\mathbf{P} = \\sum_a \\mathbf{p}_a$ an exact Noether invariant.',
    physicalInterpretation:
      'Notice how momentum conservation can hold selectively component by component! In a channel flat along $x$ but bounded by steep walls along $y$, $P_x$ stays strictly conserved even while $P_y$ bounces back and forth off the walls.',
    mathematicalFormulation: {
      summary:
        'Applying Noether’s charge formula with $\\boldsymbol{\\xi}_a = \\hat{\\mathbf{n}}$ and $\\tau = 0, F = 0$ gives conservation of $\\mathbf{P}\\cdot\\hat{\\mathbf{n}}$.',
      equations: [
        {
          label: 'Total Momentum Conservation',
          latex: '\\frac{d}{dt}\\left(\\sum_{a=1}^N \\mathbf{p}_a\\cdot\\hat{\\mathbf{n}}\\right) = \\hat{\\mathbf{n}}\\cdot\\sum_{a=1}^N \\frac{\\partial L}{\\partial\\mathbf{r}_a} = 0 \\quad\\Longrightarrow\\quad \\mathbf{P}\\cdot\\hat{\\mathbf{n}} = \\text{const}',
          context: 'Holds for every direction n̂ along which the total Lagrangian is translationally invariant.',
        },
        {
          label: 'Center-of-Mass Decoupling',
          latex: '\\mathbf{P} = M\\dot{\\mathbf{R}}_{\\text{cm}} = \\text{const}',
          context: 'Zero net external force preserves constant velocity of the system center of mass.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Two interacting particles exchange equal and opposite impulses $\\mathbf{F}_{12} = -\\mathbf{F}_{21}$ when their interaction potential depends only on $\\mathbf{r}_1 - \\mathbf{r}_2$, leaving $\\mathbf{P} = \\mathbf{p}_1 + \\mathbf{p}_2$ constant.',
      diagram: {
        kind: 'sc-linear-momentum',
        caption: 'Space-translation invariance automatically guarantees action-reaction balance and constant P.',
      },
    },
    workedExample: {
      title: 'Conserved Momentum Component on a Tilted Smooth Plane',
      problem:
        'Two sliding blocks $m_1, m_2$ connected by a spring glide on a frictionless plane inclined at angle $\\alpha$ above the horizontal $xy$-plane (slope downward along $+x$, horizontal across $y$). Which component of total momentum $\\mathbf{P}$ is conserved?',
      given: ['U_{\\text{grav}} = -(m_1 x_1 + m_2 x_2)g\\sin\\alpha', 'U_{\\text{int}}(|\\mathbf{r}_1 - \\mathbf{r}_2|)'],
      steps: [
        {
          explanation: 'Test uniform shift along the cross-slope $y$-direction: neither gravity nor the spring changes.',
          math: '\\frac{\\partial L}{\\partial y_1} + \\frac{\\partial L}{\\partial y_2} = 0 \\quad\\Longrightarrow\\quad P_y = m_1\\dot{y}_1 + m_2\\dot{y}_2 = \\text{const}',
        },
        {
          explanation: 'Test uniform shift down the slope along $x$: gravity changes $L$ by $+(m_1 + m_2)g\\sin\\alpha\\,\\epsilon$.',
          math: '\\dot{P}_x = (m_1 + m_2)g\\sin\\alpha \\neq 0',
        },
      ],
      answer: 'Only the cross-slope momentum $P_y$ is conserved; $P_x$ grows steadily down the incline.',
    },
    simulationId: 'sc-spacetime-conservations',
    checkYourUnderstanding: {
      prompt: 'For two particles interacting via $U(|\\mathbf{r}_1 - \\mathbf{r}_2|)$ inside an external isotropic central trap $U_{\\text{ext}} = \\frac{1}{2}k(r_1^2 + r_2^2)$, is total linear momentum $\\mathbf{P}$ conserved?',
      options: [
        'No—the origin-pinned trap breaks spatial translation symmetry, so P oscillates',
        'Yes—internal spring forces cancel out external forces',
        'Yes—isotropic traps conserve all components of P',
        'Only |P| is conserved while direction rotates',
      ],
      correctIndex: 0,
      explanation: 'An origin-pinned trap breaks translational invariance (Σ ∂L/∂rᵢ = −k(r₁ + r₂) ≠ 0), so P is not conserved even though angular momentum L is.',
    },
    keywords: ['conservation of linear momentum', 'translation invariance', 'center of mass', '25.8'],
  },
  {
    id: 'sc-angular-momentum',
    chapterId: 'symmetry-conservation',
    order: 9,
    sectionNumber: '25.9',
    title: 'Conservation of angular momentum',
    shortDescription:
      'Rotational symmetry around axis n̂ gives conservation of the total angular momentum projection L · n̂ = Σ (r_a × p_a) · n̂.',
    conceptIntro:
      'Whenever rotating the entire system rigidly around an axis $\\hat{\\mathbf{n}}$ passing through origin $O$ leaves the Lagrangian invariant, Noether’s theorem immediately yields conservation of angular momentum along $\\hat{\\mathbf{n}}$.',
    physicalInterpretation:
      'Even in a strong external gravity field of a central star or an isotropic central harmonic bowl centered at $O$, space-translation symmetry is lost—yet isotropy around $O$ keeps every component of $\\mathbf{L}$ strictly constant, forcing planar orbits and Kepler’s equal-areas law.',
    mathematicalFormulation: {
      summary:
        'Substituting the rotation generator $\\boldsymbol{\\xi}_a = \\hat{\\mathbf{n}} \\times \\mathbf{r}_a$ into $Q = \\sum \\mathbf{p}_a\\cdot\\boldsymbol{\\xi}_a$ rearranges via the scalar triple product into angular momentum.',
      equations: [
        {
          label: 'Noether Charge of Rotation',
          latex: 'Q_{\\text{rot}} = \\sum_{a=1}^N \\mathbf{p}_a \\cdot (\\hat{\\mathbf{n}} \\times \\mathbf{r}_a) = \\hat{\\mathbf{n}} \\cdot \\sum_{a=1}^N (\\mathbf{r}_a \\times \\mathbf{p}_a) = \\mathbf{L}\\cdot\\hat{\\mathbf{n}}',
          context: 'Invariant whenever δL = 0 under infinitesimal rigid rotation about n̂.',
        },
        {
          label: 'Torque–Symmetry Link',
          latex: '\\frac{d\\mathbf{L}}{dt} = \\sum_{a=1}^N \\mathbf{r}_a \\times \\mathbf{F}_a = \\mathbf{0} \\quad\\text{(isotropic central fields)}',
          context: 'Forces directed radially toward O exert zero lever arm and zero torque.',
        },
      ],
    },
    visualExplanation: {
      description:
        'For any central or isotropic interaction about $O$, rotational invariance locks $\\mathbf{L} = \\mathbf{r} \\times \\mathbf{p}$ perpendicular to the orbital plane.',
      diagram: {
        kind: 'sc-angular-momentum',
        caption: 'Isotropy around O enforces τ = 0 and locks L = r × p in magnitude and direction.',
      },
    },
    workedExample: {
      title: 'Separating Preserved Axial L_z from Broken Components',
      problem:
        'A spherical pendulum bob of mass $m$ swings on a rigid massless rod of length $l$ in uniform downward gravity $-g\\hat{\\mathbf{k}}$. Which components of $\\mathbf{L}$ about the pivot $O$ are conserved?',
      given: ['\\mathbf{g} = -g\\hat{\\mathbf{k}}', 'r = l = \\text{const}'],
      steps: [
        {
          explanation: 'Check rotation about the vertical $z$-axis: gravity $m g l \\cos\\theta$ depends only on polar tilt $\\theta$, not azimuth $\\phi$.',
          math: '\\frac{\\partial L}{\\partial\\phi} = 0 \\quad\\Longrightarrow\\quad L_z = m l^2\\sin^2\\theta\\,\\dot{\\phi} = \\text{const}',
        },
        {
          explanation: 'Check rotations about horizontal $x$ or $y$ axes: gravity breaks isotropy between vertical and horizontal directions.',
          math: '\\tau_x \\neq 0, \\; \\tau_y \\neq 0 \\quad\\Longrightarrow\\quad L_x, L_y \\text{ are NOT conserved.}',
        },
      ],
      answer: 'Only the vertical angular momentum component $L_z$ is conserved.',
    },
    simulationId: 'sc-spacetime-conservations',
    checkYourUnderstanding: {
      prompt: 'When an anisotropic external spring trap $U_{\\text{ext}} = \\frac{1}{2}k(x^2 + 2.4 y^2)$ acts on two interacting bodies in the $xy$-plane, which quantity stays conserved?',
      options: [
        'Total mechanical energy E (while both P and L_z oscillate)',
        'Angular momentum L_z and energy E',
        'Linear momentum P and angular momentum L_z',
        'Neither E, P, nor L_z',
      ],
      correctIndex: 0,
      explanation: 'Unequal spring stiffness along x and y exerts non-central restoring torques (breaking L_z) and breaks translation (breaking P), while ∂U/∂t = 0 still conserves E.',
    },
    keywords: ['conservation of angular momentum', 'rotational symmetry', 'isotropy', '25.9'],
  },
  {
    id: 'sc-gauge-transformations',
    chapterId: 'symmetry-conservation',
    order: 10,
    sectionNumber: '25.10',
    title: 'Gauge transformations',
    shortDescription:
      'Redundancy of potentials and Lagrangians: adding a total time derivative dΛ(q, t)/dt to L—or shifting electromagnetic potentials by (∇χ, −∂ₜχ)—leaves equations of motion and physical paths invariant.',
    conceptIntro:
      'Unlike global translations or rotations that relate different physical states sharing the same laws, gauge transformations are local re-descriptions of the exact same physical state. In classical mechanics, replacing $L \\to L\' = L + \\frac{d\\Lambda(q, t)}{dt}$ leaves Euler–Lagrange equations strictly unchanged; in electromagnetism, shifting $(\\mathbf{A}, \\phi) \\to (\\mathbf{A} + \\nabla\\chi, \\phi - \\partial_t\\chi)$ shifts $L$ by $q\\frac{d\\chi}{dt}$ without changing $\\mathbf{E}$, $\\mathbf{B}$, or the trajectory $\\mathbf{r}(t)$!',
    physicalInterpretation:
      'Watch carefully what does change under a gauge shift: canonical momentum $\\mathbf{p}\' = m\\mathbf{v} + q\\mathbf{A}\'$ and the numerical value of the Lagrangian $L\'$ both transform! Only gauge-invariant observables like physical velocity $\\mathbf{v}(t)$, position $\\mathbf{r}(t)$, and fields $\\mathbf{E}, \\mathbf{B}$ remain unaffected.',
    mathematicalFormulation: {
      summary:
        'An electromagnetic gauge transformation acts as a Lagrangian total-time-derivative shift with $\\Lambda(\\mathbf{r}, t) = q\\chi(\\mathbf{r}, t)$.',
      equations: [
        {
          label: 'Lagrangian & Momentum Gauge Shift',
          latex: 'L\' = L + \\frac{d\\Lambda(q, t)}{dt}, \\qquad p_i\' = p_i + \\frac{\\partial\\Lambda}{\\partial q_i}',
          context: 'Both L and canonical momentum shift, yet Euler–Lagrange trajectories q(t) stay identical.',
        },
        {
          label: 'Electromagnetic Gauge Transformation',
          latex: '\\mathbf{A}\' = \\mathbf{A} + \\nabla\\chi(\\mathbf{r}, t), \\qquad \\phi\' = \\phi - \\frac{\\partial\\chi}{\\partial t} \\quad\\Longrightarrow\\quad L\' = L + q\\frac{d\\chi}{dt}',
          context: 'Preserves E = −∇φ − ∂ₜA and B = ∇×A identically.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Two completely different choices of vector/scalar potential $(\\mathbf{A}, \\phi)$ and $(\\mathbf{A}\', \\phi\')$ yield different canonical momenta $\\mathbf{p}, \\mathbf{p}\'$ yet produce the identical physical orbit $\\mathbf{r}(t)$.',
      diagram: {
        kind: 'sc-gauge-transformations',
        caption: 'Gauge transformations shift A, φ, p, and L while leaving physical fields and trajectories unchanged.',
      },
    },
    workedExample: {
      title: 'Transforming Between Landau and Symmetric Gauges for a Uniform B-Field',
      problem:
        'A uniform magnetic field $\\mathbf{B} = B_0\\hat{\\mathbf{k}}$ can be written in Landau gauge $\\mathbf{A}_0 = (-B_0 y, 0, 0)$. Apply the gauge function $\\chi(x, y) = \\frac{1}{2}B_0 x y$ to find $\\mathbf{A}\'$ and verify $\\nabla\\times\\mathbf{A}\' = B_0\\hat{\\mathbf{k}}$.',
      given: ['\\mathbf{A}_0 = (-B_0 y, 0, 0)', '\\chi = \\frac{1}{2}B_0 x y'],
      steps: [
        {
          explanation: 'Compute $\\nabla\\chi = (\\frac{1}{2}B_0 y, \\frac{1}{2}B_0 x, 0)$ and add to $\\mathbf{A}_0$.',
          math: '\\mathbf{A}\' = \\mathbf{A}_0 + \\nabla\\chi = \\left(-\\frac{1}{2}B_0 y,\\; \\frac{1}{2}B_0 x,\\; 0\\right)',
        },
        {
          explanation: 'Take the curl $\\nabla\\times\\mathbf{A}\' = (\\partial_x A_y\' - \\partial_y A_x\')\\hat{\\mathbf{k}}$.',
          math: '\\nabla\\times\\mathbf{A}\' = \\left(\\frac{1}{2}B_0 - \\left(-\\frac{1}{2}B_0\\right)\\right)\\hat{\\mathbf{k}} = B_0\\hat{\\mathbf{k}}',
        },
      ],
      answer: 'The symmetric gauge $\\mathbf{A}\' = \\frac{1}{2}(\\mathbf{B}\\times\\mathbf{r})$ yields the exact same $\\mathbf{B}$ and Lorentz force while shifting $p_x$ by $+\\frac{1}{2}qB_0 y$.',
    },
    simulationId: 'sc-gauge-invariance',
    checkYourUnderstanding: {
      prompt: 'When you switch from Landau gauge $\\mathbf{A}_0 = (-B_0 y, 0, 0)$ to symmetric gauge $\\mathbf{A}\' = (-\\frac{1}{2}B_0 y, \\frac{1}{2}B_0 x, 0)$ for a charge $q$ moving in uniform $B_0\\hat{\\mathbf{k}}$, which quantity changes?',
      options: [
        'Canonical momentum components p′ = mv + qA′ (while physical path r(t) stays identical)',
        'The cyclotron orbit radius R = mv/(qB₀)',
        'The magnetic field vector B',
        'The kinetic energy ½mv²(t)',
      ],
      correctIndex: 0,
      explanation: 'Canonical momentum p′ depends on the gauge choice A′, whereas r(t), v(t), R, and B are all gauge-invariant physical observables.',
    },
    keywords: ['gauge transformation', 'Landau gauge', 'symmetric gauge', 'total derivative', '25.10'],
  },
  {
    id: 'sc-generalized-conservation',
    chapterId: 'symmetry-conservation',
    order: 11,
    sectionNumber: '25.11',
    title: 'Generalized conservation laws',
    shortDescription:
      'Dynamical (hidden) symmetries and coupled coordinate invariants—including the Kepler Laplace–Runge–Lenz vector A and screw/helical combinations Q = p_φ + α p_z.',
    conceptIntro:
      'Not every symmetry is a simple shift of a single coordinate or clock time! Generalized conservation laws arise when a symmetry mixes coupled combinations of coordinates (such as a helical screw transformation) or acts directly in phase space involving velocities and momenta, known as a dynamical or hidden symmetry.',
    physicalInterpretation:
      'In the pure $1/r$ Kepler problem, closed non-precessing ellipses happen only because an extra hidden $SO(4)$ symmetry conserves the Laplace–Runge–Lenz (LRL) vector $\\mathbf{A} = \\mathbf{p}\\times\\mathbf{L} - m k\\hat{\\mathbf{r}}$, pinning the perihelion fixed in space. Adding even a tiny $-\\delta/r^2$ correction breaks this hidden symmetry while keeping $E$ and $\\mathbf{L}$ conserved—immediately causing $\\mathbf{A}$ and the ellipse to precess!',
    mathematicalFormulation: {
      summary:
        'Generalized Noether transformations allow $\\xi_i(q, \\dot{q}, t)$ to depend on velocities or couple multiple coordinates simultaneously.',
      equations: [
        {
          label: 'Laplace–Runge–Lenz (LRL) Vector',
          latex: '\\mathbf{A} = \\mathbf{p} \\times \\mathbf{L} - m k\\,\\hat{\\mathbf{r}}, \\qquad |\\mathbf{A}| = m k\\,e',
          context: 'Conserved exclusively for pure 1/r central potentials (k = GMm); points from focus toward perihelion.',
        },
        {
          label: 'Helical Screw Symmetry Invariant',
          latex: 'U(\\phi - z/\\alpha) \\;\\text{with}\\; \\delta\\phi = \\epsilon,\\; \\delta z = \\alpha\\epsilon \\quad\\Longrightarrow\\quad Q_{\\text{helix}} = p_\\phi + \\alpha p_z = \\text{const}',
          context: 'Neither p_φ nor p_z is conserved individually along a helical groove, yet their coupled linear combination stays strictly constant.',
        },
      ],
    },
    visualExplanation: {
      description:
        'For an exact $1/r$ potential, the Laplace–Runge–Lenz vector $\\mathbf{A}$ locks along the perihelion axis with fixed length $mk\\,e$.',
      diagram: {
        kind: 'sc-generalized-conservation',
        caption: 'Hidden SO(4) symmetry locks the LRL vector A, preventing orbital precession in pure 1/r gravity.',
      },
    },
    workedExample: {
      title: 'Computing Eccentricity from the Laplace–Runge–Lenz Magnitude',
      problem:
        'A satellite of mass $m = 2.0\\text{ kg}$ orbits in a $1/r$ potential with coupling $k = m\\mu = 8.0\\text{ N}\\cdot\\text{m}^2$. At perihelion $r_p = 0.80\\text{ m}$, its speed is $v_p = 2.6926\\text{ m/s}$ perpendicular to $\\mathbf{r}$. Compute $|\\mathbf{A}|$ and eccentricity $e$.',
      given: ['m = 2.0\\text{ kg}', 'k = 8.0\\text{ N}\\cdot\\text{m}^2', 'r_p = 0.80\\text{ m}', 'v_p = 2.6926\\text{ m/s}'],
      steps: [
        {
          explanation: 'Compute angular momentum $L = m r_p v_p$ and kinetic momentum $p = m v_p$.',
          math: 'L = 2.0(0.80)(2.6926) = 4.308\\text{ kg}\\cdot\\text{m}^2/\\text{s}, \\quad p = 5.385\\text{ kg}\\cdot\\text{m/s}',
        },
        {
          explanation: 'At perihelion, $\\mathbf{p}\\times\\mathbf{L}$ points along $+\\hat{\\mathbf{r}}$, so $|\\mathbf{A}| = p L - m k$.',
          math: '|\\mathbf{A}| = (5.385)(4.308) - (2.0)(8.0) = 23.20 - 16.00 = 7.20\\text{ kg}^2\\cdot\\text{m}^3/\\text{s}^2',
        },
        {
          explanation: 'Divide by $m k = 16.0$ to find eccentricity $e = |\\mathbf{A}| / (m k)$.',
          math: 'e = \\frac{7.20}{16.0} = 0.45',
        },
      ],
      answer: 'The conserved LRL magnitude is $|\\mathbf{A}| = 7.20\\text{ kg}^2\\!\\cdot\\!\\text{m}^3/\\text{s}^2$, fixing orbital eccentricity $e = 0.45$.',
    },
    simulationId: 'sc-generalized-invariants',
    checkYourUnderstanding: {
      prompt: 'When a small perturbation $-\\delta/r^2$ is added to the Kepler $-k/r$ gravitational potential, which conserved quantities survive and which breaks?',
      options: [
        'Energy E and angular momentum L remain conserved, while the LRL vector A rotates (causing orbital precession)',
        'Only A remains conserved while L oscillates',
        'All three (E, L, and A) remain strictly conserved',
        'Energy E breaks immediately while A stays frozen',
      ],
      correctIndex: 0,
      explanation: 'Any central potential U(r) keeps time-translation (E) and rotational (L) symmetry intact, but only pure 1/r preserves the hidden symmetry locking A.',
    },
    keywords: ['generalized conservation laws', 'Laplace-Runge-Lenz', 'hidden symmetry', 'helical symmetry', '25.11'],
  },
];
