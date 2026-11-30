export const GRAVITY_G = 9.8;
export const UNIVERSAL_G = 6.6743e-11;

/**
 * 6.1 Newton's Law of Universal Gravitation:
 * F = G * m1 * m2 / r^2, field g_1 = G * m1 / r^2
 */
export function universalGravitation(
  m1Kg: number,
  m2Kg: number,
  distanceM: number,
  G = UNIVERSAL_G,
): { forceMag: number; fieldAtM2: number } {
  const safeR = Math.max(1e-6, distanceM);
  const forceMag = (G * m1Kg * m2Kg) / (safeR * safeR);
  const fieldAtM2 = (G * m1Kg) / (safeR * safeR);
  return { forceMag, fieldAtM2 };
}

/**
 * 6.2 Weight and normal reaction on a tilted surface or accelerating vertical platform.
 */
export function weightAndNormalOnSurface(
  massKg: number,
  inclineDeg = 0,
  verticalAccelMs2 = 0,
  extraPerpLoadN = 0,
  g = GRAVITY_G,
): {
  weight: number;
  effectiveG: number;
  normalMag: number;
  isContactLost: boolean;
} {
  const rad = (inclineDeg * Math.PI) / 180;
  const weight = massKg * g;
  const effectiveG = g + verticalAccelMs2;
  const rawNormal = massKg * effectiveG * Math.cos(rad) + extraPerpLoadN;
  const isContactLost = rawNormal <= 0;
  return {
    weight,
    effectiveG,
    normalMag: Math.max(0, rawNormal),
    isContactLost,
  };
}

/**
 * 6.3 Equilibrium tension in two angled cables supporting a hanging mass:
 * T1 cos(alpha) = T2 cos(beta)
 * T1 sin(alpha) + T2 sin(beta) = m g
 */
export function hangingTwoAngleTension(
  massKg: number,
  leftAngleDeg: number,
  rightAngleDeg: number,
  g = GRAVITY_G,
): {
  weight: number;
  tLeft: number;
  tRight: number;
  tLeftX: number;
  tLeftY: number;
  tRightX: number;
  tRightY: number;
} {
  const weight = massKg * g;
  const a = (Math.max(1, Math.min(89, leftAngleDeg)) * Math.PI) / 180;
  const b = (Math.max(1, Math.min(89, rightAngleDeg)) * Math.PI) / 180;
  const denom = Math.sin(a + b);
  const tLeft = (weight * Math.cos(b)) / denom;
  const tRight = (weight * Math.cos(a)) / denom;
  return {
    weight,
    tLeft,
    tRight,
    tLeftX: -tLeft * Math.cos(a),
    tLeftY: tLeft * Math.sin(a),
    tRightX: tRight * Math.cos(b),
    tRightY: tRight * Math.sin(b),
  };
}

/**
 * 6.4 Spring force and Hooke's law: F_s = -k * dx, U_s = 0.5 * k * dx^2
 */
export function hookesLawForce(
  springConstantNm: number,
  displacementM: number,
): {
  restoringForce: number;
  magnitude: number;
  potentialEnergy: number;
} {
  const k = Math.max(0, springConstantNm);
  const restoringForce = -k * displacementM;
  return {
    restoringForce,
    magnitude: Math.abs(restoringForce),
    potentialEnergy: 0.5 * k * displacementM * displacementM,
  };
}

/**
 * 6.5 - 6.7 Unified Friction Analysis (Static, Kinetic, Rolling):
 * Evaluates a body pulled horizontally by appliedForceN on a rough flat surface.
 */
