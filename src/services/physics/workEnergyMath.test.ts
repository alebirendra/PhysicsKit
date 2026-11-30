import test from 'node:test';
import assert from 'node:assert/strict';
import {
  constantForceWork,
  effectivePotentialKepler,
  lineIntegralPathComparison,
  mechanicalEnergyRamp,
  potentialWellAnalysis,
  powerAndEfficiency,
  variableSpringWork,
  workEnergyTheoremStep,
} from './workEnergyMath';

test('constantForceWork computes W = F d cos(theta) including perpendicular zero work', () => {
  const angled = constantForceWork(50, 4, 60);
  assert.ok(Math.abs(angled.parallelForceN - 25) < 1e-9);
  assert.ok(Math.abs(angled.workJ - 100) < 1e-9);

  const perp = constantForceWork(120, 10, 90);
  assert.ok(Math.abs(perp.workJ) < 1e-9);
});

test('variableSpringWork satisfies W_spring = -Delta U_s', () => {
  const res = variableSpringWork(200, 0.1, 0.3);
  assert.ok(Math.abs(res.uInitialJ - 1.0) < 1e-9);
  assert.ok(Math.abs(res.uFinalJ - 9.0) < 1e-9);
  assert.ok(Math.abs(res.workBySpringJ - -8.0) < 1e-9);
  assert.ok(Math.abs(res.workByExternalJ - 8.0) < 1e-9);
});

test('lineIntegralPathComparison preserves path independence for conservative forces and diverges for friction', () => {
  const cmp = lineIntegralPathComparison(3, 4, 20, 10, 5);
  assert.equal(cmp.conservativeWorkPathAJ, cmp.conservativeWorkPathBJ);
  // Straight path length = 5 m (-25 J), Manhattan length = 7 m (-35 J)
  assert.ok(Math.abs(cmp.nonConservativeWorkPathAJ - -25) < 1e-9);
  assert.ok(Math.abs(cmp.nonConservativeWorkPathBJ - -35) < 1e-9);
});

test('workEnergyTheoremStep and mechanicalEnergyRamp enforce energy conservation and thermal loss', () => {
  const wet = workEnergyTheoremStep(2, 3, 16);
  // K_i = 9 J, K_f = 25 J -> v_f = 5 m/s
  assert.ok(Math.abs(wet.kInitialJ - 9) < 1e-9);
  assert.ok(Math.abs(wet.kFinalJ - 25) < 1e-9);
  assert.ok(Math.abs(wet.vFinalMs - 5) < 1e-9);

  const rampIdeal = mechanicalEnergyRamp(4, 5, 0, 30, 0, 800, 10);
  assert.ok(Math.abs(rampIdeal.totalMechanicalInitialJ - 200) < 1e-9);
  assert.ok(Math.abs(rampIdeal.thermalLossJ) < 1e-9);
  assert.ok(Math.abs(rampIdeal.vBottomMs - 10) < 1e-9);
  assert.ok(Math.abs(rampIdeal.maxSpringCompressionM - Math.sqrt(0.5)) < 1e-9);

  const rampRough = mechanicalEnergyRamp(4, 5, 0, 30, 0.2, 800, 10);
  assert.ok(rampRough.thermalLossJ > 0);
  assert.ok(
    Math.abs(rampRough.totalMechanicalAfterRampJ + rampRough.thermalLossJ - rampRough.totalMechanicalInitialJ) <
      1e-9,
  );
});

test('potentialWellAnalysis classifies unstable center and stable minima and finds turning points', () => {
  // U(x) = x^4 - 4 x^2 -> minima at x = ±sqrt(2), U_min = -4
  const center = potentialWellAnalysis(1, 4, 0, -2);
  assert.equal(center.stability, 'unstable');
  assert.equal(center.allowed, false);

  const minPos = potentialWellAnalysis(1, 4, Math.sqrt(2), -2);
  assert.equal(minPos.stability, 'stable');
  assert.ok(Math.abs(minPos.minWellEnergyJ - -4) < 1e-9);
  assert.ok(Math.abs(minPos.kineticJ - 2) < 1e-9);
  assert.equal(minPos.allowed, true);
});

test('powerAndEfficiency and effectivePotentialKepler compute P=Fv cos(theta) and orbital equilibrium', () => {
  const p = powerAndEfficiency(250, 12, 0, 0.75);
  assert.ok(Math.abs(p.instantPowerW - 3000) < 1e-9);
  assert.ok(Math.abs(p.efficiencyPct - 75) < 1e-9);
  assert.ok(Math.abs(p.wasteHeatW - 1000) < 1e-9);

  // m=2 kg, kG=16, L=8 -> r_circ = 64 / (2*16) = 2 m, U_min = -(2*256)/(2*64) = -4 J
  const eff = effectivePotentialKepler(2, 16, 8, 2, -4);
  assert.ok(Math.abs(eff.rCircularEqM - 2) < 1e-9);
  assert.ok(Math.abs(eff.uEffMinJ - -4) < 1e-9);
  assert.ok(Math.abs(eff.radialForceN) < 1e-9);
  assert.equal(eff.orbitRegime, 'circular');
});
