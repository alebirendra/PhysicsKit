import type { TopicItem } from '../../../../types/physics';

export const MECHANICAL_WAVES_TOPICS: TopicItem[] = [
  {
    id: 'mw-wave-motion',
    chapterId: 'mechanical-waves',
    order: 1,
    sectionNumber: '21.1',
    title: 'Wave motion',
    shortDescription:
      'A mechanical wave propagates a collective disturbance, momentum, and energy through a deformable medium without bulk matter transport.',
    conceptIntro:
      'Pull up on one end of a stretched rope or clap your hands in air: the disturbance races outward across meters or kilometers even though every local element of rope or air merely oscillates back and forth around its own equilibrium site. Mechanical wave motion turns countless locally coupled oscillators into a coherent long-range carrier of information and energy.',
    physicalInterpretation:
      'Wave motion requires two physical ingredients: a restoring mechanism (such as string tension $T$, fluid bulk modulus $B$, or solid elasticity $Y$) that pulls displaced neighbors back, and inertia (linear density $\\mu$ or volume density $\\rho$) that causes each element to overshoot and pass motion onward.',
    mathematicalFormulation: {
      summary:
        'A non-dispersive one-dimensional pulse of arbitrary smooth shape $f$ translates without distortion along $\\pm x$ at constant wave speed $v$.',
      equations: [
        {
          label: 'D’Alembert Traveling Disturbance',
          latex: 'y(x, t) = f(x \\mp vt)',
          context: 'Upper sign (−) propagates toward +x; lower sign (+) propagates toward −x.',
        },
        {
          label: 'Phase Invariance Condition',
          latex: 'x - vt = \\text{const} \\implies \\frac{dx}{dt} = v',
          context: 'Tracking any point of constant shape fixes the propagation speed v.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Tracking a crest shows the wave form advancing steadily rightward at speed $v$, while an individual bead fixed to the medium moves strictly up and down along $y$.',
      diagram: {
        kind: 'mw-wave-motion',
        caption: 'Pattern moves across x at speed v while each medium element oscillates locally.',
      },
    },
    workedExample: {
      title: 'Tracking a Moving Gaussian Pulse',
      problem:
        'A symmetric wave pulse on a cord is described by $y(x,t) = \\frac{0.06}{1 + 4(x - 15t)^2}$ in SI units ($x, y$ in meters, $t$ in seconds). Find the direction of travel, propagation speed, and the peak height at $x = 3.0\\text{ m}$ when $t = 0.20\\text{ s}$.',
      given: ['y(x,t) = 0.06 / [1 + 4(x - 15t)^2]', 'x = 3.0\\text{ m}', 't = 0.20\\text{ s}'],
      steps: [
        {
          explanation: 'Compare the argument $(x - 15t)$ against standard right-moving form $f(x - vt)$.',
          math: 'x - vt = x - 15t \\implies v = 15\\text{ m/s toward }+x',
        },
        {
          explanation: 'Evaluate the pulse height at $(x, t) = (3.0\\text{ m}, 0.20\\text{ s})$.',
          math: '\\begin{aligned} x - 15t &= 3.0 - 15(0.20) = 0 \\\\ y(3.0, 0.20) &= \\frac{0.06}{1 + 0} = 0.060\\text{ m} \\end{aligned}',
        },
      ],
      answer: 'The pulse travels at $15\\text{ m/s}$ in the $+x$ direction and reaches its peak $0.060\\text{ m}$ at $x = 3.0\\text{ m}$ at $t = 0.20\\text{ s}$.',
    },
    simulationId: 'mw-traveling-string',
    checkYourUnderstanding: {
      prompt: 'If a wave pulse has the functional form $y(x,t) = g(x + 8t)$ with $x$ in m and $t$ in s, how does it move?',
      options: [
        'At 8 m/s in the −x direction',
        'At 8 m/s in the +x direction',
        'Stationary with growing amplitude',
        'At 1/8 m/s in the −x direction',
      ],
      correctIndex: 0,
      explanation: 'Keeping the phase $x + 8t$ constant as $t$ increases requires $dx/dt = -8\\text{ m/s}$.',
    },
    keywords: ['wave motion', 'mechanical wave', 'dalembert', 'pulse', '21.1'],
  },
  {
    id: 'mw-wave-types',
    chapterId: 'mechanical-waves',
    order: 2,
    sectionNumber: '21.2',
    title: 'Types of mechanical waves',
    shortDescription:
      'Mechanical waves are classified by oscillation geometry (transverse, longitudinal, surface/torsional) and spatial dimensionality.',
    conceptIntro:
      'Although every mechanical wave satisfies local continuum mechanics, different elastic restoring forces generate distinct displacement geometries. Transverse waves displace elements perpendicular to propagation, longitudinal waves oscillate parallel to propagation, and surface gravity or Rayleigh waves combine both into elliptical trajectories.',
    physicalInterpretation:
      'Whether a medium can support a given wave type depends directly on its constitutive moduli. Solids resist both shear ($G$) and compression ($B$), supporting both transverse S-waves and faster longitudinal P-waves in seismology; bulk fluids lack static shear stiffness and support only longitudinal pressure waves.',
    mathematicalFormulation: {
      summary:
        'Transverse and longitudinal vector displacements decouple in isotropic linear continua into solenoidal (shear) and irrotational (compressional) fields.',
      equations: [
        {
          label: 'Displacement Orthogonality',
          latex: '\\text{Transverse: }\\mathbf{u} \\perp \\mathbf{k}, \\qquad \\text{Longitudinal: }\\mathbf{u} \\parallel \\mathbf{k}',
          context: 'Wavevector k sets propagation direction relative to local particle oscillation u.',
        },
        {
          label: 'Seismic P- vs. S-Wave Ratio',
          latex: '\\frac{v_P}{v_S} = \\sqrt{\\frac{B + \\frac{4}{3}G}{G}} > \\sqrt{2}',
          context: 'In Earth crust rocks, compressional P-waves always outrun transverse S-waves.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Top panel shows perpendicular crest-trough motion on a taut cord; bottom panel shows alternating high-density compressions and low-density rarefactions along the propagation axis.',
      diagram: {
        kind: 'mw-wave-types',
        caption: 'Comparison of transverse displacement (top) and longitudinal density modulation (bottom).',
      },
    },
    workedExample: {
      title: 'Seismic Epicenter Distance from P–S Arrival Lag',
      problem:
        'A seismic station detects a primary longitudinal P-wave ($v_P = 8.0\\text{ km/s}$) $15\\text{ s}$ before the slower transverse S-wave ($v_S = 4.8\\text{ km/s}$). Estimate the epicenter distance $d$.',
      given: ['v_P = 8.0\\text{ km/s}', 'v_S = 4.8\\text{ km/s}', '\\Delta t = 15\\text{ s}'],
      steps: [
        {
          explanation: 'Write the arrival time difference $\\Delta t = d/v_S - d/v_P$.',
          math: '\\Delta t = d\\left(\\frac{1}{v_S} - \\frac{1}{v_P}\\right)',
        },
        {
          explanation: 'Solve for $d$ numerically.',
          math: 'd = \\frac{15}{\\frac{1}{4.8} - \\frac{1}{8.0}} = \\frac{15}{0.2083 - 0.1250} = 180\\text{ km}',
        },
      ],
      answer: '$d = 180\\text{ km}$.',
    },
    simulationId: 'mw-longitudinal-sound-rods',
    checkYourUnderstanding: {
      prompt: 'Which wave type involves alternating regions of compression and rarefaction along the direction of wave travel?',
      options: ['Longitudinal wave', 'Transverse string wave', 'Polarized shear wave', 'Torsional wave'],
      correctIndex: 0,
      explanation: 'Longitudinal particle displacements occur parallel to propagation, squeezing and stretching volume elements.',
    },
    keywords: ['transverse', 'longitudinal', 'seismic', 'compression', 'rarefaction', '21.2'],
  },
  {
    id: 'mw-traveling-waves',
    chapterId: 'mechanical-waves',
    order: 3,
    sectionNumber: '21.3',
    title: 'Traveling waves',
    shortDescription:
      'Sinusoidal traveling waves are periodic in both space ($\\lambda$) and time ($T$), parameterized by amplitude $A$, wavenumber $k$, angular frequency $\\omega$, and phase $\\phi_0$.',
    conceptIntro:
      'Harmonic waves driven by a steady sinusoidal oscillator form the fundamental building blocks of wave physics. Freezing time reveals spatial periodicity with wavelength $\\lambda$; fixing a single point $x$ reveals simple harmonic motion in time with period $T$.',
    physicalInterpretation:
      'Phase $\\Phi(x,t) = kx - \\omega t + \\phi_0$ acts as a unified space-time coordinate on the wave cycle. Wavenumber $k = 2\\pi/\\lambda$ counts phase radians per meter, while angular frequency $\\omega = 2\\pi f$ counts phase radians per second.',
    mathematicalFormulation: {
      summary:
        'A harmonic traveling wave carries both spatial wavenumber $k$ and temporal frequency $\\omega$, linked by phase velocity $v = \\omega/k$.',
      equations: [
        {
          label: 'Sinusoidal Traveling Wave',
          latex: 'y(x,t) = A\\sin(kx \\mp \\omega t + \\phi_0)',
          context: 'A is maximum transverse amplitude; phi_0 sets the wave value at x = 0, t = 0.',
        },
        {
          label: 'Transverse Particle Velocity & Acceleration',
          latex: '\\begin{aligned} v_y &= \\frac{\\partial y}{\\partial t} = \\mp \\omega A\\cos(kx \\mp \\omega t + \\phi_0) \\\\ a_y &= \\frac{\\partial^2 y}{\\partial t^2} = -\\omega^2 y(x,t) \\end{aligned}',
          context: 'Distinguish transverse particle speed v_y (up to omega A) from horizontal wave speed v = omega / k.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Advancing time by $\\Delta t$ shifts the dashed curve horizontally by $\\Delta x = v\\,\\Delta t$ to the solid blue curve while preserving amplitude $A$ and wavelength $\\lambda$.',
      diagram: {
        kind: 'mw-traveling-waves',
        caption: 'Two snapshots separated by Δt demonstrate phase translation by v Δt.',
      },
    },
    workedExample: {
      title: 'Extracting Kinematics from a Wave Function',
      problem:
        'A wave on a string is $y(x,t) = 0.025\\sin(4.0 x - 60 t + \\pi/6)\\text{ m}$. Find its wavelength $\\lambda$, frequency $f$, wave speed $v$, and maximum transverse speed $v_{y,\\max}$.',
      given: ['A = 0.025\\text{ m}', 'k = 4.0\\text{ rad/m}', '\\omega = 60\\text{ rad/s}'],
      steps: [
        {
          explanation: 'Compute $\\lambda = 2\\pi/k$, $f = \\omega/(2\\pi)$, and $v = \\omega/k$.',
          math: '\\begin{aligned} \\lambda &= \\frac{2\\pi}{4.0} = 1.57\\text{ m}, \\qquad f = \\frac{60}{2\\pi} = 9.55\\text{ Hz} \\\\ v &= \\frac{60}{4.0} = 15\\text{ m/s} \\end{aligned}',
        },
        {
          explanation: 'Compute the maximum transverse speed of any string element.',
          math: 'v_{y,\\max} = \\omega A = 60(0.025) = 1.50\\text{ m/s}',
        },
      ],
      answer: '$\\lambda = 1.57\\text{ m}$, $f = 9.55\\text{ Hz}$, $v = 15\\text{ m/s}$, $v_{y,\\max} = 1.50\\text{ m/s}$.',
    },
    simulationId: 'mw-traveling-string',
    checkYourUnderstanding: {
      prompt: 'When a particle on a sinusoidal traveling wave reaches maximum transverse displacement $y = +A$, what is its instantaneous transverse speed $v_y$?',
      options: ['Zero', 'Equal to the wave speed v', 'Maximum ωA', 'Equal to −ωA'],
      correctIndex: 0,
      explanation: 'Every point executes vertical SHM, momentarily reversing direction ($v_y = 0$) at the turning points $y = \\pm A$.',
    },
    keywords: ['traveling wave', 'wavenumber', 'wavelength', 'phase velocity', 'particle velocity', '21.3'],
  },
  {
    id: 'mw-wave-equation',
    chapterId: 'mechanical-waves',
    order: 4,
    sectionNumber: '21.4',
    title: 'Wave equation',
    shortDescription:
      'Applying Newton’s second law to a small continuous element relates temporal curvature $\\partial^2 y/\\partial t^2$ directly to spatial curvature $\\partial^2 y/\\partial x^2$.',
    conceptIntro:
      'Every non-dispersive linear wave medium obeys a universal partial differential equation: the classical one-dimensional wave equation. On a stretched string, tension pulls tangentially at both ends of an infinitesimal element $dx$. Wherever the string curves upward ($\\partial^2 y/\\partial x^2 > 0$), net tension pulls upward, accelerating the element back toward its neighbors.',
    physicalInterpretation:
      'Because the wave equation is linear and homogeneous, any sum or difference of solutions is again a valid solution—the mathematical origin of superposition. Furthermore, replacing $x \\to -x$ or $t \\to -t$ leaves the equation unchanged, allowing identical forward and backward waves.',
    mathematicalFormulation: {
      summary:
        'Expanding $\\Delta(T\\sin\\theta) \\approx T\\,(\\partial^2 y/\\partial x^2)\\,dx = (\\mu\\,dx)\\,\\partial^2 y/\\partial t^2$ yields the canonical PDE.',
      equations: [
        {
          label: '1D Classical Wave Equation',
          latex: '\\frac{\\partial^2 y}{\\partial t^2} = v^2 \\frac{\\partial^2 y}{\\partial x^2}',
          context: 'Relates local acceleration directly to local concavity with proportionality v^2.',
        },
        {
          label: 'General 3D Scalar Wave Equation',
          latex: '\\frac{\\partial^2 \\psi}{\\partial t^2} = v^2 \\nabla^2 \\psi',
          context: 'Applies cleanly to acoustic pressure fluctuations, elastic potentials, and scalar fields.',
        },
      ],
    },
    visualExplanation: {
      description:
        'On a downward-curved segment near a crest ($\\partial^2 y/\\partial x^2 < 0$), the tension vectors at left and right ends tilt downward, producing a net restoring force $F_y$.',
      diagram: {
        kind: 'mw-wave-equation',
        caption: 'Curvature creates a nonzero vertical net tension F_y = T (∂²y/∂x²) dx.',
      },
    },
    workedExample: {
      title: 'Verifying a Wave Equation Solution',
      problem:
        'Verify that $y(x,t) = A\\cos(kx + \\omega t)$ satisfies the 1D wave equation and identify the required relation between $\\omega$, $k$, and $v$.',
      given: ['y(x,t) = A\\cos(kx + \\omega t)'],
      steps: [
        {
          explanation: 'Take second partial derivatives with respect to $t$ and $x$.',
          math: '\\frac{\\partial^2 y}{\\partial t^2} = -\\omega^2 y, \\qquad \\frac{\\partial^2 y}{\\partial x^2} = -k^2 y',
        },
        {
          explanation: 'Substitute into $\\partial^2 y/\\partial t^2 = v^2\\,\\partial^2 y/\\partial x^2$.',
          math: '-\\omega^2 y = v^2(-k^2 y) \\implies \\omega = vk',
        },
      ],
      answer: 'The wave equation holds identically whenever $v = \\omega/k$.',
    },
    simulationId: 'mw-traveling-string',
    checkYourUnderstanding: {
      prompt: 'At a point where the string profile is momentarily straight ($\\partial^2 y/\\partial x^2 = 0$), what is the transverse acceleration $\\partial^2 y/\\partial t^2$ of that tiny element?',
      options: [
        'Zero, because net transverse tension force cancels across a straight segment',
        'Maximum upward',
        'Equal to $v^2$',
        'Maximum downward',
      ],
      correctIndex: 0,
      explanation: 'Zero spatial curvature gives equal and opposite vertical tension components on both sides of $dx$, so $\\partial^2 y/\\partial t^2 = 0$.',
    },
    keywords: ['wave equation', 'pde', 'curvature', 'linearity', '21.4'],
  },
  {
    id: 'mw-wave-speed',
    chapterId: 'mechanical-waves',
    order: 5,
    sectionNumber: '21.5',
    title: 'Wave speed',
    shortDescription:
      'In every linear medium, mechanical wave speed scales as the square root of an elastic restoring parameter divided by an inertial density.',
    conceptIntro:
      'Why does sound fly at $5000\\text{ m/s}$ through steel yet crawl at $343\\text{ m/s}$ through air, and why does tightening a violin string raise its pitch? Dimensional and dynamical analysis both reveal the exact same architecture: wave speed depends solely on the medium’s stiffness-to-inertia ratio, never on how fast the source oscillates (for non-dispersive media).',
    physicalInterpretation:
      'Notice the strict division of labor in $v = \\lambda f$: the medium sets $v$, the oscillator sets $f$, and wavelength $\\lambda = v/f$ adjusts automatically whenever a wave crosses from one medium to another without changing frequency.',
    mathematicalFormulation: {
      summary:
        'Unifying restoring stiffness and inertial density across strings, solids, and fluids yields parallel square-root speed laws.',
      equations: [
        {
          label: 'General Speed Structure',
          latex: 'v = \\sqrt{\\frac{\\text{Elastic / Restoring Property}}{\\text{Inertial Density}}}',
          context: 'Higher stiffness raises v; higher mass density lowers v.',
        },
        {
          label: 'Wave Speed–Frequency–Wavelength Law',
          latex: 'v = \\lambda f = \\frac{\\omega}{k}',
          context: 'Crossing a boundary keeps f continuous while both v and lambda scale together.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Left panel contrasts restoring-vs-inertia formulas across media; right panel highlights the causal chain fixing $v$, $f$, and $\\lambda$.',
      diagram: {
        kind: 'mw-wave-speed',
        caption: 'Medium parameters set v while frequency f remains invariant across junctions.',
      },
    },
    workedExample: {
      title: 'Refraction of Wavelength Across Speed Boundary',
      problem:
        'A $400\\text{ Hz}$ acoustic wave enters water ($v_2 = 1480\\text{ m/s}$) from air ($v_1 = 340\\text{ m/s}$). Find the ratio of wavelengths $\\lambda_2 / \\lambda_1$ and $\\lambda_2$.',
      given: ['f = 400\\text{ Hz}', 'v_1 = 340\\text{ m/s}', 'v_2 = 1480\\text{ m/s}'],
      steps: [
        {
          explanation: 'Frequency $f$ is preserved across the air–water interface.',
          math: '\\frac{\\lambda_2}{\\lambda_1} = \\frac{v_2 / f}{v_1 / f} = \\frac{v_2}{v_1} = \\frac{1480}{340} \\approx 4.35',
        },
        {
          explanation: 'Compute $\\lambda_2$ directly from $v_2 / f$.',
          math: '\\lambda_2 = \\frac{1480}{400} = 3.70\\text{ m}',
        },
      ],
      answer: 'The wavelength increases by a factor of $4.35$ to $\\lambda_2 = 3.70\\text{ m}$.',
    },
    simulationId: 'mw-traveling-string',
    checkYourUnderstanding: {
      prompt: 'If you double the amplitude $A$ of waves on a stretched linear string while keeping tension $T$ and density $\\mu$ unchanged, what happens to the wave speed $v$?',
      options: [
        'It stays unchanged because $v$ depends only on $T$ and $\\mu$',
        'It doubles',
        'It increases by √2',
        'It halves',
      ],
      correctIndex: 0,
      explanation: 'In linear small-amplitude wave theory, $v = \\sqrt{T/\\mu}$ is completely independent of amplitude and frequency.',
    },
    keywords: ['wave speed', 'restoring force', 'inertia', 'wavelength', 'frequency', '21.5'],
  },
  {
    id: 'mw-string-transverse',
    chapterId: 'mechanical-waves',
    order: 6,
    sectionNumber: '21.6',
    title: 'Transverse waves on strings',
    shortDescription:
      'In the pulse-rest frame, centripetal balance on a curved string segment proves $v = \\sqrt{T/\\mu}$ cleanly for pulses of any smooth profile.',
    conceptIntro:
      'Beyond the partial differential equation derivation, there is a remarkably intuitive geometric proof of string wave speed. Ride along with a pulse at speed $v$: the pulse shape appears stationary in space while the string itself slides backward along the curved crest like a belt riding over a smooth circular arch.',
    physicalInterpretation:
      'For the string elements to follow an arc of radius $R$ at speed $v$, the net inward component of tension $2T\\sin\\theta$ must supply the exact centripetal force $(\\mu\\,\\Delta s)\\,v^2/R$. Because $R$ and $\\theta$ cancel identically, every gentle crest travels at one speed.',
    mathematicalFormulation: {
      summary:
        'Equating inward tension $T(\\Delta s/R)$ to centripetal force $\\mu\\Delta s\\,v^2/R$ yields the exact string speed formula.',
      equations: [
        {
          label: 'String Transverse Speed',
          latex: 'v = \\sqrt{\\frac{T}{\\mu}}',
          context: 'T is string tension (N) and mu = m/L is linear mass density (kg/m).',
        },
        {
          label: 'Vertical Hanging Rope Speed',
          latex: 'v(y) = \\sqrt{\\frac{\\mu g y}{\\mu}} = \\sqrt{gy}',
          context: 'For a heavy rope hanging freely, tension T(y) = mu g y increases with height y from the bottom.',
        },
      ],
    },
    visualExplanation: {
      description:
        'A tiny curved arc $\\Delta s = 2R\\theta$ experiences radial tension pull $2T\\sin\\theta \\approx T\\Delta s/R$ pointing directly toward the center of curvature.',
      diagram: {
        kind: 'mw-string-transverse',
        caption: 'Moving-frame centripetal analysis of a symmetric string pulse crest.',
      },
    },
    workedExample: {
      title: 'Pulse Climbing a Heavy Hanging Rope',
      problem:
        'A uniform rope of length $L = 4.9\\text{ m}$ hangs vertically from a ceiling. Find the time required for a transverse pulse initiated at the bottom end ($y = 0$) to reach the ceiling ($y = L$).',
      given: ['L = 4.9\\text{ m}', 'g = 9.8\\text{ m/s}^2', 'v(y) = \\sqrt{gy}'],
      steps: [
        {
          explanation: 'Integrate $dt = dy / v(y) = dy / \\sqrt{gy}$ from $0$ to $L$.',
          math: 't = \\int_0^L \\frac{dy}{\\sqrt{gy}} = \\frac{1}{\\sqrt{g}}\\left[2\\sqrt{y}\\right]_0^L = 2\\sqrt{\\frac{L}{g}}',
        },
        {
          explanation: 'Evaluate numerically for $L = 4.9\\text{ m}$.',
          math: 't = 2\\sqrt{\\frac{4.9}{9.8}} = 2\\sqrt{0.5} = \\sqrt{2} \\approx 1.41\\text{ s}',
        },
      ],
      answer: '$t = 1.41\\text{ s}$ (independent of the rope’s total mass!).',
    },
    simulationId: 'mw-traveling-string',
    checkYourUnderstanding: {
      prompt: 'To double the wave speed on a piano wire of fixed linear density $\\mu$, by what factor must you increase its tension $T$?',
      options: ['4', '2', '√2', '8'],
      correctIndex: 0,
      explanation: 'Since $v \\propto \\sqrt{T}$, doubling $v$ requires multiplying $T$ by $2^2 = 4$.',
    },
    keywords: ['transverse waves on strings', 'tension', 'linear density', 'hanging rope', '21.6'],
  },
  {
    id: 'mw-longitudinal',
    chapterId: 'mechanical-waves',
    order: 7,
    sectionNumber: '21.7',
    title: 'Longitudinal waves',
    shortDescription:
      'Longitudinal waves couple axial particle displacement $s(x,t)$ to spatial strain $\\partial s/\\partial x$ and gauge pressure $\\Delta P = -B\\,\\partial s/\\partial x$.',
    conceptIntro:
      'Instead of sideways displacement $y(x,t)$, longitudinal waves track the axial shift $s(x,t)$ of each planar slice away from its equilibrium position $x$. When neighboring slices move closer together ($\\partial s/\\partial x < 0$), volume shrinks and pressure rises above ambient pressure; when they spread apart, pressure drops.',
    physicalInterpretation:
      'Because gauge pressure is proportional to the negative spatial derivative $-\\partial s/\\partial x$, pressure extrema never occur where particle displacement is largest! Maximum compression and maximum rarefaction occur precisely where $s = 0$, $90^\\circ$ out of phase with displacement.',
    mathematicalFormulation: {
      summary:
        'Combining volumetric Hooke’s law $\\Delta P = -B\\,\\partial s/\\partial x$ with Newton’s second law $-\\partial(\\Delta P)/\\partial x = \\rho\\,\\partial^2 s/\\partial t^2$ reproduces the wave equation.',
      equations: [
        {
          label: 'Longitudinal Wave Equation',
          latex: '\\frac{\\partial^2 s}{\\partial t^2} = \\frac{B}{\\rho}\\frac{\\partial^2 s}{\\partial x^2}',
          context: 'Longitudinal bulk wave speed is v = sqrt(B / rho).',
        },
        {
          label: 'Pressure-Displacement Phase Relation',
          latex: 's = s_{\\max}\\cos(kx - \\omega t) \\implies \\Delta P = B k s_{\\max}\\sin(kx - \\omega t)',
          context: 'Maximum gauge pressure satisfies Delta P_max = B k s_max = rho v omega s_max.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Notice that zeros of the blue displacement wave $s(x)$ align directly with peaks and troughs of the red gauge pressure wave $\\Delta P(x)$.',
      diagram: {
        kind: 'mw-longitudinal',
        caption: 'Quadrature (90° phase shift) between axial displacement s(x) and pressure ΔP(x).',
      },
    },
    workedExample: {
      title: 'Maximum Pressure Amplitude from Displacement',
      problem:
        'A $1000\\text{ Hz}$ longitudinal wave travels at $v = 1500\\text{ m/s}$ through seawater ($\\rho = 1025\\text{ kg/m}^3$, $B = \\rho v^2$) with particle displacement amplitude $s_{\\max} = 2.0\\times 10^{-7}\\text{ m}$. Find $\\Delta P_{\\max}$.',
      given: ['f = 1000\\text{ Hz}', 'v = 1500\\text{ m/s}', '\\rho = 1025\\text{ kg/m}^3', 's_{\\max} = 2.0\\times 10^{-7}\\text{ m}'],
      steps: [
        {
          explanation: 'Compute angular frequency $\\omega = 2\\pi f$ and specific acoustic impedance $Z = \\rho v$.',
          math: '\\omega = 2000\\pi \\approx 6283\\text{ rad/s}, \\qquad \\rho v = 1025(1500) = 1.5375\\times 10^6\\text{ Pa}\\cdot\\text{s/m}',
        },
        {
          explanation: 'Multiply $\\Delta P_{\\max} = \\rho v \\omega s_{\\max}$.',
          math: '\\Delta P_{\\max} = (1.5375\\times 10^6)(6283)(2.0\\times 10^{-7}) \\approx 1932\\text{ Pa}',
        },
      ],
      answer: '$\\Delta P_{\\max} \\approx 1.93\\text{ kPa}$.',
    },
    simulationId: 'mw-longitudinal-sound-rods',
    checkYourUnderstanding: {
      prompt: 'If a longitudinal wave has $s(x,t) = s_{\\max}\\sin(kx - \\omega t)$, at a point where displacement is instantaneously maximal ($s = +s_{\\max}$), what is the gauge pressure $\\Delta P$?',
      options: ['Zero', 'Maximum +ΔP_max', 'Minimum −ΔP_max', 'Half maximum'],
      correctIndex: 0,
      explanation: 'At maximum displacement, $\\partial s/\\partial x = 0$, so neighboring planes shift together without compression or rarefaction ($\\Delta P = 0$).',
    },
    keywords: ['longitudinal waves', 'bulk modulus', 'pressure wave', 'phase shift', '21.7'],
  },
  {
    id: 'mw-sound-waves',
    chapterId: 'mechanical-waves',
    order: 8,
    sectionNumber: '21.8',
    title: 'Sound waves',
    shortDescription:
      'Sound propagates as rapid adiabatic compressions in gases at $v = \\sqrt{\\gamma RT/M}$, governed by acoustic impedance $Z = \\rho v$.',
    conceptIntro:
      'Newton first estimated the speed of sound assuming isothermal gas compression ($B = P$), undershooting measurement by 16%. Laplace resolved the discrepancy: audio compressions happen so rapidly that heat has no time to diffuse between compressed crests and rarefied troughs, making sound propagation adiabatic ($PV^\\gamma = \\text{const}$) with $B_{\\text{ad}} = \\gamma P$.',
    physicalInterpretation:
      'In an ideal gas, $P/\\rho = RT/M$, so the speed of sound depends primarily on absolute temperature $T$ and molar mass $M$, not ambient pressure! Higher temperature means faster thermal molecular speeds, allowing pressure disturbances to relay faster.',
    mathematicalFormulation: {
      summary:
        'Laplace’s adiabatic relation links audible pressure amplitude $\\Delta P_{\\max}$ to temperature-dependent sound speed and molecular velocity amplitude.',
      equations: [
        {
          label: 'Adiabatic Speed of Sound in Ideal Gas',
          latex: 'v = \\sqrt{\\frac{\\gamma P}{\\rho}} = \\sqrt{\\frac{\\gamma R T}{M}}',
          context: 'For diatomic air (gamma = 1.40, M = 0.02897 kg/mol) at 293 K, v ≈ 343 m/s.',
        },
        {
          label: 'Acoustic Pressure & Impedance',
          latex: '\\Delta P_{\\max} = Z\\,\\omega s_{\\max}, \\qquad Z = \\rho v',
          context: 'Acoustic impedance Z gauges how much pressure fluctuation is needed for a given particle velocity.',
        },
      ],
    },
    visualExplanation: {
      description:
        'A vibrating piston drives alternating dense high-pressure bands and sparse low-pressure troughs outward at temperature-dependent speed $\\sqrt{\\gamma RT/M}$.',
      diagram: {
        kind: 'mw-sound-waves',
        caption: 'Oscillating piston generates adiabatic acoustic compressions and rarefactions.',
      },
    },
    workedExample: {
      title: 'Speed of Sound in Helium vs. Dry Air',
      problem:
        'Compare the speed of sound at $T = 300\\text{ K}$ in helium ($\\gamma = 5/3$, $M = 4.00\\times 10^{-3}\\text{ kg/mol}$) versus air ($\\gamma = 1.40$, $M = 28.97\\times 10^{-3}\\text{ kg/mol}$), using $R = 8.314\\text{ J/(mol}\\cdot\\text{K)}$.',
      given: ['T = 300\\text{ K}', 'R = 8.314\\text{ J/(mol}\\cdot\\text{K)}'],
      steps: [
        {
          explanation: 'Compute $v_{\\text{He}}$ and $v_{\\text{air}}$ via $v = \\sqrt{\\gamma R T / M}$.',
          math: '\\begin{aligned} v_{\\text{He}} &= \\sqrt{\\frac{(5/3)(8.314)(300)}{0.00400}} \\approx 1019\\text{ m/s} \\\\ v_{\\text{air}} &= \\sqrt{\\frac{1.40(8.314)(300)}{0.02897}} \\approx 347\\text{ m/s} \\end{aligned}',
        },
      ],
      answer: '$v_{\\text{He}} \\approx 1019\\text{ m/s}$ (nearly $2.94\\times$ faster than air, explaining higher vocal formant resonances).',
    },
    simulationId: 'mw-longitudinal-sound-rods',
    checkYourUnderstanding: {
      prompt: 'If ambient air pressure doubles at constant temperature, how does the speed of sound in dry ideal air change?',
      options: [
        'It stays unchanged because $\\rho$ doubles alongside $P$',
        'It increases by √2',
        'It doubles',
        'It decreases by √2',
      ],
      correctIndex: 0,
      explanation: 'At fixed temperature $T$, $P/\\rho = RT/M$ is constant, so $v = \\sqrt{\\gamma RT/M}$ depends only on temperature and gas composition.',
    },
    keywords: ['sound waves', 'adiabatic', 'laplace', 'acoustic impedance', '21.8'],
  },
  {
    id: 'mw-energy-power',
    chapterId: 'mechanical-waves',
    order: 9,
    sectionNumber: '21.9',
    title: 'Energy and power transmission',
    shortDescription:
      'Every harmonic wave stores equal time-averaged kinetic and elastic potential energy and delivers power $\\langle P\\rangle = \\frac{1}{2}\\mu\\omega^2 A^2 v$.',
    conceptIntro:
      'As a wave sweeps along a stretched cord, each small element $dx$ gains kinetic energy $\\frac{1}{2}(\\mu\\,dx)v_y^2$ and elastic stretch energy $\\frac{1}{2}T(\\partial y/\\partial x)^2\\,dx$. Remarkably, for a pure traveling wave both terms peak simultaneously as the cord slices steeply through equilibrium ($y = 0$), and their averages are exactly equal.',
    physicalInterpretation:
      'Power carried by a wave grows quadratically with both angular frequency $\\omega$ and amplitude $A$, and linearly with wave speed $v$. Doubling amplitude or doubling frequency quadruples the mechanical power supplied by the driver.',
    mathematicalFormulation: {
      summary:
        'Integrating kinetic plus potential energy over one wavelength $\\lambda$ and dividing by period $T$ yields average power flux.',
      equations: [
        {
          label: 'Instantaneous Energy Density & Power',
          latex: '\\begin{aligned} u(x,t) &= \\frac{1}{2}\\mu v_y^2 + \\frac{1}{2}T\\left(\\frac{\\partial y}{\\partial x}\\right)^2 = \\mu\\omega^2 A^2\\cos^2(kx - \\omega t) \\\\ P(x,t) &= -T\\frac{\\partial y}{\\partial x}\\frac{\\partial y}{\\partial t} = u(x,t)\\,v \\end{aligned}',
          context: 'Power flux equals total linear energy density u multiplied by transport speed v.',
        },
        {
          label: 'Average Transmitted Power',
          latex: '\\langle P\\rangle = \\frac{1}{2}\\mu\\omega^2 A^2 v = 2\\pi^2 \\mu f^2 A^2 v',
          context: 'Time-averaging cos^2 gives the factor of 1/2.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Instantaneous power $P(x,t)$ pulsates at double frequency $2\\omega$ as $\\cos^2(kx-\\omega t)$, peaking wherever string elements sweep fastest through $y = 0$ with steepest slope.',
      diagram: {
        kind: 'mw-energy-power',
        caption: 'Instantaneous power pulses at 2ω; time average is ½ μ ω² A² v.',
      },
    },
    workedExample: {
      title: 'Power Delivered to a Driven Tensioned Cable',
      problem:
        'A horizontal cable of $\\mu = 0.040\\text{ kg/m}$ under tension $T = 100\\text{ N}$ carries $12\\text{ Hz}$ sinusoidal waves of amplitude $A = 0.025\\text{ m}$. Find the wave speed and average power delivered.',
      given: ['\\mu = 0.040\\text{ kg/m}', 'T = 100\\text{ N}', 'f = 12\\text{ Hz}', 'A = 0.025\\text{ m}'],
      steps: [
        {
          explanation: 'Find wave speed $v = \\sqrt{T/\\mu}$ and $\\omega = 2\\pi f$.',
          math: 'v = \\sqrt{\\frac{100}{0.040}} = 50\\text{ m/s}, \\qquad \\omega = 24\\pi \\approx 75.40\\text{ rad/s}',
        },
        {
          explanation: 'Substitute into $\\langle P\\rangle = \\frac{1}{2}\\mu\\omega^2 A^2 v$.',
          math: '\\langle P\\rangle = \\frac{1}{2}(0.040)(75.40)^2(0.025)^2(50) \\approx 3.55\\text{ W}',
        },
      ],
      answer: '$v = 50\\text{ m/s}$ and $\\langle P\\rangle \\approx 3.55\\text{ W}$.',
    },
    simulationId: 'mw-traveling-string',
    checkYourUnderstanding: {
      prompt: 'On a pure traveling sinusoidal wave, where are both kinetic energy density and elastic potential energy density instantaneously zero?',
      options: [
        'At crests and troughs ($y = \\pm A$), where $v_y = 0$ and slope $\\partial y/\\partial x = 0$',
        'At equilibrium crossings ($y = 0$)',
        'Halfway between $y = 0$ and $y = A$',
        'Nowhere; energy density is uniform everywhere along a traveling wave',
      ],
      correctIndex: 0,
      explanation: 'At the peaks and troughs of a traveling sine wave, the segment is momentarily flat and momentarily at rest, so both $K$ and $U$ vanish locally.',
    },
    keywords: ['wave energy', 'power transmission', 'energy density', 'average power', '21.9'],
  },
  {
    id: 'mw-intensity',
    chapterId: 'mechanical-waves',
    order: 10,
    sectionNumber: '21.10',
    title: 'Wave intensity',
    shortDescription:
      'Wave intensity $I = \\langle P\\rangle / S$ obeys the inverse-square law $I \\propto 1/r^2$ in 3D isotropic media and maps logarithmically onto the decibel scale.',
    conceptIntro:
      'Whereas a 1D string funnels all power through one cross-section, a 3D acoustic source radiates energy outward across expanding spheres of surface area $4\\pi r^2$. Doubling the radial distance spreads the same acoustic wattage over four times the area, cutting intensity to one quarter and wave amplitude in half.',
    physicalInterpretation:
      'Human hearing spans roughly twelve orders of magnitude in acoustic intensity from threshold $I_0 = 10^{-12}\\text{ W/m}^2$ to pain around $1\\text{ W/m}^2$. The decibel scale compresses this enormous dynamic range so each $+10\\text{ dB}$ step represents a factor of $10$ in physical intensity.',
    mathematicalFormulation: {
      summary:
        'Intensity connects bulk acoustic wave parameters directly to geometric spreading and logarithmic decibel perception.',
      equations: [
        {
          label: 'Acoustic Intensity & Inverse-Square Spreading',
          latex: 'I = \\frac{\\langle P\\rangle}{4\\pi r^2} = \\frac{1}{2}\\rho v\\omega^2 s_{\\max}^2 = \\frac{\\Delta P_{\\max}^2}{2\\rho v}',
          context: 'In lossless 3D space, spherical amplitude decays as 1/r so I scales as 1/r^2.',
        },
        {
          label: 'Decibel Sound Intensity Level',
          latex: '\\beta = (10\\text{ dB})\\log_{10}\\!\\left(\\frac{I}{I_0}\\right), \\qquad I_0 = 10^{-12}\\text{ W/m}^2',
          context: 'Doubling intensity (+factor of 2) adds approximately +3.01 dB.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Concentric wavefront shells double in linear dimensions from $r_1$ to $2r_1$, quadrupling intercepted area from $A_0$ to $4A_0$ for the same radiated cone of power.',
      diagram: {
        kind: 'mw-intensity',
        caption: 'Spherical geometric dilution cuts intensity by 1/r² across expanding shells.',
      },
    },
    workedExample: {
      title: 'Decibel Drop Upon Moving Further Away',
      problem:
        'A drone hovers above an open field, producing a measured sound level $\\beta_1 = 86\\text{ dB}$ at distance $r_1 = 5.0\\text{ m}$. Treating it as a point source, predict the decibel level at $r_2 = 50\\text{ m}$.',
      given: ['\\beta_1 = 86\\text{ dB}', 'r_1 = 5.0\\text{ m}', 'r_2 = 50\\text{ m}'],
      steps: [
        {
          explanation: 'Use inverse-square ratio $I_2 / I_1 = (r_1 / r_2)^2$.',
          math: '\\frac{I_2}{I_1} = \\left(\\frac{5.0}{50}\\right)^2 = 10^{-2}',
        },
        {
          explanation: 'Compute $\\Delta\\beta = 10\\log_{10}(I_2 / I_1)$.',
          math: '\\beta_2 = \\beta_1 + 10\\log_{10}(10^{-2}) = 86 - 20 = 66\\text{ dB}',
        },
      ],
      answer: '$\\beta_2 = 66\\text{ dB}$.',
    },
    simulationId: 'mw-longitudinal-sound-rods',
    checkYourUnderstanding: {
      prompt: 'If four identical, independent (incoherent) loudspeakers play simultaneously instead of one, by approximately how many decibels does the sound level rise?',
      options: ['+6.0 dB', '+4.0 dB', '+12 dB', '+40 dB'],
      correctIndex: 0,
      explanation: 'Incoherent intensities add ($I_{\\text{tot}} = 4I_1$), giving $\\Delta\\beta = 10\\log_{10}(4) \\approx +6.02\\text{ dB}$.',
    },
    keywords: ['wave intensity', 'inverse square law', 'decibel', 'spherical waves', '21.10'],
  },
  {
    id: 'mw-reflection-transmission',
    chapterId: 'mechanical-waves',
    order: 11,
    sectionNumber: '21.11',
    title: 'Reflection and transmission',
    shortDescription:
      'At an impedance step $Z_1 \\to Z_2$, continuity of displacement and slope/force determines reflected ($r$) and transmitted ($\\tau$) waves.',
    conceptIntro:
      'Whenever a wave strikes a junction between two media of different characteristic impedance $Z = \\sqrt{T\\mu}$ (or $\\rho v$ for sound), part of the wave bounces back while the remainder passes across. A rigid clamp ($Z_2 \\to \\infty$) reflects a completely inverted pulse ($\\pi$ phase flip), whereas a frictionless sliding ring ($Z_2 \\to 0$) reflects an upright pulse.',
    physicalInterpretation:
      'The transmitted pulse never inverts ($\\tau > 0$ always), regardless of whether the wave enters a heavier or lighter string. The reflected wave flips sign if and only if $Z_2 > Z_1$ (entering a denser, slower medium). Across any lossless junction, total reflected plus transmitted power equals incident power.',
    mathematicalFormulation: {
      summary:
        'Enforcing $y_i + y_r = y_t$ and $T(\\partial y_i/\\partial x + \\partial y_r/\\partial x) = T\\,\\partial y_t/\\partial x$ solves both amplitudes uniquely.',
      equations: [
        {
          label: 'Amplitude Reflection & Transmission Coefficients',
          latex: '\\begin{aligned} r &= \\frac{Z_1 - Z_2}{Z_1 + Z_2} = \\frac{v_2 - v_1}{v_2 + v_1} \\\\ \\tau &= \\frac{2Z_1}{Z_1 + Z_2} = \\frac{2v_2}{v_1 + v_2} \\end{aligned}',
          context: 'Note the identity 1 + r = tau expressing continuity at x = 0.',
        },
        {
          label: 'Power Conservation Law',
          latex: 'R + \\mathcal{T} = r^2 + \\frac{Z_2}{Z_1}\\tau^2 = 1',
          context: 'Maximal power transmission (R = 0) occurs at impedance matching Z1 = Z2.',
        },
      ],
    },
    visualExplanation: {
      description:
        'An upright pulse arriving from light String 1 onto heavier String 2 splits into a smaller inverted reflected pulse and an upright narrower transmitted pulse.',
      diagram: {
        kind: 'mw-reflection-transmission',
        caption: 'Impedance jump Z₂ > Z₁ inverts the reflected wave while keeping transmitted wave upright.',
      },
    },
    workedExample: {
      title: 'Reflected & Transmitted Power Across a String Junction',
      problem:
        'Two strings under equal tension have wave speeds $v_1 = 60\\text{ m/s}$ and $v_2 = 30\\text{ m/s}$. Find the amplitude coefficients $r$, $\\tau$, and the fraction of incident power transmitted.',
      given: ['v_1 = 60\\text{ m/s}', 'v_2 = 30\\text{ m/s}', 'T_1 = T_2'],
      steps: [
        {
          explanation: 'Use the velocity-ratio forms of $r$ and $\\tau$.',
          math: '\\begin{aligned} r &= \\frac{v_2 - v_1}{v_2 + v_1} = \\frac{30 - 60}{30 + 60} = -\\frac{1}{3} \\\\ \\tau &= \\frac{2v_2}{v_1 + v_2} = \\frac{60}{90} = \\frac{2}{3} \\end{aligned}',
        },
        {
          explanation: 'Compute power reflection $R = r^2$ and transmission $\\mathcal{T} = 1 - R$.',
          math: 'R = \\left(-\\frac{1}{3}\\right)^2 = \\frac{1}{9}, \\qquad \\mathcal{T} = 1 - \\frac{1}{9} = \\frac{8}{9} \\approx 88.9\\%',
        },
      ],
      answer: '$r = -1/3$, $\\tau = 2/3$, and $88.9\\%$ of incident power is transmitted.',
    },
    simulationId: 'mw-reflection-superposition',
    checkYourUnderstanding: {
      prompt: 'When a transverse crest reflects off a completely free end (a massless ring sliding smoothly on a vertical pole), what is the reflected waveform?',
      options: [
        'Upright crest of identical amplitude ($r = +1$)',
        'Inverted trough of identical amplitude ($r = -1$)',
        'Zero reflection ($r = 0$)',
        'Inverted trough of half amplitude ($r = -1/2$)',
      ],
      correctIndex: 0,
      explanation: 'Zero transverse force at a free end forces $\\partial y/\\partial x = 0$, doubling end displacement ($\\tau = 2$) and reflecting the pulse upright ($r = +1$).',
    },
    keywords: ['reflection', 'transmission', 'impedance', 'phase inversion', '21.11'],
  },
  {
    id: 'mw-superposition',
    chapterId: 'mechanical-waves',
    order: 12,
    sectionNumber: '21.12',
    title: 'Superposition and interference',
    shortDescription:
      'Linearity implies waves pass cleanly through one another and add algebraically, producing constructive or destructive interference from phase differences.',
    conceptIntro:
      'Unlike colliding billiard balls that bounce apart, overlapping linear mechanical waves simply add displacement-by-displacement at every point and emerge afterward completely unaltered. Wherever crests reinforce crests we obtain constructive interference; wherever crests meet troughs we obtain destructive cancellation.',
    physicalInterpretation:
      'Interference is governed entirely by phase difference $\\Delta\\phi = k\\,\\Delta r - \\Delta\\omega\\,t + \\Delta\\phi_0$. Path-length difference $\\Delta r$ between two coherent sources maps directly to phase shifts in units of $2\\pi(\\Delta r/\\lambda)$.',
    mathematicalFormulation: {
      summary:
        'Using phasor addition or sum-to-product identities yields the general amplitude formula for interfering waves of equal frequency.',
      equations: [
        {
          label: 'General Two-Wave Interference Amplitude',
          latex: 'A_{\\text{res}} = \\sqrt{A_1^2 + A_2^2 + 2A_1 A_2\\cos(\\Delta\\phi)}',
          context: 'Reduces to A_res = 2A |cos(Delta phi / 2)| when A1 = A2 = A.',
        },
        {
          label: 'Path-Difference Interference Conditions',
          latex: '\\Delta r = \\begin{cases} m\\lambda & \\text{constructive } (A_{\\text{res}} = A_1 + A_2) \\\\ (m + \\frac{1}{2})\\lambda & \\text{destructive } (A_{\\text{res}} = |A_1 - A_2|) \\end{cases}',
          context: 'Assumes coherent sources oscillating in phase.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Two dashed monochromatic waves shifted by phase $\\Delta\\phi$ superpose algebraically into the solid red resultant wave of modified amplitude and intermediate phase.',
      diagram: {
        kind: 'mw-superposition',
        caption: 'Linear superposition y_res = y₁ + y₂ controlled by relative phase Δφ.',
      },
    },
    workedExample: {
      title: 'Two-Speaker Acoustic Path Difference',
      problem:
        'Two coherent speakers emit $680\\text{ Hz}$ sound in phase ($v = 340\\text{ m/s}$). A microphone sits $4.00\\text{ m}$ from Speaker 1 and $4.25\\text{ m}$ from Speaker 2. Determine whether it lies at a constructive or destructive interference point.',
      given: ['f = 680\\text{ Hz}', 'v = 340\\text{ m/s}', 'r_1 = 4.00\\text{ m}', 'r_2 = 4.25\\text{ m}'],
      steps: [
        {
          explanation: 'Find wavelength $\\lambda = v/f$ and path difference $\\Delta r = r_2 - r_1$.',
          math: '\\lambda = \\frac{340}{680} = 0.50\\text{ m}, \\qquad \\Delta r = 4.25 - 4.00 = 0.25\\text{ m}',
        },
        {
          explanation: 'Compare $\\Delta r$ against $\\lambda$.',
          math: '\\frac{\\Delta r}{\\lambda} = \\frac{0.25}{0.50} = \\frac{1}{2} \\implies \\Delta\\phi = \\pi\\text{ rad (destructive)}',
        },
      ],
      answer: 'The microphone sits at complete destructive interference ($\\Delta r = \\lambda/2$, $\\Delta\\phi = \\pi$).',
    },
    simulationId: 'mw-reflection-superposition',
    checkYourUnderstanding: {
      prompt: 'If two equal-amplitude coherent waves interfere with phase difference $\\Delta\\phi = \\pi/2$, what is the resultant amplitude in terms of $A$?',
      options: ['√2 A', '2A', 'A', '0'],
      correctIndex: 0,
      explanation: '$A_{\\text{res}} = \\sqrt{A^2 + A^2 + 2A^2\\cos(\\pi/2)} = \\sqrt{2}\\,A$.',
    },
    keywords: ['superposition', 'interference', 'path difference', 'phase difference', '21.12'],
  },
  {
    id: 'mw-standing-waves',
    chapterId: 'mechanical-waves',
    order: 13,
    sectionNumber: '21.13',
    title: 'Standing waves',
    shortDescription:
      'Two identical waves traveling in opposite directions combine into a stationary spatial envelope $2A\\sin(kx)$ modulated coherently in time by $\\cos(\\omega t)$.',
    conceptIntro:
      'When continuous waves reflect back and forth between boundaries, forward and backward traveling waves overlap continuously. Instead of crests marching across space, fixed spatial positions called nodes remain permanently motionless while intermediate antinodes oscillate vertically between $\\pm 2A$.',
    physicalInterpretation:
      'Standing waves do not transmit net average energy along the string: energy sloshes strictly locally back and forth between kinetic energy (when the entire string passes straight through equilibrium at peak speed) and elastic potential energy (when the entire string stops momentarily at maximum curvature).',
    mathematicalFormulation: {
      summary:
        'Applying $\\sin\\alpha + \\sin\\beta = 2\\sin\\frac{\\alpha+\\beta}{2}\\cos\\frac{\\alpha-\\beta}{2}$ separates space $x$ from time $t$.',
      equations: [
        {
          label: 'Standing Wave Separation',
          latex: 'y(x,t) = A\\sin(kx - \\omega t) + A\\sin(kx + \\omega t) = 2A\\sin(kx)\\cos(\\omega t)',
          context: 'Spatial nodes occur where sin(kx) = 0; antinodes occur where |sin(kx)| = 1.',
        },
        {
          label: 'Node & Antinode Positions',
          latex: 'x_{\\text{node}} = m\\frac{\\lambda}{2}, \\qquad x_{\\text{antinode}} = \\left(m + \\frac{1}{2}\\right)\\frac{\\lambda}{2}',
          context: 'Adjacent nodes (and adjacent antinodes) are spaced strictly by lambda / 2.',
        },
      ],
    },
    visualExplanation: {
      description:
        'The spatial envelope $\\pm 2A\\sin(kx)$ bounds the oscillating cord, pinning red nodes permanently at zero while blue loops breath up and down in unison.',
      diagram: {
        kind: 'mw-standing-waves',
        caption: 'Standing wave envelope showing stationary nodes (N) separated by λ/2 and antinodes (A).',
      },
    },
    workedExample: {
      title: 'Analyzing a Standing Wave Formula',
      problem:
        'A standing wave is described by $y(x,t) = 0.060\\sin(2\\pi x)\\cos(40\\pi t)$ in SI units. Find the amplitude of each constituent traveling wave, the spacing between nodes, and the speed of the underlying traveling waves.',
      given: ['2A = 0.060\\text{ m}', 'k = 2\\pi\\text{ m}^{-1}', '\\omega = 40\\pi\\text{ s}^{-1}'],
      steps: [
        {
          explanation: 'Halve the standing envelope to get $A$, and compute $\\lambda = 2\\pi/k$.',
          math: '\\begin{aligned} A &= 0.030\\text{ m}, \\qquad \\lambda = \\frac{2\\pi}{2\\pi} = 1.00\\text{ m} \\\\ \\text{node spacing} &= \\frac{\\lambda}{2} = 0.50\\text{ m} \\end{aligned}',
        },
        {
          explanation: 'Compute wave speed $v = \\omega/k$.',
          math: 'v = \\frac{40\\pi}{2\\pi} = 20\\text{ m/s}',
        },
      ],
      answer: '$A = 0.030\\text{ m}$, node spacing $= 0.50\\text{ m}$, traveling wave speed $v = 20\\text{ m/s}$.',
    },
    simulationId: 'mw-reflection-superposition',
    checkYourUnderstanding: {
      prompt: 'Along a pure standing wave $y(x,t) = 2A\\sin(kx)\\cos(\\omega t)$, two points located on opposite sides of a single node always oscillate:',
      options: [
        '180° out of phase with each other',
        'In phase with each other',
        '90° out of phase with each other',
        'Independently at different frequencies',
      ],
      correctIndex: 0,
      explanation: '$\\sin(kx)$ flips sign across every node, so adjacent antinode loops move in opposite vertical directions simultaneously.',
    },
    keywords: ['standing waves', 'nodes', 'antinodes', 'spatial envelope', '21.13'],
  },
  {
    id: 'mw-string-resonance',
    chapterId: 'mechanical-waves',
    order: 14,
    sectionNumber: '21.14',
    title: 'Resonance in strings',
    shortDescription:
      'Boundary conditions at clamped ends quantize allowed wavelengths to $\\lambda_n = 2L/n$ and resonant harmonics to $f_n = n v / (2L)$.',
    conceptIntro:
      'While an infinite string supports every frequency continuously, clamping both ends at $x = 0$ and $x = L$ forces nodes at both boundaries. Only discrete standing wavelengths that fit an integer number $n$ of half-wavelengths inside length $L$ survive constructive round-trip interference—forming the discrete harmonic series of stringed instruments.',
    physicalInterpretation:
      'If an external oscillator drives the string at one of these natural frequencies $f_n$, each reflected round trip arrives precisely in phase with newly injected crests, building large resonant loop amplitudes limited only by damping.',
    mathematicalFormulation: {
      summary:
        'Boundary condition $\\sin(k_n L) = 0$ quantizes wavenumber $k_n = n\\pi/L$ and generates Mersenne’s laws for resonant strings.',
      equations: [
        {
          label: 'Quantized Wavelengths & Harmonics',
          latex: '\\lambda_n = \\frac{2L}{n}, \\qquad f_n = n\\frac{v}{2L} = \\frac{n}{2L}\\sqrt{\\frac{T}{\\mu}} \\qquad (n = 1, 2, 3, \\dots)',
          context: 'n = 1 is the fundamental (first harmonic); n >= 2 are higher overtones.',
        },
        {
          label: 'Harmonic Ratio Check',
          latex: 'f_{n+1} - f_n = f_1 = \\frac{v}{2L}',
          context: 'Uniform spacing between consecutive resonant peaks directly reveals the fundamental f_1.',
        },
      ],
    },
    visualExplanation: {
      description:
        'First three harmonics ($n = 1, 2, 3$) on a clamped string of length $L$, showing $1$, $2$, and $3$ standing half-wavelength loops.',
      diagram: {
        kind: 'mw-string-resonance',
        caption: 'Quantized standing modes n = 1, 2, 3 fixed between rigid walls at x = 0 and x = L.',
      },
    },
    workedExample: {
      title: 'Identifying Unknown String Length from Successive Resonances',
      problem:
        'Two consecutive resonant frequencies of a string with wave speed $v = 84\\text{ m/s}$ are measured to be $210\\text{ Hz}$ and $252\\text{ Hz}$. Find the fundamental frequency $f_1$, the harmonic integers, and string length $L$.',
      given: ['v = 84\\text{ m/s}', 'f_n = 210\\text{ Hz}', 'f_{n+1} = 252\\text{ Hz}'],
      steps: [
        {
          explanation: 'Subtract consecutive harmonic frequencies to isolate $f_1$.',
          math: 'f_1 = f_{n+1} - f_n = 252 - 210 = 42\\text{ Hz}',
        },
        {
          explanation: 'Find harmonic orders $n$ and length $L = v / (2f_1)$.',
          math: 'n = \\frac{210}{42} = 5 \\;(\\text{and } 6), \\qquad L = \\frac{84}{2(42)} = 1.00\\text{ m}',
        },
      ],
      answer: '$f_1 = 42\\text{ Hz}$ (resonances are $n = 5$ and $n = 6$), and $L = 1.00\\text{ m}$.',
    },
    simulationId: 'mw-reflection-superposition',
    checkYourUnderstanding: {
      prompt: 'A fixed string vibrates at its third harmonic ($n = 3$). How many nodes exist along the string, including the two clamped endpoints?',
      options: ['4 nodes', '3 nodes', '2 nodes', '6 nodes'],
      correctIndex: 0,
      explanation: 'The $n$-th harmonic contains $n$ antinodes and $n + 1$ nodes (two endpoints plus $n - 1$ interior nodes), so $n = 3$ has $4$ nodes.',
    },
    keywords: ['resonance in strings', 'harmonics', 'fundamental', 'mersenne', '21.14'],
  },
  {
    id: 'mw-rods-fluids',
    chapterId: 'mechanical-waves',
    order: 15,
    sectionNumber: '21.15',
    title: 'Waves in rods and fluids',
    shortDescription:
      'Axial compressional pulses travel down thin elastic rods at $v = \\sqrt{Y/\\rho}$, whereas waves inside fluids and bulk solids depend on $B$ or constrained moduli.',
    conceptIntro:
      'Strike the end of a long steel bar with a hammer: the compressional front propagates along the rod axis with lateral surfaces free to bulge slightly outward via Poisson’s effect. Therefore uniaxial Young’s modulus $Y$ governs rod waves, whereas an extended 3D fluid or deep rock medium prevents lateral expansion and obeys bulk modulus $B$.',
    physicalInterpretation:
      'Boundary conditions on a rod (free-free, clamped-free, or clamped-clamped) set longitudinal standing-wave harmonics analogously to open and stopped acoustic pipes: clamped ends act as displacement nodes ($s = 0$), while free ends act as displacement antinodes ($\\partial s/\\partial x = 0$).',
    mathematicalFormulation: {
      summary:
        'Constitutive stress–strain geometry separates thin-rod speeds from unconfined fluid speeds and torsional rod speeds.',
      equations: [
        {
          label: 'Longitudinal Speeds in Rods & Fluids',
          latex: 'v_{\\text{rod}} = \\sqrt{\\frac{Y}{\\rho}}, \\qquad v_{\\text{fluid}} = \\sqrt{\\frac{B}{\\rho}}',
          context: 'For solids, bulk P-wave speed sqrt((B + 4G/3)/rho) exceeds thin-rod speed sqrt(Y/rho).',
        },
        {
          label: 'Torsional Wave Speed on Cylinder',
          latex: 'v_{\\text{torsion}} = \\sqrt{\\frac{G}{\\rho}}',
          context: 'Twist angles propagate along cylindrical shafts using shear modulus G.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Left panel contrasts uniaxial loading along a solid elastic rod ($Y/\\rho$) against uniform volumetric compression inside an acoustic fluid column ($B/\\rho$).',
      diagram: {
        kind: 'mw-rods-fluids',
        caption: 'Thin elastic rod waves use Young’s modulus Y while fluid waves use bulk modulus B.',
      },
    },
    workedExample: {
      title: 'Resonance of a Free–Free Singing Aluminum Rod',
      problem:
        'An aluminum rod of length $L = 1.60\\text{ m}$ ($v_{\\text{rod}} = 5120\\text{ m/s}$) is pinched tightly at its exact midpoint ($x = L/2$) and stroked longitudinally so both ends are displacement antinodes. Compute its lowest resonant frequency.',
      given: ['L = 1.60\\text{ m}', 'v_{\\text{rod}} = 5120\\text{ m/s}', '\\text{Clamped midpoint node, free ends}'],
      steps: [
        {
          explanation: 'A single node at the center with antinodes at both ends spans half a wavelength across $L$.',
          math: '\\lambda_1 = 2L = 2(1.60) = 3.20\\text{ m}',
        },
        {
          explanation: 'Compute frequency $f_1 = v_{\\text{rod}} / \\lambda_1$.',
          math: 'f_1 = \\frac{5120}{3.20} = 1600\\text{ Hz}',
        },
      ],
      answer: '$f_1 = 1600\\text{ Hz}$.',
    },
    simulationId: 'mw-longitudinal-sound-rods',
    checkYourUnderstanding: {
      prompt: 'For a thin brass rod clamped tightly at one end ($x = 0$) and free at the other ($x = L$), what is the fundamental longitudinal wavelength?',
      options: ['4L', '2L', 'L', 'L/2'],
      correctIndex: 0,
      explanation: 'A clamped node at $x = 0$ and free antinode at $x = L$ spans one quarter-wavelength ($L = \\lambda/4$), giving $\\lambda_1 = 4L$.',
    },
    keywords: ['waves in rods', 'waves in fluids', 'youngs modulus', 'bulk modulus', 'torsion wave', '21.15'],
  },
  {
    id: 'mw-dispersion-group',
    chapterId: 'mechanical-waves',
    order: 16,
    sectionNumber: '21.16',
    title: 'Dispersion and group velocity',
    shortDescription:
      'When $\\omega(k)$ is nonlinear, phase velocity $v_p = \\omega/k$ of individual crests diverges from group velocity $v_g = d\\omega/dk$ of wave packets and energy.',
    conceptIntro:
      'Drop a pebble into a deep pond: instead of holding a rigid ring profile, the ripple packet spreads out because long wavelengths outrun short capillary ripples. Whenever wave speed depends on wavelength, the medium is dispersive, splitting propagation into two distinct velocities: carrier phase velocity $v_p$ and packet envelope group velocity $v_g$.',
    physicalInterpretation:
      'Adding two nearby frequencies $(\\omega \\pm \\Delta\\omega, k \\pm \\Delta k)$ creates a high-frequency carrier inside a slow beat envelope moving at $\\Delta\\omega/\\Delta k \\to d\\omega/dk$. Because modulation envelopes encode information and energy, signal speed is governed by $v_g$, not $v_p$.',
    mathematicalFormulation: {
      summary:
        'Carrier and envelope factors separate cleanly when superposing closely spaced wavecomponents.',
      equations: [
        {
          label: 'Phase & Group Velocities',
          latex: 'v_p(k) = \\frac{\\omega(k)}{k}, \\qquad v_g(k) = \\frac{d\\omega}{dk} = v_p + k\\frac{dv_p}{dk}',
          context: 'Normal dispersion (dv_p/dk < 0) gives v_g < v_p; anomalous dispersion gives v_g > v_p.',
        },
        {
          label: 'Modulated Two-Component Packet',
          latex: 'y(x,t) = 2A\\cos\\!\\left(\\frac{\\Delta k}{2}x - \\frac{\\Delta\\omega}{2}t\\right)\\sin(\\bar{k}x - \\bar{\\omega}t)',
          context: 'Envelope cos(Δk/2 x − Δω/2 t) moves at group speed Δω/Δk.',
        },
      ],
    },
    visualExplanation: {
      description:
        'High-frequency carrier oscillations move inside the red dashed modulation envelope; in deep water ($\\omega = \\sqrt{gk}$), carrier crests race forward at $v_p = 2v_g$ and vanish at the front of the group.',
      diagram: {
        kind: 'mw-dispersion-group',
        caption: 'Carrier crests propagate at phase speed v_p while the packet envelope travels at v_g = dω/dk.',
      },
    },
    workedExample: {
      title: 'Stiff Piano Wire Dispersion',
      problem:
        'Due to bending stiffness, a thick wire obeys $\\omega(k) = c k\\sqrt{1 + \\beta k^2}$. Compute $v_p$ and $v_g$ at $\\beta k^2 = 0.21$ for $c = 200\\text{ m/s}$.',
      given: ['c = 200\\text{ m/s}', '\\beta k^2 = 0.21'],
      steps: [
        {
          explanation: 'Evaluate phase speed $v_p = \\omega/k = c\\sqrt{1 + \\beta k^2}$.',
          math: 'v_p = 200\\sqrt{1.21} = 200(1.10) = 220\\text{ m/s}',
        },
        {
          explanation: 'Differentiate $\\omega(k)$ to find $v_g = c(1 + 2\\beta k^2)/\\sqrt{1 + \\beta k^2}$.',
          math: 'v_g = 200\\frac{1 + 0.42}{1.10} = 200(1.291) \\approx 258.2\\text{ m/s}',
        },
      ],
      answer: '$v_p = 220\\text{ m/s}$ and $v_g \\approx 258.2\\text{ m/s}$ (anomalous dispersion: $v_g > v_p$, slightly stretching musical overtones sharp).',
    },
    simulationId: 'mw-dispersion-doppler-modes',
    checkYourUnderstanding: {
      prompt: 'For deep-water surface gravity waves obeying $\\omega(k) = \\sqrt{g k}$, how fast do individual wave crests move relative to the wave group envelope?',
      options: [
        'Crests move twice as fast as the group ($v_p = 2 v_g$)',
        'Crests and group move at the exact same speed ($v_p = v_g$)',
        'The group moves twice as fast as crests ($v_g = 2 v_p$)',
        'Group velocity is zero',
      ],
      correctIndex: 0,
      explanation: '$v_g = \\frac{d}{dk}(g^{1/2}k^{1/2}) = \\frac{1}{2}\\sqrt{g/k} = \\frac{1}{2}v_p$, so individual crests travel through the group at $2v_g$.',
    },
    keywords: ['dispersion', 'group velocity', 'phase velocity', 'wave packet', '21.16'],
  },
  {
    id: 'mw-doppler',
    chapterId: 'mechanical-waves',
    order: 17,
    sectionNumber: '21.17',
    title: 'Doppler effect',
    shortDescription:
      'Relative motion between source, observer, and medium shifts detected frequency $f\' = f\\,(v \\pm v_o)/(v \\mp v_s)$ asymmetrically.',
    conceptIntro:
      'When an ambulance approaches and races past, its siren drops sharply in pitch. For mechanical waves, motion relative to the medium matters asymmetrically: a moving source physically compresses or stretches the spacing $\\lambda\'$ of emitted wavefronts in air, whereas a moving observer intercepts an unchanged wavelength pattern more or less rapidly.',
    physicalInterpretation:
      'In the limit $v_s \\to v$, emitted spherical wavefronts pile up directly onto a conical Mach shock envelope with half-angle $\\sin\\theta = v/v_s$—producing a sonic boom when an aircraft outruns its own pressure disturbances.',
    mathematicalFormulation: {
      summary:
        'Combining wavefront compression ahead of the source $\\lambda\' = (v - v_s)/f$ with observer interception rate $(v + v_o)/\\lambda\'$ gives the unified acoustic Doppler formula.',
      equations: [
        {
          label: 'General Mechanical Doppler Shift',
          latex: 'f\' = f\\left(\\frac{v \\pm v_o}{v \\mp v_s}\\right)',
          context: 'Upper signs (+v_o, −v_s) correspond to motion toward each other; lower signs correspond to receding.',
        },
        {
          label: 'Mach Cone Angle (v_s > v)',
          latex: '\\sin\\theta_M = \\frac{v}{v_s} = \\frac{1}{M}',
          context: 'Mach number M = v_s / v sets the shock cone half-angle.',
        },
      ],
    },
    visualExplanation: {
      description:
        'As the red source travels left at speed $v_s < v$, wavefronts ahead crowd closer together ($\\lambda\' < \\lambda$, higher $f\'$) while wavefronts behind spread farther apart ($\\lambda\' > \\lambda$, lower $f\'$).',
      diagram: {
        kind: 'mw-doppler',
        caption: 'Moving source compresses wavefronts ahead and stretches them behind.',
      },
    },
    workedExample: {
      title: 'Two Moving Trains Passing with Whistles Sounding',
      problem:
        'Train A moves east at $30\\text{ m/s}$ toward Train B moving west at $20\\text{ m/s}$ in still air ($v = 340\\text{ m/s}$). Train A sounds a $400\\text{ Hz}$ horn. Find the frequency heard by a passenger on Train B.',
      given: ['f = 400\\text{ Hz}', 'v = 340\\text{ m/s}', 'v_s = +30\\text{ m/s}', 'v_o = +20\\text{ m/s}'],
      steps: [
        {
          explanation: 'Since both source and observer move toward one another, choose upper signs ($+v_o$ and $-v_s$).',
          math: 'f\' = 400\\left(\\frac{340 + 20}{340 - 30}\\right) = 400\\left(\\frac{360}{310}\\right) \\approx 464.5\\text{ Hz}',
        },
      ],
      answer: '$f\' \\approx 464.5\\text{ Hz}$.',
    },
    simulationId: 'mw-dispersion-doppler-modes',
    checkYourUnderstanding: {
      prompt: 'For mechanical sound in air at speed $v = 340\\text{ m/s}$, which produces a larger upward pitch shift from rest?',
      options: [
        'Source approaching a stationary listener at 100 m/s',
        'Listener approaching a stationary source at 100 m/s',
        'Both produce identical frequency shifts',
        'Both produce zero frequency shift',
      ],
      correctIndex: 0,
      explanation: 'Approaching source gives $f\'/f = 340/240 = 1.417$, exceeding approaching listener $440/340 = 1.294$.',
    },
    keywords: ['doppler effect', 'shock wave', 'mach cone', 'frequency shift', '21.17'],
  },
  {
    id: 'mw-continuous-modes',
    chapterId: 'mechanical-waves',
    order: 18,
    sectionNumber: '21.18',
    title: 'Normal modes of continuous systems',
    shortDescription:
      'Separation of variables converts continuous wave PDEs into infinite orthogonal normal-mode bases $\\{\\phi_n(x)\\}$, solved via Fourier projection.',
    conceptIntro:
      'Just as an $N$-particle chain possesses $N$ orthogonal normal modes, a continuous string, bar, or membrane ($N \\to \\infty$) possesses a countably infinite hierarchy of standing spatial eigenfunctions $\\phi_n(x)$. Any arbitrary initial shape $y(x,0)$ and velocity profile $\\dot{y}(x,0)$ decomposes uniquely onto this mode basis, evolving forward forever as independent harmonic oscillators.',
    physicalInterpretation:
      'Because each normal mode carries energy $E_n = \\frac{1}{4}\\mu L\\omega_n^2(A_n^2 + B_n^2)$ without leaking energy into other modes (in a linear system), total string energy simply sums the individual mode energies—Parseval’s mechanical theorem.',
    mathematicalFormulation: {
      summary:
        'Sturm–Liouville boundary eigenfunctions satisfy continuous spatial orthogonality, extracting Fourier coefficients by direct integration.',
      equations: [
        {
          label: 'Modal Superposition Expansion',
          latex: 'y(x,t) = \\sum_{n=1}^{\\infty} \\sin\\!\\left(\\frac{n\\pi x}{L}\\right)\\left[A_n\\cos(\\omega_n t) + B_n\\sin(\\omega_n t)\\right]',
          context: 'Applies to any clamped string (fixed endpoints at x = 0, L) with omega_n = n pi v / L.',
        },
        {
          label: 'Fourier Initial-Condition Projections',
          latex: '\\begin{aligned} A_n &= \\frac{2}{L}\\int_0^L y(x,0)\\sin\\!\\left(\\frac{n\\pi x}{L}\\right)\\,dx \\\\ B_n &= \\frac{2}{\\omega_n L}\\int_0^L \\frac{\\partial y}{\\partial t}(x,0)\\sin\\!\\left(\\frac{n\\pi x}{L}\\right)\\,dx \\end{aligned}',
          context: 'Orthogonality of sin(n pi x / L) isolates each mode cleanly.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Combining fundamental, second, and third spatial eigenfunctions synthesizes an asymmetric plucked profile whose time evolution follows each mode’s own harmonic frequency $\\omega_n$.',
      diagram: {
        kind: 'mw-continuous-modes',
        caption: 'Arbitrary continuous motion expressed as an orthogonal sum of spatial normal modes.',
      },
    },
    workedExample: {
      title: 'Fourier Amplitude of a Plucked Triangle String',
      problem:
        'A string of length $L$ fixed at $x = 0, L$ is plucked to height $h$ at its midpoint $x = L/2$ and released from rest. Evaluate the fundamental Fourier amplitude $A_1$.',
      given: ['y(x,0) = \\frac{2hx}{L} \\text{ for } 0\\le x\\le L/2', '\\text{Symmetric about } L/2', 'B_n = 0'],
      steps: [
        {
          explanation: 'Use symmetry around $x = L/2$ to integrate over $[0, L/2]$ and double.',
          math: 'A_1 = \\frac{4}{L}\\int_0^{L/2} \\frac{2hx}{L}\\sin\\!\\left(\\frac{\\pi x}{L}\\right)\\,dx',
        },
        {
          explanation: 'Substitute $u = \\pi x / L$ ($dx = (L/\\pi)\\,du$, upper limit $\\pi/2$).',
          math: '\\begin{aligned} A_1 &= \\frac{8h}{\\pi^2}\\int_0^{\\pi/2} u\\sin u\\,du \\\\ &= \\frac{8h}{\\pi^2}\\left[-u\\cos u + \\sin u\\right]_0^{\\pi/2} = \\frac{8h}{\\pi^2} \\approx 0.8106\\,h \\end{aligned}',
        },
      ],
      answer: '$A_1 = \\frac{8h}{\\pi^2} \\approx 0.811\\,h$ (capturing over $98\\%$ of total elastic energy with odd modes $n=1,3,5,\\dots$).',
    },
    simulationId: 'mw-dispersion-doppler-modes',
    checkYourUnderstanding: {
      prompt: 'When an ideal linear continuous string vibrates freely with several normal modes excited simultaneously, how does energy transfer between mode $n = 1$ and mode $n = 2$?',
      options: [
        'Zero transfer: linear normal modes are orthogonal and conserve energy individually',
        'All energy beats periodically from n = 1 into n = 2',
        'Energy cascades rapidly into higher harmonics',
        'Mode 1 transfers energy to Mode 2 only at t = T/2',
      ],
      correctIndex: 0,
      explanation: 'Orthogonality diagonalizes both kinetic and potential energy functionals into independent quadratic terms $\\sum_n E_n$, so each normal mode evolves completely uncoupled.',
    },
    keywords: ['normal modes', 'continuous systems', 'fourier series', 'sturm liouville', 'eigenfunctions', '21.18'],
  },
];
