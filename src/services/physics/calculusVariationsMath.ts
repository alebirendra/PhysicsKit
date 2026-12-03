export interface FunctionalSamplePoint {
  x: number;
  yExtremal: number;
  yTrial: number;
  eta: number;
}

export interface FunctionalVariationResult {
  functionalKind: 'arc-length' | 'harmonic-dirichlet';
  jExtremal: number;
  jTrial: number;
  deltaJ: number;
  firstVariationSlope: number;
  secondVariationCurvature: number;
  samples: FunctionalSamplePoint[];
  sweepEps: { eps: number; j: number }[];
}

export interface BrachistochroneResult {
  cycloidTimeS: number;
  straightTimeS: number;
  trialTimeS: number;
  timeSavedVsStraightPct: number;
  cycloidMaxDepthM: number;
  cycloidCurve: { x: number; y: number }[];
  straightCurve: { x: number; y: number }[];
  trialCurve: { x: number; y: number }[];
}

export interface ActionPerturbationResult {
  sExtremalJS: number;
  sTrialJS: number;
  deltaSJS: number;
  meanKineticJ: number;
  meanPotentialJ: number;
  samples: { t: number; xTrue: number; xTrial: number; lagrangianTrue: number; lagrangianTrial: number }[];
  sweepEps: { eps: number; s: number }[];
}

export interface DidoIsoperimetricResult {
  spanB: number;
  arcLengthL: number;
  validL: boolean;
  optimalRadiusM: number;
  centralAngleRad: number;
  optimalAreaM2: number;
  parabolaAreaM2: number;
  multiplierLambda: number;
  circleCurve: { x: number; y: number }[];
  parabolaCurve: { x: number; y: number }[];
}

export interface CatenaryResult {
  spanB: number;
  cableLengthL: number;
  validL: boolean;
  catenaryParamA: number;
  sagDepthM: number;
  potentialEnergyJ: number;
  multiplierTensionRatio: number;
  catenaryCurve: { x: number; y: number }[];
  parabolaCurve: { x: number; y: number }[];
}

export interface TransversalityResult {
  xEndM: number;
  yStartM: number;
  wallSlope: number;
  wallInterceptM: number;
  optimalEndX: number;
  optimalEndY: number;
  optimalLengthM: number;
  trialEndY: number;
  trialLengthM: number;
  intersectionAngleDeg: number;
}

export interface RotatingHoopResult {
  massKg: number;
  radiusM: number;
  omegaRadS: number;
  criticalOmegaRadS: number;
  isBifurcated: boolean;
  eqAngleDeg: number;
  smallOscFreqRadS: number;
  potentialCurve: { thetaDeg: number; uEffJ: number }[];
}

/**
 * Evaluates a classic 1D functional J[y] = int F(x, y, y') dx on [0, spanX]
 * comparing the true Euler-Lagrange extremal y*(x) against a virtual variation
 * y(x) = y*(x) + epsilon * sin(mode * pi * x / spanX).
 */
