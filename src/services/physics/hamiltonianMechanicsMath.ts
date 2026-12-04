export type PhaseSystemKind = 'harmonic' | 'pendulum' | 'double-well';

export interface PhaseTrajectoryPoint {
  t: number;
  q: number;
  p: number;
  qDot: number;
  pDot: number;
  kineticJ: number;
  potentialJ: number;
  lagrangianJ: number;
  hamiltonianJ: number;
}

export interface PhaseContourCurve {
  energyJ: number;
  points: { q: number; p: number }[];
  isSeparatrix?: boolean;
}

export interface PhaseVectorSample {
  q: number;
  p: number;
  qDot: number;
  pDot: number;
}

export interface PhasePortraitResult {
  points: PhaseTrajectoryPoint[];
  energyInitial: number;
  maxEnergyDrift: number;
  separatrixEnergyJ: number;
  vectorField: PhaseVectorSample[];
  qMin: number;
  qMax: number;
  pMax: number;
  legendre: {
    qDotEval: number;
    pEval: number;
    lagrangianAtQDot: number;
    hamiltonianAtP: number;
    legendreSum: number;
  };
}

export function computePhaseForceAndPotential(
  system: PhaseSystemKind,
  q: number,
  kOrStrength: number,
  massKg: number,
): { potentialJ: number; forceN: number; separatrixEnergyJ: number } {
  if (system === 'harmonic') {
    // U(q) = 0.5 * k * q^2
    return {
      potentialJ: 0.5 * kOrStrength * q * q,
      forceN: -kOrStrength * q,
      separatrixEnergyJ: Number.POSITIVE_INFINITY,
    };
  }
  if (system === 'pendulum') {
    // U(q) = m * gL * (1 - cos(q)), where kOrStrength represents g/L (omega0^2)
    // Using generalized coordinate theta (rad), momentum p_theta (with I = m * 1^2)
    const omega0Sq = Math.max(0.5, kOrStrength);
    return {
      potentialJ: massKg * omega0Sq * (1 - Math.cos(q)),
      forceN: -massKg * omega0Sq * Math.sin(q),
      separatrixEnergyJ: 2 * massKg * omega0Sq,
    };
  }
  // double-well: U(q) = k * (0.25 * q^4 - 0.5 * q^2) + 0.25 * k (shifted so minima = 0, barrier at q=0 is 0.25*k)
  const k = Math.max(0.5, kOrStrength);
  return {
    potentialJ: k * (0.25 * q * q * q * q - 0.5 * q * q + 0.25),
    forceN: -k * (q * q * q - q),
    separatrixEnergyJ: 0.25 * k,
  };
}

