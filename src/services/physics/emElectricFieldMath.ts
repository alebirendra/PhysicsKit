export const EPSILON_0 = 8.8541878128e-12;
export const COULOMB_K = 1 / (4 * Math.PI * EPSILON_0);

export interface ChargeSource2D {
  x: number;
  y: number;
  q_uC: number;
}

export interface PointElectricFieldResult {
  dx: number;
  dy: number;
  rM: number;
  exVm: number;
  eyVm: number;
  magnitudeVm: number;
  angleDeg: number;
  forceOnTestN: { x: number; y: number; magnitudeN: number };
}

export function computePointElectricField(
  source: ChargeSource2D,
  target: { x: number; y: number },
  testCharge_uC = 1.0,
): PointElectricFieldResult {
  const dx = target.x - source.x;
  const dy = target.y - source.y;
  const r2 = Math.max(1e-8, dx * dx + dy * dy);
  const r = Math.sqrt(r2);
  const ux = dx / r;
  const uy = dy / r;

  const qC = source.q_uC * 1e-6;
  const signedE = (COULOMB_K * qC) / r2;
  const exVm = signedE * ux;
  const eyVm = signedE * uy;
  const q0C = testCharge_uC * 1e-6;

  return {
    dx,
    dy,
    rM: r,
    exVm,
    eyVm,
    magnitudeVm: Math.hypot(exVm, eyVm),
    angleDeg: (Math.atan2(eyVm, exVm) * 180) / Math.PI,
    forceOnTestN: {
      x: q0C * exVm,
      y: q0C * eyVm,
      magnitudeN: Math.abs(q0C) * Math.hypot(exVm, eyVm),
    },
  };
}

export interface MultiChargeFieldResult {
  contributions: Array<{
    sourceIndex: number;
    exVm: number;
    eyVm: number;
    magnitudeVm: number;
    distanceM: number;
  }>;
  netE: { x: number; y: number; magnitudeVm: number; angleDeg: number };
  forceOnTestN: { x: number; y: number; magnitudeN: number };
}

export function computeMultiChargeElectricField(
  target: { x: number; y: number },
  sources: ChargeSource2D[],
  testCharge_uC = 1.0,
): MultiChargeFieldResult {
  let sumEx = 0;
  let sumEy = 0;
  const contributions = sources.map((src, idx) => {
    const res = computePointElectricField(src, target, testCharge_uC);
    sumEx += res.exVm;
    sumEy += res.eyVm;
    return {
      sourceIndex: idx,
      exVm: res.exVm,
      eyVm: res.eyVm,
      magnitudeVm: res.magnitudeVm,
      distanceM: res.rM,
    };
  });

  const mag = Math.hypot(sumEx, sumEy);
  const q0C = testCharge_uC * 1e-6;
  return {
    contributions,
    netE: {
      x: sumEx,
      y: sumEy,
      magnitudeVm: mag,
      angleDeg: (Math.atan2(sumEy, sumEx) * 180) / Math.PI,
    },
    forceOnTestN: {
      x: q0C * sumEx,
      y: q0C * sumEy,
      magnitudeN: Math.abs(q0C) * mag,
    },
  };
}

export interface ContinuousFieldResult {
  numericalE: { x: number; y: number; magnitudeVm: number };
  analyticalE: { x: number; y: number; magnitudeVm: number } | null;
  asymptoteE: { magnitudeVm: number; label: string } | null;
  relativeError: number;
  densityValue: number;
  densityUnit: 'C/m' | 'C/m²' | 'C/m³';
}

