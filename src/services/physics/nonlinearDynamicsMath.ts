export type PhaseSystemKind = 'van-der-pol' | 'duffing-damped';

export type EquilibriumStability =
  | 'Saddle'
  | 'Stable Node'
  | 'Unstable Node'
  | 'Stable Spiral'
  | 'Unstable Spiral'
  | 'Center'
  | 'Degenerate';

export interface JacobianAnalysis {
  label: string;
  xEq: number;
  vEq: number;
  j11: number;
  j12: number;
  j21: number;
  j22: number;
  trace: number;
  det: number;
  discriminant: number;
  lambda1Real: number;
  lambda1Imag: number;
  lambda2Real: number;
  lambda2Imag: number;
  classification: EquilibriumStability;
  isStable: boolean;
}

export interface PhaseTrajectoryPoint {
  t: number;
  x: number;
  v: number;
  energy: number;
}

export interface PhaseVectorFieldSample {
  x: number;
  v: number;
  dx: number;
  dv: number;
}

export interface PhaseStabilityResult {
  kind: PhaseSystemKind;
  param: number; // mu for Van der Pol, gamma for damped Duffing
  x0: number;
  v0: number;
  tMax: number;
  equilibria: JacobianAnalysis[];
  primaryTrajectory: PhaseTrajectoryPoint[];
  secondaryTrajectory: PhaseTrajectoryPoint[];
  vectorField: PhaseVectorFieldSample[];
  nullclineVPoints: Array<{ x: number; v: number | null }>;
  estimatedLimitRadius: number;
  finalSpeed: number;
}

export type BifurcationKind = 'saddle-node' | 'pitchfork' | 'hopf';

export interface BifurcationBranchPoint {
  r: number;
  value: number;
  stable: boolean;
}

export interface BifurcationOrbitPoint {
  t: number;
  x: number;
  y: number; // velocity or cartesian y for Hopf
}

export interface BifurcationResult {
  kind: BifurcationKind;
  r: number;
  x0: number;
  omega: number;
  tMax: number;
  branches: BifurcationBranchPoint[];
  activeEquilibria: Array<{ value: number; stable: boolean; eigenvalueSummary: string }>;
  orbit: BifurcationOrbitPoint[];
  finalState: number;
  finalAmplitude: number;
}

export interface LorenzTrajectoryPoint {
  t: number;
  xA: number;
  yA: number;
  zA: number;
  xB: number;
  yB: number;
  zB: number;
  separation: number;
  logSeparationRatio: number;
}

export interface LorenzResult {
  mode: 'lorenz-divergence';
  sigma: number;
  rho: number;
  beta: number;
  delta0: number;
  tMax: number;
  lyapunovMax: number;
  doublingTime: number;
  maxSeparation: number;
  finalSeparation: number;
  isChaotic: boolean;
  poincareZMaxima: Array<{ zPrev: number; zNext: number }>;
  samples: LorenzTrajectoryPoint[];
}

export interface LogisticTreePoint {
  r: number;
  x: number;
}

export interface LogisticLyapunovPoint {
  r: number;
  lambda: number;
}

export interface LogisticCobwebSegment {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}

export interface LogisticMapResult {
  mode: 'logistic-feigenbaum';
  r: number;
  x0: number;
  steps: number;
  lyapunovActive: number;
  detectedPeriod: number | null; // null if chaotic / > 16
  regimeLabel: 'Fixed Point' | 'Periodic Cycle' | 'Chaotic Band';
  orbit: number[];
  cobwebSegments: LogisticCobwebSegment[];
  bifurcationPoints: LogisticTreePoint[];
  lyapunovCurve: LogisticLyapunovPoint[];
}

export interface DrivenPendulumSample {
  t: number;
  theta: number;
  thetaWrapped: number;
  omega: number;
  thetaTwinWrapped: number;
  omegaTwin: number;
  separation: number;
}

export interface DrivenPendulumResult {
  mode: 'driven-pendulum';
  gamma: number;
  driveAmp: number;
  driveOmega: number;
  theta0: number;
  omega0: number;
  poincarePoints: Array<{ thetaWrapped: number; omega: number; cycle: number }>;
  samples: DrivenPendulumSample[];
  lyapunovEstimate: number;
  isChaotic: boolean;
  maxAbsOmega: number;
}

export interface DoublePendulumSample {
  t: number;
  theta1A: number;
  theta2A: number;
  x1A: number;
  y1A: number;
  x2A: number;
  y2A: number;
  x2B: number;
  y2B: number;
  energyA: number;
  separation: number;
  logSeparationRatio: number;
}

export interface DoublePendulumResult {
  mode: 'double-pendulum';
  theta1Initial: number;
  theta2Initial: number;
  delta0: number;
  tMax: number;
  initialEnergy: number;
  finalEnergy: number;
  relativeEnergyDrift: number;
  finalSeparation: number;
  maxSeparation: number;
  lyapunovEstimate: number;
  samples: DoublePendulumSample[];
}

export interface StandardMapOrbitPoint {
  theta: number;
  p: number;
  orbitIndex: number;
  isRegularHint: boolean;
}

