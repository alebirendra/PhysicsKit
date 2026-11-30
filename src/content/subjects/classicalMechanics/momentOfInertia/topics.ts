import type { TopicItem } from '../../../../types/physics';

export const MOMENT_INERTIA_TOPICS: TopicItem[] = [
  {
    id: 'definition-of-moment-of-inertia',
    chapterId: 'moment-of-inertia',
    order: 1,
    sectionNumber: '11.1',
    title: 'Definition of moment of inertia',
    shortDescription:
      'Quantify a body’s resistance to angular acceleration about an axis via $I = \\sum_i m_i r_i^2$, where distance $r_i$ enters squared.',
    conceptIntro:
      'In linear motion, mass $m$ measures inertia—resistance to a change in linear velocity. In rotation about a fixed axis, however, a given torque $\\tau$ produces very different angular accelerations depending on how far each piece of mass sits from the axis. The moment of inertia (rotational inertia) $I$ plays the exact rotational role of mass in $\\tau_{\\text{net}} = I\\alpha$ and $K_{\\text{rot}} = \\tfrac{1}{2}I\\omega^2$.',
    physicalInterpretation:
      'Because each particle’s contribution is weighted by $r_i^2$—the squared perpendicular distance from the rotation axis—mass placed twice as far out counts four times as much toward rotational inertia! Notice also that $I$ is not a single intrinsic property of an object alone: it depends strictly on which rotation axis you choose.',
    mathematicalFormulation: {
      summary:
        'For any discrete system of particles rotating about a chosen axis, sum each mass multiplied by the square of its perpendicular distance to that axis.',
      equations: [
        {
          label: 'Discrete Moment of Inertia',
          latex: 'I = \\sum_{i=1}^{N} m_i r_i^2',
          context: 'SI unit is kg·m²; r_i is perpendicular distance from mass m_i to the rotation axis.',
        },
        {
          label: 'Rotational Dynamics & Kinetic Energy',
          latex:
            '\\begin{aligned} \\tau_{\\text{net}} &= I\\alpha \\\\ K_{\\text{rot}} &= \\tfrac{1}{2}I\\omega^2 \\end{aligned}',
          context: 'Direct rotational analogs of F = ma and K = ½mv².',
        },
      ],
    },
    visualExplanation: {
      description:
        'Each point mass $m_i$ orbits at perpendicular radius $r_i$ from the dashed rotation axis, contributing $m_i r_i^2$ to total $I$.',
      diagram: {
        kind: 'moi-definition',
        caption: 'Discrete particle contributions mᵢrᵢ² summed perpendicular to the rotation axis.',
      },
    },
    workedExample: {
      title: 'Dumbbell Rotational Inertia About an Off-Center Pivot',
      problem:
        'Two small spheres $m_1 = 2.0\\text{ kg}$ and $m_2 = 4.0\\text{ kg}$ sit at $r_1 = 1.5\\text{ m}$ to the left and $r_2 = 0.50\\text{ m}$ to the right of a light rod’s vertical pivot axis. Find the moment of inertia $I$.',
      given: ['m_1 = 2.0\\text{ kg}', 'r_1 = 1.5\\text{ m}', 'm_2 = 4.0\\text{ kg}', 'r_2 = 0.50\\text{ m}'],
      steps: [
        {
          explanation: 'Compute each particle’s $m_i r_i^2$ term separately.',
          math: 'm_1 r_1^2 = 2.0(1.5)^2 = 4.5\\text{ kg}\\cdot\\text{m}^2, \\quad m_2 r_2^2 = 4.0(0.50)^2 = 1.0\\text{ kg}\\cdot\\text{m}^2',
        },
        {
          explanation: 'Sum both contributions—the lighter mass dominates because of $r_1^2$.',
          math: 'I = 4.5 + 1.0 = 5.5\\text{ kg}\\cdot\\text{m}^2',
        },
      ],
      answer: '$I = 5.5\\text{ kg}\\cdot\\text{m}^2$.',
    },
    simulationId: 'inertia-discrete-continuous',
    checkYourUnderstanding: {
      prompt:
        'If you triple the perpendicular distance $r$ of a single point mass from the rotation axis while keeping mass $m$ fixed, its moment of inertia:',
      options: ['Triples (3×)', 'Increases by 6×', 'Increases by 9×', 'Decreases to 1/9'],
      correctIndex: 2,
      explanation: 'Since $I = m r^2$, tripling $r$ multiplies $I$ by $3^2 = 9$.',
    },
    keywords: ['11.1', 'moment of inertia', 'rotational inertia', 'discrete masses', 'mr^2'],
  },
  {
    id: 'continuous-mass-distributions',
    chapterId: 'moment-of-inertia',
    order: 2,
    sectionNumber: '11.2',
    title: 'Continuous mass distributions',
    shortDescription:
      'Replace discrete summation with integration $I = \\int r^2\\,dm$ using linear ($\\lambda$), surface ($\\sigma$), or volumetric ($\\rho$) mass density.',
    conceptIntro:
      'Real bars, flywheels, pipes, and planets consist of continuously distributed matter rather than isolated beads. To compute their moment of inertia, we slice the rigid body into infinitesimal mass elements $dm$, all parts of which share the same perpendicular distance $r$ from the rotation axis, and integrate $r^2\\,dm$ over the entire body.',
    physicalInterpretation:
      'Choosing the right differential slice makes every integral clean: straight slices $dx$ for thin rods, concentric annular rings $2\\pi r\\,dr$ for flat disks, and thin cylindrical shells or disks for 3D cylinders and spheres. Whenever density varies with position, write $dm = \\lambda(x)\\,dx$, $\\sigma(r)\\,dA$, or $\\rho(\\vec{r})\\,dV$ directly inside the integral.',
    mathematicalFormulation: {
      summary:
        'Express the infinitesimal mass $dm$ in geometric coordinates suited to the symmetry of the object.',
      equations: [
        {
          label: 'General Integral Definition',
          latex: 'I = \\int r_{\\perp}^2\\,dm',
          context: 'Exact continuous limit of Σ mᵢ rᵢ² as Δm → 0.',
        },
        {
          label: '1D, 2D & 3D Density Forms',
          latex:
            '\\begin{aligned} dm &= \\lambda\\,dx \\quad (\\text{rod}) \\\\ dm &= \\sigma\\,dA \\quad (\\text{plate/disk}) \\\\ dm &= \\rho\\,dV \\quad (\\text{3D solid}) \\end{aligned}',
          context: 'Allows integration even for non-uniform materials where density varies spatially.',
        },
      ],
    },
    visualExplanation: {
      description:
        'An infinitesimal volume element $dm = \\rho\\,dV$ located at perpendicular distance $r_{\\perp}$ from the axis adds $r_{\\perp}^2\\,dm$ to the integral.',
      diagram: {
        kind: 'moi-continuous',
        caption: 'Integrating r⊥² dm across a continuous rigid body.',
      },
    },
    workedExample: {
      title: 'Non-Uniform Rod Linear Density Integral',
      problem:
        'A $2.0\\text{ m}$ beam lies along $x \\in [0, 2.0\\text{ m}]$ with density $\\lambda(x) = 3.0x\\text{ kg/m}$. Find its moment of inertia about the $x = 0$ end.',
      given: ['L = 2.0\\text{ m}', '\\lambda(x) = 3.0x\\text{ kg/m}'],
      steps: [
        {
          explanation: 'Form the mass slice $dm = \\lambda(x)\\,dx = 3.0x\\,dx$ at distance $r = x$.',
          math: 'I = \\int_0^{2.0} x^2 (3.0x)\\,dx = 3.0\\int_0^{2.0} x^3\\,dx',
        },
        {
          explanation: 'Evaluate the definite integral.',
          math: 'I = 3.0\\left[\\frac{x^4}{4}\\right]_0^{2.0} = 3.0\\left(\\frac{16}{4}\\right) = 12.0\\text{ kg}\\cdot\\text{m}^2',
        },
      ],
      answer: '$I = 12.0\\text{ kg}\\cdot\\text{m}^2$.',
    },
    simulationId: 'inertia-discrete-continuous',
    checkYourUnderstanding: {
      prompt:
        'Which geometric slice keeps every part of $dm$ at the same distance $r$ from the central axis of a flat uniform circular disk?',
      options: [
        'A vertical Cartesian strip dx',
        'A thin concentric annular ring of radius r and width dr',
        'A pie-wedge sector dθ',
        'A square grid cell dx dy',
      ],
      correctIndex: 1,
      explanation: 'Every point along a thin concentric ring of radius $r$ shares the exact same distance $r$ from the center.',
    },
    keywords: ['11.2', 'continuous mass distribution', 'integral', 'dm', 'density', 'Riemann'],
  },
  {
    id: 'radius-of-gyration',
    chapterId: 'moment-of-inertia',
    order: 3,
    sectionNumber: '11.3',
    title: 'Radius of gyration',
    shortDescription:
      'Summarize any body’s rotational inertia about an axis using the effective radius $k = \\sqrt{I/M}$ such that $I = Mk^2$.',
    conceptIntro:
      'Engineers frequently summarize a complex rotor, gear, or flywheel by a single effective distance called the radius of gyration $k$. By definition, concentrating the entire mass $M$ into a thin ring at radius $k$ around the chosen axis reproduces the exact same moment of inertia $I$.',
    physicalInterpretation:
      'Because $k = \\sqrt{I/M}$, comparing $k$ to an object’s outer radius $R$ reveals how radially spread out the mass is: a thin ring has $k = R$, a solid disk has $k = R/\\sqrt{2} \\approx 0.707R$, and a solid sphere has $k = \\sqrt{2/5}\\,R \\approx 0.632R$. Like $I$, the radius of gyration depends on the chosen axis—it is smallest through the center of mass.',
    mathematicalFormulation: {
      summary:
        'Radius of gyration links total mass $M$ and moment of inertia $I$ via a single equivalent length $k$.',
      equations: [
        {
          label: 'Radius of Gyration Definition',
          latex: 'I = M k^2 \\implies k = \\sqrt{\\frac{I}{M}}',
          context: 'Always measured in meters (m) perpendicular to the rotation axis.',
        },
        {
          label: 'Parallel-Axis Gyration Shift',
          latex: 'k^2 = k_{\\text{CM}}^2 + d^2',
          context: 'Shifting the axis by d adds d² to k².',
        },
      ],
    },
    visualExplanation: {
      description:
        'The dashed orange circle of radius $k = \\sqrt{I/M}$ represents the equivalent thin hoop carrying total mass $M$ with identical rotational inertia.',
      diagram: {
        kind: 'moi-gyration',
        caption: 'Equivalent ring of mass M at radius of gyration k = √(I/M).',
      },
    },
    workedExample: {
      title: 'Flywheel Radius of Gyration',
      problem:
        'A steel flywheel of mass $M = 12.0\\text{ kg}$ has measured rotational inertia $I = 1.08\\text{ kg}\\cdot\\text{m}^2$ about its drive shaft. Determine its radius of gyration $k$.',
      given: ['M = 12.0\\text{ kg}', 'I = 1.08\\text{ kg}\\cdot\\text{m}^2'],
      steps: [
        {
          explanation: 'Divide moment of inertia by total mass.',
          math: 'k^2 = \\frac{I}{M} = \\frac{1.08}{12.0} = 0.090\\text{ m}^2',
        },
        {
          explanation: 'Take the positive square root to obtain $k$.',
          math: 'k = \\sqrt{0.090} = 0.30\\text{ m}',
        },
      ],
      answer: '$k = 0.30\\text{ m}$.',
    },
    simulationId: 'inertia-discrete-continuous',
    checkYourUnderstanding: {
      prompt:
        'For a uniform solid disk of radius $R$ spinning about its central axis ($I = \\frac{1}{2}MR^2$), what is its radius of gyration $k$?',
      options: ['$0.50\\,R$', '$R / \\sqrt{2} \\approx 0.707\\,R$', '$R$', '$\\sqrt{2}\\,R$'],
      correctIndex: 1,
      explanation: '$k = \\sqrt{(\\frac{1}{2}MR^2)/M} = R/\\sqrt{2} \\approx 0.707\\,R$.',
    },
    keywords: ['11.3', 'radius of gyration', 'Mk^2', 'equivalent ring', 'k = sqrt(I/M)'],
  },
  {
    id: 'parallel-axis-theorem',
    chapterId: 'moment-of-inertia',
    order: 4,
    sectionNumber: '11.4',
    title: 'Parallel-axis theorem',
    shortDescription:
      'Shift any known center-of-mass inertia $I_{\\text{CM}}$ to a parallel axis displaced by distance $d$ via $I = I_{\\text{CM}} + Md^2$.',
    conceptIntro:
      'Evaluating a full 3D integral from scratch every time a hinge or pivot moves off-center would be tedious. Fortunately, Steiner’s parallel-axis theorem guarantees that if you already know $I_{\\text{CM}}$ about an axis through the body’s center of mass, the moment of inertia about any parallel axis at perpendicular separation $d$ is simply $I_{\\text{CM}} + Md^2$.',
    physicalInterpretation:
      'Because $M d^2 > 0$ whenever $d > 0$, the center-of-mass axis always yields the absolute minimum moment of inertia among every parallel family of axes. Notice the crucial requirement: $I_{\\text{CM}}$ must be taken through the true center of mass! You cannot jump directly between two arbitrary non-CM axes with $I_2 = I_1 + M d_{12}^2$; instead, always step back to the CM first.',
    mathematicalFormulation: {
      summary:
        'Shifting an axis parallel to the CM axis adds the point-mass inertia $Md^2$ of the entire body concentrated at the CM.',
      equations: [
        {
          label: 'Parallel-Axis Theorem (Steiner)',
          latex: 'I = I_{\\text{CM}} + M d^2',
          context: 'Requires the two axes to be strictly parallel and the reference axis to pass through CM.',
        },
        {
          label: 'Why the Cross Term Vanishes',
          latex:
            '\\begin{aligned} I &= \\int (r_{\\text{CM}}^2 + d^2 + 2\\vec{d}\\cdot\\vec{r}_{\\text{CM}})\\,dm \\\\ &= I_{\\text{CM}} + Md^2 \\end{aligned}',
          context: 'Since ∫ r_CM dm = 0 by definition of the center of mass, the cross term cancels.',
        },
      ],
    },
    visualExplanation: {
      description:
        'A parallel axis offset by perpendicular distance $d$ from the green CM axis increases rotational inertia by $Md^2$.',
      diagram: {
        kind: 'moi-parallel-axis',
        caption: 'Parallel-axis shift by distance d from CM axis adds Md².',
      },
    },
    workedExample: {
      title: 'Uniform Disk Pivoted at Its Rim',
      problem:
        'A uniform disk of mass $M = 4.0\\text{ kg}$ and radius $R = 0.50\\text{ m}$ ($I_{\\text{CM}} = \\frac{1}{2}MR^2$) is mounted on a perpendicular pin passing through its outer edge ($d = R$). Find $I_{\\text{edge}}$.',
      given: ['M = 4.0\\text{ kg}', 'R = 0.50\\text{ m}', 'd = R'],
      steps: [
        {
          explanation: 'Write $I_{\\text{CM}}$ and apply $I = I_{\\text{CM}} + Md^2$ with $d = R$.',
          math: 'I_{\\text{edge}} = \\tfrac{1}{2}MR^2 + MR^2 = \\tfrac{3}{2}MR^2',
        },
        {
          explanation: 'Substitute numerical values.',
          math: 'I_{\\text{edge}} = 1.5(4.0)(0.50)^2 = 1.50\\text{ kg}\\cdot\\text{m}^2',
        },
      ],
      answer: '$I_{\\text{edge}} = 1.50\\text{ kg}\\cdot\\text{m}^2$ ($3\\times$ larger than $I_{\\text{CM}}$).',
    },
    simulationId: 'inertia-theorems-shapes',
    checkYourUnderstanding: {
      prompt:
        'Among all axes parallel to a given direction passing through a rigid body, which axis has the smallest moment of inertia?',
      options: [
        'An axis tangent to the outer surface',
        'The axis passing through the body’s center of mass',
        'The axis passing through the heaviest corner',
        'All parallel axes have the same moment of inertia',
      ],
      correctIndex: 1,
      explanation: 'Since $I = I_{\\text{CM}} + Md^2$ and $Md^2 \\ge 0$, $I$ attains its unique minimum at $d = 0$ (the center of mass).',
    },
    keywords: ['11.4', 'parallel-axis theorem', 'Steiner', 'Icm + Md^2', 'offset axis'],
  },
  {
    id: 'perpendicular-axis-theorem',
    chapterId: 'moment-of-inertia',
    order: 5,
    sectionNumber: '11.5',
    title: 'Perpendicular-axis theorem',
    shortDescription:
      'For any flat planar lamina lying in the $xy$-plane, relate the out-of-plane moment $I_z$ to two perpendicular in-plane moments via $I_z = I_x + I_y$.',
    conceptIntro:
      'When an object is flat—such as a thin ring, circular disk, square sheet, or triangular plate lying entirely in the $xy$-plane ($z = 0$)—the squared distance of each mass element from the $z$-axis satisfies the Pythagorean identity $r^2 = x^2 + y^2$. Integrating directly gives the perpendicular-axis theorem: $I_z = I_x + I_y$.',
    physicalInterpretation:
      'This theorem turns hard edge-on or diameter-axis problems into two-line algebra! For example, once you know $I_z = \\frac{1}{2}MR^2$ for a circular disk, symmetry immediately forces $I_x = I_y = \\frac{1}{2}I_z = \\frac{1}{4}MR^2$. Remember its strict domain: it holds ONLY for flat 2D laminas ($z = 0$), never for thick 3D spheres or long cylinders!',
    mathematicalFormulation: {
      summary:
        'Sum the moments about two orthogonal axes lying inside the lamina plane to obtain the moment about the perpendicular normal axis.',
      equations: [
        {
          label: 'Perpendicular-Axis Theorem (Planar Lamina)',
          latex:
            '\\begin{aligned} I_z &= \\int (x^2 + y^2)\\,dm \\\\ &= \\int y^2\\,dm + \\int x^2\\,dm = I_x + I_y \\end{aligned}',
          context: 'Valid strictly when the mass lies in the plane z = 0.',
        },
        {
          label: 'Axisymmetric Lamina Corollary',
          latex: 'I_x = I_y \\implies I_{\\text{diameter}} = \\tfrac{1}{2} I_z',
          context: 'Applies to thin rings, disks, and regular squares/polygons.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Orthogonal axes $x$ and $y$ lie inside the flat plate while axis $z$ pierces perpendicularly at their intersection, giving $I_z = I_x + I_y$.',
      diagram: {
        kind: 'moi-perpendicular-axis',
        caption: 'Planar lamina theorem Iz = Ix + Iy for mutually perpendicular axes.',
      },
    },
    workedExample: {
      title: 'Rectangular Plate About Its Normal Center Axis',
      problem:
        'A thin rectangular sheet of mass $M$, width $a$, and height $b$ has $I_x = \\frac{1}{12}Mb^2$ and $I_y = \\frac{1}{12}Ma^2$. Find $I_z$ perpendicular to the plate through its center.',
      given: ['I_x = \\tfrac{1}{12}Mb^2', 'I_y = \\tfrac{1}{12}Ma^2'],
      steps: [
        {
          explanation: 'Apply $I_z = I_x + I_y$ because the sheet is a flat lamina in the $xy$-plane.',
          math: 'I_z = \\tfrac{1}{12}Mb^2 + \\tfrac{1}{12}Ma^2 = \\tfrac{1}{12}M(a^2 + b^2)',
        },
      ],
      answer: '$I_z = \\frac{1}{12}M(a^2 + b^2)$.',
    },
    simulationId: 'inertia-theorems-shapes',
    checkYourUnderstanding: {
      prompt: 'Can you apply $I_z = I_x + I_y$ directly to a solid sphere ($I = \\frac{2}{5}MR^2$)?',
      options: [
        'Yes, giving I_z = (4/5)MR²',
        'No, because a 3D sphere is not a flat planar lamina (z ≠ 0)',
        'Yes, only if the sphere is hollow',
        'Yes, whenever density is constant',
      ],
      correctIndex: 1,
      explanation: 'For a 3D sphere, $r_z^2 = x^2 + y^2$, whereas $r_x^2 = y^2 + z^2$ and $r_y^2 = x^2 + z^2$, so $I_x + I_y = I_z + 2\\int z^2\\,dm \\neq I_z$.',
    },
    keywords: ['11.5', 'perpendicular-axis theorem', 'lamina', 'Iz = Ix + Iy', 'flat plate'],
  },
  {
    id: 'moments-of-inertia-rods',
    chapterId: 'moment-of-inertia',
    order: 6,
    sectionNumber: '11.6',
    title: 'Moments of inertia of rods',
    shortDescription:
      'Derive $I_{\\text{CM}} = \\frac{1}{12}ML^2$ for a thin uniform rod about its center and $I_{\\text{end}} = \\frac{1}{3}ML^2$ about an end pivot.',
    conceptIntro:
      'A slender uniform rod of mass $M$ and length $L$ is the quintessential 1D continuous rigid body. With constant linear density $\\lambda = M/L$, every slice $dx$ carries mass $dm = (M/L)\\,dx$. Integrating $x^2\\,dm$ over $[-L/2, +L/2]$ gives $\\frac{1}{12}ML^2$ about the center, whereas integrating over $[0, L]$ gives $\\frac{1}{3}ML^2$ about either end.',
    physicalInterpretation:
      'Shifting the pivot from the center to an end moves the rotation axis by $d = L/2$. By the parallel-axis theorem, $I_{\\text{end}} = \\frac{1}{12}ML^2 + M(L/2)^2 = \\frac{1}{3}ML^2$—exactly four times harder to angularly accelerate than spinning the same rod about its midpoint! Spinning a rod along its own length gives $I \\approx 0$ in the thin-rod limit ($R \\to 0$).',
    mathematicalFormulation: {
      summary:
        'Integrate $\\lambda x^2\\,dx$ across the rod’s span, or shift from center using $d = L/2$.',
      equations: [
        {
          label: 'Center Perpendicular Axis',
          latex: 'I_{\\text{CM}} = \\int_{-L/2}^{L/2} x^2 \\frac{M}{L}\\,dx = \\frac{1}{12}ML^2',
          context: 'Minimum transverse rotational inertia of a uniform rod.',
        },
        {
          label: 'End Pivot & Shifted Fraction u ∈ [0, 1]',
          latex:
            '\\begin{aligned} I_{\\text{end}} &= \\int_0^L x^2 \\frac{M}{L}\\,dx = \\frac{1}{3}ML^2 \\\\ I(u) &= ML^2\\!\\left[\\tfrac{1}{12} + (u - \\tfrac{1}{2})^2\\right] \\end{aligned}',
          context: 'Pivot at fraction u from one end smoothly interpolates between ML²/12 and ML²/3.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Moving the perpendicular rotation axis from the rod’s midpoint to one end quadruples its moment of inertia from $\\frac{1}{12}ML^2$ to $\\frac{1}{3}ML^2$.',
      diagram: {
        kind: 'moi-rods',
        caption: 'Uniform slender rod about center (ML²/12) vs. end pivot (ML²/3).',
      },
    },
    workedExample: {
      title: 'Rod Pivoted at One-Quarter Length',
      problem:
        'A uniform rod of mass $M = 2.4\\text{ kg}$ and length $L = 2.0\\text{ m}$ is pivoted at $L/4$ from its left end. Find its moment of inertia about the pivot.',
      given: ['M = 2.4\\text{ kg}', 'L = 2.0\\text{ m}', 'd = L/4 = 0.50\\text{ m}'],
      steps: [
        {
          explanation: 'Compute center inertia $I_{\\text{CM}} = \\frac{1}{12}ML^2$.',
          math: 'I_{\\text{CM}} = \\tfrac{1}{12}(2.4)(2.0)^2 = 0.80\\text{ kg}\\cdot\\text{m}^2',
        },
        {
          explanation: 'Add the parallel-axis shift $Md^2$ with $d = 0.50\\text{ m}$.',
          math: 'I = 0.80 + 2.4(0.50)^2 = 0.80 + 0.60 = 1.40\\text{ kg}\\cdot\\text{m}^2',
        },
      ],
      answer: '$I = 1.40\\text{ kg}\\cdot\\text{m}^2$.',
    },
    simulationId: 'inertia-discrete-continuous',
    checkYourUnderstanding: {
      prompt: 'How does $I_{\\text{end}}$ compare to $I_{\\text{CM}}$ for a uniform slender rod?',
      options: ['2 times larger', '3 times larger', '4 times larger', '12 times larger'],
      correctIndex: 2,
      explanation: '$\\frac{1}{3}ML^2 / \\frac{1}{12}ML^2 = 4$.',
    },
    keywords: ['11.6', 'rod', 'ML^2/12', 'ML^2/3', 'slender rod'],
  },
  {
    id: 'moments-of-inertia-rings',
    chapterId: 'moment-of-inertia',
    order: 7,
    sectionNumber: '11.7',
    title: 'Moments of inertia of rings',
    shortDescription:
      'Analyze a thin circular hoop where every element sits at radius $R$: $I_z = MR^2$ about its central axis and $I_{\\text{dia}} = \\frac{1}{2}MR^2$ about a diameter.',
    conceptIntro:
      'A thin circular ring (or hoop) of mass $M$ and radius $R$ is the simplest continuous 2D/1D curved shape: every single mass element $dm$ lies at the exact same distance $r = R$ from the central symmetry axis. Pulling constant $R^2$ out of the integral gives $I_z = MR^2$ without needing calculus tricks.',
    physicalInterpretation:
      'Because 100% of its mass sits at maximum radius $R$, a thin hoop has the largest rotational inertia per unit mass ($c = 1.0$) of any standard round shape, making hoop wheels slower to accelerate down hills than solid disks. Flipping the spin axis onto a diameter cuts $I$ cleanly in half to $\\frac{1}{2}MR^2$ by the perpendicular-axis theorem; pivoting around a tangent in the plane gives $\\frac{3}{2}MR^2$, and a tangent perpendicular to the plane gives $2MR^2$.',
    mathematicalFormulation: {
      summary:
        'Constant radius $R$ gives $I_z = MR^2$ directly, while symmetry + perpendicular-axis gives diameter and tangent axes.',
      equations: [
        {
          label: 'Central Axis vs. Diameter',
          latex:
            '\\begin{aligned} I_z &= \\int R^2\\,dm = M R^2 \\\\ I_{\\text{dia}} &= \\tfrac{1}{2} I_z = \\tfrac{1}{2} M R^2 \\end{aligned}',
          context: 'Diameter axis halves rotational inertia relative to the central axis.',
        },
        {
          label: 'Rim Tangents (Parallel-Axis Shifts)',
          latex:
            '\\begin{aligned} I_{\\text{tan},\\parallel} &= \\tfrac{1}{2}MR^2 + MR^2 = \\tfrac{3}{2}MR^2 \\\\ I_{\\text{tan},\\perp} &= MR^2 + MR^2 = 2MR^2 \\end{aligned}',
          context: 'In-plane rim tangent vs. out-of-plane rim peg.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Spinning a hoop around its central $z$-axis yields $MR^2$, whereas spinning it like a coin around a diameter yields $\\frac{1}{2}MR^2$.',
      diagram: {
        kind: 'moi-rings',
        caption: 'Thin ring about symmetry axis (MR²) vs. in-plane diameter (½MR²).',
      },
    },
    workedExample: {
      title: 'Thin Hoop Hung on a Rim Peg',
      problem:
        'A bicycle rim of mass $M = 1.5\\text{ kg}$ and radius $R = 0.30\\text{ m}$ hangs on a horizontal wall peg at its rim, swinging in its own plane. Find $I_{\\text{peg}}$.',
      given: ['M = 1.5\\text{ kg}', 'R = 0.30\\text{ m}', 'd = R'],
      steps: [
        {
          explanation: 'Swing occurs perpendicular to the hoop plane, parallel to the central $z$-axis ($I_{\\text{CM}} = MR^2$).',
          math: 'I_{\\text{peg}} = MR^2 + MR^2 = 2MR^2',
        },
        {
          explanation: 'Evaluate numerically.',
          math: 'I_{\\text{peg}} = 2(1.5)(0.30)^2 = 0.27\\text{ kg}\\cdot\\text{m}^2',
        },
      ],
      answer: '$I_{\\text{peg}} = 0.27\\text{ kg}\\cdot\\text{m}^2$.',
    },
    simulationId: 'inertia-theorems-shapes',
    checkYourUnderstanding: {
      prompt:
        'If a thin hoop of mass $M$ and radius $R$ is pivoted to oscillate about a tangent line lying IN the plane of the hoop, what is $I$?',
      options: ['$MR^2$', '$\\frac{3}{2}MR^2$', '$2MR^2$', '$\\frac{1}{2}MR^2$'],
      correctIndex: 1,
      explanation: 'Parallel to a diameter ($I_{\\text{CM}} = \\frac{1}{2}MR^2$) shifted by $d = R$: $I = \\frac{1}{2}MR^2 + MR^2 = \\frac{3}{2}MR^2$.',
    },
    keywords: ['11.7', 'ring', 'hoop', 'MR^2', 'diameter', 'tangent'],
  },
  {
    id: 'moments-of-inertia-disks',
    chapterId: 'moment-of-inertia',
    order: 8,
    sectionNumber: '11.8',
    title: 'Moments of inertia of disks',
    shortDescription:
      'Build a solid uniform disk from concentric rings to derive $I_z = \\frac{1}{2}MR^2$ and diameter moment $I_{\\text{dia}} = \\frac{1}{4}MR^2$.',
    conceptIntro:
      'A uniform circular disk of mass $M$ and radius $R$ distributes mass evenly across its area with surface density $\\sigma = M / (\\pi R^2)$. Partitioning the disk into thin concentric rings of radius $r$, width $dr$, and area $2\\pi r\\,dr$ lets us integrate $r^2\\,dm$ cleanly from $r = 0$ to $R$.',
    physicalInterpretation:
      'Because inner rings lie closer to the center, a solid disk has only half the moment of inertia of an equal-mass hoop of the same outer radius: $I_z = \\frac{1}{2}MR^2$. Applying the perpendicular-axis theorem immediately yields $I_{\\text{dia}} = \\frac{1}{4}MR^2$ when spinning the disk edge-on like a flipped coin.',
    mathematicalFormulation: {
      summary:
        'Integrate annular rings $dm = \\sigma(2\\pi r\\,dr)$ over $[0, R]$, then halve for diameter rotation.',
      equations: [
        {
          label: 'Concentric Ring Integral',
          latex:
            '\\begin{aligned} I_z &= \\int_0^R r^2 \\left(\\frac{M}{\\pi R^2} 2\\pi r\\,dr\\right) \\\\ &= \\frac{2M}{R^2}\\int_0^R r^3\\,dr = \\frac{1}{2}MR^2 \\end{aligned}',
          context: 'Exact moment about central axis perpendicular to the disk.',
        },
        {
          label: 'Diameter & Rim Edge Axes',
          latex:
            '\\begin{aligned} I_{\\text{dia}} &= \\tfrac{1}{2}I_z = \\tfrac{1}{4}MR^2 \\\\ I_{\\text{rim},\\perp} &= \\tfrac{1}{2}MR^2 + MR^2 = \\tfrac{3}{2}MR^2 \\end{aligned}',
          context: 'Flipping about a diameter vs. pivoting perpendicularly at the rim.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Left: adding thin concentric rings $dm$ from $0$ to $R$ gives $I_z = \\frac{1}{2}MR^2$. Right: perpendicular-axis symmetry halves it to $\\frac{1}{4}MR^2$ about a diameter.',
      diagram: {
        kind: 'moi-disks',
        caption: 'Solid disk central axis (½MR²) via annular rings and diameter axis (¼MR²).',
      },
    },
    workedExample: {
      title: 'Edge-On Spinning Coin (Diameter Axis)',
      problem:
        'A uniform circular disc of mass $M = 2.0\\text{ kg}$ and radius $R = 0.40\\text{ m}$ spins rapidly about a vertical diameter. Compute its moment of inertia.',
      given: ['M = 2.0\\text{ kg}', 'R = 0.40\\text{ m}'],
      steps: [
        {
          explanation: 'Use the perpendicular-axis result for a solid disk diameter: $I_{\\text{dia}} = \\frac{1}{4}MR^2$.',
          math: 'I_{\\text{dia}} = 0.25(2.0)(0.40)^2 = 0.50(0.16) = 0.080\\text{ kg}\\cdot\\text{m}^2',
        },
      ],
      answer: '$I_{\\text{dia}} = 0.080\\text{ kg}\\cdot\\text{m}^2$.',
    },
    simulationId: 'inertia-discrete-continuous',
    checkYourUnderstanding: {
      prompt: 'A thin ring and a solid disk have identical mass $M$ and radius $R$. How does $I_{\\text{disk}}$ compare to $I_{\\text{ring}}$ about the central axis?',
      options: [
        'Disk is twice as large',
        'Disk is half as large (½MR² vs MR²)',
        'They are equal',
        'Disk is one-quarter as large',
      ],
      correctIndex: 1,
      explanation: 'Solid disk mass is distributed across $0 \\le r \\le R$, halving $I$ from $MR^2$ to $\\frac{1}{2}MR^2$.',
    },
    keywords: ['11.8', 'disk', 'annular ring', '1/2 MR^2', 'diameter', '1/4 MR^2'],
  },
  {
    id: 'moments-of-inertia-cylinders',
    chapterId: 'moment-of-inertia',
    order: 9,
    sectionNumber: '11.9',
    title: 'Moments of inertia of cylinders',
    shortDescription:
      'Extend planar disks along length $L$ to model solid cylinders ($\\frac{1}{2}MR^2$), thick-walled hollow cylinders ($\\frac{1}{2}M(R_1^2+R_2^2)$), and transverse axes.',
    conceptIntro:
      'Stacking identical circular disks along the $z$-axis builds a right circular cylinder of length $L$. Because distance $r$ to the central axis is independent of height $z$, a uniform solid cylinder has the exact same central moment of inertia formula as a flat disk: $I_z = \\frac{1}{2}MR^2$. Removing a concentric core of radius $R_1$ leaves a thick-walled annular cylinder.',
    physicalInterpretation:
      'Notice the limiting behavior of a hollow thick-walled cylinder $I = \\frac{1}{2}M(R_1^2 + R_2^2)$: as $R_1 \\to 0$, it reduces smoothly to the solid cylinder $\\frac{1}{2}MR_2^2$; as $R_1 \\to R_2$, it reduces smoothly to the thin hoop/tube $MR_2^2$. Warning: when rotating a cylinder transversely about its center perpendicular to its symmetry axis, height $L$ DOES enter via $I_{\\perp} = \\frac{1}{4}MR^2 + \\frac{1}{12}ML^2$!',
    mathematicalFormulation: {
      summary:
        'Cylinder symmetry integrates cylindrical shells $dm = \\rho (2\\pi r L\\,dr)$ between $R_1$ and $R_2$.',
      equations: [
        {
          label: 'Solid & Annular Cylinders (Longitudinal Axis)',
          latex:
            '\\begin{aligned} I_{\\text{solid}} &= \\tfrac{1}{2} M R^2 \\\\ I_{\\text{annular}} &= \\tfrac{1}{2} M (R_1^2 + R_2^2) \\end{aligned}',
          context: 'Independent of cylinder length L along the symmetry axis.',
        },
        {
          label: 'Solid Cylinder Transverse Axis (Through CM)',
          latex: 'I_{\\perp,\\text{CM}} = \\tfrac{1}{4}MR^2 + \\tfrac{1}{12}ML^2',
          context: 'Combines disk diameter term (¼MR²) and rod length term (ML²/12).',
        },
      ],
    },
    visualExplanation: {
      description:
        'A solid cylinder (left) concentrates mass closer to the core ($\\frac{1}{2}MR^2$) than a thick-walled hollow pipe (right, $\\frac{1}{2}M(R_1^2 + R_2^2)$).',
      diagram: {
        kind: 'moi-cylinders',
        caption: 'Solid cylinder vs. thick-walled hollow cylinder about central axis.',
      },
    },
    workedExample: {
      title: 'Annular Flywheel Pipe Moment of Inertia',
      problem:
        'A cylindrical pipe of mass $M = 6.0\\text{ kg}$ has inner radius $R_1 = 0.20\\text{ m}$ and outer radius $R_2 = 0.40\\text{ m}$. Find $I$ about its central longitudinal axis.',
      given: ['M = 6.0\\text{ kg}', 'R_1 = 0.20\\text{ m}', 'R_2 = 0.40\\text{ m}'],
      steps: [
        {
          explanation: 'Apply the annular cylinder formula $I = \\frac{1}{2}M(R_1^2 + R_2^2)$.',
          math: 'I = 0.5(6.0)(0.20^2 + 0.40^2) = 3.0(0.04 + 0.16) = 3.0(0.20) = 0.60\\text{ kg}\\cdot\\text{m}^2',
        },
      ],
      answer: '$I = 0.60\\text{ kg}\\cdot\\text{m}^2$.',
    },
    simulationId: 'inertia-theorems-shapes',
    checkYourUnderstanding: {
      prompt:
        'Does doubling the length $L$ of a solid cylinder while keeping its total mass $M$ and radius $R$ unchanged alter its longitudinal moment of inertia $I_z = \\frac{1}{2}MR^2$?',
      options: [
        'Yes, it doubles',
        'Yes, it quadruples',
        'No, I_z remains unchanged because distance from the axis depends only on R',
        'It halves',
      ],
      correctIndex: 2,
      explanation: 'Stretching mass parallel to the rotation axis does not change any mass element’s perpendicular distance $r$ to the axis.',
    },
    keywords: ['11.9', 'cylinder', 'annular cylinder', 'hollow cylinder', '1/2 M(R1^2+R2^2)'],
  },
  {
    id: 'moments-of-inertia-spheres',
    chapterId: 'moment-of-inertia',
    order: 10,
    sectionNumber: '11.10',
    title: 'Moments of inertia of spheres',
    shortDescription:
      'Slice a solid uniform sphere into thin circular disks along $z$ to derive $I_{\\text{CM}} = \\frac{2}{5}MR^2$, and shift to a tangent via $I_{\\text{tan}} = \\frac{7}{5}MR^2$.',
    conceptIntro:
      'A uniform solid sphere of mass $M$ and radius $R$ packs proportionally more of its mass near its central axis than a cylinder does, because slices near the poles shrink to radius $r(z) = \\sqrt{R^2 - z^2}$. Stacking infinitesimal disks $dI = \\frac{1}{2} r(z)^2\\,dm$ from $z = -R$ to $+R$ yields the classic solid-sphere result $I = \\frac{2}{5}MR^2$.',
    physicalInterpretation:
      'Because $2/5 = 0.40 < 1/2 = 0.50 < 2/3 \\approx 0.67 < 1.0$, a solid sphere has the lowest shape factor among standard symmetric rolling shapes—which is why a solid ball always wins a downhill rolling race against a disk, spherical shell, or hoop! Using the parallel-axis theorem, spinning a sphere about a tangent line at its surface gives $\\frac{2}{5}MR^2 + MR^2 = \\frac{7}{5}MR^2$.',
    mathematicalFormulation: {
      summary:
        'Integrate circular slices of radius $\\sqrt{R^2 - z^2}$ and density $\\rho = 3M/(4\\pi R^3)$.',
      equations: [
        {
          label: 'Solid Sphere Disk-Stack Integral',
          latex: 'I_{\\text{CM}} = \\int_{-R}^{R} \\tfrac{1}{2}\\rho\\pi(R^2 - z^2)^2\\,dz = \\frac{2}{5} M R^2',
          context: 'Identical about every axis passing through the sphere’s center.',
        },
        {
          label: 'Surface-Tangent Axis',
          latex: 'I_{\\text{tan}} = \\tfrac{2}{5}MR^2 + MR^2 = \\frac{7}{5} M R^2',
          context: 'Obtained directly via parallel-axis shift d = R.',
        },
      ],
    },
    visualExplanation: {
      description:
        'A horizontal circular slice at height $z$ has radius $r = \\sqrt{R^2 - z^2}$, concentrating mass closer to the spin axis and yielding $I = \\frac{2}{5}MR^2$.',
      diagram: {
        kind: 'moi-spheres',
        caption: 'Disk slicing of a solid uniform sphere yielding I = (2/5)MR².',
      },
    },
    workedExample: {
      title: 'Solid Sphere Spinning About a Tangent',
      problem:
        'A solid uniform brass sphere of mass $M = 5.0\\text{ kg}$ and radius $R = 0.20\\text{ m}$ rotates about a line tangent to its surface. Calculate $I_{\\text{tan}}$.',
      given: ['M = 5.0\\text{ kg}', 'R = 0.20\\text{ m}'],
      steps: [
        {
          explanation: 'Combine $I_{\\text{CM}} = \\frac{2}{5}MR^2$ with parallel shift $d = R$.',
          math: 'I_{\\text{tan}} = \\frac{7}{5}MR^2 = 1.4(5.0)(0.20)^2 = 7.0(0.04) = 0.28\\text{ kg}\\cdot\\text{m}^2',
        },
      ],
      answer: '$I_{\\text{tan}} = 0.28\\text{ kg}\\cdot\\text{m}^2$.',
    },
    simulationId: 'inertia-theorems-shapes',
    checkYourUnderstanding: {
      prompt: 'Which object accelerates fastest when rolling without slipping down a given rough ramp?',
      options: ['Thin hoop (MR²)', 'Hollow spherical shell (⅔MR²)', 'Solid disk (½MR²)', 'Solid sphere (⅖MR²)'],
      correctIndex: 3,
      explanation: 'Smaller $c = I/(MR^2)$ minimizes rotational kinetic energy share, giving $a = \\frac{g\\sin\\theta}{1 + c}$ its maximum value for $c = 2/5$.',
    },
    keywords: ['11.10', 'solid sphere', '2/5 MR^2', '7/5 MR^2', 'rolling race'],
  },
  {
    id: 'moments-of-inertia-spherical-shells',
    chapterId: 'moment-of-inertia',
    order: 11,
    sectionNumber: '11.11',
    title: 'Moments of inertia of spherical shells',
    shortDescription:
      'Integrate latitude rings on a hollow shell to obtain $I_{\\text{shell}} = \\frac{2}{3}MR^2$, and generalize to thick shells via $I = \\frac{2}{5}M\\frac{R_2^5 - R_1^5}{R_2^3 - R_1^3}$.',
    conceptIntro:
      'A thin spherical shell (such as a ping-pong ball or basketball) places all of its mass $M$ on the outer surface $r = R$. Using spherical coordinates, $x^2 + y^2 + z^2 = R^2$ everywhere on the shell, and symmetry requires $\\int x^2\\,dm = \\int y^2\\,dm = \\int z^2\\,dm = \\frac{1}{3}MR^2$. Adding two of them immediately gives $I_z = \\int (x^2 + y^2)\\,dm = \\frac{2}{3}MR^2$!',
    physicalInterpretation:
      'A thin spherical shell sits between a solid disk ($0.50$) and a thin hoop ($1.00$) with $c = 2/3 \\approx 0.667$. When a shell has finite thickness between inner radius $R_1$ and outer radius $R_2$, subtracting an inner missing sphere from an outer sphere gives the thick-shell formula $\\frac{2}{5}M(R_2^5 - R_1^5)/(R_2^3 - R_1^3)$, which smoothly bridges $2/5$ ($R_1 \\to 0$) and $2/3$ ($R_1 \\to R_2$).',
    mathematicalFormulation: {
      summary:
        'Exploit 3D spherical symmetry $I_x = I_y = I_z$ or integrate latitude rings $dm = \\sigma(2\\pi R^2\\sin\\theta\\,d\\theta)$.',
      equations: [
        {
          label: 'Thin Spherical Shell',
          latex: 'I_{\\text{shell}} = \\frac{2}{3} M R^2',
          context: 'All mass lies at radial distance R from the sphere center.',
        },
        {
          label: 'Thick Hollow Spherical Shell',
          latex: 'I_{\\text{thick}} = \\frac{2}{5} M \\left(\\frac{R_2^5 - R_1^5}{R_2^3 - R_1^3}\\right)',
          context: 'Exact formula for hollow planetary interiors or thick-walled spheres.',
        },
      ],
    },
    visualExplanation: {
      description:
        'Summing red equatorial ring strips at polar angle $\\theta$ over $\\theta \\in [0, \\pi]$ gives $I = \\frac{2}{3}MR^2$.',
      diagram: {
        kind: 'moi-spherical-shells',
        caption: 'Thin spherical shell integrated from polar ring strips: I = (2/3)MR².',
      },
    },
    workedExample: {
      title: 'Basketball vs. Solid Sphere Inertia Ratio',
      problem:
        'A hollow basketball of mass $M = 0.60\\text{ kg}$ and radius $R = 0.12\\text{ m}$ is modeled as a thin spherical shell. Find its moment of inertia about a diameter.',
      given: ['M = 0.60\\text{ kg}', 'R = 0.12\\text{ m}'],
      steps: [
        {
          explanation: 'Apply $I_{\\text{shell}} = \\frac{2}{3}MR^2$.',
          math: 'I_{\\text{shell}} = \\frac{2}{3}(0.60)(0.12)^2 = 0.40(0.0144) = 0.00576\\text{ kg}\\cdot\\text{m}^2',
        },
      ],
      answer: '$I = 5.76 \\times 10^{-3}\\text{ kg}\\cdot\\text{m}^2$.',
    },
    simulationId: 'inertia-theorems-shapes',
    checkYourUnderstanding: {
      prompt: 'As the inner radius $R_1$ of a thick spherical shell approaches the outer radius $R_2$ at fixed mass $M$, what does $I$ approach?',
      options: ['$0$', '$\\frac{2}{5}MR_2^2$', '$\\frac{1}{2}MR_2^2$', '$\\frac{2}{3}MR_2^2$'],
      correctIndex: 3,
      explanation: 'Factoring $R_2 - R_1$ out of $(R_2^5 - R_1^5)/(R_2^3 - R_1^3)$ gives $\\frac{5R^4}{3R^2} = \\frac{5}{3}R^2$, turning $\\frac{2}{5}M(\\frac{5}{3}R^2) = \\frac{2}{3}MR^2$.',
    },
    keywords: ['11.11', 'spherical shell', 'hollow sphere', '2/3 MR^2', 'thick shell'],
  },
  {
    id: 'composite-bodies',
    chapterId: 'moment-of-inertia',
    order: 12,
    sectionNumber: '11.12',
    title: 'Composite bodies',
    shortDescription:
      'Decompose complex assemblies and machined plates into simple primitives using $I_{\\text{total}} = \\sum_i (I_{\\text{CM},i} + m_i d_i^2)$ with negative masses for cutouts.',
    conceptIntro:
      'Real mechanical components—pendulum arms, dumbbells, flywheels with lightening holes, and structural beams—are built from combinations of rods, disks, plates, and cutouts. Because moment of inertia is additive for a shared rotation axis, you can decompose any complex body into standard geometric parts, shift each part to the target axis via the parallel-axis theorem, and sum them.',
    physicalInterpretation:
      'Treating drilled holes or cutouts as negative-mass shapes ($m_{\\text{hole}} < 0$, $I_{\\text{CM,hole}} < 0$) makes subtraction completely systematic! Always compute each component’s area or volume ratio carefully when finding $m_{\\text{hole}}$, and remember to shift BOTH the self-inertia $I_{\\text{CM},i}$ AND the $m_i d_i^2$ offset term to the same target axis.',
    mathematicalFormulation: {
      summary:
        'Superpose positive component shapes and negative hole shapes referenced to a single common axis.',
      equations: [
        {
          label: 'Composite Superposition Law',
          latex:
            '\\begin{aligned} I_{\\text{axis}} &= \\sum_i \\bigl(I_{\\text{CM},i} + m_i d_i^2\\bigr) \\\\ &\\quad - \\sum_j \\bigl(I_{\\text{CM},j}^{\\text{hole}} + m_j^{\\text{hole}} d_j^2\\bigr) \\end{aligned}',
          context: 'Each d is the perpendicular distance from that component’s own CM to the chosen axis.',
        },
        {
          label: 'Composite Center of Mass',
          latex: '\\vec{R}_{\\text{CM}} = \\frac{\\sum m_i \\vec{r}_i - \\sum m_j^{\\text{hole}} \\vec{r}_j}{M_{\\text{net}}}',
          context: 'Cutouts shift the remaining body’s center of mass away from the hole.',
        },
      ],
    },
    visualExplanation: {
      description:
        'A blue rectangular plate minus a red circular hole computes total inertia by subtracting both the hole’s self-inertia and its parallel-axis $m_h d^2$ term.',
      diagram: {
        kind: 'moi-composite',
        caption: 'Additive and subtractive superposition for composite plates with holes.',
      },
    },
    workedExample: {
      title: 'Baton Made of Rod Plus Two End Spheres',
      problem:
        'A uniform rod ($M_r = 1.2\\text{ kg}$, $L = 1.0\\text{ m}$) carries two small solid spheres ($m_s = 0.50\\text{ kg}$, $R = 0.10\\text{ m}$ each) centered at both ends ($d = 0.50\\text{ m}$). Find $I$ about the midpoint.',
      given: ['M_r = 1.2\\text{ kg}', 'L = 1.0\\text{ m}', 'm_s = 0.50\\text{ kg}', 'R = 0.10\\text{ m}', 'd = 0.50\\text{ m}'],
      steps: [
        {
          explanation: 'Rod about center gives $I_{\\text{rod}} = \\frac{1}{12}M_r L^2$.',
          math: 'I_{\\text{rod}} = \\tfrac{1}{12}(1.2)(1.0)^2 = 0.100\\text{ kg}\\cdot\\text{m}^2',
        },
        {
          explanation: 'Each sphere adds $\\frac{2}{5}m_s R^2 + m_s d^2$.',
          math: 'I_{\\text{sphere}} = 0.4(0.50)(0.01) + 0.50(0.25) = 0.002 + 0.125 = 0.127\\text{ kg}\\cdot\\text{m}^2',
        },
        {
          explanation: 'Sum rod and both spheres.',
          math: 'I_{\\text{tot}} = 0.100 + 2(0.127) = 0.354\\text{ kg}\\cdot\\text{m}^2',
        },
      ],
      answer: '$I_{\\text{tot}} = 0.354\\text{ kg}\\cdot\\text{m}^2$.',
    },
    simulationId: 'inertia-composite-bodies',
    checkYourUnderstanding: {
      prompt:
        'When subtracting an off-center circular hole of mass $m_h$ located at distance $d$ from the rotation axis, which amount must be subtracted from $I_{\\text{full}}$?',
      options: [
        'Only I_cm,hole = ½ m_h r_h²',
        'Only m_h d²',
        'Both I_cm,hole + m_h d² together',
        'Nothing if the hole is small',
      ],
      correctIndex: 2,
      explanation: 'The missing material originally contributed $I_{\\text{CM,hole}} + m_h d^2$ about the rotation axis, so the full parallel-axis value must be subtracted.',
    },
    keywords: ['11.12', 'composite bodies', 'cutout', 'hole', 'superposition', 'negative mass'],
  },
  {
    id: 'products-of-inertia',
    chapterId: 'moment-of-inertia',
    order: 13,
    sectionNumber: '11.13',
    title: 'Products of inertia',
    shortDescription:
      'Measure rotational mass asymmetry across coordinate quadrants via $I_{xy} = -\\int xy\\,dm$ (and $I_{xz}, I_{yz}$), which govern dynamic bearing wobble.',
    conceptIntro:
      'Moments of inertia $I_{xx}, I_{yy}, I_{zz}$ are always non-negative because coordinates appear squared. However, describing how an asymmetric 3D body responds to spin about an arbitrary axis also requires cross-coordinate pairings called products of inertia: $I_{xy} = -\\int xy\\,dm$, $I_{xz} = -\\int xz\\,dm$, and $I_{yz} = -\\int yz\\,dm$.',
    physicalInterpretation:
      'Unlike $I_{xx}$, products of inertia can be positive, negative, or zero! Mass in Quadrants I and III ($xy > 0$) adds oppositely to mass in Quadrants II and IV ($xy < 0$). Whenever either coordinate axis is a plane of reflection symmetry, every $+xy$ element cancels a $-xy$ mirror element, driving $I_{xy} = 0$. Non-zero $I_{xz}$ or $I_{yz}$ on a car tire causes dynamic imbalance: spinning around $z$ tilts $\\vec{L}$ sideways, shaking the axle bearings even when the tire’s center of mass sits right on the shaft!',
    mathematicalFormulation: {
      summary:
        'Products of inertia pair two perpendicular coordinates and vanish across any plane of symmetry.',
      equations: [
        {
          label: 'Off-Diagonal Tensor Products of Inertia',
          latex:
            '\\begin{aligned} I_{xy} &= -\\sum m_i x_i y_i = -\\int x y\\,dm \\\\ I_{xz} &= -\\int x z\\,dm, \\quad I_{yz} = -\\int y z\\,dm \\end{aligned}',
          context: 'Tensor convention includes the minus sign so L = I·ω holds as a pure matrix product.',
        },
        {
          label: 'Parallel-Axis Theorem for Products of Inertia',
          latex: 'I_{xy} = (I_{xy})_{\\text{CM}} - M x_{\\text{CM}} y_{\\text{CM}}',
          context: 'Shifted origins add −M x_CM y_CM (note sign!).',
        },
      ],
    },
    visualExplanation: {
      description:
        'Two equal masses in Quadrants I and III share positive $xy > 0$, producing a non-zero product of inertia that cannot cancel unless rotated to principal axes.',
      diagram: {
        kind: 'moi-products',
        caption: 'Asymmetric quadrant pairing produces non-zero product of inertia Ixy.',
      },
    },
    workedExample: {
      title: 'Two-Mass Rotor Product of Inertia',
      problem:
        'Two $3.0\\text{ kg}$ counterweights sit in the $xy$-plane at $(+2.0\\text{ m}, +1.0\\text{ m})$ and $(-2.0\\text{ m}, -1.0\\text{ m})$. Find $I_{xy} = -\\sum m_i x_i y_i$.',
      given: ['m = 3.0\\text{ kg}', '(x_1,y_1) = (2,1)', '(x_2,y_2) = (-2,-1)'],
      steps: [
        {
          explanation: 'Evaluate $m_i x_i y_i$ for each counterweight.',
          math: 'm_1 x_1 y_1 = 3.0(2)(1) = +6.0, \\quad m_2 x_2 y_2 = 3.0(-2)(-1) = +6.0',
        },
        {
          explanation: 'Apply the negative sign in the tensor definition $I_{xy} = -\\sum m_i x_i y_i$.',
          math: 'I_{xy} = -(6.0 + 6.0) = -12.0\\text{ kg}\\cdot\\text{m}^2',
        },
      ],
      answer: '$I_{xy} = -12.0\\text{ kg}\\cdot\\text{m}^2$ (even though CM is right at $(0,0)$!).',
    },
    simulationId: 'inertia-products-tensor',
    checkYourUnderstanding: {
      prompt: 'When is the product of inertia $I_{xy}$ guaranteed to be zero?',
      options: [
        'Whenever total mass is constant',
        'Whenever the x-axis or y-axis is an axis of reflection symmetry for the mass distribution',
        'Whenever the body is moving linearly',
        'Never, for any finite mass',
      ],
      correctIndex: 1,
      explanation: 'Reflection symmetry about $x=0$ or $y=0$ pairs every $(x, y)$ element with $(-x, y)$ or $(x, -y)$, canceling $\\int xy\\,dm = 0$.',
    },
    keywords: ['11.13', 'products of inertia', 'Ixy', 'Ixz', 'dynamic balance', 'symmetry'],
  },
  {
    id: 'inertia-tensor',
    chapterId: 'moment-of-inertia',
    order: 14,
    sectionNumber: '11.14',
    title: 'Inertia tensor',
    shortDescription:
      'Represent full 3D rotational inertia by the symmetric $3\\times 3$ matrix $\\mathbf{I}$ linking $\\vec{L} = \\mathbf{I}\\vec{\\omega}$, $K = \\frac{1}{2}\\vec{\\omega}\\cdot\\mathbf{I}\\vec{\\omega}$, and principal axes.',
    conceptIntro:
      'In general 3D motion, angular momentum $\\vec{L}$ does NOT always point in the same direction as angular velocity $\\vec{\\omega}$! Instead, the linear map between $\\vec{\\omega}$ and $\\vec{L}$ is a symmetric $3 \\times 3$ matrix called the inertia tensor $\\mathbf{I}$. Diagonal entries hold moments of inertia ($I_{xx}, I_{yy}, I_{zz}$), while off-diagonal entries hold products of inertia ($I_{xy}, I_{xz}, I_{yz}$).',
    physicalInterpretation:
      'Because $\\mathbf{I}$ is real and symmetric, the spectral theorem guarantees that every rigid body possesses three mutually orthogonal principal axes where all products of inertia vanish ($\\mathbf{I} = \\operatorname{diag}(I_1, I_2, I_3)$). Spinning freely along a principal axis keeps $\\vec{L} = I_p\\vec{\\omega}$ parallel to $\\vec{\\omega}$ with zero wobble; spinning off-axis causes $\\vec{L}$ and $\\vec{\\omega}$ to diverge, requiring bearing torques $\\vec{\\tau} = d\\vec{L}/dt$.',
    mathematicalFormulation: {
      summary:
        'Unifies 3D angular momentum, rotational energy, arbitrary-axis moments, and principal-axis diagonalization.',
      equations: [
        {
          label: '3×3 Inertia Tensor & Angular Momentum',
          latex:
            '\\vec{L} = \\mathbf{I}\\vec{\\omega} = \\begin{pmatrix} I_{xx} & I_{xy} & I_{xz} \\\\ I_{xy} & I_{yy} & I_{yz} \\\\ I_{xz} & I_{yz} & I_{zz} \\end{pmatrix}\\begin{pmatrix}\\omega_x \\\\ \\omega_y \\\\ \\omega_z\\end{pmatrix}',
          context: 'Diagonal terms give scalar inertia; off-diagonal terms couple perpendicular axes.',
        },
        {
          label: 'Kinetic Energy & Arbitrary Axis Moment',
          latex:
            '\\begin{aligned} K_{\\text{rot}} &= \\tfrac{1}{2}\\vec{\\omega}^T \\mathbf{I} \\vec{\\omega} \\\\ I_{\\hat{n}} &= \\hat{n}^T \\mathbf{I} \\hat{n} \\end{aligned}',
          context: 'Unit vector n̂ recovers the scalar moment of inertia about any tilted 3D axis.',
        },
      ],
    },
    visualExplanation: {
      description:
        'A skewed rotor spinning with $\\vec{\\omega}$ along the vertical shaft produces a tilted angular momentum vector $\\vec{L} = \\mathbf{I}\\vec{\\omega}$ due to non-zero off-diagonal entries.',
      diagram: {
        kind: 'moi-tensor',
        caption: '3×3 Inertia Tensor generating L = I·ω misaligned from ω when off-diagonal terms are non-zero.',
      },
    },
    workedExample: {
      title: 'Computing L = I·ω With Non-Zero Off-Diagonal Entry',
      problem:
        'A rotor has inertia tensor entries $I_{xx} = 4, I_{yy} = 5, I_{zz} = 6$, $I_{xz} = -2$, and $I_{xy} = I_{yz} = 0$ (all in $\\text{kg}\\cdot\\text{m}^2$). If $\\vec{\\omega} = (0, 0, 10\\text{ rad/s})$, find $\\vec{L}$ and $K_{\\text{rot}}$.',
      given: ['I_{zz} = 6', 'I_{xz} = -2', '\\vec{\\omega} = (0, 0, 10)\\text{ rad/s}'],
      steps: [
        {
          explanation: 'Multiply the $3\\times 3$ matrix by $(0, 0, 10)^T$: only the third column contributes.',
          math: '\\vec{L} = \\begin{pmatrix} I_{xz}\\omega_z \\\\ I_{yz}\\omega_z \\\\ I_{zz}\\omega_z \\end{pmatrix} = \\begin{pmatrix} -2(10) \\\\ 0 \\\\ 6(10) \\end{pmatrix} = (-20\\hat{i} + 60\\hat{k})\\text{ kg}\\cdot\\text{m}^2/\\text{s}',
        },
        {
          explanation: 'Compute rotational kinetic energy $K_{\\text{rot}} = \\frac{1}{2}\\vec{\\omega}\\cdot\\vec{L}$.',
          math: 'K_{\\text{rot}} = \\tfrac{1}{2}(10)(60) = 300\\text{ J}',
        },
      ],
      answer: '$\\vec{L} = (-20\\hat{i} + 60\\hat{k})\\text{ kg}\\cdot\\text{m}^2/\\text{s}$ and $K_{\\text{rot}} = 300\\text{ J}$.',
    },
    simulationId: 'inertia-products-tensor',
    checkYourUnderstanding: {
      prompt:
        'If a rigid body spins purely about the $z$-axis ($\\vec{\\omega} = \\omega_z\\hat{k}$) and both $I_{xz} = 0$ and $I_{yz} = 0$, what direction does $\\vec{L}$ point?',
      options: [
        'Along the x-axis',
        'Strictly parallel to ω along the z-axis (L = I_zz ω_z k̂)',
        'At 45° in the xy-plane',
        'Zero',
      ],
      correctIndex: 1,
      explanation: 'Since $L_x = I_{xz}\\omega_z = 0$ and $L_y = I_{yz}\\omega_z = 0$, only $L_z = I_{zz}\\omega_z$ survives.',
    },
    keywords: ['11.14', 'inertia tensor', 'principal axes', '3x3 matrix', 'L = I omega', 'wobble'],
  },
];