export function computeFiniteRodElectricField(
  rodCharge_uC: number,
  rodLengthM: number,
  px: number,
  py: number,
  slices = 240,
): ContinuousFieldResult {
  const L = Math.max(0.1, rodLengthM);
  const Q = rodCharge_uC * 1e-6;
  const lambda = Q / L;
  const dx = L / slices;
  let ex = 0;
  let ey = 0;

  for (let i = 0; i < slices; i++) {
    const xs = -L / 2 + (i + 0.5) * dx;
    const rx = px - xs;
    const ry = py;
    const r2 = Math.max(1e-6, rx * rx + ry * ry);
    const r = Math.sqrt(r2);
    const dE = (COULOMB_K * (lambda * dx)) / r2;
    ex += (dE * rx) / r;
    ey += (dE * ry) / r;
  }

  let analyticalE: { x: number; y: number; magnitudeVm: number } | null = null;
  let asymptoteE: { magnitudeVm: number; label: string } | null = null;
  let relativeError = 0;

  if (Math.abs(px) < 1e-9 && Math.abs(py) > 1e-4) {
    const exactEy = (COULOMB_K * Q) / (py * Math.sqrt(py * py + (L / 2) * (L / 2)));
    analyticalE = { x: 0, y: exactEy, magnitudeVm: Math.abs(exactEy) };
    relativeError = Math.abs(exactEy) > 1e-12 ? Math.abs(ey - exactEy) / Math.abs(exactEy) : 0;
    const infLineMag = Math.abs(lambda) / (2 * Math.PI * EPSILON_0 * Math.abs(py));
    asymptoteE = { magnitudeVm: infLineMag, label: 'Infinite Line Limit (λ / 2πε₀y)' };
  } else if (Math.abs(py) < 1e-9 && Math.abs(px) > L / 2 + 1e-4) {
    const sign = Math.sign(px);
    const d = Math.abs(px);
    const exactEx = (sign * COULOMB_K * Q) / (d * d - (L / 2) * (L / 2));
    analyticalE = { x: exactEx, y: 0, magnitudeVm: Math.abs(exactEx) };
    relativeError = Math.abs(exactEx) > 1e-12 ? Math.abs(ex - exactEx) / Math.abs(exactEx) : 0;
  }

  return {
    numericalE: { x: ex, y: ey, magnitudeVm: Math.hypot(ex, ey) },
    analyticalE,
    asymptoteE,
    relativeError,
    densityValue: lambda,
    densityUnit: 'C/m',
  };
}

export function computeRingDiskSheetElectricField(
  mode: 'ring' | 'disk' | 'infinite-sheet',
  totalQ_uC: number,
  radiusM: number,
  axisZM: number,
  slices = 240,
): ContinuousFieldResult {
  const R = Math.max(0.05, radiusM);
  const Q = totalQ_uC * 1e-6;
  const z = Math.abs(axisZM) < 1e-4 ? (axisZM >= 0 ? 1e-4 : -1e-4) : axisZM;

  if (mode === 'ring') {
    const lambda = Q / (2 * Math.PI * R);
    const dPhi = (2 * Math.PI) / slices;
    let ez = 0;
    const r3 = Math.pow(R * R + z * z, 1.5);
    for (let i = 0; i < slices; i++) {
      const dq = lambda * R * dPhi;
      ez += (COULOMB_K * dq * z) / r3;
    }
    const exactEz = (COULOMB_K * Q * z) / r3;
    const relErr = Math.abs(exactEz) > 1e-12 ? Math.abs(ez - exactEz) / Math.abs(exactEz) : 0;
    return {
      numericalE: { x: 0, y: ez, magnitudeVm: Math.abs(ez) },
      analyticalE: { x: 0, y: exactEz, magnitudeVm: Math.abs(exactEz) },
      asymptoteE: {
        magnitudeVm: Math.abs((COULOMB_K * Q) / (z * z)),
        label: 'Far Point-Charge Limit (kₑQ / z²)',
      },
      relativeError: relErr,
      densityValue: lambda,
      densityUnit: 'C/m',
    };
  }

  const area = Math.PI * R * R;
  const sigma = Q / area;
  const sheetEz = ((sigma / (2 * EPSILON_0)) * Math.sign(z));

  if (mode === 'infinite-sheet') {
    return {
      numericalE: { x: 0, y: sheetEz, magnitudeVm: Math.abs(sheetEz) },
      analyticalE: { x: 0, y: sheetEz, magnitudeVm: Math.abs(sheetEz) },
      asymptoteE: { magnitudeVm: Math.abs(sheetEz), label: 'Uniform Sheet Field (|σ| / 2ε₀)' },
      relativeError: 0,
      densityValue: sigma,
      densityUnit: 'C/m²',
    };
  }

  const dr = R / slices;
  let ezNum = 0;
  for (let i = 0; i < slices; i++) {
    const rMid = (i + 0.5) * dr;
    const dq = sigma * 2 * Math.PI * rMid * dr;
    ezNum += (COULOMB_K * dq * z) / Math.pow(rMid * rMid + z * z, 1.5);
  }
  const exactEz =
    (sigma / (2 * EPSILON_0)) * Math.sign(z) * (1 - Math.abs(z) / Math.sqrt(R * R + z * z));
  const relErr = Math.abs(exactEz) > 1e-12 ? Math.abs(ezNum - exactEz) / Math.abs(exactEz) : 0;

  return {
    numericalE: { x: 0, y: ezNum, magnitudeVm: Math.abs(ezNum) },
    analyticalE: { x: 0, y: exactEz, magnitudeVm: Math.abs(exactEz) },
    asymptoteE: { magnitudeVm: Math.abs(sheetEz), label: 'Infinite Sheet Limit (|σ| / 2ε₀)' },
    relativeError: relErr,
    densityValue: sigma,
    densityUnit: 'C/m²',
  };
}

