export interface RegularSecularSample {
  t: number;
  xExact: number;
  vExact: number;
  x0: number;
  v0: number;
  xRegular: number;
  vRegular: number;
  x1SecularPart: number;
  absErrorRegular: number;
  energyExact: number;
}

export interface RegularSecularResult {
  omega0: number;
  epsilon: number;
  amplitude: number;
  tMax: number;
  breakdownTime: number;
  maxExactAbs: number;
  maxRegularAbs: number;
  finalAbsError: number;
  samples: RegularSecularSample[];
}

export interface LindstedtMultiScaleSample {
  t: number;
  xExact: number;
  vExact: number;
  xApprox: number;
  vApprox: number;
  envelope: number;
  phaseShiftRad: number;
  absError: number;
}

export interface LindstedtDuffingResult {
  mode: 'lindstedt-duffing';
  omega0: number;
  epsilon: number;
  amplitude: number;
  omega1: number;
  omega2: number;
  omegaLindstedt: number;
  tMax: number;
  maxExactAbs: number;
  maxApproxAbs: number;
  rmsError: number;
  samples: LindstedtMultiScaleSample[];
}

export interface MultiScaleVanDerPolResult {
  mode: 'multiscale-vanderpol';
  epsilon: number;
  initialAmplitude: number;
  limitCycleAmplitude: number;
  tMax: number;
  finalEnvelope: number;
  rmsEnvelopeError: number;
  samples: LindstedtMultiScaleSample[];
}

export interface AdiabaticRampSample {
  t: number;
  omega: number;
  q: number;
  p: number;
  energy: number;
  action: number;
  adiabaticParam: number;
}

export interface AdiabaticRampResult {
  mode: 'adiabatic-ramp';
  mass: number;
  omegaInitial: number;
  omegaFinal: number;
  rampRate: number;
  q0: number;
  p0: number;
  tMax: number;
  initialAction: number;
  finalAction: number;
  maxAdiabaticity: number;
  relativeActionDrift: number;
  samples: AdiabaticRampSample[];
}

export interface CanonicalPerturbationSample {
  t: number;
  q: number;
  p: number;
  theta: number;
  bareActionJ: number;
  transformedActionJPrime: number;
  energy: number;
}

export interface CanonicalPerturbationResult {
  mode: 'canonical-pt';
  mass: number;
  omega0: number;
  epsilon: number;
  q0: number;
  p0: number;
  tMax: number;
  meanBareAction: number;
  meanTransformedAction: number;
  bareActionSpread: number;
  transformedActionSpread: number;
  effectiveFreq: number;
  samples: CanonicalPerturbationSample[];
}

export interface ResonancePoint {
  omega: number;
  amplitude: number;
  stable: boolean;
  phaseRad: number;
}

export interface ResonanceCurveResult {
  omega0: number;
  gamma: number;
  epsilon: number;
  forceAmplitude: number;
  omegaMin: number;
  omegaMax: number;
  linearPeakAmplitude: number;
  backboneOmegaAtPeak: number;
  hasBistableRegion: boolean;
  bistableOmegaRange: [number, number] | null;
  lowerBranch: ResonancePoint[];
  unstableBranch: ResonancePoint[];
  upperBranch: ResonancePoint[];
  backboneCurve: Array<{ omega: number; amplitude: number }>;
  driveOmega: number;
  driveRoots: Array<{ amplitude: number; stable: boolean; phaseRad: number }>;
  drivenTrajectory: Array<{ t: number; x: number; v: number; drive: number }>;
  steadyStateAmplitude: number;
}

