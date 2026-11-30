import test from 'node:test';
import assert from 'node:assert/strict';
import {
  atwoodMachine,
  curvedSurfaceDynamics,
  frictionForceAnalysis,
  halfAtwoodConnectedBodies,
  hangingTwoAngleTension,
  hookesLawForce,
  inclinedPlaneDynamics,
  linearDragStep,
  pulleyMechanicalAdvantage,
  quadraticDragStep,
  universalGravitation,
  weightAndNormalOnSurface,
} from './commonForcesMath';

test('universal gravitation and surface weight/normal obey inverse-square and cos(theta) scaling', () => {
  const g1 = universalGravitation(5.972e24, 1.0, 6.371e6);
  assert.ok(Math.abs(g1.forceMag - 9.82) < 0.05);

  const g2 = universalGravitation(5.972e24, 1.0, 2 * 6.371e6);
  assert.ok(Math.abs(g2.forceMag / g1.forceMag - 0.25) < 1e-9);

  const nFlat = weightAndNormalOnSurface(10, 0, 2.2, 0, 9.8);
  assert.ok(Math.abs(nFlat.normalMag - 120) < 1e-9);
  assert.equal(nFlat.isContactLost, false);

  const nFreeFall = weightAndNormalOnSurface(10, 0, -9.8, 0, 9.8);
  assert.equal(nFreeFall.normalMag, 0);
  assert.equal(nFreeFall.isContactLost, true);
});

test('two-angle cable equilibrium balances horizontal and vertical tension components', () => {
  const eq = hangingTwoAngleTension(10, 30, 60, 9.8);
  assert.ok(Math.abs(eq.tLeftX + eq.tRightX) < 1e-9);
  assert.ok(Math.abs(eq.tLeftY + eq.tRightY - eq.weight) < 1e-9);
  // Symmetric 45 deg check: T_1 = T_2 = mg / sqrt(2)
  const sym = hangingTwoAngleTension(10, 45, 45, 10);
  assert.ok(Math.abs(sym.tLeft - 100 / Math.SQRT2) < 1e-9);
  assert.ok(Math.abs(sym.tRight - 100 / Math.SQRT2) < 1e-9);
});

test('Hookes law restoring force and friction regimes distinguish static hold, kinetic slip, and rolling', () => {
  const sp = hookesLawForce(250, 0.2);
  assert.equal(sp.restoringForce, -50);
  assert.ok(Math.abs(sp.potentialEnergy - 5.0) < 1e-9);

  const hold = frictionForceAnalysis(10, 35, 0.5, 0.3, 0.02, 'sliding', 10);
  assert.equal(hold.regime, 'static-hold');
  assert.equal(hold.activeFrictionMag, 35);
  assert.equal(hold.accel, 0);

  const slip = frictionForceAnalysis(10, 60, 0.5, 0.3, 0.02, 'sliding', 10);
  assert.equal(slip.regime, 'kinetic-sliding');
  assert.equal(slip.activeFrictionMag, 30);
  assert.equal(slip.accel, 3.0);

  const roll = frictionForceAnalysis(10, 12, 0.5, 0.3, 0.02, 'rolling', 10);
  assert.equal(roll.regime, 'rolling');
  assert.equal(roll.rollingFriction, 2);
  assert.equal(roll.accel, 1.0);
});

test('linear and quadratic fluid drag approach exact terminal velocities', () => {
  const lin = linearDragStep(2.0, 0.5, 100, 0, 9.8);
  assert.ok(Math.abs(lin.terminalVelocity - 39.2) < 1e-9);
  assert.ok(Math.abs(lin.velocity - lin.terminalVelocity) < 1e-6);

  const linOneTau = linearDragStep(2.0, 0.5, 4.0, 0, 9.8);
  assert.ok(Math.abs(linOneTau.velocity - linOneTau.terminalVelocity * (1 - Math.exp(-1))) < 1e-9);

  const quad = quadraticDragStep(80, 0.25, 100, 9.8);
  const expectedVt = Math.sqrt((80 * 9.8) / 0.25);
  assert.ok(Math.abs(quad.terminalVelocity - expectedVt) < 1e-9);
  assert.ok(Math.abs(quad.velocity - expectedVt) < 1e-4);
});

test('inclined plane, half-Atwood connected bodies, pulleys, and Atwood machine satisfy Newton II', () => {
  const rampHold = inclinedPlaneDynamics(5, 30, 0.7, 0.5, 0, 10);
  assert.equal(rampHold.state, 'static-equilibrium');
  assert.equal(rampHold.accelDownSlope, 0);

  const rampSlide = inclinedPlaneDynamics(5, 30, 0.4, 0.3, 0, 10);
  assert.equal(rampSlide.state, 'sliding-down');
  assert.ok(Math.abs(rampSlide.accelDownSlope - 10 * (0.5 - 0.3 * Math.cos(Math.PI / 6))) < 1e-9);

  const atwood = atwoodMachine(4, 6, 10);
  assert.ok(Math.abs(atwood.accel - 2.0) < 1e-9);
  assert.ok(Math.abs(atwood.tension - 48.0) < 1e-9);

  const halfAtwood = halfAtwoodConnectedBodies(2, 3, 30, 0, 0, 10);
  // m1*g*sin30 = 10 N, m2*g = 30 N -> net = 20 N, total m = 5 kg -> a = 4 m/s^2, T = 3*(10-4) = 18 N
  assert.equal(halfAtwood.direction, 'm2-down');
  assert.ok(Math.abs(halfAtwood.accelMag - 4.0) < 1e-9);
  assert.ok(Math.abs(halfAtwood.tension - 18.0) < 1e-9);

  const pulley = pulleyMechanicalAdvantage(100, 4, 0.8, 10);
  assert.equal(pulley.idealEffort, 250);
  assert.ok(Math.abs(pulley.actualEffort - 312.5) < 1e-9);
});

test('curved surface normal reactions detect hill liftoff, valley compression, loop threshold, and ideal bank', () => {
  const crestSafe = curvedSurfaceDynamics(1000, 10, 20, 'hill-crest', 0, 10);
  assert.equal(crestSafe.isContactLost, false);
  assert.equal(crestSafe.normalMag, 5000);

  const crestLift = curvedSurfaceDynamics(1000, 15, 20, 'hill-crest', 0, 10);
  assert.equal(crestLift.isContactLost, true);
  assert.equal(crestLift.normalMag, 0);

  const valley = curvedSurfaceDynamics(1000, 10, 20, 'valley-dip', 0, 10);
  assert.equal(valley.normalMag, 15000);

  const loop = curvedSurfaceDynamics(2, 10, 5, 'loop-top', 0, 10);
  // mv^2/R = 2*100/5 = 40 N; mg = 20 N -> N = 20 N
  assert.equal(loop.isContactLost, false);
  assert.equal(loop.normalMag, 20);

  const banked = curvedSurfaceDynamics(1200, 10, 10, 'banked-curve', 45, 10);
  assert.ok(Math.abs(banked.criticalSpeed - 10) < 1e-9);
});