export interface StandardMapResult {
  mode: 'standard-map-kam';
  kickK: number;
  criticalK: number; // Greene's golden KAM threshold ~0.971635
  iterationsPerOrbit: number;
  areaPreservationDet: number;
  regularFraction: number;
  chaoticFraction: number;
  points: StandardMapOrbitPoint[];
}

function rk4Vec(
  y: number[],
  t: number,
  dt: number,
  deriv: (state: number[], time: number) => number[],
): number[] {
  const n = y.length;
  const k1 = deriv(y, t);
  const y2 = new Array<number>(n);
  for (let i = 0; i < n; i++) y2[i] = y[i] + 0.5 * dt * k1[i];
  const k2 = deriv(y2, t + 0.5 * dt);

  const y3 = new Array<number>(n);
  for (let i = 0; i < n; i++) y3[i] = y[i] + 0.5 * dt * k2[i];
  const k3 = deriv(y3, t + 0.5 * dt);

  const y4 = new Array<number>(n);
  for (let i = 0; i < n; i++) y4[i] = y[i] + dt * k3[i];
  const k4 = deriv(y4, t + dt);

  const out = new Array<number>(n);
  for (let i = 0; i < n; i++) {
    out[i] = y[i] + (dt / 6) * (k1[i] + 2 * k2[i] + 2 * k3[i] + k4[i]);
  }
  return out;
}

export function wrapAnglePi(theta: number): number {
  const twoPi = 2 * Math.PI;
  let wrapped = ((theta + Math.PI) % twoPi + twoPi) % twoPi - Math.PI;
  if (wrapped <= -Math.PI) wrapped += twoPi;
  return wrapped;
}

export function wrapAngleTwoPi(theta: number): number {
  const twoPi = 2 * Math.PI;
  return ((theta % twoPi) + twoPi) % twoPi;
}

/**
 * Classifies a 2D equilibrium from its Jacobian matrix entries via trace, determinant,
 * and discriminant Delta = tr(J)^2 - 4 det(J).
 */
export function classifyJacobian2x2(
  label: string,
  xEq: number,
  vEq: number,
  j11: number,
  j12: number,
  j21: number,
  j22: number,
): JacobianAnalysis {
  const trace = j11 + j22;
  const det = j11 * j22 - j12 * j21;
  const discriminant = trace * trace - 4 * det;

  let lambda1Real = 0;
  let lambda1Imag = 0;
  let lambda2Real = 0;
  let lambda2Imag = 0;

  if (discriminant >= 0) {
    const sq = Math.sqrt(discriminant);
    lambda1Real = 0.5 * (trace + sq);
    lambda2Real = 0.5 * (trace - sq);
  } else {
    const sq = Math.sqrt(-discriminant);
    lambda1Real = 0.5 * trace;
    lambda2Real = 0.5 * trace;
    lambda1Imag = 0.5 * sq;
    lambda2Imag = -0.5 * sq;
  }

  let classification: EquilibriumStability = 'Degenerate';
  const eps = 1e-6;
  if (det < -eps) {
    classification = 'Saddle';
  } else if (Math.abs(det) <= eps) {
    classification = 'Degenerate';
  } else if (discriminant < -eps) {
    if (Math.abs(trace) <= eps) {
      classification = 'Center';
    } else if (trace < 0) {
      classification = 'Stable Spiral';
    } else {
      classification = 'Unstable Spiral';
    }
  } else {
    if (trace < -eps) {
      classification = 'Stable Node';
    } else if (trace > eps) {
      classification = 'Unstable Node';
    } else {
      classification = 'Degenerate';
    }
  }

  const isStable =
    classification === 'Stable Node' ||
    classification === 'Stable Spiral' ||
    classification === 'Center';

  return {
    label,
    xEq,
    vEq,
    j11,
    j12,
    j21,
    j22,
    trace,
    det,
    discriminant,
    lambda1Real,
    lambda1Imag,
    lambda2Real,
    lambda2Imag,
    classification,
    isStable,
  };
}

/**
 * Integrates 2D nonlinear phase portraits and classifies all equilibrium points
 * for either the Van der Pol limit-cycle oscillator or the damped Duffing double well.
 */
