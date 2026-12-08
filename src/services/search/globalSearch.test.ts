import test from 'node:test';
import assert from 'node:assert/strict';
import { searchPhysicsContent } from './globalSearch';

test('searching "cross product" returns topic, 3D simulation, equation, and practice question', () => {
  const results = searchPhysicsContent('cross product');
  const categories = new Set(results.map((r) => r.category));
  assert.ok(categories.has('Simulation'), 'should include Cross Product simulation');
  assert.ok(categories.has('Topic'), 'should include Cross Product topic');
  assert.ok(categories.has('Practice'), 'should include Cross Product practice questions');

  const sim = results.find((r) => r.category === 'Simulation');
  assert.equal(sim?.params?.simId, 'cross-product');
});

test('searching empty query returns empty array', () => {
  assert.deepEqual(searchPhysicsContent('   '), []);
});

test('searching "definite integral" and "2.5.1" finds Chapter 2 kinematics topics and simulation', () => {
  const integralResults = searchPhysicsContent('definite integral');
  assert.ok(
    integralResults.some((r) => r.category === 'Topic' && r.params?.chapterId === 'kinematics'),
    'should find Chapter 2 definite integral topics',
  );
  assert.ok(
    integralResults.some((r) => r.category === 'Simulation' && r.params?.simId === 'kinematics-integrals'),
    'should find kinematics-integrals simulation',
  );

  const secResults = searchPhysicsContent('2.5.1');
  assert.ok(
    secResults.some((r) => r.params?.topicId === 'area-under-at-graph'),
    'should match topic by section number 2.5.1',
  );
});

test('searching "projectile" and "3.6.1" finds Chapter 3 2D kinematics topics and simulation', () => {
  const projResults = searchPhysicsContent('projectile');
  assert.ok(
    projResults.some((r) => r.category === 'Topic' && r.params?.chapterId === 'kinematics-2d'),
    'should find Chapter 3 projectile topics',
  );
  assert.ok(
    projResults.some((r) => r.category === 'Simulation' && r.params?.simId === 'kinematics2d-projectile'),
    'should find kinematics2d-projectile simulation',
  );

  const secResults = searchPhysicsContent('3.6.1');
  assert.ok(
    secResults.some((r) => r.params?.topicId === 'uniform-circular-motion'),
    'should match topic by section number 3.6.1',
  );
});

test('searching "coriolis", "rutherford", and "4.5.2" finds Chapter 4 circular motion topics and simulations', () => {
  const coriolisResults = searchPhysicsContent('coriolis');
  assert.ok(
    coriolisResults.some((r) => r.category === 'Topic' && r.params?.chapterId === 'circular-motion'),
    'should find Chapter 4 Coriolis topic',
  );
  assert.ok(
    coriolisResults.some((r) => r.category === 'Simulation' && r.params?.simId === 'circular-central-coriolis'),
    'should find circular-central-coriolis simulation',
  );

  const rutherfordResults = searchPhysicsContent('rutherford');
  assert.ok(
    rutherfordResults.some((r) => r.params?.topicId === 'central-motion-intro'),
    'should find Section 4.1 Rutherford scattering topic',
  );

  const secResults = searchPhysicsContent('4.5.2');
  assert.ok(
    secResults.some((r) => r.params?.topicId === 'angular-acceleration-vector'),
    'should match topic by section number 4.5.2',
  );
});

test('searching "concept of force", "conservation of momentum", "free-body diagrams", and "5.13" finds Chapter 5 Newtons Laws topics and simulations', () => {
  const forceResults = searchPhysicsContent('concept of force');
  assert.ok(
    forceResults.some((r) => r.category === 'Topic' && r.params?.topicId === 'concept-of-force'),
    'should find Section 5.1 Concept of force topic',
  );
  assert.ok(
    forceResults.some((r) => r.category === 'Simulation' && r.params?.simId === 'newton-force-mass'),
    'should find newton-force-mass simulation',
  );

  const momentumResults = searchPhysicsContent('conservation of momentum');
  assert.ok(
    momentumResults.some((r) => r.params?.topicId === 'conservation-of-momentum'),
    'should find Section 5.7 Conservation of momentum topic',
  );

  const fbdResults = searchPhysicsContent('free-body diagrams');
  assert.ok(
    fbdResults.some((r) => r.params?.topicId === 'free-body-diagrams'),
    'should find Section 5.10 Free-body diagrams topic',
  );

  const secResults = searchPhysicsContent('5.13');
  assert.ok(
    secResults.some((r) => r.params?.topicId === 'applications-of-newtons-laws'),
    'should match Section 5.13 Applications of Newtons laws topic',
  );
});

test('searching "hooke", "terminal velocity", "atwood", and "6.16" finds Chapter 6 Common Forces topics and simulations', () => {
  const hookeResults = searchPhysicsContent('hooke');
  assert.ok(
    hookeResults.some((r) => r.category === 'Topic' && r.params?.topicId === 'spring-force-and-hookes-law'),
    'should find Section 6.4 Hookes law topic',
  );
  assert.ok(
    hookeResults.some((r) => r.category === 'Simulation' && r.params?.simId === 'forces-spring-friction'),
    'should find forces-spring-friction simulation',
  );

  const dragResults = searchPhysicsContent('terminal velocity');
  assert.ok(
    dragResults.some((r) => r.params?.topicId === 'terminal-velocity'),
    'should find Section 6.11 Terminal velocity topic',
  );
  assert.ok(
    dragResults.some((r) => r.params?.simId === 'forces-drag-terminal'),
    'should find forces-drag-terminal simulation',
  );

  const atwoodResults = searchPhysicsContent('atwood');
  assert.ok(
    atwoodResults.some((r) => r.params?.topicId === 'atwood-machine'),
    'should find Section 6.15 Atwood machine topic',
  );

  const secResults = searchPhysicsContent('6.16');
  assert.ok(
    secResults.some((r) => r.params?.topicId === 'motion-on-curved-surfaces'),
    'should match Section 6.16 Motion on curved surfaces topic',
  );
});

test('searching "work-energy theorem", "potential-energy diagrams", "effective potential", and "7.12" finds Chapter 7 topics and simulations', () => {
  const wetResults = searchPhysicsContent('work-energy theorem');
  assert.ok(
    wetResults.some((r) => r.category === 'Topic' && r.params?.topicId === 'work-energy-theorem'),
    'should find Section 7.6 Work-energy theorem topic',
  );
  assert.ok(
    wetResults.some((r) => r.category === 'Simulation' && r.params?.simId === 'energy-work-theorem'),
    'should find energy-work-theorem simulation',
  );

  const pedResults = searchPhysicsContent('potential-energy diagrams');
  assert.ok(
    pedResults.some((r) => r.params?.topicId === 'potential-energy-diagrams'),
    'should find Section 7.11 Potential-energy diagrams topic',
  );
  assert.ok(
    pedResults.some((r) => r.category === 'Simulation' && r.params?.simId === 'energy-potential-wells'),
    'should find energy-potential-wells simulation',
  );

  const effResults = searchPhysicsContent('effective potential');
  assert.ok(
    effResults.some((r) => r.params?.topicId === 'effective-potential-energy'),
    'should find Section 7.17 Effective potential energy topic',
  );
  assert.ok(
    effResults.some((r) => r.category === 'Simulation' && r.params?.simId === 'energy-power-effective'),
    'should find energy-power-effective simulation',
  );

  const secResults = searchPhysicsContent('7.12');
  assert.ok(
    secResults.some((r) => r.params?.topicId === 'equilibrium-and-stability'),
    'should match Section 7.12 Equilibrium and stability topic',
  );
});

test('searching "impulse-momentum theorem", "ballistic pendulum", "rocket equation", and "8.12" finds Chapter 8 topics and simulations', () => {
  const impulseResults = searchPhysicsContent('impulse-momentum theorem');
  assert.ok(
    impulseResults.some((r) => r.category === 'Topic' && r.params?.topicId === 'impulse-momentum-theorem'),
    'should find Section 8.3 Impulse-momentum theorem topic',
  );
  assert.ok(
    impulseResults.some((r) => r.category === 'Simulation' && r.params?.simId === 'momentum-impulse-conservation'),
    'should find momentum-impulse-conservation simulation',
  );

  const ballisticResults = searchPhysicsContent('ballistic pendulum');
  assert.ok(
    ballisticResults.some((r) => r.params?.topicId === 'ballistic-pendulum'),
    'should find Section 8.15 Ballistic pendulum topic',
  );
  assert.ok(
    ballisticResults.some((r) => r.category === 'Simulation' && r.params?.simId === 'momentum-ballistic-rocket'),
    'should find momentum-ballistic-rocket simulation',
  );

  const rocketResults = searchPhysicsContent('rocket equation');
  assert.ok(
    rocketResults.some((r) => r.params?.topicId === 'rocket-propulsion-equation'),
    'should find Section 8.17 Rocket equation topic',
  );

  const secResults = searchPhysicsContent('8.12');
  assert.ok(
    secResults.some((r) => r.params?.topicId === 'coefficient-of-restitution'),
    'should match Section 8.12 Coefficient of restitution topic',
  );
});

