import { useEffect, useState } from 'react';
import { SIMULATIONS, getSimulationById } from '../../content/registry';
import type { SimulationId } from '../../types/physics';
import {
  computeStructureAndTransport,
  evaluateLJCoulomb,
  simulateLJFluidBox,
  simulateThermostatBarostat,
} from '../../services/physics/molecularDynamicsMath';
import { MathBlock } from '../../components/equations/MathText';
import { ParamControl } from '../../components/simulation/ParamControl';
import {
  type DisplayOptionsState,
  SimulationWorkspace,
} from '../../components/simulation/SimulationWorkspace';
import {
  MolecularDynamicsCanvas,
  type MolecularDynamicsCanvasMode,
} from './MolecularDynamicsCanvas';

interface MolecularDynamicsLabProps {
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

export function MolecularDynamicsLab({
  activeSimId,
  onChangeSimId,
  onNavigateTopicTitle,
}: MolecularDynamicsLabProps) {
  const sims33 = SIMULATIONS.filter((s) => s.chapterId === 'molecular-dynamics');
  const simConfig =
    sims33.find((s) => s.id === activeSimId) ??
    getSimulationById('md-lennard-jones-forces') ??
    sims33[0];

  const [displayOptions, setDisplayOptions] = useState<DisplayOptionsState>(DEFAULT_DISPLAY);
  const [isPlaying, setIsPlaying] = useState(true);
  const [animationSpeed, setAnimationSpeed] = useState(1);
  const [timeS, setTimeS] = useState(0);

  // 1. LJ & Coulomb
  const [epsilon, setEpsilon] = useState(1.2);
  const [sigma, setSigma] = useState(1.0);
  const [cutoffRc, setCutoffRc] = useState(2.5);
  const [qProduct, setQProduct] = useState(1.0);
  const [kappa, setKappa] = useState(0.8);

  // 2. Fluid Box PBC & Verlet
  const [numAtoms, setNumAtoms] = useState(25);
  const [boxLength, setBoxLength] = useState(8.0);
  const [fluidTemp, setFluidTemp] = useState(1.1);
  const [usePbc, setUsePbc] = useState(true);
  const [showNeighborShell, setShowNeighborShell] = useState(true);

  // 3. Thermostat & Barostat
  const [ensembleMode, setEnsembleMode] = useState<
    'nve' | 'berendsen-nvt' | 'langevin-nvt' | 'npt-barostat'
  >('langevin-nvt');
  const [targetTemp, setTargetTemp] = useState(1.2);
  const [targetPressure, setTargetPressure] = useState(1.0);
  const [couplingTau, setCouplingTau] = useState(0.3);

  // 4. g(r), MSD & Statistical Analysis
  const [densityRho, setDensityRho] = useState(0.62);
  const [transportTemp, setTransportTemp] = useState(1.1);
  const [maxLagTime, setMaxLagTime] = useState(14);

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
    setEpsilon(1.2);
    setSigma(1.0);
    setCutoffRc(2.5);
    setQProduct(1.0);
    setKappa(0.8);
    setNumAtoms(25);
    setBoxLength(8.0);
    setFluidTemp(1.1);
    setUsePbc(true);
    setShowNeighborShell(true);
    setEnsembleMode('langevin-nvt');
    setTargetTemp(1.2);
    setTargetPressure(1.0);
    setCouplingTau(0.3);
    setDensityRho(0.62);
    setTransportTemp(1.1);
    setMaxLagTime(14);
  };

  let readoutLatex = '';
  let equationCaption = '';