function rk4Step(
  y: [number, number],
  t: number,
  dt: number,
  deriv: (state: [number, number], time: number) => [number, number],
): [number, number] {
  const k1 = deriv(y, t);
  const k2 = deriv([y[0] + 0.5 * dt * k1[0], y[1] + 0.5 * dt * k1[1]], t + 0.5 * dt);
  const k3 = deriv([y[0] + 0.5 * dt * k2[0], y[1] + 0.5 * dt * k2[1]], t + 0.5 * dt);
  const k4 = deriv([y[0] + dt * k3[0], y[1] + dt * k3[1]], t + dt);
  return [
    y[0] + (dt / 6) * (k1[0] + 2 * k2[0] + 2 * k3[0] + k4[0]),
    y[1] + (dt / 6) * (k1[1] + 2 * k2[1] + 2 * k3[1] + k4[1]),
  ];
}

/**
 * Compares exact numerical integration of the Duffing oscillator
 * x'' + omega0^2 x + epsilon x^3 = 0 (x(0)=A, x'(0)=0)
 * against 0th-order x0(t) and 1st-order regular perturbation x0(t) + epsilon*x1(t),
 * highlighting the secular divergence term -(3 epsilon A^3 / (8 omega0)) t sin(omega0 t).
 */
export function solveRegularVsSecular(params: {
  omega0: number;
  epsilon: number;
  amplitude: number;
  tMax: number;
  steps?: number;
}): RegularSecularResult {
  const omega0 = Math.max(0.4, params.omega0);
  const epsilon = params.epsilon;
  const amplitude = Math.max(0.1, params.amplitude);
  const tMax = Math.max(2, params.tMax);
  const steps = Math.max(120, Math.min(800, params.steps ?? 360));
  const substeps = 10;
  const dtOut = tMax / steps;
  const dtSub = dtOut / substeps;

  const deriv = ([x, v]: [number, number]): [number, number] => [
    v,
    -(omega0 * omega0 * x + epsilon * x * x * x),
  ];

  let state: [number, number] = [amplitude, 0];
  const samples: RegularSecularSample[] = [];
  let maxExactAbs = 0;
  let maxRegularAbs = 0;

  for (let i = 0; i <= steps; i++) {
    const t = i * dtOut;
    const xExact = state[0];
    const vExact = state[1];

    const c1 = Math.cos(omega0 * t);
    const s1 = Math.sin(omega0 * t);
    const c3 = Math.cos(3 * omega0 * t);
    const s3 = Math.sin(3 * omega0 * t);

    const x0 = amplitude * c1;
    const v0 = -amplitude * omega0 * s1;

    const a3 = amplitude * amplitude * amplitude;
    const secularCoeff = -(3 * a3) / (8 * omega0);
    const x1SecularPart = secularCoeff * t * s1;
    const v1SecularPart = secularCoeff * (s1 + omega0 * t * c1);

    const harmCoeff = a3 / (32 * omega0 * omega0);
    const x1Harm = harmCoeff * (c3 - c1);
    const v1Harm = harmCoeff * (-3 * omega0 * s3 + omega0 * s1);

    const xRegular = x0 + epsilon * (x1SecularPart + x1Harm);
    const vRegular = v0 + epsilon * (v1SecularPart + v1Harm);
    const absErrorRegular = Math.abs(xRegular - xExact);
    const energyExact =
      0.5 * vExact * vExact + 0.5 * omega0 * omega0 * xExact * xExact + 0.25 * epsilon * Math.pow(xExact, 4);

    if (Math.abs(xExact) > maxExactAbs) maxExactAbs = Math.abs(xExact);
    if (Math.abs(xRegular) > maxRegularAbs) maxRegularAbs = Math.abs(xRegular);

    samples.push({
      t,
      xExact,
      vExact,
      x0,
      v0,
      xRegular,
      vRegular,
      x1SecularPart: epsilon * x1SecularPart,
      absErrorRegular,
      energyExact,
    });

    if (i < steps) {
      let curT = t;
      for (let s = 0; s < substeps; s++) {
        state = rk4Step(state, curT, dtSub, deriv);
        curT += dtSub;
      }
    }
  }

  const denom = Math.abs(epsilon) * amplitude * amplitude;
  const breakdownTime = denom > 1e-6 ? (8 * omega0) / (3 * denom) : Infinity;

  return {
    omega0,
    epsilon,
    amplitude,
    tMax,
    breakdownTime,
    maxExactAbs,
    maxRegularAbs,
    finalAbsError: samples[samples.length - 1]?.absErrorRegular ?? 0,
    samples,
  };
}