test('searching "angular displacement", "rolling without slipping", "rolling with slipping", and "9.11" finds Chapter 9 topics and simulations', () => {
  const dispResults = searchPhysicsContent('angular displacement');
  assert.ok(
    dispResults.some((r) => r.category === 'Topic' && r.params?.topicId === 'angular-displacement'),
    'should find Section 9.1 Angular displacement topic',
  );
  assert.ok(
    dispResults.some((r) => r.category === 'Simulation' && r.params?.simId === 'rotational-angular-kinematics'),
    'should find rotational-angular-kinematics simulation',
  );

  const noSlipResults = searchPhysicsContent('rolling without slipping');
  assert.ok(
    noSlipResults.some((r) => r.params?.topicId === 'rolling-without-slipping'),
    'should find Section 9.9 Rolling without slipping topic',
  );
  assert.ok(
    noSlipResults.some((r) => r.category === 'Simulation' && r.params?.simId === 'rotational-rolling-motion'),
    'should find rotational-rolling-motion simulation',
  );

  const slipResults = searchPhysicsContent('rolling with slipping');
  assert.ok(
    slipResults.some((r) => r.params?.topicId === 'rolling-with-slipping'),
    'should find Section 9.10 Rolling with slipping topic',
  );

  const relResults = searchPhysicsContent('relative rotational motion');
  assert.ok(
    relResults.some((r) => r.params?.topicId === 'relative-rotational-motion'),
    'should find Section 9.11 Relative rotational motion topic',
  );
  assert.ok(
    relResults.some((r) => r.category === 'Simulation' && r.params?.simId === 'rotational-relative-motion'),
    'should find rotational-relative-motion simulation',
  );

  const secResults = searchPhysicsContent('9.11');
  assert.ok(
    secResults.some((r) => r.params?.topicId === 'relative-rotational-motion'),
    'should match Section 9.11 Relative rotational motion topic',
  );
});

test('searching "moment arm", "angular impulse", "orbital and spin", and "10.8" finds Chapter 10 topics and simulations', () => {
  const armResults = searchPhysicsContent('moment arm');
  assert.ok(
    armResults.some((r) => r.category === 'Topic' && r.params?.topicId === 'moment-arm'),
    'should find Section 10.2 Moment arm topic',
  );
  assert.ok(
    armResults.some((r) => r.category === 'Simulation' && r.params?.simId === 'torque-moment-arm'),
    'should find torque-moment-arm simulation',
  );

  const impResults = searchPhysicsContent('angular impulse');
  assert.ok(
    impResults.some((r) => r.params?.topicId === 'angular-impulse'),
    'should find Section 10.7 Angular impulse topic',
  );
  assert.ok(
    impResults.some((r) => r.category === 'Simulation' && r.params?.simId === 'torque-angular-impulse'),
    'should find torque-angular-impulse simulation',
  );

  const orbSpinResults = searchPhysicsContent('orbital and spin');
  assert.ok(
    orbSpinResults.some((r) => r.params?.topicId === 'orbital-and-spin-angular-momentum'),
    'should find Section 10.9 Orbital and spin angular momentum topic',
  );

  const secResults = searchPhysicsContent('10.8');
  assert.ok(
    secResults.some((r) => r.params?.topicId === 'angular-momentum-origins'),
    'should match Section 10.8 Angular momentum about different origins topic',
  );
});

test('searching "radius of gyration", "parallel-axis theorem", "inertia tensor", and "11.12" finds Chapter 11 topics and simulations', () => {
  const gyrationResults = searchPhysicsContent('radius of gyration');
  assert.ok(
    gyrationResults.some((r) => r.category === 'Topic' && r.params?.topicId === 'radius-of-gyration'),
    'should find Section 11.3 Radius of gyration topic',
  );
  assert.ok(
    gyrationResults.some((r) => r.category === 'Simulation' && r.params?.simId === 'inertia-discrete-continuous'),
    'should find inertia-discrete-continuous simulation',
  );

  const parallelResults = searchPhysicsContent('parallel-axis theorem');
  assert.ok(
    parallelResults.some((r) => r.params?.topicId === 'parallel-axis-theorem'),
    'should find Section 11.4 Parallel-axis theorem topic',
  );
  assert.ok(
    parallelResults.some((r) => r.category === 'Simulation' && r.params?.simId === 'inertia-theorems-shapes'),
    'should find inertia-theorems-shapes simulation',
  );

  const tensorResults = searchPhysicsContent('inertia tensor');
  assert.ok(
    tensorResults.some((r) => r.params?.topicId === 'inertia-tensor'),
    'should find Section 11.14 Inertia tensor topic',
  );
  assert.ok(
    tensorResults.some((r) => r.category === 'Simulation' && r.params?.simId === 'inertia-products-tensor'),
    'should find inertia-products-tensor simulation',
  );

  const secResults = searchPhysicsContent('11.12');
  assert.ok(
    secResults.some((r) => r.params?.topicId === 'composite-bodies'),
    'should match Section 11.12 Composite bodies topic',
  );
});

test('searching "konig", "kater", "dzhanibekov", "euler\'s equations", and "12.15" finds Chapter 12 topics and simulations', () => {
  const konigResults = searchPhysicsContent('konig');
  assert.ok(
    konigResults.some((r) => r.category === 'Topic' && r.params?.topicId === 'general-rigid-body-kinetic-energy'),
    'should find Section 12.4 General rigid-body kinetic energy (Konig) topic',
  );
  assert.ok(
    konigResults.some((r) => r.category === 'Simulation' && r.params?.simId === 'rb-translation-rolling'),
    'should find rb-translation-rolling simulation',
  );

  const katerResults = searchPhysicsContent('kater');
  assert.ok(
    katerResults.some((r) => r.params?.topicId === 'compound-pendulum'),
    'should find Section 12.8 Compound pendulum (Kater) topic',
  );
  assert.ok(
    katerResults.some((r) => r.category === 'Simulation' && r.params?.simId === 'rb-pendulums'),
    'should find rb-pendulums simulation',
  );

  const eulerResults = searchPhysicsContent("euler's equations");
  assert.ok(
    eulerResults.some((r) => r.params?.topicId === 'eulers-equations'),
    'should find Section 12.12 Eulers equations topic',
  );
  assert.ok(
    eulerResults.some((r) => r.category === 'Simulation' && r.params?.simId === 'rb-euler-dzhanibekov'),
    'should find rb-euler-dzhanibekov simulation',
  );

  const dzhResults = searchPhysicsContent('dzhanibekov');
  assert.ok(
    dzhResults.some((r) => r.params?.topicId === 'intermediate-axis-instability'),
    'should find Section 12.15 Intermediate-axis instability topic via dzhanibekov',
  );

  const secResults = searchPhysicsContent('12.15');
  assert.ok(
    secResults.some((r) => r.params?.topicId === 'intermediate-axis-instability'),
    'should match Section 12.15 Intermediate-axis instability topic',
  );
});

test('searching "couple", "centroid", "ladders and beams", "trusses", and "13.12" finds Chapter 13 Statics topics and simulations', () => {
  const coupleResults = searchPhysicsContent('moments and couples');
  assert.ok(
    coupleResults.some((r) => r.category === 'Topic' && r.params?.topicId === 'moments-and-couples'),
    'should find Section 13.6 Moments and couples topic',
  );
  assert.ok(
    coupleResults.some((r) => r.category === 'Simulation' && r.params?.simId === 'statics-concurrent-couples'),
    'should find statics-concurrent-couples simulation',
  );

  const centroidResults = searchPhysicsContent('centroid');
  assert.ok(
    centroidResults.some((r) => r.params?.topicId === 'center-of-mass-and-centroid'),
    'should find Section 13.8 Center of mass and centroid topic',
  );
  assert.ok(
    centroidResults.some((r) => r.category === 'Simulation' && r.params?.simId === 'statics-centroid-gravity'),
    'should find statics-centroid-gravity simulation',
  );

  const ladderResults = searchPhysicsContent('ladders and beams');
  assert.ok(
    ladderResults.some((r) => r.params?.topicId === 'ladders-and-beams'),
    'should find Section 13.10 Ladders and beams topic',
  );
  assert.ok(
    ladderResults.some((r) => r.category === 'Simulation' && r.params?.simId === 'statics-ladder-beam'),
    'should find statics-ladder-beam simulation',
  );

  const trussResults = searchPhysicsContent('trusses and frames');
  assert.ok(
    trussResults.some((r) => r.params?.topicId === 'trusses-and-frames'),
    'should find Section 13.11 Trusses and frames topic',
  );
  assert.ok(
    trussResults.some((r) => r.category === 'Simulation' && r.params?.simId === 'statics-truss-stability'),
    'should find statics-truss-stability simulation',
  );

  const secResults = searchPhysicsContent('13.12');
  assert.ok(
    secResults.some((r) => r.params?.topicId === 'mechanical-stability'),
    'should match Section 13.12 Mechanical stability topic',
  );
});

test('searching "young\'s modulus", "poisson\'s ratio", "torsion of cylinders", "buckling", and "14.16" finds Chapter 14 Elasticity topics and simulations', () => {
  const youngResults = searchPhysicsContent("young's modulus");
  assert.ok(
    youngResults.some((r) => r.category === 'Topic' && r.params?.topicId === 'youngs-modulus'),
    'should find Section 14.8 Youngs modulus topic',
  );
  assert.ok(
    youngResults.some((r) => r.category === 'Simulation' && r.params?.simId === 'elasticity-stress-poisson'),
    'should find elasticity-stress-poisson simulation',
  );

  const poissonResults = searchPhysicsContent("poisson's ratio");
  assert.ok(
    poissonResults.some((r) => r.params?.topicId === 'poissons-ratio'),
    'should find Section 14.11 Poissons ratio topic',
  );
  assert.ok(
    poissonResults.some((r) => r.category === 'Simulation' && r.params?.simId === 'elasticity-moduli-bulk'),
    'should find elasticity-moduli-bulk simulation',
  );

  const torsionResults = searchPhysicsContent('torsion of cylinders');
  assert.ok(
    torsionResults.some((r) => r.params?.topicId === 'torsion-of-cylinders'),
    'should find Section 14.15 Torsion of cylinders topic',
  );
  assert.ok(
    torsionResults.some((r) => r.category === 'Simulation' && r.params?.simId === 'elasticity-beam-torsion'),
    'should find elasticity-beam-torsion simulation',
  );

  const buckleResults = searchPhysicsContent('buckling');
  assert.ok(
    buckleResults.some((r) => r.category === 'Simulation' && r.params?.simId === 'elasticity-buckling'),
    'should find elasticity-buckling simulation',
  );

  const secResults = searchPhysicsContent('14.16');
  assert.ok(
    secResults.some((r) => r.params?.topicId === 'elastic-stability-buckling'),
    'should match Section 14.16 Elastic stability and buckling topic',
  );
});

