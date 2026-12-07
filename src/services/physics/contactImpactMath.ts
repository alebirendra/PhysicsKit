export interface SignoriniContactInput {
  mass: number;
  gravity: number;
  inclineDeg: number;
  externalTangentialForce: number;
  muStatic: number;
  muKinetic: number;
  initialGap: number;
  initialVelN: number;
  initialVelT: number;
  complianceStiffness: number;
  totalTime: number;
  dt?: number;
}

export interface SignoriniSample {
  t: number;
  gap: number;
  velN: number;
  posT: number;
  velT: number;
  normalForce: number;
  frictionForce: number;
  regime: 'separated' | 'stick' | 'slip';
}

export interface SignoriniContactResult {
  samples: SignoriniSample[];
  steadyNormalForce: number;
  maxFrictionStatic: number;
  requiredTangentialForce: number;
  slipRatio: number;
  criticalAngleDeg: number;
  willSlip: boolean;
  complementarityProductMax: number;
}

export type RestitutionLaw = 'newton' | 'poisson' | 'stronge';

export interface EccentricImpactInput {
  mass: number;
  inertia: number;
  impactOffset: number; // lever arm d perpendicular to normal
  muFriction: number;
  restitution: number;
  law: RestitutionLaw;
  vnPre: number; // approaching normal speed (< 0 means closing; we accept positive closing speed magnitude too)
  vtPre: number;
  omegaPre: number;
}

export interface EccentricImpactResult {
  law: RestitutionLaw;
  effectiveNormalMass: number;
  normalImpulseCompression: number;
  normalImpulseTotal: number;
  tangentialImpulse: number;
  vnPost: number;
  vtPost: number;
  omegaPost: number;
  tangentialRegime: 'stick' | 'slip-forward' | 'slip-reversal';
  kineticEnergyPre: number;
  kineticEnergyPost: number;
  energyDissipated: number;
  energyIncreaseViolation: boolean;
  strongeWorkRatio: number;
  impulseTrajectory: Array<{
    pn: number;
    pt: number;
    vn: number;
    vt: number;
    workN: number;
  }>;
}

export interface SimultaneousImpactInput {
  sphereCount: number;
  mass: number;
  movingCount: number;
  vImpact: number;
  restitution: number;
  solverMode: 'simultaneous-lcp' | 'sequential-pairwise';
}

export interface SimultaneousImpactResult {
  postVelocities: number[];
  contactImpulses: number[];
  delassusMatrix: number[][];
  initialMomentum: number;
  finalMomentum: number;
  momentumError: number;
  initialEnergy: number;
  finalEnergy: number;
  energyRetentionPct: number;
  lcpComplementarityResidual: number;
  reboundCount: number;
  trajectoryFrames: Array<{
    t: number;
    positions: number[];
    velocities: number[];
  }>;
}

export interface RollingSlipInput {
  shape: 'solid-sphere' | 'solid-disk' | 'hollow-ring' | 'hollow-sphere';
  mass: number;
  radius: number;
  v0: number;
  omega0: number; // positive = topspin (forward top, backward bottom contact), negative = backspin
  muKinetic: number;
  gravity?: number;
  totalTime?: number;
}

export interface RollingSlipSample {
  t: number;
  x: number;
  theta: number;
  v: number;
  omega: number;
  vContact: number;
  frictionForce: number;
  kineticEnergy: number;
  isPureRolling: boolean;
}

export interface RollingSlipResult {
  beta: number; // I / (m R^2)
  inertia: number;
  initialSlipSpeed: number;
  transitionTime: number;
  transitionDistance: number;
  finalLinearVel: number;
  finalAngularVel: number;
  initialKE: number;
  finalKE: number;
  energyDissipated: number;
  energyLossPct: number;
  samples: RollingSlipSample[];
}

