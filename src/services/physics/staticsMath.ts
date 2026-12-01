export const DEFAULT_GRAVITY = 9.81;

export interface Force2DInput {
  fx: number;
  fy: number;
  x: number;
  y: number;
}

export interface ConcurrentCablesResult {
  weightN: number;
  t1: number;
  t2: number;
  t1x: number;
  t1y: number;
  t2x: number;
  t2y: number;
  sumFx: number;
  sumFy: number;
}

/**
 * Solves static equilibrium for a weight W suspended by two cables:
 * Cable 1 goes up-left at angle alphaDeg above -x axis (0 < alphaDeg < 90).
 * Cable 2 goes up-right at angle betaDeg above +x axis (0 < betaDeg < 90).
 */
export function solveConcurrentCables(
  massKg: number,
  alphaDeg: number,
  betaDeg: number,
  g = DEFAULT_GRAVITY,
): ConcurrentCablesResult {
  const m = Math.max(0.1, massKg);
  const weightN = m * g;
  const a = (Math.min(85, Math.max(5, alphaDeg)) * Math.PI) / 180;
  const b = (Math.min(85, Math.max(5, betaDeg)) * Math.PI) / 180;

  // T1 cos(a) = T2 cos(b) -> T1 = T2 * cos(b) / cos(a)
  // T1 sin(a) + T2 sin(b) = W -> T2 * (cos(b)*tan(a) + sin(b)) = W
  // Note sin(a + b) = sin(a)cos(b) + cos(a)sin(b)
  const denom = Math.sin(a + b);
  const t1 = (weightN * Math.cos(b)) / denom;
  const t2 = (weightN * Math.cos(a)) / denom;

  const t1x = -t1 * Math.cos(a);
  const t1y = t1 * Math.sin(a);
  const t2x = t2 * Math.cos(b);
  const t2y = t2 * Math.sin(b);

  return {
    weightN,
    t1,
    t2,
    t1x,
    t1y,
    t2x,
    t2y,
    sumFx: t1x + t2x,
    sumFy: t1y + t2y - weightN,
  };
}

export interface CoupleMomentResult {
  torqueAboutOrigin: number;
  torqueAboutPivot: number;
  forcePlusTorqueAboutPivot: number;
  forceMinusTorqueAboutPivot: number;
  perpendicularArm: number;
  isPureCouple: boolean;
}

/**
 * Evaluates the moment about origin (0,0) and arbitrary pivot (px, py)
 * for a pair of forces forming a pure couple (F at +d/2, -F at -d/2 along x, rotated by forceAngleDeg),
 * or an asymmetric second force when ratio != 1.
 */
export function evaluateCoupleAndMoment(
  forceN: number,
  separationM: number,
  forceAngleDeg: number,
  pivotX: number,
  pivotY: number,
  secondForceScale = 1,
): CoupleMomentResult {
  const f = Math.max(0, forceN);
  const d = Math.max(0, separationM);
  const rad = (forceAngleDeg * Math.PI) / 180;
  const fx = f * Math.cos(rad);
  const fy = f * Math.sin(rad);

  // Force +F acts at (+d/2, 0), Force -s*F acts at (-d/2, 0)
  const x1 = d / 2;
  const y1 = 0;
  const x2 = -d / 2;
  const y2 = 0;

  const fx2 = -secondForceScale * fx;
  const fy2 = -secondForceScale * fy;

  const tau1O = x1 * fy - y1 * fx;
  const tau2O = x2 * fy2 - y2 * fx2;
  const torqueAboutOrigin = tau1O + tau2O;

  const tau1P = (x1 - pivotX) * fy - (y1 - pivotY) * fx;
  const tau2P = (x2 - pivotX) * fy2 - (y2 - pivotY) * fx2;
  const torqueAboutPivot = tau1P + tau2P;

  return {
    torqueAboutOrigin,
    torqueAboutPivot,
    forcePlusTorqueAboutPivot: tau1P,
    forceMinusTorqueAboutPivot: tau2P,
    perpendicularArm: d * Math.abs(Math.sin(rad)),
    isPureCouple: Math.abs(secondForceScale - 1) < 1e-6,
  };
}

