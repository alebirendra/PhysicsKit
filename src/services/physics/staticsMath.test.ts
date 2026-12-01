import test from 'node:test';
import assert from 'node:assert/strict';
import {
  analyzeBlockStability,
  computeNonUniformGravityCg,
  computePlateWithCutoutCentroid,
  evaluateCoupleAndMoment,
  reduceForceCoupleSystem,
  solveConcurrentCables,
  solveLeaningLadder,
  solveSimplySupportedBeam,
  solveSymmetricTriangularTruss,
} from './staticsMath';

const approx = (actual: number, expected: number, eps = 1e-4, msg?: string) => {
  assert.ok(
    Math.abs(actual - expected) <= eps,
    msg ?? `Expected ${actual} to be within ${eps} of ${expected}`,
  );
};

test('solveConcurrentCables satisfies Fx = 0 and Fy = 0 across symmetric and asymmetric angles', () => {
  const sym = solveConcurrentCables(10, 30, 30, 10);
  // Symmetric 30 deg: 2 T sin 30 = 100 -> T1 = T2 = 100 N
  approx(sym.t1, 100);
  approx(sym.t2, 100);
  approx(sym.sumFx, 0, 1e-9);
  approx(sym.sumFy, 0, 1e-9);

  const asym = solveConcurrentCables(12, 37, 53, 9.81);
  // 37 + 53 = 90 deg -> T1 = W cos 53, T2 = W cos 37
  approx(asym.t1, 12 * 9.81 * Math.cos((53 * Math.PI) / 180));
  approx(asym.t2, 12 * 9.81 * Math.cos((37 * Math.PI) / 180));
  approx(asym.sumFx, 0, 1e-9);
  approx(asym.sumFy, 0, 1e-9);
});

test('evaluateCoupleAndMoment proves pure couple torque is invariant under pivot shift', () => {
  const atOrigin = evaluateCoupleAndMoment(40, 1.5, 90, 0, 0, 1);
  const shifted = evaluateCoupleAndMoment(40, 1.5, 90, 7.2, -4.8, 1);
  approx(atOrigin.torqueAboutOrigin, 60);
  approx(shifted.torqueAboutPivot, 60);
  assert.equal(shifted.isPureCouple, true);

  // Diagonal 30 deg couple: tau = F * d * sin(30) = 50 * 2 * 0.5 = 50 N*m
  const angled = evaluateCoupleAndMoment(50, 2.0, 30, -3.5, 9.1, 1);
  approx(angled.torqueAboutOrigin, 50);
  approx(angled.torqueAboutPivot, 50);
});

test('reduceForceCoupleSystem reduces coplanar forces accurately about any reference point', () => {
  const res = reduceForceCoupleSystem(
    [
      { fx: 30, fy: 0, x: 0, y: 2 },
      { fx: -30, fy: 20, x: 4, y: 0 },
    ],
    1,
    1,
  );
  approx(res.netFx, 0);
  approx(res.netFy, 20);
  // tau1 = (0-1)*0 - (2-1)*30 = -30; tau2 = (4-1)*20 - (0-1)*(-30) = 60 - 30 = +30 -> net 0
  approx(res.netTorqueAboutRef, 0);
});

test('computePlateWithCutoutCentroid shifts centroid opposite to circular cutout', () => {
  const sym = computePlateWithCutoutCentroid(4, 2, 0.5, 2, 1);
  approx(sym.xCentroid, 2);
  approx(sym.yCentroid, 1);

  const rightHole = computePlateWithCutoutCentroid(4, 2, 0.5, 3, 1);
  assert.ok(rightHole.xCentroid < 2, 'Cutout on right should shift centroid left');
  approx(rightHole.yCentroid, 1);
  approx(rightHole.totalArea, 8 - Math.PI * 0.25);
});

test('computeNonUniformGravityCg places CG below CM when g decreases with height', () => {
  const uniform = computeNonUniformGravityCg(20, 100, 0);
  approx(uniform.yCm, 10);
  approx(uniform.yCg, 10);
  approx(uniform.deltaY, 0);

  const grad = computeNonUniformGravityCg(20, 100, 0.02);
  approx(grad.yCm, 10);
  assert.ok(grad.yCg < grad.yCm, 'CG must lie below CM in decreasing g(y)');
});

