import { useEffect, useState } from 'react';
import { SIMULATIONS, getSimulationById } from '../../content/registry';
import type { SimulationId } from '../../types/physics';
import {
  analyzePeriodicStability,
  simulateCoupledSynchronization,
  simulateMathieuFloquet,
  simulateNonlinearOscillator,
  type CoupledModeKind,
  type NonlinearOscillatorKind,
} from '../../services/physics/oscillatingCoupledMath';
import { MathBlock } from '../../components/equations/MathText';
import { ParamControl } from '../../components/simulation/ParamControl';
import {
  type DisplayOptionsState,
  SimulationWorkspace,
} from '../../components/simulation/SimulationWorkspace';
import {
  OscillatingCoupledCanvas,
  type OscillatingCoupledCanvasMode,
} from './OscillatingCoupledCanvas';

interface OscillatingCoupledLabProps {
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

export function OscillatingCoupledLab({
  activeSimId,
  onChangeSimId,
  onNavigateTopicTitle,
}: OscillatingCoupledLabProps) {
  const sims37 = SIMULATIONS.filter((s) => s.chapterId === 'oscillating-coupled-mechanics');
  const simConfig =
    sims37.find((s) => s.id === activeSimId) ??
    getSimulationById('ocm-mathieu-parametric') ??
    sims37[0];

  const [displayOptions, setDisplayOptions] = useState<DisplayOptionsState>(DEFAULT_DISPLAY);
  const [isPlaying, setIsPlaying] = useState(true);
  const [speed, setSpeed] = useState(1);
  const [timeS, setTimeS] = useState(0);

  // 1. Mathieu & Parametric
  const [delta, setDelta] = useState(1.0);
  const [epsilon, setEpsilon] = useState(0.65);
  const [mathieuZeta, setMathieuZeta] = useState(0.02);

  // 2. Duffing & Van der Pol
  const [nlKind, setNlKind] = useState<NonlinearOscillatorKind>('duffing');
  const [nlBeta, setNlBeta] = useState(0.6);
  const [vdpMu, setVdpMu] = useState(0.8);
  const [nlZeta, setNlZeta] = useState(0.08);
  const [driveAmp, setDriveAmp] = useState(0.85);
  const [driveFreq, setDriveFreq] = useState(1.35);
  const [nlX0, setNlX0] = useState(0.25);

  // 3. Coupled & Sync
  const [coupledMode, setCoupledMode] = useState<CoupledModeKind>('sync-kuramoto');
  const [omega1, setOmega1] = useState(1.45);
  const [omega2, setOmega2] = useState(1.0);
  const [couplingK, setCouplingK] = useState(0.6);
  const [coupledBeta, setCoupledBeta] = useState(0.25);

  // 4. Periodic Stability
  const [stabDriveRatio, setStabDriveRatio] = useState(1.25);
  const [stabBeta, setStabBeta] = useState(0.4);
  const [stabZeta, setStabZeta] = useState(0.12);
  const [stabDriveAmp, setStabDriveAmp] = useState(0.7);

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000) * speed;
      last = now;
      setTimeS((prev) => (prev + dt > 120 ? 0 : prev + dt));
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, speed]);

  const handleReset = () => {
    setTimeS(0);
    setDelta(1.0);
    setEpsilon(0.65);
    setMathieuZeta(0.02);
    setNlKind('duffing');
    setNlBeta(0.6);
    setVdpMu(0.8);
    setNlZeta(0.08);
    setDriveAmp(0.85);
    setDriveFreq(1.35);
    setNlX0(0.25);
    setCoupledMode('sync-kuramoto');
    setOmega1(1.45);
    setOmega2(1.0);
    setCouplingK(0.6);
    setCoupledBeta(0.25);
    setStabDriveRatio(1.25);
    setStabBeta(0.4);
    setStabZeta(0.12);
    setStabDriveAmp(0.7);
  };

  let readoutLatex = '';
  let equationCaption = '';

  if (simConfig.id === 'ocm-mathieu-parametric') {
    const res = simulateMathieuFloquet({
      delta,
      epsilon,
      dampingZeta: mathieuZeta,
      x0: 0.3,
      v0: 0,
      periods: 8,
    });
    readoutLatex = `\\begin{aligned} \\delta &= ${delta.toFixed(2)},\\; \\varepsilon = ${epsilon.toFixed(2)} \\\\ \\operatorname{Tr}\\Phi(\\pi) &= ${res.trace.toFixed(3)} \\\\ |\\mu_1| &= ${res.floquetMu1.toFixed(3)} \\\\ \\text{State} &= \\text{${res.isUnstable ? 'Resonant Growth' : 'Bounded'}} \\end{aligned}`;
    equationCaption =
      'Inside the Ince–Strutt tongue, |μ₁| > 1 drives exponential parametric amplification unless damping threshold ε_crit = 4ζ exceeds ε.';
  } else if (simConfig.id === 'ocm-duffing-vdp') {
    const res = simulateNonlinearOscillator({
      kind: nlKind,
      alpha: 1.0,
      beta: nlBeta,
      mu: vdpMu,
      dampingZeta: nlZeta,
      driveAmp,
      driveFreq,
      x0: nlX0,
      v0: 0,
      totalTime: 26,
    });
    readoutLatex =
      nlKind === 'duffing'
        ? `\\begin{aligned} \\beta &= ${nlBeta.toFixed(2)},\\; \\Omega = ${driveFreq.toFixed(2)} \\\\ A_{\\text{steady}} &= ${res.steadyPeakAmp.toFixed(2)} \\\\ \\text{Backbone} &= \\text{${nlBeta > 0 ? 'Hardening' : nlBeta < 0 ? 'Softening' : 'Linear'}} \\end{aligned}`
        : `\\begin{aligned} \\mu &= ${vdpMu.toFixed(2)},\\; x_0 = ${nlX0.toFixed(2)} \\\\ A^*_{\\text{steady}} &= ${res.steadyPeakAmp.toFixed(2)} \\\\ \\sigma_0 &= \\mu/2 = ${(0.5 * vdpMu).toFixed(2)} \\end{aligned}`;
    equationCaption =
      nlKind === 'duffing'
        ? 'Positive β bends the resonance backbone toward higher Ω, generating multi-valued bistable jumps.'
        : 'Van der Pol active feedback pumps inside |x| < 1 and damps outside |x| > 1 toward A* ≈ 2.';
  } else if (simConfig.id === 'ocm-coupled-sync') {
    const res = simulateCoupledSynchronization({
      mode: coupledMode,
      omega1,
      omega2,
      couplingK,
      nonlinearityBeta: coupledBeta,
      damping: 0,
      x1_0: coupledMode === 'coupled-duffing' ? 1.15 : 0.2,
      x2_0: coupledMode === 'coupled-duffing' ? 0 : -0.9,
      totalTime: 24,
    });
    readoutLatex =
      coupledMode === 'sync-kuramoto'
        ? `\\begin{aligned} \\Delta\\omega &= ${(omega1 - omega2).toFixed(2)},\\; K = ${couplingK.toFixed(2)} \\\\ K_c &= |\\Delta\\omega| = ${res.criticalCoupling.toFixed(2)} \\\\ r_{\\text{final}} &= ${res.finalOrderParam.toFixed(3)} \\\\ \\text{Regime} &= \\text{${res.isSynchronized ? 'Phase Locked' : 'Phase Drift'}} \\end{aligned}`
        : `\\begin{aligned} K &= ${couplingK.toFixed(2)},\\; \\beta = ${coupledBeta.toFixed(2)} \\\\ \\text{Transfer} &= ${res.energyTransferPct.toFixed(1)}\\% \\\\ T_{\\text{beat}} &= ${Number.isFinite(res.beatPeriodEstimate) ? res.beatPeriodEstimate.toFixed(2) : '\\infty'}\\text{ s} \\end{aligned}`;
    equationCaption =
      coupledMode === 'sync-kuramoto'
        ? 'Adler phase synchronization locks mismatched oscillators whenever coupling K exceeds frequency mismatch |Δω|.'
        : 'Strong cubic nonlinearity β self-detunes oscillator 1 out of resonance, trapping energy locally as a discrete breather.';
  } else {
    const stab = analyzePeriodicStability({
      driveRatio: stabDriveRatio,
      nonlinearityBeta: stabBeta,
      dampingZeta: stabZeta,
      driveAmp: stabDriveAmp,
      perturbationEps: 0.25,
    });
    readoutLatex = `\\begin{aligned} |\\mu_{\\max}| &= ${stab.maxMultiplierMag.toFixed(3)} \\\\ \\mu_1 &= ${stab.mu1Re.toFixed(2)}${stab.mu1Im >= 0 ? '+' : ''}${stab.mu1Im.toFixed(2)}i \\\\ \\operatorname{Re}(\\lambda) &= ${stab.floquetExponent.toFixed(3)} \\\\ \\text{Orbit} &= \\text{${stab.isStable ? 'Stable' : 'Unstable'}} \\end{aligned}`;
    equationCaption =
      'A periodic solution is orbitally stable if and only if every Poincaré Floquet multiplier sits inside |μ| < 1.';
  }

  const controlsNode = (
    <div className="space-y-4">
      {simConfig.id === 'ocm-mathieu-parametric' && (
        <>
          <ParamControl
            id="ocm-delta"
            label="Frequency Parameter δ"
            value={delta}
            min={0.2}
            max={9.8}
            step={0.05}
            onChange={setDelta}
          />
          <ParamControl
            id="ocm-eps"
            label="Modulation Amplitude ε"
            value={epsilon}
            min={0.0}
            max={3.0}
            step={0.05}
            onChange={setEpsilon}
          />
          <ParamControl
            id="ocm-mzeta"
            label="Viscous Damping ζ"
            value={mathieuZeta}
            min={0.0}
            max={0.3}
            step={0.01}
            onChange={setMathieuZeta}
          />
        </>
      )}

      {simConfig.id === 'ocm-duffing-vdp' && (
        <>
          <div className="space-y-1.5">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Nonlinear Oscillator Model
            </p>
            <div className="grid grid-cols-2 gap-1.5">
              {(
                [
                  ['duffing', 'Duffing'],
                  ['vdp', 'Van der Pol'],
                ] as Array<[NonlinearOscillatorKind, string]>
              ).map(([kind, lbl]) => (
                <button
                  key={kind}
                  type="button"
                  onClick={() => setNlKind(kind)}
                  className={`px-2 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                    nlKind === kind
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                  }`}
                >
                  {lbl}
                </button>
              ))}
            </div>
          </div>

          {nlKind === 'duffing' ? (
            <>
              <ParamControl
                id="ocm-beta"
                label="Cubic Stiffness β"
                value={nlBeta}
                min={-0.6}
                max={1.2}
                step={0.05}
                onChange={setNlBeta}
              />
              <ParamControl
                id="ocm-nzeta"
                label="Damping Ratio ζ"
                value={nlZeta}
                min={0.02}
                max={0.35}
                step={0.01}
                onChange={setNlZeta}
              />
              <ParamControl
                id="ocm-f0"
                label="Drive Amplitude F₀"
                value={driveAmp}
                min={0.1}
                max={1.8}
                step={0.05}
                onChange={setDriveAmp}
              />
              <ParamControl
                id="ocm-om"
                label="Drive Frequency Ω"
                value={driveFreq}
                min={0.4}
                max={2.2}
                step={0.05}
                onChange={setDriveFreq}
              />
            </>
          ) : (
            <>
              <ParamControl
                id="ocm-mu"
                label="Nonlinearity μ"
                value={vdpMu}
                min={0.1}
                max={3.5}
                step={0.1}
                onChange={setVdpMu}
              />
              <ParamControl
                id="ocm-x0"
                label="Initial Position x₀"
                value={nlX0}
                min={0.05}
                max={3.5}
                step={0.05}
                onChange={setNlX0}
              />
            </>
          )}
        </>
      )}

      {simConfig.id === 'ocm-coupled-sync' && (
        <>
          <div className="space-y-1.5">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Coupled System Regime
            </p>
            <div className="grid grid-cols-2 gap-1.5">
              {(
                [
                  ['sync-kuramoto', 'Phase Sync'],
                  ['coupled-duffing', 'Coupled Duffing'],
                ] as Array<[CoupledModeKind, string]>
              ).map(([m, lbl]) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setCoupledMode(m)}
                  className={`px-2 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                    coupledMode === m
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                  }`}
                >
                  {lbl}
                </button>
              ))}
            </div>
          </div>

          <ParamControl
            id="ocm-om1"
            label="Frequency ω₁"
            value={omega1}
            min={0.6}
            max={2.0}
            step={0.05}
            unit="rad/s"
            onChange={setOmega1}
          />
          <ParamControl
            id="ocm-om2"
            label="Frequency ω₂"
            value={omega2}
            min={0.6}
            max={2.0}
            step={0.05}
            unit="rad/s"
            onChange={setOmega2}
          />
          <ParamControl
            id="ocm-k"
            label="Coupling Strength K"
            value={couplingK}
            min={0.05}
            max={1.4}
            step={0.05}
            onChange={setCouplingK}
          />
          {coupledMode === 'coupled-duffing' && (
            <ParamControl
              id="ocm-cbeta"
              label="Cubic Nonlinearity β"
              value={coupledBeta}
              min={0.0}
              max={1.5}
              step={0.05}
              onChange={setCoupledBeta}
            />
          )}
        </>
      )}

      {simConfig.id === 'ocm-floquet-stability' && (
        <>
          <ParamControl
            id="ocm-sratio"
            label="Drive Frequency Ω"
            value={stabDriveRatio}
            min={0.5}
            max={2.2}
            step={0.05}
            onChange={setStabDriveRatio}
          />
          <ParamControl
            id="ocm-sbeta"
            label="Cubic Stiffness β"
            value={stabBeta}
            min={0.0}
            max={1.4}
            step={0.05}
            onChange={setStabBeta}
          />
          <ParamControl
            id="ocm-szeta"
            label="Damping ζ"
            value={stabZeta}
            min={0.01}
            max={0.35}
            step={0.01}
            onChange={setStabZeta}
          />
          <ParamControl
            id="ocm-sdrive"
            label="Forcing Amplitude F₀"
            value={stabDriveAmp}
            min={0.1}
            max={2.5}
            step={0.05}
            onChange={setStabDriveAmp}
          />
        </>
      )}
    </div>
  );

  const readoutNode = (
    <div className="space-y-3">
      <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 overflow-x-auto">
        <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
          State Diagnostics
        </p>
        <div className="mt-2 text-sm text-slate-800">
          <MathBlock latex={readoutLatex} displayMode={false} />
        </div>
      </div>
      <p className="text-xs leading-relaxed text-slate-600">{equationCaption}</p>
    </div>
  );

  return (
    <SimulationWorkspace
      config={simConfig}
      allSimulations={sims37}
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
      animationSpeed={speed}
      onChangeAnimationSpeed={setSpeed}
      supportsZoom={false}
      supportsResultantToggle={false}
      supportsComponentsToggle={false}
      leftControls={controlsNode}
      centerCanvas={
        <OscillatingCoupledCanvas
          mode={simConfig.id as OscillatingCoupledCanvasMode}
          timeS={timeS}
          displayOptions={displayOptions}
          delta={delta}
          epsilon={epsilon}
          mathieuZeta={mathieuZeta}
          nlKind={nlKind}
          nlBeta={nlBeta}
          vdpMu={vdpMu}
          nlZeta={nlZeta}
          driveAmp={driveAmp}
          driveFreq={driveFreq}
          nlX0={nlX0}
          coupledMode={coupledMode}
          omega1={omega1}
          omega2={omega2}
          couplingK={couplingK}
          coupledBeta={coupledBeta}
          stabDriveRatio={stabDriveRatio}
          stabBeta={stabBeta}
          stabZeta={stabZeta}
          stabDriveAmp={stabDriveAmp}
        />
      }
      rightCalculations={readoutNode}
      onNavigateTopic={onNavigateTopicTitle}
    />
  );
}
