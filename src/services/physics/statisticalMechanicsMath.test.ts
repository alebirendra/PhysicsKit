import test from 'node:test';
import assert from 'node:assert/strict';
import {
  maxwellSpeedPdf,
  solveEnsemblePartition,
  solveErgodicAndEntropy,
  solveLiouvilleEnsemble,
  solveMaxwellEquipartition,
} from './statisticalMechanicsMath';

test('Liouville ensemble preserves phase-space area under symplectic Verlet evolution', () => {
  const harmonic = solveLiouvilleEnsemble({
    timeS: 4.5,
    alphaAnharmonic: 0,
    springK: 2.0,
    mass: 1.0,
    patchRadius: 0.45,
    centerQ: 1.2,
    centerP: 0.4,
  });
  assert.ok(
    Math.abs(harmonic.areaRatio - 1) < 0.015,
    `expected areaRatio ~ 1, got ${harmonic.areaRatio}`,
  );
  assert.equal(harmonic.liouvilleDivergence, 0);

  const anharmonic = solveLiouvilleEnsemble({
    timeS: 5.0,
    alphaAnharmonic: 1.6,
    springK: 1.5,
    mass: 1.0,
    patchRadius: 0.4,
    centerQ: 1.1,
    centerP: 0.2,
  });
  assert.ok(
    Math.abs(anharmonic.areaRatio - 1) < 0.03,
    `anharmonic symplectic flow should preserve area, got ${anharmonic.areaRatio}`,
  );
});

test('Canonical and microcanonical ensemble partition identities match statistical thermodynamics', () => {
  const res = solveEnsemblePartition({
    temperatureK: 300,
    levelSpacingMeV: 25,
    chemicalPotentialMeV: 12,
    totalParticlesN: 20,
    leftParticlesN: 10,
    ensembleMode: 'canonical',
  });

  const probSum = res.levels.reduce((acc, l) => acc + l.probability, 0);
  assert.ok(Math.abs(probSum - 1) < 1e-9, 'canonical probabilities must sum to 1');

  // Verify F = E - T S -> freeEnergyMeV = meanEnergyMeV - betaInvMeV * entropyOverKb
  const expectedF = res.meanEnergyMeV - res.betaInvMeV * res.entropyOverKb;
  assert.ok(
    Math.abs(res.freeEnergyMeV - expectedF) < 1e-6,
    `F=${res.freeEnergyMeV} vs E-TS=${expectedF}`,
  );

  // Microcanonical symmetric split (10 of 20) maximizes multiplicity C(20,10)=184756
  const microEq = solveEnsemblePartition({
    temperatureK: 300,
    levelSpacingMeV: 25,
    chemicalPotentialMeV: 0,
    totalParticlesN: 20,
    leftParticlesN: 10,
    ensembleMode: 'microcanonical',
  });
  const microSkew = solveEnsemblePartition({
    temperatureK: 300,
    levelSpacingMeV: 25,
    chemicalPotentialMeV: 0,
    totalParticlesN: 20,
    leftParticlesN: 3,
    ensembleMode: 'microcanonical',
  });
  assert.ok(microEq.entropyOverKb > microSkew.entropyOverKb);
});

test('Maxwell-Boltzmann speed ordering, peak derivative, and equipartition degrees of freedom', () => {
  const mb = solveMaxwellEquipartition({
    temperatureK: 300,
    molarMassGPerMol: 28,
    quadraticDof: 5,
  });

  assert.ok(mb.mostProbableSpeed < mb.meanSpeed && mb.meanSpeed < mb.rmsSpeed);
  assert.ok(Math.abs(mb.speedRatioAvgToVp - Math.sqrt(4 / Math.PI)) < 1e-6);
  assert.ok(Math.abs(mb.speedRatioRmsToVp - Math.sqrt(1.5)) < 1e-6);
  assert.equal(mb.meanEnergyOverKbT, 2.5);
  assert.equal(mb.cvOverR, 2.5);

  // Check peak pdf strictly exceeds nearby speeds
  assert.ok(
    maxwellSpeedPdf(mb.mostProbableSpeed, 300, 28) >=
      maxwellSpeedPdf(mb.mostProbableSpeed * 1.05, 300, 28),
  );
  assert.ok(
    maxwellSpeedPdf(mb.mostProbableSpeed, 300, 28) >=
      maxwellSpeedPdf(mb.mostProbableSpeed * 0.95, 300, 28),
  );
});

test('Irrational frequency ratio closes ergodic gap while Ehrenfest urn approaches maximum Boltzmann entropy', () => {
  const nonErgodic = solveErgodicAndEntropy({
    timeS: 60,
    omegaRatio: 1.0,
    totalGasParticles: 40,
    elapsedSwaps: 0,
  });
  const ergodic = solveErgodicAndEntropy({
    timeS: 120,
    omegaRatio: Math.SQRT2,
    totalGasParticles: 40,
    elapsedSwaps: 80,
  });

  assert.equal(nonErgodic.isCommensurate, true);
  assert.equal(ergodic.isCommensurate, false);
  assert.ok(
    ergodic.ergodicGap < nonErgodic.ergodicGap * 0.25,
    `ergodic gap (${ergodic.ergodicGap}) should be much smaller than resonant gap (${nonErgodic.ergodicGap})`,
  );
  assert.ok(ergodic.entropyRatio > 0.95);
  assert.ok(nonErgodic.boltzmannEntropyOverKb === 0);
});
