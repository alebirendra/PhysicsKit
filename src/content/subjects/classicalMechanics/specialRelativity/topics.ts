import type { TopicItem } from '../../../../types/physics';

export const SPECIAL_RELATIVITY_TOPICS: TopicItem[] = [
  {
    id: 'sr-galilean-transformations',
    chapterId: 'special-relativity',
    order: 1,
    sectionNumber: '30.1',
    title: 'Galilean transformations',
    shortDescription:
      'Classical coordinate mapping between inertial frames moving at constant relative velocity v under universal absolute time.',
    conceptIntro:
      'In Newtonian mechanics, two inertial frames $S$ and $S\'$ moving with constant relative velocity $v$ along the $x$-axis share an absolute, universal time coordinate $t\' = t$. Positions transform linearly via a rigid shift $x\' = x - vt$, preserving instantaneous distances and simultaneous instants across all observers.',
    physicalInterpretation:
      'Watching a ball toss from a steady train window shifts every horizontal coordinate by $vt$ without altering vertical height or how fast wristwatches tick.',
    mathematicalFormulation: {
      summary:
        'Differentiating the Galilean position shift once yields linear velocity addition, and differentiating twice leaves accelerations identical across inertial frames.',
      equations: [
        {
          label: 'Galilean Boost & Velocity Shift',
          latex:
            '\\begin{aligned} x\' &= x - vt, \\quad t\' = t \\\\ u_x\' &= u_x - v, \\quad a_x\' = a_x \\end{aligned}',
          context: 'Valid when relative speed and object speed are both tiny compared with the speed of light c.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Frame S\' slides rightward by distance vt while sharing the exact same vertical clock reading t\' = t as frame S.',
      diagram: {
        kind: 'sr-galilean',
        caption: 'Galilean frame shift x\' = x − vt with identical clock time t\' = t in both S and S\'.',
      },
    },
    workedExample: {
      title: 'Ball Speed Observed from a Train',
      problem:
        'A train moves at $v = 30\\text{ m/s}$ east relative to the ground ($S$). A passenger throws a ball forward at $u_x\' = 12\\text{ m/s}$ inside the car ($S\'$). Find the ground-frame ball speed $u_x$.',
      given: ['v = 30\\text{ m/s}', 'u_x\' = 12\\text{ m/s}'],
      steps: [
        {
          explanation: 'Invert the Galilean velocity transformation to express ground velocity in terms of train speed and throw speed.',
          math: 'u_x = u_x\' + v = 12 + 30 = 42\\text{ m/s}',
        },
      ],
      answer: 'u_x = 42 m/s east relative to the ground.',
    },
    simulationId: 'sr-lorentz-minkowski',
    checkYourUnderstanding: {
      prompt: 'Which dynamical quantity stays strictly invariant under a Galilean boost between two inertial frames?',
      options: [
        'Instantaneous acceleration a = d²x/dt²',
        'Particle kinetic energy ½mv²',
        'Particle velocity u_x',
        'Particle momentum p = mv',
      ],
      correctIndex: 0,
      explanation: 'Because relative velocity v is constant, dv/dt = 0 and t\' = t, so a\' = a and F = ma keeps the same form.',
    },
    keywords: ['Galilean transformation', 'inertial boost', 'absolute time', '30.1'],
  },
  {
    id: 'sr-principle-relativity',
    chapterId: 'special-relativity',
    order: 2,
    sectionNumber: '30.2',
    title: 'Principle of relativity',
    shortDescription:
      'Einstein\'s two postulates: identical physical laws in every inertial frame and frame-invariant vacuum speed of light c.',
    conceptIntro:
      'Galileo and Newton recognized that no mechanical experiment performed inside a smoothly gliding ship can detect uniform motion. In 1905 Einstein elevated this symmetry to cover all of physics—including Maxwell\'s electrodynamics—and paired it with a second postulate: light always propagates through vacuum at the universal speed $c \\approx 3\\times 10^8\\text{ m/s}$ regardless of the motion of the source or observer.',
    physicalInterpretation:
      'Every inertial observer builds the exact same Maxwell and mechanics equations in their own laboratory, and every flash of light forms an expanding sphere centered on whoever measures it.',
    mathematicalFormulation: {
      summary:
        'Requiring spherical light fronts in both frames fixes the vanishing of the spacetime interval along every photon worldline.',
      equations: [
        {
          label: 'Postulate of Invariant Light Cone',
          latex:
            '\\begin{aligned} c^2 t^2 - x^2 - y^2 - z^2 &= 0 \\\\ c^2 t\'^2 - x\'^2 - y\'^2 - z\'^2 &= 0 \\end{aligned}',
          context: 'Both inertial observers S and S\' measure the exact same speed c for any vacuum light pulse.',
        },
      ],
    },
    visualExplanation: {
      description:
        'A light pulse emitted at the common origin expands as an invariant circle at speed c for both stationary and boosted observers.',
      diagram: {
        kind: 'sr-principle-relativity',
        caption: 'Einstein postulates: identical laws in all inertial frames and identical vacuum light speed c.',
      },
    },
    workedExample: {
      title: 'Headlight Speed from a Moving Spacecraft',
      problem:
        'A rocket flies toward a space station at $0.75c$ and emits a laser pulse forward. What speed does the space station measure for the incoming laser beam?',
      given: ['v_{\\text{rocket}} = 0.75c', 'u\' = c'],
      steps: [
        {
          explanation: 'By Einstein\'s second postulate, vacuum light speed c does not depend on emitter motion.',
          math: 'u = c \\quad (\\text{not } 1.75c)',
        },
      ],
      answer: 'Exactly c relative to the space station.',
    },
    simulationId: 'sr-lorentz-minkowski',
    checkYourUnderstanding: {
      prompt: 'What does Einstein\'s first postulate assert about inertial reference frames?',
      options: [
        'All laws of mechanics and electromagnetism take identical mathematical form in every inertial frame',
        'Time ticks identically in every inertial frame',
        'A luminiferous ether defines a single preferred rest frame',
        'Kinetic energy is invariant across all frames',
      ],
      correctIndex: 0,
      explanation: 'No local experiment—mechanical or electromagnetic—can distinguish one inertial frame from another.',
    },
    keywords: ['Einstein postulates', 'principle of relativity', 'speed of light', '30.2'],
  },
  {
    id: 'sr-limitations-galilean',
    chapterId: 'special-relativity',
    order: 3,
    sectionNumber: '30.3',
    title: 'Limitations of Galilean mechanics',
    shortDescription:
      'Breakdown of Newtonian boosts when applied to Maxwell\'s equations, light propagation, and high-speed particle kinematics.',
    conceptIntro:
      'Applying a Galilean shift $x\' = x - vt$ to Maxwell\'s wave equation alters its mathematical form, predicting an observer-dependent light speed $c \\pm v$ and a preferred luminiferous ether. Null interferometry results like Michelson-Morley alongside particle accelerator lifetimes prove that nature rejects Galilean invariance once speeds approach $c$.',
    physicalInterpretation:
      'Galilean velocity addition falsely allows particles to outrun light and misses the steep rise of inertia observed in synchrotrons and cosmic rays.',
    mathematicalFormulation: {
      summary:
        'Galilean boosts distort the d\'Alembertian wave operator by cross-derivatives and predict unbounded superluminal speeds under constant force.',
      equations: [
        {
          label: 'Non-Invariance of the Classical Wave Operator',
          latex:
            '\\begin{aligned} \\frac{\\partial^2 \\psi}{\\partial t^2} &= c^2 \\frac{\\partial^2 \\psi}{\\partial x^2} \\\\ \\left(\\frac{\\partial}{\\partial t\'} - v\\frac{\\partial}{\\partial x\'}\\right)^2 \\psi &= c^2 \\frac{\\partial^2 \\psi}{\\partial x\'^2} \\end{aligned}',
          context: 'Galilean substitution destroys isotropic wave speed c in frame S\' unless v = 0.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Galilean linear momentum and velocity grow indefinitely with impulse, whereas relativistic speed hits the cosmic light-speed ceiling c.',
      diagram: {
        kind: 'sr-galilean-limits',
        caption: 'Linear Galilean prediction violates the c barrier measured in electrodynamics and accelerators.',
      },
    },
    workedExample: {
      title: 'Quantifying the High-Speed Divergence',
      problem:
        'Accelerate a proton until its classical speed estimate $p/m_0$ equals $1.5c$. Compute the true relativistic speed $\\beta = v/c$.',
      given: ['p/(m_0 c) = \\gamma \\beta = 1.5'],
      steps: [
        {
          explanation: 'Square γβ = 1.5 using γ² = 1/(1 − β²) to isolate β.',
          math: '\\frac{\\beta^2}{1 - \\beta^2} = 2.25 \\implies \\beta^2 = \\frac{2.25}{3.25} \\approx 0.6923',
        },
        {
          explanation: 'Take the positive square root.',
          math: '\\beta \\approx 0.832 < 1',
        },
      ],
      answer: 'v ≈ 0.832c — far below the unphysical Galilean prediction of 1.5c.',
    },
    simulationId: 'sr-velocity-momentum',
    checkYourUnderstanding: {
      prompt: 'Why is Maxwell\'s electromagnetic wave equation incompatible with Galilean transformations?',
      options: [
        'A Galilean coordinate shift changes the wave speed c to direction-dependent speeds c ± v',
        'Maxwell\'s equations ignore electric charges',
        'Galilean boosts require negative masses',
        'Magnetic fields vanish in inertial frames',
      ],
      correctIndex: 0,
      explanation: 'Unlike Newton\'s F = ma, the electromagnetic wave operator is Lorentz invariant, not Galilean invariant.',
    },
    keywords: ['Galilean failure', 'Michelson-Morley', 'Maxwell invariance', '30.3'],
  },
  {
    id: 'sr-lorentz-transformations',
    chapterId: 'special-relativity',
    order: 4,
    sectionNumber: '30.4',
    title: 'Lorentz transformations',
    shortDescription:
      'Linear hyperbolic rotation mixing space and time via the Lorentz factor γ to preserve the Minkowski spacetime interval.',
    conceptIntro:
      'Requiring linear inertial frame transformations that preserve the spacetime interval $s^2 = (ct)^2 - x^2 - y^2 - z^2$ uniquely yields the Lorentz boost. Space and time mix symmetrically through the dimensionless velocity ratio $\\beta = v/c$ and Lorentz factor $\\gamma = (1 - \\beta^2)^{-1/2}$.',
    physicalInterpretation:
      'On a Minkowski diagram, boosting to speed $\\beta c$ tilts both the $x\'$-axis and $ct\'$-axis symmetrically toward the $45^\\circ$ light cone like closing scissor blades.',
    mathematicalFormulation: {
      summary:
        'A boost along +x mixes x and ct via γ while leaving transverse y and z coordinates unchanged.',
      equations: [
        {
          label: 'Standard Lorentz Boost & Interval',
          latex:
            '\\begin{aligned} \\gamma &= \\frac{1}{\\sqrt{1 - \\beta^2}}, \\quad \\beta = \\frac{v}{c} \\\\ x\' &= \\gamma(x - \\beta ct) \\\\ ct\' &= \\gamma(ct - \\beta x) \\\\ s^2 &= (ct)^2 - x^2 = (ct\')^2 - x\'^2 \\end{aligned}',
          context: 'Transverse coordinates satisfy y\' = y and z\' = z.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Tilted (x\', ct\') axes squeeze around the invariant light cone x = ct while hyperbolas of constant interval connect equal proper readings.',
      diagram: {
        kind: 'sr-lorentz-transforms',
        caption: 'Minkowski spacetime diagram showing symmetric boost tilt of ct\' and x\' toward the light cone.',
      },
    },
    workedExample: {
      title: 'Transforming Event Coordinates Across Frames',
      problem:
        'In frame $S$, a flash occurs at $x = 3\\text{ ls}$ and $ct = 5\\text{ ls}$. Frame $S\'$ moves at $\\beta = 0.6$ along $+x$. Find $(x\', ct\')$ and verify $s^2$.',
      given: ['x = 3\\text{ ls}', 'ct = 5\\text{ ls}', '\\beta = 0.6'],
      steps: [
        {
          explanation: 'Evaluate the Lorentz factor γ.',
          math: '\\gamma = \\frac{1}{\\sqrt{1 - 0.6^2}} = \\frac{1}{0.8} = 1.25',
        },
        {
          explanation: 'Compute boosted space and time coordinates.',
          math: '\\begin{aligned} x\' &= 1.25(3 - 0.6\\times 5) = 0\\text{ ls} \\\\ ct\' &= 1.25(5 - 0.6\\times 3) = 4\\text{ ls} \\end{aligned}',
        },
        {
          explanation: 'Verify spacetime interval invariance.',
          math: 's^2 = 5^2 - 3^2 = 16 = 4^2 - 0^2',
        },
      ],
      answer: 'x\' = 0 ls, ct\' = 4 ls, preserving s² = 16 ls².',
    },
    simulationId: 'sr-lorentz-minkowski',
    checkYourUnderstanding: {
      prompt: 'Under a standard Lorentz boost along the x-axis, what happens to coordinates y and z perpendicular to the motion?',
      options: [
        'They remain completely unchanged: y\' = y and z\' = z',
        'They contract by 1/γ',
        'They expand by γ',
        'They shift by ±βct',
      ],
      correctIndex: 0,
      explanation: 'Transverse symmetry across frames proves perpendicular dimensions cannot depend on boost direction.',
    },
    keywords: ['Lorentz transformation', 'Minkowski diagram', 'gamma factor', 'spacetime interval', '30.4'],
  },
  {
    id: 'sr-simultaneity',
    chapterId: 'special-relativity',
    order: 5,
    sectionNumber: '30.5',
    title: 'Relativity of simultaneity',
    shortDescription:
      'Spacelike-separated events occurring at the same time in one inertial frame happen at different times in another.',
    conceptIntro:
      'Because $ct\' = \\gamma(ct - \\beta x)$, two spatially separated events with $\\Delta t = 0$ and $\\Delta x \\neq 0$ in frame $S$ are separated in frame $S\'$ by $\\Delta t\' = -\\gamma \\beta \\Delta x / c \\neq 0$. Absolute "now" exists only along a given observer\'s tilted plane of simultaneity.',
    physicalInterpretation:
      'A passenger seated at the midpoint of a fast train sees light from the front lightning strike arrive first because the train rushes toward the front flash and away from the rear flash.',
    mathematicalFormulation: {
      summary:
        'Events separated by Δx in S fail simultaneity in S\' whenever Δx ≠ 0 and β ≠ 0; causal ordering flips only across spacelike intervals.',
      equations: [
        {
          label: 'Simultaneity Offset',
          latex:
            '\\begin{aligned} \\Delta t\' &= \\gamma\\left(\\Delta t - \\frac{v\\Delta x}{c^2}\\right) \\\\ \\Delta t = 0 &\\implies \\Delta t\' = -\\gamma\\frac{\\beta \\Delta x}{c} \\end{aligned}',
          context: 'Timelike-separated events (|cΔt| > |Δx|) preserve causal order in every inertial frame.',
        },
      ],
    },
    visualExplanation: {
      description:
        'A horizontal line t = const cuts events A and B together, whereas the tilted S\' simultaneity line intersects B earlier than A.',
      diagram: {
        kind: 'sr-simultaneity',
        caption: 'Simultaneous events (Δt = 0) along S become non-simultaneous (Δt\' ≠ 0) along tilted x\'-slices.',
      },
    },
    workedExample: {
      title: 'Clock Desynchronization Across a Train',
      problem:
        'Two fireworks detonate simultaneously in the ground frame ($\Delta t = 0$) separated by $\\Delta x = 1.0\\times 10^8\\text{ m}$ ($\\approx 0.333\\text{ ls}$). How far apart in time $\\Delta t\'$ do they occur for a spacecraft flying at $\\beta = 0.6$?',
      given: ['\\Delta x = 0.333\\text{ ls}', '\\Delta t = 0', '\\beta = 0.6', '\\gamma = 1.25'],
      steps: [
        {
          explanation: 'Insert Δt = 0 and Δx = x_front − x_rear into the Lorentz time difference formula.',
          math: '\\Delta ct\' = -\\gamma \\beta \\Delta x = -(1.25)(0.6)(0.333\\text{ ls}) = -0.25\\text{ ls}',
        },
      ],
      answer: 'Δt\' = −0.25 s; the forward detonation occurs 0.25 s earlier in the spacecraft frame.',
    },
    simulationId: 'sr-lorentz-minkowski',
    checkYourUnderstanding: {
      prompt: 'When can two inertial observers disagree on which of two events happened first?',
      options: [
        'Only when the interval between the events is spacelike (|Δx| > c|Δt|)',
        'Only when the interval is timelike',
        'Whenever both events occur at the same spatial point',
        'Never, cause always precedes effect even faster than light',
      ],
      correctIndex: 0,
      explanation: 'Timelike and lightlike causal pairs maintain Δt\' same-sign across all frames with |v| < c.',
    },
    keywords: ['simultaneity', 'spacelike interval', 'clock synchronization', '30.5'],
  },
  {
    id: 'sr-time-dilation',
    chapterId: 'special-relativity',
    order: 6,
    sectionNumber: '30.6',
    title: 'Time dilation',
    shortDescription:
      'Moving clocks tick more slowly than clocks at rest by the Lorentz factor γ: Δt = γ Δτ.',
    conceptIntro:
      'Consider a light clock bouncing vertically between mirrors separated by $H$ inside a moving train. A stationary platform observer tracks the photon traveling a longer diagonal path at the fixed speed $c$, forcing the platform interval $\\Delta t$ to exceed the clock\'s rest-frame proper time $\\Delta\\tau$ by $\\gamma$.',
    physicalInterpretation:
      'The worldline of a clock moving through space shares part of its four-velocity budget with spatial travel, leaving less advance through coordinate time.',
    mathematicalFormulation: {
      summary:
        'Proper time Δτ is the interval measured on a single clock present at both events (Δx\' = 0), which is strictly shorter than any other inertial frame\'s Δt.',
      equations: [
        {
          label: 'Time Dilation & Proper Time',
          latex:
            '\\begin{aligned} \\Delta t &= \\gamma \\Delta\\tau = \\frac{\\Delta\\tau}{\\sqrt{1 - v^2/c^2}} \\\\ d\\tau &= \\sqrt{1 - \\frac{v(t)^2}{c^2}}\\,dt \\end{aligned}',
          context: 'Moving clocks run slow; muons created in the upper atmosphere survive to sea level via time dilation.',
        },
      ],
    },
    visualExplanation: {
      description:
        'In the moving clock frame a photon bounces straight vertically, while in the lab frame it traces a wider zigzag hypotenuse at speed c.',
      diagram: {
        kind: 'sr-time-dilation',
        caption: 'Diagonal light path in lab frame forces Δt = γΔτ because photon speed stays equal to c.',
      },
    },
    workedExample: {
      title: 'High-Speed Muon Survival Time',
      problem:
        'A cosmic-ray muon has proper mean lifetime $\\tau_0 = 2.2\\,\\mu\\text{s}$ and travels earthward at $\\beta = 0.8$. Find its mean lifetime measured in the Earth lab frame.',
      given: ['\\tau_0 = 2.2\\,\\mu\\text{s}', '\\beta = 0.8'],
      steps: [
        {
          explanation: 'Compute γ = (1 − 0.8²)^(-1/2).',
          math: '\\gamma = \\frac{1}{\\sqrt{1 - 0.64}} = \\frac{1}{0.6} = \\frac{5}{3} \\approx 1.667',
        },
        {
          explanation: 'Multiply proper lifetime by γ.',
          math: '\\Delta t = \\gamma \\tau_0 = \\frac{5}{3}(2.2\\,\\mu\\text{s}) \\approx 3.67\\,\\mu\\text{s}',
        },
      ],
      answer: 'Δt ≈ 3.67 μs in the Earth frame.',
    },
    simulationId: 'sr-dilation-contraction',
    checkYourUnderstanding: {
      prompt: 'Which frame records the shortest possible time interval between two timelike-separated events at a particle\'s trajectory?',
      options: [
        'The inertial rest frame in which both events occur at the same spatial location (proper time Δτ)',
        'The frame moving closest to c relative to the particle',
        'The ground laboratory frame by definition',
        'All inertial frames measure the identical interval',
      ],
      correctIndex: 0,
      explanation: 'Any frame where Δx ≠ 0 sees a dilated interval Δt = γΔτ > Δτ.',
    },
    keywords: ['time dilation', 'proper time', 'light clock', 'muon decay', '30.6'],
  },
  {
    id: 'sr-length-contraction',
    chapterId: 'special-relativity',
    order: 7,
    sectionNumber: '30.7',
    title: 'Length contraction',
    shortDescription:
      'Objects moving parallel to their length are measured shorter than their rest-frame proper length L₀: L = L₀/γ.',
    conceptIntro:
      'Measuring the length of a moving rod requires marking both endpoints simultaneously ($\\Delta t = 0$) in the observer\'s frame. Inserting $\\Delta t = 0$ and $\\Delta x\' = L_0$ into $x\' = \\gamma(x - vt)$ immediately yields $\\Delta x = L = L_0 / \\gamma$: motion shrinks longitudinal extent without affecting transverse dimensions.',
    physicalInterpretation:
      'Because the two frames disagree on which endpoint measurements happen simultaneously, an observer moving past a ruler records its ends at non-simultaneous rest-frame instants and finds it shorter.',
    mathematicalFormulation: {
      summary:
        'Proper length L₀ is always the maximum length measured in the object\'s own rest frame; boosted observers measure L = L₀ / γ.',
      equations: [
        {
          label: 'FitzGerald–Lorentz Contraction',
          latex:
            '\\begin{aligned} L &= \\frac{L_0}{\\gamma} = L_0\\sqrt{1 - \\frac{v^2}{c^2}} \\\\ L_\\perp &= L_{\\perp,0} \\end{aligned}',
          context: 'Only the dimension parallel to the relative velocity contracts.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Compared to its rest-frame proper span L₀, a moving meter stick compressed along its motion axis reads L = L₀/γ.',
      diagram: {
        kind: 'sr-length-contraction',
        caption: 'Parallel length contracts to L₀/γ while transverse thickness stays unaffected.',
      },
    },
    workedExample: {
      title: 'Relativistic Starship Length',
      problem:
        'A spacecraft has proper rest length $L_0 = 200\\text{ m}$ and flies past an orbital beacon at $\\beta = 0.8$. What length $L$ does the beacon measure?',
      given: ['L_0 = 200\\text{ m}', '\\beta = 0.8'],
      steps: [
        {
          explanation: 'Evaluate √(1 − β²) = 1/γ.',
          math: '\\frac{1}{\\gamma} = \\sqrt{1 - 0.64} = 0.6',
        },
        {
          explanation: 'Apply length contraction along the flight axis.',
          math: 'L = \\frac{L_0}{\\gamma} = 200 \\times 0.6 = 120\\text{ m}',
        },
      ],
      answer: 'L = 120 m along the direction of travel.',
    },
    simulationId: 'sr-dilation-contraction',
    checkYourUnderstanding: {
      prompt: 'A cube of proper side 1 m flies horizontally past you at 0.6c. What dimensions do you measure?',
      options: [
        '0.8 m along the flight direction, and 1.0 m × 1.0 m in height and depth',
        '0.8 m along all three axes',
        '1.25 m along the flight direction and 1.0 m transversely',
        '1.0 m along all axes because volume is invariant',
      ],
      correctIndex: 0,
      explanation: 'With β = 0.6, 1/γ = 0.8 contracts only the parallel edge; perpendicular edges stay 1.0 m.',
    },
    keywords: ['length contraction', 'proper length', 'simultaneous endpoints', '30.7'],
  },
  {
    id: 'sr-velocity-addition',
    chapterId: 'special-relativity',
    order: 8,
    sectionNumber: '30.8',
    title: 'Relativistic velocity addition',
    shortDescription:
      'Einstein velocity composition formula ensuring combined speeds never exceed c and leaving vacuum light speed invariant.',
    conceptIntro:
      'Taking ratios of Lorentz coordinate differentials $dx/dt$ rather than simply adding velocities gives Einstein\'s velocity composition law. Even when both a frame boost $v$ and internal object speed $u_x\'$ approach $c$, their composition remains strictly bounded by $c$.',
    physicalInterpretation:
      'Adding two sub-light velocities curves asymptotically toward $c$ rather than crossing the $c$ barrier, preserving causality in all frames.',
    mathematicalFormulation: {
      summary:
        'Parallel and transverse velocity components transform differently because time differentials mix with longitudinal motion.',
      equations: [
        {
          label: 'Einstein Velocity Composition',
          latex:
            '\\begin{aligned} u_x &= \\frac{u_x\' + v}{1 + \\frac{v u_x\'}{c^2}} \\\\ u_y &= \\frac{u_y\'}{\\gamma\\left(1 + \\frac{v u_x\'}{c^2}\\right)} \\end{aligned}',
          context: 'Setting u_x\' = c returns u_x = c automatically for any boost v < c.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Unlike the linear Galilean sum u\' + v, the relativistic composition saturates smoothly at c.',
      diagram: {
        kind: 'sr-velocity-addition',
        caption: 'Relativistic velocity curve bends below Galilean sum so u remains bounded by c.',
      },
    },
    workedExample: {
      title: 'Two Approaching Relativistic Rockets',
      problem:
        'Rocket A moves east at $0.8c$ and rocket B moves east relative to A at $0.8c$? Rather, suppose rocket S\' travels at $v = 0.8c$ and launches a probe forward at $u\' = 0.8c$. Find the probe\'s speed $u$ relative to the station.',
      given: ['v = 0.8c', 'u\' = 0.8c'],
      steps: [
        {
          explanation: 'Substitute β_frame = 0.8 and β_probe\' = 0.8 into the collinear velocity addition law.',
          math: '\\beta = \\frac{0.8 + 0.8}{1 + (0.8)(0.8)} = \\frac{1.6}{1.64} \\approx 0.9756',
        },
      ],
      answer: 'u ≈ 0.976c — fast, yet strictly below c.',
    },
    simulationId: 'sr-velocity-momentum',
    checkYourUnderstanding: {
      prompt: 'If a probe inside a train moving at 0.5c fires a pulse forward at speed c inside the car, what speed does the station measure?',
      options: [
        '1.0c',
        '1.5c',
        '0.8c',
        '1.25c',
      ],
      correctIndex: 0,
      explanation: 'u = (c + 0.5c)/(1 + 0.5) = 1.5c/1.5 = c.',
    },
    keywords: ['velocity addition', 'speed of light bound', 'transverse velocity', '30.8'],
  },
  {
    id: 'sr-momentum',
    chapterId: 'special-relativity',
    order: 9,
    sectionNumber: '30.9',
    title: 'Relativistic momentum',
    shortDescription:
      'Conserved four-momentum spatial part p = γm₀v diverging smoothly as particle speed approaches c.',
    conceptIntro:
      'In elastic glancing collisions observed across Lorentz-boosted frames, Newtonian momentum $\\mathbf{p} = m_0\\mathbf{v}$ fails to stay conserved. Replacing coordinate time $dt$ with invariant proper time $d\\tau = dt/\\gamma$ defines the conserved relativistic momentum $\\mathbf{p} = m_0\\,d\\mathbf{x}/d\\tau = \\gamma m_0 \\mathbf{v}$.',
    physicalInterpretation:
      'Every extra increment of speed near $c$ demands steeply escalating momentum impulse because $\\gamma$ grows without bound as $v \\to c$.',
    mathematicalFormulation: {
      summary:
        'Spatial momentum equals the product of rest mass m₀, Lorentz factor γ, and coordinate velocity v.',
      equations: [
        {
          label: 'Relativistic Three-Momentum',
          latex:
            '\\begin{aligned} \\mathbf{p} &= m_0 \\frac{d\\mathbf{x}}{d\\tau} = \\gamma m_0 \\mathbf{v} \\\\ p &= \\frac{m_0 v}{\\sqrt{1 - v^2/c^2}} \\end{aligned}',
          context: 'Reduces smoothly to p ≈ m₀v when v ≪ c and diverges as v → c.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Relativistic momentum tracks Newtonian mv at low β before sweeping vertically toward infinity near β = 1.',
      diagram: {
        kind: 'sr-momentum',
        caption: 'Relativistic p = γm₀v diverges as v → c, preventing finite-impulse acceleration past c.',
      },
    },
    workedExample: {
      title: 'Momentum of a 0.6c Particle',
      problem:
        'Compute the relativistic momentum (in units of $m_0 c$) of a particle moving at $v = 0.6c$, and compare with the Newtonian prediction.',
      given: ['\\beta = 0.6'],
      steps: [
        {
          explanation: 'Find γ for β = 0.6.',
          math: '\\gamma = \\frac{1}{\\sqrt{1 - 0.36}} = 1.25',
        },
        {
          explanation: 'Multiply γβ to obtain p/(m₀c).',
          math: 'p = \\gamma\\beta m_0 c = (1.25)(0.6)m_0 c = 0.75\\,m_0 c',
        },
      ],
      answer: 'p = 0.75 m₀c, which is 25% larger than the classical 0.6 m₀c value.',
    },
    simulationId: 'sr-velocity-momentum',
    checkYourUnderstanding: {
      prompt: 'How does relativistic momentum p change if a particle\'s speed increases from 0.6c to 0.8c?',
      options: [
        'It increases from 0.75 m₀c to 1.333 m₀c (rising by 78%, not just 33%)',
        'It scales linearly by 0.8/0.6 = 1.333',
        'It drops because length contracts',
        'It reaches a finite maximum at m₀c',
      ],
      correctIndex: 0,
      explanation: 'At 0.8c, γ = 5/3 so γβ = 4/3 ≈ 1.333, nearly double the 0.6c value.',
    },
    keywords: ['relativistic momentum', 'proper velocity', 'four-momentum', '30.9'],
  },
  {
    id: 'sr-energy',
    chapterId: 'special-relativity',
    order: 10,
    sectionNumber: '30.10',
    title: 'Relativistic energy',
    shortDescription:
      'Work-energy integration yielding total energy E = γm₀c², rest energy E₀ = m₀c², and relativistic kinetic energy K = (γ − 1)m₀c².',
    conceptIntro:
      'Integrating work $dW = \\mathbf{F}\\cdot d\\mathbf{x} = (d\\mathbf{p}/dt)\\cdot\\mathbf{v}\\,dt$ from rest to speed $v$ shows that kinetic energy equals $K = (\\gamma - 1)m_0 c^2$. Recognizing $\\gamma m_0 c^2$ as total energy reveals that even a stationary particle stores enormous intrinsic rest energy $E_0 = m_0 c^2$.',
    physicalInterpretation:
      'Total energy splits cleanly into an invariant mass baseline $m_0 c^2$ plus the relativistic boost bonus $(\\gamma - 1)m_0 c^2$ supplied by external work.',
    mathematicalFormulation: {
      summary:
        'Conservation of total energy E = K + m₀c² remains valid in nuclear binding, particle decay, and pair creation.',
      equations: [
        {
          label: 'Total, Rest & Kinetic Energy',
          latex:
            '\\begin{aligned} E &= \\gamma m_0 c^2 = E_0 + K \\\\ E_0 &= m_0 c^2 \\\\ K &= (\\gamma - 1)m_0 c^2 \\end{aligned}',
          context: 'Rest mass energy E₀ converts into kinetic or radiant energy when bound states break apart.',
        },
      ],
    },
    visualExplanation: {
      description:
        'A stacked energy bar shows the constant rest-energy foundation m₀c² supporting the rapidly growing kinetic energy (γ − 1)m₀c².',
      diagram: {
        kind: 'sr-energy',
        caption: 'Total energy E = γm₀c² sums invariant rest energy m₀c² and relativistic kinetic energy K.',
      },
    },
    workedExample: {
      title: 'Electron Accelerated to γ = 3',
      problem:
        'An electron ($m_0 c^2 = 0.511\\text{ MeV}$) reaches $\\gamma = 3$. Compute its total energy $E$ and kinetic energy $K$.',
      given: ['m_0 c^2 = 0.511\\text{ MeV}', '\\gamma = 3'],
      steps: [
        {
          explanation: 'Multiply rest energy by γ for total energy.',
          math: 'E = \\gamma m_0 c^2 = 3(0.511) = 1.533\\text{ MeV}',
        },
        {
          explanation: 'Subtract rest energy to get kinetic energy.',
          math: 'K = (\\gamma - 1)m_0 c^2 = 2(0.511) = 1.022\\text{ MeV}',
        },
      ],
      answer: 'E = 1.533 MeV total energy, K = 1.022 MeV kinetic energy.',
    },
    simulationId: 'sr-energy-dynamics',
    checkYourUnderstanding: {
      prompt: 'At what speed v is a particle\'s relativistic kinetic energy K equal to its rest energy m₀c²?',
      options: [
        'γ = 2, giving v = (√3 / 2)c ≈ 0.866c',
        'γ = 1.5, giving v ≈ 0.745c',
        'v = 0.5c',
        'v = c',
      ],
      correctIndex: 0,
      explanation: 'K = (γ − 1)m₀c² = m₀c² implies γ = 2, so 1 − β² = 1/4 and β = √3/2.',
    },
    keywords: ['rest energy', 'mass-energy equivalence', 'relativistic kinetic energy', '30.10'],
  },
  {
    id: 'sr-energy-momentum',
    chapterId: 'special-relativity',
    order: 11,
    sectionNumber: '30.11',
    title: 'Energy-momentum relation',
    shortDescription:
      'Lorentz-invariant dispersion relation E² = (pc)² + (m₀c²)² linking massive particles and massless photons in one geometry.',
    conceptIntro:
      'Eliminating speed $v$ between $E = \\gamma m_0 c^2$ and $p = \\gamma m_0 v$ produces the invariant four-momentum norm $E^2 - (pc)^2 = (m_0 c^2)^2$. This single Pythagorean identity holds in every inertial frame and remains valid even for massless photons ($m_0 = 0$), giving $E = pc$.',
    physicalInterpretation:
      'Energy $E$, scaled momentum $pc$, and rest energy $m_0 c^2$ form a right triangle whose hypotenuse is $E$ and whose vertical leg $m_0 c^2$ never changes when you boost frames.',
    mathematicalFormulation: {
      summary:
        'The Minkowski norm of the energy-momentum four-vector (E/c, p) yields invariant rest mass m₀ across all frames.',
      equations: [
        {
          label: 'Invariant Dispersion & Speed Identity',
          latex:
            '\\begin{aligned} E^2 &= (pc)^2 + (m_0 c^2)^2 \\\\ \\frac{v}{c} &= \\frac{pc}{E} \\end{aligned}',
          context: 'For massless particles (m₀ = 0), E = pc and v = c automatically.',
        },
      ],
    },
    visualExplanation: {
      description:
        'A right triangle with legs pc and m₀c² has hypotenuse E, placing massive states on the hyperbolic sheet above the E = pc light cone.',
      diagram: {
        kind: 'sr-energy-momentum',
        caption: 'Energy-momentum Pythagorean identity E² = (pc)² + (m₀c²)² and massless limit E = pc.',
      },
    },
    workedExample: {
      title: 'Finding Energy and Speed from Momentum',
      problem:
        'A particle of rest energy $m_0 c^2 = 3\\text{ MeV}$ carries momentum $p = 4\\text{ MeV}/c$. Find its total energy $E$ and speed $\\beta = v/c$.',
      given: ['m_0 c^2 = 3\\text{ MeV}', 'pc = 4\\text{ MeV}'],
      steps: [
        {
          explanation: 'Use the Pythagorean energy-momentum triangle.',
          math: 'E = \\sqrt{(pc)^2 + (m_0 c^2)^2} = \\sqrt{4^2 + 3^2} = 5\\text{ MeV}',
        },
        {
          explanation: 'Obtain β directly from pc/E.',
          math: '\\beta = \\frac{pc}{E} = \\frac{4}{5} = 0.8',
        },
      ],
      answer: 'E = 5 MeV and v = 0.8c.',
    },
    simulationId: 'sr-energy-dynamics',
    checkYourUnderstanding: {
      prompt: 'For a massless particle such as a photon (m₀ = 0), what does E² = (pc)² + (m₀c²)² yield?',
      options: [
        'E = pc and speed v = pc²/E = c',
        'E = 0 regardless of momentum',
        'p = 0 while E remains nonzero',
        'E = ½pc',
      ],
      correctIndex: 0,
      explanation: 'Setting m₀ = 0 reduces the hyperbola to the asymptote E = pc, enforcing v = c.',
    },
    keywords: ['energy-momentum relation', 'invariant mass', 'photon momentum', '30.11'],
  },
  {
    id: 'sr-newtonian-limit',
    chapterId: 'special-relativity',
    order: 12,
    sectionNumber: '30.12',
    title: 'Newtonian limit of relativistic mechanics',
    shortDescription:
      'Low-velocity Taylor expansion (v/c ≪ 1) recovering Galilean boosts, Newtonian momentum p ≈ m₀v, and kinetic energy ½m₀v².',
    conceptIntro:
      'Every relativistic equation must match classical mechanics when speeds are far smaller than $c$ ($\\beta \\ll 1$). Expanding $\\gamma = (1 - \\beta^2)^{-1/2} = 1 + \\frac{1}{2}\\beta^2 + \\frac{3}{8}\\beta^4 + \\cdots$ shows that Galilean kinematics, $p = m_0 v$, and $K = \\frac{1}{2}m_0 v^2$ emerge as the exact leading-order low-speed approximations.',
    physicalInterpretation:
      'Everyday engineering operates deep inside the $\\beta \\lesssim 10^{-4}$ regime, where relativistic corrections lie around one part in $10^8$ yet GPS clocks still accumulate microseconds per day.',
    mathematicalFormulation: {
      summary:
        'Binomial expansion of γ recovers Newtonian ½m₀v² at order β² plus the leading relativistic O(β⁴) correction.',
      equations: [
        {
          label: 'Low-Speed Binomial Expansion',
          latex:
            '\\begin{aligned} \\gamma &= 1 + \\frac{1}{2}\\beta^2 + \\frac{3}{8}\\beta^4 + \\cdots \\\\ K &= (\\gamma - 1)m_0 c^2 \\approx \\frac{1}{2}m_0 v^2 + \\frac{3}{8}\\frac{m_0 v^4}{c^2} \\end{aligned}',
          context: 'Relativistic velocity addition u\' + v also collapses cleanly to Galilean addition as v/c → 0.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Relativistic kinetic energy (γ − 1)m₀c² hugs the Newtonian parabola ½m₀v² at small v/c before bending sharply upward.',
      diagram: {
        kind: 'sr-newtonian-limit',
        caption: 'Taylor match at low β recovering classical K ≈ ½m₀v² and Galilean momentum.',
      },
    },
    workedExample: {
      title: 'Leading Relativistic Correction at v = 0.1c',
      problem:
        'Compare the exact relativistic kinetic energy $(\\gamma - 1)m_0 c^2$ with Newtonian $\\frac{1}{2}m_0 v^2$ at $\\beta = 0.1$.',
      given: ['\\beta = 0.1'],
      steps: [
        {
          explanation: 'Compute Newtonian term β²/2 in units of m₀c².',
          math: '\\frac{K_{\\text{Newt}}}{m_0 c^2} = \\frac{0.01}{2} = 0.005000',
        },
        {
          explanation: 'Add the O(β⁴) relativistic correction (3/8)β⁴.',
          math: '\\frac{K_{\\text{rel}}}{m_0 c^2} \\approx 0.005 + \\frac{3}{8}(10^{-4}) = 0.0050375',
        },
      ],
      answer: 'At 0.1c, classical ½m₀v² is accurate to within 0.75% of the exact relativistic kinetic energy.',
    },
    simulationId: 'sr-energy-dynamics',
    checkYourUnderstanding: {
      prompt: 'Which parameter governs the fractional discrepancy between relativistic and Newtonian kinetic energy at low speeds?',
      options: [
        '(3/4)(v/c)²',
        'v/c linearly',
        'γ directly',
        '(c/v)²',
      ],
      correctIndex: 0,
      explanation: '[(γ−1) − β²/2] / (β²/2) ≈ [(3/8)β⁴] / [β²/2] = (3/4)β².',
    },
    keywords: ['Newtonian limit', 'binomial expansion', 'correspondence principle', '30.12'],
  },
  {
    id: 'sr-particle-dynamics',
    chapterId: 'special-relativity',
    order: 13,
    sectionNumber: '30.13',
    title: 'Relativistic particle dynamics',
    shortDescription:
      'Relativistic equation of motion F = dp/dt showing distinct longitudinal (γ³m₀) and transverse (γm₀) effective inertia and hyperbolic motion.',
    conceptIntro:
      'In special relativity, force remains the coordinate-time rate of change of relativistic momentum, $\\mathbf{F} = d\\mathbf{p}/dt = d(\\gamma m_0 \\mathbf{v})/dt$. Because $\\gamma$ itself depends on speed, parallel acceleration encounters an effective longitudinal inertia $\\gamma^3 m_0$ while perpendicular turning encounters only $\\gamma m_0$, making constant-force trajectories hyperbolic in spacetime.',
    physicalInterpretation:
      'It is $\\gamma^2$ times harder to push an ultra-relativistic particle forward to higher speed than to bend its path sideways in a synchrotron magnet.',
    mathematicalFormulation: {
      summary:
        'Differentiating γv splits F into components parallel and perpendicular to velocity; constant 1D force drives hyperbolic motion approaching light speed.',
      equations: [
        {
          label: 'Relativistic Force & Hyperbolic Trajectory',
          latex:
            '\\begin{aligned} \\mathbf{F} &= \\frac{d\\mathbf{p}}{dt} = \\gamma m_0\\mathbf{a} + \\gamma^3 m_0 \\frac{\\mathbf{v}\\cdot\\mathbf{a}}{c^2}\\mathbf{v} \\\\ F_\\parallel &= \\gamma^3 m_0 a_\\parallel, \\quad F_\\perp = \\gamma m_0 a_\\perp \\\\ x(t) &= \\frac{c^2}{a_0}\\left(\\sqrt{1 + \\left(\\frac{a_0 t}{c}\\right)^2} - 1\\right) \\end{aligned}',
          context: 'Constant proper acceleration a₀ = F/m₀ traces a hyperbola asymptotic to the light cone x = ct.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Starting from rest at constant force F, a particle traces a hyperbolic worldline curving smoothly into the 45° light cone asymptote.',
      diagram: {
        kind: 'sr-particle-dynamics',
        caption: 'Hyperbolic relativistic acceleration worldline and anisotropic γ³ vs γ inertia.',
      },
    },
    workedExample: {
      title: 'Longitudinal vs Transverse Synchrotron Inertia',
      problem:
        'An electron moves at $\\beta = 0.8$ ($\\gamma = 5/3$). Compare the longitudinal acceleration $a_\\parallel$ from an electric force $F$ along $\\mathbf{v}$ with the transverse acceleration $a_\\perp$ from an equal magnetic force perpendicular to $\\mathbf{v}$.',
      given: ['\\beta = 0.8', '\\gamma = 5/3'],
      steps: [
        {
          explanation: 'Use F_∥ = γ³ m₀ a_∥ and F_⊥ = γ m₀ a_⊥.',
          math: '\\frac{a_\\perp}{a_\\parallel} = \\frac{F/(\\gamma m_0)}{F/(\\gamma^3 m_0)} = \\gamma^2 = \\left(\\frac{5}{3}\\right)^2 = \\frac{25}{9} \\approx 2.78',
        },
      ],
      answer: 'Transverse acceleration is 2.78 times larger than longitudinal acceleration for the same force magnitude.',
    },
    simulationId: 'sr-energy-dynamics',
    checkYourUnderstanding: {
      prompt: 'For a particle accelerated from rest by a constant 1D force F = m₀a₀, how does its speed v(t) behave as t → ∞?',
      options: [
        'v(t) = a₀t / √(1 + (a₀t/c)²), approaching c asymptotically without reaching it',
        'v(t) = a₀t linearly forever',
        'v(t) reaches c in finite coordinate time t = c/a₀',
        'a(t) stays constant equal to F/m₀ forever',
      ],
      correctIndex: 0,
      explanation: 'p = Ft = γm₀v solves directly to v(t) = a₀t / √(1 + (a₀t/c)²), always strictly below c.',
    },
    keywords: ['relativistic dynamics', 'hyperbolic motion', 'longitudinal mass', 'DP/dt', '30.13'],
  },
];
