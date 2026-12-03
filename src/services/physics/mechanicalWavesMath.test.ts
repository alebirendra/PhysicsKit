import assert from 'node:assert/strict';
import test from 'node:test';
import {
  solveContinuousStringModes,
  solveDispersionAndDoppler,
  solveLongitudinalAndSound,
  solveReflectionAndStanding,
  solveTravelingStringWave,
} from './mechanicalWavesMath';

test('traveling wave obeys string speed v = sqrt(T/mu), wave equation, and power transfer', () => {
  const res = solveTravelingStringWave({
    amplitudeM: 0.02,
    frequencyHz: 10,
    tensionN: 80,
    linearDensityKgM: 0.05,
    direction: 1,
    phase0Rad: 0,
    xProbeM: 0.5,
    timeS: 0.03,
  });

  // v = sqrt(80 / 0.05) = sqrt(1600) = 40 m/s
  assert.ok(Math.abs(res.waveSpeed - 40) < 1e-9);
  assert.ok(Math.abs(res.wavelengthM - 4.0) < 1e-9);

  // Check PDE: d2y/dt2 = v^2 * d2y/dx2
  const lhs = res.ayProbeMS2;
  const rhs = res.waveSpeed * res.waveSpeed * res.d2yDx2Probe;
  assert.ok(Math.abs(lhs - rhs) < 1e-6);

  // Average power = 0.5 * mu * omega^2 * A^2 * v
  const expectedP = 0.5 * 0.05 * Math.pow(20 * Math.PI, 2) * 0.0004 * 40;
  assert.ok(Math.abs(res.avgPowerW - expectedP) < 1e-8);
});

test('junction reflection and transmission conserve energy (R + T = 1)', () => {
  const res = solveReflectionAndStanding({
    amplitude1M: 0.04,
    amplitude2M: 0.04,
    phaseDiffRad: Math.PI / 2,
    frequencyHz: 12,
    tensionN: 36,
    mu1KgM: 0.01,
    mu2KgM: 0.04,
    boundaryType: 'impedance-step',
    stringLengthM: 1.5,
    harmonicN: 3,
    xProbeM: 0.25,
    timeS: 0,
  });

  // v1 = 60, v2 = 30, Z1 = 0.6, Z2 = 1.2 -> r = (0.6-1.2)/1.8 = -1/3, tau = 1.2/1.8 = 2/3
  assert.ok(Math.abs(res.v1 - 60) < 1e-9);
  assert.ok(Math.abs(res.v2 - 30) < 1e-9);
  assert.ok(Math.abs(res.reflectionCoeff + 1 / 3) < 1e-9);
  assert.ok(Math.abs(res.transmissionCoeff - 2 / 3) < 1e-9);
  assert.ok(Math.abs(res.reflectedPowerRatio + res.transmittedPowerRatio - 1) < 1e-9);

  // Equal amplitudes at pi/2 phase difference -> sqrt(2) * A
  assert.ok(Math.abs(res.interferenceAmplitudeM - 0.04 * Math.SQRT2) < 1e-9);

  // Third harmonic on 1.5m string with v1 = 60 -> f3 = 3*60/(3) = 60 Hz
  assert.ok(Math.abs(res.fnHz - 60) < 1e-9);
  assert.equal(res.standingNodeCount, 4);
});

test('longitudinal speeds and acoustic pressure/intensity scale consistently', () => {
  const air = solveLongitudinalAndSound({
    medium: 'air-gas',
    temperatureK: 293.15,
    gammaGas: 1.4,
    molarMassKgMol: 0.02897,
    bulkModulusGPa: 2.2,
    youngsModulusGPa: 200,
    densityKgM3: 1.21,
    frequencyHz: 500,
    displacementAmpM: 1e-5,
    sourcePowerW: 4 * Math.PI,
    distanceM: 10,
  });

  // Speed of sound in air at 20 C is ~343 m/s
  assert.ok(air.waveSpeedMS > 342 && air.waveSpeedMS < 345);
  // I = P / (4 pi r^2) = 1 / 100 = 0.01 W/m^2 -> 100 dB
  assert.ok(Math.abs(air.sphericalIntensityWm2 - 0.01) < 1e-12);
  assert.ok(Math.abs(air.soundLevelDb - 100) < 1e-6);

  const steel = solveLongitudinalAndSound({
    medium: 'solid-rod',
    temperatureK: 293.15,
    gammaGas: 1.4,
    molarMassKgMol: 0.02897,
    bulkModulusGPa: 160,
    youngsModulusGPa: 200,
    densityKgM3: 8000,
    frequencyHz: 1000,
    displacementAmpM: 1e-7,
    sourcePowerW: 1,
    distanceM: 1,
  });

  // sqrt(200e9 / 8000) = sqrt(2.5e7) = 5000 m/s
  assert.ok(Math.abs(steel.waveSpeedMS - 5000) < 1e-6);
});

test('dispersion relations distinguish normal vs anomalous group velocity and Doppler shift', () => {
  const water = solveDispersionAndDoppler({
    law: 'deep-water',
    k0: 2.0,
    deltaK: 0.25,
    omega0Param: 9.8,
    cRef: 10,
    dopplerSourceFreqHz: 440,
    soundSpeedMS: 340,
    vSourceMS: 34, // approaching at 0.1c
    vObserverMS: 0,
  });

  // Deep water: vg = 0.5 * vp
  assert.ok(Math.abs(water.groupVelocityMS - 0.5 * water.phaseVelocityMS) < 1e-9);
  // Doppler approaching: 440 * 340 / 306 = 488.888... Hz
  assert.ok(Math.abs(water.dopplerObservedFreqHz - 440 * (340 / 306)) < 1e-9);

  const kg = solveDispersionAndDoppler({
    law: 'klein-gordon',
    k0: 3.0,
    deltaK: 0.2,
    omega0Param: 40,
    cRef: 10,
    dopplerSourceFreqHz: 500,
    soundSpeedMS: 340,
    vSourceMS: 0,
    vObserverMS: 0,
  });

  // Klein-Gordon satisfies vp * vg = c^2
  assert.ok(Math.abs(kg.phaseVelocityMS * kg.groupVelocityMS - 100) < 1e-9);
});

test('continuous normal modes satisfy boundary conditions and Parseval energy shares sum to 1', () => {
  const sys = solveContinuousStringModes({
    lengthM: 2.0,
    waveSpeedMS: 40,
    modeAmps: [0.05, 0.03, 0.01, 0],
    timeS: 0,
  });

  assert.ok(Math.abs(sys.fundamentalHz - 10) < 1e-9);
  assert.ok(Math.abs(sys.evalY(0)) < 1e-12);
  assert.ok(Math.abs(sys.evalY(2.0)) < 1e-12);
  const sumShare = sys.modes.reduce((acc, m) => acc + m.energyShare, 0);
  assert.ok(Math.abs(sumShare - 1) < 1e-9);
});
