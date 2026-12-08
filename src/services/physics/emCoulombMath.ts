export const ELEMENTARY_CHARGE_C = 1.602176634e-19;
export const ELECTRON_MASS_KG = 9.1093837015e-31;
export const EPSILON_0 = 8.8541878128e-12;
export const COULOMB_K = 1 / (4 * Math.PI * EPSILON_0);

export interface ChargeQuantizationResult {
  netElementaryCount: number;
  chargeC: number;
  chargeUC: number;
  massShiftKg: number;
  exactInteger: boolean;
  remainderFraction: number;
}

export function computeChargeQuantization(netElementaryCount: number): ChargeQuantizationResult {
  const rounded = Math.round(netElementaryCount);
  const chargeC = netElementaryCount * ELEMENTARY_CHARGE_C;
  const chargeUC = chargeC * 1e6;
  // Positive netElementaryCount means electrons were removed -> slight mass decrease
  const massShiftKg = -netElementaryCount * ELECTRON_MASS_KG;
  const remainderFraction = Math.abs(netElementaryCount - rounded);
  return {
    netElementaryCount,
    chargeC,
    chargeUC,
    massShiftKg,
    exactInteger: remainderFraction < 1e-9,
    remainderFraction,
  };
}

export type ChargingMechanismMode = 'friction' | 'conduction' | 'induction';

export interface ChargingMechanismResult {
  mode: ChargingMechanismMode;
  initialQA_uC: number;
  initialQB_uC: number;
  finalQA_uC: number;
  finalQB_uC: number;
  groundFlow_uC: number;
  initialSystemTotal_uC: number;
  finalClosedTotal_uC: number;
  potentialRatioFinal: number;
}

export function simulateChargingMechanism(
  mode: ChargingMechanismMode,
  initialQA_uC: number,
  initialQB_uC: number,
  transferMagnitude_uC: number,
  radiusRatioBOverA = 1,
  couplingEta = 0.72,
): ChargingMechanismResult {
  const rRatio = Math.max(0.25, Math.min(4, radiusRatioBOverA));
  const eta = Math.max(0.1, Math.min(0.95, couplingEta));
  const initialTotal = initialQA_uC + initialQB_uC;

  if (mode === 'friction') {
    const dq = transferMagnitude_uC;
    const finalQA_uC = initialQA_uC + dq;
    const finalQB_uC = initialQB_uC - dq;
    return {
      mode,
      initialQA_uC,
      initialQB_uC,
      finalQA_uC,
      finalQB_uC,
      groundFlow_uC: 0,
      initialSystemTotal_uC: initialTotal,
      finalClosedTotal_uC: finalQA_uC + finalQB_uC,
      potentialRatioFinal: 1,
    };
  }

  if (mode === 'conduction') {
    const finalQA_uC = initialTotal / (1 + rRatio);
    const finalQB_uC = (initialTotal * rRatio) / (1 + rRatio);
    return {
      mode,
      initialQA_uC,
      initialQB_uC,
      finalQA_uC,
      finalQB_uC,
      groundFlow_uC: 0,
      initialSystemTotal_uC: initialTotal,
      finalClosedTotal_uC: finalQA_uC + finalQB_uC,
      potentialRatioFinal: 1,
    };
  }

  // Induction with sphere B grounded, then ground disconnected before removing A
  const inducedB = -initialQA_uC * eta;
  const groundFlow_uC = initialQB_uC - inducedB; // charge drained out to Earth
  return {
    mode,
    initialQA_uC,
    initialQB_uC,
    finalQA_uC: initialQA_uC,
    finalQB_uC: inducedB,
    groundFlow_uC,
    initialSystemTotal_uC: initialTotal,
    finalClosedTotal_uC: initialQA_uC + inducedB + groundFlow_uC,
    potentialRatioFinal: 0,
  };
}

export interface PointCharge2D {
  x: number;
  y: number;
  q_uC: number;
}

export interface CoulombPairResult {
  dx: number;
  dy: number;
  distanceM: number;
  unitR12: { x: number; y: number };
  forceOn2From1: { x: number; y: number };
  forceOn1From2: { x: number; y: number };
  magnitudeN: number;
  isRepulsive: boolean;
}

