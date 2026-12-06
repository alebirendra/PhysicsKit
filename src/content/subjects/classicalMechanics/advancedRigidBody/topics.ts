import type { TopicItem } from '../../../../types/physics';

export const ADVANCED_RIGID_BODY_TOPICS: TopicItem[] = [
  {
    id: 'arg-rotation-matrices',
    chapterId: 'advanced-rigid-body-dynamics',
    order: 1,
    sectionNumber: '35.1',
    title: 'Rotation matrices',
    shortDescription:
      'Orthogonal 3×3 direction-cosine matrices in SO(3) mapping body-fixed frames to inertial space without distortion.',
    conceptIntro:
      'To orient a 3D rigid body completely, we attach an orthonormal body-fixed triad $\\{\\hat{\\mathbf{b}}_1, \\hat{\\mathbf{b}}_2, \\hat{\\mathbf{b}}_3\\}$ and specify its components in an inertial laboratory frame $\\{\\hat{\\mathbf{e}}_1, \\hat{\\mathbf{e}}_2, \\hat{\\mathbf{e}}_3\\}$. Grouping those three column vectors creates the $3\\times 3$ rotation matrix $\\mathbf{R} \\in SO(3)$, whose columns are mutually orthogonal unit vectors obeying right-handed orientation.',
    physicalInterpretation:
      'Every rotation preserves lengths and angles: $\\|\\mathbf{R}\\mathbf{v}\\| = \\|\\mathbf{v}\\|$. Although $\\mathbf{R}$ holds nine numbers, six orthogonality constraints ($\mathbf{R}^T\\mathbf{R} = \\mathbf{I}$) leave just three independent rotational degrees of freedom, while $\\det(\\mathbf{R}) = +1$ excludes mirror reflections.',
    mathematicalFormulation: {
      summary:
        'A proper rotation belongs to the special orthogonal group $SO(3)$ and follows Rodrigues’ axis-angle formula around unit axis $\\hat{\\mathbf{n}}$ by angle $\\theta$.',
      equations: [
        {
          label: 'SO(3) Orthogonality & Rodrigues Formula',
          latex:
            '\\begin{aligned} \\mathbf{R}^T\\mathbf{R} &= \\mathbf{I}_3, \\qquad \\det(\\mathbf{R}) = +1 \\\\ \\mathbf{R}(\\hat{\\mathbf{n}}, \\theta) &= \\mathbf{I}_3 + (\\sin\\theta)[\\hat{\\mathbf{n}}]_\\times + (1 - \\cos\\theta)[\\hat{\\mathbf{n}}]_\\times^2 \\end{aligned}',
          context:
            'Matrix multiplication composes finite 3D rotations cleanly, though non-commutatively (R₂R₁ ≠ R₁R₂).',
        },
      ],
    },
    visualExplanation: {
      description:
        'Rotated body triad embedded inside an inertial coordinate triad showing direction-cosine projections and Euler eigenaxis.',
      diagram: {
        kind: 'arg-rotation-matrices',
        caption: 'Proper orthogonal rotation R ∈ SO(3) rotating body axes b₁, b₂, b₃ relative to inertial axes e₁, e₂, e₃.',
      },
    },
    workedExample: {
      title: 'Composition Order and Non-Commutativity in SO(3)',
      problem:
        'Compare a $90^\\circ$ rotation about $+x$ followed by $90^\\circ$ about $+y$ ($\\mathbf{R}_y(90^\\circ)\\mathbf{R}_x(90^\\circ)$) on initial vector $\\mathbf{v}_0 = (0, 0, 1)^T$ against the reversed order $\\mathbf{R}_x(90^\\circ)\\mathbf{R}_y(90^\\circ)\\mathbf{v}_0$.',
      given: ['\\mathbf{v}_0 = (0,0,1)^T', '\\theta = 90^\\circ'],
      steps: [
        {
          explanation: 'First apply R_x(90°) to (0,0,1)^T, mapping +z to −y; then R_y(90°) leaves −y unchanged.',
          math: '\\mathbf{R}_y(90^\\circ)\\mathbf{R}_x(90^\\circ)\\mathbf{v}_0 = \\mathbf{R}_y(90^\\circ)(0, -1, 0)^T = (0, -1, 0)^T',
        },
        {
          explanation: 'Reverse order: R_y(90°) maps +z to +x, then R_x(90°) leaves +x unchanged.',
          math: '\\mathbf{R}_x(90^\\circ)\\mathbf{R}_y(90^\\circ)\\mathbf{v}_0 = \\mathbf{R}_x(90^\\circ)(1, 0, 0)^T = (1, 0, 0)^T',
        },
      ],
      answer: 'The two final orientations (0, −1, 0) and (1, 0, 0) differ by 90°, confirming finite 3D rotations do not commute.',
    },
    simulationId: 'arg-attitude-kinematics',
    checkYourUnderstanding: {
      prompt: 'For any valid 3×3 rigid-body rotation matrix R ∈ SO(3), what must R⁻¹ and det(R) equal?',
      options: [
        'R⁻¹ = Rᵀ and det(R) = +1',
        'R⁻¹ = −R and det(R) = −1',
        'R⁻¹ = R and det(R) = 0',
        'R⁻¹ = 2Rᵀ and det(R) = +3',
      ],
      correctIndex: 0,
      explanation: 'Orthonormal columns make RᵀR = I (so R⁻¹ = Rᵀ), and proper right-handed rotations carry determinant +1.',
    },
    keywords: ['rotation matrix', 'SO(3)', 'Rodrigues formula', 'direction cosines', '35.1'],
  },
  {
    id: 'arg-euler-angles',
    chapterId: 'advanced-rigid-body-dynamics',
    order: 2,
    sectionNumber: '35.2',
    title: 'Euler angles',
    shortDescription:
      'Minimal three-angle attitude parameterizations (ZXZ precession–nutation–spin and ZYX yaw–pitch–roll) and gimbal lock singularities.',
    conceptIntro:
      'Because $SO(3)$ is three-dimensional, any 3D attitude can be constructed by three successive elementary rotations about specific intermediate axes. Physics and classical mechanics favor the proper $Z\\text{-}X\\text{-}Z$ Euler sequence $(\\phi, \\theta, \\psi)$—precession, nutation, and spin—while aerospace navigation uses Tait–Bryan $Z\\text{-}Y\\text{-}X$ yaw–pitch–roll angles $(\\psi, \\theta, \\phi)$.',
    physicalInterpretation:
      'Although intuitive and minimal, every three-angle Euler sequence suffers from coordinate singularities known as gimbal lock: whenever the outer and inner rotation axes align ($\\theta = 0^\\circ, 180^\\circ$ for $ZXZ$ or pitch $\\theta = \\pm 90^\\circ$ for $ZYX$), one degree of rotational freedom vanishes in the angle rates.',
    mathematicalFormulation: {
      summary:
        'Composing three single-axis rotations builds $\\mathbf{R}(\\phi, \\theta, \\psi)$, where the line of nodes lies along the intermediate rotated $x\'$-axis for the $ZXZ$ convention.',
      equations: [
        {
          label: 'ZXZ Euler Sequence & Singularity Condition',
          latex:
            '\\begin{aligned} \\mathbf{R}_{ZXZ}(\\phi, \\theta, \\psi) &= \\mathbf{R}_z(\\phi)\\,\\mathbf{R}_x(\\theta)\\,\\mathbf{R}_z(\\psi) \\\\ \\mathbf{R}_{ZYX}(\\psi_{\\text{yaw}}, \\theta_{\\text{pitch}}, \\phi_{\\text{roll}}) &= \\mathbf{R}_z(\\psi_{\\text{yaw}})\\,\\mathbf{R}_y(\\theta_{\\text{pitch}})\\,\\mathbf{R}_x(\\phi_{\\text{roll}}) \\end{aligned}',
          context:
            'In ZXZ, θ = 0 merges φ and ψ about the same z-axis; in ZYX, pitch θ = ±90° aligns yaw and roll.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Three-gimbal gyroscope rings showing the line of nodes and how aligning inner and outer gimbals triggers gimbal lock.',
      diagram: {
        kind: 'arg-euler-angles',
        caption: 'ZXZ precession (φ), nutation (θ), and spin (ψ) gimbals around the line of nodes N.',
      },
    },
    workedExample: {
      title: 'Diagnosing Gimbal Lock in Aerospace ZYX Pitch',
      problem:
        'A spacecraft pitches nose-up to $\\theta_{\\text{pitch}} = 90^\\circ$ in the $ZYX$ convention. Show algebraically why yaw $\\psi$ and roll $\\phi$ collapse into a single combined rotation.',
      given: ['\\theta_{\\text{pitch}} = 90^\\circ'],
      steps: [
        {
          explanation: 'Evaluate R_ZYX at sin(90°) = 1 and cos(90°) = 0.',
          math: '\\mathbf{R}_{ZYX}(\\psi, 90^\\circ, \\phi) = \\begin{pmatrix} 0 & \\sin(\\phi - \\psi) & \\cos(\\phi - \\psi) \\\\ 0 & \\cos(\\phi - \\psi) & -\\sin(\\phi - \\psi) \\\\ -1 & 0 & 0 \\end{pmatrix}',
        },
        {
          explanation: 'Observe that every matrix entry depends only on the difference (φ − ψ).',
          math: '\\text{Only } (\\phi - \\psi) \\text{ is observable; } \\dot{\\phi} + \\dot{\\psi} \\text{ produces zero motion.}',
        },
      ],
      answer: 'At θ = 90°, yaw and roll axes coincide, leaving only (φ − ψ) independent and triggering gimbal lock.',
    },
    simulationId: 'arg-attitude-kinematics',
    checkYourUnderstanding: {
      prompt: 'At which nutation angle θ does the classical Z-X-Z Euler angle sequence encounter gimbal lock?',
      options: [
        'θ = 0° or θ = 180° (where the first and third z-axes align)',
        'θ = 45° exactly',
        'θ = 90° only',
        'Euler Z-X-Z sequences never experience gimbal lock',
      ],
      correctIndex: 0,
      explanation: 'When θ = 0° or 180°, the body z₃ axis aligns with space Z, making precession φ and spin ψ collinear.',
    },
    keywords: ['Euler angles', 'ZXZ', 'ZYX', 'Tait-Bryan', 'gimbal lock', 'line of nodes', '35.2'],
  },
  {
    id: 'arg-quaternions',
    chapterId: 'advanced-rigid-body-dynamics',
    order: 3,
    sectionNumber: '35.3',
    title: 'Quaternions',
    shortDescription:
      'Unit 4D Hamilton quaternions as a singularity-free double cover of SO(3) with smooth geodesic SLERP interpolation.',
    conceptIntro:
      'William Rowan Hamilton’s unit quaternions $q = q_0 + q_1 \\mathbf{i} + q_2 \\mathbf{j} + q_3 \\mathbf{k} = (q_0, \\mathbf{q})$ with $\\|q\\|^2 = q_0^2 + \\|\\mathbf{q}\\|^2 = 1$ provide a globally smooth, singularity-free parameterization of 3D rotations. Modern spacecraft guidance computers, robotics controllers, and flight simulators store attitude as unit quaternions instead of Euler angles.',
    physicalInterpretation:
      'A unit quaternion encodes an Euler axis $\\hat{\\mathbf{n}}$ and half-angle $\\theta/2$: $q = (\\cos\\tfrac{\\theta}{2},\\, \\hat{\\mathbf{n}}\\sin\\tfrac{\\theta}{2})$. Notice that $q$ and $-q$ describe the exact same physical 3D rotation (the topological $SU(2) \\to SO(3)$ double cover), and Spherical Linear Interpolation (SLERP) traces great-circle geodesics at constant angular velocity.',
    mathematicalFormulation: {
      summary:
        'Pure 3D vectors $\\mathbf{v}$ transform via the sandwich product $q(0,\\mathbf{v})q^*$, while quaternion multiplication composes successive rotations linearly without trigonometric singularities.',
      equations: [
        {
          label: 'Unit Quaternion Rotation & Hamilton Kinematics',
          latex:
            '\\begin{aligned} q &= \\left(\\cos\\frac{\\theta}{2},\\; \\hat{\\mathbf{n}}\\sin\\frac{\\theta}{2}\\right), \\qquad q\\otimes q^* = 1 \\\\ (0, \\mathbf{v}\') &= q \\otimes (0, \\mathbf{v}) \\otimes q^*, \\qquad \\dot{q} = \\frac{1}{2} q \\otimes (0, \\boldsymbol{\\omega}_B) \\end{aligned}',
          context:
            'Unlike Euler angle ODEs with 1/sin θ denominators, dq/dt = ½ q ⊗ (0, ω_B) is purely bilinear and globally smooth.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Unit hypersphere S³ geodesic SLERP arc compared against curved non-geodesic Euler interpolation near gimbal lock.',
      diagram: {
        kind: 'arg-quaternions',
        caption: 'Unit quaternion q = (cos θ/2, n̂ sin θ/2) and great-circle SLERP path on S³ avoiding gimbal lock.',
      },
    },
    workedExample: {
      title: 'Constructing a Rotation Quaternion and Transforming a Vector',
      problem:
        'Write the unit quaternion $q$ for a $+90^\\circ$ rotation about the $z$-axis and rotate $\\mathbf{v} = (1, 0, 0)^T$ using $q \\otimes (0, \\mathbf{v}) \\otimes q^*$.',
      given: ['\\hat{\\mathbf{n}} = \\hat{\\mathbf{k}}', '\\theta = 90^\\circ', '\\mathbf{v} = (1,0,0)^T'],
      steps: [
        {
          explanation: 'Evaluate half-angle θ/2 = 45° with cos 45° = sin 45° = √2/2.',
          math: 'q = \\frac{\\sqrt{2}}{2}(1, 0, 0, 1) = \\frac{1}{\\sqrt{2}} + \\frac{1}{\\sqrt{2}}\\mathbf{k}, \\quad q^* = \\frac{1}{\\sqrt{2}} - \\frac{1}{\\sqrt{2}}\\mathbf{k}',
        },
        {
          explanation: 'Compute sandwich product using i·k = −j, k·i = j, and k² = −1.',
          math: 'q \\otimes \\mathbf{i} \\otimes q^* = \\tfrac{1}{2}(1 + \\mathbf{k})\\mathbf{i}(1 - \\mathbf{k}) = \\tfrac{1}{2}(\\mathbf{i} + \\mathbf{j})(1 - \\mathbf{k}) = \\mathbf{j}',
        },
      ],
      answer: 'q = (1/√2)(1 + k) maps x̂ = (1,0,0) smoothly onto ŷ = (0,1,0).',
    },
    simulationId: 'arg-attitude-kinematics',
    checkYourUnderstanding: {
      prompt: 'Why do both q and −q represent the exact same 3D rigid-body rotation?',
      options: [
        'In the sandwich map q (0, v) q*, both minus signs cancel: (−q)(0, v)(−q*) = q(0, v)q*',
        'Quaternions ignore vector signs in 3D space',
        'Every rotation flips handedness twice',
        'Imaginary components automatically vanish when squared',
      ],
      correctIndex: 0,
      explanation: 'Because the rotation operator is quadratic in q, negating all four quaternion components leaves R(q) identical.',
    },
    keywords: ['quaternion', 'SLERP', 'SU(2)', 'SO(3)', 'attitude kinematics', '35.3'],
  },
  {
    id: 'arg-angular-velocity-reps',
    chapterId: 'advanced-rigid-body-dynamics',
    order: 4,
    sectionNumber: '35.4',
    title: 'Angular velocity representations',
    shortDescription:
      'Skew-symmetric Poisson kinematic equations Ṙ = R[ω_B]× and mapping Euler rates to body-frame angular velocity.',
    conceptIntro:
      'While finite rotations do not commute, infinitesimal angular displacements do—forming a vector $\\boldsymbol{\\omega}$ representing instantaneous rotation rate. Crucially, the components of $\\boldsymbol{\\omega}$ look different depending on whether we project $\\boldsymbol{\\omega}$ onto fixed space axes ($\\boldsymbol{\\omega}_S$) or body-attached principal axes ($\\boldsymbol{\\omega}_B$).',
    physicalInterpretation:
      'Any vector $\\mathbf{r}_B$ fixed in the rigid body satisfies $d\\mathbf{r}_S/dt = \\boldsymbol{\\omega}_S \\times \\mathbf{r}_S = \\mathbf{R}(\\boldsymbol{\\omega}_B \\times \\mathbf{r}_B)$, leading directly to Poisson’s matrix equation $\\dot{\\mathbf{R}} = \\mathbf{R}[\\boldsymbol{\\omega}_B]_\\times$. Inverting the Euler-rate kinematic Jacobian lets us recover $(\\dot{\\phi}, \\dot{\\theta}, \\dot{\\psi})$ everywhere except gimbal lock.',
    mathematicalFormulation: {
      summary:
        'Skew-symmetric operators encode cross products inside matrix kinematics, linking body angular velocity $\\boldsymbol{\\omega}_B$ to both $\\dot{\\mathbf{R}}$ and Euler-angle derivatives.',
      equations: [
        {
          label: 'Poisson Matrix Equation & ZXZ Body Angular Velocity',
          latex:
            '\\begin{aligned} [\\boldsymbol{\\omega}_B]_\\times &= \\mathbf{R}^T\\dot{\\mathbf{R}}, \\qquad \\boldsymbol{\\omega}_S = \\mathbf{R}\\boldsymbol{\\omega}_B \\\\ \\omega_1 &= \\dot{\\phi}\\sin\\theta\\sin\\psi + \\dot{\\theta}\\cos\\psi \\\\ \\omega_2 &= \\dot{\\phi}\\sin\\theta\\cos\\psi - \\dot{\\theta}\\sin\\psi \\\\ \\omega_3 &= \\dot{\\phi}\\cos\\theta + \\dot{\\psi} \\end{aligned}',
          context:
            'Inverting this 3×3 map yields φ̇ = (ω₁ sin ψ + ω₂ cos ψ)/sin θ, exposing the 1/sin θ gimbal singularity.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Splitting total angular velocity ω into precession (φ̇ e_z), nutation (θ̇ n̂), and spin (ψ̇ b₃) projections onto body axes.',
      diagram: {
        kind: 'arg-angular-velocity-reps',
        caption: 'Projection of precession φ̇, nutation θ̇, and spin ψ̇ vectors onto body-fixed frame b₁, b₂, b₃.',
      },
    },
    workedExample: {
      title: 'Body-Frame Angular Velocity During Steady Precession',
      problem:
        'A spinning top precesses steadily at $\\dot{\\phi} = 2.0\\text{ rad/s}$ with fixed tilt $\\theta = 30^\\circ$ ($\\dot{\\theta} = 0$) and spins at $\\dot{\\psi} = 18.0\\text{ rad/s}$. Find the magnitude of transverse body angular velocity $\\sqrt{\\omega_1^2 + \\omega_2^2}$ and axial spin $\\omega_3$.',
      given: ['\\dot{\\phi} = 2.0\\text{ rad/s}', '\\theta = 30^\\circ', '\\dot{\\theta} = 0', '\\dot{\\psi} = 18.0\\text{ rad/s}'],
      steps: [
        {
          explanation: 'Square and add ω₁ and ω₂ from Euler kinematic equations with θ̇ = 0.',
          math: '\\sqrt{\\omega_1^2 + \\omega_2^2} = |\\dot{\\phi}|\\sin\\theta = (2.0)\\sin 30^\\circ = 1.0\\text{ rad/s}',
        },
        {
          explanation: 'Compute axial body angular velocity ω₃ = φ̇ cos θ + ψ̇.',
          math: '\\omega_3 = 2.0\\cos 30^\\circ + 18.0 = 1.732 + 18.0 = 19.73\\text{ rad/s}',
        },
      ],
      answer: 'Transverse body rate magnitude is 1.0 rad/s and total axial spin is ω₃ ≈ 19.73 rad/s.',
    },
    simulationId: 'arg-attitude-kinematics',
    checkYourUnderstanding: {
      prompt: 'If a rigid body moves such that its rotation matrix R(t) evolves with body angular velocity ω_B, what equals Rᵀ Ṙ?',
      options: [
        'The skew-symmetric matrix [ω_B]×',
        'The symmetric inertia tensor I',
        'The identity matrix I₃',
        'The gravitational torque vector τ',
      ],
      correctIndex: 0,
      explanation: 'Differentiating RᵀR = I shows (RᵀṘ)ᵀ = −RᵀṘ, defining the body-frame angular velocity skew matrix [ω_B]×.',
    },
    keywords: ['angular velocity', 'skew-symmetric', 'Poisson kinematics', 'Euler rates', '35.4'],
  },
  {
    id: 'arg-euler-equations-body',
    chapterId: 'advanced-rigid-body-dynamics',
    order: 5,
    sectionNumber: '35.5',
    title: 'Euler equations in body coordinates',
    shortDescription:
      'Transforming Newton–Euler rotational laws into the principal body frame where the inertia tensor stays diagonal and constant.',
    conceptIntro:
      'In an inertial laboratory frame, the inertia tensor $\\mathbf{I}_S(t) = \\mathbf{R}(t)\\mathbf{I}_B\\mathbf{R}^T(t)$ changes continuously as the rigid body tumbles, turning $\\boldsymbol{\\tau} = d(\\mathbf{I}_S\\boldsymbol{\\omega}_S)/dt$ into an awkward system with time-dependent coefficients. Transforming into the body-fixed principal-axis frame freezes $\\mathbf{I}_B = \\operatorname{diag}(I_1, I_2, I_3)$ into three simple constants.',
    physicalInterpretation:
      'The price of freezing the inertia tensor inside the rotating body frame is the transport derivative term $\\boldsymbol{\\omega} \\times \\mathbf{L}$: even when external torque $\\boldsymbol{\\tau} = \\mathbf{0}$, body-frame components $(\\omega_1, \\omega_2, \\omega_3)$ couple nonlinearly whenever principal moments $I_1, I_2, I_3$ differ.',
    mathematicalFormulation: {
      summary:
        'Using the transport theorem $(d\\mathbf{L}/dt)_S = (d\\mathbf{L}/dt)_B + \\boldsymbol{\\omega} \\times \\mathbf{L} = \\boldsymbol{\\tau}$ along principal body axes yields Leonhard Euler’s celebrated rotational equations.',
      equations: [
        {
          label: 'Euler’s Rotational Equations in Principal Body Axes',
          latex:
            '\\begin{aligned} I_1 \\dot{\\omega}_1 + (I_3 - I_2)\\omega_2\\omega_3 &= \\tau_1 \\\\ I_2 \\dot{\\omega}_2 + (I_1 - I_3)\\omega_3\\omega_1 &= \\tau_2 \\\\ I_3 \\dot{\\omega}_3 + (I_2 - I_1)\\omega_1\\omega_2 &= \\tau_3 \\end{aligned}',
          context:
            'Notice the cyclic permutation (1 → 2 → 3 → 1) and that multiplying by ω_i recovers dT/dt = τ · ω.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Principal-axis body frame with constant moments I₁, I₂, I₃ showing transport coupling ω × L versus external torque τ.',
      diagram: {
        kind: 'arg-euler-equations-body',
        caption: 'Principal body frame freezing I_B = diag(I₁, I₂, I₃) via transport term ω × L = τ − I_B ω̇.',
      },
    },
    workedExample: {
      title: 'Torque Required for Steady Spin About a Non-Principal Skew Axis',
      problem:
        'A rigid satellite with principal moments $I_1 = 2.0$, $I_2 = 4.0$, $I_3 = 5.0\\text{ kg}\\cdot\\text{m}^2$ is forced to spin at constant angular velocity $\\boldsymbol{\\omega} = (1.0,\\, 0,\\, 3.0)\\text{ rad/s}$ ($\\dot{\\boldsymbol{\\omega}} = \\mathbf{0}$). Compute the reaction torque $\\boldsymbol{\\tau}_B$ exerted by the bearings.',
      given: ['I_1 = 2.0', 'I_2 = 4.0', 'I_3 = 5.0', '\\boldsymbol{\\omega} = (1, 0, 3)\\text{ rad/s}'],
      steps: [
        {
          explanation: 'With ω̇ = 0 and ω₂ = 0, Euler equations 1 and 3 give τ₁ = 0 and τ₃ = 0.',
          math: '\\tau_1 = 0, \\qquad \\tau_3 = 0',
        },
        {
          explanation: 'Evaluate the second Euler equation for τ₂ = (I₁ − I₃) ω₃ ω₁.',
          math: '\\tau_2 = (2.0 - 5.0)(3.0)(1.0) = -9.0\\text{ N}\\cdot\\text{m}',
        },
      ],
      answer: 'Dynamic unbalance requires a continuous body-frame torque τ₂ = −9.0 N·m (or τ_B = (0, −9, 0) N·m).',
    },
    simulationId: 'arg-torque-free-polhode',
    checkYourUnderstanding: {
      prompt: 'When can an asymmetric rigid body (I₁ ≠ I₂ ≠ I₃) spin steadily (ω̇ = 0) with zero external torque (τ = 0)?',
      options: [
        'Only when ω aligns purely along one of the three principal axes (at least two ω_i = 0)',
        'Along any arbitrary diagonal direction in the body',
        'Only if angular momentum L equals zero',
        'Whenever ω₁ = ω₂ = ω₃ ≠ 0',
      ],
      correctIndex: 0,
      explanation: 'For (I₃−I₂)ω₂ω₃ = (I₁−I₃)ω₃ω₁ = (I₂−I₁)ω₁ω₂ = 0 with distinct I_i, two components of ω must vanish.',
    },
    keywords: ['Euler equations', 'principal axes', 'transport theorem', 'dynamic unbalance', '35.5'],
  },
  {
    id: 'arg-torque-free-motion',
    chapterId: 'advanced-rigid-body-dynamics',
    order: 6,
    sectionNumber: '35.6',
    title: 'Torque-free motion',
    shortDescription:
      'Poinsot geometric construction, invariant energy ellipsoid and momentum sphere intersections, polhodes, and herpolhodes.',
    conceptIntro:
      'When no external torques act on a rigid body ($\\boldsymbol{\\tau} = \\mathbf{0}$)—such as a tossed book, spinning asteroid, or coasting spacecraft—both rotational kinetic energy $T$ and total spatial angular momentum $\\mathbf{L}_S$ remain strictly conserved. In body coordinates, the vector $\\boldsymbol{\\omega}(t)$ is trapped on the intersection curve between two quadric surfaces.',
    physicalInterpretation:
      'Louis Poinsot visualized torque-free motion geometrically: the inertia ellipsoid $2T = \\boldsymbol{\\omega}\\cdot\\mathbf{I}\\boldsymbol{\\omega}$ rolls without slipping on the fixed invariable plane perpendicular to $\\mathbf{L}_S$. The contact point traces the closed polhode inside the body and the non-repeating herpolhode on the space plane.',
    mathematicalFormulation: {
      summary:
        'Simultaneous conservation of $2T$ and $\\|\\mathbf{L}\\|^2$ constrains $(\\omega_1, \\omega_2, \\omega_3)$ to a closed polhode loop; between major and minor axes runs a hyperbolic separatrix intersecting the intermediate axis.',
      equations: [
        {
          label: 'Poinsot Energy Ellipsoid & Momentum Ellipsoid Invariants',
          latex:
            '\\begin{aligned} I_1\\omega_1^2 + I_2\\omega_2^2 + I_3\\omega_3^2 &= 2T = \\text{const} \\\\ I_1^2\\omega_1^2 + I_2^2\\omega_2^2 + I_3^2\\omega_3^2 &= \\|\\mathbf{L}\\|^2 = \\text{const} \\end{aligned}',
          context:
            'Polhodes encircle the minimum-I and maximum-I axes cleanly while forming saddle separatrices at the middle axis I₂.',
        },
      ],
    },
    visualExplanation: {
      description:
        '3D Poinsot energy ellipsoid intersected by the constant-L momentum sphere showing polhode loops around minor/major axes and the separatrix across I₂.',
      diagram: {
        kind: 'arg-torque-free-motion',
        caption: 'Poinsot intersection: energy ellipsoid 2T = ω·Iω cut by momentum sphere ||L||² = const generating polhodes.',
      },
    },
    workedExample: {
      title: 'Separating Polhode Topology Using ||L||² / (2T)',
      problem:
        'An asteroid has principal moments $I_1 = 2$, $I_2 = 5$, $I_3 = 8\\text{ kg}\\cdot\\text{m}^2$, rotational energy $T = 25\\text{ J}$, and angular momentum $L = 16\\text{ N}\\cdot\\text{m}\\cdot\\text{s}$. Determine whether its polhode encloses the minor ($I_1$) or major ($I_3$) axis.',
      given: ['I_1 = 2', 'I_2 = 5', 'I_3 = 8', '2T = 50', 'L^2 = 256'],
      steps: [
        {
          explanation: 'Compute the effective moment ratio I_eff = L² / (2T).',
          math: 'I_{\\text{eff}} = \\frac{L^2}{2T} = \\frac{256}{50} = 5.12\\text{ kg}\\cdot\\text{m}^2',
        },
        {
          explanation: 'Compare I_eff against intermediate moment I₂ = 5.',
          math: 'I_2 = 5 < I_{\\text{eff}} = 5.12 < I_3 = 8',
        },
      ],
      answer: 'Because I_eff > I₂, the momentum sphere cuts the major-axis caps—the polhode encircles the maximum-inertia axis I₃.',
    },
    simulationId: 'arg-torque-free-polhode',
    checkYourUnderstanding: {
      prompt: 'In Poinsot’s geometric picture of torque-free motion, what traces the polhode curve and what stays fixed in inertial space?',
      options: [
        'ω(t) traces the polhode on the body’s energy ellipsoid while total angular momentum L and the invariable plane stay fixed in space',
        'L(t) varies wildly in inertial space while ω stays frozen',
        'Both the energy ellipsoid and invariable plane spin at rate ψ̇',
        'Kinetic energy T oscillates between minor and major axes',
      ],
      correctIndex: 0,
      explanation: 'External torque is zero, so L and the invariable plane are stationary in inertial space while the ellipsoid rolls along it.',
    },
    keywords: ['torque-free motion', 'Poinsot ellipsoid', 'polhode', 'herpolhode', 'invariable plane', '35.6'],
  },
  {
    id: 'arg-symmetric-top',
    chapterId: 'advanced-rigid-body-dynamics',
    order: 7,
    sectionNumber: '35.7',
    title: 'Symmetric top',
    shortDescription:
      'Closed-form torque-free body-cone and space-cone precession of axially symmetric bodies (I₁ = I₂ ≠ I₃).',
    conceptIntro:
      'Whenever an axisymmetric rigid body (such as a flywheel, spinning football, or cylindrical spacecraft) satisfies $I_1 = I_2 \\neq I_3$, Euler’s torque-free equations solve completely in terms of elementary sines and cosines. The symmetry axis $\\hat{\\mathbf{b}}_3$, angular velocity $\\boldsymbol{\\omega}$, and fixed angular momentum $\\mathbf{L}$ remain strictly coplanar at all times.',
    physicalInterpretation:
      'In the body frame, $\\boldsymbol{\\omega}$ sweeps a circular body cone around $\\hat{\\mathbf{b}}_3$ at frequency $\\Omega_b = \\frac{I_3 - I_1}{I_1}\\omega_3$. Viewed from the lab frame, the body cone rolls without slipping around the fixed space cone centered on $\\mathbf{L}$ at space precession rate $\\dot{\\phi} = L / I_1$—explaining the wobble of an imperfectly thrown football.',
    mathematicalFormulation: {
      summary:
        'Setting $I_1 = I_2$ forces $\\dot{\\omega}_3 = 0$, decoupling $(\\omega_1, \\omega_2)$ into a simple harmonic oscillator whose rate $\\Omega_b$ switches sign between prolate ($I_3 < I_1$) and oblate ($I_3 > I_1$) rotors.',
      equations: [
        {
          label: 'Body Precession Frequency & Space Wobble Cones',
          latex:
            '\\begin{aligned} \\Omega_b &= \\frac{I_3 - I_1}{I_1}\\omega_3, \\qquad \\omega_1(t) = \\omega_\\perp\\cos(\\Omega_b t), \\quad \\omega_2(t) = \\omega_\\perp\\sin(\\Omega_b t) \\\\ \\dot{\\phi}_{\\text{free}} &= \\frac{\\|\\mathbf{L}\\|}{I_1} = \\frac{I_3\\omega_3}{I_1\\cos\\theta} \\end{aligned}',
          context:
            'For oblate disks (I₃ = 2I₁), Ω_b = +ω₃; for prolate rods (I₃ < I₁), the body cone rolls outside the space cone.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Coplanar L, ω, and body symmetry axis b₃ generating rolling space and body cones for oblate and prolate symmetric tops.',
      diagram: {
        kind: 'arg-symmetric-top',
        caption: 'Space cone centered on L and body cone around b₃ rolling without slipping along instantaneous axis ω.',
      },
    },
    workedExample: {
      title: 'Space vs. Body Wobble of Earth’s Chandler Precession',
      problem:
        'A rigid oblate spheroid has $I_1 = I_2 = 1.000$ and $I_3 = 1.0033$ (Earth-like flattening), spinning at $\\omega_3 = 1.0\\text{ rev/day}$ with slight tilt $\\theta \\approx 0.1^\\circ$. Find its body-frame wobble period $T_b = 2\\pi/|\\Omega_b|$ in days.',
      given: ['(I_3 - I_1)/I_1 = 0.0033', '\\omega_3 = 1.0\\text{ rev/day}'],
      steps: [
        {
          explanation: 'Evaluate the body-frame angular frequency Ω_b = ((I₃ − I₁)/I₁) ω₃.',
          math: '\\Omega_b = 0.0033 \\times (2\\pi\\text{ rad/day})',
        },
        {
          explanation: 'Invert the ratio to obtain the Euler rigid-body nutation period in days.',
          math: 'T_b = \\frac{1}{0.0033} \\approx 303\\text{ days}',
        },
      ],
      answer: 'Body-cone pole wobble repeats every ~303 days (elastic mantle stretching extends Earth’s observed Chandler wobble to ~433 days).',
    },
    simulationId: 'arg-torque-free-polhode',
    checkYourUnderstanding: {
      prompt: 'Which three vectors always lie in the same instantaneous plane for any torque-free symmetric top (I₁ = I₂)?',
      options: [
        'Total angular momentum L, instantaneous angular velocity ω, and body symmetry axis b₃',
        'Only b₁, b₂, and the gravitational vector g',
        'Precession axis Z and both transverse inertia axes b₁, b₂',
        'They never lie in the same plane unless ω = 0',
      ],
      correctIndex: 0,
      explanation: 'Since L = I₁ω + (I₃ − I₁)ω₃ b₃, L is strictly a linear combination of ω and b₃, keeping all three coplanar.',
    },
    keywords: ['symmetric top', 'body cone', 'space cone', 'Chandler wobble', '35.7'],
  },
  {
    id: 'arg-heavy-symmetric-top',
    chapterId: 'advanced-rigid-body-dynamics',
    order: 8,
    sectionNumber: '35.8',
    title: 'Heavy symmetric top',
    shortDescription:
      'Lagrangian formulation with cyclic angles φ and ψ, conserved conjugate momenta p_φ and p_ψ, and the 1D effective potential U_eff(cos θ).',
    conceptIntro:
      'Pivot an axisymmetric spinning top at a fixed ground tip a distance $l$ below its center of mass in uniform gravity $g$. Gravity creates a horizontal torque $\\boldsymbol{\\tau} = Mgl\\sin\\theta\\,\\hat{\\mathbf{n}}$ perpendicular to both the vertical $Z$-axis and the symmetry axis $\\hat{\\mathbf{b}}_3$. Although total $\\mathbf{L}$ precesses around $Z$, its vertical projection $p_\\phi = L_Z$ and axial projection $p_\\psi = L_3$ remain strictly conserved.',
    physicalInterpretation:
      'Because the Lagrangian $L(\\theta, \\dot{\\phi}, \\dot{\\theta}, \\dot{\\psi})$ does not depend explicitly on precession $\\phi$ or spin $\\psi$, Routhian reduction collapses the entire 3D heavy top onto a single 1D radial-like motion in $u = \\cos\\theta \\in [-1, 1]$ bouncing inside an effective potential well $U_{\\text{eff}}(u)$.',
    mathematicalFormulation: {
      summary:
        'Conservation of $p_\\phi$, $p_\\psi$, and total mechanical energy $E$ traps $u = \\cos\\theta$ between two roots $u_1 \\le u \\le u_2$ where $U_{\\text{eff}}(u) = E\'$.',
      equations: [
        {
          label: 'Heavy Top Cyclic Momenta & Effective Potential U_eff(u)',
          latex:
            '\\begin{aligned} p_\\phi &= I_1\\dot{\\phi}\\sin^2\\theta + p_\\psi\\cos\\theta = \\text{const}, \\qquad p_\\psi = I_3(\\dot{\\psi} + \\dot{\\phi}\\cos\\theta) = \\text{const} \\\\ E\' &= \\frac{1}{2}I_1\\dot{\\theta}^2 + U_{\\text{eff}}(u), \\qquad U_{\\text{eff}}(u) = \\frac{(p_\\phi - p_\\psi u)^2}{2I_1(1 - u^2)} + Mgl\\,u \\end{aligned}',
          context:
            'Whenever p_φ ≠ ±p_ψ, centrifugal walls diverge as (1 − u²)⁻¹ at u = ±1, preventing the top from hitting the floor unless energy allows.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Pivoted heavy symmetric top alongside its 1D effective potential curve U_eff(u) showing turning bounds u₁ and u₂.',
      diagram: {
        kind: 'arg-heavy-symmetric-top',
        caption: 'Pivoted heavy top and 1D Routh-reduced effective potential well U_eff(cos θ) bounding nutation between u₁ and u₂.',
      },
    },
    workedExample: {
      title: 'Sleep-Condition Stability of a Vertical Heavy Top (θ = 0)',
      problem:
        'A vertical “sleeping” top has $p_\\phi = p_\\psi = I_3 \\omega_3$. Expand $U_{\\text{eff}}(u)$ near $u = 1$ (small $\\theta$) to find the minimum spin $\\omega_{\\text{min}}$ needed to stand upright stably.',
      given: ['p_\\phi = p_\\psi = I_3\\omega_3', 'u = \\cos\\theta \\approx 1 - \\theta^2/2'],
      steps: [
        {
          explanation: 'Simplify U_eff(u) using (1 − u)² / (1 − u²) = (1 − u)/(1 + u) ≈ θ² / 4.',
          math: 'U_{\\text{eff}}(\\theta) \\approx Mgl + \\left(\\frac{(I_3\\omega_3)^2}{8I_1} - \\frac{Mgl}{2}\\right)\\theta^2',
        },
        {
          explanation: 'Require positive quadratic curvature around θ = 0 so gravity cannot tip the top over.',
          math: '(I_3\\omega_3)^2 > 4 I_1 Mgl \\implies \\omega_3 > \\frac{2\\sqrt{I_1 Mgl}}{I_3}',
        },
      ],
      answer: 'The upright sleeping top stays stable only when spin exceeds the critical gyroscopic threshold ω_crit = 2√(I₁Mgl)/I₃.',
    },
    simulationId: 'arg-heavy-top-nutation',
    checkYourUnderstanding: {
      prompt: 'Which generalized coordinates of a heavy symmetric top in uniform gravity are cyclic (ignorable) in its Lagrangian?',
      options: [
        'Precession angle φ and spin angle ψ (giving conserved p_φ = L_Z and p_ψ = L₃)',
        'Only tilt angle θ',
        'Precession φ and tilt θ, leaving spin ψ non-conserved',
        'None; gravity breaks all three rotational symmetries',
      ],
      correctIndex: 0,
      explanation: 'Rotations about vertical Z and symmetry axis b₃ leave both kinetic energy and gravitational potential Mgl cos θ unchanged.',
    },
    keywords: ['heavy symmetric top', 'cyclic coordinates', 'effective potential', 'sleeping top', '35.8'],
  },
  {
    id: 'arg-gyroscopic-precession',
    chapterId: 'advanced-rigid-body-dynamics',
    order: 9,
    sectionNumber: '35.9',
    title: 'Gyroscopic precession',
    shortDescription:
      'Torque-induced angular momentum steering dL/dt = τ, fast vs. slow steady-precession quadratic roots, and the fast-spin limit Ω_p ≈ Mgl/(I₃ω₃).',
    conceptIntro:
      'Instead of letting a horizontally held bicycle wheel fall straight to the ground under gravity, a rapidly spinning wheel sweeps steadily around a horizontal circle. Gravity exerts a torque $\\boldsymbol{\\tau} = \\mathbf{r}_{\\text{cm}} \\times M\\mathbf{g}$ strictly perpendicular to the wheel’s large axial spin angular momentum $\\mathbf{L} \\approx I_3 \\omega_3 \\hat{\\mathbf{b}}_3$, curving $\\mathbf{L}$ sideways rather than pulling the axle downward.',
    physicalInterpretation:
      'Holding tilt fixed ($\\dot{\\theta} = \\ddot{\\theta} = 0$) reduces the exact heavy-top $\\theta$-equation to a quadratic equation in precession rate $\\dot{\\phi} = \\Omega_p$. For sufficiently fast spin, two steady roots emerge: a gentle, commonly observed slow precession $\\Omega_{\\text{slow}} \\approx Mgl / (I_3 \\omega_3)$ and a rapid torque-free-like fast precession $\\Omega_{\\text{fast}} \\approx I_3\\omega_3 / ((I_1 - I_3)\\cos\\theta)$.',
    mathematicalFormulation: {
      summary:
        'Steady circular precession balances gravitational torque against the centrifugal/Euler gyroscopic torque induced by rotating at constant $\\Omega_p$.',
      equations: [
        {
          label: 'Exact Steady Precession Quadratic & Slow Gyroscopic Approximation',
          latex:
            '\\begin{aligned} (I_1 - I_3)\\cos\\theta\\,\\Omega_p^2 - I_3\\omega_3\\,\\Omega_p + Mgl &= 0 \\\\ \\Omega_{\\text{slow}} \\approx \\frac{Mgl}{I_3\\omega_3}, \\qquad \\Omega_{\\text{fast}} &\\approx \\frac{I_3\\omega_3}{(I_1 - I_3)\\cos\\theta} \\end{aligned}',
          context:
            'Notice that increasing spin ω₃ slows steady precession Ω_slow down (1/ω₃ scaling), stabilizing gyroscopes.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Vector increment dL = τ dt steering the gyroscope axle horizontally around the Z axis, plus fast/slow quadratic intersection.',
      diagram: {
        kind: 'arg-gyroscopic-precession',
        caption: 'Gravitational torque τ perpendicular to L rotates L sideways by dL = τ dt at slow rate Ω_p ≈ Mgl / (I₃ω₃).',
      },
    },
    workedExample: {
      title: 'Bicycle-Wheel Gyroscope Precession Rate',
      problem:
        'A bicycle wheel of mass $M = 2.0\\text{ kg}$, axial moment $I_3 = 0.16\\text{ kg}\\cdot\\text{m}^2$, and pivot lever arm $l = 0.25\\text{ m}$ spins at $\\omega_3 = 50\\text{ rad/s}$ horizontally ($g = 9.8\\text{ m/s}^2$). Estimate its slow steady precession rate $\\Omega_p$.',
      given: ['M = 2.0\\text{ kg}', 'I_3 = 0.16\\text{ kg}\\cdot\\text{m}^2', 'l = 0.25\\text{ m}', '\\omega_3 = 50\\text{ rad/s}'],
      steps: [
        {
          explanation: 'Compute gravitational torque τ = Mgl.',
          math: '\\tau = (2.0)(9.8)(0.25) = 4.90\\text{ N}\\cdot\\text{m}',
        },
        {
          explanation: 'Divide by axial spin angular momentum L_spin = I₃ ω₃.',
          math: '\\Omega_p \\approx \\frac{Mgl}{I_3\\omega_3} = \\frac{4.90}{0.16 \\times 50} = \\frac{4.90}{8.0} = 0.6125\\text{ rad/s}',
        },
      ],
      answer: 'The wheel precesses smoothly in the horizontal plane at Ω_p ≈ 0.61 rad/s (about 10.3 s per full revolution).',
    },
    simulationId: 'arg-heavy-top-nutation',
    checkYourUnderstanding: {
      prompt: 'If you double the spin angular speed ω₃ of a fast-spinning heavy gyroscope, what happens to its slow steady precession rate Ω_slow?',
      options: [
        'It is halved (Ω_slow ∝ 1/ω₃)',
        'It doubles (Ω_slow ∝ ω₃)',
        'It quadruples (Ω_slow ∝ ω₃²)',
        'It remains strictly independent of spin rate ω₃',
      ],
      correctIndex: 0,
      explanation: 'Since dL/dt = Ω_slow L = Mgl and L = I₃ω₃, doubling ω₃ cuts the slow precession rate in half.',
    },
    keywords: ['gyroscopic precession', 'steady precession', 'fast root', 'slow root', 'bicycle wheel', '35.9'],
  },
  {
    id: 'arg-nutation',
    chapterId: 'advanced-rigid-body-dynamics',
    order: 10,
    sectionNumber: '35.10',
    title: 'Nutation',
    shortDescription:
      'Nodding oscillation of tilt θ between turning latitudes u₁ and u₂, producing unidirectional, cuspidal, or looping trace patterns.',
    conceptIntro:
      'Unless a spinning top is launched with exact initial $\\dot{\\phi}_0$ matching a steady-precession root, its symmetry axis does not sweep out a flat cone. Instead, it bobs up and down in tilt angle $\\theta(t)$ between two turning circles on the unit sphere—a periodic nodding motion called **nutation**.',
    physicalInterpretation:
      'Look at the equation $\\dot{\\phi} = (p_\\phi - p_\\psi\\cos\\theta)/(I_1\\sin^2\\theta)$: the value of $u^* = p_\\phi / p_\\psi$ where $\\dot{\\phi}$ switches sign dictates the geometric trace painted by the top’s axis on the sky sphere. If $u^*$ lies above $u_2$, precession moves monotonically forward (wavy band); if $u^* = u_2$ (releasing from rest with $\\dot{\\phi}_0 = 0$), sharp cusps form; if $u_1 < u^* < u_2$, retrograde loops appear!',
    mathematicalFormulation: {
      summary:
        'Rapidly spinning tops execute nearly harmonic small-amplitude nutation at frequency $\\omega_{\\text{nut}} \\approx I_3\\omega_3 / I_1$ superimposed atop steady drift $\\Omega_{\\text{slow}}$.',
      equations: [
        {
          label: 'Nutation Frequency & Azimuthal Loop Classification',
          latex:
            '\\begin{aligned} \\dot{\\phi}(\\theta) &= \\frac{p_\\phi - p_\\psi\\cos\\theta}{I_1\\sin^2\\theta}, \\qquad u^* = \\frac{p_\\phi}{p_\\psi} \\\\ \\omega_{\\text{nut}} &\\approx \\frac{I_3\\omega_3}{I_1}, \\qquad \\Delta\\theta_{\\text{cusp}} \\approx \\frac{2 I_1 Mgl \\sin\\theta_0}{(I_3\\omega_3)^2} \\end{aligned}',
          context:
            'Releasing a spinning top from rest gives p_φ = p_ψ cos θ₀, placing u* = u₂ so the axis dips in sharp cusps before bouncing up.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Three classic spherical-locus traces between θ₁ and θ₂: monotonic wavy precession, cuspidal drop (φ̇₀ = 0), and looping retrograde precession.',
      diagram: {
        kind: 'arg-nutation',
        caption: 'Unit-sphere nutation bands (θ₁ ≤ θ ≤ θ₂): unidirectional waves (u* > u₂), cusps (u* = u₂), and loops (u₁ < u* < u₂).',
      },
    },
    workedExample: {
      title: 'Cuspidal Nutation Dip When Releasing a Top From Rest',
      problem:
        'A spinning gyroscope with $I_1 = 0.04\\text{ kg}\\cdot\\text{m}^2$, $I_3\\omega_3 = 1.6\\text{ N}\\cdot\\text{m}\\cdot\\text{s}$, and $Mgl = 2.0\\text{ N}\\cdot\\text{m}$ is released from rest ($\\dot{\\theta}_0 = 0, \\dot{\\phi}_0 = 0$) at tilt $\\theta_0 = 30^\\circ$. Estimate the angular nutation dip depth $\\Delta\\theta$ in degrees.',
      given: ['I_1 = 0.04', 'I_3\\omega_3 = 1.6', 'Mgl = 2.0', '\\theta_0 = 30^\\circ'],
      steps: [
        {
          explanation: 'Evaluate the fast-spin cuspidal nutation amplitude formula Δθ ≈ 2 I₁ Mgl sin θ₀ / (I₃ ω₃)².',
          math: '\\Delta\\theta \\approx \\frac{2(0.04)(2.0)(0.5)}{1.6^2} = \\frac{0.08}{2.56} = 0.03125\\text{ rad}',
        },
        {
          explanation: 'Convert radians to degrees.',
          math: '\\Delta\\theta_{\\text{deg}} = 0.03125 \\times \\frac{180}{\\pi} \\approx 1.79^\\circ',
        },
      ],
      answer: 'The axle dips only ~1.8° below 30° before gyroscopic Coriolis coupling lifts it back in a crisp cusp.',
    },
    simulationId: 'arg-heavy-top-nutation',
    checkYourUnderstanding: {
      prompt: 'When you hold a fast-spinning gyroscope axle stationary at tilt θ₀ (φ̇₀ = 0, θ̇₀ = 0) and gently let go, what path does the tip initially follow?',
      options: [
        'It drops downward first, curves sideways, and rebounds in a periodic series of sharp cusps',
        'It immediately moves horizontally with zero vertical drop',
        'It spirals downward into the table without rising',
        'It moves purely backward against gravity',
      ],
      correctIndex: 0,
      explanation: 'At t = 0 with φ̇₀ = 0, θ̈ > 0 pulls the axle downward to gain precession kinetic energy, creating cuspidal rebounds at u* = cos θ₀.',
    },
    keywords: ['nutation', 'cuspidal motion', 'looping precession', 'turning points', '35.10'],
  },
  {
    id: 'arg-stability-rotation',
    chapterId: 'advanced-rigid-body-dynamics',
    order: 11,
    sectionNumber: '35.11',
    title: 'Stability of rigid-body rotation',
    shortDescription:
      'Linearized Euler eigenvalues, the Tennis-Racket (Dzhanibekov) intermediate-axis instability, and the Explorer-1 major-axis energy dissipation rule.',
    conceptIntro:
      'Try tossing a rectangular book or tennis racket into the air while spinning it about each of its three principal axes ($I_1 < I_2 < I_3$). Spins about the minimum-inertia ($I_1$) and maximum-inertia ($I_3$) axes remain steady, whereas spin about the middle axis ($I_2$) spontaneously flips $180^\\circ$ back and forth—the **Tennis-Racket** or **Dzhanibekov effect**.',
    physicalInterpretation:
      'In a real non-rigid spacecraft with flexing antennas or sloshing fuel, internal friction dissipates kinetic energy $T = L^2 / (2I_{\\text{eff}})$ while total angular momentum $\\mathbf{L}$ stays constant. Minimizing $T$ at fixed $\\|\\mathbf{L}\\|$ forces rotation onto the **maximum-inertia (major) axis** $I_3$—a hard lesson learned when America’s elongated Explorer-1 satellite tumbled from its prolate $I_1$ spin into an end-over-end flat spin in 1958!',
    mathematicalFormulation: {
      summary:
        'Linearizing Euler’s equations around $\\boldsymbol{\\omega}_0 = \\Omega\\hat{\\mathbf{b}}_k$ yields $\\ddot{\\delta}_i + \\lambda_k^2\\delta_i = 0$; instability occurs iff $\\lambda_k^2 < 0$, which happens exclusively at $k = 2$.',
      equations: [
        {
          label: 'Rigid Linear Stability & Major-Axis Energy Sink Rule',
          latex:
            '\\begin{aligned} \\ddot{\\delta}_1 + \\left[\\frac{(I_2 - I_3)(I_2 - I_1)}{I_1 I_3}\\Omega^2\\right]\\delta_1 &= 0 \\quad (\\text{unstable: } I_1 < I_2 < I_3) \\\\ T_{\\min} = \\frac{L^2}{2I_{\\max}} \\le T(t) &\\le \\frac{L^2}{2I_{\\min}} \\quad (\\text{damping drives } \\boldsymbol{\\omega} \\to \\pm\\hat{\\mathbf{b}}_{\\max}) \\end{aligned}',
          context:
            'Purely rigid bodies permit stable spin about I_min and I_max; internal damping destroys I_min stability and stabilizes only I_max.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Comparison of rigid intermediate-axis Dzhanibekov flip separatrices vs. dissipative Explorer-1 spiraling toward the major inertia axis.',
      diagram: {
        kind: 'arg-stability-rotation',
        caption: 'Linearized I₁/I₃ centers vs. I₂ saddle flip, plus internal damping funneling energy down to T_min = L²/(2I_max).',
      },
    },
    workedExample: {
      title: 'Computing the Intermediate-Axis Instability Growth Rate',
      problem:
        'A rigid satellite bus has principal moments $I_1 = 4$, $I_2 = 6$, $I_3 = 10\\text{ kg}\\cdot\\text{m}^2$ and spins about its intermediate axis $b_2$ at $\\Omega = 5.0\\text{ rad/s}$. Find the exponential divergence rate $\\sigma = \\sqrt{-\\lambda_2^2}$ of small perturbations.',
      given: ['I_1 = 4', 'I_2 = 6', 'I_3 = 10', '\\Omega = 5.0\\text{ rad/s}'],
      steps: [
        {
          explanation: 'Evaluate the exponential growth rate formula σ = Ω √[(I₂ − I₁)(I₃ − I₂)/(I₁ I₃)].',
          math: '\\sigma = 5.0\\sqrt{\\frac{(6 - 4)(10 - 6)}{4 \\times 10}} = 5.0\\sqrt{\\frac{8}{40}} = 5.0\\sqrt{0.2}',
        },
        {
          explanation: 'Compute numerical value of σ.',
          math: '\\sigma \\approx 5.0 \\times 0.4472 = 2.236\\text{ s}^{-1}',
        },
      ],
      answer: 'Small off-axis wobbles grow exponentially at σ ≈ 2.24 s⁻¹ (e-folding every 0.45 s), triggering periodic 180° flips.',
    },
    simulationId: 'arg-aerospace-stability',
    checkYourUnderstanding: {
      prompt: 'After the 1958 Explorer-1 satellite taught engineers about internal energy dissipation, which principal axis must a passive spin-stabilized spacecraft spin around?',
      options: [
        'The major principal axis (largest moment of inertia I_max), which minimizes kinetic energy for fixed L',
        'The minor principal axis (smallest moment of inertia I_min)',
        'The intermediate principal axis I_mid',
        'Any axis as long as total mass exceeds 100 kg',
      ],
      correctIndex: 0,
      explanation: 'Internal structural flexing drains kinetic energy T = L²/(2I) while L stays conserved, driving the spacecraft to I_max.',
    },
    keywords: ['intermediate-axis theorem', 'Dzhanibekov effect', 'Explorer-1', 'major-axis rule', '35.11'],
  },
  {
    id: 'arg-aerospace-applications',
    chapterId: 'advanced-rigid-body-dynamics',
    order: 12,
    sectionNumber: '35.12',
    title: 'Applications in aerospace engineering',
    shortDescription:
      'Reaction wheels, control moment gyroscopes (CMGs), dual-spin gyrostats, gravity-gradient stabilization, and strapdown inertial attitude estimators.',
    conceptIntro:
      'Every spacecraft, satellite, drone, and launch vehicle relies on gyroscopic rigid-body mechanics to point solar panels, telescopes, and antennas accurately without burning propellant. Engineers harness conservation of angular momentum internally via **reaction wheels**, high-torque **control moment gyroscopes (CMGs)**, **dual-spin gyrostats**, and passive **gravity-gradient booms**.',
    physicalInterpretation:
      'In a 3-axis reaction wheel system, spinning an internal flywheel up by $\\Delta h_w$ imparts an equal and opposite impulse $-\\Delta h_w$ to the spacecraft bus because total momentum $\\mathbf{L}_{\\text{tot}} = \\mathbf{I}_s\\boldsymbol{\\omega} + \\mathbf{h}_w$ is conserved. Meanwhile, CMGs tilt a spinning rotor gimbal to generate amplified gyroscopic output torque $\\boldsymbol{\\tau}_{\\text{cmg}} = -\\dot{\\boldsymbol{\\gamma}} \\times \\mathbf{h}_w$ used on the International Space Station and agile imaging satellites.',
    mathematicalFormulation: {
      summary:
        'Euler’s equation generalized to internal flywheel momentum $\\mathbf{h}_w(t)$ plus passive orbital gravity-gradient restoring torque governs spacecraft attitude control.',
      equations: [
        {
          label: 'Gyrostat Equation & Gravity-Gradient Restoring Torque',
          latex:
            '\\begin{aligned} \\mathbf{I}_s\\dot{\\boldsymbol{\\omega}} + \\boldsymbol{\\omega} \\times (\\mathbf{I}_s\\boldsymbol{\\omega} + \\mathbf{h}_w) &= \\boldsymbol{\\tau}_{\\text{ext}} - \\dot{\\mathbf{h}}_w \\\\ \\tau_{\\text{gg}} &= -\\frac{3}{2} n_{\\text{orb}}^2 (I_{\\text{roll}} - I_{\\text{yaw}})\\sin(2\\theta) \\end{aligned}',
          context:
            'Tilting an elongated gravity-gradient satellite (I_roll > I_yaw) creates passive tidal alignment toward nadir.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Spacecraft reaction-wheel momentum exchange bus alongside an orbiting gravity-gradient dumbbell experiencing differential nadir pull.',
      diagram: {
        kind: 'arg-aerospace-applications',
        caption: 'Internal momentum exchange (I_s ω + h_w = const), CMG gimbal torque τ = −γ̇ × h_w, and orbital gravity gradient.',
      },
    },
    workedExample: {
      title: 'Sizing a Reaction-Wheel Spin Change for a Telescope Slew',
      problem:
        'An orbital telescope with bus inertia $I_s = 120\\text{ kg}\\cdot\\text{m}^2$ rests motionless ($\\omega_0 = 0, h_{w0} = 0$). To rotate the telescope at $\\omega_s = 0.04\\text{ rad/s}$ using a reaction wheel of inertia $I_w = 0.08\\text{ kg}\\cdot\\text{m}^2$, what wheel speed $\\Omega_w$ is required?',
      given: ['I_s = 120\\text{ kg}\\cdot\\text{m}^2', '\\omega_s = 0.04\\text{ rad/s}', 'I_w = 0.08\\text{ kg}\\cdot\\text{m}^2'],
      steps: [
        {
          explanation: 'Apply internal conservation of angular momentum I_s ω_s + I_w Ω_w = 0.',
          math: '\\Omega_w = -\\frac{I_s}{I_w}\\omega_s = -\\frac{120}{0.08}(0.04)',
        },
        {
          explanation: 'Evaluate the opposite wheel spin rate in rad/s.',
          math: '\\Omega_w = -1500 \\times 0.04 = -60.0\\text{ rad/s} \\approx -573\\text{ rpm}',
        },
      ],
      answer: 'The reaction wheel must spin up to −60.0 rad/s (opposite direction) to slew the spacecraft at +0.04 rad/s.',
    },
    simulationId: 'arg-aerospace-stability',
    checkYourUnderstanding: {
      prompt: 'How does a single-gimbal Control Moment Gyroscope (CMG) generate much larger torque than a comparable reaction wheel motor?',
      options: [
        'Tilting a high-angular-momentum spinning rotor redirects h_w sideways, yielding amplified torque τ = −γ̇ × h_w',
        'CMGs violate conservation of total angular momentum during slews',
        'CMGs eject cold gas propellant continuously through the gimbal bearings',
        'CMGs reduce the spacecraft inertia I_s to zero',
      ],
      correctIndex: 0,
      explanation: 'A modest gimbal slew rate γ̇ rotates an already large flywheel momentum vector h_w, producing torque amplification proportional to h_w.',
    },
    keywords: ['reaction wheel', 'CMG', 'gyrostat', 'gravity gradient', 'aerospace', 'attitude control', '35.12'],
  },
];
