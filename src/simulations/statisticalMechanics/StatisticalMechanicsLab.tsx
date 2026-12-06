import { useEffect, useState } from 'react';
import { SIMULATIONS, getSimulationById } from '../../content/registry';
import type { SimulationId } from '../../types/physics';
import {
  solveEnsemblePartition,
  solveErgodicAndEntropy,
  solveLiouvilleEnsemble,
  solveMaxwellEquipartition,
} from '../../services/physics/statisticalMechanicsMath';
import { MathBlock } from '../../components/equations/MathText';
import { ParamControl } from '../../components/simulation/ParamControl';
import {
  type DisplayOptionsState,
  SimulationWorkspace,
} from '../../components/simulation/SimulationWorkspace';
import {
  StatisticalMechanicsCanvas,
  type StatisticalMechanicsCanvasMode,
} from './StatisticalMechanicsCanvas';

interface StatisticalMechanicsLabProps {
  activeSimId: SimulationId;
  onChangeSimId: (id: SimulationId) => void;
  onNavigateTopicTitle?: (topicTitle: string) => void;
}

const DEFAULT_DISPLAY: DisplayOptionsState = {
  showGrid: true,
  showAxisLabels: true,
  showVectorLabels: true,
  showComponents: true,
  showResultant: true,
  zoom: 1,
};

