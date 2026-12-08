export interface Vec3 {
  x: number;
  y: number;
  z: number;
}

export type FieldPresetId =
  | 'radial-source'
  | 'vortex-curl'
  | 'dipole-potential'
  | 'saddle-strain';

export type CoordinateSystemId = 'cartesian' | 'cylindrical' | 'spherical';

export interface VectorAlgebraSummary {
  dot: number;
  cross: Vec3;
  crossMagnitude: number;
  scalarTriple: number;
  bacCabLeft: Vec3;
  bacCabRight: Vec3;
  bacCabError: number;
}

export function evaluateVectorAlgebra3D(a: Vec3, b: Vec3, c: Vec3): VectorAlgebraSummary {
  const dot = a.x * b.x + a.y * b.y + a.z * b.z;
  const cross: Vec3 = {
    x: a.y * b.z - a.z * b.y,
    y: a.z * b.x - a.x * b.z,
    z: a.x * b.y - a.y * b.x,
  };
  const crossMagnitude = Math.hypot(cross.x, cross.y, cross.z);

  const bCrossC: Vec3 = {
    x: b.y * c.z - b.z * c.y,
    y: b.z * c.x - b.x * c.z,
    z: b.x * c.y - b.y * c.x,
  };
  const scalarTriple = a.x * bCrossC.x + a.y * bCrossC.y + a.z * bCrossC.z;

  // A x (B x C) vs B(A.C) - C(A.B)
  const bacCabLeft: Vec3 = {
    x: a.y * bCrossC.z - a.z * bCrossC.y,
    y: a.z * bCrossC.x - a.x * bCrossC.z,
    z: a.x * bCrossC.y - a.y * bCrossC.x,
  };
  const aDotC = a.x * c.x + a.y * c.y + a.z * c.z;
  const aDotB = dot;
  const bacCabRight: Vec3 = {
    x: b.x * aDotC - c.x * aDotB,
    y: b.y * aDotC - c.y * aDotB,
    z: b.z * aDotC - c.z * aDotB,
  };
  const bacCabError = Math.hypot(
    bacCabLeft.x - bacCabRight.x,
    bacCabLeft.y - bacCabRight.y,
    bacCabLeft.z - bacCabRight.z,
  );

  return {
    dot,
    cross,
    crossMagnitude,
    scalarTriple,
    bacCabLeft,
    bacCabRight,
    bacCabError,
  };
}

export interface FieldSample2D {
  x: number;
  y: number;
  fx: number;
  fy: number;
  divergence: number;
  curlZ: number;
  scalarPhi: number;
  gradPhiX: number;
  gradPhiY: number;
  laplacianPhi: number;
}

