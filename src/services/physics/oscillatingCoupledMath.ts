export interface MathieuInput {
  delta: number; // dimensionless natural frequency squared (omega0 / (Omega/2))^2
  epsilon: number; // parametric modulation amplitude
  dampingZeta: number; // viscous damping ratio
  x0: number;
  v0: number;
  periods: number;
}

export interface MathieuSample {
  t: number;
  x: number;
  v: number;
  envelope: number;
}

export interface MathieuResult {
  samples: MathieuSample[];
  trace: number; // Tr(Phi(T)) of undamped/damped monodromy matrix
  floquetMu1: number; // magnitude of dominant multiplier
  floquetMu2: number;
  growthExponent: number; // max Re(sigma)
  isUnstable: boolean;
  tongueIndex: number; // nearest n = 1, 2, 3...
  peakAmplitude: number;
}

export interface InceStruttCurvePoint {
  epsilon: number;
  deltaLeft1: number;
  deltaRight1: number;
  deltaLeft2: number;
  deltaRight2: number;
  deltaLeft3: number;
  deltaRight3: number;
}

export type NonlinearOscillatorKind = 'duffing' | 'vdp';

export interface NonlinearOscillatorInput {
  kind: NonlinearOscillatorKind;
  alpha: number; // linear stiffness (duffing) or omega0^2 (vdp)
  beta: number; // cubic stiffness (duffing)
  mu: number; // vdp nonlinearity / damping parameter
  dampingZeta: number; // duffing linear damping
  driveAmp: number;
  driveFreq: number;
  x0: number;
  v0: number;
  totalTime: number;
}

export interface NonlinearSample {
  t: number;
  x: number;
  v: number;
  energy: number;
}

export interface DuffingBackbonePoint {
  omega: number;
  ampUpper: number;
  ampLower: number;
  ampUnstable: number | null;
}

export interface NonlinearOscillatorResult {
  samples: NonlinearSample[];
  steadyPeakAmp: number;
  limitCycleRadius: number;
  backboneCurve: DuffingBackbonePoint[];
  regimeLabel: string;
}

export type CoupledModeKind = 'coupled-duffing' | 'sync-kuramoto';

export interface CoupledSyncInput {
  mode: CoupledModeKind;
  omega1: number;
  omega2: number;
  couplingK: number;
  nonlinearityBeta: number;
  damping: number;
  x1_0: number;
  x2_0: number;
  totalTime: number;
}

export interface CoupledSyncSample {
  t: number;
  q1: number;
  q2: number;
  v1: number;
  v2: number;
  energy1: number;
  energy2: number;
  phaseDiff: number;
  orderParam: number;
}

export interface CoupledSyncResult {
  samples: CoupledSyncSample[];
  criticalCoupling: number;
  isSynchronized: boolean;
  finalOrderParam: number;
  energyTransferPct: number;
  beatPeriodEstimate: number;
}

export interface PeriodicStabilityInput {
  driveRatio: number; // Omega / omega0 or perturbation param
  nonlinearityBeta: number;
  dampingZeta: number;
  driveAmp: number;
  perturbationEps: number;
}

export interface FloquetPoint {
  cycle: number;
  xPoincare: number;
  vPoincare: number;
  perturbationNorm: number;
}

export interface PeriodicStabilityResult {
  mu1Re: number;
  mu1Im: number;
  mu2Re: number;
  mu2Im: number;
  maxMultiplierMag: number;
  floquetExponent: number;
  bifurcationType: 'Asymptotically Stable' | 'Saddle-Node Fold (μ=+1)' | 'Period-Doubling Flip (μ=-1)' | 'Neimark–Sacker Torus';
  poincarePoints: FloquetPoint[];
  isStable: boolean;
}

