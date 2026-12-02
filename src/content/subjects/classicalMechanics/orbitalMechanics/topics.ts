import type { TopicItem } from '../../../../types/physics';

export const ORBITAL_MECHANICS_TOPICS: TopicItem[] = [
  {
    id: 'kepler-two-body',
    chapterId: 'orbital-mechanics',
    order: 1,
    sectionNumber: '17.1',
    title: 'Two-body problem',
    shortDescription:
      'Two gravitationally bound masses orbit their shared center of mass under equal-and-opposite mutual inverse-square attraction.',
    conceptIntro:
      'In reality, a planet does not revolve around an infinitely anchored Sun—both bodies pull on one another with identical magnitude and accelerate simultaneously around their common barycenter.',
    physicalInterpretation:
      'Because internal gravitational forces cancel in pairs (F₁₂ = −F₂₁), total linear momentum P and total angular momentum L remain strictly conserved, allowing the six-coordinate two-body motion to separate cleanly into uniform center-of-mass drift plus relative motion.',
    mathematicalFormulation: {
      summary:
        'Writing Newton’s second law for both bodies introduces coupled radial equations linked through the relative vector r = r₂ − r₁.',
      equations: [
        {
          label: 'Coupled Two-Body Equations of Motion',
          latex: 'm_1\\ddot{\\vec{r}}_1 = +\\frac{G m_1 m_2}{r^3}\\,\\vec{r}, \\qquad m_2\\ddot{\\vec{r}}_2 = -\\frac{G m_1 m_2}{r^3}\\,\\vec{r}',
          context: 'r = r₂ − r₁ points from mass 1 to mass 2 with magnitude r = |r|.',
        },
        {
          label: 'Barycenter Position',
          latex: '\\vec{R}_{\\text{CM}} = \\frac{m_1\\vec{r}_1 + m_2\\vec{r}_2}{m_1 + m_2}, \\qquad \\ddot{\\vec{R}}_{\\text{CM}} = \\vec{0}',
          context: 'With no external forces, the center of mass coasts at constant velocity.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Two unequal masses M₁ and M₂ execute similar elliptical orbits of different sizes sharing a common focus at the stationary barycenter CM.',
      diagram: {
        kind: 'orb-two-body',
        caption: 'Binary two-body motion: heavier star m₁ traces a tight ellipse while lighter star m₂ traces a wider mirror ellipse about CM.',
      },
    },
    workedExample: {
      title: 'Locating the Earth–Moon Barycenter',
      problem:
        'The Earth ($m_1 = 5.97\\times 10^{24}\\text{ kg}$) and Moon ($m_2 = 7.35\\times 10^{22}\\text{ kg}$) are separated by $d = 3.84\\times 10^5\\text{ km}$. Find the distance $r_1$ from Earth’s center to the system barycenter.',
      given: ['m_1 = 5.97\\times 10^{24}\\text{ kg}', 'm_2 = 7.35\\times 10^{22}\\text{ kg}', 'd = 3.84\\times 10^5\\text{ km}'],
      steps: [
        {
          explanation: 'Use the barycentric lever rule $m_1 r_1 = m_2 r_2$ with $r_1 + r_2 = d$.',
          math: 'r_1 = \\frac{m_2}{m_1 + m_2}\\,d',
        },
        {
          explanation: 'Substitute the masses and separation distance.',
          math: 'r_1 = \\frac{7.35\\times 10^{22}}{6.0435\\times 10^{24}}\\times 3.84\\times 10^5\\text{ km} \\approx 4{,}670\\text{ km}',
        },
      ],
      answer: '$r_1 \\approx 4{,}670\\text{ km}$ from Earth’s center (about 73% of the way to Earth’s surface).',
    },
    simulationId: 'orb-two-body-kepler',
    checkYourUnderstanding: {
      prompt: 'In an isolated binary star system where m₁ = 4 m₂, how do their orbital speeds around the barycenter compare?',
      options: [
        'v₁ = 4 v₂',
        'v₂ = 4 v₁',
        'v₁ = v₂',
        'v₂ = 2 v₁',
      ],
      correctIndex: 1,
      explanation: 'In the CM frame, total momentum is zero (m₁ v₁ = m₂ v₂), so the lighter star moves 4 times faster at 4 times the barycentric radius.',
    },
    keywords: ['two-body problem', 'barycenter', 'center of mass', 'binary orbit', '17.1'],
  },
  {
    id: 'kepler-one-body-reduction',
    chapterId: 'orbital-mechanics',
    order: 2,
    sectionNumber: '17.2',
    title: 'Reduction to an equivalent one-body problem',
    shortDescription:
      'Subtracting the accelerations of two interacting bodies transforms the problem into a single fictitious particle of reduced mass μ orbiting a fixed total mass M.',
    conceptIntro:
      'Solving six coupled differential coordinates directly is cumbersome; shifting into the relative coordinate r = r₂ − r₁ collapses two moving bodies into an exact one-body central-force problem.',
    physicalInterpretation:
      'The relative trajectory r(t) obeys the equation of a single particle with reduced mass μ = m₁m₂/(m₁ + m₂) pulled toward a fixed origin of total mass M = m₁ + m₂, preserving exact energy and angular momentum in the center-of-mass frame.',
    mathematicalFormulation: {
      summary:
        'Subtracting r̈₁ from r̈₂ isolates relative acceleration r̈ in terms of reduced mass μ and standard gravitational parameter μ_grav = G(m₁ + m₂).',
      equations: [
        {
          label: 'Reduced Mass & Relative Equation',
          latex: '\\mu = \\frac{m_1 m_2}{m_1 + m_2}, \\qquad \\mu\\ddot{\\vec{r}} = -\\frac{G m_1 m_2}{r^2}\\,\\hat{\\mathbf{r}}',
          context: 'Dividing by μ produces r̈ = −G(m₁ + m₂)r̂ / r², independent of μ except for total mass.',
        },
        {
          label: 'Relative Energy & Angular Momentum',
          latex: 'E_{\\text{rel}} = \\frac{1}{2}\\mu\\dot{r}^2 + \\frac{L_{\\text{rel}}^2}{2\\mu r^2} - \\frac{Gm_1 m_2}{r}, \\qquad \\vec{L}_{\\text{rel}} = \\mu\\,\\vec{r}\\times\\dot{\\vec{r}}',
          context: 'Separating CM kinetic energy ½(m₁+m₂)V_CM² leaves pure central-force dynamics.',
        },
      ],
    },
    visualExplanation: {
      description:
        'A two-body binary pair on the left maps algebraically into a fixed central total mass M = m₁ + m₂ pulling a reduced-mass particle μ along relative vector r.',
      diagram: {
        kind: 'orb-one-body-reduction',
        caption: 'Equivalent one-body reduction replaces dual moving foci with a single stationary center M = m₁ + m₂ and reduced mass μ.',
      },
    },
    workedExample: {
      title: 'Reduced Mass of Equal-Mass Binary Stars',
      problem:
        'Two identical stars each of mass $m_1 = m_2 = M_\\odot$ orbit one another at separation $r$. Compute the reduced mass $\\mu$ and the effective central mass $M_{\\text{eff}}$ appearing in the relative acceleration equation.',
      given: ['m_1 = M_\\odot', 'm_2 = M_\\odot'],
      steps: [
        {
          explanation: 'Compute reduced mass $\\mu = m_1 m_2 / (m_1 + m_2)$.',
          math: '\\mu = \\frac{M_\\odot \\cdot M_\\odot}{M_\\odot + M_\\odot} = \\frac{1}{2}M_\\odot',
        },
        {
          explanation: 'Find total central mass $M_{\\text{eff}} = m_1 + m_2$ in $\\ddot{\\vec{r}} = -GM_{\\text{eff}}\\hat{\\mathbf{r}}/r^2$.',
          math: 'M_{\\text{eff}} = M_\\odot + M_\\odot = 2M_\\odot',
        },
      ],
      answer: '$\\mu = 0.5\\,M_\\odot$ and the effective central mass is $M_{\\text{eff}} = 2M_\\odot$.',
    },
    simulationId: 'orb-two-body-kepler',
    checkYourUnderstanding: {
      prompt: 'When m₁ ≫ m₂ (such as the Sun and a comet), what happens to the reduced mass μ?',
      options: [
        'μ approaches m₁',
        'μ approaches m₂',
        'μ approaches zero',
        'μ approaches (m₁ + m₂)/2',
      ],
      correctIndex: 1,
      explanation: 'Dividing top and bottom of m₁m₂/(m₁+m₂) by m₁ gives m₂/(1 + m₂/m₁) ≈ m₂, recovering the fixed-Sun approximation.',
    },
    keywords: ['reduced mass', 'one-body reduction', 'equivalent mass', 'relative coordinate', '17.2'],
  },
  {
    id: 'kepler-first-law',
    chapterId: 'orbital-mechanics',
    order: 3,
    sectionNumber: '17.3',
    title: "Kepler's first law",
    shortDescription:
      'Every bound gravitational orbit under the inverse-square law is an ellipse with the central mass (or system barycenter) situated at one focus.',
    conceptIntro:
      'Breaking two millennia of circular dogma, Johannes Kepler showed from Tycho Brahe’s Mars data that planetary paths are slightly elongated ellipses with the Sun offset from the geometric center.',
    physicalInterpretation:
      'Solving Binet’s equation for an inverse-square central force f(r) = −GMm/r² yields the general polar conic section r(θ) = p/(1 + e cos θ); bound orbits (0 ≤ e < 1) close into exact ellipses whose eccentricity e measures focal offset c = ae.',
    mathematicalFormulation: {
      summary:
        'The semi-latus rectum p = L²/(GMμ²) and eccentricity e determine the complete conic geometry in polar coordinates centered on the attracting focus.',
      equations: [
        {
          label: 'Polar Conic Equation (Law of Orbits)',
          latex: 'r(\\theta) = \\frac{p}{1 + e\\cos\\theta} = \\frac{a(1 - e^2)}{1 + e\\cos\\theta}',
          context: 'Bound elliptical orbits correspond to 0 ≤ e < 1, with θ = 0 at periapsis.',
        },
        {
          label: 'Conic Parameters from Physical Constants',
          latex: 'p = \\frac{L^2}{\\mu_{\\text{grav}}\\,m_{\\text{eff}}^2}, \\qquad e = \\sqrt{1 + \\frac{2\\varepsilon h^2}{\\mu_{\\text{grav}}^2}}',
          context: 'Specific angular momentum h = L/μ and specific energy ε = E/μ set e uniquely.',
        },
      ],
    },
    visualExplanation: {
      description:
        'An ellipse with semi-major axis a, semi-minor axis b, occupied focus F₁ at the Sun, empty focus F₂, and focal offset c = ae.',
      diagram: {
        kind: 'orb-kepler-first',
        caption: 'Kepler’s First Law: Sun occupies focus F₁ while F₂ remains empty; r₁ + r₂ = 2a everywhere on the ellipse.',
      },
    },
    workedExample: {
      title: 'Perihelion and Aphelion from Eccentricity',
      problem:
        'Halley’s Comet orbits the Sun with semi-major axis $a = 17.83\\text{ AU}$ and eccentricity $e = 0.967$. Calculate its perihelion distance $r_p$ and aphelion distance $r_a$.',
      given: ['a = 17.83\\text{ AU}', 'e = 0.967'],
      steps: [
        {
          explanation: 'Compute perihelion $r_p = a(1 - e)$.',
          math: 'r_p = 17.83(1 - 0.967) = 17.83(0.033) \\approx 0.588\\text{ AU}',
        },
        {
          explanation: 'Compute aphelion $r_a = a(1 + e)$.',
          math: 'r_a = 17.83(1 + 0.967) = 17.83(1.967) \\approx 35.07\\text{ AU}',
        },
      ],
      answer: '$r_p \\approx 0.59\\text{ AU}$ (inside Venus’s orbit) and $r_a \\approx 35.1\\text{ AU}$ (beyond Neptune).',
    },
    simulationId: 'orb-two-body-kepler',
    checkYourUnderstanding: {
      prompt: 'For a planetary ellipse with semi-major axis a and eccentricity e, what sits at the second geometric focus F₂?',
      options: [
        'The planet at aphelion',
        'Nothing—the second focus is mathematically empty space',
        'The system center of mass',
        'A companion Lagrange point',
      ],
      correctIndex: 1,
      explanation: 'In the one-body conic r(θ) = p/(1+e cos θ), the attracting body resides at focus F₁ while the conjugate focus F₂ is empty.',
    },
    keywords: ["kepler's first law", 'law of ellipses', 'focus', 'perihelion', 'aphelion', '17.3'],
  },
  {
    id: 'kepler-second-law',
    chapterId: 'orbital-mechanics',
    order: 4,
    sectionNumber: '17.4',
    title: "Kepler's second law",
    shortDescription:
      'The radius vector joining a planet to the Sun sweeps out equal orbital areas in equal intervals of time because gravitational torque about the Sun is identically zero.',
    conceptIntro:
      'As a comet plunges toward the Sun it whips through perihelion at blistering speed, yet out in the cold outer reaches it glides slowly—precisely balancing radius and speed so its area-sweep rate never changes.',
    physicalInterpretation:
      'Angular momentum L = r × p = μ r² θ̇ is conserved for any central force. Since the infinitesimal triangular area swept in dt is dA = ½ r² dθ, the areal velocity dA/dt = h/2 = L/(2μ) remains strictly invariant along the entire orbit.',
    mathematicalFormulation: {
      summary:
        'Connecting differential triangle area to specific angular momentum h = r²θ̇ turns angular momentum conservation directly into Kepler’s area law.',
      equations: [
        {
          label: 'Constant Areal Velocity',
          latex: '\\frac{dA}{dt} = \\frac{1}{2}r^2\\dot{\\theta} = \\frac{h}{2} = \\frac{L}{2\\mu} = \\text{const}',
          context: 'Valid along circles, ellipses, parabolas, and hyperbolas alike.',
        },
        {
          label: 'Apsidal Speed–Radius Product',
          latex: 'r_p v_p = r_a v_a = r v \\sin\\phi = h',
          context: 'At periapsis and apoapsis the flight-path angle is zero (φ = 90°), so v is purely transverse.',
        },
      ],
    },
    visualExplanation: {
      description:
        'A short wide triangular wedge swept near periapsis matches the exact area of a long narrow wedge swept near apoapsis during an identical time interval Δt.',
      diagram: {
        kind: 'orb-kepler-second',
        caption: 'Equal areas ΔA₁ = ΔA₂ swept over equal times Δt require faster transverse speed near periapsis.',
      },
    },
    workedExample: {
      title: 'Periapsis-to-Apoapsis Speed Ratio',
      problem:
        'An asteroid in an elliptical orbit has perihelion distance $r_p = 0.80\\text{ AU}$ where its speed is $v_p = 45.0\\text{ km/s}$, and aphelion distance $r_a = 3.20\\text{ AU}$. Find its aphelion speed $v_a$.',
      given: ['r_p = 0.80\\text{ AU}', 'v_p = 45.0\\text{ km/s}', 'r_a = 3.20\\text{ AU}'],
      steps: [
        {
          explanation: 'Equate specific angular momentum at the two apsides where $\\vec{v} \\perp \\vec{r}$.',
          math: 'r_p v_p = r_a v_a',
        },
        {
          explanation: 'Solve for $v_a$.',
          math: 'v_a = v_p\\,\\frac{r_p}{r_a} = 45.0\\times\\frac{0.80}{3.20} = 11.25\\text{ km/s}',
        },
      ],
      answer: '$v_a = 11.25\\text{ km/s}$ (four times slower at four times the distance).',
    },
    simulationId: 'orb-two-body-kepler',
    checkYourUnderstanding: {
      prompt: 'When an Earth satellite moves from perigee to apogee, how does its areal velocity dA/dt behave?',
      options: [
        'It decreases as 1/r',
        'It increases linearly with r',
        'It stays strictly constant throughout the orbit',
        'It doubles every half-orbit',
      ],
      correctIndex: 2,
      explanation: 'Gravitational attraction is central (zero torque), so h = r²θ̇ is conserved and dA/dt = h/2 never changes.',
    },
    keywords: ["kepler's second law", 'equal areas', 'areal velocity', 'angular momentum', '17.4'],
  },
  {
    id: 'kepler-third-law',
    chapterId: 'orbital-mechanics',
    order: 5,
    sectionNumber: '17.5',
    title: "Kepler's third law",
    shortDescription:
      'The square of a bound orbital period is strictly proportional to the cube of the semi-major axis, scaled inversely by total system mass G(m₁ + m₂).',
    conceptIntro:
      'Comparing orbital periods from Mercury to Neptune reveals an astonishing cosmic clockwork: doubling an orbit’s size multiplies its year by 2^(3/2) ≈ 2.83, independent of orbital eccentricity.',
    physicalInterpretation:
      'Integrating dA = (h/2)dt over one full ellipse of area πab immediately yields T = 2πab/h. Substituting b = a√(1−e²) and h = √(G(m₁+m₂)a(1−e²)) cancels eccentricity cleanly to give Newton’s exact mass-corrected harmonic law.',
    mathematicalFormulation: {
      summary:
        'Combining ellipse geometry Area = πab with areal velocity h/2 proves that orbital period depends only on semi-major axis a and total mass m₁ + m₂.',
      equations: [
        {
          label: 'Newton’s Exact Harmonic Law',
          latex: 'T^2 = \\frac{4\\pi^2}{G(m_1 + m_2)}\\,a^3',
          context: 'Measuring T and a in a binary system directly determines the sum of masses m₁ + m₂.',
        },
        {
          label: 'Solar-System Astronomical Units Form',
          latex: 'T_{\\text{yr}}^2 \\approx a_{\\text{AU}}^3 \\quad (m_1 \\gg m_2,\\; m_1 = 1\\,M_\\odot)',
          context: 'With Earth as baseline (1 yr, 1 AU), heliocentric periods scale cleanly with a^(3/2).',
        },
      ],
    },
    visualExplanation: {
      description:
        'A log-log plot of orbital period T against semi-major axis a aligns all solar-system planets and exoplanets along a straight line of slope 3/2.',
      diagram: {
        kind: 'orb-kepler-third',
        caption: 'Kepler’s Third Law: T² ∝ a³ holds universally regardless of eccentricity e, with slope determined by total mass M.',
      },
    },
    workedExample: {
      title: 'Weighing Jupiter via Callisto’s Orbit',
      problem:
        'Jupiter’s moon Callisto orbits at mean radius $a = 1.883\\times 10^9\\text{ m}$ with period $T = 16.69\\text{ days} = 1.442\\times 10^6\\text{ s}$. Estimate Jupiter’s mass $M_J$ (neglecting Callisto’s tiny mass).',
      given: ['a = 1.883\\times 10^9\\text{ m}', 'T = 1.442\\times 10^6\\text{ s}', 'G = 6.674\\times 10^{-11}\\text{ N}\\cdot\\text{m}^2/\\text{kg}^2'],
      steps: [
        {
          explanation: 'Rearrange Kepler’s third law to solve for central mass $M_J$.',
          math: 'M_J = \\frac{4\\pi^2 a^3}{G T^2}',
        },
        {
          explanation: 'Substitute numerical values.',
          math: 'M_J = \\frac{4\\pi^2 (1.883\\times 10^9)^3}{(6.674\\times 10^{-11})(1.442\\times 10^6)^2} \\approx 1.90\\times 10^{27}\\text{ kg}',
        },
      ],
      answer: '$M_J \\approx 1.90\\times 10^{27}\\text{ kg}$ (about 318 Earth masses).',
    },
    simulationId: 'orb-two-body-kepler',
    checkYourUnderstanding: {
      prompt: 'Planet A (e = 0.0) and Planet B (e = 0.7) orbit the same star with identical semi-major axes a = 4.0 AU. Which has the longer orbital period?',
      options: [
        'Planet A (circular)',
        'Planet B (eccentric)',
        'Both have the exact same orbital period',
        'Planet B has half the period of Planet A',
      ],
      correctIndex: 2,
      explanation: 'Orbital period T = 2π√(a³/GM) depends solely on semi-major axis a and total mass, never on eccentricity e.',
    },
    keywords: ["kepler's third law", 'harmonic law', 'semi-major axis', 'orbital period', '17.5'],
  },
  {
    id: 'kepler-elliptical-orbits',
    chapterId: 'orbital-mechanics',
    order: 6,
    sectionNumber: '17.6',
    title: 'Elliptical orbits',
    shortDescription:
      'Bound negative-energy states (E < 0, 0 ≤ e < 1) trace closed ellipses characterized by semi-major axis a, semi-minor axis b, focal offset c = ae, and apsides r_p, r_a.',
    conceptIntro:
      'Most natural satellites, planets, and periodic comets move along closed ellipses rather than exact circles, alternating periodically between a fast close periapsis and a slow distant apoapsis.',
    physicalInterpretation:
      'An ellipse captures two radial turning points where kinetic radial energy vanishes: r_p = a(1−e) and r_a = a(1+e). The geometric mean of these two extrema equals the semi-minor axis b = √(r_p r_a), while their harmonic mean equals the semi-latus rectum p = b²/a.',
    mathematicalFormulation: {
      summary:
        'Cartesian and polar descriptions connect semi-axes (a, b), eccentricity e, and physical energy/angular momentum constants.',
      equations: [
        {
          label: 'Ellipse Axes & Apsidal Geometry',
          latex: 'a = \\frac{r_p + r_a}{2}, \\quad e = \\frac{r_a - r_p}{r_a + r_p}, \\quad b = a\\sqrt{1 - e^2} = \\sqrt{r_p r_a}',
          context: 'Average of periapsis and apoapsis gives a; difference over sum gives eccentricity e.',
        },
        {
          label: 'Semi-Major Axis from Energy',
          latex: 'a = -\\frac{G m_1 m_2}{2 E} = -\\frac{\\mu_{\\text{grav}}}{2\\varepsilon}',
          context: 'Every bound orbit with the same total specific energy ε shares the exact same semi-major axis a.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Detailed anatomy of an elliptical orbit displaying center C, semi-major axis a, semi-minor axis b, focal distance ae, periapsis r_p, apoapsis r_a, and semi-latus rectum p.',
      diagram: {
        kind: 'orb-elliptical',
        caption: 'Key geometric invariants of an elliptical orbit: a = (r_p + r_a)/2, b = a√(1 − e²), and p = a(1 − e²).',
      },
    },
    workedExample: {
      title: 'Extracting Orbit Parameters from Apsides',
      problem:
        'A research satellite orbits Earth in an ellipse with perigee radius $r_p = 7{,}000\\text{ km}$ and apogee radius $r_a = 21{,}000\\text{ km}$. Find its semi-major axis $a$, eccentricity $e$, and semi-minor axis $b$.',
      given: ['r_p = 7{,}000\\text{ km}', 'r_a = 21{,}000\\text{ km}'],
      steps: [
        {
          explanation: 'Compute semi-major axis $a$ and eccentricity $e$.',
          math: 'a = \\frac{7{,}000 + 21{,}000}{2} = 14{,}000\\text{ km}, \\qquad e = \\frac{21{,}000 - 7{,}000}{28{,}000} = 0.50',
        },
        {
          explanation: 'Compute semi-minor axis $b = a\\sqrt{1 - e^2}$.',
          math: 'b = 14{,}000\\sqrt{1 - 0.25} = 14{,}000\\times 0.866 \\approx 12{,}124\\text{ km}',
        },
      ],
      answer: '$a = 14{,}000\\text{ km}$, $e = 0.50$, and $b \\approx 12{,}124\\text{ km}$.',
    },
    simulationId: 'orb-two-body-kepler',
    checkYourUnderstanding: {
      prompt: 'If a spacecraft’s apogee radius is triple its perigee radius (r_a = 3 r_p), what is its orbital eccentricity e?',
      options: ['0.25', '0.50', '0.67', '0.75'],
      correctIndex: 1,
      explanation: 'e = (r_a − r_p)/(r_a + r_p) = (3r_p − r_p)/(3r_p + r_p) = 2/4 = 0.50.',
    },
    keywords: ['elliptical orbit', 'eccentricity', 'semi-major axis', 'semi-minor axis', '17.6'],
  },
  {
    id: 'kepler-parabolic-orbits',
    chapterId: 'orbital-mechanics',
    order: 7,
    sectionNumber: '17.7',
    title: 'Parabolic orbits',
    shortDescription:
      'At the razor-thin threshold between bound ellipses and unbound hyperbolas lies the parabolic trajectory (E = 0, e = 1), where a body barely escapes to infinity with zero residual speed.',
    conceptIntro:
      'A long-period Oort Cloud comet falling toward the Sun from deep interstellar space arrives with almost zero kinetic energy at infinity, whipping around a parabolic bend before coasting asymptotically back to rest at r → ∞.',
    physicalInterpretation:
      'Because total mechanical energy is identically zero (K + U = 0), speed at every radius matches exact local escape speed v(r) = √(2μ_grav/r) = √2 v_c(r). Parabolic paths have semi-latus rectum p = 2 r_p and infinite semi-major axis (a → ∞).',
    mathematicalFormulation: {
      summary:
        'Setting eccentricity e = 1 and energy ε = 0 simplifies both the conic trajectory and Barker’s time-of-flight equation.',
      equations: [
        {
          label: 'Parabolic Conic & Zero-Energy Condition',
          latex: 'r(\\theta) = \\frac{2r_p}{1 + \\cos\\theta} = r_p\\sec^2\\!\\left(\\frac{\\theta}{2}\\right), \\qquad \\varepsilon = 0',
          context: 'Radius diverges to infinity as θ approaches ±π (parallel incoming/outgoing asymptote).',
        },
        {
          label: 'Barker’s Parabolic Time of Flight',
          latex: 't - t_p = \\sqrt{\\frac{2r_p^3}{\\mu_{\\text{grav}}}}\\left(\\tan\\frac{\\theta}{2} + \\frac{1}{3}\\tan^3\\frac{\\theta}{2}\\right)',
          context: 'Explicit closed-form time since periapsis along any e = 1 parabolic trajectory.',
        },
      ],
    },
    visualExplanation: {
      description:
        'An open e = 1 parabola curving around focus F₁ at periapsis r_p = p/2 with velocity vectors touching v_esc everywhere.',
      diagram: {
        kind: 'orb-parabolic',
        caption: 'Parabolic capture/escape trajectory (e = 1, E = 0): asymptotic speed drops to zero as r → ∞.',
      },
    },
    workedExample: {
      title: 'Parabolic Radius at 90° True Anomaly',
      problem:
        'A parabolic comet ($e = 1$) reaches perihelion at $r_p = 0.40\\text{ AU}$. What is its heliocentric distance when its true anomaly reaches $\\theta = 90^\\circ$?',
      given: ['e = 1', 'r_p = 0.40\\text{ AU}', '\\theta = 90^\\circ'],
      steps: [
        {
          explanation: 'Use $r(\\theta) = 2r_p / (1 + \\cos\\theta)$ with $\\cos 90^\\circ = 0$.',
          math: 'r(90^\\circ) = \\frac{2(0.40\\text{ AU})}{1 + 0} = 0.80\\text{ AU}',
        },
      ],
      answer: '$r = 0.80\\text{ AU}$ (equal to the semi-latus rectum $p = 2r_p$).',
    },
    simulationId: 'orb-two-body-kepler',
    checkYourUnderstanding: {
      prompt: 'How does the speed v_p at periapsis of a parabolic orbit compare to a circular orbit at the same radius r_p?',
      options: [
        'v_p = v_c',
        'v_p = √2 v_c',
        'v_p = 2 v_c',
        'v_p = v_c / √2',
      ],
      correctIndex: 1,
      explanation: 'At E = 0, ½v² − μ/r = 0 implies v = √(2μ/r) = √2 √(μ/r) = √2 v_c.',
    },
    keywords: ['parabolic orbit', 'zero energy', 'escape threshold', "barker's equation", '17.7'],
  },
  {
    id: 'kepler-hyperbolic-orbits',
    chapterId: 'orbital-mechanics',
    order: 8,
    sectionNumber: '17.8',
    title: 'Hyperbolic orbits',
    shortDescription:
      'Interstellar visitors and planetary gravity-assist flybys carry positive total energy (E > 0, e > 1), traveling along open hyperbolic branches with nonzero escape speed v_∞.',
    conceptIntro:
      'Objects arriving from outside our solar system—like 1I/ʻOumuamua—or spacecraft injected toward outer planets carry surplus kinetic energy that keeps them moving at asymptotic speed v_∞ long after leaving the attracting body.',
    physicalInterpretation:
      'With e > 1, the denominator 1 + e cos θ vanishes at the asymptote angle cos θ_∞ = −1/e, bending the incoming velocity by total deflection δ = 2 arcsin(1/e). Gravitational flybys exploit this hyperbolic turn in a planet’s frame to redirect and accelerate probes without burning propellant.',
    mathematicalFormulation: {
      summary:
        'Hyperbolic excess speed v_∞ measures positive specific energy ε = +½v_∞², while eccentricity sets the net bending angle δ.',
      equations: [
        {
          label: 'Hyperbolic Energy & Excess Speed',
          latex: '\\varepsilon = +\\frac{\\mu_{\\text{grav}}}{2|a|} = \\frac{1}{2}v_\\infty^2 > 0, \\qquad e = 1 + \\frac{r_p v_\\infty^2}{\\mu_{\\text{grav}}} > 1',
          context: 'Conventionally a < 0 for hyperbolas so vis-viva v² = μ(2/r − 1/a) still holds.',
        },
        {
          label: 'Asymptote & Deflection Turn Angle',
          latex: '\\cos\\theta_\\infty = -\\frac{1}{e}, \\qquad \\sin\\!\\left(\\frac{\\delta}{2}\\right) = \\frac{1}{e}',
          context: 'Smaller periapsis or lower v_∞ yields smaller e and sharper deflection δ.',
        },
      ],
    },
    visualExplanation: {
      description:
        'A hyperbolic flyby bending past focus F₁ between two straight asymptotes tilted at ±θ_∞, labeled with impact parameter b, periapsis r_p, turn angle δ, and excess speed v_∞.',
      diagram: {
        kind: 'orb-hyperbolic',
        caption: 'Unbound hyperbolic flyby (e > 1, E > 0): spacecraft enters and exits with asymptotic excess speed v_∞ = √(2ε).',
      },
    },
    workedExample: {
      title: 'Hyperbolic Turn Angle for a Gravity Assist',
      problem:
        'An interstellar comet passes the Sun with eccentricity $e = 1.25$. Compute its asymptote true anomaly $\\theta_\\infty$ and total deflection angle $\\delta$.',
      given: ['e = 1.25'],
      steps: [
        {
          explanation: 'Find $\\theta_\\infty = \\arccos(-1/e)$.',
          math: '\\theta_\\infty = \\arccos\\!\\left(-\\frac{1}{1.25}\\right) = \\arccos(-0.80) \\approx 143.1^\\circ',
        },
        {
          explanation: 'Find total deflection $\\delta = 2\\arcsin(1/e)$.',
          math: '\\delta = 2\\arcsin(0.80) = 2(53.13^\\circ) \\approx 106.3^\\circ',
        },
      ],
      answer: '$\\theta_\\infty \\approx 143.1^\\circ$ and total orbital bend $\\delta \\approx 106.3^\\circ$.',
    },
    simulationId: 'orb-two-body-kepler',
    checkYourUnderstanding: {
      prompt: 'A probe departs Earth on an e = 1.5 hyperbolic trajectory. As r → ∞, what happens to its speed?',
      options: [
        'It approaches zero monotonically',
        'It reverses direction toward Earth',
        'It levels off at a finite positive speed v_∞ = √(2ε)',
        'It diverges to infinity',
      ],
      correctIndex: 2,
      explanation: 'Since E > 0, once U(r) = −GMm/r vanishes at infinity, residual kinetic energy ½mv_∞² = E > 0 keeps the probe coasting at v_∞.',
    },
    keywords: ['hyperbolic orbit', 'hyperbolic excess velocity', 'gravity assist', 'flyby', '17.8'],
  },
  {
    id: 'kepler-orbital-energy',
    chapterId: 'orbital-mechanics',
    order: 9,
    sectionNumber: '17.9',
    title: 'Orbital energy',
    shortDescription:
      'Total mechanical energy E = K + U completely dictates conic type—negative for closed ellipses, zero for parabolas, positive for hyperbolas—and equals half the time-averaged potential energy.',
    conceptIntro:
      'While position and velocity exchange kinetic and potential energy continuously along an ellipse, their sum remains locked throughout every orbit and fixes the semi-major axis a independently of eccentricity.',
    physicalInterpretation:
      'By the gravitational virial theorem, ⟨K⟩ = −½⟨U⟩ over a closed orbit, so E = ⟨K⟩ + ⟨U⟩ = −⟨K⟩ = ½⟨U⟩. Paradoxically, adding atmospheric drag to a satellite lowers its total energy E, shrinking a and speeding up the satellite as it drops!',
    mathematicalFormulation: {
      summary:
        'Energy per unit reduced mass ε = E/μ unifies kinetic energy, gravitational potential, and orbital geometry in one invariant number.',
      equations: [
        {
          label: 'Specific Mechanical Orbital Energy',
          latex: '\\varepsilon = \\frac{E}{m} = \\frac{1}{2}v^2 - \\frac{\\mu_{\\text{grav}}}{r} = \\begin{cases} -\\dfrac{\\mu_{\\text{grav}}}{2a} < 0 & \\text{Ellipse } (e < 1) \\\\[6pt] 0 & \\text{Parabola } (e = 1) \\\\[6pt] +\\dfrac{1}{2}v_\\infty^2 > 0 & \\text{Hyperbola } (e > 1) \\end{cases}',
          context: 'Reference zero is taken at infinite separation (r → ∞).',
        },
        {
          label: 'Gravitational Virial Theorem',
          latex: '\\langle K \\rangle = -E = \\frac{GMm}{2a}, \\qquad \\langle U \\rangle = 2E = -\\frac{GMm}{a}',
          context: 'Average kinetic energy equals +|E|; higher orbits have smaller speeds despite higher total energy.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Horizontal energy levels E < 0, E = 0, and E > 0 plotted against the −GMm/r gravitational potential curve alongside kinetic vs. potential bars.',
      diagram: {
        kind: 'orb-energy',
        caption: 'Sign of total energy ε classifies orbital topology: E < 0 bound, E = 0 parabolic escape, E > 0 hyperbolic.',
      },
    },
    workedExample: {
      title: 'Classifying an Orbit from Speed & Radius',
      problem:
        'At distance $r = 8{,}000\\text{ km}$ from Earth’s center ($\\mu_{\\oplus} = 3.986\\times 10^5\\text{ km}^3/\\text{s}^2$), a spacecraft has speed $v = 11.0\\text{ km/s}$. Compute its specific energy $\\varepsilon$ and classify its trajectory.',
      given: ['r = 8{,}000\\text{ km}', 'v = 11.0\\text{ km/s}', '\\mu_{\\oplus} = 3.986\\times 10^5\\text{ km}^3/\\text{s}^2'],
      steps: [
        {
          explanation: 'Evaluate kinetic and potential terms per unit mass.',
          math: '\\varepsilon = \\frac{1}{2}(11.0)^2 - \\frac{3.986\\times 10^5}{8{,}000} = 60.50 - 49.83 = +10.67\\text{ km}^2/\\text{s}^2',
        },
        {
          explanation: 'Since $\\varepsilon > 0$, find $v_\\infty = \\sqrt{2\\varepsilon}$.',
          math: 'v_\\infty = \\sqrt{2(10.67)} \\approx 4.62\\text{ km/s}',
        },
      ],
      answer: '$\\varepsilon = +10.67\\text{ km}^2/\\text{s}^2 > 0$: an unbound hyperbolic escape trajectory with $v_\\infty \\approx 4.62\\text{ km/s}$.',
    },
    simulationId: 'orb-vis-viva-satellites',
    checkYourUnderstanding: {
      prompt: 'Why does light upper-atmospheric drag cause an orbiting satellite in a near-circular path to speed up rather than slow down?',
      options: [
        'Drag pushes the satellite forward in the prograde direction',
        'Losing total energy E lowers semi-major axis a, turning lost gravitational PE into extra KE',
        'Gravity grows weaker at lower altitude',
        'Angular momentum increases due to friction',
      ],
      correctIndex: 1,
      explanation: 'Since E = −GMm/(2r) and K = +GMm/(2r) = −E, negative drag work lowers E, decreases r, and increases orbital speed v!',
    },
    keywords: ['orbital energy', 'specific energy', 'virial theorem', 'bound orbit', '17.9'],
  },
  {
    id: 'kepler-escape-velocity',
    chapterId: 'orbital-mechanics',
    order: 10,
    sectionNumber: '17.10',
    title: 'Escape velocity',
    shortDescription:
      'Escape speed is the minimum local speed needed at radius r to achieve zero total mechanical energy and coast indefinitely away from a body without further propulsion.',
    conceptIntro:
      'Launching a projectile straight upward slows down under gravity; only when kinetic energy at launch equals or exceeds the magnitude of the gravitational potential well can the object reach infinity without falling back.',
    physicalInterpretation:
      'Remarkably, escape speed v_esc = √(2GM/r) is a pure scalar speed condition independent of launch angle (provided the trajectory does not intersect the planet’s surface), and equals exactly √2 ≈ 1.414 times the local circular orbital speed.',
    mathematicalFormulation: {
      summary:
        'Setting K + U = 0 immediately isolates escape speed, while Oberth’s energy differential explains why deep-well burns amplify v_∞.',
      equations: [
        {
          label: 'Local Escape Speed',
          latex: 'v_{\\text{esc}}(r) = \\sqrt{\\frac{2GM}{r}} = \\sqrt{2}\\,v_c(r)',
          context: 'At Earth’s surface (r = R_E), v_esc ≈ 11.186 km/s.',
        },
        {
          label: 'Hyperbolic Excess from Launch Speed (Oberth Relation)',
          latex: 'v_\\infty^2 = v_{\\text{burn}}^2 - v_{\\text{esc}}^2',
          context: 'Firing from deeper in the gravity well converts Δv much more efficiently into final v_∞.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Comparing velocity arrows at radius r: circular speed v_c, √2 v_c parabolic threshold v_esc, and bound vs. unbound escape trajectories.',
      diagram: {
        kind: 'orb-escape-velocity',
        caption: 'Escape speed v_esc = √2 v_c lifts total mechanical energy up to the E = 0 escape horizon.',
      },
    },
    workedExample: {
      title: 'Escape Speed from the Moon vs. Residual Speed',
      problem:
        'The Moon has mass $M = 7.342\\times 10^{22}\\text{ kg}$ and mean radius $R = 1{,}737.4\\text{ km}$. Compute its surface escape speed, and find $v_\\infty$ if a craft launches at $3.00\\text{ km/s}$.',
      given: ['M = 7.342\\times 10^{22}\\text{ kg}', 'R = 1.7374\\times 10^6\\text{ m}', 'v_0 = 3.00\\text{ km/s}'],
      steps: [
        {
          explanation: 'Compute lunar surface escape speed $v_{\\text{esc}} = \\sqrt{2GM/R}$.',
          math: 'v_{\\text{esc}} = \\sqrt{\\frac{2(6.6743\\times 10^{-11})(7.342\\times 10^{22})}{1.7374\\times 10^6}} \\approx 2{,}375\\text{ m/s} = 2.38\\text{ km/s}',
        },
        {
          explanation: 'Apply $v_\\infty = \\sqrt{v_0^2 - v_{\\text{esc}}^2}$.',
          math: 'v_\\infty = \\sqrt{3.00^2 - 2.375^2} = \\sqrt{9.00 - 5.64} \\approx 1.83\\text{ km/s}',
        },
      ],
      answer: '$v_{\\text{esc}} \\approx 2.38\\text{ km/s}$ and asymptotic speed $v_\\infty \\approx 1.83\\text{ km/s}$.',
    },
    simulationId: 'orb-vis-viva-satellites',
    checkYourUnderstanding: {
      prompt: 'If a planet has 4 times Earth’s mass and 2 times Earth’s radius, how does its surface escape speed compare to Earth’s v_esc,E?',
      options: [
        'v_esc,E (unchanged)',
        '√2 v_esc,E',
        '2 v_esc,E',
        '4 v_esc,E',
      ],
      correctIndex: 1,
      explanation: 'v_esc ∝ √(M/R), so √(4/2) = √2 times Earth’s escape speed.',
    },
    keywords: ['escape velocity', 'parabolic threshold', 'oberth effect', 'hyperbolic excess', '17.10'],
  },
  {
    id: 'kepler-circular-velocity',
    chapterId: 'orbital-mechanics',
    order: 11,
    sectionNumber: '17.11',
    title: 'Circular orbital velocity',
    shortDescription:
      'Circular orbital speed v_c = √(GM/r) achieves the exact horizontal tangent speed where gravitational pull supplies the required centripetal acceleration v²/r.',
    conceptIntro:
      'Newton’s famous mountain cannonball thought experiment shows that firing fast enough horizontally lets the projectile fall continuously around Earth’s curvature at constant altitude.',
    physicalInterpretation:
      'At circular radius r, inward gravity GMm/r² equals mv_c²/r identically. Launching slower than v_c turns the launch point into apoapsis of an inner ellipse (potentially intersecting the ground); launching faster turns it into periapsis of a wider ellipse.',
    mathematicalFormulation: {
      summary:
        'Equating centripetal acceleration to Newtonian gravity gives both circular speed v_c(r) and specific angular momentum h_c = √(GMr).',
      equations: [
        {
          label: 'Circular Orbital Speed',
          latex: 'v_c(r) = \\sqrt{\\frac{GM}{r}} = \\sqrt{\\frac{\\mu_{\\text{grav}}}{r}}',
          context: 'In low Earth orbit (h ≈ 400 km), v_c ≈ 7.67 km/s.',
        },
        {
          label: 'Free-Fall vs. Orbit Balance',
          latex: '\\frac{v_c^2}{r} = g(r) = g_0\\left(\\frac{R}{r}\\right)^2',
          context: 'Orbiting astronauts are in perpetual free fall around Earth’s curved horizon.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Newton’s cannonball trajectory family from suborbital fall, circular ring v_c, outward ellipse v_c < v < v_esc, to open escape.',
      diagram: {
        kind: 'orb-circular-velocity',
        caption: 'Horizontal launch speed relative to v_c determines whether the path crashes, circles, expands into an ellipse, or escapes.',
      },
    },
    workedExample: {
      title: 'Circular Speed in Low Earth Orbit (ISS)',
      problem:
        'The International Space Station orbits at altitude $h = 408\\text{ km}$ above Earth’s surface ($R_E = 6{,}371\\text{ km}$, $\\mu_\\oplus = 3.986\\times 10^5\\text{ km}^3/\\text{s}^2$). Compute its circular orbital speed $v_c$.',
      given: ['h = 408\\text{ km}', 'R_E = 6{,}371\\text{ km}', '\\mu_\\oplus = 3.986\\times 10^5\\text{ km}^3/\\text{s}^2'],
      steps: [
        {
          explanation: 'Find orbital radius $r = R_E + h$.',
          math: 'r = 6{,}371 + 408 = 6{,}779\\text{ km}',
        },
        {
          explanation: 'Compute $v_c = \\sqrt{\\mu_\\oplus / r}$.',
          math: 'v_c = \\sqrt{\\frac{3.986\\times 10^5}{6{,}779}} = \\sqrt{58.80} \\approx 7.67\\text{ km/s}',
        },
      ],
      answer: '$v_c \\approx 7.67\\text{ km/s}$ (about $27{,}600\\text{ km/h}$).',
    },
    simulationId: 'orb-vis-viva-satellites',
    checkYourUnderstanding: {
      prompt: 'A satellite in a circular orbit of radius r fires a brief prograde thruster boost, raising its speed to 1.15 v_c. What kind of orbit does it enter?',
      options: [
        'A circular orbit at the same radius r',
        'A larger circular orbit immediately without changing altitude',
        'An ellipse with periapsis at radius r and apoapsis higher than r',
        'An unbound hyperbolic escape trajectory',
      ],
      correctIndex: 2,
      explanation: 'Since 1.15 v_c < √2 v_c, total energy remains negative (bound ellipse) with the burn point acting as the lowest point (periapsis).',
    },
    keywords: ['circular orbital velocity', 'centripetal', 'newtons cannonball', 'free fall', '17.11'],
  },
  {
    id: 'kepler-orbital-period',
    chapterId: 'orbital-mechanics',
    order: 12,
    sectionNumber: '17.12',
    title: 'Orbital period',
    shortDescription:
      'The time required to complete one full bound revolution scales with the 3/2 power of semi-major axis and inversely with the square root of central gravitational parameter μ_grav.',
    conceptIntro:
      'Orbital period sets mission cadence—from 90-minute low-Earth passes and 12-hour GPS semi-synchronous constellations to 27.3-day lunar sidereal months and multi-decade outer-planet years.',
    physicalInterpretation:
      'Wait times in spaceflight scale nonlinearly with orbit size: moving a satellite higher reduces its linear speed v ∝ r^(−1/2) while simultaneously lengthening its circumference 2πr, combining into T ∝ a^(3/2).',
    mathematicalFormulation: {
      summary:
        'Orbital period T and mean orbital angular motion n = 2π/T follow directly from Kepler’s harmonic law.',
      equations: [
        {
          label: 'Orbital Period & Mean Motion',
          latex: 'T = 2\\pi\\sqrt{\\frac{a^3}{G(M + m)}}, \\qquad n = \\frac{2\\pi}{T} = \\sqrt{\\frac{\\mu_{\\text{grav}}}{a^3}}',
          context: 'Mean motion n represents the average angular speed in rad/s across one closed orbit.',
        },
        {
          label: 'Surface-Grazing Minimum Period',
          latex: 'T_{\\min} = \\sqrt{\\frac{3\\pi}{G\\bar{\\rho}}}',
          context: 'For any uniform sphere of mean density ρ̄, surface orbital period depends ONLY on density! (~84.4 min for Earth).',
        },
      ],
    },
    visualExplanation: {
      description:
        'Concentric satellite rings around Earth comparing LEO (~93 min), MEO GPS (11 h 58 m), and GEO (23 h 56 m) periods vs. altitude.',
      diagram: {
        kind: 'orb-orbital-period',
        caption: 'Orbital periods rise steeply with semi-major axis T ∝ a^(3/2) across LEO, MEO, and GEO regimes.',
      },
    },
    workedExample: {
      title: 'Orbital Period of a 20,200 km GPS Satellite',
      problem:
        'GPS satellites fly in near-circular orbits at altitude $h = 20{,}184\\text{ km}$ ($r = R_E + h = 26{,}555\\text{ km}$, $\\mu_\\oplus = 3.986\\times 10^5\\text{ km}^3/\\text{s}^2$). Compute their orbital period in hours.',
      given: ['r = 26{,}555\\text{ km}', '\\mu_\\oplus = 3.986\\times 10^5\\text{ km}^3/\\text{s}^2'],
      steps: [
        {
          explanation: 'Compute period in seconds using $T = 2\\pi\\sqrt{r^3 / \\mu_\\oplus}$.',
          math: 'T = 2\\pi\\sqrt{\\frac{(26{,}555)^3}{3.986\\times 10^5}} \\approx 43{,}065\\text{ s}',
        },
        {
          explanation: 'Convert seconds to hours.',
          math: 'T = \\frac{43{,}065}{3{,}600} \\approx 11.96\\text{ hours}',
        },
      ],
      answer: '$T \\approx 11.96\\text{ h}$ (exactly half a sidereal day, repeating ground tracks daily).',
    },
    simulationId: 'orb-vis-viva-satellites',
    checkYourUnderstanding: {
      prompt: 'A small satellite grazes a spherical asteroid of uniform density ρ̄ just above its surface. If a second asteroid has the exact same density ρ̄ but twice the radius, how does its surface orbital period compare?',
      options: [
        'Twice as long',
        'Half as long',
        'Identical surface orbital period',
        '2^(3/2) times as long',
      ],
      correctIndex: 2,
      explanation: 'Since M = (4/3)πR³ρ̄, the R³ factors cancel in T = 2π√(R³/GM) = √(3π/Gρ̄), leaving period dependent purely on density!',
    },
    keywords: ['orbital period', 'mean motion', 'sidereal period', 'gps', '17.12'],
  },
  {
    id: 'kepler-vis-viva-equation',
    chapterId: 'orbital-mechanics',
    order: 13,
    sectionNumber: '17.13',
    title: 'Vis-viva equation',
    shortDescription:
      'The vis-viva equation gives the exact instantaneous orbital speed v at any radius r along any Keplerian conic strictly in terms of μ_grav, r, and semi-major axis a.',
    conceptIntro:
      'Named after the historical Latin phrase for “living force” (kinetic energy), the vis-viva equation is the single most versatile speed calculator in astrodynamics.',
    physicalInterpretation:
      'Equating local specific energy ½v² − μ_grav/r to the global semi-major axis energy −μ_grav/(2a) yields v² = μ_grav(2/r − 1/a). It handles circles (a = r), ellipses (a > 0), parabolas (1/a = 0), and hyperbolas (a < 0) in one unified formula.',
    mathematicalFormulation: {
      summary:
        'Rearranging specific mechanical energy links speed squared linearly to 1/r and 1/a across all conic sections.',
      equations: [
        {
          label: 'Vis-Viva Equation',
          latex: 'v^2 = \\mu_{\\text{grav}}\\left(\\frac{2}{r} - \\frac{1}{a}\\right)',
          context: 'a > 0 for ellipses/circles, 1/a = 0 for parabolas, and a < 0 for hyperbolas.',
        },
        {
          label: 'Apsidal Speed Shortcuts',
          latex: 'v_p = \\sqrt{\\frac{\\mu_{\\text{grav}}}{a}\\frac{1+e}{1-e}}, \\qquad v_a = \\sqrt{\\frac{\\mu_{\\text{grav}}}{a}\\frac{1-e}{1+e}}',
          context: 'Directly evaluate periapsis and apoapsis speeds from semi-major axis and eccentricity.',
        },
      ],
    },
    visualExplanation: {
      description:
        'A spacecraft traversing an elliptical path with speed vectors and live speed-vs-radius plot comparing vis-viva v(r) against circular v_c(r) and escape v_esc(r).',
      diagram: {
        kind: 'orb-vis-viva',
        caption: 'Vis-viva speed v(r) oscillates between fast periapsis v_p > v_c and slow apoapsis v_a < v_c along one ellipse.',
      },
    },
    workedExample: {
      title: 'Applying Vis-Viva Along a Transfer Ellipse',
      problem:
        'A probe travels on an Earth-centered ellipse with semi-major axis $a = 20{,}000\\text{ km}$ ($\\mu_\\oplus = 3.986\\times 10^5\\text{ km}^3/\\text{s}^2$). Compute its speed when passing radius $r = 10{,}000\\text{ km}$.',
      given: ['a = 20{,}000\\text{ km}', 'r = 10{,}000\\text{ km}', '\\mu_\\oplus = 3.986\\times 10^5\\text{ km}^3/\\text{s}^2'],
      steps: [
        {
          explanation: 'Substitute into the vis-viva formula.',
          math: 'v^2 = 3.986\\times 10^5\\left(\\frac{2}{10{,}000} - \\frac{1}{20{,}000}\\right) = 3.986\\times 10^5\\left(1.5\\times 10^{-4}\\right) = 59.79\\text{ km}^2/\\text{s}^2',
        },
        {
          explanation: 'Take the square root.',
          math: 'v = \\sqrt{59.79} \\approx 7.73\\text{ km/s}',
        },
      ],
      answer: '$v \\approx 7.73\\text{ km/s}$.',
    },
    simulationId: 'orb-vis-viva-satellites',
    checkYourUnderstanding: {
      prompt: 'When an elliptical satellite passes its semi-minor axis vertex (where r = a), what does the vis-viva equation predict for its speed?',
      options: [
        'Zero',
        'Equal to circular orbital speed v_c(a) = √(μ_grav / a)',
        'Equal to escape speed √2 v_c(a)',
        'Maximum orbital speed',
      ],
      correctIndex: 1,
      explanation: 'At r = a, 2/r − 1/a = 2/a − 1/a = 1/a, giving v = √(μ_grav/a) = v_c(a) identically!',
    },
    keywords: ['vis-viva equation', 'orbital speed', 'semi-major axis', 'conic speed', '17.13'],
  },
  {
    id: 'kepler-geostationary-orbits',
    chapterId: 'orbital-mechanics',
    order: 14,
    sectionNumber: '17.14',
    title: 'Geostationary orbits',
    shortDescription:
      'A geostationary satellite orbits eastward in Earth’s equatorial plane with a period matching one sidereal day (23 h 56 m 4 s), appearing stationary in the sky above a fixed longitude.',
    conceptIntro:
      'Weather satellites and broadcast dishes rely on parking a spacecraft directly overhead at all hours so ground antennas never have to track across the sky.',
    physicalInterpretation:
      'Locking angular orbital frequency ω_orb to Earth’s sidereal spin rate ω_E uniquely fixes the required orbital radius at r_GEO ≈ 42,164 km (altitude 35,786 km above sea level). Any non-zero inclination i ≠ 0 causes the sub-satellite point to trace a figure-eight analemma rather than staying fixed.',
    mathematicalFormulation: {
      summary:
        'Equating Kepler’s third law period T to the host planet’s sidereal rotation period T_sid solves directly for the synchronous radius r_GEO.',
      equations: [
        {
          label: 'Synchronous Orbital Radius',
          latex: 'r_{\\text{GEO}} = \\left(\\frac{GM T_{\\text{sid}}^2}{4\\pi^2}\\right)^{\\!1/3}, \\qquad h_{\\text{GEO}} = r_{\\text{GEO}} - R_p',
          context: 'Using Earth’s sidereal day T_sid = 86,164.1 s gives r_GEO ≈ 42,164 km.',
        },
        {
          label: 'Geostationary Speed',
          latex: 'v_{\\text{GEO}} = \\sqrt{\\frac{\\mu_\\oplus}{r_{\\text{GEO}}}} = \\frac{2\\pi r_{\\text{GEO}}}{T_{\\text{sid}}} \\approx 3.075\\text{ km/s}',
          context: 'Requires zero eccentricity (e = 0) and zero equatorial inclination (i = 0°).',
        },
      ],
    },
    visualExplanation: {
      description:
        'Equatorial Clarke belt ring at r_GEO = 42,164 km corotating in lockstep with a fixed ground station longitude on Earth.',
      diagram: {
        kind: 'orb-geostationary',
        caption: 'Geostationary orbit locks ω_sat = ω_Earth in the equatorial plane at r = 42,164 km (altitude 35,786 km).',
      },
    },
    workedExample: {
      title: 'Areostationary Orbit Around Mars',
      problem:
        'Mars has mass $\\mu_{\\text{Mars}} = 4.2828\\times 10^4\\text{ km}^3/\\text{s}^2$, mean radius $R_M = 3{,}390\\text{ km}$, and sidereal day $T_{\\text{sid}} = 88{,}643\\text{ s}$. Calculate Mars’s synchronous orbital altitude $h_{\\text{areo}}$.',
      given: ['\\mu_{\\text{Mars}} = 4.2828\\times 10^4\\text{ km}^3/\\text{s}^2', 'R_M = 3{,}390\\text{ km}', 'T_{\\text{sid}} = 88{,}643\\text{ s}'],
      steps: [
        {
          explanation: 'Compute synchronous radius $r_{\\text{areo}} = (\\mu T^2 / 4\\pi^2)^{1/3}$.',
          math: 'r_{\\text{areo}} = \\left(\\frac{4.2828\\times 10^4\\times 88{,}643^2}{4\\pi^2}\\right)^{1/3} \\approx 20{,}428\\text{ km}',
        },
        {
          explanation: 'Subtract Martian radius.',
          math: 'h_{\\text{areo}} = 20{,}428 - 3{,}390 \\approx 17{,}038\\text{ km}',
        },
      ],
      answer: 'Areostationary radius is $r \\approx 20{,}428\\text{ km}$ (altitude $\\approx 17{,}038\\text{ km}$).',
    },
    simulationId: 'orb-vis-viva-satellites',
    checkYourUnderstanding: {
      prompt: 'Why must a geostationary satellite orbit strictly in Earth’s equatorial plane (i = 0°) rather than hovering over London at 51.5° N?',
      options: [
        'Atmospheric drag is higher over London',
        'Every unperturbed Keplerian orbital plane must pass through Earth’s center, so an inclined orbit crosses the equator twice per day',
        'Earth’s magnetic field blocks high-latitude orbits',
        'Gravity points toward the North Pole instead of Earth’s center',
      ],
      correctIndex: 1,
      explanation: 'Central gravity confines any orbit to a plane through Earth’s CM; any inclined 24-hour geosynchronous orbit oscillates north and south of the equator.',
    },
    keywords: ['geostationary orbit', 'geosynchronous', 'clarke belt', 'sidereal day', '17.14'],
  },
  {
    id: 'kepler-satellite-motion',
    chapterId: 'orbital-mechanics',
    order: 15,
    sectionNumber: '17.15',
    title: 'Satellite motion',
    shortDescription:
      'Artificial satellites span circular, sun-synchronous, Molniya, and polar regimes whose ground tracks, orbital inclination, and specific mechanical energies dictate Earth-coverage and communications.',
    conceptIntro:
      'Satellite mission engineers choose orbital altitude, eccentricity, and inclination i deliberately so spacecraft skim poles for global imaging, dwell over high latitudes, or relay low-latency constellations.',
    physicalInterpretation:
      'Because a satellite moves in an inertially fixed orbital plane (barring nodal precession) while Earth rotates eastward beneath it at 15.04°/hr, its sub-satellite ground track shifts westward on successive passes unless synchronized.',
    mathematicalFormulation: {
      summary:
        'Orbital inclination i, radial altitude h, ground-track westward shift Δλ per orbit, and horizon slant visibility govern operational satellite motion.',
      equations: [
        {
          label: 'Westward Ground-Track Shift per Orbit',
          latex: '\\Delta\\lambda = \\omega_\\oplus\\,T_{\\text{orb}} = 360^\\circ\\,\\frac{T_{\\text{orb}}}{T_{\\text{sid}}}',
          context: 'A 96-minute LEO satellite shifts roughly 24° westward in longitude each revolution.',
        },
        {
          label: 'Central Earth Horizon Half-Angle',
          latex: '\\cos\\psi = \\frac{R_E}{R_E + h}',
          context: 'Sets maximum geographic footprint visible simultaneously from altitude h.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Three canonical Earth satellite architectures—equatorial circular, polar imaging (i = 90°), and eccentric Molniya dwell (i = 63.4°)—with communication footprint angle ψ.',
      diagram: {
        kind: 'orb-satellite-motion',
        caption: 'Satellite orbit families and horizon footprint angle cos ψ = R_E / (R_E + h).',
      },
    },
    workedExample: {
      title: 'Ground-Track Drift and Footprint of a Polar Weather Satellite',
      problem:
        'A polar weather satellite orbits Earth in a circular path of period $T_{\\text{orb}} = 102\\text{ min}$ at altitude $h = 850\\text{ km}$ ($R_E = 6{,}371\\text{ km}$). Find its westward longitude drift $\\Delta\\lambda$ per orbit and horizon half-angle $\\psi$.',
      given: ['T_{\\text{orb}} = 102\\text{ min}', 'T_{\\text{sid}} = 1{,}436\\text{ min}', 'h = 850\\text{ km}', 'R_E = 6{,}371\\text{ km}'],
      steps: [
        {
          explanation: 'Compute westward ground-track step $\\Delta\\lambda$.',
          math: '\\Delta\\lambda = 360^\\circ\\times\\frac{102}{1{,}436} \\approx 25.6^\\circ',
        },
        {
          explanation: 'Compute geometric visibility half-angle $\\psi = \\arccos(R_E / (R_E + h))$.',
          math: '\\psi = \\arccos\\!\\left(\\frac{6{,}371}{7{,}221}\\right) = \\arccos(0.8823) \\approx 28.1^\\circ',
        },
      ],
      answer: 'Each pass shifts $25.6^\\circ$ west with a $28.1^\\circ$ horizon half-angle (covering roughly $6{,}200\\text{ km}$ swath width).',
    },
    simulationId: 'orb-vis-viva-satellites',
    checkYourUnderstanding: {
      prompt: 'How does launching an eastward satellite from an equatorial launchpad (e.g. Kourou) reduce rocket propellant requirements?',
      options: [
        'Gravity is zero at the equator',
        'Earth’s eastward rotation adds ~465 m/s of free initial tangential speed toward orbital velocity',
        'Atmospheric density is higher at the equator',
        'Equatorial launches avoid Kepler’s second law',
      ],
      correctIndex: 1,
      explanation: 'At the equator Earth’s surface moves eastward at ω_E R_E ≈ 465 m/s, contributing directly to the ~7,800 m/s needed for LEO.',
    },
    keywords: ['satellite motion', 'ground track', 'inclination', 'horizon angle', 'molniya', '17.15'],
  },
  {
    id: 'kepler-orbital-transfer',
    chapterId: 'orbital-mechanics',
    order: 16,
    sectionNumber: '17.16',
    title: 'Orbital transfer',
    shortDescription:
      'A Hohmann transfer uses two tangential impulse burns along an intermediate ellipse tangent to both circular orbits to relocate spacecraft with minimal total Δv.',
    conceptIntro:
      'Because continuous low-thrust climbs waste gravity-loss fuel, Walter Hohmann proved in 1925 that for moderate radius ratios (r₂/r₁ < 11.94), firing two short tangential burns on a bridging ellipse minimizes fuel mass.',
    physicalInterpretation:
      'The first burn Δv₁ raises apoapsis from r₁ to r₂ (with semi-major axis a_tx = (r₁ + r₂)/2). After half an orbital period of silent coasting up to r₂, the second burn Δv₂ boosts apoapsis speed up to target circular speed v_c2 so the satellite does not fall back down.',
    mathematicalFormulation: {
      summary:
        'Applying the vis-viva equation at both apsides of the transfer ellipse yields Δv₁, Δv₂, and exact transfer coast duration t_tx.',
      equations: [
        {
          label: 'Hohmann Transfer Burns',
          latex: 'a_{\\text{tx}} = \\frac{r_1 + r_2}{2}, \\quad \\Delta v_1 = \\sqrt{\\frac{2\\mu_{\\text{grav}}}{r_1} - \\frac{\\mu_{\\text{grav}}}{a_{\\text{tx}}}} - \\sqrt{\\frac{\\mu_{\\text{grav}}}{r_1}}, \\quad \\Delta v_2 = \\sqrt{\\frac{\\mu_{\\text{grav}}}{r_2}} - \\sqrt{\\frac{2\\mu_{\\text{grav}}}{r_2} - \\frac{\\mu_{\\text{grav}}}{a_{\\text{tx}}}}',
          context: 'Notice both Δv₁ > 0 and Δv₂ > 0 are prograde boosts when transferring outward (r₂ > r₁).',
        },
        {
          label: 'Transfer Coast Time & Phase Lead',
          latex: 't_{\\text{tx}} = \\pi\\sqrt{\\frac{a_{\\text{tx}}^3}{\\mu_{\\text{grav}}}}, \\qquad \\phi_{\\text{lead}} = \\pi\\left[1 - \\left(\\frac{a_{\\text{tx}}}{r_2}\\right)^{\\!3/2}\\right]',
          context: 'Target planet/station must sit at angle φ_lead ahead of departure radius at ignition.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Inner circular orbit r₁, dashed Hohmann ellipse tangent at periapsis Δv₁ and apoapsis Δv₂, outer target circle r₂, and target phase lead angle.',
      diagram: {
        kind: 'orb-hohmann-transfer',
        caption: 'Hohmann transfer ellipse links circular radii r₁ and r₂ via two tangential burns Δv₁ and Δv₂.',
      },
    },
    workedExample: {
      title: 'Two-Burn Transfer From r₁ = 2R to r₂ = 6R',
      problem:
        'A probe in a circular orbit of radius $r_1 = 7{,}000\\text{ km}$ moves via Hohmann transfer to $r_2 = 21{,}000\\text{ km}$ ($\\mu_\\oplus = 3.986\\times 10^5\\text{ km}^3/\\text{s}^2$). Compute the transfer semi-major axis $a_{\\text{tx}}$ and both velocity increments $\\Delta v_1, \\Delta v_2$.',
      given: ['r_1 = 7{,}000\\text{ km}', 'r_2 = 21{,}000\\text{ km}', '\\mu_\\oplus = 3.986\\times 10^5\\text{ km}^3/\\text{s}^2'],
      steps: [
        {
          explanation: 'Find transfer semi-major axis and circular speeds.',
          math: 'a_{\\text{tx}} = 14{,}000\\text{ km}, \\quad v_{c1} = \\sqrt{\\frac{\\mu}{7000}} = 7.546\\text{ km/s}, \\quad v_{c2} = \\sqrt{\\frac{\\mu}{21000}} = 4.357\\text{ km/s}',
        },
        {
          explanation: 'Apply vis-viva at $r_1$ and $r_2$ on the transfer ellipse.',
          math: 'v_{p,\\text{tx}} = 9.242\\text{ km/s}, \\quad v_{a,\\text{tx}} = 3.081\\text{ km/s} \\implies \\Delta v_1 = 1.70\\text{ km/s}, \\; \\Delta v_2 = 1.28\\text{ km/s}',
        },
      ],
      answer: '$a_{\\text{tx}} = 14{,}000\\text{ km}$, $\\Delta v_1 \\approx 1.70\\text{ km/s}$, $\\Delta v_2 \\approx 1.28\\text{ km/s}$ (total $\\Delta v \\approx 2.98\\text{ km/s}$).',
    },
    simulationId: 'orb-hohmann-transfer',
    checkYourUnderstanding: {
      prompt: 'During an outward Hohmann transfer (r₂ > r₁), why does the spacecraft need a SECOND forward burn Δv₂ upon reaching r₂?',
      options: [
        'To slow down so it stops moving completely',
        'Because transfer apoapsis speed v_a,tx is slower than target circular speed v_c2; without Δv₂, gravity pulls it back down to r₁',
        'To escape Earth’s gravity well permanently',
        'To reverse its direction around Earth',
      ],
      correctIndex: 1,
      explanation: 'At the high point of the transfer ellipse, the spacecraft is coasting slower than v_c2; Δv₂ = v_c2 − v_a,tx circularizes the orbit.',
    },
    keywords: ['orbital transfer', 'hohmann transfer', 'delta-v', 'circularization burn', '17.16'],
  },
  {
    id: 'kepler-restricted-three-body',
    chapterId: 'orbital-mechanics',
    order: 17,
    sectionNumber: '17.17',
    title: 'Restricted three-body problem',
    shortDescription:
      'When a test spacecraft of negligible mass moves under the combined gravity of two massive primaries orbiting in circles, the rotating synodic frame admits a conserved Jacobi integral.',
    conceptIntro:
      'While two bodies yield neat closed ellipses, adding a third gravitating body destroys general closed-form integrability—creating chaotic trajectories, horseshoe orbits, and deep-space gravitational highways.',
    physicalInterpretation:
      'Transforming into the uniformly rotating synodic frame where masses 1−μ and μ sit frozen along the x-axis introduces centrifugal and Coriolis forces. Although neither energy nor angular momentum is individually conserved, their combination—the Jacobi constant C_J—forbids entry into zero-velocity regions.',
    mathematicalFormulation: {
      summary:
        'Normalized coordinates measure distance in primary separation D = 1 and angular frequency ω = 1, isolating the single mass-ratio parameter μ = m₂/(m₁ + m₂).',
      equations: [
        {
          label: 'Synodic Effective Potential Ω(x, y)',
          latex: '\\Omega(x, y) = \\frac{1}{2}(x^2 + y^2) + \\frac{1-\\mu}{r_1} + \\frac{\\mu}{r_2}',
          context: 'r₁ = √((x+μ)² + y²) and r₂ = √((x−1+μ)² + y²) track distances to primary and secondary.',
        },
        {
          label: 'Jacobi Constant & Zero-Velocity Curves',
          latex: 'C_J = 2\\Omega(x, y) - (\\dot{x}^2 + \\dot{y}^2 + \\dot{z}^2) = \\text{const}',
          context: 'Since speed squared cannot be negative, motion is trapped inside 2Ω(x, y) ≥ C_J (Hill spheres).',
        },
      ],
    },
    visualExplanation: {
      description:
        'Contour map in the corotating (x, y) synodic plane showing primary 1−μ, secondary μ, and shaded zero-velocity forbidden regions enclosing the Hill sphere.',
      diagram: {
        kind: 'orb-restricted-3body',
        caption: 'Corotating CR3BP effective potential Ω(x,y) and zero-velocity neck opening above the Hill sphere.',
      },
    },
    workedExample: {
      title: 'Hill Sphere Radius of Earth Around the Sun',
      problem:
        'With Earth–Sun mass ratio $\\mu = m_\\oplus / (M_\\odot + m_\\oplus) = 3.00\\times 10^{-6}$ and $1\\text{ AU} = 1.496\\times 10^8\\text{ km}$, estimate Earth’s Hill sphere radius $r_H \\approx a(\\mu/3)^{1/3}$.',
      given: ['\\mu = 3.00\\times 10^{-6}', 'a = 1.496\\times 10^8\\text{ km}'],
      steps: [
        {
          explanation: 'Evaluate the dimensionless cube-root factor.',
          math: '\\left(\\frac{\\mu}{3}\\right)^{1/3} = (1.00\\times 10^{-6})^{1/3} = 1.00\\times 10^{-2}',
        },
        {
          explanation: 'Multiply by $1\\text{ AU}$.',
          math: 'r_H \\approx 1.496\\times 10^8\\times 0.01 \\approx 1.50\\times 10^6\\text{ km}',
        },
      ],
      answer: '$r_H \\approx 1.50\\times 10^6\\text{ km}$ (roughly four times the Moon’s orbital distance).',
    },
    simulationId: 'orb-lagrange-tidal',
    checkYourUnderstanding: {
      prompt: 'Which quantity remains strictly conserved for a spacecraft in the Circular Restricted Three-Body Problem?',
      options: [
        'Inertial specific kinetic energy alone',
        'The Jacobi constant C_J = 2Ω(x,y) − v² in the rotating synodic frame',
        'Individual orbital eccentricity around the Sun',
        'Individual angular momentum around the smaller planet',
      ],
      correctIndex: 1,
      explanation: 'Time-independence of the rotating potential Ω(x,y,z) yields exactly one conserved scalar invariant: the Jacobi integral C_J.',
    },
    keywords: ['restricted three-body problem', 'cr3bp', 'jacobi constant', 'hill sphere', '17.17'],
  },
  {
    id: 'kepler-lagrange-points',
    chapterId: 'orbital-mechanics',
    order: 18,
    sectionNumber: '17.18',
    title: 'Lagrange points',
    shortDescription:
      'Five stationary equilibrium points exist in the rotating two-body frame—three unstable collinear saddle points (L₁, L₂, L₃) and two triangular points (L₄, L₅) stabilized by Coriolis deflection for small μ.',
    conceptIntro:
      'Where does the pull of Earth, the pull of the Sun, and rotating centrifugal acceleration balance perfectly so a telescope hovers almost motionless relative to both worlds? Joseph-Louis Lagrange found five exact spots.',
    physicalInterpretation:
      'Collinear L₁ (used by SOHO for solar watch) and L₂ (used by JWST and Gaia in cold Earth-shadow halo orbits) are dynamically unstable saddles requiring tiny station-keeping burns, whereas equilateral triangles L₄ and L₅ (±60° ahead and behind) trap Jupiter’s Trojan asteroids whenever μ < 0.03852.',
    mathematicalFormulation: {
      summary:
        'Setting the gradient ∇Ω(x, y) = 0 locates collinear roots along y = 0 and equilateral vertices r₁ = r₂ = 1 at (±60°).',
      equations: [
        {
          label: 'Hill Approximation for Collinear L₁ and L₂',
          latex: 'r_{L_1,\\,L_2} \\approx a\\left(\\frac{\\mu}{3}\\right)^{\\!1/3}',
          context: 'L₁ sits just sunward of secondary mass μ; L₂ sits just anti-sunward by the same Hill offset.',
        },
        {
          label: 'Equilateral L₄, L₅ & Gascheau Stability Limit',
          latex: '(x_{L_4,L_5}, y_{L_4,L_5}) = \\left(\\frac{1}{2} - \\mu,\\; \\pm\\frac{\\sqrt{3}}{2}\\right), \\qquad 27\\mu(1 - \\mu) < 1',
          context: 'L₄ and L₅ are Coriolis-stabilized maxima of Ω when μ < (1 − √(23/27))/2 ≈ 0.03852.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Rotating frame layout mapping all five equilibrium locations L₁–L₅ relative to primary M₁, secondary M₂, and 60° equilateral Trojan triangles.',
      diagram: {
        kind: 'orb-lagrange-points',
        caption: 'All five Lagrange points: collinear saddles L₁–L₃ on the line of centers and triangular Trojan hubs L₄, L₅.',
      },
    },
    workedExample: {
      title: 'Station Locations & Gascheau Mass Criterion',
      problem:
        'Check whether Earth–Moon ($\\mu = 0.01215$) and Pluto–Charon ($\\mu = 0.109$) satisfy the Gascheau linear stability bound $27\\mu(1 - \\mu) < 1$ at $L_4$ and $L_5$.',
      given: ['\\mu_{\\text{EM}} = 0.01215', '\\mu_{\\text{PC}} = 0.109'],
      steps: [
        {
          explanation: 'Evaluate $27\\mu(1 - \\mu)$ for Earth–Moon.',
          math: '27(0.01215)(1 - 0.01215) = 0.324 < 1 \\;(\\text{Stable})',
        },
        {
          explanation: 'Evaluate $27\\mu(1 - \\mu)$ for Pluto–Charon.',
          math: '27(0.109)(1 - 0.109) = 2.62 > 1 \\;(\\text{Unstable})',
        },
      ],
      answer: 'Earth–Moon $L_4/L_5$ are linearly stable ($0.324 < 1$), whereas Pluto–Charon’s ($2.62 > 1$) are unstable.',
    },
    simulationId: 'orb-lagrange-tidal',
    checkYourUnderstanding: {
      prompt: 'Even though L₄ and L₅ are local MAXIMA (peaks) of the effective potential Ω(x, y), why can Trojan asteroids orbit stably around them?',
      options: [
        'Solar radiation pressure pushes them inward',
        'The velocity-dependent Coriolis force in the rotating frame deflects drifting particles into closed epicyclic tadpole/halo loops',
        'Gravity vanishes completely at L₄ and L₅',
        'They sit directly between Earth and the Sun',
      ],
      correctIndex: 1,
      explanation: 'When μ < 0.03852, Coriolis deflection curves downward-rolling trajectories into stable librating orbits around the potential hilltop.',
    },
    keywords: ['lagrange points', 'l1', 'l2', 'trojan asteroids', 'gascheau stability', '17.18'],
  },
  {
    id: 'kepler-tidal-forces',
    chapterId: 'orbital-mechanics',
    order: 19,
    sectionNumber: '17.19',
    title: 'Tidal forces',
    shortDescription:
      'Spatial variation in gravitational pull across an extended body produces a differential stretching acceleration proportional to 2GMR/r³ and sets the Roche disruption limit.',
    conceptIntro:
      'Ocean tides rise on BOTH sides of Earth simultaneously—facing the Moon and opposite it—not from absolute gravity alone, but because gravity pulls harder on the near side and weaker on the far side than at Earth’s center.',
    physicalInterpretation:
      'Expanding −GM/(r ∓ R)² around center distance r isolates a symmetric quadrupolar field pulling outward along the planet–moon axis (Δg_∥ = +2GMR/r³) and compressing inward perpendicular to it (Δg_⊥ = −GMR/r³). Inside the Roche limit, tidal tension overwhelms self-gravity and shreds moons into planetary rings.',
    mathematicalFormulation: {
      summary:
        'Differentiating radial gravity with respect to r shows tidal stresses fall off rapidly as an inverse cube (1/r³), explaining why the closer Moon dominates over the massive distant Sun.',
      equations: [
        {
          label: 'Differential Tidal Acceleration',
          latex: '\\Delta g_\\parallel \\approx +\\frac{2GM R}{r^3}, \\qquad \\Delta g_\\perp \\approx -\\frac{GM R}{r^3}',
          context: 'Stretches a radius-R body radially along the line of centers and squeezes equatorially.',
        },
        {
          label: 'Fluid Roche Limit',
          latex: 'd_{\\text{Roche}} \\approx 2.44\\,R_M\\left(\\frac{\\rho_M}{\\rho_m}\\right)^{\\!1/3}',
          context: 'A fluid moon approaching closer than d_Roche is tidally torn apart into a ring system.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Quadrupolar tidal vector field surrounding a spherical ocean planet: outward arrows at sub-lunar and anti-lunar points and inward squeeze at the poles.',
      diagram: {
        kind: 'orb-tidal-forces',
        caption: 'Differential tidal force stretches along the line toward M (+2GMR/r³) and squeezes sideways (−GMR/r³), forming dual bulges.',
      },
    },
    workedExample: {
      title: 'Why Lunar Tides Exceed Solar Tides',
      problem:
        'The Sun is $2.71\\times 10^7$ times more massive than the Moon, yet lies $389$ times farther away from Earth ($r_\\odot / r_{\\text{Moon}} = 389$). Compute the ratio of solar to lunar tidal acceleration on Earth.',
      given: ['M_\\odot / M_{\\text{Moon}} = 2.71\\times 10^7', 'r_\\odot / r_{\\text{Moon}} = 389'],
      steps: [
        {
          explanation: 'Use $\\Delta g \\propto M / r^3$.',
          math: '\\frac{\\Delta g_\\odot}{\\Delta g_{\\text{Moon}}} = \\frac{M_\\odot}{M_{\\text{Moon}}}\\left(\\frac{r_{\\text{Moon}}}{r_\\odot}\\right)^{\\!3}',
        },
        {
          explanation: 'Substitute numerical ratios.',
          math: '\\frac{\\Delta g_\\odot}{\\Delta g_{\\text{Moon}}} = \\frac{2.71\\times 10^7}{389^3} = \\frac{2.71\\times 10^7}{5.886\\times 10^7} \\approx 0.46',
        },
      ],
      answer: 'Solar tidal strength is only $46\\%$ of lunar tidal strength because tidal forces fall as $1/r^3$.',
    },
    simulationId: 'orb-lagrange-tidal',
    checkYourUnderstanding: {
      prompt: 'If a moon moves to half its original distance from a host planet (r → r/2), by what factor does the planet’s tidal stretching force increase?',
      options: ['2×', '4×', '8×', '16×'],
      correctIndex: 2,
      explanation: 'Differential tidal force scales as 1/r³, so halving distance multiplies tidal stress by 2³ = 8.',
    },
    keywords: ['tidal forces', 'differential gravity', 'roche limit', 'tidal bulge', '17.19'],
  },
  {
    id: 'kepler-orbital-precession',
    chapterId: 'orbital-mechanics',
    order: 20,
    sectionNumber: '17.20',
    title: 'Precession of orbits',
    shortDescription:
      'Any deviation from a pure point-mass 1/r² attraction—such as planetary oblateness J₂, planetary perturbations, or general relativity—breaks Bertrand closure and rotates the ellipse axis in space.',
    conceptIntro:
      'Pure inverse-square gravity locks elliptical periapsis in place forever; real orbits trace slow majestic rosettes because equatorial bulges, neighbor planets, and curved spacetime slightly alter the radial restoring frequency.',
    physicalInterpretation:
      'In general relativity, spacetime curvature adds an attractive −1/r⁴ correction to the effective radial force, advancing perihelion forward every orbit (famously accounting for Mercury’s anomalous 43 arcseconds per century). Around oblate Earth, J₂ quadrupole gravity turns low-Earth sun-synchronous orbital planes by ~0.986° per day.',
    mathematicalFormulation: {
      summary:
        'Perturbing potentials ΔU(r) shift the apsidal angle Δθ_aps slightly away from π, causing progressive apsidal advance Δω per revolution.',
      equations: [
        {
          label: 'Einstein General-Relativistic Perihelion Advance',
          latex: '\\Delta\\omega_{\\text{GR}} = \\frac{6\\pi GM}{c^2 a(1 - e^2)} \\quad \\text{rad/orbit}',
          context: 'Predicts +42.98 arcsec/century prograde shift for Mercury’s orbit.',
        },
        {
          label: 'Oblate Quadrupole (J₂) Nodal & Apsidal Drift',
          latex: '\\dot{\\Omega}_{J_2} = -\\frac{3}{2}n J_2\\left(\\frac{R_p}{a(1-e^2)}\\right)^{\\!2}\\cos i',
          context: 'Sun-synchronous satellites choose retrograde inclination i ≈ 98° so Ω̇ matches Earth’s 360°/yr solar revolution.',
        },
      ],
    },
    visualExplanation: {
      description:
        'An elliptical orbit advancing forward by angle Δω each revolution so consecutive periapses spiral slowly into a precessing rosette.',
      diagram: {
        kind: 'orb-precession',
        caption: 'Apsidal precession rotates the major axis by Δω per orbit under J₂ oblateness or relativistic curvature.',
      },
    },
    workedExample: {
      title: 'Mercury’s Relativistic Perihelion Precession',
      problem:
        'Compute the general-relativistic perihelion shift $\\Delta\\omega_{\\text{GR}}$ of Mercury per orbit ($a = 5.791\\times 10^{10}\\text{ m}$, $e = 0.2056$, $M_\\odot = 1.9885\\times 10^{30}\\text{ kg}$) and convert to arcseconds per century ($415.2$ orbits/century).',
      given: ['a = 5.791\\times 10^{10}\\text{ m}', 'e = 0.2056', 'M_\\odot = 1.9885\\times 10^{30}\\text{ kg}'],
      steps: [
        {
          explanation: 'Evaluate $\\Delta\\omega_{\\text{GR}} = 6\\pi G M_\\odot / [c^2 a(1 - e^2)]$.',
          math: '\\Delta\\omega_{\\text{GR}} = \\frac{6\\pi (6.6743\\times 10^{-11})(1.9885\\times 10^{30})}{(2.998\\times 10^8)^2 (5.791\\times 10^{10})(1 - 0.2056^2)} \\approx 5.019\\times 10^{-7}\\text{ rad/orbit}',
        },
        {
          explanation: 'Convert radians to arcseconds ($206{,}265\\text{ arcsec/rad}$) over $415.2$ orbits/century.',
          math: '\\Delta\\omega_{\\text{century}} = (5.019\\times 10^{-7})(206{,}265)(415.2) \\approx 42.98^{\\prime\\prime}/\\text{century}',
        },
      ],
      answer: '$\\Delta\\omega_{\\text{GR}} \\approx 0.1035^{\\prime\\prime}$ per orbit, or $42.98^{\\prime\\prime}$ per century.',
    },
    simulationId: 'orb-lagrange-tidal',
    checkYourUnderstanding: {
      prompt: 'Why is the orbital inclination of a Sun-synchronous Earth-observation satellite slightly retrograde (~98° rather than exactly 90°)?',
      options: [
        'To reverse gravity over the poles',
        'So Earth’s J₂ equatorial bulge precesses the orbital plane eastward at +0.986°/day to match the Sun’s apparent yearly motion',
        'Because rockets cannot launch directly north',
        'To enter an unbound hyperbolic trajectory',
      ],
      correctIndex: 1,
      explanation: 'At i > 90°, cos i < 0 turns the J₂ nodal precession rate Ω̇ positive (+360°/year), keeping local solar illumination constant.',
    },
    keywords: ['precession of orbits', 'apsidal precession', 'general relativity', 'j2 oblateness', 'sun-synchronous', '17.20'],
  },
];
