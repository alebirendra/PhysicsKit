export interface ConstantWorkResult {
  parallelForceN: number;
  perpendicularForceN: number;
  workJ: number;
}

export interface VariableSpringWorkResult {
  workBySpringJ: number;
  workByExternalJ: number;
  uInitialJ: number;
  uFinalJ: number;
  deltaUsJ: number;
}

export interface LineIntegralComparisonResult {
  conservativeWorkPathAJ: number;
  conservativeWorkPathBJ: number;
  nonConservativeWorkPathAJ: number;
  nonConservativeWorkPathBJ: number;
}

export interface WorkEnergyTheoremResult {
  kInitialJ: number;
  kFinalJ: number;
  deltaKJ: number;
  vFinalMs: number;
  stopped: boolean;
}

export interface MechanicalEnergyRampResult {
  uGravInitialJ: number;
  kInitialJ: number;
  uSpringInitialJ: number;
  totalMechanicalInitialJ: number;
  normalForceN: number;
  frictionForceN: number;
  thermalLossJ: number;
  totalMechanicalAfterRampJ: number;
  vBottomMs: number;
  maxSpringCompressionM: number;
}

export interface PotentialWellPointResult {
  uJ: number;
  forceN: number;
  d2Udx2: number;
  stability: 'stable' | 'unstable' | 'neutral' | 'non-equilibrium';
  kineticJ: number;
  allowed: boolean;
  turningPointInnerX: number;
  turningPointOuterX: number;
  minWellEnergyJ: number;
  xEqPosM: number;
}

export interface PowerEfficiencyResult {
  instantPowerW: number;
  efficiencyPct: number;
  wasteHeatW: number;
}

export interface EffectivePotentialResult {
  uGravJ: number;
  uCentrifugalJ: number;
  uEffJ: number;
  radialForceN: number;
  rCircularEqM: number;
  uEffMinJ: number;
  radialKineticJ: number;
  allowed: boolean;
  orbitRegime: 'circular' | 'bound-elliptical' | 'unbound';
}

export function constantForceWork(
  forceN: number,
  displacementM: number,
  angleDeg: number,
): ConstantWorkResult {
  const rad = (angleDeg * Math.PI) / 180;
  const parallelForceN = forceN * Math.cos(rad);
  const perpendicularForceN = forceN * Math.sin(rad);
  const workJ = parallelForceN * displacementM;
  return { parallelForceN, perpendicularForceN, workJ };
}

export function variableSpringWork(
  kNm: number,
  xInitialM: number,
  xFinalM: number,
): VariableSpringWorkResult {
  const uInitialJ = 0.5 * kNm * xInitialM * xInitialM;
  const uFinalJ = 0.5 * kNm * xFinalM * xFinalM;
  const deltaUsJ = uFinalJ - uInitialJ;
  const workBySpringJ = -deltaUsJ;
  const workByExternalJ = deltaUsJ;
  return { workBySpringJ, workByExternalJ, uInitialJ, uFinalJ, deltaUsJ };
}

/**
 * Compares path independence of a conservative gravity/spring-like force field
 * F_cons = (-c1 x, -c2) against a non-conservative kinetic friction force of magnitude fK
 * along two distinct paths from (0, 0) to (xEnd, yEnd):
 * Path A: straight diagonal line (length sqrt(xEnd^2 + yEnd^2))
 * Path B: horizontal to (xEnd, 0) then vertical to (xEnd, yEnd) (length |xEnd| + |yEnd|)
 */
export function lineIntegralPathComparison(
  xEndM: number,
  yEndM: number,
  springK: number,
  weightMg: number,
  frictionMagN: number,
): LineIntegralComparisonResult {
  // Exact conservative potential change: W_cons = -(1/2 k x^2 + m g y)
  const exactDeltaCons = -0.5 * springK * xEndM * xEndM - weightMg * yEndM;
  const straightLen = Math.hypot(xEndM, yEndM);
  const manhattanLen = Math.abs(xEndM) + Math.abs(yEndM);

  return {
    conservativeWorkPathAJ: exactDeltaCons,
    conservativeWorkPathBJ: exactDeltaCons,
    nonConservativeWorkPathAJ: -frictionMagN * straightLen,
    nonConservativeWorkPathBJ: -frictionMagN * manhattanLen,
  };
}

export function workEnergyTheoremStep(
  massKg: number,
  vInitialMs: number,
  netWorkJ: number,
): WorkEnergyTheoremResult {
  const m = Math.max(0.01, massKg);
  const kInitialJ = 0.5 * m * vInitialMs * vInitialMs;
  const rawKf = kInitialJ + netWorkJ;
  const stopped = rawKf <= 0;
  const kFinalJ = Math.max(0, rawKf);
  const deltaKJ = kFinalJ - kInitialJ;
  const vFinalMs = Math.sqrt((2 * kFinalJ) / m);
  return { kInitialJ, kFinalJ, deltaKJ, vFinalMs, stopped };
}

