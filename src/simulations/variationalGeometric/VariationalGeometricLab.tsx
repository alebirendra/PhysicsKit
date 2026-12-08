import { useEffect, useState } from 'react';
import { SIMULATIONS, getSimulationById } from '../../content/registry';
import type { SimulationId } from '../../types/physics';
import {
  evaluateHamiltonAndJacobiAction,
  simulateActionAngleAndPhase,
  simulateRouthianReduction,
  simulateSymplecticAndLiePoisson,
  type ActionAnglePhaseMode,
  type ActionModeKind,
  type RouthianSystemKind,
  type SymplecticPoissonMode,
} from '../../services/physics/variationalGeometricMath';
import { MathBlock } from '../../components/equations/MathText';
import { ParamControl } from '../../components/simulation/ParamControl';
import {
  type DisplayOptionsState,
  SimulationWorkspace,
} from '../../components/simulation/SimulationWorkspace';
import {
  VariationalGeometricCanvas,
  type VariationalGeometricCanvasMode,
} from './VariationalGeometricCanvas';

interface VariationalGeometricLabProps {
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

export function VariationalGeometricLab({
  activeSimId,
  onChangeSimId,
  onNavigateTopicTitle,
}: VariationalGeometricLabProps) {
  const sims38 = SIMULATIONS.filter((s) => s.chapterId === 'variational-geometric-mechanics');
  const simConfig =
    sims38.find((s) => s.id === activeSimId) ??
    getSimulationById('vgm-action-geodesics') ??
    sims38[0];

  const [displayOptions, setDisplayOptions] = useState<DisplayOptionsState>(DEFAULT_DISPLAY);
  const [isPlaying, setIsPlaying] = useState(true);
  const [speed, setSpeed] = useState(1);
  const [timeS, setTimeS] = useState(0);

  // 1. Action & Jacobi Geodesics
  const [actionMode, setActionMode] = useState<ActionModeKind>('hamilton');
  const [perturbationEps, setPerturbationEps] = useState(0.35);
  const [energyE, setEnergyE] = useState(1.4);
  const [wellDepthV0, setWellDepthV0] = useState(1.1);
  const [impactParam, setImpactParam] = useState(1.0);

  // 2. Routhian Reduction
  const [routhianSystem, setRouthianSystem] = useState<RouthianSystemKind>('central-kepler');
  const [conservedP, setConservedP] = useState(1.25);
  const [routhianEnergy, setRouthianEnergy] = useState(-0.22);
  const [routhianQ0, setRouthianQ0] = useState(1.3);

  // 3. Symplectic & Poisson
  const [sympMode, setSympMode] = useState<SymplecticPoissonMode>('symplectic-area');
  const [integratorKind, setIntegratorKind] = useState<'symplectic' | 'euler'>('symplectic');
  const [stepSizeDt, setStepSizeDt] = useState(0.14);
  const [nonlinearityAlpha, setNonlinearityAlpha] = useState(0.45);
  const [inertiaI1, setInertiaI1] = useState(1.0);
  const [inertiaI2, setInertiaI2] = useState(2.1);
  const [inertiaI3, setInertiaI3] = useState(3.4);

  // 4. Action-Angle & Geometric Phases
  const [phaseMode, setPhaseMode] = useState<ActionAnglePhaseMode>('action-angle-torus');
  const [omega1, setOmega1] = useState(1.5);
  const [omega2, setOmega2] = useState(1.0);
  const [actionI1, setActionI1] = useState(0.9);
  const [actionI2, setActionI2] = useState(0.7);
  const [colatitudeDeg, setColatitudeDeg] = useState(60);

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
    setActionMode('hamilton');
    setPerturbationEps(0.35);
    setEnergyE(1.4);
    setWellDepthV0(1.1);
    setImpactParam(1.0);
    setRouthianSystem('central-kepler');
    setConservedP(1.25);
    setRouthianEnergy(-0.22);
    setRouthianQ0(1.3);
    setSympMode('symplectic-area');
    setIntegratorKind('symplectic');
    setStepSizeDt(0.14);
    setNonlinearityAlpha(0.45);
    setInertiaI1(1.0);
    setInertiaI2(2.1);
    setInertiaI3(3.4);
    setPhaseMode('action-angle-torus');
    setOmega1(1.5);
    setOmega2(1.0);
    setActionI1(0.9);
    setActionI2(0.7);
    setColatitudeDeg(60);
  };

