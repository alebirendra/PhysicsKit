import { useEffect, useState } from 'react';
import { SIMULATIONS, getSimulationById } from '../../content/registry';
import type { SimulationId } from '../../types/physics';
import {
  solveAdiabaticRamp,
  solveCanonicalPerturbation,
  solveLindstedtDuffing,
  solveMultiScaleVanDerPol,
  solveNonlinearDuffingResonance,
  solveRegularVsSecular,
} from '../../services/physics/perturbationTheoryMath';
import { MathBlock } from '../../components/equations/MathText';
import { ParamControl } from '../../components/simulation/ParamControl';
import {
  type DisplayOptionsState,
  SimulationWorkspace,
} from '../../components/simulation/SimulationWorkspace';
import {
  type CanonicalAdiabaticMode,
  type LindstedtMultiScaleMode,
  type PerturbationCanvasMode,
  PerturbationTheoryCanvas,
} from './PerturbationTheoryCanvas';

interface PerturbationTheoryLabProps {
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

function getSampleIndex(tS: number, tMax: number, length: number): number {
  if (length <= 1 || !Number.isFinite(tS) || !Number.isFinite(tMax) || tMax <= 0) {
    return 0;
  }
  const wrapped = ((tS % tMax) + tMax) % tMax;
  return Math.max(0, Math.min(length - 1, Math.floor((wrapped / tMax) * (length - 1))));
}

export function PerturbationTheoryLab({
  activeSimId,
  onChangeSimId,
  onNavigateTopicTitle,
}: PerturbationTheoryLabProps) {
  const sims27 = SIMULATIONS.filter((s) => s.chapterId === 'perturbation-theory');
  const simConfig =
    sims27.find((s) => s.id === activeSimId) ??
    getSimulationById('pt-regular-secular') ??
    sims27[0];

  const [displayOptions, setDisplayOptions] = useState<DisplayOptionsState>(DEFAULT_DISPLAY);
  const [isPlaying, setIsPlaying] = useState(true);
  const [animationSpeed, setAnimationSpeed] = useState(1);
  const [timeS, setTimeS] = useState(0);

  // 1. Regular & Secular
  const [regOmega0, setRegOmega0] = useState(2.0);
  const [regEpsilon, setRegEpsilon] = useState(0.2);
  const [regAmplitude, setRegAmplitude] = useState(1.2);
  const [regTMax, setRegTMax] = useState(28);

  // 2. Lindstedt & Multiple-Scale
  const [lmsMode, setLmsMode] = useState<LindstedtMultiScaleMode>('lindstedt-duffing');
  const [lpOmega0, setLpOmega0] = useState(2.0);
  const [lpEpsilon, setLpEpsilon] = useState(0.25);
  const [lpAmplitude, setLpAmplitude] = useState(1.2);
  const [vdpEpsilon, setVdpEpsilon] = useState(0.22);
  const [vdpInitAmplitude, setVdpInitAmplitude] = useState(0.5);

  // 3. Canonical & Adiabatic
  const [caMode, setCaMode] = useState<CanonicalAdiabaticMode>('adiabatic-ramp');
  const [adOmegaInit, setAdOmegaInit] = useState(1.2);
  const [adOmegaFinal, setAdOmegaFinal] = useState(3.2);
  const [adRampRate, setAdRampRate] = useState(0.18);
  const [cpOmega0, setCpOmega0] = useState(2.0);
  const [cpEpsilon, setCpEpsilon] = useState(0.35);
  const [cpQ0, setCpQ0] = useState(1.2);

  // 4. Nonlinear Resonance
  const [resOmega0, setResOmega0] = useState(2.0);
  const [resGamma, setResGamma] = useState(0.18);
  const [resEpsilon, setResEpsilon] = useState(0.65);
  const [resForce, setResForce] = useState(0.85);
  const [resDriveOmega, setResDriveOmega] = useState(2.25);
  const [resHighBranch, setResHighBranch] = useState(true);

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
    setRegOmega0(2.0);
    setRegEpsilon(0.2);
    setRegAmplitude(1.2);
    setRegTMax(28);
    setLmsMode('lindstedt-duffing');
    setLpOmega0(2.0);
    setLpEpsilon(0.25);
    setLpAmplitude(1.2);
    setVdpEpsilon(0.22);
    setVdpInitAmplitude(0.5);
    setCaMode('adiabatic-ramp');
    setAdOmegaInit(1.2);
    setAdOmegaFinal(3.2);
    setAdRampRate(0.18);
    setCpOmega0(2.0);
    setCpEpsilon(0.35);
    setCpQ0(1.2);
    setResOmega0(2.0);
    setResGamma(0.18);
    setResEpsilon(0.65);
    setResForce(0.85);
    setResDriveOmega(2.25);
    setResHighBranch(true);
  };

