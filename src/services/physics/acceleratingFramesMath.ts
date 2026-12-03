export const EARTH_OMEGA_RAD_S = 7.2921159e-5; // Sidereal Earth rotation rate (2π / 86164.1 s)
export const EARTH_RADIUS_M = 6_371_000;
export const STANDARD_G_M_S2 = 9.81;

export interface Vec3 {
  x: number;
  y: number;
  z: number;
}

export function addVec3(a: Vec3, b: Vec3): Vec3 {
  return { x: a.x + b.x, y: a.y + b.y, z: a.z + b.z };
}

export function subVec3(a: Vec3, b: Vec3): Vec3 {
  return { x: a.x - b.x, y: a.y - b.y, z: a.z - b.z };
}

export function scaleVec3(v: Vec3, s: number): Vec3 {
  return {
    x: v.x * s || 0,
    y: v.y * s || 0,
    z: v.z * s || 0,
  };
}

export function dotVec3(a: Vec3, b: Vec3): number {
  return a.x * b.x + a.y * b.y + a.z * b.z;
}

export function crossVec3(a: Vec3, b: Vec3): Vec3 {
  return {
    x: a.y * b.z - a.z * b.y,
    y: a.z * b.x - a.x * b.z,
    z: a.x * b.y - a.y * b.x,
  };
}

export function magVec3(v: Vec3): number {
  return Math.hypot(v.x, v.y, v.z);
}

// ---------------------------------------------------------------------------
// 1. Translating & Linearly Accelerating Reference Frames (22.1 - 22.3, 22.10)
// ---------------------------------------------------------------------------

export interface TranslatingFrameInput {
  massKg: number;
  a0xMS2: number;
  a0yMS2: number;
  gravityMS2?: number;
  aInertialXMS2?: number;
  aInertialYMS2?: number;
  v0FrameXMS?: number;
  xInertialM?: number;
  tS?: number;
}

export interface TranslatingFrameResult {
  fictitiousForceX: number;
  fictitiousForceY: number;
  fictitiousForceMag: number;
  gEffX: number;
  gEffY: number;
  gEffMag: number;
  verticalScaleN: number;
  plumbTensionN: number;
  plumbTiltDeg: number;
  aPrimeXMS2: number;
  aPrimeYMS2: number;
  isFreeFallWeightless: boolean;
  galileanXPrimeM: number;
}

export function solveTranslatingAccelFrame(input: TranslatingFrameInput): TranslatingFrameResult {
  const g = input.gravityMS2 ?? STANDARD_G_M_S2;
  const m = Math.max(0.01, input.massKg);
  const aIx = input.aInertialXMS2 ?? 0;
  const aIy = input.aInertialYMS2 ?? 0;
  const v0x = input.v0FrameXMS ?? 0;
  const xI = input.xInertialM ?? 0;
  const t = input.tS ?? 0;

  const fictitiousForceX = -m * input.a0xMS2;
  const fictitiousForceY = -m * input.a0yMS2;
  const fictitiousForceMag = Math.hypot(fictitiousForceX, fictitiousForceY);

  // Apparent gravity vector: g_eff = g - a_0 = -a0x i - (g + a0y) j
  const gEffX = -input.a0xMS2;
  const gEffY = -(g + input.a0yMS2);
  const gEffMag = Math.hypot(gEffX, gEffY);

  // Normal scale reading in an elevator when floor supports vertically
  const verticalScaleN = Math.max(0, m * (g + input.a0yMS2));
  const plumbTensionN = m * gEffMag;

  // Backward tilt angle of a hanging plumb bob relative to downward vertical (-y)
  // Positive tilt angle means hanging backward (-x) when a0x > 0
  const plumbTiltDeg = (Math.atan2(input.a0xMS2, g + input.a0yMS2) * 180) / Math.PI;

  const aPrimeXMS2 = aIx - input.a0xMS2;
  const aPrimeYMS2 = aIy - input.a0yMS2;
  const isFreeFallWeightless = gEffMag < 1e-4 || (Math.abs(input.a0xMS2) < 1e-9 && g + input.a0yMS2 <= 0);

  const galileanXPrimeM = xI - v0x * t - 0.5 * input.a0xMS2 * t * t;

  return {
    fictitiousForceX,
    fictitiousForceY,
    fictitiousForceMag,
    gEffX,
    gEffY,
    gEffMag,
    verticalScaleN,
    plumbTensionN,
    plumbTiltDeg,
    aPrimeXMS2,
    aPrimeYMS2,
    isFreeFallWeightless,
    galileanXPrimeM,
  };
}

