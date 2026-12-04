const DEFAULT_G = 9.81;

export interface SliderCrankResult {
  theta1Rad: number;
  xSliderM: number;
  pinXM: number;
  pinYM: number;
  rodAngleRad: number;
  dxDTheta1: number;
  sliderSpeedMs: number;
  generalizedTorqueNm: number;
  mechanicalAdvantage: number;
}

export function solveSliderCrankKinematics(
  crankRadiusM: number,
  rodLengthM: number,
  theta1Deg: number,
  omega1RadS: number,
  sliderForceN = 100
): SliderCrankResult {
  const r1 = Math.max(0.2, crankRadiusM);
  const r2 = Math.max(r1 * 1.25, rodLengthM);
  const th1 = (theta1Deg * Math.PI) / 180;
  const sin1 = Math.sin(th1);
  const cos1 = Math.cos(th1);
  const radical = Math.sqrt(Math.max(1e-6, r2 * r2 - r1 * r1 * sin1 * sin1));
  const pinXM = r1 * cos1;
  const pinYM = r1 * sin1;
  const xSliderM = pinXM + radical;
  const rodAngleRad = Math.asin(Math.max(-0.999, Math.min(0.999, -(r1 / r2) * sin1)));
  // Exact derivative dx/dtheta1 = -r1 sin1 - (r1^2 sin1 cos1) / radical
  const dxDTheta1 = -r1 * sin1 - (r1 * r1 * sin1 * cos1) / radical;
  const sliderSpeedMs = dxDTheta1 * omega1RadS;
  const generalizedTorqueNm = sliderForceN * dxDTheta1;
  const mechanicalAdvantage =
    Math.abs(dxDTheta1) > 1e-4 ? r1 / Math.abs(dxDTheta1) : 999;

  return {
    theta1Rad: th1,
    xSliderM,
    pinXM,
    pinYM,
    rodAngleRad,
    dxDTheta1,
    sliderSpeedMs,
    generalizedTorqueNm,
    mechanicalAdvantage,
  };
}

export interface VirtualWorkLeverResult {
  equilibriumRightForceN: number;
  netGeneralizedTorqueNm: number;
  virtualDispLeftM: number;
  virtualDispRightM: number;
  netVirtualWorkJ: number;
  pivotReactionN: number;
  angularAccelRadS2: number;
}

export function solveVirtualWorkLever(
  forceLeftN: number,
  forceRightN: number,
  armLeftM: number,
  armRightM: number,
  deltaThetaDeg: number,
  beamInertiaKgM2 = 2.0
): VirtualWorkLeverResult {
  const l1 = Math.max(0.2, armLeftM);
  const l2 = Math.max(0.2, armRightM);
  const dTheta = (deltaThetaDeg * Math.PI) / 180;
  const equilibriumRightForceN = forceLeftN * (l1 / l2);
  // Convention: positive theta tilts left side down (+yL = +l1 dTheta) and right side up (-l2 dTheta)
  // Applied downward weights: delta W = fLeft * l1 * dTheta - fRight * l2 * dTheta
  const netGeneralizedTorqueNm = forceLeftN * l1 - forceRightN * l2;
  const virtualDispLeftM = l1 * dTheta;
  const virtualDispRightM = -l2 * dTheta;
  const netVirtualWorkJ = netGeneralizedTorqueNm * dTheta;
  const pivotReactionN = forceLeftN + forceRightN;
  const angularAccelRadS2 = netGeneralizedTorqueNm / Math.max(0.1, beamInertiaKgM2);

  return {
    equilibriumRightForceN,
    netGeneralizedTorqueNm,
    virtualDispLeftM,
    virtualDispRightM,
    netVirtualWorkJ,
    pivotReactionN,
    angularAccelRadS2,
  };
}

export interface SphereDetachmentResult {
  thetaRad: number;
  thetaDetachRad: number;
  thetaDetachDeg: number;
  normalForceN: number;
  lagrangeMultiplierLambda: number;
  speedMs: number;
  isDetached: boolean;
}

