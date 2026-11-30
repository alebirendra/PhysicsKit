export interface ConstantAngularAccelResult {
  theta: number;
  omega: number;
  alpha: number;
  revolutions: number;
  deltaTheta: number;
  isSpeedingUp: boolean;
  isSlowingDown: boolean;
  reversesDirection: boolean;
  tTurn: number | null;
  thetaTurn: number | null;
}

export function constantAngularAccelState(
  theta0Rad: number,
  omega0RadS: number,
  alphaRadS2: number,
  tSec: number,
): ConstantAngularAccelResult {
  const t = Math.max(0, tSec);
  const deltaTheta = omega0RadS * t + 0.5 * alphaRadS2 * t * t;
  const theta = theta0Rad + deltaTheta;
  const omega = omega0RadS + alphaRadS2 * t;
  const product = omega * alphaRadS2;
  const reversesDirection = omega0RadS * alphaRadS2 < -1e-9;
  const tTurn = reversesDirection ? -omega0RadS / alphaRadS2 : null;
  const thetaTurn =
    tTurn !== null ? theta0Rad + omega0RadS * tTurn + 0.5 * alphaRadS2 * tTurn * tTurn : null;

  return {
    theta,
    omega,
    alpha: alphaRadS2,
    revolutions: theta / (2 * Math.PI),
    deltaTheta,
    isSpeedingUp: product > 1e-9,
    isSlowingDown: product < -1e-9,
    reversesDirection,
    tTurn,
    thetaTurn,
  };
}

export interface VariableAlphaResult {
  theta: number;
  omega: number;
  alpha: number;
  revolutions: number;
}

/**
 * Integrates alpha(t) = alpha0 + jerk * t with theta(0) = 0, omega(0) = omega0.
 */
export function variableAlphaKinematicsStep(
  omega0RadS: number,
  alpha0RadS2: number,
  jerkRadS3: number,
  tSec: number,
): VariableAlphaResult {
  const t = Math.max(0, tSec);
  const alpha = alpha0RadS2 + jerkRadS3 * t;
  const omega = omega0RadS + alpha0RadS2 * t + 0.5 * jerkRadS3 * t * t;
  const theta = omega0RadS * t + 0.5 * alpha0RadS2 * t * t + (1 / 6) * jerkRadS3 * t * t * t;
  return {
    theta,
    omega,
    alpha,
    revolutions: theta / (2 * Math.PI),
  };
}

export interface RigidPointKinematicsResult {
  r: number;
  vt: number;
  at: number;
  ac: number;
  aTotal: number;
  accelAngleFromRadialDeg: number;
}

export function pointKinematicsOnRigidBody(
  rMeters: number,
  omegaRadS: number,
  alphaRadS2: number,
): RigidPointKinematicsResult {
  const r = Math.max(0, rMeters);
  const vt = r * omegaRadS;
  const at = r * alphaRadS2;
  const ac = r * omegaRadS * omegaRadS;
  const aTotal = Math.hypot(at, ac);
  const accelAngleFromRadialDeg =
    aTotal > 1e-9 ? (Math.atan2(Math.abs(at), ac) * 180) / Math.PI : 0;

  return {
    r,
    vt,
    at,
    ac,
    aTotal,
    accelAngleFromRadialDeg,
  };
}

export interface GearCouplingResult {
  vRim: number;
  omega2: number;
  alpha2: number;
  speedRatio: number;
  mechanicalAdvantage: number;
}

/**
 * Fixed-axis coupling via non-slipping teeth (meshing = opposite sign) or open belt (same sign).
 */
export function gearTrainCoupling(
  r1Meters: number,
  omega1RadS: number,
  alpha1RadS2: number,
  r2Meters: number,
  coupling: 'meshing' | 'belt' = 'meshing',
): GearCouplingResult {
  const r1 = Math.max(0.05, r1Meters);
  const r2 = Math.max(0.05, r2Meters);
  const sign = coupling === 'meshing' ? -1 : 1;
  const ratio = r1 / r2;
  const omega2 = sign * ratio * omega1RadS;
  const alpha2 = sign * ratio * alpha1RadS2;
  return {
    vRim: r1 * omega1RadS,
    omega2,
    alpha2,
    speedRatio: ratio,
    mechanicalAdvantage: r2 / r1,
  };
}

export interface RimVelocitySample {
  vx: number;
  vy: number;
  speed: number;
}

export interface RollingWheelResult {
  vCm: number;
  omega: number;
  omegaR: number;
  vTop: number;
  vAxle: number;
  vBottom: number;
  vSlip: number;
  isPureRolling: boolean;
  slipStatus: 'pure-rolling' | 'skidding-forward' | 'spinning-out';
  sampleRimVelocity: (phiClockwiseFromTopRad: number) => RimVelocitySample;
}

/**
 * Wheel of radius R rolling rightward (vCm) with clockwise angular speed omega (rad/s).
 * phi = 0 is top, phi = pi/2 is front (+x), phi = pi is bottom contact, phi = 3pi/2 is rear (-x).
 */
