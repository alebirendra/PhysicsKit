import type { TopicItem } from '../../../../types/physics';

export const GRAVITATION_TOPICS: TopicItem[] = [
  {
    id: 'universal-law-of-gravitation',
    chapterId: 'gravitation',
    order: 1,
    sectionNumber: '15.1',
    title: "Newton's universal law of gravitation",
    shortDescription:
      'Every particle of mass in the universe attracts every other particle along their line of centers with a force proportional to the product of their masses and inversely proportional to the square of their distance.',
    conceptIntro:
      'In 1687 Isaac Newton unified terrestrial free fall and celestial orbits under a single universal interaction. Whether an apple drops toward Earth or the Moon curves continuously around it, the governing force obeys the exact same inverse-square rule.',
    physicalInterpretation:
      'Gravitation is purely attractive, acts along the unit vector connecting the two point masses (or spherically symmetric centers), and obeys Newton’s third law automatically: m₁ pulls m₂ with the exact same magnitude that m₂ pulls m₁.',
    mathematicalFormulation: {
      summary:
        'Using the displacement vector r = r₂ − r₁ from m₁ to m₂, the force on m₂ points opposite to the unit vector r̂.',
      equations: [
        {
          label: 'Vector Law of Universal Gravitation',
          latex: '\\mathbf{F}_{12} = -\\frac{G m_1 m_2}{r^2}\\,\\hat{\\mathbf{r}}_{12}, \\qquad G = 6.674\\times 10^{-11}\\text{ N}\\cdot\\text{m}^2/\\text{kg}^2',
          context: 'Force exerted by mass m₁ on mass m₂ along the radial separation r.',
        },
        {
          label: 'Inverse-Square Force Scaling',
          latex: 'F(r) \\propto \\frac{1}{r^2} \\implies \\frac{F(r_2)}{F(r_1)} = \\left(\\frac{r_1}{r_2}\\right)^2',
          context: 'Doubling separation cuts gravitational attraction to one-quarter; tripling cuts it to one-ninth.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Equal and opposite force vectors pull m₁ and m₂ toward each other along their connecting line, while a radial 1/r² decay curve shows the sharp drop-off with separation.',
      diagram: {
        kind: 'grav-universal-law',
        caption: 'Action-reaction gravitational pair F₁₂ = −F₂₁ and inverse-square force decay.',
      },
    },
    workedExample: {
      title: 'Satellite Gravitational Pull vs. Orbital Altitude',
      problem:
        'A 1200 kg weather satellite orbits Earth ($M_E = 5.972\\times 10^{24}\\text{ kg}$, $R_E = 6371\\text{ km}$) at altitude $h = R_E$, giving orbital radius $r = 2R_E$. Find the gravitational force acting on the satellite.',
      given: ['m = 1200\\text{ kg}', 'r = 2R_E = 1.2742\\times 10^7\\text{ m}', 'g_0 = GM_E/R_E^2 = 9.82\\text{ m/s}^2'],
      steps: [
        {
          explanation: 'Compare the force at $r = 2R_E$ to the surface weight $m g_0$ using inverse-square scaling.',
          math: 'F(2R_E) = \\frac{m g_0}{(2)^2} = \\frac{(1200)(9.82)}{4}',
        },
        {
          explanation: 'Evaluate the numerical gravitational force.',
          math: 'F = 2946\\text{ N} \\approx 2.95\\text{ kN}',
        },
      ],
      answer: 'The satellite experiences a gravitational force of $2.95\\text{ kN}$ toward Earth’s center.',
    },
    simulationId: 'grav-universal-field',
    checkYourUnderstanding: {
      prompt: 'If the distance between two spheres is tripled and one sphere’s mass is doubled, by what factor does their mutual gravitational force change?',
      options: ['2/3', '2/9', '6', '1/9'],
      correctIndex: 1,
      explanation: 'Force scales as m₁m₂/r², so multiplying numerator by 2 and denominator by 3² = 9 scales the force by 2/9.',
    },
    keywords: ['universal gravitation', 'inverse square law', 'gravitational constant', '15.1'],
  },
  {
    id: 'gravitational-field',
    chapterId: 'gravitation',
    order: 2,
    sectionNumber: '15.2',
    title: 'Gravitational field',
    shortDescription:
      'Replace instantaneous action-at-a-distance with a local vector field g(r) defined as gravitational force per unit test mass.',
    conceptIntro:
      'Instead of viewing gravity as a mysterious force jumping across empty space between two bodies, physics assigns a gravitational field vector g(r) to every point in space created by source masses. Any test mass placed at r simply responds locally to g(r) there.',
    physicalInterpretation:
      'The field g(r) has dimensions of acceleration (m/s² or N/kg) and points radially inward toward point source masses. Because gravitation obeys linear superposition, the net field from multiple sources is the vector sum of each source’s individual field.',
    mathematicalFormulation: {
      summary:
        'Dividing gravitational force by a small test mass m₀ yields a vector field independent of the probe.',
      equations: [
        {
          label: 'Gravitational Field Definition & Point Source',
          latex: '\\mathbf{g}(\\mathbf{r}) = \\lim_{m_0 \\to 0} \\frac{\\mathbf{F}(\\mathbf{r})}{m_0} = -\\frac{GM}{r^2}\\,\\hat{\\mathbf{r}}',
          context: 'Force on any mass m is simply F = m g(r).',
        },
        {
          label: 'Principle of Superposition',
          latex: '\\mathbf{g}(\\mathbf{r}) = \\sum_{i=1}^{N} -\\frac{G m_i}{|\\mathbf{r}-\\mathbf{r}_i|^2}\\,\\hat{\\mathbf{u}}_i',
          context: 'Discrete vector sum over multiple source masses mᵢ.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Radial inward field lines converge toward a central mass M, with arrow density and length growing closer to the surface where |g| is strongest.',
      diagram: {
        kind: 'grav-field-lines',
        caption: 'Converging inward gravitational field vectors g(r) around a spherical source mass.',
      },
    },
    workedExample: {
      title: 'Null Field Point Between Earth and Moon',
      problem:
        'Earth has $M_E \\approx 81 M_M$, where $M_M$ is the Moon’s mass, separated by distance $D$. At what fraction $x/D$ from Earth’s center does the net gravitational field vanish?',
      given: ['M_E = 81 M_M', '\\text{Net field } g_E(x) = g_M(D - x)'],
      steps: [
        {
          explanation: 'Equate opposing field magnitudes along the line joining the centers.',
          math: '\\frac{G (81 M_M)}{x^2} = \\frac{G M_M}{(D - x)^2}',
        },
        {
          explanation: 'Take the positive square root of both sides for the interior null point.',
          math: '\\frac{9}{x} = \\frac{1}{D - x} \\implies 9(D - x) = x \\implies 10x = 9D',
        },
      ],
      answer: 'The gravitational field vanishes at $x = 0.90\\,D$ from Earth (90% of the way to the Moon).',
    },
    simulationId: 'grav-universal-field',
    checkYourUnderstanding: {
      prompt: 'If you double the mass of a small test satellite at a fixed orbital radius r, what happens to the gravitational field g(r) at that location?',
      options: [
        'It doubles.',
        'It halves.',
        'It stays completely unchanged.',
        'It increases by a factor of four.',
      ],
      correctIndex: 2,
      explanation: 'Gravitational field g(r) = −GM/r² depends only on the source mass M and position r, not on the test mass.',
    },
    keywords: ['gravitational field', 'superposition', 'field lines', 'null point', '15.2'],
  },
  {
    id: 'gravitational-potential',
    chapterId: 'gravitation',
    order: 3,
    sectionNumber: '15.3',
    title: 'Gravitational potential',
    shortDescription:
      'Describe conservative gravitational fields through a single scalar function Φ(r) whose negative gradient gives g(r).',
    conceptIntro:
      'Because central gravitational forces are conservative, the line integral of g · dr is path-independent. Rather than tracking three vector components everywhere, we can encode the entire static gravitational field in a single scalar field called gravitational potential Φ(r).',
    physicalInterpretation:
      'Gravitational potential Φ(r) equals the gravitational potential energy per unit mass (in J/kg), referenced to Φ(∞) = 0. Since gravity is always attractive, potential near any mass distribution is strictly negative, forming a smooth potential well.',
    mathematicalFormulation: {
      summary:
        'Potential is obtained by integrating −g along any path from infinity and recovers the field by spatial differentiation.',
      equations: [
        {
          label: 'Scalar Potential Integral & Point Mass',
          latex: '\\Phi(\\mathbf{r}) = -\\int_{\\infty}^{\\mathbf{r}} \\mathbf{g}\\cdot d\\mathbf{r}\\text{\' } = -\\frac{GM}{r}',
          context: 'Scalar superposition simply adds algebraic potentials: Φ = Σ (−Gmᵢ / rᵢ).',
        },
        {
          label: 'Gradient Relation',
          latex: '\\mathbf{g}(\\mathbf{r}) = -\\nabla \\Phi(\\mathbf{r}) = -\\frac{d\\Phi}{dr}\\,\\hat{\\mathbf{r}}',
          context: 'Objects accelerate “downhill” toward deeper negative gravitational potential.',
        },
      ],
    },
    visualExplanation: {
      description:
        'A funnel-shaped 1/r gravitational potential well shows equipotential contours tightening near the central mass while flattening to zero at infinity.',
      diagram: {
        kind: 'grav-potential-well',
        caption: 'Scalar potential Φ(r) = −GM/r and nested spherical equipotential surfaces.',
      },
    },
    workedExample: {
      title: 'Escape Speed From Surface Potential',
      problem:
        'At Earth’s surface, the gravitational potential is $\\Phi(R_E) = -6.25\\times 10^7\\text{ J/kg}$. Determine the minimum launch speed $v_{\\text{esc}}$ required for a probe to reach infinity with zero residual speed.',
      given: ['\\Phi(R_E) = -6.25\\times 10^7\\text{ J/kg}', '\\Phi(\\infty) = 0'],
      steps: [
        {
          explanation: 'Set specific mechanical energy $\\frac{1}{2}v_{\\text{esc}}^2 + \\Phi(R_E) = 0$ at escape threshold.',
          math: 'v_{\\text{esc}} = \\sqrt{-2\\Phi(R_E)} = \\sqrt{2(6.25\\times 10^7)}',
        },
        {
          explanation: 'Evaluate the square root in m/s and convert to km/s.',
          math: 'v_{\\text{esc}} = \\sqrt{1.25\\times 10^8} \\approx 11{,}180\\text{ m/s} = 11.18\\text{ km/s}',
        },
      ],
      answer: 'Earth’s surface escape speed is $11.18\\text{ km/s}$.',
    },
    simulationId: 'grav-universal-field',
    checkYourUnderstanding: {
      prompt: 'How does the net gravitational potential midway between two equal point masses M separated by 2d behave?',
      options: [
        'It vanishes by symmetry just like the field g.',
        'It adds scalarly to Φ = −2GM/d while the field g vanishes.',
        'It becomes positive because both masses attract.',
        'It equals −GM/(2d).',
      ],
      correctIndex: 1,
      explanation: 'Field vectors from equal masses cancel at the midpoint (g = 0), whereas scalar potentials always add cleanly: Φ = (−GM/d) + (−GM/d) = −2GM/d.',
    },
    keywords: ['gravitational potential', 'equipotential', 'gradient', 'potential well', '15.3'],
  },
  {
    id: 'gravitation-potential-energy',
    chapterId: 'gravitation',
    order: 4,
    sectionNumber: '15.4',
    title: 'Gravitational potential energy',
    shortDescription:
      'Relate orbital binding, virial ratios, and escape thresholds through two-body gravitational potential energy U(r) = −GMm/r.',
    conceptIntro:
      'When a test mass m moves inside a gravitational potential Φ(r), the interaction energy of the pair is U(r) = mΦ(r). Unlike the flat-Earth approximation U = mgh valid near the ground, U(r) = −GMm/r holds over arbitrarily huge astronomical distances.',
    physicalInterpretation:
      'Total mechanical energy E = K + U dictates orbital fate: negative energy (E < 0) traps the body in a bound ellipse or circle, zero energy (E = 0) marks the parabolic escape boundary, and positive energy (E > 0) produces an unbound hyperbolic flyby.',
    mathematicalFormulation: {
      summary:
        'Combining kinetic energy with U(r) = −GMm/r determines both circular orbit energy and escape velocity.',
      equations: [
        {
          label: 'Universal Potential Energy & Total Energy',
          latex: 'U(r) = -\\frac{GMm}{r}, \\qquad E = \\frac{1}{2}mv^2 - \\frac{GMm}{r}',
          context: 'Bound states satisfy E < 0; escape occurs when E ≥ 0.',
        },
        {
          label: 'Circular Orbit & Escape Relations',
          latex: 'K_{\\text{circ}} = -\\frac{1}{2}U = \\frac{GMm}{2r}, \\qquad E_{\\text{circ}} = -\\frac{GMm}{2r}, \\qquad v_{\\text{esc}} = \\sqrt{2}\\,v_{\\text{circ}}',
          context: 'A circular satellite’s kinetic energy is half the magnitude of its negative potential energy.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Energy bar comparisons alongside U(r) = −GMm/r contrast a bound circular orbit (E = U/2 < 0) against an unbound escape state (K ≥ |U|).',
      diagram: {
        kind: 'grav-potential-energy',
        caption: 'Bound circular energy E = −GMm/(2r) compared with zero-energy escape threshold.',
      },
    },
    workedExample: {
      title: 'Energy Required to Raise a Satellite Orbit',
      problem:
        'A $500\\text{ kg}$ spacecraft in a circular orbit of radius $r_1 = 7000\\text{ km}$ around Earth ($GM_E = 3.986\\times 10^{14}\\text{ m}^3/\\text{s}^2$) transfers to a higher circular orbit at $r_2 = 14{,}000\\text{ km}$. How much total mechanical energy $\\Delta E$ must its thrusters supply?',
      given: ['m = 500\\text{ kg}', 'r_1 = 7.0\\times 10^6\\text{ m}', 'r_2 = 1.4\\times 10^7\\text{ m}'],
      steps: [
        {
          explanation: 'Use the circular orbit energy formula $E = -GMm/(2r)$ at both radii.',
          math: '\\Delta E = E_2 - E_1 = \\frac{GM_E m}{2}\\left(\\frac{1}{r_1} - \\frac{1}{r_2}\\right)',
        },
        {
          explanation: 'Substitute numerical values (noting $1/r_1 - 1/r_2 = 1/(1.4\\times 10^7\\text{ m})$).',
          math: '\\Delta E = \\frac{(3.986\\times 10^{14})(500)}{2(1.4\\times 10^7)} \\approx 7.12\\times 10^9\\text{ J} = 7.12\\text{ GJ}',
        },
      ],
      answer: 'The transfer requires supplying $7.12\\text{ GJ}$ of mechanical energy.',
    },
    simulationId: 'grav-universal-field',
    checkYourUnderstanding: {
      prompt: 'When a satellite moves from a low circular orbit to a higher circular orbit, how do its kinetic energy K and potential energy U change?',
      options: [
        'K increases and U increases.',
        'K decreases and U increases (becomes less negative).',
        'K increases and U decreases.',
        'Both K and U decrease.',
      ],
      correctIndex: 1,
      explanation: 'At larger r, orbital speed v = √(GM/r) drops so K decreases, while U = −GMm/r rises closer to zero (net total energy E = −K increases).',
    },
    keywords: ['gravitational potential energy', 'escape velocity', 'bound orbit', 'virial', '15.4'],
  },
  {
    id: 'continuous-gravitational-field',
    chapterId: 'gravitation',
    order: 5,
    sectionNumber: '15.5',
    title: 'Gravitational field of continuous distributions',
    shortDescription:
      'Integrate infinitesimal mass elements dm = ρ dV, σ dA, or λ dℓ to find exact fields and potentials of extended rods, rings, and disks.',
    conceptIntro:
      'Real planets, galaxies, rings, and filaments are continuous distributions of matter rather than isolated points. Computing their gravity requires slicing the object into differential mass elements dm and integrating every elemental contribution vectorially.',
    physicalInterpretation:
      'Symmetry simplifies vector integration dramatically: on the axis of a ring or circular disk, transverse components of dg cancel pairwise, leaving only the axial cosine projection. Near a massive disk, the field approaches a constant 2πGσ, while at large distances all finite bodies recover −GM/r².',
    mathematicalFormulation: {
      summary:
        'Vector integration over dm yields exact closed-form axial fields for rings, disks, and straight rods.',
      equations: [
        {
          label: 'Thin Ring (radius a) & Uniform Disk on Axis z',
          latex: 'g_{\\text{ring}}(z) = \\frac{GMz}{(z^2 + a^2)^{3/2}}, \\qquad g_{\\text{disk}}(z) = \\frac{2GM}{a^2}\\left(1 - \\frac{z}{\\sqrt{z^2 + a^2}}\\right)',
          context: 'Ring field vanishes at z = 0 and peaks at z = a/√2; disk approaches 2πGσ as z → 0⁺.',
        },
        {
          label: 'Thin Uniform Rod (length L) at Distance d From End',
          latex: 'g_{\\text{rod}}(d) = \\int_{0}^{L} \\frac{G(M/L)\\,dx}{(d + x)^2} = \\frac{GM}{d(d + L)}',
          context: 'As d ≫ L, d(d + L) → d², recovering the point-mass inverse-square law.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Symmetric opposite elements dm on a circular ring generate tilted field vectors dg whose perpendicular parts cancel, leaving pure axial pull.',
      diagram: {
        kind: 'grav-continuous-dist',
        caption: 'Symmetric ring element cancellation leaving axial field dg_z = dg cos θ.',
      },
    },
    workedExample: {
      title: 'Maximum Field Location Along a Ring Axis',
      problem:
        'A uniform thin ring of radius $a = 6.0\\text{ m}$ and mass $M$ lies in the $xy$-plane. At what axial distance $z > 0$ does its gravitational field reach maximum strength?',
      given: ['g_{\\text{ring}}(z) = GM z / (z^2 + a^2)^{3/2}', 'a = 6.0\\text{ m}'],
      steps: [
        {
          explanation: 'Differentiate $g(z)$ with respect to $z$ and set $dg/dz = 0$.',
          math: '\\frac{d}{dz}\\left[z(z^2+a^2)^{-3/2}\\right] = (z^2+a^2)^{-5/2}\\left[(z^2+a^2) - 3z^2\\right] = 0',
        },
        {
          explanation: 'Solve $a^2 - 2z^2 = 0$ for positive $z$.',
          math: 'z = \\frac{a}{\\sqrt{2}} = \\frac{6.0}{1.414} \\approx 4.24\\text{ m}',
        },
      ],
      answer: 'The ring’s axial gravitational field peaks at $z = a/\\sqrt{2} \\approx 4.24\\text{ m}$.',
    },
    simulationId: 'grav-continuous-shapes',
    checkYourUnderstanding: {
      prompt: 'What is the gravitational field right at the geometric center (z = 0) of a uniform thin ring of mass M and radius a?',
      options: ['GM/a²', '2GM/a²', 'Zero, by azimuthal symmetry', 'Infinite'],
      correctIndex: 2,
      explanation: 'Every element dm on the ring pulls radially outward in the ring plane and is exactly canceled by the diametrically opposite element −dm.',
    },
    keywords: ['continuous mass distribution', 'ring gravity', 'disk gravity', 'rod gravity', '15.5'],
  },
  {
    id: 'spherical-gravitational-field',
    chapterId: 'gravitation',
    order: 6,
    sectionNumber: '15.6',
    title: 'Gravitational field of spherical bodies',
    shortDescription:
      'Analyze how gravitational field g(r) rises linearly inside a uniform planet before decaying as 1/r² outside.',
    conceptIntro:
      'Unlike a point particle whose field diverges as r → 0, a solid planet of finite radius R has bounded density ρ₀. Tunneling toward the center leaves increasing amounts of overlying rock outside your radius, changing how gravity scales with depth.',
    physicalInterpretation:
      'Inside a uniform sphere of density ρ₀, the mass enclosed within radius r grows as r³ while inverse-square area decays as 1/r². Multiplying these two trends gives g(r) ∝ r³/r² = r: gravity grows linearly from zero at the core to surface gravity g₀ at r = R.',
    mathematicalFormulation: {
      summary:
        'Interior linear scaling joins smoothly at r = R with the exterior 1/r² profile.',
      equations: [
        {
          label: 'Piecewise Field of a Uniform Sphere',
          latex: 'g(r) = \\begin{cases} \\dfrac{GM r}{R^3} = \\dfrac{4\\pi}{3}G\\rho_0 r, & r \\le R \\\\[8pt] \\dfrac{GM}{r^2}, & r > R \\end{cases}',
          context: 'Peak field occurs right at the surface r = R, with g(0) = 0 at the center.',
        },
        {
          label: 'Interior Potential',
          latex: '\\Phi(r) = -\\frac{GM}{2R^3}(3R^2 - r^2) \\qquad (r \\le R)',
          context: 'Central potential Φ(0) = −(3/2)GM/R is 50% deeper than the surface potential.',
        },
      ],
    },
    visualExplanation: {
      description:
        'A radial graph of g(r) rises as a straight line from the planet’s center to r = R and transitions continuously into an inverse-square curve outside.',
      diagram: {
        kind: 'grav-spherical-bodies',
        caption: 'Linear interior field g ∝ r and exterior inverse-square field g ∝ 1/r² of a uniform planet.',
      },
    },
    workedExample: {
      title: 'Gravity Tunnel Oscillation Frequency',
      problem:
        'Assume Earth is a uniform sphere ($g_0 = 9.82\\text{ m/s}^2$, $R_E = 6371\\text{ km}$). Find the gravitational acceleration at depth $d = R_E/2$ (so $r = 0.5 R_E$) and explain why a frictionless chord tunnel produces simple harmonic motion.',
      given: ['r = 0.5 R_E', 'g(r) = g_0 (r/R_E)'],
      steps: [
        {
          explanation: 'Evaluate the interior linear gravitational field at $r = 0.5 R_E$.',
          math: 'g(0.5R_E) = 9.82\\times 0.5 = 4.91\\text{ m/s}^2',
        },
        {
          explanation: 'Resolve the radial inward force $-m g_0 (r/R_E)$ along any straight chord at distance $x$ from midpoint.',
          math: 'F_x = -\\frac{m g_0}{R_E}\\,x \\implies \\omega = \\sqrt{\\frac{g_0}{R_E}}, \\quad T \\approx 84.3\\text{ min}',
        },
      ],
      answer: 'At $r = 0.5 R_E$, $g = 4.91\\text{ m/s}^2$; any straight chord tunnel acts as a linear Hookean spring with period $84.3\\text{ min}$.',
    },
    simulationId: 'grav-shell-gauss',
    checkYourUnderstanding: {
      prompt: 'Where in a spherically symmetric, constant-density planet is the gravitational field magnitude greatest?',
      options: [
        'At the exact center r = 0',
        'At r = R/2',
        'At the outer surface r = R',
        'At r = 2R',
      ],
      correctIndex: 2,
      explanation: 'Inside (r ≤ R), g = (GM/R³)r increases linearly with r; outside (r > R), g = GM/r² decreases. Thus g peaks at r = R.',
    },
    keywords: ['spherical body', 'interior gravity', 'uniform sphere', 'gravity tunnel', '15.6'],
  },
  {
    id: 'shell-theorem',
    chapterId: 'gravitation',
    order: 7,
    sectionNumber: '15.7',
    title: 'Shell theorem',
    shortDescription:
      'Prove Newton’s two monumental theorems for a uniform spherical shell: external attraction acts as a central point mass, while interior gravity vanishes identically.',
    conceptIntro:
      'To justify treating the Sun and planets as point masses in planetary dynamics, Newton invented calculus tools to prove the Shell Theorem. Every spherically symmetric body can be decomposed into concentric thin spherical shells.',
    physicalInterpretation:
      'For any point inside a hollow spherical shell, draw opposite narrow double cones from the point to the shell wall. Because solid angle intercepts shell area proportional to r₁² and r₂², and inverse-square gravity drops as 1/r₁² and 1/r₂², the opposing pulls cancel piece by piece—everywhere inside the cavity!',
    mathematicalFormulation: {
      summary:
        'A uniform spherical shell of mass M and radius R creates a constant interior potential and a point-mass exterior field.',
      equations: [
        {
          label: 'Newton’s Shell Theorem (Field)',
          latex: 'g_{\\text{shell}}(r) = \\begin{cases} 0, & r < R \\\\[4pt] \\dfrac{GM}{r^2}, & r > R \\end{cases}',
          context: 'Zero force inside a hollow shell even when off-center; external field behaves as if all mass sits at r = 0.',
        },
        {
          label: 'Constant Interior Potential',
          latex: '\\Phi_{\\text{shell}}(r) = -\\frac{GM}{R}\\;\\text{(constant)} \\quad (r \\le R)',
          context: 'Because Φ is constant inside, g = −dΦ/dr = 0 everywhere inside the cavity.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Opposing solid-angle cones intersect areas ΔA₁ ∝ r₁² and ΔA₂ ∝ r₂² on a spherical shell, canceling each other’s gravitational attraction at any off-center interior point.',
      diagram: {
        kind: 'grav-shell-theorem',
        caption: 'Double-cone cancellation inside a hollow spherical shell (dm₁/r₁² = dm₂/r₂²).',
      },
    },
    workedExample: {
      title: 'Off-Center Mass Inside a Thick Spherical Shell',
      problem:
        'A spherical planet of outer radius $R$ has a concentric spherical cavity of radius $R/2$. Its solid wall between $R/2$ and $R$ has uniform density $\\rho_0$. Find the field $g$ at $r = 0.4 R$ (inside the cavity) and at $r = 0.8 R$ (inside the solid wall).',
      given: ['\\text{Cavity radius } R_{\\text{in}} = 0.5 R', '\\text{Uniform wall density } \\rho_0'],
      steps: [
        {
          explanation: 'At $r = 0.4 R < R_{\\text{in}}$, all shell mass lies outside radius $r$, so enclosed mass is zero.',
          math: 'g(0.4R) = 0',
        },
        {
          explanation: 'At $r = 0.8 R$, only the shell layer between $0.5R$ and $0.8R$ lies inside radius $r$.',
          math: 'M_{\\text{enc}} = \\frac{4\\pi}{3}\\rho_0\\left[(0.8R)^3 - (0.5R)^3\\right] = \\frac{4\\pi}{3}\\rho_0 R^3(0.512 - 0.125)',
        },
        {
          explanation: 'Divide $G M_{\\text{enc}}$ by $r^2 = 0.64 R^2$ to evaluate $g(0.8R)$ in terms of total mass $M$ (where $1 - 0.5^3 = 0.875$).',
          math: '\\frac{M_{\\text{enc}}}{M} = \\frac{0.387}{0.875} = 0.4423 \\implies g(0.8R) = \\frac{0.4423}{0.64}g_{\\text{surf}} \\approx 0.691\\,g_{\\text{surf}}',
        },
      ],
      answer: 'Field is zero inside the cavity ($g = 0$) and rises to $0.691\\,g_{\\text{surf}}$ at $r = 0.8 R$.',
    },
    simulationId: 'grav-shell-gauss',
    checkYourUnderstanding: {
      prompt: 'An astronaut floats off-center inside a huge hollow uniform spherical asteroid shell (no other masses nearby). Which way does she accelerate?',
      options: [
        'Toward the nearest inner wall of the shell',
        'Toward the geometric center of the shell',
        'Nowhere—the net gravitational force is zero everywhere inside the cavity',
        'Radially outward with g ∝ r',
      ],
      correctIndex: 2,
      explanation: 'By Newton’s Shell Theorem, contributions from the near smaller cap and far larger cap cancel identically at every interior point.',
    },
    keywords: ['shell theorem', 'hollow sphere', 'cavity', 'newton theorem', '15.7'],
  },
  {
    id: 'gauss-law-gravitation',
    chapterId: 'gravitation',
    order: 8,
    sectionNumber: '15.8',
    title: "Gauss's law for gravitation",
    shortDescription:
      'Relate total gravitational flux through any closed surface directly to the enclosed mass via ∮ g · dA = −4πG M_enc.',
    conceptIntro:
      'Because the gravitational field of a point mass falls off strictly as 1/r² just like Coulomb’s electrostatic field, gravity obeys an exact integral Gauss’s law. This turns hard spherical, cylindrical, and planar symmetry problems into two-line flux calculations.',
    physicalInterpretation:
      'Think of inward field lines as sinks terminating on mass. Any closed Gaussian surface surrounding net mass M_enc receives inward flux proportional solely to M_enc, regardless of how masses are shaped inside or what external masses sit outside the surface.',
    mathematicalFormulation: {
      summary:
        'Integral and differential forms of Gauss’s law link surface flux and divergence directly to mass density.',
      equations: [
        {
          label: 'Integral Form of Gauss’s Law',
          latex: '\\Phi_g = \\oint_{S} \\mathbf{g}\\cdot d\\mathbf{A} = -4\\pi G M_{\\text{enc}}',
          context: 'Minus sign reflects inward attraction along outward surface normals dA.',
        },
        {
          label: 'Differential Divergence Form',
          latex: '\\nabla \\cdot \\mathbf{g} = -4\\pi G \\rho(\\mathbf{r})',
          context: 'Follows from the divergence theorem on an arbitrary infinitesimal volume.',
        },
      ],
    },
    visualExplanation: {
      description:
        'A dashed concentric Gaussian sphere encloses fraction M_enc of a planetary mass distribution while excluding outer shells whose incoming and outgoing flux cancels.',
      diagram: {
        kind: 'grav-gauss-law',
        caption: 'Gaussian surface S(r) capturing inward gravitational flux Φ_g = −4πG M_enc.',
      },
    },
    workedExample: {
      title: 'Gravity Above an Infinite Planar Slab',
      problem:
        'An expansive flat tectonic slab of surface mass density $\\sigma$ (kg/m²) behaves locally like an infinite sheet. Apply Gauss’s law to a pillbox cylinder straddling both faces to find the gravitational field $g$ above the slab.',
      given: ['\\text{Surface density } \\sigma', '\\text{Pillbox cap area } A'],
      steps: [
        {
          explanation: 'By symmetry, $\\mathbf{g}$ points straight into both faces, giving inward flux $-2gA$ while sides have zero flux.',
          math: '\\oint \\mathbf{g}\\cdot d\\mathbf{A} = -2 g A',
        },
        {
          explanation: 'Equate total flux to $-4\\pi G M_{\\text{enc}} = -4\\pi G (\\sigma A)$.',
          math: '-2 g A = -4\\pi G \\sigma A \\implies g = 2\\pi G \\sigma',
        },
      ],
      answer: 'The gravitational field near a uniform infinite sheet is uniform and equal to $g = 2\\pi G \\sigma$.',
    },
    simulationId: 'grav-shell-gauss',
    checkYourUnderstanding: {
      prompt: 'If a closed Gaussian surface encloses zero net mass (M_enc = 0), what must be true about the total gravitational flux ∮ g · dA through that surface?',
      options: [
        'It must be zero, even if external masses create nonzero g on the surface.',
        'The field g must be zero at every point on the surface.',
        'It depends on the shape of the closed surface.',
        'It equals −4πGM_external.',
      ],
      correctIndex: 0,
      explanation: 'External masses send as much flux into one side of a closed surface as leaves the opposite side, so net flux depends strictly on M_enc = 0.',
    },
    keywords: ['gauss law', 'gravitational flux', 'divergence', 'gaussian surface', '15.8'],
  },
  {
    id: 'gravitational-poisson-equation',
    chapterId: 'gravitation',
    order: 9,
    sectionNumber: '15.9',
    title: "Poisson's equation",
    shortDescription:
      'Combine g = −∇Φ with Gauss’s divergence law ∇·g = −4πGρ to obtain the local partial differential equation ∇²Φ = 4πGρ.',
    conceptIntro:
      'While integral laws work beautifully for perfect spheres, real galaxies, stars, and nonspherical planets require a local field equation solvable at every coordinate point. Combining the scalar potential gradient with Gauss’s law gives Poisson’s equation.',
    physicalInterpretation:
      'The Laplacian ∇²Φ measures how much higher the average potential on a tiny surrounding sphere is compared to the center point. Because mass makes the potential well dip downward locally, ∇²Φ is positive (4πGρ > 0) wherever mass density ρ is nonzero.',
    mathematicalFormulation: {
      summary:
        'Substituting g = −∇Φ into ∇ · g = −4πGρ gives the fundamental second-order PDE of Newtonian gravity.',
      equations: [
        {
          label: 'Poisson’s Equation for Gravity',
          latex: '\\nabla^2 \\Phi = 4\\pi G \\rho(\\mathbf{r})',
          context: 'Linear second-order PDE relating potential curvature directly to local mass density ρ.',
        },
        {
          label: 'Spherical Radial Expansion',
          latex: '\\nabla^2 \\Phi = \\frac{d^2\\Phi}{dr^2} + \\frac{2}{r}\\frac{d\\Phi}{dr} = \\frac{1}{r^2}\\frac{d}{dr}\\left(r^2\\frac{d\\Phi}{dr}\\right) = 4\\pi G\\rho(r)',
          context: 'Verifies interior uniform potential curvature (∇²Φ = 3GM/R³ = 4πGρ₀).',
        },
      ],
    },
    visualExplanation: {
      description:
        'Inside matter (ρ > 0), the potential curve Φ(r) bends upward like a parabola (∇²Φ = 4πGρ₀ > 0), contrasting with the inflection outside.',
      diagram: {
        kind: 'grav-poisson-eq',
        caption: 'Positive curvature ∇²Φ = 4πGρ inside a mass distribution versus vacuum curvature cancellation.',
      },
    },
    workedExample: {
      title: 'Checking Poisson’s Equation Inside a Uniform Star',
      problem:
        'Inside a uniform sphere of density $\\rho_0$ and total mass $M = \\frac{4}{3}\\pi R^3 \\rho_0$, the potential is $\\Phi(r) = -\\frac{GM}{2R^3}(3R^2 - r^2)$. Verify directly that $\\nabla^2 \\Phi = 4\\pi G \\rho_0$.',
      given: ['\\Phi(r) = \\text{const} + \\frac{GM}{2R^3}r^2'],
      steps: [
        {
          explanation: 'Compute the first and second radial derivatives of $\\Phi(r)$.',
          math: '\\frac{d\\Phi}{dr} = \\frac{GM r}{R^3}, \\qquad \\frac{d^2\\Phi}{dr^2} = \\frac{GM}{R^3}',
        },
        {
          explanation: 'Combine into the spherical Laplacian $\\nabla^2 \\Phi = \\Phi\'\' + (2/r)\\Phi\'$.',
          math: '\\nabla^2 \\Phi = \\frac{GM}{R^3} + \\frac{2}{r}\\left(\\frac{GM r}{R^3}\\right) = \\frac{3GM}{R^3} = 4\\pi G\\rho_0',
        },
      ],
      answer: 'Both curvature terms add constructively inside matter to yield $\\nabla^2 \\Phi = 4\\pi G \\rho_0$.',
    },
    simulationId: 'grav-poisson-binding',
    checkYourUnderstanding: {
      prompt: 'In Poisson’s equation ∇²Φ = 4πGρ, what sign does the Laplacian ∇²Φ have inside a region of positive mass density ρ > 0?',
      options: [
        'Strictly negative, because Φ itself is negative',
        'Strictly positive, because Φ sits at the bottom of a concave-up potential well',
        'Always zero',
        'Alternating in sign',
      ],
      correctIndex: 1,
      explanation: 'At a local minimum (potential well), Φ curves upward so surrounding values exceed the center value, making ∇²Φ = 4πGρ > 0.',
    },
    keywords: ['poisson equation', 'laplacian', 'potential curvature', 'mass density', '15.9'],
  },
  {
    id: 'gravitational-laplace-equation',
    chapterId: 'gravitation',
    order: 10,
    sectionNumber: '15.10',
    title: "Laplace's equation",
    shortDescription:
      'Analyze vacuum gravitational fields where ρ = 0 reduces Poisson’s equation to ∇²Φ = 0, guaranteeing harmonic smoothness and ruling out empty-space potential minima.',
    conceptIntro:
      'Everywhere outside stars, planets, and matter—or inside hollow cavities—the local mass density vanishes (ρ = 0). Poisson’s equation collapses to Laplace’s equation ∇²Φ = 0, one of the most celebrated equations in mathematical physics.',
    physicalInterpretation:
      'Functions solving Laplace’s equation (harmonic functions) satisfy the mean-value property: Φ at any point equals the average of Φ over any surrounding empty sphere. Consequently, gravitational potential can never have a true local minimum or maximum in empty space—precluding purely static gravitational traps in vacuum.',
    mathematicalFormulation: {
      summary:
        'In vacuum (ρ = 0), radial second derivatives cancel the spherical curvature term identically.',
      equations: [
        {
          label: 'Laplace’s Equation in Vacuum',
          latex: '\\nabla^2 \\Phi = 0 \\qquad (\\rho = 0)',
          context: 'Governs exterior multipole fields, tidal potentials, and interior cavities.',
        },
        {
          label: 'Exact Cancellation for Φ = −GM/r',
          latex: '\\frac{d^2\\Phi}{dr^2} = -\\frac{2GM}{r^3}, \\qquad \\frac{2}{r}\\frac{d\\Phi}{dr} = +\\frac{2GM}{r^3} \\implies \\nabla^2 \\Phi = 0',
          context: 'In 3D space, inverse-distance −1/r is the fundamental harmonic Green’s solution.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Outside radius R and inside an empty central cavity, the two spherical Laplacian pieces Φ\'\' and (2/r)Φ\' balance identically to zero.',
      diagram: {
        kind: 'grav-laplace-eq',
        caption: 'Laplace vacuum condition ∇²Φ = 0 via exact cancellation of Φ\'\' and (2/r)Φ\'.',
      },
    },
    workedExample: {
      title: 'Why Static Gravity Cannot Trap a Particle at an Empty Point',
      problem:
        'Suppose an engineer claims to have arranged empty space around a set of massive spheres so that a test mass floats stably at an empty point $P$ in three dimensions. Use Laplace’s equation to refute this claim.',
      given: ['\\text{Local 3D minimum of } \\Phi(\\mathbf{r})', '\\rho(P) = 0\\text{ in empty space}'],
      steps: [
        {
          explanation: 'At any strict 3D local potential minimum, second derivatives along all three Cartesian axes must be non-negative (with at least one strictly positive).',
          math: '\\frac{\\partial^2 \\Phi}{\\partial x^2} + \\frac{\\partial^2 \\Phi}{\\partial y^2} + \\frac{\\partial^2 \\Phi}{\\partial z^2} > 0',
        },
        {
          explanation: 'In empty space ($\\rho = 0$), Laplace’s equation forces this sum to vanish identically.',
          math: '\\nabla^2 \\Phi = 0 \\quad (\\text{contradiction})',
        },
      ],
      answer: 'By Laplace’s equation (Earnshaw’s theorem for gravity), an empty-space critical point can at most be an unstable saddle point, never a 3D minimum.',
    },
    simulationId: 'grav-poisson-binding',
    checkYourUnderstanding: {
      prompt: 'Which region obeys Laplace’s equation ∇²Φ = 0 around a uniform spherical planet of radius R?',
      options: [
        'Inside the solid core (r < R) only',
        'Strictly outside the planet (r > R), where local density ρ = 0',
        'Nowhere around a massive planet',
        'Only at r = R exactly',
      ],
      correctIndex: 1,
      explanation: 'Laplace’s equation holds wherever local mass density ρ = 0—both in exterior vacuum (r > R) and inside any hollow cavity.',
    },
    keywords: ['laplace equation', 'harmonic function', 'vacuum field', 'earnshaw', '15.10'],
  },
  {
    id: 'gravitational-self-energy',
    chapterId: 'gravitation',
    order: 11,
    sectionNumber: '15.11',
    title: 'Gravitational self-energy',
    shortDescription:
      'Assemble a massive planet or star layer by layer from infinity to derive its total mutual gravitational potential energy U_self = −k_g GM²/R.',
    conceptIntro:
      'Every mass element inside a star or planet attracts every other element inside the same body. The total gravitational potential energy stored in assembling the body from infinitely dispersed dust is its gravitational self-energy.',
    physicalInterpretation:
      'Think of building a sphere by carrying thin shells dm from infinity onto a growing core of radius r and mass M(r). Each added shell drops into potential −G M(r)/r, releasing energy. More centrally concentrated stars pack mass deeper into the core well, increasing the dimensionless structural factor k_g above the uniform-sphere value 3/5.',
    mathematicalFormulation: {
      summary:
        'Integrating concentric shell assembly yields U_self proportional to M²/R.',
      equations: [
        {
          label: 'Shell-by-Shell Assembly Integral',
          latex: 'U_{\\text{self}} = -\\int_{0}^{M} \\frac{G M(r)}{r}\\,dm = \\frac{1}{2}\\int_V \\rho(\\mathbf{r})\\Phi(\\mathbf{r})\\,dV',
          context: 'Factor 1/2 prevents double-counting every pair of mass elements.',
        },
        {
          label: 'Uniform Sphere & General Density Factor',
          latex: 'U_{\\text{uniform}} = -\\frac{3GM^2}{5R}, \\qquad U_{\\text{self}} = -k_g\\frac{GM^2}{R}',
          context: 'Uniform density gives k_g = 3/5 = 0.60; polytrope n = 1 gives k_g = 3/4 = 0.75.',
        },
      ],
    },
    visualExplanation: {
      description:
        'A spherical core of mass M(r) draws an incoming concentric dust shell dm inward from infinity, releasing incremental assembly energy dU = −GM(r)dm/r.',
      diagram: {
        kind: 'grav-self-energy',
        caption: 'Layered spherical assembly of thin shell dm onto core mass M(r) at radius r.',
      },
    },
    workedExample: {
      title: 'Deriving U = −3GM²/(5R) for a Uniform Sphere',
      problem:
        'Derive the gravitational self-energy of a uniform sphere of mass $M$, radius $R$, and constant density $\\rho_0$ by integrating concentric shells.',
      given: ['M(r) = M(r/R)^3', 'dm = 4\\pi r^2 \\rho_0\\,dr = (3M/R^3)r^2\\,dr'],
      steps: [
        {
          explanation: 'Write the infinitesimal work done by gravity adding shell $dm$ onto radius $r$.',
          math: 'dU = -\\frac{G M(r)}{r}\\,dm = -\\frac{G M (r^3/R^3)}{r}\\cdot\\frac{3M r^2\\,dr}{R^3} = -\\frac{3GM^2}{R^6}r^4\\,dr',
        },
        {
          explanation: 'Integrate from $r = 0$ to $r = R$.',
          math: 'U_{\\text{self}} = -\\frac{3GM^2}{R^6}\\int_{0}^{R} r^4\\,dr = -\\frac{3GM^2}{5R}',
        },
      ],
      answer: 'The uniform-sphere self-energy is $U_{\\text{self}} = -\\dfrac{3GM^2}{5R}$.',
    },
    simulationId: 'grav-poisson-binding',
    checkYourUnderstanding: {
      prompt: 'If a gas cloud contracts slowly to half its original radius (R → R/2) while keeping constant uniform mass M, what happens to its gravitational self-energy magnitude |U_self|?',
      options: [
        'It halves.',
        'It stays constant.',
        'It doubles.',
        'It increases fourfold.',
      ],
      correctIndex: 2,
      explanation: 'Since U_self = −(3/5)GM²/R scales inversely with R, halving radius doubles |U_self| (Helmholtz–Kelvin contraction energy release).',
    },
    keywords: ['gravitational self-energy', 'shell assembly', 'kelvin-helmholtz', '3/5', '15.11'],
  },
  {
    id: 'gravitational-binding-energy',
    chapterId: 'gravitation',
    order: 12,
    sectionNumber: '15.12',
    title: 'Gravitational binding energy',
    shortDescription:
      'Determine the minimum mechanical energy E_b = −U_self needed to disassemble a star, planet, or cluster completely to infinity.',
    conceptIntro:
      'Gravitational binding energy is the positive mirror image of negative self-energy: it measures how tightly gravity holds a celestial object together. To shatter a planet or disperse a star to infinite separation, an impact or explosion must inject at least E_b.',
    physicalInterpretation:
      'Because E_b scales with M²/R, massive compact objects like white dwarfs and neutron stars possess staggering binding energies, whereas asteroids are weakly bound rubble piles. Even Earth’s gravitational binding energy (~2.24 × 10³² J) vastly exceeds the Sun’s radiant output over a full week.',
    mathematicalFormulation: {
      summary:
        'Binding energy equals the positive work required to disperse every constituent particle to mutual infinity at rest.',
      equations: [
        {
          label: 'Gravitational Binding Energy',
          latex: 'E_b = -U_{\\text{self}} = k_g\\frac{GM^2}{R} \\qquad \\left(E_{b,\\text{uniform}} = \\frac{3GM^2}{5R}\\right)',
          context: 'Uniform Earth reference gives E_b ≈ 2.24 × 10³² J (higher ~2.49 × 10³² J with dense iron core).',
        },
        {
          label: 'Kelvin–Helmholtz Thermal Radiative Lifespan',
          latex: '\\tau_{\\text{KH}} \\sim \\frac{E_b}{L_\\star} \\sim \\frac{GM^2}{R L_\\star}',
          context: 'Virial theorem: half of gravitational contraction energy heats the star while half radiates away.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Dispersing an assembled planet into non-interacting fragments at infinity requires climbing out of the self-energy well by supplying +E_b.',
      diagram: {
        kind: 'grav-binding-energy',
        caption: 'Energy +E_b required to unbind a self-gravitating body to dispersed fragments at rest.',
      },
    },
    workedExample: {
      title: 'Binding Energy of Uniform Earth vs. Differentiated Core',
      problem:
        'Compute the gravitational binding energy $E_b$ of a uniform sphere with Earth’s mass ($M = 5.972\\times 10^{24}\\text{ kg}$) and radius ($R = 6.371\\times 10^6\\text{ m}$), and explain why Earth’s true binding energy is slightly higher.',
      given: ['M = 5.972\\times 10^{24}\\text{ kg}', 'R = 6.371\\times 10^6\\text{ m}', 'k_g = 3/5'],
      steps: [
        {
          explanation: 'Substitute Earth’s parameters into $E_b = \\frac{3GM^2}{5R}$.',
          math: 'E_b = \\frac{3(6.674\\times 10^{-11})(5.972\\times 10^{24})^2}{5(6.371\\times 10^6)}',
        },
        {
          explanation: 'Evaluate the numerator and denominator.',
          math: 'E_b \\approx \\frac{7.141\\times 10^{39}}{3.1855\\times 10^7} \\approx 2.24\\times 10^{32}\\text{ J}',
        },
      ],
      answer: 'Uniform Earth binding energy is $2.24\\times 10^{32}\\text{ J}$; Earth’s dense iron core raises the actual value to $\\approx 2.49\\times 10^{32}\\text{ J}$.',
    },
    simulationId: 'grav-poisson-binding',
    checkYourUnderstanding: {
      prompt: 'Planet A and Planet B have identical mean density ρ₀, but Planet B has twice the radius of Planet A (R_B = 2 R_A). What is the ratio of their binding energies E_b(B) / E_b(A)?',
      options: ['2', '4', '16', '32'],
      correctIndex: 3,
      explanation: 'At fixed density, M ∝ R³, so E_b ∝ M²/R ∝ R⁶/R = R⁵. Doubling radius multiplies binding energy by 2⁵ = 32.',
    },
    keywords: ['gravitational binding energy', 'kelvin-helmholtz', 'planetary disruption', '15.12'],
  },
];