export function evaluateField2D(
  preset: FieldPresetId,
  x: number,
  y: number,
  strength = 1.0,
): FieldSample2D {
  if (preset === 'radial-source') {
    // F = k (x, y), phi = -0.5 k (x^2 + y^2) => grad phi = -k(x, y), laplacian phi = -2k
    const fx = strength * x;
    const fy = strength * y;
    const scalarPhi = -0.5 * strength * (x * x + y * y);
    return {
      x,
      y,
      fx,
      fy,
      divergence: 2 * strength,
      curlZ: 0,
      scalarPhi,
      gradPhiX: -fx,
      gradPhiY: -fy,
      laplacianPhi: -2 * strength,
    };
  }
  if (preset === 'vortex-curl') {
    // F = k (-y, x), div = 0, curl_z = 2k; auxiliary scalar phi = k*x*y
    const fx = -strength * y;
    const fy = strength * x;
    return {
      x,
      y,
      fx,
      fy,
      divergence: 0,
      curlZ: 2 * strength,
      scalarPhi: strength * x * y,
      gradPhiX: strength * y,
      gradPhiY: strength * x,
      laplacianPhi: 0,
    };
  }
  if (preset === 'saddle-strain') {
    // F = k (x, -y) + 0.35 k (-y, x) => div = 0, curl_z = 0.7k; phi = 0.5 k (x^2 - y^2) (harmonic)
    const fx = strength * (x - 0.35 * y);
    const fy = strength * (-y + 0.35 * x);
    return {
      x,
      y,
      fx,
      fy,
      divergence: 0,
      curlZ: 0.7 * strength,
      scalarPhi: 0.5 * strength * (x * x - y * y),
      gradPhiX: strength * x,
      gradPhiY: -strength * y,
      laplacianPhi: 0,
    };
  }
  // 'dipole-potential': Regularized 2D source/dipole scalar phi = k x / (r^2 + 0.6)
  const a2 = 0.6;
  const denom = x * x + y * y + a2;
  const denom2 = denom * denom;
  const denom3 = denom2 * denom;
  const scalarPhi = (strength * x) / denom;
  const gradPhiX = (strength * (a2 + y * y - x * x)) / denom2;
  const gradPhiY = (-2 * strength * x * y) / denom2;
  // F = -grad(phi)
  const fx = -gradPhiX;
  const fy = -gradPhiY;
  // Laplacian of phi = x/(r^2 + a^2):
  // d2phi/dx2 = 2 k x (x^2 - 3 y^2 - 3 a^2) / denom^3
  // d2phi/dy2 = 2 k x (3 y^2 - x^2 - a^2) / denom^3
  // sum = 2 k x (-4 a^2) / denom^3 = -8 k a^2 x / denom^3
  // Wait let's double check:
  // d/dx [ (a^2 + y^2 - x^2) / denom^2 ] = [-2x * denom^2 - (a^2+y^2-x^2)*2*denom*(2x)] / denom^4
  //   = 2x [ -(x^2+y^2+a^2) - 2(a^2+y^2-x^2) ] / denom^3 = 2x [ x^2 - 3y^2 - 3a^2 ] / denom^3
  // d/dy [ -2xy / denom^2 ] = [-2x * denom^2 + 2xy * 2*denom*(2y)] / denom^4
  //   = 2x [ -(x^2+y^2+a^2) + 4y^2 ] / denom^3 = 2x [ 3y^2 - x^2 - a^2 ] / denom^3
  // sum = 2x [ -4a^2 ] / denom^3 = -8 a^2 k x / denom^3!
  const laplacianPhi = (-8 * a2 * strength * x) / denom3;
  return {
    x,
    y,
    fx,
    fy,
    divergence: -laplacianPhi,
    curlZ: 0,
    scalarPhi,
    gradPhiX,
    gradPhiY,
    laplacianPhi,
  };
}

export interface IntegralTheoremCheck {
  radius: number;
  boundaryFlux: number;
  volumeDivergenceIntegral: number;
  boundaryCirculation: number;
  surfaceCurlIntegral: number;
  fluxRelativeError: number;
  circulationRelativeError: number;
}

export function verifyIntegralTheoremsDisk(
  preset: FieldPresetId,
  radius: number,
  strength = 1.0,
  samples = 160,
): IntegralTheoremCheck {
  const nTheta = Math.max(24, samples);
  const dTheta = (2 * Math.PI) / nTheta;
  let boundaryFlux = 0;
  let boundaryCirculation = 0;

  for (let i = 0; i < nTheta; i += 1) {
    const th = (i + 0.5) * dTheta;
    const x = radius * Math.cos(th);
    const y = radius * Math.sin(th);
    const f = evaluateField2D(preset, x, y, strength);
    const nx = Math.cos(th);
    const ny = Math.sin(th);
    const tx = -Math.sin(th);
    const ty = Math.cos(th);
    const ds = radius * dTheta;
    boundaryFlux += (f.fx * nx + f.fy * ny) * ds;
    boundaryCirculation += (f.fx * tx + f.fy * ty) * ds;
  }

  // Polar quadrature over disk r in [0, R], theta in [0, 2pi)
  const nR = 40;
  const nPhi = 72;
  const dr = radius / nR;
  const dPhi = (2 * Math.PI) / nPhi;
  let volumeDivergenceIntegral = 0;
  let surfaceCurlIntegral = 0;

  for (let ir = 0; ir < nR; ir += 1) {
    const r = (ir + 0.5) * dr;
    const dA = r * dr * dPhi;
    for (let ip = 0; ip < nPhi; ip += 1) {
      const phi = (ip + 0.5) * dPhi;
      const x = r * Math.cos(phi);
      const y = r * Math.sin(phi);
      const f = evaluateField2D(preset, x, y, strength);
      volumeDivergenceIntegral += f.divergence * dA;
      surfaceCurlIntegral += f.curlZ * dA;
    }
  }

  const fluxDenom = Math.max(1e-6, Math.abs(boundaryFlux), Math.abs(volumeDivergenceIntegral));
  const circDenom = Math.max(1e-6, Math.abs(boundaryCirculation), Math.abs(surfaceCurlIntegral));

  return {
    radius,
    boundaryFlux,
    volumeDivergenceIntegral,
    boundaryCirculation,
    surfaceCurlIntegral,
    fluxRelativeError: Math.abs(boundaryFlux - volumeDivergenceIntegral) / fluxDenom,
    circulationRelativeError: Math.abs(boundaryCirculation - surfaceCurlIntegral) / circDenom,
  };
}