/**
 * Solves the Lindstedt-Poincaré strained-time series up to O(epsilon^2) frequency shift
 * for the Duffing oscillator x'' + omega0^2 x + epsilon x^3 = 0.
 */
export function solveLindstedtDuffing(params: {
  omega0: number;
  epsilon: number;
  amplitude: number;
  tMax: number;
  steps?: number;
}): LindstedtDuffingResult {
  const omega0 = Math.max(0.4, params.omega0);
  const epsilon = params.epsilon;
  const amplitude = Math.max(0.1, params.amplitude);
  const tMax = Math.max(2, params.tMax);
  const steps = Math.max(120, Math.min(800, params.steps ?? 360));
  const substeps = 10;
  const dtOut = tMax / steps;
  const dtSub = dtOut / substeps;

  const omega1 = (3 * amplitude * amplitude) / (8 * omega0);
  const omega2 = -(21 * Math.pow(amplitude, 4)) / (256 * Math.pow(omega0, 3));
  const omegaLindstedt = Math.max(0.1, omega0 + epsilon * omega1 + epsilon * epsilon * omega2);

  const deriv = ([x, v]: [number, number]): [number, number] => [
    v,
    -(omega0 * omega0 * x + epsilon * x * x * x),
  ];

  let state: [number, number] = [amplitude, 0];
  const samples: LindstedtMultiScaleSample[] = [];
  let maxExactAbs = 0;
  let maxApproxAbs = 0;
  let sqErrSum = 0;

  const a3 = Math.pow(amplitude, 3);
  const harmCoeff = a3 / (32 * omega0 * omega0);

  for (let i = 0; i <= steps; i++) {
    const t = i * dtOut;
    const xExact = state[0];
    const vExact = state[1];

    const tau = omegaLindstedt * t;
    const xApprox = amplitude * Math.cos(tau) + epsilon * harmCoeff * (Math.cos(3 * tau) - Math.cos(tau));
    const vApprox =
      omegaLindstedt *
      (-amplitude * Math.sin(tau) + epsilon * harmCoeff * (-3 * Math.sin(3 * tau) + Math.sin(tau)));

    const absError = Math.abs(xApprox - xExact);
    sqErrSum += absError * absError;

    if (Math.abs(xExact) > maxExactAbs) maxExactAbs = Math.abs(xExact);
    if (Math.abs(xApprox) > maxApproxAbs) maxApproxAbs = Math.abs(xApprox);

    samples.push({
      t,
      xExact,
      vExact,
      xApprox,
      vApprox,
      envelope: amplitude,
      phaseShiftRad: (omegaLindstedt - omega0) * t,
      absError,
    });

    if (i < steps) {
      let curT = t;
      for (let s = 0; s < substeps; s++) {
        state = rk4Step(state, curT, dtSub, deriv);
        curT += dtSub;
      }
    }
  }

  return {
    mode: 'lindstedt-duffing',
    omega0,
    epsilon,
    amplitude,
    omega1,
    omega2,
    omegaLindstedt,
    tMax,
    maxExactAbs,
    maxApproxAbs,
    rmsError: Math.sqrt(sqErrSum / samples.length),
    samples,
  };
}

/**
 * Solves the Van der Pol oscillator x'' - epsilon(1 - x^2)x' + x = 0
 * via both RK4 and two-timing multiple-scale envelope theory:
 * A(t) = 2 / sqrt(1 + (4/A0^2 - 1) exp(-epsilon t)), x_MS(t) = A(t) cos(t).
 */
