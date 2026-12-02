export type PowerForceKind = 'inverse-square' | 'inverse-cube' | 'harmonic' | 'power-law';

export interface CentralConservationResult {
  angularMomentumL: number;
  arealVelocityM2S: number;
  radialSpeedMS: number;
  transverseSpeedMS: number;
  angularRateRadS: number;
  kineticEnergyJ: number;
}

export interface EffectivePotentialSample {
  r: number;
  uPotential: number;
  uCentrifugal: number;
  uEff: number;
}

export interface CircularStabilityResult {
  exists: boolean;
  circularRadiusM: number;
  orbitalSpeedMS: number;
  orbitalPeriodS: number;
  uEffAtR0: number;
  uEffSecondDeriv: number;
  stabilityIndexNPlus3: number;
  isStable: boolean;
  radialToOrbitalFreqRatio: number;
  apsidalAngleDeg: number;
  classification: 'Stable Closed Orbit' | 'Stable Precessing Rosette' | 'Marginal Neutral (n = -3)' | 'Unstable Collapse (n < -3)';
}

export interface BinetTrajectoryPoint {
  x: number;
  y: number;
  r: number;
  theta: number;
}

export interface BinetOrbitResult {
  forceKind: 'inverse-square' | 'inverse-cube' | 'harmonic';
  eccentricity: number;
  semiLatusRectumM: number;
  periapsisM: number;
  apoapsisM: number | null;
  betaSquared: number;
  classification: string;
  points: BinetTrajectoryPoint[];
}

export interface CentralScatteringResult {
  deflectionAngleDeg: number;
  closestApproachM: number;
  eccentricity: number;
  differentialCrossSectionM2Sr: number;
  asymptoteAngleDeg: number;
  points: { x: number; y: number }[];
}

export function solveCentralConservation(
  massKg: number,
  radiusM: number,
  speedMS: number,
  velocityAngleFromRadialDeg: number,
): CentralConservationResult {
  const m = Math.max(0.05, massKg);
  const r = Math.max(0.1, radiusM);
  const v = Math.max(0, speedMS);
  const phiRad = (velocityAngleFromRadialDeg * Math.PI) / 180;

  const radialSpeedMS = v * Math.cos(phiRad);
  const transverseSpeedMS = v * Math.sin(phiRad);
  const angularMomentumL = Math.abs(m * r * transverseSpeedMS);
  const arealVelocityM2S = angularMomentumL / (2 * m);
  const angularRateRadS = transverseSpeedMS / r;
  const kineticEnergyJ = 0.5 * m * v * v;

  return {
    angularMomentumL,
    arealVelocityM2S,
    radialSpeedMS,
    transverseSpeedMS,
    angularRateRadS,
    kineticEnergyJ,
  };
}

export function centralPotentialAtRadius(
  forceKind: PowerForceKind,
  strengthK: number,
  powerN: number,
  r: number,
): number {
  const safeR = Math.max(0.08, r);
  const k = Math.max(0.01, strengthK);
  if (forceKind === 'inverse-square') {
    return -k / safeR;
  }
  if (forceKind === 'inverse-cube') {
    return -k / (2 * safeR * safeR);
  }
  if (forceKind === 'harmonic') {
    return 0.5 * k * safeR * safeR;
  }
  // General attractive central force F(r) = -k r^n => U(r) = int k r^n dr
  if (Math.abs(powerN + 1) < 1e-4) {
    return k * Math.log(safeR);
  }
  return (k * Math.pow(safeR, powerN + 1)) / (powerN + 1);
}

export function solveEffectivePotentialCurve(
  massKg: number,
  angMomL: number,
  forceKind: PowerForceKind,
  strengthK: number,
  powerN: number,
  rMin = 0.25,
  rMax = 4.5,
  steps = 100,
): EffectivePotentialSample[] {
  const m = Math.max(0.1, massKg);
  const L = Math.max(0.05, angMomL);
  const samples: EffectivePotentialSample[] = [];
  const count = Math.max(10, steps);
  const span = Math.max(0.2, rMax - rMin);

  for (let i = 0; i <= count; i++) {
    const r = rMin + (span * i) / count;
    const uPotential = centralPotentialAtRadius(forceKind, strengthK, powerN, r);
    const uCentrifugal = (L * L) / (2 * m * r * r);
    samples.push({
      r,
      uPotential,
      uCentrifugal,
      uEff: uPotential + uCentrifugal,
    });
  }
  return samples;
}

