import { useEffect, useState } from 'react';
import { SIMULATIONS, getSimulationById } from '../../content/registry';
import type { SimulationId } from '../../types/physics';
import {
  solveAdaptiveOscillator,
  solveCentralForceAndChaos,
  solveEulerVsRk4,
  solveSymplecticVerlet,
} from '../../services/physics/numericalMethodsMath';
import { MathBlock } from '../../components/equations/MathText';
import { ParamControl } from '../../components/simulation/ParamControl';
import {
  type DisplayOptionsState,
  SimulationWorkspace,
} from '../../components/simulation/SimulationWorkspace';
import {
  NumericalMethodsCanvas,
  type NumericalMethodsCanvasMode,
} from './NumericalMethodsCanvas';

interface NumericalMethodsLabProps {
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

export function NumericalMethodsLab({
  activeSimId,
  onChangeSimId,
  onNavigateTopicTitle,
}: NumericalMethodsLabProps) {
  const sims32 = SIMULATIONS.filter((s) => s.chapterId === 'numerical-methods');
  const simConfig =
    sims32.find((s) => s.id === activeSimId) ??
    getSimulationById('nm-euler-rk4') ??
    sims32[0];

  const [displayOptions, setDisplayOptions] = useState<DisplayOptionsState>(DEFAULT_DISPLAY);
  const [isPlaying, setIsPlaying] = useState(true);
  const [animationSpeed, setAnimationSpeed] = useState(1);
  const [timeS, setTimeS] = useState(0);

  // 1. Euler vs RK4
  const [omega0, setOmega0] = useState(1.2);
  const [stepDt, setStepDt] = useState(0.2);
  const [horizonT, setHorizonT] = useState(14);

  // 2. Adaptive Oscillator
  const [tolerance, setTolerance] = useState(1e-4);
  const [nonlinearityMu, setNonlinearityMu] = useState(3.0);
  const [adaptiveHorizonT, setAdaptiveHorizonT] = useState(12);

  // 3. Symplectic Verlet
  const [theta0Deg, setTheta0Deg] = useState(75);
  const [verletDt, setVerletDt] = useState(0.14);
  const [verletHorizonS, setVerletHorizonS] = useState(40);

  // 4. Central & Chaos
  const [eccentricity, setEccentricity] = useState(0.5);
  const [orbitDt, setOrbitDt] = useState(0.03);
  const [chaosDelta0, setChaosDelta0] = useState(1e-4);
  const [chaosHorizonS, setChaosHorizonS] = useState(14);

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
    setOmega0(1.2);
    setStepDt(0.2);
    setHorizonT(14);
    setTolerance(1e-4);
    setNonlinearityMu(3.0);
    setAdaptiveHorizonT(12);
    setTheta0Deg(75);
    setVerletDt(0.14);
    setVerletHorizonS(40);
    setEccentricity(0.5);
    setOrbitDt(0.03);
    setChaosDelta0(1e-4);
    setChaosHorizonS(14);
  };

  const formatSciLatex = (val: number, digits = 2): string => {
    if (val === 0) return '0';
    const exp = Math.floor(Math.log10(Math.abs(val)));
    if (exp >= -1 && exp <= 2) return val.toFixed(Math.max(0, 2 - exp));
    const mantissa = (val / 10 ** exp).toFixed(digits);
    return `${mantissa}\\times 10^{${exp}}`;
  };

  let readoutLatex = '';
  let equationCaption = '';