export function solvePhasePortraitAndLimitCycle(params: {
  kind: PhaseSystemKind;
  param: number;
  x0: number;
  v0: number;
  tMax?: number;
  steps?: number;
}): PhaseStabilityResult {
  const kind = params.kind;
  const param = kind === 'van-der-pol' ? Math.max(-1.5, Math.min(3.5, params.param)) : Math.max(0.02, Math.min(2.5, params.param));
  const x0 = Math.max(-3.0, Math.min(3.0, params.x0));
  const v0 = Math.max(-3.5, Math.min(3.5, params.v0));
  const tMax = Math.max(10, params.tMax ?? 26);
  const steps = Math.max(200, Math.min(700, params.steps ?? 360));
  const substeps = 8;
  const dtOut = tMax / steps;
  const dtSub = dtOut / substeps;

  const deriv = (state: number[]): number[] => {
    const [x, v] = state;
    if (kind === 'van-der-pol') {
      return [v, param * (1 - x * x) * v - x];
    }
    return [v, x - x * x * x - param * v];
  };

  const energyOf = (x: number, v: number): number => {
    if (kind === 'van-der-pol') {
      return 0.5 * (x * x + v * v);
    }
    return 0.5 * v * v - 0.5 * x * x + 0.25 * Math.pow(x, 4);
  };

  const integrateFrom = (sx: number, sv: number): PhaseTrajectoryPoint[] => {
    let cur = [sx, sv];
    const pts: PhaseTrajectoryPoint[] = [];
    for (let i = 0; i <= steps; i++) {
      const t = i * dtOut;
      const clampedX = Math.max(-6, Math.min(6, cur[0]));
      const clampedV = Math.max(-8, Math.min(8, cur[1]));
      pts.push({
        t,
        x: clampedX,
        v: clampedV,
        energy: energyOf(clampedX, clampedV),
      });
      if (i < steps) {
        for (let s = 0; s < substeps; s++) {
          cur = rk4Vec(cur, t + s * dtSub, dtSub, deriv);
        }
      }
    }
    return pts;
  };

  const primaryTrajectory = integrateFrom(x0, v0);
  const secX = kind === 'van-der-pol' ? (Math.hypot(x0, v0) < 1.8 ? 2.85 : 0.28) : -x0 * 0.85;
  const secV = kind === 'van-der-pol' ? 0.15 : -v0 * 0.65;
  const secondaryTrajectory = integrateFrom(secX, secV);

  const equilibria: JacobianAnalysis[] = [];
  if (kind === 'van-der-pol') {
    equilibria.push(classifyJacobian2x2('Origin (0, 0)', 0, 0, 0, 1, -1, param));
  } else {
    equilibria.push(classifyJacobian2x2('Saddle (0, 0)', 0, 0, 0, 1, 1, -param));
    equilibria.push(classifyJacobian2x2('Right Well (+1, 0)', 1, 0, 0, 1, -2, -param));
    equilibria.push(classifyJacobian2x2('Left Well (-1, 0)', -1, 0, 0, 1, -2, -param));
  }

  // Vector field grid over [-3, 3] x [-3.2, 3.2]
  const vectorField: PhaseVectorFieldSample[] = [];
  const nx = 13;
  const nv = 11;
  for (let ix = 0; ix < nx; ix++) {
    const gx = -2.8 + (5.6 * ix) / (nx - 1);
    for (let iv = 0; iv < nv; iv++) {
      const gv = -2.8 + (5.6 * iv) / (nv - 1);
      const [dx, dv] = deriv([gx, gv]);
      vectorField.push({ x: gx, v: gv, dx, dv });
    }
  }

  // v-nullcline (dv/dt = 0)
  const nullclineVPoints: Array<{ x: number; v: number | null }> = [];
  for (let i = 0; i <= 100; i++) {
    const gx = -2.8 + (5.6 * i) / 100;
    if (kind === 'van-der-pol') {
      const denom = param * (1 - gx * gx);
      if (Math.abs(denom) < 0.08) {
        nullclineVPoints.push({ x: gx, v: null });
      } else {
        const nvVal = gx / denom;
        nullclineVPoints.push({ x: gx, v: Math.abs(nvVal) <= 3.6 ? nvVal : null });
      }
    } else {
      const nvVal = (gx - gx * gx * gx) / param;
      nullclineVPoints.push({ x: gx, v: Math.abs(nvVal) <= 3.6 ? nvVal : null });
    }
  }

  const tail = primaryTrajectory.slice(Math.floor(primaryTrajectory.length * 0.65));
  let maxAmpX = 0;
  for (const p of tail) {
    if (Math.abs(p.x) > maxAmpX) maxAmpX = Math.abs(p.x);
  }
  const last = primaryTrajectory[primaryTrajectory.length - 1];

  return {
    kind,
    param,
    x0,
    v0,
    tMax,
    equilibria,
    primaryTrajectory,
    secondaryTrajectory,
    vectorField,
    nullclineVPoints,
    estimatedLimitRadius: maxAmpX,
    finalSpeed: last ? Math.hypot(last.x, last.v) : 0,
  };
}

/**
 * Computes fixed-point / limit-cycle branches and time trajectories for canonical local bifurcations:
 * - saddle-node: dx/dt = r - x^2
 * - pitchfork: dx/dt = r x - x^3
 * - hopf: dx/dt = r x - omega y - (x^2+y^2)x, dy/dt = omega x + r y - (x^2+y^2)y
 */
