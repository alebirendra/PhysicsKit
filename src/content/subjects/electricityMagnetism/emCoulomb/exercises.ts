import type { PracticeQuestion } from '../../../../types/physics';

export const EM_COULOMB_EXERCISES: PracticeQuestion[] = [
  {
    id: 'em-coulomb-q1',
    chapterId: 'em-coulomb',
    topicId: 'em-coulomb-quantization',
    difficulty: 'Easy',
    type: 'numerical',
    prompt:
      'A latex balloon rubbed against wool acquires a net negative charge of $Q = -6.408\\times 10^{-16}\\text{ C}$. Using $e = 1.602\\times 10^{-19}\\text{ C}$, how many excess electrons sit on the balloon?',
    numericAnswer: 4000,
    numericTolerance: 10,
    unit: 'electrons',
    explanation:
      'Dividing net charge by electron charge $-e$ gives $n = (-6.408\\times 10^{-16})/(-1.602\\times 10^{-19}) = 4000$ excess electrons.',
  },
  {
    id: 'em-coulomb-q2',
    chapterId: 'em-coulomb',
    topicId: 'em-coulomb-charge-properties',
    difficulty: 'Easy',
    type: 'true-false',
    prompt:
      'True or False: Unlike relativistic mass-energy or length, the measured electric charge of a proton moving at $0.95c$ in a particle accelerator equals the exact same $+e$ value measured when it is at rest.',
    options: ['True', 'False'],
    correctOptionIndex: 0,
    explanation:
      'True. Electric charge is a relativistic Lorentz scalar invariant; high speed never alters total charge.',
  },
  {
    id: 'em-coulomb-q3',
    chapterId: 'em-coulomb',
    topicId: 'em-coulomb-charging-conduction',
    difficulty: 'Medium',
    type: 'diagram',
    prompt:
      'As shown, sphere $A$ ($R_A = 2\\text{ cm}$, initial $q_A = +15\\text{ }\\mu\\text{C}$) and sphere $B$ ($R_B = 4\\text{ cm}$, initial $q_B = -3\\text{ }\\mu\\text{C}$) are connected briefly by a thin wire until electrostatic equilibrium is reached. What is the final charge on larger sphere $B$?',
    diagram: {
      kind: 'em-coulomb-charging-spheres-q',
      title: 'Two unequal conducting spheres joined by a thin conducting wire',
    },
    numericAnswer: 8,
    numericTolerance: 0.1,
    unit: 'μC',
    explanation:
      'Total conserved charge is $+15 - 3 = +12\\text{ }\\mu\\text{C}$. Equating surface potentials $q_A\'/R_A = q_B\'/R_B$ gives $q_B\' = \\frac{4}{2+4}(12) = +8.0\\text{ }\\mu\\text{C}$.',
  },
  {
    id: 'em-coulomb-q4',
    chapterId: 'em-coulomb',
    topicId: 'em-coulomb-charging-induction',
    difficulty: 'Easy',
    type: 'conceptual',
    prompt:
      'You want to give an isolated neutral metal sphere a permanent POSITIVE charge using a negatively charged rubber rod by induction. Which step sequence succeeds?',
    options: [
      'Hold the negative rod near the sphere, touch the far side with a ground wire, remove the ground wire first, then remove the rod',
      'Hold the negative rod near the sphere, remove the rod first, then disconnect the ground wire',
      'Touch the sphere directly with the negative rod while grounded, then lift the rod',
      'Ground the rod while keeping the sphere completely isolated from Earth',
    ],
    correctOptionIndex: 0,
    explanation:
      'Disconnecting ground while the negative rod still holds repelled electrons away traps the bound positive charge on the sphere.',
  },
  {
    id: 'em-coulomb-q5',
    chapterId: 'em-coulomb',
    topicId: 'em-coulomb-law-scalar',
    difficulty: 'Easy',
    type: 'numerical',
    prompt:
      'Two point charges attract each other with force $0.72\\text{ N}$ when separated by distance $r$ in vacuum. If both charges are unchanged and immersed in a dielectric oil with $\\varepsilon_r = 2.0$ at separation $r\' = 2r$, what is the new force magnitude?',
    numericAnswer: 0.09,
    numericTolerance: 0.005,
    unit: 'N',
    explanation:
      'Doubling separation lowers force by $2^2 = 4$, and oil permittivity $\\varepsilon_r = 2.0$ divides by another $2$: $F\' = 0.72 / (4\\times 2) = 0.090\\text{ N}$.',
  },
  {
    id: 'em-coulomb-q6',
    chapterId: 'em-coulomb',
    topicId: 'em-coulomb-law-vector',
    difficulty: 'Medium',
    type: 'numerical',
    prompt:
      'Charge $q_1 = +5.0\\text{ }\\mu\\text{C}$ sits at $(0, 0)\\text{ m}$ and $q_2 = -4.0\\text{ }\\mu\\text{C}$ sits at $(0.30, 0.40)\\text{ m}$ ($k_e = 8.99\\times 10^9\\text{ N}\\cdot\\text{m}^2/\\text{C}^2$). Calculate the $x$-component $F_{12,x}$ of the force exerted BY $q_1$ ON $q_2$. (Include sign.)',
    numericAnswer: -0.432,
    numericTolerance: 0.01,
    unit: 'N',
    explanation:
      'Distance $r = \\sqrt{0.3^2+0.4^2} = 0.50\\text{ m}$ and $\\hat{r}_{12,x} = 0.30/0.50 = 0.60$. Force magnitude is $k_e(5\\times 10^{-6})(4\\times 10^{-6})/0.25 = 0.719\\text{ N}$; attractive sign along $-\\hat{r}_{12}$ gives $F_{12,x} = -0.719(0.60) = -0.432\\text{ N}$.',
  },
  {
    id: 'em-coulomb-q7',
    chapterId: 'em-coulomb',
    topicId: 'em-coulomb-multiple-charges',
    difficulty: 'Medium',
    type: 'diagram',
    prompt:
      'As depicted, two equal charges $q_1 = q_2 = +3.0\\text{ }\\mu\\text{C}$ lie symmetrically on the $y$-axis at $(0, \\pm 0.30)\\text{ m}$, acting on target $q_0 = +2.0\\text{ }\\mu\\text{C}$ at $(0.40, 0)\\text{ m}$. Using $k_e = 8.99\\times 10^9\\text{ N}\\cdot\\text{m}^2/\\text{C}^2$, calculate the net force $F_{\\text{net},x}$ on $q_0$.',
    diagram: {
      kind: 'em-coulomb-triangle-superposition-q',
      title: 'Symmetric two-charge triangle pushing along the x-axis',
    },
    numericAnswer: 0.345,
    numericTolerance: 0.015,
    unit: 'N',
    explanation:
      'Each diagonal separation is $\\sqrt{0.40^2 + 0.30^2} = 0.50\\text{ m}$, giving single force $F = 0.2158\\text{ N}$. Symmetry cancels $y$-components and leaves $F_{\\text{net},x} = 2 F (0.40/0.50) = 0.345\\text{ N}$.',
  },
  {
    id: 'em-coulomb-q8',
    chapterId: 'em-coulomb',
    topicId: 'em-coulomb-line-charge',
    difficulty: 'Medium',
    type: 'multiple-choice',
    prompt:
      'A uniform finite rod of length $L$ and total charge $+Q$ lies along $x \\in [-L/2, +L/2]$. Which expression correctly gives the electrostatic force $F_y$ on point charge $+q_0$ located on the perpendicular bisector at $(0, y)$ with $y > 0$?',
    options: [
      '$\\dfrac{k_e q_0 Q}{y\\sqrt{y^2 + (L/2)^2}}$',
      '$\\dfrac{k_e q_0 Q}{y^2}$',
      '$\\dfrac{k_e q_0 Q}{y^2 + (L/2)^2}$',
      '$\\dfrac{k_e q_0 Q L}{2 y^3}$',
    ],
    correctOptionIndex: 0,
    explanation:
      'Integrating $\\lambda\\cos\\theta\\,dx / (x^2+y^2)$ along $[-L/2, L/2]$ yields $F_y = k_e q_0 Q / [y\\sqrt{y^2 + (L/2)^2}]$, approaching $k_e q_0 Q/y^2$ when $y \\gg L$.',
  },
  {
    id: 'em-coulomb-q9',
    chapterId: 'em-coulomb',
    topicId: 'em-coulomb-surface-charge',
    difficulty: 'Hard',
    type: 'numerical',
    prompt:
      'A uniformly charged flat circular disk of radius $R = 0.30\\text{ m}$ carries surface charge density $\\sigma = +4.0\\text{ }\\mu\\text{C/m}^2$. Using $\\varepsilon_0 = 8.854\\times 10^{-12}\\text{ C}^2/(\\text{N}\\cdot\\text{m}^2)$, find the axial force magnitude (in $\\text{N}$) on $q_0 = +1.0\\text{ }\\mu\\text{C}$ placed at height $z = 0.40\\text{ m}$ above the center.',
    numericAnswer: 0.0452,
    numericTolerance: 0.002,
    unit: 'N',
    explanation:
      '$F_z = \\frac{q_0\\sigma}{2\\varepsilon_0}\\left(1 - \\frac{z}{\\sqrt{R^2 + z^2}}\\right) = (0.2259\\text{ N})(1 - 0.40/0.50) = 0.2259\\times 0.20 = 0.0452\\text{ N}$.',
  },
  {
    id: 'em-coulomb-q10',
    chapterId: 'em-coulomb',
    topicId: 'em-coulomb-volume-charge',
    difficulty: 'Medium',
    type: 'conceptual',
    prompt:
      'Compare the electrostatic force on a test charge $q_0$ placed halfway out from the center ($r = R/2$) inside (I) a uniform solid sphere of charge $+Q$ and (II) a thin spherical shell of radius $R$ carrying the same total charge $+Q$ on its surface.',
    options: [
      'In solid sphere (I), $F(R/2)$ equals half the surface force $F(R)$; in hollow shell (II), $F(R/2) = 0$',
      'Both spheres produce the same inward force $k_e q_0 Q / (R/2)^2$',
      'Solid sphere (I) yields zero interior force while shell (II) yields $F(R)/2$',
      'Solid sphere (I) yields $F(R)/8$ because enclosed charge scales as $(1/2)^3$',
    ],
    correctOptionIndex: 0,
    explanation:
      'By the Shell Theorem, enclosed charge $Q(R/2)^3$ divided by $(R/2)^2$ gives linear growth $F(R/2) = \\frac{1}{2}F(R)$ for a solid sphere, while zero enclosed charge inside a hollow shell leaves $F = 0$.',
  },
  {
    id: 'em-coulomb-q11',
    chapterId: 'em-coulomb',
    topicId: 'em-coulomb-electrostatic-equilibrium',
    difficulty: 'Hard',
    type: 'diagram',
    prompt:
      'Two identical $10\\text{ g}$ pith balls ($m = 0.010\\text{ kg}$) hang from insulating threads of length $L = 1.0\\text{ m}$ from a common pivot. Equal charges $+q$ repel until each thread sits at equilibrium half-angle $\\theta = 30^\\circ$ ($g = 9.81\\text{ m/s}^2$, $k_e = 8.99\\times 10^9$). Find the charge $q$ on each ball in $\\mu\\text{C}$.',
    diagram: {
      kind: 'em-coulomb-hanging-equilibrium-q',
      title: 'Two identically charged hanging pith balls at 30 degree half-angle',
    },
    numericAnswer: 2.51,
    numericTolerance: 0.08,
    unit: 'μC',
    explanation:
      'Horizontal balance gives $F_e = mg\\tan 30^\\circ = 0.05664\\text{ N}$ at separation $r = 2L\\sin 30^\\circ = 1.0\\text{ m}$. Solving $k_e q^2 / r^2 = 0.05664$ yields $q = \\sqrt{0.05664/(8.99\\times 10^9)} = 2.51\\text{ }\\mu\\text{C}$.',
  },
  {
    id: 'em-coulomb-q12',
    chapterId: 'em-coulomb',
    topicId: 'em-coulomb-applications',
    difficulty: 'Hard',
    type: 'numerical',
    prompt:
      'An inkjet micro-droplet ($m = 2.0\\times 10^{-10}\\text{ kg}$, $q = +4.0\\times 10^{-13}\\text{ C}$) enters horizontal deflection plates of length $L = 0.020\\text{ m}$ at $v_0 = 20\\text{ m/s}$ with uniform upward electric field $E = 2.0\\times 10^6\\text{ V/m}$. What is its vertical deflection $y_{\\text{exit}}$ (in $\\text{mm}$) just as it leaves the plates?',
    numericAnswer: 2.0,
    numericTolerance: 0.1,
    unit: 'mm',
    explanation:
      'Acceleration $a_y = qE/m = 4000\\text{ m/s}^2$ acts over transit time $t = L/v_0 = 1.0\\times 10^{-3}\\text{ s}$, giving $y_{\\text{exit}} = \\tfrac{1}{2}a_y t^2 = 0.5(4000)(10^{-6}) = 2.0\\times 10^{-3}\\text{ m} = 2.0\\text{ mm}$.',
  },
];
