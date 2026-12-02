import type { PracticeQuestion } from '../../../../types/physics';

export const GRAVITATION_EXERCISES: PracticeQuestion[] = [
  {
    id: 'grav-q1',
    chapterId: 'gravitation',
    topicId: 'universal-law-of-gravitation',
    difficulty: 'Easy',
    type: 'multiple-choice',
    prompt:
      'Two point masses attract each other with gravitational force $F$ at separation $r$. If one mass is tripled and the separation is doubled, what is the new gravitational force?',
    options: ['3F/2', '3F/4', '9F/4', '3F/8'],
    correctOptionIndex: 1,
    explanation:
      'By $F = G m_1 m_2 / r^2$, tripling $m_1$ multiplies the numerator by 3 while doubling $r$ multiplies the denominator by $2^2 = 4$, giving $\\frac{3}{4}F$.',
  },
  {
    id: 'grav-q2',
    chapterId: 'gravitation',
    topicId: 'gravitational-field',
    difficulty: 'Easy',
    type: 'numerical',
    prompt:
      'A planet has surface gravitational field $g_0 = 10.0\\text{ m/s}^2$ at radius $R$. Compute the gravitational field magnitude in $\\text{m/s}^2$ at altitude $h = R$ above its surface (so $r = 2R$).',
    numericAnswer: 2.5,
    numericTolerance: 0.05,
    unit: 'm/s²',
    explanation:
      'Outside the sphere, $g(r) = g_0 (R/r)^2$. At $r = 2R$, $g = 10.0 / 2^2 = 2.5\\text{ m/s}^2$.',
  },
  {
    id: 'grav-q3',
    chapterId: 'gravitation',
    topicId: 'gravitational-potential',
    difficulty: 'Easy',
    type: 'conceptual',
    prompt:
      'Why is gravitational potential $\\Phi(r)$ negative near any finite system of masses when the zero reference is placed at infinity?',
    options: [
      'Because mass can sometimes repel at short distances',
      'Because gravity is strictly attractive, so positive external work is needed to lift a unit mass outward to $\\Phi(\\infty)=0$',
      'Because gravitational field points radially outward',
      'Because kinetic energy is always negative',
    ],
    correctOptionIndex: 1,
    explanation:
      'Moving a unit mass from $r$ to $\\infty$ requires positive external work against inward attraction, raising $\\Phi$ up to 0 at infinity; therefore $\\Phi(r) < 0$ everywhere finite.',
  },
  {
    id: 'grav-q4',
    chapterId: 'gravitation',
    topicId: 'shell-theorem',
    difficulty: 'Easy',
    type: 'true-false',
    prompt:
      'True or False: Inside a uniform hollow spherical shell of mass $M$ and radius $R$, the gravitational field $g$ is zero everywhere, and the gravitational potential $\\Phi$ equals the constant surface value $-GM/R$.',
    options: ['True', 'False'],
    correctOptionIndex: 0,
    explanation:
      'True. By Newton’s Shell Theorem, $g = -d\\Phi/dr = 0$ everywhere for $r < R$, so $\\Phi$ cannot vary inside and stays equal to its boundary value $-GM/R$.',
  },
  {
    id: 'grav-q5',
    chapterId: 'gravitation',
    topicId: 'universal-law-of-gravitation',
    difficulty: 'Medium',
    type: 'diagram',
    diagram: {
      kind: 'grav-inverse-square-pair',
      title: 'Two-Source Equal Masses Along the x-Axis',
    },
    prompt:
      'In the diagram, two equal masses $M$ sit at $x = -d$ and $x = +d$. At the symmetry point $P$ on the perpendicular bisector at height $y = d$, what is the net gravitational potential $\\Phi(P)$ in units of $GM/d$? (Enter the signed number.)',
    numericAnswer: -1.414,
    numericTolerance: 0.04,
    unit: 'GM/d',
    explanation:
      'Each mass lies at distance $r = \\sqrt{d^2 + d^2} = \\sqrt{2}\\,d$ from $P$. Scalar potentials add: $\\Phi(P) = -\\frac{GM}{\\sqrt{2}d} - \\frac{GM}{\\sqrt{2}d} = -\\sqrt{2}\\,\\frac{GM}{d} \\approx -1.414\\,GM/d$.',
  },
  {
    id: 'grav-q6',
    chapterId: 'gravitation',
    topicId: 'gravitation-potential-energy',
    difficulty: 'Medium',
    type: 'numerical',
    prompt:
      'A satellite moves in a stable circular orbit at speed $v_{\\text{circ}} = 7.50\\text{ km/s}$. What minimum speed in $\\text{km/s}$ must it achieve at that exact radius to escape to infinity?',
    numericAnswer: 10.61,
    numericTolerance: 0.15,
    unit: 'km/s',
    explanation:
      'At any orbital radius $r$, $v_{\\text{esc}} = \\sqrt{2GM/r} = \\sqrt{2}\\,v_{\\text{circ}} = 1.4142 \\times 7.50 \\approx 10.61\\text{ km/s}$.',
  },
  {
    id: 'grav-q7',
    chapterId: 'gravitation',
    topicId: 'continuous-gravitational-field',
    difficulty: 'Medium',
    type: 'multiple-choice',
    prompt:
      'A thin uniform circular ring of mass $M$ and radius $a$ lies in the $xy$-plane. At what axial height $z > 0$ does its on-axis gravitational field $g_z(z)$ attain its peak magnitude?',
    options: ['z = 0', 'z = a / √2', 'z = a', 'z = √2 a'],
    correctOptionIndex: 1,
    explanation:
      'Maximizing $z(z^2 + a^2)^{-3/2}$ gives $(z^2 + a^2) - 3z^2 = 0 \\implies z = a/\\sqrt{2}$.',
  },
  {
    id: 'grav-q8',
    chapterId: 'gravitation',
    topicId: 'spherical-gravitational-field',
    difficulty: 'Medium',
    type: 'numerical',
    prompt:
      'A uniform spherical asteroid of radius $R$ has surface gravity $g_0 = 0.80\\text{ m/s}^2$. Find the gravitational field in $\\text{m/s}^2$ inside a mine shaft at radial distance $r = 0.35 R$ from its center.',
    numericAnswer: 0.28,
    numericTolerance: 0.01,
    unit: 'm/s²',
    explanation:
      'Inside a uniform sphere, $g(r) = g_0 (r/R) = 0.80 \\times 0.35 = 0.28\\text{ m/s}^2$.',
  },
  {
    id: 'grav-q9',
    chapterId: 'gravitation',
    topicId: 'gauss-law-gravitation',
    difficulty: 'Medium',
    type: 'diagram',
    diagram: {
      kind: 'grav-shell-gauss-profile',
      title: 'Concentric Thick Shell With Central Empty Cavity',
    },
    prompt:
      'In the diagram, a uniform spherical shell has inner cavity radius $R_{\\text{in}} = 0.5 R$, outer radius $R$, and total wall mass $M$. What is the ratio of the enclosed mass at $r = 0.8 R$ to $M$? (Give a decimal between 0 and 1.)',
    numericAnswer: 0.442,
    numericTolerance: 0.02,
    unit: 'M',
    explanation:
      'Uniform density gives $M_{\\text{enc}}/M = (0.8^3 - 0.5^3)/(1^3 - 0.5^3) = (0.512 - 0.125)/(1 - 0.125) = 0.387/0.875 \\approx 0.442$.',
  },
  {
    id: 'grav-q10',
    chapterId: 'gravitation',
    topicId: 'gravitational-poisson-equation',
    difficulty: 'Medium',
    type: 'multiple-choice',
    prompt:
      'Inside a uniform spherical cloud of constant density $\\rho_0$, which statement accurately characterizes $\\nabla^2 \\Phi$?',
    options: [
      '∇²Φ = 0 everywhere inside the cloud',
      '∇²Φ = −4πGρ₀, pointing downward',
      '∇²Φ = 4πGρ₀ > 0, constant throughout the uniform interior',
      '∇²Φ diverges as 1/r at the center',
    ],
    correctOptionIndex: 2,
    explanation:
      'By Poisson’s equation $\\nabla^2 \\Phi = 4\\pi G \\rho_0$, uniform positive mass density generates a constant positive Laplacian throughout the interior.',
  },
  {
    id: 'grav-q11',
    chapterId: 'gravitation',
    topicId: 'gravitational-laplace-equation',
    difficulty: 'Hard',
    type: 'conceptual',
    prompt:
      'Why does Laplace’s equation $\\nabla^2 \\Phi = 0$ make a 3D static gravitational trap in empty space impossible?',
    options: [
      'Because gravity acts only over short ranges in vacuum',
      'Because at any 3D local potential minimum $\\nabla^2 \\Phi > 0$, contradicting $\\nabla^2 \\Phi = 0$ in source-free space',
      'Because $\\Phi(r)$ is constant everywhere in vacuum',
      'Because Newton’s third law forbids zero-field saddle points',
    ],
    correctOptionIndex: 1,
    explanation:
      'A strict 3D minimum of $\\Phi$ requires positive second derivatives summing to $\\nabla^2 \\Phi > 0$, which violates Laplace’s equation $\\nabla^2 \\Phi = 0$ wherever $\\rho = 0$.',
  },
  {
    id: 'grav-q12',
    chapterId: 'gravitation',
    topicId: 'continuous-gravitational-field',
    difficulty: 'Hard',
    type: 'numerical',
    prompt:
      'A thin uniform rod of length $L = 4.0\\text{ m}$ lies along the $x$-axis from $x = 0$ to $x = 4.0\\text{ m}$. A point mass sits at $x = 6.0\\text{ m}$ (distance $d = 2.0\\text{ m}$ from the near end). Compute the ratio $g_{\\text{rod}} / g_{\\text{point}}$, where $g_{\\text{point}}$ places all mass $M$ at the rod’s midpoint ($x = 2.0\\text{ m}$, distance $4.0\\text{ m}$ from the probe).',
    numericAnswer: 1.333,
    numericTolerance: 0.03,
    unit: 'ratio',
    explanation:
      'Exact rod field is $g_{\\text{rod}} = \\frac{GM}{d(d+L)} = \\frac{GM}{2\\times 6} = \\frac{GM}{12}$. Placing all mass at the center ($r = 4\\text{ m}$) gives $g_{\\text{point}} = \\frac{GM}{16}$, so $g_{\\text{rod}}/g_{\\text{point}} = 16/12 = 1.333$.',
  },
  {
    id: 'grav-q13',
    chapterId: 'gravitation',
    topicId: 'gravitational-self-energy',
    difficulty: 'Hard',
    type: 'diagram',
    diagram: {
      kind: 'grav-self-binding-layers',
      title: 'Concentric Spherical Shell Assembly vs. Core Concentration',
    },
    prompt:
      'As shown in the diagram, Planet A has uniform density ($k_g = 0.60$) while Planet B has identical total mass $M$ and outer radius $R$ but an $n = 1$ polytropic density profile ($k_g = 0.75$). Find the ratio of binding energies $E_{b,B} / E_{b,A}$.',
    numericAnswer: 1.25,
    numericTolerance: 0.02,
    unit: 'ratio',
    explanation:
      'Since $E_b = k_g G M^2 / R$, the binding energy ratio at fixed $M$ and $R$ equals $k_{g,B}/k_{g,A} = 0.75 / 0.60 = 1.25$.',
  },
  {
    id: 'grav-q14',
    chapterId: 'gravitation',
    topicId: 'gravitational-binding-energy',
    difficulty: 'Hard',
    type: 'numerical',
    prompt:
      'Two uniform spherical planets share the exact same mean density $\\rho_0$, and Planet 2 has twice the radius of Planet 1 ($R_2 = 2R_1$). By what factor is Planet 2’s gravitational binding energy $E_{b,2}$ larger than $E_{b,1}$?',
    numericAnswer: 32,
    numericTolerance: 0.1,
    unit: '×',
    explanation:
      'At constant mean density $\\rho_0$, mass scales as $M \\propto R^3$, so $E_b = \\frac{3GM^2}{5R} \\propto R^6 / R = R^5$. Doubling radius gives $2^5 = 32$.',
  },
];
