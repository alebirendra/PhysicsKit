import { useEffect, useState } from 'react';
import { SIMULATIONS, getSimulationById } from '../../content/registry';
import type { SimulationId } from '../../types/physics';
import {
  simulateRollingSlipTransition,
  simulateSignoriniFriction,
  solveEccentricImpact,
  solveSimultaneousImpacts,
  type RestitutionLaw,
  type RollingSlipInput,
} from '../../services/physics/contactImpactMath';
import { MathBlock } from '../../components/equations/MathText';
import { ParamControl } from '../../components/simulation/ParamControl';
import {
  type DisplayOptionsState,
  SimulationWorkspace,
} from '../../components/simulation/SimulationWorkspace';
import {
  ContactImpactCanvas,
  type ContactImpactCanvasMode,
} from './ContactImpactCanvas';

interface ContactImpactLabProps {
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

export function ContactImpactLab({
  activeSimId,
  onChangeSimId,
  onNavigateTopicTitle,
}: ContactImpactLabProps) {
  const sims36 = SIMULATIONS.filter((s) => s.chapterId === 'contact-impact-mechanics');
  const simConfig =
    sims36.find((s) => s.id === activeSimId) ??
    getSimulationById('cim-unilateral-friction') ??
    sims36[0];

  const [displayOptions, setDisplayOptions] = useState<DisplayOptionsState>(DEFAULT_DISPLAY);
  const [isPlaying, setIsPlaying] = useState(true);
  const [animationSpeed, setAnimationSpeed] = useState(1);
  const [timeS, setTimeS] = useState(0);

  // 1. Unilateral & Friction
  const [inclineDeg, setInclineDeg] = useState(28);
  const [muStatic, setMuStatic] = useState(0.45);
  const [muKinetic, setMuKinetic] = useState(0.35);
  const [externalTangentialForce, setExternalTangentialForce] = useState(0);
  const [initialGap, setInitialGap] = useState(0.05);

  // 2. Impulse & Restitution
  const [impactOffset, setImpactOffset] = useState(0.35);
  const [restitutionLaw, setRestitutionLaw] = useState<RestitutionLaw>('stronge');
  const [restitutionE, setRestitutionE] = useState(0.85);
  const [impactMu, setImpactMu] = useState(0.45);
  const [impactOmega0, setImpactOmega0] = useState(3.5);

  // 3. Simultaneous Cradle
  const [sphereCount, setSphereCount] = useState(5);
  const [movingCount, setMovingCount] = useState(2);
  const [cradleRestitution, setCradleRestitution] = useState(1.0);
  const [solverMode, setSolverMode] = useState<'simultaneous-lcp' | 'sequential-pairwise'>(
    'sequential-pairwise',
  );

  // 4. Rolling & Slipping
  const [rollingShape, setRollingShape] = useState<RollingSlipInput['shape']>('solid-sphere');
  const [rollingV0, setRollingV0] = useState(7.0);
  const [rollingOmega0, setRollingOmega0] = useState(-6.0); // backspin or zero
  const [rollingMu, setRollingMu] = useState(0.3);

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
    setInclineDeg(28);
    setMuStatic(0.45);
    setMuKinetic(0.35);
    setExternalTangentialForce(0);
    setInitialGap(0.05);
    setImpactOffset(0.35);
    setRestitutionLaw('stronge');
    setRestitutionE(0.85);
    setImpactMu(0.45);
    setImpactOmega0(3.5);
    setSphereCount(5);
    setMovingCount(2);
    setCradleRestitution(1.0);
    setSolverMode('sequential-pairwise');
    setRollingShape('solid-sphere');
    setRollingV0(7.0);
    setRollingOmega0(-6.0);
    setRollingMu(0.3);
  };

  let readoutLatex = '';
  let equationCaption = '';