export function solveMultiScaleVanDerPol(params: {
  epsilon: number;
  initialAmplitude: number;
  tMax: number;
  steps?: number;
}): MultiScaleVanDerPolResult {
  const epsilon = Math.max(0.02, params.epsilon);
  const initialAmplitude = Math.max(0.15, params.initialAmplitude);
  const tMax = Math.max(4, params.tMax);
  const steps = Math.max(150, Math.min(800, params.steps ?? 400));
  const substeps = 12;
  const dtOut = tMax / steps;
  const dtSub = dtOut / substeps;

  const deriv = ([x, v]: [number, number]): [number, number] => [
    v,
    epsilon * (1 - x * x) * v - x,
  ];

  let state: [number, number] = [initialAmplitude, 0];
  const samples: LindstedtMultiScaleSample[] = [];
  let sqErrSum = 0;

  const factor0 = 4 / (initialAmplitude * initialAmplitude) - 1;

  for (let i = 0; i <= steps; i++) {
    const t = i * dtOut;
    const xExact = state[0];
    const vExact = state[1];

    const denom = 1 + factor0 * Math.exp(-epsilon * t);
    const envelope = 2 / Math.sqrt(Math.max(1e-8, denom));
    const dAdt = 0.5 * epsilon * envelope * (1 - 0.25 * envelope * envelope);
    const xApprox = envelope * Math.cos(t);
    const vApprox = dAdt * Math.cos(t) - envelope * Math.sin(t);
    const rExact = Math.hypot(xExact, vExact);
    const envErr = envelope - rExact;
    sqErrSum += envErr * envErr;

    samples.push({
      t,
      xExact,
      vExact,
      xApprox,
      vApprox,
      envelope,
      phaseShiftRad: 0,
      absError: Math.abs(xApprox - xExact),
    });

    if (i < steps) {
      let curT = t;
      for (let s = 0; s < substeps; s++) {
        state = rk4Step(state, curT, dtSub, deriv);
        curT += dtSub;
      }
    }
  }

  return {
    mode: 'multiscale-vanderpol',
    epsilon,
    initialAmplitude,
    limitCycleAmplitude: 2,
    tMax,
    finalEnvelope: samples[samples.length - 1]?.envelope ?? initialAmplitude,
    rmsEnvelopeError: Math.sqrt(sqErrSum / samples.length),
    samples,
  };
}

/**
 * Integrates a time-dependent harmonic oscillator H(q,p,t) = p^2/(2m) + 1/2 m omega(t)^2 q^2
 * through a smooth logistic frequency ramp, measuring adiabatic invariance of I = E(t)/omega(t).
 */
