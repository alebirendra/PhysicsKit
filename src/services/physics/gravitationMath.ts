export const G_CONST = 6.6743e-11; // m^3 / (kg * s^2)
export const EARTH_MASS_KG = 5.9722e24;
export const EARTH_RADIUS_M = 6.371e6;

export type ContinuousMassShape = 'ring' | 'disk' | 'rod';
export type SphericalBodyModel = 'solid-uniform' | 'hollow-shell' | 'thick-shell';
export type SelfEnergyModel = 'uniform-sphere' | 'core-mantle' | 'polytrope-n1';
export type PoissonRegionModel = 'uniform-sphere' | 'central-cavity';

export interface UniversalGravitationResult {
  forceN: number;
  fieldAtM2MS2: number;
  potentialAtM2JPerKg: number;
  potentialEnergyJ: number;
  circularSpeedKmS: number;
  escapeSpeedKmS: number;
  inverseSquareFactor: number;
}

/**
 * Computes Newton's universal gravitational force, field, potential, and circular/escape speeds
 * between mass m1 (in units of 10^24 kg) and m2 (in kg) separated by distanceKm (km).
 */
export function solveUniversalGravitation(
  m1_1e24Kg: number,
  m2Kg: number,
  distanceKm: number,
  referenceDistKm = 6371,
): UniversalGravitationResult {
  const M1 = Math.max(0.01, m1_1e24Kg) * 1e24;
  const m2 = Math.max(0.1, m2Kg);
  const r = Math.max(100, distanceKm) * 1000;
  const rRef = Math.max(100, referenceDistKm) * 1000;

  const field = (G_CONST * M1) / (r * r);
  const forceN = field * m2;
  const potential = -(G_CONST * M1) / r;
  const potentialEnergyJ = potential * m2;
  const circularSpeedKmS = Math.sqrt((G_CONST * M1) / r) / 1000;
  const escapeSpeedKmS = Math.sqrt((2 * G_CONST * M1) / r) / 1000;
  const inverseSquareFactor = (rRef / r) * (rRef / r);

  return {
    forceN,
    fieldAtM2MS2: field,
    potentialAtM2JPerKg: potential,
    potentialEnergyJ,
    circularSpeedKmS,
    escapeSpeedKmS,
    inverseSquareFactor,
  };
}

export interface GravityPotentialEnergyResult {
  rMeters: number;
  fieldMS2: number;
  potentialMJPerKg: number;
  potentialEnergyGJ: number;
  kineticEnergyGJ: number;
  totalEnergyGJ: number;
  escapeSpeedKmS: number;
  circularSpeedKmS: number;
  isBound: boolean;
  workToEscapeGJ: number;
}

/**
 * Evaluates gravitational field g(r), potential Phi(r), potential energy U(r),
 * kinetic energy K, and total energy E = K + U at radial ratio r / R for a uniform planet.
 */
export function solveGravityPotentialAndEnergy(
  mass_1e24Kg: number,
  radiusKm: number,
  probeMassKg: number,
  rRatio: number,
  speedKmS: number,
): GravityPotentialEnergyResult {
  const M = Math.max(0.05, mass_1e24Kg) * 1e24;
  const R = Math.max(500, radiusKm) * 1000;
  const m = Math.max(1, probeMassKg);
  const ratio = Math.max(0.05, rRatio);
  const r = ratio * R;
  const v = Math.max(0, speedKmS) * 1000;

  let fieldMS2: number;
  let potentialJPerKg: number;
  if (ratio >= 1) {
    fieldMS2 = (G_CONST * M) / (r * r);
    potentialJPerKg = -(G_CONST * M) / r;
  } else {
    fieldMS2 = (G_CONST * M * r) / (R * R * R);
    potentialJPerKg = -((G_CONST * M) / (2 * R * R * R)) * (3 * R * R - r * r);
  }

  const potentialEnergyJ = m * potentialJPerKg;
  const kineticEnergyJ = 0.5 * m * v * v;
  const totalEnergyJ = kineticEnergyJ + potentialEnergyJ;
  const escapeSpeedMS = Math.sqrt(Math.max(0, -2 * potentialJPerKg));
  const circularSpeedMS = ratio >= 1 ? Math.sqrt((G_CONST * M) / r) : Math.sqrt(fieldMS2 * r);

  return {
    rMeters: r,
    fieldMS2,
    potentialMJPerKg: potentialJPerKg / 1e6,
    potentialEnergyGJ: potentialEnergyJ / 1e9,
    kineticEnergyGJ: kineticEnergyJ / 1e9,
    totalEnergyGJ: totalEnergyJ / 1e9,
    escapeSpeedKmS: escapeSpeedMS / 1000,
    circularSpeedKmS: circularSpeedMS / 1000,
    isBound: totalEnergyJ < 0,
    workToEscapeGJ: Math.max(0, -totalEnergyJ) / 1e9,
  };
}

