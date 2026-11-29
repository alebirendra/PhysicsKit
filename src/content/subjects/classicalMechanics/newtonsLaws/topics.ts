import type { TopicItem } from '../../../../types/physics';

export const NEWTONS_LAWS_TOPICS: TopicItem[] = [
  {
    id: 'force-standard-body',
    chapterId: 'dynamics',
    order: 1,
    sectionNumber: '5.1',
    title: 'Force, Quantity of Matter & Standard Body',
    shortDescription:
      'Define force operationally from the acceleration it produces on a standard 1 kg body: F = m_s a_s.',
    conceptIntro:
      'Kinematics describes how objects move—position, velocity, and acceleration—without asking why motion changes. Dynamics introduces the concept of force as an interaction that changes an object’s state of motion. Rather than leaving "force" vague, Newtonian mechanics builds an exact operational definition using a chosen standard reference body.',
    physicalInterpretation:
      'Suppose we select a standard body of unit mass $m_s = 1.00\\text{ kg}$ (historically a platinum-iridium cylinder, now linked to fundamental constants) placed on a horizontal frictionless track. Stretching a spring by a fixed displacement $\\Delta x$ pulls this standard body with a reproducible acceleration $\\vec{a}_s$. We define a $1\\text{ N}$ force as the pull that accelerates a $1\\text{ kg}$ standard mass at $1\\text{ m/s}^2$.',
    mathematicalFormulation: {
      summary:
        'Using the calibrated standard mass $m_s$, the magnitude and direction of any force applied to it are read straight from its resulting acceleration vector $\\vec{a}_s$.',
      equations: [
        {
          label: 'Operational Force Definition',
          latex: '\\vec{F} = m_s\\,\\vec{a}_s',
          context: 'Force is proportional to and collinear with the acceleration it induces on the standard mass $m_s$.',
        },
        {
          label: 'SI Unit of Force (Newton)',
          latex: '1\\text{ N} = 1\\text{ kg}\\cdot\\text{m/s}^2',
          context: 'One newton accelerates a $1.0\\text{ kg}$ standard body at $1.0\\text{ m/s}^2$.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Stretching a calibrated spring by fixed extensions $\\Delta x$, $2\\Delta x$, and $3\\Delta x$ pulls the standard $1\\text{ kg}$ body with proportionately scaled accelerations $\\vec{a}_s$, $2\\vec{a}_s$, and $3\\vec{a}_s$.',
      diagram: {
        kind: 'newton-standard-body',
        caption: 'Operational force calibration: pulling a 1 kg standard body on a frictionless surface.',
      },
    },
    workedExample: {
      title: 'Calibrating a Spring Pull on the Standard Body',
      problem:
        'A horizontal spring stretched by $4.0\\text{ cm}$ pulls a standard $m_s = 1.00\\text{ kg}$ block across a frictionless air track, giving it a steady acceleration $a_s = 3.20\\text{ m/s}^2$ east. Find the applied force vector.',
      given: ['m_s = 1.00\\text{ kg}', 'a_s = 3.20\\text{ m/s}^2\\text{ (east)}'],
      steps: [
        {
          explanation: 'Apply the operational definition $F = m_s a_s$.',
          math: 'F = (1.00\\text{ kg})(3.20\\text{ m/s}^2) = 3.20\\text{ N}',
        },
        {
          explanation: 'Assign the direction of the force to match the acceleration vector $\\vec{a}_s$.',
          math: '\\vec{F} = 3.20\\text{ N east}',
        },
      ],
      answer: '$\\vec{F} = 3.20\\text{ N}$ directed east.',
    },
    simulationId: 'newton-force-mass',
    checkYourUnderstanding: {
      prompt:
        'If a calibrated spring pulls a $1.0\\text{ kg}$ standard body with acceleration $4.5\\text{ m/s}^2$, what force magnitude does that same extension exert?',
      options: ['$0.22\\text{ N}$', '$4.5\\text{ N}$', '$5.5\\text{ N}$', '$9.8\\text{ N}$'],
      correctIndex: 1,
      explanation: 'By $F = m_s a_s = (1.0\\text{ kg})(4.5\\text{ m/s}^2) = 4.5\\text{ N}$.',
    },
    keywords: ['5.1', 'force', 'standard body', 'quantity of matter', 'newton', 'F = m_s a_s'],
  },
  {
    id: 'vector-superposition-forces',
    chapterId: 'dynamics',
    order: 2,
    sectionNumber: '5.1a',
    title: 'Accelerations and Forces Add as Vectors',
    shortDescription:
      'Experimentally verify force superposition: simultaneous pulls produce a net acceleration equal to the vector sum of individual accelerations.',
    conceptIntro:
      'When two calibrated springs pull on a standard body simultaneously at an angle, does the body accelerate along one force, average them, or follow a vector sum? Experiments show that forces and the accelerations they cause obey exact vector superposition.',
    physicalInterpretation:
      'If force $\\vec{F}_1$ acting alone produces acceleration $\\vec{a}_1$ and force $\\vec{F}_2$ acting alone produces $\\vec{a}_2$, then applying $\\vec{F}_1$ and $\\vec{F}_2$ together produces net acceleration $\\vec{a}_{\\text{net}} = \\vec{a}_1 + \\vec{a}_2$. Equivalently, the two pulls act identically to a single resultant force $\\vec{F}_{\\text{net}} = \\vec{F}_1 + \\vec{F}_2$ computed via Cartesian components or tip-to-tail geometry.',
    mathematicalFormulation: {
      summary:
        'Superposition allows any collection of external forces acting on a particle to be summed component-by-component into one equivalent net force.',
      equations: [
        {
          label: 'Vector Superposition of Forces',
          latex: '\\vec{F}_{\\text{net}} = \\sum_{i=1}^{N} \\vec{F}_i = \\left(\\sum F_{ix}\\right)\\hat{i} + \\left(\\sum F_{iy}\\right)\\hat{j}',
          context: 'Each axis sums algebraically as independent scalar components.',
        },
        {
          label: 'Superposition of Accelerations',
          latex: '\\vec{a}_{\\text{net}} = \\vec{a}_1 + \\vec{a}_2 + \\dots = \\frac{\\vec{F}_{\\text{net}}}{m}',
          context: 'Simultaneous interactions superimpose linearly without distorting one another.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Pulls $\\vec{F}_1$ and $\\vec{F}_2$ form two adjacent sides of a parallelogram whose diagonal is the net force $\\vec{F}_{\\text{net}}$, aligned strictly with $\\vec{a}_{\\text{net}}$.',
      diagram: {
        kind: 'newton-force-superposition',
        caption: 'Vector addition of forces F₁ and F₂ produces net acceleration a_net = (F₁ + F₂)/m.',
      },
    },
    workedExample: {
      title: 'Two Perpendicular Ropes Pulling a Sled',
      problem:
        'Two ropes pull horizontally on a $4.0\\text{ kg}$ sled on frictionless ice: $\\vec{F}_1 = 12\\text{ N}$ east ($0^\\circ$) and $\\vec{F}_2 = 16\\text{ N}$ north ($90^\\circ$). Find the net force magnitude, direction, and resulting acceleration.',
      given: ['m = 4.0\\text{ kg}', '\\vec{F}_1 = (12, 0)\\text{ N}', '\\vec{F}_2 = (0, 16)\\text{ N}'],
      steps: [
        {
          explanation: 'Sum $x$ and $y$ components to obtain $\\vec{F}_{\\text{net}}$.',
          math: '\\vec{F}_{\\text{net}} = 12\\hat{i} + 16\\hat{j}\\text{ N}',
        },
        {
          explanation: 'Compute magnitude and angle of $\\vec{F}_{\\text{net}}$.',
          math: '|\\vec{F}_{\\text{net}}| = \\sqrt{12^2 + 16^2} = 20\\text{ N}, \\quad \\theta = \\arctan\\!\\left(\\frac{16}{12}\\right) = 53.1^\\circ\\text{ N of E}',
        },
        {
          explanation: 'Divide by mass $m = 4.0\\text{ kg}$ to get $\\vec{a}_{\\text{net}}$.',
          math: '|\\vec{a}_{\\text{net}}| = \\frac{20\\text{ N}}{4.0\\text{ kg}} = 5.0\\text{ m/s}^2\\text{ at }53.1^\\circ',
        },
      ],
      answer: '$\\vec{F}_{\\text{net}} = 20\\text{ N}$ at $53.1^\\circ$, producing $a = 5.0\\text{ m/s}^2$ in the same direction.',
    },
    simulationId: 'newton-force-mass',
    checkYourUnderstanding: {
      prompt:
        'Two $10\\text{ N}$ forces act on a body at $+60^\\circ$ and $-60^\\circ$ relative to the $+x$ axis. What is the magnitude of the resultant force?',
      options: ['$0\\text{ N}$', '$10\\text{ N}$', '$17.3\\text{ N}$', '$20\\text{ N}$'],
      correctIndex: 1,
      explanation:
        'The $y$-components $\\pm 10\\sin 60^\\circ$ cancel, leaving $F_x = 10\\cos 60^\\circ + 10\\cos 60^\\circ = 5 + 5 = 10\\text{ N}$.',
    },
    keywords: ['superposition', 'vector addition of forces', 'net force', 'resultant force'],
  },
  {
    id: 'example-post-equilibrium',
    chapterId: 'dynamics',
    order: 3,
    sectionNumber: 'Example 5.1',
    title: 'Post in Equilibrium',
    shortDescription:
      'Resolve horizontal tension pulls on a stationary post to compute the balancing force required for static equilibrium (ΣF = 0).',
    conceptIntro:
      'When an object remains stationary ($\\vec{a} = \\vec{0}$), every individual force acting on it may be large—yet their vector sum vanishes completely. A classic engineering problem is a vertical post anchored in the ground while pulled sideways by multiple taut cables.',
    physicalInterpretation:
      'Because the post neither translates nor tips ($\u2211\\vec{F} = \\vec{0}$), the ground exerts a horizontal shear reaction force $\\vec{F}_g$ (or a third guy-wire pulls back) equal in magnitude and opposite in direction to the vector sum of the cable tensions: $\\vec{F}_g = -(\\vec{T}_1 + \\vec{T}_2)$. Geometrically, the three force arrows close into a closed triangle.',
    mathematicalFormulation: {
      summary:
        'Static equilibrium enforces simultaneous force balance along both independent coordinate axes.',
      equations: [
        {
          label: 'Equilibrium Condition',
          latex: '\\sum \\vec{F} = \\vec{F}_1 + \\vec{F}_2 + \\vec{F}_g = \\vec{0}',
          context: 'Zero acceleration requires all horizontal and vertical components to sum to zero.',
        },
        {
          label: 'Balancing Ground / Cable Reaction',
          latex: 'F_{gx} = -(F_{1x} + F_{2x}), \\quad F_{gy} = -(F_{1y} + F_{2y})',
          context: 'Gives the exact components of the balancing force $\\vec{F}_g = -\\vec{F}_{\\text{applied}}$.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Top-down view of a post pulled by cables $\\vec{F}_1$ and $\\vec{F}_2$, balanced into static equilibrium by ground/anchor force $\\vec{F}_g = -(\\vec{F}_1 + \\vec{F}_2)$.',
      diagram: {
        kind: 'newton-post-equilibrium',
        caption: 'Example 5.1: Closed force balance on a stationary post pulled by three horizontal forces.',
      },
    },
    workedExample: {
      title: 'Example 5.1 — Balancing Two Ropes on a Fence Post',
      problem:
        'Two horizontal ropes pull on a vertical post fixed in the ground: $\\vec{F}_1 = 80\\text{ N}$ due east ($0^\\circ$) and $\\vec{F}_2 = 60\\text{ N}$ at $60^\\circ$ north of east. Find the magnitude and direction of the horizontal force $\\vec{F}_g$ exerted by the ground to keep the post in equilibrium.',
      given: ['\\vec{F}_1 = (80, 0)\\text{ N}', '\\vec{F}_2 = (60\\cos 60^\\circ, 60\\sin 60^\\circ)\\text{ N}'],
      steps: [
        {
          explanation: 'Compute the Cartesian components of $\\vec{F}_1$ and $\\vec{F}_2$.',
          math: 'F_{1x} = 80\\text{ N},\\; F_{1y} = 0; \\quad F_{2x} = 30.0\\text{ N},\\; F_{2y} = 51.96\\text{ N}',
        },
        {
          explanation: 'Enforce $\\sum F_x = 0$ and $\\sum F_y = 0$ to solve for $\\vec{F}_g$.',
          math: 'F_{gx} = -(80 + 30) = -110.0\\text{ N}, \\quad F_{gy} = -51.96\\text{ N}',
        },
        {
          explanation: 'Compute magnitude and standard polar direction of $\\vec{F}_g$.',
          math: '|\\vec{F}_g| = \\sqrt{(-110.0)^2 + (-51.96)^2} = 121.7\\text{ N}, \\quad \\theta_g = -154.7^\\circ\\text{ (or }25.3^\\circ\\text{ S of W)}',
        },
      ],
      answer: '$|\\vec{F}_g| = 121.7\\text{ N}$ directed $25.3^\\circ$ south of west (closing $\\sum \\vec{F} = \\vec{0}$).',
    },
    simulationId: 'newton-force-mass',
    checkYourUnderstanding: {
      prompt:
        'A post in static equilibrium is pulled by $\\vec{F}_1 = 30\\hat{i}\\text{ N}$ and $\\vec{F}_2 = 40\\hat{j}\\text{ N}$. What balancing force $\\vec{F}_3$ must act on the post?',
      options: [
        '$50\\text{ N}$ at $+53.1^\\circ$',
        '$-30\\hat{i} - 40\\hat{j}\\text{ N}$ (magnitude $50\\text{ N}$ at $-126.9^\\circ$)',
        '$70\\text{ N}$ along $-\\hat{i}$',
        '$0\\text{ N}$',
      ],
      correctIndex: 1,
      explanation: 'Equilibrium requires $\\vec{F}_3 = -(\\vec{F}_1 + \\vec{F}_2) = -30\\hat{i} - 40\\hat{j}\\text{ N}$, with magnitude $\\sqrt{30^2 + 40^2} = 50\\text{ N}$.',
    },
    keywords: ['example 5.1', 'post in equilibrium', 'static equilibrium', 'equilibrant', 'force balance'],
  },
  {
    id: 'mass-calibration',
    chapterId: 'dynamics',
    order: 4,
    sectionNumber: '5.1.1',
    title: 'Mass Calibration',
    shortDescription:
      'Compare accelerations under an identical force to calibrate inertial mass m_in = m_s (a_s / a_in) independently of gravity.',
    conceptIntro:
      'How do we measure the inertial mass of an unknown object without relying on a spring scale or planetary gravity? By applying the exact same calibrated force to both our standard body $m_s$ and the unknown body $m_{\\text{in}}$, and comparing how sluggishly each responds.',
    physicalInterpretation:
      'Inertial mass measures an object’s intrinsic resistance to changes in velocity. If the same stretched spring accelerates a $1\\text{ kg}$ standard puck at $6\\text{ m/s}^2$ and accelerates an unknown metal block at only $2\\text{ m/s}^2$ (one-third as fast), then the unknown block has three times the inertia: $m_{\\text{in}} = 3\\text{ kg}$. Furthermore, inertial masses are strictly additive ($m_{A+B} = m_A + m_B$).',
    mathematicalFormulation: {
      summary:
        'Equating the calibrated force $F_s = m_s a_s$ applied to both bodies defines inertial mass purely from kinematics.',
      equations: [
        {
          label: 'Inertial Mass Calibration Formula',
          latex: 'm_{\\text{in}} = m_s \\frac{a_s}{a_{\\text{in}}}',
          context: 'Smaller observed acceleration under the same force implies proportionally larger inertial mass.',
        },
        {
          label: 'Additivity of Mass',
          latex: 'm_{1+2} = m_1 + m_2 \\implies a_{1+2} = \\frac{F}{m_1 + m_2}',
          context: 'Joining two calibrated bodies produces the arithmetic sum of their inertial masses.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Identical springs apply equal force $F$ to the standard $1\\text{ kg}$ cart and an unknown cart; the ratio of track accelerations reveals $m_{\\text{in}} = m_s (a_s / a_{\\text{in}})$.',
      diagram: {
        kind: 'newton-mass-calibration',
        caption: 'Equal force F accelerates the 1 kg standard body more rapidly than a heavier unknown mass.',
      },
    },
    workedExample: {
      title: 'Calibrating an Unknown Spacecraft Sample Mass',
      problem:
        'In microgravity, a spring thruster applies a fixed force that accelerates a $1.00\\text{ kg}$ reference block at $a_s = 6.40\\text{ m/s}^2$. When attached to a rock sample, the same thruster produces $a_{\\text{in}} = 1.60\\text{ m/s}^2$. What is the rock’s inertial mass?',
      given: ['m_s = 1.00\\text{ kg}', 'a_s = 6.40\\text{ m/s}^2', 'a_{\\text{in}} = 1.60\\text{ m/s}^2'],
      steps: [
        {
          explanation: 'Use the inverse acceleration ratio $m_{\\text{in}} = m_s (a_s / a_{\\text{in}})$.',
          math: 'm_{\\text{in}} = (1.00\\text{ kg}) \\frac{6.40\\text{ m/s}^2}{1.60\\text{ m/s}^2} = 4.00\\text{ kg}',
        },
        {
          explanation: 'Verify that both experience the same calibrated force $F = 6.40\\text{ N}$.',
          math: 'F = m_{\\text{in}} a_{\\text{in}} = (4.00)(1.60) = 6.40\\text{ N}',
        },
      ],
      answer: '$m_{\\text{in}} = 4.00\\text{ kg}$.',
    },
    simulationId: 'newton-force-mass',
    checkYourUnderstanding: {
      prompt:
        'A constant force accelerates a $1.0\\text{ kg}$ standard mass at $9.0\\text{ m/s}^2$ and an unknown crate at $1.5\\text{ m/s}^2$. What is the crate’s inertial mass?',
      options: ['$0.17\\text{ kg}$', '$6.0\\text{ kg}$', '$7.5\\text{ kg}$', '$13.5\\text{ kg}$'],
      correctIndex: 1,
      explanation: '$m_{\\text{in}} = m_s (a_s / a_{\\text{in}}) = 1.0 \\times (9.0 / 1.5) = 6.0\\text{ kg}$.',
    },
    keywords: ['5.1.1', 'mass calibration', 'inertial mass', 'standard body', 'additivity'],
  },
  {
    id: 'newtons-first-law-inertial-frames',
    chapterId: 'dynamics',
    order: 5,
    sectionNumber: '5.2',
    title: "Newton's First Law, Inertial Frames & Galileo",
    shortDescription:
      'Analyze force-free motion (F_net = 0 -> v = const), Galilean invariance across constant-velocity frames, and fictitious forces in accelerating frames.',
    conceptIntro:
      'Newton’s First Law (originally discovered by Galileo) states that an isolated body with zero net external force maintains constant velocity—either staying at rest or gliding straight at constant speed. Just as importantly, this law defines the special class of reference frames in which Newton’s laws hold without artificial extra forces: inertial frames.',
    physicalInterpretation:
      'Galileo argued via his ship thought experiment that no mechanical experiment inside a smoothly sailing cabin (constant velocity $\\vec{V}_0$) can distinguish motion from rest because $\\vec{a}\' = \\vec{a}$. However, inside a braking or accelerating train ($\\vec{A}_{\\text{frame}} \\neq \\vec{0}$), a frictionless puck appears to lurch backward by $\\vec{a}\' = -\\vec{A}_{\\text{frame}}$ even though zero real horizontal force touches it—proving the accelerating train is non-inertial.',
    mathematicalFormulation: {
      summary:
        'Galilean relativity leaves acceleration invariant between inertial frames moving at constant relative velocity $\\vec{V}_0$, whereas frame acceleration $\\vec{A}_{\\text{frame}}$ introduces an apparent fictitious term.',
      equations: [
        {
          label: "Newton's First Law (Law of Inertia)",
          latex: '\\vec{F}_{\\text{net}} = \\vec{0} \\iff \\vec{a} = \\frac{d\\vec{v}}{dt} = \\vec{0} \\;(\\text{in inertial frames})',
          context: 'Rest and straight-line constant velocity are physically equivalent states.',
        },
        {
          label: 'Galilean Transformation (Inertial vs. Accelerating Frame)',
          latex: '\\vec{v}\' = \\vec{v} - \\vec{V}_0, \\quad \\vec{a}\' = \\vec{a} - \\vec{A}_{\\text{frame}}',
          context: 'When $\\vec{A}_{\\text{frame}} = \\vec{0}$, $\\vec{a}\' = \\vec{a}$; when $\\vec{A}_{\\text{frame}} \\neq \\vec{0}$, an apparent pseudo-force $-m\\vec{A}_{\\text{frame}}$ appears.',
        },
      ],
    },
    visualExplanation: {
      description:
        'A frictionless puck stays at constant horizontal velocity in the ground frame while an accelerating train frame sees an apparent backward deflection $-m\\vec{A}_{\\text{frame}}$.',
      diagram: {
        kind: 'newton-inertial-frames',
        caption: 'Inertial constant-velocity cabin (Galileo) vs. non-inertial accelerating train frame.',
      },
    },
    workedExample: {
      title: 'Coffee Cup on a Frictionless Dash in an Accelerating Train',
      problem:
        'A passenger sits in a train accelerating forward at $A_{\\text{frame}} = +2.5\\text{ m/s}^2$ relative to the ground, watching a $0.40\\text{ kg}$ hockey puck glide on a frictionless table. Find the puck’s acceleration and apparent force in (a) the ground frame and (b) the train’s frame.',
      given: ['m = 0.40\\text{ kg}', 'A_{\\text{frame}} = +2.5\\text{ m/s}^2', 'F_{\\text{real,horiz}} = 0'],
      steps: [
        {
          explanation: 'In the ground inertial frame, no horizontal force acts on the puck.',
          math: 'a_{\\text{ground}} = 0\\text{ m/s}^2, \\quad F_{\\text{real}} = 0\\text{ N}',
        },
        {
          explanation: 'Transform into the accelerating train frame via $a\' = a_{\\text{ground}} - A_{\\text{frame}}$.',
          math: 'a\' = 0 - 2.5 = -2.5\\text{ m/s}^2 \\implies F_{\\text{fictitious}} = m a\' = (0.40)(-2.5) = -1.0\\text{ N}',
        },
      ],
      answer: 'Ground frame: $a = 0$ (obeys First Law). Train frame: $a\' = -2.5\\text{ m/s}^2$, requiring a $-1.0\\text{ N}$ fictitious force.',
    },
    simulationId: 'newton-inertial-frames',
    checkYourUnderstanding: {
      prompt:
        'Inside a windowless train moving in a straight line at constant velocity $120\\text{ km/h}$, you drop a ball straight down from your hand. Where does it land relative to your feet?',
      options: [
        'Far behind your feet because the train moves forward',
        'Ahead of your feet',
        'Directly at your feet, identical to standing still on the platform',
        'It floats without falling',
      ],
      correctIndex: 2,
      explanation: 'A constant-velocity straight-line train is an inertial frame; by Galilean invariance, the dropped ball keeps horizontal speed $120\\text{ km/h}$ and falls straight to your feet.',
    },
    keywords: ['5.2', 'newtons first law', 'inertia', 'inertial frame', 'galileo', 'relative motion', 'fictitious force'],
  },
  {
    id: 'momentum-impulse-second-law',
    chapterId: 'dynamics',
    order: 6,
    sectionNumber: '5.3',
    title: "Momentum, Impulse & Newton's Second Law",
    shortDescription:
      'Connect linear momentum p = mv and impulse I = FΔt = Δp to the general dynamical law F = dp/dt and constant-mass F = ma.',
    conceptIntro:
      'Newton originally formulated his Second Law not merely as $\\vec{F} = m\\vec{a}$, but in terms of the "quantity of motion"—what we now call linear momentum $\\vec{p} = m\\vec{v}$. Expressing dynamics as $\\vec{F} = d\\vec{p}/dt$ remains valid even when mass changes (like a rocket burning propellant) or speeds approach relativity.',
    physicalInterpretation:
      'A force acting over a time interval $\\Delta t$ delivers an impulse $\\vec{I} = \\int \\vec{F}(t)\\,dt$ equal to the shaded area under the $F(t)$ curve. By integrating $\\vec{F} = d\\vec{p}/dt$, that impulse equals the exact vector change in momentum $\\Delta \\vec{p} = \\vec{p}_f - \\vec{p}_i$. When mass $m$ is constant, differentiating $\\vec{p} = m\\vec{v}$ immediately gives $\\vec{F}_{\\text{net}} = m\\vec{a}$.',
    mathematicalFormulation: {
      summary:
        'Impulse links force-over-time directly to momentum transfer $\\Delta \\vec{p}$.',
      equations: [
        {
          label: 'Momentum & Newton’s Second Law',
          latex: '\\vec{p} = m\\vec{v}, \\quad \\vec{F}_{\\text{net}} = \\frac{d\\vec{p}}{dt} \\xrightarrow{m=\\text{const}} m\\vec{a}',
          context: 'Rate of change of linear momentum equals net external force.',
        },
        {
          label: 'Impulse–Momentum Theorem',
          latex: '\\vec{I} = \\int_{t_1}^{t_2} \\vec{F}(t)\\,dt = \\vec{F}_{\\text{avg}}\\,\\Delta t = \\Delta \\vec{p} = m\\vec{v}_2 - m\\vec{v}_1',
          context: 'Area under the force–time graph gives total momentum delivered.',
        },
      ],
    },
    visualExplanation: {
      description:
        'A time-varying force pulse $F(t)$ encloses impulse area $I = \\Delta p$, shifting the cart’s momentum bar from $p_i = m v_i$ to $p_f = p_i + I$.',
      diagram: {
        kind: 'newton-impulse-momentum',
        caption: 'Shaded area under F(t) equals delivered impulse I = Δp = mΔv.',
      },
    },
    workedExample: {
      title: 'Triangular Force Pulse on a Hockey Puck',
      problem:
        'A $0.25\\text{ kg}$ hockey puck glides initially at $v_0 = +4.0\\text{ m/s}$. A stick strikes it in the same direction with a triangular force pulse rising linearly from $0$ to $F_{\\text{peak}} = 30\\text{ N}$ and back to $0$ over $\\Delta t = 0.20\\text{ s}$. Find the impulse $I$, average force $F_{\\text{avg}}$, and final speed $v_f$.',
      given: ['m = 0.25\\text{ kg}', 'v_0 = 4.0\\text{ m/s}', 'F_{\\text{peak}} = 30\\text{ N}', '\\Delta t = 0.20\\text{ s}'],
      steps: [
        {
          explanation: 'Compute impulse as the triangular area under $F(t)$.',
          math: 'I = \\tfrac{1}{2} F_{\\text{peak}} \\Delta t = \\tfrac{1}{2}(30\\text{ N})(0.20\\text{ s}) = 3.0\\text{ N}\\cdot\\text{s}',
        },
        {
          explanation: 'Find average force $F_{\\text{avg}} = I / \\Delta t$ and final momentum $p_f = m v_0 + I$.',
          math: 'F_{\\text{avg}} = \\frac{3.0}{0.20} = 15.0\\text{ N}, \\quad p_f = (0.25)(4.0) + 3.0 = 4.0\\text{ kg}\\cdot\\text{m/s}',
        },
        {
          explanation: 'Divide final momentum by mass to obtain $v_f$.',
          math: 'v_f = \\frac{4.0}{0.25} = 16.0\\text{ m/s}',
        },
      ],
      answer: '$I = 3.0\\text{ N}\\cdot\\text{s}$, $F_{\\text{avg}} = 15.0\\text{ N}$, and $v_f = 16.0\\text{ m/s}$.',
    },
    simulationId: 'newton-impulse-constraints',
    checkYourUnderstanding: {
      prompt:
        'A $2.0\\text{ kg}$ ball moving right at $+5.0\\text{ m/s}$ bounces straight back left at $-5.0\\text{ m/s}$ after hitting a wall for $0.10\\text{ s}$. What is the magnitude of the average force on the ball?',
      options: ['$0\\text{ N}$', '$100\\text{ N}$', '$200\\text{ N}$', '$20\\text{ N}$'],
      correctIndex: 2,
      explanation: '$\\Delta p = m(v_f - v_0) = 2.0(-5.0 - 5.0) = -20\\text{ kg}\\cdot\\text{m/s}$, so $|F_{\\text{avg}}| = |\\Delta p|/\\Delta t = 20 / 0.10 = 200\\text{ N}$.',
    },
    keywords: ['5.3', 'momentum', 'impulse', 'F = dp/dt', 'F = ma', 'I = F dt'],
  },
  {
    id: 'equations-of-motion-constraints',
    chapterId: 'dynamics',
    order: 7,
    sectionNumber: '5.3a',
    title: 'Equation of Motion, Force Laws & Constraint Forces',
    shortDescription:
      'Contrast explicit force laws with geometric constraint forces on a horizontal table, frictionless incline, and gas molecule wall collisions.',
    conceptIntro:
      'Writing Newton’s Second Law $\\vec{F}_{\\text{net}} = m\\vec{a}$ turns physics into a differential equation of motion—but only once we know the forces! Forces divide into two classes: explicit physical force laws (like gravity $mg$ or springs $-kx$) and self-adjusting constraint forces (like table normal force $N$, ramp normal force, or container wall forces).',
    physicalInterpretation:
      'A constraint force has no fixed formula of its own; instead, a rigid table or incline supplies whatever perpendicular normal force $N$ is required to prevent interpenetration ($a_\\perp = 0$), giving $N = mg$ on a flat table and $N = mg\\cos\\theta$ on a slope of angle $\\theta$. Similarly, rigid container walls confine gas molecules by exerting repeated impulsive constraints $\\Delta p_x = 2mv_x$ on each bounce, creating macroscopic gas pressure $P = F/A$.',
    mathematicalFormulation: {
      summary:
        'Apply $F_\\perp = m a_\\perp = 0$ to solve constraint forces and impulse-rate averaging for microscopic gas pressure.',
      equations: [
        {
          label: 'Table & Incline Normal Constraint',
          latex: 'N_{\\text{table}} = mg, \\quad N_{\\text{incline}} = mg\\cos\\theta, \\quad a_\\parallel = g\\sin\\theta',
          context: 'Normal force adapts dynamically to hold perpendicular acceleration at zero.',
        },
        {
          label: 'Gas Wall Constraint Impulse & Pressure',
          latex: '\\Delta p_x = 2 m v_x, \\quad \\bar{F}_{\\text{wall}} = N_{\\text{mol}} \\frac{m v_x^2}{L}, \\quad P = \\frac{\\bar{F}_{\\text{wall}}}{A}',
          context: 'Repeated elastic normal impulses from bouncing molecules sustain steady pressure on the wall.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Side-by-side comparison of three constraint geometries: vertical support $N = mg$ on a table, tilted support $N = mg\\cos\\theta$ on an incline, and gas molecule reflections creating wall pressure.',
      diagram: {
        kind: 'newton-constraint-forces',
        caption: 'Constraint forces adjust to preserve geometry: flat table, tilted incline, and reflecting gas molecules.',
      },
    },
    workedExample: {
      title: 'Normal Constraint on an Incline & Gas Molecule Wall Force',
      problem:
        '(a) A $5.0\\text{ kg}$ crate slides down a frictionless $30^\\circ$ ramp ($g = 9.8\\text{ m/s}^2$). Find the constraint normal force $N$ and down-slope acceleration $a_\\parallel$. (b) If a molecule of mass $m = 5.0 \\times 10^{-26}\\text{ kg}$ strikes a wall perpendicularly at $400\\text{ m/s}$ and rebounds at $400\\text{ m/s}$, find the impulse delivered to the wall.',
      given: ['m_{\\text{crate}} = 5.0\\text{ kg}', '\\theta = 30^\\circ', 'm_{\\text{mol}} = 5.0\\times 10^{-26}\\text{ kg}', 'v_x = 400\\text{ m/s}'],
      steps: [
        {
          explanation: 'Enforce zero perpendicular acceleration ($N - mg\\cos\\theta = 0$) and solve along the ramp.',
          math: 'N = (5.0)(9.8)\\cos 30^\\circ = 42.4\\text{ N}, \\quad a_\\parallel = g\\sin 30^\\circ = 4.90\\text{ m/s}^2',
        },
        {
          explanation: 'Compute momentum change of the rebounding gas molecule; wall receives equal opposite impulse.',
          math: 'I_{\\text{wall}} = |\\Delta p_x| = 2 m_{\\text{mol}} v_x = 2(5.0\\times 10^{-26})(400) = 4.0\\times 10^{-23}\\text{ N}\\cdot\\text{s}',
        },
      ],
      answer: '(a) $N = 42.4\\text{ N}$, $a_\\parallel = 4.90\\text{ m/s}^2$; (b) $I_{\\text{wall}} = 4.0\\times 10^{-23}\\text{ N}\\cdot\\text{s}$.',
    },
    simulationId: 'newton-impulse-constraints',
    checkYourUnderstanding: {
      prompt:
        'As you tilt a frictionless ramp steeper from $\\theta = 0^\\circ$ toward $\\theta = 90^\\circ$, how does the normal constraint force $N = mg\\cos\\theta$ behave?',
      options: [
        'It stays equal to $mg$',
        'It decreases smoothly from $mg$ down to $0$',
        'It increases above $mg$',
        'It reverses direction to point into the ramp',
      ],
      correctIndex: 1,
      explanation: 'Because $\\cos\\theta$ drops from $1$ at $0^\\circ$ to $0$ at $90^\\circ$, the ramp supports less of the block’s weight until the block is in free fall.',
    },
    keywords: ['equation of motion', 'force laws', 'constraint forces', 'normal force', 'table', 'incline', 'gas molecules'],
  },
  {
    id: 'newtons-third-law-pairs',
    chapterId: 'dynamics',
    order: 8,
    sectionNumber: '5.4',
    title: "Newton's Third Law & Interaction Pairs",
    shortDescription:
      'Master mutual action–reaction pairs F₁,₂ = −F₂,₁ acting on distinct bodies, unequal accelerations when masses differ, and momentum balance.',
    conceptIntro:
      'Forces never exist in isolation; every force is one half of a mutual interaction between two distinct objects. Newton’s Third Law states that whenever body $2$ exerts a force $\\vec{F}_{1,2}$ on body $1$, body $1$ simultaneously exerts an equal-and-opposite force $\\vec{F}_{2,1} = -\\vec{F}_{1,2}$ on body $2$.',
    physicalInterpretation:
      'Two crucial rules prevent the classic Third Law misconceptions. First, $\\vec{F}_{1,2}$ and $\\vec{F}_{2,1}$ NEVER cancel each other because they act on DIFFERENT bodies. Second, equal force magnitude does NOT mean equal acceleration: when a light skater pushes a heavy crate, $|\\vec{F}_{1,2}| = |\\vec{F}_{2,1}|$ is exact, yet the light skater recoils with far larger acceleration ($a_1 = F/m_1 > a_2 = F/m_2$). Note also that $N$ and $mg$ on a book resting on a table act on the SAME book—they balance by equilibrium, not by the Third Law!',
    mathematicalFormulation: {
      summary:
        'Mutual interaction pairs are strictly equal in magnitude, opposite in direction, collinear, and act on opposite partners.',
      equations: [
        {
          label: "Newton's Third Law",
          latex: '\\vec{F}_{1,2} = -\\vec{F}_{2,1}',
          context: 'Force on body 1 by body 2 equals negative force on body 2 by body 1.',
        },
        {
          label: 'Consequence for Accelerations & Momentum',
          latex: 'm_1 \\vec{a}_1 = -m_2 \\vec{a}_2 \\implies \\Delta \\vec{p}_1 + \\Delta \\vec{p}_2 = \\vec{0}',
          context: 'Equal interaction impulses produce opposite momentum changes, conserving isolated pair momentum.',
        },
      ],
    },
    visualExplanation: {
      description:
        'A light skater ($m_1$) and heavy crate ($m_2$) push off each other with identical interaction force magnitudes $|\\vec{F}_{1,2}| = |\\vec{F}_{2,1}|$, resulting in $a_1 / a_2 = m_2 / m_1$.',
      diagram: {
        kind: 'newton-third-law-pairs',
        caption: 'Interaction pair F₁,₂ = −F₂,₁ acts on two separate objects, giving larger acceleration to smaller mass.',
      },
    },
    workedExample: {
      title: 'Two Ice Skaters Pushing Off Each Other',
      problem:
        'Skater 1 ($m_1 = 50\\text{ kg}$) and Skater 2 ($m_2 = 100\\text{ kg}$) face each other on frictionless ice and push off with a mutual horizontal force of magnitude $200\\text{ N}$ for $0.30\\text{ s}$. Find each skater’s force, acceleration, and recoil speed.',
      given: ['m_1 = 50\\text{ kg}', 'm_2 = 100\\text{ kg}', '|F_{1,2}| = |F_{2,1}| = 200\\text{ N}', '\\Delta t = 0.30\\text{ s}'],
      steps: [
        {
          explanation: 'Assign Third Law pair forces in opposite directions ($F_{1,2}$ left, $F_{2,1}$ right).',
          math: 'F_{1,2} = -200\\text{ N}, \\quad F_{2,1} = +200\\text{ N}',
        },
        {
          explanation: 'Apply $\\vec{F} = m\\vec{a}$ separately to each skater.',
          math: 'a_1 = \\frac{-200}{50} = -4.0\\text{ m/s}^2, \\quad a_2 = \\frac{+200}{100} = +2.0\\text{ m/s}^2',
        },
        {
          explanation: 'Compute recoil velocities after $\\Delta t = 0.30\\text{ s}$ and check momentum sum.',
          math: 'v_1 = -1.20\\text{ m/s},\\; v_2 = +0.60\\text{ m/s}; \\quad p_1 + p_2 = -60 + 60 = 0',
        },
      ],
      answer: 'Both experience $200\\text{ N}$; Skater 1 accelerates at $-4.0\\text{ m/s}^2$ ($v_1 = -1.20\\text{ m/s}$) while Skater 2 accelerates at $+2.0\\text{ m/s}^2$ ($v_2 = +0.60\\text{ m/s}$).',
    },
    simulationId: 'newton-third-law',
    checkYourUnderstanding: {
      prompt:
        'A heavy truck collides head-on with a small compact car. How does the magnitude of the force the truck exerts on the car compare to the force the car exerts on the truck?',
      options: [
        'The truck exerts a much larger force on the car',
        'The car exerts a larger force because it decelerates more',
        'The two forces are strictly equal in magnitude at every instant',
        'Neither exerts a force during elastic contact',
      ],
      correctIndex: 2,
      explanation: 'By Newton’s Third Law ($\\vec{F}_{\\text{car,truck}} = -\\vec{F}_{\\text{truck,car}}$), the forces are identical in magnitude; the car suffers greater acceleration only because its mass is smaller.',
    },
    keywords: ['5.4', 'newtons third law', 'interaction pairs', 'action reaction', 'F12 = -F21'],
  },
];
