export type ActionModeKind = 'hamilton' | 'jacobi';

export interface ActionGeodesicInput {
  mode: ActionModeKind;
  perturbationEps: number; // Trial variation amplitude for Hamilton action
  energyE: number; // Constant total energy E for Jacobi–Maupertuis
  wellDepthV0: number; // Potential amplitude V(x,y) = -V0 * exp(-(x^2+y^2)/sigma^2)
  impactParam: number; // Initial vertical offset b in Jacobi scattering / bending
}

export interface ActionCurvePoint {
  eps: number;
  actionS: number;
}

export interface ActionTrajectoryPoint {
  t: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  refractiveIndex: number;
}

export interface ActionGeodesicResult {
  samples: ActionTrajectoryPoint[];
  trialSamples: { t: number; x: number; y: number }[];
  actionVsEps: ActionCurvePoint[];
  exactAction: number;
  trialAction: number;
  actionDelta: number;
  jacobiLength: number;
  maupertuisAction: number;
}

export type RouthianSystemKind = 'central-kepler' | 'spherical-pendulum';

export interface RouthianInput {
  system: RouthianSystemKind;
  conservedMomentumP: number; // Cyclic momentum p_theta or p_phi
  totalEnergy: number;
  q0: number; // Initial radial distance r0 or polar angle theta0
  mass: number;
  couplingK: number; // k in V=-k/r, or g in V=m g L (1-cos theta)
  totalTime: number;
}

export interface RouthianSample {
  t: number;
  q: number;
  qDot: number;
  psi: number;
  vEff: number;
  routhianR: number;
  xProj: number;
  yProj: number;
}

export interface RouthianProfilePoint {
  q: number;
  vEff: number;
}

export interface RouthianResult {
  samples: RouthianSample[];
  vEffCurve: RouthianProfilePoint[];
  qMinEq: number;
  vEffMin: number;
  qTurningMin: number;
  qTurningMax: number;
  cyclicFreqAvg: number;
}

export type SymplecticPoissonMode = 'symplectic-area' | 'lie-poisson-rb';

export interface SymplecticPoissonInput {
  mode: SymplecticPoissonMode;
  integrator: 'symplectic' | 'euler';
  dt: number;
  steps: number;
  nonlinearityAlpha: number; // Nonlinear anharmonicity for area shear
  inertiaI1: number;
  inertiaI2: number;
  inertiaI3: number;
  pi0: [number, number, number];
}

export interface PhasePatchVertex {
  q: number;
  p: number;
}

export interface LiePoissonSample {
  t: number;
  pi1: number;
  pi2: number;
  pi3: number;
  casimirC: number;
  energyH: number;
}

export interface SymplecticPoissonResult {
  initialPatch: PhasePatchVertex[];
  finalPatch: PhasePatchVertex[];
  areaRatio: number;
  energyDriftPct: number;
  lieSamples: LiePoissonSample[];
  casimirDriftPct: number;
  isIntermediateAxis: boolean;
}

export type ActionAnglePhaseMode = 'action-angle-torus' | 'geometric-phase';

export interface ActionAnglePhaseInput {
  mode: ActionAnglePhaseMode;
  omega1: number;
  omega2: number;
  actionI1: number;
  actionI2: number;
  colatitudeDeg: number; // Cone half-angle theta0 for spherical holonomy
  loopOmega: number; // Adiabatic transport frequency
  totalTime: number;
}

export interface TorusSample {
  t: number;
  theta1: number;
  theta2: number;
  xLissajous: number;
  yLissajous: number;
  torusX: number;
  torusY: number;
}

export interface GeometricPhaseSample {
  phi: number;
  holonomyDeg: number;
  vecX: number;
  vecY: number;
  vecZ: number;
}

export interface ActionAnglePhaseResult {
  torusSamples: TorusSample[];
  windingRatio: number;
  isCommensurate: boolean;
  solidAngleSr: number;
  holonomyDeg: number;
  phaseSamples: GeometricPhaseSample[];
}

