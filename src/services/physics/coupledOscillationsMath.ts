export interface TwoCoupledParams {
  m1: number;
  m2: number;
  k1: number;
  k2: number;
  kc: number;
  x10: number;
  x20: number;
  v10: number;
  v20: number;
  timeS: number;
}

export interface TwoCoupledResult {
  omega1: number;
  omega2: number;
  freq1Hz: number;
  freq2Hz: number;
  period1S: number;
  period2S: number;
  lambda1: number;
  lambda2: number;
  /** M-orthonormal eigenvector for mode 1 [v11, v12] */
  mode1: [number, number];
  /** M-orthonormal eigenvector for mode 2 [v21, v22] */
  mode2: [number, number];
  /** Dimensionless amplitude ratios v_i2 / v_i1 */
  ratio1: number;
  ratio2: number;
  /** Normal coordinates q1(t), q2(t) and time derivatives */
  q1: number;
  q2: number;
  q1Dot: number;
  q2Dot: number;
  q1Amp: number;
  q2Amp: number;
  mode1EnergyJ: number;
  mode2EnergyJ: number;
  /** Physical displacements and velocities at timeS */
  x1: number;
  x2: number;
  v1: number;
  v2: number;
  /** Energy partition */
  energy1J: number;
  energy2J: number;
  couplingEnergyJ: number;
  totalEnergyJ: number;
  /** Verification of M-orthogonality and K-orthogonality */
  mOrthogonalityDot: number;
  kOrthogonalityDot: number;
}

export interface CoupledPendulumParams {
  massKg: number;
  lengthM: number;
  gravity: number;
  kc: number;
  attachRatio: number;
  theta10Deg: number;
  theta20Deg: number;
  timeS: number;
}

export interface CoupledPendulumResult {
  omega1: number;
  omega2: number;
  freq1Hz: number;
  freq2Hz: number;
  theta1Deg: number;
  theta2Deg: number;
  qPlusDeg: number;
  qMinusDeg: number;
  effectiveCouplingStiffness: number;
}

export interface CoupledBeatsParams {
  massKg: number;
  k: number;
  kc: number;
  x10: number;
  timeS: number;
}

export interface CoupledBeatsResult {
  omega1: number;
  omega2: number;
  omegaAvg: number;
  omegaMod: number;
  transferTimeS: number;
  beatPeriodS: number;
  x1: number;
  x2: number;
  v1: number;
  v2: number;
  envelope1: number;
  envelope2: number;
  energy1J: number;
  energy2J: number;
  couplingEnergyJ: number;
  totalEnergyJ: number;
  couplingRatio: number;
}

export interface ChainParticleState {
  index: number;
  equilibriumX: number;
  displacement: number;
  velocity: number;
}

export interface ChainModeFrequency {
  modeN: number;
  wavenumberKa: number;
  omegaDiscrete: number;
  omegaContinuous: number;
}

export interface DiscreteChainParams {
  countN: number;
  activeModeN: number;
  massKg: number;
  stiffnessK: number;
  amplitude: number;
  timeS: number;
}

export interface DiscreteChainResult {
  countN: number;
  activeModeN: number;
  omegaActive: number;
  omegaMaxCutoff: number;
  omegaContinuousActive: number;
  periodActiveS: number;
  particles: ChainParticleState[];
  dispersion: ChainModeFrequency[];
}

