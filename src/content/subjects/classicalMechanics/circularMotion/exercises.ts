import type { PracticeQuestion } from '../../../../types/physics';

export const CIRCULAR_MOTION_EXERCISES: PracticeQuestion[] = [
  {
    id: 'cm-q1',
    chapterId: 'circular-motion',
    topicId: 'central-motion-intro',
    difficulty: 'Easy',
    type: 'conceptual',
    prompt:
      'In central motion under an attractive $1/r^2$ force ($F_r = m a_r < 0$), which eccentricity $e$ corresponds to an open hyperbolic trajectory such as Rutherford scattering?',
    options: ['$e = 0$', '$e = 0.45$', '$e = 1.0$', '$e > 1$'],
    correctOptionIndex: 3,
    explanation:
      'Conic orbits are circular for $e = 0$, elliptical for $0 < e < 1$, parabolic for $e = 1$, and open hyperbolic scattering trajectories for $e > 1$.',
  },
  {
    id: 'cm-q2',
    chapterId: 'circular-motion',
    topicId: 'polar-velocity-angular',
    difficulty: 'Easy',
    type: 'multiple-choice',
    prompt:
      'A particle moves counterclockwise on a circle with angular speed $\\dot{\\theta} = 3.0\\text{ rad/s}$. Which expression equals $d\\hat{r}/dt$?',
    options: [
      '$3.0\\hat{r}\\text{ s}^{-1}$',
      '$3.0\\hat{\\theta}\\text{ s}^{-1}$',
      '$-3.0\\hat{r}\\text{ s}^{-1}$',
      '$-3.0\\hat{\\theta}\\text{ s}^{-1}$',
    ],
    correctOptionIndex: 1,
    explanation:
      'Differentiating $\\hat{r} = \\cos\\theta\\,\\hat{i} + \\sin\\theta\\,\\hat{j}$ with respect to time gives $d\\hat{r}/dt = \\dot{\\theta}\\hat{\\theta} = 3.0\\hat{\\theta}\\text{ s}^{-1}$.',
  },
  {
    id: 'cm-q3',
    chapterId: 'circular-motion',
    topicId: 'polar-velocity-angular',
    difficulty: 'Medium',
    type: 'diagram',
    prompt:
      'In the polar basis diagram at $\\theta = 60^\\circ$ for $R = 2.0\\text{ m}$ and $\\omega = 3.0\\text{ rad/s}$, what is the $x$-component $v_x$ of the velocity vector $\\vec{v} = R\\omega\\hat{\\theta}$?',
    diagram: {
      kind: 'circ-polar-basis',
      title: 'Polar unit vectors at theta = 60 deg',
    },
    options: [
      '$-5.20\\text{ m/s}$',
      '$+5.20\\text{ m/s}$',
      '$+3.00\\text{ m/s}$',
      '$-3.00\\text{ m/s}$',
    ],
    correctOptionIndex: 0,
    explanation:
      'Because $\\hat{\\theta} = -\\sin\\theta\\,\\hat{i} + \\cos\\theta\\,\\hat{j}$, we get $v_x = -R\\omega\\sin 60^\\circ = -6.0(0.866) = -5.20\\text{ m/s}$.',
  },
  {
    id: 'cm-q4',
    chapterId: 'circular-motion',
    topicId: 'geometric-velocity-derivation',
    difficulty: 'Easy',
    type: 'true-false',
    prompt:
      'True or False: Using the small-angle approximation $\\sin(\\Delta\\theta/2) \\approx \\Delta\\theta/2$, the chord displacement $|\\Delta\\vec{r}| = 2R\\sin(\\Delta\\theta/2)$ approaches $R\\Delta\\theta$, giving $\\lim_{\\Delta t \\to 0} |\\Delta\\vec{r}|/\\Delta t = R\\omega$.',
    options: ['True', 'False'],
    correctOptionIndex: 0,
    explanation:
      'True. For $\\Delta\\theta \\ll 1\\text{ rad}$, $\\sin(\\Delta\\theta/2) \\approx \\Delta\\theta/2$, so $|\\Delta\\vec{r}|/\\Delta t \\to R\\,\\Delta\\theta/\\Delta t = R\\omega$ tangent to the circle.',
  },
  {
    id: 'cm-q5',
    chapterId: 'circular-motion',
    topicId: 'tangential-radial-acceleration',
    difficulty: 'Medium',
    type: 'numerical',
    prompt:
      'A point at radius $R = 0.50\\text{ m}$ has angular speed $\\omega = 4.0\\text{ rad/s}$ and angular acceleration $\\alpha = 12\\text{ rad/s}^2$. Calculate the magnitude of its net acceleration $|\\vec{a}| = \\sqrt{a_r^2 + a_\\theta^2}$.',
    numericAnswer: 10,
    numericTolerance: 0.1,
    unit: 'm/s²',
    explanation:
      '$a_r = -R\\omega^2 = -0.50(16) = -8.0\\text{ m/s}^2$ and $a_\\theta = R\\alpha = 0.50(12) = 6.0\\text{ m/s}^2$, so $|\\vec{a}| = \\sqrt{(-8.0)^2 + 6.0^2} = 10.0\\text{ m/s}^2$.',
  },
  {
    id: 'cm-q6',
    chapterId: 'circular-motion',
    topicId: 'period-frequency-ucm',
    difficulty: 'Easy',
    type: 'numerical',
    prompt:
      'A rotor of radius $R = 0.25\\text{ m}$ completes $4.0$ revolutions per second ($f = 4.0\\text{ Hz}$). What is its linear speed $v = 2\\pi f R$? (Round to two decimal places.)',
    numericAnswer: 6.28,
    numericTolerance: 0.05,
    unit: 'm/s',
    explanation:
      '$v = 2\\pi f R = 2\\pi(4.0)(0.25) = 2\\pi \\approx 6.28\\text{ m/s}$.',
  },
  {
    id: 'cm-q7',
    chapterId: 'circular-motion',
    topicId: 'geometric-radial-acceleration',
    difficulty: 'Medium',
    type: 'diagram',
    prompt:
      'In the tail-to-tail velocity triangle shown for uniform circular motion ($v = 10\\text{ m/s}$, $\\Delta\\theta = 0.20\\text{ rad}$ over $\\Delta t = 0.10\\text{ s}$), what is the approximate radial acceleration magnitude $v\\Delta\\theta/\\Delta t$?',
    diagram: {
      kind: 'circ-vel-triangle',
      title: 'Similar isosceles velocity triangle for radial acceleration',
    },
    options: ['$2.0\\text{ m/s}^2$', '$10\\text{ m/s}^2$', '$20\\text{ m/s}^2$', '$100\\text{ m/s}^2$'],
    correctOptionIndex: 2,
    explanation:
      'From $|\\Delta\\vec{v}| \\approx v\\Delta\\theta = 10(0.20) = 2.0\\text{ m/s}$, dividing by $\\Delta t = 0.10\\text{ s}$ gives $|a_r| \\approx 2.0/0.10 = 20\\text{ m/s}^2$ directed radially inward.',
  },
  {
    id: 'cm-q8',
    chapterId: 'circular-motion',
    topicId: 'angular-velocity-vector-rhr',
    difficulty: 'Medium',
    type: 'multiple-choice',
    prompt:
      'A wheel rotates in the $xy$-plane with $\\vec{\\omega} = 5.0\\hat{k}\\text{ rad/s}$. If a rim marker is instantaneously at $\\vec{r} = -0.40\\hat{j}\\text{ m}$, what is $\\vec{v} = \\vec{\\omega} \\times \\vec{r}$?',
    options: [
      '$+2.0\\hat{i}\\text{ m/s}$',
      '$-2.0\\hat{i}\\text{ m/s}$',
      '$+2.0\\hat{j}\\text{ m/s}$',
      '$-2.0\\hat{k}\\text{ m/s}$',
    ],
    correctOptionIndex: 0,
    explanation:
      'Since $\\hat{k} \\times (-\\hat{j}) = +\\hat{i}$, $\\vec{v} = (5.0\\hat{k}) \\times (-0.40\\hat{j}) = +2.0\\hat{i}\\text{ m/s}$.',
  },
  {
    id: 'cm-q9',
    chapterId: 'circular-motion',
    topicId: 'angular-acceleration-vector',
    difficulty: 'Medium',
    type: 'conceptual',
    prompt:
      'In 3D vector form $\\vec{a} = \\vec{\\alpha} \\times \\vec{r} + \\vec{\\omega} \\times (\\vec{\\omega} \\times \\vec{r})$, what does the second term $\\vec{\\omega} \\times (\\vec{\\omega} \\times \\vec{r})$ represent for planar rotation about the origin?',
    options: [
      'The tangential speed-changing acceleration',
      'The Coriolis acceleration on a spiral',
      'The inward radial (centripetal) acceleration $-R\\omega^2\\hat{r}$',
      'A force perpendicular to the $xy$-plane',
    ],
    correctOptionIndex: 2,
    explanation:
      '$\\vec{\\omega} \\times \\vec{r} = \\vec{v}$ is along $\\hat{\\theta}$, and crossing again with $\\vec{\\omega} = \\omega\\hat{k}$ yields $\\omega v(\\hat{k} \\times \\hat{\\theta}) = -R\\omega^2\\hat{r}$.',
  },
  {
    id: 'cm-q10',
    chapterId: 'circular-motion',
    topicId: 'example-4-3-integration-circular',
    difficulty: 'Hard',
    type: 'numerical',
    prompt:
      'A disk starts from rest ($\\omega_0 = 0$) at $t = 0$ with time-varying angular acceleration $\\alpha(t) = 6.0 t\\text{ rad/s}^2$. How many radians $\\theta(2.0)$ has it turned by $t = 2.0\\text{ s}$?',
    numericAnswer: 8,
    numericTolerance: 0.05,
    unit: 'rad',
    explanation:
      'Integrating once gives $\\omega(t) = \\int_0^t 6.0t\'\\,dt\' = 3.0 t^2$. Integrating again gives $\\theta(t) = \\int_0^t 3.0 t\'^2\\,dt\' = t^3$, so $\\theta(2.0) = 2.0^3 = 8.0\\text{ rad}$.',
  },
  {
    id: 'cm-q11',
    chapterId: 'circular-motion',
    topicId: 'noncircular-central-coriolis',
    difficulty: 'Hard',
    type: 'multiple-choice',
    prompt:
      'In general planar polar acceleration $\\vec{a} = (\\ddot{r} - r\\dot{\\theta}^2)\\hat{r} + (r\\ddot{\\theta} + 2\\dot{r}\\dot{\\theta})\\hat{\\theta}$, which expression is the Coriolis term?',
    options: [
      '$-r\\dot{\\theta}^2\\hat{r}$',
      '$r\\ddot{\\theta}\\hat{\\theta}$',
      '$2\\dot{r}\\dot{\\theta}\\hat{\\theta}$',
      '$\\ddot{r}\\hat{r}$',
    ],
    correctOptionIndex: 2,
    explanation:
      'The transverse coupling term $2\\dot{r}\\dot{\\theta}\\hat{\\theta}$ arises whenever radial motion ($\\dot{r} \\neq 0$) occurs simultaneously with rotation ($\\dot{\\theta} \\neq 0$).',
  },
  {
    id: 'cm-q12',
    chapterId: 'circular-motion',
    topicId: 'example-4-4-spiral-motion',
    difficulty: 'Hard',
    type: 'diagram',
    prompt:
      'A bead moves on the outward spiral shown with constant radial speed $\\dot{r} = 2.0\\text{ m/s}$ and constant angular speed $\\dot{\\theta} = 3.0\\text{ rad/s}$. What is its transverse Coriolis acceleration $a_\\theta = 2\\dot{r}\\dot{\\theta}$?',
    diagram: {
      kind: 'circ-spiral-coriolis',
      title: 'Outward spiral velocity and Coriolis acceleration',
    },
    options: ['$6.0\\text{ m/s}^2$', '$12.0\\text{ m/s}^2$', '$-12.0\\text{ m/s}^2$', '$0\\text{ m/s}^2$'],
    correctOptionIndex: 1,
    explanation:
      'With $\\ddot{\\theta} = 0$, the entire transverse acceleration is the Coriolis term $a_\\theta = 2\\dot{r}\\dot{\\theta} = 2(2.0)(3.0) = +12.0\\text{ m/s}^2$.',
  },
];