export function evaluateHamiltonAndJacobiAction(
  input: ActionGeodesicInput,
): ActionGeodesicResult {
  const { perturbationEps, energyE, wellDepthV0, impactParam } = input;

  // 1. Hamilton's principle on 1D harmonic oscillator L = 1/2 m xdot^2 - 1/2 m w^2 x^2, t in [0, 1.8], x(0)=0, x(T)=1
  const T = 1.8;
  const omega = 1.4;
  const m = 1.0;
  const numSteps = 90;
  const dt = T / numSteps;

  const computeHamiltonAction = (eps: number): { S: number; pts: { t: number; x: number; y: number }[] } => {
    let S = 0;
    const pts: { t: number; x: number; y: number }[] = [];
    for (let i = 0; i <= numSteps; i++) {
      const t = i * dt;
      const xExact = Math.sin(omega * t) / Math.sin(omega * T);
      const xTrial = xExact + eps * Math.sin((Math.PI * t) / T);
      const vExact = (omega * Math.cos(omega * t)) / Math.sin(omega * T);
      const vTrial = vExact + eps * ((Math.PI / T) * Math.cos((Math.PI * t) / T));
      const L = 0.5 * m * vTrial * vTrial - 0.5 * m * omega * omega * xTrial * xTrial;
      const weight = i === 0 || i === numSteps ? 0.5 : 1.0;
      S += L * dt * weight;
      pts.push({ t, x: xTrial, y: xExact });
    }
    return { S, pts };
  };

  const exactRes = computeHamiltonAction(0);
  const trialRes = computeHamiltonAction(perturbationEps);
  const actionVsEps: ActionCurvePoint[] = [];
  for (let i = -16; i <= 16; i++) {
    const eps = i * 0.05;
    actionVsEps.push({
      eps,
      actionS: computeHamiltonAction(eps).S,
    });
  }

  // 2. Jacobi-Maupertuis 2D particle geodesic in Gaussian potential well V(r) = -V0 * exp(-r^2 / sigma^2)
  const sigma2 = 2.25;
  const safeE = Math.max(0.25, energyE);
  let qx = -4.2;
  let qy = impactParam;
  const v0 = Math.sqrt(Math.max(0.2, 2 * (safeE - (-wellDepthV0 * Math.exp(-(qx * qx + qy * qy) / sigma2)))));
  let vx = v0;
  let vy = 0;

  const accel = (x: number, y: number): [number, number] => {
    const r2 = x * x + y * y;
    const expTerm = Math.exp(-r2 / sigma2);
    // V(x,y) = -V0 * exp(-r^2/sigma2) => -grad V = -(2 V0 / sigma2) * exp(-r^2/sigma2) * (x, y)
    const factor = (-2 * wellDepthV0 * expTerm) / sigma2;
    return [factor * x, factor * y];
  };

  const jacobiDt = 0.035;
  const jacobiSteps = 175;
  const samples: ActionTrajectoryPoint[] = [];
  let jacobiLength = 0;
  let maupertuisAction = 0;

  for (let i = 0; i <= jacobiSteps; i++) {
    const t = i * jacobiDt;
    const Vxy = -wellDepthV0 * Math.exp(-(qx * qx + qy * qy) / sigma2);
    const kinetic = Math.max(0.05, safeE - Vxy);
    const nIdx = Math.sqrt(2 * m * kinetic);
    samples.push({ t, x: qx, y: qy, vx, vy, refractiveIndex: nIdx });

    if (i === jacobiSteps) break;
    // Velocity Verlet step
    const [ax1, ay1] = accel(qx, qy);
    const nx = qx + vx * jacobiDt + 0.5 * ax1 * jacobiDt * jacobiDt;
    const ny = qy + vy * jacobiDt + 0.5 * ay1 * jacobiDt * jacobiDt;
    const [ax2, ay2] = accel(nx, ny);
    const nvx = vx + 0.5 * (ax1 + ax2) * jacobiDt;
    const nvy = vy + 0.5 * (ay1 + ay2) * jacobiDt;

    const ds = Math.hypot(nx - qx, ny - qy);
    jacobiLength += nIdx * ds;
    maupertuisAction += m * Math.hypot(vx, vy) * ds;

    qx = nx;
    qy = ny;
    vx = nvx;
    vy = nvy;
    if (qx > 4.6 || Math.hypot(qx, qy) > 7.5) break;
  }

  return {
    samples,
    trialSamples: trialRes.pts,
    actionVsEps,
    exactAction: exactRes.S,
    trialAction: trialRes.S,
    actionDelta: trialRes.S - exactRes.S,
    jacobiLength,
    maupertuisAction,
  };
}

