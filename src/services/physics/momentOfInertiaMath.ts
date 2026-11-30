export type StandardInertiaShape =
  | 'rod-center'
  | 'rod-end'
  | 'ring-axis'
  | 'ring-diameter'
  | 'disk-axis'
  | 'disk-diameter'
  | 'annular-cylinder'
  | 'solid-cylinder'
  | 'solid-cylinder-perp-cm'
  | 'solid-sphere'
  | 'spherical-shell';

export interface DiscreteMass2D {
  m: number;
  x: number;
  y: number;
}

export interface DiscreteMass3D {
  m: number;
  x: number;
  y: number;
  z: number;
}

export interface CompositePart2D {
  label: string;
  mass: number; // negative mass represents a drilled cutout / hole
  xCm: number;
  yCm: number;
  iCm: number; // self-inertia about part's own CM (negative if cutout)
}

export function discreteInertiaAndGyration(
  particles: DiscreteMass2D[],
  axisX = 0,
  axisY = 0,
): {
  totalMass: number;
  inertia: number;
  radiusOfGyration: number;
  terms: { m: number; r: number; contribution: number }[];
} {
  let totalMass = 0;
  let inertia = 0;
  const terms = particles.map((p) => {
    const r = Math.hypot(p.x - axisX, p.y - axisY);
    const contribution = p.m * r * r;
    totalMass += p.m;
    inertia += contribution;
    return { m: p.m, r, contribution };
  });

  const radiusOfGyration = totalMass > 0 && inertia >= 0 ? Math.sqrt(inertia / totalMass) : 0;
  return { totalMass, inertia, radiusOfGyration, terms };
}

export function parallelAxisInertia(
  iCm: number,
  mass: number,
  d: number,
): {
  iParallel: number;
  shiftTerm: number;
  ratioToCm: number;
  radiusOfGyration: number;
} {
  const shiftTerm = mass * d * d;
  const iParallel = iCm + shiftTerm;
  const ratioToCm = iCm > 0 ? iParallel / iCm : 0;
  const radiusOfGyration = mass > 0 && iParallel >= 0 ? Math.sqrt(iParallel / mass) : 0;
  return { iParallel, shiftTerm, ratioToCm, radiusOfGyration };
}

export function perpendicularAxisInertia(
  ix: number,
  iy: number,
): {
  iz: number;
} {
  return { iz: ix + iy };
}

export function standardShapeInertia(
  shape: StandardInertiaShape,
  mass: number,
  param1: number, // R or L
  param2 = 0.5, // inner radius R1 for annular-cylinder, or length L for solid-cylinder-perp-cm
  axisOffsetD = 0,
): {
  iCm: number;
  iShifted: number;
  shapeFactor: number; // I_cm / (M * param1^2)
  radiusOfGyrationCm: number;
  radiusOfGyrationShifted: number;
  inclineAccelFactor: number; // 1 / (1 + shapeFactor) for rolling without slipping
} {
  let iCm = 0;
  let shapeFactor = 1;
  switch (shape) {
    case 'rod-center':
      shapeFactor = 1 / 12;
      iCm = shapeFactor * mass * param1 * param1;
      break;
    case 'rod-end':
      shapeFactor = 1 / 3;
      iCm = shapeFactor * mass * param1 * param1;
      break;
    case 'ring-axis':
      shapeFactor = 1;
      iCm = mass * param1 * param1;
      break;
    case 'ring-diameter':
      shapeFactor = 0.5;
      iCm = 0.5 * mass * param1 * param1;
      break;
    case 'disk-axis':
      shapeFactor = 0.5;
      iCm = 0.5 * mass * param1 * param1;
      break;
    case 'disk-diameter':
      shapeFactor = 0.25;
      iCm = 0.25 * mass * param1 * param1;
      break;
    case 'annular-cylinder': {
      const rOuter = Math.max(param1, param2);
      const rInner = Math.min(param1, param2);
      iCm = 0.5 * mass * (rInner * rInner + rOuter * rOuter);
      shapeFactor = rOuter > 0 ? iCm / (mass * rOuter * rOuter) : 0;
      break;
    }
    case 'solid-cylinder':
      shapeFactor = 0.5;
      iCm = 0.5 * mass * param1 * param1;
      break;
    case 'solid-cylinder-perp-cm':
      iCm = 0.25 * mass * param1 * param1 + (1 / 12) * mass * param2 * param2;
      shapeFactor = param1 > 0 ? iCm / (mass * param1 * param1) : 0;
      break;
    case 'solid-sphere':
      shapeFactor = 0.4;
      iCm = 0.4 * mass * param1 * param1;
      break;
    case 'spherical-shell':
      shapeFactor = 2 / 3;
      iCm = (2 / 3) * mass * param1 * param1;
      break;
  }

  const iShifted = iCm + mass * axisOffsetD * axisOffsetD;
  const radiusOfGyrationCm = mass > 0 && iCm >= 0 ? Math.sqrt(iCm / mass) : 0;
  const radiusOfGyrationShifted = mass > 0 && iShifted >= 0 ? Math.sqrt(iShifted / mass) : 0;
  const inclineAccelFactor = 1 / (1 + shapeFactor);

  return {
    iCm,
    iShifted,
    shapeFactor,
    radiusOfGyrationCm,
    radiusOfGyrationShifted,
    inclineAccelFactor,
  };
}

