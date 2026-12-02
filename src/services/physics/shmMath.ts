export interface ShmKinematicsEnergyResult {
  omegaRadS: number;
  periodS: number;
  frequencyHz: number;
  phaseRad: number;
  totalPhaseRad: number;
  xM: number;
  vMs: number;
  aMs2: number;
  vMaxMs: number;
  aMaxMs2: number;
  kineticEnergyJ: number;
  potentialEnergyJ: number;
  totalEnergyJ: number;
  kineticFraction: number;
  potentialFraction: number;
  restoringForceN: number;
}

export type SpringArrangement = 'single' | 'series' | 'parallel' | 'vertical';

export interface SpringSystemResult {
  arrangement: SpringArrangement;
  kEffNm: number;
  omegaRadS: number;
  periodS: number;
  frequencyHz: number;
  staticExtensionM: number;
  yFromEquilibriumM: number;
  yTotalStretchM: number;
  vMs: number;
  aMs2: number;
  elasticPotentialJ: number;
  effectiveShmPotentialJ: number;
  kineticEnergyJ: number;
  totalShmEnergyJ: number;
}

export type PendulumKind = 'simple' | 'physical' | 'torsional';

export interface PendulumResult {
  kind: PendulumKind;
  omegaRadS: number;
  periodS: number;
  largeAnglePeriodS: number;
  frequencyHz: number;
  effectiveLengthM: number;
  radiusOfGyrationM: number;
  optimalPivotDistM: number;
  minPhysicalPeriodS: number;
  momentOfInertiaKgM2: number;
  thetaRad: number;
  omegaInstRadS: number;
  alphaRadS2: number;
  restoringTorqueNm: number;
  kineticEnergyJ: number;
  potentialEnergyJ: number;
  totalEnergyJ: number;
}

export type CoordinateShmMode =
  | 'cartesian-x'
  | 'angular-theta'
  | 'circular-projection'
  | 'arc-length-s';

export interface CoordinateShmResult {
  mode: CoordinateShmMode;
  qVal: number;
  qDot: number;
  qDdot: number;
  phasorX: number;
  phasorY: number;
  phaseAngleRad: number;
  periodS: number;
  frequencyHz: number;
}

export type SuperpositionMode = 'collinear' | 'perpendicular-lissajous';

export interface SuperpositionPoint {
  t: number;
  x1: number;
  x2: number;
  xSum: number;
  y: number;
  envelope: number;
}

export interface ShmSuperpositionResult {
  mode: SuperpositionMode;
  x1Inst: number;
  x2Inst: number;
  xSumInst: number;
  yInst: number;
  resAmplitudeEqualOmega: number;
  resPhaseEqualOmegaRad: number;
  beatFreqHz: number;
  beatPeriodS: number;
  carrierFreqHz: number;
  freqRatioLabel: string;
  lissajousShapeLabel: string;
  samples: SuperpositionPoint[];
}

const DEG_TO_RAD = Math.PI / 180;

export function solveShmKinematicsAndEnergy(
  massKg: number,
  kNm: number,
  amplitudeM: number,
  phaseDeg: number,
  timeS: number,
): ShmKinematicsEnergyResult {
  const m = Math.max(0.05, massKg);
  const k = Math.max(0.1, kNm);
  const A = Math.max(0, amplitudeM);
  const phi = phaseDeg * DEG_TO_RAD;
  const omega = Math.sqrt(k / m);
  const periodS = (2 * Math.PI) / omega;
  const frequencyHz = omega / (2 * Math.PI);

  const totalPhaseRad = omega * timeS + phi;
  const cosPhi = Math.cos(totalPhaseRad);
  const sinPhi = Math.sin(totalPhaseRad);

  const xM = A * cosPhi;
  const vMs = -A * omega * sinPhi;
  const aMs2 = -omega * omega * xM;

  const vMaxMs = A * omega;
  const aMaxMs2 = A * omega * omega;

  const kineticEnergyJ = 0.5 * m * vMs * vMs;
  const potentialEnergyJ = 0.5 * k * xM * xM;
  const totalEnergyJ = 0.5 * k * A * A;

  const kineticFraction = totalEnergyJ > 1e-12 ? kineticEnergyJ / totalEnergyJ : 0;
  const potentialFraction = totalEnergyJ > 1e-12 ? potentialEnergyJ / totalEnergyJ : 0;
  const restoringForceN = -k * xM;

  return {
    omegaRadS: omega,
    periodS,
    frequencyHz,
    phaseRad: phi,
    totalPhaseRad,
    xM,
    vMs,
    aMs2,
    vMaxMs,
    aMaxMs2,
    kineticEnergyJ,
    potentialEnergyJ,
    totalEnergyJ,
    kineticFraction,
    potentialFraction,
    restoringForceN,
  };
}