export interface ContinuousDistributionResult {
  shape: ContinuousMassShape;
  fieldMS2: number;
  potentialJPerKg: number;
  pointMassFieldMS2: number;
  ratioToPointMass: number;
  peakFieldDistanceM: number;
  samples: { distM: number; gActual: number; gPoint: number; absPhi: number }[];
}

/**
 * Exact on-axis gravitational field & potential for:
 *  - 'ring': thin circular ring of radius `sizeM` at axial distance `distanceM`
 *  - 'disk': uniform circular disk of radius `sizeM` at axial distance `distanceM`
 *  - 'rod': thin uniform rod of length `sizeM` at distance `distanceM` past one end
 */
export function solveContinuousDistribution(
  shape: ContinuousMassShape,
  totalMassKg: number,
  sizeM: number,
  distanceM: number,
): ContinuousDistributionResult {
  const M = Math.max(1, totalMassKg);
  const a = Math.max(0.2, sizeM);
  const z = Math.max(0.15, distanceM);

  const evalPoint = (dist: number): { g: number; phi: number; gPt: number } => {
    const r = Math.max(0.1, dist);
    if (shape === 'ring') {
      const denom = Math.sqrt(r * r + a * a);
      return {
        g: (G_CONST * M * r) / (denom * denom * denom),
        phi: -(G_CONST * M) / denom,
        gPt: (G_CONST * M) / (r * r),
      };
    }
    if (shape === 'disk') {
      const hyp = Math.sqrt(r * r + a * a);
      return {
        g: ((2 * G_CONST * M) / (a * a)) * (1 - r / hyp),
        phi: -((2 * G_CONST * M) / (a * a)) * (hyp - r),
        gPt: (G_CONST * M) / (r * r),
      };
    }
    // rod: distance r from near end; center is at r + a/2
    const centerDist = r + a / 2;
    return {
      g: (G_CONST * M) / (r * (r + a)),
      phi: -((G_CONST * M) / a) * Math.log((r + a) / r),
      gPt: (G_CONST * M) / (centerDist * centerDist),
    };
  };

  const current = evalPoint(z);
  const maxSampleDist = Math.max(a * 3.5, z * 1.4);
  const samples: { distM: number; gActual: number; gPoint: number; absPhi: number }[] = [];
  const steps = 40;
  for (let i = 1; i <= steps; i++) {
    const d = (i / steps) * maxSampleDist;
    const ev = evalPoint(d);
    samples.push({
      distM: d,
      gActual: ev.g,
      gPoint: ev.gPt,
      absPhi: Math.abs(ev.phi),
    });
  }

  return {
    shape,
    fieldMS2: current.g,
    potentialJPerKg: current.phi,
    pointMassFieldMS2: current.gPt,
    ratioToPointMass: current.gPt > 0 ? current.g / current.gPt : 0,
    peakFieldDistanceM: shape === 'ring' ? a / Math.SQRT2 : 0,
    samples,
  };
}

export interface SphericalShellGaussResult {
  model: SphericalBodyModel;
  probeRadiusKm: number;
  surfaceFieldMS2: number;
  enclosedMassFrac: number;
  enclosedMass_1e24Kg: number;
  fieldMS2: number;
  gaussFlux_1e14: number; // Phi_g = -4*pi*G*M_enc in units of 10^14 m^3/s^2
  potentialMJPerKg: number;
  regionLabel: 'cavity' | 'material' | 'exterior';
  profile: { rRatio: number; gRatio: number; absPhiRatio: number; mEncFrac: number }[];
}