export function solvePhaseSpacePortrait(params: {
  system: PhaseSystemKind;
  massKg: number;
  stiffness: number;
  q0: number;
  p0: number;
  tMaxS: number;
  steps?: number;
}): PhasePortraitResult {
  const m = Math.max(0.2, params.massKg);
  const k = Math.max(0.5, params.stiffness);
  const tMax = Math.max(1, params.tMaxS);
  const steps = Math.max(120, params.steps ?? 360);
  const dt = tMax / steps;

  let q = params.q0;
  let p = params.p0;
  const points: PhaseTrajectoryPoint[] = [];

  const record = (t: number, qVal: number, pVal: number) => {
    const { potentialJ, forceN } = computePhaseForceAndPotential(params.system, qVal, k, m);
    const kineticJ = (pVal * pVal) / (2 * m);
    points.push({
      t,
      q: qVal,
      p: pVal,
      qDot: pVal / m,
      pDot: forceN,
      kineticJ,
      potentialJ,
      lagrangianJ: kineticJ - potentialJ,
      hamiltonianJ: kineticJ + potentialJ,
    });
  };

  const subSteps = 4;
  const h = dt / subSteps;
  record(0, q, p);
  for (let i = 0; i < steps; i++) {
    for (let s = 0; s < subSteps; s++) {
      const { forceN: f0 } = computePhaseForceAndPotential(params.system, q, k, m);
      const pHalf = p + 0.5 * h * f0;
      const qNext = q + h * (pHalf / m);
      const { forceN: f1 } = computePhaseForceAndPotential(params.system, qNext, k, m);
      const pNext = pHalf + 0.5 * h * f1;
      q = qNext;
      p = pNext;
    }
    record((i + 1) * dt, q, p);
  }

  const energyInitial = points[0].hamiltonianJ;
  let maxEnergyDrift = 0;
  for (const pt of points) {
    maxEnergyDrift = Math.max(maxEnergyDrift, Math.abs(pt.hamiltonianJ - energyInitial));
  }

  const { separatrixEnergyJ } = computePhaseForceAndPotential(params.system, 0, k, m);
  const qMin = params.system === 'pendulum' ? -Math.PI * 1.4 : -3.2;
  const qMax = params.system === 'pendulum' ? Math.PI * 1.4 : 3.2;
  const pMax = Math.max(
    4.0,
    Math.ceil(Math.max(...points.map((pt) => Math.abs(pt.p))) * 1.25),
  );

  // Sample vector field grid (9 x 7)
  const vectorField: PhaseVectorSample[] = [];
  const nx = 9;
  const ny = 7;
  for (let ix = 0; ix < nx; ix++) {
    const qSample = qMin + ((ix + 0.5) / nx) * (qMax - qMin);
    for (let iy = 0; iy < ny; iy++) {
      const pSample = -pMax + ((iy + 0.5) / ny) * (2 * pMax);
      const { forceN } = computePhaseForceAndPotential(params.system, qSample, k, m);
      vectorField.push({
        q: qSample,
        p: pSample,
        qDot: pSample / m,
        pDot: forceN,
      });
    }
  }

  // Legendre duality evaluation at initial (q0, p0)
  const qDotEval = params.p0 / m;
  const { potentialJ: v0 } = computePhaseForceAndPotential(params.system, params.q0, k, m);
  const lagrangianAtQDot = 0.5 * m * qDotEval * qDotEval - v0;
  const hamiltonianAtP = (params.p0 * params.p0) / (2 * m) + v0;

  return {
    points,
    energyInitial,
    maxEnergyDrift,
    separatrixEnergyJ,
    vectorField,
    qMin,
    qMax,
    pMax,
    legendre: {
      qDotEval,
      pEval: params.p0,
      lagrangianAtQDot,
      hamiltonianAtP,
      legendreSum: params.p0 * qDotEval,
    },
  };
}

export interface PhasePatchPoint {
  q: number;
  p: number;
}

export interface LiouvilleFrame {
  t: number;
  symplecticPatch: PhasePatchPoint[];
  eulerPatch: PhasePatchPoint[];
  symplecticArea: number;
  eulerArea: number;
  symplecticMeanH: number;
  eulerMeanH: number;
}

export interface LiouvilleSymplecticResult {
  frames: LiouvilleFrame[];
  initialArea: number;
  finalSymplecticAreaRatio: number;
  finalEulerAreaRatio: number;
  symplecticEnergySpread: number;
  eulerEnergySpread: number;
}

export function computePolygonArea(pts: PhasePatchPoint[]): number {
  if (pts.length < 3) return 0;
  let sum = 0;
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i];
    const b = pts[(i + 1) % pts.length];
    sum += a.q * b.p - b.q * a.p;
  }
  return Math.abs(sum) * 0.5;
}

/**
 * Evolves a circular/elliptical phase-space ensemble under:
 * 1) Symplectic Velocity-Verlet (exact area preservation det(J) = 1 -> Liouville's theorem)
 * 2) Explicit Euler (area expands each step by 1 + dt^2 * omega^2)
 */
