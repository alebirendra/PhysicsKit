import test from 'node:test';
import assert from 'node:assert/strict';
import {
  analyzeStressStrainCurve,
  solveAxialAndPoisson,
  solveBeamBending,
  solveCylinderTorsion,
  solveElasticConstants,
  solveEulerBuckling,
  solveShearAndBulk,
} from './elasticityMath';

test('stress-strain curve separates elastic linearity from permanent plastic set', () => {
  const elasticPt = analyzeStressStrainCurve(0.08, 200, 250, 420);
  assert.equal(elasticPt.regime, 'Elastic');
  assert.ok(Math.abs(elasticPt.stressMPa - 160) < 1e-6);
  assert.equal(elasticPt.plasticStrainPct, 0);

  const plasticPt = analyzeStressStrainCurve(1.0, 200, 250, 420);
  assert.equal(plasticPt.regime, 'Strain Hardening (Plastic)');
  assert.ok(plasticPt.stressMPa >= 250 && plasticPt.stressMPa <= 420);
  assert.ok(plasticPt.plasticStrainPct > 0.7);
});

test('axial loading and Poisson ratio compute stress, longitudinal/lateral strains, and strain energy', () => {
  // Steel bar: F = 40 kN, L = 2 m, 20 mm x 20 mm = 400 mm^2, E = 200 GPa, nu = 0.30
  const res = solveAxialAndPoisson(40, 2, 20, 20, 200, 0.3);
  assert.ok(Math.abs(res.normalStressMPa - 100) < 1e-6);
  assert.ok(Math.abs(res.longitudinalStrain - 5e-4) < 1e-9);
  assert.ok(Math.abs(res.lateralStrain - -1.5e-4) < 1e-9);
  assert.ok(Math.abs(res.deltaLMm - 1.0) < 1e-6);
  assert.ok(Math.abs(res.deltaWMm - -0.003) < 1e-6);
  assert.ok(Math.abs(res.volumetricStrain - 2e-4) < 1e-9);
  assert.ok(Math.abs(res.strainEnergyJ - 20) < 1e-6);
  assert.ok(Math.abs(res.energyDensityKJm3 - 25) < 1e-6);
});

test('elastic constants satisfy 9/E = 3/G + 1/K across Poisson range', () => {
  for (const nu of [0.0, 0.25, 0.3, 0.45, 0.49]) {
    const c = solveElasticConstants(210, nu);
    assert.ok(c.identityResidual < 1e-12, `identity residual failed at nu=${nu}`);
  }
  const sb = solveShearAndBulk(20, 10, 5, 130, 0.3, 100);
  assert.ok(Math.abs(sb.constants.shearGPa - 50) < 1e-6);
  assert.ok(Math.abs(sb.shearStressMPa - 20) < 1e-6);
  assert.ok(Math.abs(sb.shearStrainRad - 0.0004) < 1e-8);
  assert.ok(Math.abs(sb.lateralShiftMm - 0.02) < 1e-6);
  assert.ok(sb.volumetricStrain < 0);
});

test('beam bending matches textbook simply-supported and cantilever deflections', () => {
  // Simply supported: L = 4 m, P = 1200 N, b = 10 cm, h = 10 cm -> I = 0.1^4 / 12 = 8.3333e-6 m^4, E = 12 GPa
  const ss = solveBeamBending(4, 1200, 10, 10, 12, 'simply-supported');
  assert.ok(Math.abs(ss.maxMomentNm - 1200) < 1e-6);
  // sigma_max = M c / I = 1200 * 0.05 / (0.1^4 / 12) = 7.2 MPa
  assert.ok(Math.abs(ss.maxBendingStressMPa - 7.2) < 1e-6);
  // delta_max = P L^3 / (48 E I) = 1200 * 64 / (48 * 1.2e10 * 8.333333e-6) = 0.016 m = 16 mm
  assert.ok(Math.abs(ss.maxDeflectionMm - 16) < 1e-5);

  const cant = solveBeamBending(2, 600, 10, 10, 12, 'cantilever');
  assert.ok(Math.abs(cant.maxMomentNm - 1200) < 1e-6);
  // cantilever tip deflection = P L^3 / (3 E I) = 600 * 8 / (3 * 1e5) = 0.016 m = 16 mm
  assert.ok(Math.abs(cant.maxDeflectionMm - 16) < 1e-5);
});

test('cylinder torsion reduces twist stiffness cleanly with radius^4 and hollow core', () => {
  const solid = solveCylinderTorsion(500, 20, 1.5, 80, 0);
  const hollow = solveCylinderTorsion(500, 20, 1.5, 80, 0.5);
  assert.ok(hollow.polarMomentJ < solid.polarMomentJ);
  assert.ok(Math.abs(hollow.polarMomentJ / solid.polarMomentJ - (1 - Math.pow(0.5, 4))) < 1e-9);
  assert.ok(hollow.twistRad > solid.twistRad);
  assert.ok(Math.abs(solid.torsionalEnergyJ - 0.5 * 500 * solid.twistRad) < 1e-9);
});

test('Euler buckling respects effective length factors K = 2, 1, 0.7, 0.5', () => {
  const pinned = solveEulerBuckling(200, 20, 20, 2, 50, 'pinned-pinned');
  const fixedFree = solveEulerBuckling(200, 20, 20, 2, 50, 'fixed-free');
  const fixedFixed = solveEulerBuckling(200, 20, 20, 2, 50, 'fixed-fixed');

  assert.ok(Math.abs(fixedFree.criticalLoadKN / pinned.criticalLoadKN - 0.25) < 1e-9);
  assert.ok(Math.abs(fixedFixed.criticalLoadKN / pinned.criticalLoadKN - 4.0) < 1e-9);
  assert.equal(pinned.isBuckled, 50 >= pinned.criticalLoadKN);
});