function rk4Step(
  y: number[],
  t: number,
  dt: number,
  deriv: (state: number[], time: number) => number[],
): number[] {
  const k1 = deriv(y, t);
  const y2 = y.map((val, i) => val + 0.5 * dt * k1[i]);
  const k2 = deriv(y2, t + 0.5 * dt);
  const y3 = y.map((val, i) => val + 0.5 * dt * k2[i]);
  const k3 = deriv(y3, t + 0.5 * dt);
  const y4 = y.map((val, i) => val + dt * k3[i]);
  const k4 = deriv(y4, t + dt);
  return y.map((val, i) => val + (dt / 6) * (k1[i] + 2 * k2[i] + 2 * k3[i] + k4[i]));
}

/**
 * Integrates Mathieu's damped parametric equation:
 *   x'' + 2*zeta*x' + (delta + epsilon * cos(2*t)) * x = 0
 * Period of parametric drive is T = pi.
 */
export function simulateMathieuFloquet(input: MathieuInput): MathieuResult {
  const { delta, epsilon, dampingZeta, x0, v0, periods } = input;
  const T = Math.PI;
  const stepsPerPeriod = 80;
  const dt = T / stepsPerPeriod;

  const deriv = (s: number[], t: number): number[] => [
    s[1],
    -2 * dampingZeta * s[1] - (delta + epsilon * Math.cos(2 * t)) * s[0],
  ];

  // Integrate fundamental matrix over 1 period T to obtain Floquet monodromy matrix Phi(T)
  let col1 = [1, 0];
  let col2 = [0, 1];
  for (let i = 0; i < stepsPerPeriod; i++) {
    const t = i * dt;
    col1 = rk4Step(col1, t, dt, deriv);
    col2 = rk4Step(col2, t, dt, deriv);
  }

  const trace = col1[0] + col2[1];
  const det = col1[0] * col2[1] - col2[0] * col1[1];
  const disc = trace * trace - 4 * det;

  let mag1: number;
  let mag2: number;
  if (disc >= 0) {
    const sqrtD = Math.sqrt(disc);
    const l1 = 0.5 * (trace + sqrtD);
    const l2 = 0.5 * (trace - sqrtD);
    mag1 = Math.abs(l1);
    mag2 = Math.abs(l2);
  } else {
    // Complex conjugate eigenvalues on circle of radius sqrt(det)
    const r = Math.sqrt(Math.max(0, det));
    mag1 = r;
    mag2 = r;
  }

  const maxMag = Math.max(mag1, mag2);
  const minMag = Math.min(mag1, mag2);
  const growthExponent = Math.log(Math.max(1e-9, maxMag)) / T;
  const isUnstable = maxMag > 1.002;

  // Simulate trajectory over requested periods
  const totalSteps = Math.max(1, Math.round(periods)) * stepsPerPeriod;
  const samples: MathieuSample[] = [];
  let state = [x0, v0];
  let peakAmplitude = Math.hypot(x0, v0);

  for (let i = 0; i <= totalSteps; i++) {
    const t = i * dt;
    const env = Math.hypot(state[0], state[1] / Math.max(0.35, Math.sqrt(Math.max(0.15, delta))));
    if (Math.abs(state[0]) > peakAmplitude) peakAmplitude = Math.abs(state[0]);
    if (i % 2 === 0) {
      samples.push({
        t,
        x: Math.max(-25, Math.min(25, state[0])),
        v: Math.max(-50, Math.min(50, state[1])),
        envelope: Math.min(25, env),
      });
    }
    if (i < totalSteps) {
      state = rk4Step(state, t, dt, deriv);
      if (!Number.isFinite(state[0]) || Math.abs(state[0]) > 1e4) {
        state = [Math.sign(state[0] || 1) * 25, 0];
      }
    }
  }

  const sqrtDelta = Math.sqrt(Math.max(0, delta));
  const tongueIndex = Math.max(1, Math.min(3, Math.round(sqrtDelta)));

  return {
    samples,
    trace,
    floquetMu1: maxMag,
    floquetMu2: minMag,
    growthExponent,
    isUnstable,
    tongueIndex,
    peakAmplitude,
  };
}

/**
 * Generates analytical/asymptotic Ince-Strutt stability tongue boundaries
 * up to second order in epsilon around delta = 1 (n=1), delta = 4 (n=2), delta = 9 (n=3),
 * shifted by damping threshold when dampingZeta > 0.
 */