export function solveSphereDetachment(
  radiusM: number,
  thetaDeg: number,
  theta0Deg = 0,
  massKg = 1.0,
  g = DEFAULT_G
): SphereDetachmentResult {
  const R = Math.max(0.2, radiusM);
  const th0 = (Math.max(0, Math.min(45, theta0Deg)) * Math.PI) / 180;
  const cosDetach = (2 / 3) * Math.cos(th0);
  const thetaDetachRad = Math.acos(Math.max(-1, Math.min(1, cosDetach)));
  const thetaDetachDeg = (thetaDetachRad * 180) / Math.PI;
  const th = (Math.max(0, Math.min(90, thetaDeg)) * Math.PI) / 180;
  const effTheta = Math.max(th0, th);
  const isDetached = effTheta >= thetaDetachRad - 1e-6;
  const rawNormal = massKg * g * (3 * Math.cos(effTheta) - 2 * Math.cos(th0));
  const normalForceN = Math.max(0, rawNormal);
  const speedMs = Math.sqrt(Math.max(0, 2 * g * R * (Math.cos(th0) - Math.cos(effTheta))));

  return {
    thetaRad: effTheta,
    thetaDetachRad,
    thetaDetachDeg,
    normalForceN,
    lagrangeMultiplierLambda: normalForceN,
    speedMs,
    isDetached,
  };
}

export interface SlidingWedgeResult {
  blockAccelAlongSlopeMs2: number;
  wedgeRecoilAccelMs2: number;
  normalForceN: number;
  blockLabAccelXMs2: number;
  blockLabAccelYMs2: number;
  horizontalMomentumRate: number;
}

export function solveSlidingWedge(
  massBlockKg: number,
  massWedgeKg: number,
  inclineDeg: number,
  g = DEFAULT_G
): SlidingWedgeResult {
  const m = Math.max(0.1, massBlockKg);
  const M = Math.max(0.1, massWedgeKg);
  const alpha = (Math.max(5, Math.min(85, inclineDeg)) * Math.PI) / 180;
  const sinA = Math.sin(alpha);
  const cosA = Math.cos(alpha);
  const denom = M + m * sinA * sinA;

  // Generalized coordinates: X (wedge rightward), s (block distance down incline)
  const blockAccelAlongSlopeMs2 = ((M + m) * g * sinA) / denom;
  const wedgeRecoilAccelMs2 = -(m * g * sinA * cosA) / denom;
  const normalForceN = (M * m * g * cosA) / denom;

  const blockLabAccelXMs2 = wedgeRecoilAccelMs2 + blockAccelAlongSlopeMs2 * cosA;
  const blockLabAccelYMs2 = -blockAccelAlongSlopeMs2 * sinA;
  const horizontalMomentumRate = M * wedgeRecoilAccelMs2 + m * blockLabAccelXMs2;

  return {
    blockAccelAlongSlopeMs2,
    wedgeRecoilAccelMs2,
    normalForceN,
    blockLabAccelXMs2,
    blockLabAccelYMs2,
    horizontalMomentumRate,
  };
}

export interface CyclicTablePoint {
  t: number;
  r: number;
  vr: number;
  theta: number;
  omega: number;
  pTheta: number;
  kineticJ: number;
  potentialJ: number;
  energyH: number;
}

