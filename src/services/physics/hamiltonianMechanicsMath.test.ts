import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computePolygonArea,
  solveCanonicalActionAngle,
  solveHamiltonJacobiWave,
  solveLiouvilleSymplecticComparison,
  solvePhaseSpacePortrait,
  solvePoissonBracketsOrbit,
} from './hamiltonianMechanicsMath';

test('solvePhaseSpacePortrait conserves Hamiltonian via symplectic Verlet and satisfies Legendre identity', () => {
  const sho = solvePhaseSpacePortrait({
    system: 'harmonic',
    massKg: 1.5,
    stiffness: 6.0,
    q0: 1.2,
    p0: 1.8,
    tMaxS: 6.0,
    steps: 300,
  });
  assert.ok(sho.maxEnergyDrift < 1e-3, `SHO energy drift ${sho.maxEnergyDrift} should be < 1e-3`);
  assert.ok(
    Math.abs(sho.legendre.hamiltonianAtP + sho.legendre.lagrangianAtQDot - sho.legendre.legendreSum) < 1e-9,
    'Legendre transform identity H(p) + L(qdot) = p*qdot must hold identically',
  );

  const pend = solvePhaseSpacePortrait({
    system: 'pendulum',
    massKg: 1.0,
    stiffness: 4.0,
    q0: 0.4,
    p0: 3.5,
    tMaxS: 6.0,
    steps: 360,
  });
  assert.equal(pend.separatrixEnergyJ, 8.0);
  assert.ok(pend.maxEnergyDrift < 2e-3, 'Pendulum Verlet integration should conserve energy');

  const dbl = solvePhaseSpacePortrait({
    system: 'double-well',
    massKg: 1.2,
    stiffness: 4.0,
    q0: 0.9,
    p0: 1.4,
    tMaxS: 5.0,
    steps: 240,
  });
  for (const res of [sho, pend, dbl]) {
    for (const pt of res.points) {
      assert.ok(
        Math.abs(pt.hamiltonianJ + pt.lagrangianJ - pt.p * pt.qDot) < 1e-9,
        'Live Legendre identity H + L = p*qDot must hold at every trajectory sample',
      );
    }
  }
});

test('solveLiouvilleSymplecticComparison preserves phase-space area while Explicit Euler expands it', () => {
  const res = solveLiouvilleSymplecticComparison({
    system: 'pendulum',
    massKg: 1.0,
    stiffness: 4.0,
    centerQ: 0.6,
    centerP: 0.8,
    patchRadius: 0.3,
    dtS: 0.08,
    tMaxS: 4.0,
  });

  assert.ok(res.initialArea > 0.2);
  assert.ok(
    Math.abs(res.finalSymplecticAreaRatio - 1.0) < 0.02,
    `Symplectic area ratio ${res.finalSymplecticAreaRatio} should stay near 1.0 (Liouville theorem)`,
  );
  assert.ok(
    res.finalEulerAreaRatio > 1.25,
    `Explicit Euler area ratio ${res.finalEulerAreaRatio} should grow significantly above 1.0`,
  );
});

test('solveCanonicalActionAngle gives I = E/omega for SHO and preserves unit Jacobian for canonical shear', () => {
  const sho = solveCanonicalActionAngle({
    mode: 'harmonic-aa',
    massKg: 2.0,
    springK: 8.0,
    quarticBeta: 0,
    q0: 1.0,
    p0: 2.0,
    shearAlpha: 1.2,
    tMaxS: 5.0,
  });
  assert.equal(sho.jacobianDet, 1.0);
  assert.ok(Math.abs(sho.effectiveOmega - 2.0) < 1e-9);
  assert.ok(Math.abs(sho.actionIntegral - sho.energyJ / 2.0) < 1e-9);
  assert.ok(sho.maxActionDrift < 1e-3);

  const quartic = solveCanonicalActionAngle({
    mode: 'quartic-aa',
    massKg: 1.0,
    springK: 4.0,
    quarticBeta: 3.0,
    q0: 1.2,
    p0: 1.0,
    shearAlpha: 0.8,
    tMaxS: 5.0,
  });
  assert.ok(quartic.effectiveOmega > 2.0, 'Quartic hardening raises nonlinear frequency above omega0 = 2');
  assert.ok(quartic.actionIntegral > 0);
});

test('solveHamiltonJacobiWave verifies W = S + E*t relation identically', () => {
  const hj = solveHamiltonJacobiWave({
    massKg: 1.0,
    springK: 4.0,
    q0: 1.5,
    p0: 0.0,
    tMaxS: 4.0,
  });
  const maxErr = Math.max(...hj.points.map((pt) => pt.phaseGradCheck));
  assert.ok(maxErr < 1e-3, `W - (S + E*t) residual ${maxErr} should be tiny`);
});

test('solvePoissonBracketsOrbit verifies {Lz, H} = 0 for isotropic and nonzero drift for anisotropic traps', () => {
  const iso = solvePoissonBracketsOrbit({
    massKg: 1.0,
    stiffness: 5.0,
    anisotropy: 0,
    x0: 1.4,
    y0: 0.3,
    px0: 0.4,
    py0: 2.2,
    tMaxS: 5.0,
  });
  assert.equal(iso.isIsotropic, true);
  assert.ok(iso.maxLzDrift < 1e-9, 'Isotropic {Lz, H} = 0 must conserve Lz');
  assert.ok(iso.maxEnergyDrift < 1e-3);

  const aniso = solvePoissonBracketsOrbit({
    massKg: 1.0,
    stiffness: 5.0,
    anisotropy: 1.8,
    x0: 1.4,
    y0: 0.3,
    px0: 0.4,
    py0: 2.2,
    tMaxS: 5.0,
  });
  assert.equal(aniso.isIsotropic, false);
  assert.ok(aniso.maxLzDrift > 0.5, 'Anisotropy breaks {Lz, H} = 0 so Lz oscillates');
});

test('computePolygonArea returns exact unit square area', () => {
  const area = computePolygonArea([
    { q: 0, p: 0 },
    { q: 2, p: 0 },
    { q: 2, p: 1.5 },
    { q: 0, p: 1.5 },
  ]);
  assert.ok(Math.abs(area - 3.0) < 1e-12);
});
