import { useEffect, useState } from 'react';
import { SIMULATIONS, getSimulationById } from '../../content/registry';
import type { SimulationId } from '../../types/physics';
import {
  solveCoupledBeats,
  solveCoupledPendulums,
  solveDiscreteChain,
  solveTwoCoupledOscillators,
} from '../../services/physics/coupledOscillationsMath';
import { formatNum } from '../../services/physics/vectorMath';
import { MathBlock } from '../../components/equations/MathText';
import { ParamControl } from '../../components/simulation/ParamControl';
import {
  type DisplayOptionsState,
  SimulationWorkspace,
} from '../../components/simulation/SimulationWorkspace';
import {
  CoupledOscillationsCanvas,
  type CoupledOscillationsCanvasMode,
} from './CoupledOscillationsCanvas';

interface CoupledOscillationsLabProps {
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

export function CoupledOscillationsLab({
  activeSimId,
  onChangeSimId,
  onNavigateTopicTitle,
}: CoupledOscillationsLabProps) {
  const sims20 = SIMULATIONS.filter((s) => s.chapterId === 'coupled-oscillations');
  const simConfig =
    sims20.find((s) => s.id === activeSimId) ??
    getSimulationById('co-two-spring-modes') ??
    sims20[0];

  const [displayOptions, setDisplayOptions] = useState<DisplayOptionsState>(DEFAULT_DISPLAY);
  const [isPlaying, setIsPlaying] = useState(false);
  const [animationSpeed, setAnimationSpeed] = useState(1);
  const [timeS, setTimeS] = useState(0);

  const [m1, setM1] = useState(1.0);
  const [m2, setM2] = useState(1.0);
  const [k1, setK1] = useState(16);
  const [k2, setK2] = useState(16);
  const [kc, setKc] = useState(1.5);
  const [x10, setX10] = useState(0.8);
  const [x20, setX20] = useState(0);
  const [v10, setV10] = useState(0);
  const [v20, setV20] = useState(0);

  const [pendLengthM, setPendLengthM] = useState(2.45);
  const [pendAttachRatio, setPendAttachRatio] = useState(0.7);
  const [theta10Deg, setTheta10Deg] = useState(10);
  const [theta20Deg, setTheta20Deg] = useState(0);

  const [chainCountN, setChainCountN] = useState(7);
  const [chainModeN, setChainModeN] = useState(2);
  const [showContinuousOverlay, setShowContinuousOverlay] = useState(true);

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let lastTs = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000) * animationSpeed;
      lastTs = now;
      setTimeS((prev) => (prev + dt) % 40);
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, animationSpeed]);

  const handleReset = () => {
    setDisplayOptions(DEFAULT_DISPLAY);
    setIsPlaying(false);
    setAnimationSpeed(1);
    setTimeS(0);
    setM1(1.0);
    setM2(1.0);
    setK1(16);
    setK2(16);
    setKc(1.5);
    setX10(0.8);
    setX20(0);
    setV10(0);
    setV20(0);
    setPendLengthM(2.45);
    setPendAttachRatio(0.7);
    setTheta10Deg(10);
    setTheta20Deg(0);
    setChainCountN(7);
    setChainModeN(2);
    setShowContinuousOverlay(true);
  };

  const twoRes = solveTwoCoupledOscillators({ m1, m2, k1, k2, kc, x10, x20, v10, v20, timeS });
  const pendRes = solveCoupledPendulums({
    massKg: m1,
    lengthM: pendLengthM,
    gravity: 9.8,
    kc,
    attachRatio: pendAttachRatio,
    theta10Deg,
    theta20Deg,
    timeS,
  });
  const beatsRes = solveCoupledBeats({ massKg: m1, k: k1, kc, x10, timeS });
  const chainRes = solveDiscreteChain({
    countN: chainCountN,
    activeModeN: chainModeN,
    massKg: m1,
    stiffnessK: k1,
    amplitude: 1,
    timeS,
  });

  const controls = (
    <div className="space-y-4">
      <ParamControl
        id="co-time"
        label="Elapsed time t"
        value={timeS}
        min={0}
        max={40}
        step={0.05}
        unit="s"
        onChange={setTimeS}
      />

      {(simConfig.id === 'co-two-spring-modes' || simConfig.id === 'co-eigen-orthogonality') && (
        <>
          <ParamControl id="co-m1" label="Mass m₁" value={m1} min={0.5} max={5} step={0.5} unit="kg" onChange={setM1} />
          <ParamControl id="co-m2" label="Mass m₂" value={m2} min={0.5} max={5} step={0.5} unit="kg" onChange={setM2} />
          <ParamControl id="co-k1" label="Outer spring k₁" value={k1} min={2} max={40} step={1} unit="N/m" onChange={setK1} />
          <ParamControl id="co-k2" label="Outer spring k₂" value={k2} min={2} max={40} step={1} unit="N/m" onChange={setK2} />
          <ParamControl id="co-kc" label="Coupling spring k_c" value={kc} min={0} max={30} step={0.5} unit="N/m" onChange={setKc} />
        </>
      )}

      {simConfig.id === 'co-two-spring-modes' && (
        <>
          <ParamControl id="co-x10" label="Initial x₁(0)" value={x10} min={-1} max={1} step={0.05} unit="m" onChange={setX10} />
          <ParamControl id="co-x20" label="Initial x₂(0)" value={x20} min={-1} max={1} step={0.05} unit="m" onChange={setX20} />
          <div className="pt-2 border-t border-slate-100 space-y-1.5">
            <div className="text-[11px] font-semibold text-slate-500">Presets</div>
            <div className="grid grid-cols-3 gap-1.5">
              <button
                type="button"
                onClick={() => { setM1(1); setM2(1); setK1(16); setK2(16); setKc(6); setX10(0.6); setX20(0.6); setTimeS(0); }}
                className="px-2 py-1 rounded border border-slate-200 text-[11px] font-medium hover:bg-slate-50"
              >
                Mode 1 (+,+)
              </button>
              <button
                type="button"
                onClick={() => { setM1(1); setM2(1); setK1(16); setK2(16); setKc(6); setX10(0.6); setX20(-0.6); setTimeS(0); }}
                className="px-2 py-1 rounded border border-slate-200 text-[11px] font-medium hover:bg-slate-50"
              >
                Mode 2 (+,−)
              </button>
              <button
                type="button"
                onClick={() => { setM1(1); setM2(2); setK1(10); setK2(20); setKc(10); setX10(0.8); setX20(0); setTimeS(0); }}
                className="px-2 py-1 rounded border border-slate-200 text-[11px] font-medium hover:bg-slate-50"
              >
                Asymmetric
              </button>
            </div>
          </div>
        </>
      )}

      {simConfig.id === 'co-eigen-orthogonality' && (
        <>
          <ParamControl id="co-pend-l" label="Pendulum length L" value={pendLengthM} min={0.5} max={4} step={0.05} unit="m" onChange={setPendLengthM} />
          <ParamControl id="co-pend-att" label="Attachment ratio ℓ_c / L" value={pendAttachRatio} min={0.2} max={1} step={0.05} unit="" onChange={setPendAttachRatio} />
          <ParamControl id="co-th1" label="Initial θ₁(0)" value={theta10Deg} min={-15} max={15} step={1} unit="°" onChange={setTheta10Deg} />
          <ParamControl id="co-th2" label="Initial θ₂(0)" value={theta20Deg} min={-15} max={15} step={1} unit="°" onChange={setTheta20Deg} />
        </>
      )}

      {simConfig.id === 'co-beats-energy' && (
        <>
          <ParamControl id="co-bm" label="Identical mass m" value={m1} min={0.5} max={4} step={0.5} unit="kg" onChange={setM1} />
          <ParamControl id="co-bk" label="Outer stiffness k" value={k1} min={8} max={40} step={1} unit="N/m" onChange={setK1} />
          <ParamControl id="co-bkc" label="Weak coupling k_c" value={kc} min={0.2} max={8} step={0.1} unit="N/m" onChange={setKc} />
          <ParamControl id="co-bx0" label="Initial x₁(0)" value={x10} min={0.2} max={1.2} step={0.05} unit="m" onChange={setX10} />
        </>
      )}

      {simConfig.id === 'co-chain-continuous' && (
        <>
          <ParamControl
            id="co-chain-n"
            label="Particle count N"
            value={chainCountN}
            min={2}
            max={16}
            step={1}
            unit="beads"
            onChange={(val) => {
              const nextN = Math.round(val);
              setChainCountN(nextN);
              if (chainModeN > nextN) setChainModeN(nextN);
            }}
          />
          <ParamControl
            id="co-chain-mode"
            label="Mode index n"
            value={chainModeN}
            min={1}
            max={chainCountN}
            step={1}
            unit="mode"
            onChange={(val) => setChainModeN(Math.round(val))}
          />
          <ParamControl id="co-cm" label="Bead mass m" value={m1} min={0.5} max={4} step={0.5} unit="kg" onChange={setM1} />
          <ParamControl id="co-ck" label="Spring stiffness k" value={k1} min={5} max={80} step={5} unit="N/m" onChange={setK1} />
          <label className="flex items-center justify-between gap-2 text-xs text-slate-700 pt-1 cursor-pointer">
            <span>Show continuous string envelope</span>
            <input
              type="checkbox"
              checked={showContinuousOverlay}
              onChange={(e) => setShowContinuousOverlay(e.target.checked)}
              className="rounded border-slate-300 text-blue-600 focus:ring-blue-500"
            />
          </label>
        </>
      )}
    </div>
  );

  const readouts = (
    <div className="space-y-3">
      {simConfig.id === 'co-two-spring-modes' && (
        <div className="space-y-1.5 text-xs">
          <div><MathBlock latex={`\\omega_1 = ${formatNum(twoRes.omega1)}\\text{ rad/s}`} displayMode={false} /></div>
          <div><MathBlock latex={`\\omega_2 = ${formatNum(twoRes.omega2)}\\text{ rad/s}`} displayMode={false} /></div>
          <div><MathBlock latex={`q_1(t) = ${formatNum(twoRes.q1)}, \\; q_2(t) = ${formatNum(twoRes.q2)}`} displayMode={false} /></div>
          <div><MathBlock latex={`x_1(t) = ${formatNum(twoRes.x1)}\\text{ m}, \\; x_2(t) = ${formatNum(twoRes.x2)}\\text{ m}`} displayMode={false} /></div>
          <div><MathBlock latex={`E_{\\text{tot}} = ${formatNum(twoRes.totalEnergyJ)}\\text{ J}`} displayMode={false} /></div>
        </div>
      )}

      {simConfig.id === 'co-eigen-orthogonality' && (
        <div className="space-y-1.5 text-xs">
          <div><MathBlock latex={`\\omega_{1,\\text{pend}} = ${formatNum(pendRes.omega1)}\\text{ rad/s}`} displayMode={false} /></div>
          <div><MathBlock latex={`\\omega_{2,\\text{pend}} = ${formatNum(pendRes.omega2)}\\text{ rad/s}`} displayMode={false} /></div>
          <div><MathBlock latex={`\\mathbf{v}_1 = (${formatNum(twoRes.mode1[0])},\\, ${formatNum(twoRes.mode1[1])})^T`} displayMode={false} /></div>
          <div><MathBlock latex={`\\mathbf{v}_2 = (${formatNum(twoRes.mode2[0])},\\, ${formatNum(twoRes.mode2[1])})^T`} displayMode={false} /></div>
          <div><MathBlock latex={`\\mathbf{v}_1^T\\mathbf{M}\\mathbf{v}_2 = ${twoRes.mOrthogonalityDot.toFixed(4)}`} displayMode={false} /></div>
        </div>
      )}

      {simConfig.id === 'co-beats-energy' && (
        <div className="space-y-1.5 text-xs">
          <div><MathBlock latex={`\\omega_{\\text{avg}} = ${formatNum(beatsRes.omegaAvg)}\\text{ rad/s}`} displayMode={false} /></div>
          <div><MathBlock latex={`\\omega_{\\text{mod}} = ${formatNum(beatsRes.omegaMod)}\\text{ rad/s}`} displayMode={false} /></div>
          <div><MathBlock latex={`t_{\\text{transfer}} = ${formatNum(beatsRes.transferTimeS)}\\text{ s}`} displayMode={false} /></div>
          <div><MathBlock latex={`E_1 = ${formatNum(beatsRes.energy1J)}\\text{ J}, \\; E_2 = ${formatNum(beatsRes.energy2J)}\\text{ J}`} displayMode={false} /></div>
          <div><MathBlock latex={`E_{\\text{tot}} = ${formatNum(beatsRes.totalEnergyJ)}\\text{ J}`} displayMode={false} /></div>
        </div>
      )}

      {simConfig.id === 'co-chain-continuous' && (
        <div className="space-y-1.5 text-xs">
          <div><MathBlock latex={`\\omega_{${chainRes.activeModeN}} = ${formatNum(chainRes.omegaActive)}\\text{ rad/s}`} displayMode={false} /></div>
          <div><MathBlock latex={`\\omega_{\\text{cont}} = ${formatNum(chainRes.omegaContinuousActive)}\\text{ rad/s}`} displayMode={false} /></div>
          <div><MathBlock latex={`\\omega_{\\max} = ${formatNum(chainRes.omegaMaxCutoff)}\\text{ rad/s}`} displayMode={false} /></div>
          <div><MathBlock latex={`T_n = ${formatNum(chainRes.periodActiveS)}\\text{ s}`} displayMode={false} /></div>
        </div>
      )}
    </div>
  );

  return (
    <SimulationWorkspace
      config={simConfig}
      allSimulations={sims20}
      onSelectSimulation={onChangeSimId}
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
      leftControls={controls}
      centerCanvas={
        <CoupledOscillationsCanvas
          mode={simConfig.id as CoupledOscillationsCanvasMode}
          timeS={timeS}
          m1={m1}
          m2={m2}
          k1={k1}
          k2={k2}
          kc={kc}
          x10={x10}
          x20={x20}
          v10={v10}
          v20={v20}
          pendLengthM={pendLengthM}
          pendAttachRatio={pendAttachRatio}
          theta10Deg={theta10Deg}
          theta20Deg={theta20Deg}
          chainCountN={chainCountN}
          chainModeN={chainModeN}
          showContinuousOverlay={showContinuousOverlay}
          displayOptions={displayOptions}
        />
      }
      rightCalculations={readouts}
      onNavigateTopic={onNavigateTopicTitle}
    />
  );
}
