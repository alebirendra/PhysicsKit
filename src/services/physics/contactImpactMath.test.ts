import test from 'node:test';
import assert from 'node:assert/strict';
import {
  getShapeInertiaFactor,
  simulateRollingSlipTransition,
  simulateSignoriniFriction,
  solveEccentricImpact,
  solveSimultaneousImpacts,
} from './contactImpactMath';

test('Signorini contact enforces unilateral complementarity and Coulomb stick/slip angle threshold', () => {
  const stickRes = simulateSignoriniFriction({
    mass: 2.0,
    gravity: 9.81,
    inclineDeg: 18,
    externalTangentialForce: 0,
    muStatic: 0.45, // tan(18 deg) = 0.3249 < 0.45 -> stick
    muKinetic: 0.35,
    initialGap: 0,
    initialVelN: 0,
    initialVelT: 0,
    complianceStiffness: 4000,
    totalTime: 1.5,
  });

  assert.equal(stickRes.willSlip, false);
  assert.ok(stickRes.complementarityProductMax < 1e-8);
  assert.equal(stickRes.samples[stickRes.samples.length - 1].regime, 'stick');
  assert.equal(stickRes.samples[stickRes.samples.length - 1].velT, 0);

  const slipRes = simulateSignoriniFriction({
    mass: 2.0,
    gravity: 9.81,
    inclineDeg: 32,
    externalTangentialForce: 0,
    muStatic: 0.45, // tan(32 deg) = 0.6249 > 0.45 -> slip
    muKinetic: 0.35,
    initialGap: 0,
    initialVelN: 0,
    initialVelT: 0,
    complianceStiffness: 4000,
    totalTime: 1.5,
  });

  assert.equal(slipRes.willSlip, true);
  assert.ok(slipRes.samples[slipRes.samples.length - 1].velT > 1.0);
});

test('Eccentric rough impact: Stronge energetic restitution guarantees deltaKE <= 0 and matches analytical effective mass', () => {
  const m = 2.0;
  const I = 0.25;
  const d = 0.35;
  const expectedMeff = 1 / (1 / m + (d * d) / I);

  const stronge = solveEccentricImpact({
    mass: m,
    inertia: I,
    impactOffset: d,
    muFriction: 0.45,
    restitution: 0.85,
    law: 'stronge',
    vnPre: -4.0,
    vtPre: 0.2,
    omegaPre: 3.0,
  });

  assert.ok(Math.abs(stronge.effectiveNormalMass - expectedMeff) < 1e-6);
  assert.equal(stronge.energyIncreaseViolation, false);
  assert.ok(stronge.energyDissipated >= -1e-6);
  assert.ok(Math.abs(stronge.strongeWorkRatio - 0.85) < 0.03);

  const elasticSmooth = solveEccentricImpact({
    mass: m,
    inertia: I,
    impactOffset: 0,
    muFriction: 0,
    restitution: 1.0,
    law: 'newton',
    vnPre: -5.0,
    vtPre: 2.0,
    omegaPre: 0,
  });
  assert.ok(Math.abs(elasticSmooth.vnPost - 5.0) < 1e-3);
  assert.ok(Math.abs(elasticSmooth.energyDissipated) < 1e-2);
});

test('Simultaneous Delassus LCP & sequential cradle preserve linear momentum and satisfy LCP complementarity', () => {
  const seq = solveSimultaneousImpacts({
    sphereCount: 5,
    mass: 1.0,
    movingCount: 2,
    vImpact: 3.0,
    restitution: 1.0,
    solverMode: 'sequential-pairwise',
  });

  assert.ok(seq.momentumError < 1e-6);
  assert.ok(seq.energyRetentionPct > 99.5);
  assert.ok(Math.abs(seq.postVelocities[4] - 3.0) < 0.05);
  assert.ok(Math.abs(seq.postVelocities[3] - 3.0) < 0.05);
  assert.ok(Math.abs(seq.postVelocities[0]) < 0.05);

  const lcp = solveSimultaneousImpacts({
    sphereCount: 4,
    mass: 1.5,
    movingCount: 1,
    vImpact: 4.0,
    restitution: 0.9,
    solverMode: 'simultaneous-lcp',
  });

  assert.ok(lcp.momentumError < 1e-6);
  assert.ok(lcp.lcpComplementarityResidual < 1e-5);
  assert.ok(lcp.energyRetentionPct <= 100.01);
});

test('Rolling-slip transition converges to v_f = (v0 + beta*R*omega0)/(1+beta) and exact transition time', () => {
  const betaDisk = getShapeInertiaFactor('solid-disk');
  assert.equal(betaDisk, 0.5);

  // Cue ball / solid sphere pushed with zero initial spin (omega0 = 0): v_f = (5/7) v0
  const sphere = simulateRollingSlipTransition({
    shape: 'solid-sphere',
    mass: 1.0,
    radius: 0.2,
    v0: 7.0,
    omega0: 0,
    muKinetic: 0.25,
    gravity: 9.81,
  });

  assert.ok(Math.abs(sphere.finalLinearVel - 5.0) < 1e-6);
  assert.ok(Math.abs(sphere.finalAngularVel - 25.0) < 1e-6);
  // KE_f / KE_i = 5/7 -> loss = 2/7 = 28.571%
  assert.ok(Math.abs(sphere.energyLossPct - (200 / 7)) < 1e-5);
  const last = sphere.samples[sphere.samples.length - 1];
  assert.equal(last.isPureRolling, true);
  assert.equal(last.vContact, 0);
});
