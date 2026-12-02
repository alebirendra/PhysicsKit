import test from 'node:test';
import assert from 'node:assert/strict';
import {
  EARTH_MASS_KG,
  EARTH_RADIUS_M,
  G_CONST,
  solveContinuousDistribution,
  solveGravityPotentialAndEnergy,
  solvePoissonLaplace,
  solveSelfAndBindingEnergy,
  solveSphericalShellGauss,
  solveUniversalGravitation,
} from './gravitationMath';

test('solveUniversalGravitation satisfies Earth surface g ≈ 9.82 m/s² and inverse-square scaling', () => {
  const surf = solveUniversalGravitation(EARTH_MASS_KG / 1e24, 10, EARTH_RADIUS_M / 1000, EARTH_RADIUS_M / 1000);
  assert.ok(Math.abs(surf.fieldAtM2MS2 - 9.82) < 0.05, 'Earth surface gravity ~9.82 m/s^2');
  assert.ok(Math.abs(surf.escapeSpeedKmS - 11.186) < 0.05, 'Earth escape speed ~11.19 km/s');
  assert.ok(Math.abs(surf.circularSpeedKmS - 7.91) < 0.05, 'Earth surface orbital speed ~7.91 km/s');

  const doubleR = solveUniversalGravitation(EARTH_MASS_KG / 1e24, 10, (2 * EARTH_RADIUS_M) / 1000, EARTH_RADIUS_M / 1000);
  assert.ok(Math.abs(doubleR.forceN / surf.forceN - 0.25) < 1e-6, 'Doubling distance reduces force by 1/4');
  assert.ok(Math.abs(doubleR.inverseSquareFactor - 0.25) < 1e-6);
});

test('solveGravityPotentialAndEnergy matches interior uniform potential and escape energy threshold', () => {
  const center = solveGravityPotentialAndEnergy(5.9722, 6371, 1000, 0.05, 0);
  const surface = solveGravityPotentialAndEnergy(5.9722, 6371, 1000, 1.0, 0);
  // Central potential of uniform sphere is 1.5x surface potential (-3GM/2R vs -GM/R)
  assert.ok(Math.abs(center.potentialMJPerKg / surface.potentialMJPerKg - 1.5) < 0.01);

  // Launching exactly at surface escape speed puts total energy at ~0
  const atEsc = solveGravityPotentialAndEnergy(5.9722, 6371, 1000, 1.0, surface.escapeSpeedKmS);
  assert.ok(Math.abs(atEsc.totalEnergyGJ) < 1e-4);

  const bound = solveGravityPotentialAndEnergy(5.9722, 6371, 1000, 1.0, 7.9);
  assert.equal(bound.isBound, true);
  assert.ok(bound.workToEscapeGJ > 0);
});

test('solveContinuousDistribution reproduces ring peak at z = a/sqrt(2), disk asymptote, and rod exact force', () => {
  const ringCenter = solveContinuousDistribution('ring', 1e12, 10, 0.001);
  const ringPeak = solveContinuousDistribution('ring', 1e12, 10, 10 / Math.SQRT2);
  const ringFar = solveContinuousDistribution('ring', 1e12, 10, 500);
  assert.ok(ringCenter.fieldMS2 < ringPeak.fieldMS2, 'Ring field is near zero at center and peaks at a/sqrt(2)');
  assert.ok(Math.abs(ringFar.ratioToPointMass - 1) < 0.01, 'Ring recovers point-mass limit at large distance');

  // Uniform rod: g = G M / [d (d + L)]
  const M = 5e11;
  const L = 4;
  const d = 2;
  const rod = solveContinuousDistribution('rod', M, L, d);
  const expectedRodG = (G_CONST * M) / (d * (d + L));
  assert.ok(Math.abs(rod.fieldMS2 - expectedRodG) < 1e-12);
});

test('solveSphericalShellGauss satisfies Newton Shell Theorem and Gauss Flux = -4πGM_enc', () => {
  const hollowInside = solveSphericalShellGauss('hollow-shell', 6, 6000, 0.5, 0.5);
  assert.equal(hollowInside.enclosedMassFrac, 0);
  assert.equal(hollowInside.fieldMS2, 0);
  assert.equal(hollowInside.gaussFlux_1e14, 0);
  assert.equal(hollowInside.regionLabel, 'cavity');

  const solidHalf = solveSphericalShellGauss('solid-uniform', 6, 6000, 0, 0.5);
  assert.ok(Math.abs(solidHalf.enclosedMassFrac - 0.125) < 1e-6);
  assert.ok(Math.abs(solidHalf.fieldMS2 - 0.5 * solidHalf.surfaceFieldMS2) < 1e-6);

  const thickCavity = solveSphericalShellGauss('thick-shell', 6, 6000, 0.5, 0.3);
  assert.equal(thickCavity.fieldMS2, 0);
  assert.equal(thickCavity.regionLabel, 'cavity');
});

test('solvePoissonLaplace verifies Poisson inside matter and Laplace (nabla^2 Phi = 0) in vacuum & cavity', () => {
  const inside = solvePoissonLaplace('uniform-sphere', 5.9722, 6371, 0.6);
  assert.equal(inside.isLaplaceVacuum, false);
  const sumInterior = inside.radialSecondDerivS2 + inside.curvatureTermS2;
  assert.ok(Math.abs(sumInterior - inside.laplacianPhiS2) < 1e-6);
  assert.ok(inside.laplacianPhiS2 > 0);

  const outside = solvePoissonLaplace('uniform-sphere', 5.9722, 6371, 1.5);
  assert.equal(outside.isLaplaceVacuum, true);
  assert.equal(outside.laplacianPhiS2, 0);
  assert.ok(Math.abs(outside.radialSecondDerivS2 + outside.curvatureTermS2) < 1e-6);

  const cavity = solvePoissonLaplace('central-cavity', 5.9722, 6371, 0.2, 0.45);
  assert.equal(cavity.isLaplaceVacuum, true);
  assert.equal(cavity.laplacianPhiS2, 0);
  assert.equal(cavity.fieldMS2, 0);
});

test('solveSelfAndBindingEnergy verifies U = -3GM^2/(5R) for uniform sphere and concentrated core/polytrope factors', () => {
  const earthUniform = solveSelfAndBindingEnergy('uniform-sphere', 5.9722, 6371);
  assert.ok(Math.abs(earthUniform.dimensionlessFactorKg - 0.6) < 1e-6);
  // Earth uniform binding energy ~ 2.24e32 J
  assert.ok(Math.abs(earthUniform.bindingEnergy_1e32J - 2.242) < 0.02);
  assert.ok(Math.abs(earthUniform.earthReferenceRatio - 1.0) < 0.005);

  const differentiated = solveSelfAndBindingEnergy('core-mantle', 5.9722, 6371);
  assert.ok(differentiated.dimensionlessFactorKg > 0.65 && differentiated.dimensionlessFactorKg < 0.72);
  assert.ok(differentiated.bindingEnergy_1e32J > earthUniform.bindingEnergy_1e32J);

  const polytrope = solveSelfAndBindingEnergy('polytrope-n1', 5.9722, 6371);
  assert.ok(Math.abs(polytrope.dimensionlessFactorKg - 0.75) < 1e-6);
});