export function rollingWheelKinematics(
  radiusM: number,
  vCmMs: number,
  omegaCwRadS: number,
): RollingWheelResult {
  const R = Math.max(0.05, radiusM);
  const omegaR = omegaCwRadS * R;
  const vSlip = vCmMs - omegaR;
  const eps = 0.03;
  const isPureRolling = Math.abs(vSlip) <= eps;
  const slipStatus: RollingWheelResult['slipStatus'] = isPureRolling
    ? 'pure-rolling'
    : vSlip > 0
      ? 'skidding-forward'
      : 'spinning-out';

  const sampleRimVelocity = (phi: number): RimVelocitySample => {
    const vx = vCmMs + omegaR * Math.cos(phi);
    const vy = -omegaR * Math.sin(phi);
    return {
      vx,
      vy,
      speed: Math.hypot(vx, vy),
    };
  };

  return {
    vCm: vCmMs,
    omega: omegaCwRadS,
    omegaR,
    vTop: vCmMs + omegaR,
    vAxle: vCmMs,
    vBottom: vSlip,
    vSlip,
    isPureRolling,
    slipStatus,
    sampleRimVelocity,
  };
}

export interface RollingWithSlippingResult {
  tStar: number;
  vStar: number;
  omegaStar: number;
  vCm: number;
  omega: number;
  omegaR: number;
  xCm: number;
  thetaCw: number;
  vSlip: number;
  frictionDir: -1 | 0 | 1;
  isSlipping: boolean;
}

/**
 * Models a uniform disk/hoop (I = c * M * R^2, default c = 0.5) transitioning from initial
 * slipping (v0 != omega0 * R) under kinetic friction muK * g into pure rolling at t = tStar.
 */
export function rollingWithSlippingEvolution(
  radiusM: number,
  v0Ms: number,
  omega0CwRadS: number,
  muK: number,
  gMs2: number,
  tSec: number,
  inertiaFactorC = 0.5,
): RollingWithSlippingResult {
  const R = Math.max(0.05, radiusM);
  const c = Math.max(0.1, inertiaFactorC);
  const mu = Math.max(0.01, muK);
  const g = Math.max(0.1, gMs2);
  const t = Math.max(0, tSec);

  const slip0 = v0Ms - omega0CwRadS * R;
  const vStar = (v0Ms + c * omega0CwRadS * R) / (1 + c);
  const omegaStar = vStar / R;

  if (Math.abs(slip0) < 1e-6) {
    return {
      tStar: 0,
      vStar,
      omegaStar,
      vCm: v0Ms,
      omega: omega0CwRadS,
      omegaR: omega0CwRadS * R,
      xCm: v0Ms * t,
      thetaCw: omega0CwRadS * t,
      vSlip: 0,
      frictionDir: 0,
      isSlipping: false,
    };
  }

  // Friction opposes relative motion of contact point (slip0 > 0 => backward friction = -1)
  const frictionDir: -1 | 1 = slip0 > 0 ? -1 : 1;
  const aCm = frictionDir * mu * g;
  const alphaCw = (-frictionDir * mu * g) / (c * R);
  const tStar = Math.abs(slip0) / ((1 + 1 / c) * mu * g);

  if (t <= tStar) {
    const vCm = v0Ms + aCm * t;
    const omega = omega0CwRadS + alphaCw * t;
    const xCm = v0Ms * t + 0.5 * aCm * t * t;
    const thetaCw = omega0CwRadS * t + 0.5 * alphaCw * t * t;
    return {
      tStar,
      vStar,
      omegaStar,
      vCm,
      omega,
      omegaR: omega * R,
      xCm,
      thetaCw,
      vSlip: vCm - omega * R,
      frictionDir,
      isSlipping: true,
    };
  }

  const dtRoll = t - tStar;
  const xStar = v0Ms * tStar + 0.5 * aCm * tStar * tStar;
  const thetaStar = omega0CwRadS * tStar + 0.5 * alphaCw * tStar * tStar;
  return {
    tStar,
    vStar,
    omegaStar,
    vCm: vStar,
    omega: omegaStar,
    omegaR: vStar,
    xCm: xStar + vStar * dtRoll,
    thetaCw: thetaStar + omegaStar * dtRoll,
    vSlip: 0,
    frictionDir: 0,
    isSlipping: false,
  };
}

export interface RelativeRotationResult {
  thetaA: number;
  thetaB: number;
  deltaThetaRel: number;
  wrappedRelDeg: number;
  omegaRelBtoA: number;
  synodicPeriodSec: number | null;
  vPointLab: number;
  vPointInFrameA: number;
}

export function relativeRotationalState(
  omegaARadS: number,
  omegaBRadS: number,
  radiusMeters: number,
  tSec: number,
): RelativeRotationResult {
  const t = Math.max(0, tSec);
  const r = Math.max(0, radiusMeters);
  const thetaA = omegaARadS * t;
  const thetaB = omegaBRadS * t;
  const omegaRelBtoA = omegaBRadS - omegaARadS;
  const deltaThetaRel = omegaRelBtoA * t;
  const rawDeg = ((deltaThetaRel * 180) / Math.PI) % 360;
  const wrappedRelDeg = rawDeg < 0 ? rawDeg + 360 : rawDeg;
  const synodicPeriodSec =
    Math.abs(omegaRelBtoA) > 1e-6 ? (2 * Math.PI) / Math.abs(omegaRelBtoA) : null;

  return {
    thetaA,
    thetaB,
    deltaThetaRel,
    wrappedRelDeg,
    omegaRelBtoA,
    synodicPeriodSec,
    vPointLab: r * omegaBRadS,
    vPointInFrameA: r * omegaRelBtoA,
  };
}