export function frictionForceAnalysis(
  massKg: number,
  appliedForceN: number,
  muS: number,
  muK: number,
  muR: number,
  mode: 'sliding' | 'rolling' = 'sliding',
  g = GRAVITY_G,
): {
  normalMag: number;
  maxStaticFriction: number;
  kineticFriction: number;
  rollingFriction: number;
  activeFrictionMag: number;
  activeFrictionSigned: number;
  netForce: number;
  accel: number;
  regime: 'static-hold' | 'impending-slip' | 'kinetic-sliding' | 'rolling';
} {
  const safeM = Math.max(0.05, massKg);
  const normalMag = safeM * g;
  const maxStaticFriction = Math.max(0, muS) * normalMag;
  const kineticFriction = Math.max(0, muK) * normalMag;
  const rollingFriction = Math.max(0, muR) * normalMag;
  const dir = appliedForceN >= 0 ? 1 : -1;
  const absF = Math.abs(appliedForceN);

  if (mode === 'rolling') {
    const moving = absF > rollingFriction + 1e-9;
    const activeFrictionMag = moving ? rollingFriction : absF;
    const netForce = moving ? dir * (absF - rollingFriction) : 0;
    return {
      normalMag,
      maxStaticFriction,
      kineticFriction,
      rollingFriction,
      activeFrictionMag,
      activeFrictionSigned: -dir * activeFrictionMag,
      netForce,
      accel: netForce / safeM,
      regime: 'rolling',
    };
  }

  if (absF < maxStaticFriction - 1e-9) {
    return {
      normalMag,
      maxStaticFriction,
      kineticFriction,
      rollingFriction,
      activeFrictionMag: absF,
      activeFrictionSigned: -appliedForceN,
      netForce: 0,
      accel: 0,
      regime: 'static-hold',
    };
  }

  if (Math.abs(absF - maxStaticFriction) <= 1e-9) {
    return {
      normalMag,
      maxStaticFriction,
      kineticFriction,
      rollingFriction,
      activeFrictionMag: maxStaticFriction,
      activeFrictionSigned: -dir * maxStaticFriction,
      netForce: 0,
      accel: 0,
      regime: 'impending-slip',
    };
  }

  const netForce = dir * Math.max(0, absF - kineticFriction);
  return {
    normalMag,
    maxStaticFriction,
    kineticFriction,
    rollingFriction,
    activeFrictionMag: kineticFriction,
    activeFrictionSigned: -dir * kineticFriction,
    netForce,
    accel: netForce / safeM,
    regime: 'kinetic-sliding',
  };
}

/**
 * 6.8, 6.9 & 6.11 Linear fluid drag: m dv/dt = m g - b v (downward positive, v0 = 0 default).
 */
export function linearDragStep(
  massKg: number,
  bCoeff: number,
  tSec: number,
  v0Ms = 0,
  g = GRAVITY_G,
): {
  terminalVelocity: number;
  timeConstant: number;
  velocity: number;
  distance: number;
  dragForce: number;
  accel: number;
} {
  const safeM = Math.max(0.05, massKg);
  const safeB = Math.max(1e-4, bCoeff);
  const t = Math.max(0, tSec);
  const terminalVelocity = (safeM * g) / safeB;
  const timeConstant = safeM / safeB;
  const expFactor = Math.exp(-t / timeConstant);
  const velocity = terminalVelocity + (v0Ms - terminalVelocity) * expFactor;
  const distance = terminalVelocity * t + timeConstant * (v0Ms - terminalVelocity) * (1 - expFactor);
  const dragForce = safeB * velocity;
  const accel = g - dragForce / safeM;
  return {
    terminalVelocity,
    timeConstant,
    velocity,
    distance,
    dragForce,
    accel,
  };
}

/**
 * 6.8, 6.10 & 6.11 Quadratic fluid drag: m dv/dt = m g - c v^2 (starting from rest v0 = 0).
 */
export function quadraticDragStep(
  massKg: number,
  cCoeff: number,
  tSec: number,
  g = GRAVITY_G,
): {
  terminalVelocity: number;
  characteristicTime: number;
  velocity: number;
  distance: number;
  dragForce: number;
  accel: number;
} {
  const safeM = Math.max(0.05, massKg);
  const safeC = Math.max(1e-5, cCoeff);
  const t = Math.max(0, tSec);
  const terminalVelocity = Math.sqrt((safeM * g) / safeC);
  const characteristicTime = terminalVelocity / g;
  const u = t / characteristicTime;
  const velocity = terminalVelocity * Math.tanh(u);
  // Numerically stable ln(cosh(u)) = |u| + ln(1 + exp(-2|u|)) - ln(2)
  const lnCoshU = u + Math.log1p(Math.exp(-2 * u)) - Math.LN2;
  const distance = ((terminalVelocity * terminalVelocity) / g) * lnCoshU;
  const dragForce = safeC * velocity * velocity;
  const sech = 1 / Math.cosh(u);
  const accel = g * sech * sech;
  return {
    terminalVelocity,
    characteristicTime,
    velocity,
    distance,
    dragForce,
    accel,
  };
}