export function solveAdiabaticRamp(params: {
  mass: number;
  omegaInitial: number;
  omegaFinal: number;
  rampRate: number;
  q0: number;
  p0: number;
  tMax: number;
  steps?: number;
}): AdiabaticRampResult {
  const mass = Math.max(0.2, params.mass);
  const omegaInitial = Math.max(0.3, params.omegaInitial);
  const omegaFinal = Math.max(0.3, params.omegaFinal);
  const rampRate = Math.max(0.03, params.rampRate);
  const tMax = Math.max(8, params.tMax);
  const steps = Math.max(150, Math.min(800, params.steps ?? 400));
  const substeps = 12;
  const dtOut = tMax / steps;
  const dtSub = dtOut / substeps;
  const tMid = 0.5 * tMax;

  const omegaAt = (t: number): number => {
    const s = 1 / (1 + Math.exp(-rampRate * (t - tMid)));
    return omegaInitial + (omegaFinal - omegaInitial) * s;
  };

  const dOmegaDtAt = (t: number): number => {
    const e = Math.exp(-rampRate * (t - tMid));
    const sPrime = (rampRate * e) / Math.pow(1 + e, 2);
    return (omegaFinal - omegaInitial) * sPrime;
  };

  const deriv = ([q, p]: [number, number], t: number): [number, number] => {
    const w = omegaAt(t);
    return [p / mass, -mass * w * w * q];
  };

  let state: [number, number] = [params.q0, params.p0];
  const samples: AdiabaticRampSample[] = [];
  let maxAdiabaticity = 0;

  for (let i = 0; i <= steps; i++) {
    const t = i * dtOut;
    const [q, p] = state;
    const w = omegaAt(t);
    const dw = dOmegaDtAt(t);
    const energy = (p * p) / (2 * mass) + 0.5 * mass * w * w * q * q;
    const action = energy / w;
    const adiabaticParam = Math.abs(dw) / (w * w);
    if (adiabaticParam > maxAdiabaticity) {
      maxAdiabaticity = adiabaticParam;
    }

    samples.push({
      t,
      omega: w,
      q,
      p,
      energy,
      action,
      adiabaticParam,
    });

    if (i < steps) {
      let curT = t;
      for (let s = 0; s < substeps; s++) {
        state = rk4Step(state, curT, dtSub, deriv);
        curT += dtSub;
      }
    }
  }

  const initialAction = samples[0]?.action ?? 0;
  const finalAction = samples[samples.length - 1]?.action ?? initialAction;
  const relativeActionDrift =
    initialAction > 1e-8 ? Math.abs(finalAction - initialAction) / initialAction : 0;

  return {
    mode: 'adiabatic-ramp',
    mass,
    omegaInitial,
    omegaFinal,
    rampRate,
    q0: params.q0,
    p0: params.p0,
    tMax,
    initialAction,
    finalAction,
    maxAdiabaticity,
    relativeActionDrift,
    samples,
  };
}

/**
 * Integrates H(q,p) = p^2/(2m) + 1/2 m omega0^2 q^2 + (epsilon/4) q^4
 * and compares bare harmonic action J = (p^2/(2m) + 1/2 m omega0^2 q^2)/omega0
 * against the 1st-order canonically transformed action J' = J - epsilon * dS1/dtheta.
 */
export function solveCanonicalPerturbation(params: {
  mass: number;
  omega0: number;
  epsilon: number;
  q0: number;
  p0: number;
  tMax: number;
  steps?: number;
}): CanonicalPerturbationResult {
  const mass = Math.max(0.2, params.mass);
  const omega0 = Math.max(0.5, params.omega0);
  const epsilon = params.epsilon;
  const tMax = Math.max(4, params.tMax);
  const steps = Math.max(150, Math.min(800, params.steps ?? 360));
  const substeps = 12;
  const dtOut = tMax / steps;
  const dtSub = dtOut / substeps;

  const deriv = ([q, p]: [number, number]): [number, number] => [
    p / mass,
    -mass * omega0 * omega0 * q - epsilon * q * q * q,
  ];

  let state: [number, number] = [params.q0, params.p0];
  const samples: CanonicalPerturbationSample[] = [];

  let minJ = Infinity;
  let maxJ = -Infinity;
  let sumJ = 0;
  let minJp = Infinity;
  let maxJp = -Infinity;
  let sumJp = 0;

  for (let i = 0; i <= steps; i++) {
    const t = i * dtOut;
    const [q, p] = state;
    const h0 = (p * p) / (2 * mass) + 0.5 * mass * omega0 * omega0 * q * q;
    const bareJ = h0 / omega0;
    const theta = Math.atan2(mass * omega0 * q, p);
    const dS1dTheta =
      ((bareJ * bareJ) / (mass * mass * Math.pow(omega0, 3))) *
      (0.5 * Math.cos(2 * theta) - 0.125 * Math.cos(4 * theta));
    const transformedJp = bareJ - epsilon * dS1dTheta;
    const energy = h0 + 0.25 * epsilon * Math.pow(q, 4);

    if (bareJ < minJ) minJ = bareJ;
    if (bareJ > maxJ) maxJ = bareJ;
    sumJ += bareJ;

    if (transformedJp < minJp) minJp = transformedJp;
    if (transformedJp > maxJp) maxJp = transformedJp;
    sumJp += transformedJp;

    samples.push({
      t,
      q,
      p,
      theta,
      bareActionJ: bareJ,
      transformedActionJPrime: transformedJp,
      energy,
    });

    if (i < steps) {
      let curT = t;
      for (let s = 0; s < substeps; s++) {
        state = rk4Step(state, curT, dtSub, deriv);
        curT += dtSub;
      }
    }
  }

  const meanBareAction = sumJ / samples.length;
  const meanTransformedAction = sumJp / samples.length;
  const effectiveFreq =
    omega0 + (3 * epsilon * meanTransformedAction) / (4 * mass * mass * omega0 * omega0);

  return {
    mode: 'canonical-pt',
    mass,
    omega0,
    epsilon,
    q0: params.q0,
    p0: params.p0,
    tMax,
    meanBareAction,
    meanTransformedAction,
    bareActionSpread: Math.max(0, maxJ - minJ),
    transformedActionSpread: Math.max(0, maxJp - minJp),
    effectiveFreq,
    samples,
  };
}

