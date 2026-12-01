import type { Vector3D } from '../../types/physics';

export type RollingShapeId = 'solid-sphere' | 'disk' | 'spherical-shell' | 'ring';

export function rollingShapeFactor(shape: RollingShapeId): number {
  switch (shape) {
    case 'solid-sphere':
      return 0.4;
    case 'disk':
      return 0.5;
    case 'spherical-shell':
      return 2 / 3;
    case 'ring':
      return 1.0;
  }
}

export function generalRigidBodyKineticEnergy(
  mass: number,
  vCm: number,
  iCm: number,
  omega: number,
): {
  kTrans: number;
  kRot: number;
  kTotal: number;
  rotSharePct: number;
} {
  const kTrans = 0.5 * mass * vCm * vCm;
  const kRot = 0.5 * iCm * omega * omega;
  const kTotal = kTrans + kRot;
  const rotSharePct = kTotal > 1e-12 ? (kRot / kTotal) * 100 : 0;
  return { kTrans, kRot, kTotal, rotSharePct };
}

export function rollingInclineDynamics(
  shape: RollingShapeId,
  mass: number,
  radius: number,
  inclineDeg: number,
  muStatic: number,
  g = 9.81,
): {
  shapeFactor: number;
  aPureRoll: number;
  requiredFriction: number;
  maxStaticFriction: number;
  muCritical: number;
  isPureRolling: boolean;
  aCmActual: number;
  alphaActual: number;
  kRotFraction: number;
} {
  const theta = (inclineDeg * Math.PI) / 180;
  const sinT = Math.sin(theta);
  const cosT = Math.cos(theta);
  const c = rollingShapeFactor(shape);

  const aPureRoll = (g * sinT) / (1 + c);
  const requiredFriction = (c / (1 + c)) * mass * g * sinT;
  const maxStaticFriction = muStatic * mass * g * cosT;
  const muCritical = (c / (1 + c)) * Math.tan(theta);
  const isPureRolling = muStatic >= muCritical - 1e-9;

  let aCmActual = aPureRoll;
  let alphaActual = radius > 1e-9 ? aPureRoll / radius : 0;
  if (!isPureRolling) {
    // Slipping down incline with kinetic friction ~ maxStaticFriction
    aCmActual = Math.max(0, g * (sinT - muStatic * cosT));
    const iCm = c * mass * radius * radius;
    alphaActual = iCm > 1e-9 ? (maxStaticFriction * radius) / iCm : 0;
  }

  return {
    shapeFactor: c,
    aPureRoll,
    requiredFriction,
    maxStaticFriction,
    muCritical,
    isPureRolling,
    aCmActual,
    alphaActual,
    kRotFraction: c / (1 + c),
  };
}

export function physicalPendulumPeriod(
  iPivot: number,
  mass: number,
  dPivotToCm: number,
  g = 9.81,
): {
  omegaN: number;
  period: number;
  equivalentLength: number;
} {
  const denom = mass * g * Math.abs(dPivotToCm);
  if (iPivot <= 1e-12 || denom <= 1e-12) {
    return { omegaN: 0, period: Infinity, equivalentLength: Infinity };
  }
  const omegaN = Math.sqrt(denom / iPivot);
  const period = (2 * Math.PI) / omegaN;
  const equivalentLength = iPivot / (mass * Math.abs(dPivotToCm));
  return { omegaN, period, equivalentLength };
}

export function uniformRodPhysicalPendulum(
  mass: number,
  length: number,
  dPivotToCm: number,
  g = 9.81,
): {
  iPivot: number;
  kCm: number;
  omegaN: number;
  period: number;
  equivalentLength: number;
  conjugateD: number;
  minPeriodD: number;
  minPeriod: number;
} {
  const iCm = (1 / 12) * mass * length * length;
  const kCm = length / Math.sqrt(12);
  const d = Math.max(0.01, Math.abs(dPivotToCm));
  const iPivot = iCm + mass * d * d;
  const base = physicalPendulumPeriod(iPivot, mass, d, g);
  const conjugateD = (kCm * kCm) / d;
  const minPeriodD = kCm;
  const minPeriod = physicalPendulumPeriod(iCm + mass * minPeriodD * minPeriodD, mass, minPeriodD, g).period;

  return {
    iPivot,
    kCm,
    ...base,
    conjugateD,
    minPeriodD,
    minPeriod,
  };
}

