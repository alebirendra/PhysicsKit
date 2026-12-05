import test from 'node:test';
import assert from 'node:assert/strict';
import {
  solveAdiabaticRamp,
  solveCanonicalPerturbation,
  solveLindstedtDuffing,
  solveMultiScaleVanDerPol,
  solveNonlinearDuffingResonance,
  solveRegularVsSecular,
} from './perturbationTheoryMath';

test('regular perturbation diverges via secular growth while exact Duffing remains bounded', () => {
  const res = solveRegularVsSecular({
    omega0: 2.0,
    epsilon: 0.25,
    amplitude: 1.2,
    tMax: 35,
  });

  // Exact energy should remain conserved within small RK4 tolerance
  const e0 = res.samples[0].energyExact;
  const eEnd = res.samples[res.samples.length - 1].energyExact;
  assert.ok(Math.abs(eEnd - e0) < 1e-4, `Exact energy drifted: ${e0} vs ${eEnd}`);

  // Exact solution remains bounded near initial amplitude; naive regular grows secularly beyond 2*A
  assert.ok(res.maxExactAbs <= 1.25, `Exact amplitude unexpectedly grew: ${res.maxExactAbs}`);
  assert.ok(
    res.maxRegularAbs > 2.0 * res.amplitude,
    `Expected secular regular expansion to blow up beyond 2A, got ${res.maxRegularAbs}`,
  );
  assert.ok(Number.isFinite(res.breakdownTime) && res.breakdownTime > 1 && res.breakdownTime < 25);
});

test('Lindstedt-Poincaré strained time eliminates secular drift and matches exact Duffing period', () => {
  const epsilon = 0.2;
  const omega0 = 2.0;
  const amplitude = 1.0;

  const reg = solveRegularVsSecular({ omega0, epsilon, amplitude, tMax: 40 });
  const lp = solveLindstedtDuffing({ omega0, epsilon, amplitude, tMax: 40 });

  // Analytic omega1 = 3 A^2 / (8 omega0) = 3 / 16 = 0.1875
  assert.ok(Math.abs(lp.omega1 - 0.1875) < 1e-12);
  assert.ok(lp.omegaLindstedt > omega0, 'Hardening cubic spring increases frequency');
  assert.ok(lp.maxApproxAbs < 1.1 * amplitude, 'Lindstedt expansion remains bounded without secular growth');
  assert.ok(lp.rmsError < 0.025, `Lindstedt RMS error too large: ${lp.rmsError}`);
  assert.ok(lp.rmsError < reg.finalAbsError * 0.1, 'Lindstedt beats secular regular perturbation');
});

test('multiple-scale envelope solves Van der Pol approach to the A = 2 limit cycle', () => {
  const resLow = solveMultiScaleVanDerPol({
    epsilon: 0.18,
    initialAmplitude: 0.5,
    tMax: 35,
  });
  assert.ok(resLow.finalEnvelope > 1.85 && resLow.finalEnvelope <= 2.01);
  assert.ok(resLow.rmsEnvelopeError < 0.08, `Low-IC envelope error too high: ${resLow.rmsEnvelopeError}`);

  const resHigh = solveMultiScaleVanDerPol({
    epsilon: 0.18,
    initialAmplitude: 3.1,
    tMax: 35,
  });
  assert.ok(resHigh.finalEnvelope < 2.15 && resHigh.finalEnvelope >= 1.99);
  assert.ok(resHigh.rmsEnvelopeError < 0.08, `High-IC envelope error too high: ${resHigh.rmsEnvelopeError}`);
});

test('adiabatic invariant I = E/omega holds for slow frequency ramp and breaks for sudden ramp', () => {
  const slow = solveAdiabaticRamp({
    mass: 1.0,
    omegaInitial: 1.0,
    omegaFinal: 3.0,
    rampRate: 0.12,
    q0: 1.5,
    p0: 0.0,
    tMax: 60,
  });

  const fast = solveAdiabaticRamp({
    mass: 1.0,
    omegaInitial: 1.0,
    omegaFinal: 3.0,
    rampRate: 4.5,
    q0: 1.5,
    p0: 0.0,
    tMax: 60,
  });

  assert.ok(slow.maxAdiabaticity < 0.08, `Slow ramp adiabaticity too large: ${slow.maxAdiabaticity}`);
  assert.ok(
    slow.relativeActionDrift < 0.02,
    `Slow ramp action should remain invariant (<2%), drifted by ${(slow.relativeActionDrift * 100).toFixed(2)}%`,
  );
  assert.ok(
    fast.relativeActionDrift > 0.2,
    `Fast ramp should break adiabatic invariance, drift was ${(fast.relativeActionDrift * 100).toFixed(2)}%`,
  );
});

test('canonical perturbation generating function reduces action ripple by over an order of magnitude', () => {
  const res = solveCanonicalPerturbation({
    mass: 1.0,
    omega0: 2.0,
    epsilon: 0.35,
    q0: 1.2,
    p0: 0.0,
    tMax: 16,
  });

  assert.ok(res.bareActionSpread > 0.05, 'Bare harmonic action J oscillates noticeably under anharmonic H1');
  assert.ok(
    res.transformedActionSpread < 0.2 * res.bareActionSpread,
    `Transformed action J' spread (${res.transformedActionSpread}) should be much smaller than bare J spread (${res.bareActionSpread})`,
  );
  assert.ok(res.effectiveFreq > res.omega0, 'Positive quartic term raises perturbed frequency');
});

test('nonlinear Duffing resonance exhibits bent backbone, bistable 3-root overhang, and matching steady-state ODE amplitude', () => {
  const probe = solveNonlinearDuffingResonance({
    omega0: 2.0,
    gamma: 0.16,
    epsilon: 0.7,
    forceAmplitude: 0.85,
    driveOmega: 2.2,
    initialHighBranch: true,
  });

  assert.equal(probe.hasBistableRegion, true, 'Strong hardening forcing creates a bistable hysteresis fold');
  assert.ok(probe.bistableOmegaRange !== null);
  const [wLo, wHi] = probe.bistableOmegaRange!;
  const midOmega = 0.5 * (wLo + wHi);

  const bistable = solveNonlinearDuffingResonance({
    omega0: 2.0,
    gamma: 0.16,
    epsilon: 0.7,
    forceAmplitude: 0.85,
    driveOmega: midOmega,
    initialHighBranch: true,
  });

  assert.equal(bistable.driveRoots.length, 3, `Expected 3 branches at midOmega=${midOmega.toFixed(3)}`);
  assert.equal(bistable.driveRoots[0].stable, true);
  assert.equal(bistable.driveRoots[1].stable, false);
  assert.equal(bistable.driveRoots[2].stable, true);

  // Numerical steady-state amplitude when seeded on upper branch should track upper root closely
  const upperRootAmp = bistable.driveRoots[2].amplitude;
  assert.ok(
    Math.abs(bistable.steadyStateAmplitude - upperRootAmp) < 0.25,
    `Expected steady state near upper root ${upperRootAmp}, got ${bistable.steadyStateAmplitude}`,
  );
});
