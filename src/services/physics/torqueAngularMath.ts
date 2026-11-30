export type TorquePulseShape = 'constant' | 'triangle' | 'half-sine';

export interface TorqueMomentArmResult {
  rMag: number;
  fMag: number;
  tauZ: number;
  tauMag: number;
  sense: 'CCW (+)' | 'CW (-)' | 'Zero';
  phiDeg: number;
  momentArm: number;
  fPerp: number;
  fParallel: number;
  lineFootX: number;
  lineFootY: number;
}

export function torqueAndMomentArm(
  rx: number,
  ry: number,
  fx: number,
  fy: number,
): TorqueMomentArmResult {
  const rMag = Math.hypot(rx, ry);
  const fMag = Math.hypot(fx, fy);
  const tauZ = rx * fy - ry * fx;
  const tauMag = Math.abs(tauZ);
  const dot = rx * fx + ry * fy;
  const sense: TorqueMomentArmResult['sense'] =
    tauZ > 1e-6 ? 'CCW (+)' : tauZ < -1e-6 ? 'CW (-)' : 'Zero';

  let phiDeg = 0;
  let momentArm = 0;
  let fPerp = 0;
  let fParallel = 0;
  let lineFootX = 0;
  let lineFootY = 0;

  if (rMag > 1e-9 && fMag > 1e-9) {
    const cosPhi = Math.max(-1, Math.min(1, dot / (rMag * fMag)));
    phiDeg = (Math.acos(cosPhi) * 180) / Math.PI;
    momentArm = tauMag / fMag;
    fPerp = tauMag / rMag;
    fParallel = dot / rMag;
    // Foot of perpendicular from pivot (0,0) onto line r + t*F:
    const tProj = -(rx * fx + ry * fy) / (fMag * fMag);
    lineFootX = rx + tProj * fx;
    lineFootY = ry + tProj * fy;
  }

  return {
    rMag,
    fMag,
    tauZ,
    tauMag,
    sense,
    phiDeg,
    momentArm,
    fPerp,
    fParallel,
    lineFootX,
    lineFootY,
  };
}

export interface ParticleAngularMomentumResult {
  px: number;
  py: number;
  pMag: number;
  lZ: number;
  lMag: number;
  dPerp: number;
  arealVelocity: number;
  sense: 'CCW (+)' | 'CW (-)' | 'Zero';
}

export function particleAngularMomentum2D(
  rx: number,
  ry: number,
  massKg: number,
  vx: number,
  vy: number,
): ParticleAngularMomentumResult {
  const m = Math.max(0.01, massKg);
  const px = m * vx;
  const py = m * vy;
  const pMag = Math.hypot(px, py);
  const lZ = rx * py - ry * px;
  const lMag = Math.abs(lZ);
  const dPerp = pMag > 1e-9 ? lMag / pMag : 0;
  const arealVelocity = lMag / (2 * m);
  const sense: ParticleAngularMomentumResult['sense'] =
    lZ > 1e-6 ? 'CCW (+)' : lZ < -1e-6 ? 'CW (-)' : 'Zero';

  return {
    px,
    py,
    pMag,
    lZ,
    lMag,
    dPerp,
    arealVelocity,
    sense,
  };
}

export interface SystemParticle2D {
  massKg: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
}

export interface SystemAngularMomentumResult {
  totalMass: number;
  rCmX: number;
  rCmY: number;
  vCmX: number;
  vCmY: number;
  pTotX: number;
  pTotY: number;
  lTotalZ: number;
  lOrbitalZ: number;
  lSpinZ: number;
}

/**
 * Computes total angular momentum about origin (originX, originY) and decomposes
 * it via König's theorem into orbital CM angular momentum + internal spin about CM.
 */
