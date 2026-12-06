import type { TopicItem } from '../../../../types/physics';

export const CELESTIAL_MECHANICS_TOPICS: TopicItem[] = [
  {
    id: 'cel-two-three-body',
    chapterId: 'celestial-mechanics',
    order: 1,
    sectionNumber: '34.1',
    title: 'Two-body and three-body systems',
    shortDescription:
      'From integrable Keplerian barycentric conics to the non-integrable dynamical richness of three mutually gravitating bodies.',
    conceptIntro:
      'While Newton solved the isolated two-body gravitational system completely by reducing it to an equivalent one-body Kepler problem about the center of mass, adding a third gravitating body shatters global integrability. Heinrich Bruns and Henri Poincaré proved that general three-body dynamics admits no additional algebraic or analytic first integrals beyond total energy, linear momentum, and angular momentum.',
    physicalInterpretation:
      'In a two-body binary, both stars trace scaled Keplerian ellipses around their shared barycenter $\\mathbf{R}_{\\text{cm}}$. With three bodies, energy and angular momentum exchange continuously between pairs, creating special periodic choreographies (Euler collinear, Lagrange equilateral, Figure-8) embedded inside vast seas of chaotic scattering.',
    mathematicalFormulation: {
      summary:
        'Barycentric reduction decouples relative and center-of-mass motion for $N=2$, whereas for $N=3$ every pair couples nonlinearly through inverse-square distances $r_{ij}$.',
      equations: [
        {
          label: 'Barycentric Reduction vs. Three-Body Equations',
          latex:
            '\\begin{aligned} \\mu \\ddot{\\mathbf{r}} &= -\\frac{G m_1 m_2}{r^3}\\mathbf{r}, \\quad \\mu = \\frac{m_1 m_2}{m_1 + m_2} \\\\ \\ddot{\\mathbf{r}}_i &= -G\\sum_{j\\neq i}^{3} \\frac{m_j (\\mathbf{r}_i - \\mathbf{r}_j)}{|\\mathbf{r}_i - \\mathbf{r}_j|^3} \\end{aligned}',
          context: 'Two-body motion isolates relative separation r, while three-body accelerations couple all separations simultaneously.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Contrasting a closed two-body barycentric ellipse pair with three-body Euler/Lagrange/Figure-8 dynamics.',
      diagram: {
        kind: 'cel-two-three-body',
        caption: 'Integrable two-body barycentric ellipses versus coupled three-body figure-8 choreography.',
      },
    },
    workedExample: {
      title: 'Barycenter Offset of a Binary Star System',
      problem:
        'A $2.0\\,M_\\odot$ primary and $0.5\\,M_\\odot$ companion orbit at separation $a = 5.0\\text{ AU}$. Find the semi-major axis of each star around their barycenter.',
      given: ['m_1 = 2.0\\,M_\\odot', 'm_2 = 0.5\\,M_\\odot', 'a = 5.0\\text{ AU}'],
      steps: [
        {
          explanation: 'Locate each orbit radius inversely proportional to mass: a₁ = m₂ a / (m₁ + m₂).',
          math: 'a_1 = \\frac{0.5}{2.0 + 0.5}(5.0\\text{ AU}) = 1.0\\text{ AU}',
        },
        {
          explanation: 'Find companion orbit radius a₂ = a − a₁ = m₁ a / (m₁ + m₂).',
          math: 'a_2 = 5.0 - 1.0 = 4.0\\text{ AU}',
        },
      ],
      answer: 'Primary orbits at 1.0 AU and companion orbits at 4.0 AU around the shared barycenter.',
    },
    simulationId: 'cel-nbody-three-body',
    checkYourUnderstanding: {
      prompt: 'How many independent classical isolating integrals exist in total for the general three-body problem in 3D?',
      options: [
        '10 classical integrals (energy, 3 linear momenta, 3 COM positions, 3 angular momenta)',
        '18 isolating integrals, matching all phase-space coordinates',
        'Only 1 integral (total mechanical energy)',
        '12 integrals including the Laplace–Runge–Lenz vector for every pair',
      ],
      correctIndex: 0,
      explanation: 'Bruns and Poincaré showed the general 18-dimensional 3-body system has only the 10 classical Galilean/Noether integrals, leaving it non-integrable.',
    },
    keywords: ['two-body', 'three-body', 'barycenter', 'Poincaré', 'figure-8', '34.1'],
  },
  {
    id: 'cel-nbody-problem',
    chapterId: 'celestial-mechanics',
    order: 2,
    sectionNumber: '34.2',
    title: 'N-body gravitational problem',
    shortDescription:
      'Governing equations, Virial equilibrium, Lagrange–Jacobi identity, and direct vs. hierarchical integration of N gravitating bodies.',
    conceptIntro:
      'The classical $N$-body problem tracks $N$ point masses interacting pairwise under Newtonian gravity. Although direct evaluation scales as $\\mathcal{O}(N^2)$ force pairs per step, global invariants—total energy $E$, total angular momentum $\\mathbf{L}$, linear momentum $\\mathbf{P}$, and the Lagrange–Jacobi identity—govern large-scale cluster evolution, core collapse, and ejection of unbound escapers.',
    physicalInterpretation:
      'Gravity has negative heat capacity: bound self-gravitating systems obey the virial balance $2\\langle K\\rangle + \\langle U\\rangle = 0$, meaning as a cluster loses energy by ejecting a fast star, the remaining core contracts and heats up kinetically.',
    mathematicalFormulation: {
      summary:
        'Summing pairwise $1/r_{ij}$ forces yields the $N$-body Hamiltonian, while taking two time derivatives of the polar moment of inertia $I = \\sum m_i r_i^2$ gives the Lagrange–Jacobi theorem.',
      equations: [
        {
          label: 'N-Body Hamiltonian & Lagrange–Jacobi Identity',
          latex:
            '\\begin{aligned} H &= \\sum_{i=1}^N \\frac{|\\mathbf{p}_i|^2}{2m_i} - \\sum_{1\\le i < j \\le N} \\frac{G m_i m_j}{|\\mathbf{r}_i - \\mathbf{r}_j|} \\\\ \\frac{1}{2}\\frac{d^2 I}{dt^2} &= 2K + U = E + K \\end{aligned}',
          context: 'In steady virial equilibrium (d²I/dt² = 0), 2K = −U so total energy E = −K < 0.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Network of N(N−1)/2 pairwise gravitational vectors, center-of-mass stability, and virial kinetic-potential balance.',
      diagram: {
        kind: 'cel-nbody-problem',
        caption: 'Pairwise gravitational force web, barycenter conservation, and virial energy partitioning (2K = −U).',
      },
    },
    workedExample: {
      title: 'Virial Velocity Dispersion of a Star Cluster',
      problem:
        'A star cluster of total mass $M = 10^5\\,M_\\odot$ and gravitational potential energy $U = -3.0 \\times 10^{43}\\text{ J}$ is in steady virial equilibrium. Find its total kinetic energy $K$ and total energy $E$.',
      given: ['U = -3.0 \\times 10^{43}\\text{ J}', '\\langle \\ddot{I} \\rangle = 0'],
      steps: [
        {
          explanation: 'Apply the virial relation 2K + U = 0.',
          math: 'K = -\\frac{U}{2} = -\\frac{-3.0\\times 10^{43}}{2} = +1.5\\times 10^{43}\\text{ J}',
        },
        {
          explanation: 'Compute bound total energy E = K + U = U/2.',
          math: 'E = K + U = -1.5\\times 10^{43}\\text{ J}',
        },
      ],
      answer: 'K = 1.5 × 10⁴³ J and total bound energy E = −1.5 × 10⁴³ J.',
    },
    simulationId: 'cel-nbody-three-body',
    checkYourUnderstanding: {
      prompt: 'If a gravitating N-body cluster has E > 0 in its center-of-mass frame, what does the Lagrange–Jacobi identity imply?',
      options: [
        'At least one body must eventually escape to infinity because d²I/dt² ≥ 2E > 0',
        'All bodies collapse to a single point at finite time',
        'Total angular momentum becomes zero',
        'Kinetic energy approaches zero while potential energy becomes positive',
      ],
      correctIndex: 0,
      explanation: 'Since K ≥ 0, d²I/dt² = 2(E + K) ≥ 2E > 0 forces the moment of inertia I(t) to grow unboundedly.',
    },
    keywords: ['N-body', 'virial theorem', 'Lagrange-Jacobi', 'symplectic', '34.2'],
  },
  {
    id: 'cel-cr3bp',
    chapterId: 'celestial-mechanics',
    order: 3,
    sectionNumber: '34.3',
    title: 'Restricted three-body problem',
    shortDescription:
      'Circular co-rotating frame dynamics of a massless test body orbiting two primaries and conservation of the Jacobi integral.',
    conceptIntro:
      'When one body (an asteroid, spacecraft, or ring particle) has negligible mass $m_3 \\ll m_1, m_2$ and the two primaries execute circular Keplerian orbits around their barycenter, we obtain the Circular Restricted Three-Body Problem (CR3BP). Transforming into the synodic frame co-rotating at angular speed $\\omega = 1$ renders the primaries stationary at $(-\\mu, 0)$ and $(1-\\mu, 0)$, where $\\mu = m_2/(m_1+m_2)$.',
    physicalInterpretation:
      'Although individual energy $E$ and angular momentum $L_z$ vary in the rotating frame due to primary torques, the combination $C_J = 2\\Omega_{\\text{eff}}(x,y) - v^2$—the Jacobi constant—remains strictly conserved.',
    mathematicalFormulation: {
      summary:
        'Combining gravitational potentials of both primaries with the centrifugal potential defines the effective synodic potential $\\Omega_{\\text{eff}}$, leaving Coriolis forces velocity-dependent.',
      equations: [
        {
          label: 'Synodic Equations of Motion & Jacobi Constant',
          latex:
            '\\begin{aligned} \\Omega_{\\text{eff}} &= \\frac{x^2 + y^2}{2} + \\frac{1-\\mu}{r_1} + \\frac{\\mu}{r_2} \\\\ \\ddot{x} - 2\\dot{y} &= \\frac{\\partial \\Omega_{\\text{eff}}}{\\partial x}, \\quad \\ddot{y} + 2\\dot{x} = \\frac{\\partial \\Omega_{\\text{eff}}}{\\partial y} \\\\ C_J &= 2\\Omega_{\\text{eff}}(x,y) - (\\dot{x}^2 + \\dot{y}^2) = \\text{const} \\end{aligned}',
          context: 'Coriolis terms (±2v) perform zero net work in the rotating frame, guaranteeing invariance of C_J.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Synodic barycentric geometry with primary mass m₁ at (−μ,0), secondary m₂ at (1−μ,0), and Coriolis deflection on velocity.',
      diagram: {
        kind: 'cel-cr3bp',
        caption: 'Co-rotating synodic CR3BP frame with primaries m₁ = 1−μ, m₂ = μ and effective potential Ω_eff.',
      },
    },
    workedExample: {
      title: 'Computing Mass Parameter μ and Jacobi Constant',
      problem:
        'In the Sun–Jupiter CR3BP ($m_J / m_\\odot \\approx 9.548 \\times 10^{-4}$), a test asteroid sits momentarily at rest ($v=0$) in the synodic frame at $(x, y) = (0.5 - \\mu, \\sqrt{3}/2)$. Find $\\mu$ and $C_J$.',
      given: ['m_2/m_1 = 9.548\\times 10^{-4}', 'r_1 = r_2 = 1', 'v = 0'],
      steps: [
        {
          explanation: 'Compute reduced mass parameter μ = m₂ / (m₁ + m₂).',
          math: '\\mu = \\frac{9.548\\times 10^{-4}}{1 + 9.548\\times 10^{-4}} \\approx 9.539\\times 10^{-4}',
        },
        {
          explanation: 'Evaluate C_J = 2Ω_eff = r² + 2(1−μ)/r₁ + 2μ/r₂ using r² = x² + y² = 1 − μ(1−μ).',
          math: 'C_J = 1 - \\mu(1-\\mu) + 2 = 3 - \\mu(1-\\mu) \\approx 2.99905',
        },
      ],
      answer: 'μ ≈ 9.54 × 10⁻⁴ and C_J ≈ 2.99905.',
    },
    simulationId: 'cel-cr3bp-lagrange-hill',
    checkYourUnderstanding: {
      prompt: 'Why is the Jacobi constant C_J strictly invariant along any CR3BP trajectory?',
      options: [
        'Because the rotating potential Ω_eff is time-independent and the Coriolis force is perpendicular to velocity',
        'Because the primaries exert zero net gravitational torque in an inertial frame',
        'Because total kinetic energy in the inertial frame stays fixed',
        'Because mass parameter μ must equal 0.5',
      ],
      correctIndex: 0,
      explanation: 'Multiplying the rotating equations by (ẋ, ẏ) cancels the Coriolis terms identically, leaving d/dt(½v² − Ω_eff) = 0.',
    },
    keywords: ['CR3BP', 'restricted three-body', 'synodic frame', 'Jacobi constant', '34.3'],
  },
  {
    id: 'cel-lagrange-points',
    chapterId: 'celestial-mechanics',
    order: 4,
    sectionNumber: '34.4',
    title: 'Lagrange points',
    shortDescription:
      'Collinear saddle equilibria L₁–L₃ and equilateral Trojan points L₄, L₅ governed by Routh’s mass-ratio stability criterion.',
    conceptIntro:
      'Equilibrium points of the CR3BP occur where gravitational forces from both primaries balance the outward centrifugal force in the co-rotating frame: $\\nabla \\Omega_{\\text{eff}} = \\mathbf{0}$. Euler discovered the three collinear equilibria $L_1, L_2, L_3$ on the axis joining the masses, while Lagrange found the two equilateral triangle points $L_4, L_5$.',
    physicalInterpretation:
      'All three collinear points $L_1, L_2, L_3$ are dynamically unstable saddles (ideal for Halo orbits like JWST at Sun–Earth $L_2$ with mild station-keeping). In contrast, Coriolis forces gyroscopically stabilize $L_4$ and $L_5$ into Trojan tadpole orbits whenever $\\mu < \\mu_{\\text{Routh}} \\approx 0.03852$.',
    mathematicalFormulation: {
      summary:
        'Setting $\\partial \\Omega_{\\text{eff}}/\\partial x = \\partial \\Omega_{\\text{eff}}/\\partial y = 0$ yields quintic root equations for $L_1$–$L_3$ and exact equilateral geometry for $L_4, L_5$, whose eigenvalues stay purely imaginary up to Routh’s threshold.',
      equations: [
        {
          label: 'Equilibrium Coordinates & Routh Stability Criterion',
          latex:
            '\\begin{aligned} L_4, L_5 &= \\left(\\frac{1}{2} - \\mu, \\; \\pm\\frac{\\sqrt{3}}{2}\\right) \\\\ \\mu < \\mu_{\\text{Routh}} &= \\frac{1 - \\sqrt{23/27}}{2} \\approx 0.03852 \\end{aligned}',
          context: 'Sun–Jupiter (μ ≈ 0.00095) and Earth–Moon (μ ≈ 0.01215) satisfy μ < μ_Routh, stabilizing L₄/L₅.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Topography of the effective potential marking saddle ridges L₁, L₂, L₃ along y=0 and broad potential maxima L₄, L₅.',
      diagram: {
        kind: 'cel-lagrange-points',
        caption: 'Locations of collinear saddles L₁–L₃ and Coriolis-stabilized equilateral points L₄, L₅.',
      },
    },
    workedExample: {
      title: 'Hill-Scale Distance of Earth’s L₁ and L₂ Points',
      problem:
        'For small mass ratio $\\mu \\ll 1$, approximate $L_1$ and $L_2$ distances from $m_2$ satisfy $\\delta \\approx (\\mu/3)^{1/3}$. Estimate Sun–Earth $L_2$ distance in millions of km ($\\mu \\approx 3.00 \\times 10^{-6}$, $a = 1.496 \\times 10^8\\text{ km}$).',
      given: ['\\mu = 3.00 \\times 10^{-6}', 'a = 1.496 \\times 10^8\\text{ km}'],
      steps: [
        {
          explanation: 'Evaluate the dimensionless Hill scale δ = (μ/3)^(1/3).',
          math: '\\delta = (1.00 \\times 10^{-6})^{1/3} = 1.00 \\times 10^{-2}',
        },
        {
          explanation: 'Multiply by Earth orbital semi-major axis a.',
          math: 'd_{L2} = \\delta \\cdot a \\approx 0.01 \\times 1.496\\times 10^8\\text{ km} \\approx 1.50\\times 10^6\\text{ km}',
        },
      ],
      answer: 'Approximately 1.50 million km sunward (L₁) and anti-sunward (L₂) of Earth.',
    },
    simulationId: 'cel-cr3bp-lagrange-hill',
    checkYourUnderstanding: {
      prompt: 'How can a test mass orbit near L₄ or L₅ stably even though Ω_eff has a potential maximum (hilltop) there?',
      options: [
        'Coriolis forces in the rotating frame deflect outward slide into looping tadpole epicycles',
        'Gravity from m₁ vanishes identically at L₄ and L₅',
        'Centrifugal force points inward toward the barycenter',
        'L₄ and L₅ are actually the deepest potential wells in the system',
      ],
      correctIndex: 0,
      explanation: 'Like a ball rolling on a spinning saddle, the velocity-dependent Coriolis force prevents runaway escape when μ < 0.03852.',
    },
    keywords: ['Lagrange points', 'L1 L2 L3 L4 L5', 'Routh criterion', 'Trojans', '34.4'],
  },
  {
    id: 'cel-hill-regions',
    chapterId: 'celestial-mechanics',
    order: 5,
    sectionNumber: '34.5',
    title: 'Hill’s regions',
    shortDescription:
      'Zero-velocity surfaces $2\\Omega_{\\text{eff}} = C_J$ carving allowed orbital domains and opening inter-body neck gateways.',
    conceptIntro:
      'Because squared synodic speed $v^2 = 2\\Omega_{\\text{eff}}(x, y) - C_J$ can never become negative, any test body with Jacobi constant $C_J$ is strictly confined to the **Hill region** where $2\\Omega_{\\text{eff}}(x, y) \\ge C_J$. Its boundary $2\\Omega_{\\text{eff}}(x,y) = C_J$ defines the **zero-velocity curve** separating accessible space from dynamically forbidden territory.',
    physicalInterpretation:
      'Lowering $C_J$ (raising relative orbital energy) progressively opens bottlenecks at the Lagrange saddles: for $C_J > C_{L_1}$, a body orbiting one primary can never cross to the other; at $C_{L_2} < C_J < C_{L_1}$, the $L_1$ neck opens for lunar/planetary capture; below $C_{L_2}$, the outer $L_2$ gateway opens for escape.',
    mathematicalFormulation: {
      summary:
        'Ordering the critical Lagrange Jacobi constants establishes exact topological transitions in allowed phase-space access.',
      equations: [
        {
          label: 'Zero-Velocity Inequality & Critical Thresholds',
          latex:
            '\\begin{aligned} v^2 &= 2\\Omega_{\\text{eff}}(x, y) - C_J \\ge 0 \\\\ C_{L_1} &> C_{L_2} > C_{L_3} > C_{L_4} = C_{L_5} \\end{aligned}',
          context: 'Neck gateways unlock in strict sequence L₁ → L₂ → L₃ → L₄/L₅ as C_J decreases.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Contour map of zero-velocity curves highlighting forbidden shaded zones and the narrow L₁ transfer neck.',
      diagram: {
        kind: 'cel-hill-regions',
        caption: 'Hill zero-velocity contours blocking transit when C_J > C_{L1} and opening the L₁ neck when C_J < C_{L1}.',
      },
    },
    workedExample: {
      title: 'Determining Transit Possibility via Jacobi Threshold',
      problem:
        'In a binary with $\\mu = 0.05$, the saddle constants are $C_{L_1} = 3.404$, $C_{L_2} = 3.310$, and $C_{L_3} = 3.049$. A spacecraft has $C_J = 3.360$ near $m_1$. Can it cross to $m_2$, and can it escape to infinity?',
      given: ['C_{L_1}=3.404', 'C_{L_2}=3.310', 'C_J = 3.360'],
      steps: [
        {
          explanation: 'Compare C_J against C_{L1}: since 3.360 < 3.404, the L₁ neck is open.',
          math: 'C_J < C_{L_1} \\implies \\text{L}_1\\text{ gateway open (transit to }m_2\\text{ allowed)}',
        },
        {
          explanation: 'Compare C_J against C_{L2}: since 3.360 > 3.310, the outer L₂ gateway remains sealed.',
          math: 'C_J > C_{L_2} \\implies \\text{L}_2\\text{ neck closed (escape to }\\infty\\text{ forbidden)}',
        },
      ],
      answer: 'The spacecraft can transit between m₁ and m₂ through L₁, but cannot escape outward past L₂.',
    },
    simulationId: 'cel-cr3bp-lagrange-hill',
    checkYourUnderstanding: {
      prompt: 'At what threshold value of the Jacobi constant C_J does the entire (x, y) orbital plane become energetically accessible?',
      options: [
        'C_J ≤ C_{L4} = C_{L5}',
        'C_J ≥ C_{L1}',
        'Only when C_J = 0',
        'Between C_{L1} and C_{L2}',
      ],
      correctIndex: 0,
      explanation: 'L₄ and L₅ are the absolute minima of 2Ω_eff(x, y), so once C_J falls below C_{L4} no forbidden zero-velocity zones remain anywhere in the plane.',
    },
    keywords: ['Hill regions', 'zero-velocity curve', 'Jacobi constant', 'L1 gateway', '34.5'],
  },
  {
    id: 'cel-roche-limit',
    chapterId: 'celestial-mechanics',
    order: 6,
    sectionNumber: '34.6',
    title: 'Roche limit',
    shortDescription:
      'Minimum orbital radius $d_{\\text{Roche}}$ inside which a primary’s differential tidal gravity tears apart a self-gravitating satellite.',
    conceptIntro:
      'Édouard Roche showed that an extended satellite held together purely by its own self-gravity cannot survive arbitrarily close to a massive planet. Because planetary gravity falls off as $1/r^2$, the sub-primary side of the moon feels stronger inward pull than its center, creating an outward differential tidal force $\\propto GM_p R_s / d^3$ that competes against self-gravity $Gm_s / R_s^2$.',
    physicalInterpretation:
      'A completely rigid spherical satellite withstands tidal disruption down to $d_{\\text{rigid}} \\approx 1.26\\,R_p (\\rho_p/\\rho_s)^{1/3}$, whereas a self-consistently elongated fluid moon stretches into an ellipsoid and disrupts much farther out at $d_{\\text{fluid}} \\approx 2.44\\,R_p (\\rho_p/\\rho_s)^{1/3}$—explaining planetary ring belts like Saturn’s.',
    mathematicalFormulation: {
      summary:
        'Balancing self-gravitational surface acceleration against tidal plus centrifugal stretching at the sub-planetary point yields the cubic density-ratio scaling.',
      equations: [
        {
          label: 'Rigid and Fluid Roche Limits',
          latex:
            '\\begin{aligned} d_{\\text{rigid}} &= 2^{1/3} R_p \\left(\\frac{\\rho_p}{\\rho_s}\\right)^{1/3} \\approx 1.26\\,R_p \\left(\\frac{\\rho_p}{\\rho_s}\\right)^{1/3} \\\\ d_{\\text{fluid}} &\\approx 2.44\\,R_p \\left(\\frac{\\rho_p}{\\rho_s}\\right)^{1/3} \\end{aligned}',
          context: 'Notice that the satellite radius R_s cancels out; only density ratio and primary radius matter.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Comparison of rigid vs. fluid Roche zones around a planet showing intact moons outside, deformed ellipsoids inside fluid zone, and ring debris inside rigid limit.',
      diagram: {
        kind: 'cel-roche-limit',
        caption: 'Rigid (1.26 R_p) and fluid (2.44 R_p) Roche boundaries governing tidal disruption and planetary ring formation.',
      },
    },
    workedExample: {
      title: 'Fluid Roche Limit for an Icy Moon Around Saturn',
      problem:
        'Saturn has mean density $\\rho_p = 687\\text{ kg/m}^3$ and radius $R_p = 58,232\\text{ km}$. Find the fluid Roche limit for an icy satellite of density $\\rho_s = 920\\text{ kg/m}^3$.',
      given: ['\\rho_p = 687\\text{ kg/m}^3', '\\rho_s = 920\\text{ kg/m}^3', 'R_p = 58,232\\text{ km}'],
      steps: [
        {
          explanation: 'Compute the cube root of the density ratio.',
          math: '(\\rho_p / \\rho_s)^{1/3} = (687 / 920)^{1/3} \\approx 0.9073',
        },
        {
          explanation: 'Multiply by 2.44 R_p.',
          math: 'd_{\\text{fluid}} = 2.44 \\times 0.9073 \\times 58,232\\text{ km} \\approx 1.29 \\times 10^5\\text{ km} \\;(2.21\\,R_p)',
        },
      ],
      answer: 'About 129,000 km (2.21 Saturn radii), matching the outer edge of Saturn’s main bright rings.',
    },
    simulationId: 'cel-roche-tides',
    checkYourUnderstanding: {
      prompt: 'How does doubling a self-gravitating moon’s radius at fixed density affect its Roche limit distance?',
      options: [
        'It leaves the Roche limit unchanged because both tidal force and self-gravity scale linearly with R_s',
        'It doubles the Roche limit distance',
        'It halves the Roche limit distance',
        'It multiplies the Roche limit by 2^(1/3)',
      ],
      correctIndex: 0,
      explanation: 'Self-gravity scales as ρ_s R_s while differential tide scales as (M_p / d³) R_s, so satellite radius cancels completely.',
    },
    keywords: ['Roche limit', 'tidal disruption', 'planetary rings', 'fluid Roche', '34.6'],
  },
  {
    id: 'cel-tidal-interactions',
    chapterId: 'celestial-mechanics',
    order: 7,
    sectionNumber: '34.7',
    title: 'Tidal interactions',
    shortDescription:
      'Quadrupole tidal bulges, dissipative phase-lag torques, spin–orbit synchronization, and tidal heating in eccentric moons.',
    conceptIntro:
      'Non-uniform gravitational gradients stretch planets and moons into symmetric quadrupole bulges along the line of centers. When a body spins faster or slower than its orbital mean motion—or follows an eccentric orbit—internal friction delays the bulge by phase lag angle $\\delta$, generating a secular torque that transfers angular momentum between spin and orbit while dissipating mechanical energy as heat.',
    physicalInterpretation:
      'Earth spins faster than the Moon orbits, carrying its ocean bulge ahead of the Earth–Moon line ($\\delta > 0$). That leading bulge pulls the Moon forward—driving the Moon outward at $3.8\\text{ cm/yr}$ while lengthening Earth’s day—whereas Mars’s fast moon Phobos lags behind Mars’s spin ($\\delta < 0$) and spirals inward.',
    mathematicalFormulation: {
      summary:
        'Differential tidal potential scales as $1/r^3$, torque from a lagged Love-$k_2$ bulge scales steeply as $1/r^6$, and eccentricity tidal heating scales as $k_2 e^2 / r^{15/2}$.',
      equations: [
        {
          label: 'Tidal Torque & Eccentric Dissipation Power',
          latex:
            '\\begin{aligned} \\tau_{\\text{tide}} &= \\frac{3}{2}\\frac{k_2 G M_s^2 R_p^5}{r^6} \\sin(2\\delta) \\\\ \\dot{E}_{\\text{heat}} &\\propto k_2 e^2 \\left(\\frac{R_s}{a}\\right)^5 n^5 R_s^2 \\end{aligned}',
          context: 'Sign of sin(2δ) determines outward expansion (ω_spin > n) versus inward orbital decay (ω_spin < n).',
        },
      ],
    },
    visualExplanation: {
      description:
        'Rotated tidal bulge with phase lag δ generating asymmetric gravitational torque vectors and spin-orbit transfer.',
      diagram: {
        kind: 'cel-tidal-interactions',
        caption: 'Tidal bulge offset by phase lag δ creating tangential torque and outward or inward migration.',
      },
    },
    workedExample: {
      title: 'Why Rapidly Spinning Primaries Push Moons Outward',
      problem:
        'If a planet spins with $\\omega_{\\text{spin}} > n_{\\text{orb}}$ so its tidal bulge leads the satellite by $\\delta = +3^\\circ$, determine the sign of $\\tau_{\\text{orb}}$ on the moon and what happens to orbital radius $a$ and planetary spin $\\omega_{\\text{spin}}$.',
      given: ['\\omega_{\\text{spin}} > n_{\\text{orb}}', '\\delta = +3^\\circ'],
      steps: [
        {
          explanation: 'Evaluate the near-side vs. far-side pull of the leading bulge on the satellite.',
          math: '\\text{Near bulge leads } \\implies \\text{forward tangential torque } \\tau_{\\text{orb}} > 0',
        },
        {
          explanation: 'By angular momentum conservation L_spin + L_orb = const, increasing L_orb = m√(GMa) requires a to grow while L_spin decreases.',
          math: 'da/dt > 0, \\quad d\\omega_{\\text{spin}}/dt < 0',
        },
      ],
      answer: 'The orbit expands (da/dt > 0) while planetary rotation slows down toward synchronous tidal locking.',
    },
    simulationId: 'cel-roche-tides',
    checkYourUnderstanding: {
      prompt: 'What supplies the heat keeping Jupiter’s moon Io volcanically active despite its small size?',
      options: [
        'Periodic tidal flexing driven by forced orbital eccentricity in the Laplace resonance with Europa and Ganymede',
        'Continuous solar radiation absorption at 5.2 AU',
        'Friction against Saturn’s outer rings',
        'Pure conservation of initial gravitational energy with zero eccentricity',
      ],
      correctIndex: 0,
      explanation: 'Io’s forced eccentricity causes its distance and orbital speed to vary over each 1.77-day orbit, flexing its mantle via k₂ e² tidal dissipation.',
    },
    keywords: ['tidal interactions', 'phase lag', 'tidal locking', 'Love number', 'tidal heating', '34.7'],
  },
  {
    id: 'cel-orbital-perturbations',
    chapterId: 'celestial-mechanics',
    order: 8,
    sectionNumber: '34.8',
    title: 'Orbital perturbations',
    shortDescription:
      'Osculating orbital elements and Gauss/Lagrange planetary variational equations under non-Keplerian perturbing forces.',
    conceptIntro:
      'Real solar-system bodies never experience a pure spherical $1/r^2$ central potential: planetary oblateness ($J_2$), atmospheric drag, radiation pressure, and third-body tugs perturb trajectories continuously. Rather than abandoning Keplerian geometry, orbital perturbation theory describes the trajectory at each instant by its **osculating ellipse**—the instantaneous conic matching current $(\\mathbf{r}, \\mathbf{v})$ if perturbations suddenly switched off.',
    physicalInterpretation:
      'Splitting perturbing acceleration into radial ($R$), transverse ($T$), and normal ($N$) components via Gauss’s variational equations reveals exactly which force tilts the orbital plane ($N$ changes $i, \\Omega$) versus changing orbital energy and size ($T$ changes $a, e$).',
    mathematicalFormulation: {
      summary:
        'Lagrange’s planetary equations evolve $(a, e, i, \\Omega, \\omega, M)$ from a disturbing function $\\mathcal{R}$, while Gauss’s equations use direct $(R, T, N)$ accelerations.',
      equations: [
        {
          label: 'Disturbing Function & Semi-Major Variation',
          latex:
            '\\begin{aligned} \\frac{da}{dt} &= \\frac{2}{na}\\frac{\\partial \\mathcal{R}}{\\partial M_0} = \\frac{2a^2}{h}\\left(e\\sin\\nu\\, R + \\frac{p}{r} T\\right) \\\\ \\frac{d\\Omega}{dt} &= \\frac{r\\sin(\\omega + \\nu)}{h\\sin i} N \\end{aligned}',
          context: 'Only normal acceleration N torques the orbital plane (Ω, i), whereas tangential thrust T maximizes da/dt.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Decomposition of perturbing acceleration vector into R-T-N orbital frame axes shifting osculating orientation.',
      diagram: {
        kind: 'cel-orbital-perturbations',
        caption: 'Osculating RTN frame showing radial R, transverse T, and orbit-normal N perturbation axes.',
      },
    },
    workedExample: {
      title: 'Maximum Efficiency Direction for Raising Orbital Energy',
      problem:
        'Using Gauss’s equation $da/dt = \\frac{2a^2}{h}(e\\sin\\nu\\, R + \\frac{p}{r} T)$, determine where along an eccentric orbit a prograde tangential burn ($T > 0, R = N = 0$) produces the greatest instant increase in semi-major axis $a$.',
      given: ['da/dt = \\frac{2a^2}{h}\\frac{p}{r} T', 'r = \\frac{p}{1 + e\\cos\\nu}'],
      steps: [
        {
          explanation: 'Substitute r = p/(1 + e cos ν) to simplify the factor p/r.',
          math: '\\frac{da}{dt} = \\frac{2a^2}{h}(1 + e\\cos\\nu)\\, T',
        },
        {
          explanation: 'Maximize 1 + e cos ν over true anomaly ν.',
          math: '\\nu = 0\\text{ (periapsis, smallest } r\\text{, maximum speed } v\\text{)}',
        },
      ],
      answer: 'At periapsis (ν = 0), reflecting the Oberth effect: dE/dt = F · v is largest where speed v is highest.',
    },
    simulationId: 'cel-perturbations-resonances',
    checkYourUnderstanding: {
      prompt: 'Which component of a perturbing force can alter an orbit’s inclination i and longitude of ascending node Ω?',
      options: [
        'Only the out-of-plane normal component N',
        'Only the radial component R',
        'Any purely conservative central force',
        'A purely transverse drag force T along velocity',
      ],
      correctIndex: 0,
      explanation: 'Changing the direction of specific angular momentum h requires a torque r × F with an out-of-plane normal component N.',
    },
    keywords: ['orbital perturbations', 'osculating elements', 'Gauss equations', 'RTN frame', '34.8'],
  },
  {
    id: 'cel-secular-perturbations',
    chapterId: 'celestial-mechanics',
    order: 9,
    sectionNumber: '34.9',
    title: 'Secular perturbations',
    shortDescription:
      'Orbit-averaged long-term drift of perihelia and nodes from $J_2$ oblateness, Laplace–Lagrange coupling, and Kozai–Lidov cycles.',
    conceptIntro:
      'Short-period orbital oscillations average out over many revolutions, leaving slow **secular perturbations** that reshape eccentricity $e$, inclination $i$, node $\\Omega$, and periapsis $\\omega$ over millennia. Averaging over fast mean anomalies leaves orbital semi-major axes $a$ fixed while driving precession and angular-momentum exchange.',
    physicalInterpretation:
      'Planetary equatorial bulges ($J_2 > 0$) cause prograde orbits to precess nodes backward (enabling Sun-synchronous satellites!) and flip apsidal precession sign at the critical inclination $i_{\\text{crit}} = 63.43^\\circ$. For steeply inclined binaries ($i_0 > 39.2^\\circ$), the Kozai–Lidov mechanism exchanges $i$ and $e$ while conserving $\\sqrt{1-e^2}\\cos i$.',
    mathematicalFormulation: {
      summary:
        'Orbit-averaging the $J_2$ quadrupole potential produces closed-form secular rates $\\dot{\\Omega}$ and $\\dot{\\omega}$, while hierarchical third-body averaging yields the Kozai integral.',
      equations: [
        {
          label: 'J₂ Secular Precession & Kozai–Lidov Invariant',
          latex:
            '\\begin{aligned} \\dot{\\Omega} &= -\\frac{3}{2} n J_2 \\left(\\frac{R_p}{p}\\right)^2 \\cos i \\\\ \\dot{\\omega} &= \\frac{3}{4} n J_2 \\left(\\frac{R_p}{p}\\right)^2 (5\\cos^2 i - 1) \\\\ \\Theta_K &= \\sqrt{1 - e^2}\\cos i = \\text{const} \\end{aligned}',
          context: 'Apsidal precession vanishes at 5 cos² i = 1 (i ≈ 63.43°); Kozai oscillations activate when i > 39.23°.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Nodal precession cone, J₂ apsidal rotation, and Kozai–Lidov cyclic trade-off between inclination and eccentricity.',
      diagram: {
        kind: 'cel-secular-perturbations',
        caption: 'Secular nodal regression (Ω̇ < 0), apsidal precession, and Kozai–Lidov (e, i) conservation.',
      },
    },
    workedExample: {
      title: 'Critical Inclination of Frozen Molniya Orbits',
      problem:
        'Find the inclination $i_{\\text{crit}}$ at which $J_2$ apsidal precession $\\dot{\\omega} = \\frac{3}{4}n J_2 (R_p/p)^2 (5\\cos^2 i - 1)$ vanishes so a highly eccentric satellite freezes its apogee over high northern latitudes.',
      given: ['\\dot{\\omega} = 0', '0^\\circ < i < 90^\\circ'],
      steps: [
        {
          explanation: 'Set the inclination factor 5 cos² i − 1 equal to zero.',
          math: '\\cos^2 i_{\\text{crit}} = \\frac{1}{5} \\implies \\cos i_{\\text{crit}} = \\frac{1}{\\sqrt{5}} \\approx 0.4472',
        },
        {
          explanation: 'Take the inverse cosine in degrees.',
          math: 'i_{\\text{crit}} = \\arccos(0.4472) \\approx 63.43^\\circ',
        },
      ],
      answer: '63.43° (matching classic Molniya communications orbits).',
    },
    simulationId: 'cel-perturbations-resonances',
    checkYourUnderstanding: {
      prompt: 'During a pure Kozai–Lidov cycle in a circular-outer hierarchical triple, how do eccentricity e and inclination i evolve together?',
      options: [
        'As inclination drops toward lower angles, eccentricity surges upward so √(1 − e²) cos i stays constant',
        'Semi-major axis a doubles while eccentricity stays constant',
        'Both inclination and eccentricity drop simultaneously to zero',
        'Inclination remains strictly frozen while semi-major axis oscillates wildly',
      ],
      correctIndex: 0,
      explanation: 'Secular averaging holds semi-major axis fixed and conserves the z-component of angular momentum √(1−e²) cos i, trading inclination for eccentricity.',
    },
    keywords: ['secular perturbations', 'J2 precession', 'critical inclination', 'Kozai-Lidov', '34.9'],
  },
  {
    id: 'cel-orbital-resonances',
    chapterId: 'celestial-mechanics',
    order: 10,
    sectionNumber: '34.10',
    title: 'Orbital resonances',
    shortDescription:
      'Mean-motion commensurabilities ($p:q$), resonant angle libration versus circulation, and pendulum separatrix structure.',
    conceptIntro:
      'When two orbiting bodies have orbital periods standing near a simple integer ratio $T_2 / T_1 \\approx p/q$, repeated gravitational conjunctions occur at nearly the same longitudes, coherently amplifying perturbations. Instead of randomizing, the resonant phase angle $\\phi_{\\text{res}} = p\\lambda_2 - q\\lambda_1 - (p-q)\\varpi$ satisfies a nonlinear pendulum equation.',
    physicalInterpretation:
      'Inside the pendulum separatrix, $\\phi_{\\text{res}}$ **librates** back and forth around a stable equilibrium—protecting Pluto from colliding with Neptune despite crossing orbits (3:2 resonance) and locking Io, Europa, and Ganymede in a 4:2:1 Laplace chain. Outside the separatrix, $\\phi_{\\text{res}}$ **circulates** freely, or overlaps nearby resonances to carve Kirkwood asteroid-belt gaps.',
    mathematicalFormulation: {
      summary:
        'Kepler’s third law fixes resonant semi-major axes, while the resonant Hamiltonian reduces near exact commensurability to a simple pendulum with separatrix half-width $\\propto \\sqrt{\\mu}$.',
      equations: [
        {
          label: 'Resonant Semi-Major Ratio & Pendulum Libration',
          latex:
            '\\begin{aligned} \\frac{a_2}{a_1} &= \\left(\\frac{p}{q}\\right)^{2/3}, \\quad \\phi_{\\text{res}} = p\\lambda_2 - q\\lambda_1 - (p-q)\\varpi \\\\ \\ddot{\\phi}_{\\text{res}} &+ \\omega_{\\text{lib}}^2 \\sin\\phi_{\\text{res}} = 0 \\end{aligned}',
          context: 'Bound pendulum oscillations (|E| < ω_lib²) trap planets in stable libration.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Resonant angle phase portrait (φ, φ̇) showing closed libration islands inside the separatrix and circulating trajectories outside.',
      diagram: {
        kind: 'cel-orbital-resonances',
        caption: 'Pendulum phase-space island of mean-motion resonance separating trapped libration from circulation.',
      },
    },
    workedExample: {
      title: 'Locating the 3:1 Kirkwood Gap in the Asteroid Belt',
      problem:
        'Jupiter orbits at $a_J = 5.203\\text{ AU}$. Find the semi-major axis $a_{\\text{ast}}$ of asteroids trapped in a 3:1 interior mean-motion resonance ($T_J / T_{\\text{ast}} = 3$).',
      given: ['a_J = 5.203\\text{ AU}', 'p/q = 3/1'],
      steps: [
        {
          explanation: 'Apply Kepler’s third law ratio a_ast / a_J = (1/3)^(2/3).',
          math: 'a_{\\text{ast}} = 5.203 \\times (1/3)^{2/3} = 5.203 \\times 0.48075',
        },
        {
          explanation: 'Evaluate numerical position in astronomical units.',
          math: 'a_{\\text{ast}} \\approx 2.501\\text{ AU}',
        },
      ],
      answer: 'a_ast ≈ 2.50 AU, matching the prominent 3:1 Kirkwood gap.',
    },
    simulationId: 'cel-perturbations-resonances',
    checkYourUnderstanding: {
      prompt: 'How does the 3:2 mean-motion resonance prevent Pluto and Neptune from colliding despite crossing radial distances?',
      options: [
        'Libration of φ = 3λ_Pluto − 2λ_Neptune − ϖ_Pluto ensures conjunctions occur only when Pluto is near aphelion or high inclination, never at perihelion',
        'Pluto’s mass exceeds Neptune’s mass and pushes Neptune outward',
        'Neptune switches direction whenever Pluto approaches',
        'Gravity vanishes inside 3:2 resonances',
      ],
      correctIndex: 0,
      explanation: 'Resonant phase protection forces conjunctions away from Pluto’s perihelion, keeping minimum separation above ~17 AU.',
    },
    keywords: ['orbital resonance', 'mean-motion resonance', 'libration', 'Kirkwood gap', '34.10'],
  },
  {
    id: 'cel-planetary-stability',
    chapterId: 'celestial-mechanics',
    order: 11,
    sectionNumber: '34.11',
    title: 'Planetary stability',
    shortDescription:
      'Hill stability thresholds, resonance overlap chaos, KAM tori preservation, and slow Arnold diffusion across billion-year timescales.',
    conceptIntro:
      'Does a planetary system stay ordered forever? Poincaré’s recurrence and Nekhoroshev/KAM bounds reveal that multi-planet systems balance quasi-periodic stability on invariant KAM tori against chaotic orbital crossing triggered when mutual Hill spheres or adjacent mean-motion resonances overlap.',
    physicalInterpretation:
      'Two coplanar circular planets are strictly **Hill stable** against close encounters whenever their separation $\\Delta a = a_2 - a_1$ exceeds Gladman’s threshold $\\Delta a \\ge 2\\sqrt{3}\\, R_H \\approx 3.464\\,R_H$. When three or more planets sit closely packed, overlapping resonances create slow chaotic diffusion that governs exoplanet architectures and Solar System chaos.',
    mathematicalFormulation: {
      summary:
        'Combining mutual Hill radius scaling with Gladman’s Hill-stability boundary and Chirikov resonance-overlap criterion quantifies planetary architecture lifetimes.',
      equations: [
        {
          label: 'Mutual Hill Radius & Gladman Stability Criterion',
          latex:
            '\\begin{aligned} R_H &= \\frac{a_1 + a_2}{2}\\left(\\frac{m_1 + m_2}{3M_*}\\right)^{1/3} \\\\ \\Delta a &\\ge 2\\sqrt{3}\\, R_H \\approx 3.464\\,R_H \\end{aligned}',
          context: 'Below 2√3 mutual Hill radii, two-planet orbits can cross chaotically; packed multi-planet chains typically need Δa > 8–10 R_H for Gyr survival.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Planetary stability landscape plotting separation Δa / R_H versus Gladman Hill threshold and multi-planet resonance overlap zone.',
      diagram: {
        kind: 'cel-planetary-stability',
        caption: 'Mutual Hill radius separation vs. Gladman stability limit (2√3 R_H) and chaotic resonance overlap.',
      },
    },
    workedExample: {
      title: 'Hill Stability Check for Two Super-Earths',
      problem:
        'Two coplanar circular planets each of mass $m_1 = m_2 = 1.5 \\times 10^{-5}\\,M_*$ orbit at $a_1 = 1.00\\text{ AU}$ and $a_2 = 1.15\\text{ AU}$. Compute their mutual Hill radius $R_H$ and check whether $\\Delta a / R_H$ satisfies Gladman’s $2\\sqrt{3}$ stability bound.',
      given: ['m_1+m_2 = 3.0\\times 10^{-5}\\,M_*', 'a_1 = 1.00\\text{ AU}', 'a_2 = 1.15\\text{ AU}'],
      steps: [
        {
          explanation: 'Compute mutual Hill radius R_H = ½(a₁ + a₂)[(m₁ + m₂)/(3M_*)]^(1/3).',
          math: 'R_H = 1.075 \\times (1.0\\times 10^{-5})^{1/3} \\approx 0.02316\\text{ AU}',
        },
        {
          explanation: 'Divide separation Δa = 0.15 AU by R_H and compare to 2√3 ≈ 3.464.',
          math: '\\frac{\\Delta a}{R_H} = \\frac{0.15}{0.02316} \\approx 6.48 > 3.464',
        },
      ],
      answer: 'Δa / R_H ≈ 6.48 > 3.464: the two-planet pair is strictly Hill stable.',
    },
    simulationId: 'cel-perturbations-resonances',
    checkYourUnderstanding: {
      prompt: 'Even when an isolated two-planet pair exceeds 3.5 R_H, why can a packed 4-planet system with 6 R_H spacing still go unstable after millions of orbits?',
      options: [
        'Three-body and secular resonance overlaps drive slow chaotic eccentricity growth until adjacent Hill spheres intersect',
        'Because Newtonian gravity turns repulsive after 10⁶ orbits',
        'Because Hill stability only applies to retrograde orbits',
        'Because angular momentum is not conserved in Newtonian 4-body gravity',
      ],
      correctIndex: 0,
      explanation: 'Multi-planet systems experience overlapping three-body mean-motion resonances and secular chaos that excite eccentricities over long timescales.',
    },
    keywords: ['planetary stability', 'Hill stability', 'Gladman criterion', 'KAM theory', 'chaos', '34.11'],
  },
];
