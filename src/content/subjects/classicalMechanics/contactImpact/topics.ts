import type { TopicItem } from '../../../../types/physics';

export const CONTACT_IMPACT_TOPICS: TopicItem[] = [
  {
    id: 'cim-unilateral-constraints',
    chapterId: 'contact-impact-mechanics',
    order: 1,
    sectionNumber: '36.1',
    title: 'Unilateral constraints',
    shortDescription:
      'Replace bilateral equality constraints with inequality non-penetration bounds g_n(q) ≥ 0 and the Signorini–Fichera complementarity condition.',
    conceptIntro:
      'Unlike a bead fixed on a rigid wire (g(q) = 0), a body resting on a table or inside a funnel can lift off whenever the surface would otherwise have to pull rather than push. Mathematically, this is an inequality or unilateral constraint g_n(q) ≥ 0 where the normal gap function measures the signed distance along the outward surface normal.',
    physicalInterpretation:
      'A unilateral constraint acts as a one-way mechanical switch: either a non-negative gap separates the bodies with zero normal reaction (free flight), or the gap closes to zero while a non-negative compressive force pushes them apart. Tension/adhesion is forbidden, giving rise to non-smooth switching events at touchdown and liftoff.',
    mathematicalFormulation: {
      summary:
        'Using the gap function g_n(q) and Lagrange multiplier λ_n, unilateral non-penetration obeys the Signorini–Fichera complementarity law:',
      equations: [
        {
          label: 'Signorini–Fichera Complementarity',
          latex: 'g_n(\\mathbf{q}) \\ge 0, \\quad \\lambda_n \\ge 0, \\quad g_n(\\mathbf{q})\\,\\lambda_n = 0',
          context: 'At least one of gap g_n or compressive multiplier λ_n must vanish identically at all times.',
        },
        {
          label: 'Velocity-Level Complementarity (on g_n = 0)',
          latex: '\\dot{g}_n = \\mathbf{W}_n^T \\dot{\\mathbf{q}} \\ge 0, \\quad \\lambda_n \\ge 0, \\quad \\dot{g}_n\\lambda_n = 0',
          context: 'When contact is closed, separating normal velocity prevents sustained reaction.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Plot of the gap function g_n versus normal force λ_n forming the classic L-shaped complementarity graph along the positive axes.',
      diagram: {
        kind: 'cim-unilateral-constraints',
        caption: 'Signorini complementarity: non-penetration g_n ≥ 0, compressive reaction λ_n ≥ 0, and g_n λ_n = 0.',
      },
    },
    workedExample: {
      title: 'Liftoff threshold on a vertical harmonic shaker',
      problem:
        'A small block of mass m = 0.5 kg rests unattached on a horizontal plate oscillating vertically with displacement y_p(t) = A sin(ωt), where ω = 20 rad/s and g = 9.81 m/s². Find the maximum amplitude A_crit before unilateral liftoff occurs.',
      given: ['m = 0.5 kg', 'ω = 20 rad/s', 'g = 9.81 m/s²', 'Unilateral gap g_n = y_b − y_p ≥ 0'],
      steps: [
        {
          explanation: 'While in contact (g_n = 0), the normal reaction must sustain the downward plate acceleration:',
          math: '\\lambda_n(t) = m(g + \\ddot{y}_p) = m(g - A\\omega^2\\sin\\omega t)',
        },
        {
          explanation: 'Enforce the unilateral sign bound λ_n(t) ≥ 0 at peak downward plate acceleration (sin ωt = +1):',
          math: 'g - A_{\\text{crit}}\\omega^2 = 0 \\implies A_{\\text{crit}} = \\frac{g}{\\omega^2} = \\frac{9.81}{400}',
        },
      ],
      answer: 'A_crit = 0.0245 m (2.45 cm); for larger amplitudes λ_n drops to zero and the block enters ballistic flight.',
    },
    simulationId: 'cim-unilateral-friction',
    checkYourUnderstanding: {
      prompt: 'In the Signorini complementarity law g_n ≥ 0, λ_n ≥ 0, g_n λ_n = 0, what physically happens if λ_n = +12 N?',
      options: [
        'The normal gap must satisfy g_n = 0 (active compressive contact)',
        'The body accelerates upward through the obstacle',
        'The gap must be strictly positive (g_n > 0)',
        'Tangential friction becomes negative',
      ],
      correctIndex: 0,
      explanation: 'Because g_n λ_n = 0 and λ_n > 0, the gap function g_n must be identically zero.',
    },
    keywords: ['unilateral constraints', 'Signorini', 'complementarity', 'gap function', '36.1'],
  },
  {
    id: 'cim-contact-forces',
    chapterId: 'contact-impact-mechanics',
    order: 2,
    sectionNumber: '36.2',
    title: 'Contact forces',
    shortDescription:
      'Compare rigid Lagrange-multiplier contact reactions against compliant Hertzian and Hunt–Crossley penalty contact models.',
    conceptIntro:
      'Contact forces can be modeled either as infinitely stiff constraint reactions λ_n deduced from inverse dynamics (the rigid-body Limit), or as local constitutive laws relating small elastic indentation δ = max(0, −g_n) and indentation speed δ̇ to normal force.',
    physicalInterpretation:
      'Real solids deform microscopically over tiny contact patches. Hertzian elasticity predicts a nonlinear spring law F_n = k δ^(3/2) between curved spheres, while Hunt–Crossley damping adds hysteresis k_c δ^(3/2) δ̇ so force vanishes smoothly at both touchdown (δ = 0) and separation without unphysical tensile jumps.',
    mathematicalFormulation: {
      summary:
        'Depending on whether rigidity or surface compliance dominates, contact forces follow either constraint projection or nonlinear viscoelastic constitutive relations:',
      equations: [
        {
          label: 'Hertz–Hunt–Crossley Normal Contact',
          latex: 'F_n(\\delta,\\dot{\\delta}) = k_H\\delta^{3/2}\\!\\left(1 + \\frac{3(1 - e)}{4}\\frac{\\dot{\\delta}}{v_{\\text{in}}}\\right)_+, \\quad k_H = \\frac{4}{3}E^*\\sqrt{R^*}',
          context: 'Nonlinear elastic indentation combined with velocity-proportional viscoelastic dissipation.',
        },
        {
          label: 'Rigid Constrained Force Balance',
          latex: 'M(\\mathbf{q})\\ddot{\\mathbf{q}} + \\mathbf{h}(\\mathbf{q},\\dot{\\mathbf{q}}) = \\mathbf{W}_n\\lambda_n + \\mathbf{W}_t\\lambda_t',
          context: 'Generalized inertia balanced against constraint Jacobian columns W_n and W_t.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Cross-section of an elastic contact patch of radius a under indentation δ contrasting rigid point contact with Hertzian pressure distribution.',
      diagram: {
        kind: 'cim-contact-forces',
        caption: 'Hertzian contact ellipse p(r) = p₀√(1 − r²/a²) vs. rigid point constraint reaction λ_n.',
      },
    },
    workedExample: {
      title: 'Effective modulus and peak Hertz indentation',
      problem:
        'Two identical steel spheres (R = 0.05 m, E = 200 GPa, ν = 0.30) compress under a normal force F_n = 1000 N. Compute the reduced radius R*, effective modulus E*, and static indentation depth δ.',
      given: ['R₁ = R₂ = 0.05 m', 'E = 2.0 × 10¹¹ Pa', 'ν = 0.30', 'F_n = 1000 N'],
      steps: [
        {
          explanation: 'Compute reduced radius R* and effective plane-strain contact modulus E*:',
          math: 'R^* = \\frac{R}{2} = 0.025\\text{ m}, \\quad \\frac{1}{E^*} = \\frac{2(1-\\nu^2)}{E} \\implies E^* = \\frac{200\\text{ GPa}}{2(0.91)} \\approx 109.9\\text{ GPa}',
        },
        {
          explanation: 'Invert F_n = (4/3) E* √R* δ^(3/2):',
          math: 'k_H = \\frac{4}{3}(1.099\\times 10^{11})\\sqrt{0.025} \\approx 2.32\\times 10^{10}\\text{ N/m}^{3/2}, \\quad \\delta = (F_n/k_H)^{2/3} \\approx 12.3\\,\\mu\\text{m}',
        },
      ],
      answer: 'R* = 2.5 cm, E* ≈ 109.9 GPa, and elastic indentation δ ≈ 12.3 μm.',
    },
    simulationId: 'cim-unilateral-friction',
    checkYourUnderstanding: {
      prompt: 'Why is Hunt–Crossley damping (c δ^(3/2) δ̇) preferred over linear Kelvin–Voigt damping (kδ + cδ̇) for compliant impacts?',
      options: [
        'It avoids an unphysical tensile "sticky" force jump at initial impact and liftoff where δ = 0',
        'It makes the spring constant linear in δ',
        'It eliminates the need to track g_n ≥ 0',
        'It violates Newton’s third law during compression',
      ],
      correctIndex: 0,
      explanation: 'At δ = 0, linear Kelvin–Voigt damping produces nonzero -c v_out tension right before separation; multiplying by δ^(3/2) ensures F_n → 0 smoothly at the boundary.',
    },
    keywords: ['contact forces', 'Hertz contact', 'Hunt-Crossley', 'compliance', 'penalty method', '36.2'],
  },
  {
    id: 'cim-frictional-contact',
    chapterId: 'contact-impact-mechanics',
    order: 3,
    sectionNumber: '36.3',
    title: 'Frictional contact',
    shortDescription:
      'Formulate Coulomb’s dry friction cone, sticking versus slipping set-valued inclusions, and Painlevé wedging paradoxes.',
    conceptIntro:
      'Dry friction resists relative tangential motion up to a threshold proportional to the normal contact force λ_n. Rather than a smooth function of slip speed, ideal Coulomb friction is a maximal dissipation set-valued law forming a conical boundary in (F_t, λ_n) force space.',
    physicalInterpretation:
      'Inside the static cone (|λ_t| < μ_s λ_n), the contact sticks with zero relative tangential velocity (v_t = 0) and λ_t acts as a constraint force. On the boundary of the cone, sliding ensues with kinetic friction opposing the slip direction v_t/|v_t|. In certain asymmetric tilted-rod geometries, friction-normal coupling can even trigger Painlevé non-uniqueness or self-locking.',
    mathematicalFormulation: {
      summary:
        'Coulomb’s law expresses maximal tangential dissipation inside the friction cone K_μ:',
      equations: [
        {
          label: '2D/3D Coulomb Friction Cone',
          latex: '\\|\\boldsymbol{\\lambda}_t\\| \\le \\mu\\,\\lambda_n, \\qquad \\mathbf{v}_t \\neq \\mathbf{0} \\implies \\boldsymbol{\\lambda}_t = -\\mu\\,\\lambda_n\\frac{\\mathbf{v}_t}{\\|\\mathbf{v}_t\\|}',
          context: 'Tangential reaction lies inside or on the cone boundary opposite to relative slip.',
        },
        {
          label: 'Maximum Dissipation Principle',
          latex: '\\boldsymbol{\\lambda}_t \\in \\arg\\min_{\\|\\mathbf{f}\\| \\le \\mu\\lambda_n} \\mathbf{f} \\cdot \\mathbf{v}_t',
          context: 'Frictional force selects the admissible cone point maximizing energy dissipation rate.',
        },
      ],
    },
    visualExplanation: {
      description:
        'The 3D Coulomb friction cone in (λ_tx, λ_ty, λ_n) force space illustrating interior stick states versus sliding vectors on the conical boundary.',
      diagram: {
        kind: 'cim-frictional-contact',
        caption: 'Coulomb friction cone ||λ_t|| ≤ μ λ_n: interior stick states vs. boundary sliding reactions.',
      },
    },
    workedExample: {
      title: 'Critical incline angle and kinetic slip acceleration',
      problem:
        'A 4.0 kg block sits on a ramp inclined at θ = 30° with μ_s = 0.50 and μ_k = 0.35. Determine whether it slides, and if so, compute its down-ramp acceleration.',
      given: ['m = 4.0 kg', 'θ = 30°', 'μ_s = 0.50', 'μ_k = 0.35', 'g = 9.81 m/s²'],
      steps: [
        {
          explanation: 'Compare required down-slope holding force mg sin θ to static cone capacity μ_s mg cos θ:',
          math: '\\tan 30^\\circ = 0.5774 > \\mu_s = 0.50 \\implies \\text{exceeds static friction cone (slips)}',
        },
        {
          explanation: 'During slip, evaluate normal reaction and net down-ramp acceleration using μ_k:',
          math: 'a = g(\\sin 30^\\circ - \\mu_k\\cos 30^\\circ) = 9.81(0.500 - 0.35\\times 0.866) \\approx 1.93\\text{ m/s}^2',
        },
      ],
      answer: 'The block exceeds the critical angle arctan(0.50) = 26.6° and accelerates down the ramp at 1.93 m/s².',
    },
    simulationId: 'cim-unilateral-friction',
    checkYourUnderstanding: {
      prompt: 'When a block is in static sticking contact (v_t = 0) on a 15° ramp with μ_s = 0.60, what is the magnitude of the friction force?',
      options: [
        'Exactly mg sin 15°, strictly inside the cone (< μ_s mg cos 15°)',
        'Always equal to μ_s mg cos 15°',
        'Zero whenever v_t = 0',
        'Equal to μ_k mg cos 15°',
      ],
      correctIndex: 0,
      explanation: 'Static friction is a reactive constraint force matching the applied tangential load mg sin θ as long as it remains within the cone μ_s λ_n.',
    },
    keywords: ['Coulomb friction', 'friction cone', 'stick-slip', 'Painleve paradox', '36.3'],
  },
  {
    id: 'cim-impact-dynamics',
    chapterId: 'contact-impact-mechanics',
    order: 4,
    sectionNumber: '36.4',
    title: 'Impact dynamics',
    shortDescription:
      'Analyze singular velocity jumps, Dirac-like collision forces, and the rigid-body impact limit Δt → 0.',
    conceptIntro:
      'When two stiff bodies collide with nonzero closing speed (g_n = 0, ġ_n < 0), contact occurs over milliseconds with peak stresses far exceeding static weights. Impact dynamics takes the asymptotic limit Δt → 0 where positions remain fixed while generalized velocities undergo an instantaneous finite discontinuity.',
    physicalInterpretation:
      'Integrating Newton’s second law over the infinitesimal impact interval [t^−, t^+] turns bounded non-impulsive forces (like gravity or springs) to zero impulse while concentrating the diverging contact force into a finite impulse P = ∫ F dt. Compression absorbs relative kinetic energy into local deformation, and restitution partially recovers it.',
    mathematicalFormulation: {
      summary:
        'Integrating the equation of motion across the impact duration Δt → 0 converts differential acceleration into an algebraic velocity jump:',
      equations: [
        {
          label: 'Impulse–Momentum Jump Law',
          latex: 'M(\\mathbf{q})\\!\\left(\\dot{\\mathbf{q}}^+ - \\dot{\\mathbf{q}}^-\\right) = \\mathbf{W}_n\\,P_n + \\mathbf{W}_t\\,P_t',
          context: 'Positions q remain frozen while velocities jump instantaneously via normal and tangential impulses.',
        },
        {
          label: 'Effective Normal Inertia (Delassus Scalar)',
          latex: 'm_{\\text{eff}}^{-1} = \\mathbf{W}_n^T M^{-1} \\mathbf{W}_n = \\frac{1}{m_1} + \\frac{(\\mathbf{r}_1\\times\\hat{\\mathbf{n}})^2}{I_1} + \\frac{1}{m_2} + \\frac{(\\mathbf{r}_2\\times\\hat{\\mathbf{n}})^2}{I_2}',
          context: 'Inverse apparent inertia at the contact point combining linear and rotational compliance.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Narrow high-amplitude force pulse F_n(t) during Δt → 0 contrasted against a smooth step discontinuity in normal velocity v_n(t).',
      diagram: {
        kind: 'cim-impact-dynamics',
        caption: 'Asymptotic rigid impact limit: finite impulse P_n = ∫F_n dt produces instantaneous velocity jump Δv_n.',
      },
    },
    workedExample: {
      title: 'Effective normal mass of an eccentric rod collision',
      problem:
        'A uniform slender rod of mass m = 3.0 kg and length L = 1.2 m strikes a rigid anvil at distance d = 0.40 m from its center of mass perpendicular to the rod axis. Find its effective contact mass m_eff.',
      given: ['m = 3.0 kg', 'L = 1.2 m', 'd = 0.40 m', 'I_cm = mL²/12'],
      steps: [
        {
          explanation: 'Compute centroidal moment of inertia I_cm:',
          math: 'I_{\\text{cm}} = \\frac{1}{12}(3.0)(1.2)^2 = 0.36\\text{ kg}\\cdot\\text{m}^2',
        },
        {
          explanation: 'Apply the single-point Delassus inverse-mass formula m_eff⁻¹ = 1/m + d²/I_cm:',
          math: '\\frac{1}{m_{\\text{eff}}} = \\frac{1}{3.0} + \\frac{0.40^2}{0.36} = 0.3333 + 0.4444 = 0.7778\\text{ kg}^{-1} \\implies m_{\\text{eff}} \\approx 1.29\\text{ kg}',
        },
      ],
      answer: 'm_eff = 1.29 kg — less than half the rod’s actual mass because eccentric impact diverts momentum into angular spin.',
    },
    simulationId: 'cim-impulse-restitution',
    checkYourUnderstanding: {
      prompt: 'During an idealized rigid-body impact as duration Δt → 0, what happens to the impulse contributed by gravity mg?',
      options: [
        'Its impulse mg Δt vanishes as Δt → 0 compared to the finite collision impulse P_n',
        'Gravity dominates the velocity jump',
        'Gravity doubles the restitution coefficient',
        'Positions jump linearly with g Δt',
      ],
      correctIndex: 0,
      explanation: 'Non-impulsive finite forces integrate to zero over an infinitesimal impact duration Δt → 0.',
    },
    keywords: ['impact dynamics', 'velocity jump', 'effective mass', 'Delassus scalar', '36.4'],
  },
  {
    id: 'cim-impulse-collision',
    chapterId: 'contact-impact-mechanics',
    order: 5,
    sectionNumber: '36.5',
    title: 'Impulse-based collision models',
    shortDescription:
      'Track normal-tangential impulse evolution in P_n pseudo-time (Darboux–Keller) to resolve sticking, slip deceleration, and slip reversal.',
    conceptIntro:
      'In a rough eccentric collision, normal impulse P_n and tangential friction impulse P_t are coupled through rotation: normal force torques the body and alters tangential contact velocity v_t, sometimes stopping sliding mid-impact or even reversing the slip direction.',
    physicalInterpretation:
      'Rather than solving a single algebraic equation with fixed sliding sign, Darboux–Keller incremental impulse dynamics uses the strictly increasing normal impulse P_n as a pseudo-time variable. Integrating dv/dP_n = W(n + sgn_t μ t) reveals exact switching instants where sliding halts (stick) or crosses zero (slip reversal).',
    mathematicalFormulation: {
      summary:
        'In normal-impulse space P_n, contact velocity evolves linearly along each constant-slip segment via the 2×2 Delassus matrix W:',
      equations: [
        {
          label: 'Darboux–Keller Differential Impulse Law',
          latex: '\\frac{d}{dP_n}\\begin{pmatrix}v_n\\\\v_t\\end{pmatrix} = \\begin{pmatrix}W_{nn} & W_{nt}\\\\W_{nt} & W_{tt}\\end{pmatrix}\\begin{pmatrix}1\\\\\\gamma\\end{pmatrix}, \\quad \\gamma = \\frac{dP_t}{dP_n}',
          context: 'Here γ = −μ sign(v_t) while slipping, or γ = −W_nt/W_tt if |W_nt/W_tt| ≤ μ during stick.',
        },
        {
          label: 'Impulse-Space Stick Condition',
          latex: 'v_t = 0 \\;\\land\\; \\left|\\frac{W_{nt}}{W_{tt}}\\right| \\le \\mu \\implies P_t \\text{ locks contact at } v_t = 0',
          context: 'If off-diagonal coupling stays within the friction cone, the contact sticks permanently.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Hodograph trajectory of contact velocity (v_t, v_n) plotted across compression and restitution showing a kink when hitting the v_t = 0 stick line.',
      diagram: {
        kind: 'cim-impulse-collision',
        caption: 'Velocity-space impact trajectory (v_t, v_n): compression (v_n < 0), v_t = 0 stick or slip reversal, and restitution.',
      },
    },
    workedExample: {
      title: 'Deciding stick vs. slip reversal in impulse space',
      problem:
        'An eccentric impact produces Delassus entries W_nt = 0.60 kg⁻¹ and W_tt = 1.50 kg⁻¹. If the contact reaches v_t = 0 mid-compression with friction μ = 0.30, does it stick or reverse slip?',
      given: ['W_nt = 0.60 kg⁻¹', 'W_tt = 1.50 kg⁻¹', 'μ = 0.30'],
      steps: [
        {
          explanation: 'Compute the tangential-to-normal impulse ratio required to maintain v_t = 0:',
          math: '|\\gamma_{\\text{stick}}| = \\frac{|W_{nt}|}{W_{tt}} = \\frac{0.60}{1.50} = 0.40',
        },
        {
          explanation: 'Compare |γ_stick| with the friction cone slope μ = 0.30:',
          math: '0.40 > \\mu = 0.30 \\implies \\text{cannot stick; tangential slip reverses direction!}',
        },
      ],
      answer: 'Because |W_nt/W_tt| = 0.40 > μ = 0.30, the contact immediately enters slip reversal.',
    },
    simulationId: 'cim-impulse-restitution',
    checkYourUnderstanding: {
      prompt: 'Why is the normal impulse P_n used as the integration variable instead of physical time t in Darboux–Keller impact modeling?',
      options: [
        'P_n increases monotonically during impact even in the rigid limit Δt → 0 without knowing microscopic contact stiffness',
        'Physical time t becomes negative during restitution',
        'P_n eliminates tangential impulses automatically',
        'Energy cannot change in P_n space',
      ],
      correctIndex: 0,
      explanation: 'Using normal impulse P_n avoids needing microscopic force-time curves while resolving intermediate stick and slip reversals accurately.',
    },
    keywords: ['impulse-based collision', 'Darboux-Keller', 'Delassus matrix', 'slip reversal', '36.5'],
  },
  {
    id: 'cim-restitution-laws',
    chapterId: 'contact-impact-mechanics',
    order: 6,
    sectionNumber: '36.6',
    title: 'Restitution laws',
    shortDescription:
      'Contrast Newton (kinematic), Poisson (kinetic/impulse), and Stronge (energetic) restitution laws under friction and eccentricity.',
    conceptIntro:
      'Three classical closure hypotheses determine when restitution stops: Newton fixes the exit-to-entry normal speed ratio, Poisson fixes the restitution-to-compression impulse ratio, and Stronge fixes the recovered-to-absorbed normal work ratio.',
    physicalInterpretation:
      'For central frictionless collisions, Newton, Poisson, and Stronge are mathematically identical. Once friction couples with eccentricity (W_nt ≠ 0), however, Newton and Poisson can spuriously create kinetic energy if slip reverses mid-impact. Only Stronge’s energetic coefficient guarantees thermodynamic passivity (ΔKE ≤ 0) for every passive collision.',
    mathematicalFormulation: {
      summary:
        'Let P_c mark the end of compression (where v_n = 0) and W_n = ∫ v_n dP_n measure normal impulse work:',
      equations: [
        {
          label: 'Newton (Kinematic) & Poisson (Impulse) Laws',
          latex: 'e_N = -\\frac{v_n^+}{v_n^-}, \\qquad e_P = \\frac{P_n^+ - P_c}{P_c} = \\frac{P_r}{P_c}',
          context: 'Kinematic velocity ratio vs. impulse-phase ratio; can diverge when slip reverses.',
        },
        {
          label: 'Stronge (Energetic) Restitution Law',
          latex: 'e_*^2 = -\\frac{W_{n,r}}{W_{n,c}} = -\\frac{\\int_{P_c}^{P_f} v_n\\,dP_n}{\\int_0^{P_c} v_n\\,dP_n} \\implies \\Delta T \\le 0',
          context: 'Strictly bounds recovered normal work by e_*² times absorbed compression work, guaranteeing energy dissipation.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Work-impulse area diagram v_n(P_n) comparing compression area |W_c|, restitution area W_r, and Poisson P_r = e P_c termination.',
      diagram: {
        kind: 'cim-restitution-laws',
        caption: 'Stronge energetic ratio e_*² = W_r/|W_c| in v_n vs. P_n work space guarantees passive energy loss.',
      },
    },
    workedExample: {
      title: 'Calculating Stronge energetic rebound work',
      problem:
        'During compression of an eccentric rough impact, normal deformation absorbs |W_c| = 12.0 J. Using Stronge’s energetic restitution coefficient e_* = 0.80, compute the normal work W_r released during restitution and total normal energy dissipated.',
      given: ['|W_c| = 12.0 J', 'e_* = 0.80'],
      steps: [
        {
          explanation: 'Apply Stronge’s work-ratio definition W_r = e_*² |W_c|:',
          math: 'W_r = (0.80)^2(12.0\\text{ J}) = 0.64 \\times 12.0 = 7.68\\text{ J}',
        },
        {
          explanation: 'Subtract recovered work from absorbed compression work for the normal hysteresis loss:',
          math: '\\Delta E_{\\text{normal}} = |W_c| - W_r = 12.0 - 7.68 = 4.32\\text{ J}',
        },
      ],
      answer: 'W_r = 7.68 J is returned during restitution while 4.32 J is irreversibly dissipated in normal deformation.',
    },
    simulationId: 'cim-impulse-restitution',
    checkYourUnderstanding: {
      prompt: 'Which restitution law is guaranteed never to increase total mechanical kinetic energy during a rough eccentric impact with slip reversal?',
      options: [
        'Stronge’s energetic restitution law (e_*² = W_r / |W_c|)',
        'Newton’s kinematic restitution law (e_N = −v_n⁺ / v_n⁻)',
        'Zero-friction approximation',
        'Anti-restitution negative impulse',
      ],
      correctIndex: 0,
      explanation: 'Newton and Poisson can occasionally violate energy passivity during rough slip reversal, whereas Stronge’s normal-work ratio strictly enforces ΔKE ≤ 0.',
    },
    keywords: ['restitution laws', 'Newton', 'Poisson', 'Stronge', 'energetic restitution', '36.6'],
  },
  {
    id: 'cim-simultaneous-impacts',
    chapterId: 'contact-impact-mechanics',
    order: 7,
    sectionNumber: '36.7',
    title: 'Multiple simultaneous impacts',
    shortDescription:
      'Solve multi-contact Delassus Linear Complementarity Problems (LCP) and contrast simultaneous rigid approximations with sequential Newton’s cradle wave propagation.',
    conceptIntro:
      'When a body impacts a corner (touching floor and wall simultaneously) or a ball strikes a row of touching spheres in a Newton’s cradle, multiple contacts go active at once. How the impulses distribute across the network depends critically on compliance and contact-wave ordering.',
    physicalInterpretation:
      'In a rigid Linear Complementarity Problem (Moreau–Jean LCP), all active contacts couple through a global symmetric positive semidefinite Delassus matrix W = J M⁻¹ J^T. For Newton’s cradle with steel spheres, tiny elastic Hertzian wave delays mean spheres interact sequentially pair-by-pair—explaining why K incoming balls cleanly eject K outgoing balls.',
    mathematicalFormulation: {
      summary:
        'Simultaneous multi-contact rigid impacts satisfy a coupled Linear Complementarity Problem over contact impulses Λ:',
      equations: [
        {
          label: 'Delassus Multi-Contact LCP',
          latex: '\\mathbf{v}_n^+ + e\\,\\mathbf{v}_n^- = \\mathbf{W}\\boldsymbol{\\Lambda} + (1+e)\\mathbf{v}_n^- \\ge \\mathbf{0}, \\quad \\boldsymbol{\\Lambda} \\ge \\mathbf{0}, \\quad \\boldsymbol{\\Lambda}^T(\\mathbf{v}_n^+ + e\\mathbf{v}_n^-) = 0',
          context: 'Each contact either separates with zero impulse (Λ_i = 0) or rebounds at its restitution bound.',
        },
        {
          label: 'Projected Gauss–Seidel Iteration',
          latex: '\\Lambda_i^{(k+1)} = \\max\\!\\left(0,\\; -\\frac{b_i + \\sum_{j\\neq i} W_{ij}\\Lambda_j^{(k+)}}{W_{ii}}\\right)',
          context: 'Iterative solver sweeping across contacts while clamping non-tensile impulses Λ_i ≥ 0.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Five-sphere Newton’s cradle comparing sequential elastic wave transmission (K spheres eject cleanly) against simultaneous coupled Delassus matrix coupling.',
      diagram: {
        kind: 'cim-simultaneous-impacts',
        caption: 'Multi-body impact chain: K colliding spheres exchange momentum via tridiagonal Delassus matrix W_ij.',
      },
    },
    workedExample: {
      title: 'Tridiagonal Delassus matrix for 3 equal spheres',
      problem:
        'Three identical spheres of mass m sit in line along x with two contacts (c₁ between 1–2, c₂ between 2–3). Construct the 2×2 normal Delassus matrix W = J M⁻¹ J^T.',
      given: ['m₁ = m₂ = m₃ = m', 'Contact gaps g₁ = x₂ − x₁, g₂ = x₃ − x₂'],
      steps: [
        {
          explanation: 'Write the constraint Jacobian rows J₁ = [−1, +1, 0] and J₂ = [0, −1, +1]:',
          math: 'J = \\begin{pmatrix}-1 & 1 & 0\\\\0 & -1 & 1\\end{pmatrix}, \\quad M^{-1} = \\frac{1}{m}I_3',
        },
        {
          explanation: 'Multiply W = J M⁻¹ J^T:',
          math: '\\mathbf{W} = \\frac{1}{m}\\begin{pmatrix}2 & -1\\\\-1 & 2\\end{pmatrix}',
        },
      ],
      answer: 'W is tridiagonal symmetric positive definite with diagonal 2/m and nearest-neighbor coupling −1/m.',
    },
    simulationId: 'cim-simultaneous-cradle',
    checkYourUnderstanding: {
      prompt: 'Why does a real steel Newton’s cradle with 2 incoming spheres cleanly launch 2 spheres at the far end rather than splitting momentum among all resting spheres?',
      options: [
        'Small finite Hertzian compliance propagates pairwise compression pulses sequentially faster than sphere separation',
        'Air drag stops the middle spheres from moving',
        'Gravity locks the middle contacts',
        'Elastic steel balls have e = 0',
      ],
      correctIndex: 0,
      explanation: 'Sequential pairwise wave propagation transmits each incoming pulse cleanly down the line of identical spheres, whereas an infinitely rigid simultaneous solve couples all balls instantaneously.',
    },
    keywords: ['simultaneous impacts', 'Delassus matrix', 'LCP', 'Newtons cradle', 'Gauss-Seidel', '36.7'],
  },
  {
    id: 'cim-rolling-slipping',
    chapterId: 'contact-impact-mechanics',
    order: 8,
    sectionNumber: '36.8',
    title: 'Rolling and slipping contact',
    shortDescription:
      'Analyze how kinetic friction couples linear deceleration with angular spin until contact velocity v_c = v − Rω vanishes into pure rolling.',
    conceptIntro:
      'When a bowling ball, coin, or cue ball lands on a rough floor with arbitrary linear speed v₀ and spin ω₀, its bottom contact point generally slips (v_c = v₀ − Rω₀ ≠ 0). Kinetic friction then simultaneously alters center-of-mass speed and applies torque about the center until v − Rω = 0.',
    physicalInterpretation:
      'Because kinetic friction always dissipates energy toward zero relative slip, the transition to pure rolling ends as soon as v_c crosses zero—at which point static rolling friction (which does zero work in ideal rigid rolling) smoothly takes over, conserving mechanical energy thereafter.',
    mathematicalFormulation: {
      summary:
        'For an axisymmetric body with dimensionless inertia factor β = I/(mR²), kinetic friction μ_k mg drives both v and ω toward pure rolling:',
      equations: [
        {
          label: 'Contact Slip Evolution & Transition Time',
          latex: 'v_c(t) = v(t) - R\\omega(t), \\qquad t_{\\text{roll}} = \\frac{|v_0 - R\\omega_0|}{\\mu_k g(1 + 1/\\beta)}',
          context: 'Slip velocity decays linearly at rate μ_k g(1 + 1/β) independently of body mass m.',
        },
        {
          label: 'Pure Rolling Final Speed',
          latex: 'v_f = R\\omega_f = \\frac{v_0 + \\beta R\\omega_0}{1 + \\beta}',
          context: 'Follows directly from angular momentum conservation about any point on the contact plane!',
        },
      ],
    },
    visualExplanation: {
      description:
        'Transition of translational speed v(t) and rim speed Rω(t) converging exponentially-linearly onto the pure rolling speed v_f with v_c → 0.',
      diagram: {
        kind: 'cim-rolling-slipping',
        caption: 'Slip-to-roll transition: v(t) and Rω(t) meet at t_roll with conserved angular momentum about ground contact.',
      },
    },
    workedExample: {
      title: 'Cue ball pushed without initial spin',
      problem:
        'A solid billiard ball (β = 2/5, radius R = 0.03 m) is struck horizontally at height R so it begins sliding with v₀ = 7.0 m/s and ω₀ = 0 across felt with μ_k = 0.25. Find its final rolling velocity v_f, time t_roll, and fraction of kinetic energy lost.',
      given: ['β = 2/5 = 0.4', 'v₀ = 7.0 m/s', 'ω₀ = 0', 'μ_k = 0.25', 'g = 9.81 m/s²'],
      steps: [
        {
          explanation: 'Evaluate v_f = (v₀ + βRω₀)/(1 + β):',
          math: 'v_f = \\frac{7.0}{1 + 0.4} = 5.0\\text{ m/s}',
        },
        {
          explanation: 'Evaluate transition time t_roll and energy ratio KE_f/KE_i = v_f²(1+β)/v₀²:',
          math: 't_{\\text{roll}} = \\frac{7.0}{0.25(9.81)(1 + 2.5)} \\approx 0.815\\text{ s}, \\quad \\frac{K_f}{K_i} = \\frac{5}{7} \\implies \\text{Loss} = 28.6\\%',
        },
      ],
      answer: 'The sphere reaches pure rolling at v_f = 5.0 m/s after 0.815 s, having dissipated 2/7 (28.6%) of its initial kinetic energy.',
    },
    simulationId: 'cim-rolling-slip-contact',
    checkYourUnderstanding: {
      prompt: 'A solid sphere (β = 2/5) and a hollow hoop (β = 1) start sliding with the same speed v₀ and ω₀ = 0 on identical rough floors. Which reaches a higher final rolling speed v_f?',
      options: [
        'The solid sphere (v_f = 5v₀/7 ≈ 0.714 v₀ vs. 0.500 v₀ for the hoop)',
        'The hollow hoop because its inertia is larger',
        'Both reach identical speed v₀/2',
        'Neither can reach pure rolling without static friction',
      ],
      correctIndex: 0,
      explanation: 'From v_f = v₀/(1 + β), smaller dimensionless inertia β requires less translational momentum loss to spin up the body.',
    },
    keywords: ['rolling and slipping', 'pure rolling', 'cue ball', 'angular momentum about contact', '36.8'],
  },
  {
    id: 'cim-rigid-body-contact',
    chapterId: 'contact-impact-mechanics',
    order: 9,
    sectionNumber: '36.9',
    title: 'Rigid-body contact dynamics',
    shortDescription:
      'Unify multi-point rigid-body contact kinematics, rolling resistance, superball spin-reversal bounces, and time-stepping hybrid simulation.',
    conceptIntro:
      'Full 3D and 2D rigid-body simulation engines (from robotics grasping to granular assemblies) combine non-smooth unilateral normal forces, Coulomb cones, rolling/spinning torques, and event-driven or Moreau time-stepping integrators into a unified hybrid dynamical system.',
    physicalInterpretation:
      'Every contact point maps the body twist (v_cm, ω) to local normal and tangential contact velocities via the contact Jacobian J_c, while contact reactions map back to generalized forces and torques J_c^T λ. Even everyday objects like a bouncing rubber superball exhibit dramatic spin-coupled reversal when tangential compliance/restitution reflects angular velocity.',
    mathematicalFormulation: {
      summary:
        'A rigid body subject to m contact points obeys a measure-differential inclusion (Moreau’s sweeping process) unifying smooth dynamics and impacts:',
      equations: [
        {
          label: 'Twist-to-Contact Velocity Map',
          latex: '\\mathbf{v}_{c,i} = \\mathbf{v}_{\\text{cm}} + \\boldsymbol{\\omega} \\times \\mathbf{r}_{c,i} = \\mathbf{J}_{c,i}\\begin{pmatrix}\\mathbf{v}_{\\text{cm}}\\\\\\boldsymbol{\\omega}\\end{pmatrix}',
          context: 'Projects 6-DOF body twist onto normal and tangential planes of the i-th contact patch.',
        },
        {
          label: 'Moreau Measure-Differential Inclusion',
          latex: 'M\\,d\\mathbf{v} - \\mathbf{f}(t,\\mathbf{q},\\mathbf{v})\\,dt = \\sum_{i \\in \\mathcal{A}} \\mathbf{J}_{c,i}^T\\,d\\boldsymbol{\\Lambda}_i',
          context: 'Captures continuous contact pressure dt and impulsive velocity jumps simultaneously.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Rigid block/cylinder interacting with an obstacle via lever arm r_c, normal reaction λ_n, friction cone λ_t, and restoring torque r_c × λ.',
      diagram: {
        kind: 'cim-rigid-body-contact',
        caption: 'Unified rigid-body contact dynamics: contact Jacobian J_c couples body twist (v_cm, ω) with wrench (λ, r_c × λ).',
      },
    },
    workedExample: {
      title: 'Torque and tip velocity via the contact Jacobian',
      problem:
        'A uniform disk (R = 0.25 m) translates at v_x = 3.0 m/s, v_y = 0 and spins at ω = 8.0 rad/s (clockwise) while experiencing contact impulse Λ = (Λ_t, Λ_n) = (−1.2, +4.0) N·s at r_c = (0, −R). Find pre-contact slip velocity v_c,x and the angular momentum change ΔL_cm.',
      given: ['R = 0.25 m', 'v_x = 3.0 m/s', 'ω = 8.0 rad/s (CW)', 'r_c = (0, −0.25) m', 'Λ = (−1.2, +4.0) N·s'],
      steps: [
        {
          explanation: 'Evaluate bottom contact tangential speed v_c,x = v_x − Rω (CW rotation moves bottom leftward):',
          math: 'v_{c,x} = 3.0 - (0.25)(8.0) = +1.0\\text{ m/s (slipping rightward)}',
        },
        {
          explanation: 'Compute impulse torque r_c × Λ (since r_c = (0, −R), torque = x_c Λ_n − y_c Λ_t = R Λ_t):',
          math: '\\Delta L_{\\text{cm}} = (-R)(-\\Lambda_t) = +R\\Lambda_t = (0.25)(-1.2) = -0.30\\text{ N}\\cdot\\text{m}\\cdot\\text{s}',
        },
      ],
      answer: 'Pre-contact slip is +1.0 m/s rightward, and the leftward friction impulse (−1.2 N·s) applies −0.30 N·m·s clockwise torque (increasing CW spin by 0.30/I).',
    },
    simulationId: 'cim-rolling-slip-contact',
    checkYourUnderstanding: {
      prompt: 'In Moreau’s time-stepping framework for rigid-body dynamics, why is dΛ expressed as a measure (continuous forces + impulses)?',
      options: [
        'It handles smooth persistent contact, liftoff, and abrupt impact velocity jumps inside one unified discretization without tiny time steps',
        'It assumes every body is infinitely soft',
        'It disables friction whenever ω ≠ 0',
        'It replaces mass with velocity',
      ],
      correctIndex: 0,
      explanation: 'Measure-differential inclusions treat smooth reaction dt and impulsive collisions seamlessly within fixed step sizes.',
    },
    keywords: ['rigid-body contact', 'contact Jacobian', 'Moreau time stepping', 'hybrid dynamics', '36.9'],
  },
];
