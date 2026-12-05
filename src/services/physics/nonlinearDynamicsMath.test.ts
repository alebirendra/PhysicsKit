import assert from 'node:assert/strict';
import test from 'node:test';
import {
  classifyJacobian2x2,
  solveBifurcationSystem,
  solveChirikovStandardMap,
  solveDoublePendulumComparison,
  solveDrivenDampedPendulum,
  solveLogisticMapAnalysis,
  solveLorenzDivergence,
  solvePhasePortraitAndLimitCycle,
} from './nonlinearDynamicsMath';

test('classifyJacobian2x2 correctly distinguishes saddle, spiral, node, and center equilibria', () => {
  const saddle = classifyJacobian2x2('saddle', 0, 0, 0, 1, 1, -0.4);
  assert.equal(saddle.classification, 'Saddle');
  assert.equal(saddle.isStable, false);
  assert.ok(saddle.det < 0);

  const unstableSpiral = classifyJacobian2x2('vdp', 0, 0, 0, 1, -1, 0.8);
  assert.equal(unstableSpiral.classification, 'Unstable Spiral');
  assert.equal(unstableSpiral.isStable, false);

  const stableNode = classifyJacobian2x2('node', 1, 0, 0, 1, -2, -3.5);
  assert.equal(stableNode.classification, 'Stable Node');
  assert.equal(stableNode.isStable, true);

  const center = classifyJacobian2x2('center', 0, 0, 0, 1, -4, 0);
  assert.equal(center.classification, 'Center');
  assert.equal(center.isStable, true);
});

test('solvePhasePortraitAndLimitCycle converges to radius ~2 limit cycle for weakly nonlinear Van der Pol', () => {
  const res = solvePhasePortraitAndLimitCycle({
    kind: 'van-der-pol',
    param: 0.4,
    x0: 0.35,
    v0: 0,
    tMax: 30,
  });

  assert.equal(res.equilibria[0]?.classification, 'Unstable Spiral');
  assert.ok(
    Math.abs(res.estimatedLimitRadius - 2.0) < 0.25,
    `Expected Van der Pol limit cycle radius near 2.0, got ${res.estimatedLimitRadius}`,
  );
});

test('solveBifurcationSystem captures pitchfork symmetry breaking and Hopf limit cycle birth', () => {
  const prePitchfork = solveBifurcationSystem({
    kind: 'pitchfork',
    r: -0.6,
    x0: 1.1,
    tMax: 12,
  });
  assert.ok(Math.abs(prePitchfork.finalState) < 0.02);

  const postPitchfork = solveBifurcationSystem({
    kind: 'pitchfork',
    r: 0.81,
    x0: 0.25,
    tMax: 16,
  });
  assert.ok(Math.abs(postPitchfork.finalState - 0.9) < 0.02);

  const postHopf = solveBifurcationSystem({
    kind: 'hopf',
    r: 0.64,
    x0: 0.2,
    omega: 2.5,
    tMax: 16,
  });
  assert.ok(Math.abs(postHopf.finalAmplitude - 0.8) < 0.03);
});

test('solveLorenzDivergence exhibits positive Lyapunov exponent ~0.9 at rho=28 and non-chaotic decay at rho=15', () => {
  const chaotic = solveLorenzDivergence({
    rho: 28,
    delta0: 1e-4,
    tMax: 24,
    steps: 960,
  });
  assert.equal(chaotic.isChaotic, true);
  assert.ok(
    chaotic.lyapunovMax > 0.65 && chaotic.lyapunovMax < 1.2,
    `Expected Lorenz lambda_max near 0.90, got ${chaotic.lyapunovMax}`,
  );
  assert.ok(chaotic.maxSeparation > 5.0);

  const steady = solveLorenzDivergence({
    rho: 15,
    delta0: 1e-4,
    tMax: 20,
    steps: 800,
  });
  assert.equal(steady.isChaotic, false);
  assert.ok(steady.lyapunovMax < 0.05);
});

test('solveLogisticMapAnalysis identifies fixed point, period-2 cycle, and chaotic Lyapunov > 0', () => {
  const fixed = solveLogisticMapAnalysis({ r: 2.8, x0: 0.4 });
  assert.equal(fixed.regimeLabel, 'Fixed Point');
  assert.equal(fixed.detectedPeriod, 1);
  assert.ok(fixed.lyapunovActive < 0);

  const period2 = solveLogisticMapAnalysis({ r: 3.2, x0: 0.4 });
  assert.equal(period2.regimeLabel, 'Periodic Cycle');
  assert.equal(period2.detectedPeriod, 2);
  assert.ok(period2.lyapunovActive < 0);

  const chaotic = solveLogisticMapAnalysis({ r: 3.9, x0: 0.4 });
  assert.equal(chaotic.regimeLabel, 'Chaotic Band');
  assert.ok(chaotic.lyapunovActive > 0.4);
});

test('solveDrivenDampedPendulum distinguishes periodic locking from chaotic forcing', () => {
  const periodic = solveDrivenDampedPendulum({
    gamma: 0.5,
    driveAmp: 0.9,
    driveOmega: 2 / 3,
    cycles: 60,
  });
  assert.equal(periodic.isChaotic, false);
  assert.ok(periodic.lyapunovEstimate < 0);

  const chaotic = solveDrivenDampedPendulum({
    gamma: 0.5,
    driveAmp: 1.5,
    driveOmega: 2 / 3,
    cycles: 85,
  });
  assert.equal(chaotic.isChaotic, true);
  assert.ok(chaotic.lyapunovEstimate > 0.025);
});

test('solveDoublePendulumComparison conserves mechanical energy while diverging exponentially', () => {
  const res = solveDoublePendulumComparison({
    theta1Initial: 2.1,
    theta2Initial: 2.3,
    delta0: 1e-3,
    tMax: 12,
    steps: 320,
  });

  assert.ok(
    res.relativeEnergyDrift < 1e-3,
    `Expected energy drift < 1e-3, got ${res.relativeEnergyDrift}`,
  );
  assert.ok(res.maxSeparation > 0.1, 'High-energy double pendulum should diverge macroscopically');
});

test('solveChirikovStandardMap preserves phase-space area and breaks KAM tori above critical K', () => {
  const integrable = solveChirikovStandardMap({ kickK: 0.15, iterationsPerOrbit: 160 });
  assert.equal(integrable.areaPreservationDet, 1);
  assert.ok(integrable.regularFraction > 0.8);

  const chaotic = solveChirikovStandardMap({ kickK: 2.4, iterationsPerOrbit: 160 });
  assert.equal(chaotic.areaPreservationDet, 1);
  assert.ok(chaotic.chaoticFraction > 0.6);
});