export function solveSpringSystem(
  massKg: number,
  k1Nm: number,
  k2Nm: number,
  arrangement: SpringArrangement,
  gMs2 = 9.81,
  amplitudeM = 0.4,
  phaseDeg = 0,
  timeS = 0,
): SpringSystemResult {
  const m = Math.max(0.05, massKg);
  const k1 = Math.max(0.1, k1Nm);
  const k2 = Math.max(0.1, k2Nm);
  const g = Math.max(0.1, gMs2);
  const A = Math.max(0, amplitudeM);
  const phi = phaseDeg * DEG_TO_RAD;

  let kEffNm = k1;
  if (arrangement === 'series') {
    kEffNm = (k1 * k2) / (k1 + k2);
  } else if (arrangement === 'parallel') {
    kEffNm = k1 + k2;
  }

  const omegaRadS = Math.sqrt(kEffNm / m);
  const periodS = (2 * Math.PI) / omegaRadS;
  const frequencyHz = omegaRadS / (2 * Math.PI);

  const staticExtensionM = arrangement === 'vertical' ? (m * g) / kEffNm : 0;
  const totalPhase = omegaRadS * timeS + phi;
  const yFromEquilibriumM = A * Math.cos(totalPhase);
  const yTotalStretchM = staticExtensionM + yFromEquilibriumM;
  const vMs = -A * omegaRadS * Math.sin(totalPhase);
  const aMs2 = -omegaRadS * omegaRadS * yFromEquilibriumM;

  // Measured with y downward positive from natural spring length (where static stretch = mg/k)
  const elasticPotentialJ = 0.5 * kEffNm * yTotalStretchM * yTotalStretchM;
  const effectiveShmPotentialJ = 0.5 * kEffNm * yFromEquilibriumM * yFromEquilibriumM;
  const kineticEnergyJ = 0.5 * m * vMs * vMs;
  const totalShmEnergyJ = 0.5 * kEffNm * A * A;

  return {
    arrangement,
    kEffNm,
    omegaRadS,
    periodS,
    frequencyHz,
    staticExtensionM,
    yFromEquilibriumM,
    yTotalStretchM,
    vMs,
    aMs2,
    elasticPotentialJ,
    effectiveShmPotentialJ,
    kineticEnergyJ,
    totalShmEnergyJ,
  };
}

