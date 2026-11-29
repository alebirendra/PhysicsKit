import test from 'node:test';
import assert from 'node:assert/strict';
import {
  angularKinematicsAtTime,
  centralPolarKinematics,
  chordVelocityApprox,
  circularComponents,
  conicOrbitRadius,
  orbitTypeFromEccentricity,
  polarUnitVectorDerivatives,
  polarUnitVectors,
  rightHandCircular3D,
  spiralStateAtTime,
  ucmPeriodAndFrequency,
} from './circularMotionMath';

test('polar unit vectors rHat and thetaHat remain orthonormal for any angle', () => {
  for (const deg of [0, 37, 90, 145, 225, 315]) {
    const rad = (deg * Math.PI) / 180;
    const { rHat, thetaHat } = polarUnitVectors(rad);
    const dot = rHat.x * thetaHat.x + rHat.y * thetaHat.y;
    assert.ok(Math.abs(Math.hypot(rHat.x, rHat.y) - 1) < 1e-9);
    assert.ok(Math.abs(Math.hypot(thetaHat.x, thetaHat.y) - 1) < 1e-9);
    assert.ok(Math.abs(dot) < 1e-9);
  }
});

test('time derivatives of polar unit vectors satisfy d(rHat)/dt = omega * thetaHat and d(thetaHat)/dt = -omega * rHat', () => {
  const theta = 1.1;
  const omega = 3.5;
  const { rHat, thetaHat } = polarUnitVectors(theta);
  const { drHatDt, dThetaHatDt } = polarUnitVectorDerivatives(theta, omega);

  assert.ok(Math.abs(drHatDt.x - omega * thetaHat.x) < 1e-9);
  assert.ok(Math.abs(drHatDt.y - omega * thetaHat.y) < 1e-9);
  assert.ok(Math.abs(dThetaHatDt.x + omega * rHat.x) < 1e-9);
  assert.ok(Math.abs(dThetaHatDt.y + omega * rHat.y) < 1e-9);
});

test('chord velocity approximation converges to exact tangent speed R*omega as deltaT -> 0', () => {
  const coarse = chordVelocityApprox(4, 2, 0.5);
  const fine = chordVelocityApprox(4, 2, 0.005);
  assert.equal(coarse.tangentSpeed, 8);
  assert.ok(coarse.chordSpeed < coarse.tangentSpeed);
  assert.ok(fine.relativeDiffPct < 0.01);
});

test('UCM period, frequency, speed, and radial acceleration match definitions', () => {
  const res = ucmPeriodAndFrequency(2.5, 4 * Math.PI);
  assert.ok(Math.abs(res.period - 0.5) < 1e-9);
  assert.ok(Math.abs(res.frequency - 2) < 1e-9);
  assert.ok(Math.abs(res.speed - 10 * Math.PI) < 1e-9);
  assert.ok(Math.abs(res.radialAccel + 2.5 * 16 * Math.PI * Math.PI) < 1e-9);
});

test('3D right-hand cross products v = omega x r and a = alpha x r + omega x (omega x r) match planar circularComponents', () => {
  const radius = 3;
  const theta = 0.8;
  const omega = 2.5;
  const alpha = -1.4;

  const p2 = circularComponents(radius, theta, omega, alpha);
  const p3 = rightHandCircular3D(radius, theta, omega, alpha);

  assert.ok(Math.abs(p3.v3.x - p2.vVec.x) < 1e-9);
  assert.ok(Math.abs(p3.v3.y - p2.vVec.y) < 1e-9);
  assert.equal(p3.v3.z, 0);
  assert.ok(Math.abs(p3.aNet3.x - p2.aNetVec.x) < 1e-9);
  assert.ok(Math.abs(p3.aNet3.y - p2.aNetVec.y) < 1e-9);
});

test('angular kinematics integration recovers theta(t) and omega(t) from alpha(t) = alpha0 + gamma*t', () => {
  const s = angularKinematicsAtTime(0.5, 2, 3, 6, 2);
  // alpha(2) = 3 + 12 = 15
  // omega(2) = 2 + 3*2 + 0.5*6*4 = 2 + 6 + 12 = 20
  // theta(2) = 0.5 + 2*2 + 0.5*3*4 + (1/6)*6*8 = 0.5 + 4 + 6 + 8 = 18.5
  assert.equal(s.alpha, 15);
  assert.equal(s.omega, 20);
  assert.equal(s.theta, 18.5);
});

test('central polar kinematics and exponential spiral include exact Coriolis term 2*rDot*thetaDot', () => {
  const spiral = spiralStateAtTime('exponential', 2, 0.5, 3, 0);
  // At t=0: r = 2, rDot = 1, rDDot = 0.5, thetaDot = 3
  // a_r = rDDot - r*thetaDot^2 = 0.5 - 2*9 = -17.5
  // a_theta = r*0 + 2*rDot*thetaDot = 2*1*3 = 6
  assert.ok(Math.abs(spiral.aRadialTotal - -17.5) < 1e-9);
  assert.ok(Math.abs(spiral.coriolisTerm - 6) < 1e-9);
  assert.ok(Math.abs(spiral.aThetaTotal - 6) < 1e-9);

  const general = centralPolarKinematics({
    r: 4,
    rDot: -1.5,
    rDDot: 2,
    theta: Math.PI / 4,
    thetaDot: 2,
    thetaDDot: 0.5,
  });
  assert.equal(general.aRadialTotal, 2 - 4 * 4);
  assert.equal(general.coriolisTerm, 2 * -1.5 * 2);
  assert.equal(general.eulerTerm, 4 * 0.5);
  assert.equal(general.aThetaTotal, -4);
});

test('conic orbit classification and Rutherford hyperbolic radius behave accurately', () => {
  assert.equal(orbitTypeFromEccentricity(0), 'Circular');
  assert.equal(orbitTypeFromEccentricity(0.6), 'Elliptical');
  assert.equal(orbitTypeFromEccentricity(1), 'Parabolic');
  assert.equal(orbitTypeFromEccentricity(1.8), 'Hyperbolic (Scattering)');
  assert.equal(conicOrbitRadius(0, 5, 1.2), 5);
  assert.equal(conicOrbitRadius(1.8, 4, Math.PI), Infinity);
});
