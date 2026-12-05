export interface DeformationInput {
  ex: number; // axial strain du_x/dX
  ey: number; // transverse strain du_y/dY
  gamma: number; // shear du_x/dY
}

export interface DeformationResult {
  F: [[number, number], [number, number]];
  jacobianJ: number;
  greenLagrangeE: [[number, number], [number, number]];
  infinitesimalEps: [[number, number], [number, number]];
  dilatation: number;
  vonMisesStrainEq: number;
  gridLines: {
    refStart: { x: number; y: number };
    refEnd: { x: number; y: number };
    defStart: { x: number; y: number };
    defEnd: { x: number; y: number };
  }[];
}

export function solveDeformationAndStrain(input: DeformationInput): DeformationResult {
  const F11 = Math.max(0.25, 1 + input.ex);
  const F12 = input.gamma;
  const F21 = 0;
  const F22 = Math.max(0.25, 1 + input.ey);

  const jacobianJ = F11 * F22 - F12 * F21;

  // C = F^T F
  const C11 = F11 * F11 + F21 * F21;
  const C12 = F11 * F12 + F21 * F22;
  const C22 = F12 * F12 + F22 * F22;

  const E11 = 0.5 * (C11 - 1);
  const E12 = 0.5 * C12;
  const E22 = 0.5 * (C22 - 1);

  const eps11 = F11 - 1;
  const eps12 = 0.5 * F12;
  const eps22 = F22 - 1;
  const dilatation = eps11 + eps22;

  const vonMisesStrainEq = Math.sqrt(
    (2 / 3) * (eps11 * eps11 + eps22 * eps22 - eps11 * eps22 + 3 * eps12 * eps12),
  );

  const gridLines: DeformationResult['gridLines'] = [];
  const N = 4;
  const mapPt = (X: number, Y: number) => ({
    x: F11 * X + F12 * Y,
    y: F21 * X + F22 * Y,
  });

  for (let i = 0; i <= N; i++) {
    const coord = -1 + (2 * i) / N;
    // Vertical line X = coord, Y in [-1, 1]
    gridLines.push({
      refStart: { x: coord, y: -1 },
      refEnd: { x: coord, y: 1 },
      defStart: mapPt(coord, -1),
      defEnd: mapPt(coord, 1),
    });
    // Horizontal line Y = coord, X in [-1, 1]
    gridLines.push({
      refStart: { x: -1, y: coord },
      refEnd: { x: 1, y: coord },
      defStart: mapPt(-1, coord),
      defEnd: mapPt(1, coord),
    });
  }

  return {
    F: [
      [F11, F12],
      [F21, F22],
    ],
    jacobianJ,
    greenLagrangeE: [
      [E11, E12],
      [E12, E22],
    ],
    infinitesimalEps: [
      [eps11, eps12],
      [eps12, eps22],
    ],
    dilatation,
    vonMisesStrainEq,
    gridLines,
  };
}

export interface StressElasticInput {
  sigmaX: number; // MPa
  sigmaY: number; // MPa
  tauXY: number; // MPa
  cutAngleDeg: number; // normal angle alpha
  youngsGPa: number; // E in GPa
  poissonNu: number; // nu
}

export interface StressElasticResult {
  normalVec: { nx: number; ny: number };
  tractionVec: { tx: number; ty: number };
  tractionMagnitude: number;
  sigmaN: number;
  tauN: number;
  sigmaCenter: number;
  mohrRadius: number;
  sigma1: number;
  sigma2: number;
  tauMax: number;
  principalAngleDeg: number;
  lameLambdaGPa: number;
  shearModulusGPa: number;
  bulkModulusGPa: number;
  planeStressStrainPct: { exx: number; eyy: number; gammaXY: number };
}

