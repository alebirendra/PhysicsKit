import test from 'node:test';
import assert from 'node:assert/strict';
import {
  evaluateHamiltonAndJacobiAction,
  simulateActionAngleAndPhase,
  simulateRouthianReduction,
  simulateSymplecticAndLiePoisson,
} from './variationalGeometricMath';

test('Hamilton action is stationary (minimized) at perturbation epsilon = 0', () => {
  const resZero = evaluateHamiltonAndJacobiAction({
    mode: 'hamilton',
    perturbationEps: 0,
    energyE: 1.5,
    wellDepthV0: 0.8,
    impactParam: 1.1,
  });
  const resPos = evaluateHamiltonAndJacobiAction({
    mode: 'hamilton',
    perturbationEps: 0.4,
    energyE: 1.5,
    wellDepthV0: 0.8,
    impactParam: 1.1,
  });
  const resNeg = evaluateHamiltonAndJacobiAction({
    mode: 'hamilton',
    perturbationEps: -0.4,
    energyE: 1.5,
    wellDepthV0: 0.8,
    impactParam: 1.1,
  });

  assert.ok(resPos.actionDelta > 0.05, 'Positive variation raises action above exact extremum');
  assert.ok(resNeg.actionDelta > 0.05, 'Negative variation raises action above exact extremum');
  assert.equal(resZero.actionDelta, 0);
  assert.ok(resZero.jacobiLength > 0 && resZero.maupertuisAction > 0);
});

test('Routhian reduction computes central-force V_eff minimum and cyclic frequency', () => {
  const res = simulateRouthianReduction({
    system: 'central-kepler',
    conservedMomentumP: 1.2,
    totalEnergy: -0.25,
    q0: 1.44,
    mass: 1.0,
    couplingK: 1.0,
    totalTime: 8.0,
  });

  // For V_eff(r) = -k/r + p^2/(2 m r^2), exact r_min = p^2 / (m k) = 1.44
  assert.ok(Math.abs(res.qMinEq - 1.44) < 0.05, `Expected r_min near 1.44, got ${res.qMinEq}`);
  assert.ok(Math.abs(res.vEffMin - (-1 / 2.88)) < 0.02);
  const e0 = 0.5 * res.samples[0].qDot ** 2 + res.samples[0].vEff;
  const eEnd = 0.5 * res.samples[res.samples.length - 1].qDot ** 2 + res.samples[res.samples.length - 1].vEff;
  assert.ok(Math.abs(eEnd - e0) < 1e-4, `Expected conserved Routhian energy, got drift ${Math.abs(eEnd - e0)}`);
  assert.ok(res.cyclicFreqAvg > 0.2 && res.samples.length > 100);
});

test('Symplectic Verlet preserves phase-space area while Euler inflates it, and Lie-Poisson preserves Casimir', () => {
  const sym = simulateSymplecticAndLiePoisson({
    mode: 'symplectic-area',
    integrator: 'symplectic',
    dt: 0.12,
    steps: 40,
    nonlinearityAlpha: 0.4,
    inertiaI1: 1.0,
    inertiaI2: 2.0,
    inertiaI3: 3.5,
    pi0: [0.4, 2.2, 0.3],
  });
  const euler = simulateSymplecticAndLiePoisson({
    mode: 'symplectic-area',
    integrator: 'euler',
    dt: 0.12,
    steps: 40,
    nonlinearityAlpha: 0.4,
    inertiaI1: 1.0,
    inertiaI2: 2.0,
    inertiaI3: 3.5,
    pi0: [0.4, 2.2, 0.3],
  });

  assert.ok(Math.abs(sym.areaRatio - 1.0) < 0.03, `Symplectic areaRatio should stay ~1, got ${sym.areaRatio}`);
  assert.ok(euler.areaRatio > 1.25, `Explicit Euler should expand phase area, got ${euler.areaRatio}`);
  assert.ok(sym.casimirDriftPct < 0.05, `Casimir should stay conserved, got ${sym.casimirDriftPct}%`);
  assert.equal(sym.isIntermediateAxis, true);
});

test('Geometric phase matches Foucault-Hannay solid angle -2pi(1 - cos theta0) = -180 deg at 60 deg', () => {
  const res = simulateActionAngleAndPhase({
    mode: 'geometric-phase',
    omega1: 1.5,
    omega2: 1.0,
    actionI1: 0.8,
    actionI2: 0.6,
    colatitudeDeg: 60,
    loopOmega: 1.0,
    totalTime: 18,
  });

  // At theta0 = 60 deg, cos(60) = 0.5 => Omega = 2pi(1 - 0.5) = pi sr => -180 deg
  assert.ok(Math.abs(res.solidAngleSr - Math.PI) < 1e-6);
  assert.ok(Math.abs(res.holonomyDeg - (-180)) < 1e-4);
  assert.equal(res.isCommensurate, true);
});
