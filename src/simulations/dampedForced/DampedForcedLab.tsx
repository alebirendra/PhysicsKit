import { useEffect, useState } from 'react';
import { SIMULATIONS, getSimulationById } from '../../content/registry';
import type { SimulationId } from '../../types/physics';
import {
  solveDampedOscillator,
  solveForcedOscillator,
  solveMechanicalImpedance,
} from '../../services/physics/dampedForcedMath';
import { formatNum } from '../../services/physics/vectorMath';
import { MathBlock } from '../../components/equations/MathText';
import { ParamControl } from '../../components/simulation/ParamControl';
import {
  type DisplayOptionsState,
  SimulationWorkspace,
} from '../../components/simulation/SimulationWorkspace';
import { DampedForcedCanvas, type DampedForcedCanvasMode } from './DampedForcedCanvas';

interface DampedForcedLabProps {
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

export function DampedForcedLab({
  activeSimId,
  onChangeSimId,
  onNavigateTopicTitle,
}: DampedForcedLabProps) {
  const sims19 = SIMULATIONS.filter((s) => s.chapterId === 'damped-forced-oscillations');
  const simConfig =
    sims19.find((s) => s.id === activeSimId) ??
    getSimulationById('df-damped-regimes') ??
    sims19[0];

  const [displayOptions, setDisplayOptions] = useState<DisplayOptionsState>(DEFAULT_DISPLAY);
  const [isPlaying, setIsPlaying] = useState(false);
  const [animationSpeed, setAnimationSpeed] = useState(1);
  const [timeS, setTimeS] = useState(0.5);

  const [massKg, setMassKg] = useState(1.5);
  const [kNm, setKNm] = useState(24);
  const [bNsM, setBNsM] = useState(1.8);
  const [x0M, setX0M] = useState(0.6);
  const [v0Ms, setV0Ms] = useState(0);
  const [compareRegimes, setCompareRegimes] = useState(true);

  const [f0N, setF0N] = useState(12);
  const [driveOmegaRadS, setDriveOmegaRadS] = useState(3.8);
  const [showTransientOverlay, setShowTransientOverlay] = useState(true);

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let lastTs = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000) * animationSpeed;
      lastTs = now;
      setTimeS((prev) => (prev + dt) % 12);
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, animationSpeed]);

  const handleReset = () => {
    setDisplayOptions(DEFAULT_DISPLAY);
    setIsPlaying(false);
    setAnimationSpeed(1);
    setTimeS(0.5);
    setMassKg(1.5);
    setKNm(24);
    setBNsM(1.8);
    setX0M(0.6);
    setV0Ms(0);
    setCompareRegimes(true);
    setF0N(12);
    setDriveOmegaRadS(3.8);
    setShowTransientOverlay(true);
  };

  const dampedRes = solveDampedOscillator(massKg, kNm, bNsM, x0M, v0Ms, timeS, 10, 220);
  const forcedRes = solveForcedOscillator(
    massKg,
    kNm,
    bNsM,
    f0N,
    driveOmegaRadS,
    x0M,
    v0Ms,
    timeS,
    12,
    240,
  );
  const impRes = solveMechanicalImpedance(massKg, kNm, bNsM, f0N, driveOmegaRadS);

  const controls = (
    <div className="space-y-4">
      <ParamControl
        id="df-time"
        label="Elapsed time t"
        value={timeS}
        min={0}
        max={12}
        step={0.05}
        unit="s"
        onChange={setTimeS}
      />
      <ParamControl
        id="df-mass"
        label="Oscillator mass m"
        value={massKg}
        min={0.5}
        max={6}
        step={0.1}
        unit="kg"
        onChange={setMassKg}
      />
      <ParamControl
        id="df-k"
        label="Spring stiffness k"
        value={kNm}
        min={4}
        max={80}
        step={1}
        unit="N/m"
        onChange={setKNm}
      />
      <ParamControl
        id="df-b"
        label="Damping coefficient b"
        value={bNsM}
        min={0.1}
        max={30}
        step={0.1}
        unit="N·s/m"
        onChange={setBNsM}
      />

      {(simConfig.id === 'df-damped-regimes' || simConfig.id === 'df-decrement-q') && (
        <>
          <ParamControl
            id="df-x0"
            label="Initial displacement x₀"
            value={x0M}
            min={-0.9}
            max={0.9}
            step={0.05}
            unit="m"
            onChange={setX0M}
          />
          <ParamControl
            id="df-v0"
            label="Initial velocity v₀"
            value={v0Ms}
            min={-3.0}
            max={3.0}
            step={0.1}
            unit="m/s"
            onChange={setV0Ms}
          />
        </>
      )}

      {simConfig.id === 'df-damped-regimes' && (
        <div className="space-y-2">
          <div className="grid grid-cols-3 gap-1 p-1 bg-slate-100 rounded-lg" role="group" aria-label="Damping regime preset">
            <button
              type="button"
              onClick={() => setBNsM(Number((dampedRes.criticalB * 0.15).toFixed(1)))}
              className="px-1.5 py-1 rounded text-[11px] font-semibold bg-white text-slate-700 hover:bg-blue-50"
            >
              Under
            </button>
            <button
              type="button"
              onClick={() => setBNsM(Number(dampedRes.criticalB.toFixed(1)))}
              className="px-1.5 py-1 rounded text-[11px] font-semibold bg-white text-slate-700 hover:bg-emerald-50"
            >
              Critical
            </button>
            <button
              type="button"
              onClick={() => setBNsM(Number(Math.min(30, dampedRes.criticalB * 1.65).toFixed(1)))}
              className="px-1.5 py-1 rounded text-[11px] font-semibold bg-white text-slate-700 hover:bg-amber-50"
            >
              Over
            </button>
          </div>
          <label className="flex items-center gap-2 text-xs text-slate-700 cursor-pointer">
            <input
              type="checkbox"
              checked={compareRegimes}
              onChange={(e) => setCompareRegimes(e.target.checked)}
              className="rounded border-slate-300 text-blue-600"
            />
            <span>Overlay critical curve</span>
          </label>
        </div>
      )}

      {(simConfig.id === 'df-forced-resonance' || simConfig.id === 'df-power-impedance') && (
        <>
          <ParamControl
            id="df-f0"
            label="Drive force F₀"
            value={f0N}
            min={1}
            max={40}
            step={0.5}
            unit="N"
            onChange={setF0N}
          />
          <ParamControl
            id="df-wd"
            label="Drive frequency ω"
            value={driveOmegaRadS}
            min={0.5}
            max={12}
            step={0.1}
            unit="rad/s"
            onChange={setDriveOmegaRadS}
          />
        </>
      )}

      {simConfig.id === 'df-forced-resonance' && (
        <label className="flex items-center gap-2 text-xs text-slate-700 cursor-pointer">
          <input
            type="checkbox"
            checked={showTransientOverlay}
            onChange={(e) => setShowTransientOverlay(e.target.checked)}
            className="rounded border-slate-300 text-blue-600"
          />
          <span>Include startup transient</span>
        </label>
      )}
    </div>
  );

  const readouts = (
    <div className="space-y-3 text-xs">
      {simConfig.id === 'df-damped-regimes' && (
        <div className="space-y-1.5">
          <div>
            <MathBlock
              latex={`\\omega_0 = ${formatNum(dampedRes.omega0RadS, 2)}\\text{ rad/s}`}
              displayMode={false}
            />
          </div>
          <div>
            <MathBlock
              latex={`\\gamma = ${formatNum(dampedRes.gammaRadS, 2)}\\text{ s}^{-1},\\; \\zeta = ${formatNum(dampedRes.dampingRatioZeta, 3)}`}
              displayMode={false}
            />
          </div>
          <div>
            <MathBlock
              latex={`b_{\\text{crit}} = ${formatNum(dampedRes.criticalB, 2)}\\text{ N}\\cdot\\text{s/m}`}
              displayMode={false}
            />
          </div>
          <div>
            <MathBlock
              latex={`x(t) = ${formatNum(dampedRes.xInst, 3)}\\text{ m}`}
              displayMode={false}
            />
          </div>
          <div>
            <MathBlock
              latex={`v(t) = ${formatNum(dampedRes.vInst, 3)}\\text{ m/s}`}
              displayMode={false}
            />
          </div>
          <div>
            <MathBlock
              latex={`E(t) = ${formatNum(dampedRes.energyInstJ, 3)} / ${formatNum(dampedRes.initialEnergyJ, 3)}\\text{ J}`}
              displayMode={false}
            />
          </div>
        </div>
      )}

      {simConfig.id === 'df-decrement-q' && (
        <div className="space-y-1.5">
          <div>
            <MathBlock
              latex={`\\omega_d = ${formatNum(dampedRes.omegaDRadS, 2)}\\text{ rad/s}`}
              displayMode={false}
            />
          </div>
          <div>
            <MathBlock
              latex={`T_d = ${Number.isFinite(dampedRes.periodDS) ? formatNum(dampedRes.periodDS, 3) + '\\text{ s}' : '\\infty'}`}
              displayMode={false}
            />
          </div>
          <div>
            <MathBlock
              latex={`\\delta = \\gamma T_d = ${Number.isFinite(dampedRes.logDecrementDelta) ? formatNum(dampedRes.logDecrementDelta, 3) : '\\infty'}`}
              displayMode={false}
            />
          </div>
          <div>
            <MathBlock
              latex={`Q = \\frac{\\omega_0}{2\\gamma} = ${Number.isFinite(dampedRes.qualityFactorQ) ? formatNum(dampedRes.qualityFactorQ, 2) : '\\infty'}`}
              displayMode={false}
            />
          </div>
          <div>
            <MathBlock
              latex={`\\tau_E = \\frac{1}{2\\gamma} = ${Number.isFinite(dampedRes.relaxationTimeTauS) ? formatNum(dampedRes.relaxationTimeTauS, 2) + '\\text{ s}' : '\\infty'}`}
              displayMode={false}
            />
          </div>
        </div>
      )}

      {simConfig.id === 'df-forced-resonance' && (
        <div className="space-y-1.5">
          <div>
            <MathBlock
              latex={`\\omega_0 = ${formatNum(forcedRes.omega0RadS, 2)}\\text{ rad/s}`}
              displayMode={false}
            />
          </div>
          <div>
            <MathBlock
              latex={`\\omega_{\\text{res}} = ${formatNum(forcedRes.resonantOmegaAmpRadS, 2)}\\text{ rad/s}`}
              displayMode={false}
            />
          </div>
          <div>
            <MathBlock
              latex={`A(\\omega) = ${formatNum(forcedRes.steadyAmplitudeM, 3)}\\text{ m}`}
              displayMode={false}
            />
          </div>
          <div>
            <MathBlock
              latex={`A_{\\max} = ${formatNum(forcedRes.peakAmplitudeM, 3)}\\text{ m}`}
              displayMode={false}
            />
          </div>
          <div>
            <MathBlock
              latex={`\\phi(\\omega) = ${formatNum(forcedRes.phaseLagDeg, 1)}^\\circ`}
              displayMode={false}
            />
          </div>
          <div>
            <MathBlock
              latex={`x_{\\text{tot}}(t) = ${formatNum(forcedRes.xTotalInstM, 3)}\\text{ m}`}
              displayMode={false}
            />
          </div>
        </div>
      )}

      {simConfig.id === 'df-power-impedance' && (
        <div className="space-y-1.5">
          <div>
            <MathBlock
              latex={`R_m = ${formatNum(impRes.resistanceRm, 2)}\\text{ N}\\cdot\\text{s/m}`}
              displayMode={false}
            />
          </div>
          <div>
            <MathBlock
              latex={`X_m = ${formatNum(impRes.netReactanceXm, 2)}\\text{ N}\\cdot\\text{s/m}`}
              displayMode={false}
            />
          </div>
          <div>
            <MathBlock
              latex={`|Z_m| = ${formatNum(impRes.impedanceMag, 2)}\\text{ N}\\cdot\\text{s/m}`}
              displayMode={false}
            />
          </div>
          <div>
            <MathBlock
              latex={`v_{\\max} = ${formatNum(impRes.velocityAmpMs, 2)}\\text{ m/s}`}
              displayMode={false}
            />
          </div>
          <div>
            <MathBlock
              latex={`\\langle P\\rangle = ${formatNum(impRes.avgPowerW, 2)}\\text{ W} \\;(\\max ${formatNum(forcedRes.peakAvgPowerW, 2)})`}
              displayMode={false}
            />
          </div>
          <div>
            <MathBlock
              latex={`\\Delta\\omega = ${formatNum(forcedRes.bandwidthDeltaOmegaRadS, 2)}\\text{ rad/s},\\; \\text{PF} = ${formatNum(impRes.powerFactor, 3)}`}
              displayMode={false}
            />
          </div>
        </div>
      )}
    </div>
  );

  return (
    <SimulationWorkspace
      config={simConfig}
      allSimulations={sims19}
      onSelectSimulation={onChangeSimId}
      onReset={handleReset}
      displayOptions={displayOptions}
      onChangeDisplayOptions={setDisplayOptions}
      supportsAnimation
      isPlaying={isPlaying}
      onTogglePlay={() => setIsPlaying((p) => !p)}
      animationSpeed={animationSpeed}
      onChangeAnimationSpeed={setAnimationSpeed}
      supportsZoom
      supportsResultantToggle={false}
      supportsComponentsToggle
      leftControls={controls}
      centerCanvas={
        <DampedForcedCanvas
          mode={simConfig.id as DampedForcedCanvasMode}
          timeS={timeS}
          massKg={massKg}
          kNm={kNm}
          bNsM={bNsM}
          x0M={x0M}
          v0Ms={v0Ms}
          compareRegimes={compareRegimes}
          f0N={f0N}
          driveOmegaRadS={driveOmegaRadS}
          showTransientOverlay={showTransientOverlay}
          showGrid={displayOptions.showGrid}
          showAxisLabels={displayOptions.showAxisLabels}
          showLabels={displayOptions.showVectorLabels}
          showComponents={displayOptions.showComponents}
          zoom={displayOptions.zoom}
          ariaLabel={simConfig.title}
        />
      }
      rightCalculations={readouts}
      onNavigateTopic={onNavigateTopicTitle}
    />
  );
}