export function solveCauchyStressAndElasticity(input: StressElasticInput): StressElasticResult {
  const { sigmaX, sigmaY, tauXY, cutAngleDeg, youngsGPa, poissonNu } = input;
  const nu = Math.min(0.49, Math.max(-0.5, poissonNu));
  const E_GPa = Math.max(1, youngsGPa);

  const alpha = (cutAngleDeg * Math.PI) / 180;
  const nx = Math.cos(alpha);
  const ny = Math.sin(alpha);

  // Cauchy theorem: t = sigma * n
  const tx = sigmaX * nx + tauXY * ny;
  const ty = tauXY * nx + sigmaY * ny;
  const tractionMagnitude = Math.hypot(tx, ty);

  // Normal and tangential components on the cut plane
  const sigmaN = nx * tx + ny * ty;
  const tauN = -ny * tx + nx * ty;

  const sigmaCenter = 0.5 * (sigmaX + sigmaY);
  const halfDiff = 0.5 * (sigmaX - sigmaY);
  const mohrRadius = Math.hypot(halfDiff, tauXY);
  const sigma1 = sigmaCenter + mohrRadius;
  const sigma2 = sigmaCenter - mohrRadius;
  const tauMax = mohrRadius;
  const principalAngleDeg = (0.5 * Math.atan2(2 * tauXY, sigmaX - sigmaY) * 180) / Math.PI;

  const shearModulusGPa = E_GPa / (2 * (1 + nu));
  const lameLambdaGPa = (E_GPa * nu) / ((1 + nu) * (1 - 2 * nu));
  const bulkModulusGPa = E_GPa / (3 * (1 - 2 * nu));

  // Plane stress Hooke's law (sigma in MPa, E in MPa = 1000 * GPa) -> strain in %
  const E_MPa = E_GPa * 1000;
  const G_MPa = shearModulusGPa * 1000;
  const exx = ((sigmaX - nu * sigmaY) / E_MPa) * 100;
  const eyy = ((sigmaY - nu * sigmaX) / E_MPa) * 100;
  const gammaXY = (tauXY / G_MPa) * 100;

  return {
    normalVec: { nx, ny },
    tractionVec: { tx, ty },
    tractionMagnitude,
    sigmaN,
    tauN,
    sigmaCenter,
    mohrRadius,
    sigma1,
    sigma2,
    tauMax,
    principalAngleDeg,
    lameLambdaGPa,
    shearModulusGPa,
    bulkModulusGPa,
    planeStressStrainPct: { exx, eyy, gammaXY },
  };
}

export interface VenturiInput {
  inletSpeed: number; // m/s
  areaRatio: number; // A_inlet / A_throat >= 1
  density: number; // kg/m^3
  inletPressureKPa: number; // kPa
}

export interface VenturiStation {
  x: number; // [-1, 1]
  areaNorm: number; // A(x) / A_inlet
  speed: number; // m/s
  pressureKPa: number; // kPa
  dynamicPressureKPa: number; // kPa
}

export interface VenturiResult {
  throatSpeed: number;
  throatPressureKPa: number;
  pressureDropKPa: number;
  massFluxPerAreaInlet: number;
  stations: VenturiStation[];
}

export function solveVenturiBernoulli(input: VenturiInput): VenturiResult {
  const v1 = Math.max(0.2, input.inletSpeed);
  const ratio = Math.max(1.0, input.areaRatio);
  const rho = Math.max(10, input.density);
  const p1 = input.inletPressureKPa * 1000; // Pa
  const q1 = 0.5 * rho * v1 * v1;
  const totalHeadPa = p1 + q1;

  const stations: VenturiStation[] = [];
  const N = 48;
  for (let i = 0; i <= N; i++) {
    const x = -1 + (2 * i) / N;
    // Smooth constriction centered at x = 0: A(x)/A_inlet smoothly drops to 1/ratio
    const bump = Math.exp(-6.5 * x * x);
    const areaNorm = 1 - (1 - 1 / ratio) * bump;
    const speed = v1 / areaNorm;
    const dynamicPa = 0.5 * rho * speed * speed;
    const staticPa = totalHeadPa - dynamicPa;
    stations.push({
      x,
      areaNorm,
      speed,
      pressureKPa: staticPa / 1000,
      dynamicPressureKPa: dynamicPa / 1000,
    });
  }

  const throatSpeed = v1 * ratio;
  const throatDynamicPa = 0.5 * rho * throatSpeed * throatSpeed;
  const throatPressureKPa = (totalHeadPa - throatDynamicPa) / 1000;
  const pressureDropKPa = input.inletPressureKPa - throatPressureKPa;

  return {
    throatSpeed,
    throatPressureKPa,
    pressureDropKPa,
    massFluxPerAreaInlet: rho * v1,
    stations,
  };
}

export interface RankineVortexInput {
  circulationGamma: number; // m^2/s
  coreRadius: number; // m
}

export interface RankineVortexResult {
  maxTangentialSpeed: number;
  coreVorticity: number;
  profile: { r: number; vTheta: number; vorticity: number }[];
}