export function StatisticalMechanicsLab({
  activeSimId,
  onChangeSimId,
  onNavigateTopicTitle,
}: StatisticalMechanicsLabProps) {
  const sims31 = SIMULATIONS.filter((s) => s.chapterId === 'statistical-mechanics');
  const simConfig =
    sims31.find((s) => s.id === activeSimId) ??
    getSimulationById('sm-phase-liouville') ??
    sims31[0];

  const [displayOptions, setDisplayOptions] = useState<DisplayOptionsState>(DEFAULT_DISPLAY);
  const [isPlaying, setIsPlaying] = useState(true);
  const [animationSpeed, setAnimationSpeed] = useState(1);
  const [timeS, setTimeS] = useState(0);

  // 1. Phase & Liouville
  const [alphaAnharmonic, setAlphaAnharmonic] = useState(0.5);
  const [springK, setSpringK] = useState(1.0);
  const [patchRadius, setPatchRadius] = useState(0.45);

  // 2. Ensembles & Partition
  const [ensembleMode, setEnsembleMode] = useState<'microcanonical' | 'canonical' | 'grand-canonical'>('canonical');
  const [temperatureK, setTemperatureK] = useState(300);
  const [levelSpacingMeV, setLevelSpacingMeV] = useState(25);
  const [chemicalPotentialMeV, setChemicalPotentialMeV] = useState(10);
  const [leftParticlesN, setLeftParticlesN] = useState(12);

  // 3. Maxwell & Equipartition
  const [mbTempK, setMbTempK] = useState(300);
  const [molarMassG, setMolarMassG] = useState(28);
  const [quadraticDof, setQuadraticDof] = useState(5);

  // 4. Ergodic & Entropy
  const [omegaRatio, setOmegaRatio] = useState(1.414);
  const [totalGasParticles, setTotalGasParticles] = useState(80);
  const [swapSpeed, setSwapSpeed] = useState(1.2);

  useEffect(() => {
    if (!isPlaying) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.max(0, Math.min(0.05, (now - last) / 1000));
      last = now;
      setTimeS((t) => t + dt * animationSpeed);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [isPlaying, animationSpeed]);

  const handleReset = () => {
    setTimeS(0);
    setAlphaAnharmonic(0.5);
    setSpringK(1.0);
    setPatchRadius(0.45);
    setEnsembleMode('canonical');
    setTemperatureK(300);
    setLevelSpacingMeV(25);
    setChemicalPotentialMeV(10);
    setLeftParticlesN(12);
    setMbTempK(300);
    setMolarMassG(28);
    setQuadraticDof(5);
    setOmegaRatio(1.414);
    setTotalGasParticles(80);
    setSwapSpeed(1.2);
  };

  let readoutLatex = '';
  let equationCaption = '';

  if (simConfig.id === 'sm-phase-liouville') {
    const res = solveLiouvilleEnsemble({
      timeS: timeS % 12,
      alphaAnharmonic,
      springK,
      mass: 1.0,
      patchRadius,
      centerQ: 1.6,
      centerP: 0.4,
    });
    readoutLatex = `\\begin{aligned} A_0 &= ${res.initialArea.toFixed(3)} \\\\ A(t) &= ${res.currentArea.toFixed(3)} \\\\ \\nabla\\cdot\\dot{\\mathbf{z}} &= 0.000 \\\\ \\langle H\\rangle &= ${res.meanEnergy.toFixed(2)}\\text{ J} \\end{aligned}`;
    equationCaption =
      'Anharmonic flow shears the ensemble cloud into filaments while symplectic evolution preserves enclosed phase area identically.';
  } else if (simConfig.id === 'sm-ensembles-partition') {
    const res = solveEnsemblePartition({
      temperatureK,
      levelSpacingMeV,
      chemicalPotentialMeV,
      totalParticlesN: 24,
      leftParticlesN,
      numLevels: 8,
      ensembleMode,
    });
    readoutLatex = `\\begin{aligned} k_B T &= ${res.betaInvMeV.toFixed(1)}\\text{ meV} \\\\ Z &= ${res.partitionZ.toFixed(3)} \\\\ S/k_B &= ${res.entropyOverKb.toFixed(3)} \\\\ \\langle N\\rangle &= ${res.meanOccupancyN.toFixed(2)} \\end{aligned}`;
    equationCaption =
      'Switch ensembles to contrast microcanonical counting ln Ω, canonical Boltzmann weights exp(−βE), and grand-canonical open occupancy.';
  } else if (simConfig.id === 'sm-equipartition-maxwell') {
    const mb = solveMaxwellEquipartition({
      temperatureK: mbTempK,
      molarMassGPerMol: molarMassG,
      quadraticDof,
    });
    readoutLatex = `\\begin{aligned} v_p &= ${mb.mostProbableSpeed.toFixed(0)}\\text{ m/s} \\\\ \\langle v\\rangle &= ${mb.meanSpeed.toFixed(0)}\\text{ m/s} \\\\ v_{\\text{rms}} &= ${mb.rmsSpeed.toFixed(0)}\\text{ m/s} \\\\ C_V &= ${mb.cvOverR.toFixed(1)}\\,R \\end{aligned}`;
    equationCaption =
      'Thermal speed scales as √(T/M) preserving v_p < ⟨v⟩ < v_rms while each quadratic mode receives exactly ½ k_B T.';
  } else {
    const erg = solveErgodicAndEntropy({
      timeS: 4 + (timeS % 18) * 1.4,
      omegaRatio,
      totalGasParticles,
      elapsedSwaps: Math.round(((timeS * swapSpeed) % 16) * 12),
    });
    readoutLatex = `\\begin{aligned} \\overline{A}_T &= ${erg.timeAvgObservable.toFixed(3)} \\\\ \\langle A\\rangle &= ${erg.ensembleAvgObservable.toFixed(3)} \\\\ S/k_B &= ${erg.boltzmannEntropyOverKb.toFixed(1)} \\\\ S_{\\max}/k_B &= ${erg.maxEntropyOverKb.toFixed(1)} \\end{aligned}`;
    equationCaption =
      'Irrational frequency ratios densely sample the phase torus to close the ergodic gap, while random swaps raise coarse Boltzmann entropy toward equilibrium.';
  }

  const controlsNode = (
    <div className="space-y-4">
      {simConfig.id === 'sm-phase-liouville' && (
        <>
          <ParamControl
            id="sm-alpha"
            label="Anharmonicity α"
            value={alphaAnharmonic}
            min={0.0}
            max={1.5}
            step={0.1}
            onChange={setAlphaAnharmonic}
          />
          <ParamControl
            id="sm-spring-k"
            label="Spring stiffness k"
            value={springK}
            min={0.4}
            max={2.4}
            step={0.1}
            onChange={setSpringK}
          />
          <ParamControl
            id="sm-patch-rad"
            label="Patch radius r₀"
            value={patchRadius}
            min={0.2}
            max={0.8}
            step={0.05}
            onChange={setPatchRadius}
          />
        </>
      )}

      {simConfig.id === 'sm-ensembles-partition' && (
        <>
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Ensemble selector">
            {(['microcanonical', 'canonical', 'grand-canonical'] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setEnsembleMode(m)}
                className={`px-2.5 py-1.5 text-xs font-semibold rounded-md border transition-colors ${
                  ensembleMode === m
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-white text-slate-600 border-slate-300 hover:bg-slate-50'
                }`}
              >
                {m === 'microcanonical' ? 'NVE' : m === 'canonical' ? 'NVT' : 'μVT'}
              </button>
            ))}
          </div>
          <ParamControl
            id="sm-temp-k"
            label="Temperature T (K)"
            value={temperatureK}
            min={50}
            max={900}
            step={25}
            onChange={setTemperatureK}
          />
          <ParamControl
            id="sm-level-mev"
            label="Level spacing ΔE (meV)"
            value={levelSpacingMeV}
            min={5}
            max={60}
            step={5}
            onChange={setLevelSpacingMeV}
          />
          {ensembleMode === 'grand-canonical' && (
            <ParamControl
              id="sm-chem-mu"
              label="Chem. potential μ (meV)"
              value={chemicalPotentialMeV}
              min={-40}
              max={100}
              step={5}
              onChange={setChemicalPotentialMeV}
            />
          )}
          {ensembleMode === 'microcanonical' && (
            <ParamControl
              id="sm-left-nl"
              label="Left count n_L (N=24)"
              value={leftParticlesN}
              min={0}
              max={24}
              step={1}
              onChange={setLeftParticlesN}
            />
          )}
        </>
      )}

      {simConfig.id === 'sm-equipartition-maxwell' && (
        <>
          <ParamControl
            id="sm-mb-temp"
            label="Gas Temperature T (K)"
            value={mbTempK}
            min={50}
            max={1000}
            step={25}
            onChange={setMbTempK}
          />
          <ParamControl
            id="sm-molar-mass"
            label="Molar mass M (g/mol)"
            value={molarMassG}
            min={4}
            max={64}
            step={2}
            onChange={setMolarMassG}
          />
          <ParamControl
            id="sm-dof"
            label="Quadratic modes f"
            value={quadraticDof}
            min={3}
            max={7}
            step={1}
            onChange={setQuadraticDof}
          />
        </>
      )}

      {simConfig.id === 'sm-ergodic-entropy' && (
        <>
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setOmegaRatio(1.0)}
              className={`px-2.5 py-1 text-xs font-semibold rounded-md border ${
                Math.abs(omegaRatio - 1.0) < 0.02
                  ? 'bg-rose-600 text-white border-rose-600'
                  : 'bg-white text-slate-600 border-slate-300 hover:bg-slate-50'
              }`}
            >
              Rational 1:1
            </button>
            <button
              type="button"
              onClick={() => setOmegaRatio(1.414)}
              className={`px-2.5 py-1 text-xs font-semibold rounded-md border ${
                Math.abs(omegaRatio - 1.414) < 0.02
                  ? 'bg-emerald-600 text-white border-emerald-600'
                  : 'bg-white text-slate-600 border-slate-300 hover:bg-slate-50'
              }`}
            >
              Irrational √2
            </button>
          </div>
          <ParamControl
            id="sm-omega-ratio"
            label="Frequency ratio ω₂/ω₁"
            value={omegaRatio}
            min={0.5}
            max={2.2}
            step={0.01}
            onChange={setOmegaRatio}
          />
          <ParamControl
            id="sm-particles-n"
            label="Urn particles N"
            value={totalGasParticles}
            min={20}
            max={160}
            step={10}
            onChange={setTotalGasParticles}
          />
          <ParamControl
            id="sm-swap-speed"
            label="Relaxation rate"
            value={swapSpeed}
            min={0.5}
            max={3.0}
            step={0.1}
            onChange={setSwapSpeed}
          />
        </>
      )}
    </div>
  );

  const readoutNode = (
    <div className="space-y-3">
      <div className="p-3 rounded-lg bg-slate-50 border border-slate-200 overflow-x-auto">
        <div className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide mb-1.5">
          Statistical Observables
        </div>
        <MathBlock latex={readoutLatex} displayMode={false} />
      </div>
      <p className="text-xs text-slate-600 leading-relaxed">{equationCaption}</p>
    </div>
  );

  return (
    <SimulationWorkspace
      config={simConfig}
      allSimulations={sims31}
      onSelectSimulation={(id) => {
        onChangeSimId(id);
        setTimeS(0);
      }}
      onReset={handleReset}
      displayOptions={displayOptions}
      onChangeDisplayOptions={setDisplayOptions}
      supportsAnimation
      isPlaying={isPlaying}
      onTogglePlay={() => setIsPlaying((p) => !p)}
      animationSpeed={animationSpeed}
      onChangeAnimationSpeed={setAnimationSpeed}
      supportsZoom={false}
      supportsResultantToggle={false}
      supportsComponentsToggle={false}
      leftControls={controlsNode}
      centerCanvas={
        <StatisticalMechanicsCanvas
          mode={simConfig.id as StatisticalMechanicsCanvasMode}
          timeS={timeS}
          displayOptions={displayOptions}
          alphaAnharmonic={alphaAnharmonic}
          springK={springK}
          patchRadius={patchRadius}
          ensembleMode={ensembleMode}
          temperatureK={temperatureK}
          levelSpacingMeV={levelSpacingMeV}
          chemicalPotentialMeV={chemicalPotentialMeV}
          leftParticlesN={leftParticlesN}
          mbTempK={mbTempK}
          molarMassG={molarMassG}
          quadraticDof={quadraticDof}
          omegaRatio={omegaRatio}
          totalGasParticles={totalGasParticles}
          swapSpeed={swapSpeed}
        />
      }
      rightCalculations={readoutNode}
      onNavigateTopic={onNavigateTopicTitle}
    />
  );
}