/**
 * Reduces any set of 2D coplanar forces to an equivalent force-couple system at reference point (rx, ry).
 */
export function reduceForceCoupleSystem(
  forces: Force2DInput[],
  refX = 0,
  refY = 0,
): { netFx: number; netFy: number; netMagnitude: number; netTorqueAboutRef: number } {
  let netFx = 0;
  let netFy = 0;
  let netTorqueAboutRef = 0;

  for (const f of forces) {
    netFx += f.fx;
    netFy += f.fy;
    netTorqueAboutRef += (f.x - refX) * f.fy - (f.y - refY) * f.fx;
  }

  return {
    netFx,
    netFy,
    netMagnitude: Math.hypot(netFx, netFy),
    netTorqueAboutRef,
  };
}

export interface CompositeCentroidResult {
  totalArea: number;
  baseArea: number;
  cutoutArea: number;
  xCentroid: number;
  yCentroid: number;
  baseCx: number;
  baseCy: number;
  holeCx: number;
  holeCy: number;
}

/**
 * Computes centroid of a uniform rectangular plate [0, W] x [0, H] with a circular cutout
 * of radius rHole centered at (holeCx, holeCy).
 */
export function computePlateWithCutoutCentroid(
  plateW: number,
  plateH: number,
  rHole: number,
  holeCx: number,
  holeCy: number,
): CompositeCentroidResult {
  const W = Math.max(0.5, plateW);
  const H = Math.max(0.5, plateH);
  const maxR = Math.min(W, H) * 0.42;
  const r = Math.min(Math.max(0, rHole), maxR);
  const cx = Math.min(Math.max(holeCx, r + 0.05), W - r - 0.05);
  const cy = Math.min(Math.max(holeCy, r + 0.05), H - r - 0.05);

  const baseArea = W * H;
  const baseCx = W / 2;
  const baseCy = H / 2;
  const cutoutArea = Math.PI * r * r;
  const totalArea = baseArea - cutoutArea;

  const xCentroid = (baseArea * baseCx - cutoutArea * cx) / totalArea;
  const yCentroid = (baseArea * baseCy - cutoutArea * cy) / totalArea;

  return {
    totalArea,
    baseArea,
    cutoutArea,
    xCentroid,
    yCentroid,
    baseCx,
    baseCy,
    holeCx: cx,
    holeCy: cy,
  };
}

export interface CenterOfGravityGradientResult {
  yCm: number;
  yCg: number;
  deltaY: number;
  totalWeight: number;
  cmMass: number;
}

/**
 * Compares Center of Mass vs. Center of Gravity for a uniform vertical column of height H
 * in a linear gravitational gradient g(y) = g0 * (1 - alpha * y), where alpha in [0, 0.08]/m.
 * Exact analytic integral:
 *   y_CM = H / 2
 *   y_CG = (int_0^H y (1 - alpha y) dy) / (int_0^H (1 - alpha y) dy)
 *        = (H^2 / 2 - alpha H^3 / 3) / (H - alpha H^2 / 2)
 */
export function computeNonUniformGravityCg(
  heightM: number,
  massKg: number,
  gradientPerM: number,
  g0 = DEFAULT_GRAVITY,
): CenterOfGravityGradientResult {
  const H = Math.max(1, heightM);
  const M = Math.max(1, massKg);
  const maxAlpha = 0.85 / H;
  const alpha = Math.min(Math.max(0, gradientPerM), maxAlpha);

  const yCm = H / 2;
  const denom = 1 - 0.5 * alpha * H;
  const yCg = ((0.5 * H - (alpha * H * H) / 3) / denom);
  const totalWeight = M * g0 * denom;

  return {
    yCm,
    yCg,
    deltaY: yCg - yCm,
    totalWeight,
    cmMass: M,
  };
}