export interface CurvilinearMetricInfo {
  system: CoordinateSystemId;
  coords: [number, number, number];
  coordLabels: [string, string, string];
  unitLabels: [string, string, string];
  scaleFactors: [number, number, number];
  jacobianVolumeFactor: number;
  cartesianPosition: Vec3;
  basisE1: Vec3;
  basisE2: Vec3;
  basisE3: Vec3;
  orthogonalityResidual: number;
}

export function evaluateCurvilinearMetrics(
  system: CoordinateSystemId,
  q1: number,
  q2: number,
  q3: number,
): CurvilinearMetricInfo {
  if (system === 'cartesian') {
    return {
      system,
      coords: [q1, q2, q3],
      coordLabels: ['x', 'y', 'z'],
      unitLabels: ['x̂', 'ŷ', 'ẑ'],
      scaleFactors: [1, 1, 1],
      jacobianVolumeFactor: 1,
      cartesianPosition: { x: q1, y: q2, z: q3 },
      basisE1: { x: 1, y: 0, z: 0 },
      basisE2: { x: 0, y: 1, z: 0 },
      basisE3: { x: 0, y: 0, z: 1 },
      orthogonalityResidual: 0,
    };
  }
  if (system === 'cylindrical') {
    const rho = Math.max(0.05, q1);
    const phi = q2;
    const z = q3;
    const cp = Math.cos(phi);
    const sp = Math.sin(phi);
    const e1: Vec3 = { x: cp, y: sp, z: 0 };
    const e2: Vec3 = { x: -sp, y: cp, z: 0 };
    const e3: Vec3 = { x: 0, y: 0, z: 1 };
    const dot12 = e1.x * e2.x + e1.y * e2.y + e1.z * e2.z;
    return {
      system,
      coords: [rho, phi, z],
      coordLabels: ['ρ', 'φ', 'z'],
      unitLabels: ['ρ̂', 'φ̂', 'ẑ'],
      scaleFactors: [1, rho, 1],
      jacobianVolumeFactor: rho,
      cartesianPosition: { x: rho * cp, y: rho * sp, z },
      basisE1: e1,
      basisE2: e2,
      basisE3: e3,
      orthogonalityResidual: Math.abs(dot12),
    };
  }
  // Spherical (r, theta, phi) with physics convention: theta polar from +z, phi azimuth
  const r = Math.max(0.05, q1);
  const theta = Math.max(0.05, Math.min(Math.PI - 0.05, q2));
  const phi = q3;
  const st = Math.sin(theta);
  const ct = Math.cos(theta);
  const sp = Math.sin(phi);
  const cp = Math.cos(phi);
  const e1: Vec3 = { x: st * cp, y: st * sp, z: ct };
  const e2: Vec3 = { x: ct * cp, y: ct * sp, z: -st };
  const e3: Vec3 = { x: -sp, y: cp, z: 0 };
  const dot12 = e1.x * e2.x + e1.y * e2.y + e1.z * e2.z;
  const dot23 = e2.x * e3.x + e2.y * e3.y + e2.z * e3.z;
  const dot13 = e1.x * e3.x + e1.y * e3.y + e1.z * e3.z;
  return {
    system,
    coords: [r, theta, phi],
    coordLabels: ['r', 'θ', 'φ'],
    unitLabels: ['r̂', 'θ̂', 'φ̂'],
    scaleFactors: [1, r, r * st],
    jacobianVolumeFactor: r * r * st,
    cartesianPosition: { x: r * st * cp, y: r * st * sp, z: r * ct },
    basisE1: e1,
    basisE2: e2,
    basisE3: e3,
    orthogonalityResidual: Math.max(Math.abs(dot12), Math.abs(dot23), Math.abs(dot13)),
  };
}

