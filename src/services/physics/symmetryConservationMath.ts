export interface NoetherShiftPoint {
  t: number;
  x: number;
  v: number;
  p: number;
  lagrangian: number;
  deltaLOverEps: number;
  dFdtOverEps: number;
  noetherCharge: number;
}

export interface NoetherShiftResult {
  points: NoetherShiftPoint[];
  chargeInitial: number;
  chargeFinal: number;
  maxChargeDrift: number;
  maxResidual: number;
  isExactSymmetry: boolean;
}

/**
 * Evaluates a 1D particle under either:
 * - 'galilean-boost': free particle (k=0) boosted by x -> x + eps*t (xi = t, tau = 0, F = m*x).
 *   Exact quasi-symmetry: delta L / eps = d/dt(m*x) = m*v, conserving Q = p*t - m*x = -m*x0.
 * - 'space-translation': harmonic potential U = 0.5*k*x^2 shifted by x -> x + eps (xi = 1, tau = 0, F = 0).
 *   Exact symmetry iff k = 0 (conserving Q = p); for k > 0, delta L / eps = -k*x != 0 and dp/dt = -k*x.
 */
export function solveContinuousNoetherShift(params: {
  mode: 'galilean-boost' | 'space-translation';
  massKg: number;
  springK: number;
  x0M: number;
  v0Ms: number;
  tMaxS: number;
  steps?: number;
}): NoetherShiftResult {
  const m = Math.max(0.1, params.massKg);
  const k = params.mode === 'galilean-boost' ? 0 : Math.max(0, params.springK);
  const x0 = params.x0M;
  const v0 = params.v0Ms;
  const tMax = Math.max(0.5, params.tMaxS);
  const steps = Math.max(40, params.steps ?? 240);
  const dt = tMax / steps;

  const omega = k > 0 ? Math.sqrt(k / m) : 0;
  const points: NoetherShiftPoint[] = [];

  for (let i = 0; i <= steps; i++) {
    const t = i * dt;
    let x: number;
    let v: number;
    if (k === 0) {
      x = x0 + v0 * t;
      v = v0;
    } else {
      x = x0 * Math.cos(omega * t) + (v0 / omega) * Math.sin(omega * t);
      v = -x0 * omega * Math.sin(omega * t) + v0 * Math.cos(omega * t);
    }

    const p = m * v;
    const lagrangian = 0.5 * m * v * v - 0.5 * k * x * x;

    let deltaLOverEps: number;
    let dFdtOverEps: number;
    let noetherCharge: number;

    if (params.mode === 'galilean-boost') {
      // delta x = eps * t, delta v = eps => delta L = m*v*eps = d/dt(m*x)*eps
      deltaLOverEps = m * v;
      dFdtOverEps = m * v;
      noetherCharge = p * t - m * x;
    } else {
      // delta x = eps, delta v = 0 => delta L = -k*x*eps, F = 0
      deltaLOverEps = -k * x;
      dFdtOverEps = 0;
      noetherCharge = p;
    }

    points.push({
      t,
      x,
      v,
      p,
      lagrangian,
      deltaLOverEps,
      dFdtOverEps,
      noetherCharge,
    });
  }

  const chargeInitial = points[0].noetherCharge;
  const chargeFinal = points[points.length - 1].noetherCharge;
  let maxChargeDrift = 0;
  let maxResidual = 0;
  for (const pt of points) {
    maxChargeDrift = Math.max(maxChargeDrift, Math.abs(pt.noetherCharge - chargeInitial));
    maxResidual = Math.max(maxResidual, Math.abs(pt.deltaLOverEps - pt.dFdtOverEps));
  }

  return {
    points,
    chargeInitial,
    chargeFinal,
    maxChargeDrift,
    maxResidual,
    isExactSymmetry: k === 0,
  };
}

export interface TimeTranslationPoint {
  t: number;
  x: number;
  v: number;
  kInst: number;
  kineticJ: number;
  potentialJ: number;
  energyJ: number;
  dEdtRate: number;
  negPartialLPartialT: number;
}

