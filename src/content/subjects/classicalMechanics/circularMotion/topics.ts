import type { TopicItem } from '../../../../types/physics';

export const CIRCULAR_MOTION_TOPICS: TopicItem[] = [
  {
    id: 'central-motion-intro',
    chapterId: 'circular-motion',
    order: 1,
    sectionNumber: '4.1',
    title: 'Central Motion, Orbit Types & Rutherford Scattering',
    shortDescription:
      'Explore central forces directed toward or away from a fixed center, conic orbit families, Rutherford alpha scattering, and radial dynamics F_r = m a_r.',
    conceptIntro:
      'Circular motion is the simplest special case of central motion—motion under an interaction directed strictly along the radial line connecting a moving body to a fixed origin. Planetary orbits, electrons bound to nuclei, charged particles deflected in Rutherford’s gold-foil experiment, and stones whirled on a string all belong to this family.',
    physicalInterpretation:
      'When the net force on a particle always points purely along the radial axis ($\\vec{F} = F_r\\hat{r}$), there is zero tangential force ($F_\\theta = 0$). Depending on whether the interaction is attractive or repulsive and how total mechanical energy compares to zero, the trajectory becomes a closed circle ($e = 0$) or ellipse ($0 < e < 1$), a marginal parabola ($e = 1$), or an open hyperbolic scattering path ($e > 1$) such as alpha particles recoiling from a heavy atomic nucleus in Rutherford scattering.',
    mathematicalFormulation: {
      summary:
        'In polar coordinates centered at the force origin, Newton’s second law along the radial direction connects the central force $F_r$ directly to the radial acceleration $a_r$.',
      equations: [
        {
          label: 'Radial Equation of Motion',
          latex: 'F_r = m a_r',
          context: 'Relates an attractive ($F_r < 0$) or repulsive ($F_r > 0$) central force to radial acceleration.',
        },
        {
          label: 'Conic Orbit Equation',
          latex: 'r(\\theta) = \\frac{p}{1 + e\\cos\\theta}',
          context: 'Classifies central orbits by eccentricity $e$: circle ($0$), ellipse ($<1$), parabola ($1$), hyperbola ($>1$).',
        },
        {
          label: 'Rutherford Scattering Angle',
          latex: '\\tan\\left(\\frac{\\Theta}{2}\\right) = \\frac{k q_1 q_2}{2 E_k b}',
          context: 'Repulsive $1/r^2$ Coulomb central force deflects particles of impact parameter $b$ along a hyperbola.',
        },
      ],
    },
    visualExplanation: {
      description:
        'A single central origin governs bounded closed orbits (circular and elliptical) under attraction as well as open hyperbolic Rutherford trajectories under $1/r^2$ repulsion.',
      diagram: {
        kind: 'central-orbits-scattering',
        caption: 'Circular/elliptical central orbits vs. hyperbolic Rutherford scattering around a fixed force center.',
      },
    },
    workedExample: {
      title: 'Radial Force on an Orbiting Mass & Orbit Classification',
      problem:
        'A $0.40\\text{ kg}$ puck glides on a frictionless table in a circle of radius $R = 0.80\\text{ m}$ with radial acceleration $a_r = -12.5\\text{ m/s}^2$. Find the central radial force $F_r$ exerted by the string, and classify an orbit with eccentricity $e = 1.6$.',
      given: ['m = 0.40\\text{ kg}', 'a_r = -12.5\\text{ m/s}^2', 'e = 1.6'],
      steps: [
        {
          explanation: 'Apply Newton’s second law along the radial axis ($F_r = m a_r$).',
          math: 'F_r = (0.40\\text{ kg})(-12.5\\text{ m/s}^2) = -5.0\\text{ N}',
        },
        {
          explanation: 'Interpret the negative sign and classify the eccentricity $e = 1.6 > 1$.',
          math: 'F_r < 0 \\implies \\text{inward pull}; \\quad e = 1.6 > 1 \\implies \\text{Hyperbolic scattering orbit}',
        },
      ],
      answer: '$F_r = -5.0\\text{ N}$ (inward along $-\\hat{r}$); $e = 1.6$ is an open hyperbolic scattering orbit.',
    },
    simulationId: 'circular-central-coriolis',
    checkYourUnderstanding: {
      prompt: 'In Rutherford scattering of positively charged alpha particles off a gold nucleus, which conic trajectory describes the deflection?',
      options: [
        'A closed circle ($e = 0$)',
        'A bound ellipse ($0 < e < 1$)',
        'An open hyperbola ($e > 1$) under repulsive $F_r > 0$',
        'A straight line unaffected by distance',
      ],
      correctIndex: 2,
      explanation: 'A repulsive central Coulomb force ($F_r > 0$) has positive energy and deflects incoming particles along an open hyperbola ($e > 1$).',
    },
    keywords: ['4.1', 'central motion', 'orbit types', 'rutherford scattering', 'F_r = m a_r', 'hyperbolic', 'eccentricity'],
  },
  {
    id: 'polar-velocity-angular',
    chapterId: 'circular-motion',
    order: 2,
    sectionNumber: '4.2',
    title: 'Velocity, Polar Unit Vectors & Angular Velocity',
    shortDescription:
      'Introduce the rotating polar basis (r̂, θ̂), differentiate d r̂/dt and d θ̂/dt, and derive circular velocity v = r θ̇ θ̂ = R ω θ̂.',
    conceptIntro:
      'Unlike fixed Cartesian axes $\\hat{i}$ and $\\hat{j}$, polar unit vectors $\\hat{r}(\\theta)$ and $\\hat{\\theta}(\\theta)$ rotate right alongside the particle. Because $\\hat{r}$ always points radially outward and $\\hat{\\theta}$ points counterclockwise tangent to the circle, their time derivatives are nonzero whenever $\\dot{\\theta} \\neq 0$.',
    physicalInterpretation:
      'As a particle sweeps through angle $\\theta(t)$ on a circle of constant radius $R$, its position is $\\vec{r}(t) = R\\hat{r}(t)$. The particle’s distance from the center never changes, so all of its velocity arises purely from the rotation of $\\hat{r}(t)$ toward $\\hat{\\theta}(t)$ at angular speed $\\omega = d\\theta/dt = \\dot{\\theta}$.',
    mathematicalFormulation: {
      summary:
        'Differentiating the Cartesian expressions for $\\hat{r}$ and $\\hat{\\theta}$ yields two foundational identities that power all of rotational and polar kinematics.',
      equations: [
        {
          label: 'Polar Unit Vectors',
          latex: '\\hat{r} = \\cos\\theta\\,\\hat{i} + \\sin\\theta\\,\\hat{j}, \\quad \\hat{\\theta} = -\\sin\\theta\\,\\hat{i} + \\cos\\theta\\,\\hat{j}',
          context: 'Orthogonal unit basis rotated by polar angle $\\theta$.',
        },
        {
          label: 'Time Derivatives of Unit Vectors',
          latex: '\\frac{d\\hat{r}}{dt} = \\dot{\\theta}\\hat{\\theta}, \\quad \\frac{d\\hat{\\theta}}{dt} = -\\dot{\\theta}\\hat{r}',
          context: 'Each unit vector’s rate of change is perpendicular to itself and proportional to $\\omega = \\dot{\\theta}$.',
        },
        {
          label: 'Circular Velocity Vector',
          latex: '\\vec{v} = \\frac{d(r\\hat{r})}{dt} = r\\dot{\\theta}\\hat{\\theta} = R\\omega\\hat{\\theta} \\quad (r = R\\text{ constant})',
          context: 'Velocity points purely tangent to the circle with signed tangential component $v_\\theta = R\\omega$.',
        },
      ],
    },
    visualExplanation: {
      description:
        'At any angle $\\theta$, $\\hat{r}$ points radially outward and $\\hat{\\theta}$ points $90^\\circ$ counterclockwise. Nudging $\\theta$ forward rotates $\\hat{r}$ directly along $+\\hat{\\theta}$ and swings $\\hat{\\theta}$ inward along $-\\hat{r}$.',
      diagram: {
        kind: 'polar-unit-vectors',
        caption: 'Polar unit vectors r̂ and θ̂ attached to the moving particle and their infinitesimal rotation rates.',
      },
    },
    workedExample: {
      title: 'Computing Polar Unit Vectors and Velocity at θ = 60°',
      problem:
        'A bead slides around a circular wire of radius $R = 0.50\\text{ m}$ at constant angular velocity $\\omega = \\dot{\\theta} = 4.0\\text{ rad/s}$. Find $\\hat{r}$, $\\hat{\\theta}$, $d\\hat{r}/dt$, and $\\vec{v}$ at $\\theta = 60^\\circ$.',
      given: ['R = 0.50\\text{ m}', '\\omega = 4.0\\text{ rad/s}', '\\theta = 60^\\circ'],
      steps: [
        {
          explanation: 'Evaluate $\\hat{r}$ and $\\hat{\\theta}$ at $\\theta = 60^\\circ$ ($\\cos 60^\\circ = 0.500$, $\\sin 60^\\circ = 0.866$).',
          math: '\\hat{r} = 0.500\\hat{i} + 0.866\\hat{j}, \\quad \\hat{\\theta} = -0.866\\hat{i} + 0.500\\hat{j}',
        },
        {
          explanation: 'Use $d\\hat{r}/dt = \\dot{\\theta}\\hat{\\theta}$ and $\\vec{v} = R\\omega\\hat{\\theta}$.',
          math: '\\frac{d\\hat{r}}{dt} = 4.0\\hat{\\theta}\\text{ s}^{-1}, \\quad \\vec{v} = (0.50)(4.0)\\hat{\\theta} = (-1.73\\hat{i} + 1.00\\hat{j})\\text{ m/s}',
        },
      ],
      answer: '$\\vec{v} = 2.0\\hat{\\theta} = (-1.73\\hat{i} + 1.00\\hat{j})\\text{ m/s}$, perpendicular to $\\hat{r}$.',
    },
    simulationId: 'circular-polar-vectors',
    checkYourUnderstanding: {
      prompt: 'What is the time derivative $d\\hat{\\theta}/dt$ of the tangential polar unit vector?',
      options: [
        '$\\dot{\\theta}\\hat{\\theta}$',
        '$-\\dot{\\theta}\\hat{r}$',
        '$\\dot{\\theta}\\hat{r}$',
        '$0$, because $\\hat{\\theta}$ has unit length',
      ],
      correctIndex: 1,
      explanation: 'Rotating $\\hat{\\theta}$ counterclockwise swings its tip inward toward the origin, giving $d\\hat{\\theta}/dt = -\\dot{\\theta}\\hat{r}$.',
    },
    keywords: ['4.2', 'polar unit vectors', 'dr/dt', 'dtheta/dt', 'angular velocity', 'omega', 'r theta dot'],
  },
  {
    id: 'geometric-velocity-derivation',
    chapterId: 'circular-motion',
    order: 3,
    sectionNumber: '4.2.1',
    title: 'Geometric Derivation of Velocity: Chord & Tangent Limit',
    shortDescription:
      'Derive v = R ω geometrically from the isosceles displacement chord Δr, the small-angle approximation sin(Δθ/2) ≈ Δθ/2, and the tangent limit.',
    conceptIntro:
      'Even without differentiating unit vectors algebraically, circular velocity emerges directly from pure geometry. Over a small time interval $\\Delta t$, a particle on a circle of radius $R$ advances by angle $\\Delta\\theta$, tracing a straight chord $\\Delta\\vec{r} = \\vec{r}(t+\\Delta t) - \\vec{r}(t)$ across an isosceles triangle.',
    physicalInterpretation:
      'In the isosceles triangle formed by $\\vec{r}(t)$, $\\vec{r}(t+\\Delta t)$, and chord $\\Delta\\vec{r}$, the base angle is $90^\\circ - \\Delta\\theta/2$ and the chord length is $2R\\sin(\\Delta\\theta/2)$. As $\\Delta t \\to 0$, $\\Delta\\theta \\to 0$: the base angle approaches $90^\\circ$ (making $\\Delta\\vec{r}$ strictly tangent to the circle), and $\\sin(\\Delta\\theta/2) \\approx \\Delta\\theta/2$ turns $|\\Delta\\vec{r}|/\\Delta t$ into $R\\omega$.',
    mathematicalFormulation: {
      summary:
        'Taking the limit of the chord average velocity as $\\Delta t \\to 0$ yields both the magnitude $R\\omega$ and the tangential direction $\\hat{\\theta}$.',
      equations: [
        {
          label: 'Exact Chord Length',
          latex: '|\\Delta\\vec{r}| = 2R\\sin\\left(\\frac{\\Delta\\theta}{2}\\right)',
          context: 'Obtained by bisecting the isosceles triangle with sides $R, R$ and apex angle $\\Delta\\theta$.',
        },
        {
          label: 'Small-Angle Approximation',
          latex: '\\sin\\left(\\frac{\\Delta\\theta}{2}\\right) \\approx \\frac{\\Delta\\theta}{2} \\quad (|\\Delta\\theta| \\ll 1\\text{ rad})',
          context: 'Replaces the chord length with the arc length $R\\Delta\\theta$ for infinitesimal angles.',
        },
        {
          label: 'Tangent Speed Limit',
          latex: 'v = \\lim_{\\Delta t \\to 0} \\frac{|\\Delta\\vec{r}|}{\\Delta t} = \\lim_{\\Delta t \\to 0} R\\frac{\\Delta\\theta}{\\Delta t}\\frac{\\sin(\\Delta\\theta/2)}{\\Delta\\theta/2} = R\\frac{d\\theta}{dt} = R\\omega',
          context: 'Speed equals radius times angular speed, directed along the tangent $\\hat{\\theta}$.',
        },
      ],
    },
    visualExplanation: {
      description:
        'As $\\Delta\\theta$ shrinks, the secant chord $\\Delta\\vec{r}$ aligns perpendicularly to $\\vec{r}$ (along the tangent $\\hat{\\theta}$) and its length approaches the circular arc $R\\Delta\\theta$.',
      diagram: {
        kind: 'chord-velocity-limit',
        caption: 'Isosceles position triangle with chord Δr = 2R sin(Δθ/2) converging to the tangent direction as Δθ → 0.',
      },
    },
    workedExample: {
      title: 'Comparing Chord Speed to Exact Tangent Speed',
      problem:
        'A particle orbits at radius $R = 4.0\\text{ m}$ with $\\omega = 2.0\\text{ rad/s}$. Compute the chord speed $|\\Delta\\vec{r}|/\\Delta t$ for $\\Delta t = 0.50\\text{ s}$ ($\\Delta\\theta = 1.0\\text{ rad}$) and compare it with the instantaneous tangent speed $v = R\\omega$.',
      given: ['R = 4.0\\text{ m}', '\\omega = 2.0\\text{ rad/s}', '\\Delta t = 0.50\\text{ s}'],
      steps: [
        {
          explanation: 'Compute the chord length using $\\Delta\\theta = \\omega\\Delta t = 1.0\\text{ rad}$.',
          math: '|\\Delta\\vec{r}| = 2(4.0)\\sin(0.50\\text{ rad}) = 8.0(0.4794) = 3.835\\text{ m}',
        },
        {
          explanation: 'Divide by $\\Delta t$ and compare with the exact limit $v = R\\omega$.',
          math: 'v_{\\text{chord}} = \\frac{3.835}{0.50} = 7.67\\text{ m/s}, \\quad v = (4.0)(2.0) = 8.00\\text{ m/s}',
        },
      ],
      answer: 'Chord speed is $7.67\\text{ m/s}$ ($4.1\\%$ below $8.00\\text{ m/s}$), converging to $8.00\\text{ m/s}$ as $\\Delta t \\to 0$.',
    },
    simulationId: 'circular-polar-vectors',
    checkYourUnderstanding: {
      prompt: 'Why is the chord speed $|\\Delta\\vec{r}|/\\Delta t$ always slightly less than the arc speed $R\\omega$ for any finite $\\Delta\\theta \\in (0, 2\\pi)$?',
      options: [
        'Because $\\sin(\\Delta\\theta/2) < \\Delta\\theta/2$ for all positive $\\Delta\\theta$',
        'Because radius $R$ shrinks during rotation',
        'Because $\\cos\\Delta\\theta$ is negative',
        'Because angular speed decreases over a chord',
      ],
      correctIndex: 0,
      explanation: 'A straight chord is strictly shorter than the curved circular arc between two points, reflecting $\\sin(x) < x$ for $x > 0$.',
    },
    keywords: ['4.2.1', 'geometric derivation', 'chord', 'small-angle approximation', 'tangent', 'limit'],
  },
  {
    id: 'tangential-radial-acceleration',
    chapterId: 'circular-motion',
    order: 4,
    sectionNumber: '4.3',
    title: 'Tangential and Radial Acceleration',
    shortDescription:
      'Differentiate v = R θ̇ θ̂ using the product rule to separate tangential acceleration a_θ = R α from inward radial acceleration a_r = −R ω².',
    conceptIntro:
      'In general circular motion at fixed radius $R$, the speed $v = R\\dot{\\theta}$ may change while the direction $\\hat{\\theta}(t)$ continuously rotates. Applying the product rule to $\\vec{v} = R\\dot{\\theta}\\hat{\\theta}$ splits the acceleration vector into two orthogonal parts.',
    physicalInterpretation:
      'One term ($R\\ddot{\\theta}\\hat{\\theta} = R\\alpha\\hat{\\theta}$) changes the particle’s speed along the circle—this is tangential acceleration $a_\\theta$. The second term ($-R\\dot{\\theta}^2\\hat{r} = -R\\omega^2\\hat{r}$) bends the velocity vector inward toward the center—this is radial (centripetal) acceleration $a_r$. Notice $a_r$ is always negative (inward along $-\\hat{r}$) whenever $\\omega \\neq 0$, even when speed is constant!',
    mathematicalFormulation: {
      summary:
        'Differentiating $\\vec{v}(t) = R\\dot{\\theta}\\hat{\\theta}$ with $d\\hat{\\theta}/dt = -\\dot{\\theta}\\hat{r}$ gives exact polar acceleration components.',
      equations: [
        {
          label: 'Acceleration in Polar Basis',
          latex: '\\vec{a} = \\frac{d}{dt}(R\\dot{\\theta}\\hat{\\theta}) = R\\ddot{\\theta}\\hat{\\theta} + R\\dot{\\theta}\\frac{d\\hat{\\theta}}{dt} = -R\\dot{\\theta}^2\\hat{r} + R\\ddot{\\theta}\\hat{\\theta}',
          context: 'Product rule naturally generates both radial and tangential components.',
        },
        {
          label: 'Radial & Tangential Components',
          latex: 'a_r = -R\\omega^2 = -\\frac{v^2}{R}, \\quad a_\\theta = R\\alpha = R\\frac{d\\omega}{dt}',
          context: '$a_r$ points inward ($-\\hat{r}$); $a_\\theta$ points along $+\\hat{\\theta}$ (speeding up if $\\omega\\alpha > 0$).',
        },
        {
          label: 'Total Acceleration Magnitude',
          latex: '|\\vec{a}| = \\sqrt{a_r^2 + a_\\theta^2} = R\\sqrt{\\omega^4 + \\alpha^2}',
          context: 'Orthogonality of $\\hat{r}$ and $\\hat{\\theta}$ lets us combine components by Pythagoras.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Inward radial acceleration $\\vec{a}_r$ points along $-\\hat{r}$ while tangential acceleration $\\vec{a}_\\theta$ aligns with or opposes $\\hat{\\theta}$, summing to the tilted total acceleration $\\vec{a}$.',
      diagram: {
        kind: 'circular-radial-tangential',
        caption: 'Orthogonal polar acceleration decomposition into a_r = −Rω² r̂ and a_θ = Rα θ̂.',
      },
    },
    workedExample: {
      title: 'Net Acceleration of a Speeding-Up Turntable Marker',
      problem:
        'A point at radius $R = 0.40\\text{ m}$ on a disk has instantaneous angular speed $\\omega = 5.0\\text{ rad/s}$ and angular acceleration $\\alpha = 15\\text{ rad/s}^2$. Calculate $a_r$, $a_\\theta$, and $|\\vec{a}|$.',
      given: ['R = 0.40\\text{ m}', '\\omega = 5.0\\text{ rad/s}', '\\alpha = 15\\text{ rad/s}^2'],
      steps: [
        {
          explanation: 'Compute radial and tangential acceleration components.',
          math: 'a_r = -R\\omega^2 = -(0.40)(5.0)^2 = -10.0\\text{ m/s}^2, \\quad a_\\theta = R\\alpha = (0.40)(15) = +6.0\\text{ m/s}^2',
        },
        {
          explanation: 'Combine orthogonally to get the total acceleration magnitude.',
          math: '|\\vec{a}| = \\sqrt{(-10.0)^2 + (6.0)^2} = \\sqrt{136} \\approx 11.7\\text{ m/s}^2',
        },
      ],
      answer: '$a_r = -10.0\\text{ m/s}^2$, $a_\\theta = 6.0\\text{ m/s}^2$, and $|\\vec{a}| \\approx 11.7\\text{ m/s}^2$.',
    },
    simulationId: 'circular-accel-integral',
    checkYourUnderstanding: {
      prompt: 'If a particle moves around a circle at constant speed ($\\alpha = 0$), which statement about $\\vec{a}$ is true?',
      options: [
        '$a_r = 0$ and $a_\\theta = R\\omega^2$',
        '$a_\\theta = 0$ and $\\vec{a} = -R\\omega^2\\hat{r}$ points radially inward',
        'Both $a_r$ and $a_\\theta$ are zero',
        '$\\vec{a}$ points outward along $+\\hat{r}$',
      ],
      correctIndex: 1,
      explanation: 'With constant speed, $\\alpha = d\\omega/dt = 0$ so $a_\\theta = 0$, leaving purely inward radial acceleration $a_r = -R\\omega^2$.',
    },
    keywords: ['4.3', 'tangential acceleration', 'radial acceleration', 'centripetal', 'a_r', 'a_theta'],
  },
  {
    id: 'example-4-1-circular-kinematics',
    chapterId: 'circular-motion',
    order: 5,
    sectionNumber: 'Example 4.1',
    title: 'Circular Motion Kinematics',
    shortDescription:
      'Apply time-dependent angular angle θ(t) = b t² to compute speed, radial acceleration, tangential acceleration, and vector direction at a given instant.',
    conceptIntro:
      'In many circular motion problems, the angle $\\theta(t)$ is specified as an explicit function of time rather than a constant angular rate. Differentiating $\\theta(t)$ once gives $\\omega(t)$, and differentiating a second time gives $\\alpha(t)$, letting you determine the complete kinematic state at any instant.',
    physicalInterpretation:
      'When $\\theta(t) = b t^2$ with $b > 0$, the particle starts from rest at $t = 0$ and sweeps around the circle with linearly growing angular velocity $\\omega(t) = 2bt$ and constant angular acceleration $\\alpha = 2b$. Because $\\omega^2$ grows as $t^2$, the inward radial acceleration $|a_r| = 4Rb^2 t^2$ rapidly overtakes the constant tangential acceleration $a_\\theta = 2Rb$.',
    mathematicalFormulation: {
      summary:
        'Differentiate $\\theta(t)$ successively to extract $\\omega(t)$ and $\\alpha(t)$, then convert into polar and Cartesian vector components.',
      equations: [
        {
          label: 'Angle, Angular Speed & Angular Acceleration',
          latex: '\\theta(t) = b t^2 \\implies \\omega(t) = \\frac{d\\theta}{dt} = 2bt, \\quad \\alpha(t) = \\frac{d\\omega}{dt} = 2b',
          context: 'Quadratic angle growth corresponds to uniform angular acceleration.',
        },
        {
          label: 'Velocity & Acceleration Components',
          latex: 'v_\\theta(t) = 2Rbt, \\quad a_r(t) = -4Rb^2 t^2, \\quad a_\\theta(t) = 2Rb',
          context: 'Radial acceleration grows quadratically with time while tangential acceleration stays constant.',
        },
      ],
    },
    visualExplanation: {
      description:
        'At early times near rest, acceleration leans nearly along $+\\hat{\\theta}$; as speed builds up, inward $a_r \\propto t^2$ dominates and pulls $\\vec{a}$ toward the center.',
      diagram: {
        kind: 'example-circular-kinematics',
        caption: 'Example 4.1: Growth of v_θ and a_r over time for θ(t) = bt² with constant a_θ = 2Rb.',
      },
    },
    workedExample: {
      title: 'Example 4.1: Particle Following θ(t) = 0.50 t² on a 2.0 m Circle',
      problem:
        'A particle moves along a circle of radius $R = 2.0\\text{ m}$ with angular position $\\theta(t) = b t^2$, where $b = 0.50\\text{ rad/s}^2$. At $t = 2.0\\text{ s}$, find (a) its angular position $\\theta$ and speed $v$, and (b) its radial acceleration $a_r$, tangential acceleration $a_\\theta$, and net acceleration magnitude $|\\vec{a}|$.',
      given: ['R = 2.0\\text{ m}', 'b = 0.50\\text{ rad/s}^2', 't = 2.0\\text{ s}'],
      steps: [
        {
          explanation: 'Evaluate $\\theta$, $\\omega = 2bt$, and $\\alpha = 2b$ at $t = 2.0\\text{ s}$.',
          math: '\\theta(2) = 0.50(2)^2 = 2.0\\text{ rad}, \\quad \\omega(2) = 2(0.50)(2) = 2.0\\text{ rad/s}, \\quad \\alpha = 1.0\\text{ rad/s}^2',
        },
        {
          explanation: 'Compute speed $v = R\\omega$ and acceleration components $a_r, a_\\theta$.',
          math: 'v = (2.0)(2.0) = 4.0\\text{ m/s}, \\quad a_r = -(2.0)(2.0)^2 = -8.0\\text{ m/s}^2, \\quad a_\\theta = (2.0)(1.0) = 2.0\\text{ m/s}^2',
        },
        {
          explanation: 'Find total acceleration magnitude $|\\vec{a}| = \\sqrt{a_r^2 + a_\\theta^2}$.',
          math: '|\\vec{a}| = \\sqrt{(-8.0)^2 + (2.0)^2} = \\sqrt{68} \\approx 8.25\\text{ m/s}^2',
        },
      ],
      answer: '$\\theta = 2.0\\text{ rad}$, $v = 4.0\\text{ m/s}$, $a_r = -8.0\\text{ m/s}^2$, $a_\\theta = 2.0\\text{ m/s}^2$, $|\\vec{a}| \\approx 8.25\\text{ m/s}^2$.',
    },
    simulationId: 'circular-accel-integral',
    checkYourUnderstanding: {
      prompt: 'For $\\theta(t) = b t^2$ starting from rest, at what time does $|a_r|$ equal $a_\\theta$?',
      options: [
        'At $t = 1/\\sqrt{2b}$',
        'At $t = 2b$',
        'At $t = 0$',
        'They are equal at all times',
      ],
      correctIndex: 0,
      explanation: 'Setting $|a_r| = 4Rb^2 t^2$ equal to $a_\\theta = 2Rb$ cancels $2Rb$ and leaves $2bt^2 = 1 \\implies t = 1/\\sqrt{2b}$.',
    },
    keywords: ['Example 4.1', 'circular motion kinematics', 'theta(t)', 'radial acceleration', 'tangential acceleration'],
  },
  {
    id: 'period-frequency-ucm',
    chapterId: 'circular-motion',
    order: 6,
    sectionNumber: '4.4',
    title: 'Period and Frequency for Uniform Circular Motion',
    shortDescription:
      'Relate orbital period T, rotational frequency f, angular frequency ω = 2πf, linear speed v = 2πR/T, and radial acceleration a_r = −4π²f²R.',
    conceptIntro:
      'Uniform circular motion (UCM) repeats identically after every complete revolution of $2\\pi$ radians. Because the motion is periodic, it is naturally parameterized by its period $T$ (seconds per revolution) and frequency $f$ (revolutions per second, or hertz).',
    physicalInterpretation:
      'In one period $T$, the particle travels one circumference $2\\pi R$ at constant speed $v$, so $v = 2\\pi R / T = 2\\pi f R$. Expressing radial acceleration in terms of period or frequency reveals why high-RPM centrifuges generate huge centripetal accelerations: $|a_r| = 4\\pi^2 f^2 R$ scales with the square of the rotational frequency.',
    mathematicalFormulation: {
      summary:
        'Translate seamlessly among angular velocity $\\omega$, frequency $f$, period $T$, linear speed $v$, and radial acceleration $a_r$.',
      equations: [
        {
          label: 'Period & Frequency',
          latex: 'T = \\frac{1}{f} = \\frac{2\\pi}{\\omega} = \\frac{2\\pi R}{v}, \\quad f = \\frac{\\omega}{2\\pi}',
          context: 'Period $T$ is in seconds (s); frequency $f$ is in cycles/s (Hz).',
        },
        {
          label: 'Speed & Radial Acceleration via T and f',
          latex: 'v = \\frac{2\\pi R}{T} = 2\\pi f R, \\quad a_r = -\\frac{4\\pi^2 R}{T^2} = -4\\pi^2 f^2 R',
          context: 'Halving the orbital period quadruples the inward radial acceleration.',
        },
      ],
    },
    visualExplanation: {
      description:
        'A full revolution spans $2\\pi$ radians and arc length $2\\pi R$ in time $T = 1/f$, with frequency markers showing cycles completed per second.',
      diagram: {
        kind: 'ucm-period-frequency',
        caption: 'One complete cycle of radius R covers circumference 2πR in period T = 2π/ω = 1/f.',
      },
    },
    workedExample: {
      title: 'Centrifuge Frequency, Speed, and Radial Acceleration',
      problem:
        'A laboratory rotor holds a sample at radius $R = 0.12\\text{ m}$ and spins at $3000\\text{ rev/min}$. Find the frequency $f$ in Hz, period $T$, angular speed $\\omega$, linear speed $v$, and radial acceleration magnitude $|a_r|$ in multiples of $g = 9.8\\text{ m/s}^2$.',
      given: ['R = 0.12\\text{ m}', '\\text{Rate} = 3000\\text{ rev/min}'],
      steps: [
        {
          explanation: 'Convert revolutions per minute to Hz, then find $T$ and $\\omega$.',
          math: 'f = \\frac{3000}{60} = 50\\text{ Hz}, \\quad T = \\frac{1}{50} = 0.020\\text{ s}, \\quad \\omega = 2\\pi f = 100\\pi \\approx 314.2\\text{ rad/s}',
        },
        {
          explanation: 'Compute speed $v$ and radial acceleration magnitude $|a_r| = 4\\pi^2 f^2 R$.',
          math: 'v = 2\\pi(50)(0.12) \\approx 37.7\\text{ m/s}, \\quad |a_r| = 4\\pi^2(50)^2(0.12) \\approx 11{,}844\\text{ m/s}^2 \\approx 1209\\,g',
        },
      ],
      answer: '$f = 50\\text{ Hz}$, $T = 0.020\\text{ s}$, $\\omega \\approx 314.2\\text{ rad/s}$, $v \\approx 37.7\\text{ m/s}$, $|a_r| \\approx 1209\\,g$.',
    },
    simulationId: 'circular-accel-integral',
    checkYourUnderstanding: {
      prompt: 'If a satellite orbits in uniform circular motion at the same radius $R$ with twice the frequency ($f_2 = 2 f_1$), how does its radial acceleration change?',
      options: [
        'It doubles',
        'It quadruples ($4\\times$)',
        'It halves',
        'It stays unchanged',
      ],
      correctIndex: 1,
      explanation: 'Since $|a_r| = 4\\pi^2 f^2 R$, doubling $f$ multiplies $|a_r|$ by $2^2 = 4$.',
    },
    keywords: ['4.4', 'period', 'frequency', 'uniform circular motion', 'T = 2pi/omega', 'Hz'],
  },
  {
    id: 'geometric-radial-acceleration',
    chapterId: 'circular-motion',
    order: 7,
    sectionNumber: '4.4.1',
    title: 'Geometric Interpretation of Radial Acceleration',
    shortDescription:
      'Construct the similar isosceles velocity triangle Δv = v₂ − v₁ to prove geometrically why |a_r| = v²/R and why Δv points radially inward.',
    conceptIntro:
      'In uniform circular motion, the magnitude of velocity $v$ never changes—only its direction rotates. Comparing velocity vectors $\\vec{v}_1$ and $\\vec{v}_2$ placed tail-to-tail builds an isosceles velocity triangle geometrically similar to the position triangle from Section 4.2.1.',
    physicalInterpretation:
      'Because $\\vec{v}_1 \\perp \\vec{r}_1$ and $\\vec{v}_2 \\perp \\vec{r}_2$, the angle between $\\vec{v}_1$ and $\\vec{v}_2$ equals the same swept angle $\\Delta\\theta$. As $\\Delta\\theta \\to 0$, the difference vector $\\Delta\\vec{v} = \\vec{v}_2 - \\vec{v}_1$ becomes perpendicular to $\\vec{v}$, aiming directly inward toward the circle’s center—explaining purely by geometry why centripetal acceleration points along $-\\hat{r}$.',
    mathematicalFormulation: {
      summary:
        'Equating the ratio of base-to-side in the similar position and velocity triangles immediately yields $a_c = v^2/R$.',
      equations: [
        {
          label: 'Similar Triangles Ratio',
          latex: '\\frac{|\\Delta\\vec{v}|}{v} = \\frac{|\\Delta\\vec{r}|}{R} \\implies |\\Delta\\vec{v}| = \\frac{v}{R}|\\Delta\\vec{r}|',
          context: 'Both triangles are isosceles with identical vertex angle $\\Delta\\theta$.',
        },
        {
          label: 'Velocity Chord Length',
          latex: '|\\Delta\\vec{v}| = 2v\\sin\\left(\\frac{\\Delta\\theta}{2}\\right) \\approx v\\,\\Delta\\theta',
          context: 'For small $\\Delta\\theta$, velocity change equals speed multiplied by turned angle in radians.',
        },
        {
          label: 'Centripetal Acceleration Limit',
          latex: '|a_r| = \\lim_{\\Delta t \\to 0} \\frac{|\\Delta\\vec{v}|}{\\Delta t} = \\frac{v}{R}\\lim_{\\Delta t \\to 0}\\frac{|\\Delta\\vec{r}|}{\\Delta t} = \\frac{v^2}{R}',
          context: 'Directed along $-\\hat{r}$ because $\\Delta\\vec{v}$ points $90^\\circ$ inward from $\\vec{v}$ in the limit.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Side-by-side comparison of the position triangle ($R, R, \\Delta\\vec{r}$) and the tail-to-tail velocity triangle ($v, v, \\Delta\\vec{v}$) rotated by $90^\\circ$.',
      diagram: {
        kind: 'geom-radial-accel',
        caption: 'Similar isosceles triangles for Δr and Δv = v₂ − v₁ showing Δv aiming radially inward as Δθ → 0.',
      },
    },
    workedExample: {
      title: 'Velocity Change Magnitude Over a Small Arc',
      problem:
        'A car travels around a circular track of radius $R = 50\\text{ m}$ at constant speed $v = 20\\text{ m/s}$. Over $\\Delta t = 0.50\\text{ s}$, it sweeps an angle $\\Delta\\theta = 0.20\\text{ rad}$. Find $|\\Delta\\vec{v}|$ using the exact velocity chord, estimate $|\\Delta\\vec{v}|/\\Delta t$, and compare with $v^2/R$.',
      given: ['R = 50\\text{ m}', 'v = 20\\text{ m/s}', '\\Delta t = 0.50\\text{ s}', '\\Delta\\theta = 0.20\\text{ rad}'],
      steps: [
        {
          explanation: 'Compute $|\\Delta\\vec{v}| = 2v\\sin(\\Delta\\theta/2)$ from the isosceles velocity triangle.',
          math: '|\\Delta\\vec{v}| = 2(20)\\sin(0.10\\text{ rad}) = 40(0.09983) = 3.993\\text{ m/s}',
        },
        {
          explanation: 'Divide by $\\Delta t$ and compare to the exact centripetal acceleration $v^2/R$.',
          math: 'a_{\\text{avg}} = \\frac{3.993}{0.50} = 7.99\\text{ m/s}^2, \\quad \\frac{v^2}{R} = \\frac{20^2}{50} = 8.00\\text{ m/s}^2',
        },
      ],
      answer: '$|\\Delta\\vec{v}| = 3.993\\text{ m/s}$, giving $a_{\\text{avg}} = 7.99\\text{ m/s}^2 \\approx v^2/R = 8.00\\text{ m/s}^2$.',
    },
    simulationId: 'circular-polar-vectors',
    checkYourUnderstanding: {
      prompt: 'In the velocity triangle $\\vec{v}_1, \\vec{v}_2, \\Delta\\vec{v}$ for counterclockwise UCM, which way does $\\Delta\\vec{v}$ point as $\\Delta t \\to 0$?',
      options: [
        'Parallel to $\\vec{v}_1$',
        'Opposite to $\\vec{v}_1$',
        'Radially inward toward the center of the circle ($-\\hat{r}$)',
        'Radially outward ($+\\hat{r}$)',
      ],
      correctIndex: 2,
      explanation: 'At $\\Delta\\theta \\to 0$, $\\Delta\\vec{v}$ is $90^\\circ$ counterclockwise from $\\vec{v}$, which points directly inward along $-\\hat{r}$.',
    },
    keywords: ['4.4.1', 'geometric interpretation', 'radial acceleration', 'velocity triangle', 'v^2/R'],
  },
  {
    id: 'angular-velocity-vector-rhr',
    chapterId: 'circular-motion',
    order: 8,
    sectionNumber: '4.5.1',
    title: 'Angular Velocity Vector & Right-Handed System',
    shortDescription:
      'Represent planar rotation in 3D via the axial angular velocity vector $\\vec{\\omega}$ along $\\pm\\hat{k}$ using the right-hand rule and $\\vec{v} = \\vec{\\omega} \\times \\vec{r}$.',
    conceptIntro:
      'To extend circular motion seamlessly into 3D rigid-body mechanics, we promote angular velocity from a scalar $\\omega$ to an axial vector $\\vec{\\omega}$ pointing along the axis of rotation. In a standard right-handed $(x, y, z)$ coordinate system, curling the fingers of your right hand along the direction of rotation makes your thumb point along $\\vec{\\omega}$.',
    physicalInterpretation:
      'If a particle orbits counterclockwise in the $xy$-plane, $\\vec{\\omega} = +\\omega\\hat{k}$ points out of the page along $+z$; if clockwise, $\\vec{\\omega} = -\\omega\\hat{k}$ points along $-z$. Taking the cross product $\\vec{\\omega} \\times \\vec{r}$ automatically yields a vector perpendicular to both the rotation axis and $\\vec{r}$—whose magnitude is $\\omega r\\sin 90^\\circ = r\\omega$ and whose direction is exact tangential velocity $\\vec{v}$!',
    mathematicalFormulation: {
      summary:
        'Using the right-handed cyclic basis $\\hat{k} \\times \\hat{r} = \\hat{\\theta}$, the cross product $\\vec{\\omega} \\times \\vec{r}$ reproduces $\\vec{v} = r\\omega\\hat{\\theta}$ in 3D.',
      equations: [
        {
          label: 'Angular Velocity Vector',
          latex: '\\vec{\\omega} = \\omega_z\\hat{k} = \\dot{\\theta}\\hat{k}',
          context: 'Positive $\\omega_z$ for counterclockwise ($+\\hat{k}$), negative for clockwise ($-\\hat{k}$) rotation.',
        },
        {
          label: '3D Velocity Cross Product',
          latex: '\\vec{v} = \\vec{\\omega} \\times \\vec{r} = (\\omega\\hat{k}) \\times (R\\hat{r}) = R\\omega(\\hat{k} \\times \\hat{r}) = R\\omega\\hat{\\theta}',
          context: 'Unifies circular speed and tangent direction in a single 3D vector product.',
        },
        {
          label: 'Time Derivative of Polar Vectors',
          latex: '\\frac{d\\hat{r}}{dt} = \\vec{\\omega} \\times \\hat{r}, \\quad \\frac{d\\hat{\\theta}}{dt} = \\vec{\\omega} \\times \\hat{\\theta}',
          context: 'Any fixed-length rotating vector changes at rate $\\vec{\\omega} \\times \\vec{u}$.',
        },
      ],
    },
    visualExplanation: {
      description:
        'With $\\vec{r}$ in the $xy$-plane and $\\vec{\\omega}$ perpendicular along $\\pm z$, the right-hand rule guarantees $\\vec{v} = \\vec{\\omega} \\times \\vec{r}$ lies tangent to the orbit.',
      diagram: {
        kind: 'angular-velocity-rhr',
        caption: 'Right-hand rule: counterclockwise rotation in the xy-plane places ω along +z and v = ω × r tangent to the circle.',
      },
    },
    workedExample: {
      title: 'Computing 3D Velocity via ω × r',
      problem:
        'A rotor spins clockwise in the $xy$-plane at $6.0\\text{ rad/s}$ so $\\vec{\\omega} = -6.0\\hat{k}\\text{ rad/s}$. Find $\\vec{v} = \\vec{\\omega} \\times \\vec{r}$ for a point located at $\\vec{r} = (0.30\\hat{i} + 0.40\\hat{j})\\text{ m}$.',
      given: ['\\vec{\\omega} = -6.0\\hat{k}\\text{ rad/s}', '\\vec{r} = (0.30\\hat{i} + 0.40\\hat{j})\\text{ m}'],
      steps: [
        {
          explanation: 'Expand the cross product using $\\hat{k} \\times \\hat{i} = \\hat{j}$ and $\\hat{k} \\times \\hat{j} = -\\hat{i}$.',
          math: '\\vec{v} = (-6.0\\hat{k}) \\times (0.30\\hat{i} + 0.40\\hat{j}) = -1.8(\\hat{k} \\times \\hat{i}) - 2.4(\\hat{k} \\times \\hat{j})',
        },
        {
          explanation: 'Simplify and verify $\\vec{v} \\cdot \\vec{r} = 0$.',
          math: '\\vec{v} = (2.4\\hat{i} - 1.8\\hat{j})\\text{ m/s}, \\quad |\\vec{v}| = \\sqrt{2.4^2 + (-1.8)^2} = 3.0\\text{ m/s}',
        },
      ],
      answer: '$\\vec{v} = (2.4\\hat{i} - 1.8\\hat{j})\\text{ m/s}$ with speed $3.0\\text{ m/s}$.',
    },
    simulationId: 'circular-angular-3d',
    checkYourUnderstanding: {
      prompt: 'If a turntable spins clockwise when viewed from above the $+z$ axis, which direction does $\\vec{\\omega}$ point in a right-handed $(x, y, z)$ system?',
      options: [
        'Along $+\\hat{k}$',
        'Along $-\\hat{k}$',
        'Along $+\\hat{r}$',
        'Along $-\\hat{\\theta}$',
      ],
      correctIndex: 1,
      explanation: 'Curling your right-hand fingers clockwise in the $xy$-plane directs your thumb downward along $-\\hat{k}$.',
    },
    keywords: ['4.5.1', 'angular velocity vector', 'right-hand rule', 'cross product', 'omega x r'],
  },
  {
    id: 'example-4-2-angular-velocity',
    chapterId: 'circular-motion',
    order: 9,
    sectionNumber: 'Example 4.2',
    title: 'Angular Velocity Vector & Spinning Axis',
    shortDescription:
      'Analyze Earth’s rotation or a tilted spinning wheel to distinguish linear speed $v = \\omega r \\sin\\phi$ from constant axial angular velocity $\\vec{\\omega}$.',
    conceptIntro:
      'Every point on a rigid rotating body shares the exact same angular velocity vector $\\vec{\\omega}$, yet points at different perpendicular distances $r_\\perp = r\\sin\\phi$ from the rotation axis move at vastly different linear speeds.',
    physicalInterpretation:
      'Consider a particle on a spinning sphere or tilted shaft at angle $\\phi$ from $\\vec{\\omega}$. The cross product $|\\vec{v}| = |\\vec{\\omega} \\times \\vec{r}| = \\omega r \\sin\\phi$ cleanly projects $\\vec{r}$ onto the plane perpendicular to the axis—showing why a city on Earth’s equator ($\\phi = 90^\\circ$) moves much faster linearly than one at latitude $45^\\circ$ ($\\phi = 45^\\circ$), even though both complete one rotation in $24\\text{ h}$.',
    mathematicalFormulation: {
      summary:
        'Using $\\vec{v} = \\vec{\\omega} \\times \\vec{r}$ directly with an arbitrary angle $\\phi$ between $\\vec{\\omega}$ and $\\vec{r}$ determines both direction and perpendicular radius $r_\\perp$.',
      equations: [
        {
          label: 'Speed at Angle φ from Axis',
          latex: '|\\vec{v}| = |\\vec{\\omega} \\times \\vec{r}| = \\omega (r\\sin\\phi) = \\omega r_\\perp',
          context: '$r_\\perp = r\\sin\\phi$ is the perpendicular distance from the rotation axis.',
        },
        {
          label: 'Earth’s Sidereal Angular Speed',
          latex: '\\omega_{\\text{Earth}} = \\frac{2\\pi\\text{ rad}}{86{,}164\\text{ s}} \\approx 7.29 \\times 10^{-5}\\text{ rad/s}',
          context: 'Points along Earth’s south-to-north rotational axis ($+z$).',
        },
      ],
    },
    visualExplanation: {
      description:
        'When $\\vec{r}$ makes angle $\\phi$ with $\\vec{\\omega}$, the particle traces a horizontal circle of radius $r_\\perp = r\\sin\\phi$ around the axis.',
      diagram: {
        kind: 'example-angular-velocity',
        caption: 'Example 4.2: Linear speed depends on perpendicular axis distance r⊥ = r sin φ while ω stays identical everywhere.',
      },
    },
    workedExample: {
      title: 'Example 4.2: Linear Speed at Equator vs. 60° Latitude',
      problem:
        'Treat Earth as a sphere of radius $R_E = 6.37 \\times 10^6\\text{ m}$ rotating about its polar axis once every $24.0\\text{ h}$ ($86{,}400\\text{ s}$). Find $\\omega$ and compare the linear speed of a point at the equator ($\\phi = 90^\\circ$) and at $60^\\circ\\text{ N}$ latitude ($\\phi = 30^\\circ$ from the axis).',
      given: ['R_E = 6.37 \\times 10^6\\text{ m}', 'T = 86{,}400\\text{ s}', '\\phi_{\\text{eq}} = 90^\\circ', '\\phi_{60} = 30^\\circ'],
      steps: [
        {
          explanation: 'Compute angular speed $\\omega = 2\\pi / T$.',
          math: '\\omega = \\frac{2\\pi}{86{,}400\\text{ s}} = 7.27 \\times 10^{-5}\\text{ rad/s}',
        },
        {
          explanation: 'Evaluate $v = \\omega R_E \\sin\\phi$ at both locations.',
          math: 'v_{\\text{eq}} = (7.27\\times 10^{-5})(6.37\\times 10^6)\\sin 90^\\circ \\approx 463\\text{ m/s}, \\quad v_{60^\\circ} = 463\\sin 30^\\circ \\approx 232\\text{ m/s}',
        },
      ],
      answer: '$\\omega = 7.27 \\times 10^{-5}\\text{ rad/s}$; $v_{\\text{eq}} \\approx 463\\text{ m/s}$ and $v_{60^\\circ} \\approx 232\\text{ m/s}$.',
    },
    simulationId: 'circular-angular-3d',
    checkYourUnderstanding: {
      prompt: 'If a point sits directly on the axis of rotation ($\phi = 0^\circ$), what is its linear velocity $\vec{v} = \vec{\omega} \times \vec{r}$?',
      options: [
        'Maximum speed $\\omega r$',
        'Zero ($\\vec{v} = \\vec{0}$)',
        'Equal to $\\vec{\\omega}$',
        'Opposite to $\\vec{\\omega}$',
      ],
      correctIndex: 1,
      explanation: 'Parallel vectors have zero cross product ($\\sin 0^\\circ = 0$), so points on the rotation axis have zero linear speed.',
    },
    keywords: ['Example 4.2', 'angular velocity', 'axis of rotation', 'latitude', 'r sin phi'],
  },
  {
    id: 'angular-acceleration-vector',
    chapterId: 'circular-motion',
    order: 10,
    sectionNumber: '4.5.2',
    title: 'Angular Acceleration Vector',
    shortDescription:
      'Define $\\vec{\\alpha} = d\\vec{\\omega}/dt$ and differentiate $\\vec{v} = \\vec{\\omega} \\times \\vec{r}$ in 3D to recover tangential $\\vec{\\alpha} \\times \\vec{r}$ and centripetal $\\vec{\\omega} \\times (\\vec{\\omega} \\times \\vec{r})$.',
    conceptIntro:
      'When rotation speeds up, slows down, or changes axis orientation, the angular velocity vector $\\vec{\\omega}(t)$ changes in time. Its derivative is the angular acceleration vector $\\vec{\\alpha} = d\\vec{\\omega}/dt$.',
    physicalInterpretation:
      'For rotation around a fixed $z$-axis, $\\vec{\\alpha} = \\alpha_z\\hat{k}$ is parallel to $\\vec{\\omega}$ when spinning up and antiparallel to $\\vec{\\omega}$ when braking. Differentiating $\\vec{v} = \\vec{\\omega} \\times \\vec{r}$ produces two distinct vector terms: $\\vec{\\alpha} \\times \\vec{r}$ (tangential acceleration) plus $\\vec{\\omega} \\times (\\vec{\\omega} \\times \\vec{r})$ (centripetal acceleration directed radially inward).',
    mathematicalFormulation: {
      summary:
        'Applying the product rule to $\\vec{v} = \\vec{\\omega} \\times \\vec{r}$ yields the full 3D circular acceleration formula.',
      equations: [
        {
          label: 'Angular Acceleration Definition',
          latex: '\\vec{\\alpha} = \\frac{d\\vec{\\omega}}{dt} = \\frac{d^2\\theta}{dt^2}\\hat{k} \\quad (\\text{fixed axis})',
          context: 'Measures how fast rotational speed changes (rad/s²) and whether rotation speeds up or slows down.',
        },
        {
          label: '3D Acceleration Vector Formula',
          latex: '\\vec{a} = \\frac{d}{dt}(\\vec{\\omega} \\times \\vec{r}) = \\vec{\\alpha} \\times \\vec{r} + \\vec{\\omega} \\times (\\vec{\\omega} \\times \\vec{r})',
          context: 'First term is tangential acceleration $a_\\theta\\hat{\\theta}$; second term is radial centripetal acceleration $-R\\omega^2\\hat{r}$.',
        },
      ],
    },
    visualExplanation: {
      description:
        'In 3D, $\\vec{\\alpha}$ aligns along $+z$ (speeding up) or $-z$ (slowing down); crossing $\\vec{\\alpha}$ with $\\vec{r}$ creates $\\vec{a}_t$ while $\\vec{\\omega} \\times \\vec{v}$ points radially inward.',
      diagram: {
        kind: 'angular-accel-vector',
        caption: '3D decomposition: α × r produces tangential acceleration and ω × (ω × r) points inward.',
      },
    },
    workedExample: {
      title: 'Braking Flywheel Vector Components',
      problem:
        'A flywheel spins counterclockwise at $\\vec{\\omega} = +4.0\\hat{k}\\text{ rad/s}$ and brakes with $\\vec{\\alpha} = -2.0\\hat{k}\\text{ rad/s}^2$. For a rim bolt at $\\vec{r} = 0.50\\hat{i}\\text{ m}$, compute $\\vec{a}_{\\text{tan}} = \\vec{\\alpha} \\times \\vec{r}$ and $\\vec{a}_r = \\vec{\\omega} \\times (\\vec{\\omega} \\times \\vec{r})$.',
      given: ['\\vec{\\omega} = 4.0\\hat{k}\\text{ rad/s}', '\\vec{\\alpha} = -2.0\\hat{k}\\text{ rad/s}^2', '\\vec{r} = 0.50\\hat{i}\\text{ m}'],
      steps: [
        {
          explanation: 'Compute tangential acceleration $\\vec{\\alpha} \\times \\vec{r}$ and velocity $\\vec{v} = \\vec{\\omega} \\times \\vec{r}$.',
          math: '\\vec{a}_{\\text{tan}} = (-2.0\\hat{k}) \\times (0.50\\hat{i}) = -1.0\\hat{j}\\text{ m/s}^2, \\quad \\vec{v} = (4.0\\hat{k}) \\times (0.50\\hat{i}) = +2.0\\hat{j}\\text{ m/s}',
        },
        {
          explanation: 'Compute centripetal acceleration $\\vec{\\omega} \\times \\vec{v}$ and sum to $\\vec{a}$.',
          math: '\\vec{a}_r = (4.0\\hat{k}) \\times (2.0\\hat{j}) = -8.0\\hat{i}\\text{ m/s}^2, \\quad \\vec{a} = (-8.0\\hat{i} - 1.0\\hat{j})\\text{ m/s}^2',
        },
      ],
      answer: '$\\vec{a}_{\\text{tan}} = -1.0\\hat{j}\\text{ m/s}^2$ (opposing $\\vec{v}$), $\\vec{a}_r = -8.0\\hat{i}\\text{ m/s}^2$, $\\vec{a} = (-8.0\\hat{i} - 1.0\\hat{j})\\text{ m/s}^2$.',
    },
    simulationId: 'circular-angular-3d',
    checkYourUnderstanding: {
      prompt: 'When a wheel spins counterclockwise ($\\vec{\\omega} = +\\omega\\hat{k}$) and is slowing down, which direction does $\\vec{\\alpha}$ point?',
      options: [
        '$+\\hat{k}$',
        '$-\\hat{k}$',
        '$+\\hat{\\theta}$',
        '$-\\hat{r}$',
      ],
      correctIndex: 1,
      explanation: 'Slowing down means $\\omega_z > 0$ is decreasing, so $d\\omega_z/dt < 0$ and $\\vec{\\alpha}$ points opposite to $\\vec{\\omega}$ along $-\\hat{k}$.',
    },
    keywords: ['4.5.2', 'angular acceleration', 'alpha', 'omega x (omega x r)', '3D vector'],
  },
  {
    id: 'example-4-3-integration-circular',
    chapterId: 'circular-motion',
    order: 11,
    sectionNumber: 'Example 4.3',
    title: 'Integration and Circular Motion Kinematics',
    shortDescription:
      'Integrate time-varying angular acceleration α(t) to recover ω(t) and angular displacement θ(t), mirroring 1D calculus kinematics in angular variables.',
    conceptIntro:
      'Just as integrating $a(t)$ and $v(t)$ in Chapter 2 yielded velocity and position in 1D motion, integrating angular acceleration $\\alpha(t)$ gives $\\omega(t)$, and integrating $\\omega(t)$ gives the swept angle $\\theta(t)$.',
    physicalInterpretation:
      'When angular acceleration is non-uniform—such as a motor ramping down torque linearly via $\\alpha(t) = \\alpha_0 + \\gamma t$—constant-acceleration formulas no longer apply. Definite integrals of $\\alpha(t)$ track the exact area accumulated into $\\Delta\\omega$, and integrals of $\\omega(t)$ track the total radians $\\Delta\\theta$ turned.',
    mathematicalFormulation: {
      summary:
        'Apply the Fundamental Theorem of Calculus twice in angular coordinates with initial conditions $\\omega(t_0) = \\omega_0$ and $\\theta(t_0) = \\theta_0$.',
      equations: [
        {
          label: 'Angular Velocity from Definite Integral',
          latex: '\\omega(t) = \\omega_0 + \\int_{0}^{t} \\alpha(t\')\\,dt\'',
          context: 'Area under the $\\alpha$–$t$ curve yields the net change in angular velocity.',
        },
        {
          label: 'Angular Position from Definite Integral',
          latex: '\\theta(t) = \\theta_0 + \\int_{0}^{t} \\omega(t\')\\,dt\'',
          context: 'Area under the $\\omega$–$t$ curve gives net angular displacement in radians.',
        },
        {
          label: 'Linear-Ramp Acceleration Solution',
          latex: '\\alpha(t) = \\alpha_0 + \\gamma t \\implies \\omega(t) = \\omega_0 + \\alpha_0 t + \\tfrac{1}{2}\\gamma t^2, \\quad \\theta(t) = \\theta_0 + \\omega_0 t + \\tfrac{1}{2}\\alpha_0 t^2 + \\tfrac{1}{6}\\gamma t^3',
          context: 'Exact polynomial trajectory for linearly varying angular acceleration.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Shaded area under $\\alpha(t)$ accumulates $\\Delta\\omega$, while shaded area under $\\omega(t)$ accumulates swept angle $\\Delta\\theta$ on the rotating wheel.',
      diagram: {
        kind: 'example-angular-integration',
        caption: 'Example 4.3: Integrating α(t) → ω(t) → θ(t) connects angular graph areas to circular motion kinematics.',
      },
    },
    workedExample: {
      title: 'Example 4.3: Integrating α(t) = 3.0 − 1.5 t rad/s²',
      problem:
        'A flywheel starts from rest ($\\theta_0 = 0, \\omega_0 = 0$) at $t = 0$ with angular acceleration $\\alpha(t) = (3.0 - 1.5t)\\text{ rad/s}^2$. Find (a) $\\omega(t)$ and $\\theta(t)$, and (b) the radial and tangential accelerations of a point at $R = 0.40\\text{ m}$ when $t = 2.0\\text{ s}$.',
      given: ['\\theta_0 = 0', '\\omega_0 = 0', '\\alpha(t) = 3.0 - 1.5t', 'R = 0.40\\text{ m}', 't = 2.0\\text{ s}'],
      steps: [
        {
          explanation: 'Integrate $\\alpha(t)$ from $0$ to $t$ to find $\\omega(t)$.',
          math: '\\omega(t) = \\int_0^t (3.0 - 1.5t\')\\,dt\' = 3.0t - 0.75t^2 \\implies \\omega(2.0) = 6.0 - 3.0 = 3.0\\text{ rad/s}',
        },
        {
          explanation: 'Integrate $\\omega(t)$ from $0$ to $t$ to find $\\theta(t)$.',
          math: '\\theta(t) = \\int_0^t (3.0t\' - 0.75t\'^2)\\,dt\' = 1.5t^2 - 0.25t^3 \\implies \\theta(2.0) = 6.0 - 2.0 = 4.0\\text{ rad}',
        },
        {
          explanation: 'Evaluate $\\alpha(2.0) = 0$ and compute $a_r$ and $a_\\theta$ at $R = 0.40\\text{ m}$.',
          math: 'a_\\theta = R\\alpha(2.0) = 0\\text{ m/s}^2, \\quad a_r = -R\\omega(2.0)^2 = -(0.40)(3.0)^2 = -3.6\\text{ m/s}^2',
        },
      ],
      answer: '$\\omega(2) = 3.0\\text{ rad/s}$, $\\theta(2) = 4.0\\text{ rad}$, $a_\\theta = 0$, $a_r = -3.6\\text{ m/s}^2$.',
    },
    simulationId: 'circular-accel-integral',
    checkYourUnderstanding: {
      prompt: 'What does the definite integral $\\int_{t_1}^{t_2} \\omega(t)\\,dt$ represent?',
      options: [
        'Net angular velocity change $\\Delta\\omega$',
        'Total tangential acceleration',
        'Net angular displacement $\\Delta\\theta = \\theta(t_2) - \\theta(t_1)$ in radians',
        'Instantaneous centripetal force',
      ],
      correctIndex: 2,
      explanation: 'Since $\\omega = d\\theta/dt$, integrating $\\omega(t)$ over $[t_1, t_2]$ returns the net angle swept, $\\Delta\\theta$.',
    },
    keywords: ['Example 4.3', 'integration', 'angular kinematics', 'alpha(t)', 'omega(t)', 'theta(t)'],
  },
  {
    id: 'noncircular-central-coriolis',
    chapterId: 'circular-motion',
    order: 12,
    sectionNumber: '4.6',
    title: 'Non-Circular Central Planar Motion & Coriolis Term',
    shortDescription:
      'Allow radius $r(t)$ to vary in time and differentiate $\\vec{r} = r\\hat{r}$ twice to obtain polar velocity and acceleration—revealing the Coriolis term $2\\dot{r}\\dot{\\theta}\\hat{\\theta}$.',
    conceptIntro:
      'What happens when a particle moves along a curved planar path whose radius $r(t)$ is no longer constant—like a planet on an ellipse, a bead sliding outward along a rotating rod, or an object spiraling away from a center? Now both $r(t)$ and $\\hat{r}(t)$ vary with time.',
    physicalInterpretation:
      'Differentiating $\\vec{r} = r\\hat{r}$ gives velocity $\\vec{v} = \\dot{r}\\hat{r} + r\\dot{\\theta}\\hat{\\theta}$. Differentiating once more produces four terms: $\\ddot{r}\\hat{r}$ (radial curvature), $-r\\dot{\\theta}^2\\hat{r}$ (centripetal), $r\\ddot{\\theta}\\hat{\\theta}$ (Euler angular acceleration), and the Coriolis term $2\\dot{r}\\dot{\\theta}\\hat{\\theta}$. Half of $2\\dot{r}\\dot{\\theta}$ comes from changing the tangential speed $r\\dot{\\theta}$ as $r$ grows ($\\dot{r}\\dot{\\theta}$), and the other half comes from rotating the outward radial velocity $\\dot{r}\\hat{r}$ into the $\\hat{\\theta}$ direction!',
    mathematicalFormulation: {
      summary:
        'Full polar kinematics in a plane follows directly from applying the product rule twice to $\\vec{r}(t) = r(t)\\hat{r}(\\theta(t))$.',
      equations: [
        {
          label: 'General Polar Velocity',
          latex: '\\vec{v} = \\dot{r}\\hat{r} + r\\dot{\\theta}\\hat{\\theta}',
          context: 'Combines radial expansion/contraction speed $\\dot{r}$ with transverse speed $r\\dot{\\theta}$.',
        },
        {
          label: 'General Polar Acceleration',
          latex: '\\vec{a} = (\\ddot{r} - r\\dot{\\theta}^2)\\hat{r} + (r\\ddot{\\theta} + 2\\dot{r}\\dot{\\theta})\\hat{\\theta}',
          context: 'Radial acceleration has radial second derivative minus centripetal; transverse acceleration combines Euler + Coriolis.',
        },
        {
          label: 'Coriolis Acceleration Term',
          latex: 'a_{\\text{Coriolis},\\theta} = 2\\dot{r}\\dot{\\theta}',
          context: 'Nonzero whenever a particle simultaneously moves radially ($\\dot{r} \\neq 0$) and rotates ($\\dot{\\theta} \\neq 0$).',
        },
      ],
    },
    visualExplanation: {
      description:
        'A particle moving outward ($\\dot{r} > 0$) on a rotating path experiences both inward centripetal acceleration $-r\\dot{\\theta}^2\\hat{r}$ and transverse Coriolis acceleration $2\\dot{r}\\dot{\\theta}\\hat{\\theta}$.',
      diagram: {
        kind: 'polar-noncircular-coriolis',
        caption: 'Polar velocity and acceleration components on a non-circular path highlighting the Coriolis term 2 ṙ θ̇ θ̂.',
      },
    },
    workedExample: {
      title: 'Sliding Collar on a Rotating Rod',
      problem:
        'A collar slides outward along a spinning arm at constant radial speed $\\dot{r} = 1.5\\text{ m/s}$ ($\\ddot{r} = 0$) while the arm rotates at constant $\\dot{\\theta} = 4.0\\text{ rad/s}$ ($\\ddot{\\theta} = 0$). At $r = 0.60\\text{ m}$, find the radial and transverse components of velocity and acceleration.',
      given: ['r = 0.60\\text{ m}', '\\dot{r} = 1.5\\text{ m/s}', '\\ddot{r} = 0', '\\dot{\\theta} = 4.0\\text{ rad/s}', '\\ddot{\\theta} = 0'],
      steps: [
        {
          explanation: 'Compute polar velocity components $v_r = \\dot{r}$ and $v_\\theta = r\\dot{\\theta}$.',
          math: 'v_r = 1.5\\text{ m/s}, \\quad v_\\theta = (0.60)(4.0) = 2.4\\text{ m/s} \\implies |\\vec{v}| = \\sqrt{1.5^2 + 2.4^2} \\approx 2.83\\text{ m/s}',
        },
        {
          explanation: 'Compute radial $a_r = \\ddot{r} - r\\dot{\\theta}^2$ and transverse $a_\\theta = r\\ddot{\\theta} + 2\\dot{r}\\dot{\\theta}$.',
          math: 'a_r = 0 - (0.60)(4.0)^2 = -9.6\\text{ m/s}^2, \\quad a_\\theta = 0 + 2(1.5)(4.0) = +12.0\\text{ m/s}^2',
        },
      ],
      answer: '$\\vec{v} = 1.5\\hat{r} + 2.4\\hat{\\theta}\\text{ m/s}$, $\\vec{a} = -9.6\\hat{r} + 12.0\\hat{\\theta}\\text{ m/s}^2$ (entirely due to centripetal and Coriolis terms!).',
    },
    simulationId: 'circular-central-coriolis',
    checkYourUnderstanding: {
      prompt: 'For a particle moving at constant angular rate ($\\ddot{\\theta} = 0$) with $\\dot{r} > 0$ and $\\dot{\\theta} > 0$, what causes the transverse acceleration $a_\\theta = 2\\dot{r}\\dot{\\theta}$?',
      options: [
        'Only radial acceleration $\\ddot{r}$',
        'Both the increase in $r\\dot{\\theta}$ and the rotation of $\\dot{r}\\hat{r}$ (Coriolis term)',
        'Gravitational attraction alone',
        'Centripetal acceleration $-r\\dot{\\theta}^2$',
      ],
      correctIndex: 1,
      explanation: 'Even with $\\ddot{\\theta} = 0$, growing $r$ increases $v_\\theta = r\\dot{\\theta}$ while rotating $\\hat{r}$ tilts $\\dot{r}\\hat{r}$ toward $\\hat{\\theta}$, doubling the effect to $2\\dot{r}\\dot{\\theta}$.',
    },
    keywords: ['4.6', 'non-circular', 'central planar motion', 'coriolis term', '2 rdot thetadot', 'polar acceleration'],
  },
  {
    id: 'example-4-4-spiral-motion',
    chapterId: 'circular-motion',
    order: 13,
    sectionNumber: 'Example 4.4',
    title: 'Spiral Motion',
    shortDescription:
      'Analyze an outward spiral r(t) = r₀ e^{kt} or linear Archimedes spiral r(t) = r₀ + v_r t with constant ω, evaluating all radial and Coriolis terms.',
    conceptIntro:
      'Spiral motion combines steady rotation $\\theta(t) = \\omega t$ with systematic radial growth $r(t)$—making it the canonical concrete illustration of non-circular polar kinematics from Section 4.6.',
    physicalInterpretation:
      'In an exponential spiral $r(t) = r_0 e^{kt}$ with constant $\\omega = \\dot{\\theta}$, all radial derivatives scale cleanly with $r(t)$: $\\dot{r} = k r$ and $\\ddot{r} = k^2 r$. That lets us see immediately how the net radial acceleration $(k^2 - \\omega^2)r$ reflects a tug-of-war between outward radial growth ($k^2 r$) and inward centripetal turning ($-\\omega^2 r$), while the transverse acceleration is purely the Coriolis term $2k\\omega r\\hat{\\theta}$.',
    mathematicalFormulation: {
      summary:
        'Substitute $r(t)$ and $\\theta(t) = \\omega t$ into the polar velocity and acceleration formulas.',
      equations: [
        {
          label: 'Exponential Spiral Velocity',
          latex: 'r(t) = r_0 e^{kt}, \\; \\theta = \\omega t \\implies \\vec{v}(t) = r(t)\\left(k\\hat{r} + \\omega\\hat{\\theta}\\right)',
          context: 'Velocity maintains a constant angle $\\arctan(\\omega/k)$ relative to $\\hat{r}$ (logarithmic spiral).',
        },
        {
          label: 'Exponential Spiral Acceleration',
          latex: '\\vec{a}(t) = r(t)\\left[(k^2 - \\omega^2)\\hat{r} + 2k\\omega\\hat{\\theta}\\right]',
          context: 'Note $a_r$ can be outward if $k > \\omega$ or inward if $\\omega > k$, while $a_\\theta = 2k\\omega r$ is pure Coriolis.',
        },
        {
          label: 'Linear (Archimedes) Spiral',
          latex: 'r(t) = r_0 + v_r t \\implies \\vec{a}(t) = -r(t)\\omega^2\\hat{r} + 2v_r\\omega\\hat{\\theta}',
          context: 'Since $\\ddot{r} = 0$ and $\\ddot{\\theta} = 0$, only centripetal and Coriolis terms remain.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Along an outward spiral, the path cuts successive circles obliquely while $\\vec{v}$ tilts outward from $\\hat{\\theta}$ and the Coriolis term $2\\dot{r}\\dot{\\theta}\\hat{\\theta}$ pushes transversely.',
      diagram: {
        kind: 'example-spiral-motion',
        caption: 'Example 4.4: Spiral trajectory showing tilted velocity v = ṙ r̂ + rω θ̂ and Coriolis acceleration 2ṙω θ̂.',
      },
    },
    workedExample: {
      title: 'Example 4.4: Particle on an Exponential Spiral r(t) = 0.50 e^{0.40 t}',
      problem:
        'A particle follows the spiral $r(t) = r_0 e^{kt}$ and $\\theta(t) = \\omega t$, with $r_0 = 0.50\\text{ m}$, $k = 0.40\\text{ s}^{-1}$, and $\\omega = 2.0\\text{ rad/s}$. At $t = 1.0\\text{ s}$ ($e^{0.40} \\approx 1.492$), compute $r$, $v_r$, $v_\\theta$, $a_r$, and the Coriolis acceleration $a_\\theta$.',
      given: ['r_0 = 0.50\\text{ m}', 'k = 0.40\\text{ s}^{-1}', '\\omega = 2.0\\text{ rad/s}', 't = 1.0\\text{ s}'],
      steps: [
        {
          explanation: 'Evaluate radius $r(1.0)$ and velocity components $v_r = kr$ and $v_\\theta = r\\omega$.',
          math: 'r = 0.50(1.492) = 0.746\\text{ m}, \\quad v_r = 0.40(0.746) = 0.298\\text{ m/s}, \\quad v_\\theta = 2.0(0.746) = 1.492\\text{ m/s}',
        },
        {
          explanation: 'Compute radial acceleration $(k^2 - \\omega^2)r$ and Coriolis acceleration $2k\\omega r$.',
          math: 'a_r = (0.40^2 - 2.0^2)(0.746) = (-3.84)(0.746) = -2.86\\text{ m/s}^2, \\quad a_\\theta = 2(0.40)(2.0)(0.746) = +1.19\\text{ m/s}^2',
        },
      ],
      answer: 'At $t = 1.0\\text{ s}$, $r = 0.746\\text{ m}$, $\\vec{v} = 0.298\\hat{r} + 1.492\\hat{\\theta}\\text{ m/s}$, and $\\vec{a} = -2.86\\hat{r} + 1.19\\hat{\\theta}\\text{ m/s}^2$.',
    },
    simulationId: 'circular-central-coriolis',
    checkYourUnderstanding: {
      prompt: 'For an Archimedes spiral $r(t) = r_0 + v_r t$ with constant $\\dot{\\theta} = \\omega > 0$ and outward speed $v_r > 0$, what is the transverse acceleration $a_\\theta$?',
      options: [
        'Zero, because $\\omega$ is constant',
        '$2 v_r \\omega$ (constant Coriolis acceleration)',
        '$-r\\omega^2$',
        '$v_r \\omega^2 t$',
      ],
      correctIndex: 1,
      explanation: 'Even though $\\ddot{\\theta} = 0$, the Coriolis term $2\\dot{r}\\dot{\\theta} = 2v_r\\omega$ stays nonzero and constant.',
    },
    keywords: ['Example 4.4', 'spiral motion', 'exponential spiral', 'Archimedes spiral', 'coriolis'],
  },
];
