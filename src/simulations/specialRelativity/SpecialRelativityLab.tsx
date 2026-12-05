import { useEffect, useState } from 'react';
import { SIMULATIONS, getSimulationById } from '../../content/registry';
import type { SimulationId } from '../../types/physics';
import {
  solveDilationAndContraction,
  solveLorentzBoost,
  solveRelativisticDynamics,
  solveVelocityAddition,
} from '../../services/physics/specialRelativityMath';
import { MathBlock } from '../../components/equations/MathText';
import { ParamControl } from '../../components/simulation/ParamControl';
import {
  type DisplayOptionsState,
  SimulationWorkspace,
} from '../../components/simulation/SimulationWorkspace';
import {
  SpecialRelativityCanvas,
  type SpecialRelativityCanvasMode,
} from './SpecialRelativityCanvas';

interface SpecialRelativityLabProps {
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

export function SpecialRelativityLab({
  activeSimId,
  onChangeSimId,
  onNavigateTopicTitle,
}: SpecialRelativityLabProps) {
  const sims30 = SIMULATIONS.filter((s) => s.chapterId === 'special-relativity');
  const simConfig =
    sims30.find((s) => s.id === activeSimId) ??
    getSimulationById('sr-lorentz-minkowski') ??
    sims30[0];

  const [displayOptions, setDisplayOptions] = useState<DisplayOptionsState>(DEFAULT_DISPLAY);
  const [isPlaying, setIsPlaying] = useState(true);
  const [animationSpeed, setAnimationSpeed] = useState(1);
  const [timeS, setTimeS] = useState(0);

  // 1. Lorentz & Minkowski
  const [eventX, setEventX] = useState(3.0);
  const [eventCt, setEventCt] = useState(5.0);
  const [boostBeta, setBoostBeta] = useState(0.6);

  // 2. Dilation & Contraction
  const [clockBeta, setClockBeta] = useState(0.8);
  const [properTimeTau, setProperTimeTau] = useState(2.2);
  const [properLengthL0, setProperLengthL0] = useState(150);

  // 3. Velocity Addition & Momentum
  const [frameBeta, setFrameBeta] = useState(0.6);
  const [probeUPrimeC, setProbeUPrimeC] = useState(0.6);

  // 4. Energy & Dynamics
  const [dynBeta, setDynBeta] = useState(0.8);
  const [restMassMeV, setRestMassMeV] = useState(3.0);
  const [properAccel, setProperAccel] = useState(0.8);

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
    setEventX(3.0);
    setEventCt(5.0);
    setBoostBeta(0.6);
    setClockBeta(0.8);
    setProperTimeTau(2.2);
    setProperLengthL0(150);
    setFrameBeta(0.6);
    setProbeUPrimeC(0.6);
    setDynBeta(0.8);
    setRestMassMeV(3.0);
    setProperAccel(0.8);
  };

  let readoutLatex = '';
  let equationCaption = '';

  if (simConfig.id === 'sr-lorentz-minkowski') {
    const res = solveLorentzBoost({ x: eventX, ct: eventCt, beta: boostBeta });
    readoutLatex = `\\begin{aligned} \\gamma &= ${res.gamma.toFixed(3)} \\\\ x\' &= ${res.xPrime.toFixed(2)}\\text{ ls} \\\\ ct\' &= ${res.ctPrime.toFixed(2)}\\text{ ls} \\\\ s^2 &= ${res.intervalS2.toFixed(2)}\\text{ ls}^2 \\end{aligned}`;
    equationCaption =
      'Tilting S\' axes preserves the hyperbolic spacetime interval s² = (ct)² − x² while shifting simultaneity across Δx.';
  } else if (simConfig.id === 'sr-dilation-contraction') {
    const res = solveDilationAndContraction({
      beta: clockBeta,
      properTimeTau,
      properLengthL0,
    });
    readoutLatex = `\\begin{aligned} \\gamma &= ${res.gamma.toFixed(3)} \\\\ \\Delta t &= ${res.dilatedTimeT.toFixed(2)}\\text{ s} \\\\ L &= ${res.contractedLengthL.toFixed(1)}\\text{ m} \\\\ 1/\\gamma &= ${res.contractionRatio.toFixed(3)} \\end{aligned}`;
    equationCaption =
      'Diagonal photon travel stretches moving clock ticks to Δt = γτ₀ while parallel lengths shrink to L = L₀/γ.';
  } else if (simConfig.id === 'sr-velocity-momentum') {
    const vel = solveVelocityAddition({ uPrimeC: probeUPrimeC, frameBeta });
    const dyn = solveRelativisticDynamics({ beta: frameBeta, restMassMeV: 1 });
    readoutLatex = `\\begin{aligned} u/c &= ${vel.relativisticSumC.toFixed(3)} \\\\ (u\'+v)/c &= ${vel.galileanSumC.toFixed(3)} \\\\ p/(m_0 c) &= ${dyn.momentumMeVc.toFixed(3)} \\\\ \\gamma_{\\text{tot}} &= ${vel.gammaTotal.toFixed(2)} \\end{aligned}`;
    equationCaption =
      'Relativistic velocity addition keeps u < c for all boosts while relativistic momentum γm₀v diverges smoothly as v → c.';
  } else {
    const dyn = solveRelativisticDynamics({
      beta: dynBeta,
      restMassMeV,
      accelOverCPerS: properAccel,
      elapsedS: timeS % 6,
    });
    readoutLatex = `\\begin{aligned} pc &= ${dyn.momentumMeVc.toFixed(2)}\\text{ MeV} \\\\ E &= ${dyn.totalEnergyMeV.toFixed(2)}\\text{ MeV} \\\\ K &= ${dyn.kineticEnergyMeV.toFixed(2)}\\text{ MeV} \\\\ K_{\\text{Newt}} &= ${dyn.newtonianKineticMeV.toFixed(2)}\\text{ MeV} \\end{aligned}`;
    equationCaption =
      'E² = (pc)² + (m₀c²)² stays invariant on the mass shell while constant-force acceleration follows a sub-luminal hyperbolic curve.';
  }