export function solvePendulums(
  kind: PendulumKind,
  params: {
    massKg: number;
    lengthM: number;
    gMs2: number;
    pivotDistM: number;
    icmKgM2: number;
    kappaNmRad: number;
    inertiaDiskKgM2: number;
    amplitudeDeg: number;
    timeS: number;
  },
): PendulumResult {
  const m = Math.max(0.05, params.massKg);
  const L = Math.max(0.1, params.lengthM);
  const g = Math.max(0.5, params.gMs2);
  const d = Math.max(0.05, params.pivotDistM);
  const Icm = Math.max(0.005, params.icmKgM2);
  const kappa = Math.max(0.05, params.kappaNmRad);
  const Idisk = Math.max(0.005, params.inertiaDiskKgM2);
  const theta0Rad = Math.max(0.001, params.amplitudeDeg) * DEG_TO_RAD;

  let I = m * L * L;
  let omegaRadS = Math.sqrt(g / L);
  let effectiveLengthM = L;
  const radiusOfGyrationM = Math.sqrt(Icm / m);
  const optimalPivotDistM = radiusOfGyrationM;
  const minPhysicalPeriodS = 2 * Math.PI * Math.sqrt((2 * radiusOfGyrationM) / g);

  if (kind === 'physical') {
    I = Icm + m * d * d;
    effectiveLengthM = I / (m * d);
    omegaRadS = Math.sqrt((m * g * d) / I);
  } else if (kind === 'torsional') {
    I = Idisk;
    omegaRadS = Math.sqrt(kappa / I);
    effectiveLengthM = (g * I) / kappa;
  }

  const periodS = (2 * Math.PI) / omegaRadS;
  const largeAngleFactor =
    kind === 'torsional'
      ? 1
      : 1 + (theta0Rad * theta0Rad) / 16 + (11 * Math.pow(theta0Rad, 4)) / 3072;
  const largeAnglePeriodS = periodS * largeAngleFactor;
  const frequencyHz = 1 / periodS;

  const phase = omegaRadS * params.timeS;
  const thetaRad = theta0Rad * Math.cos(phase);
  const omegaInstRadS = -theta0Rad * omegaRadS * Math.sin(phase);
  const alphaRadS2 = -omegaRadS * omegaRadS * thetaRad;

  const restoringTorqueNm =
    kind === 'torsional'
      ? -kappa * thetaRad
      : kind === 'physical'
        ? -m * g * d * thetaRad
        : -m * g * L * thetaRad;

  const kineticEnergyJ = 0.5 * I * omegaInstRadS * omegaInstRadS;
  const totalEnergyJ = 0.5 * I * omegaRadS * omegaRadS * theta0Rad * theta0Rad;
  const potentialEnergyJ = Math.max(0, totalEnergyJ - kineticEnergyJ);

  return {
    kind,
    omegaRadS,
    periodS,
    largeAnglePeriodS,
    frequencyHz,
    effectiveLengthM,
    radiusOfGyrationM,
    optimalPivotDistM,
    minPhysicalPeriodS,
    momentOfInertiaKgM2: I,
    thetaRad,
    omegaInstRadS,
    alphaRadS2,
    restoringTorqueNm,
    kineticEnergyJ,
    potentialEnergyJ,
    totalEnergyJ,
  };
}

export function solveCoordinateShm(
  mode: CoordinateShmMode,
  amplitude: number,
  omegaRadS: number,
  phaseDeg: number,
  radiusM: number,
  timeS: number,
): CoordinateShmResult {
  const w = Math.max(0.1, omegaRadS);
  const A = Math.max(0.01, amplitude);
  const R = Math.max(0.1, radiusM);
  const phi = phaseDeg * DEG_TO_RAD;
  const phaseAngleRad = w * timeS + phi;

  const cosVal = Math.cos(phaseAngleRad);
  const sinVal = Math.sin(phaseAngleRad);

  const qVal = A * cosVal;
  const qDot = -A * w * sinVal;
  const qDdot = -w * w * qVal;

  const phasorR = mode === 'angular-theta' ? R : A;
  const phasorX = phasorR * cosVal;
  const phasorY = phasorR * sinVal;

  return {
    mode,
    qVal,
    qDot,
    qDdot,
    phasorX,
    phasorY,
    phaseAngleRad,
    periodS: (2 * Math.PI) / w,
    frequencyHz: w / (2 * Math.PI),
  };
}

function approximateRatioLabel(wx: number, wy: number): string {
  const ratio = wy / Math.max(1e-6, wx);
  let bestP = 1;
  let bestQ = 1;
  let bestErr = Infinity;
  for (let q = 1; q <= 6; q++) {
    const p = Math.round(ratio * q);
    if (p >= 1 && p <= 6) {
      const err = Math.abs(ratio - p / q);
      if (err < bestErr) {
        bestErr = err;
        bestP = p;
        bestQ = q;
      }
    }
  }
  return bestErr < 0.03 ? `${bestP}:${bestQ}` : `${ratio.toFixed(2)}:1`;
}