/**
 * Evaluates Gauss's Law for Gravitation and the Shell Theorem across:
 *  - 'solid-uniform': uniform density sphere of radius R and total mass M
 *  - 'hollow-shell': infinitesimally thin spherical shell of radius R and mass M
 *  - 'thick-shell': uniform density thick shell with inner radius R_in = innerFrac * R and outer radius R
 */
export function solveSphericalShellGauss(
  model: SphericalBodyModel,
  mass_1e24Kg: number,
  outerRadiusKm: number,
  innerFrac: number,
  probeRatio: number,
): SphericalShellGaussResult {
  const M = Math.max(0.05, mass_1e24Kg) * 1e24;
  const R = Math.max(500, outerRadiusKm) * 1000;
  const fIn = model === 'hollow-shell' ? 0.999 : model === 'solid-uniform' ? 0 : Math.min(0.85, Math.max(0.15, innerFrac));
  const Rin = fIn * R;
  const gSurf = (G_CONST * M) / (R * R);
  const phiSurfMag = (G_CONST * M) / R;

  const evalAt = (ratio: number) => {
    const x = Math.max(0.01, ratio);
    const r = x * R;
    let mEncFrac = 1;
    let regionLabel: 'cavity' | 'material' | 'exterior' = 'exterior';

    if (model === 'solid-uniform') {
      if (x < 1) {
        mEncFrac = x * x * x;
        regionLabel = 'material';
      }
      const g = (G_CONST * M * mEncFrac) / (r * r);
      const phi = x >= 1 ? -(G_CONST * M) / r : -((G_CONST * M) / (2 * R)) * (3 - x * x);
      return { mEncFrac, g, phi, regionLabel };
    }

    if (model === 'hollow-shell') {
      if (x < 1) {
        mEncFrac = 0;
        regionLabel = 'cavity';
        return { mEncFrac, g: 0, phi: -(G_CONST * M) / R, regionLabel };
      }
      return { mEncFrac: 1, g: (G_CONST * M) / (r * r), phi: -(G_CONST * M) / r, regionLabel: 'exterior' as const };
    }

    // thick-shell between fIn and 1
    const denom = 1 - fIn * fIn * fIn;
    if (x <= fIn) {
      mEncFrac = 0;
      regionLabel = 'cavity';
      const phiCavity = -((1.5 * G_CONST * M) / R) * ((1 - fIn * fIn) / denom);
      return { mEncFrac, g: 0, phi: phiCavity, regionLabel };
    }
    if (x < 1) {
      mEncFrac = (x * x * x - fIn * fIn * fIn) / denom;
      regionLabel = 'material';
      const g = (G_CONST * M * mEncFrac) / (r * r);
      // Phi(r) inside thick shell: -(GM / (R * (1 - fIn^3))) * (3/2 - x^2/2 - fIn^3 / x)
      const phi = -((G_CONST * M) / (R * denom)) * (1.5 - 0.5 * x * x - (fIn * fIn * fIn) / x);
      return { mEncFrac, g, phi, regionLabel };
    }
    return { mEncFrac: 1, g: (G_CONST * M) / (r * r), phi: -(G_CONST * M) / r, regionLabel: 'exterior' as const };
  };

  const cur = evalAt(probeRatio);
  const mEncKg = cur.mEncFrac * M;
  const gaussFlux = -4 * Math.PI * G_CONST * mEncKg;

  const profile: { rRatio: number; gRatio: number; absPhiRatio: number; mEncFrac: number }[] = [];
  for (let i = 1; i <= 50; i++) {
    const rr = (i / 50) * 2.5;
    const p = evalAt(rr);
    profile.push({
      rRatio: rr,
      gRatio: gSurf > 0 ? p.g / gSurf : 0,
      absPhiRatio: phiSurfMag > 0 ? Math.abs(p.phi) / phiSurfMag : 0,
      mEncFrac: p.mEncFrac,
    });
  }

  return {
    model,
    probeRadiusKm: (probeRatio * R) / 1000,
    surfaceFieldMS2: gSurf,
    enclosedMassFrac: cur.mEncFrac,
    enclosedMass_1e24Kg: mEncKg / 1e24,
    fieldMS2: cur.g,
    gaussFlux_1e14: mEncKg === 0 ? 0 : gaussFlux / 1e14,
    potentialMJPerKg: cur.phi / 1e6,
    regionLabel: cur.regionLabel,
    profile,
  };
}

