import type { Vector2D } from '../../types/physics';
import { addVectors2D, fromPolar, toPolar } from './vectorMath';

export type PulseShape = 'rectangle' | 'triangle' | 'half-sine';

/**
 * Operational definition of force via acceleration of a standard body (m_s = 1 kg):
 * F = m_s * a_s
 */
export function standardForceMagnitude(mStdKg: number, aStdMs2: number): number {
  return mStdKg * aStdMs2;
}

/**
 * Operational inertial mass calibration (Section 5.1.1):
 * Equal applied force yields m_in = m_s * (a_s / a_in).
 */
export function calibrateInertialMass(
  mStdKg: number,
  aStdMs2: number,
  aUnknownMs2: number,
): number {
  if (Math.abs(aUnknownMs2) < 1e-9) return Infinity;
  return mStdKg * (aStdMs2 / aUnknownMs2);
}

/**
 * Vector addition of forces (Newton's superposition & Example 5.1 equilibrium).
 * Returns both net applied force and the equilibrant force F_eq = -F_net.
 */
export function netForceAndEquilibrium(
  forcesPolar: { magnitude: number; angleDeg: number }[],
): {
  vectors: Vector2D[];
  netVec: Vector2D;
  netMag: number;
  netAngleDeg: number;
  equilibrantVec: Vector2D;
  equilibrantMag: number;
  equilibrantAngleDeg: number;
} {
  const vectors = forcesPolar.map((f) => fromPolar(f.magnitude, f.angleDeg));
  const netVec = vectors.reduce<Vector2D>(
    (acc, v) => addVectors2D(acc, v),
    { x: 0, y: 0 },
  );
  const netPolar = toPolar(netVec);
  const equilibrantVec: Vector2D = { x: -netVec.x, y: -netVec.y };
  const eqPolar = toPolar(equilibrantVec);

  return {
    vectors,
    netVec,
    netMag: netPolar.magnitude,
    netAngleDeg: netPolar.angleDeg,
    equilibrantVec,
    equilibrantMag: eqPolar.magnitude,
    equilibrantAngleDeg: eqPolar.angleDeg,
  };
}

/**
 * Galilean frame transformation (Section 5.2):
 * Comparing an inertial frame (a_frame = 0) and a potentially accelerating frame.
 */
export function galileanFrameTransform(
  vObj: number,
  aObj: number,
  frameVel: number,
  frameAccel: number,
  mass: number,
): {
  vPrime: number;
  aPrime: number;
  apparentPseudoForce: number;
  isInertial: boolean;
} {
  const vPrime = vObj - frameVel;
  const aPrime = aObj - frameAccel;
  const apparentPseudoForce = Math.abs(frameAccel) < 1e-12 ? 0 : -mass * frameAccel;
  const isInertial = Math.abs(frameAccel) < 1e-6;
  return {
    vPrime,
    aPrime,
    apparentPseudoForce,
    isInertial,
  };
}

/**
 * Impulse-Momentum calculation for time-varying pulses on [0, duration] (Section 5.3):
 * I = ∫ F(t) dt = Δp = m (v_f - v_0).
 */
export function impulseMomentumStep(
  mass: number,
  v0: number,
  fPeak: number,
  duration: number,
  pulseShape: PulseShape,
  tNow: number,
): {
  impulseTotal: number;
  impulseAtT: number;
  forceAtT: number;
  fAvg: number;
  p0: number;
  pFinal: number;
  pAtT: number;
  vFinal: number;
  vAtT: number;
} {
  const T = Math.max(0.05, duration);
  const t = Math.max(0, tNow);
  const u = Math.min(1, t / T);

  let forceAtT = 0;
  let impulseTotal = 0;
  let impulseAtT = 0;

  if (pulseShape === 'rectangle') {
    forceAtT = t <= T ? fPeak : 0;
    impulseTotal = fPeak * T;
    impulseAtT = fPeak * T * u;
  } else if (pulseShape === 'triangle') {
    impulseTotal = 0.5 * fPeak * T;
    if (t > T) {
      forceAtT = 0;
      impulseAtT = impulseTotal;
    } else if (u <= 0.5) {
      forceAtT = fPeak * (2 * u);
      impulseAtT = fPeak * T * (u * u);
    } else {
      forceAtT = fPeak * (2 * (1 - u));
      impulseAtT = impulseTotal - fPeak * T * ((1 - u) * (1 - u));
    }
  } else {
    // half-sine: F(t) = fPeak * sin(pi * t / T) on [0, T]
    impulseTotal = (2 / Math.PI) * fPeak * T;
    if (t > T) {
      forceAtT = 0;
      impulseAtT = impulseTotal;
    } else {
      forceAtT = fPeak * Math.sin(Math.PI * u);
      impulseAtT = (fPeak * T / Math.PI) * (1 - Math.cos(Math.PI * u));
    }
  }

  const p0 = mass * v0;
  const pFinal = p0 + impulseTotal;
  const pAtT = p0 + impulseAtT;
  const vFinal = pFinal / mass;
  const vAtT = pAtT / mass;

  return {
    impulseTotal,
    impulseAtT,
    forceAtT,
    fAvg: impulseTotal / T,
    p0,
    pFinal,
    pAtT,
    vFinal,
    vAtT,
  };
}

