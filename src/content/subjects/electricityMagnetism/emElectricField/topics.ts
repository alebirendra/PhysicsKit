import type { TopicItem } from '../../../../types/physics';

export const EM_ELECTRIC_FIELD_TOPICS: TopicItem[] = [
  {
    id: 'em-ef-concept',
    chapterId: 'em-electric-field',
    order: 1,
    sectionNumber: '4.1',
    title: 'Concept of electric field',
    shortDescription:
      'Replace spooky action-at-a-distance with a real, continuous physical vector field $\\vec{E}(\\vec{r})$ that carries energy and momentum across space.',
    conceptIntro:
      'Michael Faraday introduced the electric field to resolve how a charge at one location pushes or pulls a second charge across empty space without physical contact. Instead of jumping instantaneously across vacuum, source charge $Q$ alters the surrounding space by establishing an electric field $\\vec{E}(\\vec{r})$ everywhere; any test charge placed at $\\vec{r}$ interacts locally with the field right at that spot.',
    physicalInterpretation:
      'Because field disturbances propagate outward at the finite speed of light $c$ and carry electromagnetic energy density $u_E = \\frac{1}{2}\\varepsilon_0 E^2$, the electric field is an independent physical entity—not merely a mathematical bookkeeping trick.',
    mathematicalFormulation: {
      summary: 'Two-stage local interaction splitting source generation from test-charge force:',
      equations: [
        {
          label: 'Local Force Law',
          latex: '\\vec{F}(\\vec{r}) = q_0\\,\\vec{E}(\\vec{r})',
          context: 'Source charges create E(r); test charge q₀ feels force locally from E(r).',
        },
        {
          label: 'Electrostatic Field Energy Density',
          latex: 'u_E = \\frac{1}{2}\\varepsilon_0 |\\vec{E}|^2',
          context: 'Energy per unit volume stored directly inside electric fields in vacuum.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Source charge +Q modifies surrounding space with concentric field rings and vectors E(r); distant probe +q₀ responds locally to E right at its own coordinate.',
      diagram: {
        kind: 'em-ef-concept',
        caption: 'Source charge +Q generates local field E(r), which exerts force F = q₀E on test probe +q₀.',
      },
    },
    workedExample: {
      title: 'Why Electric Fields Resolve Relativistic Causality',
      problem:
        'Suppose source charge $Q$ suddenly shifts position by $1.0\\text{ m}$, while a detector sits $300\\text{ m}$ away. Does the detector force change instantaneously?',
      given: ['d = 300 m', 'c = 3.0 × 10⁸ m/s'],
      steps: [
        {
          explanation: 'A field disturbance travels outward at the speed of light $c$.',
          math: '\\Delta t = \\frac{d}{c} = \\frac{300}{3.0\\times 10^8} = 1.0\\times 10^{-6}\\text{ s} = 1.0\\,\\mu\\text{s}',
        },
      ],
      answer: 'No; the force changes 1.0 μs later as the updated electromagnetic field arrives.',
    },
    simulationId: 'em-ef-point-superposition',
    checkYourUnderstanding: {
      prompt: 'If a test charge $q_0$ is removed from point $P$ in empty space while all source charges stay fixed, what happens to the electric field $\\vec{E}(P)$?',
      options: [
        'It remains completely unchanged; the field exists independently of any test probe',
        'It immediately drops to zero at point $P$',
        'It flips direction to point opposite the missing probe',
        'It doubles in strength',
      ],
      correctIndex: 0,
      explanation: 'Electric field $\\vec{E}(P)$ depends solely on source charges and position $P$, not on whether a test charge happens to be placed there.',
    },
    keywords: ['electric field', 'faraday', 'local interaction', 'energy density', '4.1'],
  },
  {
    id: 'em-ef-intensity',
    chapterId: 'em-electric-field',
    order: 2,
    sectionNumber: '4.2',
    title: 'Electric field intensity',
    shortDescription:
      'Define electric field intensity $\\vec{E}$ operationally as electrostatic force per unit positive test charge in the zero-perturbation limit $q_0 \\to 0$.',
    conceptIntro:
      'Electric field intensity (or field strength) $\\vec{E}(\\vec{r})$ measures the electrostatic force exerted on a small stationary positive test charge $q_0$ divided by $q_0$. Taking the formal limit $q_0 \\to 0$ guarantees that the test probe does not disturb the source charges—especially on nearby conductors where a large probe would induce image polarization.',
    physicalInterpretation:
      'In SI units, electric field intensity carries units of newtons per coulomb ($\\text{N/C}$), identically equal to volts per meter ($\\text{V/m}$). Positive probes accelerate parallel to $\\vec{E}$, whereas negative charges (such as electrons) accelerate opposite to $\\vec{E}$.',
    mathematicalFormulation: {
      summary: 'Operational limit definition and vector force-to-field conversion:',
      equations: [
        {
          label: 'Operational Definition',
          latex: '\\vec{E}(\\vec{r}) = \\lim_{q_0 \\to 0} \\frac{\\vec{F}(\\vec{r})}{q_0}',
          context: 'Vanishing test charge prevents distorting surrounding source charge distributions.',
        },
        {
          label: 'Unit Equivalence & Charge Force',
          latex: '1\\,\\frac{\\text{N}}{\\text{C}} = 1\\,\\frac{\\text{V}}{\\text{m}}, \\qquad \\vec{a} = \\frac{q\\vec{E}}{m}',
          context: 'Particle acceleration equals charge-to-mass ratio times local field intensity.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Side-by-side comparison showing a positive probe pushed parallel to E and a negative probe pulled opposite to E within the same field.',
      diagram: {
        kind: 'em-ef-intensity',
        caption: 'Force direction relative to E flips sign when test charge changes from +q₀ to −q₀.',
      },
    },
    workedExample: {
      title: 'Electron Acceleration in a Uniform Field',
      problem:
        'A uniform vertical electric field $\\vec{E} = -4.0\\times 10^3\\,\\hat{y}\\text{ N/C}$ acts on an electron ($q = -1.602\\times 10^{-19}\\text{ C}$, $m_e = 9.11\\times 10^{-31}\\text{ kg}$). Find its acceleration.',
      given: ['E_y = −4000 N/C', 'q = −1.602 × 10⁻¹⁹ C', 'm_e = 9.11 × 10⁻³¹ kg'],
      steps: [
        {
          explanation: 'Multiply signed charge by signed field component to obtain net upward force.',
          math: 'F_y = q E_y = (-1.602\\times 10^{-19})(-4000) = +6.408\\times 10^{-16}\\text{ N}',
        },
        {
          explanation: 'Divide by electron mass using Newton’s second law.',
          math: 'a_y = \\frac{F_y}{m_e} = \\frac{6.408\\times 10^{-16}}{9.11\\times 10^{-31}} \\approx +7.03\\times 10^{14}\\text{ m/s}^2',
        },
      ],
      answer: '+7.03 × 10¹⁴ m/s² along +ŷ (upward).',
    },
    simulationId: 'em-ef-point-superposition',
    checkYourUnderstanding: {
      prompt: 'Why is the limit $q_0 \\to 0$ included in the rigorous definition $\\vec{E} = \\lim_{q_0 \\to 0}(\\vec{F}/q_0)$?',
      options: [
        'So the test probe itself does not polarize or shift the source charges whose field is being measured',
        'Because electric charge cannot exceed $1\\text{ C}$',
        'Because forces vanish when $q_0$ is finite',
        'To make SI units cancel into meters',
      ],
      correctIndex: 0,
      explanation: 'A large test charge pushes nearby conductors and alters the original charge configuration; taking $q_0 \\to 0$ isolates the unperturbed field.',
    },
    keywords: ['electric field intensity', 'test charge', 'N/C', 'V/m', '4.2'],
  },
  {
    id: 'em-ef-point-charge',
    chapterId: 'em-electric-field',
    order: 3,
    sectionNumber: '4.3',
    title: 'Electric field due to a point charge',
    shortDescription:
      'Derive the inverse-square radial vector field $\\vec{E}(\\vec{r}) = \\frac{k_e q}{r^2}\\hat{r}$ pointing outward from positive charges and inward toward negative charges.',
    conceptIntro:
      'Dividing Coulomb’s pairwise force $\\vec{F} = \\frac{k_e q q_0}{r^2}\\hat{r}$ by test charge $q_0$ isolates the single point-charge electric field. Its magnitude decreases smoothly as $1/r^2$ in three-dimensional space, while its direction lies strictly along the radial separation vector between the source charge $q$ and field evaluation point $\\vec{r}$.',
    physicalInterpretation:
      'Positive point charges act as radial field sources (diverging outward along $+\\hat{r}$), whereas negative point charges act as radial field sinks (converging inward along $-\\hat{r}$). Writing $\\vec{r} - \\vec{r}_s$ explicitly keeps signs automatic in any coordinate system.',
    mathematicalFormulation: {
      summary: 'Radial point-charge electric field in scalar magnitude and general 3D vector form:',
      equations: [
        {
          label: 'Point-Charge Field (Origin Source)',
          latex: '\\vec{E}(\\vec{r}) = \\frac{1}{4\\pi\\varepsilon_0}\\frac{q}{r^2}\\hat{r} = \\frac{k_e q}{r^2}\\hat{r}',
          context: 'Outward along +r̂ for q > 0; inward along −r̂ for q < 0.',
        },
        {
          label: 'Shifted Source Position',
          latex: '\\vec{E}(\\vec{r}) = \\frac{k_e q\\,(\\vec{r} - \\vec{r}_s)}{|\\vec{r} - \\vec{r}_s|^3}',
          context: 'Cubic denominator accounts for unit-vector normalization (r − r_s)/|r − r_s|.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Radial arrows diverging from +q alongside an inverse-square |E| versus r decay plot showing how doubling distance cuts field strength to one-quarter.',
      diagram: {
        kind: 'em-ef-point-charge',
        caption: 'Isotropic radial field vectors around +q paired with 1/r² radial attenuation curve.',
      },
    },
    workedExample: {
      title: 'Vector Field from an Off-Origin Negative Charge',
      problem:
        'Point charge $q = -5.0\\text{ }\\mu\\text{C}$ is fixed at $\\vec{r}_s = (1.0, 2.0)\\text{ m}$. Find $\\vec{E}$ at $P = (4.0, -2.0)\\text{ m}$.',
      given: ['q = −5.0 × 10⁻⁶ C', 'r_s = (1.0, 2.0) m', 'r = (4.0, −2.0) m'],
      steps: [
        {
          explanation: 'Compute displacement vector $\\Delta\\vec{r} = \\vec{r} - \\vec{r}_s$ and distance $r$.',
          math: '\\Delta\\vec{r} = (3.0, -4.0)\\text{ m}, \\qquad r = \\sqrt{3^2 + (-4)^2} = 5.0\\text{ m}',
        },
        {
          explanation: 'Apply the vector inverse-cube formula.',
          math: '\\vec{E} = \\frac{(8.99\\times 10^9)(-5.0\\times 10^{-6})(3.0\\hat{x} - 4.0\\hat{y})}{5.0^3} = (-1079\\hat{x} + 1438\\hat{y})\\text{ N/C}',
        },
      ],
      answer: 'E = −1079 x̂ + 1438 ŷ N/C (|E| = 1798 N/C pointing back toward q).',
    },
    simulationId: 'em-ef-point-superposition',
    checkYourUnderstanding: {
      prompt: 'If the distance from a single isolated point charge increases from $r = 2.0\\text{ m}$ to $r = 6.0\\text{ m}$, by what factor does $|\\vec{E}|$ change?',
      options: [
        'It shrinks by a factor of $1/9$',
        'It shrinks by a factor of $1/3$',
        'It grows by a factor of $3$',
        'It shrinks by a factor of $1/27$',
      ],
      correctIndex: 0,
      explanation: 'Because $E \\propto 1/r^2$, tripling $r$ reduces field magnitude by $3^2 = 9$.',
    },
    keywords: ['point charge', 'inverse square law', 'radial field', '4.3'],
  },
  {
    id: 'em-ef-multiple-charges',
    chapterId: 'em-electric-field',
    order: 4,
    sectionNumber: '4.4',
    title: 'Electric field due to multiple charges',
    shortDescription:
      'Construct resultant fields around assemblies of discrete point charges by tracking vector contributions from every individual source.',
    conceptIntro:
      'Real physical systems—such as ionic crystals, water molecules, or capacitor electrodes—contain multiple charges rather than a single source. At every observation point $P$, each source $q_i$ establishes its own vector contribution $\\vec{E}_i(P)$ directed radially from $q_i$ to $P$ as if no other charges existed.',
    physicalInterpretation:
      'Opposite-sign charges can cancel one component while reinforcing another, whereas same-sign charges create zero-field null points (stagnation points) between them where opposing pushes balance exactly.',
    mathematicalFormulation: {
      summary: 'Component-wise discrete assembly summation over N point sources:',
      equations: [
        {
          label: 'Discrete Multi-Charge Vector Field',
          latex: '{\\small \\begin{aligned} \\vec{E}(P) &= \\sum_{i=1}^N \\frac{k_e q_i (\\vec{r}_P - \\vec{r}_i)}{|\\vec{r}_P - \\vec{r}_i|^3} \\\\ E_x &= \\sum_{i=1}^N E_{i,x}, \\quad E_y = \\sum_{i=1}^N E_{i,y} \\end{aligned}}',
          context: 'Evaluate x and y components separately before computing net magnitude and angle.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Point +q₁ and −q₂ emit independent field vectors E₁ and E₂ at evaluation point P, adding tail-to-tip into resultant E_net.',
      diagram: {
        kind: 'em-ef-multiple-charges',
        caption: 'Pairwise fields E₁ (from +q₁) and E₂ (toward −q₂) add vectorially at point P.',
      },
    },
    workedExample: {
      title: 'Null Point Between Two Unequal Positive Charges',
      problem:
        'Charges $q_1 = +4.0\\text{ }\\mu\\text{C}$ at $x = 0$ and $q_2 = +9.0\\text{ }\\mu\\text{C}$ at $x = 5.0\\text{ m}$ lie along the $x$-axis. Where between them is $\\vec{E} = \\vec{0}$?',
      given: ['q₁ = +4 μC at x = 0', 'q₂ = +9 μC at x = 5.0 m'],
      steps: [
        {
          explanation: 'Equate magnitudes of opposing rightward $E_1$ and leftward $E_2$ at position $x \\in (0, 5)$.',
          math: '\\frac{k_e (4)}{x^2} = \\frac{k_e (9)}{(5 - x)^2} \\implies \\frac{2}{x} = \\frac{3}{5 - x}',
        },
        {
          explanation: 'Solve linearly for $x$.',
          math: '3x = 10 - 2x \\implies 5x = 10 \\implies x = 2.0\\text{ m}',
        },
      ],
      answer: 'x = 2.0 m from q₁ (closer to the weaker +4 μC charge).',
    },
    simulationId: 'em-ef-point-superposition',
    checkYourUnderstanding: {
      prompt: 'For $q_1 = +1\\text{ }\\mu\\text{C}$ at $x = 0$ and $q_2 = -4\\text{ }\\mu\\text{C}$ at $x = 1.0\\text{ m}$, in which region can $\\vec{E} = \\vec{0}$ occur?',
      options: [
        'To the left of $q_1$ ($x < 0$), closer to the smaller-magnitude charge',
        'Between $q_1$ and $q_2$ ($0 < x < 1.0\\text{ m}$)',
        'To the right of $q_2$ ($x > 1.0\\text{ m}$)',
        'Only at $x = 0.5\\text{ m}$',
      ],
      correctIndex: 0,
      explanation: 'Between opposite charges, both fields point right (cannot cancel). Cancellation requires being outside and closer to smaller $|q_1| = 1\\text{ }\\mu\\text{C}$.',
    },
    keywords: ['multiple charges', 'null point', 'vector components', '4.4'],
  },
  {
    id: 'em-ef-superposition',
    chapterId: 'em-electric-field',
    order: 5,
    sectionNumber: '4.5',
    title: 'Superposition of electric fields',
    shortDescription:
      'Apply the linearity of Maxwell’s equations so total electric field equals the exact vector sum of individual source fields.',
    conceptIntro:
      'Because classical electrodynamics is linear in vacuum (no photon-photon scattering at ordinary field strengths), the presence of a second charge never alters the electric field generated by a first charge. Consequently, the principle of superposition guarantees that the net field of any system is strictly the linear vector sum $\\vec{E} = \\sum_i \\vec{E}_i$.',
    physicalInterpretation:
      'Superposition unlocks both symmetry shortcuts (canceling transverse components on bisectors before integrating) and decomposition into simple building blocks such as opposing sheets, dipoles, or cavity cutouts.',
    mathematicalFormulation: {
      summary: 'Linear vector operator property and positive/negative cavity subtraction:',
      equations: [
        {
          label: 'Linear Superposition Principle',
          latex: '\\vec{E}_{\\text{tot}}(\\vec{r}; q_1, \\dots, q_N) = \\sum_{i=1}^N \\vec{E}_i(\\vec{r}; q_i)',
          context: 'Allows breaking complex bodies into summed or subtracted symmetric shapes.',
        },
        {
          label: 'Cavity Subtraction Shortcut',
          latex: '\\vec{E}_{\\text{with cavity}} = \\vec{E}_{\\text{solid}}(+\\rho) + \\vec{E}_{\\text{cavity}}(-\\rho)',
          context: 'Model a spherical hole inside uniform charge as solid +ρ plus overlapping −ρ.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Symmetric +q pair cancels vertical components E₁y + E₂y = 0 along the horizontal bisector while doubling horizontal field along +x.',
      diagram: {
        kind: 'em-ef-superposition',
        caption: 'Equal +q charges cancel vertical field components on the symmetry axis, doubling Eₓ.',
      },
    },
    workedExample: {
      title: 'Off-Center Spherical Cavity Field by Superposition',
      problem:
        'A solid sphere of uniform charge density $+\\rho$ has a spherical cavity of radius $b$ centered at offset $\\vec{d}$ from the sphere center. Find the constant electric field inside the cavity.',
      given: ['Solid field inside = ρr/(3ε₀)', 'Overlap cavity density = −ρ centered at d'],
      steps: [
        {
          explanation: 'Write the solid-sphere field at position $\\vec{r}$ relative to the main center.',
          math: '\\vec{E}_{\\text{solid}} = \\frac{\\rho}{3\\varepsilon_0}\\vec{r}',
        },
        {
          explanation: 'Add an equal-and-opposite sphere $-\\rho$ centered at $\\vec{d}$ (position $\\vec{r}-\\vec{d}$).',
          math: '\\vec{E}_{\\text{cav}} = \\frac{\\rho}{3\\varepsilon_0}\\vec{r} - \\frac{\\rho}{3\\varepsilon_0}(\\vec{r} - \\vec{d}) = \\frac{\\rho\\vec{d}}{3\\varepsilon_0}',
        },
      ],
      answer: 'Uniform vector field ρd/(3ε₀) everywhere inside the spherical cavity!',
    },
    simulationId: 'em-ef-point-superposition',
    checkYourUnderstanding: {
      prompt: 'How do we model the electric field inside a hollow cylindrical or spherical cavity bored out of a uniformly charged insulator ($+\\rho$)?',
      options: [
        'Superpose the full solid insulator ($+\\rho$) with an overlapping shape filled with negative density ($-\\rho$) at the cavity location',
        'Assume the field inside any cavity is zero regardless of symmetry',
        'Multiply the solid field by the cavity radius squared',
        'Add scalar magnitudes without vector signs',
      ],
      correctIndex: 0,
      explanation: 'Linear superposition allows subtracting a hole cleanly by adding an overlapping $-\\rho$ region.',
    },
    keywords: ['superposition', 'linearity', 'cavity', 'symmetry', '4.5'],
  },
  {
    id: 'em-ef-continuous-dist',
    chapterId: 'em-electric-field',
    order: 6,
    sectionNumber: '4.6',
    title: 'Electric field of continuous charge distributions',
    shortDescription:
      'Bridge discrete point-charge sums to smooth calculus integrals over linear ($\\lambda$), surface ($\\sigma$), and volume ($\\rho$) charge densities.',
    conceptIntro:
      'Macroscopic charged rods, plates, and spheres hold trillions of elementary charges spaced nanometers apart. On centimeter scales we treat the charge as smoothly smeared with line density $\\lambda = dq/dl$, surface density $\\sigma = dq/dA$, or volume density $\\rho = dq/dV$, converting summation $\\sum$ into a vector integral $\\int d\\vec{E}$.',
    physicalInterpretation:
      'Crucially, because $d\\vec{E}$ is a vector whose direction varies across the charge body, one must resolve components $dE_x, dE_y, dE_z$ BEFORE integrating—never integrate scalar $|dE|$ directly unless every element pushes in the exact same direction.',
    mathematicalFormulation: {
      summary: 'Differential Coulomb field integrals across 1D, 2D, and 3D continuous densities:',
      equations: [
        {
          label: 'General Continuous Field Integral',
          latex: '\\vec{E}(\\vec{r}) = \\frac{1}{4\\pi\\varepsilon_0} \\int \\frac{\\vec{r} - \\vec{r}\'}{|\\vec{r} - \\vec{r}\'|^3}\\,dq',
          context: 'Always resolve vector components (r − r′) before integrating dq.',
        },
        {
          label: 'Three Charge Density Elements',
          latex: 'dq = \\lambda\\,dl \\;\\;(\\text{1D}), \\quad dq = \\sigma\\,dA \\;\\;(\\text{2D}), \\quad dq = \\rho\\,dV \\;\\;(\\text{3D})',
          context: 'Choose λ (C/m), σ (C/m²), or ρ (C/m³) matching geometry dimensionality.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Differential source element dq at r′ inside a continuous body emits field increment dE toward evaluation point r along separation r − r′.',
      diagram: {
        kind: 'em-ef-continuous-dist',
        caption: 'Integrating differential elements dq = λ dl, σ dA, or ρ dV vectorially over the source domain.',
      },
    },
    workedExample: {
      title: 'Setting Up Non-Uniform Rod Charge Total Q',
      problem:
        'A rod of length $L = 2.0\\text{ m}$ lies on $x \\in [0, L]$ with linearly increasing density $\\lambda(x) = \\alpha x$, where $\\alpha = 3.0\\text{ }\\mu\\text{C/m}^2$. Find total charge $Q$.',
      given: ['λ(x) = αx', 'α = 3.0 μC/m²', 'L = 2.0 m'],
      steps: [
        {
          explanation: 'Integrate $dq = \\lambda(x)\\,dx$ across the rod domain.',
          math: 'Q = \\int_0^L \\alpha x\\,dx = \\left[\\frac{1}{2}\\alpha x^2\\right]_0^{2.0} = 0.5(3.0)(4.0) = 6.0\\text{ }\\mu\\text{C}',
        },
      ],
      answer: 'Total charge Q = 6.0 μC.',
    },
    simulationId: 'em-ef-continuous-distributions',
    checkYourUnderstanding: {
      prompt: 'What is the essential mistake if a student computes $|\\vec{E}|$ by integrating $\\int k_e\\,dq/r^2$ directly along a finite charged rod?',
      options: [
        'Scalar integration ignores changing vector directions of $d\\vec{E}$ from different segments, failing to capture component cancellation',
        'Coulomb’s constant $k_e$ depends on length $L$',
        'Charge density $\\lambda$ only applies to hollow spheres',
        'Integrals cannot be evaluated on open intervals',
      ],
      correctIndex: 0,
      explanation: 'Each slice pushes at a different angle; components must be resolved into unit vectors before integrating.',
    },
    keywords: ['continuous charge', 'lambda', 'sigma', 'rho', 'vector integral', '4.6'],
  },
  {
    id: 'em-ef-charged-rod',
    chapterId: 'em-electric-field',
    order: 7,
    sectionNumber: '4.7',
    title: 'Electric field of a uniformly charged rod',
    shortDescription:
      'Integrate differential slices along a finite uniform rod to obtain exact bisector and end-axis electric fields and verify point vs. line limits.',
    conceptIntro:
      'Consider a thin uniform rod of length $L$ and total charge $Q = \\lambda L$ placed along $[-L/2, +L/2]$. At any point $(0, y)$ on its perpendicular bisector, symmetric slices at $+x$ and $-x$ produce equal and opposite horizontal $dE_x$ components that cancel identically, leaving pure vertical $E_y$. Along the rod’s axis outside an end ($x > L/2$), every slice pushes in the same direction.',
    physicalInterpretation:
      'Far from the rod ($y \\gg L$), $\\sqrt{y^2 + (L/2)^2} \\approx y$ recovers the point-charge law $E \\approx k_e Q / y^2$. Very close to the midpoint ($y \\ll L$), $\\sqrt{y^2 + (L/2)^2} \\approx L/2$ recovers the infinite-line law $E \\approx 2k_e\\lambda / y$.',
    mathematicalFormulation: {
      summary: 'Closed-form perpendicular bisector and collinear axis formulas for a uniform finite rod:',
      equations: [
        {
          label: 'Perpendicular Bisector (0, y)',
          latex: 'E_y = \\frac{k_e Q}{y\\sqrt{y^2 + (L/2)^2}} = \\frac{2k_e \\lambda}{y}\\frac{L/2}{\\sqrt{y^2 + (L/2)^2}}',
          context: 'Bridges short-range λ/(2πε₀y) and far-field point-charge k_e Q/y² limits.',
        },
        {
          label: 'Collinear Axis Outside End (x > L/2)',
          latex: 'E_x = \\frac{k_e Q}{x^2 - (L/2)^2} = \\frac{k_e Q}{(x - L/2)(x + L/2)}',
          context: 'Geometric mean of distances to near and far ends replaces r².',
        },
      ],
    },
    visualExplanation: {
      description:
        'Symmetric slices at −x and +x along a horizontal rod cancel horizontal dE_x at (0, y), leaving pure vertical E_y.',
      diagram: {
        kind: 'em-ef-charged-rod',
        caption: 'Symmetric rod pairs −x and +x cancel horizontal dEₓ on the perpendicular bisector.',
      },
    },
    workedExample: {
      title: 'Bisector vs. End-Axis Field of a 2 m Rod',
      problem:
        'A uniform rod of length $L = 2.0\\text{ m}$ carries $Q = +10\\text{ }\\mu\\text{C}$. Find $E_y$ at $(0, 1.0)\\text{ m}$ on its bisector.',
      given: ['L = 2.0 m (L/2 = 1.0 m)', 'Q = +10 μC', 'y = 1.0 m'],
      steps: [
        {
          explanation: 'Substitute directly into the perpendicular bisector formula.',
          math: 'E_y = \\frac{(8.99\\times 10^9)(10\\times 10^{-6})}{1.0\\sqrt{1.0^2 + 1.0^2}} = \\frac{8.99\\times 10^4}{\\sqrt{2}} \\approx 6.36\\times 10^4\\text{ N/C}',
        },
      ],
      answer: 'E_y = 63.6 kN/C upward along +ŷ.',
    },
    simulationId: 'em-ef-continuous-distributions',
    checkYourUnderstanding: {
      prompt: 'For a finite uniform rod of length $L$ and total charge $Q$, what does the bisector field $E_y$ simplify to when distance $y \\gg L$?',
      options: [
        '$k_e Q / y^2$ (behaves like a point charge $Q$)',
        '$2k_e \\lambda / y$ (infinite line limit)',
        'Zero because opposite halves cancel at infinity faster than $1/y^2$',
        'Constant independent of $y$',
      ],
      correctIndex: 0,
      explanation: 'At $y \\gg L$, $\\sqrt{y^2+(L/2)^2} \\to y$, reducing the rod formula cleanly to $k_e Q / y^2$.',
    },
    keywords: ['charged rod', 'bisector', 'line charge', 'finite rod', '4.7'],
  },
  {
    id: 'em-ef-circular-ring',
    chapterId: 'em-electric-field',
    order: 8,
    sectionNumber: '4.8',
    title: 'Electric field of a circular ring',
    shortDescription:
      'Analyze the axial electric field of a uniformly charged ring of radius $R$, locating its center zero and off-center peak at $|z| = R/\\sqrt{2}$.',
    conceptIntro:
      'Every arc element $dq$ around a circular ring of radius $R$ sits at identical slant distance $r = \\sqrt{R^2 + z^2}$ from an axial point $(0, 0, z)$. By azimuthal symmetry around the axis, all radial components perpendicular to the $z$-axis cancel in opposite pairs, while axial projections $\\cos\\alpha = z / \\sqrt{R^2+z^2}$ add directly.',
    physicalInterpretation:
      'At the ring center ($z = 0$), opposing arc elements pull in exact opposition so $E_z(0) = 0$. Moving along $+z$, the cosine projection factor initially increases the field until reaching a maximum at $z = R/\\sqrt{2}$, after which $1/r^2$ dilution takes over.',
    mathematicalFormulation: {
      summary: 'Closed-form axial ring field and calculus peak location:',
      equations: [
        {
          label: 'Axial Ring Electric Field',
          latex: 'E_z(z) = \\frac{k_e Q\\,z}{(R^2 + z^2)^{3/2}}',
          context: 'Zero at z = 0; reverses sign across z = 0; decays as k_e Q/z² when |z| ≫ R.',
        },
        {
          label: 'Peak Axial Field Location',
          latex: '\\frac{dE_z}{dz} = 0 \\implies z_{\\text{peak}} = \\pm\\frac{R}{\\sqrt{2}} \\approx \\pm 0.707 R',
          context: 'Maximum field magnitude equals k_e Q / (3√3 R² / 2) ≈ 0.385 k_e Q / R².',
        },
      ],
    },
    visualExplanation: {
      description:
        'Ring of radius R creates slanted dE vectors from top and bottom arcs whose transverse pieces cancel, leaving net axial E_z peaking at z = R/√2.',
      diagram: {
        kind: 'em-ef-circular-ring',
        caption: 'Axial ring symmetry cancels perpendicular components and maximizes E_z at z = R/√2.',
      },
    },
    workedExample: {
      title: 'Maximum Electric Field Along a Ring Axis',
      problem:
        'A ring of radius $R = 0.50\\text{ m}$ carries $Q = +4.0\\text{ }\\mu\\text{C}$. Find $z_{\\text{peak}}$ and the maximum axial field $E_{\\max}$.',
      given: ['R = 0.50 m', 'Q = +4.0 μC'],
      steps: [
        {
          explanation: 'Locate the positive-axis field maximum.',
          math: 'z_{\\text{peak}} = \\frac{R}{\\sqrt{2}} = \\frac{0.50}{1.4142} \\approx 0.354\\text{ m}',
        },
        {
          explanation: 'Evaluate $E_z(z_{\\text{peak}})$ using $R^2 + z_{\\text{peak}}^2 = \\frac{3}{2}R^2$.',
          math: 'E_{\\max} = \\frac{2\\,k_e Q}{3\\sqrt{3}\\,R^2} = \\frac{2(8.99\\times 10^9)(4\\times 10^{-6})}{3\\sqrt{3}(0.25)} \\approx 55.4\\text{ kN/C}',
        },
      ],
      answer: 'z_peak = 0.354 m with E_max = 55.4 kN/C.',
    },
    simulationId: 'em-ef-continuous-distributions',
    checkYourUnderstanding: {
      prompt: 'If an electron ($q < 0$) is placed on the axis of a positively charged ring ($Q > 0$) slightly displaced to $z \\ll R$, how does it move?',
      options: [
        'It undergoes simple harmonic oscillation back and forth through the ring center $z = 0$',
        'It escapes to infinity monotonically',
        'It remains stationary because the ring is hollow',
        'It accelerates radially outward into the ring',
      ],
      correctIndex: 0,
      explanation: 'For $|z| \\ll R$, $E_z \\approx k_e Q z / R^3$, exerting a linear Hooke-like restoring force $F_z = -k_{\\text{eff}} z$ on negative charges.',
    },
    keywords: ['charged ring', 'axial field', 'maximum field', 'harmonic oscillation', '4.8'],
  },
  {
    id: 'em-ef-charged-disk',
    chapterId: 'em-electric-field',
    order: 9,
    sectionNumber: '4.9',
    title: 'Electric field of a uniformly charged disk',
    shortDescription:
      'Build a flat uniformly charged disk out of concentric rings to bridge close-range plane-sheet behavior and long-range point-charge decay.',
    conceptIntro:
      'Decomposing a flat circular disk of radius $R$ and uniform surface charge density $\\sigma = Q/(\\pi R^2)$ into concentric thin rings of radius $r\'$ and charge $dq = \\sigma(2\\pi r\'\\,dr\')$ lets us reuse the ring formula directly. Integrating $r\'$ from $0$ to $R$ produces a clean closed-form expression along the symmetry axis $z$.',
    physicalInterpretation:
      'Just above the disk ($|z| \\ll R$), the disk looks infinitely wide and produces the constant sheet field $E_z \\approx \\sigma/(2\\varepsilon_0)$. Far away ($|z| \\gg R$), binomial expansion of $1 - z/\\sqrt{R^2+z^2} \\approx R^2/(2z^2)$ smoothly recovers the point-charge field $k_e Q/z^2$.',
    mathematicalFormulation: {
      summary: 'Ring-integral construction of the exact axial charged disk field:',
      equations: [
        {
          label: 'Concentric Ring Sum to Disk Field',
          latex: 'E_z(z) = \\int_0^R \\frac{k_e z\\,(2\\pi\\sigma r\'\\,dr\')}{(r\'^2 + z^2)^{3/2}} = \\frac{\\sigma}{2\\varepsilon_0}\\operatorname{sgn}(z)\\!\\left(1 - \\frac{|z|}{\\sqrt{R^2 + z^2}}\\right)',
          context: 'Discontinuous sign jump ΔE_z = σ/ε₀ across the charged disk surface z = 0.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Flat disk of radius R partitioned into concentric rings dq = σ 2πr dr integrating along the central z-axis.',
      diagram: {
        kind: 'em-ef-charged-disk',
        caption: 'Integrating concentric charged rings over r′ ∈ [0, R] yields the finite disk electric field.',
      },
    },
    workedExample: {
      title: 'Fraction of Infinite-Sheet Field Near a Disk',
      problem:
        'At what axial distance $z > 0$ from a charged disk of radius $R$ does the electric field drop to half its surface value $\\sigma / (2\\varepsilon_0)$?',
      given: ['E_z(z) = 0.5 × (σ / 2ε₀)'],
      steps: [
        {
          explanation: 'Equate $1 - z / \\sqrt{R^2 + z^2} = 0.5$.',
          math: '\\frac{z}{\\sqrt{R^2 + z^2}} = \\frac{1}{2} \\implies 4z^2 = R^2 + z^2 \\implies 3z^2 = R^2',
        },
        {
          explanation: 'Take the positive square root.',
          math: 'z = \\frac{R}{\\sqrt{3}} \\approx 0.577 R',
        },
      ],
      answer: 'At z = R / √3 ≈ 0.577 R, the field equals half the infinite-sheet limit.',
    },
    simulationId: 'em-ef-continuous-distributions',
    checkYourUnderstanding: {
      prompt: 'Across a charged flat disk ($\\sigma > 0$) in the $xy$-plane, what is the discontinuous jump $E_z(0^+) - E_z(0^-)$ as you cross from just below to just above the disk?',
      options: [
        '$\\sigma / \\varepsilon_0$',
        '$\\sigma / (2\\varepsilon_0)$',
        'Zero; the electric field is always continuous everywhere',
        '$2\\sigma / \\varepsilon_0$',
      ],
      correctIndex: 0,
      explanation: 'On top $E_z = +\\sigma/(2\\varepsilon_0)$ and underneath $E_z = -\\sigma/(2\\varepsilon_0)$, giving a net normal discontinuity of $\\sigma/\\varepsilon_0$.',
    },
    keywords: ['charged disk', 'surface density', 'concentric rings', '4.9'],
  },
  {
    id: 'em-ef-infinite-line',
    chapterId: 'em-electric-field',
    order: 10,
    sectionNumber: '4.10',
    title: 'Electric field of an infinite line charge',
    shortDescription:
      'Analyze cylindrical $1/r$ radial attenuation around a long line charge $\\lambda$, connecting the $L \\to \\infty$ rod integral and cylindrical symmetry.',
    conceptIntro:
      'When a straight wire with uniform linear charge density $\\lambda$ is much longer than the radial observation distance $r$, longitudinal components along the wire cancel completely for every pair of equidistant elements. By translational invariance along the wire and rotational symmetry around it, $\\vec{E}$ must point purely radially outward ($+\\hat{\\rho}$ for $\\lambda > 0$).',
    physicalInterpretation:
      'In 3D space around a 1D line, flux spreads across cylindrical circumferences $2\\pi r$ rather than spherical areas $4\\pi r^2$. Consequently, the electric field drops gently as $1/r$ rather than $1/r^2$.',
    mathematicalFormulation: {
      summary: 'Cylindrical radial electric field from infinite-rod limit or Gauss symmetry:',
      equations: [
        {
          label: 'Infinite Line Charge Field',
          latex: '\\vec{E}(r) = \\frac{\\lambda}{2\\pi\\varepsilon_0 r}\\hat{\\rho} = \\frac{2k_e \\lambda}{r}\\hat{\\rho}',
          context: 'Decays as 1/r with radial perpendicular distance r from the wire axis.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Long uniform wire +λ surrounded by a cylindrical surface with uniform radial electric field lines decaying as 1/r.',
      diagram: {
        kind: 'em-ef-infinite-line',
        caption: 'Infinite line charge produces purely radial field E = λ/(2πε₀r) spreading over cylindrical shells.',
      },
    },
    workedExample: {
      title: 'Radial Electric Field Near a Charged Transmission Line',
      problem:
        'A long straight wire carries $\\lambda = +6.0\\text{ nC/m}$. Find the electric field magnitude $r = 0.20\\text{ m}$ from the wire.',
      given: ['λ = +6.0 × 10⁻⁹ C/m', 'r = 0.20 m'],
      steps: [
        {
          explanation: 'Evaluate $E = 2k_e|\\lambda|/r$.',
          math: 'E = \\frac{2(8.99\\times 10^9)(6.0\\times 10^{-9})}{0.20} = 539.4\\text{ N/C}',
        },
      ],
      answer: 'E = 539 N/C radially outward from the wire.',
    },
    simulationId: 'em-ef-continuous-distributions',
    checkYourUnderstanding: {
      prompt: 'If the perpendicular radial distance from a very long straight charged wire doubles from $r$ to $2r$, how does the electric field strength change?',
      options: [
        'It drops to $1/2$ its previous value ($E \\propto 1/r$)',
        'It drops to $1/4$ its previous value ($E \\propto 1/r^2$)',
        'It remains constant independent of $r$',
        'It drops to $1/8$ its previous value',
      ],
      correctIndex: 0,
      explanation: 'Cylindrical geometry gives $E = \\lambda/(2\\pi\\varepsilon_0 r)$, scaling inversely with the first power of radial distance $r$.',
    },
    keywords: ['infinite line charge', 'linear density', 'cylindrical symmetry', '4.10'],
  },
  {
    id: 'em-ef-infinite-sheet',
    chapterId: 'em-electric-field',
    order: 11,
    sectionNumber: '4.11',
    title: 'Electric field of an infinite plane sheet',
    shortDescription:
      'Discover why an infinite flat sheet of uniform charge $\\sigma$ creates a completely uniform field $E = |\\sigma|/(2\\varepsilon_0)$ independent of distance.',
    conceptIntro:
      'Taking the large-radius limit $R \\to \\infty$ in the circular disk formula eliminates the geometric fraction $|z|/\\sqrt{R^2+z^2} \\to 0$, leaving a constant electric field perpendicular to the sheet on both sides. Remarkably, moving farther from an infinite sheet does not weaken the field at all.',
    physicalInterpretation:
      'Why does the field stay constant with distance $z$? Moving away increases $1/r^2$ attenuation per patch, but simultaneously expands the solid-angle circle of sheet area pushing straight along the normal ($r \\propto z$, area $\\propto z^2$), so $z^2 / z^2$ cancels identically! Superposing two oppositely charged parallel sheets ($+\\sigma, -\\sigma$) creates $E = \\sigma/\\varepsilon_0$ between capacitor plates and zero outside.',
    mathematicalFormulation: {
      summary: 'Single infinite insulating sheet vs. parallel-plate capacitor superposition:',
      equations: [
        {
          label: 'Single Infinite Sheet',
          latex: '\\vec{E} = \\frac{\\sigma}{2\\varepsilon_0}\\operatorname{sgn}(z)\\hat{z}',
          context: 'Constant perpendicular field pointing away from +σ (or toward −σ) on both sides.',
        },
        {
          label: 'Two Oppositely Charged Parallel Sheets',
          latex: 'E_{\\text{between}} = \\frac{\\sigma}{2\\varepsilon_0} + \\frac{\\sigma}{2\\varepsilon_0} = \\frac{\\sigma}{\\varepsilon_0}, \\qquad E_{\\text{outside}} = 0',
          context: 'Foundation of parallel-plate capacitors.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Flat sheet with uniform surface charge +σ radiating parallel, equidistant field arrows E = σ/(2ε₀) in both +z and −z directions.',
      diagram: {
        kind: 'em-ef-infinite-sheet',
        caption: 'Infinite plane sheet generates uniform perpendicular field E = σ/(2ε₀) independent of distance.',
      },
    },
    workedExample: {
      title: 'Two Parallel Sheets with Unequal Surface Densities',
      problem:
        'Infinite parallel sheets carry $\\sigma_1 = +6.0\\text{ nC/m}^2$ at $x = 0$ and $\\sigma_2 = -2.0\\text{ nC/m}^2$ at $x = 1.0\\text{ m}$. Find $E_x$ between them ($0 < x < 1.0\\text{ m}$).',
      given: ['σ₁ = +6.0 nC/m²', 'σ₂ = −2.0 nC/m²', 'ε₀ = 8.854 × 10⁻¹²'],
      steps: [
        {
          explanation: 'In the gap, sheet 1 pushes right ($+\\hat{x}$) and negative sheet 2 pulls right ($+\\hat{x}$).',
          math: 'E_x = \\frac{|\\sigma_1|}{2\\varepsilon_0} + \\frac{|\\sigma_2|}{2\\varepsilon_0} = \\frac{(6.0 + 2.0)\\times 10^{-9}}{2(8.854\\times 10^{-12})} \\approx 452\\text{ N/C}',
        },
      ],
      answer: 'E = +452 N/C x̂ inside the gap (and +226 N/C x̂ outside to the right).',
    },
    simulationId: 'em-ef-continuous-distributions',
    checkYourUnderstanding: {
      prompt: 'If a charged parallel-plate capacitor has surface densities $+\\sigma$ on the left plate and $-\\sigma$ on the right plate, what is the field magnitude outside both plates?',
      options: [
        'Zero, because the two equal fields point in opposite directions and cancel outside the plates',
        '$\\sigma / \\varepsilon_0$',
        '$\\sigma / (2\\varepsilon_0)$',
        'It grows linearly with distance',
      ],
      correctIndex: 0,
      explanation: 'Outside the plates, $+\\sigma$ pushes outward while $-\\sigma$ pulls inward with identical magnitude $\\sigma/(2\\varepsilon_0)$, yielding zero net field.',
    },
    keywords: ['infinite sheet', 'plane charge', 'parallel plates', 'uniform field', '4.11'],
  },
  {
    id: 'em-ef-spherical-dist',
    chapterId: 'em-electric-field',
    order: 12,
    sectionNumber: '4.12',
    title: 'Electric field of spherical charge distributions',
    shortDescription:
      'Contrast Newton–Gauss Shell Theorem inside and outside hollow spherical shells versus uniformly filled insulating spheres.',
    conceptIntro:
      'Spherical symmetry yields two landmark electrostatic results. First, any spherically symmetric charge shell acts completely like a point charge $Q$ at the center for all exterior points $r > R$, while producing zero electric field everywhere inside the hollow cavity ($r < R$). Second, inside a uniformly charged insulating solid sphere ($\\rho = \\text{const}$), only the enclosed interior sphere of radius $r$ contributes ($Q_{\\text{enc}} = Q(r/R)^3$), making $E(r)$ grow linearly from zero at the center.',
    physicalInterpretation:
      'Why does the hollow shell vanish everywhere inside—even near the inner wall? The tiny close patch of wall directly in front scales as area $\\propto d_1^2$, precisely canceling the $1/d_1^2$ Coulomb factor against the huge opposite wall cap scaling as $d_2^2 / d_2^2$.',
    mathematicalFormulation: {
      summary: 'Piecewise radial fields for spherical shells and uniform solid spheres:',
      equations: [
        {
          label: 'Hollow Spherical Shell (Radius R, Charge Q)',
          latex: 'E_{\\text{shell}}(r) = \\begin{cases} 0 & r < R \\\\ \\dfrac{k_e Q}{r^2} & r > R \\end{cases}',
          context: 'Identical to a conducting sphere at electrostatic equilibrium.',
        },
        {
          label: 'Uniform Solid Sphere (Volume Density ρ)',
          latex: 'E_{\\text{solid}}(r) = \\begin{cases} \\dfrac{k_e Q\\,r}{R^3} = \\dfrac{\\rho r}{3\\varepsilon_0} & r \\le R \\\\ \\dfrac{k_e Q}{r^2} & r \\ge R \\end{cases}',
          context: 'Continuous linear ramp inside, peaking at surface r = R.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Cross-section of spherical radius R paired with E(r) vs r graph showing linear growth for solid spheres vs flat zero inside hollow shells.',
      diagram: {
        kind: 'em-ef-spherical-dist',
        caption: 'Solid uniform sphere ramps linearly E ∝ r inside R, whereas a hollow shell has E = 0 inside R.',
      },
    },
    workedExample: {
      title: 'Radial Profile Inside vs. Outside a Charged Insulating Sphere',
      problem:
        'A solid plastic sphere of radius $R = 0.40\\text{ m}$ carries uniform charge $Q = +8.0\\text{ }\\mu\\text{C}$. Compare $E$ at $r_1 = 0.10\\text{ m}$ and $r_2 = 0.80\\text{ m}$.',
      given: ['R = 0.40 m', 'Q = +8.0 μC', 'r₁ = 0.10 m', 'r₂ = 0.80 m'],
      steps: [
        {
          explanation: 'Evaluate inside ($r_1 < R$) using linear formula $k_e Q r_1 / R^3$.',
          math: 'E(0.10) = \\frac{(8.99\\times 10^9)(8\\times 10^{-6})(0.10)}{0.40^3} = 1.12\\times 10^5\\text{ N/C}',
        },
        {
          explanation: 'Evaluate outside ($r_2 > R$) using inverse-square formula $k_e Q / r_2^2$.',
          math: 'E(0.80) = \\frac{(8.99\\times 10^9)(8\\times 10^{-6})}{0.80^2} = 1.12\\times 10^5\\text{ N/C}',
        },
      ],
      answer: 'Both equal 112 kN/C because r₁ = R/4 gives 1/4 of surface peak and r₂ = 2R also gives 1/4!',
    },
    simulationId: 'em-ef-continuous-distributions',
    checkYourUnderstanding: {
      prompt: 'For a uniformly charged solid insulating sphere of radius $R$, where is the electric field strength greatest?',
      options: [
        'Right at the outer surface $r = R$',
        'At the exact center $r = 0$',
        'At $r = R/2$ halfway out',
        'At $r = 2R$ outside',
      ],
      correctIndex: 0,
      explanation: 'Inside $r < R$, $E(r)$ increases linearly with $r$; outside $r > R$, it falls as $1/r^2$, placing the maximum right at $r = R$.',
    },
    keywords: ['spherical shell', 'solid sphere', 'shell theorem', '4.12'],
  },
  {
    id: 'em-ef-dipole',
    chapterId: 'em-electric-field',
    order: 13,
    sectionNumber: '4.13',
    title: 'Electric dipole',
    shortDescription:
      'Define the electric dipole moment vector $\\vec{p} = q\\vec{d}$ pointing from negative pole $-q$ to positive pole $+q$.',
    conceptIntro:
      'An electric dipole consists of two equal and opposite point charges $+q$ and $-q$ separated by a small displacement $\\vec{d}$. Even though the net total charge of the pair is zero ($+q - q = 0$), the spatial offset prevents complete cancellation and gives rise to a fundamental vector measure: the electric dipole moment $\\vec{p} = q\\vec{d}$.',
    physicalInterpretation:
      'Polar molecules like $\\text{H}_2\\text{O}$ and $\\text{HCl}$ carry permanent electric dipole moments measured in debyes ($1\\text{ D} \\approx 3.336\\times 10^{-30}\\text{ C}\\cdot\\text{m}$), while neutral atoms develop induced dipole moments when polarized by external fields.',
    mathematicalFormulation: {
      summary: 'Electric dipole moment convention and microscopic polarization scale:',
      equations: [
        {
          label: 'Electric Dipole Moment Vector',
          latex: '\\vec{p} = q\\,\\vec{d}, \\qquad |\\vec{p}| = q\\,d',
          context: 'Displacement d points strictly from −q toward +q (by physics convention).',
        },
        {
          label: 'Multi-Charge Dipole Moment',
          latex: '\\vec{p} = \\sum_i q_i\\,\\vec{r}_i \\quad \\left(\\text{independent of origin when } \\sum q_i = 0\\right)',
          context: 'Zero net charge makes p translationally origin-invariant.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Paired −q and +q charges separated by d, with green dipole moment vector p = qd pointing directly from −q to +q.',
      diagram: {
        kind: 'em-ef-dipole',
        caption: 'Electric dipole moment vector p = qd points from −q toward +q.',
      },
    },
    workedExample: {
      title: 'Dipole Moment of a Polar Bond Model',
      problem:
        'A simplified molecule places $+0.50e$ and $-0.50e$ separated by $d = 1.2\\times 10^{-10}\\text{ m}$. Find $|\\vec{p}|$ in $\\text{C}\\cdot\\text{m}$ and debyes.',
      given: ['q = 0.50 × 1.602 × 10⁻¹⁹ C', 'd = 1.2 × 10⁻¹⁰ m', '1 D = 3.336 × 10⁻³⁰ C·m'],
      steps: [
        {
          explanation: 'Multiply charge magnitude by separation $d$.',
          math: 'p = (8.01\\times 10^{-20})(1.2\\times 10^{-10}) = 9.61\\times 10^{-30}\\text{ C}\\cdot\\text{m}',
        },
        {
          explanation: 'Convert to debye units.',
          math: 'p = \\frac{9.61\\times 10^{-30}}{3.336\\times 10^{-30}} \\approx 2.88\\text{ D}',
        },
      ],
      answer: 'p = 9.61 × 10⁻³⁰ C·m (2.88 D).',
    },
    simulationId: 'em-ef-dipole-dynamics',
    checkYourUnderstanding: {
      prompt: 'By universal physics convention, which way does the electric dipole moment vector $\\vec{p}$ point?',
      options: [
        'From the negative charge $-q$ toward the positive charge $+q$',
        'From the positive charge $+q$ toward the negative charge $-q$',
        'Perpendicular to the axis joining the two charges',
        'Outward from the midpoint in all directions',
      ],
      correctIndex: 0,
      explanation: 'Unlike electric field lines (which start on $+$ and end on $-$), the dipole vector $\\vec{p} = q\\vec{d}$ points from $-q$ to $+q$.',
    },
    keywords: ['electric dipole', 'dipole moment', 'debye', 'polar molecule', '4.13'],
  },
  {
    id: 'em-ef-dipole-field',
    chapterId: 'em-electric-field',
    order: 14,
    sectionNumber: '4.14',
    title: 'Electric field of a dipole',
    shortDescription:
      'Derive the general far-field $1/r^3$ electric field of an electric dipole in polar coordinates $(r, \\theta)$ from its exact two-charge sum.',
    conceptIntro:
      'Because a dipole carries zero net charge, its monopole $1/r^2$ fields cancel to leading order at large distances $r \\gg d$. What remains is a faster-decaying $1/r^3$ residual vector field proportional to the dipole moment $p = qd$ and modulated by polar angle $\\theta$ relative to $\\vec{p}$.',
    physicalInterpretation:
      'The inverse-cube ($1/r^3$) falloff explains why neutral polar molecules interact much more weakly at long range than free ions ($1/r^2$), governing dipole-dipole forces and dielectric screening in matter.',
    mathematicalFormulation: {
      summary: 'Polar components and coordinate-free vector formula in the dipole limit $r \\gg d$:',
      equations: [
        {
          label: 'Polar Far-Field Dipole Components',
          latex: '{\\small \\begin{aligned} E_r(r,\\theta) &= \\frac{2 k_e p \\cos\\theta}{r^3}, \\quad E_\\theta(r,\\theta) = \\frac{k_e p \\sin\\theta}{r^3} \\\\ |\\vec{E}(r,\\theta)| &= \\frac{k_e p}{r^3}\\sqrt{1 + 3\\cos^2\\theta} \\end{aligned}}',
          context: 'Angle θ is measured from dipole axis +p; magnitude falls off as 1/r³.',
        },
        {
          label: 'Coordinate-Free Vector Form',
          latex: '\\vec{E}(\\vec{r}) = \\frac{k_e}{r^3}\\bigl[3(\\vec{p}\\cdot\\hat{r})\\hat{r} - \\vec{p}\\bigr]',
          context: 'Compact basis-independent dipole field expression for r ≫ d.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Dipole (−q, +q) generating a vector field at arbitrary polar point (r, θ) obeying the 1/r³ magnitude formula.',
      diagram: {
        kind: 'em-ef-dipole-field',
        caption: 'Far-field dipole components E_r and E_θ decay as 1/r³ with polar angle θ from p.',
      },
    },
    workedExample: {
      title: 'General Angle Dipole Field Magnitude',
      problem:
        'An ideal dipole has moment $p = 3.0\\times 10^{-8}\\text{ C}\\cdot\\text{m}$. Calculate $|\\vec{E}|$ at $r = 1.0\\text{ m}$ and $\\theta = 60^\\circ$.',
      given: ['p = 3.0 × 10⁻⁸ C·m', 'r = 1.0 m', 'θ = 60° (cos 60° = 0.5)'],
      steps: [
        {
          explanation: 'Evaluate angular factor $\\sqrt{1 + 3\\cos^2 60^\\circ}$.',
          math: '\\sqrt{1 + 3(0.25)} = \\sqrt{1.75} \\approx 1.3229',
        },
        {
          explanation: 'Multiply by $k_e p / r^3$.',
          math: '|\\vec{E}| = \\frac{(8.99\\times 10^9)(3.0\\times 10^{-8})}{1.0^3}(1.3229) \\approx 356.8\\text{ N/C}',
        },
      ],
      answer: '|E| = 357 N/C at angle tan α = ½ tan θ from r̂.',
    },
    simulationId: 'em-ef-dipole-dynamics',
    checkYourUnderstanding: {
      prompt: 'If the distance $r$ from a neutral electric dipole doubles in the far-field regime ($r \\gg d$), by what factor does $|\\vec{E}|$ drop?',
      options: [
        'It shrinks by a factor of $1/8$ ($1/r^3$ scaling)',
        'It shrinks by a factor of $1/4$ ($1/r^2$ scaling)',
        'It shrinks by a factor of $1/2$ ($1/r$ scaling)',
        'It shrinks by a factor of $1/16$',
      ],
      correctIndex: 0,
      explanation: 'Opposite poles cancel the $1/r^2$ term, leaving the dipole field proportional to $1/r^3$ ($2^3 = 8$).',
    },
    keywords: ['dipole field', 'inverse cube', 'polar components', '4.14'],
  },
  {
    id: 'em-ef-dipole-axial-equatorial',
    chapterId: 'em-electric-field',
    order: 15,
    sectionNumber: '4.15',
    title: 'Electric field on axial and equatorial lines',
    shortDescription:
      'Compare the two principal symmetry axes of a dipole: the axial line ($2k_e p/r^3$ parallel to $\\vec{p}$) and equatorial bisector ($k_e p/r^3$ opposite $\\vec{p}$).',
    conceptIntro:
      'Along the axis connecting $-q$ and $+q$ (axial line, $\\theta = 0$), the closer charge dominates directly, aligning the net field along $+\\vec{p}$ with magnitude $2k_e p/r^3$ in the far limit. Along the perpendicular bisector (equatorial plane, $\\theta = 90^\\circ$), radial components toward/away cancel while components parallel to $-\\vec{p}$ reinforce, giving exactly half the axial strength.',
    physicalInterpretation:
      'Notice the iconic $2:1$ axial-to-equatorial strength ratio at equal radial distance $r \\gg d$, and the clean directional reversal: $\\vec{E}_{\\text{axial}}$ aligns with $+\\vec{p}$, whereas $\\vec{E}_{\\text{equatorial}}$ aligns strictly opposite to $\\vec{p}$.',
    mathematicalFormulation: {
      summary: 'Exact and far-field ($r \\gg d$) formulas along axial and equatorial lines:',
      equations: [
        {
          label: 'Axial Line (θ = 0, Distance z > d/2)',
          latex: 'E_{\\text{ax}}(z) = \\frac{2 k_e p\\,z}{(z^2 - (d/2)^2)^2} \\xrightarrow{z \\gg d} +\\frac{2 k_e p}{z^3}\\,\\hat{p}',
          context: 'Points along +p on both +z and −z sides of the dipole axis.',
        },
        {
          label: 'Equatorial Bisector (θ = 90°, Distance r)',
          latex: 'E_{\\text{eq}}(r) = \\frac{-k_e p}{(r^2 + (d/2)^2)^{3/2}} \\xrightarrow{r \\gg d} -\\frac{k_e p}{r^3}\\,\\hat{p}',
          context: 'Points antiparallel to p with half the axial magnitude at equal far distance.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Dipole showing axial vector 2kₑp/r³ pointing parallel to p and equatorial vector kₑp/r³ pointing antiparallel to p.',
      diagram: {
        kind: 'em-ef-dipole-axial-equatorial',
        caption: 'At equal large r, axial field equals 2× equatorial field and reverses direction relative to p.',
      },
    },
    workedExample: {
      title: 'Exact vs. Far-Field Axial Dipole Approximation',
      problem:
        'A dipole has $q = 2.0\\text{ }\\mu\\text{C}$ and $d = 0.20\\text{ m}$ ($p = 0.40\\text{ }\\mu\\text{C}\\cdot\\text{m}$). Compare the exact axial field at $z = 1.0\\text{ m}$ with the far-field approximation $2k_e p/z^3$.',
      given: ['p = 4.0 × 10⁻⁷ C·m', 'd/2 = 0.10 m', 'z = 1.0 m'],
      steps: [
        {
          explanation: 'Compute the far-field $2k_e p/z^3$ estimate.',
          math: 'E_{\\text{far}} = \\frac{2(8.99\\times 10^9)(4.0\\times 10^{-7})}{1.0^3} = 7192\\text{ N/C}',
        },
        {
          explanation: 'Compute the exact denominator factor $(1 - (d/2z)^2)^2 = (1 - 0.01)^2 = 0.9801$.',
          math: 'E_{\\text{exact}} = \\frac{7192}{0.9801} \\approx 7338\\text{ N/C} \\;(\\text{2\\% difference})',
        },
      ],
      answer: 'E_exact = 7338 N/C vs. far-field 7192 N/C (agreement improves rapidly as z/d grows).',
    },
    simulationId: 'em-ef-dipole-dynamics',
    checkYourUnderstanding: {
      prompt: 'At the same large distance $r \\gg d$, if the axial field of a short dipole is $+800\\hat{x}\\text{ N/C}$, what is its equatorial field at distance $r$?',
      options: [
        '$-400\\hat{x}\\text{ N/C}$',
        '$+400\\hat{x}\\text{ N/C}$',
        '$-1600\\hat{x}\\text{ N/C}$',
        '$+800\\hat{y}\\text{ N/C}$',
      ],
      correctIndex: 0,
      explanation: 'The equatorial field has half the magnitude ($800/2 = 400\\text{ N/C}$) and points opposite to $\\vec{p}$ ($-\\hat{x}$).',
    },
    keywords: ['axial field', 'equatorial field', 'dipole axis', '4.15'],
  },
  {
    id: 'em-ef-dipole-uniform',
    chapterId: 'em-electric-field',
    order: 16,
    sectionNumber: '4.16',
    title: 'Electric dipole in a uniform electric field',
    shortDescription:
      'Analyze how a uniform field exerts zero net translational force on a dipole while twisting it via torque $\\vec{\\tau} = \\vec{p} \\times \\vec{E}$ toward minimum potential energy $U = -\\vec{p}\\cdot\\vec{E}$.',
    conceptIntro:
      'When an electric dipole sits in a spatially uniform electric field $\\vec{E}$, positive pole $+q$ feels $+q\\vec{E}$ while negative pole $-q$ feels $-q\\vec{E}$, so total translational force cancels identically ($\\vec{F}_{\\text{net}} = \\vec{0}$). However, because the opposing forces act along offset lines when angle $\\theta \\ne 0, \\pi$, they form a pure rotational couple whose restoring torque twists $\\vec{p}$ into alignment with $\\vec{E}$.',
    physicalInterpretation:
      'Equilibrium occurs at $\\theta = 0$ (stable minimum energy $U = -pE$) and $\\theta = \\pi$ (unstable peak energy $U = +pE$). Near $\\theta = 0$, restoring torque $\\tau \\approx -(pE)\\theta$ drives harmonic angular oscillations at frequency $\\omega = \\sqrt{pE/I}$—the basis of microwave dielectric heating.',
    mathematicalFormulation: {
      summary: 'Net force, rotational torque, and orientational potential energy in uniform E:',
      equations: [
        {
          label: 'Zero Force & Restoring Torque',
          latex: '\\vec{F}_{\\text{net}} = \\vec{0}, \\qquad \\vec{\\tau} = \\vec{p} \\times \\vec{E} \\implies \\tau = p E \\sin\\theta',
          context: 'Torque twists dipole moment p toward alignment with external E.',
        },
        {
          label: 'Orientational Potential Energy & Oscillation',
          latex: 'U(\\theta) = -\\vec{p}\\cdot\\vec{E} = -p E \\cos\\theta, \\qquad \\omega_{\\text{small}} = \\sqrt{\\frac{p E}{I}}',
          context: 'Zero reference defined at θ = 90°; minimum U = −pE at stable θ = 0°.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Tilted dipole in horizontal uniform field lines experiencing equal and opposite forces +qE and −qE that create clockwise restoring torque τ = p × E.',
      diagram: {
        kind: 'em-ef-dipole-uniform',
        caption: 'Uniform field exerts zero net force (F_net = 0) but torque τ = pE sin θ toward θ = 0°.',
      },
    },
    workedExample: {
      title: 'Work Required to Flip a Dipole',
      problem:
        'A dipole with $p = 5.0\\times 10^{-6}\\text{ C}\\cdot\\text{m}$ sits aligned at $\\theta_i = 0^\\circ$ in a uniform field $E = 2000\\text{ N/C}$. How much external work is needed to rotate it to $\\theta_f = 180^\\circ$?',
      given: ['p = 5.0 × 10⁻⁶ C·m', 'E = 2000 N/C', 'θ_i = 0°, θ_f = 180°'],
      steps: [
        {
          explanation: 'Compute change in potential energy $\\Delta U = U(\\theta_f) - U(\\theta_i)$.',
          math: 'W_{\\text{ext}} = U(180^\\circ) - U(0^\\circ) = (+pE) - (-pE) = 2 p E',
        },
        {
          explanation: 'Evaluate numerically.',
          math: 'W_{\\text{ext}} = 2(5.0\\times 10^{-6})(2000) = 0.020\\text{ J} = 20\\text{ mJ}',
        },
      ],
      answer: '20 mJ of external work flips the dipole from stable alignment to unstable anti-alignment.',
    },
    simulationId: 'em-ef-dipole-dynamics',
    checkYourUnderstanding: {
      prompt: 'For a dipole of moment $p$ in a uniform electric field $E$, at what orientation angle $\\theta$ are torque and potential energy simultaneously $+pE$ and $0$, respectively?',
      options: [
        '$\\theta = 90^\\circ$ (dipole perpendicular to $\\vec{E}$)',
        '$\\theta = 0^\\circ$ (aligned with $\\vec{E}$)',
        '$\\theta = 180^\\circ$ (antiparallel to $\\vec{E}$)',
        '$\\theta = 45^\\circ$',
      ],
      correctIndex: 0,
      explanation: 'At $\\theta = 90^\\circ$, $\\sin 90^\\circ = 1$ maximizes torque $\\tau = pE$, while $\\cos 90^\\circ = 0$ makes $U = 0$.',
    },
    keywords: ['dipole torque', 'uniform field', 'potential energy', 'oscillation', '4.16'],
  },
  {
    id: 'em-ef-dipole-nonuniform',
    chapterId: 'em-electric-field',
    order: 17,
    sectionNumber: '4.17',
    title: 'Electric dipole in a nonuniform electric field',
    shortDescription:
      'Explain why spatially varying fields exert net translational force $\\vec{F} = (\\vec{p}\\cdot\\nabla)\\vec{E} = -\\nabla U$ that pulls neutral dipoles toward stronger field regions.',
    conceptIntro:
      'If an external electric field varies from place to place, the positive and negative ends of a dipole experience slightly different field strengths: $\\vec{E}(\\vec{r} + \\vec{d}) \\ne \\vec{E}(\\vec{r})$. Consequently, the two forces no longer cancel! Expanding to first order in separation $\\vec{d}$ reveals a net translational force $\\vec{F} = (\\vec{p}\\cdot\\nabla)\\vec{E}$.',
    physicalInterpretation:
      'This gradient force explains everyday static cling: a charged balloon creates a nonuniform $1/r^2$ field that polarizes neutral paper bits ($\\vec{p} \\parallel \\vec{E}$), and the resulting gradient force pulls every neutral bit straight toward the stronger field near the balloon.',
    mathematicalFormulation: {
      summary: 'First-order Taylor force and aligned 1D gradient pull on an electric dipole:',
      equations: [
        {
          label: 'General Gradient Dipole Force',
          latex: '\\vec{F} = q\\bigl[\\vec{E}(\\vec{r}+\\vec{d}) - \\vec{E}(\\vec{r})\\bigr] \\approx (\\vec{p}\\cdot\\nabla)\\vec{E}',
          context: 'Matches −∇(−p·E) whenever external E is curl-free (electrostatic).',
        },
        {
          label: '1D Nonuniform Field Along x',
          latex: 'F_x = p\\cos\\theta\\,\\frac{\\partial E_x}{\\partial x}',
          context: 'Dipole aligned along field gradient (cos θ > 0) is pulled toward stronger E.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Converging field lines grow stronger rightward; +q end experiences larger force qE(x₂) than −q end −qE(x₁), yielding a net pull toward stronger E.',
      diagram: {
        kind: 'em-ef-dipole-nonuniform',
        caption: 'Field gradient dE/dx > 0 creates unequal pole forces, pulling aligned dipoles toward stronger E.',
      },
    },
    workedExample: {
      title: 'Dipole Force Near a Charged Comb',
      problem:
        'An aligned dipole $p = 1.5\\times 10^{-8}\\text{ C}\\cdot\\text{m}$ sits at $r = 0.05\\text{ m}$ from a $+2.0\\text{ }\\mu\\text{C}$ point charge ($E(r) = k_e Q/r^2$). Find the attractive gradient force $F_r$.',
      given: ['p = 1.5 × 10⁻⁸ C·m', 'Q = +2.0 μC', 'r = 0.05 m'],
      steps: [
        {
          explanation: 'Differentiate $E(r) = k_e Q r^{-2}$ radially.',
          math: '\\frac{dE}{dr} = -\\frac{2 k_e Q}{r^3} = -\\frac{2(8.99\\times 10^9)(2\\times 10^{-6})}{0.05^3} = -2.877\\times 10^8\\text{ N/(C}\\cdot\\text{m)}',
        },
        {
          explanation: 'Multiply by $p$ ($\\theta = 0^\\circ$).',
          math: 'F_r = p\\,\\frac{dE}{dr} = (1.5\\times 10^{-8})(-2.877\\times 10^8) \\approx -4.32\\text{ N}',
        },
      ],
      answer: '4.32 N inward attraction toward the point charge.',
    },
    simulationId: 'em-ef-dipole-dynamics',
    checkYourUnderstanding: {
      prompt: 'Why does a charged plastic comb attract small uncharged bits of dry paper?',
      options: [
        'The comb’s nonuniform field induces dipoles in the paper aligned with $\\vec{E}$, then pulls them toward the stronger field near the comb',
        'Paper naturally carries net positive static charge',
        'Uniform electric fields exert large net forces on neutral objects',
        'Gravitational attraction increases in plastic',
      ],
      correctIndex: 0,
      explanation: 'Induced dipole alignment puts the opposite induced pole closer to the comb where $E$ is stronger, creating net attraction $F = p\\,dE/dr$.',
    },
    keywords: ['nonuniform field', 'dipole force', 'field gradient', 'static cling', '4.17'],
  },
  {
    id: 'em-ef-field-lines',
    chapterId: 'em-electric-field',
    order: 18,
    sectionNumber: '4.18',
    title: 'Electric field lines',
    shortDescription:
      'Construct tangent field streamlines tracing the exact path of an infinitesimal test particle’s force direction from sources to sinks.',
    conceptIntro:
      'An electric field line (or line of force) is an oriented smooth curve drawn through space such that its tangent vector at every point matches the exact direction of the resultant electric field $\\vec{E}(\\vec{r})$ there. First invented by Michael Faraday, field lines transform invisible 3D vector fields into intuitive geometric maps.',
    physicalInterpretation:
      'Because field lines track the instantaneous tangent $\\hat{E}$, they satisfy the autonomous differential equation $d\\vec{r}/ds = \\vec{E}/|\\vec{E}|$—identical in structure to streamlines in steady fluid flow, except static electric lines originate on positive charges and terminate on negative charges or infinity.',
    mathematicalFormulation: {
      summary: 'Differential curve equation for tracing smooth electrostatic field lines:',
      equations: [
        {
          label: 'Streamline Differential Equation',
          latex: '\\frac{d\\vec{r}}{ds} = \\frac{\\vec{E}(\\vec{r})}{|\\vec{E}(\\vec{r})|}, \\qquad \\frac{dx}{E_x} = \\frac{dy}{E_y} = \\frac{dz}{E_z}',
          context: 'Parameter s steps along normalized field direction Ê.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Classic dipole field line arcs curving smoothly from positive source +q into negative sink −q with directional arrows tangent to E.',
      diagram: {
        kind: 'em-ef-field-lines',
        caption: 'Oriented field lines begin on +q, curve tangentially along E(r), and terminate on −q.',
      },
    },
    workedExample: {
      title: 'Why Field Lines Differ from Particle Trajectories',
      problem:
        'A positive charge with mass $m$ is released from rest on a curved dipole field line, or enters perpendicular to a curved field line at speed $v_0$. Does it follow the field line exactly?',
      given: ['Newton II: a = qE/m (tangent along field line)', 'Curved streamline path'],
      steps: [
        {
          explanation: 'Acceleration $\\vec{a}$ always points tangent to the field line, not velocity $\\vec{v}$ when the line curves.',
          math: '\\text{Curvature requires } \\vec{a}_{\\perp} = \\frac{v^2}{R_{\\text{curv}}}\\hat{n} \\ne \\vec{0}, \\;\\text{while } \\vec{a} \\parallel \\vec{E}',
        },
      ],
      answer: 'No; only massless overdamped probes or straight radial lines keep velocity locked onto a field line.',
    },
    simulationId: 'em-ef-lines-flux',
    checkYourUnderstanding: {
      prompt: 'At any point $P$ on an electric field line, what geometric relationship holds between the field line and vector $\\vec{E}(P)$?',
      options: [
        'Vector $\\vec{E}(P)$ is strictly tangent to the field line and points in the arrow’s forward direction',
        'Vector $\\vec{E}(P)$ is perpendicular to the field line',
        'The field line always equals the exact trajectory of a fast-moving electron',
        'Vector $\\vec{E}(P)$ vanishes wherever field lines curve',
      ],
      correctIndex: 0,
      explanation: 'By construction, the tangent direction of a field line at every point gives the direction of $\\vec{E}$ at that point.',
    },
    keywords: ['electric field lines', 'lines of force', 'tangent curve', '4.18'],
  },
  {
    id: 'em-ef-field-line-properties',
    chapterId: 'em-electric-field',
    order: 19,
    sectionNumber: '4.19',
    title: 'Properties of electric field lines',
    shortDescription:
      'Establish the core topological rules of electrostatic field lines: source-to-sink termination, density scaling with $|\\vec{E}|$, non-intersection, and zero closed loops.',
    conceptIntro:
      'Electrostatic field lines obey four rigid geometric laws directly reflecting Maxwell’s equations $\\nabla\\cdot\\vec{E} = \\rho/\\varepsilon_0$ and $\\nabla\\times\\vec{E} = 0$: (1) lines originate only on $+q$ and end only on $-q$ (or infinity); (2) the number of lines anchored on a charge is proportional to $|q|$; (3) cross-sectional line density measures $|\\vec{E}|$; and (4) two lines never cross.',
    physicalInterpretation:
      'Additionally, because static electric fields are conservative ($\\oint \\vec{E}\\cdot d\\vec{l} = 0$), electrostatic field lines can NEVER form closed loops without beginning/ending charges, and they always strike equilibrium conductor surfaces strictly at $90^\\circ$.',
    mathematicalFormulation: {
      summary: 'Line-count conservation and curl-free electrostatic topology rules:',
      equations: [
        {
          label: 'Proportional Line Budget & Density',
          latex: 'N_{\\text{lines}} \\propto |q|, \\qquad |\\vec{E}| \\propto \\frac{\\Delta N}{\\Delta A_{\\perp}}',
          context: 'Closer spacing indicates stronger field magnitude; non-crossing preserves unique E direction.',
        },
        {
          label: 'No Closed Electrostatic Loops',
          latex: '\\oint \\vec{E}\\cdot d\\vec{l} = 0 \\implies \\text{lines cannot close on themselves in electrostatics}',
          context: 'Only changing magnetic fields induce closed E loops (Faraday’s law).',
        },
      ],
    },
    visualExplanation: {
      description:
        'Two-panel rule check contrasting high line density for strong E against a forbidden intersection where E direction would become ambiguous.',
      diagram: {
        kind: 'em-ef-field-line-properties',
        caption: 'Line spacing encodes field strength |E|; non-intersection preserves unique vector direction.',
      },
    },
    workedExample: {
      title: 'Counting Escaping Field Lines in an Asymmetric Pair',
      problem:
        'In a charge pair with $q_1 = +16\\text{ nC}$ and $q_2 = -4\\text{ nC}$, $32$ lines emerge radially from $q_1$. How many lines terminate on $q_2$, and how many escape to infinity?',
      given: ['N₁ = 32 lines from +16 nC', 'q₂ = −4 nC'],
      steps: [
        {
          explanation: 'Find lines per nanocoulomb from $q_1$.',
          math: '\\text{Ratio} = \\frac{32\\text{ lines}}{16\\text{ nC}} = 2\\text{ lines/nC}',
        },
        {
          explanation: 'Assign $2 \\times 4 = 8$ terminating lines to $q_2$; the remainder escapes to infinity.',
          math: 'N_{\\text{on }q_2} = 8, \\qquad N_{\\infty} = 32 - 8 = 24\\text{ lines}',
        },
      ],
      answer: '8 lines end on −4 nC while 24 lines escape to infinity (reflecting net +12 nC).',
    },
    simulationId: 'em-ef-lines-flux',
    checkYourUnderstanding: {
      prompt: 'Suppose 12 field lines leave charge $q_1$, and 4 of them terminate on nearby charge $q_2$ while 8 escape to infinity (with no other lines entering $q_2$). What is the ratio $q_2 / q_1$?',
      options: [
        '$-1/3$',
        '$+1/3$',
        '$-2/3$',
        '$-3$',
      ],
      correctIndex: 0,
      explanation: 'Since $q_2$ absorbs lines ($-$ sign) and absorbs $4/12 = 1/3$ of the line budget, $q_2 = -\\tfrac{1}{3} q_1$.',
    },
    keywords: ['field line rules', 'line density', 'no intersection', 'closed loops', '4.19'],
  },
  {
    id: 'em-ef-flux',
    chapterId: 'em-electric-field',
    order: 20,
    sectionNumber: '4.20',
    title: 'Electric flux',
    shortDescription:
      'Quantify the net flow of electric field lines piercing an oriented surface via $\\Phi_E = \\int \\vec{E}\\cdot d\\vec{A}$ and connect closed-surface flux to Gauss’s law.',
    conceptIntro:
      'Electric flux $\\Phi_E$ measures the signed count of electric field lines passing through a chosen open or closed surface $S$. For a flat surface of area $A$ with unit normal $\\hat{n}$ tilted at angle $\\theta$ to uniform $\\vec{E}$, only the projected area perpendicular to the field ($A\\cos\\theta$) intercepts field lines, giving $\\Phi_E = E A \\cos\\theta = \\vec{E}\\cdot\\vec{A}$.',
    physicalInterpretation:
      'On a closed Gaussian surface (with outward $\\hat{n}$ everywhere), field lines entering count negative and lines exiting count positive. Any line from an external charge passes both in and out (contributing zero net flux), so total closed flux equals $Q_{\\text{enclosed}} / \\varepsilon_0$—Gauss’s law!',
    mathematicalFormulation: {
      summary: 'Flat-surface projection flux, general surface integral, and Gauss’s law:',
      equations: [
        {
          label: 'Electric Flux Integral & Flat Limit',
          latex: '\\Phi_E = \\iint_S \\vec{E}\\cdot d\\vec{A} \\xrightarrow{\\text{flat, uniform }\\vec{E}} E A \\cos\\theta',
          context: 'SI unit is N·m²/C (equivalently V·m). Zero when surface lies edge-on (θ = 90°).',
        },
        {
          label: 'Closed-Surface Flux (Gauss’s Law)',
          latex: '\\Phi_{E,\\text{closed}} = \\oint_S \\vec{E}\\cdot d\\vec{A} = \\frac{Q_{\\text{enc}}}{\\varepsilon_0}',
          context: 'Closed flux depends solely on total enclosed charge Q_enc, independent of surface shape.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Uniform horizontal electric field rays piercing an angled rectangular surface whose outward normal n̂ tilts by angle θ from E.',
      diagram: {
        kind: 'em-ef-flux',
        caption: 'Electric flux Φ_E = EA cos θ counts field lines crossing projected area perpendicular to n̂.',
      },
    },
    workedExample: {
      title: 'Flux Through a Tilted Disk vs. Closed Cube',
      problem:
        'Uniform field $\\vec{E} = 600\\hat{x}\\text{ N/C}$ passes through a flat disk of radius $r = 0.50\\text{ m}$ whose normal tilts at $\\theta = 37^\\circ$ ($\\cos 37^\\circ \\approx 0.80$) to $+\\hat{x}$. Find $\\Phi_E$ through the disk and through a closed cube in the same uniform field.',
      given: ['E = 600 N/C', 'r = 0.50 m (A = π × 0.25 ≈ 0.7854 m²)', 'cos θ = 0.80'],
      steps: [
        {
          explanation: 'Compute flat-disk flux via $\\Phi_E = E A \\cos\\theta$.',
          math: '\\Phi_{\\text{disk}} = (600)(0.7854)(0.80) \\approx 377\\text{ N}\\cdot\\text{m}^2/\\text{C}',
        },
        {
          explanation: 'For the closed cube in uniform $\\vec{E}$, flux entering left face cancels flux exiting right face.',
          math: '\\Phi_{\\text{cube}} = 0 \\;\\;(Q_{\\text{enc}} = 0)',
        },
      ],
      answer: 'Disk flux is 377 N·m²/C; closed-cube net flux is identically 0.',
    },
    simulationId: 'em-ef-lines-flux',
    checkYourUnderstanding: {
      prompt: 'A charge $+Q$ sits inside a spherical Gaussian surface of radius $R$, producing outward flux $\\Phi_E = Q/\\varepsilon_0$. If we replace the sphere with a giant irregular box of $10\\times$ larger volume still enclosing $+Q$, what happens to $\\Phi_E$?',
      options: [
        'It stays identically equal to $Q/\\varepsilon_0$',
        'It drops to $1/100$ as surface area expands',
        'It grows $10\\times$ larger',
        'It drops to zero at the sharp corners',
      ],
      correctIndex: 0,
      explanation: 'Every field line emerging from $+Q$ still pierces the surrounding closed box regardless of its size or shape, preserving total flux $Q/\\varepsilon_0$.',
    },
    keywords: ['electric flux', 'surface normal', 'gauss law', 'closed surface', '4.20'],
  },
  {
    id: 'em-ef-visualization',
    chapterId: 'em-electric-field',
    order: 21,
    sectionNumber: '4.21',
    title: 'Electric field visualization',
    shortDescription:
      'Compare vector arrow lattices, continuous field streamlines, scalar heatmaps, and orthogonal equipotential contours for modern computational electrostatics.',
    conceptIntro:
      'No single visualization shows everything about an electric field at once. Vector arrow grids preserve exact local direction and magnitude without hiding nulls, but can clutter near $1/r^2$ singularities; streamlines reveal global topology and dipole connectivity cleanly; scalar heatmaps and orthogonal equipotential contours ($\\vec{E} = -\\nabla V$) expose energy barriers and symmetry saddle points.',
    physicalInterpretation:
      'By mathematical identity, electrostatic field lines always intersect equipotential surfaces at exact right angles ($90^\\circ$) and always flow downhill from higher electrostatic potential $V$ toward lower $V$.',
    mathematicalFormulation: {
      summary: 'Complementary field representations and equipotential orthogonality:',
      equations: [
        {
          label: 'Potential Gradient & Orthogonality',
          latex: '\\vec{E} = -\\nabla V, \\qquad \\vec{E}\\cdot d\\vec{l}_{\\text{equipot}} = -dV = 0',
          context: 'Streamlines always cross constant-potential contours perpendicularly.',
        },
        {
          label: 'Logarithmic Arrow Compression for 1/r² Dynamic Range',
          latex: 'L_{\\text{arrow}} = L_{\\max}\\,\\frac{\\ln(1 + |\\vec{E}|/E_{\\text{ref}})}{1 + \\ln(1 + |\\vec{E}|/E_{\\text{ref}})}',
          context: 'Keeps both near-charge spikes and far weak fields legible simultaneously.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Combined field visualization overlaying dipole streamlines, orthogonal dashed equipotential circles, and directional sample glyphs.',
      diagram: {
        kind: 'em-ef-visualization',
        caption: 'Combining field streamlines, orthogonal equipotentials, and sampled vector arrows reveals full field structure.',
      },
    },
    workedExample: {
      title: 'Reading Field Strength from Equipotential Spacing',
      problem:
        'Equipotential contours are plotted at $10\\text{ V}$ steps ($V = 10, 20, 30\\text{ V}$). In Region A adjacent contours are $2.0\\text{ cm}$ apart; in Region B they are $0.50\\text{ cm}$ apart. Compare $|\\vec{E}_B| / |\\vec{E}_A|$.',
      given: ['ΔV = 10 V', 'Δs_A = 0.020 m', 'Δs_B = 0.0050 m'],
      steps: [
        {
          explanation: 'Approximate $|\\vec{E}| \\approx |\\Delta V / \\Delta s|$ perpendicular to contours.',
          math: 'E_A \\approx \\frac{10}{0.020} = 500\\text{ V/m}, \\qquad E_B \\approx \\frac{10}{0.0050} = 2000\\text{ V/m}',
        },
      ],
      answer: '|E_B| is 4× stronger than |E_A| (2000 V/m vs. 500 V/m) because contours pack 4× tighter.',
    },
    simulationId: 'em-ef-lines-flux',
    checkYourUnderstanding: {
      prompt: 'At what angle do electrostatic field lines always cross constant-potential (equipotential) contours?',
      options: [
        'At $90^\\circ$ (strictly perpendicular everywhere where $E \\ne 0$)',
        'At $0^\\circ$ (strictly parallel to equipotentials)',
        'At $45^\\circ$ near point charges',
        'At varying random angles depending on distance',
      ],
      correctIndex: 0,
      explanation: 'Since $\\vec{E} = -\\nabla V$, the gradient of a scalar function always points strictly normal to its level curves/surfaces ($dV = 0$).',
    },
    keywords: ['field visualization', 'equipotentials', 'vector grid', 'streamlines', '4.21'],
  },
];