test('solveLeaningLadder computes exact friction limit and critical climb height', () => {
  // Uniform 20 kg ladder, smooth wall, 45 deg, mu_s = 0.5 -> N_w = 0.5*W = 0.5*20*9.81 -> f_req = 0.5*N_f -> exact threshold!
  const threshold = solveLeaningLadder(20, 0, 0.5, 45, 0.5, 0, 10);
  approx(threshold.normalFloor, 200);
  approx(threshold.normalWall, 100);
  approx(threshold.frictionFloorRequired, 100);
  approx(threshold.maxFloorFriction, 100);
  assert.equal(threshold.isStable, true);
  approx(threshold.minSafeAngleDeg, 45, 1e-3);

  // Add climber near top -> should exceed friction limit and slip
  const slipping = solveLeaningLadder(20, 60, 0.85, 45, 0.5, 0, 10);
  assert.equal(slipping.isStable, false);
  assert.ok(slipping.frictionFloorRequired > slipping.maxFloorFriction);
});

test('solveSimplySupportedBeam balances vertical reactions and bending moment', () => {
  // 10 m span, 600 N load at x = 2 m, w = 0 -> R_B = 600*2/10 = 120 N, R_A = 480 N
  const beam = solveSimplySupportedBeam(10, 600, 2, 0);
  approx(beam.reactionB, 120);
  approx(beam.reactionA, 480);
  approx(beam.reactionA + beam.reactionB, beam.totalLoad);
  // Peak moment at x = 2 m: 480 * 2 = 960 N*m
  approx(beam.maxMomentNm, 960);

  // Uniform load w = 100 N/m, P = 0 -> R_A = R_B = 500 N, M_max = w L^2 / 8 = 1250 N*m
  const udl = solveSimplySupportedBeam(10, 0, 5, 100);
  approx(udl.reactionA, 500);
  approx(udl.reactionB, 500);
  approx(udl.maxMomentNm, 1250);
});

test('solveSymmetricTriangularTruss detects zero-force member BD and satisfies joint equilibrium', () => {
  // Span 8 m, height 3 m -> halfL = 4, diag = 5 (3-4-5 triangle!)
  // Load P_apex = 600 N, P_bottom = 0 -> BD is zero-force!
  const truss = solveSymmetricTriangularTruss(8, 3, 0, 600, 0);
  approx(truss.ay, 300);
  approx(truss.cy, 300);
  approx(truss.ax, 0);
  approx(truss.fBD, 0);
  assert.ok(truss.zeroForceMembers.includes('BD'), 'Unloaded vertical member BD must be zero-force');
  // sin(theta) = 3/5 = 0.6 -> F_AB = -300 / 0.6 = -500 N (compression)
  approx(truss.fAB, -500);
  approx(truss.fBC, -500);
  // cos(theta) = 4/5 = 0.8 -> F_AD = +500 * 0.8 = +400 N (tension)
  approx(truss.fAD, 400);
  approx(truss.fDC, 400);

  // Add 300 N at D -> BD carries +300 N tension
  const loadedD = solveSymmetricTriangularTruss(8, 3, 300, 600, 0);
  approx(loadedD.fBD, 300);
  assert.equal(loadedD.zeroForceMembers.includes('BD'), false);
});

test('analyzeBlockStability distinguishes sliding-first vs tipping-first regimes', () => {
  // Tall narrow block: w = 1 m, h = 4 m -> tips at atan(0.25) = 14.036 deg; mu = 0.6 -> slides at 30.96 deg
  const tall = analyzeBlockStability(1, 4, 20, 0.6);
  assert.equal(tall.behavior, 'tips-first');
  assert.equal(tall.stabilityCurvature, 'unstable');

  // Wide low block: w = 4 m, h = 1 m -> tips at atan(4) = 75.96 deg; mu = 0.3 -> slides at 16.7 deg
  const wide = analyzeBlockStability(4, 1, 25, 0.3);
  assert.equal(wide.behavior, 'slides-first');
  assert.equal(wide.stabilityCurvature, 'stable');

  // Gentle slope -> stationary
  const safe = analyzeBlockStability(2, 2, 10, 0.5);
  assert.equal(safe.behavior, 'stationary');
});