export function computeInceStruttBoundaries(dampingZeta = 0): InceStruttCurvePoint[] {
  const pts: InceStruttCurvePoint[] = [];
  const steps = 40;
  const maxEps = 3.2;
  const dampFloor1 = 4 * dampingZeta;

  for (let i = 0; i <= steps; i++) {
    const e = (i / steps) * maxEps;
    const eff1 = Math.sqrt(Math.max(0, (e / 2) * (e / 2) - (dampFloor1 * 0.5) * (dampFloor1 * 0.5)));
    const d1L = 1 - eff1 - (e * e) / 32;
    const d1R = 1 + eff1 - (e * e) / 32;

    const eff2Shift = Math.max(0, (e * e) / 12 - 2.5 * dampingZeta);
    const d2L = 4 - eff2Shift - (e * e) / 24;
    const d2R = 4 + (5 * e * e) / 24 - 2.0 * dampingZeta;

    const eff3 = (e * e * e) / 64;
    const d3L = 9 + (e * e) / 16 - eff3;
    const d3R = 9 + (e * e) / 16 + eff3;

    pts.push({
      epsilon: e,
      deltaLeft1: d1L,
      deltaRight1: Math.max(d1L, d1R),
      deltaLeft2: Math.min(d2L, d2R),
      deltaRight2: Math.max(d2L, d2R),
      deltaLeft3: d3L,
      deltaRight3: Math.max(d3L, d3R),
    });
  }
  return pts;
}

/**
 * Integrates Duffing or Van der Pol nonlinear oscillator and returns trajectory + backbone curve.
 */
export function simulateNonlinearOscillator(input: NonlinearOscillatorInput): NonlinearOscillatorResult {
  const { kind, alpha, beta, mu, dampingZeta, driveAmp, driveFreq, x0, v0, totalTime } = input;
  const dt = 0.02;
  const steps = Math.max(50, Math.round(totalTime / dt));

  const deriv = (s: number[], t: number): number[] => {
    const [x, v] = s;
    const drive = driveAmp * Math.cos(driveFreq * t);
    if (kind === 'duffing') {
      return [v, -2 * dampingZeta * Math.sqrt(Math.max(0.1, Math.abs(alpha))) * v - alpha * x - beta * x * x * x + drive];
    }
    // Van der Pol oscillator: x'' - mu*(1 - x^2)*x' + alpha*x = F*cos(Omega*t)
    return [v, mu * (1 - x * x) * v - alpha * x + drive];
  };

  let state = [x0, v0];
  const samples: NonlinearSample[] = [];
  let steadyPeak = 0;

  for (let i = 0; i <= steps; i++) {
    const t = i * dt;
    const [x, v] = state;
    const energy =
      kind === 'duffing'
        ? 0.5 * v * v + 0.5 * alpha * x * x + 0.25 * beta * Math.pow(x, 4)
        : 0.5 * v * v + 0.5 * alpha * x * x;

    if (t > totalTime * 0.6) {
      steadyPeak = Math.max(steadyPeak, Math.abs(x));
    }

    if (i % 2 === 0) {
      samples.push({ t, x, v, energy });
    }
    if (i < steps) {
      state = rk4Step(state, t, dt, deriv);
    }
  }

  // Compute harmonic-balance backbone & Duffing resonance curve vs drive frequency Omega
  const backboneCurve: DuffingBackbonePoint[] = [];
  const omega0 = Math.sqrt(Math.max(0.25, Math.abs(alpha)));
  const cEff = 2 * dampingZeta * omega0;

  for (let i = 0; i <= 48; i++) {
    const om = 0.35 * omega0 + (i / 48) * 1.9 * omega0;
    // Solve ((alpha - om^2 + 3/4*beta*A^2)^2 + (cEff*om)^2)*A^2 = driveAmp^2 via root scan on A in [0.01, 4.5]
    const f = (A: number) => {
      const detune = alpha - om * om + 0.75 * beta * A * A;
      return (detune * detune + cEff * cEff * om * om) * A * A - driveAmp * driveAmp;
    };

    const roots: number[] = [];
    const nScan = 160;
    const maxA = 4.2;
    let prevA = 0.005;
    let prevF = f(prevA);
    for (let k = 1; k <= nScan; k++) {
      const a = 0.005 + (k / nScan) * maxA;
      const curF = f(a);
      if (prevF * curF <= 0) {
        // Bisect root
        let lo = prevA;
        let hi = a;
        let fLo = prevF;
        for (let b = 0; b < 14; b++) {
          const mid = 0.5 * (lo + hi);
          const fMid = f(mid);
          if (fLo * fMid <= 0) hi = mid;
          else {
            lo = mid;
            fLo = fMid;
          }
        }
        roots.push(0.5 * (lo + hi));
      }
      prevA = a;
      prevF = curF;
    }

    const sorted = roots.sort((a, b) => a - b);
    const ampLower = sorted[0] ?? 0;
    const ampUpper = sorted[sorted.length - 1] ?? ampLower;
    const ampUnstable = sorted.length >= 3 ? sorted[1] : null;
    backboneCurve.push({ omega: om, ampUpper, ampLower, ampUnstable });
  }

  let regimeLabel = 'Self-Sustained Limit Cycle';
  if (kind === 'duffing') {
    if (beta > 0.05) regimeLabel = 'Hardening Duffing Spring (β > 0)';
    else if (beta < -0.05) regimeLabel = 'Softening Duffing Spring (β < 0)';
    else regimeLabel = 'Linear Harmonic Resonance (β ≈ 0)';
  } else {
    regimeLabel = mu > 1.8 ? 'Stiff Relaxation Oscillation' : 'Quasi-Sinusoidal Limit Cycle (A ≈ 2)';
  }

  return {
    samples,
    steadyPeakAmp: steadyPeak,
    limitCycleRadius: kind === 'vdp' && driveAmp < 0.05 ? 2.0 : steadyPeak,
    backboneCurve,
    regimeLabel,
  };
}

