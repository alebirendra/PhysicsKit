import type { TopicItem } from '../../../../types/physics';

export const LAGRANGIAN_MECHANICS_TOPICS: TopicItem[] = [
  {
    id: 'lm-generalized-coordinates',
    chapterId: 'lagrangian-mechanics',
    order: 1,
    sectionNumber: '24.1',
    title: 'Generalized coordinates',
    shortDescription:
      'Any set of independent scalar parameters q₁, q₂, …, q_f (angles, arc lengths, areas, or coordinates) that uniquely specify the instantaneous configuration of a constrained system.',
    conceptIntro:
      'Cartesian coordinates $(x_i, y_i, z_i)$ are often clumsy when rigid rods, hinges, tracks, or surfaces restrict motion. Instead, generalized coordinates $q_1, q_2, \\dots, q_f$ parameterize the allowed configurations directly, eliminating redundant geometric constraints from the outset.',
    physicalInterpretation:
      'A planar pendulum moves along a circular arc of radius $l$: instead of carrying both $x$ and $y$ linked by $x^2 + y^2 = l^2$, a single angle $q_1 = \\theta$ completely describes its physical state with zero redundant variables.',
    mathematicalFormulation: {
      summary:
        'Each particle’s Cartesian position $\\mathbf{r}_i$ is expressed as a smooth transformation of the $f$ generalized coordinates and possibly explicit time $t$.',
      equations: [
        {
          label: 'Coordinate Transformation Equations',
          latex: '\\mathbf{r}_i = \\mathbf{r}_i(q_1, q_2, \\dots, q_f, t), \\quad i = 1, \\dots, N',
          context: 'Replaces 3N Cartesian coordinates with f = 3N − k independent parameters for holonomic constraints.',
        },
        {
          label: 'Pendulum Example Mapping',
          latex: 'x = l\\sin\\theta, \\qquad y = -l\\cos\\theta',
          context: 'Automatically satisfies x² + y² = l² for every value of generalized coordinate θ.',
        },
      ],
    },
    visualExplanation: {
      description:
        'One scalar angle $\\theta$ sweeps the pendulum bob along its constrained circle while $(x, y)$ remain locked by $x^2 + y^2 = l^2$.',
      diagram: {
        kind: 'lm-generalized-coordinates',
        caption: 'Generalized coordinate θ automatically satisfies the rod-length constraint.',
      },
    },
    workedExample: {
      title: 'Choosing Generalized Coordinates for a Slider-Crank Mechanism',
      problem:
        'A crank of radius $r_1 = 0.5\\text{ m}$ rotates at angle $\\theta$ and drives a connecting rod of length $r_2 = 1.5\\text{ m}$ pushing a piston at position $x$ along the horizontal axis. Express $x$ strictly in terms of the single generalized coordinate $q_1 = \\theta$.',
      given: ['r_1 = 0.5\\text{ m}', 'r_2 = 1.5\\text{ m}', 'q_1 = \\theta'],
      steps: [
        {
          explanation: 'Locate the crank pin at $(r_1\\cos\\theta, r_1\\sin\\theta)$ and apply the rod length constraint.',
          math: '(x - r_1\\cos\\theta)^2 + (0 - r_1\\sin\\theta)^2 = r_2^2',
        },
        {
          explanation: 'Solve for the forward piston branch $x > r_1\\cos\\theta$.',
          math: 'x(\\theta) = r_1\\cos\\theta + \\sqrt{r_2^2 - r_1^2\\sin^2\\theta}',
        },
      ],
      answer: 'At $\\theta = 90^\\circ$, $x = 0 + \\sqrt{2.25 - 0.25} = \\sqrt{2} \\approx 1.414\\text{ m}$ with 1 generalized coordinate.',
    },
    simulationId: 'lm-coords-virtual-work',
    checkYourUnderstanding: {
      prompt: 'Must every generalized coordinate $q_j$ carry units of length (meters)?',
      options: [
        'No—angles, dimensionless ratios, areas, or electric charges can serve as generalized coordinates',
        'Yes, otherwise kinetic energy cannot be computed',
        'Only Cartesian distances are allowed in Newton’s laws',
        'Generalized coordinates must always be time-independent constants',
      ],
      correctIndex: 0,
      explanation: 'Any independent parameter uniquely indexing configurations (angles, lengths, flux) is valid as long as its conjugate Q_j gives work Q_j δq_j in Joules.',
    },
    keywords: ['generalized coordinates', 'transformation', 'slider crank', '24.1'],
  },
  {
    id: 'lm-degrees-of-freedom',
    chapterId: 'lagrangian-mechanics',
    order: 2,
    sectionNumber: '24.2',
    title: 'Degrees of freedom',
    shortDescription:
      'The minimum number f = 3N − k of independent generalized coordinates needed to specify every kinematically admissible configuration.',
    conceptIntro:
      'An unconstrained system of $N$ point particles in 3D requires $3N$ spatial coordinates. Every independent holonomic constraint equation $f_\\alpha(\\mathbf{r}_1, \\dots, \\mathbf{r}_N, t) = 0$ removes one degree of freedom, leaving $f = 3N - k$ true degrees of freedom (DOF).',
    physicalInterpretation:
      'A free rigid dumbbell of two masses separated by fixed distance $l$ has $3(2) - 1 = 5$ DOF ($3$ center-of-mass translations plus $2$ orientation angles). Adding planar motion restricts $z_1 = z_2 = 0$, leaving $3$ DOF.',
    mathematicalFormulation: {
      summary:
        'Degree-of-freedom counting counts spatial variables minus independent integrable constraints.',
      equations: [
        {
          label: 'Holonomic DOF Formula',
          latex: 'f = 3N - k_{\\text{hol}}',
          context: 'Number of independent equations of motion in unconstrained Lagrangian form.',
        },
        {
          label: 'Differential (Nonholonomic) Note',
          latex: 'f_{\\text{conf}} = 3N - k_{\\text{hol}} > f_{\\text{vel}} = 3N - k_{\\text{hol}} - k_{\\text{nh}}',
          context: 'Nonholonomic constraints reduce allowed instantaneous velocities without eliminating configuration coordinates.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Each independent rigid link or surface constraint eliminates one coordinate from the initial $3N$ pool.',
      diagram: {
        kind: 'lm-degrees-of-freedom',
        caption: 'DOF counting shrinks 3N variables down to independent physical modes f = 3N − k.',
      },
    },
    workedExample: {
      title: 'Counting DOF for Two Beads Connected by a Rigid Rod on Two Wires',
      problem:
        'Suppose 2 particles move on a vertical plane ($xy$) and are joined by a massless rigid rod of length $d$, with particle 1 also sliding strictly on the $x$-axis ($y_1 = 0$). Compute the system’s degrees of freedom $f$.',
      given: ['N = 2', 'z_1 = 0, z_2 = 0', 'y_1 = 0', '(x_2 - x_1)^2 + y_2^2 = d^2'],
      steps: [
        {
          explanation: 'Start with $3N = 6$ total 3D coordinates.',
          math: '3N = 6',
        },
        {
          explanation: 'Subtract $k = 4$ independent holonomic constraints: $z_1 = 0$, $z_2 = 0$, $y_1 = 0$, and rod length $d$.',
          math: 'f = 6 - 4 = 2 \\quad (\\text{e.g., } q_1 = x_1,\\; q_2 = \\theta)',
        },
      ],
      answer: 'The system has $f = 2$ degrees of freedom ($x_1$ and rod angle $\\theta$).',
    },
    simulationId: 'lm-coords-virtual-work',
    checkYourUnderstanding: {
      prompt: 'How many degrees of freedom does a planar double pendulum moving in the vertical $xy$-plane have?',
      options: ['2', '4', '3', '6'],
      correctIndex: 0,
      explanation: 'With N = 2 particles, z₁ = z₂ = 0 (2 constraints) plus two fixed rod lengths (2 constraints) leave f = 6 − 4 = 2 DOF (θ₁, θ₂).',
    },
    keywords: ['degrees of freedom', 'holonomic counting', '3N-k', '24.2'],
  },
  {
    id: 'lm-configuration-space',
    chapterId: 'lagrangian-mechanics',
    order: 3,
    sectionNumber: '24.3',
    title: 'Configuration space',
    shortDescription:
      'The f-dimensional geometric manifold Q whose single point q(t) = (q₁, …, q_f) tracks the simultaneous positions of all N particles.',
    conceptIntro:
      'Instead of watching $N$ separate dots swarm through 3D physical space, analytical mechanics collapses the entire system’s instantaneous snapshot into a **single point** $\\mathbf{q}(t) = (q_1(t), \\dots, q_f(t))$ traveling along a trajectory in $f$-dimensional **configuration space** $Q$.',
    physicalInterpretation:
      'Two coupled pendulums each swing through circles $S^1$. Their joint configuration space is the Cartesian product $S^1 \\times S^1 = T^2$—a two-dimensional torus—and its physical history is simply one curve winding across that doughnut.',
    mathematicalFormulation: {
      summary:
        'A mechanical evolution corresponds to a single parameterized curve $\\gamma: [t_1, t_2] \\to Q$ inside configuration space.',
      equations: [
        {
          label: 'Configuration Vector',
          latex: '\\mathbf{q}(t) = \\bigl(q_1(t),\\, q_2(t),\\, \\dots,\\, q_f(t)\\bigr) \\in Q',
          context: 'Each coordinate axis or manifold parameter represents one degree of freedom.',
        },
        {
          label: 'Double Pendulum Manifold',
          latex: 'Q = S^1 \\times S^1 = T^2',
          context: 'Periodic angles θ₁, θ₂ identify opposite edges, forming a flat 2-torus.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Multiple particles in 3D space compress into one moving state point $\\mathbf{q}(t)$ gliding across configuration manifold $Q$.',
      diagram: {
        kind: 'lm-configuration-space',
        caption: 'Two physical angles (θ₁, θ₂) trace one trajectory across configuration torus T².',
      },
    },
    workedExample: {
      title: 'Topology of a Spherical Pendulum Configuration Space',
      problem:
        'Identify the dimension and geometric manifold $Q$ of a pendulum free to swing in full 3D space at fixed rod length $l$.',
      given: ['N = 1', 'x^2 + y^2 + z^2 = l^2'],
      steps: [
        {
          explanation: 'One particle in 3D subjected to $k = 1$ holonomic sphere constraint leaves $f = 3 - 1 = 2$ DOF.',
          math: 'q_1 = \\theta \\in [0, \\pi], \\qquad q_2 = \\phi \\in [0, 2\\pi)',
        },
        {
          explanation: 'All reachable states form the surface of a 2-sphere of radius $l$.',
          math: 'Q = S^2 \\quad (\\text{dimension } 2)',
        },
      ],
      answer: 'Configuration space is the 2-dimensional sphere $S^2$.',
    },
    simulationId: 'lm-coords-virtual-work',
    checkYourUnderstanding: {
      prompt: 'In configuration space $Q$ of dimension $f$, how many points represent the positions of all $N$ particles at instant $t$?',
      options: ['Exactly 1 point q(t)', 'N points', '3N points', 'f² points'],
      correctIndex: 0,
      explanation: 'Configuration space encodes the entire N-particle geometry as one single point q(t) ∈ Q.',
    },
    keywords: ['configuration space', 'manifold', 'torus', '24.3'],
  },
  {
    id: 'lm-generalized-velocities',
    chapterId: 'lagrangian-mechanics',
    order: 4,
    sectionNumber: '24.4',
    title: 'Generalized velocities',
    shortDescription:
      'Time derivatives q̇ⱼ = dqⱼ/dt spanning tangent space TQ; kinetic energy becomes a quadratic form in q̇ⱼ with configuration-dependent coefficients.',
    conceptIntro:
      'Differentiating $\\mathbf{r}_i(q_1, \\dots, q_f, t)$ with respect to time expresses each particle’s spatial velocity $\\mathbf{v}_i = \\dot{\\mathbf{r}}_i$ linearly in the **generalized velocities** $\\dot{q}_j$, establishing the key chain-rule identity (“cancellation of dots”) used to derive Lagrange’s equations.',
    physicalInterpretation:
      'Notice that $\\mathbf{v}_i$ depends on both position $\\mathbf{q}$ (through basis vectors $\\partial\\mathbf{r}_i/\\partial q_j$) and rates $\\dot{\\mathbf{q}}$. Thus kinetic energy $T = \\frac{1}{2}\\sum m_i|\\mathbf{v}_i|^2$ generally mixes $q$ and $\\dot{q}$ (for instance $\\frac{1}{2}m(\\dot{r}^2 + r^2\\dot{\\theta}^2)$).',
    mathematicalFormulation: {
      summary:
        'Spatial velocities and kinetic energy inherit an explicit tangent structure on $TQ$.',
      equations: [
        {
          label: 'Chain-Rule Velocity & Dot Cancellation',
          latex: '\\mathbf{v}_i = \\sum_{j=1}^f \\frac{\\partial\\mathbf{r}_i}{\\partial q_j}\\dot{q}_j + \\frac{\\partial\\mathbf{r}_i}{\\partial t} \\implies \\frac{\\partial\\mathbf{v}_i}{\\partial\\dot{q}_j} = \\frac{\\partial\\mathbf{r}_i}{\\partial q_j}',
          context: 'Crucial identity converting Cartesian kinematics directly to generalized coordinates.',
        },
        {
          label: 'Kinetic Energy Quadratic Decomposition',
          latex: 'T = T_2 + T_1 + T_0 = \\frac{1}{2}\\sum_{j,k} M_{jk}(q,t)\\dot{q}_j\\dot{q}_k + \\sum_j a_j(q,t)\\dot{q}_j + T_0(q,t)',
          context: 'For time-independent (scleronomic) constraints, T = T₂ is purely quadratic in q̇.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Each tangent vector $\\partial\\mathbf{r}/\\partial q_j$ scales by $\\dot{q}_j$ to build the physical velocity vector $\\dot{\\mathbf{r}}$.',
      diagram: {
        kind: 'lm-generalized-velocities',
        caption: 'Generalized velocity decomposition and the ∂ṙ/∂q̇ⱼ = ∂r/∂qⱼ identity.',
      },
    },
    workedExample: {
      title: 'Computing Kinetic Energy of a Moving Bead on a Whirling Hoop',
      problem:
        'A bead of mass $m$ slides at polar angle $\\theta(t)$ along a circular wire hoop of radius $R$ that rotates at constant angular speed $\\omega$ about a vertical diameter. Compute $T(\\theta, \\dot{\\theta})$.',
      given: ['q_1 = \\theta', '\\phi(t) = \\omega t', 'R = \\text{const}'],
      steps: [
        {
          explanation: 'Write spherical velocity squared $v^2 = R^2\\dot{\\theta}^2 + R^2\\sin^2\\theta\\,\\dot{\\phi}^2$.',
          math: 'T = \\frac{1}{2}m\\bigl(R^2\\dot{\\theta}^2 + R^2\\omega^2\\sin^2\\theta\\bigr)',
        },
        {
          explanation: 'Identify the quadratic $T_2$ term and configuration-induced centrifugal $T_0(\\theta)$ term.',
          math: 'T_2 = \\frac{1}{2}mR^2\\dot{\\theta}^2, \\qquad T_0(\\theta) = \\frac{1}{2}mR^2\\omega^2\\sin^2\\theta',
        },
      ],
      answer: '$T = \\frac{1}{2}mR^2\\dot{\\theta}^2 + \\frac{1}{2}mR^2\\omega^2\\sin^2\\theta$ (rheonomic $T_0 \\neq 0$).',
    },
    simulationId: 'lm-coords-virtual-work',
    checkYourUnderstanding: {
      prompt: 'When constraints are independent of explicit time ($\\partial\\mathbf{r}_i/\\partial t = \\mathbf{0}$), how does kinetic energy $T$ depend on $\\dot{q}$?',
      options: [
        '$T$ is a homogeneous quadratic function of the generalized velocities ($T = T_2$)',
        '$T$ is linear in $\\dot{q}$',
        '$T$ depends only on $q$, never on $\\dot{q}$',
        '$T$ contains cubic velocity terms $\\dot{q}^3$',
      ],
      correctIndex: 0,
      explanation: 'Without explicit ∂r_i/∂t terms, v_i is purely linear in q̇, so |v_i|² contains only degree-2 products q̇_j q̇_k.',
    },
    keywords: ['generalized velocity', 'dot cancellation', 'kinetic energy', '24.4'],
  },
  {
    id: 'lm-generalized-momentum',
    chapterId: 'lagrangian-mechanics',
    order: 5,
    sectionNumber: '24.5',
    title: 'Generalized momentum',
    shortDescription:
      'Conjugate canonical momentum pⱼ = ∂L/∂q̇ⱼ unifying linear momentum, angular momentum, and electromagnetic field momentum qA.',
    conceptIntro:
      'In Lagrangian mechanics, the **generalized (conjugate/canonical) momentum** paired with coordinate $q_j$ is defined uniformly as $p_j = \\partial L/\\partial\\dot{q}_j$. Depending on $q_j$, $p_j$ automatically recovers ordinary linear momentum, axial angular momentum, or velocity-modified field momentum.',
    physicalInterpretation:
      'For linear coordinate $x$, $p_x = m\\dot{x}$; for polar angle $\\theta$, $p_\\theta = mr^2\\dot{\\theta}$ (angular momentum); for a charge moving in magnetic vector potential $\\mathbf{A}$, $p_j = m v_j + q A_j$ differs from mechanical momentum $m\\mathbf{v}$.',
    mathematicalFormulation: {
      summary:
        'Canonical momentum pairs every coordinate $q_j$ with a dual dynamical variable $p_j$.',
      equations: [
        {
          label: 'Canonical Conjugate Momentum',
          latex: 'p_j \\equiv \\frac{\\partial L}{\\partial\\dot{q}_j}',
          context: 'Always defined relative to the Lagrangian L(q, q̇, t), not merely kinetic energy T.',
        },
        {
          label: 'Polar & Electromagnetic Examples',
          latex: 'p_\\theta = mr^2\\dot{\\theta}, \\qquad \\mathbf{p}_{\\text{EM}} = m\\mathbf{v} + q\\mathbf{A}',
          context: 'In a magnetic field, canonical momentum includes the gauge-dependent vector potential qA.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Taking $\\partial L/\\partial\\dot{q}_j$ turns translational speed into linear momentum, angular speed into angular momentum, and field coupling into $q\\mathbf{A}$.',
      diagram: {
        kind: 'lm-generalized-momentum',
        caption: 'Single operator ∂L/∂q̇ⱼ produces linear, angular, and canonical EM momenta.',
      },
    },
    workedExample: {
      title: 'Canonical Momentum of a Bead in Polar Coordinates',
      problem:
        'Given a particle of mass $m$ in a central potential $U(r)$ with Lagrangian $L = \\frac{1}{2}m(\\dot{r}^2 + r^2\\dot{\\theta}^2) - U(r)$, find $p_r$ and $p_\\theta$.',
      given: ['L = \\frac{1}{2}m(\\dot{r}^2 + r^2\\dot{\\theta}^2) - U(r)'],
      steps: [
        {
          explanation: 'Differentiate $L$ with respect to $\\dot{r}$ holding $r, \\theta, \\dot{\\theta}$ fixed.',
          math: 'p_r = \\frac{\\partial L}{\\partial\\dot{r}} = m\\dot{r}',
        },
        {
          explanation: 'Differentiate $L$ with respect to $\\dot{\\theta}$.',
          math: 'p_\\theta = \\frac{\\partial L}{\\partial\\dot{\\theta}} = m r^2 \\dot{\\theta} = L_z',
        },
      ],
      answer: '$p_r = m\\dot{r}$ (radial momentum) and $p_\\theta = mr^2\\dot{\\theta}$ (z-component of angular momentum).',
    },
    simulationId: 'lm-cyclic-energy-em',
    checkYourUnderstanding: {
      prompt: 'When the potential $U(q, \\dot{q})$ depends linearly on velocity (as in electromagnetism), which statement is true about canonical momentum $p_j = \\partial L/\\partial\\dot{q}_j$?',
      options: [
        '$p_j = \\partial T/\\partial\\dot{q}_j - \\partial U/\\partial\\dot{q}_j$ differs from kinetic momentum',
        '$p_j$ always equals $m\\dot{q}_j$',
        '$p_j$ vanishes identically',
        '$p_j$ equals $-\\partial U/\\partial q_j$',
      ],
      correctIndex: 0,
      explanation: 'Since L = T − U, differentiating with respect to q̇_j picks up −∂U/∂q̇_j in addition to kinetic momentum.',
    },
    keywords: ['generalized momentum', 'canonical momentum', 'conjugate momentum', '24.5'],
  },
  {
    id: 'lm-generalized-forces',
    chapterId: 'lagrangian-mechanics',
    order: 6,
    sectionNumber: '24.6',
    title: 'Generalized forces',
    shortDescription:
      'Projection Qⱼ = Σ Fᵢ · (∂rᵢ/∂qⱼ) mapping physical force vectors onto generalized coordinates so Qⱼ δqⱼ always yields virtual work in Joules.',
    conceptIntro:
      'To express Newtonian dynamics inside curved or angular coordinates $q_j$, applied forces $\\mathbf{F}_i$ are projected along the tangent directions $\\partial\\mathbf{r}_i/\\partial q_j$ to form **generalized forces** $Q_j$.',
    physicalInterpretation:
      'If $q_1 = \\theta$ is an angle in radians, then $Q_\\theta$ is a **torque** in $\\text{N}\\cdot\\text{m}$ so that $Q_\\theta \\,\\delta\\theta$ equals work in Joules! When forces derive from a potential $U(q)$, $Q_j = -\\partial U/\\partial q_j$.',
    mathematicalFormulation: {
      summary:
        'Virtual work $\\delta W$ defines $Q_j$ uniquely by projecting applied forces onto coordinate variations.',
      equations: [
        {
          label: 'Generalized Force Definition',
          latex: 'Q_j = \\sum_{i=1}^N \\mathbf{F}_i^{(a)} \\cdot \\frac{\\partial\\mathbf{r}_i}{\\partial q_j}',
          context: 'Constraint forces drop out automatically when constraints are ideal (workless).',
        },
        {
          label: 'Conservative Specialization',
          latex: '\\mathbf{F}_i = -\\nabla_i U \\implies Q_j = -\\frac{\\partial U}{\\partial q_j}',
          context: 'Only applied forces not absorbed into U remain in Q_j^{nc}.',
        },
      ],
    },
    visualExplanation: {
      description:
        'A horizontal actuator force $\\mathbf{F}_{\\text{slider}}$ pulls on a slider-crank; projecting through $\\partial x/\\partial\\theta$ produces the crank’s generalized torque $Q_\\theta$.',
      diagram: {
        kind: 'lm-generalized-forces',
        caption: 'Slider force projected via ∂x/∂θ yields generalized crank torque Q_θ.',
      },
    },
    workedExample: {
      title: 'Computing Generalized Torque on a Simple Pendulum under Wind Force',
      problem:
        'A horizontal wind pushes with constant force $\\mathbf{F} = F_0\\hat{\\mathbf{i}}$ on a pendulum bob of length $l$ at angle $\\theta$. Find the generalized force $Q_\\theta$.',
      given: ['\\mathbf{r} = (l\\sin\\theta, -l\\cos\\theta)', '\\mathbf{F} = (F_0, 0)'],
      steps: [
        {
          explanation: 'Compute the tangent vector $\\partial\\mathbf{r}/\\partial\\theta$.',
          math: '\\frac{\\partial\\mathbf{r}}{\\partial\\theta} = (l\\cos\\theta,\\, l\\sin\\theta)',
        },
        {
          explanation: 'Take the dot product $\\mathbf{F} \\cdot (\\partial\\mathbf{r}/\\partial\\theta)$.',
          math: 'Q_\\theta = F_0 l\\cos\\theta',
        },
      ],
      answer: '$Q_\\theta = F_0 l\\cos\\theta\\text{ N}\\cdot\\text{m}$ (maximum at vertical $\\theta=0$, zero when horizontal $\\theta=90^\\circ$).',
    },
    simulationId: 'lm-coords-virtual-work',
    checkYourUnderstanding: {
      prompt: 'If a generalized coordinate $q_1$ has dimensions of area ($\\text{m}^2$), what are the SI units of its conjugate generalized force $Q_1$?',
      options: ['$\\text{N/m}$ (or $\\text{J/m}^2$)', 'Newtons ($\\text{N}$)', 'Joules ($\\text{J}$)', '$\\text{N}\\cdot\\text{m}$'],
      correctIndex: 0,
      explanation: 'Because Q₁ δq₁ must always have dimensions of work (Joules), dividing J by m² yields J/m² = N/m.',
    },
    keywords: ['generalized force', 'virtual work projection', 'torque', '24.6'],
  },
  {
    id: 'lm-virtual-displacement',
    chapterId: 'lagrangian-mechanics',
    order: 7,
    sectionNumber: '24.7',
    title: 'Virtual displacement',
    shortDescription:
      'An infinitesimal, instantaneous (δt = 0) imagined nudge δrᵢ consistent with the constraints frozen at instant t.',
    conceptIntro:
      'Unlike an actual physical step $d\\mathbf{r}_i = \\mathbf{v}_i\\,dt$ that takes time $dt$ while moving walls or time-dependent constraints shift, a **virtual displacement** $\\delta\\mathbf{r}_i$ freezes time ($\\delta t = 0$) and explores all purely geometric shifts permitted by the constraints at that exact instant.',
    physicalInterpretation:
      'Imagine a bead sliding along a wire ring that is itself expanding in radius $R(t)$. During actual time $dt$, the bead moves radially outward with the wire. A virtual displacement $\\delta\\mathbf{r}$, however, freezes $R(t)$ at its instant value so $\\delta\\mathbf{r}$ stays **strictly tangent** to the ring and perpendicular to the wire’s normal force $\\mathbf{N}$.',
    mathematicalFormulation: {
      summary:
        'Setting $\\delta t = 0$ removes $\\partial\\mathbf{r}_i/\\partial t\\,\\delta t$ from coordinate differentials.',
      equations: [
        {
          label: 'Virtual vs. Actual Displacement',
          latex: '\\delta\\mathbf{r}_i = \\sum_{j=1}^f \\frac{\\partial\\mathbf{r}_i}{\\partial q_j}\\delta q_j \\qquad (\\text{with } \\delta t \\equiv 0)',
          context: 'Actual displacement includes + (∂r_i/∂t) dt, whereas virtual displacement omits explicit time shift.',
        },
        {
          label: 'Orthogonality to Ideal Constraints',
          latex: '\\mathbf{f}_{\\alpha}\\cdot \\delta\\mathbf{r}_i = 0 \\quad \\text{even when } \\mathbf{f}_{\\alpha}\\cdot d\\mathbf{r}_i \\neq 0',
          context: 'Normal reaction N stays perpendicular to tangent δr even on moving elevators or expanding rings!',
        },
      ],
    },
    visualExplanation: {
      description:
        'At frozen instant $t$, virtual nudge $\\delta\\mathbf{r}$ slides strictly tangent to the constraint curve at $90^\\circ$ to normal reaction $\\mathbf{N}$.',
      diagram: {
        kind: 'lm-virtual-displacement',
        caption: 'Frozen-time virtual shift δr is perpendicular to ideal constraint force N.',
      },
    },
    workedExample: {
      title: 'Why Moving-Floor Elevators Preserve Zero Virtual Constraint Work',
      problem:
        'A block rests on an elevator floor rising at $z_{\\text{floor}}(t) = v_0 t$. Contrast the actual work $N\\,dz$ done by normal force $N$ against its virtual work $N\\,\\delta z$.',
      given: ['z = z_{\\text{floor}}(t) = v_0 t', '\\delta t = 0'],
      steps: [
        {
          explanation: 'In real time $dt > 0$, the floor carries the block up by $dz = v_0\\,dt$.',
          math: 'dW_N = N\\,dz = N v_0\\,dt \\neq 0',
        },
        {
          explanation: 'In a virtual displacement $\\delta t = 0$, the floor height $z_{\\text{floor}}(t)$ is frozen, forcing $\\delta z = 0$.',
          math: '\\delta W_N = N\\,\\delta z = 0',
        },
      ],
      answer: 'Normal force does nonzero actual work $N v_0\\,dt$ yet **zero virtual work** ($\\delta W_N = 0$).',
    },
    simulationId: 'lm-coords-virtual-work',
    checkYourUnderstanding: {
      prompt: 'What key condition defines a virtual displacement $\\delta\\mathbf{r}_i$ when constraints depend explicitly on time?',
      options: [
        'It occurs instantaneously at frozen time ($\\delta t = 0$) along the constraint surface',
        'It follows the particle’s true velocity over $dt > 0$',
        'It must break all constraints permanently',
        'It always points strictly along acceleration $\\mathbf{a}_i$',
      ],
      correctIndex: 0,
      explanation: 'Freezing t (δt = 0) guarantees δr_i stays tangent to the instantaneous constraint surface and orthogonal to ideal constraint forces.',
    },
    keywords: ['virtual displacement', 'frozen time', 'moving constraints', '24.7'],
  },
  {
    id: 'lm-virtual-work',
    chapterId: 'lagrangian-mechanics',
    order: 8,
    sectionNumber: '24.8',
    title: 'Virtual work',
    shortDescription:
      'Total scalar work δW = Σ Fᵢ · δrᵢ performed during a virtual displacement, separating applied active work from vanishing ideal constraint work.',
    conceptIntro:
      'Projecting total force $\\mathbf{F}_i = \\mathbf{F}_i^{(a)} + \\mathbf{f}_i$ onto a virtual displacement defines **virtual work** $\\delta W$. By postulating smooth, frictionless, rigid connections (**ideal constraints**), unknown internal constraint forces $\\mathbf{f}_i$ perform zero total virtual work: $\\sum \\mathbf{f}_i\\cdot\\delta\\mathbf{r}_i = 0$.',
    physicalInterpretation:
      'Whether two blocks push via a rigid taut rod ($\mathbf{f}_{12} = -\\mathbf{f}_{21}$ while $\\delta\\mathbf{r}_1 = \\delta\\mathbf{r}_2$ along the rod) or a marble presses orthogonally against a smooth bowl, the internal reaction pairs cancel out identically in $\\delta W$.',
    mathematicalFormulation: {
      summary:
        'Virtual work isolates active applied physics cleanly from unknown structural reactions.',
      equations: [
        {
          label: 'Applied vs. Constraint Decomposition',
          latex: '\\delta W = \\sum_{i=1}^N \\mathbf{F}_i^{(a)}\\cdot\\delta\\mathbf{r}_i + \\underbrace{\\sum_{i=1}^N \\mathbf{f}_i\\cdot\\delta\\mathbf{r}_i}_{=\\,0\\text{ (ideal)}} = \\sum_{j=1}^f Q_j\\,\\delta q_j',
          context: 'Only applied forces F_i^(a) survive into generalized virtual work.',
        },
        {
          label: 'Taut Inextensible Rod Pair Cancellation',
          latex: '(\\mathbf{f}_{12}\\cdot\\delta\\mathbf{r}_1 + \\mathbf{f}_{21}\\cdot\\delta\\mathbf{r}_2) = \\mathbf{f}_{12}\\cdot(\\delta\\mathbf{r}_1 - \\delta\\mathbf{r}_2) = 0',
          context: 'Rigid distance constraint |r₁ − r₂| = d guarantees radial component of δ(r₁ − r₂) vanishes.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Applied force projects onto tangent $\\delta\\mathbf{r}$ to generate $\\delta W^{(a)}$, while perpendicular normal reaction $\\mathbf{N}$ leaves $\\mathbf{N}\\cdot\\delta\\mathbf{r} = 0$.',
      diagram: {
        kind: 'lm-virtual-work',
        caption: 'Only applied forces contribute to δW; smooth constraint reactions do zero virtual work.',
      },
    },
    workedExample: {
      title: 'Why Kinetic Friction Is NOT Dropped as an Ideal Constraint Force',
      problem:
        'A block slides along a rough horizontal table under pushing force $P$. Identify which contact force vanishes in $\\delta W$ and which does not.',
      given: ['\\mathbf{N} = N\\hat{\\mathbf{j}}', '\\mathbf{f}_k = -\\mu_k N\\hat{\\mathbf{i}}', '\\delta\\mathbf{r} = \\delta x\\hat{\\mathbf{i}}'],
      steps: [
        {
          explanation: 'Evaluate the virtual work of the normal reaction.',
          math: '\\delta W_N = \\mathbf{N}\\cdot\\delta\\mathbf{r} = (N\\hat{\\mathbf{j}})\\cdot(\\delta x\\hat{\\mathbf{i}}) = 0',
        },
        {
          explanation: 'Evaluate the virtual work of tangential kinetic friction.',
          math: '\\delta W_{f_k} = -\\mu_k N\\,\\delta x \\neq 0',
        },
      ],
      answer: 'Normal reaction $N$ does zero virtual work, whereas dissipative sliding friction $f_k$ acts along $\\delta x$ and must be kept inside $Q_x^{\\text{nc}}$.',
    },
    simulationId: 'lm-coords-virtual-work',
    checkYourUnderstanding: {
      prompt: 'Which internal force contributes ZERO virtual work for all admissible virtual displacements?',
      options: [
        'Smooth normal reaction between a bead and a rigid frictionless track',
        'Sliding kinetic friction along a rough floor',
        'Air drag proportional to velocity',
        'An external magnetic motor torque',
      ],
      correctIndex: 0,
      explanation: 'Frictionless normal forces stay strictly perpendicular to tangent virtual shifts δr, yielding N · δr = 0.',
    },
    keywords: ['virtual work', 'ideal constraints', 'normal force cancellation', '24.8'],
  },
  {
    id: 'lm-principle-virtual-work',
    chapterId: 'lagrangian-mechanics',
    order: 9,
    sectionNumber: '24.9',
    title: 'Principle of virtual work',
    shortDescription:
      'For any system with ideal constraints in static equilibrium, the net virtual work of all applied forces vanishes identically: δW^(a) = 0.',
    conceptIntro:
      'Johann Bernoulli’s **Principle of Virtual Work** converts multi-body statics into a single scalar test: a system with ideal constraints rests in static equilibrium if and only if the virtual work of applied forces vanishes for every kinematically admissible virtual displacement.',
    physicalInterpretation:
      'In a compound lever, scissors jack, or bridge truss, computing every hinge reaction pin-by-pin with Newtonian free-body diagrams is tedious. Virtual work lets you nudge the input handle by $\\delta\\theta$, compute output lift $\\delta y$, and immediately extract mechanical advantage $F_{\\text{out}}/F_{\\text{in}} = \\delta x_{\\text{in}}/\\delta y_{\\text{out}}$.',
    mathematicalFormulation: {
      summary:
        'Equilibrium demands every independent generalized force $Q_j$ vanish individually.',
      equations: [
        {
          label: 'Static Virtual Work Criterion',
          latex: '\\delta W^{(a)} = \\sum_{j=1}^f Q_j\\,\\delta q_j = 0 \\quad \\forall\\,\\delta q_j',
          context: 'Valid when constraints are ideal and reversible (bilateral).',
        },
        {
          label: 'Generalized Equilibrium Equations',
          latex: 'Q_j = 0 \\quad (j = 1, 2, \\dots, f)',
          context: 'Because independent δqⱼ can be varied arbitrarily one by one.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Nudging a pivoted beam by $\\delta\\theta$ makes applied torque balance $F_1 L_1 = F_2 L_2$ emerge with zero mention of pivot load $R = F_1 + F_2$.',
      diagram: {
        kind: 'lm-principle-virtual-work',
        caption: 'Levers reach equilibrium when δW^(a) = (F₁L₁ − F₂L₂)δθ = 0.',
      },
    },
    workedExample: {
      title: 'Mechanical Advantage of an Asymmetric Lever Without Solving Pivot Force',
      problem:
        'A horizontal beam rests on a frictionless fulcrum dividing it into left arm $L_1 = 0.8\\text{ m}$ and right arm $L_2 = 2.4\\text{ m}$. A downward load $F_1 = 90\\text{ N}$ hangs on the left. Find the downward counterweight $F_2$ needed on the right for static equilibrium.',
      given: ['F_1 = 90\\text{ N}', 'L_1 = 0.8\\text{ m}', 'L_2 = 2.4\\text{ m}'],
      steps: [
        {
          explanation: 'Tilt the left end downward by virtual angle $\\delta\\theta$: $\\delta y_1 = +L_1\\delta\\theta$ (down) and $\\delta y_2 = -L_2\\delta\\theta$ (up).',
          math: '\\delta W^{(a)} = F_1(L_1\\delta\\theta) + F_2(-L_2\\delta\\theta) = 0',
        },
        {
          explanation: 'Cancel the arbitrary $\\delta\\theta \\neq 0$ and solve for $F_2$.',
          math: 'F_2 = F_1\\frac{L_1}{L_2} = 90\\times\\frac{0.8}{2.4} = 30\\text{ N}',
        },
      ],
      answer: '$F_2 = 30\\text{ N}$ balances $F_1 = 90\\text{ N}$ with a $3\\times$ mechanical advantage.',
    },
    simulationId: 'lm-coords-virtual-work',
    checkYourUnderstanding: {
      prompt: 'For independent generalized coordinates $q_1, \\dots, q_f$, what does $\\sum_{j=1}^f Q_j\\,\\delta q_j = 0$ imply at static equilibrium?',
      options: [
        'Each generalized force must vanish individually: $Q_j = 0$ for all $j$',
        'Only the sum $Q_1 + \\dots + Q_f$ vanishes',
        'Velocities $\\dot{q}_j$ must grow exponentially',
        'Constraint forces double in magnitude',
      ],
      correctIndex: 0,
      explanation: 'Independence allows setting all δq_k = 0 except a single δq_j ≠ 0, forcing each Q_j = 0 separately.',
    },
    keywords: ['principle of virtual work', 'static equilibrium', 'mechanical advantage', '24.9'],
  },
  {
    id: 'lm-dalemberts-principle',
    chapterId: 'lagrangian-mechanics',
    order: 10,
    sectionNumber: '24.10',
    title: "D'Alembert's principle",
    shortDescription:
      'Rewrites Newton’s second law as dynamic equilibrium Σ(Fᵢ⁽ᵃ⁾ − ṗᵢ) · δrᵢ = 0 by treating −ṗᵢ as an effective inertial force.',
    conceptIntro:
      'Jean le Rond d’Alembert extended the static Principle of Virtual Work to **moving** systems by rearranging Newton’s $\\mathbf{F}_i = \\dot{\\mathbf{p}}_i$ into $\\mathbf{F}_i - \\dot{\\mathbf{p}}_i = \\mathbf{0}$. Treating $-\\dot{\\mathbf{p}}_i$ as a “reversed effective inertial force” eliminates ideal constraint forces dynamically in one stroke.',
    physicalInterpretation:
      'In dynamics, applied forces no longer balance by themselves; instead, applied forces plus reversed inertia $(-m_i\\mathbf{a}_i)$ perform zero virtual work together for every instant configuration nudge $\\delta\\mathbf{r}_i$.',
    mathematicalFormulation: {
      summary:
        'D’Alembert’s equation is the direct differential bridge from Newton’s vector laws to Lagrange’s scalar equations.',
      equations: [
        {
          label: "D'Alembert's Principle",
          latex: '\\sum_{i=1}^N \\bigl(\\mathbf{F}_i^{(a)} - \\dot{\\mathbf{p}}_i\\bigr)\\cdot\\delta\\mathbf{r}_i = 0',
          context: 'Ideal constraint forces f_i · δr_i = 0 vanish automatically even during acceleration.',
        },
        {
          label: 'Transition to Lagrange Identity',
          latex: '\\sum_{i=1}^N \\dot{\\mathbf{p}}_i\\cdot\\frac{\\partial\\mathbf{r}_i}{\\partial q_j} = \\frac{d}{dt}\\left(\\frac{\\partial T}{\\partial\\dot{q}_j}\\right) - \\frac{\\partial T}{\\partial q_j}',
          context: 'Applying the dot-cancellation identity ∂v_i/∂q̇_j = ∂r_i/∂q_j proves Lagrange’s equations!',
        },
      ],
    },
    visualExplanation: {
      description:
        'Every accelerating particle experiences dynamic balance between applied driving force $\\mathbf{F}_i^{(a)}$ and reversed inertia $-\\dot{\\mathbf{p}}_i$ along tangent $\\delta\\mathbf{r}_i$.',
      diagram: {
        kind: 'lm-dalemberts-principle',
        caption: "D'Alembert treats −ṗ as an inertial force balancing applied forces along δr.",
      },
    },
    workedExample: {
      title: "Deriving the Atwood Machine Acceleration via D'Alembert",
      problem:
        'Two masses $m_1 > m_2$ hang over a massless frictionless pulley linked by an inextensible cord ($\\delta y_1 = -\\delta y_2 = \\delta y$, where $y$ measures $m_1$ downward). Find $a = \\ddot{y}$ using D’Alembert’s principle without rope tension $T$.',
      given: ['\\delta y_1 = \\delta y', '\\delta y_2 = -\\delta y', 'a_1 = a,\\; a_2 = -a'],
      steps: [
        {
          explanation: 'Write applied gravity forces minus inertial terms along virtual shift $\\delta y$.',
          math: '(m_1 g - m_1 a)\\delta y + (-m_2 g - m_2 a)(-\\delta y) = 0',
        },
        {
          explanation: 'Wait carefully on signs: $m_2$ moves **upward** when $y$ increases, so upward force $-m_2 g$ and downward reversal of upward inertia give $+ (m_2 g + m_2 a)(-\\delta y)$:',
          math: '\\bigl[(m_1 - m_2)g - (m_1 + m_2)a\\bigr]\\delta y = 0 \\implies a = \\frac{m_1 - m_2}{m_1 + m_2}g',
        },
      ],
      answer: '$a = \\frac{m_1 - m_2}{m_1 + m_2}g$ obtained instantaneously without solving rope tension.',
    },
    simulationId: 'lm-coords-virtual-work',
    checkYourUnderstanding: {
      prompt: 'How does d’Alembert’s principle remove unknown smooth constraint forces from accelerating systems?',
      options: [
        'By projecting $(\\mathbf{F}_i - \\dot{\\mathbf{p}}_i)$ onto virtual displacements $\\delta\\mathbf{r}_i$ where $\\mathbf{f}_i\\cdot\\delta\\mathbf{r}_i = 0$',
        'By assuming accelerations equal zero everywhere',
        'By replacing all masses with massless springs',
        'By adding an artificial friction force',
      ],
      correctIndex: 0,
      explanation: 'Projecting F_i − ṗ_i onto virtual displacements uses f_i · δr_i = 0 so constraint forces vanish even for time-varying motion.',
    },
    keywords: ["d'alembert principle", 'inertial force', 'virtual work dynamics', '24.10'],
  },
  {
    id: 'lm-lagrangian-function',
    chapterId: 'lagrangian-mechanics',
    order: 11,
    sectionNumber: '24.11',
    title: 'Lagrangian function',
    shortDescription:
      'The single scalar function L(q, q̇, t) = T − U encoding the entire dynamical structure of conservative and generalized-potential systems.',
    conceptIntro:
      'For any system whose active forces arise from a potential energy $U(q)$ (or generalized velocity potential $U(q, \\dot{q}, t)$), Joseph-Louis Lagrange condensed all vector forces and accelerations into one scalar difference: $L \\equiv T - U$.',
    physicalInterpretation:
      'Unlike total mechanical energy $E = T + U$, which stays constant along an isolated path, the **Lagrangian** $L = T - U$ measures the lively tension between kinetic drive ($T$) and potential confinement ($U$) at each instant—its time integral $S = \\int L\\,dt$ is Hamilton’s stationary action.',
    mathematicalFormulation: {
      summary:
        'Constructing $L$ requires only expressing two scalar energies in your chosen coordinates $q_j$.',
      equations: [
        {
          label: 'Standard Lagrangian Definition',
          latex: 'L(q_1, \\dots, q_f, \\dot{q}_1, \\dots, \\dot{q}_f, t) \\equiv T(q, \\dot{q}, t) - U(q, \\dot{q}, t)',
          context: 'Scalar invariant independent of Cartesian vs. polar vs. curvilinear basis orientation.',
        },
        {
          label: 'Point-Mass Cartesian Example',
          latex: 'L = \\frac{1}{2}m(\\dot{x}^2 + \\dot{y}^2 + \\dot{z}^2) - U(x, y, z)',
          context: 'Immediately reproduces F = −∇U = m r̈ upon taking derivatives.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Combining kinetic energy $T$ minus potential energy $U$ yields one unified scalar field $L = T - U$ powering all generalized equations of motion.',
      diagram: {
        kind: 'lm-lagrangian-function',
        caption: 'L = T − U acts as a single scalar generator replacing N vector equations.',
      },
    },
    workedExample: {
      title: 'Building the Lagrangian of an Atwood Machine With Massive Pulley',
      problem:
        'Two masses $m_1, m_2$ hang from a pulley of radius $R$ and moment of inertia $I$ spinning without slipping ($\\dot{\\theta} = \\dot{x}/R$, where $x$ is $m_1$’s downward drop). Write $L(x, \\dot{x})$.',
      given: ['v_1 = v_2 = \\dot{x}', '\\omega = \\dot{x}/R', 'y_1 = -x,\\; y_2 = -(l - x)'],
      steps: [
        {
          explanation: 'Sum translational kinetic energies of both blocks and rotational kinetic energy of the pulley.',
          math: 'T = \\frac{1}{2}\\left(m_1 + m_2 + \\frac{I}{R^2}\\right)\\dot{x}^2',
        },
        {
          explanation: 'Write gravitational potential energy $U(x)$ up to constant offset and subtract from $T$.',
          math: 'U(x) = -(m_1 - m_2)gx \\implies L(x, \\dot{x}) = \\frac{1}{2}\\left(m_1 + m_2 + \\frac{I}{R^2}\\right)\\dot{x}^2 + (m_1 - m_2)gx',
        },
      ],
      answer: '$L(x, \\dot{x}) = \\frac{1}{2}(m_1 + m_2 + I/R^2)\\dot{x}^2 + (m_1 - m_2)gx$.',
    },
    simulationId: 'lm-pendulums-coupled',
    checkYourUnderstanding: {
      prompt: 'For a conservative system with kinetic energy $T$ and potential energy $U$, how is the standard Lagrangian $L$ defined?',
      options: ['$L = T - U$', '$L = T + U$', '$L = U - T$', '$L = T \\cdot U$'],
      correctIndex: 0,
      explanation: 'L = T − U puts −∂U/∂q into Lagrange’s equation with the correct +F = −∇U force sign.',
    },
    keywords: ['lagrangian function', 'L = T - U', 'kinetic potential', '24.11'],
  },
  {
    id: 'lm-lagrange-equations',
    chapterId: 'lagrangian-mechanics',
    order: 12,
    sectionNumber: '24.12',
    title: "Lagrange's equations of motion",
    shortDescription:
      'Covariant second-order ODEs (d/dt)(∂L/∂q̇ⱼ) − ∂L/∂qⱼ = Qⱼⁿᶜ governing every independent generalized coordinate equally.',
    conceptIntro:
      'Lagrange’s equations emerge identically from both **D’Alembert’s differential principle** and **Hamilton’s stationary action** $\\delta\\int L\\,dt = 0$. Remarkably, their mathematical structure takes the exact same form in every smooth coordinate system—Cartesian, polar, spherical, or moving frames.',
    physicalInterpretation:
      'Think of $\\partial L/\\partial\\dot{q}_j$ as the conjugate momentum and $\\partial L/\\partial q_j$ as the conservative generalized force (including automatic fictitious/centrifugal geometric terms like $mr\\dot{\\theta}^2$). Any residual friction or non-conservative drive simply sits on the right as $Q_j^{\\text{nc}}$.',
    mathematicalFormulation: {
      summary:
        'Standard and non-conservative forms of Lagrange’s equations of motion.',
      equations: [
        {
          label: "Conservative Lagrange's Equations",
          latex: '\\frac{d}{dt}\\left(\\frac{\\partial L}{\\partial\\dot{q}_j}\\right) - \\frac{\\partial L}{\\partial q_j} = 0, \\quad j = 1, \\dots, f',
          context: 'Directly matches Euler-Lagrange equations for functional integrand L.',
        },
        {
          label: 'With Non-Conservative / Dissipative Forces',
          latex: '\\frac{d}{dt}\\left(\\frac{\\partial L}{\\partial\\dot{q}_j}\\right) - \\frac{\\partial L}{\\partial q_j} = Q_j^{\\text{nc}}',
          context: 'Drag, sliding friction, or external motor torques enter cleanly via Q_j^nc.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Each degree of freedom $q_j$ gets one scalar second-order equation equating rate of canonical momentum to generalized force.',
      diagram: {
        kind: 'lm-lagrange-equations',
        caption: 'Covariance: Lagrange’s equations preserve form across arbitrary curvilinear coordinates.',
      },
    },
    workedExample: {
      title: 'Deriving Polar Equations of Motion for a Central Force',
      problem:
        'Apply Lagrange’s equations to $L = \\frac{1}{2}m(\\dot{r}^2 + r^2\\dot{\\theta}^2) - U(r)$ for both $r$ and $\\theta$.',
      given: ['L(r, \\theta, \\dot{r}, \\dot{\\theta}) = \\frac{1}{2}m(\\dot{r}^2 + r^2\\dot{\\theta}^2) - U(r)'],
      steps: [
        {
          explanation: 'Compute derivatives for the radial coordinate $r$.',
          math: '\\frac{\\partial L}{\\partial\\dot{r}} = m\\dot{r}, \\qquad \\frac{\\partial L}{\\partial r} = mr\\dot{\\theta}^2 - \\frac{dU}{dr}',
        },
        {
          explanation: 'Assemble both radial and angular Euler-Lagrange equations.',
          math: 'm\\ddot{r} - mr\\dot{\\theta}^2 = -\\frac{dU}{dr}, \\qquad \\frac{d}{dt}(mr^2\\dot{\\theta}) = 0',
        },
      ],
      answer: 'Centrifugal term $-mr\\dot{\\theta}^2$ and angular momentum conservation appear automatically without differentiating unit vectors!',
    },
    simulationId: 'lm-constraints-multipliers',
    checkYourUnderstanding: {
      prompt: 'When applying Lagrange’s equation $\\frac{d}{dt}(\\frac{\\partial L}{\\partial\\dot{r}}) - \\frac{\\partial L}{\\partial r} = 0$ to polar kinetic energy $\\frac{1}{2}m(\\dot{r}^2 + r^2\\dot{\\theta}^2)$, where does the centrifugal acceleration $+r\\dot{\\theta}^2$ come from?',
      options: [
        'From the positional derivative $\\partial L/\\partial r = mr\\dot{\\theta}^2 - U\'(r)$',
        'From differentiating $\\dot{r}$ twice',
        'From an external non-conservative torque',
        'Only from adding a fictitious rotating-frame force manually',
      ],
      correctIndex: 0,
      explanation: 'Because kinetic energy depends explicitly on r via ½mr²θ̇², taking ∂L/∂r naturally generates the inertial centrifugal term.',
    },
    keywords: ["lagrange's equations", 'covariant', 'euler-lagrange', '24.12'],
  },
  {
    id: 'lm-holonomic-constraints',
    chapterId: 'lagrangian-mechanics',
    order: 13,
    sectionNumber: '24.13',
    title: 'Holonomic constraints',
    shortDescription:
      'Geometric constraints expressible purely as algebraic coordinate equations f_α(r₁, …, r_N, t) = 0 separating into scleronomic and rheonomic types.',
    conceptIntro:
      'A constraint is **holonomic** if it can be written as a finite relation among coordinates and time alone: $f_\\alpha(\\mathbf{r}_1, \\dots, \\mathbf{r}_N, t) = 0$. Holonomic constraints cleanly slice the $3N$-dimensional space down into a lower-dimensional smooth manifold of dimension $f = 3N - k$.',
    physicalInterpretation:
      'If $t$ does not appear explicitly ($\\partial f_\\alpha/\\partial t = 0$, e.g. fixed pendulum rod), the constraint is **scleronomic**. If $t$ appears explicitly (e.g. bead sliding on a wire moving upward at speed $v_0$), it is **rheonomic**.',
    mathematicalFormulation: {
      summary:
        'Algebraic coordinate restrictions reduce independent configuration dimension directly.',
      equations: [
        {
          label: 'Holonomic Constraint Equation',
          latex: 'f_\\alpha(q_1, \\dots, q_n, t) = 0, \\quad \\alpha = 1, \\dots, k',
          context: 'Each independent equation reduces required independent generalized coordinates by 1.',
        },
        {
          label: 'Scleronomic vs. Rheonomic',
          latex: '\\frac{\\partial f_\\alpha}{\\partial t} = 0 \\;(\\text{scleronomic}), \\qquad \\frac{\\partial f_\\alpha}{\\partial t} \\neq 0 \\;(\\text{rheonomic})',
          context: 'Rheonomic constraints can inject or remove energy into the system over time.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Equation $x^2 + y^2 - R^2 = 0$ pins particle motion onto a circle, cleanly eliminating radial coordinate $r$ unless lift-off occurs.',
      diagram: {
        kind: 'lm-holonomic-constraints',
        caption: 'Holonomic constraint f(x, y) = 0 confines motion to a smooth lower-dimensional curve.',
      },
    },
    workedExample: {
      title: 'Rolling Without Slipping Along a Straight Line as Holonomic',
      problem:
        'A wheel of radius $R$ rolls without slipping in 1D along a flat line so $dx = R\\,d\\phi$. Prove this differential condition is actually **holonomic**.',
      given: ['dx - R\\,d\\phi = 0'],
      steps: [
        {
          explanation: 'Check whether the 1D differential relation integrates cleanly to a finite coordinate equation.',
          math: '\\int (dx - R\\,d\\phi) = 0 \\implies x - R\\phi = C_0',
        },
      ],
      answer: 'Because $x - R\\phi - C_0 = 0$ involves only $(x, \\phi)$, 1D rolling without slipping is **holonomic** ($f = 2 - 1 = 1$ DOF).',
    },
    simulationId: 'lm-constraints-multipliers',
    checkYourUnderstanding: {
      prompt: 'Which constraint below is holonomic AND rheonomic (explicitly time-dependent)?',
      options: [
        'A pendulum whose support point oscillates vertically as $y_{\\text{pivot}}(t) = A\\sin(\\Omega t)$',
        'A pendulum hung from a fixed rigid ceiling beam',
        'Gas molecules bouncing inside an immobile rigid sphere ($r \\le R$)',
        'A hoop rolling without slipping on a tilted 2D plane',
      ],
      correctIndex: 0,
      explanation: 'A prescribed time-dependent pivot motion gives (x − 0)² + (y − A sin Ωt)² − l² = 0, an explicit algebraic relation containing t.',
    },
    keywords: ['holonomic constraints', 'scleronomic', 'rheonomic', '24.13'],
  },
  {
    id: 'lm-nonholonomic-constraints',
    chapterId: 'lagrangian-mechanics',
    order: 14,
    sectionNumber: '24.14',
    title: 'Nonholonomic constraints',
    shortDescription:
      'Inequalities (r ≥ R) or non-integrable velocity restrictions Σ a_kj dq_k + a_kt dt = 0 that cannot eliminate configuration coordinates.',
    conceptIntro:
      'Not every physical limitation can be solved to eliminate a coordinate. Constraints given by **inequalities** (like a particle free to lift off a dome: $r \\ge R$) or **non-integrable velocity equations** (like an ice skate or rolling coin that cannot slide sideways) are **nonholonomic**.',
    physicalInterpretation:
      'Think of parallel parking a car: locally at any instant, the wheels cannot move sideways ($v_\\perp = 0$, reducing velocity choices), yet by combining steering and driving back-and-forth you can still reach **any** $(x, y, \\phi)$ position and heading on the street! No configuration coordinate can be eliminated.',
    mathematicalFormulation: {
      summary:
        'Differential Pfaffian constraints must stay in velocity form and require multipliers rather than coordinate elimination.',
      equations: [
        {
          label: 'Non-Integrable Pfaffian Form',
          latex: '\\sum_{j=1}^n a_{kj}(q, t)\\,\\dot{q}_j + a_{kt}(q, t) = 0',
          context: 'Cannot be integrated into an algebraic equation f_k(q, t) = 0.',
        },
        {
          label: '2D Knife-Edge / Vertical Rolling Disk',
          latex: '\\dot{y}\\cos\\phi - \\dot{x}\\sin\\phi = 0, \\qquad \\dot{x} = R\\dot{\\psi}\\cos\\phi',
          context: 'Permits reaching all 3D positions/angles despite instant velocity restriction.',
        },
      ],
    },
    visualExplanation: {
      description:
        'An ice-skate blade prohibits instantaneous sideways slip $\\dot{r}_\\perp = 0$, yet curved glides still access the entire $xy$-plane.',
      diagram: {
        kind: 'lm-nonholonomic-constraints',
        caption: 'Nonholonomic velocity constraint limits instantaneous direction without reducing configuration dimension.',
      },
    },
    workedExample: {
      title: 'Why Particle Release From a Smooth Sphere Becomes Nonholonomic',
      problem:
        'A particle slides on top of a smooth sphere of radius $R$. Identify the constraint type before and at the instant $N \\to 0$.',
      given: ['r \\ge R', 'N(\\theta) = mg(3\\cos\\theta - 2)'],
      steps: [
        {
          explanation: 'Because the surface can only push outward ($N \\ge 0$) and cannot pull inward, motion obeys a one-sided inequality $r - R \\ge 0$.',
          math: 'N(\\theta) = 0 \\iff \\cos\\theta_c = \\frac{2}{3} \\implies \\theta_c \\approx 48.19^\\circ',
        },
      ],
      answer: 'For $\\theta < 48.19^\\circ$, $r = R$ holds temporarily as an equality; at $\\theta_c \\approx 48.19^\\circ$ the one-sided nonholonomic inequality lets the particle fly into free parabolic flight ($r > R$).',
    },
    simulationId: 'lm-constraints-multipliers',
    checkYourUnderstanding: {
      prompt: 'Why does rolling without slipping of a sphere on a flat 2D tabletop constitute a **nonholonomic** system?',
      options: [
        'Its no-slip angular-velocity equations cannot be integrated to express orientation angles solely as functions of $(x, y)$',
        'Friction is always zero on tabletops',
        'Spheres have infinite moments of inertia',
        'No-slip rolling only happens in 1D',
      ],
      correctIndex: 0,
      explanation: 'Rolling along closed loops rotates the sphere’s orientation (path-dependent holonomy), proving the differential constraints are non-integrable.',
    },
    keywords: ['nonholonomic', 'pfaffian', 'knife edge', 'detachment', '24.14'],
  },
  {
    id: 'lm-lagrange-multipliers',
    chapterId: 'lagrangian-mechanics',
    order: 15,
    sectionNumber: '24.15',
    title: 'Lagrange multipliers',
    shortDescription:
      'Retains constrained coordinates and attaches undetermined multipliers λ_k a_{kj} directly recovering unknown normal, tension, and frictionless reaction forces.',
    conceptIntro:
      'Sometimes we **want** to know a constraint force—such as tension in a rope or normal reaction $N$ on a dome to predict when a rollercoaster loses contact! By keeping the extra constrained coordinate and adding constraint reactions via **Lagrange’s undetermined multipliers** $\\lambda_k$, we solve motion and constraint forces simultaneously.',
    physicalInterpretation:
      'Consider a block $m$ sliding down a frictionless wedge $M$ on a smooth floor, or a bead sliding off a dome of radius $R$. Adding $+\\lambda\\frac{\\partial f}{\\partial q_j}$ puts the physical constraint force directly onto the right-hand side of Lagrange’s equation.',
    mathematicalFormulation: {
      summary:
        'Differential constraint forms pair with $n$ Lagrange equations to solve $n$ coordinates plus $m$ multipliers.',
      equations: [
        {
          label: 'Lagrange Multiplier Equations',
          latex: '\\frac{d}{dt}\\left(\\frac{\\partial L}{\\partial\\dot{q}_j}\\right) - \\frac{\\partial L}{\\partial q_j} = \\sum_{k=1}^m \\lambda_k(t)\\,a_{kj}(q, t)',
          context: 'Here Q_j^constraint = Σ λ_k a_{kj} gives the exact generalized constraint force!',
        },
        {
          label: 'Holonomic Multiplier Form (f_k = 0)',
          latex: 'a_{kj} = \\frac{\\partial f_k}{\\partial q_j} \\implies Q_j^{\\text{constraint}} = \\sum_{k=1}^m \\lambda_k\\frac{\\partial f_k}{\\partial q_j}',
          context: 'For f(r) = r − R = 0, λ equals the radial normal reaction N(t) directly.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Retaining a constrained variable attaches $\\lambda\\,\\partial f/\\partial q$ directly so the normal force $N$ between moving wedge and block pops out algebraically.',
      diagram: {
        kind: 'lm-lagrange-multipliers',
        caption: 'Multiplier λ directly measures physical normal reaction N between sliding bodies.',
      },
    },
    workedExample: {
      title: 'Finding Detachment Angle From a Smooth Sphere via λ',
      problem:
        'A bead of mass $m = 1.0\\text{ kg}$ starts nearly from rest at the top ($\\theta_0 = 0$) of a fixed frictionless dome of radius $R = 2.0\\text{ m}$ ($g = 9.81\\text{ m/s}^2$). Keep polar coordinates $(r, \\theta)$ with constraint $f = r - R = 0$ and solve for $\\lambda(\\theta) = N(\\theta)$.',
      given: ['L = \\frac{1}{2}m(\\dot{r}^2 + r^2\\dot{\\theta}^2) - mgr\\cos\\theta', 'f(r) = r - R = 0'],
      steps: [
        {
          explanation: 'Write the $r$-equation with $\\partial f/\\partial r = 1$ and set $r = R, \\dot{r} = \\ddot{r} = 0$.',
          math: 'm\\ddot{r} - mr\\dot{\\theta}^2 + mg\\cos\\theta = \\lambda(1) \\implies \\lambda = mg\\cos\\theta - mR\\dot{\\theta}^2',
        },
        {
          explanation: 'Use energy conservation $\\frac{1}{2}mR^2\\dot{\\theta}^2 = mgR(1 - \\cos\\theta)$ to eliminate $\\dot{\\theta}^2$.',
          math: 'N(\\theta) = \\lambda(\\theta) = mg(3\\cos\\theta - 2)',
        },
      ],
      answer: '$N(\\theta) = 0$ at $\\cos\\theta_c = 2/3 \\implies \\theta_c \\approx 48.19^\\circ$.',
    },
    simulationId: 'lm-constraints-multipliers',
    checkYourUnderstanding: {
      prompt: 'When adding constraint $f(r) = r - R = 0$ using Lagrange multiplier $\\lambda$, what physical quantity does $\\lambda$ represent?',
      options: [
        'The exact radial normal force $N(t)$ exerted by the constraint surface on the particle',
        'Total kinetic energy divided by $R$',
        'The angular acceleration $\\ddot{\\theta}$',
        'A dimensionless coordinate with no physical meaning',
      ],
      correctIndex: 0,
      explanation: 'Since ∂f/∂r = 1, the generalized constraint force λ(∂f/∂r) has units of Newtons and equals the normal reaction N(t).',
    },
    keywords: ['lagrange multipliers', 'constraint force', 'detachment angle', '24.15'],
  },
  {
    id: 'lm-cyclic-coordinates',
    chapterId: 'lagrangian-mechanics',
    order: 16,
    sectionNumber: '24.16',
    title: 'Cyclic coordinates',
    shortDescription:
      'Any coordinate q_k absent from L (though q̇_k appears in L), immediately yielding a conserved conjugate momentum p_k = ∂L/∂q̇_k = const.',
    conceptIntro:
      'Whenever a generalized coordinate $q_k$ does **not appear explicitly** in the Lagrangian ($\\partial L/\\partial q_k = 0$), even though its velocity $\\dot{q}_k$ appears, $q_k$ is called a **cyclic (or ignorable) coordinate**. Immediately, Lagrange’s equation collapses to $\\dot{p}_k = 0$.',
    physicalInterpretation:
      'In the sliding-wedge problem, total horizontal position $X$ of the wedge does not change gravitational or kinetic energy formulas—$X$ is cyclic, immediately expressing conservation of total horizontal momentum! Likewise, azimuth $\\theta$ on a smooth table tethered through a hole is cyclic, conserving angular momentum $L_z$.',
    mathematicalFormulation: {
      summary:
        'Missing coordinates convert second-order differential equations directly into first-order conservation laws.',
      equations: [
        {
          label: 'Cyclic Condition & First Integral',
          latex: '\\frac{\\partial L}{\\partial q_k} = 0 \\implies \\frac{d}{dt}\\left(\\frac{\\partial L}{\\partial\\dot{q}_k}\\right) = 0 \\implies p_k = \\text{const}',
          context: 'Eliminates q̇_k algebraically in terms of conserved constant p_k.',
        },
        {
          label: 'Routhian / Effective Reduction',
          latex: '\\dot{q}_k(q) = \\frac{p_k}{M_{kk}(q)}',
          context: 'Drops system order by eliminating q_k from the remaining equations of motion.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Because rotating $\\theta$ leaves the tabletop tether geometry unchanged, $\\partial L/\\partial\\theta = 0$ locks $p_\\theta = mr^2\\dot{\\theta}$ constant as the hanging weight pulls inward.',
      diagram: {
        kind: 'lm-cyclic-coordinates',
        caption: 'Ignorable azimuth θ guarantees constant angular momentum p_θ = mr²θ̇.',
      },
    },
    workedExample: {
      title: 'Speed-Up of a Puck Pulled Through a Hole in a Smooth Table',
      problem:
        'A puck ($m = 1.0\\text{ kg}$) orbits on a frictionless table at $r_1 = 0.8\\text{ m}$ with $\\dot{\\theta}_1 = 5.0\\text{ rad/s}$, tethered through a central hole to a weight underneath. If the string is slowly pulled down until $r_2 = 0.4\\text{ m}$, find $\\dot{\\theta}_2$.',
      given: ['r_1 = 0.8\\text{ m}', '\\dot{\\theta}_1 = 5.0\\text{ rad/s}', 'r_2 = 0.4\\text{ m}'],
      steps: [
        {
          explanation: 'Angle $\\theta$ is cyclic in $L = \\frac{1}{2}m(\\dot{r}^2 + r^2\\dot{\\theta}^2) + \\dots$, so $p_\\theta = mr^2\\dot{\\theta} = \\text{const}$.',
          math: 'm r_1^2 \\dot{\\theta}_1 = m r_2^2 \\dot{\\theta}_2',
        },
        {
          explanation: 'Solve for $\\dot{\\theta}_2$.',
          math: '\\dot{\\theta}_2 = \\dot{\\theta}_1\\left(\\frac{r_1}{r_2}\\right)^2 = 5.0 \\times \\left(\\frac{0.8}{0.4}\\right)^2 = 20.0\\text{ rad/s}',
        },
      ],
      answer: '$\\dot{\\theta}_2 = 20.0\\text{ rad/s}$ (quadruples when radius halves, conserving $p_\\theta = 3.2\\text{ kg}\\cdot\\text{m}^2/\\text{s}$).',
    },
    simulationId: 'lm-cyclic-energy-em',
    checkYourUnderstanding: {
      prompt: 'When coordinate $q_3$ is cyclic in $L(q_1, q_2, \\dot{q}_1, \\dot{q}_2, \\dot{q}_3)$, what quantity is guaranteed constant along every motion?',
      options: [
        'Its conjugate canonical momentum $p_3 = \\partial L/\\partial\\dot{q}_3$',
        'Its velocity $\\dot{q}_3$ itself (even if $M_{33}(q)$ varies)',
        'The coordinate value $q_3$ itself',
        'Only kinetic energy $T$',
      ],
      correctIndex: 0,
      explanation: 'p₃ = ∂L/∂q̇₃ stays constant; q̇₃ itself speeds up or slows down whenever inertia coefficients M₃₃(q) change.',
    },
    keywords: ['cyclic coordinate', 'ignorable coordinate', 'first integral', '24.16'],
  },
  {
    id: 'lm-generalized-momentum-conservation',
    chapterId: 'lagrangian-mechanics',
    order: 17,
    sectionNumber: '24.17',
    title: 'Conservation of generalized momentum',
    shortDescription:
      'Emmy Noether’s symmetry bridge: invariance of L under continuous coordinate shifts or point transformations guarantees an exact conserved current.',
    conceptIntro:
      'Cyclic coordinates are the simplest manifestation of **Noether’s Theorem**: every continuous differentiable symmetry leaving the Lagrangian (or action) invariant generates an exact conservation law. Choosing coordinates aligned with spatial homogeneity or isotropy automatically exposes conserved momenta.',
    physicalInterpretation:
      'Translational symmetry of an isolated wedge-block pair in horizontal $X$ forces total horizontal momentum conservation; rotational symmetry about the vertical axis forces angular momentum conservation; time-translation symmetry yields conservation of the energy function $h$.',
    mathematicalFormulation: {
      summary:
        'Infinitesimal symmetry variations $\\delta q_j = \\epsilon K_j(q)$ preserve $L$ and produce conserved Noether charges.',
      equations: [
        {
          label: 'Noether Invariant Identity',
          latex: '\\delta L = 0 \\text{ under } q_j \\to q_j + \\epsilon K_j(q) \\implies \\frac{d}{dt}\\left(\\sum_{j=1}^f p_j K_j(q)\\right) = 0',
          context: 'Even if no single coordinate q_j is individually cyclic, linear combinations may be conserved!',
        },
        {
          label: 'Canonical Symmetry Triad',
          latex: '\\text{Space } \\delta\\mathbf{r} \\to \\mathbf{P}, \\qquad \\text{Rotation } \\delta\\phi \\to L_z, \\qquad \\text{Time } \\delta t \\to h',
          context: 'Connects geometric invariance directly to fundamental physical laws.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Each continuous symmetry of $L$ maps one-to-one into an exact conserved invariant along every dynamical solution.',
      diagram: {
        kind: 'lm-generalized-momentum-conservation',
        caption: "Noether's theorem maps continuous invariances of L to conserved physical invariants.",
      },
    },
    workedExample: {
      title: 'Horizontal Momentum Conservation of a Block Sliding on a Free Wedge',
      problem:
        'A block $m$ slides on a frictionless wedge $M$ (angle $\\alpha$) sitting on a smooth floor. Write $L(X, s, \\dot{X}, \\dot{s})$ where $X$ is the wedge’s horizontal coordinate and $s$ is the block’s distance down the slope. Identify the conserved momentum.',
      given: ['x_m = X + s\\cos\\alpha', 'y_m = h_0 - s\\sin\\alpha'],
      steps: [
        {
          explanation: 'Evaluate total kinetic energy minus gravitational potential energy.',
          math: 'L = \\frac{1}{2}M\\dot{X}^2 + \\frac{1}{2}m\\bigl(\\dot{X}^2 + \\dot{s}^2 + 2\\dot{X}\\dot{s}\\cos\\alpha\\bigr) + mgs\\sin\\alpha',
        },
        {
          explanation: 'Note that $X$ does not appear in $L$ ($\\partial L/\\partial X = 0$). Compute $p_X$.',
          math: 'p_X = \\frac{\\partial L}{\\partial\\dot{X}} = (M + m)\\dot{X} + m\\dot{s}\\cos\\alpha = \\text{const}',
        },
      ],
      answer: 'Because $X$ is cyclic, $p_X = M\\dot{X} + m(\\dot{X} + \\dot{s}\\cos\\alpha)$ stays strictly conserved (equal to 0 if started from rest).',
    },
    simulationId: 'lm-constraints-multipliers',
    checkYourUnderstanding: {
      prompt: 'Which fundamental theorem states that every differentiable symmetry of the Lagrangian action corresponds to a conservation law?',
      options: ["Noether's Theorem", "Bernoulli's Principle", "Gauss's Divergence Theorem", "Hooke's Law"],
      correctIndex: 0,
      explanation: 'Emmy Noether proved in 1918 that every continuous invariance of L yields a conserved generalized momentum or Noether charge.',
    },
    keywords: ['conservation of momentum', 'noether theorem', 'symmetry', '24.17'],
  },
  {
    id: 'lm-energy-function',
    chapterId: 'lagrangian-mechanics',
    order: 18,
    sectionNumber: '24.18',
    title: 'Energy function',
    shortDescription:
      'Jacobi’s generalized energy h = Σ q̇ⱼ pⱼ − L satisfies dh/dt = −∂L/∂t, remaining conserved whenever L has no explicit time dependence—even when h ≠ T + U.',
    conceptIntro:
      'Differentiating $L(q, \\dot{q}, t)$ with respect to time and applying Lagrange’s equations reveals **Jacobi’s Energy Integral**: $h(q, \\dot{q}, t) \\equiv \\sum_{j=1}^f \\dot{q}_j p_j - L$. Its time derivative satisfies $dh/dt = -\\partial L/\\partial t$ (assuming conservative applied forces).',
    physicalInterpretation:
      'In scleronomic (time-independent) systems, $T = T_2$ and Euler’s homogeneous theorem gives $h = T + U = E$. Crucially, for rotating hoops or rotating frames where $T = T_2 + T_0$, **total energy $T + U$ is NOT conserved**, because the motor does work, **yet $h = T_2 - T_0 + U$ IS conserved** when $\\partial L/\\partial t = 0$!',
    mathematicalFormulation: {
      summary:
        'The Legendre transform of $L$ with respect to velocities defines conserved energy whenever $L$ is autonomous in time.',
      equations: [
        {
          label: 'Generalized Energy Function (Jacobi Integral)',
          latex: 'h(q, \\dot{q}, t) \\equiv \\sum_{j=1}^f \\dot{q}_j \\frac{\\partial L}{\\partial\\dot{q}_j} - L, \\qquad \\frac{dh}{dt} = -\\frac{\\partial L}{\\partial t}',
          context: 'When ∂L/∂t = 0, h is an exact constant of motion even under moving coordinate frames.',
        },
        {
          label: 'Homogeneous Degree Rule',
          latex: 'h = (T_2 - T_0) + U \\quad \\text{(when } U = U(q)\\text{ and } T_1 = 0\\text{)}',
          context: 'Matches T + U if and only if constraints are time-independent (T₀ = 0, T₁ = 0).',
        },
      ],
    },
    visualExplanation: {
      description:
        'Jacobi’s energy function $h = \\sum \\dot{q}_j p_j - L$ tracks conservation directly via $\\partial L/\\partial t = 0$, decoupling from $T + U$ when moving constraints add $T_0$.',
      diagram: {
        kind: 'lm-energy-function',
        caption: 'h is conserved whenever ∂L/∂t = 0, agreeing with T + U when T = T₂.',
      },
    },
    workedExample: {
      title: 'Conserved Energy Function h vs. Varying E = T + U on a Whirling Hoop',
      problem:
        'For a bead on a hoop of radius $R$ driven at constant spin $\\omega$, $L = \\frac{1}{2}mR^2\\dot{\\theta}^2 + \\frac{1}{2}mR^2\\omega^2\\sin^2\\theta + mgR\\cos\\theta$. Compute $h$ and verify why $h \\neq T + U$.',
      given: ['T = T_2 + T_0', 'U = -mgR\\cos\\theta'],
      steps: [
        {
          explanation: 'Compute $p_\\theta = \\partial L/\\partial\\dot{\\theta} = mR^2\\dot{\\theta}$ and evaluate $h = \\dot{\\theta}p_\\theta - L$.',
          math: 'h = \\frac{1}{2}mR^2\\dot{\\theta}^2 - \\frac{1}{2}mR^2\\omega^2\\sin^2\\theta - mgR\\cos\\theta = \\text{const}',
        },
        {
          explanation: 'Contrast against total mechanical energy $E = T + U$.',
          math: 'E = \\frac{1}{2}mR^2\\dot{\\theta}^2 + \\frac{1}{2}mR^2\\omega^2\\sin^2\\theta - mgR\\cos\\theta \\neq h',
        },
      ],
      answer: 'Because $\\partial L/\\partial t = 0$, $h$ is conserved while the motor continuously supplies torque to keep $\\omega$ constant, varying $E = T + U$!',
    },
    simulationId: 'lm-cyclic-energy-em',
    checkYourUnderstanding: {
      prompt: 'When is the generalized energy function $h = \\sum \\dot{q}_j (\\partial L/\\partial\\dot{q}_j) - L$ equal to total mechanical energy $T + U$?',
      options: [
        'When constraints do not depend explicitly on time ($T = T_2$) and $U = U(q)$ is velocity-independent',
        'Always, even with driven moving walls and magnetic forces',
        'Only when all velocities vanish identically',
        'Never—they are always unrelated quantities',
      ],
      correctIndex: 0,
      explanation: 'By Euler’s theorem for homogeneous functions, Σ q̇_j (∂T₂/∂q̇_j) = 2T₂, yielding h = 2T₂ − (T₂ − U) = T + U only when T = T₂ and U = U(q).',
    },
    keywords: ['energy function', 'jacobi integral', 'hamiltonian conservation', '24.18'],
  },
  {
    id: 'lm-velocity-potentials',
    chapterId: 'lagrangian-mechanics',
    order: 19,
    sectionNumber: '24.19',
    title: 'Velocity-dependent potentials',
    shortDescription:
      'Extends Lagrange’s scalar formulation L = T − U to forces derived via Qⱼ = −∂U/∂qⱼ + d/dt(∂U/∂q̇ⱼ), absorbing gyroscopic velocity forces cleanly.',
    conceptIntro:
      'Can Lagrange’s standard equation $\\frac{d}{dt}(\\frac{\\partial L}{\\partial\\dot{q}_j}) - \\frac{\\partial L}{\\partial q_j} = 0$ still apply when forces depend on particle **velocity**? Yes—provided the generalized force takes the variational structure of a **velocity-dependent (generalized) potential** $U(q, \\dot{q}, t)$.',
    physicalInterpretation:
      'Dissipative friction resists motion and drains energy, so it belongs on the right-hand side $Q_j^{\\text{nc}}$ (or a Rayleigh dissipation function). By contrast, non-dissipative velocity forces perpendicular to $\\mathbf{v}$ (like Coriolis or magnetic Lorentz forces) do zero work and fit right inside $L = T - U$ when $U$ is linear in velocity.',
    mathematicalFormulation: {
      summary:
        'A generalized potential contributes a full Euler-Lagrange operator onto $Q_j$.',
      equations: [
        {
          label: 'Generalized Potential Rule',
          latex: 'Q_j = -\\frac{\\partial U}{\\partial q_j} + \\frac{d}{dt}\\left(\\frac{\\partial U}{\\partial\\dot{q}_j}\\right)',
          context: 'Preserves (d/dt)(∂L/∂q̇_j) − ∂L/∂q_j = 0 with L = T − U!',
        },
        {
          label: 'Affine-Velocity Form',
          latex: 'U(q, \\dot{q}, t) = U_0(q, t) - \\sum_{k=1}^f A_k(q, t)\\,\\dot{q}_k',
          context: 'Linear velocity coupling ensures second-order ODEs with curl-type velocity forces.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Velocity terms inside $U(q, \\dot{q})$ pass cleanly through both $\\partial U/\\partial q_j$ and $d/dt(\\partial U/\\partial\\dot{q}_j)$ to preserve zero-RHS Lagrangian structure.',
      diagram: {
        kind: 'lm-velocity-potentials',
        caption: 'Generalized velocity potential U(q, q̇) absorbs non-dissipative gyroscopic forces into L.',
      },
    },
    workedExample: {
      title: 'Why Linear Velocity Coupling Produces Coriolis-Like Terms',
      problem:
        'Evaluate $Q_x$ and $Q_y$ for the generalized velocity potential $U(x, y, \\dot{x}, \\dot{y}) = C(y\\dot{x} - x\\dot{y})$ where $C$ is a constant.',
      given: ['U = C(y\\dot{x} - x\\dot{y})'],
      steps: [
        {
          explanation: 'Compute $Q_x = -\\partial U/\\partial x + d/dt(\\partial U/\\partial\\dot{x})$.',
          math: 'Q_x = -(-C\\dot{y}) + \\frac{d}{dt}(C y) = 2C\\dot{y}',
        },
        {
          explanation: 'Compute $Q_y = -\\partial U/\\partial y + d/dt(\\partial U/\\partial\\dot{y})$.',
          math: 'Q_y = -(C\\dot{x}) + \\frac{d}{dt}(-C x) = -2C\\dot{x}',
        },
      ],
      answer: '$\\mathbf{Q} = (2C\\dot{y},\\, -2C\\dot{x}) = 2C(\\mathbf{v} \\times \\hat{\\mathbf{k}})$—the exact workless gyroscopic force perpendicular to velocity!',
    },
    simulationId: 'lm-cyclic-energy-em',
    checkYourUnderstanding: {
      prompt: 'Which physical force can be incorporated directly into a velocity-dependent potential $U(\\mathbf{r}, \\mathbf{v}, t)$ inside $L = T - U$?',
      options: [
        'Magnetic Lorentz force $q(\\mathbf{v} \\times \\mathbf{B})$',
        'Sliding Coulomb kinetic friction',
        'Quadratic air drag $-c v^2\\hat{\\mathbf{v}}$',
        'Linear viscous damping $-b\\mathbf{v}$',
      ],
      correctIndex: 0,
      explanation: 'The magnetic force is affine in v and curl-structured (−∂A/∂t + v×(∇×A)), fitting U = q(φ − v·A), whereas viscous drag is dissipative.',
    },
    keywords: ['velocity dependent potential', 'generalized potential', 'gyroscopic force', '24.19'],
  },
  {
    id: 'lm-electromagnetic-lagrangian',
    chapterId: 'lagrangian-mechanics',
    order: 20,
    sectionNumber: '24.20',
    title: 'Electromagnetic Lagrangian',
    shortDescription:
      'L = ½mv² + qv · A − qφ derives the full Lorentz force F = q(E + v × B) and reveals gauge-dependent canonical momentum p = mv + qA.',
    conceptIntro:
      'Charged particles moving through electric scalar potential $\\phi(\\mathbf{r}, t)$ and magnetic vector potential $\\mathbf{A}(\\mathbf{r}, t)$ obey the celebrated **electromagnetic velocity-dependent potential** $U = q(\\phi - \\mathbf{v}\\cdot\\mathbf{A})$. Substituting $L = T - U$ into Lagrange’s equations derives Maxwell’s full Lorentz force effortlessly.',
    physicalInterpretation:
      'In crossed fields $\\mathbf{E} = E_y\\hat{\\mathbf{j}}$ and $\\mathbf{B} = B_z\\hat{\\mathbf{k}}$ using the Landau gauge $\\mathbf{A} = (-B_z y, 0, 0)$, the Lagrangian is completely independent of $x$! Thus $x$ is cyclic, **canonical momentum** $p_x = m v_x - q B_z y$ stays strictly constant even as the kinetic velocity $v_x(t)$ oscillates along cycloid loops drifting at $v_d = E_y/B_z$.',
    mathematicalFormulation: {
      summary:
        'Electromagnetic coupling modifies canonical momentum cleanly while preserving gauge-invariant trajectories.',
      equations: [
        {
          label: 'Minimal-Coupling Electromagnetic Lagrangian',
          latex: 'L(\\mathbf{r}, \\mathbf{v}, t) = \\frac{1}{2}m|\\mathbf{v}|^2 + q\\mathbf{v}\\cdot\\mathbf{A}(\\mathbf{r}, t) - q\\phi(\\mathbf{r}, t)',
          context: 'Recovers F = q(E + v × B) with E = −∇φ − ∂A/∂t and B = ∇ × A.',
        },
        {
          label: 'Canonical Momentum & Landau-Gauge Conservation',
          latex: '\\mathbf{p} = m\\mathbf{v} + q\\mathbf{A}, \\qquad p_x = mv_x - qB_z y = \\text{const (for } A_x = -B_z y\\text{)}',
          context: 'Crucial distinction between kinetic momentum mv and canonical momentum p.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Along a trochoid/cycloid trajectory in crossed $\\mathbf{E}\\times\\mathbf{B}$ fields, $m v_x(t)$ rises and falls with height $y(t)$ so $p_x = mv_x - qB_z y$ stays flat.',
      diagram: {
        kind: 'lm-electromagnetic-lagrangian',
        caption: 'Crossed E × B cycloid drift conserves Landau-gauge canonical momentum pₓ.',
      },
    },
    workedExample: {
      title: 'Canonical Momentum Conservation in Crossed E × B Drift',
      problem:
        'A particle of charge $q = +1.0\\text{ C}$ and mass $m = 1.0\\text{ kg}$ starts from rest at $(0, 0)$ in uniform $\\mathbf{E} = (0, 6.0\\text{ V/m}, 0)$ and $\\mathbf{B} = (0, 0, 1.5\\text{ T})$. Compute its $\\mathbf{E}\\times\\mathbf{B}$ drift speed $v_d$ and verify canonical $p_x$ when the particle reaches $y = 2.0\\text{ m}$.',
      given: ['q = 1.0\\text{ C}', 'm = 1.0\\text{ kg}', 'E_y = 6.0\\text{ V/m}', 'B_z = 1.5\\text{ T}'],
      steps: [
        {
          explanation: 'Compute average cycloid drift velocity $v_d = E_y / B_z$.',
          math: 'v_d = \\frac{E_y}{B_z} = \\frac{6.0}{1.5} = 4.0\\text{ m/s}',
        },
        {
          explanation: 'At $t = 0$, $x(0)=y(0)=0$ and $v_x(0)=0$, so $p_x(0) = 0$. Since $x$ is cyclic in Landau gauge, $p_x = mv_x - qB_z y = 0$ everywhere.',
          math: 'v_x(y = 2.0\\text{ m}) = \\frac{q B_z y}{m} = \\frac{1.0 \\times 1.5 \\times 2.0}{1.0} = 3.0\\text{ m/s}',
        },
      ],
      answer: 'Mean drift speed is $v_d = 4.0\\text{ m/s}$, and canonical conservation immediately predicts $v_x = 3.0\\text{ m/s}$ at $y = 2.0\\text{ m}$.',
    },
    simulationId: 'lm-cyclic-energy-em',
    checkYourUnderstanding: {
      prompt: 'Using Landau gauge $\\mathbf{A} = (-B_z y, 0, 0)$ for a charge $q$ moving in uniform magnetic field $\\mathbf{B} = B_z\\hat{\\mathbf{k}}$, what is the conserved canonical momentum $p_x$?',
      options: ['$p_x = m v_x - q B_z y$', '$p_x = m v_x + q B_z x$', '$p_x = m v_y$', '$p_x = 0$ identically for all initial velocities'],
      correctIndex: 0,
      explanation: 'L = ½mv² − q B_z y vₓ − qφ has ∂L/∂x = 0, so pₓ = ∂L/∂vₓ = mvₓ − qB_z y is conserved.',
    },
    keywords: ['electromagnetic lagrangian', 'lorentz force', 'canonical momentum', 'vector potential', '24.20'],
  },
  {
    id: 'lm-pendulum-coupled-apps',
    chapterId: 'lagrangian-mechanics',
    order: 21,
    sectionNumber: '24.21',
    title: 'Applications to pendulums and coupled systems',
    shortDescription:
      'Nonlinear and multi-DOF assemblies—spring pendulums, double pendulums, spherical pendulums, and movable supports—formulated swiftly in energy terms.',
    conceptIntro:
      'Complex mechanical assemblies like the **elastic spring pendulum** $(r, \\theta)$ or the **chaotic double pendulum** $(\\theta_1, \\theta_2)$ have violently changing internal rod tensions and coupled centrifugal terms. With Lagrangian mechanics, writing $T$ and $U$ takes three lines and generates the exact nonlinear differential equations immediately.',
    physicalInterpretation:
      'In a spring pendulum tuned near $k/m \\approx 4(g/l_0)$ (so radial bounce frequency $\\omega_r \\approx 2\\omega_\\theta$), vertical stretching periodically pumps energy into angular swinging and back—an unmistakable nonlinear parametric resonance invisible to linear approximations.',
    mathematicalFormulation: {
      summary:
        'Canonical Lagrangians for classic multi-DOF pendulum benchmarks.',
      equations: [
        {
          label: 'Elastic Spring Pendulum (2 DOF: r, θ)',
          latex: 'L = \\frac{1}{2}m(\\dot{r}^2 + r^2\\dot{\\theta}^2) - \\frac{1}{2}k(r - l_0)^2 + mgr\\cos\\theta',
          context: 'Couples radial acceleration (r̈ − rθ̇²) directly to Coriolis angular term (2ṙθ̇).',
        },
        {
          label: 'Double Pendulum Kinetic Coupling',
          latex: 'T = \\frac{1}{2}(m_1+m_2)l_1^2\\dot{\\theta}_1^2 + \\frac{1}{2}m_2 l_2^2\\dot{\\theta}_2^2 + m_2 l_1 l_2\\dot{\\theta}_1\\dot{\\theta}_2\\cos(\\theta_1 - \\theta_2)',
          context: 'Produces symmetric in-phase and antisymmetric out-of-phase normal modes at small angles, and chaos at large angles.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Double pendulums trace sensitive chaotic loops in $(x_2, y_2)$, while spring pendulums exchange radial bounce energy with angular swing via Coriolis coupling.',
      diagram: {
        kind: 'lm-pendulum-coupled-apps',
        caption: 'Multi-DOF pendulums showcase nonlinear coupling directly from scalar L = T − U.',
      },
    },
    workedExample: {
      title: 'Radial and Angular Equations of an Elastic Spring Pendulum',
      problem:
        'Derive the coupled equations of motion for $(r, \\theta)$ from $L = \\frac{1}{2}m(\\dot{r}^2 + r^2\\dot{\\theta}^2) - \\frac{1}{2}k(r - l_0)^2 + mgr\\cos\\theta$.',
      given: ['q_1 = r', 'q_2 = \\theta'],
      steps: [
        {
          explanation: 'Apply $\\frac{d}{dt}(\\frac{\\partial L}{\\partial\\dot{r}}) - \\frac{\\partial L}{\\partial r} = 0$.',
          math: 'm\\ddot{r} = mr\\dot{\\theta}^2 + mg\\cos\\theta - k(r - l_0)',
        },
        {
          explanation: 'Apply $\\frac{d}{dt}(\\frac{\\partial L}{\\partial\\dot{\\theta}}) - \\frac{\\partial L}{\\partial\\theta} = 0$ and simplify $mr^2\\ddot{\\theta} + 2mr\\dot{r}\\dot{\\theta} = -mgr\\sin\\theta$.',
          math: '\\ddot{\\theta} = \\frac{-g\\sin\\theta - 2\\dot{r}\\dot{\\theta}}{r}',
        },
      ],
      answer: 'The $-2\\dot{r}\\dot{\\theta}$ term transfers energy dynamically between bounce $r(t)$ and swing $\\theta(t)$.',
    },
    simulationId: 'lm-pendulums-coupled',
    checkYourUnderstanding: {
      prompt: 'When does an elastic spring pendulum exhibit strong parametric energy pumping between vertical bounce and sideways swinging?',
      options: [
        'When the vertical spring frequency $\\omega_r = \\sqrt{k/m}$ is roughly twice the pendulum frequency $\\omega_\\theta = \\sqrt{g/l_{\\text{eq}}}$',
        'When the spring is infinitely rigid ($k \\to \\infty$)',
        'Only in zero gravity ($g = 0$)',
        'Only when angular displacement $\\theta = 0$ identically',
      ],
      correctIndex: 0,
      explanation: 'At the 2:1 parametric resonance ω_r ≈ 2ω_θ, periodic radius modulation drives exponential growth of small swing angles.',
    },
    keywords: ['spring pendulum', 'double pendulum', 'parametric resonance', '24.21'],
  },
  {
    id: 'lm-advantages',
    chapterId: 'lagrangian-mechanics',
    order: 22,
    sectionNumber: '24.22',
    title: 'Advantages of Lagrangian mechanics',
    shortDescription:
      'Summarizes scalar invariance, automatic constraint elimination, algorithmic multi-body scalability, Noether symmetries, and the gateway to Hamiltonian and quantum physics.',
    conceptIntro:
      'While Newton’s laws and Lagrange’s equations describe identical classical trajectories, the Lagrangian formulation transforms **how** physics is built and understood—replacing ad-hoc vector geometry with universal scalar principles.',
    physicalInterpretation:
      'Five decisive advantages explain why modern robotics, astrodynamics, plasma physics, general relativity, and quantum field theory all speak Lagrangian: (1) scalar energy $T, U$ needs no force diagrams; (2) ideal constraint forces disappear automatically; (3) equations keep identical form across all curvilinear coordinates; (4) cyclic coordinates reveal conservation laws cleanly; and (5) Legendre transforms lead straight to Hamiltonian phase space and Feynman path integrals.',
    mathematicalFormulation: {
      summary:
        'A unified bridge connecting classical mechanisms to modern theoretical physics.',
      equations: [
        {
          label: 'Minimal Action Principle Across Scales',
          latex: '\\delta\\int L\\,dt = 0 \\quad\\longrightarrow\\quad \\text{Hamiltonian } H \\quad\\longrightarrow\\quad \\int \\mathcal{D}q\\,e^{iS/\\hbar}',
          context: 'Lagrangians generalize seamlessly to relativistic particles, continua, and fields.',
        },
        {
          label: 'Field-Theory Continuum Form',
          latex: 'S[\\phi] = \\int \\mathcal{L}(\\phi, \\partial_\\mu\\phi)\\,d^4x',
          context: 'Maxwell electromagnetism and the Standard Model are defined by Lagrangian densities 𝓛.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Replacing dozens of coupled 3D reaction forces with a single scalar $L = T - U$ unlocks systematic computation, symmetry conservation, and quantum generalizations.',
      diagram: {
        kind: 'lm-advantages',
        caption: 'Newtonian vector book-keeping vs. scalar, coordinate-invariant Lagrangian structure.',
      },
    },
    workedExample: {
      title: 'Choosing Lagrange Over Newton in Robotics and Orbital Perturbations',
      problem:
        'Compare the unknown quantities needed to solve a planar 3-link robotic arm moving under gravity using Newton-Euler FBDs versus Lagrange’s equations.',
      given: ['N = 3\\text{ rigid links}', 'q = (\\theta_1, \\theta_2, \\theta_3)'],
      steps: [
        {
          explanation: 'Newton-Euler requires writing 9 scalar equations (3 force/moment sets) involving 6 unknown internal pin reaction components $(R_{1x}, R_{1y}, R_{2x}, R_{2y}, R_{3x}, R_{3y})$.',
          math: '9\\text{ coupled equations (3 accelerations + 6 pin reactions)}',
        },
        {
          explanation: 'Lagrange writes $L(\\theta_1, \\theta_2, \\theta_3, \\dot{\\theta}_1, \\dot{\\theta}_2, \\dot{\\theta}_3)$ once and yields just 3 clean equations with zero pin forces.',
          math: '3\\text{ equations in } (\\theta_1, \\theta_2, \\theta_3)\\text{ directly}',
        },
      ],
      answer: 'Lagrange eliminates all 6 pin reactions automatically and reduces a 9-equation problem to 3 minimal scalar derivatives.',
    },
    simulationId: 'lm-pendulums-coupled',
    checkYourUnderstanding: {
      prompt: 'Which capability is a unique strength of the Lagrangian formulation compared with standard Newtonian free-body diagrams?',
      options: [
        'It eliminates workless internal constraint forces and keeps one identical equation form across arbitrary generalized coordinates',
        'It only works in inertial Cartesian $(x, y, z)$ coordinates',
        'It forbids time-dependent systems',
        'It requires computing every hinge reaction force before solving accelerations',
      ],
      correctIndex: 0,
      explanation: 'Scalar invariance, automatic elimination of ideal constraint forces, and Noether symmetry transparency make Lagrangian mechanics foundational.',
    },
    keywords: ['advantages of lagrangian mechanics', 'covariance', 'field theory', '24.22'],
  },
];