export function solveBifurcationSystem(params: {
  kind: BifurcationKind;
  r: number;
  x0: number;
  omega?: number;
  tMax?: number;
  steps?: number;
}): BifurcationResult {
  const kind = params.kind;
  const r = Math.max(-1.6, Math.min(1.6, params.r));
  const x0 = Math.max(-1.8, Math.min(1.8, params.x0));
  const omega = Math.max(0.5, params.omega ?? 2.2);
  const tMax = Math.max(6, params.tMax ?? 14);
  const steps = Math.max(120, Math.min(500, params.steps ?? 240));
  const substeps = 6;
  const dtOut = tMax / steps;
  const dtSub = dtOut / substeps;

  const branches: BifurcationBranchPoint[] = [];
  const rSamples = 120;
  for (let i = 0; i <= rSamples; i++) {
    const rv = -1.5 + (3.0 * i) / rSamples;
    if (kind === 'saddle-node') {
      if (rv >= 0) {
        const s = Math.sqrt(rv);
        branches.push({ r: rv, value: s, stable: true });
        branches.push({ r: rv, value: -s, stable: false });
      }
    } else if (kind === 'pitchfork') {
      branches.push({ r: rv, value: 0, stable: rv <= 0 });
      if (rv > 0) {
        const s = Math.sqrt(rv);
        branches.push({ r: rv, value: s, stable: true });
        branches.push({ r: rv, value: -s, stable: true });
      }
    } else {
      branches.push({ r: rv, value: 0, stable: rv <= 0 });
      if (rv > 0) {
        const s = Math.sqrt(rv);
        branches.push({ r: rv, value: s, stable: true });
        branches.push({ r: rv, value: -s, stable: true });
      }
    }
  }

  const activeEquilibria: BifurcationResult['activeEquilibria'] = [];
  if (kind === 'saddle-node') {
    if (r < -1e-6) {
      activeEquilibria.push({ value: NaN, stable: false, eigenvalueSummary: 'No real equilibria (ghost channel)' });
    } else if (Math.abs(r) <= 1e-6) {
      activeEquilibria.push({ value: 0, stable: false, eigenvalueSummary: 'Saddle-node collision (lambda = 0)' });
    } else {
      const s = Math.sqrt(r);
      activeEquilibria.push({ value: s, stable: true, eigenvalueSummary: `lambda = ${(-2 * s).toFixed(2)} < 0` });
      activeEquilibria.push({ value: -s, stable: false, eigenvalueSummary: `lambda = +${(2 * s).toFixed(2)} > 0` });
    }
  } else if (kind === 'pitchfork') {
    activeEquilibria.push({
      value: 0,
      stable: r <= 0,
      eigenvalueSummary: `x*=0: lambda = ${r.toFixed(2)}`,
    });
    if (r > 1e-6) {
      const s = Math.sqrt(r);
      activeEquilibria.push({ value: s, stable: true, eigenvalueSummary: `+sqrt(r): lambda = ${(-2 * r).toFixed(2)}` });
      activeEquilibria.push({ value: -s, stable: true, eigenvalueSummary: `-sqrt(r): lambda = ${(-2 * r).toFixed(2)}` });
    }
  } else {
    activeEquilibria.push({
      value: 0,
      stable: r <= 0,
      eigenvalueSummary: `lambda = ${r.toFixed(2)} +/- ${omega.toFixed(1)}i`,
    });
    if (r > 1e-6) {
      const s = Math.sqrt(r);
      activeEquilibria.push({ value: s, stable: true, eigenvalueSummary: `Limit cycle rho* = ${s.toFixed(2)}` });
    }
  }

  const deriv = (state: number[]): number[] => {
    const [x, y] = state;
    if (kind === 'saddle-node') {
      return [r - x * x, 0];
    }
    if (kind === 'pitchfork') {
      return [r * x - x * x * x, 0];
    }
    const rSq = x * x + y * y;
    return [r * x - omega * y - rSq * x, omega * x + r * y - rSq * y];
  };

  let cur = kind === 'hopf' ? [Math.abs(x0) < 0.08 ? 0.5 : x0, 0] : [x0, 0];
  const orbit: BifurcationOrbitPoint[] = [];

  for (let i = 0; i <= steps; i++) {
    const t = i * dtOut;
    const cx = Math.max(-3.5, Math.min(3.5, cur[0]));
    const cy = Math.max(-3.5, Math.min(3.5, cur[1]));
    orbit.push({ t, x: cx, y: cy });
    if (i < steps) {
      for (let s = 0; s < substeps; s++) {
        cur = rk4Vec(cur, t + s * dtSub, dtSub, deriv);
        if (Math.abs(cur[0]) > 8 || Math.abs(cur[1]) > 8) {
          cur = [Math.sign(cur[0]) * 8, Math.sign(cur[1]) * 8];
          break;
        }
      }
    }
  }

  const last = orbit[orbit.length - 1];
  const finalState = last ? last.x : x0;
  const finalAmplitude = last ? (kind === 'hopf' ? Math.hypot(last.x, last.y) : Math.abs(last.x)) : Math.abs(x0);

  return {
    kind,
    r,
    x0,
    omega,
    tMax,
    branches,
    activeEquilibria,
    orbit,
    finalState,
    finalAmplitude,
  };
}

/**
 * Integrates twin trajectories on the Lorenz system alongside a linearized tangent vector
 * (Benettin Gram-Schmidt method) to measure finite-time maximal Lyapunov exponent lambda_max.
 */