export function solveFunctionalVariation(params: {
  functionalKind: 'arc-length' | 'harmonic-dirichlet';
  spanX: number;
  yStart: number;
  yEnd: number;
  epsilon: number;
  harmonicMode: number;
  stiffnessK?: number;
}): FunctionalVariationResult {
  const spanX = Math.max(0.5, params.spanX);
  const mode = Math.max(1, Math.round(params.harmonicMode));
  const eps = params.epsilon;
  const k = Math.max(0.2, Math.min(2.2, params.stiffnessK ?? 1.2));
  const steps = 160;
  const dx = spanX / steps;

  // Extremal y*(x):
  // - arc-length between (0, yStart) and (spanX, yEnd): straight line
  // - harmonic-dirichlet int_0^L (y'^2 - k^2 y^2) dx with y(0)=yStart, y(L)=yEnd:
  //   solve y'' + k^2 y = 0 => y*(x) = A cos(kx) + B sin(kx) (choose k < pi/spanX for true minimum)
  const effectiveK = Math.min(k, (0.82 * Math.PI) / spanX);
  const sinKL = Math.sin(effectiveK * spanX);
  const cosKL = Math.cos(effectiveK * spanX);

  const yExtAt = (x: number): { y: number; yp: number } => {
    if (params.functionalKind === 'arc-length') {
      const slope = (params.yEnd - params.yStart) / spanX;
      return { y: params.yStart + slope * x, yp: slope };
    }
    const A = params.yStart;
    const B = Math.abs(sinKL) > 1e-6 ? (params.yEnd - A * cosKL) / sinKL : 0;
    const c = Math.cos(effectiveK * x);
    const s = Math.sin(effectiveK * x);
    return {
      y: A * c + B * s,
      yp: -A * effectiveK * s + B * effectiveK * c,
    };
  };

  const integrateFunctional = (epsVal: number): number => {
    let sum = 0;
    for (let i = 0; i <= steps; i++) {
      const x = i * dx;
      const w = i === 0 || i === steps ? 0.5 : 1;
      const base = yExtAt(x);
      const eta = Math.sin((mode * Math.PI * x) / spanX);
      const etap = ((mode * Math.PI) / spanX) * Math.cos((mode * Math.PI * x) / spanX);
      const y = base.y + epsVal * eta;
      const yp = base.yp + epsVal * etap;
      const integrand =
        params.functionalKind === 'arc-length'
          ? Math.sqrt(1 + yp * yp)
          : yp * yp - effectiveK * effectiveK * y * y;
      sum += w * integrand;
    }
    return sum * dx;
  };

  const jExtremal = integrateFunctional(0);
  const jTrial = integrateFunctional(eps);
  const hEps = 1e-3;
  const jPlus = integrateFunctional(hEps);
  const jMinus = integrateFunctional(-hEps);
  const firstVariationSlope = (jPlus - jMinus) / (2 * hEps);
  const secondVariationCurvature = (jPlus - 2 * jExtremal + jMinus) / (hEps * hEps);

  const samples: FunctionalSamplePoint[] = [];
  const sampleCount = 48;
  for (let i = 0; i <= sampleCount; i++) {
    const x = (i / sampleCount) * spanX;
    const base = yExtAt(x);
    const eta = Math.sin((mode * Math.PI * x) / spanX);
    samples.push({
      x,
      yExtremal: base.y,
      yTrial: base.y + eps * eta,
      eta,
    });
  }

  const sweepEps: { eps: number; j: number }[] = [];
  for (let i = -12; i <= 12; i++) {
    const e = (i / 12) * 1.5;
    sweepEps.push({ eps: e, j: integrateFunctional(e) });
  }

  return {
    functionalKind: params.functionalKind,
    jExtremal,
    jTrial,
    deltaJ: jTrial - jExtremal,
    firstVariationSlope: Math.abs(firstVariationSlope) < 1e-9 ? 0 : firstVariationSlope,
    secondVariationCurvature,
    samples,
    sweepEps,
  };
}

/**
 * Solves Johann Bernoulli's brachistochrone between (0, 0) and (xf, yf) with yf > 0 downward.
 * Uses Newton-Raphson for final cycloid parameter theta_f satisfying
 * (theta_f - sin theta_f) / (1 - cos theta_f) = xf / yf.
 */
