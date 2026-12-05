import type { TopicItem } from '../../../../types/physics';

export const CONTINUUM_MECHANICS_TOPICS: TopicItem[] = [
  {
    id: 'cm-intro',
    chapterId: 'continuum-mechanics',
    order: 1,
    sectionNumber: '29.1',
    title: 'Introduction to continuum mechanics',
    shortDescription:
      'Replacing discrete atomic lattices with smooth macroscopic fields valid above the representative volume element scale.',
    conceptIntro:
      'Matter consists of discrete atoms separated by angstrom-scale voids, yet macroscopic solids, liquids, and gases deform and flow smoothly over millimeter-to-planetary scales. Continuum mechanics idealizes a body as a continuous distribution of matter whose density, velocity, and internal stress vary smoothly at every spatial point.',
    physicalInterpretation:
      'Whenever the characteristic length scale $L$ of a flow or structure greatly exceeds the atomic spacing or mean free path $\\ell$, averaging over a mesoscopic Representative Volume Element (RVE) yields reproducible field values independent of single-atom thermal jitter.',
    mathematicalFormulation: {
      summary:
        'A continuum description holds when the Knudsen number is tiny and macroscopic density converges on the RVE scale.',
      equations: [
        {
          label: 'Scale Separation & Density Limit',
          latex:
            '\\begin{aligned} \\text{Kn} &= \\frac{\\ell}{L} \\ll 1 \\\\ \\rho(\\mathbf{x}, t) &= \\lim_{\\Delta V \\to \\Delta V_{\\text{RVE}}} \\frac{\\Delta m}{\\Delta V} \\end{aligned}',
          context: 'Volume elements must contain many molecules yet stay tiny compared with macroscopic gradients.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Zooming out from individual molecules blurs lattice discreteness into continuous density and stress fields.',
      diagram: {
        kind: 'cm-intro',
        caption: 'RVE coarse-graining bridges discrete molecular dynamics and differentiable continuum fields.',
      },
    },
    workedExample: {
      title: 'Knudsen Number Check for Air Flow',
      problem:
        'Standard sea-level air has mean free path $\\ell \\approx 68\\text{ nm}$. Compute the Knudsen number for airflow past a $L = 0.34\\text{ m}$ wing.',
      given: ['\\ell = 6.8\\times 10^{-8}\\text{ m}', 'L = 0.34\\text{ m}'],
      steps: [
        {
          explanation: 'Divide molecular mean free path by the macroscopic chord length.',
          math: '\\text{Kn} = \\frac{6.8\\times 10^{-8}}{0.34} = 2.0\\times 10^{-7} \\ll 1',
        },
      ],
      answer: 'Kn = 2.0 × 10⁻⁷, confirming the continuum hypothesis holds with extraordinary precision.',
    },
    simulationId: 'cm-kinematics-strain',
    checkYourUnderstanding: {
      prompt: 'When does the standard continuum mechanics approximation break down?',
      options: [
        'When the flow scale approaches the molecular mean free path (Kn ≥ 0.1)',
        'Whenever a fluid is incompressible',
        'Whenever shear stress differs from zero',
        'For rigid solid rotation',
      ],
      correctIndex: 0,
      explanation: 'At large Knudsen numbers (rarefied gas or nanoscale channels), discrete molecular collisions invalidate local equilibrium continuum fields.',
    },
    keywords: ['continuum hypothesis', 'RVE', 'Knudsen number', '29.1'],
  },
  {
    id: 'cm-material-spatial',
    chapterId: 'continuum-mechanics',
    order: 2,
    sectionNumber: '29.2',
    title: 'Material and spatial descriptions',
    shortDescription:
      'Tracking a body from its undeformed reference configuration Ω₀ to its deformed current configuration Ω_t.',
    conceptIntro:
      'A continuum body occupies a reference region $\\Omega_0$ at time $t = 0$, whose points are labeled by material coordinates $\\mathbf{X}$. As the body moves and deforms, a smooth invertible motion map $\\mathbf{x} = \\boldsymbol{\\chi}(\\mathbf{X}, t)$ places each material particle at spatial position $\\mathbf{x}$ in the current configuration $\\Omega_t$.',
    physicalInterpretation:
      'Think of $\\mathbf{X}$ as a permanent serial number stamped on a tiny parcel of rubber or dye, while $\\mathbf{x}$ is the GPS coordinate of a fixed sensor mounted in the laboratory.',
    mathematicalFormulation: {
      summary:
        'Invertibility of the motion map preserves impenetrability of matter—two distinct particles never occupy the same point at once.',
      equations: [
        {
          label: 'Deformation Mapping & Inverse',
          latex:
            '\\begin{aligned} \\mathbf{x} &= \\boldsymbol{\\chi}(\\mathbf{X}, t) \\\\ \\mathbf{X} &= \\boldsymbol{\\chi}^{-1}(\\mathbf{x}, t) \\end{aligned}',
          context: 'One-to-one diffeomorphism between reference body Ω₀ and current configuration Ω_t.',
        },
      ],
    },
    visualExplanation: {
      description:
        'The motion function maps every reference particle X cleanly into the current deformed body at time t.',
      diagram: {
        kind: 'cm-material-spatial',
        caption: 'Reference configuration Ω₀ (material X) maps to current deformed domain Ω_t (spatial x).',
      },
    },
    workedExample: {
      title: 'Inverting a Linear Motion Map',
      problem:
        'Given $x = X e^{kt}$, express the reference coordinate $X$ in terms of spatial position $x$ and time $t$.',
      given: ['x = X e^{kt}'],
      steps: [
        {
          explanation: 'Solve for the material label $X$ as a function of $(x, t)$.',
          math: 'X = \\chi^{-1}(x, t) = x e^{-kt}',
        },
      ],
      answer: 'X = x e⁻ᵏᵗ uniquely identifies which reference parcel passes point x at time t.',
    },
    simulationId: 'cm-kinematics-strain',
    checkYourUnderstanding: {
      prompt: 'What physical principle requires the motion mapping $\\mathbf{x} = \\boldsymbol{\\chi}(\\mathbf{X}, t)$ to be invertible?',
      options: [
        'Two distinct material particles cannot occupy the same point simultaneously',
        'Total kinetic energy must stay zero',
        'Density must remain constant everywhere',
        'Shear stresses vanish identically',
      ],
      correctIndex: 0,
      explanation: 'Invertibility (positive Jacobian det F > 0) ensures matter neither self-intersects nor collapses to zero volume.',
    },
    keywords: ['material description', 'spatial description', 'motion map', '29.2'],
  },
  {
    id: 'cm-lagrangian-eulerian',
    chapterId: 'continuum-mechanics',
    order: 3,
    sectionNumber: '29.3',
    title: 'Lagrangian and Eulerian coordinates',
    shortDescription:
      'Connecting particle-following time rates with local derivatives and convective transport via the material derivative.',
    conceptIntro:
      'In Lagrangian coordinates $(\\mathbf{X}, t)$, we follow individual material parcels—ideal for solids with clear memory of an undeformed shape. In Eulerian coordinates $(\\mathbf{x}, t)$, we watch field values pass fixed lab points—ideal for fluids flowing through pipes and around airfoils.',
    physicalInterpretation:
      'If you walk through a warming room, your thermometer rises both because the room is heating up over time ($\\partial T/\\partial t$) and because you walk toward the radiator ($\\mathbf{v}\\cdot\\nabla T$). Combining both gives the material derivative $DT/Dt$.',
    mathematicalFormulation: {
      summary:
        'The material time derivative translates any Eulerian field rate into the true rate experienced by a moving material parcel.',
      equations: [
        {
          label: 'Material (Substantial) Derivative',
          latex:
            '\\begin{aligned} \\frac{D\\phi}{Dt} &= \\frac{\\partial \\phi}{\\partial t} + (\\mathbf{v}\\cdot\\nabla)\\phi \\\\ \\mathbf{a} &= \\frac{D\\mathbf{v}}{Dt} = \\frac{\\partial \\mathbf{v}}{\\partial t} + (\\mathbf{v}\\cdot\\nabla)\\mathbf{v} \\end{aligned}',
          context: 'Nonlinear convective term (v·∇)v accelerates fluid even in completely steady nozzle flows.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Lagrangian tracking rides along a streamline while Eulerian probes sample local rates plus spatial gradients.',
      diagram: {
        kind: 'cm-lagrangian-eulerian',
        caption: 'Material derivative D/Dt equals local Eulerian rate ∂/∂t plus convective transport v·∇.',
      },
    },
    workedExample: {
      title: 'Convective Acceleration in a Steady Nozzle',
      problem:
        'A steady 1D nozzle has Eulerian speed $v(x) = v_0(1 + x/L)$. Find the acceleration $a = Dv/Dt$ at $x = L$.',
      given: ['\\partial v/\\partial t = 0', 'v(x) = v_0(1 + x/L)'],
      steps: [
        {
          explanation: 'Compute spatial derivative $\\partial v/\\partial x = v_0/L$ and multiply by $v(L) = 2v_0$.',
          math: 'a = v \\frac{\\partial v}{\\partial x} = (2v_0)\\left(\\frac{v_0}{L}\\right) = \\frac{2v_0^2}{L}',
        },
      ],
      answer: 'a = 2v₀²/L even though the Eulerian velocity field is completely steady.',
    },
    simulationId: 'cm-kinematics-strain',
    checkYourUnderstanding: {
      prompt: 'In a steady flow ($\\partial\\mathbf{v}/\\partial t = \\mathbf{0}$), can a fluid particle still accelerate?',
      options: [
        'Yes, via convective acceleration (v·∇)v whenever speed or direction varies in space',
        'No, steady flow always implies zero particle acceleration',
        'Only if the fluid is compressible',
        'Only when viscosity vanishes',
      ],
      correctIndex: 0,
      explanation: 'Particles speeding up through a narrowing steady nozzle experience nonzero (v·∇)v acceleration.',
    },
    keywords: ['Lagrangian coordinates', 'Eulerian coordinates', 'material derivative', '29.3'],
  },
  {
    id: 'cm-deformation-displacement',
    chapterId: 'continuum-mechanics',
    order: 4,
    sectionNumber: '29.4',
    title: 'Deformation and displacement fields',
    shortDescription:
      'Separating rigid translations and rotations from genuine internal distortion using displacement gradients.',
    conceptIntro:
      'The displacement field $\\mathbf{u}(\\mathbf{X}, t) = \\boldsymbol{\\chi}(\\mathbf{X}, t) - \\mathbf{X}$ records the vector shift of each material point from its reference position to its current position. Uniform $\\mathbf{u}$ represents pure rigid translation without any internal stretching.',
    physicalInterpretation:
      'Internal forces and stored elastic energy never depend on uniform shifts of an entire body—they arise strictly from spatial differences in displacement between neighboring material points.',
    mathematicalFormulation: {
      summary:
        'Displacement gradients measure relative motion of adjacent material fibers.',
      equations: [
        {
          label: 'Displacement Field & Material Gradient',
          latex:
            '\\begin{aligned} \\mathbf{u}(\\mathbf{X}, t) &= \\mathbf{x}(\\mathbf{X}, t) - \\mathbf{X} \\\\ d\\mathbf{u} &= (\\nabla_X \\mathbf{u})\\,d\\mathbf{X} \\end{aligned}',
          context: 'Only spatial derivatives of u contribute to internal deformation.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Vector u bridges reference location X to current position x.',
      diagram: {
        kind: 'cm-deformation-displacement',
        caption: 'Displacement vector u(X, t) = x − X tracks how each point shifts away from its reference spot.',
      },
    },
    workedExample: {
      title: 'Displacement of a Uniformly Stretched Bar',
      problem:
        'A $2\\text{ m}$ bar stretches homogeneously so $x = 1.05 X$. Find the displacement field $u(X)$ and tip shift.',
      given: ['x = 1.05 X', 'L_0 = 2\\text{ m}'],
      steps: [
        {
          explanation: 'Subtract reference coordinate $X$ from current position $x$.',
          math: 'u(X) = 1.05 X - X = 0.05 X \\implies u(2) = 0.10\\text{ m}',
        },
      ],
      answer: 'u(X) = 0.05 X, giving a tip displacement of 0.10 m.',
    },
    simulationId: 'cm-kinematics-strain',
    checkYourUnderstanding: {
      prompt: 'If every point in a solid undergoes $\\mathbf{u}(\\mathbf{X}) = (3, -1, 2)\\text{ mm}$, what is the internal strain?',
      options: [
        'Zero, because uniform displacement is pure rigid translation',
        'Constant positive axial strain',
        'Pure volumetric compression',
        'Infinite shear strain',
      ],
      correctIndex: 0,
      explanation: 'Since ∇u = 0 for a spatially uniform shift, relative distances between neighbors do not change.',
    },
    keywords: ['displacement field', 'rigid translation', 'deformation', '29.4'],
  },
  {
    id: 'cm-deformation-gradient',
    chapterId: 'continuum-mechanics',
    order: 5,
    sectionNumber: '29.5',
    title: 'Deformation gradient',
    shortDescription:
      'Linear tangent map F = ∂x/∂X governing fiber stretching, angular shear, and Jacobian volume ratios.',
    conceptIntro:
      'The deformation gradient $\\mathbf{F} = \\nabla_X \\boldsymbol{\\chi} = \\mathbf{I} + \\nabla_X \\mathbf{u}$ is the fundamental kinematic Jacobian matrix of continuum mechanics. Locally, $\\mathbf{F}$ acts linearly on every infinitesimal material fiber $d\\mathbf{X}$, rotating and stretching it into $d\\mathbf{x} = \\mathbf{F}\\,d\\mathbf{X}$.',
    physicalInterpretation:
      'Its determinant $J = \\det\\mathbf{F} = dV/dV_0$ gives the exact local volume ratio: $J = 1$ means volume-preserving (isochoric) deformation, $J < 1$ is compression, and $J > 0$ must hold everywhere for physical matter.',
    mathematicalFormulation: {
      summary:
        'Deformation gradient transforms line, area (Nanson formula), and volume elements cleanly across configurations.',
      equations: [
        {
          label: 'Deformation Gradient & Jacobian',
          latex:
            '\\begin{aligned} F_{iA} &= \\frac{\\partial x_i}{\\partial X_A} = \\delta_{iA} + \\frac{\\partial u_i}{\\partial X_A} \\\\ J &= \\det\\mathbf{F} = \\frac{dV}{dV_0} > 0 \\end{aligned}',
          context: 'F maps infinitesimal reference fibers dX linearly into spatial fibers dx = F dX.',
        },
      ],
    },
    visualExplanation: {
      description:
        'A unit reference square maps via matrix F into a sheared, stretched parallelogram of area J.',
      diagram: {
        kind: 'cm-deformation-gradient',
        caption: 'Deformation gradient F transforms reference vectors and scales volume by J = det(F).',
      },
    },
    workedExample: {
      title: 'Jacobian of Biaxial Stretch with Simple Shear',
      problem:
        'A sheet undergoes $x_1 = 1.2 X_1 + 0.5 X_2$ and $x_2 = 0.9 X_2$. Compute $\\mathbf{F}$ and the area ratio $J$.',
      given: ['x_1 = 1.2 X_1 + 0.5 X_2', 'x_2 = 0.9 X_2'],
      steps: [
        {
          explanation: 'Differentiate spatial coordinates with respect to reference coordinates and take the determinant.',
          math: '\\mathbf{F} = \\begin{pmatrix} 1.2 & 0.5 \\\\ 0 & 0.9 \\end{pmatrix}, \\quad J = (1.2)(0.9) - 0 = 1.08',
        },
      ],
      answer: 'The sheet expands in area by 8% (J = 1.08).',
    },
    simulationId: 'cm-kinematics-strain',
    checkYourUnderstanding: {
      prompt: 'What does $J = \\det\\mathbf{F} = 1$ signify for a continuous deformation?',
      options: [
        'Volume is locally preserved (isochoric deformation)',
        'The body underwent zero rotation',
        'Every fiber kept its original length',
        'All stresses equal zero',
      ],
      correctIndex: 0,
      explanation: 'Pure shear or incompressible fluid flow can distort lengths and angles dramatically while maintaining dV/dV₀ = J = 1.',
    },
    keywords: ['deformation gradient', 'Jacobian', 'isochoric', '29.5'],
  },
  {
    id: 'cm-strain-tensors',
    chapterId: 'continuum-mechanics',
    order: 6,
    sectionNumber: '29.6',
    title: 'Strain tensors',
    shortDescription:
      'Measuring true squared-length changes with Green–Lagrange E and small-gradient infinitesimal Cauchy strain ε.',
    conceptIntro:
      'Because a rigid rotation has $\\mathbf{F} = \\mathbf{R} \\neq \\mathbf{I}$ yet stretches nothing, we cannot use $\\mathbf{F} - \\mathbf{I}$ directly as strain. Instead, comparing squared fiber lengths $|d\\mathbf{x}|^2 - |d\\mathbf{X}|^2 = d\\mathbf{X}^T(\\mathbf{F}^T\\mathbf{F} - \\mathbf{I})d\\mathbf{X}$ cancels rigid rotations automatically.',
    physicalInterpretation:
      'For large deformations (such as rubber balloons), we use the exact Green–Lagrange strain $\\mathbf{E}$. When displacement gradients $|\\nabla\\mathbf{u}| \\ll 1$ (such as steel bridges), dropping quadratic terms reduces $\\mathbf{E}$ cleanly to the symmetric linear Cauchy strain $\\boldsymbol{\\varepsilon}$.',
    mathematicalFormulation: {
      summary:
        'Right Cauchy–Green tensor C = FᵀF feeds the exact finite strain E and its linearized small-strain limit ε.',
      equations: [
        {
          label: 'Finite Green–Lagrange vs. Linear Strain',
          latex:
            '\\begin{aligned} \\mathbf{E} &= \\tfrac{1}{2}(\\mathbf{F}^T\\mathbf{F} - \\mathbf{I}) \\\\ \\boldsymbol{\\varepsilon} &= \\tfrac{1}{2}(\\nabla\\mathbf{u} + \\nabla\\mathbf{u}^T) \\end{aligned}',
          context: 'Both E and ε vanish identically under arbitrary rigid rotations.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Diagonal strain components measure normal extension while off-diagonal entries capture half the angle change.',
      diagram: {
        kind: 'cm-strain-tensors',
        caption: 'Normal strain elongates edges; shear strain distorts right angles symmetrically.',
      },
    },
    workedExample: {
      title: 'Finite vs. Linear Strain in Simple Shear',
      problem:
        'For simple shear $x_1 = X_1 + \\gamma X_2$, $x_2 = X_2$, compare $E_{22}$ and $\\varepsilon_{22}$.',
      given: ['\\mathbf{F} = \\begin{pmatrix} 1 & \\gamma \\\\ 0 & 1 \\end{pmatrix}'],
      steps: [
        {
          explanation: 'Compute $\\mathbf{F}^T\\mathbf{F}$ and compare the $(2,2)$ entry against linear $\\varepsilon_{22}$.',
          math: 'E_{22} = \\tfrac{1}{2}((\\gamma^2 + 1) - 1) = \\tfrac{1}{2}\\gamma^2, \\quad \\varepsilon_{22} = 0',
        },
      ],
      answer: 'E₂₂ = γ²/2 captures finite vertical diagonal stretching missed by linear strain ε₂₂ = 0.',
    },
    simulationId: 'cm-kinematics-strain',
    checkYourUnderstanding: {
      prompt: 'Why is rigid-body rotation guaranteed to produce zero Green–Lagrange strain $\\mathbf{E}$?',
      options: [
        'For a rotation R, RᵀR = I so E = ½(RᵀR − I) = 0 exactly',
        'Because rotations always have det(F) = 0',
        'Because displacement u vanishes during rotation',
        'Only infinitesimal rotations give E = 0',
      ],
      correctIndex: 0,
      explanation: 'Orthogonality RᵀR = I eliminates pure rotations completely from finite strain E.',
    },
    keywords: ['strain tensor', 'Green-Lagrange', 'Cauchy strain', '29.6'],
  },
  {
    id: 'cm-stress-tensors',
    chapterId: 'continuum-mechanics',
    order: 7,
    sectionNumber: '29.7',
    title: 'Stress tensors',
    shortDescription:
      'Cataloging normal pressures and tangential shear forces across orthogonal faces inside a loaded medium.',
    conceptIntro:
      'Imagine slicing a continuum with an imaginary plane and asking what contact forces one side exerts on the other. The Cauchy stress tensor $\\boldsymbol{\\sigma}$ packages all internal surface force components per unit current area into a $3\\times 3$ symmetric matrix.',
    physicalInterpretation:
      'By convention, $\\sigma_{ij}$ is the $j$-direction force per unit area acting on a face whose outward normal points along coordinate axis $i$. Diagonal entries ($\\sigma_{xx}, \\sigma_{yy}, \\sigma_{zz}$) are normal tension/compression; off-diagonal entries ($\\tau_{xy}$) are shear.',
    mathematicalFormulation: {
      summary:
        'In 2D or 3D equilibrium, stress components rotate smoothly into principal axes where shear vanishes.',
      equations: [
        {
          label: 'Cauchy Stress Matrix & Principal Invariants',
          latex:
            '\\begin{aligned} \\boldsymbol{\\sigma} &= \\begin{pmatrix} \\sigma_{xx} & \\tau_{xy} & \\tau_{xz} \\\\ \\tau_{yx} & \\sigma_{yy} & \\tau_{yz} \\\\ \\tau_{zx} & \\tau_{zy} & \\sigma_{zz} \\end{pmatrix} \\\\ \\sigma_{1,2} &= \\frac{\\sigma_x + \\sigma_y}{2} \\pm \\sqrt{\\left(\\frac{\\sigma_x - \\sigma_y}{2}\\right)^2 + \\tau_{xy}^2} \\end{aligned}',
          context: 'Principal stresses σ₁, σ₂ lie on mutually perpendicular planes with zero shear.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Normal stresses act perpendicular to element faces while paired shear stresses preserve rotational balance.',
      diagram: {
        kind: 'cm-stress-tensors',
        caption: 'Normal components pull/push faces; paired shear arrows act tangentially.',
      },
    },
    workedExample: {
      title: 'Principal Stresses from Biaxial Tension + Shear',
      problem:
        'Given $\\sigma_{xx} = 80\\text{ MPa}$, $\\sigma_{yy} = 20\\text{ MPa}$, and $\\tau_{xy} = 40\\text{ MPa}$, find the maximum principal stress $\\sigma_1$.',
      given: ['\\sigma_x = 80\\text{ MPa}', '\\sigma_y = 20\\text{ MPa}', '\\tau_{xy} = 40\\text{ MPa}'],
      steps: [
        {
          explanation: 'Compute center and Mohr circle radius.',
          math: '\\sigma_c = \\frac{80+20}{2} = 50,\\quad R = \\sqrt{30^2 + 40^2} = 50',
        },
        {
          explanation: 'Add the radius to the center stress.',
          math: '\\sigma_1 = 50 + 50 = 100\\text{ MPa}',
        },
      ],
      answer: 'σ₁ = 100 MPa (and σ₂ = 0 MPa).',
    },
    simulationId: 'cm-cauchy-stress-elastic',
    checkYourUnderstanding: {
      prompt: 'On a principal plane of stress, what is the value of the shear traction?',
      options: ['Zero', 'Equal to σ₁', 'Half the hydrostatic pressure', 'Infinite'],
      correctIndex: 0,
      explanation: 'Principal directions are eigenvectors of the symmetric stress matrix, so traction aligns strictly parallel to the face normal.',
    },
    keywords: ['Cauchy stress tensor', 'principal stress', 'Mohr circle', '29.7'],
  },
  {
    id: 'cm-cauchy-stress-theorem',
    chapterId: 'continuum-mechanics',
    order: 8,
    sectionNumber: '29.8',
    title: 'Cauchy stress theorem',
    shortDescription:
      'Proving that traction on any oriented internal cut plane depends linearly on the normal vector: t(n̂) = σ · n̂.',
    conceptIntro:
      'At any point inside a body, infinitely many cut planes with unit normals $\\hat{\\mathbf{n}}$ pass through that point. Cauchy’s fundamental stress theorem proves that knowing the traction vectors on just three orthogonal faces uniquely fixes the traction vector $\\mathbf{t}(\\hat{\\mathbf{n}})$ on every other plane.',
    physicalInterpretation:
      'As an infinitesimal tetrahedron bounded by the three coordinate planes and an oblique face with normal $\\hat{\\mathbf{n}}$ shrinks to zero size ($h\\to 0$), volume forces ($\propto h^3$) vanish faster than surface tractions ($\propto h^2$), forcing exact linear balance.',
    mathematicalFormulation: {
      summary:
        'Force equilibrium on Cauchy’s tetrahedron yields linear dependence of traction on unit normal $\\hat{\\mathbf{n}}$.',
      equations: [
        {
          label: 'Cauchy Traction Law & Decomposition',
          latex:
            '\\begin{aligned} \\mathbf{t}(\\hat{\\mathbf{n}}) &= \\boldsymbol{\\sigma}\\cdot\\hat{\\mathbf{n}} \\\\ \\sigma_n &= \\hat{\\mathbf{n}}\\cdot\\mathbf{t},\\quad \\tau_n = |\\mathbf{t} - \\sigma_n\\hat{\\mathbf{n}}| \\end{aligned}',
          context: 'Normal stress σ_n and in-plane shear τ_n project cleanly from t(n̂).',
        },
      ],
    },
    visualExplanation: {
      description:
        'Force balance on an infinitesimal wedge relates oblique traction t to coordinate stresses.',
      diagram: {
        kind: 'cm-cauchy-stress-theorem',
        caption: 'Cauchy tetrahedron equilibrium proves traction t(n̂) = σ·n̂ varies linearly with normal n̂.',
      },
    },
    workedExample: {
      title: 'Traction Vector on an Oblique 45° Cut',
      problem:
        'At a point, $\\sigma_{xx} = 100\\text{ MPa}$, $\\sigma_{yy} = 0$, $\\tau_{xy} = 0$. Find the traction $\\mathbf{t}$ and normal stress $\\sigma_n$ on a plane with $\\hat{\\mathbf{n}} = (1/\\sqrt{2}, 1/\\sqrt{2})$.',
      given: ['\\boldsymbol{\\sigma} = \\text{diag}(100, 0)\\text{ MPa}', '\\hat{\\mathbf{n}} = (1/\\sqrt{2}, 1/\\sqrt{2})'],
      steps: [
        {
          explanation: 'Multiply the stress matrix by $\\hat{\\mathbf{n}}$ and project back onto $\\hat{\\mathbf{n}}$.',
          math: '\\mathbf{t} = (50\\sqrt{2}, 0)\\text{ MPa}, \\quad \\sigma_n = \\hat{\\mathbf{n}}\\cdot\\mathbf{t} = 50\\text{ MPa}',
        },
      ],
      answer: 'Normal stress σ_n = 50 MPa and shear stress τ_n = 50 MPa on the 45° plane.',
    },
    simulationId: 'cm-cauchy-stress-elastic',
    checkYourUnderstanding: {
      prompt: 'According to Cauchy’s lemma (Newton’s Third Law across an internal cut), how does $\\mathbf{t}(-\\hat{\\mathbf{n}})$ relate to $\\mathbf{t}(\\hat{\\mathbf{n}})$?',
      options: [
        't(−n̂) = −t(n̂)',
        't(−n̂) = t(n̂)',
        't(−n̂) = 0',
        't(−n̂) is orthogonal to t(n̂)',
      ],
      correctIndex: 0,
      explanation: 'Opposite sides of an internal surface exert equal and opposite tractions on each other.',
    },
    keywords: ['Cauchy theorem', 'traction vector', 'tetrahedron', '29.8'],
  },
  {
    id: 'cm-mass-conservation',
    chapterId: 'continuum-mechanics',
    order: 9,
    sectionNumber: '29.9',
    title: 'Conservation of mass',
    shortDescription:
      'Balancing fixed total mass of a moving material region via the Reynolds transport theorem and ρJ = ρ₀.',
    conceptIntro:
      'In nonrelativistic continuum mechanics, mass is neither created nor destroyed within any closed material region $\\Omega_t$ that moves with the body. Even if volume expands or compresses, the product of density and differential volume stays invariant along every particle trajectory.',
    physicalInterpretation:
      'If a sponge or gas parcel compresses to half its original volume ($J = 0.5$), its mass density must double ($\\rho = 2\\rho_0$) to conserve the total amount of matter inside.',
    mathematicalFormulation: {
      summary:
        'Global integral mass conservation specializes cleanly in material coordinates to the local algebraic law $\\rho J = \\rho_0$.',
      equations: [
        {
          label: 'Material Mass Balance',
          latex:
            '\\begin{aligned} \\frac{d}{dt}\\int_{\\Omega_t} \\rho\\,dV &= 0 \\\\ \\rho(\\mathbf{X}, t)\\,J(\\mathbf{X}, t) &= \\rho_0(\\mathbf{X}) \\end{aligned}',
          context: 'Jacobian J = dV/dV₀ links current and reference densities exactly.',
        },
      ],
    },
    visualExplanation: {
      description:
        'A fixed mass dm stays invariant while volume V shrinks and density ρ rises proportionally.',
      diagram: {
        kind: 'cm-mass-conservation',
        caption: 'Compressing a material parcel (J < 1) increases density ρ = ρ₀/J while total mass dm stays constant.',
      },
    },
    workedExample: {
      title: 'Density After Compression',
      problem:
        'A foam block of initial density $\\rho_0 = 2000\\text{ kg/m}^3$ undergoes deformation with $J = 0.80$. Find its deformed density $\\rho$.',
      given: ['\\rho_0 = 2000\\text{ kg/m}^3', 'J = 0.80'],
      steps: [
        {
          explanation: 'Divide reference density by the volume ratio $J$.',
          math: '\\rho = \\frac{\\rho_0}{J} = \\frac{2000}{0.80} = 2500\\text{ kg/m}^3',
        },
      ],
      answer: 'ρ = 2500 kg/m³.',
    },
    simulationId: 'cm-kinematics-strain',
    checkYourUnderstanding: {
      prompt: 'If a material parcel expands isotropically to twice its volume ($J = 2$), what happens to its density?',
      options: [
        'It halves (ρ = ρ₀ / 2)',
        'It doubles (ρ = 2ρ₀)',
        'It increases by a factor of 8',
        'It remains unchanged',
      ],
      correctIndex: 0,
      explanation: 'Since ρJ = ρ₀, doubling the volume halves the density.',
    },
    keywords: ['mass conservation', 'Jacobian', 'Reynolds transport', '29.9'],
  },
  {
    id: 'cm-continuity-equation',
    chapterId: 'continuum-mechanics',
    order: 10,
    sectionNumber: '29.10',
    title: 'Continuity equation',
    shortDescription:
      'Eulerian differential conservation law ∂ρ/∂t + ∇·(ρv) = 0 and its incompressible divergence-free reduction.',
    conceptIntro:
      'Viewing mass conservation from a fixed Eulerian control volume $V$, the rate at which mass builds up inside $V$ equals the net inward mass flux across boundary $\\partial V$. Applying the divergence theorem yields the local continuity PDE.',
    physicalInterpretation:
      'For liquids and low-Mach airflows where fluid parcels maintain constant density ($D\\rho/Dt = 0$), the continuity equation simplifies immediately to $\\nabla\\cdot\\mathbf{v} = 0$, guaranteeing that narrower pipes accelerate flow ($A_1 v_1 = A_2 v_2$).',
    mathematicalFormulation: {
      summary:
        'Eulerian continuity pairs density evolution with velocity divergence.',
      equations: [
        {
          label: 'Eulerian & Incompressible Continuity',
          latex:
            '\\begin{aligned} \\frac{\\partial \\rho}{\\partial t} + \\nabla\\cdot(\\rho\\mathbf{v}) &= 0 \\\\ \\frac{D\\rho}{Dt} + \\rho(\\nabla\\cdot\\mathbf{v}) &= 0 \\end{aligned}',
          context: 'When Dρ/Dt = 0 (incompressible flow), the velocity field is solenoidal: ∇·v = 0.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Difference between inward and outward mass flux across a fixed Eulerian box alters local density.',
      diagram: {
        kind: 'cm-continuity-equation',
        caption: 'Net inflow − outflow across fixed control volume surfaces drives local rate ∂ρ/∂t.',
      },
    },
    workedExample: {
      title: '2D Incompressible Flow Check',
      problem:
        'Given $v_x = a x$, determine $v_y(y)$ (with $v_y(0)=0$) so that a planar 2D flow is strictly incompressible.',
      given: ['v_x = ax', '\\nabla\\cdot\\mathbf{v} = 0'],
      steps: [
        {
          explanation: 'Set $\\partial v_x/\\partial x + \\partial v_y/\\partial y = 0$ and integrate in $y$.',
          math: 'a + \\frac{\\partial v_y}{\\partial y} = 0 \\implies v_y(y) = -ay',
        },
      ],
      answer: 'v_y = −ay yields stagnation flow satisfying ∇·v = 0 everywhere.',
    },
    simulationId: 'cm-euler-bernoulli-vortex',
    checkYourUnderstanding: {
      prompt: 'For steady compressible flow in a nozzle, which quantity must vanish everywhere?',
      options: [
        '∇·(ρv) = 0',
        '∇·v = 0 always',
        'ρ = constant everywhere',
        'v = 0 at the throat',
      ],
      correctIndex: 0,
      explanation: 'With ∂ρ/∂t = 0 in steady flow, continuity leaves ∇·(ρv) = 0 (constant mass flux ρAv, even as ρ varies).',
    },
    keywords: ['continuity equation', 'incompressible flow', 'divergence-free', '29.10'],
  },
  {
    id: 'cm-linear-momentum',
    chapterId: 'continuum-mechanics',
    order: 11,
    sectionNumber: '29.11',
    title: 'Conservation of linear momentum',
    shortDescription:
      'Deriving Cauchy’s universal equation of motion ρ Dv/Dt = ∇·σ + ρb for all solids and fluids.',
    conceptIntro:
      'Applying Newton’s Second Law to an arbitrary moving material volume equates the time rate of linear momentum to the sum of volumetric body forces $\\rho\\mathbf{b}$ (such as gravity) plus contact tractions $\\mathbf{t} = \\boldsymbol{\\sigma}\\cdot\\hat{\\mathbf{n}}$ integrated over its boundary.',
    physicalInterpretation:
      'Transforming the boundary traction integral via the divergence theorem turns global momentum conservation into Cauchy’s local PDE. It holds universally for every classical material—rubber, steel, air, water, or magma.',
    mathematicalFormulation: {
      summary:
        'Stress divergence acts as the net internal contact force density accelerating material parcels.',
      equations: [
        {
          label: 'Cauchy’s First Law of Motion',
          latex:
            '\\begin{aligned} \\rho\\frac{D\\mathbf{v}}{Dt} &= \\nabla\\cdot\\boldsymbol{\\sigma} + \\rho\\mathbf{b} \\\\ \\rho\\left(\\frac{\\partial v_i}{\\partial t} + v_j\\frac{\\partial v_i}{\\partial x_j}\\right) &= \\frac{\\partial \\sigma_{ji}}{\\partial x_j} + \\rho b_i \\end{aligned}',
          context: 'Universal momentum balance prior to choosing any specific constitutive model.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Boundary surface tractions and interior body forces combine to produce material acceleration ρ Dv/Dt.',
      diagram: {
        kind: 'cm-linear-momentum',
        caption: 'Surface tractions t = σ·n̂ and body force ρb drive the parcel acceleration ρ Dv/Dt.',
      },
    },
    workedExample: {
      title: 'Hydrostatic Equilibrium from Cauchy’s Equation',
      problem:
        'A static fluid ($\\mathbf{v}=\\mathbf{0}$) has isotropic stress $\\boldsymbol{\\sigma} = -p(z)\\mathbf{I}$ under gravity $\\mathbf{b} = -g\\hat{\\mathbf{k}}$. Find $dp/dz$.',
      given: ['\\mathbf{v}=0', '\\nabla\\cdot(-p\\mathbf{I}) = -\\nabla p'],
      steps: [
        {
          explanation: 'Set Cauchy’s left-hand side to zero and isolate the $z$-component.',
          math: '0 = -\\frac{dp}{dz} - \\rho g \\implies \\frac{dp}{dz} = -\\rho g',
        },
      ],
      answer: 'Pressure increases linearly with depth: dp/dz = −ρg.',
    },
    simulationId: 'cm-navier-stokes-waves',
    checkYourUnderstanding: {
      prompt: 'If stress $\\boldsymbol{\\sigma}$ is spatially uniform throughout an accelerating body, what net surface force per unit volume acts internally?',
      options: [
        'Zero (∇·σ = 0)',
        'Equal to the trace of σ',
        'Proportional to area',
        'Unbounded',
      ],
      correctIndex: 0,
      explanation: 'Opposite faces cancel when stress does not vary spatially, leaving zero net gradient force ∇·σ.',
    },
    keywords: ['Cauchy equation', 'linear momentum', 'body force', '29.11'],
  },
  {
    id: 'cm-angular-momentum',
    chapterId: 'continuum-mechanics',
    order: 12,
    sectionNumber: '29.12',
    title: 'Conservation of angular momentum',
    shortDescription:
      'Proving symmetry of the Cauchy stress tensor (σ = σᵀ) from moment-of-momentum balance.',
    conceptIntro:
      'Just as linear momentum balance yields Cauchy’s PDE, requiring the net torque of surface tractions and body forces to equal the rate of change of orbital angular momentum $\\mathbf{r}\\times\\rho\\mathbf{v}$ imposes a fundamental symmetry constraint on internal stress.',
    physicalInterpretation:
      'Because rotational inertia of an infinitesimal cube shrinks faster ($\\propto L^5$) than shear couple torques ($\\propto L^3$), any asymmetry $\\tau_{xy} \\neq \\tau_{yx}$ would spin an infinitesimal fluid element at infinite angular acceleration unless matched by opposing shear.',
    mathematicalFormulation: {
      summary:
        'Without intrinsic body couples or micropolar spin, conservation of angular momentum enforces symmetry of Cauchy stress.',
      equations: [
        {
          label: 'Cauchy’s Second Law (Symmetry)',
          latex:
            '\\begin{aligned} \\boldsymbol{\\sigma} &= \\boldsymbol{\\sigma}^T \\\\ \\sigma_{ij} &= \\sigma_{ji} \\end{aligned}',
          context: 'Reduces independent stress components in 3D from 9 down to 6.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Paired clockwise and counterclockwise shear stresses cancel internal torque on an infinitesimal block.',
      diagram: {
        kind: 'cm-angular-momentum',
        caption: 'Balanced tangential shear couples τ_xy = τ_yx guarantee finite angular acceleration as size Δx → 0.',
      },
    },
    workedExample: {
      title: 'Using Stress Symmetry to Complete a Stress Tensor',
      problem:
        'A 2D stress matrix has $\\sigma_{xx} = 40\\text{ MPa}$, $\\sigma_{yy} = 10\\text{ MPa}$, and $\\tau_{xy} = -15\\text{ MPa}$. What must $\\tau_{yx}$ be?',
      given: ['\\tau_{xy} = -15\\text{ MPa}'],
      steps: [
        {
          explanation: 'Apply Cauchy’s Second Law $\\sigma_{ij} = \\sigma_{ji}$.',
          math: '\\tau_{yx} = \\tau_{xy} = -15\\text{ MPa}',
        },
      ],
      answer: 'τ_yx = −15 MPa ensures zero unbalanced spin torque.',
    },
    simulationId: 'cm-cauchy-stress-elastic',
    checkYourUnderstanding: {
      prompt: 'How many independent scalar stress components does the symmetric 3×3 Cauchy stress tensor have?',
      options: ['6', '9', '3', '12'],
      correctIndex: 0,
      explanation: 'Three normal diagonal components plus three independent off-diagonal pairs make 6 components.',
    },
    keywords: ['angular momentum', 'Cauchy second law', 'symmetric stress', '29.12'],
  },
  {
    id: 'cm-energy-conservation',
    chapterId: 'continuum-mechanics',
    order: 13,
    sectionNumber: '29.13',
    title: 'Conservation of energy',
    shortDescription:
      'Separating mechanical kinetic energy balance from internal thermal/elastic energy evolution ρ De/Dt = σ:∇v − ∇·q.',
    conceptIntro:
      'Applying the First Law of Thermodynamics to a moving material region balances the total change in kinetic plus specific internal energy $e$ against mechanical power of body/surface forces and heat transfer $\\mathbf{q}$ across boundaries.',
    physicalInterpretation:
      'Subtracting the mechanical kinetic-energy theorem ($\\mathbf{v}\\cdot$Cauchy’s equation) leaves the clean thermal-mechanical internal energy equation: stress power $\\boldsymbol{\\sigma}:\\nabla\\mathbf{v}$ either stores reversible elastic strain energy or heats a viscous fluid irreversibly.',
    mathematicalFormulation: {
      summary:
        'Double contraction of stress with velocity gradient measures rate of internal work per unit volume.',
      equations: [
        {
          label: 'Local Internal Energy Balance',
          latex:
            '\\begin{aligned} \\rho\\frac{De}{Dt} &= \\boldsymbol{\\sigma}:\\mathbf{D} - \\nabla\\cdot\\mathbf{q} + \\rho r \\\\ \\boldsymbol{\\sigma}:\\mathbf{D} &= \\sum_{i,j} \\sigma_{ij} D_{ij} \\end{aligned}',
          context: 'D = ½(∇v + ∇vᵀ) is the symmetric rate-of-deformation tensor.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Mechanical stress power σ:D and conductive heat flux −∇·q feed specific internal energy e.',
      diagram: {
        kind: 'cm-energy-conservation',
        caption: 'Stress power σ:D converts deformation work into elastic potential or viscous dissipation.',
      },
    },
    workedExample: {
      title: 'Viscous Dissipation Heating Rate',
      problem:
        'A Newtonian oil of viscosity $\\mu = 0.20\\text{ Pa}\\cdot\\text{s}$ experiences steady simple shear $\\dot{\\gamma} = \\partial v_x/\\partial y = 50\\text{ s}^{-1}$. Compute viscous heating power $\\Phi = \\tau_{xy}\\dot{\\gamma}$ per unit volume.',
      given: ['\\mu = 0.20\\text{ Pa}\\cdot\\text{s}', '\\dot{\\gamma} = 50\\text{ s}^{-1}'],
      steps: [
        {
          explanation: 'Find shear stress $\\tau_{xy} = \\mu\\dot{\\gamma} = 10\\text{ Pa}$ and multiply by shear rate.',
          math: '\\Phi = \\tau_{xy}\\dot{\\gamma} = \\mu\\dot{\\gamma}^2 = 0.20(50^2) = 500\\text{ W/m}^3',
        },
      ],
      answer: 'Viscous stresses dissipate 500 W/m³ into heat.',
    },
    simulationId: 'cm-navier-stokes-waves',
    checkYourUnderstanding: {
      prompt: 'In an incompressible viscous fluid with symmetric stress $\\boldsymbol{\\sigma} = -p\\mathbf{I} + 2\\mu\\mathbf{D}$, why does pressure $p$ perform zero net internal work?',
      options: [
        'Because −pI : D = −p(∇·v) = 0 when ∇·v = 0',
        'Because pressure is always zero',
        'Because viscosity cancels pressure',
        'Because D is antisymmetric',
      ],
      correctIndex: 0,
      explanation: 'Isotropic pressure only does work during volume change (∇·v ≠ 0).',
    },
    keywords: ['conservation of energy', 'stress power', 'dissipation', '29.13'],
  },
  {
    id: 'cm-constitutive-relations',
    chapterId: 'continuum-mechanics',
    order: 14,
    sectionNumber: '29.14',
    title: 'Constitutive relations',
    shortDescription:
      'Closing the underdetermined conservation PDEs with material laws linking stress to strain or strain rate.',
    conceptIntro:
      'Conservation of mass, linear momentum, angular momentum, and energy hold for every material, leaving more unknown stress and heat-flux fields than equations. Constitutive relations close the system by defining how a specific material responds mechanically to deformation or flow.',
    physicalInterpretation:
      'Hookean steel ties stress linearly to strain ($\\sigma \\propto \\varepsilon$), Newtonian water ties viscous stress linearly to strain rate ($\\tau \\propto \\dot{\\gamma}$), and non-Newtonian polymer melts or toothpaste exhibit shear thinning or yield thresholds.',
    mathematicalFormulation: {
      summary:
        'Frame indifference (objectivity) requires constitutive rules to depend only on intrinsic deformation metrics, never observer spin.',
      equations: [
        {
          label: 'Prototype Constitutive Closures',
          latex:
            '\\begin{aligned} \\text{Solid: } & \\boldsymbol{\\sigma} = \\mathbb{C}:\\boldsymbol{\\varepsilon} \\\\ \\text{Newtonian: } & \\boldsymbol{\\sigma} = -p\\mathbf{I} + 2\\mu\\mathbf{D} + \\lambda_v(\\nabla\\cdot\\mathbf{v})\\mathbf{I} \\end{aligned}',
          context: 'Elastic solids store strain history; viscous fluids depend on instantaneous strain rate D.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Stress curves distinguish linear elastic solids, power-law fluids, and yield-stress Bingham plastics.',
      diagram: {
        kind: 'cm-constitutive-relations',
        caption: 'Different materials map deformation ε (or rate γ̇) to stress σ through distinct constitutive laws.',
      },
    },
    workedExample: {
      title: 'Counting Unknowns vs. Governing Equations',
      problem:
        'In 3D isothermal elasticity, how many scalar unknowns exist before constitutive laws are specified ($\rho, v_i, \\sigma_{ij}$ with $\\sigma = \\sigma^T$)?',
      given: ['1\\text{ density}', '3\\text{ velocities}', '6\\text{ stresses}'],
      steps: [
        {
          explanation: 'Sum scalar fields: $1 + 3 + 6 = 10$ unknowns versus $1 + 3 = 4$ conservation PDEs (continuity + 3 momentum).',
          math: '10 - 4 = 6\\text{ missing constitutive equations}',
        },
      ],
      answer: '6 independent constitutive stress–strain equations close the 10-unknown system.',
    },
    simulationId: 'cm-cauchy-stress-elastic',
    checkYourUnderstanding: {
      prompt: 'Which principle forbids a constitutive law from depending explicitly on a constant rigid-body rotation angle?',
      options: [
        'Material frame indifference (objectivity)',
        'Kelvin’s circulation theorem',
        'Pascal’s hydrostatic law',
        'No-slip condition',
      ],
      correctIndex: 0,
      explanation: 'Rotating a stressed sample rigidly rotates its stress tensor with it without creating extra internal stress.',
    },
    keywords: ['constitutive relations', 'closure', 'frame indifference', '29.14'],
  },
  {
    id: 'cm-elastic-continua',
    chapterId: 'continuum-mechanics',
    order: 15,
    sectionNumber: '29.15',
    title: 'Elastic continua',
    shortDescription:
      'Describing isotropic linear elastic solids using Lamé constants (λ, μ), Young’s modulus E, Poisson’s ratio ν, and Navier-Cauchy PDEs.',
    conceptIntro:
      'For an isotropic Hookean solid whose elastic properties match in every direction, the general 21-constant 3D stiffness tensor collapses to just two independent scalars: commonly Young’s modulus $E$ and Poisson’s ratio $\\nu$, or Lamé’s constants $\\lambda$ and $\\mu$.',
    physicalInterpretation:
      'Shear modulus $\\mu = G$ resists shape distortion at constant volume, while bulk modulus $K = \\lambda + \\frac{2}{3}\\mu$ resists volumetric squeezing. Positive stability requires $\\mu > 0$ and $K > 0$, bounding isotropic Poisson ratio to $-1 < \\nu < 0.5$.',
    mathematicalFormulation: {
      summary:
        'Generalized Hooke’s law converts between engineering moduli (E, ν) and Lamé parameters (λ, μ).',
      equations: [
        {
          label: 'Isotropic Hooke’s Law & Moduli',
          latex:
            '\\begin{aligned} \\boldsymbol{\\sigma} &= \\lambda(\\text{tr}\\,\\boldsymbol{\\varepsilon})\\mathbf{I} + 2\\mu\\boldsymbol{\\varepsilon} \\\\ \\mu &= \\frac{E}{2(1+\\nu)},\\quad \\lambda = \\frac{E\\nu}{(1+\\nu)(1-2\\nu)} \\end{aligned}',
          context: 'Substituting σ into Cauchy’s equation yields Navier’s elastodynamic displacement PDE.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Any elastic strain splits cleanly into isotropic volume dilation K and pure shape-changing shear μ.',
      diagram: {
        kind: 'cm-elastic-continua',
        caption: 'Volumetric bulk modulus K governs dilation; shear modulus μ resists angular distortion.',
      },
    },
    workedExample: {
      title: 'Computing Shear Modulus G from E and ν',
      problem:
        'An alloy has $E = 150\\text{ GPa}$ and $\\nu = 0.25$. Calculate its shear modulus $\\mu = G$ and Lamé constant $\\lambda$.',
      given: ['E = 150\\text{ GPa}', '\\nu = 0.25'],
      steps: [
        {
          explanation: 'Evaluate $\\mu = E/[2(1+\\nu)]$ and $\\lambda = E\\nu/[(1+\\nu)(1-2\\nu)]$.',
          math: '\\mu = \\frac{150}{2(1.25)} = 60\\text{ GPa},\\quad \\lambda = \\frac{150(0.25)}{(1.25)(0.5)} = 60\\text{ GPa}',
        },
      ],
      answer: 'Both μ = G = 60 GPa and λ = 60 GPa (a Poisson solid where λ = μ).',
    },
    simulationId: 'cm-cauchy-stress-elastic',
    checkYourUnderstanding: {
      prompt: 'What happens to bulk modulus $K = E / [3(1 - 2\\nu)]$ as $\\nu \\to 0.5$?',
      options: [
        'K diverges to infinity (incompressible solid)',
        'K drops to zero',
        'Shear modulus μ diverges',
        'Elasticity turns negative',
      ],
      correctIndex: 0,
      explanation: 'At ν = 0.5 (ideal rubber limit), volume change vanishes under hydrostatic compression.',
    },
    keywords: ['elasticity', 'Lame parameters', 'Hooke law', '29.15'],
  },
  {
    id: 'cm-fluid-mechanics',
    chapterId: 'continuum-mechanics',
    order: 16,
    sectionNumber: '29.16',
    title: 'Fluid mechanics',
    shortDescription:
      'Distinguishing fluids from solids by continuous yielding under static shear and classifying Newtonian viscosity.',
    conceptIntro:
      'A fluid cannot remain in static equilibrium under any nonzero tangential shear stress—however small the shear, a fluid continuously flows until shear vanishes or reaches dynamic balance. Stress in a fluid splits into thermodynamic pressure $p$ plus a rate-dependent viscous tensor $\\boldsymbol{\\tau}$.',
    physicalInterpretation:
      'Dynamic viscosity $\\mu$ measures internal friction between adjacent gliding fluid layers, whereas kinematic viscosity $\\nu = \\mu / \\rho$ sets how rapidly momentum diffuses through the fluid.',
    mathematicalFormulation: {
      summary:
        'Newton’s law of viscosity defines linear shear response between plate speed and velocity gradient.',
      equations: [
        {
          label: 'Newtonian Fluid Stress & Viscosity',
          latex:
            '\\begin{aligned} \\boldsymbol{\\sigma} &= -p\\mathbf{I} + \\boldsymbol{\\tau} \\\\ \\tau_{yx} &= \\mu\\frac{\\partial u}{\\partial y},\\quad \\nu = \\frac{\\mu}{\\rho} \\end{aligned}',
          context: 'Kinematic viscosity ν carries units m²/s, identical to thermal and mass diffusivity.',
        },
      ],
    },
    visualExplanation: {
      description:
        'A moving upper boundary drags fluid smoothly into a linear Couette velocity gradient.',
      diagram: {
        kind: 'cm-fluid-mechanics',
        caption: 'Sustained shear stress drives steady velocity gradient du/dy = τ/μ across fluid layers.',
      },
    },
    workedExample: {
      title: 'Couette Shear Force on a Sliding Plate',
      problem:
        'Oil ($\\mu = 0.25\\text{ Pa}\\cdot\\text{s}$) fills a $2\\text{ mm}$ gap beneath a $0.5\\text{ m}^2$ plate moving at $4\\text{ m/s}$. Find the steady drag force.',
      given: ['\\mu = 0.25', 'h = 0.002\\text{ m}', 'U = 4\\text{ m/s}', 'A = 0.5\\text{ m}^2'],
      steps: [
        {
          explanation: 'Compute uniform shear stress $\\tau = \\mu U / h$ and multiply by plate area.',
          math: '\\tau = 0.25\\frac{4}{0.002} = 500\\text{ Pa} \\implies F = \\tau A = 250\\text{ N}',
        },
      ],
      answer: 'F = 250 N.',
    },
    simulationId: 'cm-navier-stokes-waves',
    checkYourUnderstanding: {
      prompt: 'What fundamentally distinguishes a fluid from an elastic solid at rest?',
      options: [
        'A fluid cannot sustain nonzero static shear stress without flowing continuously',
        'Fluids have zero mass density',
        'Fluids never transmit pressure waves',
        'Solids always obey ∇·v = 0',
      ],
      correctIndex: 0,
      explanation: 'An elastic solid settles into static deformation under shear, whereas a fluid shears endlessly until external shear stops.',
    },
    keywords: ['fluid mechanics', 'viscosity', 'Couette shear', '29.16'],
  },
  {
    id: 'cm-ideal-fluid',
    chapterId: 'continuum-mechanics',
    order: 17,
    sectionNumber: '29.17',
    title: 'Ideal-fluid dynamics',
    shortDescription:
      'Inviscid limit (μ = 0) where internal stress reduces everywhere to pure isotropic pressure σ = −pI.',
    conceptIntro:
      'Away from thin boundary layers and wakes, high-speed flows behave closely as ideal (inviscid) fluids with $\\mu \\approx 0$. Setting viscosity to zero eliminates all tangential shear stresses, leaving purely normal isotropic pressure $\\boldsymbol{\\sigma} = -p\\mathbf{I}$.',
    physicalInterpretation:
      'Because an ideal fluid exerts zero tangential grip on walls, it glides smoothly past boundaries satisfying only the normal impermeability condition ($\\mathbf{v}\\cdot\\hat{\\mathbf{n}} = 0$). However, d’Alembert’s paradox warns that strictly steady potential flow produces zero aerodynamic drag!',
    mathematicalFormulation: {
      summary:
        'Without viscosity, stress divergence collapses directly to the negative pressure gradient.',
      equations: [
        {
          label: 'Isotropic Pressure Tensor',
          latex:
            '\\begin{aligned} \\boldsymbol{\\sigma} &= -p\\mathbf{I} \\\\ \\nabla\\cdot\\boldsymbol{\\sigma} &= -\\nabla p \\end{aligned}',
          context: 'No viscous friction forces act anywhere inside an ideal inviscid fluid.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Inviscid streamlines glide seamlessly past curved obstacles with purely normal pressure loads.',
      diagram: {
        kind: 'cm-ideal-fluid',
        caption: 'Ideal fluids allow tangential free slip and transmit only normal pressure forces.',
      },
    },
    workedExample: {
      title: 'Why Ideal Potential Flow Gives Zero Steady Drag',
      problem:
        'Symmetric potential flow around a circular cylinder yields pressure $p(\\theta) = p_\\infty + \\frac{1}{2}\\rho U^2(1 - 4\\sin^2\\theta)$. Why is total horizontal drag zero?',
      given: ['p(\\pi - \\theta) = p(\\theta)'],
      steps: [
        {
          explanation: 'Integrate $p(\\theta)\\cos\\theta$ from $0$ to $2\\pi$: front and rear pressures mirror symmetrically.',
          math: 'F_D = -\\int_0^{2\\pi} p(\\theta) R\\cos\\theta\\,d\\theta = 0',
        },
      ],
      answer: 'Exact fore–aft pressure symmetry gives zero drag (d’Alembert’s paradox), resolved only by viscosity and boundary layers.',
    },
    simulationId: 'cm-euler-bernoulli-vortex',
    checkYourUnderstanding: {
      prompt: 'Which wall boundary condition applies to an ideal inviscid fluid at a rigid stationary surface?',
      options: [
        'Free tangential slip with zero normal penetration (v · n̂ = 0)',
        'Full three-component no-slip (v = 0)',
        'Zero normal pressure',
        'Infinite shear stress',
      ],
      correctIndex: 0,
      explanation: 'Because inviscid Euler equations are first-order in velocity gradients, only normal flow penetration can be constrained.',
    },
    keywords: ['ideal fluid', 'inviscid flow', 'dAlembert paradox', '29.17'],
  },
  {
    id: 'cm-euler-equations',
    chapterId: 'continuum-mechanics',
    order: 18,
    sectionNumber: '29.18',
    title: 'Euler equations',
    shortDescription:
      'Hyperbolic inviscid momentum PDE ρ(∂v/∂t + v·∇v) = −∇p + ρg governing compressible and incompressible flows.',
    conceptIntro:
      'Substituting the ideal-fluid isotropic stress $\\boldsymbol{\\sigma} = -p\\mathbf{I}$ into Cauchy’s universal momentum balance gives Leonhard Euler’s celebrated 1755 fluid equations. Paired with continuity and an equation of state, they govern shock waves, acoustic waves, aerodynamics, and ocean tides.',
    physicalInterpretation:
      'Euler’s equation states simply that fluid parcels accelerate down pressure gradients ($-\\nabla p$) and along body forces ($\\rho\\mathbf{g}$). Notice the nonlinear convective term $(\\mathbf{v}\\cdot\\nabla)\\mathbf{v}$ drives vortex stretching and shock steepening.',
    mathematicalFormulation: {
      summary:
        'Euler momentum plus mass continuity govern inviscid fluid acceleration.',
      equations: [
        {
          label: 'Euler Inviscid Momentum Equation',
          latex:
            '\\begin{aligned} \\rho\\left(\\frac{\\partial\\mathbf{v}}{\\partial t} + (\\mathbf{v}\\cdot\\nabla)\\mathbf{v}\\right) &= -\\nabla p + \\rho\\mathbf{g} \\\\ \\frac{\\partial\\rho}{\\partial t} + \\nabla\\cdot(\\rho\\mathbf{v}) &= 0 \\end{aligned}',
          context: 'Using vector identity (v·∇)v = ∇(½v²) − v × ω illuminates both Bernoulli head and vorticity.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Higher upstream pressure pushes fluid parcels smoothly forward into lower-pressure regions.',
      diagram: {
        kind: 'cm-euler-equations',
        caption: 'Pressure drop −∇p accelerates inviscid parcels along Euler streamlines.',
      },
    },
    workedExample: {
      title: 'Radial Pressure Gradient in Rigid-Body Fluid Rotation',
      problem:
        'Water rotates steadily with constant angular velocity $\\mathbf{v} = \\Omega r\\,\\hat{\\boldsymbol{\\theta}}$ in a bucket. Find $\\partial p/\\partial r$ from Euler’s equation.',
      given: ['a_r = -\\Omega^2 r', 'b_r = 0'],
      steps: [
        {
          explanation: 'Equate radial pressure force per volume $-\\partial p/\\partial r$ to centripetal mass acceleration $\\rho(-\\Omega^2 r)$.',
          math: '-\\frac{\\partial p}{\\partial r} = -\\rho\\Omega^2 r \\implies \\frac{\\partial p}{\\partial r} = \\rho\\Omega^2 r',
        },
      ],
      answer: 'Radial pressure grows outward as Δp = ½ρΩ²r², pushing the free surface into a paraboloid.',
    },
    simulationId: 'cm-euler-bernoulli-vortex',
    checkYourUnderstanding: {
      prompt: 'Which term in Euler’s equation makes inviscid fluid mechanics nonlinear?',
      options: [
        'The convective advection term (v·∇)v',
        'The local time derivative ∂v/∂t',
        'The gravity force ρg',
        'The isotropic pressure gradient −∇p',
      ],
      correctIndex: 0,
      explanation: 'Velocity multiplies its own spatial derivative in (v·∇)v, coupling modes and steepening waves.',
    },
    keywords: ['Euler equations', 'pressure gradient', 'convective advection', '29.18'],
  },
  {
    id: 'cm-bernoulli-theorem',
    chapterId: 'continuum-mechanics',
    order: 19,
    sectionNumber: '29.19',
    title: "Bernoulli's theorem",
    shortDescription:
      'Integrating Euler’s steady equation along streamlines (or globally in irrotational flow) to conserve total head.',
    conceptIntro:
      'Rewriting $(\\mathbf{v}\\cdot\\nabla)\\mathbf{v} = \\nabla(\\frac{1}{2}v^2) - \\mathbf{v}\\times\\boldsymbol{\\omega}$ in Euler’s equation shows that the cross-product $\\mathbf{v}\\times\\boldsymbol{\\omega}$ is strictly perpendicular to the streamline velocity $\\mathbf{v}$. Dotting with $\\mathbf{v}$ eliminates vorticity completely!',
    physicalInterpretation:
      'In steady, incompressible, inviscid flow with conservative gravity $\\mathbf{g} = -\\nabla(gz)$, total mechanical energy per unit volume—static pressure $p$, dynamic kinetic pressure $\\frac{1}{2}\\rho v^2$, and hydrostatic weight $\\rho gz$—stays strictly constant along every streamline.',
    mathematicalFormulation: {
      summary:
        'Bernoulli constant holds along individual streamlines generally, and everywhere in irrotational potential flow.',
      equations: [
        {
          label: 'Steady Incompressible Bernoulli Equation',
          latex:
            '\\begin{aligned} p + \\tfrac{1}{2}\\rho v^2 + \\rho g z &= H_{\\text{streamline}} \\\\ \\Delta p &= \\tfrac{1}{2}\\rho(v_1^2 - v_2^2) \\quad (z_1 = z_2) \\end{aligned}',
          context: 'Speeding up a fluid in a Venturi throat lowers static pressure inversely with v².',
        },
      ],
    },
    visualExplanation: {
      description:
        'Throat constriction accelerates velocity via continuity and drops static pressure dynamically.',
      diagram: {
        kind: 'cm-bernoulli-theorem',
        caption: 'Venturi constriction trades static pressure p for dynamic kinetic head ½ρv².',
      },
    },
    workedExample: {
      title: 'Venturi Tube Pressure Drop',
      problem:
        'Water ($\\rho = 1000\\text{ kg/m}^3$) enters a horizontal Venturi pipe at $v_1 = 2\\text{ m/s}$ and reaches $v_2 = 4\\text{ m/s}$ at the halved-area throat. Find pressure drop $\\Delta p = p_1 - p_2$.',
      given: ['\\rho = 1000\\text{ kg/m}^3', 'v_1 = 2\\text{ m/s}', 'v_2 = 4\\text{ m/s}'],
      steps: [
        {
          explanation: 'Apply horizontal Bernoulli balance $p_1 - p_2 = \\frac{1}{2}\\rho(v_2^2 - v_1^2)$.',
          math: '\\Delta p = 500(16 - 4) = 6000\\text{ Pa} = 6.0\\text{ kPa}',
        },
      ],
      answer: 'Static pressure drops by Δp = 6.0 kPa at the throat.',
    },
    simulationId: 'cm-euler-bernoulli-vortex',
    checkYourUnderstanding: {
      prompt: 'When does Bernoulli’s constant $p + \\frac{1}{2}\\rho v^2 + \\rho gz$ hold globally across different streamlines, not only along a single streamline?',
      options: [
        'When the steady inviscid incompressible flow is irrotational (ω = ∇ × v = 0)',
        'Only in turbulent pipe wakes',
        'Whenever viscosity is large',
        'Only at zero flow speed',
      ],
      correctIndex: 0,
      explanation: 'When ω = 0, the Lamb vector v × ω vanishes everywhere, making ∇(p/ρ + ½v² + gz) = 0 globally.',
    },
    keywords: ['Bernoulli theorem', 'Venturi', 'dynamic pressure', '29.19'],
  },
  {
    id: 'cm-vorticity-circulation',
    chapterId: 'continuum-mechanics',
    order: 20,
    sectionNumber: '29.20',
    title: 'Vorticity and circulation',
    shortDescription:
      'Measuring local fluid spin via ω = ∇ × v, macroscopic loop circulation Γ, and Kelvin’s conservation theorem.',
    conceptIntro:
      'Vorticity $\\boldsymbol{\\omega} = \\nabla\\times\\mathbf{v}$ equals twice the local angular velocity of an infinitesimal fluid element. Its surface integral equals the macroscopic circulation $\\Gamma = \\oint_C \\mathbf{v}\\cdot d\\mathbf{l}$ around any closed loop enclosing the vortex.',
    physicalInterpretation:
      'In an ideal barotropic fluid with conservative body forces, Kelvin’s circulation theorem guarantees that the circulation $\\Gamma$ around any closed loop moving with the fluid never changes in time ($D\\Gamma/Dt = 0$): smoke rings and tornados keep spinning unless viscosity diffuses them.',
    mathematicalFormulation: {
      summary:
        'Stokes’s theorem links line circulation to vorticity flux; Kelvin’s law conserves circulation along material loops.',
      equations: [
        {
          label: 'Vorticity, Circulation & Kelvin Theorem',
          latex:
            '\\begin{aligned} \\boldsymbol{\\omega} &= \\nabla\\times\\mathbf{v},\\quad \\Gamma = \\oint_C \\mathbf{v}\\cdot d\\mathbf{l} = \\iint_S \\boldsymbol{\\omega}\\cdot d\\mathbf{S} \\\\ \\frac{D\\Gamma}{Dt} &= 0 \\quad (\\text{ideal barotropic}) \\end{aligned}',
          context: 'Vorticity obeys vortex-stretching transport Dω/Dt = (ω·∇)v in 3D inviscid flow.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Uniform vorticity inside a Rankine vortex core supports irrotational circulation outside.',
      diagram: {
        kind: 'cm-vorticity-circulation',
        caption: 'Circulation Γ equals total enclosed vorticity flux and stays conserved in ideal barotropic flow.',
      },
    },
    workedExample: {
      title: 'Core Vorticity of a Rankine Vortex',
      problem:
        'A Rankine vortex of core radius $R = 1.0\\text{ m}$ carries circulation $\\Gamma = 4\\pi\\text{ m}^2/\\text{s}$. Find the uniform vorticity $\\omega_z$ inside the core.',
      given: ['R = 1.0\\text{ m}', '\\Gamma = 4\\pi\\text{ m}^2/\\text{s}'],
      steps: [
        {
          explanation: 'Divide total circulation by core cross-sectional area $\\pi R^2$.',
          math: '\\omega_z = \\frac{\\Gamma}{\\pi R^2} = \\frac{4\\pi}{\\pi(1)^2} = 4.0\\text{ s}^{-1}',
        },
      ],
      answer: 'ω_z = 4.0 s⁻¹ (corresponding to solid-body rotation Ω = ω_z/2 = 2.0 rad/s inside r ≤ R).',
    },
    simulationId: 'cm-euler-bernoulli-vortex',
    checkYourUnderstanding: {
      prompt: 'For an irrotational point-vortex flow $v_\\theta = \\Gamma/(2\\pi r)$ ($r > 0$), what is the vorticity $\\omega_z$ outside the origin?',
      options: ['Zero everywhere for r > 0', 'Equal to Γ/r²', 'Linear in r', 'Infinite everywhere'],
      correctIndex: 0,
      explanation: 'All vorticity is concentrated inside the singular core at r = 0; circular streamlines outside carry zero local spin.',
    },
    keywords: ['vorticity', 'circulation', 'Kelvin theorem', 'Rankine vortex', '29.20'],
  },
  {
    id: 'cm-navier-stokes',
    chapterId: 'continuum-mechanics',
    order: 21,
    sectionNumber: '29.21',
    title: 'Navier-Stokes equations',
    shortDescription:
      'Balancing inertial advection, pressure gradients, and viscous momentum diffusion μ∇²v across Reynolds regimes.',
    conceptIntro:
      'Combining Cauchy’s universal momentum balance with the Newtonian viscous stress law produces the Navier–Stokes equations—the cornerstone of modern fluid dynamics from aerodynamics and weather prediction to blood circulation.',
    physicalInterpretation:
      'Nondimensionalizing reveals the Reynolds number $Re = \\rho U L / \\mu$: when $Re \\ll 1$ (microbes, honey), viscous diffusion $\\mu\\nabla^2\\mathbf{v}$ dominates smoothly; when $Re \\gg 1$ (aircraft, rivers), nonlinear inertia drives instabilities and turbulence.',
    mathematicalFormulation: {
      summary:
        'Incompressible Navier–Stokes adds second-order viscous smoothing to Euler’s hyperbolic transport.',
      equations: [
        {
          label: 'Incompressible Navier–Stokes & Reynolds Number',
          latex:
            '\\begin{aligned} \\rho\\left(\\frac{\\partial\\mathbf{v}}{\\partial t} + (\\mathbf{v}\\cdot\\nabla)\\mathbf{v}\\right) &= -\\nabla p + \\mu\\nabla^2\\mathbf{v} + \\rho\\mathbf{g} \\\\ \\text{Re} &= \\frac{\\rho U L}{\\mu} \\end{aligned}',
          context: 'Subject to ∇·v = 0, viscous Laplacian μ∇²v enforces smooth no-slip boundary layers.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Reynolds number separates creeping Stokes flow from inertial laminar and turbulent dynamics.',
      diagram: {
        kind: 'cm-navier-stokes',
        caption: 'Navier–Stokes balances convective inertia against viscous diffusion across Reynolds regimes.',
      },
    },
    workedExample: {
      title: 'Reynolds Number in Pipe Flow',
      problem:
        'Water ($\\rho = 1000\\text{ kg/m}^3$, $\\mu = 10^{-3}\\text{ Pa}\\cdot\\text{s}$) flows at $U = 0.20\\text{ m/s}$ through a $D = 0.01\\text{ m}$ tube. Find $Re$.',
      given: ['\\rho = 1000', 'U = 0.20\\text{ m/s}', 'D = 0.01\\text{ m}', '\\mu = 10^{-3}'],
      steps: [
        {
          explanation: 'Evaluate $Re = \\rho U D / \\mu$.',
          math: '\\text{Re} = \\frac{1000(0.20)(0.01)}{10^{-3}} = 2000',
        },
      ],
      answer: 'Re = 2000 (just below the classic circular-pipe laminar–turbulent transition near 2300).',
    },
    simulationId: 'cm-navier-stokes-waves',
    checkYourUnderstanding: {
      prompt: 'Physically, what dimensionless ratio does the Reynolds number $Re$ measure?',
      options: [
        'Inertial forces divided by viscous forces',
        'Gravity forces divided by elastic stiffness',
        'Flow speed divided by speed of sound',
        'Static pressure divided by kinetic energy',
      ],
      correctIndex: 0,
      explanation: 'Re ~ |ρ(v·∇)v| / |μ∇²v| ~ ρUL/μ compares convective momentum transport against viscous diffusion.',
    },
    keywords: ['Navier-Stokes', 'Reynolds number', 'viscous diffusion', '29.21'],
  },
  {
    id: 'cm-viscous-flow',
    chapterId: 'continuum-mechanics',
    order: 22,
    sectionNumber: '29.22',
    title: 'Viscous fluid flow',
    shortDescription:
      'Solving exact laminar Navier–Stokes profiles for plane Poiseuille pressure flow and Couette shear.',
    conceptIntro:
      'Although general Navier–Stokes solutions require computation, steady parallel flows eliminate the nonlinear convective term $(\\mathbf{v}\\cdot\\nabla)\\mathbf{v} = \\mathbf{0}$ identically! This permits exact analytical profiles between parallel plates or inside circular pipes.',
    physicalInterpretation:
      'Under a steady negative pressure gradient $-dP/dx$ between stationary plates at $y = \\pm h$, viscous diffusion establishes a symmetric parabolic profile $u(y) = u_{\\max}(1 - y^2/h^2)$ whose volumetric flux scales dramatically as $h^3$ (or $R^4$ in circular Hagen–Poiseuille pipes).',
    mathematicalFormulation: {
      summary:
        'Combining pressure-driven Poiseuille and moving-wall Couette flow yields linear superposition in parallel laminar gaps.',
      equations: [
        {
          label: 'Plane Poiseuille–Couette Solution',
          latex:
            '\\begin{aligned} u(y) &= \\frac{1}{2\\mu}\\left(-\\frac{dP}{dx}\\right)(h^2 - y^2) + U_{\\text{top}}\\frac{y + h}{2h} \\\\ u_{\\text{mean}} &= \\tfrac{2}{3}u_{\\max} \\quad (U_{\\text{top}} = 0) \\end{aligned}',
          context: 'Maximum speed occurs at centerline y = 0 for pure pressure-driven Poiseuille flow.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Parabolic laminar velocity drops smoothly to zero at both stationary walls.',
      diagram: {
        kind: 'cm-viscous-flow',
        caption: 'Plane Poiseuille flow forms a parabola whose mean velocity equals two-thirds the centerline peak.',
      },
    },
    workedExample: {
      title: 'Mean Speed in Plane Poiseuille Flow',
      problem:
        'Pressure drives water between two stationary horizontal plates with centerline maximum speed $u_{\\max} = 1.5\\text{ m/s}$. Find the cross-sectional mean velocity $u_{\\text{mean}}$.',
      given: ['u(y) = u_{\\max}(1 - y^2/h^2)', 'u_{\\max} = 1.5\\text{ m/s}'],
      steps: [
        {
          explanation: 'Average $(1 - y^2/h^2)$ from $-h$ to $+h$.',
          math: 'u_{\\text{mean}} = \\frac{1}{2h}\\int_{-h}^h u_{\\max}\\left(1 - \\frac{y^2}{h^2}\\right)dy = \\frac{2}{3}u_{\\max} = 1.0\\text{ m/s}',
        },
      ],
      answer: 'u_mean = 1.0 m/s.',
    },
    simulationId: 'cm-navier-stokes-waves',
    checkYourUnderstanding: {
      prompt: 'In steady fully developed pipe or plane-channel flow, why does the nonlinear term $(\\mathbf{v}\\cdot\\nabla)\\mathbf{v}$ vanish?',
      options: [
        'Velocity u(y) points only along x and varies only along y, so u ∂u/∂x = 0',
        'Because viscosity μ equals zero',
        'Because gravity cancels inertia',
        'Because density vanishes at the wall',
      ],
      correctIndex: 0,
      explanation: 'Parallel flow streamlines carry uniform velocity along their direction of motion.',
    },
    keywords: ['Poiseuille flow', 'Couette flow', 'laminar', '29.22'],
  },
  {
    id: 'cm-boundary-conditions',
    chapterId: 'continuum-mechanics',
    order: 23,
    sectionNumber: '29.23',
    title: 'Boundary conditions',
    shortDescription:
      'Enforcing Dirichlet displacements, Neumann tractions, and viscous no-slip wall boundaries that create boundary layers.',
    conceptIntro:
      'Differential equations alone have infinitely many solutions until boundary conditions anchor them to physical walls, loads, and free surfaces. In continuum mechanics, boundaries specify either kinematics (displacement/velocity) or dynamics (surface traction/pressure).',
    physicalInterpretation:
      'Real viscous fluids stick completely to solid walls ($\\mathbf{v} = \\mathbf{v}_{\\text{wall}}$, the no-slip condition). At high Reynolds number, velocity adjusts from zero at the wall to the outer ideal-flow speed across a thin viscous boundary layer of thickness $\\delta \\sim \\sqrt{\\nu x / U}$.',
    mathematicalFormulation: {
      summary:
        'Elastic solids take displacement/traction BCs; viscous fluids require full velocity matching at solid walls.',
      equations: [
        {
          label: 'Solid & Viscous Fluid Boundary Conditions',
          latex:
            '\\begin{aligned} \\text{Solid: } & \\mathbf{u} = \\bar{\\mathbf{u}}\\text{ on }\\Gamma_u,\\quad \\boldsymbol{\\sigma}\\cdot\\hat{\\mathbf{n}} = \\bar{\\mathbf{t}}\\text{ on }\\Gamma_t \\\\ \\text{Viscous Fluid: } & \\mathbf{v} = \\mathbf{v}_{\\text{wall}}\\text{ (no-slip)},\\quad \\delta \\sim \\sqrt{\\frac{\\nu x}{U}} \\end{aligned}',
          context: 'Free liquid surfaces balance normal stress jump against surface tension curvature κ.',
        },
      ],
    },
    visualExplanation: {
      description:
        'A thin boundary layer δ(x) bridges zero wall speed to outer inviscid stream velocity.',
      diagram: {
        kind: 'cm-boundary-conditions',
        caption: 'No-slip condition v = 0 at a solid plate grows a viscous boundary layer δ(x) downstream.',
      },
    },
    workedExample: {
      title: 'Prandtl Boundary-Layer Thickness Scaling',
      problem:
        'Air ($\\nu = 1.5\\times 10^{-5}\\text{ m}^2/\\text{s}$) flows at $U = 15\\text{ m/s}$ over a flat plate. Estimate boundary-layer thickness $\\delta \\approx 5\\sqrt{\\nu x/U}$ at $x = 1.0\\text{ m}$.',
      given: ['\\nu = 1.5\\times 10^{-5}', 'U = 15', 'x = 1.0'],
      steps: [
        {
          explanation: 'Evaluate the diffusive thickness formula.',
          math: '\\delta \\approx 5\\sqrt{\\frac{1.5\\times 10^{-5}(1.0)}{15}} = 5\\times 10^{-3}\\text{ m} = 5.0\\text{ mm}',
        },
      ],
      answer: 'The viscous boundary layer is only 5.0 mm thick at 1 m downstream.',
    },
    simulationId: 'cm-navier-stokes-waves',
    checkYourUnderstanding: {
      prompt: 'Which boundary condition accounts for the thin Prandtl boundary layer adjacent to a wing or hull?',
      options: [
        'The viscous no-slip condition v = v_wall at solid surfaces',
        'Ideal-fluid free-slip',
        'Periodic far-field radiation',
        'Zero bulk modulus',
      ],
      correctIndex: 0,
      explanation: 'Viscosity enforces exact zero relative velocity right on the surface, creating intense wall shear within thickness δ.',
    },
    keywords: ['boundary conditions', 'no-slip', 'boundary layer', '29.23'],
  },
  {
    id: 'cm-waves-continuous',
    chapterId: 'continuum-mechanics',
    order: 24,
    sectionNumber: '29.24',
    title: 'Waves in continuous media',
    shortDescription:
      'Deriving longitudinal P-waves, transverse shear S-waves, and acoustic sound propagation directly from continuum PDEs.',
    conceptIntro:
      'Linearizing Cauchy’s equation of motion together with Hooke’s law yields Navier’s elastodynamic wave equation, which splits by Helmholtz decomposition into two distinct seismic/solid wave families—compressional primary (P) waves and transverse shear (S) waves—plus acoustic compression waves in fluids.',
    physicalInterpretation:
      'Because solids resist both compression and shear while ideal fluids support only bulk compression ($\\mu = 0$), longitudinal P-waves always travel faster than transverse S-waves, and ideal liquids cannot propagate bulk S-waves at all (revealing Earth’s liquid outer core!).',
    mathematicalFormulation: {
      summary:
        'Elastic moduli and density determine exact continuum wave speeds for solids and fluids.',
      equations: [
        {
          label: 'Elastic P/S Speeds & Acoustic Sound Speed',
          latex:
            '\\begin{aligned} c_P &= \\sqrt{\\frac{\\lambda + 2\\mu}{\\rho}},\\quad c_S = \\sqrt{\\frac{\\mu}{\\rho}} \\\\ c_{\\text{fluid}} &= \\sqrt{\\frac{K}{\\rho}} = \\sqrt{\\frac{\\partial p}{\\partial \\rho}} \\end{aligned}',
          context: 'For Poisson solid (ν = 0.25, λ = μ), P-waves outrun S-waves by exact ratio √3 ≈ 1.732.',
        },
      ],
    },
    visualExplanation: {
      description:
        'P-waves oscillate parallel to propagation via compression, while S-waves shear transversely at lower speed.',
      diagram: {
        kind: 'cm-waves-continuous',
        caption: 'Longitudinal P-waves travel faster than transverse S-waves because λ + 2μ > μ.',
      },
    },
    workedExample: {
      title: 'Ratio of Seismic P-Wave to S-Wave Speed',
      problem:
        'In granite with Poisson’s ratio $\\nu = 0.25$ (so $\\lambda = \\mu$), calculate the exact speed ratio $c_P / c_S$.',
      given: ['\\nu = 0.25', '\\lambda = \\mu'],
      steps: [
        {
          explanation: 'Divide $c_P = \\sqrt{(\\lambda + 2\\mu)/\\rho}$ by $c_S = \\sqrt{\\mu/\\rho}$.',
          math: '\\frac{c_P}{c_S} = \\sqrt{\\frac{\\mu + 2\\mu}{\\mu}} = \\sqrt{3} \\approx 1.732',
        },
      ],
      answer: 'c_P / c_S = √3 ≈ 1.732, letting seismologists locate earthquake epicenters from P–S arrival lag.',
    },
    simulationId: 'cm-navier-stokes-waves',
    checkYourUnderstanding: {
      prompt: 'Why do seismic shear (S) waves fail to propagate through Earth’s outer core?',
      options: [
        'Liquid iron has zero static shear modulus (μ = 0), so c_S = √(μ/ρ) = 0',
        'The outer core has infinite density',
        'Compression waves absorb them instantly',
        'No-slip boundaries reflect P-waves only',
      ],
      correctIndex: 0,
      explanation: 'Fluids lack elastic shear rigidity μ, supporting only compressional acoustic waves.',
    },
    keywords: ['continuum waves', 'P-wave', 'S-wave', 'acoustic speed', '29.24'],
  },
];
