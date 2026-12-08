export const ELEMENTARY_CHARGE_E = 1.602176634e-19;
export const EPSILON_0 = 8.8541878128e-12;
export const MU_0 = 4 * Math.PI * 1e-7;
export const SPEED_OF_LIGHT = 299792458;
export const COULOMB_K = 1 / (4 * Math.PI * EPSILON_0);
export const VACUUM_IMPEDANCE_Z0 = Math.sqrt(MU_0 / EPSILON_0);
export const GRAVITATIONAL_G = 6.6743e-11;
export const PROTON_MASS_KG = 1.67262192369e-27;
export const ELECTRON_MASS_KG = 9.1093837015e-31;

export type MaterialClass = 'conductor' | 'semiconductor' | 'insulator';

export interface ChargeTransferResult {
  netQuantaCount: number;
  netChargeCoulombs: number;
  electronEquivalentCount: number;
  initialTotalMicroC: number;
  finalQ1MicroC: number;
  finalQ2MicroC: number;
  finalTotalMicroC: number;
  electronsTransferred: number;
  isIsolatedConserved: boolean;
}

export function evaluateChargeQuantizationAndTransfer(params: {
  excessQuanta: number;
  q1MicroC: number;
  q2MicroC: number;
  spheresInContact: boolean;
  groundSecondSphere: boolean;
}): ChargeTransferResult {
  const netQuantaCount = Math.round(params.excessQuanta);
  const netChargeCoulombs = netQuantaCount * ELEMENTARY_CHARGE_E;
  const electronEquivalentCount = Math.abs(netQuantaCount);
  const initialTotalMicroC = params.q1MicroC + params.q2MicroC;

  let finalQ1MicroC = params.q1MicroC;
  let finalQ2MicroC = params.q2MicroC;

  if (params.groundSecondSphere) {
    finalQ2MicroC = 0;
    if (params.spheresInContact) {
      finalQ1MicroC = 0;
    }
  } else if (params.spheresInContact) {
    const eq = initialTotalMicroC / 2;
    finalQ1MicroC = eq;
    finalQ2MicroC = eq;
  }

  const finalTotalMicroC = finalQ1MicroC + finalQ2MicroC;
  const deltaQ1Coulombs = (finalQ1MicroC - params.q1MicroC) * 1e-6;
  const electronsTransferred = Math.abs(deltaQ1Coulombs) / ELEMENTARY_CHARGE_E;
  const isIsolatedConserved = Math.abs(finalTotalMicroC - initialTotalMicroC) < 1e-9;

  return {
    netQuantaCount,
    netChargeCoulombs,
    electronEquivalentCount,
    initialTotalMicroC,
    finalQ1MicroC,
    finalQ2MicroC,
    finalTotalMicroC,
    electronsTransferred,
    isIsolatedConserved,
  };
}

export interface MaterialConductionResult {
  materialClass: MaterialClass;
  freeCarrierDensityM3: number;
  driftSpeedMPerS: number;
  conductivitySPerM: number;
  bandGapEv: number;
  boundPolarizationRatio: number;
}

