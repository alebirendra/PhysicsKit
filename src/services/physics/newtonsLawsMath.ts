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