export function solveBrachistochrone(params: {
  xEndM: number;
  yDropM: number;
  trialExponentP: number;
  g?: number;
}): BrachistochroneResult {
  const xf = Math.max(0.5, params.xEndM);
  const yf = Math.max(0.4, params.yDropM);
  const g = params.g ?? 9.81;
  const p = Math.max(0.35, Math.min(3.5, params.trialExponentP));

  const targetRatio = xf / yf;
  let theta = Math.PI;
  for (let iter = 0; iter < 50; iter++) {
    const denom = 1 - Math.cos(theta);
    const ratio = (theta - Math.sin(theta)) / denom;
    const err = ratio - targetRatio;
    if (Math.abs(err) < 1e-9) break;
    // Derivative d/dtheta [(t - sin t)/(1 - cos t)] = ((1 - cos t)^2 - (t - sin t) sin t) / (1 - cos t)^2
    const dRatio = (denom * denom - (theta - Math.sin(theta)) * Math.sin(theta)) / (denom * denom);
    theta = Math.max(0.05, Math.min(2 * Math.PI - 0.05, theta - err / dRatio));
  }

  const r = yf / (1 - Math.cos(theta));
  const cycloidTimeS = theta * Math.sqrt(r / g);
  const straightTimeS = Math.sqrt((2 * (xf * xf + yf * yf)) / (g * yf));

  // Integrate descent time along y(x) = yf * (x/xf)^p using Simpson/trapezoidal near x = 0 via u = (x/xf)^p or dense grid
  const n = 400;
  let trialTimeS = 0;
  // Change variable s = u^(1/2) => x = xf * s^2 concentrates points near x = 0 where y -> 0 (integrable singularity ~ 1/sqrt(x))
  let prevX = 0;
  let prevY = 0;
  for (let i = 1; i <= n; i++) {
    const s = i / n;
    const u = s * s;
    const x = xf * u;
    const y = yf * Math.pow(u, p);
    const ds = Math.hypot(x - prevX, y - prevY);
    const vMid = Math.sqrt(2 * g * (0.5 * (y + prevY)));
    if (vMid > 1e-9) {
      trialTimeS += ds / vMid;
    }
    prevX = x;
    prevY = y;
  }

  const cycloidCurve: { x: number; y: number }[] = [];
  const straightCurve: { x: number; y: number }[] = [];
  const trialCurve: { x: number; y: number }[] = [];
  let cycloidMaxDepthM = 0;
  const pts = 60;
  for (let i = 0; i <= pts; i++) {
    const frac = i / pts;
    const th = frac * theta;
    const cx = r * (th - Math.sin(th));
    const cy = r * (1 - Math.cos(th));
    if (cy > cycloidMaxDepthM) cycloidMaxDepthM = cy;
    cycloidCurve.push({ x: cx, y: cy });

    const x = frac * xf;
    straightCurve.push({ x, y: frac * yf });
    trialCurve.push({ x, y: yf * Math.pow(frac, p) });
  }

  return {
    cycloidTimeS,
    straightTimeS,
    trialTimeS,
    timeSavedVsStraightPct: ((straightTimeS - cycloidTimeS) / straightTimeS) * 100,
    cycloidMaxDepthM,
    cycloidCurve,
    straightCurve,
    trialCurve,
  };
}

/**
 * Evaluates Hamilton's action S = int_0^T (T_kin - V) dt for either:
 * - 'gravity': 1D vertical motion in uniform g from x(0)=0 to x(T)=xEnd
 * - 'harmonic': 1D harmonic oscillator with omega < pi/T from x(0)=0 to x(T)=xEnd
 * with sinusoidal virtual path variation delta x(t) = epsilon * sin(pi * t / T).
 */