export function solveTwoCoupledOscillators(params: TwoCoupledParams): TwoCoupledResult {
  const m1 = Math.max(0.05, params.m1);
  const m2 = Math.max(0.05, params.m2);
  const k1 = Math.max(0.1, params.k1);
  const k2 = Math.max(0.1, params.k2);
  const kc = Math.max(0, params.kc);
  const t = params.timeS;

  // Dynamical matrix D = M^-1 K = [[a, b], [c, d]]
  const a = (k1 + kc) / m1;
  const b = -kc / m1;
  const c = -kc / m2;
  const d = (k2 + kc) / m2;

  const trace = a + d;
  const disc = Math.sqrt(Math.max(0, (a - d) * (a - d) + 4 * b * c));
  const lambda1 = Math.max(0, 0.5 * (trace - disc));
  const lambda2 = Math.max(0, 0.5 * (trace + disc));
  const omega1 = Math.sqrt(lambda1);
  const omega2 = Math.sqrt(lambda2);

  let v1: [number, number];
  if (kc < 1e-12) {
    if (k1 / m1 <= k2 / m2) {
      v1 = [1 / Math.sqrt(m1), 0];
    } else {
      v1 = [0, 1 / Math.sqrt(m2)];
    }
  } else {
    // Compare candidate eigenvector columns from (D - lambda1 I) u = 0
    const cand1: [number, number] = [b, lambda1 - a];
    const cand2: [number, number] = [lambda1 - d, c];
    const normSq1 = cand1[0] * cand1[0] + cand1[1] * cand1[1];
    const normSq2 = cand2[0] * cand2[0] + cand2[1] * cand2[1];
    const raw = normSq1 >= normSq2 ? cand1 : cand2;
    const mNorm = Math.sqrt(m1 * raw[0] * raw[0] + m2 * raw[1] * raw[1]);
    let u1 = raw[0] / mNorm;
    let u2 = raw[1] / mNorm;
    if (u1 < 0 || (Math.abs(u1) < 1e-12 && u2 < 0)) {
      u1 = -u1;
      u2 = -u2;
    }
    v1 = [u1, u2];
  }

  // Unique M-orthogonal unit vector to v1 is automatically the mode-2 eigenvector
  let v21 = -v1[1] * Math.sqrt(m2 / m1);
  let v22 = v1[0] * Math.sqrt(m1 / m2);
  if (v21 < 0 || (Math.abs(v21) < 1e-12 && v22 < 0)) {
    v21 = -v21;
    v22 = -v22;
  }
  const v2: [number, number] = [v21, v22];

  const q10 = m1 * v1[0] * params.x10 + m2 * v1[1] * params.x20;
  const q20 = m1 * v2[0] * params.x10 + m2 * v2[1] * params.x20;
  const q1Dot0 = m1 * v1[0] * params.v10 + m2 * v1[1] * params.v20;
  const q2Dot0 = m1 * v2[0] * params.v10 + m2 * v2[1] * params.v20;

  const evalCoord = (q0: number, qd0: number, w: number) => {
    if (w < 1e-9) {
      return {
        q: q0 + qd0 * t,
        qd: qd0,
        amp: Math.abs(q0),
      };
    }
    const cosWt = Math.cos(w * t);
    const sinWt = Math.sin(w * t);
    return {
      q: q0 * cosWt + (qd0 / w) * sinWt,
      qd: -w * q0 * sinWt + qd0 * cosWt,
      amp: Math.hypot(q0, qd0 / w),
    };
  };

  const m1State = evalCoord(q10, q1Dot0, omega1);
  const m2State = evalCoord(q20, q2Dot0, omega2);

  const x1 = m1State.q * v1[0] + m2State.q * v2[0];
  const x2 = m1State.q * v1[1] + m2State.q * v2[1];
  const vel1 = m1State.qd * v1[0] + m2State.qd * v2[0];
  const vel2 = m1State.qd * v1[1] + m2State.qd * v2[1];

  const mode1EnergyJ = 0.5 * (q1Dot0 * q1Dot0 + lambda1 * q10 * q10);
  const mode2EnergyJ = 0.5 * (q2Dot0 * q2Dot0 + lambda2 * q20 * q20);

  const energy1J = 0.5 * m1 * vel1 * vel1 + 0.5 * k1 * x1 * x1;
  const energy2J = 0.5 * m2 * vel2 * vel2 + 0.5 * k2 * x2 * x2;
  const couplingEnergyJ = 0.5 * kc * (x2 - x1) * (x2 - x1);
  const totalEnergyJ = energy1J + energy2J + couplingEnergyJ;

  const mOrthogonalityDot = m1 * v1[0] * v2[0] + m2 * v1[1] * v2[1];
  const kv20 = (k1 + kc) * v2[0] - kc * v2[1];
  const kv21 = -kc * v2[0] + (k2 + kc) * v2[1];
  const kOrthogonalityDot = v1[0] * kv20 + v1[1] * kv21;

  return {
    omega1,
    omega2,
    freq1Hz: omega1 / (2 * Math.PI),
    freq2Hz: omega2 / (2 * Math.PI),
    period1S: omega1 > 1e-9 ? (2 * Math.PI) / omega1 : Infinity,
    period2S: omega2 > 1e-9 ? (2 * Math.PI) / omega2 : Infinity,
    lambda1,
    lambda2,
    mode1: v1,
    mode2: v2,
    ratio1: Math.abs(v1[0]) > 1e-9 ? v1[1] / v1[0] : Infinity,
    ratio2: Math.abs(v2[0]) > 1e-9 ? v2[1] / v2[0] : Infinity,
    q1: m1State.q,
    q2: m2State.q,
    q1Dot: m1State.qd,
    q2Dot: m2State.qd,
    q1Amp: m1State.amp,
    q2Amp: m2State.amp,
    mode1EnergyJ,
    mode2EnergyJ,
    x1,
    x2,
    v1: vel1,
    v2: vel2,
    energy1J,
    energy2J,
    couplingEnergyJ,
    totalEnergyJ,
    mOrthogonalityDot,
    kOrthogonalityDot,
  };
}

