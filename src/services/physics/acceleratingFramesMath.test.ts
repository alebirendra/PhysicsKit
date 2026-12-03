import test from 'node:test';
import assert from 'node:assert/strict';
import {
  EARTH_OMEGA_RAD_S,
  EARTH_RADIUS_M,
  STANDARD_G_M_S2,
  sampleRotatingPlatformTrajectory,
  solveRotatingFrameKinematics,
  solveRotatingPlatformMotion,
  solveTerrestrialCoriolisAndFoucault,
  solveTranslatingAccelFrame,
} from './acceleratingFramesMath';

test('translating accelerating elevator & horizontal plumb-bob equivalence', () => {
  // Upward elevator acceleration a_y = 2.19 m/s^2 with m = 70 kg => N = m(g + a) = 70 * 12 = 840 N
  const up = solveTranslatingAccelFrame({
    massKg: 70,
    a0xMS2: 0,
    a0yMS2: 2.19,
    gravityMS2: 9.81,
  });
  assert.ok(Math.abs(up.verticalScaleN - 840) < 1e-6);
  assert.equal(up.isFreeFallWeightless, false);

  // Free-fall weightlessness when a_y = -g
  const freefall = solveTranslatingAccelFrame({
    massKg: 60,
    a0xMS2: 0,
    a0yMS2: -9.81,
    gravityMS2: 9.81,
  });
  assert.equal(freefall.verticalScaleN, 0);
  assert.equal(freefall.isFreeFallWeightless, true);

  // Horizontal train acceleration a0x = g => plumb bob tilts 45 deg backward
  const train = solveTranslatingAccelFrame({
    massKg: 2,
    a0xMS2: 9.81,
    a0yMS2: 0,
    gravityMS2: 9.81,
  });
  assert.ok(Math.abs(train.plumbTiltDeg - 45) < 1e-6);
  assert.ok(Math.abs(train.gEffMag - 9.81 * Math.SQRT2) < 1e-6);
});

test('rotating frame kinematics decomposes centrifugal, Coriolis, and Euler fictitious forces cleanly', () => {
  // Pure rotation about +z at omega = 3 rad/s, alpha = 2 rad/s^2
  // Particle at r = (4, 0, 0) m with rotating velocity v_R = (0, 5, 0) m/s, mass 2 kg
  const res = solveRotatingFrameKinematics({
    massKg: 2,
    rM: { x: 4, y: 0, z: 0 },
    vRelMS: { x: 0, y: 5, z: 0 },
    omegaRadS: { x: 0, y: 0, z: 3 },
    alphaRadS2: { x: 0, y: 0, z: 2 },
    realForceN: { x: 0, y: 0, z: 0 },
  });

  // v_drag = omega x r = (0, 0, 3) x (4, 0, 0) = (0, 12, 0)
  assert.equal(res.vDragMS.x, 0);
  assert.equal(res.vDragMS.y, 12);
  assert.equal(res.vInertialMS.y, 17);

  // Centrifugal force: +m*w^2*r outward along +x = 2 * 9 * 4 = 72 N
  assert.equal(res.centrifugalForceN.x, 72);
  assert.equal(res.centrifugalForceN.y, 0);

  // Coriolis force: -2m(omega x v_R) = -2*2 * ((0,0,3)x(0,5,0)) = -4*(-15, 0, 0) = (+60, 0, 0) N
  assert.equal(res.coriolisForceN.x, 60);
  assert.equal(res.coriolisForceN.y, 0);

  // Euler force: -m(alpha x r) = -2 * ((0,0,2)x(4,0,0)) = (0, -16, 0) N
  assert.equal(res.eulerForceN.x, 0);
  assert.equal(res.eulerForceN.y, -16);

  // Coriolis force does strictly zero work in the rotating frame (F_cor . v_R = 0)
  assert.equal(res.coriolisWorkRateW, 0);
});

