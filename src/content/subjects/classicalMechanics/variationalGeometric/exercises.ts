import type { PracticeQuestion } from '../../../../types/physics';

export const VARIATIONAL_GEOMETRIC_EXERCISES: PracticeQuestion[] = [
  {
    id: 'vgm-q1',
    chapterId: 'variational-geometric-mechanics',
    topicId: 'vgm-hamiltons-principle',
    difficulty: 'Easy',
    type: 'conceptual',
    prompt:
      'In Hamilton’s principle $\\delta \\int_{t_1}^{t_2} L(q, \\dot{q}, t)\\,dt = 0$, what property distinguishes the competing trial curves from those in Maupertuis’ principle?',
    options: [
      'Hamilton’s trial curves share fixed endpoint times $t_1, t_2$ without requiring constant energy $E$, whereas Maupertuis holds $E$ fixed and lets traversal time vary',
      'Hamilton’s principle holds energy $E$ constant while letting endpoint positions $q(t_1)$ and $q(t_2)$ float',
      'Hamilton’s trial curves require $L = T + V$ instead of $T - V$',
      'Maupertuis’ principle only applies when external time-dependent forcing acts on the system',
    ],
    correctOptionIndex: 0,
    explanation:
      'Hamilton uses isochronous fixed-endpoint variations ($\\delta t = 0$, variable $E$), while Maupertuis uses isoenergetic variations ($\\Delta E = 0$, variable $t$).',
  },
  {
    id: 'vgm-q2',
    chapterId: 'variational-geometric-mechanics',
    topicId: 'vgm-maupertuis-principle',
    difficulty: 'Medium',
    type: 'numerical',
    prompt:
      'A 1D harmonic oscillator of frequency $\\omega = 4.0\\text{ rad/s}$ oscillates with conserved energy $E = 6.0\\text{ J}$. Evaluate the full-cycle Maupertuis abbreviated action $W = \\oint p\\,dx = 2\\pi E/\\omega$.',
    numericAnswer: 9.425,
    numericTolerance: 0.05,
    unit: 'J·s',
    explanation:
      'Over one period $T = 2\\pi/\\omega$, the abbreviated action equals $W = \\oint 2T\\,dt = E T = 2\\pi(6.0)/4.0 = 3\\pi \\approx 9.425\\text{ J·s}$.',
  },
  {
    id: 'vgm-q3',
    chapterId: 'variational-geometric-mechanics',
    topicId: 'vgm-jacobis-principle',
    difficulty: 'Medium',
    type: 'diagram',
    prompt:
      'A particle of fixed energy $E$ moves across a 2D potential well under Jacobi’s metric $ds_{\\text{J}}^2 = 2(E - V(\\mathbf{q}))(dx^2 + dy^2)$ as shown. Why does the geodesic trajectory curve inward toward the potential minimum $V < 0$?',
    diagram: {
      kind: 'vgm-jacobi-metric-q',
      title: 'Jacobi geodesic ray bending across an elevated refractive region',
    },
    options: [
      'In the deeper potential well, $E - V$ increases (larger mechanical refractive index $n = \\sqrt{2m(E-V)}$), bending the extremal geodesic toward the well just like optical refraction',
      'Negative potential energy reduces local speed $v$ to zero near the well center',
      'Jacobi geodesics maximize Euclidean distance $\\int ds$ inside potential wells',
      'Conformal rescaling flips the sign of kinetic mass matrix $a_{ij}$ to negative values',
    ],
    correctOptionIndex: 0,
    explanation:
      'Larger $(E - V)$ plays the exact role of a higher optical refractive index $n(\\mathbf{q})$, deflecting Jacobi geodesics toward regions of lower potential energy.',
  },
  {
    id: 'vgm-q4',
    chapterId: 'variational-geometric-mechanics',
    topicId: 'vgm-routhian-reduction',
    difficulty: 'Medium',
    type: 'numerical',
    prompt:
      'In a central Kepler potential $V(r) = -k/r$ with $m = 1.0\\text{ kg}$, $k = 2.0\\text{ J·m}$, and conserved cyclic angular momentum $\\mu = p_\\theta = 1.80\\text{ J·s}$, calculate the equilibrium circular radius $r_{\\min} = \\mu^2 / (m k)$ of the reduced Routhian effective potential.',
    diagram: {
      kind: 'vgm-routhian-effective-q',
      title: 'Reduced Routhian effective potential V_eff(r; μ) with circular minimum',
    },
    numericAnswer: 1.62,
    numericTolerance: 0.03,
    unit: 'm',
    explanation:
      'Setting $dV_{\\text{eff}}/dr = k/r^2 - \\mu^2/(mr^3) = 0$ gives $r_{\\min} = \\mu^2/(mk) = 1.80^2 / (1.0 \\cdot 2.0) = 1.62\\text{ m}$.',
  },
  {
    id: 'vgm-q5',
    chapterId: 'variational-geometric-mechanics',
    topicId: 'vgm-reduced-config-spaces',
    difficulty: 'Hard',
    type: 'numerical',
    prompt:
      'A planar 4-particle cluster moves in 2D Euclidean space with full translation and rotation symmetry $G = SE(2)$ ($\\dim G = 3$). What is the dimension of the reduced configuration shape space $Q / SE(2)$?',
    numericAnswer: 5,
    numericTolerance: 0.01,
    unit: '',
    explanation:
      'Full configuration space has $\\dim Q = 2(4) = 8$. Quotienting by the 3-dimensional group $SE(2)$ leaves $\\dim(Q/G) = 8 - 3 = 5$ internal shape coordinates.',
  },
  {
    id: 'vgm-q6',
    chapterId: 'variational-geometric-mechanics',
    topicId: 'vgm-symplectic-geometry',
    difficulty: 'Easy',
    type: 'conceptual',
    prompt:
      'Why does a symplectic integrator preserve the oriented 2D area $\\iint dq \\wedge dp$ of any phase-space patch across thousands of steps, whereas explicit Euler does not?',
    options: [
      'Each discrete symplectic step has Jacobian determinant $\\det \\mathbf{F} = 1$ satisfying $\\mathbf{F}^T \\mathbf{J}\\mathbf{F} = \\mathbf{J}$, whereas explicit Euler yields $\\det \\mathbf{F} > 1$',
      'Symplectic integrators drop all potential derivatives from the force update',
      'Explicit Euler enforces exact energy conservation at the expense of phase volume',
      'Symplectic maps convert Hamiltonian flows into dissipative sink attractors',
    ],
    correctOptionIndex: 0,
    explanation:
      'Composing exact shear transformations preserves $\\omega = dq \\wedge dp$ identically ($\\det \\mathbf{F} = 1$), preventing secular phase-area expansion.',
  },
  {
    id: 'vgm-q7',
    chapterId: 'variational-geometric-mechanics',
    topicId: 'vgm-poisson-manifolds',
    difficulty: 'Medium',
    type: 'conceptual',
    prompt:
      'Why can an odd-dimensional manifold like $\\mathbb{R}^3$ carry a valid Lie–Poisson structure for rigid-body dynamics even though no symplectic 2-form can be nondegenerate in odd dimensions?',
    options: [
      'A Poisson tensor can be rank-deficient (degenerate), having non-trivial Casimir invariants $C(\\mathbf{\\Pi}) = \\|\\mathbf{\\Pi}\\|^2$ whose level sets foliate $\\mathbb{R}^3$ into even-dimensional 2D symplectic spheres',
      'Rigid-body dynamics violates the Jacobi identity of the bracket',
      'Every odd-dimensional manifold automatically carries a nondegenerate 2-form $\\omega$',
      'Degenerate Poisson manifolds require time-dependent viscous friction',
    ],
    correctOptionIndex: 0,
    explanation:
      'Degenerate Poisson brackets need only satisfy skew-symmetry and Jacobi identity; rank drops to 2 on every 2D Casimir sphere $S^2 \\subset \\mathbb{R}^3$.',
  },
  {
    id: 'vgm-q8',
    chapterId: 'variational-geometric-mechanics',
    topicId: 'vgm-integrability-action-angle',
    difficulty: 'Medium',
    type: 'numerical',
    prompt:
      'A 1D oscillator of mass $m = 1\\text{ kg}$ moves in a box or harmonic trap so its phase trajectory encloses an area $\\oint p\\,dq = 15.708\\text{ J·s}$ ($5\\pi\\text{ J·s}$). Compute the canonical action variable $I = (2\\pi)^{-1}\\oint p\\,dq$.',
    numericAnswer: 2.5,
    numericTolerance: 0.03,
    unit: 'J·s',
    explanation:
      'Dividing enclosed phase-space loop area by $2\\pi$ gives $I = 5\\pi / (2\\pi) = 2.50\\text{ J·s}$.',
  },
  {
    id: 'vgm-q9',
    chapterId: 'variational-geometric-mechanics',
    topicId: 'vgm-geometric-phases',
    difficulty: 'Medium',
    type: 'numerical',
    prompt:
      'As illustrated in the spherical parallel-transport diagram, a Foucault pendulum sits at colatitude $\\theta_0 = 60^\\circ$ from the pole ($\\cos 60^\\circ = 0.50$). Compute the magnitude of its geometric holonomy $|\\Delta\\Phi| = 2\\pi(1 - \\cos\\theta_0)$ in degrees per Earth rotation.',
    diagram: {
      kind: 'vgm-hannay-holonomy-q',
      title: 'Parallel transport around spherical cap of colatitude θ₀ enclosing solid angle Ω',
    },
    numericAnswer: 180,
    numericTolerance: 1.5,
    unit: '°',
    explanation:
      '$|\\Delta\\Phi| = 360^\\circ(1 - \\cos 60^\\circ) = 360^\\circ(1 - 0.50) = 180^\\circ$.',
  },
  {
    id: 'vgm-q10',
    chapterId: 'variational-geometric-mechanics',
    topicId: 'vgm-rigid-body-apps',
    difficulty: 'Hard',
    type: 'numerical',
    prompt:
      'Using Montgomery’s phase formula $\\Delta\\Phi = \\frac{2E\\,T}{\\|\\mathbf{L}\\|} - \\Omega_{\\text{polhode}}$, find the spatial twist $\\Delta\\Phi$ (in radians) for a rigid body with $E = 6.0\\text{ J}$, $\\|\\mathbf{L}\\| = 5.0\\text{ J·s}$, polhode period $T = 2.5\\text{ s}$, and enclosed body solid angle $\\Omega_{\\text{polhode}} = 1.45\\text{ rad}$.',
    numericAnswer: 4.55,
    numericTolerance: 0.05,
    unit: 'rad',
    explanation:
      '$\\Delta\\Phi = \\frac{2(6.0)(2.5)}{5.0} - 1.45 = 6.00 - 1.45 = 4.55\\text{ rad}$.',
  },
];
