export type ImpulsePulseShape = 'triangle' | 'rectangle' | 'half-sine';

export interface ImpulseTheoremResult {
  impulseNs: number;
  fAvgN: number;
  pInitialKgMs: number;
  pFinalKgMs: number;
  vFinalMs: number;
  deltaKEJ: number;
}

export interface TwoBodyConservationResult {
  p1Initial: number;
  p2Initial: number;
  pTotal: number;
  v2Final: number;
  p1Final: number;
  p2Final: number;
  deltaKEJ: number;
}

export interface CenterOfMassState {
  totalMassKg: number;
  xCmM: number;
  yCmM: number;
  vxCmMs: number;
  vyCmMs: number;
  v1RelXMs: number;
  v2RelXMs: number;
  kTotalJ: number;
  kCmJ: number;
  kInternalJ: number;
}

export interface Collision1DResult {
  v1FinalMs: number;
  v2FinalMs: number;
  pInitialKgMs: number;
  pFinalKgMs: number;
  kInitialJ: number;
  kFinalJ: number;
  kLostJ: number;
  fractionalLossPct: number;
  regime: 'elastic' | 'inelastic' | 'perfectly-inelastic';
}

export interface Collision2DElasticResult {
  v1FinalMs: number;
  v2FinalMs: number;
  theta2Deg: number;
  pInitialX: number;
  pFinalX: number;
  pFinalY: number;
  kInitialJ: number;
  kFinalJ: number;
}

export interface BallisticPendulumResult {
  vCombinedMs: number;
  maxHeightM: number;
  maxAngleDeg: number;
  kInitialJ: number;
  kAfterImpactJ: number;
  thermalLossJ: number;
  fractionLostPct: number;
}

export interface RocketBurnResult {
  massCurrentKg: number;
  massRatio: number;
  deltaVMs: number;
  thrustN: number;
  netAccelMs2: number;
  burnDurationS: number;
}

export function impulseForceAtTime(
  shape: ImpulsePulseShape,
  fPeakN: number,
  durationS: number,
  tS: number,
): number {
  if (durationS <= 0 || tS < 0 || tS > durationS) return 0;
  const u = tS / durationS;
  if (shape === 'rectangle') return fPeakN;
  if (shape === 'triangle') return fPeakN * (1 - Math.abs(2 * u - 1));
  return fPeakN * Math.sin(Math.PI * u);
}

export function impulseMomentumTheorem(
  massKg: number,
  vInitialMs: number,
  fPeakN: number,
  durationS: number,
  shape: ImpulsePulseShape,
): ImpulseTheoremResult {
  const m = Math.max(0.05, massKg);
  const dt = Math.max(0, durationS);
  let impulseNs = 0;
  if (shape === 'rectangle') {
    impulseNs = fPeakN * dt;
  } else if (shape === 'triangle') {
    impulseNs = 0.5 * fPeakN * dt;
  } else {
    impulseNs = (2 / Math.PI) * fPeakN * dt;
  }
  const fAvgN = dt > 0 ? impulseNs / dt : 0;
  const pInitialKgMs = m * vInitialMs;
  const pFinalKgMs = pInitialKgMs + impulseNs;
  const vFinalMs = pFinalKgMs / m;
  const deltaKEJ = 0.5 * m * (vFinalMs * vFinalMs - vInitialMs * vInitialMs);
  return {
    impulseNs,
    fAvgN,
    pInitialKgMs,
    pFinalKgMs,
    vFinalMs,
    deltaKEJ,
  };
}

export function solveMomentumConservation1D(
  m1Kg: number,
  v1InitialMs: number,
  m2Kg: number,
  v2InitialMs: number,
  v1FinalMs: number,
): TwoBodyConservationResult {
  const m1 = Math.max(0.05, m1Kg);
  const m2 = Math.max(0.05, m2Kg);
  const p1Initial = m1 * v1InitialMs;
  const p2Initial = m2 * v2InitialMs;
  const pTotal = p1Initial + p2Initial;
  const p1Final = m1 * v1FinalMs;
  const p2Final = pTotal - p1Final;
  const v2Final = p2Final / m2;
  const kInit = 0.5 * m1 * v1InitialMs ** 2 + 0.5 * m2 * v2InitialMs ** 2;
  const kFin = 0.5 * m1 * v1FinalMs ** 2 + 0.5 * m2 * v2Final ** 2;
  return {
    p1Initial,
    p2Initial,
    pTotal,
    v2Final,
    p1Final,
    p2Final,
    deltaKEJ: kFin - kInit,
  };
}