  if (simConfig.id === 'md-lennard-jones-forces') {
    const res = evaluateLJCoulomb({ epsilon, sigma, cutoffRc, qProduct, kappa });
    readoutLatex = `\\begin{aligned} r_{\\min} &= ${res.rMin.toFixed(3)}\\text{ nm} \\\\ U_{\\min} &= ${res.uMin.toFixed(2)}\\,\\varepsilon \\\\ U(r_c) &= ${res.shiftValueAtRc.toFixed(4)} \\\\ U_{\\text{Yuk}}(\\sigma) &= ${res.screenedAtSigma.toFixed(3)} \\end{aligned}`;
    equationCaption =
      'Well depth −ε sits at r_min = 2^(1/6)σ where force vanishes, while Yukawa screening damps long-range 1/r tails exponentially.';
  } else if (simConfig.id === 'md-pbc-verlet') {
    const res = simulateLJFluidBox({
      numAtoms,
      boxLength,
      targetTemp: fluidTemp,
      cutoffRc: Math.min(2.3, boxLength * 0.45),
      dt: 0.006,
      steps: 60,
      usePbc,
      seed: 42,
    });
    readoutLatex = `\\begin{aligned} \\langle T^*\\rangle &= ${res.meanTemp.toFixed(3)} \\\\ \\langle P^*\\rangle &= ${res.meanPressure.toFixed(3)} \\\\ |\\Delta E/E_0| &= ${res.energyDriftPct.toFixed(2)}\\% \\\\ \\text{Speedup} &= ${res.neighborSpeedupRatio.toFixed(1)}\\times \\end{aligned}`;
    equationCaption =
      'Minimum-image PBC removes boundary walls while Verlet skin neighbor lists cut pair evaluations sharply as atom count grows.';
  } else if (simConfig.id === 'md-nvt-thermostat-barostat') {
    const res = simulateThermostatBarostat({
      mode: ensembleMode,
      targetTemp,
      targetPressure,
      couplingTau,
      initialTemp: 2.4,
      totalSteps: 180,
    });
    readoutLatex = `\\begin{aligned} T^*_{\\text{end}} &= ${res.finalTemp.toFixed(3)} \\\\ \\sigma_T &= ${res.tempStdDev.toFixed(3)} \\\\ P^*_{\\text{end}} &= ${res.finalPressure.toFixed(3)} \\\\ L_{\\text{box}} &= ${res.finalBoxLength.toFixed(3)}\\,\\sigma \\end{aligned}`;
    equationCaption =
      'Langevin coupling preserves true canonical fluctuations σ_T, whereas an NPT barostat scales box edge L to relax virial pressure.';
  } else {
    const res = computeStructureAndTransport({
      densityRho,
      temperature: transportTemp,
      maxTime: maxLagTime,
    });
    readoutLatex = `\\begin{aligned} g_{\\max}(${res.firstPeakR.toFixed(2)}) &= ${res.firstPeakG.toFixed(2)} \\\\ N_{\\text{coord}} &= ${res.coordinationNumber.toFixed(2)} \\\\ D^*_{\\text{Einstein}} &= ${res.diffusionCoeff.toFixed(4)} \\\\ g_{\\text{ineff}} &= ${res.statisticalInefficiency.toFixed(1)} \\end{aligned}`;
    equationCaption =
      'Solvation shells sharpen into crystal Bragg peaks at high ρ* and low T*, while late-time MSD slope yields Einstein diffusivity D*.';
  }

