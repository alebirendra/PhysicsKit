import type { TopicItem } from '../../../../types/physics';

export const HAMILTONIAN_MECHANICS_TOPICS: TopicItem[] = [
  {
    id: 'hm-formulation',
    chapterId: 'hamiltonian-mechanics',
    order: 1,
    sectionNumber: '26.1',
    title: 'Hamiltonian formulation',
    shortDescription:
      'Reformulating dynamics from n second-order Euler–Lagrange equations on configuration space into 2n symmetric first-order equations on phase space (q, p).',
    conceptIntro:
      'In Lagrangian mechanics, the state of a system with $n$ degrees of freedom is specified by coordinates $q_i$ and velocities $\\dot{q}_i$, yielding $n$ second-order differential equations. The Hamiltonian formulation elevates generalized momenta $p_i$ to independent coordinates on equal footing with $q_i$, doubling the number of variables while halving the order of every time derivative.',
    physicalInterpretation:
      'Trading accelerations $\\ddot{q}_i$ for first-order velocities in $(q, p)$ space turns mechanics into a geometric vector field: at every phase point, Hamilton’s equations tell you the exact tangent arrow $(\\dot{q}, \\dot{p})$ carrying the system forward without ambiguity.',
    mathematicalFormulation: {
      summary:
        'Transitioning from the tangent bundle $TQ$ with coordinates $(q_i, \\dot{q}_i)$ to the cotangent bundle (phase space) $T^*Q$ with canonical coordinates $(q_i, p_i)$ preserves every physical trajectory while exposing symplectic geometry.',
      equations: [
        {
          label: 'Lagrangian vs. Hamiltonian State Variables',
          latex: '(q_i, \\dot{q}_i) \\in TQ \\quad \\xleftrightarrow{\\text{Legendre}} \\quad (q_i, p_i) \\in T^*Q',
          context: 'Replaces velocity derivatives q̇ᵢ with independent canonical momenta pᵢ.',
        },
        {
          label: 'Differential Equation Order Reduction',
          latex: 'n \\text{ second-order ODEs } (\\ddot{q}_i) \\quad \\longrightarrow \\quad 2n \\text{ first-order ODEs } (\\dot{q}_i, \\dot{p}_i)',
          context: 'First-order systems satisfy global existence/uniqueness so phase trajectories never cross.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Passing from $L(q, \\dot{q}, t)$ to $H(q, p, t)$ exchanges $n$ second-order curves in $q$-space for a unique first-order flow in $(q, p)$ phase space.',
      diagram: {
        kind: 'hm-formulation',
        caption: 'Hamiltonian mechanics converts n second-order Lagrangian equations into 2n first-order phase-space equations.',
      },
    },
    workedExample: {
      title: 'Counting State Variables for a Double Pendulum',
      problem:
        'A planar double pendulum has $n = 2$ generalized coordinates $(\\theta_1, \\theta_2)$. Compare the dimension of configuration space, the number of Euler–Lagrange equations, and the dimension of Hamiltonian phase space.',
      given: ['n = 2 \\text{ degrees of freedom } (\\theta_1, \\theta_2)'],
      steps: [
        {
          explanation: 'Configuration space is $n$-dimensional, and Lagrange produces one second-order ODE per generalized coordinate.',
          math: '\\dim Q = 2, \\quad 2 \\text{ coupled 2nd-order ODEs for } (\\ddot{\\theta}_1, \\ddot{\\theta}_2)',
        },
        {
          explanation: 'Hamilton introduces two conjugate momenta $(p_1, p_2)$, creating $2n$ first-order coordinates.',
          math: '\\dim(T^*Q) = 2n = 4 \\text{ coordinates } (\\theta_1, \\theta_2, p_1, p_2)',
        },
      ],
      answer: 'Configuration space has dimension 2 (2 second-order equations), whereas Hamiltonian phase space has dimension 4 (4 first-order equations).',
    },
    simulationId: 'hm-phase-portrait',
    checkYourUnderstanding: {
      prompt: 'For a mechanical system with n independent degrees of freedom, how many first-order differential equations does Hamilton’s formulation produce?',
      options: ['2n first-order equations', 'n second-order equations', 'n first-order equations', 'n² first-order equations'],
      correctIndex: 0,
      explanation: 'Each of the n coordinates qᵢ and n conjugate momenta pᵢ gets its own first-order equation for q̇ᵢ and ṗᵢ, giving 2n equations total.',
    },
    keywords: ['hamiltonian formulation', 'phase space', 'cotangent bundle', '26.1'],
  },
  {
    id: 'hm-legendre-transforms',
    chapterId: 'hamiltonian-mechanics',
    order: 2,
    sectionNumber: '26.2',
    title: 'Legendre transformations',
    shortDescription:
      'A convex duality mapping that replaces an independent variable q̇ with its conjugate slope p = ∂L/∂q̇ without losing information.',
    conceptIntro:
      'Simply substituting $p = \\partial L/\\partial \\dot{q}$ into $L(q, \\dot{q})$ would throw away derivative information unless we keep track of the tangent intercept. The Legendre transformation records a smooth convex function not by its values at points $x$, but by the family of tangent lines having slope $p$ and vertical intercept $-f^*(p)$.',
    physicalInterpretation:
      'Think of plotting kinetic energy $T(\\dot{q}) = \\frac{1}{2}m\\dot{q}^2$. Instead of naming the curve by horizontal velocity $\\dot{q}$, you can specify every tangent slope $p = m\\dot{q}$ together with its negative $y$-intercept $H(p) = p\\dot{q} - T(\\dot{q}) = \\frac{p^2}{2m}$.',
    mathematicalFormulation: {
      summary:
        'For any differentiable convex function $L(\\dot{q})$, its Legendre transform $H(p)$ is defined by maximizing $p\\dot{q} - L(\\dot{q})$ over $\\dot{q}$, which aligns slope $p$ with $\\partial L / \\partial \\dot{q}$.',
      equations: [
        {
          label: 'Legendre Dual Definition',
          latex: 'H(q, p, t) = \\sum_{i=1}^n p_i \\dot{q}_i - L(q, \\dot{q}, t), \\qquad p_i = \\frac{\\partial L}{\\partial \\dot{q}_i}',
          context: 'Assumes the Hessian ∂²L / (∂q̇ᵢ ∂q̇ⱼ) is nonsingular so q̇(q, p, t) can be inverted.',
        },
        {
          label: 'Differential Duality Identity',
          latex: 'dH = \\sum_i \\left(\\dot{q}_i\\,dp_i - \\frac{\\partial L}{\\partial q_i}\\,dq_i\\right) - \\frac{\\partial L}{\\partial t}\\,dt',
          context: 'The terms pᵢ dq̇ᵢ and −(∂L/∂q̇ᵢ) dq̇ᵢ cancel identically, proving H depends only on (q, p, t).',
        },
      ],
    },
    visualExplanation: {
      description:
        'At velocity $\\dot{q}_0$, the tangent line of slope $p = \\partial L/\\partial \\dot{q}$ meets the vertical axis at $-H(p)$, displaying $H(p) + L(\\dot{q}) = p\\dot{q}$.',
      diagram: {
        kind: 'hm-legendre-transforms',
        caption: 'Legendre transformation swaps velocity q̇ for tangent slope p while preserving full curve information.',
      },
    },
    workedExample: {
      title: 'Legendre Transform of a Relativistic-Like Kinetic Term',
      problem:
        'Compute the Legendre transform $H(p)$ of $L(\\dot{x}) = -mc^2\\sqrt{1 - \\dot{x}^2/c^2} - U(x)$.',
      given: ['L(x, \\dot{x}) = -mc^2\\sqrt{1 - \\dot{x}^2/c^2} - U(x)'],
      steps: [
        {
          explanation: 'Differentiate $L$ with respect to $\\dot{x}$ to obtain canonical momentum $p$.',
          math: 'p = \\frac{\\partial L}{\\partial \\dot{x}} = \\frac{m\\dot{x}}{\\sqrt{1 - \\dot{x}^2/c^2}} \\implies \\dot{x} = \\frac{pc}{\\sqrt{p^2 + m^2c^2}}',
        },
        {
          explanation: 'Substitute $\\dot{x}(p)$ into $H = p\\dot{x} - L$ and simplify.',
          math: 'H = p\\dot{x} + mc^2\\sqrt{1 - \\dot{x}^2/c^2} + U(x) = \\sqrt{p^2c^2 + m^2c^4} + U(x)',
        },
      ],
      answer: '$H(x, p) = \\sqrt{p^2c^2 + m^2c^4} + U(x)$, recovering the exact relativistic total energy.',
    },
    simulationId: 'hm-phase-portrait',
    checkYourUnderstanding: {
      prompt: 'Why must all velocities q̇ᵢ be eliminated in favor of (q, p) after writing H = Σ pᵢ q̇ᵢ − L?',
      options: [
        'Because H(q, p, t) is defined strictly as a function of canonical coordinates (q, p, t), not q̇',
        'Because momentum p is always zero when L depends on q̇',
        'Because Legendre transforms double kinetic energy',
        'Because potential energy depends on acceleration',
      ],
      correctIndex: 0,
      explanation: 'Evaluating H in terms of (q, p, t) ensures dH cancels dq̇ terms identically and exposes Hamilton’s equations.',
    },
    keywords: ['legendre transformation', 'convex duality', 'hessian', '26.2'],
  },
  {
    id: 'hm-canonical-momentum',
    chapterId: 'hamiltonian-mechanics',
    order: 3,
    sectionNumber: '26.3',
    title: 'Canonical momentum',
    shortDescription:
      'The conjugate momentum pᵢ = ∂L/∂q̇ᵢ paired with coordinate qᵢ, which can include rotational inertia or magnetic vector potential contributions.',
    conceptIntro:
      'Canonical (or conjugate) momentum $p_i \\equiv \\partial L / \\partial \\dot{q}_i$ generalizes the familiar product $mv$. Depending on the coordinate system and forces present, $p_i$ may have units of angular momentum, linear momentum, or an electromagnetic gauge combination.',
    physicalInterpretation:
      'While kinetic momentum $m\\mathbf{v}$ directly measures mechanical inertia, canonical momentum $\\mathbf{p} = m\\mathbf{v} + q\\mathbf{A}$ captures the momentum stored in external magnetic fields and ensures symmetry invariance translates cleanly into conservation laws.',
    mathematicalFormulation: {
      summary:
        'Canonical momentum is defined universally by the velocity gradient of the Lagrangian and reduces to kinetic momentum only when $L$ contains no linear velocity couplings.',
      equations: [
        {
          label: 'General Canonical Momentum',
          latex: 'p_i = \\frac{\\partial L(q, \\dot{q}, t)}{\\partial \\dot{q}_i}',
          context: 'Always defined directly from L regardless of Cartesian, polar, or angular coordinate choice.',
        },
        {
          label: 'Electromagnetic Canonical Momentum',
          latex: 'L = \\frac{1}{2}m\\mathbf{v}^2 + q\\mathbf{v}\\cdot\\mathbf{A} - q\\phi \\implies \\mathbf{p} = m\\mathbf{v} + q\\mathbf{A}',
          context: 'Differs from kinetic mv by the vector potential term qA; gauge changes shift p without changing mv.',
        },
      ],
    },
    visualExplanation: {
      description:
        'For a charged particle in a magnetic field, canonical momentum $\\mathbf{p} = m\\mathbf{v} + q\\mathbf{A}$ is the vector sum of mechanical momentum and field momentum $q\\mathbf{A}$.',
      diagram: {
        kind: 'hm-canonical-momentum',
        caption: 'Canonical momentum p = ∂L/∂q̇ departs from kinetic mv whenever velocity-dependent couplings enter L.',
      },
    },
    workedExample: {
      title: 'Canonical Momentum in Polar and Electromagnetic Coordinates',
      problem:
        'A particle of mass $m$ and charge $q$ moves in a plane with vector potential $\\mathbf{A} = \\frac{1}{2}B r \\hat{\\theta}$ in polar coordinates $(r, \\theta)$. Find $(p_r, p_\\theta)$.',
      given: ['L = \\frac{1}{2}m(\\dot{r}^2 + r^2\\dot{\\theta}^2) + \\frac{1}{2}qBr^2\\dot{\\theta} - U(r)'],
      steps: [
        {
          explanation: 'Differentiate $L$ with respect to radial velocity $\\dot{r}$.',
          math: 'p_r = \\frac{\\partial L}{\\partial \\dot{r}} = m\\dot{r}',
        },
        {
          explanation: 'Differentiate $L$ with respect to angular velocity $\\dot{\\theta}$.',
          math: 'p_\\theta = \\frac{\\partial L}{\\partial \\dot{\\theta}} = mr^2\\dot{\\theta} + \\frac{1}{2}qBr^2',
        },
      ],
      answer: '$p_r = m\\dot{r}$ and $p_\\theta = mr^2\\dot{\\theta} + \\frac{1}{2}qBr^2$.',
    },
    simulationId: 'hm-phase-portrait',
    checkYourUnderstanding: {
      prompt: 'For a charged particle with L = ½m v² + q v·A − qφ, which quantity equals the canonical momentum p?',
      options: ['mv + qA', 'mv − qA', 'mv', 'qA only'],
      correctIndex: 0,
      explanation: 'Taking ∂L/∂v yields mv + qA.',
    },
    keywords: ['canonical momentum', 'conjugate momentum', 'vector potential', '26.3'],
  },
  {
    id: 'hm-hamiltonian-function',
    chapterId: 'hamiltonian-mechanics',
    order: 4,
    sectionNumber: '26.4',
    title: 'Hamiltonian function',
    shortDescription:
      'The phase-space scalar H(q, p, t) = Σ pᵢ q̇ᵢ − L that equals total mechanical energy T + U for natural scleronomic systems.',
    conceptIntro:
      'The Hamiltonian $H(q, p, t)$ is the central scalar generator of dynamics. When kinetic energy is a pure quadratic form in generalized velocities ($T = \\frac{1}{2}\\sum M_{ij}(q)\\dot{q}_i\\dot{q}_j$) and potential energy $U(q)$ depends only on position, Euler’s homogeneous function theorem guarantees $H = T + U$.',
    physicalInterpretation:
      'Beware of equating $H$ blindly with total energy $T + U$: whenever constraints move in time (such as a bead on a rotating wire) or transformations depend explicitly on $t$, $H$ differs from $T + U$, yet $H$ remains the exact conserved quantity whenever $\\partial H / \\partial t = 0$.',
    mathematicalFormulation: {
      summary:
        'Using the inverse mass matrix $M^{-1}(q)$, kinetic energy converts cleanly into quadratic momentum form, giving $H$ explicitly in $(q, p, t)$.',
      equations: [
        {
          label: 'Natural System Hamiltonian',
          latex: 'H(q, p) = \\frac{1}{2}\\sum_{i,j} (M^{-1})_{ij}(q)\\,p_i p_j + U(q) = T + U',
          context: 'Holds when transformations rᵢ(q) are time-independent and forces derive from U(q).',
        },
        {
          label: 'Minimal Coupling Electromagnetic Hamiltonian',
          latex: 'H(\\mathbf{r}, \\mathbf{p}, t) = \\frac{(\\mathbf{p} - q\\mathbf{A})^2}{2m} + q\\phi',
          context: 'Notice kinetic energy T = (p − qA)²/(2m) re-emerges cleanly upon substituting v = (p − qA)/m.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Side-by-side comparison shows when $H = T + U$ holds (stationary constraints) versus when $H = T_2 - T_0 + U$ in rotating or time-dependent frames.',
      diagram: {
        kind: 'hm-hamiltonian-function',
        caption: 'H equals T + U for natural time-independent coordinates, and diverges by T₀ when constraints move.',
      },
    },
    workedExample: {
      title: 'Hamiltonian of a Bead on a Rotating Wire',
      problem:
        'A bead of mass $m$ slides without friction along a straight wire rotating in a horizontal plane at constant angular speed $\\omega$. Construct $H(r, p_r)$ and compare it with $T + U$.',
      given: ['L(r, \\dot{r}) = \\frac{1}{2}m(\\dot{r}^2 + r^2\\omega^2)'],
      steps: [
        {
          explanation: 'Compute canonical radial momentum $p_r = \\partial L/\\partial \\dot{r} = m\\dot{r}$.',
          math: '\\dot{r} = \\frac{p_r}{m}',
        },
        {
          explanation: 'Evaluate $H = p_r\\dot{r} - L$ in terms of $(r, p_r)$.',
          math: 'H = \\frac{p_r^2}{m} - \\left(\\frac{p_r^2}{2m} + \\frac{1}{2}m\\omega^2 r^2\\right) = \\frac{p_r^2}{2m} - \\frac{1}{2}m\\omega^2 r^2',
        },
      ],
      answer: '$H = \\frac{p_r^2}{2m} - \\frac{1}{2}m\\omega^2 r^2$, which is conserved ($\\partial H/\\partial t = 0$), whereas total kinetic energy $T = \\frac{p_r^2}{2m} + \\frac{1}{2}m\\omega^2 r^2$ grows as the motor drives the bead outward.',
    },
    simulationId: 'hm-phase-portrait',
    checkYourUnderstanding: {
      prompt: 'When is the Hamiltonian H guaranteed to be conserved along actual physical trajectories (dH/dt = 0)?',
      options: [
        'Whenever H does not depend explicitly on time (∂H/∂t = 0)',
        'Only when potential energy U = 0',
        'Whenever canonical momentum p is constant',
        'Only for harmonic oscillators',
      ],
      correctIndex: 0,
      explanation: 'Since dH/dt = ∂H/∂t along solutions of Hamilton’s equations, time-translation invariance of H guarantees its conservation.',
    },
    keywords: ['hamiltonian function', 'energy', 'minimal coupling', '26.4'],
  },
  {
    id: 'hm-hamiltons-equations',
    chapterId: 'hamiltonian-mechanics',
    order: 5,
    sectionNumber: '26.5',
    title: "Hamilton's equations",
    shortDescription:
      'The symmetric pair of first-order canonical equations q̇ᵢ = ∂H/∂pᵢ and ṗᵢ = −∂H/∂qᵢ governing every trajectory in phase space.',
    conceptIntro:
      'Matching differentials $dH$ from its definition against partial derivatives of $H(q, p, t)$ and applying the Euler–Lagrange equations $\\dot{p}_i = \\partial L / \\partial q_i$ immediately produces Hamilton’s canonical equations of motion. They treat positions and momenta with remarkable antisymmetric harmony.',
    physicalInterpretation:
      'The equation $\\dot{q}_i = \\partial H/\\partial p_i$ merely inverts the velocity-momentum relation, whereas $\\dot{p}_i = -\\partial H/\\partial q_i$ plays the role of Newton’s second law: forces push momentum downhill along potential slopes.',
    mathematicalFormulation: {
      summary:
        'For any smooth Hamiltonian $H(q_1,\\dots,q_n, p_1,\\dots,p_n, t)$, trajectories obey $2n$ first-order canonical equations plus an explicit time-derivative identity.',
      equations: [
        {
          label: "Hamilton's Canonical Equations",
          latex: '\\dot{q}_i = \\frac{\\partial H}{\\partial p_i}, \\qquad \\dot{p}_i = -\\frac{\\partial H}{\\partial q_i} \\qquad (i = 1, \\dots, n)',
          context: 'First-order symmetric pair completely equivalent to the n Euler–Lagrange equations.',
        },
        {
          label: 'Modified Hamilton Variational Principle',
          latex: '\\delta \\int_{t_1}^{t_2} \\left(\\sum_{i=1}^n p_i\\dot{q}_i - H(q, p, t)\\right)dt = 0',
          context: 'Varying qᵢ and pᵢ independently in phase space directly yields both canonical equations.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Along a circular phase orbit of a harmonic oscillator, $(\\dot{q}, \\dot{p}) = (\\partial H/\\partial p, -\\partial H/\\partial q)$ is tangent to constant-$H$ contours everywhere.',
      diagram: {
        kind: 'hm-hamiltons-equations',
        caption: 'The minus sign in ṗ = −∂H/∂q rotates the gradient ∇H by 90° so flow stays tangent to constant-H curves.',
      },
    },
    workedExample: {
      title: 'Deriving Equations of Motion for a 1D Harmonic Oscillator',
      problem:
        'Given $H(q, p) = \\frac{p^2}{2m} + \\frac{1}{2}kq^2$, compute Hamilton’s equations and verify they reproduce $m\\ddot{q} = -kq$.',
      given: ['H(q, p) = \\frac{p^2}{2m} + \\frac{1}{2}kq^2'],
      steps: [
        {
          explanation: 'Evaluate both partial derivatives of $H$.',
          math: '\\dot{q} = \\frac{\\partial H}{\\partial p} = \\frac{p}{m}, \\qquad \\dot{p} = -\\frac{\\partial H}{\\partial q} = -kq',
        },
        {
          explanation: 'Differentiate the first equation with respect to $t$ and substitute $\\dot{p}$.',
          math: '\\ddot{q} = \\frac{\\dot{p}}{m} = -\\frac{k}{m}q \\implies m\\ddot{q} + kq = 0',
        },
      ],
      answer: '$\\dot{q} = p/m$ and $\\dot{p} = -kq$, combining to recover $m\\ddot{q} = -kq$.',
    },
    simulationId: 'hm-phase-portrait',
    checkYourUnderstanding: {
      prompt: 'Which pair correctly states Hamilton’s canonical equations of motion?',
      options: [
        'q̇ᵢ = ∂H/∂pᵢ and ṗᵢ = −∂H/∂qᵢ',
        'q̇ᵢ = −∂H/∂pᵢ and ṗᵢ = ∂H/∂qᵢ',
        'q̇ᵢ = ∂H/∂qᵢ and ṗᵢ = ∂H/∂pᵢ',
        'q̈ᵢ = −∂H/∂qᵢ and p̈ᵢ = ∂H/∂pᵢ',
      ],
      correctIndex: 0,
      explanation: 'Velocity is +∂H/∂pᵢ while momentum rate of change carries the crucial minus sign −∂H/∂qᵢ.',
    },
    keywords: ["hamilton's equations", 'canonical equations', 'modified hamilton principle', '26.5'],
  },
  {
    id: 'hm-phase-space',
    chapterId: 'hamiltonian-mechanics',
    order: 6,
    sectionNumber: '26.6',
    title: 'Phase space',
    shortDescription:
      'The 2n-dimensional state space spanned by generalized positions q and conjugate momenta p where each point uniquely determines all future and past motion.',
    conceptIntro:
      'In configuration space alone, knowing where a particle sits does not tell you where it goes next—you also need its velocity. Phase space combines all $n$ positions $q_i$ and $n$ momenta $p_i$ into a single $2n$-dimensional manifold where every state point carries complete dynamical memory.',
    physicalInterpretation:
      'Think of phase space as the master score of classical physics: knowing a single point $(q(0), p(0))$ uniquely specifies the entire past and future evolution of an autonomous system, just as initial coordinates in a vector field define a unique streamline.',
    mathematicalFormulation: {
      summary:
        'A $2n$-dimensional point $z = (q_1, \\dots, q_n, p_1, \\dots, p_n)$ evolves along a deterministic flow generated by the vector field $X_H = (\\partial_p H, -\\partial_q H)$.',
      equations: [
        {
          label: 'Phase State Vector & Tangent Flow',
          latex: 'z = \\begin{pmatrix} q \\\\ p \\end{pmatrix} \\in \\mathbb{R}^{2n}, \\qquad \\dot{z} = X_H(z) = \\begin{pmatrix} \\nabla_p H \\\\ -\\nabla_q H \\end{pmatrix}',
          context: 'For 1D systems (n = 1), phase space is the 2D (q, p) plane.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Nested elliptical level curves in the 2D $(q, p)$ plane show distinct constant-energy shells surrounding the stable equilibrium center $(0, 0)$.',
      diagram: {
        kind: 'hm-phase-space',
        caption: 'Each energy H = E carves out a distinct closed loop in the 2D phase plane.',
      },
    },
    workedExample: {
      title: 'Phase-Space Dimension of Coupled Particles in 3D',
      problem:
        'Three point particles move in 3D space subject to 2 holonomic distance constraints (forming a rigid triangle or triatomic molecule? Wait: 3 constraints would be rigid; suppose 2 bond-length constraints). What is the dimension of their phase space?',
      given: ['N = 3 \\text{ particles in 3D}', 'k = 2 \\text{ holonomic constraints}'],
      steps: [
        {
          explanation: 'Compute the number of independent degrees of freedom $n = 3N - k$.',
          math: 'n = 3(3) - 2 = 7',
        },
        {
          explanation: 'Double $n$ to include one conjugate momentum per generalized coordinate.',
          math: '\\dim(\\text{phase space}) = 2n = 14',
        },
      ],
      answer: 'The constrained system has $n = 7$ degrees of freedom and a 14-dimensional phase space.',
    },
    simulationId: 'hm-phase-portrait',
    checkYourUnderstanding: {
      prompt: 'Why is knowing a point in phase space (q, p) stronger than knowing a point only in configuration space (q)?',
      options: [
        'Each phase point determines both position and momentum, uniquely fixing the entire future trajectory',
        'Configuration space never allows potential energy',
        'Phase space eliminates time t from physics',
        'Momentum p is always proportional to q',
      ],
      correctIndex: 0,
      explanation: 'Hamilton’s equations are first-order in (q, p), so a single phase point serves as complete initial data.',
    },
    keywords: ['phase space', 'state vector', 'degrees of freedom', '26.6'],
  },
  {
    id: 'hm-phase-trajectories',
    chapterId: 'hamiltonian-mechanics',
    order: 7,
    sectionNumber: '26.7',
    title: 'Phase trajectories',
    shortDescription:
      'Streamlines traced by (q(t), p(t)) in phase space, organized around elliptic centers, hyperbolic saddle points, and separatrices.',
    conceptIntro:
      'By the Picard–Lindelöf uniqueness theorem for smooth autonomous first-order systems, two distinct phase trajectories can never cross at a regular point. Instead, phase portraits divide cleanly into qualitatively different dynamical regimes separated by special boundary curves called separatrices.',
    physicalInterpretation:
      'In a simple pendulum, low-energy motions trace closed ovals around the bottom stable equilibrium (libration), high-energy motions sweep endlessly across $q$ above or below (rotation), and the critical energy $E = 2mgL$ traces the eye-shaped separatrix linking unstable upright saddles.',
    mathematicalFormulation: {
      summary:
        'Equilibrium points satisfy $\\nabla_p H = 0$ and $\\nabla_q H = 0$, while level curves $H(q, p) = E$ directly give 1-DOF phase trajectories without even integrating time.',
      equations: [
        {
          label: 'Pendulum Phase Curve & Separatrix',
          latex: 'E = \\frac{p_\\theta^2}{2mL^2} + mgL(1 - \\cos\\theta) \\implies p_\\theta = \\pm mL\\sqrt{\\frac{2E}{mL^2} - 2\\omega_0^2(1 - \\cos\\theta)}',
          context: 'At E = E_sep = 2mgL, the trajectory asymptotically approaches the unstable upright saddle θ = ±π.',
        },
        {
          label: 'Double-Well Quartic Potential',
          latex: 'H(q, p) = \\frac{p^2}{2m} + k\\left(\\frac{q^4}{4} - \\frac{q^2}{2} + \\frac{1}{4}\\right)',
          context: 'Features two stable wells at q = ±1 separated by a figure-eight homoclinic separatrix through q = 0.',
        },
      ],
    },
    visualExplanation: {
      description:
        'The pendulum phase portrait highlights closed blue libration ovals inside the red dashed separatrix and open green rotation curves outside.',
      diagram: {
        kind: 'hm-phase-trajectories',
        caption: 'Pendulum phase trajectories split cleanly into bound libration and continuous rotation across E_sep = 2mgL.',
      },
    },
    workedExample: {
      title: 'Determining Rotation vs. Libration from Initial Conditions',
      problem:
        'A simple pendulum ($m = 1.0\\text{ kg}$, $L = 1.0\\text{ m}$, $g = 4.0\\text{ m/s}^2$, so $mgL = 4.0\\text{ J}$) starts at $\\theta_0 = 0$ with $p_{\\theta,0} = 4.5\\text{ kg}\\cdot\\text{m}^2/\\text{s}$. Will it librate or rotate continuously?',
      given: ['E_{\\text{sep}} = 2mgL = 8.0\\text{ J}', 'H(0, 4.5) = \\frac{(4.5)^2}{2(1)(1)^2} + 0'],
      steps: [
        {
          explanation: 'Evaluate the conserved Hamiltonian energy at $t = 0$.',
          math: 'E = \\frac{20.25}{2} = 10.125\\text{ J}',
        },
        {
          explanation: 'Compare $E$ against the separatrix threshold $E_{\\text{sep}} = 2mgL = 8.0\\text{ J}$.',
          math: 'E = 10.125\\text{ J} > 8.0\\text{ J} \\implies \\text{Over-the-top continuous rotation}',
        },
      ],
      answer: 'Because $E = 10.125\\text{ J} > E_{\\text{sep}} = 8.0\\text{ J}$, the pendulum executes continuous full rotations.',
    },
    simulationId: 'hm-phase-portrait',
    checkYourUnderstanding: {
      prompt: 'Why can two trajectories of an autonomous Hamiltonian system H(q, p) never intersect at a regular (non-equilibrium) phase point?',
      options: [
        'Uniqueness of first-order ODEs fixes a single tangent vector (q̇, ṗ) at every regular point',
        'Phase trajectories always form straight horizontal lines',
        'Energy is always zero along trajectories',
        'Momentum p cannot change sign',
      ],
      correctIndex: 0,
      explanation: 'At any point (q, p), Hamilton’s equations specify a unique velocity vector, forbidding branching or crossing trajectories.',
    },
    keywords: ['phase trajectories', 'separatrix', 'libration', 'fixed points', '26.7'],
  },
  {
    id: 'hm-hamilton-jacobi',
    chapterId: 'hamiltonian-mechanics',
    order: 8,
    sectionNumber: '26.8',
    title: 'Hamilton-Jacobi theory',
    shortDescription:
      'Transforming dynamics via a single partial differential equation whose solution makes all new canonical coordinates (β, α) strictly constant.',
    conceptIntro:
      'What if you could find a canonical transformation so clever that the new Hamiltonian vanishes identically, $K(Q, P, t) = 0$? Then Hamilton’s equations become $\\dot{Q}_i = 0$ and $\\dot{P}_i = 0$—every new coordinate and momentum stays frozen at its initial constant value for all time.',
    physicalInterpretation:
      'Hamilton–Jacobi theory is the geometric optics limit of quantum mechanics: instead of tracking particles along rays, it tracks propagating wavefronts of constant action $S(q, t)$ whose normal gradients determine particle momentum $\\mathbf{p} = \\nabla S$, directly foreshadowing Schrödinger’s wave equation.',
    mathematicalFormulation: {
      summary:
        'Requiring the Type-2 generating function $S(q, \\alpha, t)$ to satisfy $H + \\partial S / \\partial t = 0$ replaces $2n$ ordinary differential equations with one first-order partial differential equation.',
      equations: [
        {
          label: 'Hamilton–Jacobi Partial Differential Equation',
          latex: 'H\\!\\left(q_1, \\dots, q_n,\\; \\frac{\\partial S}{\\partial q_1}, \\dots, \\frac{\\partial S}{\\partial q_n},\\; t\\right) + \\frac{\\partial S}{\\partial t} = 0',
          context: 'A complete integral S(q, α₁,…,αₙ, t) contains n non-additive integration constants αᵢ.',
        },
        {
          label: 'Algebraic Orbit Recovery',
          latex: 'p_i = \\frac{\\partial S}{\\partial q_i}, \\qquad \\beta_i = Q_i = \\frac{\\partial S}{\\partial \\alpha_i} = \\text{const}',
          context: 'Differentiating S with respect to the n constants αᵢ yields algebraic trajectory equations q(t; α, β).',
        },
      ],
    },
    visualExplanation: {
      description:
        'Surfaces of constant action $S = \\text{const}$ sweep across configuration space while physical trajectories travel perpendicular to the wavefronts along $\\mathbf{p} = \\nabla S$.',
      diagram: {
        kind: 'hm-hamilton-jacobi',
        caption: 'Hamilton–Jacobi wavefronts S(q, t) = const guide particle trajectories via p = ∇S.',
      },
    },
    workedExample: {
      title: 'Hamilton–Jacobi Equation for a Free Particle',
      problem:
        'Solve the 1D Hamilton–Jacobi equation for a free particle $H = \\frac{p^2}{2m}$ to recover uniform linear motion.',
      given: ['\\frac{1}{2m}\\left(\\frac{\\partial S}{\\partial x}\\right)^2 + \\frac{\\partial S}{\\partial t} = 0'],
      steps: [
        {
          explanation: 'Separate space and time by setting $S(x, \\alpha, t) = W(x) - E t$ with separation constant $\\alpha = E$.',
          math: '\\frac{1}{2m}(W\'(x))^2 = E \\implies S(x, E, t) = \\sqrt{2mE}\\,x - E t',
        },
        {
          explanation: 'Apply $\\beta = \\partial S / \\partial E = \\text{const}$ to solve for $x(t)$.',
          math: '\\beta = \\sqrt{\\frac{m}{2E}}x - t \\implies x(t) = \\sqrt{\\frac{2E}{m}}(t + \\beta) = v_0 t + x_0',
        },
      ],
      answer: '$S(x, E, t) = \\sqrt{2mE}\\,x - Et$, whose derivative $\\partial S / \\partial E = \\beta$ gives $x(t) = v_0 t + x_0$.',
    },
    simulationId: 'hm-hamilton-jacobi-poisson',
    checkYourUnderstanding: {
      prompt: 'What is the target value of the transformed Hamiltonian K(Q, P, t) in Hamilton–Jacobi theory?',
      options: ['K = 0 identically', 'K = T − U', 'K = 2H', 'K = p²/(2m)'],
      correctIndex: 0,
      explanation: 'Setting K = H + ∂S/∂t = 0 forces Q̇ᵢ = 0 and Ṗᵢ = 0 so every transformed variable becomes a constant of motion.',
    },
    keywords: ['hamilton-jacobi', 'wavefronts', 'pde', 'complete integral', '26.8'],
  },
  {
    id: 'hm-principal-function',
    chapterId: 'hamiltonian-mechanics',
    order: 9,
    sectionNumber: '26.9',
    title: "Hamilton's principal function",
    shortDescription:
      'The generating function S(q, α, t) satisfying the Hamilton–Jacobi equation, which equals the definite time integral of the Lagrangian along actual motion.',
    conceptIntro:
      'Along a realized physical path $q(t)$ governed by $\\dot{q}_i$ and $p_i$, what is the physical meaning of the Hamilton–Jacobi generating function $S$? Taking its total time derivative directly reveals that $\\frac{dS}{dt} = L(q, \\dot{q}, t)$, unifying Hamilton–Jacobi theory with Hamilton’s stationary action.',
    physicalInterpretation:
      'Think of Hamilton’s principal function $S(q, t)$ as the accumulated phase or action clock carried by the system: as a trajectory moves from $(q_0, t_0)$ to $(q, t)$, $S$ accumulates the exact Lagrangian action $\\int L\\,dt$.',
    mathematicalFormulation: {
      summary:
        'Differentiating $S(q, \\alpha, t)$ totally in time along constant $\\alpha_i$ connects partial derivatives directly to $p\\dot{q} - H = L$.',
      equations: [
        {
          label: 'Total Time Derivative Identity',
          latex: '\\frac{dS}{dt} = \\sum_i \\frac{\\partial S}{\\partial q_i}\\dot{q}_i + \\frac{\\partial S}{\\partial t} = \\sum_i p_i\\dot{q}_i - H = L',
          context: 'Integrating over time proves S differs from Hamilton’s action ∫ L dt by at most a constant.',
        },
        {
          label: 'Integral Representation',
          latex: 'S(q, \\alpha, t) = \\int_{t_0}^{t} L\\bigl(q(\\tau), \\dot{q}(\\tau), \\tau\\bigr)\\,d\\tau + \\text{const}',
          context: 'Evaluated strictly along the classical trajectory linking initial constants α to endpoint (q, t).',
        },
      ],
    },
    visualExplanation: {
      description:
        'Along the true trajectory from $(q_0, t_0)$ to $(q, t)$, the accumulated integral $\\int L\\,dt$ equals Hamilton’s principal function $S(q, \\alpha, t)$.',
      diagram: {
        kind: 'hm-principal-function',
        caption: 'Hamilton’s principal function S solves H + ∂S/∂t = 0 and equals the classical action ∫ L dt.',
      },
    },
    workedExample: {
      title: 'Verifying dS/dt = L for a Harmonic Oscillator',
      problem:
        'For a 1D harmonic oscillator with energy $E$ ($\\omega = \\sqrt{k/m}$), compare $\\int L\\,dt$ directly over one full period $T = 2\\pi/\\omega$ against $S(t) = W(q) - Et$.',
      given: ['L = \\frac{1}{2}m\\dot{q}^2 - \\frac{1}{2}kq^2', 'q(t) = A\\cos(\\omega t)'],
      steps: [
        {
          explanation: 'Evaluate $L(t)$ using $\\dot{q} = -\\omega A\\sin(\\omega t)$ and $E = \\frac{1}{2}kA^2$.',
          math: 'L(t) = E(\\sin^2\\omega t - \\cos^2\\omega t) = -E\\cos(2\\omega t)',
        },
        {
          explanation: 'Integrate $L(t)$ over one period $T$ and compare with $\\Delta S = \\Delta W - E T$.',
          math: '\\Delta S_{\\text{period}} = \\int_0^T L\\,dt = 0, \\qquad \\Delta W = \\oint p\\,dq = 2\\pi\\frac{E}{\\omega} = E T \\implies \\Delta W - E T = 0',
        },
      ],
      answer: 'Over one period, $\\int_0^T L\\,dt = 0$ and $\\Delta W - ET = 0$, confirming $S = W - Et = \\int L\\,dt$ identically.',
    },
    simulationId: 'hm-hamilton-jacobi-poisson',
    checkYourUnderstanding: {
      prompt: 'Along an actual classical trajectory with fixed separation constants α, what does dS/dt equal?',
      options: ['The Lagrangian L', 'Zero', 'The negative Hamiltonian −H', 'The kinetic energy T + U'],
      correctIndex: 0,
      explanation: 'dS/dt = Σ (∂S/∂qᵢ)q̇ᵢ + ∂S/∂t = Σ pᵢq̇ᵢ − H = L identically.',
    },
    keywords: ['principal function', 'classical action', 'lagrangian integral', '26.9'],
  },
  {
    id: 'hm-characteristic-function',
    chapterId: 'hamiltonian-mechanics',
    order: 10,
    sectionNumber: '26.10',
    title: "Hamilton's characteristic function",
    shortDescription:
      'The time-independent abbreviated action W(q, α) obtained by separating S(q, α, t) = W(q, α) − E t when H is conservative.',
    conceptIntro:
      'Whenever the Hamiltonian has no explicit time dependence ($\\partial H/\\partial t = 0$), energy $E$ is conserved and time separates out cleanly via $S(q, \\alpha, t) = W(q, \\alpha) - E t$. This leaves the time-independent Hamilton–Jacobi equation for Hamilton’s characteristic function $W(q, \\alpha)$.',
    physicalInterpretation:
      'While $S$ moves through spacetime like a traveling phase wave, $W(q, E)$ defines fixed spatial wavefronts in configuration space (like constant-phase optical surfaces of a steady monochromatic beam) and equals the Maupertuis abbreviated action $\\int \\sum p_i\\,dq_i$.',
    mathematicalFormulation: {
      summary:
        'Substituting $S = W(q, \\alpha) - \\alpha_1 t$ with $\\alpha_1 = E$ produces an algebraic equation for the spatial phase $W$ and a direct time quadrature.',
      equations: [
        {
          label: 'Time-Independent Hamilton–Jacobi Equation',
          latex: 'H\\!\\left(q_1, \\dots, q_n,\\; \\frac{\\partial W}{\\partial q_1}, \\dots, \\frac{\\partial W}{\\partial q_n}\\right) = \\alpha_1 = E',
          context: 'Yields W(q) = ∫ Σ pᵢ dqᵢ once coordinates separate.',
        },
        {
          label: 'Time Equation & Abbreviated Action',
          latex: 't - t_0 = \\frac{\\partial W(q, E)}{\\partial E}, \\qquad W = \\int \\sum_{i=1}^n p_i\\,dq_i',
          context: 'Directly integrates elapsed travel time along the orbit without needing forces explicitly.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Separating time reduces $S(q, E, t)$ into $W(q, E) = \\int p\\,dq$ plus linear time drift $-Et$, giving $t - t_0 = \\partial W/\\partial E$.',
      diagram: {
        kind: 'hm-characteristic-function',
        caption: 'Hamilton’s characteristic function W = ∫ p dq solves conservative orbits by separation of variables.',
      },
    },
    workedExample: {
      title: 'Separating the 1D Harmonic Oscillator with W(q, E)',
      problem:
        'Write $W(q, E)$ for a 1D harmonic oscillator $H = \\frac{p^2}{2m} + \\frac{1}{2}m\\omega^2 q^2 = E$ and use $\\partial W/\\partial E = t + \\beta$ to solve $q(t)$.',
      given: ['p = \\frac{dW}{dq} = \\sqrt{2mE - m^2\\omega^2 q^2}'],
      steps: [
        {
          explanation: 'Write $W$ in integral form and differentiate directly under the integral sign with respect to $E$.',
          math: '\\frac{\\partial W}{\\partial E} = \\int \\frac{m\\,dq}{\\sqrt{2mE - m^2\\omega^2 q^2}} = \\frac{1}{\\omega}\\arcsin\\!\\left(q\\sqrt{\\frac{m\\omega^2}{2E}}\\right)',
        },
        {
          explanation: 'Set equal to $t + \\beta$ and invert for $q(t)$.',
          math: 'q(t) = \\sqrt{\\frac{2E}{m\\omega^2}}\\sin(\\omega t + \\omega\\beta)',
        },
      ],
      answer: '$q(t) = \\sqrt{\\frac{2E}{m\\omega^2}}\\sin(\\omega t + \\phi_0)$, obtained purely by differentiating $W(q, E)$.',
    },
    simulationId: 'hm-hamilton-jacobi-poisson',
    checkYourUnderstanding: {
      prompt: 'How are Hamilton’s principal function S and characteristic function W related for an autonomous system of energy E?',
      options: ['S(q, α, t) = W(q, α) − E t', 'W(q, α) = S(q, α, t) − E t', 'S = W / t', 'S + W = 0'],
      correctIndex: 0,
      explanation: 'Separating time in ∂S/∂t = −E gives S = W − E t identically.',
    },
    keywords: ['characteristic function', 'abbreviated action', 'separation of variables', '26.10'],
  },
  {
    id: 'hm-poisson-brackets',
    chapterId: 'hamiltonian-mechanics',
    order: 11,
    sectionNumber: '26.11',
    title: 'Poisson brackets',
    shortDescription:
      'A coordinate-independent bilinear bracket {f, g} measuring how observable f changes under the Hamiltonian flow generated by g.',
    conceptIntro:
      'The Poisson bracket $\\{f, g\\}$ elevates phase-space dynamics into pure algebra. Any smooth observable $f(q, p, t)$ evolves in time strictly through its bracket with the Hamiltonian $H$, unifying equations of motion, conserved quantities, and symmetry generators in one compact formula.',
    physicalInterpretation:
      'Think of $\\{f, g\\}$ as measuring non-commutativity between two phase-space flows: if $\\{f, H\\} = 0$, the flow of $H$ leaves $f$ untouched, making $f$ an exact constant of motion; conversely, $g$ generates a symmetry of $H$.',
    mathematicalFormulation: {
      summary:
        'The Poisson bracket is bilinear, antisymmetric ($\\{f, g\\} = -\\{g, f\\}$), satisfies the Leibniz product rule, and obeys the Jacobi identity.',
      equations: [
        {
          label: 'Poisson Bracket Definition',
          latex: '\\{f, g\\} \\equiv \\sum_{i=1}^n \\left(\\frac{\\partial f}{\\partial q_i}\\frac{\\partial g}{\\partial p_i} - \\frac{\\partial f}{\\partial p_i}\\frac{\\partial g}{\\partial q_i}\\right)',
          context: 'Invariant under every canonical transformation (Q, P).',
        },
        {
          label: 'Time Evolution & Jacobi Identity',
          latex: '\\frac{df}{dt} = \\{f, H\\} + \\frac{\\partial f}{\\partial t}, \\qquad \\{f, \\{g, h\\}\\} + \\{g, \\{h, f\\}\\} + \\{h, \\{f, g\\}\\} = 0',
          context: 'Poisson’s theorem guarantees that if F and G are conserved, {F, G} is also conserved.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Every time-independent invariant satisfies $\\{f, H\\} = 0$, turning conservation diagnostics into a direct algebraic derivative test.',
      diagram: {
        kind: 'hm-poisson-brackets',
        caption: 'The total time derivative df/dt = {f, H} + ∂f/∂t makes conservation laws an algebraic bracket test.',
      },
    },
    workedExample: {
      title: 'Checking Angular Momentum Conservation via {L_z, H}',
      problem:
        'Compute $\\{L_z, H\\}$ for a 2D anisotropic oscillator $H = \\frac{p_x^2 + p_y^2}{2m} + \\frac{1}{2}(k_x x^2 + k_y y^2)$ where $L_z = x p_y - y p_x$.',
      given: ['L_z = x p_y - y p_x', 'H = \\frac{p_x^2 + p_y^2}{2m} + \\frac{1}{2}k_x x^2 + \\frac{1}{2}k_y y^2'],
      steps: [
        {
          explanation: 'Evaluate $\\partial L_z/\\partial x \\cdot \\partial H/\\partial p_x - \\partial L_z/\\partial p_x \\cdot \\partial H/\\partial x$ and the $y$ terms.',
          math: '\\{L_z, H\\} = (p_y)\\frac{p_x}{m} - (-y)(k_x x) + (-p_x)\\frac{p_y}{m} - (x)(k_y y)',
        },
        {
          explanation: 'Cancel the kinetic momentum cross terms $\\pm p_x p_y / m$.',
          math: '\\{L_z, H\\} = (k_x - k_y)\\,x y',
        },
      ],
      answer: '$\\{L_z, H\\} = (k_x - k_y)xy$, which vanishes identically if and only if the trap is isotropic ($k_x = k_y$).',
    },
    simulationId: 'hm-hamilton-jacobi-poisson',
    checkYourUnderstanding: {
      prompt: 'By Poisson’s theorem, if two time-independent quantities F(q, p) and G(q, p) both commute with H ({F, H} = 0 and {G, H} = 0), what can be said of {F, G}?',
      options: [
        '{F, G} is also a conserved quantity ({ {F, G}, H } = 0)',
        '{F, G} must equal 1',
        '{F, G} grows linearly with time t',
        'F and G cannot exist in 3D systems',
      ],
      correctIndex: 0,
      explanation: 'Applying the Jacobi identity to {H, {F, G}} yields 0 immediately whenever {F, H} = 0 and {G, H} = 0.',
    },
    keywords: ['poisson brackets', 'jacobi identity', 'constants of motion', '26.11'],
  },
  {
    id: 'hm-fundamental-brackets',
    chapterId: 'hamiltonian-mechanics',
    order: 12,
    sectionNumber: '26.12',
    title: 'Fundamental Poisson bracket relations',
    shortDescription:
      'The canonical relations {qᵢ, pⱼ} = δᵢⱼ and {qᵢ, qⱼ} = {pᵢ, pⱼ} = 0 that define canonical coordinates and angular momentum Lie algebras.',
    conceptIntro:
      'Evaluating the Poisson bracket directly on the phase coordinates themselves produces the celebrated fundamental canonical relations. They act as a coordinate-free test: any transformed pair $(Q, P)$ is canonical if and only if it preserves these identical bracket identities.',
    physicalInterpretation:
      'These elementary brackets form the direct classical ancestor of quantum canonical commutation relations: Dirac’s quantization prescription maps $\\{A, B\\} \\to \\frac{1}{i\\hbar}[\\hat{A}, \\hat{B}]$, turning $\\{x, p_x\\} = 1$ straight into $[\\hat{x}, \\hat{p}_x] = i\\hbar$.',
    mathematicalFormulation: {
      summary:
        'Canonical coordinates satisfy antisymmetric Kronecker-delta brackets, while angular momentum components close into the $\\mathfrak{so}(3)$ Lie algebra.',
      equations: [
        {
          label: 'Fundamental Canonical Brackets',
          latex: '\\{q_i, p_j\\} = \\delta_{ij}, \\qquad \\{q_i, q_j\\} = 0, \\qquad \\{p_i, p_j\\} = 0',
          context: 'Necessary and sufficient condition for (Q, P) to be a canonical coordinate chart.',
        },
        {
          label: 'Angular Momentum Bracket Algebra',
          latex: '\\{L_x, L_y\\} = L_z, \\qquad \\{L_y, L_z\\} = L_x, \\qquad \\{L_z, L_x\\} = L_y',
          context: 'Because {L_x, L_y} ≠ 0, no canonical coordinate chart can treat L_x and L_y as simultaneous momenta.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Summary card pairing the canonical Kronecker brackets $\\{q_i, p_j\\} = \\delta_{ij}$ with the cyclic angular momentum bracket algebra.',
      diagram: {
        kind: 'hm-fundamental-brackets',
        caption: 'Fundamental brackets characterize canonical coordinates and close the angular-momentum Lie algebra.',
      },
    },
    workedExample: {
      title: 'Computing {L_x, L_y} Directly from (r, p)',
      problem:
        'Verify $\\{L_x, L_y\\} = L_z$ using $L_x = y p_z - z p_y$ and $L_y = z p_x - x p_z$.',
      given: ['\\{x_i, p_j\\} = \\delta_{ij}'],
      steps: [
        {
          explanation: 'Only terms containing conjugate pair $(z, p_z)$ yield nonzero canonical brackets.',
          math: '\\{L_x, L_y\\} = \\{y p_z, z p_x\\} + \\{-z p_y, -x p_z\\} = y p_x \\{p_z, z\\} + x p_y \\{z, p_z\\}',
        },
        {
          explanation: 'Substitute $\\{z, p_z\\} = +1$ and $\\{p_z, z\\} = -1$.',
          math: '\\{L_x, L_y\\} = x p_y - y p_x = L_z',
        },
      ],
      answer: '$\\{L_x, L_y\\} = x p_y - y p_x = L_z$ identically.',
    },
    simulationId: 'hm-hamilton-jacobi-poisson',
    checkYourUnderstanding: {
      prompt: 'For Cartesian phase coordinates (x, y, px, py), what is the exact value of the Poisson bracket {x, py}?',
      options: ['0', '+1', '−1', 'x py'],
      correctIndex: 0,
      explanation: 'Different degrees of freedom have vanishing fundamental brackets: {q_i, p_j} = δ_{ij} = 0 for i ≠ j.',
    },
    keywords: ['fundamental brackets', 'canonical test', 'lie algebra', '26.12'],
  },
  {
    id: 'hm-canonical-transforms',
    chapterId: 'hamiltonian-mechanics',
    order: 13,
    sectionNumber: '26.13',
    title: 'Canonical transformations',
    shortDescription:
      'Invertible phase-space coordinate changes (q, p) → (Q, P) that preserve Hamilton’s equations and all Poisson brackets.',
    conceptIntro:
      'Lagrangian mechanics lets you freely change spatial coordinates $q \\to Q(q)$. Hamiltonian mechanics unlocks a vastly larger toolkit: you can mix positions and momenta together—for instance, rotating $(q, p)$ in phase space—while keeping the exact Hamiltonian structure intact.',
    physicalInterpretation:
      'A canonical transformation changes your view of phase space without distorting oriented phase area or tearing the canonical equations: a circle in $(q, p)$ may shear into a tilted parallelogram in $(Q, P)$, yet its enclosed area and symplectic bracket remain untouched.',
    mathematicalFormulation: {
      summary:
        'A transformation $(q, p, t) \\to (Q, P, t)$ is canonical iff the modified integrand $p\\dot{q} - H$ differs from $P\\dot{Q} - K$ by at most a total time derivative $dF/dt$.',
      equations: [
        {
          label: 'Canonical Differential Criterion',
          latex: '\\sum_{i=1}^n p_i\\,dq_i - H\\,dt = \\sum_{i=1}^n P_i\\,dQ_i - K\\,dt + dF',
          context: 'Preserves Hamilton’s equations with transformed Hamiltonian K(Q, P, t).',
        },
        {
          label: '2D Area-Preserving Jacobian Test',
          latex: '\\{Q, P\\}_{q,p} = \\frac{\\partial Q}{\\partial q}\\frac{\\partial P}{\\partial p} - \\frac{\\partial Q}{\\partial p}\\frac{\\partial P}{\\partial q} = 1',
          context: 'For 1 degree of freedom, canonical maps are precisely orientation- and area-preserving maps.',
        },
      ],
    },
    visualExplanation: {
      description:
        'A canonical shear carries a $(q, p)$ ellipse into a sheared $(Q, P)$ domain whose enclosed phase area and Poisson bracket remain unchanged.',
      diagram: {
        kind: 'hm-canonical-transforms',
        caption: 'Canonical maps mix q and p while preserving {Q, P} = 1 and phase-space area.',
      },
    },
    workedExample: {
      title: 'Testing Whether Q = √(2q) cos p, P = √(2q) sin p Is Canonical',
      problem:
        'Check whether the transformation $Q = \\sqrt{2q}\\cos p$, $P = \\sqrt{2q}\\sin p$ ($q > 0$) is canonical.',
      given: ['Q = \\sqrt{2q}\\cos p', 'P = \\sqrt{2q}\\sin p'],
      steps: [
        {
          explanation: 'Compute partial derivatives with respect to $q$ and $p$.',
          math: '\\frac{\\partial Q}{\\partial q} = \\frac{\\cos p}{\\sqrt{2q}}, \\quad \\frac{\\partial Q}{\\partial p} = -\\sqrt{2q}\\sin p, \\quad \\frac{\\partial P}{\\partial q} = \\frac{\\sin p}{\\sqrt{2q}}, \\quad \\frac{\\partial P}{\\partial p} = \\sqrt{2q}\\cos p',
        },
        {
          explanation: 'Evaluate the Poisson bracket $\\{Q, P\\}_{q,p}$.',
          math: '\\{Q, P\\} = \\cos^2 p + \\sin^2 p = 1',
        },
      ],
      answer: 'Since $\\{Q, P\\}_{q,p} = 1$, the transformation is strictly canonical.',
    },
    simulationId: 'hm-canonical-action-angle',
    checkYourUnderstanding: {
      prompt: 'For a 1-DOF transformation (q, p) → (Q, P), which condition is both necessary and sufficient for it to be canonical?',
      options: ['{Q, P}_{q,p} = 1', 'Q = q and P = 2p', 'Q + P = q + p', 'det(M) = 0'],
      correctIndex: 0,
      explanation: 'For one degree of freedom, preserving the Poisson bracket {Q, P} = 1 is equivalent to unit Jacobian determinant det(M) = 1.',
    },
    keywords: ['canonical transformations', 'jacobian', 'phase area', '26.13'],
  },
  {
    id: 'hm-generating-functions',
    chapterId: 'hamiltonian-mechanics',
    order: 14,
    sectionNumber: '26.14',
    title: 'Generating functions',
    shortDescription:
      'Scalar functions F₁(q,Q), F₂(q,P), F₃(p,Q), F₄(p,P) that automatically construct valid canonical transformations via partial differentiation.',
    conceptIntro:
      'Guessing $(Q(q, p), P(q, p))$ formulas by trial and error can easily violate canonicity. Instead, choosing any smooth function of one old variable and one new variable automatically generates an exact canonical transformation simply by taking partial derivatives.',
    physicalInterpretation:
      'The four generating function families—$F_1(q, Q, t)$, $F_2(q, P, t)$, $F_3(p, Q, t)$, and $F_4(p, P, t)$—are linked to one another by Legendre transformations. Even the trivial identity map comes from $F_2 = q P$.',
    mathematicalFormulation: {
      summary:
        'Depending on which half of old and new variables serve as independent arguments, each generating function gives explicit partial-derivative recipes for the remaining pair and the new Hamiltonian $K = H + \\partial F/\\partial t$.',
      equations: [
        {
          label: 'Type-1 and Type-2 Generating Relations',
          latex: 'p_i = \\frac{\\partial F_1}{\\partial q_i}, \\; P_i = -\\frac{\\partial F_1}{\\partial Q_i} \\qquad\\text{and}\\qquad p_i = \\frac{\\partial F_2}{\\partial q_i}, \\; Q_i = \\frac{\\partial F_2}{\\partial P_i}',
          context: 'Notice F₂(q, P, t) = F₁(q, Q, t) + Σ Pᵢ Qᵢ swaps Qᵢ for Pᵢ via a Legendre transform.',
        },
        {
          label: 'Type-3 and Type-4 Generating Relations',
          latex: 'q_i = -\\frac{\\partial F_3}{\\partial p_i}, \\; P_i = -\\frac{\\partial F_3}{\\partial Q_i} \\qquad\\text{and}\\qquad q_i = -\\frac{\\partial F_4}{\\partial p_i}, \\; Q_i = \\frac{\\partial F_4}{\\partial P_i}',
          context: 'In all four types, the new Hamiltonian is K = H + ∂Fₐ/∂t.',
        },
      ],
    },
    visualExplanation: {
      description:
        'A four-quadrant reference map linking the independent variable pairs and partial derivative signs of $F_1, F_2, F_3$, and $F_4$.',
      diagram: {
        kind: 'hm-generating-functions',
        caption: 'Any smooth F₁, F₂, F₃, or F₄ guarantees a canonical transformation.',
      },
    },
    workedExample: {
      title: 'Harmonic Oscillator Action–Angle Map from F₁(q, θ)',
      problem:
        'Use the Type-1 generating function $F_1(q, \\theta) = \\frac{1}{2}m\\omega q^2 \\cot\\theta$ to express $q$ and $p$ in terms of $(\\theta, I)$.',
      given: ['F_1(q, \\theta) = \\frac{1}{2}m\\omega q^2 \\cot\\theta'],
      steps: [
        {
          explanation: 'Compute $I = P = -\\partial F_1 / \\partial \\theta$ (with $Q = \\theta$).',
          math: 'I = -\\frac{\\partial F_1}{\\partial \\theta} = \\frac{m\\omega q^2}{2\\sin^2\\theta} \\implies q = \\sqrt{\\frac{2I}{m\\omega}}\\sin\\theta',
        },
        {
          explanation: 'Compute $p = \\partial F_1 / \\partial q$ and substitute $q(\\theta, I)$.',
          math: 'p = m\\omega q \\cot\\theta = \\sqrt{2m\\omega I}\\cos\\theta',
        },
      ],
      answer: '$q = \\sqrt{\\frac{2I}{m\\omega}}\\sin\\theta$ and $p = \\sqrt{2m\\omega I}\\cos\\theta$, reducing the oscillator Hamiltonian to $K(I) = \\omega I$.',
    },
    simulationId: 'hm-canonical-action-angle',
    checkYourUnderstanding: {
      prompt: 'Which Type-2 generating function F₂(q, P) produces the identity transformation Q = q, P = p?',
      options: ['F₂(q, P) = Σ qᵢ Pᵢ', 'F₂(q, P) = Σ qᵢ²', 'F₂(q, P) = 0', 'F₂(q, P) = Σ Pᵢ² / 2'],
      correctIndex: 0,
      explanation: 'For F₂ = Σ qᵢ Pᵢ, pᵢ = ∂F₂/∂qᵢ = Pᵢ and Qᵢ = ∂F₂/∂Pᵢ = qᵢ identically.',
    },
    keywords: ['generating functions', 'type 1', 'type 2', 'type 3', 'type 4', '26.14'],
  },
  {
    id: 'hm-liouville-theorem',
    chapterId: 'hamiltonian-mechanics',
    order: 15,
    sectionNumber: '26.15',
    title: "Liouville's theorem",
    shortDescription:
      'The phase-space volume and local phase density ρ(q, p, t) of an ensemble of trajectories are strictly conserved along Hamiltonian flow.',
    conceptIntro:
      'Imagine releasing not just a single particle, but a small patch $\\Omega(0)$ of initial conditions in phase space. As time unfolds, different edges of the patch travel at different speeds, stretching and twisting the shape into filaments—yet Liouville’s theorem proves its total $2n$-dimensional phase volume remains strictly invariant.',
    physicalInterpretation:
      'Because mixed partial derivatives commute, the divergence of the $2n$-dimensional Hamiltonian velocity field vanishes identically. Phase-space probability flows like an incompressible fluid, explaining why dissipation-free classical systems cannot collapse onto lower-dimensional attractors and grounding statistical mechanics.',
    mathematicalFormulation: {
      summary:
        'Zero phase-space divergence implies constant volume $\\int d^nq\\,d^np$ and zero convective derivative of phase-space probability density $\\rho$.',
      equations: [
        {
          label: 'Incompressibility of Hamiltonian Flow',
          latex: '\\nabla_z\\cdot \\dot{z} = \\sum_{i=1}^n \\left(\\frac{\\partial \\dot{q}_i}{\\partial q_i} + \\frac{\\partial \\dot{p}_i}{\\partial p_i}\\right) = \\sum_{i=1}^n \\left(\\frac{\\partial^2 H}{\\partial q_i\\partial p_i} - \\frac{\\partial^2 H}{\\partial p_i\\partial q_i}\\right) = 0',
          context: 'Holds even when H(q, p, t) depends explicitly on time t!',
        },
        {
          label: 'Liouville Equation for Phase Density ρ',
          latex: '\\frac{d\\rho}{dt} = \\frac{\\partial \\rho}{\\partial t} + \\{\\rho, H\\} = 0 \\qquad \\Longrightarrow \\qquad \\operatorname{Vol}(\\Omega(t)) = \\operatorname{Vol}(\\Omega(0))',
          context: 'Non-symplectic integrators like Explicit Euler violate this and artificially inflate phase area.',
        },
      ],
    },
    visualExplanation: {
      description:
        'An initial square phase-space patch shears under Hamiltonian flow into a skewed parallelogram of identical area, unlike non-symplectic Euler expansion.',
      diagram: {
        kind: 'hm-liouville-theorem',
        caption: 'Liouville’s theorem: phase-space volume is an exact invariant of Hamiltonian evolution.',
      },
    },
    workedExample: {
      title: 'Why Explicit Euler Violates Liouville’s Theorem on a Harmonic Oscillator',
      problem:
        'For a 1D oscillator ($\\omega = \\sqrt{k/m}$), compute the single-step Jacobian determinant $\\det(M)$ of Explicit Euler versus Symplectic Störmer–Verlet with step $\\Delta t$.',
      given: ['q_{n+1} = q_n + \\Delta t\\frac{p_n}{m}, \\; p_{n+1} = p_n - \\Delta t\\,k q_n \\quad (\\text{Euler})'],
      steps: [
        {
          explanation: 'Write the Explicit Euler step matrix and take its determinant.',
          math: 'M_{\\text{Euler}} = \\begin{pmatrix} 1 & \\Delta t/m \\\\ -k\\Delta t & 1 \\end{pmatrix} \\implies \\det(M_{\\text{Euler}}) = 1 + \\omega^2\\Delta t^2 > 1',
        },
        {
          explanation: 'Factor Symplectic Verlet into shear steps (each with unit diagonal triangular matrix).',
          math: '\\det(M_{\\text{Verlet}}) = 1\\cdot 1\\cdot 1 = 1',
        },
      ],
      answer: 'Explicit Euler inflates phase area every step by $1 + \\omega^2\\Delta t^2$, whereas Symplectic Verlet preserves phase area identically ($\\det M = 1$).',
    },
    simulationId: 'hm-liouville-symplectic',
    checkYourUnderstanding: {
      prompt: 'Does Liouville’s theorem (conservation of phase-space volume) still hold if the Hamiltonian H(q, p, t) depends explicitly on time t?',
      options: [
        'Yes — ∂²H/∂qᵢ∂pᵢ − ∂²H/∂pᵢ∂qᵢ = 0 holds at every instant regardless of time dependence',
        'No — explicit time dependence shrinks phase volume to zero',
        'Only when kinetic energy is zero',
        'Only for free particles',
      ],
      correctIndex: 0,
      explanation: 'Energy H is not conserved when ∂H/∂t ≠ 0, yet phase-space divergence ∇·ż vanishes identically at every t, preserving volume.',
    },
    keywords: ["liouville's theorem", 'incompressible flow', 'phase volume', '26.15'],
  },
  {
    id: 'hm-symplectic-structure',
    chapterId: 'hamiltonian-mechanics',
    order: 16,
    sectionNumber: '26.16',
    title: 'Symplectic structure',
    shortDescription:
      'The skew-symmetric matrix J and symplectic 2-form ω = Σ dqᵢ ∧ dpᵢ that unify Hamilton’s equations, canonical invariants, and numerical symplectic integrators.',
    conceptIntro:
      'Just as Riemannian geometry is built around a symmetric metric tensor measuring lengths and angles, Hamiltonian phase space is built around a non-degenerate skew-symmetric symplectic form $\\omega$ measuring oriented two-dimensional areas. Every canonical transformation preserves this symplectic matrix $J$.',
    physicalInterpretation:
      'Writing Hamilton’s equations in matrix form $\\dot{z} = J\\nabla H$ turns $J$ into a 90° phase-space rotator: it rotates energy gradients perpendicular to themselves, guaranteeing energy conservation and area preservation simultaneously.',
    mathematicalFormulation: {
      summary:
        'A $2n \\times 2n$ Jacobian matrix $M$ represents a canonical transformation if and only if it belongs to the symplectic group $Sp(2n, \\mathbb{R})$.',
      equations: [
        {
          label: 'Symplectic Matrix Form of Hamilton’s Equations',
          latex: '\\dot{z} = J\\,\\nabla_z H, \\qquad J = \\begin{pmatrix} 0 & I_n \\\\ -I_n & 0 \\end{pmatrix}, \\qquad J^T = -J, \\quad J^2 = -I_{2n}',
          context: 'Packs all 2n canonical equations into a single matrix equation.',
        },
        {
          label: 'Symplectic Group & Poincaré Invariants',
          latex: 'M^T J M = J \\quad \\Longleftrightarrow \\quad \\omega = \\sum_{i=1}^n dq_i \\wedge dp_i \\text{ preserved}',
          context: 'Not only total 2n-volume, but every 2D projected phase area ∑ ∬ dqᵢ dpᵢ is preserved (Gromov nonsqueezing).',
        },
      ],
    },
    visualExplanation: {
      description:
        'Block diagram pairing the matrix evolution equation $\\dot{z} = J\\nabla H$ with the symplectic preservation condition $M^T J M = J$.',
      diagram: {
        kind: 'hm-symplectic-structure',
        caption: 'The skew-symmetric matrix J defines symplectic geometry and the canonical group Sp(2n, ℝ).',
      },
    },
    workedExample: {
      title: 'Verifying Symplectic Structure for a 1D Linear Canonical Shear',
      problem:
        'Check whether the transformation $Q = q$, $P = p - \\alpha q$ satisfies $M^T J M = J$.',
      given: ['M = \\begin{pmatrix} 1 & 0 \\\\ -\\alpha & 1 \\end{pmatrix}, \\quad J = \\begin{pmatrix} 0 & 1 \\\\ -1 & 0 \\end{pmatrix}'],
      steps: [
        {
          explanation: 'Compute the product $J M$ first.',
          math: 'J M = \\begin{pmatrix} -\\alpha & 1 \\\\ -1 & 0 \\end{pmatrix}',
        },
        {
          explanation: 'Left-multiply by $M^T = \\begin{pmatrix} 1 & -\\alpha \\\\ 0 & 1 \\end{pmatrix}$.',
          math: 'M^T J M = \\begin{pmatrix} -\\alpha + \\alpha & 1 \\\\ -1 & 0 \\end{pmatrix} = \\begin{pmatrix} 0 & 1 \\\\ -1 & 0 \\end{pmatrix} = J',
        },
      ],
      answer: '$M^T J M = J$ identically for every $\\alpha$, proving the shear is symplectic and canonical.',
    },
    simulationId: 'hm-liouville-symplectic',
    checkYourUnderstanding: {
      prompt: 'Which matrix equation characterizes the Jacobian M of any canonical transformation?',
      options: ['Mᵀ J M = J', 'Mᵀ M = I', 'M J = 0', 'det(M) = 0'],
      correctIndex: 0,
      explanation: 'Preserving the skew-symmetric symplectic form ω requires Mᵀ J M = J, which automatically implies det(M) = +1.',
    },
    keywords: ['symplectic structure', 'symplectic 2-form', 'matrix J', '26.16'],
  },
  {
    id: 'hm-action-angle',
    chapterId: 'hamiltonian-mechanics',
    order: 17,
    sectionNumber: '26.17',
    title: 'Action-angle variables',
    shortDescription:
      'Canonical coordinates (θ, I) for bound periodic motion in which action I = (1/2π) ∮ p dq is constant and the angle advances linearly at ω(I) = ∂H/∂I.',
    conceptIntro:
      'When a 1-DOF system undergoes periodic libration or rotation, you often want its fundamental oscillation frequency without even solving for $q(t)$ explicitly. Action-angle variables use the closed phase-space loop area $I = \\frac{1}{2\\pi}\\oint p\\,dq$ as the new constant momentum so the transformed Hamiltonian depends only on $I$.',
    physicalInterpretation:
      'Action $I$ measures the adiabatic invariant enclosed by the phase orbit—changing a pendulum’s length slowly preserves $I = E/\\omega$ rather than energy $E$—while angle $\\theta$ sweeps steadily around the circle at frequency $\\omega(I) = dE/dI$.',
    mathematicalFormulation: {
      summary:
        'Using Hamilton’s characteristic function $W(q, I)$ as a Type-2 generating function transforms $H(q, p)$ into $H(I)$, turning periodic dynamics into trivial uniform rotation.',
      equations: [
        {
          label: 'Action Variable & Adiabatic Invariance',
          latex: 'I_k = \\frac{1}{2\\pi}\\oint_{\\gamma_k} \\sum_{i} p_i\\,dq_i, \\qquad \\dot{I}_k = -\\frac{\\partial H}{\\partial \\theta_k} = 0',
          context: 'Constant along every periodic orbit and remains nearly constant under slow parameter drifts.',
        },
        {
          label: 'Uniform Angle Evolution & Frequency',
          latex: '\\dot{\\theta}_k = \\frac{\\partial H(I)}{\\partial I_k} = \\omega_k(I) \\implies \\theta_k(t) = \\omega_k(I)\\,t + \\theta_{k,0}',
          context: 'Yields exact nonlinear oscillation frequency ω(I) directly from E(I) without finding q(t).',
        },
      ],
    },
    visualExplanation: {
      description:
        'A closed loop enclosing phase area $2\\pi I$ maps to a straight horizontal trajectory $I = \\text{const}$ advancing uniformly along angle $\\theta$.',
      diagram: {
        kind: 'hm-action-angle',
        caption: 'Action-angle variables flatten closed oscillations into straight horizontal flow at constant I.',
      },
    },
    workedExample: {
      title: 'Computing Period and Frequency of a Particle in a Infinite Box',
      problem:
        'A particle of mass $m$ bounces elastically between rigid walls at $x = 0$ and $x = L$ with energy $E$. Find its action $I(E)$ and bounce frequency $\\omega(I) = dE/dI$.',
      given: ['p = \\pm\\sqrt{2mE} \\text{ over } x \\in [0, L]'],
      steps: [
        {
          explanation: 'Integrate $p\\,dx$ across a complete round trip ($0 \\to L$ with $+p$, $L \\to 0$ with $-p$).',
          math: 'I = \\frac{1}{2\\pi}\\oint p\\,dx = \\frac{2L\\sqrt{2mE}}{2\\pi} = \\frac{L\\sqrt{2mE}}{\\pi}',
        },
        {
          explanation: 'Invert for $E(I)$ and differentiate with respect to $I$.',
          math: 'E(I) = \\frac{\\pi^2 I^2}{2mL^2} \\implies \\omega(I) = \\frac{dE}{dI} = \\frac{\\pi^2 I}{mL^2} = \\frac{\\pi v}{L}',
        },
      ],
      answer: '$I = \\frac{L\\sqrt{2mE}}{\\pi}$ and $\\omega = \\frac{\\pi v}{L}$, matching $T = \\frac{2\\pi}{\\omega} = \\frac{2L}{v}$ without integrating $x(t)$.',
    },
    simulationId: 'hm-canonical-action-angle',
    checkYourUnderstanding: {
      prompt: 'For a 1D simple harmonic oscillator of energy E and natural frequency ω₀, what does the action variable I = (1/2π) ∮ p dq equal?',
      options: ['E / ω₀', '2π E ω₀', '½ m ω₀²', 'E · ω₀'],
      correctIndex: 0,
      explanation: 'The ellipse of semi-axes √(2E/k) and √(2mE) has phase area π·(2E/ω₀) = 2π(E/ω₀), so I = E/ω₀.',
    },
    keywords: ['action-angle variables', 'adiabatic invariant', 'nonlinear frequency', '26.17'],
  },
  {
    id: 'hm-integrable-systems',
    chapterId: 'hamiltonian-mechanics',
    order: 18,
    sectionNumber: '26.18',
    title: 'Integrable systems',
    shortDescription:
      'Systems possessing n independent conserved quantities in involution ({Fᵢ, Fⱼ} = 0) whose bounded motion is confined to invariant n-tori.',
    conceptIntro:
      'When can a complicated $n$-DOF Hamiltonian system be solved completely by quadratures without numerical guesswork or chaos? The Liouville–Arnold theorem gives the exact answer: whenever $n$ independent constants of motion mutually commute under Poisson brackets ($\\{F_i, F_j\\} = 0$).',
    physicalInterpretation:
      'In a 2-DOF integrable system like a central Kepler orbit or an isotropic oscillator, trajectories cannot wander chaotically through 4D phase space—they wind cleanly across the surface of a 2D donut (invariant torus $T^2$), executing quasi-periodic or closed periodic motion.',
    mathematicalFormulation: {
      summary:
        'Having $n$ independent functions in involution slices $2n$-dimensional phase space down into $n$-dimensional level manifolds diffeomorphic to $n$-tori $T^n$.',
      equations: [
        {
          label: 'Liouville Integrability Criterion',
          latex: '\\{F_i, F_j\\} = 0 \\quad \\forall\\, i, j \\in \\{1, \\dots, n\\}, \\qquad F_1 = H',
          context: 'Gradients ∇F₁, …, ∇Fₙ must be linearly independent almost everywhere on the invariant manifold.',
        },
        {
          label: 'Torus Quasi-Periodic Flow',
          latex: '\\theta_k(t) = \\omega_k(I)\\,t + \\theta_{k,0} \\pmod{2\\pi}, \\qquad k = 1, \\dots, n',
          context: 'Orbits close iff frequency ratios ωᵢ/ωⱼ are rational; otherwise they cover the torus densely.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Phase trajectories of a 2-DOF integrable system wind smoothly across an invariant 2-torus $T^2$ parameterized by action-angle loops.',
      diagram: {
        kind: 'hm-integrable-systems',
        caption: 'Commuting invariants {Fᵢ, Fⱼ} = 0 confine trajectories to nested n-tori (Liouville–Arnold theorem).',
      },
    },
    workedExample: {
      title: 'Counting Commuting Invariants for Central Force Motion in 3D',
      problem:
        'A particle moves in a 3D central potential $U(r)$. Although all three components of $\\mathbf{L}$ are conserved, can $(H, L_x, L_y, L_z)$ serve as 3 commuting invariants in involution?',
      given: ['n = 3 \\text{ degrees of freedom}', '\\{L_x, L_y\\} = L_z \\neq 0'],
      steps: [
        {
          explanation: 'Check pairwise Poisson brackets among $L_x, L_y, L_z$: they do not commute with one another.',
          math: '\\{L_x, L_y\\} = L_z \\neq 0',
        },
        {
          explanation: 'Replace $(L_x, L_y)$ by the scalar squared magnitude $L^2 = L_x^2 + L_y^2 + L_z^2$, which commutes with every component.',
          math: '\\{H, L^2\\} = \\{H, L_z\\} = \\{L^2, L_z\\} = 0',
        },
      ],
      answer: 'Using the commuting triplet $(H, L^2, L_z)$ satisfies Liouville integrability ($n = 3$ commuting invariants), whereas $(L_x, L_y, L_z)$ do not commute pairwise.',
    },
    simulationId: 'hm-canonical-action-angle',
    checkYourUnderstanding: {
      prompt: 'According to the Liouville–Arnold theorem, what geometric shape does any compact connected level surface of n commuting invariants form?',
      options: ['An n-dimensional torus Tⁿ', 'A single isolated point', 'An expanding chaotic strange attractor', 'An infinite hyperbola'],
      correctIndex: 0,
      explanation: 'n commuting tangent vector fields span a compact connected manifold diffeomorphic to the n-torus Tⁿ.',
    },
    keywords: ['integrable systems', 'liouville-arnold', 'involution', 'invariant torus', '26.18'],
  },
  {
    id: 'hm-applications',
    chapterId: 'hamiltonian-mechanics',
    order: 19,
    sectionNumber: '26.19',
    title: 'Applications of Hamiltonian mechanics',
    shortDescription:
      'From symplectic planetary integrators and accelerator optics to statistical ensembles and Dirac’s bridge to quantum mechanics.',
    conceptIntro:
      'Far from being a mere rewrite of Newton’s laws, Hamiltonian mechanics is the working language of theoretical physics and modern scientific computation. Whenever energy drift, phase-space preservation, or quantization matters, engineers and physicists formulate the problem via a Hamiltonian.',
    physicalInterpretation:
      'Symplectic integrators simulate billion-year solar system stability without artificial energy runaway; accelerator physicists transport charged particle beams using transfer matrices satisfying $M^T J M = J$; and quantum mechanics promotes classical brackets directly into operator commutators.',
    mathematicalFormulation: {
      summary:
        'Hamiltonian structure underpins symplectic numerical integration, Liouville statistical ensembles, and canonical quantization.',
      equations: [
        {
          label: 'Dirac Quantization Correspondence',
          latex: '\\{A, B\\}_{\\text{PB}} \\;\\longmapsto\\; \\frac{1}{i\\hbar}[\\hat{A}, \\hat{B}], \\qquad \\{q_j, p_k\\} = \\delta_{jk} \\;\\mapsto\\; [\\hat{q}_j, \\hat{p}_k] = i\\hbar\\delta_{jk}',
          context: 'Heisenberg’s equation of motion iℏ dÂ/dt = [Â, Ĥ] mirrors df/dt = {f, H}.',
        },
        {
          label: 'Bohr–Sommerfeld & Statistical Partition Bridge',
          latex: '\\oint p\\,dq = 2\\pi I = n h, \\qquad \\rho_{\\text{Gibbs}}(q, p) = \\frac{1}{Z}e^{-\\beta H(q, p)}',
          context: 'Quantizes classical action variables and expresses equilibrium ensembles strictly in terms of H.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Three pillars of modern Hamiltonian applications: symplectic numerical simulation, statistical phase ensembles, and canonical quantization.',
      diagram: {
        kind: 'hm-applications',
        caption: 'Hamiltonian structure powers symplectic integrators, statistical mechanics, and quantum mechanics.',
      },
    },
    workedExample: {
      title: 'Quantizing Action Variables for the Harmonic Oscillator',
      problem:
        'Apply the Bohr–Sommerfeld quantization rule $\\oint p\\,dq = (n + \\frac{1}{2})h$ (equivalently $I = (n + \\frac{1}{2})\\hbar$) to the classical action-angle Hamiltonian $H(I) = \\omega I$.',
      given: ['H(I) = \\omega I', 'I_n = \\left(n + \\frac{1}{2}\\right)\\hbar'],
      steps: [
        {
          explanation: 'Substitute the quantized action $I_n$ directly into $H(I)$.',
          math: 'E_n = \\omega I_n = \\hbar\\omega\\left(n + \\frac{1}{2}\\right)',
        },
      ],
      answer: '$E_n = \\hbar\\omega(n + \\frac{1}{2})$, reproducing the exact quantum harmonic oscillator spectrum directly from classical action-angle variables.',
    },
    simulationId: 'hm-liouville-symplectic',
    checkYourUnderstanding: {
      prompt: 'Why do long-duration planetary orbit simulations rely on symplectic integrators (such as Störmer–Verlet) rather than standard Explicit Euler or non-symplectic Runge–Kutta?',
      options: [
        'Symplectic integrators preserve det(M) = 1 and a nearby shadow Hamiltonian, preventing secular energy drift',
        'Symplectic integrators ignore gravitational attraction',
        'Explicit Euler forces energy to remain zero',
        'Symplectic integrators always require infinite time steps',
      ],
      correctIndex: 0,
      explanation: 'Preserving symplectic structure ensures bounded oscillatory energy error over millions of orbits instead of monotonic spiral drift.',
    },
    keywords: ['applications', 'symplectic integrator', 'quantization', 'statistical mechanics', '26.19'],
  },
];