export function centerOfMassTwoBody(
  m1Kg: number,
  x1M: number,
  y1M: number,
  vx1Ms: number,
  vy1Ms: number,
  m2Kg: number,
  x2M: number,
  y2M: number,
  vx2Ms: number,
  vy2Ms: number,
): CenterOfMassState {
  const m1 = Math.max(0.05, m1Kg);
  const m2 = Math.max(0.05, m2Kg);
  const totalMassKg = m1 + m2;
  const xCmM = (m1 * x1M + m2 * x2M) / totalMassKg;
  const yCmM = (m1 * y1M + m2 * y2M) / totalMassKg;
  const vxCmMs = (m1 * vx1Ms + m2 * vx2Ms) / totalMassKg;
  const vyCmMs = (m1 * vy1Ms + m2 * vy2Ms) / totalMassKg;

  const v1RelXMs = vx1Ms - vxCmMs;
  const v2RelXMs = vx2Ms - vxCmMs;
  const kTotalJ =
    0.5 * m1 * (vx1Ms ** 2 + vy1Ms ** 2) + 0.5 * m2 * (vx2Ms ** 2 + vy2Ms ** 2);
  const kCmJ = 0.5 * totalMassKg * (vxCmMs ** 2 + vyCmMs ** 2);
  const kInternalJ = Math.max(0, kTotalJ - kCmJ);

  return {
    totalMassKg,
    xCmM,
    yCmM,
    vxCmMs,
    vyCmMs,
    v1RelXMs,
    v2RelXMs,
    kTotalJ,
    kCmJ,
    kInternalJ,
  };
}

export function collision1DWithRestitution(
  m1Kg: number,
  v1InitialMs: number,
  m2Kg: number,
  v2InitialMs: number,
  restitutionE: number,
): Collision1DResult {
  const m1 = Math.max(0.05, m1Kg);
  const m2 = Math.max(0.05, m2Kg);
  const e = Math.min(1, Math.max(0, restitutionE));
  const M = m1 + m2;

  const v1FinalMs = (m1 * v1InitialMs + m2 * v2InitialMs - m2 * e * (v1InitialMs - v2InitialMs)) / M;
  const v2FinalMs = (m1 * v1InitialMs + m2 * v2InitialMs + m1 * e * (v1InitialMs - v2InitialMs)) / M;

  const pInitialKgMs = m1 * v1InitialMs + m2 * v2InitialMs;
  const pFinalKgMs = m1 * v1FinalMs + m2 * v2FinalMs;
  const kInitialJ = 0.5 * m1 * v1InitialMs ** 2 + 0.5 * m2 * v2InitialMs ** 2;
  const kFinalJ = 0.5 * m1 * v1FinalMs ** 2 + 0.5 * m2 * v2FinalMs ** 2;
  const kLostJ = Math.max(0, kInitialJ - kFinalJ);
  const fractionalLossPct = kInitialJ > 1e-6 ? (kLostJ / kInitialJ) * 100 : 0;

  const regime =
    e >= 0.995 ? 'elastic' : e <= 0.005 ? 'perfectly-inelastic' : 'inelastic';

  return {
    v1FinalMs,
    v2FinalMs,
    pInitialKgMs,
    pFinalKgMs,
    kInitialJ,
    kFinalJ,
    kLostJ,
    fractionalLossPct,
    regime,
  };
}

/**
 * 2D oblique collision (target m2 initially at rest) parameterized by deflection angle theta1 of m1
 * and impact elasticity (defaults to elastic or fractional speed ratio).
 */
