import type { PracticeQuestion } from '../../../../types/physics';

export const ACCELERATING_FRAMES_EXERCISES: PracticeQuestion[] = [
  {
    id: 'af-q1',
    chapterId: 'accelerating-frames',
    topicId: 'af-inertial-noninertial',
    difficulty: 'Easy',
    type: 'conceptual',
    prompt:
      'A puck rests on a frictionless table inside an airplane cruising straight and level at constant $240\\text{ m/s}$, then the pilot engages reverse thrust after landing. In which phase is the cabin a non-inertial reference frame?',
    options: [
      'Only during braking, because the cabin accelerates relative to the ground',
      'Only while cruising at high speed $240\\text{ m/s}$',
      'During both phases equally',
      'Neither phase, because the table is frictionless',
    ],
    correctOptionIndex: 0,
    explanation:
      'Uniform constant-velocity cruise defines an inertial frame; deceleration during braking creates frame acceleration and apparent forward fictitious forces.',
  },
  {
    id: 'af-q2',
    chapterId: 'accelerating-frames',
    topicId: 'af-translating-frames',
    difficulty: 'Easy',
    type: 'true-false',
    prompt:
      'True or False: Two observers moving past each other at a constant relative velocity of $50\\text{ m/s}$ without rotation always measure identical acceleration vectors for any interacting particle.',
    options: ['True', 'False'],
    correctOptionIndex: 0,
    explanation:
      'True. Under Galilean translation $\\mathbf{v} = \\mathbf{v}\' + \\mathbf{v}_0$ with constant $\\mathbf{v}_0$, differentiation gives $\\mathbf{a} = \\mathbf{a}\'$ identically.',
  },
  {
    id: 'af-q3',
    chapterId: 'accelerating-frames',
    topicId: 'af-accelerating-frames',
    difficulty: 'Easy',
    type: 'diagram',
    prompt:
      'Inspect the elevator diagram showing a $60\\text{ kg}$ crate standing on a scale as the elevator accelerates upward at $a_0 = +2.2\\text{ m/s}^2$ ($g = 9.81\\text{ m/s}^2$). Calculate the apparent weight reading $N$ on the scale (in N).',
    diagram: {
      kind: 'af-elevator-scale',
      title: 'Accelerating elevator carrying 60 kg crate on floor scale',
    },
    numericAnswer: 720.6,
    numericTolerance: 2.0,
    unit: 'N',
    explanation:
      'Using effective gravity $g_{\\text{eff}} = g + a_0 = 9.81 + 2.2 = 12.01\\text{ m/s}^2$, the normal scale reading is $N = m(g + a_0) = 60 \\times 12.01 = 720.6\\text{ N}$.',
  },
  {
    id: 'af-q4',
    chapterId: 'accelerating-frames',
    topicId: 'af-rotating-frames',
    difficulty: 'Medium',
    type: 'multiple-choice',
    prompt:
      'A rigid rod vector $\\mathbf{L}$ is bolted directly onto a carousel spinning at constant angular velocity $\\boldsymbol{\\omega}$. How is its time derivative in the inertial room frame $(d\\mathbf{L}/dt)_I$ expressed?',
    options: [
      '$\\boldsymbol{\\omega} \\times \\mathbf{L}$',
      '$\\mathbf{0}$ because the rod is rigid',
      '$2\\boldsymbol{\\omega} \\times \\mathbf{L}$',
      '$-\\boldsymbol{\\omega} \\times (\\boldsymbol{\\omega} \\times \\mathbf{L})$',
    ],
    correctOptionIndex: 0,
    explanation:
      'Since $(d\\mathbf{L}/dt)_R = \\mathbf{0}$ in the rotating frame, the transport theorem gives $(d\\mathbf{L}/dt)_I = \\boldsymbol{\\omega} \\times \\mathbf{L}$.',
  },
  {
    id: 'af-q5',
    chapterId: 'accelerating-frames',
    topicId: 'af-relative-velocity',
    difficulty: 'Medium',
    type: 'numerical',
    prompt:
      'A merry-go-round rotates counterclockwise at $\\boldsymbol{\\omega} = 2.0\\hat{\\mathbf{k}}\\text{ rad/s}$. At radius $\\mathbf{r} = 3.0\\hat{\\mathbf{i}}\\text{ m}$, a child runs tangentially forward at $\\mathbf{v}_R = 2.0\\hat{\\mathbf{j}}\\text{ m/s}$. Find the child’s inertial speed $v_I$ in the ground frame (in m/s).',
    numericAnswer: 8.0,
    numericTolerance: 0.1,
    unit: 'm/s',
    explanation:
      'Floor drag velocity is $\\boldsymbol{\\omega}\\times\\mathbf{r} = (2\\hat{\\mathbf{k}})\\times(3\\hat{\\mathbf{i}}) = 6\\hat{\\mathbf{j}}\\text{ m/s}$. Thus $\\mathbf{v}_I = 2\\hat{\\mathbf{j}} + 6\\hat{\\mathbf{j}} = 8.0\\hat{\\mathbf{j}}\\text{ m/s}$.',
  },
  {
    id: 'af-q6',
    chapterId: 'accelerating-frames',
    topicId: 'af-relative-acceleration',
    difficulty: 'Medium',
    type: 'numerical',
    prompt:
      'A puck slides frictionlessly ($\\mathbf{a}_I = \\mathbf{0}$) through $\\mathbf{r} = 2.0\\hat{\\mathbf{i}}\'\\text{ m}$ on a turntable spinning steadily at $\\boldsymbol{\\omega} = 3.0\\hat{\\mathbf{k}}\\text{ rad/s}$ with instantaneous relative velocity $\\mathbf{v}_R = 4.0\\hat{\\mathbf{j}}\'\\text{ m/s}$. Compute the radial ($\\hat{\\mathbf{i}}\'$) component of its rotating-frame acceleration $a_{Rx}$ (in m/s²).',
    numericAnswer: 42.0,
    numericTolerance: 0.3,
    unit: 'm/s²',
    explanation:
      'Both centrifugal ($\\omega^2 r = 9 \\times 2 = +18\\text{ m/s}^2$) and Coriolis ($-2(\\boldsymbol{\\omega}\\times\\mathbf{v}_R) = -2(3\\hat{\\mathbf{k}}\\times 4\\hat{\\mathbf{j}}\') = +24\\hat{\\mathbf{i}}\'\\text{ m/s}^2$) point along $+\\hat{\\mathbf{i}}\'$, summing to $42.0\\text{ m/s}^2$.',
  },
  {
    id: 'af-q7',
    chapterId: 'accelerating-frames',
    topicId: 'af-centrifugal-force',
    difficulty: 'Easy',
    type: 'numerical',
    prompt:
      'What centrifugal potential energy $U_{\\text{cf}} = -\\frac{1}{2}m\\omega^2 r_\\perp^2$ (magnitude in J, enter positive magnitude $|U_{\\text{cf}}|$) does a $4.0\\text{ kg}$ block possess at $r_\\perp = 2.0\\text{ m}$ in a frame rotating at $\\omega = 5.0\\text{ rad/s}$?',
    numericAnswer: 200,
    numericTolerance: 1.5,
    unit: 'J',
    explanation:
      '$|U_{\\text{cf}}| = \\frac{1}{2}(4.0)(5.0)^2(2.0)^2 = 2.0 \\times 25 \\times 4 = 200\\text{ J}$.',
  },
  {
    id: 'af-q8',
    chapterId: 'accelerating-frames',
    topicId: 'af-coriolis-force',
    difficulty: 'Medium',
    type: 'diagram',
    prompt:
      'In the overhead turntable diagram ($\\omega = 2.0\\text{ rad/s}$ CCW), a $2.0\\text{ kg}$ slider moves radially outward at $v_R = 3.0\\text{ m/s}$. Calculate the magnitude of the Coriolis force $|\\mathbf{F}_{\\text{cor}}|$ acting on the slider (in N).',
    diagram: {
      kind: 'af-rotating-coriolis-vector',
      title: 'Top-down CCW turntable showing radial slider velocity and perpendicular Coriolis force',
    },
    numericAnswer: 24.0,
    numericTolerance: 0.2,
    unit: 'N',
    explanation:
      'Since $\\boldsymbol{\\omega} \\perp \\mathbf{v}_R$, $|\\mathbf{F}_{\\text{cor}}| = 2m\\omega v_R = 2(2.0)(2.0)(3.0) = 24.0\\text{ N}$.',
  },
  {
    id: 'af-q9',
    chapterId: 'accelerating-frames',
    topicId: 'af-euler-force',
    difficulty: 'Medium',
    type: 'numerical',
    prompt:
      'Starting from rest ($\\omega = 0$), a turntable acquires constant angular acceleration $\\alpha = 1.5\\text{ rad/s}^2$. Calculate the magnitude of the Euler force acting on a $0.80\\text{ kg}$ mass sitting at radius $r = 2.0\\text{ m}$ at $t = 0$ (in N).',
    numericAnswer: 2.4,
    numericTolerance: 0.05,
    unit: 'N',
    explanation:
      'The Euler force magnitude is $F_{\\text{Euler}} = m\\alpha r = (0.80)(1.5)(2.0) = 2.40\\text{ N}$.',
  },
  {
    id: 'af-q10',
    chapterId: 'accelerating-frames',
    topicId: 'af-fictitious-forces',
    difficulty: 'Easy',
    type: 'conceptual',
    prompt:
      'Which distinguishing property separates all four fictitious forces (translational, centrifugal, Coriolis, Euler) from genuine physical interactions like tension or Coulomb forces?',
    options: [
      'They are proportional to particle mass $m$ and have no Newton third-law reaction partner acting on another body',
      'They only act on positively charged objects',
      'They are always conservative forces independent of velocity',
      'They remain non-zero even after transforming back to an inertial frame',
    ],
    correctOptionIndex: 0,
    explanation:
      'Fictitious forces arise solely from coordinate acceleration, scale linearly with $m$, vanish in inertial frames, and lack third-law source objects.',
  },
  {
    id: 'af-q11',
    chapterId: 'accelerating-frames',
    topicId: 'af-rotating-platforms',
    difficulty: 'Medium',
    type: 'numerical',
    prompt:
      'A coin rests $r = 0.20\\text{ m}$ from the center of a horizontal turntable with static friction coefficient $\\mu_s = 0.50$ ($g = 9.81\\text{ m/s}^2$). Calculate the maximum steady angular speed $\\omega_{\\text{crit}}$ before the coin begins to slip (in rad/s).',
    numericAnswer: 4.95,
    numericTolerance: 0.08,
    unit: 'rad/s',
    explanation:
      '$\\omega_{\\text{crit}} = \\sqrt{\\mu_s g / r} = \\sqrt{(0.50 \\times 9.81) / 0.20} = \\sqrt{24.525} \\approx 4.95\\text{ rad/s}$.',
  },
  {
    id: 'af-q12',
    chapterId: 'accelerating-frames',
    topicId: 'af-earth-applications',
    difficulty: 'Medium',
    type: 'conceptual',
    prompt:
      'In the Northern Hemisphere ($\\lambda = 45^\\circ\\text{ N}$), how does Earth’s spin-axis centrifugal force tilt a calm plumb line relative to the true geometric radial line toward Earth’s center?',
    options: [
      'Slightly southward (toward the Equator) by roughly $0.10^\\circ$',
      'Slightly northward (toward the North Pole) by roughly $0.10^\\circ$',
      'Slightly eastward along the direction of rotation',
      'Not at all; plumb lines always pass strictly through Earth’s center',
    ],
    correctOptionIndex: 0,
    explanation:
      'Centrifugal force points perpendicularly away from the spin axis, introducing a small southward (equatorward) horizontal component in the Northern Hemisphere.',
  },
  {
    id: 'af-q13',
    chapterId: 'accelerating-frames',
    topicId: 'af-falling-deflection',
    difficulty: 'Hard',
    type: 'diagram',
    prompt:
      'Using the tower-drop diagram at latitude $\\lambda = 45^\\circ\\text{ N}$ ($\\omega_E = 7.292\\times 10^{-5}\\text{ rad/s}$, $g = 9.81\\text{ m/s}^2$), calculate the eastward Coriolis deflection $\\Delta x_{\\text{east}}$ of a lead sphere dropped from rest from height $h = 200\\text{ m}$ (in cm).',
    diagram: {
      kind: 'af-foucault-falling-body',
      title: 'Vertical drop of height h at 45 degrees North latitude deflecting eastward',
    },
    numericAnswer: 4.39,
    numericTolerance: 0.12,
    unit: 'cm',
    explanation:
      '$\\Delta x_{\\text{east}} = \\frac{1}{3}\\omega_E\\cos 45^\\circ\\sqrt{8h^3/g} = \\frac{1}{3}(7.292\\times 10^{-5})(0.7071)\\sqrt{8(200)^3/9.81} \\approx 0.0439\\text{ m} = 4.39\\text{ cm}$.',
  },
  {
    id: 'af-q14',
    chapterId: 'accelerating-frames',
    topicId: 'af-foucault-pendulum',
    difficulty: 'Medium',
    type: 'numerical',
    prompt:
      'Using Earth’s sidereal day $T_{\\text{sidereal}} = 23.93\\text{ h}$, calculate the full $360^\\circ$ precession period $T_{\\text{prec}}$ of a Foucault pendulum oscillating at latitude $\\lambda = 30^\\circ\\text{ N}$ (in hours).',
    numericAnswer: 47.86,
    numericTolerance: 0.3,
    unit: 'h',
    explanation:
      'The Foucault precession period is $T_{\\text{prec}} = T_{\\text{sidereal}} / |\\sin 30^\\circ| = 23.93 / 0.50 = 47.86\\text{ h}$.',
  },
  {
    id: 'af-q15',
    chapterId: 'accelerating-frames',
    topicId: 'af-atmospheric-oceanic',
    difficulty: 'Medium',
    type: 'numerical',
    prompt:
      'At latitude $\\lambda = 45^\\circ\\text{ N}$ ($f = 2\\omega_E\\sin 45^\\circ = 1.031\\times 10^{-4}\\text{ s}^{-1}$), a pressure gradient of $2.4\\times 10^{-3}\\text{ Pa/m}$ drives air of density $\\rho = 1.20\\text{ kg/m}^3$. Compute the steady geostrophic wind speed $v_{\\text{geo}}$ (in m/s).',
    numericAnswer: 19.4,
    numericTolerance: 0.4,
    unit: 'm/s',
    explanation:
      '$v_{\\text{geo}} = (\\partial P/\\partial n)/(\\rho |f|) = (2.4\\times 10^{-3}) / (1.20 \\times 1.031\\times 10^{-4}) \\approx 19.4\\text{ m/s}$.',
  },
];
