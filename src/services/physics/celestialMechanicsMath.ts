export type NBodyPreset =
  | 'two-body-barycenter'
  | 'figure-eight-3body'
  | 'lagrange-triangle'
  | 'hierarchical-4body';

export interface NBodyInput {
  preset: NBodyPreset;
  massRatio: number; // scales secondary / perturber mass
  eccentricityFactor: number; // velocity scale perturbation around reference (0.65..1.35)
  totalTime: number;
  dt: number;
}

export interface NBodyBodyState {
  id: string;
  label: string;
  mass: number;
  color: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
  trail: Array<{ x: number; y: number }>;
}

export interface NBodyEnergySample {
  t: number;
  kinetic: number;
  potential: number;
  total: number;
  angularMomentum: number;
}

export interface NBodySimulationResult {
  bodies: NBodyBodyState[];
  history: NBodyEnergySample[];
  barycenterDrift: number;
  energyDriftPct: number;
  angMomentumDriftPct: number;
  initialTotalEnergy: number;
  initialAngularMomentum: number;
}

export type CR3BPTrajectoryPreset =
  | 'tadpole-l4'
  | 'horseshoe-orbit'
  | 'l1-gateway'
  | 'retrograde-halo';

export interface CR3BPInput {
  massParamMu: number; // mu = m2 / (m1 + m2), range 0.001..0.45
  jacobiC: number; // user-selected Jacobi constant C_J
  preset: CR3BPTrajectoryPreset;
  steps?: number;
}

export interface LagrangePointInfo {
  name: 'L1' | 'L2' | 'L3' | 'L4' | 'L5';
  x: number;
  y: number;
  jacobiC: number;
  residual: number;
  linearlyStable: boolean;
}

export interface CR3BPResult {
  mu: number;
  routhCriticalMu: number;
  primary1: { x: number; y: number; mass: number };
  primary2: { x: number; y: number; mass: number };
  lagrangePoints: LagrangePointInfo[];
  gridSize: number;
  gridMin: number;
  gridMax: number;
  twoOmegaGrid: number[]; // length gridSize * gridSize
  trajectory: Array<{ x: number; y: number; speed: number }>;
  trajectoryJacobiC: number;
  l4Stable: boolean;
}

export interface RocheTideInput {
  densityRatio: number; // rho_primary / rho_satellite (0.4..5.5)
  separationRp: number; // orbital distance d / R_p (1.15..4.5)
  loveNumberK2: number; // k2 tidal deformability (0.05..0.8)
  phaseLagDeg: number; // tidal lag angle delta in degrees (-18..+18)
  eccentricity: number; // 0..0.25 for tidal heating power
}

export interface RocheTideResult {
  rigidRocheRp: number;
  fluidRocheRp: number;
  ratioToFluid: number;
  ratioToRigid: number;
  status: 'Disrupted (< Rigid)' | 'Fluid Deformation Zone' | 'Cohesive (> Fluid)';
  bulgeAmplitude: number;
  tidalTorqueNormalized: number;
  migrationDirection: 'Outward (Super-synchronous)' | 'Synchronous Lock' | 'Inward Decay (Sub-synchronous)';
  tidalHeatingNormalized: number;
  heatingCurve: Array<{ rRp: number; power: number }>;
}

export type ResonanceRatio = '2:1' | '3:2' | '4:3' | '5:2';

export interface PerturbationResonanceInput {
  j2Coeff: number; // 0..0.015
  inclinationDeg: number; // 0..85 deg
  eccentricity0: number; // 0.02..0.65
  resonanceRatio: ResonanceRatio;
  resonanceDetuning: number; // normalized initial energy / separatrix parameter (-1.5..1.5)
  planetMassSumRatio: number; // (m1 + m2) / M_star in units of 1e-3 (0.05..8.0)
  semiMajorGapRatio: number; // (a2 - a1)/a1 override multiplier or natural resonance gap factor (0.5..1.8)
}

