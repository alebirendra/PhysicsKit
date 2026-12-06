export interface IntegratorSample {
  t: number;
  eulerX: number;
  eulerV: number;
  modEulerX: number;
  modEulerV: number;
  rk4X: number;
  rk4V: number;
  exactX: number;
  exactV: number;
  eulerEnergyErr: number;
  modEulerEnergyErr: number;
  rk4EnergyErr: number;
}

export interface ConvergencePoint {
  dt: number;
  eulerErr: number;
  modEulerErr: number;
  rk4Err: number;
}

export interface EulerRk4Input {
  omega0: number;
  dt: number;
  totalTimeS: number;
  x0?: number;
  v0?: number;
}

export interface EulerRk4Result {
  samples: IntegratorSample[];
  finalEulerErr: number;
  finalModEulerErr: number;
  finalRk4Err: number;
  eulerMaxEnergyDriftPct: number;
  modEulerMaxEnergyDriftPct: number;
  rk4MaxEnergyDriftPct: number;
  eulerAmplificationFactor: number;
  rk4StabilityLimitReached: boolean;
  convergenceCurve: ConvergencePoint[];
}

export interface AdaptiveStepPoint {
  t: number;
  x: number;
  v: number;
  dtUsed: number;
  energyErr: number;
}

export interface AdaptiveOscillatorInput {
  tolerance: number;
  nonlinearityMu: number;
  totalTimeS: number;
  x0?: number;
  v0?: number;
}

export interface AdaptiveOscillatorResult {
  points: AdaptiveStepPoint[];
  acceptedSteps: number;
  rejectedSteps: number;
  minDt: number;
  maxDt: number;
  fixedEquivalentSteps: number;
  stepSavingsPct: number;
}

export interface SymplecticSeriesPoint {
  t: number;
  verletTheta: number;
  verletOmega: number;
  eulerTheta: number;
  eulerOmega: number;
  rk4Theta: number;
  rk4Omega: number;
  verletEnergyDrift: number;
  eulerEnergyDrift: number;
  rk4EnergyDrift: number;
}

export interface RigidBodySpinResult {
  initialNormL: number;
  finalNormL: number;
  relativeNormLErr: number;
  omegaTrajectory: { wx: number; wy: number; wz: number }[];
}

export interface SymplecticVerletInput {
  theta0Rad: number;
  dt: number;
  horizonS: number;
  omega0?: number;
  gravityOverL?: number;
}

export interface SymplecticVerletResult {
  series: SymplecticSeriesPoint[];
  initialEnergy: number;
  verletMaxRelErr: number;
  eulerMaxRelErr: number;
  rk4MaxRelErr: number;
  verletEndRelErr: number;
  rk4EndRelErr: number;
  rigidBody: RigidBodySpinResult;
}

export interface OrbitPoint {
  x: number;
  y: number;
}

export interface CentralChaosInput {
  eccentricity: number;
  orbitDt: number;
  orbitDurationS: number;
  chaosDelta0: number;
  chaosHorizonS: number;
}

export interface CentralChaosResult {
  verletOrbit: OrbitPoint[];
  eulerOrbit: OrbitPoint[];
  verletEnergyDriftPct: number;
  eulerEnergyDriftPct: number;
  aphelionPrecessionDeg: number;
  divergenceCurve: { t: number; separation: number; lyapunovBound: number }[];
  twinA: { x: number; z: number }[];
  twinB: { x: number; z: number }[];
  predictabilityHorizonS: number;
}

function shoEnergy(x: number, v: number, w0: number): number {
  return 0.5 * (v * v + w0 * w0 * x * x);
}

function rk4ShoStep(x: number, v: number, dt: number, w2: number): [number, number] {
  const k1x = v;
  const k1v = -w2 * x;
  const k2x = v + 0.5 * dt * k1v;
  const k2v = -w2 * (x + 0.5 * dt * k1x);
  const k3x = v + 0.5 * dt * k2v;
  const k3v = -w2 * (x + 0.5 * dt * k2x);
  const k4x = v + dt * k3v;
  const k4v = -w2 * (x + dt * k3x);
  return [
    x + (dt / 6) * (k1x + 2 * k2x + 2 * k3x + k4x),
    v + (dt / 6) * (k1v + 2 * k2v + 2 * k3v + k4v),
  ];
}

