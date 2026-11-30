import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ballisticPendulumAnalysis,
  centerOfMassTwoBody,
  collision1DWithRestitution,
  impulseMomentumTheorem,
  obliqueCollision2DTargetAtRest,
  solveMomentumConservation1D,
  tsiolkovskyRocketState,
} from './momentumMath';

test('impulseMomentumTheorem computes rectangular, triangular, and half-sine impulse and velocity change', () => {
  const rect = impulseMomentumTheorem(2.0, 3.0, 20.0, 0.5, 'rectangle');
  assert.ok(Math.abs(rect.impulseNs - 10.0) < 1e-9);
  assert.ok(Math.abs(rect.vFinalMs - 8.0) < 1e-9);

  const tri = impulseMomentumTheorem(2.0, 0, 40.0, 0.5, 'triangle');
  assert.ok(Math.abs(tri.impulseNs - 10.0) < 1e-9);
  assert.ok(Math.abs(tri.fAvgN - 20.0) < 1e-9);
  assert.ok(Math.abs(tri.vFinalMs - 5.0) < 1e-9);

  const sine = impulseMomentumTheorem(1.0, 0, Math.PI * 10, 1.0, 'half-sine');
  assert.ok(Math.abs(sine.impulseNs - 20.0) < 1e-9);
});

test('solveMomentumConservation1D and centerOfMassTwoBody preserve total momentum and split K = K_CM + K_internal', () => {
  const cons = solveMomentumConservation1D(60, 0, 2.0, 0, -0.5);
  assert.ok(Math.abs(cons.v2Final - 15.0) < 1e-9);
  assert.ok(Math.abs(cons.pTotal) < 1e-9);

  const cm = centerOfMassTwoBody(2.0, 0, 0, 6.0, 0, 4.0, 6.0, 0, 0, 0);
  assert.ok(Math.abs(cm.xCmM - 4.0) < 1e-9);
  assert.ok(Math.abs(cm.vxCmMs - 2.0) < 1e-9);
  assert.ok(Math.abs(cm.kTotalJ - (cm.kCmJ + cm.kInternalJ)) < 1e-9);
  // Zero net momentum in CM frame
  assert.ok(Math.abs(2.0 * cm.v1RelXMs + 4.0 * cm.v2RelXMs) < 1e-9);
});

test('collision1DWithRestitution handles elastic equal-mass swap, inelastic, and perfectly inelastic stick', () => {
  const elastic = collision1DWithRestitution(3.0, 5.0, 3.0, -2.0, 1.0);
  assert.equal(elastic.regime, 'elastic');
  assert.ok(Math.abs(elastic.v1FinalMs - -2.0) < 1e-9);
  assert.ok(Math.abs(elastic.v2FinalMs - 5.0) < 1e-9);
  assert.ok(Math.abs(elastic.kLostJ) < 1e-9);

  const sticky = collision1DWithRestitution(2.0, 6.0, 4.0, 0, 0.0);
  assert.equal(sticky.regime, 'perfectly-inelastic');
  assert.ok(Math.abs(sticky.v1FinalMs - 2.0) < 1e-9);
  assert.ok(Math.abs(sticky.v2FinalMs - 2.0) < 1e-9);
  assert.ok(Math.abs(sticky.fractionalLossPct - (2 / 3) * 100) < 1e-6);

  const mid = collision1DWithRestitution(4.0, 4.0, 4.0, 0, 0.5);
  assert.equal(mid.regime, 'inelastic');
  assert.ok(Math.abs(mid.pInitialKgMs - mid.pFinalKgMs) < 1e-9);
  assert.ok(Math.abs(mid.v2FinalMs - mid.v1FinalMs - 0.5 * 4.0) < 1e-9);
});

test('obliqueCollision2DTargetAtRest conserves both x and y linear momentum exactly', () => {
  const res = obliqueCollision2DTargetAtRest(1.0, 1.0, 10.0, 37, 1.0);
  assert.ok(Math.abs(res.pFinalX - res.pInitialX) < 1e-9);
  assert.ok(Math.abs(res.pFinalY) < 1e-9);
  assert.ok(res.theta2Deg > 0);
});

test('ballisticPendulumAnalysis and tsiolkovskyRocketState match closed-form formulas', () => {
  const bp = ballisticPendulumAnalysis(0.02, 400, 1.98, 2.0, 9.8);
  assert.ok(Math.abs(bp.vCombinedMs - 4.0) < 1e-9);
  assert.ok(Math.abs(bp.maxHeightM - 16 / 19.6) < 1e-9);
  assert.ok(bp.fractionLostPct > 98);

  const rocket = tsiolkovskyRocketState(1000, 200, 3000, 10, 80, 0);
  assert.ok(Math.abs(rocket.massCurrentKg - 200) < 1e-9);
  assert.ok(Math.abs(rocket.deltaVMs - 3000 * Math.log(5)) < 1e-6);
});
