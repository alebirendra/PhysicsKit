export type ElasticitySupportType = 'simply-supported' | 'cantilever';

export type BucklingBoundaryCondition =
  | 'pinned-pinned'
  | 'fixed-free'
  | 'fixed-pinned'
  | 'fixed-fixed';

export interface StressStrainPointResult {
  strainPct: number;
  strain: number;
  stressMPa: number;
  yieldStrainPct: number;
  ultimateStrainPct: number;
  fractureStrainPct: number;
  elasticStrainPct: number;
  plasticStrainPct: number;
  modulusResilienceKJm3: number;
  strainEnergyDensityKJm3: number;
  regime: 'Elastic' | 'Strain Hardening (Plastic)' | 'Necking' | 'Fractured';
}

export interface AxialPoissonResult {
  areaM2: number;
  areaMm2: number;
  volumeM3: number;
  normalStressMPa: number;
  longitudinalStrain: number;
  lateralStrain: number;
  deltaLMm: number;
  deltaWMm: number;
  deltaHMm: number;
  volumetricStrain: number;
  strainEnergyJ: number;
  energyDensityKJm3: number;
  axialStiffnessMNm: number;
}

export interface ElasticConstantsResult {
  youngsGPa: number;
  nu: number;
  shearGPa: number;
  bulkGPa: number;
  lameLambdaGPa: number;
  identityResidual: number;
}

export interface ShearAndBulkResult {
  constants: ElasticConstantsResult;
  shearStressMPa: number;
  shearStrainRad: number;
  shearAngleDeg: number;
  lateralShiftMm: number;
  shearEnergyDensityKJm3: number;
  volumetricStrain: number;
  volumeChangePct: number;
  sideCompressionPct: number;
  bulkEnergyDensityKJm3: number;
}

export interface BeamBendingResult {
  supportType: ElasticitySupportType;
  secondMomentI: number;
  flexuralRigidityEI: number;
  reactionLeftN: number;
  reactionRightN: number;
  wallMomentNm: number;
  maxMomentNm: number;
  maxBendingStressMPa: number;
  maxDeflectionMm: number;
  minRadiusCurvatureM: number;
  profile: { xNorm: number; deflectionMm: number; momentRatio: number }[];
}

export interface CylinderTorsionResult {
  outerRadiusM: number;
  innerRadiusM: number;
  polarMomentJ: number;
  torsionalRigidityGJ: number;
  twistRad: number;
  twistDeg: number;
  maxShearStressMPa: number;
  innerShearStressMPa: number;
  torsionalEnergyJ: number;
  torsionalStiffnessNmRad: number;
}

export interface EulerBucklingResult {
  boundaryCondition: BucklingBoundaryCondition;
  effectiveLengthFactor: number;
  effectiveLengthM: number;
  areaMm2: number;
  minSecondMomentI: number;
  radiusOfGyrationMm: number;
  slendernessRatio: number;
  criticalLoadKN: number;
  criticalStressMPa: number;
  appliedStressMPa: number;
  loadRatio: number;
  safetyFactor: number;
  isBuckled: boolean;
}