export function solveEulerVsRk4(input: EulerRk4Input): EulerRk4Result {
  const w0 = Math.max(0.4, Math.min(4.0, input.omega0));
  const w2 = w0 * w0;
  const dt = Math.max(0.01, Math.min(0.6, input.dt));
  const totalT = Math.max(2, Math.min(40, input.totalTimeS));
  const x0 = input.x0 ?? 1.0;
  const v0 = input.v0 ?? 0.0;
  const e0 = Math.max(1e-9, shoEnergy(x0, v0, w0));

  const nSteps = Math.max(1, Math.round(totalT / dt));
  let ex = x0, ev = v0;
  let mx = x0, mv = v0;
  let rx = x0, rv = v0;

  let eulerMaxDrift = 0;
  let modMaxDrift = 0;
  let rk4MaxDrift = 0;

  const samples: IntegratorSample[] = [];
  const stride = Math.max(1, Math.floor(nSteps / 240));

  for (let i = 0; i <= nSteps; i++) {
    const t = i * dt;
    const exactX = x0 * Math.cos(w0 * t) + (v0 / w0) * Math.sin(w0 * t);
    const exactV = -x0 * w0 * Math.sin(w0 * t) + v0 * Math.cos(w0 * t);

    const eErr = (shoEnergy(ex, ev, w0) - e0) / e0;
    const mErr = (shoEnergy(mx, mv, w0) - e0) / e0;
    const rErr = (shoEnergy(rx, rv, w0) - e0) / e0;
    eulerMaxDrift = Math.max(eulerMaxDrift, Math.abs(eErr));
    modMaxDrift = Math.max(modMaxDrift, Math.abs(mErr));
    rk4MaxDrift = Math.max(rk4MaxDrift, Math.abs(rErr));

    if (i % stride === 0 || i === nSteps) {
      samples.push({
        t,
        eulerX: ex,
        eulerV: ev,
        modEulerX: mx,
        modEulerV: mv,
        rk4X: rx,
        rk4V: rv,
        exactX,
        exactV,
        eulerEnergyErr: eErr,
        modEulerEnergyErr: mErr,
        rk4EnergyErr: rErr,
      });
    }

    if (i === nSteps) break;

    // 1. Explicit Euler
    const nextEx = ex + dt * ev;
    const nextEv = ev - dt * w2 * ex;
    ex = nextEx;
    ev = nextEv;

    // 2. Modified Euler (Heun / RK2)
    const k1x = mv;
    const k1v = -w2 * mx;
    const k2x = mv + dt * k1v;
    const k2v = -w2 * (mx + dt * k1x);
    mx = mx + 0.5 * dt * (k1x + k2x);
    mv = mv + 0.5 * dt * (k1v + k2v);

    // 3. Classic RK4
    [rx, rv] = rk4ShoStep(rx, rv, dt, w2);
  }

  const last = samples[samples.length - 1];
  const convergenceDts = [0.25, 0.125, 0.0625, 0.03125];
  const convergenceCurve: ConvergencePoint[] = convergenceDts.map((h) => {
    const steps = Math.round(6.0 / h);
    let cx = x0, cv = v0, qx = x0, qv = v0, zx = x0, zv = v0;
    for (let s = 0; s < steps; s++) {
      const nx = cx + h * cv;
      const nv = cv - h * w2 * cx;
      cx = nx;
      cv = nv;

      const a1 = qv, b1 = -w2 * qx;
      const a2 = qv + h * b1, b2 = -w2 * (qx + h * a1);
      qx += 0.5 * h * (a1 + a2);
      qv += 0.5 * h * (b1 + b2);

      [zx, zv] = rk4ShoStep(zx, zv, h, w2);
    }
    const tf = steps * h;
    const refX = x0 * Math.cos(w0 * tf) + (v0 / w0) * Math.sin(w0 * tf);
    return {
      dt: h,
      eulerErr: Math.abs(cx - refX),
      modEulerErr: Math.abs(qx - refX),
      rk4Err: Math.abs(zx - refX),
    };
  });

  return {
    samples,
    finalEulerErr: Math.abs(last.eulerX - last.exactX),
    finalModEulerErr: Math.abs(last.modEulerX - last.exactX),
    finalRk4Err: Math.abs(last.rk4X - last.exactX),
    eulerMaxEnergyDriftPct: eulerMaxDrift * 100,
    modEulerMaxEnergyDriftPct: modMaxDrift * 100,
    rk4MaxEnergyDriftPct: rk4MaxDrift * 100,
    eulerAmplificationFactor: Math.sqrt(1 + (w0 * dt) ** 2),
    rk4StabilityLimitReached: w0 * dt > 2.78,
    convergenceCurve,
  };
}

