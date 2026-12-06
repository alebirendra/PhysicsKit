import test from 'node:test';
import assert from 'node:assert/strict';
import {
  cr3bpTwoOmega,
  evaluateRocheAndTides,
  simulateNBodySystem,
  simulatePerturbationsAndResonance,
  solveLagrangePointsAndHill,
} from './celestialMechanicsMath';

test('simulateNBodySystem conserves total energy, angular momentum, and barycenter in 2-body and figure-8 orbits', () => {
  const twoBody = simulateNBodySystem({
    preset: 'two-body-barycenter',
    massRatio: 0.4,
    eccentricityFactor: 0.85,
    totalTime: 8.0,
    dt: 0.004,
  });
  assert.equal(twoBody.bodies.length, 2);
  assert.ok(twoBody.energyDriftPct < 0.05, `Expected tiny energy drift, got ${twoBody.energyDriftPct}`);
  assert.ok(twoBody.angMomentumDriftPct < 0.05);
  assert.ok(twoBody.barycenterDrift < 1e-9);

  const fig8 = simulateNBodySystem({
    preset: 'figure-eight-3body',
    massRatio: 1.0,
    eccentricityFactor: 1.0,
    totalTime: 6.3,
    dt: 0.0025,
  });
  assert.equal(fig8.bodies.length, 3);
  assert.ok(fig8.energyDriftPct < 0.05);
  assert.ok(fig8.barycenterDrift < 1e-8);
});

test('solveLagrangePointsAndHill locates L1-L5 equilibria accurately with C_L1 > C_L2 > C_L3 > C_L4 = C_L5', () => {
  const res = solveLagrangePointsAndHill({
    massParamMu: 0.01215, // Earth-Moon mass parameter
    jacobiC: 3.16,
    preset: 'tadpole-l4',
  });

  const byName = Object.fromEntries(res.lagrangePoints.map((p) => [p.name, p]));
  assert.ok(byName.L1.residual < 1e-10);
  assert.ok(byName.L2.residual < 1e-10);
  assert.ok(byName.L3.residual < 1e-10);

  // Ordering along synodic x-axis: x_L3 < -mu < x_L1 < 1-mu < x_L2
  assert.ok(byName.L3.x < res.primary1.x);
  assert.ok(res.primary1.x < byName.L1.x && byName.L1.x < res.primary2.x);
  assert.ok(res.primary2.x < byName.L2.x);

  // Jacobi ordering for 0 < mu < 0.5
  assert.ok(byName.L1.jacobiC > byName.L2.jacobiC);
  assert.ok(byName.L2.jacobiC > byName.L3.jacobiC);
  assert.ok(byName.L3.jacobiC > byName.L4.jacobiC);
  assert.ok(Math.abs(byName.L4.jacobiC - byName.L5.jacobiC) < 1e-12);
  assert.equal(res.l4Stable, true);
  assert.equal(res.twoOmegaGrid.length, res.gridSize * res.gridSize);
  assert.ok(cr3bpTwoOmega(byName.L4.x, byName.L4.y, res.mu) > 2.95);
});

test('evaluateRocheAndTides enforces fluid-to-rigid Roche ratio and torque migration signs', () => {
  const outward = evaluateRocheAndTides({
    densityRatio: 1.5,
    separationRp: 2.0,
    loveNumberK2: 0.3,
    phaseLagDeg: 8,
    eccentricity: 0.04,
  });
  const inward = evaluateRocheAndTides({
    densityRatio: 1.5,
    separationRp: 1.3,
    loveNumberK2: 0.3,
    phaseLagDeg: -8,
    eccentricity: 0.04,
  });

  const expectedRatio = 2.44 / Math.cbrt(2);
  assert.ok(Math.abs(outward.fluidRocheRp / outward.rigidRocheRp - expectedRatio) < 1e-6);
  assert.equal(outward.status, 'Fluid Deformation Zone');
  assert.ok(outward.tidalTorqueNormalized > 0);
  assert.ok(inward.tidalTorqueNormalized < 0);
  assert.equal(outward.migrationDirection, 'Outward (Super-synchronous)');
  assert.equal(inward.migrationDirection, 'Inward Decay (Sub-synchronous)');
});

test('simulatePerturbationsAndResonance verifies J2 critical inclination sign flip, libration/circulation, and Hill stability', () => {
  const progradeLowInc = simulatePerturbationsAndResonance({
    j2Coeff: 0.005,
    inclinationDeg: 25,
    eccentricity0: 0.1,
    resonanceRatio: '2:1',
    resonanceDetuning: 0.45,
    planetMassSumRatio: 1.0,
    semiMajorGapRatio: 1.0,
  });
  const polarHighInc = simulatePerturbationsAndResonance({
    j2Coeff: 0.005,
    inclinationDeg: 78,
    eccentricity0: 0.1,
    resonanceRatio: '2:1',
    resonanceDetuning: 1.35,
    planetMassSumRatio: 6.0,
    semiMajorGapRatio: 0.4,
  });

  assert.ok(progradeLowInc.nodalRate < 0);
  assert.ok(progradeLowInc.apsidalRate > 0);
  assert.ok(polarHighInc.apsidalRate < 0);
  assert.ok(Math.abs(progradeLowInc.criticalInclinationDeg - 63.4349) < 0.01);
  assert.equal(progradeLowInc.isLibrating, true);
  assert.equal(polarHighInc.isLibrating, false);
  assert.equal(progradeLowInc.hillStable, true);
  assert.equal(polarHighInc.hillStable, false);
});
