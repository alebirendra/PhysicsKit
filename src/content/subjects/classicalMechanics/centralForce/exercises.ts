import type { PracticeQuestion } from '../../../../types/physics';

export const CENTRAL_FORCE_EXERCISES: PracticeQuestion[] = [
  {
    id: 'cforce-q1',
    chapterId: 'central-force-motion',
    topicId: 'definition-of-central-forces',
    difficulty: 'Easy',
    type: 'multiple-choice',
    prompt:
      'Which condition completely defines a central force $\\vec{F}(\\vec{r})$ centered at the origin $O$?',
    options: [
      'It has constant magnitude everywhere in space',
      'It always points along $\\hat{\\mathbf{r}}$ and its radial factor $f(r)$ depends solely on distance $r$',
      'It always points perpendicular to the instantaneous velocity vector',
      'It points parallel to the $z$-axis with magnitude proportional to $1/z^2$',
    ],
    correctOptionIndex: 1,
    explanation:
      'By definition, $\\vec{F}(\\vec{r}) = f(r)\\,\\hat{\\mathbf{r}}$: the force vector is strictly radial and spherically symmetric.',
  },
  {
    id: 'cforce-q2',
    chapterId: 'central-force-motion',
    topicId: 'properties-of-central-force-motion',
    difficulty: 'Easy',
    type: 'numerical',
    prompt:
      'A binary system consists of two stars with masses $m_1 = 3.0\\text{ kg}$ and $m_2 = 6.0\\text{ kg}$ (scaled lab analog). Compute the equivalent reduced mass $\\mu$ in kilograms.',
    numericAnswer: 2.0,
    numericTolerance: 0.05,
    unit: 'kg',
    explanation:
      'Reduced mass is $\\mu = \\frac{m_1 m_2}{m_1 + m_2} = \\frac{(3.0)(6.0)}{3.0 + 6.0} = \\frac{18}{9} = 2.0\\text{ kg}$.',
  },
  {
    id: 'cforce-q3',
    chapterId: 'central-force-motion',
    topicId: 'planar-nature-central-motion',
    difficulty: 'Easy',
    type: 'true-false',
    prompt:
      'True or False: Because angular momentum $\\vec{L} = \\vec{r} \\times \\vec{p}$ is constant in both magnitude and direction under any central force, the trajectory can never leave the fixed plane $\\vec{r} \\cdot \\vec{L} = 0$.',
    options: ['True', 'False'],
    correctOptionIndex: 0,
    explanation:
      'True. Since $\\vec{r} \\cdot (\\vec{r} \\times \\vec{p}) = 0$ identically and $\\vec{L}$ never changes direction, $\\vec{r}(t)$ stays forever perpendicular to $\\vec{L}$.',
  },
  {
    id: 'cforce-q4',
    chapterId: 'central-force-motion',
    topicId: 'areal-velocity-kepler',
    difficulty: 'Easy',
    type: 'conceptual',
    prompt:
      'Why does Kepler’s Equal-Areas Law ($dA/dt = \\text{const}$) apply equally well to an electrostatic hyperbola or a harmonic ellipse as to planetary gravity?',
    options: [
      'Because every central force produces the same $1/r^2$ potential',
      'Because areal velocity equals $L/(2m)$, which stays constant whenever net torque $\\vec{r} \\times \\vec{F} = \\vec{0}$',
      'Because mechanical energy is always negative',
      'Because speed $v$ stays constant along every central orbit',
    ],
    correctOptionIndex: 1,
    explanation:
      'Equal areas in equal times relies purely on conservation of angular momentum $L$, which holds for every central force regardless of the radial exponent.',
  },
  {
    id: 'cforce-q5',
    chapterId: 'central-force-motion',
    topicId: 'areal-velocity-kepler',
    difficulty: 'Medium',
    type: 'diagram',
    diagram: {
      kind: 'cf-areal-sweep',
      title: 'Periapsis vs. Apoapsis Equal-Area Sectors',
    },
    prompt:
      'In the diagram, a $2.0\\text{ kg}$ probe orbits a force center with periapsis radius $r_p = 2.0\\text{ m}$ and periapsis speed $v_p = 9.0\\text{ m/s}$ (velocity perpendicular to $\\vec{r}_p$). Compute the probe’s constant areal velocity $dA/dt$ in $\\text{m}^2/\\text{s}$.',
    numericAnswer: 9.0,
    numericTolerance: 0.1,
    unit: 'm²/s',
    explanation:
      'Angular momentum is $L = m r_p v_p = (2.0)(2.0)(9.0) = 36\\text{ kg}\\cdot\\text{m}^2/\\text{s}$, so $dA/dt = L/(2m) = 36 / 4.0 = 9.0\\text{ m}^2/\\text{s}$.',
  },
  {
    id: 'cforce-q6',
    chapterId: 'central-force-motion',
    topicId: 'central-conservation-angular-momentum',
    difficulty: 'Medium',
    type: 'numerical',
    prompt:
      'A comet has periapsis distance $r_p = 1.2\\text{ AU}$ where its speed is $45\\text{ km/s}$. What is its transverse speed in $\\text{km/s}$ at apoapsis distance $r_a = 3.6\\text{ AU}$?',
    numericAnswer: 15.0,
    numericTolerance: 0.2,
    unit: 'km/s',
    explanation:
      'At both apsides velocity is purely transverse, so $r_p v_p = r_a v_a \\implies v_a = (1.2 / 3.6)\\times 45 = 15.0\\text{ km/s}$.',
  },
  {
    id: 'cforce-q7',
    chapterId: 'central-force-motion',
    topicId: 'central-effective-potential',
    difficulty: 'Medium',
    type: 'numerical',
    prompt:
      'A $1.0\\text{ kg}$ particle with $L = 3.0\\text{ kg}\\cdot\\text{m}^2/\\text{s}$ moves in $U(r) = -9.0/r\\text{ J}$. Evaluate the effective potential $U_{\\text{eff}}(r)$ in Joules at radius $r = 1.0\\text{ m}$.',
    numericAnswer: -4.5,
    numericTolerance: 0.1,
    unit: 'J',
    explanation:
      '$U_{\\text{eff}}(1.0) = -9.0/1.0 + \\frac{3.0^2}{2(1.0)(1.0)^2} = -9.0 + 4.5 = -4.5\\text{ J}$.',
  },
  {
    id: 'cforce-q8',
    chapterId: 'central-force-motion',
    topicId: 'radial-equation-of-motion',
    difficulty: 'Medium',
    type: 'multiple-choice',
    prompt:
      'In the radial equation of motion $m\\ddot{r} = f(r) + L^2/(mr^3)$, what happens to radial motion at an instant when the true attractive pull $|f(r)|$ is weaker than $L^2/(mr^3)$?',
    options: [
      'The particle accelerates radially outward ($\\ddot{r} > 0$)',
      'The particle spirals immediately into $r = 0$',
      'Angular momentum $L$ decreases until balance is restored',
      'Radial velocity stays zero forever',
    ],
    correctOptionIndex: 0,
    explanation:
      'Since $f(r) < 0$ and $|f(r)| < L^2/(mr^3)$, the net sum $f(r) + L^2/(mr^3)$ is positive, producing outward radial acceleration $\\ddot{r} > 0$.',
  },
  {
    id: 'cforce-q9',
    chapterId: 'central-force-motion',
    topicId: 'circular-orbits-central',
    difficulty: 'Medium',
    type: 'numerical',
    prompt:
      'A $1.0\\text{ kg}$ particle orbits in an attractive force $f(r) = -12/r^2\\text{ N}$ ($k = 12\\text{ N}\\cdot\\text{m}^2$) with angular momentum $L = 6.0\\text{ kg}\\cdot\\text{m}^2/\\text{s}$. Compute the equilibrium circular orbit radius $r_0$ in meters.',
    numericAnswer: 3.0,
    numericTolerance: 0.05,
    unit: 'm',
    explanation:
      'Balancing inward pull and centrifugal term gives $k/r_0^2 = L^2/(m r_0^3) \\implies r_0 = L^2/(mk) = 36 / (1.0 \\times 12) = 3.0\\text{ m}$.',
  },
  {
    id: 'cforce-q10',
    chapterId: 'central-force-motion',
    topicId: 'stability-of-circular-orbits',
    difficulty: 'Medium',
    type: 'diagram',
    diagram: {
      kind: 'cf-ueff-stability-curve',
      title: 'Effective Potential Curvature Test at r₀',
    },
    prompt:
      'The diagram plots $U_{\\text{eff}}(r)$ for an attractive power-law force $f(r) = -k r^n$ with $n = -2.0$. At the minimum $r_0$, what is the radial-to-orbital frequency ratio $\\omega_r / \\omega_\\theta = \\sqrt{n + 3}$?',
    numericAnswer: 1.0,
    numericTolerance: 0.05,
    unit: 'dimensionless',
    explanation:
      'For $n = -2$, $\\omega_r/\\omega_\\theta = \\sqrt{-2 + 3} = \\sqrt{1} = 1.0$, confirming that one radial oscillation matches one full angular orbit.',
  },
  {
    id: 'cforce-q11',
    chapterId: 'central-force-motion',
    topicId: 'binets-equation',
    difficulty: 'Hard',
    type: 'multiple-choice',
    prompt:
      'Using Binet’s equation $u\'\' + u = -\\frac{m}{L^2 u^2} f(1/u)$, which central force law $f(r)$ produces a circular orbit passing directly through the force center $r(\\theta) = D\\cos\\theta$ ($u = \\sec\\theta / D$)?',
    options: [
      '$f(r) \\propto -1/r^2$',
      '$f(r) \\propto -1/r^3$',
      '$f(r) \\propto -1/r^5$',
      '$f(r) \\propto -r$',
    ],
    correctOptionIndex: 2,
    explanation:
      'For $u = \\sec\\theta / D$, $u\'\' + u = 2\\sec^3\\theta / D = 2 D^2 u^3$, so $f(1/u) = -(L^2 u^2/m)(2 D^2 u^3) \\propto -u^5 = -1/r^5$.',
  },
  {
    id: 'cforce-q12',
    chapterId: 'central-force-motion',
    topicId: 'inverse-square-central-force',
    difficulty: 'Hard',
    type: 'numerical',
    prompt:
      'An inverse-square orbit has semi-latus rectum $p = 3.0\\text{ m}$ and eccentricity $e = 0.50$. Compute its apoapsis radius $r_a = p/(1-e)$ in meters.',
    numericAnswer: 6.0,
    numericTolerance: 0.05,
    unit: 'm',
    explanation:
      'With $r(\\theta) = p/(1 + e\\cos\\theta)$, maximum radius occurs at $\\theta = \\pi$: $r_a = 3.0 / (1 - 0.50) = 6.0\\text{ m}$.',
  },
  {
    id: 'cforce-q13',
    chapterId: 'central-force-motion',
    topicId: 'inverse-cube-central-force',
    difficulty: 'Hard',
    type: 'numerical',
    prompt:
      'A $2.0\\text{ kg}$ particle moves in an attractive inverse-cube field $f(r) = -32.0/r^3\\text{ N}$ ($k = 32.0\\text{ N}\\cdot\\text{m}^3$). What is the minimum critical angular momentum $L_{\\text{crit}} = \\sqrt{mk}$ in $\\text{kg}\\cdot\\text{m}^2/\\text{s}$ required to prevent inward spiral collapse?',
    numericAnswer: 8.0,
    numericTolerance: 0.1,
    unit: 'kg·m²/s',
    explanation:
      'Inward plunge occurs whenever $\\beta^2 = 1 - mk/L^2 < 0$, so the threshold is $L_{\\text{crit}} = \\sqrt{(2.0)(32.0)} = \\sqrt{64} = 8.0\\text{ kg}\\cdot\\text{m}^2/\\text{s}$.',
  },
  {
    id: 'cforce-q14',
    chapterId: 'central-force-motion',
    topicId: 'bertrands-theorem',
    difficulty: 'Hard',
    type: 'conceptual',
    prompt:
      'An astronomer observes a star orbiting a galaxy’s core in a non-closing rosette whose periapsis advances by $+60^\\circ$ every revolution. What does Bertrand’s theorem imply about the effective force law?',
    options: [
      'The core must exert an exact point-mass $1/r^2$ gravitational pull',
      'The force exponent deviates from $n = -2$ and $n = +1$, such as an extended halo mass distribution',
      'Angular momentum is increasing on every revolution',
      'The star is on an unbound hyperbolic trajectory',
    ],
    correctOptionIndex: 1,
    explanation:
      'By Bertrand’s theorem, only pure $-k/r^2$ ($n=-2$) and $-kr$ ($n=+1$) force laws yield strictly closed bound orbits; any precession signals a different radial potential.',
  },
  {
    id: 'cforce-q15',
    chapterId: 'central-force-motion',
    topicId: 'scattering-in-central-potentials',
    difficulty: 'Hard',
    type: 'diagram',
    diagram: {
      kind: 'cf-rutherford-impact',
      title: 'Hyperbolic Coulomb/Rutherford Deflection',
    },
    prompt:
      'In the scattering diagram, a particle with kinetic energy $E = 3.0\\text{ J}$ enters a repulsive inverse-square field ($k = 12.0\\text{ N}\\cdot\\text{m}^2$) at impact parameter $b = 2.0\\text{ m}$. Calculate its deflection angle $\\theta_{\\text{scat}}$ in degrees using $\\tan(\\theta_{\\text{scat}}/2) = k/(2Eb)$.',
    numericAnswer: 90.0,
    numericTolerance: 0.5,
    unit: 'deg',
    explanation:
      '$\\tan(\\theta_{\\text{scat}}/2) = \\frac{12.0}{2(3.0)(2.0)} = 1.0 \\implies \\theta_{\\text{scat}}/2 = 45^\\circ \\implies \\theta_{\\text{scat}} = 90.0^\\circ$.',
  },
];