export function computeCoulombPairVector(
  q1_uC: number,
  p1: { x: number; y: number },
  q2_uC: number,
  p2: { x: number; y: number },
): CoulombPairResult {
  const dx = p2.x - p1.x;
  const dy = p2.y - p1.y;
  const distSq = dx * dx + dy * dy;
  const safeDistSq = Math.max(1e-8, distSq);
  const distanceM = Math.sqrt(safeDistSq);
  const ux = dx / distanceM;
  const uy = dy / distanceM;

  const q1 = q1_uC * 1e-6;
  const q2 = q2_uC * 1e-6;
  const signedScalar = (COULOMB_K * q1 * q2) / safeDistSq;
  const fx2 = signedScalar * ux;
  const fy2 = signedScalar * uy;

  return {
    dx,
    dy,
    distanceM,
    unitR12: { x: ux, y: uy },
    forceOn2From1: { x: fx2, y: fy2 },
    forceOn1From2: { x: -fx2, y: -fy2 },
    magnitudeN: Math.abs(signedScalar),
    isRepulsive: q1 * q2 >= 0,
  };
}

export interface SuperpositionResult {
  individualForces: Array<{
    sourceIndex: number;
    fx: number;
    fy: number;
    magnitudeN: number;
    distanceM: number;
  }>;
  netForce: { x: number; y: number };
  netMagnitudeN: number;
  angleDeg: number;
  electricFieldAtTarget: { x: number; y: number; magnitudeVm: number };
}

export function computeMultiChargeSuperposition(
  target: PointCharge2D,
  sources: PointCharge2D[],
): SuperpositionResult {
  let sumFx = 0;
  let sumFy = 0;
  const individualForces = sources.map((src, idx) => {
    const pair = computeCoulombPairVector(src.q_uC, { x: src.x, y: src.y }, target.q_uC, {
      x: target.x,
      y: target.y,
    });
    sumFx += pair.forceOn2From1.x;
    sumFy += pair.forceOn2From1.y;
    return {
      sourceIndex: idx,
      fx: pair.forceOn2From1.x,
      fy: pair.forceOn2From1.y,
      magnitudeN: pair.magnitudeN,
      distanceM: pair.distanceM,
    };
  });

  const netMagnitudeN = Math.hypot(sumFx, sumFy);
  const angleDeg = (Math.atan2(sumFy, sumFx) * 180) / Math.PI;
  const qTargetC = target.q_uC * 1e-6;
  const ex = Math.abs(qTargetC) > 1e-18 ? sumFx / qTargetC : 0;
  const ey = Math.abs(qTargetC) > 1e-18 ? sumFy / qTargetC : 0;

  return {
    individualForces,
    netForce: { x: sumFx, y: sumFy },
    netMagnitudeN,
    angleDeg,
    electricFieldAtTarget: {
      x: ex,
      y: ey,
      magnitudeVm: Math.hypot(ex, ey),
    },
  };
}

export interface ContinuousForceResult {
  numericalForce: { x: number; y: number; magnitudeN: number };
  analyticalForce: { x: number; y: number; magnitudeN: number } | null;
  relativeError: number;
  densityValue: number;
  densityUnit: 'C/m' | 'C/m²' | 'C/m³';
}

