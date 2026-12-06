export interface Vec3 {
  x: number;
  y: number;
  z: number;
}

export interface Quat {
  w: number;
  x: number;
  y: number;
  z: number;
}

export type EulerConvention = 'ZXZ' | 'ZYX';

export interface AttitudeComparisonResult {
  convention: EulerConvention;
  phiDeg: number;
  thetaDeg: number;
  psiDeg: number;
  quaternion: Quat;
  rotMatrix: [
    [number, number, number],
    [number, number, number],
    [number, number, number],
  ];
  orthogonalityError: number;
  determinant: number;
  gimbalConditionNumber: number;
  gimbalNearSingular: boolean;
  slerpTrajectory: Array<{ t: number; q: Quat; angleDeg: number }>;
  eulerVsSlerpDeviationDeg: number;
}

export type TorqueFreePreset = 'asymmetric-dzhanibekov' | 'prolate-precession' | 'oblate-precession' | 'stable-minor';

export interface TorqueFreeStatePoint {
  t: number;
  wx: number;
  wy: number;
  wz: number;
  q: Quat;
  kineticEnergy: number;
  angularMomentumMag: number;
  bodyAxisZ: Vec3;
}

export interface TorqueFreeSimulationResult {
  I1: number;
  I2: number;
  I3: number;
  initialEnergy: number;
  initialAngularMomentum: number;
  energyDriftPct: number;
  angMomDriftPct: number;
  isIntermediateAxisDominant: boolean;
  analyticalBodyPrecessionRate: number | null;
  analyticalSpacePrecessionRate: number | null;
  samples: TorqueFreeStatePoint[];
  polhodePoints: Array<{ wx: number; wy: number; wz: number }>;
}

export type HeavyTopPreset = 'steady-precession' | 'looping-nutation' | 'cuspidal-drop' | 'fast-gyro';

export interface HeavyTopSample {
  t: number;
  phi: number;
  theta: number;
  psi: number;
  phiDot: number;
  thetaDot: number;
  tipX: number;
  tipY: number;
  tipZ: number;
  energy: number;
}

export interface HeavyTopResult {
  uMin: number;
  uMax: number;
  effectiveEnergyPrime: number;
  pPhi: number;
  pPsi: number;
  slowPrecessionRate: number;
  fastPrecessionRate: number | null;
  nutationFreqApprox: number;
  gyroscopicStabilityParam: number;
  potentialCurve: Array<{ u: number; uEff: number }>;
  samples: HeavyTopSample[];
}

export type AerospaceMode = 'euler-stability-damping' | 'reaction-wheel-slew' | 'gravity-gradient';

export interface StabilityDampingResult {
  I1: number;
  I2: number;
  I3: number;
  spinAxis: '1' | '2' | '3';
  eigenvalueSquared: number;
  linearlyStable: boolean;
  energyRuleStableWithDamping: boolean;
  samples: Array<{
    t: number;
    w1: number;
    w2: number;
    w3: number;
    nutationAngleDeg: number;
    energyRatio: number;
  }>;
}

export interface AerospaceControlResult {
  mode: AerospaceMode;
  targetAngleDeg: number;
  settlingTimeS: number;
  peakWheelTorque: number;
  momentumConservationError: number;
  samples: Array<{
    t: number;
    attitudeDeg: number;
    bodyRateDegS: number;
    wheelMomentum: number;
    torqueCmd: number;
  }>;
}

function degToRad(deg: number): number {
  return (deg * Math.PI) / 180;
}

export function normalizeQuat(q: Quat): Quat {
  const n = Math.hypot(q.w, q.x, q.y, q.z);
  if (n < 1e-12) return { w: 1, x: 0, y: 0, z: 0 };
  return { w: q.w / n, x: q.x / n, y: q.y / n, z: q.z / n };
}

export function multiplyQuat(a: Quat, b: Quat): Quat {
  return {
    w: a.w * b.w - a.x * b.x - a.y * b.y - a.z * b.z,
    x: a.w * b.x + a.x * b.w + a.y * b.z - a.z * b.y,
    y: a.w * b.y - a.x * b.z + a.y * b.w + a.z * b.x,
    z: a.w * b.z + a.x * b.y - a.y * b.x + a.z * b.w,
  };
}

export function quatFromAxisAngle(axis: Vec3, angleRad: number): Quat {
  const norm = Math.hypot(axis.x, axis.y, axis.z) || 1;
  const half = angleRad * 0.5;
  const s = Math.sin(half) / norm;
  return normalizeQuat({
    w: Math.cos(half),
    x: axis.x * s,
    y: axis.y * s,
    z: axis.z * s,
  });
}