/**
 * Constraint forces on a horizontal table (inclineDeg = 0) or tilted incline (Section 5.3).
 * Normal force adjusts dynamically to enforce no penetration into the surface (N >= 0).
 */
export function constraintForceAnalysis(
  mass: number,
  inclineDeg: number,
  appliedUpForce = 0,
  g = 9.8,
): {
  weight: number;
  normalMag: number;
  parallelForce: number;
  parallelAccel: number;
  liftOff: boolean;
} {
  const rad = (inclineDeg * Math.PI) / 180;
  const weight = mass * g;
  const rawNormal = weight * Math.cos(rad) - appliedUpForce * Math.cos(rad);
  const liftOff = rawNormal < 0;
  const normalMag = Math.max(0, rawNormal);
  const parallelForce = weight * Math.sin(rad);
  const parallelAccel = liftOff ? g * Math.sin(rad) : g * Math.sin(rad);
  return {
    weight,
    normalMag,
    parallelForce,
    parallelAccel,
    liftOff,
  };
}

/**
 * Kinetic wall pressure from elastic gas molecules reflecting off a wall (Section 5.3):
 * Each normal reflection flips momentum by Δp_x = 2 m v_x at rate v_x / (2 L).
 */
export function gasWallPressure(
  nMolecules: number,
  moleculeMass: number,
  speedX: number,
  wallArea: number,
  boxLength: number,
): {
  impulsePerBounce: number;
  collisionFreqPerMolecule: number;
  totalAvgForce: number;
  pressure: number;
} {
  const safeL = Math.max(0.05, boxLength);
  const safeA = Math.max(0.01, wallArea);
  const impulsePerBounce = 2 * moleculeMass * speedX;
  const collisionFreqPerMolecule = speedX / (2 * safeL);
  const totalAvgForce = nMolecules * impulsePerBounce * collisionFreqPerMolecule;
  const pressure = totalAvgForce / safeA;

  return {
    impulsePerBounce,
    collisionFreqPerMolecule,
    totalAvgForce,
    pressure,
  };
}

/**
 * Newton's Third Law interaction pair (Section 5.4):
 * F_{1,2} = -F_{2,1}, yielding opposite impulses and Δp_1 + Δp_2 = 0.
 */
export function thirdLawPair(
  m1: number,
  m2: number,
  forceOn1By2: number,
  duration = 1,
): {
  f12: number;
  f21: number;
  a1: number;
  a2: number;
  deltaP1: number;
  deltaP2: number;
  netDeltaP: number;
} {
  const f12 = forceOn1By2;
  const f21 = -forceOn1By2;
  const a1 = f12 / Math.max(0.05, m1);
  const a2 = f21 / Math.max(0.05, m2);
  const deltaP1 = f12 * duration;
  const deltaP2 = f21 * duration;

  return {
    f12,
    f21,
    a1,
    a2,
    deltaP1,
    deltaP2,
    netDeltaP: deltaP1 + deltaP2,
  };
}

/**
 * 1D Conservation of Linear Momentum for isolated two-body collisions/recoil (Section 5.7):
 * p_total = m1*v1i + m2*v2i = m1*v1f + m2*v2f, parameterized by coefficient of restitution e in [0, 1].
 */
