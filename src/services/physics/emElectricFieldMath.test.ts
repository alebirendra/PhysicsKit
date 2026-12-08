import test from 'node:test';
import assert from 'node:assert/strict';
import {
  COULOMB_K,
  EPSILON_0,
  computeElectricDipoleField,
  computeElectricFlux,
  computeFiniteRodElectricField,
  computeMultiChargeElectricField,
  computePointElectricField,
  computeRingDiskSheetElectricField,
  computeSphericalElectricField,
  computeDipoleInExternalField,
  traceFieldLine2D,
} from './emElectricFieldMath';

test('point charge electric field scales as 1/r^2 and yields F = q0 * E', () => {
  const res = computePointElectricField({ x: 0, y: 0, q_uC: 4.0 }, { x: 0.3, y: 0.4 }, -2.0);
  assert.ok(Math.abs(res.rM - 0.5) < 1e-12);
  const expectedMag = (COULOMB_K * 4e-6) / 0.25;
  assert.ok(Math.abs(res.magnitudeVm - expectedMag) < 1e-3);
  // q0 = -2 uC pulls force opposite to E
  assert.ok(Math.abs(res.forceOnTestN.x + 2e-6 * res.exVm) < 1e-12);
});

test('multi-charge superposition cancels transverse field on bisector of equal charges', () => {
  const res = computeMultiChargeElectricField(
    { x: 0.4, y: 0 },
    [
      { x: 0, y: 0.3, q_uC: 3.0 },
      { x: 0, y: -0.3, q_uC: 3.0 },
    ],
  );
  assert.ok(Math.abs(res.netE.y) < 1e-8);
  const singleE = (COULOMB_K * 3e-6) / 0.25;
  const expectedEx = 2 * singleE * (0.4 / 0.5);
  assert.ok(Math.abs(res.netE.x - expectedEx) < 1e-2);
});

test('finite rod, ring, disk, infinite sheet, and spheres match analytical E-field formulas', () => {
  const rodRes = computeFiniteRodElectricField(10, 2.0, 0, 1.5, 300);
  assert.ok(rodRes.analyticalE !== null);
  assert.ok(rodRes.relativeError < 1e-4);

  const ringPeakZ = 1.0 / Math.SQRT2;
  const ringAtPeak = computeRingDiskSheetElectricField('ring', 5.0, 1.0, ringPeakZ, 240);
  const ringAbove = computeRingDiskSheetElectricField('ring', 5.0, 1.0, ringPeakZ + 0.2, 240);
  assert.ok(ringAtPeak.numericalE.magnitudeVm > ringAbove.numericalE.magnitudeVm);
  assert.ok(ringAtPeak.relativeError < 1e-5);

  const diskRes = computeRingDiskSheetElectricField('disk', 8.0, 1.2, 0.5, 300);
  assert.ok(diskRes.relativeError < 1e-3);

  const sheetRes = computeRingDiskSheetElectricField('infinite-sheet', 8.0, 1.2, 0.5);
  const expectedSheet = ((8e-6 / (Math.PI * 1.44)) / (2 * EPSILON_0));
  assert.ok(Math.abs(sheetRes.numericalE.magnitudeVm - expectedSheet) < 1e-3);

  const shellInside = computeSphericalElectricField('spherical-shell', 6.0, 1.0, 0.4);
  assert.equal(shellInside.analyticalE?.magnitudeVm, 0);

  const solidHalf = computeSphericalElectricField('solid-sphere', 6.0, 1.0, 0.5);
  const solidSurface = computeSphericalElectricField('solid-sphere', 6.0, 1.0, 1.0);
  assert.ok(Math.abs(solidHalf.numericalE.magnitudeVm / solidSurface.numericalE.magnitudeVm - 0.5) < 1e-6);
});

test('electric dipole axial vs equatorial 2:1 ratio and external field torque/gradient force', () => {
  const axial = computeElectricDipoleField(2.0, 0.04, 2.0, 0);
  const equatorial = computeElectricDipoleField(2.0, 0.04, 0, 2.0);
  assert.ok(Math.abs(axial.axialApproxAtR / equatorial.equatorialApproxAtR - 2) < 1e-9);
  assert.ok(Math.abs(axial.farFieldRatio - 1) < 2e-3);
  // Equatorial E points opposite to dipole moment +x
  assert.ok(equatorial.exactE.x < 0);

  const ext = computeDipoleInExternalField(5.0, 1000, 30, 400);
  assert.ok(Math.abs(ext.torqueZNm + 5e-6 * 1000 * 0.5) < 1e-12);
  assert.ok(Math.abs(ext.potentialEnergyJ + 5e-6 * 1000 * Math.cos(Math.PI / 6)) < 1e-12);
  assert.ok(Math.abs(ext.netForceX_N - 5e-6 * Math.cos(Math.PI / 6) * 400) < 1e-12);
});

test('electric flux cosine scaling and dipole field line termination', () => {
  const perp = computeElectricFlux(500, 0.2, 0);
  const tilted = computeElectricFlux(500, 0.2, 60);
  const parallel = computeElectricFlux(500, 0.2, 90);
  assert.ok(Math.abs(perp.fluxNm2C - 100) < 1e-9);
  assert.ok(Math.abs(tilted.fluxNm2C - 50) < 1e-9);
  assert.ok(Math.abs(parallel.fluxNm2C) < 1e-9);

  const line = traceFieldLine2D(
    [
      { x: -1, y: 0, q_uC: 4 },
      { x: 1, y: 0, q_uC: -4 },
    ],
    -0.82,
    0.05,
    1,
    { minX: -3, maxX: 3, minY: -2, maxY: 2 },
  );
  assert.ok(line.length > 5);
  const last = line[line.length - 1];
  assert.ok(last.x > -0.82);
});
