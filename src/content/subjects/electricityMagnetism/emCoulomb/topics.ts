import type { TopicItem } from '../../../../types/physics';

export const EM_COULOMB_TOPICS: TopicItem[] = [
  {
    id: 'em-coulomb-electric-charge',
    chapterId: 'em-coulomb',
    order: 1,
    sectionNumber: '3.1',
    title: 'Electric charge',
    shortDescription:
      'Discover electric charge as the intrinsic scalar property responsible for electrostatic attraction, repulsion, and electromagnetic coupling.',
    conceptIntro:
      'Electric charge $q$ is a fundamental intrinsic property of elementary particles—on par with inertial mass $m$—that dictates how strongly matter couples to electric and magnetic fields. Unlike mass, which is always positive and purely attractive under Newtonian gravity, electric charge appears in two opposite algebraic polarities (positive protons $+e$ and negative electrons $-e$), allowing macroscopic neutral atoms to cancel internal forces until excess carriers are separated.',
    physicalInterpretation:
      'When two glass rods rubbed with silk repel each other while attracting a rubbed ebonite rod, they demonstrate two distinct charge states rather than mechanical adhesion. The neutral atom houses a dense positively charged nucleus surrounded by a light negative electron cloud; electrical phenomena occur whenever those balanced populations separate across materials or migrate through conductors.',
    mathematicalFormulation: {
      summary: 'Net signed charge $Q$ on any body counts the imbalance between proton number $N_p$ and electron number $N_e$:',
      equations: [
        {
          label: 'Net Atomic Charge Balance',
          latex: 'Q = (N_p - N_e)\\,e, \\quad e = 1.602\\times 10^{-19}\\text{ C}',
          context: 'Balanced atoms ($N_p = N_e$) yield zero net charge even though internal charges are enormous.',
        },
        {
          label: 'SI Coulomb Definition',
          latex: '1\\text{ C} \\approx 6.2415\\times 10^{18}\\,e',
          context: 'Everyday static charges typically lie in the nanocoulomb ($10^{-9}\\text{ C}$) to microcoulomb ($10^{-6}\\text{ C}$) range.',
        },
      ],
    },
    visualExplanation: {
      description:
        'A neutral atom balances $+Ze$ nuclear charge against $-Ze$ orbital electrons, while removing one electron leaves a positive ion ($+e$) and adding one yields a negative ion ($-e$).',
      diagram: {
        kind: 'em-coulomb-electric-charge',
        caption: 'Neutral balance (Np = Ne) compared with electron-deficit (+q) and electron-excess (−q) charged ions.',
      },
    },
    workedExample: {
      title: 'Electron population inside a tiny copper coin',
      problem: 'A copper sample contains $N_{\\text{Cu}} = 2.0\\times 10^{22}$ neutral copper atoms ($Z = 29$). Calculate the magnitude of negative electron charge alone, and explain why the coin feels electrically neutral.',
      given: ['$N_{\\text{Cu}} = 2.0\\times 10^{22}$', '$Z = 29$', '$e = 1.602\\times 10^{-19}\\text{ C}$'],
      steps: [
        {
          explanation: 'Multiply total atoms by $Z = 29$ electrons per atom to find electron count $N_e$:',
          math: 'N_e = 29\\,(2.0\\times 10^{22}) = 5.8\\times 10^{23}',
        },
        {
          explanation: 'Multiply $N_e$ by $-e$ to evaluate total negative charge:',
          math: 'Q_- = -N_e e = -(5.8\\times 10^{23})(1.602\\times 10^{-19}\\text{ C}) \\approx -9.29\\times 10^{4}\\text{ C}',
        },
      ],
      answer: 'The coin contains $-9.29\\times 10^4\\text{ C}$ of electrons balanced by $+9.29\\times 10^4\\text{ C}$ of protons, giving zero net charge $Q_{\\text{net}} = 0$.',
    },
    simulationId: 'em-coulomb-charge-charging',
    checkYourUnderstanding: {
      prompt: 'When an originally neutral aluminum sphere acquires a net charge of $+3.2\\text{ }\\mu\\text{C}$, what physically occurred?',
      options: [
        'Approximately $2.0\\times 10^{13}$ electrons were removed from the sphere',
        'Protons migrated out of a neighboring rod into the aluminum lattice',
        'Mass increased because positive charge weighs more than neutral matter',
        'New charge was created from mechanical vacuum energy',
      ],
      correctIndex: 0,
      explanation: 'Solid conductors transfer mobile valence electrons rather than tightly bound atomic nuclei; removing $2.0\\times 10^{13}$ electrons leaves net $+3.2\\text{ }\\mu\\text{C}$.',
    },
    keywords: ['electric charge', 'polarity', 'proton', 'electron', 'ion', '3.1'],
  },
  {
    id: 'em-coulomb-charge-properties',
    chapterId: 'em-coulomb',
    order: 2,
    sectionNumber: '3.2',
    title: 'Properties of electric charge',
    shortDescription:
      'Master the four structural laws governing electric charge: algebraic additivity, relativistic invariance, quantization, and strict global conservation.',
    conceptIntro:
      'Beyond existing in positive and negative forms, electric charge obeys four universal structural properties: (1) additivity—total charge on a system equals the ordinary scalar algebraic sum of constituent charges; (2) relativistic invariance—unlike relativistic mass-energy or length, measured charge $q$ is identical across all inertial frames ($q\' = q$); (3) quantization in multiples of $e$; and (4) conservation in closed systems.',
    physicalInterpretation:
      'Because charge is a Lorentz scalar invariant, fast-moving electrons in a metallic wire still exactly cancel stationary positive copper ions in the lab frame: a wire carrying steady current remains macroscopically neutral (though relativistic length contraction explains magnetic interaction!). Meanwhile, scalar additivity means $+5\\text{ }\\mu\\text{C}$ and $-5\\text{ }\\mu\\text{C}$ placed together exert zero monopole force far away.',
    mathematicalFormulation: {
      summary: 'Summary of scalar additivity and frame invariance across observers moving at velocity $\\mathbf{v}$:',
      equations: [
        {
          label: 'Algebraic Additivity',
          latex: 'Q_{\\text{sys}} = \\sum_{i=1}^{N} q_i = q_1 + q_2 + \\dots + q_N',
          context: 'Unlike 3D vectors, charges combine by signed scalar arithmetic.',
        },
        {
          label: 'Lorentz Frame Invariance',
          latex: 'q_{\\text{moving}}(\\mathbf{v}) = q_{\\text{rest}}',
          context: 'Observed particle charge never scales by Lorentz factor $\\gamma$.',
        },
      ],
    },
    visualExplanation: {
      description:
        'A dashed closed boundary containing $+5q$, $-2q$, and $+1q$ presents an algebraic sum $+4q$, while an identical charge moving at $0.8c$ retains invariant charge $q\' = q$.',
      diagram: {
        kind: 'em-coulomb-charge-properties',
        caption: "Scalar algebraic summation inside a system boundary alongside Lorentz invariance q' = q across moving frames.",
      },
    },
    workedExample: {
      title: 'Net charge and frame invariance of an ion beam',
      problem: 'An ion trap encloses $q_1 = +6.4\\text{ nC}$, $q_2 = -2.1\\text{ nC}$, and $q_3 = -1.3\\text{ nC}$, all accelerated past a detector at $v = 0.6c$. Find the net charge measured in the detector frame.',
      given: ['$q_1 = +6.4\\text{ nC}$', '$q_2 = -2.1\\text{ nC}$', '$q_3 = -1.3\\text{ nC}$', '$v = 0.6c$'],
      steps: [
        {
          explanation: 'Apply scalar additivity for the three trapped components:',
          math: 'Q_{\\text{rest}} = (+6.4 - 2.1 - 1.3)\\text{ nC} = +3.0\\text{ nC}',
        },
        {
          explanation: 'Invoke Lorentz invariance of electric charge ($q\' = q$ independent of $\\gamma = 1.25$):',
          math: 'Q_{\\text{lab}} = Q_{\\text{rest}} = +3.0\\text{ nC}',
        },
      ],
      answer: 'The detector measures $+3.0\\text{ nC}$ regardless of beam speed.',
    },
    simulationId: 'em-coulomb-charge-charging',
    checkYourUnderstanding: {
      prompt: 'If a proton is accelerated to $\\gamma = 100$ inside a synchrotron, how does its electric charge compare to a proton at rest?',
      options: [
        'It remains strictly $+e$ because electric charge is a Lorentz invariant scalar',
        'It increases to $+100e$ alongside relativistic energy $\\gamma m_0 c^2$',
        'It decreases to $+e/100$ due to length contraction',
        'It oscillates between $+e$ and $-e$ every cyclotron orbit',
      ],
      correctIndex: 0,
      explanation: 'Charge $q$ does not depend on velocity; experiments confirm proton–electron neutrality to parts in $10^{21}$ despite high electron thermal/orbital speeds.',
    },
    keywords: ['additivity', 'invariance', 'Lorentz invariant', 'properties of charge', '3.2'],
  },
  {
    id: 'em-coulomb-quantization',
    chapterId: 'em-coulomb',
    order: 3,
    sectionNumber: '3.3',
    title: 'Quantization of charge',
    shortDescription:
      'Analyze discrete charge packets $q = n e$, Millikan’s oil-drop evidence, and the crossover from granular steps to continuous density.',
    conceptIntro:
      'Nature does not permit free observable charge in arbitrary continuous amounts. Every isolated free particle or macroscopic charged body carries an exact integer multiple $q = \\pm n e$ of the fundamental quantum $e = 1.602176634\\times 10^{-19}\\text{ C}$. Although quarks inside hadrons carry fractional charges $\\pm\\tfrac{1}{3}e$ and $\\pm\\tfrac{2}{3}e$, color confinement prevents isolated fractional charges from appearing freely.',
    physicalInterpretation:
      'Robert Millikan’s oil-drop experiment suspended tiny charged droplets in balanced electric and gravitational fields and discovered that every measured droplet charge was an integer multiple of $e$. On macroscopic objects carrying microcoulombs ($n \\sim 10^{13}$), adding or removing one electron changes $q$ by only $10^{-13}$ relative fraction, creating the illusion of smooth fluid continuity.',
    mathematicalFormulation: {
      summary: 'Quantization enforces discrete charge steps $\\Delta q = e$ and tiny accompanying electron mass shifts:',
      equations: [
        {
          label: 'Discrete Charge Spectrum',
          latex: 'q = n e, \\quad n \\in \\mathbb{Z}, \\quad e = 1.602176634\\times 10^{-19}\\text{ C}',
          context: 'Observed free charges always sit on integer rungs of $e$.',
        },
        {
          label: 'Granularity & Mass Transfer',
          latex: '\\frac{\\Delta q}{|q|} = \\frac{1}{|n|}, \\quad \\Delta m = -n\\,m_e',
          context: 'Positive charging ($n > 0$) removes electrons and lowers total mass by $n m_e$.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Stepped energy-like ladder rungs show allowed charges $q = 0, \\pm 1e, \\pm 2e, \\pm 3e$ while forbidden fractional gaps lie between rungs.',
      diagram: {
        kind: 'em-coulomb-quantization',
        caption: 'Discrete quantization staircase q = n·e: free charges occupy only exact integer steps.',
      },
    },
    workedExample: {
      title: 'Checking if a proposed charge value is physically permitted',
      problem: 'Determine whether an isolated oil drop can carry $q = +4.0\\times 10^{-18}\\text{ C}$, and find the closest permitted integer state.',
      given: ['$q_{\\text{test}} = +4.0\\times 10^{-18}\\text{ C}$', '$e = 1.602\\times 10^{-19}\\text{ C}$'],
      steps: [
        {
          explanation: 'Divide the test charge by $e$ to extract the effective quantum number $n$:',
          math: 'n = \\frac{4.0\\times 10^{-18}}{1.602\\times 10^{-19}} \\approx 24.97',
        },
        {
          explanation: 'Since $n = 24.97$ is close to integer $25$, evaluate exact allowed charge $25e$:',
          math: 'q_{25} = 25\\,(1.602\\times 10^{-19}\\text{ C}) = 4.005\\times 10^{-18}\\text{ C}',
        },
      ],
      answer: 'Exactly $4.000\\times 10^{-18}\\text{ C}$ is forbidden ($n$ non-integer); the true integer step with $25$ missing electrons is $4.005\\times 10^{-18}\\text{ C}$.',
    },
    simulationId: 'em-coulomb-charge-charging',
    checkYourUnderstanding: {
      prompt: 'Why is charge quantization practically invisible when charging a $10\\text{ nC}$ capacitor plate?',
      options: [
        'One electron changes $10\\text{ nC}$ by roughly $1.6\\times 10^{-11}$, making discrete steps imperceptibly fine',
        'Quantization breaks down once charge exceeds $1\\text{ pC}$',
        'Electrons smear continuously into fractional charges inside metals',
        'Capacitors only store magnetic flux rather than discrete electrons',
      ],
      correctIndex: 0,
      explanation: 'At $10\\text{ nC}$, $n \\approx 6.24\\times 10^{10}$ electrons, so $\\Delta q/q = 1/n \\sim 1.6\\times 10^{-11}$, effectively indistinguishable from a continuum.',
    },
    keywords: ['quantization', 'Millikan', 'elementary charge', 'discrete', '3.3'],
  },
  {
    id: 'em-coulomb-conservation',
    chapterId: 'em-coulomb',
    order: 4,
    sectionNumber: '3.4',
    title: 'Conservation of charge',
    shortDescription:
      'Trace global and local continuity of net electric charge across contact sharing, pair creation, and particle annihilation.',
    conceptIntro:
      'In any electrically isolated system, the algebraic sum of all electric charges remains strictly invariant through every mechanical, chemical, nuclear, or relativistic interaction. Even when high-energy gamma photons create matter–antimatter pairs ($\\gamma \\to e^- + e^+$) or neutrons beta-decay ($n \\to p^+ + e^- + \\bar{\\nu}_e$), opposite charges always appear or disappear in exact neutralizing pairs so $\\Delta Q_{\\text{net}} = 0$.',
    physicalInterpretation:
      'Charge conservation is even stronger than global bookkeeping: it holds locally via the continuity equation $\\partial\\rho/\\partial t + \\nabla\\cdot\\mathbf{J} = 0$. Charge cannot teleport from one sphere to an unconnected room; any drop of charge inside a closed surface must pass smoothly outward as current flux through its boundary.',
    mathematicalFormulation: {
      summary: 'Closed-system total charge stays fixed while local charge density evolves strictly through boundary current flux:',
      equations: [
        {
          label: 'Global Conservation Law',
          latex: '\\sum_i q_{i,\\text{initial}} = \\sum_j q_{j,\\text{final}} = Q_{\\text{const}}',
          context: 'Individual carriers may be created or transferred, but net charge never alters.',
        },
        {
          label: 'Local Continuity Equation',
          latex: '\\frac{\\partial\\rho}{\\partial t} + \\nabla\\cdot\\mathbf{J} = 0',
          context: 'Outward current $\\mathbf{J}$ across a closed surface equals the rate of interior charge decrease.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Gamma pair creation splits a neutral photon into $(-e) + (+e) = 0$, while two touched metal spheres redistribute $+12\\text{ }\\mu\\text{C}$ and $-4\\text{ }\\mu\\text{C}$ to $+4\\text{ }\\mu\\text{C}$ each.',
      diagram: {
        kind: 'em-coulomb-conservation',
        caption: 'Equal conserved sum before and after contact redistribution (+8 μC) and neutral pair creation (−e + e = 0).',
      },
    },
    workedExample: {
      title: 'Beta decay and closed-sphere contact verification',
      problem: 'In neutron beta decay $n \\to p^+ + e^- + \\bar{\\nu}_e$, verify charge conservation; then find final charges if spheres carrying $+14\\text{ }\\mu\\text{C}$ and $-6\\text{ }\\mu\\text{C}$ (equal radii) touch and separate.',
      given: ['$q_n = 0$', '$q_p = +e$', '$q_e = -e$', '$q_{\\bar{\\nu}} = 0$', '$Q_1 = +14\\text{ }\\mu\\text{C}$', '$Q_2 = -6\\text{ }\\mu\\text{C}$'],
      steps: [
        {
          explanation: 'Compare initial and final charge totals in beta decay:',
          math: 'Q_i = 0 \\quad \\longrightarrow \\quad Q_f = (+e) + (-e) + 0 = 0',
        },
        {
          explanation: 'Conserve total charge during symmetric sphere contact:',
          math: 'Q_{\\text{tot}} = 14 - 6 = +8\\text{ }\\mu\\text{C} \\implies Q_1\' = Q_2\' = +4\\text{ }\\mu\\text{C}',
        },
      ],
      answer: 'Net charge remains $0$ in beta decay and $+8\\text{ }\\mu\\text{C}$ total ($+4\\text{ }\\mu\\text{C}$ on each identical sphere) after contact.',
    },
    simulationId: 'em-coulomb-charge-charging',
    checkYourUnderstanding: {
      prompt: 'During electron–positron annihilation ($e^- + e^+ \\to \\gamma + \\gamma$), why is charge conservation NOT violated when both charged particles vanish?',
      options: [
        'Initial net charge is $(-e) + (+e) = 0$ and the final two photons also have total charge $0 + 0 = 0$',
        'The two gamma photons each carry half-charge $\\pm e/2$',
        'Conservation only holds below the speed of light',
        'Charge turns into gravitational mass inside the photons',
      ],
      correctIndex: 0,
      explanation: 'Conservation governs the net algebraic charge, which begins at $0$ and ends at $0$ as neutral radiation carries away energy and momentum.',
    },
    keywords: ['conservation of charge', 'continuity equation', 'pair production', '3.4'],
  },
  {
    id: 'em-coulomb-charging-friction',
    chapterId: 'em-coulomb',
    order: 5,
    sectionNumber: '3.5',
    title: 'Charging by friction',
    shortDescription:
      'Explain triboelectric charge separation across insulating interfaces using electron affinity and the triboelectric series.',
    conceptIntro:
      'When two dissimilar insulators—such as glass and silk, or amber and wool—are pressed and rubbed together, microscopic surface asperities make intimate molecular contact. Electrons with lower work function or binding energy hop across the interface toward the material with stronger electron affinity, leaving the donor positively charged ($+Q$) and the acceptor negatively charged ($-Q$).',
    physicalInterpretation:
      'Rubbing does not create new charge; rather, friction dramatically increases true contact area and provides thermal/mechanical activation so surface electrons jump across sub-nanometer contact junctions. Upon separation, because insulators inhibit back-flow, opposite charges remain trapped on the two rubbed surfaces.',
    mathematicalFormulation: {
      summary: 'Triboelectric exchange always builds equal and opposite surface charges governed by electron work-function difference:',
      equations: [
        {
          label: 'Opposite Triboelectric Balance',
          latex: 'q_{\\text{donor}} = +N_{\\text{tr}}\\,e, \\quad q_{\\text{acceptor}} = -N_{\\text{tr}}\\,e',
          context: 'Every electron transferred leaves one hole $+e$ behind on the donor insulator.',
        },
        {
          label: 'Zero Net Creation',
          latex: 'q_{\\text{donor}} + q_{\\text{acceptor}} = 0',
          context: 'Starting from two neutral insulators preserves zero total system charge.',
        },
      ],
    },
    visualExplanation: {
      description:
        'A glass rod rubbed with a silk cloth transfers electrons into silk, leaving equal $+q$ distributed on the glass surface and $-q$ on silk.',
      diagram: {
        kind: 'em-coulomb-charging-friction',
        caption: 'Triboelectric electron transfer from low-affinity glass (+Q) onto higher-affinity silk (−Q).',
      },
    },
    workedExample: {
      title: 'Plastic comb brushed through dry hair',
      problem: 'Brushing dry hair transfers $N_{\\text{tr}} = 5.0\\times 10^{11}$ electrons from the hair onto an initially neutral plastic comb. Determine the final charges on both objects.',
      given: ['$N_{\\text{tr}} = 5.0\\times 10^{11}$', '$e = 1.602\\times 10^{-19}\\text{ C}$'],
      steps: [
        {
          explanation: 'Compute transferred charge magnitude:',
          math: '|Q| = N_{\\text{tr}}\\,e = (5.0\\times 10^{11})(1.602\\times 10^{-19}\\text{ C}) = 8.01\\times 10^{-8}\\text{ C}',
        },
        {
          explanation: 'Assign negative sign to electron-gaining comb and positive sign to hair:',
          math: 'q_{\\text{comb}} = -80.1\\text{ nC}, \\quad q_{\\text{hair}} = +80.1\\text{ nC}',
        },
      ],
      answer: 'The comb acquires $-80.1\\text{ nC}$ and the hair acquires $+80.1\\text{ nC}$.',
    },
    simulationId: 'em-coulomb-charge-charging',
    checkYourUnderstanding: {
      prompt: 'After rubbing a neutral balloon on a wool sweater, the balloon acquires $-1.2\\text{ }\\mu\\text{C}$. What is the charge on the wool sweater?',
      options: [
        '$+1.2\\text{ }\\mu\\text{C}$, because electrons left the wool to coat the balloon',
        '$-1.2\\text{ }\\mu\\text{C}$, shared equally by contact',
        '$0\\text{ }\\mu\\text{C}$, because wool is an insulator',
        '$+2.4\\text{ }\\mu\\text{C}$, due to induction amplification',
      ],
      correctIndex: 0,
      explanation: 'Charge conservation ensures the sweater loses exactly as many electrons as the balloon gains, leaving $+1.2\\text{ }\\mu\\text{C}$ on the sweater.',
    },
    keywords: ['charging by friction', 'triboelectric', 'electron affinity', 'insulators', '3.5'],
  },
  {
    id: 'em-coulomb-charging-conduction',
    chapterId: 'em-coulomb',
    order: 6,
    sectionNumber: '3.6',
    title: 'Charging by conduction',
    shortDescription:
      'Compute equilibrium charge sharing between touching conductors of equal or unequal radii via electrostatic potential matching.',
    conceptIntro:
      'When a charged conductor directly touches a second conductor, mobile electrons flow between them until both reach the same electrostatic potential $V_1 = V_2$. Unlike charging by friction (which yields opposite signs), charging by conduction imparts the same charge polarity as the originally dominant conductor, permanently splitting the combined total charge $Q_{\\text{tot}}$ in proportion to each conductor’s capacitance.',
    physicalInterpretation:
      'For isolated conducting spheres of radii $R_1$ and $R_2$ separated far apart after contact, surface potential scales as $V = k_e q / R$. Setting $q_1\'/R_1 = q_2\'/R_2$ shows that the larger sphere stores more charge ($q_i\' \\propto R_i$), while if $R_1 = R_2$ they split $Q_{\\text{tot}}$ cleanly in half.',
    mathematicalFormulation: {
      summary: 'Potential equalization ($V_1\' = V_2\'$) plus charge conservation yields exact post-contact fractions:',
      equations: [
        {
          label: 'Equipotential Condition',
          latex: '\\frac{k_e q_1\'}{R_1} = \\frac{k_e q_2\'}{R_2} \\implies \\frac{q_1\'}{q_2\'} = \\frac{R_1}{R_2}',
          context: 'Flow ceases once both conducting surfaces stand at identical electric potential.',
        },
        {
          label: 'Radius-Weighted Split',
          latex: '{\\small \\begin{aligned} q_1\' &= \\frac{R_1}{R_1 + R_2}\\,(q_1 + q_2) \\\\ q_2\' &= \\frac{R_2}{R_1 + R_2}\\,(q_1 + q_2) \\end{aligned}}',
          context: 'Reduces to $(q_1 + q_2)/2$ when $R_1 = R_2$.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Connecting two spheres of radii $R_A$ and $R_B = 2R_A$ drives mobile charge until $q_B\' = 2q_A\'$, keeping surface potential $V$ identical across the wire.',
      diagram: {
        kind: 'em-coulomb-charging-conduction',
        caption: 'Direct conduction equilibrates potential VA = VB, sharing total charge in proportion to sphere radius.',
      },
    },
    workedExample: {
      title: 'Unequal conducting spheres touched by a wire',
      problem: 'A small sphere ($R_1 = 2\\text{ cm}$) carrying $+9.0\\text{ }\\mu\\text{C}$ is briefly connected by a thin wire to a larger neutral sphere ($R_2 = 4\\text{ cm}$). Find the final charge on each sphere.',
      given: ['$R_1 = 2\\text{ cm}$', '$R_2 = 4\\text{ cm}$', '$q_1 = +9.0\\text{ }\\mu\\text{C}$', '$q_2 = 0$'],
      steps: [
        {
          explanation: 'Compute total conserved charge $Q_{\\text{tot}}$ and radius ratio:',
          math: 'Q_{\\text{tot}} = +9.0\\text{ }\\mu\\text{C}, \\quad R_1 + R_2 = 6\\text{ cm}',
        },
        {
          explanation: 'Allocate $q_1\'$ and $q_2\'$ proportional to radii:',
          math: 'q_1\' = \\frac{2}{6}(9.0) = +3.0\\text{ }\\mu\\text{C}, \\quad q_2\' = \\frac{4}{6}(9.0) = +6.0\\text{ }\\mu\\text{C}',
        },
      ],
      answer: 'The $2\\text{ cm}$ sphere retains $+3.0\\text{ }\\mu\\text{C}$ and the $4\\text{ cm}$ sphere acquires $+6.0\\text{ }\\mu\\text{C}$.',
    },
    simulationId: 'em-coulomb-charge-charging',
    checkYourUnderstanding: {
      prompt: 'When a negatively charged rod touches a neutral metal electroscope knob, what charge remains on the electroscope leaves after the rod is withdrawn?',
      options: [
        'Negative charge, because excess electrons flowed directly from the rod onto the electroscope',
        'Positive charge, because protons jumped onto the leaves',
        'Zero charge, because conductors immediately neutralize',
        'Alternating positive and negative patches along the knob',
      ],
      correctIndex: 0,
      explanation: 'Charging by conduction transfers like-sign mobile electrons directly onto the contacted conductor.',
    },
    keywords: ['charging by conduction', 'equipotential', 'charge sharing', 'capacitance', '3.6'],
  },
  {
    id: 'em-coulomb-charging-induction',
    chapterId: 'em-coulomb',
    order: 7,
    sectionNumber: '3.7',
    title: 'Charging by induction',
    shortDescription:
      'Polarize a neutral conductor and use temporary grounding to trap permanent opposite charge without touching the inducing body.',
    conceptIntro:
      'Charging by induction charges a conductor without ever touching it with the inducing source—and leaves the target with the OPPOSITE polarity. When a negatively charged rod approaches a neutral metal sphere, mobile electrons inside the sphere flee to the far side while the near face becomes positively polarized. Briefly grounding the sphere lets repelled electrons escape to Earth; cutting the ground wire before withdrawing the rod locks in a net positive charge.',
    physicalInterpretation:
      'Order of steps is critical! If you withdraw the charged rod BEFORE disconnecting the ground wire, the attracted bound charge flows back through the wire and returns the sphere to neutrality. Because the inducing rod never transfers charge across the air gap, the same charged rod can induce charge onto an arbitrary number of conductors without losing its own $q_0$.',
    mathematicalFormulation: {
      summary: 'Ground connection sets target sphere potential $V = 0$, trapping induced opposite charge $q_{\\text{ind}}$:',
      equations: [
        {
          label: 'Grounded Potential Balance',
          latex: 'V_{\\text{sphere}} = \\frac{k_e q_{\\text{ind}}}{R} + \\frac{k_e q_0}{d} = 0 \\implies q_{\\text{ind}} = -q_0\\frac{R}{d}',
          context: 'Approximation for a grounded sphere of radius $R$ at distance $d > R$ from point charge $q_0$.',
        },
        {
          label: 'Induced Polarity Rule',
          latex: '\\operatorname{sgn}(q_{\\text{ind}}) = -\\operatorname{sgn}(q_0)',
          context: 'Induced net charge is always opposite in sign to the inducing charge $q_0$.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Four-stage induction cycle: (1) approach $+q_0$ rod to polarize neutral sphere, (2) attach ground so electrons enter from Earth, (3) cut ground while rod stays near, (4) remove rod so $-q_{\\text{ind}}$ spreads uniformly.',
      diagram: {
        kind: 'em-coulomb-charging-induction',
        caption: 'Temporary grounding drains same-sign charge while +q₀ binds opposite −q_ind, locking net charge once ungrounded.',
      },
    },
    workedExample: {
      title: 'Two touching neutral spheres separated during induction',
      problem: 'Two identical neutral insulated metal spheres $A$ and $B$ touch each other. A negatively charged rod ($-Q$) is held close to $A$ without touching. While the rod stays fixed, $B$ is moved away from $A$, and finally the rod is removed. What are the final charges on $A$ and $B$?',
      given: ['Initially $q_A = q_B = 0$', 'Rod holds $-Q$ near $A$', '$B$ separated while rod present'],
      steps: [
        {
          explanation: 'While $A$ and $B$ touch near $-Q$, conduction electrons are repelled into far sphere $B$:',
          math: 'q_A = +q_{\\text{sep}}, \\quad q_B = -q_{\\text{sep}}',
        },
        {
          explanation: 'Separating $A$ and $B$ traps those polarized halves before removing the rod:',
          math: 'q_A > 0, \\quad q_B = -q_A < 0, \\quad q_A + q_B = 0',
        },
      ],
      answer: 'Sphere $A$ ends positively charged ($+q_{\\text{sep}}$) and sphere $B$ ends equally negatively charged ($-q_{\\text{sep}}$).',
    },
    simulationId: 'em-coulomb-charge-charging',
    checkYourUnderstanding: {
      prompt: 'During induction with a grounded metal sphere, what goes wrong if you remove the nearby charged rod BEFORE disconnecting the grounding wire?',
      options: [
        'All induced charge neutralizes back through the ground wire, leaving the sphere uncharged',
        'The sphere acquires twice the charge of the rod',
        'The induced charge reverses its algebraic sign',
        'The sphere explodes from electrostatic pressure',
      ],
      correctIndex: 0,
      explanation: 'While grounded, Earth keeps the sphere at $V = 0$; once the inducing rod leaves, $V = 0$ corresponds to zero net charge on the isolated sphere.',
    },
    keywords: ['charging by induction', 'grounding', 'polarization', 'opposite sign', '3.7'],
  },
  {
    id: 'em-coulomb-law-scalar',
    chapterId: 'em-coulomb',
    order: 8,
    sectionNumber: '3.8',
    title: "Coulomb's law",
    shortDescription:
      'Measure and calculate the inverse-square electrostatic force magnitude between two stationary point charges.',
    conceptIntro:
      'Using a sensitive torsion balance in 1785, Charles-Augustin de Coulomb established that the electrostatic force between two stationary point charges is directly proportional to the product of their charge magnitudes $|q_1 q_2|$ and inversely proportional to the square of their center-to-center distance $r^2$. The force acts along the straight line joining the two charges: repulsive if $q_1 q_2 > 0$, attractive if $q_1 q_2 < 0$.',
    physicalInterpretation:
      'In vacuum, the electrostatic constant $k_e = (4\\pi\\varepsilon_0)^{-1} \\approx 8.988\\times 10^9\\text{ N}\\cdot\\text{m}^2/\\text{C}^2$ is staggeringly large compared to Newton’s $G \\approx 6.674\\times 10^{-11}$. Doubling separation $r \\to 2r$ reduces force to one-quarter ($F/4$), whereas halving separation quadruples force ($4F$). When immersed in a linear dielectric medium of relative permittivity $\\varepsilon_r$, effective force weakens by factor $1/\\varepsilon_r$.',
    mathematicalFormulation: {
      summary: 'Scalar magnitude of mutual electrostatic force in vacuum and linear dielectrics:',
      equations: [
        {
          label: "Coulomb's Inverse-Square Law",
          latex: 'F = k_e \\frac{|q_1 q_2|}{r^2} = \\frac{1}{4\\pi\\varepsilon_0}\\frac{|q_1 q_2|}{r^2}',
          context: 'Exact for point charges or spherically symmetric non-overlapping charge shells in vacuum.',
        },
        {
          label: 'Force in a Dielectric Medium',
          latex: 'F_{\\text{med}} = \\frac{1}{4\\pi\\varepsilon_0\\varepsilon_r}\\frac{|q_1 q_2|}{r^2} = \\frac{F_{\\text{vac}}}{\\varepsilon_r}',
          context: 'Polarized medium dipoles partially screen bare point charges ($\\varepsilon_r > 1$).',
        },
      ],
    },
    visualExplanation: {
      description:
        'Plot of $F(r) \\propto 1/r^2$ alongside opposite-sign attractive pairs and like-sign repulsive pairs separated by distance $r$.',
      diagram: {
        kind: 'em-coulomb-law-scalar',
        caption: 'Inverse-square decay F ∝ 1/r²: doubling separation drops force to F/4.',
      },
    },
    workedExample: {
      title: 'Vacuum vs. dielectric scaling of Coulomb repulsion',
      problem: 'Two charges $q_1 = +3.0\\text{ }\\mu\\text{C}$ and $q_2 = +6.0\\text{ }\\mu\\text{C}$ sit $r = 0.30\\text{ m}$ apart. Find the force magnitude in vacuum, and find the new separation $r\'$ in vacuum needed to drop the force by factor $9$.',
      given: ['$q_1 = 3.0\\times 10^{-6}\\text{ C}$', '$q_2 = 6.0\\times 10^{-6}\\text{ C}$', '$r = 0.30\\text{ m}$', '$k_e = 8.99\\times 10^9\\text{ N}\\cdot\\text{m}^2/\\text{C}^2$'],
      steps: [
        {
          explanation: 'Evaluate $F$ at $r = 0.30\\text{ m}$:',
          math: 'F = \\frac{(8.99\\times 10^9)(3.0\\times 10^{-6})(6.0\\times 10^{-6})}{(0.30)^2} \\approx 1.80\\text{ N}',
        },
        {
          explanation: 'Use inverse-square scaling $F\' / F = (r / r\')^2 = 1/9$:',
          math: 'r\' = 3r = 0.90\\text{ m}',
        },
      ],
      answer: 'The initial repulsive force is $1.80\\text{ N}$; tripling the separation to $0.90\\text{ m}$ reduces it nine-fold to $0.20\\text{ N}$.',
    },
    simulationId: 'em-coulomb-point-superposition',
    checkYourUnderstanding: {
      prompt: 'If both charges $q_1$ and $q_2$ are doubled AND their separation distance $r$ is doubled, how does the Coulomb force change?',
      options: [
        'It stays unchanged because $(2\\cdot 2)/2^2 = 1$',
        'It increases by a factor of $2$',
        'It decreases to $1/4$ of its original value',
        'It increases by a factor of $4$',
      ],
      correctIndex: 0,
      explanation: 'Numerator scales by $2\\times 2 = 4$ and denominator $r^2$ also scales by $2^2 = 4$, leaving $F\' = F$.',
    },
    keywords: ["Coulomb's law", 'inverse square', 'permittivity', 'dielectric', '3.8'],
  },
  {
    id: 'em-coulomb-law-vector',
    chapterId: 'em-coulomb',
    order: 9,
    sectionNumber: '3.9',
    title: "Vector form of Coulomb's law",
    shortDescription:
      'Write full 3D Coulomb interactions using displacement vectors $\\mathbf{r}_2 - \\mathbf{r}_1$ and verify Newton’s Third Law.',
    conceptIntro:
      'In 2D and 3D configurations, direction is encoded automatically by expressing Coulomb’s law in vector form. Letting $\\mathbf{r}_1$ and $\\mathbf{r}_2$ locate charges $q_1$ and $q_2$ from a chosen origin, the displacement vector pointing FROM source $1$ TO target $2$ is $\\mathbf{r}_{12} = \\mathbf{r}_2 - \\mathbf{r}_1$, with unit vector $\\hat{r}_{12} = \\mathbf{r}_{12} / |\\mathbf{r}_{12}|$. Multiplying by the algebraic product $q_1 q_2$ naturally points $\\mathbf{F}_{12}$ away from $q_1$ for like signs and back toward $q_1$ for opposite signs.',
    physicalInterpretation:
      'Notice the denominator cube when writing $\\mathbf{r}_2 - \\mathbf{r}_1$ directly instead of $\\hat{r}_{12}$: $\\mathbf{F}_{12} = k_e q_1 q_2 (\\mathbf{r}_2 - \\mathbf{r}_1) / |\\mathbf{r}_2 - \\mathbf{r}_1|^3$. That is still an inverse-square force because one factor of $|\\mathbf{r}_2 - \\mathbf{r}_1|$ sits in the numerator. Swapping indices $1 \\leftrightarrow 2$ reverses the displacement vector, proving $\\mathbf{F}_{21} = -\\mathbf{F}_{12}$ automatically obeys Newton’s Third Law.',
    mathematicalFormulation: {
      summary: 'Vector Coulomb law using unit-vector form and displacement-cubed coordinate form:',
      equations: [
        {
          label: 'Force on Charge 2 Due to 1',
          latex:
            '{\\small \\begin{aligned} \\mathbf{F}_{12} &= \\frac{1}{4\\pi\\varepsilon_0}\\frac{q_1 q_2}{|\\mathbf{r}_2 - \\mathbf{r}_1|^2}\\hat{r}_{12} \\\\ &= \\frac{1}{4\\pi\\varepsilon_0}\\frac{q_1 q_2 (\\mathbf{r}_2 - \\mathbf{r}_1)}{|\\mathbf{r}_2 - \\mathbf{r}_1|^3} \\end{aligned}}',
          context: 'Always verify the arrow head points from source $1$ toward target $2$ before plugging signed $q_1 q_2$.',
        },
        {
          label: 'Action–Reaction Symmetry',
          latex: '\\mathbf{F}_{21} = -\\mathbf{F}_{12}',
          context: 'Mutual electrostatic forces are central, equal in magnitude, and collinearly opposite.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Position vectors $\\mathbf{r}_1, \\mathbf{r}_2$ from origin $O$ span difference arrow $\\mathbf{r}_{12} = \\mathbf{r}_2 - \\mathbf{r}_1$, setting unit direction $\\hat{r}_{12}$ for $\\mathbf{F}_{12}$ and $-\\mathbf{F}_{12}$.',
      diagram: {
        kind: 'em-coulomb-law-vector',
        caption: 'Vector triangle r₁₂ = r₂ − r₁ automatically directs F₁₂ and equal-opposite F₂₁.',
      },
    },
    workedExample: {
      title: '3D Coulomb force vector on an off-axis charge',
      problem: 'Charge $q_1 = +4.0\\text{ }\\mu\\text{C}$ sits at $\\mathbf{r}_1 = (1, 0, 0)\\text{ m}$ and $q_2 = -2.0\\text{ }\\mu\\text{C}$ sits at $\\mathbf{r}_2 = (4, 4, 0)\\text{ m}$. Find $\\mathbf{F}_{12}$ acting on $q_2$.',
      given: ['$q_1 = +4.0\\times 10^{-6}\\text{ C}$', '$q_2 = -2.0\\times 10^{-6}\\text{ C}$', '$\\mathbf{r}_{12} = (3, 4, 0)\\text{ m}$'],
      steps: [
        {
          explanation: 'Find separation magnitude $r = |\\mathbf{r}_2 - \\mathbf{r}_1|$:',
          math: 'r = \\sqrt{3^2 + 4^2 + 0^2} = 5.0\\text{ m}, \\quad r^3 = 125\\text{ m}^3',
        },
        {
          explanation: 'Evaluate $\\mathbf{F}_{12} = k_e q_1 q_2 \\mathbf{r}_{12} / r^3$ with $k_e \\approx 8.99\\times 10^9$:',
          math: '\\mathbf{F}_{12} = \\frac{(8.99\\times 10^9)(4\\times 10^{-6})(-2\\times 10^{-6})}{125}(3\\hat{i} + 4\\hat{j}) = (-1.73\\hat{i} - 2.30\\hat{j})\\text{ mN}',
        },
      ],
      answer: '$\\mathbf{F}_{12} = (-1.73\\hat{i} - 2.30\\hat{j})\\text{ mN}$ pulling $q_2$ back toward $q_1$.',
    },
    simulationId: 'em-coulomb-point-superposition',
    checkYourUnderstanding: {
      prompt: 'Why does the denominator of $\\mathbf{F}_{12} = k_e q_1 q_2 (\\mathbf{r}_2 - \\mathbf{r}_1)/|\\mathbf{r}_2 - \\mathbf{r}_1|^3$ contain the distance cubed instead of squared?',
      options: [
        'Because the unnormalized vector $(\\mathbf{r}_2 - \\mathbf{r}_1)$ carries one factor of distance $r$, making the net law $r/r^3 = 1/r^2$',
        'Because vector electric fields decay as inverse-cube rather than inverse-square',
        'Because 3D coordinates add an extra geometric dimension to electrostatic force',
        'Because unit vectors have magnitude equal to $r$',
      ],
      correctIndex: 0,
      explanation: 'Writing $\\hat{r}_{12} = \\mathbf{r}_{12}/r$ combines one factor of $r$ with $1/r^2$ to yield $\\mathbf{r}_{12}/r^3$.',
    },
    keywords: ['vector Coulomb law', 'unit vector', "Newton's third law", 'displacement', '3.9'],
  },
  {
    id: 'em-coulomb-superposition',
    chapterId: 'em-coulomb',
    order: 10,
    sectionNumber: '3.10',
    title: 'Superposition principle',
    shortDescription:
      'Add pairwise electrostatic force vectors independently because Maxwell’s vacuum equations are strictly linear.',
    conceptIntro:
      'Electrostatic interactions obey the Principle of Superposition: the total force acting on any test charge $q_0$ due to a collection of source charges $q_1, q_2, \\dots, q_N$ is simply the vector sum of the individual pairwise Coulomb forces each source would exert if all other charges were absent. Neighboring charges neither shield nor distort each other’s vacuum force contribution.',
    physicalInterpretation:
      'Linearity is an empirical pillar of classical electromagnetism (holding up to extreme QED Schwinger field limits around $10^{18}\\text{ V/m}$). Notice, however, that if conductors or polarizable dielectrics sit nearby, those materials rearrange their own induced charges, which then contribute extra terms to the net superposition sum.',
    mathematicalFormulation: {
      summary: 'Total force decomposes into a linear sum over $i = 1 \\dots N$ independent pairwise vectors:',
      equations: [
        {
          label: 'Vector Superposition Law',
          latex: '\\mathbf{F}_{\\text{net}}(\\mathbf{r}_0) = \\sum_{i=1}^{N} \\mathbf{F}_{i0} = \\frac{q_0}{4\\pi\\varepsilon_0}\\sum_{i=1}^{N} q_i \\frac{\\mathbf{r}_0 - \\mathbf{r}_i}{|\\mathbf{r}_0 - \\mathbf{r}_i|^3}',
          context: 'Always resolve every $\\mathbf{F}_{i0}$ into $(F_x, F_y, F_z)$ components before summing.',
        },
        {
          label: 'Axis Component Sums',
          latex:
            '{\\small \\begin{aligned} F_{\\text{net},x} &= \\sum_i F_{i0,x}, \\quad F_{\\text{net},y} = \\sum_i F_{i0,y} \\\\ |\\mathbf{F}_{\\text{net}}| &= \\sqrt{F_{\\text{net},x}^2 + F_{\\text{net},y}^2 + F_{\\text{net},z}^2} \\end{aligned}}',
          context: 'Never add scalar magnitudes directly unless all pairwise vectors point along the same line.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Two source charges $q_1$ and $q_2$ exert forces $\\mathbf{F}_{10}$ and $\\mathbf{F}_{20}$ on target $q_0$; parallelogram addition builds $\\mathbf{F}_{\\text{net}} = \\mathbf{F}_{10} + \\mathbf{F}_{20}$.',
      diagram: {
        kind: 'em-coulomb-superposition',
        caption: 'Vector parallelogram summing independent pairwise interactions F₁₀ and F₂₀ onto F_net.',
      },
    },
    workedExample: {
      title: 'Perpendicular superposition at a corner charge',
      problem: 'Equal charges $q_1 = +2.0\\text{ }\\mu\\text{C}$ at $(0, 0)$ and $q_2 = -2.0\\text{ }\\mu\\text{C}$ at $(0.30, 0.30)\\text{ m}$ act on $q_0 = +1.0\\text{ }\\mu\\text{C}$ at $(0.30, 0)\\text{ m}$. Find $\\mathbf{F}_{\\text{net}}$ on $q_0$.',
      given: ['$q_1 = +2.0\\text{ }\\mu\\text{C}$', '$q_2 = -2.0\\text{ }\\mu\\text{C}$', '$q_0 = +1.0\\text{ }\\mu\\text{C}$', '$a = 0.30\\text{ m}$'],
      steps: [
        {
          explanation: 'Compute horizontal repulsion $\\mathbf{F}_{10}$ along $+\\hat{i}$ and vertical attraction $\\mathbf{F}_{20}$ along $+\\hat{j}$ (each distance $a = 0.30\\text{ m}$):',
          math: 'F_0 = \\frac{(8.99\\times 10^9)(2.0\\times 10^{-6})(1.0\\times 10^{-6})}{(0.30)^2} \\approx 0.200\\text{ N}',
        },
        {
          explanation: 'Combine orthogonal components vectorially:',
          math: '\\mathbf{F}_{\\text{net}} = (0.200\\hat{i} + 0.200\\hat{j})\\text{ N}, \\quad |\\mathbf{F}_{\\text{net}}| = 0.200\\sqrt{2} \\approx 0.283\\text{ N}',
        },
      ],
      answer: '$\\mathbf{F}_{\\text{net}} = 0.283\\text{ N}$ directed at $+45^\\circ$ above the $+x$-axis.',
    },
    simulationId: 'em-coulomb-point-superposition',
    checkYourUnderstanding: {
      prompt: 'If a third charge $q_3$ is placed near $q_1$ and $q_2$, how does the direct force $\\mathbf{F}_{12}$ exerted by $q_1$ on $q_2$ change?',
      options: [
        'The direct force $\\mathbf{F}_{12}$ stays completely unchanged; only the total net force on $q_2$ adds the new vector $\\mathbf{F}_{32}$',
        'It doubles because the vacuum field becomes nonlinear',
        'It vanishes whenever $q_3$ lies between $q_1$ and $q_2$',
        'It reverses direction to stay perpendicular to $q_3$',
      ],
      correctIndex: 0,
      explanation: 'Superposition guarantees each pairwise vacuum interaction $\\mathbf{F}_{12}$ is unaffected by the mere presence of $q_3$.',
    },
    keywords: ['superposition', 'linearity', 'parallelogram rule', 'net force', '3.10'],
  },
  {
    id: 'em-coulomb-multiple-charges',
    chapterId: 'em-coulomb',
    order: 11,
    sectionNumber: '3.11',
    title: 'Forces between multiple point charges',
    shortDescription:
      'Use symmetry cancellation, component decomposition, and multipole cancellation in triangles, squares, and dipole arrays.',
    conceptIntro:
      'When analyzing clusters of three, four, or $N$ discrete charges—such as charges placed on equilateral triangles, squares, or crystal lattice rows—exploit geometric symmetry before plugging numbers. Opposite charges placed symmetrically about a target cancel entire coordinate axes, leaving only a clean resultant aligned along the symmetry axis.',
    physicalInterpretation:
      'Symmetry simplifies multi-charge calculations and explains why neutral crystals hold zero long-range monopole pull: $+q$ and $-q$ corners cancel at $O(1/r^2)$ order, leaving weaker $O(1/r^3)$ dipole or $O(1/r^4)$ quadrupole residual forces. Breaking symmetry slightly instantly tilts the net force toward the unbalanced neighbor.',
    mathematicalFormulation: {
      summary: 'Exploiting symmetry and component summation across multi-charge polygons:',
      equations: [
        {
          label: 'Symmetric Pair Cancellation',
          latex: 'q_A = q_B,\\; y_A = -y_B \\implies F_{\\text{net},y} = 0, \\quad F_{\\text{net},x} = 2 F_{A,x}',
          context: 'Mirror pairs about the $x$-axis double the $x$-component and cancel $y$ exactly.',
        },
        {
          label: 'Total System Electrostatic Energy Pair Count',
          latex: 'N_{\\text{pairs}} = \\frac{N(N-1)}{2}',
          context: 'A 4-charge square contains $4\\times 3/2 = 6$ distinct pairwise force links.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Charges at corners of an equilateral triangle or square resolve symmetrically so off-axis $y$-components cancel while diagonal forces reinforce.',
      diagram: {
        kind: 'em-coulomb-multiple-charges',
        caption: 'Square charge array where opposite horizontal/vertical symmetry cancels lateral pulls onto a diagonal resultant.',
      },
    },
    workedExample: {
      title: 'Net force on one charge at a square corner',
      problem: 'Four identical charges $+q$ occupy the corners of a square of side $a$. Find the net electrostatic force magnitude acting on the top-right corner charge.',
      given: ['Square side $a$', 'All four charges $= +q$', 'Diagonal distance $= a\\sqrt{2}$'],
      steps: [
        {
          explanation: 'Adjacent charges push along $+\\hat{i}$ and $+\\hat{j}$ each with magnitude $F_a = k_e q^2 / a^2$, combining diagonally to $\\sqrt{2}\\,F_a$:',
          math: '\\mathbf{F}_{\\text{adj}} = F_a\\hat{i} + F_a\\hat{j} \\implies |\\mathbf{F}_{\\text{adj}}| = \\sqrt{2}\\frac{k_e q^2}{a^2}',
        },
        {
          explanation: 'Add the opposite-corner diagonal charge at distance $a\\sqrt{2}$ ($F_{\\text{diag}} = k_e q^2 / (2a^2)$) pointing along the same $45^\\circ$ line:',
          math: 'F_{\\text{net}} = \\left(\\sqrt{2} + \\frac{1}{2}\\right)\\frac{k_e q^2}{a^2} \\approx 1.914\\,\\frac{k_e q^2}{a^2}',
        },
      ],
      answer: '$F_{\\text{net}} = \\left(\\sqrt{2} + \\tfrac{1}{2}\\right)\\dfrac{k_e q^2}{a^2}$ directed radially outward at $45^\\circ$.',
    },
    simulationId: 'em-coulomb-point-superposition',
    checkYourUnderstanding: {
      prompt: 'Three equal charges $+q$ occupy the corners of an equilateral triangle, and a fourth charge $Q$ sits at the exact centroid. What is the net force on $Q$?',
      options: [
        'Zero by $120^\\circ$ rotational symmetry ($\\sum \\hat{r}_i = \\mathbf{0}$)',
        '$3 k_e q Q / a^2$ upward',
        '$k_e q Q / a^2$ downward',
        'Infinite because distances cancel',
      ],
      correctIndex: 0,
      explanation: 'Three equal-magnitude vectors spaced by $120^\\circ$ form a closed triangle and sum identically to zero.',
    },
    keywords: ['multiple charges', 'symmetry', 'square', 'triangle', '3.11'],
  },
  {
    id: 'em-coulomb-continuous-force',
    chapterId: 'em-coulomb',
    order: 12,
    sectionNumber: '3.12',
    title: 'Electric force in continuous charge distributions',
    shortDescription:
      'Replace discrete sums over elementary charges by infinitesimal differential force integrals $d\\mathbf{F}$ over geometry.',
    conceptIntro:
      'When an object carries trillions of electrons spread smoothly along a wire, across a plate, or throughout an insulating sphere, summing individual pairwise vectors becomes impractical. Instead, we partition the charged body into infinitesimal elements carrying charge $dq$, compute the differential Coulomb force $d\\mathbf{F}$ each element exerts on point charge $q_0$, and integrate component-by-component over the entire source domain.',
    physicalInterpretation:
      'Because $d\\mathbf{F}$ is a vector whose direction changes across every slice $dq$ of the body, you must never integrate the scalar magnitude $|d\\mathbf{F}|$! Always project onto fixed Cartesian components $(dF_x, dF_y, dF_z)$—or exploit symmetry so perpendicular components cancel—before integrating.',
    mathematicalFormulation: {
      summary: 'Universal differential Coulomb recipe bridging discrete superposition to 1D/2D/3D calculus:',
      equations: [
        {
          label: 'Differential Force Integral',
          latex: '\\mathbf{F} = \\frac{q_0}{4\\pi\\varepsilon_0}\\int \\frac{\\mathbf{r} - \\mathbf{r}\'}{|\\mathbf{r} - \\mathbf{r}\'|^3}\\,dq\'',
          context: 'Here $\\mathbf{r}$ locates target $q_0$ and $\\mathbf{r}\'$ sweeps across every source element $dq\'$.',
        },
        {
          label: 'Three Charge Density Classes',
          latex: '{\\small dq\' = \\lambda\\,dl\' \\;\\text{(1D)}, \\quad dq\' = \\sigma\\,dA\' \\;\\text{(2D)}, \\quad dq\' = \\rho\\,dV\' \\;\\text{(3D)}}',
          context: 'Units: $\\lambda\\,[\\text{C/m}]$, $\\sigma\\,[\\text{C/m}^2]$, and $\\rho\\,[\\text{C/m}^3]$.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Partitioning a curved charged blob into tiny differential packets $dq\'$ at $\\mathbf{r}\'$, each aiming vector $d\\mathbf{F}$ toward test charge $q_0$ at $\\mathbf{r}$.',
      diagram: {
        kind: 'em-coulomb-continuous-force',
        caption: "Infinitesimal element dq' at r' exerts dF along r − r' before component integration.",
      },
    },
    workedExample: {
      title: 'Why component projection precedes integration',
      problem: 'A semicircle of radius $R$ carries uniform positive charge $Q$ spanning angles $\\theta \\in [-\\pi/2, +\\pi/2]$ in the right half-plane, with $q_0 > 0$ at the origin. Explain why integrating $|d\\mathbf{F}|$ gives the wrong answer and write the true $x$-component integrand.',
      given: ['Radius $R$', 'Arc length $dl\' = R\\,d\\theta$', '$\\lambda = Q/(\\pi R)$', '$q_0$ at $(0, 0)$'],
      steps: [
        {
          explanation: 'Integrating scalar $|dF|$ ignores cancellation along $y$, overestimating the true resultant magnitude:',
          math: 'dF_y(-\\theta) = -dF_y(+\\theta) \\implies F_y = 0',
        },
        {
          explanation: 'Project along $-\\hat{i}$ ($dF_x = -|dF|\\cos\\theta$) and integrate $\\theta$ from $-\\pi/2$ to $+\\pi/2$:',
          math: 'F_x = -\\frac{k_e q_0 \\lambda}{R}\\int_{-\\pi/2}^{\\pi/2}\\cos\\theta\\,d\\theta = -\\frac{2 k_e q_0 Q}{\\pi R^2}',
        },
      ],
      answer: 'Exact vector integration yields $F_x = -\\dfrac{2 k_e q_0 Q}{\\pi R^2}$ ($F_y = 0$), smaller than scalar integration by factor $2/\\pi$.',
    },
    simulationId: 'em-coulomb-continuous-distributions',
    checkYourUnderstanding: {
      prompt: 'What error occurs if a student computes the force from a charged rod by simply integrating $\\int |d\\mathbf{F}|$ directly instead of separating $dF_x$ and $dF_y$?',
      options: [
        'Because direction $\\hat{r}$ varies along the rod, opposing components fail to cancel and the scalar integral overestimates the true force magnitude',
        'The units change from newtons to joules',
        'It underestimates the force to zero whenever the rod is uniform',
        'Scalar integration is only valid for spherical volumes',
      ],
      correctIndex: 0,
      explanation: 'Only vector components sharing a fixed direction can be added as scalars; integrating magnitudes treats non-collinear arrows as if they pointed the same way.',
    },
    keywords: ['continuous charge', 'differential dq', 'charge density', 'vector integral', '3.12'],
  },
  {
    id: 'em-coulomb-line-charge',
    chapterId: 'em-coulomb',
    order: 13,
    sectionNumber: '3.13',
    title: 'Line charge distributions',
    shortDescription:
      'Integrate linear charge density $\\lambda = dq/dl$ along straight finite rods, rings, and arcs in axial and perpendicular geometries.',
    conceptIntro:
      'When charge is distributed along a thin wire, rod, or circular loop whose thickness is negligible compared to distance, linear charge density $\\lambda(l) = dq/dl$ (measured in $\\text{C/m}$) specifies charge per unit length. Symmetry about the perpendicular bisector of a finite rod or along the axis of a circular ring cancels transverse components cleanly.',
    physicalInterpretation:
      'Watch the asymptotic regimes of a finite charged rod of length $L$ at perpendicular distance $y$: very close ($y \\ll L$), end caps become infinitely distant and force falls off as $1/y$ (like an infinite line); very far ($y \\gg L$), the rod looks like a single point charge $Q$ and force reverts cleanly to $k_e q_0 Q / y^2$!',
    mathematicalFormulation: {
      summary: 'Closed-form Coulomb force formulas for a uniform rod ($Q, L$) and circular ring ($Q, R$):',
      equations: [
        {
          label: 'Finite Rod (Perpendicular Bisector)',
          latex: 'F_y = \\frac{k_e q_0 Q}{y\\sqrt{y^2 + (L/2)^2}}, \\quad \\lambda = \\frac{Q}{L}',
          context: 'Approaches point-charge limit $k_e q_0 Q/y^2$ when $y \\gg L$ and $2k_e q_0 \\lambda/y$ when $L \\gg y$.',
        },
        {
          label: 'Circular Ring (On Symmetry Axis)',
          latex: 'F_z = \\frac{k_e q_0 Q z}{(R^2 + z^2)^{3/2}}',
          context: 'Vanishes at $z = 0$ by radial symmetry and peaks at $|z| = R/\\sqrt{2}$.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Symmetric elements $dq = \\lambda\\,dx\'$ at $\\pm x\'$ on a horizontal rod exert diagonal forces whose $x$-parts cancel and $y$-parts add upward.',
      diagram: {
        kind: 'em-coulomb-line-charge',
        caption: "Symmetric rod pairs ±x' cancel horizontal force components while summing vertical pull Fy.",
      },
    },
    workedExample: {
      title: 'Force on the axis of a charged ring and peak position',
      problem: 'A thin plastic ring of radius $R = 0.20\\text{ m}$ carries uniform charge $Q = +4.0\\text{ }\\mu\\text{C}$. Compute the force on $q_0 = +1.0\\text{ }\\mu\\text{C}$ placed on the axis at $z = 0.15\\text{ m}$.',
      given: ['$R = 0.20\\text{ m}$', '$z = 0.15\\text{ m}$', '$Q = 4.0\\times 10^{-6}\\text{ C}$', '$q_0 = 1.0\\times 10^{-6}\\text{ C}$'],
      steps: [
        {
          explanation: 'Evaluate denominator distance $\\sqrt{R^2 + z^2}$:',
          math: '\\sqrt{0.20^2 + 0.15^2} = 0.25\\text{ m} \\implies (R^2 + z^2)^{3/2} = (0.25)^3 = 0.015625\\text{ m}^3',
        },
        {
          explanation: 'Substitute into the ring force formula:',
          math: 'F_z = \\frac{(8.99\\times 10^9)(1.0\\times 10^{-6})(4.0\\times 10^{-6})(0.15)}{0.015625} \\approx 0.345\\text{ N}',
        },
      ],
      answer: '$F_z = 0.345\\text{ N}$ directed away from the ring along $+\\hat{k}$.',
    },
    simulationId: 'em-coulomb-continuous-distributions',
    checkYourUnderstanding: {
      prompt: 'For a uniformly charged circular ring of radius $R$, at what axial height $z > 0$ does the Coulomb force on a test charge reach its maximum?',
      options: [
        'At $z = R/\\sqrt{2}$, where $dF_z/dz = 0$',
        'At $z = 0$ at the center of the ring',
        'At $z = R$',
        'As $z \\to \\infty$',
      ],
      correctIndex: 0,
      explanation: 'At $z = 0$, $F_z = 0$; differentiating $z(R^2 + z^2)^{-3/2}$ yields $R^2 - 2z^2 = 0 \\implies z = R/\\sqrt{2}$.',
    },
    keywords: ['line charge', 'linear density lambda', 'finite rod', 'charged ring', '3.13'],
  },
  {
    id: 'em-coulomb-surface-charge',
    chapterId: 'em-coulomb',
    order: 14,
    sectionNumber: '3.14',
    title: 'Surface charge distributions',
    shortDescription:
      'Integrate surface charge density $\\sigma = dq/dA$ across concentric ring elements on disks, infinite sheets, and spherical shells.',
    conceptIntro:
      'When charge spreads thinly over a 2D sheet, metallic foil, or sphere boundary, surface charge density $\\sigma(x,y) = dq/dA$ (measured in $\\text{C/m}^2$) governs the differential element $dq = \\sigma\\,dA$. By slicing a circular disk of radius $R$ into concentric rings of radius $r\'$ and area $dA\' = 2\\pi r\'\\,dr\'$, we integrate ring forces directly to obtain the exact axial disk force.',
    physicalInterpretation:
      'As disk radius $R \\to \\infty$ (or test height $|z| \\ll R$), the geometric ratio $|z|/\\sqrt{R^2 + z^2} \\to 0$ and the force becomes a constant value $F_z = \\frac{q_0 \\sigma}{2\\varepsilon_0}\\operatorname{sgn}(z)$ independent of distance! Near an infinite plane sheet, the $1/r^2$ weakening of distant patches is exactly offset by the growing area $2\\pi r\'\\,dr\'$ contributing.',
    mathematicalFormulation: {
      summary: 'Disk surface integration over concentric rings and its infinite-sheet limit:',
      equations: [
        {
          label: 'Uniformly Charged Disk (On Axis)',
          latex: 'F_z = \\frac{q_0\\sigma}{2\\varepsilon_0}\\operatorname{sgn}(z)\\left(1 - \\frac{|z|}{\\sqrt{R^2 + z^2}}\\right), \\quad \\sigma = \\frac{Q}{\\pi R^2}',
          context: 'Discontinuous jump of $q_0 \\sigma / \\varepsilon_0$ occurs as $q_0$ crosses the charged surface $z = 0$.',
        },
        {
          label: 'Infinite Plane Limit (R → ∞)',
          latex: 'F_z \\longrightarrow \\operatorname{sgn}(z)\\,\\frac{q_0\\sigma}{2\\varepsilon_0}',
          context: 'Uniform force field everywhere on either side of a large sheet.',
        },
      ],
    },
    visualExplanation: {
      description:
        'A uniformly charged disk of radius $R$ sliced into an annular ring element $dA\' = 2\\pi r\'\\,dr\'$ pushing $q_0$ along the $z$-axis.',
      diagram: {
        kind: 'em-coulomb-surface-charge',
        caption: "Concentric annular strip dq = σ(2πr' dr') acts identically to a charged ring at height z.",
      },
    },
    workedExample: {
      title: 'Uniform disk force compared to infinite sheet limit',
      problem: 'A disk of radius $R = 0.40\\text{ m}$ carries uniform surface density $\\sigma = +5.0\\text{ }\\mu\\text{C/m}^2$. Find the force on $q_0 = +2.0\\text{ nC}$ at $z = 0.30\\text{ m}$, and compare with the infinite sheet limit.',
      given: ['$R = 0.40\\text{ m}$', '$z = 0.30\\text{ m}$', '$\\sigma = 5.0\\times 10^{-6}\\text{ C/m}^2$', '$q_0 = 2.0\\times 10^{-9}\\text{ C}$'],
      steps: [
        {
          explanation: 'Evaluate the infinite sheet scale factor $q_0\\sigma / (2\\varepsilon_0)$:',
          math: 'F_\\infty = \\frac{(2.0\\times 10^{-9})(5.0\\times 10^{-6})}{2(8.854\\times 10^{-12})} \\approx 5.65\\times 10^{-4}\\text{ N}',
        },
        {
          explanation: 'Multiply by geometric disk correction $1 - z/\\sqrt{R^2 + z^2}$:',
          math: 'F_z = 5.65\\times 10^{-4}\\left(1 - \\frac{0.30}{0.50}\\right) = 0.40\\,(5.65\\times 10^{-4}) \\approx 2.26\\times 10^{-4}\\text{ N}',
        },
      ],
      answer: 'The disk exerts $2.26\\times 10^{-4}\\text{ N}$ ($40\\%$ of the $5.65\\times 10^{-4}\\text{ N}$ infinite-sheet limit).',
    },
    simulationId: 'em-coulomb-continuous-distributions',
    checkYourUnderstanding: {
      prompt: 'What happens to the electrostatic force on a charge $q_0$ hovering $1\\text{ mm}$ above the center of a $2\\text{ m}$-wide uniformly charged sheet if its height doubles to $2\\text{ mm}$?',
      options: [
        'It stays virtually constant ($F_z \\approx q_0\\sigma/(2\\varepsilon_0)$) because $|z| \\ll R$ puts it in the infinite-sheet regime',
        'It drops to $1/4$ because Coulomb’s law is inverse-square',
        'It halves because the area grows linearly',
        'It reverses sign due to boundary edge effects',
      ],
      correctIndex: 0,
      explanation: 'At $z \\ll R$, $|z|/\\sqrt{R^2+z^2} \\approx 0.001 \\ll 1$, so force remains practically constant across small height changes.',
    },
    keywords: ['surface charge', 'sigma', 'charged disk', 'infinite sheet', '3.14'],
  },
  {
    id: 'em-coulomb-volume-charge',
    chapterId: 'em-coulomb',
    order: 15,
    sectionNumber: '3.15',
    title: 'Volume charge distributions',
    shortDescription:
      'Compute interior linear growth and exterior inverse-square Coulomb force using volume charge density $\\rho = dq/dV$ and spherical shells.',
    conceptIntro:
      'Insulators, plasmas, and atomic electron clouds distribute charge throughout a full 3D volume, characterized by volume charge density $\\rho(\\mathbf{r}) = dq/dV$ (in $\\text{C/m}^3$). Integrating a uniform sphere or spherical shell over polar slices proves the electrostatic Shell Theorem: every uniform spherical shell outside radius $r$ exerts ZERO net force inside ($r < R$), while all charge inside radius $r$ pulls or pushes identically to a point charge $Q_{\\text{enc}}(r)$ at the center!',
    physicalInterpretation:
      'Inside a uniform sphere ($r \\le R$) of constant $\\rho$, enclosed charge grows as $r^3$ while inverse-square attenuation drops as $1/r^2$, leaving a linear restoring or repelling force $F(r) \\propto r$—just like a 3D harmonic oscillator when $q_0$ and $\\rho$ carry opposite signs (the classical Thomson atom)! Outside ($r \\ge R$), all shells lie enclosed, recovering exact point-charge $1/r^2$ scaling.',
    mathematicalFormulation: {
      summary: 'Coulomb force inside and outside a sphere of total charge $Q$ and radius $R$:',
      equations: [
        {
          label: 'Uniform Solid Sphere (ρ = 3Q / 4πR³)',
          latex: 'F_r(r) = \\begin{cases} \\dfrac{k_e q_0 Q}{R^3}\\,r & r \\le R \\\\[6pt] \\dfrac{k_e q_0 Q}{r^2} & r > R \\end{cases}',
          context: 'Continuous at surface $r = R$ and proportional to $r$ inside the volume.',
        },
        {
          label: 'Thin Spherical Shell (σ = Q / 4πR²)',
          latex: 'F_r(r) = \\begin{cases} 0 & r < R \\\\[4pt] \\dfrac{k_e q_0 Q}{r^2} & r > R \\end{cases}',
          context: 'Opposing solid-angle patches completely cancel anywhere inside the hollow shell.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Radial force profile $F(r)$ rises linearly from $0$ at center to peak at $r = R$ inside a solid sphere, contrasting with zero interior force for a hollow shell.',
      diagram: {
        kind: 'em-coulomb-volume-charge',
        caption: 'Shell Theorem contrast: solid sphere grows linearly (F ∝ r) to r = R, whereas a hollow shell gives F = 0 inside.',
      },
    },
    workedExample: {
      title: 'Electron oscillation inside a positive nuclear sphere',
      problem: 'A small sphere of radius $R = 1.0\\text{ cm}$ has uniform volume charge $Q = +8.0\\text{ nC}$. Compare the force on a test charge $q_0 = +1.0\\text{ nC}$ at $r = 0.50\\text{ cm}$ versus $r = 2.0\\text{ cm}$.',
      given: ['$R = 0.010\\text{ m}$', '$Q = 8.0\\times 10^{-9}\\text{ C}$', '$q_0 = 1.0\\times 10^{-9}\\text{ C}$'],
      steps: [
        {
          explanation: 'Evaluate enclosed charge at $r = R/2 = 0.50\\text{ cm}$ ($Q_{\\text{enc}} = Q(1/2)^3 = Q/8 = 1.0\\text{ nC}$):',
          math: 'F(0.5\\text{ cm}) = \\frac{(8.99\\times 10^9)(10^{-9})(10^{-9})}{(0.005)^2} \\approx 3.60\\times 10^{-4}\\text{ N}',
        },
        {
          explanation: 'Outside at $r = 2.0\\text{ cm}$, full $Q = 8.0\\text{ nC}$ is enclosed:',
          math: 'F(2.0\\text{ cm}) = \\frac{(8.99\\times 10^9)(10^{-9})(8\\times 10^{-9})}{(0.020)^2} \\approx 1.80\\times 10^{-4}\\text{ N}',
        },
      ],
      answer: 'At $r = 0.50\\text{ cm}$ inside, $F = 3.60\\times 10^{-4}\\text{ N}$ ($\\tfrac{1}{2}F_{\\text{surf}}$); at $r = 2.0\\text{ cm}$ outside, $F = 1.80\\times 10^{-4}\\text{ N}$ ($\\tfrac{1}{4}F_{\\text{surf}}$).',
    },
    simulationId: 'em-coulomb-continuous-distributions',
    checkYourUnderstanding: {
      prompt: 'If a non-uniform insulating sphere has volume density $\\rho(r) = \\rho_0 (r/R)$, how does the electrostatic force on an interior test charge $q_0$ scale with $r$ for $r < R$?',
      options: [
        'Proportional to $r^2$, since $Q_{\\text{enc}} \\propto \\int_0^r r\'^3 dr\' \\propto r^4$ divided by $r^2$',
        'Linearly as $r$, same as uniform density',
        'Constant independent of $r$',
        'Inversely as $1/r^2$ inside the sphere',
      ],
      correctIndex: 0,
      explanation: 'Integrating $\\rho(r\') 4\\pi r\'^2 dr\' \\propto r\'^3 dr\'$ gives $Q_{\\text{enc}} \\propto r^4$, so $F \\propto Q_{\\text{enc}}/r^2 \\propto r^2$.',
    },
    keywords: ['volume charge', 'rho', 'shell theorem', 'solid sphere', '3.15'],
  },
  {
    id: 'em-coulomb-electrostatic-equilibrium',
    chapterId: 'em-coulomb',
    order: 16,
    sectionNumber: '3.16',
    title: 'Electrostatic equilibrium',
    shortDescription:
      'Solve zero-net-force conditions in collinear multi-charge rows and hanging charged pendulums, and examine Earnshaw’s saddle stability limit.',
    conceptIntro:
      'A charge is in electrostatic equilibrium when the vector sum of all electric forces—and any mechanical tensions or weights—vanishes: $\\sum \\mathbf{F}_i = \\mathbf{0}$. For a free third charge $q_3$ placed along the line between two same-sign charges $q_1, q_2$, the balance point lies closer to the smaller charge at $x_{\\text{eq}} = d / (1 + \\sqrt{q_2/q_1})$. Yet Earnshaw’s theorem proves that in free 3D space no static charge configuration alone can create a true 3D stable minimum: axial stability always pairs with transverse instability (or vice versa).',
    physicalInterpretation:
      'Adding a non-electric constraint—such as string tension $T$ on two charged pith balls hanging from a pivot—creates genuine mechanical stability! Balancing vertical gravity $T\\cos\\theta = mg$ against horizontal Coulomb repulsion $T\\sin\\theta = k_e q_1 q_2 / (2L\\sin\\theta)^2$ yields a stable equilibrium angle $\\theta$ satisfying $\\tan\\theta\\sin^2\\theta = k_e q_1 q_2 / (4mgL^2)$.',
    mathematicalFormulation: {
      summary: 'Force-balance equations for free collinear charges and constrained hanging pendulums:',
      equations: [
        {
          label: 'Collinear Balance (Same-Sign q₁, q₂)',
          latex: '\\frac{q_1}{x^2} = \\frac{q_2}{(d - x)^2} \\implies x_{\\text{eq}} = \\frac{d}{1 + \\sqrt{q_2 / q_1}}',
          context: 'Independent of probe sign or magnitude $q_3$, though $q_3$ sits at an Earnshaw saddle.',
        },
        {
          label: 'Hanging Charged Spheres Equilibrium',
          latex: '{\\small \\begin{aligned} T\\sin\\theta &= \\frac{k_e |q_1 q_2|}{(2L\\sin\\theta)^2}, \\quad T\\cos\\theta = mg \\\\ \\tan\\theta\\sin^2\\theta &= \\frac{k_e |q_1 q_2|}{4 m g L^2} \\end{aligned}}',
          context: 'Small angles ($\\sin\\theta \\approx \\tan\\theta \\approx \\theta$) simplify to $\\theta \\approx [k_e q^2/(4mgL^2)]^{1/3}$.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Left: collinear balance point $x_{\\text{eq}}$ between $+q_1$ and $+4q_1$ showing Earnshaw axial stability vs. transverse instability. Right: twin pith balls deflected to equilibrium half-angle $\\theta$.',
      diagram: {
        kind: 'em-coulomb-electrostatic-equilibrium',
        caption: 'Free collinear saddle balance alongside constrained string-tension pith-ball equilibrium (T, mg, Fₑ).',
      },
    },
    workedExample: {
      title: 'Three-charge full system equilibrium',
      problem: 'Charges $q_1 = +1.0\\text{ }\\mu\\text{C}$ ($x=0$) and $q_2 = +4.0\\text{ }\\mu\\text{C}$ ($x=3.0\\text{ m}$) are initially free. Find the position $x_{\\text{eq}}$ AND the required charge $q_3$ so that ALL THREE charges simultaneously sit in equilibrium.',
      given: ['$q_1 = +1.0\\text{ }\\mu\\text{C}$', '$q_2 = +4.0\\text{ }\\mu\\text{C}$', '$d = 3.0\\text{ m}$'],
      steps: [
        {
          explanation: 'Locate the zero-force point for $q_3$ between $q_1$ and $q_2$:',
          math: 'x_{\\text{eq}} = \\frac{3.0}{1 + \\sqrt{4/1}} = \\frac{3.0}{3} = 1.0\\text{ m}',
        },
        {
          explanation: 'Balance forces on $q_1$ ($F_{31} + F_{21} = 0$ so $q_3$ must be negative to attract $+q_1$):',
          math: '\\frac{|q_3|}{(1.0)^2} = \\frac{4.0}{(3.0)^2} \\implies q_3 = -\\frac{4}{9}\\text{ }\\mu\\text{C} \\approx -0.444\\text{ }\\mu\\text{C}',
        },
      ],
      answer: 'Place $q_3 = -\\tfrac{4}{9}\\text{ }\\mu\\text{C}$ at $x = 1.0\\text{ m}$ so all three charges experience zero net force (unstable equilibrium).',
    },
    simulationId: 'em-coulomb-equilibrium-apps',
    checkYourUnderstanding: {
      prompt: 'For two fixed equal charges $+q$ at $x = \\pm a$, a third positive charge $+q_0$ sits in equilibrium at the origin. What happens if $+q_0$ is displaced slightly perpendicular to the line ($+y$ direction)?',
      options: [
        'Net force pushes $+q_0$ further away from the axis, demonstrating transverse Earnshaw instability',
        'Restoring force pulls $+q_0$ smoothly back to the origin',
        'Force vanishes along all $y$ displacements',
        'Charge $+q_0$ orbits in a stable circle around $+q$',
      ],
      correctIndex: 0,
      explanation: 'At $y > 0$, both $+q$ charges push upward in $+y$, accelerating $+q_0$ away from the equilibrium line.',
    },
    keywords: ['electrostatic equilibrium', "Earnshaw's theorem", 'pith balls', 'force balance', '3.16'],
  },
  {
    id: 'em-coulomb-applications',
    chapterId: 'em-coulomb',
    order: 17,
    sectionNumber: '3.17',
    title: "Applications of Coulomb's law",
    shortDescription:
      'Analyze electrostatic inkjet printing, xerographic laser drums, electrostatic precipitators, and Coulomb scattering.',
    conceptIntro:
      'Coulomb’s force law powers precision industrial and scientific technology wherever sub-milligram particles must be steered without mechanical contact. Continuous inkjet printers charge micro-droplets accurately and steer them between high-voltage deflection plates; xerographic photocopiers pin charged toner grains onto latent light-patterned drums; and coal/industrial electrostatic precipitators scrub micron fly-ash particulates out of flue exhaust.',
    physicalInterpretation:
      'Across plate deflection systems of length $L$ and transverse electric field $E$, a droplet of charge-to-mass ratio $q/m$ moving at horizontal speed $v_0$ undergoes constant vertical acceleration $a_y = qE/m$ for transit time $t = L/v_0$. Increasing drive voltage or lowering $v_0$ expands deflection quadratically as $1/v_0^2$, enabling microsecond droplet placement on paper.',
    mathematicalFormulation: {
      summary: 'Parabolic plate deflection and linear free-flight magnification onto an imaging target:',
      equations: [
        {
          label: 'Plate Deflection & Exit Angle',
          latex: 'y_{\\text{exit}} = \\frac{1}{2}\\frac{q E}{m}\\left(\\frac{L}{v_0}\\right)^2, \\quad \\tan\\alpha = \\frac{v_y}{v_0} = \\frac{q E L}{m v_0^2}',
          context: 'Kinematics mirrors horizontal projectile motion with constant vertical acceleration $a_y = qE/m$.',
        },
        {
          label: 'Total Screen Displacement (Drift D)',
          latex: 'Y_{\\text{tot}} = y_{\\text{exit}} + D\\tan\\alpha = \\frac{q E L}{m v_0^2}\\left(\\frac{L}{2} + D\\right)',
          context: 'Deflection scales linearly with charge-to-mass ratio $q/m$ and plate field $E$.',
        },
      ],
    },
    visualExplanation: {
      description:
        'An inkjet micro-droplet of charge $+q$ enters horizontal deflection plates ($L$, vertical field $E$), curves parabolically, then glides straight across drift distance $D$ onto the paper.',
      diagram: {
        kind: 'em-coulomb-applications',
        caption: 'Electrostatic inkjet deflection: parabolic plate acceleration (y_exit) followed by linear drift magnification (D tan α).',
      },
    },
    workedExample: {
      title: 'Electrostatic inkjet droplet steering onto paper',
      problem: 'An ink droplet ($m = 1.0\\times 10^{-10}\\text{ kg}$, $q = +2.0\\times 10^{-13}\\text{ C}$) enters plates of length $L = 2.0\\text{ cm}$ at $v_0 = 20\\text{ m/s}$ with vertical field $E = 1.5\\times 10^6\\text{ V/m}$, then drifts $D = 4.0\\text{ cm}$ to paper. Find total deflection $Y_{\\text{tot}}$.',
      given: ['$q/m = 2.0\\times 10^{-3}\\text{ C/kg}$', '$E = 1.5\\times 10^6\\text{ V/m}$', '$L = 0.020\\text{ m}$', '$D = 0.040\\text{ m}$', '$v_0 = 20\\text{ m/s}$'],
      steps: [
        {
          explanation: 'Calculate vertical acceleration $a_y = (q/m)E$ and transit time $t = L/v_0$:',
          math: 'a_y = (2.0\\times 10^{-3})(1.5\\times 10^6) = 3000\\text{ m/s}^2, \\quad t = \\frac{0.020}{20} = 1.0\\times 10^{-3}\\text{ s}',
        },
        {
          explanation: 'Evaluate total vertical deflection $Y_{\\text{tot}} = \\tfrac{1}{2}a_y t^2 + (a_y t / v_0) D$:',
          math: 'Y_{\\text{tot}} = \\tfrac{1}{2}(3000)(10^{-3})^2 + \\frac{3.0}{20}(0.040) = 1.5\\text{ mm} + 6.0\\text{ mm} = 7.5\\text{ mm}',
        },
      ],
      answer: 'The ink droplet strikes the paper $7.5\\text{ mm}$ above the axis.',
    },
    simulationId: 'em-coulomb-equilibrium-apps',
    checkYourUnderstanding: {
      prompt: 'Why does an industrial electrostatic precipitator give smoke ash particles a net negative charge using a corona wire before they enter grounded collector plates?',
      options: [
        'Charging each ash grain lets the plate’s strong transverse electric field apply an electrostatic Coulomb force pushing ash out of the gas stream onto the grounded wall',
        'Negative charge makes the ash lighter than air so it floats out',
        'Gravity pulls negatively charged particles downward faster',
        'Charging causes the ash to evaporate harmlessly into helium',
      ],
      correctIndex: 0,
      explanation: 'Charged particulates experience $F = qE$ perpendicular to the gas flow, driving them onto collector plates where neutral gas passes freely.',
    },
    keywords: ['inkjet printing', 'xerography', 'electrostatic precipitator', 'deflection', '3.17'],
  },
];