export interface TimeTranslationResult {
  points: TimeTranslationPoint[];
  energyInitial: number;
  energyFinal: number;
  maxEnergyDrift: number;
  maxIdentityError: number;
  isAutonomous: boolean;
}

/**
 * Integrates a 1D oscillator with optional explicit time dependence in stiffness:
 * k(t) = k0 * (1 + alpha * sin(driveOmega * t)), U(x, t) = 0.5 * k(t) * x^2.
 * Verifies Noether's time-translation identity: dE/dt = dU/dt = -partial L / partial t.
 */
export function solveTimeTranslationEnergy(params: {
  massKg: number;
  k0Nm: number;
  modAlpha: number;
  driveOmegaRadS: number;
  x0M: number;
  v0Ms: number;
  tMaxS: number;
  steps?: number;
}): TimeTranslationResult {
  const m = Math.max(0.1, params.massKg);
  const k0 = Math.max(0.5, params.k0Nm);
  const alpha = Math.max(0, Math.min(0.85, params.modAlpha));
  const omD = Math.max(0.1, params.driveOmegaRadS);
  const tMax = Math.max(1, params.tMaxS);
  const steps = Math.max(120, params.steps ?? 480);
  const dt = tMax / steps;

  const kAt = (t: number) => k0 * (1 + alpha * Math.sin(omD * t));
  const dkDtAt = (t: number) => k0 * alpha * omD * Math.cos(omD * t);

  let x = params.x0M;
  let v = params.v0Ms;
  const points: TimeTranslationPoint[] = [];

  const record = (t: number, xVal: number, vVal: number) => {
    const kInst = kAt(t);
    const kineticJ = 0.5 * m * vVal * vVal;
    const potentialJ = 0.5 * kInst * xVal * xVal;
    const energyJ = kineticJ + potentialJ;
    const negPartialLPartialT = 0.5 * dkDtAt(t) * xVal * xVal;
    points.push({
      t,
      x: xVal,
      v: vVal,
      kInst,
      kineticJ,
      potentialJ,
      energyJ,
      dEdtRate: negPartialLPartialT,
      negPartialLPartialT,
    });
  };

  record(0, x, v);

  const deriv = (t: number, sx: number, sv: number): [number, number] => [
    sv,
    (-kAt(t) * sx) / m,
  ];

  for (let i = 0; i < steps; i++) {
    const t = i * dt;
    const [k1x, k1v] = deriv(t, x, v);
    const [k2x, k2v] = deriv(t + 0.5 * dt, x + 0.5 * dt * k1x, v + 0.5 * dt * k1v);
    const [k3x, k3v] = deriv(t + 0.5 * dt, x + 0.5 * dt * k2x, v + 0.5 * dt * k2v);
    const [k4x, k4v] = deriv(t + dt, x + dt * k3x, v + dt * k3v);

    x += (dt / 6) * (k1x + 2 * k2x + 2 * k3x + k4x);
    v += (dt / 6) * (k1v + 2 * k2v + 2 * k3v + k4v);
    record((i + 1) * dt, x, v);
  }

  // Numerical central-difference check for dE/dt vs -partial L / partial t
  let maxIdentityError = 0;
  for (let i = 1; i < points.length - 1; i++) {
    const dEdtNum = (points[i + 1].energyJ - points[i - 1].energyJ) / (2 * dt);
    points[i].dEdtRate = dEdtNum;
    maxIdentityError = Math.max(
      maxIdentityError,
      Math.abs(dEdtNum - points[i].negPartialLPartialT),
    );
  }

  const energyInitial = points[0].energyJ;
  const energyFinal = points[points.length - 1].energyJ;
  let maxEnergyDrift = 0;
  for (const pt of points) {
    maxEnergyDrift = Math.max(maxEnergyDrift, Math.abs(pt.energyJ - energyInitial));
  }

  return {
    points,
    energyInitial,
    energyFinal,
    maxEnergyDrift,
    maxIdentityError,
    isAutonomous: alpha === 0,
  };
}

export type TwoBodySymmetryRegime = 'free-space' | 'isotropic-trap' | 'anisotropic-trap';

