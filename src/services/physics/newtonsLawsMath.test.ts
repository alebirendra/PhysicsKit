import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calibrateInertialMass,
  constraintForceAnalysis,
  elevatorApparentWeight,
  galileanFrameTransform,
  gasWallPressure,
  impulseMomentumStep,
  inclineWithFriction,
  momentumConservationCollision,
  netForceAndEquilibrium,
  standardForceMagnitude,
  thirdLawPair,
  twoBodyCoupledSystem,
} from './newtonsLawsMath';

test('operational standard force and inertial mass calibration satisfy F = m_s a_s and m_in = m_s a_s / a_in', () => {
  const fStd = standardForceMagnitude(1.0, 4.5);
  assert.equal(fStd, 4.5);
  // Same force gives unknown body 1.5 m/s^2 -> mass = 3.0 kg
  const mIn = calibrateInertialMass(1.0, 4.5, 1.5);
  assert.ok(Math.abs(mIn - 3.0) < 1e-9);
});

test('vector force superposition and Example 5.1 post equilibrium give exact balancing equilibrant', () => {
  // Two orthogonal pulls of 30 N at 0° and 40 N at 90° -> resultant 50 N, equilibrant 50 N at -126.87°
  const res = netForceAndEquilibrium([
    { magnitude: 30, angleDeg: 0 },
    { magnitude: 40, angleDeg: 90 },
  ]);
  assert.ok(Math.abs(res.netMag - 50) < 1e-9);
  assert.ok(Math.abs(res.equilibrantMag - 50) < 1e-9);
  assert.ok(Math.abs(res.netVec.x + res.equilibrantVec.x) < 1e-9);
  assert.ok(Math.abs(res.netVec.y + res.equilibrantVec.y) < 1e-9);
});

test('Galilean transformation leaves acceleration invariant in inertial frames and detects fictitious force in non-inertial frames', () => {
  const inertial = galileanFrameTransform(12, 0, 8, 0, 2);
  assert.equal(inertial.isInertial, true);
  assert.equal(inertial.vPrime, 4);
  assert.equal(inertial.aPrime, 0);
  assert.equal(inertial.apparentPseudoForce, 0);

  const accelerating = galileanFrameTransform(0, 0, 5, 3, 2);
  assert.equal(accelerating.isInertial, false);
  assert.equal(accelerating.aPrime, -3);
  assert.equal(accelerating.apparentPseudoForce, -6);
});

test('impulse equals change in momentum across rectangle, triangle, and half-sine pulses', () => {
  const rect = impulseMomentumStep(2.0, 1.0, 10, 0.5, 'rectangle', 0.5);
  assert.ok(Math.abs(rect.impulseTotal - 5.0) < 1e-9);
  assert.ok(Math.abs(rect.pFinal - 7.0) < 1e-9);
  assert.ok(Math.abs(rect.vFinal - 3.5) < 1e-9);

  const tri = impulseMomentumStep(2.0, 0, 12, 0.4, 'triangle', 0.4);
  assert.ok(Math.abs(tri.impulseTotal - 2.4) < 1e-9);
  assert.ok(Math.abs(tri.fAvg - 6.0) < 1e-9);
  assert.ok(Math.abs(tri.vFinal - 1.2) < 1e-9);

  const sine = impulseMomentumStep(1.0, 0, Math.PI, 1.0, 'half-sine', 1.0);
  assert.ok(Math.abs(sine.impulseTotal - 2.0) < 1e-9);
  assert.ok(Math.abs(sine.pAtT - 2.0) < 1e-9);
});

test('constraint force analysis computes normal force on horizontal table, incline, and lift-off threshold', () => {
  const table = constraintForceAnalysis(5, 0, 0, 9.8);
  assert.ok(Math.abs(table.normalMag - 49) < 1e-9);
  assert.ok(Math.abs(table.parallelForce) < 1e-9);
  assert.equal(table.liftOff, false);

  const incline30 = constraintForceAnalysis(10, 30, 0, 9.8);
  assert.ok(Math.abs(incline30.normalMag - 98 * Math.cos(Math.PI / 6)) < 1e-9);
  assert.ok(Math.abs(incline30.parallelAccel - 4.9) < 1e-9);

  const lifted = constraintForceAnalysis(2, 0, 30, 9.8);
  assert.equal(lifted.liftOff, true);
  assert.equal(lifted.normalMag, 0);
});

test('gas molecule elastic reflections yield exact kinetic wall pressure P = N m v_x^2 / (A L)', () => {
  const res = gasWallPressure(100, 0.01, 10, 2, 5);
  // N * m * v_x^2 / L = 100 * 0.01 * 100 / 5 = 20 N total average force; P = 20 / 2 = 10 Pa
  assert.ok(Math.abs(res.impulsePerBounce - 0.2) < 1e-9);
  assert.ok(Math.abs(res.collisionFreqPerMolecule - 1.0) < 1e-9);
  assert.ok(Math.abs(res.totalAvgForce - 20) < 1e-9);
  assert.ok(Math.abs(res.pressure - 10) < 1e-9);
});

test('Newton third law enforces F12 = -F21 and zero net internal momentum change', () => {
  const pair = thirdLawPair(2.0, 6.0, 12.0, 0.5);
  assert.equal(pair.f12, 12.0);
  assert.equal(pair.f21, -12.0);
  assert.equal(pair.a1, 6.0);
  assert.equal(pair.a2, -2.0);
  assert.ok(Math.abs(pair.netDeltaP) < 1e-9);
});

test('momentum conservation holds for both elastic (e=1) and perfectly inelastic (e=0) collisions', () => {
  const elastic = momentumConservationCollision(2, 6, 4, 0, 1);
  assert.ok(Math.abs(elastic.pInitial - elastic.pFinal) < 1e-9);
  assert.ok(Math.abs(elastic.keInitial - elastic.keFinal) < 1e-9);
  assert.ok(Math.abs(elastic.v1f - -2) < 1e-9);
  assert.ok(Math.abs(elastic.v2f - 4) < 1e-9);

  const inelastic = momentumConservationCollision(3, 4, 1, 0, 0);
  assert.ok(Math.abs(inelastic.pInitial - inelastic.pFinal) < 1e-9);
  assert.ok(Math.abs(inelastic.v1f - 3) < 1e-9);
  assert.ok(Math.abs(inelastic.v2f - 3) < 1e-9);
  assert.ok(inelastic.keFinal < inelastic.keInitial);
});

test('inclineWithFriction distinguishes static equilibrium from kinetic sliding and computes coupled system tension', () => {
  const held = inclineWithFriction(10, 20, 0.5, 0.3, 9.8);
  assert.equal(held.isSliding, false);
  assert.equal(held.accelDownSlope, 0);

  const sliding = inclineWithFriction(10, 45, 0.5, 0.3, 9.8);
  assert.equal(sliding.isSliding, true);
  assert.ok(Math.abs(sliding.accelDownSlope - 9.8 * (Math.sin(Math.PI / 4) - 0.3 * Math.cos(Math.PI / 4))) < 1e-9);

  const coupled = twoBodyCoupledSystem(2, 4, 30, 0, 9.8);
  assert.ok(Math.abs(coupled.accel - 5.0) < 1e-9);
  assert.ok(Math.abs(coupled.internalForce - 10.0) < 1e-9);

  const elev = elevatorApparentWeight(60, 2.2, 9.8);
  assert.ok(Math.abs(elev.apparentWeight - 720) < 1e-9);
});