/**
 * 6.12 Inclined-plane dynamics with optional external up-slope pull and static/kinetic friction.
 * Positive direction is down the incline.
 */
export function inclinedPlaneDynamics(
  massKg: number,
  inclineDeg: number,
  muS: number,
  muK: number,
  appliedUpSlopeN = 0,
  g = GRAVITY_G,
): {
  weight: number;
  normalMag: number;
  gravityDownSlope: number;
  drivingDownSlope: number;
  maxStaticFriction: number;
  kineticFriction: number;
  state: 'static-equilibrium' | 'sliding-down' | 'sliding-up';
  frictionDownSlope: number;
  accelDownSlope: number;
} {
  const safeM = Math.max(0.05, massKg);
  const rad = (inclineDeg * Math.PI) / 180;
  const weight = safeM * g;
  const normalMag = weight * Math.cos(rad);
  const gravityDownSlope = weight * Math.sin(rad);
  const drivingDownSlope = gravityDownSlope - appliedUpSlopeN;
  const maxStaticFriction = Math.max(0, muS) * normalMag;
  const kineticFriction = Math.max(0, muK) * normalMag;

  if (Math.abs(drivingDownSlope) <= maxStaticFriction + 1e-9) {
    return {
      weight,
      normalMag,
      gravityDownSlope,
      drivingDownSlope,
      maxStaticFriction,
      kineticFriction,
      state: 'static-equilibrium',
      frictionDownSlope: -drivingDownSlope,
      accelDownSlope: 0,
    };
  }

  if (drivingDownSlope > 0) {
    const netDown = drivingDownSlope - kineticFriction;
    return {
      weight,
      normalMag,
      gravityDownSlope,
      drivingDownSlope,
      maxStaticFriction,
      kineticFriction,
      state: 'sliding-down',
      frictionDownSlope: -kineticFriction,
      accelDownSlope: netDown / safeM,
    };
  }

  const netDown = drivingDownSlope + kineticFriction;
  return {
    weight,
    normalMag,
    gravityDownSlope,
    drivingDownSlope,
    maxStaticFriction,
    kineticFriction,
    state: 'sliding-up',
    frictionDownSlope: kineticFriction,
    accelDownSlope: netDown / safeM,
  };
}

/**
 * 6.13 Connected bodies (half-Atwood: m1 on rough incline connected over pulley to hanging m2).
 * Positive acceleration means m2 descends and m1 moves up the incline.
 */
export function halfAtwoodConnectedBodies(
  mInclineKg: number,
  mHangingKg: number,
  inclineDeg: number,
  muS: number,
  muK: number,
  g = GRAVITY_G,
): {
  normalMag: number;
  maxStaticFriction: number;
  kineticFriction: number;
  netDriveNoFriction: number;
  isMoving: boolean;
  direction: 'm2-down' | 'm1-down' | 'equilibrium';
  accelMag: number;
  tension: number;
} {
  const m1 = Math.max(0.1, mInclineKg);
  const m2 = Math.max(0.1, mHangingKg);
  const rad = (inclineDeg * Math.PI) / 180;
  const normalMag = m1 * g * Math.cos(rad);
  const maxStaticFriction = Math.max(0, muS) * normalMag;
  const kineticFriction = Math.max(0, muK) * normalMag;
  const w1Slope = m1 * g * Math.sin(rad);
  const w2 = m2 * g;
  const netDriveNoFriction = w2 - w1Slope;

  if (Math.abs(netDriveNoFriction) <= maxStaticFriction + 1e-9) {
    return {
      normalMag,
      maxStaticFriction,
      kineticFriction,
      netDriveNoFriction,
      isMoving: false,
      direction: 'equilibrium',
      accelMag: 0,
      tension: w2,
    };
  }

  if (netDriveNoFriction > 0) {
    const accelMag = Math.max(0, netDriveNoFriction - kineticFriction) / (m1 + m2);
    const tension = m2 * (g - accelMag);
    return {
      normalMag,
      maxStaticFriction,
      kineticFriction,
      netDriveNoFriction,
      isMoving: true,
      direction: 'm2-down',
      accelMag,
      tension,
    };
  }

  const accelMag = Math.max(0, -netDriveNoFriction - kineticFriction) / (m1 + m2);
  const tension = m2 * (g + accelMag);
  return {
    normalMag,
    maxStaticFriction,
    kineticFriction,
    netDriveNoFriction,
    isMoving: true,
    direction: 'm1-down',
    accelMag,
    tension,
  };
}

