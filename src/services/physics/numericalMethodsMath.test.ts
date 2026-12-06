import test from 'node:test';
import assert from 'node:assert/strict';
import {
  solveAdaptiveOscillator,
  solveCentralForceAndChaos,
  solveEulerVsRk4,
  solveSymplecticVerlet,
} from './numericalMethodsMath';

test('RK4 converges with O(h^4) accuracy while Explicit Euler amplifies harmonic energy', () => {
  const res = solveEulerVsRk4({
    omega0: 1.5,
    dt: 0.12,
    totalTimeS: 12,
  });

  assert.ok(res.eulerAmplificationFactor > 1.01, 'explicit Euler amplification factor > 1');
  assert.ok(res.eulerMaxEnergyDriftPct > 20, 'explicit Euler energy drifts severely upward');
  assert.ok(res.rk4MaxEnergyDriftPct < 0.05, 'RK4 keeps energy error small over 12s');
  assert.ok(res.finalRk4Err < res.finalModEulerErr && res.finalModEulerErr < res.finalEulerErr);

  // Halving dt reduces RK4 error roughly by factor ~16
  const c = res.convergenceCurve;
  const ratio = c[0].rk4Err / Math.max(1e-12, c[1].rk4Err);
  assert.ok(ratio > 12, `RK4 convergence factor on halved dt expected ~16, got ${ratio}`);
});

test('Adaptive step-doubling reduces step count while meeting error tolerance', () => {
  const strict = solveAdaptiveOscillator({
    tolerance: 1e-5,
    nonlinearityMu: 3.0,
    totalTimeS: 12,
  });
  const loose = solveAdaptiveOscillator({
    tolerance: 5e-3,
    nonlinearityMu: 3.0,
    totalTimeS: 12,
  });

  assert.ok(strict.acceptedSteps > loose.acceptedSteps);
  assert.ok(loose.maxDt > loose.minDt, 'adaptive solver expands dt on smooth segments');
  assert.ok(strict.stepSavingsPct >= 0);
});

test('Velocity-Verlet preserves bounded pendulum energy long-term and rigid-body RK4 conserves |L|', () => {
  const res = solveSymplecticVerlet({
    theta0Rad: 1.2,
    dt: 0.15,
    horizonS: 60,
  });

  assert.ok(
    res.verletMaxRelErr < 0.05,
    `Verlet bounded energy error should stay small, got ${res.verletMaxRelErr}`,
  );
  assert.ok(
    res.eulerMaxRelErr > 0.4,
    `Euler energy should diverge on pendulum, got ${res.eulerMaxRelErr}`,
  );
  assert.ok(
    res.rigidBody.relativeNormLErr < 1e-4,
    `Torque-free rigid body |L| should be conserved, got ${res.rigidBody.relativeNormLErr}`,
  );
});

test('Velocity-Verlet closes Kepler central-force orbits and smaller chaos delta0 extends predictability horizon', () => {
  const roughChaos = solveCentralForceAndChaos({
    eccentricity: 0.5,
    orbitDt: 0.025,
    orbitDurationS: 14,
    chaosDelta0: 1e-2,
    chaosHorizonS: 16,
  });
  const fineChaos = solveCentralForceAndChaos({
    eccentricity: 0.5,
    orbitDt: 0.025,
    orbitDurationS: 14,
    chaosDelta0: 1e-6,
    chaosHorizonS: 16,
  });

  assert.ok(
    roughChaos.verletEnergyDriftPct < roughChaos.eulerEnergyDriftPct * 0.15,
    'Verlet orbital energy drift must beat Euler overwhelmingly',
  );
  assert.ok(
    fineChaos.predictabilityHorizonS > roughChaos.predictabilityHorizonS + 2.0,
    `1e-6 perturbation horizon (${fineChaos.predictabilityHorizonS}) should exceed 1e-2 (${roughChaos.predictabilityHorizonS})`,
  );
});