export function evaluateMaterialConduction(params: {
  materialClass: MaterialClass;
  electricFieldVPerM: number;
  temperatureK: number;
}): MaterialConductionResult {
  const E = Math.max(0, params.electricFieldVPerM);
  const T = Math.max(100, params.temperatureK);

  if (params.materialClass === 'conductor') {
    const mobility = 4.3e-3;
    const freeCarrierDensityM3 = 8.5e28;
    const sigma = 5.96e7 * (293 / T);
    return {
      materialClass: 'conductor',
      freeCarrierDensityM3,
      driftSpeedMPerS: mobility * E * (293 / T),
      conductivitySPerM: sigma,
      bandGapEv: 0,
      boundPolarizationRatio: 0.02,
    };
  }

  if (params.materialClass === 'semiconductor') {
    const bandGapEv = 1.12;
    const kBeV = 8.617333262e-5;
    const n300 = 1.5e16;
    const thermalFactor = Math.exp((-bandGapEv / (2 * kBeV)) * (1 / T - 1 / 300));
    const freeCarrierDensityM3 = n300 * thermalFactor;
    const mobility = 0.14;
    const conductivitySPerM = freeCarrierDensityM3 * ELEMENTARY_CHARGE_E * mobility;
    return {
      materialClass: 'semiconductor',
      freeCarrierDensityM3,
      driftSpeedMPerS: mobility * E,
      conductivitySPerM,
      bandGapEv,
      boundPolarizationRatio: 0.35,
    };
  }

  return {
    materialClass: 'insulator',
    freeCarrierDensityM3: 1e6,
    driftSpeedMPerS: 1e-9 * E,
    conductivitySPerM: 1e-13,
    bandGapEv: 8.5,
    boundPolarizationRatio: 0.98,
  };
}

export interface CoulombGravityResult {
  electrostaticForceN: number;
  attractive: boolean;
  gravitationalForceN: number;
  forceRatio: number;
  electricFieldAt2M: number;
}

export function evaluateCoulombAndGravityComparison(params: {
  q1MicroC: number;
  q2MicroC: number;
  separationM: number;
  particleMassKg?: number;
}): CoulombGravityResult {
  const r = Math.max(0.05, params.separationM);
  const q1 = params.q1MicroC * 1e-6;
  const q2 = params.q2MicroC * 1e-6;
  const m = params.particleMassKg ?? PROTON_MASS_KG;

  const electrostaticForceN = (COULOMB_K * q1 * q2) / (r * r);
  const gravitationalForceN = (GRAVITATIONAL_G * m * m) / (r * r);
  const ratio = gravitationalForceN > 0 ? Math.abs(electrostaticForceN) / gravitationalForceN : 0;

  return {
    electrostaticForceN,
    attractive: q1 * q2 < 0,
    gravitationalForceN,
    forceRatio: ratio,
    electricFieldAt2M: (COULOMB_K * q1) / (r * r),
  };
}

export interface LorentzSample {
  t: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  feY: number;
  fbX: number;
  fbY: number;
}

export interface LorentzTrajectoryResult {
  samples: LorentzSample[];
  velocitySelectorSpeed: number;
  cyclotronRadius: number;
  netForceInitialY: number;
}

export function simulateLorentzTrajectory(params: {
  chargeRatioQOverM: number;
  initialVx: number;
  fieldEy: number;
  fieldBz: number;
  totalTime: number;
  steps: number;
}): LorentzTrajectoryResult {
  const qm = params.chargeRatioQOverM;
  const steps = Math.max(10, Math.min(400, Math.round(params.steps)));
  const dt = params.totalTime / steps;

  let x = 0;
  let y = 0;
  let vx = params.initialVx;
  let vy = 0;

  const accel = (cvx: number, cvy: number) => ({
    ax: qm * cvy * params.fieldBz,
    ay: qm * (params.fieldEy - cvx * params.fieldBz),
  });

  const samples: LorentzSample[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = i * dt;
    samples.push({
      t,
      x,
      y,
      vx,
      vy,
      feY: qm * params.fieldEy,
      fbX: qm * vy * params.fieldBz,
      fbY: -qm * vx * params.fieldBz,
    });

    if (i === steps) break;
    const k1v = accel(vx, vy);
    const k1x = { dx: vx, dy: vy };

    const vx2 = vx + 0.5 * dt * k1v.ax;
    const vy2 = vy + 0.5 * dt * k1v.ay;
    const k2v = accel(vx2, vy2);
    const k2x = { dx: vx2, dy: vy2 };

    const vx3 = vx + 0.5 * dt * k2v.ax;
    const vy3 = vy + 0.5 * dt * k2v.ay;
    const k3v = accel(vx3, vy3);
    const k3x = { dx: vx3, dy: vy3 };

    const vx4 = vx + dt * k3v.ax;
    const vy4 = vy + dt * k3v.ay;
    const k4v = accel(vx4, vy4);
    const k4x = { dx: vx4, dy: vy4 };

    x += (dt / 6) * (k1x.dx + 2 * k2x.dx + 2 * k3x.dx + k4x.dx);
    y += (dt / 6) * (k1x.dy + 2 * k2x.dy + 2 * k3x.dy + k4x.dy);
    vx += (dt / 6) * (k1v.ax + 2 * k2v.ax + 2 * k3v.ax + k4v.ax);
    vy += (dt / 6) * (k1v.ay + 2 * k2v.ay + 2 * k3v.ay + k4v.ay);
  }

  const velocitySelectorSpeed =
    Math.abs(params.fieldBz) > 1e-9 ? params.fieldEy / params.fieldBz : Number.POSITIVE_INFINITY;
  const cyclotronRadius =
    Math.abs(qm * params.fieldBz) > 1e-9
      ? Math.abs(params.initialVx / (qm * params.fieldBz))
      : Number.POSITIVE_INFINITY;

  return {
    samples,
    velocitySelectorSpeed,
    cyclotronRadius,
    netForceInitialY: qm * (params.fieldEy - params.initialVx * params.fieldBz),
  };
}