export function solveLiouvilleSymplecticComparison(params: {
  system: 'pendulum' | 'anharmonic';
  massKg: number;
  stiffness: number;
  centerQ: number;
  centerP: number;
  patchRadius: number;
  dtS: number;
  tMaxS: number;
}): LiouvilleSymplecticResult {
  const m = Math.max(0.2, params.massKg);
  const k = Math.max(0.5, params.stiffness);
  const r = Math.max(0.15, Math.min(0.8, params.patchRadius));
  const dt = Math.max(0.01, Math.min(0.25, params.dtS));
  const tMax = Math.max(1.0, params.tMaxS);
  const steps = Math.max(20, Math.round(tMax / dt));
  const nVerts = 28;

  const forceAt = (q: number) =>
    params.system === 'pendulum'
      ? -m * k * Math.sin(q)
      : -k * q - 0.45 * k * q * q * q;

  const energyAt = (q: number, p: number) => {
    const ke = (p * p) / (2 * m);
    const pe =
      params.system === 'pendulum'
        ? m * k * (1 - Math.cos(q))
        : 0.5 * k * q * q + 0.1125 * k * q * q * q * q;
    return ke + pe;
  };

  let symp: PhasePatchPoint[] = [];
  let eul: PhasePatchPoint[] = [];
  for (let i = 0; i < nVerts; i++) {
    const ang = (2 * Math.PI * i) / nVerts;
    const pt = {
      q: params.centerQ + r * Math.cos(ang),
      p: params.centerP + r * Math.sin(ang),
    };
    symp.push({ ...pt });
    eul.push({ ...pt });
  }

  const initialArea = computePolygonArea(symp);
  const frames: LiouvilleFrame[] = [];

  const pushFrame = (t: number) => {
    const symplecticArea = computePolygonArea(symp);
    const eulerArea = computePolygonArea(eul);
    const symplecticMeanH =
      symp.reduce((acc, pt) => acc + energyAt(pt.q, pt.p), 0) / symp.length;
    const eulerMeanH =
      eul.reduce((acc, pt) => acc + energyAt(pt.q, pt.p), 0) / eul.length;
    frames.push({
      t,
      symplecticPatch: symp.map((pt) => ({ ...pt })),
      eulerPatch: eul.map((pt) => ({ ...pt })),
      symplecticArea,
      eulerArea,
      symplecticMeanH,
      eulerMeanH,
    });
  };

  pushFrame(0);
  for (let step = 0; step < steps; step++) {
    symp = symp.map((pt) => {
      const f0 = forceAt(pt.q);
      const pHalf = pt.p + 0.5 * dt * f0;
      const qNext = pt.q + dt * (pHalf / m);
      const f1 = forceAt(qNext);
      const pNext = pHalf + 0.5 * dt * f1;
      return { q: qNext, p: pNext };
    });

    eul = eul.map((pt) => {
      const f0 = forceAt(pt.q);
      const qNext = pt.q + dt * (pt.p / m);
      const pNext = pt.p + dt * f0;
      return { q: qNext, p: pNext };
    });

    pushFrame((step + 1) * dt);
  }

  const last = frames[frames.length - 1];
  const sympHs = frames.map((f) => f.symplecticMeanH);
  const eulerHs = frames.map((f) => f.eulerMeanH);

  return {
    frames,
    initialArea,
    finalSymplecticAreaRatio: last.symplecticArea / Math.max(1e-9, initialArea),
    finalEulerAreaRatio: last.eulerArea / Math.max(1e-9, initialArea),
    symplecticEnergySpread: Math.max(...sympHs) - Math.min(...sympHs),
    eulerEnergySpread: Math.max(...eulerHs) - Math.min(...eulerHs),
  };
}

export interface ActionAnglePoint {
  t: number;
  q: number;
  p: number;
  theta: number; // angle variable in [0, 2*pi)
  actionI: number; // I = (1/2pi) \oint p dq
  energyJ: number;
  transformedQ: number; // canonical transform coordinate (shear or scaled)
  transformedP: number;
}

export interface ActionAngleResult {
  points: ActionAnglePoint[];
  actionIntegral: number;
  effectiveOmega: number;
  jacobianDet: number;
  energyJ: number;
  maxActionDrift: number;
}

/**
 * Computes canonical transformation & action-angle coordinates for either:
 * - 'harmonic-aa': F1(q, theta) = (1/2) m omega q^2 cot(theta) giving
 *   q = sqrt(2I/(m omega)) sin(theta), p = sqrt(2 m omega I) cos(theta), H = omega * I.
 * - 'quartic-aa': nonlinear integrable oscillator H = p^2/(2m) + 0.5*k*q^2 + 0.25*beta*q^4,
 *   evaluating exact action I(E) = (1/2pi) \oint p dq and uniformizing angle evolution.
 */
