import type { TopicItem } from '../../../../types/physics';

export const COMMON_FORCES_TOPICS: TopicItem[] = [
  {
    id: 'gravitational-force',
    chapterId: 'common-forces',
    order: 1,
    sectionNumber: '6.1',
    title: 'Gravitational force',
    shortDescription:
      'Explore Newton’s universal law of gravitation $F = G m_1 m_2 / r^2$, radial inverse-square field lines, and near-Earth surface approximation $mg$.',
    conceptIntro:
      'Every particle of matter in the universe attracts every other particle with a gravitational pull directed along the line joining their centers. Newton showed that the same inverse-square law keeping the Moon in orbit also pulls an apple toward Earth’s center.',
    physicalInterpretation:
      'Newton’s law of universal gravitation depends symmetrically on both masses ($m_1 m_2$) and weakens rapidly as the square of their center-to-center separation $r$. By the shell theorem, a spherically symmetric planet of mass $M$ and radius $R$ attracts any external body as if all of $M$ were concentrated at its center, giving a nearly uniform local gravitational field $g = GM / R^2 \\approx 9.8\\text{ m/s}^2$ near Earth’s surface.',
    mathematicalFormulation: {
      summary:
        'Gravitational attraction is always attractive, obeys Newton’s Third Law ($\\vec{F}_{12} = -\\vec{F}_{21}$), and reduces to $\\vec{F}_g = m\\vec{g}$ near a planetary surface.',
      equations: [
        {
          label: 'Universal Gravitation',
          latex: '\\vec{F}_{12} = -G\\frac{m_1 m_2}{r^2}\\,\\hat{r}_{12}, \\quad G = 6.674 \\times 10^{-11}\\text{ N}\\cdot\\text{m}^2/\\text{kg}^2',
          context: 'Attractive central force between two point masses or spherical shells.',
        },
        {
          label: 'Surface Gravitational Field',
          latex: 'g(r) = \\frac{GM_E}{r^2}, \\quad g(R_E) \\approx 9.81\\text{ m/s}^2',
          context: 'Local gravitational acceleration at distance $r \\ge R_E$ from Earth’s center.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Equal-and-opposite gravitational attraction vectors act along the center-to-center line between masses $m_1$ and $m_2$, scaling as $1/r^2$.',
      diagram: {
        kind: 'forces-gravitation',
        caption: 'Mutual inverse-square gravitational attraction between two spherical masses separated by r.',
      },
    },
    workedExample: {
      title: 'Gravitational Field at One Earth Radius Above the Surface',
      problem:
        'At Earth’s surface ($r = R_E$), gravitational field strength is $g_0 = 9.80\\text{ m/s}^2$. What is the gravitational force on a $500\\text{ kg}$ satellite orbiting at altitude $h = R_E$ (center-to-center distance $r = 2R_E$)?',
      given: ['m = 500\\text{ kg}', 'g_0 = 9.80\\text{ m/s}^2', 'r = 2R_E'],
      steps: [
        {
          explanation: 'Use the inverse-square scaling $g(r) = g_0 (R_E / r)^2$.',
          math: 'g(2R_E) = 9.80 \\left(\\frac{R_E}{2R_E}\\right)^2 = \\frac{9.80}{4} = 2.45\\text{ m/s}^2',
        },
        {
          explanation: 'Multiply satellite mass by the local field $g(2R_E)$.',
          math: 'F_g = m\\,g(2R_E) = (500)(2.45) = 1225\\text{ N}',
        },
      ],
      answer: '$F_g = 1225\\text{ N}$ directed toward Earth’s center.',
    },
    simulationId: 'forces-gravity-tension',
    checkYourUnderstanding: {
      prompt:
        'If the center-to-center distance between two planets is tripled while their masses remain unchanged, how does the gravitational force between them change?',
      options: [
        'It becomes 3 times smaller',
        'It becomes 9 times smaller',
        'It becomes 9 times larger',
        'It stays constant',
      ],
      correctIndex: 1,
      explanation: 'Since $F \\propto 1/r^2$, multiplying $r$ by $3$ reduces the force by $3^2 = 9$.',
    },
    keywords: ['6.1', 'gravitational force', 'universal gravitation', 'inverse square', 'Newton', 'field g'],
  },
  {
    id: 'weight-and-normal-reaction',
    chapterId: 'common-forces',
    order: 2,
    sectionNumber: '6.2',
    title: 'Weight and normal reaction',
    shortDescription:
      'Contrast gravitational weight W = mg with the perpendicular constraint normal reaction N on flat, tilted, and accelerating surfaces.',
    conceptIntro:
      'Weight and normal force are among the most frequently confused forces in mechanics because they happen to match ($N = mg$) on a stationary flat table. Physically, however, they come from completely different origins and behave very differently once surfaces tilt or accelerate.',
    physicalInterpretation:
      'True weight $\\vec{W} = m\\vec{g}$ is Earth’s downward gravitational pull on a body, independent of any floor or scale. The normal reaction $\\vec{N}$ is a microscopic electromagnetic contact repulsion exerted perpendicular ("normal") to a supporting surface to prevent interpenetration. On a ramp at angle $\\theta$, the surface only supports the perpendicular weight component ($N = mg\\cos\\theta$); inside an accelerating elevator ($a_y$), a bathroom scale measures the normal reaction $N = m(g + a_y)$, called apparent weight.',
    mathematicalFormulation: {
      summary:
        'Weight points vertically downward; normal reaction adjusts dynamically perpendicular to the contact plane and vanishes ($N = 0$) at liftoff.',
      equations: [
        {
          label: 'Gravitational Weight vs. Tilted Normal Reaction',
          latex: 'W = mg, \\quad N_{\\text{incline}} = mg\\cos\\theta',
          context: 'Normal force decreases toward zero as incline angle $\\theta \\to 90^\\circ$.',
        },
        {
          label: 'Apparent Weight on Accelerating Floor',
          latex: 'N = m(g + a_y) \\quad (N \\ge 0)',
          context: 'Accelerating upward ($a_y > 0$) increases $N$; free fall ($a_y = -g$) yields $N = 0$.',
        },
      ],
    },
    visualExplanation: {
      description:
        'On a level floor $N$ balances $mg$ directly, whereas on an incline of angle $\\theta$ the surface pushes perpendicular to the ramp with $N = mg\\cos\\theta$.',
      diagram: {
        kind: 'forces-weight-normal',
        caption: 'Weight W = mg compared with perpendicular normal reaction N on flat and inclined surfaces.',
      },
    },
    workedExample: {
      title: 'Scale Reading in a Braking Elevator',
      problem:
        'A $70\\text{ kg}$ student stands on a calibrated scale inside an elevator moving downward while slowing down with upward acceleration $a_y = +1.8\\text{ m/s}^2$. Find the true weight $W$ and the scale reading (normal reaction $N$).',
      given: ['m = 70\\text{ kg}', 'g = 9.8\\text{ m/s}^2', 'a_y = +1.8\\text{ m/s}^2'],
      steps: [
        {
          explanation: 'Compute true gravitational weight downward.',
          math: 'W = mg = (70)(9.8) = 686\\text{ N}',
        },
        {
          explanation: 'Apply $\\sum F_y = N - mg = m a_y$ to solve for the normal reaction.',
          math: 'N = m(g + a_y) = 70(9.8 + 1.8) = 812\\text{ N}',
        },
      ],
      answer: 'True weight $W = 686\\text{ N}$; apparent weight (scale reading) $N = 812\\text{ N}$.',
    },
    simulationId: 'forces-gravity-tension',
    checkYourUnderstanding: {
      prompt:
        'A $10\\text{ kg}$ block rests on a frictionless ramp inclined at $60^\\circ$ above horizontal. Using $g = 10\\text{ m/s}^2$, what is the normal reaction $N$?',
      options: ['$100\\text{ N}$', '$86.6\\text{ N}$', '$50\\text{ N}$', '$0\\text{ N}$'],
      correctIndex: 2,
      explanation: '$N = mg\\cos 60^\\circ = (10)(10)(0.5) = 50\\text{ N}$.',
    },
    keywords: ['6.2', 'weight', 'normal reaction', 'normal force', 'apparent weight', 'scale reading'],
  },
  {
    id: 'tension-in-strings-and-cables',
    chapterId: 'common-forces',
    order: 3,
    sectionNumber: '6.3',
    title: 'Tension in strings and cables',
    shortDescription:
      'Analyze tensile pulling forces transmitted along taut ropes, ideal massless strings, and symmetric or asymmetric multi-cable suspensions.',
    conceptIntro:
      'Ropes, strings, chains, and steel cables can only pull—never push—along the direction of the taut line. Inside a stretched cable, atomic bonds pull neighboring cross-sections together, transmitting force from one end to the other.',
    physicalInterpretation:
      'When a string has negligible mass ($m_{\\text{rope}} \\approx 0$) and passes over frictionless pins, Newton’s Second Law ($T_{\\text{right}} - T_{\\text{left}} = m_{\\text{rope}}a \\approx 0$) guarantees uniform tension $T$ throughout the string. For a load suspended by two angled cables at angles $\\alpha$ and $\\beta$ above the horizontal, the steeper cable always carries the larger share of the tension because its vertical component must support most of $mg$ while balancing horizontal forces.',
    mathematicalFormulation: {
      summary:
        'Tension acts purely along the cable axis away from the attached object and satisfies full vector equilibrium $\\sum \\vec{F} = \\vec{0}$ for stationary loads.',
      equations: [
        {
          label: 'Asymmetric Two-Cable Suspension',
          latex: 'T_1\\cos\\alpha = T_2\\cos\\beta, \\quad T_1\\sin\\alpha + T_2\\sin\\beta = mg',
          context: 'Horizontal components cancel while vertical components sum to support weight $mg$.',
        },
        {
          label: 'Vertical Hoist / Elevator Cable',
          latex: 'T = m(g + a_y)',
          context: 'Accelerating a load upward increases cable tension above $mg$.',
        },
      ],
    },
    visualExplanation: {
      description:
        'A hanging mass $m$ supported by two cables tilted at angles $\\alpha$ and $\\beta$ creates a three-force equilibrium knot where $T_1$ and $T_2$ balance $mg$.',
      diagram: {
        kind: 'forces-tension-cables',
        caption: 'Two-cable suspension balancing horizontal tensions and vertical load mg.',
      },
    },
    workedExample: {
      title: 'Asymmetric Traffic Light Suspension',
      problem:
        'A $20\\text{ kg}$ sign hangs from a knot held by two massless cables angled at $\\alpha = 30^\\circ$ (left) and $\\beta = 60^\\circ$ (right) above the horizontal. Find tensions $T_1$ and $T_2$ ($g = 9.8\\text{ m/s}^2$).',
      given: ['m = 20\\text{ kg}', '\\alpha = 30^\\circ', '\\beta = 60^\\circ', 'mg = 196\\text{ N}'],
      steps: [
        {
          explanation: 'Enforce horizontal equilibrium at the knot.',
          math: 'T_1\\cos 30^\\circ = T_2\\cos 60^\\circ \\implies T_2 = T_1\\frac{\\cos 30^\\circ}{\\cos 60^\\circ} = \\sqrt{3}\\,T_1',
        },
        {
          explanation: 'Substitute into vertical equilibrium $T_1\\sin 30^\\circ + T_2\\sin 60^\\circ = mg$.',
          math: 'T_1(0.5) + (\\sqrt{3}\\,T_1)\\!\\left(\\frac{\\sqrt{3}}{2}\\right) = 2 T_1 = 196\\text{ N} \\implies T_1 = 98\\text{ N}, \\; T_2 = 169.7\\text{ N}',
        },
      ],
      answer: '$T_1 = 98.0\\text{ N}$ (left $30^\\circ$ cable) and $T_2 = 169.7\\text{ N}$ (steeper $60^\\circ$ cable).',
    },
    simulationId: 'forces-gravity-tension',
    checkYourUnderstanding: {
      prompt:
        'Why is it impossible to pull a heavy clothesline completely flat ($\\alpha = \\beta = 0^\\circ$) no matter how hard you pull horizontally?',
      options: [
        'Because rope mass vanishes when stretched',
        'Because vertical equilibrium requires $2T\\sin\\theta = mg$, so $T = mg/(2\\sin\\theta) \\to \\infty$ as $\\theta \\to 0$',
        'Because tension always pushes inward',
        'Because air drag bends the rope upward',
      ],
      correctIndex: 1,
      explanation: 'A horizontal force has zero vertical component; at least a slight sag angle $\\theta > 0$ is needed to provide upward $2T\\sin\\theta = mg$.',
    },
    keywords: ['6.3', 'tension', 'string', 'cable', 'massless rope', 'equilibrium knot'],
  },
  {
    id: 'spring-force-and-hookes-law',
    chapterId: 'common-forces',
    order: 4,
    sectionNumber: '6.4',
    title: "Spring force and Hooke's law",
    shortDescription:
      'Model linear elastic restoring forces $F_s = -k \\Delta x$, spring stiffness constant $k$, series/parallel combinations, and elastic potential energy.',
    conceptIntro:
      'Unlike gravity or constant contact pulls, elastic springs exert a position-dependent force: the farther you stretch or compress a coil spring from its relaxed natural length, the harder it pulls or pushes back toward equilibrium.',
    physicalInterpretation:
      'Within a material’s elastic limit, Hooke’s law states that the restoring spring force is strictly proportional to displacement $\\Delta x = x - x_0$ and opposite in direction ($F_s = -k\\Delta x$). The stiffness constant $k$ (in $\\text{N/m}$) measures how many newtons are needed per meter of stretch: stiff suspension coils have large $k$, while soft lab springs have small $k$.',
    mathematicalFormulation: {
      summary:
        'Hooke’s law defines a linear restoring force whose magnitude grows linearly with extension and whose work integral defines elastic energy.',
      equations: [
        {
          label: "Hooke's Law (Vector Restoring Force)",
          latex: '\\vec{F}_s = -k\\,\\Delta\\vec{x} = -k(x - x_0)\\hat{i}',
          context: 'Negative sign guarantees the force always restores toward equilibrium $x_0$.',
        },
        {
          label: 'Vertical Static Stretch & Elastic Energy',
          latex: '\\Delta y_{\\text{eq}} = \\frac{mg}{k}, \\quad U_s = \\frac{1}{2}k(\\Delta x)^2',
          context: 'Area under the linear $F$-versus-$\\Delta x$ triangle equals stored elastic energy.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Extending a block by $+\\Delta x$ past its relaxed equilibrium $x = 0$ generates a leftward restoring force $F_s = -k\\Delta x$.',
      diagram: {
        kind: 'forces-spring-hooke',
        caption: 'Coil spring displaced by +Δx producing restoring Hooke force F_s = −k Δx.',
      },
    },
    workedExample: {
      title: 'Calibrating a Spring and Hanging Equilibrium',
      problem:
        'A vertical spring stretches by $\\Delta y = 8.0\\text{ cm}$ when a $2.0\\text{ kg}$ mass hangs quietly at rest. Find the spring constant $k$ and the restoring force if stretched an extra $4.0\\text{ cm}$ downward ($g = 9.8\\text{ m/s}^2$).',
      given: ['m = 2.0\\text{ kg}', '\\Delta y_1 = 0.080\\text{ m}', '\\Delta y_2 = 0.120\\text{ m}'],
      steps: [
        {
          explanation: 'At vertical equilibrium, upward spring magnitude equals weight $k\\Delta y_1 = mg$.',
          math: 'k = \\frac{mg}{\\Delta y_1} = \\frac{(2.0)(9.8)}{0.080} = 245\\text{ N/m}',
        },
        {
          explanation: 'Compute restoring force at total extension $0.120\\text{ m}$.',
          math: 'F_s = k\\,\\Delta y_2 = (245)(0.120) = 29.4\\text{ N}\\text{ (upward)}',
        },
      ],
      answer: '$k = 245\\text{ N/m}$ and upward spring force magnitude $29.4\\text{ N}$.',
    },
    simulationId: 'forces-spring-friction',
    checkYourUnderstanding: {
      prompt:
        'A spring with $k = 400\\text{ N/m}$ is compressed by $5.0\\text{ cm}$ ($\\Delta x = -0.050\\text{ m}$). What is the spring force $F_s$?',
      options: ['$-20\\text{ N}$', '$+20\\text{ N}$', '$+80\\text{ N}$', '$-2000\\text{ N}$'],
      correctIndex: 1,
      explanation: 'By Hooke’s law, $F_s = -k\\Delta x = -(400)(-0.050) = +20\\text{ N}$ (pushing back in $+x$).',
    },
    keywords: ['6.4', 'spring force', 'Hookes law', 'spring constant', 'restoring force', 'elastic'],
  },
  {
    id: 'static-friction',
    chapterId: 'common-forces',
    order: 5,
    sectionNumber: '6.5',
    title: 'Static friction',
    shortDescription:
      'Understand self-adjusting static friction $f_s \\le \\mu_s N$ that prevents relative slipping between contacting surfaces up to impending motion.',
    conceptIntro:
      'When you push gently against a heavy wooden crate on a concrete floor, the crate does not budge. A horizontal gripping force—static friction—automatically matches your push in magnitude and opposes it until your effort exceeds the grip threshold.',
    physicalInterpretation:
      'Static friction arises from interlocking microscopic asperities and molecular adhesion across the true contact area. Crucial rule: $f_s = \\mu_s N$ only gives the maximum possible static grip right before slipping begins ("impending motion"). For any smaller push $F_{\\text{app}} < \\mu_s N$, static friction self-adjusts so that $f_s = F_{\\text{app}}$ and net force stays zero.',
    mathematicalFormulation: {
      summary:
        'Static friction satisfies an inequality rather than a fixed equality, capped by the product of static coefficient $\\mu_s$ and normal reaction $N$.',
      equations: [
        {
          label: 'Static Friction Inequality & Threshold',
          latex: '0 \\le f_s \\le f_{s,\\max} = \\mu_s N',
          context: 'Equality $f_s = \\mu_s N$ holds exclusively at the verge of slipping.',
        },
        {
          label: 'Critical Repose Angle on an Incline',
          latex: '\\tan\\theta_{\\max} = \\mu_s',
          context: 'At $\\theta = \\theta_{\\max}$, $mg\\sin\\theta = \\mu_s mg\\cos\\theta$.',
        },
      ],
    },
    visualExplanation: {
      description:
        'As applied pull $F_{\\text{app}}$ ramps up from zero, static friction rises 1-to-1 along $f_s = F_{\\text{app}}$ until hitting the peak $\\mu_s N$, where sliding begins.',
      diagram: {
        kind: 'forces-static-friction',
        caption: 'Friction force vs. applied push showing self-adjusting static ramp up to f_s,max = μ_s N.',
      },
    },
    workedExample: {
      title: 'Checking Whether a Crate Moves Under Applied Push',
      problem:
        'A $25\\text{ kg}$ crate rests on a floor with $\\mu_s = 0.50$ and $\\mu_k = 0.35$. You push horizontally with $F_{\\text{app}} = 90\\text{ N}$. Does the crate slide, and what is the actual friction force ($g = 9.8\\text{ m/s}^2$)?',
      given: ['m = 25\\text{ kg}', '\\mu_s = 0.50', 'F_{\\text{app}} = 90\\text{ N}'],
      steps: [
        {
          explanation: 'Find the normal force and maximum static friction threshold.',
          math: 'N = mg = (25)(9.8) = 245\\text{ N}, \\quad f_{s,\\max} = \\mu_s N = 0.50(245) = 122.5\\text{ N}',
        },
        {
          explanation: 'Compare applied force $90\\text{ N}$ against $f_{s,\\max} = 122.5\\text{ N}$.',
          math: '90\\text{ N} < 122.5\\text{ N} \\implies a = 0, \\quad f_s = 90\\text{ N}',
        },
      ],
      answer: 'The crate remains at rest; the actual static friction force is $90\\text{ N}$ (not $122.5\\text{ N}$).',
    },
    simulationId: 'forces-spring-friction',
    checkYourUnderstanding: {
      prompt:
        'A $10\\text{ kg}$ block sits on a level table with $\\mu_s = 0.60$ ($g = 10\\text{ m/s}^2$). If you push sideways with $25\\text{ N}$, what is the static friction force?',
      options: ['$60\\text{ N}$', '$25\\text{ N}$', '$35\\text{ N}$', '$0\\text{ N}$'],
      correctIndex: 1,
      explanation: 'Since $f_{s,\\max} = 0.60(100) = 60\\text{ N}$ exceeds $25\\text{ N}$, the block stays put and $f_s = 25\\text{ N}$.',
    },
    keywords: ['6.5', 'static friction', 'coefficient of static friction', 'impending motion', 'angle of repose'],
  },
  {
    id: 'kinetic-friction',
    chapterId: 'common-forces',
    order: 6,
    sectionNumber: '6.6',
    title: 'Kinetic friction',
    shortDescription:
      'Analyze sliding kinetic friction $f_k = \\mu_k N$ opposing relative velocity between surfaces, noting $\\mu_k < \\mu_s$ and speed independence.',
    conceptIntro:
      'Once an applied force breaks the static grip and a body begins sliding across a rough surface, friction drops slightly to a nearly steady value called kinetic (sliding) friction.',
    physicalInterpretation:
      'During sliding, microscopic junctions continuously shear and reform without settling deeply into each other, which is why the kinetic coefficient $\\mu_k$ is nearly always smaller than $\\mu_s$. Over everyday speeds, kinetic friction $f_k = \\mu_k N$ depends on surface materials and normal pressure rather than apparent contact area or sliding speed, and always points strictly opposite to the object’s relative velocity vector $\\vec{v}_{\\text{rel}}$.',
    mathematicalFormulation: {
      summary:
        'Kinetic friction has a fixed magnitude proportional to normal reaction $N$ and direction opposite relative sliding motion.',
      equations: [
        {
          label: 'Kinetic Friction Magnitude & Direction',
          latex: '\\vec{f}_k = -\\mu_k N\\,\\hat{v}_{\\text{rel}}, \\quad \\mu_k < \\mu_s',
          context: 'Always opposes the instantaneous direction of sliding relative to the surface.',
        },
        {
          label: 'Horizontal Sliding Acceleration',
          latex: 'a = \\frac{F_{\\text{app}} - \\mu_k N}{m}',
          context: 'When $F_{\\text{app}} = 0$ (coasting), deceleration is simply $a = -\\mu_k g$.',
        },
      ],
    },
    visualExplanation: {
      description:
        'A block sliding rightward at velocity $\\vec{v}$ experiences constant leftward kinetic friction $f_k = \\mu_k N$ at the contact interface.',
      diagram: {
        kind: 'forces-kinetic-friction',
        caption: 'Kinetic friction f_k = μ_k N opposing the direction of sliding velocity v.',
      },
    },
    workedExample: {
      title: 'Stopping Distance of a Coasting Puck',
      problem:
        'A hockey puck is launched at $v_0 = 8.0\\text{ m/s}$ across rough concrete where $\\mu_k = 0.40$. Find its deceleration and stopping distance ($g = 9.8\\text{ m/s}^2$).',
      given: ['v_0 = 8.0\\text{ m/s}', '\\mu_k = 0.40', 'v_f = 0'],
      steps: [
        {
          explanation: 'On level ground $N = mg$, so kinetic friction produces deceleration $a = -f_k / m = -\\mu_k g$.',
          math: 'a = -(0.40)(9.8) = -3.92\\text{ m/s}^2',
        },
        {
          explanation: 'Use $v_f^2 = v_0^2 + 2 a \\Delta x$ to solve for stopping distance.',
          math: '\\Delta x = \\frac{-v_0^2}{2a} = \\frac{-(8.0)^2}{2(-3.92)} \\approx 8.16\\text{ m}',
        },
      ],
      answer: 'Deceleration $3.92\\text{ m/s}^2$ opposite motion; stopping distance $8.16\\text{ m}$.',
    },
    simulationId: 'forces-spring-friction',
    checkYourUnderstanding: {
      prompt:
        'A heavy crate slides across a rough floor at constant velocity under a horizontal rope pull of $150\\text{ N}$. If the normal force is $500\\text{ N}$, what is $\\mu_k$?',
      options: ['$0.15$', '$0.30$', '$0.50$', '$3.33$'],
      correctIndex: 1,
      explanation: 'At constant velocity $a = 0$, so $f_k = 150\\text{ N}$ and $\\mu_k = f_k / N = 150 / 500 = 0.30$.',
    },
    keywords: ['6.6', 'kinetic friction', 'sliding friction', 'mu_k', 'stopping distance'],
  },
  {
    id: 'rolling-friction',
    chapterId: 'common-forces',
    order: 7,
    sectionNumber: '6.7',
    title: 'Rolling friction',
    shortDescription:
      'Explain why rolling resistance $f_r = \\mu_r N$ is dramatically smaller than sliding friction via contact deformation and forward normal shift.',
    conceptIntro:
      'Why did the invention of the wheel transform transport? A steel train wheel rolling on a steel rail experiences roughly 100 to 500 times less resistance than a steel block dragged along that same rail, even when carrying identical weight.',
    physicalInterpretation:
      'For a perfectly rigid wheel on a perfectly rigid road rolling without slipping, the contact point is instantaneously at rest and ideal rolling loses zero energy. In reality, both tire and pavement deform slightly under load: material compresses ahead of the axle and rebounds incompletely behind it (hysteresis). That shifts the center of upward normal pressure slightly forward by a tiny offset $d$, producing a retarding torque $N d$ equivalent to an effective rolling resistance force $f_r = \\mu_r N$, where $\\mu_r = d/R$ is typically $0.001$ to $0.02$.',
    mathematicalFormulation: {
      summary:
        'Rolling friction scales with normal reaction $N$ and a tiny dimensionless coefficient $\\mu_r \\approx d/R \\ll \\mu_k$.',
      equations: [
        {
          label: 'Rolling Resistance Law',
          latex: 'f_r = \\mu_r N, \\quad \\mu_r \\approx \\frac{d}{R}',
          context: 'Larger wheel radius $R$ and stiffer materials (smaller $d$) reduce rolling drag.',
        },
        {
          label: 'Coasting Power Loss Against Rolling',
          latex: 'P_{\\text{roll}} = f_r v = \\mu_r N v',
          context: 'Linearly proportional to speed $v$, unlike aerodynamic drag which grows as $v^3$.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Slight tire deformation shifts the normal reaction $N$ forward by distance $d$ ahead of the axle, creating an opposing rolling resistance $f_r = \\mu_r N$.',
      diagram: {
        kind: 'forces-rolling-friction',
        caption: 'Asymmetric normal pressure distribution shifts N forward by d, producing rolling resistance f_r.',
      },
    },
    workedExample: {
      title: 'Comparing Sliding vs. Rolling Resistance on a Car',
      problem:
        'A $1400\\text{ kg}$ car rolls on level asphalt with rolling coefficient $\\mu_r = 0.015$ (whereas locked tires sliding on dry asphalt have $\\mu_k = 0.75$). Compare the horizontal drag forces ($g = 9.8\\text{ m/s}^2$).',
      given: ['m = 1400\\text{ kg}', '\\mu_r = 0.015', '\\mu_k = 0.75'],
      steps: [
        {
          explanation: 'Compute normal load $N = mg$.',
          math: 'N = (1400)(9.8) = 13{,}720\\text{ N}',
        },
        {
          explanation: 'Evaluate both rolling resistance and kinetic sliding friction.',
          math: 'f_r = (0.015)(13{,}720) = 205.8\\text{ N}, \\quad f_k = (0.75)(13{,}720) = 10{,}290\\text{ N}',
        },
      ],
      answer: 'Rolling resistance is only $205.8\\text{ N}$—fifty times smaller than $10{,}290\\text{ N}$ sliding friction.',
    },
    simulationId: 'forces-spring-friction',
    checkYourUnderstanding: {
      prompt:
        'Pumping a bicycle tire to higher pressure noticeably lowers rolling effort on smooth pavement primarily because:',
      options: [
        'It eliminates gravity on the rider',
        'It reduces tire deformation and hysteresis offset $d$, lowering $\\mu_r$',
        'It makes $\\mu_s$ larger than $1$',
        'It reverses the normal force direction',
      ],
      correctIndex: 1,
      explanation: 'Stiffer tires flex less at the contact patch, shrinking the forward offset $d$ and thus lowering $\\mu_r = d/R$.',
    },
    keywords: ['6.7', 'rolling friction', 'rolling resistance', 'hysteresis', 'wheel'],
  },
  {
    id: 'fluid-resistance-and-drag',
    chapterId: 'common-forces',
    order: 8,
    sectionNumber: '6.8',
    title: 'Fluid resistance and drag',
    shortDescription:
      'Introduce velocity-dependent resistive drag forces in liquids and gases, Reynolds number regimes, and physical fluid momentum transfer.',
    conceptIntro:
      'Unlike dry solid friction—which remains nearly constant regardless of speed—a body moving through air, water, or oil experiences fluid resistance (drag) that vanishes at rest and grows stronger the faster it moves.',
    physicalInterpretation:
      'Fluid drag originates from two mechanisms: viscous shear as fluid layers slide along the object’s skin, and inertial pressure difference as the object pushes fluid out of its path and leaves a turbulent wake behind it. The dimensionless Reynolds number $Re = \\rho v L / \\eta$ tells us which dominates: tiny dust motes or oil droplets at low $Re$ feel viscous linear drag ($\\propto v$), whereas falling raindrops, cyclists, and cars at high $Re$ feel inertial quadratic drag ($\\propto v^2$).',
    mathematicalFormulation: {
      summary:
        'Fluid drag acts strictly opposite to velocity $\\vec{v}$ relative to the fluid and scales with fluid properties, object size, and speed.',
      equations: [
        {
          label: 'General Fluid Drag Direction & Reynolds Number',
          latex: '\\vec{F}_d = -f(v)\\,\\hat{v}, \\quad \\mathrm{Re} = \\frac{\\rho v L}{\\eta}',
          context: 'Low $\\mathrm{Re} \\lesssim 1$: viscous linear regime; high $\\mathrm{Re} \\gtrsim 10^3$: turbulent quadratic regime.',
        },
        {
          label: 'Equation of Motion in a Fluid',
          latex: 'm\\frac{dv}{dt} = mg - F_d(v)',
          context: 'Downward gravitational pull competes against speed-dependent upward fluid drag.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Fluid streamlines part around a moving sphere while skin friction and downstream wake pressure produce a net drag vector $\\vec{F}_{\\text{drag}}$ opposing $\\vec{v}$.',
      diagram: {
        kind: 'forces-fluid-drag',
        caption: 'Fluid streamlines around a moving body generating resistive drag opposing velocity v.',
      },
    },
    workedExample: {
      title: 'Choosing Linear vs. Quadratic Drag via Reynolds Number',
      problem:
        'Estimate the Reynolds number $\\mathrm{Re} = \\rho v D / \\eta$ for (a) a $10\\,\\mu\\text{m}$ pollen grain drifting at $0.005\\text{ m/s}$ and (b) a $0.07\\text{ m}$ baseball thrown at $30\\text{ m/s}$ in air ($\\rho = 1.2\\text{ kg/m}^3$, $\\eta = 1.8 \\times 10^{-5}\\text{ Pa}\\cdot\\text{s}$).',
      given: ['\\rho = 1.2\\text{ kg/m}^3', '\\eta = 1.8 \\times 10^{-5}\\text{ Pa}\\cdot\\text{s}'],
      steps: [
        {
          explanation: 'Evaluate $\\mathrm{Re}$ for the microscopic pollen grain.',
          math: '\\mathrm{Re}_{\\text{pollen}} = \\frac{(1.2)(0.005)(1.0\\times 10^{-5})}{1.8\\times 10^{-5}} \\approx 3.3\\times 10^{-3} \\ll 1',
        },
        {
          explanation: 'Evaluate $\\mathrm{Re}$ for the fast baseball.',
          math: '\\mathrm{Re}_{\\text{ball}} = \\frac{(1.2)(30)(0.07)}{1.8\\times 10^{-5}} \\approx 1.4\\times 10^{5} \\gg 1',
        },
      ],
      answer: 'Pollen ($\\mathrm{Re} \\approx 0.003$) obeys linear Stokes drag; the baseball ($\\mathrm{Re} \\approx 1.4\\times 10^5$) obeys quadratic drag.',
    },
    simulationId: 'forces-drag-terminal',
    checkYourUnderstanding: {
      prompt:
        'How does fluid drag differ fundamentally from dry kinetic friction between two solid blocks?',
      options: [
        'Fluid drag points in the direction of velocity',
        'Fluid drag vanishes at $v = 0$ and grows with speed $v$, whereas dry kinetic friction stays nearly constant ($\\mu_k N$)',
        'Fluid drag is always larger than gravity',
        'Fluid drag depends only on object mass',
      ],
      correctIndex: 1,
      explanation: 'At zero speed relative to the fluid there is no drag; as speed rises, $F_d(v)$ increases monotonically.',
    },
    keywords: ['6.8', 'fluid resistance', 'drag', 'Reynolds number', 'viscosity'],
  },
  {
    id: 'linear-drag',
    chapterId: 'common-forces',
    order: 9,
    sectionNumber: '6.9',
    title: 'Linear drag',
    shortDescription:
      'Solve $m\\,dv/dt = mg - bv$ analytically to obtain exponential velocity approach $v(t) = v_t(1 - e^{-t/\\tau})$ and Stokes law $b = 6\\pi\\eta r$.',
    conceptIntro:
      'When a small sphere settles slowly through viscous syrup, oil, or calm air at low Reynolds number, fluid drag is directly proportional to speed: $F_d = bv$. Because the resulting differential equation is linear, it admits an exact exponential solution.',
    physicalInterpretation:
      'Starting from rest ($v_0 = 0$), gravity initially gives full acceleration $g$, so speed increases rapidly. As speed builds, upward drag $bv$ grows proportionally until acceleration shrinks smoothly toward zero. The characteristic time constant $\\tau = m/b$ sets the timescale: after one $\\tau$, the object reaches $1 - e^{-1} \\approx 63.2\\%$ of its terminal speed $v_t = mg/b$.',
    mathematicalFormulation: {
      summary:
        'Separating variables in $m\\,dv/dt = mg - bv$ yields exponential relaxation of speed toward $v_t = mg/b$.',
      equations: [
        {
          label: 'Stokes Law & Linear Drag Force',
          latex: '\\vec{F}_d = -b\\vec{v}, \\quad b = 6\\pi\\eta r\\text{ (sphere)}',
          context: 'Damping coefficient $b$ depends on fluid viscosity $\\eta$ and sphere radius $r$.',
        },
        {
          label: 'Exponential Velocity & Position (from rest)',
          latex: 'v(t) = v_t\\left(1 - e^{-t/\\tau}\\right), \\quad v_t = \\frac{mg}{b}, \\; \\tau = \\frac{m}{b}',
          context: 'Initial slope at $t = 0$ is $v_t / \\tau = g$.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Under linear drag $F_d = bv$, speed rises smoothly from zero along $v_t(1 - e^{-t/\\tau})$, passing $63.2\\%$ of $v_t$ at $t = \\tau = m/b$.',
      diagram: {
        kind: 'forces-linear-drag',
        caption: 'Exponential velocity growth under linear drag with time constant τ = m/b.',
      },
    },
    workedExample: {
      title: 'Steel Bearing Settling in Viscous Glycerin',
      problem:
        'A $0.050\\text{ kg}$ sphere falls from rest into glycerin with linear drag coefficient $b = 0.25\\text{ kg/s}$. Find its time constant $\\tau$, terminal velocity $v_t$, and speed at $t = 0.40\\text{ s}$ ($g = 9.8\\text{ m/s}^2$).',
      given: ['m = 0.050\\text{ kg}', 'b = 0.25\\text{ kg/s}', 't = 0.40\\text{ s}'],
      steps: [
        {
          explanation: 'Compute time constant $\\tau = m/b$ and terminal speed $v_t = mg/b$.',
          math: '\\tau = \\frac{0.050}{0.25} = 0.20\\text{ s}, \\quad v_t = \\frac{(0.050)(9.8)}{0.25} = 1.96\\text{ m/s}',
        },
        {
          explanation: 'Evaluate $v(0.40\\text{ s})$ at $t / \\tau = 2.0$.',
          math: 'v(0.40) = 1.96\\left(1 - e^{-2.0}\\right) = 1.96(0.8647) \\approx 1.69\\text{ m/s}',
        },
      ],
      answer: '$\\tau = 0.20\\text{ s}$, $v_t = 1.96\\text{ m/s}$, and $v(0.40\\text{ s}) \\approx 1.69\\text{ m/s}$.',
    },
    simulationId: 'forces-drag-terminal',
    checkYourUnderstanding: {
      prompt:
        'Under linear drag $F_d = bv$ starting from rest, what fraction of terminal velocity $v_t$ is reached after exactly two time constants ($t = 2\\tau$)?',
      options: ['$50.0\\%$', '$63.2\\%$', '$86.5\\%$', '$95.0\\%$'],
      correctIndex: 2,
      explanation: '$1 - e^{-2} \\approx 1 - 0.1353 = 0.8647$, or $86.5\\%$ of $v_t$.',
    },
    keywords: ['6.9', 'linear drag', 'Stokes law', 'time constant', 'exponential'],
  },
  {
    id: 'quadratic-drag',
    chapterId: 'common-forces',
    order: 10,
    sectionNumber: '6.10',
    title: 'Quadratic drag',
    shortDescription:
      'Analyze high-speed aerodynamic drag $F_d = \\frac{1}{2}\\rho C_d A v^2$ and its hyperbolic tangent velocity evolution $v(t) = v_t\\tanh(t / \\tau_q)$.',
    conceptIntro:
      'Skydivers, raindrops, cars, and sports balls move fast enough that pushing air aside dominates over fluid viscosity. At these high Reynolds numbers, the fluid drag force grows quadratically with speed: doubling speed quadruples air resistance.',
    physicalInterpretation:
      'In a time $\\Delta t$, an object with cross-sectional area $A$ sweeps out fluid volume $A v \\Delta t$ of mass $\\rho A v \\Delta t$ and accelerates it to speed $\\sim v$. Momentum transfer per second therefore scales as $(\\rho A v) \\cdot v = \\rho A v^2$. Integrating $m\\,dv/dt = mg - cv^2$ from rest yields a hyperbolic tangent curve $v(t) = v_t\\tanh(t/\\tau_q)$ that approaches terminal speed even more briskly than an exponential.',
    mathematicalFormulation: {
      summary:
        'Quadratic drag depends on fluid density $\\rho$, drag coefficient $C_d$, frontal area $A$, and speed squared.',
      equations: [
        {
          label: 'Aerodynamic Quadratic Drag Law',
          latex: 'F_d = c v^2 = \\frac{1}{2}\\rho\\,C_d\\,A\\,v^2',
          context: 'Streamlined shapes have lower $C_d$ ($\approx 0.04$–$0.3$); flat plates have $C_d \\approx 1.1$–$1.3$.',
        },
        {
          label: 'Velocity & Distance from Rest',
          latex: 'v(t) = v_t\\tanh\\!\\left(\\frac{t}{\\tau_q}\\right), \\quad v_t = \\sqrt{\\frac{mg}{c}}, \\; \\tau_q = \\frac{v_t}{g}',
          context: 'Position grows as $y(t) = \\frac{v_t^2}{g}\\ln\\cosh(t/\\tau_q)$.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Under quadratic drag $F_d = cv^2$, falling speed follows $v_t\\tanh(t/\\tau_q)$, flattening tightly onto $v_t = \\sqrt{mg/c}$ after roughly $2\\tau_q$–$3\\tau_q$.',
      diagram: {
        kind: 'forces-quadratic-drag',
        caption: 'Velocity curve v(t) = v_t tanh(t/τ_q) for high-Reynolds-number quadratic air drag.',
      },
    },
    workedExample: {
      title: 'Aerodynamic Drag on a Highway Sedan',
      problem:
        'A car with frontal area $A = 2.2\\text{ m}^2$ and drag coefficient $C_d = 0.30$ cruises at $v = 30\\text{ m/s}$ through air ($\\rho = 1.20\\text{ kg/m}^3$). Calculate the aerodynamic drag coefficient $c = \\tfrac{1}{2}\\rho C_d A$ and the drag force $F_d$.',
      given: ['A = 2.2\\text{ m}^2', 'C_d = 0.30', '\\rho = 1.20\\text{ kg/m}^3', 'v = 30\\text{ m/s}'],
      steps: [
        {
          explanation: 'Calculate the lumped quadratic drag factor $c = \\tfrac{1}{2}\\rho C_d A$.',
          math: 'c = 0.5(1.20)(0.30)(2.2) = 0.396\\text{ kg/m}',
        },
        {
          explanation: 'Multiply $c$ by $v^2$ to obtain aerodynamic drag.',
          math: 'F_d = c v^2 = (0.396)(30)^2 = 356.4\\text{ N}',
        },
      ],
      answer: '$c = 0.396\\text{ kg/m}$ and aerodynamic drag $F_d = 356.4\\text{ N}$.',
    },
    simulationId: 'forces-drag-terminal',
    checkYourUnderstanding: {
      prompt:
        'If a cyclist increases speed from $5\\text{ m/s}$ to $10\\text{ m/s}$ in still air, by what factor do the quadratic air drag force and the power needed to overcome it increase?',
      options: [
        'Drag $\\times 2$, Power $\\times 2$',
        'Drag $\\times 4$, Power $\\times 4$',
        'Drag $\\times 4$, Power $\\times 8$',
        'Drag $\\times 2$, Power $\\times 4$',
      ],
      correctIndex: 2,
      explanation: '$F_d \\propto v^2$ quadruples ($2^2 = 4$), and mechanical power $P = F_d v \\propto v^3$ increases eightfold ($2^3 = 8$).',
    },
    keywords: ['6.10', 'quadratic drag', 'aerodynamic drag', 'drag coefficient', 'tanh'],
  },
  {
    id: 'terminal-velocity',
    chapterId: 'common-forces',
    order: 11,
    sectionNumber: '6.11',
    title: 'Terminal velocity',
    shortDescription:
      'Determine terminal velocity $v_t$ when upward fluid drag balances downward weight ($dv/dt = 0$) and analyze mass and area scaling.',
    conceptIntro:
      'Falling raindrops, parachutists, and pebbles do not accelerate indefinitely at $9.8\\text{ m/s}^2$. Once speed grows high enough for upward drag to match downward weight, net force vanishes and the object descends at a steady terminal velocity $v_t$.',
    physicalInterpretation:
      'Setting $a = dv/dt = 0$ in $ma = mg - F_d(v_t)$ gives the universal equilibrium condition $F_d(v_t) = mg$. Notice why opening a parachute drops terminal speed dramatically: expanding area $A$ and drag coefficient $C_d$ lets drag match $mg$ at a much gentler speed. Likewise, two identically shaped spheres of different mass obey $v_t \\propto \\sqrt{m}$, so the denser sphere falls with a higher terminal speed.',
    mathematicalFormulation: {
      summary:
        'Terminal velocity is set directly by force equilibrium $F_d(v_t) = mg$ without solving differential equations.',
      equations: [
        {
          label: 'Terminal Speed (Quadratic Regime)',
          latex: '\\frac{1}{2}\\rho\\,C_d\\,A\\,v_t^2 = mg \\implies v_t = \\sqrt{\\frac{2mg}{\\rho\\,C_d\\,A}}',
          context: 'Governs skydivers, raindrops, hailstones, and sports balls in air.',
        },
        {
          label: 'Terminal Speed (Linear Regime)',
          latex: 'b\\,v_t = mg \\implies v_t = \\frac{mg}{b}',
          context: 'Governs fine mist, bacteria, and spheres in thick viscous oils.',
        },
      ],
    },
    visualExplanation: {
      description:
        'At terminal velocity, the upward fluid drag arrow equals the downward gravitational weight arrow ($F_d = mg$), so acceleration drops to zero.',
      diagram: {
        kind: 'forces-terminal-velocity',
        caption: 'Force balance at terminal velocity: upward drag F_drag = mg produces zero net force.',
      },
    },
    workedExample: {
      title: 'Skydiver Terminal Velocity Before Opening Parachute',
      problem:
        'An $80\\text{ kg}$ skydiver falls belly-to-earth with frontal area $A = 0.70\\text{ m}^2$ and $C_d = 1.0$ in air of density $\\rho = 1.20\\text{ kg/m}^3$. Compute the terminal speed $v_t$ ($g = 9.8\\text{ m/s}^2$).',
      given: ['m = 80\\text{ kg}', 'A = 0.70\\text{ m}^2', 'C_d = 1.0', '\\rho = 1.20\\text{ kg/m}^3'],
      steps: [
        {
          explanation: 'Set quadratic drag equal to weight: $\\tfrac{1}{2}\\rho C_d A v_t^2 = mg$.',
          math: 'v_t = \\sqrt{\\frac{2(80)(9.8)}{(1.20)(1.0)(0.70)}} = \\sqrt{\\frac{1568}{0.84}}',
        },
        {
          explanation: 'Evaluate the square root.',
          math: 'v_t = \\sqrt{1866.7} \\approx 43.2\\text{ m/s}\\text{ (about }155\\text{ km/h)}',
        },
      ],
      answer: '$v_t \\approx 43.2\\text{ m/s}$.',
    },
    simulationId: 'forces-drag-terminal',
    checkYourUnderstanding: {
      prompt:
        'Two spheres of identical size and surface ($C_d$ and $A$ equal) are dropped from a tall tower: one is solid iron ($8\\text{ kg}$) and one is hollow plastic ($2\\text{ kg}$). Assuming quadratic drag, how do their terminal speeds compare?',
      options: [
        'They have the same terminal speed',
        'The iron sphere has twice the terminal speed ($2\\times$)',
        'The iron sphere has four times the terminal speed ($4\\times$)',
        'The plastic sphere falls faster',
      ],
      correctIndex: 1,
      explanation: 'Since $v_t = \\sqrt{2mg / (\\rho C_d A)} \\propto \\sqrt{m}$, quadrupling the mass doubles $v_t$ ($\\sqrt{4} = 2$).',
    },
    keywords: ['6.11', 'terminal velocity', 'force balance', 'skydiver', 'parachute'],
  },
  {
    id: 'inclined-plane-problems',
    chapterId: 'common-forces',
    order: 12,
    sectionNumber: '6.12',
    title: 'Inclined-plane problems',
    shortDescription:
      'Solve ramp mechanics cleanly using tilted x′-y′ coordinates aligned parallel and perpendicular to an incline with static or kinetic friction.',
    conceptIntro:
      'Ramps, roof slopes, and hillside roads are solved cleanly by rotating our coordinate axes so that $+x\'$ runs along the ramp and $+y\'$ points perpendicular to it. That single rotation eliminates acceleration along $y\'$ ($a_{y\'} = 0$).',
    physicalInterpretation:
      'In tilted axes, only gravity $\\vec{W} = m\\vec{g}$ needs resolving: $mg\\cos\\theta$ presses into the ramp (setting $N = mg\\cos\\theta$ when no other perpendicular forces act), while $mg\\sin\\theta$ pulls parallel down the slope. Static friction holds the block stationary whenever the net down-slope driving force stays below $\\mu_s N$; once overcome, kinetic friction $\\mu_k N$ opposes whichever direction the block actually slides.',
    mathematicalFormulation: {
      summary:
        'Aligning axes with the incline decouples perpendicular constraint balance ($N = mg\\cos\\theta$) from parallel dynamics.',
      equations: [
        {
          label: 'Sliding Down a Rough Incline',
          latex: 'N = mg\\cos\\theta, \\quad a_\\parallel = g(\\sin\\theta - \\mu_k\\cos\\theta)',
          context: 'Holds whenever $\\tan\\theta > \\mu_s$ and the block slides down-slope.',
        },
        {
          label: 'Pulling Up a Rough Incline with Force F_app',
          latex: 'm a_{\\text{up}} = F_{\\text{app}} - mg\\sin\\theta - \\mu_k mg\\cos\\theta',
          context: 'Both gravity’s down-slope component and kinetic friction resist upward pulling.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Rotating the free-body diagram onto the ramp angle $\\theta$ aligns normal $N$ along $+y\'$ and friction $f$ along $\\pm x\'$, leaving only $mg$ split into $\\sin\\theta$ and $\\cos\\theta$.',
      diagram: {
        kind: 'forces-inclined-plane',
        caption: 'Rotated incline axes resolving mg into normal balance mg cos θ and slope pull mg sin θ.',
      },
    },
    workedExample: {
      title: 'Block Sliding Down a Rough 37° Ramp',
      problem:
        'A $4.0\\text{ kg}$ crate is released from rest on a $37^\\circ$ ramp ($\\sin 37^\\circ = 0.60$, $\\cos 37^\\circ = 0.80$) with $\\mu_s = 0.50$ and $\\mu_k = 0.30$. Determine whether it slides and find its acceleration ($g = 10\\text{ m/s}^2$).',
      given: ['m = 4.0\\text{ kg}', '\\theta = 37^\\circ', '\\mu_s = 0.50', '\\mu_k = 0.30'],
      steps: [
        {
          explanation: 'Check static threshold: compare $\\tan 37^\\circ = 0.75$ against $\\mu_s = 0.50$.',
          math: '\\tan 37^\\circ = 0.75 > \\mu_s = 0.50 \\implies \\text{crate slides down}',
        },
        {
          explanation: 'Compute down-slope acceleration using kinetic friction.',
          math: 'a_\\parallel = g(\\sin 37^\\circ - \\mu_k\\cos 37^\\circ) = 10(0.60 - 0.30\\times 0.80) = 3.6\\text{ m/s}^2',
        },
      ],
      answer: 'The crate slides down the ramp with acceleration $a = 3.6\\text{ m/s}^2$.',
    },
    simulationId: 'forces-pulley-curved',
    checkYourUnderstanding: {
      prompt:
        'When a block is pushed UP a rough incline and slides upward, in which direction do gravity’s slope component and kinetic friction point?',
      options: [
        'Both point up the incline',
        'Gravity points down-slope; kinetic friction points up-slope',
        'Both point down the incline, opposing the upward motion',
        'Kinetic friction vanishes on inclines',
      ],
      correctIndex: 2,
      explanation: 'Gravity always pulls down-slope, and kinetic friction always opposes the upward sliding velocity—so both act down-slope.',
    },
    keywords: ['6.12', 'inclined plane', 'ramp', 'rotated axes', 'slope friction'],
  },
  {
    id: 'connected-bodies',
    chapterId: 'common-forces',
    order: 13,
    sectionNumber: '6.13',
    title: 'Connected bodies',
    shortDescription:
      'Analyze multi-body systems linked by ropes or contact pushers (including half-Atwood table/ramp setups) using shared acceleration and internal tension.',
    conceptIntro:
      'Real mechanical systems—train cars coupled together, a sled towed by a dog team, or a block on a table pulled by a hanging weight over a pulley—move together as constrained partners.',
    physicalInterpretation:
      'When two bodies $m_1$ and $m_2$ are linked by an inextensible taut rope, they share the same magnitude of acceleration $|a|$ along their respective paths, and the massless string transmits one uniform tension $T$ pulling each body along the string. You can find acceleration quickly using the "system view" (external driving forces minus external drag divided by $m_1 + m_2$), then isolate one body to solve cleanly for the internal tension $T$.',
    mathematicalFormulation: {
      summary:
        'Combine individual body equations to eliminate internal tension $T$, solve for shared acceleration $a$, and back-substitute for $T$.',
      equations: [
        {
          label: 'Half-Atwood System (Block on Rough Table + Hanging Mass)',
          latex: 'a = \\frac{m_2 g - \\mu_k m_1 g}{m_1 + m_2}, \\quad T = m_2(g - a)',
          context: 'Valid when $m_2 g > \\mu_s m_1 g$ so $m_2$ accelerates downward.',
        },
        {
          label: 'Half-Atwood on Rough Incline (θ)',
          latex: 'a = \\frac{m_2 g - m_1 g(\\sin\\theta + \\mu_k\\cos\\theta)}{m_1 + m_2}',
          context: 'Positive $a$ moves $m_1$ up the ramp and $m_2$ downward.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Block $m_1$ on a table (or incline) is pulled by rope tension $T$ over a frictionless pulley to hanging mass $m_2$, enforcing equal speed and acceleration magnitude.',
      diagram: {
        kind: 'forces-connected-bodies',
        caption: 'Half-Atwood connected system sharing acceleration magnitude a and internal rope tension T.',
      },
    },
    workedExample: {
      title: 'Half-Atwood Machine on a Rough Table',
      problem:
        'A $3.0\\text{ kg}$ block on a horizontal table ($\\mu_k = 0.20$) is tied by a light cord over a frictionless pulley to a hanging $2.0\\text{ kg}$ mass. Find the acceleration $a$ and rope tension $T$ ($g = 10\\text{ m/s}^2$).',
      given: ['m_1 = 3.0\\text{ kg}', 'm_2 = 2.0\\text{ kg}', '\\mu_k = 0.20', 'g = 10\\text{ m/s}^2'],
      steps: [
        {
          explanation: 'Write system Newton II along motion direction: hanging weight minus table friction drives $(m_1 + m_2)$.',
          math: 'a = \\frac{m_2 g - \\mu_k m_1 g}{m_1 + m_2} = \\frac{20 - 0.20(30)}{3.0 + 2.0} = \\frac{14}{5.0} = 2.8\\text{ m/s}^2',
        },
        {
          explanation: 'Isolate hanging block $m_2$: $m_2 g - T = m_2 a$.',
          math: 'T = m_2(g - a) = 2.0(10 - 2.8) = 14.4\\text{ N}',
        },
      ],
      answer: '$a = 2.8\\text{ m/s}^2$ and tension $T = 14.4\\text{ N}$.',
    },
    simulationId: 'forces-pulley-curved',
    checkYourUnderstanding: {
      prompt:
        'In a frictionless half-Atwood setup ($m_1$ on a level table, $m_2$ hanging vertically), how does the rope tension $T$ compare to the hanging weight $m_2 g$ while $m_2$ accelerates downward?',
      options: ['$T > m_2 g$', '$T = m_2 g$', '$T < m_2 g$', '$T = 0$'],
      correctIndex: 2,
      explanation: 'Since $m_2$ accelerates downward ($a > 0$), net downward force $m_2 g - T = m_2 a > 0$, so $T < m_2 g$.',
    },
    keywords: ['6.13', 'connected bodies', 'half-Atwood', 'coupled masses', 'tension'],
  },
  {
    id: 'pulley-systems',
    chapterId: 'common-forces',
    order: 14,
    sectionNumber: '6.14',
    title: 'Pulley systems',
    shortDescription:
      'Analyze fixed, movable, and multi-strand block-and-tackle pulleys, mechanical advantage (IMA = n), rope travel kinematics, and efficiency.',
    conceptIntro:
      'A single fixed pulley merely redirects your pull without reducing the effort force needed to lift a heavy engine. Combining fixed and movable pulleys into a block-and-tackle system, however, multiplies your pulling force dramatically.',
    physicalInterpretation:
      'If a continuous frictionless rope runs around movable pulleys so that $n$ vertical rope segments support the movable load block, each segment carries tension $T$. Vertical equilibrium of the load then requires $n T = mg$, meaning you only pull with effort $F_{\\text{in}} = T = mg/n$! By energy conservation, this force reduction trades off directly against distance: you must pull $n$ meters of rope to lift the load $1\\text{ m}$.',
    mathematicalFormulation: {
      summary:
        'Count the $n$ supporting rope segments attached to the movable load pulley to determine Ideal Mechanical Advantage.',
      equations: [
        {
          label: 'Ideal Mechanical Advantage (n Supporting Strands)',
          latex: '\\mathrm{IMA} = n, \\quad F_{\\text{ideal}} = \\frac{mg}{n}, \\quad d_{\\text{pull}} = n\\,h_{\\text{load}}',
          context: 'A single rope under uniform tension $T$ shares load $mg$ equally across $n$ strands.',
        },
        {
          label: 'Actual Effort with Pulley Efficiency η',
          latex: 'F_{\\text{actual}} = \\frac{mg}{n\\,\\eta}, \\quad \\mathrm{AMA} = \\eta\\,\\mathrm{IMA}',
          context: 'Axle friction and pulley inertia raise required effort ($\\eta < 1$).',
        },
      ],
    },
    visualExplanation: {
      description:
        'A movable lower pulley suspended by two vertical tension strands cuts the effort force to $F = mg/2$, doubling the pull distance.',
      diagram: {
        kind: 'forces-pulley-system',
        caption: 'Two-strand fixed-plus-movable pulley system yielding Ideal Mechanical Advantage IMA = 2.',
      },
    },
    workedExample: {
      title: 'Four-Strand Block and Tackle Hoist',
      problem:
        'A mechanic uses a 4-strand pulley system ($\\mathrm{IMA} = 4$) with $80\\%$ efficiency ($\\eta = 0.80$) to lift a $200\\text{ kg}$ engine block slowly by $0.50\\text{ m}$. Find the pulling force required and the length of rope pulled ($g = 9.8\\text{ m/s}^2$).',
      given: ['m = 200\\text{ kg}', 'n = 4', '\\eta = 0.80', 'h = 0.50\\text{ m}'],
      steps: [
        {
          explanation: 'Compute load weight $mg$ and ideal effort $mg / n$.',
          math: 'mg = (200)(9.8) = 1960\\text{ N}, \\quad F_{\\text{ideal}} = \\frac{1960}{4} = 490\\text{ N}',
        },
        {
          explanation: 'Divide by efficiency $\\eta = 0.80$ and multiply lift height by $n = 4$.',
          math: 'F_{\\text{actual}} = \\frac{490}{0.80} = 612.5\\text{ N}, \\quad d_{\\text{pull}} = 4(0.50\\text{ m}) = 2.0\\text{ m}',
        },
      ],
      answer: 'Pull force $F = 612.5\\text{ N}$ through $2.0\\text{ m}$ of rope.',
    },
    simulationId: 'forces-pulley-curved',
    checkYourUnderstanding: {
      prompt:
        'In an ideal 3-strand block-and-tackle pulley lifting a $600\\text{ N}$ crate, how much rope must you pull to raise the crate by $1.2\\text{ m}$?',
      options: ['$0.4\\text{ m}$', '$1.2\\text{ m}$', '$2.4\\text{ m}$', '$3.6\\text{ m}$'],
      correctIndex: 3,
      explanation: 'Force is reduced by $3\\times$ ($200\\text{ N}$), so rope travel multiplies by $3\\times$: $d = 3(1.2\\text{ m}) = 3.6\\text{ m}$.',
    },
    keywords: ['6.14', 'pulley system', 'mechanical advantage', 'block and tackle', 'IMA', 'efficiency'],
  },
  {
    id: 'atwood-machine',
    chapterId: 'common-forces',
    order: 15,
    sectionNumber: '6.15',
    title: 'Atwood machine',
    shortDescription:
      'Derive exact acceleration a = (m₂ − m₁)g / (m₁ + m₂) and tension T = 2m₁m₂g / (m₁ + m₂) for two hanging masses over an ideal pulley.',
    conceptIntro:
      'Invented by George Atwood in 1784 to slow down free fall so students could time acceleration accurately with pendulum clocks, the Atwood machine pairs two unequal masses $m_1$ and $m_2$ across an overhead pulley.',
    physicalInterpretation:
      'Because $m_1$ rises whenever $m_2$ falls, their weights oppose each other: the net gravitational drive is only $(m_2 - m_1)g$, while the total inertia that must accelerate is $(m_1 + m_2)$. When $m_1$ and $m_2$ are close in mass, acceleration becomes a small, easily measured fraction of $g$. Notably, tension $T$ always sits strictly between the smaller weight $m_1 g$ and the larger weight $m_2 g$—specifically, their harmonic mean!',
    mathematicalFormulation: {
      summary:
        'Solving $T - m_1 g = m_1 a$ and $m_2 g - T = m_2 a$ simultaneously yields both $a$ and $T$ in closed form.',
      equations: [
        {
          label: 'Atwood Acceleration',
          latex: 'a = \\frac{m_2 - m_1}{m_1 + m_2}\\,g',
          context: 'Reduces to $a = 0$ when $m_1 = m_2$ and $a \\to g$ when $m_2 \\gg m_1$.',
        },
        {
          label: 'Atwood Rope Tension',
          latex: 'T = \\frac{2 m_1 m_2}{m_1 + m_2}\\,g',
          context: 'Always satisfies $m_1 g < T < m_2 g$ whenever $m_1 < m_2$.',
        },
      ],
    },
    visualExplanation: {
      description:
        'With $m_2 > m_1$, the heavier mass accelerates downward at $a$ while $m_1$ rises at the exact same rate under shared tension $T$.',
      diagram: {
        kind: 'forces-atwood-machine',
        caption: 'Ideal Atwood machine showing equal acceleration magnitude a and uniform tension T.',
      },
    },
    workedExample: {
      title: 'Classic Atwood Pair (4.0 kg and 6.0 kg)',
      problem:
        'Two masses $m_1 = 4.0\\text{ kg}$ and $m_2 = 6.0\\text{ kg}$ hang from a light cord over an ideal frictionless pulley. Find the acceleration magnitude $a$ and rope tension $T$ ($g = 9.8\\text{ m/s}^2$).',
      given: ['m_1 = 4.0\\text{ kg}', 'm_2 = 6.0\\text{ kg}', 'g = 9.8\\text{ m/s}^2'],
      steps: [
        {
          explanation: 'Compute Atwood acceleration $a = \\frac{m_2 - m_1}{m_1 + m_2} g$.',
          math: 'a = \\frac{6.0 - 4.0}{6.0 + 4.0}(9.8) = 0.20(9.8) = 1.96\\text{ m/s}^2',
        },
        {
          explanation: 'Compute rope tension $T = \\frac{2 m_1 m_2}{m_1 + m_2} g$.',
          math: 'T = \\frac{2(4.0)(6.0)}{10.0}(9.8) = 4.8(9.8) = 47.04\\text{ N}',
        },
      ],
      answer: '$a = 1.96\\text{ m/s}^2$ ($m_2$ down, $m_1$ up) and $T = 47.0\\text{ N}$.',
    },
    simulationId: 'forces-pulley-curved',
    checkYourUnderstanding: {
      prompt:
        'In an Atwood machine with $m_1 = 3\\text{ kg}$ and $m_2 = 5\\text{ kg}$ ($g = 10\\text{ m/s}^2$), what is the tension $T$ in the rope?',
      options: ['$15.0\\text{ N}$', '$37.5\\text{ N}$', '$40.0\\text{ N}$', '$50.0\\text{ N}$'],
      correctIndex: 1,
      explanation: '$T = \\frac{2 m_1 m_2}{m_1 + m_2}g = \\frac{2(3)(5)}{8}(10) = 37.5\\text{ N}$, sitting between $30\\text{ N}$ and $50\\text{ N}$.',
    },
    keywords: ['6.15', 'Atwood machine', 'pulley', 'tension', 'harmonic mean'],
  },
  {
    id: 'motion-on-curved-surfaces',
    chapterId: 'common-forces',
    order: 16,
    sectionNumber: '6.16',
    title: 'Motion on curved surfaces',
    shortDescription:
      'Apply radial Newton II ($\\Sigma F_r = mv^2/R$) to vehicles cresting hills, dipping through valleys, looping vertical tracks, and rounding banked curves.',
    conceptIntro:
      'When a car speeds over a rounded hill crest, plunges through a dip, or banks around a highway curve, its velocity changes direction continuously. That centripetal acceleration $v^2 / R$ forces the surface normal reaction $N$ to depart sharply from $mg$.',
    physicalInterpretation:
      'At the crest of a hill of radius $R$, gravity pulls inward while normal force pushes outward: $mg - N = mv^2/R$, so $N = m(g - v^2/R)$. Going faster reduces apparent weight until $v = \\sqrt{gR}$, where $N = 0$ and the car loses road contact! Conversely, in a valley dip both track curvature and gravity point oppositely, forcing $N = m(g + v^2/R)$—you feel heavier. On a frictionless banked curve of angle $\\theta$, tilting $N$ provides radial centripetal force $N\\sin\\theta = mv^2/R$ at the ideal speed $v = \\sqrt{gR\\tan\\theta}$.',
    mathematicalFormulation: {
      summary:
        'Write $\\sum F_{\\text{inward}} = mv^2 / R$ along the local radius of curvature $R$ at each point on the path.',
      equations: [
        {
          label: 'Hill Crest vs. Valley Dip',
          latex: 'N_{\\text{crest}} = m\\left(g - \\frac{v^2}{R}\\right), \\quad N_{\\text{dip}} = m\\left(g + \\frac{v^2}{R}\\right)',
          context: 'Crest liftoff occurs when $v \\ge \\sqrt{gR}$; loop-the-loop minimum top speed is also $\\sqrt{gR}$.',
        },
        {
          label: 'Ideal Frictionless Banked Turn',
          latex: 'N\\cos\\theta = mg, \\; N\\sin\\theta = \\frac{mv^2}{R} \\implies v_{\\text{ideal}} = \\sqrt{gR\\tan\\theta}',
          context: 'Zero tire friction is needed along the slope at speed $v_{\\text{ideal}}$.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Over a convex hill crest, normal support $N$ shrinks below $mg$ to leave downward net force $mv^2/R$; in a concave valley dip, $N$ exceeds $mg$ to curve the path upward.',
      diagram: {
        kind: 'forces-curved-surfaces',
        caption: 'Normal reaction N at a hill crest (unloaded) vs. a valley dip (compressed).',
      },
    },
    workedExample: {
      title: 'Maximum Speed Over a Rounded Bridge Crest',
      problem:
        'A $1200\\text{ kg}$ car drives over a circular hill crest of radius $R = 45\\text{ m}$. Find (a) the normal force at $v = 15\\text{ m/s}$ and (b) the critical speed at which the tires lose contact ($g = 9.8\\text{ m/s}^2$).',
      given: ['m = 1200\\text{ kg}', 'R = 45\\text{ m}', 'v = 15\\text{ m/s}'],
      steps: [
        {
          explanation: 'Evaluate $N = m(g - v^2 / R)$ at $v = 15\\text{ m/s}$.',
          math: 'N = 1200\\left(9.8 - \\frac{15^2}{45}\\right) = 1200(9.8 - 5.0) = 5760\\text{ N}',
        },
        {
          explanation: 'Set $N = 0$ to find critical liftoff speed $v_{\\max} = \\sqrt{gR}$.',
          math: 'v_{\\max} = \\sqrt{(9.8)(45)} = \\sqrt{441} = 21.0\\text{ m/s}',
        },
      ],
      answer: '$N = 5760\\text{ N}$ at $15\\text{ m/s}$; tires lift off above $v_{\\max} = 21.0\\text{ m/s}$.',
    },
    simulationId: 'forces-pulley-curved',
    checkYourUnderstanding: {
      prompt:
        'A roller-coaster car passes upside-down through the top of a vertical circular loop of radius $R = 10\\text{ m}$ ($g = 9.8\\text{ m/s}^2$). What minimum speed must it maintain so it never loses contact with the rails?',
      options: ['$3.1\\text{ m/s}$', '$7.0\\text{ m/s}$', '$9.9\\text{ m/s}$', '$14.0\\text{ m/s}$'],
      correctIndex: 2,
      explanation: 'At the threshold $N = 0$, gravity alone supplies $mv^2/R = mg \\implies v_{\\min} = \\sqrt{gR} = \\sqrt{98} \\approx 9.9\\text{ m/s}$.',
    },
    keywords: ['6.16', 'curved surfaces', 'hill crest', 'valley dip', 'banked curve', 'loop the loop'],
  },
  {
    id: 'contact-forces-and-constraint-forces',
    chapterId: 'common-forces',
    order: 17,
    sectionNumber: '6.17',
    title: 'Contact forces and constraint forces',
    shortDescription:
      'Unify total surface contact reaction R = N + f and contrast geometric constraint forces against explicit force laws.',
    conceptIntro:
      'Throughout mechanics we draw normal reaction $\\vec{N}$ and friction $\\vec{f}$ as separate arrows for convenience. Physically, however, both are perpendicular and parallel components of one single electromagnetic contact force $\\vec{R}$ exerted by the supporting surface.',
    physicalInterpretation:
      'Unlike explicit force laws such as gravity ($Gm_1 m_2 / r^2$) or springs ($-k\\Delta x$), constraint forces—normal support $\\vec{N}$, inextensible string tension $\\vec{T}$, and static friction $\\vec{f}_s$—have no standalone formula in terms of position or velocity alone. Instead, they take whatever magnitude is geometrically required to enforce constraints: $y \\ge 0$ (no penetration), $L = \\text{const}$ (taut cord), or $v_{\\text{rel}} = 0$ (no slip), up to material failure limits.',
    mathematicalFormulation: {
      summary:
        'Total surface contact reaction $\\vec{R} = \\vec{N} + \\vec{f}$ tilts within the friction cone $\\tan\\phi \\le \\mu_s$ whenever static equilibrium holds.',
      equations: [
        {
          label: 'Total Contact Force Decomposition',
          latex: '\\vec{R} = \\vec{N} + \\vec{f}, \\quad R = \\sqrt{N^2 + f^2}',
          context: 'Normal $\\vec{N}$ prevents interpenetration; friction $\\vec{f}$ resists tangential sliding.',
        },
        {
          label: 'Friction Cone Constraint Condition',
          latex: '\\tan\\phi = \\frac{f}{N} \\le \\mu_s',
          context: 'Surface reaction $\\vec{R}$ cannot tilt farther than angle $\\phi_{\\max} = \\arctan\\mu_s$ from the normal.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Total contact force $\\vec{R}$ splits orthogonally into perpendicular constraint support $\\vec{N}$ and tangential surface friction $\\vec{f}$.',
      diagram: {
        kind: 'forces-contact-constraints',
        caption: 'Total surface reaction R decomposed into normal constraint N and tangential friction f.',
      },
    },
    workedExample: {
      title: 'Magnitude and Angle of the Total Contact Reaction',
      problem:
        'A $10\\text{ kg}$ crate slides across a rough level floor ($g = 9.8\\text{ m/s}^2$) with kinetic friction coefficient $\\mu_k = 0.40$. Find the magnitude $R$ of the single total contact force exerted by the floor and its tilt angle $\\phi$ from the vertical normal.',
      given: ['m = 10\\text{ kg}', '\\mu_k = 0.40', 'g = 9.8\\text{ m/s}^2'],
      steps: [
        {
          explanation: 'Compute perpendicular normal $N$ and parallel kinetic friction $f_k$.',
          math: 'N = mg = 98\\text{ N}, \\quad f_k = \\mu_k N = 0.40(98) = 39.2\\text{ N}',
        },
        {
          explanation: 'Combine orthogonally into total contact reaction $R = \\sqrt{N^2 + f_k^2}$ and tilt angle $\\phi$.',
          math: 'R = \\sqrt{98^2 + 39.2^2} = 98\\sqrt{1 + 0.40^2} \\approx 105.5\\text{ N}, \\quad \\phi = \\arctan(0.40) \\approx 21.8^\\circ',
        },
      ],
      answer: 'Total contact force $R = 105.5\\text{ N}$ tilted $21.8^\\circ$ backward from the upward normal.',
    },
    simulationId: 'forces-gravity-tension',
    checkYourUnderstanding: {
      prompt:
        'Why do we call normal force $\\vec{N}$ and ideal rope tension $\\vec{T}$ "constraint forces"?',
      options: [
        'Because they are always zero during motion',
        'Because their magnitudes are not fixed formulas; they adjust dynamically to satisfy geometric restrictions like staying on a surface or keeping rope length constant',
        'Because they only exist in outer space',
        'Because they violate Newton’s Third Law',
      ],
      correctIndex: 1,
      explanation: 'Constraint forces enforce physical restrictions (no surface penetration, fixed cord length) and are solved directly from Newton’s Second Law.',
    },
    keywords: ['6.17', 'contact forces', 'constraint forces', 'friction cone', 'total reaction'],
  },
];