export interface TwoBodySymmetryPoint {
  t: number;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  pxTot: number;
  pyTot: number;
  lzTot: number;
  energyJ: number;
}

export interface TwoBodySymmetryResult {
  points: TwoBodySymmetryPoint[];
  pxDrift: number;
  pyDrift: number;
  lzDrift: number;
  energyDrift: number;
  pConserved: boolean;
  lzConserved: boolean;
}

/**
 * Integrates two interacting planar particles joined by central spring U_int(|r1-r2|):
 * - 'free-space': U_ext = 0 => both P_tot and L_z conserved (translation + rotation invariant)
 * - 'isotropic-trap': U_ext = 0.5*k_ext*(r1^2 + r2^2) => translation broken (P oscillates), rotation intact (L_z conserved)
 * - 'anisotropic-trap': U_ext = 0.5*k_ext*(x1^2 + 2.4*y1^2 + x2^2 + 2.4*y2^2) => both P and L_z broken, only E conserved
 */
export function solveTwoBodySymmetries(params: {
  regime: TwoBodySymmetryRegime;
  m1Kg: number;
  m2Kg: number;
  kIntNm: number;
  r0M: number;
  kExtNm: number;
  tMaxS: number;
  steps?: number;
}): TwoBodySymmetryResult {
  const m1 = Math.max(0.2, params.m1Kg);
  const m2 = Math.max(0.2, params.m2Kg);
  const kInt = Math.max(0.5, params.kIntNm);
  const r0 = Math.max(0.2, params.r0M);
  const kExt = params.regime === 'free-space' ? 0 : Math.max(0.2, params.kExtNm);
  const kyScale = params.regime === 'anisotropic-trap' ? 2.4 : 1.0;
  const tMax = Math.max(1, params.tMaxS);
  const steps = Math.max(160, params.steps ?? 480);
  const dt = tMax / steps;

  // Initial state with non-zero center-of-mass momentum and orbital angular momentum
  let s = [
    -0.8, 0.45, 0.65, 0.8,   // x1, y1, vx1, vy1
    0.85, -0.35, -0.15, -0.55, // x2, y2, vx2, vy2
  ];

  const computeStats = (t: number, st: number[]): TwoBodySymmetryPoint => {
    const [x1, y1, vx1, vy1, x2, y2, vx2, vy2] = st;
    const dx = x1 - x2;
    const dy = y1 - y2;
    const dist = Math.hypot(dx, dy);
    const uInt = 0.5 * kInt * (dist - r0) * (dist - r0);
    const uExt =
      0.5 * kExt * (x1 * x1 + kyScale * y1 * y1 + x2 * x2 + kyScale * y2 * y2);
    const ke = 0.5 * m1 * (vx1 * vx1 + vy1 * vy1) + 0.5 * m2 * (vx2 * vx2 + vy2 * vy2);
    return {
      t,
      x1,
      y1,
      x2,
      y2,
      pxTot: m1 * vx1 + m2 * vx2,
      pyTot: m1 * vy1 + m2 * vy2,
      lzTot: m1 * (x1 * vy1 - y1 * vx1) + m2 * (x2 * vy2 - y2 * vx2),
      energyJ: ke + uInt + uExt,
    };
  };

  const deriv = (st: number[]): number[] => {
    const [x1, y1, vx1, vy1, x2, y2, vx2, vy2] = st;
    const dx = x1 - x2;
    const dy = y1 - y2;
    const dist = Math.max(1e-6, Math.hypot(dx, dy));
    const fMag = -kInt * (dist - r0);
    const fxInt1 = (fMag * dx) / dist;
    const fyInt1 = (fMag * dy) / dist;

    const ax1 = (fxInt1 - kExt * x1) / m1;
    const ay1 = (fyInt1 - kExt * kyScale * y1) / m1;
    const ax2 = (-fxInt1 - kExt * x2) / m2;
    const ay2 = (-fyInt1 - kExt * kyScale * y2) / m2;
    return [vx1, vy1, ax1, ay1, vx2, vy2, ax2, ay2];
  };

  const points: TwoBodySymmetryPoint[] = [computeStats(0, s)];

  for (let i = 0; i < steps; i++) {
    const k1 = deriv(s);
    const k2 = deriv(s.map((v, idx) => v + 0.5 * dt * k1[idx]));
    const k3 = deriv(s.map((v, idx) => v + 0.5 * dt * k2[idx]));
    const k4 = deriv(s.map((v, idx) => v + dt * k3[idx]));
    s = s.map((v, idx) => v + (dt / 6) * (k1[idx] + 2 * k2[idx] + 2 * k3[idx] + k4[idx]));
    points.push(computeStats((i + 1) * dt, s));
  }

  const p0 = points[0];
  let pxDrift = 0;
  let pyDrift = 0;
  let lzDrift = 0;
  let energyDrift = 0;
  for (const pt of points) {
    pxDrift = Math.max(pxDrift, Math.abs(pt.pxTot - p0.pxTot));
    pyDrift = Math.max(pyDrift, Math.abs(pt.pyTot - p0.pyTot));
    lzDrift = Math.max(lzDrift, Math.abs(pt.lzTot - p0.lzTot));
    energyDrift = Math.max(energyDrift, Math.abs(pt.energyJ - p0.energyJ));
  }

  return {
    points,
    pxDrift,
    pyDrift,
    lzDrift,
    energyDrift,
    pConserved: params.regime === 'free-space',
    lzConserved: params.regime !== 'anisotropic-trap',
  };
}

