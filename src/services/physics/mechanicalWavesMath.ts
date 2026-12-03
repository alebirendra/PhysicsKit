export interface TravelingWaveParams {
  amplitudeM: number;
  frequencyHz: number;
  tensionN: number;
  linearDensityKgM: number;
  direction: 1 | -1; // +1 right (+x), -1 left (-x)
  phase0Rad: number;
  xProbeM: number;
  timeS: number;
}

export interface TravelingWaveResult {
  waveSpeed: number;
  omegaRadS: number;
  wavenumberK: number;
  wavelengthM: number;
  periodS: number;
  phaseRad: number;
  yProbeM: number;
  vyProbeMS: number;
  ayProbeMS2: number;
  slopeProbe: number;
  d2yDx2Probe: number;
  linearEnergyDensityJM: number;
  avgPowerW: number;
  instPowerProbeW: number;
}

export function solveTravelingStringWave(p: TravelingWaveParams): TravelingWaveResult {
  const mu = Math.max(1e-5, p.linearDensityKgM);
  const T = Math.max(0.01, p.tensionN);
  const f = Math.max(0.05, p.frequencyHz);
  const A = Math.max(0, p.amplitudeM);

  const waveSpeed = Math.sqrt(T / mu);
  const omega = 2 * Math.PI * f;
  const k = omega / waveSpeed;
  const wavelengthM = waveSpeed / f;
  const periodS = 1 / f;

  // y(x, t) = A sin(kx - dir*omega*t + phi0)
  const dir = p.direction;
  const phase = k * p.xProbeM - dir * omega * p.timeS + p.phase0Rad;

  const y = A * Math.sin(phase);
  const vy = -dir * omega * A * Math.cos(phase);
  const ay = -omega * omega * y;
  const slope = k * A * Math.cos(phase);
  const d2yDx2 = -k * k * y;

  // Total linear energy density: u = 1/2 mu (vy^2 + v^2 (dy/dx)^2) = mu * omega^2 * A^2 * cos^2(phase)
  const u = 0.5 * mu * (vy * vy + T / mu * slope * slope);
  const avgPower = 0.5 * mu * omega * omega * A * A * waveSpeed;
  const instPower = -T * slope * vy; // +dir * T * k * omega * A^2 * cos^2(phase)

  return {
    waveSpeed,
    omegaRadS: omega,
    wavenumberK: k,
    wavelengthM,
    periodS,
    phaseRad: phase,
    yProbeM: y,
    vyProbeMS: vy,
    ayProbeMS2: ay,
    slopeProbe: slope,
    d2yDx2Probe: d2yDx2,
    linearEnergyDensityJM: u,
    avgPowerW: avgPower,
    instPowerProbeW: instPower,
  };
}

export type BoundaryType = 'fixed' | 'free' | 'impedance-step';

export interface ReflectionSuperpositionParams {
  amplitude1M: number;
  amplitude2M: number;
  phaseDiffRad: number;
  frequencyHz: number;
  tensionN: number;
  mu1KgM: number;
  mu2KgM: number;
  boundaryType: BoundaryType;
  stringLengthM: number;
  harmonicN: number;
  xProbeM: number;
  timeS: number;
}

export interface ReflectionSuperpositionResult {
  v1: number;
  v2: number;
  z1: number;
  z2: number;
  reflectionCoeff: number;
  transmissionCoeff: number;
  reflectedPowerRatio: number;
  transmittedPowerRatio: number;
  interferenceAmplitudeM: number;
  fnHz: number;
  lambdaNM: number;
  standingAtProbeM: number;
  standingNodeCount: number;
}