export function solveCyclicTableSystem(
  massTableKg: number,
  massHangKg: number,
  r0: number,
  vr0: number,
  pTheta: number,
  totalTimeS = 8,
  steps = 240,
  g = DEFAULT_G
): {
  points: CyclicTablePoint[];
  eqRadiusM: number;
  initialEnergyH: number;
  finalEnergyH: number;
} {
  const m = Math.max(0.2, massTableKg);
  const M = Math.max(0.2, massHangKg);
  const dt = totalTimeS / Math.max(20, steps);
  const pts: CyclicTablePoint[] = [];

  let r = Math.max(0.25, r0);
  let vr = vr0;
  let theta = 0;

  const accel = (rv: number) =>
    (pTheta * pTheta / (m * Math.max(0.08, rv * rv * rv)) - M * g) / (m + M);

  const sample = (t: number, rv: number, vrv: number, thv: number): CyclicTablePoint => {
    const safeR = Math.max(0.08, rv);
    const omega = pTheta / (m * safeR * safeR);
    const kineticJ = 0.5 * (m + M) * vrv * vrv + (pTheta * pTheta) / (2 * m * safeR * safeR);
    const potentialJ = M * g * safeR;
    return {
      t,
      r: safeR,
      vr: vrv,
      theta: thv,
      omega,
      pTheta,
      kineticJ,
      potentialJ,
      energyH: kineticJ + potentialJ,
    };
  };

  for (let i = 0; i <= steps; i++) {
    const t = i * dt;
    pts.push(sample(t, r, vr, theta));
    if (i === steps) break;

    const rSafe = Math.max(0.1, r);
    const k1r = vr;
    const k1v = accel(rSafe);
    const k1t = pTheta / (m * rSafe * rSafe);

    const r2 = Math.max(0.1, r + 0.5 * dt * k1r);
    const k2r = vr + 0.5 * dt * k1v;
    const k2v = accel(r2);
    const k2t = pTheta / (m * r2 * r2);

    const r3 = Math.max(0.1, r + 0.5 * dt * k2r);
    const k3r = vr + 0.5 * dt * k2v;
    const k3v = accel(r3);
    const k3t = pTheta / (m * r3 * r3);

    const r4 = Math.max(0.1, r + dt * k3r);
    const k4r = vr + dt * k3v;
    const k4v = accel(r4);
    const k4t = pTheta / (m * r4 * r4);

    r = Math.max(0.1, r + (dt / 6) * (k1r + 2 * k2r + 2 * k3r + k4r));
    vr += (dt / 6) * (k1v + 2 * k2v + 2 * k3v + k4v);
    theta += (dt / 6) * (k1t + 2 * k2t + 2 * k3t + k4t);
  }

  const eqRadiusM = Math.cbrt((pTheta * pTheta) / (m * M * g));
  return {
    points: pts,
    eqRadiusM,
    initialEnergyH: pts[0].energyH,
    finalEnergyH: pts[pts.length - 1].energyH,
  };
}

export interface EmLagrangianPoint {
  t: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  kineticPx: number;
  canonicalPx: number;
  energyJ: number;
}

export function solveEmLagrangianCycloid(
  chargeC: number,
  massKg: number,
  eFieldVm: number,
  bFieldT: number,
  vx0: number,
  vy0: number,
  totalTimeS = 6,
  steps = 240
): {
  points: EmLagrangianPoint[];
  driftVelocityXMs: number;
  cyclotronFreqRadS: number;
  canonicalPxConstant: number;
} {
  const q = Math.abs(chargeC) < 0.05 ? 0.5 : chargeC;
  const m = Math.max(0.2, massKg);
  const B = Math.abs(bFieldT) < 0.05 ? 0.5 : bFieldT;
  const Ey = eFieldVm;
  const dt = totalTimeS / Math.max(20, steps);
  const pts: EmLagrangianPoint[] = [];

  // Landau gauge A = (-B y, 0, 0), phi = -Ey y
  // L = 0.5 m (vx^2 + vy^2) - q B y vx + q Ey y
  // Equations of motion: m dvx/dt = q B vy, m dvy/dt = q (Ey - B vx)
  let x = 0;
  let y = 0;
  let vx = vx0;
  let vy = vy0;

  const axFn = (_y: number, _vx: number, vyv: number) => (q * B * vyv) / m;
  const ayFn = (_y: number, vxv: number) => (q * (Ey - B * vxv)) / m;

  for (let i = 0; i <= steps; i++) {
    const t = i * dt;
    const kineticPx = m * vx;
    const canonicalPx = m * vx - q * B * y;
    const energyJ = 0.5 * m * (vx * vx + vy * vy) - q * Ey * y;
    pts.push({ t, x, y, vx, vy, kineticPx, canonicalPx, energyJ });
    if (i === steps) break;

    const k1x = vx;
    const k1y = vy;
    const k1vx = axFn(y, vx, vy);
    const k1vy = ayFn(y, vx);

    const k2x = vx + 0.5 * dt * k1vx;
    const k2y = vy + 0.5 * dt * k1vy;
    const k2vx = axFn(y + 0.5 * dt * k1y, k2x, k2y);
    const k2vy = ayFn(y + 0.5 * dt * k1y, k2x);

    const k3x = vx + 0.5 * dt * k2vx;
    const k3y = vy + 0.5 * dt * k2vy;
    const k3vx = axFn(y + 0.5 * dt * k2y, k3x, k3y);
    const k3vy = ayFn(y + 0.5 * dt * k2y, k3x);

    const k4x = vx + dt * k3vx;
    const k4y = vy + dt * k3vy;
    const k4vx = axFn(y + dt * k3y, k4x, k4y);
    const k4vy = ayFn(y + dt * k3y, k4x);

    x += (dt / 6) * (k1x + 2 * k2x + 2 * k3x + k4x);
    y += (dt / 6) * (k1y + 2 * k2y + 2 * k3y + k4y);
    vx += (dt / 6) * (k1vx + 2 * k2vx + 2 * k3vx + k4vx);
    vy += (dt / 6) * (k1vy + 2 * k2vy + 2 * k3vy + k4vy);
  }

  return {
    points: pts,
    driftVelocityXMs: Ey / B,
    cyclotronFreqRadS: (Math.abs(q) * Math.abs(B)) / m,
    canonicalPxConstant: m * vx0,
  };
}

