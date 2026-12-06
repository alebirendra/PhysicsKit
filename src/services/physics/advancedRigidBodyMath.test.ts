import test from 'node:test';
import assert from 'node:assert/strict';
import {
  analyzeAttitudeKinematics,
  simulateAerospaceControl,
  simulateHeavyTop,
  simulateStabilityAndDamping,
  simulateTorqueFreeBody,
} from './advancedRigidBodyMath';

test('Rotation matrices from Euler angles and quaternions preserve SO(3) orthogonality and expose gimbal lock', () => {
  const normal = analyzeAttitudeKinematics({
    convention: 'ZXZ',
    phiDeg: 40,
    thetaDeg: 55,
    psiDeg: 25,
  });
  assert.ok(normal.orthogonalityError < 1e-12, `SO(3) error too large: ${normal.orthogonalityError}`);
  assert.ok(Math.abs(normal.determinant - 1) < 1e-12, `det(R) should equal +1, got ${normal.determinant}`);
  assert.equal(normal.gimbalNearSingular, false);

  const singular = analyzeAttitudeKinematics({
    convention: 'ZYX',
    phiDeg: 35,
    thetaDeg: 89.5,
    psiDeg: 20,
  });
  assert.equal(singular.gimbalNearSingular, true);
  assert.ok(singular.gimbalConditionNumber > 50, 'ZYX near 90 deg pitch should show singular condition number');
  assert.ok(singular.slerpTrajectory.length >= 20);
  const midNorm = Math.hypot(
    singular.slerpTrajectory[12].q.w,
    singular.slerpTrajectory[12].q.x,
    singular.slerpTrajectory[12].q.y,
    singular.slerpTrajectory[12].q.z,
  );
  assert.ok(Math.abs(midNorm - 1) < 1e-12, 'SLERP must keep unit quaternion norm = 1 through gimbal lock');
});

test('Torque-free Euler equations conserve energy & |L|, reproduce symmetric precession, and trigger Dzhanibekov flip on I2', () => {
  const sym = simulateTorqueFreeBody({
    I1: 2.0,
    I2: 2.0,
    I3: 3.5,
    w0: { x: 0.8, y: 0.0, z: 6.0 },
    totalTime: 8,
    dt: 0.005,
  });
  assert.ok(sym.energyDriftPct < 0.01, `Energy drift ${sym.energyDriftPct}%`);
  assert.ok(sym.angMomDriftPct < 0.01, `|L| drift ${sym.angMomDriftPct}%`);
  assert.ok(sym.analyticalBodyPrecessionRate !== null);
  assert.ok(Math.abs(sym.analyticalBodyPrecessionRate! - ((3.5 - 2.0) / 2.0) * 6.0) < 1e-10);

  const dzh = simulateTorqueFreeBody({
    I1: 1.0,
    I2: 2.2,
    I3: 3.6,
    w0: { x: 0.08, y: 5.0, z: 0.05 },
    totalTime: 16,
    dt: 0.005,
  });
  assert.equal(dzh.isIntermediateAxisDominant, true);
  const wyVals = dzh.samples.map((s) => s.wy);
  assert.ok(Math.max(...wyVals) > 3.5 && Math.min(...wyVals) < -3.5, 'Intermediate-axis spin must flip sign (Dzhanibekov effect)');
});

test('Heavy symmetric top conserves invariants, finds nutation turning points u1 <= u0 <= u2, and predicts slow precession', () => {
  const top = simulateHeavyTop({
    I1: 1.2,
    I3: 0.8,
    mgl: 4.0,
    spinRatePsiDot: 24,
    theta0Deg: 35,
    phiDot0: 0,
    totalTime: 6,
    dt: 0.003,
  });
  const u0 = Math.cos((35 * Math.PI) / 180);
  assert.ok(top.uMin <= u0 + 1e-4 && u0 <= top.uMax + 1e-4, 'Initial u0 must lie inside allowed turning interval');
  assert.ok(top.uMax <= u0 + 0.02, 'Zero initial thetaDot makes u0 the upper turning bound');
  assert.ok(top.uMin < top.uMax, 'Cuspidal release must dip below u0');
  const e0 = top.samples[0].energy;
  const maxEDiff = Math.max(...top.samples.map((s) => Math.abs(s.energy - e0)));
  assert.ok(maxEDiff < 1e-3, `Heavy top energy drift too high: ${maxEDiff}`);
  // Slow precession approx: Mgl / (I3 * w3)
  const expectedSlow = 4.0 / (0.8 * 24);
  assert.ok(Math.abs(top.slowPrecessionRate - expectedSlow) < 0.02);
});

test('Rotation stability eigenvalues, Explorer-1 major-axis damping rule, and reaction-wheel momentum conservation hold', () => {
  const minorWithDamp = simulateStabilityAndDamping({
    I1: 1.0,
    I2: 2.0,
    I3: 3.5,
    spinAxis: '1',
    dampingCoeff: 0.8,
    spinRate: 6,
    totalTime: 14,
  });
  assert.equal(minorWithDamp.linearlyStable, true, 'Rigid I1 spin is linearly stable');
  assert.equal(minorWithDamp.energyRuleStableWithDamping, false, 'Minor-axis spin destabilizes with internal damping');
  assert.ok(
    minorWithDamp.samples[minorWithDamp.samples.length - 1].energyRatio < 0.99,
    'Internal damping must drain kinetic energy while conserving |L|',
  );

  const majorWithDamp = simulateStabilityAndDamping({
    I1: 1.0,
    I2: 2.0,
    I3: 3.5,
    spinAxis: '3',
    dampingCoeff: 0.8,
    spinRate: 6,
    totalTime: 14,
  });
  assert.equal(majorWithDamp.linearlyStable, true);
  assert.equal(majorWithDamp.energyRuleStableWithDamping, true, 'Major-axis spin I3 is globally stable under damping');

  const rw = simulateAerospaceControl({
    mode: 'reaction-wheel-slew',
    spacecraftInertia: 40,
    targetAngleDeg: 30,
    controlGainKp: 18,
    dampingKd: 36,
    totalTime: 14,
  });
  assert.ok(rw.momentumConservationError < 1e-9, `Reaction wheel + body angular momentum must be exact: ${rw.momentumConservationError}`);
  const finalAngle = rw.samples[rw.samples.length - 1].attitudeDeg;
  assert.ok(Math.abs(finalAngle - 30) < 0.5, `Expected spacecraft to settle near 30 deg, got ${finalAngle}`);
});
