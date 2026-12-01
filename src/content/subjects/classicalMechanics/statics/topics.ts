import type { TopicItem } from '../../../../types/physics';

export const STATICS_TOPICS: TopicItem[] = [
  {
    id: 'conditions-of-equilibrium',
    chapterId: 'statics',
    order: 1,
    sectionNumber: '13.1',
    title: 'Conditions of equilibrium',
    shortDescription:
      'Dual necessary and sufficient vector laws requiring both zero net force and zero net torque about every point in space.',
    conceptIntro:
      'A rigid body or particle remains in static equilibrium—completely at rest with zero linear acceleration and zero angular acceleration—only when two independent mechanical conditions are satisfied simultaneously. First, the vector sum of all external forces must vanish so the center of mass does not accelerate. Second, the vector sum of all external torques about a reference axis must vanish so the body does not begin to spin.',
    physicalInterpretation:
      'Imagine holding a horizontal steel bar at its ends: even if forces balance vectorially so $\\sum \\vec{F} = \\vec{0}$ (such as a $+50\\text{ N}$ upward pull on the left and $-50\\text{ N}$ downward push on the right), the bar still twists violently into rotation! True static equilibrium locks down both translation and rotation at once.',
    mathematicalFormulation: {
      summary:
        'In 3D space, complete mechanical equilibrium provides six independent scalar equations; in planar 2D problems, it provides three.',
      equations: [
        {
          label: 'General 3D Equilibrium Conditions',
          latex: '\\begin{aligned} \\sum \\vec{F}_{\\text{ext}} &= \\vec{0} \\\\ \\sum \\vec{\\tau}_{\\text{ext},O} &= \\vec{0} \\end{aligned}',
          context: 'Six scalar equations in 3D: Fx=0, Fy=0, Fz=0 and τx=0, τy=0, τz=0.',
        },
        {
          label: 'Planar 2D Equilibrium Equations',
          latex: '\\begin{aligned} \\sum F_x &= 0, \\quad \\sum F_y = 0 \\\\ \\sum \\tau_z(O) &= 0 \\end{aligned}',
          context: 'Three independent equations allow solving up to three unknown support reactions.',
        },
      ],
    },
    visualExplanation: {
      description:
        'A rigid beam requires both balanced vertical/horizontal forces (ΣF = 0) and balanced turning moments about any pivot O (Στ = 0) to remain motionless.',
      diagram: {
        kind: 'statics-conditions',
        caption: 'Simultaneous force balance (ΣF = 0) and torque balance (Στ = 0) on a rigid beam',
      },
    },
    workedExample: {
      title: 'Checking Static Determinacy on a Footbridge',
      problem:
        'A uniform $1200\\text{ N}$ footbridge of length $L = 6.0\\text{ m}$ rests on a left pin support ($A_x, A_y$) and a right frictionless roller ($B_y$). A hiker weighing $600\\text{ N}$ stands $2.0\\text{ m}$ from the left pin. Verify all three equilibrium reactions.',
      given: ['W_{\\text{bridge}} = 1200\\text{ N}', 'W_{\\text{hiker}} = 600\\text{ N}', 'L = 6.0\\text{ m}'],
      steps: [
        {
          explanation: 'Enforce horizontal force balance $\\sum F_x = 0$:',
          math: 'A_x = 0\\text{ N}',
        },
        {
          explanation: 'Sum torques about left pin $A$ ($\\sum \\tau_A = 0$) to isolate $B_y$:',
          math: '\\begin{aligned} B_y(6.0) - 1200(3.0) - 600(2.0) &= 0 \\\\ B_y &= \\frac{4800}{6.0} = 800\\text{ N} \\end{aligned}',
        },
        {
          explanation: 'Enforce vertical equilibrium $\\sum F_y = 0$ to find $A_y$:',
          math: 'A_y = 1200 + 600 - 800 = 1000\\text{ N}',
        },
      ],
      answer: '$A_x = 0\\text{ N}$, $A_y = 1000\\text{ N}$, and $B_y = 800\\text{ N}$.',
    },
    simulationId: 'statics-concurrent-couples',
    checkYourUnderstanding: {
      prompt: 'At most how many independent scalar equilibrium equations exist for a general rigid body in a single 2D plane?',
      options: ['Two', 'Three', 'Four', 'Six'],
      correctIndex: 1,
      explanation: 'A planar rigid body has three equations: $\\sum F_x = 0$, $\\sum F_y = 0$, and $\\sum \\tau_z = 0$.',
    },
    keywords: ['conditions of equilibrium', 'static equilibrium', 'determinate', '13.1'],
  },
  {
    id: 'translational-equilibrium',
    chapterId: 'statics',
    order: 2,
    sectionNumber: '13.2',
    title: 'Translational equilibrium',
    shortDescription:
      'Zero center-of-mass acceleration requiring closed vector force polygons across orthogonal coordinate axes.',
    conceptIntro:
      'Translational equilibrium means the linear momentum $\\vec{P}$ of a body remains constant ($\\sum \\vec{F}_{\\text{ext}} = d\\vec{P}/dt = \\vec{0}$). When the body starts at rest, it stays stationary in its inertial frame; more generally, steady constant-velocity motion also satisfies translational equilibrium (dynamic equilibrium). Resolving every force vector onto perpendicular coordinate axes turns one vector sum into independent scalar equations along $x$, $y$, and $z$.',
    physicalInterpretation:
      'Geometrically, $\\sum \\vec{F}_i = \\vec{0}$ means that if you draw every external force vector head-to-tail in sequence, the final arrowhead lands cleanly back on the starting tail, forming a closed polygon. Any gap between the last tip and first tail equals the unbalanced net force accelerating the center of mass.',
    mathematicalFormulation: {
      summary:
        'Orthogonal projection converts the vector condition $\\sum \\vec{F} = \\vec{0}$ into component balances along chosen axes.',
      equations: [
        {
          label: 'Component Translational Balance',
          latex: '\\begin{aligned} \\sum F_x &= \\sum F_i\\cos\\theta_i = 0 \\\\ \\sum F_y &= \\sum F_i\\sin\\theta_i = 0 \\end{aligned}',
          context: 'Applies in any rotated orthogonal coordinate system—align axes with inclines or cables to simplify.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Resolving angled forces into x and y components ensures leftward pulls match rightward pulls and upward lifts match downward weights.',
      diagram: {
        kind: 'statics-translational',
        caption: 'Closed vector polygon and balanced x/y projections for translational equilibrium',
      },
    },
    workedExample: {
      title: 'Two-Cable Traffic Signal Suspension',
      problem:
        'A $20\\text{ kg}$ traffic signal ($W = 196.2\\text{ N}$) hangs from two cables making $\\alpha = 37^\\circ$ (left) and $\\beta = 53^\\circ$ (right) above the horizontal. Find tensions $T_1$ and $T_2$.',
      given: ['W = 196.2\\text{ N}', '\\alpha = 37^\\circ', '\\beta = 53^\\circ'],
      steps: [
        {
          explanation: 'Write horizontal balance $\\sum F_x = 0$:',
          math: '-T_1\\cos 37^\\circ + T_2\\cos 53^\\circ = 0 \\implies T_1(0.80) = T_2(0.60)',
        },
        {
          explanation: 'Write vertical balance $\\sum F_y = 0$:',
          math: 'T_1\\sin 37^\\circ + T_2\\sin 53^\\circ = 196.2',
        },
        {
          explanation: 'Substitute $T_1 = 0.75\\,T_2$ into vertical balance (note $37^\\circ + 53^\\circ = 90^\\circ$):',
          math: '\\begin{aligned} T_2 &= W\\sin 53^\\circ \\approx 157.0\\text{ N} \\\\ T_1 &= W\\sin 37^\\circ \\approx 117.7\\text{ N} \\end{aligned}',
        },
      ],
      answer: '$T_1 \\approx 117.7\\text{ N}$ (shallower cable) and $T_2 \\approx 157.0\\text{ N}$ (steeper cable).',
    },
    simulationId: 'statics-concurrent-couples',
    checkYourUnderstanding: {
      prompt: 'If a cargo crate is pulled at strictly constant velocity across a flat warehouse floor, is it in translational equilibrium?',
      options: [
        'No, because velocity is nonzero',
        'Yes, because constant velocity means acceleration is zero and ΣF = 0',
        'Only if friction is zero',
        'Only if tension exceeds weight',
      ],
      correctIndex: 1,
      explanation: 'Translational equilibrium requires $\\vec{a}_{\\text{CM}} = \\vec{0}$, which holds for both rest and uniform straight-line motion.',
    },
    keywords: ['translational equilibrium', 'force polygon', 'components', '13.2'],
  },
  {
    id: 'rotational-equilibrium',
    chapterId: 'statics',
    order: 3,
    sectionNumber: '13.3',
    title: 'Rotational equilibrium',
    shortDescription:
      'Zero net external torque about any chosen reference axis, plus the pivot-choice independence theorem when ΣF = 0.',
    conceptIntro:
      'Rotational equilibrium requires that the net external torque $\\sum \\vec{\\tau}_O = \\sum \\vec{r}_i \\times \\vec{F}_i$ vanishes about a reference point $O$. Crucially, if translational equilibrium ($\\sum \\vec{F} = \\vec{0}$) already holds and net torque vanishes about one single pivot $O$, then the net torque automatically vanishes about every other point $O\'$ in space!',
    physicalInterpretation:
      'Choosing your pivot $O$ strategically is the single fastest superpower in statics. Because any force whose line of action passes straight through $O$ has zero moment arm ($r_\\perp = 0$), placing $O$ right on top of a pin joint or messy unknown force erases those unknowns from the torque equation immediately.',
    mathematicalFormulation: {
      summary:
        'Shifting the torque origin from $O$ to $O\'$ adds $-\\vec{r}_{O\'} \\times \\sum \\vec{F}$, which disappears whenever forces sum to zero.',
      equations: [
        {
          label: 'Pivot Shift Theorem',
          latex: '\\begin{aligned} \\sum \\vec{\\tau}_{O\'} &= \\sum \\vec{\\tau}_O - \\vec{r}_{O\'} \\times \\sum \\vec{F} \\\\ \\sum \\vec{F} = \\vec{0} &\\implies \\sum \\vec{\\tau}_{O\'} = \\sum \\vec{\\tau}_O \\end{aligned}',
          context: 'When net force is zero, you are free to place pivot O anywhere without changing the equilibrium answer.',
        },
        {
          label: 'Signed Planar Torque Sum',
          latex: '\\sum \\tau_z = \\sum (x_i F_{iy} - y_i F_{ix}) = 0',
          context: 'Counterclockwise moments take positive (+) sign; clockwise moments take negative (−) sign.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Choosing the reference pivot right at an unknown support pin eliminates its reaction forces from the moment balance, exposing the remaining tension directly.',
      diagram: {
        kind: 'statics-rotational',
        caption: 'Strategic pivot placement at hinge O eliminates R_x and R_y from Στ_O = 0',
      },
    },
    workedExample: {
      title: 'Cantilever Sign Supported by a Tie Cable',
      problem:
        'A uniform $2.0\\text{ m}$ horizontal boom of weight $W_b = 150\\text{ N}$ is hinged to a wall at $O$ and carries a $300\\text{ N}$ shop sign at its tip ($x = 2.0\\text{ m}$). A guy wire attaches at $x = 1.5\\text{ m}$ angled $30^\\circ$ above the boom. Find cable tension $T$.',
      given: ['W_b = 150\\text{ N}', 'W_s = 300\\text{ N}', 'L = 2.0\\text{ m}', 'x_T = 1.5\\text{ m}'],
      steps: [
        {
          explanation: 'Place the pivot directly at hinge $O$ so unknown wall reactions $O_x, O_y$ produce zero torque:',
          math: '\\sum \\tau_O = (T\\sin 30^\\circ)(1.5) - 150(1.0) - 300(2.0) = 0',
        },
        {
          explanation: 'Solve cleanly for wire tension $T$:',
          math: '0.75\\,T = 150 + 600 = 750 \\implies T = 1000\\text{ N}',
        },
      ],
      answer: 'Wire tension $T = 1000\\text{ N}$.',
    },
    simulationId: 'statics-concurrent-couples',
    checkYourUnderstanding: {
      prompt: 'If a beam satisfies ΣF = 0 and Στ_A = 0 about its left end A, what is the net torque Στ_B about its right end B?',
      options: [
        'Equal to the beam’s weight times L',
        'Strictly zero as well',
        'Opposite in sign to the force at A',
        'Cannot be determined without knowing L',
      ],
      correctIndex: 1,
      explanation: 'By the pivot-shift theorem, when $\\sum \\vec{F} = \\vec{0}$, $\\sum \\vec{\\tau}_{O\'} = \\sum \\vec{\\tau}_O = \\vec{0}$ for every point in space.',
    },
    keywords: ['rotational equilibrium', 'pivot', 'moment balance', '13.3'],
  },
  {
    id: 'concurrent-forces-equilibrium',
    chapterId: 'statics',
    order: 4,
    sectionNumber: '13.4',
    title: 'Equilibrium of concurrent forces',
    shortDescription:
      'Systems whose lines of action intersect at a single common point, governed by closed force triangles and Lami’s theorem.',
    conceptIntro:
      'A force system is concurrent when the lines of action of all acting forces pass through one common intersection point $P$. Because every force passes directly through $P$, the net torque about $P$ is automatically zero! Consequently, equilibrium of concurrent forces reduces completely to $\\sum \\vec{F} = \\vec{0}$—the exact condition for particle statics.',
    physicalInterpretation:
      'When exactly three coplanar, non-parallel forces keep a knot or ring in equilibrium, they must be concurrent and form a closed triangle. By the Law of Sines on that force triangle, each force’s magnitude is directly proportional to the sine of the angle between the other two forces—a shortcut known as Lami’s theorem.',
    mathematicalFormulation: {
      summary:
        'Three-force concurrent equilibrium obeys both orthogonal axis projections and Lami’s sine proportionality.',
      equations: [
        {
          label: "Lami's Theorem (3 Coplanar Concurrent Forces)",
          latex: '\\frac{F_1}{\\sin\\alpha} = \\frac{F_2}{\\sin\\beta} = \\frac{F_3}{\\sin\\gamma}',
          context: 'Each angle α, β, γ lies strictly opposite the corresponding force inside the full 360° circle around P.',
        },
        {
          label: 'Concurrent Torque Identity',
          latex: '\\vec{\\tau}_P = \\sum (\\vec{r}_P - \\vec{r}_P) \\times \\vec{F}_i = \\vec{0}',
          context: 'Automatic zero moment about the concurrency point P.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Three coplanar tensions meeting at a suspension knot map one-to-one onto a closed triangle whose interior angles match Lami’s theorem.',
      diagram: {
        kind: 'statics-concurrent',
        caption: 'Three concurrent forces at knot P closing into a force triangle (Lami’s theorem)',
      },
    },
    workedExample: {
      title: 'Lami’s Theorem on an Asymmetric Rigging Knot',
      problem:
        'A $500\\text{ N}$ crate hangs vertically ($F_3 = 500\\text{ N}$) from a ring tied to two ropes: rope 1 pulls left-upward at $120^\\circ$ from the vertical weight, and rope 2 pulls right-upward at $150^\\circ$ from the vertical weight (so the angle between ropes 1 and 2 is $90^\\circ$). Find $T_1$ and $T_2$.',
      given: ['W = 500\\text{ N}', '\\gamma = 90^\\circ', '\\alpha = 150^\\circ', '\\beta = 120^\\circ'],
      steps: [
        {
          explanation: 'Apply Lami’s theorem relating each tension to the sine of the opposite angle:',
          math: '\\frac{T_1}{\\sin 150^\\circ} = \\frac{T_2}{\\sin 120^\\circ} = \\frac{500}{\\sin 90^\\circ}',
        },
        {
          explanation: 'Compute both tensions directly from $\\sin 90^\\circ = 1$:',
          math: '\\begin{aligned} T_1 &= 500\\sin 150^\\circ = 250\\text{ N} \\\\ T_2 &= 500\\sin 120^\\circ \\approx 433\\text{ N} \\end{aligned}',
        },
      ],
      answer: '$T_1 = 250\\text{ N}$ and $T_2 \\approx 433\\text{ N}$.',
    },
    simulationId: 'statics-concurrent-couples',
    checkYourUnderstanding: {
      prompt: 'If three non-parallel coplanar forces hold a rigid plate in static equilibrium, what MUST be true about their lines of action?',
      options: [
        'They must be parallel to each other',
        'They must intersect at a single common concurrency point',
        'Their magnitudes must all be equal',
        'At least one must equal zero',
      ],
      correctIndex: 1,
      explanation: 'If two forces intersect at $P$, the third force must also pass through $P$ so that $\\sum \\tau_P = 0$.',
    },
    keywords: ['concurrent forces', 'Lami theorem', 'force triangle', '13.4'],
  },
  {
    id: 'nonconcurrent-forces-equilibrium',
    chapterId: 'statics',
    order: 5,
    sectionNumber: '13.5',
    title: 'Equilibrium of nonconcurrent forces',
    shortDescription:
      'Extended rigid-body systems whose lines of action do not share one intersection, plus equivalent force-couple reduction.',
    conceptIntro:
      'Most real engineering structures—bridges, cranes, shelves, ladders, and trusses—are subjected to nonconcurrent forces whose lines of action miss one another across the body. Because these forces do not meet at a point, $\\sum \\vec{F} = \\vec{0}$ alone is insufficient: forces offset laterally generate turning moments that must cancel via $\\sum \\vec{\\tau}_O = \\vec{0}$.',
    physicalInterpretation:
      'Any complicated collection of nonconcurrent forces acting on a rigid body can always be reduced at an arbitrary reference point $O$ to a single resultant force $\\vec{R} = \\sum \\vec{F}_i$ acting at $O$ paired with a single resultant couple moment $\\vec{M}_O = \\sum \\vec{r}_i \\times \\vec{F}_i$. Equilibrium simply demands that both $\\vec{R} = \\vec{0}$ and $\\vec{M}_O = \\vec{0}$.',
    mathematicalFormulation: {
      summary:
        'Force-couple reduction summarizes arbitrary nonconcurrent loads into a single net force plus net moment about $O$.',
      equations: [
        {
          label: 'Equivalent Force–Couple Reduction',
          latex: '\\begin{aligned} \\vec{R} &= \\sum \\vec{F}_i \\\\ \\vec{M}_O &= \\sum (\\vec{r}_i - \\vec{r}_O)\\times \\vec{F}_i \\end{aligned}',
          context: 'Static equilibrium holds iff both R = 0 and M_O = 0 simultaneously.',
        },
        {
          label: 'Three-Moment Check (Alternative Planar Form)',
          latex: '\\sum \\tau_A = 0, \\; \\sum \\tau_B = 0, \\; \\sum \\tau_C = 0',
          context: 'Equivalent to standard (ΣFx, ΣFy, Στ) provided A, B, and C are non-collinear points.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Parallel and offset vertical/horizontal loads across a rigid crane arm reduce to one resultant R and one turning moment M_O about the base.',
      diagram: {
        kind: 'statics-nonconcurrent',
        caption: 'Nonconcurrent force lines missing a common point require both ΣF = 0 and ΣM_O = 0',
      },
    },
    workedExample: {
      title: 'Reducing Nonconcurrent Loads on a Bracket',
      problem:
        'A light horizontal bracket extends along $+x$: a force $\\vec{F}_1 = +40\\hat{j}\\text{ N}$ acts at $x = 1.0\\text{ m}$ and $\\vec{F}_2 = -40\\hat{j}\\text{ N}$ acts at $x = 3.0\\text{ m}$, plus $\\vec{F}_3 = +30\\hat{i}\\text{ N}$ at $(2.0, 0.5)\\text{ m}$. Find the equivalent force-couple system at origin $O(0,0)$.',
      given: ['\\vec{F}_1 = 40\\hat{j}\\text{ N}', '\\vec{F}_2 = -40\\hat{j}\\text{ N}', '\\vec{F}_3 = 30\\hat{i}\\text{ N}'],
      steps: [
        {
          explanation: 'Sum all force vectors to find resultant $\\vec{R}$:',
          math: '\\vec{R} = (30)\\hat{i} + (40 - 40)\\hat{j} = 30\\hat{i}\\text{ N}',
        },
        {
          explanation: 'Compute total moment about origin $O$ via $xF_y - yF_x$:',
          math: 'M_O = (1.0)(40) + (3.0)(-40) - (0.5)(30) = 40 - 120 - 15 = -95\\text{ N}\\cdot\\text{m}',
        },
      ],
      answer: 'Resultant force $\\vec{R} = 30\\hat{i}\\text{ N}$ at $O$ paired with clockwise couple $M_O = -95\\text{ N}\\cdot\\text{m}$.',
    },
    simulationId: 'statics-concurrent-couples',
    checkYourUnderstanding: {
      prompt: 'If you verify equilibrium using three moment equations Στ_A = 0, Στ_B = 0, and Στ_C = 0 instead of ΣFx = 0 and ΣFy = 0, what geometric condition must points A, B, C satisfy?',
      options: [
        'They must lie along a single horizontal line',
        'They must not all be collinear',
        'They must be located outside the body',
        'They must coincide at the center of mass',
      ],
      correctIndex: 1,
      explanation: 'Three collinear pivots fail to detect a net force parallel to the line joining them; non-collinear points guarantee $\\sum \\vec{F} = \\vec{0}$.',
    },
    keywords: ['nonconcurrent forces', 'force-couple reduction', 'three moment equations', '13.5'],
  },
  {
    id: 'moments-and-couples',
    chapterId: 'statics',
    order: 6,
    sectionNumber: '13.6',
    title: 'Moments and couples',
    shortDescription:
      'Pure rotational turning pairs (+F, −F) separated by perpendicular distance d, producing a free vector moment independent of pivot.',
    conceptIntro:
      'The moment of a single force $\\vec{F}$ about a point $O$ is $\\vec{M}_O = \\vec{r} \\times \\vec{F}$, whose value changes whenever you relocate reference point $O$. By contrast, a couple consists of two forces equal in magnitude, opposite in direction ($\\vec{F}$ and $-\\vec{F}$), and acting along parallel non-coincident lines separated by perpendicular distance $d_\\perp$.',
    physicalInterpretation:
      'Think of turning a steering wheel with two hands or twisting a wingnut: your hands exert zero net push on the steering column ($+F - F = 0$), yet produce a pure twist of magnitude $F d_\\perp$. Because a couple’s net force is zero, its moment $\\vec{C} = \\vec{d} \\times \\vec{F}$ is a free vector—it exerts the exact same torque about every pivot point in the universe!',
    mathematicalFormulation: {
      summary:
        'A couple’s torque equals force times perpendicular line separation and stays completely invariant under any shift of origin.',
      equations: [
        {
          label: 'Couple Moment Magnitude & Vector',
          latex: '\\begin{aligned} \\vec{C} &= (\\vec{r}_+ - \\vec{r}_-) \\times \\vec{F} \\\\ |\\vec{C}| &= F\\,d_{\\perp} = F\\,d\\sin\\theta \\end{aligned}',
          context: 'Only the product F d_⊥ determines the couple; different (F, d_⊥) pairs with equal product are statically equivalent.',
        },
        {
          label: 'Pivot Invariance Proof',
          latex: '(\\vec{r}_+ - \\vec{r}_P)\\times\\vec{F} + (\\vec{r}_- - \\vec{r}_P)\\times(-\\vec{F}) = (\\vec{r}_+ - \\vec{r}_-)\\times\\vec{F}',
          context: 'The pivot vector r_P cancels out identically.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Two equal-and-opposite forces separated by perpendicular arm d_⊥ generate identical counterclockwise torque τ = F d_⊥ regardless of where pivot P sits.',
      diagram: {
        kind: 'statics-moments-couples',
        caption: 'Pure force couple (+F, −F) producing pivot-independent free moment C = F d_⊥',
      },
    },
    workedExample: {
      title: 'Pivot Invariance of a Lug Wrench Couple',
      problem:
        'A mechanic applies $+80\\hat{j}\\text{ N}$ at $x = +0.25\\text{ m}$ and $-80\\hat{j}\\text{ N}$ at $x = -0.25\\text{ m}$ on a cross wrench. Compute the couple moment first about the lug center $(0, 0)$ and then about an arbitrary off-center bolt $P = (2.0\\text{ m}, 1.5\\text{ m})$.',
      given: ['F = 80\\text{ N}', 'x_+ = +0.25\\text{ m}', 'x_- = -0.25\\text{ m}', 'P = (2.0, 1.5)\\text{ m}'],
      steps: [
        {
          explanation: 'Evaluate total moment about the center $(0, 0)$:',
          math: 'C_O = (0.25)(80) + (-0.25)(-80) = 20 + 20 = +40\\text{ N}\\cdot\\text{m}',
        },
        {
          explanation: 'Evaluate moment about $P = (2.0, 1.5)\\text{ m}$:',
          math: '\\begin{aligned} C_P &= (0.25 - 2.0)(80) + (-0.25 - 2.0)(-80) \\\\ &= -140 + 180 = +40\\text{ N}\\cdot\\text{m} \\end{aligned}',
        },
      ],
      answer: '$C = +40\\text{ N}\\cdot\\text{m}$ counterclockwise about every point in the plane.',
    },
    simulationId: 'statics-concurrent-couples',
    checkYourUnderstanding: {
      prompt: 'If you move your reference pivot 10 meters away from a pure force couple of +25 N·m, what happens to the couple’s torque about the new pivot?',
      options: [
        'It increases tenfold to 250 N·m',
        'It decreases to 2.5 N·m',
        'It stays identically +25 N·m',
        'It reverses sign',
      ],
      correctIndex: 2,
      explanation: 'A couple is a free vector whose moment depends solely on the relative separation vector $\\vec{r}_+ - \\vec{r}_-$, never on the origin.',
    },
    keywords: ['moments', 'couples', 'free vector', 'pivot invariance', '13.6'],
  },
  {
    id: 'center-of-gravity',
    chapterId: 'statics',
    order: 7,
    sectionNumber: '13.7',
    title: 'Center of gravity',
    shortDescription:
      'Effective point of application of the distributed gravitational weight W = ∫g dm, and how non-uniform gravity separates CG from CM.',
    conceptIntro:
      'Gravity pulls downward on every infinitesimal volume element $dm$ throughout an extended body. For static torque calculations, we replace this distributed cloud of downward weights $d\\vec{W} = \\vec{g}(\\vec{r})\\,dm$ with a single resultant weight $\\vec{W} = \\int \\vec{g}(\\vec{r})\\,dm$ acting at the Center of Gravity (CG) so that it creates the exact same net gravitational torque about every pivot.',
    physicalInterpretation:
      'Near Earth’s surface where gravitational acceleration $g$ is essentially constant across ordinary objects, $g$ cancels cleanly out of numerator and denominator, making Center of Gravity coincide identically with Center of Mass. However, for tall skyscrapers, space tethers, or planetary satellites spanning steep altitude gradients where $g(y)$ weakens upward, the lower half weighs slightly more per kilogram than the upper half—pulling CG strictly below CM and creating a natural gravity-gradient restoring torque!',
    mathematicalFormulation: {
      summary:
        'Center of gravity is the weight-averaged position vector weighted by local gravitational acceleration $g(\\vec{r})$.',
      equations: [
        {
          label: 'General Center of Gravity',
          latex: '\\vec{R}_{\\text{CG}} = \\frac{\\int \\vec{r}\\,g(\\vec{r})\\,dm}{\\int g(\\vec{r})\\,dm} = \\frac{\\sum \\vec{r}_i w_i}{\\sum w_i}',
          context: 'If g(r) = g₀ is uniform, g₀ cancels and R_CG = R_CM identically.',
        },
        {
          label: 'Linear Altitude Gradient Shift',
          latex: 'g(y) = g_0(1 - \\alpha y) \\implies y_{\\text{CG}} = \\frac{\\tfrac{1}{2}H - \\tfrac{1}{3}\\alpha H^2}{1 - \\tfrac{1}{2}\\alpha H} < \\frac{H}{2}',
          context: 'Weaker gravity aloft lowers CG strictly beneath the geometric midpoint CM.',
        },
      ],
    },
    visualExplanation: {
      description:
        'When gravitational field g(y) weakens with height, lower slices carry heavier weight arrows than upper slices, shifting CG below CM.',
      diagram: {
        kind: 'statics-center-gravity',
        caption: 'Non-uniform gravity g(y) pulling Center of Gravity slightly below Center of Mass',
      },
    },
    workedExample: {
      title: 'CG Shift on a Two-Stage Space Tether',
      problem:
        'Two identical $100\\text{ kg}$ pods are joined by a light vertical tether of length $200\\text{ km}$. The bottom pod experiences $g_1 = 9.0\\text{ m/s}^2$ while the upper pod experiences $g_2 = 8.4\\text{ m/s}^2$. Locate $y_{\\text{CM}}$ and $y_{\\text{CG}}$ measured from the bottom pod.',
      given: ['m_1 = m_2 = 100\\text{ kg}', 'y_1 = 0', 'y_2 = 200\\text{ km}', 'g_1 = 9.0', 'g_2 = 8.4'],
      steps: [
        {
          explanation: 'Center of mass depends only on equal masses:',
          math: 'y_{\\text{CM}} = \\frac{100(0) + 100(200)}{200} = 100.0\\text{ km}',
        },
        {
          explanation: 'Center of gravity weights each mass by local weight $w_i = m_i g_i$:',
          math: 'y_{\\text{CG}} = \\frac{0(900) + 200(840)}{900 + 840} = \\frac{168000}{1740} \\approx 96.55\\text{ km}',
        },
      ],
      answer: '$y_{\\text{CM}} = 100.0\\text{ km}$, whereas $y_{\\text{CG}} \\approx 96.55\\text{ km}$ ($3.45\\text{ km}$ lower toward Earth).',
    },
    simulationId: 'statics-centroid-gravity',
    checkYourUnderstanding: {
      prompt: 'Under what condition does the Center of Gravity of a heterogeneous rock differ from its Center of Mass?',
      options: [
        'Whenever the rock has non-uniform mass density',
        'Whenever gravitational acceleration g varies across the spatial extent of the rock',
        'Whenever the rock is tilted on an incline',
        'Never—they are always identical by definition',
      ],
      correctIndex: 1,
      explanation: 'Non-uniform density shifts both CM and CG together; only spatial variation of $\\vec{g}(\\vec{r})$ separates CG from CM.',
    },
    keywords: ['center of gravity', 'non-uniform gravity', 'gravity gradient', '13.7'],
  },
  {
    id: 'center-of-mass-and-centroid',
    chapterId: 'statics',
    order: 8,
    sectionNumber: '13.8',
    title: 'Center of mass and centroid',
    shortDescription:
      'Geometric area/volume centroids for uniform plates and composite superposition using positive parts and negative cutouts.',
    conceptIntro:
      'While Center of Mass weights position by mass ($dm = \\rho\\,dV$), the Centroid is a purely geometric average weighted by area $dA$, length $dL$, or volume $dV$. Whenever a body is homogeneous (uniform density $\\rho$ and constant thickness $t$), density cancels out and the Center of Mass sits directly at the geometric centroid.',
    physicalInterpretation:
      'Instead of integrating every time an engineering plate has notches, slots, or drilled holes, you can decompose complex shapes into simple rectangles, triangles, and circles. Any hole or cutout is simply treated as a piece with negative area $-A_k$! Symmetry is also a shortcut: any axis of geometric symmetry always contains the centroid.',
    mathematicalFormulation: {
      summary:
        'Composite centroids sum first moments of area $\\sum s_k A_k x_k$ divided by net signed area $\\sum s_k A_k$.',
      equations: [
        {
          label: 'Planar Area Centroid & Cutout Superposition',
          latex: '\\bar{x} = \\frac{\\int x\\,dA}{\\int dA} = \\frac{\\sum s_k A_k x_k}{\\sum s_k A_k}, \\qquad \\bar{y} = \\frac{\\sum s_k A_k y_k}{\\sum s_k A_k}',
          context: 'Use sign s_k = +1 for solid regions and s_k = −1 for drilled cutouts or notches.',
        },
        {
          label: 'Standard Geometric Centroids',
          latex: '\\bar{y}_{\\text{tri}} = \\frac{h}{3}, \\qquad \\bar{y}_{\\text{semi-disk}} = \\frac{4R}{3\\pi}',
          context: 'Measured from the flat base of a right triangle or the straight diameter of a semicircular plate.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Drilling an off-center circular cutout removes mass from that side, shifting the composite plate centroid away from the hole.',
      diagram: {
        kind: 'statics-centroid',
        caption: 'Composite centroid computation subtracting a negative-area circular hole from a plate',
      },
    },
    workedExample: {
      title: 'Centroid of an L-Shaped Gusset Plate',
      problem:
        'An L-shaped uniform metal plate consists of a vertical bar ($0 \\le x \\le 2\\text{ cm}$, $0 \\le y \\le 8\\text{ cm}$) plus a horizontal foot ($2 \\le x \\le 6\\text{ cm}$, $0 \\le y \\le 2\\text{ cm}$). Locate its centroid $(\\bar{x}, \\bar{y})$.',
      given: ['A_1 = 2\\times 8 = 16\\text{ cm}^2', '(x_1,y_1) = (1, 4)', 'A_2 = 4\\times 2 = 8\\text{ cm}^2', '(x_2,y_2) = (4, 1)'],
      steps: [
        {
          explanation: 'Compute total area $A_{\\text{tot}} = A_1 + A_2 = 16 + 8 = 24\\text{ cm}^2$ and $\\bar{x}$:',
          math: '\\bar{x} = \\frac{16(1) + 8(4)}{24} = \\frac{48}{24} = 2.0\\text{ cm}',
        },
        {
          explanation: 'Compute vertical centroid coordinate $\\bar{y}$:',
          math: '\\bar{y} = \\frac{16(4) + 8(1)}{24} = \\frac{72}{24} = 3.0\\text{ cm}',
        },
      ],
      answer: '$(\\bar{x}, \\bar{y}) = (2.0\\text{ cm}, 3.0\\text{ cm})$ (notice the centroid actually lies right on the inner corner!).',
    },
    simulationId: 'statics-centroid-gravity',
    checkYourUnderstanding: {
      prompt: 'For a uniform circular plate centered at (0, 0), if you drill an off-center hole centered at x = +3 cm, which way does the plate’s centroid shift?',
      options: [
        'Toward +x (toward the hole)',
        'Toward −x (away from the hole)',
        'It remains strictly at (0, 0)',
        'Upward along +y',
      ],
      correctIndex: 1,
      explanation: 'Removing mass/area on the $+x$ side leaves the remaining solid heavier on the $-x$ side, shifting the centroid opposite the hole.',
    },
    keywords: ['centroid', 'center of mass', 'cutout', 'composite area', '13.8'],
  },
  {
    id: 'static-friction-limiting-equilibrium',
    chapterId: 'statics',
    order: 9,
    sectionNumber: '13.9',
    title: 'Static friction and limiting equilibrium',
    shortDescription:
      'Self-adjusting static friction constraint f_s ≤ μ_s N, cone of friction angle ϕ_s = arctan μ_s, and impending slip thresholds.',
    conceptIntro:
      'Static friction is a passive, self-adjusting constraint force: it supplies only as much tangential resistance as needed to prevent relative surface slip, up to a strict ceiling $f_{s,\\max} = \\mu_s N$. Limiting equilibrium occurs at the exact knife-edge threshold where the required static friction just reaches $\\mu_s N$ and motion is impending.',
    physicalInterpretation:
      'Combine the normal reaction $N$ and static friction $f_s$ into a single total contact force $\\vec{R} = \\vec{N} + \\vec{f}_s$. Because $|f_s| \\le \\mu_s N$, the contact force vector $\\vec{R}$ is geometrically trapped inside a cone of friction of half-angle $\\phi_s = \\arctan(\\mu_s)$ around the surface normal! As soon as external loads try to tilt $\\vec{R}$ outside this cone, slip begins immediately.',
    mathematicalFormulation: {
      summary:
        'Impending motion converts the static inequality $f_s \\le \\mu_s N$ into an equality $f_s = \\mu_s N$ along the direction opposing impending slip.',
      equations: [
        {
          label: 'Limiting Friction & Angle of Repose',
          latex: '\\begin{aligned} f_s &\\le \\mu_s N \\\\ \\tan\\phi_s &= \\mu_s \\end{aligned}',
          context: 'On an incline without other forces, a block slips right when ramp slope θ exceeds friction angle ϕ_s.',
        },
        {
          label: 'Total Contact Reaction',
          latex: '|\\vec{R}| = \\sqrt{N^2 + f_s^2} \\le N\\sqrt{1 + \\mu_s^2}',
          context: 'At limiting equilibrium, R tilts at exact angle ϕ_s from the surface normal.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Total surface reaction R combines normal N and static friction f_s inside the friction cone of half-angle ϕ_s = arctan(μ_s).',
      diagram: {
        kind: 'statics-limiting-friction',
        caption: 'Friction cone of half-angle ϕ_s = arctan(μ_s) bounding total contact reaction R',
      },
    },
    workedExample: {
      title: 'Minimum Pull Angle to Budge a Heavy Crate',
      problem:
        'A $50\\text{ kg}$ crate ($W = 490.5\\text{ N}$) rests on a floor with $\\mu_s = 0.40$. What minimum force $P$ applied at upward angle $\\theta$ just overcomes static friction, and what optimal angle $\\theta^*$ minimizes $P$?',
      given: ['W = 490.5\\text{ N}', '\\mu_s = 0.40'],
      steps: [
        {
          explanation: 'Set horizontal pull equal to limiting friction $f_{s,\\max} = \\mu_s N$ with $N = W - P\\sin\\theta$:',
          math: 'P\\cos\\theta = \\mu_s(W - P\\sin\\theta) \\implies P = \\frac{\\mu_s W}{\\cos\\theta + \\mu_s\\sin\\theta}',
        },
        {
          explanation: 'Maximize denominator $\\cos\\theta + \\mu_s\\sin\\theta$ by differentiating: $\\tan\\theta^* = \\mu_s$:',
          math: '\\begin{aligned} \\theta^* &= \\arctan(0.40) \\approx 21.8^\\circ \\\\ P_{\\min} &= \\frac{\\mu_s W}{\\sqrt{1 + \\mu_s^2}} = \\frac{0.40(490.5)}{\\sqrt{1.16}} \\approx 182.2\\text{ N} \\end{aligned}',
        },
      ],
      answer: 'Optimal pull angle $\\theta^* \\approx 21.8^\\circ$ upward, reducing required breakaway pull to $P_{\\min} \\approx 182.2\\text{ N}$ (vs. $196.2\\text{ N}$ horizontally).',
    },
    simulationId: 'statics-ladder-beam',
    checkYourUnderstanding: {
      prompt: 'When can you safely replace static friction f_s with μ_s N in an equilibrium calculation?',
      options: [
        'In every statics problem involving rough surfaces',
        'Only at limiting equilibrium when slipping is on the verge of occurring',
        'Whenever normal force exceeds weight',
        'Only when the body is accelerating rapidly',
      ],
      correctIndex: 1,
      explanation: 'Below the slip threshold, $f_s$ takes whatever smaller value satisfies $\\sum \\vec{F} = \\vec{0}$; only at impending slip does $f_s = \\mu_s N$.',
    },
    keywords: ['static friction', 'limiting equilibrium', 'friction cone', 'angle of repose', '13.9'],
  },
  {
    id: 'ladders-and-beams',
    chapterId: 'statics',
    order: 10,
    sectionNumber: '13.10',
    title: 'Ladders and beams',
    shortDescription:
      'Combined translational, rotational, and friction constraints on leaning ladders, plus support reactions and shear/moment diagrams on loaded beams.',
    conceptIntro:
      'Ladders and structural beams represent the crown-jewel applications of planar rigid-body statics. On a leaning ladder, gravity tries to tip the top downward while static floor friction $f_s$ resists outward base slip; every step a climber takes shifts the torque balance and drives $f_s$ closer to $\\mu_s N_f$. On horizontal beams, supports (pins, rollers, fixed walls) supply reactions balancing concentrated point loads and distributed loads.',
    physicalInterpretation:
      'For a simply supported beam carrying downward loads, internal material stresses transmit vertical Shear Force $V(x)$ and internal Bending Moment $M(x)$ along the span. Peak bending stress always occurs where shear crosses zero—telling engineers exactly where to thicken a bridge girder or floor joist.',
    mathematicalFormulation: {
      summary:
        'Ladder balance links inclination angle $\\theta$ to minimum friction, while beam equilibrium yields reactions $R_A, R_B$ and $dM/dx = V(x)$.',
      equations: [
        {
          label: 'Leaning Ladder (Smooth Wall, Rough Floor)',
          latex: '\\begin{aligned} N_f &= (m_L + m_c)g, \\quad f_s = N_w \\\\ N_w\\tan\\theta &= \\bigl(\\tfrac{1}{2}m_L + s\\,m_c\\bigr)g \\end{aligned}',
          context: 'Floor friction equals wall normal N_w; safe angle requires f_s ≤ μ_s N_f.',
        },
        {
          label: 'Simply Supported Beam Reactions & Internal Laws',
          latex: '\\begin{aligned} R_B &= \\frac{P\\,a + \\tfrac{1}{2}w L^2}{L} \\\\ R_A &= P + wL - R_B, \\quad \\frac{dM}{dx} = V(x) \\end{aligned}',
          context: 'Pin at x = 0 and roller at x = L support point load P at x = a and uniform load w (N/m).',
        },
      ],
    },
    visualExplanation: {
      description:
        'A climber ascending a leaning ladder increases the turning torque balanced by wall normal N_w, which simultaneously raises required floor friction f_s = N_w.',
      diagram: {
        kind: 'statics-ladder-beam',
        caption: 'Free-body diagram of a leaning ladder with climber at fraction s along span L',
      },
    },
    workedExample: {
      title: 'Maximum Safe Climb Height on a Ladder',
      problem:
        'A uniform $20\\text{ kg}$ ladder leans at $\\theta = 45^\\circ$ against a frictionless wall on a floor with $\\mu_s = 0.65$ ($g = 10\\text{ m/s}^2$). An $80\\text{ kg}$ painter climbs up fraction $s$ of the ladder’s length. Find the maximum safe fraction $s_{\\max}$ before the base slips.',
      given: ['m_L = 20\\text{ kg}', 'm_c = 80\\text{ kg}', '\\theta = 45^\\circ', '\\mu_s = 0.65'],
      steps: [
        {
          explanation: 'Compute total vertical normal reaction and maximum available floor friction:',
          math: 'N_f = (20 + 80)(10) = 1000\\text{ N}, \\quad f_{s,\\max} = 0.65(1000) = 650\\text{ N}',
        },
        {
          explanation: 'Set $N_w = f_s \\le 650\\text{ N}$ in the base moment balance ($\\tan 45^\\circ = 1$):',
          math: '(0.5\\times 200 + s\\times 800)\\cot 45^\\circ = 650 \\implies 100 + 800s = 650',
        },
        {
          explanation: 'Solve for critical climb fraction $s_{\\max}$:',
          math: 's_{\\max} = \\frac{550}{800} = 0.6875\\; (68.8\\%\\text{ of length})',
        },
      ],
      answer: 'The painter can safely climb up to $68.8\\%$ of the ladder’s length before slip begins.',
    },
    simulationId: 'statics-ladder-beam',
    checkYourUnderstanding: {
      prompt: 'For a uniform ladder leaning against a frictionless wall, why does climbing higher make the base MORE likely to slip?',
      options: [
        'Climbing higher decreases the floor normal force N_f',
        'Climbing higher increases the climber’s lever arm about the base, raising N_w and therefore required floor friction f_s = N_w',
        'Climbing higher increases μ_s',
        'Gravity pulls the wall inward',
      ],
      correctIndex: 1,
      explanation: 'While $N_f = (m_L + m_c)g$ stays unchanged, a larger climb fraction $s$ raises the gravitational moment about the base, forcing wall push $N_w = f_s$ upward.',
    },
    keywords: ['ladders', 'beams', 'shear force', 'bending moment', '13.10'],
  },
  {
    id: 'trusses-and-frames',
    chapterId: 'statics',
    order: 11,
    sectionNumber: '13.11',
    title: 'Trusses and frames',
    shortDescription:
      'Pin-jointed two-force truss members analyzed via the Method of Joints and zero-force member rules, contrasted with multi-force frames.',
    conceptIntro:
      'A simple truss is a triangulated skeleton of straight slender struts joined exclusively at frictionless pins, loaded only at the joints. Because no external force touches the interior of a strut, every truss bar acts as a two-force member carrying pure axial Tension (T) or pure axial Compression (C) along its axis. By contrast, a frame contains at least one multi-force member carrying shear and bending moments as well.',
    physicalInterpretation:
      'Using the Method of Joints, you isolate one pin at a time—like a sequence of tiny particle-equilibrium puzzles ($\\sum F_x = 0, \\sum F_y = 0$). Whenever a free unloaded joint meets only two non-collinear bars, or three bars where two are collinear and no external load touches the pin, you immediately spot zero-force members that brace the structure geometrically without carrying load under that specific loading!',
    mathematicalFormulation: {
      summary:
        'Determinacy connects members $m$, support reactions $r$, and joints $j$, while Method of Joints solves axial forces sequentially.',
      equations: [
        {
          label: 'Planar Truss Determinacy & Method of Joints',
          latex: '\\begin{aligned} m + r &= 2j \\\\ \\sum F_x &= 0, \\quad \\sum F_y = 0 \\;(\\text{at each joint}) \\end{aligned}',
          context: 'Positive axial force denotes Tension (pulling on joint); negative denotes Compression (pushing into joint).',
        },
        {
          label: 'Triangular Truss Symmetry Solutions',
          latex: 'F_{AB} = -\\frac{A_y}{\\sin\\theta}\\;(\\text{C}), \\qquad F_{AD} = -F_{AB}\\cos\\theta\\;(\\text{T})',
          context: 'Slanted top chords compress while bottom horizontal chords stretch in tension.',
        },
      ],
    },
    visualExplanation: {
      description:
        'A pin-jointed triangular roof truss channels vertical loads through compressed top rafters (red) balanced by a tensioned bottom tie chord (blue).',
      diagram: {
        kind: 'statics-truss-frame',
        caption: 'Symmetric 4-joint, 5-member truss showing Compression (red), Tension (blue), and zero-force bracing',
      },
    },
    workedExample: {
      title: 'Method of Joints on a 3-4-5 Roof Truss',
      problem:
        'A symmetric triangular truss has span $L = 8.0\\text{ m}$ and height $H = 3.0\\text{ m}$ (rafter slope $3:4:5$, $\\sin\\theta = 0.60$, $\\cos\\theta = 0.80$). An apex load $P_B = 600\\text{ N}$ acts downward at $B$, while bottom center joint $D$ is unloaded ($P_D = 0$). Find axial forces $F_{BD}$, $F_{AB}$, and $F_{AD}$.',
      given: ['P_B = 600\\text{ N}', 'P_D = 0', '\\sin\\theta = 0.60', '\\cos\\theta = 0.80'],
      steps: [
        {
          explanation: 'Inspect bottom mid-joint $D$ vertically ($P_D = 0$):',
          math: 'F_{BD} = P_D = 0\\text{ N (Zero-force member)}',
        },
        {
          explanation: 'By symmetry, support reactions are $A_y = C_y = 300\\text{ N}$. Solve joint $A$ vertically:',
          math: '300 + F_{AB}\\sin\\theta = 0 \\implies F_{AB} = -\\frac{300}{0.60} = -500\\text{ N (500 N C)}',
        },
        {
          explanation: 'Solve joint $A$ horizontally for bottom chord $AD$:',
          math: 'F_{AD} + F_{AB}\\cos\\theta = 0 \\implies F_{AD} = 500(0.80) = +400\\text{ N (400 N T)}',
        },
      ],
      answer: '$F_{BD} = 0$ (zero-force), $F_{AB} = 500\\text{ N}$ Compression, $F_{AD} = 400\\text{ N}$ Tension.',
    },
    simulationId: 'statics-truss-stability',
    checkYourUnderstanding: {
      prompt: 'Why is a frame analyzed differently from an ideal truss?',
      options: [
        'Frames are always statically indeterminate',
        'Frames contain multi-force members where loads act between joints, creating transverse shear and bending',
        'Frames never use pins',
        'Truss members carry bending moments while frames do not',
      ],
      correctIndex: 1,
      explanation: 'Ideal truss bars are pure two-force axial members, whereas frame members carry three or more non-collinear forces across their spans.',
    },
    keywords: ['trusses', 'frames', 'method of joints', 'zero-force member', '13.11'],
  },
  {
    id: 'mechanical-stability',
    chapterId: 'statics',
    order: 12,
    sectionNumber: '13.12',
    title: 'Mechanical stability',
    shortDescription:
      'Stable, unstable, and neutral equilibrium classified by potential energy curvature d²U/dq², plus sliding vs. tipping criteria on tilted bases.',
    conceptIntro:
      'Satisfying $\\sum \\vec{F} = \\vec{0}$ and $\\sum \\vec{\\tau} = \\vec{0}$ establishes equilibrium, but does not tell us whether a slight nudge restores the object or sends it crashing down. Mechanical stability classifies equilibrium via the second derivative of potential energy $U(q)$: local minima ($U\'\' > 0$) are stable, local maxima ($U\'\' < 0$) are unstable, and flat plateaus ($U\'\' = 0$) are neutral.',
    physicalInterpretation:
      'For any rigid object resting on a flat or tilted base of width $w$ and height $h$, tilting raises its center of mass—increasing gravitational potential energy $U = Mgy_{\\text{CM}}$—until the vertical plumb line from CM crosses past the lower pivot edge! Once the plumb line falls outside the support footprint ($\\tan\\theta > w/h$), gravity generates a toppling torque instead of a restoring one. Comparing $\\tan\\theta > w/h$ against $\\tan\\theta > \\mu_s$ predicts cleanly whether a block tips or slides first.',
    mathematicalFormulation: {
      summary:
        'Stability depends on the sign of restoring curvature $d^2U/dq^2$ and whether the center-of-gravity plumb line stays inside the support polygon.',
      equations: [
        {
          label: 'Potential Energy Stability Criterion',
          latex: '\\begin{aligned} \\frac{dU}{dq} = 0 \\;\\text{and}\\; \\frac{d^2U}{dq^2} > 0 &\\implies \\text{Stable} \\\\ \\frac{d^2U}{dq^2} < 0 &\\implies \\text{Unstable} \\end{aligned}',
          context: 'A sphere at the bottom of a bowl is stable; balanced on a dome peak it is unstable.',
        },
        {
          label: 'Sliding vs. Tipping Thresholds (Width w, Height h)',
          latex: '\\begin{aligned} \\tan\\theta_{\\text{slide}} &= \\mu_s \\\\ \\tan\\theta_{\\text{tip}} &= \\frac{w}{h} \\end{aligned}',
          context: 'Block tips before sliding iff w/h < μ_s (tall narrow profile on high-friction ramp).',
        },
      ],
    },
    visualExplanation: {
      description:
        'As tilt angle increases, the CM plumb line approaches the lower edge; once θ exceeds arctan(w/h), gravitational torque flips from restoring to tipping.',
      diagram: {
        kind: 'statics-stability',
        caption: 'Support polygon plumb-line tipping criterion (tan θ > w/h) and energy potential stability',
      },
    },
    workedExample: {
      title: 'Will a Tall Filing Cabinet Slide or Tip First?',
      problem:
        'A uniform filing cabinet of width $w = 0.50\\text{ m}$ and height $h = 1.60\\text{ m}$ rests on a truck flatbed with static friction $\\mu_s = 0.45$. As the ramp gradually tilts upward, calculate both $\\theta_{\\text{tip}}$ and $\\theta_{\\text{slide}}$ to predict which happens first.',
      given: ['w = 0.50\\text{ m}', 'h = 1.60\\text{ m}', '\\mu_s = 0.45'],
      steps: [
        {
          explanation: 'Compute tipping angle where the CM plumb line crosses the lower corner:',
          math: '\\theta_{\\text{tip}} = \\arctan\\!\\left(\\frac{w}{h}\\right) = \\arctan(0.3125) \\approx 17.4^\\circ',
        },
        {
          explanation: 'Compute sliding angle where downslope gravity exceeds static friction:',
          math: '\\theta_{\\text{slide}} = \\arctan(\\mu_s) = \\arctan(0.45) \\approx 24.2^\\circ',
        },
      ],
      answer: 'Because $17.4^\\circ < 24.2^\\circ$, the tall cabinet tips over first at $\\theta \\approx 17.4^\\circ$ before sliding can occur.',
    },
    simulationId: 'statics-truss-stability',
    checkYourUnderstanding: {
      prompt: 'How can an engineer make a tall narrow cabinet resist tipping up to steeper angles without changing its height?',
      options: [
        'Raise its center of gravity closer to the top lid',
        'Widen its support base w and concentrate heavy weight in the bottom drawer',
        'Reduce base width $w$ so the footprint shrinks',
        'Make it lighter overall',
      ],
      correctIndex: 1,
      explanation: 'Widening $w$ and lowering $y_{\\text{CM}}$ directly enlarges the critical tipping ratio $w/(2y_{\\text{CM}})$ so the plumb line stays inside the base longer.',
    },
    keywords: ['mechanical stability', 'stable equilibrium', 'tipping', 'sliding', 'potential energy', '13.12'],
  },
];