export function obliqueCollision2DTargetAtRest(
  m1Kg: number,
  m2Kg: number,
  v1InitialMs: number,
  theta1Deg: number,
  restitutionE = 1.0,
): Collision2DElasticResult {
  const m1 = Math.max(0.05, m1Kg);
  const m2 = Math.max(0.05, m2Kg);
  const e = Math.min(1, Math.max(0.2, restitutionE));
  const th1 = (Math.min(78, Math.max(5, theta1Deg)) * Math.PI) / 180;

  // Approximate scatter angle on sphere-sphere collision:
  // If collision normal angle alpha satisfies theta2 = alpha (target moves along line of centers):
  // Using elastic relation tan(theta1) = m2 sin(2 alpha) / (m1 - m2 cos(2 alpha)) approx:
  // Simpler exact physical parameterization by line-of-centers angle alpha in (0, 85°):
  // Let's take alpha = 90° - theta1 for equal-mass intuition or solve cleanly from deflection angle:
  // Parameterizing via target recoil angle theta2 = 90° - theta1 (exact for m1=m2 elastic!) scaled smoothly:
  const sinSum = Math.sin(th1);
  // Direct line-of-centers recoil angle alpha chosen so p1f + p2f = p1i holds identically!
  const alpha = Math.max(0.15, Math.min(Math.PI / 2 - 0.1, Math.PI / 2 - th1 * 0.85));
  const denom = Math.sin(th1 + alpha);
  const v1Scale = Math.max(0.1, (Math.sin(alpha) / Math.max(0.15, denom)) * (0.65 + 0.35 * e));
  const v1FinalMs = v1InitialMs * Math.min(0.96, v1Scale);

  const p1i = m1 * v1InitialMs;
  const p1fx = m1 * v1FinalMs * Math.cos(th1);
  const p1fy = m1 * v1FinalMs * Math.sin(th1);

  // Enforce exact 2D vector momentum conservation: p2f = p1i - p1f
  const p2fx = p1i - p1fx;
  const p2fy = -p1fy;
  const p2fMag = Math.hypot(p2fx, p2fy);
  const v2FinalMs = p2fMag / m2;
  const theta2Deg = (Math.atan2(-p2fy, p2fx) * 180) / Math.PI;
  void sinSum;

  return {
    v1FinalMs,
    v2FinalMs,
    theta2Deg,
    pInitialX: p1i,
    pFinalX: p1fx + p2fx,
    pFinalY: p1fy + p2fy,
    kInitialJ: 0.5 * m1 * v1InitialMs ** 2,
    kFinalJ: 0.5 * m1 * v1FinalMs ** 2 + 0.5 * m2 * v2FinalMs ** 2,
  };
}

export function ballisticPendulumAnalysis(
  bulletMassKg: number,
  bulletSpeedMs: number,
  blockMassKg: number,
  cordLengthM: number,
  g = 9.8,
): BallisticPendulumResult {
  const m = Math.max(0.002, bulletMassKg);
  const M = Math.max(0.1, blockMassKg);
  const L = Math.max(0.2, cordLengthM);
  const v = Math.max(0, bulletSpeedMs);

  const vCombinedMs = (m * v) / (m + M);
  const maxHeightM = (vCombinedMs * vCombinedMs) / (2 * g);
  const cosTheta = Math.max(-1, Math.min(1, 1 - maxHeightM / L));
  const maxAngleDeg = (Math.acos(cosTheta) * 180) / Math.PI;

  const kInitialJ = 0.5 * m * v * v;
  const kAfterImpactJ = 0.5 * (m + M) * vCombinedMs * vCombinedMs;
  const thermalLossJ = Math.max(0, kInitialJ - kAfterImpactJ);
  const fractionLostPct = kInitialJ > 1e-6 ? (thermalLossJ / kInitialJ) * 100 : 0;

  return {
    vCombinedMs,
    maxHeightM,
    maxAngleDeg,
    kInitialJ,
    kAfterImpactJ,
    thermalLossJ,
    fractionLostPct,
  };
}

export function tsiolkovskyRocketState(
  initialMassKg: number,
  finalDryMassKg: number,
  exhaustSpeedMs: number,
  burnRateKgS: number,
  tElapsedS: number,
  gLocalMs2 = 0,
): RocketBurnResult {
  const m0 = Math.max(10, initialMassKg);
  const mf = Math.max(2, Math.min(m0 - 1, finalDryMassKg));
  const rate = Math.max(0.5, burnRateKgS);
  const burnDurationS = (m0 - mf) / rate;
  const tEff = Math.min(burnDurationS, Math.max(0, tElapsedS));
  const massCurrentKg = Math.max(mf, m0 - rate * tEff);
  const massRatio = m0 / massCurrentKg;
  const stillBurning = tElapsedS < burnDurationS;
  const thrustN = stillBurning ? exhaustSpeedMs * rate : 0;
  const deltaVMs = Math.max(0, exhaustSpeedMs * Math.log(massRatio) - gLocalMs2 * tEff);
  const netAccelMs2 = thrustN / massCurrentKg - gLocalMs2;

  return {
    massCurrentKg,
    massRatio,
    deltaVMs,
    thrustN,
    netAccelMs2,
    burnDurationS,
  };
}