export function solveLorenzDivergence(params: {
  sigma?: number;
  rho: number;
  beta?: number;
  delta0?: number;
  tMax?: number;
  steps?: number;
}): LorenzResult {
  const sigma = params.sigma ?? 10;
  const rho = Math.max(0.5, Math.min(45, params.rho));
  const beta = params.beta ?? 8 / 3;
  const delta0 = Math.max(1e-7, Math.min(0.1, params.delta0 ?? 1e-4));
  const tMax = Math.max(8, params.tMax ?? 22);
  const steps = Math.max(300, Math.min(1800, params.steps ?? 900));
  const substeps = 4;
  const dtOut = tMax / steps;
  const dtSub = dtOut / substeps;

  // Joint 9-vector: [xA, yA, zA, xB, yB, zB, vx, vy, vz]
  const deriv = (s: number[]): number[] => {
    const [xA, yA, zA, xB, yB, zB, vx, vy, vz] = s;
    const dxA = sigma * (yA - xA);
    const dyA = xA * (rho - zA) - yA;
    const dzA = xA * yA - beta * zA;

    const dxB = sigma * (yB - xB);
    const dyB = xB * (rho - zB) - yB;
    const dzB = xB * yB - beta * zB;

    const dvx = sigma * (vy - vx);
    const dvy = (rho - zA) * vx - vy - xA * vz;
    const dvz = yA * vx + xA * vy - beta * vz;

    return [dxA, dyA, dzA, dxB, dyB, dzB, dvx, dvy, dvz];
  };

  let cur = [1.0, 1.0, 18.0, 1.0 + delta0, 1.0, 18.0, 1.0, 0.0, 0.0];
  const samples: LorenzTrajectoryPoint[] = [];
  let sumLogNorm = 0;
  let maxSeparation = 0;
  const zPeakValues: number[] = [];
  let prevZ = cur[2];
  let prevPrevZ = cur[2];

  // Transient discard cutoff for Lyapunov exponent measurement (avoid initial transient skew)
  const transientSteps = Math.floor(steps * 0.12);

  for (let i = 0; i <= steps; i++) {
    const t = i * dtOut;
    const [xA, yA, zA, xB, yB, zB] = cur;
    const sep = Math.hypot(xB - xA, yB - yA, zB - zA);
    if (sep > maxSeparation) maxSeparation = sep;
    const logSeparationRatio = Math.log(Math.max(1e-12, sep) / delta0);

    samples.push({
      t,
      xA,
      yA,
      zA,
      xB,
      yB,
      zB,
      separation: sep,
      logSeparationRatio,
    });

    if (i >= 2 && prevZ > prevPrevZ && prevZ > zA) {
      zPeakValues.push(prevZ);
    }
    prevPrevZ = prevZ;
    prevZ = zA;

    if (i < steps) {
      for (let s = 0; s < substeps; s++) {
        cur = rk4Vec(cur, t + s * dtSub, dtSub, deriv);
      }
      const norm = Math.hypot(cur[6], cur[7], cur[8]);
      if (norm > 1e-18) {
        if (i >= transientSteps) {
          sumLogNorm += Math.log(norm);
        }
        cur[6] /= norm;
        cur[7] /= norm;
        cur[8] /= norm;
      }
    }
  }

  const measureTime = Math.max(1e-6, (steps - transientSteps) * dtOut);
  const lyapunovMax = sumLogNorm / measureTime;
  const doublingTime = lyapunovMax > 0.02 ? Math.LN2 / lyapunovMax : Infinity;
  const poincareZMaxima: Array<{ zPrev: number; zNext: number }> = [];
  for (let k = 0; k < zPeakValues.length - 1; k++) {
    poincareZMaxima.push({ zPrev: zPeakValues[k], zNext: zPeakValues[k + 1] });
  }

  return {
    mode: 'lorenz-divergence',
    sigma,
    rho,
    beta,
    delta0,
    tMax,
    lyapunovMax,
    doublingTime,
    maxSeparation,
    finalSeparation: samples[samples.length - 1]?.separation ?? 0,
    isChaotic: lyapunovMax > 0.05,
    poincareZMaxima,
    samples,
  };
}

/**
 * Evaluates the 1D logistic map x_{n+1} = r x_n (1 - x_n):
 * - Cobweb staircase & active time series at (r, x0)
 * - 1D exact Lyapunov exponent lambda(r) = (1/N) sum ln|r(1 - 2x_n)|
 * - Full Feigenbaum bifurcation diagram and lambda(r) profile across r in [2.5, 4.0].
 */
