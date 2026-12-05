import test from 'node:test';
import assert from 'node:assert/strict';
import {
  lorentzFactor,
  solveDilationAndContraction,
  solveLorentzBoost,
  solveRelativisticDynamics,
  solveVelocityAddition,
} from './specialRelativityMath';

test('lorentzFactor matches exact analytical 3-4-5 benchmark', () => {
  assert.ok(Math.abs(lorentzFactor(0.6) - 1.25) < 1e-9);
  assert.ok(Math.abs(lorentzFactor(0.8) - 5 / 3) < 1e-9);
  assert.equal(lorentzFactor(0), 1);
});

test('solveLorentzBoost preserves the spacetime interval exactly across frames', () => {
  const res = solveLorentzBoost({ x: 4.5, ct: 7.5, beta: 0.6 });
  assert.ok(Math.abs(res.gamma - 1.25) < 1e-9);
  assert.ok(Math.abs(res.xPrime - 0) < 1e-9);
  assert.ok(Math.abs(res.ctPrime - 6) < 1e-9);
  assert.ok(Math.abs(res.intervalS2 - res.intervalS2Prime) < 1e-9);
  assert.ok(Math.abs(res.intervalS2 - 36) < 1e-9);
});

test('solveDilationAndContraction computes coordinate dilation and contracted length', () => {
  const res = solveDilationAndContraction({ beta: 0.8, properTimeTau: 3, properLengthL0: 10 });
  assert.ok(Math.abs(res.dilatedTimeT - 5) < 1e-9);
  assert.ok(Math.abs(res.contractedLengthL - 6) < 1e-9);
});

test('solveVelocityAddition respects subluminal speed ceiling and photon invariance', () => {
  const subluminal = solveVelocityAddition({ uPrimeC: 0.8, frameBeta: 0.8 });
  assert.ok(Math.abs(subluminal.relativisticSumC - 1.6 / 1.64) < 1e-9);
  assert.ok(subluminal.relativisticSumC < 1);
  assert.ok(Math.abs(subluminal.galileanSumC - 1.6) < 1e-9);

  const photon = solveVelocityAddition({ uPrimeC: 0.999, frameBeta: 0.6 });
  assert.ok(photon.relativisticSumC < 1);
});

test('solveRelativisticDynamics verifies dispersion invariant and Newtonian low-v limit', () => {
  const rel = solveRelativisticDynamics({ beta: 0.6, restMassMeV: 100, accelOverCPerS: 1, elapsedS: 2 });
  assert.ok(Math.abs(rel.totalEnergyMeV - 125) < 1e-6);
  assert.ok(Math.abs(rel.momentumMeVc - 75) < 1e-6);
  assert.ok(Math.abs(rel.kineticEnergyMeV - 25) < 1e-6);
  assert.ok(Math.abs(rel.invariantMassMeV - 100) < 1e-6);
  assert.ok(rel.hyperbolicBeta > 0 && rel.hyperbolicBeta < 1);

  const slow = solveRelativisticDynamics({ beta: 0.01, restMassMeV: 1000 });
  assert.ok(Math.abs(slow.kineticEnergyMeV - slow.newtonianKineticMeV) / slow.newtonianKineticMeV < 1e-4);
});