export function simulateRouthianReduction(input: RouthianInput): RouthianResult {
  const { system, conservedMomentumP, totalEnergy, q0, mass, couplingK, totalTime } = input;
  const safeM = Math.max(0.2, mass);
  const pPsi = conservedMomentumP;

  const vEffOf = (q: number): number => {
    if (system === 'central-kepler') {
      const safeR = Math.max(0.28, q);
      return -couplingK / safeR + (pPsi * pPsi) / (2 * safeM * safeR * safeR);
    }
    const safeTheta = Math.max(0.12, Math.min(Math.PI - 0.12, q));
    const sinT = Math.sin(safeTheta);
    const L = 1.0;
    return safeM * couplingK * L * (1 - Math.cos(safeTheta)) + (pPsi * pPsi) / (2 * safeM * L * L * sinT * sinT);
  };

  const dVEffDq = (q: number): number => {
    const h = 1e-4;
    return (vEffOf(q + h) - vEffOf(q - h)) / (2 * h);
  };

  // Profile curve & minimum
  const vEffCurve: RouthianProfilePoint[] = [];
  const qLo = system === 'central-kepler' ? 0.35 : 0.18;
  const qHi = system === 'central-kepler' ? 4.2 : Math.PI - 0.18;
  let qMinEq = qLo;
  let vEffMin = Infinity;

  const gridCount = 120;
  for (let i = 0; i <= gridCount; i++) {
    const q = qLo + (i / gridCount) * (qHi - qLo);
    const v = vEffOf(q);
    vEffCurve.push({ q, vEff: v });
    if (v < vEffMin) {
      vEffMin = v;
      qMinEq = q;
    }
  }

  // Turning points at clamped energy
  const E = Math.max(totalEnergy, vEffMin + 0.08);
  const clampedQ0 = Math.max(qLo + 0.05, Math.min(qHi - 0.05, q0));
  const vAtStart = vEffOf(clampedQ0);
  const initE = Math.max(E, vAtStart + 0.02);
  const inertiaQ = safeM; // L=1 for spherical pendulum, r^2 -> m for radial
  let q = clampedQ0;
  let qDot = Math.sqrt(Math.max(0, (2 * (initE - vAtStart)) / inertiaQ));
  let psi = 0;

  const steps = 260;
  const dt = totalTime / steps;
  const samples: RouthianSample[] = [];
  let qTurningMin = q;
  let qTurningMax = q;

  const psiDotOf = (qVal: number): number => {
    if (system === 'central-kepler') {
      const sr = Math.max(0.28, qVal);
      return pPsi / (safeM * sr * sr);
    }
    const st = Math.sin(Math.max(0.12, Math.min(Math.PI - 0.12, qVal)));
    return pPsi / (safeM * st * st);
  };

  for (let i = 0; i <= steps; i++) {
    const t = i * dt;
    const vE = vEffOf(q);
    // R = 1/2 m qdot^2 - V_eff(q)
    const routhianR = 0.5 * inertiaQ * qDot * qDot - vE;
    const radiusVis = system === 'central-kepler' ? q : Math.sin(q) * 2.2;
    samples.push({
      t,
      q,
      qDot,
      psi,
      vEff: vE,
      routhianR,
      xProj: radiusVis * Math.cos(psi),
      yProj: radiusVis * Math.sin(psi),
    });
    if (q < qTurningMin) qTurningMin = q;
    if (q > qTurningMax) qTurningMax = q;
    if (i === steps) break;

    // RK4 on reduced 1D Routhian coordinates + cyclic quadrature
    const rhs = (qq: number, qqDot: number): [number, number, number] => [
      qqDot,
      -dVEffDq(qq) / inertiaQ,
      psiDotOf(qq),
    ];

    const k1 = rhs(q, qDot);
    const k2 = rhs(q + 0.5 * dt * k1[0], qDot + 0.5 * dt * k1[1]);
    const k3 = rhs(q + 0.5 * dt * k2[0], qDot + 0.5 * dt * k2[1]);
    const k4 = rhs(q + dt * k3[0], qDot + dt * k3[1]);

    q += (dt / 6) * (k1[0] + 2 * k2[0] + 2 * k3[0] + k4[0]);
    qDot += (dt / 6) * (k1[1] + 2 * k2[1] + 2 * k3[1] + k4[1]);
    psi += (dt / 6) * (k1[2] + 2 * k2[2] + 2 * k3[2] + k4[2]);
    q = Math.max(qLo, Math.min(qHi, q));
  }

  return {
    samples,
    vEffCurve,
    qMinEq,
    vEffMin,
    qTurningMin,
    qTurningMax,
    cyclicFreqAvg: totalTime > 0 ? psi / totalTime : 0,
  };
}

