import type { TopicItem } from '../../../../types/physics';

export const ACCELERATING_FRAMES_TOPICS: TopicItem[] = [
  {
    id: 'af-inertial-noninertial',
    chapterId: 'accelerating-frames',
    order: 1,
    sectionNumber: '22.1',
    title: 'Inertial and non-inertial frames',
    shortDescription:
      'Inertial reference frames preserve Newton’s first and second laws without extra apparent forces, whereas accelerating or rotating frames introduce non-inertial effects.',
    conceptIntro:
      'Every measurement of position, velocity, and acceleration requires a coordinate system attached to a physical reference body. An inertial frame is one in which an isolated free particle moves at constant velocity indefinitely; any frame that accelerates or rotates relative to an inertial frame is non-inertial.',
    physicalInterpretation:
      'Sitting inside a windowless train car gliding smoothly on straight tracks, a ball placed on a level table stays put—every observed acceleration traces back to real physical interactions. When the train brakes or rounds a curve, the ball rolls without anyone pushing it, signaling that the car is non-inertial.',
    mathematicalFormulation: {
      summary:
        'In an inertial frame $S$, real interaction forces alone determine acceleration; in a non-inertial frame $S\'$, coordinate acceleration differs by the frame’s own acceleration.',
      equations: [
        {
          label: 'Newton’s Second Law (Inertial S)',
          latex: '\\mathbf{F}_{\\text{real}} = m\\mathbf{a}_I',
          context: 'Only real forces with third-law partners appear in inertial frames.',
        },
        {
          label: 'Non-Inertial Apparent Law (Frame S′)',
          latex: 'm\\mathbf{a}_R = \\mathbf{F}_{\\text{real}} + \\mathbf{F}_{\\text{fict}}',
          context: 'Extra apparent terms restore F = ma syntax inside accelerating or rotating frames.',
        },
      ],
    },
    visualExplanation: {
      description:
        'A free coasting particle follows a straight uniform path in inertial frame $S$, but appears to accelerate backward along $-\\mathbf{a}_0$ inside frame $S\'$.',
      diagram: {
        kind: 'af-inertial-noninertial',
        caption: 'Inertial frame S shows straight coasting; non-inertial S′ introduces apparent acceleration −a₀.',
      },
    },
    workedExample: {
      title: 'Distinguishing Real vs. Frame Acceleration',
      problem:
        'A puck rests on a frictionless air table inside an express train accelerating forward at $a_0 = 2.4\\text{ m/s}^2$. What acceleration does a trackside observer measure, and what acceleration does a passenger measure?',
      given: ['a_0 = +2.4\\text{ m/s}^2', 'F_{\\text{horiz}} = 0\\text{ N}'],
      steps: [
        {
          explanation: 'In the trackside inertial frame, zero horizontal force acts on the puck.',
          math: 'a_I = \\frac{F_{\\text{horiz}}}{m} = 0\\text{ m/s}^2',
        },
        {
          explanation: 'In the train’s accelerating frame, the puck appears to accelerate backward.',
          math: 'a_R = a_I - a_0 = 0 - 2.4 = -2.4\\text{ m/s}^2',
        },
      ],
      answer: 'The trackside inertial observer sees $0\\text{ m/s}^2$, while the passenger sees $-2.4\\text{ m/s}^2$ backward.',
    },
    simulationId: 'af-translating-elevator',
    checkYourUnderstanding: {
      prompt: 'Which physical test identifies a reference frame as strictly inertial?',
      options: [
        'A force-free particle placed at rest remains at rest with zero coordinate acceleration',
        'Every object in the frame has zero velocity relative to Earth’s center',
        'The frame moves at large constant speed relative to the Sun',
        'A hanging pendulum always points toward true geographic North',
      ],
      correctIndex: 0,
      explanation: 'Newton’s First Law defines inertial frames operationally: force-free particles experience zero acceleration.',
    },
    keywords: ['inertial frame', 'non-inertial frame', 'newton first law', 'reference frame', '22.1'],
  },
  {
    id: 'af-translating-frames',
    chapterId: 'accelerating-frames',
    order: 2,
    sectionNumber: '22.2',
    title: 'Translating reference frames',
    shortDescription:
      'Frames translating without rotation at constant velocity obey Galilean relativity, leaving accelerations and Newtonian forces invariant.',
    conceptIntro:
      'When frame $S\'$ translates without rotating relative to an inertial frame $S$ with origin offset $\\mathbf{R}(t)$, the orientation of coordinate axes stays fixed in space. If the frame velocity $\\mathbf{v}_0 = d\\mathbf{R}/dt$ is constant, both frames form an equally valid inertial equivalence class.',
    physicalInterpretation:
      'Because differentiation annihilates a constant velocity vector $\\mathbf{v}_0$, velocities shift by $-\\mathbf{v}_0$ between frames while accelerations match identically. No mechanical experiment performed entirely inside a smoothly cruising ship can reveal its uniform velocity.',
    mathematicalFormulation: {
      summary:
        'Differentiating the Galilean position relation $\\mathbf{r} = \\mathbf{r}\' + \\mathbf{R}(t)$ connects velocity and acceleration across translating frames.',
      equations: [
        {
          label: 'Galilean Position & Velocity Transform',
          latex: '\\begin{aligned} \\mathbf{r} &= \\mathbf{r}\' + \\mathbf{v}_0 t \\\\ \\mathbf{v} &= \\mathbf{v}\' + \\mathbf{v}_0 \\end{aligned}',
          context: 'Valid for uniform constant-velocity translation without frame rotation.',
        },
        {
          label: 'Acceleration Invariance',
          latex: '\\mathbf{a} = \\frac{d\\mathbf{v}}{dt} = \\mathbf{a}\' \\quad (\\mathbf{v}_0 = \\text{const})',
          context: 'Guarantees F = ma holds identically in every uniformly translating frame.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Origin $O\'$ shifts by $\\mathbf{R}(t) = \\mathbf{v}_0 t$ relative to $O$, creating a closed vector triangle $\\mathbf{r} = \\mathbf{R}(t) + \\mathbf{r}\'$.',
      diagram: {
        kind: 'af-translating-frames',
        caption: 'Pure translation keeps axes parallel so r = r′ + v₀t and a′ = a when v₀ is constant.',
      },
    },
    workedExample: {
      title: 'Ball Dropped in a Uniformly Cruising Train',
      problem:
        'A train glides smoothly eastward at constant $v_0 = 30\\text{ m/s}$. A passenger releases a ball from height $1.8\\text{ m}$ at $t = 0$. Describe its trajectory in the train frame $S\'$ and ground frame $S$ ($g = 9.81\\text{ m/s}^2$).',
      given: ['v_0 = 30\\text{ m/s}', 'y_0 = 1.8\\text{ m}', 'g = 9.81\\text{ m/s}^2'],
      steps: [
        {
          explanation: 'In the train frame $S\'$, horizontal velocity and acceleration are both zero.',
          math: 'x\'(t) = 0, \\qquad y\'(t) = 1.8 - \\frac{1}{2}gt^2',
        },
        {
          explanation: 'Transform to the ground frame $S$ via $x(t) = x\'(t) + v_0 t$.',
          math: '\\begin{aligned} x(t) &= 30t \\\\ y(t) &= 1.8 - 4.905t^2 \\end{aligned}',
        },
      ],
      answer: 'The passenger observes straight vertical free fall, while the ground observer sees a parabola $y = 1.8 - (4.905/900)x^2$; both measure $a_y = -g$.',
    },
    simulationId: 'af-translating-elevator',
    checkYourUnderstanding: {
      prompt: 'Two aircraft fly at constant velocities of 220 m/s north and 180 m/s east. How do their measured accelerations of a falling package compare?',
      options: [
        'Identical in magnitude and direction because constant frame velocity drops out upon differentiating',
        'Larger in the faster aircraft by 40 m/s²',
        'Tilted backward only in the northern aircraft',
        'Opposite in sign because their velocities are perpendicular',
      ],
      correctIndex: 0,
      explanation: 'Any two frames moving at constant relative velocity share identical acceleration vectors $\\mathbf{a}\' = \\mathbf{a}$.',
    },
    keywords: ['translating frame', 'galilean relativity', 'acceleration invariance', '22.2'],
  },
  {
    id: 'af-accelerating-frames',
    chapterId: 'accelerating-frames',
    order: 3,
    sectionNumber: '22.3',
    title: 'Accelerating reference frames',
    shortDescription:
      'Linearly accelerating frames behave like an inertial frame possessing a modified effective gravitational field g_eff = g − a₀.',
    conceptIntro:
      'When a non-rotating frame accelerates linearly at $\\mathbf{a}_0(t) = d^2\\mathbf{R}/dt^2$ relative to an inertial frame, every particle of mass $m$ experiences an inertial reaction term $-m\\mathbf{a}_0$ in the accelerating coordinates.',
    physicalInterpretation:
      'In an elevator accelerating upward at $a_0$, a scale reads $N = m(g + a_0)$ as if gravity strengthened to $g + a_0$. In a train accelerating horizontally at $a_{0x}$, a hanging plumb bob tilts backward by $\\theta = \\arctan(a_{0x}/g)$, aligning along $\\mathbf{g}_{\\text{eff}} = \\mathbf{g} - \\mathbf{a}_0$. This local indistinguishability between uniform acceleration and a gravitational field anticipates Einstein’s equivalence principle.',
    mathematicalFormulation: {
      summary:
        'Combining real gravity $m\\mathbf{g}$ with the translational inertial force $-m\\mathbf{a}_0$ defines the effective gravity vector $\\mathbf{g}_{\\text{eff}}$.',
      equations: [
        {
          label: 'Equation of Motion in Linearly Accelerating Frame',
          latex: 'm\\mathbf{a}\' = \\mathbf{F}_{\\text{real}} - m\\mathbf{a}_0',
          context: 'Adds uniform apparent force −ma₀ to all particles of mass m.',
        },
        {
          label: 'Effective Gravity & Plumb-Line Tilt',
          latex: '\\begin{aligned} \\mathbf{g}_{\\text{eff}} &= \\mathbf{g} - \\mathbf{a}_0 \\\\ \\tan\\theta &= \\frac{a_{0x}}{g + a_{0y}} \\end{aligned}',
          context: 'A freely hanging plumb bob or fluid surface aligns strictly perpendicular/parallel to g_eff.',
        },
      ],
    },
    visualExplanation: {
      description:
        'A boxcar accelerating rightward at $\\mathbf{a}_0$ tilts its hanging pendulum backward so string tension $\\mathbf{T}$ balances both $m\\mathbf{g}$ and $-m\\mathbf{a}_0$.',
      diagram: {
        kind: 'af-accelerating-frames',
        caption: 'Plumb bob inside accelerating car hangs along g_eff = g − a₀ at angle tan θ = a₀ / g.',
      },
    },
    workedExample: {
      title: 'Accelerating Elevator & Horizontal Car Plumb Bob',
      problem:
        'A car accelerates horizontally at $a_{0x} = 4.905\\text{ m/s}^2$ while descending a slight dip at $a_{0y} = 0$. Find the backward tilt angle $\\theta$ of a fuzzy die hanging from the mirror ($g = 9.81\\text{ m/s}^2$) and the tension if its mass is $0.20\\text{ kg}$.',
      given: ['a_{0x} = 4.905\\text{ m/s}^2', 'g = 9.81\\text{ m/s}^2', 'm = 0.20\\text{ kg}'],
      steps: [
        {
          explanation: 'Compute the tilt angle from $\\tan\\theta = a_{0x}/g$.',
          math: '\\tan\\theta = \\frac{4.905}{9.81} = 0.50 \\implies \\theta = \\arctan(0.50) \\approx 26.57^\\circ',
        },
        {
          explanation: 'Compute string tension from $T = m g_{\\text{eff}} = m\\sqrt{g^2 + a_{0x}^2}$.',
          math: 'T = 0.20\\sqrt{9.81^2 + 4.905^2} \\approx 2.19\\text{ N}',
        },
      ],
      answer: 'The hanging ornament tilts $26.6^\\circ$ backward from vertical with tension $2.19\\text{ N}$.',
    },
    simulationId: 'af-translating-elevator',
    checkYourUnderstanding: {
      prompt: 'An elevator cable snaps and the cabin falls freely downward at $a_{0y} = -g$. What does a bathroom scale inside read for a 70 kg passenger?',
      options: ['0 N (weightlessness)', '686.7 N', '1373.4 N', '343.4 N'],
      correctIndex: 0,
      explanation: 'With $a_{0y} = -g$, effective gravity vanishes ($g_{\\text{eff}} = g - g = 0$), so $N = m(g + a_{0y}) = 0\\text{ N}$.',
    },
    keywords: ['accelerating frame', 'elevator scale', 'plumb bob', 'effective gravity', '22.3'],
  },
  {
    id: 'af-rotating-frames',
    chapterId: 'accelerating-frames',
    order: 4,
    sectionNumber: '22.4',
    title: 'Rotating reference frames',
    shortDescription:
      'In a frame spinning at angular velocity ω, basis vectors themselves rotate in space so their time derivatives satisfy dêᵢ/dt = ω × êᵢ.',
    conceptIntro:
      'Unlike purely translating frames, a rotating frame twists its coordinate axes continuously relative to the fixed stars. A vector that appears completely stationary to an observer riding on the turntable actually sweeps out a circle in the inertial frame.',
    physicalInterpretation:
      'The fundamental bridge between inertial and rotating vector calculus is the operator identity $(d/dt)_I = (d/dt)_R + \\boldsymbol{\\omega}\\times$. Even when a component tuple $(x\', y\', z\')$ is constant in the rotating basis, the changing direction of the basis vectors $(\\hat{\\mathbf{e}}_1, \\hat{\\mathbf{e}}_2, \\hat{\\mathbf{e}}_3)$ generates real motion in inertial space.',
    mathematicalFormulation: {
      summary:
        'Differentiating any vector $\\mathbf{Q} = \\sum_i Q_i \\hat{\\mathbf{e}}_i$ by the product rule splits its time rate of change into internal component change plus basis rotation.',
      equations: [
        {
          label: 'Rotating Basis Vector Derivative',
          latex: '\\frac{d\\hat{\\mathbf{e}}_i}{dt} = \\boldsymbol{\\omega} \\times \\hat{\\mathbf{e}}_i',
          context: 'Rigidly attached unit vectors spin together with angular velocity vector ω.',
        },
        {
          label: 'Transport Theorem Operator',
          latex: '\\left(\\frac{d\\mathbf{Q}}{dt}\\right)_I = \\left(\\frac{d\\mathbf{Q}}{dt}\\right)_R + \\boldsymbol{\\omega} \\times \\mathbf{Q}',
          context: 'Applies universally to any vector Q (position r, velocity v, or angular velocity ω).',
        },
      ],
    },
    visualExplanation: {
      description:
        'Rotating basis $(\\hat{\\mathbf{e}}_1, \\hat{\\mathbf{e}}_2)$ advances counterclockwise by $\\theta = \\omega t$ relative to fixed Cartesian axes $(x, y)$.',
      diagram: {
        kind: 'af-rotating-frames',
        caption: 'Basis axes rotate at rate ω so every fixed-in-frame vector rotates via dQ/dt = ω × Q.',
      },
    },
    workedExample: {
      title: 'Applying the Transport Theorem to Angular Velocity',
      problem:
        'Show using the transport theorem that the angular velocity vector $\\boldsymbol{\\omega}$ has the exact same time derivative $\\dot{\\boldsymbol{\\omega}}$ in both the inertial frame $I$ and rotating frame $R$.',
      given: ['\\mathbf{Q} = \\boldsymbol{\\omega}'],
      steps: [
        {
          explanation: 'Insert $\\mathbf{Q} = \\boldsymbol{\\omega}$ into the transport identity.',
          math: '\\left(\\frac{d\\boldsymbol{\\omega}}{dt}\\right)_I = \\left(\\frac{d\\boldsymbol{\\omega}}{dt}\\right)_R + \\boldsymbol{\\omega} \\times \\boldsymbol{\\omega}',
        },
        {
          explanation: 'Use the vector identity $\\boldsymbol{\\omega} \\times \\boldsymbol{\\omega} = \\mathbf{0}$.',
          math: '\\left(\\frac{d\\boldsymbol{\\omega}}{dt}\\right)_I = \\left(\\frac{d\\boldsymbol{\\omega}}{dt}\\right)_R \\equiv \\dot{\\boldsymbol{\\omega}}',
        },
      ],
      answer: 'The angular acceleration vector $\\dot{\\boldsymbol{\\omega}}$ is identical in both inertial and rotating frames.',
    },
    simulationId: 'af-rotating-frame-kinematics',
    checkYourUnderstanding: {
      prompt: 'For a vector $\\mathbf{B}$ painted directly onto a merry-go-round spinning at constant $\\boldsymbol{\\omega}$, what is $(d\\mathbf{B}/dt)_I$?',
      options: [
        '$\\boldsymbol{\\omega} \\times \\mathbf{B}$',
        'Zero vector $\\mathbf{0}$',
        '$-\\boldsymbol{\\omega} \\times \\mathbf{B}$',
        '$2\\boldsymbol{\\omega} \\times \\mathbf{B}$',
      ],
      correctIndex: 0,
      explanation: 'Since $(d\\mathbf{B}/dt)_R = \\mathbf{0}$ for a vector fixed on the platform, $(d\\mathbf{B}/dt)_I = \\boldsymbol{\\omega}\\times\\mathbf{B}$.',
    },
    keywords: ['rotating frame', 'transport theorem', 'basis vectors', 'angular velocity', '22.4'],
  },
  {
    id: 'af-relative-velocity',
    chapterId: 'accelerating-frames',
    order: 5,
    sectionNumber: '22.5',
    title: 'Relative velocity in rotating frames',
    shortDescription:
      'Inertial velocity equals velocity measured in the rotating frame plus the local rigid-rotation drag velocity ω × r.',
    conceptIntro:
      'Consider a beetle walking across a spinning vinyl record. Even while the beetle pauses on a groove ($\\mathbf{v}_R = \\mathbf{0}$), a stationary room observer sees it whipping around in a circle at speed $\\omega r$. When the beetle walks, its room-frame velocity combines its relative crawl with the spinning floor’s local motion.',
    physicalInterpretation:
      'If the rotating frame shares its origin with the inertial frame (pure rotation), $\\mathbf{v}_I = \\mathbf{v}_R + \\boldsymbol{\\omega}\\times\\mathbf{r}$. When the origin $O\'$ also translates at $\\mathbf{V}_0$, we simply add $\\mathbf{V}_0$ to obtain the complete rigid-frame velocity transformation.',
    mathematicalFormulation: {
      summary:
        'Applying the transport theorem directly to the position vector $\\mathbf{r}$ relates rotating velocity $\\mathbf{v}_R$ to inertial velocity $\\mathbf{v}_I$.',
      equations: [
        {
          label: 'Velocity Transformation (Shared Origin)',
          latex: '\\mathbf{v}_I = \\mathbf{v}_R + \\boldsymbol{\\omega} \\times \\mathbf{r}',
          context: 'Adds local tangential floor velocity ω × r to the particle’s frame-relative velocity.',
        },
        {
          label: 'General Translating + Rotating Frame',
          latex: '\\mathbf{v}_I = \\mathbf{V}_0 + \\mathbf{v}_R + \\boldsymbol{\\omega} \\times \\mathbf{r}\'',
          context: 'Includes linear origin velocity V₀ = dR/dt when origins separate.',
        },
      ],
    },
    visualExplanation: {
      description:
        'At position $\\mathbf{r}$, the parallelogram sum of rotating velocity $\\mathbf{v}_R$ and frame drag $\\boldsymbol{\\omega}\\times\\mathbf{r}$ yields total inertial velocity $\\mathbf{v}_I$.',
      diagram: {
        kind: 'af-relative-velocity',
        caption: 'Total inertial velocity v_I combines walking velocity v_R with tangential floor sweep ω × r.',
      },
    },
    workedExample: {
      title: 'Velocity on a Spinning Turntable',
      problem:
        'A turntable rotates counterclockwise at $\\boldsymbol{\\omega} = 3\\hat{\\mathbf{k}}\\text{ rad/s}$. At the instant a puck crosses $\\mathbf{r} = 4\\hat{\\mathbf{i}}\\text{ m}$ with rotating-frame velocity $\\mathbf{v}_R = 5\\hat{\\mathbf{j}}\\text{ m/s}$, find its inertial velocity $\\mathbf{v}_I$.',
      given: ['\\boldsymbol{\\omega} = (0, 0, 3)\\text{ rad/s}', '\\mathbf{r} = (4, 0, 0)\\text{ m}', '\\mathbf{v}_R = (0, 5, 0)\\text{ m/s}'],
      steps: [
        {
          explanation: 'Compute the tangential sweep velocity $\\boldsymbol{\\omega} \\times \\mathbf{r}$.',
          math: '\\boldsymbol{\\omega} \\times \\mathbf{r} = (3\\hat{\\mathbf{k}}) \\times (4\\hat{\\mathbf{i}}) = 12\\hat{\\mathbf{j}}\\text{ m/s}',
        },
        {
          explanation: 'Add $\\mathbf{v}_R$ and $\\boldsymbol{\\omega} \\times \\mathbf{r}$.',
          math: '\\mathbf{v}_I = 5\\hat{\\mathbf{j}} + 12\\hat{\\mathbf{j}} = 17\\hat{\\mathbf{j}}\\text{ m/s}',
        },
      ],
      answer: 'The puck’s inertial velocity is $\\mathbf{v}_I = 17\\hat{\\mathbf{j}}\\text{ m/s}$.',
    },
    simulationId: 'af-rotating-frame-kinematics',
    checkYourUnderstanding: {
      prompt: 'A person walks radially outward along a turntable radius at $v_R = 2\\text{ m/s}$ while passing $r = 3\\text{ m}$ on a platform spinning at $\\omega = 2\\text{ rad/s}$. What is their inertial speed $v_I$?',
      options: ['$\\sqrt{40} \\approx 6.32\\text{ m/s}$', '$8\\text{ m/s}$', '$4\\text{ m/s}$', '$2\\text{ m/s}$'],
      correctIndex: 0,
      explanation: 'Radial $\\mathbf{v}_R$ (2 m/s) and tangential $\\boldsymbol{\\omega}\\times\\mathbf{r}$ (6 m/s) are perpendicular, so $v_I = \\sqrt{2^2 + 6^2} = \\sqrt{40}\\text{ m/s}$.',
    },
    keywords: ['relative velocity', 'rotating frame', 'tangential speed', 'transport', '22.5'],
  },
  {
    id: 'af-relative-acceleration',
    chapterId: 'accelerating-frames',
    order: 6,
    sectionNumber: '22.6',
    title: 'Relative acceleration in rotating frames',
    shortDescription:
      'Differentiating inertial velocity a second time via the transport operator produces Coriolis, centrifugal, and Euler acceleration terms.',
    conceptIntro:
      'To connect Newton’s Second Law in an inertial frame to coordinate acceleration measured inside a rotating laboratory, we apply the transport operator $(d/dt)_I = (d/dt)_R + \\boldsymbol{\\omega}\\times$ twice in succession. Four distinct terms emerge automatically from geometry.',
    physicalInterpretation:
      'Why does the factor of $2$ appear in the Coriolis acceleration $2\\boldsymbol{\\omega}\\times\\mathbf{v}_R$? Half comes from the rotating frame swinging the tip of $\\mathbf{v}_R$ around as the particle moves; the other half comes from the particle changing its radius $r$ and entering regions where the floor moves at a different drag speed $\\boldsymbol{\\omega}\\times\\mathbf{r}$.',
    mathematicalFormulation: {
      summary:
        'Applying the transport theorem to $\\mathbf{v}_I = \\mathbf{v}_R + \\boldsymbol{\\omega}\\times\\mathbf{r}$ relates $\\mathbf{a}_I$ and $\\mathbf{a}_R$ exactly.',
      equations: [
        {
          label: 'Second Transport Application',
          latex: '\\mathbf{a}_I = \\mathbf{a}_R + 2(\\boldsymbol{\\omega} \\times \\mathbf{v}_R) + \\boldsymbol{\\omega} \\times (\\boldsymbol{\\omega} \\times \\mathbf{r}) + \\dot{\\boldsymbol{\\omega}} \\times \\mathbf{r}',
          context: 'Exact kinematic identity relating inertial acceleration a_I and rotating acceleration a_R.',
        },
        {
          label: 'Relative Frame Acceleration Form',
          latex: '\\mathbf{a}_R = \\mathbf{a}_I - \\mathbf{A}_0 - 2(\\boldsymbol{\\omega} \\times \\mathbf{v}_R) - \\boldsymbol{\\omega} \\times (\\boldsymbol{\\omega} \\times \\mathbf{r}) - \\dot{\\boldsymbol{\\omega}} \\times \\mathbf{r}',
          context: 'Includes origin acceleration A₀ when the rotating origin also accelerates linearly.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Coordinate acceleration $\\mathbf{a}_R$ blends real acceleration $\\mathbf{a}_I$ with centrifugal, Coriolis, and Euler vector corrections.',
      diagram: {
        kind: 'af-relative-acceleration',
        caption: 'Vector decomposition of a_R into Coriolis, centrifugal, and Euler contributions.',
      },
    },
    workedExample: {
      title: 'Total Rotating-Frame Acceleration with Variable Spin',
      problem:
        'For $\\boldsymbol{\\omega} = 3\\hat{\\mathbf{k}}\\text{ rad/s}$, angular acceleration $\\dot{\\boldsymbol{\\omega}} = 2\\hat{\\mathbf{k}}\\text{ rad/s}^2$, position $\\mathbf{r} = 4\\hat{\\mathbf{i}}\\text{ m}$, relative velocity $\\mathbf{v}_R = 5\\hat{\\mathbf{j}}\\text{ m/s}$, and zero real force ($\\mathbf{a}_I = \\mathbf{0}$), calculate $\\mathbf{a}_R$.',
      given: ['\\boldsymbol{\\omega} = 3\\hat{\\mathbf{k}}', '\\dot{\\boldsymbol{\\omega}} = 2\\hat{\\mathbf{k}}', '\\mathbf{r} = 4\\hat{\\mathbf{i}}', '\\mathbf{v}_R = 5\\hat{\\mathbf{j}}'],
      steps: [
        {
          explanation: 'Evaluate the outward centrifugal and sideways Coriolis terms.',
          math: '\\begin{aligned} -\\boldsymbol{\\omega}\\times(\\boldsymbol{\\omega}\\times\\mathbf{r}) &= +\\omega^2 r\\hat{\\mathbf{i}} = +36\\hat{\\mathbf{i}}\\text{ m/s}^2 \\\\ -2(\\boldsymbol{\\omega}\\times\\mathbf{v}_R) &= -2(3\\hat{\\mathbf{k}}\\times 5\\hat{\\mathbf{j}}) = +30\\hat{\\mathbf{i}}\\text{ m/s}^2 \\end{aligned}',
        },
        {
          explanation: 'Evaluate the Euler term and sum all contributions.',
          math: '\\begin{aligned} -\\dot{\\boldsymbol{\\omega}}\\times\\mathbf{r} &= -(2\\hat{\\mathbf{k}}\\times 4\\hat{\\mathbf{i}}) = -8\\hat{\\mathbf{j}}\\text{ m/s}^2 \\\\ \\mathbf{a}_R &= (66\\hat{\\mathbf{i}} - 8\\hat{\\mathbf{j}})\\text{ m/s}^2 \\end{aligned}',
        },
      ],
      answer: 'The rotating-frame coordinate acceleration is $\\mathbf{a}_R = 66\\hat{\\mathbf{i}} - 8\\hat{\\mathbf{j}}\\text{ m/s}^2$.',
    },
    simulationId: 'af-rotating-frame-kinematics',
    checkYourUnderstanding: {
      prompt: 'Which term in $\\mathbf{a}_I = \\mathbf{a}_R + 2(\\boldsymbol{\\omega}\\times\\mathbf{v}_R) + \\boldsymbol{\\omega}\\times(\\boldsymbol{\\omega}\\times\\mathbf{r}) + \\dot{\\boldsymbol{\\omega}}\\times\\mathbf{r}$ vanishes for a particle stationary inside a rotating room ($\\mathbf{v}_R = \\mathbf{0}$)?',
      options: [
        'Only the Coriolis term $2(\\boldsymbol{\\omega}\\times\\mathbf{v}_R)$ vanishes',
        'Both Coriolis and centrifugal terms vanish',
        'Only the centrifugal term vanishes',
        'All three frame terms vanish',
      ],
      correctIndex: 0,
      explanation: 'At $\\mathbf{v}_R = \\mathbf{0}$, the Coriolis term disappears, while centrifugal and (if $\\dot{\\boldsymbol{\\omega}} \\neq 0$) Euler accelerations remain.',
    },
    keywords: ['relative acceleration', 'coriolis', 'centrifugal', 'euler acceleration', '22.6'],
  },
  {
    id: 'af-centrifugal-force',
    chapterId: 'accelerating-frames',
    order: 7,
    sectionNumber: '22.7',
    title: 'Centrifugal force',
    shortDescription:
      'Centrifugal force F_cf = −m ω × (ω × r) acts radially outward from the rotation axis in the rotating frame and is conservative.',
    conceptIntro:
      'Multiply the kinematic identity for $\\mathbf{a}_R$ by mass $m$: the term $-m\\boldsymbol{\\omega}\\times(\\boldsymbol{\\omega}\\times\\mathbf{r})$ appears on the force side as the centrifugal force. Unlike centripetal force (a real inward force seen in an inertial frame), centrifugal force is an outward inertial reaction experienced strictly inside a rotating frame.',
    physicalInterpretation:
      'Because $-\\boldsymbol{\\omega}\\times(\\boldsymbol{\\omega}\\times\\mathbf{r}) = \\omega^2 \\mathbf{r}_\\perp$ depends only on cylindrical distance $r_\\perp$ from the spin axis, centrifugal force is strictly conservative when $\\omega$ is constant. It admits a smooth centrifugal potential energy $U_{\\text{cf}} = -\\frac{1}{2}m\\omega^2 r_\\perp^2$, driving fluids outward into parabolic surfaces in spinning buckets and creating artificial gravity in rotating space stations.',
    mathematicalFormulation: {
      summary:
        'Using the vector triple product identity simplifies the double cross product into an outward radial force derived from a quadratic potential.',
      equations: [
        {
          label: 'Centrifugal Force Vector',
          latex: '\\mathbf{F}_{\\text{cf}} = -m\\boldsymbol{\\omega} \\times (\\boldsymbol{\\omega} \\times \\mathbf{r}) = m\\omega^2 \\mathbf{r}_\\perp',
          context: 'Here r_⊥ is the perpendicular vector from the rotation axis to the particle.',
        },
        {
          label: 'Centrifugal Potential Energy',
          latex: 'U_{\\text{cf}}(r_\\perp) = -\\frac{1}{2}m\\omega^2 r_\\perp^2, \\qquad \\mathbf{F}_{\\text{cf}} = -\\nabla U_{\\text{cf}}',
          context: 'Allows mechanical energy E_rot = K_R + U_real + U_cf to be conserved in steady rotation.',
        },
      ],
    },
    visualExplanation: {
      description:
        'A particle at spherical position $\\mathbf{r}$ experiences $\\mathbf{F}_{\\text{cf}}$ perpendicular to the spin axis $\\boldsymbol{\\omega}$ with magnitude $m\\omega^2 r_\\perp$.',
      diagram: {
        kind: 'af-centrifugal-force',
        caption: 'Centrifugal force acts perpendicular to the spin axis, proportional to cylindrical radius r_⊥.',
      },
    },
    workedExample: {
      title: 'Spinning Space Station Artificial Gravity',
      problem:
        'A cylindrical space habitat of radius $r_\\perp = 80\\text{ m}$ spins to create an apparent outward artificial gravity of $g = 9.81\\text{ m/s}^2$ at the outer hull. Find the required angular velocity $\\omega$ and rotation period $T$.',
      given: ['r_\\perp = 80\\text{ m}', 'a_{\\text{cf}} = 9.81\\text{ m/s}^2'],
      steps: [
        {
          explanation: 'Set centrifugal acceleration $\\omega^2 r_\\perp$ equal to $9.81\\text{ m/s}^2$.',
          math: '\\omega = \\sqrt{\\frac{9.81}{80}} \\approx 0.3502\\text{ rad/s}',
        },
        {
          explanation: 'Convert angular frequency to rotation period $T = 2\\pi/\\omega$.',
          math: 'T = \\frac{2\\pi}{0.3502} \\approx 17.9\\text{ s}',
        },
      ],
      answer: 'The habitat must spin at $\\omega \\approx 0.350\\text{ rad/s}$ (about $3.34\\text{ rpm}$, period $17.9\\text{ s}$).',
    },
    simulationId: 'af-platform-puck-fictitious',
    checkYourUnderstanding: {
      prompt: 'For a steadily spinning centrifuge, why is the centrifugal force classified as conservative in the rotating frame?',
      options: [
        'It depends solely on axis distance $r_\\perp$ and satisfies $\\mathbf{F}_{\\text{cf}} = -\\nabla(-\\frac{1}{2}m\\omega^2 r_\\perp^2)$',
        'It always points perpendicular to the particle velocity $\\mathbf{v}_R$',
        'Its magnitude is constant everywhere inside the cylinder',
        'It only acts while the particle is moving radially',
      ],
      correctIndex: 0,
      explanation: 'Any central/axial radial force depending only on $r_\\perp$ has zero curl and derives from potential energy $U_{\\text{cf}} = -\\frac{1}{2}m\\omega^2 r_\\perp^2$.',
    },
    keywords: ['centrifugal force', 'centrifugal potential', 'artificial gravity', '22.7'],
  },
  {
    id: 'af-coriolis-force',
    chapterId: 'accelerating-frames',
    order: 8,
    sectionNumber: '22.8',
    title: 'Coriolis force',
    shortDescription:
      'Coriolis force F_cor = −2m(ω × v_R) acts perpendicular to both frame spin ω and relative velocity v_R, deflecting moving objects without doing work.',
    conceptIntro:
      'Whenever an object moves relative to a rotating frame ($\\mathbf{v}_R \\neq \\mathbf{0}$), the Coriolis force deflects its path sideways. Named after Gaspard-Gustave de Coriolis, it vanishes for stationary objects and reverses sign if velocity reverses.',
    physicalInterpretation:
      'Because $\\mathbf{F}_{\\text{cor}} = -2m(\\boldsymbol{\\omega}\\times\\mathbf{v}_R)$ is always perpendicular to $\\mathbf{v}_R$, its instantaneous power $\\mathbf{F}_{\\text{cor}}\\cdot\\mathbf{v}_R = 0$ is identically zero: Coriolis force bends trajectories and alters direction, yet never changes kinetic energy $K_R$ in the rotating frame! Viewed from above a counterclockwise spin ($\\omega > 0$), motion in the plane always curves toward the right.',
    mathematicalFormulation: {
      summary:
        'Cross-product geometry determines both the direction and zero-work property of the Coriolis force.',
      equations: [
        {
          label: 'Coriolis Force Definition',
          latex: '\\mathbf{F}_{\\text{cor}} = -2m(\\boldsymbol{\\omega} \\times \\mathbf{v}_R)',
          context: 'Deflects moving particles to the right when viewed looking down along +ω.',
        },
        {
          label: 'Zero Work Theorem in Rotating Frame',
          latex: 'P_{\\text{cor}} = \\mathbf{F}_{\\text{cor}} \\cdot \\mathbf{v}_R = -2m(\\boldsymbol{\\omega} \\times \\mathbf{v}_R) \\cdot \\mathbf{v}_R = 0',
          context: 'Coriolis force steers velocity vectors without altering speed |v_R|.',
        },
      ],
    },
    visualExplanation: {
      description:
        'On a counterclockwise disk ($\\boldsymbol{\\omega} = \\omega\\hat{\\mathbf{k}}$), a puck moving with $\\mathbf{v}_R$ experiences perpendicular $\\mathbf{F}_{\\text{cor}}$ curving it rightward.',
      diagram: {
        kind: 'af-coriolis-force',
        caption: 'Coriolis force F_cor = −2m(ω × v_R) deflects velocity rightward on a CCW spinning frame.',
      },
    },
    workedExample: {
      title: 'Coriolis Force Magnitude and Deflection Sense',
      problem:
        'A $2.0\\text{ kg}$ puck glides radially outward along $+\\hat{\\mathbf{i}}\'$ at $v_R = 3.0\\text{ m/s}$ on a carousel rotating counterclockwise at $\\boldsymbol{\\omega} = 2.0\\hat{\\mathbf{k}}\\text{ rad/s}$. Find the Coriolis force vector.',
      given: ['m = 2.0\\text{ kg}', '\\mathbf{v}_R = 3.0\\hat{\\mathbf{i}}\'\\text{ m/s}', '\\boldsymbol{\\omega} = 2.0\\hat{\\mathbf{k}}\\text{ rad/s}'],
      steps: [
        {
          explanation: 'Evaluate the cross product $\\boldsymbol{\\omega} \\times \\mathbf{v}_R$.',
          math: '\\boldsymbol{\\omega} \\times \\mathbf{v}_R = (2.0\\hat{\\mathbf{k}}) \\times (3.0\\hat{\\mathbf{i}}\') = +6.0\\hat{\\mathbf{j}}\'\\text{ m/s}^2',
        },
        {
          explanation: 'Multiply by $-2m$ to obtain $\\mathbf{F}_{\\text{cor}}$.',
          math: '\\mathbf{F}_{\\text{cor}} = -2(2.0)(6.0\\hat{\\mathbf{j}}\') = -24\\hat{\\mathbf{j}}\'\\text{ N}',
        },
      ],
      answer: 'The Coriolis force is $-24\\hat{\\mathbf{j}}\'\\text{ N}$, pushing the outward-moving puck to its right (clockwise).',
    },
    simulationId: 'af-platform-puck-fictitious',
    checkYourUnderstanding: {
      prompt: 'How much mechanical work does the Coriolis force do on a puck sliding over a curved frictionless path in a rotating frame?',
      options: [
        'Exactly zero, because $\\mathbf{F}_{\\text{cor}}$ is everywhere perpendicular to $\\mathbf{v}_R$',
        'Positive work equal to $\\frac{1}{2}m\\omega^2 r^2$',
        'Negative work slowing down the puck linearly',
        'Work equal to $2m\\omega v_R s$',
      ],
      correctIndex: 0,
      explanation: 'Since $\\mathbf{F}_{\\text{cor}}\\cdot d\\mathbf{r}\' = \\mathbf{F}_{\\text{cor}}\\cdot\\mathbf{v}_R\\,dt = 0$, the Coriolis force performs zero work.',
    },
    keywords: ['coriolis force', 'zero work', 'deflection', 'rotating frame', '22.8'],
  },
  {
    id: 'af-euler-force',
    chapterId: 'accelerating-frames',
    order: 9,
    sectionNumber: '22.9',
    title: 'Euler force',
    shortDescription:
      'Whenever a rotating frame’s angular velocity changes in magnitude or axis direction (ω̇ ≠ 0), an azimuthal Euler force −m(ω̇ × r) arises.',
    conceptIntro:
      'Most textbook introductions treat steady rotation where $\\omega$ is constant. Yet during the moments a merry-go-round speeds up or a centrifuge brakes to a halt, riders feel an immediate sideways jolt perpendicular to the radius even before they move relative to the platform. That tangential reaction is the Euler force.',
    physicalInterpretation:
      'Suppose a disk begins accelerating counterclockwise from rest ($\\dot{\\boldsymbol{\\omega}} = \\alpha\\hat{\\mathbf{k}}$). Real points on the floor surge forward along $+\\hat{\\boldsymbol{\\theta}}$, so a frictionless puck left behind lags backward along $-\\hat{\\boldsymbol{\\theta}}$. Because it vanishes when $\\dot{\\boldsymbol{\\omega}} = \\mathbf{0}$, the Euler force is also the rotational analog of $-m\\mathbf{a}_0$ for angular acceleration.',
    mathematicalFormulation: {
      summary:
        'Differentiating the $\\boldsymbol{\\omega}\\times\\mathbf{r}$ drag velocity yields $\\dot{\\boldsymbol{\\omega}}\\times\\mathbf{r}$, whose negative multiplied by $m$ defines the Euler force.',
      equations: [
        {
          label: 'Euler Force Vector',
          latex: '\\mathbf{F}_{\\text{Euler}} = -m\\left(\\frac{d\\boldsymbol{\\omega}}{dt} \\times \\mathbf{r}\\right) = -m(\\dot{\\boldsymbol{\\omega}} \\times \\mathbf{r})',
          context: 'Acts tangentially opposite to spin-up acceleration α × r.',
        },
        {
          label: 'Magnitude for Fixed Spin Axis',
          latex: '|\\mathbf{F}_{\\text{Euler}}| = m\\alpha r_\\perp \\quad (\\text{non-conservative in general})',
          context: 'Non-zero curl implies Euler forces can spin up or drain energy in the rotating frame.',
        },
      ],
    },
    visualExplanation: {
      description:
        'During spin-up ($\\dot{\\boldsymbol{\\omega}} \\neq \\mathbf{0}$), the floor accelerates along $\\dot{\\boldsymbol{\\omega}}\\times\\mathbf{r}$, creating an opposite tangential Euler force $\\mathbf{F}_{\\text{Euler}}$.',
      diagram: {
        kind: 'af-euler-force',
        caption: 'Euler force acts tangentially at radius r whenever angular velocity changes (dω/dt ≠ 0).',
      },
    },
    workedExample: {
      title: 'Torque Needed on a Spinning-Up Carousel',
      problem:
        'A $0.50\\text{ kg}$ coffee mug sits without slipping at $r = 3.0\\text{ m}$ on a carousel accelerating from rest at $\\alpha = 0.40\\text{ rad/s}^2$ counterclockwise. At $t = 0$ ($\\omega = 0$), what real static friction force balances the Euler force?',
      given: ['m = 0.50\\text{ kg}', 'r = 3.0\\text{ m}', '\\alpha = 0.40\\text{ rad/s}^2'],
      steps: [
        {
          explanation: 'Compute the azimuthal Euler force acting backward ($-\\hat{\\boldsymbol{\\theta}}$).',
          math: '\\mathbf{F}_{\\text{Euler}} = -m\\alpha r\\hat{\\boldsymbol{\\theta}} = -(0.50)(0.40)(3.0)\\hat{\\boldsymbol{\\theta}} = -0.60\\hat{\\boldsymbol{\\theta}}\\text{ N}',
        },
        {
          explanation: 'For the mug to remain stationary ($\\mathbf{a}_R = \\mathbf{0}$), static friction supplies $+0.60\\hat{\\boldsymbol{\\theta}}\\text{ N}$.',
          math: '\\mathbf{f}_s + \\mathbf{F}_{\\text{Euler}} = \\mathbf{0} \\implies f_s = 0.60\\text{ N tangential}',
        },
      ],
      answer: 'Static friction must exert $0.60\\text{ N}$ forward along the circle to overcome the $-0.60\\text{ N}$ Euler force.',
    },
    simulationId: 'af-rotating-frame-kinematics',
    checkYourUnderstanding: {
      prompt: 'Unlike centrifugal force, why can the Euler force NOT be written as the gradient of a scalar potential energy when $\\alpha = \\text{const} \\neq 0$?',
      options: [
        'Its curl $\\nabla \\times (-m\\dot{\\boldsymbol{\\omega}}\\times\\mathbf{r}) = -2m\\dot{\\boldsymbol{\\omega}} \\neq \\mathbf{0}$ is non-zero, so work around a closed circle is non-zero',
        'Its magnitude vanishes along the spin axis',
        'It depends on particle velocity rather than position',
        'It points radially inward rather than outward',
      ],
      correctIndex: 0,
      explanation: 'Walking once around a circle of radius $r$ gives non-zero tangential line integral $\\mp 2\\pi m\\alpha r^2 \\neq 0$.',
    },
    keywords: ['euler force', 'angular acceleration', 'non-uniform rotation', '22.9'],
  },
  {
    id: 'af-fictitious-forces',
    chapterId: 'accelerating-frames',
    order: 10,
    sectionNumber: '22.10',
    title: 'Fictitious forces',
    shortDescription:
      'Fictitious (inertial) forces transform Newton’s second law into non-inertial frames; they scale strictly with inertial mass m and lack third-law reaction partners.',
    conceptIntro:
      'Every non-inertial frame generates apparent terms—translational, centrifugal, Coriolis, and Euler—collectively called fictitious or inertial forces. They are "fictitious" not because their physical effects (spilled drinks, bent trees, cyclones) aren’t real inside the frame, but because no external agent pushes on the particle.',
    physicalInterpretation:
      'Two unmistakable tests identify a fictitious force: first, it is strictly proportional to the object’s mass $m$, guaranteeing that all freely moving objects share identical frame acceleration regardless of composition; second, it completely vanishes when viewed from an inertial frame and possesses no Newton third-law partner acting on another object.',
    mathematicalFormulation: {
      summary:
        'Combining real forces with all four inertial terms restores $m\\mathbf{a}_R = \\mathbf{F}_{\\text{eff}}$ in an arbitrary accelerating and rotating frame.',
      equations: [
        {
          label: 'Complete Non-Inertial Equation of Motion',
          latex: '\\begin{aligned} m\\mathbf{a}_R &= \\mathbf{F}_{\\text{real}} - m\\mathbf{A}_0 - m\\boldsymbol{\\omega}\\times(\\boldsymbol{\\omega}\\times\\mathbf{r}) \\\\ &\\quad - 2m(\\boldsymbol{\\omega}\\times\\mathbf{v}_R) - m(\\dot{\\boldsymbol{\\omega}}\\times\\mathbf{r}) \\end{aligned}',
          context: 'Master equation governing every mechanical system in any rigid moving coordinate frame.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Real interaction forces always pair two bodies via Newton’s Third Law, whereas all four fictitious forces originate purely from frame kinematics.',
      diagram: {
        kind: 'af-fictitious-forces',
        caption: 'Taxonomy contrasting third-law interaction forces against the four inertial fictitious forces.',
      },
    },
    workedExample: {
      title: 'Why Fictitious Forces Violate the Third Law',
      problem:
        'A passenger feels pushed into the outer door by a $320\\text{ N}$ centrifugal force as a car turns left. Explain why no "reaction partner" of this $320\\text{ N}$ centrifugal force exists in an inertial frame.',
      given: ['F_{\\text{cf}} = 320\\text{ N}'],
      steps: [
        {
          explanation: 'Identify the real contact force pair in the ground inertial frame: the door pushes inward ($320\\text{ N}$ centripetal) on the passenger, and the passenger pushes outward ($320\\text{ N}$) on the door.',
          math: '\\mathbf{F}_{\\text{door}\\to\\text{pass}} = -\\mathbf{F}_{\\text{pass}\\to\\text{door}}',
        },
        {
          explanation: 'In the turning car frame, the passenger is stationary ($a_R = 0$), requiring a fictitious $+320\\text{ N}$ outward term on the passenger alone with no second object exerting it.',
          math: '\\mathbf{F}_{\\text{door}\\to\\text{pass}} + \\mathbf{F}_{\\text{cf}} = \\mathbf{0}',
        },
      ],
      answer: 'The outward $320\\text{ N}$ push on the door is a real contact reaction to the door’s inward push, whereas the $320\\text{ N}$ centrifugal force acting on the passenger has no source body.',
    },
    simulationId: 'af-platform-puck-fictitious',
    checkYourUnderstanding: {
      prompt: 'Why are all four fictitious forces proportional to the test particle’s inertial mass $m$?',
      options: [
        'Because they originate as $-m\\mathbf{a}_{\\text{frame}}$ when moving frame acceleration terms to the force side of $\\mathbf{F}_{\\text{real}} = m\\mathbf{a}_I$',
        'Because gravitational attraction between frames scales with $m^2$',
        'Because friction always equals $\\mu m g$',
        'Because angular momentum depends only on $m$',
      ],
      correctIndex: 0,
      explanation: 'Multiplying the purely geometric acceleration difference $\\mathbf{a}_R - \\mathbf{a}_I$ by mass $m$ automatically scales every inertial term by $m$.',
    },
    keywords: ['fictitious forces', 'inertial forces', 'third law', 'master equation', '22.10'],
  },
  {
    id: 'af-rotating-platforms',
    chapterId: 'accelerating-frames',
    order: 11,
    sectionNumber: '22.11',
    title: 'Motion on rotating platforms',
    shortDescription:
      'Comparing inertial and rotating views of pucks and coins on a turntable reconciles straight inertial trajectories with curved rotating paths.',
    conceptIntro:
      'A spinning turntable or carousel offers the cleanest laboratory bridge between frames. A frictionless puck launched across the platform obeys straight-line uniform motion in the room frame, yet observers standing on the platform watch it trace dramatic loops, cusps, or outward spirals.',
    physicalInterpretation:
      'Meanwhile, a coin resting on a rough spinning turntable stays static ($\\mathbf{a}_R = \\mathbf{0}$) until centrifugal force $m\\omega^2 r$ exceeds maximum static friction $\\mu_s m g$. Beyond critical speed $\\omega_c = \\sqrt{\\mu_s g/r}$, the coin breaks free and bends backward as both centrifugal and Coriolis forces accelerate it across the deck.',
    mathematicalFormulation: {
      summary:
        'Transforming straight inertial motion $(x_I(t), y_I(t))$ by rotation angle $\\theta = \\omega t$ yields exact turntable trajectories, while static equilibrium bounds safe spin rates.',
      equations: [
        {
          label: 'Rotating Coordinate Transform',
          latex: '\\begin{aligned} x_R(t) &= x_I(t)\\cos(\\omega t) + y_I(t)\\sin(\\omega t) \\\\ y_R(t) &= -x_I(t)\\sin(\\omega t) + y_I(t)\\cos(\\omega t) \\end{aligned}',
          context: 'Exact transformation between straight inertial paths and rotating platform curves.',
        },
        {
          label: 'Turntable Slip Threshold',
          latex: 'm\\omega^2 r \\le \\mu_s m g \\implies \\omega_{\\text{crit}} = \\sqrt{\\frac{\\mu_s g}{r}}',
          context: 'Maximum steady spin rate before static friction fails on a rough platform.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Left: in the inertial room, the free puck glides along a straight chord. Right: on the CCW spinning deck, the exact same event curves into a rightward Coriolis arc.',
      diagram: {
        kind: 'af-rotating-platforms',
        caption: 'Identical free-puck motion viewed as straight inertial line vs. curved turntable trajectory.',
      },
    },
    workedExample: {
      title: 'Maximum Turntable Spin Before Slipping',
      problem:
        'A small coin lies $r = 0.25\\text{ m}$ from the center of a vinyl platter with $\\mu_s = 0.36$. Find the maximum angular speed $\\omega_{\\text{crit}}$ before the coin slides ($g = 9.81\\text{ m/s}^2$).',
      given: ['r = 0.25\\text{ m}', '\\mu_s = 0.36', 'g = 9.81\\text{ m/s}^2'],
      steps: [
        {
          explanation: 'Equate outward centrifugal force $m\\omega^2 r$ to maximum static friction $\\mu_s mg$.',
          math: '\\omega_{\\text{crit}} = \\sqrt{\\frac{\\mu_s g}{r}} = \\sqrt{\\frac{0.36 \\times 9.81}{0.25}}',
        },
        {
          explanation: 'Evaluate the square root.',
          math: '\\omega_{\\text{crit}} = \\sqrt{14.1264} \\approx 3.76\\text{ rad/s}',
        },
      ],
      answer: 'The coin remains fixed up to $\\omega_{\\text{crit}} \\approx 3.76\\text{ rad/s}$ ($\\approx 35.9\\text{ rpm}$).',
    },
    simulationId: 'af-platform-puck-fictitious',
    checkYourUnderstanding: {
      prompt: 'A frictionless puck is launched radially inward toward the center of a counterclockwise-spinning turntable. Viewed from the turntable, where does it curve?',
      options: [
        'To the right of its velocity vector (deflected clockwise around the axis)',
        'Directly straight through the center',
        'To the left of its velocity vector',
        'Immediately stops at the center',
      ],
      correctIndex: 0,
      explanation: 'Viewed looking down on a CCW frame ($\\omega > 0$), $\\mathbf{F}_{\\text{cor}} = -2m(\\boldsymbol{\\omega}\\times\\mathbf{v}_R)$ always deflects moving objects to the right.',
    },
    keywords: ['rotating platform', 'turntable', 'coin slip', 'coriolis spiral', '22.11'],
  },
  {
    id: 'af-earth-applications',
    chapterId: 'accelerating-frames',
    order: 12,
    sectionNumber: '22.12',
    title: 'Applications to Earth',
    shortDescription:
      'Earth rotates at ω = 7.292×10⁻⁵ rad/s, tilting local vertical plumb lines slightly equatorward and reducing effective gravity at lower latitudes.',
    conceptIntro:
      'Every Earth-bound physics laboratory orbits daily around Earth’s rotation axis at $\\omega = 2\\pi / 86164\\text{ s} \\approx 7.292\\times 10^{-5}\\text{ rad/s}$. Although $\\omega$ seems tiny, Earth’s huge radius ($R_E \\approx 6.371\\times 10^6\\text{ m}$) makes equatorial centrifugal acceleration $\\omega^2 R_E \\approx 0.0339\\text{ m/s}^2$, measurably altering gravity and geodesy.',
    physicalInterpretation:
      'At latitude $\\lambda$, the centrifugal force $m\\omega^2 R_E \\cos\\lambda$ points perpendicularly away from Earth’s spin axis—not radially away from Earth’s center. Decomposing it gives an upward radial component reducing $g$ to $g_{\\text{eff}} \\approx g_0 - \\omega^2 R_E\\cos^2\\lambda$ and a horizontal equatorward tilt $\\delta\\theta \\approx \\frac{\\omega^2 R_E}{2g}\\sin(2\\lambda)$, which peaks at $\\lambda = 45^\\circ$ (~$0.10^\\circ$) and explains Earth’s oblate equatorial bulge.',
    mathematicalFormulation: {
      summary:
        'Effective gravity combines spherical Newtonian attraction $\\mathbf{g}_0$ with axial centrifugal acceleration at latitude $\\lambda$.',
      equations: [
        {
          label: 'Latitudinal Gravity Reduction & Plumb Tilt',
          latex: '\\begin{aligned} g_{\\text{eff}}(\\lambda) &\\approx g_0 - \\omega^2 R_E \\cos^2\\lambda \\\\ \\delta\\theta &\\approx \\frac{\\omega^2 R_E}{2g_0}\\sin(2\\lambda) \\end{aligned}',
          context: 'Plumb lines tilt slightly toward the Equator in both hemispheres, peaking at λ = ±45°.',
        },
      ],
    },
    visualExplanation: {
      description:
        'At latitude $\\lambda$, adding true inward gravity $\\mathbf{g}_0$ and spin-axis centrifugal acceleration shifts local vertical $\\mathbf{g}_{\\text{eff}}$ slightly southward in the Northern Hemisphere.',
      diagram: {
        kind: 'af-earth-applications',
        caption: 'Vector sum of spherical gravity and axial centrifugal acceleration defines local plumb vertical g_eff.',
      },
    },
    workedExample: {
      title: 'Equatorial Centrifugal Reduction & Mid-Latitude Tilt',
      problem:
        'Compute the equatorial centrifugal acceleration $\\omega^2 R_E$ and the maximum plumb-line angular deflection $\\delta\\theta$ at $\\lambda = 45^\\circ$ ($\\omega = 7.292\\times 10^{-5}\\text{ rad/s}$, $R_E = 6.371\\times 10^6\\text{ m}$, $g_0 = 9.81\\text{ m/s}^2$).',
      given: ['\\omega = 7.292\\times 10^{-5}\\text{ rad/s}', 'R_E = 6.371\\times 10^6\\text{ m}', 'g_0 = 9.81\\text{ m/s}^2'],
      steps: [
        {
          explanation: 'Evaluate the equatorial centrifugal term $\\omega^2 R_E$.',
          math: '\\omega^2 R_E = (7.292\\times 10^{-5})^2 (6.371\\times 10^6) \\approx 0.03388\\text{ m/s}^2',
        },
        {
          explanation: 'Evaluate peak plumb deflection at $\\lambda = 45^\\circ$ where $\\sin(2\\lambda) = 1$.',
          math: '\\delta\\theta = \\frac{0.03388}{2(9.81)} \\approx 0.001727\\text{ rad} \\approx 0.099^\\circ',
        },
      ],
      answer: 'Rotation lowers equatorial gravity by $0.0339\\text{ m/s}^2$ and tilts plumb lines at $45^\\circ$ latitude by $0.099^\\circ$ ($\\approx 356\\text{ arcsec}$) toward the Equator.',
    },
    simulationId: 'af-earth-foucault-cyclone',
    checkYourUnderstanding: {
      prompt: 'At which latitudes does the centrifugal plumb-line deflection relative to Earth’s true radial center reach zero?',
      options: [
        'At the Equator ($0^\\circ$) and both Poles ($\\pm 90^\\circ$)',
        'Only at the North and South Poles',
        'At $\\pm 45^\\circ$ latitude',
        'Only at the Equator',
      ],
      correctIndex: 0,
      explanation: 'At the Equator centrifugal force is purely radial (zero tilt); at the poles $\\cos\\lambda = 0$ so centrifugal force vanishes completely.',
    },
    keywords: ['earth rotation', 'plumb line', 'effective gravity', 'oblate', '22.12'],
  },
  {
    id: 'af-falling-deflection',
    chapterId: 'accelerating-frames',
    order: 13,
    sectionNumber: '22.13',
    title: 'Deflection of falling bodies',
    shortDescription:
      'A body dropped from rest from height h experiences an eastward Coriolis acceleration pushing its landing point eastward by (1/3) ω cos λ √(8h³/g).',
    conceptIntro:
      'Drop a steel sphere down a deep mine shaft or tall tower. Because Earth spins eastward, the top of a tower of height $h$ moves slightly faster eastward than its base, or equivalently in the Earth frame a downward velocity $\\mathbf{v}_R = -gt\\,\\hat{\\mathbf{u}}_r$ couples with $\\boldsymbol{\\omega}$ to produce an eastward Coriolis push.',
    physicalInterpretation:
      'Remarkably, the Coriolis deflection of a vertically falling body points strictly EASTWARD in both the Northern and Southern Hemispheres because $\\boldsymbol{\\omega}\\times\\hat{\\mathbf{u}}_r \\propto \\cos\\lambda\\,\\hat{\\mathbf{u}}_{\\text{east}}$ depends on $\\cos\\lambda \\ge 0$ rather than $\\sin\\lambda$. Integrating $a_{\\text{east}}(t) = 2\\omega g t\\cos\\lambda$ twice over fall time $t_f = \\sqrt{2h/g}$ gives the classic cubic-root drift $\\Delta x_{\\text{east}} \\propto h^{3/2}$.',
    mathematicalFormulation: {
      summary:
        'Perturbative integration of the eastward Coriolis acceleration $\\ddot{x}_E \\approx 2\\omega g t\\cos\\lambda$ gives the exact leading-order landing shift.',
      equations: [
        {
          label: 'Eastward Coriolis Acceleration During Fall',
          latex: '\\ddot{x}_{\\text{east}}(t) \\approx 2\\omega g t \\cos\\lambda',
          context: 'First-order vertical speed v_down = gt drives a linearly growing eastward push.',
        },
        {
          label: 'Total Eastward Deflection',
          latex: '\\Delta x_{\\text{east}} = \\frac{1}{3}\\omega\\cos\\lambda\\sqrt{\\frac{8h^3}{g}}',
          context: 'Peaks at the Equator (cos λ = 1) and vanishes at the geographic poles.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Falling from height $h$, the Coriolis force pushes the sphere steadily eastward from the plumb line, accumulating shift $\\Delta x_{\\text{east}} \\propto h^{3/2}$.',
      diagram: {
        kind: 'af-falling-deflection',
        caption: 'Coriolis acceleration deflects any freely falling object strictly eastward in both hemispheres.',
      },
    },
    workedExample: {
      title: '100-Meter Drop at Mid-Latitude',
      problem:
        'A stone is dropped from rest down a $h = 100\\text{ m}$ vertical shaft at latitude $\\lambda = 45^\\circ\\text{ N}$ ($\\omega = 7.292\\times 10^{-5}\\text{ rad/s}$, $g = 9.81\\text{ m/s}^2$). Calculate its eastward deflection neglecting air drag.',
      given: ['h = 100\\text{ m}', '\\lambda = 45^\\circ', '\\omega = 7.292\\times 10^{-5}\\text{ rad/s}'],
      steps: [
        {
          explanation: 'Compute the fall factor $\\sqrt{8h^3/g}$.',
          math: '\\sqrt{\\frac{8(100)^3}{9.81}} = \\sqrt{8.1549\\times 10^5} \\approx 903.05\\text{ m}^{3/2}\\text{s/m}^{1/2}',
        },
        {
          explanation: 'Multiply by $\\frac{1}{3}\\omega\\cos 45^\\circ$.',
          math: '\\Delta x_{\\text{east}} = \\frac{1}{3}(7.292\\times 10^{-5})(0.7071)(903.05) \\approx 0.0155\\text{ m} = 1.55\\text{ cm}',
        },
      ],
      answer: 'The stone lands $1.55\\text{ cm}$ east of the local plumb line.',
    },
    simulationId: 'af-earth-foucault-cyclone',
    checkYourUnderstanding: {
      prompt: 'If a stone is dropped down a vertical shaft at latitude $30^\\circ\\text{ S}$ in the Southern Hemisphere, which direction does it deflect?',
      options: ['Eastward', 'Westward', 'Northward', 'Southward'],
      correctIndex: 0,
      explanation: 'Earth rotates eastward everywhere, so the horizontal Coriolis deflection of a falling body $\\Delta x_{\\text{east}} = \\frac{1}{3}\\omega\\cos\\lambda\\sqrt{8h^3/g} > 0$ is always eastward in both hemispheres.',
    },
    keywords: ['falling bodies', 'eastward deflection', 'coriolis', 'mine shaft', '22.13'],
  },
  {
    id: 'af-foucault-pendulum',
    chapterId: 'accelerating-frames',
    order: 14,
    sectionNumber: '22.14',
    title: 'Foucault pendulum',
    shortDescription:
      'A long symmetric pendulum slowly precesses its swing plane at rate Ω_prec = −ω sin λ, providing direct local proof of Earth’s rotation.',
    conceptIntro:
      'In 1851, Léon Foucault suspended a $67\\text{ m}$ wire and heavy brass bob beneath the dome of the Panthéon in Paris. As the pendulum swung freely back and forth, its plane of oscillation rotated steadily clockwise relative to the floor—visibly demonstrating Earth’s rotation beneath a nearly fixed swing plane.',
    physicalInterpretation:
      'In the local tangent plane, Earth’s vertical spin component is $\\omega_z = \\omega\\sin\\lambda$. Coupled horizontal equations $\\ddot{x} - 2\\omega_z \\dot{y} + \\omega_0^2 x = 0$ and $\\ddot{y} + 2\\omega_z \\dot{x} + \\omega_0^2 y = 0$ solve cleanly in complex coordinates $z = x + iy$: the oscillation plane precesses at $\\Omega_{\\text{prec}} = -\\omega\\sin\\lambda$ (clockwise in the Northern Hemisphere, counterclockwise in the Southern Hemisphere, stationary at the Equator).',
    mathematicalFormulation: {
      summary:
        'Solving the Coriolis-coupled horizontal pendulum equations yields a pure precession frequency proportional to $\\sin\\lambda$.',
      equations: [
        {
          label: 'Foucault Precession Rate & Full Period',
          latex: '\\begin{aligned} \\Omega_{\\text{prec}} &= -\\omega \\sin\\lambda \\\\ T_{\\text{prec}} &= \\frac{2\\pi}{\\omega|\\sin\\lambda|} = \\frac{23.93\\text{ h}}{|\\sin\\lambda|} \\end{aligned}',
          context: 'Completes one full 360° swing-plane rotation in one sidereal day at the poles.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Viewed from above in the Northern Hemisphere, successive swings trace a rosette rotating clockwise at $\\Omega_{\\text{prec}} = -\\omega\\sin\\lambda$.',
      diagram: {
        kind: 'af-foucault-pendulum',
        caption: 'Top-down Foucault rosette traces precessing clockwise (NH) at rate −ω sin λ.',
      },
    },
    workedExample: {
      title: 'Precession Rate at Paris (48.85° N)',
      problem:
        'Calculate the angular precession rate (in degrees per hour) and full $360^\\circ$ period of Foucault’s Panthéon pendulum at latitude $\\lambda = 48.85^\\circ\\text{ N}$ ($T_{\\text{sidereal}} = 23.934\\text{ h}$).',
      given: ['\\lambda = 48.85^\\circ', 'T_{\\text{sidereal}} = 23.934\\text{ h}'],
      steps: [
        {
          explanation: 'Compute $\\sin 48.85^\\circ \\approx 0.7530$ and Earth’s sidereal rate $360^\\circ / 23.934\\text{ h} = 15.041^\\circ/\\text{h}$.',
          math: '|\\Omega_{\\text{prec}}| = 15.041^\\circ/\\text{h} \\times 0.7530 \\approx 11.33^\\circ/\\text{h}',
        },
        {
          explanation: 'Divide $360^\\circ$ by the precession rate to find full-turn period.',
          math: 'T_{\\text{prec}} = \\frac{23.934}{0.7530} \\approx 31.79\\text{ h}',
        },
      ],
      answer: 'The Paris pendulum precesses clockwise at $11.33^\\circ/\\text{h}$, completing one full circle every $31.8\\text{ h}$.',
    },
    simulationId: 'af-earth-foucault-cyclone',
    checkYourUnderstanding: {
      prompt: 'At latitude $30^\\circ\\text{ N}$, how long does a Foucault pendulum take to precess through a full $360^\\circ$?',
      options: [
        'Approximately $48\\text{ h}$ (two sidereal days, since $\\sin 30^\\circ = 0.5$)',
        'Approximately $24\\text{ h}$',
        'Approximately $12\\text{ h}$',
        'It never precesses at $30^\\circ\\text{ N}$',
      ],
      correctIndex: 0,
      explanation: 'Since $T_{\\text{prec}} = T_{\\text{sidereal}}/\\sin 30^\\circ = 23.93\\text{ h} / 0.5 \\approx 47.9\\text{ h}$.',
    },
    keywords: ['foucault pendulum', 'precession', 'sidereal day', 'latitude', '22.14'],
  },
  {
    id: 'af-atmospheric-oceanic',
    chapterId: 'accelerating-frames',
    order: 15,
    sectionNumber: '22.15',
    title: 'Atmospheric and oceanic circulation',
    shortDescription:
      'Synoptic winds and ocean currents balance horizontal pressure gradients against Coriolis deflection, driving counterclockwise cyclones in the North and clockwise cyclones in the South.',
    conceptIntro:
      'Air naturally accelerates from high pressure toward low pressure along $-\\nabla P$. Over planetary distances of hundreds of kilometers, however, horizontal Coriolis acceleration $f = 2\\omega\\sin\\lambda$ turns the flow sideways until pressure gradient and Coriolis forces balance—producing swirling storms, trade winds, and ocean gyres.',
    physicalInterpretation:
      'Because Northern Hemisphere flows deflect right, air rushing inward toward a Low-pressure center spirals into a counterclockwise (cyclonic) vortex; in the Southern Hemisphere, leftward deflection reverses cyclones to clockwise. The dimensionless Rossby number $Ro = U / (f L)$ compares inertial acceleration against Coriolis steering: when $Ro \\ll 1$, large-scale winds flow nearly parallel to isobars in geostrophic equilibrium.',
    mathematicalFormulation: {
      summary:
        'Equating the horizontal pressure gradient force $-\\frac{1}{\\rho}\\nabla_h P$ with horizontal Coriolis acceleration defines geostrophic wind speed and the Rossby regime.',
      equations: [
        {
          label: 'Coriolis Parameter & Geostrophic Wind',
          latex: '\\begin{aligned} f &= 2\\omega\\sin\\lambda \\\\ v_{\\text{geo}} &= \\frac{1}{\\rho |f|}\\left|\\frac{\\partial P}{\\partial n}\\right| \\end{aligned}',
          context: 'Winds flow perpendicular to pressure gradient along constant-pressure isobars.',
        },
        {
          label: 'Rossby Number Criterion',
          latex: 'Ro = \\frac{U}{|f| L}',
          context: 'Small Ro ≪ 1 marks rotation-dominated weather systems and oceanic gyres.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Around a Northern Hemisphere Low (`L`), inward pressure gradient force $-\\nabla P$ balances outward Coriolis force $\\mathbf{F}_{\\text{cor}}$, sustaining a counterclockwise geostrophic circulation.',
      diagram: {
        kind: 'af-atmospheric-oceanic',
        caption: 'Geostrophic force balance produces counterclockwise cyclones around Northern Hemisphere lows.',
      },
    },
    workedExample: {
      title: 'Mid-Latitude Geostrophic Wind Speed & Rossby Number',
      problem:
        'At latitude $\\lambda = 45^\\circ\\text{ N}$ ($f \\approx 1.031\\times 10^{-4}\\text{ s}^{-1}$), a horizontal pressure gradient of $2.0\\text{ hPa}$ per $100\\text{ km}$ ($2.0\\times 10^{-3}\\text{ Pa/m}$) acts across air of density $\\rho = 1.225\\text{ kg/m}^3$ over scale $L = 1000\\text{ km}$. Find the geostrophic wind speed $v_{\\text{geo}}$ and Rossby number $Ro$.',
      given: ['f = 1.031\\times 10^{-4}\\text{ s}^{-1}', '\\partial P/\\partial n = 2.0\\times 10^{-3}\\text{ Pa/m}', '\\rho = 1.225\\text{ kg/m}^3', 'L = 10^6\\text{ m}'],
      steps: [
        {
          explanation: 'Compute geostrophic wind speed from $v_{\\text{geo}} = (\\partial P/\\partial n)/(\\rho f)$.',
          math: 'v_{\\text{geo}} = \\frac{2.0\\times 10^{-3}}{(1.225)(1.031\\times 10^{-4})} \\approx 15.8\\text{ m/s}',
        },
        {
          explanation: 'Compute the dimensionless Rossby number $Ro = v_{\\text{geo}} / (f L)$.',
          math: 'Ro = \\frac{15.8}{(1.031\\times 10^{-4})(1.0\\times 10^6)} \\approx 0.153 \\ll 1',
        },
      ],
      answer: 'The geostrophic wind speed is $15.8\\text{ m/s}$ ($\\approx 57\\text{ km/h}$) with $Ro \\approx 0.15$, confirming strong Coriolis control.',
    },
    simulationId: 'af-earth-foucault-cyclone',
    checkYourUnderstanding: {
      prompt: 'Which way do low-pressure tropical cyclones rotate in the Southern Hemisphere when viewed from space?',
      options: [
        'Clockwise, because Southern Hemisphere winds deflect to the left',
        'Counterclockwise, identical to the Northern Hemisphere',
        'Directly radially inward with zero swirl',
        'Only eastward along the Equator',
      ],
      correctIndex: 0,
      explanation: 'In the Southern Hemisphere ($\\lambda < 0$), $f < 0$ deflects inward winds leftward, producing clockwise cyclonic spin.',
    },
    keywords: ['geostrophic wind', 'cyclone', 'rossby number', 'coriolis parameter', '22.15'],
  },
];
