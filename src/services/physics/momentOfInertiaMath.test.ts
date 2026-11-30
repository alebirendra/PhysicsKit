import test from 'node:test';
import assert from 'node:assert/strict';
import {
  compositeBodyInertia,
  discreteInertiaAndGyration,
  diskIntegralApproximation,
  inertiaTensorAndPrincipal,
  parallelAxisInertia,
  perpendicularAxisInertia,
  rodIntegralApproximation,
  standardShapeInertia,
} from './momentOfInertiaMath';

test('discreteInertiaAndGyration computes sum(m r^2) and k = sqrt(I/M)', () => {
  const res = discreteInertiaAndGyration([
    { m: 2, x: 1, y: 0 },
    { m: 2, x: -1, y: 0 },
    { m: 4, x: 0, y: 2 },
  ]);
  assert.equal(res.totalMass, 8);
  assert.equal(res.inertia, 2 * 1 + 2 * 1 + 4 * 4); // 20 kg*m^2
  assert.ok(Math.abs(res.radiusOfGyration - Math.sqrt(20 / 8)) < 1e-9);
});

test('parallelAxisInertia and perpendicularAxisInertia obey I = Icm + Md^2 and Iz = Ix + Iy', () => {
  const rodShift = parallelAxisInertia((1 / 12) * 3 * 4, 3, 1); // M=3, L=2 -> Icm=1, d=1 -> Iend=4
  assert.ok(Math.abs(rodShift.iParallel - 4) < 1e-9);
  assert.ok(Math.abs(rodShift.ratioToCm - 4) < 1e-9);

  // Thin disk: Iz = (1/2)MR^2, by symmetry Ix = Iy = (1/4)MR^2
  const perp = perpendicularAxisInertia(2.5, 2.5);
  assert.equal(perp.iz, 5.0);
});

test('standardShapeInertia reproduces classic formulas and rolling incline rankings', () => {
  const ring = standardShapeInertia('ring-axis', 2, 1);
  const disk = standardShapeInertia('disk-axis', 2, 1);
  const sphere = standardShapeInertia('solid-sphere', 2, 1);
  const shell = standardShapeInertia('spherical-shell', 2, 1);
  const annular = standardShapeInertia('annular-cylinder', 2, 1, 0.5);

  assert.equal(ring.iCm, 2);
  assert.equal(disk.iCm, 1);
  assert.ok(Math.abs(sphere.iCm - 0.8) < 1e-9);
  assert.ok(Math.abs(shell.iCm - 4 / 3) < 1e-9);
  assert.ok(Math.abs(annular.iCm - 1.25) < 1e-9);
  assert.ok(sphere.inclineAccelFactor > disk.inclineAccelFactor);
  assert.ok(disk.inclineAccelFactor > shell.inclineAccelFactor);
  assert.ok(shell.inclineAccelFactor > ring.inclineAccelFactor);
});

test('rodIntegralApproximation and diskIntegralApproximation converge to exact integrals', () => {
  const rodFine = rodIntegralApproximation(3, 2, 0, 200); // left end -> ML^2/3 = 4
  assert.ok(Math.abs(rodFine.exactI - 4) < 1e-9);
  assert.ok(rodFine.relErrorPct < 0.01);

  const diskFine = diskIntegralApproximation(4, 2, 200); // MR^2/2 = 8
  assert.ok(Math.abs(diskFine.exactI - 8) < 1e-9);
  assert.ok(diskFine.relErrorPct < 0.01);
});

test('compositeBodyInertia handles subtracted cutouts via negative mass + parallel axis', () => {
  // Large disk M=8, R=2 (Icm=16) minus off-center circular hole m=-2, r=1 (Icm=-1) at x=1
  const comp = compositeBodyInertia([
    { label: 'Full Disk', mass: 8, xCm: 0, yCm: 0, iCm: 16 },
    { label: 'Hole Cutout', mass: -2, xCm: 1, yCm: 0, iCm: -1 },
  ]);
  assert.equal(comp.totalMass, 6);
  // I_origin = 16 - (1 + 2*1^2) = 13
  assert.ok(Math.abs(comp.iOrigin - 13) < 1e-9);
  assert.ok(Math.abs(comp.xCmSys - (-2 / 6)) < 1e-9);
  // I_origin = I_cm_sys + M_sys * x_cm_sys^2 => I_cm_sys = 13 - 6 * (1/9) = 12.3333...
  assert.ok(Math.abs(comp.iCmSys - (13 - 6 / 9)) < 1e-9);
});

test('inertiaTensorAndPrincipal detects nonzero product of inertia, misalignment, and principal axes', () => {
  // Asymmetric weights off-axis producing nonzero Pxy and Pxz
  const res = inertiaTensorAndPrincipal(
    [
      { m: 2, x: 1, y: 1, z: 1 },
      { m: 2, x: -1, y: -1, z: -1 },
    ],
    { x: 0, y: 0, z: 5 },
  );
  assert.equal(res.pxy, 4);
  assert.equal(res.ixy, -4);
  assert.equal(res.ixz, -4);
  assert.equal(res.iyz, -4);
  assert.equal(res.izz, 8);
  assert.ok(res.misalignmentDeg > 5, 'Off-diagonal products must misalign L from omega');
  // Symmetry along x=y puts 2D principal axis at 45 degrees where off-diagonal XY vanishes
  assert.ok(Math.abs(Math.abs(res.principal2DAngleDeg) - 45) < 1e-6);
});