export interface PerturbationResonanceResult {
  nodalRate: number; // dOmega/dt
  apsidalRate: number; // domega/dt
  criticalInclinationDeg: number;
  kozaiActive: boolean;
  secularSeries: Array<{ t: number; ecc: number; incDeg: number; omegaDeg: number }>;
  resonancePhaseSeries: Array<{ t: number; phiDeg: number; phiDot: number }>;
  separatrixEnergyRatio: number;
  isLibrating: boolean;
  hillRadiusNorm: number;
  deltaAOverHill: number;
  gladmanThreshold: number;
  hillStable: boolean;
  outerSemiMajorA2: number;
}

const BODY_COLORS = ['#38bdf8', '#f59e0b', '#fb7185', '#a78bfa'];

function cloneNBodyAccelerations(
  bodies: Array<{ mass: number; x: number; y: number }>,
  softeningSq: number,
): Array<{ ax: number; ay: number }> {
  const n = bodies.length;
  const acc = bodies.map(() => ({ ax: 0, ay: 0 }));
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      const dx = bodies[j].x - bodies[i].x;
      const dy = bodies[j].y - bodies[i].y;
      const r2 = dx * dx + dy * dy + softeningSq;
      const invR3 = 1 / (r2 * Math.sqrt(r2));
      const fx = dx * invR3;
      const fy = dy * invR3;
      acc[i].ax += bodies[j].mass * fx;
      acc[i].ay += bodies[j].mass * fy;
      acc[j].ax -= bodies[i].mass * fx;
      acc[j].ay -= bodies[i].mass * fy;
    }
  }
  return acc;
}

function computeNBodyDiagnostics(
  bodies: Array<{ mass: number; x: number; y: number; vx: number; vy: number }>,
  softeningSq: number,
) {
  let kinetic = 0;
  let potential = 0;
  let angularMomentum = 0;
  let totalMass = 0;
  let comX = 0;
  let comY = 0;

  for (let i = 0; i < bodies.length; i++) {
    const b = bodies[i];
    kinetic += 0.5 * b.mass * (b.vx * b.vx + b.vy * b.vy);
    angularMomentum += b.mass * (b.x * b.vy - b.y * b.vx);
    totalMass += b.mass;
    comX += b.mass * b.x;
    comY += b.mass * b.y;
    for (let j = i + 1; j < bodies.length; j++) {
      const dx = bodies[j].x - b.x;
      const dy = bodies[j].y - b.y;
      const r = Math.sqrt(dx * dx + dy * dy + softeningSq);
      potential -= (b.mass * bodies[j].mass) / r;
    }
  }

  return {
    kinetic,
    potential,
    total: kinetic + potential,
    angularMomentum,
    comRadius: Math.hypot(comX / Math.max(1e-9, totalMass), comY / Math.max(1e-9, totalMass)),
  };
}