  if (simConfig.id === 'cim-unilateral-friction') {
    const res = simulateSignoriniFriction({
      mass: 2.0,
      gravity: 9.81,
      inclineDeg,
      externalTangentialForce,
      muStatic,
      muKinetic,
      initialGap,
      initialVelN: 0,
      initialVelT: 0,
      complianceStiffness: 4000,
      totalTime: 2.2,
    });
    readoutLatex = `\\begin{aligned} \\lambda_n &= ${res.steadyNormalForce.toFixed(1)}\\text{ N} \\\\ f_{\\text{max}} &= ${res.maxFrictionStatic.toFixed(1)}\\text{ N} \\\\ \\theta_{\\text{crit}} &= ${res.criticalAngleDeg.toFixed(1)}^\\circ \\\\ \\text{Regime} &= \\text{${res.willSlip ? 'Slipping' : 'Sticking'}} \\end{aligned}`;
    equationCaption =
      'Signorini complementarity locks normal gap g_n = 0 whenever normal reaction λ_n > 0, while dry friction sticks inside ||λ_t|| ≤ μ_s λ_n.';
  } else if (simConfig.id === 'cim-impulse-restitution') {
    const imp = solveEccentricImpact({
      mass: 2.0,
      inertia: 0.25,
      impactOffset,
      muFriction: impactMu,
      restitution: restitutionE,
      law: restitutionLaw,
      vnPre: -4.0,
      vtPre: 0.4,
      omegaPre: impactOmega0,
    });
    readoutLatex = `\\begin{aligned} m_{\\text{eff}} &= ${imp.effectiveNormalMass.toFixed(2)}\\text{ kg} \\\\ P_n &= ${imp.normalImpulseTotal.toFixed(2)}\\text{ N}\\cdot\\text{s} \\\\ v_n^+ &= ${imp.vnPost.toFixed(2)}\\text{ m/s} \\\\ \\Delta T &= ${(-imp.energyDissipated).toFixed(2)}\\text{ J} \\end{aligned}`;
    equationCaption =
      'Only Stronge’s energetic law (e_*² = W_r/|W_c|) guarantees ΔT ≤ 0 across all rough eccentric impacts with slip reversal.';
  } else if (simConfig.id === 'cim-simultaneous-cradle') {
    const cradle = solveSimultaneousImpacts({
      sphereCount,
      mass: 1.0,
      movingCount: Math.min(movingCount, sphereCount - 1),
      vImpact: 3.0,
      restitution: cradleRestitution,
      solverMode,
    });
    readoutLatex = `\\begin{aligned} P_{\\text{init}} &= ${cradle.initialMomentum.toFixed(2)}\\text{ N}\\cdot\\text{s} \\\\ \\Delta P &= ${cradle.momentumError.toExponential(1)} \\\\ T^+/T^- &= ${cradle.energyRetentionPct.toFixed(1)}\\% \\\\ \\text{Rebounds} &= ${cradle.reboundCount} \\end{aligned}`;
    equationCaption =
      'Sequential pairwise wave transmission cleanly ejects K outgoing spheres, whereas simultaneous Delassus LCP distributes impulses instantaneously.';
  } else {
    const roll = simulateRollingSlipTransition({
      shape: rollingShape,
      mass: 1.5,
      radius: 0.25,
      v0: rollingV0,
      omega0: rollingOmega0,
      muKinetic: rollingMu,
    });
    readoutLatex = `\\begin{aligned} \\beta &= ${roll.beta.toFixed(2)} \\\\ t_{\\text{roll}} &= ${roll.transitionTime.toFixed(2)}\\text{ s} \\\\ v_f &= ${roll.finalLinearVel.toFixed(2)}\\text{ m/s} \\\\ \\text{Loss} &= ${roll.energyLossPct.toFixed(1)}\\% \\end{aligned}`;
    equationCaption =
      'Conserving angular momentum about the contact plane uniquely determines v_f = (v₀ + βRω₀)/(1 + β) regardless of μ_k.';
  }