export function solveLogisticMapAnalysis(params: {
  r: number;
  x0: number;
  steps?: number;
}): LogisticMapResult {
  const r = Math.max(2.5, Math.min(4.0, params.r));
  const x0 = Math.max(0.02, Math.min(0.98, params.x0));
  const steps = Math.max(24, Math.min(120, params.steps ?? 50));

  const orbit: number[] = [x0];
  let x = x0;
  for (let n = 0; n < steps; n++) {
    x = r * x * (1 - x);
    orbit.push(x);
  }

  // Cobweb staircase segments (first 26 iterates)
  const cobwebSegments: LogisticCobwebSegment[] = [];
  const cobSteps = Math.min(26, orbit.length - 1);
  let curX = orbit[0];
  let curY = 0;
  for (let i = 0; i < cobSteps; i++) {
    const nextX = orbit[i + 1];
    cobwebSegments.push({ x1: curX, y1: curY, x2: curX, y2: nextX });
    cobwebSegments.push({ x1: curX, y1: nextX, x2: nextX, y2: nextX });
    curX = nextX;
    curY = nextX;
  }

  // Asymptotic Lyapunov exponent & period detection
  let xAsym = x0;
  for (let i = 0; i < 300; i++) xAsym = r * xAsym * (1 - xAsym);
  let sumLog = 0;
  const tail: number[] = [];
  const lyapN = 500;
  for (let i = 0; i < lyapN; i++) {
    const derivAbs = Math.max(1e-12, Math.abs(r * (1 - 2 * xAsym)));
    sumLog += Math.log(derivAbs);
    xAsym = r * xAsym * (1 - xAsym);
    if (i >= lyapN - 64) tail.push(xAsym);
  }
  const lyapunovActive = sumLog / lyapN;

  let detectedPeriod: number | null = null;
  const lastVal = tail[tail.length - 1];
  for (let p = 1; p <= 16; p++) {
    let periodic = true;
    for (let j = tail.length - 1; j >= tail.length - 20; j--) {
      if (Math.abs(tail[j] - tail[j - p]) > 1e-4) {
        periodic = false;
        break;
      }
    }
    if (periodic && Number.isFinite(lastVal)) {
      detectedPeriod = p;
      break;
    }
  }

  const regimeLabel: LogisticMapResult['regimeLabel'] =
    lyapunovActive > 0.015
      ? 'Chaotic Band'
      : detectedPeriod === 1
        ? 'Fixed Point'
        : 'Periodic Cycle';

  // Full Feigenbaum tree & Lyapunov curve over [2.5, 4.0]
  const bifurcationPoints: LogisticTreePoint[] = [];
  const lyapunovCurve: LogisticLyapunovPoint[] = [];
  const rGrid = 180;
  for (let ir = 0; ir <= rGrid; ir++) {
    const rv = 2.5 + (1.5 * ir) / rGrid;
    let xr = 0.37;
    for (let k = 0; k < 220; k++) {
      xr = rv * xr * (1 - xr);
    }
    let sLog = 0;
    const sampleKeep = 18;
    const lSteps = 120;
    for (let k = 0; k < lSteps; k++) {
      sLog += Math.log(Math.max(1e-12, Math.abs(rv * (1 - 2 * xr))));
      xr = rv * xr * (1 - xr);
      if (k >= lSteps - sampleKeep) {
        bifurcationPoints.push({ r: rv, x: xr });
      }
    }
    lyapunovCurve.push({ r: rv, lambda: sLog / lSteps });
  }

  return {
    mode: 'logistic-feigenbaum',
    r,
    x0,
    steps,
    lyapunovActive,
    detectedPeriod,
    regimeLabel,
    orbit,
    cobwebSegments,
    bifurcationPoints,
    lyapunovCurve,
  };
}

/**
 * Integrates the driven damped pendulum theta'' + gamma theta' + sin(theta) = F cos(Omega t)
 * along with a tiny perturbed twin and records a stroboscopic Poincare map at t_n = 2*pi*n/Omega.
 */
