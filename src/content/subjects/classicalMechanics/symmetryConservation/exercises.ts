import type { PracticeQuestion } from '../../../../types/physics';

export const SYMMETRY_CONSERVATION_EXERCISES: PracticeQuestion[] = [
  {
    id: 'sc-q1',
    chapterId: 'symmetry-conservation',
    topicId: 'sc-symmetry-systems',
    difficulty: 'Easy',
    type: 'conceptual',
    prompt:
      'When two Lagrangians differ by the total time derivative of a function of coordinates and time, $L\'(q, \\dot{q}, t) = L(q, \\dot{q}, t) + \\frac{d\\Lambda(q, t)}{dt}$, how do their equations of motion compare?',
    options: [
      'They yield identical Euler–Lagrange equations of motion',
      'They differ by a constant frictional drag term',
      'They reverse the direction of time',
      'They double all kinetic energies',
    ],
    correctOptionIndex: 0,
    explanation:
      'The extra term integrates to endpoint values $\\Lambda(q(t_2), t_2) - \\Lambda(q(t_1), t_1)$ whose fixed-endpoint variation vanishes identically.',
  },
  {
    id: 'sc-q2',
    chapterId: 'symmetry-conservation',
    topicId: 'sc-continuous-transforms',
    difficulty: 'Easy',
    type: 'multiple-choice',
    prompt:
      'Consider a dilation transformation $x\' = e^{\\epsilon} x$, $y\' = e^{-\\epsilon} y$ with $t\' = t$. What are the infinitesimal generators $(\\xi_x, \\xi_y, \\tau)$ at $\\epsilon = 0$?',
    options: [
      '$(\\xi_x, \\xi_y, \\tau) = (x, -y, 0)$',
      '$(\\xi_x, \\xi_y, \\tau) = (-y, x, 0)$',
      '$(\\xi_x, \\xi_y, \\tau) = (1, -1, 1)$',
      '$(\\xi_x, \\xi_y, \\tau) = (x, y, 1)$',
    ],
    correctOptionIndex: 0,
    explanation:
      'Expanding $e^{\\epsilon}x \\approx x + \\epsilon x$ and $e^{-\\epsilon}y \\approx y - \\epsilon y$ gives $\\xi_x = x$, $\\xi_y = -y$, and $\\tau = 0$.',
  },
  {
    id: 'sc-q3',
    chapterId: 'symmetry-conservation',
    topicId: 'sc-time-translation',
    difficulty: 'Medium',
    type: 'numerical',
    prompt:
      'A $1.0\\text{ kg}$ mass oscillates in a time-modulated spring potential $U(x, t) = \\frac{1}{2}k_0(1 + 0.50\\sin(4t))x^2$ with $k_0 = 8.0\\text{ N/m}$. At $t = 0$, the mass is passing through $x = 1.5\\text{ m}$. Calculate the instantaneous rate of change of total mechanical energy $dE/dt$ (in W).',
    numericAnswer: 18.0,
    numericTolerance: 0.2,
    unit: 'W',
    explanation:
      'Using $dE/dt = -\\partial L/\\partial t = +\\partial U/\\partial t = \\frac{1}{2}k_0(0.50)(4)\\cos(4t)\\,x^2 = \\frac{1}{2}(8.0)(2.0)(1)(1.5)^2 = 18.0\\text{ W}$.',
  },
  {
    id: 'sc-q4',
    chapterId: 'symmetry-conservation',
    topicId: 'sc-space-translation',
    difficulty: 'Easy',
    type: 'true-false',
    prompt:
      'True or False: If two particles interact via a central spring $U_{\\text{int}}(|\\mathbf{r}_1 - \\mathbf{r}_2|)$ inside an isotropic origin-centered harmonic trap $U_{\\text{ext}} = \\frac{1}{2}k_{\\text{ext}}(r_1^2 + r_2^2)$ ($k_{\\text{ext}} > 0$), total linear momentum $\\mathbf{P} = \\mathbf{p}_1 + \\mathbf{p}_2$ is conserved.',
    options: ['True', 'False'],
    correctOptionIndex: 1,
    explanation:
      'False! Shifting both particles uniformly by $\\delta\\mathbf{r}$ changes their distance from the fixed trap center at the origin, breaking translational symmetry and causing $\\mathbf{P}$ to oscillate.',
  },
  {
    id: 'sc-q5',
    chapterId: 'symmetry-conservation',
    topicId: 'sc-rotational-symmetry',
    difficulty: 'Medium',
    type: 'conceptual',
    prompt:
      'In the same two-body + isotropic external trap system $U = U_{\\text{int}}(|\\mathbf{r}_1 - \\mathbf{r}_2|) + \\frac{1}{2}k_{\\text{ext}}(r_1^2 + r_2^2)$, why is total angular momentum $\\mathbf{L}$ about the origin strictly conserved even though $\\mathbf{P}$ is not?',
    options: [
      'Both $r_1^2$, $r_2^2$, and $|\\mathbf{r}_1 - \\mathbf{r}_2|$ remain invariant under rigid rotations around the origin',
      'Linear momentum always vanishes inside harmonic traps',
      'Isotropic traps exert infinite torque around the origin',
      'Rotational symmetry automatically implies space-translation symmetry',
    ],
    correctOptionIndex: 0,
    explanation:
      'The trap is centered at the origin and depends only on radial magnitudes $r_a$, preserving full $SO(3)$ rotational symmetry around $O$.',
  },
  {
    id: 'sc-q6',
    chapterId: 'symmetry-conservation',
    topicId: 'sc-noethers-theorem',
    difficulty: 'Hard',
    type: 'diagram',
    prompt:
      'Inspect the Galilean boost diagram for a free particle of mass $m = 2.0\\text{ kg}$ with initial position $x_0 = 1.5\\text{ m}$ and initial velocity $v_0 = 3.2\\text{ m/s}$. Using the Noether boost charge $Q = p\\,t - m\\,x$, evaluate the exact constant value of $Q$ (in kg·m).',
    diagram: {
      kind: 'sc-noether-shift',
      title: 'Galilean boost quasi-symmetry conserving Q = p t − m x',
    },
    numericAnswer: -3.0,
    numericTolerance: 0.05,
    unit: 'kg·m',
    explanation:
      'At $t = 0$, $Q = p(0)\\cdot 0 - m x_0 = -(2.0)(1.5) = -3.0\\text{ kg}\\cdot\\text{m}$. At any later $t$, $m v_0 t - m(x_0 + v_0 t) = -m x_0 = -3.0\\text{ kg}\\cdot\\text{m}$.',
  },
  {
    id: 'sc-q7',
    chapterId: 'symmetry-conservation',
    topicId: 'sc-energy-conservation',
    difficulty: 'Medium',
    type: 'multiple-choice',
    prompt:
      'A bead slides frictionlessly on a circular hoop forced to spin at constant angular speed $\\omega_0$ around its vertical diameter. Which statement accurately describes $E = T + U$ versus the Jacobi energy function $h = \\dot{\\theta}\\,p_\\theta - L$?',
    options: [
      'Jacobi function h is strictly conserved (since ∂L/∂t = 0), whereas T + U oscillates because the driving motor performs work',
      'Mechanical energy T + U is conserved while h oscillates',
      'Neither T + U nor h is conserved',
      'Both T + U and h equal zero',
    ],
    correctOptionIndex: 0,
    explanation:
      'Because $L(\\theta, \\dot{\\theta})$ does not depend explicitly on $t$, $dh/dt = -\\partial L/\\partial t = 0$. However, the time-dependent coordinate map injects/removes kinetic energy $T + U$.',
  },
  {
    id: 'sc-q8',
    chapterId: 'symmetry-conservation',
    topicId: 'sc-linear-momentum',
    difficulty: 'Medium',
    type: 'numerical',
    prompt:
      'Two interacting pucks ($m_1 = 2.0\\text{ kg}$, $m_2 = 3.0\\text{ kg}$) slide on a horizontal plane while subject to an external linear potential $U_{\\text{ext}}(x_1, x_2) = 4.0(x_1 + x_2)\\text{ J}$ (with $x$ in meters) and no force in $y$. At $t = 0$, $v_{1y} = 4.0\\text{ m/s}$ and $v_{2y} = -1.0\\text{ m/s}$. Find the conserved total $y$-momentum $P_y$ at $t = 10\\text{ s}$ (in kg·m/s).',
    numericAnswer: 5.0,
    numericTolerance: 0.05,
    unit: 'kg·m/s',
    explanation:
      'Space-translation symmetry holds along $y$ ($\\sum \\partial L/\\partial y_a = 0$), so $P_y(10) = P_y(0) = 2.0(4.0) + 3.0(-1.0) = 5.0\\text{ kg}\\cdot\\text{m/s}$.',
  },
  {
    id: 'sc-q9',
    chapterId: 'symmetry-conservation',
    topicId: 'sc-angular-momentum',
    difficulty: 'Easy',
    type: 'conceptual',
    prompt:
      'If a particle moves in the $xy$-plane under an elliptical potential $U(x, y) = \\frac{1}{2}k_x x^2 + \\frac{1}{2}k_y y^2$ with $k_x \\neq k_y$, why is $L_z$ NOT conserved?',
    options: [
      'Rotating the ellipse around the origin changes the potential ($\\delta U \\neq 0$), creating a nonzero restoring torque $(k_x - k_y)xy$',
      'The kinetic energy is not rotationally invariant',
      'Time-translation symmetry fails in 2D oscillators',
      'Cartesian coordinates cannot represent angular momentum',
    ],
    correctOptionIndex: 0,
    explanation:
      'The infinitesimal rotation variation gives $\\delta L = -\\delta U = \\epsilon(k_x - k_y)xy \\neq 0$, matching $\\dot{L}_z = (k_x - k_y)xy$.',
  },
  {
    id: 'sc-q10',
    chapterId: 'symmetry-conservation',
    topicId: 'sc-gauge-transformations',
    difficulty: 'Hard',
    type: 'diagram',
    prompt:
      'Examine the gauge-transformation diagram for a charge $q = 2.0\\text{ C}$ moving in uniform magnetic field $B_0 = 1.5\\text{ T}\\,\\hat{\\mathbf{k}}$. When switching from Landau gauge $\\mathbf{A}_0 = (-B_0 y, 0, 0)$ to symmetric gauge $\\mathbf{A}\' = \\mathbf{A}_0 + \\nabla\\chi$ with $\\chi = \\frac{1}{2}B_0 x y$, compute the change in canonical $x$-momentum $\\Delta p_x = p_x\' - p_x$ at position $(x, y) = (1.0\\text{ m}, 4.0\\text{ m})$ (in kg·m/s).',
    diagram: {
      kind: 'sc-gauge-orbit',
      title: 'Gauge transformation A′ = A₀ + ∇χ in uniform B₀',
    },
    numericAnswer: 6.0,
    numericTolerance: 0.05,
    unit: 'kg·m/s',
    explanation:
      'Because physical velocity $v_x$ is gauge-invariant, $\\Delta p_x = q(\\partial\\chi/\\partial x) = q(\\frac{1}{2}B_0 y) = 2.0 \\times \\frac{1}{2}(1.5)(4.0) = 6.0\\text{ kg}\\cdot\\text{m/s}$.',
  },
  {
    id: 'sc-q11',
    chapterId: 'symmetry-conservation',
    topicId: 'sc-generalized-conservation',
    difficulty: 'Hard',
    type: 'diagram',
    prompt:
      'Look at the Laplace–Runge–Lenz ellipse diagram for a $1.0\\text{ kg}$ body in a pure $1/r$ potential with gravitational parameter $\\mu = 4.0\\text{ m}^3/\\text{s}^2$. If the orbit has eccentricity $e = 0.45$, calculate the invariant magnitude of the LRL vector $|\\mathbf{A}| = m^2 \\mu\\, e$ (in kg²·m³/s²).',
    diagram: {
      kind: 'sc-lrl-ellipse',
      title: 'Laplace-Runge-Lenz vector A locked along perihelion',
    },
    numericAnswer: 1.8,
    numericTolerance: 0.05,
    unit: 'kg²·m³/s²',
    explanation:
      'For $m = 1.0\\text{ kg}$ and $k = m\\mu = 4.0$, $|\\mathbf{A}| = m k\\,e = m^2\\mu\\,e = (1.0)^2(4.0)(0.45) = 1.80\\text{ kg}^2\\!\\cdot\\!\\text{m}^3/\\text{s}^2$.',
  },
  {
    id: 'sc-q12',
    chapterId: 'symmetry-conservation',
    topicId: 'sc-generalized-conservation',
    difficulty: 'Hard',
    type: 'numerical',
    prompt:
      'A bead of mass $m = 1.0\\text{ kg}$ moves on a cylinder of radius $R = 1.0\\text{ m}$ in a helical potential $U(\\phi, z) = U_0\\cos(\\phi - z/\\alpha)$ with screw pitch $\\alpha = 0.50\\text{ m/rad}$. If initially $\\dot{\\phi}_0 = 2.0\\text{ rad/s}$ and $v_{z0} = 4.0\\text{ m/s}$, calculate the conserved helical Noether charge $Q_{\\text{helix}} = p_\\phi + \\alpha p_z$ (in kg·m²/s).',
    numericAnswer: 4.0,
    numericTolerance: 0.05,
    unit: 'kg·m²/s',
    explanation:
      'Here $p_\\phi = m R^2 \\dot{\\phi} = 1.0(1.0)^2(2.0) = 2.0\\text{ kg}\\cdot\\text{m}^2/\\text{s}$ and $p_z = m v_z = 4.0\\text{ kg}\\cdot\\text{m/s}$, so $Q_{\\text{helix}} = 2.0 + 0.50(4.0) = 4.0\\text{ kg}\\cdot\\text{m}^2/\\text{s}$ forever.',
  },
  {
    id: 'sc-q13',
    chapterId: 'symmetry-conservation',
    topicId: 'sc-gauge-transformations',
    difficulty: 'Medium',
    type: 'true-false',
    prompt:
      'True or False: Adding a scalar constant $C$ to the electric potential ($\\phi\' = \\phi + C$) shifts the Lagrangian $L$ by $-q C$ and alters the charged particle’s trajectory $\\mathbf{r}(t)$ in a uniform magnetic field.',
    options: ['True', 'False'],
    correctOptionIndex: 1,
    explanation:
      'False! A constant $-q C$ is the time derivative of $\\Lambda(t) = -q C t$, which leaves the Euler–Lagrange equations and trajectory $\\mathbf{r}(t)$ strictly unchanged.',
  },
];
