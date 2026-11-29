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

test('searching "mass calibration", "post in equilibrium", "galileo", and "5.4" finds Chapter 5 Newtons Laws topics and simulations', () => {
  const massResults = searchPhysicsContent('mass calibration');
  assert.ok(
    massResults.some((r) => r.category === 'Topic' && r.params?.topicId === 'mass-calibration'),
    'should find Section 5.1.1 Mass Calibration topic',
  );
  assert.ok(
    massResults.some((r) => r.category === 'Simulation' && r.params?.simId === 'newton-force-mass'),
    'should find newton-force-mass simulation',
  );

  const postResults = searchPhysicsContent('post in equilibrium');
  assert.ok(
    postResults.some((r) => r.params?.topicId === 'example-post-equilibrium'),
    'should find Example 5.1 Post in Equilibrium',
  );

  const galileoResults = searchPhysicsContent('galileo');
  assert.ok(
    galileoResults.some((r) => r.params?.topicId === 'newtons-first-law-inertial-frames'),
    'should find Section 5.2 Newtons First Law & Galileo topic',
  );

  const secResults = searchPhysicsContent('5.4');
  assert.ok(
    secResults.some((r) => r.params?.topicId === 'newtons-third-law-pairs'),
    'should match Section 5.4 Newtons Third Law topic',
  );
});
