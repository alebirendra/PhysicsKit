import type { TopicItem } from '../../../../types/physics';

export const CENTRAL_FORCE_TOPICS: TopicItem[] = [
  {
    id: 'definition-of-central-forces',
    chapterId: 'central-force-motion',
    order: 1,
    sectionNumber: '16.1',
    title: 'Definition of central forces',
    shortDescription:
      'A central force always points strictly along the radial line connecting the moving particle to a fixed force center and depends solely on the scalar distance r.',
    conceptIntro:
      'Universal gravitation, electrostatic Coulomb attraction, and an ideal isotropic spring anchored at the origin all share a powerful geometric symmetry: the force direction lies along the position vector r, and its magnitude ignores direction entirely.',
    physicalInterpretation:
      'Because a central force F(r) = f(r) r̂ depends only on radial distance r and points either radially inward (f(r) < 0, attractive) or outward (f(r) > 0, repulsive), it exerts zero torque about the origin and possesses exact rotational symmetry around the center.',
    mathematicalFormulation: {
      summary:
        'Writing position in spherical or polar coordinates with radial unit vector r̂ = r / |r| captures both requirements in one vector law.',
      equations: [
        {
          label: 'Canonical Central-Force Definition',
          latex: '\\vec{F}(\\vec{r}) = f(r)\\,\\hat{\\mathbf{r}} = \\frac{f(r)}{r}\\,\\vec{r}',
          context: 'f(r) < 0 represents an attractive force toward O; f(r) > 0 represents a repulsive force away from O.',
        },
        {
          label: 'Spherical Isotropy & Potential Gradient',
          latex: '\\vec{F}(\\vec{r}) = -\\nabla U(r) = -\\frac{dU}{dr}\\,\\hat{\\mathbf{r}}',
          context: 'Any spherically symmetric central force is automatically conservative.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Concentric equimagnitude shells surround center O while radial arrows point strictly inward (attractive) or outward (repulsive) along every position vector r.',
      diagram: {
        kind: 'cf-definition',
        caption: 'Spherically symmetric radial force field F(r) = f(r)r̂ directed purely along the line joining O and particle m.',
      },
    },
    workedExample: {
      title: 'Classifying a Candidate Force Field',
      problem:
        'A particle at position $\\vec{r} = (x, y, z)$ experiences $\\vec{F} = -C(x\\hat{\\mathbf{i}} + y\\hat{\\mathbf{j}} + z\\hat{\\mathbf{k}})/r^3$, where $r = \\sqrt{x^2+y^2+z^2}$ and $C > 0$. Verify whether $\\vec{F}$ is a central force and find $f(r)$.',
      given: ['\\vec{r} = x\\hat{\\mathbf{i}} + y\\hat{\\mathbf{j}} + z\\hat{\\mathbf{k}}', '\\hat{\\mathbf{r}} = \\vec{r}/r', 'C > 0'],
      steps: [
        {
          explanation: 'Factor out $\\vec{r} = r\\hat{\\mathbf{r}}$ from the numerator.',
          math: '\\vec{F}(\\vec{r}) = -\\frac{C\\vec{r}}{r^3} = -\\frac{C(r\\hat{\\mathbf{r}})}{r^3} = -\\frac{C}{r^2}\\,\\hat{\\mathbf{r}}',
        },
        {
          explanation: 'Identify the scalar radial profile $f(r)$.',
          math: 'f(r) = -\\frac{C}{r^2} < 0',
        },
      ],
      answer: 'Yes: $\\vec{F}$ is an attractive inverse-square central force with $f(r) = -C/r^2$.',
    },
    simulationId: 'cf-areal-effective',
    checkYourUnderstanding: {
      prompt: 'Which vector field violates the definition of a central force about the origin O?',
      options: [
        'F(r) = −(GMm/r²) r̂',
        'F(r) = −k r r̂',
        'F(x, y) = −k x î − 4k y ĵ',
        'F(r) = +(q₁q₂ / 4πε₀ r²) r̂',
      ],
      correctIndex: 2,
      explanation: 'An anisotropic spring −kx î − 4ky ĵ does not point parallel to r = x î + y ĵ except along the coordinate axes, and its magnitude depends on angle as well as r.',
    },
    keywords: ['central force', 'radial unit vector', 'isotropy', 'attractive', 'repulsive', '16.1'],
  },
  {
    id: 'properties-of-central-force-motion',
    chapterId: 'central-force-motion',
    order: 2,
    sectionNumber: '16.2',
    title: 'Properties of central-force motion',
    shortDescription:
      'Every central force is automatically conservative, path-independent, torque-free about O, and reducible from a two-body interaction to an equivalent one-body radial problem.',
    conceptIntro:
      'Central symmetry imposes four structural laws before any specific force exponent is even chosen. Two orbiting bodies (like Earth and Sun, or proton and electron) collapse cleanly onto a single reduced-mass particle moving in a scalar potential U(r).',
    physicalInterpretation:
      'Because ∇ × F = 0 for F = −(dU/dr) r̂, mechanical energy E = K + U(r) is conserved on every closed or open orbit. Simultaneously, relative separation r = r₁ − r₂ obeys μ r̈ = F(r) where μ = m₁m₂/(m₁ + m₂) is the reduced mass.',
    mathematicalFormulation: {
      summary:
        'Combining curl-free radial work with the two-body center-of-mass reduction yields a 1D-potential, fixed-plane dynamical system.',
      equations: [
        {
          label: 'Conservative Curl-Free Property',
          latex: '\\nabla \\times \\bigl(f(r)\\hat{\\mathbf{r}}\\bigr) = \\vec{0} \\implies U(r) = -\\int_{r_{\\text{ref}}}^{r} f(r\')\\,dr\'',
          context: 'Work depends solely on initial and final radii r₁ and r₂, never on the curved path between them.',
        },
        {
          label: 'Two-Body Reduced Mass Reduction',
          latex: '\\mu\\ddot{\\vec{r}} = \\vec{F}(r), \\qquad \\mu = \\frac{m_1 m_2}{m_1 + m_2}',
          context: 'Reduces two interacting bodies to one effective particle of mass μ orbiting a fixed center.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Two arbitrary curved paths between concentric shells r₁ and r₂ accumulate identical work ΔU, while masses m₁ and m₂ orbit their shared barycenter with equivalent reduced-mass separation r.',
      diagram: {
        kind: 'cf-properties',
        caption: 'Path-independent radial work between spherical shells r₁, r₂ and two-body to reduced-mass μ equivalence.',
      },
    },
    workedExample: {
      title: 'Two-Body Reduced Mass & Conservative Radial Work',
      problem:
        'Two equal stars of mass $M = 2.0\\times 10^{30}\\text{ kg}$ orbit their common center of mass. Compute the reduced mass $\\mu$ and verify how total work depends on radial separation.',
      given: ['m_1 = M', 'm_2 = M', 'U(r) = -GM^2/r'],
      steps: [
        {
          explanation: 'Evaluate the reduced mass formula for equal masses.',
          math: '\\mu = \\frac{M \\cdot M}{M + M} = \\frac{M}{2} = 1.0\\times 10^{30}\\text{ kg}',
        },
        {
          explanation: 'Compute work along any curved trajectory moving separation from $r_a$ to $r_b$.',
          math: 'W_{a\\to b} = U(r_a) - U(r_b) = GM^2\\left(\\frac{1}{r_b} - \\frac{1}{r_a}\\right)',
        },
      ],
      answer: 'The reduced mass is $\\mu = M/2 = 1.0\\times 10^{30}\\text{ kg}$, and work depends only on endpoints $r_a$ and $r_b$.',
    },
    simulationId: 'cf-areal-effective',
    checkYourUnderstanding: {
      prompt: 'If a particle in a central potential travels along a complicated spiral from radius r = 2 m to r = 2 m on the opposite side of the force center, what is the net work done by the central force?',
      options: ['Positive because angle changed by π', 'Negative because the path curved', 'Zero because initial and final radii match', 'Equal to 2πr f(r)'],
      correctIndex: 2,
      explanation: 'Central forces depend only on r, so U(r_f) = U(r_i) whenever r_f = r_i, giving W = −ΔU = 0 regardless of angular sweep.',
    },
    keywords: ['conservative force', 'reduced mass', 'two-body reduction', 'path independence', '16.2'],
  },
  {
    id: 'central-conservation-angular-momentum',
    chapterId: 'central-force-motion',
    order: 3,
    sectionNumber: '16.3',
    title: 'Conservation of angular momentum',
    shortDescription:
      'Because a central force runs parallel to the position vector r, it produces zero torque about the origin, forcing orbital angular momentum L to remain strictly constant in both magnitude and direction.',
    conceptIntro:
      'Angular momentum conservation is the cornerstone of orbital mechanics. Whenever a spacecraft, comet, or alpha particle moves under a central force centered at O, its lever arm relative to O vanishes identically.',
    physicalInterpretation:
      'At periapsis (closest approach r_min), transverse speed reaches its maximum so that L = m r v sin φ stays constant; at apoapsis (farthest point r_max), transverse speed drops proportionally as 1/r.',
    mathematicalFormulation: {
      summary:
        'Differentiating L = r × p immediately vanishes because r × F = f(r)(r × r̂) = 0.',
      equations: [
        {
          label: 'Zero Central Torque & Constant Vector L',
          latex: '\\frac{d\\vec{L}}{dt} = \\vec{r} \\times \\vec{F} = \\vec{r} \\times f(r)\\hat{\\mathbf{r}} = \\vec{0} \\implies \\vec{L} = \\vec{r} \\times m\\vec{v} = \\text{const}',
          context: 'Both the magnitude L and spatial orientation L̂ never change.',
        },
        {
          label: 'Polar Angular Rate Relation',
          latex: 'L = m r v_{\\perp} = m r^2 \\dot{\\theta} = \\text{const}',
          context: 'Angular velocity θ̇ varies inversely with r² around non-circular orbits.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Position r and force F are collinear so τ = r × F = 0; comparing periapsis (small r, large v_⊥) and apoapsis (large r, small v_⊥) illustrates constant L = m r v_⊥.',
      diagram: {
        kind: 'cf-angular-momentum',
        caption: 'Collinear r and F yield τ = 0, locking vector L perpendicular to the orbit and trading r against v_⊥.',
      },
    },
    workedExample: {
      title: 'Perihelion vs. Aphelion Speed via Angular Momentum',
      problem:
        'A $2.0\\text{ kg}$ probe passes periapsis at $r_p = 1.5\\text{ m}$ with speed $v_p = 6.0\\text{ m/s}$ purely transverse ($\\phi = 90^\\circ$). Find the conserved angular momentum $L$ and the transverse speed at $r_a = 4.5\\text{ m}$.',
      given: ['m = 2.0\\text{ kg}', 'r_p = 1.5\\text{ m}', 'v_p = 6.0\\text{ m/s}', 'r_a = 4.5\\text{ m}'],
      steps: [
        {
          explanation: 'Evaluate conserved angular momentum at periapsis where velocity is perpendicular to $\\vec{r}$.',
          math: 'L = m r_p v_p \\sin 90^\\circ = (2.0)(1.5)(6.0) = 18.0\\text{ kg}\\cdot\\text{m}^2/\\text{s}',
        },
        {
          explanation: 'Use $m r_a v_a = L$ at apoapsis to solve for $v_a$.',
          math: 'v_a = \\frac{L}{m r_a} = \\frac{18.0}{(2.0)(4.5)} = 2.0\\text{ m/s}',
        },
      ],
      answer: 'The conserved angular momentum is $L = 18.0\\text{ kg}\\cdot\\text{m}^2/\\text{s}$, and speed drops to $v_a = 2.0\\text{ m/s}$ at apoapsis.',
    },
    simulationId: 'cf-areal-effective',
    checkYourUnderstanding: {
      prompt: 'A particle orbits a central force with constant angular momentum L = 24 kg·m²/s. If its radial distance doubles while crossing another apsis (v pure transverse), what happens to its speed?',
      options: ['Doubles', 'Halves', 'Drops to one-quarter', 'Remains unchanged'],
      correctIndex: 1,
      explanation: 'At an apsis velocity is perpendicular to r, so L = m r v; doubling r requires v to halve.',
    },
    keywords: ['angular momentum', 'zero torque', 'periapsis', 'apoapsis', '16.3'],
  },
  {
    id: 'planar-nature-central-motion',
    chapterId: 'central-force-motion',
    order: 4,
    sectionNumber: '16.4',
    title: 'Planar nature of central-force motion',
    shortDescription:
      'Because position r is always perpendicular to the fixed vector L = r × p, any central-force trajectory is permanently confined to a single fixed plane passing through the origin.',
    conceptIntro:
      'Three-dimensional mechanics ordinarily requires three coupled coordinates (x, y, z). Under any central force, constancy of the direction of L eliminates one full spatial dimension immediately.',
    physicalInterpretation:
      'The inner product r · L = r · (r × p) vanishes identically at every instant. Since L is a fixed constant vector in space, r(t) can never leave the fixed plane through O whose normal vector is L̂.',
    mathematicalFormulation: {
      summary:
        'Orthogonality of r and the invariant vector L reduces 3D central motion strictly to planar polar coordinates (r, θ).',
      equations: [
        {
          label: 'Planarity Proof Identity',
          latex: '\\vec{r}(t) \\cdot \\vec{L} = \\vec{r}(t) \\cdot (\\vec{r}(t) \\times m\\vec{v}(t)) = 0',
          context: 'With L fixed in direction, every position vector r(t) lies in the invariable plane r · L̂ = 0.',
        },
        {
          label: 'Degenerate Linear Case (L = 0)',
          latex: '\\vec{L} = \\vec{0} \\implies \\vec{r} \\parallel \\vec{v} \\implies \\text{1D radial plunge or ejection}',
          context: 'When initial velocity has zero transverse component, motion collapses onto a fixed radial line.',
        },
      ],
    },
    visualExplanation: {
      description:
        'A tilted invariable orbital plane passes directly through the force center O with fixed normal vector L standing perpendicular to both r and v throughout the orbit.',
      diagram: {
        kind: 'cf-planar-motion',
        caption: 'Invariant normal vector L locks position r(t) and velocity v(t) onto a single 2D plane through origin O.',
      },
    },
    workedExample: {
      title: 'Finding the Orbital Plane Equation from Initial Conditions',
      problem:
        'A $1.0\\text{ kg}$ particle is launched from $\\vec{r}_0 = (2, 0, 0)\\text{ m}$ with velocity $\\vec{v}_0 = (0, 3, 4)\\text{ m/s}$ under a central force centered at the origin. Find the constant vector $\\vec{L}$ and the Cartesian equation of its orbital plane.',
      given: ['m = 1.0\\text{ kg}', '\\vec{r}_0 = (2, 0, 0)\\text{ m}', '\\vec{v}_0 = (0, 3, 4)\\text{ m/s}'],
      steps: [
        {
          explanation: 'Compute $\\vec{L} = m(\\vec{r}_0 \\times \\vec{v}_0)$.',
          math: '\\vec{L} = 1.0\\,(2\\hat{\\mathbf{i}}) \\times (3\\hat{\\mathbf{j}} + 4\\hat{\\mathbf{k}}) = -8\\hat{\\mathbf{j}} + 6\\hat{\\mathbf{k}}\\text{ kg}\\cdot\\text{m}^2/\\text{s}',
        },
        {
          explanation: 'Impose the planarity condition $\\vec{r} \\cdot \\vec{L} = 0$ for $\\vec{r} = (x, y, z)$.',
          math: '-8y + 6z = 0 \\implies 4y - 3z = 0',
        },
      ],
      answer: 'Motion stays permanently inside the plane $4y - 3z = 0$ with normal $\\vec{L} = (0, -8, 6)\\text{ kg}\\cdot\\text{m}^2/\\text{s}$.',
    },
    simulationId: 'cf-areal-effective',
    checkYourUnderstanding: {
      prompt: 'If a spacecraft starts at r₀ = (0, 0, 5) m with velocity v₀ = (4, 0, 0) m/s under a central force at O, which coordinate stays zero for the entire trajectory?',
      options: ['x(t) = 0 always', 'y(t) = 0 always', 'z(t) = 0 always', 'None; it precesses out of all coordinate planes'],
      correctIndex: 1,
      explanation: 'Here L = m(r₀ × v₀) points purely along +ŷ, so r · L = 0 forces y(t) = 0 forever inside the xz-plane.',
    },
    keywords: ['planar motion', 'invariable plane', 'polar coordinates', 'normal vector', '16.4'],
  },
  {
    id: 'areal-velocity-kepler',
    chapterId: 'central-force-motion',
    order: 5,
    sectionNumber: '16.5',
    title: 'Areal velocity',
    shortDescription:
      'The radius vector sweeps out equal triangular areas in equal time intervals under every central force—not just inverse-square gravity—because areal velocity dA/dt equals L/(2m).',
    conceptIntro:
      'Johannes Kepler deduced empirically from Tycho Brahe’s planetary tables that Mars sweeps equal areas in equal times. Newton proved that this Second Law is actually a universal geometric consequence of angular momentum conservation for any central force whatsoever.',
    physicalInterpretation:
      'During an infinitesimal interval dt, position sweeps a thin triangular wedge of base r and arc r dθ, whose area is dA = ½ r² dθ = ½ |r × dr|. Dividing by dt ties area rate directly to conserved L.',
    mathematicalFormulation: {
      summary:
        'Constant angular momentum L automatically freezes the rate of swept area dA/dt throughout every bound or unbound trajectory.',
      equations: [
        {
          label: 'Differential Areal Velocity',
          latex: '\\frac{dA}{dt} = \\frac{1}{2}r^2\\dot{\\theta} = \\frac{L}{2m} = \\text{const}',
          context: 'Holds for inverse-square gravity, Hooke springs, repulsive Coulomb scattering, and arbitrary f(r).',
        },
        {
          label: 'Integrated Elliptical Period Formula',
          latex: 'A_{\\text{ellipse}} = \\pi a b = \\left(\\frac{L}{2m}\\right) T \\implies T = \\frac{2m\\pi a b}{L}',
          context: 'Relates total orbital period T to semi-axes a, b and angular momentum L.',
        },
      ],
    },
    visualExplanation: {
      description:
        'A narrow long triangular sector near apoapsis and a wide short wedge near periapsis enclose equal shaded area ΔA swept during equal Δt intervals.',
      diagram: {
        kind: 'cf-areal-velocity',
        caption: 'Equal swept areas ΔA = (L/2m)Δt at periapsis and apoapsis during equal elapsed time Δt.',
      },
    },
    workedExample: {
      title: 'Computing Areal Sweep Rate & Swept Sector Area',
      problem:
        'A $4.0\\text{ kg}$ probe moves in a central force field at $r = 3.0\\text{ m}$ with speed $v = 5.0\\text{ m/s}$ directed at angle $\\phi = 36.87^\\circ$ ($\\sin\\phi = 0.6$) from the radial outward line. Find its areal velocity $dA/dt$ and area swept in $10\\text{ s}$.',
      given: ['m = 4.0\\text{ kg}', 'r = 3.0\\text{ m}', 'v = 5.0\\text{ m/s}', '\\sin\\phi = 0.6'],
      steps: [
        {
          explanation: 'Compute angular momentum $L = m r v \\sin\\phi$.',
          math: 'L = (4.0)(3.0)(5.0)(0.6) = 36.0\\text{ kg}\\cdot\\text{m}^2/\\text{s}',
        },
        {
          explanation: 'Divide by $2m$ for constant areal velocity and multiply by $\\Delta t = 10\\text{ s}$.',
          math: '\\frac{dA}{dt} = \\frac{L}{2m} = \\frac{36.0}{8.0} = 4.5\\text{ m}^2/\\text{s}, \\qquad \\Delta A = (4.5)(10) = 45\\text{ m}^2',
        },
      ],
      answer: 'The constant areal velocity is $4.5\\text{ m}^2/\\text{s}$, sweeping $45\\text{ m}^2$ every $10\\text{ s}$.',
    },
    simulationId: 'cf-areal-effective',
    checkYourUnderstanding: {
      prompt: 'Does Kepler’s Equal-Areas Law (constant dA/dt) still hold for a repulsive Coulomb force F(r) = +k/r²?',
      options: [
        'No, because the orbit is an open hyperbola',
        'No, only attractive inverse-square forces obey it',
        'Yes, because F is radial so τ = 0 and L is still conserved',
        'Only if energy E is negative',
      ],
      correctIndex: 2,
      explanation: 'Equal areas per unit time depends exclusively on L = const, which holds for every central force whether attractive or repulsive, bound or unbound.',
    },
    keywords: ['areal velocity', 'Kepler second law', 'equal areas', 'swept area', '16.5'],
  },
  {
    id: 'central-effective-potential',
    chapterId: 'central-force-motion',
    order: 6,
    sectionNumber: '16.6',
    title: 'Effective potential',
    shortDescription:
      'Replacing the angular kinetic energy ½mr²θ̇² with L²/(2mr²) folds orbital rotation into a repulsive centrifugal barrier, converting 2D motion into a 1D energy well U_eff(r).',
    conceptIntro:
      'Once angular momentum L is fixed, transverse motion cannot be chosen freely: squeezing inward toward r → 0 forces tangential speed to spike, costing rotational kinetic energy L²/(2mr²). Treating that rotational cost as a potential-energy term creates a one-dimensional energy diagram.',
    physicalInterpretation:
      'The centrifugal barrier +L²/(2mr²) climbs steeply as 1/r² near the origin, preventing any particle with L ≠ 0 from hitting r = 0 in inverse-square or harmonic fields. Intersections of total energy E with U_eff(r) locate exact radial turning points r_min and r_max.',
    mathematicalFormulation: {
      summary:
        'Total mechanical energy splits cleanly into radial kinetic energy plus the effective potential U_eff(r).',
      equations: [
        {
          label: 'Effective Potential & Total Energy',
          latex: 'E = \\frac{1}{2}m\\dot{r}^2 + U_{\\text{eff}}(r), \\qquad U_{\\text{eff}}(r) = U(r) + \\frac{L^2}{2mr^2}',
          context: 'Motion is strictly allowed only in radii where E ≥ U_eff(r), since ½mṙ² ≥ 0.',
        },
        {
          label: 'Effective Radial Force',
          latex: 'F_{\\text{eff}}(r) = -\\frac{dU_{\\text{eff}}}{dr} = f(r) + \\frac{L^2}{mr^3}',
          context: 'Zeros of U_eff′(r) correspond to exact circular orbits where centrifugal balance holds.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Superposing attractive potential U(r) with the repulsive +L²/(2mr²) centrifugal wall forms an energy trough U_eff(r) whose intersections with horizontal line E bound oscillation between r_min and r_max.',
      diagram: {
        kind: 'cf-effective-potential',
        caption: 'Attractive U(r) plus centrifugal barrier L²/(2mr²) produces U_eff(r) with turning points r_min, r_max.',
      },
    },
    workedExample: {
      title: 'Finding Minimum Effective Potential Energy for Fixed L',
      problem:
        'A particle of mass $m = 1.0\\text{ kg}$ with angular momentum $L = 2.0\\text{ kg}\\cdot\\text{m}^2/\\text{s}$ moves in $U(r) = -6.0/r\\text{ J}$. Locate the minimum of $U_{\\text{eff}}(r)$ and compute its depth.',
      given: ['m = 1.0\\text{ kg}', 'L = 2.0\\text{ kg}\\cdot\\text{m}^2/\\text{s}', 'k = 6.0\\text{ N}\\cdot\\text{m}^2'],
      steps: [
        {
          explanation: 'Set $dU_{\\text{eff}}/dr = 0$ to find the equilibrium radius $r_0$.',
          math: '\\frac{d}{dr}\\left(-\\frac{6.0}{r} + \\frac{4.0}{2(1.0)r^2}\\right) = \\frac{6.0}{r^2} - \\frac{4.0}{r^3} = 0 \\implies r_0 = \\frac{4.0}{6.0} = \\frac{2}{3}\\text{ m}',
        },
        {
          explanation: 'Substitute $r_0 = 2/3\\text{ m}$ into $U_{\\text{eff}}(r)$.',
          math: 'U_{\\text{eff}}(r_0) = -\\frac{6.0}{2/3} + \\frac{2.0}{(2/3)^2} = -9.0 + 4.5 = -4.5\\text{ J}',
        },
      ],
      answer: 'The effective potential minimum sits at $r_0 = 0.667\\text{ m}$ with depth $U_{\\text{eff}}(r_0) = -4.5\\text{ J}$.',
    },
    simulationId: 'cf-areal-effective',
    checkYourUnderstanding: {
      prompt: 'For fixed non-zero angular momentum L in U(r) = −k/r, what happens at radii where total energy E equals U_eff(r)?',
      options: [
        'Total speed v becomes zero',
        'Radial velocity ṙ = 0 (a radial turning point r_min or r_max)',
        'Angular momentum L drops to zero',
        'Centrifugal force vanishes',
      ],
      correctIndex: 1,
      explanation: 'Since E − U_eff(r) = ½mṙ², equality E = U_eff means radial speed ṙ = 0 while transverse velocity L/(mr) remains nonzero.',
    },
    keywords: ['effective potential', 'centrifugal barrier', 'turning points', 'radial kinetic energy', '16.6'],
  },
  {
    id: 'radial-equation-of-motion',
    chapterId: 'central-force-motion',
    order: 7,
    sectionNumber: '16.7',
    title: 'Radial equation of motion',
    shortDescription:
      'In polar coordinates, radial acceleration includes both r̈ and the inward centripetal term −rθ̇², yielding the radial ODE m r̈ = f(r) + L²/(mr³).',
    conceptIntro:
      'Applying Newton’s Second Law in rotating polar unit vectors (r̂, θ̂) separates orbital dynamics into an azimuthal angular-momentum law and a second-order radial differential equation driven solely by r.',
    physicalInterpretation:
      'Notice the extra +L²/(mr³) term on the right-hand side of m r̈ = f(r) + L²/(mr³): even when the true force f(r) is purely attractive, angular momentum creates an outward centrifugal pseudoforce in the radial equation that resists collapse.',
    mathematicalFormulation: {
      summary:
        'Substituting θ̇ = L/(mr²) eliminates angle completely from the radial acceleration law.',
      equations: [
        {
          label: 'Polar Acceleration Decomposition',
          latex: '\\vec{a} = \\bigl(\\ddot{r} - r\\dot{\\theta}^2\\bigr)\\hat{\\mathbf{r}} + \\bigl(r\\ddot{\\theta} + 2\\dot{r}\\dot{\\theta}\\bigr)\\hat{\\boldsymbol{\\theta}}',
          context: 'With F_θ = 0, the θ̂ component gives d(mr²θ̇)/dt = 0 directly.',
        },
        {
          label: 'Radial Equation of Motion',
          latex: 'm\\ddot{r} = f(r) + \\frac{L^2}{mr^3} = -\\frac{dU_{\\text{eff}}}{dr}',
          context: 'Equivalent to 1D Newton dynamics along r inside the effective potential well.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Polar basis vectors r̂ and θ̂ follow the particle along its trajectory, balancing inward physical force f(r) against the effective outward centrifugal push L²/(mr³).',
      diagram: {
        kind: 'cf-radial-eq',
        caption: 'Polar unit vectors r̂, θ̂ and radial force balance between f(r) and centrifugal term L²/(mr³).',
      },
    },
    workedExample: {
      title: 'Radial Acceleration at a Specified Orbit Radius',
      problem:
        'A $0.5\\text{ kg}$ particle with $L = 1.5\\text{ kg}\\cdot\\text{m}^2/\\text{s}$ moves under $f(r) = -8.0/r^2\\text{ N}$. Find its radial acceleration $\\ddot{r}$ at $r = 1.0\\text{ m}$.',
      given: ['m = 0.5\\text{ kg}', 'L = 1.5\\text{ kg}\\cdot\\text{m}^2/\\text{s}', 'r = 1.0\\text{ m}', 'f(1.0) = -8.0\\text{ N}'],
      steps: [
        {
          explanation: 'Evaluate the outward centrifugal term $L^2/(mr^3)$ at $r = 1.0\\text{ m}$.',
          math: '\\frac{L^2}{mr^3} = \\frac{1.5^2}{(0.5)(1.0)^3} = \\frac{2.25}{0.5} = +4.5\\text{ N}',
        },
        {
          explanation: 'Add $f(r)$ and divide by $m$ to obtain $\\ddot{r}$.',
          math: '\\ddot{r} = \\frac{-8.0 + 4.5}{0.5} = -7.0\\text{ m/s}^2',
        },
      ],
      answer: 'At $r = 1.0\\text{ m}$, radial acceleration is $\\ddot{r} = -7.0\\text{ m/s}^2$ (accelerating inward).',
    },
    simulationId: 'cf-areal-effective',
    checkYourUnderstanding: {
      prompt: 'In the radial equation m r̈ = f(r) + L²/(mr³), why is the centrifugal term +L²/(mr³) always positive when L ≠ 0?',
      options: [
        'Because f(r) is repulsive',
        'Because rotating polar vector r̂ curves inward, so moving tangentially adds −rθ̇² to a_r, which shifts to the right side as +mrθ̇² = +L²/(mr³)',
        'Because mass m can be negative',
        'Because Coriolis force points radially outward',
      ],
      correctIndex: 1,
      explanation: 'Polar radial acceleration is r̈ − rθ̇² = f(r)/m; moving −mrθ̇² across the equals sign yields +L²/(mr³).',
    },
    keywords: ['radial equation', 'polar acceleration', 'centrifugal force', 'orbital ODE', '16.7'],
  },
  {
    id: 'binets-equation',
    chapterId: 'central-force-motion',
    order: 8,
    sectionNumber: '16.8',
    title: "Binet's equation",
    shortDescription:
      'Changing variables from time t to polar angle θ and substituting u(θ) = 1/r transforms the nonlinear radial ODE into Jacques Binet’s remarkably clean geometric orbit equation.',
    conceptIntro:
      'Often we care far more about the geometric shape r(θ) of an orbit in space than its time dependence r(t). Substituting u = 1/r eliminates time derivatives altogether using d/dt = (L/m) u² d/dθ.',
    physicalInterpretation:
      'Binet’s equation converts inverse-square attraction f(r) = −k/r² into a driven simple harmonic oscillator u″ + u = mk/L² whose exact solution is a conic section, and solves the inverse problem: given any shape r(θ), differentiating twice reveals the exact force law f(r).',
    mathematicalFormulation: {
      summary:
        'Using the chain rule with θ̇ = (L/m)u² yields a linear second-order ODE whenever f(r) ∝ 1/r², 1/r³, or harmonic r.',
      equations: [
        {
          label: "Binet's Differential Orbit Equation",
          latex: '\\frac{d^2 u}{d\\theta^2} + u = -\\frac{m}{L^2 u^2}\\,f\\!\\left(\\frac{1}{u}\\right), \\qquad u(\\theta) = \\frac{1}{r(\\theta)}',
          context: 'Directly links geometric curvature u″ + u to the radial force law f(r).',
        },
        {
          label: 'Conic Solution for f(r) = −k/r²',
          latex: '\\frac{d^2 u}{d\\theta^2} + u = \\frac{mk}{L^2} \\implies u(\\theta) = \\frac{mk}{L^2}\\bigl(1 + e\\cos\\theta\\bigr)',
          context: 'Recovers every ellipse, parabola, and hyperbola in three lines of algebra.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Mapping radial orbit r(θ) onto reciprocal coordinate u(θ) = 1/r turns Keplerian conics into simple cosine waves oscillating about steady mean value mk/L².',
      diagram: {
        kind: 'cf-binet-eq',
        caption: 'Dual view of orbit geometry r(θ) and harmonic Binet waveform u(θ) = 1/r = (mk/L²)(1 + e cos θ).',
      },
    },
    workedExample: {
      title: 'Deducing the Force Law from a Spiral Trajectory',
      problem:
        'A particle of mass $m$ with angular momentum $L$ traces an exponential spiral $r(\\theta) = r_0 e^{a\\theta}$ ($a > 0$). Use Binet’s equation to find the force law $f(r)$.',
      given: ['r(\\theta) = r_0 e^{a\\theta}', 'u(\\theta) = u_0 e^{-a\\theta}', 'u_0 = 1/r_0'],
      steps: [
        {
          explanation: 'Differentiate $u(\\theta) = u_0 e^{-a\\theta}$ twice with respect to $\\theta$.',
          math: '\\frac{du}{d\\theta} = -a u, \\qquad \\frac{d^2 u}{d\\theta^2} = +a^2 u',
        },
        {
          explanation: 'Substitute into Binet’s equation to solve for $f(1/u) = f(r)$.',
          math: 'f(r) = -\\frac{L^2 u^2}{m}(a^2 + 1)u = -\\frac{L^2(1 + a^2)}{m r^3}',
        },
      ],
      answer: 'An exponential spiral requires an attractive inverse-cube force $f(r) = -\\frac{L^2(1+a^2)}{m}\\frac{1}{r^3}$.',
    },
    simulationId: 'cf-binet-laws',
    checkYourUnderstanding: {
      prompt: 'In Binet’s equation with u = 1/r, what must the right-hand side −(m / L²u²) f(1/u) reduce to in order to produce pure harmonic oscillations u″ + u = constant?',
      options: [
        'Proportional to u⁻³',
        'A constant (meaning f(r) ∝ 1/r²)',
        'Proportional to u (meaning f(r) ∝ 1/r³)',
        'Zero (free straight-line motion)',
      ],
      correctIndex: 1,
      explanation: 'Because 1/u² = r², setting −(m / L²u²) f(r) = constant directly forces f(r) ∝ −1/r².',
    },
    keywords: ["Binet's equation", 'reciprocal radius', 'inverse problem', 'orbit shape', '16.8'],
  },
  {
    id: 'circular-orbits-central',
    chapterId: 'central-force-motion',
    order: 9,
    sectionNumber: '16.9',
    title: 'Circular orbits',
    shortDescription:
      'A circular orbit of constant radius r₀ occurs whenever inward attractive force −f(r₀) exactly supplies the required centripetal acceleration mv₀²/r₀ = L²/(mr₀³).',
    conceptIntro:
      'Every attractive central force f(r) < 0 admits circular trajectories at any radius where centripetal demand balances physical pull. On the effective potential diagram, circular orbits sit squarely at stationary points dU_eff/dr = 0.',
    physicalInterpretation:
      'For a general power-law attraction f(r) = −k rⁿ, equilibrium requires k r₀ⁿ = L²/(m r₀³), tying circular orbital speed v₀ = √(k r₀^(n+1)/m) and period T₀ directly to exponent n.',
    mathematicalFormulation: {
      summary:
        'Setting r̈ = 0 in the radial equation pins down radius r₀, speed v₀, and orbital period T₀.',
      equations: [
        {
          label: 'Circular Force Balance Condition',
          latex: 'f(r_0) + \\frac{L^2}{m r_0^3} = 0 \\iff |f(r_0)| = \\frac{m v_0^2}{r_0}',
          context: 'Equivalent to requiring dU_eff/dr = 0 at r = r₀.',
        },
        {
          label: 'Power-Law Circular Scaling (f = −k rⁿ)',
          latex: 'r_0^{n+3} = \\frac{L^2}{mk}, \\qquad T_0 = 2\\pi\\sqrt{\\frac{m}{k}}\\,r_0^{(1-n)/2}',
          context: 'For gravity (n = −2), T₀ ∝ r₀^(3/2) recovers Kepler’s Third Law; for harmonic force (n = +1), T₀ is independent of r₀.',
        },
      ],
    },
    visualExplanation: {
      description:
        'A particle traces radius r₀ at constant speed v₀ tangent to the circle while inward pull f(r₀) and effective centrifugal balance zero out dU_eff/dr at the stationary point.',
      diagram: {
        kind: 'cf-circular-orbits',
        caption: 'Circular equilibrium at r = r₀ where −dU_eff/dr = 0 and |f(r₀)| = mv₀²/r₀.',
      },
    },
    workedExample: {
      title: 'Circular Radius & Period for a Power-Law Force',
      problem:
        'A $1.0\\text{ kg}$ particle moves in $f(r) = -16 r^{-2}\\text{ N}$ ($k = 16\\text{ N}\\cdot\\text{m}^2$, $n = -2$) with angular momentum $L = 8.0\\text{ kg}\\cdot\\text{m}^2/\\text{s}$. Find the circular orbit radius $r_0$ and period $T_0$.',
      given: ['m = 1.0\\text{ kg}', 'k = 16\\text{ N}\\cdot\\text{m}^2', 'L = 8.0\\text{ kg}\\cdot\\text{m}^2/\\text{s}', 'n = -2'],
      steps: [
        {
          explanation: 'Use $r_0^{n+3} = L^2/(mk)$ with $n + 3 = 1$.',
          math: 'r_0^1 = \\frac{8.0^2}{(1.0)(16)} = \\frac{64}{16} = 4.0\\text{ m}',
        },
        {
          explanation: 'Compute tangential speed $v_0 = L/(m r_0)$ and orbital period $T_0 = 2\\pi r_0 / v_0$.',
          math: 'v_0 = \\frac{8.0}{(1.0)(4.0)} = 2.0\\text{ m/s}, \\qquad T_0 = \\frac{2\\pi(4.0)}{2.0} = 4\\pi\\text{ s} \\approx 12.57\\text{ s}',
        },
      ],
      answer: 'The circular orbit lies at $r_0 = 4.0\\text{ m}$ with constant speed $2.0\\text{ m/s}$ and period $12.57\\text{ s}$.',
    },
    simulationId: 'cf-circular-stability',
    checkYourUnderstanding: {
      prompt: 'For which central force power exponent n in f(r) = −k rⁿ do all circular orbits have the exact same orbital period regardless of radius r₀?',
      options: ['n = −2 (inverse-square)', 'n = −1 (logarithmic potential)', 'n = 0 (constant force)', 'n = +1 (isotropic harmonic force)'],
      correctIndex: 3,
      explanation: 'In T₀ ∝ r₀^((1−n)/2), the exponent (1−n)/2 vanishes strictly when n = +1, making harmonic orbits isochronous.',
    },
    keywords: ['circular orbit', 'centripetal balance', 'Kepler third law', 'isochronous', '16.9'],
  },
  {
    id: 'stability-of-circular-orbits',
    chapterId: 'central-force-motion',
    order: 10,
    sectionNumber: '16.10',
    title: 'Stability of circular orbits',
    shortDescription:
      'Small radial nudges around a circular orbit r₀ oscillate stably only when U_eff″(r₀) > 0, which for power laws f(r) = −k rⁿ holds strictly when n > −3.',
    conceptIntro:
      'Finding a circular balance point dU_eff/dr = 0 does not guarantee an orbit survives real-world perturbations. A circular trajectory is stable only if U_eff(r) curves upward like a valley rather than peaking upside-down like a ridge.',
    physicalInterpretation:
      'Expanding U_eff(r₀ + δr) to second order gives m δr̈ + U_eff″(r₀) δr = 0. When f(r) = −k rⁿ, the second derivative simplifies cleanly to U_eff″(r₀) = (L²/(mr₀⁴))(n + 3). If n > −3, δr oscillates as a stable rosette; if n < −3, the particle either spirals inward to collapse or flies outward.',
    mathematicalFormulation: {
      summary:
        'The stability sign n + 3 > 0 also sets the exact ratio between radial oscillation frequency ω_r and angular orbital frequency ω_θ.',
      equations: [
        {
          label: 'Second-Derivative Stability Criterion',
          latex: 'U_{\\text{eff}}\'\'(r_0) = -f\'(r_0) + \\frac{3L^2}{mr_0^4} = \\frac{L^2}{mr_0^4}(n + 3) > 0 \\iff n > -3',
          context: 'Any attractive power law steeper than 1/r³ makes all circular orbits unstable.',
        },
        {
          label: 'Radial vs. Orbital Frequency & Apsidal Angle',
          latex: '\\frac{\\omega_r}{\\omega_{\\theta}} = \\sqrt{n + 3}, \\qquad \\Delta\\theta_{\\text{apsidal}} = \\frac{\\pi}{\\sqrt{n + 3}}',
          context: 'Gives the exact angular advance from periapsis to apoapsis during nearly circular orbits.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Contrasts an upward valley in U_eff(r) (n > −3) yielding gentle radial oscillations and precessing rosettes against an inverted ridge (n < −3) causing runaway collapse or escape.',
      diagram: {
        kind: 'cf-orbit-stability',
        caption: 'Effective potential curvature test: U_eff″(r₀) > 0 when n > −3 (stable) vs. U_eff″(r₀) < 0 when n < −3 (unstable).',
      },
    },
    workedExample: {
      title: 'Apsidal Precession Rate Near a Circular Orbit',
      problem:
        'Suppose a central force behaves as $f(r) = -k r^{-2.5}$ ($n = -2.5$). Is a circular orbit stable? If perturbed slightly, find the ratio $\\omega_r / \\omega_\\theta$ and apsidal angle $\\Delta\\theta_{\\text{apsidal}}$.',
      given: ['n = -2.5', 'n + 3 = 0.5'],
      steps: [
        {
          explanation: 'Check the stability inequality $n + 3 > 0$.',
          math: 'n + 3 = -2.5 + 3 = +0.5 > 0 \\implies \\text{Stable}',
        },
        {
          explanation: 'Compute frequency ratio and half-oscillation angular advance $\\Delta\\theta_{\\text{apsidal}}$.',
          math: '\\frac{\\omega_r}{\\omega_\\theta} = \\sqrt{0.5} \\approx 0.707, \\qquad \\Delta\\theta_{\\text{apsidal}} = \\frac{180^\\circ}{\\sqrt{0.5}} \\approx 254.6^\\circ',
        },
      ],
      answer: 'The circular orbit is stable ($n = -2.5 > -3$), but periapsis-to-apoapsis spans $254.6^\\circ$, producing an open precessing rosette.',
    },
    simulationId: 'cf-circular-stability',
    checkYourUnderstanding: {
      prompt: 'For a nearly circular orbit in an attractive central force f(r) = −k rⁿ, which exponent n produces unstable collapse or runaway upon the tiniest radial perturbation?',
      options: ['n = +1', 'n = −1.5', 'n = −2', 'n = −3.5'],
      correctIndex: 3,
      explanation: 'Since stability requires n + 3 > 0, n = −3.5 gives n + 3 = −0.5 < 0, putting the circular radius on an upside-down potential peak.',
    },
    keywords: ['orbit stability', 'apsidal angle', 'effective potential curvature', 'precession', '16.10'],
  },
  {
    id: 'inverse-square-central-force',
    chapterId: 'central-force-motion',
    order: 11,
    sectionNumber: '16.11',
    title: 'Inverse-square force',
    shortDescription:
      'For f(r) = −k/r², Binet’s equation integrates cleanly into conic sections r(θ) = p / (1 + e cos θ), classifying every trajectory into circles, ellipses, parabolas, or hyperbolas by energy E.',
    conceptIntro:
      'From planetary orbits and binary stars to bound atomic Coulomb motion, the inverse-square force is the defining system of classical mechanics. It explains all three of Kepler’s Laws and possesses a hidden conserved vector—the Laplace–Runge–Lenz vector—that keeps bound ellipses locked without precession.',
    physicalInterpretation:
      'The semi-latus rectum p = L²/(mk) sets orbit size from angular momentum, while eccentricity e = √(1 + 2EL²/(mk²)) sets shape strictly from total energy E: E < 0 gives bound ellipses (0 ≤ e < 1), E = 0 gives parabolic escape (e = 1), and E > 0 gives hyperbolic flybys (e > 1).',
    mathematicalFormulation: {
      summary:
        'Energy and angular momentum uniquely specify semi-major axis a = −k/(2E) and eccentricity e across every conic branch.',
      equations: [
        {
          label: 'Conic Polar Trajectory & Eccentricity',
          latex: 'r(\\theta) = \\frac{p}{1 + e\\cos\\theta}, \\qquad p = \\frac{L^2}{mk}, \\qquad e = \\sqrt{1 + \\frac{2 E L^2}{m k^2}}',
          context: 'One equation describes circles (e = 0), ellipses (e < 1), parabolas (e = 1), and hyperbolas (e > 1).',
        },
        {
          label: 'Semi-Major Axis & Kepler Third Law',
          latex: 'a = -\\frac{k}{2E}\\;(E < 0), \\qquad T^2 = \\frac{4\\pi^2 m}{k}\\,a^3',
          context: 'Bound orbital period depends exclusively on semi-major axis a, not eccentricity.',
        },
      ],
    },
    visualExplanation: {
      description:
        'A family of orbits sharing focus O and periapsis switches smoothly from circle (e = 0, E = E_min) to ellipse (0 < e < 1, E < 0), parabola (e = 1, E = 0), and hyperbola (e > 1, E > 0).',
      diagram: {
        kind: 'cf-inverse-square',
        caption: 'Conic sections sharing focus O governed by energy E and eccentricity e = √(1 + 2EL²/mk²).',
      },
    },
    workedExample: {
      title: 'Classifying a Spacecraft Orbit via Energy & Angular Momentum',
      problem:
        'A probe ($m = 1.0\\text{ kg}$) in $f(r) = -8.0/r^2\\text{ N}$ ($k = 8.0\\text{ N}\\cdot\\text{m}^2$) has $L = 4.0\\text{ kg}\\cdot\\text{m}^2/\\text{s}$ and total energy $E = -1.5\\text{ J}$. Find semi-latus rectum $p$, eccentricity $e$, periapsis $r_p$, and apoapsis $r_a$.',
      given: ['m = 1.0\\text{ kg}', 'k = 8.0\\text{ N}\\cdot\\text{m}^2', 'L = 4.0\\text{ kg}\\cdot\\text{m}^2/\\text{s}', 'E = -1.5\\text{ J}'],
      steps: [
        {
          explanation: 'Compute semi-latus rectum $p = L^2/(mk)$ and eccentricity $e$.',
          math: 'p = \\frac{4.0^2}{(1.0)(8.0)} = 2.0\\text{ m}, \\qquad e = \\sqrt{1 + \\frac{2(-1.5)(16)}{(1.0)(64)}} = \\sqrt{1 - 0.75} = 0.5',
        },
        {
          explanation: 'Evaluate $r_p = p/(1+e)$ and $r_a = p/(1-e)$.',
          math: 'r_p = \\frac{2.0}{1 + 0.5} = 1.33\\text{ m}, \\qquad r_a = \\frac{2.0}{1 - 0.5} = 4.00\\text{ m}',
        },
      ],
      answer: 'The orbit is a bound ellipse with $e = 0.50$, periapsis $1.33\\text{ m}$, and apoapsis $4.00\\text{ m}$.',
    },
    simulationId: 'cf-binet-laws',
    checkYourUnderstanding: {
      prompt: 'For a comet in an attractive inverse-square field f(r) = −k/r², what happens to its semi-major axis a and eccentricity e if total energy E increases up to E = 0 while L stays fixed?',
      options: [
        'It shrinks to a circle at the origin',
        'Eccentricity approaches e = 1 and the ellipse stretches into an unbound parabola',
        'It reverses orbital direction',
        'Its period T stays identical while radius grows',
      ],
      correctIndex: 1,
      explanation: 'At E = 0, e = √(1 + 0) = 1 and apoapsis p/(1 − e) diverges to infinity, turning the ellipse into a parabolic escape trajectory.',
    },
    keywords: ['inverse square force', 'Kepler orbits', 'eccentricity', 'conic sections', '16.11'],
  },
  {
    id: 'inverse-cube-central-force',
    chapterId: 'central-force-motion',
    order: 12,
    sectionNumber: '16.12',
    title: 'Inverse-cube force',
    shortDescription:
      'In an inverse-cube field f(r) = −k/r³, the force matches the 1/r³ scaling of the centrifugal barrier exactly, giving Cotes spirals with no stable non-circular closed orbits.',
    conceptIntro:
      'An inverse-cube central force occupies the exact razor-thin boundary (n = −3) between stable rosettes and inevitable spiral collapse. Because U(r) = −k/(2r²) has the exact same radial exponent as +L²/(2mr²), angular momentum cannot always build a barrier near r = 0.',
    physicalInterpretation:
      'Notice U_eff(r) = (L² − mk)/(2mr²). When L² > mk, the net potential is purely repulsive and trajectories scatter outward along sinusoidal Cotes spirals; when L² < mk, U_eff turns wholly attractive down to −∞, causing the particle to spiral relentlessly into the origin.',
    mathematicalFormulation: {
      summary:
        'Binet’s equation u″ + (1 − mk/L²)u = 0 produces either trigonometric oscillations (L² > mk) or hyperbolic spiral collapse (L² < mk).',
      equations: [
        {
          label: 'Inverse-Cube Effective Potential & Binet ODE',
          latex: 'U_{\\text{eff}}(r) = \\frac{L^2 - mk}{2mr^2}, \\qquad \\frac{d^2u}{d\\theta^2} + \\beta^2 u = 0, \\quad \\beta^2 = 1 - \\frac{mk}{L^2}',
          context: 'Critical threshold occurs at L² = mk (β² = 0), where any radius admits a neutral circle.',
        },
        {
          label: 'Cotes Spiral Regimes',
          latex: 'u(\\theta) = \\begin{cases} A\\cos(\\beta\\theta - \\delta) & (\\beta^2 > 0:\\text{ scattering}) \\\\ C_1\\cosh(\\gamma\\theta) + C_2\\sinh(\\gamma\\theta) & (\\beta^2 = -\\gamma^2 < 0:\\text{ plunge}) \\end{cases}',
          context: 'Orbits cannot oscillate between two finite turning points; they either escape or crash into r = 0.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Side-by-side trajectories show an outward Cotes scattering curve when L² > mk (β² > 0) versus an inward collapsing spiral into center O when L² < mk (β² < 0).',
      diagram: {
        kind: 'cf-inverse-cube',
        caption: 'Inverse-cube bifurcation at L² = mk: repulsive Cotes scattering (β² > 0) vs. catastrophic inward spiral (β² < 0).',
      },
    },
    workedExample: {
      title: 'Critical Angular Momentum for Inverse-Cube Collapse',
      problem:
        'A $2.0\\text{ kg}$ particle moves under $f(r) = -18.0/r^3\\text{ N}$ ($k = 18.0\\text{ N}\\cdot\\text{m}^3$). Find the critical angular momentum $L_{\\text{crit}}$, and determine the regime $\\beta^2$ when $L = 4.0\\text{ kg}\\cdot\\text{m}^2/\\text{s}$.',
      given: ['m = 2.0\\text{ kg}', 'k = 18.0\\text{ N}\\cdot\\text{m}^3', 'L = 4.0\\text{ kg}\\cdot\\text{m}^2/\\text{s}'],
      steps: [
        {
          explanation: 'Set $L_{\\text{crit}}^2 = m k$ to find the critical boundary.',
          math: 'L_{\\text{crit}} = \\sqrt{(2.0)(18.0)} = \\sqrt{36} = 6.0\\text{ kg}\\cdot\\text{m}^2/\\text{s}',
        },
        {
          explanation: 'Evaluate $\\beta^2 = 1 - mk/L^2$ at $L = 4.0 < 6.0$.',
          math: '\\beta^2 = 1 - \\frac{36}{4.0^2} = 1 - 2.25 = -1.25 < 0',
        },
      ],
      answer: 'Since $L = 4.0 < L_{\\text{crit}} = 6.0\\text{ kg}\\cdot\\text{m}^2/\\text{s}$, $\\beta^2 = -1.25 < 0$ and the particle spirals inward into $r = 0$.',
    },
    simulationId: 'cf-binet-laws',
    checkYourUnderstanding: {
      prompt: 'Why can an attractive inverse-cube force f(r) = −k/r³ never trap a particle in a bounded non-circular ellipse or stable rosette?',
      options: [
        'Because angular momentum is not conserved',
        'Because U(r) = −k/(2r²) has the exact same 1/r² exponent as the centrifugal barrier, leaving U_eff(r) monotonic with zero energy minimum',
        'Because radial force exceeds tangential force',
        'Because Binet’s equation breaks down for n = −3',
      ],
      correctIndex: 1,
      explanation: 'Since U_eff(r) = (L² − mk)/(2mr²), it is strictly positive everywhere or strictly negative everywhere, offering no trough between an inner wall and outer wall.',
    },
    keywords: ['inverse cube force', 'Cotes spirals', 'centrifugal collapse', 'critical angular momentum', '16.12'],
  },
  {
    id: 'harmonic-central-force-potential',
    chapterId: 'central-force-motion',
    order: 13,
    sectionNumber: '16.13',
    title: 'Harmonic central-force potential',
    shortDescription:
      'An isotropic 3D Hooke potential U(r) = ½ k r² pulls linearly inward with f(r) = −k r, producing closed ellipses centered on the force origin O rather than at a focus.',
    conceptIntro:
      'A spherical harmonic trap—modeling a small mass on an ideal elastic tether, vibrations in a crystal lattice, or uniform-density interior gravitation inside a planet—pulls harder the farther the particle moves outward.',
    physicalInterpretation:
      'In Cartesian coordinates, F = −k r splits completely into uncoupled harmonic oscillators x(t) = A cos(ωt) and y(t) = B sin(ωt) with identical frequency ω = √(k/m). Consequently every trajectory is a closed origin-centered ellipse completing two radial bounces (r_min to r_max) per single revolution.',
    mathematicalFormulation: {
      summary:
        'All harmonic central orbits are bound (since U(r) → +∞) and strictly closed with orbital period T = 2π√(m/k).',
      equations: [
        {
          label: 'Isotropic Hooke Force & Potential',
          latex: '\\vec{F}(\\vec{r}) = -k\\vec{r}, \\qquad U(r) = \\frac{1}{2}k r^2, \\qquad \\omega = \\sqrt{\\frac{k}{m}}',
          context: 'Cartesian axes decouple cleanly into identical frequency oscillators.',
        },
        {
          label: 'Origin-Centered Ellipse & Turning Radii',
          latex: '\\frac{1}{r(\\theta)^2} = \\frac{mE}{L^2} + \\sqrt{\\left(\\frac{mE}{L^2}\\right)^2 - \\frac{mk}{L^2}}\\cos(2\\theta)',
          context: 'Notice the factor cos(2θ): radius oscillates twice per full 2π orbit, giving apsidal angle 90°.',
        },
      ],
    },
    visualExplanation: {
      description:
        'An origin-centered ellipse has force center O right at its geometric center with two identical periapses (θ = 0, π) and two apoapses (θ = π/2, 3π/2), contrasting sharply with a focus-centered Kepler ellipse.',
      diagram: {
        kind: 'cf-harmonic-potential',
        caption: 'Isotropic harmonic orbit U(r) = ½kr² forms a closed ellipse centered at origin O with cos(2θ) symmetry.',
      },
    },
    workedExample: {
      title: 'Semi-Axes & Minimum Energy of a Harmonic Central Orbit',
      problem:
        'A $1.0\\text{ kg}$ mass in an isotropic spring trap ($k = 4.0\\text{ N/m}$) orbits with $L = 3.0\\text{ kg}\\cdot\\text{m}^2/\\text{s}$ and total energy $E = 10.0\\text{ J}$. Find its minimum circular energy $E_{\\min}$ and semi-axes $r_{\\min}$ and $r_{\\max}$.',
      given: ['m = 1.0\\text{ kg}', 'k = 4.0\\text{ N/m}', 'L = 3.0\\text{ kg}\\cdot\\text{m}^2/\\text{s}', 'E = 10.0\\text{ J}'],
      steps: [
        {
          explanation: 'Find $\\omega = \\sqrt{k/m}$ and minimum circular energy $E_{\\min} = L\\omega$.',
          math: '\\omega = \\sqrt{\\frac{4.0}{1.0}} = 2.0\\text{ rad/s}, \\qquad E_{\\min} = (3.0)(2.0) = 6.0\\text{ J}',
        },
        {
          explanation: 'Evaluate $u^2 = 1/r^2$ extrema using $(mE/L^2) \\pm \\sqrt{(mE/L^2)^2 - mk/L^2}$.',
          math: '\\frac{mE}{L^2} = \\frac{10}{9}, \\qquad \\sqrt{\\left(\\frac{10}{9}\\right)^2 - \\frac{4}{9}} = \\frac{\\sqrt{64}}{9} = \\frac{8}{9} \\implies r_{\\min} = \\sqrt{\\frac{9}{18}} = 0.707\\text{ m}, \\; r_{\\max} = \\sqrt{\\frac{9}{2}} = 2.121\\text{ m}',
        },
      ],
      answer: 'Minimum allowed energy is $6.0\\text{ J}$; at $E = 10.0\\text{ J}$ the centered ellipse spans $r_{\\min} = 0.71\\text{ m}$ to $r_{\\max} = 2.12\\text{ m}$.',
    },
    simulationId: 'cf-binet-laws',
    checkYourUnderstanding: {
      prompt: 'How many periapses (closest approaches) and apoapses (farthest points) does a non-circular isotropic harmonic orbit U(r) = ½kr² pass through in one complete 360° revolution?',
      options: [
        '1 periapsis and 1 apoapsis (like Kepler)',
        '2 periapses and 2 apoapses (because cos 2θ repeats every 180°)',
        '4 periapses and 4 apoapses',
        'Infinitely many because it never closes',
      ],
      correctIndex: 1,
      explanation: 'Because O sits at the center of the ellipse rather than at one focus, both ends of the minor axis are periapses and both ends of the major axis are apoapses.',
    },
    keywords: ['harmonic central potential', 'Hooke force', 'centered ellipse', 'oscillator', '16.13'],
  },
  {
    id: 'bertrands-theorem',
    chapterId: 'central-force-motion',
    order: 14,
    sectionNumber: '16.14',
    title: "Bertrand's theorem",
    shortDescription:
      'Among all central-force laws capable of sustaining stable circular orbits, only two potentials—inverse-square (−k/r) and isotropic harmonic (+½kr²)—guarantee that every bounded orbit is strictly closed.',
    conceptIntro:
      'Why do planets trace repeating ellipses decade after decade instead of winding into space-filling star patterns? In 1873 Joseph Bertrand proved mathematically that orbital closure for arbitrary bound initial conditions is an extraordinary rarity.',
    physicalInterpretation:
      'Closure requires the ratio of radial bounce frequency to angular orbital frequency ω_r / ω_θ = √(n + 3) to remain a fixed rational number independent of energy E or eccentricity. Only n = −2 (ratio 1:1) and n = +1 (ratio 2:1) satisfy nonlinear perturbation consistency across all amplitudes; every other exponent yields apsidal precession.',
    mathematicalFormulation: {
      summary:
        'Evaluating √(n + 3) along with higher-order anharmonicity eliminates every power law except gravity/Coulomb and the 3D harmonic oscillator.',
      equations: [
        {
          label: 'Small-Oscillation Closure Condition',
          latex: '\\frac{\\omega_r}{\\omega_{\\theta}} = \\sqrt{n + 3} = \\frac{p}{q} \\in \\mathbb{Q}',
          context: 'Although any rational √(n+3) closes in the tiny-amplitude limit, larger amplitudes drift for all n ≠ −2, +1.',
        },
        {
          label: 'The Two Unique Bertrand Potentials',
          latex: 'U(r) = -\\frac{k}{r} \\;\\bigl(n = -2,\\; \\tfrac{\\omega_r}{\\omega_\\theta} = 1\\bigr) \\qquad \\text{and} \\qquad U(r) = \\frac{1}{2}kr^2 \\;\\bigl(n = +1,\\; \\tfrac{\\omega_r}{\\omega_\\theta} = 2\\bigr)',
          context: 'All other attractive power laws (e.g., n = −2.1 or −1.5) generate open precessing rosettes.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Displays a closed 1:1 Kepler ellipse (n = −2) and closed 2:1 harmonic ellipse (n = +1) beside a continuously precessing rosette orbit for non-Bertrand force exponent n = −2.2.',
      diagram: {
        kind: 'cf-bertrand-theorem',
        caption: 'Bertrand’s theorem: exact closure uniquely for n = −2 and n = +1 vs. precessing rosettes for other exponents.',
      },
    },
    workedExample: {
      title: 'Checking Apsidal Precession Against Bertrand Exponents',
      problem:
        'A General Relativity correction slightly steepens gravity to an effective exponent $n = -2.08$. Compute $\\omega_r/\\omega_\\theta$ and find how many degrees the perihelion advances per full orbital period ($2\\Delta\\theta_{\\text{apsidal}} - 360^\\circ$).',
      given: ['n = -2.08', 'n + 3 = 0.92'],
      steps: [
        {
          explanation: 'Compute $\\sqrt{n + 3}$ and full radial period angular advance $360^\\circ / \\sqrt{n+3}$.',
          math: '\\sqrt{0.92} \\approx 0.95917, \\qquad \\Delta\\theta_{\\text{cycle}} = \\frac{360^\\circ}{0.95917} \\approx 375.32^\\circ',
        },
        {
          explanation: 'Subtract $360^\\circ$ to isolate per-orbit forward perihelion precession.',
          math: '\\Delta\\theta_{\\text{prec}} = 375.32^\\circ - 360^\\circ = +15.32^\\circ\\text{ per orbit}',
        },
      ],
      answer: 'Steepening gravity slightly past $n = -2$ breaks Bertrand closure and makes perihelion precess forward by $+15.3^\\circ$ every revolution.',
    },
    simulationId: 'cf-bertrand-scattering',
    checkYourUnderstanding: {
      prompt: 'According to Bertrand’s theorem, which pair of central force laws guarantees that every bound trajectory closes upon itself without precession?',
      options: [
        'f(r) = −k/r and f(r) = −k/r³',
        'f(r) = −k/r² and f(r) = −k r',
        'f(r) = −k/r² and f(r) = −k/r⁴',
        'f(r) = −k and f(r) = −k r²',
      ],
      correctIndex: 1,
      explanation: 'Only the inverse-square force (n = −2, Kepler ellipse) and linear restoring force (n = +1, centered harmonic ellipse) satisfy Bertrand’s closure theorem.',
    },
    keywords: ["Bertrand's theorem", 'closed orbits', 'precessing rosette', '16.14'],
  },
  {
    id: 'scattering-in-central-potentials',
    chapterId: 'central-force-motion',
    order: 15,
    sectionNumber: '16.15',
    title: 'Scattering in central potentials',
    shortDescription:
      'Particles fired with positive energy E > 0 and impact parameter b deflect along open hyperbolas through scattering angle θ_scat, defining the differential cross section dσ/dΩ.',
    conceptIntro:
      'When two particles cannot form a bound orbit (or collide with positive energy), tracking how asymptotic deflection angle θ depends on aim offset b probes forces invisible to direct sight—just as Ernest Rutherford discovered the compact atomic nucleus in 1911.',
    physicalInterpretation:
      'Impact parameter b is the perpendicular offset between the incoming line of flight and the force center O, locking angular momentum L = b√(2mE). Smaller impact parameters plunge closer to the target, experience stronger radial force, and deflect through larger angles θ_scat.',
    mathematicalFormulation: {
      summary:
        'Connecting b(θ) to solid angle dΩ = 2π sin θ dθ yields the famous Rutherford differential scattering cross section.',
      equations: [
        {
          label: 'Impact Parameter & Inverse-Square Deflection Law',
          latex: 'L = b\\sqrt{2mE}, \\qquad b = \\frac{k}{2E}\\cot\\!\\left(\\frac{\\theta_{\\text{scat}}}{2}\\right)',
          context: 'Applies identically in magnitude to both repulsive (+k/r²) and attractive (−k/r²) Coulomb/gravity scattering.',
        },
        {
          label: 'Differential Cross Section (Rutherford Formula)',
          latex: '\\frac{d\\sigma}{d\\Omega} = \\frac{b}{\\sin\\theta}\\left|\\frac{db}{d\\theta}\\right| = \\left(\\frac{k}{4E}\\right)^{\\!2}\\frac{1}{\\sin^4(\\theta/2)}',
          context: 'Quantifies effective target area per unit solid angle scattered into direction θ.',
        },
      ],
    },
    visualExplanation: {
      description:
        'An incoming beam enters horizontally with perpendicular offset b past target center O, bends along a hyperbolic asymptote through deflection angle θ_scat, and reaches closest approach r_min.',
      diagram: {
        kind: 'cf-scattering',
        caption: 'Central-potential scattering geometry showing impact parameter b, closest approach r_min, and deflection angle θ_scat.',
      },
    },
    workedExample: {
      title: 'Rutherford Deflection Angle & Differential Cross Section',
      problem:
        'A particle enters a repulsive Coulomb/inverse-square potential with $k = 10.0\\text{ N}\\cdot\\text{m}^2$, energy $E = 2.5\\text{ J}$, and impact parameter $b = 2.0\\text{ m}$. Find the deflection angle $\\theta_{\\text{scat}}$ and differential cross section $d\\sigma/d\\Omega$.',
      given: ['k = 10.0\\text{ N}\\cdot\\text{m}^2', 'E = 2.5\\text{ J}', 'b = 2.0\\text{ m}'],
      steps: [
        {
          explanation: 'Use $\\tan(\\theta_{\\text{scat}}/2) = k / (2 E b)$.',
          math: '\\tan\\!\\left(\\frac{\\theta_{\\text{scat}}}{2}\\right) = \\frac{10.0}{2(2.5)(2.0)} = 1.0 \\implies \\theta_{\\text{scat}} = 2(45^\\circ) = 90^\\circ',
        },
        {
          explanation: 'Evaluate Rutherford’s differential cross section at $\\theta_{\\text{scat}} = 90^\\circ$ ($\\sin 45^\\circ = 1/\\sqrt{2}$).',
          math: '\\frac{d\\sigma}{d\\Omega} = \\left(\\frac{10.0}{4(2.5)}\\right)^2 \\frac{1}{(1/\\sqrt{2})^4} = (1.0)^2 \\cdot 4 = 4.0\\text{ m}^2/\\text{sr}',
        },
      ],
      answer: 'The particle deflects by $\\theta_{\\text{scat}} = 90^\\circ$ with differential cross section $d\\sigma/d\\Omega = 4.0\\text{ m}^2/\\text{sr}$.',
    },
    simulationId: 'cf-bertrand-scattering',
    checkYourUnderstanding: {
      prompt: 'In Rutherford inverse-square scattering, if you double the incident kinetic energy E while keeping impact parameter b fixed, what happens to tan(θ_scat / 2)?',
      options: [
        'It doubles',
        'It halves (smaller deflection angle)',
        'It drops to one-quarter',
        'It stays unchanged',
      ],
      correctIndex: 1,
      explanation: 'Since tan(θ/2) = k/(2Eb), faster particles spend less time near the scatterer, halving tan(θ/2) when E doubles.',
    },
    keywords: ['scattering', 'impact parameter', 'Rutherford cross section', 'hyperbolic deflection', '16.15'],
  },
];