export function solveActionPerturbation(params: {
  systemKind: 'gravity' | 'harmonic';
  massKg: number;
  durationS: number;
  xEndM: number;
  epsilonM: number;
  omegaRadS?: number;
  g?: number;
}): ActionPerturbationResult {
  const m = Math.max(0.1, params.massKg);
  const T = Math.max(0.4, params.durationS);
  const xEnd = params.xEndM;
  const eps = params.epsilonM;
  const g = params.g ?? 9.81;
  // Ensure omega * T < pi so the extremal strictly minimizes S (no conjugate point)
  const omega = Math.min(params.omegaRadS ?? 1.4, (0.85 * Math.PI) / T);

  const trueMotionAt = (t: number): { x: number; v: number } => {
    if (params.systemKind === 'gravity') {
      const v0 = xEnd / T + 0.5 * g * T;
      return {
        x: v0 * t - 0.5 * g * t * t,
        v: v0 - g * t,
      };
    }
    const sinOT = Math.sin(omega * T);
    const amp = Math.abs(sinOT) > 1e-6 ? xEnd / sinOT : 0;
    return {
      x: amp * Math.sin(omega * t),
      v: amp * omega * Math.cos(omega * t),
    };
  };

  const potentialAt = (x: number): number =>
    params.systemKind === 'gravity' ? m * g * x : 0.5 * m * omega * omega * x * x;

  const evalAction = (e: number): { s: number; meanK: number; meanU: number } => {
    const steps = 200;
    const dt = T / steps;
    let sSum = 0;
    let kSum = 0;
    let uSum = 0;
    for (let i = 0; i <= steps; i++) {
      const t = i * dt;
      const w = i === 0 || i === steps ? 0.5 : 1;
      const base = trueMotionAt(t);
      const eta = Math.sin((Math.PI * t) / T);
      const etap = (Math.PI / T) * Math.cos((Math.PI * t) / T);
      const x = base.x + e * eta;
      const v = base.v + e * etap;
      const kin = 0.5 * m * v * v;
      const pot = potentialAt(x);
      sSum += w * (kin - pot);
      kSum += w * kin;
      uSum += w * pot;
    }
    return {
      s: sSum * dt,
      meanK: (kSum * dt) / T,
      meanU: (uSum * dt) / T,
    };
  };

  const baseEval = evalAction(0);
  const trialEval = evalAction(eps);

  const samples: ActionPerturbationResult['samples'] = [];
  const sampleCount = 50;
  for (let i = 0; i <= sampleCount; i++) {
    const t = (i / sampleCount) * T;
    const base = trueMotionAt(t);
    const eta = Math.sin((Math.PI * t) / T);
    const etap = (Math.PI / T) * Math.cos((Math.PI * t) / T);
    const xT = base.x + eps * eta;
    const vT = base.v + eps * etap;
    samples.push({
      t,
      xTrue: base.x,
      xTrial: xT,
      lagrangianTrue: 0.5 * m * base.v * base.v - potentialAt(base.x),
      lagrangianTrial: 0.5 * m * vT * vT - potentialAt(xT),
    });
  }

  const sweepEps: { eps: number; s: number }[] = [];
  for (let i = -12; i <= 12; i++) {
    const e = (i / 12) * 1.5;
    sweepEps.push({ eps: e, s: evalAction(e).s });
  }

  return {
    sExtremalJS: baseEval.s,
    sTrialJS: trialEval.s,
    deltaSJS: trialEval.s - baseEval.s,
    meanKineticJ: trialEval.meanK,
    meanPotentialJ: trialEval.meanU,
    samples,
    sweepEps,
  };
}

/**
 * Solves Dido's isoperimetric problem: maximize area bounded by a curve of length L
 * anchored on a straight baseline chord of span b (so L >= b and L <= pi*b/2 for semicircle cap).
 * Compares the circular arc extremal against a parabola of identical arc length L.
 */