function duffingRk4Step(x: number, v: number, dt: number, mu: number): [number, number] {
  const acc = (xx: number) => -xx - mu * xx * xx * xx;
  const k1x = v, k1v = acc(x);
  const k2x = v + 0.5 * dt * k1v, k2v = acc(x + 0.5 * dt * k1x);
  const k3x = v + 0.5 * dt * k2v, k3v = acc(x + 0.5 * dt * k2x);
  const k4x = v + dt * k3v, k4v = acc(x + dt * k3x);
  return [
    x + (dt / 6) * (k1x + 2 * k2x + 2 * k3x + k4x),
    v + (dt / 6) * (k1v + 2 * k2v + 2 * k3v + k4v),
  ];
}

export function solveAdaptiveOscillator(
  input: AdaptiveOscillatorInput,
): AdaptiveOscillatorResult {
  const tol = Math.max(1e-7, Math.min(1e-2, input.tolerance));
  const mu = Math.max(0, Math.min(8, input.nonlinearityMu));
  const totalT = Math.max(4, Math.min(25, input.totalTimeS));
  let t = 0;
  let x = input.x0 ?? 1.8;
  let v = input.v0 ?? 0;
  let dt = 0.08;
  const dtMin = 0.004;
  const dtMax = 0.32;

  const duffEnergy = (xx: number, vv: number) =>
    0.5 * vv * vv + 0.5 * xx * xx + 0.25 * mu * xx ** 4;
  const e0 = Math.max(1e-9, duffEnergy(x, v));

  const points: AdaptiveStepPoint[] = [
    { t: 0, x, v, dtUsed: dt, energyErr: 0 },
  ];
  let accepted = 0;
  let rejected = 0;
  let minDt = dt;
  let maxDt = dt;
  let guard = 0;

  while (t < totalT - 1e-9 && guard < 2500) {
    guard++;
    const step = Math.min(dt, totalT - t);
    const [xFull, vFull] = duffingRk4Step(x, v, step, mu);
    const [xHalf1, vHalf1] = duffingRk4Step(x, v, 0.5 * step, mu);
    const [xHalf2, vHalf2] = duffingRk4Step(xHalf1, vHalf1, 0.5 * step, mu);

    const err = Math.max(Math.abs(xHalf2 - xFull), Math.abs(vHalf2 - vFull)) / 15;
    if (err <= tol || step <= dtMin * 1.05) {
      // Accept with 5th-order Richardson extrapolation
      x = xHalf2 + (xHalf2 - xFull) / 15;
      v = vHalf2 + (vHalf2 - vFull) / 15;
      t += step;
      accepted++;
      minDt = Math.min(minDt, step);
      maxDt = Math.max(maxDt, step);
      points.push({
        t,
        x,
        v,
        dtUsed: step,
        energyErr: (duffEnergy(x, v) - e0) / e0,
      });

      const scale = err > 1e-14 ? 0.9 * Math.pow(tol / err, 0.2) : 1.6;
      dt = Math.max(dtMin, Math.min(dtMax, step * Math.min(1.8, scale)));
    } else {
      rejected++;
      const scale = 0.9 * Math.pow(tol / err, 0.25);
      dt = Math.max(dtMin, step * Math.max(0.25, scale));
    }
  }

  const fixedEquivalentSteps = Math.max(1, Math.ceil(totalT / Math.max(dtMin, minDt)));
  const stepSavingsPct = Math.max(
    0,
    ((fixedEquivalentSteps - accepted) / fixedEquivalentSteps) * 100,
  );

  return {
    points,
    acceptedSteps: accepted,
    rejectedSteps: rejected,
    minDt,
    maxDt,
    fixedEquivalentSteps,
    stepSavingsPct,
  };
}