test('rotating platform exact transform preserves inertial radius and matches slip threshold', () => {
  const w = 2.0;
  const pts = sampleRotatingPlatformTrajectory(
    { massKg: 1, omegaRadS: w, r0M: 1.5, vRad0MS: 1.2, vTan0MS: 0.4 },
    2.0,
    40,
  );
  // Radial distance must be strictly identical in inertial and rotating frames at every instant
  for (const p of pts) {
    const rI = Math.hypot(p.xInertialM, p.yInertialM);
    const rR = Math.hypot(p.xRotM, p.yRotM);
    assert.ok(Math.abs(rI - rR) < 1e-10, `Expected rI=${rI} == rR=${rR}`);
  }

  // Coin on turntable slip threshold: mu = 0.4, r = 0.5 m, g = 9.81 => w_crit = sqrt(0.4*9.81/0.5)
  const expectedCrit = Math.sqrt((0.4 * STANDARD_G_M_S2) / 0.5);
  const stable = solveRotatingPlatformMotion({
    massKg: 0.01,
    omegaRadS: expectedCrit * 0.9,
    r0M: 0.5,
    vRad0MS: 0,
    vTan0MS: 0,
    muStatic: 0.4,
    tS: 0,
  });
  const slipping = solveRotatingPlatformMotion({
    massKg: 0.01,
    omegaRadS: expectedCrit * 1.1,
    r0M: 0.5,
    vRad0MS: 0,
    vTan0MS: 0,
    muStatic: 0.4,
    tS: 0,
  });
  assert.ok(Math.abs(stable.slipCriticalOmegaRadS - expectedCrit) < 1e-9);
  assert.equal(stable.coinSlips, false);
  assert.equal(slipping.coinSlips, true);
});

test('terrestrial gravity deflection, falling-body eastward drift, Foucault pendulum & geostrophic winds', () => {
  // 45 deg North latitude: maximum plumb deflection ~ 0.099 deg; Foucault period ~ 23.934 / sin(45) = 33.85 hr
  const midLat = solveTerrestrialCoriolisAndFoucault({
    latitudeDeg: 45,
    dropHeightM: 100,
    pendulumLengthM: 67,
    pressureGradientPaPerM: 0.002,
    airDensityKgM3: 1.225,
  });
  const expectedDefl = (1 / 3) * EARTH_OMEGA_RAD_S * Math.cos(Math.PI / 4) * Math.sqrt((8 * 1e6) / STANDARD_G_M_S2);
  assert.ok(Math.abs(midLat.fallingEastDeflectionM - expectedDefl) < 1e-6);
  // Falling 100m at 45 deg N shifts eastward by ~1.55 cm
  assert.ok(midLat.fallingEastDeflectionM > 0.014 && midLat.fallingEastDeflectionM < 0.017);

  // Foucault precession at 45 N is clockwise (-omega*sin 45) with ~33.85 sidereal-hr period
  assert.ok(midLat.foucaultPrecessionRadS < 0);
  assert.ok(Math.abs(midLat.foucaultPeriodHours - 23.93447 * Math.SQRT2) < 0.05);
  assert.equal(midLat.lowPressureRotation, 'CCW');

  // Plumb deflection at 45 deg is (omega^2 * R_E)/(2g) radians ~ 0.099 deg
  const expectedPlumbDeg = ((EARTH_OMEGA_RAD_S ** 2 * EARTH_RADIUS_M) / (2 * STANDARD_G_M_S2)) * (180 / Math.PI);
  assert.ok(Math.abs(midLat.plumbDeflectionDeg - expectedPlumbDeg) < 1e-3);

  // Southern hemisphere (-35 deg): counterclockwise Foucault precession, clockwise low-pressure cyclone
  const south = solveTerrestrialCoriolisAndFoucault({ latitudeDeg: -35, dropHeightM: 100 });
  assert.ok(south.foucaultPrecessionRadS > 0);
  assert.equal(south.lowPressureRotation, 'CW');
  // Falling body still deflects EASTWARD even in Southern Hemisphere!
  assert.ok(south.fallingEastDeflectionM > 0);

  // Equator: zero horizontal Coriolis deflection -> infinite Foucault period
  const equator = solveTerrestrialCoriolisAndFoucault({ latitudeDeg: 0, dropHeightM: 100 });
  assert.equal(equator.foucaultPeriodHours, Infinity);
  assert.equal(equator.lowPressureRotation, 'None (Equator)');
  // Maximum eastward falling deflection at equator (~2.19 cm for 100 m)
  assert.ok(equator.fallingEastDeflectionM > midLat.fallingEastDeflectionM);
});
