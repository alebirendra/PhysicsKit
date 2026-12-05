import { useEffect, useState } from 'react';
import { SIMULATIONS, getSimulationById } from '../../content/registry';
import type { SimulationId } from '../../types/physics';
import {
  type BifurcationKind,
  type PhaseSystemKind,
  solveBifurcationSystem,
  solveChirikovStandardMap,
  solveDoublePendulumComparison,
  solveDrivenDampedPendulum,
  solveLogisticMapAnalysis,
  solveLorenzDivergence,
  solvePhasePortraitAndLimitCycle,
} from '../../services/physics/nonlinearDynamicsMath';
import { MathBlock } from '../../components/equations/MathText';
import { ParamControl } from '../../components/simulation/ParamControl';
import {
  type DisplayOptionsState,
  SimulationWorkspace,
} from '../../components/simulation/SimulationWorkspace';
import {
  type MapsChaosSubMode,
  NonlinearDynamicsCanvas,
  type NonlinearDynamicsCanvasMode,
  type PendulumKamSubMode,
} from './NonlinearDynamicsCanvas';

interface NonlinearDynamicsLabProps {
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

export function NonlinearDynamicsLab({
  activeSimId,
  onChangeSimId,
  onNavigateTopicTitle,
}: NonlinearDynamicsLabProps) {
  const sims28 = SIMULATIONS.filter((s) => s.chapterId === 'nonlinear-dynamics-chaos');
  const simConfig =
    sims28.find((s) => s.id === activeSimId) ??
    getSimulationById('nd-phase-stability') ??
    sims28[0];

  const [displayOptions, setDisplayOptions] = useState<DisplayOptionsState>(DEFAULT_DISPLAY);
  const [isPlaying, setIsPlaying] = useState(true);
  const [animationSpeed, setAnimationSpeed] = useState(1);
  const [timeS, setTimeS] = useState(0);

  // 1. Phase Portraits & Limit Cycles
  const [phaseKind, setPhaseKind] = useState<PhaseSystemKind>('van-der-pol');
  const [phaseParam, setPhaseParam] = useState(0.8);
  const [phaseX0, setPhaseX0] = useState(0.45);
  const [phaseV0, setPhaseV0] = useState(0.2);

  // 2. Bifurcations
  const [bifKind, setBifKind] = useState<BifurcationKind>('pitchfork');
  const [bifR, setBifR] = useState(0.65);
  const [bifX0, setBifX0] = useState(0.35);

  // 3. Maps, Lorenz & Chaos
  const [mapsMode, setMapsMode] = useState<MapsChaosSubMode>('lorenz-divergence');
  const [lorenzRho, setLorenzRho] = useState(28);
  const [lorenzDeltaExp, setLorenzDeltaExp] = useState(-4);
  const [logisticR, setLogisticR] = useState(3.75);
  const [logisticX0, setLogisticX0] = useState(0.32);

  // 4. Driven/Double Pendulum & KAM Theory
  const [pkMode, setPkMode] = useState<PendulumKamSubMode>('driven-pendulum');
  const [drivenGamma, setDrivenGamma] = useState(0.5);
  const [drivenForce, setDrivenForce] = useState(1.45);
  const [drivenOmega, setDrivenOmega] = useState(0.67);
  const [doubleTh1, setDoubleTh1] = useState(2.1);
  const [doubleTh2, setDoubleTh2] = useState(2.3);
  const [kamKickK, setKamKickK] = useState(0.85);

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
    setPhaseKind('van-der-pol');
    setPhaseParam(0.8);
    setPhaseX0(0.45);
    setPhaseV0(0.2);
    setBifKind('pitchfork');
    setBifR(0.65);
    setBifX0(0.35);
    setMapsMode('lorenz-divergence');
    setLorenzRho(28);
    setLorenzDeltaExp(-4);
    setLogisticR(3.75);
    setLogisticX0(0.32);
    setPkMode('driven-pendulum');
    setDrivenGamma(0.5);
    setDrivenForce(1.45);
    setDrivenOmega(0.67);
    setDoubleTh1(2.1);
    setDoubleTh2(2.3);
    setKamKickK(0.85);
  };

  let readoutLatex = '';
  let equationCaption = '';