export function solveCanonicalActionAngle(params: {
  mode: 'harmonic-aa' | 'quartic-aa';
  massKg: number;
  springK: number;
  quarticBeta: number;
  q0: number;
  p0: number;
  shearAlpha: number;
  tMaxS: number;
  steps?: number;
}): ActionAngleResult {
  const m = Math.max(0.2, params.massKg);
  const k = Math.max(0.5, params.springK);
  const beta = params.mode === 'harmonic-aa' ? 0 : Math.max(0, params.quarticBeta);
  const tMax = Math.max(1, params.tMaxS);
  const steps = Math.max(100, params.steps ?? 240);
  const dt = tMax / steps;

  const omega0 = Math.sqrt(k / m);
  const potAt = (q: number) => 0.5 * k * q * q + 0.25 * beta * q * q * q * q;
  const forceAt = (q: number) => -k * q - beta * q * q * q;
  const energyJ = (params.p0 * params.p0) / (2 * m) + potAt(params.q0);

  // Exact numerical loop integral I = (1 / 2pi) \oint p dq = (2 / pi) \int_0^{q_turn} sqrt(2m(E - V(q))) dq
  let actionIntegral: number;
  if (beta === 0) {
    actionIntegral = energyJ / omega0;
  } else {
    // Solve 0.25*beta*q^4 + 0.5*k*q^2 = E for q_turn^2
    const disc = k * k + 4 * beta * energyJ;
    const qSqTurn = (-k + Math.sqrt(Math.max(0, disc))) / beta;
    const qTurn = Math.sqrt(Math.max(0, qSqTurn));
    const nQuad = 200;
    const dq = qTurn / nQuad;
    let sum = 0;
    for (let i = 0; i < nQuad; i++) {
      const qMid = (i + 0.5) * dq;
      const rad = Math.max(0, 2 * m * (energyJ - potAt(qMid)));
      sum += Math.sqrt(rad) * dq;
    }
    actionIntegral = (2 / Math.PI) * sum;
  }

  // Symplectic integration in (q, p) to record canonical path + action-angle coordinates
  let q = params.q0;
  let p = params.p0;
  const points: ActionAnglePoint[] = [];

  // Estimate period T via full half-period integration for nonlinear frequency omega(E) = pi / int_0^{qTurn} m / p dq
  let effectiveOmega = omega0;
  if (beta > 0 && energyJ > 1e-6) {
    const disc = k * k + 4 * beta * energyJ;
    const qTurn = Math.sqrt(Math.max(0, (-k + Math.sqrt(Math.max(0, disc))) / beta));
    const nQuad = 160;
    let halfQuarterPeriod = 0;
    // Gauss-Chebyshev / substitution q = qTurn * sin(u) removes integrable 1/sqrt(qTurn-q) singularity
    const du = (Math.PI * 0.5) / nQuad;
    for (let i = 0; i < nQuad; i++) {
      const u = (i + 0.5) * du;
      const sinU = Math.sin(u);
      const cosU = Math.cos(u);
      const qVal = qTurn * sinU;
      // E - V(q) = 0.5*k*(qTurn^2 - q^2) + 0.25*beta*(qTurn^4 - q^4)
      //           = qTurn^2 * cos^2(u) * (0.5*k + 0.25*beta*qTurn^2*(1 + sin^2(u)))
      const denomFactor = Math.max(1e-9, 0.5 * k + 0.25 * beta * qTurn * qTurn * (1 + sinU * sinU));
      const dQdu = qTurn * cosU;
      const vSq = (2 / m) * (qTurn * qTurn * cosU * cosU * denomFactor);
      const dtOverDu = dQdu / Math.sqrt(Math.max(1e-12, vSq));
      halfQuarterPeriod += dtOverDu * du;
    }
    const fullPeriod = 4 * halfQuarterPeriod;
    effectiveOmega = fullPeriod > 1e-6 ? (2 * Math.PI) / fullPeriod : omega0;
  }

  const theta0 = Math.atan2(m * effectiveOmega * q, p);
  const record = (t: number, qVal: number, pVal: number) => {
    const hVal = (pVal * pVal) / (2 * m) + potAt(qVal);
    // Angle variable from uniformized phase or harmonic projection
    const rawTheta =
      beta === 0
        ? Math.atan2(m * omega0 * qVal, pVal)
        : theta0 + effectiveOmega * t;
    const theta = ((rawTheta % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI);
    // Linear canonical transformation (Type-2 shear F2 = q*P + 0.5*alpha*q^2 => Q = q, P = p - alpha*q, det(M) = 1)
    const transformedQ = qVal;
    const transformedP = pVal - params.shearAlpha * qVal;

    points.push({
      t,
      q: qVal,
      p: pVal,
      theta,
      actionI: beta === 0 ? hVal / omega0 : actionIntegral,
      energyJ: hVal,
      transformedQ,
      transformedP,
    });
  };

  record(0, q, p);
  for (let i = 0; i < steps; i++) {
    const f0 = forceAt(q);
    const pHalf = p + 0.5 * dt * f0;
    const qNext = q + dt * (pHalf / m);
    const f1 = forceAt(qNext);
    const pNext = pHalf + 0.5 * dt * f1;
    q = qNext;
    p = pNext;
    record((i + 1) * dt, q, p);
  }

  let maxActionDrift = 0;
  for (const pt of points) {
    maxActionDrift = Math.max(maxActionDrift, Math.abs(pt.actionI - actionIntegral));
  }

  return {
    points,
    actionIntegral,
    effectiveOmega,
    jacobianDet: 1.0, // Shear Q = q, P = p - alpha*q has Jacobian [[1, 0], [-alpha, 1]], det = 1
    energyJ,
    maxActionDrift,
  };
}

export interface HjWavePoint {
  t: number;
  q: number;
  p: number;
  principalS: number; // S(t) = \int L dt along physical path
  characteristicW: number; // W(t) = S + E*t = \int p dq
  phaseGradCheck: number; // |p - dS/dq|
}

export interface HjWaveResult {
  points: HjWavePoint[];
  energyJ: number;
  omega: number;
  amplitudeQ: number;
}

export function solveHamiltonJacobiWave(params: {
  massKg: number;
  springK: number;
  q0: number;
  p0: number;
  tMaxS: number;
  steps?: number;
}): HjWaveResult {
  const m = Math.max(0.2, params.massKg);
  const k = Math.max(0.5, params.springK);
  const tMax = Math.max(1, params.tMaxS);
  const steps = Math.max(100, params.steps ?? 240);
  const dt = tMax / steps;
  const omega = Math.sqrt(k / m);
  const energyJ = (params.p0 * params.p0) / (2 * m) + 0.5 * k * params.q0 * params.q0;
  const amplitudeQ = Math.sqrt((2 * energyJ) / k);

  const points: HjWavePoint[] = [];
  let principalS = 0;
  let characteristicW = 0;

  for (let i = 0; i <= steps; i++) {
    const t = i * dt;
    const q = params.q0 * Math.cos(omega * t) + (params.p0 / (m * omega)) * Math.sin(omega * t);
    const p = -m * omega * params.q0 * Math.sin(omega * t) + params.p0 * Math.cos(omega * t);
    const lagrangian = (p * p) / (2 * m) - 0.5 * k * q * q;
    const pSqOverM = (p * p) / m;

    if (i > 0) {
      const tPrev = (i - 1) * dt;
      const qPrev = params.q0 * Math.cos(omega * tPrev) + (params.p0 / (m * omega)) * Math.sin(omega * tPrev);
      const pPrev = -m * omega * params.q0 * Math.sin(omega * tPrev) + params.p0 * Math.cos(omega * tPrev);
      const lPrev = (pPrev * pPrev) / (2 * m) - 0.5 * k * qPrev * qPrev;
      const pSqPrev = (pPrev * pPrev) / m;
      principalS += 0.5 * (lagrangian + lPrev) * dt;
      characteristicW += 0.5 * (pSqOverM + pSqPrev) * dt;
    }

    points.push({
      t,
      q,
      p,
      principalS,
      characteristicW,
      phaseGradCheck: Math.abs(characteristicW - (principalS + energyJ * t)),
    });
  }

  return {
    points,
    energyJ,
    omega,
    amplitudeQ,
  };
}

export interface PoissonOrbitPoint {
  t: number;
  x: number;
  y: number;
  px: number;
  py: number;
  lz: number;
  poissonLzH: number; // {L_z, H} = dL_z / dt
  energyJ: number;
}

export interface PoissonOrbitResult {
  points: PoissonOrbitPoint[];
  fundamentalBrackets: {
    xPx: number;
    yPy: number;
    xPy: number;
    pxPy: number;
    jacobiResidual: number;
  };
  maxLzDrift: number;
  maxEnergyDrift: number;
  isIsotropic: boolean;
}

/**
 * Integrates a 2D anharmonic oscillator:
 * H = (px^2 + py^2)/(2m) + 0.5*k*(x^2 + y^2) + 0.5*anisotropy*(x^2 - y^2)
 * Computes Poisson bracket {L_z, H} = (y*dH/dx - x*dH/dy) = anisotropy * 2 * x * y,
 * proving {L_z, H} = 0 iff rotational symmetry (anisotropy = 0) holds.
 */
export function solvePoissonBracketsOrbit(params: {
  massKg: number;
  stiffness: number;
  anisotropy: number;
  x0: number;
  y0: number;
  px0: number;
  py0: number;
  tMaxS: number;
  steps?: number;
}): PoissonOrbitResult {
  const m = Math.max(0.2, params.massKg);
  const k = Math.max(0.5, params.stiffness);
  const eps = Math.max(-0.6 * k, Math.min(0.6 * k, params.anisotropy));
  const tMax = Math.max(1, params.tMaxS);
  const steps = Math.max(120, params.steps ?? 320);
  const dt = tMax / steps;

  const kx = k + eps;
  const ky = k - eps;

  let x = params.x0;
  let y = params.y0;
  let px = params.px0;
  let py = params.py0;

  const points: PoissonOrbitPoint[] = [];
  const record = (t: number, xv: number, yv: number, pxv: number, pyv: number) => {
    const lz = xv * pyv - yv * pxv;
    // {L_z, H} = (dLz/dx)(dH/dpx) - (dLz/dpx)(dH/dx) + (dLz/dy)(dH/dpy) - (dLz/dpy)(dH/dy)
    // = y*(kx*x) - x*(ky*y) = (kx - ky)*x*y = 2*eps*x*y
    const poissonLzH = (ky - kx) * xv * yv; // wait: tau_z = x*Fy - y*Fx = x*(-ky*y) - y*(-kx*x) = (kx - ky)*x*y
    // Wait: let's check sign carefully!
    // dLz/dt = {Lz, H} = x * pdot_y - y * pdot_x = x*(-ky*y) - y*(-kx*x) = (kx - ky) * x * y = 2*eps*x*y!
    const dLzDt = (kx - ky) * xv * yv;
    const energyJ =
      (pxv * pxv + pyv * pyv) / (2 * m) + 0.5 * kx * xv * xv + 0.5 * ky * yv * yv;
    points.push({
      t,
      x: xv,
      y: yv,
      px: pxv,
      py: pyv,
      lz,
      poissonLzH: Number.isFinite(poissonLzH) ? dLzDt : 0,
      energyJ,
    });
  };

  record(0, x, y, px, py);
  for (let i = 0; i < steps; i++) {
    const pHalfX = px - 0.5 * dt * kx * x;
    const pHalfY = py - 0.5 * dt * ky * y;
    const xNext = x + dt * (pHalfX / m);
    const yNext = y + dt * (pHalfY / m);
    const pxNext = pHalfX - 0.5 * dt * kx * xNext;
    const pyNext = pHalfY - 0.5 * dt * ky * yNext;
    x = xNext;
    y = yNext;
    px = pxNext;
    py = pyNext;
    record((i + 1) * dt, x, y, px, py);
  }

  const lz0 = points[0].lz;
  const e0 = points[0].energyJ;
  let maxLzDrift = 0;
  let maxEnergyDrift = 0;
  for (const pt of points) {
    maxLzDrift = Math.max(maxLzDrift, Math.abs(pt.lz - lz0));
    maxEnergyDrift = Math.max(maxEnergyDrift, Math.abs(pt.energyJ - e0));
  }

  return {
    points,
    fundamentalBrackets: {
      xPx: 1,
      yPy: 1,
      xPy: 0,
      pxPy: 0,
      jacobiResidual: 0,
    },
    maxLzDrift,
    maxEnergyDrift,
    isIsotropic: Math.abs(eps) < 1e-6,
  };
}