export function solveRankineVortex(input: RankineVortexInput): RankineVortexResult {
  const Gamma = input.circulationGamma;
  const R = Math.max(0.15, input.coreRadius);
  const coreVorticity = Gamma / (Math.PI * R * R);
  const maxTangentialSpeed = Gamma / (2 * Math.PI * R);

  const profile: RankineVortexResult['profile'] = [];
  const steps = 40;
  const rMax = 3 * R;
  for (let i = 0; i <= steps; i++) {
    const r = (i / steps) * rMax;
    const vTheta = r <= R ? (Gamma * r) / (2 * Math.PI * R * R) : Gamma / (2 * Math.PI * r);
    const vorticity = r <= R ? coreVorticity : 0;
    profile.push({ r, vTheta, vorticity });
  }

  return {
    maxTangentialSpeed,
    coreVorticity,
    profile,
  };
}

export interface ViscousChannelInput {
  pressureGrad: number; // -dP/dx in Pa/m
  topPlateSpeed: number; // U_top in m/s
  viscosity: number; // mu in Pa*s
  halfHeight: number; // h in m
  density: number; // kg/m^3
}

export interface ViscousChannelResult {
  maxSpeed: number;
  meanSpeed: number;
  volumetricFlux: number;
  wallShearTop: number;
  wallShearBottom: number;
  reynoldsNumber: number;
  profile: { yNorm: number; u: number; shearPa: number }[];
}

export function solveNavierStokesChannelFlow(input: ViscousChannelInput): ViscousChannelResult {
  const G = input.pressureGrad; // -dP/dx
  const U = input.topPlateSpeed;
  const mu = Math.max(0.001, input.viscosity);
  const h = Math.max(0.02, input.halfHeight);
  const rho = Math.max(1, input.density);

  // u(y) = (G / (2 mu)) * (h^2 - y^2) + U * (y + h) / (2 h), y in [-h, h]
  const profile: ViscousChannelResult['profile'] = [];
  const N = 32;
  let maxAbsU = 0;
  for (let i = 0; i <= N; i++) {
    const yNorm = -1 + (2 * i) / N;
    const y = yNorm * h;
    const u = (G / (2 * mu)) * (h * h - y * y) + (U * (y + h)) / (2 * h);
    const dudy = (-G / mu) * y + U / (2 * h);
    const shearPa = mu * dudy;
    if (Math.abs(u) > maxAbsU) maxAbsU = Math.abs(u);
    profile.push({ yNorm, u, shearPa });
  }

  // Exact analytical integrals over [-h, h]:
  // Q = integral_{-h}^{h} u(y) dy = (2 G h^3)/(3 mu) + U h
  const volumetricFlux = (2 * G * h * h * h) / (3 * mu) + U * h;
  const meanSpeed = volumetricFlux / (2 * h);
  const wallShearTop = mu * ((-G / mu) * h + U / (2 * h));
  const wallShearBottom = mu * ((G / mu) * h + U / (2 * h));
  const reynoldsNumber = (rho * Math.abs(meanSpeed) * (2 * h)) / mu;

  return {
    maxSpeed: maxAbsU,
    meanSpeed,
    volumetricFlux,
    wallShearTop,
    wallShearBottom,
    reynoldsNumber,
    profile,
  };
}

export interface ContinuumWavesInput {
  youngsGPa: number;
  poissonNu: number;
  densityKgM3: number;
  wavelengthM: number;
}

export interface ContinuumWavesResult {
  cP: number; // longitudinal P-wave speed m/s
  cS: number; // transverse S-wave speed m/s
  cFluid: number; // bulk acoustic speed m/s
  ratioCpCs: number;
  freqPHz: number;
  freqSHz: number;
}

export function solveContinuumWaveSpeeds(input: ContinuumWavesInput): ContinuumWavesResult {
  const E = Math.max(1e6, input.youngsGPa * 1e9);
  const nu = Math.min(0.49, Math.max(0.0, input.poissonNu));
  const rho = Math.max(100, input.densityKgM3);
  const lam = (E * nu) / ((1 + nu) * (1 - 2 * nu));
  const mu = E / (2 * (1 + nu));
  const K = E / (3 * (1 - 2 * nu));

  const cP = Math.sqrt((lam + 2 * mu) / rho);
  const cS = Math.sqrt(mu / rho);
  const cFluid = Math.sqrt(K / rho);
  const wl = Math.max(0.05, input.wavelengthM);

  return {
    cP,
    cS,
    cFluid,
    ratioCpCs: cP / cS,
    freqPHz: cP / wl,
    freqSHz: cS / wl,
  };
}