  let readoutLatex = '';
  let equationCaption = '';

  if (simConfig.id === 'pt-regular-secular') {
    const res = solveRegularVsSecular({
      omega0: regOmega0,
      epsilon: regEpsilon,
      amplitude: regAmplitude,
      tMax: regTMax,
    });
    const cur = res.samples[getSampleIndex(timeS, res.tMax, res.samples.length)];
    const tbStr = Number.isFinite(res.breakdownTime) ? `${res.breakdownTime.toFixed(1)}\\text{ s}` : '\\infty';
    readoutLatex = `\\begin{aligned} t &= ${cur.t.toFixed(2)}\\text{ s} \\\\ x_{\\text{exact}} &= ${cur.xExact.toFixed(3)}\\text{ m} \\\\ x_{\\text{reg}} &= ${cur.xRegular.toFixed(3)}\\text{ m} \\\\ |\\Delta x| &= ${cur.absErrorRegular.toFixed(3)}\\text{ m} \\\\ t_{\\text{break}} &= ${tbStr} \\end{aligned}`;
    equationCaption =
      'Notice how x_exact stays strictly inside ±A while x₀ + εx₁ grows linearly due to its secular t sin(ω₀t) term.';
  } else if (simConfig.id === 'pt-lindstedt-multiscale') {
    if (lmsMode === 'lindstedt-duffing') {
      const res = solveLindstedtDuffing({
        omega0: lpOmega0,
        epsilon: lpEpsilon,
        amplitude: lpAmplitude,
        tMax: 32,
      });
      const cur = res.samples[getSampleIndex(timeS, res.tMax, res.samples.length)];
      readoutLatex = `\\begin{aligned} \\omega_1 &= ${res.omega1.toFixed(4)} \\\\ \\omega_{\\text{LP}} &= ${res.omegaLindstedt.toFixed(3)}\\text{ rad/s} \\\\ x_{\\text{exact}} &= ${cur.xExact.toFixed(3)}\\text{ m} \\\\ x_{\\text{LP}} &= ${cur.xApprox.toFixed(3)}\\text{ m} \\\\ \\text{RMS err} &= ${res.rmsError.toFixed(4)}\\text{ m} \\end{aligned}`;
      equationCaption =
        'Absorbing the cubic frequency shift into strained time τ = ω_LP t keeps x_LP locked in phase with the exact nonlinear orbit.';
    } else {
      const res = solveMultiScaleVanDerPol({
        epsilon: vdpEpsilon,
        initialAmplitude: vdpInitAmplitude,
        tMax: 32,
      });
      const cur = res.samples[getSampleIndex(timeS, res.tMax, res.samples.length)];
      readoutLatex = `\\begin{aligned} t &= ${cur.t.toFixed(2)}\\text{ s} \\\\ A(\\varepsilon t) &= ${cur.envelope.toFixed(3)} \\\\ x(t) &= ${cur.xExact.toFixed(3)} \\\\ r_{\\text{lim}} &= 2.000 \\\\ \\text{Env RMS} &= ${res.rmsEnvelopeError.toFixed(4)} \\end{aligned}`;
      equationCaption =
        'Multiple-scale slow flow dA/dT₁ = ½A(1 − A²/4) predicts the exact approach to the r = 2 limit cycle from inside or outside.';
    }
  } else if (simConfig.id === 'pt-canonical-adiabatic') {
    if (caMode === 'adiabatic-ramp') {
      const res = solveAdiabaticRamp({
        mass: 1.0,
        omegaInitial: adOmegaInit,
        omegaFinal: adOmegaFinal,
        rampRate: adRampRate,
        q0: 1.6,
        p0: 0.0,
        tMax: 44,
      });
      const cur = res.samples[getSampleIndex(timeS, res.tMax, res.samples.length)];
      readoutLatex = `\\begin{aligned} \\omega(t) &= ${cur.omega.toFixed(2)}\\text{ rad/s} \\\\ E(t) &= ${cur.energy.toFixed(2)}\\text{ J} \\\\ I(t) &= ${cur.action.toFixed(3)}\\text{ J}\\cdot\\text{s} \\\\ \\varepsilon_{\\text{ad}} &= ${res.maxAdiabaticity.toFixed(2)} \\\\ \\Delta I/I_0 &= ${(res.relativeActionDrift * 100).toFixed(2)}\\% \\end{aligned}`;
      equationCaption =
        'When the ramp rate is slow (ε_ad ≪ 1), E(t) climbs proportionally with ω(t) while phase-space area 2πI stays conserved.';
    } else {
      const res = solveCanonicalPerturbation({
        mass: 1.0,
        omega0: cpOmega0,
        epsilon: cpEpsilon,
        q0: cpQ0,
        p0: 0,
        tMax: 14,
      });
      const cur = res.samples[getSampleIndex(timeS, res.tMax, res.samples.length)];
      readoutLatex = `\\begin{aligned} J(t) &= ${cur.bareActionJ.toFixed(3)} \\\\ J'(t) &= ${cur.transformedActionJPrime.toFixed(3)} \\\\ \\Delta J_{\\text{span}} &= ${res.bareActionSpread.toFixed(3)} \\\\ \\Delta J'_{\\text{span}} &= ${res.transformedActionSpread.toFixed(3)} \\\\ \\omega_{\\text{eff}} &= ${res.effectiveFreq.toFixed(3)}\\text{ rad/s} \\end{aligned}`;
      equationCaption =
        "Canonical generating function S₁ removes the oscillating θ-ripple from bare J, flattening J' into a perturbed action invariant.";
    }
  } else {
    const res = solveNonlinearDuffingResonance({
      omega0: resOmega0,
      gamma: resGamma,
      epsilon: resEpsilon,
      forceAmplitude: resForce,
      driveOmega: resDriveOmega,
      initialHighBranch: resHighBranch,
    });
    const idx = getSampleIndex(timeS, res.drivenTrajectory[res.drivenTrajectory.length - 1]?.t ?? 10, res.drivenTrajectory.length);
    const cur = res.drivenTrajectory[idx];
    const rootCount = res.driveRoots.length;
    const omBb = Math.sqrt(Math.max(0.01, resOmega0 * resOmega0 + 0.75 * resEpsilon * res.steadyStateAmplitude * res.steadyStateAmplitude));
    readoutLatex = `\\begin{aligned} \\Omega &= ${res.driveOmega.toFixed(2)}\\text{ rad/s} \\\\ x(t) &= ${cur ? cur.x.toFixed(2) : '0.00'}\\text{ m} \\\\ A_{\\text{sim}} &= ${res.steadyStateAmplitude.toFixed(3)}\\text{ m} \\\\ \\text{Roots} &= ${rootCount} \\\\ \\Omega_{\\text{bb}} &= ${omBb.toFixed(2)}\\text{ rad/s} \\end{aligned}`;
    equationCaption =
      'Toggle upper vs. lower initial branch inside a 3-root bistable overhang to observe nonlinear Duffing hysteresis directly.';
  }