function polygonArea(pts: PhasePatchVertex[]): number {
  let area = 0;
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i];
    const b = pts[(i + 1) % pts.length];
    area += a.q * b.p - b.q * a.p;
  }
  return Math.abs(area) * 0.5;
}

export function simulateSymplecticAndLiePoisson(
  input: SymplecticPoissonInput,
): SymplecticPoissonResult {
  const { integrator, dt, steps, nonlinearityAlpha, inertiaI1, inertiaI2, inertiaI3, pi0 } = input;

  // 1. Symplectic 2-form omega = dq ^ dp phase-patch evolution under H(q,p) = 1/2 p^2 + 1/2 q^2 + alpha/4 q^4
  const initialPatch: PhasePatchVertex[] = [];
  const patchVerts = 28;
  const cq = 1.0;
  const cp = 0.0;
  const rq = 0.35;
  const rp = 0.35;
  for (let i = 0; i < patchVerts; i++) {
    const a = (2 * Math.PI * i) / patchVerts;
    initialPatch.push({ q: cq + rq * Math.cos(a), p: cp + rp * Math.sin(a) });
  }
  const force = (q: number) => -(q + nonlinearityAlpha * q * q * q);
  const ham = (q: number, p: number) =>
    0.5 * p * p + 0.5 * q * q + 0.25 * nonlinearityAlpha * q * q * q * q;

  const evolvedPatch = initialPatch.map((pt) => {
    let q = pt.q;
    let p = pt.p;
    for (let s = 0; s < steps; s++) {
      if (integrator === 'symplectic') {
        // Störmer–Verlet (exact symplectic map)
        p += 0.5 * dt * force(q);
        q += dt * p;
        p += 0.5 * dt * force(q);
      } else {
        // Explicit Euler (non-symplectic: expands phase-space area & energy)
        const qNext = q + dt * p;
        const pNext = p + dt * force(q);
        q = qNext;
        p = pNext;
      }
    }
    return { q, p };
  });

  const area0 = polygonArea(initialPatch);
  const areaF = polygonArea(evolvedPatch);
  const areaRatio = area0 > 0 ? areaF / area0 : 1;

  const h0 = ham(initialPatch[0].q, initialPatch[0].p);
  const hF = ham(evolvedPatch[0].q, evolvedPatch[0].p);
  const energyDriftPct = h0 > 0 ? ((hF - h0) / h0) * 100 : 0;

  // 2. Lie-Poisson rigid body dynamics dPi/dt = Pi x (I^-1 Pi)
  const I1 = Math.max(0.2, inertiaI1);
  const I2 = Math.max(0.2, inertiaI2);
  const I3 = Math.max(0.2, inertiaI3);
  let p1 = pi0[0];
  let p2 = pi0[1];
  let p3 = pi0[2];

  const lieDt = Math.min(0.03, Math.max(0.008, dt * 0.25));
  const lieSteps = 220;
  const lieSamples: LiePoissonSample[] = [];
  const casimir0 = p1 * p1 + p2 * p2 + p3 * p3;
  let maxCasimirDrift = 0;

  const lpRhs = (x1: number, x2: number, x3: number): [number, number, number] => {
    const w1 = x1 / I1;
    const w2 = x2 / I2;
    const w3 = x3 / I3;
    // Pi x omega
    return [x2 * w3 - x3 * w2, x3 * w1 - x1 * w3, x1 * w2 - x2 * w1];
  };

  for (let i = 0; i <= lieSteps; i++) {
    const t = i * lieDt;
    const c = p1 * p1 + p2 * p2 + p3 * p3;
    const h = 0.5 * ((p1 * p1) / I1 + (p2 * p2) / I2 + (p3 * p3) / I3);
    const drift = casimir0 > 0 ? (Math.abs(c - casimir0) / casimir0) * 100 : 0;
    if (drift > maxCasimirDrift) maxCasimirDrift = drift;

    lieSamples.push({ t, pi1: p1, pi2: p2, pi3: p3, casimirC: c, energyH: h });
    if (i === lieSteps) break;

    const k1 = lpRhs(p1, p2, p3);
    const k2 = lpRhs(p1 + 0.5 * lieDt * k1[0], p2 + 0.5 * lieDt * k1[1], p3 + 0.5 * lieDt * k1[2]);
    const k3 = lpRhs(p1 + 0.5 * lieDt * k2[0], p2 + 0.5 * lieDt * k2[1], p3 + 0.5 * lieDt * k2[2]);
    const k4 = lpRhs(p1 + lieDt * k3[0], p2 + lieDt * k3[1], p3 + lieDt * k3[2]);
    p1 += (lieDt / 6) * (k1[0] + 2 * k2[0] + 2 * k3[0] + k4[0]);
    p2 += (lieDt / 6) * (k1[1] + 2 * k2[1] + 2 * k3[1] + k4[1]);
    p3 += (lieDt / 6) * (k1[2] + 2 * k2[2] + 2 * k3[2] + k4[2]);
  }

  // Check if dominant component lies on intermediate inertia axis
  const sortedI = [
    { val: I1, amp: Math.abs(pi0[0]) },
    { val: I2, amp: Math.abs(pi0[1]) },
    { val: I3, amp: Math.abs(pi0[2]) },
  ].sort((a, b) => a.val - b.val);
  const isIntermediateAxis = sortedI[1].amp >= sortedI[0].amp && sortedI[1].amp >= sortedI[2].amp;

  return {
    initialPatch,
    finalPatch: evolvedPatch,
    areaRatio,
    energyDriftPct,
    lieSamples,
    casimirDriftPct: maxCasimirDrift,
    isIntermediateAxis,
  };
}