export function solveCircularOrbitAndStability(
  massKg: number,
  angMomL: number,
  strengthK: number,
  powerN: number,
): CircularStabilityResult {
  const m = Math.max(0.1, massKg);
  const L = Math.max(0.1, angMomL);
  const k = Math.max(0.1, strengthK);
  const nPlus3 = powerN + 3;

  // Equilibrium condition: L^2 / (m r^3) = k r^n  => r^(n+3) = L^2 / (m k)
  if (Math.abs(nPlus3) < 1e-4) {
    const criticalL2 = m * k;
    const ratio = (L * L) / criticalL2;
    return {
      exists: Math.abs(ratio - 1) < 0.05,
      circularRadiusM: 1.5,
      orbitalSpeedMS: L / (m * 1.5),
      orbitalPeriodS: (2 * Math.PI * m * 2.25) / L,
      uEffAtR0: 0,
      uEffSecondDeriv: 0,
      stabilityIndexNPlus3: 0,
      isStable: false,
      radialToOrbitalFreqRatio: 0,
      apsidalAngleDeg: 0,
      classification: 'Marginal Neutral (n = -3)',
    };
  }

  const r0 = Math.pow((L * L) / (m * k), 1 / nPlus3);
  const orbitalSpeedMS = L / (m * r0);
  const orbitalPeriodS = (2 * Math.PI * r0) / Math.max(1e-6, orbitalSpeedMS);
  const uPotential = centralPotentialAtRadius('power-law', k, powerN, r0);
  const uCentrifugal = (L * L) / (2 * m * r0 * r0);
  const uEffAtR0 = uPotential + uCentrifugal;
  // U_eff''(r0) = (L^2 / (m r0^4)) * (n + 3)
  const uEffSecondDeriv = ((L * L) / (m * Math.pow(r0, 4))) * nPlus3;
  const isStable = nPlus3 > 0;
  const radialToOrbitalFreqRatio = isStable ? Math.sqrt(nPlus3) : 0;
  const apsidalAngleDeg = isStable ? 180 / radialToOrbitalFreqRatio : 0;

  let classification: CircularStabilityResult['classification'];
  if (!isStable) {
    classification = 'Unstable Collapse (n < -3)';
  } else if (Math.abs(powerN - -2) < 0.03 || Math.abs(powerN - 1) < 0.03) {
    classification = 'Stable Closed Orbit';
  } else {
    classification = 'Stable Precessing Rosette';
  }

  return {
    exists: Number.isFinite(r0) && r0 > 0,
    circularRadiusM: r0,
    orbitalSpeedMS,
    orbitalPeriodS,
    uEffAtR0,
    uEffSecondDeriv,
    stabilityIndexNPlus3: nPlus3,
    isStable,
    radialToOrbitalFreqRatio,
    apsidalAngleDeg,
    classification,
  };
}

