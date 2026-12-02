import test from 'node:test';
import assert from 'node:assert/strict';
import {
  solveCoordinateShm,
  solvePendulums,
  solveShmKinematicsAndEnergy,
  solveShmSuperposition,
  solveSpringSystem,
} from './shmMath';

test('SHM kinematics and energy conserve total mechanical energy E = 1/2 k A^2', () => {
  const m = 2.0;
  const k = 18.0; // omega = 3 rad/s
  const A = 0.5;
  const expectedE = 0.5 * k * A * A; // 2.25 J

  const atZero = solveShmKinematicsAndEnergy(m, k, A, 0, 0);
  assert.ok(Math.abs(atZero.omegaRadS - 3) < 1e-9);
  assert.ok(Math.abs(atZero.xM - 0.5) < 1e-9);
  assert.ok(Math.abs(atZero.vMs) < 1e-9);
  assert.ok(Math.abs(atZero.aMs2 + 4.5) < 1e-9);
  assert.ok(Math.abs(atZero.totalEnergyJ - expectedE) < 1e-9);

  // Quarter period: x = 0, |v| = vMax = A * omega = 1.5 m/s
  const quarterT = atZero.periodS / 4;
  const atQuarter = solveShmKinematicsAndEnergy(m, k, A, 0, quarterT);
  assert.ok(Math.abs(atQuarter.xM) < 1e-7);
  assert.ok(Math.abs(atQuarter.vMs + 1.5) < 1e-7);
  assert.ok(Math.abs(atQuarter.kineticEnergyJ - expectedE) < 1e-7);
  assert.ok(Math.abs(atQuarter.kineticEnergyJ + atQuarter.potentialEnergyJ - expectedE) < 1e-9);
});

test('Spring systems compute series, parallel, and vertical static equilibrium correctly', () => {
  const series = solveSpringSystem(2, 30, 60, 'series', 9.81, 0.2, 0, 0);
  // k_eff = 30*60/(30+60) = 20 N/m
  assert.ok(Math.abs(series.kEffNm - 20) < 1e-9);

  const parallel = solveSpringSystem(2, 30, 60, 'parallel', 9.81, 0.2, 0, 0);
  assert.ok(Math.abs(parallel.kEffNm - 90) < 1e-9);

  const vertical = solveSpringSystem(2.0, 49.05, 49.05, 'vertical', 9.81, 0.15, 0, 0);
  // static extension mg/k = (2*9.81)/49.05 = 0.40 m
  assert.ok(Math.abs(vertical.staticExtensionM - 0.4) < 1e-9);
  assert.ok(Math.abs(vertical.omegaRadS - Math.sqrt(49.05 / 2.0)) < 1e-9);
  assert.ok(Math.abs(vertical.yTotalStretchM - 0.55) < 1e-9);
});

test('Simple, physical, and torsional pendulums match analytical periods and minimum-period radius of gyration', () => {
  const simple = solvePendulums('simple', {
    massKg: 1.5,
    lengthM: 2.4525,
    gMs2: 9.81,
    pivotDistM: 0.5,
    icmKgM2: 0.2,
    kappaNmRad: 1,
    inertiaDiskKgM2: 0.2,
    amplitudeDeg: 10,
    timeS: 0,
  });
  // g/L = 4 => omega = 2 rad/s => T = pi s
  assert.ok(Math.abs(simple.omegaRadS - 2.0) < 1e-9);
  assert.ok(Math.abs(simple.periodS - Math.PI) < 1e-9);
  assert.ok(simple.largeAnglePeriodS > simple.periodS);

  // Uniform rod of length L = 1.2 m, m = 1 kg -> Icm = 1/12 * 1 * 1.44 = 0.12, k_g = 1.2/sqrt(12)
  const m = 1.0;
  const Icm = 0.12;
  const kg = Math.sqrt(Icm / m);
  const physMin = solvePendulums('physical', {
    massKg: m,
    lengthM: 1.2,
    gMs2: 9.81,
    pivotDistM: kg,
    icmKgM2: Icm,
    kappaNmRad: 1,
    inertiaDiskKgM2: 0.12,
    amplitudeDeg: 8,
    timeS: 0,
  });
  const physOff = solvePendulums('physical', {
    massKg: m,
    lengthM: 1.2,
    gMs2: 9.81,
    pivotDistM: kg * 1.5,
    icmKgM2: Icm,
    kappaNmRad: 1,
    inertiaDiskKgM2: 0.12,
    amplitudeDeg: 8,
    timeS: 0,
  });
  assert.ok(Math.abs(physMin.periodS - physMin.minPhysicalPeriodS) < 1e-9);
  assert.ok(physOff.periodS > physMin.periodS);

  const tors = solvePendulums('torsional', {
    massKg: 1,
    lengthM: 1,
    gMs2: 9.81,
    pivotDistM: 0.3,
    icmKgM2: 0.1,
    kappaNmRad: 8.0,
    inertiaDiskKgM2: 0.5,
    amplitudeDeg: 30,
    timeS: 0,
  });
  // omega = sqrt(8 / 0.5) = 4 rad/s
  assert.ok(Math.abs(tors.omegaRadS - 4.0) < 1e-9);
});

test('Coordinate SHM satisfies q_ddot = -omega^2 q across coordinate modes', () => {
  const res = solveCoordinateShm('circular-projection', 1.4, 2.5, 37, 1.4, 0.8);
  assert.ok(Math.abs(res.qDdot + 2.5 * 2.5 * res.qVal) < 1e-9);
  assert.ok(Math.abs(Math.hypot(res.phasorX, res.phasorY) - 1.4) < 1e-9);
});

test('Superposition computes phasor resultant amplitude, beat frequency, and Lissajous labels', () => {
  // Constructive 3 and 4 at 90 deg -> A_res = 5
  const perp = solveShmSuperposition('collinear', 3, 4, 2.0, 2.0, 90, 0, 10, 100);
  assert.ok(Math.abs(perp.resAmplitudeEqualOmega - 5.0) < 1e-9);

  // Beats between omega1 = 10*pi (5 Hz) and omega2 = 12*pi (6 Hz) -> f_beat = 1 Hz
  const beats = solveShmSuperposition(
    'collinear',
    1,
    1,
    10 * Math.PI,
    12 * Math.PI,
    0,
    0,
    4,
    200,
  );
  assert.ok(Math.abs(beats.beatFreqHz - 1.0) < 1e-9);
  assert.ok(Math.abs(beats.beatPeriodS - 1.0) < 1e-9);

  const circle = solveShmSuperposition('perpendicular-lissajous', 1, 1, 2, 2, 90, 0, 6, 120);
  assert.ok(circle.lissajousShapeLabel.toLowerCase().includes('circle'));
});