/**
 * 6.14 Mechanical advantage of an n-strand ideal or real pulley system.
 */
export function pulleyMechanicalAdvantage(
  loadMassKg: number,
  supportingStrands: number,
  efficiency = 1,
  g = GRAVITY_G,
): {
  loadWeight: number;
  idealEffort: number;
  actualEffort: number;
  ima: number;
  ama: number;
} {
  const n = Math.max(1, Math.round(supportingStrands));
  const eff = Math.max(0.1, Math.min(1, efficiency));
  const loadWeight = loadMassKg * g;
  const idealEffort = loadWeight / n;
  const actualEffort = idealEffort / eff;
  return {
    loadWeight,
    idealEffort,
    actualEffort,
    ima: n,
    ama: n * eff,
  };
}

/**
 * 6.15 Ideal Atwood Machine: two masses m1 and m2 over a light frictionless pulley.
 * Positive accel means m2 moves downward and m1 moves upward.
 */
export function atwoodMachine(
  m1Kg: number,
  m2Kg: number,
  g = GRAVITY_G,
): {
  accel: number;
  tension: number;
  netGravityDiff: number;
} {
  const m1 = Math.max(0.1, m1Kg);
  const m2 = Math.max(0.1, m2Kg);
  const accel = ((m2 - m1) * g) / (m1 + m2);
  const tension = (2 * m1 * m2 * g) / (m1 + m2);
  return {
    accel,
    tension,
    netGravityDiff: (m2 - m1) * g,
  };
}

/**
 * 6.16 & 6.17 Motion on curved surfaces and contact/constraint forces:
 * Supports hill crest, valley dip, vertical loop top, and frictionless banked curve.
 */
export function curvedSurfaceDynamics(
  massKg: number,
  speedMs: number,
  radiusM: number,
  geometry: 'hill-crest' | 'valley-dip' | 'loop-top' | 'banked-curve',
  bankAngleDeg = 25,
  g = GRAVITY_G,
): {
  weight: number;
  centripetalRequired: number;
  normalMag: number;
  criticalSpeed: number;
  isContactLost: boolean;
  netForceMag: number;
  contactRatioToWeight: number;
} {
  const m = Math.max(0.1, massKg);
  const R = Math.max(0.5, radiusM);
  const v = Math.max(0, speedMs);
  const weight = m * g;
  const centripetalRequired = (m * v * v) / R;

  if (geometry === 'hill-crest') {
    const rawN = weight - centripetalRequired;
    const isContactLost = rawN <= 0;
    const normalMag = Math.max(0, rawN);
    return {
      weight,
      centripetalRequired,
      normalMag,
      criticalSpeed: Math.sqrt(g * R),
      isContactLost,
      netForceMag: isContactLost ? weight : centripetalRequired,
      contactRatioToWeight: normalMag / weight,
    };
  }

  if (geometry === 'valley-dip') {
    const normalMag = weight + centripetalRequired;
    return {
      weight,
      centripetalRequired,
      normalMag,
      criticalSpeed: Infinity,
      isContactLost: false,
      netForceMag: centripetalRequired,
      contactRatioToWeight: normalMag / weight,
    };
  }

  if (geometry === 'loop-top') {
    const rawN = centripetalRequired - weight;
    const isContactLost = rawN < 0;
    const normalMag = Math.max(0, rawN);
    return {
      weight,
      centripetalRequired,
      normalMag,
      criticalSpeed: Math.sqrt(g * R),
      isContactLost,
      netForceMag: weight + normalMag,
      contactRatioToWeight: normalMag / weight,
    };
  }

  // banked-curve (frictionless ideal banking speed v_ideal = sqrt(g R tan theta))
  const rad = (Math.max(1, Math.min(80, bankAngleDeg)) * Math.PI) / 180;
  const idealSpeed = Math.sqrt(g * R * Math.tan(rad));
  const normalMag = weight / Math.cos(rad);
  return {
    weight,
    centripetalRequired,
    normalMag,
    criticalSpeed: idealSpeed,
    isContactLost: false,
    netForceMag: normalMag * Math.sin(rad),
    contactRatioToWeight: normalMag / weight,
  };
}