  if (simConfig.id === 'nm-euler-rk4') {
    const res = solveEulerVsRk4({
      omega0,
      dt: stepDt,
      totalTimeS: horizonT,
    });
    readoutLatex = `\\begin{aligned} |\\Delta x_{\\text{Euler}}| &= ${res.finalEulerErr.toFixed(3)} \\\\ |\\Delta x_{\\text{Heun}}| &= ${formatSciLatex(res.finalModEulerErr)} \\\\ |\\Delta x_{\\text{RK4}}| &= ${formatSciLatex(res.finalRk4Err)} \\\\ |R_{\\text{Euler}}(i\\omega_0 h)| &= ${res.eulerAmplificationFactor.toFixed(3)} \\end{aligned}`;
    equationCaption =
      'Explicit Euler amplifies oscillator energy every step while classic RK4 tracks four-stage Simpson probes at O(Δt⁴) accuracy.';
  } else if (simConfig.id === 'nm-adaptive-oscillator') {
    const res = solveAdaptiveOscillator({
      tolerance,
      nonlinearityMu,
      totalTimeS: adaptiveHorizonT,
    });
    readoutLatex = `\\begin{aligned} N_{\\text{acc}} &= ${res.acceptedSteps} \\\\ N_{\\text{rej}} &= ${res.rejectedSteps} \\\\ \\Delta t_{\\min} &= ${res.minDt.toFixed(4)}\\text{ s} \\\\ \\text{Saved} &= ${res.stepSavingsPct.toFixed(1)}\\% \\end{aligned}`;
    equationCaption =
      'Step-doubling RK4 shrinks Δt tightly across high-acceleration Duffing spikes and stretches smoothly across flat segments.';
  } else if (simConfig.id === 'nm-symplectic-verlet') {
    const res = solveSymplecticVerlet({
      theta0Rad: (theta0Deg * Math.PI) / 180,
      dt: verletDt,
      horizonS: verletHorizonS,
    });
    readoutLatex = `\\begin{aligned} |\\Delta E/E_0|_{\\text{Verlet}} &\\le ${(res.verletMaxRelErr * 100).toFixed(2)}\\% \\\\ |\\Delta E/E_0|_{\\text{RK4}} &= ${(res.rk4EndRelErr * 100).toFixed(3)}\\% \\\\ \\det(M_{\\text{Verlet}}) &= 1.000 \\\\ |\\Delta L/L_0|_{\\text{RB}} &= ${(res.rigidBody.relativeNormLErr * 100).toFixed(4)}\\% \\end{aligned}`;
    equationCaption =
      'Symplectic Velocity-Verlet bounds long-term Hamiltonian energy around a shadow invariant with zero secular decay.';
  } else {
    const res = solveCentralForceAndChaos({
      eccentricity,
      orbitDt,
      orbitDurationS: 16,
      chaosDelta0,
      chaosHorizonS,
    });
    const exp = Math.round(Math.log10(chaosDelta0));
    readoutLatex = `\\begin{aligned} \\Delta E_{\\text{Verlet}} &= ${res.verletEnergyDriftPct.toFixed(2)}\\% \\\\ \\Delta E_{\\text{Euler}} &= ${res.eulerEnergyDriftPct.toFixed(1)}\\% \\\\ \\delta_0 &= 10^{${exp}} \\\\ t_{\\text{horizon}} &= ${res.predictabilityHorizonS.toFixed(2)}\\text{ s} \\end{aligned}`;
    equationCaption =
      'Closed symplectic Kepler orbits contrast with Lorenz twin divergence where each decade of extra precision buys only ln(10)/λ₁ seconds.';
  }