export function quatToRotationMatrix(qIn: Quat): [
  [number, number, number],
  [number, number, number],
  [number, number, number],
] {
  const q = normalizeQuat(qIn);
  const { w, x, y, z } = q;
  return [
    [1 - 2 * (y * y + z * z), 2 * (x * y - w * z), 2 * (x * z + w * y)],
    [2 * (x * y + w * z), 1 - 2 * (x * x + z * z), 2 * (y * z - w * x)],
    [2 * (x * z - w * y), 2 * (y * z + w * x), 1 - 2 * (x * x + y * y)],
  ];
}

export function rotateVecByQuat(qIn: Quat, v: Vec3): Vec3 {
  const R = quatToRotationMatrix(qIn);
  return {
    x: R[0][0] * v.x + R[0][1] * v.y + R[0][2] * v.z,
    y: R[1][0] * v.x + R[1][1] * v.y + R[1][2] * v.z,
    z: R[2][0] * v.x + R[2][1] * v.y + R[2][2] * v.z,
  };
}

export function eulerToQuat(
  convention: EulerConvention,
  phiDeg: number,
  thetaDeg: number,
  psiDeg: number,
): Quat {
  const a1 = degToRad(phiDeg);
  const a2 = degToRad(thetaDeg);
  const a3 = degToRad(psiDeg);
  if (convention === 'ZXZ') {
    const q1 = quatFromAxisAngle({ x: 0, y: 0, z: 1 }, a1);
    const q2 = quatFromAxisAngle({ x: 1, y: 0, z: 0 }, a2);
    const q3 = quatFromAxisAngle({ x: 0, y: 0, z: 1 }, a3);
    return normalizeQuat(multiplyQuat(multiplyQuat(q1, q2), q3));
  }
  // ZYX aerospace yaw(phi) -> pitch(theta) -> roll(psi)
  const qz = quatFromAxisAngle({ x: 0, y: 0, z: 1 }, a1);
  const qy = quatFromAxisAngle({ x: 0, y: 1, z: 0 }, a2);
  const qx = quatFromAxisAngle({ x: 1, y: 0, z: 0 }, a3);
  return normalizeQuat(multiplyQuat(multiplyQuat(qz, qy), qx));
}

export function slerpQuat(qA: Quat, qB: Quat, t: number): Quat {
  let a = normalizeQuat(qA);
  let b = normalizeQuat(qB);
  let dot = a.w * b.w + a.x * b.x + a.y * b.y + a.z * b.z;
  if (dot < 0) {
    b = { w: -b.w, x: -b.x, y: -b.y, z: -b.z };
    dot = -dot;
  }
  dot = Math.min(1, Math.max(-1, dot));
  if (dot > 0.9995) {
    return normalizeQuat({
      w: a.w + t * (b.w - a.w),
      x: a.x + t * (b.x - a.x),
      y: a.y + t * (b.y - a.y),
      z: a.z + t * (b.z - a.z),
    });
  }
  const theta0 = Math.acos(dot);
  const sin0 = Math.sin(theta0);
  const wA = Math.sin((1 - t) * theta0) / sin0;
  const wB = Math.sin(t * theta0) / sin0;
  return normalizeQuat({
    w: wA * a.w + wB * b.w,
    x: wA * a.x + wB * b.x,
    y: wA * a.y + wB * b.y,
    z: wA * a.z + wB * b.z,
  });
}

export function matrixDet3(m: number[][]): number {
  return (
    m[0][0] * (m[1][1] * m[2][2] - m[1][2] * m[2][1]) -
    m[0][1] * (m[1][0] * m[2][2] - m[1][2] * m[2][0]) +
    m[0][2] * (m[1][0] * m[2][1] - m[1][1] * m[2][0])
  );
}

