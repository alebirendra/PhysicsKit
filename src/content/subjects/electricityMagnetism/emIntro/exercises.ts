import type { PracticeQuestion } from '../../../../types/physics';

export const EM_INTRO_EXERCISES: PracticeQuestion[] = [
  {
    id: 'em-intro-q1',
    chapterId: 'em-intro',
    topicId: 'em-historical-development',
    difficulty: 'Easy',
    type: 'conceptual',
    prompt:
      'Which theoretical term added by James Clerk Maxwell completed symmetry with Faraday’s law and directly predicted self-sustaining electromagnetic waves at speed $c = 1/\\sqrt{\\varepsilon_0\\mu_0}$?',
    options: [
      'The displacement current term $\\mu_0\\varepsilon_0\\,\\partial\\mathbf{E}/\\partial t$ in Ampère–Maxwell’s law',
      'Static magnetic monopoles in Gauss’s law for magnetism',
      'Viscous fluid drag proportional to velocity squared',
      'Gravitational inverse-square potential in Poisson’s equation',
    ],
    correctOptionIndex: 0,
    explanation:
      'Maxwell’s displacement current $\\mu_0\\varepsilon_0\\,\\partial_t\\mathbf{E}$ allowed time-varying electric fields to generate magnetic fields even in empty space, yielding the vacuum wave equation with speed $c = 1/\\sqrt{\\varepsilon_0\\mu_0}$.',
  },
  {
    id: 'em-intro-q2',
    chapterId: 'em-intro',
    topicId: 'em-conductors-insulators-semiconductors',
    difficulty: 'Easy',
    type: 'conceptual',
    prompt:
      'As temperature rises from $250\\text{ K}$ to $400\\text{ K}$, how does electrical conductivity $\\sigma$ behave in a metallic copper conductor versus intrinsic silicon?',
    options: [
      'Copper’s conductivity decreases due to stronger lattice scattering, while silicon’s increases exponentially as thermal carrier pairs cross $E_g$',
      'Both copper and silicon become perfect insulators above $350\\text{ K}$',
      'Copper’s conductivity rises exponentially while silicon’s falls linearly',
      'Both materials keep identical constant conductivity across all temperatures',
    ],
    correctOptionIndex: 0,
    explanation:
      'Metals have a fixed Fermi electron sea whose drift mobility drops as lattice phonons intensify; semiconductors liberate exponentially more electron–hole pairs across the $1.12\\text{ eV}$ band gap as $T$ rises.',
  },
  {
    id: 'em-intro-q3',
    chapterId: 'em-intro',
    topicId: 'em-quantization-charge',
    difficulty: 'Easy',
    type: 'numerical',
    prompt:
      'A small pith ball carries a net excess negative charge of $Q = -4.806\\times 10^{-18}\\text{ C}$. Using $e = 1.602\\times 10^{-19}\\text{ C}$, how many excess electrons sit on the pith ball?',
    numericAnswer: 30,
    numericTolerance: 0.2,
    unit: 'electrons',
    explanation:
      'Divide total signed charge by $-e$: $n = (-4.806\\times 10^{-18})/(-1.602\\times 10^{-19}) = 30$ excess electrons.',
  },
  {
    id: 'em-intro-q4',
    chapterId: 'em-intro',
    topicId: 'em-conservation-charge',
    difficulty: 'Medium',
    type: 'diagram',
    prompt:
      'Three identical isolated metal spheres carry initial charges $q_A = +10\\text{ }\\mu\\text{C}$, $q_B = -4\\text{ }\\mu\\text{C}$, and $q_C = 0$. First $A$ touches $B$ and separates; next $B$ touches $C$ and separates. What is the final charge on sphere $C$?',
    diagram: {
      kind: 'em-intro-charge-transfer-q',
      title: 'Two-step contact charge transfer across three identical spheres',
    },
    numericAnswer: 1.5,
    numericTolerance: 0.05,
    unit: 'μC',
    explanation:
      'Touching $A$ and $B$ splits $+10 + (-4) = +6\\text{ }\\mu\\text{C}$ equally to $+3\\text{ }\\mu\\text{C}$ each. Then $B$ ($+3\\text{ }\\mu\\text{C}$) touching $C$ ($0$) splits equally to $+1.5\\text{ }\\mu\\text{C}$ on $C$.',
  },
  {
    id: 'em-intro-q5',
    chapterId: 'em-intro',
    topicId: 'em-coulomb-interaction',
    difficulty: 'Medium',
    type: 'numerical',
    prompt:
      'Two point charges $q_1 = +2.0\\text{ }\\mu\\text{C}$ and $q_2 = +4.0\\text{ }\\mu\\text{C}$ are separated by $r = 0.30\\text{ m}$ in vacuum ($k_e = 8.99\\times 10^9\\text{ N}\\cdot\\text{m}^2/\\text{C}^2$). Calculate the repulsive Coulomb force magnitude in newtons.',
    numericAnswer: 0.799,
    numericTolerance: 0.02,
    unit: 'N',
    explanation:
      '$F = k_e |q_1 q_2|/r^2 = (8.99\\times 10^9)(2.0\\times 10^{-6})(4.0\\times 10^{-6})/(0.30)^2 = 0.799\\text{ N}$.',
  },
  {
    id: 'em-intro-q6',
    chapterId: 'em-intro',
    topicId: 'em-electromagnetic-interactions',
    difficulty: 'Medium',
    type: 'diagram',
    prompt:
      'As shown, a positively charged ion moves at velocity $\\mathbf{v} = v_x\\hat{i}$ into crossed uniform fields $E_y = +9.0\\times 10^3\\text{ V/m}$ and $B_z = +0.15\\text{ T}$. What speed $v_x$ (in $\\text{km/s}$) allows the ion to pass straight through without deflection?',
    diagram: {
      kind: 'em-intro-coulomb-lorentz-q',
      title: 'Crossed-field Lorentz velocity selector diagram',
    },
    numericAnswer: 60,
    numericTolerance: 0.5,
    unit: 'km/s',
    explanation:
      'Force balance requires $q(E_y - v_x B_z) = 0 \\implies v_x = E_y/B_z = 9000/0.15 = 6.0\\times 10^4\\text{ m/s} = 60\\text{ km/s}$.',
  },
  {
    id: 'em-intro-q7',
    chapterId: 'em-intro',
    topicId: 'em-electromagnetic-interactions',
    difficulty: 'Easy',
    type: 'true-false',
    prompt:
      'True or False: A stationary magnetic field $\\mathbf{B}$ acting alone can increase the speed and kinetic energy of a moving proton if the field is strong enough.',
    options: ['True', 'False'],
    correctOptionIndex: 1,
    explanation:
      'False. Magnetic force $\\mathbf{F}_B = q(\\mathbf{v}\\times\\mathbf{B})$ is always perpendicular to velocity $\\mathbf{v}$, so its mechanical power $\\mathbf{F}_B\\cdot\\mathbf{v} = 0$ identically regardless of field magnitude.',
  },
  {
    id: 'em-intro-q8',
    chapterId: 'em-intro',
    topicId: 'em-si-units-dimensions',
    difficulty: 'Medium',
    type: 'multiple-choice',
    prompt:
      'In terms of the four mechanical-electrical SI base dimensions $(\\text{M}=\\text{kg},\\, \\text{L}=\\text{m},\\, \\text{T}=\\text{s},\\, \\text{I}=\\text{A})$, what are the dimensions of electric potential $V = \\text{J}/\\text{C}$?',
    options: [
      '$\\text{M}\\text{L}^2\\text{T}^{-3}\\text{I}^{-1}$',
      '$\\text{M}\\text{L}\\text{T}^{-2}\\text{I}^{-1}$',
      '$\\text{M}\\text{L}^2\\text{T}^{-2}\\text{I}^{-2}$',
      '$\\text{M}^{-1}\\text{L}^{-2}\\text{T}^4\\text{I}^2$',
    ],
    correctOptionIndex: 0,
    explanation:
      'Energy has dimensions $\\text{M}\\text{L}^2\\text{T}^{-2}$ and charge has $\\text{I}\\cdot\\text{T}$, so $[V] = \\text{M}\\text{L}^2\\text{T}^{-2} / (\\text{I}\\text{T}) = \\text{M}\\text{L}^2\\text{T}^{-3}\\text{I}^{-1}$.',
  },
  {
    id: 'em-intro-q9',
    chapterId: 'em-intro',
    topicId: 'em-constants',
    difficulty: 'Medium',
    type: 'numerical',
    prompt:
      'A vacuum laser beam carries peak electric field $E_0 = 753.5\\text{ V/m}$. Using vacuum impedance $Z_0 = \\sqrt{\\mu_0/\\varepsilon_0} = 376.73\\text{ }\\Omega$, compute the time-averaged beam intensity $I = E_0^2/(2 Z_0)$ in $\\text{W/m}^2$.',
    numericAnswer: 753.5,
    numericTolerance: 2.0,
    unit: 'W/m²',
    explanation:
      '$I = E_0^2/(2 Z_0) = (753.5)^2 / (2\\times 376.73) \\approx 753.5\\text{ W/m}^2$.',
  },
  {
    id: 'em-intro-q10',
    chapterId: 'em-intro',
    topicId: 'em-microscopic-macroscopic',
    difficulty: 'Hard',
    type: 'conceptual',
    prompt:
      'In macroscopic electromagnetism inside linear matter, how does the auxiliary electric displacement $\\mathbf{D} = \\varepsilon_0\\mathbf{E} + \\mathbf{P}$ simplify Gauss’s law?',
    options: [
      'Its divergence $\\nabla\\cdot\\mathbf{D} = \\rho_f$ depends solely on externally controlled free charge density, absorbing bound atomic polarization charge $\\rho_b = -\\nabla\\cdot\\mathbf{P}$',
      'Its divergence equals zero everywhere regardless of free charge',
      'It eliminates electric fields completely inside insulators',
      'It replaces magnetic flux density $\\mathbf{B}$ with charge density $\\rho_f$',
    ],
    correctOptionIndex: 0,
    explanation:
      'Combining $\\varepsilon_0\\nabla\\cdot\\mathbf{E} = \\rho_f + \\rho_b$ with $\\rho_b = -\\nabla\\cdot\\mathbf{P}$ yields $\\nabla\\cdot(\\varepsilon_0\\mathbf{E} + \\mathbf{P}) = \\nabla\\cdot\\mathbf{D} = \\rho_f$.',
  },
  {
    id: 'em-intro-q11',
    chapterId: 'em-intro',
    topicId: 'em-classical-relativistic',
    difficulty: 'Hard',
    type: 'diagram',
    prompt:
      'In frame $S$ (diagram), uniform crossed fields satisfy $E_y = 10\\text{ V/m}$ and $cB_z = 6.0\\text{ V/m}$. A new frame $S\'$ boosts along $+x$ at $\\beta = 0.60$ ($\\gamma = 1.25$). Compute the electric field $E\'_y$ measured in $S\'$.',
    diagram: {
      kind: 'em-intro-relativistic-boost-q',
      title: 'Relativistic Lorentz boost of transverse E_y and cB_z',
    },
    numericAnswer: 8.0,
    numericTolerance: 0.1,
    unit: 'V/m',
    explanation:
      'Using $E\'_y = \\gamma(E_y - \\beta\\,cB_z) = 1.25\\times(10 - 0.60\\times 6.0) = 1.25\\times 6.4 = 8.0\\text{ V/m}$. Note $B\'_z = 0$ here and $10^2 - 6^2 = 64 = 8^2 - 0^2$ stays invariant.',
  },
  {
    id: 'em-intro-q12',
    chapterId: 'em-intro',
    topicId: 'em-electric-charge-properties',
    difficulty: 'Medium',
    type: 'true-false',
    prompt:
      'True or False: When a hydrogen ion ($+e$) moves at $v = 0.80c$ past a laboratory detector, its electric charge shrinks by the Lorentz factor $\\gamma$ just like contracted rod lengths.',
    options: ['True', 'False'],
    correctOptionIndex: 1,
    explanation:
      'False. Electric charge $q$ is a strict Lorentz invariant scalar across all inertial frames ($q\' = q$). Only spatial charge density $\\rho\' = \\gamma\\rho$ grows due to length contraction of the volume element.',
  },
];
