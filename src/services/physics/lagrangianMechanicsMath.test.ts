import test from 'node:test';
import assert from 'node:assert/strict';
import {
  solveCyclicTableSystem,
  solveDoublePendulumRK4,
  solveEmLagrangianCycloid,
  solveSliderCrankKinematics,
  solveSlidingWedge,
  solveSphereDetachment,
  solveSpringPendulumRK4,
  solveVirtualWorkLever,
} from './lagrangianMechanicsMath';

test('slider-crank virtual work / generalized force identity holds identically', () => {
  const res = solveSliderCrankKinematics(1.0, 2.5, 60, 4.0, 120);
  // Power identity: Q_theta * omega = F_slider * x_dot
  assert.ok(Math.abs(res.generalizedTorqueNm * 4.0 - 120 * res.sliderSpeedMs) < 1e-9);
});

test('virtual work lever vanishes at mechanical equilibrium', () => {
  const res = solveVirtualWorkLever(30, 15, 1.0, 2.0, 5.0);
  assert.ok(Math.abs(res.equilibriumRightForceN - 15) < 1e-9);
  assert.ok(Math.abs(res.netVirtualWorkJ) < 1e-9);
  assert.equal(res.pivotReactionN, 45);
});

test('sphere detachment occurs at arccos(2/3) ≈ 48.19 deg when released from apex', () => {
  const res = solveSphereDetachment(1.5, 48.19, 0, 2.0);
  assert.ok(Math.abs(res.thetaDetachDeg - (Math.acos(2 / 3) * 180) / Math.PI) < 1e-6);
  assert.equal(res.isDetached, true);
  assert.ok(res.normalForceN < 0.01);

  const attached = solveSphereDetachment(1.5, 30, 0, 2.0);
  assert.equal(attached.isDetached, false);
  assert.ok(attached.normalForceN > 0);
});

test('sliding wedge conserves horizontal momentum (X cyclic)', () => {
  const res = solveSlidingWedge(2.0, 6.0, 30);
  assert.ok(Math.abs(res.horizontalMomentumRate) < 1e-9);
  assert.ok(res.wedgeRecoilAccelMs2 < 0);
  assert.ok(res.normalForceN > 0);
});

test('cyclic table particle preserves angular momentum and energy function h', () => {
  const sim = solveCyclicTableSystem(1.0, 0.8, 1.2, 0.0, 3.2, 6, 300);
  const p0 = sim.points[0].pTheta;
  const pLast = sim.points[sim.points.length - 1].pTheta;
  assert.ok(Math.abs(pLast - p0) < 1e-9);
  assert.ok(Math.abs(sim.finalEnergyH - sim.initialEnergyH) < 1e-4);
});

test('electromagnetic Lagrangian conserves canonical momentum px and reproduces E×B drift', () => {
  const em = solveEmLagrangianCycloid(1.0, 1.0, 2.0, 1.0, 0, 0, 8, 400);
  assert.ok(Math.abs(em.driftVelocityXMs - 2.0) < 1e-9);
  const maxCanonicalDrift = Math.max(
    ...em.points.map((p) => Math.abs(p.canonicalPx - em.canonicalPxConstant))
  );
  assert.ok(maxCanonicalDrift < 1e-4);
});

test('spring pendulum and double pendulum RK4 integrators conserve total energy', () => {
  const sp = solveSpringPendulumRK4(1.0, 35, 1.0, 1.25, 25, 6, 360);
  assert.ok(Math.abs(sp.finalEnergyJ - sp.initialEnergyJ) < 1e-3);

  const dp = solveDoublePendulumRK4(1.0, 1.0, 1.0, 1.0, 45, 70, 6, 480);
  assert.ok(Math.abs(dp.finalEnergyJ - dp.initialEnergyJ) < 1e-3);
});
