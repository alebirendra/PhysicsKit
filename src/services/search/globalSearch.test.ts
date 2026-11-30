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