  const controlsNode = (
    <div className="space-y-4">
      {simConfig.id === 'md-lennard-jones-forces' && (
        <>
          <ParamControl
            id="md-eps"
            label="Well depth ε"
            value={epsilon}
            min={0.3}
            max={2.5}
            step={0.1}
            onChange={setEpsilon}
          />
          <ParamControl
            id="md-sig"
            label="Diameter σ (nm)"
            value={sigma}
            min={0.7}
            max={1.4}
            step={0.05}
            onChange={setSigma}
          />
          <ParamControl
            id="md-rc"
            label="Cutoff r_c (nm)"
            value={cutoffRc}
            min={1.8}
            max={3.4}
            step={0.1}
            onChange={setCutoffRc}
          />
          <ParamControl
            id="md-qprod"
            label="Charge product q₁q₂"
            value={qProduct}
            min={-1.5}
            max={1.5}
            step={0.1}
            onChange={setQProduct}
          />
          <ParamControl
            id="md-kappa"
            label="Screening κ (nm⁻¹)"
            value={kappa}
            min={0.0}
            max={2.2}
            step={0.1}
            onChange={setKappa}
          />
        </>
      )}

      {simConfig.id === 'md-pbc-verlet' && (
        <>
          <ParamControl
            id="md-natoms"
            label="Atoms N"
            value={numAtoms}
            min={9}
            max={49}
            step={1}
            onChange={setNumAtoms}
          />
          <ParamControl
            id="md-boxl"
            label="Box length L (σ)"
            value={boxLength}
            min={5.5}
            max={13.0}
            step={0.5}
            onChange={setBoxLength}
          />
          <ParamControl
            id="md-ftemp"
            label="Initial T*"
            value={fluidTemp}
            min={0.2}
            max={3.0}
            step={0.1}
            onChange={setFluidTemp}
          />
          <label className="flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer">
            <input
              type="checkbox"
              checked={usePbc}
              onChange={(e) => setUsePbc(e.target.checked)}
              className="rounded border-slate-300 text-blue-600"
            />
            Periodic Boundary Conditions (PBC)
          </label>
          <label className="flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer">
            <input
              type="checkbox"
              checked={showNeighborShell}
              onChange={(e) => setShowNeighborShell(e.target.checked)}
              className="rounded border-slate-300 text-blue-600"
            />
            Show Verlet neighbor skin
          </label>
        </>
      )}

      {simConfig.id === 'md-nvt-thermostat-barostat' && (
        <>
          <div className="space-y-1.5">
            <div className="text-xs font-semibold text-slate-700">Ensemble Controller</div>
            <div className="grid grid-cols-2 gap-1.5">
              {[
                { id: 'nve', label: 'NVE' },
                { id: 'berendsen-nvt', label: 'Berendsen' },
                { id: 'langevin-nvt', label: 'Langevin' },
                { id: 'npt-barostat', label: 'NPT Box' },
              ].map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setEnsembleMode(m.id as typeof ensembleMode)}
                  className={`px-2 py-1 text-xs font-semibold rounded-md border ${
                    ensembleMode === m.id
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-white text-slate-600 border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>
          <ParamControl
            id="md-ttarg"
            label="Target T*"
            value={targetTemp}
            min={0.4}
            max={3.0}
            step={0.1}
            onChange={setTargetTemp}
          />
          <ParamControl
            id="md-ptarg"
            label="Target Pressure P*"
            value={targetPressure}
            min={0.3}
            max={3.0}
            step={0.1}
            onChange={setTargetPressure}
          />
          <ParamControl
            id="md-tau"
            label="Coupling τ"
            value={couplingTau}
            min={0.08}
            max={1.2}
            step={0.04}
            onChange={setCouplingTau}
          />
        </>
      )}

      {simConfig.id === 'md-structure-transport' && (
        <>
          <ParamControl
            id="md-rho"
            label="Number density ρ*"
            value={densityRho}
            min={0.08}
            max={0.98}
            step={0.02}
            onChange={setDensityRho}
          />
          <ParamControl
            id="md-trtemp"
            label="Temperature T*"
            value={transportTemp}
            min={0.35}
            max={3.0}
            step={0.05}
            onChange={setTransportTemp}
          />
          <ParamControl
            id="md-lag"
            label="Max lag time t*"
            value={maxLagTime}
            min={6}
            max={24}
            step={1}
            onChange={setMaxLagTime}
          />
        </>
      )}
    </div>
  );

  const readoutNode = (
    <div className="space-y-3">
      <div className="p-3 rounded-lg bg-slate-50 border border-slate-200 overflow-x-auto">
        <div className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide mb-1.5">
          MD State Diagnostics
        </div>
        <MathBlock latex={readoutLatex} displayMode={false} />
      </div>
      <p className="text-xs text-slate-600 leading-relaxed">{equationCaption}</p>
    </div>
  );

  return (
    <SimulationWorkspace
      config={simConfig}
      allSimulations={sims33}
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
        <MolecularDynamicsCanvas
          mode={simConfig.id as MolecularDynamicsCanvasMode}
          timeS={timeS}
          displayOptions={displayOptions}
          epsilon={epsilon}
          sigma={sigma}
          cutoffRc={cutoffRc}
          qProduct={qProduct}
          kappa={kappa}
          numAtoms={numAtoms}
          boxLength={boxLength}
          fluidTemp={fluidTemp}
          usePbc={usePbc}
          showNeighborShell={showNeighborShell}
          ensembleMode={ensembleMode}
          targetTemp={targetTemp}
          targetPressure={targetPressure}
          couplingTau={couplingTau}
          densityRho={densityRho}
          transportTemp={transportTemp}
          maxLagTime={maxLagTime}
        />
      }
      rightCalculations={readoutNode}
      onNavigateTopic={onNavigateTopicTitle}
    />
  );
}