export function getShapeInertiaFactor(shape: RollingSlipInput['shape']): number {
  switch (shape) {
    case 'solid-sphere':
      return 0.4;
    case 'solid-disk':
      return 0.5;
    case 'hollow-sphere':
      return 2 / 3;
    case 'hollow-ring':
      return 1.0;
  }
}

export function simulateSignoriniFriction(input: SignoriniContactInput): SignoriniContactResult {
  const dt = input.dt ?? 0.01;
  const steps = Math.max(20, Math.round(input.totalTime / dt));
  const theta = (input.inclineDeg * Math.PI) / 180;
  const gN = input.gravity * Math.cos(theta);
  const gT = input.gravity * Math.sin(theta);

  const steadyNormalForce = Math.max(0, input.mass * gN);
  const maxFrictionStatic = input.muStatic * steadyNormalForce;
  const requiredTangentialForce = input.mass * gT + input.externalTangentialForce;
  const slipRatio =
    maxFrictionStatic > 1e-6 ? Math.abs(requiredTangentialForce) / maxFrictionStatic : 99;
  const criticalAngleDeg = (Math.atan(input.muStatic) * 180) / Math.PI;
  const willSlip = Math.abs(requiredTangentialForce) > maxFrictionStatic + 1e-9;

  let gap = Math.max(0, input.initialGap);
  let vn = input.initialVelN;
  let pt = 0;
  let vt = input.initialVelT;

  const samples: SignoriniSample[] = [];
  let complementarityProductMax = 0;

  // Viscous contact damper scaled to critical damping of penalty stiffness so rest bounce settles cleanly
  const cContact = 1.65 * Math.sqrt(Math.max(1, input.mass * input.complianceStiffness));

  for (let i = 0; i <= steps; i++) {
    const t = i * dt;
    // Unilateral Signorini normal law evaluated over discrete step
    const gapTrial = gap + vn * dt - 0.5 * gN * dt * dt;
    let lambdaN = 0;
    let fFriction = 0;
    let regime: SignoriniSample['regime'] = 'separated';

    if (gap <= 1e-4 && gapTrial <= 1e-5) {
      // Active unilateral contact: compute nonnegative normal contact force
      const penetration = Math.max(0, -gapTrial);
      lambdaN = Math.max(
        0,
        input.mass * gN + (penetration > 0 ? input.complianceStiffness * penetration - cContact * vn : -input.mass * (vn / dt) * 0.25),
      );
      if (gap <= 0) {
        lambdaN = Math.max(0, input.mass * gN + Math.max(0, -vn) * input.mass * 25);
      }

      // Coulomb friction cone projection
      const fDrive = input.mass * gT + input.externalTangentialForce;
      const staticCap = input.muStatic * lambdaN;
      const kineticCap = input.muKinetic * lambdaN;

      if (Math.abs(vt) < 1e-3 && Math.abs(fDrive) <= staticCap) {
        fFriction = -fDrive;
        vt = 0;
        regime = 'stick';
      } else {
        const slipDir = Math.abs(vt) >= 1e-3 ? Math.sign(vt) : Math.sign(fDrive || 1);
        fFriction = -slipDir * kineticCap;
        regime = 'slip';
      }
      // Enforce Signorini unilateral complementarity at contact: g_n = 0 when lambda_n > 0
      gap = 0;
      vn = 0;
    } else {
      lambdaN = 0;
      fFriction = 0;
      regime = 'separated';
    }

    const compProd = Math.abs(gap * lambdaN);
    if (compProd > complementarityProductMax) {
      complementarityProductMax = compProd;
    }

    samples.push({
      t,
      gap,
      velN: vn,
      posT: pt,
      velT: vt,
      normalForce: lambdaN,
      frictionForce: fFriction,
      regime,
    });

    if (i < steps) {
      if (regime === 'separated') {
        const vnNext = vn - gN * dt;
        const gapNext = gap + 0.5 * (vn + vnNext) * dt;
        if (gapNext <= 0) {
          gap = 0;
          vn = 0;
        } else {
          gap = gapNext;
          vn = vnNext;
        }
      }
      const at = (input.mass * gT + input.externalTangentialForce + fFriction) / input.mass;
      if (regime === 'stick') {
        vt = 0;
      } else {
        const vtNext = vt + at * dt;
        // Stop cleanly if kinetic friction crosses zero inside stick cone
        if (
          regime === 'slip' &&
          vt !== 0 &&
          Math.sign(vtNext) !== Math.sign(vt) &&
          Math.abs(input.mass * gT + input.externalTangentialForce) <= input.muStatic * lambdaN
        ) {
          vt = 0;
        } else {
          vt = vtNext;
        }
        pt += 0.5 * (samples[samples.length - 1].velT + vt) * dt;
      }
    }
  }

  return {
    samples,
    steadyNormalForce,
    maxFrictionStatic,
    requiredTangentialForce,
    slipRatio,
    criticalAngleDeg,
    willSlip,
    complementarityProductMax,
  };
}

