import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeStructureAndTransport,
  evaluateLJCoulomb,
  minimumImageDelta,
  simulateLJFluidBox,
  simulateThermostatBarostat,
  wrapCoord,
} from './molecularDynamicsMath';

test('evaluateLJCoulomb places minimum at r = 2^(1/6)*sigma with depth -epsilon and zero force', () => {
  const res = evaluateLJCoulomb({
    epsilon: 1.5,
    sigma: 1.0,
    cutoffRc: 2.5,
    qProduct: 1.0,
    kappa: 0.8,
  });

  assert.ok(Math.abs(res.rMin - Math.pow(2, 1 / 6)) < 1e-6);
  assert.equal(res.uMin, -1.5);
  assert.ok(Math.abs(res.forceZeroAtRMin) < 1e-10);
  assert.ok(res.screenedAtSigma < res.coulombAtSigma);
});

test('minimumImageDelta and wrapCoord enforce periodic boundary conditions cleanly', () => {
  const L = 10;
  assert.ok(Math.abs(minimumImageDelta(8.5, L) - (-1.5)) < 1e-12);
  assert.ok(Math.abs(minimumImageDelta(-8.0, L) - 2.0) < 1e-12);
  assert.ok(Math.abs(wrapCoord(-1.25, L) - 8.75) < 1e-12);
  assert.ok(Math.abs(wrapCoord(12.5, L) - 2.5) < 1e-12);
});

test('simulateLJFluidBox preserves total NVE energy closely and cuts pair checks with neighbor lists', () => {
  const res = simulateLJFluidBox({
    numAtoms: 25,
    boxLength: 8.5,
    targetTemp: 1.0,
    cutoffRc: 2.2,
    dt: 0.005,
    steps: 120,
    usePbc: true,
    seed: 99,
  });

  assert.equal(res.atoms.length, 25);
  assert.equal(res.allPairsCount, (25 * 24) / 2);
  assert.ok(res.neighborPairsCount < res.allPairsCount);
  assert.ok(res.energyDriftPct < 2.5, `expected NVE energy drift < 2.5%, got ${res.energyDriftPct}`);
  assert.ok(res.meanTemp > 0.2);
});

test('simulateThermostatBarostat drives temperature and pressure toward target setpoints', () => {
  const nvt = simulateThermostatBarostat({
    mode: 'berendsen-nvt',
    targetTemp: 1.5,
    targetPressure: 1.2,
    couplingTau: 0.25,
    initialTemp: 0.6,
    totalSteps: 180,
  });
  assert.ok(Math.abs(nvt.finalTemp - 1.5) < 0.25);

  const npt = simulateThermostatBarostat({
    mode: 'npt-barostat',
    targetTemp: 1.2,
    targetPressure: 1.8,
    couplingTau: 0.25,
    initialTemp: 1.2,
    totalSteps: 220,
  });
  assert.ok(Math.abs(npt.finalPressure - 1.8) < 0.35);
});

test('computeStructureAndTransport resolves phase structure, Einstein diffusion, and block error plateau', () => {
  const liquid = computeStructureAndTransport({
    densityRho: 0.65,
    temperature: 1.1,
    maxTime: 16,
  });
  const crystal = computeStructureAndTransport({
    densityRho: 0.92,
    temperature: 0.55,
    maxTime: 16,
  });

  assert.equal(liquid.phaseLabel, 'Dense Liquid');
  assert.equal(crystal.phaseLabel, 'Ordered Crystal');
  assert.ok(crystal.firstPeakG > liquid.firstPeakG);
  assert.ok(liquid.diffusionCoeff > crystal.diffusionCoeff);

  const lastMsd = liquid.msdCurve[liquid.msdCurve.length - 1];
  assert.ok(lastMsd.runningD > 0 && Math.abs(lastMsd.runningD - liquid.diffusionCoeff) < 0.05);
  assert.ok(liquid.blockErrors[liquid.blockErrors.length - 1].sem > liquid.blockErrors[0].sem);
});