  const controlsNode = (
    <div className="space-y-4">
      {simConfig.id === 'pt-regular-secular' && (
        <>
          <ParamControl
            id="pt-reg-w0"
            label="Natural frequency ω₀"
            value={regOmega0}
            min={0.8}
            max={4.0}
            step={0.1}
            unit="rad/s"
            onChange={setRegOmega0}
          />
          <ParamControl
            id="pt-reg-eps"
            label="Nonlinearity ε"
            value={regEpsilon}
            min={0.0}
            max={0.6}
            step={0.02}
            onChange={setRegEpsilon}
          />
          <ParamControl
            id="pt-reg-amp"
            label="Initial amplitude A"
            value={regAmplitude}
            min={0.4}
            max={2.0}
            step={0.1}
            unit="m"
            onChange={setRegAmplitude}
          />
          <ParamControl
            id="pt-reg-tmax"
            label="Time window t_max"
            value={regTMax}
            min={10}
            max={45}
            step={1}
            unit="s"
            onChange={setRegTMax}
          />
        </>
      )}

      {simConfig.id === 'pt-lindstedt-multiscale' && (
        <>
          <div className="space-y-1.5">
            <span className="text-xs font-semibold text-slate-600">Perturbation Technique</span>
            <div className="grid grid-cols-2 gap-1.5">
              {(
                [
                  ['lindstedt-duffing', 'Lindstedt (Duffing)'],
                  ['multiscale-vanderpol', 'Two-Timing (VdP)'],
                ] as const
              ).map(([val, lbl]) => (
                <button
                  key={val}
                  type="button"
                  onClick={() => setLmsMode(val)}
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                    lmsMode === val
                      ? 'bg-indigo-600 text-white border-indigo-600'
                      : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  {lbl}
                </button>
              ))}
            </div>
          </div>
          {lmsMode === 'lindstedt-duffing' ? (
            <>
              <ParamControl
                id="pt-lp-w0"
                label="Natural frequency ω₀"
                value={lpOmega0}
                min={0.8}
                max={4.0}
                step={0.1}
                unit="rad/s"
                onChange={setLpOmega0}
              />
              <ParamControl
                id="pt-lp-eps"
                label="Perturbation ε"
                value={lpEpsilon}
                min={-0.3}
                max={0.6}
                step={0.02}
                onChange={setLpEpsilon}
              />
              <ParamControl
                id="pt-lp-amp"
                label="Amplitude A"
                value={lpAmplitude}
                min={0.4}
                max={2.0}
                step={0.1}
                unit="m"
                onChange={setLpAmplitude}
              />
            </>
          ) : (
            <>
              <ParamControl
                id="pt-vdp-eps"
                label="Self-excitation ε"
                value={vdpEpsilon}
                min={0.05}
                max={0.5}
                step={0.01}
                onChange={setVdpEpsilon}
              />
              <ParamControl
                id="pt-vdp-a0"
                label="Initial amplitude A₀"
                value={vdpInitAmplitude}
                min={0.25}
                max={3.5}
                step={0.05}
                unit="m"
                onChange={setVdpInitAmplitude}
              />
            </>
          )}
        </>
      )}

      {simConfig.id === 'pt-canonical-adiabatic' && (
        <>
          <div className="space-y-1.5">
            <span className="text-xs font-semibold text-slate-600">Hamiltonian Method</span>
            <div className="grid grid-cols-2 gap-1.5">
              {(
                [
                  ['adiabatic-ramp', 'Adiabatic Ramp'],
                  ['canonical-pt', 'Generating S₁'],
                ] as const
              ).map(([val, lbl]) => (
                <button
                  key={val}
                  type="button"
                  onClick={() => setCaMode(val)}
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                    caMode === val
                      ? 'bg-indigo-600 text-white border-indigo-600'
                      : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  {lbl}
                </button>
              ))}
            </div>
          </div>
          {caMode === 'adiabatic-ramp' ? (
            <>
              <ParamControl
                id="pt-ad-wi"
                label="Initial ω₁"
                value={adOmegaInit}
                min={0.6}
                max={2.5}
                step={0.1}
                unit="rad/s"
                onChange={setAdOmegaInit}
              />
              <ParamControl
                id="pt-ad-wf"
                label="Final ω₂"
                value={adOmegaFinal}
                min={0.8}
                max={5.0}
                step={0.1}
                unit="rad/s"
                onChange={setAdOmegaFinal}
              />
              <ParamControl
                id="pt-ad-rate"
                label="Ramp steepness (slow → fast)"
                value={adRampRate}
                min={0.06}
                max={4.0}
                step={0.04}
                onChange={setAdRampRate}
              />
            </>
          ) : (
            <>
              <ParamControl
                id="pt-cp-w0"
                label="Unperturbed ω₀"
                value={cpOmega0}
                min={1.0}
                max={4.0}
                step={0.1}
                unit="rad/s"
                onChange={setCpOmega0}
              />
              <ParamControl
                id="pt-cp-eps"
                label="Quartic coupling ε"
                value={cpEpsilon}
                min={0.0}
                max={0.8}
                step={0.05}
                onChange={setCpEpsilon}
              />
              <ParamControl
                id="pt-cp-q0"
                label="Initial coordinate q₀"
                value={cpQ0}
                min={0.5}
                max={2.0}
                step={0.1}
                unit="m"
                onChange={setCpQ0}
              />
            </>
          )}
        </>
      )}

      {simConfig.id === 'pt-nonlinear-resonance' && (
        <>
          <ParamControl
            id="pt-res-drive"
            label="Drive frequency Ω"
            value={resDriveOmega}
            min={0.8}
            max={4.0}
            step={0.05}
            unit="rad/s"
            onChange={setResDriveOmega}
          />
          <ParamControl
            id="pt-res-eps"
            label="Cubic nonlinearity ε"
            value={resEpsilon}
            min={-0.8}
            max={1.2}
            step={0.05}
            onChange={setResEpsilon}
          />
          <ParamControl
            id="pt-res-force"
            label="Drive amplitude F₀"
            value={resForce}
            min={0.2}
            max={1.5}
            step={0.05}
            unit="N/kg"
            onChange={setResForce}
          />
          <ParamControl
            id="pt-res-gamma"
            label="Damping γ"
            value={resGamma}
            min={0.08}
            max={0.6}
            step={0.02}
            unit="s⁻¹"
            onChange={setResGamma}
          />
          <div className="space-y-1.5">
            <span className="text-xs font-semibold text-slate-600">Hysteresis Sweep History</span>
            <div className="grid grid-cols-2 gap-1.5">
              <button
                type="button"
                onClick={() => setResHighBranch(true)}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                  resHighBranch
                    ? 'bg-indigo-600 text-white border-indigo-600'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                }`}
              >
                Upper Branch Seed
              </button>
              <button
                type="button"
                onClick={() => setResHighBranch(false)}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                  !resHighBranch
                    ? 'bg-indigo-600 text-white border-indigo-600'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                }`}
              >
                Lower Branch Seed
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );

