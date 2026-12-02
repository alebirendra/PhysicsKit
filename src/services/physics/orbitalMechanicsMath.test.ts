import test from 'node:test';
import assert from 'node:assert/strict';
import {
  solveGeostationarySatellite,
  solveHohmannTransfer,
  solveKeplerOrbit,
  solveRestricted3BodyAndLagrange,
  solveTidalAndPrecession,
  solveTwoBodyReduction,
} from './orbitalMechanicsMath';

test('solveTwoBodyReduction computes reduced mass and barycentric radii properly', () => {
  const res = solveTwoBodyReduction(3.0, 6.0, 9.0);
  assert.ok(Math.abs(res.totalMassKg - 9.0) < 1e-9);
  assert.ok(Math.abs(res.reducedMassKg - 2.0) < 1e-9);
  assert.ok(Math.abs(res.r1AU - 6.0) < 1e-9);
  assert.ok(Math.abs(res.r2AU - 3.0) < 1e-9);
  assert.ok(Math.abs(res.speedRatioV1ToV2 - 2.0) < 1e-9);
});

test('solveKeplerOrbit reproduces circular, elliptical, parabolic, and hyperbolic states', () => {
  const circ = solveKeplerOrbit(10, 4, 0, 0);
  assert.equal(circ.classification, 'Circle');
  assert.ok(Math.abs(circ.currentRadius - 4) < 1e-6);
  assert.ok(Math.abs(circ.currentSpeed - circ.circularSpeedAtR) < 1e-6);
  assert.ok(Math.abs(circ.escapeSpeedAtR - Math.SQRT2 * circ.circularSpeedAtR) < 1e-6);

  const ell = solveKeplerOrbit(16, 3, 0.5, 180);
  assert.equal(ell.classification, 'Ellipse');
  assert.ok(Math.abs(ell.periapsis - 2) < 1e-6);
  assert.ok(Math.abs((ell.apoapsis ?? 0) - 6) < 1e-6);
  assert.ok(Math.abs((ell.semiMajorAxis ?? 0) - 4) < 1e-6);
  assert.ok(ell.specificEnergy < 0);

  const para = solveKeplerOrbit(8, 2, 1.0, 0);
  assert.equal(para.classification, 'Parabola');
  assert.ok(Math.abs(para.specificEnergy) < 1e-6);
  assert.ok(Math.abs(para.currentSpeed - para.escapeSpeedAtR) < 1e-5);

  const hyp = solveKeplerOrbit(8, 3, 1.5, 0);
  assert.equal(hyp.classification, 'Hyperbola');
  assert.ok(hyp.specificEnergy > 0);
  assert.ok((hyp.hyperbolicExcessSpeed ?? 0) > 0);
});

test('solveGeostationarySatellite recovers Earth ~35,786 km GEO altitude', () => {
  const geo = solveGeostationarySatellite(5.9722, 6371, 23.9345, 35786);
  assert.ok(Math.abs(geo.geostationaryAltitudeKm - 35786) < 60, `Got ${geo.geostationaryAltitudeKm}`);
  assert.ok(Math.abs(geo.orbitalPeriodHours - 23.9345) < 0.05);
  assert.ok(Math.abs(geo.revolutionsPerDay - 1.0) < 0.01);
});

test('solveHohmannTransfer computes LEO-to-GEO delta-v budget accurately', () => {
  // Earth mu = 398600.44 km^3/s^2, r1 = 6678 km (300 km LEO), r2 = 42164 km (GEO)
  const hoh = solveHohmannTransfer(398600.44, 6678, 42164);
  assert.ok(Math.abs(hoh.deltaV1KmS - 2.426) < 0.05, `dv1=${hoh.deltaV1KmS}`);
  assert.ok(Math.abs(hoh.deltaV2KmS - 1.469) < 0.05, `dv2=${hoh.deltaV2KmS}`);
  assert.ok(Math.abs(hoh.totalDeltaVKmS - 3.895) < 0.08);
  assert.ok(Math.abs(hoh.transferTimeHours - 5.26) < 0.15);
});

test('solveRestricted3BodyAndLagrange locates collinear L1-L3 and triangular L4-L5 equilibrium points', () => {
  const res = solveRestricted3BodyAndLagrange(0.01);
  assert.equal(res.lagrangePoints.length, 5);
  assert.equal(res.l4Stable, true);
  const [l1, l2, l3, l4, l5] = res.lagrangePoints;
  assert.ok(l1.x > res.xPrimary && l1.x < res.xSecondary);
  assert.ok(l2.x > res.xSecondary);
  assert.ok(l3.x < res.xPrimary);
  assert.ok(Math.abs(l4.x - (0.5 - 0.01)) < 1e-9);
  assert.ok(Math.abs(l4.y - Math.sqrt(3) / 2) < 1e-9);
  assert.ok(Math.abs(l5.y + Math.sqrt(3) / 2) < 1e-9);

  const unstable = solveRestricted3BodyAndLagrange(0.1);
  assert.equal(unstable.l4Stable, false);
});

test('solveTidalAndPrecession scales tidal force as r^-3 and yields Mercury GR precession (~0.103"/orbit)', () => {
  const near = solveTidalAndPrecession(1.98847e30, 696340, 2439.7, 57909050, 1.0, 0.387098, 0.20563);
  const far = solveTidalAndPrecession(1.98847e30, 696340, 2439.7, 2 * 57909050, 1.0, 0.387098, 0.20563);
  assert.ok(Math.abs(near.differentialTidalAccelMS2 / far.differentialTidalAccelMS2 - 8.0) < 1e-6);
  // Mercury undergoes ~415 orbits/century => ~42.98" per century => ~0.1035" per orbit
  assert.ok(Math.abs(near.relPrecessionArcsecPerOrbit - 0.1035) < 0.005, `Got ${near.relPrecessionArcsecPerOrbit}`);
});
