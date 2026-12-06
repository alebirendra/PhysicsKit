import type { TopicItem } from '../../../../types/physics';

export const STATISTICAL_MECHANICS_TOPICS: TopicItem[] = [
  {
    id: 'sm-micro-macro',
    chapterId: 'statistical-mechanics',
    order: 1,
    sectionNumber: '31.1',
    title: 'Microscopic and macroscopic descriptions',
    shortDescription:
      'Bridging 6N deterministic particle coordinates with a handful of emergent thermodynamic state variables such as T, P, and U.',
    conceptIntro:
      'In classical mechanics a gas of $N \\sim 10^{23}$ molecules is governed by Hamilton’s deterministic equations in $6N$ coordinates $(\\mathbf{q}_1,\\dots,\\mathbf{q}_N, \\mathbf{p}_1,\\dots,\\mathbf{p}_N)$. Tracking every collision is both impossible and unnecessary: macroscopic sensors average over huge numbers of degrees of freedom, revealing smooth state variables such as pressure $P$, temperature $T$, volume $V$, and internal energy $U$.',
    physicalInterpretation:
      'Tiny molecular impulses hammer container walls billions of times per nanosecond; human gauges see only the rock-steady time and spatial average we call pressure.',
    mathematicalFormulation: {
      summary:
        'Macroscopic observables correspond to coarse-grained averages of microscopic phase functions, with relative fluctuations decaying as $1/\\sqrt{N}$.',
      equations: [
        {
          label: 'Coarse-Graining & Fluctuation Scaling',
          latex:
            '\\begin{aligned} A_{\\text{macro}} &= \\langle A(\\mathbf{q}, \\mathbf{p}) \\rangle \\\\ \\frac{\\sigma_A}{\\langle A \\rangle} &\\sim \\frac{1}{\\sqrt{N}} \\end{aligned}',
          context: 'For N ~ 10^23, relative thermal fluctuations are ~10^-11, explaining thermodynamic determinism.',
        },
      ],
    },
    visualExplanation: {
      description:
        'A dense 6N-dimensional cloud of gas molecules inside a vessel produces a steady macroscopic thermometer reading T and gauge pressure P.',
      diagram: {
        kind: 'sm-micro-macro',
        caption: 'Coarse-graining 6N microscopic coordinates into macroscopic temperature T and pressure P.',
      },
    },
    workedExample: {
      title: 'Relative Energy Fluctuation in a Sample',
      problem:
        'An ideal gas sample contains $N = 10^{16}$ atoms. Estimate the typical order of magnitude of relative energy fluctuations $\\sigma_E / \\langle E \\rangle$.',
      given: ['N = 10^{16}'],
      steps: [
        {
          explanation: 'Apply the central-limit scaling law for additive thermodynamic quantities.',
          math: '\\frac{\\sigma_E}{\\langle E \\rangle} \\sim \\frac{1}{\\sqrt{N}} = \\frac{1}{\\sqrt{10^{16}}} = 10^{-8}',
        },
      ],
      answer: 'Relative fluctuations are roughly 1 part in 10^8 (0.000001%).',
    },
    simulationId: 'sm-phase-liouville',
    checkYourUnderstanding: {
      prompt: 'Why do macroscopic thermodynamic laws appear deterministic even though underlying molecular collisions fluctuate wildly?',
      options: [
        'Relative fluctuations scale as 1/√N and vanish for macroscopic N ~ 10²³',
        'Classical molecules stop moving at room temperature',
        'Hamilton’s equations violate conservation of energy at large N',
        'Pressure depends only on a single tagged particle',
      ],
      correctIndex: 0,
      explanation: 'Averaging N independent degrees of freedom suppresses relative standard deviation by 1/√N.',
    },
    keywords: ['microscopic', 'macroscopic', 'coarse graining', 'fluctuations', '31.1'],
  },
  {
    id: 'sm-microstates-macrostates',
    chapterId: 'statistical-mechanics',
    order: 2,
    sectionNumber: '31.2',
    title: 'Microstates and macrostates',
    shortDescription:
      'Combinatorial multiplicity Ω distinguishes exact particle configurations (microstates) from bulk constraints (macrostates).',
    conceptIntro:
      'A microstate specifies the exact classical state of every particle—every position, momentum, or binary cell assignment—whereas a macrostate specifies only bulk constraints such as total energy $E$, volume $V$, particle number $N$, or left-half count $n_L$. An overwhelming majority of microstates belong to the equilibrium macrostate.',
    physicalInterpretation:
      'Shuffling 100 coins almost never lands on 100 heads (1 microstate) but routinely lands near 50 heads (~10^29 microstates), driving spontaneous equilibrium.',
    mathematicalFormulation: {
      summary:
        'The multiplicity $\\Omega$ counts how many distinct microstates realize the same macrostate.',
      equations: [
        {
          label: 'Binomial Two-Chamber Multiplicity',
          latex:
            '\\begin{aligned} \\Omega(N, n_L) &= \\binom{N}{n_L} = \\frac{N!}{n_L!(N - n_L)!} \\\\ \\sum_{n_L=0}^{N} \\Omega(N, n_L) &= 2^N \\end{aligned}',
          context: 'Peak multiplicity occurs sharply at the symmetric macrostate n_L = N/2.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Individual microstate arrangements cluster exponentially near the balanced n_L = N/2 macrostate.',
      diagram: {
        kind: 'sm-microstates-macrostates',
        caption: 'Sharp binomial peak of multiplicity Ω(N, n_L) around the equilibrium macrostate.',
      },
    },
    workedExample: {
      title: 'Multiplicity Ratio for Six Gas Molecules',
      problem:
        'Consider $N = 6$ distinguishable molecules distributed between left and right halves of a box. Compare the multiplicity of the balanced macrostate ($n_L = 3$) against the cornered macrostate ($n_L = 0$).',
      given: ['N = 6', 'n_L = 3\\text{ vs. }0'],
      steps: [
        {
          explanation: 'Evaluate the binomial coefficient for both macrostates.',
          math: '\\Omega(6, 3) = \\frac{6!}{3!3!} = 20, \\quad \\Omega(6, 0) = \\binom{6}{0} = 1',
        },
      ],
      answer: 'The balanced macrostate is 20 times more numerous (20 microstates vs. 1).',
    },
    simulationId: 'sm-ergodic-entropy',
    checkYourUnderstanding: {
      prompt: 'For N distinguishable particles split between left and right halves of an insulated box, which macrostate has the largest multiplicity Ω?',
      options: [
        'Equal split n_L = N/2',
        'All particles on the left (n_L = N)',
        'One particle on the left (n_L = 1)',
        'Every macrostate has identical multiplicity',
      ],
      correctIndex: 0,
      explanation: 'The binomial coefficient C(N, n_L) reaches its strict maximum at n_L = N/2.',
    },
    keywords: ['microstate', 'macrostate', 'multiplicity', 'combinatorics', '31.2'],
  },
  {
    id: 'sm-phase-space-dist',
    chapterId: 'statistical-mechanics',
    order: 3,
    sectionNumber: '31.3',
    title: 'Phase-space distributions',
    shortDescription:
      'Representing an ensemble of identical systems as a normalized probability fluid ρ(q, p, t) flowing across Γ-space.',
    conceptIntro:
      'Instead of following a single point $\\mathbf{z} = (\\mathbf{q}, \\mathbf{p})$ in $6N$-dimensional phase space $\\Gamma$, Gibbs introduced a continuous phase-space density $\\rho(\\mathbf{q}, \\mathbf{p}, t) \\ge 0$. The product $\\rho\\,d^{3N}q\\,d^{3N}p$ measures the fraction of ensemble members residing in the infinitesimal phase cell around $(\\mathbf{q}, \\mathbf{p})$ at time $t$.',
    physicalInterpretation:
      'Think of $\\rho$ as an incompressible ink cloud drifting across phase space whose density stays normalized to unity at all times.',
    mathematicalFormulation: {
      summary:
        'Ensemble expectation values are weighted phase integrals of dynamical observables $A(\\mathbf{q}, \\mathbf{p})$ over the normalized density $\\rho$.',
      equations: [
        {
          label: 'Normalization & Phase Expectation',
          latex:
            '\\begin{aligned} \\int_{\\Gamma} \\rho(\\mathbf{q}, \\mathbf{p}, t)\\,d\\Gamma &= 1 \\\\ \\langle A(t) \\rangle &= \\int_{\\Gamma} A(\\mathbf{q}, \\mathbf{p})\\,\\rho(\\mathbf{q}, \\mathbf{p}, t)\\,d\\Gamma \\end{aligned}',
          context: 'Volume element dΓ = d^(3N)q d^(3N)p is invariant under canonical transformations.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Probability fluid ρ(q, p, t) occupies a bounded patch in (q, p) space and evaluates macroscopic averages by phase integration.',
      diagram: {
        kind: 'sm-phase-space-dist',
        caption: 'Ensemble density cloud ρ(q, p, t) in Hamiltonian phase space with phase element dΓ.',
      },
    },
    workedExample: {
      title: 'Normalizing a 1D Uniform Phase Strip',
      problem:
        'An ensemble particle moves freely inside a 1D box $0 \\le q \\le L$ with uniform momentum spread $-p_0 \\le p \\le p_0$. Find the constant probability density $\\rho_0$ inside this rectangle.',
      given: ['\\Delta q = L', '\\Delta p = 2p_0'],
      steps: [
        {
          explanation: 'Integrate constant ρ₀ over the rectangular support and set the integral to 1.',
          math: '\\int_0^L dq \\int_{-p_0}^{p_0} \\rho_0\\,dp = \\rho_0 (2 L p_0) = 1 \\implies \\rho_0 = \\frac{1}{2 L p_0}',
        },
      ],
      answer: 'ρ₀ = 1 / (2 L p₀).',
    },
    simulationId: 'sm-phase-liouville',
    checkYourUnderstanding: {
      prompt: 'What is the integral of the phase-space probability density ρ(q, p, t) over the entire accessible Γ-space at any instant t?',
      options: ['Exactly 1', 'N (total particle count)', 'Total energy E', 'Zero in equilibrium'],
      correctIndex: 0,
      explanation: 'Because ρ represents a probability distribution over microstates, total normalization ∫ρ dΓ = 1 is conserved.',
    },
    keywords: ['phase space', 'distribution function', 'ensemble density', 'Gamma space', '31.3'],
  },
  {
    id: 'sm-liouville-equation',
    chapterId: 'statistical-mechanics',
    order: 4,
    sectionNumber: '31.4',
    title: 'Liouville equation',
    shortDescription:
      'Incompressible phase-fluid continuity and the Poisson-bracket evolution ∂ρ/∂t + {ρ, H} = 0.',
    conceptIntro:
      'Because ensemble members are neither created nor destroyed, $\\rho(\\mathbf{q}, \\mathbf{p}, t)$ satisfies the phase-space continuity equation $\\partial_t\\rho + \\nabla\\cdot(\\rho\\,\\dot{\\mathbf{z}}) = 0$. Using Hamilton’s equations $\\dot{q}_i = \\partial H/\\partial p_i$ and $\\dot{p}_i = -\\partial H/\\partial q_i$, the phase velocity divergence vanishes identically, yielding Liouville’s equation.',
    physicalInterpretation:
      'As an anharmonic phase patch stretches into intricate swirling filaments, its total phase area never shrinks or expands—just like an incompressible liquid droplet.',
    mathematicalFormulation: {
      summary:
        'Zero divergence of Hamiltonian flow forces total convective derivative $d\\rho/dt = 0$ along trajectories.',
      equations: [
        {
          label: 'Liouville Theorem & Poisson Bracket',
          latex:
            '\\begin{aligned} \\nabla\\cdot\\dot{\\mathbf{z}} &= \\sum_i\\left(\\frac{\\partial\\dot{q}_i}{\\partial q_i} + \\frac{\\partial\\dot{p}_i}{\\partial p_i}\\right) = 0 \\\\ \\frac{\\partial\\rho}{\\partial t} + \\{\\rho, H\\} &= 0 \\iff \\frac{d\\rho}{dt} = 0 \\end{aligned}',
          context: 'In stationary equilibrium ∂ρ/∂t = 0, so {ρ, H} = 0 and ρ depends only on constants of motion.',
        },
      ],
    },
    visualExplanation: {
      description:
        'A rectangular phase patch shears into a thin filament under anharmonic Hamiltonian flow while holding exact enclosed area constant.',
      diagram: {
        kind: 'sm-liouville-equation',
        caption: 'Area-preserving filamentation of a phase patch under Hamiltonian Liouville flow.',
      },
    },
    workedExample: {
      title: 'Checking Phase-Flow Incompressibility',
      problem:
        'Verify directly that the anharmonic 1D Hamiltonian $H = \\frac{p^2}{2m} + \\frac{1}{2}kq^2 + \\frac{\\alpha}{4}q^4$ satisfies $\\nabla\\cdot(\\dot{q}, \\dot{p}) = 0$.',
      given: ['\\dot{q} = \\frac{p}{m}', '\\dot{p} = -kq - \\alpha q^3'],
      steps: [
        {
          explanation: 'Differentiate q̇ with respect to q and ṗ with respect to p, then sum.',
          math: '\\frac{\\partial\\dot{q}}{\\partial q} + \\frac{\\partial\\dot{p}}{\\partial p} = 0 + 0 = 0',
        },
      ],
      answer: 'Phase velocity divergence vanishes identically for any potential V(q).',
    },
    simulationId: 'sm-phase-liouville',
    checkYourUnderstanding: {
      prompt: 'If a stationary equilibrium distribution satisfies {ρ, H} = 0, which functional dependence always satisfies Liouville’s equation?',
      options: [
        'ρ = f(H), any smooth normalized function of the Hamiltonian',
        'ρ = exp(−t/τ)q²',
        'ρ = p · t',
        'ρ = δ(q − vt) even in a harmonic trap',
      ],
      correctIndex: 0,
      explanation: 'Because {f(H), H} = f′(H){H, H} = 0, any function of conserved energy H is stationary.',
    },
    keywords: ['Liouville equation', 'incompressible flow', 'Poisson bracket', 'stationarity', '31.4'],
  },
  {
    id: 'sm-statistical-ensembles',
    chapterId: 'statistical-mechanics',
    order: 5,
    sectionNumber: '31.5',
    title: 'Statistical ensembles',
    shortDescription:
      'Comparing isolated (NVE), thermal-bath (NVT), and open thermal-chemical (μVT) Gibbs ensembles.',
    conceptIntro:
      'Different physical boundary conditions call for different stationary phase-space distributions $\\rho(H, N)$. Gibbs formalized three canonical pillars: the microcanonical ensemble for strictly isolated systems $(N, V, E)$, the canonical ensemble for closed systems exchanging heat with a thermostat $(N, V, T)$, and the grand canonical ensemble for open systems exchanging both heat and particles $(\\mu, V, T)$.',
    physicalInterpretation:
      'Choosing an ensemble mirrors setting experimental walls: rigid adiabatic insulation pins $E$, diathermal walls pin $T$, and porous membranes pin chemical potential $\\mu$.',
    mathematicalFormulation: {
      summary:
        'Each ensemble fixes a distinct triplet of control variables while allowing conjugate quantities to fluctuate around sharp averages.',
      equations: [
        {
          label: 'Three Gibbs Ensembles',
          latex:
            '\\begin{aligned} \\text{Microcanonical: } &(N, V, E) \\text{ fixed} \\\\ \\text{Canonical: } &(N, V, T) \\text{ fixed, } E \\text{ varies} \\\\ \\text{Grand Canonical: } &(\\mu, V, T) \\text{ fixed, } E, N \\text{ vary} \\end{aligned}',
          context: 'In the thermodynamic limit N → ∞, all three yield identical equations of state.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Side-by-side wall diagrams distinguish adiabatic isolation, diathermal heat exchange, and permeable heat + particle exchange.',
      diagram: {
        kind: 'sm-statistical-ensembles',
        caption: 'Boundary conditions defining microcanonical (NVE), canonical (NVT), and grand canonical (μVT) ensembles.',
      },
    },
    workedExample: {
      title: 'Selecting the Appropriate Ensemble',
      problem:
        'Gas molecules adsorb onto catalytic binding sites inside a large gas chamber held at fixed temperature $T$ and pressure $P$. Which ensemble tracks both energy and site occupancy fluctuations directly?',
      given: ['\\text{Fixed } T', '\\text{Variable } N_{\\text{ads}}, E'],
      steps: [
        {
          explanation: 'Both heat and particles cross the surface boundary between gas reservoir and binding sites.',
          math: '\\text{Grand canonical } (\\mu, V, T) \\text{ with weight } \\propto e^{-\\beta(E - \\mu N)}',
        },
      ],
      answer: 'Grand canonical ensemble (μ, V, T).',
    },
    simulationId: 'sm-ensembles-partition',
    checkYourUnderstanding: {
      prompt: 'Which physical quantities fluctuate around mean values in the canonical (NVT) ensemble?',
      options: [
        'Total system energy E fluctuates while N and V remain fixed',
        'Particle number N fluctuates while E stays fixed',
        'Both V and E fluctuate while N = 0',
        'Nothing fluctuates in the canonical ensemble',
      ],
      correctIndex: 0,
      explanation: 'A canonical system exchanges heat (energy) with a reservoir at temperature T through rigid impermeable walls (fixed N, V).',
    },
    keywords: ['ensembles', 'Gibbs', 'NVE', 'NVT', 'grand canonical', '31.5'],
  },
  {
    id: 'sm-microcanonical',
    chapterId: 'statistical-mechanics',
    order: 6,
    sectionNumber: '31.6',
    title: 'Microcanonical ensemble',
    shortDescription:
      'Equal a priori probability across an energy shell E ≤ H(q,p) ≤ E + ΔE and phase-volume temperature definition.',
    conceptIntro:
      'For an isolated system of fixed $N$, $V$, and energy inside a thin shell $[E, E + \\Delta E]$, the fundamental postulate assigns equal probability weight to every accessible microstate on the constant-energy hypersurface. Thermodynamic temperature emerges from how rapidly accessible phase-space volume grows with energy.',
    physicalInterpretation:
      'At higher energy the $(3N)$-dimensional kinetic hypersphere swells dramatically as $E^{3N/2}$, giving the steep slope that governs heat flow when two isolated blocks touch.',
    mathematicalFormulation: {
      summary:
        'Constant shell density gives uniform probability $1/\\Omega$, and entropy $S = k_B \\ln\\Omega$ sets temperature via $\\partial S/\\partial E$.',
      equations: [
        {
          label: 'Shell Distribution & Microcanonical Temperature',
          latex:
            '\\begin{aligned} \\rho_{\\text{mc}}(\\mathbf{q}, \\mathbf{p}) &= \\frac{\\delta(H(\\mathbf{q}, \\mathbf{p}) - E)}{\\omega(E)} \\\\ \\frac{1}{T} &= \\left(\\frac{\\partial S}{\\partial E}\\right)_{N,V} = k_B \\frac{\\partial \\ln\\Omega}{\\partial E} \\end{aligned}',
          context: 'For an N-particle ideal gas, Ω ∝ V^N E^(3N/2), yielding S = N k_B ln(...) and E = (3/2) N k_B T.',
        },
      ],
    },
    visualExplanation: {
      description:
        'In 2D (q, p) harmonic phase space, the microcanonical ensemble paints a uniform band between ellipses H = E and H = E + ΔE.',
      diagram: {
        kind: 'sm-microcanonical',
        caption: 'Uniform energy shell E ≤ H(q,p) ≤ E + ΔE in phase space.',
      },
    },
    workedExample: {
      title: 'Temperature from Phase-Space Multiplicity',
      problem:
        'A classical monatomic ideal gas has multiplicity scaling $\\Omega(E, V, N) = C\\,V^N E^{3N/2}$. Derive the caloric equation of state $E(T)$.',
      given: ['\\ln\\Omega = \\ln C + N\\ln V + \\frac{3N}{2}\\ln E'],
      steps: [
        {
          explanation: 'Differentiate Boltzmann entropy S = k_B ln Ω with respect to energy E.',
          math: '\\frac{1}{T} = k_B \\frac{\\partial \\ln\\Omega}{\\partial E} = \\frac{3N k_B}{2E} \\implies E = \\frac{3}{2} N k_B T',
        },
      ],
      answer: 'E = (3/2) N k_B T.',
    },
    simulationId: 'sm-ensembles-partition',
    checkYourUnderstanding: {
      prompt: 'Upon what foundational assumption does the microcanonical ensemble assign probabilities inside [E, E + ΔE]?',
      options: [
        'Equal a priori probability for every accessible microstate of the same energy',
        'Exponential suppression proportional to exp(−βE)',
        'Only lowest-momentum microstates carry nonzero probability',
        'Weight proportional to coordinate q²',
      ],
      correctIndex: 0,
      explanation: 'No microstate on the isolated energy shell is dynamically preferred once equilibrium is reached.',
    },
    keywords: ['microcanonical', 'energy shell', 'equal a priori probability', 'density of states', '31.6'],
  },
  {
    id: 'sm-canonical',
    chapterId: 'statistical-mechanics',
    order: 7,
    sectionNumber: '31.7',
    title: 'Canonical ensemble',
    shortDescription:
      'Boltzmann factor exp(−βE) emerging from a small system weakly coupled to a huge thermal reservoir at temperature T.',
    conceptIntro:
      'Imagine a small system in state $s$ of energy $E_s$ exchanging heat with a gigantic thermal reservoir of total energy $E_{\\text{tot}} = E_s + E_R$. Taylor expanding $\\ln \\Omega_R(E_{\\text{tot}} - E_s)$ to first order gives $\\Omega_R \\propto \\exp(-E_s / k_B T)$, universally weighting microstates by the Boltzmann factor regardless of reservoir chemistry.',
    physicalInterpretation:
      'Giving energy $E_s$ to the small subsystem steals entropy $E_s/T$ from the bath, suppressing high-energy states exponentially as $e^{-\\beta E_s}$.',
    mathematicalFormulation: {
      summary:
        'Canonical probabilities normalize by the canonical partition function $Z(T, V, N)$ with inverse temperature $\\beta = 1/(k_B T)$.',
      equations: [
        {
          label: 'Boltzmann Distribution & Heat Capacity',
          latex:
            '\\begin{aligned} P_s &= \\frac{e^{-\\beta E_s}}{Z}, \\quad \\beta = \\frac{1}{k_B T} \\\\ \\sigma_E^2 &= \\langle E^2 \\rangle - \\langle E \\rangle^2 = k_B T^2 C_V \\end{aligned}',
          context: 'Energy fluctuations in NVT scale directly with constant-volume heat capacity C_V.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Higher energy ladder rungs decay exponentially via exp(−β E_s) as temperature T lowers or level spacing ΔE widens.',
      diagram: {
        kind: 'sm-canonical',
        caption: 'Boltzmann thermal population decay across discrete energy states in contact with a reservoir T.',
      },
    },
    workedExample: {
      title: 'Two-Level Thermal Population Ratio',
      problem:
        'A two-level molecule has ground energy $E_0 = 0$ and excited energy $E_1 = 2\\,k_B T$. Find the excited-state occupation probability $P_1$.',
      given: ['\\beta E_0 = 0', '\\beta E_1 = 2'],
      steps: [
        {
          explanation: 'Compute partition sum Z = e^0 + e^{-2} and take the Boltzmann ratio.',
          math: 'P_1 = \\frac{e^{-2}}{1 + e^{-2}} = \\frac{0.1353}{1.1353} \\approx 0.1192',
        },
      ],
      answer: 'Approximately 11.9% probability in the excited state.',
    },
    simulationId: 'sm-ensembles-partition',
    checkYourUnderstanding: {
      prompt: 'Which fundamental fluctuation-response relation connects canonical energy variance σ_E² to macroscopic heat capacity C_V?',
      options: [
        'σ_E² = k_B T² C_V',
        'σ_E² = C_V / T',
        'σ_E² = k_B T / C_V',
        'σ_E² = 0 at all finite T',
      ],
      correctIndex: 0,
      explanation: 'Differentiating ⟨E⟩ = −∂lnZ/∂β shows ∂²lnZ/∂β² = ⟨E²⟩ − ⟨E⟩² = k_B T² C_V.',
    },
    keywords: ['canonical ensemble', 'Boltzmann factor', 'thermal bath', 'energy fluctuations', '31.7'],
  },
  {
    id: 'sm-grand-canonical',
    chapterId: 'statistical-mechanics',
    order: 8,
    sectionNumber: '31.8',
    title: 'Grand canonical ensemble',
    shortDescription:
      'Gibbs factor exp(−β(E − μN)) governing open systems that exchange both energy and particles with a reservoir.',
    conceptIntro:
      'When an open subsystem exchanges both heat and particles across a permeable membrane with a reservoir of temperature $T$ and chemical potential $\\mu$, expanding $\\ln \\Omega_R(E_{\\text{tot}} - E_s, N_{\\text{tot}} - N_s)$ produces the Gibbs factor $\\exp[-\\beta(E_s - \\mu N_s)]$. This elegantly models adsorption, chemical equilibrium, and quantum-classical gas transitions.',
    physicalInterpretation:
      'Chemical potential $\\mu$ sets the energetic reward or cost of importing another particle into the open system from the surrounding reservoir.',
    mathematicalFormulation: {
      summary:
        'Summing over both $N$ and energy microstates defines the grand partition function $\\mathcal{Z}(T, V, \\mu)$ and grand potential $\\Phi_G$.',
      equations: [
        {
          label: 'Grand Partition Function & Open Averages',
          latex:
            '\\begin{aligned} \\mathcal{Z} &= \\sum_{N=0}^{\\infty} e^{\\beta\\mu N} Z_N(T,V) \\\\ \\langle N \\rangle &= k_B T \\frac{\\partial \\ln\\mathcal{Z}}{\\partial \\mu}, \\quad \\Phi_G = -k_B T\\ln\\mathcal{Z} \\end{aligned}',
          context: 'Fugacity z = exp(βμ) scales each N-particle canonical weight exponentially.',
        },
      ],
    },
    visualExplanation: {
      description:
        'A permeable boundary exchanges particles (N varies) and energy (E varies) against thermal-chemical bath (T, μ), broadening occupancy P(N).',
      diagram: {
        kind: 'sm-grand-canonical',
        caption: 'Open subsystem exchanging heat and particles with a bath at fixed temperature T and chemical potential μ.',
      },
    },
    workedExample: {
      title: 'Single Adsorption Site Occupancy',
      problem:
        'A single catalytic site is either empty ($N=0, E=0$) or holds one molecule ($N=1, E=-\\varepsilon$). Express its mean occupancy $\\langle N \\rangle$ in terms of $\\varepsilon, \\mu, T$.',
      given: ['\\text{States: }(0,0)\\text{ and }(1,-\\varepsilon)'],
      steps: [
        {
          explanation: 'Write the two-term grand partition function and compute the occupied fraction.',
          math: '\\mathcal{Z} = 1 + e^{\\beta(\\mu + \\varepsilon)} \\implies \\langle N \\rangle = \\frac{e^{\\beta(\\mu + \\varepsilon)}}{1 + e^{\\beta(\\mu + \\varepsilon)}}',
        },
      ],
      answer: '⟨N⟩ = 1 / [1 + exp(−β(μ + ε))].',
    },
    simulationId: 'sm-ensembles-partition',
    checkYourUnderstanding: {
      prompt: 'In the grand canonical ensemble, raising chemical potential μ while holding T and V fixed always causes ⟨N⟩ to:',
      options: [
        'Increase (or remain constant if saturated), because variance σ_N² ≥ 0',
        'Decrease exponentially',
        'Oscillate about zero',
        'Stay strictly independent of μ',
      ],
      correctIndex: 0,
      explanation: 'Since ∂⟨N⟩/∂(βμ) = ⟨(N − ⟨N⟩)²⟩ = σ_N² ≥ 0, mean particle number is monotonic in chemical potential μ.',
    },
    keywords: ['grand canonical', 'chemical potential', 'fugacity', 'open system', '31.8'],
  },
  {
    id: 'sm-partition-function',
    chapterId: 'statistical-mechanics',
    order: 9,
    sectionNumber: '31.9',
    title: 'Partition function',
    shortDescription:
      'Deriving Helmholtz free energy F, internal energy U, entropy S, and pressure P directly from derivatives of Z.',
    conceptIntro:
      'The canonical partition function $Z = \\int e^{-\\beta H(\\mathbf{q}, \\mathbf{p})}\\,\\frac{d\\Gamma}{N!\\,h^{3N}}$ acts as the generating functional of equilibrium statistical mechanics. Once $Z(T, V, N)$ is known, every thermodynamic potential—Helmholtz free energy $F$, internal energy $U$, entropy $S$, pressure $P$, and heat capacity $C_V$—follows immediately by differentiation.',
    physicalInterpretation:
      'Think of $Z$ as counting the thermally effective number of states accessible at temperature $T$: at $T\\to 0$ it approaches ground-state degeneracy; at high $T$ all states participate.',
    mathematicalFormulation: {
      summary:
        'Logarithmic derivatives of $Z$ extract $U$, $S$, $P$, and $C_V$ cleanly from $F = -k_B T \\ln Z$.',
      equations: [
        {
          label: 'Thermodynamic Bridge from F = −k_B T ln Z',
          latex:
            '\\begin{aligned} F &= -k_B T \\ln Z, \\quad U = -\\frac{\\partial \\ln Z}{\\partial \\beta} \\\\ S &= -\\left(\\frac{\\partial F}{\\partial T}\\right)_{N,V}, \\quad P = -\\left(\\frac{\\partial F}{\\partial V}\\right)_{N,T} \\end{aligned}',
          context: 'For separable independent subsystems H = Σ H_i, partition functions factorize: Z = ∏ Z_i.',
        },
      ],
    },
    visualExplanation: {
      description:
        'A hub diagram linking Z(T, V, N) directly to F, U, S, P, and C_V through partial derivatives with respect to β, T, and V.',
      diagram: {
        kind: 'sm-partition-function',
        caption: 'Partition function Z as the central generator of Helmholtz free energy F, energy U, entropy S, and pressure P.',
      },
    },
    workedExample: {
      title: 'Partition Function of N Classical Oscillators',
      problem:
        'A 1D classical harmonic oscillator has $Z_1 = k_B T / (\\hbar\\omega)$. Compute the Helmholtz free energy $F$ and internal energy $U$ for $N$ distinguishable oscillators.',
      given: ['Z_N = Z_1^N = (\\beta\\hbar\\omega)^{-N}'],
      steps: [
        {
          explanation: 'Evaluate ln Z_N = −N ln(βℏω) and apply U = −∂ln Z_N / ∂β.',
          math: 'F = N k_B T \\ln(\\beta\\hbar\\omega), \\quad U = -\\frac{\\partial}{\\partial\\beta}(-N\\ln\\beta) = \\frac{N}{\\beta} = N k_B T',
        },
      ],
      answer: 'F = N k_B T ln(ℏω / k_B T) and U = N k_B T.',
    },
    simulationId: 'sm-ensembles-partition',
    checkYourUnderstanding: {
      prompt: 'If a classical system consists of two non-interacting subsystems with Hamiltonians H₁ and H₂, how does the total partition function Z combine Z₁ and Z₂?',
      options: ['Z = Z₁ · Z₂ (multiplicative)', 'Z = Z₁ + Z₂ (additive)', 'Z = Z₁ / Z₂', 'Z = √(Z₁² + Z₂²)'],
      correctIndex: 0,
      explanation: 'Exp(−β(H₁ + H₂)) factorizes, making Z multiplicative and F = −k_B T ln Z additive.',
    },
    keywords: ['partition function', 'Helmholtz free energy', 'thermodynamic derivatives', '31.9'],
  },
  {
    id: 'sm-equipartition',
    chapterId: 'statistical-mechanics',
    order: 10,
    sectionNumber: '31.10',
    title: 'Equipartition theorem',
    shortDescription:
      'Each classical quadratic canonical coordinate or momentum term contributes exactly ½ k_B T to average thermal energy.',
    conceptIntro:
      'Whenever the classical Hamiltonian separates a quadratic phase variable $x_i$ as $H = a x_i^2 + H_{\\text{rest}}$, Gaussian integration over $e^{-\\beta a x_i^2}$ cancels $a$ completely and assigns $\\langle a x_i^2 \\rangle = \\frac{1}{2}k_B T$. More generally, equipartition states $\\langle x_i \\frac{\\partial H}{\\partial x_j} \\rangle = \\delta_{ij} k_B T$ across phase variables.',
    physicalInterpretation:
      'At thermal equilibrium, energy shares evenly across every unlocked translational, rotational, and vibrational quadratic storehouse.',
    mathematicalFormulation: {
      summary:
        'Counting $f$ independent quadratic degrees of freedom yields molar heat capacity $C_V = \\frac{f}{2}R$.',
      equations: [
        {
          label: 'Generalized & Quadratic Equipartition',
          latex:
            '\\begin{aligned} \\left\\langle x_i \\frac{\\partial H}{\\partial x_j} \\right\\rangle &= \\delta_{ij} k_B T \\\\ U_{\\text{quad}} &= \\frac{f}{2} N k_B T \\implies C_{V,m} = \\frac{f}{2} R \\end{aligned}',
          context: 'Monatomic gas f = 3 (CV = 3/2 R); rigid diatomic f = 5 (CV = 5/2 R); vibrating diatomic f = 7.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Comparing translational (f=3), rigid diatomic (f=5), and vibrational diatomic (f=7) energy buckets filling identically with ½ k_B T per quadratic mode.',
      diagram: {
        kind: 'sm-equipartition',
        caption: 'Equipartition assigning ½ k_B T per active quadratic translational, rotational, and vibrational mode.',
      },
    },
    workedExample: {
      title: 'Mean Kinetic Energy of a 1D Classical Oscillator',
      problem:
        'A dust grain ($m = 10^{-15}\\text{ kg}$) is trapped in a harmonic optical tweezer at $T = 300\\text{ K}$. Find its total mean mechanical energy $\\langle E \\rangle = \\langle K \\rangle + \\langle V \\rangle$.',
      given: ['f = 2\\text{ (one } p^2,\\text{ one } q^2\\text{ term)}', 'k_B T \\approx 4.14\\times 10^{-21}\\text{ J}'],
      steps: [
        {
          explanation: 'Each quadratic term receives ½ k_B T regardless of mass m or spring stiffness k.',
          math: '\\langle E \\rangle = \\frac{1}{2}k_B T + \\frac{1}{2}k_B T = k_B T \\approx 4.14\\times 10^{-21}\\text{ J}',
        },
      ],
      answer: '⟨E⟩ = k_B T ≈ 4.14 × 10^-21 J.',
    },
    simulationId: 'sm-equipartition-maxwell',
    checkYourUnderstanding: {
      prompt: 'For a classical 3D rigid linear diatomic gas molecule (3 translational + 2 rotational quadratic modes, frozen vibration), what is its molar heat capacity C_V?',
      options: ['(5/2) R', '(3/2) R', '(7/2) R', '3 R'],
      correctIndex: 0,
      explanation: 'With f = 5 quadratic degrees of freedom, U_m = (5/2)RT and C_V = ∂U_m/∂T = (5/2)R.',
    },
    keywords: ['equipartition', 'degrees of freedom', 'heat capacity', 'Gaussian integral', '31.10'],
  },
  {
    id: 'sm-maxwell-boltzmann',
    chapterId: 'statistical-mechanics',
    order: 11,
    sectionNumber: '31.11',
    title: 'Maxwell-Boltzmann distribution',
    shortDescription:
      'Velocity Gaussian components and the 3D speed PDF f(v) displaying exact ordering v_p < ⟨v⟩ < v_rms.',
    conceptIntro:
      'Applying the canonical Boltzmann weight $e^{-\\beta m v^2 / 2}$ to a single gas molecule yields three independent zero-mean Gaussian components $v_x, v_y, v_z$. Converting Cartesian velocity space $d^3v = 4\\pi v^2\\,dv$ to scalar speed $v = |\\mathbf{v}|$ multiplies the Gaussian decay by the spherical shell factor $4\\pi v^2$, producing the skewed Maxwell–Boltzmann speed distribution.',
    physicalInterpretation:
      'Although $v_x = 0$ is the single most likely component value, zero speed has zero spherical shell surface area ($4\\pi v^2 \\to 0$), pushing the speed peak to $v_p = \\sqrt{2k_B T/m}$.',
    mathematicalFormulation: {
      summary:
        'Characteristic speeds follow universal dimensionless ratios $v_p : \\langle v \\rangle : v_{\\text{rms}} = \\sqrt{2} : \\sqrt{8/\\pi} : \\sqrt{3}$.',
      equations: [
        {
          label: 'Maxwell-Boltzmann Speed PDF & Characteristic Speeds',
          latex:
            '\\begin{aligned} f(v) &= 4\\pi\\left(\\frac{m}{2\\pi k_B T}\\right)^{3/2} v^2 e^{-m v^2/(2k_B T)} \\\\ v_p &= \\sqrt{\\frac{2k_B T}{m}} < \\langle v \\rangle = \\sqrt{\\frac{8k_B T}{\\pi m}} < v_{\\text{rms}} = \\sqrt{\\frac{3k_B T}{m}} \\end{aligned}',
          context: 'Raising T or lowering molecular mass m broadens f(v) and shifts its right-skewed tail outward.',
        },
      ],
    },
    visualExplanation: {
      description:
        'A right-skewed speed distribution curve f(v) marks the exact locations of v_p, ⟨v⟩, and v_rms under varying temperature or mass.',
      diagram: {
        kind: 'sm-maxwell-boltzmann',
        caption: 'Maxwell–Boltzmann speed distribution f(v) showing v_p < ⟨v⟩ < v_rms.',
      },
    },
    workedExample: {
      title: 'Root-Mean-Square Speed of Nitrogen Molecules',
      problem:
        'Compute the ratio $v_{\\text{rms}} / v_p$ for any classical ideal gas described by the Maxwell–Boltzmann speed distribution.',
      given: ['v_p = \\sqrt{2k_B T/m}', 'v_{\\text{rms}} = \\sqrt{3k_B T/m}'],
      steps: [
        {
          explanation: 'Cancel the common thermal factor √(k_B T/m).',
          math: '\\frac{v_{\\text{rms}}}{v_p} = \\sqrt{\\frac{3}{2}} \\approx 1.2247',
        },
      ],
      answer: 'v_rms / v_p = √(3/2) ≈ 1.225 (independent of gas mass and temperature).',
    },
    simulationId: 'sm-equipartition-maxwell',
    checkYourUnderstanding: {
      prompt: 'Which inequality correctly orders the three characteristic speeds of a 3D Maxwell–Boltzmann gas?',
      options: [
        'v_p < ⟨v⟩ < v_rms',
        'v_rms < ⟨v⟩ < v_p',
        '⟨v⟩ < v_p < v_rms',
        'v_p = ⟨v⟩ = v_rms',
      ],
      correctIndex: 0,
      explanation: 'Because f(v) has a high-velocity right tail, √2 ≈ 1.414 < √(8/π) ≈ 1.596 < √3 ≈ 1.732.',
    },
    keywords: ['Maxwell-Boltzmann', 'speed distribution', 'rms speed', 'Gaussian velocity', '31.11'],
  },
  {
    id: 'sm-ergodic-hypothesis',
    chapterId: 'statistical-mechanics',
    order: 12,
    sectionNumber: '31.12',
    title: 'Ergodic hypothesis',
    shortDescription:
      'Relating long single-trajectory time averages along constant-energy dynamics to microcanonical phase-space averages.',
    conceptIntro:
      'Macroscopic measurements record a single system averaged over time $\\tau$, whereas statistical ensembles average simultaneously over all microstates on the energy shell. Boltzmann’s ergodic hypothesis posits that for generic chaotic trajectories, long time averages converge to ensemble averages because the trajectory visits every neighborhood of the energy shell in proportion to its Liouville measure.',
    physicalInterpretation:
      'On an integrable 2D torus with commensurate rational frequency ratio $\\omega_2/\\omega_1 = p/q$, an orbit closes early and fails ergodicity; with an irrational ratio it fills the torus densely.',
    mathematicalFormulation: {
      summary:
        'Ergodicity equates the infinite-time Birkhoff mean $\\overline{A}_T$ with the microcanonical expectation $\\langle A \\rangle_{\\text{mc}}$.',
      equations: [
        {
          label: 'Time-Average vs. Ensemble-Average Equivalence',
          latex:
            '\\begin{aligned} \\overline{A}_T &= \\lim_{T\\to\\infty} \\frac{1}{T}\\int_0^T A(\\mathbf{z}(t))\\,dt \\\\ \\overline{A}_T &= \\int A(\\mathbf{z})\\,\\rho_{\\text{mc}}(\\mathbf{z})\\,d\\Gamma = \\langle A \\rangle_{\\text{mc}} \\end{aligned}',
          context: 'Stronger mixing dynamics additionally wash out initial densities into equilibrium.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Side-by-side 2D phase tori contrast a closed periodic commensurate orbit against a space-filling irrational winding trajectory.',
      diagram: {
        kind: 'sm-ergodic-hypothesis',
        caption: 'Rational periodic loop (non-ergodic) vs. irrational dense winding (ergodic) on a phase torus.',
      },
    },
    workedExample: {
      title: 'Ergodic vs. Non-Ergodic Winding on a Torus',
      problem:
        'A particle glides across a 2D periodic square $[0, 2\\pi)^2$ with frequencies $\\omega_1 = 1$ and $\\omega_2 = \\sqrt{2}$. Does the trajectory sample the entire square uniformly as $t\\to\\infty$?',
      given: ['\\omega_2 / \\omega_1 = \\sqrt{2} \\notin \\mathbb{Q}'],
      steps: [
        {
          explanation: 'Check Kronecker–Weyl equidistribution: an irrational slope never closes back on itself.',
          math: '\\text{Since } \\omega_2/\\omega_1 = \\sqrt{2} \\text{ is irrational, } \\overline{A}_T \\to \\langle A \\rangle_{\\text{torus}}',
        },
      ],
      answer: 'Yes; the orbit densely and uniformly covers the torus, closing the ergodic gap.',
    },
    simulationId: 'sm-ergodic-entropy',
    checkYourUnderstanding: {
      prompt: 'When does a flow on an energy surface break ergodicity on that surface?',
      options: [
        'When additional conserved invariants or rational resonance lock the trajectory onto a lower-dimensional submanifold',
        'Whenever temperature exceeds 0 K',
        'Whenever particle mass m is doubled',
        'Whenever Hamilton’s equations satisfy Liouville’s theorem',
      ],
      correctIndex: 0,
      explanation: 'Extra invariants or commensurate rational frequencies prevent trajectories from exploring the entire energy shell.',
    },
    keywords: ['ergodic hypothesis', 'time average', 'torus winding', 'mixing', '31.12'],
  },
  {
    id: 'sm-boltzmann-entropy',
    chapterId: 'statistical-mechanics',
    order: 13,
    sectionNumber: '31.13',
    title: 'Boltzmann entropy',
    shortDescription:
      'Connecting microscopic counting S = k_B ln Ω and Gibbs phase entropy to thermodynamic irreversibility.',
    conceptIntro:
      'Inscribed on Boltzmann’s tombstone, $S = k_B \\ln \\Omega$ converts multiplicative combinations of independent subsystems ($\\Omega = \\Omega_1\\Omega_2$) into additive thermodynamic entropy ($S = S_1 + S_2$). While microscopic laws are strictly time-reversible, an isolated system started in a tiny-$\\Omega$ state overwhelmingly wanders into larger-$\\Omega$ macrostates, producing the Second Law arrow of time.',
    physicalInterpretation:
      'In the Ehrenfest urn model, random single-particle hops ignore time’s arrow microscopically yet drive macroscopic entropy $S(n_L)$ monotonically upward to its equilibrium ceiling.',
    mathematicalFormulation: {
      summary:
        'Boltzmann entropy counts macrostate multiplicity, whereas fine-grained Gibbs–Shannon entropy $S_G$ remains constant under Liouville flow.',
      equations: [
        {
          label: 'Boltzmann & Gibbs Entropies',
          latex:
            '\\begin{aligned} S &= k_B \\ln \\Omega(E, V, N) \\\\ S_G &= -k_B \\int \\rho \\ln(h^{3N}\\rho)\\,d\\Gamma \\end{aligned}',
          context: 'Coarse-grained Boltzmann entropy rises toward S_max during free expansion or mixing.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Coarse-grained entropy rises steeply from an initially polarized Ehrenfest chamber state toward the equilibrium plateau S_max = k_B ln C(N, N/2).',
      diagram: {
        kind: 'sm-boltzmann-entropy',
        caption: 'Monotonic macroscopic rise of S = k_B ln Ω toward equilibrium plateau despite time-reversible dynamics.',
      },
    },
    workedExample: {
      title: 'Entropy of Free Expansion into Double Volume',
      problem:
        'One mole of ideal gas expands freely into an evacuated chamber, doubling its volume from $V$ to $2V$ at fixed energy. Compute $\\Delta S$ using Boltzmann’s formula.',
      given: ['\\Omega \\propto V^N', 'N = N_A \\implies N_A k_B = R'],
      steps: [
        {
          explanation: 'Each of the N_A molecules gains twice the spatial volume, multiplying Ω by 2^{N_A}.',
          math: '\\Delta S = k_B \\ln\\left(\\frac{\\Omega_f}{\\Omega_i}\\right) = k_B \\ln(2^{N_A}) = N_A k_B \\ln 2 = R\\ln 2',
        },
      ],
      answer: 'ΔS = R ln 2 ≈ 5.76 J/(mol·K).',
    },
    simulationId: 'sm-ergodic-entropy',
    checkYourUnderstanding: {
      prompt: 'Why is Boltzmann’s entropy formula written with a logarithm (S = k_B ln Ω) rather than linearly in Ω?',
      options: [
        'Because independent subsystems multiply their multiplicities (Ω = Ω₁Ω₂) while entropy must add (S = S₁ + S₂)',
        'Because k_B is negative',
        'Because microstates cannot be counted',
        'Because temperature T is proportional to ln(E)',
      ],
      correctIndex: 0,
      explanation: 'Logarithms convert multiplicative state counting into extensive, additive thermodynamic entropy.',
    },
    keywords: ['Boltzmann entropy', 'Second Law', 'Ehrenfest urn', 'irreversibility', '31.13'],
  },
  {
    id: 'sm-stat-interp-mechanics',
    chapterId: 'statistical-mechanics',
    order: 14,
    sectionNumber: '31.14',
    title: 'Statistical interpretation of classical mechanics',
    shortDescription:
      'Reconciling time-reversible Hamiltonian dynamics with macroscopic irreversibility, Poincaré recurrence, and phase-space coarse-graining.',
    conceptIntro:
      'Classical Hamiltonians obey exact time-reversal symmetry $t\\mapsto -t$, $\\mathbf{p}\\mapsto -\\mathbf{p}$, and Poincaré proved that any bounded finite-energy system eventually returns arbitrarily close to its initial microstate. Yet macroscopic irreversibility holds overwhelmingly because recurrence times scale doubly exponentially with $N$ while coarse-grained filamentation fills the entire energy shell long before recurrence.',
    physicalInterpretation:
      'Dropping cream into coffee does not destroy phase-space volume—Liouville preserves the fine filament area—but stretching forces the cream into sub-micron tendrils indistinguishable from uniform mixing.',
    mathematicalFormulation: {
      summary:
        'Fine-grained Gibbs entropy stays invariant under Liouville transport, while coarse-grained observation captures thermodynamic entropy increase.',
      equations: [
        {
          label: 'Coarse-Grained Entropy vs. Poincaré Timescale',
          latex:
            '\\begin{aligned} \\frac{d S_{\\text{fine}}}{dt} &= 0, \\quad \\Delta S_{\\text{coarse}} \\ge 0 \\\\ \\tau_{\\text{rec}} &\\sim \\tau_0\\, e^{S/k_B} \\sim e^{O(N)} \\end{aligned}',
          context: 'For N = 10^23, Poincaré recurrence time dwarfs the age of the universe by unimaginably vast factors.',
        },
      ],
    },
    visualExplanation: {
      description:
        'An initially compact corner patch stretches via Liouville filamentation across grid cells, raising coarse-grained cell entropy while exact fine area stays unchanged.',
      diagram: {
        kind: 'sm-stat-interp-mechanics',
        caption: 'Coarse-grained mixing across grid cells vs. conserved fine Liouville area.',
      },
    },
    workedExample: {
      title: 'Why Poincaré Recurrence Never Violates Everyday Thermodynamics',
      problem:
        'Suppose a toy box with just $N = 100$ molecules visits distinct configurations at $10^{12}\\text{ s}^{-1}$. Estimate the typical timescale to spontaneously return to a half-empty corner macrostate ($2^{-100}$).',
      given: ['f_{\\text{step}} = 10^{12}\\text{ s}^{-1}', 'p_{\\text{corner}} = 2^{-100} \\approx 10^{-30}'],
      steps: [
        {
          explanation: 'Estimate mean waiting time τ_rec ≈ 1 / (f_step · p_corner).',
          math: '\\tau_{\\text{rec}} \\sim \\frac{2^{100}}{10^{12}\\text{ s}^{-1}} \\approx 1.27\\times 10^{18}\\text{ s} \\approx 4\\times 10^{10}\\text{ yr}',
        },
      ],
      answer: 'Even for N = 100 molecules, recurrence already exceeds the age of the universe (~13.8 billion years).',
    },
    simulationId: 'sm-ergodic-entropy',
    checkYourUnderstanding: {
      prompt: 'Under exact Hamiltonian time evolution, what happens to the fine-grained Gibbs entropy S_G = −k_B ∫ρ ln(h^(3N)ρ) dΓ versus the coarse-grained entropy S_coarse?',
      options: [
        'S_G stays strictly constant by Liouville’s theorem while S_coarse increases toward equilibrium',
        'S_G decreases to zero while S_coarse stays constant',
        'Both S_G and S_coarse oscillate sinusoidally with period 1 s',
        'Liouville’s theorem forces S_G to diverge to infinity',
      ],
      correctIndex: 0,
      explanation: 'Symplectic flow preserves point density along trajectories (keeping S_G constant) while spreading filaments across coarse phase cells (raising S_coarse).',
    },
    keywords: ['Poincare recurrence', 'time reversal', 'coarse graining', 'Loschmidt paradox', '31.14'],
  },
];
