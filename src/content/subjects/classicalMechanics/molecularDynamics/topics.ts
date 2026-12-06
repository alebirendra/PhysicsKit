import type { TopicItem } from '../../../../types/physics';

export const MOLECULAR_DYNAMICS_TOPICS: TopicItem[] = [
  {
    id: 'md-intro-md',
    chapterId: 'molecular-dynamics',
    order: 1,
    sectionNumber: '33.1',
    title: 'Introduction to molecular dynamics',
    shortDescription:
      'Bridging atomic-scale Newton equations with macroscopic thermodynamic and transport behavior in silico.',
    conceptIntro:
      'Classical molecular dynamics (MD) tracks the deterministic time evolution of hundreds to millions of interacting atoms by integrating Newton’s equations of motion step by step. Developed by Alder, Wainwright, Rahman, and Verlet, MD turns microscopic interatomic force models into a computational microscope for liquids, crystals, proteins, and nanomaterials.',
    physicalInterpretation:
      'Rather than solving statistical partition integrals analytically, MD lets virtual atoms collide, vibrate, and diffuse naturally so equilibrium averages and nonequilibrium transport emerge directly from trajectories.',
    mathematicalFormulation: {
      summary:
        'Starting from initial coordinates $\\{\\mathbf{r}_i(0)\\}$ and velocities $\\{\\mathbf{v}_i(0)\\}$, MD iterates force evaluation and symplectic time stepping to build trajectory $\\mathbf{\\Gamma}(t)$.',
      equations: [
        {
          label: 'Newtonian Force Loop',
          latex:
            '\\mathbf{F}_i(t) = -\\nabla_{\\mathbf{r}_i} U(\\mathbf{r}_1, \\dots, \\mathbf{r}_N), \\quad m_i \\ddot{\\mathbf{r}}_i = \\mathbf{F}_i(t)',
          context: 'At every femtosecond-scale time step, forces from all neighbors accelerate each atom forward.',
        },
      ],
    },
    visualExplanation: {
      description:
        'A cyclic computational workflow initializes positions and thermal velocities, evaluates pair forces, advances coordinates via Verlet stepping, and harvests macroscopic observables.',
      diagram: {
        kind: 'md-intro-md',
        caption: 'Closed molecular dynamics loop connecting atomic potentials to macroscopic observables.',
      },
    },
    workedExample: {
      title: 'Physical Time Span of a Million-Step Trajectory',
      problem:
        'An argon liquid simulation runs with time step $\\Delta t = 2.0\\text{ fs}$ ($2.0 \\times 10^{-15}\\text{ s}$) for $5\\times 10^5$ steps. Find the total simulated physical time in nanoseconds.',
      given: ['\\Delta t = 2.0\\text{ fs}', 'N_{\\text{steps}} = 5 \\times 10^5'],
      steps: [
        {
          explanation: 'Multiply time step size by total number of integration steps.',
          math: 'T_{\\text{sim}} = N_{\\text{steps}} \\Delta t = (5 \\times 10^5)(2.0 \\times 10^{-15}\\text{ s}) = 1.0 \\times 10^{-9}\\text{ s}',
        },
      ],
      answer: '1.0 ns (one nanosecond) of physical trajectory.',
    },
    simulationId: 'md-lennard-jones-forces',
    checkYourUnderstanding: {
      prompt: 'Why must MD time steps typically lie near 1–2 femtoseconds for atomistic systems?',
      options: [
        'To resolve the fastest atomic bond and collision vibrations cleanly',
        'Because floating-point precision vanishes above 10 fs',
        'To prevent periodic images from overlapping visually',
        'Because atoms move at relativistic speeds near c',
      ],
      correctIndex: 0,
      explanation: 'Fastest vibrational modes have periods around 10–15 fs, requiring Δt ≈ 1–2 fs for stable integration.',
    },
    keywords: ['molecular dynamics', 'MD loop', 'computational microscope', 'atomistic', '33.1'],
  },
  {
    id: 'md-many-particle',
    chapterId: 'molecular-dynamics',
    order: 2,
    sectionNumber: '33.2',
    title: 'Classical many-particle systems',
    shortDescription:
      'Representing N interacting nuclei on a 6N-dimensional classical phase space with reduced dimensionless units.',
    conceptIntro:
      'Under the Born–Oppenheimer approximation, rapid electron clouds stay in their ground state for any instantaneous nuclear geometry, leaving heavy nuclei to move classically on an effective potential energy surface $U(\\mathbf{r}_1,\\dots,\\mathbf{r}_N)$ whenever thermal de Broglie wavelength $\\lambda_{\\text{th}} \\ll \\sigma$.',
    physicalInterpretation:
      'Instead of tracking $6N$ independent coordinates in SI meters, joules, and seconds, MD introduces natural molecular scales ($\\sigma, \\varepsilon, m$) so noble gases share universal reduced state points.',
    mathematicalFormulation: {
      summary:
        'The classical N-body Hamiltonian separates kinetic energy from configurational potential energy, while reduced Lennard-Jones units normalize all observables.',
      equations: [
        {
          label: 'Many-Body Hamiltonian & Reduced Units',
          latex:
            '\\begin{aligned} H(\\mathbf{r}^N, \\mathbf{p}^N) &= \\sum_{i=1}^N \\frac{|\\mathbf{p}_i|^2}{2m_i} + U(\\mathbf{r}^N) \\\\ r^* = \\frac{r}{\\sigma}, \\; T^* &= \\frac{k_B T}{\\varepsilon}, \\; \\tau^* = t\\sqrt{\\frac{\\varepsilon}{m\\sigma^2}} \\end{aligned}',
          context: 'Argon, krypton, and xenon obey the same reduced phase diagram in starred units.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Classical validity holds when atomic spacing exceeds the thermal de Broglie wavelength, letting N atoms explore 6N phase coordinates.',
      diagram: {
        kind: 'md-many-particle',
        caption: 'Born-Oppenheimer classical regime (a ≫ λ_th) and reduced Lennard-Jones scaling.',
      },
    },
    workedExample: {
      title: 'Thermal de Broglie Wavelength Check for Liquid Argon',
      problem:
        'For argon ($m = 6.63 \\times 10^{-26}\\text{ kg}$, $\\sigma = 0.34\\text{ nm}$) at $T = 100\\text{ K}$, compute $\\lambda_{\\text{th}} = h / \\sqrt{2\\pi m k_B T}$ and compare to $\\sigma$.',
      given: ['m = 6.63\\times 10^{-26}\\text{ kg}', 'T = 100\\text{ K}', '\\sigma = 0.34\\text{ nm}'],
      steps: [
        {
          explanation: 'Evaluate thermal momentum scale denominator √(2π m k_B T).',
          math: '\\sqrt{2\\pi (6.63\\times 10^{-26})(1.38\\times 10^{-23})(100)} \\approx 2.40\\times 10^{-23}\\text{ kg}\\cdot\\text{m/s}',
        },
        {
          explanation: 'Divide Planck constant h = 6.63 × 10⁻³⁴ J·s by thermal momentum scale.',
          math: '\\lambda_{\\text{th}} \\approx \\frac{6.63\\times 10^{-34}}{2.40\\times 10^{-23}} \\approx 0.028\\text{ nm} \\ll 0.34\\text{ nm}',
        },
      ],
      answer: 'λ_th ≈ 0.028 nm (less than one-tenth of σ), confirming classical validity.',
    },
    simulationId: 'md-lennard-jones-forces',
    checkYourUnderstanding: {
      prompt: 'For which system at room temperature is classical MD least accurate without quantum nuclear corrections?',
      options: [
        'Light hydrogen atoms (H₂) or liquid helium at low T',
        'Molten copper metal at 1400 K',
        'Liquid argon at 120 K',
        'Solid silicon crystal at 300 K',
      ],
      correctIndex: 0,
      explanation: 'Tiny mass and low temperature raise λ_th = h/√(2π m k_B T), making quantum tunneling and zero-point energy significant.',
    },
    keywords: ['many-body Hamiltonian', 'Born-Oppenheimer', 'reduced units', 'de Broglie wavelength', '33.2'],
  },
  {
    id: 'md-interatomic-potentials',
    chapterId: 'molecular-dynamics',
    order: 3,
    sectionNumber: '33.3',
    title: 'Interatomic potentials',
    shortDescription:
      'Cluster expansion into pair, three-body, bonded, and non-bonded empirical force fields.',
    conceptIntro:
      'Because evaluating full quantum electron wavefunctions at every step is computationally prohibitive for large cells, MD encodes electronic bonding into an empirical potential energy function $U(\\mathbf{r}^N)$. Many-body expansions organize $U$ into one-body external fields, two-body pair terms $u_2(r_{ij})$, and angular three-body terms $u_3(\\mathbf{r}_i,\\mathbf{r}_j,\\mathbf{r}_k)$.',
    physicalInterpretation:
      'Pairwise potentials model closed-shell fluids accurately, whereas covalent solids, polymers, and biomolecules add bond-stretch springs, angle-bending terms, and torsional dihedrals.',
    mathematicalFormulation: {
      summary:
        'A general molecular mechanics force field combines short-range bonded terms with pairwise non-bonded dispersion and electrostatics.',
      equations: [
        {
          label: 'Cluster & Force-Field Expansion',
          latex:
            'U(\\mathbf{r}^N) = \\sum_{i<j} u_2(r_{ij}) + \\sum_{i<j<k} u_3(\\mathbf{r}_i,\\mathbf{r}_j,\\mathbf{r}_k) + U_{\\text{bond}} + U_{\\text{angle}} + U_{\\text{dihedral}}',
          context: 'Pair potentials reduce force evaluation cost dramatically compared to full N-body quantum surfaces.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Pair distance interactions r_ij combine with covalent bond springs, bond angles θ, and dihedral twists φ inside molecular force fields.',
      diagram: {
        kind: 'md-interatomic-potentials',
        caption: 'Pairwise non-bonded interaction vs. covalent bonded stretch and angle bending.',
      },
    },
    workedExample: {
      title: 'Harmonic Bond Energy Increment',
      problem:
        'A covalent C–C bond with equilibrium length $r_0 = 1.54\\text{ Å}$ and stiffness $k_b = 300\\text{ kcal/(mol}\\cdot\\text{Å}^2)$ stretches by $\\Delta r = 0.05\\text{ Å}$. Compute $U_{\\text{bond}} = \\tfrac{1}{2}k_b(\\Delta r)^2$.',
      given: ['k_b = 300\\text{ kcal/(mol}\\cdot\\text{Å}^2)', '\\Delta r = 0.05\\text{ Å}'],
      steps: [
        {
          explanation: 'Substitute bond stretch into harmonic spring energy.',
          math: 'U_{\\text{bond}} = \\frac{1}{2}(300)(0.05)^2 = 150 \\times 0.0025 = 0.375\\text{ kcal/mol}',
        },
      ],
      answer: '0.375 kcal/mol (comparable to thermal energy k_B T ≈ 0.6 kcal/mol at 300 K).',
    },
    simulationId: 'md-lennard-jones-forces',
    checkYourUnderstanding: {
      prompt: 'Which interaction must be explicitly included to stabilize directional tetrahedral crystal angles like diamond or silicon?',
      options: [
        'Three-body angular potential u₃(θ_ijk)',
        'Pure isotropic 1/r Coulomb monopole term',
        'Ideal gas hard-sphere reflection only',
        'Uniform background gravitational potential',
      ],
      correctIndex: 0,
      explanation: 'Pure radial pair potentials favor close-packed FCC/HCP structures; directional covalent bonding requires 3-body angle terms.',
    },
    keywords: ['force field', 'pair potential', 'three-body', 'bonded potential', '33.3'],
  },
  {
    id: 'md-lennard-jones',
    chapterId: 'molecular-dynamics',
    order: 4,
    sectionNumber: '33.4',
    title: 'Lennard-Jones potential',
    shortDescription:
      'Balancing short-range r⁻¹² Pauli repulsion with long-range −r⁻⁶ van der Waals attraction.',
    conceptIntro:
      'The 12–6 Lennard-Jones (LJ) potential is the canonical workhorse of computational statistical mechanics. Its attractive $-(\\sigma/r)^6$ tail reproduces induced dipole–dipole London dispersion forces, while its steep $+(\\sigma/r)^{12}$ wall approximates Pauli exclusion overlap repulsion cleanly using a single cheap algebraic squaring.',
    physicalInterpretation:
      'Two neutral atoms attract gently from afar, settle into a stable energy well of depth $\\varepsilon$ at separation $r_{\\min} = 2^{1/6}\\sigma \\approx 1.122\\sigma$, and repel fiercely if pushed closer than $\\sigma$.',
    mathematicalFormulation: {
      summary:
        'Differentiating the LJ potential yields a fast $r^{-2}$-based vector force formula; simulations truncate and shift $U_{\\text{LJ}}$ beyond cutoff $r_c$.',
      equations: [
        {
          label: 'Lennard-Jones 12–6 Potential & Pair Force',
          latex:
            '\\begin{aligned} U_{\\text{LJ}}(r) &= 4\\varepsilon\\left[\\left(\\frac{\\sigma}{r}\\right)^{12} - \\left(\\frac{\\sigma}{r}\\right)^6\\right] \\\\ \\mathbf{F}_{ij} &= \\frac{24\\varepsilon}{r^2}\\left[2\\left(\\frac{\\sigma}{r}\\right)^{12} - \\left(\\frac{\\sigma}{r}\\right)^6\\right](\\mathbf{r}_i - \\mathbf{r}_j) \\end{aligned}',
          context: 'Zero potential crossing occurs at r = σ, while zero force minimum sits at r_min = 2^(1/6)σ.',
        },
      ],
    },
    visualExplanation: {
      description:
        'The LJ curve plunges below zero past $r = \\sigma$ to depth $-\\varepsilon$ at $r_{\\min} = 2^{1/6}\\sigma$ before decaying smoothly toward cutoff $r_c$.',
      diagram: {
        kind: 'md-lennard-jones',
        caption: 'Lennard-Jones well depth ε, collision diameter σ, minimum r_min, and shifted cutoff r_c.',
      },
    },
    workedExample: {
      title: 'Equilibrium Separation and Inflection Point',
      problem:
        'Given collision diameter $\\sigma = 0.340\\text{ nm}$, calculate the equilibrium pair distance $r_{\\min}$ where $F(r) = 0$.',
      given: ['\\sigma = 0.340\\text{ nm}'],
      steps: [
        {
          explanation: 'Set dU/dr = 0, yielding 2(σ/r)^12 = (σ/r)^6, or (r/σ)^6 = 2.',
          math: 'r_{\\min} = 2^{1/6}\\sigma \\approx 1.12246 \\times 0.340\\text{ nm} = 0.382\\text{ nm}',
        },
      ],
      answer: 'r_min = 0.382 nm.',
    },
    simulationId: 'md-lennard-jones-forces',
    checkYourUnderstanding: {
      prompt: 'At separation r = σ, what are the values of U_LJ(r) and radial force F(r)?',
      options: [
        'U_LJ = 0 and F > 0 (repulsive)',
        'U_LJ = −ε and F = 0',
        'U_LJ = 0 and F = 0',
        'U_LJ = +ε and F < 0 (attractive)',
      ],
      correctIndex: 0,
      explanation: 'At r = σ, 4ε(1 − 1) = 0, while slope dU/dr < 0 so force F = −dU/dr = +24ε/σ > 0 pushes atoms apart.',
    },
    keywords: ['Lennard-Jones', 'Pauli repulsion', 'van der Waals', 'cutoff shift', '33.4'],
  },
  {
    id: 'md-coulomb-interactions',
    chapterId: 'molecular-dynamics',
    order: 5,
    sectionNumber: '33.5',
    title: 'Coulomb interactions',
    shortDescription:
      'Handling slow 1/r electrostatic decay in periodic boxes via Yukawa screening and Ewald summation.',
    conceptIntro:
      'Unlike short-range $r^{-6}$ dispersion forces, bare Coulomb interactions decay as $1/r$, whose spatial integral diverges across an infinite lattice. Truncating raw electrostatics at cutoff $r_c$ causes severe charge-layering artifacts and energy jumps.',
    physicalInterpretation:
      'In salty electrolytes, mobile counter-ions screen electric fields exponentially ($e^{-\\kappa r}/r$). In general periodic ionic crystals and water boxes, Ewald summation splits $1/r$ into a fast-decaying real-space sum plus a smooth reciprocal-space Fourier lattice sum.',
    mathematicalFormulation: {
      summary:
        'Ewald decomposition screens each point charge with a compensating Gaussian cloud and solves the smooth neutralizing background via Fourier series.',
      equations: [
        {
          label: 'Screened Yukawa & Ewald Split',
          latex:
            '\\begin{aligned} U_{\\text{Yukawa}}(r) &= \\frac{q_i q_j}{4\\pi\\varepsilon_0 r}e^{-\\kappa r} \\\\ \\frac{1}{r} &= \\frac{\\operatorname{erfc}(\\alpha r)}{r} + \\frac{\\operatorname{erf}(\\alpha r)}{r} \\end{aligned}',
          context: 'Short-range erfc(αr)/r evaluates in real space while smooth erf(αr)/r transforms to k-space (PME).',
        },
      ],
    },
    visualExplanation: {
      description:
        'Gaussian charge screening turns slowly decaying 1/r tails into rapidly vanishing real-space erfc cores plus periodic Fourier wave sums.',
      diagram: {
        kind: 'md-coulomb-interactions',
        caption: 'Ewald splitting of 1/r into short-range screened core and smooth long-range Gaussian cloud.',
      },
    },
    workedExample: {
      title: 'Debye Screening Reduction Across One Nanometer',
      problem:
        'In an aqueous salt solution with Debye screening parameter $\\kappa = 1.0\\text{ nm}^{-1}$, find the fraction by which Yukawa potential drops relative to bare Coulomb at $r = 2.0\\text{ nm}$.',
      given: ['\\kappa = 1.0\\text{ nm}^{-1}', 'r = 2.0\\text{ nm}'],
      steps: [
        {
          explanation: 'Take the ratio U_Yukawa / U_Coulomb = exp(−κr).',
          math: 'e^{-\\kappa r} = e^{-1.0 \\times 2.0} = e^{-2} \\approx 0.135',
        },
      ],
      answer: '13.5% of the unscreened Coulomb potential remains at 2 nm.',
    },
    simulationId: 'md-lennard-jones-forces',
    checkYourUnderstanding: {
      prompt: 'Why is straight spherical cutoff truncation invalid for unscreened Coulomb ions in 3D?',
      options: [
        'Shell surface area grows as r² faster than 1/r decays, making total energy conditionally convergent',
        'Coulomb forces reverse sign every 2σ',
        'Neutral atoms carry infinite dipole moments',
        'Fourier transforms fail on cubic boxes',
      ],
      correctIndex: 0,
      explanation: 'Because 4πr² · (1/r) grows with r, distant charges cannot be dropped safely without Ewald/PME lattice summation.',
    },
    keywords: ['Coulomb', 'Ewald summation', 'PME', 'Debye-Huckel', 'Yukawa', '33.5'],
  },
  {
    id: 'md-equations-of-motion',
    chapterId: 'molecular-dynamics',
    order: 6,
    sectionNumber: '33.6',
    title: 'Equations of motion',
    shortDescription:
      'Formulating coupled 3N Newton-Hamilton equations and Newton’s Third Law force symmetry.',
    conceptIntro:
      'Every particle $i$ in an isolated atomistic simulation obeys $m_i \\ddot{\\mathbf{r}}_i = \\sum_{j\\ne i} \\mathbf{F}_{ij}$. By Newton’s Third Law, pairwise central forces satisfy $\\mathbf{F}_{ji} = -\\mathbf{F}_{ij}$, which guarantees exact total linear momentum conservation and halves the inner force-loop calculation cost.',
    physicalInterpretation:
      'Zeroing initial net center-of-mass momentum keeps the simulated fluid stationary in the box rather than drifting artificially through space.',
    mathematicalFormulation: {
      summary:
        'Total force equals the negative gradient of $U$; translational invariance ensures zero net internal force and conserved total momentum $\\mathbf{P}$.',
      equations: [
        {
          label: 'Pair Symmetry & Momentum Conservation',
          latex:
            '\\mathbf{F}_{ij} = -\\mathbf{F}_{ji} \\implies \\frac{d\\mathbf{P}}{dt} = \\sum_{i=1}^N \\sum_{j\\ne i} \\mathbf{F}_{ij} = \\mathbf{0}',
          context: 'Accumulating +F_ij on i and −F_ij on j simultaneously obeys Third Law invariance to machine precision.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Symmetric equal-and-opposite force vectors F_ij and F_ji act along interparticle separation vector r_ij.',
      diagram: {
        kind: 'md-equations-of-motion',
        caption: 'Pairwise action-reaction symmetry ensuring conserved linear momentum P.',
      },
    },
    workedExample: {
      title: 'Zeroing Center-of-Mass Drift',
      problem:
        'A three-atom group has velocities $v_{1x}=2$, $v_{2x}=1$, $v_{3x}=3\\text{ nm/ps}$ with equal masses. Shift velocities to remove net drift.',
      given: ['v_x = (2, 1, 3)\\text{ nm/ps}'],
      steps: [
        {
          explanation: 'Compute center-of-mass velocity v_cm = (v₁ + v₂ + v₃)/3.',
          math: 'v_{\\text{cm}} = \\frac{2 + 1 + 3}{3} = 2\\text{ nm/ps}',
        },
        {
          explanation: 'Subtract v_cm from each atom velocity.',
          math: 'v\'_x = (0,\\; -1,\\; +1)\\text{ nm/ps}',
        },
      ],
      answer: 'Adjusted velocities (0, −1, +1) nm/ps have zero center-of-mass momentum.',
    },
    simulationId: 'md-lennard-jones-forces',
    checkYourUnderstanding: {
      prompt: 'Besides conserving total momentum, what computational benefit comes from applying F_ji = −F_ij inside MD loops?',
      options: [
        'It cuts pair force evaluations in half (j > i only)',
        'It eliminates the need for potential energy',
        'It automatically fixes temperature at 300 K',
        'It removes periodic image boundaries',
      ],
      correctIndex: 0,
      explanation: 'Evaluating only unique pairs i < j reduces pair checks from N(N−1) to N(N−1)/2.',
    },
    keywords: ['Third Law', 'pair symmetry', 'center of mass', 'force loop', '33.6'],
  },
  {
    id: 'md-time-integration',
    chapterId: 'molecular-dynamics',
    order: 7,
    sectionNumber: '33.7',
    title: 'Time integration algorithms',
    shortDescription:
      'Störmer-Verlet, Leapfrog, and Velocity-Verlet time-reversible symplectic steppers.',
    conceptIntro:
      'Because MD trajectories span tens of thousands of collision times, numerical integrators must preserve time reversibility and phase-space volume. The Velocity-Verlet algorithm is the gold standard: it updates positions and velocities synchronously using only one new force call per step while keeping global energy error bounded without secular drift.',
    physicalInterpretation:
      'By splitting evolution into half-step velocity kick, full-step position drift, force refresh, and second half-step kick, Velocity-Verlet behaves identically forward and backward in time.',
    mathematicalFormulation: {
      summary:
        'Velocity-Verlet achieves $O(\\Delta t^2)$ global trajectory precision and exact symplectic Liouville preservation.',
      equations: [
        {
          label: 'Velocity-Verlet Update',
          latex:
            '\\begin{aligned} \\mathbf{v}\\left(t + \\tfrac{\\Delta t}{2}\\right) &= \\mathbf{v}(t) + \\frac{1}{2}\\mathbf{a}(t)\\Delta t \\\\ \\mathbf{r}(t + \\Delta t) &= \\mathbf{r}(t) + \\mathbf{v}\\left(t + \\tfrac{\\Delta t}{2}\\right)\\Delta t \\\\ \\mathbf{v}(t + \\Delta t) &= \\mathbf{v}\\left(t + \\tfrac{\\Delta t}{2}\\right) + \\frac{1}{2}\\mathbf{a}(t + \\Delta t)\\Delta t \\end{aligned}',
          context: 'Only one expensive force computation a(t + Δt) is required per full step.',
        },
      ],
    },
    visualExplanation: {
      description:
        'A symmetric Kick–Drift–Force–Kick timeline advances positions and velocities cleanly with bounded shadow-Hamiltonian energy.',
      diagram: {
        kind: 'md-time-integration',
        caption: 'Symmetric Velocity-Verlet Kick–Drift–Kick cycle preserving time reversibility.',
      },
    },
    workedExample: {
      title: 'Single Velocity-Verlet Step Under Constant Acceleration',
      problem:
        'An atom starts at $x_0 = 0$, $v_0 = 1.0$, experiencing constant $a = 2.0$. Advance one step with $\\Delta t = 0.5$.',
      given: ['x_0 = 0', 'v_0 = 1.0', 'a = 2.0', '\\Delta t = 0.5'],
      steps: [
        {
          explanation: 'Compute half-step velocity v_{1/2} = v₀ + ½aΔt.',
          math: 'v_{1/2} = 1.0 + 0.5(2.0)(0.5) = 1.5',
        },
        {
          explanation: 'Advance position x₁ = x₀ + v_{1/2}Δt and finalize velocity v₁ = v_{1/2} + ½aΔt.',
          math: 'x_1 = 0 + 1.5(0.5) = 0.75, \\quad v_1 = 1.5 + 0.5(2.0)(0.5) = 2.0',
        },
      ],
      answer: 'x₁ = 0.75 and v₁ = 2.0 (matching exact kinematics).',
    },
    simulationId: 'md-pbc-verlet',
    checkYourUnderstanding: {
      prompt: 'Why is Velocity-Verlet generally favored over fourth-order RK4 for large many-body MD simulations?',
      options: [
        'It uses 1 force evaluation per step (vs. 4 for RK4) and stays symplectic over millions of steps',
        'It eliminates truncation error at all time steps',
        'It automatically controls box pressure',
        'It works without atomic coordinates',
      ],
      correctIndex: 0,
      explanation: 'Force evaluations dominate MD runtime; Velocity-Verlet gives symplectic stability at 1 force call per step.',
    },
    keywords: ['Velocity-Verlet', 'Leapfrog', 'symplectic', 'time-reversible', '33.7'],
  },
  {
    id: 'md-periodic-boundary',
    chapterId: 'molecular-dynamics',
    order: 8,
    sectionNumber: '33.8',
    title: 'Periodic boundary conditions',
    shortDescription:
      'Eliminating surface-wall artifacts via toroidal wrapping and the minimum image convention.',
    conceptIntro:
      'Even a cube of $10^3 = 1000$ atoms has nearly half its atoms touching the surface if surrounded by vacuum. Periodic boundary conditions (PBC) tile the primary simulation box seamlessly across all space like an infinite crystal lattice, removing surface boundaries entirely while keeping atom count fixed.',
    physicalInterpretation:
      'When an atom exits the right face of the box, its identical periodic image re-enters from the left face; each atom interacts solely with the nearest periodic image of every partner within cutoff $r_c < L/2$.',
    mathematicalFormulation: {
      summary:
        'Coordinate wrapping maps coordinates into $[0, L)$, while the Minimum Image Convention picks the closest periodic displacement $\\Delta x_{\\text{MIC}} \\in [-L/2, L/2]$.',
      equations: [
        {
          label: 'Wrapping & Minimum Image Convention',
          latex:
            '\\begin{aligned} x_i &\\leftarrow x_i - L\\lfloor x_i / L \\rfloor \\\\ \\Delta x_{ij}^{\\text{MIC}} &= \\Delta x_{ij} - L\\,\\operatorname{round}\\!\\left(\\frac{\\Delta x_{ij}}{L}\\right), \\quad r_c < \\frac{L}{2} \\end{aligned}',
          context: 'Requiring cutoff r_c < L/2 ensures no atom ever interacts with two periodic images of the same partner.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Central simulation cell surrounded by periodic copies shows an atom interacting with the nearest image inside radius r_c < L/2.',
      diagram: {
        kind: 'md-periodic-boundary',
        caption: 'Periodic replica tiling with Minimum Image displacement vector and r_c < L/2 cutoff disk.',
      },
    },
    workedExample: {
      title: 'Minimum Image Separation Across a Box Wall',
      problem:
        'In a box of length $L = 10\\text{ Å}$, atom A sits at $x_A = 9.2\\text{ Å}$ and atom B sits at $x_B = 0.7\\text{ Å}$. Find their shortest periodic distance $|\\Delta x_{\\text{MIC}}|$.',
      given: ['L = 10\\text{ Å}', 'x_A = 9.2\\text{ Å}', 'x_B = 0.7\\text{ Å}'],
      steps: [
        {
          explanation: 'Compute raw separation Δx = x_A − x_B and apply nearest-integer wrapping.',
          math: '\\Delta x = 9.2 - 0.7 = 8.5\\text{ Å} \\implies \\Delta x_{\\text{MIC}} = 8.5 - 10\\,\\operatorname{round}(0.85) = -1.5\\text{ Å}',
        },
      ],
      answer: '|Δx_MIC| = 1.5 Å across the periodic boundary.',
    },
    simulationId: 'md-pbc-verlet',
    checkYourUnderstanding: {
      prompt: 'What constraint must pair potential cutoff r_c satisfy relative to cubic box edge L under standard Minimum Image PBC?',
      options: ['r_c < L / 2', 'r_c = L', 'r_c > 2L', 'No relationship between r_c and L'],
      correctIndex: 0,
      explanation: 'If r_c ≥ L/2, a cutoff sphere overlaps multiple periodic copies of the same atom, violating minimum image uniqueness.',
    },
    keywords: ['periodic boundary conditions', 'PBC', 'minimum image convention', 'MIC', '33.8'],
  },
  {
    id: 'md-neighbor-lists',
    chapterId: 'molecular-dynamics',
    order: 9,
    sectionNumber: '33.9',
    title: 'Neighbor lists',
    shortDescription:
      'Accelerating short-range force loops from O(N²) to O(N) with Verlet skins and linked cells.',
    conceptIntro:
      'Checking all $N(N-1)/2$ atom pairs every time step scales as $O(N^2)$ and stalls large simulations even though 95%+ of pairs sit outside cutoff $r_c$. Verlet neighbor lists cache all pairs within a slightly larger skin radius $r_{\\text{list}} = r_c + \\Delta r_{\\text{skin}}$ for 10–30 steps until any atom moves halfway across the skin.',
    physicalInterpretation:
      'Combining grid-based linked-cell spatial hashing with Verlet skin lists shrinks large-system MD runtime down to linear $O(N)$ scaling.',
    mathematicalFormulation: {
      summary:
        'Rebuilding the Verlet list triggers whenever the sum of the two largest single-atom displacements since last rebuild reaches the skin width $\\Delta r_{\\text{skin}}$.',
      equations: [
        {
          label: 'Verlet Skin Rebuild Criterion & Scaling',
          latex:
            'r_{\\text{list}} = r_c + \\Delta r_{\\text{skin}}, \\quad 2\\max_i \\|\\Delta\\mathbf{r}_i\\| \\ge \\Delta r_{\\text{skin}}',
          context: 'Linked cells partition the box into cell size ≥ r_list so each atom inspects only 27 neighboring cells in 3D.',
        },
      ],
    },
    visualExplanation: {
      description:
        'An inner cutoff circle r_c sits inside an outer Verlet skin ring r_list while a Cartesian linked-cell mesh localizes candidate neighbors.',
      diagram: {
        kind: 'md-neighbor-lists',
        caption: 'Verlet cutoff + skin annulus and spatial linked-cell grid achieving O(N) force scaling.',
      },
    },
    workedExample: {
      title: 'Fraction of Ignored Pairs in a Large Fluid Box',
      problem:
        'A cubic box of side $L = 20\\sigma$ holds $N = 6400$ atoms with cutoff $r_c = 2.5\\sigma$. Estimate what percentage of total pairs lie inside $r_c$.',
      given: ['V_{\\text{sphere}} = \\tfrac{4}{3}\\pi r_c^3', 'V_{\\text{box}} = L^3 = 8000\\sigma^3'],
      steps: [
        {
          explanation: 'Compute fraction of box volume enclosed by one cutoff sphere.',
          math: '\\frac{V_{\\text{sphere}}}{V_{\\text{box}}} = \\frac{\\frac{4}{3}\\pi (2.5)^3}{8000} \\approx \\frac{65.45}{8000} \\approx 0.0082 = 0.82\\%',
        },
      ],
      answer: 'Only 0.82% of pairs interact—neighbor lists skip over 99% of empty distance checks.',
    },
    simulationId: 'md-pbc-verlet',
    checkYourUnderstanding: {
      prompt: 'When is a Verlet neighbor list guaranteed safe from missing any atom entering cutoff r_c?',
      options: [
        'As long as twice the maximum atomic displacement since the last rebuild stays strictly below Δr_skin',
        'Every 1,000,000 steps automatically',
        'Only if temperature is zero',
        'Whenever potential energy is negative',
      ],
      correctIndex: 0,
      explanation: 'Even if two outside atoms walk directly toward each other, their combined approach cannot exceed 2 max|Δr_i| < Δr_skin.',
    },
    keywords: ['Verlet list', 'linked-cell', 'O(N) scaling', 'neighbor skin', '33.9'],
  },
  {
    id: 'md-microcanonical-nve',
    chapterId: 'molecular-dynamics',
    order: 10,
    sectionNumber: '33.10',
    title: 'Microcanonical ensemble simulations',
    shortDescription:
      'Conserving atom count N, box volume V, and total energy E during isolated NVE trajectories.',
    conceptIntro:
      'Pure Newton / Velocity-Verlet dynamics with fixed box volume $V$ and fixed atom count $N$ generates states strictly on a constant-energy shell, sampling the microcanonical $(NVE)$ ensemble. Total kinetic plus potential energy $E = K + U$ stays constant aside from tiny bounded $O(\\Delta t^2)$ oscillations.',
    physicalInterpretation:
      'An NVE run acts as the ultimate numerical health check: kinetic energy and potential energy fluctuate in exact anti-phase ($\\delta K \\approx -\\delta U$), keeping total energy flat.',
    mathematicalFormulation: {
      summary:
        'Total energy $E$ remains invariant while kinetic temperature relaxes from initial lattice potential mismatch to equilibrium equipartition.',
      equations: [
        {
          label: 'Microcanonical Invariants & Anti-Correlated Fluctuations',
          latex:
            'E(t) = K(t) + U(t) = \\text{const}, \\quad \\sigma_K^2 = \\sigma_U^2 = -\\operatorname{cov}(K, U)',
          context: 'In equilibrated NVE runs, any dip in potential energy turns immediately into an equal rise in kinetic energy.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Kinetic K(t) and potential U(t) oscillate mirror-fashion while their sum E = K + U stays rock-steady.',
      diagram: {
        kind: 'md-microcanonical-nve',
        caption: 'NVE energy conservation: opposing fluctuations in kinetic K and potential U sum to flat total E.',
      },
    },
    workedExample: {
      title: 'Lattice Melting Temperature Drop in NVE Initialization',
      problem:
        'An initially cold crystal ($U = -5.0\\varepsilon/\\text{atom}$) is given kinetic energy $K = 2.0\\varepsilon/\\text{atom}$ and relaxes in NVE until $U = -4.2\\varepsilon/\\text{atom}$. Find final kinetic energy per atom.',
      given: ['E/N = K_0 + U_0 = -3.0\\varepsilon', 'U_{\\text{eq}}/N = -4.2\\varepsilon'],
      steps: [
        {
          explanation: 'Use constant total energy per atom E/N = K_eq + U_eq.',
          math: 'K_{\\text{eq}}/N = -3.0\\varepsilon - (-4.2\\varepsilon) = 1.2\\varepsilon',
        },
      ],
      answer: 'Final kinetic energy is 1.2ε per atom (so 2D/3D temperature settled lower as latent heat melted lattice order).',
    },
    simulationId: 'md-pbc-verlet',
    checkYourUnderstanding: {
      prompt: 'In a properly integrated NVE simulation, if total energy drifts steadily upward over time, what is the primary remedy?',
      options: [
        'Reduce the integration time step Δt (or fix missing pair-cutoff shifting)',
        'Increase box density tenfold',
        'Switch to explicit forward Euler integration',
        'Disable minimum image wrapping',
      ],
      correctIndex: 0,
      explanation: 'Secular NVE energy drift indicates Δt is too large for the steepest force walls or discontinuities exist at r_c.',
    },
    keywords: ['microcanonical', 'NVE ensemble', 'energy conservation', 'equipartition', '33.10'],
  },
  {
    id: 'md-thermostats',
    chapterId: 'molecular-dynamics',
    order: 11,
    sectionNumber: '33.11',
    title: 'Thermostats',
    shortDescription:
      'Sampling the canonical NVT ensemble via velocity rescaling, Berendsen damping, Langevin baths, and Nosé-Hoover chains.',
    conceptIntro:
      'Laboratory experiments usually hold temperature $T$ constant via contact with a thermal bath rather than fixing total energy $E$. MD achieves canonical ($NVT$) conditions using thermostat algorithms that exchange heat smoothly with particle velocities.',
    physicalInterpretation:
      'Simple Berendsen scaling steers average temperature exponentially toward $T_{\\text{target}}$ during equilibration, whereas stochastic Langevin friction+noise and deterministic Nosé–Hoover extended baths reproduce exact canonical Boltzmann energy fluctuations.',
    mathematicalFormulation: {
      summary:
        'Berendsen rescales velocities smoothly by $\\lambda$, while Langevin couples momentum to viscous damping $-\\gamma \\mathbf{p}_i$ plus Gaussian thermal kicks $\\mathbf{R}_i(t)$.',
      equations: [
        {
          label: 'Berendsen Scaling & Langevin Bath',
          latex:
            '\\begin{aligned} \\lambda &= \\sqrt{1 + \\frac{\\Delta t}{\\tau_T}\\left(\\frac{T_0}{T(t)} - 1\\right)} \\\\ m_i \\dot{\\mathbf{v}}_i &= \\mathbf{F}_i - \\gamma m_i \\mathbf{v}_i + \\sqrt{2\\gamma m_i k_B T_0}\\,\\boldsymbol{\\eta}_i(t) \\end{aligned}',
          context: 'Fluctuation-dissipation links random kick strength √(2γm k_B T₀) to friction γ for exact canonical sampling.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Temperature trajectories under NVE, exponential Berendsen cooling, and fluctuating canonical Langevin/Nosé–Hoover coupling.',
      diagram: {
        kind: 'md-thermostats',
        caption: 'Contrast between Berendsen deterministic drift and true canonical fluctuations around T₀.',
      },
    },
    workedExample: {
      title: 'Berendsen Scaling Factor During Heating',
      problem:
        'Instantaneous temperature is $T = 200\\text{ K}$ when target is $T_0 = 300\\text{ K}$, with $\\Delta t / \\tau_T = 0.02$. Compute velocity multiplier $\\lambda$.',
      given: ['T = 200\\text{ K}', 'T_0 = 300\\text{ K}', '\\Delta t / \\tau_T = 0.02'],
      steps: [
        {
          explanation: 'Plug into Berendsen scaling factor √[1 + (Δt/τ_T)(T₀/T − 1)].',
          math: '\\lambda = \\sqrt{1 + 0.02\\left(\\frac{300}{200} - 1\\right)} = \\sqrt{1 + 0.01} \\approx 1.0050',
        },
      ],
      answer: 'Velocities scale up by 0.50% on that step.',
    },
    simulationId: 'md-nvt-thermostat-barostat',
    checkYourUnderstanding: {
      prompt: 'Why is the standard Berendsen thermostat avoided for measuring heat capacities C_V after equilibration?',
      options: [
        'It suppresses natural canonical kinetic energy fluctuations, underestimating variance ⟨(ΔE)²⟩',
        'It makes atomic masses negative',
        'It reverses time symmetry permanently',
        'It cannot change average temperature',
      ],
      correctIndex: 0,
      explanation: 'Heat capacity relies on ⟨(ΔE)²⟩ ∝ k_B T² C_V; Berendsen artificially damps fluctuations, whereas Nosé-Hoover and Langevin preserve them.',
    },
    keywords: ['thermostat', 'NVT', 'Berendsen', 'Langevin', 'Nose-Hoover', '33.11'],
  },
  {
    id: 'md-barostats',
    chapterId: 'molecular-dynamics',
    order: 12,
    sectionNumber: '33.12',
    title: 'Barostats',
    shortDescription:
      'Controlling pressure in NPT simulations by dynamically rescaling box volume and atomic coordinates.',
    conceptIntro:
      'Phase transitions, compressibility measurements, and room-pressure chemistry occur at fixed external pressure $P_0$ rather than fixed volume $V$. Barostat algorithms allow simulation box vectors $\\mathbf{L}(t)$ to expand or contract dynamically until internal virial pressure balances $P_0$.',
    physicalInterpretation:
      'Just as a movable piston compresses gas inside a cylinder until internal wall impacts equal external atmospheric force, a barostat scales coordinates uniformly by factor $\\mu$ whenever $P(t) \\ne P_0$.',
    mathematicalFormulation: {
      summary:
        'Berendsen pressure control adjusts box scale factor $\\mu$ using isothermal compressibility $\\kappa_T$, while Parrinello–Rahman introduces a piston inertia tensor for exact $NPT$ sampling.',
      equations: [
        {
          label: 'Isotropic Berendsen Box Scaling',
          latex:
            '\\mu = \\left[1 - \\frac{\\kappa_T \\Delta t}{\\tau_P}\\left(P_0 - P(t)\\right)\\right]^{1/3}, \\quad \\mathbf{r}_i \\leftarrow \\mu \\mathbf{r}_i, \\; L \\leftarrow \\mu L',
          context: 'When internal pressure P(t) exceeds P₀, μ > 1 expands box edge L and lowers density.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Periodic box boundaries breath inward and outward via scaling factor μ(t) until internal virial pressure matches target P₀.',
      diagram: {
        kind: 'md-barostats',
        caption: 'Dynamic volume scaling L → μL relaxing internal pressure toward setpoint P₀.',
      },
    },
    workedExample: {
      title: 'Volume Change Under Isotropic Box Expansion',
      problem:
        'An isotropic cubic box of edge $L = 5.00\\text{ nm}$ expands by linear barostat factor $\\mu = 1.02$. Compute the percentage increase in box volume $V = L^3$.',
      given: ['\\mu = 1.02'],
      steps: [
        {
          explanation: 'Volume scales as μ³.',
          math: '\\frac{V\'}{V} = \\mu^3 = (1.02)^3 \\approx 1.0612',
        },
      ],
      answer: 'Box volume increases by 6.12%.',
    },
    simulationId: 'md-nvt-thermostat-barostat',
    checkYourUnderstanding: {
      prompt: 'If instantaneous virial pressure P(t) is higher than target pressure P₀, how should a barostat update box edge L?',
      options: [
        'Increase box length L (μ > 1) to relieve compression',
        'Shrink box length L (μ < 1)',
        'Zero out all interatomic forces',
        'Double all particle masses',
      ],
      correctIndex: 0,
      explanation: 'Expanding volume lowers atomic density and relieves repulsive short-range collisions, reducing internal pressure.',
    },
    keywords: ['barostat', 'NPT ensemble', 'Parrinello-Rahman', 'Berendsen pressure', '33.12'],
  },
  {
    id: 'md-temperature-pressure',
    chapterId: 'molecular-dynamics',
    order: 13,
    sectionNumber: '33.13',
    title: 'Temperature and pressure calculations',
    shortDescription:
      'Evaluating instantaneous kinetic temperature via equipartition and microscopic pressure from the Clausius virial.',
    conceptIntro:
      'Temperature and pressure do not belong to individual atoms—they emerge statistically from kinetic velocities and interatomic forces across the system. Equipartition maps mean kinetic energy directly to $T(t)$, while the Clausius virial theorem combines ideal kinetic momentum flux with pair force virials $\\mathbf{r}_{ij}\\cdot\\mathbf{F}_{ij}$ to obtain macroscopic pressure $P(t)$.',
    physicalInterpretation:
      'In dense liquids, repulsive collisions transmit momentum instantaneously across atomic cores, making the virial term dominate pressure far beyond the ideal gas law $\\rho k_B T$.',
    mathematicalFormulation: {
      summary:
        'Counting constrained degrees of freedom $N_f = dN - N_{\\text{const}}$ prevents systematic temperature bias.',
      equations: [
        {
          label: 'Kinetic Temperature & Clausius Virial Pressure',
          latex:
            '\\begin{aligned} T(t) &= \\frac{1}{N_f k_B}\\sum_{i=1}^N m_i |\\mathbf{v}_i|^2 \\\\ P(t) &= \\frac{N k_B T(t)}{V} + \\frac{1}{d\\,V}\\sum_{i<j}\\mathbf{r}_{ij}\\cdot\\mathbf{F}_{ij} \\end{aligned}',
          context: 'In dimension d = 2 or 3, repulsive pairs (r_ij · F_ij > 0) raise pressure while attractive pairs lower it.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Microscopic pressure splits into ideal kinetic momentum transfer across planes plus the pairwise interatomic virial sum r_ij · F_ij.',
      diagram: {
        kind: 'md-temperature-pressure',
        caption: 'Equipartition velocity sum for T(t) and ideal + virial decomposition of pressure P(t).',
      },
    },
    workedExample: {
      title: 'Degrees of Freedom & Kinetic Temperature',
      problem:
        'A 3D box of $N = 100$ monatomic argon atoms with conserved net momentum ($N_{\\text{const}} = 3$) has total kinetic energy $K = 220\\varepsilon$. Find reduced temperature $T^* = k_B T/\\varepsilon$.',
      given: ['N = 100', 'N_f = 3N - 3 = 297', 'K^* = 220'],
      steps: [
        {
          explanation: 'Relate total kinetic energy K = ½ N_f k_B T to reduced temperature T*.',
          math: 'T^* = \\frac{2 K^*}{N_f} = \\frac{2(220)}{297} \\approx 1.481',
        },
      ],
      answer: 'T* = 1.481 in reduced Lennard-Jones units.',
    },
    simulationId: 'md-nvt-thermostat-barostat',
    checkYourUnderstanding: {
      prompt: 'When atoms attract each other strongly inside a dense liquid near vapor coexistence, what sign can the pairwise virial contribution take?',
      options: [
        'Negative (attractive pairs pull inward, lowering total pressure below the ideal gas value)',
        'Strictly infinite',
        'Identically zero for all potentials',
        'Complex imaginary',
      ],
      correctIndex: 0,
      explanation: 'Attractive force vectors pull toward the partner (r_ij · F_ij < 0), creating cohesive tension that lowers pressure.',
    },
    keywords: ['equipartition', 'Clausius virial', 'microscopic pressure', 'kinetic temperature', '33.13'],
  },
  {
    id: 'md-radial-distribution',
    chapterId: 'molecular-dynamics',
    order: 14,
    sectionNumber: '33.14',
    title: 'Radial distribution functions',
    shortDescription:
      'Quantifying short- and long-range structural order via pair correlation shells g(r).',
    conceptIntro:
      'The radial distribution function $g(r)$ measures the probability of finding another atom at distance $r$ from a reference atom relative to a uniform ideal gas of density $\\rho = N/V$. Histogramming pair separations along an MD trajectory turns atomic snapshots into quantitative structural fingerprints directly comparable to X-ray and neutron diffraction structure factors $S(q)$.',
    physicalInterpretation:
      'Because atomic cores exclude overlap, $g(r) = 0$ for $r < \\sigma$; liquids show a sharp first solvation peak followed by rapidly decaying ripples, while crystals exhibit crisp multiple lattice peaks.',
    mathematicalFormulation: {
      summary:
        'Normalizing shell counts $\\langle \\Delta N(r)\\rangle$ by spherical/circular shell volume yields $g(r)$, whose integral out to the first minimum gives the coordination number $N_c$.',
      equations: [
        {
          label: '3D Pair Correlation & Coordination Number',
          latex:
            '\\begin{aligned} g(r) &= \\frac{V}{N^2}\\left\\langle \\sum_{i\\ne j}\\delta(\\mathbf{r} - \\mathbf{r}_{ij})\\right\\rangle \\approx \\frac{\\langle \\Delta N(r, r+\\Delta r)\\rangle}{\\rho \\cdot 4\\pi r^2 \\Delta r} \\\\ N_c &= \\int_0^{r_{\\min}} \\rho\\, g(r)\\, 4\\pi r^2\\, dr \\end{aligned}',
          context: 'In 2D fluids, spherical shell factor 4πr² becomes circular annulus perimeter 2πr.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Concentric solvation shells around a tagged center atom map directly to peaks and troughs in g(r) approaching 1 at large r.',
      diagram: {
        kind: 'md-radial-distribution',
        caption: 'First and second neighbor coordination shells mapping directly onto g(r) peaks.',
      },
    },
    workedExample: {
      title: 'Interpreting a Shell Histogram Bin',
      problem:
        'In a 3D fluid of number density $\\rho = 0.80\\sigma^{-3}$, an average of $\\langle\\Delta N\\rangle = 1.65$ neighbors occupy the shell bin $[1.10\\sigma, 1.15\\sigma]$ ($r_{\\text{mid}} = 1.125\\sigma$, $\\Delta r = 0.05\\sigma$). Compute $g(1.125\\sigma)$.',
      given: ['\\rho = 0.80\\sigma^{-3}', 'r = 1.125\\sigma', '\\Delta r = 0.05\\sigma', '\\langle\\Delta N\\rangle = 1.65'],
      steps: [
        {
          explanation: 'Compute ideal gas expected count N_id = ρ · 4π r² Δr.',
          math: 'N_{\\text{id}} = 0.80 \\times 4\\pi (1.125)^2 (0.05) \\approx 0.636',
        },
        {
          explanation: 'Divide observed shell count by ideal gas shell count.',
          math: 'g(1.125\\sigma) = \\frac{1.65}{0.636} \\approx 2.59',
        },
      ],
      answer: 'g(1.125σ) ≈ 2.59, indicating a strong first liquid solvation shell.',
    },
    simulationId: 'md-structure-transport',
    checkYourUnderstanding: {
      prompt: 'What universal value must g(r) approach at very large distances r → ∞ in a homogeneous fluid?',
      options: ['1', '0', 'π', 'N'],
      correctIndex: 0,
      explanation: 'At large separations particles become uncorrelated, so local density matches bulk density ρ and g(r) → 1.',
    },
    keywords: ['radial distribution function', 'g(r)', 'coordination number', 'solvation shell', '33.14'],
  },
  {
    id: 'md-msd',
    chapterId: 'molecular-dynamics',
    order: 15,
    sectionNumber: '33.15',
    title: 'Mean-square displacement',
    shortDescription:
      'Tracking atomic mobility from early ballistic t² motion across diffusive 2dDt drift using unwrapped coordinates.',
    conceptIntro:
      'The mean-square displacement (MSD) quantifies how far atoms wander from their starting locations over lag time $t$. Critically, MSD must be accumulated using continuous *unwrapped* coordinates rather than wrapped PBC box coordinates, otherwise box-crossing jumps distort displacement.',
    physicalInterpretation:
      'At short femtosecond scales atoms fly freely before colliding ($\\text{MSD} \\propto t^2$); after multiple collisions their motion becomes a random walk ($\\text{MSD} = 2dDt$ in dimension $d$); in crystals MSD saturates at a finite Debye–Waller vibrational plateau.',
    mathematicalFormulation: {
      summary:
        'Averaging over multiple sliding time origins $t_0$ dramatically boosts statistical signal-to-noise in equilibrium runs.',
      equations: [
        {
          label: 'MSD & Ballistic-to-Diffusive Regimes',
          latex:
            '\\begin{aligned} \\text{MSD}(t) &= \\left\\langle |\\mathbf{r}_i(t_0 + t) - \\mathbf{r}_i(t_0)|^2 \\right\\rangle_{i, t_0} \\\\ \\text{MSD}(t) &\\sim \\begin{cases} \\frac{d\\,k_B T}{m} t^2, & t \\ll \\tau_v \\text{ (ballistic)} \\\\ 2d\\,D\\,t, & t \\gg \\tau_v \\text{ (diffusive)} \\end{cases} \\end{aligned}',
          context: 'In a crystal lattice, MSD flattens cleanly instead of growing linearly with lag time t.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Log-log and linear MSD plots contrast quadratic t² ballistic free flight, linear 2dDt liquid diffusion, and flat crystal caging plateaus.',
      diagram: {
        kind: 'md-msd',
        caption: 'Ballistic t² regime crossing into linear diffusive 2dDt slope vs. caged crystal plateau.',
      },
    },
    workedExample: {
      title: 'Extracting Unwrapped Displacement Across a PBC Seam',
      problem:
        'An atom in a $L = 10\\text{ Å}$ box sits unwrapped at $x(0) = 9.6\\text{ Å}$ and crosses the boundary to $x_{\\text{wrapped}}(t) = 0.8\\text{ Å}$ moving rightward. Find its true unwrapped displacement $\\Delta x$.',
      given: ['x(0) = 9.6\\text{ Å}', 'x_{\\text{wrapped}}(t) = 0.8\\text{ Å}', 'L = 10\\text{ Å}'],
      steps: [
        {
          explanation: 'Account for one periodic wrapping shift +L when computing continuous path displacement.',
          math: 'x_{\\text{unwrapped}}(t) = 0.8 + 10 = 10.8\\text{ Å} \\implies \\Delta x = 10.8 - 9.6 = +1.2\\text{ Å}',
        },
      ],
      answer: 'True unwrapped displacement is +1.2 Å (not −8.8 Å!).',
    },
    simulationId: 'md-structure-transport',
    checkYourUnderstanding: {
      prompt: 'What happens to calculated MSD(t) if you forget to unwrap periodic boundary crossings in a liquid simulation?',
      options: [
        'It saturates artificially near L² instead of growing linearly as 2dDt',
        'It grows exponentially faster',
        'It gives the exact same slope 2dD',
        'It becomes negative',
      ],
      correctIndex: 0,
      explanation: 'Wrapped coordinates remain trapped inside [0, L), capping squared separation below dL² and masking diffusion.',
    },
    keywords: ['mean-square displacement', 'MSD', 'unwrapped coordinates', 'ballistic', '33.15'],
  },
  {
    id: 'md-diffusion-transport',
    chapterId: 'molecular-dynamics',
    order: 16,
    sectionNumber: '33.16',
    title: 'Diffusion and transport',
    shortDescription:
      'Connecting microscopic Einstein MSD slopes and Green-Kubo autocorrelation integrals to viscosity and diffusivity.',
    conceptIntro:
      'Linear response theory links equilibrium MD fluctuations directly to macroscopic transport coefficients. Self-diffusion coefficient $D$, shear viscosity $\\eta$, and thermal conductivity $\\kappa_{\\text{th}}$ can be computed either from Einstein long-time displacement slopes or equivalently from Green–Kubo time integrals of equilibrium flux autocorrelation functions.',
    physicalInterpretation:
      'Integrating the velocity autocorrelation function (VACF) $\\langle\\mathbf{v}(0)\\cdot\\mathbf{v}(t)\\rangle$ measures how long an atom remembers its initial direction before collisions randomize its velocity.',
    mathematicalFormulation: {
      summary:
        'The Einstein slope relation and Green–Kubo VACF integral are mathematically identical expressions for self-diffusion $D$.',
      equations: [
        {
          label: 'Einstein Slope & Green-Kubo VACF Integral',
          latex:
            'D = \\lim_{t\\to\\infty} \\frac{\\text{MSD}(t)}{2d\\,t} = \\frac{1}{d}\\int_0^\\infty \\langle \\mathbf{v}_i(0)\\cdot \\mathbf{v}_i(t)\\rangle\\,dt',
          context: 'Negative VACF dips reveal dense-liquid caging backscatter before decorrelation.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Velocity autocorrelation ⟨v(0)·v(t)⟩ decays exponentially in dilute gases and dips negative due to caging collisions in dense liquids.',
      diagram: {
        kind: 'md-diffusion-transport',
        caption: 'Green-Kubo velocity autocorrelation area equaling Einstein diffusion coefficient D.',
      },
    },
    workedExample: {
      title: 'Computing 3D Diffusion Coefficient from MSD Slope',
      problem:
        'In a 3D liquid argon simulation, the linear diffusive regime shows $\\text{MSD}(t)$ rising from $1.20\\text{ nm}^2$ at $t = 20\\text{ ps}$ to $3.00\\text{ nm}^2$ at $t = 50\\text{ ps}$. Determine $D$ in $\\text{nm}^2/\\text{ps}$.',
      given: ['d = 3', '\\Delta\\text{MSD} = 1.80\\text{ nm}^2', '\\Delta t = 30\\text{ ps}'],
      steps: [
        {
          explanation: 'Use 3D Einstein slope relation D = (ΔMSD / Δt) / 6.',
          math: 'D = \\frac{1}{6}\\frac{3.00 - 1.20}{50 - 20} = \\frac{0.060}{6} = 0.010\\text{ nm}^2/\\text{ps}',
        },
      ],
      answer: 'D = 0.010 nm²/ps (= 1.0 × 10⁻⁸ m²/s).',
    },
    simulationId: 'md-structure-transport',
    checkYourUnderstanding: {
      prompt: 'In a dense liquid, what causes the velocity autocorrelation function ⟨v(0)·v(t)⟩ to swing briefly negative before decaying to zero?',
      options: [
        'Cage-rattling backscattering against nearest neighbor shells reverses atomic velocity',
        'Particles gain infinite mass',
        'Time reverses direction halfway through the run',
        'Potential energy becomes imaginary',
      ],
      correctIndex: 0,
      explanation: 'At liquid densities, atoms bounce off their surrounding neighbor cage, reversing initial velocity direction.',
    },
    keywords: ['Einstein relation', 'Green-Kubo', 'VACF', 'transport coefficients', '33.16'],
  },
  {
    id: 'md-statistical-analysis',
    chapterId: 'molecular-dynamics',
    order: 17,
    sectionNumber: '33.17',
    title: 'Statistical analysis of trajectories',
    shortDescription:
      'Discarding equilibration burn-in and estimating true correlated error bars via block averaging.',
    conceptIntro:
      'Adjacent MD time steps are strongly time-correlated: an atom barely moves in 2 fs, so naive sample standard errors $\\sigma / \\sqrt{M}$ vastly underestimate true uncertainty. Rigorous trajectory analysis first discards the non-equilibrium equilibration transient and then uses autocorrelation decay time $\\tau_{\\text{corr}}$ or Flyvbjerg–Petersen block averaging to determine the true effective number of independent samples $N_{\\text{eff}}$.',
    physicalInterpretation:
      'Grouping consecutive samples into larger and larger time blocks averages out short-range serial correlations until block standard error reaches an honest flat plateau.',
    mathematicalFormulation: {
      summary:
        'Dividing total samples $M$ by statistical inefficiency $g = 1 + 2\\sum \\rho_A(k)$ yields honest standard error of the mean.',
      equations: [
        {
          label: 'Block Averaging & Statistical Inefficiency',
          latex:
            '\\text{SEM}_{\\text{true}} = \\sqrt{\\frac{g\\,\\sigma_A^2}{M}} = \\lim_{B\\to\\text{plateau}} \\frac{\\sigma_{\\text{block}}(B)}{\\sqrt{N_{\\text{blocks}}}}, \\quad N_{\\text{eff}} = \\frac{M}{g}',
          context: 'Only samples spaced by at least g steps count as statistically independent measurements.',
        },
      ],
    },
    visualExplanation: {
      description:
        'A raw trajectory trace separates equilibration transient from stationary production, while Flyvbjerg–Petersen block SEM rises toward its true uncorrelated plateau.',
      diagram: {
        kind: 'md-statistical-analysis',
        caption: 'Equilibration burn-in discard and block-averaging error plateau revealing true SEM.',
      },
    },
    workedExample: {
      title: 'Effective Independent Sample Count from Block Plateau',
      problem:
        'A production MD run saves $M = 10{,}000$ pressure frames with statistical inefficiency $g = 25$. Calculate the effective independent sample count $N_{\\text{eff}}$ and how naive SEM underestimates true error.',
      given: ['M = 10{,}000', 'g = 25'],
      steps: [
        {
          explanation: 'Divide total correlated frames M by statistical inefficiency g.',
          math: 'N_{\\text{eff}} = \\frac{10{,}000}{25} = 400',
        },
        {
          explanation: 'Compute ratio of true SEM to naive uncorrelated SEM = √g.',
          math: '\\frac{\\text{SEM}_{\\text{true}}}{\\text{SEM}_{\\text{naive}}} = \\sqrt{g} = \\sqrt{25} = 5',
        },
      ],
      answer: 'N_eff = 400 independent samples; naive error bars underestimate true uncertainty by a factor of 5.',
    },
    simulationId: 'md-structure-transport',
    checkYourUnderstanding: {
      prompt: 'When performing Flyvbjerg-Petersen block averaging on a stationary MD observable, how do you identify the true standard error?',
      options: [
        'Where block SEM stops rising with block size B and settles onto a flat plateau',
        'By picking the smallest value at block size B = 1',
        'By multiplying variance by the total number of atoms N',
        'By including the initial melting transient in block 1',
      ],
      correctIndex: 0,
      explanation: 'At B = 1 consecutive frames are correlated; once B exceeds correlation time τ_corr, blocks become independent and SEM plateaus cleanly.',
    },
    keywords: ['block averaging', 'statistical inefficiency', 'equilibration', 'error bars', '33.17'],
  },
];