export function solveBinetOrbit(
  forceKind: 'inverse-square' | 'inverse-cube' | 'harmonic',
  massKg: number,
  angMomL: number,
  strengthK: number,
  energyJ: number,
): BinetOrbitResult {
  const m = Math.max(0.1, massKg);
  const L = Math.max(0.15, angMomL);
  const k = Math.max(0.1, strengthK);
  const points: BinetTrajectoryPoint[] = [];

  if (forceKind === 'inverse-square') {
    const p = (L * L) / (m * k);
    const eSq = Math.max(0, 1 + (2 * energyJ * L * L) / (m * k * k));
    const e = Math.sqrt(eSq);
    const periapsisM = p / (1 + e);
    const apoapsisM = e < 0.999 ? p / Math.max(1e-4, 1 - e) : null;

    let classification = 'Bound Ellipse';
    if (e < 0.02) classification = 'Circular Orbit (e = 0)';
    else if (e < 0.995) classification = `Bound Ellipse (e = ${e.toFixed(2)})`;
    else if (Math.abs(e - 1) <= 0.03) classification = 'Parabolic Escape (e ≈ 1)';
    else classification = `Hyperbolic Flyby (e = ${e.toFixed(2)})`;

    // Limit open trajectories to asymptote angle +/- maxTheta
    const thetaLimit = e >= 1 ? Math.acos(-1 / Math.max(1.02, e)) * 0.88 : Math.PI;
    const steps = 180;
    for (let i = 0; i <= steps; i++) {
      const theta = -thetaLimit + (2 * thetaLimit * i) / steps;
      const denom = 1 + e * Math.cos(theta);
      if (denom <= 0.04) continue;
      const r = Math.min(18, p / denom);
      points.push({
        x: r * Math.cos(theta),
        y: r * Math.sin(theta),
        r,
        theta,
      });
    }

    return {
      forceKind,
      eccentricity: e,
      semiLatusRectumM: p,
      periapsisM,
      apoapsisM,
      betaSquared: 1,
      classification,
      points,
    };
  }

  if (forceKind === 'harmonic') {
    // F = -k r, U = 0.5 k r^2; min energy for given L is L * sqrt(k/m)
    const omega = Math.sqrt(k / m);
    const eMin = L * omega;
    const safeE = Math.max(eMin, energyJ);
    const avgInvR2 = (m * safeE) / (L * L);
    const ampInvR2 = Math.sqrt(Math.max(0, avgInvR2 * avgInvR2 - (m * k) / (L * L)));
    const rMin = 1 / Math.sqrt(avgInvR2 + ampInvR2);
    const rMax = 1 / Math.sqrt(Math.max(1e-5, avgInvR2 - ampInvR2));
    const ecc = Math.sqrt(Math.max(0, 1 - (rMin * rMin) / (rMax * rMax)));

    const steps = 180;
    for (let i = 0; i <= steps; i++) {
      const theta = (2 * Math.PI * i) / steps;
      const invR2 = avgInvR2 + ampInvR2 * Math.cos(2 * theta);
      const r = 1 / Math.sqrt(Math.max(1e-5, invR2));
      points.push({
        x: r * Math.cos(theta),
        y: r * Math.sin(theta),
        r,
        theta,
      });
    }

    return {
      forceKind,
      eccentricity: ecc,
      semiLatusRectumM: rMin,
      periapsisM: rMin,
      apoapsisM: rMax,
      betaSquared: 4,
      classification: ecc < 0.03 ? 'Centered Circle (e ≈ 0)' : `Centered Harmonic Ellipse (b/a = ${(rMin / rMax).toFixed(2)})`,
      points,
    };
  }

  // inverse-cube: F = -k / r^3 => u'' + beta^2 u = 0 with beta^2 = 1 - m*k / L^2
  const betaSquared = 1 - (m * k) / (L * L);
  const rStart = 2.2;
  const u0 = 1 / rStart;
  const uPrime0 = 0.15;

  let classification = 'Cotes Spiral';
  if (betaSquared > 0.04) {
    classification = `Oscillatory Scattering Spiral (β² = ${betaSquared.toFixed(2)} > 0)`;
  } else if (betaSquared >= -0.04) {
    classification = 'Critical Circular Boundary (L² = mk)';
  } else {
    classification = `Inward Plunge Spiral (β² = ${betaSquared.toFixed(2)} < 0)`;
  }

  const steps = 200;
  const maxTheta = betaSquared < -0.04 ? 2.8 * Math.PI : 3.2 * Math.PI;
  for (let i = 0; i <= steps; i++) {
    const theta = (maxTheta * i) / steps;
    let u = u0;
    if (betaSquared > 0.02) {
      const beta = Math.sqrt(betaSquared);
      u = u0 * Math.cos(beta * theta) + (uPrime0 / beta) * Math.sin(beta * theta);
    } else if (betaSquared < -0.02) {
      const gamma = Math.sqrt(-betaSquared);
      u = u0 * Math.cosh(gamma * theta) + (uPrime0 / gamma) * Math.sinh(gamma * theta);
    } else {
      u = u0 + uPrime0 * theta;
    }
    if (u <= 0.04) break;
    const r = Math.min(8, 1 / u);
    points.push({
      x: r * Math.cos(theta),
      y: r * Math.sin(theta),
      r,
      theta,
    });
    if (r < 0.08) break;
  }

  return {
    forceKind,
    eccentricity: betaSquared < 0 ? 1 : 1.2,
    semiLatusRectumM: rStart,
    periapsisM: points.length > 0 ? Math.min(...points.map((pt) => pt.r)) : rStart,
    apoapsisM: null,
    betaSquared,
    classification,
    points,
  };
}