test('searching "shell theorem", "gauss\'s law for gravitation", "poisson\'s equation", "binding energy", and "15.12" finds Chapter 15 Gravitation topics and simulations', () => {
  const shellResults = searchPhysicsContent('shell theorem');
  assert.ok(
    shellResults.some((r) => r.category === 'Topic' && r.params?.topicId === 'shell-theorem'),
    'should find Section 15.7 Shell theorem topic',
  );
  assert.ok(
    shellResults.some((r) => r.category === 'Simulation' && r.params?.simId === 'grav-shell-gauss'),
    'should find grav-shell-gauss simulation',
  );

  const gaussResults = searchPhysicsContent("gauss's law for gravitation");
  assert.ok(
    gaussResults.some((r) => r.params?.topicId === 'gauss-law-gravitation'),
    'should find Section 15.8 Gauss law topic',
  );

  const poissonResults = searchPhysicsContent("poisson's equation");
  assert.ok(
    poissonResults.some((r) => r.params?.topicId === 'gravitational-poisson-equation'),
    'should find Section 15.9 Poisson equation topic',
  );
  assert.ok(
    poissonResults.some((r) => r.category === 'Simulation' && r.params?.simId === 'grav-poisson-binding'),
    'should find grav-poisson-binding simulation',
  );

  const bindingResults = searchPhysicsContent('gravitational binding energy');
  assert.ok(
    bindingResults.some((r) => r.params?.topicId === 'gravitational-binding-energy'),
    'should find Section 15.12 Gravitational binding energy topic',
  );

  const secResults = searchPhysicsContent('15.12');
  assert.ok(
    secResults.some((r) => r.params?.topicId === 'gravitational-binding-energy'),
    'should match Section 15.12 topic',
  );
});

test('searching "areal velocity", "binet\'s equation", "bertrand\'s theorem", "scattering", and "16.15" finds Chapter 16 Central-Force topics and simulations', () => {
  const arealResults = searchPhysicsContent('areal velocity');
  assert.ok(
    arealResults.some((r) => r.category === 'Topic' && r.params?.topicId === 'areal-velocity-kepler'),
    'should find Section 16.5 Areal velocity topic',
  );
  assert.ok(
    arealResults.some((r) => r.category === 'Simulation' && r.params?.simId === 'cf-areal-effective'),
    'should find cf-areal-effective simulation',
  );

  const binetResults = searchPhysicsContent("binet's equation");
  assert.ok(
    binetResults.some((r) => r.params?.topicId === 'binets-equation'),
    'should find Section 16.8 Binets equation topic',
  );
  assert.ok(
    binetResults.some((r) => r.category === 'Simulation' && r.params?.simId === 'cf-binet-laws'),
    'should find cf-binet-laws simulation',
  );

  const bertrandResults = searchPhysicsContent("bertrand's theorem");
  assert.ok(
    bertrandResults.some((r) => r.params?.topicId === 'bertrands-theorem'),
    'should find Section 16.14 Bertrands theorem topic',
  );
  assert.ok(
    bertrandResults.some((r) => r.category === 'Simulation' && r.params?.simId === 'cf-bertrand-scattering'),
    'should find cf-bertrand-scattering simulation',
  );

  const secResults = searchPhysicsContent('16.15');
  assert.ok(
    secResults.some((r) => r.params?.topicId === 'scattering-in-central-potentials'),
    'should match Section 16.15 Scattering in central potentials topic',
  );
});

test('searching "vis-viva", "hohmann", "lagrange points", "roche", and "17.20" finds Chapter 17 Orbital Mechanics topics and simulations', () => {
  const visResults = searchPhysicsContent('vis-viva');
  assert.ok(
    visResults.some((r) => r.category === 'Topic' && r.params?.topicId === 'kepler-vis-viva-equation'),
    'should find Section 17.13 Vis-viva equation topic',
  );
  assert.ok(
    visResults.some((r) => r.category === 'Simulation' && r.params?.simId === 'orb-vis-viva-satellites'),
    'should find orb-vis-viva-satellites simulation',
  );

  const hohResults = searchPhysicsContent('hohmann');
  assert.ok(
    hohResults.some((r) => r.params?.topicId === 'kepler-orbital-transfer'),
    'should find Section 17.16 Orbital transfer topic',
  );
  assert.ok(
    hohResults.some((r) => r.category === 'Simulation' && r.params?.simId === 'orb-hohmann-transfer'),
    'should find orb-hohmann-transfer simulation',
  );

  const lagResults = searchPhysicsContent('lagrange points');
  assert.ok(
    lagResults.some((r) => r.params?.topicId === 'kepler-lagrange-points'),
    'should find Section 17.18 Lagrange points topic',
  );
  assert.ok(
    lagResults.some((r) => r.category === 'Simulation' && r.params?.simId === 'orb-lagrange-tidal'),
    'should find orb-lagrange-tidal simulation',
  );

  const secResults = searchPhysicsContent('17.20');
  assert.ok(
    secResults.some((r) => r.params?.topicId === 'kepler-orbital-precession'),
    'should match Section 17.20 Precession of orbits topic',
  );
});

test('searching "vertical spring", "physical pendulum", "torsional pendulum", "lissajous", and "18.12" finds Chapter 18 SHM topics and simulations', () => {
  const vertResults = searchPhysicsContent('vertical spring');
  assert.ok(
    vertResults.some((r) => r.category === 'Topic' && r.params?.topicId === 'shm-vertical-spring-oscillations'),
    'should find Section 18.7 Vertical spring oscillations topic',
  );
  assert.ok(
    vertResults.some((r) => r.category === 'Simulation' && r.params?.simId === 'shm-springs-vertical'),
    'should find shm-springs-vertical simulation',
  );

  const physResults = searchPhysicsContent('physical pendulum');
  assert.ok(
    physResults.some((r) => r.params?.topicId === 'shm-physical-pendulum'),
    'should find Section 18.9 Physical pendulum topic',
  );
  assert.ok(
    physResults.some((r) => r.category === 'Simulation' && r.params?.simId === 'shm-pendulums-coords'),
    'should find shm-pendulums-coords simulation',
  );

  const torsResults = searchPhysicsContent('torsional pendulum');
  assert.ok(
    torsResults.some((r) => r.params?.topicId === 'shm-torsional-pendulum'),
    'should find Section 18.10 Torsional pendulum topic',
  );

  const lissResults = searchPhysicsContent('lissajous');
  assert.ok(
    lissResults.some((r) => r.category === 'Simulation' && r.params?.simId === 'shm-superposition-lissajous'),
    'should find shm-superposition-lissajous simulation',
  );

  const secResults = searchPhysicsContent('18.12');
  assert.ok(
    secResults.some((r) => r.params?.topicId === 'shm-superposition-oscillations'),
    'should match Section 18.12 Superposition of oscillations topic',
  );
});

test('searching "logarithmic decrement", "quality factor", "mechanical impedance", "resonance", and "19.15" finds Chapter 19 topics and simulations', () => {
  const decResults = searchPhysicsContent('logarithmic decrement');
  assert.ok(
    decResults.some((r) => r.category === 'Topic' && r.params?.topicId === 'df-logarithmic-decrement'),
    'should find Section 19.6 Logarithmic decrement topic',
  );
  assert.ok(
    decResults.some((r) => r.category === 'Simulation' && r.params?.simId === 'df-decrement-q'),
    'should find df-decrement-q simulation',
  );

  const qResults = searchPhysicsContent('quality factor');
  assert.ok(
    qResults.some((r) => r.params?.topicId === 'df-quality-factor'),
    'should find Section 19.7 Quality factor topic',
  );

  const resResults = searchPhysicsContent('resonance');
  assert.ok(
    resResults.some((r) => r.category === 'Topic' && r.params?.topicId === 'df-resonance'),
    'should find Section 19.11 Resonance topic',
  );
  assert.ok(
    resResults.some((r) => r.category === 'Simulation' && r.params?.simId === 'df-forced-resonance'),
    'should find df-forced-resonance simulation',
  );

  const impResults = searchPhysicsContent('mechanical impedance');
  assert.ok(
    impResults.some((r) => r.params?.topicId === 'df-mechanical-impedance'),
    'should find Section 19.15 Mechanical impedance topic',
  );
  assert.ok(
    impResults.some((r) => r.category === 'Simulation' && r.params?.simId === 'df-power-impedance'),
    'should find df-power-impedance simulation',
  );

  const secResults = searchPhysicsContent('19.15');
  assert.ok(
    secResults.some((r) => r.params?.topicId === 'df-mechanical-impedance'),
    'should match Section 19.15 Mechanical impedance topic',
  );
});

