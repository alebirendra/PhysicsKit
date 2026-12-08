import test from 'node:test';
import assert from 'node:assert/strict';
import {
  COULOMB_K,
  ELEMENTARY_CHARGE_C,
  computeChargeQuantization,
  computeChargedDiskRingForce,
  computeCoulombPairVector,
  computeFiniteRodForce,
  computeMultiChargeSuperposition,
  computeSphereShellForce,
  simulateChargingMechanism,
  solveCollinearThreeChargeEquilibrium,
  solveElectrostaticDeflection,
  solveHangingSpheresEquilibrium,
} from './emCoulombMath';

test('charge quantization computes exact integer multiple of e and mass shift', () => {
  const q10 = computeChargeQuantization(10);
  assert.equal(q10.exactInteger, true);
  assert.ok(Math.abs(q10.chargeC - 10 * ELEMENTARY_CHARGE_C) < 1e-32);
  assert.ok(q10.massShiftKg < 0, 'removing 10 electrons reduces mass slightly');

  const frac = computeChargeQuantization(3.5);
  assert.equal(frac.exactInteger, false);
});

test('charging by friction, conduction, and induction obey strict charge conservation', () => {
  const fric = simulateChargingMechanism('friction', 0, 0, 2.5);
  assert.equal(fric.finalQA_uC, 2.5);
  assert.equal(fric.finalQB_uC, -2.5);
  assert.equal(fric.finalClosedTotal_uC, fric.initialSystemTotal_uC);

  const cond = simulateChargingMechanism('conduction', 8, -2, 0, 2);
  assert.ok(Math.abs(cond.finalQA_uC - 2) < 1e-9);
  assert.ok(Math.abs(cond.finalQB_uC - 4) < 1e-9);
  assert.ok(Math.abs(cond.finalClosedTotal_uC - 6) < 1e-9);

  const ind = simulateChargingMechanism('induction', 10, 0, 0, 1, 0.75);
  assert.equal(ind.finalQA_uC, 10);
  assert.equal(ind.finalQB_uC, -7.5);
  assert.equal(ind.groundFlow_uC, 7.5);
  assert.ok(Math.abs(ind.finalClosedTotal_uC - ind.initialSystemTotal_uC) < 1e-9);
});

test('Coulomb vector force satisfies Newton third law and 2D superposition adds vectorially', () => {
  const pair = computeCoulombPairVector(2, { x: 0, y: 0 }, -3, { x: 3, y: 4 });
  assert.ok(Math.abs(pair.distanceM - 5) < 1e-12);
  assert.equal(pair.isRepulsive, false);
  assert.ok(Math.abs(pair.forceOn2From1.x + pair.forceOn1From2.x) < 1e-12);
  assert.ok(Math.abs(pair.forceOn2From1.y + pair.forceOn1From2.y) < 1e-12);

  // Symmetric y-sources cancel y-component at target on x-axis
  const sup = computeMultiChargeSuperposition(
    { x: 3, y: 0, q_uC: 2 },
    [
      { x: 0, y: 4, q_uC: 5 },
      { x: 0, y: -4, q_uC: 5 },
    ],
  );
  assert.ok(Math.abs(sup.netForce.y) < 1e-12);
  assert.ok(sup.netForce.x > 0);
  const singleExpectedFx =
    2 * ((COULOMB_K * 5e-6 * 2e-6) / 25) * (3 / 5);
  assert.ok(Math.abs(sup.netForce.x - singleExpectedFx) < 1e-9);
});

test('continuous rod, ring, disk, and spherical shell solvers match exact analytical formulas', () => {
  const rod = computeFiniteRodForce(2, 6, 4, 0, 3);
  assert.ok(rod.analyticalForce !== null);
  assert.ok(rod.relativeError < 5e-4);
  assert.ok(Math.abs(rod.numericalForce.x) < 1e-12);

  const ring = computeChargedDiskRingForce('ring', 1, 5, 1.5, 2.0);
  assert.ok(ring.relativeError < 1e-10);

  const disk = computeChargedDiskRingForce('disk', 2, 8, 2.0, 1.5);
  assert.ok(disk.relativeError < 5e-4);

  const insideShell = computeSphereShellForce('spherical-shell', 1, 10, 2.0, 1.0);
  assert.equal(insideShell.analyticalForce?.x, 0);

  const outsideShell = computeSphereShellForce('spherical-shell', 1, 10, 2.0, 4.0);
  assert.ok(outsideShell.relativeError < 1e-4);

  const insideSolid = computeSphereShellForce('solid-sphere', 1, 8, 2.0, 1.0);
  const surfaceSolid = computeSphereShellForce('solid-sphere', 1, 8, 2.0, 2.0);
  assert.ok(Math.abs(insideSolid.analyticalForce!.x / surfaceSolid.analyticalForce!.x - 0.5) < 1e-12);
});

test('collinear 3-charge equilibrium, hanging spheres, and inkjet deflection converge accurately', () => {
  const eq = solveCollinearThreeChargeEquilibrium(1, 4, 3, -1);
  assert.equal(eq.hasFiniteEquilibrium, true);
  assert.equal(eq.betweenCharges, true);
  // x_eq = 3 / (1 + sqrt(4/1)) = 1.0 m
  assert.ok(Math.abs((eq.equilibriumXM ?? 0) - 1.0) < 1e-9);
  assert.ok(eq.residualForceAtEqN < 1e-10);

  const hang = solveHangingSpheresEquilibrium(0.01, 1.0, 3.0, 3.0);
  const lhs = Math.tan(hang.thetaRad) * Math.sin(hang.thetaRad) ** 2;
  const rhs = (COULOMB_K * 9e-12) / (4 * 0.01 * 9.81 * 1.0);
  assert.ok(Math.abs(lhs - rhs) < 1e-9);
  assert.ok(Math.abs(hang.coulombForceN - hang.weightN * Math.tan(hang.thetaRad)) < 1e-12);

  const defl = solveElectrostaticDeflection(1e-10, 1e-10, 20, 4000, 0.02, 0.04);
  // a_y = 4000 m/s^2, t = 0.001 s -> y_exit = 0.002 m, vy = 4 m/s -> slope = 0.2 -> screen = 0.002 + 0.008 = 0.010 m
  assert.ok(Math.abs(defl.plateExitYM - 0.002) < 1e-12);
  assert.ok(Math.abs(defl.screenTotalYM - 0.01) < 1e-12);
});