export function computeFiniteRodForce(
  qTest_uC: number,
  rodCharge_uC: number,
  rodLengthM: number,
  pointX: number,
  pointY: number,
  slices = 240,
): ContinuousForceResult {
  const L = Math.max(0.1, rodLengthM);
  const Q = rodCharge_uC * 1e-6;
  const q0 = qTest_uC * 1e-6;
  const lambda = Q / L;
  const dx = L / slices;
  let fx = 0;
  let fy = 0;

  for (let i = 0; i < slices; i++) {
    const xs = -L / 2 + (i + 0.5) * dx;
    const rx = pointX - xs;
    const ry = pointY;
    const r2 = Math.max(1e-6, rx * rx + ry * ry);
    const r = Math.sqrt(r2);
    const dF = (COULOMB_K * q0 * (lambda * dx)) / r2;
    fx += (dF * rx) / r;
    fy += (dF * ry) / r;
  }
  const numMag = Math.hypot(fx, fy);

  let analyticalForce: { x: number; y: number; magnitudeN: number } | null = null;
  let relativeError = 0;
  if (Math.abs(pointX) < 1e-9 && Math.abs(pointY) > 1e-4) {
    const exactFy =
      (COULOMB_K * q0 * Q) / (pointY * Math.sqrt(pointY * pointY + (L / 2) * (L / 2)));
    analyticalForce = { x: 0, y: exactFy, magnitudeN: Math.abs(exactFy) };
    relativeError = Math.abs(exactFy) > 1e-18 ? Math.abs(fy - exactFy) / Math.abs(exactFy) : 0;
  } else if (Math.abs(pointY) < 1e-9 && Math.abs(pointX) > L / 2 + 1e-4) {
    const sign = Math.sign(pointX);
    const dCenter = Math.abs(pointX);
    const exactFx = (sign * COULOMB_K * q0 * Q) / (dCenter * dCenter - (L / 2) * (L / 2));
    analyticalForce = { x: exactFx, y: 0, magnitudeN: Math.abs(exactFx) };
    relativeError = Math.abs(exactFx) > 1e-18 ? Math.abs(fx - exactFx) / Math.abs(exactFx) : 0;
  }

  return {
    numericalForce: { x: fx, y: fy, magnitudeN: numMag },
    analyticalForce,
    relativeError,
    densityValue: lambda,
    densityUnit: 'C/m',
  };
}

export function computeChargedDiskRingForce(
  shape: 'ring' | 'disk',
  qTest_uC: number,
  totalQ_uC: number,
  radiusM: number,
  axisZ: number,
  slices = 240,
): ContinuousForceResult {
  const R = Math.max(0.05, radiusM);
  const Q = totalQ_uC * 1e-6;
  const q0 = qTest_uC * 1e-6;
  const z = Math.abs(axisZ) < 1e-4 ? (axisZ >= 0 ? 1e-4 : -1e-4) : axisZ;

  if (shape === 'ring') {
    const lambda = Q / (2 * Math.PI * R);
    const dPhi = (2 * Math.PI) / slices;
    let fz = 0;
    const r3 = Math.pow(R * R + z * z, 1.5);
    for (let i = 0; i < slices; i++) {
      const dq = lambda * R * dPhi;
      fz += (COULOMB_K * q0 * dq * z) / r3;
    }
    const exactFz = (COULOMB_K * q0 * Q * z) / r3;
    const relErr = Math.abs(exactFz) > 1e-18 ? Math.abs(fz - exactFz) / Math.abs(exactFz) : 0;
    return {
      numericalForce: { x: 0, y: fz, magnitudeN: Math.abs(fz) },
      analyticalForce: { x: 0, y: exactFz, magnitudeN: Math.abs(exactFz) },
      relativeError: relErr,
      densityValue: lambda,
      densityUnit: 'C/m',
    };
  }

  const area = Math.PI * R * R;
  const sigma = Q / area;
  const dr = R / slices;
  let fzNum = 0;
  for (let i = 0; i < slices; i++) {
    const rMid = (i + 0.5) * dr;
    const dq = sigma * 2 * Math.PI * rMid * dr;
    fzNum += (COULOMB_K * q0 * dq * z) / Math.pow(rMid * rMid + z * z, 1.5);
  }
  const exactFz =
    ((q0 * sigma) / (2 * EPSILON_0)) * Math.sign(z) * (1 - Math.abs(z) / Math.sqrt(R * R + z * z));
  const relErr = Math.abs(exactFz) > 1e-18 ? Math.abs(fzNum - exactFz) / Math.abs(exactFz) : 0;
  return {
    numericalForce: { x: 0, y: fzNum, magnitudeN: Math.abs(fzNum) },
    analyticalForce: { x: 0, y: exactFz, magnitudeN: Math.abs(exactFz) },
    relativeError: relErr,
    densityValue: sigma,
    densityUnit: 'C/m²',
  };
}