test('searching "normal modes", "eigenvalue formulation", "mode orthogonality", "coupled pendulums", "beating", and "20.13" finds Chapter 20 topics and simulations', () => {
  const modeResults = searchPhysicsContent('normal modes');
  assert.ok(
    modeResults.some((r) => r.category === 'Topic' && r.params?.topicId === 'co-normal-modes'),
    'should find Section 20.4 Normal modes topic',
  );
  assert.ok(
    modeResults.some((r) => r.category === 'Simulation' && r.params?.simId === 'co-two-spring-modes'),
    'should find co-two-spring-modes simulation',
  );

  const eigResults = searchPhysicsContent('eigenvalue formulation');
  assert.ok(
    eigResults.some((r) => r.params?.topicId === 'co-eigenvalue'),
    'should find Section 20.6 Eigenvalue formulation topic',
  );
  assert.ok(
    eigResults.some((r) => r.category === 'Simulation' && r.params?.simId === 'co-eigen-orthogonality'),
    'should find co-eigen-orthogonality simulation',
  );

  const orthResults = searchPhysicsContent('mode orthogonality');
  assert.ok(
    orthResults.some((r) => r.params?.topicId === 'co-orthogonality'),
    'should find Section 20.7 Mode orthogonality topic',
  );

  const pendResults = searchPhysicsContent('coupled pendulums');
  assert.ok(
    pendResults.some((r) => r.params?.topicId === 'co-coupled-pendulums'),
    'should find Section 20.8 Coupled pendulums topic',
  );

  const beatResults = searchPhysicsContent('beating phenomena');
  assert.ok(
    beatResults.some((r) => r.params?.topicId === 'co-beating'),
    'should find Section 20.11 Beating phenomena topic',
  );
  assert.ok(
    beatResults.some((r) => r.category === 'Simulation' && r.params?.simId === 'co-beats-energy'),
    'should find co-beats-energy simulation',
  );

  const secResults = searchPhysicsContent('20.13');
  assert.ok(
    secResults.some((r) => r.params?.topicId === 'co-continuous-modes'),
    'should match Section 20.13 Continuous systems and normal modes topic',
  );

  const contResults = searchPhysicsContent('continuous string');
  assert.ok(
    contResults.some((r) => r.category === 'Simulation' && r.params?.simId === 'co-chain-continuous'),
    'should find co-chain-continuous simulation',
  );
});

test('searching "wave equation", "standing waves", "group velocity", "doppler effect", and "21.18" finds Chapter 21 topics and simulations', () => {
  const waveEqResults = searchPhysicsContent('wave equation');
  assert.ok(
    waveEqResults.some((r) => r.category === 'Topic' && r.params?.topicId === 'mw-wave-equation'),
    'should find Section 21.4 Wave equation topic',
  );
  assert.ok(
    waveEqResults.some((r) => r.category === 'Simulation' && r.params?.simId === 'mw-traveling-string'),
    'should find mw-traveling-string simulation',
  );

  const standResults = searchPhysicsContent('standing waves');
  assert.ok(
    standResults.some((r) => r.params?.topicId === 'mw-standing-waves'),
    'should find Section 21.13 Standing waves topic',
  );
  assert.ok(
    standResults.some((r) => r.category === 'Simulation' && r.params?.simId === 'mw-reflection-superposition'),
    'should find mw-reflection-superposition simulation',
  );

  const groupResults = searchPhysicsContent('group velocity');
  assert.ok(
    groupResults.some((r) => r.params?.topicId === 'mw-dispersion-group'),
    'should find Section 21.16 Dispersion and group velocity topic',
  );
  assert.ok(
    groupResults.some((r) => r.category === 'Simulation' && r.params?.simId === 'mw-dispersion-doppler-modes'),
    'should find mw-dispersion-doppler-modes simulation',
  );

  const doppResults = searchPhysicsContent('doppler effect');
  assert.ok(
    doppResults.some((r) => r.params?.topicId === 'mw-doppler'),
    'should find Section 21.17 Doppler effect topic',
  );

  const soundResults = searchPhysicsContent('acoustic intensity');
  assert.ok(
    soundResults.some((r) => r.category === 'Simulation' && r.params?.simId === 'mw-longitudinal-sound-rods'),
    'should find mw-longitudinal-sound-rods simulation',
  );

  const secResults = searchPhysicsContent('21.18');
  assert.ok(
    secResults.some((r) => r.params?.topicId === 'mw-continuous-modes'),
    'should match Section 21.18 Normal modes of continuous systems topic',
  );
});

test('searching "coriolis force", "euler force", "foucault pendulum", "falling bodies", and "22.15" finds Chapter 22 topics and simulations', () => {
  const corResults = searchPhysicsContent('coriolis force');
  assert.ok(
    corResults.some((r) => r.category === 'Topic' && r.params?.topicId === 'af-coriolis-force'),
    'should find Section 22.8 Coriolis force topic',
  );
  assert.ok(
    corResults.some((r) => r.category === 'Simulation' && r.params?.simId === 'af-platform-puck-fictitious'),
    'should find af-platform-puck-fictitious simulation',
  );

  const eulerResults = searchPhysicsContent('euler force');
  assert.ok(
    eulerResults.some((r) => r.params?.topicId === 'af-euler-force'),
    'should find Section 22.9 Euler force topic',
  );
  assert.ok(
    eulerResults.some((r) => r.category === 'Simulation' && r.params?.simId === 'af-rotating-frame-kinematics'),
    'should find af-rotating-frame-kinematics simulation',
  );

  const foucaultResults = searchPhysicsContent('foucault pendulum');
  assert.ok(
    foucaultResults.some((r) => r.params?.topicId === 'af-foucault-pendulum'),
    'should find Section 22.14 Foucault pendulum topic',
  );
  assert.ok(
    foucaultResults.some((r) => r.category === 'Simulation' && r.params?.simId === 'af-earth-foucault-cyclone'),
    'should find af-earth-foucault-cyclone simulation',
  );

  const fallResults = searchPhysicsContent('deflection of falling bodies');
  assert.ok(
    fallResults.some((r) => r.params?.topicId === 'af-falling-deflection'),
    'should find Section 22.13 Deflection of falling bodies topic',
  );

  const secResults = searchPhysicsContent('22.15');
  assert.ok(
    secResults.some((r) => r.params?.topicId === 'af-atmospheric-oceanic'),
    'should match Section 22.15 Atmospheric and oceanic circulation topic',
  );
});

test('searching "first variation", "brachistochrone", "isoperimetric", "euler-lagrange", and "23.10" finds Chapter 23 topics and simulations', () => {
  const fvResults = searchPhysicsContent('first variation');
  assert.ok(
    fvResults.some((r) => r.category === 'Topic' && r.params?.topicId === 'cv-first-variation'),
    'should find Section 23.3 First variation topic',
  );
  assert.ok(
    fvResults.some((r) => r.category === 'Simulation' && r.params?.simId === 'cv-functionals-variation'),
    'should find cv-functionals-variation simulation',
  );

  const brachResults = searchPhysicsContent('brachistochrone');
  assert.ok(
    brachResults.some((r) => r.params?.topicId === 'cv-variational-principles'),
    'should find Section 23.2 Variational principles topic via brachistochrone',
  );
  assert.ok(
    brachResults.some((r) => r.category === 'Simulation' && r.params?.simId === 'cv-stationary-action-euler'),
    'should find cv-stationary-action-euler simulation',
  );

  const isoResults = searchPhysicsContent('isoperimetric');
  assert.ok(
    isoResults.some((r) => r.params?.topicId === 'cv-isoperimetric-problems'),
    'should find Section 23.9 Isoperimetric problems topic',
  );
  assert.ok(
    isoResults.some((r) => r.category === 'Simulation' && r.params?.simId === 'cv-constraints-isoperimetric'),
    'should find cv-constraints-isoperimetric simulation',
  );

  const elResults = searchPhysicsContent('euler-lagrange');
  assert.ok(
    elResults.some((r) => r.params?.topicId === 'cv-euler-lagrange'),
    'should find Section 23.5 Euler-Lagrange equation topic',
  );

  const secResults = searchPhysicsContent('23.10');
  assert.ok(
    secResults.some((r) => r.params?.topicId === 'cv-mechanical-applications'),
    'should match Section 23.10 Applications to mechanical systems topic',
  );
});

test('searching "generalized coordinates", "d\'alembert", "nonholonomic", "cyclic coordinates", and "24.22" finds Chapter 24 topics and simulations', () => {
  const genResults = searchPhysicsContent('generalized coordinates');
  assert.ok(
    genResults.some((r) => r.category === 'Topic' && r.params?.topicId === 'lm-generalized-coordinates'),
    'should find Section 24.1 Generalized coordinates topic',
  );
  assert.ok(
    genResults.some((r) => r.category === 'Simulation' && r.params?.simId === 'lm-coords-virtual-work'),
    'should find lm-coords-virtual-work simulation',
  );

  const dalResults = searchPhysicsContent("d'alembert's principle");
  assert.ok(
    dalResults.some((r) => r.params?.topicId === 'lm-dalemberts-principle'),
    'should find Section 24.10 DAlemberts principle topic',
  );

  const nonholResults = searchPhysicsContent('nonholonomic');
  assert.ok(
    nonholResults.some((r) => r.params?.topicId === 'lm-nonholonomic-constraints'),
    'should find Section 24.14 Nonholonomic constraints topic',
  );

  const cycResults = searchPhysicsContent('cyclic coordinates');
  assert.ok(
    cycResults.some((r) => r.params?.topicId === 'lm-cyclic-coordinates'),
    'should find Section 24.16 Cyclic coordinates topic',
  );
  assert.ok(
    cycResults.some((r) => r.category === 'Simulation' && r.params?.simId === 'lm-cyclic-energy-em'),
    'should find lm-cyclic-energy-em simulation',
  );

  const secResults = searchPhysicsContent('24.22');
  assert.ok(
    secResults.some((r) => r.params?.topicId === 'lm-advantages'),
    'should match Section 24.22 Advantages of Lagrangian mechanics topic',
  );
});