export function simulateNBodySystem(input: NBodyInput): NBodySimulationResult {
  const massRatio = Math.max(0.15, Math.min(2.0, input.massRatio));
  const eccFactor = Math.max(0.65, Math.min(1.35, input.eccentricityFactor));
  const totalTime = Math.max(2.0, Math.min(24.0, input.totalTime));
  const dt = Math.max(0.001, Math.min(0.02, input.dt));

  interface RawBody {
    id: string;
    label: string;
    mass: number;
    x: number;
    y: number;
    vx: number;
    vy: number;
  }

  let initial: RawBody[] = [];
  let softeningSq = 1e-6;

  if (input.preset === 'two-body-barycenter') {
    const m1 = 2.0;
    const m2 = 2.0 * massRatio;
    const M = m1 + m2;
    const sep = 1.6;
    const vCirc = Math.sqrt(M / sep) * eccFactor;
    initial = [
      {
        id: 'b1',
        label: 'Primary M₁',
        mass: m1,
        x: -(m2 / M) * sep,
        y: 0,
        vx: 0,
        vy: -(m2 / M) * vCirc,
      },
      {
        id: 'b2',
        label: 'Secondary M₂',
        mass: m2,
        x: (m1 / M) * sep,
        y: 0,
        vx: 0,
        vy: (m1 / M) * vCirc,
      },
    ];
  } else if (input.preset === 'figure-eight-3body') {
    // Chenciner-Montgomery 3-body choreography (perturbed slightly if massRatio != 1 or eccFactor != 1)
    const x1 = -0.97000436;
    const y1 = 0.24308753;
    const vx3 = -0.93240737 * eccFactor;
    const vy3 = -0.86473146 * eccFactor;
    const m1 = 1.0;
    const m2 = 1.0;
    const m3 = 0.8 + 0.2 * massRatio; // exact 1.0 when massRatio === 1
    initial = [
      { id: 'b1', label: 'Body 1', mass: m1, x: x1, y: y1, vx: -0.5 * vx3, vy: -0.5 * vy3 },
      { id: 'b2', label: 'Body 2', mass: m2, x: -x1, y: -y1, vx: -0.5 * vx3, vy: -0.5 * vy3 },
      { id: 'b3', label: 'Body 3', mass: m3, x: 0, y: 0, vx: vx3, vy: vy3 },
    ];
  } else if (input.preset === 'lagrange-triangle') {
    const R = 1.1;
    const m = 1.0;
    const mPert = Math.max(0.5, Math.min(1.5, 0.75 + 0.25 * massRatio));
    const omega = Math.sqrt((3 * m) / (Math.sqrt(3) * R * R * R)) * eccFactor;
    const angles = [0, (2 * Math.PI) / 3, (4 * Math.PI) / 3];
    const masses = [m, m, mPert];
    initial = angles.map((ang, idx) => ({
      id: `b${idx + 1}`,
      label: `Body ${idx + 1}`,
      mass: masses[idx],
      x: R * Math.cos(ang),
      y: R * Math.sin(ang),
      vx: -R * omega * Math.sin(ang),
      vy: R * omega * Math.cos(ang),
    }));
  } else {
    // Hierarchical 4-body: central tight binary + outer planet + fourth wide perturber
    softeningSq = 0.0025;
    const mA = 1.6;
    const mB = 0.7;
    const sepIn = 0.42;
    const mIn = mA + mB;
    const vIn = Math.sqrt(mIn / sepIn);
    const rOuter1 = 1.35;
    const vOuter1 = Math.sqrt(mIn / rOuter1) * eccFactor;
    const rOuter2 = 2.05;
    const m4 = 0.12 * massRatio;
    const vOuter2 = Math.sqrt(mIn / rOuter2);
    initial = [
      {
        id: 'b1',
        label: 'Star A',
        mass: mA,
        x: -(mB / mIn) * sepIn,
        y: 0,
        vx: 0,
        vy: -(mB / mIn) * vIn,
      },
      {
        id: 'b2',
        label: 'Star B',
        mass: mB,
        x: (mA / mIn) * sepIn,
        y: 0,
        vx: 0,
        vy: (mA / mIn) * vIn,
      },
      {
        id: 'b3',
        label: 'Planet C',
        mass: 0.08 * massRatio,
        x: 0,
        y: rOuter1,
        vx: -vOuter1,
        vy: 0,
      },
      {
        id: 'b4',
        label: 'Perturber D',
        mass: m4,
        x: -rOuter2,
        y: 0,
        vx: 0,
        vy: vOuter2,
      },
    ];
  }

  // Shift to exact center-of-mass position and zero total momentum
  let totalM = 0;
  let cmX = 0;
  let cmY = 0;
  let cmVx = 0;
  let cmVy = 0;
  for (const b of initial) {
    totalM += b.mass;
    cmX += b.mass * b.x;
    cmY += b.mass * b.y;
    cmVx += b.mass * b.vx;
    cmVy += b.mass * b.vy;
  }
  cmX /= totalM;
  cmY /= totalM;
  cmVx /= totalM;
  cmVy /= totalM;

  const bodies: NBodyBodyState[] = initial.map((b, i) => ({
    id: b.id,
    label: b.label,
    mass: b.mass,
    color: BODY_COLORS[i % BODY_COLORS.length],
    x: b.x - cmX,
    y: b.y - cmY,
    vx: b.vx - cmVx,
    vy: b.vy - cmVy,
    trail: [{ x: b.x - cmX, y: b.y - cmY }],
  }));

  const steps = Math.max(40, Math.round(totalTime / dt));
  const trailStride = Math.max(1, Math.floor(steps / 220));
  const historyStride = Math.max(1, Math.floor(steps / 110));

  let acc = cloneNBodyAccelerations(bodies, softeningSq);
  const diag0 = computeNBodyDiagnostics(bodies, softeningSq);
  const history: NBodyEnergySample[] = [
    {
      t: 0,
      kinetic: diag0.kinetic,
      potential: diag0.potential,
      total: diag0.total,
      angularMomentum: diag0.angularMomentum,
    },
  ];
  let maxEnergyDiff = 0;
  let maxLzDiff = 0;
  let maxBarycenterDrift = diag0.comRadius;

  for (let s = 1; s <= steps; s++) {
    for (let i = 0; i < bodies.length; i++) {
      bodies[i].vx += 0.5 * dt * acc[i].ax;
      bodies[i].vy += 0.5 * dt * acc[i].ay;
      bodies[i].x += dt * bodies[i].vx;
      bodies[i].y += dt * bodies[i].vy;
    }

    acc = cloneNBodyAccelerations(bodies, softeningSq);

    for (let i = 0; i < bodies.length; i++) {
      bodies[i].vx += 0.5 * dt * acc[i].ax;
      bodies[i].vy += 0.5 * dt * acc[i].ay;
    }

    if (s % trailStride === 0 || s === steps) {
      for (const b of bodies) b.trail.push({ x: b.x, y: b.y });
    }

    if (s % historyStride === 0 || s === steps) {
      const diag = computeNBodyDiagnostics(bodies, softeningSq);
      history.push({
        t: s * dt,
        kinetic: diag.kinetic,
        potential: diag.potential,
        total: diag.total,
        angularMomentum: diag.angularMomentum,
      });
      maxEnergyDiff = Math.max(maxEnergyDiff, Math.abs(diag.total - diag0.total));
      maxLzDiff = Math.max(maxLzDiff, Math.abs(diag.angularMomentum - diag0.angularMomentum));
      maxBarycenterDrift = Math.max(maxBarycenterDrift, diag.comRadius);
    }
  }

  return {
    bodies,
    history,
    barycenterDrift: maxBarycenterDrift,
    energyDriftPct: (maxEnergyDiff / Math.max(1e-6, Math.abs(diag0.total))) * 100,
    angMomentumDriftPct:
      Math.abs(diag0.angularMomentum) > 1e-4
        ? (maxLzDiff / Math.abs(diag0.angularMomentum)) * 100
        : maxLzDiff * 100,
    initialTotalEnergy: diag0.total,
    initialAngularMomentum: diag0.angularMomentum,
  };
}

