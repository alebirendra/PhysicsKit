export interface PhasePoint {
  q: number;
  p: number;
}

export interface LiouvilleEnsembleInput {
  timeS: number;
  alphaAnharmonic: number;
  springK: number;
  mass: number;
  patchRadius: number;
  centerQ: number;
  centerP: number;
  stepsPerUnitTime?: number;
}

export interface LiouvilleEnsembleResult {
  boundaryPoints: PhasePoint[];
  interiorPoints: PhasePoint[];
  initialArea: number;
  currentArea: number;
  areaRatio: number;
  meanEnergy: number;
  liouvilleDivergence: number;
}

export interface EnsemblePartitionInput {
  temperatureK: number;
  levelSpacingMeV: number;
  chemicalPotentialMeV: number;
  totalParticlesN: number;
  leftParticlesN: number;
  numLevels?: number;
  ensembleMode: 'microcanonical' | 'canonical' | 'grand-canonical';
}

export interface EnergyLevelStat {
  level: number;
  energyMeV: number;
  degeneracy: number;
  probability: number;
}

export interface EnsemblePartitionResult {
  betaInvMeV: number;
  partitionZ: number;
  grandPartitionZ: number;
  meanEnergyMeV: number;
  freeEnergyMeV: number;
  entropyOverKb: number;
  heatCapacityOverKb: number;
  meanOccupancyN: number;
  numberStdDev: number;
  microMultiplicityLog: number;
  levels: EnergyLevelStat[];
}

export interface MaxwellEquipartitionInput {
  temperatureK: number;
  molarMassGPerMol: number;
  quadraticDof: number;
}

export interface MaxwellEquipartitionResult {
  mostProbableSpeed: number;
  meanSpeed: number;
  rmsSpeed: number;
  singleAxisSigma: number;
  meanEnergyOverKbT: number;
  cvOverR: number;
  pdfPeak: number;
  speedRatioAvgToVp: number;
  speedRatioRmsToVp: number;
}

export interface ErgodicEntropyInput {
  timeS: number;
  omegaRatio: number;
  totalGasParticles: number;
  elapsedSwaps: number;
}

export interface ErgodicEntropyResult {
  timeAvgObservable: number;
  ensembleAvgObservable: number;
  ergodicGap: number;
  isCommensurate: boolean;
  trajectoryHistory: { x: number; y: number }[];
  expectedLeftParticles: number;
  boltzmannEntropyOverKb: number;
  maxEntropyOverKb: number;
  entropyRatio: number;
}

const R_GAS = 8.314462618;
const KB_MEV_PER_K = 8.617333262e-2; // meV / K

export function polygonSignedArea(pts: PhasePoint[]): number {
  if (pts.length < 3) return 0;
  let sum = 0;
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i];
    const b = pts[(i + 1) % pts.length];
    sum += a.q * b.p - b.q * a.p;
  }
  return Math.abs(sum) * 0.5;
}

function verletStep(
  pt: PhasePoint,
  dt: number,
  k: number,
  alpha: number,
  m: number,
): PhasePoint {
  const force = (q: number) => -k * q - alpha * q * q * q;
  const pHalf = pt.p + 0.5 * dt * force(pt.q);
  const qNext = pt.q + (dt / m) * pHalf;
  const pNext = pHalf + 0.5 * dt * force(qNext);
  return { q: qNext, p: pNext };
}

export function solveLiouvilleEnsemble(
  input: LiouvilleEnsembleInput,
): LiouvilleEnsembleResult {
  const m = Math.max(0.2, input.mass);
  const k = Math.max(0.2, input.springK);
  const alpha = Math.max(0, input.alphaAnharmonic);
  const rad = Math.max(0.15, Math.min(1.2, input.patchRadius));
  const tTotal = Math.max(0, input.timeS);
  const dt = 0.02;
  const nSteps = Math.round(tTotal / dt);
  const remDt = tTotal - nSteps * dt;

  const boundaryCount = 32;
  const boundaryInit: PhasePoint[] = Array.from({ length: boundaryCount }, (_, i) => {
    const th = (2 * Math.PI * i) / boundaryCount;
    return {
      q: input.centerQ + rad * Math.cos(th),
      p: input.centerP + rad * Math.sin(th),
    };
  });

  const interiorInit: PhasePoint[] = [];
  for (let ring = 1; ring <= 2; ring++) {
    const r = (rad * ring) / 3;
    const count = ring * 6;
    for (let i = 0; i < count; i++) {
      const th = (2 * Math.PI * i) / count;
      interiorInit.push({
        q: input.centerQ + r * Math.cos(th),
        p: input.centerP + r * Math.sin(th),
      });
    }
  }
  interiorInit.push({ q: input.centerQ, p: input.centerP });

  const evolve = (p0: PhasePoint): PhasePoint => {
    let cur = { ...p0 };
    for (let s = 0; s < nSteps; s++) {
      cur = verletStep(cur, dt, k, alpha, m);
    }
    if (Math.abs(remDt) > 1e-9) {
      cur = verletStep(cur, remDt, k, alpha, m);
    }
    return cur;
  };

  const boundaryPoints = boundaryInit.map(evolve);
  const interiorPoints = interiorInit.map(evolve);
  const initialArea = polygonSignedArea(boundaryInit);
  const currentArea = polygonSignedArea(boundaryPoints);
  const meanEnergy =
    interiorPoints.reduce((acc, pt) => {
      const h = (pt.p * pt.p) / (2 * m) + 0.5 * k * pt.q * pt.q + 0.25 * alpha * pt.q ** 4;
      return acc + h;
    }, 0) / Math.max(1, interiorPoints.length);

  return {
    boundaryPoints,
    interiorPoints,
    initialArea,
    currentArea,
    areaRatio: initialArea > 0 ? currentArea / initialArea : 1,
    meanEnergy,
    liouvilleDivergence: 0,
  };
}