export function analyzeStressStrainCurve(
  strainPct: number,
  youngsGPa: number,
  yieldMPa: number,
  utsMPa: number,
): StressStrainPointResult {
  const E_GPa = Math.max(10, youngsGPa);
  const sigY = Math.max(50, yieldMPa);
  const sigU = Math.max(sigY + 20, utsMPa);

  const eps = Math.max(0, strainPct / 100);
  const epsY = sigY / (1000 * E_GPa);
  const epsU = Math.max(epsY + 0.015, 0.025);
  const epsF = epsU + 0.012;

  let stressMPa = 0;
  let regime: StressStrainPointResult['regime'] = 'Elastic';

  if (eps <= epsY) {
    stressMPa = 1000 * E_GPa * eps;
    regime = 'Elastic';
  } else if (eps <= epsU) {
    const t = (eps - epsY) / (epsU - epsY);
    stressMPa = sigY + (sigU - sigY) * Math.sin((Math.PI / 2) * t);
    regime = 'Strain Hardening (Plastic)';
  } else if (eps < epsF) {
    const t = (eps - epsU) / (epsF - epsU);
    stressMPa = sigU - 0.18 * (sigU - sigY) * t * t;
    regime = 'Necking';
  } else {
    stressMPa = 0;
    regime = 'Fractured';
  }

  const elasticStrain = stressMPa > 0 ? stressMPa / (1000 * E_GPa) : 0;
  const plasticStrain = regime === 'Elastic' ? 0 : Math.max(0, eps - elasticStrain);
  const modulusResilienceKJm3 = (sigY * sigY) / (2 * E_GPa);
  const strainEnergyDensityKJm3 =
    regime === 'Elastic'
      ? (stressMPa * stressMPa) / (2 * E_GPa)
      : modulusResilienceKJm3 + 0.5 * (sigY + stressMPa) * (eps - epsY) * 1000;

  return {
    strainPct: eps * 100,
    strain: eps,
    stressMPa,
    yieldStrainPct: epsY * 100,
    ultimateStrainPct: epsU * 100,
    fractureStrainPct: epsF * 100,
    elasticStrainPct: elasticStrain * 100,
    plasticStrainPct: plasticStrain * 100,
    modulusResilienceKJm3,
    strainEnergyDensityKJm3,
    regime,
  };
}

export function solveAxialAndPoisson(
  forceKN: number,
  lengthM: number,
  widthMm: number,
  heightMm: number,
  youngsGPa: number,
  nu: number,
): AxialPoissonResult {
  const L = Math.max(0.05, lengthM);
  const wMm = Math.max(2, widthMm);
  const hMm = Math.max(2, heightMm);
  const E_GPa = Math.max(0.5, youngsGPa);
  const clampedNu = Math.min(0.495, Math.max(0, nu));

  const areaMm2 = wMm * hMm;
  const areaM2 = areaMm2 * 1e-6;
  const volumeM3 = areaM2 * L;
  const forceN = forceKN * 1000;
  const normalStressPa = forceN / areaM2;
  const normalStressMPa = normalStressPa / 1e6;
  const E_Pa = E_GPa * 1e9;

  const longitudinalStrain = normalStressPa / E_Pa;
  const lateralStrain = -clampedNu * longitudinalStrain;
  const deltaLMm = longitudinalStrain * L * 1000;
  const deltaWMm = lateralStrain * wMm;
  const deltaHMm = lateralStrain * hMm;
  const volumetricStrain = (1 - 2 * clampedNu) * longitudinalStrain;

  const deltaLM = longitudinalStrain * L;
  const strainEnergyJ = 0.5 * forceN * deltaLM;
  const energyDensityKJm3 = (0.5 * normalStressPa * longitudinalStrain) / 1000;
  const axialStiffnessMNm = (E_Pa * areaM2) / L / 1e6;

  return {
    areaM2,
    areaMm2,
    volumeM3,
    normalStressMPa,
    longitudinalStrain,
    lateralStrain,
    deltaLMm,
    deltaWMm,
    deltaHMm,
    volumetricStrain,
    strainEnergyJ,
    energyDensityKJm3,
    axialStiffnessMNm,
  };
}

export function solveElasticConstants(youngsGPa: number, nu: number): ElasticConstantsResult {
  const E = Math.max(0.5, youngsGPa);
  const clampedNu = Math.min(0.495, Math.max(0, nu));
  const shearGPa = E / (2 * (1 + clampedNu));
  const bulkGPa = E / (3 * (1 - 2 * clampedNu));
  const lameLambdaGPa = (E * clampedNu) / ((1 + clampedNu) * (1 - 2 * clampedNu));
  const lhs = 9 / E;
  const rhs = 3 / shearGPa + 1 / bulkGPa;
  return {
    youngsGPa: E,
    nu: clampedNu,
    shearGPa,
    bulkGPa,
    lameLambdaGPa,
    identityResidual: Math.abs(lhs - rhs),
  };
}