export interface DeltaSiftingResult {
  epsilon: number;
  x0: number;
  scaleFactorA: number;
  peakHeight: number;
  totalArea: number;
  siftedIntegral: number;
  exactTarget: number;
  scaledWidthIntegral: number;
  exactScaledTarget: number;
}

/**
 * Evaluates Gaussian nascent delta function delta_eps(x - x0) and scaled delta(a*(x - x0))
 * against test function f(x) = cos(x) + 0.25*x^2.
 */
export function evaluateDeltaSifting(
  epsilon: number,
  x0: number,
  scaleFactorA = 2.0,
): DeltaSiftingResult {
  const eps = Math.max(0.04, epsilon);
  const a = Math.abs(scaleFactorA) > 1e-4 ? scaleFactorA : 1.0;
  const gaussian = (x: number) =>
    Math.exp(-((x - x0) * (x - x0)) / (2 * eps * eps)) / (Math.sqrt(2 * Math.PI) * eps);
  const scaledGaussian = (x: number) => {
    const arg = a * (x - x0);
    return Math.exp(-(arg * arg) / (2 * eps * eps)) / (Math.sqrt(2 * Math.PI) * eps);
  };
  const testFn = (x: number) => Math.cos(x) + 0.25 * x * x;

  const span = Math.max(3.5, 8 * eps);
  const steps = 400;
  const dx = (2 * span) / steps;
  let totalArea = 0;
  let siftedIntegral = 0;
  let scaledWidthIntegral = 0;

  for (let i = 0; i < steps; i += 1) {
    const x = x0 - span + (i + 0.5) * dx;
    const dVal = gaussian(x);
    const fVal = testFn(x);
    totalArea += dVal * dx;
    siftedIntegral += dVal * fVal * dx;
    scaledWidthIntegral += scaledGaussian(x) * fVal * dx;
  }

  const exactTarget = testFn(x0);
  return {
    epsilon: eps,
    x0,
    scaleFactorA: a,
    peakHeight: gaussian(x0),
    totalArea,
    siftedIntegral,
    exactTarget,
    scaledWidthIntegral,
    exactScaledTarget: exactTarget / Math.abs(a),
  };
}

export type FourierWaveform = 'square' | 'sawtooth' | 'triangle';

export interface FourierSynthesisResult {
  waveform: FourierWaveform;
  harmonicsN: number;
  xs: number[];
  partialSum: number[];
  exactWave: number[];
  coefficientsCn: { n: number; bn: number }[];
  rmsPowerPartial: number;
  rmsPowerExact: number;
}

export function evaluateFourierSeries(
  waveform: FourierWaveform,
  harmonicsN: number,
  points = 120,
): FourierSynthesisResult {
  const nMax = Math.max(1, Math.min(25, Math.round(harmonicsN)));
  const coeffs: { n: number; bn: number }[] = [];

  for (let n = 1; n <= nMax; n += 1) {
    let bn = 0;
    if (waveform === 'square') {
      bn = n % 2 === 1 ? 4 / (Math.PI * n) : 0;
    } else if (waveform === 'sawtooth') {
      bn = ((n % 2 === 1 ? 1 : -1) * 2) / (Math.PI * n);
    } else {
      // triangle wave on [-pi, pi] of amplitude 1
      if (n % 2 === 1) {
        const sign = ((n - 1) / 2) % 2 === 0 ? 1 : -1;
        bn = (sign * 8) / (Math.PI * Math.PI * n * n);
      }
    }
    coeffs.push({ n, bn });
  }

  const xs: number[] = [];
  const partialSum: number[] = [];
  const exactWave: number[] = [];

  for (let i = 0; i < points; i += 1) {
    const x = -Math.PI + (2 * Math.PI * i) / (points - 1);
    xs.push(x);
    let y = 0;
    for (const c of coeffs) {
      y += c.bn * Math.sin(c.n * x);
    }
    partialSum.push(y);

    let yExact = 0;
    if (waveform === 'square') {
      yExact = Math.abs(x) < 1e-6 || Math.abs(Math.abs(x) - Math.PI) < 1e-6 ? 0 : x > 0 ? 1 : -1;
    } else if (waveform === 'sawtooth') {
      yExact = x / Math.PI;
    } else {
      // triangle wave matched to (8/pi^2) sum (-1)^k sin((2k+1)x)/(2k+1)^2
      const ax = Math.abs(x);
      const tri = ax <= Math.PI / 2 ? ax / (Math.PI / 2) : (Math.PI - ax) / (Math.PI / 2);
      yExact = x >= 0 ? tri : -tri;
    }
    exactWave.push(yExact);
  }

  // Parseval relation: 1/2 sum bn^2 equals mean square 1/(2pi) int f^2 dx
  const rmsPowerPartial = 0.5 * coeffs.reduce((acc, c) => acc + c.bn * c.bn, 0);
  const rmsPowerExact = waveform === 'square' ? 1.0 : 1 / 3;

  return {
    waveform,
    harmonicsN: nMax,
    xs,
    partialSum,
    exactWave,
    coefficientsCn: coeffs,
    rmsPowerPartial,
    rmsPowerExact,
  };
}