/**
 * Solves cubic polynomial c3*u^3 + c2*u^2 + c1*u + c0 = 0 for all positive real roots u > 0
 * by finding critical points and bracketing intervals.
 */
function findPositiveCubicRoots(c3: number, c2: number, c1: number, c0: number): number[] {
  const f = (u: number) => ((c3 * u + c2) * u + c1) * u + c0;

  if (Math.abs(c3) < 1e-12) {
    // Linear/quadratic fallback
    if (Math.abs(c2) < 1e-12) {
      if (Math.abs(c1) < 1e-12) return [];
      const u = -c0 / c1;
      return u > 0 ? [u] : [];
    }
    const disc = c1 * c1 - 4 * c2 * c0;
    if (disc < 0) return [];
    const s = Math.sqrt(disc);
    const out = [(-c1 - s) / (2 * c2), (-c1 + s) / (2 * c2)].filter((u) => u > 0);
    return out.sort((a, b) => a - b);
  }

  // Derivative: 3*c3*u^2 + 2*c2*u + c1 = 0
  const a = 3 * c3;
  const b = 2 * c2;
  const disc = b * b - 4 * a * c1;
  const cps: number[] = [];
  if (disc > 0) {
    const s = Math.sqrt(disc);
    const r1 = (-b - s) / (2 * a);
    const r2 = (-b + s) / (2 * a);
    if (r1 > 0) cps.push(r1);
    if (r2 > 0 && Math.abs(r2 - r1) > 1e-10) cps.push(r2);
    cps.sort((x, y) => x - y);
  }

  // Find upper bound uMax where c3*u^3 dominates and f(uMax) > 0
  const maxCoeff = Math.max(Math.abs(c2), Math.abs(c1), Math.abs(c0), 1);
  let uMax = Math.max(10, 2 * (maxCoeff / Math.abs(c3)) + 5);
  while (f(uMax) <= 0 && uMax < 1e6) {
    uMax *= 2;
  }

  const pts = [0, ...cps, uMax];
  const roots: number[] = [];
  for (let i = 0; i < pts.length - 1; i++) {
    let lo = pts[i];
    let hi = pts[i + 1];
    const flo = f(lo);
    const fhi = f(hi);
    if (Math.abs(fhi) < 1e-11 && hi > 0) {
      roots.push(hi);
      continue;
    }
    if ((flo < 0 && fhi > 0) || (flo > 0 && fhi < 0)) {
      let aVal = flo;
      for (let it = 0; it < 60; it++) {
        const mid = 0.5 * (lo + hi);
        const fmid = f(mid);
        if ((aVal < 0 && fmid <= 0) || (aVal > 0 && fmid >= 0)) {
          lo = mid;
          aVal = fmid;
        } else {
          hi = mid;
        }
      }
      const root = 0.5 * (lo + hi);
      if (root > 1e-9) {
        roots.push(root);
      }
    }
  }
  return roots.sort((x, y) => x - y);
}