// ---------------------------------------------------------------------------
// 2. Rotating Frame Kinematics & Fictitious Force Decomposition (22.4 - 22.10)
// ---------------------------------------------------------------------------

export interface RotatingKinematicsInput {
  massKg: number;
  rM: Vec3;
  vRelMS: Vec3;
  omegaRadS: Vec3;
  alphaRadS2?: Vec3; // d(omega)/dt
  realForceN?: Vec3;
}

export interface RotatingKinematicsResult {
  vDragMS: Vec3; // omega x r
  vInertialMS: Vec3; // v_R + omega x r
  centrifugalAccelMS2: Vec3; // -omega x (omega x r)
  coriolisAccelMS2: Vec3; // -2(omega x v_R)
  eulerAccelMS2: Vec3; // -(alpha x r)
  centrifugalForceN: Vec3;
  coriolisForceN: Vec3;
  eulerForceN: Vec3;
  totalFictitiousForceN: Vec3;
  aRelMS2: Vec3;
  aInertialMS2: Vec3;
  centrifugalPotentialJ: number;
  coriolisWorkRateW: number; // F_cor . v_R (always 0)
}

export function solveRotatingFrameKinematics(input: RotatingKinematicsInput): RotatingKinematicsResult {
  const m = Math.max(0.01, input.massKg);
  const alpha = input.alphaRadS2 ?? { x: 0, y: 0, z: 0 };
  const fReal = input.realForceN ?? { x: 0, y: 0, z: 0 };

  // Transport theorem for velocity: v_I = v_R + omega x r
  const vDragMS = crossVec3(input.omegaRadS, input.rM);
  const vInertialMS = addVec3(input.vRelMS, vDragMS);

  // Rotating frame inertial fictitious accelerations
  const omegaCrossOmegaCrossR = crossVec3(input.omegaRadS, vDragMS);
  const centrifugalAccelMS2 = scaleVec3(omegaCrossOmegaCrossR, -1);

  const omegaCrossVr = crossVec3(input.omegaRadS, input.vRelMS);
  const coriolisAccelMS2 = scaleVec3(omegaCrossVr, -2);

  const alphaCrossR = crossVec3(alpha, input.rM);
  const eulerAccelMS2 = scaleVec3(alphaCrossR, -1);

  const centrifugalForceN = scaleVec3(centrifugalAccelMS2, m);
  const coriolisForceN = scaleVec3(coriolisAccelMS2, m);
  const eulerForceN = scaleVec3(eulerAccelMS2, m);
  const totalFictitiousForceN = addVec3(addVec3(centrifugalForceN, coriolisForceN), eulerForceN);

  const aInertialMS2 = scaleVec3(fReal, 1 / m);
  const aRelMS2 = addVec3(
    aInertialMS2,
    addVec3(addVec3(centrifugalAccelMS2, coriolisAccelMS2), eulerAccelMS2),
  );

  // U_cf = -1/2 m |omega x r|^2
  const dragSpeedSq = dotVec3(vDragMS, vDragMS);
  const centrifugalPotentialJ = -0.5 * m * dragSpeedSq;

  // Coriolis force is strictly orthogonal to v_R => zero mechanical work rate in rotating frame
  const coriolisWorkRateW = dotVec3(coriolisForceN, input.vRelMS);

  return {
    vDragMS,
    vInertialMS,
    centrifugalAccelMS2,
    coriolisAccelMS2,
    eulerAccelMS2,
    centrifugalForceN,
    coriolisForceN,
    eulerForceN,
    totalFictitiousForceN,
    aRelMS2,
    aInertialMS2,
    centrifugalPotentialJ,
    coriolisWorkRateW,
  };
}