export function solveShmSuperposition(
  mode: SuperpositionMode,
  a1: number,
  a2: number,
  omega1: number,
  omega2: number,
  deltaDeg: number,
  timeS: number,
  tMax = 12,
  samplesCount = 320,
): ShmSuperpositionResult {
  const A1 = Math.max(0, a1);
  const A2 = Math.max(0, a2);
  const w1 = Math.max(0.1, omega1);
  const w2 = Math.max(0.1, omega2);
  const delta = deltaDeg * DEG_TO_RAD;

  const x1Inst = A1 * Math.cos(w1 * timeS);
  const x2Inst = A2 * Math.cos(w2 * timeS + delta);
  const xSumInst = x1Inst + x2Inst;
  const yInst = A2 * Math.cos(w2 * timeS + delta);

  // Phasor addition valid when w1 == w2
  const sumCos = A1 + A2 * Math.cos(delta);
  const sumSin = A2 * Math.sin(delta);
  const resAmplitudeEqualOmega = Math.hypot(sumCos, sumSin);
  const resPhaseEqualOmegaRad = Math.atan2(sumSin, sumCos);

  const beatFreqHz = Math.abs(w1 - w2) / (2 * Math.PI);
  const beatPeriodS = beatFreqHz > 1e-6 ? 1 / beatFreqHz : Infinity;
  const carrierFreqHz = (0.5 * (w1 + w2)) / (2 * Math.PI);

  const ratioStr = approximateRatioLabel(w1, w2);
  let lissajousShapeLabel = `Ratio ωy:ωx = ${ratioStr}`;
  if (Math.abs(w1 - w2) < 0.05) {
    const absDelta = Math.abs((((deltaDeg % 360) + 540) % 360) - 180);
    if (absDelta < 4 || Math.abs(absDelta - 180) < 4) {
      lissajousShapeLabel = 'Straight line (δ = 0° or 180°)';
    } else if (Math.abs(absDelta - 90) < 4 && Math.abs(A1 - A2) < 0.05) {
      lissajousShapeLabel = 'Circle (1:1, A₁ = A₂, δ = ±90°)';
    } else if (Math.abs(absDelta - 90) < 4) {
      lissajousShapeLabel = 'Axis-aligned ellipse (δ = ±90°)';
    } else {
      lissajousShapeLabel = 'Tilted ellipse (1:1)';
    }
  } else if (ratioStr === '2:1') {
    lissajousShapeLabel = Math.abs(deltaDeg % 180 - 90) < 5 ? 'Parabolic arc (2:1, δ = 90°)' : 'Figure-eight curve (2:1)';
  }

  const samples: SuperpositionPoint[] = [];
  const N = Math.max(40, samplesCount);
  const dw = Math.abs(w1 - w2);
  for (let i = 0; i <= N; i++) {
    const t = (i / N) * tMax;
    const v1 = A1 * Math.cos(w1 * t);
    const v2 = A2 * Math.cos(w2 * t + delta);
    const env = Math.sqrt(A1 * A1 + A2 * A2 + 2 * A1 * A2 * Math.cos(dw * t + (w2 >= w1 ? delta : -delta)));
    samples.push({
      t,
      x1: v1,
      x2: v2,
      xSum: v1 + v2,
      y: v2,
      envelope: env,
    });
  }

  return {
    mode,
    x1Inst,
    x2Inst,
    xSumInst,
    yInst,
    resAmplitudeEqualOmega,
    resPhaseEqualOmegaRad,
    beatFreqHz,
    beatPeriodS,
    carrierFreqHz,
    freqRatioLabel: ratioStr,
    lissajousShapeLabel,
    samples,
  };
}
