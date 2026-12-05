export interface LorentzBoostInput {
  x: number;
  ct: number;
  beta: number;
}

export interface LorentzBoostResult {
  beta: number;
  gamma: number;
  xPrime: number;
  ctPrime: number;
  intervalS2: number;
  intervalS2Prime: number;
  xGalilean: number;
  ctGalilean: number;
  simultaneitySkewCt: number;
}

export interface DilationContractionInput {
  beta: number;
  properTimeTau: number;
  properLengthL0: number;
}

export interface DilationContractionResult {
  beta: number;
  gamma: number;
  dilatedTimeT: number;
  contractedLengthL: number;
  timeDilationFactor: number;
  contractionRatio: number;
}

export interface VelocityAdditionInput {
  uPrimeC: number;
  frameBeta: number;
}

export interface VelocityAdditionResult {
  uPrimeC: number;
  frameBeta: number;
  relativisticSumC: number;
  galileanSumC: number;
  gammaTotal: number;
}

export interface RelativisticDynamicsInput {
  beta: number;
  restMassMeV: number;
  accelOverCPerS?: number;
  elapsedS?: number;
}

export interface RelativisticDynamicsResult {
  beta: number;
  gamma: number;
  restEnergyMeV: number;
  momentumMeVc: number;
  newtonianPMeVc: number;
  totalEnergyMeV: number;
  kineticEnergyMeV: number;
  newtonianKineticMeV: number;
  invariantMassMeV: number;
  hyperbolicBeta: number;
}

export function clampBeta(beta: number): number {
  return Math.max(-0.995, Math.min(0.995, beta));
}

export function lorentzFactor(beta: number): number {
  const b = clampBeta(beta);
  return 1 / Math.sqrt(1 - b * b);
}

export function solveLorentzBoost(input: LorentzBoostInput): LorentzBoostResult {
  const beta = clampBeta(input.beta);
  const gamma = lorentzFactor(beta);
  const xPrime = gamma * (input.x - beta * input.ct);
  const ctPrime = gamma * (input.ct - beta * input.x);
  const intervalS2 = input.ct * input.ct - input.x * input.x;
  const intervalS2Prime = ctPrime * ctPrime - xPrime * xPrime;
  return {
    beta,
    gamma,
    xPrime,
    ctPrime,
    intervalS2,
    intervalS2Prime,
    xGalilean: input.x - beta * input.ct,
    ctGalilean: input.ct,
    simultaneitySkewCt: gamma * beta * input.x,
  };
}

export function solveDilationAndContraction(
  input: DilationContractionInput,
): DilationContractionResult {
  const beta = clampBeta(input.beta);
  const gamma = lorentzFactor(beta);
  return {
    beta,
    gamma,
    dilatedTimeT: gamma * input.properTimeTau,
    contractedLengthL: input.properLengthL0 / gamma,
    timeDilationFactor: gamma,
    contractionRatio: 1 / gamma,
  };
}

export function solveVelocityAddition(
  input: VelocityAdditionInput,
): VelocityAdditionResult {
  const u = Math.max(-0.999, Math.min(0.999, input.uPrimeC));
  const v = clampBeta(input.frameBeta);
  const relativisticSumC = (u + v) / (1 + u * v);
  const galileanSumC = u + v;
  const gammaTotal = lorentzFactor(relativisticSumC);
  return {
    uPrimeC: u,
    frameBeta: v,
    relativisticSumC,
    galileanSumC,
    gammaTotal,
  };
}

export function solveRelativisticDynamics(
  input: RelativisticDynamicsInput,
): RelativisticDynamicsResult {
  const beta = clampBeta(input.beta);
  const gamma = lorentzFactor(beta);
  const m0 = Math.max(0.01, input.restMassMeV);
  const momentumMeVc = gamma * m0 * beta;
  const newtonianPMeVc = m0 * beta;
  const totalEnergyMeV = gamma * m0;
  const kineticEnergyMeV = (gamma - 1) * m0;
  const newtonianKineticMeV = 0.5 * m0 * beta * beta;
  const invariantMassMeV = Math.sqrt(
    Math.max(0, totalEnergyMeV * totalEnergyMeV - momentumMeVc * momentumMeVc),
  );
  const alpha = input.accelOverCPerS ?? 1.0;
  const t = Math.max(0, input.elapsedS ?? 0);
  const at = alpha * t;
  const hyperbolicBeta = at / Math.sqrt(1 + at * at);

  return {
    beta,
    gamma,
    restEnergyMeV: m0,
    momentumMeVc,
    newtonianPMeVc,
    totalEnergyMeV,
    kineticEnergyMeV,
    newtonianKineticMeV,
    invariantMassMeV,
    hyperbolicBeta,
  };
}