export function analyzeAttitudeKinematics(params: {
  convention: EulerConvention;
  phiDeg: number;
  thetaDeg: number;
  psiDeg: number;
}): AttitudeComparisonResult {
  const { convention, phiDeg, thetaDeg, psiDeg } = params;
  const qTarget = eulerToQuat(convention, phiDeg, thetaDeg, psiDeg);
  const R = quatToRotationMatrix(qTarget);

  // R^T R - I Frobenius norm
  let orthoErrSq = 0;
  for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 3; j++) {
      const dot = R[0][i] * R[0][j] + R[1][i] * R[1][j] + R[2][i] * R[2][j];
      const expected = i === j ? 1 : 0;
      orthoErrSq += (dot - expected) ** 2;
    }
  }
  const orthogonalityError = Math.sqrt(orthoErrSq);
  const determinant = matrixDet3(R);

  // Gimbal lock sensitivity indicator:
  // For ZXZ, sin(theta) vanishes at theta = 0 or 180 deg.
  // For ZYX, cos(theta) vanishes at pitch theta = +-90 deg.
  const thetaRad = degToRad(thetaDeg);
  const singularityFactor =
    convention === 'ZXZ' ? Math.abs(Math.sin(thetaRad)) : Math.abs(Math.cos(thetaRad));
  const gimbalConditionNumber = 1 / Math.max(1e-3, singularityFactor);
  const gimbalNearSingular = singularityFactor < 0.14;

  const qIdentity: Quat = { w: 1, x: 0, y: 0, z: 0 };
  const slerpTrajectory: Array<{ t: number; q: Quat; angleDeg: number }> = [];
  let maxDeviation = 0;
  const steps = 24;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const qs = slerpQuat(qIdentity, qTarget, t);
    const qe = eulerToQuat(convention, phiDeg * t, thetaDeg * t, psiDeg * t);
    const dot = Math.min(1, Math.abs(qs.w * qe.w + qs.x * qe.x + qs.y * qe.y + qs.z * qe.z));
    const diffDeg = ((2 * Math.acos(dot)) * 180) / Math.PI;
    if (diffDeg > maxDeviation) maxDeviation = diffDeg;
    const angleDeg = ((2 * Math.acos(Math.min(1, Math.abs(qs.w)))) * 180) / Math.PI;
    slerpTrajectory.push({ t, q: qs, angleDeg });
  }

  return {
    convention,
    phiDeg,
    thetaDeg,
    psiDeg,
    quaternion: qTarget,
    rotMatrix: R,
    orthogonalityError,
    determinant,
    gimbalConditionNumber,
    gimbalNearSingular,
    slerpTrajectory,
    eulerVsSlerpDeviationDeg: maxDeviation,
  };
}