export function systemAngularMomentum2D(
  particles: SystemParticle2D[],
  originX = 0,
  originY = 0,
): SystemAngularMomentumResult {
  let totalMass = 0;
  let sumMx = 0;
  let sumMy = 0;
  let pTotX = 0;
  let pTotY = 0;
  let lTotalZ = 0;

  for (const pt of particles) {
    const m = Math.max(0, pt.massKg);
    totalMass += m;
    sumMx += m * pt.x;
    sumMy += m * pt.y;
    pTotX += m * pt.vx;
    pTotY += m * pt.vy;
    const rx = pt.x - originX;
    const ry = pt.y - originY;
    lTotalZ += rx * (m * pt.vy) - ry * (m * pt.vx);
  }

  const rCmX = totalMass > 1e-9 ? sumMx / totalMass : 0;
  const rCmY = totalMass > 1e-9 ? sumMy / totalMass : 0;
  const vCmX = totalMass > 1e-9 ? pTotX / totalMass : 0;
  const vCmY = totalMass > 1e-9 ? pTotY / totalMass : 0;

  const relCmX = rCmX - originX;
  const relCmY = rCmY - originY;
  const lOrbitalZ = relCmX * pTotY - relCmY * pTotX;

  let lSpinZ = 0;
  for (const pt of particles) {
    const m = Math.max(0, pt.massKg);
    const dx = pt.x - rCmX;
    const dy = pt.y - rCmY;
    const dvx = pt.vx - vCmX;
    const dvy = pt.vy - vCmY;
    lSpinZ += dx * (m * dvy) - dy * (m * dvx);
  }

  return {
    totalMass,
    rCmX,
    rCmY,
    vCmX,
    vCmY,
    pTotX,
    pTotY,
    lTotalZ,
    lOrbitalZ,
    lSpinZ,
  };
}

export function originShiftAngularMomentumZ(
  lOriginZ: number,
  newOriginX: number,
  newOriginY: number,
  pTotX: number,
  pTotY: number,
): number {
  // L_O' = L_O - r_O' x P
  return lOriginZ - (newOriginX * pTotY - newOriginY * pTotX);
}

export interface TorqueImpulseStepResult {
  tauNow: number;
  tauAvg: number;
  totalImpulse: number;
  impulseNow: number;
  l0: number;
  lNow: number;
  lFinal: number;
  omegaNow: number;
  omegaFinal: number;
  deltaRotKineticJ: number;
}

export function instantPulseTorque(
  peakTorqueNm: number,
  durationSec: number,
  tSec: number,
  shape: TorquePulseShape,
): number {
  const T = Math.max(0.05, durationSec);
  if (tSec <= 0 || tSec >= T) return 0;
  const u = tSec / T;
  if (shape === 'constant') return peakTorqueNm;
  if (shape === 'triangle') return peakTorqueNm * (1 - Math.abs(2 * u - 1));
  return peakTorqueNm * Math.sin(Math.PI * u);
}

export function torqueImpulseTheoremStep(
  inertiaKgM2: number,
  omega0RadS: number,
  peakTorqueNm: number,
  durationSec: number,
  tSec: number,
  shape: TorquePulseShape,
): TorqueImpulseStepResult {
  const I = Math.max(0.05, inertiaKgM2);
  const T = Math.max(0.05, durationSec);
  const t = Math.max(0, tSec);
  const uClamped = Math.min(1, t / T);

  const avgFraction = shape === 'constant' ? 1 : shape === 'triangle' ? 0.5 : 2 / Math.PI;
  const tauAvg = peakTorqueNm * avgFraction;
  const totalImpulse = tauAvg * T;

  let impulseFrac = 0;
  if (uClamped >= 1) {
    impulseFrac = avgFraction;
  } else if (shape === 'constant') {
    impulseFrac = uClamped;
  } else if (shape === 'triangle') {
    if (uClamped <= 0.5) {
      impulseFrac = uClamped * uClamped;
    } else {
      const rem = 1 - uClamped;
      impulseFrac = 0.5 - rem * rem;
    }
  } else {
    impulseFrac = (1 - Math.cos(Math.PI * uClamped)) / Math.PI;
  }

  const impulseNow = peakTorqueNm * T * impulseFrac;
  const tauNow = instantPulseTorque(peakTorqueNm, T, t, shape);
  const l0 = I * omega0RadS;
  const lNow = l0 + impulseNow;
  const lFinal = l0 + totalImpulse;
  const omegaNow = lNow / I;
  const omegaFinal = lFinal / I;
  const deltaRotKineticJ = 0.5 * I * omegaFinal * omegaFinal - 0.5 * I * omega0RadS * omega0RadS;

  return {
    tauNow,
    tauAvg,
    totalImpulse,
    impulseNow,
    l0,
    lNow,
    lFinal,
    omegaNow,
    omegaFinal,
    deltaRotKineticJ,
  };
}

export interface SkaterSpinResult {
  i1: number;
  i2: number;
  lConst: number;
  omega1: number;
  omega2: number;
  k1: number;
  k2: number;
  workInternalJ: number;
}