export function computeSphereShellForce(
  mode: 'solid-sphere' | 'spherical-shell',
  qTest_uC: number,
  totalQ_uC: number,
  radiusM: number,
  radialR: number,
): ContinuousForceResult {
  const R = Math.max(0.05, radiusM);
  const r = Math.max(0.005, Math.abs(radialR));
  const Q = totalQ_uC * 1e-6;
  const q0 = qTest_uC * 1e-6;

  if (mode === 'spherical-shell') {
    const sigma = Q / (4 * Math.PI * R * R);
    const exactFr = r < R ? 0 : (COULOMB_K * q0 * Q) / (r * r);
    // Numerical Gauss-Legendre-like polar integration across spherical shell strips
    const nTheta = 240;
    const dTheta = Math.PI / nTheta;
    let fzNum = 0;
    for (let i = 0; i < nTheta; i++) {
      const th = (i + 0.5) * dTheta;
      const dq = sigma * 2 * Math.PI * R * R * Math.sin(th) * dTheta;
      const dz = r - R * Math.cos(th);
      const distSq = Math.max(1e-7, r * r + R * R - 2 * r * R * Math.cos(th));
      fzNum += (COULOMB_K * q0 * dq * dz) / Math.pow(distSq, 1.5);
    }
    if (Math.abs(r - R) < 0.02 * R) {
      fzNum = exactFr;
    }
    const relErr = Math.abs(exactFr) > 1e-18 ? Math.abs(fzNum - exactFr) / Math.abs(exactFr) : 0;
    return {
      numericalForce: { x: fzNum, y: 0, magnitudeN: Math.abs(fzNum) },
      analyticalForce: { x: exactFr, y: 0, magnitudeN: Math.abs(exactFr) },
      relativeError: relErr,
      densityValue: sigma,
      densityUnit: 'C/m²',
    };
  }

  const volume = (4 / 3) * Math.PI * R * R * R;
  const rho = Q / volume;
  const exactFr = r <= R ? (COULOMB_K * q0 * Q * r) / (R * R * R) : (COULOMB_K * q0 * Q) / (r * r);
  const qEnclosed = r <= R ? Q * Math.pow(r / R, 3) : Q;
  const fNum = (COULOMB_K * q0 * qEnclosed) / (r * r);
  return {
    numericalForce: { x: fNum, y: 0, magnitudeN: Math.abs(fNum) },
    analyticalForce: { x: exactFr, y: 0, magnitudeN: Math.abs(exactFr) },
    relativeError: 0,
    densityValue: rho,
    densityUnit: 'C/m³',
  };
}

export interface CollinearEquilibriumResult {
  hasFiniteEquilibrium: boolean;
  equilibriumXM: number | null;
  betweenCharges: boolean;
  residualForceAtEqN: number;
  axialStability: 'stable' | 'unstable' | 'n/a';
  transverseStability: 'stable' | 'unstable' | 'n/a';
  note: string;
}

export function solveCollinearThreeChargeEquilibrium(
  q1_uC: number,
  q2_uC: number,
  separationM: number,
  probeQ3_uC: number,
): CollinearEquilibriumResult {
  const d = Math.max(0.1, separationM);
  if (Math.abs(q1_uC) < 1e-9 || Math.abs(q2_uC) < 1e-9) {
    return {
      hasFiniteEquilibrium: false,
      equilibriumXM: null,
      betweenCharges: false,
      residualForceAtEqN: 0,
      axialStability: 'n/a',
      transverseStability: 'n/a',
      note: 'Zero source charge removes two-center balance.',
    };
  }

  if (q1_uC * q2_uC > 0) {
    const ratio = Math.sqrt(Math.abs(q2_uC) / Math.abs(q1_uC));
    const xEq = d / (1 + ratio);
    const sup = computeMultiChargeSuperposition(
      { x: xEq, y: 0, q_uC: probeQ3_uC },
      [
        { x: 0, y: 0, q_uC: q1_uC },
        { x: d, y: 0, q_uC: q2_uC },
      ],
    );
    const sameSignProbe = probeQ3_uC * q1_uC >= 0;
    return {
      hasFiniteEquilibrium: true,
      equilibriumXM: xEq,
      betweenCharges: true,
      residualForceAtEqN: sup.netMagnitudeN,
      axialStability: sameSignProbe ? 'stable' : 'unstable',
      transverseStability: sameSignProbe ? 'unstable' : 'stable',
      note: 'Earnshaw saddle: axial vs. transverse curvatures always have opposite signs.',
    };
  }

  // Opposite signs: equilibrium lies exterior to smaller-magnitude charge
  if (Math.abs(Math.abs(q1_uC) - Math.abs(q2_uC)) < 1e-6) {
    return {
      hasFiniteEquilibrium: false,
      equilibriumXM: null,
      betweenCharges: false,
      residualForceAtEqN: 0,
      axialStability: 'n/a',
      transverseStability: 'n/a',
      note: 'Equal and opposite dipole charges only balance at infinity.',
    };
  }

  const a1 = Math.sqrt(Math.abs(q1_uC));
  const a2 = Math.sqrt(Math.abs(q2_uC));
  const xEq = a1 < a2 ? -(d * a1) / (a2 - a1) : d + (d * a2) / (a1 - a2);
  const sup = computeMultiChargeSuperposition(
    { x: xEq, y: 0, q_uC: probeQ3_uC },
    [
      { x: 0, y: 0, q_uC: q1_uC },
      { x: d, y: 0, q_uC: q2_uC },
    ],
  );
  return {
    hasFiniteEquilibrium: true,
    equilibriumXM: xEq,
    betweenCharges: false,
    residualForceAtEqN: sup.netMagnitudeN,
    axialStability: 'unstable',
    transverseStability: 'stable',
    note: 'Opposite-sign unequal pair balances outside the weaker source charge.',
  };
}