export function solveDrivenDampedPendulum(params: {
  gamma: number;
  driveAmp: number;
  driveOmega: number;
  theta0?: number;
  omega0?: number;
  cycles?: number;
}): DrivenPendulumResult {
  const gamma = Math.max(0.05, Math.min(1.2, params.gamma));
  const driveAmp = Math.max(0.1, Math.min(2.2, params.driveAmp));
  const driveOmega = Math.max(0.35, Math.min(1.5, params.driveOmega));
  const theta0 = params.theta0 ?? 0.2;
  const omega0 = params.omega0 ?? 0.0;
  const cycles = Math.max(24, Math.min(140, params.cycles ?? 75));

  const period = (2 * Math.PI) / driveOmega;
  const stepsPerCycle = 32;
  const dt = period / stepsPerCycle;
  const delta0 = 1e-4;

  const deriv = (s: number[], t: number): number[] => {
    const [thA, wA, thB, wB] = s;
    const drive = driveAmp * Math.cos(driveOmega * t);
    return [
      wA,
      drive - gamma * wA - Math.sin(thA),
      wB,
      drive - gamma * wB - Math.sin(thB),
    ];
  };

  let cur = [theta0, omega0, theta0 + delta0, omega0];
  let t = 0;
  const settleCycles = Math.min(20, Math.floor(cycles * 0.25));
  const poincarePoints: DrivenPendulumResult['poincarePoints'] = [];
  const samples: DrivenPendulumSample[] = [];
  let maxAbsOmega = 0;

  // Tangent vector for reliable finite-time Lyapunov estimate
  let tan = [1, 0];
  let sumLogTan = 0;
  let tanTime = 0;

  for (let c = 0; c < cycles; c++) {
    for (let s = 0; s < stepsPerCycle; s++) {
      if (c >= cycles - 14) {
        const sep = Math.hypot(wrapAnglePi(cur[2] - cur[0]), cur[3] - cur[1]);
        samples.push({
          t,
          theta: cur[0],
          thetaWrapped: wrapAnglePi(cur[0]),
          omega: cur[1],
          thetaTwinWrapped: wrapAnglePi(cur[2]),
          omegaTwin: cur[3],
          separation: sep,
        });
      }
      if (Math.abs(cur[1]) > maxAbsOmega) maxAbsOmega = Math.abs(cur[1]);

      // Evolve tangent vector over dt using midpoint Jacobian
      const thMid = cur[0] + 0.5 * dt * cur[1];
      const tanStep = rk4Vec(
        tan,
        t,
        dt,
        ([u, v]) => [v, -Math.cos(thMid) * u - gamma * v],
      );
      cur = rk4Vec(cur, t, dt, deriv);
      t += dt;
      tan = tanStep;

      if (c >= settleCycles) {
        const norm = Math.hypot(tan[0], tan[1]);
        if (norm > 1e-18) {
          sumLogTan += Math.log(norm);
          tan[0] /= norm;
          tan[1] /= norm;
          tanTime += dt;
        }
      }
    }

    if (c >= settleCycles) {
      poincarePoints.push({
        thetaWrapped: wrapAnglePi(cur[0]),
        omega: cur[1],
        cycle: c - settleCycles + 1,
      });
    }
  }

  const lyapunovEstimate = tanTime > 1e-6 ? sumLogTan / tanTime : 0;

  return {
    mode: 'driven-pendulum',
    gamma,
    driveAmp,
    driveOmega,
    theta0,
    omega0,
    poincarePoints,
    samples,
    lyapunovEstimate,
    isChaotic: lyapunovEstimate > 0.025,
    maxAbsOmega,
  };
}

/**
 * Integrates twin equal-mass equal-length double pendulums (m=1, L=1, g=9.81)
 * using exact Euler-Lagrange equations to visualize deterministic chaos & energy conservation.
 */
export function solveDoublePendulumComparison(params: {
  theta1Initial: number;
  theta2Initial: number;
  delta0?: number;
  tMax?: number;
  steps?: number;
}): DoublePendulumResult {
  const m1 = 1;
  const m2 = 1;
  const L1 = 1;
  const L2 = 1;
  const g = 9.81;

  const th10 = params.theta1Initial;
  const th20 = params.theta2Initial;
  const delta0 = Math.max(1e-7, Math.min(0.05, params.delta0 ?? 1e-3));
  const tMax = Math.max(4, params.tMax ?? 14);
  const steps = Math.max(150, Math.min(700, params.steps ?? 340));
  const substeps = 8;
  const dtOut = tMax / steps;
  const dtSub = dtOut / substeps;

  const accel = (th1: number, w1: number, th2: number, w2: number): [number, number] => {
    const delta = th1 - th2;
    const sinD = Math.sin(delta);
    const cosD = Math.cos(delta);
    const denomBase = 2 * m1 + m2 - m2 * Math.cos(2 * delta);
    const a1 =
      (-g * (2 * m1 + m2) * Math.sin(th1) -
        m2 * g * Math.sin(th1 - 2 * th2) -
        2 * sinD * m2 * (w2 * w2 * L2 + w1 * w1 * L1 * cosD)) /
      (L1 * denomBase);
    const a2 =
      (2 *
        sinD *
        (w1 * w1 * L1 * (m1 + m2) +
          g * (m1 + m2) * Math.cos(th1) +
          w2 * w2 * L2 * m2 * cosD)) /
      (L2 * denomBase);
    return [a1, a2];
  };

  const energyOf = (th1: number, w1: number, th2: number, w2: number): number => {
    const v1Sq = L1 * L1 * w1 * w1;
    const v2Sq =
      L1 * L1 * w1 * w1 +
      L2 * L2 * w2 * w2 +
      2 * L1 * L2 * w1 * w2 * Math.cos(th1 - th2);
    const ke = 0.5 * m1 * v1Sq + 0.5 * m2 * v2Sq;
    const pe = -(m1 + m2) * g * L1 * Math.cos(th1) - m2 * g * L2 * Math.cos(th2);
    return ke + pe;
  };

  const deriv = (s: number[]): number[] => {
    const [a1A, a2A] = accel(s[0], s[1], s[2], s[3]);
    const [a1B, a2B] = accel(s[4], s[5], s[6], s[7]);
    return [s[1], a1A, s[3], a2A, s[5], a1B, s[7], a2B];
  };

  let cur = [th10, 0, th20, 0, th10 + delta0, 0, th20, 0];
  const samples: DoublePendulumSample[] = [];
  let maxSeparation = 0;

  for (let i = 0; i <= steps; i++) {
    const t = i * dtOut;
    const [th1A, w1A, th2A, w2A, th1B, , th2B] = cur;
    const x1A = L1 * Math.sin(th1A);
    const y1A = -L1 * Math.cos(th1A);
    const x2A = x1A + L2 * Math.sin(th2A);
    const y2A = y1A - L2 * Math.cos(th2A);

    const x1B = L1 * Math.sin(th1B);
    const y1B = -L1 * Math.cos(th1B);
    const x2B = x1B + L2 * Math.sin(th2B);
    const y2B = y1B - L2 * Math.cos(th2B);

    const sep = Math.hypot(wrapAnglePi(th1B - th1A), wrapAnglePi(th2B - th2A));
    if (sep > maxSeparation) maxSeparation = sep;
    const logSeparationRatio = Math.log(Math.max(1e-12, sep) / delta0);

    samples.push({
      t,
      theta1A: th1A,
      theta2A: th2A,
      x1A,
      y1A,
      x2A,
      y2A,
      x2B,
      y2B,
      energyA: energyOf(th1A, w1A, th2A, w2A),
      separation: sep,
      logSeparationRatio,
    });

    if (i < steps) {
      for (let s = 0; s < substeps; s++) {
        cur = rk4Vec(cur, t + s * dtSub, dtSub, deriv);
      }
    }
  }

  const initialEnergy = samples[0]?.energyA ?? 0;
  const finalEnergy = samples[samples.length - 1]?.energyA ?? initialEnergy;
  const scale = Math.max(1, Math.abs(initialEnergy));
  const relativeEnergyDrift = Math.abs(finalEnergy - initialEnergy) / scale;
  const finalSeparation = samples[samples.length - 1]?.separation ?? delta0;
  const lyapunovEstimate =
    tMax > 1 ? Math.max(0, Math.log(Math.max(delta0, maxSeparation) / delta0) / tMax) : 0;

  return {
    mode: 'double-pendulum',
    theta1Initial: th10,
    theta2Initial: th20,
    delta0,
    tMax,
    initialEnergy,
    finalEnergy,
    relativeEnergyDrift,
    finalSeparation,
    maxSeparation,
    lyapunovEstimate,
    samples,
  };
}