  if (simConfig.id === 'nd-phase-stability') {
    const res = solvePhasePortraitAndLimitCycle({
      kind: phaseKind,
      param: phaseParam,
      x0: phaseX0,
      v0: phaseV0,
      tMax: 24,
    });
    const eq = res.equilibria[0];
    readoutLatex = `\\begin{aligned} \\text{Type} &: \\text{${eq?.classification ?? 'Equilibrium'}} \\\\ \\tau &= ${eq?.trace.toFixed(2) ?? '0.00'},\\ \\Delta = ${eq?.det.toFixed(2) ?? '0.00'} \\\\ A_{\\infty} &\\approx ${res.estimatedLimitRadius.toFixed(2)} \\end{aligned}`;
    equationCaption =
      phaseKind === 'van-der-pol'
        ? 'Linearizing at (0,0) gives τ = μ and Δ = 1: for μ > 0 the unstable origin pushes all orbits onto a unique limit cycle.'
        : 'The double well pairs a central saddle (0,0) with symmetric sinks at (±1,0) divided by a spiraling separatrix.';
  } else if (simConfig.id === 'nd-bifurcations') {
    const res = solveBifurcationSystem({
      kind: bifKind,
      r: bifR,
      x0: bifX0,
      tMax: 14,
    });
    readoutLatex = `\\begin{aligned} r &= ${res.r.toFixed(2)} \\\\ x_{\\text{end}} &= ${res.finalState.toFixed(3)} \\\\ |\\text{amp}| &= ${res.finalAmplitude.toFixed(3)} \\end{aligned}`;
    equationCaption =
      bifKind === 'saddle-node'
        ? 'Equilibria collide and annihilate cleanly at r = 0 via a tangent fold.'
        : bifKind === 'pitchfork'
          ? 'Mirror symmetry x ↦ -x breaks smoothly at r = 0 into symmetric stable branches ±√r.'
          : 'A stable spiral turns unstable at r = 0, spawning a circular limit cycle of radius √r.';
  } else if (simConfig.id === 'nd-maps-chaos-lorenz') {
    if (mapsMode === 'lorenz-divergence') {
      const delta0 = Math.pow(10, lorenzDeltaExp);
      const res = solveLorenzDivergence({ rho: lorenzRho, delta0, tMax: 22, steps: 880 });
      const horizon = Number.isFinite(res.doublingTime) ? `${res.doublingTime.toFixed(2)}\\text{ s}` : '\\infty';
      readoutLatex = `\\begin{aligned} \\rho &= ${res.rho.toFixed(1)},\\ \\delta_0 = 10^{${lorenzDeltaExp}} \\\\ \\lambda_1 &\\approx ${res.lyapunovMax.toFixed(3)}\\text{ s}^{-1} \\\\ t_{\\text{dbl}} &\\approx ${horizon} \\end{aligned}`;
      equationCaption =
        'Above ρ ≈ 24.74, twin orbits starting 10⁻⁴ apart amplify exponentially on the fractal two-wing Lorenz attractor.';
    } else {
      const res = solveLogisticMapAnalysis({ r: logisticR, x0: logisticX0 });
      readoutLatex = `\\begin{aligned} r &= ${res.r.toFixed(3)} \\\\ \\lambda(r) &= ${res.lyapunovActive.toFixed(3)} \\\\ \\text{State} &: \\text{${res.detectedPeriod ? `Period-${res.detectedPeriod}` : 'Chaos'}} \\end{aligned}`;
      equationCaption =
        'Successive period doublings accumulate at r∞ ≈ 3.57 with universal Feigenbaum scaling δ ≈ 4.669, opening into chaos interrupted by periodic windows.';
    }
  } else {
    if (pkMode === 'driven-pendulum') {
      const res = solveDrivenDampedPendulum({
        gamma: drivenGamma,
        driveAmp: drivenForce,
        driveOmega: drivenOmega,
        cycles: 70,
      });
      readoutLatex = `\\begin{aligned} F &= ${res.driveAmp.toFixed(2)},\\ \\gamma = ${res.gamma.toFixed(2)} \\\\ \\lambda_1 &\\approx ${res.lyapunovEstimate.toFixed(3)} \\\\ \\text{Pts} &= ${res.poincarePoints.length} \\end{aligned}`;
      equationCaption =
        'Stroboscopic sampling once per drive period distinguishes low-period locked orbits from chaotic strange attractors.';
    } else if (pkMode === 'double-pendulum') {
      const res = solveDoublePendulumComparison({
        theta1Initial: doubleTh1,
        theta2Initial: doubleTh2,
        delta0: 1e-3,
        tMax: 14,
      });
      readoutLatex = `\\begin{aligned} |\\Delta E/E_0| &= ${(res.relativeEnergyDrift * 100).toFixed(3)}\\% \\\\ \\lambda_{\\text{est}} &\\approx ${res.lyapunovEstimate.toFixed(2)}\\text{ s}^{-1} \\\\ \\Delta_{\\max} &= ${res.maxSeparation.toFixed(2)}\\text{ rad} \\end{aligned}`;
      equationCaption =
        'Even with total mechanical energy strictly conserved, large release angles trigger rapid chaotic divergence between identical twins.';
    } else {
      const res = solveChirikovStandardMap({ kickK: kamKickK, iterationsPerOrbit: 210 });
      readoutLatex = `\\begin{aligned} K &= ${res.kickK.toFixed(2)},\\ K_c \\approx 0.97 \\\\ \\det(J) &= 1 \\\\ \\text{KAM} &= ${(res.regularFraction * 100).toFixed(0)}\\% \\end{aligned}`;
      equationCaption =
        'Smooth KAM curves block vertical momentum transport until K exceeds Greene’s golden-ratio threshold Kc ≈ 0.9716.';
    }
  }