  const controlsNode = (
    <div className="space-y-4">
      {simConfig.id === 'nm-euler-rk4' && (
        <>
          <ParamControl
            id="nm-omega0"
            label="Frequency ω₀ (rad/s)"
            value={omega0}
            min={0.6}
            max={3.0}
            step={0.1}
            onChange={setOmega0}
          />
          <ParamControl
            id="nm-step-dt"
            label="Time step Δt (s)"
            value={stepDt}
            min={0.05}
            max={0.45}
            step={0.01}
            onChange={setStepDt}
          />
          <ParamControl
            id="nm-horizon-t"
            label="Horizon T (s)"
            value={horizonT}
            min={6}
            max={24}
            step={1}
            onChange={setHorizonT}
          />
        </>
      )}

      {simConfig.id === 'nm-adaptive-oscillator' && (
        <>
          <div className="space-y-1.5">
            <div className="text-xs font-semibold text-slate-700">Error Tolerance tol</div>
            <div className="flex flex-wrap gap-1.5">
              {[1e-3, 1e-4, 1e-5].map((val) => (
                <button
                  key={val}
                  type="button"
                  onClick={() => setTolerance(val)}
                  className={`px-2.5 py-1 text-xs font-semibold rounded-md border ${
                    Math.abs(tolerance - val) < val * 0.2
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-white text-slate-600 border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  {val.toExponential(0)}
                </button>
              ))}
            </div>
          </div>
          <ParamControl
            id="nm-mu"
            label="Stiffness μ (x³ term)"
            value={nonlinearityMu}
            min={0}
            max={6}
            step={0.5}
            onChange={setNonlinearityMu}
          />
          <ParamControl
            id="nm-adapt-t"
            label="Horizon T (s)"
            value={adaptiveHorizonT}
            min={6}
            max={20}
            step={1}
            onChange={setAdaptiveHorizonT}
          />
        </>
      )}

      {simConfig.id === 'nm-symplectic-verlet' && (
        <>
          <ParamControl
            id="nm-theta0"
            label="Initial angle θ₀ (°)"
            value={theta0Deg}
            min={15}
            max={150}
            step={5}
            onChange={setTheta0Deg}
          />
          <ParamControl
            id="nm-verlet-dt"
            label="Step size Δt (s)"
            value={verletDt}
            min={0.04}
            max={0.28}
            step={0.01}
            onChange={setVerletDt}
          />
          <ParamControl
            id="nm-verlet-h"
            label="Horizon (s)"
            value={verletHorizonS}
            min={15}
            max={90}
            step={5}
            onChange={setVerletHorizonS}
          />
        </>
      )}

      {simConfig.id === 'nm-central-chaos' && (
        <>
          <ParamControl
            id="nm-ecc"
            label="Kepler eccentricity e"
            value={eccentricity}
            min={0}
            max={0.7}
            step={0.05}
            onChange={setEccentricity}
          />
          <ParamControl
            id="nm-orbit-dt"
            label="Orbit step Δt"
            value={orbitDt}
            min={0.01}
            max={0.06}
            step={0.005}
            onChange={setOrbitDt}
          />
          <div className="space-y-1.5">
            <div className="text-xs font-semibold text-slate-700">Initial separation δ₀</div>
            <div className="flex flex-wrap gap-1.5">
              {[1e-2, 1e-4, 1e-6].map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => setChaosDelta0(d)}
                  className={`px-2.5 py-1 text-xs font-semibold rounded-md border ${
                    Math.abs(chaosDelta0 - d) < d * 0.2
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-white text-slate-600 border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  {d.toExponential(0)}
                </button>
              ))}
            </div>
          </div>
          <ParamControl
            id="nm-chaos-h"
            label="Lorenz span (s)"
            value={chaosHorizonS}
            min={8}
            max={20}
            step={1}
            onChange={setChaosHorizonS}
          />
        </>
      )}
    </div>
  );

  const readoutNode = (
    <div className="space-y-3">
      <div className="p-3 rounded-lg bg-slate-50 border border-slate-200 overflow-x-auto">
        <div className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide mb-1.5">
          Integrator Diagnostics
        </div>
        <MathBlock latex={readoutLatex} displayMode={false} />
      </div>
      <p className="text-xs text-slate-600 leading-relaxed">{equationCaption}</p>
    </div>
  );

  return (
    <SimulationWorkspace
      config={simConfig}
      allSimulations={sims32}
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
        <NumericalMethodsCanvas
          mode={simConfig.id as NumericalMethodsCanvasMode}
          timeS={timeS}
          displayOptions={displayOptions}
          omega0={omega0}
          stepDt={stepDt}
          horizonT={horizonT}
          tolerance={tolerance}
          nonlinearityMu={nonlinearityMu}
          adaptiveHorizonT={adaptiveHorizonT}
          theta0Deg={theta0Deg}
          verletDt={verletDt}
          verletHorizonS={verletHorizonS}
          eccentricity={eccentricity}
          orbitDt={orbitDt}
          chaosDelta0={chaosDelta0}
          chaosHorizonS={chaosHorizonS}
        />
      }
      rightCalculations={readoutNode}
      onNavigateTopic={onNavigateTopicTitle}
    />
  );
}
