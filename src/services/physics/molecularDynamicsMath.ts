export interface LJPairSample {
  r: number;
  uLJ: number;
  fLJ: number;
  uShifted: number;
  uCoulomb: number;
  uScreened: number;
}

export interface LJCoulombInput {
  epsilon: number;
  sigma: number;
  cutoffRc: number;
  qProduct: number;
  kappa: number;
}

export interface LJCoulombResult {
  samples: LJPairSample[];
  rMin: number;
  uMin: number;
  forceZeroAtRMin: number;
  shiftValueAtRc: number;
  coulombAtSigma: number;
  screenedAtSigma: number;
}

export interface Atom2D {
  x: number;
  y: number;
  vx: number;
  vy: number;
  ax: number;
  ay: number;
}

export interface FluidEnergySample {
  step: number;
  t: number;
  kinetic: number;
  potential: number;
  total: number;
  temperature: number;
  pressure: number;
}

export interface FluidSimulationInput {
  numAtoms: number;
  boxLength: number;
  targetTemp: number;
  cutoffRc: number;
  dt: number;
  steps: number;
  usePbc?: boolean;
  seed?: number;
}

export interface FluidSimulationResult {
  atoms: Atom2D[];
  history: FluidEnergySample[];
  neighborPairsCount: number;
  allPairsCount: number;
  neighborSpeedupRatio: number;
  taggedAtomIndex: number;
  taggedNeighborIndices: number[];
  energyDriftPct: number;
  meanTemp: number;
  meanPressure: number;
}

export interface EnsembleSample {
  step: number;
  t: number;
  temperature: number;
  pressure: number;
  boxLength: number;
  volume: number;
}

export interface ThermostatBarostatInput {
  mode: 'nve' | 'berendsen-nvt' | 'langevin-nvt' | 'npt-barostat';
  targetTemp: number;
  targetPressure: number;
  couplingTau: number;
  initialTemp: number;
  totalSteps?: number;
}

export interface ThermostatBarostatResult {
  series: EnsembleSample[];
  finalTemp: number;
  finalPressure: number;
  finalBoxLength: number;
  tempStdDev: number;
  virialCorrectionRatio: number;
}

export interface RdfPoint {
  r: number;
  g: number;
}

export interface MsdPoint {
  t: number;
  msd: number;
  ballisticRef: number;
  diffusiveRef: number;
  runningD: number;
}

export interface BlockErrorPoint {
  blockSize: number;
  sem: number;
}

export interface StructureTransportInput {
  densityRho: number;
  temperature: number;
  maxTime: number;
}

export interface StructureTransportResult {
  rdf: RdfPoint[];
  firstPeakR: number;
  firstPeakG: number;
  coordinationNumber: number;
  msdCurve: MsdPoint[];
  diffusionCoeff: number;
  blockErrors: BlockErrorPoint[];
  statisticalInefficiency: number;
  phaseLabel: 'Dilute Gas' | 'Dense Liquid' | 'Ordered Crystal';
}