export type EmQuantityId =
  | 'charge'
  | 'electric-field'
  | 'potential'
  | 'magnetic-field'
  | 'capacitance'
  | 'resistance'
  | 'inductance'
  | 'permittivity'
  | 'permeability';

export interface SiDimensionSpec {
  id: EmQuantityId;
  name: string;
  symbol: string;
  unitName: string;
  unitSymbol: string;
  exponents: { kg: number; m: number; s: number; A: number };
  baseSiLatex: string;
  definingRelationLatex: string;
}

export const EM_SI_DIMENSIONS: Record<EmQuantityId, SiDimensionSpec> = {
  charge: {
    id: 'charge',
    name: 'Electric Charge',
    symbol: 'q',
    unitName: 'coulomb',
    unitSymbol: 'C',
    exponents: { kg: 0, m: 0, s: 1, A: 1 },
    baseSiLatex: '\\text{A}\\cdot\\text{s}',
    definingRelationLatex: 'q = \\int I\\,dt',
  },
  'electric-field': {
    id: 'electric-field',
    name: 'Electric Field',
    symbol: '\\mathbf{E}',
    unitName: 'volt per meter',
    unitSymbol: 'V/m = N/C',
    exponents: { kg: 1, m: 1, s: -3, A: -1 },
    baseSiLatex: '\\text{kg}\\cdot\\text{m}\\cdot\\text{s}^{-3}\\cdot\\text{A}^{-1}',
    definingRelationLatex: '\\mathbf{E} = \\mathbf{F}/q',
  },
  potential: {
    id: 'potential',
    name: 'Electric Potential',
    symbol: 'V',
    unitName: 'volt',
    unitSymbol: 'V = J/C',
    exponents: { kg: 1, m: 2, s: -3, A: -1 },
    baseSiLatex: '\\text{kg}\\cdot\\text{m}^2\\cdot\\text{s}^{-3}\\cdot\\text{A}^{-1}',
    definingRelationLatex: 'V = U_e / q',
  },
  'magnetic-field': {
    id: 'magnetic-field',
    name: 'Magnetic Field',
    symbol: '\\mathbf{B}',
    unitName: 'tesla',
    unitSymbol: 'T = N/(A·m)',
    exponents: { kg: 1, m: 0, s: -2, A: -1 },
    baseSiLatex: '\\text{kg}\\cdot\\text{s}^{-2}\\cdot\\text{A}^{-1}',
    definingRelationLatex: 'F = q v B \\sin\\theta',
  },
  capacitance: {
    id: 'capacitance',
    name: 'Capacitance',
    symbol: 'C',
    unitName: 'farad',
    unitSymbol: 'F = C/V',
    exponents: { kg: -1, m: -2, s: 4, A: 2 },
    baseSiLatex: '\\text{kg}^{-1}\\cdot\\text{m}^{-2}\\cdot\\text{s}^{4}\\cdot\\text{A}^{2}',
    definingRelationLatex: 'C = Q / \\Delta V',
  },
  resistance: {
    id: 'resistance',
    name: 'Resistance',
    symbol: 'R',
    unitName: 'ohm',
    unitSymbol: 'Ω = V/A',
    exponents: { kg: 1, m: 2, s: -3, A: -2 },
    baseSiLatex: '\\text{kg}\\cdot\\text{m}^{2}\\cdot\\text{s}^{-3}\\cdot\\text{A}^{-2}',
    definingRelationLatex: 'R = \\Delta V / I',
  },
  inductance: {
    id: 'inductance',
    name: 'Inductance',
    symbol: 'L',
    unitName: 'henry',
    unitSymbol: 'H = Wb/A',
    exponents: { kg: 1, m: 2, s: -2, A: -2 },
    baseSiLatex: '\\text{kg}\\cdot\\text{m}^{2}\\cdot\\text{s}^{-2}\\cdot\\text{A}^{-2}',
    definingRelationLatex: '\\mathcal{E} = -L\\frac{dI}{dt}',
  },
  permittivity: {
    id: 'permittivity',
    name: 'Vacuum Permittivity',
    symbol: '\\varepsilon_0',
    unitName: 'farad per meter',
    unitSymbol: 'F/m',
    exponents: { kg: -1, m: -3, s: 4, A: 2 },
    baseSiLatex: '\\text{kg}^{-1}\\cdot\\text{m}^{-3}\\cdot\\text{s}^{4}\\cdot\\text{A}^{2}',
    definingRelationLatex: 'F = \\frac{q_1 q_2}{4\\pi\\varepsilon_0 r^2}',
  },
  permeability: {
    id: 'permeability',
    name: 'Vacuum Permeability',
    symbol: '\\mu_0',
    unitName: 'newton per ampere squared',
    unitSymbol: 'N/A² = H/m',
    exponents: { kg: 1, m: 1, s: -2, A: -2 },
    baseSiLatex: '\\text{kg}\\cdot\\text{m}\\cdot\\text{s}^{-2}\\cdot\\text{A}^{-2}',
    definingRelationLatex: '\\frac{F}{\\ell} = \\frac{\\mu_0 I_1 I_2}{2\\pi d}',
  },
};