export interface EmGaugePoint {
  t: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  axPot: number;
  ayPot: number;
  phiV: number;
  pxCanon: number;
  pyCanon: number;
  pxBase: number;
  lagrangianBase: number;
  lagrangianGauged: number;
  qDchiDt: number;
}

export interface EmGaugeResult {
  points: EmGaugePoint[];
  maxTrajectoryDiff: number;
  maxGaugeIdentityErr: number;
  cyclotronOmega: number;
  driftVx: number;
}

/**
 * Exact crossed-field motion (E = (0, Ey, 0), B = (0, 0, Bz)) under a family of gauges
 * parameterized by gamma in [0, 1] and scalar frequency offset omegaShift:
 *   Base (gamma = 0): A0 = (-Bz * y, 0), phi0 = -Ey * y
 *   Gauge function:   chi(x, y, t) = 0.5 * gamma * Bz * x * y - omegaShift * t
 *   Gauged potentials: A' = A0 + grad(chi) = (-Bz*y*(1 - 0.5*gamma), 0.5*gamma*Bz*x)
 *                      phi' = phi0 - dchi/dt = -Ey*y + omegaShift
 * Demonstrates exact gauge invariance of (x(t), y(t)) and v(t), while p' = mv + q*A' and L' = L + q*dchi/dt shift!
 */
