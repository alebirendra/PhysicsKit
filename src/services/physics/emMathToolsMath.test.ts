import test from 'node:test';
import assert from 'node:assert/strict';
import {
  evaluateComplexPhasorSum,
  evaluateCurvilinearMetrics,
  evaluateDeltaSifting,
  evaluateField2D,
  evaluateFourierSeries,
  evaluateHelmholtzTorus,
  evaluateVectorAlgebra3D,
  leviCivita,
  solvePoissonBvp2D,
  verifyEpsilonDeltaIdentity,
  verifyIntegralTheoremsDisk,
} from './emMathToolsMath';

test('vector algebra satisfies scalar triple and BAC-CAB identity', () => {
  const res = evaluateVectorAlgebra3D(
    { x: 2, y: -1, z: 3 },
    { x: 0, y: 4, z: -2 },
    { x: 5, y: 1, z: 2 },
  );
  assert.equal(res.dot, -10);
  assert.ok(res.bacCabError < 1e-12);
  assert.equal(res.scalarTriple, -30);
});

test('Divergence, Stokes, and Green theorems hold numerically on circular disk', () => {
  const radialCheck = verifyIntegralTheoremsDisk('radial-source', 1.8, 2.5);
  assert.ok(radialCheck.fluxRelativeError < 0.01);
  assert.ok(Math.abs(radialCheck.boundaryCirculation) < 1e-6);

  const vortexCheck = verifyIntegralTheoremsDisk('vortex-curl', 1.5, 1.8);
  assert.ok(vortexCheck.circulationRelativeError < 0.01);
  assert.ok(Math.abs(vortexCheck.boundaryFlux) < 1e-6);

  const dipolePt = evaluateField2D('dipole-potential', 0.8, -0.4, 1.5);
  assert.ok(Math.abs(dipolePt.curlZ) < 1e-12);
});

test('orthogonal curvilinear metrics maintain orthonormal basis and correct Jacobians', () => {
  const cyl = evaluateCurvilinearMetrics('cylindrical', 3.0, Math.PI / 3, 2.0);
  assert.deepEqual(cyl.scaleFactors, [1, 3.0, 1]);
  assert.ok(Math.abs(cyl.jacobianVolumeFactor - 3.0) < 1e-12);
  assert.ok(cyl.orthogonalityResidual < 1e-12);

  const sph = evaluateCurvilinearMetrics('spherical', 2.0, Math.PI / 6, Math.PI / 4);
  assert.ok(Math.abs(sph.scaleFactors[1] - 2.0) < 1e-12);
  assert.ok(Math.abs(sph.scaleFactors[2] - 1.0) < 1e-12);
  assert.ok(Math.abs(sph.jacobianVolumeFactor - 2.0) < 1e-12);
  assert.ok(sph.orthogonalityResidual < 1e-12);
});

test('Dirac delta sifting, scaling, and Fourier Parseval energy converge cleanly', () => {
  const sifted = evaluateDeltaSifting(0.05, 0.8, 3.0);
  assert.ok(Math.abs(sifted.totalArea - 1) < 1e-5);
  assert.ok(Math.abs(sifted.siftedIntegral - sifted.exactTarget) < 1e-3);
  assert.ok(Math.abs(sifted.scaledWidthIntegral - sifted.exactScaledTarget) < 1e-3);

  const fourierSq = evaluateFourierSeries('square', 25, 120);
  assert.ok(fourierSq.rmsPowerPartial > 0.94 && fourierSq.rmsPowerPartial <= 1.0);
});

test('complex phasor addition reproduces real harmonic superposition exactly', () => {
  const ph = evaluateComplexPhasorSum(3.0, 20, 4.0, 110, 5.0, 0.42);
  assert.ok(Math.abs(ph.sumAmplitude - 5.0) < 1e-9);
  assert.ok(ph.realPartCheckError < 1e-12);
});

test('Levi-Civita epsilon-delta identity and Helmholtz L2 orthogonality hold', () => {
  assert.equal(leviCivita(1, 2, 3), 1);
  assert.equal(leviCivita(2, 1, 3), -1);
  assert.equal(leviCivita(1, 1, 3), 0);

  for (let i = 1; i <= 3; i += 1) {
    for (let j = 1; j <= 3; j += 1) {
      for (let l = 1; l <= 3; l += 1) {
        for (let m = 1; m <= 3; m += 1) {
          const check = verifyEpsilonDeltaIdentity(i, j, l, m);
          assert.equal(check.summedEpsilonProduct, check.deltaDifference);
        }
      }
    }
  }

  const helm = evaluateHelmholtzTorus(3.0, 4.0);
  assert.ok(Math.abs(helm.irrotationalFraction - 9 / 25) < 1e-6);
  assert.ok(Math.abs(helm.solenoidalFraction - 16 / 25) < 1e-6);
  assert.ok(helm.orthogonalityError < 1e-10);
});

test('2D Laplace and Poisson BVP relaxation converges and matches discrete source sign', () => {
  const laplace = solvePoissonBvp2D({ gridSize: 15, vTop: 10, rhoCenter: 0, iterations: 220 });
  assert.ok(laplace.maxResidual < 1e-2);
  assert.ok(laplace.centerPotential > 2.3 && laplace.centerPotential < 2.7);

  const poisson = solvePoissonBvp2D({ gridSize: 15, vTop: 10, rhoCenter: 40, iterations: 240 });
  assert.ok(poisson.maxResidual < 2e-2);
  assert.ok(poisson.centerPotential > laplace.centerPotential);
});