export function mechanicalEnergyRamp(
  massKg: number,
  heightM: number,
  vInitialMs: number,
  inclineDeg: number,
  muK: number,
  bumperSpringK: number,
  g = 9.8,
): MechanicalEnergyRampResult {
  const m = Math.max(0.1, massKg);
  const h = Math.max(0, heightM);
  const thetaRad = (Math.max(5, Math.min(85, inclineDeg)) * Math.PI) / 180;
  const rampLengthM = h > 0 ? h / Math.sin(thetaRad) : 0;

  const uGravInitialJ = m * g * h;
  const kInitialJ = 0.5 * m * vInitialMs * vInitialMs;
  const totalMechanicalInitialJ = uGravInitialJ + kInitialJ;

  const normalForceN = m * g * Math.cos(thetaRad);
  const frictionForceN = muK * normalForceN;
  const maxFrictionLoss = frictionForceN * rampLengthM;
  const thermalLossJ = Math.min(totalMechanicalInitialJ, maxFrictionLoss);
  const totalMechanicalAfterRampJ = Math.max(0, totalMechanicalInitialJ - thermalLossJ);

  const vBottomMs = Math.sqrt((2 * totalMechanicalAfterRampJ) / m);
  const maxSpringCompressionM =
    bumperSpringK > 0 ? Math.sqrt((2 * totalMechanicalAfterRampJ) / bumperSpringK) : 0;

  return {
    uGravInitialJ,
    kInitialJ,
    uSpringInitialJ: 0,
    totalMechanicalInitialJ,
    normalForceN,
    frictionForceN,
    thermalLossJ,
    totalMechanicalAfterRampJ,
    vBottomMs,
    maxSpringCompressionM,
  };
}

/**
 * Evaluates a symmetric quartic double-well potential:
 * U(x) = a x^4 - b x^2  (with a > 0, b > 0)
 * Equilibria: x = 0 (unstable peak, U'' = -2b < 0) and x = ±sqrt(b / (2a)) (stable minima, U'' = 4b > 0).
 */
export function potentialWellAnalysis(
  aQuartic: number,
  bQuad: number,
  xM: number,
  totalEnergyJ: number,
): PotentialWellPointResult {
  const a = Math.max(0.05, aQuartic);
  const b = Math.max(0.1, bQuad);
  const x2 = xM * xM;
  const uJ = a * x2 * x2 - b * x2;
  // F = -dU/dx = -(4a x^3 - 2b x) = 2bx - 4ax^3
  const forceN = 2 * b * xM - 4 * a * x2 * xM;
  const d2Udx2 = 12 * a * x2 - 2 * b;

  const xEqPosM = Math.sqrt(b / (2 * a));
  const minWellEnergyJ = -(b * b) / (4 * a);

  let stability: PotentialWellPointResult['stability'] = 'non-equilibrium';
  if (Math.abs(forceN) < 1e-6) {
    if (d2Udx2 > 1e-6) stability = 'stable';
    else if (d2Udx2 < -1e-6) stability = 'unstable';
    else stability = 'neutral';
  }

  const rawKinetic = totalEnergyJ - uJ;
  const allowed = rawKinetic >= 0;
  const kineticJ = Math.max(0, rawKinetic);

  // Turning points solve a*(x^2)^2 - b*(x^2) - E = 0 -> x^2 = (b ± sqrt(b^2 + 4aE)) / (2a)
  const disc = Math.max(0, b * b + 4 * a * totalEnergyJ);
  const rootOuterSq = Math.max(0, (b + Math.sqrt(disc)) / (2 * a));
  const rootInnerSq = totalEnergyJ < 0 ? Math.max(0, (b - Math.sqrt(disc)) / (2 * a)) : 0;

  return {
    uJ,
    forceN,
    d2Udx2,
    stability,
    kineticJ,
    allowed,
    turningPointInnerX: Math.sqrt(rootInnerSq),
    turningPointOuterX: Math.sqrt(rootOuterSq),
    minWellEnergyJ,
    xEqPosM,
  };
}

export function powerAndEfficiency(
  forceN: number,
  velocityMs: number,
  angleDeg: number,
  efficiencyFraction: number,
): PowerEfficiencyResult {
  const rad = (angleDeg * Math.PI) / 180;
  const instantPowerW = Math.max(0, forceN * velocityMs * Math.cos(rad));
  const eta = Math.max(0.05, Math.min(1, efficiencyFraction));
  const inputPowerW = instantPowerW / eta;
  const wasteHeatW = inputPowerW - instantPowerW;
  return {
    instantPowerW,
    efficiencyPct: eta * 100,
    wasteHeatW,
  };
}

/**
 * Effective potential for central inverse-square gravity:
 * U_eff(r) = -kG / r + L^2 / (2 m r^2)
 * where kG = G M m > 0.
 */
export function effectivePotentialKepler(
  massKg: number,
  kGravityNm2: number,
  angMomentumL: number,
  rM: number,
  totalEnergyJ: number,
): EffectivePotentialResult {
  const m = Math.max(0.1, massKg);
  const kG = Math.max(0.1, kGravityNm2);
  const L = Math.max(0.1, angMomentumL);
  const r = Math.max(0.2, rM);

  const uGravJ = -kG / r;
  const uCentrifugalJ = (L * L) / (2 * m * r * r);
  const uEffJ = uGravJ + uCentrifugalJ;
  // F_eff = -dU_eff/dr = -kG/r^2 + L^2/(m r^3)
  const radialForceN = -kG / (r * r) + (L * L) / (m * r * r * r);

  const rCircularEqM = (L * L) / (m * kG);
  const uEffMinJ = -(m * kG * kG) / (2 * L * L);

  const rawKr = totalEnergyJ - uEffJ;
  const allowed = rawKr >= 0;
  const radialKineticJ = Math.max(0, rawKr);

  let orbitRegime: EffectivePotentialResult['orbitRegime'] = 'bound-elliptical';
  if (totalEnergyJ >= 0) orbitRegime = 'unbound';
  else if (Math.abs(totalEnergyJ - uEffMinJ) <= 1e-4 * Math.abs(uEffMinJ)) {
    orbitRegime = 'circular';
  }

  return {
    uGravJ,
    uCentrifugalJ,
    uEffJ,
    radialForceN,
    rCircularEqM,
    uEffMinJ,
    radialKineticJ,
    allowed,
    orbitRegime,
  };
}
