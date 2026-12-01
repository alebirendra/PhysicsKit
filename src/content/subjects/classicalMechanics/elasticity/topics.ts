import type { TopicItem } from '../../../../types/physics';

export const ELASTICITY_TOPICS: TopicItem[] = [
  {
    id: 'elastic-plastic-deformation',
    chapterId: 'elasticity',
    order: 1,
    sectionNumber: '14.1',
    title: 'Elastic and plastic deformation',
    shortDescription:
      'Distinguish reversible atomic bond stretching below the elastic limit from permanent dislocation slip and fracture.',
    conceptIntro:
      'Real solids deform whenever external loads act on them. Up to the elastic limit, removing the load restores the original dimensions completely. Beyond the yield point, planes of atoms slide past one another permanently, producing plastic deformation.',
    physicalInterpretation:
      'In the elastic regime, interatomic bonds behave like stiff microscopic springs that rebound along the same stress-strain path upon unloading. Once shear along slip planes exceeds the yield threshold, dislocations move irreversibly; unloading follows a line parallel to the initial elastic slope, leaving a permanent residual strain.',
    mathematicalFormulation: {
      summary:
        'Total strain above the yield stress splits into recoverable elastic strain plus permanent plastic set, with resilience measuring recoverable energy density at yield.',
      equations: [
        {
          label: 'Strain Decomposition',
          latex: '\\varepsilon_{\\text{total}} = \\varepsilon_{\\text{elastic}} + \\varepsilon_{\\text{plastic}}, \\qquad \\varepsilon_{\\text{elastic}} = \\frac{\\sigma}{E}',
          context: 'Unloading from a plastic state recovers only the elastic portion σ/E.',
        },
        {
          label: 'Modulus of Resilience',
          latex: 'u_r = \\frac{\\sigma_y^2}{2E}',
          context: 'Maximum elastic energy per unit volume stored prior to yielding.',
        },
      ],
    },
    visualExplanation: {
      description:
        'The stress-strain curve rises linearly through the proportional and elastic limits, plateaus and strain-hardens after yield stress, peaks at ultimate tensile strength, and unloads parallel to the initial slope.',
      diagram: {
        kind: 'elast-elastic-plastic',
        caption: 'Ductile stress-strain curve showing elastic slope E, yield point, unloading recovery, and permanent plastic set.',
      },
    },
    workedExample: {
      title: 'Permanent Set After Overloading a Steel Wire',
      problem:
        'A steel specimen with Young’s modulus $E = 200\\text{ GPa}$ is stretched to total strain $\\varepsilon = 0.0080$ where the stress reaches $\\sigma = 320\\text{ MPa}$ (above yield), and then unloaded completely. Find the permanent plastic strain.',
      given: ['$E = 200\\text{ GPa} = 2.0\\times 10^{11}\\text{ Pa}$', '$\\varepsilon = 0.0080$', '$\\sigma = 320\\text{ MPa}$'],
      steps: [
        {
          explanation: 'Compute the elastic strain recovered during unloading parallel to the initial slope $E$.',
          math: '\\varepsilon_{\\text{elastic}} = \\frac{\\sigma}{E} = \\frac{320\\times 10^6}{2.0\\times 10^{11}} = 0.0016',
        },
        {
          explanation: 'Subtract recoverable elastic strain from total applied strain.',
          math: '\\varepsilon_{\\text{plastic}} = 0.0080 - 0.0016 = 0.0064\\;(0.64\\%)',
        },
      ],
      answer: 'Permanent plastic strain is $0.0064$ ($0.64\\%$).',
    },
    simulationId: 'elasticity-stress-poisson',
    checkYourUnderstanding: {
      prompt: 'When a ductile metal bar loaded past its yield point is unloaded to zero stress, along what path does the stress-strain state return?',
      options: [
        'Back to the origin (0, 0) along a curved arc',
        'Horizontally at constant stress',
        'Along a straight line parallel to the initial elastic slope E, leaving permanent strain',
        'Vertically downward to zero strain immediately',
      ],
      correctIndex: 2,
      explanation: 'Only the reversible bond-stretching component σ/E recovers, so unloading tracks a line of slope E down to ε_plastic.',
    },
    keywords: ['elastic deformation', 'plastic deformation', 'yield point', 'resilience', 'permanent set', '14.1'],
  },
  {
    id: 'stress-and-strain',
    chapterId: 'elasticity',
    order: 2,
    sectionNumber: '14.2',
    title: 'Stress and strain',
    shortDescription:
      'Normalize internal force by cross-sectional area (stress) and deformation by original size (strain) to describe materials independently of specimen geometry.',
    conceptIntro:
      'A thick cable sustains more force than a thin wire of the same metal, and a long rod stretches more millimeters than a short rod under identical load. Stress and strain remove specimen dimensions so we can measure intrinsic material behavior.',
    physicalInterpretation:
      'Stress $\\sigma$ or $\\tau$ measures internal restoring force intensity per unit area inside a cut cross-section (in Pa or MPa), while strain $\\varepsilon$ or $\\gamma$ is a dimensionless fractional shape or size change.',
    mathematicalFormulation: {
      summary:
        'Average stress equals internal force over area, while engineering strain measures fractional change in geometry.',
      equations: [
        {
          label: 'Stress Intensity',
          latex: '\\text{Stress} = \\frac{\\text{Internal Restoring Force}}{\\text{Cross-Sectional Area}} \\quad [\\text{N/m}^2 = \\text{Pa}]',
          context: 'Quantifies force concentration inside the solid independent of total width.',
        },
        {
          label: 'Dimensionless Strain',
          latex: '\\text{Strain} = \\frac{\\text{Deformation}}{\\text{Original Dimension}} \\quad [\\text{dimensionless}]',
          context: 'Normalizes elongation, angle distortion, or volume change across specimen sizes.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Two rods of the same material with doubled area and doubled length experience identical stress and strain when scaled appropriately, collapsing onto the same intrinsic constitutive curve.',
      diagram: {
        kind: 'elast-stress-strain',
        caption: 'Geometry normalization: rods of different lengths and areas collapse to one stress-strain relation.',
      },
    },
    workedExample: {
      title: 'Comparing Two Copper Wires of Different Sizes',
      problem:
        'Wire 1 has cross-section $A_1 = 2.0\\text{ mm}^2$ under $F_1 = 240\\text{ N}$. Wire 2 has $A_2 = 6.0\\text{ mm}^2$ under $F_2 = 720\\text{ N}$. Compare their internal stresses.',
      given: ['$A_1 = 2.0\\text{ mm}^2$, $F_1 = 240\\text{ N}$', '$A_2 = 6.0\\text{ mm}^2$, $F_2 = 720\\text{ N}$'],
      steps: [
        {
          explanation: 'Compute stress in each wire using $1\\text{ N/mm}^2 = 1\\text{ MPa}$.',
          math: '\\sigma_1 = \\frac{240}{2.0} = 120\\text{ MPa}, \\qquad \\sigma_2 = \\frac{720}{6.0} = 120\\text{ MPa}',
        },
      ],
      answer: 'Both wires experience the identical stress $\\sigma = 120\\text{ MPa}$.',
    },
    simulationId: 'elasticity-stress-poisson',
    checkYourUnderstanding: {
      prompt: 'Why does engineering stress use N/m² (Pa) while engineering strain is dimensionless?',
      options: [
        'Stress is force per unit area while strain is deformation divided by an original length or volume',
        'Stress depends on temperature while strain does not',
        'Strain is always equal to 1',
        'Stress is a vector and strain is force times distance',
      ],
      correctIndex: 0,
      explanation: 'Force/Area carries dimensions of pressure (Pa), whereas ΔL/L or ΔV/V cancels identical units.',
    },
    keywords: ['stress', 'strain', 'pascal', 'geometry independent', 'material behavior', '14.2'],
  },
  {
    id: 'normal-stress',
    chapterId: 'elasticity',
    order: 3,
    sectionNumber: '14.3',
    title: 'Normal stress',
    shortDescription:
      'Analyze tensile and compressive forces acting perpendicular to a cross-sectional plane: σ = F⊥ / A.',
    conceptIntro:
      'Normal stress arises whenever a bar, column, or cable transmits an axial pull (tension) or axial push (compression) perpendicular to its cross-sectional surface.',
    physicalInterpretation:
      'By sign convention, tensile normal stress ($\\sigma > 0$) pulls atomic planes apart and elongates the member, whereas compressive normal stress ($\\sigma < 0$) presses planes together and shortens the member. Even under purely axial pull $F$, an oblique plane tilted by angle $\\theta$ carries both normal stress $\\sigma\\cos^2\\theta$ and shear stress $\\sigma\\sin\\theta\\cos\\theta$.',
    mathematicalFormulation: {
      summary:
        'Perpendicular force divided by cross-sectional area defines normal stress, with oblique-plane transformation explaining 45° shear failure in ductile bars.',
      equations: [
        {
          label: 'Axial Normal Stress',
          latex: '\\sigma = \\frac{F_{\\perp}}{A}',
          context: 'Positive for tension, negative for compression.',
        },
        {
          label: 'Oblique Section Stress',
          latex: '\\sigma_\\theta = \\sigma\\cos^2\\theta, \\qquad \\tau_\\theta = \\tfrac{1}{2}\\sigma\\sin(2\\theta)',
          context: 'Shows peak shear occurs at θ = 45° even inside an axially loaded bar.',
        },
      ],
    },
    visualExplanation: {
      description:
        'An imaginary cut perpendicular to the bar exposes uniform distributed tensile arrows summing to F, contrasted with compressive arrows pushing inward.',
      diagram: {
        kind: 'elast-normal-stress',
        caption: 'Tensile (+σ) and compressive (−σ) normal stress distributions acting perpendicular to area A.',
      },
    },
    workedExample: {
      title: 'Normal Stress in a Steel Bridge Tie Rod',
      problem:
        'A rectangular steel tie bar of cross-section $25\\text{ mm} \\times 40\\text{ mm}$ supports an axial tensile load $F = 85\\text{ kN}$. Find the normal stress in MPa.',
      given: ['$b = 25\\text{ mm}$, $h = 40\\text{ mm}$', '$F = 85\\text{ kN} = 85{,}000\\text{ N}$'],
      steps: [
        {
          explanation: 'Calculate the cross-sectional area in square meters.',
          math: 'A = (0.025\\text{ m})(0.040\\text{ m}) = 1.0\\times 10^{-3}\\text{ m}^2',
        },
        {
          explanation: 'Divide axial force by cross-sectional area.',
          math: '\\sigma = \\frac{85{,}000\\text{ N}}{1.0\\times 10^{-3}\\text{ m}^2} = 85\\times 10^6\\text{ Pa} = 85\\text{ MPa}',
        },
      ],
      answer: 'The tensile normal stress is $\\sigma = 85\\text{ MPa}$.',
    },
    simulationId: 'elasticity-stress-poisson',
    checkYourUnderstanding: {
      prompt: 'If a circular rod’s diameter is doubled while supporting the same axial load F, what happens to the normal stress σ?',
      options: [
        'It halves',
        'It drops to one-fourth of its original value',
        'It doubles',
        'It stays unchanged',
      ],
      correctIndex: 1,
      explanation: 'Area scales with diameter squared (A = πd²/4), so doubling d quadruples A and reduces σ = F/A by a factor of 4.',
    },
    keywords: ['normal stress', 'tensile stress', 'compressive stress', 'axial load', '14.3'],
  },
  {
    id: 'shear-stress',
    chapterId: 'elasticity',
    order: 4,
    sectionNumber: '14.4',
    title: 'Shear stress',
    shortDescription:
      'Analyze tangential sliding forces acting parallel to a face or cross-section: τ = F∥ / A.',
    conceptIntro:
      'When scissors cut paper, rivets hold overlapping plates together, or wind pushes sideways across the top of a rubber bearing pad, the load acts tangent to the cross-section rather than perpendicular to it. This parallel force intensity is shear stress.',
    physicalInterpretation:
      'Shear stress $\\tau$ tends to slide adjacent atomic layers sideways relative to one another. To keep a tiny volume element from spinning infinitely fast under torque, equal and opposite complementary shear stresses must appear on perpendicular faces ($\tau_{xy} = \tau_{yx}$).',
    mathematicalFormulation: {
      summary:
        'Shear stress equals tangential force divided by the sheared face area, and rotational equilibrium requires symmetric complementary shear pairs.',
      equations: [
        {
          label: 'Average Shear Stress',
          latex: '\\tau = \\frac{F_{\\parallel}}{A}',
          context: 'Force acts parallel to the stressed cross-section of area A.',
        },
        {
          label: 'Complementary Shear Symmetry',
          latex: '\\tau_{xy} = \\tau_{yx}',
          context: 'Required so an infinitesimal element satisfies rotational equilibrium Στ = 0.',
        },
      ],
    },
    visualExplanation: {
      description:
        'A tangential force F∥ slides across the top face of area A while an equal opposite shear reaction acts across the fixed bottom face.',
      diagram: {
        kind: 'elast-shear-stress',
        caption: 'Tangential shear forces acting parallel to top and bottom faces of area A.',
      },
    },
    workedExample: {
      title: 'Double-Shear Pin Load',
      problem:
        'A steel clevis pin of diameter $d = 12\\text{ mm}$ carries a total load $F = 18\\text{ kN}$ shared equally across two parallel shear planes (double shear). Compute the average shear stress on each plane.',
      given: ['$d = 12\\text{ mm}$ ($r = 6\\text{ mm}$)', '$F = 18{,}000\\text{ N}$, two planes'],
      steps: [
        {
          explanation: 'Find the area of one circular cross-section.',
          math: 'A = \\pi r^2 = \\pi (0.006\\text{ m})^2 \\approx 1.131\\times 10^{-4}\\text{ m}^2',
        },
        {
          explanation: 'Each shear plane carries half the total load ($F/2 = 9{,}000\\text{ N}$).',
          math: '\\tau = \\frac{9{,}000\\text{ N}}{1.131\\times 10^{-4}\\text{ m}^2} \\approx 79.6\\text{ MPa}',
        },
      ],
      answer: 'The average shear stress on each pin cross-section is $79.6\\text{ MPa}$.',
    },
    simulationId: 'elasticity-moduli-bulk',
    checkYourUnderstanding: {
      prompt: 'How does the shear stress in a double-shear clevis pin compare to single shear for the same pin diameter and total load F?',
      options: [
        'It is twice as large',
        'It is half as large because two cross-sectional planes share the load',
        'It is the same',
        'It is zero',
      ],
      correctIndex: 1,
      explanation: 'Double shear divides the load across two area planes (τ = F / 2A), halving the average shear stress.',
    },
    keywords: ['shear stress', 'tangential force', 'double shear', 'complementary shear', '14.4'],
  },
  {
    id: 'longitudinal-strain',
    chapterId: 'elasticity',
    order: 5,
    sectionNumber: '14.5',
    title: 'Longitudinal strain',
    shortDescription:
      'Quantify axial stretching or shortening along the loading direction via ε = ΔL / L₀ and compare engineering vs. true strain.',
    conceptIntro:
      'A 10 m bridge cable stretching by 5 mm experiences a much gentler relative deformation than a 10 cm wire stretching by 5 mm. Longitudinal strain expresses axial length change as a dimensionless fraction of initial length.',
    physicalInterpretation:
      'Positive longitudinal strain ($\\varepsilon > 0$) signifies axial extension, while negative strain ($\\varepsilon < 0$) denotes axial compression. For typical structural metals below yield, $\\varepsilon$ is around $10^{-4}$ to $10^{-3}$, so engineering strain $\\Delta L/L_0$ and true logarithmic strain $\\ln(L/L_0)$ agree closely.',
    mathematicalFormulation: {
      summary:
        'Engineering longitudinal strain divides length change by initial length; true strain integrates instantaneous increments $dL/L$.',
      equations: [
        {
          label: 'Engineering Longitudinal Strain',
          latex: '\\varepsilon_{\\parallel} = \\frac{\\Delta L}{L_0} = \\frac{L - L_0}{L_0}',
          context: 'Standard small-deformation axial strain measure.',
        },
        {
          label: 'True (Logarithmic) Strain',
          latex: '\\varepsilon_{\\text{true}} = \\int_{L_0}^{L} \\frac{dL\'}{L\'} = \\ln(1 + \\varepsilon_{\\parallel})',
          context: 'Additive for large plastic stretches.',
        },
      ],
    },
    visualExplanation: {
      description:
        'A bar of original length L₀ elongates by ΔL along the load axis, giving fractional stretch ε∥ = ΔL / L₀.',
      diagram: {
        kind: 'elast-longitudinal-strain',
        caption: 'Axial bar elongation ΔL compared against initial reference length L₀.',
      },
    },
    workedExample: {
      title: 'Cable Elongation From Engineering Strain',
      problem:
        'An elevator steel cable of unstressed length $L_0 = 25.0\\text{ m}$ experiences longitudinal strain $\\varepsilon = 6.0\\times 10^{-4}$ under load. Calculate its elongation $\\Delta L$ in millimeters.',
      given: ['$L_0 = 25.0\\text{ m}$', '$\\varepsilon = 6.0\\times 10^{-4}$'],
      steps: [
        {
          explanation: 'Multiply dimensionless longitudinal strain by original length.',
          math: '\\Delta L = \\varepsilon L_0 = (6.0\\times 10^{-4})(25.0\\text{ m}) = 0.015\\text{ m} = 15.0\\text{ mm}',
        },
      ],
      answer: 'The cable elongates by $\\Delta L = 15.0\\text{ mm}$.',
    },
    simulationId: 'elasticity-stress-poisson',
    checkYourUnderstanding: {
      prompt: 'A 2.0 m column shortens by 0.40 mm under compression. What is its longitudinal strain?',
      options: ['+2.0 × 10⁻⁴', '−2.0 × 10⁻⁴', '−0.20', '−8.0 × 10⁻⁴'],
      correctIndex: 1,
      explanation: 'ε = ΔL / L₀ = (−0.00040 m) / (2.0 m) = −2.0 × 10⁻⁴.',
    },
    keywords: ['longitudinal strain', 'axial strain', 'elongation', 'true strain', '14.5'],
  },
  {
    id: 'lateral-strain',
    chapterId: 'elasticity',
    order: 6,
    sectionNumber: '14.6',
    title: 'Lateral strain',
    shortDescription:
      'Track transverse thinning under axial tension and transverse bulging under axial compression: ε⊥ = Δd / d₀.',
    conceptIntro:
      'Pull on a rubber band and you immediately notice it grows thinner across its width and thickness as it lengthens. Conversely, compressing a short rubber cylinder causes its sides to bulge outward.',
    physicalInterpretation:
      'Every isotropic elastic solid couples axial stretching to perpendicular contraction so that lateral strain $\\varepsilon_\\perp$ carries the opposite sign of longitudinal strain $\\varepsilon_\\parallel$. This transverse necking alters the cross-sectional area slightly and determines net volume change.',
    mathematicalFormulation: {
      summary:
        'Lateral strain measures fractional transverse width or diameter change and combines with axial strain to yield fractional volume strain.',
      equations: [
        {
          label: 'Transverse (Lateral) Strain',
          latex: '\\varepsilon_{\\perp} = \\frac{\\Delta w}{w_0} = \\frac{\\Delta d}{d_0}',
          context: 'Negative when stretched axially; positive when compressed axially.',
        },
        {
          label: 'Small-Strain Volume Change',
          latex: '\\frac{\\Delta V}{V_0} = \\varepsilon_{\\parallel} + 2\\varepsilon_{\\perp}',
          context: 'Combines one axial strain plus two perpendicular lateral strains.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Dashed initial cross-section profile compared against the deformed bar: as ΔL > 0 extends rightward, Δw < 0 contracts inward.',
      diagram: {
        kind: 'elast-lateral-strain',
        caption: 'Transverse contraction Δw accompanying axial elongation ΔL.',
      },
    },
    workedExample: {
      title: 'Computing Volume Strain From Axial and Lateral Strains',
      problem:
        'A metal bar stretches axially by $\\varepsilon_\\parallel = +8.0\\times 10^{-4}$ while its width contracts by $\\varepsilon_\\perp = -2.4\\times 10^{-4}$. Find the fractional change in cross-sectional area and volume.',
      given: ['$\\varepsilon_\\parallel = +8.0\\times 10^{-4}$', '$\\varepsilon_\\perp = -2.4\\times 10^{-4}$'],
      steps: [
        {
          explanation: 'For small strains, area $A = w h$ changes by $\\Delta A/A \\approx 2\\varepsilon_\\perp$.',
          math: '\\frac{\\Delta A}{A_0} \\approx 2(-2.4\\times 10^{-4}) = -4.8\\times 10^{-4}',
        },
        {
          explanation: 'Add axial strain to obtain fractional volume change.',
          math: '\\frac{\\Delta V}{V_0} = \\varepsilon_{\\parallel} + 2\\varepsilon_{\\perp} = (8.0 - 4.8)\\times 10^{-4} = +3.2\\times 10^{-4}',
        },
      ],
      answer: 'Cross-sectional area shrinks by $0.048\\%$ while total volume increases by $0.032\\%$.',
    },
    simulationId: 'elasticity-stress-poisson',
    checkYourUnderstanding: {
      prompt: 'For a nearly incompressible elastomer where volume stays constant (ΔV ≈ 0) under small axial stretch ε∥ > 0, what must ε⊥ equal?',
      options: ['ε⊥ = +ε∥', 'ε⊥ = −ε∥', 'ε⊥ = −0.5 ε∥', 'ε⊥ = 0'],
      correctIndex: 2,
      explanation: 'Setting ΔV/V₀ = ε∥ + 2ε⊥ = 0 gives ε⊥ = −0.5 ε∥.',
    },
    keywords: ['lateral strain', 'transverse strain', 'contraction', 'volumetric strain', '14.6'],
  },
  {
    id: 'elastic-hookes-law',
    chapterId: 'elasticity',
    order: 7,
    sectionNumber: '14.7',
    title: "Hooke's law",
    shortDescription:
      'Relate stress linearly to strain inside the proportional limit (σ = Eε, τ = Gγ, −ΔP = K ΔV/V) and connect to macroscopic spring stiffness k = EA/L.',
    conceptIntro:
      'Robert Hooke’s 1676 law—ut tensio, sic vis (“as the extension, so the force”)—takes its universal continuum form when written in terms of stress and strain: within the proportional limit, stress is directly proportional to strain.',
    physicalInterpretation:
      'Near the bottom of the interatomic potential-energy well, restoring force varies linearly with small displacements from equilibrium bond spacing. Macroscopically, a uniform rod of area A and length L acts exactly like an ideal spring of effective stiffness $k = EA/L$.',
    mathematicalFormulation: {
      summary:
        'Generalized Hooke’s law provides linear proportionality constants for uniaxial tension, pure shear, and hydrostatic compression.',
      equations: [
        {
          label: 'Continuum Hooke’s Law',
          latex: '\\sigma = E\\varepsilon, \\qquad \\tau = G\\gamma, \\qquad \\Delta P = -K\\frac{\\Delta V}{V_0}',
          context: 'Valid below the proportional limit for linear isotropic elastic solids.',
        },
        {
          label: 'Rod Spring Stiffness',
          latex: 'F = \\left(\\frac{EA}{L_0}\\right)\\Delta L = k_{\\text{eff}}\\Delta L',
          context: 'Shows longer rods are softer and thicker rods are stiffer.',
        },
      ],
    },
    visualExplanation: {
      description:
        'A linear stress-strain ramp of slope E below the proportional limit maps directly onto an equivalent bar spring k = EA / L₀.',
      diagram: {
        kind: 'elast-hookes-law',
        caption: "Linear proportionality σ = Eε inside Hooke's law limit and equivalent stiffness k = EA/L₀.",
      },
    },
    workedExample: {
      title: 'Effective Spring Constant of a Structural Steel Rod',
      problem:
        'Compute the effective axial spring constant $k$ of a steel rod ($E = 200\\text{ GPa}$) of length $L_0 = 2.0\\text{ m}$ and cross-sectional area $A = 4.0\\times 10^{-4}\\text{ m}^2$.',
      given: ['$E = 2.0\\times 10^{11}\\text{ Pa}$', '$A = 4.0\\times 10^{-4}\\text{ m}^2$', '$L_0 = 2.0\\text{ m}$'],
      steps: [
        {
          explanation: 'Apply $k = EA/L_0$.',
          math: 'k = \\frac{(2.0\\times 10^{11}\\text{ N/m}^2)(4.0\\times 10^{-4}\\text{ m}^2)}{2.0\\text{ m}} = 4.0\\times 10^7\\text{ N/m} = 40\\text{ MN/m}',
        },
      ],
      answer: 'The rod behaves like an axial spring of stiffness $k = 40\\text{ MN/m}$.',
    },
    simulationId: 'elasticity-stress-poisson',
    checkYourUnderstanding: {
      prompt: 'How does the axial spring constant k = EA/L change if you double both the length L and the cross-sectional area A of a rod?',
      options: [
        'It quadruples',
        'It halves',
        'It stays unchanged because the factor of 2 in A and L cancels',
        'It doubles',
      ],
      correctIndex: 2,
      explanation: 'k_new = E(2A)/(2L) = EA/L = k.',
    },
    keywords: ["hooke's law", 'proportional limit', 'effective stiffness', 'linear elasticity', '14.7'],
  },
  {
    id: 'youngs-modulus',
    chapterId: 'elasticity',
    order: 8,
    sectionNumber: '14.8',
    title: "Young's modulus",
    shortDescription:
      'Measure axial stiffness E = σ / ε = (F L₀) / (A ΔL) across steel, aluminum, glass, bone, and elastomers.',
    conceptIntro:
      'Why does a steel rod barely budge under a load that noticeably stretches an aluminum or nylon bar of the same size? Young’s modulus $E$ quantifies a material’s intrinsic resistance to tensile or compressive length change.',
    physicalInterpretation:
      'Young’s modulus is the slope of the linear elastic stress-strain curve. Because metals have stiff metallic/covalent bonds ($E \\sim 70\\text{–}210\\text{ GPa}$), a huge stress produces tiny strain; elastomers uncoil polymer chains at low stress ($E \\sim 0.01\\text{–}0.1\\text{ GPa}$).',
    mathematicalFormulation: {
      summary:
        'Young’s modulus is the ratio of normal stress to longitudinal strain, yielding the classic axial elongation formula.',
      equations: [
        {
          label: "Young's Modulus Definition",
          latex: 'E = \\frac{\\sigma}{\\varepsilon} = \\frac{F L_0}{A\\,\\Delta L}',
          context: 'Intrinsic material stiffness in Pa (typically reported in GPa).',
        },
        {
          label: 'Axial Elongation Formula',
          latex: '\\Delta L = \\frac{F L_0}{E A}',
          context: 'Predicts elastic stretch or compression for any prismatic member.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Steep stress-strain line for steel (E ≈ 200 GPa) compared against aluminum (E ≈ 70 GPa) and concrete/bone (E ≈ 20–30 GPa).',
      diagram: {
        kind: 'elast-youngs-modulus',
        caption: "Comparison of Young's modulus slopes σ/ε for steel, aluminum, and bone.",
      },
    },
    workedExample: {
      title: 'Elongation of an Aluminum Hanging Wire',
      problem:
        'An aluminum wire ($E = 70\\text{ GPa}$) of length $L_0 = 3.5\\text{ m}$ and cross-section $A = 2.5\\text{ mm}^2$ holds a $350\\text{ N}$ weight. Find $\\Delta L$ in millimeters.',
      given: ['$E = 7.0\\times 10^{10}\\text{ Pa}$', '$L_0 = 3.5\\text{ m}$', '$A = 2.5\\times 10^{-6}\\text{ m}^2$', '$F = 350\\text{ N}$'],
      steps: [
        {
          explanation: 'Substitute into $\\Delta L = F L_0 / (EA)$.',
          math: '\\Delta L = \\frac{(350)(3.5)}{(7.0\\times 10^{10})(2.5\\times 10^{-6})} = \\frac{1225}{1.75\\times 10^5} = 0.0070\\text{ m} = 7.0\\text{ mm}',
        },
      ],
      answer: 'The aluminum wire stretches by $\\Delta L = 7.0\\text{ mm}$.',
    },
    simulationId: 'elasticity-stress-poisson',
    checkYourUnderstanding: {
      prompt: 'Material X has twice the Young’s modulus of Material Y. Under identical stress σ within the elastic limit, how do their strains compare?',
      options: [
        'Material X has twice the strain of Y',
        'Material X has half the strain of Y',
        'Both have identical strain',
        'Material X yields first',
      ],
      correctIndex: 1,
      explanation: 'Since ε = σ / E, doubling E halves the resulting strain ε at the same stress.',
    },
    keywords: ["young's modulus", 'elastic modulus', 'tensile stiffness', 'elongation', '14.8'],
  },
  {
    id: 'bulk-modulus',
    chapterId: 'elasticity',
    order: 9,
    sectionNumber: '14.9',
    title: 'Bulk modulus',
    shortDescription:
      'Determine volumetric resistance to uniform hydrostatic pressure via K = −ΔP / (ΔV / V₀) and compressibility β = 1 / K.',
    conceptIntro:
      'When a submarine hull or deep-ocean probe descends kilometers underwater, uniform fluid pressure pushes inward equally from every direction, shrinking the object’s volume without changing its shape.',
    physicalInterpretation:
      'The bulk modulus $K$ (often denoted $B$) measures how strongly a solid or fluid resists uniform volume compression. Because increasing pressure ($\\Delta P > 0$) decreases volume ($\\Delta V < 0$), the minus sign keeps $K > 0$. Its reciprocal $\\beta = 1/K$ is called compressibility.',
    mathematicalFormulation: {
      summary:
        'Bulk modulus links hydrostatic pressure change to fractional volumetric strain, and its inverse defines isothermal compressibility.',
      equations: [
        {
          label: 'Bulk Modulus & Compressibility',
          latex: 'K = -\\frac{\\Delta P}{\\Delta V / V_0} = -V_0\\frac{dP}{dV}, \\qquad \\beta = \\frac{1}{K}',
          context: 'Applies equally to solids, liquids, and gases under hydrostatic pressure.',
        },
        {
          label: 'Acoustic Bulk Speed Link',
          latex: 'v_{\\text{fluid}} = \\sqrt{\\frac{K}{\\rho}}',
          context: 'Speed of longitudinal sound waves in fluids grows with √K.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Uniform pressure arrows ΔP act inward on all six faces of a cube, reducing volume V₀ isotropically to V₀ − |ΔV|.',
      diagram: {
        kind: 'elast-bulk-modulus',
        caption: 'Isotropic hydrostatic pressure ΔP compressing volume V₀ by ΔV < 0.',
      },
    },
    workedExample: {
      title: 'Deep-Sea Volume Compression of a Brass Sphere',
      problem:
        'A solid brass sphere ($K = 100\\text{ GPa}$) of volume $V_0 = 2.0\\text{ L}$ is lowered to an ocean depth where hydrostatic pressure rises by $\\Delta P = 50\\text{ MPa}$. Find the volume reduction $|\\Delta V|$ in milliliters.',
      given: ['$K = 100\\text{ GPa} = 1.0\\times 10^{11}\\text{ Pa}$', '$\\Delta P = 5.0\\times 10^7\\text{ Pa}$', '$V_0 = 2000\\text{ mL}$'],
      steps: [
        {
          explanation: 'Compute fractional volume strain $\\Delta V / V_0 = -\\Delta P / K$.',
          math: '\\frac{\\Delta V}{V_0} = -\\frac{5.0\\times 10^7}{1.0\\times 10^{11}} = -5.0\\times 10^{-4}',
        },
        {
          explanation: 'Multiply by original volume $V_0 = 2000\\text{ mL}$.',
          math: '\\Delta V = (-5.0\\times 10^{-4})(2000\\text{ mL}) = -1.0\\text{ mL}',
        },
      ],
      answer: 'The sphere’s volume shrinks by $1.0\\text{ mL}$ ($0.05\\%$).',
    },
    simulationId: 'elasticity-moduli-bulk',
    checkYourUnderstanding: {
      prompt: 'An incompressible fluid or rubber-like solid resists volume change almost completely. What happens to its bulk modulus K and compressibility β?',
      options: [
        'K → 0 and β → ∞',
        'K → ∞ and β → 0',
        'Both K and β equal 1',
        'K becomes negative',
      ],
      correctIndex: 1,
      explanation: 'Zero ΔV for finite ΔP drives K = −ΔP / (ΔV/V₀) → ∞ and compressibility β = 1/K → 0.',
    },
    keywords: ['bulk modulus', 'hydrostatic pressure', 'compressibility', 'volumetric strain', '14.9'],
  },
  {
    id: 'shear-modulus',
    chapterId: 'elasticity',
    order: 10,
    sectionNumber: '14.10',
    title: 'Shear modulus',
    shortDescription:
      'Measure rigidity against shape distortion at constant volume: G = τ / γ = (F∥ h) / (A Δx).',
    conceptIntro:
      'Place a thick textbook flat on a desk and push horizontally across the top cover while holding the bottom cover still. The rectangular side profile skews into a parallelogram through a small angle $\\gamma$ without changing volume.',
    physicalInterpretation:
      'Shear modulus $G$ (modulus of rigidity) measures resistance to angular distortion. Ideal fluids cannot sustain static shear stress ($G = 0$), whereas crystalline solids have $G$ typically around $30\\text{–}45\\%$ of Young’s modulus $E$.',
    mathematicalFormulation: {
      summary:
        'Shear modulus divides tangential shear stress by dimensionless angular shear strain γ (in radians).',
      equations: [
        {
          label: 'Shear Modulus (Modulus of Rigidity)',
          latex: 'G = \\frac{\\tau}{\\gamma} = \\frac{F_{\\parallel}/A}{\\Delta x / h}',
          context: 'Relates tangential stress τ to angular skew γ = tan γ ≈ Δx / h in radians.',
        },
      ],
    },
    visualExplanation: {
      description:
        'A rectangular block of height h fixed at the base tilts sideways at the top by Δx = h tan γ ≈ hγ under tangential shear stress τ.',
      diagram: {
        kind: 'elast-shear-modulus',
        caption: 'Shear deformation angle γ = Δx / h under tangential load F∥ across area A.',
      },
    },
    workedExample: {
      title: 'Lateral Displacement of an Elastomeric Bridge Bearing',
      problem:
        'A rubber seismic bearing pad ($G = 1.2\\text{ MPa}$) has plan area $A = 0.25\\text{ m}^2$ and height $h = 0.080\\text{ m}$. If thermal expansion applies a horizontal shear force $F_\\parallel = 15\\text{ kN}$, find the top displacement $\\Delta x$.',
      given: ['$G = 1.2\\times 10^6\\text{ Pa}$', '$A = 0.25\\text{ m}^2$', '$h = 0.080\\text{ m}$', '$F_\\parallel = 15{,}000\\text{ N}$'],
      steps: [
        {
          explanation: 'Compute shear stress $\\tau = F_\\parallel / A$.',
          math: '\\tau = \\frac{15{,}000}{0.25} = 60{,}000\\text{ Pa} = 0.060\\text{ MPa}',
        },
        {
          explanation: 'Find shear strain $\\gamma = \\tau / G$ and lateral shift $\\Delta x = h\\gamma$.',
          math: '\\gamma = \\frac{0.060}{1.2} = 0.050\\text{ rad}, \\qquad \\Delta x = (0.080\\text{ m})(0.050) = 0.0040\\text{ m} = 4.0\\text{ mm}',
        },
      ],
      answer: 'The top of the bearing pad shifts laterally by $\\Delta x = 4.0\\text{ mm}$.',
    },
    simulationId: 'elasticity-moduli-bulk',
    checkYourUnderstanding: {
      prompt: 'For small deformations, pure shear changes a solid block’s shape from a rectangle to a parallelogram. What happens to its volume to first order?',
      options: [
        'It increases proportionally to γ',
        'It halves',
        'It remains constant (pure shear is isochoric to first order)',
        'It shrinks by Δx/h',
      ],
      correctIndex: 2,
      explanation: 'Shearing a rectangle of base b and height h into a parallelogram of base b and perpendicular height h preserves area and volume.',
    },
    keywords: ['shear modulus', 'rigidity modulus', 'shear strain', 'angle of shear', '14.10'],
  },
  {
    id: 'poissons-ratio',
    chapterId: 'elasticity',
    order: 11,
    sectionNumber: '14.11',
    title: "Poisson's ratio",
    shortDescription:
      'Relate transverse contraction to axial extension via ν = −ε⊥ / ε∥ and interpret theoretical bounds −1 ≤ ν ≤ 0.5.',
    conceptIntro:
      'Wait until you stretch a cork vs. a rubber band: cork hardly thins sideways at all ($\\nu \\approx 0$), metals thin by roughly $30\\%$ of their axial strain ($\\nu \\approx 0.30$), and soft rubber preserves volume nearly perfectly ($\\nu \\approx 0.499$).',
    physicalInterpretation:
      'Poisson’s ratio $\\nu$ quantifies how much lateral necking accompanies axial stretching. Because elastic energy must remain positive ($K > 0$ and $G > 0$), stable isotropic solids are mathematically bounded by $-1 < \\nu < 0.5$. Values approaching $0.5$ signal near-incompressibility ($\\Delta V \\to 0$); exotic auxetic foams even exhibit $\\nu < 0$, expanding sideways when pulled!',
    mathematicalFormulation: {
      summary:
        'Poisson’s ratio links transverse to axial strain and controls volumetric expansion under uniaxial stress.',
      equations: [
        {
          label: "Poisson's Ratio",
          latex: '\\nu = -\\frac{\\varepsilon_{\\perp}}{\\varepsilon_{\\parallel}} = -\\frac{\\Delta d / d_0}{\\Delta L / L_0}',
          context: 'Minus sign makes ν positive for ordinary materials.',
        },
        {
          label: 'Uniaxial Volume Strain',
          latex: '\\frac{\\Delta V}{V_0} = (1 - 2\\nu)\\varepsilon_{\\parallel}',
          context: 'Shows volume is conserved exactly at the incompressible limit ν = 0.5.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Side-by-side comparison of cork (ν ≈ 0, zero thinning), steel (ν ≈ 0.3), and rubber (ν ≈ 0.5, constant volume).',
      diagram: {
        kind: 'elast-poissons-ratio',
        caption: "Lateral necking across Poisson's ratio regimes from ν = 0 to the incompressible limit ν = 0.5.",
      },
    },
    workedExample: {
      title: 'Diameter Shrinkage of a Pulled Brass Bar',
      problem:
        'A solid brass bar ($E = 100\\text{ GPa}$, $\\nu = 0.34$) of diameter $d_0 = 20.0\\text{ mm}$ is pulled by axial stress $\\sigma = 150\\text{ MPa}$. Calculate the change in diameter $\\Delta d$.',
      given: ['$E = 100\\text{ GPa}$', '$\\nu = 0.34$', '$d_0 = 20.0\\text{ mm}$', '$\\sigma = 150\\text{ MPa}$'],
      steps: [
        {
          explanation: 'Determine axial strain $\\varepsilon_\\parallel = \\sigma / E$.',
          math: '\\varepsilon_{\\parallel} = \\frac{150\\times 10^6}{100\\times 10^9} = 1.5\\times 10^{-3}',
        },
        {
          explanation: 'Find lateral strain $\\varepsilon_\\perp = -\\nu\\varepsilon_\\parallel$ and multiply by $d_0$.',
          math: '\\varepsilon_{\\perp} = -(0.34)(1.5\\times 10^{-3}) = -5.1\\times 10^{-4}, \\qquad \\Delta d = (-5.1\\times 10^{-4})(20.0\\text{ mm}) = -0.0102\\text{ mm}',
        },
      ],
      answer: 'The diameter contracts by $0.0102\\text{ mm}$ ($10.2\\,\\mu\\text{m}$).',
    },
    simulationId: 'elasticity-stress-poisson',
    checkYourUnderstanding: {
      prompt: 'Why cannot a stable isotropic elastic solid have Poisson’s ratio ν > 0.5?',
      options: [
        'Its Young’s modulus would become infinite',
        'Its volume would shrink when pulled axially, requiring a negative bulk modulus K < 0',
        'Its shear modulus would exceed Young’s modulus',
        'It would break before any force is applied',
      ],
      correctIndex: 1,
      explanation: 'Since K = E / [3(1 − 2ν)], ν > 0.5 forces K < 0, violating thermodynamic stability.',
    },
    keywords: ["poisson's ratio", 'lateral contraction', 'incompressible', 'auxetic', '14.11'],
  },
  {
    id: 'elastic-constants-relations',
    chapterId: 'elasticity',
    order: 12,
    sectionNumber: '14.12',
    title: 'Relations between elastic constants',
    shortDescription:
      'Connect E, G, K, and ν for isotropic solids (E = 2G(1 + ν) = 3K(1 − 2ν) and 9/E = 3/G + 1/K), showing only two constants are independent.',
    conceptIntro:
      'Although we defined four elastic constants—Young’s modulus $E$, shear modulus $G$, bulk modulus $K$, and Poisson’s ratio $\\nu$—an isotropic linear elastic solid actually has only two independent constants. Knowing any two locks in the remaining two.',
    physicalInterpretation:
      'Superposing triaxial normal stresses and matching pure shear (equal opposite tensions and compressions at $45^\\circ$) connects axial extension, lateral contraction, shear skew, and volume change into exact algebraic identities.',
    mathematicalFormulation: {
      summary:
        'Exact isotropic elasticity identities convert any pair among $(E, G, K, \\nu)$ into the others.',
      equations: [
        {
          label: 'Moduli Link via Poisson’s Ratio',
          latex: 'E = 2G(1 + \\nu) = 3K(1 - 2\\nu)',
          context: 'Immediately gives G and K from E and ν.',
        },
        {
          label: 'Harmonic Moduli Identity & ν(K, G)',
          latex: '\\frac{9}{E} = \\frac{3}{G} + \\frac{1}{K}, \\qquad \\nu = \\frac{3K - 2G}{2(3K + G)}',
          context: 'Relates E directly to bulk and shear moduli without needing ν first.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Curves of G/E and K/E plotted against Poisson’s ratio ν ∈ [0, 0.5): G/E decreases smoothly from 0.50 to 0.33 while K/E diverges toward incompressibility at ν → 0.5.',
      diagram: {
        kind: 'elast-constants-relations',
        caption: 'Dimensionless modulus ratios G/E and K/E plotted across Poisson ratio ν.',
      },
    },
    workedExample: {
      title: 'Deriving Young’s Modulus and Poisson’s Ratio From K and G',
      problem:
        'A metallic alloy has shear modulus $G = 45\\text{ GPa}$ and bulk modulus $K = 120\\text{ GPa}$. Determine its Young’s modulus $E$ and Poisson’s ratio $\\nu$.',
      given: ['$G = 45\\text{ GPa}$', '$K = 120\\text{ GPa}$'],
      steps: [
        {
          explanation: 'Use $9/E = 3/G + 1/K = (9K + 3G)/(3GK)$, i.e. $E = 9KG / (3K + G)$.',
          math: 'E = \\frac{9(120)(45)}{3(120) + 45} = \\frac{48{,}600}{405} = 120\\text{ GPa}',
        },
        {
          explanation: 'Compute $\\nu$ from $E = 2G(1 + \\nu)$.',
          math: '\\nu = \\frac{E}{2G} - 1 = \\frac{120}{90} - 1 = \\frac{1}{3} \\approx 0.333',
        },
      ],
      answer: 'The alloy has $E = 120\\text{ GPa}$ and $\\nu = 0.333$.',
    },
    simulationId: 'elasticity-moduli-bulk',
    checkYourUnderstanding: {
      prompt: 'For a typical metal with Poisson’s ratio ν = 1/3, what is the ratio of shear modulus G to Young’s modulus E?',
      options: ['G = 0.50 E', 'G = 0.375 E (three-eighths of E)', 'G = E', 'G = 3E'],
      correctIndex: 1,
      explanation: 'G = E / [2(1 + 1/3)] = E / (8/3) = (3/8)E = 0.375 E.',
    },
    keywords: ['elastic constants', 'isotropic', '9/E = 3/G + 1/K', 'lame', '14.12'],
  },
  {
    id: 'elastic-strain-energy',
    chapterId: 'elasticity',
    order: 13,
    sectionNumber: '14.13',
    title: 'Elastic potential energy',
    shortDescription:
      'Compute stored mechanical work per unit volume as the triangular area under the linear stress-strain curve: u = ½σε = ½Eε² = σ²/(2E).',
    conceptIntro:
      'Stretching an elastic bar slowly from zero force up to force F does mechanical work that stays stored reversibly inside distorted interatomic bonds as elastic potential energy.',
    physicalInterpretation:
      'Because force grows linearly from $0$ to $F$ during elastic elongation $\\Delta L$, the average force is $\\frac{1}{2}F$, giving total energy $U = \\frac{1}{2}F\\Delta L$. Dividing by bar volume $V = A L_0$ yields the strain energy density $u = \\frac{1}{2}\\sigma\\varepsilon$—geometrically the triangular area beneath the $\\sigma$-$\\varepsilon$ line.',
    mathematicalFormulation: {
      summary:
        'Total elastic strain energy scales quadratically with load or strain, and energy density equals the area under the stress-strain curve.',
      equations: [
        {
          label: 'Total Axial Strain Energy',
          latex: 'U = \\frac{1}{2}F\\,\\Delta L = \\frac{F^2 L_0}{2EA} = \\frac{EA(\\Delta L)^2}{2L_0}',
          context: 'Equals the work done quasistatically by the axial load.',
        },
        {
          label: 'Strain Energy Density',
          latex: 'u = \\frac{U}{V_0} = \\int_0^{\\varepsilon} \\sigma\\,d\\varepsilon\' = \\frac{1}{2}\\sigma\\varepsilon = \\frac{1}{2}E\\varepsilon^2 = \\frac{\\sigma^2}{2E}',
          context: 'Generalizes to shear (τ² / 2G) and hydrostatic compression (P² / 2K).',
        },
      ],
    },
    visualExplanation: {
      description:
        'Shaded triangle under the linear Hooke’s-law curve from (0, 0) to (ε, σ) showing energy density u = ½σε.',
      diagram: {
        kind: 'elast-potential-energy',
        caption: 'Strain energy density u = ½σε represented as the shaded area under the σ–ε line.',
      },
    },
    workedExample: {
      title: 'Energy Stored in a Loaded Titanium Bolt',
      problem:
        'A titanium rod ($E = 110\\text{ GPa}$) of length $L_0 = 0.50\\text{ m}$ and area $A = 2.0\\times 10^{-4}\\text{ m}^2$ carries $F = 44\\text{ kN}$. Find the strain energy density $u$ and total stored energy $U$.',
      given: ['$E = 1.1\\times 10^{11}\\text{ Pa}$', '$V_0 = A L_0 = 1.0\\times 10^{-4}\\text{ m}^3$', '$F = 44{,}000\\text{ N}$'],
      steps: [
        {
          explanation: 'Compute normal stress $\\sigma = F / A$.',
          math: '\\sigma = \\frac{44{,}000}{2.0\\times 10^{-4}} = 220\\text{ MPa}',
        },
        {
          explanation: 'Evaluate strain energy density $u = \\sigma^2 / (2E)$ and multiply by volume $V_0$.',
          math: 'u = \\frac{(2.2\\times 10^8)^2}{2(1.1\\times 10^{11})} = 2.2\\times 10^5\\text{ J/m}^3, \\qquad U = u V_0 = 22.0\\text{ J}',
        },
      ],
      answer: 'Strain energy density is $220\\text{ kJ/m}^3$ and total stored energy is $U = 22.0\\text{ J}$.',
    },
    simulationId: 'elasticity-stress-poisson',
    checkYourUnderstanding: {
      prompt: 'Two bars of identical volume have different Young’s moduli (E_A = 2 E_B) and carry the same tensile stress σ. Which bar stores more elastic energy?',
      options: [
        'Bar A stores twice as much energy',
        'Bar B stores twice as much energy because u = σ² / (2E)',
        'Both store identical energy',
        'Bar A stores four times as much energy',
      ],
      correctIndex: 1,
      explanation: 'At fixed stress σ, energy density u = σ²/(2E) is larger in the more compliant material B because it stretches farther.',
    },
    keywords: ['elastic potential energy', 'strain energy density', 'work stored', 'area under stress strain', '14.13'],
  },
  {
    id: 'bending-of-beams',
    chapterId: 'elasticity',
    order: 14,
    sectionNumber: '14.14',
    title: 'Bending of beams',
    shortDescription:
      'Analyze neutral-axis curvature, linear bending stress σ(y) = −My/I, flexural rigidity EI, and deflection formulas for simply supported and cantilever beams.',
    conceptIntro:
      'When a horizontal beam sags downward under load, the top surface shortens in compression while the bottom surface stretches in tension. Along a central neutral axis between them, the longitudinal strain and stress are zero.',
    physicalInterpretation:
      'Because longitudinal strain varies linearly with vertical distance y from the neutral axis, material farthest from the neutral axis carries the highest stress ($\\sigma_{\\max} = Mc/I$). That is why structural I-beams pack flange area far from the neutral axis to boost the second moment of area $I = \\int y^2\\,dA$ without excessive weight.',
    mathematicalFormulation: {
      summary:
        'Euler-Bernoulli beam theory ties bending moment M to curvature 1/ρ, fiber stress σ(y), and transverse deflection δ.',
      equations: [
        {
          label: 'Flexure & Curvature Equations',
          latex: '\\frac{1}{\\rho} = \\frac{M}{EI}, \\qquad \\sigma(y) = -\\frac{My}{I}, \\qquad I_{\\text{rect}} = \\frac{bh^3}{12}',
          context: 'Bending stiffness scales with the cube of beam height h.',
        },
        {
          label: 'Peak Beam Deflection',
          latex: '\\delta_{\\text{simply}} = \\frac{PL^3}{48EI} \\;(\\text{center load}), \\qquad \\delta_{\\text{cant}} = \\frac{PL^3}{3EI} \\;(\\text{tip load})',
          context: 'Cantilever tip sag is 16× larger than midspan sag of an identical simply supported beam.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Deflected beam profile showing compressive stress (−σ) on the concave face, neutral axis (σ = 0) at center, and tensile stress (+σ) on the convex face.',
      diagram: {
        kind: 'elast-bending-beams',
        caption: 'Euler-Bernoulli beam deflection with neutral axis, top compression, and bottom tension.',
      },
    },
    workedExample: {
      title: 'Peak Bending Stress and Midspan Deflection',
      problem:
        'A timber joist ($E = 12\\text{ GPa}$, width $b = 10\\text{ cm}$, height $h = 10\\text{ cm}$, span $L = 4.0\\text{ m}$) is simply supported and carries a central load $P = 1200\\text{ N}$. Find $\\sigma_{\\max}$ and midspan deflection $\\delta_{\\max}$.',
      given: ['$E = 1.2\\times 10^{10}\\text{ Pa}$', '$b = h = 0.10\\text{ m}$', '$L = 4.0\\text{ m}$', '$P = 1200\\text{ N}$'],
      steps: [
        {
          explanation: 'Compute $I = bh^3/12$ and maximum bending moment $M_{\\max} = PL/4$.',
          math: 'I = \\frac{(0.10)(0.10)^3}{12} = 8.333\\times 10^{-6}\\text{ m}^4, \\qquad M_{\\max} = \\frac{1200(4.0)}{4} = 1200\\text{ N}\\cdot\\text{m}',
        },
        {
          explanation: 'Calculate outer-fiber stress ($c = h/2 = 0.05\\text{ m}$) and deflection $\\delta_{\\max} = PL^3/(48EI)$.',
          math: '\\sigma_{\\max} = \\frac{1200(0.05)}{8.333\\times 10^{-6}} = 7.2\\text{ MPa}, \\qquad \\delta_{\\max} = \\frac{1200(64)}{48(1.2\\times 10^{10})(8.333\\times 10^{-6})} = 16.0\\text{ mm}',
        },
      ],
      answer: 'Peak bending stress is $7.2\\text{ MPa}$ and midspan deflection is $16.0\\text{ mm}$.',
    },
    simulationId: 'elasticity-beam-torsion',
    checkYourUnderstanding: {
      prompt: 'If you turn a rectangular 2×4 beam on edge (doubling its vertical height h while halving width b), by what factor does its second moment I = bh³/12 increase?',
      options: [
        'It stays the same',
        'It doubles (2×)',
        'It quadruples (4×)',
        'It increases 8×',
      ],
      correctIndex: 2,
      explanation: 'I_new = (b/2)(2h)³ / 12 = (8/2) bh³/12 = 4 I_old, making the beam 4× stiffer.',
    },
    keywords: ['beam bending', 'neutral axis', 'second moment of area', 'cantilever', 'deflection', '14.14'],
  },
  {
    id: 'torsion-of-cylinders',
    chapterId: 'elasticity',
    order: 15,
    sectionNumber: '14.15',
    title: 'Torsion of cylinders',
    shortDescription:
      'Relate applied torque T to shaft twist angle φ = TL / (GJ), polar moment J = πR⁴/2, and radial shear stress τ(r) = Tr / J.',
    conceptIntro:
      'Drive axles, helicopter rotors, and precision torque wrenches transmit twisting moments along cylindrical shafts. A shaft twisted by torque $T$ rotates one end relative to the other by an angle $\\phi$ while developing circular shear stress inside.',
    physicalInterpretation:
      'In a circular shaft, shear strain and shear stress vanish at the center axis ($r = 0$) and increase linearly outward to a peak at the outer surface ($r = R$). Because outer rings carry most of the torque and stiffness scales as $R^4$, hollow shafts save substantial weight while losing very little torsional strength.',
    mathematicalFormulation: {
      summary:
        'Elastic torsion connects torque, polar moment of inertia $J$, shear modulus $G$, twist angle $\\phi$, and surface shear stress.',
      equations: [
        {
          label: 'Angle of Twist & Torsion Formula',
          latex: '\\phi = \\frac{T L}{G J}, \\qquad \\tau(r) = \\frac{T r}{J}, \\qquad \\tau_{\\max} = \\frac{T R}{J}',
          context: 'Twist angle φ is in radians; torsional stiffness is κ = GJ / L.',
        },
        {
          label: 'Polar Moment of Inertia',
          latex: 'J_{\\text{solid}} = \\frac{\\pi}{2}R^4, \\qquad J_{\\text{hollow}} = \\frac{\\pi}{2}\\left(R^4 - r_i^4\\right)',
          context: 'Shows fourth-power sensitivity to outer radius R.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Fixed left end and twisted right face of a cylinder of radius R and length L, showing helical surface twist φ and linear radial shear profile τ(r).',
      diagram: {
        kind: 'elast-torsion-cylinders',
        caption: 'Circular cylinder under torque T showing twist angle φ = TL/(GJ) and linear shear profile τ(r).',
      },
    },
    workedExample: {
      title: 'Twist Angle and Surface Shear Stress in a Steel Drive Shaft',
      problem:
        'A solid steel drive shaft ($G = 80\\text{ GPa}$) of length $L = 1.5\\text{ m}$ and radius $R = 20\\text{ mm}$ transmits torque $T = 800\\text{ N}\\cdot\\text{m}$. Find $\\tau_{\\max}$ and twist angle $\\phi$ in degrees.',
      given: ['$G = 8.0\\times 10^{10}\\text{ Pa}$', '$L = 1.5\\text{ m}$', '$R = 0.020\\text{ m}$', '$T = 800\\text{ N}\\cdot\\text{m}$'],
      steps: [
        {
          explanation: 'Compute polar moment of inertia $J = \\frac{\\pi}{2}R^4$.',
          math: 'J = \\frac{\\pi}{2}(0.020)^4 = 2.513\\times 10^{-7}\\text{ m}^4',
        },
        {
          explanation: 'Evaluate peak shear stress and twist angle.',
          math: '\\tau_{\\max} = \\frac{800(0.020)}{2.513\\times 10^{-7}} \\approx 63.7\\text{ MPa}, \\qquad \\phi = \\frac{800(1.5)}{(8.0\\times 10^{10})(2.513\\times 10^{-7})} = 0.0597\\text{ rad} \\approx 3.42^\\circ',
        },
      ],
      answer: 'Surface shear stress is $63.7\\text{ MPa}$ and twist angle is $3.42^\\circ$.',
    },
    simulationId: 'elasticity-beam-torsion',
    checkYourUnderstanding: {
      prompt: 'If a solid shaft is bored out to a hollow tube with inner radius r_i = 0.5 R (retaining the same outer radius R), how much of its polar moment J remains?',
      options: [
        '50% remains',
        '75% remains',
        '93.75% remains (since 1 − 0.5⁴ = 15/16)',
        '25% remains',
      ],
      correctIndex: 2,
      explanation: 'J scales with R⁴ − r_i⁴ = R⁴(1 − 0.5⁴) = 0.9375 R⁴, so removing the central 25% of area cuts torsional stiffness by only 6.25%.',
    },
    keywords: ['torsion', 'polar moment of inertia', 'angle of twist', 'drive shaft', '14.15'],
  },
  {
    id: 'elastic-stability-buckling',
    chapterId: 'elasticity',
    order: 16,
    sectionNumber: '14.16',
    title: 'Elastic stability and buckling',
    shortDescription:
      'Predict sudden lateral instability of slender columns using Euler’s critical buckling formula P_cr = π² E I / (K L)² across pinned and fixed end constraints.',
    conceptIntro:
      'Push lightly down on a plastic ruler standing on end and it stays straight in pure compression. Push just past a threshold force and it snaps suddenly sideways into a bowed curve—an elastic stability failure called buckling that occurs well below the material’s compressive strength.',
    physicalInterpretation:
      'Euler buckling represents an energy bifurcation: above the critical load $P_{\\text{cr}}$, bending sideways lowers total potential energy (gravitational/load work beats bending strain energy). Notice $P_{\\text{cr}}$ depends on bending stiffness $EI$ and effective length $(KL)^2$, NOT on material yield strength!',
    mathematicalFormulation: {
      summary:
        'Euler’s column formula predicts critical load using the minimum cross-sectional second moment $I_{\\min}$ and end-support effective length factor $K$.',
      equations: [
        {
          label: 'Euler Critical Buckling Load',
          latex: 'P_{\\text{cr}} = \\frac{\\pi^2 E I_{\\min}}{(K L)^2}, \\qquad \\sigma_{\\text{cr}} = \\frac{\\pi^2 E}{\\lambda^2}',
          context: 'Slenderness ratio λ = KL / r_g controls transition from elastic buckling to yielding.',
        },
        {
          label: 'Boundary Condition Factors K',
          latex: 'K_{\\text{fixed-free}} = 2.0, \\quad K_{\\text{pinned-pinned}} = 1.0, \\quad K_{\\text{fixed-pinned}} \\approx 0.7, \\quad K_{\\text{fixed-fixed}} = 0.5',
          context: 'Clamping both ends multiplies buckling load by 4× compared to pinned ends.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Slender column bifurcation: straight compression below P_cr, lateral half-sine buckling mode at P ≥ P_cr, and comparison of K = 2, 1, 0.7, 0.5 end conditions.',
      diagram: {
        kind: 'elast-stability-buckling',
        caption: 'Euler buckling mode shapes and critical load dependence on effective length factor K.',
      },
    },
    workedExample: {
      title: 'Critical Buckling Load of a Pinned vs. Fixed Steel Strut',
      problem:
        'A square steel strut ($E = 200\\text{ GPa}$, $20\\text{ mm}\\times 20\\text{ mm}$, length $L = 2.0\\text{ m}$) is axially compressed. Find Euler’s critical load $P_{\\text{cr}}$ for pinned-pinned ends ($K = 1.0$) and fixed-fixed ends ($K = 0.5$).',
      given: ['$E = 2.0\\times 10^{11}\\text{ Pa}$', '$b = h = 0.020\\text{ m}$', '$L = 2.0\\text{ m}$'],
      steps: [
        {
          explanation: 'Compute minimum second moment of area $I_{\\min} = b^4 / 12$.',
          math: 'I_{\\min} = \\frac{(0.020)^4}{12} = 1.333\\times 10^{-8}\\text{ m}^4',
        },
        {
          explanation: 'Apply $P_{\\text{cr}} = \\pi^2 E I_{\\min} / (KL)^2$ for $K = 1.0$ and $K = 0.5$.',
          math: 'P_{\\text{pinned}} = \\frac{\\pi^2(2.0\\times 10^{11})(1.333\\times 10^{-8})}{(2.0)^2} \\approx 6.58\\text{ kN}, \\qquad P_{\\text{fixed-fixed}} = 4 P_{\\text{pinned}} \\approx 26.3\\text{ kN}',
        },
      ],
      answer: 'Euler buckling occurs at $6.58\\text{ kN}$ (pinned-pinned) and $26.3\\text{ kN}$ (fixed-fixed).',
    },
    simulationId: 'elasticity-buckling',
    checkYourUnderstanding: {
      prompt: 'A pinned-pinned slender steel column buckles at 40 kN. If you switch to a higher-strength steel alloy with double the yield stress but the same Young’s modulus E, what happens to the elastic buckling load?',
      options: [
        'It doubles to 80 kN',
        'It stays at 40 kN because Euler buckling depends on stiffness E and geometry, not yield strength',
        'It drops to 20 kN',
        'It quadruples to 160 kN',
      ],
      correctIndex: 1,
      explanation: 'P_cr = π²EI / (KL)² depends only on Young’s modulus E and geometry I/(KL)², not on yield strength σ_y.',
    },
    keywords: ['buckling', 'euler column', 'critical load', 'effective length', 'elastic stability', '14.16'],
  },
];