test('searching "noether", "gauge transformations", "laplace-runge-lenz", and "25.11" finds Chapter 25 topics and simulations', () => {
  const noetherResults = searchPhysicsContent("noether's theorem");
  assert.ok(
    noetherResults.some((r) => r.category === 'Topic' && r.params?.topicId === 'sc-noethers-theorem'),
    'should find Section 25.6 Noethers theorem topic',
  );
  assert.ok(
    noetherResults.some((r) => r.category === 'Simulation' && r.params?.simId === 'sc-continuous-noether'),
    'should find sc-continuous-noether simulation',
  );

  const gaugeResults = searchPhysicsContent('gauge transformations');
  assert.ok(
    gaugeResults.some((r) => r.params?.topicId === 'sc-gauge-transformations'),
    'should find Section 25.10 Gauge transformations topic',
  );
  assert.ok(
    gaugeResults.some((r) => r.category === 'Simulation' && r.params?.simId === 'sc-gauge-invariance'),
    'should find sc-gauge-invariance simulation',
  );

  const lrlResults = searchPhysicsContent('laplace-runge-lenz');
  assert.ok(
    lrlResults.some((r) => r.params?.topicId === 'sc-generalized-conservation'),
    'should find Section 25.11 Generalized conservation laws via LRL',
  );
  assert.ok(
    lrlResults.some((r) => r.category === 'Simulation' && r.params?.simId === 'sc-generalized-invariants'),
    'should find sc-generalized-invariants simulation',
  );

  const secResults = searchPhysicsContent('25.11');
  assert.ok(
    secResults.some((r) => r.params?.topicId === 'sc-generalized-conservation'),
    'should match Section 25.11 Generalized conservation laws topic',
  );
});

test('searching "legendre", "poisson brackets", "liouville", "action-angle", and "26.19" finds Chapter 26 topics and simulations', () => {
  const legResults = searchPhysicsContent('legendre transformations');
  assert.ok(
    legResults.some((r) => r.category === 'Topic' && r.params?.topicId === 'hm-legendre-transforms'),
    'should find Section 26.2 Legendre transformations topic',
  );
  assert.ok(
    legResults.some((r) => r.category === 'Simulation' && r.params?.simId === 'hm-phase-portrait'),
    'should find hm-phase-portrait simulation',
  );

  const liouvilleResults = searchPhysicsContent("liouville's theorem");
  assert.ok(
    liouvilleResults.some((r) => r.params?.topicId === 'hm-liouville-theorem'),
    'should find Section 26.15 Liouville theorem topic',
  );
  assert.ok(
    liouvilleResults.some((r) => r.category === 'Simulation' && r.params?.simId === 'hm-liouville-symplectic'),
    'should find hm-liouville-symplectic simulation',
  );

  const aaResults = searchPhysicsContent('action-angle');
  assert.ok(
    aaResults.some((r) => r.params?.topicId === 'hm-action-angle'),
    'should find Section 26.17 Action-angle variables topic',
  );
  assert.ok(
    aaResults.some((r) => r.category === 'Simulation' && r.params?.simId === 'hm-canonical-action-angle'),
    'should find hm-canonical-action-angle simulation',
  );

  const pbResults = searchPhysicsContent('poisson brackets');
  assert.ok(
    pbResults.some((r) => r.params?.topicId === 'hm-poisson-brackets'),
    'should find Section 26.11 Poisson brackets topic',
  );
  assert.ok(
    pbResults.some((r) => r.category === 'Simulation' && r.params?.simId === 'hm-hamilton-jacobi-poisson'),
    'should find hm-hamilton-jacobi-poisson simulation',
  );

  const secResults = searchPhysicsContent('26.19');
  assert.ok(
    secResults.some((r) => r.params?.topicId === 'hm-applications'),
    'should match Section 26.19 Applications of Hamiltonian mechanics topic',
  );
});

test('searching "secular terms", "lindstedt", "adiabatic invariants", "nonlinear response", and "27.12" finds Chapter 27 topics and simulations', () => {
  const secTermsResults = searchPhysicsContent('secular terms');
  assert.ok(
    secTermsResults.some((r) => r.category === 'Topic' && r.params?.topicId === 'pt-secular-terms'),
    'should find Section 27.6 Secular terms topic',
  );
  assert.ok(
    secTermsResults.some((r) => r.category === 'Simulation' && r.params?.simId === 'pt-regular-secular'),
    'should find pt-regular-secular simulation',
  );

  const lpResults = searchPhysicsContent('lindstedt');
  assert.ok(
    lpResults.some((r) => r.params?.topicId === 'pt-lindstedt-poincare'),
    'should find Section 27.7 Lindstedt-Poincaré method topic',
  );
  assert.ok(
    lpResults.some((r) => r.category === 'Simulation' && r.params?.simId === 'pt-lindstedt-multiscale'),
    'should find pt-lindstedt-multiscale simulation',
  );

  const adResults = searchPhysicsContent('adiabatic invariants');
  assert.ok(
    adResults.some((r) => r.params?.topicId === 'pt-adiabatic-invariants'),
    'should find Section 27.11 Adiabatic invariants topic',
  );
  assert.ok(
    adResults.some((r) => r.category === 'Simulation' && r.params?.simId === 'pt-canonical-adiabatic'),
    'should find pt-canonical-adiabatic simulation',
  );

  const resResults = searchPhysicsContent('nonlinear response');
  assert.ok(
    resResults.some((r) => r.params?.topicId === 'pt-resonance-nonlinear'),
    'should find Section 27.12 Resonance and nonlinear response topic',
  );
  assert.ok(
    resResults.some((r) => r.category === 'Simulation' && r.params?.simId === 'pt-nonlinear-resonance'),
    'should find pt-nonlinear-resonance simulation',
  );

  const sec27Results = searchPhysicsContent('27.12');
  assert.ok(
    sec27Results.some((r) => r.params?.topicId === 'pt-resonance-nonlinear'),
    'should match Section 27.12 Resonance and nonlinear response topic',
  );
});

test('searching "limit cycles", "hopf bifurcation", "lyapunov exponents", "logistic map", and "28.22" finds Chapter 28 topics and simulations', () => {
  const lcResults = searchPhysicsContent('limit cycles');
  assert.ok(
    lcResults.some((r) => r.category === 'Topic' && r.params?.topicId === 'nd-limit-cycles'),
    'should find Section 28.8 Limit cycles topic',
  );
  assert.ok(
    lcResults.some((r) => r.category === 'Simulation' && r.params?.simId === 'nd-phase-stability'),
    'should find nd-phase-stability simulation',
  );

  const hopfResults = searchPhysicsContent('hopf bifurcation');
  assert.ok(
    hopfResults.some((r) => r.params?.topicId === 'nd-hopf-bifurcation'),
    'should find Section 28.12 Hopf bifurcation topic',
  );
  assert.ok(
    hopfResults.some((r) => r.category === 'Simulation' && r.params?.simId === 'nd-bifurcations'),
    'should find nd-bifurcations simulation',
  );

  const logResults = searchPhysicsContent('logistic map');
  assert.ok(
    logResults.some((r) => r.params?.topicId === 'nd-logistic-map'),
    'should find Section 28.18 Logistic map topic',
  );
  assert.ok(
    logResults.some((r) => r.category === 'Simulation' && r.params?.simId === 'nd-maps-chaos-lorenz'),
    'should find nd-maps-chaos-lorenz simulation',
  );

  const kamResults = searchPhysicsContent('kam theory');
  assert.ok(
    kamResults.some((r) => r.params?.topicId === 'nd-kam-theory'),
    'should find Section 28.22 KAM theory topic',
  );
  assert.ok(
    kamResults.some((r) => r.category === 'Simulation' && r.params?.simId === 'nd-pendulum-kam'),
    'should find nd-pendulum-kam simulation',
  );

  const sec28Results = searchPhysicsContent('28.22');
  assert.ok(
    sec28Results.some((r) => r.params?.topicId === 'nd-kam-theory'),
    'should match Section 28.22 KAM theory topic',
  );
});

