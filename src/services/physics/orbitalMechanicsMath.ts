export interface TwoBodyReductionResult {
  totalMassKg: number;
  reducedMassKg: number;
  r1Ratio: number;
  r2Ratio: number;
  r1AU: number;
  r2AU: number;
  speedRatioV1ToV2: number;
}

export interface KeplerOrbitPoint {
  thetaDeg: number;
  r: number;
  x: number;
  y: number;
}

export interface KeplerOrbitResult {
  classification: 'Circle' | 'Ellipse' | 'Parabola' | 'Hyperbola';
  semiLatusRectum: number;
  eccentricity: number;
  semiMajorAxis: number | null;
  periapsis: number;
  apoapsis: number | null;
  specificEnergy: number;
  orbitalPeriod: number | null;
  currentRadius: number;
  currentSpeed: number;
  circularSpeedAtR: number;
  escapeSpeedAtR: number;
  hyperbolicExcessSpeed: number | null;
  points: KeplerOrbitPoint[];
}

export interface GeostationaryResult {
  geostationaryRadiusKm: number;
  geostationaryAltitudeKm: number;
  orbitalRadiusKm: number;
  circularSpeedKmS: number;
  escapeSpeedKmS: number;
  orbitalPeriodHours: number;
  revolutionsPerDay: number;
}

export interface HohmannTransferResult {
  r1Km: number;
  r2Km: number;
  transferSemiMajorKm: number;
  vCircular1KmS: number;
  vCircular2KmS: number;
  vTransferPeriapsisKmS: number;
  vTransferApoapsisKmS: number;
  deltaV1KmS: number;
  deltaV2KmS: number;
  totalDeltaVKmS: number;
  transferTimeHours: number;
  phaseLeadDeg: number;
}

export interface LagrangePointCoord {
  id: 'L1' | 'L2' | 'L3' | 'L4' | 'L5';
  x: number;
  y: number;
  omegaEffective: number;
}

export interface Restricted3BodyResult {
  mu: number;
  xPrimary: number;
  xSecondary: number;
  lagrangePoints: LagrangePointCoord[];
  l4Stable: boolean;
}

export interface TidalAndPrecessionResult {
  differentialTidalAccelMS2: number;
  tidalStretchRatioToSurfaceG: number;
  rocheLimitKm: number;
  relPrecessionArcsecPerOrbit: number;
  j2PrecessionDegPerOrbit: number;
}

const G_SI = 6.6743e-11;

export function solveTwoBodyReduction(
  m1Kg: number,
  m2Kg: number,
  separationAU: number,
): TwoBodyReductionResult {
  const m1 = Math.max(0.05, m1Kg);
  const m2 = Math.max(0.05, m2Kg);
  const sep = Math.max(0.1, separationAU);
  const totalMassKg = m1 + m2;
  const reducedMassKg = (m1 * m2) / totalMassKg;
  const r1Ratio = m2 / totalMassKg;
  const r2Ratio = m1 / totalMassKg;
  return {
    totalMassKg,
    reducedMassKg,
    r1Ratio,
    r2Ratio,
    r1AU: r1Ratio * sep,
    r2AU: r2Ratio * sep,
    speedRatioV1ToV2: m2 / m1,
  };
}

export function solveKeplerOrbit(
  muGrav: number,
  semiLatusRectum: number,
  eccentricity: number,
  trueAnomalyDeg: number,
): KeplerOrbitResult {
  const mu = Math.max(0.1, muGrav);
  const p = Math.max(0.2, semiLatusRectum);
  const e = Math.max(0, Math.min(2.2, eccentricity));
  const classification: KeplerOrbitResult['classification'] =
    e < 0.02 ? 'Circle' : e < 0.995 ? 'Ellipse' : e <= 1.005 ? 'Parabola' : 'Hyperbola';

  const periapsis = p / (1 + e);
  const apoapsis = e < 0.995 ? p / (1 - e) : null;
  const semiMajorAxis =
    Math.abs(1 - e * e) > 0.01 ? (e < 1 ? p / (1 - e * e) : -p / (e * e - 1)) : null;

  // Specific mechanical energy epsilon = mu * (e^2 - 1) / (2p)
  const specificEnergy = (mu * (e * e - 1)) / (2 * p);
  const orbitalPeriod =
    e < 0.995 && semiMajorAxis !== null && semiMajorAxis > 0
      ? 2 * Math.PI * Math.sqrt(Math.pow(semiMajorAxis, 3) / mu)
      : null;

  const thMaxDeg = e < 0.995 ? 360 : Math.min(155, ((Math.acos(-1 / Math.max(1.01, e)) * 180) / Math.PI) * 0.86);
  const clampedDeg = e < 0.995 ? trueAnomalyDeg : Math.max(-thMaxDeg, Math.min(thMaxDeg, trueAnomalyDeg));
  const thRad = (clampedDeg * Math.PI) / 180;
  const denom = Math.max(0.08, 1 + e * Math.cos(thRad));
  const currentRadius = p / denom;

  // Vis-viva: v^2 = mu * (2/r - 1/a) = 2 * (epsilon + mu/r)
  const vSq = Math.max(0, 2 * (specificEnergy + mu / currentRadius));
  const currentSpeed = Math.sqrt(vSq);
  const circularSpeedAtR = Math.sqrt(mu / currentRadius);
  const escapeSpeedAtR = Math.sqrt((2 * mu) / currentRadius);
  const hyperbolicExcessSpeed = e > 1.005 ? Math.sqrt(Math.max(0, 2 * specificEnergy)) : null;

  const points: KeplerOrbitPoint[] = [];
  const steps = 180;
  const startDeg = e < 0.995 ? 0 : -thMaxDeg;
  const endDeg = e < 0.995 ? 360 : thMaxDeg;
  for (let i = 0; i <= steps; i++) {
    const deg = startDeg + ((endDeg - startDeg) * i) / steps;
    const rad = (deg * Math.PI) / 180;
    const d = 1 + e * Math.cos(rad);
    if (d <= 0.05) continue;
    const r = p / d;
    points.push({
      thetaDeg: deg,
      r,
      x: r * Math.cos(rad),
      y: r * Math.sin(rad),
    });
  }

  return {
    classification,
    semiLatusRectum: p,
    eccentricity: e,
    semiMajorAxis,
    periapsis,
    apoapsis,
    specificEnergy,
    orbitalPeriod,
    currentRadius,
    currentSpeed,
    circularSpeedAtR,
    escapeSpeedAtR,
    hyperbolicExcessSpeed,
    points,
  };
}