export function compoundPendulumRodPlusBob(
  rodMass: number,
  rodLength: number,
  bobMass: number,
  bobRadius: number,
  pivotFromTop: number,
  g = 9.81,
): {
  totalMass: number;
  dCmSystem: number;
  iPivot: number;
  period: number;
  equivalentLength: number;
} {
  const totalMass = rodMass + bobMass;
  const dRod = 0.5 * rodLength - pivotFromTop;
  const dBob = rodLength - pivotFromTop;
  const dCmSystem = totalMass > 1e-9 ? (rodMass * dRod + bobMass * dBob) / totalMass : 0;

  const iRodPivot = (1 / 12) * rodMass * rodLength * rodLength + rodMass * dRod * dRod;
  const iBobPivot = 0.4 * bobMass * bobRadius * bobRadius + bobMass * dBob * dBob;
  const iPivot = iRodPivot + iBobPivot;

  const res = physicalPendulumPeriod(iPivot, totalMass, Math.abs(dCmSystem), g);
  return {
    totalMass,
    dCmSystem,
    iPivot,
    period: res.period,
    equivalentLength: res.equivalentLength,
  };
}

export function torsionalPendulumDynamics(
  iRotor: number,
  kappa: number,
): {
  omegaN: number;
  frequencyHz: number;
  period: number;
} {
  if (iRotor <= 1e-12 || kappa <= 0) {
    return { omegaN: 0, frequencyHz: 0, period: Infinity };
  }
  const omegaN = Math.sqrt(kappa / iRotor);
  const frequencyHz = omegaN / (2 * Math.PI);
  const period = (2 * Math.PI) / omegaN;
  return { omegaN, frequencyHz, period };
}

export function gyroscopePrecession(
  mass: number,
  pivotOffsetD: number,
  spinInertiaIs: number,
  spinOmegaS: number,
  tiltDeg = 60,
  g = 9.81,
): {
  torqueMag: number;
  spinAngularMomentum: number;
  omegaPrecession: number;
  precessionPeriod: number;
  minStableSpinOmega: number;
  isSleepingStable: boolean;
} {
  const theta = (tiltDeg * Math.PI) / 180;
  const torqueMag = mass * g * pivotOffsetD * Math.sin(theta);
  const spinAngularMomentum = spinInertiaIs * Math.abs(spinOmegaS);
  const omegaPrecession =
    spinAngularMomentum > 1e-9 ? (mass * g * pivotOffsetD) / spinAngularMomentum : 0;
  const precessionPeriod = omegaPrecession > 1e-9 ? (2 * Math.PI) / omegaPrecession : Infinity;

  // Approximate transverse inertia I1 ~ Is * 0.75 + M d^2 for sleeping-top stability criterion L_s^2 >= 4 M g d I1
  const iTransverse = 0.75 * spinInertiaIs + mass * pivotOffsetD * pivotOffsetD;
  const minStableSpinOmega =
    spinInertiaIs > 1e-9 ? Math.sqrt(4 * mass * g * pivotOffsetD * iTransverse) / spinInertiaIs : Infinity;
  const isSleepingStable = Math.abs(spinOmegaS) >= minStableSpinOmega;

  return {
    torqueMag,
    spinAngularMomentum,
    omegaPrecession,
    precessionPeriod,
    minStableSpinOmega,
    isSleepingStable,
  };
}

export function symmetricTopNutationCurve(
  mass: number,
  pivotD: number,
  iSpin: number,
  iTransverse: number,
  spinOmega: number,
  theta0Deg: number,
  nutationAmpDeg: number,
  t: number,
  g = 9.81,
): {
  thetaDeg: number;
  phiRad: number;
  omegaPrecessionAvg: number;
  omegaNutation: number;
} {
  const omegaP = iSpin * spinOmega > 1e-6 ? (mass * g * pivotD) / (iSpin * spinOmega) : 0;
  const omegaNut = iTransverse > 1e-6 ? (iSpin * Math.abs(spinOmega)) / iTransverse : 0;
  const thetaDeg = theta0Deg + nutationAmpDeg * (1 - Math.cos(omegaNut * t));
  const phiRad = omegaP * t - (omegaP / Math.max(0.5, omegaNut)) * Math.sin(omegaNut * t);

  return {
    thetaDeg,
    phiRad,
    omegaPrecessionAvg: omegaP,
    omegaNutation: omegaNut,
  };
}

