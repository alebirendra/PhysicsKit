import type { PracticeQuestion } from '../../../../types/physics';

export const EM_ELECTRIC_FIELD_EXERCISES: PracticeQuestion[] = [
  {
    id: 'em-ef-q1',
    chapterId: 'em-electric-field',
    topicId: 'em-ef-intensity',
    difficulty: 'Easy',
    type: 'numerical',
    prompt:
      'An electron ($q = -1.602\\times 10^{-19}\\text{ C}$) experiences an electrostatic force of magnitude $F = 8.01\\times 10^{-15}\\text{ N}$ directed toward $-\\hat{x}$. What is the magnitude of the electric field $E$ at the electron’s location?',
    numericAnswer: 50000,
    numericTolerance: 250,
    unit: 'N/C',
    explanation:
      'Electric field intensity is $E = F / |q| = (8.01\\times 10^{-15}) / (1.602\\times 10^{-19}) = 50000\\text{ N/C}$ pointing along $+\\hat{x}$ (opposite to the force on a negative charge).',
  },
  {
    id: 'em-ef-q2',
    chapterId: 'em-electric-field',
    topicId: 'em-ef-concept',
    difficulty: 'Easy',
    type: 'true-false',
    prompt:
      'True or False: Doubling the magnitude of a positive test charge $q_0$ placed at a fixed point $P$ (while keeping all source charges fixed) doubles the electric field magnitude $E(P)$ at that point.',
    options: ['True', 'False'],
    correctOptionIndex: 1,
    explanation:
      'False. Both the electrostatic force $F = q_0 E$ and $q_0$ double together, so their ratio $E = F/q_0$ remains strictly independent of the test charge.',
  },
  {
    id: 'em-ef-q3',
    chapterId: 'em-electric-field',
    topicId: 'em-ef-point-charge',
    difficulty: 'Easy',
    type: 'numerical',
    prompt:
      'Calculate the electric field magnitude produced by a point charge $q = +4.0\\text{ }\\mu\\text{C}$ at a distance $r = 3.0\\text{ m}$ in vacuum ($k_e = 8.99\\times 10^9\\text{ N}\\cdot\\text{m}^2/\\text{C}^2$).',
    numericAnswer: 3996,
    numericTolerance: 40,
    unit: 'N/C',
    explanation:
      'Using $E = k_e |q| / r^2 = (8.99\\times 10^9)(4.0\\times 10^{-6}) / 3.0^2 \\approx 3996\\text{ N/C}$.',
  },
  {
    id: 'em-ef-q4',
    chapterId: 'em-electric-field',
    topicId: 'em-ef-superposition',
    difficulty: 'Medium',
    type: 'diagram',
    prompt:
      'As illustrated, two equal charges $q_1 = q_2 = +4.0\\text{ }\\mu\\text{C}$ sit at $(0, \\pm 0.30)\\text{ m}$. Using $k_e = 8.99\\times 10^9\\text{ N}\\cdot\\text{m}^2/\\text{C}^2$, compute the magnitude of the net electric field $E_{\\text{net}}$ at $P = (0.40, 0)\\text{ m}$ in kN/C.',
    diagram: {
      kind: 'em-ef-superposition-triangle-q',
      title: 'Symmetric two-charge electric field superposition on the x-axis',
    },
    numericAnswer: 230.1,
    numericTolerance: 4,
    unit: 'kN/C',
    explanation:
      'Each diagonal distance is $r = \\sqrt{0.40^2+0.30^2} = 0.50\\text{ m}$, giving $E_1 = E_2 = k_e(4\\times 10^{-6})/0.25 = 143.84\\text{ kN/C}$. Transverse $y$-components cancel, leaving $E_{\\text{net}} = 2 E_1 (0.40/0.50) = 230.1\\text{ kN/C}$.',
  },
  {
    id: 'em-ef-q5',
    chapterId: 'em-electric-field',
    topicId: 'em-ef-circular-ring',
    difficulty: 'Medium',
    type: 'multiple-choice',
    prompt:
      'Along the symmetry axis of a uniformly charged circular ring of radius $R$ and total charge $+Q$, at what axial coordinate $|z|$ does the electric field magnitude $E_z(z)$ reach its maximum?',
    options: [
      '$|z| = R / \\sqrt{2}$',
      '$|z| = 0$ (ring center)',
      '$|z| = R$',
      '$|z| = \\sqrt{2}\\,R$',
    ],
    correctOptionIndex: 0,
    explanation:
      'Setting $\\frac{d}{dz}\\left[z(R^2+z^2)^{-3/2}\\right] = 0$ gives $R^2 - 2z^2 = 0$, or $|z| = R/\\sqrt{2} \\approx 0.707R$.',
  },
  {
    id: 'em-ef-q6',
    chapterId: 'em-electric-field',
    topicId: 'em-ef-infinite-sheet',
    difficulty: 'Medium',
    type: 'numerical',
    prompt:
      'A large flat insulating sheet carries uniform surface charge density $\\sigma = +17.71\\text{ nC/m}^2$. Using $\\varepsilon_0 = 8.854\\times 10^{-12}\\text{ C}^2/(\\text{N}\\cdot\\text{m}^2)$, find the uniform electric field magnitude $E$ just outside the sheet.',
    numericAnswer: 1000,
    numericTolerance: 15,
    unit: 'N/C',
    explanation:
      'For an infinite sheet of charge, $E = |\\sigma| / (2\\varepsilon_0) = (17.71\\times 10^{-9}) / (2\\times 8.854\\times 10^{-12}) = 1000\\text{ N/C}$.',
  },
  {
    id: 'em-ef-q7',
    chapterId: 'em-electric-field',
    topicId: 'em-ef-spherical-dist',
    difficulty: 'Medium',
    type: 'multiple-choice',
    prompt:
      'A solid insulating sphere of radius $R$ carries uniform volume charge density $+\\rho$, while a hollow spherical shell of the same radius $R$ carries the same total charge $+Q$ on its surface. Comparing fields at $r = R/2$ inside each object:',
    options: [
      'The solid sphere has $E(R/2) = \\tfrac{1}{2} E_{\\text{surface}}$, whereas the hollow shell has $E(R/2) = 0$',
      'Both objects have $E(R/2) = 0$',
      'The hollow shell has $E(R/2) = 4 E_{\\text{surface}}$',
      'Both objects have $E(R/2) = \\tfrac{1}{2} E_{\\text{surface}}$',
    ],
    correctOptionIndex: 0,
    explanation:
      'Inside a solid uniform sphere $E(r) \\propto r$, so $r = R/2$ gives half the surface field; inside a spherical shell, enclosed charge is zero so $E = 0$.',
  },
  {
    id: 'em-ef-q8',
    chapterId: 'em-electric-field',
    topicId: 'em-ef-dipole-axial-equatorial',
    difficulty: 'Medium',
    type: 'conceptual',
    prompt:
      'For a short electric dipole of moment $\\vec{p}$ at a large distance $r \\gg d$, how do the far-field axial field $\\vec{E}_{\\text{ax}}(r)$ and equatorial field $\\vec{E}_{\\text{eq}}(r)$ compare?',
    options: [
      '$|\\vec{E}_{\\text{ax}}| = 2|\\vec{E}_{\\text{eq}}|$, with $\\vec{E}_{\\text{ax}}$ parallel to $+\\vec{p}$ and $\\vec{E}_{\\text{eq}}$ opposite to $\\vec{p}$ ($-\\vec{p}$)',
      '$|\\vec{E}_{\\text{ax}}| = |\\vec{E}_{\\text{eq}}|$, both pointing parallel to $+\\vec{p}$',
      '$|\\vec{E}_{\\text{ax}}| = \\tfrac{1}{2}|\\vec{E}_{\\text{eq}}|$, both perpendicular to $\\vec{p}$',
      'Both fall off as $1/r^2$ like a single point charge',
    ],
    correctOptionIndex: 0,
    explanation:
      'Because opposing poles partially cancel, dipole fields decay as $1/r^3$, with $E_{\\text{ax}} = 2k_e p/r^3$ along $+\\vec{p}$ and $E_{\\text{eq}} = k_e p/r^3$ along $-\\vec{p}$.',
  },
  {
    id: 'em-ef-q9',
    chapterId: 'em-electric-field',
    topicId: 'em-ef-dipole-uniform',
    difficulty: 'Medium',
    type: 'diagram',
    prompt:
      'As shown, an electric dipole with dipole moment $p = 4.0\\times 10^{-6}\\text{ C}\\cdot\\text{m}$ is oriented at angle $\\theta = 30^\\circ$ to a uniform electric field $E = 500\\text{ N/C}$. Calculate the magnitude of the restoring torque $\\tau$ on the dipole in $\\text{mN}\\cdot\\text{m}$.',
    diagram: {
      kind: 'em-ef-dipole-torque-q',
      title: 'Electric dipole tilted at 30 degrees in a uniform external electric field',
    },
    numericAnswer: 1.0,
    numericTolerance: 0.05,
    unit: 'mN·m',
    explanation:
      'Torque magnitude is $\\tau = pE\\sin\\theta = (4.0\\times 10^{-6})(500)\\sin 30^\\circ = 1.0\\times 10^{-3}\\text{ N}\\cdot\\text{m} = 1.0\\text{ mN}\\cdot\\text{m}$.',
  },
  {
    id: 'em-ef-q10',
    chapterId: 'em-electric-field',
    topicId: 'em-ef-dipole-nonuniform',
    difficulty: 'Hard',
    type: 'numerical',
    prompt:
      'A tiny dipole of moment $p = 2.0\\times 10^{-6}\\text{ C}\\cdot\\text{m}$ is aligned parallel to $+\\hat{x}$ in a nonuniform field whose strength increases linearly as $E_x(x) = (400 + 600\\,x)\\text{ N/C}$ ($x$ in meters). What is the net translational force magnitude $F_x$ on the dipole in mN?',
    numericAnswer: 1.2,
    numericTolerance: 0.05,
    unit: 'mN',
    explanation:
      'With dipole aligned along $+\\hat{x}$, the net force in a field gradient is $F_x = p\\,\\frac{dE_x}{dx} = (2.0\\times 10^{-6})(600) = 1.2\\times 10^{-3}\\text{ N} = 1.2\\text{ mN}$.',
  },
  {
    id: 'em-ef-q11',
    chapterId: 'em-electric-field',
    topicId: 'em-ef-field-line-properties',
    difficulty: 'Easy',
    type: 'conceptual',
    prompt:
      'Why can two electrostatic field lines NEVER intersect at a point in empty space where $E \\ne 0$?',
    options: [
      'Intersecting lines would assign two conflicting directions to the unique resultant vector $\\vec{E}$ at that single point',
      'Field lines repel each other magnetically at high density',
      'Intersections only occur inside conductors where $E$ is infinite',
      'Coulomb’s law prohibits positive and negative charges in the same plane',
    ],
    correctOptionIndex: 0,
    explanation:
      'Because $\\vec{E}(\\vec{r})$ is a single-valued vector field tangent to field lines, two lines crossing at one point would contradict the uniqueness of $\\vec{E}$ there.',
  },
  {
    id: 'em-ef-q12',
    chapterId: 'em-electric-field',
    topicId: 'em-ef-flux',
    difficulty: 'Medium',
    type: 'diagram',
    prompt:
      'As shown, a flat rectangular loop of area $A = 0.25\\text{ m}^2$ sits in a uniform electric field $E = 800\\text{ N/C}$ with its outward surface normal $\\hat{n}$ making an angle $\\theta = 60^\\circ$ to $\\vec{E}$. Calculate the electric flux $\\Phi_E$ through the surface.',
    diagram: {
      kind: 'em-ef-tilted-flux-q',
      title: 'Flat surface tilted at 60 degrees between normal vector n̂ and uniform E',
    },
    numericAnswer: 100,
    numericTolerance: 2,
    unit: 'N·m²/C',
    explanation:
      'Flux equals $\\Phi_E = EA\\cos\\theta = (800)(0.25)\\cos 60^\\circ = 200 \\times 0.5 = 100\\text{ N}\\cdot\\text{m}^2/\\text{C}$.',
  },
];