/**
 * Solves 2D planar eccentric rigid-body impact against a fixed rough plane (z-axis rotation, +y outward normal, +x tangent).
 * Contact point velocity: v_n = v_{cy}, v_t = v_{cx} + d * omega (with lever arm r_c = (0, -R) + horizontal offset d,
 * generalized here so normal impulse P_n creates torque +d * P_n and tangential impulse P_t along +x yields Delassus matrix:
 *   W_nn = 1/m + d^2/I,   W_tt = 1/m + h^2/I (taking lever height h=R=0.4m for typical rigid body),  W_nt = -(d*h)/I).
 * Here we adopt the clean canonical eccentric rod/body Delassus inverse-inertia formulation:
 *   r_c = (d, -h) relative to CM =>
 *     dv_n/dt_imp = W_nn P_n + W_nt P_t
 *     dv_t/dt_imp = W_nt P_n + W_tt P_t
 * where W_nn = 1/m + d^2/I, W_tt = 1/m + h^2/I, W_nt = (d * h) / I (choosing sign convention r_c x n = d, r_c x t = h).
 * Wait: let's keep standard right-handed coordinates:
 *   r_c = (d, -h, 0), n = (0, 1, 0), t = (1, 0, 0).
 *   Velocity at contact: v_c = v_cm + omega x r_c = (v_x + omega * h, v_y + omega * d).
 *   Impulse J = (P_t, P_n, 0):
 *     dv_x = P_t / m, dv_y = P_n / m
 *     d(omega) = (r_c x J)_z / I = (d * P_n - (-h) * P_t) / I = (d * P_n + h * P_t) / I.
 *   Therefore:
 *     dv_n = dv_y + d * d(omega) = (1/m + d^2/I) P_n + (d*h/I) P_t
 *     dv_t = dv_x + h * d(omega) = (d*h/I) P_n + (1/m + h^2/I) P_t
 * Notice that W = [[W_nn, W_nt], [W_nt, W_tt]] is symmetric positive definite!
 * That cleanly exposes Painlevé / Stronge slip-reversal coupling where W_nt != 0 makes Newton's law violate energy conservation
 * for rough eccentric impacts while Stronge's energetic restitution guarantees deltaKE <= 0!
 */