test('searching "deformation gradient", "cauchy stress", "bernoulli", "navier-stokes", and "29.24" finds Chapter 29 topics and simulations', () => {
  const defResults = searchPhysicsContent('deformation gradient');
  assert.ok(
    defResults.some((r) => r.category === 'Topic' && r.params?.topicId === 'cm-deformation-gradient'),
    'should find Section 29.5 Deformation gradient topic',
  );
  assert.ok(
    defResults.some((r) => r.category === 'Simulation' && r.params?.simId === 'cm-kinematics-strain'),
    'should find cm-kinematics-strain simulation',
  );

  const cauchyResults = searchPhysicsContent('cauchy stress');
  assert.ok(
    cauchyResults.some((r) => r.params?.topicId === 'cm-cauchy-stress-theorem'),
    'should find Section 29.8 Cauchy stress theorem topic',
  );
  assert.ok(
    cauchyResults.some((r) => r.category === 'Simulation' && r.params?.simId === 'cm-cauchy-stress-elastic'),
    'should find cm-cauchy-stress-elastic simulation',
  );

  const bernResults = searchPhysicsContent('bernoulli');
  assert.ok(
    bernResults.some((r) => r.params?.topicId === 'cm-bernoulli-theorem'),
    'should find Section 29.19 Bernoullis theorem topic',
  );
  assert.ok(
    bernResults.some((r) => r.category === 'Simulation' && r.params?.simId === 'cm-euler-bernoulli-vortex'),
    'should find cm-euler-bernoulli-vortex simulation',
  );

  const nsResults = searchPhysicsContent('navier-stokes');
  assert.ok(
    nsResults.some((r) => r.params?.topicId === 'cm-navier-stokes'),
    'should find Section 29.21 Navier-Stokes equations topic',
  );
  assert.ok(
    nsResults.some((r) => r.category === 'Simulation' && r.params?.simId === 'cm-navier-stokes-waves'),
    'should find cm-navier-stokes-waves simulation',
  );

  const sec29Results = searchPhysicsContent('29.24');
  assert.ok(
    sec29Results.some((r) => r.params?.topicId === 'cm-waves-continuous'),
    'should match Section 29.24 Waves in continuous media topic',
  );
});

test('searching "lorentz transformations", "simultaneity", "time dilation", "energy-momentum", and "30.13" finds Chapter 30 topics and simulations', () => {
  const lorResults = searchPhysicsContent('lorentz transformations');
  assert.ok(
    lorResults.some((r) => r.category === 'Topic' && r.params?.topicId === 'sr-lorentz-transformations'),
    'should find Section 30.4 Lorentz transformations topic',
  );
  assert.ok(
    lorResults.some((r) => r.category === 'Simulation' && r.params?.simId === 'sr-lorentz-minkowski'),
    'should find sr-lorentz-minkowski simulation',
  );

  const simuResults = searchPhysicsContent('simultaneity');
  assert.ok(
    simuResults.some((r) => r.params?.topicId === 'sr-simultaneity'),
    'should find Section 30.5 Relativity of simultaneity topic',
  );

  const dilResults = searchPhysicsContent('time dilation');
  assert.ok(
    dilResults.some((r) => r.params?.topicId === 'sr-time-dilation'),
    'should find Section 30.6 Time dilation topic',
  );
  assert.ok(
    dilResults.some((r) => r.category === 'Simulation' && r.params?.simId === 'sr-dilation-contraction'),
    'should find sr-dilation-contraction simulation',
  );

  const emResults = searchPhysicsContent('energy-momentum');
  assert.ok(
    emResults.some((r) => r.params?.topicId === 'sr-energy-momentum'),
    'should find Section 30.11 Energy-momentum relation topic',
  );
  assert.ok(
    emResults.some((r) => r.category === 'Simulation' && r.params?.simId === 'sr-energy-dynamics'),
    'should find sr-energy-dynamics simulation',
  );

  const sec30Results = searchPhysicsContent('30.13');
  assert.ok(
    sec30Results.some((r) => r.params?.topicId === 'sr-particle-dynamics'),
    'should match Section 30.13 Relativistic particle dynamics topic',
  );
});

test('searching "liouville equation", "canonical ensemble", "equipartition theorem", "maxwell-boltzmann", and "31.14" finds Chapter 31 topics and simulations', () => {
  const lioResults = searchPhysicsContent('liouville equation');
  assert.ok(
    lioResults.some((r) => r.category === 'Topic' && r.params?.topicId === 'sm-liouville-equation'),
    'should find Section 31.4 Liouville equation topic',
  );
  assert.ok(
    lioResults.some((r) => r.category === 'Simulation' && r.params?.simId === 'sm-phase-liouville'),
    'should find sm-phase-liouville simulation',
  );

  const canResults = searchPhysicsContent('canonical ensemble');
  assert.ok(
    canResults.some((r) => r.params?.topicId === 'sm-canonical'),
    'should find Section 31.7 Canonical ensemble topic',
  );
  assert.ok(
    canResults.some((r) => r.category === 'Simulation' && r.params?.simId === 'sm-ensembles-partition'),
    'should find sm-ensembles-partition simulation',
  );

  const eqResults = searchPhysicsContent('equipartition theorem');
  assert.ok(
    eqResults.some((r) => r.params?.topicId === 'sm-equipartition'),
    'should find Section 31.10 Equipartition theorem topic',
  );
  assert.ok(
    eqResults.some((r) => r.category === 'Simulation' && r.params?.simId === 'sm-equipartition-maxwell'),
    'should find sm-equipartition-maxwell simulation',
  );

  const mbResults = searchPhysicsContent('maxwell-boltzmann');
  assert.ok(
    mbResults.some((r) => r.params?.topicId === 'sm-maxwell-boltzmann'),
    'should find Section 31.11 Maxwell-Boltzmann distribution topic',
  );

  const sec31Results = searchPhysicsContent('31.14');
  assert.ok(
    sec31Results.some((r) => r.params?.topicId === 'sm-stat-interp-mechanics'),
    'should match Section 31.14 Statistical interpretation of classical mechanics topic',
  );
});

test('searching "runge-kutta", "velocity-verlet", "symplectic", and "32.16" finds Chapter 32 topics and simulations', () => {
  const rkResults = searchPhysicsContent('runge-kutta');
  assert.ok(
    rkResults.some((r) => r.category === 'Topic' && r.params?.topicId === 'nm-rk4'),
    'should find Section 32.6 Fourth-order Runge-Kutta method topic',
  );
  assert.ok(
    rkResults.some((r) => r.category === 'Simulation' && r.params?.simId === 'nm-euler-rk4'),
    'should find nm-euler-rk4 simulation',
  );

  const verletResults = searchPhysicsContent('velocity-verlet');
  assert.ok(
    verletResults.some((r) => r.params?.topicId === 'nm-verlet-algorithms'),
    'should find Section 32.12 Verlet and velocity-Verlet algorithms topic',
  );
  assert.ok(
    verletResults.some((r) => r.category === 'Simulation' && r.params?.simId === 'nm-symplectic-verlet'),
    'should find nm-symplectic-verlet simulation',
  );

  const sympResults = searchPhysicsContent('symplectic');
  assert.ok(
    sympResults.some((r) => r.params?.topicId === 'nm-symplectic'),
    'should find Section 32.11 Symplectic integrators topic',
  );

  const sec32Results = searchPhysicsContent('32.16');
  assert.ok(
    sec32Results.some((r) => r.params?.topicId === 'nm-computational-vis'),
    'should match Section 32.16 Computational visualization topic',
  );
});

test('searching "lennard-jones", "periodic boundary", "radial distribution", "mean-square displacement", and "33.17" finds Chapter 33 topics and simulations', () => {
  const ljResults = searchPhysicsContent('lennard-jones');
  assert.ok(
    ljResults.some((r) => r.category === 'Topic' && r.params?.topicId === 'md-lennard-jones'),
    'should find Section 33.4 Lennard-Jones potential topic',
  );
  assert.ok(
    ljResults.some((r) => r.category === 'Simulation' && r.params?.simId === 'md-lennard-jones-forces'),
    'should find md-lennard-jones-forces simulation',
  );

  const pbcResults = searchPhysicsContent('periodic boundary');
  assert.ok(
    pbcResults.some((r) => r.params?.topicId === 'md-periodic-boundary'),
    'should find Section 33.8 Periodic boundary conditions topic',
  );
  assert.ok(
    pbcResults.some((r) => r.category === 'Simulation' && r.params?.simId === 'md-pbc-verlet'),
    'should find md-pbc-verlet simulation',
  );

  const rdfResults = searchPhysicsContent('radial distribution');
  assert.ok(
    rdfResults.some((r) => r.params?.topicId === 'md-radial-distribution'),
    'should find Section 33.14 Radial distribution functions topic',
  );
  assert.ok(
    rdfResults.some((r) => r.category === 'Simulation' && r.params?.simId === 'md-structure-transport'),
    'should find md-structure-transport simulation',
  );

  const msdResults = searchPhysicsContent('mean-square displacement');
  assert.ok(
    msdResults.some((r) => r.params?.topicId === 'md-msd'),
    'should find Section 33.15 Mean-square displacement topic',
  );

  const sec33Results = searchPhysicsContent('33.17');
  assert.ok(
    sec33Results.some((r) => r.params?.topicId === 'md-statistical-analysis'),
    'should match Section 33.17 Statistical analysis of trajectories topic',
  );
});

test('searching "lagrange points", "roche limit", "tidal interactions", "orbital resonances", and "34.11" finds Chapter 34 topics and simulations', () => {
  const lagrangeResults = searchPhysicsContent('lagrange points');
  assert.ok(
    lagrangeResults.some((r) => r.category === 'Topic' && r.params?.topicId === 'cel-lagrange-points'),
    'should find Section 34.4 Lagrange points topic',
  );
  assert.ok(
    lagrangeResults.some((r) => r.category === 'Simulation' && r.params?.simId === 'cel-cr3bp-lagrange-hill'),
    'should find cel-cr3bp-lagrange-hill simulation',
  );

  const rocheResults = searchPhysicsContent('roche limit');
  assert.ok(
    rocheResults.some((r) => r.params?.topicId === 'cel-roche-limit'),
    'should find Section 34.6 Roche limit topic',
  );
  assert.ok(
    rocheResults.some((r) => r.category === 'Simulation' && r.params?.simId === 'cel-roche-tides'),
    'should find cel-roche-tides simulation',
  );

  const tidalResults = searchPhysicsContent('tidal interactions');
  assert.ok(
    tidalResults.some((r) => r.params?.topicId === 'cel-tidal-interactions'),
    'should find Section 34.7 Tidal interactions topic',
  );

  const resResults = searchPhysicsContent('orbital resonances');
  assert.ok(
    resResults.some((r) => r.params?.topicId === 'cel-orbital-resonances'),
    'should find Section 34.10 Orbital resonances topic',
  );
  assert.ok(
    resResults.some((r) => r.category === 'Simulation' && r.params?.simId === 'cel-perturbations-resonances'),
    'should find cel-perturbations-resonances simulation',
  );

  const sec34Results = searchPhysicsContent('34.11');
  assert.ok(
    sec34Results.some((r) => r.params?.topicId === 'cel-planetary-stability'),
    'should match Section 34.11 Planetary stability topic',
  );
});