export function solveCoupledPendulums(params: CoupledPendulumParams): CoupledPendulumResult {
  const m = Math.max(0.05, params.massKg);
  const L = Math.max(0.2, params.lengthM);
  const g = Math.max(0.5, params.gravity);
  const kc = Math.max(0, params.kc);
  const ratio = Math.min(1, Math.max(0.1, params.attachRatio));
  const t = params.timeS;

  const omega1Sq = g / L;
  const omega2Sq = g / L + (2 * kc * ratio * ratio) / m;
  const omega1 = Math.sqrt(omega1Sq);
  const omega2 = Math.sqrt(omega2Sq);

  const qPlus0 = 0.5 * (params.theta10Deg + params.theta20Deg);
  const qMinus0 = 0.5 * (params.theta10Deg - params.theta20Deg);

  const qPlus = qPlus0 * Math.cos(omega1 * t);
  const qMinus = qMinus0 * Math.cos(omega2 * t);

  return {
    omega1,
    omega2,
    freq1Hz: omega1 / (2 * Math.PI),
    freq2Hz: omega2 / (2 * Math.PI),
    theta1Deg: qPlus + qMinus,
    theta2Deg: qPlus - qMinus,
    qPlusDeg: qPlus,
    qMinusDeg: qMinus,
    effectiveCouplingStiffness: kc * ratio * ratio,
  };
}

export function solveCoupledBeats(params: CoupledBeatsParams): CoupledBeatsResult {
  const m = Math.max(0.05, params.massKg);
  const k = Math.max(0.1, params.k);
  const kc = Math.max(0.01, params.kc);
  const x0 = params.x10;
  const t = params.timeS;

  const omega1 = Math.sqrt(k / m);
  const omega2 = Math.sqrt((k + 2 * kc) / m);
  const omegaAvg = 0.5 * (omega1 + omega2);
  const omegaMod = 0.5 * (omega2 - omega1);

  const cosMod = Math.cos(omegaMod * t);
  const sinMod = Math.sin(omegaMod * t);
  const cosAvg = Math.cos(omegaAvg * t);
  const sinAvg = Math.sin(omegaAvg * t);

  const x1 = x0 * cosMod * cosAvg;
  const x2 = x0 * sinMod * sinAvg;

  const v1 = -x0 * (omegaMod * sinMod * cosAvg + omegaAvg * cosMod * sinAvg);
  const v2 = x0 * (omegaMod * cosMod * sinAvg + omegaAvg * sinMod * cosAvg);

  const energy1J = 0.5 * m * v1 * v1 + 0.5 * k * x1 * x1;
  const energy2J = 0.5 * m * v2 * v2 + 0.5 * k * x2 * x2;
  const couplingEnergyJ = 0.5 * kc * (x2 - x1) * (x2 - x1);
  const totalEnergyJ = energy1J + energy2J + couplingEnergyJ;

  const deltaW = omega2 - omega1;
  return {
    omega1,
    omega2,
    omegaAvg,
    omegaMod,
    transferTimeS: deltaW > 1e-9 ? Math.PI / deltaW : Infinity,
    beatPeriodS: deltaW > 1e-9 ? (2 * Math.PI) / deltaW : Infinity,
    x1,
    x2,
    v1,
    v2,
    envelope1: Math.abs(x0 * cosMod),
    envelope2: Math.abs(x0 * sinMod),
    energy1J,
    energy2J,
    couplingEnergyJ,
    totalEnergyJ,
    couplingRatio: kc / k,
  };
}

export function solveDiscreteChain(params: DiscreteChainParams): DiscreteChainResult {
  const N = Math.max(1, Math.min(20, Math.round(params.countN)));
  const activeModeN = Math.max(1, Math.min(N, Math.round(params.activeModeN)));
  const m = Math.max(0.05, params.massKg);
  const k = Math.max(0.1, params.stiffnessK);
  const baseRate = Math.sqrt(k / m);
  const omegaMaxCutoff = 2 * baseRate;

  const dispersion: ChainModeFrequency[] = [];
  for (let n = 1; n <= N; n += 1) {
    const ka = (n * Math.PI) / (N + 1);
    dispersion.push({
      modeN: n,
      wavenumberKa: ka,
      omegaDiscrete: omegaMaxCutoff * Math.sin(0.5 * ka),
      omegaContinuous: baseRate * ka,
    });
  }

  const activeEntry = dispersion[activeModeN - 1];
  const omegaActive = activeEntry.omegaDiscrete;
  const cosWt = Math.cos(omegaActive * params.timeS);
  const sinWt = Math.sin(omegaActive * params.timeS);

  const particles: ChainParticleState[] = [];
  for (let j = 1; j <= N; j += 1) {
    const shape = Math.sin((j * activeModeN * Math.PI) / (N + 1));
    particles.push({
      index: j,
      equilibriumX: j / (N + 1),
      displacement: params.amplitude * shape * cosWt,
      velocity: -params.amplitude * omegaActive * shape * sinWt,
    });
  }

  return {
    countN: N,
    activeModeN,
    omegaActive,
    omegaMaxCutoff,
    omegaContinuousActive: activeEntry.omegaContinuous,
    periodActiveS: omegaActive > 1e-9 ? (2 * Math.PI) / omegaActive : Infinity,
    particles,
    dispersion,
  };
}