  let readoutLatex = '';
  let equationCaption = '';

  if (simConfig.id === 'vgm-action-geodesics') {
    const res = evaluateHamiltonAndJacobiAction({
      mode: actionMode,
      perturbationEps,
      energyE,
      wellDepthV0,
      impactParam,
    });
    readoutLatex =
      actionMode === 'hamilton'
        ? `\\begin{aligned} \\varepsilon &= ${perturbationEps.toFixed(2)},\\; S^* = ${res.exactAction.toFixed(3)} \\\\ S_{\\text{trial}} &= ${res.trialAction.toFixed(3)} \\\\ \\Delta S &= ${res.actionDelta.toFixed(4)}\\text{ J·s} \\end{aligned}`
        : `\\begin{aligned} E &= ${energyE.toFixed(2)},\\; V_0 = ${wellDepthV0.toFixed(2)} \\\\ s_{\\text{J}} &= ${res.jacobiLength.toFixed(2)} \\\\ W &= ${res.maupertuisAction.toFixed(2)}\\text{ J·s} \\end{aligned}`;
    equationCaption =
      actionMode === 'hamilton'
        ? 'Any nonzero endpoint-preserving variation ε ≠ 0 raises Hamilton action above the stationary exact path at ε = 0.'
        : 'Deep potential wells raise the Jacobi refractive factor √(2m(E − V)), deflecting geodesics smoothly toward the center.';
  } else if (simConfig.id === 'vgm-routhian-reduction') {
    const res = simulateRouthianReduction({
      system: routhianSystem,
      conservedMomentumP: conservedP,
      totalEnergy: routhianEnergy,
      q0: routhianQ0,
      mass: 1.0,
      couplingK: routhianSystem === 'central-kepler' ? 1.2 : 2.0,
      totalTime: 16.0,
    });
    readoutLatex = `\\begin{aligned} \\mu &= p_\\psi = ${conservedP.toFixed(2)} \\\\ q_{\\min} &= ${res.qMinEq.toFixed(2)},\\; V_{\\min} = ${res.vEffMin.toFixed(2)} \\\\ \\langle \\dot{\\psi} \\rangle &= ${res.cyclicFreqAvg.toFixed(2)}\\text{ rad/s} \\end{aligned}`;
    equationCaption =
      'Routhian reduction freezes cyclic angular momentum μ into V_eff(q; μ), solving 1D shape oscillations before reconstructing ψ(t).';
  } else if (simConfig.id === 'vgm-symplectic-poisson') {
    const res = simulateSymplecticAndLiePoisson({
      mode: sympMode,
      integrator: integratorKind,
      dt: stepSizeDt,
      steps: 40,
      nonlinearityAlpha,
      inertiaI1,
      inertiaI2,
      inertiaI3,
      pi0: [0.42, 2.2, 0.35],
    });
    readoutLatex =
      sympMode === 'symplectic-area'
        ? `\\begin{aligned} \\text{Scheme} &= \\text{${integratorKind === 'symplectic' ? 'Verlet' : 'Euler'}} \\\\ \\Omega(t)/\\Omega_0 &= ${res.areaRatio.toFixed(4)} \\\\ \\Delta H/H_0 &= ${res.energyDriftPct.toFixed(2)}\\% \\end{aligned}`
        : `\\begin{aligned} I &= (${inertiaI1.toFixed(1)}, ${inertiaI2.toFixed(1)}, ${inertiaI3.toFixed(1)}) \\\\ \\text{Casimir Drift} &= ${res.casimirDriftPct.toFixed(4)}\\% \\\\ \\text{Axis} &= \\text{${res.isIntermediateAxis ? 'Intermediate' : 'Principal'}} \\end{aligned}`;
    equationCaption =
      sympMode === 'symplectic-area'
        ? 'Symplectic shear maps maintain det F = 1 identically; explicit Euler artificially inflates phase-space area.'
        : 'Lie–Poisson flow preserves Casimir spheres ||Π||² = C while revealing the unstable intermediate-axis saddle.';
  } else {
    const res = simulateActionAngleAndPhase({
      mode: phaseMode,
      omega1,
      omega2,
      actionI1,
      actionI2,
      colatitudeDeg,
      loopOmega: 1.0,
      totalTime: 22,
    });
    readoutLatex =
      phaseMode === 'action-angle-torus'
        ? `\\begin{aligned} I_1 &= ${actionI1.toFixed(2)},\\; I_2 = ${actionI2.toFixed(2)} \\\\ \\omega_1/\\omega_2 &= ${res.windingRatio.toFixed(3)} \\\\ \\text{Orbit} &= \\text{${res.isCommensurate ? 'Periodic' : 'Quasi-Periodic'}} \\end{aligned}`
        : `\\begin{aligned} \\theta_0 &= ${colatitudeDeg.toFixed(0)}^\\circ \\\\ \\Omega_{\\text{solid}} &= ${res.solidAngleSr.toFixed(3)}\\text{ sr} \\\\ \\Delta\\Phi_{\\text{geom}} &= ${res.holonomyDeg.toFixed(1)}^\\circ \\end{aligned}`;
    equationCaption =
      phaseMode === 'action-angle-torus'
        ? 'Bounded integrable trajectories evolve linearly on invariant tori T² with constant actions I₁, I₂.'
        : 'Spherical parallel transport produces a geometric phase holonomy ΔΦ = −Ω_solid independent of loop speed.';
  }