export interface PhasorPairSummary {
  amplitudeA: number;
  phaseADeg: number;
  amplitudeB: number;
  phaseBDeg: number;
  omega: number;
  timeS: number;
  sumAmplitude: number;
  sumPhaseDeg: number;
  instantaneousA: number;
  instantaneousB: number;
  instantaneousSum: number;
  realPartCheckError: number;
}

export function evaluateComplexPhasorSum(
  amplitudeA: number,
  phaseADeg: number,
  amplitudeB: number,
  phaseBDeg: number,
  omega: number,
  timeS: number,
): PhasorPairSummary {
  const radA = (phaseADeg * Math.PI) / 180;
  const radB = (phaseBDeg * Math.PI) / 180;
  const reA = amplitudeA * Math.cos(radA);
  const imA = amplitudeA * Math.sin(radA);
  const reB = amplitudeB * Math.cos(radB);
  const imB = amplitudeB * Math.sin(radB);

  const reS = reA + reB;
  const imS = imA + imB;
  const sumAmplitude = Math.hypot(reS, imS);
  const sumPhaseRad = Math.atan2(imS, reS);
  const sumPhaseDeg = (sumPhaseRad * 180) / Math.PI;

  const instA = amplitudeA * Math.cos(omega * timeS + radA);
  const instB = amplitudeB * Math.cos(omega * timeS + radB);
  const instSum = sumAmplitude * Math.cos(omega * timeS + sumPhaseRad);

  return {
    amplitudeA,
    phaseADeg,
    amplitudeB,
    phaseBDeg,
    omega,
    timeS,
    sumAmplitude,
    sumPhaseDeg,
    instantaneousA: instA,
    instantaneousB: instB,
    instantaneousSum: instSum,
    realPartCheckError: Math.abs(instA + instB - instSum),
  };
}

/**
 * Computes Levi-Civita symbol epsilon_{ijk} for indices in {1, 2, 3}.
 */
export function leviCivita(i: number, j: number, k: number): number {
  if (i === j || j === k || i === k) return 0;
  if (i < 1 || i > 3 || j < 1 || j > 3 || k < 1 || k > 3) return 0;
  return ((i - j) * (j - k) * (k - i)) / 2;
}

export function verifyEpsilonDeltaIdentity(i: number, j: number, l: number, m: number): {
  summedEpsilonProduct: number;
  deltaDifference: number;
} {
  let summedEpsilonProduct = 0;
  for (let k = 1; k <= 3; k += 1) {
    summedEpsilonProduct += leviCivita(i, j, k) * leviCivita(l, m, k);
  }
  const delta = (p: number, q: number) => (p === q ? 1 : 0);
  const deltaDifference = delta(i, l) * delta(j, m) - delta(i, m) * delta(j, l);
  return { summedEpsilonProduct, deltaDifference };
}

export interface HelmholtzDecompositionResult {
  irrotationalFraction: number;
  solenoidalFraction: number;
  totalNormSq: number;
  orthogonalityError: number;
}

/**
 * Evaluates Helmholtz decomposition F = F_irrot + F_sol on periodic torus [-pi, pi]^2
 * where F = alpha (-grad Phi) + beta (curl A_z zhat), with Phi = cos(x)cos(y), A_z = sin(x)sin(y).
 */