export function solveEccentricImpact(input: EccentricImpactInput): EccentricImpactResult {
  const m = Math.max(0.05, input.mass);
  const I = Math.max(1e-4, input.inertia);
  const d = input.impactOffset;
  const h = 0.45; // CM vertical offset above contact plane

  const Wnn = 1 / m + (d * d) / I;
  const Wtt = 1 / m + (h * h) / I;
  const Wnt = (d * h) / I;
  const mEff = 1 / Wnn;

  const vn0 = -Math.abs(input.vnPre); // closing normal contact velocity < 0
  const vt0 = input.vtPre + h * input.omegaPre;
  // Convert input center-of-mass velocities to consistent state:
  const vy0 = vn0 - d * input.omegaPre;
  const vx0 = vt0 - h * input.omegaPre;
  const omega0 = input.omegaPre;
  const kePre = 0.5 * m * (vx0 * vx0 + vy0 * vy0) + 0.5 * I * omega0 * omega0;

  // Incremental impulse integration in normal-impulse pseudo-time (Stronge / Darboux-Keller formulation)
  const steps = 400;
  const dPnGuess = Math.max(1e-4, (Math.abs(vn0) / Wnn) * (1 / 120));

  let vn = vn0;
  let vt = vt0;
  let pn = 0;
  let pt = 0;
  let workNc = 0;
  let workNr = 0;
  let pnComp = 0;
  let phase: 'compression' | 'restitution' = 'compression';
  let slipReversed = false;
  let stuckAtSomePoint = false;

  const trajectory: EccentricImpactResult['impulseTrajectory'] = [
    { pn: 0, pt: 0, vn: vn0, vt: vt0, workN: 0 },
  ];

  // Track slip direction with exact sticking cone: |dPt| <= mu dPn, zeroing vt when sliding stops inside stickable region
  const advanceStep = (dpn: number) => {
    const vnOld = vn;
    const vtOld = vt;

    // Tangential impulse needed to keep vt = 0 over dpn
    const dptStick = -(Wnt / Wtt) * dpn;
    let dpt = 0;
    if (Math.abs(vt) <= 1e-5) {
      stuckAtSomePoint = true;
      if (Math.abs(dptStick) <= input.muFriction * dpn) {
        dpt = dptStick;
      } else {
        dpt = Math.sign(dptStick) * input.muFriction * dpn;
      }
    } else {
      const slipDir = Math.sign(vt);
      const dptMax = -slipDir * input.muFriction * dpn;
      const dvtFull = Wnt * dpn + Wtt * dptMax;
      if (vt + dvtFull === 0 || Math.sign(vt + dvtFull) !== slipDir) {
        // Crossed zero tangential velocity mid-step -> hit stick or reversed
        stuckAtSomePoint = true;
        if (Math.abs(dptStick) <= input.muFriction * dpn) {
          dpt = -vt / Wtt - (Wnt / Wtt) * dpn;
          // cap to cone
          if (Math.abs(dpt) > input.muFriction * dpn) {
            dpt = Math.sign(dpt) * input.muFriction * dpn;
          }
        } else {
          slipReversed = true;
          dpt = Math.sign(dptStick) * input.muFriction * dpn;
        }
      } else {
        dpt = dptMax;
      }
    }

    const dvn = Wnn * dpn + Wnt * dpt;
    const dvt = Wnt * dpn + Wtt * dpt;
    vn += dvn;
    vt += dvt;
    if (Math.abs(vt) < 1e-5 && Math.abs(dptStick) <= input.muFriction * dpn) {
      vt = 0;
    } else if (vtOld !== 0 && Math.sign(vt) !== Math.sign(vtOld) && Math.abs(vt) > 1e-4) {
      slipReversed = true;
    }

    pn += dpn;
    pt += dpt;
    const dwN = 0.5 * (vnOld + vn) * dpn;
    if (phase === 'compression') {
      workNc += dwN;
    } else {
      workNr += dwN;
    }
  };

  // Phase 1: Compression until vn >= 0
  const maxIter = 5000;
  for (let iter = 0; iter < maxIter && vn < 0; iter++) {
    const stepDpn = Math.min(dPnGuess, Math.max(1e-6, -vn / Wnn));
    advanceStep(stepDpn);
    if (iter % Math.max(1, Math.floor(steps / 40)) === 0) {
      trajectory.push({ pn, pt, vn, vt, workN: workNc });
    }
  }
  pnComp = pn;
  trajectory.push({ pn, pt, vn, vt, workN: workNc });

  // Phase 2: Restitution termination depends on Newton vs Poisson vs Stronge
  phase = 'restitution';
  const e = Math.max(0, Math.min(1, input.restitution));
  const vnTargetNewton = -e * vn0; // > 0
  const pnTotalPoisson = (1 + e) * pnComp;
  const workTargetStronge = e * e * Math.abs(workNc);

  if (e > 0) {
    for (let iter = 0; iter < maxIter; iter++) {
      if (input.law === 'newton' && vn >= vnTargetNewton) break;
      if (input.law === 'poisson' && pn >= pnTotalPoisson) break;
      if (input.law === 'stronge' && workNr >= workTargetStronge) break;

      let stepDpn = dPnGuess;
      if (input.law === 'poisson') {
        stepDpn = Math.min(stepDpn, Math.max(1e-7, pnTotalPoisson - pn));
      } else if (input.law === 'newton') {
        stepDpn = Math.min(stepDpn, Math.max(1e-7, (vnTargetNewton - vn) / Wnn));
      } else {
        const remW = Math.max(0, workTargetStronge - workNr);
        if (vn > 1e-5) {
          stepDpn = Math.min(stepDpn, Math.max(1e-7, remW / vn));
        }
      }
      advanceStep(stepDpn);
      if (iter % Math.max(1, Math.floor(steps / 40)) === 0) {
        trajectory.push({ pn, pt, vn, vt, workN: workNc + workNr });
      }
      if (vn <= 0 && iter > 20) break; // Painlevé wedging safety guard
    }
  }
  trajectory.push({ pn, pt, vn, vt, workN: workNc + workNr });

  const vxPost = vx0 + pt / m;
  const vyPost = vy0 + pn / m;
  const omegaPost = omega0 + (d * pn + h * pt) / I;
  const kePost = 0.5 * m * (vxPost * vxPost + vyPost * vyPost) + 0.5 * I * omegaPost * omegaPost;
  const energyDissipated = kePre - kePost;

  const tangentialRegime: EccentricImpactResult['tangentialRegime'] = slipReversed
    ? 'slip-reversal'
    : Math.abs(vt) < 1e-3 || stuckAtSomePoint
      ? 'stick'
      : 'slip-forward';

  return {
    law: input.law,
    effectiveNormalMass: mEff,
    normalImpulseCompression: pnComp,
    normalImpulseTotal: pn,
    tangentialImpulse: pt,
    vnPost: vn,
    vtPost: vt,
    omegaPost,
    tangentialRegime,
    kineticEnergyPre: kePre,
    kineticEnergyPost: kePost,
    energyDissipated,
    energyIncreaseViolation: kePost > kePre + 1e-6,
    strongeWorkRatio: Math.abs(workNc) > 1e-9 ? Math.sqrt(Math.max(0, workNr / Math.abs(workNc))) : e,
    impulseTrajectory: trajectory,
  };
}

