import type { PracticeQuestion } from '../../../../types/physics';

export const MOMENT_INERTIA_EXERCISES: PracticeQuestion[] = [
  {
    id: 'moi-q1',
    chapterId: 'moment-of-inertia',
    topicId: 'definition-of-moment-of-inertia',
    difficulty: 'Easy',
    type: 'numerical',
    prompt:
      'Three small beads lie along a light rigid rod: $m_1 = 2.0\\text{ kg}$ at $r_1 = 1.0\\text{ m}$, $m_2 = 1.0\\text{ kg}$ at $r_2 = 2.0\\text{ m}$, and $m_3 = 0.50\\text{ kg}$ at $r_3 = 4.0\\text{ m}$ from the rotation axis. What is the total moment of inertia $I$ (in $\\text{kg}\\cdot\\text{m}^2$)?',
    numericAnswer: 14,
    numericTolerance: 0.1,
    unit: 'kg·m²',
    explanation:
      '$I = 2.0(1.0)^2 + 1.0(2.0)^2 + 0.50(4.0)^2 = 2.0 + 4.0 + 8.0 = 14.0\\text{ kg}\\cdot\\text{m}^2$.',
  },
  {
    id: 'moi-q2',
    chapterId: 'moment-of-inertia',
    topicId: 'continuous-mass-distributions',
    difficulty: 'Hard',
    type: 'numerical',
    prompt:
      'A slender rod of length $L = 2.0\\text{ m}$ lies along $x \\in [0, 2.0\\text{ m}]$ with non-uniform linear mass density $\\lambda(x) = 3.0\\,x$ (in $\\text{kg/m}$). Calculate its moment of inertia $I = \\int_0^L x^2 \\lambda(x)\\,dx$ about the origin $x = 0$ (in $\\text{kg}\\cdot\\text{m}^2$).',
    numericAnswer: 12,
    numericTolerance: 0.1,
    unit: 'kg·m²',
    explanation:
      '$I = \\int_0^2 x^2 (3x)\\,dx = 3\\left[\\frac{x^4}{4}\\right]_0^2 = 3(4) = 12.0\\text{ kg}\\cdot\\text{m}^2$.',
  },
  {
    id: 'moi-q3',
    chapterId: 'moment-of-inertia',
    topicId: 'radius-of-gyration',
    difficulty: 'Easy',
    type: 'numerical',
    prompt:
      'A flywheel of total mass $M = 8.0\\text{ kg}$ has rotational inertia $I = 18.0\\text{ kg}\\cdot\\text{m}^2$ about its shaft. What is its radius of gyration $k$ (in $\\text{m}$)?',
    numericAnswer: 1.5,
    numericTolerance: 0.05,
    unit: 'm',
    explanation:
      '$k = \\sqrt{I/M} = \\sqrt{18.0 / 8.0} = \\sqrt{2.25} = 1.50\\text{ m}$.',
  },
  {
    id: 'moi-q4',
    chapterId: 'moment-of-inertia',
    topicId: 'parallel-axis-theorem',
    difficulty: 'Medium',
    type: 'diagram',
    prompt:
      'A uniform solid disk of mass $M = 4.0\\text{ kg}$ and radius $R = 0.50\\text{ m}$ ($I_{\\text{CM}} = \\frac{1}{2}MR^2$) is pivoted about an axis perpendicular to the disk passing through its outer rim ($d = R$). What is its moment of inertia $I$ about this rim axis (in $\\text{kg}\\cdot\\text{m}^2$)?',
    diagram: {
      kind: 'moi-parallel-shift',
      title: 'Solid disk pivoted about a perpendicular rim axis at distance d = R from CM',
    },
    numericAnswer: 1.5,
    numericTolerance: 0.05,
    unit: 'kg·m²',
    explanation:
      '$I = I_{\\text{CM}} + Md^2 = \\frac{1}{2}MR^2 + MR^2 = \\frac{3}{2}MR^2 = 1.5(4.0)(0.50)^2 = 1.50\\text{ kg}\\cdot\\text{m}^2$.',
  },
  {
    id: 'moi-q5',
    chapterId: 'moment-of-inertia',
    topicId: 'perpendicular-axis-theorem',
    difficulty: 'Medium',
    type: 'multiple-choice',
    prompt:
      'For a thin uniform square plate of mass $M$ and side $a$ lying in the $xy$-plane centered at the origin, $I_z = \\frac{1}{6}Ma^2$. Using symmetry and the perpendicular-axis theorem, what is $I_x$ about the midplane axis in the plane?',
    options: [
      '$\\frac{1}{3}Ma^2$',
      '$\\frac{1}{6}Ma^2$',
      '$\\frac{1}{12}Ma^2$',
      '$\\frac{1}{24}Ma^2$',
    ],
    correctOptionIndex: 2,
    explanation:
      'By symmetry $I_x = I_y$, and by the perpendicular-axis theorem $I_x + I_y = I_z \\implies 2I_x = \\frac{1}{6}Ma^2 \\implies I_x = \\frac{1}{12}Ma^2$.',
  },
  {
    id: 'moi-q6',
    chapterId: 'moment-of-inertia',
    topicId: 'moments-of-inertia-rods',
    difficulty: 'Easy',
    type: 'numerical',
    prompt:
      'A uniform meter stick of mass $M = 0.60\\text{ kg}$ and length $L = 1.0\\text{ m}$ is swung like a pendulum about a perpendicular pivot at one end. What is its moment of inertia $I_{\\text{end}}$ (in $\\text{kg}\\cdot\\text{m}^2$)?',
    numericAnswer: 0.2,
    numericTolerance: 0.01,
    unit: 'kg·m²',
    explanation:
      '$I_{\\text{end}} = \\frac{1}{3}ML^2 = \\frac{1}{3}(0.60)(1.0)^2 = 0.20\\text{ kg}\\cdot\\text{m}^2$.',
  },
  {
    id: 'moi-q7',
    chapterId: 'moment-of-inertia',
    topicId: 'moments-of-inertia-rings',
    difficulty: 'Medium',
    type: 'numerical',
    prompt:
      'A thin circular hoop of mass $M = 2.0\\text{ kg}$ and radius $R = 0.50\\text{ m}$ spins about an axis lying directly along one of its diameters (not its central $z$-axis). What is its moment of inertia $I_{\\text{dia}}$ (in $\\text{kg}\\cdot\\text{m}^2$)?',
    numericAnswer: 0.25,
    numericTolerance: 0.02,
    unit: 'kg·m²',
    explanation:
      'For a thin ring, $I_z = MR^2$, so by the perpendicular-axis theorem $I_{\\text{dia}} = \\frac{1}{2}MR^2 = 0.5(2.0)(0.50)^2 = 0.25\\text{ kg}\\cdot\\text{m}^2$.',
  },
  {
    id: 'moi-q8',
    chapterId: 'moment-of-inertia',
    topicId: 'moments-of-inertia-disks',
    difficulty: 'Easy',
    type: 'numerical',
    prompt:
      'A solid circular vinyl turntable platter has mass $M = 1.6\\text{ kg}$ and radius $R = 0.25\\text{ m}$. What is its moment of inertia about its central perpendicular spindle axis (in $\\text{kg}\\cdot\\text{m}^2$)?',
    numericAnswer: 0.05,
    numericTolerance: 0.005,
    unit: 'kg·m²',
    explanation:
      '$I = \\frac{1}{2}MR^2 = 0.5(1.6)(0.25)^2 = 0.8(0.0625) = 0.050\\text{ kg}\\cdot\\text{m}^2$.',
  },
  {
    id: 'moi-q9',
    chapterId: 'moment-of-inertia',
    topicId: 'moments-of-inertia-cylinders',
    difficulty: 'Medium',
    type: 'numerical',
    prompt:
      'A thick-walled hollow metal cylinder of mass $M = 4.0\\text{ kg}$ has inner radius $R_1 = 0.30\\text{ m}$ and outer radius $R_2 = 0.40\\text{ m}$. What is its moment of inertia about its central longitudinal axis (in $\\text{kg}\\cdot\\text{m}^2$)?',
    numericAnswer: 0.5,
    numericTolerance: 0.02,
    unit: 'kg·m²',
    explanation:
      '$I = \\frac{1}{2}M(R_1^2 + R_2^2) = 0.5(4.0)(0.09 + 0.16) = 2.0(0.25) = 0.50\\text{ kg}\\cdot\\text{m}^2$.',
  },
  {
    id: 'moi-q10',
    chapterId: 'moment-of-inertia',
    topicId: 'moments-of-inertia-spheres',
    difficulty: 'Easy',
    type: 'numerical',
    prompt:
      'A solid uniform bowling ball of mass $M = 5.0\\text{ kg}$ and radius $R = 0.10\\text{ m}$ rolls smoothly without slipping. What is its moment of inertia about a diameter (in $\\text{kg}\\cdot\\text{m}^2$)?',
    numericAnswer: 0.02,
    numericTolerance: 0.002,
    unit: 'kg·m²',
    explanation:
      '$I = \\frac{2}{5}MR^2 = 0.4(5.0)(0.10)^2 = 2.0(0.01) = 0.020\\text{ kg}\\cdot\\text{m}^2$.',
  },
  {
    id: 'moi-q11',
    chapterId: 'moment-of-inertia',
    topicId: 'moments-of-inertia-spherical-shells',
    difficulty: 'Medium',
    type: 'conceptual',
    prompt:
      'A solid sphere and a thin hollow spherical shell of identical mass $M$ and radius $R$ are released simultaneously from rest at the top of a rough incline and roll without slipping. Which reaches the bottom first and why?',
    options: [
      'Both arrive simultaneously because total mass M and radius R are identical',
      'The spherical shell arrives first because its larger I stores more rotational energy',
      'The solid sphere arrives first because its smaller shape factor (2/5 < 2/3) puts more energy into translation',
      'The heavier one would arrive first if gravity changed',
    ],
    correctOptionIndex: 2,
    explanation:
      'Rolling acceleration scales as $a = \\frac{g\\sin\\theta}{1 + c}$, where $c = I/(MR^2)$. Since $2/5 = 0.40 < 2/3 \\approx 0.67$, the solid sphere accelerates faster and wins.',
  },
  {
    id: 'moi-q12',
    chapterId: 'moment-of-inertia',
    topicId: 'composite-bodies',
    difficulty: 'Hard',
    type: 'diagram',
    prompt:
      'A uniform disk of radius $R$ originally has moment of inertia $I_{\\text{full}} = 32\\text{ kg}\\cdot\\text{m}^2$ ($\\frac{1}{2}M_{\\text{full}}R^2$) about its center $O$. A circular hole of radius $R/2$ is punched out with its center at $d = R/2$ from $O$. What is the remaining disk’s moment of inertia $I_{\\text{rem}}$ about $O$ (in $\\text{kg}\\cdot\\text{m}^2$)?',
    diagram: {
      kind: 'moi-composite-cutout',
      title: 'Disk with off-center circular cutout of radius R/2 centered at R/2 from origin O',
    },
    numericAnswer: 26,
    numericTolerance: 0.2,
    unit: 'kg·m²',
    explanation:
      'Area scales as radius squared, so removed mass is $m_h = M_{\\text{full}}/4$. Hole self-inertia is $\\frac{1}{2}m_h(R/2)^2 = I_{\\text{full}}/16 = 2$, plus shift $m_h(R/2)^2 = I_{\\text{full}}/8 = 4$, giving $I_{\\text{hole},O} = 6$. Thus $I_{\\text{rem}} = 32 - 6 = 26\\text{ kg}\\cdot\\text{m}^2$.',
  },
  {
    id: 'moi-q13',
    chapterId: 'moment-of-inertia',
    topicId: 'products-of-inertia',
    difficulty: 'Medium',
    type: 'diagram',
    prompt:
      'Two point masses $m = 2.0\\text{ kg}$ each are mounted in the $xy$-plane at $(+1.0\\text{ m}, +2.0\\text{ m})$ and $(-1.0\\text{ m}, -2.0\\text{ m})$. Using the standard inertia-tensor sign convention $I_{xy} = -\\sum m_i x_i y_i$, what is $I_{xy}$ (in $\\text{kg}\\cdot\\text{m}^2$)?',
    diagram: {
      kind: 'moi-product-weights',
      title: 'Symmetric off-axis mass pair producing non-zero product of inertia I_xy',
    },
    numericAnswer: -8,
    numericTolerance: 0.1,
    unit: 'kg·m²',
    explanation:
      '$I_{xy} = -\\left[2.0(1.0)(2.0) + 2.0(-1.0)(-2.0)\\right] = -(4.0 + 4.0) = -8.0\\text{ kg}\\cdot\\text{m}^2$.',
  },
  {
    id: 'moi-q14',
    chapterId: 'moment-of-inertia',
    topicId: 'inertia-tensor',
    difficulty: 'Medium',
    type: 'multiple-choice',
    prompt:
      'When a rigid body rotates with angular velocity $\\vec{\\omega}$ strictly along one of its principal axes of inertia, which statement is true?',
    options: [
      'The inertia tensor off-diagonal entries $I_{xz}, I_{yz}$ remain large and cause bearing wobble',
      'Angular momentum $\\vec{L} = \\mathbf{I}\\vec{\\omega}$ is strictly parallel to $\\vec{\\omega}$ ($\\vec{L} = I_p \\vec{\\omega}$)',
      'Kinetic energy becomes zero',
      'All three principal moments must be zero',
    ],
    correctOptionIndex: 1,
    explanation:
      'Along a principal axis, the inertia tensor is diagonal in that frame, so $\\vec{L} = I_p\\vec{\\omega}$ aligns cleanly with $\\vec{\\omega}$ and dynamic bearing imbalance vanishes.',
  },
];