export function eulerEquationsDerivatives(
  omega: Vector3D,
  inertiaPrincipal: Vector3D, // (I1, I2, I3)
  torqueBody: Vector3D = { x: 0, y: 0, z: 0 },
): Vector3D {
  const { x: I1, y: I2, z: I3 } = inertiaPrincipal;
  const { x: w1, y: w2, z: w3 } = omega;
  return {
    x: (torqueBody.x + (I2 - I3) * w2 * w3) / Math.max(1e-6, I1),
    y: (torqueBody.y + (I3 - I1) * w3 * w1) / Math.max(1e-6, I2),
    z: (torqueBody.z + (I1 - I2) * w1 * w2) / Math.max(1e-6, I3),
  };
}

export function stepEulerRK4(
  omega: Vector3D,
  inertiaPrincipal: Vector3D,
  dt: number,
  torqueBody: Vector3D = { x: 0, y: 0, z: 0 },
): Vector3D {
  const k1 = eulerEquationsDerivatives(omega, inertiaPrincipal, torqueBody);
  const k2 = eulerEquationsDerivatives(
    {
      x: omega.x + 0.5 * dt * k1.x,
      y: omega.y + 0.5 * dt * k1.y,
      z: omega.z + 0.5 * dt * k1.z,
    },
    inertiaPrincipal,
    torqueBody,
  );
  const k3 = eulerEquationsDerivatives(
    {
      x: omega.x + 0.5 * dt * k2.x,
      y: omega.y + 0.5 * dt * k2.y,
      z: omega.z + 0.5 * dt * k2.z,
    },
    inertiaPrincipal,
    torqueBody,
  );
  const k4 = eulerEquationsDerivatives(
    {
      x: omega.x + dt * k3.x,
      y: omega.y + dt * k3.y,
      z: omega.z + dt * k3.z,
    },
    inertiaPrincipal,
    torqueBody,
  );
  return {
    x: omega.x + (dt / 6) * (k1.x + 2 * k2.x + 2 * k3.x + k4.x),
    y: omega.y + (dt / 6) * (k1.y + 2 * k2.y + 2 * k3.y + k4.y),
    z: omega.z + (dt / 6) * (k1.z + 2 * k2.z + 2 * k3.z + k4.z),
  };
}

export function simulateTorqueFreeEuler(
  omega0: Vector3D,
  inertiaPrincipal: Vector3D,
  duration: number,
  dt = 0.01,
): {
  samples: { t: number; omega: Vector3D; kineticEnergy: number; lSquared: number }[];
  finalOmega: Vector3D;
  kineticEnergy: number;
  lSquared: number;
} {
  const nSteps = Math.max(1, Math.round(duration / dt));
  const stepDt = duration / nSteps;
  let w = { ...omega0 };
  const samples: { t: number; omega: Vector3D; kineticEnergy: number; lSquared: number }[] = [];

  const calcInvariants = (vec: Vector3D) => {
    const kineticEnergy =
      0.5 *
      (inertiaPrincipal.x * vec.x * vec.x +
        inertiaPrincipal.y * vec.y * vec.y +
        inertiaPrincipal.z * vec.z * vec.z);
    const l1 = inertiaPrincipal.x * vec.x;
    const l2 = inertiaPrincipal.y * vec.y;
    const l3 = inertiaPrincipal.z * vec.z;
    const lSquared = l1 * l1 + l2 * l2 + l3 * l3;
    return { kineticEnergy, lSquared };
  };

  const initInv = calcInvariants(w);
  samples.push({ t: 0, omega: { ...w }, ...initInv });

  for (let i = 1; i <= nSteps; i++) {
    w = stepEulerRK4(w, inertiaPrincipal, stepDt);
    const inv = calcInvariants(w);
    samples.push({ t: i * stepDt, omega: { ...w }, ...inv });
  }

  const last = samples[samples.length - 1];
  return {
    samples,
    finalOmega: last.omega,
    kineticEnergy: last.kineticEnergy,
    lSquared: last.lSquared,
  };
}

export function intermediateAxisGrowthRate(
  inertiaPrincipal: Vector3D, // I1 < I2 < I3
  omega0: number,
): {
  isIntermediateUnstable: boolean;
  growthRateSigma: number;
  doublingTime: number;
} {
  const { x: I1, y: I2, z: I3 } = inertiaPrincipal;
  const prod = ((I2 - I1) * (I3 - I2)) / Math.max(1e-9, I1 * I3);
  if (prod <= 0) {
    return { isIntermediateUnstable: false, growthRateSigma: 0, doublingTime: Infinity };
  }
  const growthRateSigma = Math.abs(omega0) * Math.sqrt(prod);
  const doublingTime = growthRateSigma > 1e-9 ? Math.LN2 / growthRateSigma : Infinity;
  return { isIntermediateUnstable: true, growthRateSigma, doublingTime };
}