  const controlsNode = (
    <div className="space-y-4">
      {simConfig.id === 'cim-unilateral-friction' && (
        <>
          <ParamControl
            id="cim-inc"
            label="Ramp Tilt θ"
            value={inclineDeg}
            min={0}
            max={45}
            step={1}
            unit="°"
            onChange={setInclineDeg}
          />
          <ParamControl
            id="cim-mus"
            label="Static Friction μ_s"
            value={muStatic}
            min={0.1}
            max={1.0}
            step={0.05}
            onChange={setMuStatic}
          />
          <ParamControl
            id="cim-muk"
            label="Kinetic Friction μ_k"
            value={muKinetic}
            min={0.05}
            max={0.9}
            step={0.05}
            onChange={setMuKinetic}
          />
          <ParamControl
            id="cim-fext"
            label="External Drive F_ext"
            value={externalTangentialForce}
            min={-15}
            max={15}
            step={0.5}
            unit="N"
            onChange={setExternalTangentialForce}
          />
          <ParamControl
            id="cim-gap"
            label="Initial Drop Gap g₀"
            value={initialGap}
            min={0}
            max={0.4}
            step={0.02}
            unit="m"
            onChange={setInitialGap}
          />
        </>
      )}

      {simConfig.id === 'cim-impulse-restitution' && (
        <>
          <div className="space-y-1.5">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Restitution Closure Law
            </p>
            <div className="grid grid-cols-3 gap-1.5">
              {(
                [
                  ['newton', 'Newton'],
                  ['poisson', 'Poisson'],
                  ['stronge', 'Stronge'],
                ] as Array<[RestitutionLaw, string]>
              ).map(([law, lbl]) => (
                <button
                  key={law}
                  type="button"
                  onClick={() => setRestitutionLaw(law)}
                  className={`rounded-md py-1.5 text-xs font-medium transition-colors ${
                    restitutionLaw === law
                      ? 'bg-slate-900 text-white'
                      : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {lbl}
                </button>
              ))}
            </div>
          </div>
          <ParamControl
            id="cim-off"
            label="Lever Offset d"
            value={impactOffset}
            min={-0.6}
            max={0.6}
            step={0.05}
            unit="m"
            onChange={setImpactOffset}
          />
          <ParamControl
            id="cim-rest"
            label="Restitution e"
            value={restitutionE}
            min={0}
            max={1}
            step={0.05}
            onChange={setRestitutionE}
          />
          <ParamControl
            id="cim-imu"
            label="Impact Friction μ"
            value={impactMu}
            min={0}
            max={0.9}
            step={0.05}
            onChange={setImpactMu}
          />
          <ParamControl
            id="cim-w0"
            label="Pre-Impact Spin ω⁻"
            value={impactOmega0}
            min={-8}
            max={8}
            step={0.5}
            unit="rad/s"
            onChange={setImpactOmega0}
          />
        </>
      )}

      {simConfig.id === 'cim-simultaneous-cradle' && (
        <>
          <div className="space-y-1.5">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Multi-Contact Solver
            </p>
            <div className="grid grid-cols-1 gap-1.5">
              {(
                [
                  ['sequential-pairwise', 'Sequential Elastic Wave'],
                  ['simultaneous-lcp', 'Simultaneous Delassus LCP'],
                ] as Array<['simultaneous-lcp' | 'sequential-pairwise', string]>
              ).map(([m, lbl]) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setSolverMode(m)}
                  className={`rounded-md px-3 py-1.5 text-left text-xs font-medium transition-colors ${
                    solverMode === m
                      ? 'bg-slate-900 text-white'
                      : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {lbl}
                </button>
              ))}
            </div>
          </div>
          <ParamControl
            id="cim-nsph"
            label="Total Spheres N"
            value={sphereCount}
            min={3}
            max={6}
            step={1}
            onChange={(val) => {
              setSphereCount(val);
              if (movingCount >= val) setMovingCount(val - 1);
            }}
          />
          <ParamControl
            id="cim-ksph"
            label="Incoming Spheres K"
            value={Math.min(movingCount, sphereCount - 1)}
            min={1}
            max={sphereCount - 1}
            step={1}
            onChange={setMovingCount}
          />
          <ParamControl
            id="cim-crest"
            label="Sphere Restitution e"
            value={cradleRestitution}
            min={0.2}
            max={1.0}
            step={0.05}
            onChange={setCradleRestitution}
          />
        </>
      )}

      {simConfig.id === 'cim-rolling-slip-contact' && (
        <>
          <div className="space-y-1.5">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Body Geometry (β = I/mR²)
            </p>
            <div className="grid grid-cols-2 gap-1.5">
              {(
                [
                  ['solid-sphere', 'Sphere (0.40)'],
                  ['solid-disk', 'Disk (0.50)'],
                  ['hollow-sphere', 'Shell (0.67)'],
                  ['hollow-ring', 'Hoop (1.00)'],
                ] as Array<[RollingSlipInput['shape'], string]>
              ).map(([sh, lbl]) => (
                <button
                  key={sh}
                  type="button"
                  onClick={() => setRollingShape(sh)}
                  className={`rounded-md py-1.5 text-xs font-medium transition-colors ${
                    rollingShape === sh
                      ? 'bg-slate-900 text-white'
                      : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {lbl}
                </button>
              ))}
            </div>
          </div>
          <ParamControl
            id="cim-rv0"
            label="Initial Launch Speed v₀"
            value={rollingV0}
            min={1}
            max={12}
            step={0.5}
            unit="m/s"
            onChange={setRollingV0}
          />
          <ParamControl
            id="cim-rw0"
            label="Initial Spin ω₀ (Back < 0)"
            value={rollingOmega0}
            min={-25}
            max={35}
            step={1}
            unit="rad/s"
            onChange={setRollingOmega0}
          />
          <ParamControl
            id="cim-rmu"
            label="Kinetic Friction μ_k"
            value={rollingMu}
            min={0.05}
            max={0.8}
            step={0.05}
            onChange={setRollingMu}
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
      allSimulations={sims36}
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
        <ContactImpactCanvas
          mode={simConfig.id as ContactImpactCanvasMode}
          timeS={timeS}
          displayOptions={displayOptions}
          inclineDeg={inclineDeg}
          muStatic={muStatic}
          muKinetic={muKinetic}
          externalTangentialForce={externalTangentialForce}
          initialGap={initialGap}
          impactOffset={impactOffset}
          restitutionLaw={restitutionLaw}
          restitutionE={restitutionE}
          impactMu={impactMu}
          impactOmega0={impactOmega0}
          sphereCount={sphereCount}
          movingCount={movingCount}
          cradleRestitution={cradleRestitution}
          solverMode={solverMode}
          rollingShape={rollingShape}
          rollingV0={rollingV0}
          rollingOmega0={rollingOmega0}
          rollingMu={rollingMu}
        />
      }
      rightCalculations={readoutNode}
      onNavigateTopic={onNavigateTopicTitle}
    />
  );
}