export function skaterAngularMomentumState(
  iBodyKgM2: number,
  mArmsKg: number,
  r1Meters: number,
  r2Meters: number,
  omega1RadS: number,
): SkaterSpinResult {
  const iBody = Math.max(0.05, iBodyKgM2);
  const mArms = Math.max(0, mArmsKg);
  const i1 = iBody + mArms * r1Meters * r1Meters;
  const i2 = iBody + mArms * r2Meters * r2Meters;
  const lConst = i1 * omega1RadS;
  const omega2 = lConst / i2;
  const k1 = 0.5 * i1 * omega1RadS * omega1RadS;
  const k2 = 0.5 * i2 * omega2 * omega2;

  return {
    i1,
    i2,
    lConst,
    omega1: omega1RadS,
    omega2,
    k1,
    k2,
    workInternalJ: k2 - k1,
  };
}

export interface BulletRodCaptureResult {
  lInitial: number;
  iRod: number;
  iTotal: number;
  omegaFinal: number;
  kInitial: number;
  kFinal: number;
  energyLostJ: number;
  fractionLostPct: number;
  linearMomentumChangeNs: number;
}

export function bulletRodInelasticCapture(
  mBulletKg: number,
  vBulletMs: number,
  impactDistM: number,
  mRodKg: number,
  rodLengthM: number,
  pivotAtCenter: boolean,
): BulletRodCaptureResult {
  const m = Math.max(0.001, mBulletKg);
  const M = Math.max(0.05, mRodKg);
  const L = Math.max(0.2, rodLengthM);
  const d = Math.max(0, Math.min(pivotAtCenter ? L / 2 : L, impactDistM));

  const iRod = pivotAtCenter ? (M * L * L) / 12 : (M * L * L) / 3;
  const iTotal = iRod + m * d * d;
  const lInitial = m * vBulletMs * d;
  const omegaFinal = iTotal > 1e-9 ? lInitial / iTotal : 0;

  const kInitial = 0.5 * m * vBulletMs * vBulletMs;
  const kFinal = 0.5 * iTotal * omegaFinal * omegaFinal;
  const energyLostJ = Math.max(0, kInitial - kFinal);
  const fractionLostPct = kInitial > 1e-9 ? (energyLostJ / kInitial) * 100 : 0;

  // Pivot pin horizontal impulse change on (bullet + rod) system: P_f - P_i
  const xCmRod = pivotAtCenter ? 0 : L / 2;
  const pFinal = (M * xCmRod + m * d) * omegaFinal;
  const linearMomentumChangeNs = pFinal - m * vBulletMs;

  return {
    lInitial,
    iRod,
    iTotal,
    omegaFinal,
    kInitial,
    kFinal,
    energyLostJ,
    fractionLostPct,
    linearMomentumChangeNs,
  };
}

export interface EllipticalOrbitKeplerResult {
  semiMajorA: number;
  eccentricity: number;
  rPerihelion: number;
  rAphelion: number;
  vPerihelionFactor: number;
  vAphelionFactor: number;
  speedRatioVpOverVa: number;
  rNow: number;
  speedFactorNow: number;
}

/**
 * Normalized Keplerian ellipse properties (in units where sqrt(GM/a) = 1 baseline).
 */
export function ellipticalOrbitKeplerState(
  semiMajorA: number,
  eccentricity: number,
  trueAnomalyRad: number,
): EllipticalOrbitKeplerResult {
  const a = Math.max(0.5, semiMajorA);
  const e = Math.max(0, Math.min(0.75, eccentricity));
  const rPerihelion = a * (1 - e);
  const rAphelion = a * (1 + e);
  const speedRatioVpOverVa = (1 + e) / Math.max(1e-6, 1 - e);
  const vPerihelionFactor = Math.sqrt((1 + e) / Math.max(1e-6, 1 - e));
  const vAphelionFactor = Math.sqrt((1 - e) / (1 + e));
  const rNow = (a * (1 - e * e)) / (1 + e * Math.cos(trueAnomalyRad));
  // Vis-viva relative to circular speed at radius a: sqrt(2a/r - 1)
  const speedFactorNow = Math.sqrt(Math.max(0, (2 * a) / rNow - 1));

  return {
    semiMajorA: a,
    eccentricity: e,
    rPerihelion,
    rAphelion,
    vPerihelionFactor,
    vAphelionFactor,
    speedRatioVpOverVa,
    rNow,
    speedFactorNow,
  };
}
