export type DampingRegime = 'underdamped' | 'critically-damped' | 'overdamped';

export interface DampedSamplePoint {
  t: number;
  x: number;
  v: number;
  envelope: number;
  energy: number;
}

export interface DampedOscillatorResult {
  regime: DampingRegime;
  omega0RadS: number;
  gammaRadS: number;
  dampingRatioZeta: number;
  criticalB: number;
  omegaDRadS: number;
  periodDS: number;
  logDecrementDelta: number;
  qualityFactorQ: number;
  relaxationTimeTauS: number;
  amplitudeDecayTimeS: number;
  xInst: number;
  vInst: number;
  aInst: number;
  energyInstJ: number;
  initialEnergyJ: number;
  energyLossFraction: number;
  envelopeInst: number;
  samples: DampedSamplePoint[];
}

export interface ForcedResponseSample {
  t: number;
  xTransient: number;
  xSteady: number;
  xTotal: number;
  driveScaled: number;
}

export interface ResonanceSweepPoint {
  omegaD: number;
  ratio: number;
  amplitudeM: number;
  phaseLagRad: number;
  avgPowerW: number;
  velocityAmpMs: number;
}

export interface ForcedOscillatorResult {
  omega0RadS: number;
  gammaRadS: number;
  dampingRatioZeta: number;
  qualityFactorQ: number;
  steadyAmplitudeM: number;
  phaseLagRad: number;
  phaseLagDeg: number;
  resonantOmegaAmpRadS: number;
  peakAmplitudeM: number;
  resonantOmegaVelRadS: number;
  bandwidthDeltaOmegaRadS: number;
  avgPowerW: number;
  peakAvgPowerW: number;
  xTransientInstM: number;
  xSteadyInstM: number;
  xTotalInstM: number;
  driveForceInstN: number;
  timeSamples: ForcedResponseSample[];
  sweepPoints: ResonanceSweepPoint[];
}

export interface MechanicalImpedanceResult {
  resistanceRm: number;
  massReactance: number;
  stiffnessReactance: number;
  netReactanceXm: number;
  impedanceMag: number;
  velocityPhaseRad: number;
  velocityPhaseDeg: number;
  displacementPhaseLagDeg: number;
  velocityAmpMs: number;
  displacementAmpM: number;
  avgPowerW: number;
  apparentPowerVA: number;
  reactivePowerVAR: number;
  powerFactor: number;
  isResonant: boolean;
}

function evalFreeDamped(
  regime: DampingRegime,
  omega0: number,
  gamma: number,
  x0: number,
  v0: number,
  t: number,
): { x: number; v: number; env: number } {
  if (regime === 'underdamped') {
    const wd = Math.sqrt(Math.max(1e-12, omega0 * omega0 - gamma * gamma));
    const C1 = x0;
    const C2 = (v0 + gamma * x0) / wd;
    const amp = Math.hypot(C1, C2);
    const exp = Math.exp(-gamma * t);
    const cosT = Math.cos(wd * t);
    const sinT = Math.sin(wd * t);
    const x = exp * (C1 * cosT + C2 * sinT);
    const v = exp * ((-gamma * C1 + wd * C2) * cosT + (-gamma * C2 - wd * C1) * sinT);
    return { x, v, env: amp * exp };
  }

  if (regime === 'critically-damped') {
    const C1 = x0;
    const C2 = v0 + gamma * x0;
    const exp = Math.exp(-gamma * t);
    const x = (C1 + C2 * t) * exp;
    const v = (C2 - gamma * (C1 + C2 * t)) * exp;
    return { x, v, env: Math.abs(x) };
  }

  // overdamped: gamma > omega0
  const s = Math.sqrt(Math.max(1e-12, gamma * gamma - omega0 * omega0));
  const r1 = -gamma + s;
  const r2 = -gamma - s;
  const C1 = (v0 - r2 * x0) / (r1 - r2);
  const C2 = (r1 * x0 - v0) / (r1 - r2);
  const e1 = Math.exp(r1 * t);
  const e2 = Math.exp(r2 * t);
  const x = C1 * e1 + C2 * e2;
  const v = C1 * r1 * e1 + C2 * r2 * e2;
  return { x, v, env: Math.abs(x) };
}

export function classifyDampingRegime(massKg: number, bNsM: number, kNm: number): DampingRegime {
  const m = Math.max(0.05, massKg);
  const k = Math.max(0.1, kNm);
  const b = Math.max(0, bNsM);
  const bCrit = 2 * Math.sqrt(k * m);
  const relDiff = (b - bCrit) / bCrit;
  if (Math.abs(relDiff) < 0.015) return 'critically-damped';
  return b < bCrit ? 'underdamped' : 'overdamped';
}