export interface LadderEquilibriumResult {
  normalFloor: number;
  normalWall: number;
  frictionFloorRequired: number;
  frictionWall: number;
  maxFloorFriction: number;
  isStable: boolean;
  slipSafetyRatio: number;
  minSafeAngleDeg: number;
  criticalClimbFraction: number;
}

/**
 * Solves static equilibrium for a uniform ladder (mass mLadder, length L) leaning at angle thetaDeg
 * above the horizontal floor against a wall (wall friction muWall, default 0 for smooth wall),
 * with a climber of mass mClimber positioned at fraction s in [0, 1] along the ladder from bottom.
 */
export function solveLeaningLadder(
  ladderMassKg: number,
  climberMassKg: number,
  climberFraction: number,
  thetaDeg: number,
  muFloor: number,
  muWall = 0,
  g = DEFAULT_GRAVITY,
): LadderEquilibriumResult {
  const mL = Math.max(1, ladderMassKg);
  const mC = Math.max(0, climberMassKg);
  const s = Math.min(1, Math.max(0, climberFraction));
  const thetaRad = (Math.min(86, Math.max(12, thetaDeg)) * Math.PI) / 180;
  const muF = Math.max(0.01, muFloor);
  const muW = Math.max(0, muWall);

  const wL = mL * g;
  const wC = mC * g;
  const totalW = wL + wC;
  const cotTheta = Math.cos(thetaRad) / Math.sin(thetaRad);

  // Moments about base contact:
  // Wall normal N_w * L sin(theta) + f_w * L cos(theta) = wL*(L/2)*cos(theta) + wC*(s*L)*cos(theta)
  // Assuming limiting or proportional wall friction f_w = muW * N_w upward when wall is rough:
  // N_w * (sin(theta) + muW * cos(theta)) = (0.5*wL + s*wC) * cos(theta)
  const effMoment = (0.5 * wL + s * wC) * Math.cos(thetaRad);
  const normalWall = effMoment / (Math.sin(thetaRad) + muW * Math.cos(thetaRad));
  const frictionWall = muW * normalWall;

  const normalFloor = totalW - frictionWall;
  const frictionFloorRequired = normalWall;
  const maxFloorFriction = muF * normalFloor;
  const isStable = frictionFloorRequired <= maxFloorFriction + 1e-9;
  const slipSafetyRatio = maxFloorFriction / Math.max(1e-6, frictionFloorRequired);

  // For smooth wall (muW = 0), minimum angle: tan(theta_min) = (0.5*wL + s*wC) / (muF * totalW)
  // With rough wall (muW > 0): N_w <= muF*(totalW - muW*N_w) -> N_w <= muF*totalW / (1 + muF*muW)
  const nWallMax = (muF * totalW) / (1 + muF * muW);
  // effMoment / (sin + muW cos) = nWallMax -> tan(theta_min) = (0.5*wL + s*wC)/nWallMax - muW
  const minTan = Math.max(0.01, (0.5 * wL + s * wC) / nWallMax - muW);
  const minSafeAngleDeg = (Math.atan(minTan) * 180) / Math.PI;

  // Max safe climb fraction s_max before slipping at current angle:
  // (0.5*wL + s_max*wC) * cot_eff <= nWallMax -> s_max = (nWallMax*(tan + muW) - 0.5*wL) / wC
  const criticalClimbFraction =
    wC > 1e-6
      ? (nWallMax * (Math.tan(thetaRad) + muW) - 0.5 * wL) / wC
      : isStable
        ? Infinity
        : 0;

  void cotTheta;
  return {
    normalFloor,
    normalWall,
    frictionFloorRequired,
    frictionWall,
    maxFloorFriction,
    isStable,
    slipSafetyRatio,
    minSafeAngleDeg,
    criticalClimbFraction,
  };
}