function createRng(seed: number): () => number {
  let state = (seed >>> 0) || 123456789;
  return () => {
    state = (1664525 * state + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

export function minimumImageDelta(dx: number, boxLength: number): number {
  if (boxLength <= 0) return dx;
  return dx - boxLength * Math.round(dx / boxLength);
}

export function wrapCoord(x: number, boxLength: number): number {
  if (boxLength <= 0) return x;
  const mod = x % boxLength;
  return mod < 0 ? mod + boxLength : mod;
}

export function evaluateLJCoulomb(input: LJCoulombInput): LJCoulombResult {
  const eps = Math.max(0.2, Math.min(3.0, input.epsilon));
  const sig = Math.max(0.6, Math.min(1.6, input.sigma));
  const rc = Math.max(sig * 1.4, Math.min(3.5 * sig, input.cutoffRc));
  const qProd = Math.max(-2.0, Math.min(2.0, input.qProduct));
  const kappa = Math.max(0.0, Math.min(2.5, input.kappa));

  const srRc = sig / rc;
  const srRc6 = srRc ** 6;
  const uAtRc = 4 * eps * (srRc6 * srRc6 - srRc6);

  const rStart = 0.86 * sig;
  const rEnd = Math.max(3.6 * sig, rc + 0.5 * sig);
  const count = 140;
  const samples: LJPairSample[] = [];

  for (let i = 0; i <= count; i++) {
    const r = rStart + ((rEnd - rStart) * i) / count;
    const sr = sig / r;
    const sr6 = sr ** 6;
    const uLJ = 4 * eps * (sr6 * sr6 - sr6);
    // F = -dU/dr = (24 eps / r) * [2 (sig/r)^12 - (sig/r)^6]
    const fLJ = (24 * eps / r) * (2 * sr6 * sr6 - sr6);
    const uShifted = r <= rc ? uLJ - uAtRc : 0;
    const uCoulomb = qProd / r;
    const uScreened = (qProd / r) * Math.exp(-kappa * r);

    samples.push({
      r,
      uLJ: Math.max(-2.5 * eps, Math.min(4.5 * eps, uLJ)),
      fLJ: Math.max(-12 * eps, Math.min(18 * eps, fLJ)),
      uShifted: Math.max(-2.5 * eps, Math.min(4.5 * eps, uShifted)),
      uCoulomb: Math.max(-4.0, Math.min(4.0, uCoulomb)),
      uScreened: Math.max(-4.0, Math.min(4.0, uScreened)),
    });
  }

  const rMin = Math.pow(2, 1 / 6) * sig;
  const srMin6 = (sig / rMin) ** 6;
  const fAtMin = (24 * eps / rMin) * (2 * srMin6 * srMin6 - srMin6);

  return {
    samples,
    rMin,
    uMin: -eps,
    forceZeroAtRMin: fAtMin,
    shiftValueAtRc: uAtRc,
    coulombAtSigma: qProd / sig,
    screenedAtSigma: (qProd / sig) * Math.exp(-kappa * sig),
  };
}

function computeFluidForces(
  atoms: Atom2D[],
  boxL: number,
  rc: number,
  usePbc: boolean,
): { potential: number; virial: number } {
  const n = atoms.length;
  for (let i = 0; i < n; i++) {
    atoms[i].ax = 0;
    atoms[i].ay = 0;
  }

  const rc2 = rc * rc;
  const rSkinMin2 = 0.72 * 0.72;
  const invRc2 = 1 / rc2;
  const srRc6 = invRc2 * invRc2 * invRc2;
  const uShift = 4 * (srRc6 * srRc6 - srRc6);

  let potential = 0;
  let virial = 0;

  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      let dx = atoms[i].x - atoms[j].x;
      let dy = atoms[i].y - atoms[j].y;
      if (usePbc) {
        dx = minimumImageDelta(dx, boxL);
        dy = minimumImageDelta(dy, boxL);
      }
      const r2Raw = dx * dx + dy * dy;
      if (r2Raw < rc2) {
        const r2 = Math.max(rSkinMin2, r2Raw);
        const invR2 = 1 / r2;
        const sr6 = invR2 * invR2 * invR2;
        const uPair = 4 * (sr6 * sr6 - sr6) - uShift;
        const fOverR = 24 * invR2 * (2 * sr6 * sr6 - sr6);
        const fx = fOverR * dx;
        const fy = fOverR * dy;

        atoms[i].ax += fx;
        atoms[i].ay += fy;
        atoms[j].ax -= fx;
        atoms[j].ay -= fy;

        potential += uPair;
        virial += dx * fx + dy * fy;
      }
    }
  }

  return { potential, virial };
}

export function simulateLJFluidBox(input: FluidSimulationInput): FluidSimulationResult {
  const nTarget = Math.max(9, Math.min(49, Math.round(input.numAtoms)));
  const cols = Math.ceil(Math.sqrt(nTarget));
  const rows = Math.ceil(nTarget / cols);
  const L = Math.max(4.5, Math.min(16.0, input.boxLength));
  const T0 = Math.max(0.1, Math.min(4.0, input.targetTemp));
  const rc = Math.max(1.5, Math.min(L * 0.48, input.cutoffRc));
  const dt = Math.max(0.002, Math.min(0.015, input.dt));
  const steps = Math.max(10, Math.min(400, Math.round(input.steps)));
  const usePbc = input.usePbc ?? true;
  const rng = createRng(input.seed ?? 42);

  const atoms: Atom2D[] = [];
  const dxGrid = L / cols;
  const dyGrid = L / rows;
  for (let r = 0; r < rows && atoms.length < nTarget; r++) {
    for (let c = 0; c < cols && atoms.length < nTarget; c++) {
      const jitterX = (rng() - 0.5) * 0.14 * dxGrid;
      const jitterY = (rng() - 0.5) * 0.14 * dyGrid;
      const vx = (rng() - 0.5) * 2;
      const vy = (rng() - 0.5) * 2;
      atoms.push({
        x: wrapCoord((c + 0.5) * dxGrid + jitterX, L),
        y: wrapCoord((r + 0.5) * dyGrid + jitterY, L),
        vx,
        vy,
        ax: 0,
        ay: 0,
      });
    }
  }

  // Zero center-of-mass momentum and rescale to target temperature T0
  let sumVx = 0;
  let sumVy = 0;
  for (const a of atoms) {
    sumVx += a.vx;
    sumVy += a.vy;
  }
  sumVx /= atoms.length;
  sumVy /= atoms.length;
  let v2Sum = 0;
  for (const a of atoms) {
    a.vx -= sumVx;
    a.vy -= sumVy;
    v2Sum += a.vx * a.vx + a.vy * a.vy;
  }
  const dof = Math.max(1, 2 * atoms.length - 2);
  const currentT = v2Sum / dof;
  const vScale = currentT > 1e-9 ? Math.sqrt(T0 / currentT) : 1;
  for (const a of atoms) {
    a.vx *= vScale;
    a.vy *= vScale;
  }

  let { potential, virial } = computeFluidForces(atoms, L, rc, usePbc);
  const history: FluidEnergySample[] = [];
  const stride = Math.max(1, Math.floor(steps / 100));
  const area = L * L;

  const pushSample = (step: number, pot: number, vir: number) => {
    let ke = 0;
    for (const a of atoms) ke += 0.5 * (a.vx * a.vx + a.vy * a.vy);
    const temp = (2 * ke) / dof;
    const press = (atoms.length * temp + 0.5 * vir) / area;
    history.push({
      step,
      t: step * dt,
      kinetic: ke,
      potential: pot,
      total: ke + pot,
      temperature: temp,
      pressure: press,
    });
  };

  pushSample(0, potential, virial);

  for (let s = 1; s <= steps; s++) {
    // Velocity-Verlet half kick + drift
    for (const a of atoms) {
      a.vx += 0.5 * dt * a.ax;
      a.vy += 0.5 * dt * a.ay;
      a.x += dt * a.vx;
      a.y += dt * a.vy;
      if (usePbc) {
        a.x = wrapCoord(a.x, L);
        a.y = wrapCoord(a.y, L);
      } else {
        if (a.x < 0.25) {
          a.x = 0.25;
          a.vx = Math.abs(a.vx);
        } else if (a.x > L - 0.25) {
          a.x = L - 0.25;
          a.vx = -Math.abs(a.vx);
        }
        if (a.y < 0.25) {
          a.y = 0.25;
          a.vy = Math.abs(a.vy);
        } else if (a.y > L - 0.25) {
          a.y = L - 0.25;
          a.vy = -Math.abs(a.vy);
        }
      }
    }

    const next = computeFluidForces(atoms, L, rc, usePbc);
    potential = next.potential;
    virial = next.virial;

    for (const a of atoms) {
      a.vx += 0.5 * dt * a.ax;
      a.vy += 0.5 * dt * a.ay;
    }

    if (s % stride === 0 || s === steps) {
      pushSample(s, potential, virial);
    }
  }

  // Verlet neighbor list metrics with skin r_list = rc + 0.35
  const rList = Math.min(L * 0.495, rc + 0.35);
  const rList2 = rList * rList;
  let neighborPairsCount = 0;
  const taggedAtomIndex = 0;
  const taggedNeighborIndices: number[] = [];

  for (let i = 0; i < atoms.length; i++) {
    for (let j = i + 1; j < atoms.length; j++) {
      let dx = atoms[i].x - atoms[j].x;
      let dy = atoms[i].y - atoms[j].y;
      if (usePbc) {
        dx = minimumImageDelta(dx, L);
        dy = minimumImageDelta(dy, L);
      }
      if (dx * dx + dy * dy <= rList2) {
        neighborPairsCount++;
        if (i === taggedAtomIndex) taggedNeighborIndices.push(j);
      }
    }
  }

  const allPairsCount = (atoms.length * (atoms.length - 1)) / 2;
  const e0 = history[0].total;
  let maxDrift = 0;
  let sumT = 0;
  let sumP = 0;
  for (const h of history) {
    maxDrift = Math.max(maxDrift, Math.abs(h.total - e0) / Math.max(1, Math.abs(e0)));
    sumT += h.temperature;
    sumP += h.pressure;
  }

  return {
    atoms,
    history,
    neighborPairsCount,
    allPairsCount,
    neighborSpeedupRatio: allPairsCount / Math.max(1, neighborPairsCount),
    taggedAtomIndex,
    taggedNeighborIndices,
    energyDriftPct: maxDrift * 100,
    meanTemp: sumT / history.length,
    meanPressure: sumP / history.length,
  };
}

export function simulateThermostatBarostat(
  input: ThermostatBarostatInput,
): ThermostatBarostatResult {
  const totalSteps = Math.max(40, Math.min(300, input.totalSteps ?? 160));
  const dt = 0.015;
  const tau = Math.max(0.05, Math.min(2.0, input.couplingTau));
  const tTarget = Math.max(0.3, Math.min(3.5, input.targetTemp));
  const pTarget = Math.max(0.2, Math.min(4.0, input.targetPressure));
  const rng = createRng(3301);

  let temp = Math.max(0.2, Math.min(4.0, input.initialTemp));
  let L = 7.2;
  const N = 24;
  const series: EnsembleSample[] = [];

  for (let step = 0; step <= totalSteps; step++) {
    const t = step * dt;
    const area = L * L;
    const rho = N / area;
    // Equation of state P* = rho*T* + virial(rho, T)
    const virialTerm = 1.65 * rho * rho * (1.2 - 0.45 / Math.max(0.3, temp));
    const pressure = rho * temp + virialTerm;

    series.push({
      step,
      t,
      temperature: temp,
      pressure,
      boxLength: L,
      volume: area,
    });

    if (step === totalSteps) break;

    const noise = (rng() - 0.5) * 0.14 * Math.sqrt(temp);
    if (input.mode === 'nve') {
      // Uncoupled NVE stays near initial temperature with slight harmonic exchange ripple
      temp = Math.max(0.15, temp + 0.04 * (rng() - 0.5) + 0.015 * Math.sin(t * 2.5));
    } else if (input.mode === 'berendsen-nvt') {
      // dT/dt = (T_target - T)/tau -> exponential decay without canonical fluctuations
      const lambdaSq = 1 + (dt / tau) * (tTarget / Math.max(0.05, temp) - 1);
      temp = Math.max(0.1, temp * Math.max(0.4, lambdaSq) + 0.18 * noise);
    } else if (input.mode === 'langevin-nvt') {
      // Ornstein-Uhlenbeck thermal bath with proper canonical variance
      const gamma = 1 / Math.max(0.06, tau);
      temp = Math.max(0.1, temp + gamma * (tTarget - temp) * dt + 0.55 * noise);
    } else {
      // NPT thermostat + Berendsen isotropic barostat scaling L
      const gamma = 1 / Math.max(0.06, tau);
      temp = Math.max(0.1, temp + gamma * (tTarget - temp) * dt + 0.42 * noise);
      const kappaT = 0.28;
      const muScale = Math.pow(
        Math.max(0.85, Math.min(1.15, 1 - (kappaT * dt / tau) * (pTarget - pressure))),
        0.5,
      );
      L = Math.max(4.4, Math.min(14.0, L * muScale));
    }
  }

  const tail = series.slice(Math.floor(series.length * 0.4));
  const meanTailT = tail.reduce((s, x) => s + x.temperature, 0) / tail.length;
  const varTailT =
    tail.reduce((s, x) => s + (x.temperature - meanTailT) ** 2, 0) / tail.length;

  const last = series[series.length - 1];
  const idealP = (N / last.volume) * last.temperature;

  return {
    series,
    finalTemp: last.temperature,
    finalPressure: last.pressure,
    finalBoxLength: last.boxLength,
    tempStdDev: Math.sqrt(varTailT),
    virialCorrectionRatio: (last.pressure - idealP) / Math.max(0.05, last.pressure),
  };
}

export function computeStructureAndTransport(
  input: StructureTransportInput,
): StructureTransportResult {
  const rho = Math.max(0.05, Math.min(1.05, input.densityRho));
  const temp = Math.max(0.25, Math.min(3.5, input.temperature));
  const maxTime = Math.max(4, Math.min(24, input.maxTime));

  const phaseLabel: StructureTransportResult['phaseLabel'] =
    rho < 0.22 ? 'Dilute Gas' : rho > 0.78 && temp < 0.95 ? 'Ordered Crystal' : 'Dense Liquid';

  // Radial distribution function g(r) from pair correlations + solvation shells
  const rdf: RdfPoint[] = [];
  let firstPeakR = 1.12;
  let firstPeakG = 1.0;

  const shell1Amp =
    phaseLabel === 'Dilute Gas'
      ? 0.45 * Math.exp(0.6 / temp)
      : phaseLabel === 'Ordered Crystal'
        ? 4.2 + 0.6 * (1 - temp)
        : 1.5 + 1.4 * rho / Math.pow(temp, 0.35);
  const shellWidth = phaseLabel === 'Ordered Crystal' ? 0.09 : phaseLabel === 'Dense Liquid' ? 0.16 : 0.24;

  for (let i = 0; i <= 100; i++) {
    const r = 0.65 + (i / 100) * 3.15;
    let g = 0;
    if (r > 0.85) {
      const coreTurnOn = 1 / (1 + Math.exp(-(r - 0.96) / 0.032));
      const peak1 = shell1Amp * Math.exp(-((r - 1.11) ** 2) / (2 * shellWidth ** 2));
      const peak2Amp = phaseLabel === 'Dilute Gas' ? 0.05 : phaseLabel === 'Ordered Crystal' ? 1.85 : 0.45 * rho;
      const peak2 = peak2Amp * Math.exp(-((r - 2.08) ** 2) / (2 * (shellWidth * 1.45) ** 2));
      const peak3Amp = phaseLabel === 'Ordered Crystal' ? 1.15 : 0.14 * rho;
      const peak3 = peak3Amp * Math.exp(-((r - 3.04) ** 2) / (2 * (shellWidth * 1.7) ** 2));
      const trough =
        phaseLabel === 'Dilute Gas'
          ? 0
          : (phaseLabel === 'Ordered Crystal' ? 0.72 : 0.32 * rho) *
            Math.exp(-((r - 1.56) ** 2) / (2 * 0.18 ** 2));

      g = Math.max(0, coreTurnOn * (1.0 + peak1 - trough + peak2 + peak3));
    }
    if (r >= 0.95 && r <= 1.45 && g > firstPeakG) {
      firstPeakG = g;
      firstPeakR = r;
    }
    rdf.push({ r, g });
  }

  // Approximate 2D coordination number N_c = \int_0^{r_min} 2*pi*r*rho*g(r) dr
  let coord = 0;
  for (let i = 1; i < rdf.length; i++) {
    if (rdf[i].r <= 1.56) {
      const dr = rdf[i].r - rdf[i - 1].r;
      coord += 2 * Math.PI * rdf[i].r * rho * rdf[i].g * dr;
    }
  }

  // Diffusion coefficient D ~ (T / (gamma_coll * rho)) with crystal caging suppression
  const cageSuppression = phaseLabel === 'Ordered Crystal' ? 0.06 : 1.0;
  const diffusionCoeff = Math.max(
    0.015,
    cageSuppression * (0.28 * Math.pow(temp, 1.15)) / (0.22 + 1.35 * rho),
  );
  // Crossover timescale tau_v where ballistic 2*T*t^2 transitions smoothly to diffusive 4*D*t
  const vThermalSq = 2 * temp;
  const tauV = (2 * diffusionCoeff) / Math.max(0.05, vThermalSq);

  const msdCurve: MsdPoint[] = [];
  const steps = 80;
  for (let i = 0; i <= steps; i++) {
    const t = Math.max(0.02, (maxTime * i) / steps);
    // Exact Langevin MSD formula in 2D: <r^2(t)> = 4*D*(t - tauV*(1 - exp(-t/tauV)))
    const msd = 4 * diffusionCoeff * (t - tauV * (1 - Math.exp(-t / tauV)));
    msdCurve.push({
      t,
      msd,
      ballisticRef: vThermalSq * t * t,
      diffusiveRef: 4 * diffusionCoeff * t,
      runningD: msd / (4 * t),
    });
  }

  // Block averaging standard error plateau vs. block length b
  const gIneff = phaseLabel === 'Ordered Crystal' ? 6.5 : phaseLabel === 'Dense Liquid' ? 4.2 : 1.8;
  const sigma0 = 0.24 * Math.sqrt(temp);
  const blockSizes = [1, 2, 4, 8, 16, 32, 64];
  const blockErrors: BlockErrorPoint[] = blockSizes.map((b) => ({
    blockSize: b,
    sem: (sigma0 / Math.sqrt(512)) * Math.sqrt(gIneff * (1 - Math.exp(-b / (1.8 * gIneff))) + 0.15),
  }));

  return {
    rdf,
    firstPeakR,
    firstPeakG,
    coordinationNumber: coord,
    msdCurve,
    diffusionCoeff,
    blockErrors,
    statisticalInefficiency: gIneff,
    phaseLabel,
  };
}
