import type { PracticeQuestion } from '../../../../types/physics';

export const ORBITAL_MECHANICS_EXERCISES: PracticeQuestion[] = [
  {
    id: 'orb-q1',
    chapterId: 'orbital-mechanics',
    topicId: 'kepler-two-body',
    difficulty: 'Easy',
    type: 'diagram',
    diagram: {
      kind: 'orb-two-body-barycenter',
      title: 'Binary Two-Body System Around Barycenter CM',
    },
    prompt:
      'In the diagram, two stars with masses $m_1 = 3.0\\,M_\\odot$ and $m_2 = 1.0\\,M_\\odot$ are separated by $d = 12.0\\text{ AU}$. How far (in AU) does the heavier star $m_1$ orbit from the stationary barycenter CM?',
    numericAnswer: 3.0,
    numericTolerance: 0.05,
    unit: 'AU',
    explanation:
      'By the barycentric lever condition $m_1 r_1 = m_2 r_2$ with $r_1 + r_2 = d$, $r_1 = \\frac{m_2}{m_1 + m_2} d = \\frac{1.0}{4.0}\\times 12.0 = 3.0\\text{ AU}$.',
  },
  {
    id: 'orb-q2',
    chapterId: 'orbital-mechanics',
    topicId: 'kepler-one-body-reduction',
    difficulty: 'Easy',
    type: 'numerical',
    prompt:
      'A double-planet system consists of masses $m_1 = 6.0\\times 10^{24}\\text{ kg}$ and $m_2 = 3.0\\times 10^{24}\\text{ kg}$. Compute the equivalent reduced mass $\\mu$ in units of $10^{24}\\text{ kg}$.',
    numericAnswer: 2.0,
    numericTolerance: 0.05,
    unit: '10²⁴ kg',
    explanation:
      'Reduced mass is $\\mu = \\frac{m_1 m_2}{m_1 + m_2} = \\frac{(6.0)(3.0)}{6.0 + 3.0}\\times 10^{24} = 2.0\\times 10^{24}\\text{ kg}$.',
  },
  {
    id: 'orb-q3',
    chapterId: 'orbital-mechanics',
    topicId: 'kepler-first-law',
    difficulty: 'Easy',
    type: 'true-false',
    prompt:
      'True or False: In a Keplerian ellipse around the Sun, the Sun occupies one geometric focus while the second focus contains no gravitating body.',
    options: ['True', 'False'],
    correctOptionIndex: 0,
    explanation:
      'True. The inverse-square conic solution $r(\\theta) = p/(1 + e\\cos\\theta)$ places the attracting focus at $F_1$ while $F_2$ remains geometrically empty.',
  },
  {
    id: 'orb-q4',
    chapterId: 'orbital-mechanics',
    topicId: 'kepler-second-law',
    difficulty: 'Easy',
    type: 'numerical',
    prompt:
      'A comet passes perihelion at $r_p = 0.50\\text{ AU}$ with speed $v_p = 60.0\\text{ km/s}$. Calculate its aphelion speed in $\\text{km/s}$ when it reaches $r_a = 3.00\\text{ AU}$.',
    numericAnswer: 10.0,
    numericTolerance: 0.2,
    unit: 'km/s',
    explanation:
      'Conservation of angular momentum at the apsides yields $r_p v_p = r_a v_a \\implies v_a = (0.50/3.00)\\times 60.0 = 10.0\\text{ km/s}$.',
  },
  {
    id: 'orb-q5',
    chapterId: 'orbital-mechanics',
    topicId: 'kepler-third-law',
    difficulty: 'Easy',
    type: 'numerical',
    prompt:
      'An asteroid orbits the Sun in a bound ellipse with semi-major axis $a = 4.00\\text{ AU}$. Using Kepler’s Third Law in solar units ($T_{\\text{yr}}^2 = a_{\\text{AU}}^3$), find its orbital period in Earth years.',
    numericAnswer: 8.0,
    numericTolerance: 0.05,
    unit: 'yr',
    explanation:
      '$T = a^{3/2} = (4.00)^{3/2} = (\\sqrt{4})^3 = 8.0\\text{ yr}$.',
  },
  {
    id: 'orb-q6',
    chapterId: 'orbital-mechanics',
    topicId: 'kepler-elliptical-orbits',
    difficulty: 'Medium',
    type: 'numerical',
    prompt:
      'A spacecraft orbits Mars with periapsis radius $r_p = 4{,}000\\text{ km}$ and apoapsis radius $r_a = 12{,}000\\text{ km}$. Compute its orbital eccentricity $e$.',
    numericAnswer: 0.5,
    numericTolerance: 0.02,
    unit: 'dimensionless',
    explanation:
      'Eccentricity is $e = \\frac{r_a - r_p}{r_a + r_p} = \\frac{12{,}000 - 4{,}000}{16{,}000} = 0.50$.',
  },
  {
    id: 'orb-q7',
    chapterId: 'orbital-mechanics',
    topicId: 'kepler-parabolic-orbits',
    difficulty: 'Medium',
    type: 'conceptual',
    prompt:
      'A comet approaches the Sun on an exact parabolic trajectory ($e = 1$). Which statement holds true everywhere along its flight?',
    options: [
      'Its orbital speed stays equal to local circular speed $v_c$',
      'Its total mechanical energy is identically zero ($K + U = 0$) and speed equals local escape speed $\\sqrt{2GM/r}$',
      'Its eccentricity increases as it passes perihelion',
      'It eventually settles into a circular orbit without braking',
    ],
    correctOptionIndex: 1,
    explanation:
      'The $e = 1$ parabolic boundary separates bound ($E < 0$) and hyperbolic ($E > 0$) motion, corresponding strictly to $E = 0$ and $v = v_{\\text{esc}}$.',
  },
  {
    id: 'orb-q8',
    chapterId: 'orbital-mechanics',
    topicId: 'kepler-hyperbolic-orbits',
    difficulty: 'Medium',
    type: 'numerical',
    prompt:
      'An interstellar probe escapes a planet on a hyperbolic trajectory with eccentricity $e = 2.0$. Using $\\sin(\\delta/2) = 1/e$, find its total hyperbolic deflection turn angle $\\delta$ in degrees.',
    numericAnswer: 60.0,
    numericTolerance: 0.5,
    unit: 'deg',
    explanation:
      '$\\sin(\\delta/2) = 1/2.0 = 0.5 \\implies \\delta/2 = 30^\\circ \\implies \\delta = 60.0^\\circ$.',
  },
  {
    id: 'orb-q9',
    chapterId: 'orbital-mechanics',
    topicId: 'kepler-orbital-energy',
    difficulty: 'Medium',
    type: 'multiple-choice',
    prompt:
      'Two satellites of equal mass orbit Earth: Satellite 1 in a circular orbit of radius $r = 10{,}000\\text{ km}$, and Satellite 2 in an ellipse with $r_p = 7{,}000\\text{ km}$ and $r_a = 13{,}000\\text{ km}$. Which has greater total mechanical energy?',
    options: [
      'Satellite 1 has higher energy',
      'Satellite 2 has higher energy',
      'They have identical total mechanical energy because both share $a = 10{,}000\\text{ km}$',
      'Energy cannot be compared without inclination',
    ],
    correctOptionIndex: 2,
    explanation:
      'Orbital energy $E = -GMm/(2a)$ depends exclusively on semi-major axis $a$; since $(7{,}000+13{,}000)/2 = 10{,}000\\text{ km}$, both energies are identical.',
  },
  {
    id: 'orb-q10',
    chapterId: 'orbital-mechanics',
    topicId: 'kepler-escape-velocity',
    difficulty: 'Medium',
    type: 'numerical',
    prompt:
      'A satellite moves in a circular orbit with speed $v_c = 6.00\\text{ km/s}$. What minimum speed in $\\text{km/s}$ must a tangential burn reach at that exact radius to escape to infinity?',
    numericAnswer: 8.49,
    numericTolerance: 0.08,
    unit: 'km/s',
    explanation:
      '$v_{\\text{esc}} = \\sqrt{2}\\,v_c = 1.4142 \\times 6.00 \\approx 8.49\\text{ km/s}$.',
  },
  {
    id: 'orb-q11',
    chapterId: 'orbital-mechanics',
    topicId: 'kepler-circular-velocity',
    difficulty: 'Medium',
    type: 'numerical',
    prompt:
      'An orbital station circles a moon in an orbit where the gravitational parameter is $\\mu = 4{,}900\\text{ km}^3/\\text{s}^2$ at radius $r = 1{,}600\\text{ km}$. Compute its circular orbital speed $v_c$ in $\\text{km/s}$.',
    numericAnswer: 1.75,
    numericTolerance: 0.03,
    unit: 'km/s',
    explanation:
      '$v_c = \\sqrt{\\mu/r} = \\sqrt{4{,}900 / 1{,}600} = 70 / 40 = 1.75\\text{ km/s}$.',
  },
  {
    id: 'orb-q12',
    chapterId: 'orbital-mechanics',
    topicId: 'kepler-orbital-period',
    difficulty: 'Medium',
    type: 'conceptual',
    prompt:
      'If a satellite’s circular orbital radius around a planet is quadrupled ($r \\to 4r$), by what factor does its orbital period $T$ increase?',
    options: ['2×', '4×', '8×', '16×'],
    correctOptionIndex: 2,
    explanation:
      'Since $T \\propto a^{3/2}$, multiplying $a$ by $4$ multiplies $T$ by $4^{3/2} = 8$.',
  },
  {
    id: 'orb-q13',
    chapterId: 'orbital-mechanics',
    topicId: 'kepler-vis-viva-equation',
    difficulty: 'Medium',
    type: 'numerical',
    prompt:
      'Using scaled planetary units where $\\mu = 12.0\\text{ km}^3/\\text{s}^2$, a probe orbits on an ellipse of semi-major axis $a = 3.0\\text{ km}$ and currently passes radius $r = 2.0\\text{ km}$. Apply the vis-viva equation to compute its speed $v$ in $\\text{km/s}$.',
    numericAnswer: 2.83,
    numericTolerance: 0.05,
    unit: 'km/s',
    explanation:
      '$v = \\sqrt{12.0\\,(2/2.0 - 1/3.0)} = \\sqrt{12.0 \\times (2/3)} = \\sqrt{8.0} \\approx 2.83\\text{ km/s}$.',
  },
  {
    id: 'orb-q14',
    chapterId: 'orbital-mechanics',
    topicId: 'kepler-geostationary-orbits',
    difficulty: 'Hard',
    type: 'multiple-choice',
    prompt:
      'Suppose a newly discovered exoplanet has Earth’s exact mass $M_E$, but rotates once every $3.0\\text{ hours}$ instead of $24\\text{ hours}$. How does its synchronous geostationary orbital radius compare to Earth’s $r_{\\text{GEO},E}$?',
    options: [
      'Larger by $8^{1/3} = 2$',
      'Smaller by $8^{2/3} = 4$',
      'Smaller by a factor of $4$ ($r_{\\text{GEO}} = r_{\\text{GEO},E}/4$)',
      'Unchanged',
    ],
    correctOptionIndex: 2,
    explanation:
      'Since $r_{\\text{GEO}} \\propto T_{\\text{rot}}^{2/3}$, shrinking $T_{\\text{rot}}$ by a factor of $8$ shrinks $r_{\\text{GEO}}$ by $8^{2/3} = 4$.',
  },
  {
    id: 'orb-q15',
    chapterId: 'orbital-mechanics',
    topicId: 'kepler-satellite-motion',
    difficulty: 'Hard',
    type: 'numerical',
    prompt:
      'A circular weather satellite orbits Earth with period $T_{\\text{orb}} = 120\\text{ min}$ while Earth’s sidereal day is $T_{\\text{sid}} = 1{,}440\\text{ min}$. By how many degrees of longitude does its sub-satellite ground track shift westward per orbit?',
    numericAnswer: 30.0,
    numericTolerance: 0.3,
    unit: 'deg',
    explanation:
      'Earth rotates eastward by $\\Delta\\lambda = 360^\\circ (T_{\\text{orb}}/T_{\\text{sid}}) = 360^\\circ (120 / 1{,}440) = 30.0^\\circ$ during each revolution.',
  },
  {
    id: 'orb-q16',
    chapterId: 'orbital-mechanics',
    topicId: 'kepler-orbital-transfer',
    difficulty: 'Hard',
    type: 'diagram',
    diagram: {
      kind: 'orb-hohmann-transfer',
      title: 'Hohmann Transfer Between Circular Orbits r₁ and r₂',
    },
    prompt:
      'In the transfer diagram, a spacecraft moves from a circular orbit of radius $r_1 = 8{,}000\\text{ km}$ to a higher circular orbit of radius $r_2 = 32{,}000\\text{ km}$. Compute the semi-major axis $a_{\\text{tx}}$ of the transfer ellipse in kilometers.',
    numericAnswer: 20000,
    numericTolerance: 50,
    unit: 'km',
    explanation:
      'The transfer ellipse touches $r_1$ at periapsis and $r_2$ at apoapsis, so $a_{\\text{tx}} = \\frac{r_1 + r_2}{2} = \\frac{8{,}000 + 32{,}000}{2} = 20{,}000\\text{ km}$.',
  },
  {
    id: 'orb-q17',
    chapterId: 'orbital-mechanics',
    topicId: 'kepler-restricted-three-body',
    difficulty: 'Hard',
    type: 'conceptual',
    prompt:
      'In the normalized Circular Restricted Three-Body Problem, a spacecraft has Jacobi constant $C_J$ high enough that its zero-velocity surface encloses a closed lobe around the secondary planet with no neck opening toward the primary. What can the spacecraft do?',
    options: [
      'Escape freely to the primary star without using engines',
      'Remain gravitationally bound inside the secondary’s Hill sphere until $\\Delta v$ lowers $C_J$',
      'Visit both $L_4$ and $L_5$ along zero-cost highways',
      'Exceed the speed of light near $L_1$',
    ],
    correctOptionIndex: 1,
    explanation:
      'Because $v^2 = 2\\Omega(x,y) - C_J \\ge 0$, high $C_J$ traps the spacecraft inside a forbidden-zone boundary until an engine burn lowers $C_J$ below the $L_1$ bottleneck.',
  },
  {
    id: 'orb-q18',
    chapterId: 'orbital-mechanics',
    topicId: 'kepler-lagrange-points',
    difficulty: 'Hard',
    type: 'diagram',
    diagram: {
      kind: 'orb-lagrange-points-map',
      title: 'Equilibrium Points L₁–L₅ in the Corotating Frame',
    },
    prompt:
      'Referring to the Lagrange map, the James Webb Space Telescope (JWST) orbits near $L_2$ roughly $1.50\\times 10^6\\text{ km}$ beyond Earth along the Sun–Earth line ($\mu = 3.00\\times 10^{-6}$). Which point sits in a dynamically stable Coriolis-trapped hilltop region without requiring constant thruster station-keeping?',
    options: [
      '$L_1$ between Sun and Earth',
      '$L_2$ behind Earth’s nightside',
      '$L_3$ opposite Earth behind the Sun',
      '$L_4$ and $L_5$ forming $60^\\circ$ equilateral triangles with Sun and Earth',
    ],
    correctOptionIndex: 3,
    explanation:
      'All three collinear points ($L_1, L_2, L_3$) are unstable saddles; only $L_4$ and $L_5$ achieve linear stability when $27\\mu(1-\\mu) < 1$.',
  },
  {
    id: 'orb-q19',
    chapterId: 'orbital-mechanics',
    topicId: 'kepler-tidal-forces',
    difficulty: 'Hard',
    type: 'numerical',
    prompt:
      'A moon orbiting a host planet is moved inward from orbital distance $r_0$ to $r_0 / 3$. By what factor does the differential tidal stretching acceleration $\\Delta g_{\\text{tidal}}$ across the moon multiply?',
    numericAnswer: 27,
    numericTolerance: 0.2,
    unit: '×',
    explanation:
      'Because tidal acceleration scales as $\\Delta g = 2GMR / r^3$, dividing $r$ by $3$ increases tidal stretching by $3^3 = 27$.',
  },
  {
    id: 'orb-q20',
    chapterId: 'orbital-mechanics',
    topicId: 'kepler-orbital-precession',
    difficulty: 'Hard',
    type: 'multiple-choice',
    prompt:
      'Why does Mercury’s perihelion precess forward by $+42.98^{\\prime\\prime}$ per century beyond Newtonian planetary tugs, whereas a pure point-mass $1/r^2$ inverse-square orbit has zero precession?',
    options: [
      'Solar wind pushes Mercury backward',
      'General relativity introduces an effective $-1/r^4$ curvature correction that slightly lowers $\\omega_r / \\omega_\\theta$ below $1$',
      'Kepler’s second law fails for Mercury',
      'Mercury’s eccentricity equals exactly $1$',
    ],
    correctOptionIndex: 1,
    explanation:
      'By Bertrand’s theorem, only exact $1/r^2$ keeps $\\omega_r/\\omega_\\theta = 1$; Einstein’s relativistic $-1/r^4$ term lowers radial frequency slightly so each perihelion occurs a bit past $2\\pi$.',
  },
];
