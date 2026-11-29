import type { Vector2D, Vector3D } from '../../types/physics';

export interface PolarBasis {
  rHat: Vector2D;
  thetaHat: Vector2D;
}

export function polarUnitVectors(thetaRad: number): PolarBasis {
  const c = Math.cos(thetaRad);
  const s = Math.sin(thetaRad);
  return {
    rHat: { x: c, y: s },
    thetaHat: { x: -s, y: c },
  };
}

export function polarUnitVectorDerivatives(
  thetaRad: number,
  omega: number,
): { drHatDt: Vector2D; dThetaHatDt: Vector2D } {
  const { rHat, thetaHat } = polarUnitVectors(thetaRad);
  return {
    drHatDt: { x: omega * thetaHat.x, y: omega * thetaHat.y },
    dThetaHatDt: { x: -omega * rHat.x, y: -omega * rHat.y },
  };
}

export function chordVelocityApprox(
  radius: number,
  omega: number,
  deltaT: number,
): {
  deltaTheta: number;
  chordLength: number;
  chordSpeed: number;
  tangentSpeed: number;
  relativeDiffPct: number;
} {
  const dt = Math.max(1e-6, Math.abs(deltaT));
  const deltaTheta = Math.abs(omega) * dt;
  const chordLength = 2 * radius * Math.sin(deltaTheta / 2);
  const chordSpeed = chordLength / dt;
  const tangentSpeed = radius * Math.abs(omega);
  const relativeDiffPct =
    tangentSpeed > 1e-9 ? (Math.abs(tangentSpeed - chordSpeed) / tangentSpeed) * 100 : 0;
  return {
    deltaTheta,
    chordLength,
    chordSpeed,
    tangentSpeed,
    relativeDiffPct,
  };
}

export function ucmPeriodAndFrequency(
  radius: number,
  omega: number,
): {
  speed: number;
  period: number;
  frequency: number;
  radialAccel: number;
} {
  const w = Math.abs(omega);
  const speed = radius * w;
  const period = w > 1e-9 ? (2 * Math.PI) / w : Infinity;
  const frequency = w > 1e-9 ? w / (2 * Math.PI) : 0;
  const radialAccel = -radius * omega * omega;
  return { speed, period, frequency, radialAccel };
}

export interface AngularKinematicsState {
  t: number;
  theta: number;
  omega: number;
  alpha: number;
}

/**
 * Integrates alpha(t) = alpha0 + gamma * t cleanly from initial (theta0, omega0).
 */
export function angularKinematicsAtTime(
  theta0: number,
  omega0: number,
  alpha0: number,
  gamma: number,
  t: number,
): AngularKinematicsState {
  const alpha = alpha0 + gamma * t;
  const omega = omega0 + alpha0 * t + 0.5 * gamma * t * t;
  const theta = theta0 + omega0 * t + 0.5 * alpha0 * t * t + (1 / 6) * gamma * t * t * t;
  return { t, theta, omega, alpha };
}

export interface CircularMotionComponents {
  rVec: Vector2D;
  vVec: Vector2D;
  aRadialVec: Vector2D;
  aTangentialVec: Vector2D;
  aNetVec: Vector2D;
  speed: number;
  aRadialScalar: number;
  aTangentialScalar: number;
  aMag: number;
}

export function circularComponents(
  radius: number,
  theta: number,
  omega: number,
  alpha: number,
): CircularMotionComponents {
  const { rHat, thetaHat } = polarUnitVectors(theta);
  const vTheta = radius * omega;
  const aRadialScalar = -radius * omega * omega;
  const aTangentialScalar = radius * alpha;

  const rVec = { x: radius * rHat.x, y: radius * rHat.y };
  const vVec = { x: vTheta * thetaHat.x, y: vTheta * thetaHat.y };
  const aRadialVec = { x: aRadialScalar * rHat.x, y: aRadialScalar * rHat.y };
  const aTangentialVec = { x: aTangentialScalar * thetaHat.x, y: aTangentialScalar * thetaHat.y };
  const aNetVec = {
    x: aRadialVec.x + aTangentialVec.x,
    y: aRadialVec.y + aTangentialVec.y,
  };

  return {
    rVec,
    vVec,
    aRadialVec,
    aTangentialVec,
    aNetVec,
    speed: Math.abs(vTheta),
    aRadialScalar,
    aTangentialScalar,
    aMag: Math.hypot(aRadialScalar, aTangentialScalar),
  };
}

export function cross3D(a: Vector3D, b: Vector3D): Vector3D {
  return {
    x: a.y * b.z - a.z * b.y,
    y: a.z * b.x - a.x * b.z,
    z: a.x * b.y - a.y * b.x,
  };
}