export interface ConstantConsistencyResult {
  cFromConstants: number;
  relativeSpeedError: number;
  impedanceZ0: number;
  coulombConstantKe: number;
  cSquaredDimensions: { kg: number; m: number; s: number; A: number };
  z0Dimensions: { kg: number; m: number; s: number; A: number };
}

export function verifyElectromagneticConstants(): ConstantConsistencyResult {
  const cFromConstants = 1 / Math.sqrt(EPSILON_0 * MU_0);
  const relativeSpeedError = Math.abs(cFromConstants - SPEED_OF_LIGHT) / SPEED_OF_LIGHT;
  const epsDim = EM_SI_DIMENSIONS.permittivity.exponents;
  const muDim = EM_SI_DIMENSIONS.permeability.exponents;

  return {
    cFromConstants,
    relativeSpeedError,
    impedanceZ0: VACUUM_IMPEDANCE_Z0,
    coulombConstantKe: COULOMB_K,
    cSquaredDimensions: {
      kg: -(epsDim.kg + muDim.kg) || 0,
      m: -(epsDim.m + muDim.m) || 0,
      s: -(epsDim.s + muDim.s) || 0,
      A: -(epsDim.A + muDim.A) || 0,
    },
    z0Dimensions: {
      kg: 0.5 * (muDim.kg - epsDim.kg) || 0,
      m: 0.5 * (muDim.m - epsDim.m) || 0,
      s: 0.5 * (muDim.s - epsDim.s) || 0,
      A: 0.5 * (muDim.A - epsDim.A) || 0,
    },
  };
}

