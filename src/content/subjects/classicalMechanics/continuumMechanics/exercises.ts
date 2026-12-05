import type { PracticeQuestion } from '../../../../types/physics';

export const CONTINUUM_MECHANICS_EXERCISES: PracticeQuestion[] = [
  {
    id: 'cont-q1',
    chapterId: 'continuum-mechanics',
    topicId: 'cm-lagrangian-eulerian',
    difficulty: 'Easy',
    type: 'numerical',
    prompt:
      'An Eulerian scalar field is $\\phi(x, t) = 3x + 2t$ inside a uniform 1D flow with velocity $v = 4\\text{ m/s}$. Compute the material derivative $D\\phi/Dt$ experienced by a moving fluid parcel.',
    numericAnswer: 14,
    numericTolerance: 0.05,
    unit: 'units/s',
    explanation:
      'Dφ/Dt = ∂φ/∂t + v(∂φ/∂x) = 2 + 4(3) = 14 units/s.',
  },
  {
    id: 'cont-q2',
    chapterId: 'continuum-mechanics',
    topicId: 'cm-stress-tensors',
    difficulty: 'Easy',
    type: 'diagram',
    prompt:
      'From the 2D Cauchy stress element shown ($\\sigma_{xx} = 80\\text{ MPa}$, $\\sigma_{yy} = 20\\text{ MPa}$, $\\tau_{xy} = 40\\text{ MPa}$), compute the maximum principal stress $\\sigma_1$.',
    diagram: {
      kind: 'cm-cauchy-tetrahedron',
      title: '2D stress element with sigma_x = 80, sigma_y = 20, tau_xy = 40 MPa',
    },
    numericAnswer: 100,
    numericTolerance: 0.5,
    unit: 'MPa',
    explanation:
      'The Mohr circle center is (80 + 20)/2 = 50 MPa and radius R = √(30² + 40²) = 50 MPa, giving σ₁ = 50 + 50 = 100 MPa.',
  },
  {
    id: 'cont-q3',
    chapterId: 'continuum-mechanics',
    topicId: 'cm-deformation-gradient',
    difficulty: 'Easy',
    type: 'numerical',
    prompt:
      'A sheet undergoes simple shear deformation described by $\\mathbf{F} = \\begin{pmatrix} 1 & 0.6 \\\\ 0 & 1 \\end{pmatrix}$. Compute the volume/area Jacobian ratio $J = \\det\\mathbf{F}$.',
    numericAnswer: 1,
    numericTolerance: 0.01,
    unit: '',
    explanation:
      'Simple shear preserves area exactly: J = det(F) = (1)(1) − (0.6)(0) = 1.',
  },
  {
    id: 'cont-q4',
    chapterId: 'continuum-mechanics',
    topicId: 'cm-angular-momentum',
    difficulty: 'Easy',
    type: 'conceptual',
    prompt:
      'In classical nonpolar continuum mechanics, which conservation principle guarantees that the Cauchy stress tensor is symmetric ($\\boldsymbol{\\sigma} = \\boldsymbol{\\sigma}^T$)?',
    options: [
      'Conservation of angular momentum',
      'Conservation of mass',
      'Bernoulli’s theorem',
      'The no-slip boundary condition',
    ],
    correctOptionIndex: 0,
    explanation:
      'Torque balance on an infinitesimal element forces τ_xy = τ_yx as element size shrinks to zero.',
  },
  {
    id: 'cont-q5',
    chapterId: 'continuum-mechanics',
    topicId: 'cm-continuity-equation',
    difficulty: 'Easy',
    type: 'true-false',
    prompt:
      'True or False: For an incompressible fluid with constant density $\\rho$, the Eulerian condition $\\nabla\\cdot\\mathbf{v} = 0$ holds even when the flow is unsteady ($\\partial\\mathbf{v}/\\partial t \\neq \\mathbf{0}$).',
    options: ['True', 'False'],
    correctOptionIndex: 0,
    explanation:
      'True. Continuity reads Dρ/Dt + ρ(∇·v) = 0; whenever Dρ/Dt = 0 everywhere, ∇·v = 0 holds regardless of time dependence.',
  },
  {
    id: 'cont-q6',
    chapterId: 'continuum-mechanics',
    topicId: 'cm-bernoulli-theorem',
    difficulty: 'Medium',
    type: 'diagram',
    prompt:
      'Water ($\\rho = 1000\\text{ kg/m}^3$) flows steadily through the horizontal Venturi contraction shown, entering at $v_1 = 2\\text{ m/s}$ into a throat of half the inlet area ($A_2 = A_1/2$). Find the static pressure drop $\\Delta p = p_1 - p_2$ in kPa.',
    diagram: {
      kind: 'cm-venturi-bernoulli',
      title: 'Horizontal Venturi pipe with A2 = A1 / 2 and inlet speed 2 m/s',
    },
    numericAnswer: 6,
    numericTolerance: 0.1,
    unit: 'kPa',
    explanation:
      'By continuity A₁v₁ = A₂v₂, throat speed is v₂ = 4 m/s. Horizontal Bernoulli gives Δp = ½ρ(v₂² − v₁²) = 500(16 − 4) = 6000 Pa = 6 kPa.',
  },
  {
    id: 'cont-q7',
    chapterId: 'continuum-mechanics',
    topicId: 'cm-elastic-continua',
    difficulty: 'Medium',
    type: 'numerical',
    prompt:
      'An isotropic metal alloy has Young’s modulus $E = 150\\text{ GPa}$ and Poisson’s ratio $\\nu = 0.25$. Compute its shear modulus $G = \\mu$ in GPa.',
    numericAnswer: 60,
    numericTolerance: 0.2,
    unit: 'GPa',
    explanation:
      'Using μ = E / [2(1 + ν)], we obtain μ = 150 / (2 × 1.25) = 60 GPa.',
  },
  {
    id: 'cont-q8',
    chapterId: 'continuum-mechanics',
    topicId: 'cm-viscous-flow',
    difficulty: 'Medium',
    type: 'diagram',
    prompt:
      'For the parabolic plane Poiseuille velocity profile shown between stationary parallel plates ($u_{\\max} = 1.5\\text{ m/s}$), calculate the cross-sectional mean velocity $u_{\\text{mean}}$.',
    diagram: {
      kind: 'cm-poiseuille-profile',
      title: 'Plane Poiseuille parabolic velocity profile with u_max = 1.5 m/s',
    },
    numericAnswer: 1,
    numericTolerance: 0.05,
    unit: 'm/s',
    explanation:
      'Integrating u(y) = u_max(1 − y²/h²) over [-h, h] gives mean speed u_mean = (2/3)u_max = (2/3)(1.5) = 1.0 m/s.',
  },
  {
    id: 'cont-q9',
    chapterId: 'continuum-mechanics',
    topicId: 'cm-vorticity-circulation',
    difficulty: 'Medium',
    type: 'numerical',
    prompt:
      'A Rankine vortex has core radius $R = 1.0\\text{ m}$ and total circulation $\\Gamma = 4\\pi\\text{ m}^2/\\text{s}$. Compute the constant axial vorticity $\\omega_z$ inside the vortex core.',
    numericAnswer: 4,
    numericTolerance: 0.05,
    unit: 's⁻¹',
    explanation:
      'For uniform vorticity across core area πR², Stokes’s theorem gives ω_z = Γ / (πR²) = 4π / π = 4.0 s⁻¹.',
  },
  {
    id: 'cont-q10',
    chapterId: 'continuum-mechanics',
    topicId: 'cm-cauchy-stress-theorem',
    difficulty: 'Medium',
    type: 'multiple-choice',
    prompt:
      'At an internal point with stress $\\boldsymbol{\\sigma} = \\begin{pmatrix} 50 & 10 \\\\ 10 & 30 \\end{pmatrix}\\text{ MPa}$, what is the traction vector $\\mathbf{t}(\\hat{\\mathbf{n}})$ on a plane whose unit normal points along $+\\hat{\\mathbf{i}} = (1, 0)$?',
    options: [
      '(50, 10) MPa',
      '(50, 30) MPa',
      '(10, 30) MPa',
      '(60, 40) MPa',
    ],
    correctOptionIndex: 0,
    explanation:
      'Cauchy’s theorem t = σ·n̂ selects the first column of σ when n̂ = (1, 0): t = (50, 10) MPa.',
  },
  {
    id: 'cont-q11',
    chapterId: 'continuum-mechanics',
    topicId: 'cm-navier-stokes',
    difficulty: 'Medium',
    type: 'multiple-choice',
    prompt:
      'In the incompressible Navier–Stokes equation, which regime corresponds to $Re = \\rho U L / \\mu \\ll 1$?',
    options: [
      'Creeping viscous Stokes flow dominated by viscous diffusion μ∇²v',
      'Shock-dominated supersonic aerodynamics',
      'Purely inviscid potential flow with zero drag',
      'High-Reynolds inertial turbulence',
    ],
    correctOptionIndex: 0,
    explanation:
      'At very small Reynolds number, convective inertia (v·∇)v becomes negligible compared with viscous stresses μ∇²v.',
  },
  {
    id: 'cont-q12',
    chapterId: 'continuum-mechanics',
    topicId: 'cm-waves-continuous',
    difficulty: 'Hard',
    type: 'numerical',
    prompt:
      'Calculate the ratio $c_P / c_S$ of longitudinal P-wave speed to transverse S-wave speed in an isotropic elastic solid with Poisson’s ratio $\\nu = 0.25$ (two decimal places).',
    numericAnswer: 1.73,
    numericTolerance: 0.03,
    unit: '',
    explanation:
      'Since λ + 2μ = 2μ(1−ν)/(1−2ν), we have c_P / c_S = √[2(1−0.25)/(1−0.5)] = √3 ≈ 1.732.',
  },
  {
    id: 'cont-q13',
    chapterId: 'continuum-mechanics',
    topicId: 'cm-boundary-conditions',
    difficulty: 'Hard',
    type: 'conceptual',
    prompt:
      'Why does the inviscid Euler equation drop from second-order to first-order spatial derivatives compared with Navier–Stokes, eliminating the no-slip wall boundary condition?',
    options: [
      'Setting μ = 0 removes the highest-order viscous Laplacian term μ∇²v',
      'Setting μ = 0 makes density vanish at the boundary',
      'Because continuity becomes nonlinear',
      'Because gravity switches off at solid walls',
    ],
    correctOptionIndex: 0,
    explanation:
      'Eliminating μ∇²v lowers the PDE spatial order, leaving only enough mathematical freedom to enforce normal impermeability (v·n̂ = 0) and forming a singular boundary layer as μ → 0⁺.',
  },
  {
    id: 'cont-q14',
    chapterId: 'continuum-mechanics',
    topicId: 'cm-mass-conservation',
    difficulty: 'Hard',
    type: 'numerical',
    prompt:
      'A compressible rubber specimen initially at $\\rho_0 = 2000\\text{ kg/m}^3$ undergoes triaxial compression with deformation Jacobian $J = \\det\\mathbf{F} = 0.80$. Find its current density $\\rho$.',
    numericAnswer: 2500,
    numericTolerance: 1,
    unit: 'kg/m³',
    explanation:
      'Material mass conservation requires ρJ = ρ₀, so ρ = 2000 / 0.80 = 2500 kg/m³.',
  },
];