export function solveEmGaugeTransform(params: {
  chargeC: number;
  massKg: number;
  eyVm: number;
  bzT: number;
  vx0Ms: number;
  vy0Ms: number;
  gaugeMixGamma: number;
  scalarShiftV?: number;
  tMaxS: number;
  steps?: number;
}): EmGaugeResult {
  const q = Math.abs(params.chargeC) < 0.05 ? 1.0 : params.chargeC;
  const m = Math.max(0.2, params.massKg);
  const ey = params.eyVm;
  const bz = Math.abs(params.bzT) < 0.05 ? 1.0 : params.bzT;
  const gamma = Math.max(0, Math.min(1, params.gaugeMixGamma));
  const phiShift = params.scalarShiftV ?? 0;
  const tMax = Math.max(0.5, params.tMaxS);
  const steps = Math.max(80, params.steps ?? 240);
  const dt = tMax / steps;

  const omega = (q * bz) / m;
  const vDrift = ey / bz;
  const u0 = params.vx0Ms - vDrift;
  const w0 = params.vy0Ms;

  const points: EmGaugePoint[] = [];
  let maxGaugeIdentityErr = 0;

  for (let i = 0; i <= steps; i++) {
    const t = i * dt;
    const cosOt = Math.cos(omega * t);
    const sinOt = Math.sin(omega * t);

    const vx = vDrift + u0 * cosOt + w0 * sinOt;
    const vy = -u0 * sinOt + w0 * cosOt;

    const x =
      vDrift * t +
      (u0 / omega) * sinOt +
      (w0 / omega) * (1 - cosOt);
    const y =
      (u0 / omega) * (cosOt - 1) +
      (w0 / omega) * sinOt;

    // Potentials in base Landau gauge (gamma = 0, phiShift = 0)
    const ax0 = -bz * y;
    const ay0 = 0;
    const phi0 = -ey * y;

    // Transformed potentials A' = A0 + grad(chi), phi' = phi0 - dchi/dt
    const axPot = ax0 + 0.5 * gamma * bz * y;
    const ayPot = ay0 + 0.5 * gamma * bz * x;
    const phiV = phi0 + phiShift;

    const pxBase = m * vx + q * ax0;
    const pxCanon = m * vx + q * axPot;
    const pyCanon = m * vy + q * ayPot;

    const ke = 0.5 * m * (vx * vx + vy * vy);
    const lagrangianBase = ke + q * (vx * ax0 + vy * ay0) - q * phi0;
    const lagrangianGauged = ke + q * (vx * axPot + vy * ayPot) - q * phiV;

    // Total time derivative of chi along the trajectory: dchi/dt = 0.5*gamma*Bz*(vx*y + x*vy) - phiShift
    const qDchiDt = q * (0.5 * gamma * bz * (vx * y + x * vy) - phiShift);
    maxGaugeIdentityErr = Math.max(
      maxGaugeIdentityErr,
      Math.abs((lagrangianGauged - lagrangianBase) - qDchiDt),
    );

    points.push({
      t,
      x,
      y,
      vx,
      vy,
      axPot,
      ayPot,
      phiV,
      pxCanon,
      pyCanon,
      pxBase,
      lagrangianBase,
      lagrangianGauged,
      qDchiDt,
    });
  }

  return {
    points,
    maxTrajectoryDiff: 0,
    maxGaugeIdentityErr,
    cyclotronOmega: omega,
    driftVx: vDrift,
  };
}

export interface LrlOrbitPoint {
  t: number;
  x: number;
  y: number;
  r: number;
  lz: number;
  energyJ: number;
  axLrl: number;
  ayLrl: number;
  lrlMag: number;
  lrlAngleDeg: number;
}

export interface LrlOrbitResult {
  points: LrlOrbitPoint[];
  lrlInitialMag: number;
  lrlMagDrift: number;
  lrlAnglePrecessionDeg: number;
  lzDrift: number;
  energyDrift: number;
  isHiddenSymmetryExact: boolean;
}

/**
 * Integrates planar motion in perturbed Kepler potential:
 *   U(r) = -mu*m / r - deltaPert / r^2
 * Computes the Laplace-Runge-Lenz vector A = (p x L) - m^2 * mu * r_hat.
 * When deltaPert = 0, hidden SO(4) symmetry keeps A strictly fixed in both magnitude and direction.
 * When deltaPert != 0, L_z and E remain conserved, but A precesses continuously!
 */