test('searching "quaternions", "gimbal lock", "dzhanibekov", "nutation", and "35.12" finds Chapter 35 topics and simulations', () => {
  const quatResults = searchPhysicsContent('quaternions');
  assert.ok(
    quatResults.some((r) => r.category === 'Topic' && r.params?.topicId === 'arg-quaternions'),
    'should find Section 35.3 Quaternions topic',
  );
  assert.ok(
    quatResults.some((r) => r.category === 'Simulation' && r.params?.simId === 'arg-attitude-kinematics'),
    'should find arg-attitude-kinematics simulation',
  );

  const gimbalResults = searchPhysicsContent('gimbal lock');
  assert.ok(
    gimbalResults.some((r) => r.params?.topicId === 'arg-euler-angles'),
    'should find Section 35.2 Euler angles topic via gimbal lock',
  );

  const dzhResults = searchPhysicsContent('dzhanibekov');
  assert.ok(
    dzhResults.some((r) => r.params?.topicId === 'arg-torque-free-motion' || r.params?.topicId === 'arg-stability-rotation'),
    'should find Chapter 35 torque-free or stability topic via dzhanibekov',
  );
  assert.ok(
    dzhResults.some((r) => r.category === 'Simulation' && r.params?.simId === 'arg-torque-free-polhode'),
    'should find arg-torque-free-polhode simulation',
  );

  const nutResults = searchPhysicsContent('nutation');
  assert.ok(
    nutResults.some((r) => r.params?.topicId === 'arg-nutation'),
    'should find Section 35.10 Nutation topic',
  );
  assert.ok(
    nutResults.some((r) => r.category === 'Simulation' && r.params?.simId === 'arg-heavy-top-nutation'),
    'should find arg-heavy-top-nutation simulation',
  );

  const sec35Results = searchPhysicsContent('35.12');
  assert.ok(
    sec35Results.some((r) => r.params?.topicId === 'arg-aerospace-applications'),
    'should match Section 35.12 Applications in aerospace engineering topic',
  );
});

test('searching "signorini", "stronge", "delassus", "rolling", and "36.9" finds Chapter 36 topics and simulations', () => {
  const sigResults = searchPhysicsContent('signorini');
  assert.ok(
    sigResults.some((r) => r.category === 'Topic' && r.params?.topicId === 'cim-unilateral-constraints'),
    'should find Section 36.1 Unilateral constraints topic via signorini',
  );
  assert.ok(
    sigResults.some((r) => r.category === 'Simulation' && r.params?.simId === 'cim-unilateral-friction'),
    'should find cim-unilateral-friction simulation',
  );

  const strongeResults = searchPhysicsContent('stronge');
  assert.ok(
    strongeResults.some((r) => r.params?.topicId === 'cim-restitution-laws'),
    'should find Section 36.6 Restitution laws topic via stronge',
  );
  assert.ok(
    strongeResults.some((r) => r.category === 'Simulation' && r.params?.simId === 'cim-impulse-restitution'),
    'should find cim-impulse-restitution simulation',
  );

  const delassusResults = searchPhysicsContent('delassus');
  assert.ok(
    delassusResults.some((r) => r.params?.topicId === 'cim-simultaneous-impacts'),
    'should find Section 36.7 Multiple simultaneous impacts topic via delassus',
  );
  assert.ok(
    delassusResults.some((r) => r.category === 'Simulation' && r.params?.simId === 'cim-simultaneous-cradle'),
    'should find cim-simultaneous-cradle simulation',
  );

  const rollResults = searchPhysicsContent('rolling and slipping');
  assert.ok(
    rollResults.some((r) => r.params?.topicId === 'cim-rolling-slipping'),
    'should find Section 36.8 Rolling and slipping contact topic',
  );
  assert.ok(
    rollResults.some((r) => r.category === 'Simulation' && r.params?.simId === 'cim-rolling-slip-contact'),
    'should find cim-rolling-slip-contact simulation',
  );

  const sec36Results = searchPhysicsContent('36.9');
  assert.ok(
    sec36Results.some((r) => r.params?.topicId === 'cim-rigid-body-contact'),
    'should match Section 36.9 Rigid-body contact dynamics topic',
  );
});

test('searching "mathieu", "duffing", "van der pol", "synchronization", and "37.9" finds Chapter 37 topics and simulations', () => {
  const mathieuResults = searchPhysicsContent('mathieu');
  assert.ok(
    mathieuResults.some((r) => r.category === 'Topic' && r.params?.topicId === 'ocm-mathieu-equation'),
    'should find Section 37.2 Mathieu equation topic',
  );
  assert.ok(
    mathieuResults.some((r) => r.category === 'Simulation' && r.params?.simId === 'ocm-mathieu-parametric'),
    'should find ocm-mathieu-parametric simulation',
  );

  const duffingResults = searchPhysicsContent('duffing oscillator');
  assert.ok(
    duffingResults.some((r) => r.params?.topicId === 'ocm-duffing-oscillator'),
    'should find Section 37.5 Duffing oscillator topic',
  );
  assert.ok(
    duffingResults.some((r) => r.category === 'Simulation' && r.params?.simId === 'ocm-duffing-vdp'),
    'should find ocm-duffing-vdp simulation',
  );

  const vdpResults = searchPhysicsContent('van der pol');
  assert.ok(
    vdpResults.some((r) => r.params?.topicId === 'ocm-van-der-pol'),
    'should find Section 37.6 Van der Pol oscillator topic',
  );

  const syncResults = searchPhysicsContent('synchronization');
  assert.ok(
    syncResults.some((r) => r.params?.topicId === 'ocm-energy-synchronization'),
    'should find Section 37.8 Energy transfer and synchronization topic',
  );
  assert.ok(
    syncResults.some((r) => r.category === 'Simulation' && r.params?.simId === 'ocm-coupled-sync'),
    'should find ocm-coupled-sync simulation',
  );

  const sec37Results = searchPhysicsContent('37.9');
  assert.ok(
    sec37Results.some((r) => r.params?.topicId === 'ocm-periodic-stability'),
    'should match Section 37.9 Stability of periodic solutions topic',
  );
});

test('searching "maupertuis", "routhian", "symplectic", "geometric phase", and "38.10" finds Chapter 38 topics and simulations', () => {
  const maupResults = searchPhysicsContent('maupertuis');
  assert.ok(
    maupResults.some((r) => r.category === 'Topic' && r.params?.topicId === 'vgm-maupertuis-principle'),
    'should find Section 38.2 Maupertuis principle topic',
  );
  assert.ok(
    maupResults.some((r) => r.category === 'Simulation' && r.params?.simId === 'vgm-action-geodesics'),
    'should find vgm-action-geodesics simulation',
  );

  const routhResults = searchPhysicsContent('routhian');
  assert.ok(
    routhResults.some((r) => r.params?.topicId === 'vgm-routhian-reduction'),
    'should find Section 38.4 Routhian reduction topic',
  );
  assert.ok(
    routhResults.some((r) => r.category === 'Simulation' && r.params?.simId === 'vgm-routhian-reduction'),
    'should find vgm-routhian-reduction simulation',
  );

  const casimirResults = searchPhysicsContent('casimir');
  assert.ok(
    casimirResults.some((r) => r.params?.topicId === 'vgm-poisson-manifolds'),
    'should find Section 38.7 Poisson manifolds topic via casimir',
  );
  assert.ok(
    casimirResults.some((r) => r.category === 'Simulation' && r.params?.simId === 'vgm-symplectic-poisson'),
    'should find vgm-symplectic-poisson simulation',
  );

  const hannayResults = searchPhysicsContent('geometric phase');
  assert.ok(
    hannayResults.some((r) => r.params?.topicId === 'vgm-geometric-phases'),
    'should find Section 38.9 Geometric phases topic',
  );
  assert.ok(
    hannayResults.some((r) => r.category === 'Simulation' && r.params?.simId === 'vgm-action-angle-phases'),
    'should find vgm-action-angle-phases simulation',
  );

  const sec38Results = searchPhysicsContent('38.10');
  assert.ok(
    sec38Results.some((r) => r.params?.topicId === 'vgm-rigid-body-apps'),
    'should match Section 38.10 Applications to rigid-body dynamics topic',
  );
});