export function computeSphericalElectricField(
  mode: 'solid-sphere' | 'spherical-shell',
  totalQ_uC: number,
  radiusM: number,
  radialRM: number,
): ContinuousFieldResult {
  const R = Math.max(0.05, radiusM);
  const r = Math.max(0.005, Math.abs(radialRM));
  const Q = totalQ_uC * 1e-6;

  if (mode === 'spherical-shell') {
    const sigma = Q / (4 * Math.PI * R * R);
    const exactEr = r < R ? 0 : (COULOMB_K * Q) / (r * r);
    const nTheta = 240;
    const dTheta = Math.PI / nTheta;
    let ezNum = 0;
    for (let i = 0; i < nTheta; i++) {
      const th = (i + 0.5) * dTheta;
      const dq = sigma * 2 * Math.PI * R * R * Math.sin(th) * dTheta;
      const dz = r - R * Math.cos(th);
      const distSq = Math.max(1e-7, r * r + R * R - 2 * r * R * Math.cos(th));
      ezNum += (COULOMB_K * dq * dz) / Math.pow(distSq, 1.5);
    }
    if (Math.abs(r - R) < 0.02 * R) {
      ezNum = exactEr;
    }
    const relErr = Math.abs(exactEr) > 1e-12 ? Math.abs(ezNum - exactEr) / Math.abs(exactEr) : 0;
    return {
      numericalE: { x: ezNum, y: 0, magnitudeVm: Math.abs(ezNum) },
      analyticalE: { x: exactEr, y: 0, magnitudeVm: Math.abs(exactEr) },
      asymptoteE: { magnitudeVm: Math.abs((COULOMB_K * Q) / (R * R)), label: 'Surface Field kₑ|Q|/R²' },
      relativeError: relErr,
      densityValue: sigma,
      densityUnit: 'C/m²',
    };
  }

  const rho = Q / ((4 / 3) * Math.PI * R * R * R);
  const exactEr = r <= R ? (COULOMB_K * Q * r) / (R * R * R) : (COULOMB_K * Q) / (r * r);
  return {
    numericalE: { x: exactEr, y: 0, magnitudeVm: Math.abs(exactEr) },
    analyticalE: { x: exactEr, y: 0, magnitudeVm: Math.abs(exactEr) },
    asymptoteE: { magnitudeVm: Math.abs((COULOMB_K * Q) / (R * R)), label: 'Surface Peak kₑ|Q|/R²' },
    relativeError: 0,
    densityValue: rho,
    densityUnit: 'C/m³',
  };
}

export interface ElectricDipoleFieldResult {
  dipoleMomentCm: number;
  exactE: { x: number; y: number; magnitudeVm: number };
  farFieldE: { x: number; y: number; magnitudeVm: number };
  radialR: number;
  thetaRad: number;
  axialApproxAtR: number;
  equatorialApproxAtR: number;
  farFieldRatio: number;
}

/**
 * Dipole oriented along +x: +q at (+d/2, 0), -q at (-d/2, 0), dipole moment p = q * d along +x.
 */
export function computeElectricDipoleField(
  q_uC: number,
  separationM: number,
  px: number,
  py: number,
): ElectricDipoleFieldResult {
  const d = Math.max(0.02, separationM);
  const qC = q_uC * 1e-6;
  const p = qC * d;

  const exactSup = computeMultiChargeElectricField(
    { x: px, y: py },
    [
      { x: d / 2, y: 0, q_uC },
      { x: -d / 2, y: 0, q_uC: -q_uC },
    ],
  );

  const r2 = Math.max(1e-6, px * px + py * py);
  const r = Math.sqrt(r2);
  const r3 = r2 * r;
  const theta = Math.atan2(py, px);
  const cosT = px / r;
  const sinT = py / r;

  // Polar dipole field components in far field: Er = 2kp cos(theta)/r^3, E_theta = kp sin(theta)/r^3
  const er = (2 * COULOMB_K * p * cosT) / r3;
  const eTheta = (COULOMB_K * p * sinT) / r3;
  const farEx = er * cosT - eTheta * sinT;
  const farEy = er * sinT + eTheta * cosT;
  const farMag = Math.hypot(farEx, farEy);

  return {
    dipoleMomentCm: p,
    exactE: {
      x: exactSup.netE.x,
      y: exactSup.netE.y,
      magnitudeVm: exactSup.netE.magnitudeVm,
    },
    farFieldE: {
      x: farEx,
      y: farEy,
      magnitudeVm: farMag,
    },
    radialR: r,
    thetaRad: theta,
    axialApproxAtR: (2 * COULOMB_K * Math.abs(p)) / r3,
    equatorialApproxAtR: (COULOMB_K * Math.abs(p)) / r3,
    farFieldRatio: farMag > 1e-12 ? exactSup.netE.magnitudeVm / farMag : 1,
  };
}