export interface PoissonLaplaceResult {
  regionModel: PoissonRegionModel;
  densityKgM3: number;
  laplacianPhiS2: number; // nabla^2 Phi in 10^-6 s^-2
  radialSecondDerivS2: number; // d^2 Phi / dr^2 in 10^-6 s^-2
  curvatureTermS2: number; // (2/r)(d Phi / dr) in 10^-6 s^-2
  isLaplaceVacuum: boolean;
  potentialMJPerKg: number;
  fieldMS2: number;
}

/**
 * Evaluates Poisson's equation (nabla^2 Phi = 4*pi*G*rho) vs Laplace's equation (nabla^2 Phi = 0)
 * in spherical coordinates: d^2 Phi/dr^2 + (2/r)(d Phi/dr) = 4*pi*G*rho(r).
 */
export function solvePoissonLaplace(
  regionModel: PoissonRegionModel,
  mass_1e24Kg: number,
  outerRadiusKm: number,
  probeRatio: number,
  cavityFrac = 0.4,
): PoissonLaplaceResult {
  const M = Math.max(0.05, mass_1e24Kg) * 1e24;
  const R = Math.max(500, outerRadiusKm) * 1000;
  const x = Math.max(0.05, probeRatio);
  const r = x * R;
  const fIn = regionModel === 'central-cavity' ? Math.min(0.75, Math.max(0.2, cavityFrac)) : 0;
  const denom = 1 - fIn * fIn * fIn;
  const rho0 = M / ((4 / 3) * Math.PI * R * R * R * denom);

  const inMaterial = regionModel === 'uniform-sphere' ? x <= 1 : x >= fIn && x <= 1;
  const rhoLocal = inMaterial ? rho0 : 0;

  let g = 0;
  let phi = 0;
  let d2Phi = 0;
  let curvTerm = 0;

  if (regionModel === 'uniform-sphere') {
    if (x <= 1) {
      const k = (G_CONST * M) / (R * R * R);
      g = k * r;
      phi = -0.5 * k * (3 * R * R - r * r);
      d2Phi = k;
      curvTerm = 2 * k;
    } else {
      g = (G_CONST * M) / (r * r);
      phi = -(G_CONST * M) / r;
      d2Phi = -(2 * G_CONST * M) / (r * r * r);
      curvTerm = (2 * G_CONST * M) / (r * r * r);
    }
  } else {
    if (x < fIn) {
      g = 0;
      phi = -((1.5 * G_CONST * M) / R) * ((1 - fIn * fIn) / denom);
      d2Phi = 0;
      curvTerm = 0;
    } else if (x <= 1) {
      const Rin = fIn * R;
      const mEnc = (M * (x * x * x - fIn * fIn * fIn)) / denom;
      g = (G_CONST * mEnc) / (r * r);
      phi = -((G_CONST * M) / (R * denom)) * (1.5 - 0.5 * x * x - (fIn * fIn * fIn) / x);
      const fourPiGRho = 4 * Math.PI * G_CONST * rho0;
      // dPhi/dr = g(r) = (4*pi*G*rho0/3)*(r - Rin^3/r^2); d2Phi/dr2 = (4*pi*G*rho0/3)*(1 + 2*Rin^3/r^3)
      d2Phi = (fourPiGRho / 3) * (1 + (2 * (Rin * Rin * Rin)) / (r * r * r));
      curvTerm = ((2 * fourPiGRho) / 3) * (1 - (Rin * Rin * Rin) / (r * r * r));
    } else {
      g = (G_CONST * M) / (r * r);
      phi = -(G_CONST * M) / r;
      d2Phi = -(2 * G_CONST * M) / (r * r * r);
      curvTerm = (2 * G_CONST * M) / (r * r * r);
    }
  }

  const laplacian = 4 * Math.PI * G_CONST * rhoLocal;

  return {
    regionModel,
    densityKgM3: rhoLocal,
    laplacianPhiS2: laplacian * 1e6,
    radialSecondDerivS2: d2Phi * 1e6,
    curvatureTermS2: curvTerm * 1e6,
    isLaplaceVacuum: !inMaterial,
    potentialMJPerKg: phi / 1e6,
    fieldMS2: g,
  };
}