export function solveReflectionAndStanding(
  p: ReflectionSuperpositionParams
): ReflectionSuperpositionResult {
  const T = Math.max(0.01, p.tensionN);
  const mu1 = Math.max(1e-5, p.mu1KgM);
  const mu2 = Math.max(1e-5, p.mu2KgM);
  const L = Math.max(0.1, p.stringLengthM);
  const n = Math.max(1, Math.round(p.harmonicN));

  const v1 = Math.sqrt(T / mu1);
  const v2 = Math.sqrt(T / mu2);
  const z1 = Math.sqrt(T * mu1);
  const z2 = Math.sqrt(T * mu2);

  let r = (z1 - z2) / (z1 + z2);
  let tau = (2 * z1) / (z1 + z2);
  let rPow = r * r;
  let tPow = (z2 / z1) * tau * tau;

  if (p.boundaryType === 'fixed') {
    r = -1;
    tau = 0;
    rPow = 1;
    tPow = 0;
  } else if (p.boundaryType === 'free') {
    r = 1;
    tau = 2;
    rPow = 1;
    tPow = 0;
  }

  const a1 = Math.max(0, p.amplitude1M);
  const a2 = Math.max(0, p.amplitude2M);
  const interferenceAmplitude = Math.sqrt(
    a1 * a1 + a2 * a2 + 2 * a1 * a2 * Math.cos(p.phaseDiffRad)
  );

  const fnHz = (n * v1) / (2 * L);
  const lambdaNM = (2 * L) / n;
  const kn = (n * Math.PI) / L;
  const omegaN = 2 * Math.PI * fnHz;
  const standingAtProbeM = 2 * a1 * Math.sin(kn * p.xProbeM) * Math.cos(omegaN * p.timeS);

  return {
    v1,
    v2,
    z1,
    z2,
    reflectionCoeff: r,
    transmissionCoeff: tau,
    reflectedPowerRatio: rPow,
    transmittedPowerRatio: tPow,
    interferenceAmplitudeM: interferenceAmplitude,
    fnHz,
    lambdaNM,
    standingAtProbeM,
    standingNodeCount: n + 1,
  };
}

export type AcousticMedium = 'air-gas' | 'liquid-fluid' | 'solid-rod';

export interface LongitudinalMediumParams {
  medium: AcousticMedium;
  temperatureK: number; // for air-gas
  gammaGas: number;
  molarMassKgMol: number; // e.g., 0.02897 for air
  bulkModulusGPa: number; // e.g., 2.2 for water
  youngsModulusGPa: number; // e.g., 200 for steel
  densityKgM3: number;
  frequencyHz: number;
  displacementAmpM: number;
  sourcePowerW: number;
  distanceM: number;
}

export interface LongitudinalMediumResult {
  waveSpeedMS: number;
  wavelengthM: number;
  acousticImpedance: number;
  pressureAmplitudePa: number;
  waveIntensityWm2: number;
  sphericalIntensityWm2: number;
  soundLevelDb: number;
}

export function solveLongitudinalAndSound(
  p: LongitudinalMediumParams
): LongitudinalMediumResult {
  const R_GAS = 8.314462618;
  const I0 = 1e-12;
  const rho = Math.max(0.05, p.densityKgM3);
  const f = Math.max(1, p.frequencyHz);
  const omega = 2 * Math.PI * f;

  let v = 343;
  if (p.medium === 'air-gas') {
    const T = Math.max(50, p.temperatureK);
    const M = Math.max(0.002, p.molarMassKgMol);
    v = Math.sqrt((p.gammaGas * R_GAS * T) / M);
  } else if (p.medium === 'liquid-fluid') {
    const B = Math.max(1e6, p.bulkModulusGPa * 1e9);
    v = Math.sqrt(B / rho);
  } else {
    const Y = Math.max(1e6, p.youngsModulusGPa * 1e9);
    v = Math.sqrt(Y / rho);
  }

  const rhoEff =
    p.medium === 'air-gas'
      ? Math.max(0.05, p.densityKgM3) // allow caller density or ideal gas rho
      : rho;

  const wavelengthM = v / f;
  const Z = rhoEff * v;
  const sMax = Math.max(0, p.displacementAmpM);
  const pressureAmplitudePa = Z * omega * sMax;
  const waveIntensityWm2 = 0.5 * Z * omega * omega * sMax * sMax;

  const r = Math.max(0.1, p.distanceM);
  const sphericalIntensityWm2 = Math.max(1e-18, p.sourcePowerW) / (4 * Math.PI * r * r);
  const soundLevelDb = 10 * Math.log10(Math.max(1e-18, sphericalIntensityWm2) / I0);

  return {
    waveSpeedMS: v,
    wavelengthM,
    acousticImpedance: Z,
    pressureAmplitudePa,
    waveIntensityWm2,
    sphericalIntensityWm2,
    soundLevelDb,
  };
}

export type DispersionLaw = 'non-dispersive' | 'deep-water' | 'klein-gordon' | 'stiff-string';

export interface DispersionDopplerParams {
  law: DispersionLaw;
  k0: number;
  deltaK: number;
  omega0Param: number; // cutoff or gravity/stiffness scale
  cRef: number; // reference speed
  dopplerSourceFreqHz: number;
  soundSpeedMS: number;
  vSourceMS: number; // + toward observer, - away
  vObserverMS: number; // + toward source, - away
}

