import test from 'node:test';
import assert from 'node:assert/strict';
import {
  COULOMB_K,
  ELEMENTARY_CHARGE_E,
  EM_SI_DIMENSIONS,
  evaluateChargeQuantizationAndTransfer,
  evaluateCoulombAndGravityComparison,
  evaluateMaterialConduction,
  evaluateMicroMacroAveraging,
  pointChargeBoostedField,
  simulateLorentzTrajectory,
  SPEED_OF_LIGHT,
  transformRelativisticFields,
  verifyElectromagneticConstants,
} from './emIntroMath';

test('charge quantization and isolated two-sphere conservation obey Q = n*e and q1+q2 = const', () => {
  const res = evaluateChargeQuantizationAndTransfer({
    excessQuanta: -5,
    q1MicroC: 6.0,
    q2MicroC: -2.0,
    spheresInContact: true,
    groundSecondSphere: false,
  });

  assert.equal(res.netQuantaCount, -5);
  assert.ok(Math.abs(res.netChargeCoulombs + 5 * ELEMENTARY_CHARGE_E) < 1e-28);
  assert.equal(res.finalQ1MicroC, 2.0);
  assert.equal(res.finalQ2MicroC, 2.0);
  assert.equal(res.initialTotalMicroC, 4.0);
  assert.equal(res.finalTotalMicroC, 4.0);
  assert.equal(res.isIsolatedConserved, true);

  const grounded = evaluateChargeQuantizationAndTransfer({
    excessQuanta: 3,
    q1MicroC: 6.0,
    q2MicroC: -2.0,
    spheresInContact: false,
    groundSecondSphere: true,
  });
  assert.equal(grounded.finalQ1MicroC, 6.0);
  assert.equal(grounded.finalQ2MicroC, 0);
  assert.equal(grounded.isIsolatedConserved, false);
});

test('conductor vs semiconductor vs insulator exhibit distinct conductivity temperature scaling', () => {
  const cuCold = evaluateMaterialConduction({ materialClass: 'conductor', electricFieldVPerM: 10, temperatureK: 250 });
  const cuHot = evaluateMaterialConduction({ materialClass: 'conductor', electricFieldVPerM: 10, temperatureK: 400 });
  const siCold = evaluateMaterialConduction({ materialClass: 'semiconductor', electricFieldVPerM: 10, temperatureK: 250 });
  const siHot = evaluateMaterialConduction({ materialClass: 'semiconductor', electricFieldVPerM: 10, temperatureK: 400 });
  const glass = evaluateMaterialConduction({ materialClass: 'insulator', electricFieldVPerM: 10, temperatureK: 300 });

  assert.ok(cuCold.conductivitySPerM > cuHot.conductivitySPerM, 'Metals lose conductivity as T rises');
  assert.ok(siHot.conductivitySPerM > siCold.conductivitySPerM, 'Semiconductors gain conductivity as T rises');
  assert.ok(cuHot.conductivitySPerM > siHot.conductivitySPerM && siCold.conductivitySPerM > glass.conductivitySPerM);
});

test('Coulomb vs gravity ratio scales inversely squared with distance and is >1e35 for protons', () => {
  const qMicro = ELEMENTARY_CHARGE_E * 1e6;
  const r1 = evaluateCoulombAndGravityComparison({ q1MicroC: qMicro, q2MicroC: qMicro, separationM: 1.0 });
  const r2 = evaluateCoulombAndGravityComparison({ q1MicroC: qMicro, q2MicroC: qMicro, separationM: 2.0 });

  assert.equal(r1.attractive, false);
  assert.ok(Math.abs(r1.electrostaticForceN / r2.electrostaticForceN - 4) < 1e-9);
  assert.ok(r1.forceRatio > 1e36 && r1.forceRatio < 2e36);
  assert.ok(COULOMB_K > 8.98e9 && COULOMB_K < 9.0e9);
});

test('Lorentz velocity selector passes particle undeflected when vx = Ey / Bz', () => {
  const balanced = simulateLorentzTrajectory({
    chargeRatioQOverM: 1,
    initialVx: 2.0,
    fieldEy: 4.0,
    fieldBz: 2.0,
    totalTime: 3.0,
    steps: 60,
  });
  const end = balanced.samples[balanced.samples.length - 1];
  assert.equal(balanced.velocitySelectorSpeed, 2.0);
  assert.ok(Math.abs(balanced.netForceInitialY) < 1e-12);
  assert.ok(Math.abs(end.y) < 1e-9, 'Balanced velocity selector moves straight along y=0');
  assert.ok(Math.abs(end.x - 6.0) < 1e-9);

  const deflected = simulateLorentzTrajectory({
    chargeRatioQOverM: 1,
    initialVx: 2.0,
    fieldEy: 0,
    fieldBz: 1.5,
    totalTime: 1.0,
    steps: 100,
  });
  const speedEnd = Math.hypot(deflected.samples[100].vx, deflected.samples[100].vy);
  assert.ok(Math.abs(speedEnd - 2.0) < 1e-6, 'Pure magnetic force does zero work and preserves speed');
});

test('SI base dimensions and vacuum constants satisfy c = 1/sqrt(eps0 * mu0) and Z0 = sqrt(mu0/eps0)', () => {
  const cCheck = verifyElectromagneticConstants();
  assert.ok(cCheck.relativeSpeedError < 1e-8);
  assert.ok(Math.abs(cCheck.cFromConstants - SPEED_OF_LIGHT) < 1);
  assert.ok(Math.abs(cCheck.impedanceZ0 - 376.73) < 0.05);
  assert.deepEqual(cCheck.cSquaredDimensions, { kg: 0, m: 2, s: -2, A: 0 });
  assert.deepEqual(cCheck.z0Dimensions, EM_SI_DIMENSIONS.resistance.exponents);
});

test('microscopic-macroscopic volume averaging suppresses lattice noise smoothly', () => {
  const small = evaluateMicroMacroAveraging({ freeChargeDensity: 2.0, boundChargeDensity: -0.5, averagingRadiusNm: 0.5 });
  const large = evaluateMicroMacroAveraging({ freeChargeDensity: 2.0, boundChargeDensity: -0.5, averagingRadiusNm: 10 });
  assert.equal(small.totalChargeDensity, 1.5);
  assert.ok(large.microscopicFluctuationAmplitude < small.microscopicFluctuationAmplitude);
});

test('relativistic Lorentz boost mixes E and B while preserving E^2 - c^2 B^2 and charge invariance', () => {
  const boosted = transformRelativisticFields({
    eX: 1.5,
    eY: 5.0,
    cBz: 3.0,
    beta: 0.6,
  });

  assert.equal(boosted.gamma, 1.25);
  assert.equal(boosted.ePrimeX, 1.5);
  assert.ok(Math.abs(boosted.ePrimeY - 1.25 * (5.0 - 0.6 * 3.0)) < 1e-12);
  assert.ok(Math.abs(boosted.bPrimeZ - 1.25 * (3.0 - 0.6 * 5.0)) < 1e-12, 'Magnetic field vanishes in moving frame here');
  assert.ok(Math.abs(boosted.invariantOneBefore - boosted.invariantOneAfter) < 1e-9);
  assert.equal(boosted.chargeInvariant, true);

  const perpBoost = pointChargeBoostedField(Math.PI / 2, 0.8);
  const paraBoost = pointChargeBoostedField(0, 0.8);
  assert.ok(perpBoost.eMagnitudeNorm > paraBoost.eMagnitudeNorm, 'Relativistic transverse E field compresses and strengthens');
});
