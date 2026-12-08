import type { TopicItem } from '../../../../types/physics';

export const EM_INTRO_TOPICS: TopicItem[] = [
  {
    id: 'em-historical-development',
    chapterId: 'em-intro',
    order: 1,
    sectionNumber: '1.1',
    title: 'Historical development of electricity and magnetism',
    shortDescription:
      'Trace the evolution from amber static attraction and lodestone compasses through Coulomb, Ørsted, Faraday, Maxwell, and Einstein.',
    conceptIntro:
      'Ancient observers noticed rubbed amber (*elektron*) attracting light chaff and natural lodestone orienting north–south, treating electricity and magnetism as unrelated curiosities for over two millennia. Between 1785 and 1873, precision torsion balances, galvanic cells, Ørsted’s compass deflection by electric current, Faraday’s law of induction, and Maxwell’s displacement current unified both phenomena into a single dynamical field theory of light.',
    physicalInterpretation:
      'What once looked like disparate action-at-a-distance attractions turned out to be complementary aspects of one physical entity—the electromagnetic field—capable of carrying momentum, energy, and light waves at finite speed $c$ through empty space.',
    mathematicalFormulation: {
      summary:
        'Historically, separate electrostatic and magnetostatic inverse-square laws merged into dynamical Maxwell–Faraday couplings culminating in the vacuum wave speed $c$.',
      equations: [
        {
          label: 'Faraday–Maxwell Coupling (Dynamic Synthesis)',
          latex: '\\nabla\\times\\mathbf{E} = -\\frac{\\partial\\mathbf{B}}{\\partial t}, \\qquad \\nabla\\times\\mathbf{B} = \\mu_0\\mathbf{J} + \\mu_0\\varepsilon_0\\frac{\\partial\\mathbf{E}}{\\partial t}',
          context:
            'Changing magnetic flux creates circulating electric fields, while changing electric flux creates circulating magnetic fields.',
        },
        {
          label: 'Unification with Optics',
          latex: 'c = \\frac{1}{\\sqrt{\\varepsilon_0 \\mu_0}} \\approx 2.998 \\times 10^8\\text{ m/s}',
          context:
            'Measured purely from tabletop capacitor ($\varepsilon_0$) and current-balance ($\mu_0$) constants, matching Fizeau’s optical speed of light.',
        },
      ],
    },
    visualExplanation: {
      description:
        'A chronological unification arc connecting Coulomb’s torsion law ($1785$), Ørsted’s current-compass discovery ($1820$), Faraday’s induction ($1831$), Maxwell’s synthesis ($1865$), and Lorentz/Einstein covariance ($1905$).',
      diagram: {
        kind: 'em-intro-historical',
        caption:
          'Historical timeline uniting static electricity, steady magnetism, dynamic induction, and electromagnetic radiation into one relativistic field theory.',
      },
    },
    workedExample: {
      title: 'Maxwell’s Optical Speed Prediction from Static Constants',
      problem:
        'Estimate the electromagnetic wave speed predicted by Maxwell using $\\varepsilon_0 = 8.854\\times 10^{-12}\\text{ F/m}$ and $\\mu_0 = 4\\pi\\times 10^{-7}\\text{ H/m}$.',
      given: [
        '\\varepsilon_0 = 8.854\\times 10^{-12}\\text{ F/m}',
        '\\mu_0 = 1.2566\\times 10^{-6}\\text{ H/m}',
      ],
      steps: [
        {
          explanation: 'Compute the product $\\varepsilon_0\\mu_0$ from electrostatic and magnetostatic measurements.',
          math: '\\varepsilon_0\\mu_0 = (8.854\\times 10^{-12})(1.2566\\times 10^{-6}) = 1.1126\\times 10^{-17}\\text{ s}^2/\\text{m}^2',
        },
        {
          explanation: 'Invert and take the square root to evaluate wave propagation speed.',
          math: 'c = \\frac{1}{\\sqrt{1.1126\\times 10^{-17}}} \\approx 2.998\\times 10^8\\text{ m/s}',
        },
      ],
      answer: '$c \\approx 3.00 \\times 10^8\\text{ m/s}$, proving that visible light is a classical electromagnetic wave.',
    },
    simulationId: 'em-intro-units-constants',
    checkYourUnderstanding: {
      prompt: 'Which nineteenth-century discovery first proved experimentally that electric currents directly influence magnetism?',
      options: [
        'Ørsted observing a steady current deflecting a nearby magnetic compass needle ($1820$)',
        'Coulomb weighing charged pith balls on a torsion fiber ($1785$)',
        'Franklin flying a kite in a thunderstorm ($1752$)',
        'Millikan balancing charged oil droplets against gravity ($1909$)',
      ],
      correctIndex: 0,
      explanation:
        'Hans Christian Ørsted’s $1820$ compass experiment demonstrated that moving charges produce magnetic fields, initiating electromagnetism.',
    },
    keywords: ['history', 'coulomb', 'orsted', 'faraday', 'maxwell', 'unification'],
  },
  {
    id: 'em-scope-classical',
    chapterId: 'em-intro',
    order: 2,
    sectionNumber: '1.2',
    title: 'Scope of classical electromagnetism',
    shortDescription:
      'Identify the physical scales, regimes, and domain limits where classical Maxwell–Lorentz theory accurately governs reality.',
    conceptIntro:
      'Classical electromagnetism treats electric charge density $\\rho(\\mathbf{r},t)$, current density $\\mathbf{J}(\\mathbf{r},t)$, and the fields $\\mathbf{E}(\\mathbf{r},t)$ and $\\mathbf{B}(\\mathbf{r},t)$ as smooth continuous functions across spacetime, neglecting individual photon quanta ($\\hbar \\to 0$). It accurately governs everything from sub-micron microchips, antennas, motors, and lasers to astrophysical magnetospheres across more than twenty orders of magnitude in length.',
    physicalInterpretation:
      'When occupation numbers of photons are huge ($N_{\\gamma} \\gg 1$) and interaction energies stay well below electron pair-production scales ($2m_e c^2 \\approx 1.022\\text{ MeV}$), quantum electrodynamics (QED) averages smoothly onto classical Maxwell theory. Conversely, single-photon detection, atomic discrete spectra, and vacuum polarization require QED.',
    mathematicalFormulation: {
      summary:
        'Classical validity holds when characteristic wave actions vastly exceed Planck’s constant $\\hbar$ and field strengths lie below the Schwinger quantum limit.',
      equations: [
        {
          label: 'Photon Occupation Threshold',
          latex: 'n_\\gamma \\lambda^3 \\gg 1 \\implies \\text{classical continuous wave limit}',
          context:
            'High photon density per coherence volume ensures fractional quantum phase uncertainty scales as $1/\\sqrt{N_\\gamma} \\to 0$.',
        },
        {
          label: 'Schwinger Critical Electric Field',
          latex: 'E_{\\text{crit}} = \\frac{m_e^2 c^3}{e\\hbar} \\approx 1.32\\times 10^{18}\\text{ V/m}',
          context:
            'Everyday laboratory and astrophysical fields ($E \\ll E_{\\text{crit}}$) remain safely inside the linear classical vacuum regime.',
        },
      ],
    },
    visualExplanation: {
      description:
        'A logarithmic domain chart spanning atomic QED ($10^{-11}\\text{ m}$), electronics and optics ($10^{-7}$–$10^3\\text{ m}$), and magnetospheric plasmas ($10^7$–$10^{12}\\text{ m}$), showing the classical bridge.',
      diagram: {
        kind: 'em-intro-scope',
        caption:
          'Classical electromagnetism operates smoothly across circuits, antennas, optics, and planetary magnetospheres between atomic QED and Planck scales.',
      },
    },
    workedExample: {
      title: 'Classical Wave Regime of an RF Antenna',
      problem:
        'A $100\\text{ MHz}$ FM transmitter broadcasts $1.0\\text{ kW}$. Estimate how many photons leave the antenna every single oscillation period $T = 1/f$.',
      given: ['P = 1000\\text{ W}', 'f = 10^8\\text{ Hz}', 'h = 6.626\\times 10^{-34}\\text{ J}\\cdot\\text{s}'],
      steps: [
        {
          explanation: 'Compute energy per photon $E_\\gamma = hf$ and energy radiated in one cycle $E_{\\text{cycle}} = P/f$.',
          math: 'E_\\gamma = 6.626\\times 10^{-26}\\text{ J}, \\qquad E_{\\text{cycle}} = \\frac{1000}{10^8} = 10^{-5}\\text{ J}',
        },
        {
          explanation: 'Divide to obtain emitted photons per oscillation cycle.',
          math: 'N_\\gamma = \\frac{E_{\\text{cycle}}}{E_\\gamma} \\approx 1.51\\times 10^{20}\\text{ photons/cycle}',
        },
      ],
      answer: '$N_\\gamma \\approx 1.51\\times 10^{20}$ photons per cycle; quantum graininess is utterly negligible, validating classical Maxwell waves.',
    },
    simulationId: 'em-intro-units-constants',
    checkYourUnderstanding: {
      prompt: 'Why can classical Maxwell equations model radio antennas and power grids without invoking individual photons?',
      options: [
        'Each oscillation cycle contains an enormous number of photons ($N_\\gamma \\gg 1$), making discrete steps smooth',
        'Radio waves carry zero energy and momentum',
        'Electric charge is zero inside metallic antennas',
        'Classical Maxwell equations ignore the finite speed of light $c$',
      ],
      correctIndex: 0,
      explanation:
        'At macroscopic powers and radio/circuit frequencies, photon occupation numbers exceed $10^{15}$, so discrete quantization averages to continuous fields.',
    },
    keywords: ['scope', 'classical limit', 'quantum electrodynamics', 'schwinger field', 'photons'],
  },
  {
    id: 'em-electric-magnetic-phenomena',
    chapterId: 'em-intro',
    order: 3,
    sectionNumber: '1.3',
    title: 'Electric and magnetic phenomena',
    shortDescription:
      'Contrast static charge attraction/repulsion and potential energy with current-generated magnetic circulation and induction.',
    conceptIntro:
      'Electric phenomena arise from all electric charges—whether stationary or moving—producing radial electric fields $\\mathbf{E}$ that push charges along the field direction and begin/end on charges. Magnetic phenomena arise specifically from moving charges (electric currents $\\mathbf{J}$) or intrinsic quantum spins, producing closed-loop magnetic fields $\\mathbf{B}$ that exert velocity-dependent sideways forces.',
    physicalInterpretation:
      'Because isolated electric charges exist (monopoles $\\pm q$) while no isolated magnetic monopoles have been observed, electric field lines diverge out of $+q$ and sink into $-q$, whereas every magnetic field line forms an endless closed loop piercing coils, wires, and permanent dipoles.',
    mathematicalFormulation: {
      summary:
        'Static source geometry immediately separates divergence-sourced electric fields from curl-sourced, divergence-free magnetic fields.',
      equations: [
        {
          label: 'Field Sources (Gauss Laws)',
          latex: '\\nabla\\cdot\\mathbf{E} = \\frac{\\rho}{\\varepsilon_0}, \\qquad \\nabla\\cdot\\mathbf{B} = 0',
          context:
            'Electric charges act as field sources/sinks, while magnetic flux through every closed surface cancels identically to zero.',
        },
        {
          label: 'Static vs. Moving Force Signature',
          latex: '\\mathbf{F}_E = q\\mathbf{E}, \\qquad \\mathbf{F}_B = q(\\mathbf{v}\\times\\mathbf{B})',
          context:
            'An electric field accelerates a stationary charge ($\\mathbf{v} = 0$), whereas a pure magnetic field exerts zero force on a charge at rest.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Side-by-side field portraits: radial electric field lines emerging from a positive monopole $+q$ onto $-q$ versus concentric closed magnetic field loops encircling a current-carrying wire $I$.',
      diagram: {
        kind: 'em-intro-phenomena',
        caption:
          'Electric field lines terminate on charges (monopole sources), whereas magnetic field lines always form closed divergence-free loops around currents.',
      },
    },
    workedExample: {
      title: 'Distinguishing E and B Inside an Unknown Chamber',
      problem:
        'A charge $q = +2.0\\text{ }\\mu\\text{C}$ placed momentarily at rest inside a vacuum chamber experiences zero net force. Once launched at $v = 500\\text{ m/s}$ eastward, it accelerates upward at $0.10\\text{ m/s}^2$ (mass $m = 1.0\\text{ g}$). Identify $\\mathbf{E}$ and $B$.',
      given: ['q = 2.0\\times 10^{-6}\\text{ C}', 'v = 500\\text{ m/s East}', 'F_{\\text{rest}} = 0', 'a = 0.10\\text{ m/s}^2'],
      steps: [
        {
          explanation: 'Zero force at rest ($\\mathbf{v}=0$) immediately implies the local electric field vanishes.',
          math: '\\mathbf{F}_{\\text{rest}} = q\\mathbf{E} = \\mathbf{0} \\implies \\mathbf{E} = \\mathbf{0}',
        },
        {
          explanation: 'Equate the upward magnetic force magnitude $qvB$ (for $\\mathbf{v} \\perp \\mathbf{B}$) to $ma$.',
          math: 'B = \\frac{ma}{qv} = \\frac{(1.0\\times 10^{-3})(0.10)}{(2.0\\times 10^{-6})(500)} = 0.10\\text{ T}',
        },
      ],
      answer: '$\\mathbf{E} = \\mathbf{0}$ and $B = 0.10\\text{ T}$ pointing northward (since $\\text{East} \\times \\text{North} = \\text{Up}$ by the right-hand rule).',
    },
    simulationId: 'em-intro-coulomb-lorentz',
    checkYourUnderstanding: {
      prompt: 'A proton enters a region of space at rest ($\mathbf{v}=0$) and remains completely stationary. What can you conclude immediately?',
      options: [
        'The electric field $\\mathbf{E}$ must be zero at that point, though a magnetic field $\\mathbf{B}$ could still be present',
        'Both $\\mathbf{E}$ and $\\mathbf{B}$ must both be zero',
        'The magnetic field $\\mathbf{B}$ must be zero, though $\\mathbf{E}$ could be nonzero',
        'The proton must have zero charge',
      ],
      correctIndex: 0,
      explanation:
        'A magnetic field exerts force $q(\\mathbf{v}\\times\\mathbf{B}) = 0$ on a stationary charge, so zero force at rest guarantees $\\mathbf{E}=\\mathbf{0}$ while placing no bound on $\\mathbf{B}$.',
    },
    keywords: ['electric field', 'magnetic field', 'monopole', 'closed loops', 'phenomena'],
  },
  {
    id: 'em-electric-charge-properties',
    chapterId: 'em-intro',
    order: 4,
    sectionNumber: '1.4',
    title: 'Electric charge and its properties',
    shortDescription:
      'Examine electric charge as an intrinsic scalar property characterized by additivity, quantization, conservation, and Lorentz invariance.',
    conceptIntro:
      'Electric charge $q$ is a fundamental intrinsic property of elementary particles—on par with rest mass—that determines the strength of their coupling to electromagnetic fields. Unlike vectors such as velocity or force, charge is a signed scalar possessing four defining laws: algebraic additivity ($Q = \\sum q_i$), integer quantization ($q = ne$), strict global and local conservation, and complete invariance across all inertial reference frames.',
    physicalInterpretation:
      'Mass always adds positively and grows dynamically in relativistic momentum ($\\gamma m_0$), whereas charge exists in dual polarities that cancel macroscopically in neutral matter and keeps its exact numerical value $q$ regardless of particle speed $v \\to c$.',
    mathematicalFormulation: {
      summary:
        'Net charge on any closed system equals the algebraic sum of signed constituent charges and remains frame-invariant.',
      equations: [
        {
          label: 'Algebraic Additivity & Neutrality',
          latex: 'Q_{\\text{net}} = \\sum_{i} q_i = (N_p - N_e)\\,e',
          context:
            'Ordinary bulk atoms carry $N_p = N_e$, masking enormous internal positive and negative charge reservoirs.',
        },
        {
          label: 'Relativistic Invariance of Charge',
          latex: 'q_{\\text{moving}} = q_{\\text{rest}} \\qquad (\\text{independent of } \\beta = v/c)',
          context:
            'Experiments verify electron–proton neutrality to better than $10^{-21}$ even though inner electrons move at relativistic speeds inside heavy atoms.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Four property pillars around a central particle $q$: Scalar Additivity ($+2e - 3e = -e$), Quantization ($n \\in \\mathbb{Z}$), Conservation ($\\sum q_i = \\sum q_f$), and Boost Invariance ($q\' = q$).',
      diagram: {
        kind: 'em-intro-charge-properties',
        caption:
          'Electric charge obeys four foundational axioms: algebraic scalar additivity, discrete quantization, local conservation, and Lorentz frame invariance.',
      },
    },
    workedExample: {
      title: 'Total Positive Charge Hidden Inside Neutral Water',
      problem:
        'Calculate the total positive charge (and cancelling negative electron charge) inside $18.0\\text{ g}$ ($1.00\\text{ mol}$) of electrically neutral liquid water ($\\text{H}_2\\text{O}$).',
      given: [
        'N_A = 6.022\\times 10^{23}\\text{ mol}^{-1}',
        'Z_{\\text{H}_2\\text{O}} = 2(1) + 8 = 10\\text{ protons/molecule}',
        'e = 1.602\\times 10^{-19}\\text{ C}',
      ],
      steps: [
        {
          explanation: 'Multiply Avogadro’s number by 10 protons per water molecule.',
          math: 'N_p = 10 \\times 6.022\\times 10^{23} = 6.022\\times 10^{24}\\text{ protons}',
        },
        {
          explanation: 'Compute total positive charge $Q_+ = N_p e$.',
          math: 'Q_+ = (6.022\\times 10^{24})(1.602\\times 10^{-19}\\text{ C}) \\approx +9.65\\times 10^5\\text{ C}',
        },
      ],
      answer: '$Q_+ \\approx +9.65\\times 10^5\\text{ C}$ (nearly one million coulombs!) balanced exactly by $Q_- \\approx -9.65\\times 10^5\\text{ C}$, yielding $Q_{\\text{net}} = 0$.',
    },
    simulationId: 'em-intro-charge-conservation',
    checkYourUnderstanding: {
      prompt: 'When an electron is accelerated to $0.99c$ inside a linear accelerator ($\gamma \\approx 7.09$), what happens to its electric charge $-e$?',
      options: [
        'It stays exactly $-e$ because electric charge is a Lorentz invariant scalar',
        'It increases to $-7.09e$ alongside its relativistic energy',
        'It shrinks to $-e/7.09$ due to length contraction',
        'It turns positive above $0.707c$',
      ],
      correctIndex: 0,
      explanation:
        'Electric charge is strictly invariant under Lorentz boosts, unlike relativistic energy $\\gamma mc^2$ or time intervals.',
    },
    keywords: ['electric charge', 'additivity', 'invariance', 'scalar', 'properties'],
  },
  {
    id: 'em-positive-negative-charges',
    chapterId: 'em-intro',
    order: 5,
    sectionNumber: '1.5',
    title: 'Positive and negative charges',
    shortDescription:
      'Understand Franklin’s binary polarity convention, like-repel/unlike-attract interactions, triboelectric electron transfer, and polarization.',
    conceptIntro:
      'Benjamin Franklin established the two-sign algebraic convention in which rubbed glass acquires positive charge ($+$) and rubbed amber/plastic acquires negative charge ($-$). Today we know atomic nuclei hold positive protons ($+e$) tightly fixed inside crystal lattices while light outer electrons ($-e$) migrate across surfaces during friction (the triboelectric effect) or drift under fields.',
    physicalInterpretation:
      'Positive and negative are symmetric opposite signs of the same coupling rather than two completely disconnected fluids: a negatively charged plastic rod simply carries a tiny excess of electrons ($N_e > N_p$), whereas a positively charged glass rod carries an equal deficit ($N_p > N_e$). Even a neutral object can still be attracted to either polarity by induced polarization shifting nearby bound charges closer to the rod.',
    mathematicalFormulation: {
      summary:
        'Polarity dictates interaction sign: equal signs produce outward repulsion ($q_1 q_2 > 0$) while opposite signs produce mutual attraction ($q_1 q_2 < 0$).',
      equations: [
        {
          label: 'Polarity Interaction Sign Rule',
          latex: 'q_1 q_2 > 0 \\implies \\text{repulsive}, \\qquad q_1 q_2 < 0 \\implies \\text{attractive}',
          context:
            'Determines force sign directly from the scalar product of source and test charges.',
        },
        {
          label: 'Induced Neutral-Body Dipole Attraction',
          latex: '\\mathbf{F}_{\\text{dipole}} = (\\mathbf{p}\\cdot\\nabla)\\mathbf{E} \\neq \\mathbf{0}',
          context:
            'Because $\\mathbf{E}$ weakens with distance, the closer opposite induced charge feels a stronger pull than the farther like charge feels repulsion.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Like charges ($+ / +$) pushing outward, opposite charges ($+ / -$) pulling inward, and a $+q$ rod polarizing a neutral speck to create net attraction.',
      diagram: {
        kind: 'em-intro-positive-negative',
        caption:
          'Like polarities repel and unlike polarities attract; a charged rod also attracts neutral insulators by inducing an asymmetric electric dipole.',
      },
    },
    workedExample: {
      title: 'Deduction of Polarity Using an Electroscope',
      problem:
        'Sphere $A$ attracts sphere $B$ and repels sphere $C$. Sphere $C$ is known to carry $-4.0\\text{ nC}$ and neutral sphere $D$ is attracted to $A$. Classify the charge states of $A$ and $B$.',
      given: ['q_C = -4.0\\text{ nC}', 'A\\text{ repels } C', 'A\\text{ attracts } B', 'q_D = 0'],
      steps: [
        {
          explanation: 'Only two charged bodies of identical polarity repel each other.',
          math: 'A\\text{ repels } C \\;(-4.0\\text{ nC}) \\implies q_A < 0\\text{ (strictly negative)}',
        },
        {
          explanation: 'Attraction of $B$ by negative $A$ occurs either if $B$ is positive or if $B$ is neutral and polarized.',
          math: 'A\\text{ attracts } B \\implies q_B > 0\\text{ or } q_B = 0\\text{ (cannot be negative)}',
        },
      ],
      answer: '$A$ is strictly negative; $B$ is either positive or electrically neutral (repulsion is the only unambiguous single-test proof of charge!).',
    },
    simulationId: 'em-intro-charge-conservation',
    checkYourUnderstanding: {
      prompt: 'A positively charged glass rod attracts a hanging metallic pith ball. Which statement MUST be true?',
      options: [
        'The pith ball is either negatively charged or electrically neutral',
        'The pith ball is definitely negatively charged',
        'The pith ball is definitely positively charged',
        'The pith ball has no electrons',
      ],
      correctIndex: 0,
      explanation:
        'Both an oppositely charged ($-$) ball and a neutral ball (via electrostatic induction) are attracted toward a positive rod; only repulsion proves nonzero same-sign charge.',
    },
    keywords: ['positive charge', 'negative charge', 'attraction', 'repulsion', 'polarization'],
  },
  {
    id: 'em-conductors-insulators-semiconductors',
    chapterId: 'em-intro',
    order: 6,
    sectionNumber: '1.6',
    title: 'Conductors, insulators, and semiconductors',
    shortDescription:
      'Compare charge mobility and energy band gaps across metallic electron seas, covalent insulators, and thermally tunable semiconductors.',
    conceptIntro:
      'Materials differ by over twenty orders of magnitude in electrical conductivity $\\sigma$ depending on how tightly valence electrons are bound to atomic cores. Conductors (like copper and aluminum) possess overlapping conduction bands filled with mobile electrons ($n \\sim 10^{28}\\text{ m}^{-3}$); insulators (like quartz and glass) lock electrons behind wide band gaps ($E_g \\gtrsim 5\\text{ eV}$); and semiconductors (like silicon, $E_g \\approx 1.12\\text{ eV}$) sit cleanly in between, allowing heat, light, or trace impurity doping to modulate carrier density exponentially.',
    physicalInterpretation:
      'Applying an external electric field inside a conductor drives an immediate drift current until surface charges cancel the interior field ($\\mathbf{E}_{\\text{in}} = 0$ in static equilibrium). In an insulator, charges only stretch microscopically into bound molecular dipoles; in a semiconductor, raising temperature frees exponentially more electron–hole pairs, boosting $\\sigma$ unlike metals where phonon scattering lowers $\\sigma$.',
    mathematicalFormulation: {
      summary:
        'Macroscopic Ohm conductivity $\\sigma = n e \\mu$ unites mobile carrier concentration $n$ and carrier drift mobility $\\mu$.',
      equations: [
        {
          label: 'Drude Conductivity & Intrinsic Semiconductor Law',
          latex: '\\sigma = n q \\mu, \\qquad n_i(T) \\propto T^{3/2} e^{-E_g / (2k_B T)}',
          context:
            'Semiconductor carrier density $n_i$ grows exponentially with temperature $T$, whereas metallic $n$ stays constant while scattering slows $\\mu$.',
        },
        {
          label: 'Electrostatic Conductor Equilibrium',
          latex: '\\mathbf{E}_{\\text{interior}} = \\mathbf{0}, \\qquad \\rho_{\\text{interior}} = 0',
          context:
            'Any excess charge on an isolated conductor migrates exclusively to its outer boundary surface.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Energy-band comparison across Conductors (overlapping bands, free sea), Semiconductors (narrow $1.1\\text{ eV}$ gap thermally bridged), and Insulators (wide $\\sim 8\\text{ eV}$ gap, bound dipoles).',
      diagram: {
        kind: 'em-intro-conductors-insulators',
        caption:
          'Band-gap separation governs free charge mobility: overlapping bands in metals, thermally tunable gaps in semiconductors, and locked valence bands in insulators.',
      },
    },
    workedExample: {
      title: 'Thermal Carrier Jump in Intrinsic Silicon',
      problem:
        'Pure silicon ($E_g = 1.12\\text{ eV}$) has intrinsic carrier density $n_i = 1.5\\times 10^{16}\\text{ m}^{-3}$ at $300\\text{ K}$. Using $\\exp[-(E_g/2k_B)(1/T_2 - 1/T_1)]$, estimate how many times $n_i$ rises when heated to $400\\text{ K}$ ($k_B = 8.617\\times 10^{-5}\\text{ eV/K}$).',
      given: ['E_g = 1.12\\text{ eV}', 'T_1 = 300\\text{ K}', 'T_2 = 400\\text{ K}'],
      steps: [
        {
          explanation: 'Evaluate the exponential argument $\\Delta = \\frac{E_g}{2k_B}\\left(\\frac{1}{300} - \\frac{1}{400}\\right)$.',
          math: '\\frac{1.12}{2(8.617\\times 10^{-5})}\\left(3.333\\times 10^{-3} - 2.500\\times 10^{-3}\\right) = 6499 \\times 8.333\\times 10^{-4} \\approx 5.42',
        },
        {
          explanation: 'Exponentiate to find the thermal amplification factor (ignoring the mild $(T_2/T_1)^{3/2}$ prefactor).',
          math: '\\frac{n_i(400\\text{ K})}{n_i(300\\text{ K})} \\approx e^{5.42} \\approx 226',
        },
      ],
      answer: 'Heating silicon by just $100\\text{ K}$ boosts mobile charge carriers by over $220\\times$, explaining why semiconductor conductivity climbs sharply with temperature.',
    },
    simulationId: 'em-intro-charge-conservation',
    checkYourUnderstanding: {
      prompt: 'How does raising temperature from $300\\text{ K}$ to $400\\text{ K}$ typically change conductivity $\\sigma$ in copper versus pure silicon?',
      options: [
        'Copper conductivity drops (more lattice phonon collisions), while pure silicon conductivity jumps exponentially',
        'Both copper and silicon double their conductivity',
        'Silicon conductivity drops to zero while copper becomes superconducting',
        'Neither material changes conductivity with temperature',
      ],
      correctIndex: 0,
      explanation:
        'Metals already have fixed free electron density so thermal vibrations hinder drift; semiconductors release exponentially more electron–hole pairs across $E_g$.',
    },
    keywords: ['conductor', 'insulator', 'semiconductor', 'band gap', 'mobility'],
  },
  {
    id: 'em-quantization-charge',
    chapterId: 'em-intro',
    order: 7,
    sectionNumber: '1.7',
    title: 'Quantization of electric charge',
    shortDescription:
      'Analyze Millikan’s discrete elementary charge quantum $e = 1.602\\times 10^{-19}\\text{ C}$ and why free charges appear only in integer multiples.',
    conceptIntro:
      'Electric charge is not infinitely divisible fluid: every observable free particle, ion, or macroscopic charged body carries an exact integer multiple of the elementary quantum $e = 1.602176634\\times 10^{-19}\\text{ C}$ (exact in the $2019$ SI redefinition). Robert Millikan proved this granularity in $1909$ by measuring upward electrostatic forces on X-ray ionized oil droplets and finding every measured droplet charge to be an integer multiple of a single smallest unit.',
    physicalInterpretation:
      'Although quarks inside protons and neutrons carry fractional charges $\\pm\\frac{1}{3}e$ and $\\pm\\frac{2}{3}e$, strong color confinement locks quarks permanently inside integer-charge hadrons ($+e, 0, -e$). Because $e$ is tiny on everyday scales, transferring one microcoulomb ($10^{-6}\\text{ C}$) involves $6.24\\times 10^{12}$ electrons, making bulk electricity look continuous.',
    mathematicalFormulation: {
      summary:
        'Free observable charge is restricted to the discrete lattice $q = ne$ with integer $n \\in \\mathbb{Z}$.',
      equations: [
        {
          label: 'Millikan Quantization Condition',
          latex: 'q = n\\,e, \\qquad n = 0, \\pm 1, \\pm 2, \\dots, \\qquad e = 1.602176634\\times 10^{-19}\\text{ C}',
          context:
            'Every physical charge transfer adds or removes an integer count of protons/electrons.',
        },
        {
          label: 'Millikan Droplet Balance',
          latex: 'qE = mg \\implies n = \\frac{mg}{eE}',
          context:
            'Balancing gravitational weight against a vertical electric field directly reveals integer charge jumps $\\Delta q = \\Delta n\\,e$.',
        },
      ],
    },
    visualExplanation: {
      description:
        'A Millikan oil-drop chamber alongside the discrete integer charge ladder $q/e \\in \\{-2, -1, 0, +1, +2\\}$, showing continuous intermediate values forbidden.',
      diagram: {
        kind: 'em-intro-quantization',
        caption:
          'Discrete steps on the Millikan charge ladder: measured charges on free droplets cluster exclusively at integer multiples of the elementary quantum e.',
      },
    },
    workedExample: {
      title: 'Electron Count & Quantization Validity Check',
      problem:
        'A plastic comb acquires a static charge of $Q = -3.204\\times 10^{-17}\\text{ C}$ after brushing hair. Does this represent a physically valid discrete electron count, and how many excess electrons sit on the comb?',
      given: ['Q = -3.204\\times 10^{-17}\\text{ C}', 'e = 1.602\\times 10^{-19}\\text{ C}'],
      steps: [
        {
          explanation: 'Divide net charge by the fundamental signed electron charge $-e$.',
          math: 'n = \\frac{Q}{-e} = \\frac{-3.204\\times 10^{-17}\\text{ C}}{-1.602\\times 10^{-19}\\text{ C}} = 200',
        },
        {
          explanation: 'Check that $n$ is an exact integer.',
          math: 'n = 200 \\in \\mathbb{Z}^+ \\quad (\\text{valid quantized charge state})',
        },
      ],
      answer: 'Yes—it corresponds cleanly to 200 excess electrons transferred onto the comb.',
    },
    simulationId: 'em-intro-charge-conservation',
    checkYourUnderstanding: {
      prompt: 'Four oil droplets yield measured charges of $3.20\\times 10^{-19}\\text{ C}$, $4.80\\times 10^{-19}\\text{ C}$, $8.01\\times 10^{-19}\\text{ C}$, and $5.60\\times 10^{-19}\\text{ C}$. Which measurement is physically impossible as a free charge?',
      options: [
        '$5.60\\times 10^{-19}\\text{ C}$ ($= 3.5e$, half-integer multiple)',
        '$3.20\\times 10^{-19}\\text{ C}$ ($= 2e$)',
        '$4.80\\times 10^{-19}\\text{ C}$ ($= 3e$)',
        '$8.01\\times 10^{-19}\\text{ C}$ ($= 5e$)',
      ],
      correctIndex: 0,
      explanation:
        'Free isolated particles and droplets cannot possess $3.5e$; only integer multiples $ne$ occur freely in nature.',
    },
    keywords: ['quantization', 'millikan', 'elementary charge', 'discrete', 'electron'],
  },
  {
    id: 'em-conservation-charge',
    chapterId: 'em-intro',
    order: 8,
    sectionNumber: '1.8',
    title: 'Conservation of electric charge',
    shortDescription:
      'Formulate global charge conservation in isolated systems and local differential continuity $\\partial_t \\rho + \\nabla \\cdot \\mathbf{J} = 0$.',
    conceptIntro:
      'In every physical, chemical, or relativistic particle reaction ever observed, the net algebraic electric charge of an isolated system remains strictly constant. Even when high-energy gamma photons create matter from pure energy ($\\gamma \\to e^- + e^+$) or electrons annihilate with positrons ($e^- + e^+ \\to 2\\gamma$), opposite charges are always created or destroyed in exact cancelling pairs ($-e + (+e) = 0$).',
    physicalInterpretation:
      'Charge conservation is not merely a global bookkeeping rule—it holds locally at every single point in spacetime. Charge cannot vanish in one lab and instantaneously reappear on Mars; any drop in local charge density $\\rho$ inside a volume $V$ must be accounted for by electric current $\\mathbf{J}$ physically flowing outward across its boundary surface $\\partial V$.',
    mathematicalFormulation: {
      summary:
        'Local conservation is expressed identically by the integral flux balance and the differential continuity equation.',
      equations: [
        {
          label: 'Local Continuity Equation',
          latex: '\\frac{\\partial\\rho}{\\partial t} + \\nabla\\cdot\\mathbf{J} = 0',
          context:
            'Outward current divergence $\\nabla\\cdot\\mathbf{J} > 0$ immediately lowers local charge density $\\partial\\rho/\\partial t < 0$.',
        },
        {
          label: 'Global Isolated Transfer Balance',
          latex: '\\sum_k q_{k,\\text{initial}} = \\sum_k q_{k,\\text{final}}, \\qquad \\frac{dQ_V}{dt} = -\\oint_{\\partial V} \\mathbf{J}\\cdot d\\mathbf{A}',
          context:
            'Touching two identical isolated metal spheres redistributes charge symmetrically until $q_1\' = q_2\' = \\frac{1}{2}(q_1 + q_2)$.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Control volume $V$ with interior density $\\rho$ decreasing as outward current flux $\\mathbf{J}\\cdot d\\mathbf{A}$ crosses $\\partial V$, alongside contact equalization of two isolated spheres.',
      diagram: {
        kind: 'em-intro-conservation',
        caption:
          'Local continuity guarantees charge inside volume V changes solely via boundary current flux J, while isolated spheres share total charge q₁ + q₂ without loss.',
      },
    },
    workedExample: {
      title: 'Two-Sphere Contact Redistribution',
      problem:
        'Identical isolated conducting sphere $A$ ($q_A = +8.0\\text{ }\\mu\\text{C}$) touches identical sphere $B$ ($q_B = -2.0\\text{ }\\mu\\text{C}$) briefly and is separated. Then $B$ touches a third identical neutral sphere $C$ ($q_C = 0$). Find final charges on $A, B, C$.',
      given: ['q_A = +8.0\\text{ }\\mu\\text{C}', 'q_B = -2.0\\text{ }\\mu\\text{C}', 'q_C = 0'],
      steps: [
        {
          explanation: 'First contact ($A$ and $B$): total charge $+6.0\\text{ }\\mu\\text{C}$ splits equally.',
          math: 'q_A\' = q_B\' = \\frac{+8.0 + (-2.0)}{2} = +3.0\\text{ }\\mu\\text{C}',
        },
        {
          explanation: 'Second contact ($B$ and $C$): $+3.0\\text{ }\\mu\\text{C} + 0$ splits equally between $B$ and $C$.',
          math: 'q_B\'\' = q_C\'\' = \\frac{+3.0 + 0}{2} = +1.5\\text{ }\\mu\\text{C}',
        },
        {
          explanation: 'Verify total charge conservation across the three-sphere system.',
          math: 'q_A\' + q_B\'\' + q_C\'\' = 3.0 + 1.5 + 1.5 = +6.0\\text{ }\\mu\\text{C} = q_A + q_B + q_C',
        },
      ],
      answer: '$q_A = +3.0\\text{ }\\mu\\text{C}$, $q_B = +1.5\\text{ }\\mu\\text{C}$, $q_C = +1.5\\text{ }\\mu\\text{C}$ (net $+6.0\\text{ }\\mu\\text{C}$ strictly conserved).',
    },
    simulationId: 'em-intro-charge-conservation',
    checkYourUnderstanding: {
      prompt: 'In beta decay, a free neutron ($q = 0$) decays into a proton ($+e$), an electron ($-e$), and an antineutrino. What must the electric charge of the antineutrino be?',
      options: [
        'Exactly $0$ so total post-decay charge equals $+e - e + 0 = 0$',
        '$+e$ to match the proton',
        '$-e$ to balance nuclear binding energy',
        'Any fractional value because charge is not conserved in nuclear decay',
      ],
      correctIndex: 0,
      explanation:
        'Charge conservation holds strictly in all nuclear and particle decays: initial $0 = +e + (-e) + q_{\\bar{\\nu}} \\implies q_{\\bar{\\nu}} = 0$.',
    },
    keywords: ['conservation of charge', 'continuity equation', 'current density', 'pair production'],
  },
  {
    id: 'em-coulomb-interaction',
    chapterId: 'em-intro',
    order: 9,
    sectionNumber: '1.9',
    title: 'Coulomb interaction',
    shortDescription:
      'Apply Coulomb’s inverse-square law in vector form, linear superposition across discrete charges, and compare electric vs. gravitational scale.',
    conceptIntro:
      'Two point charges $q_1$ and $q_2$ stationary in vacuum interact via Coulomb’s law: a central inverse-square force directed strictly along their separation line $\\hat{\\mathbf{r}}_{12}$ whose magnitude is proportional to $|q_1 q_2|/r^2$. Because Maxwell’s equations are linear in vacuum, the total electrostatic force on a test charge due to many source charges equals the exact vector sum (superposition) of pairwise Coulomb interactions.',
    physicalInterpretation:
      'Electrostatic attraction/repulsion shares the exact $1/r^2$ geometric signature of Newtonian gravity (giving rise to Gauss’s law and closed Keplerian conic orbits), yet dwarfs gravity by roughly $10^{36}$–$10^{42}$ between elementary particles—explaining why chemistry and rigid matter are dominated by electric forces even though planets are held together by gravity once positive and negative charges balance out.',
    mathematicalFormulation: {
      summary:
        'Vector Coulomb force and linear $N$-charge superposition govern all electrostatics.',
      equations: [
        {
          label: 'Vector Coulomb Force',
          latex: '\\mathbf{F}_{1\\to 2} = \\frac{1}{4\\pi\\varepsilon_0}\\frac{q_1 q_2}{r_{12}^2}\\,\\hat{\\mathbf{r}}_{12}, \\qquad k_e = \\frac{1}{4\\pi\\varepsilon_0} \\approx 8.988\\times 10^9\\text{ N}\\cdot\\text{m}^2/\\text{C}^2',
          context:
            '$\\hat{\\mathbf{r}}_{12} = (\\mathbf{r}_2 - \\mathbf{r}_1)/|\\mathbf{r}_2 - \\mathbf{r}_1|$ points from source $1$ toward target $2$.',
        },
        {
          label: 'Principle of Linear Superposition',
          latex: '\\mathbf{F}_{\\text{net}}(q_0) = \\sum_{i=1}^{N} \\frac{k_e q_0 q_i}{|\\mathbf{r}_0 - \\mathbf{r}_i|^3}(\\mathbf{r}_0 - \\mathbf{r}_i)',
          context:
            'Each pair acts independently without interference from intervening charges.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Vector Coulomb force on target $q_0$ constructed from two source vectors $\\mathbf{F}_1$ and $\\mathbf{F}_2$ summing cleanly into $\\mathbf{F}_{\\text{net}} = \\mathbf{F}_1 + \\mathbf{F}_2$, alongside the inverse-square falloff curve.',
      diagram: {
        kind: 'em-intro-coulomb',
        caption:
          'Coulomb forces add as vectors by linear superposition while decaying as 1/r²—overwhelming gravity by 10³⁶ times at the proton scale.',
      },
    },
    workedExample: {
      title: 'Electrostatic vs. Gravitational Force Ratio for Two Protons',
      problem:
        'Compute the dimensionless ratio $F_e / F_g$ of Coulomb repulsion to gravitational attraction between two protons ($q = +e$, $m_p = 1.673\\times 10^{-27}\\text{ kg}$) separated by any distance $r$.',
      given: [
        'k_e = 8.988\\times 10^9\\text{ N}\\cdot\\text{m}^2/\\text{C}^2',
        'e = 1.602\\times 10^{-19}\\text{ C}',
        'G = 6.674\\times 10^{-11}\\text{ N}\\cdot\\text{m}^2/\\text{kg}^2',
        'm_p = 1.673\\times 10^{-27}\\text{ kg}',
      ],
      steps: [
        {
          explanation: 'Notice that $1/r^2$ cancels identically in the ratio $F_e / F_g$.',
          math: '\\frac{F_e}{F_g} = \\frac{k_e e^2 / r^2}{G m_p^2 / r^2} = \\frac{k_e e^2}{G m_p^2}',
        },
        {
          explanation: 'Substitute numerical values into numerator and denominator.',
          math: '\\frac{F_e}{F_g} = \\frac{(8.988\\times 10^9)(1.602\\times 10^{-19})^2}{(6.674\\times 10^{-11})(1.673\\times 10^{-27})^2} \\approx \\frac{2.307\\times 10^{-28}}{1.868\\times 10^{-64}} \\approx 1.235\\times 10^{36}',
        },
      ],
      answer: '$F_e / F_g \\approx 1.24 \\times 10^{36}$ at every separation distance $r$.',
    },
    simulationId: 'em-intro-coulomb-lorentz',
    checkYourUnderstanding: {
      prompt: 'If the distance $r$ between two point charges is tripled while one charge is doubled, how does the Coulomb force magnitude change?',
      options: [
        'It becomes $2/9$ of its original magnitude',
        'It becomes $2/3$ of its original magnitude',
        'It becomes $6$ times larger',
        'It stays unchanged',
      ],
      correctIndex: 0,
      explanation:
        'Since $F \\propto q_1 q_2 / r^2$, doubling $q_1$ multiplies $F$ by $2$ while tripling $r$ divides $F$ by $3^2 = 9$, giving $\\frac{2}{9}F$.',
    },
    keywords: ['coulomb law', 'inverse square', 'superposition', 'electrostatic force', 'gravity ratio'],
  },
  {
    id: 'em-electromagnetic-interactions',
    chapterId: 'em-intro',
    order: 10,
    sectionNumber: '1.10',
    title: 'Electromagnetic interactions',
    shortDescription:
      'Combine electric push and velocity-dependent magnetic deflection in the universal Lorentz force law $\\mathbf{F} = q(\\mathbf{E} + \\mathbf{v} \\times \\mathbf{B})$.',
    conceptIntro:
      'Together with Maxwell’s four field equations, the Lorentz force law forms the complete dynamical engine of classical electromagnetism. Whenever a particle of charge $q$ moves with velocity $\\mathbf{v}$ through combined electric and magnetic fields, it experiences an electric component $q\\mathbf{E}$ parallel (or antiparallel) to $\\mathbf{E}$ and a magnetic component $q(\\mathbf{v}\\times\\mathbf{B})$ strictly perpendicular to both velocity $\\mathbf{v}$ and field $\\mathbf{B}$.',
    physicalInterpretation:
      'Because $q(\\mathbf{v}\\times\\mathbf{B})\\cdot\\mathbf{v} = 0$ at every instant, a static magnetic field never performs mechanical work on a free charge—it curves paths into helices or circles at fixed speed—whereas the electric force does work $q\\mathbf{E}\\cdot d\\mathbf{r}$, boosting kinetic energy. Balancing $qE = qvB$ creates a velocity selector passing particles exclusively at $v = E/B$.',
    mathematicalFormulation: {
      summary:
        'The Lorentz equation couples particle kinematics to local fields and dictates instantaneous work rate.',
      equations: [
        {
          label: 'Lorentz Force Law',
          latex: '\\mathbf{F} = q\\bigl(\\mathbf{E} + \\mathbf{v}\\times\\mathbf{B}\\bigr)',
          context:
            'Reduces to Coulomb/electrostatic force when $\\mathbf{v}=0$ or $\\mathbf{B}=0$.',
        },
        {
          label: 'Instantaneous Mechanical Power & Velocity Selector',
          latex: 'P = \\mathbf{F}\\cdot\\mathbf{v} = q\\mathbf{E}\\cdot\\mathbf{v}, \\qquad v_{\\text{sel}} = \\frac{E}{B} \\;(\\text{crossed } \\mathbf{E}\\perp\\mathbf{B})',
          context:
            'Magnetic work rate vanishes identically; crossed fields cancel force strictly at $v = E/B$.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Charged particle moving along $+\\hat{x}$ inside crossed fields $\\mathbf{E} = E_y\\hat{y}$ and $\\mathbf{B} = B_z\\hat{z}$ showing opposing vertical forces $qE_y$ and $-qv_x B_z$.',
      diagram: {
        kind: 'em-intro-em-interactions',
        caption:
          'Inside crossed electric and magnetic fields, electric push qE_y competes with magnetic deflection −qv_x B_z, canceling cleanly at selector speed v = E/B.',
      },
    },
    workedExample: {
      title: 'Crossed-Field Velocity Selector Calibration',
      problem:
        'An ion beam enters crossed uniform fields $E_y = +1.2\\times 10^4\\text{ V/m}$ and $B_z = +0.080\\text{ T}$ along $+x$. Find the exact speed $v_x$ at which ions exit straight without vertical deflection.',
      given: ['E_y = 1.2\\times 10^4\\text{ V/m}', 'B_z = 0.080\\text{ T}', '\\mathbf{v} = v_x\\hat{i}'],
      steps: [
        {
          explanation: 'Evaluate the vertical $y$-component of $\\mathbf{F} = q(\\mathbf{E} + \\mathbf{v}\\times\\mathbf{B})$ since $\\hat{i}\\times\\hat{k} = -\\hat{j}$.',
          math: 'F_y = q(E_y - v_x B_z)',
        },
        {
          explanation: 'Set $F_y = 0$ for straight undeflected flight; notice $q$ cancels out.',
          math: 'v_x = \\frac{E_y}{B_z} = \\frac{1.2\\times 10^4}{0.080} = 1.5\\times 10^5\\text{ m/s}',
        },
      ],
      answer: '$v_x = 1.5 \\times 10^5\\text{ m/s}$, completely independent of ion charge $q$ or mass $m$.',
    },
    simulationId: 'em-intro-coulomb-lorentz',
    checkYourUnderstanding: {
      prompt: 'A proton enters a uniform magnetic field $\\mathbf{B}$ ($\mathbf{E}=\\mathbf{0}$) at $60^\\circ$ to the field lines. How does its kinetic energy change after completing three helical loops?',
      options: [
        'Its kinetic energy stays strictly constant because $q(\\mathbf{v}\\times\\mathbf{B})\\cdot\\mathbf{v} = 0$',
        'Its kinetic energy triples along the helix',
        'Its kinetic energy drops to zero as it spirals',
        'Its speed doubles every full revolution',
      ],
      correctIndex: 0,
      explanation:
        'Magnetic Lorentz force is always orthogonal to velocity $\\mathbf{v}$, performing zero work ($dK = \\mathbf{F}_B\\cdot d\\mathbf{r} = 0$).',
    },
    keywords: ['lorentz force', 'velocity selector', 'magnetic work', 'electromagnetic interaction'],
  },
  {
    id: 'em-fundamental-quantities',
    chapterId: 'em-intro',
    order: 11,
    sectionNumber: '1.11',
    title: 'Fundamental electromagnetic quantities',
    shortDescription:
      'Catalog the core field, source, flux, potential, and circuit state variables ($q, I, \\mathbf{E}, V, \\mathbf{B}, \\Phi_E, \\Phi_B, C, R, L$).',
    conceptIntro:
      'Classical electromagnetism organizes physical observables into source quantities (charge $q$, density $\\rho$, current $I$, current density $\\mathbf{J}$), field and flux quantities (electric field $\\mathbf{E}$, potential $V$, electric flux $\\Phi_E$, magnetic field $\\mathbf{B}$, magnetic flux $\\Phi_B$), and device/geometric response ratios (capacitance $C$, resistance $R$, inductance $L$).',
    physicalInterpretation:
      'Separating intrinsic field values ($\\mathbf{E}, \\mathbf{B}, V$) from test-charge probes ($\\mathbf{F}, U_e$) reveals how space itself holds stored energy and structure even before a circuit or test particle arrives; $C$, $R$, and $L$ package that field geometry into macroscopic circuit parameters.',
    mathematicalFormulation: {
      summary:
        'Each core electromagnetic variable connects field integrals cleanly to laboratory circuit measurements.',
      equations: [
        {
          label: 'Current, Electric Potential & Fluxes',
          latex: 'I = \\frac{dq}{dt}, \\qquad V = \\frac{U_e}{q}, \\qquad \\Phi_B = \\int_S \\mathbf{B}\\cdot d\\mathbf{A}',
          context:
            'Current measures charge flow rate; potential measures energy per unit charge; flux measures field lines threading a surface.',
        },
        {
          label: 'Circuit Storage & Dissipation Ratios',
          latex: 'C = \\frac{Q}{V}, \\qquad R = \\frac{V}{I}, \\qquad L = \\frac{\\Phi_B}{I}',
          context:
            'Capacitance stores electric energy, resistance dissipates thermal power, and inductance opposes rapid changes in magnetic flux.',
        },
      ],
    },
    visualExplanation: {
      description:
        'A structured three-column taxonomy linking Sources ($q, I, \\mathbf{J}$), Fields & Potentials ($\\mathbf{E}, \\mathbf{B}, V, \\Phi_B$), and Circuit Elements ($C, R, L$).',
      diagram: {
        kind: 'em-intro-quantities',
        caption:
          'Interlocking map of electromagnetic quantities: sources generate fields and potentials, whose surface integrals and energy storage yield C, R, and L.',
      },
    },
    workedExample: {
      title: 'Linking Magnetic Flux to Inductance and Induced EMF',
      problem:
        'A tightly wound $200$-turn solenoid carries $I = 2.5\\text{ A}$ and threads magnetic flux $\\Phi_{B,1} = 1.5\\times 10^{-4}\\text{ Wb}$ through each turn. Find its self-inductance $L$.',
      given: ['N = 200', 'I = 2.5\\text{ A}', '\\Phi_{B,1} = 1.5\\times 10^{-4}\\text{ Wb}'],
      steps: [
        {
          explanation: 'Compute total flux linkage $\\Lambda = N\\Phi_{B,1}$ across all 200 turns.',
          math: '\\Lambda = 200 \\times (1.5\\times 10^{-4}\\text{ Wb}) = 0.030\\text{ Wb}',
        },
        {
          explanation: 'Divide flux linkage by steady current $I$ to obtain inductance $L$.',
          math: 'L = \\frac{N\\Phi_{B,1}}{I} = \\frac{0.030}{2.5} = 0.012\\text{ H} = 12\\text{ mH}',
        },
      ],
      answer: '$L = 12\\text{ mH}$.',
    },
    simulationId: 'em-intro-units-constants',
    checkYourUnderstanding: {
      prompt: 'Which fundamental quantity directly measures electrostatic potential energy stored per unit test charge ($U_e / q$)?',
      options: [
        'Electric potential $V$ (measured in volts, $1\\text{ V} = 1\\text{ J/C}$)',
        'Electric field magnitude $|\\mathbf{E}|$ (measured in $\\text{N/C}$)',
        'Magnetic flux $\\Phi_B$ (measured in webers)',
        'Electrical resistance $R$ (measured in ohms)',
      ],
      correctIndex: 0,
      explanation:
        'Electric potential is scalar energy per unit charge ($V = U_e/q$), whereas electric field is vector force per unit charge ($\\mathbf{E} = \\mathbf{F}/q$).',
    },
    keywords: ['quantities', 'electric potential', 'flux', 'capacitance', 'inductance', 'resistance'],
  },
  {
    id: 'em-si-units-dimensions',
    chapterId: 'em-intro',
    order: 12,
    sectionNumber: '1.12',
    title: 'SI units and dimensions',
    shortDescription:
      'Reduce every derived unit (C, V, T, Ω, F, H) to the four mechanical-electrical SI base dimensions $[\\text{M}, \\text{L}, \\text{T}, \\text{I}]$.',
    conceptIntro:
      'To accommodate electrical phenomena without fractional mechanical powers, the International System (SI) adds electric current $I$ (the ampere, A) to mass ($\\text{kg}$), length ($\\text{m}$), and time ($\\text{s}$). Since $2019$, the ampere is defined cleanly by fixing the exact elementary charge $e = 1.602176634\\times 10^{-19}\\text{ C}$ and the second, from which $1\\text{ A} = 1\\text{ C/s}$ and every derived electromagnetic unit follows algebraically.',
    physicalInterpretation:
      'Dimensional analysis acts as an automatic error detector across physics: equating $[q] = \\text{I}\\cdot\\text{T}$ and $[\\text{Energy}] = \\text{M}\\text{L}^2\\text{T}^{-2}$ immediately exposes algebraic mistakes in derivations (for example proving $RC$ has dimensions of time $\\text{T}$, and $\\sqrt{\\mu_0 / \\varepsilon_0}$ has exact units of ohms $\\Omega$).',
    mathematicalFormulation: {
      summary:
        'Derived units express cleanly as integer exponents over base dimensions $[\\text{M}, \\text{L}, \\text{T}, \\text{I}]$ corresponding to $(\\text{kg}, \\text{m}, \\text{s}, \\text{A})$.',
      equations: [
        {
          label: 'Charge, Potential & Electric Field Dimensions',
          latex: '[q] = \\text{I}\\cdot\\text{T}, \\quad [V] = \\text{M}\\text{L}^2\\text{T}^{-3}\\text{I}^{-1}, \\quad [E] = \\text{M}\\text{L}\\text{T}^{-3}\\text{I}^{-1}',
          context:
            'Follows directly from $V = \\text{J}/\\text{C}$ and $E = \\text{V}/\\text{m}$.',
        },
        {
          label: 'Magnetic Field, Capacitance & Resistance',
          latex: '[B] = \\text{M}\\text{T}^{-2}\\text{I}^{-1}, \\quad [C] = \\text{M}^{-1}\\text{L}^{-2}\\text{T}^4\\text{I}^2, \\quad [R] = \\text{M}\\text{L}^2\\text{T}^{-3}\\text{I}^{-2}',
          context:
            'Multiplying $[R][C]$ cancels mass, length, and current identically, leaving $[RC] = \\text{T}$ (time constant).',
        },
      ],
    },
    visualExplanation: {
      description:
        'A base-dimension exponent matrix decoding Volt, Tesla, Farad, Ohm, and Henry into $(\\text{kg}, \\text{m}, \\text{s}, \\text{A})$ building blocks.',
      diagram: {
        kind: 'em-intro-si-units',
        caption:
          'SI dimensional decomposition: every electromagnetic unit reduces uniquely to integer powers of kilogram, meter, second, and ampere.',
      },
    },
    workedExample: {
      title: 'Proving [L/R] Equals Time via SI Base Dimensions',
      problem:
        'Verify dimensionally that the $LR$ circuit ratio $\\tau = L/R$ has pure units of seconds ($\\text{T}$), using $L = \\Phi_B / I$ and $R = V/I$.',
      given: ['[V] = \\text{M}\\text{L}^2\\text{T}^{-3}\\text{I}^{-1}', '[\\Phi_B] = [B][A] = \\text{M}\\text{L}^2\\text{T}^{-2}\\text{I}^{-1}'],
      steps: [
        {
          explanation: 'Express $[L]$ and $[R]$ in terms of base dimensions $\\text{M, L, T, I}$.',
          math: '[L] = \\frac{[\\Phi_B]}{\\text{I}} = \\text{M}\\text{L}^2\\text{T}^{-2}\\text{I}^{-2}, \\qquad [R] = \\frac{[V]}{\\text{I}} = \\text{M}\\text{L}^2\\text{T}^{-3}\\text{I}^{-2}',
        },
        {
          explanation: 'Divide $[L]$ by $[R]$ and cancel matching powers.',
          math: '\\left[\\frac{L}{R}\\right] = \\frac{\\text{M}\\text{L}^2\\text{T}^{-2}\\text{I}^{-2}}{\\text{M}\\text{L}^2\\text{T}^{-3}\\text{I}^{-2}} = \\text{T}^{(-2) - (-3)} = \\text{T}\\text{ (seconds)}',
        },
      ],
      answer: '$[L/R] = \\text{T}$ ($1\\text{ H}/\\Omega = 1\\text{ s}$), matching $[RC] = \\text{T}$.',
    },
    simulationId: 'em-intro-units-constants',
    checkYourUnderstanding: {
      prompt: 'Which combination of SI base units equals $1\\text{ tesla}$ ($\\text{T} = \\text{N}/(\\text{A}\\cdot\\text{m})$)?',
      options: [
        '$\\text{kg}\\cdot\\text{s}^{-2}\\cdot\\text{A}^{-1}$',
        '$\\text{kg}\\cdot\\text{m}\\cdot\\text{s}^{-2}\\cdot\\text{A}^{-1}$',
        '$\\text{kg}\\cdot\\text{m}^2\\cdot\\text{s}^{-3}\\cdot\\text{A}^{-1}$',
        '$\\text{A}\\cdot\\text{s}$',
      ],
      correctIndex: 0,
      explanation:
        'Substituting $1\\text{ N} = 1\\text{ kg}\\cdot\\text{m}\\cdot\\text{s}^{-2}$ into $\\text{N}/(\\text{A}\\cdot\\text{m})$ cancels meters $\\text{m}$, leaving $\\text{kg}\\cdot\\text{s}^{-2}\\cdot\\text{A}^{-1}$.',
    },
    keywords: ['SI units', 'ampere', 'tesla', 'dimensional analysis', 'base units'],
  },
  {
    id: 'em-constants',
    chapterId: 'em-intro',
    order: 13,
    sectionNumber: '1.13',
    title: 'Electromagnetic constants',
    shortDescription:
      'Relate vacuum permittivity $\\varepsilon_0$, vacuum permeability $\\mu_0$, Coulomb constant $k_e$, wave impedance $Z_0$, and $c$.',
    conceptIntro:
      'Three fundamental vacuum constants anchor electromagnetic coupling strengths and wave propagation in SI units: electric permittivity $\\varepsilon_0$, magnetic permeability $\\mu_0$, and the exact speed of light $c = 299{,}792{,}458\\text{ m/s}$. Together they determine Coulomb’s force scale $k_e = 1/(4\\pi\\varepsilon_0)$ and the characteristic impedance of free space $Z_0 = \\sqrt{\\mu_0 / \\varepsilon_0} \\approx 376.73\\text{ }\\Omega$.',
    physicalInterpretation:
      'Notice that $\\varepsilon_0$ and $\\mu_0$ are not independent arbitrary choices of nature: their product is locked strictly to $1/c^2$, reflecting the relativistic fact that electricity and magnetism are manifestations of one field, while their ratio $Z_0 = E/H$ sets the stiffness of empty space against transverse electromagnetic radiation.',
    mathematicalFormulation: {
      summary:
        'Vacuum constants obey exact algebraic identities uniting electrostatics, magnetostatics, wave speed, and free-space impedance.',
      equations: [
        {
          label: 'Permittivity, Permeability & Speed of Light',
          latex: '\\varepsilon_0 \\approx 8.854\\times 10^{-12}\\text{ F/m}, \\quad \\mu_0 \\approx 4\\pi\\times 10^{-7}\\text{ H/m}, \\quad \\varepsilon_0\\mu_0 = \\frac{1}{c^2}',
          context:
            'Fixes $k_e = \\frac{1}{4\\pi\\varepsilon_0} \\approx 8.988\\times 10^9\\text{ N}\\cdot\\text{m}^2/\\text{C}^2$ directly via $c^2$.',
        },
        {
          label: 'Characteristic Vacuum Impedance',
          latex: 'Z_0 = \\sqrt{\\frac{\\mu_0}{\\varepsilon_0}} = \\mu_0 c \\approx 376.73\\text{ }\\Omega',
          context:
            'Relates orthogonal electric and magnetic wave amplitudes $E = Z_0 H = c B$ in vacuum plane waves.',
        },
      ],
    },
    visualExplanation: {
      description:
        'A vacuum-constants triangle linking $\\varepsilon_0$, $\\mu_0$, $c = 1/\\sqrt{\\varepsilon_0\\mu_0}$, $k_e$, and $Z_0 = \\sqrt{\\mu_0/\\varepsilon_0} \\approx 377\\text{ }\\Omega$.',
      diagram: {
        kind: 'em-intro-constants',
        caption:
          'Interlocking identities among electromagnetic constants: product fixes c⁻², reciprocal fixes k_e, and ratio √(μ₀/ε₀) yields vacuum impedance Z₀ ≈ 377 Ω.',
      },
    },
    workedExample: {
      title: 'Finding Magnetic Amplitude from Vacuum Impedance Z₀',
      problem:
        'Sunlight strikes Earth with a peak electric field of $E_0 = 1.0\\text{ kV/m}$. Use $Z_0 = \\mu_0 c = 376.73\\text{ }\\Omega$ and $c = 2.998\\times 10^8\\text{ m/s}$ to find the accompanying magnetic field $B_0$ and wave intensity $I$.',
      given: ['E_0 = 1000\\text{ V/m}', 'Z_0 = 376.73\\text{ }\\Omega', 'c = 2.998\\times 10^8\\text{ m/s}'],
      steps: [
        {
          explanation: 'In a vacuum plane wave, $B_0 = E_0 / c$.',
          math: 'B_0 = \\frac{1000\\text{ V/m}}{2.998\\times 10^8\\text{ m/s}} \\approx 3.34\\times 10^{-6}\\text{ T} = 3.34\\text{ }\\mu\\text{T}',
        },
        {
          explanation: 'Compute average wave power per square meter via $I = \\frac{E_0^2}{2 Z_0}$.',
          math: 'I = \\frac{(1000)^2}{2(376.73)} \\approx 1327\\text{ W/m}^2',
        },
      ],
      answer: '$B_0 \\approx 3.34\\text{ }\\mu\\text{T}$ and $I \\approx 1.33\\text{ kW/m}^2$—closely matching solar irradiance above Earth’s atmosphere!',
    },
    simulationId: 'em-intro-units-constants',
    checkYourUnderstanding: {
      prompt: 'Which expression gives the characteristic impedance of free space $Z_0 \\approx 376.73\\text{ }\\Omega$?',
      options: [
        '$\\sqrt{\\mu_0 / \\varepsilon_0} = \\mu_0 c$',
        '$1 / \\sqrt{\\varepsilon_0 \\mu_0}$',
        '$4\\pi\\varepsilon_0 c^2$',
        '$\\varepsilon_0 / \\mu_0$',
      ],
      correctIndex: 0,
      explanation:
        '$\\sqrt{\\mu_0 / \\varepsilon_0}$ has SI units of ohms ($\\Omega$) and numerically equals $\\mu_0 c \\approx 376.73\\text{ }\\Omega$.',
    },
    keywords: ['epsilon_0', 'mu_0', 'vacuum impedance', 'speed of light', 'constants'],
  },
  {
    id: 'em-microscopic-macroscopic',
    chapterId: 'em-intro',
    order: 14,
    sectionNumber: '1.14',
    title: 'Microscopic and macroscopic descriptions',
    shortDescription:
      'Bridge violently fluctuating atomic fields to smooth macroscopic $\\mathbf{E}, \\mathbf{D}, \\mathbf{B}, \\mathbf{H}$ via spatial averaging and bound sources.',
    conceptIntro:
      'At the atomic scale ($\\sim 0.1\\text{ nm}$), matter is mostly empty space punctuated by fiercely spiking electric fields near nuclei and rapidly orbiting electron currents. Microscopic Maxwell theory tracks every single charge explicitly via total $\\rho_{\\text{micro}}$ and $\\mathbf{J}_{\\text{micro}}$. For bulk engineering and optics, macroscopic Maxwell theory averages those fields over mesoscopic spheres ($R \\sim 10\\text{ nm}$, spanning $\\sim 10^5$ atoms) and separates controllable free charges/currents from material bound polarization $\\mathbf{P}$ and magnetization $\\mathbf{M}$.',
    physicalInterpretation:
      'Spatial averaging filters out atomic lattice noise (whose relative fluctuation decays as $1/\\sqrt{N_{\\text{atoms}}}$) while preserving wavelength variation at macroscopic scales ($R \\ll \\lambda$). Inside dielectrics and magnets, stretched molecules behave smoothly as effective bound charge density $\\rho_b = -\\nabla\\cdot\\mathbf{P}$ and bound current density $\\mathbf{J}_b = \\nabla\\times\\mathbf{M}$.',
    mathematicalFormulation: {
      summary:
        'Coarse-grained macroscopic fields introduce auxiliary $\\mathbf{D}$ and $\\mathbf{H}$ driven exclusively by free sources.',
      equations: [
        {
          label: 'Bound Sources & Total Charge Split',
          latex: '\\rho_{\\text{total}} = \\rho_f + \\rho_b, \\quad \\rho_b = -\\nabla\\cdot\\mathbf{P}, \\quad \\mathbf{J}_b = \\nabla\\times\\mathbf{M} + \\frac{\\partial\\mathbf{P}}{\\partial t}',
          context:
            'Separates externally injected free carriers ($\\rho_f, \\mathbf{J}_f$) from atomic dipole responses.',
        },
        {
          label: 'Macroscopic Auxiliary Fields',
          latex: '\\mathbf{D} = \\varepsilon_0\\mathbf{E} + \\mathbf{P}, \\qquad \\mathbf{H} = \\frac{\\mathbf{B}}{\\mu_0} - \\mathbf{M}',
          context:
            'Satisfy $\\nabla\\cdot\\mathbf{D} = \\rho_f$ and $\\nabla\\times\\mathbf{H} = \\mathbf{J}_f + \\partial_t\\mathbf{D}$ in all linear or nonlinear media.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Left: spiking atomic potential spikes across individual lattice nuclei. Right: mesoscopic spatial average smoothing $\\langle \\mathbf{E} \\rangle$ over an averaging sphere containing bound dipoles $\\mathbf{P}$.',
      diagram: {
        kind: 'em-intro-micro-macro',
        caption:
          'Volume averaging smooths jagged sub-nanometer atomic fields into continuous macroscopic fields D = ε₀E + P and H = B/μ₀ − M.',
      },
    },
    workedExample: {
      title: 'Volume-Averaged Bound Charge in a Uniformly Polarized Slab',
      problem:
        'A dielectric slab has spatially varying polarization $P_x(x) = \\alpha x$ along $+x$ with $\\alpha = 4.0\\times 10^{-6}\\text{ C/m}^3$ for $0 \\le x \\le L$. Find the macroscopic bound volume charge density $\\rho_b$.',
      given: ['P_x(x) = 4.0\\times 10^{-6}\\,x\\text{ C/m}^2', 'P_y = P_z = 0'],
      steps: [
        {
          explanation: 'Apply the macroscopic bound volume charge identity $\\rho_b = -\\nabla\\cdot\\mathbf{P}$.',
          math: '\\rho_b = -\\frac{\\partial P_x}{\\partial x}',
        },
        {
          explanation: 'Differentiate $P_x(x) = \\alpha x$ with respect to $x$.',
          math: '\\rho_b = -\\alpha = -4.0\\times 10^{-6}\\text{ C/m}^3',
        },
      ],
      answer: '$\\rho_b = -4.0\\text{ }\\mu\\text{C/m}^3$ uniformly inside the slab, leaving an equal and opposite surface bound charge $\\sigma_b = +P_x(L)$ on the right face.',
    },
    simulationId: 'em-intro-units-constants',
    checkYourUnderstanding: {
      prompt: 'Why can macroscopic electromagnetism safely use smooth continuous fields $\\mathbf{E}$ and $\\mathbf{D}$ inside a glass lens?',
      options: [
        'Mesoscopic averaging across $\\sim 10^5$ atoms smooths atomic fluctuations while staying much smaller than visible wavelengths',
        'Atoms in glass have zero electric charge',
        'Glass contains free conduction electrons that erase all nuclei',
        'Bound dipole polarization $\\mathbf{P}$ is always identical to zero inside glass',
      ],
      correctIndex: 0,
      explanation:
        'A $10\\text{ nm}$ averaging cell averages over hundreds of thousands of atoms yet remains $50\\times$ smaller than optical light wavelengths ($\\sim 500\\text{ nm}$).',
    },
    keywords: ['microscopic', 'macroscopic', 'polarization', 'magnetization', 'bound charge'],
  },
  {
    id: 'em-classical-relativistic',
    chapterId: 'em-intro',
    order: 15,
    sectionNumber: '1.15',
    title: 'Classical and relativistic electromagnetism',
    shortDescription:
      'Discover how Lorentz boosts mix $\\mathbf{E}$ and $\\mathbf{B}$ across moving frames while preserving $E^2 - c^2 B^2$, $\\mathbf{E}\\cdot\\mathbf{B}$, and $q$.',
    conceptIntro:
      'Unlike Newtonian mechanics—which required Einstein’s 1905 modification—Maxwell’s classical equations were already relativistically exact! Under a Galilean boost they break, but under a Lorentz transformation at speed $v = \\beta c$, electric and magnetic fields transform linearly into one another: what one observer measures as a pure electrostatic field $\\mathbf{E}$ around a resting charge is measured by a moving observer as both a compressed electric field $\\mathbf{E}\'$ and an accompanying azimuthal magnetic field $\\mathbf{B}\'$.',
    physicalInterpretation:
      'Magnetism is literally a relativistic consequence of electric charge and Lorentz contraction: inside a current-carrying copper wire, conduction electrons move slowly relative to stationary positive ions, producing slightly different Lorentz-contracted line densities in the rest frame of a nearby moving charge—converting subtle electrostatic imbalances into the macroscopic magnetic force $q(\\mathbf{v}\\times\\mathbf{B})$!',
    mathematicalFormulation: {
      summary:
        'Perpendicular field components mix under Lorentz factor $\\gamma = 1/\\sqrt{1-\\beta^2}$, leaving two electromagnetic scalar invariants untouched.',
      equations: [
        {
          label: 'Lorentz Field Boost Along +x',
          latex: 'E\'_\\parallel = E_\\parallel, \\quad \\mathbf{E}\'_\\perp = \\gamma\\bigl(\\mathbf{E}_\\perp + \\mathbf{v}\\times\\mathbf{B}\\bigr), \\quad \\mathbf{B}\'_\\perp = \\gamma\\left(\\mathbf{B}_\\perp - \\frac{\\mathbf{v}\\times\\mathbf{E}}{c^2}\\right)',
          context:
            'Longitudinal components parallel to boost velocity $\\mathbf{v}$ remain unchanged, while transverse components mix.',
        },
        {
          label: 'Lorentz Electromagnetic Invariants',
          latex: 'I_1 = E^2 - c^2 B^2 = (E\')^2 - c^2 (B\')^2, \\qquad I_2 = \\mathbf{E}\\cdot\\mathbf{B} = \\mathbf{E}\'\\cdot\\mathbf{B}\'',
          context:
            'No inertial frame can turn a radiation wave ($E = cB$, $I_1 = 0$) into pure $\\mathbf{E}$ or pure $\\mathbf{B}$, nor eliminate $\\mathbf{E}$ if $E > cB$.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Left: isotropic radial $\\mathbf{E}$ around charge $q$ at rest. Right: moving frame ($\\beta = 0.8$) showing pancake-compressed transverse $\\mathbf{E}\'$ and circulating $\\mathbf{B}\'$ rings with constant $E^2 - c^2 B^2$.',
      diagram: {
        kind: 'em-intro-relativistic',
        caption:
          'Electric and magnetic fields are frame-dependent slices of one electromagnetic tensor F^{μν}: boosting along x pancakes transverse E′ and creates circulating B′.',
      },
    },
    workedExample: {
      title: 'Eliminating a Magnetic Field by Changing Reference Frame',
      problem:
        'In lab frame $S$, uniform fields are $E_y = 5.0\\text{ V/m}$ and $cB_z = 3.0\\text{ V/m}$ (with $E_x = 0$). Find the boost speed $\\beta = v/c$ along $+x$ that makes $B\'_z = 0$ completely in moving frame $S\'$, and verify $E^2 - c^2 B^2$ invariance.',
      given: ['E_y = 5.0\\text{ V/m}', 'cB_z = 3.0\\text{ V/m}', 'B\'_z = 0'],
      steps: [
        {
          explanation: 'Use the transverse magnetic boost formula $cB\'_z = \\gamma(cB_z - \\beta E_y)$ and set $B\'_z = 0$.',
          math: '\\beta = \\frac{cB_z}{E_y} = \\frac{3.0}{5.0} = 0.60 \\implies \\gamma = \\frac{1}{\\sqrt{1 - 0.60^2}} = 1.25',
        },
        {
          explanation: 'Evaluate $E\'_y = \\gamma(E_y - \\beta cB_z)$ in $S\'$.',
          math: 'E\'_y = 1.25\\bigl(5.0 - 0.60(3.0)\\bigr) = 1.25(3.2) = 4.0\\text{ V/m}',
        },
        {
          explanation: 'Check the first Lorentz invariant $I_1 = E^2 - c^2 B^2$ in both frames.',
          math: 'I_{1,S} = 5.0^2 - 3.0^2 = 16.0\\text{ (V/m)}^2 = 4.0^2 - 0^2 = I_{1,S\'}',
        },
      ],
      answer: 'Boosting at $\\beta = 0.60c$ eliminates $\\mathbf{B}\'$ entirely, leaving purely electric field $E\'_y = 4.0\\text{ V/m}$ with $E^2 - c^2 B^2 = 16$ strictly invariant!',
    },
    simulationId: 'em-intro-relativistic-fields',
    checkYourUnderstanding: {
      prompt: 'For a plane electromagnetic light wave in vacuum ($E = cB$ and $\\mathbf{E}\\perp\\mathbf{B}$), what are the two Lorentz invariants $E^2 - c^2 B^2$ and $\\mathbf{E}\\cdot\\mathbf{B}$ in any other inertial frame?',
      options: [
        'Both invariants stay strictly zero ($I_1 = 0$, $I_2 = 0$), so $E\' = cB\'$ holds for every observer',
        '$I_1$ turns positive so $E\' > cB\'$ at high speeds',
        '$I_2$ becomes nonzero when boosting perpendicular to $\\mathbf{E}$',
        'A light wave can be brought to pure electrostatics ($B\'=0$) at $\\beta = 0.99$',
      ],
      correctIndex: 0,
      explanation:
        'Since $E^2 - c^2 B^2 = 0$ and $\\mathbf{E}\\cdot\\mathbf{B} = 0$ are Lorentz scalars, every inertial observer measures $E\' = cB\'$ and perpendicular fields.',
    },
    keywords: ['relativity', 'lorentz boost', 'field invariants', 'tensor', 'electromagnetism'],
  },
];
