import type { TopicItem } from '../../../../types/physics';

export const MOMENTUM_TOPICS: TopicItem[] = [
  {
    id: 'linear-momentum',
    chapterId: 'momentum',
    order: 1,
    sectionNumber: '8.1',
    title: 'Linear momentum',
    shortDescription:
      'Define linear momentum $\\vec{p} = m\\vec{v}$ as the directional quantity of translational motion and write $\\vec{F}_{\\text{net}} = d\\vec{p}/dt$.',
    conceptIntro:
      'Stopping a bowling ball rolling at $2\\text{ m/s}$ requires far more effort than stopping a tennis ball at the same speed. Linear momentum combines mass and velocity into a single vector $\\vec{p} = m\\vec{v}$ that quantifies how hard it is to alter a body’s state of motion.',
    physicalInterpretation:
      'Because $\\vec{p}$ is a vector parallel to velocity $\\vec{v}$, reversing direction flips the sign of momentum even when speed stays constant—a ball bouncing back off a wall experiences a momentum change of $2mv$, not zero.',
    mathematicalFormulation: {
      summary:
        'For a particle of mass $m$ moving at velocity $\\vec{v}$, linear momentum has SI units $\\text{kg}\\cdot\\text{m/s}$ (equivalently $\\text{N}\\cdot\\text{s}$), and its time derivative equals net force.',
      equations: [
        {
          label: 'Particle Linear Momentum',
          latex: '\\vec{p} = m\\vec{v} = p_x\\hat{i} + p_y\\hat{j} + p_z\\hat{k}',
          context: 'Direction matches $\\vec{v}$; scalar magnitude is $p = mv$.',
        },
        {
          label: 'Newton’s Second Law (General Form)',
          latex: '\\vec{F}_{\\text{net}} = \\frac{d\\vec{p}}{dt}',
          context: 'Valid even when mass varies in time, reducing to $m\\vec{a}$ for constant mass.',
        },
      ],
    },
    visualExplanation: {
      description:
        'At identical velocities $\\vec{v}$, tripling mass triples momentum $\\vec{p} = m\\vec{v}$ along the exact same direction.',
      diagram: {
        kind: 'mom-linear-momentum',
        caption: 'Linear momentum vector scales linearly with both mass m and velocity v.',
      },
    },
    workedExample: {
      title: 'Comparing Momentum and Kinetic Energy',
      problem:
        'A $2.0\\text{ kg}$ cart moves east at $6.0\\text{ m/s}$, while a $6.0\\text{ kg}$ cart moves east at $2.0\\text{ m/s}$. Compare their linear momenta and kinetic energies.',
      given: ['m_1 = 2.0\\text{ kg},\\; v_1 = 6.0\\text{ m/s}', 'm_2 = 6.0\\text{ kg},\\; v_2 = 2.0\\text{ m/s}'],
      steps: [
        {
          explanation: 'Compute both momentum vectors.',
          math: 'p_1 = 2.0(6.0) = 12\\text{ kg}\\cdot\\text{m/s}, \\quad p_2 = 6.0(2.0) = 12\\text{ kg}\\cdot\\text{m/s}',
        },
        {
          explanation: 'Compare translational kinetic energies.',
          math: 'K_1 = \\tfrac{1}{2}(2.0)(6.0)^2 = 36\\text{ J}, \\quad K_2 = \\tfrac{1}{2}(6.0)(2.0)^2 = 12\\text{ J}',
        },
      ],
      answer: 'Both carts carry equal momentum ($12\\text{ kg}\\cdot\\text{m/s}$ east), while Cart 1 has three times the kinetic energy ($36\\text{ J}$ vs. $12\\text{ J}$).',
    },
    simulationId: 'momentum-impulse-conservation',
    checkYourUnderstanding: {
      prompt: 'A $0.20\\text{ kg}$ rubber ball strikes a rigid wall perpendicularly at $+10\\text{ m/s}$ and rebounds at $-8.0\\text{ m/s}$. What is $\\Delta p_x$?',
      options: ['+0.40 kg·m/s', '−0.40 kg·m/s', '−3.6 kg·m/s', '+3.6 kg·m/s'],
      correctIndex: 2,
      explanation: '$\\Delta p_x = m(v_f - v_i) = 0.20(-8.0 - 10) = -3.6\\text{ kg}\\cdot\\text{m/s}$.',
    },
    keywords: ['8.1', 'linear momentum', 'p = mv', 'vector', 'dp/dt'],
  },
  {
    id: 'impulse',
    chapterId: 'momentum',
    order: 2,
    sectionNumber: '8.2',
    title: 'Impulse',
    shortDescription:
      'Quantify the cumulative effect of a force acting over a finite time interval as the vector integral $\\vec{J} = \\int \\vec{F}(t)\\,dt$.',
    conceptIntro:
      'Collisions—a bat hitting a baseball, a foot kicking a soccer ball, or a bumper absorbing an impact—deliver huge forces over milliseconds. Impulse $\\vec{J}$ measures both the strength of the force and how long it acts.',
    physicalInterpretation:
      'Geometrically, each component of impulse equals the signed area under its force–time graph $F(t)$. A tall narrow spike and a wide gentle push can deliver identical impulses if their areas match.',
    mathematicalFormulation: {
      summary:
        'Impulse integrates net force across $[t_i, t_f]$ and defines the time-averaged force $\\vec{F}_{\\text{avg}}$ over $\\Delta t = t_f - t_i$.',
      equations: [
        {
          label: 'Impulse Integral',
          latex: '\\vec{J} = \\int_{t_i}^{t_f} \\vec{F}(t)\\,dt',
          context: 'Vector area under the force–time curve in $\\text{N}\\cdot\\text{s}$.',
        },
        {
          label: 'Average Force Definition',
          latex: '\\vec{F}_{\\text{avg}} = \\frac{1}{\\Delta t}\\int_{t_i}^{t_f}\\vec{F}(t)\\,dt = \\frac{\\vec{J}}{\\Delta t}',
          context: 'Constant force delivering the same impulse over the same contact duration $\\Delta t$.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Shading the force pulse $F(t)$ shows that the curved pulse area equals the dashed rectangle of height $F_{\\text{avg}}$ and width $\\Delta t$.',
      diagram: {
        kind: 'mom-impulse',
        caption: 'Area under F(t) defines impulse J and average force Favg.',
      },
    },
    workedExample: {
      title: 'Triangular Force Pulse on a Puck',
      problem:
        'A hockey stick pushes a puck along $+x$ with a triangular force pulse lasting $0.040\\text{ s}$ that peaks at $300\\text{ N}$. Find the impulse and average force.',
      given: ['F_{\\text{peak}} = 300\\text{ N}', '\\Delta t = 0.040\\text{ s}'],
      steps: [
        {
          explanation: 'Compute the area of the triangle under $F(t)$.',
          math: 'J_x = \\tfrac{1}{2}F_{\\text{peak}}\\Delta t = \\tfrac{1}{2}(300)(0.040) = 6.0\\text{ N}\\cdot\\text{s}',
        },
        {
          explanation: 'Divide by contact time $\\Delta t$ to get average force.',
          math: 'F_{\\text{avg}} = \\frac{J_x}{\\Delta t} = \\frac{6.0}{0.040} = 150\\text{ N}',
        },
      ],
      answer: '$J_x = 6.0\\text{ N}\\cdot\\text{s}$ and $F_{\\text{avg}} = 150\\text{ N}$.',
    },
    simulationId: 'momentum-impulse-conservation',
    checkYourUnderstanding: {
      prompt: 'For a rectangular, triangular, and half-sine pulse all sharing the same peak force $F_{\\text{peak}}$ and duration $\\Delta t$, which delivers the largest impulse?',
      options: ['Triangular pulse', 'Half-sine pulse', 'Rectangular pulse', 'All three deliver the exact same impulse'],
      correctIndex: 2,
      explanation: 'Areas are $1.0 F_{\\text{peak}}\\Delta t$ (rectangle), $\\tfrac{2}{\\pi}F_{\\text{peak}}\\Delta t \\approx 0.637 F_{\\text{peak}}\\Delta t$ (half-sine), and $0.5 F_{\\text{peak}}\\Delta t$ (triangle).',
    },
    keywords: ['8.2', 'impulse', 'force-time area', 'average force', 'J = integral F dt'],
  },
  {
    id: 'impulse-momentum-theorem',
    chapterId: 'momentum',
    order: 3,
    sectionNumber: '8.3',
    title: 'Impulse-momentum theorem',
    shortDescription:
      'Relate net impulse directly to momentum change via $\\vec{J}_{\\text{net}} = \\Delta\\vec{p} = \\vec{p}_f - \\vec{p}_i$.',
    conceptIntro:
      'Integrating Newton’s Second Law $\\vec{F}_{\\text{net}} = d\\vec{p}/dt$ over any time interval turns instantaneous acceleration into a direct budget between impulse and momentum change.',
    physicalInterpretation:
      'Airbags, crumple zones, and bending knees when landing from a jump do not change the total momentum change $\\Delta\\vec{p}$ needed to stop—they lengthen $\\Delta t$ so average impact force $\\vec{F}_{\\text{avg}} = \\Delta\\vec{p}/\\Delta t$ drops dramatically.',
    mathematicalFormulation: {
      summary:
        'Total impulse of the net force equals the exact change in the particle’s linear momentum vector.',
      equations: [
        {
          label: 'Impulse–Momentum Theorem',
          latex: '\\vec{J}_{\\text{net}} = \\int_{t_i}^{t_f}\\vec{F}_{\\text{net}}\\,dt = \\vec{p}_f - \\vec{p}_i = \\Delta\\vec{p}',
          context: 'Holds for arbitrary time-varying forces and 3D directions.',
        },
        {
          label: 'Cushioning Tradeoff',
          latex: '\\vec{F}_{\\text{avg}} = \\frac{\\Delta\\vec{p}}{\\Delta t}',
          context: 'Doubling stopping duration $\\Delta t$ for a fixed $\\Delta\\vec{p}$ cuts peak impact force in half.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Adding the impulse vector $\\vec{J}$ to initial momentum $\\vec{p}_i$ produces final momentum $\\vec{p}_f = \\vec{p}_i + \\vec{J}$.',
      diagram: {
        kind: 'mom-impulse-theorem',
        caption: 'Net impulse J shifts momentum from pᵢ to pf = pᵢ + J.',
      },
    },
    workedExample: {
      title: 'Baseball Pitch Reversal',
      problem:
        'A $0.145\\text{ kg}$ baseball approaches a bat at $-40\\text{ m/s}$ and leaves at $+50\\text{ m/s}$ after $1.5\\text{ ms}$ of contact. Find the impulse and average force from the bat.',
      given: ['m = 0.145\\text{ kg}', 'v_i = -40\\text{ m/s}', 'v_f = +50\\text{ m/s}', '\\Delta t = 1.5\\times 10^{-3}\\text{ s}'],
      steps: [
        {
          explanation: 'Compute $\\Delta p_x = m(v_f - v_i)$.',
          math: 'J_x = \\Delta p_x = 0.145\\bigl(50 - (-40)\\bigr) = 13.05\\text{ N}\\cdot\\text{s}',
        },
        {
          explanation: 'Divide by contact duration to find average bat force.',
          math: 'F_{\\text{avg}} = \\frac{13.05}{1.5\\times 10^{-3}} = 8700\\text{ N}',
        },
      ],
      answer: '$J_x = +13.1\\text{ N}\\cdot\\text{s}$ and $F_{\\text{avg}} = 8700\\text{ N}$.',
    },
    simulationId: 'momentum-impulse-conservation',
    checkYourUnderstanding: {
      prompt: 'A $70\\text{ kg}$ jumper lands stiff-legged in $0.02\\text{ s}$ vs. bending knees to stop in $0.20\\text{ s}$ from the same impact speed. How does bending knees affect the average ground force?',
      options: ['It stays identical', 'It decreases by a factor of 10', 'It increases by a factor of 10', 'It cuts Δp in half'],
      correctIndex: 1,
      explanation: 'Since $\\Delta p$ is fixed by impact speed, increasing $\\Delta t$ tenfold reduces $F_{\\text{avg}} = \\Delta p / \\Delta t$ by a factor of $10$.',
    },
    keywords: ['8.3', 'impulse-momentum theorem', 'airbag', 'impact force', 'delta p'],
  },
  {
    id: 'conservation-of-linear-momentum',
    chapterId: 'momentum',
    order: 4,
    sectionNumber: '8.4',
    title: 'Conservation of linear momentum',
    shortDescription:
      'Prove that total system momentum $\\vec{P} = \\sum \\vec{p}_i$ remains constant whenever $\\vec{F}_{\\text{ext,net}} = \\vec{0}$.',
    conceptIntro:
      'Whenever two or more bodies push, pull, collide, or explode without net external interference, internal action–reaction forces cancel pairwise so the total momentum of the combined system cannot change.',
    physicalInterpretation:
      'Even if internal forces are extraordinarily complicated—like chemical explosives or tangled springs—$\\vec{F}_{12} + \\vec{F}_{21} = \\vec{0}$ guarantees that every gain in momentum by one part is exactly balanced by an opposite momentum change in the rest.',
    mathematicalFormulation: {
      summary:
        'Summing $\\vec{F}_i = d\\vec{p}_i/dt$ over all $N$ particles eliminates internal pairs, leaving only net external force.',
      equations: [
        {
          label: 'System Momentum Rate',
          latex: '\\frac{d\\vec{P}}{dt} = \\frac{d}{dt}\\sum_{i=1}^N \\vec{p}_i = \\vec{F}_{\\text{ext,net}}',
          context: 'All internal forces cancel strictly by Newton’s Third Law.',
        },
        {
          label: 'Conservation Law',
          latex: '\\vec{F}_{\\text{ext,net}} = \\vec{0} \\implies \\vec{P}_i = \\vec{P}_f \\quad \\left(\\sum m_j\\vec{v}_{j,i} = \\sum m_j\\vec{v}_{j,f}\\right)',
          context: 'Applies component-by-component: if $F_{\\text{ext},x} = 0$, $P_x$ is conserved even when gravity acts in $y$.',
        },
      ],
    },
    visualExplanation: {
      description:
        'An isolated two-cart system preserves $\\vec{P}_{\\text{tot}} = \\vec{p}_1 + \\vec{p}_2$ before and after internal springs or collisions exchange momentum.',
      diagram: {
        kind: 'mom-conservation',
        caption: 'Internal action-reaction impulses sum to zero, keeping Ptot unchanged.',
      },
    },
    workedExample: {
      title: 'Ice Skater Recoil',
      problem:
        'A $60\\text{ kg}$ skater standing at rest on frictionless ice throws a $3.0\\text{ kg}$ medicine ball forward at $+8.0\\text{ m/s}$. Find the skater’s recoil velocity.',
      given: ['m_s = 60\\text{ kg}', 'm_b = 3.0\\text{ kg}', 'v_{b,f} = +8.0\\text{ m/s}', 'P_i = 0'],
      steps: [
        {
          explanation: 'Set initial horizontal momentum equal to final total horizontal momentum.',
          math: '0 = m_s v_{s,f} + m_b v_{b,f}',
        },
        {
          explanation: 'Solve for $v_{s,f}$.',
          math: 'v_{s,f} = -\\frac{m_b v_{b,f}}{m_s} = -\\frac{3.0(8.0)}{60} = -0.40\\text{ m/s}',
        },
      ],
      answer: '$0.40\\text{ m/s}$ backward (opposite the throw).',
    },
    simulationId: 'momentum-impulse-conservation',
    checkYourUnderstanding: {
      prompt: 'A firecracker launched into the air bursts near its apex in the presence of vertical gravity. Which quantity is conserved across the instant of explosion?',
      options: [
        'Total kinetic energy',
        'Total linear momentum across the brief explosion',
        'Speed of every fragment',
        'Individual momentum of each piece',
      ],
      correctIndex: 1,
      explanation: 'Over the brief instant $\\Delta t \\to 0$, external impulse $Mg\\Delta t \\to 0$ compared to explosive forces, conserving $\\vec{P}$; kinetic energy increases from chemical energy.',
    },
    keywords: ['8.4', 'conservation of linear momentum', 'recoil', 'isolated system', 'internal forces'],
  },
  {
    id: 'center-of-mass',
    chapterId: 'momentum',
    order: 5,
    sectionNumber: '8.5',
    title: 'Center of mass',
    shortDescription:
      'Locate the mass-weighted average position $\\vec{R}_{\\text{CM}} = \\frac{1}{M}\\sum m_i\\vec{r}_i$ (or $\\frac{1}{M}\\int \\vec{r}\\,dm$) of any system.',
    conceptIntro:
      'Even when a wrench tumbles awkwardly through the air, one special mass-weighted balance point—its center of mass—traces a clean textbook parabola as if every gram of the wrench were concentrated there.',
    physicalInterpretation:
      'The center of mass sits closer to heavier regions and can lie outside solid material (such as the center of a hollow ring or inside a bent boomerang). Symmetrical uniform bodies place their CM right at their geometric center.',
    mathematicalFormulation: {
      summary:
        'Compute $\\vec{R}_{\\text{CM}}$ by taking the mass-weighted mean of discrete particles or integrating $dm = \\rho\\,dV$ across continuous bodies.',
      equations: [
        {
          label: 'Discrete Particle System',
          latex: '\\vec{R}_{\\text{CM}} = \\frac{1}{M}\\sum_{i=1}^N m_i\\vec{r}_i, \\quad M = \\sum_{i=1}^N m_i',
          context: 'Applies separately to $X_{\\text{CM}}$, $Y_{\\text{CM}}$, and $Z_{\\text{CM}}$.',
        },
        {
          label: 'Continuous Body Integral',
          latex: '\\vec{R}_{\\text{CM}} = \\frac{1}{M}\\int \\vec{r}\\,dm',
          context: 'Replaces sums with integrals using linear, surface, or volume density.',
        },
      ],
    },
    visualExplanation: {
      description:
        'A light mass $m_1$ and heavy mass $3m_1$ place their center of mass three times closer to the heavier body along the line connecting them.',
      diagram: {
        kind: 'mom-center-of-mass',
        caption: 'Mass-weighted balance point Rcm sits 3× closer to 3m₁ than to m₁.',
      },
    },
    workedExample: {
      title: 'Two-Mass System on a Coordinate Axis',
      problem:
        'A $2.0\\text{ kg}$ sphere rests at $x_1 = 1.0\\text{ m}$ and a $6.0\\text{ kg}$ sphere rests at $x_2 = 5.0\\text{ m}$. Locate $X_{\\text{CM}}$.',
      given: ['m_1 = 2.0\\text{ kg},\\; x_1 = 1.0\\text{ m}', 'm_2 = 6.0\\text{ kg},\\; x_2 = 5.0\\text{ m}'],
      steps: [
        {
          explanation: 'Sum mass-position products and divide by total mass $M = 8.0\\text{ kg}$.',
          math: 'X_{\\text{CM}} = \\frac{2.0(1.0) + 6.0(5.0)}{2.0 + 6.0} = \\frac{32.0}{8.0} = 4.0\\text{ m}',
        },
      ],
      answer: '$X_{\\text{CM}} = 4.0\\text{ m}$ (distance $1.0\\text{ m}$ from the $6\\text{ kg}$ mass and $3.0\\text{ m}$ from the $2\\text{ kg}$ mass).',
    },
    simulationId: 'momentum-center-of-mass',
    checkYourUnderstanding: {
      prompt: 'If you double the mass of object 2 while keeping both positions fixed, how does the center of mass shift?',
      options: [
        'It shifts toward object 1',
        'It shifts closer to object 2',
        'It stays at the midpoint',
        'It moves perpendicular to the line joining them',
      ],
      correctIndex: 1,
      explanation: 'Increasing $m_2$ increases its weight in the mass-weighted average, pulling $\\vec{R}_{\\text{CM}}$ closer to $\\vec{r}_2$.',
    },
    keywords: ['8.5', 'center of mass', 'weighted average', 'continuous integral', 'R_CM'],
  },
  {
    id: 'motion-of-the-center-of-mass',
    chapterId: 'momentum',
    order: 6,
    sectionNumber: '8.6',
    title: 'Motion of the center of mass',
    shortDescription:
      'Relate total momentum to center-of-mass velocity via $\\vec{P} = M\\vec{V}_{\\text{CM}}$ and govern it with $\\vec{F}_{\\text{ext,net}} = M\\vec{A}_{\\text{CM}}$.',
    conceptIntro:
      'Differentiating the center-of-mass definition once reveals that total system momentum is simply total mass times center-of-mass velocity; differentiating twice gives Newton’s Second Law for the entire system.',
    physicalInterpretation:
      'If a projectile shell bursts mid-flight, fragments fly apart violently—yet their center of mass keeps gliding along the exact original parabola until fragments hit the ground. Likewise, a person walking inside a frictionless boat shifts the boat backward so $X_{\\text{CM}}$ never budges.',
    mathematicalFormulation: {
      summary:
        'Only net external forces accelerate the center of mass; internal forces produce zero net effect on $\\vec{V}_{\\text{CM}}$ or $\\vec{A}_{\\text{CM}}$.',
      equations: [
        {
          label: 'Total Momentum & CM Velocity',
          latex: '\\vec{P} = \\sum_i m_i\\vec{v}_i = M\\vec{V}_{\\text{CM}}',
          context: 'Total momentum equals total mass moving at the CM velocity.',
        },
        {
          label: 'System Equation of Motion',
          latex: '\\vec{F}_{\\text{ext,net}} = M\\vec{A}_{\\text{CM}}',
          context: 'When $\\vec{F}_{\\text{ext,net}} = \\vec{0}$, $\\vec{V}_{\\text{CM}}$ stays strictly constant.',
        },
      ],
    },
    visualExplanation: {
      description:
        'After an internal mid-air burst, fragments diverge symmetrically around the unperturbed parabolic track of $\\vec{R}_{\\text{CM}}$.',
      diagram: {
        kind: 'mom-cm-motion',
        caption: 'Internal explosion changes individual paths while CM continues on its smooth parabola.',
      },
    },
    workedExample: {
      title: 'Walking Across a Frictionless Canoe',
      problem:
        'A $60\\text{ kg}$ paddler stands at the rear of a $30\\text{ kg}$, $3.0\\text{ m}$ uniform canoe resting on still water and walks $3.0\\text{ m}$ to the front. How far does the canoe drift relative to the water?',
      given: ['m_p = 60\\text{ kg}', 'm_c = 30\\text{ kg}', '\\Delta x_{p/c} = +3.0\\text{ m}', 'F_{\\text{ext},x} = 0'],
      steps: [
        {
          explanation: 'Set $\\Delta X_{\\text{CM}} = 0$ with canoe displacement $\\Delta x_c$ and person displacement $\\Delta x_p = \\Delta x_c + 3.0$.',
          math: 'm_p(\\Delta x_c + 3.0) + m_c\\Delta x_c = 0',
        },
        {
          explanation: 'Solve for $\\Delta x_c$.',
          math: '(60 + 30)\\Delta x_c = -60(3.0) \\implies \\Delta x_c = -2.0\\text{ m}',
        },
      ],
      answer: 'The canoe slides $2.0\\text{ m}$ backward while the paddler advances $1.0\\text{ m}$ relative to the water.',
    },
    simulationId: 'momentum-center-of-mass',
    checkYourUnderstanding: {
      prompt: 'An isolated rocket coasting in deep space at $100\\text{ m/s}$ fires internal explosive bolts that split its upper stage forward. What happens to $\\vec{V}_{\\text{CM}}$ of the combined two stages?',
      options: [
        'It speeds up',
        'It drops to zero',
        'It stays strictly at 100 m/s',
        'It reverses direction',
      ],
      correctIndex: 2,
      explanation: 'With zero external force, $\\vec{A}_{\\text{CM}} = \\vec{0}$, so $\\vec{V}_{\\text{CM}}$ remains constant regardless of internal separation.',
    },
    keywords: ['8.6', 'motion of center of mass', 'P = M V_cm', 'F_ext = M A_cm', 'canoe'],
  },
  {
    id: 'center-of-mass-reference-frame',
    chapterId: 'momentum',
    order: 7,
    sectionNumber: '8.7',
    title: 'Center-of-mass reference frame',
    shortDescription:
      'Transform into the zero-momentum CM frame where $\\vec{P}\'=\\vec{0}$ and kinetic energy splits cleanly as $K = K_{\\text{CM}} + K_{\\text{rel}}$.',
    conceptIntro:
      'Any collision looks complicated in a laboratory frame where both objects drift across the room. Shifting to an inertial observer riding along at $\\vec{V}_{\\text{CM}}$ strips away overall drift so total momentum vanishes identically.',
    physicalInterpretation:
      'In the CM frame, two colliding bodies always approach head-on with equal and opposite momenta ($\\vec{p}_1\' = -\\vec{p}_2\'$). In an elastic collision in the CM frame, each speed stays unchanged and directions simply reverse or rotate. Moreover, $K_{\\text{CM}} = \\tfrac{1}{2}M V_{\\text{CM}}^2$ is locked in by momentum conservation and cannot be converted into heat!',
    mathematicalFormulation: {
      summary:
        'Velocity transformation $\\vec{v}_i\' = \\vec{v}_i - \\vec{V}_{\\text{CM}}$ yields $\\sum \\vec{p}_i\' = \\vec{0}$ and König’s kinetic energy decomposition.',
      equations: [
        {
          label: 'CM-Frame Velocities & Zero Momentum',
          latex: '\\vec{v}_i\' = \\vec{v}_i - \\vec{V}_{\\text{CM}}, \\quad \\sum_i m_i\\vec{v}_i\' = \\vec{0}',
          context: 'Two particles in CM frame carry equal and opposite momenta.',
        },
        {
          label: 'Kinetic Energy Decomposition',
          latex: 'K_{\\text{lab}} = \\frac{1}{2}M V_{\\text{CM}}^2 + \\frac{1}{2}\\mu v_{\\text{rel}}^2 = K_{\\text{CM}} + K_{\\text{rel}}',
          context: 'Reduced mass $\\mu = \\frac{m_1 m_2}{m_1 + m_2}$ holds all energy available for deformation or heat.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Comparing the Lab frame and CM frame side-by-side highlights how shifting by $-\\vec{V}_{\\text{CM}}$ balances momenta $\\vec{p}_1\' = -\\vec{p}_2\'$.',
      diagram: {
        kind: 'mom-cm-frame',
        caption: 'Shifting into the CM frame cancels total momentum (P′ = 0).',
      },
    },
    workedExample: {
      title: 'Maximum Energy Available to Heat in a Collision',
      problem:
        'A $2.0\\text{ kg}$ puck moving at $6.0\\text{ m/s}$ collides with a stationary $4.0\\text{ kg}$ puck. Find $K_{\\text{CM}}$ and the maximum kinetic energy $K_{\\text{rel}}$ that could be dissipated.',
      given: ['m_1 = 2.0\\text{ kg},\\; v_1 = 6.0\\text{ m/s}', 'm_2 = 4.0\\text{ kg},\\; v_2 = 0'],
      steps: [
        {
          explanation: 'Find $V_{\\text{CM}}$ and reduced mass $\\mu$.',
          math: 'V_{\\text{CM}} = \\frac{2.0(6.0)}{6.0} = 2.0\\text{ m/s}, \\quad \\mu = \\frac{2.0(4.0)}{6.0} = \\frac{4}{3}\\text{ kg}',
        },
        {
          explanation: 'Compute $K_{\\text{CM}}$ and $K_{\\text{rel}}$ (noting $K_{\\text{lab}} = 36\\text{ J}$).',
          math: 'K_{\\text{CM}} = \\tfrac{1}{2}(6.0)(2.0)^2 = 12\\text{ J}, \\quad K_{\\text{rel}} = \\tfrac{1}{2}\\left(\\tfrac{4}{3}\\right)(6.0)^2 = 24\\text{ J}',
        },
      ],
      answer: '$K_{\\text{CM}} = 12\\text{ J}$ (cannot be lost) and $K_{\\text{rel}} = 24\\text{ J}$ (maximum convertible to heat).',
    },
    simulationId: 'momentum-center-of-mass',
    checkYourUnderstanding: {
      prompt: 'In an isolated two-body collision, why can 100% of the lab-frame kinetic energy NEVER be lost to heat unless $\\vec{P}_{\\text{tot}} = \\vec{0}$?',
      options: [
        'Because mass always increases',
        'Because $K_{\\text{CM}} = P_{\\text{tot}}^2/(2M)$ must remain intact to conserve total momentum',
        'Because friction reverses time',
        'Because $V_{\\text{CM}}$ drops to zero after sticking',
      ],
      correctIndex: 1,
      explanation: 'Momentum conservation locks $V_{\\text{CM}}$ unchanged, forcing the system to retain at least $K_{\\text{CM}} = \\tfrac{1}{2}M V_{\\text{CM}}^2$.',
    },
    keywords: ['8.7', 'center-of-mass reference frame', 'reduced mass', 'Konig theorem', 'CM frame'],
  },
  {
    id: 'collisions-and-impact',
    chapterId: 'momentum',
    order: 8,
    sectionNumber: '8.8',
    title: 'Collisions and impact',
    shortDescription:
      'Analyze brief, intense interactions using the impulse approximation where internal contact forces dwarf external forces.',
    conceptIntro:
      'A collision is a short-duration event during which two or more bodies exert strong contact (or field) forces on one another, rapidly exchanging momentum through compression and restitution.',
    physicalInterpretation:
      'Because impact durations $\\Delta t$ are typically milliseconds, external forces like gravity or weak drag deliver negligible impulse during contact—allowing momentum conservation across the impact even on non-isolated tracks.',
    mathematicalFormulation: {
      summary:
        'Internal contact forces split into compression (up to maximum deformation when relative velocity vanishes) and restitution (spring-back).',
      equations: [
        {
          label: 'Impulse Approximation',
          latex: '\\left|\\int_{\\Delta t}\\vec{F}_{\\text{int}}\\,dt\\right| \\gg \\left|\\int_{\\Delta t}\\vec{F}_{\\text{ext}}\\,dt\\right| \\implies \\vec{P}_{\\text{before}} \\approx \\vec{P}_{\\text{after}}',
          context: 'Justifies treating collisions as momentarily isolated across brief impact intervals.',
        },
        {
          label: 'Compression vs. Restitution Impulses',
          latex: '\\vec{J}_{\\text{total}} = \\vec{J}_{\\text{comp}} + \\vec{J}_{\\text{rest}}',
          context: 'Ratio $J_{\\text{rest}}/J_{\\text{comp}}$ recovers the coefficient of restitution $e$.',
        },
      ],
    },
    visualExplanation: {
      description:
        'During brief impact, equal and opposite contact forces deform both bodies into maximum compression before spring-back.',
      diagram: {
        kind: 'mom-collisions-impact',
        caption: 'Compression and restitution contact pairs satisfy F₁₂ = −F₂₁ across brief Δt.',
      },
    },
    workedExample: {
      title: 'When Does the Impulse Approximation Hold?',
      problem:
        'A $2.0\\text{ kg}$ stone falling at $10\\text{ m/s}$ hits a $6.0\\text{ kg}$ steel plate resting on soft foam and rebounds in $\\Delta t = 0.005\\text{ s}$. Compare the gravitational impulse on the stone to its momentum change if it stops momentarily.',
      given: ['m = 2.0\\text{ kg}', 'v = 10\\text{ m/s}', '\\Delta t = 0.005\\text{ s}', 'g = 9.8\\text{ m/s}^2'],
      steps: [
        {
          explanation: 'Compute momentum change and gravitational impulse during contact.',
          math: '|\\Delta p| = 2.0(10) = 20\\text{ N}\\cdot\\text{s}, \\quad |J_g| = mg\\Delta t = 19.6(0.005) = 0.098\\text{ N}\\cdot\\text{s}',
        },
      ],
      answer: 'Gravity contributes under $0.5\\%$ of the impact impulse ($0.098$ vs. $20\\text{ N}\\cdot\\text{s}$), validating momentum conservation across the impact.',
    },
    simulationId: 'momentum-collisions-1d2d',
    checkYourUnderstanding: {
      prompt: 'At the exact instant of maximum compression during a head-on collision between two carts, what is true of their velocities?',
      options: [
        'Both carts have zero velocity',
        'Both carts have the exact same velocity, equal to $V_{\\text{CM}}$',
        'Cart 1 has already rebounded backward',
        'Kinetic energy is at its maximum',
      ],
      correctIndex: 1,
      explanation: 'Deformation stops increasing precisely when relative velocity $v_1 - v_2 = 0$, meaning both carts momentarily move together at $V_{\\text{CM}}$.',
    },
    keywords: ['8.8', 'collisions', 'impact', 'impulse approximation', 'compression phase'],
  },
  {
    id: 'elastic-collisions',
    chapterId: 'momentum',
    order: 9,
    sectionNumber: '8.9',
    title: 'Elastic collisions',
    shortDescription:
      'Solve collisions where both total linear momentum $\\vec{P}$ and total mechanical kinetic energy $K$ are conserved ($\\Delta K = 0$).',
    conceptIntro:
      'Hard steel ball bearings, billiard balls, and atomic scattering approach the ideal elastic limit where stored compression energy rebounds completely without turning into heat or permanent dents.',
    physicalInterpretation:
      'Combining momentum conservation and kinetic energy conservation in 1D forces the relative speed of separation to equal the relative speed of approach ($v_{2f} - v_{1f} = v_{1i} - v_{2i}$), making velocities easy to solve linearly!',
    mathematicalFormulation: {
      summary:
        'Simultaneous conservation of $\\vec{P}$ and $K$ yields a linear relative-velocity reversal condition in 1D.',
      equations: [
        {
          label: 'Conservation Laws (Elastic)',
          latex: 'm_1\\vec{v}_{1i} + m_2\\vec{v}_{2i} = m_1\\vec{v}_{1f} + m_2\\vec{v}_{2f}, \\quad \\tfrac{1}{2}m_1 v_{1i}^2 + \\tfrac{1}{2}m_2 v_{2i}^2 = \\tfrac{1}{2}m_1 v_{1f}^2 + \\tfrac{1}{2}m_2 v_{2f}^2',
          context: 'Zero mechanical energy is lost to heat, sound, or permanent deformation.',
        },
        {
          label: '1D Relative Speed Condition',
          latex: 'v_{1i} - v_{2i} = -(v_{1f} - v_{2f})',
          context: 'Replaces the quadratic kinetic energy equation with a simple linear relation.',
        },
      ],
    },
    visualExplanation: {
      description:
        'When equal masses $m_1 = m_2$ collide elastically head-on with target at rest, the incoming ball stops dead and transfers $100\\%$ of its velocity to the target.',
      diagram: {
        kind: 'mom-elastic-collision',
        caption: 'Equal-mass head-on elastic collision swaps velocities completely (ΔK = 0).',
      },
    },
    workedExample: {
      title: 'Elastic Collision Between Unequal Gliders',
      problem:
        'A $2.0\\text{ kg}$ glider moving at $+6.0\\text{ m/s}$ hits a stationary $4.0\\text{ kg}$ glider elastically on an air track. Find both final velocities.',
      given: ['m_1 = 2.0\\text{ kg},\\; v_{1i} = 6.0\\text{ m/s}', 'm_2 = 4.0\\text{ kg},\\; v_{2i} = 0'],
      steps: [
        {
          explanation: 'Use the 1D elastic target-at-rest formulas.',
          math: 'v_{1f} = \\frac{m_1 - m_2}{m_1 + m_2}v_{1i} = \\frac{2 - 4}{6}(6.0) = -2.0\\text{ m/s}',
        },
        {
          explanation: 'Find $v_{2f}$ and check $K_f = K_i = 36\\text{ J}$.',
          math: 'v_{2f} = \\frac{2m_1}{m_1 + m_2}v_{1i} = \\frac{4}{6}(6.0) = +4.0\\text{ m/s}',
        },
      ],
      answer: '$v_{1f} = -2.0\\text{ m/s}$ (rebounds) and $v_{2f} = +4.0\\text{ m/s}$ forward.',
    },
    simulationId: 'momentum-collisions-1d2d',
    checkYourUnderstanding: {
      prompt: 'Glider A ($m$) moving at $+5\\text{ m/s}$ collides elastically head-on with an identical Glider B ($m$) moving at $-3\\text{ m/s}$. What are their final velocities?',
      options: [
        'Both move at +1 m/s',
        'A moves at −3 m/s and B moves at +5 m/s',
        'A stops and B moves at +2 m/s',
        'A moves at +3 m/s and B moves at −5 m/s',
      ],
      correctIndex: 1,
      explanation: 'In any 1D head-on elastic collision between equal masses ($m_1 = m_2$), the two bodies simply exchange velocities.',
    },
    keywords: ['8.9', 'elastic collision', 'kinetic energy conserved', 'velocity swap', 'relative velocity'],
  },
  {
    id: 'inelastic-collisions',
    chapterId: 'momentum',
    order: 10,
    sectionNumber: '8.10',
    title: 'Inelastic collisions',
    shortDescription:
      'Analyze collisions where total linear momentum is conserved while mechanical kinetic energy decreases ($K_f < K_i$).',
    conceptIntro:
      'Most macroscopic impacts—dropped tennis balls, car fenders, or colliding hockey pucks—are inelastic: total momentum remains strictly conserved, yet part of the initial kinetic energy dissipates into heat, acoustic waves, and plastic deformation.',
    physicalInterpretation:
      'Inelastic collisions can still rebound apart cleanly; they simply separate slower than they approached ($0 < e < 1$), leaving a positive thermal deficit $\\Delta E_{\\text{th}} = K_i - K_f > 0$.',
    mathematicalFormulation: {
      summary:
        'Momentum conservation holds unconditionally while kinetic energy audits require an explicit thermal loss term.',
      equations: [
        {
          label: 'Momentum vs. Energy Audit',
          latex: '\\vec{P}_i = \\vec{P}_f, \\quad K_i = K_f + \\Delta E_{\\text{th}} \\;(\\Delta E_{\\text{th}} > 0)',
          context: 'Momentum never leaks out of an isolated collision, even when kinetic energy does.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Energy accounting bars illustrate $K_{\\text{final}}$ dropping below $K_{\\text{initial}}$ by the exact amount lost to heat and structural deformation.',
      diagram: {
        kind: 'mom-inelastic-collision',
        caption: 'Momentum stays constant while internal friction and deformation reduce K.',
      },
    },
    workedExample: {
      title: 'Thermal Energy Lost in a Partially Inelastic Impact',
      problem:
        'A $4.0\\text{ kg}$ cart moving at $+5.0\\text{ m/s}$ overtakes and bumps a $2.0\\text{ kg}$ cart moving at $+2.0\\text{ m/s}$. Afterward, the $4.0\\text{ kg}$ cart slows to $+3.5\\text{ m/s}$. Find $v_{2f}$ and the energy lost to heat.',
      given: ['m_1 = 4.0\\text{ kg},\\; v_{1i} = 5.0\\text{ m/s}', 'm_2 = 2.0\\text{ kg},\\; v_{2i} = 2.0\\text{ m/s}', 'v_{1f} = 3.5\\text{ m/s}'],
      steps: [
        {
          explanation: 'Conserve linear momentum to solve for $v_{2f}$.',
          math: '4.0(5.0) + 2.0(2.0) = 4.0(3.5) + 2.0 v_{2f} \\implies 24 = 14 + 2v_{2f} \\implies v_{2f} = 5.0\\text{ m/s}',
        },
        {
          explanation: 'Subtract final kinetic energy from initial kinetic energy.',
          math: 'K_i = 50 + 4 = 54\\text{ J}, \\quad K_f = 24.5 + 25 = 49.5\\text{ J}, \\quad \\Delta E_{\\text{th}} = 4.5\\text{ J}',
        },
      ],
      answer: '$v_{2f} = +5.0\\text{ m/s}$ and $4.5\\text{ J}$ is converted to heat and sound.',
    },
    simulationId: 'momentum-collisions-1d2d',
    checkYourUnderstanding: {
      prompt: 'During an inelastic collision on a frictionless air track, which statement is ALWAYS true?',
      options: [
        'Total kinetic energy is conserved',
        'Total linear momentum is conserved while kinetic energy decreases',
        'The two gliders must stick together',
        'Both gliders come to a complete stop',
      ],
      correctIndex: 1,
      explanation: 'Any isolated inelastic collision conserves $\\vec{P}$ while dissipating some kinetic energy ($\\Delta K < 0$); sticking together is only the extreme case $e = 0$.',
    },
    keywords: ['8.10', 'inelastic collision', 'energy dissipation', 'thermal loss', 'momentum conserved'],
  },
  {
    id: 'perfectly-inelastic-collisions',
    chapterId: 'momentum',
    order: 11,
    sectionNumber: '8.11',
    title: 'Perfectly inelastic collisions',
    shortDescription:
      'Analyze coalescing impacts where colliding bodies stick together and travel at the single shared velocity $\\vec{v}_f = \\vec{V}_{\\text{CM}}$.',
    conceptIntro:
      'Coupling railroad cars, clay blobs squishing together, or a linebacker tackling a runner represent perfectly inelastic collisions: the bodies lock into one combined mass moving at a single shared velocity.',
    physicalInterpretation:
      'Because relative velocity drops to zero ($e = 0$), a perfectly inelastic collision converts the maximum possible fraction of kinetic energy ($100\\%$ of $K_{\\text{rel}}$) into heat and deformation while conserving momentum.',
    mathematicalFormulation: {
      summary:
        'A single momentum balance uniquely determines the common final velocity $\\vec{v}_f$ of the fused mass $m_1 + m_2$.',
      equations: [
        {
          label: 'Common Final Velocity',
          latex: '\\vec{v}_f = \\frac{m_1\\vec{v}_{1i} + m_2\\vec{v}_{2i}}{m_1 + m_2} = \\vec{V}_{\\text{CM}}',
          context: 'No extra energy equation is needed because the bodies share one velocity.',
        },
        {
          label: 'Fractional KE Lost (Target at Rest)',
          latex: '\\frac{\\Delta K_{\\text{lost}}}{K_i} = \\frac{m_2}{m_1 + m_2}',
          context: 'A tiny bullet ($m_1 \\ll m_2$) loses nearly $100\\%$ of its kinetic energy into the heavy block.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Before impact $m_1$ approaches $m_2$; after locking together, the combined mass $m_1 + m_2$ coasts cleanly at $v_f = V_{\\text{CM}}$.',
      diagram: {
        kind: 'mom-perfectly-inelastic',
        caption: 'Sticking together eliminates relative motion, dissipating maximum allowed KE.',
      },
    },
    workedExample: {
      title: 'Coupling Railroad Freight Cars',
      problem:
        'A $12\\,000\\text{ kg}$ boxcar rolling at $4.0\\text{ m/s}$ couples onto a stationary $8\\,000\\text{ kg}$ flatcar. Find their coupled speed and the kinetic energy lost.',
      given: ['m_1 = 12\\,000\\text{ kg},\\; v_{1i} = 4.0\\text{ m/s}', 'm_2 = 8\\,000\\text{ kg},\\; v_{2i} = 0'],
      steps: [
        {
          explanation: 'Compute common coupled velocity $v_f$.',
          math: 'v_f = \\frac{12\\,000(4.0)}{12\\,000 + 8\\,000} = 2.4\\text{ m/s}',
        },
        {
          explanation: 'Compare initial and final kinetic energies.',
          math: 'K_i = \\tfrac{1}{2}(12\\,000)(16) = 96\\text{ kJ}, \\quad K_f = \\tfrac{1}{2}(20\\,000)(5.76) = 57.6\\text{ kJ}, \\quad \\Delta K_{\\text{lost}} = 38.4\\text{ kJ}',
        },
      ],
      answer: '$v_f = 2.4\\text{ m/s}$ with $38.4\\text{ kJ}$ ($40\\%$) dissipated as heat and sound.',
    },
    simulationId: 'momentum-collisions-1d2d',
    checkYourUnderstanding: {
      prompt: 'A $2.0\\text{ kg}$ lump of putty moving at $+6.0\\text{ m/s}$ collides head-on and sticks to an identical $2.0\\text{ kg}$ lump moving at $-6.0\\text{ m/s}$. What fraction of the initial kinetic energy is lost?',
      options: ['0%', '50%', '75%', '100%'],
      correctIndex: 3,
      explanation: 'Initial total momentum is zero, so the stuck pair stops dead ($v_f = 0$, $K_f = 0$), dissipating $100\\%$ of $K_i$.',
    },
    keywords: ['8.11', 'perfectly inelastic', 'stick together', 'e = 0', 'railroad car'],
  },
  {
    id: 'coefficient-of-restitution',
    chapterId: 'momentum',
    order: 12,
    sectionNumber: '8.12',
    title: 'Coefficient of restitution',
    shortDescription:
      'Parameterize elasticity across the entire spectrum $0 \\le e \\le 1$ as the ratio of separation speed to approach speed.',
    conceptIntro:
      'Real impacts sit along a smooth continuum between perfectly sticky ($e = 0$) and ideally bouncy ($e = 1$). Newton’s empirical coefficient of restitution $e$ captures material bounciness in a single dimensionless number.',
    physicalInterpretation:
      'For a ball bouncing vertically off a massive floor, impact speed $\\sqrt{2gh_0}$ and rebound speed $\\sqrt{2gh_1}$ give $e = \\sqrt{h_1/h_0}$, allowing direct measurement from bounce heights alone.',
    mathematicalFormulation: {
      summary:
        'Combining $e$ with linear momentum conservation solves any 1D collision in one unified pair of closed-form formulas.',
      equations: [
        {
          label: 'Coefficient of Restitution Definition',
          latex: 'e = \\frac{v_{2f} - v_{1f}}{v_{1i} - v_{2i}} = \\sqrt{\\frac{h_1}{h_0}} \\quad (0 \\le e \\le 1)',
          context: 'Ratio of normal separation speed to normal approach speed.',
        },
        {
          label: 'General 1D Velocities & Energy Loss',
          latex: 'v_{1f} = \\frac{m_1 v_{1i} + m_2 v_{2i} - m_2 e(v_{1i} - v_{2i})}{m_1 + m_2}, \\quad \\Delta K_{\\text{lost}} = \\frac{1}{2}\\mu(v_{1i} - v_{2i})^2(1 - e^2)',
          context: 'Smoothly bridges perfectly inelastic ($e = 0$) to elastic ($e = 1$).',
        },
      ],
    },
    visualExplanation: {
      description:
        'Dropping a ball from height $h_0$ produces successive rebound peaks $h_1 = e^2 h_0$ and $h_2 = e^4 h_0$ shrinking geometrically.',
      diagram: {
        kind: 'mom-restitution',
        caption: 'Bounce height ratios obey h₁/h₀ = e² directly measuring restitution e.',
      },
    },
    workedExample: {
      title: 'Measuring e from Bounce Height and Finding 1D Rebound',
      problem:
        'A basketball dropped from $2.00\\text{ m}$ rebounds to $1.28\\text{ m}$. Find its coefficient of restitution $e$ and the fraction of kinetic energy lost on the bounce.',
      given: ['h_0 = 2.00\\text{ m}', 'h_1 = 1.28\\text{ m}'],
      steps: [
        {
          explanation: 'Take the square root of the height ratio.',
          math: 'e = \\sqrt{\\frac{h_1}{h_0}} = \\sqrt{\\frac{1.28}{2.00}} = \\sqrt{0.64} = 0.80',
        },
        {
          explanation: 'Compute fractional kinetic energy lost during floor impact.',
          math: '\\frac{\\Delta K_{\\text{lost}}}{K_0} = 1 - e^2 = 1 - 0.64 = 0.36\\;(36\\%)',
        },
      ],
      answer: '$e = 0.80$, losing $36\\%$ of kinetic energy per bounce.',
    },
    simulationId: 'momentum-collisions-1d2d',
    checkYourUnderstanding: {
      prompt: 'If a rubber superball has coefficient of restitution $e = 0.90$ against concrete and is dropped from $1.00\\text{ m}$, to what height does it rebound?',
      options: ['0.90 m', '0.81 m', '0.95 m', '0.72 m'],
      correctIndex: 1,
      explanation: 'Because $v_f = e v_i$ and $h \\propto v^2$, rebound height scales as $h_1 = e^2 h_0 = (0.90)^2(1.00) = 0.81\\text{ m}$.',
    },
    keywords: ['8.12', 'coefficient of restitution', 'bounce height', 'e = sqrt(h1/h0)', 'restitution'],
  },
  {
    id: 'one-dimensional-collisions',
    chapterId: 'momentum',
    order: 13,
    sectionNumber: '8.13',
    title: 'One-dimensional collisions',
    shortDescription:
      'Analyze limiting mass-ratio regimes in collinear head-on impacts: $m_1 = m_2$, heavy-hits-light ($m_1 \\gg m_2$), and light-hits-wall ($m_1 \\ll m_2$).',
    conceptIntro:
      'Head-on collisions along a single straight line reveal dramatic limiting behaviors depending on the mass ratio $m_1/m_2$. One general formula predicts everything from bowling pins flying to ping-pong balls bouncing off walls.',
    physicalInterpretation:
      'When a heavy truck hits a stationary bicycle elastically ($m_1 \\gg m_2$), the truck barely slows while the bicycle launches forward at nearly twice the truck’s speed ($2v_{1i}$). Conversely, when a light ball hits a massive brick wall ($m_1 \\ll m_2$), the wall absorbs momentum while carrying virtually zero kinetic energy, bouncing the ball back at $-ev_{1i}$.',
    mathematicalFormulation: {
      summary:
        'Evaluate the exact 1D collision formulas across all three classic mass-ratio limits with target initially at rest ($v_{2i} = 0$).',
      equations: [
        {
          label: 'Target-at-Rest Solution',
          latex: 'v_{1f} = \\frac{m_1 - e m_2}{m_1 + m_2}v_{1i}, \\quad v_{2f} = \\frac{(1 + e)m_1}{m_1 + m_2}v_{1i}',
          context: 'Shows sign reversal of $v_{1f}$ whenever $m_1 < e m_2$.',
        },
        {
          label: 'Elastic Limiting Regimes ($e = 1$)',
          latex: 'm_1 \\gg m_2 \\implies v_{2f} \\approx 2v_{1i}; \\qquad m_1 \\ll m_2 \\implies v_{1f} \\approx -v_{1i}',
          context: 'Explains why slingshot gravity assists work and why balls bounce off walls.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Contrasting a massive body striking a tiny target ($v_{2f} \\approx 2v_{1i}$) against a tiny particle rebounding off a massive wall ($v_{1f} \\approx -v_{1i}$).',
      diagram: {
        kind: 'mom-1d-collisions',
        caption: 'Mass ratio m₁/m₂ governs forward launch vs. rebound in 1D head-on impacts.',
      },
    },
    workedExample: {
      title: 'Heavy Bat Striking a Light Ball',
      problem:
        'A $10\\text{ kg}$ piston moving at $+3.0\\text{ m/s}$ strikes a tiny $0.10\\text{ kg}$ stationary ball elastically ($e = 1$). Find the ball’s launch speed.',
      given: ['m_1 = 10\\text{ kg},\\; v_{1i} = 3.0\\text{ m/s}', 'm_2 = 0.10\\text{ kg},\\; v_{2i} = 0', 'e = 1'],
      steps: [
        {
          explanation: 'Apply the exact target-at-rest velocity formula for $v_{2f}$.',
          math: 'v_{2f} = \\frac{2(10)}{10 + 0.10}(3.0) = \\frac{60}{10.1} \\approx 5.94\\text{ m/s}',
        },
      ],
      answer: '$5.94\\text{ m/s}$—just under twice the piston’s $3.0\\text{ m/s}$ approach speed.',
    },
    simulationId: 'momentum-collisions-1d2d',
    checkYourUnderstanding: {
      prompt: 'A $1.0\\text{ g}$ ping-pong ball moving at $+12\\text{ m/s}$ collides elastically head-on with a stationary $2000\\text{ kg}$ locomotive. Approximately what is the ping-pong ball’s velocity immediately after impact?',
      options: ['0 m/s', '−12 m/s', '+24 m/s', '−6 m/s'],
      correctIndex: 1,
      explanation: 'In the $m_1 \\ll m_2$ elastic limit, $v_{1f} \\approx -v_{1i} = -12\\text{ m/s}$ while the locomotive gains negligible speed.',
    },
    keywords: ['8.13', 'one-dimensional collisions', 'mass ratio', '2v1', 'wall rebound'],
  },
  {
    id: 'two-dimensional-collisions',
    chapterId: 'momentum',
    order: 14,
    sectionNumber: '8.14',
    title: 'Two-dimensional collisions',
    shortDescription:
      'Solve oblique glancing impacts by enforcing independent momentum conservation along both $x$ and $y$ axes.',
    conceptIntro:
      'Unless two spheres collide squarely center-to-center, the line of centers makes a nonzero impact angle, scattering both particles sideways across a plane—just like pool balls breaking across a billiard table.',
    physicalInterpretation:
      'Aligning the $+x$ axis with the incoming projectile guarantees $P_{y,\\text{initial}} = 0$, so the two outgoing transverse momentum components must balance equally and oppositely ($p_{1f}\\sin\\theta_1 = p_{2f}\\sin\\theta_2$). For equal-mass elastic spheres with one initially at rest, the two exit paths always meet at a crisp $90^\\circ$ right angle!',
    mathematicalFormulation: {
      summary:
        'Planar vector conservation splits cleanly into two scalar equations alongside kinetic energy when elastic.',
      equations: [
        {
          label: '2D Component Momentum Conservation',
          latex: 'm_1 v_{1i} = m_1 v_{1f}\\cos\\theta_1 + m_2 v_{2f}\\cos\\theta_2, \\qquad 0 = m_1 v_{1f}\\sin\\theta_1 - m_2 v_{2f}\\sin\\theta_2',
          context: 'With $x$ along $\\vec{v}_{1i}$ and $m_2$ initially at rest.',
        },
        {
          label: 'Equal-Mass Elastic Right-Angle Law',
          latex: 'm_1 = m_2 \\text{ and } e = 1 \\implies \\theta_1 + \\theta_2 = 90^\\circ',
          context: 'Follows directly from $(\\vec{v}_{1f} + \\vec{v}_{2f})^2 = v_{1i}^2 = v_{1f}^2 + v_{2f}^2$.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Incoming projectile $\\vec{p}_{1i}$ scatters into $\\vec{p}_{1f}$ at $\\theta_1$ above the axis and recoil $\\vec{p}_{2f}$ at $\\theta_2$ below so transverse components cancel.',
      diagram: {
        kind: 'mom-2d-collisions',
        caption: 'Oblique 2D collision conserves px and py independently.',
      },
    },
    workedExample: {
      title: 'Glancing Puck Impact',
      problem:
        'A $1.0\\text{ kg}$ puck sliding along $+x$ at $10\\text{ m/s}$ hits an identical stationary $1.0\\text{ kg}$ puck, deflecting $37^\\circ$ above $+x$ at $8.0\\text{ m/s}$. Find the second puck’s velocity and direction.',
      given: ['m_1 = m_2 = 1.0\\text{ kg}', 'v_{1i} = 10\\text{ m/s}', 'v_{1f} = 8.0\\text{ m/s},\\; \\theta_1 = 37^\\circ'],
      steps: [
        {
          explanation: 'Enforce $x$ and $y$ momentum conservation ($\\cos 37^\\circ = 0.80,\\; \\sin 37^\\circ = 0.60$).',
          math: 'p_{2fx} = 10 - 8.0(0.80) = 3.6\\text{ kg}\\cdot\\text{m/s}, \\quad p_{2fy} = -8.0(0.60) = -4.8\\text{ kg}\\cdot\\text{m/s}',
        },
        {
          explanation: 'Compute magnitude and recoil angle.',
          math: 'v_{2f} = \\sqrt{3.6^2 + 4.8^2} = 6.0\\text{ m/s}, \\quad \\theta_2 = \\operatorname{atan2}(4.8, 3.6) = 53^\\circ \\text{ below }+x',
        },
      ],
      answer: '$v_{2f} = 6.0\\text{ m/s}$ at $53^\\circ$ below $+x$ (note $37^\\circ + 53^\\circ = 90^\\circ$ and $8^2 + 6^2 = 10^2$!).',
    },
    simulationId: 'momentum-collisions-1d2d',
    checkYourUnderstanding: {
      prompt: 'A cue ball strikes an identical stationary 8-ball obliquely in an elastic collision ($e = 1$) and deflects $32^\\circ$ left of its initial path. At what angle right of the initial line does the 8-ball depart?',
      options: ['32°', '45°', '58°', '64°'],
      correctIndex: 2,
      explanation: 'Equal-mass elastic collisions from rest always satisfy $\\theta_1 + \\theta_2 = 90^\\circ$, giving $\\theta_2 = 90^\\circ - 32^\\circ = 58^\\circ$.',
    },
    keywords: ['8.14', 'two-dimensional collisions', 'oblique scattering', '90 degrees', 'billiards'],
  },
  {
    id: 'ballistic-pendulum',
    chapterId: 'momentum',
    order: 15,
    sectionNumber: '8.15',
    title: 'Ballistic pendulum',
    shortDescription:
      'Couple Stage 1 momentum conservation with Stage 2 mechanical energy conservation to determine high projectile speeds from swing height $h$.',
    conceptIntro:
      'Before high-speed electronics existed, engineers measured rifle muzzle speeds with a heavy wooden block hanging on cords: catching the bullet slows the block down to an easily measurable swing height $h$.',
    physicalInterpretation:
      'Why can you NOT set $\\tfrac{1}{2}m v_b^2 = (m + M)gh$ directly? Because embedding the bullet is perfectly inelastic—typically over $95\\%$ of the bullet’s kinetic energy turns immediately into heat and wood splinters during impact! You must use momentum for impact and energy only for the smooth upward swing afterward.',
    mathematicalFormulation: {
      summary:
        'Split the analysis strictly into two sequential stages: impact conservation of $p_x$, followed by swing conservation of $K + U_g$.',
      equations: [
        {
          label: 'Stage 1: Perfectly Inelastic Impact',
          latex: 'm v_b = (m + M) V \\implies V = \\frac{m}{m + M}v_b',
          context: 'Momentum is conserved; mechanical energy is NOT conserved here.',
        },
        {
          label: 'Stage 2: Pendulum Swing & Bullet Speed',
          latex: '\\tfrac{1}{2}(m + M)V^2 = (m + M)gh \\implies v_b = \\frac{m + M}{m}\\sqrt{2gh}',
          context: 'Gravity and cord tension conserve $K + U_g$ after impact ends.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Stage 1 traps bullet $(m, v)$ inside block $M$ at common speed $V$; Stage 2 swings the combined mass smoothly upward by height $h = L(1 - \\cos\\theta_{\\max})$.',
      diagram: {
        kind: 'mom-ballistic-pendulum',
        caption: 'Two-stage ballistic pendulum: momentum across impact, energy during swing.',
      },
    },
    workedExample: {
      title: 'Measuring Bullet Speed from Swing Height',
      problem:
        'A $10\\text{ g}$ bullet embeds in a $1.99\\text{ kg}$ suspended wooden block, causing the pendulum to swing up by $h = 0.20\\text{ m}$ ($g = 9.8\\text{ m/s}^2$). Find the bullet’s impact speed $v_b$.',
      given: ['m = 0.010\\text{ kg}', 'M = 1.99\\text{ kg}', 'h = 0.20\\text{ m}', 'g = 9.8\\text{ m/s}^2'],
      steps: [
        {
          explanation: 'Use Stage 2 energy conservation to find post-impact speed $V$.',
          math: 'V = \\sqrt{2gh} = \\sqrt{2(9.8)(0.20)} = \\sqrt{3.92} \\approx 1.98\\text{ m/s}',
        },
        {
          explanation: 'Use Stage 1 momentum conservation to recover $v_b$.',
          math: 'v_b = \\frac{0.010 + 1.99}{0.010}(1.98) = 200(1.98) = 396\\text{ m/s}',
        },
      ],
      answer: '$v_b = 396\\text{ m/s}$ (with $99.5\\%$ of initial kinetic energy converted to thermal energy inside the block).',
    },
    simulationId: 'momentum-ballistic-rocket',
    checkYourUnderstanding: {
      prompt: 'A bullet embeds in a ballistic pendulum, swinging the block to height $h$. If the same bullet instead bounces elastically backward off a steel plate attached to the same block, what happens to the swing height?',
      options: [
        'Swing height stays the same ($h$)',
        'Swing height decreases because the bullet did not stay inside',
        'Swing height increases dramatically because rebounding transfers nearly twice the impulse',
        'The pendulum does not swing at all',
      ],
      correctIndex: 2,
      explanation: 'Rebounding backward transfers $\\Delta p \\approx 2mv_b$ instead of $mv_b$, nearly doubling $V$ and quadrupling swing height $h \\propto V^2$!',
    },
    keywords: ['8.15', 'ballistic pendulum', 'two-stage', 'bullet', 'momentum then energy'],
  },
  {
    id: 'variable-mass-systems',
    chapterId: 'momentum',
    order: 16,
    sectionNumber: '8.16',
    title: 'Variable-mass systems',
    shortDescription:
      'Analyze systems that continuously gain or eject mass (falling chains, conveyor belts, snowplows, rockets) by tracking a fixed-mass boundary over $dt$.',
    conceptIntro:
      'Be careful applying $\\vec{F} = d(m\\vec{v})/dt = m\\dot{\\vec{v}} + \\dot{m}\\vec{v}$ blindly to an open system—that formula is NOT Galilean invariant! The rock-solid rule is to draw a fixed total mass boundary enclosing both the main body and the infinitesimal chunk $dm$ gained or lost over $dt$.',
    physicalInterpretation:
      'Writing $\\vec{F}_{\\text{ext}} = (\\vec{P}(t + dt) - \\vec{P}(t))/dt$ for that closed fixed-mass parcel naturally yields the relative-velocity thrust/drag term $\\vec{v}_{\\text{rel}}\\,dm/dt$. A hopper pouring sand onto a moving conveyor belt exerts a backward drag impulse because each grain must be accelerated up to belt speed.',
    mathematicalFormulation: {
      summary:
        'Tracking a fixed control mass over $dt$ derives the universal variable-mass equation of motion valid in every inertial frame.',
      equations: [
        {
          label: 'Variable-Mass Equation of Motion',
          latex: 'M\\frac{d\\vec{v}}{dt} = \\vec{F}_{\\text{ext}} + \\vec{v}_{\\text{rel}}\\frac{dM}{dt}',
          context: '$\\vec{v}_{\\text{rel}} = \\vec{u}_{\\text{chunk}} - \\vec{v}$ is the velocity of gained/ejected mass relative to the body.',
        },
        {
          label: 'Conveyor Belt / Sand Accretion Power',
          latex: 'F_{\\text{belt}} = v\\frac{dm}{dt}, \\qquad P_{\\text{motor}} = F_{\\text{belt}} v = v^2\\frac{dm}{dt} = 2\\frac{dK}{dt}',
          context: 'Half the motor power becomes sand kinetic energy and half dissipates in friction.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Enclosing both the main mass $M(t)$ and the freshly ejected element $|dm|$ inside one constant-mass system keeps momentum accounting exact.',
      diagram: {
        kind: 'mom-variable-mass',
        caption: 'Treat M(t) + dm as a fixed closed mass across dt to derive thrust cleanly.',
      },
    },
    workedExample: {
      title: 'Sand Pouring onto a Moving Conveyor Belt',
      problem:
        'Sand falls vertically from a stationary hopper at $4.0\\text{ kg/s}$ onto a horizontal belt moving at constant $v = 2.5\\text{ m/s}$. What horizontal force must the belt motor supply?',
      given: ['\\frac{dm}{dt} = +4.0\\text{ kg/s}', 'v = 2.5\\text{ m/s}', 'u_{\\text{sand},x} = 0'],
      steps: [
        {
          explanation: 'Evaluate horizontal momentum added to incoming sand per second ($v_{\\text{rel},x} = 0 - v = -v$).',
          math: 'F_{\\text{ext},x} = -v_{\\text{rel},x}\\frac{dm}{dt} = v\\frac{dm}{dt} = (2.5)(4.0) = 10\\text{ N}',
        },
      ],
      answer: '$10\\text{ N}$ forward (requiring $25\\text{ W}$ of motor power, $12.5\\text{ W}$ going to KE and $12.5\\text{ W}$ to friction heat).',
    },
    simulationId: 'momentum-ballistic-rocket',
    checkYourUnderstanding: {
      prompt: 'An open railroad coal car coasts frictionlessly at $+6.0\\text{ m/s}$ while heavy rain falls straight vertically into it. What happens to the car’s horizontal speed?',
      options: [
        'It speeds up',
        'It slows down because total horizontal momentum is shared with the added rainwater mass',
        'It stays strictly at 6.0 m/s',
        'It stops instantly',
      ],
      correctIndex: 1,
      explanation: 'Vertical rain brings zero horizontal momentum ($P_x = \\text{const}$), so as mass $M(t)$ grows, $v(t) = P_x / M(t)$ steadily decreases.',
    },
    keywords: ['8.16', 'variable mass', 'conveyor belt', 'sand hopper', 'open system'],
  },
  {
    id: 'rocket-propulsion-equation',
    chapterId: 'momentum',
    order: 17,
    sectionNumber: '8.17',
    title: 'Rocket propulsion and the rocket equation',
    shortDescription:
      'Integrate the variable-mass thrust equation to obtain Tsiolkovsky’s logarithmic rocket equation $\\Delta v = v_{\\text{ex}}\\ln(m_0/m_f)$.',
    conceptIntro:
      'Rockets do not push against air—they push against their own ejected exhaust gas! By conserving momentum between the vehicle and high-speed propellant exiting the nozzle at $v_{\\text{ex}}$, a rocket accelerates smoothly even in the vacuum of deep space.',
    physicalInterpretation:
      'Because rocket mass $m(t)$ drops as fuel burns, constant thrust $F_{\\text{thrust}} = v_{\\text{ex}}|dm/dt|$ produces increasing acceleration until engine cutoff. Notice why orbital launches are multi-stage: each ton of dead tank structure lowers the mass ratio $m_0/m_f$ inside the logarithm.',
    mathematicalFormulation: {
      summary:
        'Setting $\\vec{v}_{\\text{rel}} = -v_{\\text{ex}}\\hat{i}$ with $dm/dt < 0$ gives instantaneous thrust and integrates cleanly to the rocket equation.',
      equations: [
        {
          label: 'Instantaneous Rocket Thrust',
          latex: 'F_{\\text{thrust}} = -v_{\\text{ex}}\\frac{dm}{dt} = v_{\\text{ex}}\\left|\\frac{dm}{dt}\\right|, \\qquad m(t)\\frac{dv}{dt} = F_{\\text{thrust}} - m(t)g',
          context: 'Requires $F_{\\text{thrust}} > m_0 g$ just to lift off a launchpad.',
        },
        {
          label: 'Tsiolkovsky Rocket Equation (Zero Gravity)',
          latex: 'v_f - v_i = v_{\\text{ex}}\\ln\\!\\left(\\frac{m_0}{m_f}\\right)',
          context: 'Speed gain scales linearly with exhaust velocity $v_{\\text{ex}}$ and logarithmically with mass ratio.',
        },
      ],
    },
    visualExplanation: {
      description:
        'A rocket ejecting exhaust at $v_{\\text{ex}}$ experiences forward thrust $-v_{\\text{ex}} dm/dt$, driving $\\Delta v = v_{\\text{ex}}\\ln(m_0/m_f)$ upward along a logarithmic curve.',
      diagram: {
        kind: 'mom-rocket-equation',
        caption: 'Continuous propellant ejection yields steady thrust and logarithmic Δv growth.',
      },
    },
    workedExample: {
      title: 'Deep-Space Probe Burn',
      problem:
        'A $1000\\text{ kg}$ spacecraft starting from rest in deep space burns $632\\text{ kg}$ of propellant at $v_{\\text{ex}} = 3000\\text{ m/s}$ and burn rate $10\\text{ kg/s}$. Find the initial thrust and final speed.',
      given: ['m_0 = 1000\\text{ kg}', 'm_f = 368\\text{ kg}', 'v_{\\text{ex}} = 3000\\text{ m/s}', '|dm/dt| = 10\\text{ kg/s}'],
      steps: [
        {
          explanation: 'Compute constant engine thrust.',
          math: 'F_{\\text{thrust}} = v_{\\text{ex}}\\left|\\frac{dm}{dt}\\right| = 3000(10) = 30\\,000\\text{ N}',
        },
        {
          explanation: 'Apply the Tsiolkovsky rocket equation ($1000/368 \\approx e$).',
          math: '\\Delta v = 3000\\ln\\!\\left(\\frac{1000}{368}\\right) \\approx 3000(1.00) = 3000\\text{ m/s}',
        },
      ],
      answer: '$F_{\\text{thrust}} = 30\\text{ kN}$ and final speed $v_f \\approx 3000\\text{ m/s}$ ($1 - 1/e \\approx 63.2\\%$ fuel mass reaches $v_{\\text{ex}}$).',
    },
    simulationId: 'momentum-ballistic-rocket',
    checkYourUnderstanding: {
      prompt: 'Why can a single-stage rocket in zero gravity actually travel FASTER than its own exhaust speed $v_{\\text{ex}}$?',
      options: [
        'Because exhaust pushes against cosmic dust',
        'Whenever $m_0/m_f > e \\approx 2.718$, $\\ln(m_0/m_f) > 1$ so $\\Delta v > v_{\\text{ex}}$',
        'Because gravity helps accelerate it',
        'It cannot; $\\Delta v$ can never exceed $v_{\\text{ex}}$',
      ],
      correctIndex: 1,
      explanation: 'From $\\Delta v = v_{\\text{ex}}\\ln(m_0/m_f)$, burning more than $63.2\\%$ of initial mass makes $m_0/m_f > e$ and $\\Delta v > v_{\\text{ex}}$.',
    },
    keywords: ['8.17', 'rocket propulsion', 'Tsiolkovsky rocket equation', 'thrust', 'exhaust velocity'],
  },
];