function pendulumEnergy(th: number, om: number, gOverL: number): number {
  return 0.5 * om * om + gOverL * (1 - Math.cos(th));
}

function rk4PendulumStep(
  th: number,
  om: number,
  dt: number,
  gOverL: number,
): [number, number] {
  const acc = (a: number) => -gOverL * Math.sin(a);
  const k1t = om, k1o = acc(th);
  const k2t = om + 0.5 * dt * k1o, k2o = acc(th + 0.5 * dt * k1t);
  const k3t = om + 0.5 * dt * k2o, k3o = acc(th + 0.5 * dt * k2t);
  const k4t = om + dt * k3o, k4o = acc(th + dt * k3t);
  return [
    th + (dt / 6) * (k1t + 2 * k2t + 2 * k3t + k4t),
    om + (dt / 6) * (k1o + 2 * k2o + 2 * k3o + k4o),
  ];
}

export function simulateTorqueFreeRigidBody(dt = 0.02, steps = 250): RigidBodySpinResult {
  const I1 = 1.0, I2 = 2.0, I3 = 3.0;
  let wx = 1.2, wy = 0.6, wz = 0.9;
  const normL = (x: number, y: number, z: number) =>
    Math.hypot(I1 * x, I2 * y, I3 * z);
  const L0 = normL(wx, wy, wz);
  const omegaTrajectory: { wx: number; wy: number; wz: number }[] = [{ wx, wy, wz }];

  const rhs = (x: number, y: number, z: number): [number, number, number] => [
    ((I2 - I3) / I1) * y * z,
    ((I3 - I1) / I2) * z * x,
    ((I1 - I2) / I3) * x * y,
  ];

  for (let i = 0; i < steps; i++) {
    const [k1x, k1y, k1z] = rhs(wx, wy, wz);
    const [k2x, k2y, k2z] = rhs(wx + 0.5 * dt * k1x, wy + 0.5 * dt * k1y, wz + 0.5 * dt * k1z);
    const [k3x, k3y, k3z] = rhs(wx + 0.5 * dt * k2x, wy + 0.5 * dt * k2y, wz + 0.5 * dt * k2z);
    const [k4x, k4y, k4z] = rhs(wx + dt * k3x, wy + dt * k3y, wz + dt * k3z);
    wx += (dt / 6) * (k1x + 2 * k2x + 2 * k3x + k4x);
    wy += (dt / 6) * (k1y + 2 * k2y + 2 * k3y + k4y);
    wz += (dt / 6) * (k1z + 2 * k2z + 2 * k3z + k4z);
    if (i % 4 === 0) omegaTrajectory.push({ wx, wy, wz });
  }
  const Lf = normL(wx, wy, wz);
  return {
    initialNormL: L0,
    finalNormL: Lf,
    relativeNormLErr: Math.abs(Lf - L0) / Math.max(1e-9, L0),
    omegaTrajectory,
  };
}