export interface BeamReactionsResult {
  reactionA: number;
  reactionB: number;
  totalLoad: number;
  maxShearN: number;
  maxMomentNm: number;
  shearAt: (x: number) => number;
  momentAt: (x: number) => number;
}

/**
 * Simply supported beam of span L (pin at x = 0, roller at x = L)
 * carrying a point load P downward at xLoad and uniform distributed load w (N/m) downward.
 */
export function solveSimplySupportedBeam(
  spanL: number,
  pointLoadN: number,
  pointLoadX: number,
  distributedLoadNpm: number,
): BeamReactionsResult {
  const L = Math.max(1, spanL);
  const P = Math.max(0, pointLoadN);
  const a = Math.min(L, Math.max(0, pointLoadX));
  const w = Math.max(0, distributedLoadNpm);

  const reactionB = (P * a + 0.5 * w * L * L) / L;
  const totalLoad = P + w * L;
  const reactionA = totalLoad - reactionB;

  const shearAt = (x: number) => {
    const xc = Math.min(L, Math.max(0, x));
    let v = reactionA - w * xc;
    if (xc > a) v -= P;
    return v;
  };

  const momentAt = (x: number) => {
    const xc = Math.min(L, Math.max(0, x));
    let m = reactionA * xc - 0.5 * w * xc * xc;
    if (xc > a) m -= P * (xc - a);
    return m;
  };

  const maxShearN = Math.max(Math.abs(reactionA), Math.abs(reactionB));

  // Sample to find peak bending moment (occurs either at x = a or where V(x) = 0)
  let maxMomentNm = momentAt(a);
  const xZeroLeft = w > 1e-6 ? reactionA / w : -1;
  if (xZeroLeft >= 0 && xZeroLeft <= a) {
    maxMomentNm = Math.max(maxMomentNm, momentAt(xZeroLeft));
  }
  const xZeroRight = w > 1e-6 ? (reactionA - P) / w : -1;
  if (xZeroRight >= a && xZeroRight <= L) {
    maxMomentNm = Math.max(maxMomentNm, momentAt(xZeroRight));
  }

  return {
    reactionA,
    reactionB,
    totalLoad,
    maxShearN,
    maxMomentNm,
    shearAt,
    momentAt,
  };
}

export interface TrussMemberResult {
  ax: number;
  ay: number;
  cy: number;
  /** Positive = Tension (T), Negative = Compression (C), 0 = Zero-force member */
  fAB: number;
  fBC: number;
  fAD: number;
  fDC: number;
  fBD: number;
  zeroForceMembers: string[];
}

/**
 * Solves a 4-joint, 5-member symmetric planar triangular truss:
 * A = (0, 0) pin, C = (span, 0) roller, D = (span/2, 0) bottom mid-joint, B = (span/2, height) apex.
 * External loads:
 * - pBottomN downward at joint D
 * - pApexN downward at apex joint B
 * - hApexN rightward horizontal wind load at apex joint B
 */
