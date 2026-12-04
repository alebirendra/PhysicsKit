import test from 'node:test';
import assert from 'node:assert/strict';
import {
  solveContinuousNoetherShift,
  solveEmGaugeTransform,
  solveHelicalScrewSymmetry,
  solveLaplaceRungeLenz,
  solveTimeTranslationEnergy,
  solveTwoBodySymmetries,
} from './symmetryConservationMath';

test('Galilean boost quasi-symmetry satisfies delta L = dF/dt and conserves Q = p*t - m*x', () => {
  const res = solveContinuousNoetherShift({
    mode: 'galilean-boost',
    massKg: 2.0,
    springK: 0,
    x0M: 1.5,
    v0Ms: 3.2,
    tMaxS: 5.0,
    steps: 100,
  });

  assert.equal(res.isExactSymmetry, true);
  assert.ok(res.maxResidual < 1e-10, `expected delta L == dF/dt, got ${res.maxResidual}`);
  assert.ok(res.maxChargeDrift < 1e-10, `expected Q = pt - mx conserved, got ${res.maxChargeDrift}`);
  assert.ok(Math.abs(res.chargeInitial - (-3.0)) < 1e-10);
});

test('Space translation conserves p when k=0 and breaks symmetry when k>0', () => {
  const free = solveContinuousNoetherShift({
    mode: 'space-translation',
    massKg: 1.5,
    springK: 0,
    x0M: 0.4,
    v0Ms: 2.0,
    tMaxS: 4.0,
  });
  assert.equal(free.isExactSymmetry, true);
  assert.ok(free.maxChargeDrift < 1e-10);

  const trapped = solveContinuousNoetherShift({
    mode: 'space-translation',
    massKg: 1.5,
    springK: 12.0,
    x0M: 1.0,
    v0Ms: 0,
    tMaxS: 4.0,
  });
  assert.equal(trapped.isExactSymmetry, false);
  assert.ok(trapped.maxChargeDrift > 1.0, 'trapped particle momentum must vary');
  assert.ok(trapped.maxResidual > 5.0, 'delta L/eps = -kx must be nonzero');
});

test('Time-translation symmetry conserves E when alpha=0 and satisfies dE/dt = -partial L / partial t when driven', () => {
  const autonomous = solveTimeTranslationEnergy({
    massKg: 1.0,
    k0Nm: 10.0,
    modAlpha: 0,
    driveOmegaRadS: 2.0,
    x0M: 1.0,
    v0Ms: 0.5,
    tMaxS: 6.0,
  });
  assert.equal(autonomous.isAutonomous, true);
  assert.ok(autonomous.maxEnergyDrift < 1e-6, `autonomous E drift ${autonomous.maxEnergyDrift}`);

  const driven = solveTimeTranslationEnergy({
    massKg: 1.0,
    k0Nm: 10.0,
    modAlpha: 0.45,
    driveOmegaRadS: 2.2,
    x0M: 1.0,
    v0Ms: 0.5,
    tMaxS: 6.0,
    steps: 600,
  });
  assert.equal(driven.isAutonomous, false);
  assert.ok(driven.maxEnergyDrift > 0.5, 'time-dependent k(t) must break energy conservation');
  assert.ok(driven.maxIdentityError < 1e-2, `dE/dt should match -dL/dt, err=${driven.maxIdentityError}`);
});

test('Two-body regimes cleanly distinguish P and L_z conservation across free, isotropic, and anisotropic traps', () => {
  const free = solveTwoBodySymmetries({
    regime: 'free-space',
    m1Kg: 1.2,
    m2Kg: 1.8,
    kIntNm: 8.0,
    r0M: 1.2,
    kExtNm: 0,
    tMaxS: 5.0,
  });
  assert.ok(free.pxDrift < 1e-5 && free.pyDrift < 1e-5, 'free space conserves linear momentum');
  assert.ok(free.lzDrift < 1e-5, 'free space conserves angular momentum');

  const iso = solveTwoBodySymmetries({
    regime: 'isotropic-trap',
    m1Kg: 1.2,
    m2Kg: 1.8,
    kIntNm: 8.0,
    r0M: 1.2,
    kExtNm: 3.0,
    tMaxS: 5.0,
  });
  assert.ok(iso.pxDrift > 0.5, 'isotropic trap breaks translational invariance');
  assert.ok(iso.lzDrift < 1e-4, 'isotropic trap preserves rotational invariance and Lz');

  const aniso = solveTwoBodySymmetries({
    regime: 'anisotropic-trap',
    m1Kg: 1.2,
    m2Kg: 1.8,
    kIntNm: 8.0,
    r0M: 1.2,
    kExtNm: 3.0,
    tMaxS: 5.0,
  });
  assert.ok(aniso.lzDrift > 0.2, 'anisotropic trap breaks rotational invariance');
  assert.ok(aniso.energyDrift < 1e-4, 'static anisotropic trap still conserves total energy');
});

