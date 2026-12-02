import type { TopicItem } from '../../../../types/physics';

export const COUPLED_OSCILLATIONS_TOPICS: TopicItem[] = [
  {
    id: 'co-coupled-oscillators',
    chapterId: 'coupled-oscillations',
    order: 1,
    sectionNumber: '20.1',
    title: 'Coupled oscillators',
    shortDescription:
      'When two or more oscillators interact through a shared spring, rod, or field, neither coordinate obeys an independent SHM equation.',
    conceptIntro:
      'Isolated oscillators vibrate at a single fixed frequency and never exchange energy with their surroundings. In real mechanical structures, molecules, bridges, and crystal lattices, each vibrating element pulls on its neighbors, producing coupled equations of motion where every mass’s acceleration depends on the positions of other masses.',
    physicalInterpretation:
      'Coupling introduces cross-terms such as $-k_c(x_1 - x_2)$ into Newton’s second law. Because energy continuously flows back and forth across the coupling element, generic initial displacements create intricate non-sinusoidal motions built out of underlying collective rhythms.',
    mathematicalFormulation: {
      summary:
        'A general $N$-degree-of-freedom coupled linear oscillator near stable equilibrium is governed by a symmetric potential energy quadratic form $U = \\frac{1}{2}\\mathbf{x}^T\\mathbf{K}\\mathbf{x}$ and kinetic energy $T = \\frac{1}{2}\\dot{\\mathbf{x}}^T\\mathbf{M}\\dot{\\mathbf{x}}$.',
      equations: [
        {
          label: 'Matrix Equation of Motion',
          latex: '\\mathbf{M}\\ddot{\\mathbf{x}} + \\mathbf{K}\\mathbf{x} = \\mathbf{0}',
          context: 'Symmetric mass matrix M and stiffness matrix K encode inertia and all restoring + coupling springs.',
        },
        {
          label: 'Total Conserved Mechanical Energy',
          latex: 'E = \\frac{1}{2}\\dot{\\mathbf{x}}^T\\mathbf{M}\\dot{\\mathbf{x}} + \\frac{1}{2}\\mathbf{x}^T\\mathbf{K}\\mathbf{x} = \\text{const}',
          context: 'While individual oscillators gain and lose energy, the coupled system conserves total E.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Two oscillating blocks exchange momentum and elastic energy through a central coupling spring $k_c$, turning two isolated coordinates into a single multi-body dynamical system.',
      diagram: {
        kind: 'co-coupled-oscillators',
        caption: 'Coupling spring k_c links x₁ and x₂ so force on each mass depends on relative stretch (x₂ − x₁).',
      },
    },
    workedExample: {
      title: 'Coupling Force on Two Displaced Masses',
      problem:
        'Two blocks on a frictionless track are joined by a central coupling spring of stiffness $k_c = 12\\text{ N/m}$. At one instant $x_1 = +0.15\\text{ m}$ and $x_2 = -0.05\\text{ m}$. Find the force exerted by the coupling spring on mass 1 and the elastic energy stored in that coupling spring.',
      given: ['k_c = 12\\text{ N/m}', 'x_1 = +0.15\\text{ m}', 'x_2 = -0.05\\text{ m}'],
      steps: [
        {
          explanation: 'Evaluate the coupling spring force on mass 1, $F_{c,1} = k_c(x_2 - x_1)$.',
          math: '\\begin{aligned} F_{c,1} &= 12(-0.05 - 0.15) \\\\ &= -2.4\\text{ N} \\end{aligned}',
        },
        {
          explanation: 'Compute the elastic energy stored in the compressed coupling spring.',
          math: '\\begin{aligned} U_c &= \\frac{1}{2}k_c(x_2 - x_1)^2 \\\\ &= \\frac{1}{2}(12)(-0.20)^2 = 0.24\\text{ J} \\end{aligned}',
        },
      ],
      answer: '$F_{c,1} = -2.4\\text{ N}$ (pulled left toward mass 2); $U_c = 0.24\\text{ J}$.',
    },
    simulationId: 'co-two-spring-modes',
    checkYourUnderstanding: {
      prompt: 'When is the coupling spring force between two identical oscillators instantaneously zero?',
      options: [
        'Whenever both masses have identical displacements (x₁ = x₂)',
        'Whenever both masses move at the same speed in opposite directions',
        'Only when both masses sit at the origin x₁ = x₂ = 0',
        'Never, unless k_c = 0',
      ],
      correctIndex: 0,
      explanation: 'The coupling spring force depends only on relative stretch (x₂ − x₁), so whenever x₁ = x₂ the central spring is unstretched and exerts zero force.',
    },
    keywords: ['coupled oscillators', 'coupling force', 'degrees of freedom', '20.1'],
  },
  {
    id: 'co-two-coupled',
    chapterId: 'coupled-oscillations',
    order: 2,
    sectionNumber: '20.2',
    title: 'Two coupled oscillators',
    shortDescription:
      'Symmetric two-mass systems reduce from two coupled second-order ODEs into decoupled harmonic motions via sum and difference variables.',
    conceptIntro:
      'The prototype for all coupled dynamics consists of two identical masses $m$ attached to rigid walls by outer springs $k$ and linked to each other by a central spring $k_c$. Applying Newton’s second law to each block creates a pair of coupled linear differential equations.',
    physicalInterpretation:
      'Notice the symmetry: adding the two equations cancels the internal coupling force $k_c(x_2 - x_1)$ because action equals reaction, while subtracting them doubles the restoring effect of the central spring.',
    mathematicalFormulation: {
      summary:
        'Writing $m\\ddot{x}_1 = -k x_1 + k_c(x_2 - x_1)$ and $m\\ddot{x}_2 = -k x_2 - k_c(x_2 - x_1)$ exhibits explicit cross-coupling.',
      equations: [
        {
          label: 'Coupled Equations of Motion',
          latex: '\\begin{aligned} m\\ddot{x}_1 &= -(k + k_c)x_1 + k_c x_2 \\\\ m\\ddot{x}_2 &= k_c x_1 - (k + k_c)x_2 \\end{aligned}',
          context: 'Each acceleration depends linearly on both x₁ and x₂.',
        },
        {
          label: 'Sum & Difference Decoupling',
          latex: '\\begin{aligned} \\ddot{x}_+ + \\frac{k}{m}x_+ &= 0, \\quad x_+ = x_1 + x_2 \\\\ \\ddot{x}_- + \\frac{k + 2k_c}{m}x_- &= 0, \\quad x_- = x_1 - x_2 \\end{aligned}',
          context: 'Linear combinations x₊ and x₋ satisfy independent single-oscillator equations.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Rewriting $(x_1, x_2)$ as sum $(x_1 + x_2)$ and difference $(x_1 - x_2)$ rotates the coordinate grid by $45^\\circ$, turning a coupled box into two independent oscillators.',
      diagram: {
        kind: 'co-two-coupled',
        caption: 'Symmetric sum/difference coordinates uncouple the identical two-oscillator system.',
      },
    },
    workedExample: {
      title: 'Two-Mass Symmetric Stiffness Calculation',
      problem:
        'Two identical $m = 2.0\\text{ kg}$ carts are connected to outer walls by $k = 18\\text{ N/m}$ springs and to each other by $k_c = 7.0\\text{ N/m}$. Calculate both natural frequencies $\\omega_1$ and $\\omega_2$.',
      given: ['m = 2.0\\text{ kg}', 'k = 18\\text{ N/m}', 'k_c = 7.0\\text{ N/m}'],
      steps: [
        {
          explanation: 'Compute the in-phase (sum) angular frequency $\\omega_1 = \\sqrt{k/m}$.',
          math: '\\begin{aligned} \\omega_1 &= \\sqrt{\\frac{18}{2.0}} = \\sqrt{9.0} \\\\ &= 3.00\\text{ rad/s} \\end{aligned}',
        },
        {
          explanation: 'Compute the out-of-phase (difference) angular frequency $\\omega_2 = \\sqrt{(k + 2k_c)/m}$.',
          math: '\\begin{aligned} \\omega_2 &= \\sqrt{\\frac{18 + 2(7.0)}{2.0}} = \\sqrt{16.0} \\\\ &= 4.00\\text{ rad/s} \\end{aligned}',
        },
      ],
      answer: '$\\omega_1 = 3.00\\text{ rad/s}$ and $\\omega_2 = 4.00\\text{ rad/s}$.',
    },
    simulationId: 'co-two-spring-modes',
    checkYourUnderstanding: {
      prompt: 'In the identical two-oscillator system, why is k_c multiplied by 2 in the difference frequency ω₂ = √((k + 2k_c)/m)?',
      options: [
        'When x₁ = −x₂, the central spring is stretched or compressed by 2x₁ and pulls on each mass with −2k_c x₁',
        'There are two coupling springs in series',
        'Each mass shares half the kinetic energy',
        'Outer springs double in stiffness under antisymmetric motion',
      ],
      correctIndex: 0,
      explanation: 'Opposite displacements (x₂ = −x₁) stretch the coupling spring by x₂ − x₁ = −2x₁, giving force −2k_c x₁ on mass 1.',
    },
    keywords: ['two coupled oscillators', 'sum and difference', 'decoupling', '20.2'],
  },
  {
    id: 'co-normal-coords',
    chapterId: 'coupled-oscillations',
    order: 3,
    sectionNumber: '20.3',
    title: 'Normal coordinates',
    shortDescription:
      'Normal coordinates qᵢ(t) diagonalize both kinetic and potential energy simultaneously so every modal variable evolves independently.',
    conceptIntro:
      'While physical positions $x_1(t)$ and $x_2(t)$ look tangled whenever multiple modes coexist, linear combinations called normal coordinates $q_1(t), q_2(t), \\dots, q_N(t)$ restore total simplicity: each $q_i(t)$ oscillates purely sinusoidally at a single frequency $\\omega_i$ without ever interacting with $q_j(t)$.',
    physicalInterpretation:
      'Mathematically, switching from $\\mathbf{x}$ to normal coordinates $\\mathbf{q}$ performs a principal-axis rotation (weighted by $\\mathbf{M}^{1/2}$) that turns both $T$ and $U$ into pure sums of squares with zero cross-terms.',
    mathematicalFormulation: {
      summary:
        'Using the $M$-orthonormal modal matrix $\\mathbf{V} = [\\mathbf{v}_1 \\; \\mathbf{v}_2]$, physical displacements expand as $\\mathbf{x}(t) = \\mathbf{V}\\mathbf{q}(t)$ while modal projections extract $\\mathbf{q}(t) = \\mathbf{V}^T\\mathbf{M}\\mathbf{x}(t)$.',
      equations: [
        {
          label: 'Normal Coordinate Transformation',
          latex: '\\begin{aligned} \\mathbf{x}(t) &= \\sum_{i=1}^N q_i(t)\\mathbf{v}_i \\\\ q_i(t) &= \\mathbf{v}_i^T\\mathbf{M}\\mathbf{x}(t) \\end{aligned}',
          context: 'Initial conditions project cleanly onto each independent modal amplitude and phase.',
        },
        {
          label: 'Decoupled Energy & Modal ODE',
          latex: '\\begin{aligned} \\ddot{q}_i + \\omega_i^2 q_i &= 0 \\\\ E &= \\sum_{i=1}^N \\frac{1}{2}\\left(\\dot{q}_i^2 + \\omega_i^2 q_i^2\\right) \\end{aligned}',
          context: 'Total energy splits cleanly into conserved mode energies E₁ + E₂ + … with zero cross-coupling.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Plotted in $(x_1, x_2)$ space, general motion traces a Lissajous-like ribbon inside a tilted rectangle whose axes are precisely the normal coordinate directions $q_1$ and $q_2$.',
      diagram: {
        kind: 'co-normal-coords',
        caption: 'Normal coordinates (q₁, q₂) align with the principal axes of the coupled potential energy ellipses.',
      },
    },
    workedExample: {
      title: 'Projecting Initial Displacements onto Normal Coordinates',
      problem:
        'For identical $1.0\\text{ kg}$ oscillators, normalized mode vectors are $\\mathbf{v}_1 = \\frac{1}{\\sqrt{2}}(1, 1)^T$ and $\\mathbf{v}_2 = \\frac{1}{\\sqrt{2}}(1, -1)^T$. If $x_1(0) = 0.40\\text{ m}$ and $x_2(0) = 0.20\\text{ m}$ from rest, find $q_1(0)$ and $q_2(0)$.',
      given: ['m = 1.0\\text{ kg}', 'x_1(0) = 0.40\\text{ m}', 'x_2(0) = 0.20\\text{ m}'],
      steps: [
        {
          explanation: 'Project onto mode 1 via $q_1(0) = \\mathbf{v}_1^T\\mathbf{M}\\mathbf{x}(0)$.',
          math: '\\begin{aligned} q_1(0) &= \\frac{1}{\\sqrt{2}}(0.40 + 0.20) \\\\ &= \\frac{0.60}{\\sqrt{2}} \\approx 0.424\\text{ kg}^{1/2}\\!\\cdot\\text{m} \\end{aligned}',
        },
        {
          explanation: 'Project onto mode 2 via $q_2(0) = \\mathbf{v}_2^T\\mathbf{M}\\mathbf{x}(0)$.',
          math: '\\begin{aligned} q_2(0) &= \\frac{1}{\\sqrt{2}}(0.40 - 0.20) \\\\ &= \\frac{0.20}{\\sqrt{2}} \\approx 0.141\\text{ kg}^{1/2}\\!\\cdot\\text{m} \\end{aligned}',
        },
      ],
      answer: '$q_1(0) \\approx 0.424\\text{ kg}^{1/2}\\!\\cdot\\text{m}$, $q_2(0) \\approx 0.141\\text{ kg}^{1/2}\\!\\cdot\\text{m}$.',
    },
    simulationId: 'co-two-spring-modes',
    checkYourUnderstanding: {
      prompt: 'If a coupled system is initialized with q₂(0) = 0 and q̇₂(0) = 0, what happens to q₂(t) at later times?',
      options: [
        'It remains identically zero for all t because normal coordinates are completely uncoupled',
        'It grows gradually as energy leaks from mode 1 into mode 2',
        'It oscillates at (ω₁ + ω₂)/2',
        'It decays exponentially to zero',
      ],
      correctIndex: 0,
      explanation: 'Because q̈₂ + ω₂² q₂ = 0 is completely independent of q₁, an unexcited normal coordinate stays zero forever.',
    },
    keywords: ['normal coordinates', 'diagonalization', 'modal projection', '20.3'],
  },
  {
    id: 'co-normal-modes',
    chapterId: 'coupled-oscillations',
    order: 4,
    sectionNumber: '20.4',
    title: 'Normal modes',
    shortDescription:
      'A normal mode is a collective synchronous pattern where all particles oscillate at the same single frequency and pass through equilibrium simultaneously.',
    conceptIntro:
      'Among all complicated motions a coupled system can execute, certain special initial configurations stand out: every particle vibrates harmonically with the exact same frequency $\\omega_i$ and fixed relative amplitude ratio, crossing zero and reaching turning points in unison. These fundamental patterns are the normal modes.',
    physicalInterpretation:
      'In a symmetric two-mass system, Mode 1 (in-phase) moves both masses together so the coupling spring stays relaxed, whereas Mode 2 (antisymmetric) moves them symmetrically in opposite directions about a stationary midpoint node.',
    mathematicalFormulation: {
      summary:
        'Substituting the single-frequency ansatz $\\mathbf{x}(t) = \\operatorname{Re}(\\mathbf{a}\\,e^{i\\omega t})$ defines a spatial mode vector $\\mathbf{a}$ whose amplitude ratios remain time-invariant.',
      equations: [
        {
          label: 'Normal-Mode Motion Ansatz',
          latex: '\\mathbf{x}^{(n)}(t) = C_n\\,\\mathbf{v}_n\\cos(\\omega_n t + \\phi_n)',
          context: 'All coordinates share the same time factor cos(ωₙt + φₙ) and keep fixed ratio x_j / x_k = v_nj / v_nk.',
        },
        {
          label: 'General Superposition Theorem',
          latex: '\\mathbf{x}(t) = \\sum_{n=1}^N C_n\\,\\mathbf{v}_n\\cos(\\omega_n t + \\phi_n)',
          context: 'Any free oscillation of an N-DOF linear system is a unique weighted sum of its N normal modes.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Mode 1 keeps both blocks moving parallel with equal sign $(+1, +1)$, while Mode 2 drives them symmetrically out of phase $(+1, -1)$ around a stationary central node.',
      diagram: {
        kind: 'co-normal-modes',
        caption: 'Symmetric (in-phase) and antisymmetric (out-of-phase) normal mode profiles of a 2-mass system.',
      },
    },
    workedExample: {
      title: 'Checking Pure Normal-Mode Excitation',
      problem:
        'Two identical coupled oscillators have symmetric mode $\\mathbf{v}_1 \\propto (1, 1)$ at $\\omega_1 = 2.0\\text{ rad/s}$ and antisymmetric mode $\\mathbf{v}_2 \\propto (1, -1)$ at $\\omega_2 = 5.0\\text{ rad/s}$. They are released from rest with $x_1(0) = +0.12\\text{ m}$ and $x_2(0) = -0.12\\text{ m}$. Write $x_1(t)$ and $x_2(t)$.',
      given: ['x_1(0) = +0.12\\text{ m}', 'x_2(0) = -0.12\\text{ m}', '\\omega_2 = 5.0\\text{ rad/s}'],
      steps: [
        {
          explanation: 'Verify that $(0.12, -0.12) = 0.12(1, -1)$ is purely parallel to Mode 2, so Mode 1 amplitude is zero.',
          math: '\\begin{aligned} C_1 &= \\frac{x_1(0) + x_2(0)}{2} = 0 \\\\ C_2 &= \\frac{x_1(0) - x_2(0)}{2} = 0.12\\text{ m} \\end{aligned}',
        },
        {
          explanation: 'Insert $C_2$ and $\\omega_2$ into the pure-mode harmonic time evolution.',
          math: '\\begin{aligned} x_1(t) &= 0.12\\cos(5.0t)\\text{ m} \\\\ x_2(t) &= -0.12\\cos(5.0t)\\text{ m} \\end{aligned}',
        },
      ],
      answer: '$x_1(t) = 0.12\\cos(5.0t)\\text{ m}$ and $x_2(t) = -0.12\\cos(5.0t)\\text{ m}$ (pure Mode 2).',
    },
    simulationId: 'co-two-spring-modes',
    checkYourUnderstanding: {
      prompt: 'Which statement holds true when a coupled system oscillates purely in a single normal mode?',
      options: [
        'Every mass oscillates at the same frequency and reaches equilibrium at the exact same instant',
        'Every mass has identical oscillation amplitude regardless of mass asymmetry',
        'Energy transfers completely from mass 1 to mass 2 every half cycle',
        'The coupling spring stays unstretched in every normal mode',
      ],
      correctIndex: 0,
      explanation: 'In a pure normal mode all particles share one harmonic time factor cos(ωₙt + φₙ), passing through zero simultaneously.',
    },
    keywords: ['normal modes', 'in-phase', 'antisymmetric', 'superposition', '20.4'],
  },
  {
    id: 'co-normal-frequencies',
    chapterId: 'coupled-oscillations',
    order: 5,
    sectionNumber: '20.5',
    title: 'Normal frequencies',
    shortDescription:
      'Normal frequencies ωₙ are set by the characteristic determinant det(K − ω²M) = 0, always ordering nodes from lowest to highest frequency.',
    conceptIntro:
      'Why does Mode 2 always vibrate faster than Mode 1? Because stretching the coupling spring adds extra restoring stiffness! Solving the characteristic equation gives the exact discrete spectrum of normal frequencies $\\omega_1 < \\omega_2 < \\dots < \\omega_N$.',
    physicalInterpretation:
      'As coupling stiffness $k_c$ increases from zero, originally equal frequencies split apart (“level repulsion”). Higher-frequency modes deform more internal springs and exhibit more spatial sign flips (nodes) between adjacent masses.',
    mathematicalFormulation: {
      summary:
        'Requiring nontrivial solutions $\\mathbf{a} \\ne \\mathbf{0}$ to $(\\mathbf{K} - \\omega^2\\mathbf{M})\\mathbf{a} = \\mathbf{0}$ forces the secular determinant to vanish.',
      equations: [
        {
          label: 'Secular (Characteristic) Equation',
          latex: '\\det(\\mathbf{K} - \\omega^2\\mathbf{M}) = 0',
          context: 'An N × N determinant yields an Nth-degree polynomial in λ = ω² with real positive roots.',
        },
        {
          label: 'General 2-DOF Frequency Formula',
          latex: '\\begin{aligned} \\omega_{1,2}^2 &= \\frac{1}{2}\\left(\\frac{k_1+k_c}{m_1} + \\frac{k_2+k_c}{m_2}\\right) \\\\ &\\quad \\mp \\frac{1}{2}\\sqrt{\\left(\\frac{k_1+k_c}{m_1} - \\frac{k_2+k_c}{m_2}\\right)^2 + \\frac{4k_c^2}{m_1 m_2}} \\end{aligned}',
          context: 'Notice that increasing coupling k_c lowers ω₁ relative to the higher branch ω₂, widening the gap.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Plotting normal frequencies $\\omega_1$ and $\\omega_2$ versus coupling $k_c$ shows the symmetric mode staying flat (for equal outer springs) while the antisymmetric branch climbs steadily as $\\sqrt{(k + 2k_c)/m}$.',
      diagram: {
        kind: 'co-normal-frequencies',
        caption: 'Mode splitting: stronger coupling k_c pushes ω₂ higher above ω₁.',
      },
    },
    workedExample: {
      title: 'Normal Frequencies of Unequal Coupled Masses',
      problem:
        'Two masses $m_1 = 1.0\\text{ kg}$ and $m_2 = 2.0\\text{ kg}$ have outer springs $k_1 = 10\\text{ N/m}$, $k_2 = 20\\text{ N/m}$, and coupling spring $k_c = 10\\text{ N/m}$. Solve $\\det(\\mathbf{K} - \\omega^2\\mathbf{M}) = 0$ for $\\omega_1^2$ and $\\omega_2^2$.',
      given: ['m_1 = 1.0\\text{ kg},\\; m_2 = 2.0\\text{ kg}', 'k_1 = 10,\\; k_2 = 20,\\; k_c = 10\\text{ N/m}'],
      steps: [
        {
          explanation: 'Compute diagonal entries of $\\mathbf{M}^{-1}\\mathbf{K}$: $a = (10+10)/1 = 20$ and $d = (20+10)/2 = 15$, and coupling term $4bc = 4k_c^2/(m_1 m_2) = 400/2 = 200$.',
          math: '\\begin{aligned} \\omega_{1,2}^2 &= \\frac{20 + 15 \\mp \\sqrt{(20 - 15)^2 + 200}}{2} \\\\ &= \\frac{35 \\mp \\sqrt{225}}{2} = \\frac{35 \\mp 15}{2} \\end{aligned}',
        },
        {
          explanation: 'Extract both eigenvalues and square roots.',
          math: '\\begin{aligned} \\omega_1^2 &= 10\\text{ s}^{-2} \\implies \\omega_1 \\approx 3.16\\text{ rad/s} \\\\ \\omega_2^2 &= 25\\text{ s}^{-2} \\implies \\omega_2 = 5.00\\text{ rad/s} \\end{aligned}',
        },
      ],
      answer: '$\\omega_1 = \\sqrt{10} \\approx 3.16\\text{ rad/s}$ and $\\omega_2 = 5.00\\text{ rad/s}$.',
    },
    simulationId: 'co-two-spring-modes',
    checkYourUnderstanding: {
      prompt: 'What physical rule generally pairs normal mode frequencies with spatial nodes?',
      options: [
        'Higher normal frequency modes exhibit more spatial nodes (adjacent opposite motions) because they stretch internal springs more',
        'The highest frequency mode always has zero nodes',
        'All normal modes share the exact same number of nodes',
        'Frequency decreases as more internal springs are compressed',
      ],
      correctIndex: 0,
      explanation: 'More sign flips between neighboring oscillators squeeze the coupling springs harder, increasing potential energy per unit amplitude and raising ω.',
    },
    keywords: ['normal frequencies', 'characteristic equation', 'mode splitting', '20.5'],
  },
  {
    id: 'co-eigenvalue',
    chapterId: 'coupled-oscillations',
    order: 6,
    sectionNumber: '20.6',
    title: 'Eigenvalue formulation',
    shortDescription:
      'Formulating coupled dynamics as K v = ω² M v converts differential equations into linear algebra with guaranteed real non-negative eigenvalues.',
    conceptIntro:
      'As soon as masses or outer springs differ—or when three, four, or fifty oscillators interact—guessing sum and difference coordinates fails. Linear algebra solves any coupled system systematically through the generalized eigenvalue problem.',
    physicalInterpretation:
      'Pre-multiplying by $\\mathbf{M}^{-1}$ turns $\\mathbf{K}\\mathbf{v} = \\omega^2\\mathbf{M}\\mathbf{v}$ into the standard dynamical matrix eigenvalue problem $\\mathbf{D}\\mathbf{v} = \\lambda\\mathbf{v}$ with $\\mathbf{D} = \\mathbf{M}^{-1}\\mathbf{K}$ and $\\lambda = \\omega^2$. Because $\\mathbf{M}$ is positive definite and $\\mathbf{K}$ is symmetric, every eigenvalue $\\lambda_i$ is real.',
    mathematicalFormulation: {
      summary:
        'Using mass-weighted coordinates $\\tilde{\\mathbf{x}} = \\mathbf{M}^{1/2}\\mathbf{x}$ transforms the generalized problem into a manifestly symmetric standard eigenvalue problem $\\tilde{\\mathbf{K}}\\tilde{\\mathbf{v}} = \\omega^2\\tilde{\\mathbf{v}}$.',
      equations: [
        {
          label: 'Generalized & Dynamical Matrix Eigenproblem',
          latex: '\\mathbf{K}\\mathbf{v}_n = \\omega_n^2\\mathbf{M}\\mathbf{v}_n \\iff (\\mathbf{M}^{-1}\\mathbf{K})\\mathbf{v}_n = \\omega_n^2\\mathbf{v}_n',
          context: 'Each eigenvector vₙ specifies the exact spatial shape of the nth normal mode.',
        },
        {
          label: 'Symmetric Mass-Weighted Form',
          latex: '\\tilde{\\mathbf{K}} = \\mathbf{M}^{-1/2}\\mathbf{K}\\mathbf{M}^{-1/2}, \\qquad \\tilde{\\mathbf{K}}\\tilde{\\mathbf{v}}_n = \\omega_n^2\\tilde{\\mathbf{v}}_n',
          context: 'Symmetry of K̃ guarantees real eigenvalues and mutually orthogonal mass-weighted eigenvectors.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Matrix $\\mathbf{D} = \\mathbf{M}^{-1}\\mathbf{K}$ stretches general vectors, leaving only the two special eigenvector rays $\\mathbf{v}_1$ and $\\mathbf{v}_2$ unchanged in direction (scaled by $\\omega_1^2$ and $\\omega_2^2$).',
      diagram: {
        kind: 'co-eigenvalue',
        caption: 'Eigenvectors v₁ and v₂ are invariant directions of the dynamical matrix D = M⁻¹K.',
      },
    },
    workedExample: {
      title: 'Finding Eigenvector Amplitude Ratio from (K − ω²M)v = 0',
      problem:
        'Using the asymmetric system from Section 20.5 ($m_1 = 1\\text{ kg}, m_2 = 2\\text{ kg}, k_1 = 10, k_2 = 20, k_c = 10\\text{ N/m}$), find the amplitude ratio $v_2 / v_1$ for the lower mode $\\omega_1^2 = 10\\text{ s}^{-2}$.',
      given: ['\\mathbf{K} = \\begin{pmatrix} 20 & -10 \\\\ -10 & 30 \\end{pmatrix}', '\\mathbf{M} = \\operatorname{diag}(1, 2)', '\\omega_1^2 = 10\\text{ s}^{-2}'],
      steps: [
        {
          explanation: 'Write the first row of $(\\mathbf{K} - \\omega_1^2\\mathbf{M})\\mathbf{v}_1 = \\mathbf{0}$.',
          math: '\\begin{aligned} (20 - 10\\cdot 1)v_{1,1} - 10v_{1,2} &= 0 \\\\ 10v_{1,1} - 10v_{1,2} &= 0 \\end{aligned}',
        },
        {
          explanation: 'Solve for the displacement ratio $v_{1,2}/v_{1,1}$ (both move together with equal amplitude!).',
          math: '\\frac{v_{1,2}}{v_{1,1}} = +1.00',
        },
      ],
      answer: 'For $\\omega_1^2 = 10\\text{ s}^{-2}$, $\\mathbf{v}_1 \\propto (1, 1)^T$ (ratio $+1.00$).',
    },
    simulationId: 'co-eigen-orthogonality',
    checkYourUnderstanding: {
      prompt: 'Why is an eigenvalue λ = ω² guaranteed to be non-negative (λ ≥ 0) when a coupled system oscillates around a stable potential minimum?',
      options: [
        'Because K is positive semi-definite (vᵀKv ≥ 0) and M is strictly positive definite (vᵀMv > 0)',
        'Because coupling stiffness k_c is always larger than outer stiffness k',
        'Because M⁻¹K is always an antisymmetric matrix',
        'Because initial velocities are taken to be zero',
      ],
      correctIndex: 0,
      explanation: 'Taking the Rayleigh quotient gives ω² = (vᵀKv)/(vᵀMv); kinetic inertia vᵀMv > 0 and stability U = ½vᵀKv ≥ 0 guarantee ω² ≥ 0.',
    },
    keywords: ['eigenvalue formulation', 'eigenvector', 'dynamical matrix', '20.6'],
  },
  {
    id: 'co-orthogonality',
    chapterId: 'coupled-oscillations',
    order: 7,
    sectionNumber: '20.7',
    title: 'Mode orthogonality',
    shortDescription:
      'Normal modes with distinct frequencies are orthogonal with respect to both the mass matrix M and stiffness matrix K, decoupling energy and initial projections.',
    conceptIntro:
      'In an asymmetric system where $m_1 \\ne m_2$, the eigenvectors $\\mathbf{v}_1$ and $\\mathbf{v}_2$ are NOT perpendicular under the ordinary Euclidean dot product $\\mathbf{v}_1 \\cdot \\mathbf{v}_2 \\ne 0$. Instead, physics uses the kinetic-energy mass metric: eigenvectors are mutually $M$-orthogonal!',
    physicalInterpretation:
      'Mass-weighted orthogonality $\\mathbf{v}_1^T\\mathbf{M}\\mathbf{v}_2 = 0$ ensures that kinetic energy contains no cross-velocity product $\\dot{q}_1\\dot{q}_2$, and stiffness orthogonality $\\mathbf{v}_1^T\\mathbf{K}\\mathbf{v}_2 = 0$ ensures potential energy has no cross-displacement term $q_1 q_2$.',
    mathematicalFormulation: {
      summary:
        'Subtracting $\\mathbf{v}_j^T\\mathbf{K}\\mathbf{v}_i = \\omega_i^2\\mathbf{v}_j^T\\mathbf{M}\\mathbf{v}_i$ from the transposed identity with $i \\leftrightarrow j$ proves orthogonality whenever $\\omega_i^2 \\ne \\omega_j^2$.',
      equations: [
        {
          label: 'Proof of M- & K-Orthogonality',
          latex: '(\\omega_i^2 - \\omega_j^2)\\,\\mathbf{v}_j^T\\mathbf{M}\\mathbf{v}_i = 0 \\implies \\mathbf{v}_j^T\\mathbf{M}\\mathbf{v}_i = 0 \\;(\\omega_i \\ne \\omega_j)',
          context: 'For distinct eigenvalues, eigenvectors are M-orthogonal and automatically K-orthogonal as well.',
        },
        {
          label: 'Orthonormalization Convention',
          latex: '\\mathbf{v}_i^T\\mathbf{M}\\mathbf{v}_j = \\delta_{ij}, \\qquad \\mathbf{v}_i^T\\mathbf{K}\\mathbf{v}_j = \\omega_i^2\\delta_{ij}',
          context: 'Normalizing eigenvectors by M lets us extract qᵢ = vᵢᵀ M x directly without inverting a matrix.',
        },
      ],
    },
    visualExplanation: {
      description:
        'While Euclidean angle between $\\mathbf{v}_1$ and $\\mathbf{v}_2$ tilts away from $90^\\circ$ whenever $m_1 \\ne m_2$, scaling axes by $\\sqrt{m_1}$ and $\\sqrt{m_2}$ restores an exact right angle.',
      diagram: {
        kind: 'co-orthogonality',
        caption: 'Asymmetric modes tilt in (x₁, x₂) space yet become strictly perpendicular in mass-weighted (√m₁ x₁, √m₂ x₂) space.',
      },
    },
    workedExample: {
      title: 'Verifying M-Orthogonality of Asymmetric Modes',
      problem:
        'In the $m_1 = 1\\text{ kg}$, $m_2 = 2\\text{ kg}$ example, Mode 1 is $\\mathbf{v}_1 \\propto (1, 1)^T$ and Mode 2 ($\\omega_2^2 = 25$) satisfies $(20-25)v_{2,1} - 10v_{2,2} = 0$, giving $\\mathbf{v}_2 \\propto (2, -1)^T$. Verify $\\mathbf{v}_1^T\\mathbf{M}\\mathbf{v}_2 = 0$ and normalize $\\mathbf{v}_1$.',
      given: ['\\mathbf{M} = \\operatorname{diag}(1, 2)', '\\mathbf{u}_1 = (1, 1)^T', '\\mathbf{u}_2 = (2, -1)^T'],
      steps: [
        {
          explanation: 'Check the $M$-weighted inner product $\\mathbf{u}_1^T\\mathbf{M}\\mathbf{u}_2$.',
          math: '\\begin{aligned} \\mathbf{u}_1^T\\mathbf{M}\\mathbf{u}_2 &= 1(1)(2) + 2(1)(-1) \\\\ &= 2 - 2 = 0 \\end{aligned}',
        },
        {
          explanation: 'Notice ordinary Euclidean $\\mathbf{u}_1 \\cdot \\mathbf{u}_2 = 2 - 1 = 1 \\ne 0$. Normalize $\\mathbf{u}_1$ via $\\mathbf{u}_1^T\\mathbf{M}\\mathbf{u}_1 = 1 + 2 = 3$.',
          math: '\\mathbf{v}_1 = \\frac{1}{\\sqrt{3}}\\begin{pmatrix} 1 \\\\ 1 \\end{pmatrix}',
        },
      ],
      answer: '$\\mathbf{u}_1^T\\mathbf{M}\\mathbf{u}_2 = 0$ identically; normalized $\\mathbf{v}_1 = \\frac{1}{\\sqrt{3}}(1, 1)^T$.',
    },
    simulationId: 'co-eigen-orthogonality',
    checkYourUnderstanding: {
      prompt: 'For two coupled oscillators with unequal masses m₁ ≠ m₂ and distinct frequencies ω₁ ≠ ω₂, which inner product vanishes?',
      options: [
        'm₁ v₁,₁ v₂,₁ + m₂ v₁,₂ v₂,₂ = 0 (M-inner product)',
        'v₁,₁ v₂,₁ + v₁,₂ v₂,₂ = 0 (unweighted Euclidean dot product)',
        'v₁,₁/m₁ + v₂,₂/m₂ = 0',
        'Neither product vanishes when m₁ ≠ m₂',
      ],
      correctIndex: 0,
      explanation: 'Symmetric generalized eigenvectors satisfy v₁ᵀ M v₂ = m₁ v₁,₁ v₂,₁ + m₂ v₁,₂ v₂,₂ = 0, not the unweighted dot product.',
    },
    keywords: ['mode orthogonality', 'M-orthogonal', 'mass-weighted', '20.7'],
  },
  {
    id: 'co-coupled-pendulums',
    chapterId: 'coupled-oscillations',
    order: 8,
    sectionNumber: '20.8',
    title: 'Coupled pendulums',
    shortDescription:
      'Two equal pendulums linked by a horizontal spring exhibit an unshifted gravitational mode ω₁ = √(g/L) and a spring-stiffened antisymmetric mode.',
    conceptIntro:
      'Coupled pendulums provide one of physics’ clearest tabletop demonstrations of normal modes and energy exchange. Two bobs of mass $m$ hang from equal strings of length $L$ while a light spring $k_c$ bridges them at distance $\\ell_c$ below the pivots.',
    physicalInterpretation:
      'In the in-phase mode, both pendulums swing side by side at the same angle $\\theta_1 = \\theta_2$, leaving the spring slack so gravity alone supplies $\\omega_1 = \\sqrt{g/L}$. In the out-of-phase mode, opposite angles $\\theta_1 = -\\theta_2$ compress and stretch the spring by $2\\ell_c\\theta_1$, adding an elastic restoring torque $2k_c\\ell_c^2\\theta_1$.',
    mathematicalFormulation: {
      summary:
        'For small angles $\\theta_1, \\theta_2 \\ll 1$, balancing gravitational and spring torques about the pivots gives two symmetric coupled angular equations.',
      equations: [
        {
          label: 'Small-Angle Coupled Pendulum Equations',
          latex: '\\begin{aligned} mL^2\\ddot{\\theta}_1 &= -mgL\\theta_1 + k_c\\ell_c^2(\\theta_2 - \\theta_1) \\\\ mL^2\\ddot{\\theta}_2 &= -mgL\\theta_2 - k_c\\ell_c^2(\\theta_2 - \\theta_1) \\end{aligned}',
          context: 'Attaching the spring at fraction ℓ_c/L scales the effective coupling by (ℓ_c/L)².',
        },
        {
          label: 'Normal Mode Frequencies',
          latex: '\\begin{aligned} \\omega_1 &= \\sqrt{\\frac{g}{L}} \\\\ \\omega_2 &= \\sqrt{\\frac{g}{L} + \\frac{2k_c}{m}\\left(\\frac{\\ell_c}{L}\\right)^2} \\end{aligned}',
          context: 'When attached at the bobs (ℓ_c = L), ω₂² = g/L + 2k_c/m.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Changing attachment height $\\ell_c$ from pivot toward the bob adjusts the spring lever arm, keeping $\\omega_1$ fixed at $\\sqrt{g/L}$ while tuning the splitting $\\omega_2 - \\omega_1$.',
      diagram: {
        kind: 'co-coupled-pendulums',
        caption: 'Two equal pendulums coupled at height ℓ_c below the ceiling pivots.',
      },
    },
    workedExample: {
      title: 'Coupled Pendulum Normal Frequencies at Half-Length Attachment',
      problem:
        'Two $m = 1.0\\text{ kg}$ pendulums of length $L = 2.45\\text{ m}$ ($g = 9.8\\text{ m/s}^2$) are joined by a $k_c = 10\\text{ N/m}$ spring attached halfway down at $\\ell_c = L/2$. Find $\\omega_1$ and $\\omega_2$.',
      given: ['m = 1.0\\text{ kg}', 'g/L = 9.8 / 2.45 = 4.0\\text{ s}^{-2}', 'k_c = 10\\text{ N/m},\\; \\ell_c/L = 0.5'],
      steps: [
        {
          explanation: 'Evaluate the gravitational in-phase frequency $\\omega_1 = \\sqrt{g/L}$.',
          math: '\\omega_1 = \\sqrt{4.0} = 2.00\\text{ rad/s}',
        },
        {
          explanation: 'Evaluate $\\omega_2$ with torque lever factor $(\\ell_c/L)^2 = 0.25$.',
          math: '\\begin{aligned} \\omega_2 &= \\sqrt{4.0 + \\frac{2(10)}{1.0}(0.5)^2} \\\\ &= \\sqrt{4.0 + 5.0} = 3.00\\text{ rad/s} \\end{aligned}',
        },
      ],
      answer: '$\\omega_1 = 2.00\\text{ rad/s}$ and $\\omega_2 = 3.00\\text{ rad/s}$.',
    },
    simulationId: 'co-eigen-orthogonality',
    checkYourUnderstanding: {
      prompt: 'Moving the coupling spring from the bobs (ℓ_c = L) up to half the pendulum length (ℓ_c = L/2) changes the spring contribution to ω₂² by what factor?',
      options: ['1/4 (reduces by a factor of 4)', '1/2', '2', 'No change'],
      correctIndex: 0,
      explanation: 'Both displacement at the attachment point and torque lever arm scale with ℓ_c/L, so the spring stiffness term scales as (ℓ_c/L)² = (1/2)² = 1/4.',
    },
    keywords: ['coupled pendulums', 'attachment height', 'in-phase frequency', '20.8'],
  },
  {
    id: 'co-coupled-springs',
    chapterId: 'coupled-oscillations',
    order: 9,
    sectionNumber: '20.9',
    title: 'Coupled spring systems',
    shortDescription:
      'Linear spring-mass networks construct symmetric stiffness matrices whose diagonal entries sum all attached springs and off-diagonal entries record shared links.',
    conceptIntro:
      'From two-mass wall-to-wall chains and free-free diatomic molecules to vertical multi-mass hangers, linear spring-mass networks form the backbone of vibrational mechanics. Inspecting the spring topology immediately builds the stiffness matrix $\\mathbf{K}$ without guessing.',
    physicalInterpretation:
      'Notice the universal assembly rule: diagonal entry $K_{ii}$ equals the sum of stiffnesses of every spring touching mass $i$, while off-diagonal entry $K_{ij} = -k_{ij}$ equals minus the stiffness directly bridging mass $i$ and mass $j$. If outer walls are absent ($k_1 = k_2 = 0$, like a diatomic molecule), a zero-frequency translation mode $\\omega_1 = 0$ appears alongside an internal stretch mode $\\omega_2 = \\sqrt{k_c/\\mu}$.',
    mathematicalFormulation: {
      summary:
        'Boundary conditions distinguish fixed-wall oscillators from free-end molecular vibrations governed by reduced mass $\\mu$.',
      equations: [
        {
          label: 'General Spring Stiffness Matrix Rule',
          latex: '\\mathbf{K} = \\begin{pmatrix} k_1 + k_c & -k_c \\\\ -k_c & k_2 + k_c \\end{pmatrix}',
          context: 'Diagonal terms add anchored + coupling springs; off-diagonal terms equal −k_c.',
        },
        {
          label: 'Free-Free Diatomic Molecule (k₁ = k₂ = 0)',
          latex: '\\omega_1 = 0\\;(\\text{CM translation}), \\qquad \\omega_2 = \\sqrt{\\frac{k_c}{\\mu}}, \\quad \\mu = \\frac{m_1 m_2}{m_1 + m_2}',
          context: 'Without wall anchors, rigid-body translation costs zero potential energy while internal vibration uses reduced mass μ.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Comparing anchored wall springs ($k_1, k_2 > 0$) against an unanchored diatomic pair ($k_1 = k_2 = 0$) reveals how removing wall springs drops $\\omega_1$ all the way to zero.',
      diagram: {
        kind: 'co-coupled-springs',
        caption: 'Wall-anchored springs give two oscillatory modes; free endpoints turn Mode 1 into pure CM translation (ω₁ = 0).',
      },
    },
    workedExample: {
      title: 'Diatomic Stretch Frequency via Reduced Mass',
      problem:
        'A heteronuclear diatomic molecule is modeled as two free masses $m_1 = 2.0\\text{ kg}$ and $m_2 = 6.0\\text{ kg}$ connected only by an internal bond spring $k_c = 24\\text{ N/m}$ ($k_1 = k_2 = 0$). Compute the internal vibrational frequency $\\omega_2$.',
      given: ['m_1 = 2.0\\text{ kg},\\; m_2 = 6.0\\text{ kg}', 'k_c = 24\\text{ N/m}', 'k_1 = k_2 = 0'],
      steps: [
        {
          explanation: 'Evaluate the reduced mass $\\mu = m_1 m_2 / (m_1 + m_2)$.',
          math: '\\mu = \\frac{(2.0)(6.0)}{2.0 + 6.0} = 1.50\\text{ kg}',
        },
        {
          explanation: 'Compute $\\omega_2 = \\sqrt{k_c / \\mu}$.',
          math: '\\omega_2 = \\sqrt{\\frac{24}{1.50}} = \\sqrt{16} = 4.00\\text{ rad/s}',
        },
      ],
      answer: '$\\omega_1 = 0$ (free translation) and $\\omega_2 = 4.00\\text{ rad/s}$.',
    },
    simulationId: 'co-two-spring-modes',
    checkYourUnderstanding: {
      prompt: 'For an unanchored two-mass system (k₁ = k₂ = 0) oscillating purely in its internal stretch mode (ω₂ > 0), what must be true of the center of mass?',
      options: [
        'The center of mass remains stationary (m₁ x₁ + m₂ x₂ = 0) because no external wall forces act',
        'Both masses move by equal distances in opposite directions even if m₁ ≠ m₂',
        'The heavier mass has the larger oscillation amplitude',
        'Total linear momentum oscillates sinusoidally at ω₂',
      ],
      correctIndex: 0,
      explanation: 'Zero external wall force conserves total momentum; since ω₁ = 0 mode is unexcited, m₁x₁ + m₂x₂ = 0 so the lighter mass swings farther by m₂/m₁.',
    },
    keywords: ['coupled spring systems', 'stiffness matrix', 'diatomic molecule', 'reduced mass', '20.9'],
  },
  {
    id: 'co-energy-transfer',
    chapterId: 'coupled-oscillations',
    order: 10,
    sectionNumber: '20.10',
    title: 'Energy transfer between oscillators',
    shortDescription:
      'Exciting only one oscillator creates an equal superposition of two normal modes whose phase walk-off periodically transfers mechanical energy across the coupling spring.',
    conceptIntro:
      'Pulling mass 1 aside while holding mass 2 at equilibrium does not excite a single normal mode—it excites an equal fifty-fifty mixture of Mode 1 and Mode 2. Initially in phase on mass 1 and cancelling on mass 2, the two modes drift out of step because $\\omega_2 > \\omega_1$, causing energy to surge smoothly into mass 2 and back.',
    physicalInterpretation:
      'Although the modal energies $E_{\\text{mode},1}$ and $E_{\\text{mode},2}$ remain strictly constant forever, the physical energy localized on mass 1 ($E_1$) and mass 2 ($E_2$) sloshes back and forth via the power $P_c = F_c \\dot{x}_2$ transmitted through the coupling spring.',
    mathematicalFormulation: {
      summary:
        'For identical weakly coupled oscillators started with $x_1(0) = x_0, x_2(0) = 0$ from rest, energies exchange completely at half the beat period.',
      equations: [
        {
          label: 'Instantaneous Energy Partition',
          latex: '\\begin{aligned} E_1(t) + E_2(t) + U_c(t) &= E_{\\text{tot}} \\\\ t_{\\text{transfer}} &= \\frac{\\pi}{\\omega_2 - \\omega_1} \\end{aligned}',
          context: 'At t_transfer, the phase difference (ω₂ − ω₁)t reaches π radians, reversing constructive interference from mass 1 to mass 2.',
        },
        {
          label: 'Weak-Coupling Envelope Energy',
          latex: '\\begin{aligned} E_1(t) &\\approx E_{\\text{tot}}\\cos^2\\!\\left(\\frac{\\omega_2 - \\omega_1}{2}t\\right) \\\\ E_2(t) &\\approx E_{\\text{tot}}\\sin^2\\!\\left(\\frac{\\omega_2 - \\omega_1}{2}t\\right) \\end{aligned}',
          context: 'Energy transfers smoothly at angular frequency (ω₂ − ω₁) when k_c ≪ k.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Stacked energy traces $E_1(t)$ and $E_2(t)$ alternate between near $100\\%$ and near $0\\%$ while total energy $E_1 + E_2 + U_c$ stays flat.',
      diagram: {
        kind: 'co-energy-transfer',
        caption: 'Energy sloshes repeatedly between oscillator 1 and oscillator 2 with first complete handover at t_transfer = π / (ω₂ − ω₁).',
      },
    },
    workedExample: {
      title: 'Time for Complete Energy Handover',
      problem:
        'Two identical $1.0\\text{ kg}$ oscillators have $k = 16\\text{ N/m}$ and weak coupling $k_c = 1.0\\text{ N/m}$. Mass 1 is pulled to $x_1(0) = 0.50\\text{ m}$ and released from rest while $x_2(0) = 0$. Estimate how long it takes for mass 1 to come momentarily to rest as mass 2 absorbs its energy.',
      given: ['m = 1.0\\text{ kg}', 'k = 16\\text{ N/m}', 'k_c = 1.0\\text{ N/m}'],
      steps: [
        {
          explanation: 'Compute both normal frequencies $\\omega_1$ and $\\omega_2$.',
          math: '\\begin{aligned} \\omega_1 &= \\sqrt{16} = 4.000\\text{ rad/s} \\\\ \\omega_2 &= \\sqrt{16 + 2(1.0)} = \\sqrt{18} \\approx 4.243\\text{ rad/s} \\end{aligned}',
        },
        {
          explanation: 'Compute the first full transfer time $t_{\\text{transfer}} = \\pi / (\\omega_2 - \\omega_1)$.',
          math: '\\begin{aligned} t_{\\text{transfer}} &= \\frac{\\pi}{4.2426 - 4.000} \\\\ &\\approx 12.95\\text{ s} \\end{aligned}',
        },
      ],
      answer: '$t_{\\text{transfer}} \\approx 13.0\\text{ s}$ for mass 2 to absorb maximum energy.',
    },
    simulationId: 'co-beats-energy',
    checkYourUnderstanding: {
      prompt: 'When two identical oscillators exchange energy completely from mass 1 to mass 2, how do the two normal mode energies E_mode,1 and E_mode,2 behave?',
      options: [
        'Both E_mode,1 and E_mode,2 remain individually constant at all times',
        'E_mode,1 turns into E_mode,2 at t_transfer',
        'Both vanish simultaneously when x₁ stops',
        'Only E_mode,2 oscillates while E_mode,1 stays constant',
      ],
      correctIndex: 0,
      explanation: 'Normal modes never exchange energy with each other; the energy transfer between x₁ and x₂ is purely an interference effect between two constant-energy modes beating in and out of phase.',
    },
    keywords: ['energy transfer', 'sloshing', 'transfer time', '20.10'],
  },
  {
    id: 'co-beating',
    chapterId: 'coupled-oscillations',
    order: 11,
    sectionNumber: '20.11',
    title: 'Beating phenomena',
    shortDescription:
      'Weak coupling produces a fast average carrier frequency modulated by a slow beat envelope that alternately freezes one mass and energizes the other.',
    conceptIntro:
      'Whenever $k_c \\ll k$, the two normal frequencies $\\omega_1$ and $\\omega_2$ lie very close together. Adding and subtracting two nearly equal cosines factorizes the motion into a rapid carrier oscillation multiplied by a slowly breathing envelope—identical mathematically to acoustic beats, except now each oscillator’s envelope sits $90^\\circ$ out of phase with its partner.',
    physicalInterpretation:
      'Notice the two timescales: many rapid vibrations occur at $\\omega_{\\text{avg}} = \\frac{1}{2}(\\omega_1 + \\omega_2)$ inside each single slow beat bulge of modulation frequency $\\omega_{\\text{mod}} = \\frac{1}{2}(\\omega_2 - \\omega_1) \\approx \\frac{k_c}{2k}\\omega_1$.',
    mathematicalFormulation: {
      summary:
        'Using the sum-to-product trigonometric identities on $\\frac{1}{2}(\\cos\\omega_1 t \\pm \\cos\\omega_2 t)$ isolates fast carrier vs. slow modulation.',
      equations: [
        {
          label: 'Beat Factorization (from rest, x₁(0) = x₀, x₂(0) = 0)',
          latex: '\\begin{aligned} x_1(t) &= x_0\\cos(\\omega_{\\text{mod}} t)\\cos(\\omega_{\\text{avg}} t) \\\\ x_2(t) &= x_0\\sin(\\omega_{\\text{mod}} t)\\sin(\\omega_{\\text{avg}} t) \\end{aligned}',
          context: 'Both envelopes peak at x₀, shifted by a quarter beat cycle so one mass stops as the other hits peak amplitude.',
        },
        {
          label: 'Carrier, Modulation & Envelope Period',
          latex: '\\begin{aligned} \\omega_{\\text{avg}} &= \\frac{\\omega_1 + \\omega_2}{2}, \\qquad \\omega_{\\text{mod}} = \\frac{\\omega_2 - \\omega_1}{2} \\\\ T_{\\text{beat}} &= \\frac{2\\pi}{\\omega_2 - \\omega_1} = 2\\,t_{\\text{transfer}} \\end{aligned}',
          context: 'Energy returns completely to the starting oscillator after one energy-beat period T_beat/2 or full amplitude cycle T_beat.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Oscillator $x_1(t)$ rides inside a slow $\\pm x_0\\cos(\\omega_{\\text{mod}} t)$ dashed envelope while $x_2(t)$ grows inside the complementary $\\pm x_0\\sin(\\omega_{\\text{mod}} t)$ envelope.',
      diagram: {
        kind: 'co-beating',
        caption: 'Fast carrier oscillations at ω_avg modulated by complementary slow beat envelopes at ω_mod.',
      },
    },
    workedExample: {
      title: 'Carrier and Beat Frequencies Under Weak Coupling',
      problem:
        'A pair of weakly coupled identical oscillators has normal frequencies $\\omega_1 = 10.0\\text{ rad/s}$ and $\\omega_2 = 10.4\\text{ rad/s}$. Find the carrier frequency $\\omega_{\\text{avg}}$, the envelope modulation parameter $\\omega_{\\text{mod}}$, and the beat period $T_{\\text{beat}}$ after which $x_1$ repeats its envelope amplitude (ignoring carrier sign).',
      given: ['\\omega_1 = 10.0\\text{ rad/s}', '\\omega_2 = 10.4\\text{ rad/s}'],
      steps: [
        {
          explanation: 'Compute average carrier and half-difference modulation rates.',
          math: '\\begin{aligned} \\omega_{\\text{avg}} &= \\frac{10.0 + 10.4}{2} = 10.2\\text{ rad/s} \\\\ \\omega_{\\text{mod}} &= \\frac{10.4 - 10.0}{2} = 0.20\\text{ rad/s} \\end{aligned}',
        },
        {
          explanation: 'Because $|\\cos(\\omega_{\\text{mod}}t)|$ repeats every $\\Delta(\\omega_{\\text{mod}}t) = \\pi$, the energy-return beat period is $\\pi/\\omega_{\\text{mod}} = 2\\pi/(\\omega_2 - \\omega_1)$.',
          math: 'T_{\\text{energy-beat}} = \\frac{2\\pi}{10.4 - 10.0} = 5\\pi \\approx 15.71\\text{ s}',
        },
      ],
      answer: '$\\omega_{\\text{avg}} = 10.2\\text{ rad/s}$, $\\omega_{\\text{mod}} = 0.20\\text{ rad/s}$, energy beat cycle $T_{\\text{energy-beat}} \\approx 15.71\\text{ s}$.',
    },
    simulationId: 'co-beats-energy',
    checkYourUnderstanding: {
      prompt: 'If coupling stiffness k_c is cut in half in a very weakly coupled system (k_c ≪ k), how does the energy-transfer beat period T_beat change?',
      options: [
        'It approximately doubles because ω₂ − ω₁ ≈ (k_c/k)ω₁ halves',
        'It shrinks by half',
        'It stays unchanged because ω₁ depends only on k',
        'It decreases by √2',
      ],
      correctIndex: 0,
      explanation: 'For weak coupling, ω₂ − ω₁ ≈ (k_c/k)ω₁ is proportional to k_c; halving k_c halves the splitting and doubles the time required for energy transfer.',
    },
    keywords: ['beating phenomena', 'weak coupling', 'modulation envelope', 'carrier frequency', '20.11'],
  },
  {
    id: 'co-many-particle',
    chapterId: 'coupled-oscillations',
    order: 12,
    sectionNumber: '20.12',
    title: 'Many-particle oscillations',
    shortDescription:
      'A linear chain of N coupled masses between fixed walls supports exactly N discrete standing normal modes with a sinusoidal lattice dispersion curve.',
    conceptIntro:
      'Extending two coupled blocks to $N$ identical masses $m$ joined by identical springs $k$ models vibrations in polymers, acoustic crystals, and multi-story buildings. Each mass couples only to its nearest left and right neighbors, creating a tridiagonal eigenvalue system.',
    physicalInterpretation:
      'Looking for standing-wave eigenvectors $u_{j,n} = A\\sin(j\\kappa_n a)$ satisfies the fixed wall boundary conditions $u_0 = u_{N+1} = 0$ for exactly $N$ discrete mode indices $n = 1, 2, \\dots, N$. Notice that the discrete crystal chain cannot oscillate faster than the lattice cutoff frequency $\\omega_{\\max} = 2\\sqrt{k/m}$.',
    mathematicalFormulation: {
      summary:
        'Solving the nearest-neighbor difference equation gives exact closed-form normal frequencies and spatial mode profiles for arbitrary $N$.',
      equations: [
        {
          label: 'Nearest-Neighbor Chain ODE',
          latex: 'm\\ddot{u}_j = k(u_{j+1} - 2u_j + u_{j-1}), \\qquad j = 1, \\dots, N',
          context: 'Finite-difference second derivative links mass j to neighbors j − 1 and j + 1.',
        },
        {
          label: 'Discrete Mode Shapes & Dispersion Relation',
          latex: '\\begin{aligned} u_{j,n}(t) &= A\\sin\\!\\left(\\frac{jn\\pi}{N + 1}\\right)\\cos(\\omega_n t) \\\\ \\omega_n &= 2\\sqrt{\\frac{k}{m}}\\sin\\!\\left(\\frac{n\\pi}{2(N + 1)}\\right) \\end{aligned}',
          context: 'Frequencies bend below the straight acoustic line and flatten near the Brillouin zone boundary.',
        },
      ],
    },
    visualExplanation: {
      description:
        'A discrete $N$-mass chain reveals standing mode shapes $u_{j,n}$ alongside the dispersion curve $\\omega_n$ vs. $n\\pi/(N+1)$, showing clearly how discrete frequencies bend below the continuous line at short wavelengths.',
      diagram: {
        kind: 'co-many-particle',
        caption: 'N-mass fixed-end chain normal mode shapes and discrete sine dispersion below ω_max = 2√(k/m).',
      },
    },
    workedExample: {
      title: 'Normal Frequencies of a 3-Mass Coupled Chain',
      problem:
        'Three identical $m = 1.0\\text{ kg}$ masses are connected in series between two fixed walls by four identical $k = 100\\text{ N/m}$ springs ($N = 3$). Compute the highest normal frequency $\\omega_3$ and compare it to the lattice cutoff $\\omega_{\\max}$.',
      given: ['N = 3', 'm = 1.0\\text{ kg}', 'k = 100\\text{ N/m}'],
      steps: [
        {
          explanation: 'Compute the cutoff scale $2\\sqrt{k/m}$.',
          math: '\\omega_{\\max} = 2\\sqrt{\\frac{100}{1.0}} = 20.0\\text{ rad/s}',
        },
        {
          explanation: 'Insert $n = 3, N = 3$ into $\\omega_n = \\omega_{\\max}\\sin\\!\\left(\\frac{n\\pi}{2(N+1)}\\right)$.',
          math: '\\begin{aligned} \\omega_3 &= 20.0\\sin\\!\\left(\\frac{3\\pi}{8}\\right) \\\\ &\\approx 20.0(0.9239) = 18.48\\text{ rad/s} \\end{aligned}',
        },
      ],
      answer: '$\\omega_3 \\approx 18.48\\text{ rad/s} < \\omega_{\\max} = 20.0\\text{ rad/s}$.',
    },
    simulationId: 'co-chain-continuous',
    checkYourUnderstanding: {
      prompt: 'In an N = 5 fixed-end coupled mass chain, how many independent normal modes exist, and what is the middle mass displacement u₃ in mode n = 2?',
      options: [
        '5 normal modes; u₃ = 0 (a stationary node sits on mass 3)',
        '6 normal modes; u₃ is maximum',
        '5 normal modes; all 5 masses move with equal positive sign',
        'Infinitely many normal modes',
      ],
      correctIndex: 0,
      explanation: 'An N-particle 1D chain has N degrees of freedom and N normal modes; for N = 5, n = 2, sin(3 · 2π / 6) = sin(π) = 0.',
    },
    keywords: ['many-particle oscillations', 'dispersion relation', 'lattice cutoff', '20.12'],
  },
  {
    id: 'co-continuous-modes',
    chapterId: 'coupled-oscillations',
    order: 13,
    sectionNumber: '20.13',
    title: 'Continuous systems and normal modes',
    shortDescription:
      'Taking N → ∞ with lattice spacing a → 0 turns the discrete chain equations into the 1D wave equation with an infinite harmonic ladder of string normal modes.',
    conceptIntro:
      'What happens when a beaded string gains more and more tiny beads packed closer and closer together? As particle count $N \\to \\infty$ and spacing $a \\to 0$ while total length $L = (N+1)a$, linear mass density $\\mu = m/a$, and tension-equivalent $T = ka$ stay finite, the discrete finite-difference ODE transforms seamlessly into the classical 1D wave partial differential equation.',
    physicalInterpretation:
      'Because every discrete mode angle satisfies $\\frac{n\\pi}{2(N+1)} \\to 0$ for fixed mode number $n$ as $N \\to \\infty$, replacing $\\sin\\theta \\approx \\theta$ linearizes the dispersion curve into $\\omega_n = n\\pi c / L$, yielding an infinite ladder of integer harmonics on a taut guitar string or organ pipe.',
    mathematicalFormulation: {
      summary:
        'Expanding $u_{j\\pm 1} \\approx u \\pm a\\partial_x u + \\frac{1}{2}a^2\\partial_x^2 u$ yields the wave PDE and Fourier series superposition of continuous standing-wave modes.',
      equations: [
        {
          label: 'Continuum Limit: 1D Wave Equation',
          latex: '\\frac{\\partial^2 u}{\\partial t^2} = c^2 \\frac{\\partial^2 u}{\\partial x^2}, \\qquad c = a\\sqrt{\\frac{k}{m}} = \\sqrt{\\frac{T}{\\mu}}',
          context: 'Wave speed c emerges directly from macroscopic tension T and linear mass density μ.',
        },
        {
          label: 'Continuous String Normal Modes & Harmonics',
          latex: '\\begin{aligned} u(x, t) &= \\sum_{n=1}^\\infty A_n\\sin\\!\\left(\\frac{n\\pi x}{L}\\right)\\cos(\\omega_n t + \\phi_n) \\\\ \\omega_n &= \\frac{n\\pi c}{L} = n\\omega_1, \\qquad n = 1, 2, 3, \\dots \\end{aligned}',
          context: 'Unlike the discrete chain, an ideal continuous string exhibits non-dispersive integer harmonic ratios 1 : 2 : 3 : ….',
        },
      ],
    },
    visualExplanation: {
      description:
        'As $N$ grows large, discrete beads trace smooth continuous standing-wave harmonics $\\sin(n\\pi x / L)$ and the discrete dispersion curve hugs the straight acoustic line $\\omega = c\\kappa$.',
      diagram: {
        kind: 'co-continuous-modes',
        caption: 'Passing to N → ∞ turns N discrete normal modes into continuous string harmonics ωₙ = nπc/L.',
      },
    },
    workedExample: {
      title: 'Comparing Discrete vs. Continuous String Fundamental & Third Harmonic',
      problem:
        'A taut string of length $L = 1.20\\text{ m}$, tension $T = 72\\text{ N}$, and linear mass density $\\mu = 0.0050\\text{ kg/m}$ vibrates between fixed bridges. Calculate its wave speed $c$, fundamental frequency $f_1$, and third harmonic frequency $f_3$.',
      given: ['L = 1.20\\text{ m}', 'T = 72\\text{ N}', '\\mu = 0.0050\\text{ kg/m}'],
      steps: [
        {
          explanation: 'Compute transverse wave speed $c = \\sqrt{T/\\mu}$.',
          math: 'c = \\sqrt{\\frac{72}{0.0050}} = \\sqrt{14400} = 120\\text{ m/s}',
        },
        {
          explanation: 'Find fundamental frequency $f_1 = c / (2L)$ and third harmonic $f_3 = 3f_1$.',
          math: '\\begin{aligned} f_1 &= \\frac{120}{2(1.20)} = 50.0\\text{ Hz} \\\\ f_3 &= 3(50.0) = 150.0\\text{ Hz} \\end{aligned}',
        },
      ],
      answer: '$c = 120\\text{ m/s}$, $f_1 = 50.0\\text{ Hz}$, $f_3 = 150.0\\text{ Hz}$.',
    },
    simulationId: 'co-chain-continuous',
    checkYourUnderstanding: {
      prompt: 'How do the normal frequencies ωₙ of an ideal continuous string differ from those of a finite N-bead lattice string at high mode numbers n?',
      options: [
        'Continuous string frequencies grow linearly without bound (ωₙ = nω₁), whereas the finite lattice saturates at cutoff 2√(k/m)',
        'Continuous string frequencies saturate below the finite lattice',
        'Both share the exact same highest frequency',
        'The continuous string has only odd harmonics',
      ],
      correctIndex: 0,
      explanation: 'Discrete spacing creates dispersion ωₙ = 2√(k/m) sin(κa/2) bounded above by 2√(k/m); taking a → 0 removes the lattice cutoff and makes ωₙ = cκ linear forever.',
    },
    keywords: ['continuous systems', 'wave equation', 'string harmonics', 'continuum limit', '20.13'],
  },
];