export function solveSymmetricTriangularTruss(
  spanM: number,
  heightM: number,
  pBottomN: number,
  pApexN: number,
  hApexN = 0,
): TrussMemberResult {
  const L = Math.max(1, spanM);
  const H = Math.max(0.5, heightM);
  const halfL = L / 2;
  const diag = Math.hypot(halfL, H);
  const cosTheta = halfL / diag;
  const sinTheta = H / diag;

  // Support reactions:
  // sum Fx = 0 -> Ax + hApex = 0 => Ax = -hApex
  const ax = -hApexN;
  // Moments about A: Cy * L - pBottom * (L/2) - pApex * (L/2) - hApex * H = 0
  const cy = (pBottomN * halfL + pApexN * halfL + hApexN * H) / L;
  const ay = pBottomN + pApexN - cy;

  // Joint D (bottom center):
  // Vertical: F_BD - pBottom = 0 => F_BD = pBottom (positive = tension)
  const fBD = pBottomN;

  // Joint A:
  // Vertical: Ay + F_AB * sin(theta) = 0 => F_AB = -Ay / sin(theta)
  const fAB = -ay / sinTheta;
  // Horizontal: Ax + F_AD + F_AB * cos(theta) = 0 => F_AD = -Ax - F_AB * cos(theta)
  const fAD = -ax - fAB * cosTheta;

  // Joint C:
  // Vertical: Cy + F_BC * sin(theta) = 0 => F_BC = -Cy / sin(theta)
  const fBC = -cy / sinTheta;
  // Horizontal: -F_DC - F_BC * cos(theta) = 0 => F_DC = -F_BC * cos(theta)
  const fDC = -fBC * cosTheta;

  const eps = 1e-6;
  const zeroForceMembers: string[] = [];
  if (Math.abs(fAB) < eps) zeroForceMembers.push('AB');
  if (Math.abs(fBC) < eps) zeroForceMembers.push('BC');
  if (Math.abs(fAD) < eps) zeroForceMembers.push('AD');
  if (Math.abs(fDC) < eps) zeroForceMembers.push('DC');
  if (Math.abs(fBD) < eps) zeroForceMembers.push('BD');

  return {
    ax,
    ay,
    cy,
    fAB,
    fBC,
    fAD,
    fDC,
    fBD,
    zeroForceMembers,
  };
}

export type BlockBehaviorMode = 'stationary' | 'slides-first' | 'tips-first';

export interface BlockStabilityResult {
  criticalSlideAngleDeg: number;
  criticalTipAngleDeg: number;
  willSlide: boolean;
  willTip: boolean;
  behavior: BlockBehaviorMode;
  stabilityCurvature: 'stable' | 'neutral' | 'unstable';
  comHeightM: number;
}

/**
 * Evaluates sliding vs. tipping stability for a uniform rectangular block of width w and height h
 * resting on an incline tilted at angle inclineDeg with static friction coefficient muStatic.
 * - Slides if tan(theta) > muStatic
 * - Tips if tan(theta) > w / h
 */
export function analyzeBlockStability(
  widthM: number,
  heightM: number,
  inclineDeg: number,
  muStatic: number,
): BlockStabilityResult {
  const w = Math.max(0.1, widthM);
  const h = Math.max(0.1, heightM);
  const thetaDeg = Math.min(85, Math.max(0, inclineDeg));
  const mu = Math.max(0.01, muStatic);

  const criticalSlideAngleDeg = (Math.atan(mu) * 180) / Math.PI;
  const criticalTipAngleDeg = (Math.atan(w / h) * 180) / Math.PI;

  const tanTheta = Math.tan((thetaDeg * Math.PI) / 180);
  const willSlide = tanTheta > mu + 1e-7;
  const willTip = tanTheta > w / h + 1e-7;

  let behavior: BlockBehaviorMode = 'stationary';
  if (willSlide && willTip) {
    behavior = criticalSlideAngleDeg <= criticalTipAngleDeg ? 'slides-first' : 'tips-first';
  } else if (willSlide) {
    behavior = 'slides-first';
  } else if (willTip) {
    behavior = 'tips-first';
  }

  const comHeightM = 0.5 * h * Math.cos((thetaDeg * Math.PI) / 180);
  const stabilityCurvature: 'stable' | 'neutral' | 'unstable' =
    Math.abs(thetaDeg - criticalTipAngleDeg) < 0.4
      ? 'neutral'
      : thetaDeg < criticalTipAngleDeg
        ? 'stable'
        : 'unstable';

  return {
    criticalSlideAngleDeg,
    criticalTipAngleDeg,
    willSlide,
    willTip,
    behavior,
    stabilityCurvature,
    comHeightM,
  };
}