export function simulateActionAngleAndPhase(
  input: ActionAnglePhaseInput,
): ActionAnglePhaseResult {
  const { omega1, omega2, actionI1, actionI2, colatitudeDeg, totalTime } = input;
  const r1 = Math.sqrt(Math.max(0.05, 2 * actionI1));
  const r2 = Math.sqrt(Math.max(0.05, 2 * actionI2));

  const torusSamples: TorusSample[] = [];
  const steps = 260;
  const dt = totalTime / steps;

  for (let i = 0; i <= steps; i++) {
    const t = i * dt;
    const th1 = omega1 * t;
    const th2 = omega2 * t;
    const majorR = 1.65;
    const minorR = 0.68;
    const projRadius = majorR + minorR * Math.cos(th2);
    torusSamples.push({
      t,
      theta1: th1 % (2 * Math.PI),
      theta2: th2 % (2 * Math.PI),
      xLissajous: r1 * Math.cos(th1),
      yLissajous: r2 * Math.sin(th2),
      torusX: projRadius * Math.cos(th1),
      torusY: projRadius * Math.sin(th1) * 0.42 - minorR * Math.sin(th2) * 0.85,
    });
  }

  const ratio = omega2 > 0 ? omega1 / omega2 : 1;
  // Detect simple small-integer commensurability p/q with q <= 8
  let isCommensurate = false;
  for (let q = 1; q <= 6; q++) {
    const p = Math.round(ratio * q);
    if (Math.abs(ratio - p / q) < 0.015) {
      isCommensurate = true;
      break;
    }
  }

  // Spherical parallel transport / Hannay–Foucault geometric phase on cone of half-angle theta0
  const thetaRad = (Math.max(5, Math.min(175, colatitudeDeg)) * Math.PI) / 180;
  const cosTh = Math.cos(thetaRad);
  const solidAngleSr = 2 * Math.PI * (1 - cosTh);
  const holonomyDeg = -solidAngleSr * (180 / Math.PI);

  const phaseSamples: GeometricPhaseSample[] = [];
  const loopSteps = 72;
  for (let i = 0; i <= loopSteps; i++) {
    const phi = (2 * Math.PI * i) / loopSteps;
    const holonomy = -phi * (1 - cosTh);
    // Tangent vector in local north-east frame rotated by holonomy
    const sinTh = Math.sin(thetaRad);
    const exX = -Math.sin(phi);
    const exY = Math.cos(phi);
    const ethX = cosTh * Math.cos(phi);
    const ethY = cosTh * Math.sin(phi);
    const ethZ = -sinTh;

    const vx = Math.cos(holonomy) * ethX + Math.sin(holonomy) * exX;
    const vy = Math.cos(holonomy) * ethY + Math.sin(holonomy) * exY;
    const vz = Math.cos(holonomy) * ethZ;

    phaseSamples.push({
      phi,
      holonomyDeg: holonomy * (180 / Math.PI),
      vecX: vx,
      vecY: vy,
      vecZ: vz,
    });
  }

  return {
    torusSamples,
    windingRatio: ratio,
    isCommensurate,
    solidAngleSr,
    holonomyDeg,
    phaseSamples,
  };
}