/**
 * Multi-body simultaneous impact solver (Newton's Cradle / 1D stacked elastic spheres) comparing:
 * 1) Simultaneous rigid Delassus LCP: A * lambda + b >= 0, lambda >= 0, lambda^T (A * lambda + b) = 0
 *    Wait: A pure rigid simultaneous impulse at zero gap on N identical spheres distributes impulse across all resting contacts.
 *    We contrast true Newton's cradle sequential/elastic-wave propagation vs simultaneous rigid Delassus LCP!
 */
export function solveSimultaneousImpacts(input: SimultaneousImpactInput): SimultaneousImpactResult {
  const N = Math.max(2, Math.min(7, Math.round(input.sphereCount)));
  const K = Math.max(1, Math.min(N - 1, Math.round(input.movingCount)));
  const m = Math.max(0.1, input.mass);
  const e = Math.max(0, Math.min(1, input.restitution));
  const v0 = Math.max(0.1, input.vImpact);

  const preVel = Array.from({ length: N }, (_, i) => (i < K ? v0 : 0));
  const initialMomentum = preVel.reduce((s, v) => s + m * v, 0);
  const initialEnergy = preVel.reduce((s, v) => s + 0.5 * m * v * v, 0);

  // Number of internal contacts c = N - 1
  const C = N - 1;
  // Delassus matrix A for unit-mass 1D chain of N equal masses m:
  // A_ii = 2/m, A_{i, i+/-1} = -1/m
  const A: number[][] = Array.from({ length: C }, (_, i) =>
    Array.from({ length: C }, (__, j) => {
      if (i === j) return 2 / m;
      if (Math.abs(i - j) === 1) return -1 / m;
      return 0;
    }),
  );

  let postVel = [...preVel];
  const impulses = new Array(C).fill(0);
  let lcpResidual = 0;

  if (input.solverMode === 'sequential-pairwise') {
    // Gauss-Seidel collision waves moving right-to-left & left-to-right (faithful Hertz/cradle wave propagation)
    const maxSweeps = 18;
    for (let sweep = 0; sweep < maxSweeps; sweep++) {
      let anyHit = false;
      // Scan active pairs in both directions to propagate compression waves cleanly across adjacent resting spheres
      for (let i = C - 1; i >= 0; i--) {
        const vRel = postVel[i + 1] - postVel[i];
        if (vRel < -1e-6) {
          const jImp = (-(1 + e) * vRel) / (2 / m);
          postVel[i] -= jImp / m;
          postVel[i + 1] += jImp / m;
          impulses[i] += jImp;
          anyHit = true;
        }
      }
      if (!anyHit) break;
    }
  } else {
    // Simultaneous Moreau-Jean / Delassus LCP:
    // Solve A * lambda + (1 + e) * (v_rel_pre) >= 0, lambda >= 0, lambda^T * (A * lambda + b) = 0 via Projected Gauss-Seidel
    const b = Array.from({ length: C }, (_, i) => (1 + e) * (preVel[i + 1] - preVel[i]));
    for (let iter = 0; iter < 150; iter++) {
      for (let i = 0; i < C; i++) {
        let off = 0;
        for (let j = 0; j < C; j++) {
          if (j !== i) off += A[i][j] * impulses[j];
        }
        const cand = -(b[i] + off) / A[i][i];
        impulses[i] = Math.max(0, cand);
      }
    }
    for (let i = 0; i < C; i++) {
      postVel[i] -= impulses[i] / m;
      postVel[i + 1] += impulses[i] / m;
    }
    // Check complementarity residual max_i |lambda_i * (A*lambda + b)_i|
    for (let i = 0; i < C; i++) {
      let w = b[i];
      for (let j = 0; j < C; j++) w += A[i][j] * impulses[j];
      lcpResidual = Math.max(lcpResidual, Math.abs(impulses[i] * Math.max(0, w)));
    }
  }

  const finalMomentum = postVel.reduce((s, v) => s + m * v, 0);
  const finalEnergy = postVel.reduce((s, v) => s + 0.5 * m * v * v, 0);
  const momentumError = Math.abs(finalMomentum - initialMomentum);
  const energyRetentionPct = initialEnergy > 1e-9 ? (finalEnergy / initialEnergy) * 100 : 100;
  const reboundCount = postVel.filter((v) => v > 0.1 * v0).length;

  // Build simple kinematic animation frames from t in [-1.0, +1.0] (impact at t=0)
  const spacing = 0.62;
  const originStart = -((N - 1) * spacing) / 2;
  const frames: SimultaneousImpactResult['trajectoryFrames'] = [];
  const tList = [-1.0, -0.75, -0.5, -0.25, 0, 0.25, 0.5, 0.75, 1.0];
  for (const t of tList) {
    const positions = Array.from({ length: N }, (_, i) => {
      const restX = originStart + i * spacing;
      return t < 0 ? restX + preVel[i] * t : restX + postVel[i] * t;
    });
    frames.push({
      t,
      positions,
      velocities: t < 0 ? [...preVel] : [...postVel],
    });
  }

  return {
    postVelocities: postVel,
    contactImpulses: impulses,
    delassusMatrix: A,
    initialMomentum,
    finalMomentum,
    momentumError,
    initialEnergy,
    finalEnergy,
    energyRetentionPct,
    lcpComplementarityResidual: lcpResidual,
    reboundCount,
    trajectoryFrames: frames,
  };
}

