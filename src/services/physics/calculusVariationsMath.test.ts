import test from 'node:test';
import assert from 'node:assert/strict';
import {
  solveActionPerturbation,
  solveBrachistochrone,
  solveCatenaryChain,
  solveDidoIsoperimetric,
  solveFunctionalVariation,
  solveRotatingHoopLagrangian,
  solveTransversalityLine,
} from './calculusVariationsMath';

test('solveFunctionalVariation attains stationary minimum at epsilon = 0 for Euclidean arc length', () => {
  const zero = solveFunctionalVariation({
    functionalKind: 'arc-length',
    spanX: 4,
    yStart: 0,
    yEnd: 3,
    epsilon: 0,
    harmonicMode: 1,
  });
  assert.ok(Math.abs(zero.jExtremal - 5) < 1e-6);
  assert.ok(Math.abs(zero.firstVariationSlope) < 1e-6);
  assert.ok(zero.secondVariationCurvature > 0);

  const perturbed = solveFunctionalVariation({
    functionalKind: 'arc-length',
    spanX: 4,
    yStart: 0,
    yEnd: 3,
    epsilon: 0.6,
    harmonicMode: 2,
  });
  assert.ok(perturbed.jTrial > perturbed.jExtremal);
});

test('solveBrachistochrone proves cycloid achieves faster descent than straight incline', () => {
  const res = solveBrachistochrone({
    xEndM: 4,
    yDropM: 2,
    trialExponentP: 2,
  });
  assert.ok(res.cycloidTimeS < res.straightTimeS);
  assert.ok(res.cycloidTimeS < res.trialTimeS);
  assert.ok(res.timeSavedVsStraightPct > 10);
});

test('solveActionPerturbation confirms Hamilton action is stationary and minimal on true trajectory', () => {
  const grav = solveActionPerturbation({
    systemKind: 'gravity',
    massKg: 2,
    durationS: 2,
    xEndM: 4,
    epsilonM: 0.5,
  });
  assert.ok(grav.sTrialJS > grav.sExtremalJS);

  const shm = solveActionPerturbation({
    systemKind: 'harmonic',
    massKg: 1.5,
    durationS: 1.5,
    xEndM: 2,
    epsilonM: -0.4,
    omegaRadS: 1.2,
  });
  assert.ok(shm.sTrialJS > shm.sExtremalJS);
});

test('solveDidoIsoperimetric beats matching parabola in enclosed area and solves catenary sag', () => {
  const dido = solveDidoIsoperimetric({ spanB: 4, arcLengthL: 5.5 });
  assert.ok(dido.optimalAreaM2 > dido.parabolaAreaM2);
  assert.ok(dido.optimalRadiusM > 2);

  const cat = solveCatenaryChain({ spanB: 6, cableLengthL: 7.5 });
  // Check exact catenary arc length 2 a sinh(b / (2a)) == L
  const checkL = 2 * cat.catenaryParamA * Math.sinh(6 / (2 * cat.catenaryParamA));
  assert.ok(Math.abs(checkL - 7.5) < 1e-6);
  assert.ok(cat.sagDepthM > 1);
});

test('solveTransversalityLine and solveRotatingHoopLagrangian verify boundary orthogonality and bifurcation', () => {
  const trans = solveTransversalityLine({
    yStartM: 0,
    wallSlope: 1,
    wallInterceptM: -4,
    trialEndXM: 3.5,
  });
  // Orthogonal distance from (0,0) to y = x - 4 is 4 / sqrt(2) = 2*sqrt(2) ≈ 2.8284
  assert.ok(Math.abs(trans.optimalLengthM - 2 * Math.SQRT2) < 1e-6);
  assert.ok(trans.trialLengthM > trans.optimalLengthM);

  const below = solveRotatingHoopLagrangian({ massKg: 1, radiusM: 0.5, omegaRadS: 3.0 });
  assert.equal(below.isBifurcated, false);
  assert.equal(below.eqAngleDeg, 0);

  const above = solveRotatingHoopLagrangian({ massKg: 1, radiusM: 0.5, omegaRadS: 7.0 });
  assert.equal(above.isBifurcated, true);
  const expectedDeg = (Math.acos(9.81 / (49 * 0.5)) * 180) / Math.PI;
  assert.ok(Math.abs(above.eqAngleDeg - expectedDeg) < 1e-6);
});