export function solveGeostationarySatellite(
  planetMass1e24Kg: number,
  planetRadiusKm: number,
  rotationPeriodHours: number,
  altitudeKm: number,
): GeostationaryResult {
  const muKm3S2 = Math.max(100, planetMass1e24Kg * 1e24 * G_SI * 1e-9);
  const R = Math.max(500, planetRadiusKm);
  const rotSec = Math.max(0.5, rotationPeriodHours) * 3600;
  const geostationaryRadiusKm = Math.cbrt((muKm3S2 * rotSec * rotSec) / (4 * Math.PI * Math.PI));
  const geostationaryAltitudeKm = geostationaryRadiusKm - R;

  const orbitalRadiusKm = R + Math.max(100, altitudeKm);
  const circularSpeedKmS = Math.sqrt(muKm3S2 / orbitalRadiusKm);
  const escapeSpeedKmS = Math.SQRT2 * circularSpeedKmS;
  const orbitalPeriodHours = (2 * Math.PI * Math.sqrt(Math.pow(orbitalRadiusKm, 3) / muKm3S2)) / 3600;
  const revolutionsPerDay = rotationPeriodHours / Math.max(1e-4, orbitalPeriodHours);

  return {
    geostationaryRadiusKm,
    geostationaryAltitudeKm,
    orbitalRadiusKm,
    circularSpeedKmS,
    escapeSpeedKmS,
    orbitalPeriodHours,
    revolutionsPerDay,
  };
}

export function solveHohmannTransfer(
  muKm3S2: number,
  r1Km: number,
  r2Km: number,
): HohmannTransferResult {
  const mu = Math.max(1000, muKm3S2);
  const r1 = Math.max(1000, r1Km);
  const r2 = Math.max(1000, r2Km);
  const transferSemiMajorKm = (r1 + r2) / 2;

  const vCircular1KmS = Math.sqrt(mu / r1);
  const vCircular2KmS = Math.sqrt(mu / r2);
  const vTransferPeriapsisKmS = Math.sqrt(mu * (2 / r1 - 1 / transferSemiMajorKm));
  const vTransferApoapsisKmS = Math.sqrt(mu * (2 / r2 - 1 / transferSemiMajorKm));

  const deltaV1KmS = Math.abs(vTransferPeriapsisKmS - vCircular1KmS);
  const deltaV2KmS = Math.abs(vCircular2KmS - vTransferApoapsisKmS);
  const totalDeltaVKmS = deltaV1KmS + deltaV2KmS;
  const transferTimeHours = (Math.PI * Math.sqrt(Math.pow(transferSemiMajorKm, 3) / mu)) / 3600;

  // Target angular advance during transfer: pi * sqrt((a_tx / r2)^3)
  const targetSweepRad = Math.PI * Math.pow(transferSemiMajorKm / r2, 1.5);
  const phaseLeadDeg = ((Math.PI - targetSweepRad) * 180) / Math.PI;

  return {
    r1Km: r1,
    r2Km: r2,
    transferSemiMajorKm,
    vCircular1KmS,
    vCircular2KmS,
    vTransferPeriapsisKmS,
    vTransferApoapsisKmS,
    deltaV1KmS,
    deltaV2KmS,
    totalDeltaVKmS,
    transferTimeHours,
    phaseLeadDeg,
  };
}