export interface SpringPendulumPoint {
  t: number;
  r: number;
  theta: number;
  vr: number;
  omega: number;
  x: number;
  y: number;
  kineticJ: number;
  potentialJ: number;
  totalEnergyJ: number;
}

export function solveSpringPendulumRK4(
  massKg: number,
  springK: number,
  restLengthM: number,
  r0: number,
  theta0Deg: number,
  totalTimeS = 10,
  steps = 320,
  g = DEFAULT_G
): {
  points: SpringPendulumPoint[];
  staticStretchM: number;
  initialEnergyJ: number;
  finalEnergyJ: number;
} {
  const m = Math.max(0.2, massKg);
  const k = Math.max(5, springK);
  const l0 = Math.max(0.4, restLengthM);
  const dt = totalTimeS / Math.max(40, steps);
  const pts: SpringPendulumPoint[] = [];

  let r = Math.max(0.2, r0);
  let theta = (theta0Deg * Math.PI) / 180;
  let vr = 0;
  let omega = 0;

  const acc = (rv: number, thv: number, vrv: number, omv: number) => {
    const safeR = Math.max(0.15, rv);
    const ar = safeR * omv * omv + g * Math.cos(thv) - (k / m) * (safeR - l0);
    const at = (-g * Math.sin(thv) - 2 * vrv * omv) / safeR;
    return [ar, at] as const;
  };

  for (let i = 0; i <= steps; i++) {
    const t = i * dt;
    const x = r * Math.sin(theta);
    const y = -r * Math.cos(theta);
    const kineticJ = 0.5 * m * (vr * vr + r * r * omega * omega);
    const potentialJ = 0.5 * k * (r - l0) * (r - l0) - m * g * r * Math.cos(theta);
    pts.push({
      t,
      r,
      theta,
      vr,
      omega,
      x,
      y,
      kineticJ,
      potentialJ,
      totalEnergyJ: kineticJ + potentialJ,
    });
    if (i === steps) break;

    const [a1r, a1t] = acc(r, theta, vr, omega);
    const [a2r, a2t] = acc(r + 0.5 * dt * vr, theta + 0.5 * dt * omega, vr + 0.5 * dt * a1r, omega + 0.5 * dt * a1t);
    const [a3r, a3t] = acc(
      r + 0.5 * dt * (vr + 0.5 * dt * a1r),
      theta + 0.5 * dt * (omega + 0.5 * dt * a1t),
      vr + 0.5 * dt * a2r,
      omega + 0.5 * dt * a2t
    );
    const [a4r, a4t] = acc(
      r + dt * (vr + 0.5 * dt * a2r),
      theta + dt * (omega + 0.5 * dt * a2t),
      vr + dt * a3r,
      omega + dt * a3t
    );

    r = Math.max(0.15, r + (dt / 6) * (vr + 2 * (vr + 0.5 * dt * a1r) + 2 * (vr + 0.5 * dt * a2r) + (vr + dt * a3r)));
    theta += (dt / 6) * (omega + 2 * (omega + 0.5 * dt * a1t) + 2 * (omega + 0.5 * dt * a2t) + (omega + dt * a3t));
    vr += (dt / 6) * (a1r + 2 * a2r + 2 * a3r + a4r);
    omega += (dt / 6) * (a1t + 2 * a2t + 2 * a3t + a4t);
  }

  return {
    points: pts,
    staticStretchM: l0 + (m * g) / k,
    initialEnergyJ: pts[0].totalEnergyJ,
    finalEnergyJ: pts[pts.length - 1].totalEnergyJ,
  };
}

export interface DoublePendulumPoint {
  t: number;
  theta1: number;
  theta2: number;
  w1: number;
  w2: number;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  kineticJ: number;
  potentialJ: number;
  totalEnergyJ: number;
}