export function solveDampedOscillator(
  massKg: number,
  kNm: number,
  bNsM: number,
  x0M: number,
  v0Ms: number,
  timeS: number,
  tMax = 10,
  samplesCount = 240,
): DampedOscillatorResult {
  const m = Math.max(0.05, massKg);
  const k = Math.max(0.1, kNm);
  const b = Math.max(0, bNsM);

  const omega0RadS = Math.sqrt(k / m);
  const gammaRadS = b / (2 * m);
  const dampingRatioZeta = gammaRadS / omega0RadS;
  const criticalB = 2 * Math.sqrt(k * m);
  const regime = classifyDampingRegime(m, b, k);

  const omegaDRadS =
    regime === 'underdamped'
      ? Math.sqrt(Math.max(1e-10, omega0RadS * omega0RadS - gammaRadS * gammaRadS))
      : 0;
  const periodDS = omegaDRadS > 1e-6 ? (2 * Math.PI) / omegaDRadS : Infinity;
  const logDecrementDelta = omegaDRadS > 1e-6 ? gammaRadS * periodDS : Infinity;
  const qualityFactorQ = gammaRadS > 1e-8 ? omega0RadS / (2 * gammaRadS) : Infinity;
  const relaxationTimeTauS = gammaRadS > 1e-8 ? 1 / (2 * gammaRadS) : Infinity;
  const amplitudeDecayTimeS = gammaRadS > 1e-8 ? 1 / gammaRadS : Infinity;

  const evalGamma = regime === 'critically-damped' ? omega0RadS : gammaRadS;
  const inst = evalFreeDamped(regime, omega0RadS, evalGamma, x0M, v0Ms, Math.max(0, timeS));
  const aInst = -(k / m) * inst.x - (b / m) * inst.v;
  const initialEnergyJ = 0.5 * m * v0Ms * v0Ms + 0.5 * k * x0M * x0M;
  const energyInstJ = 0.5 * m * inst.v * inst.v + 0.5 * k * inst.x * inst.x;
  const energyLossFraction =
    initialEnergyJ > 1e-12 ? Math.max(0, Math.min(1, 1 - energyInstJ / initialEnergyJ)) : 0;

  const samples: DampedSamplePoint[] = [];
  const N = Math.max(40, samplesCount);
  for (let i = 0; i <= N; i++) {
    const t = (i / N) * tMax;
    const s = evalFreeDamped(regime, omega0RadS, evalGamma, x0M, v0Ms, t);
    const e = 0.5 * m * s.v * s.v + 0.5 * k * s.x * s.x;
    samples.push({
      t,
      x: s.x,
      v: s.v,
      envelope: s.env,
      energy: e,
    });
  }

  return {
    regime,
    omega0RadS,
    gammaRadS,
    dampingRatioZeta,
    criticalB,
    omegaDRadS,
    periodDS,
    logDecrementDelta,
    qualityFactorQ,
    relaxationTimeTauS,
    amplitudeDecayTimeS,
    xInst: inst.x,
    vInst: inst.v,
    aInst,
    energyInstJ,
    initialEnergyJ,
    energyLossFraction,
    envelopeInst: inst.env,
    samples,
  };
}