function cr3bpOmega(x: number, y: number, mu: number): number {
  const r1 = Math.hypot(x + mu, y);
  const r2 = Math.hypot(x - (1 - mu), y);
  return 0.5 * (x * x + y * y) + (1 - mu) / Math.max(1e-6, r1) + mu / Math.max(1e-6, r2);
}

function cr3bpGradX(x: number, mu: number): number {
  const x1 = x + mu;
  const x2 = x - (1 - mu);
  return x - ((1 - mu) * x1) / Math.pow(Math.abs(x1), 3) - (mu * x2) / Math.pow(Math.abs(x2), 3);
}

function cr3bpGradXX(x: number, mu: number): number {
  const x1 = Math.abs(x + mu);
  const x2 = Math.abs(x - (1 - mu));
  return 1 + (2 * (1 - mu)) / Math.pow(x1, 3) + (2 * mu) / Math.pow(x2, 3);
}

function solveCollinearRoot(initialX: number, mu: number): number {
  let x = initialX;
  for (let i = 0; i < 40; i++) {
    const f = cr3bpGradX(x, mu);
    const df = cr3bpGradXX(x, mu);
    const step = f / df;
    x -= step;
    if (Math.abs(step) < 1e-12) break;
  }
  return x;
}

export function solveRestricted3BodyAndLagrange(massRatioMu: number): Restricted3BodyResult {
  const mu = Math.max(0.001, Math.min(0.45, massRatioMu));
  const xPrimary = -mu;
  const xSecondary = 1 - mu;

  const hillApprox = Math.cbrt(mu / 3);
  const xL1 = solveCollinearRoot(xSecondary - hillApprox, mu);
  const xL2 = solveCollinearRoot(xSecondary + hillApprox, mu);
  const xL3 = solveCollinearRoot(-1 - (5 * mu) / 12, mu);

  const xTri = 0.5 - mu;
  const yTri = Math.sqrt(3) / 2;

  const lagrangePoints: LagrangePointCoord[] = [
    { id: 'L1', x: xL1, y: 0, omegaEffective: cr3bpOmega(xL1, 0, mu) },
    { id: 'L2', x: xL2, y: 0, omegaEffective: cr3bpOmega(xL2, 0, mu) },
    { id: 'L3', x: xL3, y: 0, omegaEffective: cr3bpOmega(xL3, 0, mu) },
    { id: 'L4', x: xTri, y: yTri, omegaEffective: cr3bpOmega(xTri, yTri, mu) },
    { id: 'L5', x: xTri, y: -yTri, omegaEffective: cr3bpOmega(xTri, -yTri, mu) },
  ];

  // Gascheau linear stability criterion: 27 mu (1 - mu) < 1 => mu < ~0.03852
  const l4Stable = 27 * mu * (1 - mu) < 1;

  return {
    mu,
    xPrimary,
    xSecondary,
    lagrangePoints,
    l4Stable,
  };
}

export function solveTidalAndPrecession(
  primaryMassKg: number,
  primaryRadiusKm: number,
  secondaryRadiusKm: number,
  distanceKm: number,
  densityRatioPrimaryToSecondary = 1.5,
  semiMajorAU = 0.387,
  eccentricity = 0.2056,
  j2Oblateness = 1.0826e-3,
): TidalAndPrecessionResult {
  const rMeters = Math.max(1e6, distanceKm * 1000);
  const secRadMeters = Math.max(1e5, secondaryRadiusKm * 1000);
  const primRadMeters = Math.max(1e5, primaryRadiusKm * 1000);
  const differentialTidalAccelMS2 = (2 * G_SI * primaryMassKg * secRadMeters) / Math.pow(rMeters, 3);
  const surfaceG = (G_SI * primaryMassKg) / (primRadMeters * primRadMeters);
  const tidalStretchRatioToSurfaceG = differentialTidalAccelMS2 / Math.max(1e-9, surfaceG);
  const rocheLimitKm = 2.44 * primaryRadiusKm * Math.cbrt(Math.max(0.1, densityRatioPrimaryToSecondary));

  // General-relativistic periapsis advance per orbit: dPhi = 6 * pi * G * M / (c^2 * a * (1 - e^2))
  const cLight = 299792458;
  const aMeters = Math.max(1e9, semiMajorAU * 1.495978707e11);
  const oneMinusESq = Math.max(0.05, 1 - eccentricity * eccentricity);
  const dPhiRad = (6 * Math.PI * G_SI * primaryMassKg) / (cLight * cLight * aMeters * oneMinusESq);
  const relPrecessionArcsecPerOrbit = (dPhiRad * 180 * 3600) / Math.PI;

  // Equatorial J2 prograde precession in deg/orbit at (R / p)^2
  const ratioSq = Math.pow(primRadMeters / (rMeters * oneMinusESq), 2);
  const j2PrecessionDegPerOrbit = ((3 * Math.PI * j2Oblateness * ratioSq) * 180) / Math.PI;

  return {
    differentialTidalAccelMS2,
    tidalStretchRatioToSurfaceG,
    rocheLimitKm,
    relPrecessionArcsecPerOrbit,
    j2PrecessionDegPerOrbit,
  };
}