export function cr3bpTwoOmega(x: number, y: number, mu: number): number {
  const r1 = Math.max(1e-4, Math.hypot(x + mu, y));
  const r2 = Math.max(1e-4, Math.hypot(x - (1 - mu), y));
  return x * x + y * y + (2 * (1 - mu)) / r1 + (2 * mu) / r2;
}

function cr3bpCollinearForce(x: number, mu: number): number {
  const dx1 = x + mu;
  const dx2 = x - (1 - mu);
  return x - ((1 - mu) * dx1) / Math.pow(Math.abs(dx1), 3) - (mu * dx2) / Math.pow(Math.abs(dx2), 3);
}

function solveBracketRoot(fn: (x: number) => number, low: number, high: number): number {
  let a = low;
  let b = high;
  let fa = fn(a);
  for (let i = 0; i < 65; i++) {
    const mid = 0.5 * (a + b);
    const fm = fn(mid);
    if (Math.abs(fm) < 1e-13 || b - a < 1e-13) return mid;
    if ((fa > 0 && fm > 0) || (fa < 0 && fm < 0)) {
      a = mid;
      fa = fm;
    } else {
      b = mid;
    }
  }
  return 0.5 * (a + b);
}

function cr3bpDerivatives(
  x: number,
  y: number,
  vx: number,
  vy: number,
  mu: number,
): [number, number, number, number] {
  const dx1 = x + mu;
  const dx2 = x - (1 - mu);
  const r1Sq = Math.max(1e-4, dx1 * dx1 + y * y);
  const r2Sq = Math.max(1e-4, dx2 * dx2 + y * y);
  const r1Cubed = r1Sq * Math.sqrt(r1Sq);
  const r2Cubed = r2Sq * Math.sqrt(r2Sq);
  const omegaX = x - ((1 - mu) * dx1) / r1Cubed - (mu * dx2) / r2Cubed;
  const omegaY = y - ((1 - mu) * y) / r1Cubed - (mu * y) / r2Cubed;
  // Equations of motion in synodic rotating frame:
  // x'' - 2 y' = dOmega/dx,  y'' + 2 x' = dOmega/dy
  const ax = 2 * vy + omegaX;
  const ay = -2 * vx + omegaY;
  return [vx, vy, ax, ay];
}