export interface DispersionDopplerResult {
  omega0: number;
  phaseVelocityMS: number;
  groupVelocityMS: number;
  beatWavelengthFactor: number;
  dopplerObservedFreqHz: number;
  dopplerApproachingHz: number;
  dopplerRecedingHz: number;
}

export function solveDispersionAndDoppler(
  p: DispersionDopplerParams
): DispersionDopplerResult {
  const k = Math.max(0.1, p.k0);
  const c = Math.max(0.5, p.cRef);
  const alpha = Math.max(0.1, p.omega0Param);

  let omega0 = c * k;
  let vp = c;
  let vg = c;

  if (p.law === 'deep-water') {
    // omega = sqrt(g * k), where alpha represents g in m/s^2
    const g = alpha;
    omega0 = Math.sqrt(g * k);
    vp = omega0 / k;
    vg = 0.5 * vp;
  } else if (p.law === 'klein-gordon') {
    // omega = sqrt(omega_c^2 + c^2 k^2)
    omega0 = Math.sqrt(alpha * alpha + c * c * k * k);
    vp = omega0 / k;
    vg = (c * c * k) / omega0;
  } else if (p.law === 'stiff-string') {
    // omega = c k sqrt(1 + beta k^2), scale beta = alpha*0.02
    const beta = alpha * 0.02;
    const rad = Math.sqrt(1 + beta * k * k);
    omega0 = c * k * rad;
    vp = omega0 / k;
    vg = c * ((1 + 2 * beta * k * k) / rad);
  }

  const dk = Math.max(0.05, p.deltaK);
  const beatWavelengthFactor = (2 * Math.PI) / dk;

  const vSnd = Math.max(10, p.soundSpeedMS);
  const vs = Math.max(-vSnd * 0.9, Math.min(vSnd * 0.9, p.vSourceMS));
  const vo = Math.max(-vSnd * 0.9, Math.min(vSnd * 0.9, p.vObserverMS));

  // Sign convention: +vo means observer moves toward source; +vs means source moves toward observer
  const dopplerObservedFreqHz = p.dopplerSourceFreqHz * ((vSnd + vo) / (vSnd - vs));
  const dopplerApproachingHz = p.dopplerSourceFreqHz * ((vSnd + Math.abs(vo)) / (vSnd - Math.abs(vs)));
  const dopplerRecedingHz = p.dopplerSourceFreqHz * ((vSnd - Math.abs(vo)) / (vSnd + Math.abs(vs)));

  return {
    omega0,
    phaseVelocityMS: vp,
    groupVelocityMS: vg,
    beatWavelengthFactor,
    dopplerObservedFreqHz,
    dopplerApproachingHz,
    dopplerRecedingHz,
  };
}

export interface ContinuousModesParams {
  lengthM: number;
  waveSpeedMS: number;
  modeAmps: [number, number, number, number]; // A1..A4
  timeS: number;
}

export interface ContinuousModeSummary {
  n: number;
  amplitude: number;
  frequencyHz: number;
  omegaRadS: number;
  energyShare: number;
}

export function solveContinuousStringModes(
  p: ContinuousModesParams
): {
  modes: ContinuousModeSummary[];
  evalY: (x: number) => number;
  fundamentalHz: number;
} {
  const L = Math.max(0.2, p.lengthM);
  const v = Math.max(0.5, p.waveSpeedMS);
  const f1 = v / (2 * L);

  const weighted = p.modeAmps.map((amp, idx) => {
    const n = idx + 1;
    return n * n * amp * amp;
  });
  const totalWeighted = weighted.reduce((acc, w) => acc + w, 0) || 1;

  const modes: ContinuousModeSummary[] = p.modeAmps.map((amp, idx) => {
    const n = idx + 1;
    const freq = n * f1;
    return {
      n,
      amplitude: amp,
      frequencyHz: freq,
      omegaRadS: 2 * Math.PI * freq,
      energyShare: weighted[idx] / totalWeighted,
    };
  });

  const evalY = (x: number): number => {
    let sum = 0;
    for (const m of modes) {
      sum += m.amplitude * Math.sin((m.n * Math.PI * x) / L) * Math.cos(m.omegaRadS * p.timeS);
    }
    return sum;
  };

  return {
    modes,
    evalY,
    fundamentalHz: f1,
  };
}