export function solveShearAndBulk(
  shearForceKN: number,
  areaCm2: number,
  heightCm: number,
  youngsGPa: number,
  nu: number,
  pressureMPa: number,
): ShearAndBulkResult {
  const constants = solveElasticConstants(youngsGPa, nu);
  const areaM2 = Math.max(0.5, areaCm2) * 1e-4;
  const heightMm = Math.max(1, heightCm) * 10;

  const shearStressPa = (shearForceKN * 1000) / areaM2;
  const shearStressMPa = shearStressPa / 1e6;
  const G_Pa = constants.shearGPa * 1e9;
  const shearStrainRad = shearStressPa / G_Pa;
  const shearAngleDeg = (shearStrainRad * 180) / Math.PI;
  const lateralShiftMm = heightMm * shearStrainRad;
  const shearEnergyDensityKJm3 = (0.5 * shearStressPa * shearStrainRad) / 1000;

  const K_Pa = constants.bulkGPa * 1e9;
  const pPa = Math.max(0, pressureMPa) * 1e6;
  const volumetricStrain = -pPa / K_Pa;
  const volumeChangePct = volumetricStrain * 100;
  const sideCompressionPct = (volumetricStrain / 3) * 100;
  const bulkEnergyDensityKJm3 = (0.5 * pPa * Math.abs(volumetricStrain)) / 1000;

  return {
    constants,
    shearStressMPa,
    shearStrainRad,
    shearAngleDeg,
    lateralShiftMm,
    shearEnergyDensityKJm3,
    volumetricStrain,
    volumeChangePct,
    sideCompressionPct,
    bulkEnergyDensityKJm3,
  };
}

export function solveBeamBending(
  spanM: number,
  loadN: number,
  widthCm: number,
  heightCm: number,
  youngsGPa: number,
  supportType: ElasticitySupportType,
): BeamBendingResult {
  const L = Math.max(0.2, spanM);
  const P = Math.max(0, loadN);
  const b = Math.max(1, widthCm) / 100;
  const h = Math.max(1, heightCm) / 100;
  const c = h / 2;
  const E_Pa = Math.max(1, youngsGPa) * 1e9;

  const secondMomentI = (b * h * h * h) / 12;
  const flexuralRigidityEI = E_Pa * secondMomentI;

  let reactionLeftN = 0;
  let reactionRightN = 0;
  let wallMomentNm = 0;
  let maxMomentNm = 0;
  let maxDeflectionM = 0;

  if (supportType === 'simply-supported') {
    reactionLeftN = P / 2;
    reactionRightN = P / 2;
    maxMomentNm = (P * L) / 4;
    maxDeflectionM = (P * L * L * L) / (48 * flexuralRigidityEI);
  } else {
    reactionLeftN = P;
    reactionRightN = 0;
    wallMomentNm = P * L;
    maxMomentNm = P * L;
    maxDeflectionM = (P * L * L * L) / (3 * flexuralRigidityEI);
  }

  const maxBendingStressMPa = (maxMomentNm * c) / secondMomentI / 1e6;
  const minRadiusCurvatureM = maxMomentNm > 1e-9 ? flexuralRigidityEI / maxMomentNm : Infinity;

  const samples = 21;
  const profile: BeamBendingResult['profile'] = [];
  for (let i = 0; i < samples; i++) {
    const xNorm = i / (samples - 1);
    const x = xNorm * L;
    let wM = 0;
    let momentRatio = 0;
    if (supportType === 'simply-supported') {
      const xs = x <= L / 2 ? x : L - x;
      wM = (P * xs * (3 * L * L - 4 * xs * xs)) / (48 * flexuralRigidityEI);
      momentRatio = 1 - Math.abs(2 * xNorm - 1);
    } else {
      wM = (P * x * x * (3 * L - x)) / (6 * flexuralRigidityEI);
      momentRatio = 1 - xNorm;
    }
    profile.push({
      xNorm,
      deflectionMm: wM * 1000,
      momentRatio,
    });
  }

  return {
    supportType,
    secondMomentI,
    flexuralRigidityEI,
    reactionLeftN,
    reactionRightN,
    wallMomentNm,
    maxMomentNm,
    maxBendingStressMPa,
    maxDeflectionMm: maxDeflectionM * 1000,
    minRadiusCurvatureM,
    profile,
  };
}