  const controlsNode = (
    <div className="space-y-4">
      {simConfig.id === 'nd-phase-stability' && (
        <>
          <div className="grid grid-cols-2 gap-1.5">
            {(
              [
                ['van-der-pol', 'Van der Pol'],
                ['duffing-damped', 'Double Well'],
              ] as const
            ).map(([k, label]) => (
              <button
                key={k}
                type="button"
                onClick={() => {
                  setPhaseKind(k);
                  setPhaseParam(k === 'van-der-pol' ? 0.8 : 0.35);
                }}
                className={`px-2 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                  phaseKind === k
                    ? 'bg-indigo-600 text-white border-indigo-600'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
          <ParamControl
            id="nd-phase-param"
            label={phaseKind === 'van-der-pol' ? 'Nonlinearity μ' : 'Damping γ'}
            value={phaseParam}
            min={phaseKind === 'van-der-pol' ? -0.8 : 0.05}
            max={phaseKind === 'van-der-pol' ? 2.8 : 2.0}
            step={0.05}
            onChange={setPhaseParam}
          />
          <ParamControl
            id="nd-phase-x0"
            label="Initial x₀"
            value={phaseX0}
            min={-2.4}
            max={2.4}
            step={0.05}
            onChange={setPhaseX0}
          />
          <ParamControl
            id="nd-phase-v0"
            label="Initial v₀"
            value={phaseV0}
            min={-2.4}
            max={2.4}
            step={0.05}
            onChange={setPhaseV0}
          />
        </>
      )}

      {simConfig.id === 'nd-bifurcations' && (
        <>
          <div className="grid grid-cols-3 gap-1.5">
            {(
              [
                ['saddle-node', 'Saddle'],
                ['pitchfork', 'Pitchfork'],
                ['hopf', 'Hopf'],
              ] as const
            ).map(([k, label]) => (
              <button
                key={k}
                type="button"
                onClick={() => setBifKind(k)}
                className={`px-2 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                  bifKind === k
                    ? 'bg-indigo-600 text-white border-indigo-600'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
          <ParamControl
            id="nd-bif-r"
            label="Control parameter r"
            value={bifR}
            min={-1.4}
            max={1.4}
            step={0.05}
            onChange={setBifR}
          />
          <ParamControl
            id="nd-bif-x0"
            label="Initial x₀"
            value={bifX0}
            min={-1.5}
            max={1.5}
            step={0.05}
            onChange={setBifX0}
          />
        </>
      )}

      {simConfig.id === 'nd-maps-chaos-lorenz' && (
        <>
          <div className="grid grid-cols-2 gap-1.5">
            {(
              [
                ['lorenz-divergence', 'Lorenz Attractor'],
                ['logistic-feigenbaum', 'Logistic Map'],
              ] as const
            ).map(([k, label]) => (
              <button
                key={k}
                type="button"
                onClick={() => setMapsMode(k)}
                className={`px-2 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                  mapsMode === k
                    ? 'bg-indigo-600 text-white border-indigo-600'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
          {mapsMode === 'lorenz-divergence' ? (
            <>
              <ParamControl
                id="nd-lorenz-rho"
                label="Rayleigh parameter ρ"
                value={lorenzRho}
                min={10}
                max={34}
                step={0.5}
                onChange={setLorenzRho}
              />
              <ParamControl
                id="nd-lorenz-delta"
                label="Initial offset log₁₀(δ₀)"
                value={lorenzDeltaExp}
                min={-6}
                max={-2}
                step={1}
                onChange={setLorenzDeltaExp}
              />
            </>
          ) : (
            <>
              <ParamControl
                id="nd-logistic-r"
                label="Growth rate r"
                value={logisticR}
                min={2.6}
                max={4.0}
                step={0.01}
                onChange={setLogisticR}
              />
              <ParamControl
                id="nd-logistic-x0"
                label="Initial x₀"
                value={logisticX0}
                min={0.05}
                max={0.95}
                step={0.01}
                onChange={setLogisticX0}
              />
            </>
          )}
        </>
      )}

      {simConfig.id === 'nd-pendulum-kam' && (
        <>
          <div className="grid grid-cols-3 gap-1.5">
            {(
              [
                ['driven-pendulum', 'Driven'],
                ['double-pendulum', 'Double'],
                ['standard-map-kam', 'KAM Map'],
              ] as const
            ).map(([k, label]) => (
              <button
                key={k}
                type="button"
                onClick={() => setPkMode(k)}
                className={`px-2 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                  pkMode === k
                    ? 'bg-indigo-600 text-white border-indigo-600'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
          {pkMode === 'driven-pendulum' ? (
            <>
              <ParamControl
                id="nd-driven-force"
                label="Drive amplitude F"
                value={drivenForce}
                min={0.4}
                max={1.8}
                step={0.05}
                onChange={setDrivenForce}
              />
              <ParamControl
                id="nd-driven-gamma"
                label="Damping γ"
                value={drivenGamma}
                min={0.15}
                max={0.9}
                step={0.05}
                onChange={setDrivenGamma}
              />
              <ParamControl
                id="nd-driven-omega"
                label="Drive frequency Ω"
                value={drivenOmega}
                min={0.45}
                max={1.1}
                step={0.01}
                onChange={setDrivenOmega}
              />
            </>
          ) : pkMode === 'double-pendulum' ? (
            <>
              <ParamControl
                id="nd-double-th1"
                label="Initial θ₁ (rad)"
                value={doubleTh1}
                min={0.2}
                max={3.0}
                step={0.05}
                onChange={setDoubleTh1}
              />
              <ParamControl
                id="nd-double-th2"
                label="Initial θ₂ (rad)"
                value={doubleTh2}
                min={0.2}
                max={3.0}
                step={0.05}
                onChange={setDoubleTh2}
              />
            </>
          ) : (
            <ParamControl
              id="nd-kam-kick"
              label="Kick strength K"
              value={kamKickK}
              min={0.0}
              max={2.6}
              step={0.05}
              onChange={setKamKickK}
            />
          )}
        </>
      )}
    </div>
  );

  const readoutNode = (
    <div className="space-y-3">
      <div className="p-3 rounded-lg bg-slate-50 border border-slate-200 overflow-x-auto">
        <div className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide mb-1.5">
          Live Dynamical Invariants
        </div>
        <MathBlock latex={readoutLatex} displayMode={false} />
      </div>
      <p className="text-xs text-slate-600 leading-relaxed">{equationCaption}</p>
    </div>
  );

  return (
    <SimulationWorkspace
      config={simConfig}
      allSimulations={sims28}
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
        <NonlinearDynamicsCanvas
          mode={simConfig.id as NonlinearDynamicsCanvasMode}
          timeS={timeS}
          displayOptions={displayOptions}
          phaseKind={phaseKind}
          phaseParam={phaseParam}
          phaseX0={phaseX0}
          phaseV0={phaseV0}
          bifKind={bifKind}
          bifR={bifR}
          bifX0={bifX0}
          mapsMode={mapsMode}
          lorenzRho={lorenzRho}
          lorenzDeltaExp={lorenzDeltaExp}
          logisticR={logisticR}
          logisticX0={logisticX0}
          pkMode={pkMode}
          drivenGamma={drivenGamma}
          drivenForce={drivenForce}
          drivenOmega={drivenOmega}
          doubleTh1={doubleTh1}
          doubleTh2={doubleTh2}
          kamKickK={kamKickK}
        />
      }
      rightCalculations={readoutNode}
      onNavigateTopic={onNavigateTopicTitle}
    />
  );
}