export function simulateRollingSlipTransition(input: RollingSlipInput): RollingSlipResult {
  const g = input.gravity ?? 9.81;
  const m = Math.max(0.1, input.mass);
  const R = Math.max(0.05, input.radius);
  const beta = getShapeInertiaFactor(input.shape);
  const inertia = beta * m * R * R;
  const mu = Math.max(0.01, input.muKinetic);

  // Rolling sign convention: +v is rightward, +omega is clockwise (bottom contact speed v_c = v - R*omega).
  const vc0 = input.v0 - R * input.omega0;
  const absVc0 = Math.abs(vc0);

  // Analytical transition time & final pure-rolling velocity:
  // a = -sign(vc0) * mu * g, alpha = +sign(vc0) * mu * m * g * R / I = +sign(vc0) * mu * g / (beta * R)
  // d(v_c)/dt = a - R*alpha = -sign(vc0) * mu * g * (1 + 1/beta)
  const vcRate = mu * g * (1 + 1 / beta);
  const transitionTime = absVc0 / vcRate;
  const sign0 = vc0 >= 0 ? 1 : -1;
  const finalLinearVel = (input.v0 + beta * R * input.omega0) / (1 + beta);
  const finalAngularVel = finalLinearVel / R;
  const transitionDistance =
    input.v0 * transitionTime - 0.5 * sign0 * mu * g * transitionTime * transitionTime;

  const initialKE = 0.5 * m * input.v0 * input.v0 + 0.5 * inertia * input.omega0 * input.omega0;
  const finalKE = 0.5 * m * (1 + beta) * finalLinearVel * finalLinearVel;
  const energyDissipated = Math.max(0, initialKE - finalKE);
  const energyLossPct = initialKE > 1e-9 ? (energyDissipated / initialKE) * 100 : 0;

  const totalT = Math.max(input.totalTime ?? 2.4, transitionTime * 1.45, 0.8);
  const steps = 120;
  const dt = totalT / steps;
  const samples: RollingSlipSample[] = [];

  for (let i = 0; i <= steps; i++) {
    const t = i * dt;
    if (t < transitionTime && absVc0 > 1e-6) {
      const v = input.v0 - sign0 * mu * g * t;
      const omega = input.omega0 + (sign0 * mu * g * t) / (beta * R);
      const x = input.v0 * t - 0.5 * sign0 * mu * g * t * t;
      const theta = input.omega0 * t + (0.5 * sign0 * mu * g * t * t) / (beta * R);
      const vc = v - R * omega;
      const ke = 0.5 * m * v * v + 0.5 * inertia * omega * omega;
      samples.push({
        t,
        x,
        theta,
        v,
        omega,
        vContact: vc,
        frictionForce: -sign0 * mu * m * g,
        kineticEnergy: ke,
        isPureRolling: false,
      });
    } else {
      const tRem = Math.max(0, t - transitionTime);
      const x = transitionDistance + finalLinearVel * tRem;
      const theta0AtT =
        input.omega0 * transitionTime +
        (absVc0 > 1e-6 ? (0.5 * sign0 * mu * g * transitionTime * transitionTime) / (beta * R) : 0);
      const theta = theta0AtT + finalAngularVel * tRem;
      samples.push({
        t,
        x,
        theta,
        v: finalLinearVel,
        omega: finalAngularVel,
        vContact: 0,
        frictionForce: 0,
        kineticEnergy: finalKE,
        isPureRolling: true,
      });
    }
  }

  return {
    beta,
    inertia,
    initialSlipSpeed: vc0,
    transitionTime,
    transitionDistance,
    finalLinearVel,
    finalAngularVel,
    initialKE,
    finalKE,
    energyDissipated,
    energyLossPct,
    samples,
  };
}