export function rightHandCircular3D(
  radius: number,
  theta: number,
  omegaZ: number,
  alphaZ: number,
): {
  r3: Vector3D;
  omega3: Vector3D;
  alpha3: Vector3D;
  v3: Vector3D;
  aTangential3: Vector3D;
  aCentripetal3: Vector3D;
  aNet3: Vector3D;
} {
  const r3: Vector3D = { x: radius * Math.cos(theta), y: radius * Math.sin(theta), z: 0 };
  const omega3: Vector3D = { x: 0, y: 0, z: omegaZ };
  const alpha3: Vector3D = { x: 0, y: 0, z: alphaZ };
  const v3 = cross3D(omega3, r3);
  const aTangential3 = cross3D(alpha3, r3);
  const aCentripetal3 = cross3D(omega3, v3);
  const aNet3: Vector3D = {
    x: aTangential3.x + aCentripetal3.x,
    y: aTangential3.y + aCentripetal3.y,
    z: aTangential3.z + aCentripetal3.z,
  };
  return { r3, omega3, alpha3, v3, aTangential3, aCentripetal3, aNet3 };
}

export interface PolarKinematicsInput {
  r: number;
  rDot: number;
  rDDot: number;
  theta: number;
  thetaDot: number;
  thetaDDot: number;
}

export interface PolarKinematicsResult {
  rVec: Vector2D;
  vVec: Vector2D;
  vRadial: number;
  vTheta: number;
  speed: number;
  aRadialSecondDeriv: number;
  centripetalTerm: number;
  aRadialTotal: number;
  eulerTerm: number;
  coriolisTerm: number;
  aThetaTotal: number;
  aVec: Vector2D;
  aCoriolisVec: Vector2D;
  aCentripetalVec: Vector2D;
  aMag: number;
}

export function centralPolarKinematics(input: PolarKinematicsInput): PolarKinematicsResult {
  const { r, rDot, rDDot, theta, thetaDot, thetaDDot } = input;
  const { rHat, thetaHat } = polarUnitVectors(theta);

  const vRadial = rDot;
  const vTheta = r * thetaDot;
  const aRadialSecondDeriv = rDDot;
  const centripetalTerm = -r * thetaDot * thetaDot;
  const aRadialTotal = aRadialSecondDeriv + centripetalTerm;

  const eulerTerm = r * thetaDDot;
  const coriolisTerm = 2 * rDot * thetaDot;
  const aThetaTotal = eulerTerm + coriolisTerm;

  const rVec = { x: r * rHat.x, y: r * rHat.y };
  const vVec = {
    x: vRadial * rHat.x + vTheta * thetaHat.x,
    y: vRadial * rHat.y + vTheta * thetaHat.y,
  };
  const aVec = {
    x: aRadialTotal * rHat.x + aThetaTotal * thetaHat.x,
    y: aRadialTotal * rHat.y + aThetaTotal * thetaHat.y,
  };
  const aCoriolisVec = {
    x: coriolisTerm * thetaHat.x,
    y: coriolisTerm * thetaHat.y,
  };
  const aCentripetalVec = {
    x: centripetalTerm * rHat.x,
    y: centripetalTerm * rHat.y,
  };

  return {
    rVec,
    vVec,
    vRadial,
    vTheta,
    speed: Math.hypot(vRadial, vTheta),
    aRadialSecondDeriv,
    centripetalTerm,
    aRadialTotal,
    eulerTerm,
    coriolisTerm,
    aThetaTotal,
    aVec,
    aCoriolisVec,
    aCentripetalVec,
    aMag: Math.hypot(aRadialTotal, aThetaTotal),
  };
}

export function spiralStateAtTime(
  spiralType: 'linear' | 'exponential',
  r0: number,
  rate: number,
  omega: number,
  t: number,
): PolarKinematicsResult & { r: number; rDot: number; rDDot: number; theta: number } {
  const theta = omega * t;
  const r = spiralType === 'linear' ? r0 + rate * t : r0 * Math.exp(rate * t);
  const rDot = spiralType === 'linear' ? rate : rate * r;
  const rDDot = spiralType === 'linear' ? 0 : rate * rate * r;

  const res = centralPolarKinematics({
    r,
    rDot,
    rDDot,
    theta,
    thetaDot: omega,
    thetaDDot: 0,
  });

  return { ...res, r, rDot, rDDot, theta };
}

export type OrbitKind = 'Circular' | 'Elliptical' | 'Parabolic' | 'Hyperbolic (Scattering)';

export function orbitTypeFromEccentricity(e: number): OrbitKind {
  if (Math.abs(e) < 1e-4) return 'Circular';
  if (e < 1 - 1e-4) return 'Elliptical';
  if (Math.abs(e - 1) <= 1e-4) return 'Parabolic';
  return 'Hyperbolic (Scattering)';
}

export function conicOrbitRadius(eccentricity: number, semiLatusRectum: number, thetaRad: number): number {
  const denom = 1 + eccentricity * Math.cos(thetaRad);
  if (denom <= 0.04) return Infinity;
  return semiLatusRectum / denom;
}