export function solveForcedOscillator(
  massKg: number,
  kNm: number,
  bNsM: number,
  f0N: number,
  driveOmegaRadS: number,
  x0M: number,
  v0Ms: number,
  timeS: number,
  tMax = 12,
  samplesCount = 280,
): ForcedOscillatorResult {
  const m = Math.max(0.05, massKg);
  const k = Math.max(0.1, kNm);
  const b = Math.max(0.02, bNsM);
  const F0 = Math.max(0, f0N);
  const wd = Math.max(0.05, driveOmegaRadS);

  const omega0RadS = Math.sqrt(k / m);
  const gammaRadS = b / (2 * m);
  const dampingRatioZeta = gammaRadS / omega0RadS;
  const qualityFactorQ = omega0RadS / (2 * gammaRadS);

  const denomSq =
    Math.pow(omega0RadS * omega0RadS - wd * wd, 2) + Math.pow(2 * gammaRadS * wd, 2);
  const steadyAmplitudeM = (F0 / m) / Math.sqrt(Math.max(1e-12, denomSq));
  const phaseLagRad = Math.atan2(2 * gammaRadS * wd, omega0RadS * omega0RadS - wd * wd);
  const phaseLagDeg = (phaseLagRad * 180) / Math.PI;

  const ampRadicand = omega0RadS * omega0RadS - 2 * gammaRadS * gammaRadS;
  const resonantOmegaAmpRadS = ampRadicand > 0 ? Math.sqrt(ampRadicand) : 0;
  const peakDenom =
    resonantOmegaAmpRadS > 0
      ? 2 * gammaRadS * Math.sqrt(Math.max(1e-12, omega0RadS * omega0RadS - gammaRadS * gammaRadS))
      : omega0RadS * omega0RadS;
  const peakAmplitudeM = (F0 / m) / Math.max(1e-12, peakDenom);

  const resonantOmegaVelRadS = omega0RadS;
  const bandwidthDeltaOmegaRadS = 2 * gammaRadS;

  const avgPowerW =
    0.5 * F0 * wd * steadyAmplitudeM * Math.sin(phaseLagRad);
  const peakAvgPowerW = (F0 * F0) / (2 * b);

  // Match initial conditions: x_tr(0) = x0 - x_ss(0), v_tr(0) = v0 - v_ss(0)
  const xSs0 = steadyAmplitudeM * Math.cos(-phaseLagRad);
  const vSs0 = -steadyAmplitudeM * wd * Math.sin(-phaseLagRad);
  const trX0 = x0M - xSs0;
  const trV0 = v0Ms - vSs0;
  const regime = classifyDampingRegime(m, b, k);
  const evalGamma = regime === 'critically-damped' ? omega0RadS : gammaRadS;

  const evalAt = (t: number) => {
    const tr = evalFreeDamped(regime, omega0RadS, evalGamma, trX0, trV0, t);
    const xSteady = steadyAmplitudeM * Math.cos(wd * t - phaseLagRad);
    return {
      xTransient: tr.x,
      xSteady,
      xTotal: tr.x + xSteady,
    };
  };

  const tCur = Math.max(0, timeS);
  const cur = evalAt(tCur);
  const driveForceInstN = F0 * Math.cos(wd * tCur);

  const timeSamples: ForcedResponseSample[] = [];
  const N = Math.max(40, samplesCount);
  const driveNorm = F0 > 1e-8 ? steadyAmplitudeM / F0 : 0;
  for (let i = 0; i <= N; i++) {
    const t = (i / N) * tMax;
    const s = evalAt(t);
    timeSamples.push({
      t,
      xTransient: s.xTransient,
      xSteady: s.xSteady,
      xTotal: s.xTotal,
      driveScaled: F0 * Math.cos(wd * t) * driveNorm,
    });
  }

  const sweepPoints: ResonanceSweepPoint[] = [];
  const wMaxSweep = omega0RadS * 2.4;
  for (let i = 1; i <= 100; i++) {
    const wTest = (i / 100) * wMaxSweep;
    const d2 =
      Math.pow(omega0RadS * omega0RadS - wTest * wTest, 2) + Math.pow(2 * gammaRadS * wTest, 2);
    const ampTest = (F0 / m) / Math.sqrt(Math.max(1e-12, d2));
    const phiTest = Math.atan2(2 * gammaRadS * wTest, omega0RadS * omega0RadS - wTest * wTest);
    const pTest = 0.5 * F0 * wTest * ampTest * Math.sin(phiTest);
    sweepPoints.push({
      omegaD: wTest,
      ratio: wTest / omega0RadS,
      amplitudeM: ampTest,
      phaseLagRad: phiTest,
      avgPowerW: pTest,
      velocityAmpMs: wTest * ampTest,
    });
  }

  return {
    omega0RadS,
    gammaRadS,
    dampingRatioZeta,
    qualityFactorQ,
    steadyAmplitudeM,
    phaseLagRad,
    phaseLagDeg,
    resonantOmegaAmpRadS,
    peakAmplitudeM,
    resonantOmegaVelRadS,
    bandwidthDeltaOmegaRadS,
    avgPowerW,
    peakAvgPowerW,
    xTransientInstM: cur.xTransient,
    xSteadyInstM: cur.xSteady,
    xTotalInstM: cur.xTotal,
    driveForceInstN,
    timeSamples,
    sweepPoints,
  };
}

export function solveMechanicalImpedance(
  massKg: number,
  kNm: number,
  bNsM: number,
  f0N: number,
  driveOmegaRadS: number,
): MechanicalImpedanceResult {
  const m = Math.max(0.05, massKg);
  const k = Math.max(0.1, kNm);
  const b = Math.max(0.02, bNsM);
  const F0 = Math.max(0, f0N);
  const w = Math.max(0.05, driveOmegaRadS);

  const resistanceRm = b;
  const massReactance = m * w;
  const stiffnessReactance = k / w;
  const netReactanceXm = massReactance - stiffnessReactance;
  const impedanceMag = Math.hypot(resistanceRm, netReactanceXm);

  // Z_m = F_complex / v_complex = R_m + i X_m; hence velocity lags force by theta_v
  const velocityPhaseRad = Math.atan2(netReactanceXm, resistanceRm);
  const velocityPhaseDeg = (velocityPhaseRad * 180) / Math.PI;
  const displacementPhaseLagDeg = velocityPhaseDeg + 90;

  const velocityAmpMs = F0 / Math.max(1e-12, impedanceMag);
  const displacementAmpM = velocityAmpMs / w;
  const powerFactor = Math.cos(velocityPhaseRad);
  const apparentPowerVA = 0.5 * F0 * velocityAmpMs;
  const avgPowerW = apparentPowerVA * powerFactor;
  const reactivePowerVAR = apparentPowerVA * Math.sin(velocityPhaseRad);
  const omega0 = Math.sqrt(k / m);
  const isResonant = Math.abs(w - omega0) / omega0 < 0.02;

  return {
    resistanceRm,
    massReactance,
    stiffnessReactance,
    netReactanceXm,
    impedanceMag,
    velocityPhaseRad,
    velocityPhaseDeg,
    displacementPhaseLagDeg,
    velocityAmpMs,
    displacementAmpM,
    avgPowerW,
    apparentPowerVA,
    reactivePowerVAR,
    powerFactor,
    isResonant,
  };
}