/**
 * Solves either:
 *  - 'coupled-duffing': two coupled nonlinear Duffing oscillators sharing energy
 *  - 'sync-kuramoto': two coupled phase oscillators following Adler synchronization
 */
export function simulateCoupledSynchronization(input: CoupledSyncInput): CoupledSyncResult {
  const { mode, omega1, omega2, couplingK, nonlinearityBeta, damping, x1_0, x2_0, totalTime } = input;
  const dt = 0.02;
  const steps = Math.max(40, Math.round(totalTime / dt));
  const samples: CoupledSyncSample[] = [];

  if (mode === 'sync-kuramoto') {
    // Phase oscillators theta1, theta2
    let th1 = x1_0;
    let th2 = x2_0;
    const deltaOmega = Math.abs(omega1 - omega2);
    const criticalCoupling = deltaOmega;
    const isSynchronized = couplingK >= criticalCoupling - 1e-6;

    const deriv = (s: number[]): number[] => [
      omega1 + 0.5 * couplingK * Math.sin(s[1] - s[0]),
      omega2 + 0.5 * couplingK * Math.sin(s[0] - s[1]),
    ];

    let state = [th1, th2];
    for (let i = 0; i <= steps; i++) {
      const t = i * dt;
      const [p1, p2] = state;
      const diffRaw = p1 - p2;
      const diffWrapped = Math.atan2(Math.sin(diffRaw), Math.cos(diffRaw));
      const orderParam = Math.abs(Math.cos(0.5 * diffRaw));
      const v1 = omega1 + 0.5 * couplingK * Math.sin(p2 - p1);
      const v2 = omega2 + 0.5 * couplingK * Math.sin(p1 - p2);

      if (i % 2 === 0) {
        samples.push({
          t,
          q1: Math.sin(p1),
          q2: Math.sin(p2),
          v1,
          v2,
          energy1: 0.5 * v1 * v1,
          energy2: 0.5 * v2 * v2,
          phaseDiff: diffWrapped,
          orderParam,
        });
      }
      if (i < steps) {
        state = rk4Step(state, t, dt, deriv);
      }
    }

    const last = samples[samples.length - 1];
    return {
      samples,
      criticalCoupling,
      isSynchronized,
      finalOrderParam: last ? last.orderParam : 1,
      energyTransferPct: isSynchronized ? 100 : 100 * Math.min(1, couplingK / Math.max(0.05, criticalCoupling)),
      beatPeriodEstimate: isSynchronized ? Infinity : (2 * Math.PI) / Math.sqrt(Math.max(1e-4, deltaOmega * deltaOmega - couplingK * couplingK)),
    };
  }

  // Coupled Duffing oscillators:
  // x1'' + damping*x1' + omega1^2*x1 + beta*x1^3 + K*(x1 - x2) = 0
  // x2'' + damping*x2' + omega2^2*x2 + beta*x2^3 + K*(x2 - x1) = 0
  let state = [x1_0, 0, x2_0, 0];
  const deriv = (s: number[]): number[] => {
    const [q1, v1, q2, v2] = s;
    const a1 = -damping * v1 - omega1 * omega1 * q1 - nonlinearityBeta * q1 * q1 * q1 - couplingK * (q1 - q2);
    const a2 = -damping * v2 - omega2 * omega2 * q2 - nonlinearityBeta * q2 * q2 * q2 - couplingK * (q2 - q1);
    return [v1, a1, v2, a2];
  };

  let maxE2 = 0;
  let initialE = 0;

  for (let i = 0; i <= steps; i++) {
    const t = i * dt;
    const [q1, v1, q2, v2] = state;
    const e1 = 0.5 * v1 * v1 + 0.5 * omega1 * omega1 * q1 * q1 + 0.25 * nonlinearityBeta * Math.pow(q1, 4);
    const e2 = 0.5 * v2 * v2 + 0.5 * omega2 * omega2 * q2 * q2 + 0.25 * nonlinearityBeta * Math.pow(q2, 4);
    const ec = 0.5 * couplingK * (q1 - q2) * (q1 - q2);
    if (i === 0) initialE = Math.max(1e-6, e1 + e2 + ec);
    if (e2 > maxE2) maxE2 = e2;

    const ph1 = Math.atan2(v1, omega1 * q1);
    const ph2 = Math.atan2(v2, omega2 * q2);
    const diff = Math.atan2(Math.sin(ph1 - ph2), Math.cos(ph1 - ph2));
    const orderParam = Math.abs(Math.cos(0.5 * diff));

    if (i % 2 === 0) {
      samples.push({
        t,
        q1,
        q2,
        v1,
        v2,
        energy1: e1,
        energy2: e2,
        phaseDiff: diff,
        orderParam,
      });
    }
    if (i < steps) {
      state = rk4Step(state, t, dt, deriv);
    }
  }

  const transferPct = Math.min(100, (maxE2 / initialE) * 100);
  const wAvg = 0.5 * (omega1 + omega2);
  const splitFreq = Math.sqrt(Math.pow(omega1 * omega1 - omega2 * omega2, 2) + 4 * couplingK * couplingK) / (2 * Math.max(0.2, wAvg));
  const beatPeriodEstimate = splitFreq > 1e-4 ? (2 * Math.PI) / splitFreq : Infinity;
  const last = samples[samples.length - 1];

  return {
    samples,
    criticalCoupling: Math.abs(omega1 - omega2),
    isSynchronized: transferPct > 70,
    finalOrderParam: last ? last.orderParam : 0,
    energyTransferPct: transferPct,
    beatPeriodEstimate,
  };
}

