import assert from 'node:assert/strict';
import test from 'node:test';
import {
  solveCoupledBeats,
  solveCoupledPendulums,
  solveDiscreteChain,
  solveTwoCoupledOscillators,
} from './coupledOscillationsMath.ts';

test('identical two-oscillator system yields exact symmetric/antisymmetric modes, M-orthogonality, and energy conservation', () => {
  const params = {
    m1: 2,
    m2: 2,
    k1: 8,
    k2: 8,
    kc: 6,
    x10: 1.2,
    x20: -0.4,
    v10: 0.5,
    v20: -0.3,
    timeS: 0,
  };
  const res0 = solveTwoCoupledOscillators(params);

  // omega1 = sqrt(k/m) = sqrt(8/2) = 2 rad/s; omega2 = sqrt((k+2kc)/m) = sqrt(20/2) = sqrt(10)
  assert.ok(Math.abs(res0.omega1 - 2) < 1e-10);
  assert.ok(Math.abs(res0.omega2 - Math.sqrt(10)) < 1e-10);
  assert.ok(Math.abs(res0.ratio1 - 1) < 1e-10);
  assert.ok(Math.abs(res0.ratio2 + 1) < 1e-10);
  assert.ok(Math.abs(res0.mOrthogonalityDot) < 1e-12);
  assert.ok(Math.abs(res0.kOrthogonalityDot) < 1e-12);

  // Energy conservation at arbitrary later time
  const resT = solveTwoCoupledOscillators({ ...params, timeS: 4.37 });
  assert.ok(Math.abs(resT.totalEnergyJ - res0.totalEnergyJ) < 1e-10);
  assert.ok(Math.abs((resT.mode1EnergyJ + resT.mode2EnergyJ) - resT.totalEnergyJ) < 1e-10);
});

test('asymmetric two-oscillator eigenvalue problem satisfies M- and K-orthogonality and mode decoupling', () => {
  const base = {
    m1: 1.5,
    m2: 3.0,
    k1: 12,
    k2: 18,
    kc: 9,
    x10: 1,
    x20: 0,
    v10: 0,
    v20: 0,
    timeS: 0,
  };
  const r0 = solveTwoCoupledOscillators(base);
  assert.ok(Math.abs(r0.mOrthogonalityDot) < 1e-11);
  assert.ok(Math.abs(r0.kOrthogonalityDot) < 1e-11);

  // Pure mode-1 excitation keeps q2 === 0 at all times
  const pureMode1 = solveTwoCoupledOscillators({
    ...base,
    x10: r0.mode1[0],
    x20: r0.mode1[1],
    timeS: 2.1,
  });
  assert.ok(Math.abs(pureMode1.q2) < 1e-12);
  assert.ok(Math.abs(pureMode1.mode2EnergyJ) < 1e-12);
});

test('coupled pendulums preserve in-phase frequency sqrt(g/L) and match attached coupling shift', () => {
  const res = solveCoupledPendulums({
    massKg: 1,
    lengthM: 2.45,
    gravity: 9.8,
    kc: 10,
    attachRatio: 0.5,
    theta10Deg: 6,
    theta20Deg: 6,
    timeS: 1.25,
  });

  // g/L = 9.8 / 2.45 = 4 -> omega1 = 2 rad/s
  assert.ok(Math.abs(res.omega1 - 2) < 1e-10);
  // omega2 = sqrt(4 + 2*10*0.25/1) = sqrt(9) = 3 rad/s
  assert.ok(Math.abs(res.omega2 - 3) < 1e-10);
  // In-phase initialization keeps theta1 === theta2
  assert.ok(Math.abs(res.theta1Deg - res.theta2Deg) < 1e-12);
});

test('weak-coupling beats transfer full energy from mass 1 to mass 2 at t = pi / (omega2 - omega1)', () => {
  const params = {
    massKg: 1,
    k: 16,
    kc: 1,
    x10: 1.0,
    timeS: 0,
  };
  const r0 = solveCoupledBeats(params);
  assert.ok(Math.abs(r0.omega1 - 4) < 1e-10);
  assert.ok(Math.abs(r0.omega2 - Math.sqrt(18)) < 1e-10);

  const rTransfer = solveCoupledBeats({ ...params, timeS: r0.transferTimeS });
  assert.ok(Math.abs(rTransfer.envelope1) < 1e-10);
  assert.ok(Math.abs(rTransfer.envelope2 - 1.0) < 1e-10);
  assert.ok(Math.abs(rTransfer.totalEnergyJ - r0.totalEnergyJ) < 1e-10);
});

test('discrete N-particle chain obeys sine dispersion and converges toward continuous string at low mode numbers', () => {
  const res = solveDiscreteChain({
    countN: 10,
    activeModeN: 1,
    massKg: 1,
    stiffnessK: 100,
    amplitude: 0.2,
    timeS: 0,
  });

  assert.equal(res.particles.length, 10);
  assert.equal(res.dispersion.length, 10);
  assert.ok(res.omegaActive < res.omegaContinuousActive);
  assert.ok(res.omegaMaxCutoff === 20);
  // Symmetric fundamental mode (n=1): u_1 == u_10
  assert.ok(Math.abs(res.particles[0].displacement - res.particles[9].displacement) < 1e-12);
  // Discrete dispersion is strictly monotonic with mode index
  for (let i = 1; i < res.dispersion.length; i += 1) {
    assert.ok(res.dispersion[i].omegaDiscrete > res.dispersion[i - 1].omegaDiscrete);
  }
});