export function solveDoublePendulumRK4(
  m1: number,
  m2: number,
  l1: number,
  l2: number,
  theta1Deg: number,
  theta2Deg: number,
  totalTimeS = 10,
  steps = 400,
  g = DEFAULT_G
): {
  points: DoublePendulumPoint[];
  initialEnergyJ: number;
  finalEnergyJ: number;
} {
  const M1 = Math.max(0.2, m1);
  const M2 = Math.max(0.2, m2);
  const L1 = Math.max(0.3, l1);
  const L2 = Math.max(0.3, l2);
  const dt = totalTimeS / Math.max(60, steps);
  const pts: DoublePendulumPoint[] = [];

  let t1 = (theta1Deg * Math.PI) / 180;
  let t2 = (theta2Deg * Math.PI) / 180;
  let w1 = 0;
  let w2 = 0;

  const acc = (th1: number, th2: number, om1: number, om2: number) => {
    const d = th1 - th2;
    const sinD = Math.sin(d);
    const cosD = Math.cos(d);
    const denom = 2 * M1 + M2 - M2 * Math.cos(2 * d);

    const a1 =
      (-g * (2 * M1 + M2) * Math.sin(th1) -
        M2 * g * Math.sin(th1 - 2 * th2) -
        2 * sinD * M2 * (om2 * om2 * L2 + om1 * om1 * L1 * cosD)) /
      (L1 * denom);

    const a2 =
      (2 *
        sinD *
        (om1 * om1 * L1 * (M1 + M2) + g * (M1 + M2) * Math.cos(th1) + om2 * om2 * L2 * M2 * cosD)) /
      (L2 * denom);

    return [a1, a2] as const;
  };

  for (let i = 0; i <= steps; i++) {
    const t = i * dt;
    const x1 = L1 * Math.sin(t1);
    const y1 = -L1 * Math.cos(t1);
    const x2 = x1 + L2 * Math.sin(t2);
    const y2 = y1 - L2 * Math.cos(t2);
    const kineticJ =
      0.5 * M1 * L1 * L1 * w1 * w1 +
      0.5 * M2 * (L1 * L1 * w1 * w1 + L2 * L2 * w2 * w2 + 2 * L1 * L2 * w1 * w2 * Math.cos(t1 - t2));
    const potentialJ = -(M1 + M2) * g * L1 * Math.cos(t1) - M2 * g * L2 * Math.cos(t2);
    pts.push({
      t,
      theta1: t1,
      theta2: t2,
      w1,
      w2,
      x1,
      y1,
      x2,
      y2,
      kineticJ,
      potentialJ,
      totalEnergyJ: kineticJ + potentialJ,
    });
    if (i === steps) break;

    const [a1_1, a2_1] = acc(t1, t2, w1, w2);
    const [a1_2, a2_2] = acc(t1 + 0.5 * dt * w1, t2 + 0.5 * dt * w2, w1 + 0.5 * dt * a1_1, w2 + 0.5 * dt * a2_1);
    const [a1_3, a2_3] = acc(
      t1 + 0.5 * dt * (w1 + 0.5 * dt * a1_1),
      t2 + 0.5 * dt * (w2 + 0.5 * dt * a2_1),
      w1 + 0.5 * dt * a1_2,
      w2 + 0.5 * dt * a2_2
    );
    const [a1_4, a2_4] = acc(
      t1 + dt * (w1 + 0.5 * dt * a1_2),
      t2 + dt * (w2 + 0.5 * dt * a2_2),
      w1 + dt * a1_3,
      w2 + dt * a2_3
    );

    t1 += (dt / 6) * (w1 + 2 * (w1 + 0.5 * dt * a1_1) + 2 * (w1 + 0.5 * dt * a1_2) + (w1 + dt * a1_3));
    t2 += (dt / 6) * (w2 + 2 * (w2 + 0.5 * dt * a2_1) + 2 * (w2 + 0.5 * dt * a2_2) + (w2 + dt * a2_3));
    w1 += (dt / 6) * (a1_1 + 2 * a1_2 + 2 * a1_3 + a1_4);
    w2 += (dt / 6) * (a2_1 + 2 * a2_2 + 2 * a2_3 + a2_4);
  }

  return {
    points: pts,
    initialEnergyJ: pts[0].totalEnergyJ,
    finalEnergyJ: pts[pts.length - 1].totalEnergyJ,
  };
}
