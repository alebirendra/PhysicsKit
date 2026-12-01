import type { PracticeQuestion } from '../../../../types/physics';

export const ELASTICITY_EXERCISES: PracticeQuestion[] = [
  {
    id: 'elast-q1',
    chapterId: 'elasticity',
    topicId: 'elastic-plastic-deformation',
    difficulty: 'Easy',
    type: 'conceptual',
    prompt:
      'A ductile aluminum specimen is stretched past its yield point to total strain $\\varepsilon = 0.012$ and then unloaded to zero stress along slope $E$. Which statement describes its final state?',
    options: [
      'It returns completely to zero strain because metals are elastic.',
      'Only the elastic component σ/E recovers, leaving permanent plastic strain.',
      'Young’s modulus drops to zero permanently.',
      'The specimen elongates further during unloading.',
    ],
    correctOptionIndex: 1,
    explanation:
      'Above the yield point, irreversible dislocation slip occurs. Unloading recovers only $\\varepsilon_{\\text{el}} = \\sigma/E$, leaving permanent set $\\varepsilon_{\\text{pl}} = \\varepsilon - \\sigma/E$.',
  },
  {
    id: 'elast-q2',
    chapterId: 'elasticity',
    topicId: 'normal-stress',
    difficulty: 'Easy',
    type: 'numerical',
    prompt:
      'An axial compressive load of $60\\text{ kN}$ acts on a square concrete pillar of side $50\\text{ mm}$. Compute the magnitude of normal compressive stress in MPa.',
    numericAnswer: 24,
    numericTolerance: 0.3,
    unit: 'MPa',
    explanation:
      'Cross-sectional area is $A = (0.050\\text{ m})^2 = 2.5\\times 10^{-3}\\text{ m}^2$. Stress magnitude is $\\sigma = 60{,}000 / (2.5\\times 10^{-3}) = 24\\text{ MPa}$.',
  },
  {
    id: 'elast-q3',
    chapterId: 'elasticity',
    topicId: 'shear-stress',
    difficulty: 'Easy',
    type: 'numerical',
    prompt:
      'A single bolt of cross-sectional area $A = 2.0\\times 10^{-4}\\text{ m}^2$ resists a tangential sliding force $F_\\parallel = 14\\text{ kN}$ across one shear plane. What is the average shear stress in MPa?',
    numericAnswer: 70,
    numericTolerance: 0.5,
    unit: 'MPa',
    explanation:
      'Average shear stress is $\\tau = F_\\parallel / A = 14{,}000\\text{ N} / (2.0\\times 10^{-4}\\text{ m}^2) = 70\\text{ MPa}$.',
  },
  {
    id: 'elast-q4',
    chapterId: 'elasticity',
    topicId: 'longitudinal-strain',
    difficulty: 'Easy',
    type: 'true-false',
    prompt:
      'True or False: Within the linear elastic regime, a $4.0\\text{ m}$ steel cable and a $2.0\\text{ m}$ steel cable of the same diameter under the same tensile load experience the exact same longitudinal strain $\\varepsilon$, even though the longer cable has twice the elongation $\\Delta L$.',
    options: ['True', 'False'],
    correctOptionIndex: 0,
    explanation:
      'True. Both cables carry the same stress $\\sigma = F/A$ and therefore the same strain $\\varepsilon = \\sigma/E$, while $\\Delta L = \\varepsilon L_0$ doubles when $L_0$ doubles.',
  },
  {
    id: 'elast-q5',
    chapterId: 'elasticity',
    topicId: 'youngs-modulus',
    difficulty: 'Medium',
    type: 'diagram',
    diagram: {
      kind: 'elasticity-tensile-poisson',
      title: 'Axially Loaded Bar With Longitudinal Stretch and Lateral Contraction',
    },
    prompt:
      'In the diagram, a $2.0\\text{ m}$ bar of $20\\text{ mm}\\times 20\\text{ mm}$ cross-section ($E = 200\\text{ GPa}$, $\\nu = 0.30$) is pulled by $F = 40\\text{ kN}$. Find its axial elongation $\\Delta L$ in millimeters.',
    numericAnswer: 1.0,
    numericTolerance: 0.03,
    unit: 'mm',
    explanation:
      'Stress $\\sigma = 40{,}000 / 4.0\\times 10^{-4} = 100\\text{ MPa}$, axial strain $\\varepsilon_\\parallel = 100\\times 10^6 / 200\\times 10^9 = 5.0\\times 10^{-4}$, so $\\Delta L = (5.0\\times 10^{-4})(2000\\text{ mm}) = 1.0\\text{ mm}$.',
  },
  {
    id: 'elast-q6',
    chapterId: 'elasticity',
    topicId: 'poissons-ratio',
    difficulty: 'Medium',
    type: 'numerical',
    prompt:
      'Continuing with the bar from the tensile-Poisson setup ($w_0 = 20.0\\text{ mm}$, $\\varepsilon_\\parallel = 5.0\\times 10^{-4}$, $\\nu = 0.30$), find the magnitude of transverse width contraction $|\\Delta w|$ in micrometers ($\\mu\\text{m}$).',
    numericAnswer: 3.0,
    numericTolerance: 0.1,
    unit: 'μm',
    explanation:
      'Lateral strain is $\\varepsilon_\\perp = -\\nu\\varepsilon_\\parallel = -0.30(5.0\\times 10^{-4}) = -1.5\\times 10^{-4}$, so $|\\Delta w| = (1.5\\times 10^{-4})(20{,}000\\,\\mu\\text{m}) = 3.0\\,\\mu\\text{m}$.',
  },
  {
    id: 'elast-q7',
    chapterId: 'elasticity',
    topicId: 'bulk-modulus',
    difficulty: 'Medium',
    type: 'numerical',
    prompt:
      'A fluid with bulk modulus $K = 2.0\\text{ GPa}$ undergoes a uniform pressure increase $\\Delta P = 40\\text{ MPa}$ inside a rigid cylinder. What is the magnitude of its percentage volume decrease $|\\Delta V / V_0| \\times 100\\%$?',
    numericAnswer: 2.0,
    numericTolerance: 0.05,
    unit: '%',
    explanation:
      '$|\\Delta V / V_0| = \\Delta P / K = (40\\times 10^6)/(2.0\\times 10^9) = 0.020 = 2.0\\%$.',
  },
  {
    id: 'elast-q8',
    chapterId: 'elasticity',
    topicId: 'shear-modulus',
    difficulty: 'Medium',
    type: 'numerical',
    prompt:
      'A rectangular rubber block of height $h = 50\\text{ mm}$ and top area $A = 10\\text{ cm}^2$ ($G = 5.0\\text{ MPa}$) is subjected to a tangential force $F_\\parallel = 250\\text{ N}$. Calculate the lateral displacement $\\Delta x$ of its top face in millimeters.',
    numericAnswer: 2.5,
    numericTolerance: 0.08,
    unit: 'mm',
    explanation:
      'Shear stress $\\tau = 250 / (10\\times 10^{-4}) = 0.25\\text{ MPa}$. Shear strain $\\gamma = 0.25 / 5.0 = 0.050\\text{ rad}$, giving $\\Delta x = h\\gamma = 50(0.050) = 2.5\\text{ mm}$.',
  },
  {
    id: 'elast-q9',
    chapterId: 'elasticity',
    topicId: 'elastic-constants-relations',
    difficulty: 'Medium',
    type: 'numerical',
    prompt:
      'An isotropic metal has Young’s modulus $E = 130\\text{ GPa}$ and Poisson’s ratio $\\nu = 0.30$. Calculate its shear modulus $G$ in GPa.',
    numericAnswer: 50,
    numericTolerance: 0.5,
    unit: 'GPa',
    explanation:
      'Using $E = 2G(1 + \\nu)$, $G = 130 / [2(1 + 0.30)] = 130 / 2.60 = 50\\text{ GPa}$.',
  },
  {
    id: 'elast-q10',
    chapterId: 'elasticity',
    topicId: 'elastic-constants-relations',
    difficulty: 'Hard',
    type: 'numerical',
    prompt:
      'An alloy has bulk modulus $K = 160\\text{ GPa}$ and shear modulus $G = 60\\text{ GPa}$. Using $9/E = 3/G + 1/K$, find its Young’s modulus $E$ in GPa.',
    numericAnswer: 160,
    numericTolerance: 0.5,
    unit: 'GPa',
    explanation:
      '$9/E = 3/60 + 1/160 = 1/20 + 1/160 = 9/160\\text{ GPa}^{-1}$, so $E = 160\\text{ GPa}$.',
  },
  {
    id: 'elast-q11',
    chapterId: 'elasticity',
    topicId: 'elastic-strain-energy',
    difficulty: 'Medium',
    type: 'numerical',
    prompt:
      'A titanium bar ($E = 100\\text{ GPa}$, volume $V_0 = 2.0\\times 10^{-4}\\text{ m}^3$) carries uniform axial stress $\\sigma = 200\\text{ MPa}$ inside the elastic limit. Calculate total stored elastic potential energy $U$ in joules.',
    numericAnswer: 40,
    numericTolerance: 0.5,
    unit: 'J',
    explanation:
      'Energy density $u = \\sigma^2 / (2E) = (2.0\\times 10^8)^2 / (2.0\\times 10^{11}) = 2.0\\times 10^5\\text{ J/m}^3$, so $U = u V_0 = 40\\text{ J}$.',
  },
  {
    id: 'elast-q12',
    chapterId: 'elasticity',
    topicId: 'elastic-hookes-law',
    difficulty: 'Easy',
    type: 'multiple-choice',
    prompt:
      'Which expression correctly gives the effective axial spring constant $k$ of a uniform elastic bar of length $L$, cross-sectional area $A$, and Young’s modulus $E$?',
    options: ['k = E L / A', 'k = E A / L', 'k = A / (E L)', 'k = E A L'],
    correctOptionIndex: 1,
    explanation:
      'From $\\sigma = E\\varepsilon$, $F/A = E(\\Delta L/L)$, so $F = (EA/L)\\Delta L = k\\Delta L$.',
  },
  {
    id: 'elast-q13',
    chapterId: 'elasticity',
    topicId: 'bending-of-beams',
    difficulty: 'Hard',
    type: 'diagram',
    diagram: {
      kind: 'elasticity-beam-bending',
      title: 'Simply Supported Timber Beam Under Midspan Load',
    },
    prompt:
      'The simply supported rectangular beam ($E = 12\\text{ GPa}$, $b = 10\\text{ cm}$, $h = 10\\text{ cm}$, $L = 4.0\\text{ m}$) carries central load $P = 1200\\text{ N}$. Find the peak bending stress $\\sigma_{\\max}$ at the outer fibers in MPa.',
    numericAnswer: 7.2,
    numericTolerance: 0.15,
    unit: 'MPa',
    explanation:
      '$I = bh^3/12 = (0.10)^4/12 = 8.333\\times 10^{-6}\\text{ m}^4$, $M_{\\max} = PL/4 = 1200\\text{ N}\\cdot\\text{m}$, and $c = 0.050\\text{ m}$, giving $\\sigma_{\\max} = Mc/I = 7.2\\text{ MPa}$.',
  },
  {
    id: 'elast-q14',
    chapterId: 'elasticity',
    topicId: 'bending-of-beams',
    difficulty: 'Hard',
    type: 'multiple-choice',
    prompt:
      'Two cantilever beams of identical length $L$ and material $E$ carry the same tip load $P$. Beam 2 has twice the vertical height $h$ and the same width $b$ as Beam 1. What is the ratio of their tip deflections $\\delta_2 / \\delta_1$?',
    options: ['1/2', '1/4', '1/8', '1/16'],
    correctOptionIndex: 2,
    explanation:
      'Deflection scales inversely with $I = bh^3/12$. Doubling $h$ multiplies $I$ by $2^3 = 8$, cutting deflection to $1/8$.',
  },
  {
    id: 'elast-q15',
    chapterId: 'elasticity',
    topicId: 'torsion-of-cylinders',
    difficulty: 'Hard',
    type: 'numerical',
    prompt:
      'A solid circular shaft of radius $R = 20\\text{ mm}$, length $L = 1.0\\text{ m}$, and shear modulus $G = 80\\text{ GPa}$ is twisted by torque $T = 400\\text{ N}\\cdot\\text{m}$. Using $J = \\frac{\\pi}{2}R^4$, compute the twist angle $\\phi$ in milliradians (mrad).',
    numericAnswer: 19.89,
    numericTolerance: 0.4,
    unit: 'mrad',
    explanation:
      '$J = \\frac{\\pi}{2}(0.020)^4 = 2.513\\times 10^{-7}\\text{ m}^4$. Twist $\\phi = TL/(GJ) = 400 / (8.0\\times 10^{10}\\times 2.513\\times 10^{-7}) \\approx 0.01989\\text{ rad} = 19.89\\text{ mrad}$.',
  },
  {
    id: 'elast-q16',
    chapterId: 'elasticity',
    topicId: 'elastic-stability-buckling',
    difficulty: 'Hard',
    type: 'diagram',
    diagram: {
      kind: 'elasticity-column-buckling',
      title: 'Slender Euler Column With Clamped vs. Pinned Ends',
    },
    prompt:
      'A slender column with both ends pinned ($K = 1.0$) has Euler critical buckling load $P_{\\text{cr}} = 25\\text{ kN}$. If both ends are clamped rigidly ($K = 0.5$) without changing length or cross-section, what is the new Euler critical load in kN?',
    numericAnswer: 100,
    numericTolerance: 0.5,
    unit: 'kN',
    explanation:
      'Because $P_{\\text{cr}} \\propto 1/K^2$, halving $K$ from $1.0$ to $0.5$ increases $P_{\\text{cr}}$ by $4\\times$: $4 \\times 25\\text{ kN} = 100\\text{ kN}$.',
  },
  {
    id: 'elast-q17',
    chapterId: 'elasticity',
    topicId: 'lateral-strain',
    difficulty: 'Medium',
    type: 'conceptual',
    prompt:
      'If a rubber block approaches the incompressible limit $\\nu \\to 0.5$, what happens to the ratio $K/G$ and to the volume change during uniaxial tension?',
    options: [
      'K/G → 0 and volume doubles',
      'K/G → ∞ and volume remains virtually constant (ΔV/V → 0)',
      'K/G → 1 and the block fractures immediately',
      'G becomes infinite while K drops to zero',
    ],
    correctOptionIndex: 1,
    explanation:
      'As $\\nu \\to 0.5$, $(1 - 2\\nu) \\to 0$, so bulk modulus $K = E/[3(1-2\\nu)] \\to \\infty$ and volumetric strain $(1-2\\nu)\\varepsilon_\\parallel \\to 0$.',
  },
];
