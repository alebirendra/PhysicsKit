import type { TopicItem } from '../../../../types/physics';

export const VARIATIONAL_GEOMETRIC_TOPICS: TopicItem[] = [
  {
    id: 'vgm-hamiltons-principle',
    chapterId: 'variational-geometric-mechanics',
    order: 1,
    sectionNumber: '38.1',
    title: "Hamilton's principle",
    shortDescription:
      'Formulate finite-dimensional mechanical evolution as a stationary point of Hamilton’s action functional over fixed-endpoint configuration paths.',
    conceptIntro:
      'Rather than solving differential force laws locally instant-by-instant, Hamilton’s principle evaluates a single scalar functional S[q] = ∫_{t₁}^{t₂} L(q, q̇, t) dt across all smooth trial paths sharing fixed endpoints q(t₁) and q(t₂). The physical trajectory is uniquely singled out by stationarity δS = 0, which holds even under arbitrary time-dependent constraints and coordinate transformations.',
    physicalInterpretation:
      'In configuration manifold Q, neighboring trial paths δq(t) vanish at both endpoints while leaving time t fixed (isochronous variations). Integrating by parts transfers the time derivative off δq̇, producing the coordinate-covariant Euler–Lagrange 1-form equation.',
    mathematicalFormulation: {
      summary:
        'Stationarity of Hamilton’s action under fixed-endpoint isochronous variations yields the covariant Euler–Lagrange equations:',
      equations: [
        {
          label: "Hamilton's Stationary Action",
          latex: '\\delta S[\\mathbf{q}] = \\delta \\int_{t_1}^{t_2} L(\\mathbf{q}, \\dot{\\mathbf{q}}, t)\\,dt = 0, \\quad \\delta\\mathbf{q}(t_1) = \\delta\\mathbf{q}(t_2) = \\mathbf{0}',
          context: 'Isosynchronous variation holds t₁ and t₂ fixed while perturbing spatial configuration curves.',
        },
        {
          label: 'Euler–Lagrange Covariant Form',
          latex: '\\frac{d}{dt}\\left(\\frac{\\partial L}{\\partial \\dot{q}^i}\\right) - \\frac{\\partial L}{\\partial q^i} = 0, \\quad i = 1,\\dots,n',
          context: 'Invariance of δS = 0 under diffeomorphisms Q → Q̃ guarantees identical covariance in any coordinates.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Bundle of fixed-endpoint configuration curves showing the quadratic parabolic minimum of Hamilton’s action S(ε) at exact parameter ε = 0.',
      diagram: {
        kind: 'vgm-hamiltons-principle',
        caption: 'Isochronous trial paths q(t) + ε η(t) share fixed endpoints while S(ε) reaches stationarity at ε = 0.',
      },
    },
    workedExample: {
      title: 'Second-order variational test on a harmonic trajectory',
      problem:
        'A 1D harmonic oscillator (m = 1 kg, ω = 1 rad/s) travels from x(0) = 0 to x(π/2) = 1 m along the exact path x*(t) = sin t. Compute exact action S[x*] and compare with a straight-line trial path x_lin(t) = 2t/π.',
      given: ['m = 1 kg', 'ω = 1 rad/s', 't₁ = 0', 't₂ = π/2'],
      steps: [
        {
          explanation: 'Evaluate the exact action S[x*] for L = ½(ẋ² − x²):',
          math: 'S[x^*] = \\frac{1}{2}\\int_0^{\\pi/2}(\\cos^2 t - \\sin^2 t)\\,dt = \\frac{1}{2}\\int_0^{\\pi/2}\\cos 2t\\,dt = 0\\text{ J·s}',
        },
        {
          explanation: 'Evaluate S[x_lin] with ẋ_lin = 2/π and ∫₀^{π/2} (2t/π)² dt = π/6:',
          math: 'S[x_{\\text{lin}}] = \\frac{1}{2}\\left(\\frac{4}{\\pi^2}\\cdot\\frac{\\pi}{2} - \\frac{\\pi}{6}\\right) = \\frac{1}{\\pi} - \\frac{\\pi}{12} \\approx +0.0565\\text{ J·s} > 0',
        },
      ],
      answer: 'Exact action S[x*] = 0 J·s is strictly smaller than S[x_lin] ≈ +0.0565 J·s, confirming minimal stationary action.',
    },
    simulationId: 'vgm-action-geodesics',
    checkYourUnderstanding: {
      prompt: 'What geometric property must every admissible variation δq(t) satisfy in Hamilton’s principle?',
      options: [
        'Endpoints are pinned at fixed times t₁ and t₂ so δq(t₁) = δq(t₂) = 0, while energy E need not be held constant along trial curves',
        'Total energy E is constrained constant while endpoint times t₁, t₂ vary freely',
        'Trial velocities δq̇(t) vanish everywhere along the interior of the path',
        'The Lagrangian must equal zero identically along the varied curve',
      ],
      correctIndex: 0,
      explanation: 'Hamilton’s principle uses isochronous fixed-endpoint variations (δt = 0) across curves that need not conserve energy until the Euler–Lagrange equations hold.',
    },
    keywords: ["Hamilton's principle", 'stationary action', 'isochronous variation', 'Euler-Lagrange', '38.1'],
  },
  {
    id: 'vgm-maupertuis-principle',
    chapterId: 'variational-geometric-mechanics',
    order: 2,
    sectionNumber: '38.2',
    title: "Maupertuis' principle",
    shortDescription:
      'Replace fixed-time variations with isoenergetic variations of the abbreviated action W = ∫ p_i dq^i to determine spatial orbital shape alone.',
    conceptIntro:
      'For time-independent conservative systems, total energy H(q, p) = E is conserved along physical paths. Maupertuis’ principle restricts competing trajectories to the fixed energy surface H = E while relaxing traversal time t₂ − t₁: the spatial orbit is determined purely by extremizing the abbreviated action W = ∫ p_i dq^i.',
    physicalInterpretation:
      'Passing from Hamilton’s S = ∫ L dt = ∫ p·dq − E dt to isoenergetic ΔS = ΔW − E Δt allows endpoint time to adjust along each curve so E stays constant. Hence Maupertuis’ principle recovers spatial geometry independent of clock parameterization, generalizing Fermat’s optical principle.',
    mathematicalFormulation: {
      summary:
        'Abbreviated action W and the optical-mechanical analogy for conservative natural systems:',
      equations: [
        {
          label: 'Abbreviated Maupertuis Action',
          latex: '\\Delta W = \\Delta \\int_{q_1}^{q_2} p_i\\,dq^i = \\Delta \\int_{q_1}^{q_2} 2T\\,dt = 0 \\quad (H = E\\text{ fixed})',
          context: 'Variations Δ allow non-zero time shifts Δt so energy E remains identical on every trial orbit.',
        },
        {
          label: 'Mechanical Refractive Index',
          latex: 'W = \\int \\sqrt{2m\\bigl(E - V(\\mathbf{q})\\bigr)}\\,ds \\iff \\int n_{\\text{mech}}(\\mathbf{q})\\,ds',
          context: 'Particles bend toward deeper potential wells (larger E − V) just like light bending into higher refractive index.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Constant-energy ray bundle bending through a graded potential well where local momentum p = √(2m(E − V)) acts as a spatial refractive index.',
      diagram: {
        kind: 'vgm-maupertuis-principle',
        caption: 'Maupertuis isoenergetic principle maps particle trajectories onto optical rays minimizing ∫ n(q) ds.',
      },
    },
    workedExample: {
      title: 'Abbreviated action of a bound 1D harmonic oscillator',
      problem:
        'Compute the full-cycle Maupertuis abbreviated action W = ∮ p dx for a 1D harmonic oscillator of energy E, mass m, and frequency ω.',
      given: ['E', 'm', 'ω', 'V(x) = ½ m ω² x²'],
      steps: [
        {
          explanation: 'Express momentum at fixed energy E and integrate over one closed oscillation of amplitude A = √(2E / mω²):',
          math: 'W = \\oint \\sqrt{2m\\left(E - \\frac{1}{2}m\\omega^2 x^2\\right)}\\,dx = 2m\\omega \\int_{-A}^{A}\\sqrt{A^2 - x^2}\\,dx',
        },
        {
          explanation: 'Evaluate the semicircle integral ∫_{-A}^A √(A² − x²) dx = ½ π A²:',
          math: 'W = 2m\\omega\\left(\\frac{1}{2}\\pi A^2\\right) = \\pi m\\omega \\left(\\frac{2E}{m\\omega^2}\\right) = \\frac{2\\pi E}{\\omega} = E T',
        },
      ],
      answer: 'Full-cycle abbreviated action W = 2π E / ω = E T (matching phase-space area 2πI).',
    },
    simulationId: 'vgm-action-geodesics',
    checkYourUnderstanding: {
      prompt: 'How does the variational constraint in Maupertuis’ principle differ from Hamilton’s principle?',
      options: [
        'Total energy E is held fixed across trial trajectories while traversal time is left free to adjust',
        'Traversal time t₂ − t₁ is held fixed while energy fluctuates arbitrarily',
        'Potential energy V(q) must vanish identically along the trajectory',
        'Only dissipative non-conservative systems obey Maupertuis’ principle',
      ],
      correctIndex: 0,
      explanation: 'Maupertuis’ principle uses isoenergetic variations (ΔE = 0, Δt ≠ 0), selecting pure unparameterized orbit geometry.',
    },
    keywords: ["Maupertuis' principle", 'abbreviated action', 'isoenergetic', 'optical-mechanical analogy', '38.2'],
  },
  {
    id: 'vgm-jacobis-principle',
    chapterId: 'variational-geometric-mechanics',
    order: 3,
    sectionNumber: '38.3',
    title: "Jacobi's principle",
    shortDescription:
      'Geometrize conservative mechanics completely as geodesics of the conformal Jacobi–Maupertuis Riemannian metric on configuration space.',
    conceptIntro:
      'Jacobi recast Maupertuis’ abbreviated action purely in geometric terms by absorbing kinetic mass matrix a_ij(q) and available kinetic energy (E − V(q)) into a curved Riemannian metric on configuration manifold Q. Force disappears altogether: a conservative particle simply traces a zero-acceleration geodesic curve of the curved Jacobi space.',
    physicalInterpretation:
      'Near regions of deep potential wells (large E − V), proper Jacobi distance stretches smoothly; computing sectional curvature of the Jacobi metric reveals directly whether nearby orbits converge (positive curvature, focal stability) or diverge exponentially (negative curvature, geodesic instability and chaos).',
    mathematicalFormulation: {
      summary:
        'Jacobi metric tensor g_ij^J and arc-length geodesic variational formulation on the classically allowed Hill region {q : V(q) < E}:',
      equations: [
        {
          label: 'Jacobi–Maupertuis Metric',
          latex: 'ds_{\\text{J}}^2 = g_{ij}^{\\text{J}}(\\mathbf{q})\\,dq^i dq^j = 2\\bigl(E - V(\\mathbf{q})\\bigr)\\,a_{ij}(\\mathbf{q})\\,dq^i dq^j',
          context: 'Conformal rescaling of the kinetic energy metric a_ij(q) by 2(E − V(q)).',
        },
        {
          label: 'Geodesic Re-parameterization Time',
          latex: '\\delta \\int ds_{\\text{J}} = 0, \\quad \\frac{dt}{ds_{\\text{J}}} = \\frac{1}{2\\bigl(E - V(\\mathbf{q})\\bigr)}',
          context: 'Physical clock time t is recovered after solving the purely geometric geodesic equation.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Conformal Jacobi metric sheet showing geodesics curving smoothly across regions of elevated (E − V) factor.',
      diagram: {
        kind: 'vgm-jacobis-principle',
        caption: 'Jacobi geometrization turns Newtonian force F = −∇V into Riemannian geodesics on g_ij^J = 2(E − V) a_ij.',
      },
    },
    workedExample: {
      title: 'Jacobi arc length along a vertical free-fall segment',
      problem:
        'A mass m = 1 kg moves upward from z = 0 to z = h = 2 m with total energy E = 29.43 J in uniform gravity V(z) = mgz (g = 9.81 m/s²). Evaluate the Jacobi arc length s_J = ∫₀^h √(2m(E − mgz)) dz.',
      given: ['m = 1 kg', 'h = 2 m', 'E = 29.43 J', 'g = 9.81 m/s²'],
      steps: [
        {
          explanation: 'Note E = 3 m g h/2 = 29.43 J (since mgh = 19.62 J). Substitute u = E − mgz (du = −mg dz):',
          math: 's_{\\text{J}} = \\int_0^h \\sqrt{2m(E - mgz)}\\,dz = \\frac{2\\sqrt{2m}}{3mg}\\left[E^{3/2} - (E - mgh)^{3/2}\\right]',
        },
        {
          explanation: 'Evaluate numerically with √2 = 1.4142, E^{3/2} = 159.66, (E−mgh)^{3/2} = 9.81^{3/2} = 30.725:',
          math: 's_{\\text{J}} = \\frac{2(1.4142)}{3(9.81)}(159.66 - 30.725) = 0.09611 \\times 128.94 \\approx 12.39\\text{ J·s}',
        },
      ],
      answer: 'Jacobi geodesic arc length is s_J ≈ 12.39 J·s (exact abbreviated action W along vertical climb).',
    },
    simulationId: 'vgm-action-geodesics',
    checkYourUnderstanding: {
      prompt: 'How does Jacobi’s principle eliminate explicit potential forces −∇V from the equations of motion?',
      options: [
        'It absorbs 2(E − V(q)) directly into a conformal Riemannian metric g_ij^J so trajectories become force-free geodesics',
        'It sets potential energy V(q) equal to zero everywhere by gauge shifting',
        'It switches from configuration space to momentum-only space with flat Euclidean metric',
        'It assumes all trajectories move at constant coordinate velocity dq/dt',
      ],
      correctIndex: 0,
      explanation: 'Rescaling kinetic metric a_ij by 2(E − V(q)) turns conservative particle motion at fixed E into pure Riemannian geodesic curves.',
    },
    keywords: ["Jacobi's principle", 'Jacobi metric', 'Riemannian geodesic', 'conformal metric', '38.3'],
  },
  {
    id: 'vgm-routhian-reduction',
    chapterId: 'variational-geometric-mechanics',
    order: 4,
    sectionNumber: '38.4',
    title: 'Routhian reduction',
    shortDescription:
      'Perform a partial Legendre transform exclusively on cyclic symmetry coordinates to construct the Routhian and reduce degrees of freedom.',
    conceptIntro:
      'When a Lagrangian L(q, q̇, ψ̇) depends on cyclic angles ψ only through their velocities ψ̇, Noether’s theorem guarantees constant conjugate momenta p_ψ = ∂L/∂ψ̇ = μ. Routhian reduction performs a Legendre transform on the cyclic coordinates alone—keeping shape coordinates q in Lagrangian form—to yield a reduced functional R(q, q̇; μ) governing only the remaining shape variables.',
    physicalInterpretation:
      'Instead of carrying coupled equations for every coordinate, the cyclic momentum μ is frozen as a static parameter inside an effective potential V_eff(q; μ) and, for non-orthogonal metric couplings, a magnetic-like gyroscopic Coriolis term. Solving shape q(t) then reconstructs ψ(t) by simple time quadrature.',
    mathematicalFormulation: {
      summary:
        'Definition of the Routhian R and its reduced Euler–Lagrange equations for cyclic momentum p_ψ = μ:',
      equations: [
        {
          label: 'Routhian Partial Legendre Transform',
          latex: 'R(q^\\alpha, \\dot{q}^\\alpha; \\mu_a) = L(q^\\alpha, \\dot{q}^\\alpha, \\dot{\\psi}^a) - \\mu_a \\dot{\\psi}^a, \\quad \\mu_a = \\frac{\\partial L}{\\partial \\dot{\\psi}^a}',
          context: 'Eliminates cyclic velocities ψ̇^a algebraically in favor of conserved constants μ_a.',
        },
        {
          label: 'Reduced Shape Equations & Reconstruction',
          latex: '\\frac{d}{dt}\\left(\\frac{\\partial R}{\\partial \\dot{q}^\\alpha}\\right) - \\frac{\\partial R}{\\partial q^\\alpha} = 0, \\quad \\dot{\\psi}^a = -\\frac{\\partial R}{\\partial \\mu_a}',
          context: 'Shape dynamics follow Lagrangian form in R while cyclic angles advance via Hamiltonian partial derivatives.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Eliminating cyclic azimuthal rotation ψ collapses a 2-DOF central-force orbit onto a 1-DOF radial effective well V_eff(r; p_ψ).',
      diagram: {
        kind: 'vgm-routhian-reduction',
        caption: 'Routhian reduction freezes cyclic momentum μ = p_ψ into V_eff(q; μ) on the reduced shape space.',
      },
    },
    workedExample: {
      title: 'Routhian for planar Keplerian central-force motion',
      problem:
        'For a particle in planar polar coordinates with L = ½ m (ṙ² + r² θ̇²) − V(r), compute the Routhian R(r, ṙ; μ) using conserved angular momentum μ = m r² θ̇.',
      given: ['L = ½ m (ṙ² + r² θ̇²) − V(r)', 'μ = m r² θ̇'],
      steps: [
        {
          explanation: 'Invert the cyclic momentum relation to express θ̇ = μ / (m r²):',
          math: 'R(r, \\dot{r}; \\mu) = \\frac{1}{2}m\\dot{r}^2 + \\frac{\\mu^2}{2mr^2} - V(r) - \\mu\\left(\\frac{\\mu}{mr^2}\\right)',
        },
        {
          explanation: 'Combine the two centrifugal terms to reveal the reduced effective potential well:',
          math: 'R(r, \\dot{r}; \\mu) = \\frac{1}{2}m\\dot{r}^2 - \\left[V(r) + \\frac{\\mu^2}{2mr^2}\\right] = \\frac{1}{2}m\\dot{r}^2 - V_{\\text{eff}}(r; \\mu)',
        },
      ],
      answer: 'R = ½ m ṙ² − V_eff(r; μ), collapsing 2D orbital motion cleanly into 1D radial mechanics plus θ̇ = μ/(mr²).',
    },
    simulationId: 'vgm-routhian-reduction',
    checkYourUnderstanding: {
      prompt: 'How does the Routhian R(q, q̇; μ) differ operationally from the full Hamiltonian H(q, p)?',
      options: [
        'It applies a Legendre transform only to cyclic symmetry coordinates while keeping remaining shape coordinates in Lagrangian (q, q̇) form',
        'It leaves all coordinates in Lagrangian velocity form without using conserved momenta',
        'It transforms every coordinate into canonical momentum variables simultaneously',
        'It adds viscous damping proportional to conserved angular momentum μ',
      ],
      correctIndex: 0,
      explanation: 'The Routhian is hybrid: Hamiltonian on cyclic momenta μ (which stay constant) and Lagrangian on the reduced shape variables q^α.',
    },
    keywords: ['Routhian reduction', 'cyclic coordinates', 'effective potential', 'partial Legendre transform', '38.4'],
  },
  {
    id: 'vgm-reduced-config-spaces',
    chapterId: 'variational-geometric-mechanics',
    order: 5,
    sectionNumber: '38.5',
    title: 'Reduced configuration spaces',
    shortDescription:
      'Construct quotient shape spaces Q/G from symmetry group actions, mechanical connections, and magnetic gyroscopic curvature terms.',
    conceptIntro:
      'When a Lie group G acts freely by symmetries on configuration manifold Q (such as rotations SO(2) or SO(3)), identifying symmetry-equivalent configurations forms the reduced quotient shape space Q/G. Decomposing velocities orthogonally to group orbits introduces the mechanical connection 1-form A, whose curvature B = dA acts just like a magnetic Coriolis force on the reduced space.',
    physicalInterpretation:
      'Even when total angular momentum vanishes (μ = 0), walking around a closed loop in shape space Q/G (like a cat twisting its body segments or a satellite firing zero-net-torque internal rotors) generates a net rigid orientation rotation via curvature of the mechanical connection—known as geometric reorientation.',
    mathematicalFormulation: {
      summary:
        'Quotient bundle Q → Q/G, locked inertia tensor I(q), and magnetic gyroscopic Routhian coupling:',
      equations: [
        {
          label: 'Mechanical Connection & Locked Inertia',
          latex: '\\mathcal{A}(q, \\dot{q}) = \\mathbb{I}(q)^{-1}\\,\\mathbf{J}(q, \\dot{q}), \\quad \\mathbb{I}(q) = \\text{locked inertia at shape } q',
          context: 'Separates horizontal shape motion from vertical symmetry-group spin.',
        },
        {
          label: 'Reduced Kinetic Split & Curvature Force',
          latex: 'R_\\mu(q, \\dot{q}) = \\frac{1}{2}g^{\\text{shape}}_{\\alpha\\beta}\\dot{q}^\\alpha\\dot{q}^\\beta + \\langle\\mu, \\mathcal{A}(q)\\dot{q}\\rangle - V_{\\mu}(q), \\quad \\mathbf{F}_{\\text{mag}} = \\langle\\mu, \\mathcal{B}(\\dot{q}, \\cdot)\\rangle',
          context: 'Cross terms ⟨μ, A q̇⟩ behave identically to vector-potential coupling e A·v in electromagnetism.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Principal bundle projection Q → Q/G separating vertical SO(2) symmetry fibers from horizontal reduced shape curves.',
      diagram: {
        kind: 'vgm-reduced-config-spaces',
        caption: 'Quotient shape space Q/G inherits an effective potential V_μ(q) plus magnetic curvature force from connection A.',
      },
    },
    workedExample: {
      title: 'Quotient shape space dimension of a free N-body planar molecule',
      problem:
        'A molecule of N = 3 point atoms moves freely in 2D Euclidean space with full translation ℝ² and rotation SO(2) symmetry. Determine the dimension of the full configuration space Q, the symmetry group SE(2), and the reduced shape space Q/SE(2).',
      given: ['N = 3 atoms in 2D', 'Symmetry group G = SE(2) = ℝ² ⋊ SO(2)'],
      steps: [
        {
          explanation: 'Compute total planar configuration degrees of freedom and Lie group dimension:',
          math: '\\dim Q = 2N = 6, \\qquad \\dim SE(2) = 2 + 1 = 3',
        },
        {
          explanation: 'Subtract group dimension to obtain internal triangle shape space dimension:',
          math: '\\dim(Q / SE(2)) = 6 - 3 = 3 \\quad (\\text{e.g. edge lengths } r_{12}, r_{23}, r_{31})',
        },
      ],
      answer: 'Full space has dim Q = 6, SE(2) has dim = 3, leaving a 3-dimensional reduced triangle shape space.',
    },
    simulationId: 'vgm-routhian-reduction',
    checkYourUnderstanding: {
      prompt: 'When a Lagrangian has a non-orthogonal cross coupling term g_{qψ} q̇ ψ̇ between shape and cyclic coordinates, what geometric term appears in the reduced shape dynamics?',
      options: [
        'A velocity-linear magnetic gyroscopic force proportional to conserved momentum μ and connection curvature B = dA',
        'A strictly dissipative friction force proportional to −q̇',
        'Complete elimination of effective centrifugal potential terms',
        'A breakdown of energy conservation on the quotient manifold Q/G',
      ],
      correctIndex: 0,
      explanation: 'Non-zero off-diagonal metric components create a mechanical connection 1-form A whose exterior derivative B = dA induces Lorentz-like gyroscopic forces.',
    },
    keywords: ['reduced configuration space', 'quotient manifold', 'mechanical connection', 'gyroscopic force', '38.5'],
  },
  {
    id: 'vgm-symplectic-geometry',
    chapterId: 'variational-geometric-mechanics',
    order: 6,
    sectionNumber: '38.6',
    title: 'Symplectic geometry',
    shortDescription:
      'Formulate Hamiltonian dynamics geometrically on cotangent bundles T*Q equipped with the closed nondegenerate symplectic 2-form ω = dq ∧ dp.',
    conceptIntro:
      'Phase space M = T*Q is naturally endowed not with a Riemannian length metric, but with an oriented 2D area-measuring differential 2-form ω = Σ dq^i ∧ dp_i. Hamilton’s equations become the coordinate-free intrinsic identity i_{X_H} ω = dH, forcing every Hamiltonian flow to act by symplectomorphisms preserving phase-space area, Poincaré invariants, and Liouville volume.',
    physicalInterpretation:
      'Whereas Euclidean length changes continuously under shear or oscillation, a symplectic map can stretch a phase-space circle wildly into a thin filament while holding its oriented 2D symplectic area ∫ ω identically equal to 1.000× initial area across arbitrarily long integration times.',
    mathematicalFormulation: {
      summary:
        'Intrinsic symplectic 2-form ω, Cartan’s magic formula proving invariance, and canonical Darboux coordinates:',
      equations: [
        {
          label: 'Intrinsic Hamiltonian Vector Field',
          latex: '\\omega = \\sum_{i=1}^n dq^i \\wedge dp_i, \\quad \\iota_{X_H}\\omega = dH \\iff X_H = \\frac{\\partial H}{\\partial p_i}\\partial_{q^i} - \\frac{\\partial H}{\\partial q^i}\\partial_{p_i}',
          context: 'Nondegeneracy of ω uniquely converts the gradient covector dH into the dynamical flow X_H.',
        },
        {
          label: 'Exact Symplectomorphism & Matrix Condition',
          latex: '\\mathcal{L}_{X_H}\\omega = d(\\iota_{X_H}\\omega) + \\iota_{X_H}(d\\omega) = d(dH) + 0 = 0, \\quad \\mathbf{F}^T \\mathbf{J}\\mathbf{F} = \\mathbf{J}',
          context: 'Closedness dω = 0 guarantees that Hamiltonian flow preserves the symplectic 2-form identically.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Oriented area element ω = dq ∧ dp sheared along a nonlinear Hamiltonian flow while conserving exact Jacobian determinant det F = 1.',
      diagram: {
        kind: 'vgm-symplectic-geometry',
        caption: 'Symplectic flow shears a phase-space patch into curved filaments while conserving ω = dq ∧ dp exactly.',
      },
    },
    workedExample: {
      title: 'Verifying symplecticity of the Stormer–Verlet kick-drift-kick map',
      problem:
        'Show that one Stormer–Verlet step (q, p) ↦ (q′, p′) with p_{1/2} = p − ½ h V′(q), q′ = q + h p_{1/2}, p′ = p_{1/2} − ½ h V′(q′) satisfies the symplectic condition det(∂(q′,p′)/∂(q,p)) = 1 for any step size h.',
      given: ['Three-stage composition of shear maps K_{h/2}, D_h, K_{h/2}'],
      steps: [
        {
          explanation: 'Write the Jacobian matrices of the kick K_{h/2}(q, p) = (q, p − ½ h V′(q)) and drift D_h(q, p) = (q + h p, p):',
          math: '\\mathbf{F}_{K} = \\begin{pmatrix} 1 & 0 \\\\ -\\frac{h}{2}V\'\'(q) & 1 \\end{pmatrix}, \\quad \\mathbf{F}_{D} = \\begin{pmatrix} 1 & h \\\\ 0 & 1 \\end{pmatrix}',
        },
        {
          explanation: 'Check each shear matrix has determinant 1, so the composite Jacobian satisfies det(F_K F_D F_K) = 1:',
          math: '\\det(\\mathbf{F}_{K} \\mathbf{F}_{D} \\mathbf{F}_{K}) = 1 \\cdot 1 \\cdot 1 = 1 \\implies dq\' \\wedge dp\' = dq \\wedge dp',
        },
      ],
      answer: 'Because Verlet composes exact symplectic shear maps, ω = dq ∧ dp is preserved to machine precision for all h.',
    },
    simulationId: 'vgm-symplectic-poisson',
    checkYourUnderstanding: {
      prompt: 'What algebraic identity defines a 2n × 2n Jacobian matrix F as a symplectic transformation preserving ω = dq ∧ dp?',
      options: [
        'Fᵀ J F = J where J is the standard antisymmetric canonical matrix',
        'Fᵀ F = I (orthogonal preservation of Euclidean lengths)',
        'Tr(F) = 0 with arbitrary complex determinant',
        'F² = 0 nilpotent projection onto configuration space',
      ],
      correctIndex: 0,
      explanation: 'Symplectomorphisms preserve the antisymmetric bilinear 2-form ω(u,v) = uᵀ J v, which requires Fᵀ J F = J (and implies det F = +1).',
    },
    keywords: ['symplectic geometry', 'symplectic 2-form', 'cotangent bundle', 'symplectomorphism', '38.6'],
  },
  {
    id: 'vgm-poisson-manifolds',
    chapterId: 'variational-geometric-mechanics',
    order: 7,
    sectionNumber: '38.7',
    title: 'Poisson manifolds',
    shortDescription:
      'Generalize symplectic mechanics to degenerate Poisson brackets on odd-dimensional spaces foliated into symplectic leaves by Casimir invariants.',
    conceptIntro:
      'After reducing rotational symmetry in rigid-body dynamics or fluids, phase space frequently drops to an odd-dimensional or degenerate Poisson manifold (M, {·, ·}) rather than a symplectic manifold. A Poisson bracket satisfies bilinearity, skew-symmetry, Leibniz product rule, and the Jacobi identity—even when degenerate null functions C (Casimir invariants) commute with every observable.',
    physicalInterpretation:
      'Because any Casimir C obeys {C, H} = 0 for every Hamiltonian H, trajectories are trapped forever on fixed Casimir level sets—such as the angular-momentum sphere ||Π||² = const in ℝ³—which foliate the Poisson manifold into lower-dimensional symplectic leaves.',
    mathematicalFormulation: {
      summary:
        'Bivector Poisson tensor B^{ij}(z), Jacobi identity, and Casimir foliation into symplectic leaves:',
      equations: [
        {
          label: 'Poisson Tensor & Evolution',
          latex: '\\{f, g\\} = B^{ij}(\\mathbf{z})\\frac{\\partial f}{\\partial z^i}\\frac{\\partial g}{\\partial z^j}, \\quad \\dot{z}^i = \\{z^i, H\\} = B^{ij}(\\mathbf{z})\\frac{\\partial H}{\\partial z^j}',
          context: 'Antisymmetric tensor B^{ij} may be rank-deficient (degenerate), allowing odd dimensions like dim = 3.',
        },
        {
          label: 'Jacobi Identity & Casimir Null Space',
          latex: '\\{\\{f, g\\}, h\\} + \\{\\{g, h\\}, f\\} + \\{\\{h, f\\}, g\\} = 0, \\quad \\{C, f\\} = 0\\;\\forall f \\implies \\dot{C} \\equiv 0',
          context: 'Casimirs are geometric constants of the bracket itself, independent of the specific Hamiltonian H.',
        },
      ],
    },
    visualExplanation: {
      description:
        '3D Lie–Poisson space ℝ³ foliated into concentric Casimir spheres ||Π||² = C_k intersected by constant-energy ellipsoids.',
      diagram: {
        kind: 'vgm-poisson-manifolds',
        caption: 'Casimir invariants trap Poisson flows onto concentric 2D symplectic leaves (spheres ||Π||² = const).',
      },
    },
    workedExample: {
      title: 'Checking Casimir invariance on the SO(3)* Lie–Poisson manifold',
      problem:
        'Given the rigid-body Lie–Poisson bracket {Π_i, Π_j} = −ε_{ijk} Π_k on ℝ³, prove that C(Π) = ½(Π₁² + Π₂² + Π₃²) is a Casimir invariant satisfying {C, Π_k} = 0 for all k.',
      given: ['{Π_i, Π_j} = −ε_{ijk} Π_k', 'C = ½ Σ Π_i²'],
      steps: [
        {
          explanation: 'Apply the Leibniz rule to expand {C, Π_k} in terms of coordinate brackets:',
          math: '\\{C, \\Pi_k\\} = \\sum_{i=1}^3 \\frac{\\partial C}{\\partial \\Pi_i}\\{\\Pi_i, \\Pi_k\\} = \\sum_{i=1}^3 \\Pi_i(-\\varepsilon_{ikm}\\Pi_m)',
        },
        {
          explanation: 'Note that ε_{ikm} is antisymmetric in (i, m) while Π_i Π_m is symmetric, forcing exact cancellation:',
          math: '\\sum_{i,m} (-\\varepsilon_{ikm})\\Pi_i\\Pi_m = \\mathbf{\\Pi}\\cdot(\\mathbf{\\Pi}\\times\\hat{\\mathbf{e}}_k) = 0',
        },
      ],
      answer: '{C, Π_k} = 0 for every component, so ||Π||² is preserved for any Hamiltonian H(Π) on ℝ³.',
    },
    simulationId: 'vgm-symplectic-poisson',
    checkYourUnderstanding: {
      prompt: 'What distinguishes a Casimir invariant C on a Poisson manifold from an ordinary dynamical Noether conserved quantity?',
      options: [
        'A Casimir commutes with every smooth function ({C, f} = 0) because it lies in the null space of the Poisson tensor, regardless of H',
        'A Casimir only stays constant when H is quadratic in momentum',
        'A Casimir exists only in even-dimensional Euclidean phase spaces',
        'A Casimir changes sign every half period along the trajectory',
      ],
      correctIndex: 0,
      explanation: 'Casimirs are intrinsic structural invariants of the Poisson bracket itself ({C, ·} ≡ 0), foliating the manifold into symplectic leaves.',
    },
    keywords: ['Poisson manifold', 'Casimir invariant', 'symplectic leaf', 'Lie-Poisson bracket', '38.7'],
  },
  {
    id: 'vgm-integrability-action-angle',
    chapterId: 'variational-geometric-mechanics',
    order: 8,
    sectionNumber: '38.8',
    title: 'Integrability and action-angle coordinates',
    shortDescription:
      'Use Liouville–Arnold integrability with n involutive constants of motion to foliate phase space into invariant tori parameterized by action-angle variables (I, θ).',
    conceptIntro:
      'An n-degree-of-freedom Hamiltonian system is completely integrable in the Liouville–Arnold sense if it possesses n functionally independent conserved quantities F₁,…,Fₙ in mutual involution ({F_i, F_j} = 0). On compact connected level sets, the invariant manifold is guaranteed to be diffeomorphic to an n-torus T^n, where canonical action-angle coordinates (I_k, θ_k) trivialize motion into straight lines.',
    physicalInterpretation:
      'In action-angle coordinates, H = H(I) depends solely on the conserved action loops I_k = (2π)⁻¹ ∮ p·dq. Consequently, actions stay rigidly frozen (İ_k = 0) while angles wind linearly at constant frequencies ω_k(I) = ∂H/∂I_k—closing into periodic knots if frequency ratios are rational or densely filling the entire torus if irrational.',
    mathematicalFormulation: {
      summary:
        'Liouville involution condition, loop action integrals I_k, and linear torus flow:',
      equations: [
        {
          label: 'Liouville–Arnold Involution & Torus Action',
          latex: '\\{F_i, F_j\\} = 0\\;\\forall i,j, \\qquad I_k = \\frac{1}{2\\pi}\\oint_{\\gamma_k} \\mathbf{p}\\cdot d\\mathbf{q}',
          context: 'Closed fundamental cycles γ_k around the invariant n-torus yield gauge-invariant actions I_k.',
        },
        {
          label: 'Linear Torus Winding Equations',
          latex: 'H = H(\\mathbf{I}) \\implies \\dot{I}_k = -\\frac{\\partial H}{\\partial \\theta_k} = 0, \\quad \\dot{\\theta}_k = \\frac{\\partial H}{\\partial I_k} = \\omega_k(\\mathbf{I})',
          context: 'Commensurate ω₁/ω₂ ∈ ℚ gives closed periodic orbits; irrational ratios densely cover T^2.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Invariant 2-torus T² foliated by quasi-periodic angle trajectories (θ₁, θ₂) winding around conserved action radii (I₁, I₂).',
      diagram: {
        kind: 'vgm-integrability-action-angle',
        caption: 'Liouville–Arnold theorem maps bounded integrable motion onto straight winding flows on invariant n-tori.',
      },
    },
    workedExample: {
      title: 'Computing the action variable of an anisotropic 2D oscillator',
      problem:
        'A 2D harmonic oscillator has energy E = E₁ + E₂ with mode frequencies ω₁ = 3 rad/s and ω₂ = 2 rad/s. Find the actions (I₁, I₂) for E₁ = 6 J, E₂ = 5 J and determine whether the resulting 2-torus trajectory closes periodically.',
      given: ['ω₁ = 3 rad/s', 'ω₂ = 2 rad/s', 'E₁ = 6 J', 'E₂ = 5 J'],
      steps: [
        {
          explanation: 'For each harmonic mode, H_k = ω_k I_k gives the action invariant:',
          math: 'I_1 = \\frac{E_1}{\\omega_1} = \\frac{6}{3} = 2.0\\text{ J·s}, \\qquad I_2 = \\frac{E_2}{\\omega_2} = \\frac{5}{2} = 2.5\\text{ J·s}',
        },
        {
          explanation: 'Check the frequency winding ratio ω₁ / ω₂:',
          math: '\\frac{\\omega_1}{\\omega_2} = \\frac{3}{2} \\in \\mathbb{Q}',
        },
      ],
      answer: 'Actions are I₁ = 2.0 J·s, I₂ = 2.5 J·s; since ω₁/ω₂ = 3/2 is rational, the trajectory closes cleanly after 3 cycles of mode 1 and 2 cycles of mode 2.',
    },
    simulationId: 'vgm-action-angle-phases',
    checkYourUnderstanding: {
      prompt: 'When an integrable 2-DOF Hamiltonian trajectory evolves on an invariant 2-torus with an irrational frequency ratio ω₁/ω₂ ∉ ℚ, how does the orbit behave?',
      options: [
        'It winds around the 2-torus forever without ever repeating, densely covering the entire torus surface',
        'It escapes to infinity along a chaotic unstable manifold',
        'It closes smoothly into a periodic loop after exactly one period',
        'Actions I₁ and I₂ oscillate out of phase by π/2',
      ],
      correctIndex: 0,
      explanation: 'Irrational winding ratios produce quasi-periodic (ergodic on T²) orbits that fill the invariant torus densely without self-intersection.',
    },
    keywords: ['Liouville-Arnold', 'action-angle coordinates', 'invariant torus', 'integrability', '38.8'],
  },
  {
    id: 'vgm-geometric-phases',
    chapterId: 'variational-geometric-mechanics',
    order: 9,
    sectionNumber: '38.9',
    title: 'Geometric phases',
    shortDescription:
      'Analyze Hannay angles and Foucault–Montgomery holonomy where closed adiabatic parameter or shape loops produce permanent orientation shifts depending only on loop geometry.',
    conceptIntro:
      'When parameters of an integrable Hamiltonian (or the shape of a symmetric body) vary slowly around a closed loop in parameter space returning to their starting values, action invariants I remain adiabatically constant while the angle variables acquire two contributions: the familiar dynamical integral ∫ ω dt plus a purely geometric holonomy—the Hannay angle Δθ_H—that depends exclusively on the enclosed area/solid angle and never on how slowly the loop was traversed.',
    physicalInterpretation:
      'Carried around a latitude circle of colatitude θ₀ on a spinning Earth, a Foucault pendulum’s swing plane undergoes parallel transport on S² and fails to return to its initial azimuth by ΔΦ = −Ω_solid = −2π(1 − cos θ₀) per sidereal day—even though gravity acts strictly centrally!',
    mathematicalFormulation: {
      summary:
        'Hannay connection 1-form, Stokes curvature surface integral, and spherical parallel-transport solid-angle holonomy:',
      equations: [
        {
          label: 'Hannay Geometric Angle',
          latex: '\\Delta \\theta_{\\text{geom}} = \\oint_{\\partial\\Sigma} \\mathbf{A}_H(\\mathbf{R})\\cdot d\\mathbf{R} = \\iint_{\\Sigma} d\\mathbf{A}_H',
          context: 'Line integral around closed parameter loop ∂Σ equals surface curvature flux across Σ, independent of loop speed.',
        },
        {
          label: 'Spherical Parallel-Transport Holonomy',
          latex: '\\Delta\\Phi_{\\text{Foucault}} = -\\Omega_{\\text{solid}} = -2\\pi(1 - \\cos\\theta_0) = -2\\pi(1 - \\sin\\phi_{\\text{lat}})',
          context: 'Signed deficit equals minus the solid angle enclosed on the unit sphere (Gauss–Bonnet theorem).',
        },
      ],
    },
    visualExplanation: {
      description:
        'Parallel transport of a tangent pendulum vector along a spherical latitude cone of half-angle θ₀ generating holonomy deficit −Ω.',
      diagram: {
        kind: 'vgm-geometric-phases',
        caption: 'Parallel transport around a spherical cap encloses solid angle Ω = 2π(1 − cos θ₀), twisting the vector by ΔΦ = −Ω.',
      },
    },
    workedExample: {
      title: 'Foucault pendulum holonomy at 30° North latitude',
      problem:
        'A Foucault pendulum operates at latitude φ_lat = 30° N (colatitude θ₀ = 60° from the North Pole). Calculate the geometric holonomy angle ΔΦ_Foucault accumulated after one complete 24-hour Earth rotation.',
      given: ['φ_lat = 30° N ⇒ θ₀ = 60°'],
      steps: [
        {
          explanation: 'Evaluate the spherical cap solid angle enclosed by colatitude θ₀ = 60°:',
          math: '\\Omega_{\\text{solid}} = 2\\pi(1 - \\cos 60^\\circ) = 2\\pi(1 - 0.50) = \\pi\\text{ sr}',
        },
        {
          explanation: 'Compute the holonomy rotation angle around the local vertical:',
          math: '\\Delta\\Phi_{\\text{Foucault}} = -\\Omega_{\\text{solid}} = -\\pi\\text{ rad} = -180^\\circ',
        },
      ],
      answer: 'At 30° N latitude, the swing plane twists geometrically by −180° (half a full turn) per sidereal day.',
    },
    simulationId: 'vgm-action-angle-phases',
    checkYourUnderstanding: {
      prompt: 'If an adiabatic parameter loop is traversed twice as slowly (duration 2T instead of T) along the exact same closed curve in parameter space, what happens to the Hannay geometric phase Δθ_geom?',
      options: [
        'It remains strictly unchanged because geometric phase depends only on enclosed parameter-space area, not traversal rate',
        'It doubles in proportion to the total duration 2T like the dynamical phase',
        'It drops to half its original value as 1/(2T)',
        'It vanishes identically once the adiabatic limit is reached',
      ],
      correctIndex: 0,
      explanation: 'Unlike dynamical phase ∫ ω(t) dt (which scales with time T), geometric phase ∮ A_H·dR is reparameterization-invariant.',
    },
    keywords: ['geometric phase', 'Hannay angle', 'Foucault pendulum', 'holonomy', 'solid angle', '38.9'],
  },
  {
    id: 'vgm-rigid-body-apps',
    chapterId: 'variational-geometric-mechanics',
    order: 10,
    sectionNumber: '38.10',
    title: 'Applications to rigid-body dynamics',
    shortDescription:
      'Unify Euler’s equations, Poinsot energy-Casimir intersections, Montgomery’s geometric phase formula, and Lie–Poisson integrators on SO(3)*.',
    conceptIntro:
      'Free rigid-body rotation on SO(3) provides the archetypal triumph of geometric mechanics. Reducing left-rotational invariance turns configuration bundle T*SO(3) into the 3D Lie–Poisson manifold so(3)* ≅ ℝ³, where Euler’s equations ∏̇ = ∏ × I⁻¹∏ trace the intersection of kinetic-energy ellipsoids with Casimir angular-momentum spheres. Reconstructing full spatial orientation recovers Montgomery’s remarkable geometric phase formula for every completed polhode cycle.',
    physicalInterpretation:
      'When an asymmetric rigid body finishes one closed periodic loop on its body momentum sphere (one polhode period T), its spatial orientation in the laboratory does NOT return identically—it gains a pure spatial rotation around the conserved angular momentum axis L by ΔΦ = 2 E T / ||L|| − Ω_polhode.',
    mathematicalFormulation: {
      summary:
        'Euler–Poinsot Lie–Poisson flow, Casimir-energy intersection, and Montgomery’s exact rigid-body phase formula:',
      equations: [
        {
          label: 'Lie–Poisson Euler Equations',
          latex: '\\dot{\\mathbf{\\Pi}} = \\mathbf{\\Pi} \\times \\mathbf{I}^{-1}\\mathbf{\\Pi}, \\quad C(\\mathbf{\\Pi}) = \\|\\mathbf{\\Pi}\\|^2, \\quad H(\\mathbf{\\Pi}) = \\frac{1}{2}\\mathbf{\\Pi}\\cdot\\mathbf{I}^{-1}\\mathbf{\\Pi}',
          context: 'Level curves on the intersection of Casimir spheres and kinetic ellipsoids immediately classify stable vs. saddle axes.',
        },
        {
          label: 'Montgomery Rigid-Body Phase',
          latex: '\\Delta\\Phi_{\\text{spatial}} = \\frac{2E\\,T}{\\|\\mathbf{L}\\|} - \\Omega_{\\text{solid}}(\\text{polhode}) \\pmod{2\\pi}',
          context: 'Splits net spatial twist into dynamical term 2ET/||L|| minus the solid angle Ω swept by Π(t) on the body sphere.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Intersection of the kinetic ellipsoid H = const and Casimir sphere ||Π||² = L² showing stable orbits around I₁, I₃ and the separatrix through saddle axis I₂.',
      diagram: {
        kind: 'vgm-rigid-body-apps',
        caption: 'Polhode loops on the Casimir sphere drive Montgomery’s spatial orientation phase ΔΦ = 2ET/||L|| − Ω.',
      },
    },
    workedExample: {
      title: 'Applying Montgomery’s phase formula to a spinning torque-free body',
      problem:
        'A torque-free rigid body with ||L|| = 4.0 J·s and rotational kinetic energy E = 5.0 J completes one closed polhode period T = 2.0 s enclosing a solid angle Ω_polhode = 1.20 rad on its body angular momentum sphere. Compute the spatial twist ΔΦ around L after one polhode period.',
      given: ['||L|| = 4.0 J·s', 'E = 5.0 J', 'T = 2.0 s', 'Ω_polhode = 1.20 sr'],
      steps: [
        {
          explanation: 'Evaluate the dynamical phase contribution 2 E T / ||L||:',
          math: '\\Delta\\Phi_{\\text{dyn}} = \\frac{2(5.0)(2.0)}{4.0} = 5.00\\text{ rad}',
        },
        {
          explanation: 'Subtract the polhode geometric solid-angle holonomy Ω_polhode:',
          math: '\\Delta\\Phi_{\\text{spatial}} = 5.00 - 1.20 = 3.80\\text{ rad} \\;(\\approx 217.7^\\circ)',
        },
      ],
      answer: 'After one polhode cycle, the body has rotated spatially by ΔΦ = 3.80 rad (≈ 217.7°) around fixed angular momentum L.',
    },
    simulationId: 'vgm-symplectic-poisson',
    checkYourUnderstanding: {
      prompt: 'What geometric fact immediately proves that torque-free rotation about the intermediate inertia axis (I₁ < I₂ < I₃) is unstable on the Lie–Poisson sphere?',
      options: [
        'Its Casimir-sphere intersection forms X-shaped heteroclinic separatrices connecting +Π₂ and −Π₂ instead of closed encircling ellipses',
        'Casimir invariant ||Π||² shrinks monotonically to zero whenever spin aligns with I₂',
        'Rotational kinetic energy H becomes negative along the intermediate principal axis',
        'Montgomery’s geometric solid angle equals zero along all axes except I₂',
      ],
      correctIndex: 0,
      explanation: 'At the intermediate axis I₂, the energy ellipsoid tangent intersection turns hyperbolic, creating separatrices encircling the major/minor poles.',
    },
    keywords: ['rigid-body dynamics', 'Lie-Poisson', 'Montgomery phase', 'Casimir sphere', 'polhode', '38.10'],
  },
];