// ---------------------------------------------------------------------------
// 3. Rotating Platform / Turntable Puck Motion (22.11)
// ---------------------------------------------------------------------------

export interface PlatformMotionInput {
  massKg: number;
  omegaRadS: number; // Turntable spin rate (+CCW)
  r0M: number; // Launch radius on x'-axis at t=0
  vRad0MS: number; // Initial radial velocity in turntable frame
  vTan0MS: number; // Initial tangential velocity in turntable frame
  muStatic?: number; // Friction coefficient for slip threshold (coin on turntable)
  tS: number;
}

export interface PlatformPoint {
  tS: number;
  xInertialM: number;
  yInertialM: number;
  xRotM: number;
  yRotM: number;
}

export interface PlatformMotionResult {
  point: PlatformPoint;
  radiusM: number;
  vInertialXMS: number;
  vInertialYMS: number;
  vRotXMS: number;
  vRotYMS: number;
  speedRotMS: number;
  centrifugalForceN: { x: number; y: number; mag: number };
  coriolisForceN: { x: number; y: number; mag: number };
  centrifugalPotentialJ: number;
  slipCriticalOmegaRadS: number;
  coinSlips: boolean;
}

export function solveRotatingPlatformMotion(input: PlatformMotionInput): PlatformMotionResult {
  const m = Math.max(0.01, input.massKg);
  const mu = input.muStatic ?? 0.35;
  const g = STANDARD_G_M_S2;
  const w = input.omegaRadS;
  const t = Math.max(0, input.tS);

  // At t = 0 rotating frame aligns with inertial frame along +x at (r0, 0)
  const x0 = input.r0M;
  const y0 = 0;

  // Convert initial rotating-frame velocity to inertial velocity: v_I = v_R + omega x r0
  const vIx = input.vRad0MS;
  const vIy = input.vTan0MS + w * x0;

  // Frictionless inertial trajectory is strictly straight-line uniform motion
  const xI = x0 + vIx * t;
  const yI = y0 + vIy * t;

  // Transform inertial point into rotating turntable frame (rotated CCW by angle theta = w*t)
  const theta = w * t;
  const c = Math.cos(theta);
  const s = Math.sin(theta);
  const xRotM = xI * c + yI * s;
  const yRotM = -xI * s + yI * c;

  // Inertial velocity components expressed along instantaneous rotating axes
  const vIxRotBasis = vIx * c + vIy * s;
  const vIyRotBasis = -vIx * s + vIy * c;

  // v_R = v_I - omega x r_R (with omega = (0,0,w), omega x r_R = (-w*yR, w*xR))
  const vRotXMS = vIxRotBasis + w * yRotM;
  const vRotYMS = vIyRotBasis - w * xRotM;
  const speedRotMS = Math.hypot(vRotXMS, vRotYMS);
  const radiusM = Math.hypot(xRotM, yRotM);

  // Fictitious forces at current rotating-frame state
  const fCfX = m * w * w * xRotM;
  const fCfY = m * w * w * yRotM;
  const fCorX = 2 * m * w * vRotYMS;
  const fCorY = -2 * m * w * vRotXMS;

  const rRef = Math.max(0.05, Math.abs(input.r0M));
  const slipCriticalOmegaRadS = Math.sqrt((mu * g) / rRef);
  const coinSlips = Math.abs(w) > slipCriticalOmegaRadS;

  return {
    point: {
      tS: t,
      xInertialM: xI,
      yInertialM: yI,
      xRotM,
      yRotM,
    },
    radiusM,
    vInertialXMS: vIx,
    vInertialYMS: vIy,
    vRotXMS,
    vRotYMS,
    speedRotMS,
    centrifugalForceN: { x: fCfX, y: fCfY, mag: Math.hypot(fCfX, fCfY) },
    coriolisForceN: { x: fCorX, y: fCorY, mag: Math.hypot(fCorX, fCorY) },
    centrifugalPotentialJ: -0.5 * m * w * w * radiusM * radiusM,
    slipCriticalOmegaRadS,
    coinSlips,
  };
}

