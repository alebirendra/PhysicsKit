import test from 'node:test';
import assert from 'node:assert/strict';
import {
  constantAngularAccelState,
  gearTrainCoupling,
  pointKinematicsOnRigidBody,
  relativeRotationalState,
  rollingWheelKinematics,
  rollingWithSlippingEvolution,
  variableAlphaKinematicsStep,
} from './rotationalMath';

test('constantAngularAccelState computes exact kinematics and reversal time', () => {
  const s = constantAngularAccelState(0, 12, -4, 2);
  assert.equal(s.omega, 4);
  assert.equal(s.theta, 16);
  assert.equal(s.isSlowingDown, true);
  assert.equal(s.reversesDirection, true);
  assert.equal(s.tTurn, 3);
  assert.equal(s.thetaTurn, 18);

  const afterTurn = constantAngularAccelState(0, 12, -4, 4);
  assert.equal(afterTurn.omega, -4);
  assert.equal(afterTurn.isSpeedingUp, true);
});

test('variableAlphaKinematicsStep integrates linearly varying angular acceleration', () => {
  // alpha(t) = 2 + 6t => omega(t) = 1 + 2t + 3t^2 => theta(t) = t + t^2 + t^3
  const st = variableAlphaKinematicsStep(1, 2, 6, 2);
  assert.equal(st.alpha, 14);
  assert.equal(st.omega, 17);
  assert.equal(st.theta, 14);
});

test('pointKinematicsOnRigidBody and gearTrainCoupling scale linearly with radius', () => {
  const pt = pointKinematicsOnRigidBody(0.5, 4, 6);
  assert.equal(pt.vt, 2);
  assert.equal(pt.at, 3);
  assert.equal(pt.ac, 8);
  assert.ok(Math.abs(pt.aTotal - Math.hypot(3, 8)) < 1e-9);

  const gear = gearTrainCoupling(0.2, 10, 4, 0.4, 'meshing');
  assert.equal(gear.vRim, 2);
  assert.equal(gear.omega2, -5);
  assert.equal(gear.alpha2, -2);
  assert.equal(gear.mechanicalAdvantage, 2);

  const belt = gearTrainCoupling(0.2, 10, 4, 0.4, 'belt');
  assert.equal(belt.omega2, 5);
});

test('rollingWheelKinematics reproduces zero contact speed and 2*vCm top speed in pure rolling', () => {
  const pure = rollingWheelKinematics(0.4, 8, 20);
  assert.equal(pure.isPureRolling, true);
  assert.equal(pure.slipStatus, 'pure-rolling');
  assert.equal(pure.vTop, 16);
  assert.equal(pure.vAxle, 8);
  assert.equal(pure.vBottom, 0);

  const front = pure.sampleRimVelocity(Math.PI / 2);
  assert.ok(Math.abs(front.vx - 8) < 1e-9);
  assert.ok(Math.abs(front.vy + 8) < 1e-9);
  assert.ok(Math.abs(front.speed - 8 * Math.SQRT2) < 1e-9);
});

test('rollingWithSlippingEvolution transitions bowling-ball forward skid to pure rolling at t*', () => {
  // Uniform cylinder c=0.5: v0=9 m/s, omega0=0, muK=0.2, g=10 => v* = 9/1.5 = 6 m/s, t* = 9 / (3 * 2) = 1.5 s
  const mid = rollingWithSlippingEvolution(0.3, 9, 0, 0.2, 10, 0.75, 0.5);
  assert.equal(mid.isSlipping, true);
  assert.equal(mid.frictionDir, -1);
  assert.ok(Math.abs(mid.tStar - 1.5) < 1e-9);
  assert.ok(Math.abs(mid.vStar - 6) < 1e-9);
  assert.ok(mid.vSlip > 0);

  const locked = rollingWithSlippingEvolution(0.3, 9, 0, 0.2, 10, 2.0, 0.5);
  assert.equal(locked.isSlipping, false);
  assert.ok(Math.abs(locked.vCm - 6) < 1e-9);
  assert.ok(Math.abs(locked.omegaR - 6) < 1e-9);
  assert.equal(locked.vSlip, 0);
});

test('relativeRotationalState computes relative angular velocity and synodic period', () => {
  const rel = relativeRotationalState(Math.PI, 3 * Math.PI, 0.5, 0.25);
  assert.ok(Math.abs(rel.omegaRelBtoA - 2 * Math.PI) < 1e-9);
  assert.ok(Math.abs((rel.synodicPeriodSec ?? 0) - 1.0) < 1e-9);
  assert.ok(Math.abs(rel.deltaThetaRel - 0.5 * Math.PI) < 1e-9);
  assert.ok(Math.abs(rel.vPointInFrameA - Math.PI) < 1e-9);
});