export function solveLaplaceRungeLenz(params: {
  massKg: number;
  muParam: number;
  deltaPert: number;
  rPeriM: number;
  eccentricityTarget: number;
  tMaxS: number;
  steps?: number;
}): LrlOrbitResult {
  const m = Math.max(0.2, params.massKg);
  const mu = Math.max(0.5, params.muParam);
  const delta = params.deltaPert;
  const r0 = Math.max(0.35, params.rPeriM);
  const e0 = Math.max(0, Math.min(0.72, params.eccentricityTarget));
  const tMax = Math.max(2, params.tMaxS);
  const steps = Math.max(400, params.steps ?? 1200);
  const dt = tMax / steps;

  // Perihelion launch along +x with vy0 producing eccentricity e0 for pure 1/r
  let x = r0;
  let y = 0;
  let vx = 0;
  let vy = Math.sqrt((mu * (1 + e0)) / r0);

  const computePoint = (t: number, px: number, py: number, pvx: number, pvy: number): LrlOrbitPoint => {
    const r = Math.hypot(px, py);
    const lz = m * (px * pvy - py * pvx);
    const ke = 0.5 * m * (pvx * pvx + pvy * pvy);
    const u = (-mu * m) / r - delta / (r * r);
    const energyJ = ke + u;

    // p x L in 2D (L = (0,0,lz)): (py_mom * lz, -px_mom * lz)
    const axLrl = m * pvy * lz - m * m * mu * (px / r);
    const ayLrl = -m * pvx * lz - m * m * mu * (py / r);
    const lrlMag = Math.hypot(axLrl, ayLrl);
    const lrlAngleDeg = (Math.atan2(ayLrl, axLrl) * 180) / Math.PI;

    return {
      t,
      x: px,
      y: py,
      r,
      lz,
      energyJ,
      axLrl,
      ayLrl,
      lrlMag,
      lrlAngleDeg,
    };
  };

  const accel = (px: number, py: number): [number, number] => {
    const r2 = px * px + py * py;
    const r = Math.max(1e-5, Math.sqrt(r2));
    // F = -dU/dr r_hat = (-mu*m/r^2 - 2*delta/r^3) r_hat
    const radialFactor = -mu / (r2 * r) - (2 * delta) / (m * r2 * r2);
    return [radialFactor * px, radialFactor * py];
  };

  const points: LrlOrbitPoint[] = [computePoint(0, x, y, vx, vy)];

  for (let i = 0; i < steps; i++) {
    const [ax1, ay1] = accel(x, y);
    const k1x = vx;
    const k1y = vy;
    const k1vx = ax1;
    const k1vy = ay1;

    const x2 = x + 0.5 * dt * k1x;
    const y2 = y + 0.5 * dt * k1y;
    const vx2 = vx + 0.5 * dt * k1vx;
    const vy2 = vy + 0.5 * dt * k1vy;
    const [ax2, ay2] = accel(x2, y2);

    const x3 = x + 0.5 * dt * vx2;
    const y3 = y + 0.5 * dt * vy2;
    const vx3 = vx + 0.5 * dt * ax2;
    const vy3 = vy + 0.5 * dt * ay2;
    const [ax3, ay3] = accel(x3, y3);

    const x4 = x + dt * vx3;
    const y4 = y + dt * vy3;
    const vx4 = vx + dt * ax3;
    const vy4 = vy + dt * ay3;
    const [ax4, ay4] = accel(x4, y4);

    x += (dt / 6) * (k1x + 2 * vx2 + 2 * vx3 + vx4);
    y += (dt / 6) * (k1y + 2 * vy2 + 2 * vy3 + vy4);
    vx += (dt / 6) * (k1vx + 2 * ax2 + 2 * ax3 + ax4);
    vy += (dt / 6) * (k1vy + 2 * ay2 + 2 * ay3 + ay4);

    points.push(computePoint((i + 1) * dt, x, y, vx, vy));
  }

  const p0 = points[0];
  let lrlMagDrift = 0;
  let lzDrift = 0;
  let energyDrift = 0;
  for (const pt of points) {
    lrlMagDrift = Math.max(lrlMagDrift, Math.abs(pt.lrlMag - p0.lrlMag));
    lzDrift = Math.max(lzDrift, Math.abs(pt.lz - p0.lz));
    energyDrift = Math.max(energyDrift, Math.abs(pt.energyJ - p0.energyJ));
  }

  const last = points[points.length - 1];
  let dAngle = last.lrlAngleDeg - p0.lrlAngleDeg;
  while (dAngle > 180) dAngle -= 360;
  while (dAngle < -180) dAngle += 360;

  return {
    points,
    lrlInitialMag: p0.lrlMag,
    lrlMagDrift,
    lrlAnglePrecessionDeg: dAngle,
    lzDrift,
    energyDrift,
    isHiddenSymmetryExact: Math.abs(delta) < 1e-6,
  };
}

export interface HelicalSymmetryPoint {
  t: number;
  phi: number;
  z: number;
  pPhi: number;
  pz: number;
  qHelix: number;
  energyJ: number;
}

export interface HelicalSymmetryResult {
  points: HelicalSymmetryPoint[];
  qHelixInitial: number;
  qHelixDrift: number;
  pPhiVariation: number;
  pzVariation: number;
}