export function sampleRotatingPlatformTrajectory(
  input: Omit<PlatformMotionInput, 'tS'>,
  tMaxS: number,
  steps = 80,
): PlatformPoint[] {
  const n = Math.max(2, steps);
  const pts: PlatformPoint[] = [];
  for (let i = 0; i <= n; i += 1) {
    const tS = (i / n) * tMaxS;
    pts.push(solveRotatingPlatformMotion({ ...input, tS }).point);
  }
  return pts;
}

// ---------------------------------------------------------------------------
// 4. Terrestrial Applications: Plumb Deflection, Falling Body, Foucault & Winds (22.12 - 22.15)
// ---------------------------------------------------------------------------

export interface TerrestrialInput {
  latitudeDeg: number; // [-90, +90]
  dropHeightM?: number; // Default 100 m
  pendulumLengthM?: number; // Default 67 m (Panthéon pendulum)
  pressureGradientPaPerM?: number; // Default 0.002 Pa/m (2 hPa / 100 km)
  airDensityKgM3?: number; // Default 1.225 kg/m^3
  flowSpeedMS?: number; // Reference wind speed for Rossby number (optional)
  circulationScaleM?: number; // Default 1e6 m (1000 km)
  omegaEarthRadS?: number;
  radiusEarthM?: number;
  gravityMS2?: number;
}

export interface TerrestrialResult {
  latitudeDeg: number;
  hemisphere: 'Northern' | 'Southern' | 'Equatorial';
  // 22.12 Plumb-line & effective terrestrial gravity
  centrifugalEqMS2: number;
  gRadialInwardMS2: number;
  gTangentialEquatorwardMS2: number;
  gEffMS2: number;
  plumbDeflectionDeg: number;
  plumbDeflectionArcsec: number;
  // 22.13 Falling body eastward deflection
  fallTimeS: number;
  fallingEastDeflectionM: number;
  // 22.14 Foucault pendulum
  pendulumAngularFreqRadS: number;
  pendulumPeriodS: number;
  foucaultPrecessionRadS: number; // -omega * sin(lat)
  foucaultPrecessionDegPerHour: number;
  foucaultPeriodHours: number; // 2*pi / (omega * |sin(lat)|) / 3600
  // 22.15 Atmospheric & oceanic circulation
  coriolisParameterF: number; // f = 2 * omega * sin(lat)
  geostrophicWindMS: number;
  rossbyNumber: number;
  lowPressureRotation: 'CCW' | 'CW' | 'None (Equator)';
}