  const controlsNode = (
    <div className="space-y-4">
      {simConfig.id === 'sr-lorentz-minkowski' && (
        <>
          <ParamControl
            id="sr-boost-beta"
            label="Frame speed β = v/c"
            value={boostBeta}
            min={-0.9}
            max={0.9}
            step={0.05}
            onChange={setBoostBeta}
          />
          <ParamControl
            id="sr-event-x"
            label="Event position x (ls)"
            value={eventX}
            min={-5.0}
            max={5.0}
            step={0.5}
            onChange={setEventX}
          />
          <ParamControl
            id="sr-event-ct"
            label="Event time ct (ls)"
            value={eventCt}
            min={-5.0}
            max={6.0}
            step={0.5}
            onChange={setEventCt}
          />
        </>
      )}

      {simConfig.id === 'sr-dilation-contraction' && (
        <>
          <ParamControl
            id="sr-clock-beta"
            label="Clock / ship speed β = v/c"
            value={clockBeta}
            min={0.0}
            max={0.95}
            step={0.05}
            onChange={setClockBeta}
          />
          <ParamControl
            id="sr-proper-tau"
            label="Proper time τ₀ (s)"
            value={properTimeTau}
            min={1.0}
            max={5.0}
            step={0.2}
            onChange={setProperTimeTau}
          />
          <ParamControl
            id="sr-proper-l0"
            label="Rest length L₀ (m)"
            value={properLengthL0}
            min={50}
            max={250}
            step={10}
            onChange={setProperLengthL0}
          />
        </>
      )}

      {simConfig.id === 'sr-velocity-momentum' && (
        <>
          <ParamControl
            id="sr-vel-beta"
            label="Frame speed β = v/c"
            value={frameBeta}
            min={0.0}
            max={0.95}
            step={0.05}
            onChange={setFrameBeta}
          />
          <ParamControl
            id="sr-vel-uprime"
            label="Probe speed u'/c"
            value={probeUPrimeC}
            min={0.0}
            max={0.95}
            step={0.05}
            onChange={setProbeUPrimeC}
          />
        </>
      )}

      {simConfig.id === 'sr-energy-dynamics' && (
        <>
          <ParamControl
            id="sr-dyn-beta"
            label="Particle speed β = v/c"
            value={dynBeta}
            min={0.05}
            max={0.95}
            step={0.05}
            onChange={setDynBeta}
          />
          <ParamControl
            id="sr-dyn-mass"
            label="Rest energy m₀c² (MeV)"
            value={restMassMeV}
            min={1.0}
            max={10.0}
            step={0.5}
            onChange={setRestMassMeV}
          />
          <ParamControl
            id="sr-dyn-accel"
            label="Proper accel a₀/c (s⁻¹)"
            value={properAccel}
            min={0.2}
            max={2.0}
            step={0.1}
            onChange={setProperAccel}
          />
        </>
      )}
    </div>
  );

  const readoutNode = (
    <div className="space-y-3">
      <div className="p-3 rounded-lg bg-slate-50 border border-slate-200 overflow-x-auto">
        <div className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide mb-1.5">
          Live Relativistic Invariants
        </div>
        <MathBlock latex={readoutLatex} displayMode={false} />
      </div>
      <p className="text-xs text-slate-600 leading-relaxed">{equationCaption}</p>
    </div>
  );

  return (
    <SimulationWorkspace
      config={simConfig}
      allSimulations={sims30}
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
        <SpecialRelativityCanvas
          mode={simConfig.id as SpecialRelativityCanvasMode}
          timeS={timeS}
          displayOptions={displayOptions}
          eventX={eventX}
          eventCt={eventCt}
          boostBeta={boostBeta}
          clockBeta={clockBeta}
          properTimeTau={properTimeTau}
          properLengthL0={properLengthL0}
          frameBeta={frameBeta}
          probeUPrimeC={probeUPrimeC}
          dynBeta={dynBeta}
          restMassMeV={restMassMeV}
          properAccel={properAccel}
        />
      }
      rightCalculations={readoutNode}
      onNavigateTopic={onNavigateTopicTitle}
    />
  );
}
