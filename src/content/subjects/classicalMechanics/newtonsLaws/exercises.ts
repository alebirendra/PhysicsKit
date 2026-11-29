import type { PracticeQuestion } from '../../../../types/physics';

export const NEWTONS_LAWS_EXERCISES: PracticeQuestion[] = [
  {
    id: 'nl-q1',
    chapterId: 'dynamics',
    topicId: 'force-standard-body',
    difficulty: 'Easy',
    type: 'numerical',
    prompt:
      'A stretched spring pulls a $1.00\\text{ kg}$ standard body across a frictionless track with acceleration $a_s = 5.4\\text{ m/s}^2$. What force magnitude is exerted?',
    numericAnswer: 5.4,
    numericTolerance: 0.05,
    unit: 'N',
    explanation:
      'By the operational definition $F = m_s a_s = (1.00\\text{ kg})(5.4\\text{ m/s}^2) = 5.4\\text{ N}$.',
  },
  {
    id: 'nl-q2',
    chapterId: 'dynamics',
    topicId: 'mass-calibration',
    difficulty: 'Easy',
    type: 'numerical',
    prompt:
      'An identical spring extension accelerates a $1.00\\text{ kg}$ standard body at $a_s = 8.0\\text{ m/s}^2$ and an unknown block at $a_{\\text{in}} = 2.0\\text{ m/s}^2$. Calculate the inertial mass $m_{\\text{in}}$ of the unknown block.',
    numericAnswer: 4.0,
    numericTolerance: 0.05,
    unit: 'kg',
    explanation:
      'Using $m_{\\text{in}} = m_s (a_s / a_{\\text{in}}) = 1.00 \\times (8.0 / 2.0) = 4.0\\text{ kg}$.',
  },
  {
    id: 'nl-q3',
    chapterId: 'dynamics',
    topicId: 'vector-superposition-forces',
    difficulty: 'Medium',
    type: 'multiple-choice',
    prompt:
      'Two horizontal forces pull on a $2.0\\text{ kg}$ block on frictionless ice: $\\vec{F}_1 = (6.0\\hat{i} + 2.0\\hat{j})\\text{ N}$ and $\\vec{F}_2 = (-2.0\\hat{i} + 1.0\\hat{j})\\text{ N}$. What is the magnitude of the block’s acceleration?',
    options: ['$1.5\\text{ m/s}^2$', '$2.5\\text{ m/s}^2$', '$5.0\\text{ m/s}^2$', '$7.0\\text{ m/s}^2$'],
    correctOptionIndex: 1,
    explanation:
      '$\\vec{F}_{\\text{net}} = (4.0\\hat{i} + 3.0\\hat{j})\\text{ N}$ has magnitude $\\sqrt{4^2 + 3^2} = 5.0\\text{ N}$, so $a = 5.0 / 2.0 = 2.5\\text{ m/s}^2$.',
  },
  {
    id: 'nl-q4',
    chapterId: 'dynamics',
    topicId: 'example-post-equilibrium',
    difficulty: 'Medium',
    type: 'diagram',
    prompt:
      'In the Example 5.1 post equilibrium diagram, two cables pull with $\\vec{F}_1 = 60\\hat{i}\\text{ N}$ and $\\vec{F}_2 = 80\\hat{j}\\text{ N}$. What magnitude must the third balancing ground force $\\vec{F}_g$ supply so $\\sum \\vec{F} = \\vec{0}$?',
    diagram: {
      kind: 'newton-post-equilibrium',
      title: 'Example 5.1 post in horizontal equilibrium',
    },
    options: ['$20\\text{ N}$', '$100\\text{ N}$', '$140\\text{ N}$', '$70\\text{ N}$'],
    correctOptionIndex: 1,
    explanation:
      'Equilibrium requires $\\vec{F}_g = -(\\vec{F}_1 + \\vec{F}_2) = -60\\hat{i} - 80\\hat{j}\\text{ N}$, whose magnitude is $\\sqrt{60^2 + 80^2} = 100\\text{ N}$.',
  },
  {
    id: 'nl-q5',
    chapterId: 'dynamics',
    topicId: 'newtons-first-law-inertial-frames',
    difficulty: 'Easy',
    type: 'conceptual',
    prompt:
      'A puck sits motionless on a frictionless table inside a train. As the train accelerates forward at $+2.0\\text{ m/s}^2$, the puck appears to accelerate backward at $-2.0\\text{ m/s}^2$ inside the cabin. Why?',
    options: [
      'Gravity suddenly tilts backward inside trains',
      'Air drag pushes the puck forward',
      'The accelerating train is a non-inertial frame, while the puck obeys inertia in the ground frame',
      'Newton’s Third Law reverses inside moving trains',
    ],
    correctOptionIndex: 2,
    explanation:
      'Because no real horizontal force acts on the puck, its velocity stays constant in the ground inertial frame; the accelerating train overtakes it, creating an apparent pseudo-acceleration $-\\vec{A}_{\\text{frame}}$.',
  },
  {
    id: 'nl-q6',
    chapterId: 'dynamics',
    topicId: 'newtons-first-law-inertial-frames',
    difficulty: 'Easy',
    type: 'true-false',
    prompt:
      'True or False: Any reference frame moving at a constant velocity vector $\\vec{V}_0$ relative to an inertial frame is also a valid inertial frame in which $\\vec{F}_{\\text{net}} = m\\vec{a}$ holds without fictitious forces.',
    options: ['True', 'False'],
    correctOptionIndex: 0,
    explanation:
      'True. Since $\\vec{V}_0$ is constant, $\\vec{A}_{\\text{frame}} = d\\vec{V}_0/dt = \\vec{0}$, so $\\vec{a}\' = \\vec{a}$ identically (Galilean invariance).',
  },
  {
    id: 'nl-q7',
    chapterId: 'dynamics',
    topicId: 'momentum-impulse-second-law',
    difficulty: 'Medium',
    type: 'numerical',
    prompt:
      'A force $F(t)$ acts for $\\Delta t = 0.40\\text{ s}$ with an average value of $F_{\\text{avg}} = 25\\text{ N}$ on a $2.0\\text{ kg}$ cart initially at rest. What speed does the cart reach?',
    numericAnswer: 5.0,
    numericTolerance: 0.05,
    unit: 'm/s',
    explanation:
      'Impulse is $I = F_{\\text{avg}} \\Delta t = (25)(0.40) = 10.0\\text{ N}\\cdot\\text{s} = \\Delta p$, so $v_f = 10.0 / 2.0 = 5.0\\text{ m/s}$.',
  },
  {
    id: 'nl-q8',
    chapterId: 'dynamics',
    topicId: 'momentum-impulse-second-law',
    difficulty: 'Hard',
    type: 'numerical',
    prompt:
      'A particle’s momentum varies with time as $p(t) = 3.0 t^2 + 4.0 t$ (in $\\text{kg}\\cdot\\text{m/s}$). Using $F = dp/dt$, calculate the instantaneous net force at $t = 2.0\\text{ s}$.',
    numericAnswer: 16,
    numericTolerance: 0.05,
    unit: 'N',
    explanation:
      'Differentiating gives $F(t) = dp/dt = 6.0 t + 4.0$. At $t = 2.0\\text{ s}$, $F(2.0) = 6.0(2.0) + 4.0 = 16\\text{ N}$.',
  },
  {
    id: 'nl-q9',
    chapterId: 'dynamics',
    topicId: 'equations-of-motion-constraints',
    difficulty: 'Medium',
    type: 'diagram',
    prompt:
      'A $10\\text{ kg}$ block rests on the frictionless $37^\\circ$ incline shown ($\\cos 37^\\circ \\approx 0.80$, $g = 10\\text{ m/s}^2$). What is the normal constraint force $N$ exerted by the ramp?',
    diagram: {
      kind: 'newton-incline-constraint',
      title: 'Block on frictionless 37 degree incline',
    },
    options: ['$60\\text{ N}$', '$80\\text{ N}$', '$100\\text{ N}$', '$125\\text{ N}$'],
    correctOptionIndex: 1,
    explanation:
      'Perpendicular equilibrium gives $N = mg\\cos 37^\\circ = (10)(10)(0.80) = 80\\text{ N}$.',
  },
  {
    id: 'nl-q10',
    chapterId: 'dynamics',
    topicId: 'equations-of-motion-constraints',
    difficulty: 'Hard',
    type: 'multiple-choice',
    prompt:
      'In a gas box of length $L$, $N_{\\text{mol}}$ molecules of mass $m$ bounce elastically perpendicular to a wall of area $A$ with speed $v_x$. How does each collision contribute to wall pressure?',
    options: [
      'Each bounce imparts $\\Delta p_x = m v_x$ at rate $v_x / L$',
      'Each bounce imparts $\\Delta p_x = 2 m v_x$ at rate $v_x / (2L)$, giving $F_{\\text{avg}} = N_{\\text{mol}} m v_x^2 / L$',
      'Wall pressure does not depend on molecular speed $v_x$',
      'Elastic collisions transfer zero impulse to the wall',
    ],
    correctOptionIndex: 1,
    explanation:
      'Reversing velocity from $+v_x$ to $-v_x$ changes momentum by $2 m v_x$, occurring every round-trip time $2L/v_x$, so $\\bar{F} = N_{\\text{mol}}(2mv_x)(v_x/2L) = N_{\\text{mol}}mv_x^2/L$.',
  },
  {
    id: 'nl-q11',
    chapterId: 'dynamics',
    topicId: 'newtons-third-law-pairs',
    difficulty: 'Medium',
    type: 'diagram',
    prompt:
      'In the Third Law push diagram, a $40\\text{ kg}$ child pushes a $80\\text{ kg}$ crate on frictionless ice. While pushing, if the child experiences force $120\\text{ N}$ leftward, what are the force on the crate and its acceleration?',
    diagram: {
      kind: 'newton-third-law-push',
      title: 'Skater and crate Third Law interaction pair',
    },
    options: [
      '$60\\text{ N}$ rightward; $a = 0.75\\text{ m/s}^2$',
      '$120\\text{ N}$ rightward; $a = 1.50\\text{ m/s}^2$',
      '$240\\text{ N}$ rightward; $a = 3.00\\text{ m/s}^2$',
      '$120\\text{ N}$ leftward; $a = 1.50\\text{ m/s}^2$',
    ],
    correctOptionIndex: 1,
    explanation:
      'By $\\vec{F}_{\\text{crate,child}} = -\\vec{F}_{\\text{child,crate}}$, the crate receives $120\\text{ N}$ rightward, giving $a_{\\text{crate}} = 120 / 80 = 1.50\\text{ m/s}^2$.',
  },
  {
    id: 'nl-q12',
    chapterId: 'dynamics',
    topicId: 'newtons-third-law-pairs',
    difficulty: 'Hard',
    type: 'conceptual',
    prompt:
      'A book sits at rest on a table: Earth pulls down with weight $m\\vec{g}$ and the table pushes up with normal force $\\vec{N}$. Why are $\\vec{N}$ and $m\\vec{g}$ NOT a Newton’s Third Law action–reaction pair?',
    options: [
      'Because $\\vec{N}$ and $m\\vec{g}$ are not always equal in magnitude',
      'Because Third Law forces must be gravitational in origin',
      'Because both $\\vec{N}$ and $m\\vec{g}$ act on the SAME object (the book), whereas Third Law pairs act on two different interacting bodies',
      'Because the book is not moving',
    ],
    correctOptionIndex: 2,
    explanation:
      'The Third Law partner to Earth’s gravity on the book is the book’s gravitational pull UPWARD on Earth; the partner to the table’s upward normal on the book is the book pushing DOWNWARD on the table.',
  },
];