test('Electromagnetic gauge transformation preserves physical trajectory while satisfying L\' - L = q dchi/dt', () => {
  const g0 = solveEmGaugeTransform({
    chargeC: 1.5,
    massKg: 1.0,
    eyVm: 2.0,
    bzT: 1.5,
    vx0Ms: 1.8,
    vy0Ms: 0.4,
    gaugeMixGamma: 0.0,
    scalarShiftV: 0.0,
    tMaxS: 4.0,
  });
  const g1 = solveEmGaugeTransform({
    chargeC: 1.5,
    massKg: 1.0,
    eyVm: 2.0,
    bzT: 1.5,
    vx0Ms: 1.8,
    vy0Ms: 0.4,
    gaugeMixGamma: 0.85,
    scalarShiftV: 3.0,
    tMaxS: 4.0,
  });

  for (let i = 0; i < g0.points.length; i++) {
    assert.ok(Math.abs(g0.points[i].x - g1.points[i].x) < 1e-12);
    assert.ok(Math.abs(g0.points[i].y - g1.points[i].y) < 1e-12);
  }
  assert.ok(g1.maxGaugeIdentityErr < 1e-10, `gauge identity err=${g1.maxGaugeIdentityErr}`);
  const mid = g1.points[Math.floor(g1.points.length / 2)];
  assert.ok(Math.abs(mid.pxCanon - mid.pxBase) > 0.1, 'canonical momentum must depend on gauge choice');
});

test('Laplace-Runge-Lenz vector is strictly conserved for 1/r and precesses under 1/r^2 perturbation', () => {
  const kepler = solveLaplaceRungeLenz({
    massKg: 1.0,
    muParam: 4.0,
    deltaPert: 0,
    rPeriM: 0.8,
    eccentricityTarget: 0.45,
    tMaxS: 6.0,
    steps: 1200,
  });
  assert.equal(kepler.isHiddenSymmetryExact, true);
  assert.ok(kepler.lrlMagDrift < 1e-4, `LRL mag drift ${kepler.lrlMagDrift}`);
  assert.ok(Math.abs(kepler.lrlAnglePrecessionDeg) < 0.05, 'pure Kepler should have zero precession');

  const precessing = solveLaplaceRungeLenz({
    massKg: 1.0,
    muParam: 4.0,
    deltaPert: 0.35,
    rPeriM: 0.8,
    eccentricityTarget: 0.45,
    tMaxS: 6.0,
    steps: 1200,
  });
  assert.equal(precessing.isHiddenSymmetryExact, false);
  assert.ok(precessing.lzDrift < 1e-4, 'Lz stays conserved in central perturbation');
  assert.ok(Math.abs(precessing.lrlAnglePrecessionDeg) > 10, 'perturbed orbit must precess LRL vector');
});

test('Helical screw symmetry conserves Q_helix = p_phi + alpha*p_z while p_phi and p_z individually oscillate', () => {
  const helix = solveHelicalScrewSymmetry({
    massKg: 1.0,
    radiusM: 0.8,
    pitchAlphaMPerRad: 0.5,
    u0J: 2.5,
    phiDot0RadS: 2.2,
    vz0Ms: 0.6,
    tMaxS: 5.0,
  });

  assert.ok(helix.pPhiVariation > 0.2, 'individual p_phi must vary due to helical potential');
  assert.ok(helix.pzVariation > 0.2, 'individual p_z must vary due to helical potential');
  assert.ok(helix.qHelixDrift < 1e-5, `Q_helix should stay strictly conserved, drift=${helix.qHelixDrift}`);
});