export function simulateTorqueFreeBody(params: {
  I1: number;
  I2: number;
  I3: number;
  w0: Vec3;
  totalTime?: number;
  dt?: number;
}): TorqueFreeSimulationResult {
  const I1 = Math.max(0.2, params.I1);
  const I2 = Math.max(0.2, params.I2);
  const I3 = Math.max(0.2, params.I3);
  const totalTime = params.totalTime ?? 10;
  const dt = params.dt ?? 0.01;
  const steps = Math.max(20, Math.round(totalTime / dt));

  let w: Vec3 = { ...params.w0 };
  let q: Quat = { w: 1, x: 0, y: 0, z: 0 };

  const energyOf = (vel: Vec3) => 0.5 * (I1 * vel.x ** 2 + I2 * vel.y ** 2 + I3 * vel.z ** 2);
  const angMomOf = (vel: Vec3) => Math.hypot(I1 * vel.x, I2 * vel.y, I3 * vel.z);

  const initialEnergy = energyOf(w);
  const initialAngularMomentum = angMomOf(w);

  const deriv = (vel: Vec3, quat: Quat): { dw: Vec3; dq: Quat } => {
    const dw: Vec3 = {
      x: ((I2 - I3) * vel.y * vel.z) / I1,
      y: ((I3 - I1) * vel.z * vel.x) / I2,
      z: ((I1 - I2) * vel.x * vel.y) / I3,
    };
    const omegaQ: Quat = { w: 0, x: vel.x, y: vel.y, z: vel.z };
    const prod = multiplyQuat(quat, omegaQ);
    const dq: Quat = {
      w: 0.5 * prod.w,
      x: 0.5 * prod.x,
      y: 0.5 * prod.y,
      z: 0.5 * prod.z,
    };
    return { dw, dq };
  };

  const samples: TorqueFreeStatePoint[] = [];
  const polhodePoints: Array<{ wx: number; wy: number; wz: number }> = [];
  let maxEnergyDrift = 0;
  let maxAngMomDrift = 0;

  for (let i = 0; i <= steps; i++) {
    const t = i * dt;
    const ke = energyOf(w);
    const lMag = angMomOf(w);
    if (initialEnergy > 1e-10) {
      maxEnergyDrift = Math.max(maxEnergyDrift, (Math.abs(ke - initialEnergy) / initialEnergy) * 100);
    }
    if (initialAngularMomentum > 1e-10) {
      maxAngMomDrift = Math.max(
        maxAngMomDrift,
        (Math.abs(lMag - initialAngularMomentum) / initialAngularMomentum) * 100,
      );
    }

    if (i % 2 === 0) {
      const zWorld = rotateVecByQuat(q, { x: 0, y: 0, z: 1 });
      samples.push({
        t,
        wx: w.x,
        wy: w.y,
        wz: w.z,
        q,
        kineticEnergy: ke,
        angularMomentumMag: lMag,
        bodyAxisZ: zWorld,
      });
      polhodePoints.push({ wx: w.x, wy: w.y, wz: w.z });
    }

    if (i === steps) break;

    const k1 = deriv(w, q);
    const w2 = { x: w.x + 0.5 * dt * k1.dw.x, y: w.y + 0.5 * dt * k1.dw.y, z: w.z + 0.5 * dt * k1.dw.z };
    const q2 = { w: q.w + 0.5 * dt * k1.dq.w, x: q.x + 0.5 * dt * k1.dq.x, y: q.y + 0.5 * dt * k1.dq.y, z: q.z + 0.5 * dt * k1.dq.z };
    const k2 = deriv(w2, q2);

    const w3 = { x: w.x + 0.5 * dt * k2.dw.x, y: w.y + 0.5 * dt * k2.dw.y, z: w.z + 0.5 * dt * k2.dw.z };
    const q3 = { w: q.w + 0.5 * dt * k2.dq.w, x: q.x + 0.5 * dt * k2.dq.x, y: q.y + 0.5 * dt * k2.dq.y, z: q.z + 0.5 * dt * k2.dq.z };
    const k3 = deriv(w3, q3);

    const w4 = { x: w.x + dt * k3.dw.x, y: w.y + dt * k3.dw.y, z: w.z + dt * k3.dw.z };
    const q4 = { w: q.w + dt * k3.dq.w, x: q.x + dt * k3.dq.x, y: q.y + dt * k3.dq.y, z: q.z + dt * k3.dq.z };
    const k4 = deriv(w4, q4);

    w = {
      x: w.x + (dt / 6) * (k1.dw.x + 2 * k2.dw.x + 2 * k3.dw.x + k4.dw.x),
      y: w.y + (dt / 6) * (k1.dw.y + 2 * k2.dw.y + 2 * k3.dw.y + k4.dw.y),
      z: w.z + (dt / 6) * (k1.dw.z + 2 * k2.dw.z + 2 * k3.dw.z + k4.dw.z),
    };
    q = normalizeQuat({
      w: q.w + (dt / 6) * (k1.dq.w + 2 * k2.dq.w + 2 * k3.dq.w + k4.dq.w),
      x: q.x + (dt / 6) * (k1.dq.x + 2 * k2.dq.x + 2 * k3.dq.x + k4.dq.x),
      y: q.y + (dt / 6) * (k1.dq.y + 2 * k2.dq.y + 2 * k3.dq.y + k4.dq.y),
      z: q.z + (dt / 6) * (k1.dq.z + 2 * k2.dq.z + 2 * k3.dq.z + k4.dq.z),
    });
  }

  const sorted = [
    { id: 1, val: I1, w: Math.abs(params.w0.x) },
    { id: 2, val: I2, w: Math.abs(params.w0.y) },
    { id: 3, val: I3, w: Math.abs(params.w0.z) },
  ].sort((a, b) => a.val - b.val);
  const dominant = [...sorted].sort((a, b) => b.w - a.w)[0];
  const isIntermediateAxisDominant =
    sorted[0].val < sorted[1].val - 1e-4 &&
    sorted[1].val < sorted[2].val - 1e-4 &&
    dominant.id === sorted[1].id;

  const symmetric = Math.abs(I1 - I2) < 1e-4;
  const analyticalBodyPrecessionRate = symmetric ? ((I3 - I1) / I1) * params.w0.z : null;
  const analyticalSpacePrecessionRate = symmetric ? initialAngularMomentum / I1 : null;

  return {
    I1,
    I2,
    I3,
    initialEnergy,
    initialAngularMomentum,
    energyDriftPct: maxEnergyDrift,
    angMomDriftPct: maxAngMomDrift,
    isIntermediateAxisDominant,
    analyticalBodyPrecessionRate,
    analyticalSpacePrecessionRate,
    samples,
    polhodePoints,
  };
}

