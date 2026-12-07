import test from 'node:test';
import assert from 'node:assert/strict';
import {
  analyzePeriodicStability,
  computeInceStruttBoundaries,
  simulateCoupledSynchronization,
  simulateMathieuFloquet,
  simulateNonlinearOscillator,
} from './oscillatingCoupledMath';

test('Mathieu Floquet captures principal parametric resonance tongue at delta=1 and stability at delta=2.2', () => {
  // Principal tongue delta = 1, epsilon = 0.6, undamped -> |Tr(Phi)| > 2 -> unstable
  const res = simulateMathieuFloquet({
    delta: 1.0,
    epsilon: 0.6,
    dampingZeta: 0.0,
    x0: 0.2,
    v0: 0.0,
    periods: 6,
  });
  assert.ok(res.isUnstable, 'delta=1, epsilon=0.6 should lie inside principal parametric resonance tongue');
  assert.ok(res.floquetMu1 > 1.15, `expected dominant Floquet multiplier > 1.15, got ${res.floquetMu1}`);
  assert.ok(res.growthExponent > 0.05, 'Floquet exponent should be strictly positive');

  // Off-resonance delta = 2.2, small epsilon = 0.35 -> neutrally/asymptotically stable
  const stable = simulateMathieuFloquet({
    delta: 2.2,
    epsilon: 0.35,
    dampingZeta: 0.02,
    x0: 0.5,
    v0: 0.0,
    periods: 6,
  });
  assert.equal(stable.isUnstable, false);
  assert.ok(stable.floquetMu1 <= 1.0, `damped off-resonance should decay, got mu1=${stable.floquetMu1}`);

  const curves = computeInceStruttBoundaries(0);
  assert.ok(curves.length > 20);
  assert.ok(Math.abs(curves[0].deltaLeft1 - 1.0) < 1e-6);
});

test('Van der Pol oscillator converges to limit cycle radius ~2 and Duffing bends backbone upward for beta>0', () => {
  const vdp = simulateNonlinearOscillator({
    kind: 'vdp',
    alpha: 1.0,
    beta: 0,
    mu: 0.5,
    dampingZeta: 0,
    driveAmp: 0,
    driveFreq: 1.0,
    x0: 0.15,
    v0: 0.0,
    totalTime: 28,
  });
  assert.ok(Math.abs(vdp.steadyPeakAmp - 2.0) < 0.12, `VdP limit cycle amplitude should approach 2, got ${vdp.steadyPeakAmp}`);

  const duffingHard = simulateNonlinearOscillator({
    kind: 'duffing',
    alpha: 1.0,
    beta: 0.6,
    mu: 0,
    dampingZeta: 0.08,
    driveAmp: 0.9,
    driveFreq: 1.4,
    x0: 0.1,
    v0: 0.0,
    totalTime: 18,
  });
  const hasOverhang = duffingHard.backboneCurve.some((pt) => pt.ampUnstable !== null);
  assert.ok(hasOverhang, 'strong hardening Duffing drive should exhibit multivalued bistable overhang');
});

test('Coupled phase synchronization satisfies Adler critical threshold K_c = |Delta omega| and coupled Duffing transfers energy', () => {
  const unlocked = simulateCoupledSynchronization({
    mode: 'sync-kuramoto',
    omega1: 1.4,
    omega2: 1.0,
    couplingK: 0.25, // < 0.4
    nonlinearityBeta: 0,
    damping: 0,
    x1_0: 0.2,
    x2_0: -0.4,
    totalTime: 24,
  });
  assert.equal(unlocked.isSynchronized, false);
  assert.ok(Math.abs(unlocked.criticalCoupling - 0.4) < 1e-6);

  const locked = simulateCoupledSynchronization({
    mode: 'sync-kuramoto',
    omega1: 1.4,
    omega2: 1.0,
    couplingK: 0.75, // > 0.4
    nonlinearityBeta: 0,
    damping: 0,
    x1_0: 0.2,
    x2_0: -0.4,
    totalTime: 24,
  });
  assert.equal(locked.isSynchronized, true);
  assert.ok(locked.finalOrderParam > 0.85, `locked oscillators should reach high order parameter, got ${locked.finalOrderParam}`);

  const coupledDuffing = simulateCoupledSynchronization({
    mode: 'coupled-duffing',
    omega1: 1.0,
    omega2: 1.0,
    couplingK: 0.35,
    nonlinearityBeta: 0.15,
    damping: 0,
    x1_0: 1.0,
    x2_0: 0.0,
    totalTime: 24,
  });
  assert.ok(coupledDuffing.energyTransferPct > 65, `resonant coupled Duffing should exchange substantial energy, got ${coupledDuffing.energyTransferPct}%`);
});

test('Floquet periodic stability analysis computes Jacobian multipliers inside unit disk for damped linear/weakly-nonlinear drive', () => {
  const stab = analyzePeriodicStability({
    driveRatio: 1.2,
    nonlinearityBeta: 0.25,
    dampingZeta: 0.15,
    driveAmp: 0.5,
    perturbationEps: 0.2,
  });
  assert.equal(stab.isStable, true);
  assert.ok(stab.maxMultiplierMag < 1.0, `expected |mu_max| < 1 for damped driven periodic orbit, got ${stab.maxMultiplierMag}`);
  assert.ok(stab.floquetExponent < 0);
  const firstNorm = stab.poincarePoints[0].perturbationNorm;
  const lastNorm = stab.poincarePoints[stab.poincarePoints.length - 1].perturbationNorm;
  assert.ok(lastNorm < firstNorm * 0.5, 'perturbation on Poincare section should decay onto stable periodic orbit');
});