  const leftControls = (
    <div className="space-y-4">
      {simConfig.id === 'vgm-action-geodesics' && (
        <>
          <div className="space-y-1.5">
            <span className="text-xs font-semibold text-slate-600 uppercase tracking-wide">
              Variational Formulation
            </span>
            <div className="grid grid-cols-2 gap-1.5">
              {(
                [
                  ['hamilton', 'Hamilton Action'],
                  ['jacobi', 'Jacobi Geodesic'],
                ] as const
              ).map(([k, label]) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setActionMode(k)}
                  className={`px-2 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                    actionMode === k
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {actionMode === 'hamilton' ? (
            <ParamControl
              id="vgm-perturbation-eps"
              label="Trial Variation ε"
              value={perturbationEps}
              min={-0.75}
              max={0.75}
              step={0.05}
              onChange={setPerturbationEps}
            />
          ) : (
            <>
              <ParamControl
                id="vgm-energy-e"
                label="Conserved Energy E"
                value={energyE}
                min={0.6}
                max={3.5}
                step={0.1}
                onChange={setEnergyE}
              />
              <ParamControl
                id="vgm-well-depth"
                label="Well Depth V₀"
                value={wellDepthV0}
                min={0.0}
                max={2.4}
                step={0.1}
                onChange={setWellDepthV0}
              />
              <ParamControl
                id="vgm-impact-param"
                label="Impact Offset b"
                value={impactParam}
                min={0.2}
                max={2.2}
                step={0.1}
                onChange={setImpactParam}
              />
            </>
          )}
        </>
      )}

      {simConfig.id === 'vgm-routhian-reduction' && (
        <>
          <div className="space-y-1.5">
            <span className="text-xs font-semibold text-slate-600 uppercase tracking-wide">
              Symmetric System
            </span>
            <div className="grid grid-cols-2 gap-1.5">
              {(
                [
                  ['central-kepler', 'Central Kepler'],
                  ['spherical-pendulum', 'Spherical Pend.'],
                ] as const
              ).map(([k, label]) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => {
                    setRouthianSystem(k);
                    if (k === 'central-kepler') {
                      setConservedP(1.25);
                      setRouthianEnergy(-0.22);
                      setRouthianQ0(1.3);
                    } else {
                      setConservedP(0.9);
                      setRouthianEnergy(2.2);
                      setRouthianQ0(0.85);
                    }
                  }}
                  className={`px-2 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                    routhianSystem === k
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <ParamControl
            id="vgm-conserved-p"
            label="Cyclic Momentum p_ψ"
            value={conservedP}
            min={0.4}
            max={2.2}
            step={0.05}
            onChange={setConservedP}
          />
          <ParamControl
            id="vgm-routhian-energy"
            label="Total Energy E"
            value={routhianEnergy}
            min={routhianSystem === 'central-kepler' ? -0.6 : 1.0}
            max={routhianSystem === 'central-kepler' ? 0.15 : 4.5}
            step={0.05}
            onChange={setRouthianEnergy}
          />
          <ParamControl
            id="vgm-routhian-q0"
            label={routhianSystem === 'central-kepler' ? 'Initial Radius r₀' : 'Initial Angle θ₀'}
            value={routhianQ0}
            min={0.5}
            max={2.4}
            step={0.05}
            unit={routhianSystem === 'central-kepler' ? 'm' : 'rad'}
            onChange={setRouthianQ0}
          />
        </>
      )}

      {simConfig.id === 'vgm-symplectic-poisson' && (
        <>
          <div className="space-y-1.5">
            <span className="text-xs font-semibold text-slate-600 uppercase tracking-wide">
              Manifold Geometry
            </span>
            <div className="grid grid-cols-2 gap-1.5">
              {(
                [
                  ['symplectic-area', 'Symplectic ω'],
                  ['lie-poisson-rb', 'Lie–Poisson SO(3)*'],
                ] as const
              ).map(([k, label]) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setSympMode(k)}
                  className={`px-2 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                    sympMode === k
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {sympMode === 'symplectic-area' ? (
            <>
              <div className="grid grid-cols-2 gap-1.5">
                {(
                  [
                    ['symplectic', 'Verlet (Symp.)'],
                    ['euler', 'Explicit Euler'],
                  ] as const
                ).map(([k, label]) => (
                  <button
                    key={k}
                    type="button"
                    onClick={() => setIntegratorKind(k)}
                    className={`px-2 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                      integratorKind === k
                        ? 'bg-blue-600 text-white border-blue-600'
                        : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
              <ParamControl
                id="vgm-step-dt"
                label="Time Step Δt"
                value={stepSizeDt}
                min={0.04}
                max={0.25}
                step={0.01}
                unit="s"
                onChange={setStepSizeDt}
              />
              <ParamControl
                id="vgm-nonlin-alpha"
                label="Anharmonicity α"
                value={nonlinearityAlpha}
                min={0}
                max={1.2}
                step={0.05}
                onChange={setNonlinearityAlpha}
              />
            </>
          ) : (
            <>
              <ParamControl
                id="vgm-inertia-i1"
                label="Principal Inertia I₁"
                value={inertiaI1}
                min={0.6}
                max={1.8}
                step={0.1}
                onChange={setInertiaI1}
              />
              <ParamControl
                id="vgm-inertia-i2"
                label="Intermediate I₂"
                value={inertiaI2}
                min={1.8}
                max={2.8}
                step={0.1}
                onChange={setInertiaI2}
              />
              <ParamControl
                id="vgm-inertia-i3"
                label="Major Inertia I₃"
                value={inertiaI3}
                min={2.9}
                max={4.5}
                step={0.1}
                onChange={setInertiaI3}
              />
            </>
          )}
        </>
      )}

      {simConfig.id === 'vgm-action-angle-phases' && (
        <>
          <div className="space-y-1.5">
            <span className="text-xs font-semibold text-slate-600 uppercase tracking-wide">
              Tori &amp; Geometric Holonomy
            </span>
            <div className="grid grid-cols-2 gap-1.5">
              {(
                [
                  ['action-angle-torus', 'Torus (I, θ)'],
                  ['geometric-phase', 'Geometric Phase'],
                ] as const
              ).map(([k, label]) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setPhaseMode(k)}
                  className={`px-2 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                    phaseMode === k
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {phaseMode === 'action-angle-torus' ? (
            <>
              <ParamControl
                id="vgm-omega1"
                label="Frequency ω₁"
                value={omega1}
                min={0.5}
                max={2.5}
                step={0.05}
                unit="rad/s"
                onChange={setOmega1}
              />
              <ParamControl
                id="vgm-omega2"
                label="Frequency ω₂"
                value={omega2}
                min={0.5}
                max={2.5}
                step={0.05}
                unit="rad/s"
                onChange={setOmega2}
              />
              <ParamControl
                id="vgm-action-i1"
                label="Action I₁"
                value={actionI1}
                min={0.3}
                max={1.8}
                step={0.1}
                onChange={setActionI1}
              />
            </>
          ) : (
            <ParamControl
              id="vgm-colatitude-deg"
              label="Colatitude Cone θ₀"
              value={colatitudeDeg}
              min={10}
              max={150}
              step={5}
              unit="°"
              onChange={setColatitudeDeg}
            />
          )}
        </>
      )}
    </div>
  );

  const rightCalculations = (
    <div className="space-y-3">
      <div className="p-3 rounded-lg bg-slate-50 border border-slate-200 space-y-2">
        <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
          State Diagnostics
        </div>
        <div className="text-sm text-slate-800 overflow-x-auto">
          <MathBlock latex={readoutLatex} />
        </div>
      </div>
      <p className="text-xs text-slate-600 leading-relaxed">{equationCaption}</p>
    </div>
  );

  return (
    <SimulationWorkspace
      config={simConfig}
      allSimulations={sims38}
      onSelectSimulation={onChangeSimId}
      onReset={handleReset}
      displayOptions={displayOptions}
      onChangeDisplayOptions={setDisplayOptions}
      supportsAnimation
      isPlaying={isPlaying}
      onTogglePlay={() => setIsPlaying((p) => !p)}
      animationSpeed={speed}
      onChangeAnimationSpeed={setSpeed}
      supportsResultantToggle={false}
      supportsComponentsToggle={false}
      leftControls={leftControls}
      centerCanvas={
        <VariationalGeometricCanvas
          mode={simConfig.id as VariationalGeometricCanvasMode}
          timeS={timeS}
          displayOptions={displayOptions}
          actionMode={actionMode}
          perturbationEps={perturbationEps}
          energyE={energyE}
          wellDepthV0={wellDepthV0}
          impactParam={impactParam}
          routhianSystem={routhianSystem}
          conservedP={conservedP}
          routhianEnergy={routhianEnergy}
          routhianQ0={routhianQ0}
          sympMode={sympMode}
          integratorKind={integratorKind}
          stepSizeDt={stepSizeDt}
          nonlinearityAlpha={nonlinearityAlpha}
          inertiaI1={inertiaI1}
          inertiaI2={inertiaI2}
          inertiaI3={inertiaI3}
          phaseMode={phaseMode}
          omega1={omega1}
          omega2={omega2}
          actionI1={actionI1}
          actionI2={actionI2}
          colatitudeDeg={colatitudeDeg}
        />
      }
      rightCalculations={rightCalculations}
      onNavigateTopic={onNavigateTopicTitle}
    />
  );
}