test('searching "electricity and magnetism", "quantization", "lorentz", "constants", and "1.15" finds E&M Chapter 1 subject, topics, and simulations', () => {
  const subjectResults = searchPhysicsContent('electricity and magnetism');
  assert.ok(
    subjectResults.some((r) => r.category === 'Subject' && r.params?.subjectId === 'electricity-magnetism'),
    'should find Electricity and Magnetism subject',
  );
  assert.ok(
    subjectResults.some((r) => r.category === 'Chapter' && r.params?.chapterId === 'em-intro'),
    'should find E&M Chapter 1 Introduction to Electricity and Magnetism',
  );

  const quantResults = searchPhysicsContent('quantization');
  assert.ok(
    quantResults.some((r) => r.category === 'Topic' && r.params?.topicId === 'em-quantization-charge'),
    'should find Section 1.7 Quantization of electric charge topic',
  );
  assert.ok(
    quantResults.some((r) => r.category === 'Simulation' && r.params?.simId === 'em-intro-charge-conservation'),
    'should find em-intro-charge-conservation simulation',
  );

  const lorentzResults = searchPhysicsContent('lorentz');
  assert.ok(
    lorentzResults.some((r) => r.params?.topicId === 'em-electromagnetic-interactions'),
    'should find Section 1.10 Electromagnetic interactions topic via Lorentz',
  );
  assert.ok(
    lorentzResults.some((r) => r.category === 'Simulation' && r.params?.simId === 'em-intro-coulomb-lorentz'),
    'should find em-intro-coulomb-lorentz simulation',
  );

  const constResults = searchPhysicsContent('impedance');
  assert.ok(
    constResults.some((r) => r.params?.topicId === 'em-constants'),
    'should find Section 1.13 Electromagnetic constants topic',
  );
  assert.ok(
    constResults.some((r) => r.category === 'Simulation' && r.params?.simId === 'em-intro-units-constants'),
    'should find em-intro-units-constants simulation',
  );

  const sec15Results = searchPhysicsContent('1.15');
  assert.ok(
    sec15Results.some((r) => r.params?.topicId === 'em-classical-relativistic'),
    'should match Section 1.15 Classical and relativistic electromagnetism topic',
  );
});

test('searching "mathematical tools for electromagnetism", "divergence theorem", "spherical coordinates", "dirac delta", and "2.26" finds E&M Chapter 2 topics and simulations', () => {
  const chapterResults = searchPhysicsContent('mathematical tools for electromagnetism');
  assert.ok(
    chapterResults.some((r) => r.category === 'Chapter' && r.params?.chapterId === 'em-math-tools'),
    'should find E&M Chapter 2 Mathematical Tools for Electromagnetism',
  );

  const gaussResults = searchPhysicsContent('divergence theorem');
  assert.ok(
    gaussResults.some((r) => r.category === 'Topic' && r.params?.topicId === 'em-math-divergence-theorem'),
    'should find Section 2.13 Divergence theorem topic',
  );
  assert.ok(
    gaussResults.some((r) => r.category === 'Simulation' && r.params?.simId === 'em-math-vector-calculus'),
    'should find em-math-vector-calculus simulation',
  );

  const sphericalResults = searchPhysicsContent('spherical coordinates');
  assert.ok(
    sphericalResults.some((r) => r.category === 'Topic' && r.params?.topicId === 'em-math-spherical'),
    'should find Section 2.19 Spherical coordinates topic',
  );
  assert.ok(
    sphericalResults.some((r) => r.category === 'Simulation' && r.params?.simId === 'em-math-coordinates'),
    'should find em-math-coordinates simulation',
  );

  const deltaResults = searchPhysicsContent('dirac delta');
  assert.ok(
    deltaResults.some((r) => r.category === 'Topic' && r.params?.topicId === 'em-math-delta-function'),
    'should find Section 2.20 Delta function topic',
  );
  assert.ok(
    deltaResults.some((r) => r.category === 'Simulation' && r.params?.simId === 'em-math-delta-fourier-phasor'),
    'should find em-math-delta-fourier-phasor simulation',
  );

  const poissonResults = searchPhysicsContent('laplace poisson');
  assert.ok(
    poissonResults.some((r) => r.category === 'Topic' && r.params?.topicId === 'em-math-laplace-poisson'),
    'should match Section 2.26 Laplace and Poisson differential equations topic via laplace poisson',
  );
  assert.ok(
    poissonResults.some((r) => r.category === 'Simulation' && r.params?.simId === 'em-math-helmholtz-bvp'),
    'should find em-math-helmholtz-bvp simulation',
  );

  const sec26Results = searchPhysicsContent('2.26');
  assert.ok(
    sec26Results.some((r) => r.category === 'Topic' && r.params?.topicId === 'em-math-laplace-poisson'),
    'should match Section 2.26 Laplace and Poisson differential equations topic',
  );
});

test('searching "coulomb", "charging by induction", "superposition principle", "line charge distributions", and "3.17" finds E&M Chapter 3 topics and simulations', () => {
  const ch3Results = searchPhysicsContent("coulomb's law");
  assert.ok(
    ch3Results.some((r) => r.category === 'Chapter' && r.params?.chapterId === 'em-coulomb'),
    'should find E&M Chapter 3 Electric Charge and Coulomb Law',
  );

  const indResults = searchPhysicsContent('charging by induction');
  assert.ok(
    indResults.some((r) => r.category === 'Topic' && r.params?.topicId === 'em-coulomb-charging-induction'),
    'should find Section 3.7 Charging by induction topic',
  );
  assert.ok(
    indResults.some((r) => r.category === 'Simulation' && r.params?.simId === 'em-coulomb-charge-charging'),
    'should find em-coulomb-charge-charging simulation',
  );

  const supResults = searchPhysicsContent('superposition principle');
  assert.ok(
    supResults.some((r) => r.category === 'Topic' && r.params?.topicId === 'em-coulomb-superposition'),
    'should find Section 3.10 Superposition principle topic',
  );
  assert.ok(
    supResults.some((r) => r.category === 'Simulation' && r.params?.simId === 'em-coulomb-point-superposition'),
    'should find em-coulomb-point-superposition simulation',
  );

  const lineResults = searchPhysicsContent('line charge distributions');
  assert.ok(
    lineResults.some((r) => r.category === 'Topic' && r.params?.topicId === 'em-coulomb-line-charge'),
    'should find Section 3.13 Line charge distributions topic',
  );
  assert.ok(
    lineResults.some((r) => r.category === 'Simulation' && r.params?.simId === 'em-coulomb-continuous-distributions'),
    'should find em-coulomb-continuous-distributions simulation',
  );

  const eqResults = searchPhysicsContent('electrostatic equilibrium');
  assert.ok(
    eqResults.some((r) => r.category === 'Topic' && r.params?.topicId === 'em-coulomb-electrostatic-equilibrium'),
    'should find Section 3.16 Electrostatic equilibrium topic',
  );
  assert.ok(
    eqResults.some((r) => r.category === 'Simulation' && r.params?.simId === 'em-coulomb-equilibrium-apps'),
    'should find em-coulomb-equilibrium-apps simulation',
  );

  const sec17Results = searchPhysicsContent('3.17');
  assert.ok(
    sec17Results.some((r) => r.category === 'Topic' && r.params?.topicId === 'em-coulomb-applications'),
    'should match Section 3.17 Applications of Coulomb law topic',
  );
});

test('searching "electric field", "uniformly charged disk", "electric dipole", "electric flux", and "4.21" finds E&M Chapter 4 topics and simulations', () => {
  const ch4Results = searchPhysicsContent('electric field');
  assert.ok(
    ch4Results.some((r) => r.category === 'Chapter' && r.params?.chapterId === 'em-electric-field'),
    'should find E&M Chapter 4 Electric Field',
  );

  const supResults = searchPhysicsContent('superposition of electric fields');
  assert.ok(
    supResults.some((r) => r.category === 'Topic' && r.params?.topicId === 'em-ef-superposition'),
    'should find Section 4.5 Superposition of electric fields topic',
  );
  assert.ok(
    supResults.some((r) => r.category === 'Simulation' && r.params?.simId === 'em-ef-point-superposition'),
    'should find em-ef-point-superposition simulation',
  );

  const diskResults = searchPhysicsContent('uniformly charged disk');
  assert.ok(
    diskResults.some((r) => r.category === 'Topic' && r.params?.topicId === 'em-ef-charged-disk'),
    'should find Section 4.9 Electric field of a uniformly charged disk topic',
  );
  assert.ok(
    diskResults.some((r) => r.category === 'Simulation' && r.params?.simId === 'em-ef-continuous-distributions'),
    'should find em-ef-continuous-distributions simulation',
  );

  const dipoleResults = searchPhysicsContent('electric dipole in a uniform electric field');
  assert.ok(
    dipoleResults.some((r) => r.category === 'Topic' && r.params?.topicId === 'em-ef-dipole-uniform'),
    'should find Section 4.16 Electric dipole in a uniform electric field topic',
  );
  assert.ok(
    dipoleResults.some((r) => r.category === 'Simulation' && r.params?.simId === 'em-ef-dipole-dynamics'),
    'should find em-ef-dipole-dynamics simulation',
  );

  const fluxResults = searchPhysicsContent('electric flux');
  assert.ok(
    fluxResults.some((r) => r.category === 'Topic' && r.params?.topicId === 'em-ef-flux'),
    'should find Section 4.20 Electric flux topic',
  );
  assert.ok(
    fluxResults.some((r) => r.category === 'Simulation' && r.params?.simId === 'em-ef-lines-flux'),
    'should find em-ef-lines-flux simulation',
  );

  const sec21Results = searchPhysicsContent('4.21');
  assert.ok(
    sec21Results.some((r) => r.category === 'Topic' && r.params?.topicId === 'em-ef-visualization'),
    'should match Section 4.21 Electric field visualization topic',
  );
});






