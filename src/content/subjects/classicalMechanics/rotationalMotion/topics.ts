import type { TopicItem } from '../../../../types/physics';

export const ROTATIONAL_TOPICS: TopicItem[] = [
  {
    id: 'angular-displacement',
    chapterId: 'rotational-motion',
    order: 1,
    sectionNumber: '9.1',
    title: 'Angular displacement',
    shortDescription:
      'Measure rotation cleanly in dimensionless radians ($\\Delta\\theta = \\theta_f - \\theta_i = s/r$) and track signed counterclockwise vs. clockwise orientation.',
    conceptIntro:
      'When a rigid body rotates about an axis, every particle traces a circular arc whose angle change $\\Delta\\theta$ is identical across the entire object. Measuring angle in radians—the ratio of arc length $s$ to radius $r$—makes calculus and linear-to-angular conversions completely factor-free.',
    physicalInterpretation:
      'One full revolution sweeps circumference $2\\pi r$, corresponding to $2\\pi$ radians ($360^\\circ$, so $1\\text{ rad} \\approx 57.3^\\circ$). By convention, counterclockwise (CCW) rotation is positive ($\\Delta\\theta > 0$) and clockwise (CW) is negative. Note that while infinitesimal rotations $d\\vec{\\theta}$ add commutatively as vectors, large finite 3D rotations about different axes do not commute!',
    mathematicalFormulation: {
      summary:
        'Radian measure relates arc length directly to angular sweep without extra degree-conversion constants.',
      equations: [
        {
          label: 'Radian Definition & Arc Length',
          latex: '\\theta = \\frac{s}{r}, \\qquad \\Delta\\theta = \\theta_f - \\theta_i = \\frac{\\Delta s}{r}',
          context: 'Dimensionless ratio (m/m); 1 revolution = 2π rad = 360°.',
        },
        {
          label: 'Infinitesimal Angular Displacement Vector',
          latex: 'd\\vec{r} = d\\vec{\\theta} \\times \\vec{r}',
          context: 'Direction of dθ follows the right-hand rule along the rotation axis.',
        },
      ],
    },
    visualExplanation: {
      description:
        'A spoke sweeping from reference angle $\\theta_1$ to $\\theta_2$ covers angular displacement $\\Delta\\theta$ while its tip travels arc length $s = r\\Delta\\theta$.',
      diagram: {
        kind: 'rot-angular-displacement',
        caption: 'Angular displacement Δθ and circular arc length s = rΔθ.',
      },
    },
    workedExample: {
      title: 'Bicycle Wheel Arc & Revolutions',
      problem:
        'A bicycle wheel of radius $r = 0.35\\text{ m}$ rotates through $2.5$ full revolutions counterclockwise. Find its angular displacement in radians and the rim arc length.',
      given: ['r = 0.35\\text{ m}', 'N = 2.5\\text{ rev}'],
      steps: [
        {
          explanation: 'Convert revolutions to radians using $1\\text{ rev} = 2\\pi\\text{ rad}$.',
          math: '\\Delta\\theta = 2.5(2\\pi) = 5\\pi \\approx 15.71\\text{ rad}',
        },
        {
          explanation: 'Compute rim arc length from $s = r\\Delta\\theta$.',
          math: 's = (0.35\\text{ m})(15.71\\text{ rad}) \\approx 5.50\\text{ m}',
        },
      ],
      answer: '$\\Delta\\theta = +15.7\\text{ rad}$ and $s = 5.50\\text{ m}$.',
    },
    simulationId: 'rotational-angular-kinematics',
    checkYourUnderstanding: {
      prompt: 'A turntable spins clockwise by $1.5$ revolutions. What is its signed angular displacement $\\Delta\\theta$?',
      options: ['+3π rad', '−3π rad', '+1.5 rad', '−540 rad'],
      correctIndex: 1,
      explanation: 'Clockwise rotation is negative, and $1.5\\text{ rev} = 1.5(2\\pi) = 3\\pi\\text{ rad}$, giving $-3\\pi\\text{ rad}$.',
    },
    keywords: ['9.1', 'angular displacement', 'radian', 'arc length', 'revolution'],
  },
  {
    id: 'angular-velocity',
    chapterId: 'rotational-motion',
    order: 2,
    sectionNumber: '9.2',
    title: 'Angular velocity',
    shortDescription:
      'Quantify rate and axial direction of spin via $\\omega = d\\theta/dt$, period $T = 2\\pi/\\omega$, and the right-hand rule.',
    conceptIntro:
      'Angular velocity measures how rapidly angular position $\\theta(t)$ changes with time. Because every point on a rigid rotor turns through the same angle in a given time, a single angular velocity $\\omega$ describes the spin rate of the entire body.',
    physicalInterpretation:
      'Curl the fingers of your right hand in the direction of rotation: your extended thumb points along the axial vector $\\vec{\\omega}$. For steady rotation at frequency $f$ (revolutions per second) or period $T = 1/f$, $\\omega = 2\\pi f = 2\\pi/T$. Notice that Earth spins once every $24\\text{ h}$ everywhere, even though points near the equator have much higher linear speed than points near the poles.',
    mathematicalFormulation: {
      summary:
        'Average and instantaneous angular velocities mirror linear velocity $dx/dt$ in rotational coordinates.',
      equations: [
        {
          label: 'Average & Instantaneous Angular Velocity',
          latex: '\\omega_{\\text{avg}} = \\frac{\\Delta\\theta}{\\Delta t}, \\qquad \\omega(t) = \\frac{d\\theta}{dt}',
          context: 'Measured in rad/s; 1 rpm = 2π/60 rad/s ≈ 0.1047 rad/s.',
        },
        {
          label: 'Period & Frequency Relation',
          latex: '\\omega = 2\\pi f = \\frac{2\\pi}{T}',
          context: 'Links angular speed directly to revolutions per second f and cycle period T.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Right-hand fingers curl along the counterclockwise rotation while the right thumb defines the axial angular velocity vector $\\vec{\\omega}$.',
      diagram: {
        kind: 'rot-angular-velocity',
        caption: 'Right-hand rule orientation of angular velocity vector ω.',
      },
    },
    workedExample: {
      title: 'Converting RPM to Rad/s and Period',
      problem:
        'A hard-drive platter spins at $7200\\text{ rpm}$. Find its angular speed $\\omega$ in rad/s and the period $T$ of one rotation.',
      given: ['N = 7200\\text{ rev/min}'],
      steps: [
        {
          explanation: 'Convert revolutions per minute into radians per second.',
          math: '\\omega = 7200 \\times \\frac{2\\pi\\text{ rad}}{60\\text{ s}} = 240\\pi \\approx 754\\text{ rad/s}',
        },
        {
          explanation: 'Calculate period $T = 2\\pi/\\omega$ (or $1/f$ with $f = 120\\text{ Hz}$).',
          math: 'T = \\frac{60\\text{ s}}{7200} = 8.33\\times 10^{-3}\\text{ s} = 8.33\\text{ ms}',
        },
      ],
      answer: '$\\omega = 754\\text{ rad/s}$ and $T = 8.33\\text{ ms}$.',
    },
    simulationId: 'rotational-angular-kinematics',
    checkYourUnderstanding: {
      prompt: 'If a record player turns clockwise when viewed from above, which way does its angular velocity vector $\\vec{\\omega}$ point?',
      options: ['Upward toward the ceiling', 'Downward into the turntable', 'Radially outward', 'Tangentially along the rim'],
      correctIndex: 1,
      explanation: 'Curling your right-hand fingers clockwise from above makes your thumb point straight downward along the axis.',
    },
    keywords: ['9.2', 'angular velocity', 'omega', 'rpm', 'right-hand rule', 'period'],
  },
  {
    id: 'angular-acceleration',
    chapterId: 'rotational-motion',
    order: 3,
    sectionNumber: '9.3',
    title: 'Angular acceleration',
    shortDescription:
      'Analyze changes in spin rate via $\\alpha = d\\omega/dt = d^2\\theta/dt^2$ and distinguish speeding up from slowing down.',
    conceptIntro:
      'Whenever a motor starts up, a brake grips a wheel, or a spinning top slows due to bearing friction, angular velocity $\\omega(t)$ changes over time. Angular acceleration $\\alpha$ is the time rate of change of angular velocity.',
    physicalInterpretation:
      'Just like linear acceleration $a$ and velocity $v$, negative $\\alpha$ does not automatically mean slowing down! Spin rate increases whenever $\\omega$ and $\\alpha$ have the SAME sign ($\\omega\\alpha > 0$)—whether both are positive CCW or both are negative CW. Rotation slows down only when $\\omega$ and $\\alpha$ have OPPOSITE signs ($\\omega\\alpha < 0$).',
    mathematicalFormulation: {
      summary:
        'Angular acceleration is the first time derivative of $\\omega(t)$ and second time derivative of $\\theta(t)$.',
      equations: [
        {
          label: 'Average & Instantaneous Angular Acceleration',
          latex: '\\alpha_{\\text{avg}} = \\frac{\\Delta\\omega}{\\Delta t}, \\qquad \\alpha(t) = \\frac{d\\omega}{dt} = \\frac{d^2\\theta}{dt^2}',
          context: 'SI unit is rad/s².',
        },
        {
          label: 'Spin Speed-Up Condition',
          latex: '\\frac{d|\\omega|}{dt} > 0 \\iff \\omega\\,\\alpha > 0',
          context: 'Parallel ω and α vectors speed spin up; antiparallel vectors brake rotation.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Comparing parallel ($\\omega\\alpha > 0$) vs. antiparallel ($\\omega\\alpha < 0$) angular velocity and angular acceleration directions.',
      diagram: {
        kind: 'rot-angular-acceleration',
        caption: 'Parallel ω and α speed rotation up; opposite signs slow it down.',
      },
    },
    workedExample: {
      title: 'Polynomial Angular Motion',
      problem:
        'A flywheel angle obeys $\\theta(t) = 2.0t^3 - 6.0t^2 + 4.0$ (rad). Find $\\omega(t)$, $\\alpha(t)$, and whether the wheel is speeding up or slowing down at $t = 1.0\\text{ s}$.',
      given: ['\\theta(t) = 2.0t^3 - 6.0t^2 + 4.0'],
      steps: [
        {
          explanation: 'Differentiate $\\theta(t)$ once to get $\\omega(t)$ and twice for $\\alpha(t)$.',
          math: '\\omega(t) = 6.0t^2 - 12.0t, \\qquad \\alpha(t) = 12.0t - 12.0',
        },
        {
          explanation: 'Evaluate both at $t = 1.0\\text{ s}$ and check their product.',
          math: '\\omega(1.0) = -6.0\\text{ rad/s}, \\quad \\alpha(1.0) = 0\\text{ rad/s}^2',
        },
      ],
      answer: 'At $t = 1.0\\text{ s}$, $\\omega = -6.0\\text{ rad/s}$ and $\\alpha = 0$ (instantaneous peak CW speed).',
    },
    simulationId: 'rotational-angular-kinematics',
    checkYourUnderstanding: {
      prompt: 'A fan blades spin clockwise ($\\omega = -15\\text{ rad/s}$) while experiencing $\\alpha = -4.0\\text{ rad/s}^2$. What happens to the fan speed?',
      options: ['It slows down', 'It speeds up clockwise', 'It instantly stops', 'It reverses immediately'],
      correctIndex: 1,
      explanation: 'Since $\\omega < 0$ and $\\alpha < 0$, $\\omega\\alpha > 0$: angular acceleration pushes in the same clockwise direction, speeding the fan up.',
    },
    keywords: ['9.3', 'angular acceleration', 'alpha', 'speeding up', 'braking'],
  },
  {
    id: 'rotational-equations-of-motion',
    chapterId: 'rotational-motion',
    order: 4,
    sectionNumber: '9.4',
    title: 'Rotational equations of motion',
    shortDescription:
      'Integrate general time-varying or angle-varying angular accelerations $\\alpha(t)$ and $\\alpha(\\theta)$ via $\\omega(t) = \\omega_0 + \\int \\alpha\\,dt$.',
    conceptIntro:
      'When electric motors ramp current, wind gusts vary, or air drag brakes a turbine, angular acceleration $\\alpha$ is not constant. Calculus provides the exact general equations of rotational motion valid for any integrable $\\alpha(t)$ or $\\alpha(\\theta)$.',
    physicalInterpretation:
      'Differentiation moves downward along the chain $\\theta(t) \\to \\omega(t) \\to \\alpha(t)$, while definite integration moves upward via signed areas under the $\\alpha$–$t$ and $\\omega$–$t$ curves. When acceleration depends on angle $\\alpha(\\theta)$, the chain rule $\\alpha = \\omega\\,d\\omega/d\\theta$ links velocity directly to angle without needing time $t$.',
    mathematicalFormulation: {
      summary:
        'General integral equations connect $\\alpha$, $\\omega$, $\\theta$, and $t$ even when acceleration varies continuously.',
      equations: [
        {
          label: 'General Time Integrals',
          latex: '\\begin{aligned} \\omega(t) &= \\omega_0 + \\int_{t_0}^{t} \\alpha(t\')\\,dt\' \\\\ \\theta(t) &= \\theta_0 + \\int_{t_0}^{t} \\omega(t\')\\,dt\' \\end{aligned}',
          context: 'Exact for any integrable time-dependent angular acceleration α(t).',
        },
        {
          label: 'Angle-Dependent Chain Rule',
          latex: '\\begin{aligned} \\omega\\,d\\omega &= \\alpha(\\theta)\\,d\\theta \\\\ \\tfrac{1}{2}(\\omega^2 - \\omega_0^2) &= \\int_{\\theta_0}^{\\theta} \\alpha(\\theta\')\\,d\\theta\' \\end{aligned}',
          context: 'Eliminates time when torque/acceleration depends on angular orientation θ.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Derivatives step from $\\theta(t)$ to $\\omega(t)$ to $\\alpha(t)$, while integrals recover $\\Delta\\omega$ and $\\Delta\\theta$ as areas under the curves.',
      diagram: {
        kind: 'rot-equations-of-motion',
        caption: 'Differential and integral calculus chain linking θ(t), ω(t), and α(t).',
      },
    },
    workedExample: {
      title: 'Linearly Ramping Angular Acceleration',
      problem:
        'A rotor starting from rest ($\\omega_0 = 0, \\theta_0 = 0$) undergoes $\\alpha(t) = 3.0t\\text{ rad/s}^2$. Find $\\omega$ and $\\theta$ at $t = 2.0\\text{ s}$.',
      given: ['\\alpha(t) = 3.0t', '\\omega_0 = 0', 't = 2.0\\text{ s}'],
      steps: [
        {
          explanation: 'Integrate $\\alpha(t)$ from $0$ to $t$ to obtain $\\omega(t)$.',
          math: '\\omega(t) = \\int_0^t 3.0t\'\\,dt\' = 1.5t^2 \\implies \\omega(2.0) = 6.0\\text{ rad/s}',
        },
        {
          explanation: 'Integrate $\\omega(t)$ to obtain $\\theta(t)$.',
          math: '\\theta(t) = \\int_0^t 1.5t\'^2\\,dt\' = 0.5t^3 \\implies \\theta(2.0) = 4.0\\text{ rad}',
        },
      ],
      answer: '$\\omega(2.0\\text{ s}) = 6.0\\text{ rad/s}$ and $\\theta(2.0\\text{ s}) = 4.0\\text{ rad}$.',
    },
    simulationId: 'rotational-angular-kinematics',
    checkYourUnderstanding: {
      prompt: 'What geometric quantity on an $\\alpha(t)$ vs. $t$ graph equals the change in angular velocity $\\omega_f - \\omega_i$?',
      options: ['The slope at tf', 'The y-intercept', 'The signed area under α(t) between ti and tf', 'The maximum height of α'],
      correctIndex: 2,
      explanation: 'Since $\\Delta\\omega = \\int_{t_i}^{t_f}\\alpha(t)\\,dt$, the net signed area under the $\\alpha$–$t$ curve gives $\\Delta\\omega$.',
    },
    keywords: ['9.4', 'rotational equations of motion', 'integral', 'variable angular acceleration'],
  },
  {
    id: 'constant-angular-acceleration',
    chapterId: 'rotational-motion',
    order: 5,
    sectionNumber: '9.5',
    title: 'Constant angular acceleration',
    shortDescription:
      'Apply the four rotational kinematic equations for constant $\\alpha$ by direct one-to-one analogy with constant linear acceleration.',
    conceptIntro:
      'When a constant torque acts on a rigid body about a fixed axis, angular acceleration $\\alpha$ stays constant. Integrating $\\alpha = \\text{const}$ yields the exact rotational counterparts of the four constant-acceleration linear kinematics equations.',
    physicalInterpretation:
      'Every linear equation maps identically under $x \\to \\theta$, $v \\to \\omega$, and $a \\to \\alpha$. Geometrically, $\\omega(t)$ is a straight line with slope $\\alpha$, and the trapezoidal area beneath it equals $\\Delta\\theta = \\tfrac{1}{2}(\\omega_0 + \\omega)t$.',
    mathematicalFormulation: {
      summary:
        'Select whichever of the four constant-$\\alpha$ equations omits the single variable you do not know or need.',
      equations: [
        {
          label: 'Velocity–Time & Position–Time',
          latex: '\\omega = \\omega_0 + \\alpha t, \\qquad \\theta = \\theta_0 + \\omega_0 t + \\tfrac{1}{2}\\alpha t^2',
          context: 'Direct integrals of constant α.',
        },
        {
          label: 'Time-Independent & Average-Speed Forms',
          latex: '\\omega^2 = \\omega_0^2 + 2\\alpha\\Delta\\theta, \\qquad \\Delta\\theta = \\tfrac{1}{2}(\\omega_0 + \\omega)t',
          context: 'Use ω² when elapsed time t is unknown; use average ω when α is unknown.',
        },
      ],
    },
    visualExplanation: {
      description:
        'A linear $\\omega(t)$ graph of slope $\\alpha$ encloses a trapezoidal area $\\Delta\\theta = \\omega_0 t + \\tfrac{1}{2}\\alpha t^2$ alongside the linear-to-angular symbol dictionary.',
      diagram: {
        kind: 'rot-constant-alpha',
        caption: 'Trapezoidal area Δθ under linear ω(t) and the x↔θ, v↔ω, a↔α analogy.',
      },
    },
    workedExample: {
      title: 'Spin-Down Braking Revolutions',
      problem:
        'A grindstone rotating at $\\omega_0 = 20\\text{ rad/s}$ decelerates uniformly at $\\alpha = -4.0\\text{ rad/s}^2$ until stopping. Find the stopping time and total angle turned.',
      given: ['\\omega_0 = 20\\text{ rad/s}', '\\omega = 0', '\\alpha = -4.0\\text{ rad/s}^2'],
      steps: [
        {
          explanation: 'Find stopping time from $\\omega = \\omega_0 + \\alpha t$.',
          math: '0 = 20 + (-4.0)t \\implies t = 5.0\\text{ s}',
        },
        {
          explanation: 'Compute angular displacement using $\\omega^2 = \\omega_0^2 + 2\\alpha\\Delta\\theta$.',
          math: '0 = 20^2 + 2(-4.0)\\Delta\\theta \\implies \\Delta\\theta = \\frac{400}{8.0} = 50\\text{ rad} \\;(\\approx 7.96\\text{ rev})',
        },
      ],
      answer: '$t = 5.0\\text{ s}$ and $\\Delta\\theta = 50\\text{ rad}$.',
    },
    simulationId: 'rotational-angular-kinematics',
    checkYourUnderstanding: {
      prompt: 'A centrifuge starting from rest accelerates uniformly at constant $\\alpha$ for time $T$. How many times larger is the total angle swept after time $2T$?',
      options: ['2 times larger', '3 times larger', '4 times larger', '8 times larger'],
      correctIndex: 2,
      explanation: 'With $\\omega_0 = 0$, $\\Delta\\theta = \\tfrac{1}{2}\\alpha t^2 \\propto t^2$, so doubling time quadruples the swept angle.',
    },
    keywords: ['9.5', 'constant angular acceleration', 'kinematic equations', 'spin-down'],
  },
  {
    id: 'linear-and-angular-quantities',
    chapterId: 'rotational-motion',
    order: 6,
    sectionNumber: '9.6',
    title: 'Linear and angular quantities',
    shortDescription:
      'Bridge linear particle kinematics and angular variables via $s = r\\theta$, $v_t = r\\omega$, $a_t = r\\alpha$, and $a_c = r\\omega^2$.',
    conceptIntro:
      'While all points on a rigid rotor share the same angular coordinates $(\\theta, \\omega, \\alpha)$, their actual speeds and accelerations in space grow proportionally with radial distance $r$ from the rotation axis.',
    physicalInterpretation:
      'Tangential velocity $\\vec{v}_t$ points along the rim and grows linearly as $r\\omega$. Acceleration splits into two orthogonal parts: tangential acceleration $a_t = r\\alpha$ (changing speed) and centripetal acceleration $a_c = r\\omega^2 = v^2/r$ pointing strictly toward the axis (curving direction). Even at constant $\\omega$ ($\\alpha = 0$), $a_c \\neq 0$!',
    mathematicalFormulation: {
      summary:
        'Differentiating $s = r\\theta$ with fixed radius $r$ gives the tangential speed and acceleration; circular geometry supplies the inward radial component.',
      equations: [
        {
          label: 'Tangential Speed & Acceleration',
          latex: 'v_t = r\\omega, \\qquad a_t = r\\alpha, \\qquad \\vec{v} = \\vec{\\omega}\\times\\vec{r}',
          context: 'Only valid when θ, ω, α are expressed in radians.',
        },
        {
          label: 'Centripetal & Total Acceleration',
          latex: '\\begin{aligned} a_c &= \\frac{v_t^2}{r} = r\\omega^2 \\\\ a_{\\text{total}} &= \\sqrt{a_t^2 + a_c^2} = r\\sqrt{\\alpha^2 + \\omega^4} \\end{aligned}',
          context: 'Total acceleration vector tilts inward from the tangent.',
        },
      ],
    },
    visualExplanation: {
      description:
        'A point at radius $r$ exhibits tangential velocity $v = r\\omega$, tangential acceleration $a_t = r\\alpha$, and inward centripetal acceleration $a_c = r\\omega^2$.',
      diagram: {
        kind: 'rot-linear-angular',
        caption: 'Orthogonal tangential (rα) and centripetal (rω²) components of total acceleration.',
      },
    },
    workedExample: {
      title: 'Total Acceleration of a Rim Sensor',
      problem:
        'A sensor at $r = 0.50\\text{ m}$ on a wheel spinning at $\\omega = 4.0\\text{ rad/s}$ accelerates angularly at $\\alpha = 6.0\\text{ rad/s}^2$. Find $v_t$, $a_t$, $a_c$, and $a_{\\text{total}}$.',
      given: ['r = 0.50\\text{ m}', '\\omega = 4.0\\text{ rad/s}', '\\alpha = 6.0\\text{ rad/s}^2'],
      steps: [
        {
          explanation: 'Compute tangential speed and tangential acceleration.',
          math: 'v_t = (0.50)(4.0) = 2.0\\text{ m/s}, \\qquad a_t = (0.50)(6.0) = 3.0\\text{ m/s}^2',
        },
        {
          explanation: 'Compute centripetal acceleration and total magnitude.',
          math: 'a_c = (0.50)(4.0)^2 = 8.0\\text{ m/s}^2, \\qquad a_{\\text{total}} = \\sqrt{3.0^2 + 8.0^2} = \\sqrt{73} \\approx 8.54\\text{ m/s}^2',
        },
      ],
      answer: '$v_t = 2.0\\text{ m/s}$, $a_t = 3.0\\text{ m/s}^2$, $a_c = 8.0\\text{ m/s}^2$, $a_{\\text{total}} = 8.54\\text{ m/s}^2$.',
    },
    simulationId: 'rotational-linear-coupling',
    checkYourUnderstanding: {
      prompt: 'A particle moves around a circle at constant speed ($\\omega = \\text{const} \\neq 0$). What are $a_t$ and $a_c$?',
      options: ['at ≠ 0, ac = 0', 'at = 0, ac ≠ 0', 'Both are zero', 'Both are equal and nonzero'],
      correctIndex: 1,
      explanation: 'Constant speed gives $\\alpha = 0 \\implies a_t = r\\alpha = 0$, while turning velocity requires $a_c = r\\omega^2 \\neq 0$.',
    },
    keywords: ['9.6', 'linear and angular quantities', 'tangential acceleration', 'centripetal acceleration'],
  },
  {
    id: 'rotational-motion-fixed-axes',
    chapterId: 'rotational-motion',
    order: 7,
    sectionNumber: '9.7',
    title: 'Rotational motion about fixed axes',
    shortDescription:
      'Analyze rigid bodies rotating around stationary bearings and coupled fixed-axis gear or belt drives via matching rim speeds.',
    conceptIntro:
      'In pure fixed-axis rotation—such as turbines, ceiling fans, vinyl records, and gearboxes—the axis line stays stationary in space while all material particles revolve in parallel planes around that axis.',
    physicalInterpretation:
      'Because the body is rigid, points at radii $r_1$ and $r_2$ complete one revolution together, so $v_2/v_1 = r_2/r_1$. When two wheels or gears are coupled without slipping (via meshing teeth or a taut belt), their rims must share the exact same tangential speed $v_{\\text{rim}} = r_1\\omega_1 = r_2\\omega_2$, forcing the smaller gear to spin faster.',
    mathematicalFormulation: {
      summary:
        'Fixed-axis rigidity locks $\\omega$ across one shaft, while no-slip coupling locks tangential rim speed across separate shafts.',
      equations: [
        {
          label: 'Single Rigid Body Speed Ratio',
          latex: '\\frac{v_2}{v_1} = \\frac{r_2}{r_1}, \\qquad \\omega_1 = \\omega_2, \\; \\alpha_1 = \\alpha_2',
          context: 'Holds for any two particles embedded in the same rigid rotor.',
        },
        {
          label: 'Gear & Belt Drive Coupling',
          latex: 'r_1 |\\omega_1| = r_2 |\\omega_2|, \\qquad r_1 |\\alpha_1| = r_2 |\\alpha_2|',
          context: 'External meshing gears spin in opposite senses (ω₂ = −(r₁/r₂)ω₁); open belts spin in the same sense.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Two radii $r_1$ and $r_2$ on one disk share $\\omega$ while tangential speeds scale linearly, and meshing gears enforce $r_1\\omega_1 = r_2\\omega_2$.',
      diagram: {
        kind: 'rot-fixed-axis',
        caption: 'Rigid-body coherence on one axis and no-slip rim matching across gears.',
      },
    },
    workedExample: {
      title: 'Bicycle Chainring and Rear Sprocket',
      problem:
        'A cyclist pedals a front chainring of radius $r_1 = 0.12\\text{ m}$ at $\\omega_1 = 6.0\\text{ rad/s}$. If the chain drives a rear sprocket of radius $r_2 = 0.040\\text{ m}$, find $\\omega_2$ and the linear chain speed.',
      given: ['r_1 = 0.12\\text{ m}', '\\omega_1 = 6.0\\text{ rad/s}', 'r_2 = 0.040\\text{ m}'],
      steps: [
        {
          explanation: 'Find linear chain speed from the front chainring.',
          math: 'v_{\\text{chain}} = r_1\\omega_1 = (0.12)(6.0) = 0.72\\text{ m/s}',
        },
        {
          explanation: 'Match rim speed on the smaller rear sprocket.',
          math: '\\omega_2 = \\frac{r_1}{r_2}\\omega_1 = \\frac{0.12}{0.040}(6.0) = 18.0\\text{ rad/s}',
        },
      ],
      answer: '$v_{\\text{chain}} = 0.72\\text{ m/s}$ and $\\omega_2 = 18.0\\text{ rad/s}$ (same sense as front ring).',
    },
    simulationId: 'rotational-linear-coupling',
    checkYourUnderstanding: {
      prompt: 'A small pinion gear ($r_1 = 0.10\\text{ m}$) meshes externally with a large gear ($r_2 = 0.30\\text{ m}$). If the pinion spins at $+12\\text{ rad/s}$ CCW, how does the large gear spin?',
      options: ['+4.0 rad/s CCW', '−4.0 rad/s CW', '−36 rad/s CW', '+12 rad/s CCW'],
      correctIndex: 1,
      explanation: 'Meshing external gears reverse spin direction and scale speed inversely with radius: $\\omega_2 = -(0.10/0.30)(12) = -4.0\\text{ rad/s}$ CW.',
    },
    keywords: ['9.7', 'fixed axis', 'gear train', 'belt drive', 'rigid body'],
  },
  {
    id: 'rolling-motion',
    chapterId: 'rotational-motion',
    order: 8,
    sectionNumber: '9.8',
    title: 'Rolling motion',
    shortDescription:
      'Decompose general rolling wheel motion into uniform translation of the center of mass plus pure rotation about the axle.',
    conceptIntro:
      'Unlike a fixed wheel on a stationary stand, a rolling wheel translates through space while spinning around its moving axle. Chasles’ theorem shows that any rolling motion is simply the vector sum of pure translation at $\\vec{v}_{\\text{CM}}$ and pure rotation $\\vec{\\omega}\\times\\vec{r}\'$ around the center.',
    physicalInterpretation:
      'At the top of a rightward-rolling wheel, translational velocity ($+v_{\\text{CM}}$) and rotational rim velocity ($+\\omega R$) point the same way and add. At the bottom contact patch, translation ($+v_{\\text{CM}}$) and rotation ($-\\omega R$) oppose each other, giving contact velocity $v_{\\text{contact}} = v_{\\text{CM}} - \\omega R$.',
    mathematicalFormulation: {
      summary:
        'Superposing CM translation and CM rotation gives the exact lab-frame velocity of every point on the wheel.',
      equations: [
        {
          label: 'Velocity Superposition',
          latex: '\\vec{v}_P = \\vec{v}_{\\text{CM}} + \\vec{\\omega}\\times\\vec{r}\'_P',
          context: 'Valid for both pure rolling and slipping wheels.',
        },
        {
          label: 'Top & Bottom Contact Velocities (Rightward Roll)',
          latex: '\\begin{aligned} v_{\\text{top}} &= v_{\\text{CM}} + \\omega R \\\\ v_{\\text{bottom}} &= v_{\\text{CM}} - \\omega R \\end{aligned}',
          context: 'Here ω > 0 represents clockwise roll matching rightward travel.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Visual vector addition of uniform translation ($v_{\\text{CM}}$ everywhere) plus pure rotation ($\\pm\\omega R$ at top/bottom) yields combined rolling velocities.',
      diagram: {
        kind: 'rot-rolling-motion',
        caption: 'Rolling equals pure CM translation plus pure rotation about CM.',
      },
    },
    workedExample: {
      title: 'Rim Velocity Distribution on a Rolling Wheel',
      problem:
        'A wheel of radius $R = 0.30\\text{ m}$ moves forward at $v_{\\text{CM}} = 5.0\\text{ m/s}$ while spinning clockwise at $\\omega = 10\\text{ rad/s}$. Find $v_{\\text{top}}$ and $v_{\\text{bottom}}$.',
      given: ['R = 0.30\\text{ m}', 'v_{\\text{CM}} = 5.0\\text{ m/s}', '\\omega = 10\\text{ rad/s}'],
      steps: [
        {
          explanation: 'Compute rotational rim speed $\\omega R$.',
          math: '\\omega R = (10)(0.30) = 3.0\\text{ m/s}',
        },
        {
          explanation: 'Add at top and subtract at bottom.',
          math: 'v_{\\text{top}} = 5.0 + 3.0 = 8.0\\text{ m/s}, \\qquad v_{\\text{bottom}} = 5.0 - 3.0 = +2.0\\text{ m/s}',
        },
      ],
      answer: '$v_{\\text{top}} = 8.0\\text{ m/s}$ and $v_{\\text{bottom}} = +2.0\\text{ m/s}$ (forward skid).',
    },
    simulationId: 'rotational-rolling-motion',
    checkYourUnderstanding: {
      prompt: 'For any wheel moving forward with $v_{\\text{CM}} > 0$ and clockwise spin $\\omega > 0$, where on the rim is the instantaneous speed greatest?',
      options: ['At the axle', 'At the bottom contact point', 'At the top point', 'Speed is identical everywhere on the rim'],
      correctIndex: 2,
      explanation: 'At the top point, translational $\\vec{v}_{\\text{CM}}$ and rotational $\\vec{\\omega}\\times\\vec{r}\'$ align in the exact same direction ($v_{\\text{CM}} + \\omega R$).',
    },
    keywords: ['9.8', 'rolling motion', 'translation plus rotation', 'superposition'],
  },
  {
    id: 'rolling-without-slipping',
    chapterId: 'rotational-motion',
    order: 9,
    sectionNumber: '9.9',
    title: 'Rolling without slipping',
    shortDescription:
      'Enforce the no-slip constraint $v_{\\text{CM}} = \\omega R$ so the ground contact point is instantaneously at rest ($v_{\\text{bottom}} = 0$) and the top moves at $2v_{\\text{CM}}$.',
    conceptIntro:
      'In smooth pure rolling—like a car tire gripping dry asphalt or a billiard ball rolling smoothly across felt—there is zero relative sliding at the contact patch. Every meter the wheel advances corresponds to exactly one meter of unrolled rim arc.',
    physicalInterpretation:
      'Because $v_{\\text{bottom}} = v_{\\text{CM}} - \\omega R = 0$, the contact point acts as an instantaneous pivot! Static friction (never kinetic friction!) acts at that motionless contact point if needed, doing zero work. Looking from the road, the top of a $60\\text{ mph}$ car tire moves forward at $120\\text{ mph}$, the front/back edges move at $\\sqrt{2}(60)\\text{ mph}$ at $45^\\circ$, and a rim point traces a classic cycloid curve.',
    mathematicalFormulation: {
      summary:
        'Differentiating the arc-displacement lock $x_{\\text{CM}} = R\\theta$ produces the velocity and acceleration no-slip constraints.',
      equations: [
        {
          label: 'No-Slip Kinematic Constraints',
          latex: 'x_{\\text{CM}} = R\\theta, \\qquad v_{\\text{CM}} = \\omega R, \\qquad a_{\\text{CM}} = \\alpha R',
          context: 'Must hold at every instant during pure rolling.',
        },
        {
          label: 'Instantaneous Rim Speeds',
          latex: '\\begin{aligned} v_{\\text{bottom}} &= 0, \\qquad v_{\\text{axle}} = v_{\\text{CM}} \\\\ v_{\\text{front}} &= \\sqrt{2}\\,v_{\\text{CM}}, \\qquad v_{\\text{top}} = 2v_{\\text{CM}} \\end{aligned}',
          context: 'Each point rotates instantaneously about the motionless ground contact point.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Velocity arrows around a pure-rolling wheel grow linearly with vertical height above the motionless ground pivot: $0$ at bottom, $v_{\\text{CM}}$ at axle, $\\sqrt{2}v_{\\text{CM}}$ at front, and $2v_{\\text{CM}}$ at top.',
      diagram: {
        kind: 'rot-rolling-no-slip',
        caption: 'Pure rolling velocity profile with motionless contact point P.',
      },
    },
    workedExample: {
      title: 'Tire Spin Rate & Top Speed on a Highway',
      problem:
        'A car travels at $v_{\\text{CM}} = 24\\text{ m/s}$ without slipping on tires of radius $R = 0.30\\text{ m}$. Find the tire’s angular speed $\\omega$ and the speed of the top of the tire relative to the road.',
      given: ['v_{\\text{CM}} = 24\\text{ m/s}', 'R = 0.30\\text{ m}'],
      steps: [
        {
          explanation: 'Use the no-slip relation $\\omega = v_{\\text{CM}} / R$.',
          math: '\\omega = \\frac{24}{0.30} = 80\\text{ rad/s}',
        },
        {
          explanation: 'Evaluate the top speed $v_{\\text{top}} = 2v_{\\text{CM}}$.',
          math: 'v_{\\text{top}} = 2(24) = 48\\text{ m/s}',
        },
      ],
      answer: '$\\omega = 80\\text{ rad/s}$ and $v_{\\text{top}} = 48\\text{ m/s}$ ($v_{\\text{bottom}} = 0$).',
    },
    simulationId: 'rotational-rolling-motion',
    checkYourUnderstanding: {
      prompt: 'When a bicycle accelerates smoothly forward without skidding, what type of friction pushes at the tire-road contact patch?',
      options: ['Kinetic friction doing negative work', 'Static friction acting on an instantaneously stationary contact point', 'Rolling air drag', 'Zero force of any kind'],
      correctIndex: 1,
      explanation: 'With zero slip ($v_{\\text{contact}} = 0$), the contact patch is instantaneously at rest relative to the pavement, so static friction applies.',
    },
    keywords: ['9.9', 'rolling without slipping', 'no-slip constraint', 'instantaneous center', 'cycloid'],
  },
  {
    id: 'rolling-with-slipping',
    chapterId: 'rotational-motion',
    order: 10,
    sectionNumber: '9.10',
    title: 'Rolling with slipping',
    shortDescription:
      'Track skidding ($v_{\\text{CM}} > \\omega R$) and spinning out ($v_{\\text{CM}} < \\omega R$) as kinetic friction drives the wheel toward pure rolling.',
    conceptIntro:
      'Throw a bowling ball down a lane with no initial spin, or hit the gas hard so a car tire spins in place: at first $v_{\\text{CM}} \\neq \\omega R$. Relative sliding at the ground activates kinetic friction $f_k = \\mu_k N$, which simultaneously alters both $v_{\\text{CM}}$ and $\\omega$ until sliding stops.',
    physicalInterpretation:
      'In a forward skid ($v_{\\text{CM}} > \\omega R$), the bottom rubs forward, so kinetic friction pushes backward ($a_{\\text{CM}} = -\\mu_k g$) while exerting a torque that spins $\\omega$ upward. In a spinout ($\\omega R > v_{\\text{CM}}$), the tire kicks backward on the road, so friction pushes the car forward ($a_{\\text{CM}} = +\\mu_k g$) while slowing excessive spin $\\omega$ down. Once $v_{\\text{CM}}(t^*) = \\omega(t^*)R$, slipping vanishes!',
    mathematicalFormulation: {
      summary:
        'Coupled linear deceleration/acceleration and angular torque drive slip velocity $v_{\\text{slip}} = v_{\\text{CM}} - \\omega R$ linearly to zero at time $t^*$.',
      equations: [
        {
          label: 'Forward Skid ($v_0 > \\omega_0 R$) on a Cylinder ($I = \\tfrac{1}{2}MR^2$)',
          latex: 'v_{\\text{CM}}(t) = v_0 - \\mu_k g t, \\qquad \\omega(t) = \\omega_0 + \\frac{2\\mu_k g}{R}t',
          context: 'Kinetic friction slows CM speed while spinning the cylinder clockwise.',
        },
        {
          label: 'Transition Time & Final Pure-Rolling Speed ($\\omega_0 = 0$)',
          latex: 't^* = \\frac{v_0}{3\\mu_k g}, \\qquad v^* = \\tfrac{2}{3}v_0',
          context: 'For a solid sphere (I = 2/5 MR²), t* = 2v₀/(7μkg) and v* = (5/7)v₀.',
        },
      ],
    },
    visualExplanation: {
      description:
        'For a skidding cylinder, $v_{\\text{CM}}(t)$ falls linearly while $\\omega(t)R$ climbs linearly until both meet at $t^*$ where pure rolling begins.',
      diagram: {
        kind: 'rot-rolling-with-slip',
        caption: 'Linear convergence of vcm(t) and ω(t)R during slipping until t*.',
      },
    },
    workedExample: {
      title: 'Uniform Cylinder Released with Forward Skid',
      problem:
        'A uniform solid cylinder ($I = \\tfrac{1}{2}MR^2$) is slid along a floor ($\\mu_k = 0.20, g = 10\\text{ m/s}^2$) at $v_0 = 9.0\\text{ m/s}$ with zero initial spin ($\\omega_0 = 0$). When does pure rolling begin and at what speed?',
      given: ['v_0 = 9.0\\text{ m/s}', '\\omega_0 = 0', '\\mu_k = 0.20', 'g = 10\\text{ m/s}^2'],
      steps: [
        {
          explanation: 'Apply $t^* = v_0 / (3\\mu_k g)$ for a uniform cylinder ($c = 1/2$).',
          math: 't^* = \\frac{9.0}{3(0.20)(10)} = \\frac{9.0}{6.0} = 1.50\\text{ s}',
        },
        {
          explanation: 'Compute pure-rolling speed $v^* = v_0 - \\mu_k g t^* = \\tfrac{2}{3}v_0$.',
          math: 'v^* = 9.0 - (0.20)(10)(1.50) = 6.0\\text{ m/s}',
        },
      ],
      answer: 'Pure rolling begins at $t^* = 1.50\\text{ s}$ with speed $v^* = 6.0\\text{ m/s}$.',
    },
    simulationId: 'rotational-rolling-motion',
    checkYourUnderstanding: {
      prompt: 'When a car tire spins rapidly in place on wet pavement ($\\omega R > v_{\\text{CM}}$), which direction does kinetic friction from the road push on the tire?',
      options: ['Backward, opposite the car’s motion', 'Forward, accelerating the car ahead', 'Straight upward', 'Zero friction acts during spinout'],
      correctIndex: 1,
      explanation: 'Because the bottom tread moves backward relative to the road ($v_{\\text{bottom}} = v_{\\text{CM}} - \\omega R < 0$), kinetic friction opposes that slip by pushing the car forward.',
    },
    keywords: ['9.10', 'rolling with slipping', 'skidding', 'kinetic friction', 'bowling ball'],
  },
  {
    id: 'relative-rotational-motion',
    chapterId: 'rotational-motion',
    order: 11,
    sectionNumber: '9.11',
    title: 'Relative rotational motion',
    shortDescription:
      'Compare angular motions between rotating observers using $\\omega_{B/A} = \\omega_B - \\omega_A$, synodic alignment periods, and rotating-frame velocities.',
    conceptIntro:
      'Just as relative linear velocity subtracts observer velocity ($\\vec{v}_{B/A} = \\vec{v}_B - \\vec{v}_A$), relative rotational motion compares the spin of one body as viewed from a second rotating turntable, gear carrier, or planet.',
    physicalInterpretation:
      'On an analog clock, the minute hand laps the hour hand every synodic period $T_{\\text{syn}} = 2\\pi/|\\omega_m - \\omega_h| \\approx 65.45\\text{ min}$, even though neither hand has a 65-minute period individually! Similarly, an object moving at velocity $\\vec{v}_{\\text{rel}}$ inside a turntable spinning at $\\vec{\\omega}_A$ has total lab velocity $\\vec{v}_{\\text{lab}} = \\vec{v}_{\\text{rel}} + \\vec{\\omega}_A \\times \\vec{r}$.',
    mathematicalFormulation: {
      summary:
        'Relative angular velocity subtracts frame spin, determining overtake times and lab-frame velocities on rotating platforms.',
      equations: [
        {
          label: 'Relative Angular Velocity & Synodic Period',
          latex: '\\omega_{B/A} = \\omega_B - \\omega_A, \\qquad T_{\\text{syn}} = \\frac{2\\pi}{|\\omega_B - \\omega_A|}',
          context: 'Opposite spin directions (ωB > 0, ωA < 0) add in magnitude for faster laps.',
        },
        {
          label: 'Velocity Transformation to a Rotating Frame',
          latex: '\\vec{v}_{\\text{lab}} = \\vec{v}_{\\text{rot}} + \\vec{\\omega}_{\\text{frame}}\\times\\vec{r}',
          context: 'Transforms motion measured on a carousel or planet into an inertial lab frame.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Two concentric arms spinning at $\\omega_A$ and $\\omega_B$ open relative angle $\\Delta\\theta_{\\text{rel}} = (\\omega_B - \\omega_A)t$ and realign every synodic period $T_{\\text{syn}}$.',
      diagram: {
        kind: 'rot-relative-rotation',
        caption: 'Relative angular velocity ωB/A = ωB − ωA and synodic alignment period.',
      },
    },
    workedExample: {
      title: 'Counter-Rotating Turntable Rendezvous',
      problem:
        'Arm A rotates at $\\omega_A = -1.0\\text{ rad/s}$ (clockwise) while arm B rotates at $\\omega_B = +3.0\\text{ rad/s}$ (counterclockwise). Find $\\omega_{B/A}$ and the time between successive alignments.',
      given: ['\\omega_A = -1.0\\text{ rad/s}', '\\omega_B = +3.0\\text{ rad/s}'],
      steps: [
        {
          explanation: 'Subtract observer A’s angular velocity from B’s.',
          math: '\\omega_{B/A} = 3.0 - (-1.0) = +4.0\\text{ rad/s}',
        },
        {
          explanation: 'Compute synodic alignment period $T_{\\text{syn}} = 2\\pi / |\\omega_{B/A}|$.',
          math: 'T_{\\text{syn}} = \\frac{2\\pi}{4.0} = \\frac{\\pi}{2} \\approx 1.57\\text{ s}',
        },
      ],
      answer: '$\\omega_{B/A} = +4.0\\text{ rad/s}$ and alignment recurs every $1.57\\text{ s}$.',
    },
    simulationId: 'rotational-relative-motion',
    checkYourUnderstanding: {
      prompt: 'A carousel spins counterclockwise at $0.8\\text{ rad/s}$ while a child walks clockwise along its rim at $0.8\\text{ rad/s}$ relative to the carousel. What is the child’s angular velocity relative to the ground?',
      options: ['+1.6 rad/s CCW', '0 rad/s (stationary over one ground spot)', '−1.6 rad/s CW', '+0.8 rad/s CCW'],
      correctIndex: 1,
      explanation: '$\\omega_{\\text{ground}} = \\omega_{\\text{carousel}} + \\omega_{\\text{child/carousel}} = +0.8 + (-0.8) = 0\\text{ rad/s}$.',
    },
    keywords: ['9.11', 'relative rotational motion', 'synodic period', 'rotating frame', 'relative angular velocity'],
  },
];