export function logFactorial(n: number): number {
  if (n <= 1) return 0;
  let sum = 0;
  for (let i = 2; i <= n; i++) sum += Math.log(i);
  return sum;
}

export function logBinomial(n: number, k: number): number {
  const kk = Math.max(0, Math.min(n, Math.round(k)));
  const nn = Math.max(0, Math.round(n));
  return logFactorial(nn) - logFactorial(kk) - logFactorial(nn - kk);
}

export function solveEnsemblePartition(
  input: EnsemblePartitionInput,
): EnsemblePartitionResult {
  const T = Math.max(20, input.temperatureK);
  const eps = Math.max(0.5, input.levelSpacingMeV);
  const mu = input.chemicalPotentialMeV;
  const numLevels = Math.max(4, input.numLevels ?? 8);
  const kBT = KB_MEV_PER_K * T; // in meV
  const beta = 1 / kBT;

  const weights: number[] = [];
  const energies: number[] = [];
  const degeneracies: number[] = [];

  for (let n = 0; n < numLevels; n++) {
    const en = n * eps;
    const g = 1; // 1D harmonic oscillator ladder / non-degenerate levels
    energies.push(en);
    degeneracies.push(g);
    weights.push(g * Math.exp(-beta * en));
  }

  const partitionZ = weights.reduce((a, b) => a + b, 0);
  const levels: EnergyLevelStat[] = energies.map((en, i) => ({
    level: i,
    energyMeV: en,
    degeneracy: degeneracies[i],
    probability: weights[i] / partitionZ,
  }));

  const meanEnergyMeV = levels.reduce((acc, lv) => acc + lv.probability * lv.energyMeV, 0);
  const meanE2 = levels.reduce(
    (acc, lv) => acc + lv.probability * lv.energyMeV * lv.energyMeV,
    0,
  );
  const varianceE = Math.max(0, meanE2 - meanEnergyMeV * meanEnergyMeV);
  const heatCapacityOverKb = beta * beta * varianceE;
  const freeEnergyMeV = -kBT * Math.log(partitionZ);

  // Shannon / Gibbs entropy in k_B units: -sum p ln p (microcanonical uses ln Omega)
  const canonicalEntropy = -levels.reduce((acc, lv) => {
    if (lv.probability <= 1e-15) return acc;
    return acc + lv.probability * Math.log(lv.probability);
  }, 0);

  // Grand canonical single-orbital / fermionic-like multi-mode ladder (4 orbitals)
  let logGrandZ = 0;
  let meanOccupancyN = 0;
  let varN = 0;
  for (let k = 0; k < 4; k++) {
    const ek = k * eps;
    const x = beta * (ek - mu);
    const ex = Math.exp(-Math.max(-35, Math.min(35, x)));
    logGrandZ += Math.log(1 + ex);
    const nk = ex / (1 + ex);
    meanOccupancyN += nk;
    varN += nk * (1 - nk);
  }
  const grandPartitionZ = Math.exp(Math.min(40, logGrandZ));

  const Ntot = Math.max(4, Math.round(input.totalParticlesN));
  const nLeft = Math.max(0, Math.min(Ntot, Math.round(input.leftParticlesN)));
  const microMultiplicityLog = logBinomial(Ntot, nLeft);

  const entropyOverKb =
    input.ensembleMode === 'microcanonical' ? microMultiplicityLog : canonicalEntropy;

  return {
    betaInvMeV: kBT,
    partitionZ,
    grandPartitionZ,
    meanEnergyMeV,
    freeEnergyMeV,
    entropyOverKb,
    heatCapacityOverKb,
    meanOccupancyN,
    numberStdDev: Math.sqrt(Math.max(0, varN)),
    microMultiplicityLog,
    levels,
  };
}

