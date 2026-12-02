import test from 'node:test';
import assert from 'node:assert/strict';
import {
  classifyDampingRegime,
  solveDampedOscillator,
  solveForcedOscillator,
  solveMechanicalImpedance,
} from './dampedForcedMath';

test('classifyDampingRegime distinguishes underdamped, critically damped, and overdamped systems', () => {
  // m = 1 kg, k = 16 N/m => b_crit = 2*sqrt(16*1) = 8 N*s/m
  assert.equal(classifyDampingRegime(1, 2, 16), 'underdamped');
  assert.equal(classifyDampingRegime(1, 8, 16), 'critically-damped');
  assert.equal(classifyDampingRegime(1, 14, 16), 'overdamped');
});

test('solveDampedOscillator matches underdamped frequency, log decrement, Q-factor, and monotonic energy decay', () => {
  // m = 1, k = 100 (w0 = 10), b = 2 (gamma = 1) => wd = sqrt(99)
  const res = solveDampedOscillator(1, 100, 2, 0.5, 0, 0, 8, 160);
  assert.equal(res.regime, 'underdamped');
  assert.ok(Math.abs(res.omega0RadS - 10) < 1e-6);
  assert.ok(Math.abs(res.gammaRadS - 1) < 1e-6);
  assert.ok(Math.abs(res.omegaDRadS - Math.sqrt(99)) < 1e-6);
  assert.ok(Math.abs(res.qualityFactorQ - 5) < 1e-6);
  assert.ok(Math.abs(res.logDecrementDelta - res.gammaRadS * res.periodDS) < 1e-6);
  assert.ok(Math.abs(res.xInst - 0.5) < 1e-6);

  // Energy decreases monotonically across all time samples
  for (let i = 1; i < res.samples.length; i++) {
    assert.ok(
      res.samples[i].energy <= res.samples[i - 1].energy + 1e-9,
      'damped mechanical energy must never increase',
    );
  }
});

test('solveDampedOscillator critically damped and overdamped satisfy exact initial state (x0, v0)', () => {
  const crit = solveDampedOscillator(2, 32, 16, 0.4, -1.2, 0, 5, 100);
  assert.equal(crit.regime, 'critically-damped');
  assert.ok(Math.abs(crit.xInst - 0.4) < 1e-6);
  assert.ok(Math.abs(crit.vInst - -1.2) < 1e-6);

  const over = solveDampedOscillator(1, 9, 10, 0.3, 0.5, 0, 5, 100);
  assert.equal(over.regime, 'overdamped');
  assert.ok(Math.abs(over.xInst - 0.3) < 1e-6);
  assert.ok(Math.abs(over.vInst - 0.5) < 1e-6);
});

test('solveForcedOscillator honors initial conditions, amplitude resonance peak, 90 deg phase at w0, and peak power', () => {
  // m = 1, k = 100 (w0 = 10), b = 2 (gamma = 1), F0 = 20 N, driven at w_d = w0 = 10
  const atW0 = solveForcedOscillator(1, 100, 2, 20, 10, 0.1, 0.5, 0, 10, 100);
  assert.ok(Math.abs(atW0.xTotalInstM - 0.1) < 1e-6);
  assert.ok(Math.abs(atW0.phaseLagDeg - 90) < 1e-5);
  // Steady amplitude at w0 = (F0/m) / (2*gamma*w0) = 20 / (2*1*10) = 1.0 m
  assert.ok(Math.abs(atW0.steadyAmplitudeM - 1.0) < 1e-6);
  // Average power at w0 = F0^2 / (2*b) = 400 / 4 = 100 W
  assert.ok(Math.abs(atW0.avgPowerW - 100) < 1e-5);
  assert.ok(Math.abs(atW0.peakAvgPowerW - 100) < 1e-5);
  assert.ok(Math.abs(atW0.bandwidthDeltaOmegaRadS - 2) < 1e-6);
  // Amplitude resonance shifts slightly below w0: sqrt(100 - 2) = sqrt(98)
  assert.ok(Math.abs(atW0.resonantOmegaAmpRadS - Math.sqrt(98)) < 1e-6);
});

test('solveMechanicalImpedance matches R_m, X_m, |Z_m|, v_max, and power factor', () => {
  // m = 2 kg, k = 18 N/m (w0 = 3), b = 6 N*s/m, driven at wd = 5 rad/s, F0 = 20 N
  // X_m = 2*5 - 18/5 = 10 - 3.6 = 6.4; let's test clean 3-4-5 triangle:
  // m = 1 kg, k = 40 N/m, wd = 10 rad/s => m*wd - k/wd = 10 - 4 = 6 N*s/m? Let's use b=6, m=2, k=80, wd=10 => 20 - 8 = 12? No: b=6, m=1, k=20, wd=10 => m*wd - k/wd = 10 - 2 = 8 => |Z_m| = sqrt(6^2 + 8^2) = 10
  const imp = solveMechanicalImpedance(1, 20, 6, 50, 10);
  assert.ok(Math.abs(imp.resistanceRm - 6) < 1e-6);
  assert.ok(Math.abs(imp.netReactanceXm - 8) < 1e-6);
  assert.ok(Math.abs(imp.impedanceMag - 10) < 1e-6);
  assert.ok(Math.abs(imp.velocityAmpMs - 5) < 1e-6);
  assert.ok(Math.abs(imp.powerFactor - 0.6) < 1e-6);
  // Avg power = 0.5 * b * v_max^2 = 0.5 * 6 * 25 = 75 W
  assert.ok(Math.abs(imp.avgPowerW - 75) < 1e-6);

  // At resonance wd = sqrt(20), reactance vanishes and phase = 0
  const resImp = solveMechanicalImpedance(1, 20, 6, 50, Math.sqrt(20));
  assert.ok(Math.abs(resImp.netReactanceXm) < 1e-6);
  assert.ok(Math.abs(resImp.velocityPhaseDeg) < 1e-6);
  assert.equal(resImp.isResonant, true);
});
