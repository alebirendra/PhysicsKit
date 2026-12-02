import test from 'node:test';
import assert from 'node:assert/strict';
import {
  solveBinetOrbit,
  solveCentralConservation,
  solveCentralScattering,
  solveCircularOrbitAndStability,
  solveEffectivePotentialCurve,
} from './centralForceMath';

test('solveCentralConservation computes angular momentum L and areal velocity dA/dt = L/(2m)', () => {
  const res = solveCentralConservation(2.0, 4.0, 5.0, 90);
  assert.ok(Math.abs(res.angularMomentumL - 40) < 1e-6);
  assert.ok(Math.abs(res.arealVelocityM2S - 10) < 1e-6);
  assert.ok(Math.abs(res.radialSpeedMS) < 1e-6);
  assert.ok(Math.abs(res.transverseSpeedMS - 5.0) < 1e-6);
});

test('solveCircularOrbitAndStability enforces n > -3 stability criterion and Bertrand closed orbits', () => {
  // Inverse-square n = -2: stable, apsidal angle = 180 deg (360 deg period)
  const invSq = solveCircularOrbitAndStability(1.0, 2.0, 4.0, -2);
  assert.equal(invSq.isStable, true);
  assert.ok(Math.abs(invSq.circularRadiusM - 1.0) < 1e-6); // L^2/(mk) = 4/4 = 1
  assert.ok(Math.abs(invSq.apsidalAngleDeg - 180) < 1e-4);
  assert.equal(invSq.classification, 'Stable Closed Orbit');

  // Harmonic n = 1: stable, radial/orbital freq ratio = sqrt(4) = 2 => apsidal angle = 90 deg
  const harm = solveCircularOrbitAndStability(1.0, 2.0, 1.0, 1);
  assert.equal(harm.isStable, true);
  assert.ok(Math.abs(harm.radialToOrbitalFreqRatio - 2) < 1e-6);
  assert.ok(Math.abs(harm.apsidalAngleDeg - 90) < 1e-4);
  assert.equal(harm.classification, 'Stable Closed Orbit');

  // Non-Bertrand n = -1.5: stable precessing rosette
  const rosette = solveCircularOrbitAndStability(1.0, 2.0, 4.0, -1.5);
  assert.equal(rosette.isStable, true);
  assert.equal(rosette.classification, 'Stable Precessing Rosette');

  // Inverse-fourth n = -4 < -3: unstable collapse
  const unstable = solveCircularOrbitAndStability(1.0, 2.0, 4.0, -4);
  assert.equal(unstable.isStable, false);
  assert.equal(unstable.classification, 'Unstable Collapse (n < -3)');
});

test('solveEffectivePotentialCurve sums potential and centrifugal barrier accurately', () => {
  const curve = solveEffectivePotentialCurve(2.0, 4.0, 'inverse-square', 8.0, -2, 1.0, 3.0, 12);
  assert.equal(curve.length, 13);
  // At r = 1.0: U = -8, U_cent = 16/(2*2*1) = 4 => U_eff = -4
  assert.ok(Math.abs(curve[0].uPotential - -8) < 1e-6);
  assert.ok(Math.abs(curve[0].uCentrifugal - 4) < 1e-6);
  assert.ok(Math.abs(curve[0].uEff - -4) < 1e-6);
});

test('solveBinetOrbit matches inverse-square ellipse, centered harmonic ellipse, and inverse-cube collapse threshold', () => {
  const ell = solveBinetOrbit('inverse-square', 1.0, 2.0, 4.0, -1.5);
  // e = sqrt(1 + 2*(-1.5)*4 / 16) = sqrt(1 - 0.75) = 0.5
  assert.ok(Math.abs(ell.eccentricity - 0.5) < 1e-6);
  assert.ok(Math.abs(ell.periapsisM - 2 / 3) < 1e-6);
  assert.ok(Math.abs((ell.apoapsisM ?? 0) - 2.0) < 1e-6);

  const harm = solveBinetOrbit('harmonic', 1.0, 2.0, 1.0, 2.5);
  assert.ok(harm.points.length > 100);
  assert.ok(harm.apoapsisM !== null && harm.apoapsisM > harm.periapsisM);

  // Inverse-cube: when L^2 < m k => beta^2 < 0 (plunge)
  const plunge = solveBinetOrbit('inverse-cube', 1.0, 1.5, 4.0, 0);
  assert.ok(plunge.betaSquared < 0);
  assert.ok(plunge.classification.includes('Plunge'));
});

test('solveCentralScattering computes Rutherford deflection angle, closest approach, and 1/sin^4 cross section', () => {
  // Choose E = 2, b = 1, k = 4 => tan(theta/2) = 4 / (2*2*1) = 1 => theta = 90 deg
  const rep = solveCentralScattering(2.0, 1.0, 4.0, true);
  assert.ok(Math.abs(rep.deflectionAngleDeg - 90) < 1e-4);
  assert.ok(Math.abs(rep.eccentricity - Math.SQRT2) < 1e-6);
  // r_min = (k/2E)(1 + e) = 1 * (1 + sqrt(2))
  assert.ok(Math.abs(rep.closestApproachM - (1 + Math.SQRT2)) < 1e-5);
  // dsigma/dOmega = (4/8)^2 / (sin(45))^4 = 0.25 / 0.25 = 1
  assert.ok(Math.abs(rep.differentialCrossSectionM2Sr - 1.0) < 1e-5);

  const attr = solveCentralScattering(2.0, 1.0, 4.0, false);
  assert.ok(Math.abs(attr.closestApproachM - (Math.SQRT2 - 1)) < 1e-5);
});