export function solveDidoIsoperimetric(params: { spanB: number; arcLengthL: number }): DidoIsoperimetricResult {
  const b = Math.max(1.0, params.spanB);
  const minL = b * 1.005;
  const maxL = Math.PI * 0.5 * b; // allow up to semicircle cleanly
  const L = Math.max(minL, Math.min(maxL * 1.3, params.arcLengthL));
  const validL = L > b;

  // For circular arc of central half-angle phi in (0, pi): L = b * phi / sin(phi)
  let phi = 0.8;
  for (let iter = 0; iter < 50; iter++) {
    const s = Math.sin(phi);
    const c = Math.cos(phi);
    const ratio = phi / s;
    const target = L / b;
    const err = ratio - target;
    if (Math.abs(err) < 1e-10) break;
    const dRatio = (s - phi * c) / (s * s);
    phi = Math.max(0.02, Math.min(Math.PI - 0.05, phi - err / dRatio));
  }

  const R = (0.5 * b) / Math.sin(phi);
  const centralAngleRad = 2 * phi;
  const optimalAreaM2 = 0.5 * R * R * (centralAngleRad - Math.sin(centralAngleRad));
  const multiplierLambda = 1 / R; // curvature kappa = lambda

  // Find parabola y(x) = h * (1 - (2x/b)^2) with matching arc length L
  const parabolaArcLen = (h: number): number => {
    const steps = 120;
    const dx = b / steps;
    let sum = 0;
    for (let i = 0; i <= steps; i++) {
      const x = -0.5 * b + i * dx;
      const w = i === 0 || i === steps ? 0.5 : 1;
      const yp = (-8 * h * x) / (b * b);
      sum += w * Math.sqrt(1 + yp * yp);
    }
    return sum * dx;
  };
  let lo = 0;
  let hi = L;
  for (let iter = 0; iter < 45; iter++) {
    const mid = 0.5 * (lo + hi);
    if (parabolaArcLen(mid) < L) lo = mid;
    else hi = mid;
  }
  const hOpt = 0.5 * (lo + hi);
  const parabolaAreaM2 = (2 / 3) * b * hOpt;

  const circleCurve: { x: number; y: number }[] = [];
  const parabolaCurve: { x: number; y: number }[] = [];
  const pts = 60;
  const yCenter = -R * Math.cos(phi);
  for (let i = 0; i <= pts; i++) {
    const f = i / pts;
    const th = -phi + 2 * phi * f;
    circleCurve.push({
      x: R * Math.sin(th),
      y: yCenter + R * Math.cos(th),
    });
    const px = -0.5 * b + b * f;
    parabolaCurve.push({
      x: px,
      y: hOpt * (1 - Math.pow((2 * px) / b, 2)),
    });
  }

  return {
    spanB: b,
    arcLengthL: L,
    validL,
    optimalRadiusM: R,
    centralAngleRad,
    optimalAreaM2,
    parabolaAreaM2,
    multiplierLambda,
    circleCurve,
    parabolaCurve,
  };
}

/**
 * Solves the suspended catenary y(x) = a * (cosh(x/a) - cosh(b/(2a))) anchored at (±b/2, 0)
 * of total cable length L > b, minimizing gravitational potential energy.
 */
export function solveCatenaryChain(params: {
  spanB: number;
  cableLengthL: number;
  linearDensityKgPerM?: number;
  g?: number;
}): CatenaryResult {
  const b = Math.max(1.0, params.spanB);
  const L = Math.max(b * 1.02, params.cableLengthL);
  const mu = params.linearDensityKgPerM ?? 1.0;
  const g = params.g ?? 9.81;

  // Solve 2 * a * sinh(b / (2a)) = L => let u = b / (2a) => sinh(u)/u = L / b
  const target = L / b;
  let u = Math.sqrt(Math.max(0.02, 6 * (target - 1)));
  for (let iter = 0; iter < 50; iter++) {
    const sh = Math.sinh(u);
    const ch = Math.cosh(u);
    const err = sh / u - target;
    if (Math.abs(err) < 1e-10) break;
    const dErr = (u * ch - sh) / (u * u);
    u = Math.max(0.02, u - err / dErr);
  }

  const a = b / (2 * u);
  const coshEnd = Math.cosh(u);
  const sagDepthM = a * (coshEnd - 1);

  // Gravitational potential energy relative to anchor height y = 0 (U < 0 for hanging below anchors)
  const potentialEnergyJ =
    mu * g * (a * (a * Math.sinh(u) * coshEnd + 0.5 * b) - a * coshEnd * L);

  // Matching-sag parabola y_p(x) = sagDepthM * ((2x/b)^2 - 1) for visual contrast
  const catenaryCurve: { x: number; y: number }[] = [];
  const parabolaCurve: { x: number; y: number }[] = [];
  const pts = 60;
  for (let i = 0; i <= pts; i++) {
    const x = -0.5 * b + (i / pts) * b;
    catenaryCurve.push({ x, y: a * (Math.cosh(x / a) - coshEnd) });
    parabolaCurve.push({ x, y: sagDepthM * (Math.pow((2 * x) / b, 2) - 1) });
  }

  return {
    spanB: b,
    cableLengthL: L,
    validL: L > b,
    catenaryParamA: a,
    sagDepthM,
    potentialEnergyJ,
    multiplierTensionRatio: a, // H / (mu * g) = a
    catenaryCurve,
    parabolaCurve,
  };
}