export function rodIntegralApproximation(
  mass: number,
  length: number,
  axisFracFromLeft: number, // 0 = left end, 0.5 = center, 1 = right end
  nBins: number,
): {
  exactI: number;
  riemannI: number;
  relErrorPct: number;
  radiusOfGyration: number;
  bins: { xMid: number; r: number; dm: number; di: number }[];
} {
  const n = Math.max(1, Math.round(nBins));
  const dx = length / n;
  const dm = mass / n;
  const axisX = axisFracFromLeft * length;

  let riemannI = 0;
  const bins: { xMid: number; r: number; dm: number; di: number }[] = [];
  for (let i = 0; i < n; i++) {
    const xMid = (i + 0.5) * dx;
    const r = xMid - axisX;
    const di = dm * r * r;
    riemannI += di;
    bins.push({ xMid, r, dm, di });
  }

  const dFromCm = (axisFracFromLeft - 0.5) * length;
  const exactI = (1 / 12) * mass * length * length + mass * dFromCm * dFromCm;
  const relErrorPct = exactI > 0 ? (Math.abs(riemannI - exactI) / exactI) * 100 : 0;
  const radiusOfGyration = mass > 0 ? Math.sqrt(exactI / mass) : 0;

  return { exactI, riemannI, relErrorPct, radiusOfGyration, bins };
}

export function diskIntegralApproximation(
  mass: number,
  radius: number,
  nRings: number,
): {
  exactI: number;
  riemannI: number;
  relErrorPct: number;
  rings: { rMid: number; dm: number; di: number }[];
} {
  const n = Math.max(1, Math.round(nRings));
  const dr = radius / n;
  const sigma = radius > 0 ? mass / (Math.PI * radius * radius) : 0;
  let riemannI = 0;
  const rings: { rMid: number; dm: number; di: number }[] = [];

  for (let i = 0; i < n; i++) {
    const r1 = i * dr;
    const r2 = (i + 1) * dr;
    const rMid = 0.5 * (r1 + r2);
    const dm = sigma * Math.PI * (r2 * r2 - r1 * r1);
    const di = dm * rMid * rMid;
    riemannI += di;
    rings.push({ rMid, dm, di });
  }

  const exactI = 0.5 * mass * radius * radius;
  const relErrorPct = exactI > 0 ? (Math.abs(riemannI - exactI) / exactI) * 100 : 0;
  return { exactI, riemannI, relErrorPct, rings };
}