export function momentumConservationCollision(
  m1: number,
  v1i: number,
  m2: number,
  v2i: number,
  restitution = 1,
): {
  pInitial: number;
  pFinal: number;
  v1f: number;
  v2f: number;
  deltaP1: number;
  deltaP2: number;
  keInitial: number;
  keFinal: number;
} {
  const safeM1 = Math.max(0.05, m1);
  const safeM2 = Math.max(0.05, m2);
  const e = Math.max(0, Math.min(1, restitution));
  const pInitial = safeM1 * v1i + safeM2 * v2i;
  const v1f = (safeM1 * v1i + safeM2 * v2i - safeM2 * e * (v1i - v2i)) / (safeM1 + safeM2);
  const v2f = (safeM1 * v1i + safeM2 * v2i + safeM1 * e * (v1i - v2i)) / (safeM1 + safeM2);
  const pFinal = safeM1 * v1f + safeM2 * v2f;
  return {
    pInitial,
    pFinal,
    v1f,
    v2f,
    deltaP1: safeM1 * (v1f - v1i),
    deltaP2: safeM2 * (v2f - v2i),
    keInitial: 0.5 * safeM1 * v1i * v1i + 0.5 * safeM2 * v2i * v2i,
    keFinal: 0.5 * safeM1 * v1f * v1f + 0.5 * safeM2 * v2f * v2f,
  };
}

/**
 * Inclined plane with static and kinetic friction (Sections 5.9, 5.10, 5.13).
 * Positive down-slope direction.
 */
export function inclineWithFriction(
  mass: number,
  inclineDeg: number,
  muS: number,
  muK: number,
  g = 9.8,
): {
  weight: number;
  normalMag: number;
  gravityDownSlope: number;
  maxStaticFriction: number;
  kineticFriction: number;
  isSliding: boolean;
  frictionMag: number;
  accelDownSlope: number;
} {
  const rad = (inclineDeg * Math.PI) / 180;
  const weight = mass * g;
  const normalMag = weight * Math.cos(rad);
  const gravityDownSlope = weight * Math.sin(rad);
  const maxStaticFriction = Math.max(0, muS) * normalMag;
  const kineticFriction = Math.max(0, muK) * normalMag;
  const isSliding = gravityDownSlope > maxStaticFriction + 1e-9;
  const frictionMag = isSliding ? kineticFriction : gravityDownSlope;
  const netDown = isSliding ? Math.max(0, gravityDownSlope - kineticFriction) : 0;
  return {
    weight,
    normalMag,
    gravityDownSlope,
    maxStaticFriction,
    kineticFriction,
    isSliding,
    frictionMag,
    accelDownSlope: netDown / Math.max(0.05, mass),
  };
}

/**
 * Coupled two-block system pulled/pushed horizontally on a rough surface (Section 5.12):
 * Drive force F pulls lead block m2 connected by rope (or pushing m1 -> m2) with kinetic friction muK.
 */
export function twoBodyCoupledSystem(
  m1: number,
  m2: number,
  driveForceN: number,
  muK = 0,
  g = 9.8,
): {
  totalMass: number;
  friction1: number;
  friction2: number;
  netForce: number;
  accel: number;
  internalForce: number;
} {
  const safeM1 = Math.max(0.1, m1);
  const safeM2 = Math.max(0.1, m2);
  const totalMass = safeM1 + safeM2;
  const friction1 = Math.max(0, muK) * safeM1 * g;
  const friction2 = Math.max(0, muK) * safeM2 * g;
  const totalFriction = friction1 + friction2;
  const moving = driveForceN > totalFriction;
  const netForce = moving ? driveForceN - totalFriction : 0;
  const accel = netForce / totalMass;
  // Tension in rope pulling trailing block m1 (or contact force pushing m1): T - f1 = m1 * a
  const internalForce = moving ? friction1 + safeM1 * accel : Math.min(driveForceN, friction1);

  return {
    totalMass,
    friction1,
    friction2,
    netForce,
    accel,
    internalForce,
  };
}

/**
 * Elevator apparent weight (Section 5.13): N = m (g + a_y).
 */
export function elevatorApparentWeight(
  mass: number,
  accelY: number,
  g = 9.8,
): {
  trueWeight: number;
  apparentWeight: number;
  scaleRatio: number;
} {
  const trueWeight = mass * g;
  const apparentWeight = Math.max(0, mass * (g + accelY));
  return {
    trueWeight,
    apparentWeight,
    scaleRatio: trueWeight > 1e-9 ? apparentWeight / trueWeight : 0,
  };
}