/**
 * Evaluates the area-preserving Chirikov Standard Map on [0, 2*pi) x [-pi, pi):
 *   p_{n+1} = p_n + K sin(theta_n),   theta_{n+1} = theta_n + p_{n+1} (mod 2*pi)
 * demonstrating KAM invariant tori breakup above Greene's critical value K_c = 0.971635.
 */
export function solveChirikovStandardMap(params: {
  kickK: number;
  iterationsPerOrbit?: number;
}): StandardMapResult {
  const kickK = Math.max(0, Math.min(3.5, params.kickK));
  const iterationsPerOrbit = Math.max(80, Math.min(400, params.iterationsPerOrbit ?? 220));
  const criticalK = 0.971635;

  const seeds: Array<[number, number]> = [
    [3.14159, 0.05],
    [3.14159, 0.35],
    [3.14159, 0.72],
    [3.14159, 1.15],
    [3.14159, 1.62],
    [3.14159, 2.08],
    [3.14159, 2.55],
    [3.14159, -0.45],
    [3.14159, -1.05],
    [3.14159, -1.75],
    [3.14159, -2.42],
    [0.12, 0.05], // near unstable hyperbolic fixed point (0,0)
    [2.3, 2.95], // golden mean / rational island region
  ];

  const points: StandardMapOrbitPoint[] = [];
  let regularCount = 0;

  for (let idx = 0; idx < seeds.length; idx++) {
    let theta = wrapAngleTwoPi(seeds[idx][0]);
    let p = wrapAnglePi(seeds[idx][1]);
    let minP = Infinity;
    let maxP = -Infinity;

    // Also track tangent growth along orbit to classify chaotic vs KAM torus
    let vTh = 1;
    let vP = 0;
    let sumLog = 0;

    const orbitPts: Array<{ theta: number; p: number }> = [];
    for (let n = 0; n < iterationsPerOrbit; n++) {
      orbitPts.push({ theta, p });
      if (p < minP) minP = p;
      if (p > maxP) maxP = p;

      const cosTh = Math.cos(theta);
      const nextVP = vP + kickK * cosTh * vTh;
      const nextVTh = vTh + nextVP;
      const norm = Math.hypot(nextVTh, nextVP);
      if (norm > 1e-18) {
        sumLog += Math.log(norm);
        vTh = nextVTh / norm;
        vP = nextVP / norm;
      }

      p = wrapAnglePi(p + kickK * Math.sin(theta));
      theta = wrapAngleTwoPi(theta + p);
    }

    const orbitLyapunov = sumLog / iterationsPerOrbit;
    const isRegularHint = orbitLyapunov < 0.04;
    if (isRegularHint) regularCount += 1;

    for (const pt of orbitPts) {
      points.push({
        theta: pt.theta,
        p: pt.p,
        orbitIndex: idx,
        isRegularHint,
      });
    }
  }

  const regularFraction = regularCount / seeds.length;

  return {
    mode: 'standard-map-kam',
    kickK,
    criticalK,
    iterationsPerOrbit,
    areaPreservationDet: 1,
    regularFraction,
    chaoticFraction: 1 - regularFraction,
    points,
  };
}