export function simulateHeavyTop(params: {
  I1: number;
  I3: number;
  mgl: number;
  spinRatePsiDot: number;
  theta0Deg: number;
  phiDot0: number;
  thetaDot0?: number;
  totalTime?: number;
  dt?: number;
}): HeavyTopResult {
  const I1 = Math.max(0.2, params.I1);
  const I3 = Math.max(0.2, params.I3);
  const mgl = Math.max(0.2, params.mgl);
  const theta0 = degToRad(Math.max(5, Math.min(135, params.theta0Deg)));
  const thetaDot0 = params.thetaDot0 ?? 0;
  const phiDot0 = params.phiDot0;

  // Constant body-3 spin w3 = psiDot + phiDot * cos(theta)
  const w3 = params.spinRatePsiDot + phiDot0 * Math.cos(theta0);
  const pPsi = I3 * w3;
  const pPhi = I1 * phiDot0 * Math.sin(theta0) ** 2 + pPsi * Math.cos(theta0);

  const u0 = Math.cos(theta0);
  const uEffAt = (u: number): number => {
    const sin2 = Math.max(1e-5, 1 - u * u);
    const num = pPhi - pPsi * u;
    return (num * num) / (2 * I1 * sin2) + mgl * u;
  };

  // Reduced energy E' = 1/2 I1 thetaDot^2 + U_eff(u)
  const effectiveEnergyPrime = 0.5 * I1 * thetaDot0 * thetaDot0 + uEffAt(u0);

  const potentialCurve: Array<{ u: number; uEff: number }> = [];
  for (let k = -94; k <= 94; k += 2) {
    const u = k / 100;
    potentialCurve.push({ u, uEff: uEffAt(u) });
  }

  // Locate turning points uMin <= u0 <= uMax where U_eff(u) <= E' accurately via bisection
  let uMin = u0;
  let uMax = u0;
  const epsE = 1e-9;
  const scanN = 2000;
  const stepScan = 1.99 / scanN;

  // Walk downward from u0 to find lower turning point uMin
  let uPrev = u0;
  for (let u = u0 - stepScan; u >= -0.995; u -= stepScan) {
    if (uEffAt(u) > effectiveEnergyPrime + epsE) {
      let lo = u;
      let hi = uPrev;
      for (let it = 0; it < 36; it++) {
        const mid = 0.5 * (lo + hi);
        if (uEffAt(mid) <= effectiveEnergyPrime + epsE) {
          hi = mid;
        } else {
          lo = mid;
        }
      }
      uMin = hi;
      break;
    }
    uPrev = u;
    uMin = u;
  }

  // Walk upward from u0 to find upper turning point uMax
  uPrev = u0;
  for (let u = u0 + stepScan; u <= 0.995; u += stepScan) {
    if (uEffAt(u) > effectiveEnergyPrime + epsE) {
      let lo = uPrev;
      let hi = u;
      for (let it = 0; it < 36; it++) {
        const mid = 0.5 * (lo + hi);
        if (uEffAt(mid) <= effectiveEnergyPrime + epsE) {
          lo = mid;
        } else {
          hi = mid;
        }
      }
      uMax = lo;
      break;
    }
    uPrev = u;
    uMax = u;
  }

  // Integrate Euler angles (phi, theta, thetaDot, psi) via RK4
  let phi = 0;
  let theta = theta0;
  let thetaDot = thetaDot0;
  let psi = 0;
  const totalTime = params.totalTime ?? 8;
  const dt = params.dt ?? 0.004;
  const steps = Math.max(40, Math.round(totalTime / dt));

  const rhs = (th: number, thDot: number) => {
    const s = Math.sin(th);
    const c = Math.cos(th);
    const safeSin = Math.abs(s) < 1e-4 ? (s >= 0 ? 1e-4 : -1e-4) : s;
    const sin2 = safeSin * safeSin;
    const phiDot = (pPhi - pPsi * c) / (I1 * sin2);
    const psiDot = w3 - phiDot * c;
    const num = pPhi - pPsi * c;
    const thetaDDot =
      (num * (pPhi * c - pPsi)) / (I1 * I1 * sin2 * safeSin) + (mgl * safeSin) / I1;
    return { phiDot, psiDot, thetaDDot };
  };

  const samples: HeavyTopSample[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = i * dt;
    const { phiDot } = rhs(theta, thetaDot);
    const tipX = Math.sin(theta) * Math.sin(phi);
    const tipY = -Math.sin(theta) * Math.cos(phi);
    const tipZ = Math.cos(theta);
    const energy = 0.5 * I1 * thetaDot * thetaDot + uEffAt(Math.cos(theta)) + (pPsi * pPsi) / (2 * I3);
    if (i % 4 === 0) {
      samples.push({
        t,
        phi,
        theta,
        psi,
        phiDot,
        thetaDot,
        tipX,
        tipY,
        tipZ,
        energy,
      });
    }
    if (i === steps) break;

    const r1 = rhs(theta, thetaDot);
    const r2 = rhs(theta + 0.5 * dt * thetaDot, thetaDot + 0.5 * dt * r1.thetaDDot);
    const r3 = rhs(
      theta + 0.5 * dt * (thetaDot + 0.5 * dt * r1.thetaDDot),
      thetaDot + 0.5 * dt * r2.thetaDDot,
    );
    const r4 = rhs(
      theta + dt * (thetaDot + 0.5 * dt * r2.thetaDDot),
      thetaDot + dt * r3.thetaDDot,
    );

    const v1 = thetaDot;
    const v2 = thetaDot + 0.5 * dt * r1.thetaDDot;
    const v3 = thetaDot + 0.5 * dt * r2.thetaDDot;
    const v4 = thetaDot + dt * r3.thetaDDot;

    phi += (dt / 6) * (r1.phiDot + 2 * r2.phiDot + 2 * r3.phiDot + r4.phiDot);
    theta += (dt / 6) * (v1 + 2 * v2 + 2 * v3 + v4);
    thetaDot += (dt / 6) * (r1.thetaDDot + 2 * r2.thetaDDot + 2 * r3.thetaDDot + r4.thetaDDot);
    psi += (dt / 6) * (r1.psiDot + 2 * r2.psiDot + 2 * r3.psiDot + r4.psiDot);
  }

  // Steady precession quadratic: (I1 - I3) cos(theta0) Omega^2 - I3 w3 Omega + Mgl = 0
  const aQuad = (I1 - I3) * Math.cos(theta0);
  const bQuad = -pPsi;
  const cQuad = mgl;
  let slowPrecessionRate = mgl / (Math.max(1e-4, Math.abs(pPsi))) * (pPsi >= 0 ? 1 : -1);
  let fastPrecessionRate: number | null = null;
  const disc = bQuad * bQuad - 4 * aQuad * cQuad;
  if (Math.abs(aQuad) > 1e-5 && disc >= 0) {
    const r1 = (-bQuad - Math.sqrt(disc)) / (2 * aQuad);
    const r2 = (-bQuad + Math.sqrt(disc)) / (2 * aQuad);
    if (Math.abs(r1) <= Math.abs(r2)) {
      slowPrecessionRate = r1;
      fastPrecessionRate = r2;
    } else {
      slowPrecessionRate = r2;
      fastPrecessionRate = r1;
    }
  }

  const gyroscopicStabilityParam = (pPsi * pPsi) / (4 * I1 * mgl);
  const nutationFreqApprox = Math.abs(pPsi) / I1;

  return {
    uMin,
    uMax,
    effectiveEnergyPrime,
    pPhi,
    pPsi,
    slowPrecessionRate,
    fastPrecessionRate,
    nutationFreqApprox,
    gyroscopicStabilityParam,
    potentialCurve,
    samples,
  };
}