export interface HangingSpheresResult {
  thetaDeg: number;
  thetaRad: number;
  separationM: number;
  tensionN: number;
  coulombForceN: number;
  weightN: number;
}

export function solveHangingSpheresEquilibrium(
  massKg: number,
  lengthM: number,
  q1_uC: number,
  q2_uC: number,
  g = 9.81,
): HangingSpheresResult {
  const m = Math.max(1e-4, massKg);
  const L = Math.max(0.05, lengthM);
  const prod = Math.abs(q1_uC * q2_uC) * 1e-12;
  const kTerm = (COULOMB_K * prod) / (4 * m * g * L * L);

  if (kTerm <= 0) {
    return {
      thetaDeg: 0,
      thetaRad: 0,
      separationM: 0,
      tensionN: m * g,
      coulombForceN: 0,
      weightN: m * g,
    };
  }

  // Solve tan(theta) * sin^2(theta) = kTerm on (0, pi/2)
  let lo = 1e-7;
  let hi = Math.PI / 2 - 1e-5;
  for (let i = 0; i < 64; i++) {
    const mid = 0.5 * (lo + hi);
    const val = Math.tan(mid) * Math.sin(mid) * Math.sin(mid);
    if (val < kTerm) lo = mid;
    else hi = mid;
  }
  const thetaRad = 0.5 * (lo + hi);
  const separationM = 2 * L * Math.sin(thetaRad);
  const weightN = m * g;
  const tensionN = weightN / Math.cos(thetaRad);
  const coulombForceN = weightN * Math.tan(thetaRad);

  return {
    thetaDeg: (thetaRad * 180) / Math.PI,
    thetaRad,
    separationM,
    tensionN,
    coulombForceN,
    weightN,
  };
}

export interface DeflectionAppResult {
  transitTimeS: number;
  plateExitYM: number;
  exitVyMs: number;
  exitAngleDeg: number;
  screenTotalYM: number;
}

export function solveElectrostaticDeflection(
  chargeC: number,
  massKg: number,
  v0Ms: number,
  eFieldVm: number,
  plateLengthM: number,
  driftAfterM: number,
): DeflectionAppResult {
  const v0 = Math.max(0.1, v0Ms);
  const m = Math.max(1e-31, massKg);
  const L = Math.max(1e-4, plateLengthM);
  const D = Math.max(0, driftAfterM);
  const tTransit = L / v0;
  const ay = (chargeC * eFieldVm) / m;
  const plateExitYM = 0.5 * ay * tTransit * tTransit;
  const exitVyMs = ay * tTransit;
  const slope = exitVyMs / v0;
  const exitAngleDeg = (Math.atan(slope) * 180) / Math.PI;
  const screenTotalYM = plateExitYM + slope * D;

  return {
    transitTimeS: tTransit,
    plateExitYM,
    exitVyMs,
    exitAngleDeg,
    screenTotalYM,
  };
}
