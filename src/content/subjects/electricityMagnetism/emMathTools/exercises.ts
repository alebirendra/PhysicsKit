import type { PracticeQuestion } from '../../../../types/physics';

export const EM_MATH_TOOLS_EXERCISES: PracticeQuestion[] = [
  {
    id: 'em-math-q1',
    chapterId: 'em-math-tools',
    topicId: 'em-math-vector-algebra',
    difficulty: 'Easy',
    type: 'conceptual',
    prompt:
      'Using the BAC–CAB vector triple product identity, what does $\\hat{k} \\times (\\mathbf{E} \\times \\hat{k})$ reduce to when $\\mathbf{E} = E_x\\hat{i} + E_y\\hat{j} + E_z\\hat{k}$?',
    options: [
      '$E_x\\hat{i} + E_y\\hat{j}$ (the component perpendicular to $\\hat{k}$)',
      '$E_z\\hat{k}$ (the component parallel to $\\hat{k}$)',
      '$\\mathbf{0}$ identically for every vector $\\mathbf{E}$',
      '$-E_y\\hat{i} + E_x\\hat{j}$',
    ],
    correctOptionIndex: 0,
    explanation:
      'By $\\mathbf{A}\\times(\\mathbf{B}\\times\\mathbf{C}) = \\mathbf{B}(\\mathbf{A}\\cdot\\mathbf{C}) - \\mathbf{C}(\\mathbf{A}\\cdot\\mathbf{B})$, $\\hat{k}\\times(\\mathbf{E}\\times\\hat{k}) = \\mathbf{E}(\\hat{k}\\cdot\\hat{k}) - \\hat{k}(\\hat{k}\\cdot\\mathbf{E}) = \\mathbf{E} - E_z\\hat{k} = E_x\\hat{i} + E_y\\hat{j}$.',
  },
  {
    id: 'em-math-q2',
    chapterId: 'em-math-tools',
    topicId: 'em-math-gradient',
    difficulty: 'Easy',
    type: 'numerical',
    prompt:
      'An electrostatic potential is $V(x,y) = 4x^2 - 3xy$ (in volts, coordinates in meters). Calculate the $x$-component of electric field $E_x$ at $(x,y) = (2, 1)$ in V/m.',
    numericAnswer: -13,
    numericTolerance: 0.1,
    unit: 'V/m',
    explanation:
      '$E_x = -\\partial V/\\partial x = -(8x - 3y)$. At $(2,1)$, $E_x = -(16 - 3) = -13\\text{ V/m}$.',
  },
  {
    id: 'em-math-q3',
    chapterId: 'em-math-tools',
    topicId: 'em-math-divergence',
    difficulty: 'Easy',
    type: 'numerical',
    prompt:
      'Inside a charged medium, the electric field is $\\mathbf{E}(x,y,z) = (5x\\hat{x} + 3y\\hat{y} - 2z\\hat{z})\\text{ V/m}$. What is the constant divergence $\\nabla\\cdot\\mathbf{E}$ everywhere in $\\text{V/m}^2$?',
    numericAnswer: 6,
    numericTolerance: 0.05,
    unit: 'V/m²',
    explanation:
      '$\\nabla\\cdot\\mathbf{E} = \\partial_x(5x) + \\partial_y(3y) + \\partial_z(-2z) = 5 + 3 - 2 = 6\\text{ V/m}^2$.',
  },
  {
    id: 'em-math-q4',
    chapterId: 'em-math-tools',
    topicId: 'em-math-divergence-theorem',
    difficulty: 'Medium',
    type: 'diagram',
    prompt:
      'As shown in the Gaussian cylinder diagram, the outward electric flux is $\\Phi_{\\text{side}} = +28\\text{ N}\\cdot\\text{m}^2/\\text{C}$ through the curved wall, $+14\\text{ N}\\cdot\\text{m}^2/\\text{C}$ through the top lid, and $-6\\text{ N}\\cdot\\text{m}^2/\\text{C}$ through the bottom lid. Using Gauss’s Divergence Theorem, what is $\\iiint_{\\mathcal{V}} (\\nabla\\cdot\\mathbf{E})\\,d\\tau$ inside the cylinder?',
    diagram: {
      kind: 'em-math-flux-gauss-q',
      title: 'Gaussian cylinder flux contributions across top, bottom, and side faces',
    },
    numericAnswer: 36,
    numericTolerance: 0.2,
    unit: 'N·m²/C',
    explanation:
      'By Gauss’s Divergence Theorem, the volume integral of $\\nabla\\cdot\\mathbf{E}$ equals total outward surface flux: $28 + 14 + (-6) = 36\\text{ N}\\cdot\\text{m}^2/\\text{C}$.',
  },
  {
    id: 'em-math-q5',
    chapterId: 'em-math-tools',
    topicId: 'em-math-stokes-theorem',
    difficulty: 'Medium',
    type: 'numerical',
    prompt:
      'A magnetic vector potential is $\\mathbf{A} = (-2y\\hat{x} + 3x\\hat{y})\\text{ T}\\cdot\\text{m}$. Using Stokes’ Theorem, compute the magnetic flux $\\Phi_B = \\oint_C \\mathbf{A}\\cdot d\\mathbf{l}$ through a flat disk of radius $R = 2\\text{ m}$ in the $xy$-plane with normal $+\\hat{z}$.',
    numericAnswer: 62.83,
    numericTolerance: 0.4,
    unit: 'Wb',
    explanation:
      '$(\\nabla\\times\\mathbf{A})_z = \\partial_x(3x) - \\partial_y(-2y) = 3 - (-2) = 5\\text{ T}$. Over a disk of area $\\pi R^2 = 4\\pi\\text{ m}^2$, $\\Phi_B = 5(4\\pi) = 20\\pi \\approx 62.83\\text{ Wb}$.',
  },
  {
    id: 'em-math-q6',
    chapterId: 'em-math-tools',
    topicId: 'em-math-cylindrical',
    difficulty: 'Medium',
    type: 'conceptual',
    prompt:
      'Outside an infinite straight wire carrying steady current $I$, $\\mathbf{B} = \\frac{\\mu_0 I}{2\\pi\\rho}\\hat{\\phi}$. Why is $\\nabla\\times\\mathbf{B} = \\mathbf{0}$ for $\\rho > 0$ even though circular field loops wrap around the wire?',
    options: [
      'Because the $1/\\rho$ drop-off cancels the growing outer arc length $\\rho\\,d\\phi$, making $\\partial_\\rho(\\rho B_\\phi) = 0$',
      'Because cylindrical curl ignores derivatives with respect to $\\rho$',
      'Because magnetic field lines always terminate on positive charges',
      'Because $\\hat{\\phi}$ is independent of $\\rho$ and $\\phi$',
    ],
    correctOptionIndex: 0,
    explanation:
      'In cylindrical coordinates, $(\\nabla\\times\\mathbf{B})_z = \\frac{1}{\\rho}\\partial_\\rho(\\rho B_\\phi)$. Since $\\rho B_\\phi = \\mu_0 I/(2\\pi)$ is constant for $\\rho > 0$, its radial derivative vanishes everywhere outside the current.',
  },
  {
    id: 'em-math-q7',
    chapterId: 'em-math-tools',
    topicId: 'em-math-spherical',
    difficulty: 'Medium',
    type: 'diagram',
    prompt:
      'A spherical patch at radius $r = 3\\text{ m}$ spans polar colatitude $\\theta = 60^\\circ$ ($\sin 60^\\circ = \\sqrt{3}/2$), as illustrated. Calculate the azimuthal metric scale factor $h_\\phi = r\\sin\\theta$ in meters.',
    diagram: {
      kind: 'em-math-spherical-jacobian-q',
      title: 'Spherical coordinate metric circle of radius r sin θ',
    },
    numericAnswer: 2.598,
    numericTolerance: 0.03,
    unit: 'm',
    explanation:
      'At $r = 3\\text{ m}$ and $\\theta = 60^\\circ$, the horizontal circle of latitude has radius $h_\\phi = r\\sin\\theta = 3\\sin 60^\\circ = 1.5\\sqrt{3} \\approx 2.598\\text{ m}$.',
  },
  {
    id: 'em-math-q8',
    chapterId: 'em-math-tools',
    topicId: 'em-math-delta-function',
    difficulty: 'Medium',
    type: 'numerical',
    prompt:
      'Using the Dirac delta scaling identity $\\delta(ax) = \\delta(x)/|a|$, evaluate the integral $\\int_{-2}^{5} (3x^2 + 6)\\,\\delta(2x - 4)\\,dx$.',
    numericAnswer: 9,
    numericTolerance: 0.05,
    unit: 'units',
    explanation:
      'Write $\\delta(2(x - 2)) = \\frac{1}{2}\\delta(x - 2)$. Since $x = 2 \\in [-2,5]$, sifting gives $\\frac{1}{2}[3(2)^2 + 6] = 18/2 = 9$.',
  },
  {
    id: 'em-math-q9',
    chapterId: 'em-math-tools',
    topicId: 'em-math-phasors',
    difficulty: 'Medium',
    type: 'numerical',
    prompt:
      'Two monochromatic electric fields along $\\hat{x}$ are represented by complex phasors $\\tilde{E}_1 = 6 + 0j\\text{ V/m}$ and $\\tilde{E}_2 = 6 + 5j\\text{ V/m}$ at frequency $\\omega$. Compute the resultant field amplitude $|\\tilde{E}_1 + \\tilde{E}_2|$ in V/m.',
    numericAnswer: 13,
    numericTolerance: 0.1,
    unit: 'V/m',
    explanation:
      '$\\tilde{E}_{\\text{tot}} = (6+6) + (0+5)j = 12 + 5j$, so amplitude $|\\tilde{E}_{\\text{tot}}| = \\sqrt{12^2 + 5^2} = 13\\text{ V/m}$.',
  },
  {
    id: 'em-math-q10',
    chapterId: 'em-math-tools',
    topicId: 'em-math-tensors',
    difficulty: 'Hard',
    type: 'numerical',
    prompt:
      'Using Einstein summation over $k\\in\\{1,2,3\\}$ and the identity $\\sum_k \\varepsilon_{ijk}\\varepsilon_{\\ell m k} = \\delta_{i\\ell}\\delta_{jm} - \\delta_{im}\\delta_{j\\ell}$, evaluate the exact sum $\\sum_{j=1}^3\\sum_{k=1}^3 \\varepsilon_{1jk}\\varepsilon_{1jk}$.',
    numericAnswer: 2,
    numericTolerance: 0.01,
    unit: 'units',
    explanation:
      'Setting $i=\\ell=1$ and $m=j$ gives $\\sum_j (\\delta_{11}\\delta_{jj} - \\delta_{1j}\\delta_{j1}) = 3 - 1 = 2$ (specifically $(j,k)=(2,3)$ and $(3,2)$ each contribute $(+1)^2 + (-1)^2 = 2$).',
  },
  {
    id: 'em-math-q11',
    chapterId: 'em-math-tools',
    topicId: 'em-math-helmholtz',
    difficulty: 'Hard',
    type: 'conceptual',
    prompt:
      'According to Helmholtz’s Theorem, which pair of local specifications together with decay faster than $1/r^2$ at infinity uniquely determines a smooth 3D vector field $\\mathbf{F}(\\mathbf{r})$ everywhere in $\\mathbb{R}^3$?',
    options: [
      'Both its divergence $\\nabla\\cdot\\mathbf{F}$ and its curl $\\nabla\\times\\mathbf{F}$ everywhere in space',
      'Its divergence $\\nabla\\cdot\\mathbf{F}$ alone without knowing $\\nabla\\times\\mathbf{F}$',
      'Only the scalar magnitude $|\\mathbf{F}(\\mathbf{r})|$ at every point',
      'Its values exclusively on one flat coordinate plane $z = 0$',
    ],
    correctOptionIndex: 0,
    explanation:
      'Helmholtz’s Theorem proves that knowing both $\\nabla\\cdot\\mathbf{F}$ (determining scalar potential $U$) and $\\nabla\\times\\mathbf{F}$ (determining vector potential $\\mathbf{W}$) uniquely specifies $\\mathbf{F} = -\\nabla U + \\nabla\\times\\mathbf{W}$.',
  },
  {
    id: 'em-math-q12',
    chapterId: 'em-math-tools',
    topicId: 'em-math-laplace-poisson',
    difficulty: 'Hard',
    type: 'diagram',
    prompt:
      'On a square electrostatic relaxation grid, four boundary nodes surrounding center point $V_C$ are clamped at $V_N = +12\\text{ V}$, $V_S = +4\\text{ V}$, $V_E = 0\\text{ V}$, and $V_W = +8\\text{ V}$. Assuming charge-free Laplace equilibrium ($\\nabla^2 V = 0$), what potential $V_C$ solves the 5-point stencil?',
    diagram: {
      kind: 'em-math-laplace-bvp-q',
      title: 'Five-point discrete Laplace stencil around center node V_C',
    },
    numericAnswer: 6,
    numericTolerance: 0.05,
    unit: 'V',
    explanation:
      'Laplace’s discrete 5-point stencil sets $V_C = \\frac{1}{4}(V_N + V_S + V_E + V_W) = \\frac{1}{4}(12 + 4 + 0 + 8) = 6\\text{ V}$.',
  },
];