export function simulateStabilityAndDamping(params: {
  I1: number;
  I2: number;
  I3: number;
  spinAxis: '1' | '2' | '3';
  dampingCoeff: number;
  spinRate: number;
  totalTime?: number;
}): StabilityDampingResult {
  const I1 = Math.max(0.3, params.I1);
  const I2 = Math.max(0.3, params.I2);
  const I3 = Math.max(0.3, params.I3);
  const cDamp = Math.max(0, params.dampingCoeff);
  const wSpin = Math.max(1, params.spinRate);
  const totalTime = params.totalTime ?? 12;
  const dt = 0.01;
  const steps = Math.round(totalTime / dt);

  let w: Vec3 =
    params.spinAxis === '1'
      ? { x: wSpin, y: 0.25, z: 0.12 }
      : params.spinAxis === '2'
        ? { x: 0.25, y: wSpin, z: 0.12 }
        : { x: 0.25, y: 0.12, z: wSpin };

  // Linearized eigenvalue squared around spin axis:
  let eigSq = 0;
  let spinI = I3;
  if (params.spinAxis === '1') {
    eigSq = (((I1 - I2) * (I3 - I1)) / (I2 * I3)) * wSpin * wSpin;
    spinI = I1;
  } else if (params.spinAxis === '2') {
    eigSq = (((I2 - I3) * (I1 - I2)) / (I1 * I3)) * wSpin * wSpin;
    spinI = I2;
  } else {
    eigSq = (((I3 - I1) * (I2 - I3)) / (I1 * I2)) * wSpin * wSpin;
    spinI = I3;
  }
  const linearlyStable = eigSq <= 1e-6;
  const maxI = Math.max(I1, I2, I3);
  const energyRuleStableWithDamping = Math.abs(spinI - maxI) < 1e-4;

  // Torque-free + internal viscous energy dissipation preserving |L| via projection:
  // A real flexible damper drains T while conserving total angular momentum L!
  const L0 = Math.hypot(I1 * w.x, I2 * w.y, I3 * w.z);
  const T0 = 0.5 * (I1 * w.x ** 2 + I2 * w.y ** 2 + I3 * w.z ** 2);

  const deriv = (vel: Vec3): Vec3 => {
    const eulerX = ((I2 - I3) * vel.y * vel.z) / I1;
    const eulerY = ((I3 - I1) * vel.z * vel.x) / I2;
    const eulerZ = ((I1 - I2) * vel.x * vel.y) / I3;
    // Internal energy dissipation torque proportional to -cDamp * grad(T) projected tangent to |L|=const sphere
    const Lvec = { x: I1 * vel.x, y: I2 * vel.y, z: I3 * vel.z };
    const L2 = Lvec.x ** 2 + Lvec.y ** 2 + Lvec.z ** 2 + 1e-9;
    const dotLW = Lvec.x * vel.x + Lvec.y * vel.y + Lvec.z * vel.z;
    // dL/dt = 0 isn't exact if gradT changes L; project velocity gradient orthogonal to L_hat in body frame:
    // Actually internal damper pulls L toward maximum inertia principal axis while keeping |L| strictly invariant!
    // In body frame, dL/dt_internal_damping = (w x L) + viscous torque aligned with L x (w x L)
    // Because L . (L x (w x L)) = 0 identically! That conserves |L| while strictly draining T = 1/2 w.L!
    const wxL = {
      x: vel.y * Lvec.z - vel.z * Lvec.y,
      y: vel.z * Lvec.x - vel.x * Lvec.z,
      z: vel.x * Lvec.y - vel.y * Lvec.x,
    };
    const dampL = {
      x: (Lvec.y * wxL.z - Lvec.z * wxL.y) / L2,
      y: (Lvec.z * wxL.x - Lvec.x * wxL.z) / L2,
      z: (Lvec.x * wxL.y - Lvec.y * wxL.x) / L2,
    };
    return {
      x: eulerX - (cDamp * dampL.x) / I1,
      y: eulerY - (cDamp * dampL.y) / I2,
      z: eulerZ - (cDamp * dampL.z) / I3,
    };
  };

  const samples: StabilityDampingResult['samples'] = [];
  for (let i = 0; i <= steps; i++) {
    const t = i * dt;
    const Lvec = { x: I1 * w.x, y: I2 * w.y, z: I3 * w.z };
    const Lmag = Math.hypot(Lvec.x, Lvec.y, Lvec.z) || 1;
    // Re-normalize to exact L0 to suppress integration drift
    const scale = L0 / Lmag;
    w = { x: w.x * scale, y: w.y * scale, z: w.z * scale };
    const LnormZ =
      params.spinAxis === '1'
        ? Math.abs(I1 * w.x) / L0
        : params.spinAxis === '2'
          ? Math.abs(I2 * w.y) / L0
          : Math.abs(I3 * w.z) / L0;
    const nutAngle = (Math.acos(Math.min(1, LnormZ)) * 180) / Math.PI;
    const Tcur = 0.5 * (I1 * w.x ** 2 + I2 * w.y ** 2 + I3 * w.z ** 2);

    if (i % 4 === 0) {
      samples.push({
        t,
        w1: w.x,
        w2: w.y,
        w3: w.z,
        nutationAngleDeg: nutAngle,
        energyRatio: T0 > 0 ? Tcur / T0 : 1,
      });
    }
    if (i === steps) break;

    const k1 = deriv(w);
    const k2 = deriv({ x: w.x + 0.5 * dt * k1.x, y: w.y + 0.5 * dt * k1.y, z: w.z + 0.5 * dt * k1.z });
    const k3 = deriv({ x: w.x + 0.5 * dt * k2.x, y: w.y + 0.5 * dt * k2.y, z: w.z + 0.5 * dt * k2.z });
    const k4 = deriv({ x: w.x + dt * k3.x, y: w.y + dt * k3.y, z: w.z + dt * k3.z });
    w = {
      x: w.x + (dt / 6) * (k1.x + 2 * k2.x + 2 * k3.x + k4.x),
      y: w.y + (dt / 6) * (k1.y + 2 * k2.y + 2 * k3.y + k4.y),
      z: w.z + (dt / 6) * (k1.z + 2 * k2.z + 2 * k3.z + k4.z),
    };
  }

  return {
    I1,
    I2,
    I3,
    spinAxis: params.spinAxis,
    eigenvalueSquared: eigSq,
    linearlyStable,
    energyRuleStableWithDamping,
    samples,
  };
}