export function solveLagrangePointsAndHill(input: CR3BPInput): CR3BPResult {
  const mu = Math.max(0.001, Math.min(0.45, input.massParamMu));
  const routhCriticalMu = 0.5 * (1 - Math.sqrt(23 / 27)); // ~ 0.0385208965
  const l4Stable = mu < routhCriticalMu;

  const eps = 1e-4;
  const xL1 = solveBracketRoot((x) => cr3bpCollinearForce(x, mu), -mu + eps, 1 - mu - eps);
  const xL2 = solveBracketRoot((x) => cr3bpCollinearForce(x, mu), 1 - mu + eps, 2.5);
  const xL3 = solveBracketRoot((x) => cr3bpCollinearForce(x, mu), -2.5, -mu - eps);
  const xTri = 0.5 - mu;
  const yTri = Math.sqrt(3) * 0.5;

  const lagrangePoints: LagrangePointInfo[] = [
    {
      name: 'L1',
      x: xL1,
      y: 0,
      jacobiC: cr3bpTwoOmega(xL1, 0, mu),
      residual: Math.abs(cr3bpCollinearForce(xL1, mu)),
      linearlyStable: false,
    },
    {
      name: 'L2',
      x: xL2,
      y: 0,
      jacobiC: cr3bpTwoOmega(xL2, 0, mu),
      residual: Math.abs(cr3bpCollinearForce(xL2, mu)),
      linearlyStable: false,
    },
    {
      name: 'L3',
      x: xL3,
      y: 0,
      jacobiC: cr3bpTwoOmega(xL3, 0, mu),
      residual: Math.abs(cr3bpCollinearForce(xL3, mu)),
      linearlyStable: false,
    },
    {
      name: 'L4',
      x: xTri,
      y: yTri,
      jacobiC: cr3bpTwoOmega(xTri, yTri, mu),
      residual: 0,
      linearlyStable: l4Stable,
    },
    {
      name: 'L5',
      x: xTri,
      y: -yTri,
      jacobiC: cr3bpTwoOmega(xTri, -yTri, mu),
      residual: 0,
      linearlyStable: l4Stable,
    },
  ];

  const gridSize = 48;
  const gridMin = -1.65;
  const gridMax = 1.65;
  const twoOmegaGrid: number[] = new Array(gridSize * gridSize);
  for (let gy = 0; gy < gridSize; gy++) {
    const y = gridMin + ((gridMax - gridMin) * gy) / (gridSize - 1);
    for (let gx = 0; gx < gridSize; gx++) {
      const x = gridMin + ((gridMax - gridMin) * gx) / (gridSize - 1);
      twoOmegaGrid[gy * gridSize + gx] = cr3bpTwoOmega(x, y, mu);
    }
  }

  // Test particle initial condition matched to preset
  let x = xTri + 0.035;
  let y = yTri - 0.025;
  let vx = 0.02;
  let vy = -0.02;

  if (input.preset === 'tadpole-l4') {
    x = xTri + 0.045;
    y = yTri - 0.03;
    vx = -0.03;
    vy = 0.022;
  } else if (input.preset === 'horseshoe-orbit') {
    x = -1.01;
    y = 0.05;
    vx = 0.0;
    vy = 0.042;
  } else if (input.preset === 'l1-gateway') {
    x = xL1 + 0.022;
    y = 0.04;
    vx = 0.05;
    vy = -0.14;
  } else {
    // retrograde-halo around secondary m2
    x = 1 - mu + 0.14;
    y = 0;
    vx = 0;
    vy = Math.sqrt(mu / 0.14) - 0.14;
  }

  // If user jacobiC leaves positive kinetic margin at start, adjust speed magnitude smoothly
  const startTwoOmega = cr3bpTwoOmega(x, y, mu);
  const desiredV2 = Math.max(0.0004, startTwoOmega - input.jacobiC);
  const curV = Math.hypot(vx, vy);
  if (input.preset === 'l1-gateway' || input.preset === 'horseshoe-orbit') {
    const scale = Math.min(1.8, Math.max(0.5, Math.sqrt(desiredV2) / Math.max(1e-4, curV)));
    vx *= scale;
    vy *= scale;
  }

  const trajJacobiC = cr3bpTwoOmega(x, y, mu) - (vx * vx + vy * vy);
  const steps = Math.max(120, Math.min(720, input.steps ?? 420));
  const dt = 0.022;
  const trajectory: Array<{ x: number; y: number; speed: number }> = [
    { x, y, speed: Math.hypot(vx, vy) },
  ];

  for (let s = 0; s < steps; s++) {
    const k1 = cr3bpDerivatives(x, y, vx, vy, mu);
    const k2 = cr3bpDerivatives(
      x + 0.5 * dt * k1[0],
      y + 0.5 * dt * k1[1],
      vx + 0.5 * dt * k1[2],
      vy + 0.5 * dt * k1[3],
      mu,
    );
    const k3 = cr3bpDerivatives(
      x + 0.5 * dt * k2[0],
      y + 0.5 * dt * k2[1],
      vx + 0.5 * dt * k2[2],
      vy + 0.5 * dt * k2[3],
      mu,
    );
    const k4 = cr3bpDerivatives(
      x + dt * k3[0],
      y + dt * k3[1],
      vx + dt * k3[2],
      vy + dt * k3[3],
      mu,
    );
    x += (dt / 6) * (k1[0] + 2 * k2[0] + 2 * k3[0] + k4[0]);
    y += (dt / 6) * (k1[1] + 2 * k2[1] + 2 * k3[1] + k4[1]);
    vx += (dt / 6) * (k1[2] + 2 * k2[2] + 2 * k3[2] + k4[2]);
    vy += (dt / 6) * (k1[3] + 2 * k2[3] + 2 * k3[3] + k4[3]);

    if (!Number.isFinite(x) || !Number.isFinite(y) || Math.hypot(x, y) > 3.2) break;
    const d1 = Math.hypot(x + mu, y);
    const d2 = Math.hypot(x - (1 - mu), y);
    if (d1 < 0.035 || d2 < 0.025) break;

    if (s % 2 === 0 || s === steps - 1) {
      trajectory.push({ x, y, speed: Math.hypot(vx, vy) });
    }
  }

  return {
    mu,
    routhCriticalMu,
    primary1: { x: -mu, y: 0, mass: 1 - mu },
    primary2: { x: 1 - mu, y: 0, mass: mu },
    lagrangePoints,
    gridSize,
    gridMin,
    gridMax,
    twoOmegaGrid,
    trajectory,
    trajectoryJacobiC: trajJacobiC,
    l4Stable,
  };
}