export function solveSymplecticVerlet(
  input: SymplecticVerletInput,
): SymplecticVerletResult {
  const gOverL = input.gravityOverL ?? 9.81;
  const dt = Math.max(0.02, Math.min(0.4, input.dt));
  const horizonS = Math.max(10, Math.min(120, input.horizonS));
  const th0 = input.theta0Rad;
  const om0 = input.omega0 ?? 0;
  const e0 = Math.max(1e-6, pendulumEnergy(th0, om0, gOverL));

  const nSteps = Math.max(1, Math.round(horizonS / dt));
  let vt = th0, vo = om0;
  let et = th0, eo = om0;
  let rt = th0, ro = om0;

  let vMaxErr = 0, eMaxErr = 0, rMaxErr = 0;
  const series: SymplecticSeriesPoint[] = [];
  const stride = Math.max(1, Math.floor(nSteps / 220));

  for (let i = 0; i <= nSteps; i++) {
    const t = i * dt;
    const vDrift = (pendulumEnergy(vt, vo, gOverL) - e0) / e0;
    const eDrift = (pendulumEnergy(et, eo, gOverL) - e0) / e0;
    const rDrift = (pendulumEnergy(rt, ro, gOverL) - e0) / e0;

    vMaxErr = Math.max(vMaxErr, Math.abs(vDrift));
    eMaxErr = Math.max(eMaxErr, Math.abs(eDrift));
    rMaxErr = Math.max(rMaxErr, Math.abs(rDrift));

    if (i % stride === 0 || i === nSteps) {
      series.push({
        t,
        verletTheta: vt,
        verletOmega: vo,
        eulerTheta: et,
        eulerOmega: eo,
        rk4Theta: rt,
        rk4Omega: ro,
        verletEnergyDrift: vDrift,
        eulerEnergyDrift: eDrift,
        rk4EnergyDrift: rDrift,
      });
    }

    if (i === nSteps) break;

    // Velocity-Verlet (symplectic 2nd order)
    const aNow = -gOverL * Math.sin(vt);
    const voHalf = vo + 0.5 * dt * aNow;
    const vtNext = vt + dt * voHalf;
    const aNext = -gOverL * Math.sin(vtNext);
    vt = vtNext;
    vo = voHalf + 0.5 * dt * aNext;

    // Explicit Euler (blows up on pendulum too)
    const nextEt = et + dt * eo;
    const nextEo = eo - dt * gOverL * Math.sin(et);
    et = nextEt;
    eo = nextEo;

    // RK4
    [rt, ro] = rk4PendulumStep(rt, ro, dt, gOverL);
  }

  const last = series[series.length - 1];
  return {
    series,
    initialEnergy: e0,
    verletMaxRelErr: vMaxErr,
    eulerMaxRelErr: eMaxErr,
    rk4MaxRelErr: rMaxErr,
    verletEndRelErr: Math.abs(last.verletEnergyDrift),
    rk4EndRelErr: Math.abs(last.rk4EnergyDrift),
    rigidBody: simulateTorqueFreeRigidBody(0.02, 220),
  };
}

function keplerAcc(x: number, y: number, mu = 1): [number, number] {
  const r2 = Math.max(1e-5, x * x + y * y);
  const r3 = r2 * Math.sqrt(r2);
  return [-mu * x / r3, -mu * y / r3];
}

function lorenzStep(x: number, y: number, z: number, dt: number): [number, number, number] {
  const sig = 10, rho = 28, beta = 8 / 3;
  const f = (xx: number, yy: number, zz: number): [number, number, number] => [
    sig * (yy - xx),
    xx * (rho - zz) - yy,
    xx * yy - beta * zz,
  ];
  const [k1x, k1y, k1z] = f(x, y, z);
  const [k2x, k2y, k2z] = f(x + 0.5 * dt * k1x, y + 0.5 * dt * k1y, z + 0.5 * dt * k1z);
  const [k3x, k3y, k3z] = f(x + 0.5 * dt * k2x, y + 0.5 * dt * k2y, z + 0.5 * dt * k2z);
  const [k4x, k4y, k4z] = f(x + dt * k3x, y + dt * k3y, z + dt * k3z);
  return [
    x + (dt / 6) * (k1x + 2 * k2x + 2 * k3x + k4x),
    y + (dt / 6) * (k1y + 2 * k2y + 2 * k3y + k4y),
    z + (dt / 6) * (k1z + 2 * k2z + 2 * k3z + k4z),
  ];
}

