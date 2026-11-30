import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  bulletRodInelasticCapture,
  ellipticalOrbitKeplerState,
  originShiftAngularMomentumZ,
  particleAngularMomentum2D,
  skaterAngularMomentumState,
  systemAngularMomentum2D,
  torqueAndMomentArm,
  torqueImpulseTheoremStep,
} from './torqueAngularMath';

test('torqueAndMomentArm verifies tau = r_perp * F = r * F_perp = xFy - yFx', () => {
  const res = torqueAndMomentArm(3, 4, 0, 10);
  assert.ok(Math.abs(res.rMag - 5) < 1e-9);
  assert.ok(Math.abs(res.tauZ - 30) < 1e-9);
  assert.ok(Math.abs(res.momentArm - 3) < 1e-9);
  assert.ok(Math.abs(res.fPerp - 6) < 1e-9);
  assert.equal(res.sense, 'CCW (+)');
});

test('particleAngularMomentum2D keeps L_O strictly constant along straight-line motion', () => {
  // Particle moves along line y = 4 m at constant vx = 3 m/s
  const t0 = particleAngularMomentum2D(-2, 4, 2, 3, 0);
  const t1 = particleAngularMomentum2D(5, 4, 2, 3, 0);
  assert.ok(Math.abs(t0.lZ - (-24)) < 1e-9);
  assert.ok(Math.abs(t1.lZ - (-24)) < 1e-9);
  assert.ok(Math.abs(t0.dPerp - 4) < 1e-9);
  assert.ok(Math.abs(t0.arealVelocity - 6) < 1e-9);
});

test('systemAngularMomentum2D satisfies Konig theorem L_O = L_orb + L_spin and origin shift invariance when P=0', () => {
  // Rotating dumbbell orbiting while spinning
  const pOrbit = [
    { massKg: 2, x: 4, y: 1, vx: 1, vy: 5 },
    { massKg: 2, x: 4, y: -1, vx: -1, vy: 5 },
  ];
  const res = systemAngularMomentum2D(pOrbit, 0, 0);
  assert.ok(Math.abs(res.lTotalZ - (res.lOrbitalZ + res.lSpinZ)) < 1e-9);
  assert.ok(Math.abs(res.lOrbitalZ - 80) < 1e-9);
  assert.ok(Math.abs(res.lSpinZ - (-4)) < 1e-9);

  // Shifted origin checks L_O' = L_O - r_O' x P
  const shiftedL = originShiftAngularMomentumZ(res.lTotalZ, 1, 2, res.pTotX, res.pTotY);
  const directShifted = systemAngularMomentum2D(pOrbit, 1, 2);
  assert.ok(Math.abs(shiftedL - directShifted.lTotalZ) < 1e-9);

  // Pure spin couple (P = 0): L is identical about every origin
  const couple = [
    { massKg: 1.5, x: 2, y: 0, vx: 0, vy: 4 },
    { massKg: 1.5, x: -2, y: 0, vx: 0, vy: -4 },
  ];
  const atZero = systemAngularMomentum2D(couple, 0, 0);
  const atShifted = systemAngularMomentum2D(couple, 10, -7);
  assert.ok(Math.abs(atZero.lTotalZ - atShifted.lTotalZ) < 1e-9);
});

test('torqueImpulseTheoremStep satisfies J_theta = integral(tau dt) = I * (omega_f - omega_0)', () => {
  const halfSine = torqueImpulseTheoremStep(2.0, 3.0, 10, 2.0, 2.0, 'half-sine');
  // Integral of 10*sin(pi*t/2) from 0 to 2 is 10*(4/pi) = 40/pi
  const expectedJ = 40 / Math.PI;
  assert.ok(Math.abs(halfSine.totalImpulse - expectedJ) < 1e-9);
  assert.ok(Math.abs(halfSine.lFinal - (6.0 + expectedJ)) < 1e-9);
  assert.ok(Math.abs(halfSine.omegaFinal - (3.0 + expectedJ / 2.0)) < 1e-9);

  // Triangle pulse continuity and midpoint half-area check
  const triQ1 = torqueImpulseTheoremStep(2.0, 2.0, 12, 2.0, 0.5, 'triangle');
  const triMid = torqueImpulseTheoremStep(2.0, 2.0, 12, 2.0, 1.0, 'triangle');
  const triQ3 = torqueImpulseTheoremStep(2.0, 2.0, 12, 2.0, 1.5, 'triangle');
  const triEnd = torqueImpulseTheoremStep(2.0, 2.0, 12, 2.0, 2.0, 'triangle');
  assert.ok(Math.abs(triEnd.totalImpulse - 12.0) < 1e-9);
  assert.ok(Math.abs(triMid.impulseNow - 6.0) < 1e-9);
  assert.ok(triQ1.lNow < triMid.lNow && triMid.lNow < triQ3.lNow && triQ3.lNow < triEnd.lNow);
});

test('skaterAngularMomentumState and bulletRodInelasticCapture conserve L while tracking energy change', () => {
  const skater = skaterAngularMomentumState(2.0, 6.0, 1.0, 0.5, 2.0);
  // I1 = 2 + 6(1) = 8, I2 = 2 + 6(0.25) = 3.5 -> L = 16, omega2 = 16/3.5
  assert.ok(Math.abs(skater.lConst - 16) < 1e-9);
  assert.ok(Math.abs(skater.omega2 - 16 / 3.5) < 1e-9);
  assert.ok(skater.workInternalJ > 0);

  const capture = bulletRodInelasticCapture(0.5, 20, 1.0, 1.5, 1.0, false);
  // End-pivoted rod: I_rod = 1/3 (1.5)(1)^2 = 0.5, I_bullet = 0.5(1)^2 = 0.5 -> I_tot = 1.0
  // L = 0.5 * 20 * 1 = 10 -> omega_f = 10 rad/s
  assert.ok(Math.abs(capture.iTotal - 1.0) < 1e-9);
  assert.ok(Math.abs(capture.omegaFinal - 10) < 1e-9);
  assert.ok(capture.energyLostJ > 0);
});

test('ellipticalOrbitKeplerState conserves specific angular momentum r_p v_p = r_a v_a', () => {
  const orbit = ellipticalOrbitKeplerState(2.0, 0.5, 0);
  assert.ok(Math.abs(orbit.rPerihelion - 1.0) < 1e-9);
  assert.ok(Math.abs(orbit.rAphelion - 3.0) < 1e-9);
  assert.ok(Math.abs(orbit.speedRatioVpOverVa - 3.0) < 1e-9);
  assert.ok(
    Math.abs(orbit.rPerihelion * orbit.vPerihelionFactor - orbit.rAphelion * orbit.vAphelionFactor) < 1e-9,
  );
});