export function evaluateRocheAndTides(input: RocheTideInput): RocheTideResult {
  const rhoRatio = Math.max(0.35, Math.min(6.0, input.densityRatio));
  const dRp = Math.max(1.1, Math.min(4.6, input.separationRp));
  const k2 = Math.max(0.02, Math.min(0.9, input.loveNumberK2));
  const deltaRad = (Math.max(-22, Math.min(22, input.phaseLagDeg)) * Math.PI) / 180;
  const ecc = Math.max(0.0, Math.min(0.28, input.eccentricity));

  const cbrtRho = Math.cbrt(rhoRatio);
  const rigidRocheRp = Math.cbrt(2) * cbrtRho; // ~ 1.2599 * (rho_p / rho_s)^(1/3)
  const fluidRocheRp = 2.44 * cbrtRho;

  const status: RocheTideResult['status'] =
    dRp < rigidRocheRp
      ? 'Disrupted (< Rigid)'
      : dRp < fluidRocheRp
        ? 'Fluid Deformation Zone'
        : 'Cohesive (> Fluid)';

  // Normalized tidal bulge amplitude & torque in dimensionless units
  const bulgeAmplitude = k2 * Math.pow(1.8 / dRp, 3);
  const tidalTorqueNormalized = k2 * Math.pow(2.0 / dRp, 6) * Math.sin(2 * deltaRad);
  const migrationDirection: RocheTideResult['migrationDirection'] =
    Math.abs(input.phaseLagDeg) < 0.4
      ? 'Synchronous Lock'
      : input.phaseLagDeg > 0
        ? 'Outward (Super-synchronous)'
        : 'Inward Decay (Sub-synchronous)';

  const calcHeating = (r: number) =>
    k2 * (ecc * ecc + 0.002) * Math.pow(2.2 / Math.max(1.05, r), 7.5);

  const heatingCurve: Array<{ rRp: number; power: number }> = [];
  for (let i = 0; i <= 60; i++) {
    const r = 1.15 + (i / 60) * 3.35;
    heatingCurve.push({ rRp: r, power: calcHeating(r) });
  }

  return {
    rigidRocheRp,
    fluidRocheRp,
    ratioToFluid: dRp / fluidRocheRp,
    ratioToRigid: dRp / rigidRocheRp,
    status,
    bulgeAmplitude,
    tidalTorqueNormalized,
    migrationDirection,
    tidalHeatingNormalized: calcHeating(dRp),
    heatingCurve,
  };
}