export interface MicroMacroResult {
  freeChargeDensity: number;
  boundChargeDensity: number;
  totalChargeDensity: number;
  microscopicFluctuationAmplitude: number;
  macroFieldRatio: number;
}

export function evaluateMicroMacroAveraging(params: {
  freeChargeDensity: number;
  boundChargeDensity: number;
  averagingRadiusNm: number;
}): MicroMacroResult {
  const R = Math.max(0.2, params.averagingRadiusNm);
  const latticeSpacingNm = 0.25;
  const nAtoms = Math.pow((2 * R) / latticeSpacingNm, 3);
  const fluctuation = 1 / Math.sqrt(Math.max(1, nAtoms));
  const total = params.freeChargeDensity + params.boundChargeDensity;
  const macroFieldRatio =
    Math.abs(params.freeChargeDensity) > 1e-6
      ? total / params.freeChargeDensity
      : 1;

  return {
    freeChargeDensity: params.freeChargeDensity,
    boundChargeDensity: params.boundChargeDensity,
    totalChargeDensity: total,
    microscopicFluctuationAmplitude: fluctuation,
    macroFieldRatio,
  };
}

export interface RelativisticFieldBoostResult {
  beta: number;
  gamma: number;
  ePrimeX: number;
  ePrimeY: number;
  bPrimeZ: number;
  invariantOneBefore: number;
  invariantOneAfter: number;
  invariantTwoBefore: number;
  invariantTwoAfter: number;
  chargeInvariant: boolean;
}

/**
 * Lorentz transformation of uniform E = (eX, eY, 0) and cB = (0, 0, cBz)
 * for a frame boosted at speed beta = v/c along +x.
 * Input fields use normalized E-units (so c*B is in the same V/m units as E).
 */
export function transformRelativisticFields(params: {
  eX: number;
  eY: number;
  cBz: number;
  beta: number;
}): RelativisticFieldBoostResult {
  const beta = Math.max(-0.98, Math.min(0.98, params.beta));
  const gamma = 1 / Math.sqrt(1 - beta * beta);

  const ePrimeX = params.eX;
  const ePrimeY = gamma * (params.eY - beta * params.cBz);
  const cBPrimeZ = gamma * (params.cBz - beta * params.eY);

  const invariantOneBefore = params.eX * params.eX + params.eY * params.eY - params.cBz * params.cBz;
  const invariantOneAfter = ePrimeX * ePrimeX + ePrimeY * ePrimeY - cBPrimeZ * cBPrimeZ;

  // Here E = (eX, eY, 0) and cB = (0, 0, cBz), so E . cB is identically 0 in both frames
  const invariantTwoBefore = 0;
  const invariantTwoAfter = 0;

  return {
    beta,
    gamma,
    ePrimeX,
    ePrimeY,
    bPrimeZ: cBPrimeZ,
    invariantOneBefore,
    invariantOneAfter,
    invariantTwoBefore,
    invariantTwoAfter,
    chargeInvariant: true,
  };
}

export function pointChargeBoostedField(thetaRad: number, beta: number): {
  eMagnitudeNorm: number;
  cBMagnitudeNorm: number;
} {
  const b = Math.max(-0.98, Math.min(0.98, beta));
  const gamma = 1 / Math.sqrt(1 - b * b);
  const s = Math.sin(thetaRad);
  const denom = Math.pow(1 - b * b * s * s, 1.5);
  const eMagnitudeNorm = (1 - b * b) / Math.max(1e-6, denom);
  const cBMagnitudeNorm = Math.abs(b * s) * eMagnitudeNorm;
  void gamma;
  return { eMagnitudeNorm, cBMagnitudeNorm };
}