  const readoutNode = (
    <div className="space-y-3">
      <div className="p-3 rounded-lg bg-slate-50 border border-slate-200 overflow-x-auto">
        <div className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide mb-1.5">
          Live Asymptotic Readout
        </div>
        <MathBlock latex={readoutLatex} displayMode={false} />
      </div>
      <p className="text-xs text-slate-600 leading-relaxed">{equationCaption}</p>
    </div>
  );

  return (
    <SimulationWorkspace
      config={simConfig}
      allSimulations={sims27}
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
        <PerturbationTheoryCanvas
          mode={simConfig.id as PerturbationCanvasMode}
          timeS={timeS}
          displayOptions={displayOptions}
          regOmega0={regOmega0}
          regEpsilon={regEpsilon}
          regAmplitude={regAmplitude}
          regTMax={regTMax}
          lmsMode={lmsMode}
          lpOmega0={lpOmega0}
          lpEpsilon={lpEpsilon}
          lpAmplitude={lpAmplitude}
          vdpEpsilon={vdpEpsilon}
          vdpInitAmplitude={vdpInitAmplitude}
          caMode={caMode}
          adOmegaInit={adOmegaInit}
          adOmegaFinal={adOmegaFinal}
          adRampRate={adRampRate}
          cpOmega0={cpOmega0}
          cpEpsilon={cpEpsilon}
          cpQ0={cpQ0}
          resOmega0={resOmega0}
          resGamma={resGamma}
          resEpsilon={resEpsilon}
          resForce={resForce}
          resDriveOmega={resDriveOmega}
          resHighBranch={resHighBranch}
        />
      }
      rightCalculations={readoutNode}
      onNavigateTopic={onNavigateTopicTitle}
    />
  );
}