/**
 * Computes the Duffing frequency-response curve solving
 * ((omega0^2 - Omega^2 + 3/4 epsilon A^2)^2 + (gamma Omega)^2) A^2 = F0^2
 * together with the driven steady-state ODE integration at driveOmega.
 */
export function solveNonlinearDuffingResonance(params: {
  omega0: number;
  gamma: number;
  epsilon: number;
  forceAmplitude: number;
  driveOmega: number;
  initialHighBranch?: boolean;
}): ResonanceCurveResult {
  const omega0 = Math.max(0.5, params.omega0);
  const gamma = Math.max(0.05, params.gamma);
  const epsilon = params.epsilon;
  const forceAmplitude = Math.max(0.05, params.forceAmplitude);
  const omegaMin = Math.max(0.15, omega0 * 0.35);
  const omegaMax = omega0 * 2.1;
  const driveOmega = Math.min(omegaMax, Math.max(omegaMin, params.driveOmega));

  const solveAtOmega = (
    omega: number,
  ): Array<{ amplitude: number; stable: boolean; phaseRad: number }> => {
    const det = omega0 * omega0 - omega * omega;
    const damp = gamma * omega;
    const kEff = 0.75 * epsilon;
    const c3 = kEff * kEff;
    const c2 = 2 * det * kEff;
    const c1 = det * det + damp * damp;
    const c0 = -forceAmplitude * forceAmplitude;

    const uRoots = findPositiveCubicRoots(c3, c2, c1, c0);
    return uRoots.map((u, idx) => {
      const amplitude = Math.sqrt(u);
      // Polynomial f(u) = c3*u^3 + c2*u^2 + c1*u + c0 has f(0) < 0 and f(inf) > 0:
      // 1 root => stable; 3 roots => u0 stable, u1 unstable, u2 stable.
      const stable = uRoots.length === 1 || idx !== 1;
      const effDet = det + kEff * u;
      const phaseRad = Math.atan2(damp, effDet);
      return { amplitude, stable, phaseRad };
    });
  };

  const numPts = 220;
  const lowerBranch: ResonancePoint[] = [];
  const unstableBranch: ResonancePoint[] = [];
  const upperBranch: ResonancePoint[] = [];

  const gridPoints: Array<{ omega: number; roots: Array<{ amplitude: number; stable: boolean; phaseRad: number }> }> = [];
  let minBistable = Infinity;
  let maxBistable = -Infinity;
  let hasBistableRegion = false;

  for (let i = 0; i <= numPts; i++) {
    const omega = omegaMin + ((omegaMax - omegaMin) * i) / numPts;
    const roots = solveAtOmega(omega);
    gridPoints.push({ omega, roots });
    if (roots.length === 3) {
      hasBistableRegion = true;
      if (omega < minBistable) minBistable = omega;
      if (omega > maxBistable) maxBistable = omega;
    }
  }

  for (const { omega, roots } of gridPoints) {
    if (roots.length === 3) {
      lowerBranch.push({ omega, ...roots[0] });
      unstableBranch.push({ omega, ...roots[1] });
      upperBranch.push({ omega, ...roots[2] });
    } else if (roots.length === 1) {
      const pt = { omega, ...roots[0] };
      if (!hasBistableRegion) {
        lowerBranch.push(pt);
      } else if (epsilon >= 0) {
        // Hardening: single root below fold continues onto upperBranch; single root above fold continues from lowerBranch
        if (omega < minBistable) {
          upperBranch.push(pt);
        } else {
          lowerBranch.push(pt);
        }
      } else {
        // Softening: single root below fold continues into lowerBranch; single root above fold continues from upperBranch
        if (omega < minBistable) {
          lowerBranch.push(pt);
        } else {
          upperBranch.push(pt);
        }
      }
    }
  }

  // Backbone curve: Omega = sqrt(omega0^2 + 3/4 epsilon A^2)
  const linearPeakAmplitude = forceAmplitude / (gamma * omega0);
  const maxAmpBackbone = Math.max(linearPeakAmplitude * 1.35, 2.0);
  const backboneCurve: Array<{ omega: number; amplitude: number }> = [];
  for (let i = 0; i <= 60; i++) {
    const amp = (maxAmpBackbone * i) / 60;
    const wSq = omega0 * omega0 + 0.75 * epsilon * amp * amp;
    if (wSq > 0.04) {
      const w = Math.sqrt(wSq);
      if (w >= omegaMin && w <= omegaMax) {
        backboneCurve.push({ omega: w, amplitude: amp });
      }
    }
  }

  const backboneOmegaAtPeak = Math.sqrt(
    Math.max(0.04, omega0 * omega0 + 0.75 * epsilon * linearPeakAmplitude * linearPeakAmplitude),
  );

  const driveRoots = solveAtOmega(driveOmega);

  // Integrate driven Duffing ODE to reach steady-state trajectory
  const totalCycles = Math.max(20, Math.ceil((14 / gamma) * (driveOmega / (2 * Math.PI))));
  const period = (2 * Math.PI) / driveOmega;
  const tSettle = Math.min(80, Math.max(18, totalCycles * period));
  const tDisplayWindow = Math.min(24, 5 * period);
  const tTotal = tSettle + tDisplayWindow;

  const targetRoot =
    params.initialHighBranch && driveRoots.length === 3
      ? driveRoots[2]
      : driveRoots[0];
  let state: [number, number] = targetRoot
    ? [targetRoot.amplitude * Math.cos(-targetRoot.phaseRad), -targetRoot.amplitude * driveOmega * Math.sin(-targetRoot.phaseRad)]
    : [0, 0];

  const deriv = ([x, v]: [number, number], t: number): [number, number] => [
    v,
    forceAmplitude * Math.cos(driveOmega * t) - gamma * v - omega0 * omega0 * x - epsilon * x * x * x,
  ];

  const dtInt = Math.min(0.02, period / 60);
  let curT = 0;
  while (curT < tSettle) {
    const step = Math.min(dtInt, tSettle - curT);
    state = rk4Step(state, curT, step, deriv);
    curT += step;
  }

  const outSteps = 260;
  const dtOut = tDisplayWindow / outSteps;
  const substeps = Math.max(1, Math.ceil(dtOut / dtInt));
  const dtSub = dtOut / substeps;
  const drivenTrajectory: Array<{ t: number; x: number; v: number; drive: number }> = [];
  let maxDisp = 0;

  for (let i = 0; i <= outSteps; i++) {
    const tRel = i * dtOut;
    const absT = curT;
    const x = state[0];
    const v = state[1];
    if (Math.abs(x) > maxDisp) maxDisp = Math.abs(x);
    drivenTrajectory.push({
      t: tRel,
      x,
      v,
      drive: forceAmplitude * Math.cos(driveOmega * absT),
    });
    if (i < outSteps) {
      for (let s = 0; s < substeps; s++) {
        state = rk4Step(state, curT, dtSub, deriv);
        curT += dtSub;
      }
    }
  }

  return {
    omega0,
    gamma,
    epsilon,
    forceAmplitude,
    omegaMin,
    omegaMax,
    linearPeakAmplitude,
    backboneOmegaAtPeak,
    hasBistableRegion,
    bistableOmegaRange: hasBistableRegion ? [minBistable, maxBistable] : null,
    lowerBranch,
    unstableBranch,
    upperBranch,
    backboneCurve,
    driveOmega,
    driveRoots,
    drivenTrajectory,
    steadyStateAmplitude: maxDisp,
  };
}
