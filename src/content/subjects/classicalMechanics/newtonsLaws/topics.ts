import type { TopicItem } from '../../../../types/physics';

export const NEWTONS_LAWS_TOPICS: TopicItem[] = [
  {
    id: 'concept-of-force',
    chapterId: 'dynamics',
    order: 1,
    sectionNumber: '5.1',
    title: 'Concept of force',
    shortDescription:
      'Define force operationally as a vector push or pull via the acceleration of a standard 1 kg body (F = m_s a_s) and explore vector superposition.',
    conceptIntro:
      'Kinematics describes how objects move—their position, velocity, and acceleration—without asking what causes motion to change. Dynamics begins with the concept of force: a physical interaction (a push, pull, contact pressure, or long-range gravitational/electromagnetic pull) between two objects that alters velocity. To make force quantitative rather than intuitive, mechanics defines it operationally using a standard reference body.',
    physicalInterpretation:
      'Place a standard $m_s = 1.00\\text{ kg}$ body on a horizontal frictionless track and pull it with a calibrated spring stretched by a fixed extension $\\Delta x$. If that spring gives the standard mass a reproducible acceleration $\\vec{a}_s$, we define the force magnitude as $F = m_s a_s$ and its direction as the direction of $\\vec{a}_s$. When multiple pulls $\\vec{F}_1$ and $\\vec{F}_2$ act together, experiments confirm vector superposition: their combined effect equals a single net force $\\vec{F}_{\\text{net}} = \\vec{F}_1 + \\vec{F}_2$.',
    mathematicalFormulation: {
      summary:
        'Force is a vector measured in newtons ($\\text{N}$) that combines linearly according to the parallelogram or component addition rule.',
      equations: [
        {
          label: 'Operational Force Definition',
          latex: '\\vec{F} = m_s\\,\\vec{a}_s, \\quad 1\\text{ N} = 1\\text{ kg}\\cdot\\text{m/s}^2',
          context: 'One newton accelerates a $1.0\\text{ kg}$ standard mass at $1.0\\text{ m/s}^2$.',
        },
        {
          label: 'Vector Superposition of Forces',
          latex: '\\vec{F}_{\\text{net}} = \\sum_{i=1}^{N} \\vec{F}_i = \\left(\\sum F_{ix}\\right)\\hat{i} + \\left(\\sum F_{iy}\\right)\\hat{j}',
          context: 'Multiple simultaneous interactions add as vectors component-by-component.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Pulling a standard $1\\text{ kg}$ reference block with a calibrated spring establishes force magnitude and direction from observed acceleration $\\vec{a}_s$.',
      diagram: {
        kind: 'newton-standard-body',
        caption: 'Operational force calibration on a 1 kg standard body resting on a frictionless track.',
      },
    },
    workedExample: {
      title: 'Superposing Two Orthogonal Spring Pulls on a Standard Body',
      problem:
        'Two calibrated springs pull horizontally on a $1.00\\text{ kg}$ standard puck on frictionless ice: $\\vec{F}_1 = 3.0\\text{ N}$ east ($+\\hat{i}$) and $\\vec{F}_2 = 4.0\\text{ N}$ north ($+\\hat{j}$). Find the resultant force vector and magnitude.',
      given: ['m_s = 1.00\\text{ kg}', '\\vec{F}_1 = 3.0\\hat{i}\\text{ N}', '\\vec{F}_2 = 4.0\\hat{j}\\text{ N}'],
      steps: [
        {
          explanation: 'Add the orthogonal force components via vector superposition.',
          math: '\\vec{F}_{\\text{net}} = 3.0\\hat{i} + 4.0\\hat{j}\\text{ N}',
        },
        {
          explanation: 'Compute magnitude and standard polar angle from components.',
          math: '|\\vec{F}_{\\text{net}}| = \\sqrt{3.0^2 + 4.0^2} = 5.0\\text{ N}, \\quad \\theta = \\arctan\\!\\left(\\frac{4.0}{3.0}\\right) = 53.1^\\circ',
        },
      ],
      answer: '$\\vec{F}_{\\text{net}} = 5.0\\text{ N}$ directed $53.1^\\circ$ north of east.',
    },
    simulationId: 'newton-force-mass',
    checkYourUnderstanding: {
      prompt:
        'If a spring stretched by $2.0\\text{ cm}$ accelerates a $1.0\\text{ kg}$ standard mass at $4.5\\text{ m/s}^2$, what force does that same spring extension exert?',
      options: ['$0.22\\text{ N}$', '$2.0\\text{ N}$', '$4.5\\text{ N}$', '$9.0\\text{ N}$'],
      correctIndex: 2,
      explanation: 'By $F = m_s a_s = (1.0\\text{ kg})(4.5\\text{ m/s}^2) = 4.5\\text{ N}$.',
    },
    keywords: ['5.1', 'concept of force', 'standard body', 'newton', 'superposition', 'push', 'pull'],
  },
  {
    id: 'inertial-reference-frames',
    chapterId: 'dynamics',
    order: 2,
    sectionNumber: '5.2',
    title: 'Inertial reference frames',
    shortDescription:
      'Distinguish constant-velocity inertial frames (Galilean invariance) from accelerating non-inertial frames where apparent pseudo-forces emerge.',
    conceptIntro:
      'Motion and acceleration only make sense relative to a chosen reference frame—a coordinate grid and synchronized clocks attached to an observer. Not every reference frame is equally simple for dynamics: Newton’s laws hold in their standard form only inside special frames called inertial reference frames.',
    physicalInterpretation:
      'An inertial reference frame is one that is either at rest or gliding at constant velocity $\\vec{V}_0$ in a straight line relative to the distant stars. By Galileo’s principle of relativity, any two inertial frames measure identical accelerations ($\\vec{a}\' = \\vec{a}$), so mechanical experiments yield identical results inside a smoothly cruising train or ship. By contrast, inside an accelerating or braking train ($\\vec{A}_{\\text{frame}} \\neq \\vec{0}$), an untouched frictionless puck accelerates backward by $-\\vec{A}_{\\text{frame}}$, requiring an observer in that non-inertial frame to invent a fictitious pseudo-force $-m\\vec{A}_{\\text{frame}}$.',
    mathematicalFormulation: {
      summary:
        'Galilean velocity addition transforms velocities linearly while leaving accelerations strictly invariant across inertial frames.',
      equations: [
        {
          label: 'Galilean Frame Transformation',
          latex: "\\vec{v}' = \\vec{v} - \\vec{V}_{\\text{frame}}, \\quad \\vec{a}' = \\vec{a} - \\vec{A}_{\\text{frame}}",
          context: 'When $\\vec{A}_{\\text{frame}} = \\vec{0}$, $\\vec{a}\' = \\vec{a}$ and both frames are inertial.',
        },
        {
          label: 'Apparent Pseudo-Force in Accelerating Frames',
          latex: "\\vec{F}_{\\text{eff}} = \\vec{F}_{\\text{real}} - m\\vec{A}_{\\text{frame}}",
          context: 'The extra term $-m\\vec{A}_{\\text{frame}}$ has no physical agent pushing the body.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Compare a frictionless puck observed inside a constant-velocity train ($A_{\\text{frame}} = 0$, inertial) versus a forward-accelerating train ($A_{\\text{frame}} > 0$, non-inertial).',
      diagram: {
        kind: 'newton-inertial-frames',
        caption: 'Inertial constant-velocity cabin vs. non-inertial accelerating frame with apparent backward force.',
      },
    },
    workedExample: {
      title: 'Puck Inside an Accelerating Railcar',
      problem:
        'A $0.50\\text{ kg}$ hockey puck rests on a frictionless table inside a train accelerating forward at $A_{\\text{frame}} = +3.0\\text{ m/s}^2$. Find the puck’s acceleration and apparent horizontal force (a) from the ground frame and (b) inside the train’s frame.',
      given: ['m = 0.50\\text{ kg}', 'A_{\\text{frame}} = +3.0\\text{ m/s}^2', 'F_{\\text{real,horiz}} = 0'],
      steps: [
        {
          explanation: 'In the ground inertial frame, no real horizontal force pushes the puck.',
          math: 'a_{\\text{ground}} = 0\\text{ m/s}^2, \\quad F_{\\text{real}} = 0\\text{ N}',
        },
        {
          explanation: 'Transform into the accelerating cabin frame using $a\' = a_{\\text{ground}} - A_{\\text{frame}}$.',
          math: "a' = 0 - 3.0 = -3.0\\text{ m/s}^2, \\quad F_{\\text{pseudo}} = -m A_{\\text{frame}} = -(0.50)(3.0) = -1.5\\text{ N}",
        },
      ],
      answer: 'Ground frame: $a = 0$. Train frame: $a\' = -3.0\\text{ m/s}^2$ with apparent pseudo-force $-1.5\\text{ N}$.',
    },
    simulationId: 'newton-inertial-frames',
    checkYourUnderstanding: {
      prompt:
        'A train travels along a straight, level track at a steady speed of $90\\text{ km/h}$ ($A_{\\text{frame}} = 0$). Which statement about this train’s cabin frame is true?',
      options: [
        'It is non-inertial because its speed is nonzero',
        'It is an inertial reference frame where Newton’s laws hold identically to the platform',
        'Dropped objects drift backward at $90\\text{ km/h}$',
        'A constant forward pseudo-force acts on every passenger',
      ],
      correctIndex: 1,
      explanation: 'Any frame moving at constant velocity in a straight line ($\\vec{A}_{\\text{frame}} = \\vec{0}$) is an inertial reference frame.',
    },
    keywords: ['5.2', 'inertial reference frames', 'galilean relativity', 'non-inertial frame', 'pseudo-force'],
  },
  {
    id: 'newtons-first-law',
    chapterId: 'dynamics',
    order: 3,
    sectionNumber: '5.3',
    title: "Newton's first law",
    shortDescription:
      'State the Law of Inertia (F_net = 0 <=> v = const), Galileo’s frictionless limit, and operational inertial mass calibration.',
    conceptIntro:
      'Before Galileo and Newton, everyday friction misled observers into thinking constant motion required a continuous push. Galileo’s inclined-plane thought experiments revealed the opposite: friction is what stops motion, and in the absence of net external force, an object preserves its velocity forever.',
    physicalInterpretation:
      'Newton’s First Law—the Law of Inertia—states that in an inertial frame, a body acted on by zero net force maintains constant velocity ($\\vec{a} = \\vec{0}$): if at rest it stays at rest; if moving it continues at constant speed in a straight line. Inertia is quantified by inertial mass $m_{\\text{in}}$, which can be calibrated cleanly without gravity by comparing how strongly two bodies resist acceleration under the same calibrated force: $m_{\\text{in}} = m_s (a_s / a_{\\text{in}})$.',
    mathematicalFormulation: {
      summary:
        'Zero net force implies zero acceleration, while inertial mass quantifies an object’s intrinsic resistance to velocity change.',
      equations: [
        {
          label: "Newton's First Law (Law of Inertia)",
          latex: '\\vec{F}_{\\text{net}} = \\vec{0} \\iff \\vec{v} = \\text{constant} \\quad (\\vec{a} = \\vec{0})',
          context: 'Rest ($\\vec{v} = \\vec{0}$) and uniform straight-line motion are dynamically equivalent.',
        },
        {
          label: 'Operational Mass Calibration',
          latex: 'm_{\\text{in}} = m_s\\frac{a_s}{a_{\\text{in}}}',
          context: 'Under identical applied force, greater inertia yields smaller acceleration.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Applying the same force $F$ to a $1\\text{ kg}$ standard mass and a $3\\text{ kg}$ unknown block demonstrates inertia: the heavier mass accelerates only one-third as fast.',
      diagram: {
        kind: 'newton-mass-calibration',
        caption: 'Inertial mass resists acceleration: equal force produces inverse accelerations a_in / a_s = m_s / m_in.',
      },
    },
    workedExample: {
      title: 'Calibrating Inertia in Deep Space',
      problem:
        'Far from any planet, a spring launcher delivers the same constant impulse force to a $1.00\\text{ kg}$ standard puck, giving $a_s = 6.00\\text{ m/s}^2$, and to an unknown asteroid core sample, giving $a_{\\text{in}} = 1.50\\text{ m/s}^2$. Once released, the core drifts freely. Find its inertial mass and subsequent motion.',
      given: ['m_s = 1.00\\text{ kg}', 'a_s = 6.00\\text{ m/s}^2', 'a_{\\text{in}} = 1.50\\text{ m/s}^2'],
      steps: [
        {
          explanation: 'Compute inertial mass from the ratio of accelerations under identical force.',
          math: 'm_{\\text{in}} = m_s \\frac{a_s}{a_{\\text{in}}} = (1.00\\text{ kg})\\frac{6.00}{1.50} = 4.00\\text{ kg}',
        },
        {
          explanation: 'Once released ($\\vec{F}_{\\text{net}} = \\vec{0}$), invoke Newton’s First Law.',
          math: '\\vec{a} = \\vec{0} \\implies \\vec{v} = \\text{constant straight-line velocity}',
        },
      ],
      answer: '$m_{\\text{in}} = 4.00\\text{ kg}$, gliding afterward at constant velocity in a straight line.',
    },
    simulationId: 'newton-inertial-frames',
    checkYourUnderstanding: {
      prompt:
        'A spacecraft in deep space shuts off its engines while traveling at $12,000\\text{ m/s}$ with zero external forces acting on it. What happens next?',
      options: [
        'It gradually slows to a stop because no engine force pushes it',
        'It continues moving in a straight line at $12,000\\text{ m/s}$ indefinitely',
        'It curves into a circle',
        'Its mass drops to zero',
      ],
      correctIndex: 1,
      explanation: 'By Newton’s First Law, with $\\vec{F}_{\\text{net}} = \\vec{0}$, velocity remains strictly constant.',
    },
    keywords: ['5.3', 'newtons first law', 'law of inertia', 'mass calibration', 'galileo', 'constant velocity'],
  },
  {
    id: 'newtons-second-law',
    chapterId: 'dynamics',
    order: 4,
    sectionNumber: '5.4',
    title: "Newton's second law",
    shortDescription:
      'Relate net external vector force to acceleration via F_net = m a, resolving equations of motion into independent Cartesian components.',
    conceptIntro:
      'When external forces do not balance, velocity must change. Newton’s Second Law gives the exact quantitative bridge between cause (net force $\\vec{F}_{\\text{net}}$), resistance (inertial mass $m$), and effect (acceleration $\\vec{a}$): $\\vec{F}_{\\text{net}} = m\\vec{a}$.',
    physicalInterpretation:
      'Notice two vital features of $\\vec{F}_{\\text{net}} = m\\vec{a}$. First, $\\vec{F}_{\\text{net}}$ is the vector sum of ALL external forces acting ON the single body—never just one isolated force. Second, because it is a vector equation, acceleration always points in the exact direction of $\\vec{F}_{\\text{net}}$ and splits cleanly into independent scalar equations along orthogonal axes ($\\sum F_x = m a_x$, $\\sum F_y = m a_y$, $\\sum F_z = m a_z$).',
    mathematicalFormulation: {
      summary:
        'For a particle of fixed mass $m$ in an inertial frame, acceleration equals net force divided by mass.',
      equations: [
        {
          label: "Newton's Second Law (Vector Form)",
          latex: '\\vec{F}_{\\text{net}} = \\sum \\vec{F}_i = m\\vec{a}',
          context: 'Valid in inertial reference frames for constant-mass bodies.',
        },
        {
          label: 'Component Equations of Motion',
          latex: '\\sum F_x = m a_x, \\quad \\sum F_y = m a_y, \\quad \\sum F_z = m a_z',
          context: 'Forces along $x$ affect only $a_x$; forces along $y$ affect only $a_y$.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Simultaneous forces $\\vec{F}_1$ and $\\vec{F}_2$ add by the parallelogram rule to yield $\\vec{F}_{\\text{net}}$, driving acceleration $\\vec{a}_{\\text{net}} = \\vec{F}_{\\text{net}}/m$ along the diagonal.',
      diagram: {
        kind: 'newton-force-superposition',
        caption: 'Vector sum of external forces determines both magnitude and direction of acceleration a = F_net / m.',
      },
    },
    workedExample: {
      title: 'Two Forces Accelerating a Cargo Crate',
      problem:
        'A $5.0\\text{ kg}$ crate on a frictionless floor is pulled simultaneously by $\\vec{F}_1 = 15\\text{ N}$ east ($0^\\circ$) and $\\vec{F}_2 = 20\\text{ N}$ north ($90^\\circ$). Find the crate’s acceleration vector.',
      given: ['m = 5.0\\text{ kg}', '\\vec{F}_1 = (15, 0)\\text{ N}', '\\vec{F}_2 = (0, 20)\\text{ N}'],
      steps: [
        {
          explanation: 'Sum components along each axis to apply $\\sum F_x = m a_x$ and $\\sum F_y = m a_y$.',
          math: 'a_x = \\frac{15}{5.0} = 3.0\\text{ m/s}^2, \\quad a_y = \\frac{20}{5.0} = 4.0\\text{ m/s}^2',
        },
        {
          explanation: 'Combine into resultant acceleration magnitude and direction.',
          math: '|\\vec{a}| = \\sqrt{3.0^2 + 4.0^2} = 5.0\\text{ m/s}^2 \\text{ at } \\theta = \\arctan\\!\\left(\\frac{4.0}{3.0}\\right) = 53.1^\\circ\\text{ N of E}',
        },
      ],
      answer: '$\\vec{a} = 3.0\\hat{i} + 4.0\\hat{j}\\text{ m/s}^2$ (magnitude $5.0\\text{ m/s}^2$ at $53.1^\\circ$).',
    },
    simulationId: 'newton-force-mass',
    checkYourUnderstanding: {
      prompt:
        'Two forces of $12\\text{ N}$ east and $4.0\\text{ N}$ west act on a $2.0\\text{ kg}$ block on frictionless ice. What is the block’s acceleration?',
      options: ['$8.0\\text{ m/s}^2$ east', '$4.0\\text{ m/s}^2$ east', '$6.0\\text{ m/s}^2$ east', '$2.0\\text{ m/s}^2$ west'],
      correctIndex: 1,
      explanation: '$F_{\\text{net}} = 12 - 4.0 = 8.0\\text{ N}$ east, so $a = F_{\\text{net}}/m = 8.0 / 2.0 = 4.0\\text{ m/s}^2$ east.',
    },
    keywords: ['5.4', 'newtons second law', 'F = ma', 'net force', 'equation of motion', 'acceleration'],
  },
  {
    id: 'newtons-third-law',
    chapterId: 'dynamics',
    order: 5,
    sectionNumber: '5.5',
    title: "Newton's third law",
    shortDescription:
      'State the mutual interaction law F₁,₂ = −F₂,₁, showing why forces come in equal-and-opposite pairs on distinct objects with unequal accelerations.',
    conceptIntro:
      'A single isolated force can never exist in nature. Whenever body $2$ pushes or pulls on body $1$, body $1$ simultaneously pushes or pulls back on body $2$ with the exact same force magnitude in the opposite direction: $\\vec{F}_{1,2} = -\\vec{F}_{2,1}$.',
    physicalInterpretation:
      'Two fundamental insights prevent common mistakes. First, $\\vec{F}_{1,2}$ acts on body $1$ while $\\vec{F}_{2,1}$ acts on body $2$—they NEVER cancel each other when analyzing either object individually. Second, equal interaction forces do NOT imply equal motion: when a light skater ($m_1$) pushes a heavy crate ($m_2$), both feel the same force magnitude, yet the lighter body undergoes a proportionally larger acceleration since $a_1 / a_2 = m_2 / m_1$.',
    mathematicalFormulation: {
      summary:
        'Mutual interactions between any two bodies are strictly equal in magnitude, opposite in direction, and collinear.',
      equations: [
        {
          label: "Newton's Third Law",
          latex: '\\vec{F}_{1,2} = -\\vec{F}_{2,1}',
          context: 'Force on object 1 due to 2 equals negative force on object 2 due to 1.',
        },
        {
          label: 'Acceleration Ratio Under Mutual Push',
          latex: 'm_1\\vec{a}_1 = -m_2\\vec{a}_2 \\implies \\frac{|\\vec{a}_1|}{|\\vec{a}_2|} = \\frac{m_2}{m_1}',
          context: 'Equal force produces greater acceleration on the smaller mass.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Two blocks of unequal mass $m_1 < m_2$ push apart on ice: forces $\\vec{F}_{1,2}$ and $\\vec{F}_{2,1}$ have identical arrow lengths, while $m_1$ recoils faster.',
      diagram: {
        kind: 'newton-third-law-pairs',
        caption: 'Equal-and-opposite interaction forces act on two distinct objects, producing inverse mass-scaled accelerations.',
      },
    },
    workedExample: {
      title: 'Two Skaters Pushing Off on Frictionless Ice',
      problem:
        'A $50\\text{ kg}$ skater pushes a $150\\text{ kg}$ crate across frictionless ice with a horizontal force of $+240\\text{ N}$. Find the force on the skater and each object’s acceleration.',
      given: ['m_1 = 50\\text{ kg}', 'm_2 = 150\\text{ kg}', 'F_{2,1} = +240\\text{ N}'],
      steps: [
        {
          explanation: 'Apply Newton’s Third Law to find the force exerted by the crate on the skater.',
          math: 'F_{1,2} = -F_{2,1} = -240\\text{ N}',
        },
        {
          explanation: 'Apply $a = F/m$ separately to each body.',
          math: 'a_1 = \\frac{-240}{50} = -4.8\\text{ m/s}^2, \\quad a_2 = \\frac{+240}{150} = +1.6\\text{ m/s}^2',
        },
      ],
      answer: 'Force on skater is $-240\\text{ N}$; $a_1 = -4.8\\text{ m/s}^2$ (3× larger magnitude) and $a_2 = +1.6\\text{ m/s}^2$.',
    },
    simulationId: 'newton-third-law',
    checkYourUnderstanding: {
      prompt:
        'A heavy truck collides head-on with a small compact car. How does the magnitude of the impact force on the car compare to that on the truck?',
      options: [
        'The car receives a much larger force than the truck',
        'The truck receives a larger force because of its momentum',
        'Both forces have the exact same magnitude at every instant',
        'Neither experiences a force during a quick impact',
      ],
      correctIndex: 2,
      explanation: 'Newton’s Third Law guarantees $|\\vec{F}_{\\text{car,truck}}| = |\\vec{F}_{\\text{truck,car}}|$ at all instants; the car decelerates more only because its mass is smaller.',
    },
    keywords: ['5.5', 'newtons third law', 'mutual force', 'F12 = -F21', 'recoil acceleration'],
  },
  {
    id: 'momentum-formulation-second-law',
    chapterId: 'dynamics',
    order: 6,
    sectionNumber: '5.6',
    title: "Momentum formulation of Newton's second law",
    shortDescription:
      'Express Newton’s Second Law generally as F_net = dp/dt where p = mv, and derive the impulse-momentum theorem I = ∫F(t)dt = Δp.',
    conceptIntro:
      'Newton originally wrote his Second Law not as $\\vec{F} = m\\vec{a}$, but in terms of the "quantity of motion"—linear momentum $\\vec{p} = m\\vec{v}$. Writing $\\vec{F}_{\\text{net}} = d\\vec{p}/dt$ is deeper and more general: it holds even when mass varies (rockets burning fuel, conveyor belts) and integrates directly into the Impulse–Momentum Theorem.',
    physicalInterpretation:
      'During a brief collision or push, a force $F(t)$ changes rapidly over interval $\\Delta t$. Integrating $\\vec{F} = d\\vec{p}/dt$ shows that the impulse $\\vec{I} = \\int_{t_1}^{t_2} \\vec{F}(t)\\,dt$—visually the shaded area under the force–time graph—equals the exact momentum change $\\Delta\\vec{p} = \\vec{p}_2 - \\vec{p}_1$. Extending collision time $\\Delta t$ (as in car airbags or padded mats) delivers the same $\\Delta p$ with a much smaller peak force.',
    mathematicalFormulation: {
      summary:
        'Force equals the instantaneous time rate of change of momentum; impulse equals total momentum transferred over $\\Delta t$.',
      equations: [
        {
          label: 'Momentum Formulation of the Second Law',
          latex: '\\vec{p} = m\\vec{v}, \\quad \\vec{F}_{\\text{net}} = \\frac{d\\vec{p}}{dt} = m\\frac{d\\vec{v}}{dt} + \\vec{v}\\frac{dm}{dt}',
          context: 'Reduces to $\\vec{F}_{\\text{net}} = m\\vec{a}$ whenever mass $m$ is constant.',
        },
        {
          label: 'Impulse–Momentum Theorem',
          latex: '\\vec{I} = \\int_{t_1}^{t_2} \\vec{F}(t)\\,dt = \\vec{F}_{\\text{avg}}\\,\\Delta t = \\Delta \\vec{p}',
          context: 'Area under $F(t)$ equals the vector change in linear momentum.',
        },
      ],
    },
    visualExplanation: {
      description:
        'The shaded area beneath a time-varying force pulse $F(t)$ equals the total impulse $I = F_{\\text{avg}}\\Delta t$, producing momentum shift $\\Delta p$.',
      diagram: {
        kind: 'newton-impulse-momentum',
        caption: 'Area under the F(t) force pulse equals delivered impulse I = Δp.',
      },
    },
    workedExample: {
      title: 'Triangular Force Pulse Accelerating a Cart',
      problem:
        'A $2.0\\text{ kg}$ cart initially moving at $v_0 = +2.0\\text{ m/s}$ receives a forward triangular force pulse peaking at $F_{\\text{peak}} = 30\\text{ N}$ over $\\Delta t = 0.80\\text{ s}$. Find the impulse $I$, average force $F_{\\text{avg}}$, and final speed $v_f$.',
      given: ['m = 2.0\\text{ kg}', 'v_0 = 2.0\\text{ m/s}', 'F_{\\text{peak}} = 30\\text{ N}', '\\Delta t = 0.80\\text{ s}'],
      steps: [
        {
          explanation: 'Compute impulse as the triangular area under $F(t)$.',
          math: 'I = \\tfrac{1}{2} F_{\\text{peak}}\\Delta t = \\tfrac{1}{2}(30)(0.80) = 12.0\\text{ N}\\cdot\\text{s}',
        },
        {
          explanation: 'Find average force and add impulse to initial momentum $p_0 = m v_0$.',
          math: 'F_{\\text{avg}} = \\frac{12.0}{0.80} = 15.0\\text{ N}, \\quad p_f = (2.0)(2.0) + 12.0 = 16.0\\text{ kg}\\cdot\\text{m/s}',
        },
        {
          explanation: 'Solve for final velocity $v_f = p_f / m$.',
          math: 'v_f = \\frac{16.0}{2.0} = 8.0\\text{ m/s}',
        },
      ],
      answer: '$I = 12.0\\text{ N}\\cdot\\text{s}$, $F_{\\text{avg}} = 15.0\\text{ N}$, and $v_f = 8.0\\text{ m/s}$.',
    },
    simulationId: 'newton-impulse-constraints',
    checkYourUnderstanding: {
      prompt:
        'A $2.0\\text{ kg}$ ball traveling at $+5.0\\text{ m/s}$ rebounds straight back at $-5.0\\text{ m/s}$ after contacting a wall for $0.10\\text{ s}$. What is the average force magnitude on the ball?',
      options: ['$0\\text{ N}$', '$20\\text{ N}$', '$100\\text{ N}$', '$200\\text{ N}$'],
      correctIndex: 3,
      explanation: '$|\\Delta p| = |2.0(-5.0 - 5.0)| = 20\\text{ kg}\\cdot\\text{m/s}$, so $|F_{\\text{avg}}| = 20 / 0.10 = 200\\text{ N}$.',
    },
    keywords: ['5.6', 'momentum formulation', 'dp/dt', 'linear momentum', 'impulse', 'impulse-momentum theorem'],
  },
  {
    id: 'conservation-of-momentum',
    chapterId: 'dynamics',
    order: 7,
    sectionNumber: '5.7',
    title: 'Conservation of momentum',
    shortDescription:
      'Derive total momentum conservation from Newton’s Second and Third Laws for isolated systems (F_ext = 0 => ΔP_tot = 0) across collisions and recoil.',
    conceptIntro:
      'Combining the momentum form of Newton’s Second Law ($\\vec{F} = d\\vec{p}/dt$) with Newton’s Third Law ($\\vec{F}_{1,2} = -\\vec{F}_{2,1}$) produces one of physics’ deepest conservation laws: whenever external net force on a system vanishes, the total linear momentum of that system remains strictly constant.',
    physicalInterpretation:
      'Inside an isolated two-body system (such as colliding carts on an air track or skaters pushing off on ice), internal interaction forces satisfy $\\vec{F}_{1,2} + \\vec{F}_{2,1} = \\vec{0}$. Therefore $\\frac{d}{dt}(\\vec{p}_1 + \\vec{p}_2) = \\vec{0}$ at every instant—even during violent inelastic crashes where kinetic energy turns into heat and sound! One body’s momentum gain exactly equals the other body’s momentum loss.',
    mathematicalFormulation: {
      summary:
        'When net external force $\\vec{F}_{\\text{ext}}$ is zero, total system momentum $\\vec{P} = \\sum m_i\\vec{v}_i$ is invariant before, during, and after any internal interaction.',
      equations: [
        {
          label: 'Derivation from Second & Third Laws',
          latex: '\\frac{d\\vec{P}_{\\text{sys}}}{dt} = \\sum \\vec{F}_{\\text{ext}} + \\underbrace{(\\vec{F}_{1,2} + \\vec{F}_{2,1})}_{\\vec{0}} = \\vec{0}',
          context: 'Internal Third Law pairs cancel identically across the whole system.',
        },
        {
          label: 'Conservation of Linear Momentum',
          latex: 'm_1\\vec{v}_{1i} + m_2\\vec{v}_{2i} = m_1\\vec{v}_{1f} + m_2\\vec{v}_{2f}',
          context: 'Holds for elastic collisions, inelastic collisions, explosions, and recoil.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Before and after an isolated collision, individual momenta $\\vec{p}_1$ and $\\vec{p}_2$ change, yet their vector sum $\\vec{p}_1 + \\vec{p}_2$ stays locked at the same constant value.',
      diagram: {
        kind: 'newton-momentum-conservation',
        caption: 'Isolated collision: internal impulses satisfy Δp₁ = −Δp₂ so p₁ + p₂ stays constant.',
      },
    },
    workedExample: {
      title: 'Inelastic Coupling of Two Air-Track Carts',
      problem:
        'A $3.0\\text{ kg}$ cart moving right at $v_{1i} = +4.0\\text{ m/s}$ collides and sticks to a stationary $1.0\\text{ kg}$ cart ($v_{2i} = 0$) on a frictionless track. Find their common final speed $v_f$.',
      given: ['m_1 = 3.0\\text{ kg}', 'v_{1i} = +4.0\\text{ m/s}', 'm_2 = 1.0\\text{ kg}', 'v_{2i} = 0'],
      steps: [
        {
          explanation: 'Equate total initial momentum to total final momentum ($F_{\\text{ext},x} = 0$).',
          math: 'm_1 v_{1i} + m_2 v_{2i} = (m_1 + m_2) v_f',
        },
        {
          explanation: 'Substitute values and solve for $v_f$.',
          math: '(3.0)(4.0) + 0 = (3.0 + 1.0)v_f \\implies v_f = \\frac{12.0}{4.0} = +3.0\\text{ m/s}',
        },
      ],
      answer: 'The coupled carts glide together at $v_f = +3.0\\text{ m/s}$, preserving $P = 12.0\\text{ kg}\\cdot\\text{m/s}$.',
    },
    simulationId: 'newton-third-law',
    checkYourUnderstanding: {
      prompt:
        'A $4.0\\text{ kg}$ cart moving at $+3.0\\text{ m/s}$ hits and sticks to a $2.0\\text{ kg}$ cart initially at rest on a frictionless track. What is their final speed?',
      options: ['$1.5\\text{ m/s}$', '$2.0\\text{ m/s}$', '$3.0\\text{ m/s}$', '$6.0\\text{ m/s}$'],
      correctIndex: 1,
      explanation: '$P_i = 4.0 \\times 3.0 = 12.0\\text{ kg}\\cdot\\text{m/s}$. Setting $(4.0 + 2.0)v_f = 12.0$ gives $v_f = 2.0\\text{ m/s}$.',
    },
    keywords: ['5.7', 'conservation of momentum', 'isolated system', 'collisions', 'recoil', 'p_initial = p_final'],
  },
  {
    id: 'action-reaction-pairs',
    chapterId: 'dynamics',
    order: 8,
    sectionNumber: '5.8',
    title: 'Action-reaction pairs',
    shortDescription:
      'Correctly identify true Third Law interaction pairs (same physical interaction, swapped agent/receiver) versus single-body equilibrium balances.',
    conceptIntro:
      'One of the trickiest conceptual hurdles in mechanics is distinguishing genuine action–reaction pairs from forces that merely happen to balance on a single object. A book resting on a table feels upward normal force $N$ and downward gravity $mg$—they are equal and opposite, yet they are NOT an action–reaction pair!',
    physicalInterpretation:
      'Every true action–reaction pair passes three strict tests: (1) the two forces act on DIFFERENT objects ($A \\to B$ and $B \\to A$); (2) both belong to the SAME physical interaction type (both gravitational, both normal contact, both friction, or both electromagnetic); and (3) reversing the sentence ("Earth pulls book down" $\\leftrightarrow$ "Book pulls Earth up") forms the exact partner. For a book on a table, $N_{\\text{table}\\to\\text{book}}$ pairs with $N_{\\text{book}\\to\\text{table}}$, while $W_{\\text{Earth}\\to\\text{book}}$ pairs with $W_{\\text{book}\\to\\text{Earth}}$.',
    mathematicalFormulation: {
      summary:
        'True interaction partners always swap subject and object labels while preserving interaction type.',
      equations: [
        {
          label: 'Normal Contact Pair',
          latex: '\\vec{N}_{\\text{table}\\to\\text{book}} = -\\vec{N}_{\\text{book}\\to\\text{table}}',
          context: 'Both are electromagnetic contact forces acting across the book–table boundary.',
        },
        {
          label: 'Gravitational Attraction Pair',
          latex: '\\vec{W}_{\\text{Earth}\\to\\text{book}} = -\\vec{W}_{\\text{book}\\to\\text{Earth}}',
          context: 'The book pulls upward on Earth with the exact same weight $mg$!',
        },
      ],
    },
    visualExplanation: {
      description:
        'A book resting on a table participates in two separate Third Law pairs: contact normal forces between book and table, and gravitational pulls between book and Earth.',
      diagram: {
        kind: 'newton-action-reaction-id',
        caption: 'Distinguishing the contact pair (green) from the gravitational pair (red) for a book on a table.',
      },
    },
    workedExample: {
      title: 'Rocket Exhaust & Gas Molecule Wall Pair',
      problem:
        'Identify the exact action–reaction partner for each force: (a) hot exhaust gas pushed downward by a rocket nozzle, and (b) a $5.0\\times 10^{-26}\\text{ kg}$ gas molecule hitting a container wall and receiving impulse $-4.0\\times 10^{-23}\\text{ N}\\cdot\\text{s}$.',
      given: ['I_{\\text{wall}\\to\\text{mol}} = -4.0\\times 10^{-23}\\text{ N}\\cdot\\text{s}'],
      steps: [
        {
          explanation: 'Swap agent and receiver for the rocket thrust interaction.',
          math: '\\vec{F}_{\\text{rocket}\\to\\text{gas}} = -\\vec{F}_{\\text{gas}\\to\\text{rocket}} \\;(\\text{upward thrust on rocket})',
        },
        {
          explanation: 'Swap wall and molecule to find the pressure impulse delivered to the wall.',
          math: 'I_{\\text{mol}\\to\\text{wall}} = -I_{\\text{wall}\\to\\text{mol}} = +4.0\\times 10^{-23}\\text{ N}\\cdot\\text{s}',
        },
      ],
      answer: '(a) Exhaust gas pushes the rocket upward; (b) molecule pushes the wall outward with $+4.0\\times 10^{-23}\\text{ N}\\cdot\\text{s}$.',
    },
    simulationId: 'newton-third-law',
    checkYourUnderstanding: {
      prompt:
        'A $2.0\\text{ kg}$ book sits motionless on a table. What is the true Newton’s Third Law reaction force to the Earth’s downward gravitational pull on the book?',
      options: [
        'The upward normal force exerted by the table on the book',
        'The upward gravitational pull exerted by the book on the Earth',
        'The downward push of the book on the table',
        'Air resistance around the book',
      ],
      correctIndex: 1,
      explanation: 'Swapping Earth and book in "Earth pulls book down gravitationally" gives "Book pulls Earth up gravitationally."',
    },
    keywords: ['5.8', 'action-reaction pairs', 'interaction partner', 'book on table', 'normal vs gravity', 'rocket thrust'],
  },
  {
    id: 'fundamental-forces-mechanics',
    chapterId: 'dynamics',
    order: 9,
    sectionNumber: '5.9',
    title: 'Fundamental forces in mechanics',
    shortDescription:
      'Contrast fundamental physics interactions with macroscopic mechanical forces: gravity (mg), normal constraint (N), tension (T), friction (μ_s, μ_k), and springs (-kx).',
    conceptIntro:
      'At the microscopic level, every force in the universe stems from four fundamental interactions: gravitational, electromagnetic, strong nuclear, and weak nuclear. In classical mechanics, gravity acts directly on mass while macroscopic contact forces—normal support, rope tension, friction, and elastic springs—are all collective electromagnetic forces between surface atoms.',
    physicalInterpretation:
      'Notice the vital difference between explicit force laws and self-adjusting constraint forces. Gravity near Earth ($W = mg$) and Hookean springs ($F_s = -kx$) follow fixed formulas. By contrast, normal force $N$, ideal rope tension $T$, and static friction $f_s$ automatically adjust whatever magnitude is needed to prevent penetration, stretching, or slipping—up to breaking or sliding limits ($f_{s,\\max} = \\mu_s N$). Once sliding begins, kinetic friction drops to $f_k = \\mu_k N$ opposing relative velocity.',
    mathematicalFormulation: {
      summary:
        'Five core mechanical forces cover nearly all classical dynamics problems.',
      equations: [
        {
          label: 'Weight, Spring & Kinetic/Static Friction',
          latex: 'W = mg, \\quad F_s = -kx, \\quad f_s \\le \\mu_s N, \\quad f_k = \\mu_k N',
          context: 'Typically $\\mu_k < \\mu_s$; static friction matches applied parallel load until breakaway.',
        },
        {
          label: 'Constraint Forces (Normal & Tension)',
          latex: 'N \\ge 0\\;(\\perp\\text{ surface}), \\quad T \\ge 0\\;(\\text{along taut rope})',
          context: 'Ropes only pull (never push); rigid surfaces only push outward ($N \\ge 0$).',
        },
      ],
    },
    visualExplanation: {
      description:
        'Overview of the mechanical force toolkit: downward weight $mg$, outward normal $N$, taut rope tension $T$, resisting friction $f_s/f_k$, and Hookean spring restoring force $-kx$.',
      diagram: {
        kind: 'newton-fundamental-forces',
        caption: 'Core mechanical forces: gravitational weight, normal support, rope tension, friction, and elastic springs.',
      },
    },
    workedExample: {
      title: 'Static Threshold vs. Kinetic Sliding on a Rough Floor',
      problem:
        'A $10\\text{ kg}$ crate rests on a horizontal floor with $\\mu_s = 0.50$ and $\\mu_k = 0.30$ ($g = 9.8\\text{ m/s}^2$). (a) Find the horizontal pull required to start the crate moving. (b) If pulled continuously with $50\\text{ N}$, find its acceleration.',
      given: ['m = 10\\text{ kg}', '\\mu_s = 0.50', '\\mu_k = 0.30', 'N = mg = 98\\text{ N}'],
      steps: [
        {
          explanation: 'Compute maximum static friction threshold $f_{s,\\max} = \\mu_s N$.',
          math: 'f_{s,\\max} = (0.50)(98\\text{ N}) = 49\\text{ N}',
        },
        {
          explanation: 'Because $50\\text{ N} > 49\\text{ N}$, the crate slides; switch to kinetic friction $f_k = \\mu_k N$.',
          math: 'f_k = (0.30)(98) = 29.4\\text{ N} \\implies a = \\frac{50 - 29.4}{10} = 2.06\\text{ m/s}^2',
        },
      ],
      answer: '(a) Pull must exceed $49\\text{ N}$ to break static grip; (b) with $50\\text{ N}$, $a = 2.06\\text{ m/s}^2$.',
    },
    simulationId: 'newton-impulse-constraints',
    checkYourUnderstanding: {
      prompt:
        'A $10\\text{ kg}$ crate ($\\mu_s = 0.50$, $mg = 98\\text{ N}$) sits on a horizontal floor while you push it gently sideways with $30\\text{ N}$. What is the friction force acting on the crate?',
      options: ['$0\\text{ N}$', '$30\\text{ N}$ opposing your push', '$49\\text{ N}$ opposing your push', '$98\\text{ N}$ upward'],
      correctIndex: 1,
      explanation: 'Since $30\\text{ N} < f_{s,\\max} = 49\\text{ N}$, the crate remains stationary and static friction adjusts to exactly $30\\text{ N}$.',
    },
    keywords: ['5.9', 'fundamental forces', 'gravity', 'normal force', 'tension', 'friction', 'hookes law', 'spring'],
  },
  {
    id: 'free-body-diagrams',
    chapterId: 'dynamics',
    order: 10,
    sectionNumber: '5.10',
    title: 'Free-body diagrams',
    shortDescription:
      'Isolate a target body as a single dot/outline, draw ONLY external forces acting ON it, and align coordinate axes with acceleration.',
    conceptIntro:
      'Every reliable solution to a mechanics problem starts with a Free-Body Diagram (FBD). An FBD strips away visual clutter—tables, ropes, walls, and neighboring blocks—and isolates one chosen body so you can apply $\\vec{F}_{\\text{net}} = m\\vec{a}$ without missing forces or double-counting reactions.',
    physicalInterpretation:
      'Three golden rules govern every valid FBD: (1) Draw ONLY forces exerted ON the chosen target body by its environment—never draw forces the body exerts on other objects; (2) NEVER draw "$m\\vec{a}$" as an extra force arrow on the diagram (rather, $m\\vec{a}$ is the RESULT of summing the real force arrows); and (3) Tilt your $(x, y)$ axes to align with the expected acceleration vector whenever possible (such as along a ramp), minimizing the number of vectors that need trigonometric decomposition.',
    mathematicalFormulation: {
      summary:
        'Resolving every FBD arrow onto chosen $(x, y)$ axes turns geometry directly into algebraic equations of motion.',
      equations: [
        {
          label: 'FBD Component Projection',
          latex: '\\sum F_{x,\\text{FBD}} = m a_x, \\quad \\sum F_{y,\\text{FBD}} = m a_y',
          context: 'Only arrows entering the FBD of body $m$ appear on the left-hand side.',
        },
        {
          label: 'Angled Pull Normal Reduction',
          latex: 'N + T\\sin\\phi - mg = 0 \\implies N = mg - T\\sin\\phi',
          context: 'Pulling upward at angle $\\phi$ reduces the surface normal force $N$ below $mg$.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Transitioning from the physical scene (block on floor pulled by angled rope) to its clean isolated Free-Body Diagram showing only $N$, $mg$, $T$, and $f_k$.',
      diagram: {
        kind: 'newton-free-body-diagram',
        caption: 'Isolated FBD replaces surroundings with the exact external force vectors acting ON mass m.',
      },
    },
    workedExample: {
      title: 'Angled Sled Pull FBD & Reduced Normal Force',
      problem:
        'A $10\\text{ kg}$ sled is pulled across horizontal snow by a rope with tension $T = 40\\text{ N}$ angled at $\\phi = 30^\\circ$ above horizontal. Using an FBD, find the normal force $N$ exerted by the snow ($g = 9.8\\text{ m/s}^2$).',
      given: ['m = 10\\text{ kg}', 'T = 40\\text{ N}', '\\phi = 30^\\circ', 'a_y = 0'],
      steps: [
        {
          explanation: 'List all vertical forces on the sled’s FBD: upward $N$, upward $T\\sin 30^\\circ$, downward $mg$.',
          math: '\\sum F_y = N + T\\sin 30^\\circ - mg = 0',
        },
        {
          explanation: 'Solve for $N$ (note $N < mg$ because the rope lifts slightly).',
          math: 'N = (10)(9.8) - 40\\sin 30^\\circ = 98 - 20 = 78\\text{ N}',
        },
      ],
      answer: '$N = 78\\text{ N}$ upward ($20\\text{ N}$ less than the sled’s weight $98\\text{ N}$).',
    },
    simulationId: 'newton-impulse-constraints',
    checkYourUnderstanding: {
      prompt:
        'Which item must NEVER be drawn as a force arrow inside the Free-Body Diagram of a sliding block?',
      options: [
        'Downward gravitational weight $mg$ exerted by Earth',
        'Perpendicular normal force $N$ exerted by the ramp',
        'A separate force arrow labeled $ma$ alongside the real pulls',
        'Kinetic friction $f_k$ opposing motion',
      ],
      correctIndex: 2,
      explanation: '$m\\vec{a}$ is the consequence of the net real force ($\\sum \\vec{F} = m\\vec{a}$), not an extra physical force acting on the block.',
    },
    keywords: ['5.10', 'free-body diagrams', 'FBD', 'isolate body', 'axes alignment', 'angled tension'],
  },
  {
    id: 'equilibrium-of-a-particle',
    chapterId: 'dynamics',
    order: 11,
    sectionNumber: '5.11',
    title: 'Equilibrium of a particle',
    shortDescription:
      'Solve static and constant-velocity particle equilibrium (ΣF = 0) across horizontal posts, hanging cables, and balanced force triangles.',
    conceptIntro:
      'A particle is in mechanical equilibrium whenever its acceleration vanishes ($\\vec{a} = \\vec{0}$)—either sitting completely stationary (static equilibrium) or gliding at constant velocity (dynamic equilibrium). By Newton’s First and Second Laws, equilibrium occurs if and only if the net force vector sums to zero.',
    physicalInterpretation:
      'In Example 5.1, a fence post anchored in the ground is pulled sideways by two taut cables $\\vec{F}_1$ and $\\vec{F}_2$. Because the post stays fixed, the ground exerts an exact balancing reaction $\\vec{F}_g = -(\\vec{F}_1 + \\vec{F}_2)$ so the three force vectors form a closed triangle. The exact same mathematics solves hanging streetlights supported by angled cables, where horizontal and vertical tension components balance weight.',
    mathematicalFormulation: {
      summary:
        'Vector equilibrium requires independent component cancellation along every coordinate axis.',
      equations: [
        {
          label: 'Particle Equilibrium Condition',
          latex: '\\sum \\vec{F} = \\vec{0} \\iff \\sum F_x = 0, \\quad \\sum F_y = 0, \\quad \\sum F_z = 0',
          context: 'Closed force polygon: tip of the final force arrow returns to the tail of the first.',
        },
        {
          label: 'Equilibrant Force Formula',
          latex: '\\vec{F}_{\\text{eq}} = -\\left(\\vec{F}_1 + \\vec{F}_2 + \\dots\\right)',
          context: 'Gives the exact reaction or third cable force required to restore equilibrium.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Top-down equilibrium of a post pulled by $\\vec{F}_1$ and $\\vec{F}_2$: the balancing ground reaction $\\vec{F}_g = -(\\vec{F}_1 + \\vec{F}_2)$ closes the force polygon to zero.',
      diagram: {
        kind: 'newton-post-equilibrium',
        caption: 'Example 5.1: Three forces acting on a stationary post close into ΣF = 0.',
      },
    },
    workedExample: {
      title: 'Example 5.1 — Balancing Two Cables on a Post',
      problem:
        'Two horizontal cables pull a vertical post fixed in the ground: $\\vec{F}_1 = 80\\text{ N}$ east ($0^\\circ$) and $\\vec{F}_2 = 60\\text{ N}$ at $60^\\circ$ north of east. Find the balancing ground force $\\vec{F}_g$ keeping the post in equilibrium.',
      given: ['\\vec{F}_1 = (80, 0)\\text{ N}', '\\vec{F}_2 = (60\\cos 60^\\circ, 60\\sin 60^\\circ)\\text{ N}', '\\sum \\vec{F} = \\vec{0}'],
      steps: [
        {
          explanation: 'Resolve applied cable forces into $x$ and $y$ components.',
          math: 'F_{1x} = 80,\\; F_{1y} = 0; \\quad F_{2x} = 30.0,\\; F_{2y} = 51.96\\text{ N}',
        },
        {
          explanation: 'Set $\\sum F_x = 0$ and $\\sum F_y = 0$ to solve for $\\vec{F}_g$.',
          math: 'F_{gx} = -(80 + 30) = -110.0\\text{ N}, \\quad F_{gy} = -51.96\\text{ N}',
        },
        {
          explanation: 'Find magnitude and polar angle of $\\vec{F}_g$.',
          math: '|\\vec{F}_g| = \\sqrt{(-110)^2 + (-51.96)^2} = 121.7\\text{ N}, \\quad \\theta_g = -154.7^\\circ',
        },
      ],
      answer: '$|\\vec{F}_g| = 121.7\\text{ N}$ directed $25.3^\\circ$ south of west.',
    },
    simulationId: 'newton-force-mass',
    checkYourUnderstanding: {
      prompt:
        'A post in static equilibrium is pulled by $\\vec{F}_1 = 60\\hat{i}\\text{ N}$ and $\\vec{F}_2 = 80\\hat{j}\\text{ N}$. What magnitude must the balancing force $\\vec{F}_g$ have?',
      options: ['$20\\text{ N}$', '$70\\text{ N}$', '$100\\text{ N}$', '$140\\text{ N}$'],
      correctIndex: 2,
      explanation: '$\\vec{F}_g = -60\\hat{i} - 80\\hat{j}\\text{ N}$, so $|\\vec{F}_g| = \\sqrt{60^2 + 80^2} = 100\\text{ N}$.',
    },
    keywords: ['5.11', 'equilibrium of a particle', 'static equilibrium', 'example 5.1', 'closed polygon', 'tension balance'],
  },
  {
    id: 'multiple-force-systems',
    chapterId: 'dynamics',
    order: 12,
    sectionNumber: '5.12',
    title: 'Multiple-force systems',
    shortDescription:
      'Analyze coupled multi-body systems (linked blocks, contact blocks, Atwood machines) using both system-level and individual-body FBDs.',
    conceptIntro:
      'Real machines rarely contain a single isolated block: trains pull railcars, ropes link masses across pulleys, and stacked blocks push against one another. Analyzing multiple-force systems combines two complementary views—the whole-system FBD (to find shared acceleration quickly) and individual-body FBDs (to solve internal tensions or contact forces).',
    physicalInterpretation:
      'Consider two blocks $m_1$ and $m_2$ connected by a light taut rope and pulled by an external force $F_{\\text{drive}}$. Because the rope is inextensible, both share the same acceleration $a$. Treating $(m_1 + m_2)$ as a single composite system cancels the internal tension pair $+T$ and $-T$, immediately giving $a = F_{\\text{net,ext}}/(m_1 + m_2)$. Isolating trailing block $m_1$ alone then reveals $T = m_1 a + f_1$.',
    mathematicalFormulation: {
      summary:
        'System-level FBD solves shared acceleration; single-body FBD isolates internal constraint forces.',
      equations: [
        {
          label: 'Coupled Two-Block Horizontal System',
          latex: 'a = \\frac{F_{\\text{drive}} - f_{k1} - f_{k2}}{m_1 + m_2}, \\quad T = f_{k1} + m_1 a',
          context: 'Internal rope tension $T$ pulls only the trailing mass $m_1$ (plus its friction).',
        },
        {
          label: 'Atwood Machine (Two Hanging Masses)',
          latex: 'a = \\frac{(m_2 - m_1)g}{m_1 + m_2}, \\quad T = \\frac{2 m_1 m_2 g}{m_1 + m_2}',
          context: 'For $m_2 > m_1$ over an ideal frictionless pulley.',
        },
      ],
    },
    visualExplanation: {
      description:
        'External drive force $F_{\\text{drive}}$ accelerates coupled blocks $m_1$ and $m_2$ together while internal tension pair $T$ and $-T$ transmits force to $m_1$.',
      diagram: {
        kind: 'newton-multiple-force-system',
        caption: 'Coupled two-block system: shared acceleration a from total mass, internal tension T from trailing block FBD.',
      },
    },
    workedExample: {
      title: 'Two Linked Blocks Pulled Across a Smooth Track',
      problem:
        'Block $1$ ($m_1 = 2.0\\text{ kg}$) is tied behind Block $2$ ($m_2 = 4.0\\text{ kg}$) on a frictionless surface. A forward force $F_{\\text{drive}} = 30\\text{ N}$ pulls Block $2$. Find the system acceleration $a$ and the connecting rope tension $T$.',
      given: ['m_1 = 2.0\\text{ kg}', 'm_2 = 4.0\\text{ kg}', 'F_{\\text{drive}} = 30\\text{ N}'],
      steps: [
        {
          explanation: 'Apply Newton’s Second Law to the combined $(m_1 + m_2)$ system.',
          math: 'a = \\frac{F_{\\text{drive}}}{m_1 + m_2} = \\frac{30}{2.0 + 4.0} = 5.0\\text{ m/s}^2',
        },
        {
          explanation: 'Draw the FBD of trailing Block $1$ alone (only horizontal force is $T$).',
          math: 'T = m_1 a = (2.0\\text{ kg})(5.0\\text{ m/s}^2) = 10.0\\text{ N}',
        },
      ],
      answer: '$a = 5.0\\text{ m/s}^2$ and rope tension $T = 10.0\\text{ N}$.',
    },
    simulationId: 'newton-impulse-constraints',
    checkYourUnderstanding: {
      prompt:
        'Blocks $A$ ($3.0\\text{ kg}$) and $B$ ($6.0\\text{ kg}$) sit touching on frictionless ice. You push Block $A$ forward with $18\\text{ N}$. What contact force does Block $A$ exert on Block $B$?',
      options: ['$6.0\\text{ N}$', '$9.0\\text{ N}$', '$12.0\\text{ N}$', '$18.0\\text{ N}$'],
      correctIndex: 2,
      explanation: 'Shared acceleration is $a = 18 / (3 + 6) = 2.0\\text{ m/s}^2$. Since only contact force $F_{B,A}$ pushes $B$, $F_{B,A} = m_B a = 6.0 \\times 2.0 = 12.0\\text{ N}$.',
    },
    keywords: ['5.12', 'multiple-force systems', 'coupled blocks', 'tension', 'atwood machine', 'contact force'],
  },
  {
    id: 'applications-of-newtons-laws',
    chapterId: 'dynamics',
    order: 13,
    sectionNumber: '5.13',
    title: "Applications of Newton's laws",
    shortDescription:
      'Apply FBDs and F = ma to inclined planes with friction, elevators (apparent weight N = m(g + a_y)), and gas wall constraint pressure.',
    conceptIntro:
      'Putting the entire Chapter 5 framework together—identifying forces, drawing clean FBDs, aligning axes, and solving $\\sum \\vec{F} = m\\vec{a}$—unlocks real engineering and physics applications ranging from ramps with friction to accelerating elevators and microscopic kinetic gas pressure.',
    physicalInterpretation:
      'On a tilted incline at angle $\\theta$, aligning the $x$-axis down-slope makes $a_y = 0$, immediately yielding the normal constraint $N = mg\\cos\\theta$. Gravity’s down-slope component $mg\\sin\\theta$ then battles kinetic friction $f_k = \\mu_k N$, giving $a_\\parallel = g(\\sin\\theta - \\mu_k\\cos\\theta)$. In a vertical elevator accelerating at $a_y$, a bathroom scale reads the normal force $N = m(g + a_y)$—making you feel heavier when accelerating upward ($a_y > 0$) and weightless in free fall ($a_y = -g$).',
    mathematicalFormulation: {
      summary:
        'Systematic FBD equations solve incline motion with friction, apparent weight, and wall impulse constraints.',
      equations: [
        {
          label: 'Inclined Plane with Kinetic Friction',
          latex: 'N = mg\\cos\\theta, \\quad a_\\parallel = g(\\sin\\theta - \\mu_k\\cos\\theta)',
          context: 'Reduces to $a_\\parallel = g\\sin\\theta$ when frictionless ($\\mu_k = 0$); sliding starts if $\\tan\\theta > \\mu_s$.',
        },
        {
          label: 'Elevator Apparent Weight & Gas Wall Pressure',
          latex: 'N_{\\text{scale}} = m(g + a_y), \\quad \\bar{F}_{\\text{wall}} = N_{\\text{mol}}\\frac{m v_x^2}{L}',
          context: 'Normal force adapts dynamically to vertical acceleration or molecular wall rebounds.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Block sliding down a rough ramp of angle $\\theta$: weight $mg$ resolves into perpendicular $mg\\cos\\theta$ (balanced by $N$) and down-slope $mg\\sin\\theta$ opposed by kinetic friction $f_k = \\mu_k N$.',
      diagram: {
        kind: 'newton-applications-incline',
        caption: 'Application of Newton’s laws to an inclined plane with normal constraint N and kinetic friction f_k.',
      },
    },
    workedExample: {
      title: 'Sliding Down a Rough Ramp & Elevator Scale Reading',
      problem:
        '(a) A $5.0\\text{ kg}$ crate slides down a $37^\\circ$ ramp ($\\sin 37^\\circ = 0.60, \\cos 37^\\circ = 0.80$) with $\\mu_k = 0.25$ ($g = 9.8\\text{ m/s}^2$). Find $N$ and down-slope acceleration $a_\\parallel$. (b) What does a scale read beneath a $60\\text{ kg}$ rider in an elevator accelerating upward at $a_y = +2.2\\text{ m/s}^2$?',
      given: ['m = 5.0\\text{ kg}', '\\theta = 37^\\circ', '\\mu_k = 0.25', 'm_{\\text{rider}} = 60\\text{ kg}', 'a_y = +2.2\\text{ m/s}^2'],
      steps: [
        {
          explanation: 'Resolve forces perpendicular and parallel to the $37^\\circ$ ramp.',
          math: 'N = (5.0)(9.8)(0.80) = 39.2\\text{ N}, \\quad a_\\parallel = 9.8(0.60 - 0.25\\times 0.80) = 9.8(0.40) = 3.92\\text{ m/s}^2',
        },
        {
          explanation: 'Apply $\\sum F_y = N - mg = m a_y$ to the elevator rider.',
          math: 'N_{\\text{scale}} = m(g + a_y) = 60(9.8 + 2.2) = 720\\text{ N}',
        },
      ],
      answer: '(a) $N = 39.2\\text{ N}$ and $a_\\parallel = 3.92\\text{ m/s}^2$; (b) apparent weight is $720\\text{ N}$.',
    },
    simulationId: 'newton-impulse-constraints',
    checkYourUnderstanding: {
      prompt:
        'You stand on a spring scale inside an elevator accelerating downward at $2.8\\text{ m/s}^2$ ($g = 9.8\\text{ m/s}^2$). Compared to your true weight $mg$, the scale reads:',
      options: [
        'Greater than $mg$',
        'Equal to $mg$',
        'Less than $mg$, equal to $m(9.8 - 2.8) = 7.0\\,m$',
        'Zero',
      ],
      correctIndex: 2,
      explanation: 'From $N - mg = m a_y$ with $a_y = -2.8\\text{ m/s}^2$, $N = m(g + a_y) = m(9.8 - 2.8) = 7.0\\,m < mg$.',
    },
    keywords: ['5.13', 'applications of newtons laws', 'inclined plane', 'friction', 'elevator', 'apparent weight', 'gas pressure'],
  },
];