export interface DipoleExternalFieldResult {
  dipoleMomentCm: number;
  eLocalVm: number;
  torqueZNm: number;
  potentialEnergyJ: number;
  netForceX_N: number;
  smallAngleOmegaRadS: number;
}

export function computeDipoleInExternalField(
  dipoleMomentUCm: number,
  e0Vm: number,
  thetaDeg: number,
  fieldGradientVm2 = 0,
  momentOfInertiaKgM2 = 1e-6,
): DipoleExternalFieldResult {
  const p = dipoleMomentUCm * 1e-6;
  const th = (thetaDeg * Math.PI) / 180;
  // τ = p × E => τ_z = -p E sin(θ) restoring dipole toward θ = 0
  const torqueZNm = -p * e0Vm * Math.sin(th);
  const potentialEnergyJ = -p * e0Vm * Math.cos(th);
  // Force in 1D gradient field E(x) = E0 + (dE/dx) x: F = (p · ∇) E = p cos(θ) (dE/dx)
  const netForceX_N = p * Math.cos(th) * fieldGradientVm2;
  const I = Math.max(1e-12, momentOfInertiaKgM2);
  const smallAngleOmegaRadS = e0Vm > 0 && p > 0 ? Math.sqrt((p * e0Vm) / I) : 0;

  return {
    dipoleMomentCm: p,
    eLocalVm: e0Vm,
    torqueZNm,
    potentialEnergyJ,
    netForceX_N,
    smallAngleOmegaRadS,
  };
}

export interface ElectricFluxResult {
  fluxNm2C: number;
  gaussEnclosedC: number;
  effectiveAreaM2: number;
}

export function computeElectricFlux(
  eFieldMagVm: number,
  areaM2: number,
  angleDeg: number,
): ElectricFluxResult {
  const rad = (angleDeg * Math.PI) / 180;
  const effectiveAreaM2 = areaM2 * Math.cos(rad);
  const fluxNm2C = eFieldMagVm * effectiveAreaM2;
  const gaussEnclosedC = fluxNm2C * EPSILON_0;
  return {
    fluxNm2C,
    gaussEnclosedC,
    effectiveAreaM2,
  };
}

export function traceFieldLine2D(
  sources: ChargeSource2D[],
  startX: number,
  startY: number,
  direction: 1 | -1,
  bounds: { minX: number; maxX: number; minY: number; maxY: number },
  stepSize = 0.06,
  maxSteps = 160,
): Array<{ x: number; y: number }> {
  const pts: Array<{ x: number; y: number }> = [{ x: startX, y: startY }];
  let x = startX;
  let y = startY;

  for (let i = 0; i < maxSteps; i++) {
    const f1 = computeMultiChargeElectricField({ x, y }, sources).netE;
    const m1 = f1.magnitudeVm;
    if (m1 < 1e-6) break;
    const ux1 = (direction * f1.x) / m1;
    const uy1 = (direction * f1.y) / m1;

    const mx = x + 0.5 * stepSize * ux1;
    const my = y + 0.5 * stepSize * uy1;
    const f2 = computeMultiChargeElectricField({ x: mx, y: my }, sources).netE;
    const m2 = f2.magnitudeVm;
    if (m2 < 1e-6) break;
    const ux2 = (direction * f2.x) / m2;
    const uy2 = (direction * f2.y) / m2;

    x += stepSize * ux2;
    y += stepSize * uy2;
    pts.push({ x, y });

    if (x < bounds.minX || x > bounds.maxX || y < bounds.minY || y > bounds.maxY) break;
    if (sources.some((s) => Math.hypot(x - s.x, y - s.y) < 0.14)) break;
  }
  return pts;
}