export function solveCylinderTorsion(
  torqueNm: number,
  radiusMm: number,
  lengthM: number,
  shearModulusGPa: number,
  hollowInnerFrac = 0,
): CylinderTorsionResult {
  const T = Math.max(0, torqueNm);
  const R = Math.max(3, radiusMm) * 1e-3;
  const innerFrac = Math.min(0.85, Math.max(0, hollowInnerFrac));
  const rInner = R * innerFrac;
  const L = Math.max(0.1, lengthM);
  const G_Pa = Math.max(1, shearModulusGPa) * 1e9;

  const polarMomentJ = (Math.PI / 2) * (Math.pow(R, 4) - Math.pow(rInner, 4));
  const torsionalRigidityGJ = G_Pa * polarMomentJ;
  const twistRad = (T * L) / torsionalRigidityGJ;
  const twistDeg = (twistRad * 180) / Math.PI;
  const maxShearStressMPa = (T * R) / polarMomentJ / 1e6;
  const innerShearStressMPa = (T * rInner) / polarMomentJ / 1e6;
  const torsionalEnergyJ = 0.5 * T * twistRad;
  const torsionalStiffnessNmRad = torsionalRigidityGJ / L;

  return {
    outerRadiusM: R,
    innerRadiusM: rInner,
    polarMomentJ,
    torsionalRigidityGJ,
    twistRad,
    twistDeg,
    maxShearStressMPa,
    innerShearStressMPa,
    torsionalEnergyJ,
    torsionalStiffnessNmRad,
  };
}

export function solveEulerBuckling(
  youngsGPa: number,
  widthMm: number,
  heightMm: number,
  lengthM: number,
  appliedLoadKN: number,
  boundaryCondition: BucklingBoundaryCondition,
): EulerBucklingResult {
  const E_Pa = Math.max(1, youngsGPa) * 1e9;
  const wM = Math.max(2, widthMm) * 1e-3;
  const hM = Math.max(2, heightMm) * 1e-3;
  const L = Math.max(0.2, lengthM);
  const P_N = Math.max(0.01, appliedLoadKN) * 1000;

  const majorDim = Math.max(wM, hM);
  const minorDim = Math.min(wM, hM);
  const areaM2 = wM * hM;
  const minSecondMomentI = (majorDim * minorDim * minorDim * minorDim) / 12;
  const radiusOfGyrationM = Math.sqrt(minSecondMomentI / areaM2);

  const kMap: Record<BucklingBoundaryCondition, number> = {
    'pinned-pinned': 1.0,
    'fixed-free': 2.0,
    'fixed-pinned': 0.7,
    'fixed-fixed': 0.5,
  };
  const effectiveLengthFactor = kMap[boundaryCondition];
  const effectiveLengthM = effectiveLengthFactor * L;
  const slendernessRatio = effectiveLengthM / radiusOfGyrationM;

  const pCrN = (Math.PI * Math.PI * E_Pa * minSecondMomentI) / (effectiveLengthM * effectiveLengthM);
  const criticalLoadKN = pCrN / 1000;
  const criticalStressMPa = pCrN / areaM2 / 1e6;
  const appliedStressMPa = P_N / areaM2 / 1e6;
  const loadRatio = appliedLoadKN / criticalLoadKN;
  const safetyFactor = criticalLoadKN / Math.max(1e-6, appliedLoadKN);

  return {
    boundaryCondition,
    effectiveLengthFactor,
    effectiveLengthM,
    areaMm2: areaM2 * 1e6,
    minSecondMomentI,
    radiusOfGyrationMm: radiusOfGyrationM * 1000,
    slendernessRatio,
    criticalLoadKN,
    criticalStressMPa,
    appliedStressMPa,
    loadRatio,
    safetyFactor,
    isBuckled: appliedLoadKN >= criticalLoadKN,
  };
}