export function compositeBodyInertia(parts: CompositePart2D[]): {
  totalMass: number;
  xCmSys: number;
  yCmSys: number;
  iOrigin: number;
  iCmSys: number;
  radiusOfGyrationCm: number;
  breakdown: { label: string; mass: number; dToSysCm: number; iSelf: number; mD2: number; contributionCm: number }[];
} {
  const totalMass = parts.reduce((acc, p) => acc + p.mass, 0);
  const mx = parts.reduce((acc, p) => acc + p.mass * p.xCm, 0);
  const my = parts.reduce((acc, p) => acc + p.mass * p.yCm, 0);
  const xCmSys = Math.abs(totalMass) > 1e-9 ? mx / totalMass : 0;
  const yCmSys = Math.abs(totalMass) > 1e-9 ? my / totalMass : 0;

  let iOrigin = 0;
  let iCmSys = 0;
  const breakdown = parts.map((p) => {
    const r0Sq = p.xCm * p.xCm + p.yCm * p.yCm;
    iOrigin += p.iCm + p.mass * r0Sq;

    const dToSysCm = Math.hypot(p.xCm - xCmSys, p.yCm - yCmSys);
    const mD2 = p.mass * dToSysCm * dToSysCm;
    const contributionCm = p.iCm + mD2;
    iCmSys += contributionCm;
    return {
      label: p.label,
      mass: p.mass,
      dToSysCm,
      iSelf: p.iCm,
      mD2,
      contributionCm,
    };
  });

  const radiusOfGyrationCm = totalMass > 0 && iCmSys >= 0 ? Math.sqrt(iCmSys / totalMass) : 0;
  return { totalMass, xCmSys, yCmSys, iOrigin, iCmSys, radiusOfGyrationCm, breakdown };
}

export function inertiaTensorAndPrincipal(
  particles: DiscreteMass3D[],
  omega: { x: number; y: number; z: number } = { x: 0, y: 0, z: 1 },
): {
  ixx: number;
  iyy: number;
  izz: number;
  ixy: number; // -sum(m x y)
  ixz: number; // -sum(m x z)
  iyz: number; // -sum(m y z)
  pxy: number; // +sum(m x y) product of inertia
  pxz: number;
  pyz: number;
  angularMomentum: { x: number; y: number; z: number };
  kineticEnergy: number;
  axisInertia: number;
  misalignmentDeg: number;
  principal2DAngleDeg: number;
  principalI1: number;
  principalI2: number;
} {
  let ixx = 0;
  let iyy = 0;
  let izz = 0;
  let pxy = 0;
  let pxz = 0;
  let pyz = 0;

  for (const p of particles) {
    ixx += p.m * (p.y * p.y + p.z * p.z);
    iyy += p.m * (p.x * p.x + p.z * p.z);
    izz += p.m * (p.x * p.x + p.y * p.y);
    pxy += p.m * p.x * p.y;
    pxz += p.m * p.x * p.z;
    pyz += p.m * p.y * p.z;
  }

  const ixy = -pxy;
  const ixz = -pxz;
  const iyz = -pyz;

  const lx = ixx * omega.x + ixy * omega.y + ixz * omega.z;
  const ly = ixy * omega.x + iyy * omega.y + iyz * omega.z;
  const lz = ixz * omega.x + iyz * omega.y + izz * omega.z;

  const kineticEnergy = 0.5 * (omega.x * lx + omega.y * ly + omega.z * lz);
  const wMag = Math.hypot(omega.x, omega.y, omega.z);
  const lMag = Math.hypot(lx, ly, lz);
  const axisInertia = wMag > 1e-9 ? (omega.x * lx + omega.y * ly + omega.z * lz) / (wMag * wMag) : 0;

  let misalignmentDeg = 0;
  if (wMag > 1e-9 && lMag > 1e-9) {
    const cosAngle = Math.max(-1, Math.min(1, (omega.x * lx + omega.y * ly + omega.z * lz) / (wMag * lMag)));
    misalignmentDeg = (Math.acos(cosAngle) * 180) / Math.PI;
  }

  // Planar 2D principal moments & angle for xy symmetry
  const avg = 0.5 * (ixx + iyy);
  const diff = 0.5 * (ixx - iyy);
  const rad = Math.hypot(diff, pxy);
  const principalI1 = avg - rad;
  const principalI2 = avg + rad;
  const principal2DAngleRad = Math.abs(pxy) < 1e-10 && Math.abs(iyy - ixx) < 1e-10
    ? 0
    : 0.5 * Math.atan2(2 * pxy, iyy - ixx);
  const principal2DAngleDeg = (principal2DAngleRad * 180) / Math.PI;

  return {
    ixx,
    iyy,
    izz,
    ixy,
    ixz,
    iyz,
    pxy,
    pxz,
    pyz,
    angularMomentum: { x: lx, y: ly, z: lz },
    kineticEnergy,
    axisInertia,
    misalignmentDeg,
    principal2DAngleDeg,
    principalI1,
    principalI2,
  };
}