/**
 * Solves shortest Euclidean path from fixed origin (0, yStart) to movable endpoint on line y = m*x + c,
 * demonstrating the natural transversality boundary condition y' * m = -1 (orthogonal intersection).
 */
export function solveTransversalityLine(params: {
  yStartM: number;
  wallSlope: number;
  wallInterceptM: number;
  trialEndXM?: number;
}): TransversalityResult {
  const y0 = params.yStartM;
  const m = params.wallSlope;
  const c = params.wallInterceptM;
  // Orthogonal projection of (0, y0) onto m*x - y + c = 0:
  const denom = m * m + 1;
  const xOpt = (m * (y0 - c)) / denom;
  const yOpt = m * xOpt + c;
  const optimalLengthM = Math.hypot(xOpt, yOpt - y0);

  const xTrial = params.trialEndXM ?? xOpt + 1.2;
  const yTrial = m * xTrial + c;
  const trialLengthM = Math.hypot(xTrial, yTrial - y0);

  return {
    xEndM: xTrial,
    yStartM: y0,
    wallSlope: m,
    wallInterceptM: c,
    optimalEndX: xOpt,
    optimalEndY: yOpt,
    optimalLengthM,
    trialEndY: yTrial,
    trialLengthM,
    intersectionAngleDeg: 90,
  };
}

/**
 * Solves Euler-Lagrange dynamics of a bead sliding on a vertical circular hoop of radius R
 * spinning at angular speed omega around its vertical diameter:
 * L = 0.5*m*R^2*theta_dot^2 + 0.5*m*R^2*omega^2*sin^2(theta) + m*g*R*cos(theta).
 */
export function solveRotatingHoopLagrangian(params: {
  massKg: number;
  radiusM: number;
  omegaRadS: number;
  g?: number;
}): RotatingHoopResult {
  const m = Math.max(0.1, params.massKg);
  const R = Math.max(0.2, params.radiusM);
  const omega = Math.abs(params.omegaRadS);
  const g = params.g ?? 9.81;

  const criticalOmegaRadS = Math.sqrt(g / R);
  const isBifurcated = omega > criticalOmegaRadS;
  const eqAngleRad = isBifurcated ? Math.acos(Math.min(1, g / (omega * omega * R))) : 0;

  // Small-oscillation frequency about stable minimum:
  // If omega <= omega_c: Omega_theta = sqrt(g/R - omega^2)
  // If omega > omega_c: U_eff''(theta_0) / (m R^2) = omega^2 sin^2(theta_0)
  const smallOscFreqRadS = isBifurcated
    ? omega * Math.sin(eqAngleRad)
    : Math.sqrt(Math.max(0, g / R - omega * omega));

  const potentialCurve: { thetaDeg: number; uEffJ: number }[] = [];
  for (let deg = -110; deg <= 110; deg += 5) {
    const th = (deg * Math.PI) / 180;
    const uEff = -m * g * R * Math.cos(th) - 0.5 * m * omega * omega * R * R * Math.sin(th) ** 2;
    potentialCurve.push({ thetaDeg: deg, uEffJ: uEff });
  }

  return {
    massKg: m,
    radiusM: R,
    omegaRadS: omega,
    criticalOmegaRadS,
    isBifurcated,
    eqAngleDeg: (eqAngleRad * 180) / Math.PI,
    smallOscFreqRadS,
    potentialCurve,
  };
}