export function solveCentralForceAndChaos(
  input: CentralChaosInput,
): CentralChaosResult {
  const ecc = Math.max(0, Math.min(0.75, input.eccentricity));
  const dt = Math.max(0.005, Math.min(0.08, input.orbitDt));
  const dur = Math.max(4, Math.min(30, input.orbitDurationS));
  const mu = 1.0;
  const rp = 1.0 - ecc;
  const vp = Math.sqrt((mu / rp) * (1 + ecc));

  const orbEnergy = (x: number, y: number, vx: number, vy: number) =>
    0.5 * (vx * vx + vy * vy) - mu / Math.max(1e-4, Math.hypot(x, y));
  const e0 = orbEnergy(rp, 0, 0, vp);

  const nOrb = Math.max(1, Math.round(dur / dt));
  const orbStride = Math.max(1, Math.floor(nOrb / 260));
  let vxPosX = rp, vxPosY = 0, vVx = 0, vVy = vp;
  let exPosX = rp, exPosY = 0, eVx = 0, eVy = vp;
  let vMaxDrift = 0;
  let eMaxDrift = 0;

  const verletOrbit: OrbitPoint[] = [];
  const eulerOrbit: OrbitPoint[] = [];
  let maxR = rp;
  let aphelionAngle = Math.PI;

  for (let i = 0; i <= nOrb; i++) {
    const vE = orbEnergy(vxPosX, vxPosY, vVx, vVy);
    const eE = orbEnergy(exPosX, exPosY, eVx, eVy);
    vMaxDrift = Math.max(vMaxDrift, Math.abs((vE - e0) / e0));
    eMaxDrift = Math.max(eMaxDrift, Math.abs((eE - e0) / e0));

    const rNow = Math.hypot(vxPosX, vxPosY);
    if (i > 10 && rNow > maxR) {
      maxR = rNow;
      aphelionAngle = Math.atan2(vxPosY, vxPosX);
    }

    if (i % orbStride === 0 || i === nOrb) {
      verletOrbit.push({ x: vxPosX, y: vxPosY });
      eulerOrbit.push({ x: exPosX, y: exPosY });
    }
    if (i === nOrb) break;

    // Velocity Verlet Kepler
    const [ax0, ay0] = keplerAcc(vxPosX, vxPosY, mu);
    const hx = vVx + 0.5 * dt * ax0;
    const hy = vVy + 0.5 * dt * ay0;
    vxPosX += dt * hx;
    vxPosY += dt * hy;
    const [ax1, ay1] = keplerAcc(vxPosX, vxPosY, mu);
    vVx = hx + 0.5 * dt * ax1;
    vVy = hy + 0.5 * dt * ay1;

    // Explicit Euler Kepler
    const [eax, eay] = keplerAcc(exPosX, exPosY, mu);
    exPosX += dt * eVx;
    exPosY += dt * eVy;
    eVx += dt * eax;
    eVy += dt * eay;
  }

  let aphelionOffsetDeg = Math.abs(Math.abs((aphelionAngle * 180) / Math.PI) - 180);
  if (ecc < 0.03) aphelionOffsetDeg = 0;

  // Chaos twin trajectory sensitivity (Lorenz system)
  const delta0 = Math.max(1e-8, Math.min(0.1, input.chaosDelta0));
  const cHorizon = Math.max(4, Math.min(20, input.chaosHorizonS));
  const cDt = 0.015;
  const cSteps = Math.round(cHorizon / cDt);
  const cStride = Math.max(1, Math.floor(cSteps / 220));

  let ax = 1.0, ay = 1.0, az = 20.0;
  let bx = 1.0 + delta0, by = 1.0, bz = 20.0;
  const twinA: { x: number; z: number }[] = [];
  const twinB: { x: number; z: number }[] = [];
  const divergenceCurve: { t: number; separation: number; lyapunovBound: number }[] = [];
  const lambda1 = 0.9056;
  let horizonReached = cHorizon;
  let crossed = false;

  for (let i = 0; i <= cSteps; i++) {
    const t = i * cDt;
    const sep = Math.hypot(bx - ax, by - ay, bz - az);
    if (!crossed && sep > 5.0) {
      horizonReached = t;
      crossed = true;
    }
    if (i % cStride === 0 || i === cSteps) {
      twinA.push({ x: ax, z: az });
      twinB.push({ x: bx, z: bz });
      divergenceCurve.push({
        t,
        separation: sep,
        lyapunovBound: Math.min(40, delta0 * Math.exp(lambda1 * t)),
      });
    }
    if (i === cSteps) break;
    [ax, ay, az] = lorenzStep(ax, ay, az, cDt);
    [bx, by, bz] = lorenzStep(bx, by, bz, cDt);
  }

  return {
    verletOrbit,
    eulerOrbit,
    verletEnergyDriftPct: vMaxDrift * 100,
    eulerEnergyDriftPct: eMaxDrift * 100,
    aphelionPrecessionDeg: aphelionOffsetDeg,
    divergenceCurve,
    twinA,
    twinB,
    predictabilityHorizonS: horizonReached,
  };
}