/**
 * Computes Floquet multipliers and stroboscopic Poincare return iterates
 * for a periodically driven damped nonlinear Duffing oscillator around its periodic orbit.
 */
export function analyzePeriodicStability(input: PeriodicStabilityInput): PeriodicStabilityResult {
  const { driveRatio, nonlinearityBeta, dampingZeta, driveAmp, perturbationEps } = input;
  const Omega = Math.max(0.25, driveRatio);
  const T = (2 * Math.PI) / Omega;
  const stepsPerCycle = 72;
  const dt = T / stepsPerCycle;

  const deriv = (s: number[], t: number): number[] => {
    const [x, v] = s;
    return [v, -2 * dampingZeta * v - x - nonlinearityBeta * x * x * x + driveAmp * Math.cos(Omega * t)];
  };

  // Settle onto periodic orbit (or period-2 / chaotic branch) over 18 drive cycles
  let base = [0.2, 0.0];
  for (let cyc = 0; cyc < 18; cyc++) {
    for (let k = 0; k < stepsPerCycle; k++) {
      base = rk4Step(base, k * dt, dt, deriv);
    }
  }

  // Numerical Jacobian of the Poincare map P(x, v) = Phi_T(x, v) via central differences
  const h = 1e-4;
  const evolveOnePeriod = (start: number[]): number[] => {
    let s = [...start];
    for (let k = 0; k < stepsPerCycle; k++) {
      s = rk4Step(s, k * dt, dt, deriv);
    }
    return s;
  };

  const pXPlus = evolveOnePeriod([base[0] + h, base[1]]);
  const pXMinus = evolveOnePeriod([base[0] - h, base[1]]);
  const pVPlus = evolveOnePeriod([base[0], base[1] + h]);
  const pVMinus = evolveOnePeriod([base[0], base[1] - h]);

  const j00 = (pXPlus[0] - pXMinus[0]) / (2 * h);
  const j10 = (pXPlus[1] - pXMinus[1]) / (2 * h);
  const j01 = (pVPlus[0] - pVMinus[0]) / (2 * h);
  const j11 = (pVPlus[1] - pVMinus[1]) / (2 * h);

  const tr = j00 + j11;
  const det = j00 * j11 - j01 * j10;
  const disc = tr * tr - 4 * det;

  let mu1Re: number;
  let mu1Im: number;
  let mu2Re: number;
  let mu2Im: number;

  if (disc >= 0) {
    const sD = Math.sqrt(disc);
    const l1 = 0.5 * (tr + sD);
    const l2 = 0.5 * (tr - sD);
    if (Math.abs(l1) >= Math.abs(l2)) {
      mu1Re = l1;
      mu2Re = l2;
    } else {
      mu1Re = l2;
      mu2Re = l1;
    }
    mu1Im = 0;
    mu2Im = 0;
  } else {
    const sD = Math.sqrt(-disc);
    mu1Re = 0.5 * tr;
    mu1Im = 0.5 * sD;
    mu2Re = 0.5 * tr;
    mu2Im = -0.5 * sD;
  }

  const mag1 = Math.hypot(mu1Re, mu1Im);
  const mag2 = Math.hypot(mu2Re, mu2Im);
  const maxMultiplierMag = Math.max(mag1, mag2);
  const floquetExponent = Math.log(Math.max(1e-8, maxMultiplierMag)) / T;
  const isStable = maxMultiplierMag <= 1.005;

  let bifurcationType: PeriodicStabilityResult['bifurcationType'] = 'Asymptotically Stable';
  if (!isStable) {
    if (Math.abs(mu1Im) > 1e-3) bifurcationType = 'Neimark–Sacker Torus';
    else if (mu1Re < 0) bifurcationType = 'Period-Doubling Flip (μ=-1)';
    else bifurcationType = 'Saddle-Node Fold (μ=+1)';
  }

  // Generate 24 Poincare return samples starting with a perturbation around base
  const poincarePoints: FloquetPoint[] = [];
  let orb = [...base];
  let pert = [base[0] + perturbationEps, base[1] + 0.5 * perturbationEps];
  for (let cyc = 0; cyc <= 24; cyc++) {
    poincarePoints.push({
      cycle: cyc,
      xPoincare: pert[0],
      vPoincare: pert[1],
      perturbationNorm: Math.hypot(pert[0] - orb[0], pert[1] - orb[1]),
    });
    orb = evolveOnePeriod(orb);
    pert = evolveOnePeriod(pert);
  }

  return {
    mu1Re,
    mu1Im,
    mu2Re,
    mu2Im,
    maxMultiplierMag,
    floquetExponent,
    bifurcationType,
    poincarePoints,
    isStable,
  };
}