export function simulatePerturbationsAndResonance(
  input: PerturbationResonanceInput,
): PerturbationResonanceResult {
  const j2 = Math.max(0, Math.min(0.02, input.j2Coeff));
  const incDeg0 = Math.max(0.5, Math.min(85, input.inclinationDeg));
  const incRad0 = (incDeg0 * Math.PI) / 180;
  const ecc0 = Math.max(0.02, Math.min(0.68, input.eccentricity0));
  const a1 = 1.0;
  const rPlanet = 0.08; // scaled primary radius so J2 rates show crisp physical evolution
  const p = a1 * (1 - ecc0 * ecc0);
  const meanMotion = 1.0; // mu=1, a1=1

  const j2Factor = j2 * Math.pow(rPlanet / Math.max(0.15, p), 2);
  const nodalRate = -1.5 * meanMotion * j2Factor * Math.cos(incRad0) * 1e3; // scaled mrad/orbit
  const apsidalRate = 0.75 * meanMotion * j2Factor * (5 * Math.cos(incRad0) ** 2 - 1) * 1e3;
  const criticalInclinationDeg = (Math.acos(1 / Math.sqrt(5)) * 180) / Math.PI; // ~63.4349 deg

  // Kozai-Lidov threshold i_c = arccos(sqrt(3/5)) = 39.2315 deg
  const kozaiConstant = Math.sqrt(1 - ecc0 * ecc0) * Math.cos(incRad0);
  const kozaiActive = incDeg0 > 39.2315;

  const secularSeries: Array<{ t: number; ecc: number; incDeg: number; omegaDeg: number }> = [];
  const kozaiSpan = kozaiActive ? Math.min(0.28, 0.42 * Math.sin(incRad0) ** 2) : 0.035;
  for (let i = 0; i <= 80; i++) {
    const t = (i / 80) * 12;
    const ecc = Math.max(
      0.01,
      Math.min(0.88, ecc0 + kozaiSpan * (0.5 - 0.5 * Math.cos(0.95 * t))),
    );
    const cosInc = Math.max(0.05, Math.min(0.999, kozaiConstant / Math.sqrt(1 - ecc * ecc)));
    const incDeg = (Math.acos(cosInc) * 180) / Math.PI;
    const omegaDeg = ((apsidalRate * 8 * t) % 360 + 360) % 360;
    secularSeries.push({ t, ecc, incDeg, omegaDeg });
  }

  // Resonance pendulum: d^2(phi)/dt^2 = -omega_lib^2 * sin(phi)
  // Scaled units where omega_lib = 1.2, separatrix half-width phiDot_sep = 2 * omega_lib = 2.4
  const omegaLib = 1.2;
  const detuning = Math.max(-1.6, Math.min(1.6, input.resonanceDetuning));
  let phi = 0.15;
  let phiDot = 2.0 * omegaLib * detuning;
  const dt = 0.05;
  const resonancePhaseSeries: Array<{ t: number; phiDeg: number; phiDot: number }> = [];
  const pendEnergy = 0.5 * phiDot * phiDot + omegaLib * omegaLib * (1 - Math.cos(phi));
  const sepEnergy = 2 * omegaLib * omegaLib;
  const isLibrating = pendEnergy < sepEnergy;

  for (let i = 0; i <= 140; i++) {
    const t = i * dt;
    // Wrap phi to [-pi, pi] when plotting phase angle
    let wrapped = ((phi + Math.PI) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI) - Math.PI;
    if (i > 0 && Math.abs(wrapped - Math.PI) < 1e-6) wrapped = Math.PI;
    resonancePhaseSeries.push({ t, phiDeg: (wrapped * 180) / Math.PI, phiDot });

    const a0 = -omegaLib * omegaLib * Math.sin(phi);
    phi += phiDot * dt + 0.5 * a0 * dt * dt;
    const a1Next = -omegaLib * omegaLib * Math.sin(phi);
    phiDot += 0.5 * (a0 + a1Next) * dt;
  }

  const ratioMap: Record<ResonanceRatio, [number, number]> = {
    '2:1': [2, 1],
    '3:2': [3, 2],
    '4:3': [4, 3],
    '5:2': [5, 2],
  };
  const [pNum, qDen] = ratioMap[input.resonanceRatio];
  const naturalOuterA2 = Math.pow(pNum / qDen, 2 / 3);
  const outerSemiMajorA2 =
    1.0 + (naturalOuterA2 - 1.0) * Math.max(0.35, Math.min(2.0, input.semiMajorGapRatio));

  const muSum = Math.max(0.02, Math.min(12.0, input.planetMassSumRatio)) * 1e-3;
  const hillRadiusNorm = 0.5 * (1.0 + outerSemiMajorA2) * Math.cbrt(muSum / 3.0);
  const deltaAOverHill = (outerSemiMajorA2 - 1.0) / Math.max(1e-6, hillRadiusNorm);
  const gladmanThreshold = 2 * Math.sqrt(3);

  return {
    nodalRate,
    apsidalRate,
    criticalInclinationDeg,
    kozaiActive,
    secularSeries,
    resonancePhaseSeries,
    separatrixEnergyRatio: pendEnergy / sepEnergy,
    isLibrating,
    hillRadiusNorm,
    deltaAOverHill,
    gladmanThreshold,
    hillStable: deltaAOverHill >= gladmanThreshold,
    outerSemiMajorA2,
  };
}
