import test from 'node:test';
import assert from 'node:assert/strict';
import {
  solveCauchyStressAndElasticity,
  solveContinuumWaveSpeeds,
  solveDeformationAndStrain,
  solveNavierStokesChannelFlow,
  solveRankineVortex,
  solveVenturiBernoulli,
} from './continuumMechanicsMath';

test('Continuum Kinematics: simple shear preserves area (J = 1) and separates infinitesimal vs Green-Lagrange strain', () => {
  const res = solveDeformationAndStrain({ ex: 0, ey: 0, gamma: 0.5 });
  assert.ok(Math.abs(res.jacobianJ - 1.0) < 1e-12);
  assert.equal(res.infinitesimalEps[0][0], 0);
  assert.equal(res.infinitesimalEps[0][1], 0.25);
  // E_yy = 0.5 * (gamma^2) = 0.125 (nonlinear finite strain effect)
  assert.ok(Math.abs(res.greenLagrangeE[1][1] - 0.125) < 1e-12);
});

test('Cauchy Stress & Elasticity: principal stresses, cut-plane traction, and Lame relations hold', () => {
  const res = solveCauchyStressAndElasticity({
    sigmaX: 100,
    sigmaY: 20,
    tauXY: 30,
    cutAngleDeg: 0,
    youngsGPa: 200,
    poissonNu: 0.25,
  });
  // n = (1, 0) -> t = (sigmaX, tauXY) = (100, 30)
  assert.ok(Math.abs(res.tractionVec.tx - 100) < 1e-9);
  assert.ok(Math.abs(res.tractionVec.ty - 30) < 1e-9);
  // Center = 60, R = sqrt(40^2 + 30^2) = 50 -> sigma1 = 110, sigma2 = 10
  assert.ok(Math.abs(res.mohrRadius - 50) < 1e-9);
  assert.ok(Math.abs(res.sigma1 - 110) < 1e-9);
  assert.ok(Math.abs(res.sigma2 - 10) < 1e-9);
  // For E = 200 GPa, nu = 0.25: G = 80 GPa, lambda = 80 GPa, K = 133.333 GPa
  assert.ok(Math.abs(res.shearModulusGPa - 80) < 1e-9);
  assert.ok(Math.abs(res.lameLambdaGPa - 80) < 1e-9);
  assert.ok(Math.abs(res.bulkModulusGPa - 400 / 3) < 1e-6);
});

test('Venturi Bernoulli & Continuity: conserved volumetric flux and dynamic pressure drop', () => {
  const res = solveVenturiBernoulli({
    inletSpeed: 2,
    areaRatio: 2,
    density: 1000,
    inletPressureKPa: 120,
  });
  assert.ok(Math.abs(res.throatSpeed - 4) < 1e-9);
  // deltaP = 0.5 * 1000 * (4^2 - 2^2) = 6000 Pa = 6 kPa
  assert.ok(Math.abs(res.pressureDropKPa - 6) < 1e-9);
  assert.ok(Math.abs(res.throatPressureKPa - 114) < 1e-9);
});

test('Rankine Vortex: solid-body core vorticity matches circulation per area', () => {
  const res = solveRankineVortex({ circulationGamma: 2 * Math.PI, coreRadius: 1 });
  assert.ok(Math.abs(res.maxTangentialSpeed - 1) < 1e-9);
  assert.ok(Math.abs(res.coreVorticity - 2) < 1e-9);
});

test('Navier-Stokes Channel Flow: exact plane Poiseuille flux Q = 2 G h^3 / (3 mu)', () => {
  const res = solveNavierStokesChannelFlow({
    pressureGrad: 120,
    topPlateSpeed: 0,
    viscosity: 0.5,
    halfHeight: 0.1,
    density: 1000,
  });
  // u_max = G h^2 / (2 mu) = 120 * 0.01 / 1.0 = 1.2 m/s
  assert.ok(Math.abs(res.maxSpeed - 1.2) < 1e-9);
  // meanSpeed = (2/3) * u_max = 0.8 m/s
  assert.ok(Math.abs(res.meanSpeed - 0.8) < 1e-9);
});

test('Continuum Waves: elastic P-wave / S-wave speed ratio matches sqrt(2(1-nu)/(1-2nu))', () => {
  const res = solveContinuumWaveSpeeds({
    youngsGPa: 70,
    poissonNu: 0.25,
    densityKgM3: 2700,
    wavelengthM: 1,
  });
  // For nu = 0.25, c_P / c_S = sqrt(3)
  assert.ok(Math.abs(res.ratioCpCs - Math.sqrt(3)) < 1e-9);
  assert.ok(res.cP > res.cFluid && res.cFluid > res.cS);
});