export function simulateAerospaceControl(params: {
  mode: 'reaction-wheel-slew' | 'gravity-gradient';
  spacecraftInertia: number;
  targetAngleDeg: number;
  controlGainKp: number;
  dampingKd: number;
  totalTime?: number;
}): AerospaceControlResult {
  const Is = Math.max(5, params.spacecraftInertia);
  const targetDeg = params.mode === 'reaction-wheel-slew' ? params.targetAngleDeg : 0;
  const targetRad = degToRad(targetDeg);
  const kp = Math.max(0.2, params.controlGainKp);
  const kd = Math.max(0.05, params.dampingKd);
  const totalTime = params.totalTime ?? 14;
  const dt = 0.02;
  const steps = Math.round(totalTime / dt);

  let theta = params.mode === 'gravity-gradient' ? degToRad(params.targetAngleDeg || 24) : 0;
  let omega = 0;
  let hw = 0;
  const hTotal0 = Is * omega + hw;
  let maxMomErr = 0;
  let peakTorque = 0;
  let settlingTimeS = totalTime;

  const samples: AerospaceControlResult['samples'] = [];

  for (let i = 0; i <= steps; i++) {
    const t = i * dt;
    const err = targetRad - theta;
    let torqueOnBody = 0;
    let wheelTorque = 0;

    if (params.mode === 'reaction-wheel-slew') {
      // Internal PD wheel torque: I_s * omegaDot = -tau_w, hwDot = +tau_w
      wheelTorque = -(kp * err - kd * omega);
      torqueOnBody = -wheelTorque;
    } else {
      // Gravity-gradient restoring torque: tau_gg = -3/2 n^2 (I_3 - I_1) sin(2 theta) - passive damper
      const ggStiff = kp * 0.45;
      torqueOnBody = -ggStiff * Math.sin(2 * theta) - kd * omega;
      wheelTorque = 0;
    }

    peakTorque = Math.max(peakTorque, Math.abs(torqueOnBody));
    const hNow = Is * omega + hw;
    maxMomErr = Math.max(maxMomErr, Math.abs(hNow - hTotal0));

    const attDeg = (theta * 180) / Math.PI;
    if (Math.abs(attDeg - targetDeg) > 1.0) {
      settlingTimeS = t;
    }

    if (i % 2 === 0) {
      samples.push({
        t,
        attitudeDeg: attDeg,
        bodyRateDegS: (omega * 180) / Math.PI,
        wheelMomentum: hw,
        torqueCmd: torqueOnBody,
      });
    }

    if (i === steps) break;

    // Velocity-Verlet / RK2 update
    const alpha1 = torqueOnBody / Is;
    const thetaMid = theta + 0.5 * dt * omega;
    const omegaMid = omega + 0.5 * dt * alpha1;
    const errMid = targetRad - thetaMid;
    const torqueMid =
      params.mode === 'reaction-wheel-slew'
        ? kp * errMid - kd * omegaMid
        : -kp * 0.45 * Math.sin(2 * thetaMid) - kd * omegaMid;
    const alphaMid = torqueMid / Is;

    theta += dt * omegaMid;
    omega += dt * alphaMid;
    if (params.mode === 'reaction-wheel-slew') {
      hw += -torqueMid * dt;
    }
  }

  return {
    mode: params.mode,
    targetAngleDeg: targetDeg,
    settlingTimeS,
    peakWheelTorque: peakTorque,
    momentumConservationError: maxMomErr,
    samples,
  };
}