export function solveCentralScattering(
  energyJ: number,
  impactParamB: number,
  strengthK: number,
  repulsive: boolean,
): CentralScatteringResult {
  const E = Math.max(0.2, energyJ);
  const b = Math.max(0.15, impactParamB);
  const k = Math.max(0.1, strengthK);

  // tan(theta_scat / 2) = k / (2 E b)
  const halfAngleRad = Math.atan2(k, 2 * E * b);
  const deflectionAngleDeg = (2 * halfAngleRad * 180) / Math.PI;
  const cotHalf = (2 * E * b) / k;
  const ecc = Math.sqrt(1 + cotHalf * cotHalf);

  // Closest approach:
  // Repulsive: r_min = (k / 2E)(1 + e) / ... wait exact: r_min = a(e + 1) = (k/2E)(1 + sqrt(1 + (2Eb/k)^2))
  // Attractive: r_min = a(e - 1) = (k/2E)(sqrt(1 + (2Eb/k)^2) - 1)
  const aScale = k / (2 * E);
  const closestApproachM = repulsive ? aScale * (ecc + 1) : aScale * (ecc - 1);

  // Rutherford differential cross section: dsigma/dOmega = (k / (4E))^2 / sin^4(theta/2)
  const sinHalf = Math.max(1e-4, Math.sin(halfAngleRad));
  const differentialCrossSectionM2Sr = Math.pow(k / (4 * E), 2) / Math.pow(sinHalf, 4);

  // Build trajectory entering from bottom-left/left along x with impact y = +b, deflected by +/- theta_scat
  // Conic in symmetry axis coordinates: r = p / (e cos(phi) +- 1)
  // Repulsive hyperbola (center at (-c, 0) away from origin): r = p / (e cos(phi) - 1) -> phi_inf = acos(1/e)
  // Attractive hyperbola (wrapping around origin): r = p / (1 + e cos(phi)) -> phi_inf = acos(-1/e)
  const p = (b * b) / aScale; // since L^2/(m k) = (2 m E b^2)/(m k) = b^2 / (k / 2E)
  const points: { x: number; y: number }[] = [];

  if (repulsive) {
    const phiMax = Math.acos(1 / ecc) * 0.92;
    // Rotate so incoming asymptote (-phiMax) comes horizontally from x < 0, y = +b
    const incomingAngle = -phiMax;
    const rot = Math.PI - incomingAngle; // incoming particle approaches from angle pi (left)
    const steps = 140;
    for (let i = 0; i <= steps; i++) {
      const phi = -phiMax + (2 * phiMax * i) / steps;
      const denom = ecc * Math.cos(phi) - 1;
      if (denom <= 0.04) continue;
      const r = Math.min(8, p / denom);
      // Mirror y so incoming y is +b and repulsive bends upward (+y)
      const lx = r * Math.cos(phi + rot);
      const ly = -r * Math.sin(phi + rot);
      points.push({ x: lx, y: ly });
    }
  } else {
    const phiMax = Math.acos(-1 / ecc) * 0.92;
    const rot = Math.PI - phiMax;
    const steps = 140;
    for (let i = 0; i <= steps; i++) {
      const phi = -phiMax + (2 * phiMax * i) / steps;
      const denom = 1 + ecc * Math.cos(phi);
      if (denom <= 0.04) continue;
      const r = Math.min(8, p / denom);
      // Attractive pulls incoming +b beam downward around origin
      const lx = r * Math.cos(-phi + rot);
      const ly = r * Math.sin(-phi + rot);
      points.push({ x: lx, y: ly });
    }
  }

  return {
    deflectionAngleDeg,
    closestApproachM,
    eccentricity: ecc,
    differentialCrossSectionM2Sr,
    asymptoteAngleDeg: (Math.acos(1 / ecc) * 180) / Math.PI,
    points,
  };
}