export function evaluateHelmholtzTorus(alphaIrr: number, betaSol: number): HelmholtzDecompositionResult {
  const n = 24;
  const h = (2 * Math.PI) / n;
  const dA = h * h;
  let normIrrSq = 0;
  let normSolSq = 0;
  let crossDot = 0;

  for (let ix = 0; ix < n; ix += 1) {
    const x = -Math.PI + (ix + 0.5) * h;
    for (let iy = 0; iy < n; iy += 1) {
      const y = -Math.PI + (iy + 0.5) * h;
      // -grad(cos x cos y) = (sin x cos y, cos x sin y)
      const irx = alphaIrr * Math.sin(x) * Math.cos(y);
      const iry = alphaIrr * Math.cos(x) * Math.sin(y);
      // curl(sin x sin y zhat) = (sin x cos y, -cos x sin y)? Wait: dAz/dy = sin x cos y, -dAz/dx = -cos x sin y
      const sox = betaSol * Math.sin(x) * Math.cos(y);
      const soy = -betaSol * Math.cos(x) * Math.sin(y);

      normIrrSq += (irx * irx + iry * iry) * dA;
      normSolSq += (sox * sox + soy * soy) * dA;
      crossDot += (irx * sox + iry * soy) * dA;
    }
  }

  const totalNormSq = Math.max(1e-9, normIrrSq + normSolSq);
  return {
    irrotationalFraction: normIrrSq / totalNormSq,
    solenoidalFraction: normSolSq / totalNormSq,
    totalNormSq: normIrrSq + normSolSq,
    orthogonalityError: Math.abs(crossDot),
  };
}

export interface PoissonBvpGridResult {
  size: number;
  potential: number[][];
  maxResidual: number;
  centerPotential: number;
  iterationsUsed: number;
}

/**
 * Solves 2D Poisson equation nabla^2 V = -rho/eps0 on a unit square [0, 1]^2
 * with top plate at V = vTop, other three walls grounded (V = 0), and central charge density rhoCenter.
 */
export function solvePoissonBvp2D(params: {
  gridSize?: number;
  vTop: number;
  rhoCenter: number;
  iterations?: number;
}): PoissonBvpGridResult {
  const n = Math.max(9, Math.min(29, params.gridSize ?? 17));
  const h = 1 / (n - 1);
  const v: number[][] = Array.from({ length: n }, () => Array.from({ length: n }, () => 0));

  // Set Dirichlet boundary conditions
  for (let j = 0; j < n; j += 1) {
    v[0][j] = params.vTop; // top row y = 1
    v[n - 1][j] = 0;
  }
  for (let i = 0; i < n; i += 1) {
    v[i][0] = 0;
    v[i][n - 1] = 0;
  }

  // Gaussian smooth central charge distribution sigma = 0.14
  const rho: number[][] = Array.from({ length: n }, (_, i) =>
    Array.from({ length: n }, (_, j) => {
      const x = j * h - 0.5;
      const y = (n - 1 - i) * h - 0.5;
      return params.rhoCenter * Math.exp(-(x * x + y * y) / (2 * 0.14 * 0.14));
    }),
  );

  const iters = Math.max(20, params.iterations ?? 180);
  const omegaSor = 1.65;
  for (let it = 0; it < iters; it += 1) {
    for (let i = 1; i < n - 1; i += 1) {
      for (let j = 1; j < n - 1; j += 1) {
        const gs = 0.25 * (v[i - 1][j] + v[i + 1][j] + v[i][j - 1] + v[i][j + 1] + h * h * rho[i][j]);
        v[i][j] = v[i][j] + omegaSor * (gs - v[i][j]);
      }
    }
  }

  let maxResidual = 0;
  for (let i = 1; i < n - 1; i += 1) {
    for (let j = 1; j < n - 1; j += 1) {
      const lhs = (v[i - 1][j] + v[i + 1][j] + v[i][j - 1] + v[i][j + 1] - 4 * v[i][j]) / (h * h);
      const res = Math.abs(lhs + rho[i][j]);
      if (res > maxResidual) maxResidual = res;
    }
  }

  const mid = Math.floor(n / 2);
  return {
    size: n,
    potential: v,
    maxResidual,
    centerPotential: v[mid][mid],
    iterationsUsed: iters,
  };
}