export function maxwellSpeedPdf(
  v: number,
  temperatureK: number,
  molarMassGPerMol: number,
): number {
  const vv = Math.max(0, v);
  const T = Math.max(10, temperatureK);
  const M = Math.max(1e-3, molarMassGPerMol * 1e-3);
  const a = M / (2 * R_GAS * T);
  return 4 * Math.PI * Math.pow(a / Math.PI, 1.5) * vv * vv * Math.exp(-a * vv * vv);
}

export function solveMaxwellEquipartition(
  input: MaxwellEquipartitionInput,
): MaxwellEquipartitionResult {
  const T = Math.max(10, input.temperatureK);
  const Mkg = Math.max(1e-3, input.molarMassGPerMol * 1e-3);
  const dof = Math.max(1, input.quadraticDof);
  const vScale2 = (R_GAS * T) / Mkg;
  const mostProbableSpeed = Math.sqrt(2 * vScale2);
  const meanSpeed = Math.sqrt((8 * vScale2) / Math.PI);
  const rmsSpeed = Math.sqrt(3 * vScale2);
  const singleAxisSigma = Math.sqrt(vScale2);
  const pdfPeak = maxwellSpeedPdf(mostProbableSpeed, T, input.molarMassGPerMol);

  return {
    mostProbableSpeed,
    meanSpeed,
    rmsSpeed,
    singleAxisSigma,
    meanEnergyOverKbT: 0.5 * dof,
    cvOverR: 0.5 * dof,
    pdfPeak,
    speedRatioAvgToVp: meanSpeed / mostProbableSpeed,
    speedRatioRmsToVp: rmsSpeed / mostProbableSpeed,
  };
}

export function solveErgodicAndEntropy(
  input: ErgodicEntropyInput,
): ErgodicEntropyResult {
  const ratio = Math.max(0.25, input.omegaRatio);
  const tMax = Math.max(0.5, input.timeS);
  const samples = 240;
  const trajectoryHistory: { x: number; y: number }[] = [];

  // Observable A(x, y) = x^2 where x(t) = cos(t + 0.3), y(t) = cos(ratio * t)
  // On 2D torus, microcanonical phase average <x^2> = 0.5, and joint <x^2 y^2> = 0.25
  // For commensurate 1:1 (ratio = 1), cos(t+0.3)^2 * cos(t)^2 has resonant excess!
  // Let observable be A = cos(theta1) * cos(theta2) + 0.5*cos^2(theta1):
  // Ensemble average over torus (theta1, theta2 in [0, 2pi)^2) is 0 + 0.25 = 0.25.
  // For 1:1 with delta=0, <cos(t)cos(t)> = 0.5 -> excess 0.5 instead of 0!
  let sumA = 0;
  for (let i = 0; i <= samples; i++) {
    const t = (tMax * i) / samples;
    const th1 = t;
    const th2 = ratio * t;
    const x = Math.cos(th1);
    const y = Math.cos(th2);
    trajectoryHistory.push({ x, y });
    sumA += x * y + 0.5 * x * x;
  }
  const timeAvgObservable = sumA / (samples + 1);
  const ensembleAvgObservable = 0.25;

  const isCommensurate =
    Math.abs(ratio - 1) < 0.02 ||
    Math.abs(ratio - 2) < 0.02 ||
    Math.abs(ratio - 0.5) < 0.02;

  const N = Math.max(10, Math.round(input.totalGasParticles));
  const m = Math.max(0, input.elapsedSwaps);
  // Ehrenfest urn expected count starting from n_L(0) = N:
  // n_L(m) = N/2 + (N/2)*(1 - 2/N)^m
  const decay = Math.pow(1 - 2 / N, m);
  const expectedLeftParticles = 0.5 * N * (1 + decay);
  const boltzmannEntropyOverKb = logBinomial(N, Math.round(expectedLeftParticles));
  const maxEntropyOverKb = logBinomial(N, Math.floor(N / 2));

  return {
    timeAvgObservable,
    ensembleAvgObservable,
    ergodicGap: Math.abs(timeAvgObservable - ensembleAvgObservable),
    isCommensurate,
    trajectoryHistory,
    expectedLeftParticles,
    boltzmannEntropyOverKb,
    maxEntropyOverKb,
    entropyRatio: maxEntropyOverKb > 0 ? boltzmannEntropyOverKb / maxEntropyOverKb : 1,
  };
}