export function solveTerrestrialCoriolisAndFoucault(input: TerrestrialInput): TerrestrialResult {
  const latDeg = Math.max(-90, Math.min(90, input.latitudeDeg));
  const latRad = (latDeg * Math.PI) / 180;
  const sinLat = Math.sin(latRad);
  const cosLat = Math.cos(latRad);

  const w = input.omegaEarthRadS ?? EARTH_OMEGA_RAD_S;
  const R = input.radiusEarthM ?? EARTH_RADIUS_M;
  const g0 = input.gravityMS2 ?? STANDARD_G_M_S2;

  const h = Math.max(0.1, input.dropHeightM ?? 100);
  const L = Math.max(0.5, input.pendulumLengthM ?? 67);
  const dpDn = Math.max(0, input.pressureGradientPaPerM ?? 0.002);
  const rho = Math.max(0.1, input.airDensityKgM3 ?? 1.225);
  const scaleM = Math.max(1000, input.circulationScaleM ?? 1_000_000);

  const hemisphere: TerrestrialResult['hemisphere'] =
    Math.abs(latDeg) < 0.05 ? 'Equatorial' : latDeg > 0 ? 'Northern' : 'Southern';

  // 22.12 Centrifugal distortion of effective terrestrial gravity
  const centrifugalEqMS2 = w * w * R;
  const gRadialInwardMS2 = g0 - centrifugalEqMS2 * cosLat * cosLat;
  const gTangentialEquatorwardMS2 = centrifugalEqMS2 * cosLat * sinLat;
  const gEffMS2 = Math.hypot(gRadialInwardMS2, gTangentialEquatorwardMS2);
  const plumbDeflectionRad = Math.atan2(Math.abs(gTangentialEquatorwardMS2), gRadialInwardMS2);
  const plumbDeflectionDeg = (plumbDeflectionRad * 180) / Math.PI;
  const plumbDeflectionArcsec = plumbDeflectionDeg * 3600;

  // 22.13 Eastward deflection of freely falling body: dx_east = (1/3) * w * cos(lat) * sqrt(8 h^3 / g)
  const fallTimeS = Math.sqrt((2 * h) / g0);
  const fallingEastDeflectionM = (1 / 3) * w * cosLat * Math.sqrt((8 * h * h * h) / g0);

  // 22.14 Foucault pendulum
  const pendulumAngularFreqRadS = Math.sqrt(g0 / L);
  const pendulumPeriodS = (2 * Math.PI) / pendulumAngularFreqRadS;
  const foucaultPrecessionRadS = -w * sinLat;
  const foucaultPrecessionDegPerHour = ((foucaultPrecessionRadS * 180) / Math.PI) * 3600;
  const absSin = Math.abs(sinLat);
  const foucaultPeriodHours = absSin > 1e-6 ? (2 * Math.PI) / (w * absSin * 3600) : Infinity;

  // 22.15 Atmospheric & oceanic circulation
  const coriolisParameterF = 2 * w * sinLat;
  const absF = Math.abs(coriolisParameterF);
  const geostrophicWindMS = absF > 1e-8 ? dpDn / (rho * absF) : Infinity;
  const uRef = input.flowSpeedMS ?? (Number.isFinite(geostrophicWindMS) ? geostrophicWindMS : 15);
  const rossbyNumber = absF > 1e-8 ? uRef / (absF * scaleM) : Infinity;

  const lowPressureRotation: TerrestrialResult['lowPressureRotation'] =
    absSin < 1e-3 ? 'None (Equator)' : sinLat > 0 ? 'CCW' : 'CW';

  return {
    latitudeDeg: latDeg,
    hemisphere,
    centrifugalEqMS2,
    gRadialInwardMS2,
    gTangentialEquatorwardMS2,
    gEffMS2,
    plumbDeflectionDeg,
    plumbDeflectionArcsec,
    fallTimeS,
    fallingEastDeflectionM,
    pendulumAngularFreqRadS,
    pendulumPeriodS,
    foucaultPrecessionRadS,
    foucaultPrecessionDegPerHour,
    foucaultPeriodHours,
    coriolisParameterF,
    geostrophicWindMS,
    rossbyNumber,
    lowPressureRotation,
  };
}

export function sampleFoucaultRosette(
  latitudeDeg: number,
  pendulumLengthM: number,
  amplitudeM: number,
  hoursElapsed: number,
  steps = 160,
  visualPrecessionBoost = 1,
): { xEastM: number; yNorthM: number }[] {
  const res = solveTerrestrialCoriolisAndFoucault({
    latitudeDeg,
    pendulumLengthM,
  });
  const omega0 = res.pendulumAngularFreqRadS;
  const omegaP = res.foucaultPrecessionRadS * visualPrecessionBoost;
  const totalSec = hoursElapsed * 3600;
  const n = Math.max(10, steps);
  const pts: { xEastM: number; yNorthM: number }[] = [];
  for (let i = 0; i <= n; i += 1) {
    const t = (i / n) * totalSec;
    // Fast pendulum swing modulated by slow Foucault plane rotation
    const swing = amplitudeM * Math.cos(omega0 * t * 0.015);
    const phi = omegaP * t;
    pts.push({
      xEastM: swing * Math.cos(phi),
      yNorthM: swing * Math.sin(phi),
    });
  }
  return pts;
}
