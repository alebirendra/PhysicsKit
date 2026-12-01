import type { TopicItem } from '../../../../types/physics';

export const RIGID_BODY_TOPICS: TopicItem[] = [
  {
    id: 'rigid-body-motion',
    chapterId: 'rigid-body-dynamics',
    order: 1,
    sectionNumber: '12.1',
    title: 'Rigid-body motion',
    shortDescription:
      'Idealized extended bodies with fixed inter-particle distances, six spatial degrees of freedom, and rigid velocity fields.',
    conceptIntro:
      'Real macroscopic objects—flywheels, bridges, tops, spacecraft—are not mathematical points. A rigid body is an idealized system of particles in which the Euclidean distance between every pair of material points remains strictly constant regardless of applied forces. Because internal deformations are neglected, an unconstrained body in 3D space needs only six independent coordinates: three for the location of a reference point (almost always the center of mass $\\vec{R}_{\\text{CM}}$) and three angles specifying spatial orientation.',
    physicalInterpretation:
      'Rigidity links every particle in the body through a single global angular velocity vector $\\vec{\\omega}$. Two points separated by displacement $\\vec{r}_{ij}$ can never move toward or away from each other along the line joining them, meaning their relative velocity $\\vec{v}_i - \\vec{v}_j$ must always be strictly perpendicular to $\\vec{r}_{ij}$—a pure local rotation $\\vec{\\omega} \\times \\vec{r}_{ij}$.',
    mathematicalFormulation: {
      summary:
        'Constant pairwise distances constrain all internal velocities to share one common angular velocity $\\vec{\\omega}$ across the entire body.',
      equations: [
        {
          label: 'Rigidity Distance Constraint',
          latex: '|\\vec{r}_i(t) - \\vec{r}_j(t)| = d_{ij} = \\text{constant}',
          context: 'Holds for every pair of points i and j inside a rigid solid.',
        },
        {
          label: 'Rigid-Body Velocity Field',
          latex: '\\vec{v}_i = \\vec{v}_{\\text{CM}} + \\vec{\\omega} \\times \\vec{r}_i\'',
          context: 'Here rᵢ′ = rᵢ − R_CM locates particle i relative to the center of mass.',
        },
        {
          label: 'Relative Rigidity Condition',
          latex: '(\\vec{v}_i - \\vec{v}_j)\\cdot (\\vec{r}_i - \\vec{r}_j) = 0',
          context: 'Zero relative velocity component along the connecting segment prevents stretching.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Every point on a spinning, moving rigid plate carries the same base velocity v_CM plus a tangential swirl ω × r′ perpendicular to its position relative to the center of mass.',
      diagram: {
        kind: 'rb-motion',
        caption: 'Rigid-body velocity field combining uniform translation v_CM and rigid swirl ω × r′',
      },
    },
    workedExample: {
      title: 'Tip Velocity of a Translating and Spinning Rotor Blade',
      problem:
        'A rigid drone propeller of radius $R = 0.50\\text{ m}$ translates forward at $\\vec{v}_{\\text{CM}} = 6.0\\hat{i}\\text{ m/s}$ while spinning in the $xy$-plane at $\\vec{\\omega} = 20\\hat{k}\\text{ rad/s}$. Find the velocity of the blade tip currently at $\\vec{r}\' = +0.50\\hat{j}\\text{ m}$.',
      given: ['\\vec{v}_{\\text{CM}} = 6.0\\hat{i}\\text{ m/s}', '\\vec{\\omega} = 20\\hat{k}\\text{ rad/s}', '\\vec{r}\' = 0.50\\hat{j}\\text{ m}'],
      steps: [
        {
          explanation: 'Compute the rotational velocity contribution $\\vec{\\omega} \\times \\vec{r}\'$:',
          math: '\\vec{\\omega}\\times\\vec{r}\' = (20\\hat{k})\\times(0.50\\hat{j}) = -10.0\\hat{i}\\text{ m/s}',
        },
        {
          explanation: 'Add center-of-mass translation $\\vec{v}_{\\text{CM}}$:',
          math: '\\vec{v}_{\\text{tip}} = 6.0\\hat{i} + (-10.0\\hat{i}) = -4.0\\hat{i}\\text{ m/s}',
        },
      ],
      answer: '$-4.0\\hat{i}\\text{ m/s}$ (the advancing side moves at $+16.0\\text{ m/s}$ while this retreating tip moves backward at $4.0\\text{ m/s}$).',
    },
    simulationId: 'rb-translation-rolling',
    checkYourUnderstanding: {
      prompt: 'How many independent degrees of freedom describe an unconstrained rigid body moving freely in 3D space?',
      options: ['3 (only translation)', '4 (3 position + 1 angle)', '6 (3 CM coordinates + 3 orientation angles)', '9 (all tensor entries)'],
      correctIndex: 2,
      explanation: 'Three coordinates locate the center of mass and three Euler angles orient the body-fixed axes in 3D space.',
    },
    keywords: ['rigid body', 'degrees of freedom', 'velocity field', 'rigidity constraint', '12.1'],
  },
  {
    id: 'translation-and-rotation',
    chapterId: 'rigid-body-dynamics',
    order: 2,
    sectionNumber: '12.2',
    title: 'Translation and rotation',
    shortDescription:
      'Mozzi–Chasles decomposition separating center-of-mass translation from rotation about CM, and the instantaneous center of rotation.',
    conceptIntro:
      'Any general displacement of a rigid body can be decomposed cleanly into a translation of its center of mass $\\vec{R}_{\\text{CM}}$ plus a rotation around an axis passing through that center of mass. Remarkably, Newton’s equations separate just as cleanly: the total external force drives $\\vec{R}_{\\text{CM}}$ as if all mass lived at a single point, while the net external torque about CM governs the angular momentum $\\vec{L}_{\\text{CM}}$ regardless of whether CM is accelerating.',
    physicalInterpretation:
      'In planar motion, you can also view the combination of translation $\\vec{v}_{\\text{CM}}$ and spin $\\vec{\\omega}$ at any single instant as a pure rotation around a unique point called the Instantaneous Center of Zero Velocity (IC). For a wheel rolling without slipping on flat ground, the bottom contact point is the IC at every instant.',
    mathematicalFormulation: {
      summary:
        'Translation of the center of mass and rotation about the center of mass obey independent dynamical equations.',
      equations: [
        {
          label: 'Decoupled Translational & Rotational Laws',
          latex: '\\begin{aligned} \\sum \\vec{F}_{\\text{ext}} &= M\\vec{A}_{\\text{CM}} \\\\ \\sum \\vec{\\tau}_{\\text{CM,ext}} &= \\frac{d\\vec{L}_{\\text{CM}}}{dt} \\end{aligned}',
          context: 'Even when CM accelerates, torque about CM equals dL_CM/dt with zero pseudo-force torque.',
        },
        {
          label: 'Instantaneous Center Velocity Field (Planar)',
          latex: '\\vec{v}(P) = \\vec{\\omega} \\times (\\vec{r}_P - \\vec{r}_{\\text{IC}})',
          context: 'Speed of every point P scales linearly with its distance from the instantaneous center IC.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Uniform translation plus pure CM rotation add vectorially on a rolling wheel: zero velocity at the bottom IC, v_CM at the hub, and 2v_CM at the top.',
      diagram: {
        kind: 'rb-translation-rotation',
        caption: 'Superposition of pure translation and pure rotation creating zero contact velocity at IC',
      },
    },
    workedExample: {
      title: 'Top and Side Velocities via the Instantaneous Center',
      problem:
        'A bicycle wheel of radius $R = 0.35\\text{ m}$ rolls without slipping at $v_{\\text{CM}} = 8.0\\text{ m/s}$. Using the Instantaneous Center at the road contact point, determine the speed of the top rim and of a point at hub height on the forward edge.',
      given: ['v_{\\text{CM}} = 8.0\\text{ m/s}', 'r_{\\text{top}} = 2R', 'r_{\\text{front}} = \\sqrt{R^2 + R^2} = \\sqrt{2}\\,R'],
      steps: [
        {
          explanation: 'Since $v_{\\text{CM}} = \\omega R = 8.0\\text{ m/s}$, velocity scales directly with distance from IC:',
          math: 'v_{\\text{top}} = \\omega(2R) = 2v_{\\text{CM}} = 16.0\\text{ m/s}',
        },
        {
          explanation: 'The forward rim point lies at distance $\\sqrt{2}R$ from the bottom contact IC:',
          math: 'v_{\\text{front}} = \\omega(\\sqrt{2}R) = \\sqrt{2}\\,v_{\\text{CM}} \\approx 11.3\\text{ m/s}',
        },
      ],
      answer: '$v_{\\text{top}} = 16.0\\text{ m/s}$ horizontally forward; $v_{\\text{front}} \\approx 11.3\\text{ m/s}$ angled $45^\\circ$ downward-forward.',
    },
    simulationId: 'rb-translation-rolling',
    checkYourUnderstanding: {
      prompt: 'For a rigid body accelerating rapidly under external forces, why can we still write τ_CM = dL_CM/dt without adding a fictitious force torque?',
      options: [
        'Because angular momentum is always zero at CM',
        'Because the uniform inertial pseudo-force −mᵢ A_CM acts effectively through CM, producing zero net torque about CM',
        'Because external forces cannot exert torque on a moving body',
        'Only if mass is concentrated at the rim',
      ],
      correctIndex: 1,
      explanation: 'Since $\\sum m_i \\vec{r}_i\' = \\vec{0}$, the fictitious inertial torque $-(\\sum m_i \\vec{r}_i\')\\times\\vec{A}_{\\text{CM}}$ vanishes identically about CM.',
    },
    keywords: ['translation', 'rotation', 'instantaneous center', 'chasles', '12.2'],
  },
  {
    id: 'rotational-kinetic-energy',
    chapterId: 'rigid-body-dynamics',
    order: 3,
    sectionNumber: '12.3',
    title: 'Rotational kinetic energy',
    shortDescription:
      'Kinetic energy of pure fixed-axis rotation K_rot = ½Iω² and the general 3D tensor quadratic form ½ωᵀIω.',
    conceptIntro:
      'When a rigid body rotates about a fixed axis (or spins purely about a stationary center of mass), every particle moves in a circle of perpendicular radius $r_i$ with speed $v_i = \\omega r_i$. Summing all individual particle kinetic energies $\\frac{1}{2}m_i v_i^2$ collects every geometric detail of the body into its moment of inertia $I$, yielding the exact rotational counterpart of translational kinetic energy.',
    physicalInterpretation:
      'Rotational kinetic energy is not a new fundamental type of energy—it is simply the organized sum of ordinary $\\frac{1}{2}m_i v_i^2$ motion across billions of atoms locked onto circular orbits around the spin axis. In full 3D rotation, $\\vec{\\omega}$ may span multiple principal axes simultaneously, turning $K_{\\text{rot}}$ into an energy ellipsoid in $\\vec{\\omega}$-space.',
    mathematicalFormulation: {
      summary:
        'Fixed-axis rotational energy depends quadratically on angular speed $\\omega$, while 3D arbitrary rotation contracts $\\vec{\\omega}$ with $\\vec{L} = \\mathbf{I}\\vec{\\omega}$.',
      equations: [
        {
          label: 'Fixed-Axis Rotational Kinetic Energy',
          latex: 'K_{\\text{rot}} = \\sum_i \\tfrac{1}{2}m_i (\\omega r_i)^2 = \\tfrac{1}{2}I\\omega^2',
          context: 'Direct analog of K_trans = ½mv², with mass m → inertia I and speed v → ω.',
        },
        {
          label: '3D Tensor & Principal-Axis Energy',
          latex: '\\begin{aligned} K_{\\text{rot}} &= \\tfrac{1}{2}\\vec{\\omega}\\cdot\\vec{L} = \\tfrac{1}{2}\\vec{\\omega}^T\\mathbf{I}\\vec{\\omega} \\\\ &= \\tfrac{1}{2}(I_1\\omega_1^2 + I_2\\omega_2^2 + I_3\\omega_3^2) \\end{aligned}',
          context: 'Diagonalized in the body’s principal-axis frame.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Energy storage in a flywheel concentrates near the outer rim where both velocity v = ωr and r²-weighted mass elements contribute strongly to ½Iω².',
      diagram: {
        kind: 'rb-rotational-ke',
        caption: 'Spinning rotor storing energy ½Iω² across concentric rings with speeds v = ωr',
      },
    },
    workedExample: {
      title: 'Flywheel Energy Storage in a Precision Gyro Rotor',
      problem:
        'A solid cylindrical flywheel of mass $M = 10\\text{ kg}$ and radius $R = 0.20\\text{ m}$ spins at $1200\\text{ rpm}$. Calculate its rotational kinetic energy $K_{\\text{rot}}$.',
      given: ['M = 10\\text{ kg}', 'R = 0.20\\text{ m}', 'N = 1200\\text{ rpm}'],
      steps: [
        {
          explanation: 'Convert spin rate to radians per second and compute disk inertia $I = \\frac{1}{2}MR^2$:',
          math: '\\omega = \\frac{1200 \\times 2\\pi}{60} = 40\\pi\\text{ rad/s}, \\quad I = 0.5(10)(0.20)^2 = 0.20\\text{ kg}\\cdot\\text{m}^2',
        },
        {
          explanation: 'Evaluate rotational kinetic energy $K_{\\text{rot}} = \\frac{1}{2}I\\omega^2$:',
          math: 'K_{\\text{rot}} = \\tfrac{1}{2}(0.20)(40\\pi)^2 = 160\\pi^2 \\approx 1579\\text{ J}',
        },
      ],
      answer: '$K_{\\text{rot}} \\approx 1.58\\text{ kJ}$.',
    },
    simulationId: 'rb-translation-rolling',
    checkYourUnderstanding: {
      prompt: 'If a spinning flywheel keeps constant angular momentum L while a clutch cuts its moment of inertia I in half, what happens to its rotational kinetic energy?',
      options: ['It halves', 'It stays constant', 'It doubles, because K = L²/(2I)', 'It quadruples'],
      correctIndex: 2,
      explanation: 'Writing $K_{\\text{rot}} = L^2 / (2I)$ shows that halving $I$ at constant $L$ doubles kinetic energy (internal work was done pulling mass inward).',
    },
    keywords: ['rotational kinetic energy', 'flywheel', 'principal axes', '12.3'],
  },
  {
    id: 'general-rigid-body-kinetic-energy',
    chapterId: 'rigid-body-dynamics',
    order: 4,
    sectionNumber: '12.4',
    title: 'General rigid-body kinetic energy',
    shortDescription:
      'König’s theorem splitting total kinetic energy cleanly into CM translation plus rotation about the center of mass.',
    conceptIntro:
      'When a body both translates and tumbles through space—such as a thrown wrench, a rolling wheel, or a spinning planet—its total kinetic energy is still the sum $\\sum \\frac{1}{2}m_i v_i^2$. Expanding $\\vec{v}_i = \\vec{v}_{\\text{CM}} + \\vec{\\omega}\\times\\vec{r}_i\'$ produces a potential cross term proportional to $\\sum m_i \\vec{r}_i\'$. Because the center of mass satisfies $\\sum m_i \\vec{r}_i\' = \\vec{0}$ by definition, that cross term vanishes completely!',
    physicalInterpretation:
      'König’s theorem proves that total kinetic energy never carries an interference penalty between moving and spinning: it is strictly additive, $K = \\frac{1}{2}Mv_{\\text{CM}}^2 + \\frac{1}{2}I_{\\text{CM}}\\omega^2$. For planar rolling without slipping, you can alternatively evaluate pure rotation about the Instantaneous Center of Zero Velocity: $K = \\frac{1}{2}I_{\\text{IC}}\\omega^2$, and the parallel-axis theorem guarantees both formulas match identically.',
    mathematicalFormulation: {
      summary:
        'Total kinetic energy equals CM translational energy plus rotational energy about CM (or equivalently pure rotation about the IC).',
      equations: [
        {
          label: 'König’s Kinetic Energy Theorem',
          latex: 'K = \\tfrac{1}{2}M v_{\\text{CM}}^2 + \\tfrac{1}{2}I_{\\text{CM}}\\omega^2',
          context: 'Cross term vanishes strictly because Σ mᵢ rᵢ′ = 0 relative to CM.',
        },
        {
          label: 'Instantaneous-Center Equivalence (Rolling)',
          latex: 'K = \\tfrac{1}{2}I_{\\text{IC}}\\omega^2 = \\tfrac{1}{2}(I_{\\text{CM}} + MR^2)\\omega^2',
          context: 'Parallel-axis theorem confirms equivalence whenever v_CM = ωR.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Side-by-side energy accounting for a rolling hoop vs. solid sphere: both share translational ½Mv_CM², while shape factor c = I_CM/(MR²) sets the rotational slice.',
      diagram: {
        kind: 'rb-general-ke',
        caption: 'König decomposition K = K_trans + K_rot and equivalent I_IC rotation about contact point',
      },
    },
    workedExample: {
      title: 'Total Kinetic Energy of a Rolling Solid Cylinder',
      problem:
        'A uniform solid cylinder of mass $M = 4.0\\text{ kg}$ and radius $R = 0.25\\text{ m}$ rolls without slipping along a level floor at $v_{\\text{CM}} = 6.0\\text{ m/s}$. Find $K_{\\text{trans}}$, $K_{\\text{rot}}$, and total kinetic energy $K$.',
      given: ['M = 4.0\\text{ kg}', 'v_{\\text{CM}} = 6.0\\text{ m/s}', 'I_{\\text{CM}} = \\tfrac{1}{2}MR^2'],
      steps: [
        {
          explanation: 'Compute center-of-mass translational kinetic energy:',
          math: 'K_{\\text{trans}} = \\tfrac{1}{2}Mv_{\\text{CM}}^2 = \\tfrac{1}{2}(4.0)(6.0)^2 = 72.0\\text{ J}',
        },
        {
          explanation: 'Substitute $\\omega = v_{\\text{CM}}/R$ and $I_{\\text{CM}} = \\frac{1}{2}MR^2$ into $K_{\\text{rot}}$:',
          math: 'K_{\\text{rot}} = \\tfrac{1}{2}\\left(\\tfrac{1}{2}MR^2\\right)\\left(\\frac{v_{\\text{CM}}}{R}\\right)^2 = \\tfrac{1}{4}Mv_{\\text{CM}}^2 = 36.0\\text{ J}',
        },
      ],
      answer: '$K_{\\text{trans}} = 72.0\\text{ J}$, $K_{\\text{rot}} = 36.0\\text{ J}$, and $K_{\\text{total}} = 108.0\\text{ J}$ (two-thirds translational, one-third rotational).',
    },
    simulationId: 'rb-translation-rolling',
    checkYourUnderstanding: {
      prompt: 'What percentage of total kinetic energy is rotational for a thin circular ring (I_CM = MR²) rolling without slipping?',
      options: ['28.6%', '33.3%', '50.0%', '66.7%'],
      correctIndex: 2,
      explanation: 'Since $K_{\\text{rot}}/K = \\frac{c}{1+c}$ and $c = 1$ for a ring, $1/(1+1) = 50.0\\%$.',
    },
    keywords: ['konig theorem', 'general kinetic energy', 'translational and rotational', '12.4'],
  },
  {
    id: 'rolling-body-dynamics',
    chapterId: 'rigid-body-dynamics',
    order: 5,
    sectionNumber: '12.5',
    title: 'Rolling-body dynamics',
    shortDescription:
      'Coupled incline acceleration a = g sin θ / (1 + c), static friction torque, and the critical slip boundary μ_s ≥ [c/(1+c)] tan θ.',
    conceptIntro:
      'When a sphere, cylinder, or hoop rolls down a hill of angle $\\theta$, gravity pulls through the center of mass and therefore exerts zero torque about CM. The rolling spin is driven entirely by static friction $f_s$ gripping the ramp upward! Because pure rolling locks $a_{\\text{CM}} = \\alpha R$, Newton’s translational and rotational equations fix both the acceleration and the exact static friction needed.',
    physicalInterpretation:
      'Higher shape factor $c = I_{\\text{CM}}/(MR^2)$ means more rotational inertia demands a larger static friction torque, holding back the center of mass. Remarkably, mass $M$ and radius $R$ cancel out completely—a tiny marble and a giant boulder of the same geometry tie in a rolling race, provided $\\mu_s$ exceeds the critical no-slip threshold.',
    mathematicalFormulation: {
      summary:
        'Solving $Mg\\sin\\theta - f_s = Ma_{\\text{CM}}$ with $f_s R = c M R^2 (a_{\\text{CM}}/R)$ yields universal shape-factor scaling.',
      equations: [
        {
          label: 'Pure-Rolling Incline Acceleration',
          latex: 'a_{\\text{CM}} = \\frac{g\\sin\\theta}{1 + c}, \\qquad c = \\frac{I_{\\text{CM}}}{MR^2}',
          context: 'Solid sphere (c=2/5) beats disk (1/2), spherical shell (2/3), and ring (1).',
        },
        {
          label: 'Required Friction & Critical Slip Coefficient',
          latex: 'f_s = \\frac{c}{1 + c}Mg\\sin\\theta, \\qquad \\mu_{\\text{crit}} = \\frac{c}{1 + c}\\tan\\theta',
          context: 'If μ_s < μ_crit, the body slides and spins simultaneously with f_k = μ_k N.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Free-body diagram on an incline showing gravity mg, normal support N, and static friction f_s generating clockwise torque f_s R without dissipating energy.',
      diagram: {
        kind: 'rb-rolling-dynamics',
        caption: 'Coupled force and torque FBD for a round body rolling without slipping on an incline',
      },
    },
    workedExample: {
      title: 'Critical Static Friction for a Solid Sphere on a Steep Ramp',
      problem:
        'A uniform solid sphere ($c = 2/5$) is released from rest on a $37^\\circ$ incline ($\\tan 37^\\circ \\approx 0.750$). What minimum coefficient of static friction $\\mu_s$ prevents slipping, and what is its acceleration ($g = 10\\text{ m/s}^2$, $\\sin 37^\\circ = 0.60$)?',
      given: ['c = 2/5 = 0.40', '\\sin 37^\\circ = 0.60', '\\tan 37^\\circ = 0.75'],
      steps: [
        {
          explanation: 'Evaluate the pure-rolling acceleration $a_{\\text{CM}} = \\frac{g\\sin\\theta}{1 + c}$:',
          math: 'a_{\\text{CM}} = \\frac{10(0.60)}{1 + 0.40} = \\frac{6.0}{1.4} \\approx 4.29\\text{ m/s}^2',
        },
        {
          explanation: 'Find the minimum friction coefficient $\\mu_{\\text{crit}} = \\frac{c}{1 + c}\\tan\\theta$:',
          math: '\\mu_{\\text{crit}} = \\frac{0.40}{1.40}(0.75) = \\frac{2}{7}(0.75) \\approx 0.214',
        },
      ],
      answer: '$a_{\\text{CM}} \\approx 4.29\\text{ m/s}^2$, requiring $\\mu_s \\ge 0.214$ for pure rolling.',
    },
    simulationId: 'rb-translation-rolling',
    checkYourUnderstanding: {
      prompt: 'During pure rolling down a ramp (static friction, no slipping), how much mechanical energy is dissipated into heat by static friction f_s?',
      options: [
        'All of the potential energy mgh',
        'Zero—the instantaneous velocity of the contact point is zero, so f_s does zero net work',
        'Half of the rotational kinetic energy',
        'Equal to μ_s m g h',
      ],
      correctIndex: 1,
      explanation: 'Static friction acts at the Instantaneous Center where $\\vec{v}_{\\text{contact}} = \\vec{0}$, so $P = \\vec{f}_s\\cdot\\vec{v}_{\\text{contact}} = 0$ and total mechanical energy is conserved.',
    },
    keywords: ['rolling dynamics', 'critical friction', 'incline', 'shape factor', '12.5'],
  },
  {
    id: 'rotational-equations-of-motion',
    chapterId: 'rigid-body-dynamics',
    order: 6,
    sectionNumber: '12.6',
    title: 'Rotational equations of motion',
    shortDescription:
      'Fixed-axis dynamics τ_net = Iα, coupled spool/pulley tension systems, and rotational work-energy W_rot = ∫τ dθ.',
    conceptIntro:
      'To predict the motion of any rigid mechanism—a massive pulley driving an Atwood block, an unwinding yo-yo, or a hinged beam released from horizontal—you combine Newton’s Second Law for each translating mass with the rotational equation of motion $\\tau_{\\text{net}} = I\\alpha$ for each rigid rotor, linked by geometric no-slip rope constraints ($a = \\alpha R$).',
    physicalInterpretation:
      'Unlike an idealized massless pulley where rope tension stays equal on both sides, an accelerating massive pulley requires a genuine torque difference $(T_2 - T_1)R = I\\alpha$ to spin up. Equivalently, integrating torque over swept angle yields rotational work $\\int \\tau\\,d\\theta = \\Delta K_{\\text{rot}}$.',
    mathematicalFormulation: {
      summary:
        'Fixed-axis torque drives angular acceleration $\\alpha$ and transfers mechanical work across angular displacements.',
      equations: [
        {
          label: 'Fixed-Axis Rotational Equation of Motion',
          latex: '\\tau_{\\text{net},z} = \\sum_k (\\vec{r}_k \\times \\vec{F}_k)_z = I\\alpha',
          context: 'Applies cleanly about any fixed axis or the body’s CM.',
        },
        {
          label: 'Unwinding Yo-Yo / Massive Pulley',
          latex: '\\begin{aligned} Mg - T &= Ma_{\\text{CM}} \\\\ T R &= I_{\\text{CM}}\\alpha, \\quad a_{\\text{CM}} = \\alpha R \\end{aligned}',
          context: 'Eliminating T yields a_CM = g / (1 + I_CM/(MR²)).',
        },
        {
          label: 'Rotational Work & Power',
          latex: 'W_{\\text{rot}} = \\int_{\\theta_1}^{\\theta_2} \\tau_z\\,d\\theta = \\Delta K_{\\text{rot}}, \\qquad P = \\tau_z \\omega',
          context: 'Instantaneous mechanical power delivered to a rotating shaft.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Unwinding spool (yo-yo) vs. falling-mass flywheel: rope tension pulls up on CM while simultaneously applying tangential torque TR to spin up I_CM.',
      diagram: {
        kind: 'rb-equations-motion',
        caption: 'Coupled force and torque balance on an unwinding rigid spool / massive pulley',
      },
    },
    workedExample: {
      title: 'Falling Bucket Spinning a Massive Cylindrical Drum',
      problem:
        'A bucket of mass $m = 2.0\\text{ kg}$ hangs from a light cord wrapped around a solid drum of mass $M = 4.0\\text{ kg}$ ($I = \\frac{1}{2}MR^2$) mounted on frictionless axle bearings. Find the downward acceleration $a$ of the bucket ($g = 9.8\\text{ m/s}^2$).',
      given: ['m = 2.0\\text{ kg}', 'M = 4.0\\text{ kg}', 'I = \\tfrac{1}{2}MR^2'],
      steps: [
        {
          explanation: 'Write Newton II for the bucket and $\\tau = I\\alpha$ for the drum:',
          math: 'mg - T = ma, \\qquad TR = \\left(\\tfrac{1}{2}MR^2\\right)\\frac{a}{R} \\implies T = \\tfrac{1}{2}Ma',
        },
        {
          explanation: 'Substitute $T = \\frac{1}{2}Ma$ into the bucket equation and solve for $a$:',
          math: 'a = \\frac{mg}{m + \\tfrac{1}{2}M} = \\frac{2.0(9.8)}{2.0 + 2.0} = 4.90\\text{ m/s}^2',
        },
      ],
      answer: '$a = 4.90\\text{ m/s}^2$ (half of free-fall gravity, with cord tension $T = 9.8\\text{ N}$).',
    },
    simulationId: 'rb-pendulums',
    checkYourUnderstanding: {
      prompt: 'A heavy cord unwinds without slipping from a solid disk yo-yo (c = ½) falling straight down. What is the yo-yo’s downward acceleration?',
      options: ['g', '(2/3) g', '(1/2) g', '(1/3) g'],
      correctIndex: 1,
      explanation: 'Just like rolling down a vertical $90^\\circ$ incline, $a = \\frac{g}{1 + 1/2} = \\frac{2}{3}g$.',
    },
    keywords: ['rotational equations of motion', 'yo-yo', 'massive pulley', 'rotational work', '12.6'],
  },
  {
    id: 'physical-pendulum',
    chapterId: 'rigid-body-dynamics',
    order: 7,
    sectionNumber: '12.7',
    title: 'Physical pendulum',
    shortDescription:
      'Small-angle oscillations of an arbitrary rigid body pivoted distance d from CM, reduced length L_eq = I/(Md), and minimum period at d = k_CM.',
    conceptIntro:
      'Any rigid body suspended from a horizontal frictionless pivot a distance $d$ from its center of mass oscillates back and forth under gravity as a physical pendulum. Unlike an idealized point bob on a massless string, the body’s extended mass distribution resists angular acceleration through its full pivot inertia $I_{\\text{pivot}} = I_{\\text{CM}} + Md^2$.',
    physicalInterpretation:
      'Matching the physical pendulum’s period to a simple pendulum defines the reduced (equivalent) length $L_{\\text{eq}} = \\frac{I_{\\text{pivot}}}{Md} = d + \\frac{k_{\\text{CM}}^2}{d}$. Notice something extraordinary: as you move the pivot closer to the CM ($d \\to 0$), the restoring torque vanishes and $T \\to \\infty$; as $d \\to \\infty$, inertia grows as $Md^2$ and $T$ rises again. Right between them, at $d = k_{\\text{CM}}$, the period reaches a strict global minimum!',
    mathematicalFormulation: {
      summary:
        'Using $\\sin\\theta \\approx \\theta$ turns the exact nonlinear gravity torque into simple harmonic angular motion.',
      equations: [
        {
          label: 'Physical Pendulum Equation & Period',
          latex: '\\begin{aligned} I\\ddot{\\theta} &= -Mgd\\sin\\theta \\approx -Mgd\\theta \\\\ T &= 2\\pi\\sqrt{\\frac{I}{Mgd}} \\end{aligned}',
          context: 'Here I is the total moment of inertia about the pivot axis.',
        },
        {
          label: 'Equivalent Length & Minimum Period',
          latex: 'L_{\\text{eq}} = \\frac{I}{Md} = d + \\frac{k_{\\text{CM}}^2}{d}, \\qquad d_{\\min T} = k_{\\text{CM}}',
          context: 'Period is minimized when pivot offset equals CM radius of gyration k_CM.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Arbitrary rigid body pivoted at O showing gravity Mg acting at CM (distance d) and the Center of Oscillation / Percussion located at distance L_eq below O.',
      diagram: {
        kind: 'rb-physical-pendulum',
        caption: 'Physical pendulum pivot O, center of mass CM at offset d, and equivalent length L_eq',
      },
    },
    workedExample: {
      title: 'Uniform Meter Stick Swung from One End vs. Optimal Pivot',
      problem:
        'A uniform rigid bar of length $L = 1.20\\text{ m}$ swings as a physical pendulum. Find its equivalent simple-pendulum length $L_{\\text{eq}}$ when pivoted at one end ($d = L/2$), and find the pivot offset $d_{\\min}$ that gives the fastest possible oscillation.',
      given: ['L = 1.20\\text{ m}', 'I_{\\text{CM}} = \\tfrac{1}{12}ML^2', 'k_{\\text{CM}} = L/\\sqrt{12}'],
      steps: [
        {
          explanation: 'At the end pivot ($d = L/2$), $I_{\\text{end}} = \\frac{1}{3}ML^2$, giving equivalent length:',
          math: 'L_{\\text{eq}} = \\frac{\\frac{1}{3}ML^2}{M(L/2)} = \\frac{2}{3}L = 0.80\\text{ m}',
        },
        {
          explanation: 'The global minimum period occurs where pivot distance equals $k_{\\text{CM}}$:',
          math: 'd_{\\min} = k_{\\text{CM}} = \\frac{1.20}{\\sqrt{12}} \\approx 0.346\\text{ m from CM}',
        },
      ],
      answer: '$L_{\\text{eq}} = 0.80\\text{ m}$ at the end; shortest period occurs at $d_{\\min} \\approx 0.346\\text{ m}$ from CM (where $L_{\\text{eq,min}} = 2k_{\\text{CM}} \\approx 0.693\\text{ m}$).',
    },
    simulationId: 'rb-pendulums',
    checkYourUnderstanding: {
      prompt: 'For a uniform rod of length L, where should you drill the pivot hole to achieve the shortest possible oscillation period?',
      options: [
        'Directly at the center of mass (d = 0)',
        'At one end (d = L/2)',
        'At d = k_CM = L/√12 from the center of mass',
        'As far from the rod as possible',
      ],
      correctIndex: 2,
      explanation: 'Minimizing $L_{\\text{eq}}(d) = d + k_{\\text{CM}}^2/d$ gives $dL_{\\text{eq}}/dd = 1 - k_{\\text{CM}}^2/d^2 = 0 \\implies d = k_{\\text{CM}}$.',
    },
    keywords: ['physical pendulum', 'equivalent length', 'center of percussion', 'minimum period', '12.7'],
  },
  {
    id: 'compound-pendulum',
    chapterId: 'rigid-body-dynamics',
    order: 8,
    sectionNumber: '12.8',
    title: 'Compound pendulum',
    shortDescription:
      'Multi-part composite pendulums (rod + bob) and Kater’s reversible pendulum symmetry d₁d₂ = k²_CM.',
    conceptIntro:
      'Real precision clocks and mechanical linkages are compound pendulums assembled from multiple rigid components—such as a heavy brass bob clamped onto a slender steel rod, or a disk welded to a hanger bar. Using superposition, you sum the pivot moments of inertia $I_{\\text{total}} = \\sum (I_{\\text{CM},j} + m_j d_j^2)$ and total static gravity moment $\\sum m_j d_j$ around the hinge.',
    physicalInterpretation:
      'A classic triumph of compound pendulum symmetry is Kater’s reversible pendulum: because $L_{\\text{eq}} = d + k_{\\text{CM}}^2/d$, any two distinct pivot points on opposite sides of CM satisfying $d_1 d_2 = k_{\\text{CM}}^2$ produce the exact same period $T$ corresponding to $L_{\\text{eq}} = d_1 + d_2$, letting experimentalists measure local gravity $g = 4\\pi^2 (d_1 + d_2)/T^2$ to part-per-million precision without knowing $I_{\\text{CM}}$!',
    mathematicalFormulation: {
      summary:
        'Composite assembly sums component inertias and weights around the pivot, while Kater reciprocity eliminates $I_{\\text{CM}}$.',
      equations: [
        {
          label: 'Composite Compound Pendulum Period',
          latex: 'T = 2\\pi\\sqrt{\\frac{\\sum_j (I_{\\text{CM},j} + m_j d_j^2)}{g\\sum_j m_j d_j}}',
          context: 'Each part j has center-of-mass distance dⱼ measured from the common pivot.',
        },
        {
          label: 'Kater Reversible Pivot Reciprocity',
          latex: '\\begin{aligned} T(d_1) = T(d_2) \\;(d_1 \\ne d_2) &\\implies L_{\\text{eq}} = d_1 + d_2 \\\\ g &= \\frac{4\\pi^2(d_1 + d_2)}{T^2} \\end{aligned}',
          context: 'Allows precision measurement of g purely from pivot separation d₁ + d₂ and period T.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Rod-plus-bob compound pendulum juxtaposed with the conjugate Kater pivot point d₂ on the opposite side of CM sharing the exact same period T.',
      diagram: {
        kind: 'rb-compound-pendulum',
        caption: 'Compound rod-and-bob pendulum with reciprocal Kater pivot d₂ = k²_CM / d₁',
      },
    },
    workedExample: {
      title: 'Period of a Compound Rod-and-Disk Pendulum',
      problem:
        'A uniform slender rod ($m_r = 1.0\\text{ kg}$, $L = 1.0\\text{ m}$) is pivoted at its top end, with a small solid sphere ($m_b = 2.0\\text{ kg}$, radius $r = 0.10\\text{ m}$) attached at the bottom ($d_b = 1.0\\text{ m}$). Find the compound pendulum’s equivalent length $L_{\\text{eq}}$.',
      given: ['m_r = 1.0\\text{ kg},\\; L = 1.0\\text{ m}', 'm_b = 2.0\\text{ kg},\\; r = 0.10\\text{ m}'],
      steps: [
        {
          explanation: 'Compute total inertia about the top pivot:',
          math: 'I = \\tfrac{1}{3}(1.0)(1.0)^2 + \\left[\\tfrac{2}{5}(2.0)(0.10)^2 + 2.0(1.0)^2\\right] = 0.333 + 2.008 = 2.341\\text{ kg}\\cdot\\text{m}^2',
        },
        {
          explanation: 'Divide by the total static mass-distance moment $\\sum m_j d_j$:',
          math: '\\sum m_j d_j = 1.0(0.50) + 2.0(1.0) = 2.50\\text{ kg}\\cdot\\text{m} \\implies L_{\\text{eq}} = \\frac{2.341}{2.50} \\approx 0.936\\text{ m}',
        },
      ],
      answer: '$L_{\\text{eq}} \\approx 0.936\\text{ m}$ (giving period $T = 2\\pi\\sqrt{0.936/9.81} \\approx 1.94\\text{ s}$).',
    },
    simulationId: 'rb-pendulums',
    checkYourUnderstanding: {
      prompt: 'If a reversible Kater pendulum gives the exact same period T when hung from two asymmetric knife-edges separated by D = d₁ + d₂ = 0.994 m, what is its equivalent simple-pendulum length?',
      options: ['0.497 m', '0.994 m', '1.988 m', 'Cannot be found without knowing the total mass'],
      correctIndex: 1,
      explanation: 'Whenever $d_1 \\ne d_2$ yield equal periods, $d_1 d_2 = k_{\\text{CM}}^2$, so $L_{\\text{eq}} = d_1 + d_2 = 0.994\\text{ m}$ directly.',
    },
    keywords: ['compound pendulum', 'kater pendulum', 'composite inertia', '12.8'],
  },
  {
    id: 'torsional-pendulum',
    chapterId: 'rigid-body-dynamics',
    order: 9,
    sectionNumber: '12.9',
    title: 'Torsional pendulum',
    shortDescription:
      'Purely harmonic twisting oscillations τ = −κθ with exact amplitude-independent period T = 2π√(I/κ).',
    conceptIntro:
      'Suspend a rigid disk or irregular mechanical component from a thin elastic wire or quartz fiber aligned with its vertical center of mass. Twisting the body through an angle $\\theta$ twists the wire, which exerts an elastic restoring torque $\\tau = -\\kappa\\theta$ proportional to angle—not $\\sin\\theta$. Even for large twist angles within the wire’s elastic limit, the motion is exact simple harmonic motion.',
    physicalInterpretation:
      'Because gravity pulls vertically along the suspension axis and creates zero restoring torque, a torsional pendulum works identically inside an orbiting space station! Engineers routinely use torsional pendulums to measure unknown moments of inertia $I_{\\text{obj}}$ of oddly shaped satellites or machine parts simply by timing how much the period increases when the object is placed on a calibrated cradle.',
    mathematicalFormulation: {
      summary:
        'Hookean torsional stiffness $\\kappa$ creates exact linear harmonic oscillation governed by $\\sqrt{\\kappa/I}$.',
      equations: [
        {
          label: 'Torsional Equation of Motion & Period',
          latex: 'I\\ddot{\\theta} = -\\kappa\\theta \\implies \\omega_n = \\sqrt{\\frac{\\kappa}{I}}, \\qquad T = 2\\pi\\sqrt{\\frac{I}{\\kappa}}',
          context: 'Period is strictly independent of amplitude (isochronous) without any small-angle approximation.',
        },
        {
          label: 'Measuring Unknown Moment of Inertia',
          latex: 'I_{\\text{obj}} = I_{\\text{cradle}}\\left[\\left(\\frac{T_{\\text{loaded}}}{T_0}\\right)^2 - 1\\right]',
          context: 'Ratio of squared periods cancels the wire torsion constant κ completely.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Disk suspended by a vertical torsion fiber oscillating between −θ₀ and +θ₀ alongside its sinusoidal θ(t) trace and elastic energy exchange ½κθ² ↔ ½Iθ̇².',
      diagram: {
        kind: 'rb-torsional-pendulum',
        caption: 'Torsional pendulum twisted by angle θ against restoring fiber torque τ = −κθ',
      },
    },
    workedExample: {
      title: 'Calibrating an Irregular Drone Frame on a Torsional Cradle',
      problem:
        'An empty calibrated turntable of known inertia $I_0 = 0.040\\text{ kg}\\cdot\\text{m}^2$ oscillates on a torsion wire with period $T_0 = 2.00\\text{ s}$. When a drone chassis is centered on top, the period slows to $T = 3.00\\text{ s}$. Find the wire constant $\\kappa$ and the drone’s moment of inertia $I_{\\text{drone}}$.',
      given: ['I_0 = 0.040\\text{ kg}\\cdot\\text{m}^2', 'T_0 = 2.00\\text{ s}', 'T = 3.00\\text{ s}'],
      steps: [
        {
          explanation: 'Use the period-squared ratio to isolate $I_{\\text{drone}}$ without needing $\\kappa$ first:',
          math: 'I_{\\text{drone}} = 0.040\\left[\\left(\\frac{3.00}{2.00}\\right)^2 - 1\\right] = 0.040(2.25 - 1) = 0.050\\text{ kg}\\cdot\\text{m}^2',
        },
        {
          explanation: 'Solve $T_0 = 2\\pi\\sqrt{I_0/\\kappa}$ for the torsional stiffness $\\kappa$:',
          math: '\\kappa = \\frac{4\\pi^2 I_0}{T_0^2} = \\frac{4\\pi^2(0.040)}{4.00} = 0.040\\pi^2 \\approx 0.395\\text{ N}\\cdot\\text{m/rad}',
        },
      ],
      answer: '$I_{\\text{drone}} = 0.050\\text{ kg}\\cdot\\text{m}^2$ and $\\kappa \\approx 0.395\\text{ N}\\cdot\\text{m/rad}$.',
    },
    simulationId: 'rb-pendulums',
    checkYourUnderstanding: {
      prompt: 'If you double the torsion wire’s stiffness κ while keeping the suspended disk unchanged, how does the oscillation period T change?',
      options: ['Doubles', 'Increases by √2', 'Decreases by a factor of √2', 'Halves'],
      correctIndex: 2,
      explanation: 'Since $T = 2\\pi\\sqrt{I/\\kappa}$, doubling $\\kappa$ divides the period by $\\sqrt{2}$.',
    },
    keywords: ['torsional pendulum', 'torsion constant', 'isochronous', '12.9'],
  },
  {
    id: 'gyroscopic-motion',
    chapterId: 'rigid-body-dynamics',
    order: 10,
    sectionNumber: '12.10',
    title: 'Gyroscopic motion',
    shortDescription:
      'Why a fast-spinning wheel defies gravity by precessing sideways: τ = dL/dt perpendicular to spin angular momentum L_s.',
    conceptIntro:
      'Hold a non-spinning bicycle wheel by one end of its axle and let go: gravity exerts a horizontal torque pointing sideways, tipping the wheel downward toward the floor. Spin that wheel rapidly first, however, and something seemingly magical happens—instead of falling, the axle sweeps steadily in a horizontal circle around the support stand!',
    physicalInterpretation:
      'There is no anti-gravity magic: gravity’s torque $\\vec{\\tau} = \\vec{r}\\times M\\vec{g}$ is still horizontal and perpendicular to the wheel’s large spin angular momentum $\\vec{L}_s$. Because $\\Delta\\vec{L} = \\vec{\\tau}\\,dt$ pushes the tip of $\\vec{L}$ horizontally sideways rather than downward, the vector $\\vec{L}$ swings around the vertical axis at constant tilt, producing steady gyroscopic precession.',
    mathematicalFormulation: {
      summary:
        'In the fast-spin limit ($L_s \\gg I_1\\Omega_p$), horizontal gravity torque rotates $\\vec{L}_s$ cleanly around the vertical z-axis.',
      equations: [
        {
          label: 'Vector Precession Law',
          latex: '\\vec{\\tau} = \\frac{d\\vec{L}}{dt} = \\vec{\\Omega}_p \\times \\vec{L}',
          context: 'Right-hand rule gives the horizontal precession direction from τ = r × Mg.',
        },
        {
          label: 'Steady Precession Angular Speed',
          latex: '\\Omega_p = \\frac{\\tau}{L_s\\sin\\theta} = \\frac{Mgd}{I_s \\omega_s}',
          context: 'Notice sin θ cancels identically: precession rate is independent of tilt angle θ!',
        },
      ],
    },
    visualExplanation: {
      description:
        'Spinning gyroscope wheel at pivot offset d showing horizontal gravity torque τ perpendicular to L_s, sweeping L_s around a horizontal precession circle at Ω_p.',
      diagram: {
        kind: 'rb-gyroscope',
        caption: 'Horizontal torque τ = r × Mg turning spin angular momentum L_s sideways at Ω_p',
      },
    },
    workedExample: {
      title: 'Steady Precession of a Counterbalanced Flywheel Gyroscope',
      problem:
        'A rotor of mass $M = 1.5\\text{ kg}$ and spin inertia $I_s = 3.0\\times 10^{-3}\\text{ kg}\\cdot\\text{m}^2$ is mounted at distance $d = 0.12\\text{ m}$ from a pivot and spun at $\\omega_s = 200\\text{ rad/s}$. Find its steady precession angular velocity $\\Omega_p$ and precession period $T_p$ ($g = 9.81\\text{ m/s}^2$).',
      given: ['M = 1.5\\text{ kg}', 'd = 0.12\\text{ m}', 'I_s = 3.0\\times 10^{-3}\\text{ kg}\\cdot\\text{m}^2', '\\omega_s = 200\\text{ rad/s}'],
      steps: [
        {
          explanation: 'Compute spin angular momentum $L_s = I_s\\omega_s$:',
          math: 'L_s = (3.0\\times 10^{-3})(200) = 0.60\\text{ kg}\\cdot\\text{m}^2/\\text{s}',
        },
        {
          explanation: 'Evaluate steady precession rate $\\Omega_p = Mgd / L_s$ and period $T_p = 2\\pi/\\Omega_p$:',
          math: '\\Omega_p = \\frac{1.5(9.81)(0.12)}{0.60} = 2.943\\text{ rad/s}, \\quad T_p = \\frac{2\\pi}{2.943} \\approx 2.13\\text{ s}',
        },
      ],
      answer: '$\\Omega_p \\approx 2.94\\text{ rad/s}$ ($T_p \\approx 2.13\\text{ s}$). Spinning faster slows down precession!',
    },
    simulationId: 'rb-gyroscope-top',
    checkYourUnderstanding: {
      prompt: 'As friction gradually slows a gyroscope’s spin speed ω_s, what happens to its precession rate Ω_p (before it finally tips over)?',
      options: [
        'Precession slows down proportionally',
        'Precession speeds up (Ω_p = Mgd / I_s ω_s)',
        'Precession stops immediately',
        'Precession reverses direction',
      ],
      correctIndex: 1,
      explanation: 'Because $\\Omega_p = Mgd / (I_s\\omega_s)$ is inversely proportional to spin $\\omega_s$, slowing the flywheel makes the axle precess faster!',
    },
    keywords: ['gyroscope', 'gyroscopic motion', 'steady precession', 'angular momentum', '12.10'],
  },
  {
    id: 'precession-and-nutation',
    chapterId: 'rigid-body-dynamics',
    order: 11,
    sectionNumber: '12.11',
    title: 'Precession and nutation',
    shortDescription:
      'Dipping and nodding oscillation (nutation) superimposed on precession, cusped vs. looping trajectories, and sleeping-top stability.',
    conceptIntro:
      'Pure circular precession $\\Omega_p$ requires giving the gyroscope axle just the right initial sideways push. If instead you simply release a spinning top from rest at tilt $\\theta_0$, it initially drops slightly under gravity—converting potential energy into kinetic energy and generating an upward gyroscopic reaction that bounces the axle back up! That rhythmic nodding of $\\theta(t)$ superimposed on azimuth precession $\\phi(t)$ is called nutation.',
    physicalInterpretation:
      'Because gravity does no work during pure vertical rotation and exerts zero torque around the vertical $z$-axis or symmetry axis $\\hat{e}_3$, three quantities stay strictly conserved: total energy $E$, vertical momentum $L_z$, and spin $L_3$. Reducing the system to a 1D effective potential $U_{\\text{eff}}(\\theta)$ reveals why the top bounces cleanly between $\\theta_{\\min}$ and $\\theta_{\\max}$—and why a vertical "sleeping" top stays upright only above the threshold $L_3^2 \\ge 4MgdI_1$.',
    mathematicalFormulation: {
      summary:
        'Effective-potential oscillations in $\\theta(t)$ modulate $\\dot{\\phi}(t)$ at the fast nutation frequency $\\omega_{\\text{nut}} \\approx L_3/I_1$.',
      equations: [
        {
          label: 'Conserved Top Constants & Precession Coupling',
          latex: 'L_3 = I_3\\omega_3 = \\text{const}, \\qquad \\dot{\\phi} = \\frac{L_z - L_3\\cos\\theta}{I_1\\sin^2\\theta}',
          context: 'Azimuthal rate ϕ̇ varies smoothly as tilt θ(t) nods up and down.',
        },
        {
          label: 'Fast-Spin Nutation Frequency & Sleeping Stability',
          latex: '\\begin{aligned} \\omega_{\\text{nut}} &\\approx \\frac{I_3 \\omega_s}{I_1} \\\\ L_3^2 &\\ge 4 M g d I_1 \\;(\\text{upright stability}) \\end{aligned}',
          context: 'When L_3 falls below √(4MgdI₁), an upright sleeping top tips and begins precessing.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Unit-sphere trace of the top’s symmetry axis comparing smooth precession (circle) against zero-initial-push nutation cusps and reverse loops.',
      diagram: {
        kind: 'rb-precession-nutation',
        caption: 'Precession plus nodding nutation loops traced by a spinning top’s symmetry axis',
      },
    },
    workedExample: {
      title: 'Minimum Spin to Keep a Vertical Top "Sleeping"',
      problem:
        'A symmetric top has $M = 0.50\\text{ kg}$, CM offset $d = 0.060\\text{ m}$, spin inertia $I_3 = 4.0\\times 10^{-4}\\text{ kg}\\cdot\\text{m}^2$, and transverse inertia about its tip $I_1 = 2.0\\times 10^{-3}\\text{ kg}\\cdot\\text{m}^2$. Find the minimum spin speed $\\omega_s$ required for upright sleeping stability ($g = 9.81\\text{ m/s}^2$).',
      given: ['M = 0.50\\text{ kg},\\; d = 0.060\\text{ m}', 'I_3 = 4.0\\times 10^{-4}', 'I_1 = 2.0\\times 10^{-3}'],
      steps: [
        {
          explanation: 'Apply the critical stability condition $L_3^2 = 4MgdI_1$:',
          math: 'L_{3,\\min} = \\sqrt{4(0.50)(9.81)(0.060)(2.0\\times 10^{-3})} = \\sqrt{2.354\\times 10^{-3}} \\approx 0.0485\\text{ kg}\\cdot\\text{m}^2/\\text{s}',
        },
        {
          explanation: 'Divide by $I_3$ to get minimum angular speed $\\omega_{s,\\min}$:',
          math: '\\omega_{s,\\min} = \\frac{0.0485}{4.0\\times 10^{-4}} \\approx 121\\text{ rad/s}\\;(\\approx 1160\\text{ rpm})',
        },
      ],
      answer: '$\\omega_{s,\\min} \\approx 121\\text{ rad/s}$ (also giving nutation frequency $\\omega_{\\text{nut}} \\approx 24.3\\text{ rad/s}$).',
    },
    simulationId: 'rb-gyroscope-top',
    checkYourUnderstanding: {
      prompt: 'When a fast-spinning gyroscope axle is released gently from rest at tilt θ₀ without an initial horizontal push, what path does its tip initially trace?',
      options: [
        'A perfectly flat horizontal circle from t = 0',
        'A straight vertical drop to the floor',
        'A cusped trajectory: it dips slightly under gravity, swings sideways, and rises back to θ₀ repeatedly',
        'It accelerates straight upward',
      ],
      correctIndex: 2,
      explanation: 'At $t = 0$, $\\dot{\\phi} = 0$, so gravity accelerates $\\theta$ downward slightly until gyroscopic coupling builds $\\dot{\\phi}$ and lifts the axle back up to form periodic cusps.',
    },
    keywords: ['precession', 'nutation', 'sleeping top', 'heavy symmetric top', '12.11'],
  },
  {
    id: 'eulers-equations',
    chapterId: 'rigid-body-dynamics',
    order: 12,
    sectionNumber: '12.12',
    title: "Euler's equations of rigid-body motion",
    shortDescription:
      'Rotating body-frame equations I₁ω̇₁ − (I₂ − I₃)ω₂ω₃ = τ₁ coupling principal moments of inertia to applied torques.',
    conceptIntro:
      'In a fixed inertial lab frame, the inertia tensor $\\mathbf{I}(t)$ changes constantly as an asymmetric rigid body tumbles, making $\\vec{\\tau} = d(\\mathbf{I}\\vec{\\omega})/dt$ cumbersome. Leonhard Euler solved this brilliantly by jumping into a frame glued directly to the body’s three principal axes! In that body-fixed frame, $I_1, I_2, I_3$ are pure constants, and the price of riding a rotating frame is simply the $\\vec{\\omega}\\times\\vec{L}$ transport term.',
    physicalInterpretation:
      'Euler’s equations show why spinning a crooked object feels nonlinear gyroscopic kicks even with small torques: the cross-coupling terms $(I_2 - I_3)\\omega_2\\omega_3$ act like internal centrifugal torques twisting angular velocity between principal axes whenever the body has unequal principal moments.',
    mathematicalFormulation: {
      summary:
        'Applying the rotating-frame derivative identity $\\left(\\frac{d\\vec{L}}{dt}\\right)_{\\text{space}} = \\left(\\frac{d\\vec{L}}{dt}\\right)_{\\text{body}} + \\vec{\\omega}\\times\\vec{L}$ in principal coordinates gives three coupled first-order ODEs.',
      equations: [
        {
          label: "Euler's Equations (Principal-Axis Body Frame)",
          latex: '\\begin{aligned} I_1\\dot{\\omega}_1 - (I_2 - I_3)\\omega_2\\omega_3 &= \\tau_1 \\\\ I_2\\dot{\\omega}_2 - (I_3 - I_1)\\omega_3\\omega_1 &= \\tau_2 \\\\ I_3\\dot{\\omega}_3 - (I_1 - I_2)\\omega_1\\omega_2 &= \\tau_3 \\end{aligned}',
          context: 'Principal moments I₁, I₂, I₃ remain constant in time.',
        },
        {
          label: 'Rotating-Frame Transport Identity',
          latex: '\\left(\\frac{d\\vec{L}}{dt}\\right)_{\\text{space}} = \\left(\\frac{d\\vec{L}}{dt}\\right)_{\\text{body}} + \\vec{\\omega}\\times\\vec{L} = \\vec{\\tau}',
          context: 'Valid for any vector differentiated between inertial and rotating body frames.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Body-fixed principal frame (e₁, e₂, e₃) rotating at ω relative to inertial space, generating the ω × L cross-coupling torque terms inside Euler’s equations.',
      diagram: {
        kind: 'rb-euler-equations',
        caption: 'Body-fixed principal axes (I₁, I₂, I₃) coupled by inertial derivative (dL/dt)_body + ω × L = τ',
      },
    },
    workedExample: {
      title: 'Torques Needed for Forced Steady Wobble of an Asymmetric Rotor',
      problem:
        'An asymmetric spacecraft module with principal moments $I_1 = 2.0$, $I_2 = 5.0$, $I_3 = 6.0\\text{ kg}\\cdot\\text{m}^2$ is forced by thrusters to hold constant body-frame spin $\\vec{\\omega} = (1.0, 2.0, 0)\\text{ rad/s}$ ($\\dot{\\vec{\\omega}} = \\vec{0}$). What thruster torque $\\vec{\\tau}$ is required?',
      given: ['I_1 = 2.0, I_2 = 5.0, I_3 = 6.0', '\\omega_1 = 1.0, \\omega_2 = 2.0, \\omega_3 = 0', '\\dot{\\vec{\\omega}} = \\vec{0}'],
      steps: [
        {
          explanation: 'Set $\\dot{\\omega}_1 = \\dot{\\omega}_2 = \\dot{\\omega}_3 = 0$ in Euler’s equations:',
          math: '\\tau_1 = -(I_2 - I_3)\\omega_2(0) = 0, \\qquad \\tau_2 = -(I_3 - I_1)(0)\\omega_1 = 0',
        },
        {
          explanation: 'Evaluate the third component $\\tau_3 = -(I_1 - I_2)\\omega_1\\omega_2$:',
          math: '\\tau_3 = -(2.0 - 5.0)(1.0)(2.0) = +6.0\\text{ N}\\cdot\\text{m}',
        },
      ],
      answer: '$\\vec{\\tau} = (0, 0, +6.0)\\text{ N}\\cdot\\text{m}$ must be supplied continuously just to hold $\\vec{\\omega}$ steady off-axis!',
    },
    simulationId: 'rb-euler-dzhanibekov',
    checkYourUnderstanding: {
      prompt: 'If a rigid sphere has identical principal moments (I₁ = I₂ = I₃) and zero external torque, what do Euler’s equations say about ω̇ in the body frame?',
      options: [
        'ω oscillates sinusoidally',
        'ω̇₁ = ω̇₂ = ω̇₃ = 0, so ω stays strictly constant',
        'ω₂ grows exponentially',
        'All components decay to zero',
      ],
      correctIndex: 1,
      explanation: 'Every coupling factor $(I_2 - I_3), (I_3 - I_1), (I_1 - I_2)$ is identically zero, so $\\dot{\\vec{\\omega}} = \\vec{0}$.',
    },
    keywords: ['euler equations', 'body frame', 'principal moments', 'gyroscopic torque', '12.12'],
  },
  {
    id: 'torque-free-rotation',
    chapterId: 'rigid-body-dynamics',
    order: 13,
    sectionNumber: '12.13',
    title: 'Torque-free rigid-body rotation',
    shortDescription:
      'Dual conservation of kinetic energy K and angular momentum |L|, Poinsot’s energy ellipsoid intersecting the momentum sphere, and polhodes.',
    conceptIntro:
      'Toss a book, smartphone, or satellite tumbling through empty space with zero external torque ($\\vec{\\tau} = \\vec{0}$). Even though $\\vec{\\omega}$ continually wanders around the body’s axes, two scalar invariants stay locked in the body frame simultaneously: total rotational kinetic energy $2K = I_1\\omega_1^2 + I_2\\omega_2^2 + I_3\\omega_3^2$ and the squared magnitude of angular momentum $L^2 = I_1^2\\omega_1^2 + I_2^2\\omega_2^2 + I_3^2\\omega_3^2$.',
    physicalInterpretation:
      'Louis Poinsot gave this a breathtaking geometric picture: in principal-axis coordinates, constant $K$ defines an inertia ellipsoid and constant $L^2$ defines a concentric momentum sphere (or second ellipsoid in $\\vec{\\omega}$-space). Because $\\vec{\\omega}(t)$ must lie on BOTH surfaces simultaneously, its tip traces closed 3D intersection curves called polhodes—proving that torque-free tumbling is periodic without ever solving an integral!',
    mathematicalFormulation: {
      summary:
        'Intersecting the conserved kinetic-energy and angular-momentum ellipsoids in $\\vec{\\omega}$-space determines every possible torque-free trajectory.',
      equations: [
        {
          label: 'Conserved Torque-Free Invariants',
          latex: '\\begin{aligned} 2K &= I_1\\omega_1^2 + I_2\\omega_2^2 + I_3\\omega_3^2 = \\text{const} \\\\ L^2 &= I_1^2\\omega_1^2 + I_2^2\\omega_2^2 + I_3^2\\omega_3^2 = \\text{const} \\end{aligned}',
          context: 'Together with I₁ ≤ L²/(2K) ≤ I₃ bounding the motion.',
        },
        {
          label: 'Poinsot Invariable-Plane Rolling',
          latex: '\\vec{\\omega}\\cdot\\vec{L} = 2K = \\text{const}',
          context: 'The ellipsoid tangent plane at ω remains fixed in space (the invariable plane) as the body rolls on it without slipping.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Poinsot polhode loops on the angular-momentum / energy ellipsoid showing small closed circles near I₁ and I₃ separated by figure-eight separatrices crossing I₂.',
      diagram: {
        kind: 'rb-torque-free',
        caption: 'Poinsot ellipsoid and polhode intersection curves of constant K and constant L²',
      },
    },
    workedExample: {
      title: 'Checking Polhode Bounds from Initial Torque-Free Spin',
      problem:
        'A rigid satellite with principal moments $(I_1, I_2, I_3) = (2, 4, 6)\\text{ kg}\\cdot\\text{m}^2$ is released torque-free with $\\vec{\\omega}(0) = (1, 2, 1)\\text{ rad/s}$. Compute the two conserved invariants $2K$ and $L^2$, and find the effective inertia ratio $I_{\\text{eff}} = L^2 / (2K)$.',
      given: ['(I_1, I_2, I_3) = (2, 4, 6)', '\\vec{\\omega}(0) = (1, 2, 1)'],
      steps: [
        {
          explanation: 'Compute $2K = \\sum I_i \\omega_i^2$:',
          math: '2K = 2(1)^2 + 4(2)^2 + 6(1)^2 = 2 + 16 + 6 = 24\\text{ J}',
        },
        {
          explanation: 'Compute $L^2 = \\sum I_i^2 \\omega_i^2$ and $I_{\\text{eff}} = L^2/(2K)$:',
          math: 'L^2 = 4(1) + 16(4) + 36(1) = 104\\text{ kg}^2\\text{m}^4/\\text{s}^2, \\quad I_{\\text{eff}} = \\frac{104}{24} \\approx 4.33',
        },
      ],
      answer: '$2K = 24\\text{ J}$, $L^2 = 104$, and $I_{\\text{eff}} \\approx 4.33$ (satisfying $I_1 < I_{\\text{eff}} < I_3$, here just above $I_2$).',
    },
    simulationId: 'rb-euler-dzhanibekov',
    checkYourUnderstanding: {
      prompt: 'For any torque-free rigid body with I₁ < I₂ < I₃, how does L²/(2K) compare to I₁ and I₃?',
      options: [
        'It can exceed I₃ arbitrarily',
        'It is always strictly bounded by I₁ ≤ L²/(2K) ≤ I₃',
        'It must always equal I₂',
        'It equals zero when L ≠ 0',
      ],
      correctIndex: 1,
      explanation: 'Since $I_1 \\le I_k \\le I_3$ for each $k$, $\\sum I_1(I_k\\omega_k^2) \\le \\sum I_k^2\\omega_k^2 \\le \\sum I_3(I_k\\omega_k^2)$, so $I_1 \\le L^2/(2K) \\le I_3$.',
    },
    keywords: ['torque-free rotation', 'poinsot ellipsoid', 'polhode', 'invariable plane', '12.13'],
  },
  {
    id: 'symmetric-asymmetric-tops',
    chapterId: 'rigid-body-dynamics',
    order: 14,
    sectionNumber: '12.14',
    title: 'Symmetric and asymmetric tops',
    shortDescription:
      'Exact sinusoidal body precession for axisymmetric tops (I₁ = I₂ ≠ I₃), space vs. body cones, and triaxial asymmetric tops.',
    conceptIntro:
      'When a body possesses axial symmetry—like a coin, Frisbee, or bullet—two transverse principal moments are equal ($I_1 = I_2 \\ne I_3$). Setting $I_1 = I_2$ in Euler’s third torque-free equation yields $I_3\\dot{\\omega}_3 = 0$, immediately locking spin $\\omega_3 = \\text{const}$! The remaining two equations then collapse into exact harmonic oscillation for $(\\omega_1, \\omega_2)$, causing $\\vec{\\omega}$ to trace a steady circle around the symmetry axis $\\hat{e}_3$.',
    physicalInterpretation:
      'Because $\\vec{L}$ stays fixed in space while $\\vec{\\omega}$ revolves around $\\hat{e}_3$ in the body, you can visualize torque-free wobble as a body cone (swept by $\\vec{\\omega}$ around $\\hat{e}_3$) rolling cleanly over a space cone centered on $\\vec{L}$. Oblate disks ($I_3 > I_1$, like Earth or a Frisbee) wobble oppositely to prolate rods ($I_3 < I_1$, like a football). Fully asymmetric tops ($I_1 < I_2 < I_3$) break circular symmetry and follow Jacobian elliptic polhodes.',
    mathematicalFormulation: {
      summary:
        'Axisymmetry simplifies Euler’s equations to linear circular precession in the body frame, whereas triaxial asymmetry couples all three axes.',
      equations: [
        {
          label: 'Body-Frame Precession Rate (Symmetric Top)',
          latex: '\\Omega_{\\text{body}} = \\frac{I_3 - I_1}{I_1}\\omega_3, \\qquad \\omega_1(t) = \\omega_\\perp\\cos(\\Omega_{\\text{body}}t)',
          context: 'Positive for oblate (I₃ > I₁); negative (retrograde) for prolate (I₃ < I₁).',
        },
        {
          label: 'Space-Frame Precession Rate (Zero Torque)',
          latex: '\\Omega_{\\text{space}} = \\frac{L}{I_1} = \\sqrt{\\omega_\\perp^2 + \\left(\\frac{I_3}{I_1}\\omega_3\\right)^2}',
          context: 'Rate at which the symmetry axis e₃ sweeps around fixed angular momentum L.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Body cone and space cone sharing the instantaneous rotation vector ω while both L, ω, and symmetry axis e₃ remain coplanar.',
      diagram: {
        kind: 'rb-symmetric-asymmetric',
        caption: 'Space cone and body cone rolling together around instantaneous ω while conserving L',
      },
    },
    workedExample: {
      title: 'Torque-Free Wobble Frequency of a Tossed Plate vs. Earth',
      problem:
        'A thin uniform circular dinner plate ($I_1 = I_2 = \\frac{1}{4}MR^2$, $I_3 = \\frac{1}{2}MR^2 = 2I_1$) spins in the air with small wobble at axial rate $\\omega_3 = 10\\text{ rad/s}$. Find its body-frame wobble rate $\\Omega_{\\text{body}}$ and space precession rate $\\Omega_{\\text{space}}$ (for $\\omega_\\perp \\ll \\omega_3$).',
      given: ['I_3 = 2I_1', '\\omega_3 = 10\\text{ rad/s}', '\\omega_\\perp \\ll \\omega_3'],
      steps: [
        {
          explanation: 'Compute body-frame wobble frequency $\\Omega_{\\text{body}} = \\frac{I_3 - I_1}{I_1}\\omega_3$:',
          math: '\\Omega_{\\text{body}} = \\frac{2I_1 - I_1}{I_1}(10) = 10\\text{ rad/s}',
        },
        {
          explanation: 'Compute space-frame precession rate $\\Omega_{\\text{space}} \\approx \\frac{I_3}{I_1}\\omega_3$:',
          math: '\\Omega_{\\text{space}} = 2(10) = 20\\text{ rad/s}\\;\\text{(Feynman’s famous 2:1 wobble-to-spin ratio!)}',
        },
      ],
      answer: '$\\Omega_{\\text{body}} = 10\\text{ rad/s}$ and $\\Omega_{\\text{space}} = 20\\text{ rad/s}$ (for small wobbles, a thrown plate wobbles twice as fast in space as it spins!).',
    },
    simulationId: 'rb-euler-dzhanibekov',
    checkYourUnderstanding: {
      prompt: 'For a thin flat disk tossed in the air with a slight wobble (Feynman’s cafeteria plate problem), what is the ratio of space wobble rate to spin rate when the wobble angle is small?',
      options: ['1 : 2 (wobbles half as fast as it spins)', '1 : 1', '2 : 1 (wobbles twice as fast as it spins)', 'Zero'],
      correctIndex: 2,
      explanation: 'By the perpendicular-axis theorem for a thin disk, $I_3 = 2I_1$, so $\\Omega_{\\text{space}} \\approx (I_3/I_1)\\omega_3 = 2\\omega_3$.',
    },
    keywords: ['symmetric top', 'asymmetric top', 'space cone', 'body cone', 'feynman plate', '12.14'],
  },
  {
    id: 'intermediate-axis-instability',
    chapterId: 'rigid-body-dynamics',
    order: 15,
    sectionNumber: '12.15',
    title: 'Intermediate-axis instability',
    shortDescription:
      'The Tennis-Racket / Dzhanibekov theorem: why rotation about I₁ and I₃ is stable while spin about intermediate I₂ flips 180°.',
    conceptIntro:
      'Flip a tennis racket, smartphone, or wingnut in zero gravity around its three mutually perpendicular principal axes ($I_1 < I_2 < I_3$). Spins near the smallest inertia axis ($I_1$, the handle/long axis) and the largest inertia axis ($I_3$, flat face axis) hold steady with minor tight wobbles. Spin it around the intermediate axis ($I_2$), however, and the object inevitably executes a dramatic $180^\\circ$ somersault halfway through flight—famously filmed by cosmonaut Vladimir Dzhanibekov aboard Salyut 7!',
    physicalInterpretation:
      'Linearizing Euler’s equations around each axis reveals why: near $I_1$ or $I_3$, small transverse perturbations satisfy $\\ddot{\\delta} + \\lambda^2\\delta = 0$ (bounded harmonic oscillations). Near $I_2$, the opposite signs of $(I_2 - I_1) > 0$ and $(I_3 - I_2) > 0$ turn the equation into $\\ddot{\\delta} - \\sigma^2\\delta = 0$, causing exponential growth until conservation laws force $\\omega_2$ along the separatrix to invert completely to $-\\omega_2$ and back again.',
    mathematicalFormulation: {
      summary:
        'Perturbation analysis of Euler’s torque-free equations classifies principal-axis stability by the product sign $(I_j - I_k)(I_l - I_j)$.',
      equations: [
        {
          label: 'Linearized Stability Around Minor (I₁) & Major (I₃) Axes',
          latex: '\\begin{aligned} \\ddot{\\delta} + \\lambda^2 \\delta &= 0 \\\\ \\lambda^2 &> 0 \\;(\\text{bounded wobble}) \\end{aligned}',
          context: 'Restoring sign keeps small perturbations forever small.',
        },
        {
          label: 'Intermediate-Axis Instability (I₁ < I₂ < I₃)',
          latex: '\\ddot{\\omega}_1 = +\\sigma^2 \\omega_1, \\qquad \\sigma = \\omega_0\\sqrt{\\frac{(I_2 - I_1)(I_3 - I_2)}{I_1 I_3}}',
          context: 'Positive growth rate σ > 0 drives exponential escape and periodic 180° flips!',
        },
      ],
    },
    visualExplanation: {
      description:
        'Comparison of a perturbed trajectory on the Poinsot ellipsoid: tight stable circles around I₁ and I₃ vs. the saddle separatrix carrying ω₂ across from +I₂ to −I₂.',
      diagram: {
        kind: 'rb-intermediate-axis',
        caption: 'Saddle instability around I₂ driving periodic 180° Dzhanibekov flips vs. stable I₁/I₃ axes',
      },
    },
    workedExample: {
      title: 'Exponential Growth Rate of the Dzhanibekov Wingnut Flip',
      problem:
        'An asymmetric T-handle has principal moments $I_1 = 1.0$, $I_2 = 2.0$, and $I_3 = 4.0\\text{ kg}\\cdot\\text{m}^2$, and is spun at $\\omega_0 = 6.0\\text{ rad/s}$ nearly along its intermediate axis $I_2$. Compute the instability growth rate $\\sigma$ and the perturbation doubling time $t_2 = \\ln 2 / \\sigma$.',
      given: ['I_1 = 1.0,\\; I_2 = 2.0,\\; I_3 = 4.0', '\\omega_0 = 6.0\\text{ rad/s}'],
      steps: [
        {
          explanation: 'Evaluate the positive exponential growth constant $\\sigma$:',
          math: '\\sigma = 6.0\\sqrt{\\frac{(2.0 - 1.0)(4.0 - 2.0)}{1.0 \\times 4.0}} = 6.0\\sqrt{0.50} \\approx 4.24\\text{ s}^{-1}',
        },
        {
          explanation: 'Compute the initial doubling time $t_2 = \\ln 2 / \\sigma$:',
          math: 't_2 = \\frac{0.6931}{4.243} \\approx 0.163\\text{ s}',
        },
      ],
      answer: '$\\sigma \\approx 4.24\\text{ s}^{-1}$ (any tiny wobble doubles every $0.163\\text{ s}$, producing full $180^\\circ$ flips every couple of seconds!).',
    },
    simulationId: 'rb-euler-dzhanibekov',
    checkYourUnderstanding: {
      prompt: 'Why does a spinning Dzhanibekov T-handle eventually flip BACK to its original orientation after flipping 180°?',
      options: [
        'Air drag slows it down and resets it',
        'Total energy K and angular momentum L² stay conserved along a closed saddle-loop polhode that alternates between +ω₂ and −ω₂',
        'Gravity pulls the heavy handle down',
        'I₂ dynamically swaps places with I₁',
      ],
      correctIndex: 1,
      explanation: 'Because $K$ and $L^2$ are strictly conserved, the polhode trajectory cannot escape to infinity; it follows a closed loop linking $+I_2$ and $-I_2$ indefinitely.',
    },
    keywords: ['intermediate axis theorem', 'dzhanibekov effect', 'tennis racket theorem', 'instability', '12.15'],
  },
];