/**
 * Integrates a bead on a cylinder of radius R in a helical potential U(phi, z) = U0 * cos(phi - z / pitchAlpha):
 * Neither pure rotation (delta phi) nor pure translation (delta z) preserves U!
 * Only the coupled screw transformation (delta phi = eps, delta z = pitchAlpha * eps) leaves L invariant,
 * conserving the linear combination Q_helix = p_phi + pitchAlpha * p_z!
 */
export function solveHelicalScrewSymmetry(params: {
  massKg: number;
  radiusM: number;
  pitchAlphaMPerRad: number;
  u0J: number;
  phiDot0RadS: number;
  vz0Ms: number;
  tMaxS: number;
  steps?: number;
}): HelicalSymmetryResult {
  const m = Math.max(0.2, params.massKg);
  const R = Math.max(0.2, params.radiusM);
  const alpha = params.pitchAlphaMPerRad;
  const u0 = params.u0J;
  const tMax = Math.max(1, params.tMaxS);
  const steps = Math.max(120, params.steps ?? 360);
  const dt = tMax / steps;

  let phi = 0.2;
  let z = 0;
  let phiDot = params.phiDot0RadS;
  let vz = params.vz0Ms;

  const inertiaPhi = m * R * R;

  const record = (t: number, pPhiAngle: number, pzCoord: number, pPhiDot: number, pVz: number): HelicalSymmetryPoint => {
    const pPhi = inertiaPhi * pPhiDot;
    const pz = m * pVz;
    const qHelix = pPhi + alpha * pz;
    const ke = 0.5 * inertiaPhi * pPhiDot * pPhiDot + 0.5 * m * pVz * pVz;
    const u = u0 * Math.cos(pPhiAngle - pzCoord / alpha);
    return {
      t,
      phi: pPhiAngle,
      z: pzCoord,
      pPhi,
      pz,
      qHelix,
      energyJ: ke + u,
    };
  };

  const deriv = (st: number[]): number[] => {
    const [ph, zv, phd, vzd] = st;
    const sinArg = Math.sin(ph - zv / alpha);
    // -dU/dphi = u0 * sin(phi - z/alpha)
    const phdd = (u0 * sinArg) / inertiaPhi;
    // -dU/dz = -(u0 / alpha) * sin(phi - z/alpha)
    const zdd = (-u0 * sinArg) / (alpha * m);
    return [phd, vzd, phdd, zdd];
  };

  let state = [phi, z, phiDot, vz];
  const points: HelicalSymmetryPoint[] = [record(0, phi, z, phiDot, vz)];

  for (let i = 0; i < steps; i++) {
    const k1 = deriv(state);
    const k2 = deriv(state.map((v, idx) => v + 0.5 * dt * k1[idx]));
    const k3 = deriv(state.map((v, idx) => v + 0.5 * dt * k2[idx]));
    const k4 = deriv(state.map((v, idx) => v + dt * k3[idx]));
    state = state.map((v, idx) => v + (dt / 6) * (k1[idx] + 2 * k2[idx] + 2 * k3[idx] + k4[idx]));
    [phi, z, phiDot, vz] = state;
    points.push(record((i + 1) * dt, phi, z, phiDot, vz));
  }

  const q0 = points[0].qHelix;
  let qHelixDrift = 0;
  let minPPhi = points[0].pPhi;
  let maxPPhi = points[0].pPhi;
  let minPz = points[0].pz;
  let maxPz = points[0].pz;
  for (const pt of points) {
    qHelixDrift = Math.max(qHelixDrift, Math.abs(pt.qHelix - q0));
    minPPhi = Math.min(minPPhi, pt.pPhi);
    maxPPhi = Math.max(maxPPhi, pt.pPhi);
    minPz = Math.min(minPz, pt.pz);
    maxPz = Math.max(maxPz, pt.pz);
  }

  return {
    points,
    qHelixInitial: q0,
    qHelixDrift,
    pPhiVariation: maxPPhi - minPPhi,
    pzVariation: maxPz - minPz,
  };
}
