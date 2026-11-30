import type { TopicItem } from '../../../../types/physics';

export const WORK_ENERGY_TOPICS: TopicItem[] = [
  {
    id: 'definition-of-work',
    chapterId: 'work-energy',
    order: 1,
    sectionNumber: '7.1',
    title: 'Definition of work',
    shortDescription:
      'Define mechanical work $dW = \\vec{F}\\cdot d\\vec{r}$ as energy transferred by a force acting through a displacement.',
    conceptIntro:
      'In everyday speech, holding a heavy suitcase feels like hard work. In physics, mechanical work measures strictly the energy transferred to or from an object by a force while its point of application undergoes displacement.',
    physicalInterpretation:
      'Only the force component parallel to the instantaneous motion changes the object’s speed; a perpendicular force bends the trajectory without doing work.',
    mathematicalFormulation: {
      summary:
        'Differential work is the scalar dot product of force and infinitesimal displacement, measured in joules ($1\\text{ J} = 1\\text{ N}\\cdot\\text{m}$).',
      equations: [
        {
          label: 'Differential Work',
          latex: 'dW = \\vec{F}\\cdot d\\vec{r} = F\\,ds\\cos\\theta',
          context: 'Scalar energy transfer over an infinitesimal displacement $d\\vec{r}$ at angle $\\theta$ to $\\vec{F}$.',
        },
        {
          label: 'Units of Energy & Work',
          latex: '1\\text{ J} = 1\\text{ N}\\cdot\\text{m} = 1\\text{ kg}\\cdot\\text{m}^2/\\text{s}^2',
          context: 'Work is a signed scalar quantity, positive when helping motion and negative when opposing it.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Projecting force $\\vec{F}$ onto displacement $\\Delta\\vec{r}$ isolates the active component $F\\cos\\theta$ driving energy transfer.',
      diagram: {
        kind: 'energy-definition-work',
        caption: 'Only the parallel projection F cos θ contributes to mechanical work W = F · Δr.',
      },
    },
    workedExample: {
      title: 'Pulling a Crate at an Angle',
      problem:
        'A worker pulls a crate $6.0\\text{ m}$ horizontally using a $50\\text{ N}$ tension angled $37^\\circ$ above the floor. How much work does the tension do?',
      given: ['F = 50\\text{ N}', 'd = 6.0\\text{ m}', '\\theta = 37^\\circ', '\\cos 37^\\circ \\approx 0.80'],
      steps: [
        {
          explanation: 'Find the force component parallel to the horizontal displacement.',
          math: 'F_\\parallel = F\\cos 37^\\circ = 50(0.80) = 40\\text{ N}',
        },
        {
          explanation: 'Multiply by displacement $d$.',
          math: 'W = F_\\parallel d = 40 \\times 6.0 = 240\\text{ J}',
        },
      ],
      answer: '$240\\text{ J}$.',
    },
    simulationId: 'energy-work-theorem',
    checkYourUnderstanding: {
      prompt: 'When you carry a $15\\text{ kg}$ backpack horizontally at constant velocity across flat ground for $20\\text{ m}$, how much work does the upward normal force of your shoulders do?',
      options: ['3000 J', '300 J', 'Zero joules', '−3000 J'],
      correctIndex: 2,
      explanation: 'Upward support is perpendicular ($\\theta = 90^\\circ$) to horizontal displacement, so $\\cos 90^\\circ = 0$ and $W = 0$.',
    },
    keywords: ['7.1', 'definition of work', 'dot product', 'joule', 'energy transfer'],
  },
  {
    id: 'work-done-by-constant-forces',
    chapterId: 'work-energy',
    order: 2,
    sectionNumber: '7.2',
    title: 'Work done by constant forces',
    shortDescription:
      'Evaluate $W = \\vec{F}\\cdot\\Delta\\vec{r} = Fd\\cos\\theta$ when both force magnitude and direction remain fixed.',
    conceptIntro:
      'When a force $\\vec{F}$ stays constant across a straight displacement $\\Delta\\vec{r}$, integration collapses into a single dot product between the force vector and the displacement vector.',
    physicalInterpretation:
      'For $\\theta < 90^\\circ$, work is positive (adding energy); for $\\theta = 90^\\circ$, work is zero; for $\\theta > 90^\\circ$, work is negative (removing energy).',
    mathematicalFormulation: {
      summary:
        'Total work on a body pushed by multiple constant forces equals the sum of individual works, or equivalently the dot product of $\\vec{F}_{\\text{net}}$ with $\\Delta\\vec{r}$.',
      equations: [
        {
          label: 'Constant-Force Dot Product',
          latex: 'W = \\vec{F}\\cdot\\Delta\\vec{r} = F_x\\Delta x + F_y\\Delta y + F_z\\Delta z = Fd\\cos\\theta',
          context: 'Algebraic component sum matches magnitude-angle projection.',
        },
        {
          label: 'Net Work by Superposition',
          latex: 'W_{\\text{net}} = \\sum_i W_i = \\left(\\sum_i \\vec{F}_i\\right)\\cdot\\Delta\\vec{r} = \\vec{F}_{\\text{net}}\\cdot\\Delta\\vec{r}',
          context: 'Works cleanly whenever every force is uniform along the displacement.',
        },
      ],
    },
    visualExplanation: {
      description:
        'A sled pulled forward experiences positive work from the pull, zero work from normal support and gravity on flat ground, and negative work from kinetic friction.',
      diagram: {
        kind: 'energy-constant-work',
        caption: 'Forces parallel to motion do positive work, perpendicular forces do zero work, and opposing friction does negative work.',
      },
    },
    workedExample: {
      title: 'Net Work with Pull and Friction',
      problem:
        'A $40\\text{ N}$ horizontal pull drags a box $5.0\\text{ m}$ across a floor where constant kinetic friction is $12\\text{ N}$. Find the work done by each force and $W_{\\text{net}}$.',
      given: ['F_{\\text{pull}} = 40\\text{ N}', 'f_k = 12\\text{ N}', 'd = 5.0\\text{ m}'],
      steps: [
        {
          explanation: 'Compute positive work by the forward pull ($\\theta = 0^\\circ$).',
          math: 'W_{\\text{pull}} = 40(5.0)\\cos 0^\\circ = +200\\text{ J}',
        },
        {
          explanation: 'Compute negative work by opposing friction ($\\theta = 180^\\circ$), zero work by $N$ and $mg$, and sum.',
          math: 'W_f = 12(5.0)\\cos 180^\\circ = -60\\text{ J}, \\quad W_{\\text{net}} = 200 - 60 = +140\\text{ J}',
        },
      ],
      answer: '$W_{\\text{pull}} = 200\\text{ J}$, $W_f = -60\\text{ J}$, $W_N = W_g = 0$, and $W_{\\text{net}} = +140\\text{ J}$.',
    },
    simulationId: 'energy-work-theorem',
    checkYourUnderstanding: {
      prompt: 'A constant force $\\vec{F} = (4\\hat{i} - 3\\hat{j})\\text{ N}$ acts through displacement $\\Delta\\vec{r} = (5\\hat{i} + 2\\hat{j})\\text{ m}$. What work does it perform?',
      options: ['26 J', '14 J', '20 J', '10 J'],
      correctIndex: 1,
      explanation: '$W = F_x\\Delta x + F_y\\Delta y = (4)(5) + (-3)(2) = 20 - 6 = 14\\text{ J}$.',
    },
    keywords: ['7.2', 'constant force', 'dot product', 'net work', 'friction work'],
  },
  {
    id: 'work-done-by-variable-forces',
    chapterId: 'work-energy',
    order: 3,
    sectionNumber: '7.3',
    title: 'Work done by variable forces',
    shortDescription:
      'Integrate $W = \\int_{x_1}^{x_2} F_x(x)\\,dx$ as the signed area under a force–position graph.',
    conceptIntro:
      'Most real forces—such as stretching a spring, compressing gas, or gravitational pull over astronomical distances—vary with position rather than staying constant.',
    physicalInterpretation:
      'Breaking displacement into tiny strips $dx$ over which $F_x(x)$ is nearly uniform turns total work into the signed geometric area under the $F_x$-versus-$x$ curve.',
    mathematicalFormulation: {
      summary:
        'For 1D motion along the $x$-axis, integrating $F_x(x)$ yields exact work, including the classic spring formula $W_s = -\\frac{1}{2}k(x_2^2 - x_1^2)$.',
      equations: [
        {
          label: '1D Variable-Force Integral',
          latex: 'W = \\lim_{\\Delta x\\to 0}\\sum_i F_x(x_i)\\,\\Delta x = \\int_{x_1}^{x_2} F_x(x)\\,dx',
          context: 'Area above the $x$-axis adds positive work; area below contributes negative work.',
        },
        {
          label: 'Hookean Spring Work',
          latex: 'W_s = \\int_{x_1}^{x_2} (-kx)\\,dx = -\\tfrac{1}{2}k\\!\\left(x_2^2 - x_1^2\\right)',
          context: 'Restoring spring force does negative work while stretched outward from $x = 0$.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Each narrow vertical strip of width $dx$ and height $F(x)$ contributes differential work $dW = F(x)\\,dx$.',
      diagram: {
        kind: 'energy-variable-work',
        caption: 'Total work equals the shaded area under the force-position curve F(x) from x₁ to x₂.',
      },
    },
    workedExample: {
      title: 'Work Stretching a Spring from x₁ to x₂',
      problem:
        'An ideal spring ($k = 200\\text{ N/m}$) is stretched slowly from $x_1 = 0.10\\text{ m}$ to $x_2 = 0.30\\text{ m}$. Find the work done by the spring and by the external agent.',
      given: ['k = 200\\text{ N/m}', 'x_1 = 0.10\\text{ m}', 'x_2 = 0.30\\text{ m}'],
      steps: [
        {
          explanation: 'Integrate the spring restoring force $F_s = -kx$ from $x_1$ to $x_2$.',
          math: 'W_s = -\\tfrac{1}{2}(200)\\left(0.30^2 - 0.10^2\\right) = -100(0.09 - 0.01) = -8.0\\text{ J}',
        },
        {
          explanation: 'An external pull balancing the spring ($F_{\\text{ext}} = +kx$) does opposite positive work.',
          math: 'W_{\\text{ext}} = +\\tfrac{1}{2}k(x_2^2 - x_1^2) = +8.0\\text{ J}',
        },
      ],
      answer: '$W_s = -8.0\\text{ J}$ and $W_{\\text{ext}} = +8.0\\text{ J}$.',
    },
    simulationId: 'energy-work-theorem',
    checkYourUnderstanding: {
      prompt: 'A force $F(x) = 6x^2\\text{ N}$ pushes a particle along the $x$-axis from $x = 0$ to $x = 2\\text{ m}$. How much work does it do?',
      options: ['12 J', '16 J', '24 J', '48 J'],
      correctIndex: 1,
      explanation: '$W = \\int_0^2 6x^2\\,dx = [2x^3]_0^2 = 2(8) = 16\\text{ J}$.',
    },
    keywords: ['7.3', 'variable force', 'area under F-x', 'spring integral', 'Hooke'],
  },
  {
    id: 'work-as-a-line-integral',
    chapterId: 'work-energy',
    order: 4,
    sectionNumber: '7.4',
    title: 'Work as a line integral',
    shortDescription:
      'Compute work along curved 2D/3D paths via $W = \\int_C \\vec{F}(\\vec{r})\\cdot d\\vec{r}$.',
    conceptIntro:
      'Particles rarely travel along a straight coordinate axis. Along any curved path $C$ in space, both the force vector $\\vec{F}(\\vec{r})$ and the path tangent direction $d\\vec{r}$ can continuously rotate.',
    physicalInterpretation:
      'Parameterizing position by $\\vec{r}(t)$ turns the line integral into an ordinary time integral $\\int (\\vec{F}\\cdot\\vec{v})\\,dt$, accumulating tangential pushes along the exact route.',
    mathematicalFormulation: {
      summary:
        'The line integral sums dot products $\\vec{F}\\cdot d\\vec{r}$ over every tangent segment along curve $C$.',
      equations: [
        {
          label: 'Cartesian Line Integral',
          latex: 'W = \\int_C \\vec{F}\\cdot d\\vec{r} = \\int_C \\left(F_x\\,dx + F_y\\,dy + F_z\\,dz\\right)',
          context: 'Evaluate by substituting $y(x)$ and $dy = y\'(x)\\,dx$ or a parameter $t$.',
        },
        {
          label: 'Parametric Form',
          latex: 'W = \\int_{t_1}^{t_2} \\vec{F}(\\vec{r}(t))\\cdot \\frac{d\\vec{r}}{dt}\\,dt',
          context: 'Reduces any multi-dimensional curve integral to a single 1D integral.',
        },
      ],
    },
    visualExplanation: {
      description:
        'At every point along curve $C$ from $A$ to $B$, work accumulates the projection of $\\vec{F}(\\vec{r})$ onto local path tangent $d\\vec{r}$.',
      diagram: {
        kind: 'energy-line-integral',
        caption: 'Work along curve C integrates F(r) · dr at each tangent step from A to B.',
      },
    },
    workedExample: {
      title: 'Line Integral Along a Parabolic Path',
      problem:
        'Evaluate the work done by $\\vec{F} = (y\\hat{i} + 2x\\hat{j})\\text{ N}$ from $(0,0)$ to $(2,4)\\text{ m}$ along the parabola $y = x^2$.',
      given: ['\\vec{F} = (y, 2x)', 'y = x^2', 'dy = 2x\\,dx', 'x \\in [0, 2]'],
      steps: [
        {
          explanation: 'Substitute $y = x^2$ and $dy = 2x\\,dx$ into $F_x\\,dx + F_y\\,dy$.',
          math: 'W = \\int_0^2 \\left(x^2\\,dx + 2x(2x\\,dx)\\right) = \\int_0^2 5x^2\\,dx',
        },
        {
          explanation: 'Integrate from $0$ to $2$.',
          math: 'W = \\left[\\frac{5}{3}x^3\\right]_0^2 = \\frac{40}{3} \\approx 13.3\\text{ J}',
        },
      ],
      answer: '$40/3\\text{ J} \\approx 13.3\\text{ J}$.',
    },
    simulationId: 'energy-work-theorem',
    checkYourUnderstanding: {
      prompt: 'For the nonconservative vortex force $\\vec{F} = (-y\\hat{i} + x\\hat{j})\\text{ N}$ around a counterclockwise circle of radius $R$ ($ds = R\\,d\\theta$), the work done in one full loop is:',
      options: ['0 J', '$2\\pi R^2\\text{ J}$', '$\\pi R^2\\text{ J}$', '$-2\\pi R^2\\text{ J}$'],
      correctIndex: 1,
      explanation: '$\\vec{F}$ has constant magnitude $R$ tangent to the counterclockwise circle everywhere, so $\\oint \\vec{F}\\cdot d\\vec{r} = R(2\\pi R) = 2\\pi R^2\\text{ J}$.',
    },
    keywords: ['7.4', 'line integral', 'path integral', 'F dot dr', 'curved trajectory'],
  },
  {
    id: 'kinetic-energy',
    chapterId: 'work-energy',
    order: 5,
    sectionNumber: '7.5',
    title: 'Kinetic energy',
    shortDescription:
      'Quantify energy of motion via $K = \\tfrac{1}{2}mv^2 = \\tfrac{p^2}{2m}$, strictly non-negative and quadratic in speed.',
    conceptIntro:
      'A moving object carries the capacity to push, deform, or lift another object upon contact. Kinetic energy $K$ captures this translational energy of motion using only mass and speed squared.',
    physicalInterpretation:
      'Because $v^2 = \\vec{v}\\cdot\\vec{v} \\ge 0$, kinetic energy is always zero or positive and depends on speed rather than direction—yet it doubles with mass and quadruples when speed doubles.',
    mathematicalFormulation: {
      summary:
        'Translational kinetic energy links mass, speed, and linear momentum magnitude $p = mv$.',
      equations: [
        {
          label: 'Translational Kinetic Energy',
          latex: 'K = \\tfrac{1}{2}m|\\vec{v}|^2 = \\tfrac{1}{2}m(v_x^2 + v_y^2 + v_z^2)',
          context: 'Always $\\ge 0$; quadruples when speed doubles.',
        },
        {
          label: 'Momentum Form',
          latex: 'K = \\frac{p^2}{2m}',
          context: 'Useful in collisions: for fixed momentum $p$, lighter objects carry higher kinetic energy.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Plotting $K$ against speed $v$ reveals an upward-opening parabola: doubling $v$ multiplies stopping distance and kinetic energy by $4$.',
      diagram: {
        kind: 'energy-kinetic',
        caption: 'Quadratic scaling K = ½mv²: doubling speed v quadruples kinetic energy K.',
      },
    },
    workedExample: {
      title: 'Comparing Momentum and Kinetic Energy',
      problem:
        'A $2.0\\text{ kg}$ cart moves at $6.0\\text{ m/s}$. Find its kinetic energy, and find the new speed if its kinetic energy triples.',
      given: ['m = 2.0\\text{ kg}', 'v_1 = 6.0\\text{ m/s}', 'K_2 = 3K_1'],
      steps: [
        {
          explanation: 'Compute initial kinetic energy $K_1$.',
          math: 'K_1 = \\tfrac{1}{2}(2.0)(6.0)^2 = 36\\text{ J}',
        },
        {
          explanation: 'Solve $K_2 = 108\\text{ J} = \\tfrac{1}{2}mv_2^2$ for $v_2$.',
          math: 'v_2 = \\sqrt{\\frac{2(108)}{2.0}} = \\sqrt{108} = 6\\sqrt{3} \\approx 10.4\\text{ m/s}',
        },
      ],
      answer: '$K_1 = 36\\text{ J}$ and $v_2 \\approx 10.4\\text{ m/s}$.',
    },
    simulationId: 'energy-work-theorem',
    checkYourUnderstanding: {
      prompt: 'A $1\\text{ kg}$ ball and a $4\\text{ kg}$ block have the exact same momentum magnitude $p = 8\\text{ kg}\\cdot\\text{m/s}$. Which carries more kinetic energy?',
      options: [
        'The 4 kg block (4× more)',
        'They have equal kinetic energy',
        'The 1 kg ball (4× more)',
        'Neither has kinetic energy',
      ],
      correctIndex: 2,
      explanation: 'Since $K = p^2/(2m)$ at fixed $p$, kinetic energy varies inversely with $m$, giving the $1\\text{ kg}$ ball $32\\text{ J}$ vs. $8\\text{ J}$.',
    },
    keywords: ['7.5', 'kinetic energy', 'half mv squared', 'momentum energy', 'speed squared'],
  },
  {
    id: 'work-energy-theorem',
    chapterId: 'work-energy',
    order: 6,
    sectionNumber: '7.6',
    title: 'Work-energy theorem',
    shortDescription:
      'Prove $W_{\\text{net}} = \\Delta K = K_f - K_i$ directly from Newton’s Second Law and chain-rule integration.',
    conceptIntro:
      'Instead of tracking acceleration step by step through time, the Work–Energy Theorem bridges forces directly to changes in speed across position.',
    physicalInterpretation:
      'Positive net work boosts kinetic energy ($K_f > K_i$), negative net work drains it ($K_f < K_i$), and zero net work leaves speed unchanged.',
    mathematicalFormulation: {
      summary:
        'Substituting $\\vec{F}_{\\text{net}} = m\\,d\\vec{v}/dt$ into the line integral converts $d\\vec{r} = \\vec{v}\\,dt$ into an exact differential of $\\frac{1}{2}mv^2$.',
      equations: [
        {
          label: 'Chain-Rule Derivation',
          latex: 'W_{\\text{net}} = \\int m\\frac{d\\vec{v}}{dt}\\cdot\\vec{v}\\,dt = \\int_{v_i}^{v_f} m\\vec{v}\\cdot d\\vec{v} = \\tfrac{1}{2}mv_f^2 - \\tfrac{1}{2}mv_i^2',
          context: 'Holds for constant or variable net forces along straight or curved 3D paths.',
        },
        {
          label: 'Work–Energy Theorem',
          latex: 'W_{\\text{net}} = \\Delta K = K_f - K_i',
          context: 'Applies in any inertial frame using the net work of all real forces.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Net mechanical work acts like an energy deposit or withdrawal changing initial kinetic bar $K_1$ directly into final kinetic bar $K_2$.',
      diagram: {
        kind: 'energy-work-theorem',
        caption: 'Net work Wnet equals the change in kinetic energy ΔK = K₂ − K₁.',
      },
    },
    workedExample: {
      title: 'Braking Distance via Work–Energy',
      problem:
        'A $1200\\text{ kg}$ car moving at $20\\text{ m/s}$ locks its brakes under constant kinetic friction $f_k = 6000\\text{ N}$. Find the stopping distance.',
      given: ['m = 1200\\text{ kg}', 'v_i = 20\\text{ m/s}', 'v_f = 0', 'f_k = 6000\\text{ N}'],
      steps: [
        {
          explanation: 'Set net work $-f_k d$ equal to $\\Delta K = 0 - \\tfrac{1}{2}mv_i^2$.',
          math: '-6000\\,d = -\\tfrac{1}{2}(1200)(20)^2 = -240{,}000\\text{ J}',
        },
        {
          explanation: 'Solve for stopping distance $d$.',
          math: 'd = \\frac{240{,}000}{6000} = 40\\text{ m}',
        },
      ],
      answer: '$40\\text{ m}$.',
    },
    simulationId: 'energy-work-theorem',
    checkYourUnderstanding: {
      prompt: 'An object slides at $4.0\\text{ m/s}$ ($K_i = 16\\text{ J}$) onto a rough patch that does $-12\\text{ J}$ of net work on it. Its final kinetic energy and speed are:',
      options: ['28 J and 5.3 m/s', '4 J and 2.0 m/s', '4 J and 1.0 m/s', '12 J and 3.5 m/s'],
      correctIndex: 1,
      explanation: '$K_f = 16 - 12 = 4\\text{ J}$. Since $K = \\tfrac{1}{2}mv^2$ dropped by $1/4$, speed halves from $4.0$ to $2.0\\text{ m/s}$.',
    },
    keywords: ['7.6', 'work-energy theorem', 'delta K', 'stopping distance', 'net work'],
  },
  {
    id: 'conservative-and-nonconservative-forces',
    chapterId: 'work-energy',
    order: 7,
    sectionNumber: '7.7',
    title: 'Conservative and nonconservative forces',
    shortDescription:
      'Distinguish path-independent conservative forces ($\\oint \\vec{F}\\cdot d\\vec{r} = 0$) from path-dependent dissipative forces.',
    conceptIntro:
      'If you hike from a valley floor to a mountain summit, gravity subtracts the exact same mechanical work whether you take a steep scramble or gentle switchbacks. Kinetic friction, however, removes more energy on the longer trail.',
    physicalInterpretation:
      'Conservative forces store reversible energy that can be recovered completely on any return trip; nonconservative forces convert ordered mechanical work into thermal energy or irreversible input/loss.',
    mathematicalFormulation: {
      summary:
        'Four equivalent conditions identify a conservative force, including zero closed-loop work and vanishing curl in simply connected regions.',
      equations: [
        {
          label: 'Path Independence & Closed Loop',
          latex: 'W_{A\\to B}^{\\text{path }1} = W_{A\\to B}^{\\text{path }2} \\iff \\oint \\vec{F}\\cdot d\\vec{r} = 0',
          context: 'Round-trip work by gravity or an ideal spring is identically zero.',
        },
        {
          label: 'Curl Test (Differential Criterion)',
          latex: '\\nabla \\times \\vec{F} = \\vec{0} \\quad\\Big(\\text{in 2D: } \\frac{\\partial F_y}{\\partial x} = \\frac{\\partial F_x}{\\partial y}\\Big)',
          context: 'Checks whether $\\vec{F}$ derives from a scalar potential $-\\nabla U$.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Between the same endpoints, conservative paths yield identical work, whereas longer rough paths produce strictly more negative friction work.',
      diagram: {
        kind: 'energy-conservative-paths',
        caption: 'Conservative work depends only on endpoints; friction work depends on total path length.',
      },
    },
    workedExample: {
      title: 'Checking Two Paths Against Friction and Gravity',
      problem:
        'A $2.0\\text{ kg}$ block moves $3.0\\text{ m}$ east and $4.0\\text{ m}$ north across a rough flat table ($f_k = 5.0\\text{ N}$). Compare work by gravity ($g = 9.8\\text{ m/s}^2$) and friction along the straight diagonal versus the two-leg axis route.',
      given: ['\\Delta x = 3.0\\text{ m}', '\\Delta y = 4.0\\text{ m}', 'f_k = 5.0\\text{ N}'],
      steps: [
        {
          explanation: 'Gravity is perpendicular to the horizontal table along every path, so $W_g = 0$ on both routes.',
          math: 'W_{g,\\text{diag}} = W_{g,\\text{legs}} = 0\\text{ J}',
        },
        {
          explanation: 'Diagonal length is $\\sqrt{3^2+4^2} = 5.0\\text{ m}$, while two-leg distance is $3+4 = 7.0\\text{ m}$.',
          math: 'W_{f,\\text{diag}} = -5(5) = -25\\text{ J}, \\quad W_{f,\\text{legs}} = -5(7) = -35\\text{ J}',
        },
      ],
      answer: 'Conservative $W_g = 0$ on both paths; nonconservative $W_f = -25\\text{ J}$ (diagonal) vs. $-35\\text{ J}$ (two-leg).',
    },
    simulationId: 'energy-work-theorem',
    checkYourUnderstanding: {
      prompt: 'Which force field below is conservative?',
      options: [
        'Kinetic friction $\\vec{f}_k = -\\mu_k N\\hat{v}$',
        'Vortex field $\\vec{F} = -y\\hat{i} + x\\hat{j}$',
        'Central inverse-square gravity $\\vec{F} = -\\frac{GMm}{r^2}\\hat{r}$',
        'Fluid drag $\\vec{F}_d = -b\\vec{v}$',
      ],
      correctIndex: 2,
      explanation: 'Central forces depending only on radial distance $r$ satisfy $\\nabla\\times\\vec{F} = \\vec{0}$ and store reversible potential energy.',
    },
    keywords: ['7.7', 'conservative force', 'nonconservative', 'path independence', 'curl zero'],
  },
  {
    id: 'potential-energy',
    chapterId: 'work-energy',
    order: 8,
    sectionNumber: '7.8',
    title: 'Potential energy',
    shortDescription:
      'Associate configuration-dependent potential energy $U(\\vec{r})$ with conservative forces via $\\Delta U = -W_c$ and $\\vec{F} = -\\nabla U$.',
    conceptIntro:
      'Whenever a force is conservative, its work between any two positions depends only on the starting and ending coordinates. That path independence lets us assign a stored-energy number $U(\\vec{r})$ to each configuration.',
    physicalInterpretation:
      'Potential energy belongs to the interacting system (such as Earth + ball, or mass + spring). A conservative force always pushes the system downhill toward lower $U$, doing positive work as $U$ decreases.',
    mathematicalFormulation: {
      summary:
        'Change in potential energy is the negative of conservative work, and the force is the negative spatial derivative (gradient) of $U$.',
      equations: [
        {
          label: 'Potential Energy Definition',
          latex: '\\Delta U = U_B - U_A = -\\int_A^B \\vec{F}_c\\cdot d\\vec{r} = -W_c',
          context: 'Only differences $\\Delta U$ are physically measurable; the reference zero $U(\\vec{r}_0) = 0$ is arbitrary.',
        },
        {
          label: 'Force from Potential Gradient',
          latex: 'F_x = -\\frac{dU}{dx}, \\qquad \\vec{F}_c = -\\nabla U = -\\left(\\frac{\\partial U}{\\partial x}\\hat{i} + \\frac{\\partial U}{\\partial y}\\hat{j} + \\frac{\\partial U}{\\partial z}\\hat{k}\\right)',
          context: 'Steeper upward slopes in $U(x)$ correspond to stronger restoring forces in $-x$.',
        },
      ],
    },
    visualExplanation: {
      description:
        'At any coordinate $x$, the tangent slope $+dU/dx$ sets the magnitude of the conservative force while the minus sign points $F$ downhill.',
      diagram: {
        kind: 'energy-potential-general',
        caption: 'Force F = −dU/dx always points toward decreasing potential energy U(x).',
      },
    },
    workedExample: {
      title: 'Recovering Force from a Cubic Potential',
      problem:
        'A particle moves along the $x$-axis in a potential $U(x) = (2.0\\text{ J/m}^3)x^3 - (6.0\\text{ J/m})x$. Find the force $F_x(x)$ and evaluate it at $x = 2.0\\text{ m}$.',
      given: ['U(x) = 2x^3 - 6x', 'x = 2.0\\text{ m}'],
      steps: [
        {
          explanation: 'Differentiate $U(x)$ and apply the minus sign.',
          math: 'F_x(x) = -\\frac{dU}{dx} = -(6x^2 - 6) = 6 - 6x^2',
        },
        {
          explanation: 'Evaluate at $x = 2.0\\text{ m}$.',
          math: 'F_x(2.0) = 6 - 6(2.0)^2 = -18\\text{ N}',
        },
      ],
      answer: '$F_x(x) = (6 - 6x^2)\\text{ N}$, giving $-18\\text{ N}$ at $x = 2.0\\text{ m}$.',
    },
    simulationId: 'energy-potential-wells',
    checkYourUnderstanding: {
      prompt: 'If a conservative force does $+45\\text{ J}$ of work on a system as it moves from state $A$ to state $B$, what is $\\Delta U = U_B - U_A$?',
      options: ['+45 J', '−45 J', '0 J', '+90 J'],
      correctIndex: 1,
      explanation: 'By definition $\\Delta U = -W_c = -(+45\\text{ J}) = -45\\text{ J}$: stored potential energy drops to fuel kinetic energy.',
    },
    keywords: ['7.8', 'potential energy', 'negative gradient', 'dU dx', 'reference level'],
  },
  {
    id: 'gravitational-potential-energy',
    chapterId: 'work-energy',
    order: 9,
    sectionNumber: '7.9',
    title: 'Gravitational potential energy',
    shortDescription:
      'Model both near-surface uniform weight energy $U_g = mgy$ and universal astronomical potential $U_G(r) = -GMm/r$.',
    conceptIntro:
      'Lifting an object against gravity stores energy in the Earth–object gravitational field. Near Earth’s surface where $g$ is constant, this rises linearly with altitude $y$; across planetary distances, it follows an inverse-$r$ well.',
    physicalInterpretation:
      'Setting $y = 0$ anywhere shifts $U_g = mgy$ by a constant without changing $\\Delta U_g = mg\\Delta y$ or motion. At cosmic scales, placing $U_G(\\infty) = 0$ makes bound orbits have negative $U_G(r)$.',
    mathematicalFormulation: {
      summary:
        'Both gravitational formulas share the exact identity $\\Delta U_g = -W_g$.',
      equations: [
        {
          label: 'Near-Surface Gravitational Potential Energy',
          latex: 'U_g(y) = mgy, \\qquad \\Delta U_g = mg(y_f - y_i)',
          context: 'Valid when elevation change is small compared with planetary radius $R_E$.',
        },
        {
          label: 'Universal Gravitational Potential Energy',
          latex: 'U_G(r) = -\\frac{GMm}{r} \\quad (U_G(\\infty) = 0)',
          context: 'Yields radial inward force $F_r = -dU_G/dr = -GMm/r^2$ and escape speed $v_{\\text{esc}} = \\sqrt{2GM/R}$.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Only vertical height change $y$ matters for $U_g = mgy$; moving sideways at constant altitude adds zero gravitational potential energy.',
      diagram: {
        kind: 'energy-gravitational-pe',
        caption: 'Near-Earth gravitational potential energy Ug = mgy relative to a chosen y = 0 datum.',
      },
    },
    workedExample: {
      title: 'Height Change on a Roller Coaster Track',
      problem:
        'A $400\\text{ kg}$ coaster car drops from a $28\\text{ m}$ peak into a $6.0\\text{ m}$ dip ($g = 9.8\\text{ m/s}^2$). Compute $\\Delta U_g$ and the work done by gravity.',
      given: ['m = 400\\text{ kg}', 'y_i = 28\\text{ m}', 'y_f = 6.0\\text{ m}', 'g = 9.8\\text{ m/s}^2'],
      steps: [
        {
          explanation: 'Find $\\Delta U_g = mg(y_f - y_i)$.',
          math: '\\Delta U_g = 400(9.8)(6.0 - 28) = -86{,}240\\text{ J}',
        },
        {
          explanation: 'Use $W_g = -\\Delta U_g$.',
          math: 'W_g = +86{,}240\\text{ J} \\approx +86.2\\text{ kJ}',
        },
      ],
      answer: '$\\Delta U_g = -86.2\\text{ kJ}$ and $W_g = +86.2\\text{ kJ}$.',
    },
    simulationId: 'energy-conservation-dissipation',
    checkYourUnderstanding: {
      prompt: 'Three identical balls are launched with the same speed from cliff height $h$: straight up, horizontally, and at $45^\\circ$ down. Neglecting drag, which ball hits the valley floor below with the greatest speed?',
      options: [
        'The ball thrown straight down',
        'The ball thrown straight up',
        'All three hit with the exact same speed',
        'The ball thrown horizontally',
      ],
      correctIndex: 2,
      explanation: 'All three start with identical $K_i + mgh$ and lose identical $mgh$ to reach $y = 0$, yielding the same $K_f$ and impact speed.',
    },
    keywords: ['7.9', 'gravitational potential energy', 'mgy', 'escape velocity', 'universal potential'],
  },
  {
    id: 'elastic-potential-energy',
    chapterId: 'work-energy',
    order: 10,
    sectionNumber: '7.10',
    title: 'Elastic potential energy',
    shortDescription:
      'Store reversible deformation energy in a Hookean spring via $U_s = \\tfrac{1}{2}kx^2$.',
    conceptIntro:
      'Compressing or stretching an elastic spring stores energy regardless of which direction you deform it. Releasing the block converts that elastic deformation cleanly back into kinetic energy.',
    physicalInterpretation:
      'Because $U_s = \\frac{1}{2}kx^2$ depends on $x^2$, both $+x$ extension and $-x$ compression store positive elastic energy symmetric about equilibrium $x = 0$.',
    mathematicalFormulation: {
      summary:
        'Integrating $-(-kx)$ from equilibrium $x = 0$ yields a quadratic parabolic well whose stiffness scales with $k$.',
      equations: [
        {
          label: 'Elastic Potential Energy',
          latex: 'U_s(x) = \\tfrac{1}{2}kx^2, \\qquad \\Delta U_s = \\tfrac{1}{2}kx_f^2 - \\tfrac{1}{2}kx_i^2',
          context: 'Always $\\ge 0$ when $x$ is measured from the unstretched length.',
        },
        {
          label: 'Restoring Derivative',
          latex: 'F_s = -\\frac{dU_s}{dx} = -kx',
          context: 'Recovers Hooke’s law pointing toward equilibrium $x = 0$.',
        },
      ],
    },
    visualExplanation: {
      description:
        'A horizontal spring–mass oscillator exchanges kinetic energy at $x = 0$ with parabolic elastic potential energy $U_s = \\frac{1}{2}kx^2$ at the turnarounds $\\pm x_{\\max}$.',
      diagram: {
        kind: 'energy-elastic-pe',
        caption: 'Parabolic spring potential Us = ½kx² is symmetric for tension (+x) and compression (−x).',
      },
    },
    workedExample: {
      title: 'Launching a Mass from a Compressed Spring',
      problem:
        'A $0.50\\text{ kg}$ glider is pressed $0.20\\text{ m}$ against a horizontal spring ($k = 400\\text{ N/m}$) on a frictionless air track and released. Find the launch speed.',
      given: ['m = 0.50\\text{ kg}', 'k = 400\\text{ N/m}', 'x_i = -0.20\\text{ m}', 'x_f = 0'],
      steps: [
        {
          explanation: 'Compute stored elastic energy before release.',
          math: 'U_{s,i} = \\tfrac{1}{2}(400)(-0.20)^2 = 8.0\\text{ J}',
        },
        {
          explanation: 'Equate $U_{s,i}$ to final kinetic energy $\\tfrac{1}{2}mv_f^2$.',
          math: 'v_f = \\sqrt{\\frac{2(8.0)}{0.50}} = \\sqrt{32} \\approx 5.66\\text{ m/s}',
        },
      ],
      answer: '$5.66\\text{ m/s}$.',
    },
    simulationId: 'energy-conservation-dissipation',
    checkYourUnderstanding: {
      prompt: 'If a spring is compressed by twice the distance ($2x$ instead of $x$), how does the stored elastic potential energy change?',
      options: ['Doubles', 'Triples', 'Quadruples', 'Increases by $\\sqrt{2}$'],
      correctIndex: 2,
      explanation: 'Since $U_s = \\tfrac{1}{2}kx^2$, doubling $x$ multiplies $U_s$ by $2^2 = 4$.',
    },
    keywords: ['7.10', 'elastic potential energy', 'spring energy', 'Hooke law', 'compression'],
  },
  {
    id: 'potential-energy-diagrams',
    chapterId: 'work-energy',
    order: 11,
    sectionNumber: '7.11',
    title: 'Potential-energy diagrams',
    shortDescription:
      'Read kinetic energy $K = E - U(x)$, turning points, and classically forbidden zones directly from a plot of $U(x)$ and total energy $E$.',
    conceptIntro:
      'Even without solving differential equations for $x(t)$, plotting potential energy $U(x)$ alongside a horizontal constant-energy line $E$ reveals almost everything about a particle’s motion at a glance.',
    physicalInterpretation:
      'Wherever $E > U(x)$, the vertical gap $E - U(x)$ equals kinetic energy $K(x) > 0$. Where $E = U(x)$, the particle stops momentarily and reverses at a turning point; regions with $E < U(x)$ are classically forbidden.',
    mathematicalFormulation: {
      summary:
        'Conservation of mechanical energy constrains speed at every position $x$ to $\\sqrt{2(E - U(x))/m}$.',
      equations: [
        {
          label: 'Energy Partition on $U(x)$ Plot',
          latex: 'E = K(x) + U(x) \\implies K(x) = E - U(x) \\ge 0',
          context: 'Classically allowed regions require $U(x) \\le E$.',
        },
        {
          label: 'Turning Points & Speed',
          latex: 'U(x_{\\text{turn}}) = E, \\qquad v(x) = \\pm\\sqrt{\\frac{2\\left(E - U(x)\\right)}{m}}',
          context: 'Particle reaches peak speed at the deepest minimum of $U(x)$.',
        },
      ],
    },
    visualExplanation: {
      description:
        'A horizontal total-energy line $E$ intersects $U(x)$ at turning points $x_{\\min}$ and $x_{\\max}$, separating allowed oscillation inside from shaded forbidden flanks.',
      diagram: {
        kind: 'energy-pe-diagram',
        caption: 'Total energy line E sets kinetic energy K = E − U, turning points where U = E, and forbidden regions.',
      },
    },
    workedExample: {
      title: 'Finding Turning Points in a Quartic Double Well',
      problem:
        'A particle moves in $U(x) = x^4 - 4x^2\\text{ J}$ with total mechanical energy $E = -3.0\\text{ J}$. Find the allowed intervals for $x$.',
      given: ['U(x) = x^4 - 4x^2', 'E = -3.0\\text{ J}'],
      steps: [
        {
          explanation: 'Set $U(x) = E$ to find turning points.',
          math: 'x^4 - 4x^2 + 3 = (x^2 - 1)(x^2 - 3) = 0',
        },
        {
          explanation: 'Check where $U(x) \\le -3$: between $|x| = 1$ and $|x| = \\sqrt{3}$, the central barrier at $x=0$ ($U=0$) is forbidden.',
          math: 'x \\in [-\\sqrt{3}, -1] \\;\\text{or}\\; [1, \\sqrt{3}]',
        },
      ],
      answer: 'Trapped inside either well: $[-1.73\\text{ m}, -1.0\\text{ m}]$ or $[1.0\\text{ m}, 1.73\\text{ m}]$.',
    },
    simulationId: 'energy-potential-wells',
    checkYourUnderstanding: {
      prompt: 'On a potential-energy diagram, at which coordinate does a bound particle achieve its maximum speed?',
      options: [
        'At the turning point where $U(x) = E$',
        'At the local maximum of $U(x)$ inside the allowed zone',
        'At the deepest minimum of $U(x)$ inside the allowed zone',
        'Where $dU/dx$ is largest',
      ],
      correctIndex: 2,
      explanation: 'Because $K = E - U(x)$, kinetic energy and speed peak wherever $U(x)$ is lowest.',
    },
    keywords: ['7.11', 'potential energy diagram', 'turning point', 'forbidden region', 'energy line'],
  },
  {
    id: 'equilibrium-and-stability',
    chapterId: 'work-energy',
    order: 12,
    sectionNumber: '7.12',
    title: 'Equilibrium and stability',
    shortDescription:
      'Locate equilibria where $dU/dx = 0$ and classify stable valleys ($U\'\' > 0$), unstable peaks ($U\'\' < 0$), and neutral plateaus ($U\'\' = 0$).',
    conceptIntro:
      'A marble resting at the bottom of a bowl, balanced atop an inverted dome, or sitting on a flat table experiences zero net force at all three spots—yet only one resists a slight nudge.',
    physicalInterpretation:
      'At a local minimum ($U\'\' > 0$), any small displacement creates a restoring force pulling back toward equilibrium; at a peak ($U\'\' < 0$), a tiny nudge sends the particle accelerating away.',
    mathematicalFormulation: {
      summary:
        'Expanding $U(x)$ around $x_0$ in a Taylor series exposes an effective spring constant $k_{\\text{eff}} = U\'\'(x_0)$ for small oscillations.',
      equations: [
        {
          label: 'Equilibrium Condition',
          latex: 'F_x(x_0) = -\\left.\\frac{dU}{dx}\\right|_{x_0} = 0',
          context: 'Horizontal tangent marks every equilibrium point.',
        },
        {
          label: 'Second-Derivative Stability Test',
          latex: '\\frac{d^2U}{dx^2} > 0 \\text{ (stable)}, \\quad \\frac{d^2U}{dx^2} < 0 \\text{ (unstable)}, \\quad \\frac{d^2U}{dx^2} = 0 \\text{ (neutral / higher-order)}',
          context: 'Near a stable minimum, small oscillation frequency is $\\omega = \\sqrt{U\'\'(x_0)/m}$.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Curvature of $U(x)$ determines physical stability: concave-up valleys trap the particle, concave-down hills repel it, and flat plateaus offer neutral equilibrium.',
      diagram: {
        kind: 'energy-equilibrium-stability',
        caption: 'Stable (U″ > 0), unstable (U″ < 0), and neutral (U″ = 0) equilibrium points on U(x).',
      },
    },
    workedExample: {
      title: 'Classifying Equilibria of a Double-Well Potential',
      problem:
        'Locate and classify all equilibria of $U(x) = x^4 - 8x^2\\text{ J}$.',
      given: ['U(x) = x^4 - 8x^2'],
      steps: [
        {
          explanation: 'Set $-dU/dx = 0$ to solve for equilibria.',
          math: '\\frac{dU}{dx} = 4x^3 - 16x = 4x(x^2 - 4) = 0 \\implies x = 0, \\pm 2\\text{ m}',
        },
        {
          explanation: 'Test the sign of $U\'\'(x) = 12x^2 - 16$ at each point.',
          math: 'U\'\'(0) = -16 < 0 \\;(\\text{unstable}), \\quad U\'\'(\\pm 2) = 32 > 0 \\;(\\text{stable})',
        },
      ],
      answer: '$x = 0$ is unstable; $x = \\pm 2\\text{ m}$ are stable minima with $U_{\\min} = -16\\text{ J}$.',
    },
    simulationId: 'energy-potential-wells',
    checkYourUnderstanding: {
      prompt: 'For small displacements around a stable equilibrium minimum where $d^2U/dx^2 = k_{\\text{eff}} > 0$, what is the leading restoring force?',
      options: [
        '$F \\approx +k_{\\text{eff}}(x - x_0)$',
        '$F \\approx -k_{\\text{eff}}(x - x_0)$',
        '$F \\approx 0$ everywhere nearby',
        '$F \\approx -k_{\\text{eff}}^2$',
      ],
      correctIndex: 1,
      explanation: 'Since $U(x) \\approx U(x_0) + \\tfrac{1}{2}U\'\'(x_0)(x - x_0)^2$, taking $-dU/dx$ yields Hookean restoring force $-k_{\\text{eff}}(x - x_0)$.',
    },
    keywords: ['7.12', 'equilibrium', 'stability', 'second derivative', 'small oscillations'],
  },
  {
    id: 'conservation-of-mechanical-energy',
    chapterId: 'work-energy',
    order: 13,
    sectionNumber: '7.13',
    title: 'Conservation of mechanical energy',
    shortDescription:
      'Apply $E_{\\text{mech}} = K + U = \\text{constant}$ whenever only conservative forces perform work.',
    conceptIntro:
      'When friction, drag, and external pushes do zero work, energy sloshes back and forth between kinetic and potential accounts without losing a single joule.',
    physicalInterpretation:
      'Constraint forces such as a smooth track’s normal force or an inextensible pendulum’s tension remain perpendicular to instantaneous motion, doing zero work so $E_{\\text{mech}}$ stays strictly conserved along arbitrary curved tracks.',
    mathematicalFormulation: {
      summary:
        'Total mechanical energy $K + U$ at any initial state equals $K + U$ at any later state.',
      equations: [
        {
          label: 'Conservation of Mechanical Energy',
          latex: 'K_i + U_i = K_f + U_f \\iff \\Delta K + \\Delta U = 0',
          context: 'Requires $W_{nc} = 0$ across the interval.',
        },
        {
          label: 'Gravity + Spring Combined Form',
          latex: '\\tfrac{1}{2}mv_i^2 + mgy_i + \\tfrac{1}{2}kx_i^2 = \\tfrac{1}{2}mv_f^2 + mgy_f + \\tfrac{1}{2}kx_f^2',
          context: 'Includes both gravitational and elastic potential stores simultaneously.',
        },
      ],
    },
    visualExplanation: {
      description:
        'As a smooth coaster car descends from crest to valley, potential bar $U_g$ drains directly into kinetic bar $K$ while total column $E = K + U$ keeps constant height.',
      diagram: {
        kind: 'energy-conservation-mech',
        caption: 'Total bar height E = K + U remains constant as gravitational energy converts into kinetic energy.',
      },
    },
    workedExample: {
      title: 'Pendulum Speed at Lowest Point',
      problem:
        'A $2.0\\text{ kg}$ pendulum bob is released from rest at height $0.80\\text{ m}$ above its lowest swing point ($g = 9.8\\text{ m/s}^2$). Find its speed at the bottom.',
      given: ['m = 2.0\\text{ kg}', 'y_i = 0.80\\text{ m}', 'y_f = 0', 'v_i = 0'],
      steps: [
        {
          explanation: 'Tension does zero work because it stays perpendicular to the arc; equate $U_{g,i} = K_f$.',
          math: 'mgy_i = \\tfrac{1}{2}mv_f^2 \\implies v_f = \\sqrt{2gy_i}',
        },
        {
          explanation: 'Evaluate numerically.',
          math: 'v_f = \\sqrt{2(9.8)(0.80)} = \\sqrt{15.68} \\approx 3.96\\text{ m/s}',
        },
      ],
      answer: '$3.96\\text{ m/s}$ (independent of mass $m$ or string length).',
    },
    simulationId: 'energy-conservation-dissipation',
    checkYourUnderstanding: {
      prompt: 'A smooth curved slide drops $5.0\\text{ m}$ vertically without friction ($g = 9.8\\text{ m/s}^2$). Starting from rest, what is the exit speed at the bottom?',
      options: ['7.0 m/s', '9.9 m/s', '14.0 m/s', '98 m/s'],
      correctIndex: 1,
      explanation: '$v = \\sqrt{2gh} = \\sqrt{2(9.8)(5.0)} = \\sqrt{98} \\approx 9.9\\text{ m/s}$, regardless of the curve shape.',
    },
    keywords: ['7.13', 'conservation of mechanical energy', 'K plus U', 'pendulum', 'frictionless'],
  },
  {
    id: 'dissipative-forces',
    chapterId: 'work-energy',
    order: 14,
    sectionNumber: '7.14',
    title: 'Dissipative forces',
    shortDescription:
      'Account for kinetic friction and fluid drag via $W_{nc} = \\Delta E_{\\text{mech}} = -\\Delta E_{\\text{thermal}}$.',
    conceptIntro:
      'Real slides warm up and moving cars lose mechanical energy to air turbulence. Nonconservative dissipative forces always oppose relative velocity, draining mechanical energy $K + U$ into internal thermal energy.',
    physicalInterpretation:
      'Energy is never destroyed—dissipative work $-f_k d$ transfers macroscopic mechanical energy into microscopic molecular vibrations $E_{\\text{th}} = +f_k d$.',
    mathematicalFormulation: {
      summary:
        'Generalized work–energy conservation tracks both nonconservative work and internal thermal heating.',
      equations: [
        {
          label: 'Generalized Mechanical Energy Balance',
          latex: 'K_i + U_i + W_{\\text{other}} = K_f + U_f + \\Delta E_{\\text{th}}',
          context: 'With kinetic friction over distance $d$, $\\Delta E_{\\text{th}} = f_k d = \\mu_k N d$.',
        },
        {
          label: 'Change in Mechanical Energy',
          latex: '\\Delta E_{\\text{mech}} = \\Delta K + \\Delta U = W_{nc} = -f_k d \\le 0',
          context: 'Only applied external forces ($W_{\\text{other}} > 0$) can raise total mechanical energy.',
        },
      ],
    },
    visualExplanation: {
      description:
        'As a block slides distance $\\Delta x$ under opposing kinetic friction $f_k$, mechanical energy drops by $f_k d$ while thermal energy rises by the exact same amount.',
      diagram: {
        kind: 'energy-dissipative-forces',
        caption: 'Dissipative friction converts mechanical energy into internal thermal energy Eth = fk d.',
      },
    },
    workedExample: {
      title: 'Rough Slide with Friction Loss',
      problem:
        'A $4.0\\text{ kg}$ crate slides down a $5.0\\text{ m}$-long ramp inclined at $37^\\circ$ from rest ($g = 9.8\\text{ m/s}^2$, $\\mu_k = 0.25$). Find the thermal energy generated and the crate’s speed at the bottom.',
      given: ['m = 4.0\\text{ kg}', 'd = 5.0\\text{ m}', '\\theta = 37^\\circ', '\\mu_k = 0.25'],
      steps: [
        {
          explanation: 'Compute vertical drop $h = 5.0\\sin 37^\\circ = 3.0\\text{ m}$ and friction loss $E_{\\text{th}} = \\mu_k(mg\\cos 37^\\circ)d$.',
          math: 'U_{g,i} = 4.0(9.8)(3.0) = 117.6\\text{ J}, \\quad \\Delta E_{\\text{th}} = 0.25(4.0)(9.8)(0.80)(5.0) = 39.2\\text{ J}',
        },
        {
          explanation: 'Remaining energy becomes $K_f = 117.6 - 39.2 = 78.4\\text{ J}$; solve for $v_f$.',
          math: 'v_f = \\sqrt{\\frac{2(78.4)}{4.0}} = \\sqrt{39.2} \\approx 6.26\\text{ m/s}',
        },
      ],
      answer: '$\\Delta E_{\\text{th}} = 39.2\\text{ J}$ and $v_f \\approx 6.26\\text{ m/s}$.',
    },
    simulationId: 'energy-conservation-dissipation',
    checkYourUnderstanding: {
      prompt: 'A sled starts at the top of a snowy hill with $500\\text{ J}$ of potential energy and reaches the bottom with $410\\text{ J}$ of kinetic energy. How much work did snow friction do on the sled?',
      options: ['+90 J', '−90 J', '−410 J', '−500 J'],
      correctIndex: 1,
      explanation: '$W_f = E_f - E_i = 410 - 500 = -90\\text{ J}$ (creating $+90\\text{ J}$ of thermal energy).',
    },
    keywords: ['7.14', 'dissipative forces', 'thermal energy', 'friction loss', 'nonconservative work'],
  },
  {
    id: 'power-and-efficiency',
    chapterId: 'work-energy',
    order: 15,
    sectionNumber: '7.15',
    title: 'Power and efficiency',
    shortDescription:
      'Measure energy transfer rate $P = dW/dt = \\vec{F}\\cdot\\vec{v}$ in watts and usable fraction $\\eta = P_{\\text{out}}/P_{\\text{in}}$.',
    conceptIntro:
      'Two cranes lifting the same beam do the same work, yet a stronger crane finishes in half the time. Power captures how fast energy is delivered, while efficiency tracks what fraction becomes useful mechanical output rather than waste heat.',
    physicalInterpretation:
      'At steady speed against drag or up a grade, required power scales directly with force times velocity: $P = Fv\\cos\\theta$. Real motors demand $P_{\\text{in}} = P_{\\text{out}}/\\eta$ electrical or fuel power.',
    mathematicalFormulation: {
      summary:
        'Instantaneous mechanical power is the dot product of force and velocity, measured in watts ($1\\text{ W} = 1\\text{ J/s}$).',
      equations: [
        {
          label: 'Average & Instantaneous Power',
          latex: 'P_{\\text{avg}} = \\frac{\\Delta W}{\\Delta t}, \\qquad P = \\frac{dW}{dt} = \\vec{F}\\cdot\\vec{v} = Fv\\cos\\theta',
          context: 'One horsepower equals $746\\text{ W}$; one kilowatt-hour equals $3.6\\text{ MJ}$.',
        },
        {
          label: 'Mechanical Efficiency',
          latex: '\\eta = \\frac{P_{\\text{out}}}{P_{\\text{in}}} = \\frac{W_{\\text{out}}}{W_{\\text{in}}} \\le 1, \\qquad P_{\\text{loss}} = P_{\\text{in}} - P_{\\text{out}}',
          context: 'Waste heat accounts for the missing $(1 - \\eta)P_{\\text{in}}$.',
        },
      ],
    },
    visualExplanation: {
      description:
        'An engine converts input power $P_{\\text{in}}$ into useful mechanical drive $\\vec{F}\\cdot\\vec{v}$ plus thermal waste loss $P_{\\text{loss}}$.',
      diagram: {
        kind: 'energy-power-efficiency',
        caption: 'Efficiency η = Pout / Pin splits input power into useful work rate F · v and waste heat.',
      },
    },
    workedExample: {
      title: 'Elevator Motor Power & Electrical Input',
      problem:
        'An $800\\text{ kg}$ elevator rises at constant speed $2.5\\text{ m/s}$ ($g = 9.8\\text{ m/s}^2$). If its motor is $80\\%$ efficient, find mechanical output power and electrical input power.',
      given: ['m = 800\\text{ kg}', 'v = 2.5\\text{ m/s}', '\\eta = 0.80'],
      steps: [
        {
          explanation: 'At constant speed, cable tension equals weight $mg = 7840\\text{ N}$; compute $P_{\\text{out}} = Tv$.',
          math: 'P_{\\text{out}} = 7840 \\times 2.5 = 19{,}600\\text{ W} = 19.6\\text{ kW}',
        },
        {
          explanation: 'Divide by $\\eta = 0.80$ to get required electrical input.',
          math: 'P_{\\text{in}} = \\frac{19.6\\text{ kW}}{0.80} = 24.5\\text{ kW}',
        },
      ],
      answer: '$P_{\\text{out}} = 19.6\\text{ kW}$ and $P_{\\text{in}} = 24.5\\text{ kW}$ ($4.9\\text{ kW}$ waste heat).',
    },
    simulationId: 'energy-power-effective',
    checkYourUnderstanding: {
      prompt: 'A cyclist pedals up a hill with $180\\text{ N}$ of tangential thrust at $6.0\\text{ m/s}$. What mechanical power is she delivering to the road?',
      options: ['30 W', '186 W', '1080 W', '2160 W'],
      correctIndex: 2,
      explanation: '$P = Fv\\cos 0^\\circ = 180 \\times 6.0 = 1080\\text{ W}$.',
    },
    keywords: ['7.15', 'power', 'efficiency', 'watts', 'F dot v'],
  },
  {
    id: 'energy-methods-in-mechanics',
    chapterId: 'work-energy',
    order: 16,
    sectionNumber: '7.16',
    title: 'Energy methods in mechanics',
    shortDescription:
      'Solve multi-stage mechanics problems (ramps, loops, and spring bumpers) directly between initial and final states without needing time $t$.',
    conceptIntro:
      'When acceleration varies along a curved track or across a spring compression, integrating $F = ma$ in time can be messy. Energy methods bypass intermediate geometry whenever speeds and positions are what we care about.',
    physicalInterpretation:
      'Simply define the system, pick a $U_g = 0$ datum, tally initial $K_i + U_i$, subtract thermal losses $f_k d$, and solve directly for final speed, altitude, or spring compression.',
    mathematicalFormulation: {
      summary:
        'A single global balance connects initial gravitational/kinetic states across rough stretches directly to final spring compression.',
      equations: [
        {
          label: 'Master Energy Accounting Equation',
          latex: '\\left(K_i + U_{g,i} + U_{s,i}\\right) + W_{\\text{ext}} - f_k d = K_f + U_{g,f} + U_{s,f}',
          context: 'Normal forces on smooth tracks vanish automatically because $\\vec{N}\\cdot d\\vec{r} = 0$.',
        },
        {
          label: 'Ramp to Spring Compression',
          latex: 'mgh - \\mu_k mg(\\cos\\theta)\\,\\frac{h}{\\sin\\theta} = \\tfrac{1}{2}kx_{\\max}^2',
          context: 'Solves peak bumper compression in one algebraic step.',
        },
      ],
    },
    visualExplanation: {
      description:
        'A three-stage ride—descending height $h$, crossing a rough floor strip, and compressing a bumper spring—links state 1 straight to state 3 in one energy equation.',
      diagram: {
        kind: 'energy-methods-mechanics',
        caption: 'Energy methods connect height h, friction loss fk d, and spring compression ½kx² directly.',
      },
    },
    workedExample: {
      title: 'Curved Drop, Rough Patch, and Bumper Spring',
      problem:
        'A $2.0\\text{ kg}$ block slides from rest down a frictionless $5.0\\text{ m}$ drop ($g = 10\\text{ m/s}^2$), crosses a rough flat strip that removes $20\\text{ J}$, and stops against a spring ($k = 400\\text{ N/m}$). Find maximum spring compression $x_{\\max}$.',
      given: ['m = 2.0\\text{ kg}', 'h = 5.0\\text{ m}', '\\Delta E_{\\text{th}} = 20\\text{ J}', 'k = 400\\text{ N/m}'],
      steps: [
        {
          explanation: 'Compute initial potential energy and subtract thermal loss.',
          math: 'E_{\\text{avail}} = mgh - 20 = 2.0(10)(5.0) - 20 = 80\\text{ J}',
        },
        {
          explanation: 'Equate remaining energy to $\\tfrac{1}{2}kx_{\\max}^2$ at momentary rest.',
          math: '\\tfrac{1}{2}(400)x_{\\max}^2 = 80 \\implies x_{\\max} = \\sqrt{0.40} \\approx 0.632\\text{ m}',
        },
      ],
      answer: '$x_{\\max} \\approx 0.632\\text{ m}$.',
    },
    simulationId: 'energy-conservation-dissipation',
    checkYourUnderstanding: {
      prompt: 'When is Newton’s Second Law still needed alongside energy conservation on a vertical roller-coaster loop?',
      options: [
        'To compute speed at the top of the loop',
        'To find the normal contact force $N$ so the car stays on the track',
        'To find total mechanical energy',
        'Energy conservation alone gives normal force',
      ],
      correctIndex: 1,
      explanation: 'Energy gives $v(y)$ effortlessly, while radial Newton II ($N + mg = mv^2/R$) is required for constraint force $N$ because $\\vec{N}$ does zero work.',
    },
    keywords: ['7.16', 'energy methods', 'multi-stage', 'spring bumper', 'conservation strategy'],
  },
  {
    id: 'effective-potential-energy',
    chapterId: 'work-energy',
    order: 17,
    sectionNumber: '7.17',
    title: 'Effective potential energy',
    shortDescription:
      'Reduce 2D/3D central orbital motion to a 1D radial problem using $U_{\\text{eff}}(r) = U(r) + \\tfrac{L^2}{2mr^2}$.',
    conceptIntro:
      'In planetary orbits or central-force scattering, conservation of angular momentum $L = mr^2\\dot{\\theta}$ locks angular kinetic energy into a repulsive radial barrier. That collapses a two-dimensional orbit into an ordinary 1D potential diagram in radius $r$!',
    physicalInterpretation:
      'Gravity pulls inward ($-k_G/r$) while the centrifugal term $+L^2/(2mr^2)$ resists falling into $r = 0$, carving an asymmetric potential valley whose bottom is an exact circular orbit.',
    mathematicalFormulation: {
      summary:
        'Combining radial kinetic energy with effective potential turns central-force energy conservation into $E = \\tfrac{1}{2}m\\dot{r}^2 + U_{\\text{eff}}(r)$.',
      equations: [
        {
          label: 'Effective Potential (Kepler / Central Force)',
          latex: 'U_{\\text{eff}}(r) = U(r) + \\frac{L^2}{2mr^2} = -\\frac{GMm}{r} + \\frac{L^2}{2mr^2}',
          context: 'Total energy splits cleanly into radial kinetic energy $\\tfrac{1}{2}m\\dot{r}^2$ plus $U_{\\text{eff}}(r)$.',
        },
        {
          label: 'Circular Equilibrium Radius & Energy',
          latex: 'r_0 = \\frac{L^2}{GMm^2}, \\qquad U_{\\text{eff}}(r_0) = -\\frac{G^2 M^2 m^3}{2L^2}',
          context: '$E = U_{\\text{eff}}(r_0)$ gives a circle; $U_{\\text{eff}}(r_0) < E < 0$ gives bound ellipses oscillating between $r_{\\min}$ and $r_{\\max}$; $E \\ge 0$ escapes.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Summing the steep $+1/r^2$ centrifugal barrier and $-1/r$ gravitational well produces the valley $U_{\\text{eff}}(r)$ with circular minimum $r_0$ and elliptical turning points.',
      diagram: {
        kind: 'energy-effective-potential',
        caption: 'Effective potential Ueff(r) = −GMm/r + L²/(2mr²) predicts circular, elliptical, and unbound orbits.',
      },
    },
    workedExample: {
      title: 'Circular Orbit Radius from Effective Potential',
      problem:
        'A satellite of mass $m = 1.0\\text{ kg}$ orbits under central parameter $k_G = GMm = 12\\text{ N}\\cdot\\text{m}^2$ with angular momentum $L = 6.0\\text{ kg}\\cdot\\text{m}^2/\\text{s}$. Find the circular equilibrium radius $r_0$ and minimum effective potential.',
      given: ['m = 1.0\\text{ kg}', 'k_G = 12\\text{ N}\\cdot\\text{m}^2', 'L = 6.0\\text{ kg}\\cdot\\text{m}^2/\\text{s}'],
      steps: [
        {
          explanation: 'Set $dU_{\\text{eff}}/dr = k_G/r^2 - L^2/(mr^3) = 0$ to solve for $r_0$.',
          math: 'r_0 = \\frac{L^2}{m k_G} = \\frac{6.0^2}{(1.0)(12)} = 3.0\\text{ m}',
        },
        {
          explanation: 'Evaluate $U_{\\text{eff}}(r_0) = -k_G/r_0 + L^2/(2mr_0^2)$.',
          math: 'U_{\\text{eff}}(3.0) = -\\frac{12}{3.0} + \\frac{36}{2(1.0)(9.0)} = -4.0 + 2.0 = -2.0\\text{ J}',
        },
      ],
      answer: '$r_0 = 3.0\\text{ m}$ and $U_{\\text{eff,min}} = -2.0\\text{ J}$.',
    },
    simulationId: 'energy-power-effective',
    checkYourUnderstanding: {
      prompt: 'For a planet orbiting under inverse-square gravity with $L > 0$, what happens when total mechanical energy satisfies $U_{\\text{eff,min}} < E < 0$?',
      options: [
        'It spirals immediately into $r = 0$',
        'It escapes to infinity on a hyperbola',
        'It stays bound in an elliptical orbit oscillating between $r_{\\min}$ and $r_{\\max}$',
        'It remains stationary at $r = r_0$',
      ],
      correctIndex: 2,
      explanation: 'With negative total energy above the well floor, the centrifugal wall prevents collapse to $r = 0$ while the $-1/r$ well prevents escape, yielding two turning points (periapsis $r_{\\min}$ and apoapsis $r_{\\max}$).',
    },
    keywords: ['7.17', 'effective potential', 'centrifugal barrier', 'angular momentum', 'orbital turning points'],
  },
];
