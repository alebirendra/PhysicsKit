import type { TopicItem } from '../../../../types/physics';

export const EM_MATH_TOOLS_TOPICS: TopicItem[] = [
  {
    id: 'em-math-scalars-vectors',
    chapterId: 'em-math-tools',
    order: 1,
    sectionNumber: '2.1',
    title: 'Scalars and vectors',
    shortDescription:
      'Contrast scalar fields like electrostatic potential V(r) against directional vector fields like E(r) and B(r) across 3D space.',
    conceptIntro:
      'Electromagnetism assigns physical values to every point $\\mathbf{r} = (x,y,z)$ in space: scalar fields such as electric potential $V(\\mathbf{r})$ or charge density $\\rho(\\mathbf{r})$ attach a single signed magnitude invariant under coordinate rotations, whereas vector fields such as $\\mathbf{E}(\\mathbf{r})$, $\\mathbf{B}(\\mathbf{r})$, and current density $\\mathbf{J}(\\mathbf{r})$ attach both magnitude and direction whose components transform orthogonally under axis rotation.',
    physicalInterpretation:
      'Distinguishing polar (true) vectors like electric field $\\mathbf{E}$—which flip sign under spatial inversion $\\mathbf{r} \\to -\\mathbf{r}$—from axial (pseudo) vectors like magnetic field $\\mathbf{B}$—which do not flip sign under inversion—explains parity symmetry in Maxwell’s equations and the Lorentz force.',
    mathematicalFormulation: {
      summary:
        'A scalar field is invariant under proper rotations $\\mathbf{R}\\in SO(3)$, while a Cartesian 3-vector rotates via matrix transformation of its three orthogonal components.',
      equations: [
        {
          label: 'Scalar & Vector Field Transformations',
          latex: '\\phi\'(\\mathbf{r}\') = \\phi(\\mathbf{r}), \\qquad A\'_i = \\sum_{j=1}^3 R_{ij} A_j',
          context:
            'Coordinate rotations mix components $A_j$ while preserving Euclidean length $|\\mathbf{A}| = \\sqrt{A_x^2 + A_y^2 + A_z^2}$.',
        },
        {
          label: 'Polar vs. Axial Parity Transformation',
          latex: '\\mathbf{E}(-\\mathbf{r}) = -\\mathbf{E}(\\mathbf{r})\\text{ (polar)}, \\qquad \\mathbf{B} = \\nabla\\times\\mathbf{A}\\text{ (axial)}',
          context:
            'Cross products of two polar vectors yield an axial pseudovector unchanged by spatial reflection.',
        },
      ],
    },
    visualExplanation: {
      description:
        'A side-by-side spatial map pairing scalar equipotential contours $V(x,y)$ with directional electric field arrows $\\mathbf{E}(x,y)$ and a rotated coordinate basis.',
      diagram: {
        kind: 'em-math-scalars-vectors',
        caption:
          'Scalar fields assign numbers at every point while vector fields assign oriented arrows whose components rotate smoothly with axes.',
      },
    },
    workedExample: {
      title: 'Rotating Electric Field Components Under Axis Rotation',
      problem:
        'An electric field at point $P$ is $\\mathbf{E} = 6\\hat{x} + 8\\hat{y}\\text{ V/m}$. Find its magnitude and its components along axes $(x\', y\')$ rotated counterclockwise by $\\theta = 37^\\circ$ ($\\cos 37^\\circ \\approx 0.8$, $\\sin 37^\\circ \\approx 0.6$).',
      given: ['E_x = 6\\text{ V/m}', 'E_y = 8\\text{ V/m}', '\\theta = 37^\\circ'],
      steps: [
        {
          explanation: 'Compute the coordinate-invariant magnitude of $\\mathbf{E}$.',
          math: '|\\mathbf{E}| = \\sqrt{6^2 + 8^2} = 10\\text{ V/m}',
        },
        {
          explanation: 'Apply the 2D rotation matrix to project onto $\\hat{x}\'$ and $\\hat{y}\'$.',
          math: 'E_{x\'} = 6(0.8) + 8(0.6) = 9.6\\text{ V/m}, \\qquad E_{y\'} = -6(0.6) + 8(0.8) = 2.8\\text{ V/m}',
        },
      ],
      answer: '$|\\mathbf{E}| = 10\\text{ V/m}$, with $E_{x\'} = 9.6\\text{ V/m}$ and $E_{y\'} = 2.8\\text{ V/m}$ (note $9.6^2 + 2.8^2 = 100$).',
    },
    simulationId: 'em-math-vector-calculus',
    checkYourUnderstanding: {
      prompt: 'Which pair of electromagnetic quantities consists strictly of scalar fields rather than vector fields?',
      options: [
        'Electrostatic potential V(r) and volume charge density ρ(r)',
        'Electric field E(r) and current density J(r)',
        'Magnetic field B(r) and Poynting energy flux S(r)',
        'Magnetic vector potential A(r) and dipole moment p',
      ],
      correctIndex: 0,
      explanation:
        'Potential $V$ and charge density $\\rho$ carry magnitude and sign with no spatial direction, whereas $\\mathbf{E}, \\mathbf{B}, \\mathbf{J}, \\mathbf{S}, \\mathbf{A}, \\mathbf{p}$ are vectors.',
    },
    keywords: ['scalars', 'vectors', 'polar vector', 'axial vector', 'rotation invariance'],
  },
  {
    id: 'em-math-vector-algebra',
    chapterId: 'em-math-tools',
    order: 2,
    sectionNumber: '2.2',
    title: 'Vector algebra',
    shortDescription:
      'Apply dot products, cross products, scalar triple volumes, and the BAC–CAB vector triple identity to electromagnetic forces and waves.',
    conceptIntro:
      'Beyond linear superposition, electromagnetic derivations rely constantly on inner products $\\mathbf{A}\\cdot\\mathbf{B}$, cross products $\\mathbf{A}\\times\\mathbf{B}$, scalar triple products $\\mathbf{A}\\cdot(\\mathbf{B}\\times\\mathbf{C})$, and the double cross product $\\mathbf{A}\\times(\\mathbf{B}\\times\\mathbf{C})$. Mastering the BAC–CAB identity immediately converts double curls $\\nabla\\times(\\nabla\\times\\mathbf{E})$ into wave equations.',
    physicalInterpretation:
      'Dot products extract projections for work $dW = q\\mathbf{E}\\cdot d\\mathbf{l}$ and flux $\\Phi = \\int \\mathbf{E}\\cdot d\\mathbf{a}$; cross products yield perpendicular deflecting forces $q\\mathbf{v}\\times\\mathbf{B}$, dipole torques $\\mathbf{p}\\times\\mathbf{E}$, and Poynting energy flow $\\mathbf{E}\\times\\mathbf{B}/\\mu_0$.',
    mathematicalFormulation: {
      summary:
        'Algebraic identities connect inner, outer, and triple vector products cleanly without expanding all Cartesian components.',
      equations: [
        {
          label: 'Scalar Triple Product (Signed Volume)',
          latex: '\\mathbf{A}\\cdot(\\mathbf{B}\\times\\mathbf{C}) = \\mathbf{B}\\cdot(\\mathbf{C}\\times\\mathbf{A}) = \\det[\\mathbf{A}\\;\\mathbf{B}\\;\\mathbf{C}]',
          context:
            'Measures the oriented parallelepiped volume spanned by three vectors; cyclic permutation preserves sign.',
        },
        {
          label: 'Vector Triple Product (BAC–CAB Rule)',
          latex: '\\mathbf{A}\\times(\\mathbf{B}\\times\\mathbf{C}) = \\mathbf{B}(\\mathbf{A}\\cdot\\mathbf{C}) - \\mathbf{C}(\\mathbf{A}\\cdot\\mathbf{B})',
          context:
            'Decomposes any transverse component into the plane spanned by $\\mathbf{B}$ and $\\mathbf{C}$.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Geometric depiction of $\\mathbf{B}\\times\\mathbf{C}$ normal to the $(B,C)$ plane and the double cross product $\\mathbf{A}\\times(\\mathbf{B}\\times\\mathbf{C})$ lying back inside the span of $\\mathbf{B}$ and $\\mathbf{C}$.',
      diagram: {
        kind: 'em-math-vector-algebra',
        caption:
          'Vector triple product A × (B × C) lies strictly inside the plane spanned by B and C, obeying the BAC–CAB decomposition.',
      },
    },
    workedExample: {
      title: 'Magnetic Power Dissipation & Transverse Force Component',
      problem:
        'Using the BAC–CAB rule, simplify $\\hat{n}\\times(\\mathbf{E}\\times\\hat{n})$ where $\\hat{n}$ is a unit propagation vector ($|\\hat{n}| = 1$).',
      given: ['\\mathbf{A} = \\hat{n}', '\\mathbf{B} = \\mathbf{E}', '\\mathbf{C} = \\hat{n}', '\\hat{n}\\cdot\\hat{n} = 1'],
      steps: [
        {
          explanation: 'Apply $\\mathbf{A}\\times(\\mathbf{B}\\times\\mathbf{C}) = \\mathbf{B}(\\mathbf{A}\\cdot\\mathbf{C}) - \\mathbf{C}(\\mathbf{A}\\cdot\\mathbf{B})$ directly.',
          math: '\\hat{n}\\times(\\mathbf{E}\\times\\hat{n}) = \\mathbf{E}(\\hat{n}\\cdot\\hat{n}) - \\hat{n}(\\hat{n}\\cdot\\mathbf{E})',
        },
        {
          explanation: 'Substitute $\\hat{n}\\cdot\\hat{n} = 1$ to isolate the transverse projection $\\mathbf{E}_\\perp$.',
          math: '\\hat{n}\\times(\\mathbf{E}\\times\\hat{n}) = \\mathbf{E} - (\\hat{n}\\cdot\\mathbf{E})\\hat{n} = \\mathbf{E}_\\perp',
        },
      ],
      answer: '$\\hat{n}\\times(\\mathbf{E}\\times\\hat{n}) = \\mathbf{E}_\\perp$, the component of $\\mathbf{E}$ perpendicular to wave direction $\\hat{n}$.',
    },
    simulationId: 'em-math-vector-calculus',
    checkYourUnderstanding: {
      prompt: 'For any three vectors A, B, C, which expression correctly equals A × (B × C)?',
      options: [
        'B(A · C) − C(A · B)',
        'C(A · B) − B(A · C)',
        'A(B · C) − B(A · C)',
        'A · (B × C) directed along A',
      ],
      correctIndex: 0,
      explanation:
        'The BAC–CAB identity states $\\mathbf{A}\\times(\\mathbf{B}\\times\\mathbf{C}) = \\mathbf{B}(\\mathbf{A}\\cdot\\mathbf{C}) - \\mathbf{C}(\\mathbf{A}\\cdot\\mathbf{B})$.',
    },
    keywords: ['dot product', 'cross product', 'BAC-CAB', 'scalar triple product', 'transverse'],
  },
  {
    id: 'em-math-vector-diff',
    chapterId: 'em-math-tools',
    order: 3,
    sectionNumber: '2.3',
    title: 'Vector differentiation',
    shortDescription:
      'Differentiate vector functions of parameters and spatial coordinates using the del operator ∇ and product rules.',
    conceptIntro:
      'Physical fields depend on both time $t$ and spatial position $\\mathbf{r}$. Differentiating a vector $\\mathbf{A}(t)$ with respect to a parameter yields a tangent change vector, while applying partial spatial derivatives via the del operator $\\nabla = \\hat{x}\\partial_x + \\hat{y}\\partial_y + \\hat{z}\\partial_z$ governs how fields bend, spread, and twist across space.',
    physicalInterpretation:
      'In electrodynamics, total convective changes combine local time derivatives $\\partial_t$ with spatial directional derivatives $(\\mathbf{v}\\cdot\\nabla)$, while differentiation of unit vectors themselves becomes crucial as soon as we leave Cartesian axes.',
    mathematicalFormulation: {
      summary:
        'Ordinary and partial differentiation satisfy Leibniz product rules for scalar multiples, dot products, and cross products (preserving cross-product order).',
      equations: [
        {
          label: 'Directional Derivative & Differential',
          latex: 'df = \\nabla f\\cdot d\\mathbf{r}, \\qquad D_{\\hat{u}} f = (\\hat{u}\\cdot\\nabla)f',
          context:
            'Measures the instantaneous rate of change of scalar field $f$ per unit step along direction $\\hat{u}$.',
        },
        {
          label: 'Vector Product Differentiation Rules',
          latex: '\\frac{d}{dt}(\\mathbf{A}\\cdot\\mathbf{B}) = \\dot{\\mathbf{A}}\\cdot\\mathbf{B} + \\mathbf{A}\\cdot\\dot{\\mathbf{B}}, \\qquad \\frac{d}{dt}(\\mathbf{A}\\times\\mathbf{B}) = \\dot{\\mathbf{A}}\\times\\mathbf{B} + \\mathbf{A}\\times\\dot{\\mathbf{B}}',
          context:
            'Order of factors in $\\mathbf{A}\\times\\mathbf{B}$ must never be swapped when differentiating.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Difference vector $\\mathbf{A}(t + \\Delta t) - \\mathbf{A}(t)$ shrinking to the derivative $d\\mathbf{A}/dt$, showing pure rotation perpendicular to $\\mathbf{A}$ when $|\\mathbf{A}|$ is constant.',
      diagram: {
        kind: 'em-math-vector-diff',
        caption:
          'When a vector keeps constant length as it turns, its derivative dA/dt is strictly perpendicular to A.',
      },
    },
    workedExample: {
      title: 'Differentiating a Constant-Magnitude Rotating Dipole',
      problem:
        'An electric dipole $\\mathbf{p}(t)$ rotates with constant magnitude $|\\mathbf{p}| = p_0$. Prove that $d\\mathbf{p}/dt$ is always perpendicular to $\\mathbf{p}(t)$.',
      given: ['|\\mathbf{p}(t)|^2 = \\mathbf{p}\\cdot\\mathbf{p} = p_0^2 = \\text{const}'],
      steps: [
        {
          explanation: 'Differentiate the constant dot product $\\mathbf{p}\\cdot\\mathbf{p}$ with respect to time $t$.',
          math: '\\frac{d}{dt}(\\mathbf{p}\\cdot\\mathbf{p}) = \\frac{d\\mathbf{p}}{dt}\\cdot\\mathbf{p} + \\mathbf{p}\\cdot\\frac{d\\mathbf{p}}{dt} = 2\\,\\mathbf{p}\\cdot\\frac{d\\mathbf{p}}{dt} = 0',
        },
        {
          explanation: 'Conclude orthogonality whenever $|d\\mathbf{p}/dt| \\neq 0$.',
          math: '\\mathbf{p}\\cdot\\frac{d\\mathbf{p}}{dt} = 0 \\implies \\frac{d\\mathbf{p}}{dt} \\perp \\mathbf{p}',
        },
      ],
      answer: 'A constant-magnitude vector can only change direction, so $d\\mathbf{p}/dt$ is strictly orthogonal to $\\mathbf{p}$.',
    },
    simulationId: 'em-math-vector-calculus',
    checkYourUnderstanding: {
      prompt: 'Which condition guarantees that A(t) · (dA/dt) = 0 for all t?',
      options: [
        'The magnitude |A(t)| remains constant over time',
        'The direction of A(t) remains constant over time',
        'A(t) is parallel to dA/dt',
        'Every Cartesian component of A(t) grows linearly with t',
      ],
      correctIndex: 0,
      explanation:
        'Since $\\frac{d}{dt}|\\mathbf{A}|^2 = 2\\mathbf{A}\\cdot\\dot{\\mathbf{A}}$, constant magnitude forces $\\mathbf{A}\\cdot\\dot{\\mathbf{A}} = 0$.',
    },
    keywords: ['del operator', 'vector derivative', 'directional derivative', 'product rule'],
  },
  {
    id: 'em-math-vector-int',
    chapterId: 'em-math-tools',
    order: 4,
    sectionNumber: '2.4',
    title: 'Vector integration',
    shortDescription:
      'Sum distributed differential vector sources dE or dB over curves, surfaces, and volumes using component-wise superposition.',
    conceptIntro:
      'Continuous charge distributions $\\lambda, \\sigma, \\rho$ and steady currents $\\mathbf{J}$ build total electromagnetic fields by summing infinitesimal vector contributions $\\mathbf{E}(\\mathbf{r}) = \\int d\\mathbf{E}$ and $\\mathbf{B}(\\mathbf{r}) = \\int d\\mathbf{B}$. Unlike scalar integration, every infinitesimal vector $d\\mathbf{E}$ at different source points can point in a different direction and must be resolved along fixed unit vectors before integrating!',
    physicalInterpretation:
      'Symmetry often cancels paired transverse components ($dE_x(-y) + dE_x(+y) = 0$) before any integration starts—never pull rotating curvilinear unit vectors like $\\hat{r}(\\theta)$ outside an integral sign.',
    mathematicalFormulation: {
      summary:
        'Vector integration proceeds by projecting onto fixed Cartesian basis vectors (or exploiting symmetry cancellation first), then integrating scalar component functions.',
      equations: [
        {
          label: 'Component-Wise Superposition Integral',
          latex: '\\int \\mathbf{A}(u)\\,du = \\hat{x}\\int A_x(u)\\,du + \\hat{y}\\int A_y(u)\\,du + \\hat{z}\\int A_z(u)\\,du',
          context:
            'Fixed Cartesian unit vectors factor cleanly out of the integral; position-dependent $\\hat{\\rho}(\\phi)$ or $\\hat{\\theta}(\\theta)$ do not.',
        },
        {
          label: 'Electric Field of Continuous Charge',
          latex: '\\mathbf{E}(\\mathbf{r}) = \\frac{1}{4\\pi\\varepsilon_0}\\int \\frac{\\rho(\\mathbf{r}\')(\\mathbf{r}-\\mathbf{r}\')}{|\\mathbf{r}-\\mathbf{r}\'|^3}\\,d\\tau\'',
          context:
            'Each volume element $d\\tau\'$ contributes a vector pointing away from source $\\mathbf{r}\'$ toward field point $\\mathbf{r}$.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Symmetric elements $+dq$ on opposite sides of a charged ring produce cancelling transverse $d\\mathbf{E}_\\perp$ arrows while their axial components $dE_z\\hat{z}$ add constructively.',
      diagram: {
        kind: 'em-math-vector-int',
        caption:
          'When summing vector contributions dE over a ring, radial components cancel by symmetry while axial projections along fixed ẑ add.',
      },
    },
    workedExample: {
      title: 'Why Curvilinear Unit Vectors Cannot Factor Out of Integrals',
      problem:
        'Evaluate the integral $\\mathbf{I} = \\int_0^{\\pi} \\hat{\\rho}(\\phi)\\,d\\phi$ along the upper semicircle of radius $R$, where $\\hat{\\rho}(\\phi) = \\cos\\phi\\,\\hat{x} + \\sin\\phi\\,\\hat{y}$.',
      given: ['\\hat{\\rho}(\\phi) = \\cos\\phi\\,\\hat{x} + \\sin\\phi\\,\\hat{y}', '\\phi \\in [0, \\pi]'],
      steps: [
        {
          explanation: 'Express $\\hat{\\rho}(\\phi)$ in fixed Cartesian basis vectors $\\hat{x}, \\hat{y}$ before integrating.',
          math: '\\mathbf{I} = \\hat{x}\\int_0^\\pi \\cos\\phi\\,d\\phi + \\hat{y}\\int_0^\\pi \\sin\\phi\\,d\\phi',
        },
        {
          explanation: 'Integrate each scalar component separately.',
          math: '\\mathbf{I} = \\hat{x}[\\sin\\phi]_0^\\pi + \\hat{y}[-\\cos\\phi]_0^\\pi = 0\\,\\hat{x} + 2\\hat{y} = 2\\hat{y}',
        },
      ],
      answer: '$\\mathbf{I} = 2\\hat{y}$ (horizontal $x$-components cancel symmetrically across $\\phi = \\pi/2$, leaving net $+\\hat{y}$).',
    },
    simulationId: 'em-math-vector-calculus',
    checkYourUnderstanding: {
      prompt: 'When integrating a vector field expressed in cylindrical unit vectors ∫ A_ρ(φ) ρ̂(φ) dφ, why is pulling ρ̂(φ) outside the integral invalid?',
      options: [
        'Because ρ̂(φ) changes direction with azimuth φ, unlike fixed Cartesian unit vectors x̂ and ŷ',
        'Because ρ̂(φ) has magnitude greater than 1',
        'Because cylindrical coordinates are non-orthogonal',
        'Because scalar integrands cannot depend on angles',
      ],
      correctIndex: 0,
      explanation:
        '$\\hat{\\rho}(\\phi) = \\cos\\phi\\,\\hat{x} + \\sin\\phi\\,\\hat{y}$ rotates as $\\phi$ varies, so it must be resolved into fixed unit vectors before scalar integration.',
    },
    keywords: ['vector integration', 'superposition', 'symmetry cancellation', 'cartesian basis'],
  },
  {
    id: 'em-math-gradient',
    chapterId: 'em-math-tools',
    order: 5,
    sectionNumber: '2.5',
    title: 'Gradient of scalar fields',
    shortDescription:
      'Relate electrostatic potential V(r) to electric field E = −∇V via steepest-ascent vectors normal to equipotential surfaces.',
    conceptIntro:
      'The gradient $\\nabla f$ converts any smooth scalar field $f(x,y,z)$ into a vector field pointing strictly in the direction of fastest spatial increase, with magnitude equal to the maximum directional slope. In electrostatics, electric field is the negative gradient $\\mathbf{E} = -\\nabla V$, pointing downhill from high electric potential toward low potential.',
    physicalInterpretation:
      'Along any equipotential surface $V = \\text{const}$, $dV = \\nabla V\\cdot d\\mathbf{l} = 0$, proving that electric field lines always pierce equipotential surfaces at exact right angles ($90^\\circ$).',
    mathematicalFormulation: {
      summary:
        'In Cartesian coordinates, $\\nabla f$ collects the three partial slopes along orthogonal unit axes and satisfies the Fundamental Theorem for Gradients.',
      equations: [
        {
          label: 'Cartesian Gradient & Electrostatic Field',
          latex: '\\nabla V = \\frac{\\partial V}{\\partial x}\\hat{x} + \\frac{\\partial V}{\\partial y}\\hat{y} + \\frac{\\partial V}{\\partial z}\\hat{z}, \\qquad \\mathbf{E} = -\\nabla V',
          context:
            'Negative sign ensures positive test charges accelerate toward decreasing potential energy $U = qV$.',
        },
        {
          label: 'Fundamental Theorem for Gradients',
          latex: '\\int_{\\mathbf{a}}^{\\mathbf{b}} (\\nabla V)\\cdot d\\mathbf{l} = V(\\mathbf{b}) - V(\\mathbf{a})',
          context:
            'Line integrals of pure gradient fields depend solely on endpoints, guaranteeing conservative path independence.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Concentric equipotential level curves $V = 2, 4, 6\\text{ V}$ crossed orthogonally by gradient arrows $\\nabla V$ pointing uphill and $\\mathbf{E} = -\\nabla V$ pointing downhill, denser where contours pack tightly.',
      diagram: {
        kind: 'em-math-gradient',
        caption:
          'Electric field E = −∇V runs strictly perpendicular to equipotential surfaces and grows strongest where contours pack most closely.',
      },
    },
    workedExample: {
      title: 'Deriving Electric Field from a 3D Quadrupole Potential',
      problem:
        'Suppose a region has electrostatic potential $V(x,y,z) = 3x^2 y - 2z^2$ (in volts, with coordinates in meters). Compute $\\mathbf{E}(1, 2, -1)$.',
      given: ['V(x,y,z) = 3x^2 y - 2z^2', '(x,y,z) = (1, 2, -1)'],
      steps: [
        {
          explanation: 'Take partial derivatives of $V$ to construct $\\nabla V$ and negate for $\\mathbf{E} = -\\nabla V$.',
          math: '\\mathbf{E} = -\\left(\\frac{\\partial V}{\\partial x}\\hat{x} + \\frac{\\partial V}{\\partial y}\\hat{y} + \\frac{\\partial V}{\\partial z}\\hat{z}\\right) = -6xy\\,\\hat{x} - 3x^2\\,\\hat{y} + 4z\\,\\hat{z}',
        },
        {
          explanation: 'Evaluate at $(1, 2, -1)$.',
          math: '\\mathbf{E}(1,2,-1) = -12\\hat{x} - 3\\hat{y} - 4\\hat{z}\\text{ V/m}',
        },
      ],
      answer: '$\\mathbf{E}(1,2,-1) = (-12\\hat{x} - 3\\hat{y} - 4\\hat{z})\\text{ V/m}$, with magnitude $13\\text{ V/m}$.',
    },
    simulationId: 'em-math-vector-calculus',
    checkYourUnderstanding: {
      prompt: 'At a point where equipotential surfaces are tightly packed horizontally and increase toward +x, which direction does E = −∇V point?',
      options: [
        'In the −x̂ direction, perpendicular to the equipotential surfaces, with large magnitude',
        'In the +x̂ direction toward higher potential',
        'Tangent along an equipotential contour where ΔV = 0',
        'Identically zero because V changes smoothly',
      ],
      correctIndex: 0,
      explanation:
        '$\\nabla V$ points in the $+\\hat{x}$ direction of steepest potential rise, so $\\mathbf{E} = -\\nabla V$ points perpendicular to the surfaces along $-\\hat{x}$.',
    },
    keywords: ['gradient', 'equipotential', 'electrostatic potential', 'conservative field'],
  },
  {
    id: 'em-math-divergence',
    chapterId: 'em-math-tools',
    order: 6,
    sectionNumber: '2.6',
    title: 'Divergence of vector fields',
    shortDescription:
      'Measure outward net flux per unit volume (∇ · F) to pinpoint sources (+ρ), sinks (−ρ), and divergence-free magnetic fields.',
    conceptIntro:
      'The divergence $\\nabla\\cdot\\mathbf{F}$ takes the scalar dot product of $\\nabla$ with a vector field $\\mathbf{F}$, quantifying how strongly field lines sprout out of ($>0$, source) or terminate onto ($<0$, sink) an infinitesimal volume around a point. It supplies the local differential half of Gauss’s law and charge continuity.',
    physicalInterpretation:
      'Electric field divergence directly equals scaled local charge density $\\nabla\\cdot\\mathbf{E} = \\rho/\\varepsilon_0$, whereas the universal absence of magnetic monopoles guarantees $\\nabla\\cdot\\mathbf{B} = 0$ everywhere—magnetic flux never starts or stops.',
    mathematicalFormulation: {
      summary:
        'Divergence equals the limiting net outward flux through a vanishingly small closed box divided by its volume.',
      equations: [
        {
          label: 'Cartesian Divergence & Gauss Differential Form',
          latex: '{\\small \\begin{aligned} \\nabla\\cdot\\mathbf{F} &= \\frac{\\partial F_x}{\\partial x} + \\frac{\\partial F_y}{\\partial y} + \\frac{\\partial F_z}{\\partial z} \\\\ \\nabla\\cdot\\mathbf{E} &= \\frac{\\rho}{\\varepsilon_0} \\end{aligned}}',
          context:
            'Divergence produces a scalar field measuring local source strength.',
        },
        {
          label: 'Solenoidal Magnetic Condition & Product Rule',
          latex: '{\\small \\begin{aligned} \\nabla\\cdot\\mathbf{B} &= 0 \\\\ \\nabla\\cdot(f\\mathbf{A}) &= f(\\nabla\\cdot\\mathbf{A}) + \\mathbf{A}\\cdot(\\nabla f) \\end{aligned}}',
          context:
            'Any field with identically zero divergence is called solenoidal.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Three miniature control boxes illustrating positive divergence (more arrows leaving than entering: source $+\\rho$), negative divergence (sink $-\\rho$), and zero divergence (incompressible throughflow $\\nabla\\cdot\\mathbf{B} = 0$).',
      diagram: {
        kind: 'em-math-divergence',
        caption:
          'Divergence ∇·F measures net arrow creation per unit volume: positive at +q sources, negative at −q sinks, and zero for through-flowing B lines.',
      },
    },
    workedExample: {
      title: 'Recovering Volume Charge Density from Electric Field',
      problem:
        'Inside a charged dielectric slab, $\\mathbf{E}(x,y,z) = (4x^2\\hat{x} + 2y\\hat{y} - 5\\hat{z})\\text{ V/m}$. Determine the charge density $\\rho$ at $x = 0.5\\text{ m}$.',
      given: ['E_x = 4x^2', 'E_y = 2y', 'E_z = -5', 'x = 0.5\\text{ m}'],
      steps: [
        {
          explanation: 'Compute $\\nabla\\cdot\\mathbf{E} = \\partial_x E_x + \\partial_y E_y + \\partial_z E_z$.',
          math: '\\nabla\\cdot\\mathbf{E} = 8x + 2 + 0 = 8x + 2',
        },
        {
          explanation: 'Evaluate at $x = 0.5\\text{ m}$ and multiply by $\\varepsilon_0 = 8.854\\times 10^{-12}\\text{ C}^2/(\\text{N}\\cdot\\text{m}^2)$.',
          math: '\\rho = \\varepsilon_0(8(0.5) + 2) = 6\\varepsilon_0 \\approx 5.31\\times 10^{-11}\\text{ C/m}^3',
        },
      ],
      answer: '$\\rho(0.5\\text{ m}) = 6\\varepsilon_0 \\approx 5.31\\times 10^{-11}\\text{ C/m}^3$.',
    },
    simulationId: 'em-math-vector-calculus',
    checkYourUnderstanding: {
      prompt: 'For the swirling vortex field F = −y x̂ + x ŷ, what is ∇ · F?',
      options: [
        '0 everywhere, because arrows circulate in closed rings without sources or sinks',
        '2 everywhere',
        '−2 everywhere',
        'x + y',
      ],
      correctIndex: 0,
      explanation:
        '$\\partial_x(-y) + \\partial_y(x) = 0 + 0 = 0$; pure circulation carries zero divergence.',
    },
    keywords: ['divergence', 'gauss law', 'solenoidal', 'sources and sinks', 'flux density'],
  },
  {
    id: 'em-math-curl',
    chapterId: 'em-math-tools',
    order: 7,
    sectionNumber: '2.7',
    title: 'Curl of vector fields',
    shortDescription:
      'Quantify local field rotation and circulation per unit area (∇ × F) underlying Faraday induction and Ampère–Maxwell currents.',
    conceptIntro:
      'The curl $\\nabla\\times\\mathbf{F}$ measures how much a vector field tends to spin an imaginary microscopic paddlewheel at a point, returning a vector aligned along the paddlewheel’s right-hand rotation axis. Fields with $\\nabla\\times\\mathbf{F} = \\mathbf{0}$ everywhere are conservative (irrotational), whereas currents $\\mathbf{J}$ and changing magnetic fluxes $\\partial_t\\mathbf{B}$ generate nonzero curl.',
    physicalInterpretation:
      'Static electric fields satisfy $\\nabla\\times\\mathbf{E} = \\mathbf{0}$ (allowing scalar potential $V$), whereas changing magnetic fields induce circulating electric fields ($\\nabla\\times\\mathbf{E} = -\\partial_t\\mathbf{B}$), and steady currents generate circulating magnetic rings ($\\nabla\\times\\mathbf{B} = \\mu_0\\mathbf{J}$).',
    mathematicalFormulation: {
      summary:
        'Cartesian curl is computed via the $3\\times 3$ cross-product determinant of $\\nabla$ with $\\mathbf{F}$, and satisfies two exact second-derivative null identities.',
      equations: [
        {
          label: 'Cartesian Curl Determinant',
          latex: '{\\small \\begin{aligned} \\nabla\\times\\mathbf{F} = &\\left(\\frac{\\partial F_z}{\\partial y} - \\frac{\\partial F_y}{\\partial z}\\right)\\hat{x} + \\left(\\frac{\\partial F_x}{\\partial z} - \\frac{\\partial F_z}{\\partial x}\\right)\\hat{y} \\\\ &+ \\left(\\frac{\\partial F_y}{\\partial x} - \\frac{\\partial F_x}{\\partial y}\\right)\\hat{z} \\end{aligned}}',
          context:
            'Each component measures circulation in the perpendicular coordinate plane.',
        },
        {
          label: 'Exact Zero-Curl & Zero-Div Identities',
          latex: '{\\small \\begin{aligned} \\nabla\\times(\\nabla V) &\\equiv \\mathbf{0} \\\\ \\nabla\\cdot(\\nabla\\times\\mathbf{A}) &\\equiv 0 \\end{aligned}}',
          context:
            'Explains why electrostatic $\\mathbf{E} = -\\nabla V$ is curl-free and magnetic $\\mathbf{B} = \\nabla\\times\\mathbf{A}$ is divergence-free.',
        },
      ],
    },
    visualExplanation: {
      description:
        'A tiny paddlewheel placed inside a circulating vortex field $\\mathbf{F} = (-y, x)$ spins counterclockwise with curl pointing along $+\\hat{z}$, contrasted against straight uniform shear.',
      diagram: {
        kind: 'em-math-curl',
        caption:
          'Curl ∇×F measures local vorticity: zero when opposing edges cancel, nonzero whenever a microscopic paddlewheel experiences net torque.',
      },
    },
    workedExample: {
      title: 'Computing Current Density from a Magnetic Field via Curl',
      problem:
        'A steady magnetic field is $\\mathbf{B} = (-3y\\hat{x} + 3x\\hat{y})\\text{ mT}$. Calculate its curl $\\nabla\\times\\mathbf{B}$ and implied steady current density $\\mathbf{J} = (\\nabla\\times\\mathbf{B})/\\mu_0$.',
      given: ['B_x = -3\\times 10^{-3} y', 'B_y = 3\\times 10^{-3} x', 'B_z = 0'],
      steps: [
        {
          explanation: 'Evaluate the $z$-component of curl $\\partial_x B_y - \\partial_y B_x$ ($x$ and $y$ components vanish).',
          math: '(\\nabla\\times\\mathbf{B})_z = \\frac{\\partial(3\\times 10^{-3}x)}{\\partial x} - \\frac{\\partial(-3\\times 10^{-3}y)}{\\partial y} = 6\\times 10^{-3}\\text{ T/m}',
        },
        {
          explanation: 'Divide by $\\mu_0 = 4\\pi\\times 10^{-7}\\text{ T}\\cdot\\text{m/A}$ to obtain $\\mathbf{J}$.',
          math: '\\mathbf{J} = \\frac{6\\times 10^{-3}}{4\\pi\\times 10^{-7}}\\hat{z} \\approx 4775\\,\\hat{z}\\text{ A/m}^2',
        },
      ],
      answer: '$\\nabla\\times\\mathbf{B} = 6.0\\times 10^{-3}\\,\\hat{z}\\text{ T/m}$, sustained by uniform current density $J_z \\approx 4.77\\text{ kA/m}^2$.',
    },
    simulationId: 'em-math-vector-calculus',
    checkYourUnderstanding: {
      prompt: 'Which vector calculus identity holds identically for every smooth scalar field V and vector field A?',
      options: [
        '∇ × (∇V) ≡ 0 and ∇ · (∇ × A) ≡ 0',
        '∇ · (∇V) ≡ 0 and ∇ × (∇ × A) ≡ 0',
        '∇(∇ · A) ≡ 0 always',
        '∇ × (f A) ≡ f (∇ × A)',
      ],
      correctIndex: 0,
      explanation:
        'Mixed partial derivatives commute ($\\partial_i\\partial_j = \\partial_j\\partial_i$), forcing both the curl of any gradient and the divergence of any curl to vanish identically.',
    },
    keywords: ['curl', 'vorticity', 'irrotational', 'ampere law', 'faraday law'],
  },
  {
    id: 'em-math-laplacian',
    chapterId: 'em-math-tools',
    order: 8,
    sectionNumber: '2.8',
    title: 'Laplacian operator',
    shortDescription:
      'Analyze local spatial curvature using ∇² = ∇ · ∇ to compare a field value at a point against its immediate neighborhood average.',
    conceptIntro:
      'The Laplacian $\\nabla^2 = \\nabla\\cdot\\nabla = \\partial_x^2 + \\partial_y^2 + \\partial_z^2$ measures how far a field $V(\\mathbf{r})$ deviates from the spherical average of its neighboring points. When acting on scalar potential $V$, $\\nabla^2 V$ governs Poisson’s and Laplace’s equations; when acting component-wise on vector fields via $\\nabla\\times(\\nabla\\times\\mathbf{E}) = \\nabla(\\nabla\\cdot\\mathbf{E}) - \\nabla^2\\mathbf{E}$, it generates the electromagnetic wave equation.',
    physicalInterpretation:
      'If $V(\\mathbf{r})$ is strictly larger than its surrounding average ($\\nabla^2 V < 0$), positive source charge $\\rho > 0$ sits there; in charge-free vacuum ($\\nabla^2 V = 0$), every point equals the exact average of nearby points, forbidding local potential maxima or minima.',
    mathematicalFormulation: {
      summary:
        'Scalar and vector Laplacians govern electrostatic potentials and electromagnetic wave propagation simultaneously.',
      equations: [
        {
          label: 'Scalar Laplacian (Curvature & Mean Deviation)',
          latex: '\\nabla^2 V = \\frac{\\partial^2 V}{\\partial x^2} + \\frac{\\partial^2 V}{\\partial y^2} + \\frac{\\partial^2 V}{\\partial z^2}',
          context:
            'In finite-difference grids, $\\nabla^2 V \\approx (V_{\\text{avg,neighbors}} - V_{\\text{center}})/(\\Delta x^2/6)$.',
        },
        {
          label: 'Vector Laplacian Identity',
          latex: '\\nabla^2\\mathbf{E} = \\nabla(\\nabla\\cdot\\mathbf{E}) - \\nabla\\times(\\nabla\\times\\mathbf{E})',
          context:
            'Fundamental identity converting coupled Maxwell curl laws into uncoupled wave equations $\\nabla^2\\mathbf{E} - \\frac{1}{c^2}\\partial_t^2\\mathbf{E} = \\mathbf{0}$.',
        },
      ],
    },
    visualExplanation: {
      description:
        'A 2D stencil comparing center potential $V_0$ against four orthogonal neighbors $V_{\\text{N,S,E,W}}$: harmonic surfaces ($\\nabla^2 V = 0$) sit at the exact mean, while positive charge bumps bulge above neighbors ($\\nabla^2 V < 0$).',
      diagram: {
        kind: 'em-math-laplacian',
        caption:
          'Laplacian ∇²V measures whether the center value dips below (∇²V > 0) or bulges above (∇²V < 0) its surrounding average.',
      },
    },
    workedExample: {
      title: 'Checking Harmonicity & Wave-Equation Operator',
      problem:
        'Check whether $V(x,y) = x^2 - y^2 + 4xy$ satisfies Laplace’s equation $\\nabla^2 V = 0$.',
      given: ['V(x,y) = x^2 - y^2 + 4xy'],
      steps: [
        {
          explanation: 'Compute second partial derivatives along $x$ and $y$.',
          math: '\\frac{\\partial^2 V}{\\partial x^2} = 2, \\qquad \\frac{\\partial^2 V}{\\partial y^2} = -2',
        },
        {
          explanation: 'Sum them to evaluate $\\nabla^2 V$.',
          math: '\\nabla^2 V = 2 + (-2) = 0',
        },
      ],
      answer: '$\\nabla^2 V = 0$ identically; $V$ is harmonic and represents a valid charge-free quadrupole potential.',
    },
    simulationId: 'em-math-vector-calculus',
    checkYourUnderstanding: {
      prompt: 'In an electrostatic region free of charge (∇²V = 0), why is a stable levitation trap for a stationary positive charge impossible using static electric fields alone (Earnshaw’s theorem)?',
      options: [
        'Because harmonic functions satisfying ∇²V = 0 cannot have true local minima or maxima in open space—every extremum is a saddle point',
        'Because static electric fields always have nonzero curl',
        'Because V must be constant everywhere if ρ = 0',
        'Because positive charges attract each other at short range',
      ],
      correctIndex: 0,
      explanation:
        'Since $\\nabla^2 V = 0$, $V$ equals its spherical neighborhood average, so any curvature downward in $x,y$ forces upward curvature in $z$, creating an unstable saddle.',
    },
    keywords: ['laplacian', 'harmonic function', 'earnshaw theorem', 'vector laplacian'],
  },
  {
    id: 'em-math-line-integral',
    chapterId: 'em-math-tools',
    order: 9,
    sectionNumber: '2.9',
    title: 'Line integrals',
    shortDescription:
      'Accumulate work, voltage drops (−∫ E · dl), and magnetic circulation (∮ B · dl) along arbitrary 3D curves C.',
    conceptIntro:
      'A vector line integral $\\int_C \\mathbf{F}\\cdot d\\mathbf{l}$ projects a field along infinitesimal tangent displacements $d\\mathbf{l} = dx\\,\\hat{x} + dy\\,\\hat{y} + dz\\,\\hat{z}$ along an oriented path $C$. In electromagnetism, line integrals define electrostatic potential difference $\\Delta V = -\\int_A^B \\mathbf{E}\\cdot d\\mathbf{l}$ and induced electromotive force (EMF) around closed wire loops.',
    physicalInterpretation:
      'Electrostatic fields produce path-independent line integrals ($\\oint \\mathbf{E}\\cdot d\\mathbf{l} = 0$), meaning voltage between terminals is well-defined; magnetic fields and induced electric fields depend explicitly on the chosen path or enclosed loop.',
    mathematicalFormulation: {
      summary:
        'Parameterizing curve $\\mathbf{r}(t)$ for $t\\in[a,b]$ converts any line integral directly into an ordinary 1D scalar integral.',
      equations: [
        {
          label: 'Parameterized Vector Line Integral',
          latex: '\\int_C \\mathbf{F}\\cdot d\\mathbf{l} = \\int_a^b \\mathbf{F}(\\mathbf{r}(t))\\cdot\\frac{d\\mathbf{r}}{dt}\\,dt',
          context:
            'Replaces vector displacement $d\\mathbf{l}$ by velocity vector $\\mathbf{r}\'(t)\\,dt$.',
        },
        {
          label: 'Electromotive Force & Potential Difference',
          latex: '\\mathcal{E} = \\oint_C \\mathbf{E}\\cdot d\\mathbf{l}, \\qquad V(B) - V(A) = -\\int_A^B \\mathbf{E}\\cdot d\\mathbf{l}',
          context:
            'Nonzero closed-loop EMF drives current around transformer coils when magnetic flux varies.',
        },
      ],
    },
    visualExplanation: {
      description:
        'A curved path $C$ from $A$ to $B$ sliced into tangent vectors $d\\mathbf{l}_k$, highlighting how $\\mathbf{E}\\cdot d\\mathbf{l}$ accumulates only the tangential projection along the path.',
      diagram: {
        kind: 'em-math-line-integral',
        caption:
          'Line integrals sum the dot product F · dl along segmented curve tangents from start A to finish B.',
      },
    },
    workedExample: {
      title: 'Computing Work Around a Non-Conservative Induced Field',
      problem:
        'Evaluate the line integral $\\oint_C \\mathbf{E}\\cdot d\\mathbf{l}$ around the unit circle $x^2 + y^2 = 1$ counterclockwise for $\\mathbf{E} = -4y\\,\\hat{x} + 4x\\,\\hat{y}\\text{ V/m}$.',
      given: ['\\mathbf{r}(t) = (\\cos t, \\sin t, 0)', 't \\in [0, 2\\pi]', '\\mathbf{E} = (-4y, 4x, 0)'],
      steps: [
        {
          explanation: 'Compute tangent displacement $d\\mathbf{l} = \\mathbf{r}\'(t)\\,dt$ and substitute $\\mathbf{r}(t)$ into $\\mathbf{E}$.',
          math: 'd\\mathbf{l} = (-\\sin t\\,\\hat{x} + \\cos t\\,\\hat{y})\\,dt, \\qquad \\mathbf{E}(t) = -4\\sin t\\,\\hat{x} + 4\\cos t\\,\\hat{y}',
        },
        {
          explanation: 'Take the dot product $\\mathbf{E}\\cdot d\\mathbf{l}$ and integrate from $0$ to $2\\pi$.',
          math: '\\oint_C \\mathbf{E}\\cdot d\\mathbf{l} = \\int_0^{2\\pi} (4\\sin^2 t + 4\\cos^2 t)\\,dt = \\int_0^{2\\pi} 4\\,dt = 8\\pi\\text{ V}',
        },
      ],
      answer: '$\\mathcal{E} = 8\\pi \\approx 25.13\\text{ V}$ around one full counterclockwise turn.',
    },
    simulationId: 'em-math-vector-calculus',
    checkYourUnderstanding: {
      prompt: 'When evaluating ΔV = −∫ E · dl between two points in a purely electrostatic field E = −∇V, how does changing from a straight path to a winding path affect ΔV?',
      options: [
        'ΔV stays strictly identical because E = −∇V is conservative and path-independent',
        'ΔV increases proportionally to total path arc length',
        'ΔV flips sign whenever the curve bends clockwise',
        'ΔV becomes zero along any curved path',
      ],
      correctIndex: 0,
      explanation:
        'By the Fundamental Theorem for Gradients, $-\\int_A^B (-\\nabla V)\\cdot d\\mathbf{l} = V(B) - V(A)$ depends solely on endpoints.',
    },
    keywords: ['line integral', 'voltage', 'EMF', 'parameterization', 'path independence'],
  },
  {
    id: 'em-math-surface-integral',
    chapterId: 'em-math-tools',
    order: 10,
    sectionNumber: '2.10',
    title: 'Surface integrals',
    shortDescription:
      'Compute outward electric, magnetic, and current fluxes ∬ F · da across open and closed 3D surfaces.',
    conceptIntro:
      'Surface integrals $\\iint_S \\mathbf{F}\\cdot d\\mathbf{a}$ quantify how much of a vector field pierces through a 2D sheet or closed shell $S$. Every patch $d\\mathbf{a} = \\hat{n}\\,da$ carries both scalar area $da$ and unit normal direction $\\hat{n}$—chosen outward for closed surfaces or linked by the right-hand rule to the boundary loop for open surfaces.',
    physicalInterpretation:
      'Total current $I = \\iint_S \\mathbf{J}\\cdot d\\mathbf{a}$, magnetic flux $\\Phi_B = \\iint_S \\mathbf{B}\\cdot d\\mathbf{a}$ driving induction, and Gaussian electric flux $\\Phi_E = \\oint_S \\mathbf{E}\\cdot d\\mathbf{a} = Q_{\\text{enc}}/\\varepsilon_0$ are all oriented surface integrals.',
    mathematicalFormulation: {
      summary:
        'A parameterized surface $\\mathbf{r}(u,v)$ generates the directed area element automatically via the cross product of surface tangents.',
      equations: [
        {
          label: 'Parametric Surface Area Vector',
          latex: 'd\\mathbf{a} = \\left(\\frac{\\partial\\mathbf{r}}{\\partial u}\\times\\frac{\\partial\\mathbf{r}}{\\partial v}\\right)du\\,dv = \\hat{n}\\,da',
          context:
            'Captures both local Jacobian stretching factor and orthogonal unit normal orientation.',
        },
        {
          label: 'Electromagnetic Surface Fluxes',
          latex: '{\\small \\begin{aligned} \\Phi_E &= \\iint_S \\mathbf{E}\\cdot d\\mathbf{a}, & \\Phi_B &= \\iint_S \\mathbf{B}\\cdot d\\mathbf{a} \\\\ I &= \\iint_S \\mathbf{J}\\cdot d\\mathbf{a} \\end{aligned}}',
          context:
            'Only the field component normal to the surface ($\\mathbf{F}\\cdot\\hat{n}$) contributes to net flux.',
        },
      ],
    },
    visualExplanation: {
      description:
        'A curved surface patch meshed into tangent grids $\\partial_u\\mathbf{r}$ and $\\partial_v\\mathbf{r}$ whose cross product defines normal area vector $d\\mathbf{a}$ pierced at angle $\\theta$ by field $\\mathbf{E}$.',
      diagram: {
        kind: 'em-math-surface-integral',
        caption:
          'Surface flux measures E · da = E cos θ da through each oriented area patch da = (∂r/∂u × ∂r/∂v) du dv.',
      },
    },
    workedExample: {
      title: 'Magnetic Flux Through a Tilted Square Coil',
      problem:
        'A uniform magnetic field $\\mathbf{B} = (0.4\\hat{x} + 0.6\\hat{z})\\text{ T}$ passes through a flat square loop of side $L = 0.25\\text{ m}$ lying in the $xy$-plane with upward normal $+\\hat{z}$. Compute $\\Phi_B$.',
      given: ['\\mathbf{B} = 0.4\\hat{x} + 0.6\\hat{z}\\text{ T}', 'A = (0.25\\text{ m})^2 = 0.0625\\text{ m}^2', '\\hat{n} = \\hat{z}'],
      steps: [
        {
          explanation: 'Project $\\mathbf{B}$ onto normal vector $\\mathbf{a} = A\\hat{z}$. Notice $B_x\\hat{x}\\cdot\\hat{z} = 0$.',
          math: '\\mathbf{B}\\cdot\\hat{n} = B_z = 0.6\\text{ T}',
        },
        {
          explanation: 'Integrate constant $B_z$ over the square area $A$.',
          math: '\\Phi_B = B_z A = (0.6\\text{ T})(0.0625\\text{ m}^2) = 0.0375\\text{ Wb}',
        },
      ],
      answer: '$\\Phi_B = 37.5\\text{ mWb}$ (parallel component $B_x$ skims past without piercing the surface).',
    },
    simulationId: 'em-math-vector-calculus',
    checkYourUnderstanding: {
      prompt: 'Which choice gives the standard convention for the unit normal n̂ on a closed Gaussian sphere or cube?',
      options: [
        'Pointing radially outward from the enclosed interior volume into exterior space',
        'Pointing radially inward toward the geometric center',
        'Tangent to the surface along increasing azimuth φ',
        'Aligned always with +ẑ regardless of face location',
      ],
      correctIndex: 0,
      explanation:
        'Closed surfaces use the outward-pointing unit normal $\\hat{n}$ so positive enclosed charge produces positive outward flux.',
    },
    keywords: ['surface integral', 'electric flux', 'magnetic flux', 'normal vector', 'area element'],
  },
  {
    id: 'em-math-volume-integral',
    chapterId: 'em-math-tools',
    order: 11,
    sectionNumber: '2.11',
    title: 'Volume integrals',
    shortDescription:
      'Integrate charge density ρ(r), electrostatic energy density u_E, and total dipole moments across 3D regions V.',
    conceptIntro:
      'Volume integrals $\\iiint_\\mathcal{V} f(\\mathbf{r})\\,d\\tau$ accumulate distributed scalar or vector densities throughout three-dimensional space using volume element $d\\tau = dx\\,dy\\,dz$ (or Jacobian-weighted curvilinear $h_1 h_2 h_3\\,dq_1 dq_2 dq_3$). Total charge, total electrostatic field energy, and multipole moments all take this form.',
    physicalInterpretation:
      'Integrating energy density $u = \\frac{1}{2}\\varepsilon_0 E^2 + \\frac{1}{2\\mu_0} B^2$ over all space reveals that electromagnetic energy resides continuously inside the fields themselves rather than inside point particles.',
    mathematicalFormulation: {
      summary:
        'Triple integrals convert non-uniform spatial densities into global conserved totals via coordinate Jacobians.',
      equations: [
        {
          label: 'Total Charge & Field Energy Integrals',
          latex: '{\\small \\begin{aligned} Q_{\\text{tot}} &= \\iiint_\\mathcal{V} \\rho(\\mathbf{r})\\,d\\tau \\\\ U_{\\text{em}} &= \\iiint_\\mathcal{V} \\left(\\frac{\\varepsilon_0}{2}E^2 + \\frac{1}{2\\mu_0}B^2\\right)d\\tau \\end{aligned}}',
          context:
            'Volume element $d\\tau$ takes the form $dx\\,dy\\,dz$, $\\rho\\,d\\rho\\,d\\phi\\,dz$, or $r^2\\sin\\theta\\,dr\\,d\\theta\\,d\\phi$.',
        },
        {
          label: 'Dipole Moment Integral',
          latex: '\\mathbf{p} = \\iiint_\\mathcal{V} \\mathbf{r}\\,\\rho(\\mathbf{r})\\,d\\tau',
          context:
            'First spatial moment of charge density weighting position vector $\\mathbf{r}$.',
        },
      ],
    },
    visualExplanation: {
      description:
        'A 3D volume $\\mathcal{V}$ partitioned into differential bricks $d\\tau = h_1 h_2 h_3\\,dq_1 dq_2 dq_3$ shaded by local charge density $\\rho(\\mathbf{r})$.',
      diagram: {
        kind: 'em-math-volume-integral',
        caption:
          'Volume integrals sum density ρ(r) over 3D volume bricks dτ weighted by the coordinate Jacobian h₁h₂h₃.',
      },
    },
    workedExample: {
      title: 'Total Charge of a Linearly Varying Spherical Cloud',
      problem:
        'A sphere of radius $R$ carries radially varying charge density $\\rho(r) = \\rho_0 (r/R)$. Compute total charge $Q_{\\text{tot}}$.',
      given: ['\\rho(r) = \\rho_0 (r/R)', 'd\\tau = r^2\\sin\\theta\\,dr\\,d\\theta\\,d\\phi', 'r \\in [0, R]'],
      steps: [
        {
          explanation: 'Integrate first over solid angle $\\iint \\sin\\theta\\,d\\theta\\,d\\phi = 4\\pi$.',
          math: 'Q_{\\text{tot}} = 4\\pi \\int_0^R \\rho_0\\frac{r}{R}\\,r^2\\,dr = \\frac{4\\pi\\rho_0}{R}\\int_0^R r^3\\,dr',
        },
        {
          explanation: 'Evaluate the radial antiderivative $\\left[r^4/4\\right]_0^R$.',
          math: 'Q_{\\text{tot}} = \\frac{4\\pi\\rho_0}{R}\\left(\\frac{R^4}{4}\\right) = \\pi R^3 \\rho_0',
        },
      ],
      answer: '$Q_{\\text{tot}} = \\pi R^3 \\rho_0$ (three-quarters of a uniform sphere of density $\\rho_0$).',
    },
    simulationId: 'em-math-coordinates',
    checkYourUnderstanding: {
      prompt: 'When integrating energy density u(r) = α/r⁴ over spherical shells outside a charged sphere r ≥ R, which volume element is required?',
      options: [
        'dτ = 4π r² dr (after integrating over solid angle 4π)',
        'dτ = dr dθ dφ without r²',
        'dτ = 2π r dr',
        'dτ = 4π r³ dr',
      ],
      correctIndex: 0,
      explanation:
        'Spherical shells of radius $r$ and thickness $dr$ carry surface area $4\\pi r^2$, giving volume element $d\\tau = 4\\pi r^2 dr$.',
    },
    keywords: ['volume integral', 'charge density', 'energy density', 'jacobian', 'spherical shells'],
  },
  {
    id: 'em-math-flux-circulation',
    chapterId: 'em-math-tools',
    order: 12,
    sectionNumber: '2.12',
    title: 'Flux and circulation',
    shortDescription:
      'Contrast surface-piercing flux Φ and closed-loop circulation Γ as the dual geometric pillars organizing Maxwell’s integral laws.',
    conceptIntro:
      'Every macroscopic Maxwell equation expresses either flux $\\Phi = \\iint_S \\mathbf{F}\\cdot d\\mathbf{a}$ across a surface or circulation $\\Gamma = \\oint_C \\mathbf{F}\\cdot d\\mathbf{l}$ around a closed loop. Flux counts net field lines piercing through a boundary; circulation measures net twist swirling along a closed perimeter.',
    physicalInterpretation:
      'Separating static fields cleanly by these two diagnostics immediately classifies electromagnetism: electrostatics has nonzero flux from charge ($\\Phi_E = Q/\\varepsilon_0$) and zero circulation ($\\Gamma_E = 0$), whereas magnetostatics has zero closed flux ($\\Phi_B = 0$) and nonzero circulation from current ($\\Gamma_B = \\mu_0 I_{\\text{enc}}$).',
    mathematicalFormulation: {
      summary:
        'Flux and circulation provide global integral invariants matched directly to local divergence and curl.',
      equations: [
        {
          label: 'Electric & Magnetic Flux Laws',
          latex: '{\\small \\begin{aligned} \\Phi_E &= \\oint_S \\mathbf{E}\\cdot d\\mathbf{a} = \\frac{Q_{\\text{enc}}}{\\varepsilon_0} \\\\ \\Phi_B &= \\oint_S \\mathbf{B}\\cdot d\\mathbf{a} = 0 \\end{aligned}}',
          context:
            'Closed electric flux counts enclosed charge; closed magnetic flux vanishes always.',
        },
        {
          label: 'Electric & Magnetic Circulations',
          latex: '{\\small \\begin{aligned} \\Gamma_E &= \\oint_C \\mathbf{E}\\cdot d\\mathbf{l} = -\\frac{d\\Phi_B}{dt} \\\\ \\Gamma_B &= \\oint_C \\mathbf{B}\\cdot d\\mathbf{l} = \\mu_0 I_{\\text{enc}} + \\mu_0\\varepsilon_0\\frac{d\\Phi_E}{dt} \\end{aligned}}',
          context:
            'Circulations capture both steady currents and time-varying flux induction.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Twin geometric motifs: radial arrows piercing outward through a closed Gaussian surface (Flux $\\Phi$) beside tangential arrows swirling around an Amperian loop enclosing current $I$ (Circulation $\\Gamma$).',
      diagram: {
        kind: 'em-math-flux-circulation',
        caption:
          'Maxwell’s equations pair normal flux Φ through closed surfaces with tangential circulation Γ around closed loops.',
      },
    },
    workedExample: {
      title: 'Separating Radial Flux and Tangential Circulation in One Field',
      problem:
        'On a circle of radius $R = 2\\text{ m}$ in the $xy$-plane, a planar field has components $\\mathbf{F} = (3\\hat{\\rho} + 5\\hat{\\phi})\\text{ units}$ at $r = R$. Find its outward flux per unit $z$-length and its counterclockwise circulation around the circle.',
      given: ['F_\\rho(R) = 3', 'F_\\phi(R) = 5', 'R = 2\\text{ m}'],
      steps: [
        {
          explanation: 'Outward normal on a cylinder of unit height $h = 1\\text{ m}$ is $\\hat{\\rho}$, so flux uses $F_\\rho$.',
          math: '\\Phi_{h=1} = F_\\rho (2\\pi R \\cdot 1) = 3(4\\pi) = 12\\pi \\approx 37.70',
        },
        {
          explanation: 'Counterclockwise tangent is $\\hat{\\phi}$, so circulation integrates $F_\\phi$ around circumference $2\\pi R$.',
          math: '\\Gamma = F_\\phi (2\\pi R) = 5(4\\pi) = 20\\pi \\approx 62.83',
        },
      ],
      answer: 'Outward flux per meter height is $12\\pi$; counterclockwise loop circulation is $20\\pi$.',
    },
    simulationId: 'em-math-vector-calculus',
    checkYourUnderstanding: {
      prompt: 'Which combination of closed-surface flux Φ and closed-loop circulation Γ characterizes magnetostatic fields B(r)?',
      options: [
        'Φ_B = 0 for every closed surface, while Γ_B = μ₀ I_enc for loops enclosing current',
        'Φ_B = μ₀ I_enc and Γ_B = 0 always',
        'Both Φ_B and Γ_B equal zero for every steady current',
        'Φ_B depends only on enclosed electric charge q',
      ],
      correctIndex: 0,
      explanation:
        'Steady currents produce circulating magnetic loops ($\\Gamma_B = \\mu_0 I_{\\text{enc}}$) that have no beginning or end ($\\Phi_B = 0$).',
    },
    keywords: ['flux', 'circulation', 'gauss law', 'ampere law', 'maxwell integral'],
  },
  {
    id: 'em-math-divergence-theorem',
    chapterId: 'em-math-tools',
    order: 13,
    sectionNumber: '2.13',
    title: "Divergence theorem (Gauss's theorem)",
    shortDescription:
      'Convert volume integrals of divergence ∭(∇ · F) dτ directly into outward closed-surface flux ∯ F · da.',
    conceptIntro:
      'Gauss’s Divergence Theorem links the microscopic source density inside a 3D volume $\\mathcal{V}$ to the macroscopic outward flux piercing its closed outer boundary $\\partial\\mathcal{V}$. Because adjacent interior sub-cells share opposite outward normals whose internal fluxes cancel pairwise, only the outermost shell survives summation.',
    physicalInterpretation:
      'The Divergence Theorem converts between differential Gauss’s law ($\\nabla\\cdot\\mathbf{E} = \\rho/\\varepsilon_0$) and integral Gauss’s law ($\\oint \\mathbf{E}\\cdot d\\mathbf{a} = Q_{\\text{enc}}/\\varepsilon_0$), and converts continuity $\\partial_t\\rho + \\nabla\\cdot\\mathbf{J} = 0$ into global charge conservation $dQ/dt = -\\oint \\mathbf{J}\\cdot d\\mathbf{a}$.',
    mathematicalFormulation: {
      summary:
        'For any continuously differentiable vector field on a bounded volume $\\mathcal{V}$ with outward boundary orientation $\\partial\\mathcal{V}$, volume divergence equals boundary flux.',
      equations: [
        {
          label: 'Gauss’s Divergence Theorem',
          latex: '\\iiint_{\\mathcal{V}} (\\nabla\\cdot\\mathbf{F})\\,d\\tau = \\oiint_{\\partial\\mathcal{V}} \\mathbf{F}\\cdot d\\mathbf{a}',
          context:
            'Turns hard 2D closed-surface integrals over tricky shapes into simple 3D volume integrals (and vice versa).',
        },
        {
          label: 'Local Continuity to Global Conservation',
          latex: '{\\small \\begin{aligned} \\frac{dQ}{dt} &= \\iiint_{\\mathcal{V}} \\frac{\\partial\\rho}{\\partial t}\\,d\\tau \\\\ &= -\\iiint_{\\mathcal{V}} (\\nabla\\cdot\\mathbf{J})\\,d\\tau = -\\oiint_{\\partial\\mathcal{V}} \\mathbf{J}\\cdot d\\mathbf{a} \\end{aligned}}',
          context:
            'Any drop in total enclosed charge must flow out as current across the boundary wall.',
        },
      ],
    },
    visualExplanation: {
      description:
        'A volume tiled into neighboring interior cubes whose shared-wall fluxes cancel in opposite pairs ($+\\hat{n}$ vs. $-\\hat{n}$), leaving only outer surface flux.',
      diagram: {
        kind: 'em-math-divergence-theorem',
        caption:
          'Internal face fluxes between adjacent cubes cancel pairwise, proving volume divergence sums strictly to exterior surface flux.',
      },
    },
    workedExample: {
      title: 'Evaluating Closed Flux Using Divergence Instead of Six Faces',
      problem:
        'Compute the total outward flux of $\\mathbf{F} = x^2\\hat{x} + 2y\\hat{y} + 3z\\hat{z}$ out of the unit cube $[0,1]^3$.',
      given: ['\\mathbf{F} = (x^2, 2y, 3z)', '\\mathcal{V} = [0,1]^3'],
      steps: [
        {
          explanation: 'Compute $\\nabla\\cdot\\mathbf{F}$ instead of integrating over six separate square faces.',
          math: '\\nabla\\cdot\\mathbf{F} = 2x + 2 + 3 = 2x + 5',
        },
        {
          explanation: 'Integrate $(2x + 5)$ over the unit cube $x,y,z\\in[0,1]$.',
          math: '\\oiint_{\\partial\\mathcal{V}} \\mathbf{F}\\cdot d\\mathbf{a} = \\int_0^1\\int_0^1\\int_0^1 (2x + 5)\\,dx\\,dy\\,dz = \\left[x^2 + 5x\\right]_0^1 = 6',
        },
      ],
      answer: 'Net outward flux equals $6$ units.',
    },
    simulationId: 'em-math-vector-calculus',
    checkYourUnderstanding: {
      prompt: 'Why do all interior face fluxes vanish when summing outward fluxes over small sub-cubes inside a larger region?',
      options: [
        'Because each shared interior face has opposite outward unit normals (+n̂ and −n̂) for its two neighboring cubes, giving equal and opposite fluxes',
        'Because F is always zero inside the interior of any volume',
        'Because curl F cancels divergence on every face',
        'Because volume elements shrink faster than surface areas',
      ],
      correctIndex: 0,
      explanation:
        'Shared internal boundaries contribute $+\\mathbf{F}\\cdot\\hat{n}\\,da$ to one sub-cell and $-\\mathbf{F}\\cdot\\hat{n}\\,da$ to its neighbor, cancelling identically.',
    },
    keywords: ['divergence theorem', 'gauss theorem', 'continuity equation', 'boundary flux'],
  },
  {
    id: 'em-math-stokes-theorem',
    chapterId: 'em-math-tools',
    order: 14,
    sectionNumber: '2.14',
    title: "Stokes' theorem",
    shortDescription:
      'Equate surface integrals of curl ∬(∇ × F) · da over any open cap S to line circulation ∮ F · dl along its rim ∂S.',
    conceptIntro:
      'Stokes’ Theorem proves that the total surface flux of $\\nabla\\times\\mathbf{F}$ through any open 2D membrane $S$ depends solely on the closed rim loop $C = \\partial S$ framing it—never on how deeply the surface bulges into 3D space. Any two caps sharing the same closed wire boundary $C$ collect identical curl flux.',
    physicalInterpretation:
      'Stokes’ Theorem translates directly between differential and integral Faraday’s law ($\\nabla\\times\\mathbf{E} = -\\partial_t\\mathbf{B} \\iff \\oint \\mathbf{E}\\cdot d\\mathbf{l} = -d\\Phi_B/dt$) and Ampère’s law ($\\nabla\\times\\mathbf{B} = \\mu_0\\mathbf{J} \\iff \\oint \\mathbf{B}\\cdot d\\mathbf{l} = \\mu_0 I_{\\text{enc}}$), allowing Maxwell’s displacement current term to cure inconsistent Amperian capacitor caps.',
    mathematicalFormulation: {
      summary:
        'Orientation of rim $C$ and surface normal $\\hat{n}$ obey the right-hand rule: curling fingers along $C$ points your thumb along $+\\hat{n}$.',
      equations: [
        {
          label: 'Stokes’ Curl Theorem',
          latex: '\\iint_S (\\nabla\\times\\mathbf{F})\\cdot d\\mathbf{a} = \\oint_{\\partial S} \\mathbf{F}\\cdot d\\mathbf{l}',
          context:
            'Internal adjacent micro-loop edges traverse opposite directions and cancel, leaving only the perimeter $\\partial S$.',
        },
        {
          label: 'Corollary for Closed Surfaces & Conservative Fields',
          latex: '{\\small \\begin{aligned} \\oiint_{\\text{closed}} (\\nabla\\times\\mathbf{F})\\cdot d\\mathbf{a} &= 0 \\\\ \\nabla\\times\\mathbf{E} = \\mathbf{0} \\implies \\oint \\mathbf{E}\\cdot d\\mathbf{l} &= 0 \\end{aligned}}',
          context:
            'A closed surface has zero boundary rim, forcing closed curl flux to vanish identically.',
        },
      ],
    },
    visualExplanation: {
      description:
        'A bulging balloon cap $S$ anchored on boundary loop $\\partial S$, tiled into small counterclockwise circulation cells whose internal shared edges cancel.',
      diagram: {
        kind: 'em-math-stokes-theorem',
        caption:
          'Adjacent interior micro-loops cancel across shared borders, equating open-surface curl flux strictly to the outer perimeter integral.',
      },
    },
    workedExample: {
      title: 'Computing Curl Flux Through a Hemispherical Cap via Rim Loop',
      problem:
        'Let $S$ be the upper hemisphere $x^2 + y^2 + z^2 = R^2$ ($z \\ge 0$) with outward normal, and let $\\mathbf{A} = -y\\,\\hat{x} + x\\,\\hat{y} + z^2\\,\\hat{z}$. Compute $\\iint_S (\\nabla\\times\\mathbf{A})\\cdot d\\mathbf{a}$.',
      given: ['\\partial S: x^2+y^2 = R^2,\\; z=0', '\\mathbf{A} = (-y, x, z^2)'],
      steps: [
        {
          explanation: 'By Stokes’ theorem, replace the curved hemisphere integral with the planar equator circle $C = \\partial S$ traversed counterclockwise.',
          math: '\\iint_S (\\nabla\\times\\mathbf{A})\\cdot d\\mathbf{a} = \\oint_C \\mathbf{A}\\cdot d\\mathbf{l}',
        },
        {
          explanation: 'Evaluate along $\\mathbf{r}(\\phi) = (R\\cos\\phi, R\\sin\\phi, 0)$ with $d\\mathbf{l} = (-R\\sin\\phi, R\\cos\\phi, 0)\\,d\\phi$.',
          math: '\\oint_C (-R\\sin\\phi\\,(-R\\sin\\phi) + R\\cos\\phi\\,(R\\cos\\phi))\\,d\\phi = \\int_0^{2\\pi} R^2\\,d\\phi = 2\\pi R^2',
        },
      ],
      answer: '$\\iint_S (\\nabla\\times\\mathbf{A})\\cdot d\\mathbf{a} = 2\\pi R^2$ (independent of how tall the cap bulges).',
    },
    simulationId: 'em-math-vector-calculus',
    checkYourUnderstanding: {
      prompt: 'If S₁ is a flat disk in the xy-plane bounded by circle C, and S₂ is a tall hemispherical dome bounded by the same circle C, how do ∬_{S₁} (∇ × B) · da and ∬_{S₂} (∇ × B) · da compare?',
      options: [
        'They are strictly equal whenever both surfaces share the same oriented boundary C = ∂S',
        'S₂ gives twice the integral because its surface area is 2πR² instead of πR²',
        'S₁ gives a larger integral because B is strongest near z = 0',
        'They differ unless B is spatially uniform',
      ],
      correctIndex: 0,
      explanation:
        'Stokes’ theorem ties $\\iint_S (\\nabla\\times\\mathbf{B})\\cdot d\\mathbf{a}$ exclusively to $\\oint_{\\partial S} \\mathbf{B}\\cdot d\\mathbf{l}$, which is identical for both surfaces.',
    },
    keywords: ['stokes theorem', 'circulation', 'curl flux', 'faraday', 'ampere capacitor'],
  },
  {
    id: 'em-math-greens-theorem',
    chapterId: 'em-math-tools',
    order: 15,
    sectionNumber: '2.15',
    title: "Green's theorem",
    shortDescription:
      'Apply planar Stokes’ reduction and Green’s first/second identities to relate 2D boundary loops, planar areas, and Laplacian uniqueness.',
    conceptIntro:
      'In the two-dimensional $xy$-plane, Stokes’ Theorem specializes directly into Green’s Theorem relating counterclockwise boundary circulation $\\oint_C (P\\,dx + Q\\,dy)$ to the area integral of $(\\partial_x Q - \\partial_y P)$. Beyond 2D planar loops, integrating $\\nabla\\cdot(\\psi\\nabla\\phi)$ via the Divergence Theorem produces Green’s First and Second Identities, the primary engine proving uniqueness theorems and reciprocity in electrostatics.',
    physicalInterpretation:
      'Green’s planar theorem converts cross-sectional flux and planar waveguide loops into double integrals, while Green’s Second Identity guarantees that mutual electrostatic capacitance and Green’s functions are symmetric between source and observer.',
    mathematicalFormulation: {
      summary:
        'Planar Green’s Theorem covers 2D regions, while Green’s scalar identities link Laplacians and normal boundary derivatives in 3D.',
      equations: [
        {
          label: 'Planar Green’s Theorem (2D Circulation Form)',
          latex: '\\oint_C (P\\,dx + Q\\,dy) = \\iint_D \\left(\\frac{\\partial Q}{\\partial x} - \\frac{\\partial P}{\\partial y}\\right)dx\\,dy',
          context:
            'Equals the $z$-component specialization of Stokes’ Theorem on a flat region $D\\subset\\mathbb{R}^2$.',
        },
        {
          label: 'Green’s Second Identity (3D Symmetric Form)',
          latex: '{\\small \\begin{aligned} \\iiint_{\\mathcal{V}} (\\phi\\nabla^2\\psi - \\psi\\nabla^2\\phi)\\,d\\tau &= \\oiint_{\\partial\\mathcal{V}} \\left(\\phi\\frac{\\partial\\psi}{\\partial n} - \\psi\\frac{\\partial\\phi}{\\partial n}\\right)da \\end{aligned}}',
          context:
            'Directly yields Green’s function boundary-integral solutions for Poisson’s equation.',
        },
      ],
    },
    visualExplanation: {
      description:
        'A planar region $D$ with counterclockwise border $C = \\partial D$ showing local vorticity $(\\partial_x Q - \\partial_y P)\\,dx\\,dy$ alongside normal boundary derivative $\\partial_n\\phi$ on a 3D shell.',
      diagram: {
        kind: 'em-math-greens-theorem',
        caption:
          'Green’s theorem bridges 2D perimeter circulation and interior curl, while Green’s identities couple volume Laplacians to boundary normal derivatives.',
      },
    },
    workedExample: {
      title: 'Using Green’s Theorem to Evaluate a Planar Loop Integral',
      problem:
        'Compute $\\oint_C (2y\\,dx + 5x\\,dy)$ counterclockwise around the ellipse $x^2/4 + y^2/9 = 1$ (area $A = \\pi a b = 6\\pi$).',
      given: ['P = 2y', 'Q = 5x', 'A_{\\text{ellipse}} = 6\\pi'],
      steps: [
        {
          explanation: 'Compute the scalar curl integrand $\\partial_x Q - \\partial_y P$.',
          math: '\\frac{\\partial Q}{\\partial x} - \\frac{\\partial P}{\\partial y} = 5 - 2 = 3',
        },
        {
          explanation: 'Integrate the constant $3$ over the interior area $A = 6\\pi$.',
          math: '\\oint_C (2y\\,dx + 5x\\,dy) = \\iint_D 3\\,dx\\,dy = 3(6\\pi) = 18\\pi',
        },
      ],
      answer: 'The counterclockwise loop integral equals $18\\pi$.',
    },
    simulationId: 'em-math-vector-calculus',
    checkYourUnderstanding: {
      prompt: 'Setting φ = V₁ − V₂ and applying Green’s First Identity ∫_V (φ ∇²φ + |∇φ|²) dτ = ∮ φ (∂φ/∂n) da proves what foundational electrostatic theorem?',
      options: [
        'Uniqueness of solutions to Laplace/Poisson equations under fixed Dirichlet or Neumann boundary conditions',
        'That magnetic fields can always be written as −∇V everywhere',
        'That electric charge is quantized in integer multiples of e',
        'That waves travel at speed c in vacuum',
      ],
      correctIndex: 0,
      explanation:
        'If $\\nabla^2\\phi = 0$ inside and $\\phi = 0$ (or $\\partial_n\\phi = 0$) on the boundary, then $\\int_{\\mathcal{V}} |\\nabla\\phi|^2 d\\tau = 0$, forcing $V_1 = V_2$ (uniqueness).',
    },
    keywords: ['greens theorem', 'greens identities', 'uniqueness theorem', 'planar circulation'],
  },
  {
    id: 'em-math-curvilinear',
    chapterId: 'em-math-tools',
    order: 16,
    sectionNumber: '2.16',
    title: 'Orthogonal curvilinear coordinates',
    shortDescription:
      'Construct universal scale factors h₁, h₂, h₃ and metric expressions for gradient, divergence, curl, and Laplacian in any orthogonal grid.',
    conceptIntro:
      'Real electromagnetic hardware rarely comes as cubes—we solve waveguides in cylinders and radiation fields in spheres. Whenever three coordinate surfaces $q_1, q_2, q_3$ meet everywhere at $90^\\circ$, local geometry is completely encoded by three positive scale factors $h_i = |\\partial\\mathbf{r}/\\partial q_i|$, which turn small coordinate changes $dq_i$ into true physical arc lengths $h_i\\,dq_i$.',
    physicalInterpretation:
      'Instead of memorizing separate formulas for every coordinate system, scale factors $(h_1, h_2, h_3)$ generate arc length $ds$, area patches $da$, volume elements $d\\tau = h_1 h_2 h_3\\,dq_1 dq_2 dq_3$, and all differential operators $\\nabla, \\nabla\\cdot, \\nabla\\times, \\nabla^2$ automatically.',
    mathematicalFormulation: {
      summary:
        'Orthogonal scale factors $h_i$ transform raw coordinate differentials into metric lengths and yield universal vector-calculus operators.',
      equations: [
        {
          label: 'Scale Factors & Universal Gradient / Volume Element',
          latex: '{\\small \\begin{aligned} h_i &= \\left|\\frac{\\partial\\mathbf{r}}{\\partial q_i}\\right|, \\qquad d\\tau = h_1 h_2 h_3\\,dq_1\\,dq_2\\,dq_3 \\\\ \\nabla V &= \\sum_{i=1}^3 \\frac{1}{h_i}\\frac{\\partial V}{\\partial q_i}\\hat{e}_i \\end{aligned}}',
          context:
            'Scale factors ensure physical units are identical (meters) across length and angle coordinates alike.',
        },
        {
          label: 'Universal Curvilinear Divergence & Laplacian',
          latex: '{\\small \\begin{aligned} \\nabla\\cdot\\mathbf{F} &= \\frac{1}{h_1 h_2 h_3}\\left[\\partial_1(h_2 h_3 F_1) + \\partial_2(h_3 h_1 F_2) + \\partial_3(h_1 h_2 F_3)\\right] \\\\ \\nabla^2 V &= \\frac{1}{h_1 h_2 h_3}\\sum_{i=1}^3 \\partial_i\\left(\\frac{h_1 h_2 h_3}{h_i^2}\\partial_i V\\right) \\end{aligned}}',
          context:
            'Setting $(h_1,h_2,h_3) = (1,\\rho,1)$ yields cylindrical calculus; $(1, r, r\\sin\\theta)$ yields spherical calculus.',
        },
      ],
    },
    visualExplanation: {
      description:
        'An infinitesimal curved orthogonal hexahedron with edges $ds_1 = h_1\\,dq_1$, $ds_2 = h_2\\,dq_2$, and $ds_3 = h_3\\,dq_3$ meeting at perpendicular unit basis vectors $(\\hat{e}_1, \\hat{e}_2, \\hat{e}_3)$.',
      diagram: {
        kind: 'em-math-curvilinear',
        caption:
          'Curvilinear metric factors h₁, h₂, h₃ stretch coordinate steps dq_i into orthogonal physical edge lengths ds_i = h_i dq_i.',
      },
    },
    workedExample: {
      title: 'Checking Metric Orthogonality and Volume Element for Parabolic Coordinates',
      problem:
        'Parabolic cylindrical coordinates satisfy $x = \\frac{1}{2}(u^2 - v^2)$, $y = uv$, $z = z$. Compute $h_u, h_v, h_z$ and volume element $d\\tau$.',
      given: ['x = \\frac{1}{2}(u^2 - v^2)', 'y = uv', 'z = z'],
      steps: [
        {
          explanation: 'Compute tangent vectors $\\partial_u\\mathbf{r}$ and $\\partial_v\\mathbf{r}$, verify their dot product is zero, and find their lengths.',
          math: '\\partial_u\\mathbf{r} = (u, v, 0), \\quad \\partial_v\\mathbf{r} = (-v, u, 0), \\quad \\partial_u\\mathbf{r}\\cdot\\partial_v\\mathbf{r} = -uv + vu = 0',
        },
        {
          explanation: 'Evaluate norms $h_u = h_v = \\sqrt{u^2 + v^2}$ and $h_z = 1$, then multiply for $d\\tau$.',
          math: 'h_u = h_v = \\sqrt{u^2 + v^2}, \\quad h_z = 1 \\implies d\\tau = (u^2 + v^2)\\,du\\,dv\\,dz',
        },
      ],
      answer: '$h_u = h_v = \\sqrt{u^2+v^2}$, $h_z = 1$, and $d\\tau = (u^2 + v^2)\\,du\\,dv\\,dz$.',
    },
    simulationId: 'em-math-coordinates',
    checkYourUnderstanding: {
      prompt: 'In an orthogonal coordinate system with scale factors (h₁, h₂, h₃), what is the divergence ∇ · F?',
      options: [
        '(1 / h₁h₂h₃) [ ∂₁(h₂h₃F₁) + ∂₂(h₃h₁F₂) + ∂₃(h₁h₂F₃) ]',
        '(∂₁F₁)/h₁ + (∂₂F₂)/h₂ + (∂₃F₃)/h₃ without scale derivatives inside',
        'h₁h₂h₃ (∂₁F₁ + ∂₂F₂ + ∂₃F₃)',
        '(∂₁F₂ − ∂₂F₁)/(h₁h₂)',
      ],
      correctIndex: 0,
      explanation:
        'Divergence tracks area-weighted flux differences across opposite curved faces, placing area factors $h_j h_k$ directly inside the derivatives.',
    },
    keywords: ['curvilinear coordinates', 'scale factors', 'jacobian', 'orthogonal basis'],
  },
  {
    id: 'em-math-cartesian',
    chapterId: 'em-math-tools',
    order: 17,
    sectionNumber: '2.17',
    title: 'Cartesian coordinates',
    shortDescription:
      'Use constant basis vectors (x̂, ŷ, ẑ) and uniform scale factors (1, 1, 1) for planar capacitors, rectangular waveguides, and separation of variables.',
    conceptIntro:
      'Cartesian coordinates $(x,y,z)$ partition space into flat orthogonal planes with constant unit vectors $\\hat{x}, \\hat{y}, \\hat{z}$ whose spatial derivatives vanish everywhere ($\\partial_i \\hat{e}_j = \\mathbf{0}$). Consequently, all scale factors equal unity ($h_1 = h_2 = h_3 = 1$), making Cartesian coordinates the canonical grid for rectangular capacitors, resonant cavities, and Fourier box expansions.',
    physicalInterpretation:
      'Whenever field boundaries align with flat infinite slabs, corner conductors, or rectangular metal boxes, Cartesian axes decouple $\\nabla^2 V = 0$ cleanly into independent 1D trigonometric and exponential modes.',
    mathematicalFormulation: {
      summary:
        'Uniform scale factors $(1,1,1)$ simplify all differential operators and volume/area elements to unscaled partial derivatives.',
      equations: [
        {
          label: 'Cartesian Line, Area & Volume Elements',
          latex: 'd\\mathbf{l} = dx\\,\\hat{x} + dy\\,\\hat{y} + dz\\,\\hat{z}, \\qquad d\\tau = dx\\,dy\\,dz',
          context:
            'Unit vectors remain parallel everywhere in space, eliminating fictitious coordinate-curvature terms.',
        },
        {
          label: 'Cartesian Laplacian & Separated Mode',
          latex: '{\\small \\begin{aligned} \\nabla^2 V &= \\frac{\\partial^2 V}{\\partial x^2} + \\frac{\\partial^2 V}{\\partial y^2} + \\frac{\\partial^2 V}{\\partial z^2} \\\\ V(x,y) &= \\sin(k_x x)\\sinh(k_x y) \\end{aligned}}',
          context:
            'Product solutions turn partial differential equations into decoupled ordinary equations.',
        },
      ],
    },
    visualExplanation: {
      description:
        'A uniform Cartesian grid showing constant parallel basis triads $(\\hat{x}, \\hat{y}, \\hat{z})$ identical at every spatial point $(x,y,z)$ alongside a differential brick $dx\\,dy\\,dz$.',
      diagram: {
        kind: 'em-math-cartesian',
        caption:
          'Cartesian basis vectors (x̂, ŷ, ẑ) never rotate from point to point, keeping scale factors strictly unity (1, 1, 1).',
      },
    },
    workedExample: {
      title: 'Cartesian Electric Field Between Charged Parallel Slabs',
      problem:
        'A slab region $|x| < d$ carries uniform charge density $\\rho_0$ with symmetry $V(x)$ depending only on $x$. Solve $d^2V/dx^2 = -\\rho_0/\\varepsilon_0$ given $V(0) = V_0$ and $V\'(0) = 0$.',
      given: ['\\nabla^2 V = d^2V/dx^2 = -\\rho_0/\\varepsilon_0', 'V(0) = V_0', 'E_x(0) = 0'],
      steps: [
        {
          explanation: 'Integrate once using symmetry condition $V\'(0) = 0$.',
          math: '\\frac{dV}{dx} = -\\frac{\\rho_0}{\\varepsilon_0}x \\implies E_x(x) = -\\frac{dV}{dx} = \\frac{\\rho_0 x}{\\varepsilon_0}',
        },
        {
          explanation: 'Integrate a second time using $V(0) = V_0$.',
          math: 'V(x) = V_0 - \\frac{\\rho_0 x^2}{2\\varepsilon_0}',
        },
      ],
      answer: '$V(x) = V_0 - \\rho_0 x^2/(2\\varepsilon_0)$ and $\\mathbf{E}(x) = (\\rho_0 x/\\varepsilon_0)\\hat{x}$.',
    },
    simulationId: 'em-math-coordinates',
    checkYourUnderstanding: {
      prompt: 'Which special property makes Cartesian vector calculus simpler than cylindrical or spherical coordinates?',
      options: [
        'All unit basis vectors x̂, ŷ, ẑ are spatially constant, so all their spatial partial derivatives are zero',
        'Cartesian coordinates describe spherical symmetry with a single variable',
        'The Cartesian volume element includes an extra factor of r',
        'Cartesian curl requires no cross-derivative terms',
      ],
      correctIndex: 0,
      explanation:
        'Because $(\\hat{x}, \\hat{y}, \\hat{z})$ never change direction with position, differentiating vector components requires no basis-vector derivatives.',
    },
    keywords: ['cartesian coordinates', 'rectangular cavity', 'constant basis', 'laplacian'],
  },
  {
    id: 'em-math-cylindrical',
    chapterId: 'em-math-tools',
    order: 18,
    sectionNumber: '2.18',
    title: 'Cylindrical coordinates',
    shortDescription:
      'Formulate coaxial cables, straight wires, and solenoids using (ρ, φ, z), scale factors (1, ρ, 1), and rotating basis vectors (ρ̂, φ̂, ẑ).',
    conceptIntro:
      'Cylindrical coordinates $(\\rho, \\phi, z)$ locate points by perpendicular distance $\\rho \\ge 0$ from the $z$-axis, azimuthal angle $\\phi\\in[0,2\\pi)$, and height $z$. Substituting $(h_\\rho, h_\\phi, h_z) = (1, \\rho, 1)$ into our universal curvilinear formulas yields exact cylindrical divergence, curl, and Bessel-ready Laplacians for straight wires, coaxial cables, and solenoids.',
    physicalInterpretation:
      'Because azimuthal step length $\\rho\\,d\\phi$ shrinks to zero near the axis and grows proportionally to radius $\\rho$, the factor $\\rho$ enters both divergence $\\frac{1}{\\rho}\\partial_\\rho(\\rho F_\\rho)$ and surface/volume elements, yielding logarithmic $1/\\rho$ line-charge fields.',
    mathematicalFormulation: {
      summary:
        'Cylindrical coordinate relations and scale factors $(1,\\rho,1)$ completely specify coaxial and axial field operators.',
      equations: [
        {
          label: 'Cylindrical Coordinates & Metric Factors',
          latex: '{\\small \\begin{aligned} x &= \\rho\\cos\\phi, \\qquad y = \\rho\\sin\\phi \\\\ (h_\\rho, h_\\phi, h_z) &= (1, \\rho, 1), \\qquad d\\tau = \\rho\\,d\\rho\\,d\\phi\\,dz \\end{aligned}}',
          context:
            'Right-handed orthonormal basis obeys $\\hat{\\rho}\\times\\hat{\\phi} = \\hat{z}$ while $\\partial_\\phi\\hat{\\rho} = \\hat{\\phi}$ and $\\partial_\\phi\\hat{\\phi} = -\\hat{\\rho}$.',
        },
        {
          label: 'Cylindrical Divergence, Curl (z) & Laplacian',
          latex: '{\\small \\begin{aligned} \\nabla\\cdot\\mathbf{F} &= \\frac{1}{\\rho}\\frac{\\partial(\\rho F_\\rho)}{\\partial\\rho} + \\frac{1}{\\rho}\\frac{\\partial F_\\phi}{\\partial\\phi} + \\frac{\\partial F_z}{\\partial z} \\\\ \\nabla^2 V &= \\frac{1}{\\rho}\\frac{\\partial}{\\partial\\rho}\\left(\\rho\\frac{\\partial V}{\\partial\\rho}\\right) + \\frac{1}{\\rho^2}\\frac{\\partial^2 V}{\\partial\\phi^2} + \\frac{\\partial^2 V}{\\partial z^2} \\end{aligned}}',
          context:
            'Setting $\\nabla\\cdot\\mathbf{E} = 0$ outside a line wire gives $\\rho E_\\rho = \\text{const} \\implies E_\\rho \\propto 1/\\rho$.',
        },
      ],
    },
    visualExplanation: {
      description:
        'A coaxial cylinder of radius $\\rho$ illustrating cylindrical triad $(\\hat{\\rho}, \\hat{\\phi}, \\hat{z})$ rotating with azimuth $\\phi$ alongside the annular wedge $d\\tau = \\rho\\,d\\rho\\,d\\phi\\,dz$.',
      diagram: {
        kind: 'em-math-cylindrical',
        caption:
          'Cylindrical coordinates (ρ, φ, z) carry scale factors (1, ρ, 1), stretching angular steps dφ into physical arc lengths ρ dφ.',
      },
    },
    workedExample: {
      title: 'Checking Curl & Divergence of an Infinite Wire Magnetic Field',
      problem:
        'Outside an infinite straight wire carrying current $I$ along $+\\hat{z}$, $\\mathbf{B} = \\frac{\\mu_0 I}{2\\pi\\rho}\\hat{\\phi}$. Verify $\\nabla\\cdot\\mathbf{B} = 0$ and $\\nabla\\times\\mathbf{B} = \\mathbf{0}$ for $\\rho > 0$.',
      given: ['B_\\rho = 0', 'B_\\phi = \\frac{\\mu_0 I}{2\\pi\\rho}', 'B_z = 0'],
      steps: [
        {
          explanation: 'Check cylindrical divergence using $B_\\phi = B_\\phi(\\rho)$ only.',
          math: '\\nabla\\cdot\\mathbf{B} = \\frac{1}{\\rho}\\frac{\\partial}{\\partial\\phi}\\left(\\frac{\\mu_0 I}{2\\pi\\rho}\\right) = 0',
        },
        {
          explanation: 'Compute $(\\nabla\\times\\mathbf{B})_z = \\frac{1}{\\rho}\\frac{\\partial}{\\partial\\rho}(\\rho B_\\phi)$.',
          math: '(\\nabla\\times\\mathbf{B})_z = \\frac{1}{\\rho}\\frac{\\partial}{\\partial\\rho}\\left(\\frac{\\mu_0 I}{2\\pi}\\right) = 0 \\quad (\\rho > 0)',
        },
      ],
      answer: 'Both $\\nabla\\cdot\\mathbf{B} = 0$ and $\\nabla\\times\\mathbf{B} = \\mathbf{0}$ hold everywhere outside the wire ($\\rho > 0$).',
    },
    simulationId: 'em-math-coordinates',
    checkYourUnderstanding: {
      prompt: 'For the cylindrical basis vectors (ρ̂, φ̂, ẑ), what does the azimuthal derivative ∂ρ̂/∂φ equal?',
      options: [
        '+φ̂',
        '−φ̂',
        '0',
        'ẑ',
      ],
      correctIndex: 0,
      explanation:
        'Differentiating $\\hat{\\rho}(\\phi) = \\cos\\phi\\,\\hat{x} + \\sin\\phi\\,\\hat{y}$ with respect to $\\phi$ gives $-\\sin\\phi\\,\\hat{x} + \\cos\\phi\\,\\hat{y} = \\hat{\\phi}$.',
    },
    keywords: ['cylindrical coordinates', 'scale factors', 'coaxial', 'azimuthal', 'wire field'],
  },
  {
    id: 'em-math-spherical',
    chapterId: 'em-math-tools',
    order: 19,
    sectionNumber: '2.19',
    title: 'Spherical coordinates',
    shortDescription:
      'Analyze point charges, dipoles, and spherical multipoles using (r, θ, φ), scale factors (1, r, r sin θ), and Jacobian r² sin θ.',
    conceptIntro:
      'Spherical coordinates $(r, \\theta, \\phi)$ locate any 3D point by radial distance $r \\ge 0$ from the origin, polar colatitude $\\theta\\in[0,\\pi]$ down from $+z$, and azimuth $\\phi\\in[0,2\\pi)$. Their orthogonal scale factors $(h_r, h_\\theta, h_\\phi) = (1, r, r\\sin\\theta)$ produce the iconic volume Jacobian $r^2\\sin\\theta\\,dr\\,d\\theta\\,d\\phi$ and radial divergence $\\frac{1}{r^2}\\partial_r(r^2 E_r)$.',
    physicalInterpretation:
      'Note carefully how spherical divergence weights radial fields by $r^2$—explaining why an inverse-square Coulomb field $\\mathbf{E} \\propto \\hat{r}/r^2$ achieves zero divergence everywhere outside the origin ($r > 0$), yet integrates over surface $4\\pi r^2$ to nonzero enclosed charge!',
    mathematicalFormulation: {
      summary:
        'Spherical scale factors $(1, r, r\\sin\\theta)$ define solid angles $d\\Omega = \\sin\\theta\\,d\\theta\\,d\\phi$ and spherical harmonic separation.',
      equations: [
        {
          label: 'Spherical Mapping & Volume Jacobian',
          latex: '{\\small \\begin{aligned} \\mathbf{r} &= r(\\sin\\theta\\cos\\phi\\,\\hat{x} + \\sin\\theta\\sin\\phi\\,\\hat{y} + \\cos\\theta\\,\\hat{z}) \\\\ d\\tau &= r^2\\sin\\theta\\,dr\\,d\\theta\\,d\\phi \\end{aligned}}',
          context:
            'Always keep physics convention consistent: $\\theta$ is polar angle from $+z$, $\\phi$ is azimuthal angle in the $xy$-plane.',
        },
        {
          label: 'Spherical Gradient, Divergence & Laplacian',
          latex: '{\\small \\begin{aligned} \\nabla\\cdot\\mathbf{F} &= \\frac{1}{r^2}\\frac{\\partial(r^2 F_r)}{\\partial r} + \\frac{1}{r\\sin\\theta}\\frac{\\partial(\\sin\\theta F_\\theta)}{\\partial\\theta} + \\frac{1}{r\\sin\\theta}\\frac{\\partial F_\\phi}{\\partial\\phi} \\\\ \\nabla^2 V &= \\frac{1}{r^2}\\partial_r(r^2\\partial_r V) + \\frac{1}{r^2\\sin\\theta}\\partial_\\theta(\\sin\\theta\\partial_\\theta V) + \\frac{1}{r^2\\sin^2\\theta}\\partial_\\phi^2 V \\end{aligned}}',
          context:
            'Governs point-charge potentials $V\\propto 1/r$ and Legendre multipoles $V\\propto r^{-(\\ell+1)}P_\\ell(\\cos\\theta)$.',
        },
      ],
    },
    visualExplanation: {
      description:
        'A spherical shell patch at radius $r$ displaying the right-handed triad $(\\hat{r}, \\hat{\\theta}, \\hat{\\phi})$ and surface patch $da = r^2\\sin\\theta\\,d\\theta\\,d\\phi$.',
      diagram: {
        kind: 'em-math-spherical',
        caption:
          'Spherical coordinates (r, θ, φ) carry metric factors (1, r, r sin θ) and surface area element r² sin θ dθ dφ.',
      },
    },
    workedExample: {
      title: 'Computing Spherical Divergence of a Radial Dipole vs. Monopole Field',
      problem:
        'Given $\\mathbf{E}(r,\\theta) = \\frac{k}{r^3}(2\\cos\\theta\\,\\hat{r} + \\sin\\theta\\,\\hat{\\theta})$ for $r > 0$, verify $\\nabla\\cdot\\mathbf{E} = 0$.',
      given: ['E_r = \\frac{2k\\cos\\theta}{r^3}', 'E_\\theta = \\frac{k\\sin\\theta}{r^3}', 'E_\\phi = 0'],
      steps: [
        {
          explanation: 'Evaluate radial divergence term $\\frac{1}{r^2}\\partial_r(r^2 E_r)$.',
          math: '\\frac{1}{r^2}\\frac{\\partial}{\\partial r}\\left(\\frac{2k\\cos\\theta}{r}\\right) = -\\frac{2k\\cos\\theta}{r^4}',
        },
        {
          explanation: 'Evaluate polar divergence term $\\frac{1}{r\\sin\\theta}\\partial_\\theta(\\sin\\theta E_\\theta)$ and add both terms.',
          math: '\\frac{1}{r\\sin\\theta}\\frac{\\partial}{\\partial\\theta}\\left(\\frac{k\\sin^2\\theta}{r^3}\\right) = \\frac{2k\\cos\\theta}{r^4} \\implies \\nabla\\cdot\\mathbf{E} = 0',
        },
      ],
      answer: '$\\nabla\\cdot\\mathbf{E} = 0$ identically for all $r > 0$ (an exact charge-free point dipole field!).',
    },
    simulationId: 'em-math-coordinates',
    checkYourUnderstanding: {
      prompt: 'At polar angle θ = 30° and radius r = 2 m, what are the spherical scale factors (h_r, h_θ, h_φ)?',
      options: [
        '(1, 2 m, 1 m)',
        '(1, 2 m, 2 m)',
        '(1, 1 m, 2 m)',
        '(2 m, 2 m, 1 m)',
      ],
      correctIndex: 0,
      explanation:
        '$h_r = 1$, $h_\\theta = r = 2\\text{ m}$, and $h_\\phi = r\\sin 30^\\circ = 2(0.5) = 1\\text{ m}$.',
    },
    keywords: ['spherical coordinates', 'jacobian', 'dipole', 'solid angle', 'scale factors'],
  },
  {
    id: 'em-math-delta-function',
    chapterId: 'em-math-tools',
    order: 20,
    sectionNumber: '2.20',
    title: 'Delta function and its properties',
    shortDescription:
      'Represent point charges and singular sources rigorously using the Dirac delta distribution δ³(r) and Poisson identity ∇²(1/r) = −4πδ³(r).',
    conceptIntro:
      'Point charges, thin wires, and charged sheets have zero volume yet carry finite charge—requiring infinite idealized volume density at a point or surface. Paul Dirac introduced the Dirac delta function $\\delta(x - x_0)$ as the limit of unit-area spikes narrowing to zero width, defined rigorously inside integrals by its sifting property $\\int f(x)\\delta(x - x_0)\\,dx = f(x_0)$.',
    physicalInterpretation:
      'The 3D delta function cures the seeming paradox of $\\nabla\\cdot(\\hat{r}/r^2) = 0$ for $r > 0$ even though total Gaussian flux equals $4\\pi$: all the divergence concentrates into a singular spike $\\nabla\\cdot(\\hat{r}/r^2) = 4\\pi\\delta^3(\\mathbf{r})$ right at the origin!',
    mathematicalFormulation: {
      summary:
        'Key algebraic scaling, sifting, and 3D Laplacian identities make delta distributions indispensable across electrostatics and Green’s functions.',
      equations: [
        {
          label: 'Sifting, Scaling & Root Expansion Properties',
          latex: '{\\small \\begin{aligned} \\int_{-\\infty}^{\\infty} f(x)\\delta(x - x_0)\\,dx &= f(x_0) \\\\ \\delta(g(x)) &= \\sum_k \\frac{\\delta(x - x_k)}{|g\'(x_k)|} \\end{aligned}}',
          context:
            'Rescaling $\\delta(ax) = \\delta(x)/|a|$ preserves total integrated area equal to $1$.',
        },
        {
          label: 'Point-Charge Divergence & Poisson Kernel',
          latex: '{\\small \\begin{aligned} \\nabla\\cdot\\left(\\frac{\\hat{r}}{r^2}\\right) &= 4\\pi\\delta^3(\\mathbf{r}) \\\\ \\nabla^2\\left(\\frac{1}{|\\mathbf{r}-\\mathbf{r}\'|}\\right) &= -4\\pi\\delta^3(\\mathbf{r}-\\mathbf{r}\') \\end{aligned}}',
          context:
            'Direct mathematical bridge between Coulomb’s $1/r$ potential and Poisson’s equation $\\nabla^2 V = -\\rho/\\varepsilon_0$.',
        },
      ],
    },
    visualExplanation: {
      description:
        'A sequence of Gaussian spikes $\\delta_\\varepsilon(x - x_0)$ narrowing as $\\varepsilon \\to 0$ with peak height climbing proportionally while enclosed area stays strictly $1.0$, sifting $f(x_0)$ cleanly.',
      diagram: {
        kind: 'em-math-delta-function',
        caption:
          'As Gaussian width ε shrinks to zero, peak height grows as 1/(ε√2π) while total area stays locked at 1, sifting f(x₀).',
      },
    },
    workedExample: {
      title: 'Integrating a Scaled Dirac Delta with Multiple Roots',
      problem:
        'Evaluate the integral $I = \\int_{-3}^{3} (x^2 + 4)\\,\\delta(x^2 - 4)\\,dx$.',
      given: ['f(x) = x^2 + 4', 'g(x) = x^2 - 4', 'g\'(x) = 2x'],
      steps: [
        {
          explanation: 'Locate the roots of $g(x) = 0$: $x_1 = +2$ and $x_2 = -2$, both inside $[-3,3]$, with $|g\'(\\pm 2)| = 4$.',
          math: '\\delta(x^2 - 4) = \\frac{\\delta(x - 2)}{4} + \\frac{\\delta(x + 2)}{4}',
        },
        {
          explanation: 'Apply the sifting property at both roots.',
          math: 'I = \\frac{2^2 + 4}{4} + \\frac{(-2)^2 + 4}{4} = \\frac{8}{4} + \\frac{8}{4} = 4',
        },
      ],
      answer: '$I = 4$ (each root contributes $2$ after dividing by $|g\'(\\pm 2)| = 4$).',
    },
    simulationId: 'em-math-delta-fourier-phasor',
    checkYourUnderstanding: {
      prompt: 'What is the exact value of ∇²(1 / r) in three-dimensional space across all r ≥ 0?',
      options: [
        '−4π δ³(r)',
        '+4π δ³(r)',
        '0 everywhere including r = 0',
        '−1 / r³',
      ],
      correctIndex: 0,
      explanation:
        'Since $\\nabla(1/r) = -\\hat{r}/r^2$ and $\\nabla\\cdot(\\hat{r}/r^2) = 4\\pi\\delta^3(\\mathbf{r})$, taking the negative divergence gives $\\nabla^2(1/r) = -4\\pi\\delta^3(\\mathbf{r})$.',
    },
    keywords: ['dirac delta', 'sifting property', 'point charge', 'poisson kernel', 'distribution'],
  },
  {
    id: 'em-math-fourier',
    chapterId: 'em-math-tools',
    order: 21,
    sectionNumber: '2.21',
    title: 'Fourier series and Fourier transforms',
    shortDescription:
      'Decompose periodic boundary potentials into discrete harmonics and non-periodic radiation pulses into continuous frequency spectra.',
    conceptIntro:
      'Fourier analysis expresses virtually any waveform or spatial boundary condition as a linear superposition of mutually orthogonal sinusoids or complex exponentials $e^{jkx}$. Periodic boundary conditions on intervals of length $L$ yield discrete Fourier series, while letting $L \\to \\infty$ spreads harmonics into a continuous Fourier transform pairing time $t$ with frequency $\\omega$ (or position $x$ with wavenumber $k$).',
    physicalInterpretation:
      'Boundary-value potential problems in rectangular slots reduce to matching discrete sine coefficients $B_n$ at $y=0$, while time-domain electromagnetic pulses scatter through dispersive media cleanly when transformed into independent frequency components $\\tilde{\\mathbf{E}}(\\omega)$.',
    mathematicalFormulation: {
      summary:
        'Orthogonality of $\\sin(n\\pi x/L)$ and complex modes $e^{j\\omega t}$ extracts expansion weights in one inner-product integral and relates energy via Parseval’s theorem.',
      equations: [
        {
          label: 'Fourier Sine Series on [0, a]',
          latex: '{\\small \\begin{aligned} V_0(x) &= \\sum_{n=1}^{\\infty} B_n \\sin\\left(\\frac{n\\pi x}{a}\\right) \\\\ B_n &= \\frac{2}{a}\\int_0^a V_0(x)\\sin\\left(\\frac{n\\pi x}{a}\\right)dx \\end{aligned}}',
          context:
            'Orthogonality $\\int_0^a \\sin(n\\pi x/a)\\sin(m\\pi x/a)\\,dx = \\frac{a}{2}\\delta_{nm}$ isolates each mode $B_n$.',
        },
        {
          label: 'Fourier Transform Pair & Parseval Energy',
          latex: '{\\small \\begin{aligned} \\tilde{f}(\\omega) &= \\int_{-\\infty}^{\\infty} f(t)e^{-j\\omega t}dt \\\\ f(t) &= \\frac{1}{2\\pi}\\int_{-\\infty}^{\\infty} \\tilde{f}(\\omega)e^{j\\omega t}d\\omega \\end{aligned}}',
          context:
            'Differentiation in time becomes multiplication by $j\\omega$ in frequency space.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Square-wave boundary profile built progressively by summing $N = 1, 3, 5, \\dots$ odd sine harmonics alongside its discrete $1/n$ spectral bar chart.',
      diagram: {
        kind: 'em-math-fourier',
        caption:
          'Summing orthogonal odd Fourier harmonics (1, 3, 5, …) reconstructs discontinuous boundary potentials while conserving mean-square energy.',
      },
    },
    workedExample: {
      title: 'Fourier Sine Coefficients for a Constant Slot Potential V₀',
      problem:
        'Find the Fourier sine series coefficients $B_n$ on $[0, a]$ for a constant boundary plate potential $V_0(x) = V_0$.',
      given: ['V_0(x) = V_0', 'x \\in (0, a)'],
      steps: [
        {
          explanation: 'Plug $V_0$ into the orthogonal Fourier sine integral.',
          math: 'B_n = \\frac{2V_0}{a}\\int_0^a \\sin\\left(\\frac{n\\pi x}{a}\\right)dx = \\frac{2V_0}{n\\pi}\\left[-\\cos(n\\pi) + 1\\right]',
        },
        {
          explanation: 'Note $(-1)^n = +1$ for even $n$ (giving $0$) and $-1$ for odd $n$ (giving $2$).',
          math: 'B_n = \\begin{cases} \\dfrac{4V_0}{n\\pi}, & n\\text{ odd} \\\\ 0, & n\\text{ even} \\end{cases}',
        },
      ],
      answer: '$V_0 = \\frac{4V_0}{\\pi}\\sum_{k=0}^\\infty \\frac{1}{2k+1}\\sin\\!\\left(\\frac{(2k+1)\\pi x}{a}\\right)$.',
    },
    simulationId: 'em-math-delta-fourier-phasor',
    checkYourUnderstanding: {
      prompt: 'How does taking the Fourier transform from time t to angular frequency ω simplify ∂E/∂t in Maxwell’s equations?',
      options: [
        'It replaces time differentiation ∂/∂t with algebraic multiplication by jω (or −iω depending on sign convention)',
        'It squares every spatial gradient operator',
        'It eliminates spatial derivatives ∇ × E',
        'It forces magnetic field B to vanish at high frequency',
      ],
      correctIndex: 0,
      explanation:
        'Because $\\frac{\\partial}{\\partial t} e^{j\\omega t} = j\\omega e^{j\\omega t}$, linear partial differential equations in time convert into algebraic equations in $\\omega$.',
    },
    keywords: ['fourier series', 'fourier transform', 'orthogonality', 'harmonics', 'parseval'],
  },
  {
    id: 'em-math-phasors',
    chapterId: 'em-math-tools',
    order: 22,
    sectionNumber: '2.22',
    title: 'Complex numbers and phasors',
    shortDescription:
      'Represent monochromatic AC fields and waves as rotating complex phasors E(r,t) = Re[Ẽ(r) e^{jωt}] to solve impedances and wave propagation algebraically.',
    conceptIntro:
      'When fields oscillate sinusoidally at a single angular frequency $\\omega$, carrying $\\cos(\\omega t + \\phi)$ and $\\sin(\\omega t + \\phi)$ through derivatives is tedious. Using Euler’s formula $e^{j(\\omega t + \\phi)} = \\cos(\\omega t + \\phi) + j\\sin(\\omega t + \\phi)$, any real harmonic signal becomes the real part of a static complex phasor $\\tilde{\\mathbf{E}}(\\mathbf{r}) = \\mathbf{E}_0 e^{j\\phi}$ multiplied by $e^{j\\omega t}$.',
    physicalInterpretation:
      'Because linear Maxwell operators commute with taking the real part, differential equations convert cleanly into algebraic complex phasor laws—turning inductors into $+j\\omega L$ and capacitors into $1/(j\\omega C)$ while encoding phase lag directly in the complex angle.',
    mathematicalFormulation: {
      summary:
        'Time-harmonic phasors replace $\\partial_t \\to j\\omega$, simplifying steady-state circuit impedance, dielectric loss tangents, and wave reflection coefficients.',
      equations: [
        {
          label: 'Phasor Representation & Time Derivative Rule',
          latex: 'E(t) = \\operatorname{Re}\\!\\left[\\tilde{E}\\,e^{j\\omega t}\\right], \\qquad \\frac{\\partial}{\\partial t} \\longleftrightarrow j\\omega',
          context:
            'Always apply $\\operatorname{Re}[\\cdot]$ at the very end—never multiply two complex phasors directly for quadratic power!',
        },
        {
          label: 'Time-Averaged Power & Quadratic Caution',
          latex: '\\langle E(t)H(t)\\rangle = \\frac{1}{2}\\operatorname{Re}\\!\\left(\\tilde{E}\\,\\tilde{H}^*\\right)',
          context:
            'Complex Poynting theorem uses one phasor conjugated ($\\tilde{H}^*$) to cancel $e^{j\\omega t}e^{-j\\omega t}$ oscillation.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Rotating phasor arrows $\\tilde{A}_1 e^{j\\omega t}$ and $\\tilde{A}_2 e^{j\\omega t}$ in the complex Argand plane adding tip-to-tail to $\\tilde{A}_{\\text{sum}} e^{j\\omega t}$, whose horizontal projection traces exact $a(t)$.',
      diagram: {
        kind: 'em-math-phasors',
        caption:
          'Tip-to-tail addition of rotating phasors in the complex plane immediately gives the amplitude and phase of superposed real waves.',
      },
    },
    workedExample: {
      title: 'Adding Out-of-Phase Sinusoidal Signals via Complex Phasors',
      problem:
        'Combine $E_1(t) = 3\\cos(\\omega t)$ and $E_2(t) = 4\\sin(\\omega t) = 4\\cos(\\omega t - \\pi/2)$ into a single cosine $E(t) = E_0\\cos(\\omega t + \\phi)$.',
      given: ['\\tilde{E}_1 = 3 + 0j', '\\tilde{E}_2 = 4e^{-j\\pi/2} = -4j'],
      steps: [
        {
          explanation: 'Sum the two complex phasors in rectangular form.',
          math: '\\tilde{E} = \\tilde{E}_1 + \\tilde{E}_2 = 3 - 4j',
        },
        {
          explanation: 'Convert back to polar magnitude $E_0$ and phase angle $\\phi$.',
          math: 'E_0 = \\sqrt{3^2 + (-4)^2} = 5, \\qquad \\phi = \\operatorname{atan2}(-4, 3) \\approx -53.13^\\circ',
        },
      ],
      answer: '$E(t) = 5\\cos(\\omega t - 53.13^\\circ)$.',
    },
    simulationId: 'em-math-delta-fourier-phasor',
    checkYourUnderstanding: {
      prompt: 'When computing time-averaged power density ⟨E(t) H(t)⟩ from complex phasors Ẽ and H̃ (with e^{jωt} convention), which expression is correct?',
      options: [
        '½ Re(Ẽ H̃*)',
        'Re(Ẽ H̃)',
        '½ Im(Ẽ H̃*)',
        '|Ẽ| + |H̃|',
      ],
      correctIndex: 0,
      explanation:
        'Multiplying $\\tilde{E}$ by the complex conjugate $\\tilde{H}^*$ cancels time-varying $2\\omega t$ terms and leaves $\\frac{1}{2}\\operatorname{Re}(\\tilde{E}\\tilde{H}^*)$.',
    },
    keywords: ['phasors', 'complex numbers', 'euler formula', 'impedance', 'time average'],
  },
  {
    id: 'em-math-tensors',
    chapterId: 'em-math-tools',
    order: 23,
    sectionNumber: '2.23',
    title: 'Tensor notation',
    shortDescription:
      'Streamline vector identities, Maxwell stress tensors, and anisotropic dielectrics using Einstein summation, δ_ij, and Levi-Civita ε_ijk.',
    conceptIntro:
      'Index (Einstein summation) notation compresses multi-component vector equations into compact algebraic index lines: repeated indices in a single term are implicitly summed from $1$ to $3$. Pairing the Kronecker delta $\\delta_{ij}$ with the totally antisymmetric Levi-Civita symbol $\\varepsilon_{ijk}$ turns complicated multi-curl proofs and Maxwell stress forces into two-line algebra.',
    physicalInterpretation:
      'Beyond simplifying proofs like BAC–CAB in seconds, rank-2 tensors arise naturally whenever physical responses depend on direction—such as permittivity tensors $\\varepsilon_{ij}$ in birefringent crystals, quadrupole tensors $Q_{ij}$, and electromagnetic momentum flux via Maxwell’s stress tensor $T_{ij}$.',
    mathematicalFormulation: {
      summary:
        'Contraction of two Levi-Civita symbols into Kronecker deltas ($\\varepsilon$-$\\delta$ identity) solves almost every 3D vector calculus identity mechanically.',
      equations: [
        {
          label: 'Index Dot/Cross Products & Epsilon-Delta Contraction',
          latex: '{\\small \\begin{aligned} (\\mathbf{A}\\times\\mathbf{B})_i &= \\varepsilon_{ijk} A_j B_k \\\\ \\sum_{k=1}^3 \\varepsilon_{ijk}\\varepsilon_{\\ell mk} &= \\delta_{i\\ell}\\delta_{jm} - \\delta_{im}\\delta_{j\\ell} \\end{aligned}}',
          context:
            'Using $\\varepsilon_{ijk}$, every cross product becomes scalar component multiplication.',
        },
        {
          label: 'Maxwell Stress Tensor (Momentum Flux Density)',
          latex: '{\\small \\begin{aligned} T_{ij} = &\\,\\varepsilon_0\\left(E_i E_j - \\frac{1}{2}\\delta_{ij}E^2\\right) \\\\ &+ \\frac{1}{\\mu_0}\\left(B_i B_j - \\frac{1}{2}\\delta_{ij}B^2\\right) \\end{aligned}}',
          context:
            'Total electromagnetic force on charges in $\\mathcal{V}$ reduces to surface traction $\\oint T_{ij}\\,da_j - \\varepsilon_0\\mu_0 \\frac{d}{dt}\\int S_i\\,d\\tau$.',
        },
      ],
    },
    visualExplanation: {
      description:
        'A $3\\times 3$ index contraction table highlighting even cyclic permutations $(1,2,3) \\to +1$, odd permutations $\\to -1$, and Maxwell stress traction $T_{ij} n_j$ acting on a surface element.',
      diagram: {
        kind: 'em-math-tensors',
        caption:
          'Levi-Civita parity ε_ijk encodes right-handed cross products while rank-2 tensors T_ij transmit momentum stress across boundaries.',
      },
    },
    workedExample: {
      title: 'Proving (∇ × (∇ × E))_i = ∂_i(∂_j E_j) − ∂_j ∂_j E_i in Two Lines',
      problem:
        'Use Levi-Civita index notation and the $\\varepsilon$-$\\delta$ identity to expand $[\\nabla\\times(\\nabla\\times\\mathbf{E})]_i$.',
      given: ['(\\nabla\\times\\mathbf{A})_i = \\varepsilon_{ijk}\\partial_j A_k', '\\varepsilon_{ijk}\\varepsilon_{k\\ell m} = \\delta_{i\\ell}\\delta_{jm} - \\delta_{im}\\delta_{j\\ell}'],
      steps: [
        {
          explanation: 'Write the nested curl in Einstein summation indices and reorder the summed index $k$ to the last slot.',
          math: '[\\nabla\\times(\\nabla\\times\\mathbf{E})]_i = \\varepsilon_{ijk}\\partial_j(\\varepsilon_{k\\ell m}\\partial_\\ell E_m) = \\varepsilon_{ijk}\\varepsilon_{\\ell mk}\\,\\partial_j\\partial_\\ell E_m',
        },
        {
          explanation: 'Apply $\\varepsilon_{ijk}\\varepsilon_{\\ell mk} = \\delta_{i\\ell}\\delta_{jm} - \\delta_{im}\\delta_{j\\ell}$ and contract deltas.',
          math: '(\\delta_{i\\ell}\\delta_{jm} - \\delta_{im}\\delta_{j\\ell})\\partial_j\\partial_\\ell E_m = \\partial_i(\\partial_j E_j) - \\partial_j\\partial_j E_i = [\\nabla(\\nabla\\cdot\\mathbf{E}) - \\nabla^2\\mathbf{E}]_i',
        },
      ],
      answer: '$\\nabla\\times(\\nabla\\times\\mathbf{E}) = \\nabla(\\nabla\\cdot\\mathbf{E}) - \\nabla^2\\mathbf{E}$ derived cleanly without expanding 27 terms.',
    },
    simulationId: 'em-math-helmholtz-bvp',
    checkYourUnderstanding: {
      prompt: 'What does the contracted product ε_{23k} ε_{13k} (summed over k = 1, 2, 3) evaluate to?',
      options: [
        '0, because for every k ∈ {1, 2, 3} at least one Levi-Civita factor repeats an index',
        '+1',
        '−1',
        '3',
      ],
      correctIndex: 0,
      explanation:
        'Using $\\delta_{21}\\delta_{33} - \\delta_{23}\\delta_{31} = 0\\cdot 1 - 0\\cdot 0 = 0$; each value $k=1,2,3$ repeats an index in at least one symbol.',
    },
    keywords: ['tensor notation', 'levi-civita', 'kronecker delta', 'einstein summation', 'maxwell stress'],
  },
  {
    id: 'em-math-helmholtz',
    chapterId: 'em-math-tools',
    order: 24,
    sectionNumber: '2.24',
    title: 'Helmholtz theorem',
    shortDescription:
      'Prove that specifying both divergence ∇ · F and curl ∇ × F (plus boundary decay) uniquely reconstructs any 3D field as F = −∇U + ∇ × W.',
    conceptIntro:
      'Why do Maxwell’s equations explicitly specify both the divergence and the curl of $\\mathbf{E}$ and $\\mathbf{B}$? Helmholtz’s Theorem answers this foundational question: any smooth 3D vector field decaying faster than $1/r$ at infinity is uniquely determined by its divergence $D = \\nabla\\cdot\\mathbf{F}$ and curl $\\mathbf{C} = \\nabla\\times\\mathbf{F}$, splitting orthogonally into an irrotational scalar-potential piece $-\\nabla U$ and a solenoidal vector-potential piece $\\nabla\\times\\mathbf{W}$.',
    physicalInterpretation:
      'Helmholtz decomposition explains Coulomb vs. Biot–Savart gauges directly: electrostatics needs only $D = \\rho/\\varepsilon_0$ because $\\nabla\\times\\mathbf{E} = \\mathbf{0}$, while magnetostatics needs only $\\mathbf{C} = \\mu_0\\mathbf{J}$ because $\\nabla\\cdot\\mathbf{B} = 0$.',
    mathematicalFormulation: {
      summary:
        'Integral kernels built from $1/|\\mathbf{r} - \\mathbf{r}\'|$ explicitly reconstruct scalar potential $U$ from divergence and vector potential $\\mathbf{W}$ from curl.',
      equations: [
        {
          label: 'Helmholtz Orthogonal Decomposition',
          latex: '\\mathbf{F}(\\mathbf{r}) = -\\nabla U(\\mathbf{r}) + \\nabla\\times\\mathbf{W}(\\mathbf{r}) = \\mathbf{F}_{\\text{irrot}} + \\mathbf{F}_{\\text{sol}}',
          context:
            'The first term has zero curl ($\\nabla\\times\\nabla U = \\mathbf{0}$) and captures all sources; the second has zero divergence ($\\nabla\\cdot(\\nabla\\times\\mathbf{W}) = 0$) and captures all vortices.',
        },
        {
          label: 'Explicit Helmholtz Potential Integrals',
          latex: '{\\small \\begin{aligned} U(\\mathbf{r}) &= \\frac{1}{4\\pi}\\int \\frac{\\nabla\'\\cdot\\mathbf{F}(\\mathbf{r}\')}{|\\mathbf{r}-\\mathbf{r}\'|}d\\tau\' \\\\ \\mathbf{W}(\\mathbf{r}) &= \\frac{1}{4\\pi}\\int \\frac{\\nabla\'\\times\\mathbf{F}(\\mathbf{r}\')}{|\\mathbf{r}-\\mathbf{r}\'|}d\\tau\' \\end{aligned}}',
          context:
            'Setting $\\mathbf{F} = \\mathbf{E}$ recovers Coulomb’s potential $V$; setting $\\mathbf{F} = \\mathbf{B}$ recovers the Coulomb-gauge vector potential $\\mathbf{A}$.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Visual decomposition of a mixed electromagnetic field $\\mathbf{F}$ into the orthogonal sum of pure radial source field $-\\nabla U$ and pure closed-loop vortex field $\\nabla\\times\\mathbf{W}$.',
      diagram: {
        kind: 'em-math-helmholtz',
        caption:
          'Helmholtz theorem uniquely resolves any vanishing field into an irrotational source field −∇U plus a solenoidal curl field ∇×W.',
      },
    },
    workedExample: {
      title: 'Checking Irrotational + Solenoidal Orthogonality on a Bounded Torus',
      problem:
        'Suppose $\\mathbf{F} = -\\nabla U + \\nabla\\times\\mathbf{W}$ over a region $\\mathcal{V}$ where $U = 0$ on boundary $\\partial\\mathcal{V}$. Show that the cross-energy $\\int_{\\mathcal{V}} (-\\nabla U)\\cdot(\\nabla\\times\\mathbf{W})\\,d\\tau = 0$.',
      given: ['\\nabla\\cdot(\\nabla\\times\\mathbf{W}) = 0', 'U|_{\\partial\\mathcal{V}} = 0'],
      steps: [
        {
          explanation: 'Use the product rule $\\nabla\\cdot(U(\\nabla\\times\\mathbf{W})) = (\\nabla U)\\cdot(\\nabla\\times\\mathbf{W}) + U\\nabla\\cdot(\\nabla\\times\\mathbf{W})$.',
          math: '-(\\nabla U)\\cdot(\\nabla\\times\\mathbf{W}) = -\\nabla\\cdot(U(\\nabla\\times\\mathbf{W}))',
        },
        {
          explanation: 'Apply the Divergence Theorem and enforce boundary condition $U = 0$ on $\\partial\\mathcal{V}$.',
          math: '\\int_{\\mathcal{V}} (-\\nabla U)\\cdot(\\nabla\\times\\mathbf{W})\\,d\\tau = -\\oiint_{\\partial\\mathcal{V}} U(\\nabla\\times\\mathbf{W})\\cdot d\\mathbf{a} = 0',
        },
      ],
      answer: 'The irrotational and solenoidal sectors are strictly orthogonal in $L^2$ energy norm: $\\int |\\mathbf{F}|^2 d\\tau = \\int |\\mathbf{F}_{\\text{irr}}|^2 d\\tau + \\int |\\mathbf{F}_{\\text{sol}}|^2 d\\tau$.',
    },
    simulationId: 'em-math-helmholtz-bvp',
    checkYourUnderstanding: {
      prompt: 'If a smooth vector field F(r) decays to zero faster than 1/r² at infinity and has BOTH ∇ · F = 0 and ∇ × F = 0 everywhere in ℝ³, what must F equal?',
      options: [
        'F(r) ≡ 0 identically everywhere',
        'Any nonzero constant vector F₀',
        'A radiating transverse wave',
        'An inverse-square monopole field',
      ],
      correctIndex: 0,
      explanation:
        'By Helmholtz’s theorem, zero divergence makes $U = 0$, zero curl makes $\\mathbf{W} = \\mathbf{0}$, and decay at infinity eliminates constant harmonics, forcing $\\mathbf{F} \\equiv \\mathbf{0}$.',
    },
    keywords: ['helmholtz theorem', 'irrotational', 'solenoidal', 'scalar potential', 'vector potential'],
  },
  {
    id: 'em-math-bvp',
    chapterId: 'em-math-tools',
    order: 25,
    sectionNumber: '2.25',
    title: 'Boundary-value problems',
    shortDescription:
      'Formulate Dirichlet, Neumann, and Robin conductor conditions along with first/second uniqueness theorems across bounded electrostatic cavities.',
    conceptIntro:
      'In practical devices we rarely know the exact free surface charge distribution $\\sigma$ sitting on every metal electrode in advance—instead, we control their fixed voltages $V = V_i$ or total charges $Q_i$. Replacing unknown source integrals with differential equations constrained on enclosure boundaries defines an electrostatic boundary-value problem (BVP).',
    physicalInterpretation:
      'The Uniqueness Theorems make physical guesswork valid: if you construct ANY potential $V(\\mathbf{r})$ satisfying Poisson’s equation inside $\\mathcal{V}$ and matching the prescribed boundary voltages (Dirichlet) or normal electric fields (Neumann) on $\\partial\\mathcal{V}$, it is automatically the ONLY physical solution—justifying the Method of Images!',
    mathematicalFormulation: {
      summary:
        'Three canonical boundary conditions constrain elliptic PDEs uniquely up to an additive constant in pure Neumann problems.',
      equations: [
        {
          label: 'Dirichlet & Neumann Boundary Specifications',
          latex: '{\\small \\begin{aligned} V|_{\\partial\\mathcal{V}} &= f(\\mathbf{r}) &&\\text{(Dirichlet)} \\\\ \\frac{\\partial V}{\\partial n}\\bigg|_{\\partial\\mathcal{V}} &= -E_n = -\\frac{\\sigma}{\\varepsilon_0} &&\\text{(Neumann)} \\end{aligned}}',
          context:
            'Fixed conductor potentials prescribe Dirichlet conditions; fixed surface charge densities prescribe Neumann conditions.',
        },
        {
          label: 'Mixed (Robin) & Cavity Faraday Shielding',
          latex: '{\\small \\begin{aligned} \\alpha V + \\beta\\frac{\\partial V}{\\partial n} &= g(\\mathbf{r}) \\\\ V|_{\\partial\\mathcal{V}} = V_0 &\\implies V(\\mathbf{r}) \\equiv V_0\\text{ inside cavity} \\end{aligned}}',
          context:
            'A hollow grounded metal shell completely isolates its empty interior from exterior electrostatic fields.',
        },
      ],
    },
    visualExplanation: {
      description:
        'A rectangular metallic enclosure with fixed Dirichlet top potential $V = V_0$ and grounded walls $V = 0$, contrasting fixed-voltage Dirichlet plates against fixed-flux Neumann walls.',
      diagram: {
        kind: 'em-math-bvp',
        caption:
          'Dirichlet boundaries clamp potential V on metal walls while Neumann conditions fix normal flux ∂V/∂n across insulating gaps.',
      },
    },
    workedExample: {
      title: 'Faraday Shielding via the First Uniqueness Theorem',
      problem:
        'An irregularly shaped hollow metal conductor encloses a charge-free vacuum cavity ($\\rho = 0$) and is held at constant voltage $V_0 = 12\\text{ V}$. Prove $E = 0$ everywhere inside the cavity.',
      given: ['\\nabla^2 V = 0\\text{ inside }\\mathcal{V}', 'V|_{\\partial\\mathcal{V}} = 12\\text{ V}'],
      steps: [
        {
          explanation: 'Try the trivial constant function $V(\\mathbf{r}) = 12\\text{ V}$ throughout the cavity.',
          math: '\\nabla^2(12) = 0\\text{ inside}, \\qquad V|_{\\partial\\mathcal{V}} = 12\\text{ V on boundary}',
        },
        {
          explanation: 'Invoke the First Uniqueness Theorem and differentiate to find $\\mathbf{E}$.',
          math: 'V(\\mathbf{r}) \\equiv 12\\text{ V} \\implies \\mathbf{E} = -\\nabla(12) = \\mathbf{0}',
        },
      ],
      answer: '$\\mathbf{E} \\equiv \\mathbf{0}$ throughout the empty cavity, regardless of exterior charges or cavity shape.',
    },
    simulationId: 'em-math-helmholtz-bvp',
    checkYourUnderstanding: {
      prompt: 'Which type of boundary condition fixes the normal electric field E_n = −∂V/∂n (equivalent to fixing surface charge σ) on the bounding surface?',
      options: [
        'Neumann boundary condition',
        'Dirichlet boundary condition',
        'Cauchy initial condition',
        'Sommerfeld radiation condition',
      ],
      correctIndex: 0,
      explanation:
        'Dirichlet fixes $V$ on the boundary; Neumann fixes the normal derivative $\\partial V/\\partial n$ on the boundary.',
    },
    keywords: ['boundary-value problem', 'dirichlet', 'neumann', 'uniqueness theorem', 'faraday cage'],
  },
  {
    id: 'em-math-laplace-poisson',
    chapterId: 'em-math-tools',
    order: 26,
    sectionNumber: '2.26',
    title: 'Laplace and Poisson differential equations',
    shortDescription:
      'Solve Poisson’s equation ∇²V = −ρ/ε₀ and Laplace’s equation ∇²V = 0 via separation of variables, relaxation grids, and Green’s functions.',
    conceptIntro:
      'Combining $\\nabla\\cdot\\mathbf{E} = \\rho/\\varepsilon_0$ with $\\mathbf{E} = -\\nabla V$ collapses static electrodynamics into a single master second-order elliptic PDE: Poisson’s equation $\\nabla^2 V = -\\rho/\\varepsilon_0$, which reduces in charge-free space to Laplace’s equation $\\nabla^2 V = 0$. Mastering these two equations unlocks cavity fields, semiconductor depletion zones, and vacuum capacitance.',
    physicalInterpretation:
      'Because Laplace’s equation asserts the mean-value property—each grid point equals the average of its neighbors—iterative numerical relaxation (Jacobi / SOR) mirrors nature physically smoothing electrostatic potential until equilibrium holds.',
    mathematicalFormulation: {
      summary:
        'Analytical Fourier series separation and numerical 5-point finite-difference relaxation provide complementary tools for solving $\\nabla^2 V = -\\rho/\\varepsilon_0$.',
      equations: [
        {
          label: 'Poisson’s & Laplace’s Equations',
          latex: '{\\small \\begin{aligned} \\nabla^2 V &= -\\frac{\\rho}{\\varepsilon_0} &&\\text{(Poisson)} \\\\ \\nabla^2 V &= 0 &&\\text{(Laplace)} \\end{aligned}}',
          context:
            'Linearity allows decomposing Poisson problems into a particular free-space Coulomb integral plus a homogeneous Laplace solution matching boundaries.',
        },
        {
          label: '2D Finite-Difference Stencil & Separation Formula',
          latex: 'V_{i,j}^{\\text{eq}} = \\frac{1}{4}\\left(V_{i+1,j} + V_{i-1,j} + V_{i,j+1} + V_{i,j-1} + h^2\\frac{\\rho_{i,j}}{\\varepsilon_0}\\right)',
          context:
            'Center node equals neighbor average shifted upward by positive enclosed charge density $\\rho_{i,j}$.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Isopotential heatmap inside a grounded 2D metal box with a hot top lid $V = V_{\\text{top}}$, showing smooth harmonic decay under Laplace ($\\rho = 0$) vs. a bulging central potential peak under Poisson ($\\rho > 0$).',
      diagram: {
        kind: 'em-math-laplace-poisson',
        caption:
          'Laplace’s equation relaxes every interior node to its four-neighbor average, whereas positive charge ρ > 0 in Poisson’s equation raises a smooth interior dome.',
      },
    },
    workedExample: {
      title: '1D Finite-Difference Relaxation Inside a Charged Channel',
      problem:
        'Approximate potential at center node $x = L/2$ on a 3-point grid ($h = L/2$) with grounded endpoints $V(0) = 0$, $V(L) = 10\\text{ V}$, and source term $h^2 \\rho / \\varepsilon_0 = 4\\text{ V}$.',
      given: ['V_0 = 0\\text{ V}', 'V_2 = 10\\text{ V}', 'h^2\\rho_1/\\varepsilon_0 = 4\\text{ V}'],
      steps: [
        {
          explanation: 'Write the 1D central finite-difference stencil $(V_0 - 2V_1 + V_2)/h^2 = -\\rho_1/\\varepsilon_0$.',
          math: 'V_1 = \\frac{1}{2}\\left(V_0 + V_2 + h^2\\frac{\\rho_1}{\\varepsilon_0}\\right)',
        },
        {
          explanation: 'Substitute endpoint voltages and the source term.',
          math: 'V_1 = \\frac{1}{2}(0 + 10 + 4) = 7\\text{ V}',
        },
      ],
      answer: '$V(L/2) = 7\\text{ V}$ (2 V higher than the charge-free Laplace linear average of 5 V).',
    },
    simulationId: 'em-math-helmholtz-bvp',
    checkYourUnderstanding: {
      prompt: 'For a grounded 2D square box whose top plate is held at V = +10 V and contains zero interior charge (Laplace’s equation ∇²V = 0), what is the exact potential at the dead center of the square?',
      options: [
        '2.5 V, by fourfold rotational symmetry and harmonic superposition of the four walls',
        '5.0 V',
        '10.0 V',
        '0.0 V',
      ],
      correctIndex: 0,
      explanation:
        'If all four sides were held at $10\\text{ V}$, the center would sit at $10\\text{ V}$; by linearity and 4-fold symmetry, holding just one side at $10\\text{ V}$ gives $10/4 = 2.5\\text{ V}$ at the center.',
    },
    keywords: ['laplace equation', 'poisson equation', 'separation of variables', 'finite difference', 'relaxation'],
  },
];