export interface SelfAndBindingEnergyResult {
  model: SelfEnergyModel;
  dimensionlessFactorKg: number; // k_g in U_self = -k_g * G * M^2 / R
  selfEnergy_1e32J: number; // negative
  bindingEnergy_1e32J: number; // positive = -U_self
  earthReferenceRatio: number; // E_b / E_b(Earth uniform)
  surfacePotentialMJPerKg: number;
  shellAssemblyFractionAtHalfR: number;
}

/**
 * Computes gravitational self-energy U_self = -k_g G M^2 / R and binding energy E_b = -U_self
 * across:
 *  - 'uniform-sphere': constant density, k_g = 3/5 = 0.600
 *  - 'core-mantle': Earth-like differentiated body (33% mass in dense core of radius 0.545 R), numerically integrated k_g
 *  - 'polytrope-n1': n=1 polytrope rho(r) proportional to sin(pi r / R)/(pi r / R), exact k_g = 3/4 = 0.750
 */
export function solveSelfAndBindingEnergy(
  model: SelfEnergyModel,
  mass_1e24Kg: number,
  radiusKm: number,
): SelfAndBindingEnergyResult {
  const M = Math.max(0.05, mass_1e24Kg) * 1e24;
  const R = Math.max(500, radiusKm) * 1000;

  let kg = 0.6;
  let halfAssemblyFrac = 0.5 ** 5; // uniform sphere M(r)dm/r ~ r^4 dr -> integral r^4 = 1/5 => (0.5)^5 = 0.03125

  if (model === 'polytrope-n1') {
    // Exact Lane-Emden n=1 result: W = -(3/4) G M^2 / R -> k_g = 0.75
    kg = 0.75;
    // Numerical assembly profile fraction at r = 0.5R for n=1 polytrope:
    // M(x) = M * (sin(pi x) - pi x cos(pi x)) / pi, dm = M * pi x sin(pi x) dx
    const steps = 400;
    let totalInt = 0;
    let halfInt = 0;
    for (let i = 0; i < steps; i++) {
      const x = (i + 0.5) / steps;
      const dx = 1 / steps;
      const mEnc = (Math.sin(Math.PI * x) - Math.PI * x * Math.cos(Math.PI * x)) / Math.PI;
      const dm = Math.PI * x * Math.sin(Math.PI * x) * dx;
      const contrib = (mEnc * dm) / x;
      totalInt += contrib;
      if (x <= 0.5) halfInt += contrib;
    }
    halfAssemblyFrac = totalInt > 0 ? halfInt / totalInt : 0.1;
  } else if (model === 'core-mantle') {
    // Differentiated planet: core mass frac 0.325 inside radius frac 0.545; mantle 0.675 from 0.545..1
    const rc = 0.545;
    const fc = 0.325;
    const steps = 500;
    let totalInt = 0;
    let halfInt = 0;
    const volMantle = 1 - rc * rc * rc;
    for (let i = 0; i < steps; i++) {
      const x = (i + 0.5) / steps;
      const dx = 1 / steps;
      let mEnc: number;
      let dm: number;
      if (x <= rc) {
        mEnc = fc * Math.pow(x / rc, 3);
        dm = ((3 * fc * x * x) / (rc * rc * rc)) * dx;
      } else {
        const fMantleEnc = ((x * x * x - rc * rc * rc) / volMantle) * (1 - fc);
        mEnc = fc + fMantleEnc;
        dm = (((3 * (1 - fc) * x * x) / volMantle)) * dx;
      }
      const contrib = (mEnc * dm) / x;
      totalInt += contrib;
      if (x <= 0.5) halfInt += contrib;
    }
    kg = totalInt;
    halfAssemblyFrac = totalInt > 0 ? halfInt / totalInt : 0.15;
  }

  const bindingJ = (kg * G_CONST * M * M) / R;
  const earthUniformJ = (0.6 * G_CONST * EARTH_MASS_KG * EARTH_MASS_KG) / EARTH_RADIUS_M;

  return {
    model,
    dimensionlessFactorKg: kg,
    selfEnergy_1e32J: -bindingJ / 1e32,
    bindingEnergy_1e32J: bindingJ / 1e32,
    earthReferenceRatio: bindingJ / earthUniformJ,
    surfacePotentialMJPerKg: -(G_CONST * M) / R / 1e6,
    shellAssemblyFractionAtHalfR: halfAssemblyFrac,
  };
}
