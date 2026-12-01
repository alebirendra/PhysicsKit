import test from 'node:test';
import assert from 'node:assert/strict';
import {
  compoundPendulumRodPlusBob,
  generalRigidBodyKineticEnergy,
  gyroscopePrecession,
  intermediateAxisGrowthRate,
  physicalPendulumPeriod,
  rollingInclineDynamics,
  simulateTorqueFreeEuler,
  symmetricTopNutationCurve,
  torsionalPendulumDynamics,
  uniformRodPhysicalPendulum,
} from './rigidBodyMath';

test('generalRigidBodyKineticEnergy splits translation and rotation accurately', () => {
  const res = generalRigidBodyKineticEnergy(4, 3, 0.5, 6);
  // K_trans = 0.5*4*9 = 18 J, K_rot = 0.5*0.5*36 = 9 J
  assert.ok(Math.abs(res.kTrans - 18) < 1e-9);
  assert.ok(Math.abs(res.kRot - 9) < 1e-9);
  assert.ok(Math.abs(res.kTotal - 27) < 1e-9);
  assert.ok(Math.abs(res.rotSharePct - (100 / 3)) < 1e-6);
});

test('rollingInclineDynamics ranks sphere faster than disk and shell, and detects slip threshold', () => {
  const sphere = rollingInclineDynamics('solid-sphere', 2, 0.2, 30, 0.5, 10);
  const disk = rollingInclineDynamics('disk', 2, 0.2, 30, 0.5, 10);
  const ring = rollingInclineDynamics('ring', 2, 0.2, 30, 0.5, 10);

  assert.ok(Math.abs(sphere.aPureRoll - (5 * 5) / 7) < 1e-6);
  assert.ok(Math.abs(disk.aPureRoll - (5 * 2) / 3) < 1e-6);
  assert.ok(Math.abs(ring.aPureRoll - 2.5) < 1e-6);
  assert.equal(sphere.isPureRolling, true);
  assert.equal(ring.isPureRolling, true);

  // Ring at 45 deg needs mu_crit = 0.5 * tan(45) = 0.5; mu = 0.2 must slip!
  const slippingRing = rollingInclineDynamics('ring', 2, 0.2, 45, 0.2, 10);
  assert.equal(slippingRing.isPureRolling, false);
  assert.ok(Math.abs(slippingRing.muCritical - 0.5) < 1e-9);
});

test('uniformRodPhysicalPendulum gives L_eq = (2/3)L at end and minimum period at d = L/sqrt(12)', () => {
  const rodEnd = uniformRodPhysicalPendulum(3, 1.5, 0.75, 9.81);
  assert.ok(Math.abs(rodEnd.equivalentLength - 1.0) < 1e-9);
  assert.ok(Math.abs(rodEnd.conjugateD - 0.25) < 1e-9);

  // Conjugate pivot d2 = k_CM^2 / d1 must yield identical period (Kater's theorem!)
  const rodConj = uniformRodPhysicalPendulum(3, 1.5, rodEnd.conjugateD, 9.81);
  assert.ok(Math.abs(rodConj.period - rodEnd.period) < 1e-9);

  const atMin = uniformRodPhysicalPendulum(3, 1.5, rodEnd.minPeriodD, 9.81);
  assert.ok(atMin.period <= rodEnd.period + 1e-9);
});

test('compoundPendulumRodPlusBob and physicalPendulumPeriod compute consistent totals', () => {
  const comp = compoundPendulumRodPlusBob(2, 1.0, 1, 0.1, 0, 9.8);
  const direct = physicalPendulumPeriod(comp.iPivot, comp.totalMass, comp.dCmSystem, 9.8);
  assert.ok(Math.abs(comp.period - direct.period) < 1e-9);
});

test('torsionalPendulumDynamics computes exact frequency and period', () => {
  const res = torsionalPendulumDynamics(0.25, 4.0); // omega = sqrt(16) = 4 rad/s
  assert.ok(Math.abs(res.omegaN - 4.0) < 1e-9);
  assert.ok(Math.abs(res.period - Math.PI / 2) < 1e-9);
});

test('gyroscopePrecession and symmetricTopNutationCurve give exact steady precession Omega_p = Mgd / (I_s * omega_s)', () => {
  const gyro = gyroscopePrecession(1.0, 0.2, 0.01, 20, 60, 10);
  // Mgd = 1 * 10 * 0.2 = 2, Ls = 0.01 * 20 = 0.2 -> Omega_p = 10 rad/s
  assert.ok(Math.abs(gyro.omegaPrecession - 10) < 1e-9);
  const nut = symmetricTopNutationCurve(1.0, 0.2, 0.01, 0.05, 20, 45, 5, 0, 10);
  assert.ok(Math.abs(nut.thetaDeg - 45) < 1e-9);
  assert.ok(Math.abs(nut.omegaPrecessionAvg - 10) < 1e-9);
});

test('simulateTorqueFreeEuler preserves kinetic energy and L^2 and triggers intermediate-axis flip', () => {
  const I = { x: 1, y: 2, z: 4 };
  // Perturbed spin near unstable intermediate axis I2 = 2
  const sim = simulateTorqueFreeEuler({ x: 0.12, y: 6.0, z: 0.12 }, I, 4.0, 0.005);
  const k0 = sim.samples[0].kineticEnergy;
  const l0 = sim.samples[0].lSquared;
  const kEnd = sim.kineticEnergy;
  const lEnd = sim.lSquared;

  assert.ok(Math.abs(kEnd - k0) / k0 < 1e-6, 'RK4 should conserve K to < 1e-6');
  assert.ok(Math.abs(lEnd - l0) / l0 < 1e-6, 'RK4 should conserve L^2 to < 1e-6');

  // Spin around y-axis must flip sign (Dzhanibekov reversal!) within 4 seconds
  const minWy = Math.min(...sim.samples.map((s) => s.omega.y));
  assert.ok(minWy < -5.0, `Expected intermediate axis flip (minWy=${minWy})`);

  // Perturbed spin around major axis I3 = 4 stays strictly positive (stable)
  const stableSim = simulateTorqueFreeEuler({ x: 0.12, y: 0.12, z: 6.0 }, I, 4.0, 0.005);
  const minWz = Math.min(...stableSim.samples.map((s) => s.omega.z));
  assert.ok(minWz > 5.8, `Expected major axis stability (minWz=${minWz})`);

  const growth = intermediateAxisGrowthRate(I, 6.0);
  assert.equal(growth.isIntermediateUnstable, true);
  // sigma = 6 * sqrt((2-1)*(4-2)/(1*4)) = 6 * sqrt(0.5)
  assert.ok(Math.abs(growth.growthRateSigma - 6 * Math.SQRT1_2) < 1e-9);
});
