import type { TopicItem } from '../../../../types/physics';

export const TORQUE_ANGULAR_TOPICS: TopicItem[] = [
  {
    id: 'torque-and-moment-of-force',
    chapterId: 'torque-angular-momentum',
    order: 1,
    sectionNumber: '10.1',
    title: 'Torque and moment of force',
    shortDescription:
      'Quantify the turning effect of a force about an origin or pivot via the cross product $\\vec{\\tau} = \\vec{r} \\times \\vec{F}$ and magnitude $\\tau = rF\\sin\\phi$.',
    conceptIntro:
      'A force alone pushes or pulls an object’s center of mass, but where and at what angle you apply that force determines how strongly it twists the object about a pivot $O$. Torque—also called the moment of force—measures that rotational tendency using the vector cross product of the position vector $\\vec{r}$ (from $O$ to the point of application) and the force $\\vec{F}$.',
    physicalInterpretation:
      'In a 2D plane ($x$-$y$), torque points along the perpendicular $z$-axis: $\\tau_z = r_x F_y - r_y F_x$. Counterclockwise turning tendency is positive ($\\tau_z > 0$, out of the page), while clockwise tendency is negative ($\\tau_z < 0$, into the page). Pushing straight toward or directly away from the pivot ($\\phi = 0^\\circ$ or $180^\\circ$) gives $\\sin\\phi = 0$ and zero torque, whereas pushing perpendicular to the lever ($\\phi = 90^\\circ$) maximizes torque for a given force magnitude.',
    mathematicalFormulation: {
      summary:
        'Torque depends jointly on distance from the pivot, force magnitude, and the sine of the angle between $\\vec{r}$ and $\\vec{F}$.',
      equations: [
        {
          label: 'Vector Definition & Magnitude',
          latex:
            '\\begin{aligned} \\vec{\\tau} &= \\vec{r} \\times \\vec{F} \\\\ |\\vec{\\tau}| &= rF\\sin\\phi = r F_{\\perp} \\end{aligned}',
          context:
            'SI unit is the newton-meter (N·m); note that torque is a turning moment, not work/energy (joules).',
        },
        {
          label: 'Planar z-Component',
          latex: '\\tau_z = x F_y - y F_x',
          context:
            'Gives signed CCW (+) or CW (−) turning sense directly from Cartesian components.',
        },
      ],
    },
    visualExplanation: {
      description:
        'A force $\\vec{F}$ applied at position $\\vec{r}$ relative to pivot $O$ splits into a radial part $F_{\\parallel}$ (no twist) and a tangential part $F_{\\perp} = F\\sin\\phi$ that generates torque $\\vec{\\tau}$.',
      diagram: {
        kind: 'torque-moment-force',
        caption: 'Torque τ = r × F from tangential force component F⊥ = F sin φ.',
      },
    },
    workedExample: {
      title: 'Torque From a Wrench Force',
      problem:
        'A mechanic applies a force of $F = 40\\text{ N}$ at an angle $\\phi = 60^\\circ$ to a wrench handle of length $r = 0.30\\text{ m}$ from the bolt pivot $O$, tending to turn the bolt counterclockwise. Calculate the torque magnitude and signed $z$-component.',
      given: ['r = 0.30\\text{ m}', 'F = 40\\text{ N}', '\\phi = 60^\\circ'],
      steps: [
        {
          explanation: 'Find the tangential force component $F_\\perp = F\\sin\\phi$.',
          math: 'F_\\perp = (40\\text{ N})\\sin 60^\\circ \\approx 34.64\\text{ N}',
        },
        {
          explanation: 'Multiply by lever distance $r$ and assign positive sign for CCW tendency.',
          math: '\\tau_z = +r F_\\perp = (0.30\\text{ m})(34.64\\text{ N}) \\approx +10.4\\text{ N}\\cdot\\text{m}',
        },
      ],
      answer: '$\\tau_z = +10.4\\text{ N}\\cdot\\text{m}$ (counterclockwise, $+\\hat{k}$).',
    },
    simulationId: 'torque-moment-arm',
    checkYourUnderstanding: {
      prompt:
        'A force $\\vec{F} = (0, 12\\text{ N})$ acts at position $\\vec{r} = (0.50\\text{ m}, 0)$ relative to the origin. What is $\\tau_z$?',
      options: ['0 N·m', '+6.0 N·m (CCW)', '−6.0 N·m (CW)', '+24 N·m (CCW)'],
      correctIndex: 1,
      explanation:
        '$\\tau_z = x F_y - y F_x = (0.50)(12) - (0)(0) = +6.0\\text{ N}\\cdot\\text{m}$ counterclockwise.',
    },
    keywords: ['10.1', 'torque', 'moment of force', 'cross product', 'r cross F', 'newton-meter'],
  },
  {
    id: 'moment-arm',
    chapterId: 'torque-angular-momentum',
    order: 2,
    sectionNumber: '10.2',
    title: 'Moment arm',
    shortDescription:
      'Use the perpendicular distance $r_{\\perp} = r\\sin\\phi$ from pivot $O$ to the line of action of $\\vec{F}$ so $\\tau = r_{\\perp} F$ immediately.',
    conceptIntro:
      'Instead of resolving the force vector $\\vec{F}$ into radial and tangential components, you can equivalently project the geometry onto the force’s line of action. The moment arm (or lever arm) $r_{\\perp}$ is the shortest perpendicular distance between the pivot $O$ and the infinite straight line passing along $\\vec{F}$.',
    physicalInterpretation:
      'Sliding a force vector forward or backward along its own line of action never changes its torque about $O$, because $r_{\\perp}$ remains unchanged! That principle explains why pushing near the latch edge of a door beats pushing near the hinges, and why long-handled lug wrenches deliver huge torque from modest human push forces. If the line of action passes straight through the pivot, $r_{\\perp} = 0$ and the torque vanishes.',
    mathematicalFormulation: {
      summary:
        'Moment-arm decomposition pairs the full force $F$ with the perpendicular lever distance $r_{\\perp} = r\\sin\\phi$.',
      equations: [
        {
          label: 'Moment Arm Formula',
          latex:
            '\\begin{aligned} r_{\\perp} &= r\\sin\\phi \\\\ \\tau &= r_{\\perp} F = (r\\sin\\phi)F \\end{aligned}',
          context: 'Identical in value to r(F sin φ), often far simpler on inclined or off-axis diagrams.',
        },
        {
          label: 'Foot of Perpendicular From Origin',
          latex: 'r_{\\perp} = \\frac{|x F_y - y F_x|}{\\sqrt{F_x^2 + F_y^2}}',
          context: 'Measures exact Euclidean distance from pivot O to the extended line of action.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Extending the dashed line of action through $\\vec{F}$ lets us drop a right-angle segment of length $r_{\\perp}$ directly from the pivot $O$.',
      diagram: {
        kind: 'torque-moment-arm',
        caption: 'Line of action of F and perpendicular moment arm r⊥ from pivot O.',
      },
    },
    workedExample: {
      title: 'Door Hinge Torque via Moment Arm',
      problem:
        'A horizontal force $F = 25\\text{ N}$ pushes on a door at a point $0.80\\text{ m}$ from the hinge along a line of action whose perpendicular distance to the hinge is $r_{\\perp} = 0.50\\text{ m}$. Find the torque without knowing the angle explicitly.',
      given: ['F = 25\\text{ N}', 'r_{\\perp} = 0.50\\text{ m}'],
      steps: [
        {
          explanation: 'Multiply the force magnitude directly by the perpendicular moment arm $r_\\perp$.',
          math: '\\tau = r_{\\perp} F = (0.50\\text{ m})(25\\text{ N}) = 12.5\\text{ N}\\cdot\\text{m}',
        },
        {
          explanation: 'Cross-check implied angle: $\\sin\\phi = r_\\perp/r = 0.50/0.80 = 0.625$ ($\\phi \\approx 38.7^\\circ$).',
          math: '\\tau = rF\\sin\\phi = (0.80)(25)(0.625) = 12.5\\text{ N}\\cdot\\text{m}',
        },
      ],
      answer: '$\\tau = 12.5\\text{ N}\\cdot\\text{m}$.',
    },
    simulationId: 'torque-moment-arm',
    checkYourUnderstanding: {
      prompt:
        'If you slide the point where a force $\\vec{F}$ acts straight along the force’s own line of action away from the pivot, what happens to its torque about the pivot?',
      options: [
        'It increases because r increases',
        'It stays exactly the same because r⊥ is unchanged',
        'It decreases to zero',
        'It reverses sign',
      ],
      correctIndex: 1,
      explanation:
        'Increasing $r$ along the line of action decreases $\\sin\\phi$ in exact proportion, keeping the perpendicular distance $r_{\\perp} = r\\sin\\phi$ constant.',
    },
    keywords: ['10.2', 'moment arm', 'lever arm', 'line of action', 'perpendicular distance'],
  },
  {
    id: 'angular-momentum-particle',
    chapterId: 'torque-angular-momentum',
    order: 3,
    sectionNumber: '10.3',
    title: 'Angular momentum of a particle',
    shortDescription:
      'Define a moving particle’s angular momentum $\\vec{L} = \\vec{r} \\times \\vec{p} = m(\\vec{r} \\times \\vec{v})$ about an origin $O$, even along a straight-line path.',
    conceptIntro:
      'Just as torque is the moment of force ($\\vec{r} \\times \\vec{F}$), angular momentum $\\vec{L}$ of a particle is the moment of linear momentum ($\\vec{r} \\times \\vec{p}$). Remarkably, a particle does NOT have to move in a circle to possess angular momentum: any straight-line trajectory whose line of motion misses the origin $O$ carries nonzero constant angular momentum!',
    physicalInterpretation:
      'For a particle moving freely in a straight line at constant velocity $\\vec{v}$, its perpendicular distance $d_{\\perp}$ from origin $O$ to the velocity line never changes, so $L = r p\\sin\\theta = m v d_{\\perp}$ stays strictly constant. Furthermore, the position vector $\\vec{r}$ sweeps area at rate $dA/dt = L/(2m)$, directly linking constant angular momentum to Kepler’s equal-areas law for central forces.',
    mathematicalFormulation: {
      summary:
        'Particle angular momentum depends on position $\\vec{r}$ relative to the chosen reference point $O$ and linear momentum $\\vec{p} = m\\vec{v}$.',
      equations: [
        {
          label: 'Particle Angular Momentum',
          latex:
            '\\begin{aligned} \\vec{L} &= \\vec{r} \\times \\vec{p} = m(\\vec{r} \\times \\vec{v}) \\\\ |\\vec{L}| &= r p \\sin\\theta = m v d_{\\perp} \\end{aligned}',
          context: 'Measured in kg·m²/s (equivalently N·m·s or J·s).',
        },
        {
          label: 'Planar z-Component & Areal Velocity',
          latex:
            '\\begin{aligned} L_z &= m(x v_y - y v_x) \\\\ \\frac{dA}{dt} &= \\frac{|\\vec{L}|}{2m} \\end{aligned}',
          context: 'Equal areas are swept in equal times whenever net torque about O vanishes.',
        },
      ],
    },
    visualExplanation: {
      description:
        'A particle traveling along a straight horizontal track at perpendicular offset $d_{\\perp}$ sweeps equal triangular areas $\\Delta A$ in equal time steps, preserving $L_z = m v d_{\\perp}$.',
      diagram: {
        kind: 'angmom-particle',
        caption: 'Straight-line particle carrying constant angular momentum L = m v d⊥ about O.',
      },
    },
    workedExample: {
      title: 'Angular Momentum of a Straight-Line Particle',
      problem:
        'A $2.0\\text{ kg}$ puck slides along the line $y = +3.0\\text{ m}$ in the $+x$ direction at constant speed $v = 4.0\\text{ m/s}$. Find its angular momentum $L_z$ about the origin $O(0,0)$.',
      given: ['m = 2.0\\text{ kg}', 'y = 3.0\\text{ m}', 'v_x = +4.0\\text{ m/s}', 'v_y = 0'],
      steps: [
        {
          explanation: 'Evaluate $L_z = m(x v_y - y v_x)$ directly in Cartesian coordinates.',
          math: 'L_z = (2.0\\text{ kg})[x(0) - (3.0\\text{ m})(4.0\\text{ m/s})] = -24\\text{ kg}\\cdot\\text{m}^2/\\text{s}',
        },
        {
          explanation: 'Verify using $d_\\perp = 3.0\\text{ m}$ and right-hand rule (clockwise about $O$).',
          math: '|L_z| = m v d_{\\perp} = (2.0)(4.0)(3.0) = 24\\text{ kg}\\cdot\\text{m}^2/\\text{s}\\;(\\text{CW})',
        },
      ],
      answer: '$L_z = -24\\text{ kg}\\cdot\\text{m}^2/\\text{s}$ (clockwise, $-\\hat{k}$), independent of $x$.',
    },
    simulationId: 'torque-particle-origins',
    checkYourUnderstanding: {
      prompt:
        'A particle coasts in a straight line at constant velocity $\\vec{v}$ that passes directly through origin $O$. What is its angular momentum about $O$?',
      options: [
        'Positive and increasing with r',
        'Zero at every point along the line',
        'Nonzero and constant',
        'Infinite at the origin',
      ],
      correctIndex: 1,
      explanation:
        'Since $\\vec{r}$ is parallel or antiparallel to $\\vec{v}$ everywhere along a line through $O$, $d_{\\perp} = 0$ and $\\vec{r} \\times \\vec{p} = \\vec{0}$.',
    },
    keywords: ['10.3', 'angular momentum', 'particle', 'r cross p', 'areal velocity', 'kepler'],
  },
  {
    id: 'angular-momentum-system',
    chapterId: 'torque-angular-momentum',
    order: 4,
    sectionNumber: '10.4',
    title: 'Angular momentum of a system',
    shortDescription:
      'Sum individual particle moments $\\vec{L}_{\\text{tot}} = \\sum \\vec{r}_i \\times \\vec{p}_i$, and simplify for symmetric rigid bodies rotating about a fixed axis to $L_z = I\\omega$.',
    conceptIntro:
      'For a collection of $N$ interacting particles or a continuous rigid body, the total angular momentum about a reference point $O$ is the vector sum of every particle’s angular momentum. Internal action-reaction forces act along the lines joining particle pairs, so their pairwise internal torques cancel identically—leaving only external torques to govern $\\vec{L}_{\\text{tot}}$.',
    physicalInterpretation:
      'When a rigid body rotates about a fixed symmetry axis (or principal axis) at angular velocity $\\omega$, every mass element $m_i$ at perpendicular distance $r_i$ from the axis moves with tangential speed $v_i = \\omega r_i$, giving $L_z = \\sum m_i r_i^2 \\omega = I\\omega$. Notice the direct parallel with linear momentum $p = mv$, where rotational inertia $I = \\sum m_i r_i^2$ replaces mass $m$.',
    mathematicalFormulation: {
      summary:
        'Total system angular momentum sums all particle contributions and reduces to $I\\omega$ for symmetric fixed-axis rotation.',
      equations: [
        {
          label: 'Many-Particle Angular Momentum',
          latex:
            '\\vec{L}_{\\text{tot}} = \\sum_{i=1}^N \\vec{r}_i \\times \\vec{p}_i = \\sum_{i=1}^N m_i(\\vec{r}_i \\times \\vec{v}_i)',
          context: 'Exact for any system of particles, rigid or deformable, about fixed origin O.',
        },
        {
          label: 'Symmetric Rigid Body About Fixed Axis',
          latex: 'L_z = \\left(\\sum_i m_i r_i^2\\right)\\omega = I\\omega',
          context: 'Valid whenever the rotation axis is an axis of symmetry (or principal axis).',
        },
      ],
    },
    visualExplanation: {
      description:
        'Summing $\\vec{r}_i \\times m_i\\vec{v}_i$ over paired particles or mass elements around a rotating flywheel combines into total axial angular momentum $\\vec{L} = I\\vec{\\omega}$.',
      diagram: {
        kind: 'angmom-system',
        caption: 'System sum L = Σ rᵢ × pᵢ reducing to Iω along a symmetry axis.',
      },
    },
    workedExample: {
      title: 'Two-Mass System & Rigid Rotor Angular Momentum',
      problem:
        'Two small spheres of masses $m_1 = 2.0\\text{ kg}$ and $m_2 = 1.0\\text{ kg}$ are fixed on a light rigid rod rotating counterclockwise at $\\omega = 5.0\\text{ rad/s}$ about $O$ at distances $r_1 = 1.0\\text{ m}$ and $r_2 = 2.0\\text{ m}$. Find $I$ and $L_z$.',
      given: ['m_1 = 2.0\\text{ kg}', 'r_1 = 1.0\\text{ m}', 'm_2 = 1.0\\text{ kg}', 'r_2 = 2.0\\text{ m}', '\\omega = 5.0\\text{ rad/s}'],
      steps: [
        {
          explanation: 'Compute moment of inertia $I = m_1 r_1^2 + m_2 r_2^2$.',
          math: 'I = 2.0(1.0)^2 + 1.0(2.0)^2 = 2.0 + 4.0 = 6.0\\text{ kg}\\cdot\\text{m}^2',
        },
        {
          explanation: 'Compute $L_z = I\\omega$ (identical to $m_1 r_1^2\\omega + m_2 r_2^2\\omega$).',
          math: 'L_z = (6.0\\text{ kg}\\cdot\\text{m}^2)(5.0\\text{ rad/s}) = +30\\text{ kg}\\cdot\\text{m}^2/\\text{s}',
        },
      ],
      answer: '$I = 6.0\\text{ kg}\\cdot\\text{m}^2$ and $L_z = +30\\text{ kg}\\cdot\\text{m}^2/\\text{s}$.',
    },
    simulationId: 'torque-particle-origins',
    checkYourUnderstanding: {
      prompt:
        'Why do internal forces between particles in a system NOT change the system’s total angular momentum $\\vec{L}_{\\text{tot}}$?',
      options: [
        'Internal forces always have zero magnitude',
        'Internal forces always point along the z-axis',
        'Action-reaction pairs are equal, opposite, and collinear, so their pairwise torques cancel',
        'Internal forces only change rotational inertia',
      ],
      correctIndex: 2,
      explanation:
        'Under the strong form of Newton’s Third Law, $\\vec{F}_{ij} = -\\vec{F}_{ji}$ acts along $\\vec{r}_i - \\vec{r}_j$, so $(\\vec{r}_i - \\vec{r}_j) \\times \\vec{F}_{ij} = \\vec{0}$ and internal torques cancel identically.',
    },
    keywords: ['10.4', 'system angular momentum', 'moment of inertia', 'I omega', 'internal torques'],
  },
  {
    id: 'torque-angular-momentum-theorem',
    chapterId: 'torque-angular-momentum',
    order: 5,
    sectionNumber: '10.5',
    title: 'Torque-angular momentum theorem',
    shortDescription:
      'Relate net external torque to the time rate of change of angular momentum: $\\vec{\\tau}_{\\text{net,ext}} = d\\vec{L}/dt$ (which yields $\\tau_{\\text{net}} = I\\alpha$ for constant $I$).',
    conceptIntro:
      'Differentiating $\\vec{L} = \\vec{r} \\times \\vec{p}$ with respect to time using the product rule gives $\\vec{v} \\times m\\vec{v} + \\vec{r} \\times \\vec{F}$. Because $\\vec{v} \\times \\vec{v} = \\vec{0}$, the first term vanishes identically, leaving Newton’s rotational second law in its cleanest, most general form: net external torque equals the rate of change of angular momentum.',
    physicalInterpretation:
      'Notice how $\\vec{\\tau}_{\\text{net,ext}} = d\\vec{L}/dt$ mirrors $\\vec{F}_{\\text{net,ext}} = d\\vec{p}/dt$ term for term. Even when rotational inertia $I(t)$ changes with time (as when mass shifts inward on a turntable), $\\tau_{\\text{net}} = d(I\\omega)/dt = I\\alpha + \\omega\\,dI/dt$ still holds! When $I$ is constant, it reduces immediately to the familiar rigid-body law $\\tau_{\\text{net}} = I\\alpha$.',
    mathematicalFormulation: {
      summary:
        'Net external torque drives the instantaneous rate of change of total angular momentum about a fixed origin or the center of mass.',
      equations: [
        {
          label: 'General Rotational Second Law',
          latex:
            '\\begin{aligned} \\frac{d\\vec{L}}{dt} &= \\frac{d\\vec{r}}{dt}\\times\\vec{p} + \\vec{r}\\times\\frac{d\\vec{p}}{dt} \\\\ \\vec{\\tau}_{\\text{net,ext}} &= \\frac{d\\vec{L}}{dt} \\end{aligned}',
          context: 'Holds about any fixed inertial origin O or the system center of mass CM (even if CM accelerates).',
        },
        {
          label: 'Rigid Body Specialization (Constant I)',
          latex: '\\tau_{\\text{net},z} = I\\alpha = I\\frac{d\\omega}{dt}',
          context: 'Direct rotational analog of F = ma when mass distribution about the axis stays rigid.',
        },
      ],
    },
    visualExplanation: {
      description:
        'A net external torque $\\vec{\\tau}_{\\text{ext}}$ tilts or grows the angular momentum vector $\\vec{L}(t)$ along the slope $d\\vec{L}/dt = \\vec{\\tau}_{\\text{ext}}$.',
      diagram: {
        kind: 'angmom-torque-theorem',
        caption: 'Net external torque τ_ext sets the slope dL/dt on the L(t) curve.',
      },
    },
    workedExample: {
      title: 'Torque From Time-Varying Angular Momentum',
      problem:
        'A rotor has angular momentum $L_z(t) = (4.0t^2 - 3.0t + 6.0)\\text{ kg}\\cdot\\text{m}^2/\\text{s}$. Find the net external torque acting on the rotor at $t = 2.0\\text{ s}$, and find the instant when $\\tau_{\\text{net},z} = 0$.',
      given: ['L_z(t) = 4.0t^2 - 3.0t + 6.0'],
      steps: [
        {
          explanation: 'Differentiate $L_z(t)$ to find $\\tau_{\\text{net},z}(t) = dL_z/dt$.',
          math: '\\tau_{\\text{net},z}(t) = \\frac{d}{dt}(4.0t^2 - 3.0t + 6.0) = 8.0t - 3.0\\text{ N}\\cdot\\text{m}',
        },
        {
          explanation: 'Evaluate at $t = 2.0\\text{ s}$ and solve $8.0t - 3.0 = 0$.',
          math: '\\tau_{\\text{net},z}(2.0) = 13.0\\text{ N}\\cdot\\text{m}, \\qquad t_{\\text{zero}} = \\frac{3.0}{8.0} = 0.375\\text{ s}',
        },
      ],
      answer: '$\\tau_{\\text{net},z}(2.0\\text{ s}) = +13.0\\text{ N}\\cdot\\text{m}$; zero torque occurs at $t = 0.375\\text{ s}$.',
    },
    simulationId: 'torque-angular-impulse',
    checkYourUnderstanding: {
      prompt:
        'A flywheel with $I = 3.0\\text{ kg}\\cdot\\text{m}^2$ has its angular speed increased steadily from $2.0\\text{ rad/s}$ to $10.0\\text{ rad/s}$ in $4.0\\text{ s}$. What constant net torque acted on it?',
      options: ['2.0 N·m', '4.0 N·m', '6.0 N·m', '24.0 N·m'],
      correctIndex: 2,
      explanation:
        '$\\Delta L_z = I(\\omega_f - \\omega_i) = 3.0(10.0 - 2.0) = 24\\text{ kg}\\cdot\\text{m}^2/\\text{s}$, so $\\tau_{\\text{net}} = \\Delta L_z / \\Delta t = 24 / 4.0 = 6.0\\text{ N}\\cdot\\text{m}$.',
    },
    keywords: ['10.5', 'torque-angular momentum theorem', 'dL/dt', 'rotational second law', 'I alpha'],
  },
  {
    id: 'conservation-of-angular-momentum',
    chapterId: 'torque-angular-momentum',
    order: 6,
    sectionNumber: '10.6',
    title: 'Conservation of angular momentum',
    shortDescription:
      'When net external torque about an axis or origin is zero ($\\vec{\\tau}_{\\text{net,ext}} = \\vec{0}$), total angular momentum $\\vec{L}$ remains strictly conserved.',
    conceptIntro:
      'Conservation of angular momentum follows directly from $\\vec{\\tau}_{\\text{net,ext}} = d\\vec{L}/dt$: whenever external forces produce zero net torque about a chosen origin or axis, $\\vec{L}$ cannot change with time. Remarkably, angular momentum can remain conserved even when external forces ARE present (such as a central force or pivot pin reaction) as long as their line of action passes through the reference origin!',
    physicalInterpretation:
      'If a deformable or multi-part system rearranges its mass distribution internally so rotational inertia changes from $I_i$ to $I_f$, conservation gives $I_i\\omega_i = I_f\\omega_f$. Notice that kinetic energy $K = \\frac{1}{2}I\\omega^2 = L^2/(2I)$ is NOT conserved when $I$ changes: pulling mass inward increases $\\omega$ and kinetic energy via positive internal muscular work, whereas inelastic latching decreases kinetic energy via heat while preserving $L$.',
    mathematicalFormulation: {
      summary:
        'Zero net external torque locks total angular momentum constant across internal rearrangements and collisions.',
      equations: [
        {
          label: 'Vector Conservation Principle',
          latex:
            '\\vec{\\tau}_{\\text{net,ext}} = \\vec{0} \\implies \\vec{L}_i = \\vec{L}_f = \\text{constant}',
          context: 'Applies component-by-component: if only τ_z,ext = 0, then L_z is conserved.',
        },
        {
          label: 'Deformable Rotor & Energy Link',
          latex:
            '\\begin{aligned} I_i\\omega_i &= I_f\\omega_f \\\\ K_{\\text{rot}} &= \\frac{L^2}{2I} \\end{aligned}',
          context: 'Halving rotational inertia doubles ω and doubles rotational kinetic energy K!',
        },
      ],
    },
    visualExplanation: {
      description:
        'Reducing rotational inertia from $I_1$ (masses extended) to $I_2$ (masses pulled in) keeps $L = I\\omega$ fixed while doubling or tripling spin rate $\\omega$.',
      diagram: {
        kind: 'angmom-conservation',
        caption: 'I₁ω₁ = I₂ω₂ conservation as mass shifts closer to the spin axis.',
      },
    },
    workedExample: {
      title: 'Two-Disk Clutch Engagement',
      problem:
        'A horizontal turntable of rotational inertia $I_1 = 4.0\\text{ kg}\\cdot\\text{m}^2$ spins frictionlessly at $\\omega_1 = 9.0\\text{ rad/s}$. A non-rotating coaxial ring of inertia $I_2 = 2.0\\text{ kg}\\cdot\\text{m}^2$ is dropped onto it until they spin together. Find $\\omega_f$ and kinetic energy lost.',
      given: ['I_1 = 4.0\\text{ kg}\\cdot\\text{m}^2', '\\omega_1 = 9.0\\text{ rad/s}', 'I_2 = 2.0\\text{ kg}\\cdot\\text{m}^2', '\\omega_2 = 0'],
      steps: [
        {
          explanation: 'Vertical gravity/normal forces exert zero torque about the vertical axis, so $L_z$ is conserved.',
          math: 'I_1\\omega_1 = (I_1 + I_2)\\omega_f \\implies \\omega_f = \\frac{4.0(9.0)}{4.0 + 2.0} = 6.0\\text{ rad/s}',
        },
        {
          explanation: 'Compare initial and final rotational kinetic energies.',
          math: 'K_i = \\tfrac{1}{2}(4.0)(9.0)^2 = 162\\text{ J}, \\quad K_f = \\tfrac{1}{2}(6.0)(6.0)^2 = 108\\text{ J} \\implies \\Delta K = -54\\text{ J}',
        },
      ],
      answer: '$\\omega_f = 6.0\\text{ rad/s}$, and $54\\text{ J}$ of energy is dissipated by clutch friction.',
    },
    simulationId: 'torque-conservation-apps',
    checkYourUnderstanding: {
      prompt:
        'An ice skater pulls her arms inward, cutting her rotational inertia $I$ in half with negligible ice friction. How do $\\omega$ and $K_{\\text{rot}}$ change?',
      options: [
        'ω doubles, K_rot stays constant',
        'ω doubles, K_rot doubles',
        'ω halves, K_rot halves',
        'ω quadruples, K_rot doubles',
      ],
      correctIndex: 1,
      explanation:
        'Conserving $L = I\\omega$ doubles $\\omega$ when $I$ halves; since $K = L^2/(2I)$, halving $I$ doubles kinetic energy (supplied by internal arm work).',
    },
    keywords: ['10.6', 'conservation of angular momentum', 'I1 omega1 = I2 omega2', 'clutch', 'internal work'],
  },
  {
    id: 'angular-impulse',
    chapterId: 'torque-angular-momentum',
    order: 7,
    sectionNumber: '10.7',
    title: 'Angular impulse',
    shortDescription:
      'Integrate torque over time to find angular impulse $\\vec{\\mathcal{J}} = \\int_{t_i}^{t_f}\\vec{\\tau}\\,dt = \\Delta\\vec{L}$, represented geometrically by the area under $\\tau(t)$.',
    conceptIntro:
      'When a bat strikes a hinged rod or a thruster fires for a short burst, torque rises sharply and falls back to zero. Rather than tracking exact instantaneous torque at every millisecond, integrating $\\vec{\\tau}_{\\text{net}} = d\\vec{L}/dt$ over the contact window yields the angular impulse-momentum theorem: the total area under the $\\tau(t)$ graph equals the net change in angular momentum $\\Delta\\vec{L}$.',
    physicalInterpretation:
      'Just as linear impulse $\\vec{J} = \\vec{F}_{\\text{avg}}\\Delta t = \\Delta\\vec{p}$ trades peak force against impact duration, angular impulse $\\mathcal{J}_z = \\tau_{\\text{avg},z}\\Delta t = I(\\omega_f - \\omega_i)$ measures the total rotational "kick" delivered to a body. Notice that triangle or half-sine torque bursts deliver less impulse than a flat square pulse of the same peak torque ($0.5\\tau_{\\text{peak}}\\Delta t$ and $\\frac{2}{\\pi}\\tau_{\\text{peak}}\\Delta t$, respectively).',
    mathematicalFormulation: {
      summary:
        'Angular impulse equals the definite time integral of net torque and directly equals $\\Delta\\vec{L}$.',
      equations: [
        {
          label: 'Angular Impulse-Momentum Theorem',
          latex:
            '\\begin{aligned} \\vec{\\mathcal{J}} &= \\int_{t_i}^{t_f} \\vec{\\tau}_{\\text{net}}(t)\\,dt = \\vec{\\tau}_{\\text{avg}}\\Delta t \\\\ \\vec{\\mathcal{J}} &= \\Delta\\vec{L} = I(\\vec{\\omega}_f - \\vec{\\omega}_i) \\end{aligned}',
          context: 'Measured in N·m·s (equal to kg·m²/s). For a fixed moment arm, J_ang = r × J_linear.',
        },
        {
          label: 'Standard Pulse Area Factors',
          latex:
            '\\mathcal{J}_{\\text{const}} = \\tau_{\\text{pk}}T, \\quad \\mathcal{J}_{\\text{tri}} = \\tfrac{1}{2}\\tau_{\\text{pk}}T, \\quad \\mathcal{J}_{\\text{sine}} = \\frac{2}{\\pi}\\tau_{\\text{pk}}T',
          context: 'Directly relates peak torque and pulse duration T to angular momentum gain.',
        },
      ],
    },
    visualExplanation: {
      description:
        'The shaded area beneath a transient $\\tau(t)$ pulse equals the angular impulse $\\mathcal{J}_z$, stepping angular momentum from $L_i$ to $L_f = L_i + \\mathcal{J}_z$.',
      diagram: {
        kind: 'angmom-impulse',
        caption: 'Area under τ(t) equals angular impulse J_ang = ΔL.',
      },
    },
    workedExample: {
      title: 'Triangular Torque Pulse on a Flywheel',
      problem:
        'A flywheel ($I = 2.0\\text{ kg}\\cdot\\text{m}^2$, initially spinning at $\\omega_0 = +3.0\\text{ rad/s}$) receives a symmetric triangular torque pulse peaking at $\\tau_{\\text{peak}} = 12\\text{ N}\\cdot\\text{m}$ over $\\Delta t = 1.5\\text{ s}$. Find the angular impulse and final angular velocity $\\omega_f$.',
      given: ['I = 2.0\\text{ kg}\\cdot\\text{m}^2', '\\omega_0 = 3.0\\text{ rad/s}', '\\tau_{\\text{peak}} = 12\\text{ N}\\cdot\\text{m}', '\\Delta t = 1.5\\text{ s}'],
      steps: [
        {
          explanation: 'Compute the triangular area under $\\tau(t)$: $\\mathcal{J}_z = \\frac{1}{2}\\tau_{\\text{peak}}\\Delta t$.',
          math: '\\mathcal{J}_z = \\tfrac{1}{2}(12\\text{ N}\\cdot\\text{m})(1.5\\text{ s}) = 9.0\\text{ N}\\cdot\\text{m}\\cdot\\text{s}',
        },
        {
          explanation: 'Apply $\\Delta L_z = I(\\omega_f - \\omega_0) = \\mathcal{J}_z$.',
          math: '\\omega_f = \\omega_0 + \\frac{\\mathcal{J}_z}{I} = 3.0 + \\frac{9.0}{2.0} = 7.5\\text{ rad/s}',
        },
      ],
      answer: '$\\mathcal{J}_z = 9.0\\text{ N}\\cdot\\text{m}\\cdot\\text{s}$ and $\\omega_f = 7.5\\text{ rad/s}$.',
    },
    simulationId: 'torque-angular-impulse',
    checkYourUnderstanding: {
      prompt:
        'Two identical flywheels initially at rest receive pulses of equal peak torque $\\tau_{\\text{peak}}$ and equal duration $T$. Flywheel A gets a square (constant) pulse; Flywheel B gets a symmetric triangular pulse. How does $\\Delta L_B$ compare to $\\Delta L_A$?',
      options: ['ΔL_B = 2 ΔL_A', 'ΔL_B = ΔL_A', 'ΔL_B = 0.5 ΔL_A', 'ΔL_B = (2/π) ΔL_A'],
      correctIndex: 2,
      explanation:
        'The area of a triangle of height $\\tau_{\\text{peak}}$ and base $T$ is $\\frac{1}{2}\\tau_{\\text{peak}}T$, half the rectangular area $\\tau_{\\text{peak}}T$.',
    },
    keywords: ['10.7', 'angular impulse', 'torque-time area', 'delta L', 'pulse'],
  },
  {
    id: 'angular-momentum-origins',
    chapterId: 'torque-angular-momentum',
    order: 8,
    sectionNumber: '10.8',
    title: 'Angular momentum about different origins',
    shortDescription:
      'Transform angular momentum cleanly between two reference origins $O$ and $O\'$ via $\\vec{L}_{O\'} = \\vec{L}_O - \\vec{r}_{O\'} \\times \\vec{P}_{\\text{tot}}$ and identify when $\\vec{L}$ is origin-independent.',
    conceptIntro:
      'Unlike linear momentum $\\vec{p} = m\\vec{v}$, which does not depend on where you place the coordinate origin, angular momentum $\\vec{L}_O = \\sum \\vec{r}_{i,O} \\times \\vec{p}_i$ is defined relative to a specific point $O$. Shifting the origin from $O$ to a new point $O\'$ located at $\\vec{r}_{O\'}$ (or equivalently $\\vec{R} = \\vec{r}_{O\'} - \\vec{r}_O$) shifts every particle’s position vector by $-\\vec{r}_{O\'}$.',
    physicalInterpretation:
      'Factoring out the constant shift vector $\\vec{r}_{O\'}$ yields the exact origin-shift law $\\vec{L}_{O\'} = \\vec{L}_O - \\vec{r}_{O\'} \\times \\vec{P}_{\\text{tot}}$. This immediately uncovers a remarkable invariance theorem: whenever a system’s total linear momentum vanishes ($\\vec{P}_{\\text{tot}} = \\vec{0}$, as for a pure couple or in the center-of-mass frame), its angular momentum is completely identical about EVERY origin in space!',
    mathematicalFormulation: {
      summary:
        'Shifting the reference origin subtracts the cross product of the origin displacement with total linear momentum.',
      equations: [
        {
          label: 'Origin Shift Transformation',
          latex:
            '\\begin{aligned} \\vec{L}_{O\'} &= \\sum_i (\\vec{r}_i - \\vec{r}_{O\'}) \\times \\vec{p}_i \\\\ \\vec{L}_{O\'} &= \\vec{L}_O - \\vec{r}_{O\'} \\times \\vec{P}_{\\text{tot}} \\end{aligned}',
          context: 'In 2D: L_O′,z = L_O,z − (x_O′ P_y − y_O′ P_x).',
        },
        {
          label: 'Origin-Independence Condition',
          latex: '\\vec{P}_{\\text{tot}} = \\vec{0} \\implies \\vec{L}_{O\'} = \\vec{L}_O \\;\\;(\\forall O\')',
          context: 'Pure rotation about a stationary center of mass carries the same angular momentum everywhere.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Because particle position relative to $O\'$ equals $\\vec{r}\' = \\vec{r} - \\vec{r}_{O\'}$, total angular momentum about $O\'$ shifts by $-\\vec{r}_{O\'} \\times \\vec{P}_{\\text{tot}}$.',
      diagram: {
        kind: 'angmom-origins',
        caption: 'Vector shift r′ = r − r_O′ relating L_O′ to L_O via −r_O′ × P.',
      },
    },
    workedExample: {
      title: 'Shifting Origin for a Translating System',
      problem:
        'A system has total linear momentum $\\vec{P} = (4.0\\hat{i} + 0\\hat{j})\\text{ kg}\\cdot\\text{m/s}$ and angular momentum $L_{O,z} = +10.0\\text{ kg}\\cdot\\text{m}^2/\\text{s}$ about $O(0,0)$. Find $L_{O\',z}$ about $O\'(1.0\\text{ m}, 2.0\\text{ m})$.',
      given: ['P_x = 4.0', 'P_y = 0', 'L_{O,z} = +10.0', 'O\' = (1.0, 2.0)'],
      steps: [
        {
          explanation: 'Compute the origin-shift cross term $\\vec{r}_{O\'} \\times \\vec{P}$ in 2D.',
          math: 'x_{O\'} P_y - y_{O\'} P_x = (1.0)(0) - (2.0)(4.0) = -8.0\\text{ kg}\\cdot\\text{m}^2/\\text{s}',
        },
        {
          explanation: 'Apply $L_{O\',z} = L_{O,z} - (x_{O\'} P_y - y_{O\'} P_x)$.',
          math: 'L_{O\',z} = 10.0 - (-8.0) = +18.0\\text{ kg}\\cdot\\text{m}^2/\\text{s}',
        },
      ],
      answer: '$L_{O\',z} = +18.0\\text{ kg}\\cdot\\text{m}^2/\\text{s}$. Notice that moving $O\'$ further below the $+x$ momentum stream increases CCW angular momentum!',
    },
    simulationId: 'torque-particle-origins',
    checkYourUnderstanding: {
      prompt:
        'When is a rigid body’s angular momentum guaranteed to have the exact same value about EVERY reference origin in space?',
      options: [
        'Whenever net torque is nonzero',
        'Whenever its total linear momentum P_tot = 0 (its center of mass is at rest)',
        'Whenever it moves along a straight line',
        'Only when its mass is zero',
      ],
      correctIndex: 1,
      explanation:
        'From $\\vec{L}_{O\'} = \\vec{L}_O - \\vec{r}_{O\'} \\times \\vec{P}_{\\text{tot}}$, the shift term vanishes for every $\\vec{r}_{O\'}$ when $\\vec{P}_{\\text{tot}} = \\vec{0}$.',
    },
    keywords: ['10.8', 'different origins', 'origin shift', 'invariance', 'frame dependence'],
  },
  {
    id: 'orbital-and-spin-angular-momentum',
    chapterId: 'torque-angular-momentum',
    order: 9,
    sectionNumber: '10.9',
    title: 'Orbital and spin angular momentum',
    shortDescription:
      'Decompose any body’s or system’s total angular momentum about $O$ into orbital motion of the center of mass plus internal spin about the center of mass: $\\vec{L}_O = \\vec{L}_{\\text{orb}} + \\vec{L}_{\\text{spin}}$.',
    conceptIntro:
      'Just as total kinetic energy separates cleanly via König’s theorem into center-of-mass translation plus internal motion relative to the CM, angular momentum splits cleanly into two physically distinct parts: orbital angular momentum of the center of mass treated as a single particle of mass $M$, plus spin angular momentum measured about the moving center of mass.',
    physicalInterpretation:
      'Think of Earth orbiting the Sun while rotating daily on its own axis, or a bowling ball rolling down an alley. Earth’s yearly revolution carries $\\vec{L}_{\\text{orb}} = \\vec{R}_{\\text{CM}} \\times M\\vec{V}_{\\text{CM}}$, while its 24-hour axial rotation carries $\\vec{L}_{\\text{spin}} = I_{\\text{CM}}\\vec{\\omega}_{\\text{spin}}$. Remarkably, internal spin obeys $\\vec{\\tau}_{\\text{ext,CM}} = d\\vec{L}_{\\text{spin}}/dt$ even when the CM is accelerating!',
    mathematicalFormulation: {
      summary:
        'Writing $\\vec{r}_i = \\vec{R}_{\\text{CM}} + \\vec{r}_i\'$ and $\\vec{v}_i = \\vec{V}_{\\text{CM}} + \\vec{v}_i\'$ eliminates cross terms because $\\sum m_i \\vec{r}_i\' = \\vec{0}$ and $\\sum m_i \\vec{v}_i\' = \\vec{0}$.',
      equations: [
        {
          label: 'Orbital + Spin Decomposition (König’s Theorem)',
          latex:
            '\\begin{aligned} \\vec{L}_O &= \\vec{L}_{\\text{orb}} + \\vec{L}_{\\text{spin}} \\\\ \\vec{L}_{\\text{orb}} &= \\vec{R}_{\\text{CM}} \\times M\\vec{V}_{\\text{CM}}, \\qquad \\vec{L}_{\\text{spin}} = \\sum_i \\vec{r}_i\' \\times m_i\\vec{v}_i\' \\end{aligned}',
          context: 'Cross terms vanish identically in the center-of-mass coordinate decomposition.',
        },
        {
          label: 'Rolling / Translating Rigid Cylinder',
          latex: 'L_{O,z} = M R v_{\\text{CM}} + I_{\\text{CM}}\\omega',
          context: 'For a rolling wheel about a floor-level origin, both orbital and spin terms share the same sign!',
        },
      ],
    },
    visualExplanation: {
      description:
        'A rigid body translating with center-of-mass velocity $\\vec{V}_{\\text{CM}}$ while spinning at $\\omega$ carries orbital angular momentum $\\vec{R}_{\\text{CM}} \\times M\\vec{V}_{\\text{CM}}$ around $O$ plus intrinsic spin $I_{\\text{CM}}\\omega$ around its CM.',
      diagram: {
        kind: 'angmom-orbital-spin',
        caption: 'Total angular momentum split: L_O = L_orbital(CM) + L_spin(about CM).',
      },
    },
    workedExample: {
      title: 'Orbital + Spin Angular Momentum of a Rolling Solid Disk',
      problem:
        'A uniform solid disk of mass $M = 4.0\\text{ kg}$ and radius $R = 0.50\\text{ m}$ rolls clockwise without slipping to the right along the line $y = R$ at $v_{\\text{CM}} = 3.0\\text{ m/s}$ ($\omega = -v_{\\text{CM}}/R = -6.0\\text{ rad/s}$). Find $L_{\\text{orb},z}$, $L_{\\text{spin},z}$, and $L_{\\text{tot},z}$ about ground origin $O(0,0)$.',
      given: ['M = 4.0\\text{ kg}', 'R = 0.50\\text{ m}', 'v_{\\text{CM}} = +3.0\\text{ m/s}', 'I_{\\text{CM}} = \\tfrac{1}{2}MR^2'],
      steps: [
        {
          explanation: 'Compute orbital angular momentum of the CM moving at $y = R$ in the $+x$ direction.',
          math: 'L_{\\text{orb},z} = -M R v_{\\text{CM}} = -(4.0)(0.50)(3.0) = -6.0\\text{ kg}\\cdot\\text{m}^2/\\text{s}',
        },
        {
          explanation: 'Compute spin angular momentum $I_{\\text{CM}}\\omega$ with $I_{\\text{CM}} = \\frac{1}{2}(4.0)(0.50)^2 = 0.50\\text{ kg}\\cdot\\text{m}^2$.',
          math: 'L_{\\text{spin},z} = (0.50)(-6.0) = -3.0\\text{ kg}\\cdot\\text{m}^2/\\text{s} \\implies L_{\\text{tot},z} = -9.0\\text{ kg}\\cdot\\text{m}^2/\\text{s}',
        },
      ],
      answer: '$L_{\\text{orb},z} = -6.0$, $L_{\\text{spin},z} = -3.0$, and $L_{\\text{tot},z} = -9.0\\text{ kg}\\cdot\\text{m}^2/\\text{s}$.',
    },
    simulationId: 'torque-particle-origins',
    checkYourUnderstanding: {
      prompt:
        'A uniform solid sphere ($I_{\\text{CM}} = \\frac{2}{5}MR^2$) rolls without slipping across a horizontal floor ($v_{\\text{CM}} = \\omega R$). What fraction of its total angular momentum about a point on the floor is SPIN angular momentum?',
      options: ['2/7 (about 28.6%)', '2/5 (40%)', '5/7 (about 71.4%)', '1/2 (50%)'],
      correctIndex: 0,
      explanation:
        '$|L_{\\text{orb}}| = MRv_{\\text{CM}} = MR^2\\omega$ and $|L_{\\text{spin}}| = \\frac{2}{5}MR^2\\omega$, so $L_{\\text{spin}} / (L_{\\text{orb}} + L_{\\text{spin}}) = \\frac{2/5}{1 + 2/5} = \\frac{2}{7}$.',
    },
    keywords: ['10.9', 'orbital angular momentum', 'spin angular momentum', 'Konig theorem', 'rolling'],
  },
  {
    id: 'applications-angular-momentum',
    chapterId: 'torque-angular-momentum',
    order: 10,
    sectionNumber: '10.10',
    title: 'Applications of angular momentum conservation',
    shortDescription:
      'Apply conservation of angular momentum to figure skaters and collapsing stars, bullet-rod inelastic capture about a pivot pin, and Kepler’s second law in elliptical orbits.',
    conceptIntro:
      'Conservation of angular momentum unifies phenomena from laboratory collisions to planetary astronomy. Whether analyzing an ice skater tucking in her arms, a projectile embedding into a hinged bar where linear momentum is NOT conserved, or a comet accelerating near perihelion under central gravity, identifying the zero-torque pivot unlocks an exact constant of motion.',
    physicalInterpretation:
      'In a bullet-rod collision about a fixed pivot pin, the pin exerts an unknown impulsive horizontal force, so linear momentum $\\vec{P}$ is NOT conserved! Yet because the pin force acts right through the pivot ($r = 0$), its torque about the pivot is zero—so angular momentum about the pivot IS strictly conserved ($m v d = I_{\\text{tot}}\\omega_f$). Similarly, central gravitational attraction exerts zero torque about the Sun, forcing $r_p v_p = r_a v_a$ (Kepler’s equal-areas law).',
    mathematicalFormulation: {
      summary:
        'Three canonical conservation laws share a single core rule: $\\tau_{\\text{ext},O} = 0 \\implies L_{O,i} = L_{O,f}$.',
      equations: [
        {
          label: 'Deformable Body & Bullet–Rod Pivot Capture',
          latex:
            '\\begin{aligned} I_1\\omega_1 &= I_2\\omega_2 \\\\ m v_0 d &= \\left(I_{\\text{rod}} + m d^2\\right)\\omega_f \\end{aligned}',
          context: 'Holds across frictionless pivots even when linear momentum fails due to pin reactions.',
        },
        {
          label: 'Central Gravity & Kepler’s Second Law',
          latex: 'r_p v_p = r_a v_a \\implies \\frac{v_p}{v_a} = \\frac{1 + e}{1 - e}',
          context: 'At perihelion (closest approach) and aphelion (farthest point), velocity is perpendicular to r.',
        },
      ],
    },
    visualExplanation: {
      description:
        'An eccentric planet sweeps equal shaded wedges in equal time intervals by speeding up near perihelion ($r_p$) and slowing near aphelion ($r_a$) to hold $L = m r v_{\\perp}$ constant.',
      diagram: {
        kind: 'angmom-applications',
        caption: 'Conserved angular momentum applications: skater tuck, bullet-rod impact, and Kepler equal areas.',
      },
    },
    workedExample: {
      title: 'Bullet Embedding in a Hinged Rod',
      problem:
        'A bullet of mass $m = 0.020\\text{ kg}$ traveling at $v_0 = 200\\text{ m/s}$ strikes and embeds in the free bottom tip ($d = L = 1.0\\text{ m}$) of a uniform rod of mass $M = 1.20\\text{ kg}$ pivoted frictionlessly at its top end ($I_{\\text{rod}} = \\frac{1}{3}ML^2$). Find the post-impact angular speed $\\omega_f$.',
      given: ['m = 0.020\\text{ kg}', 'v_0 = 200\\text{ m/s}', 'd = L = 1.0\\text{ m}', 'M = 1.20\\text{ kg}'],
      steps: [
        {
          explanation: 'Compute initial angular momentum about the pivot pin.',
          math: 'L_i = m v_0 d = (0.020)(200)(1.0) = 4.0\\text{ kg}\\cdot\\text{m}^2/\\text{s}',
        },
        {
          explanation: 'Compute total rotational inertia about the pivot and solve $L_i = I_{\\text{tot}}\\omega_f$.',
          math: 'I_{\\text{tot}} = \\tfrac{1}{3}(1.20)(1.0)^2 + (0.020)(1.0)^2 = 0.42\\text{ kg}\\cdot\\text{m}^2 \\implies \\omega_f = \\frac{4.0}{0.42} \\approx 9.52\\text{ rad/s}',
        },
      ],
      answer: '$\\omega_f \\approx 9.52\\text{ rad/s}$ counterclockwise immediately after impact.',
    },
    simulationId: 'torque-conservation-apps',
    checkYourUnderstanding: {
      prompt:
        'A bullet embeds into the tip of a rod mounted on a frictionless pivot pin. Which conservation laws hold for the bullet+rod system during the collision itself?',
      options: [
        'Linear momentum, angular momentum about the pivot, and kinetic energy all hold',
        'Only kinetic energy and linear momentum hold',
        'Only angular momentum about the pivot holds (neither linear momentum nor mechanical energy is conserved)',
        'Neither angular momentum nor linear momentum holds',
      ],
      correctIndex: 2,
      explanation:
        'The pivot pin delivers an external impulse (changing linear momentum), and inelastic embedment dissipates kinetic energy into heat; only the pin torque about the pivot is zero, conserving $L_{\\text{pivot}}$.',
    },
    keywords: ['10.10', 'applications', 'figure skater', 'bullet rod', 'kepler second law', 'perihelion'],
  },
];
