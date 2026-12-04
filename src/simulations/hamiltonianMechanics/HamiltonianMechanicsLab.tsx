import { useEffect, useState } from 'react';
import { SIMULATIONS, getSimulationById } from '../../content/registry';
import type { SimulationId } from '../../types/physics';
import {
  solveCanonicalActionAngle,
  solveHamiltonJacobiWave,
  solveLiouvilleSymplecticComparison,
  solvePhaseSpacePortrait,
  solvePoissonBracketsOrbit,
  type PhaseSystemKind,
} from '../../services/physics/hamiltonianMechanicsMath';
import { MathBlock } from '../../components/equations/MathText';
import { ParamControl } from '../../components/simulation/ParamControl';
import {
  type DisplayOptionsState,
  SimulationWorkspace,
} from '../../components/simulation/SimulationWorkspace';
import {
  type ActionAngleMode,
  type HamiltonianCanvasMode,
  HamiltonianMechanicsCanvas,
  type HjPoissonFocusMode,
  type LiouvilleSystemMode,
} from './HamiltonianMechanicsCanvas';

interface HamiltonianMechanicsLabProps {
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

export function HamiltonianMechanicsLab({
  activeSimId,
  onChangeSimId,
  onNavigateTopicTitle,
}: HamiltonianMechanicsLabProps) {
  const sims26 = SIMULATIONS.filter((s) => s.chapterId === 'hamiltonian-mechanics');
  const simConfig =
    sims26.find((s) => s.id === activeSimId) ??
    getSimulationById('hm-phase-portrait') ??
    sims26[0];

  const [displayOptions, setDisplayOptions] = useState<DisplayOptionsState>(DEFAULT_DISPLAY);
  const [isPlaying, setIsPlaying] = useState(true);
  const [animationSpeed, setAnimationSpeed] = useState(1);
  const [timeS, setTimeS] = useState(0);

  // 1. Phase Portrait & Legendre
  const [phaseSystem, setPhaseSystem] = useState<PhaseSystemKind>('pendulum');
  const [phaseMassKg, setPhaseMassKg] = useState(1.0);
  const [phaseStiffness, setPhaseStiffness] = useState(4.0);
  const [phaseQ0, setPhaseQ0] = useState(1.2);
  const [phaseP0, setPhaseP0] = useState(2.2);

  // 2. Liouville & Symplectic
  const [liouvilleSystem, setLiouvilleSystem] = useState<LiouvilleSystemMode>('pendulum');
  const [liouvilleCenterQ, setLiouvilleCenterQ] = useState(0.7);
  const [liouvilleCenterP, setLiouvilleCenterP] = useState(1.0);
  const [liouvilleRadius, setLiouvilleRadius] = useState(0.35);
  const [liouvilleDt, setLiouvilleDt] = useState(0.08);

  // 3. Canonical & Action-Angle
  const [aaMode, setAaMode] = useState<ActionAngleMode>('harmonic-aa');
  const [aaSpringK, setAaSpringK] = useState(6.0);
  const [aaBeta, setAaBeta] = useState(2.0);
  const [aaQ0, setAaQ0] = useState(1.2);
  const [aaP0, setAaP0] = useState(1.6);
  const [aaShearAlpha, setAaShearAlpha] = useState(1.0);

  // 4. Hamilton-Jacobi & Poisson
  const [hjpFocus, setHjpFocus] = useState<HjPoissonFocusMode>('hj-wavefronts');
  const [hjSpringK, setHjSpringK] = useState(4.5);
  const [hjQ0, setHjQ0] = useState(1.6);
  const [hjP0, setHjP0] = useState(0.5);
  const [poissonAnisotropy, setPoissonAnisotropy] = useState(0);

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
    setPhaseSystem('pendulum');
    setPhaseMassKg(1.0);
    setPhaseStiffness(4.0);
    setPhaseQ0(1.2);
    setPhaseP0(2.2);
    setLiouvilleSystem('pendulum');
    setLiouvilleCenterQ(0.7);
    setLiouvilleCenterP(1.0);
    setLiouvilleRadius(0.35);
    setLiouvilleDt(0.08);
    setAaMode('harmonic-aa');
    setAaSpringK(6.0);
    setAaBeta(2.0);
    setAaQ0(1.2);
    setAaP0(1.6);
    setAaShearAlpha(1.0);
    setHjSpringK(4.5);
    setHjQ0(1.6);
    setHjP0(0.5);
    setPoissonAnisotropy(0);
  };

  if (!simConfig) return null;

  let readoutLatex = '';
  let equationCaption = '';

  if (simConfig.id === 'hm-phase-portrait') {
    const tMax = 7.0;
    const res = solvePhaseSpacePortrait({
      system: phaseSystem,
      massKg: phaseMassKg,
      stiffness: phaseStiffness,
      q0: phaseQ0,
      p0: phaseP0,
      tMaxS: tMax,
      steps: 280,
    });
    const idx = getSampleIndex(timeS, tMax, res.points.length);
    const cur = res.points[idx];
    const liveLegendreSum = cur.hamiltonianJ + cur.lagrangianJ;
    readoutLatex = `\\begin{aligned} H(q,p) &= ${cur.hamiltonianJ.toFixed(2)}\\text{ J} \\\\ (q, p) &= (${cur.q.toFixed(2)},\\,${cur.p.toFixed(2)}) \\\\ H + L &= ${liveLegendreSum.toFixed(2)}\\text{ J} \\end{aligned}`;
    equationCaption =
      phaseSystem === 'pendulum'
        ? `Pendulum separatrix threshold E_sep = ${res.separatrixEnergyJ.toFixed(2)} J divides libration from continuous rotation.`
        : 'Legendre duality swaps velocity q̇ for slope p = ∂L/∂q̇ while conserving H along symplectic flow.';
  } else if (simConfig.id === 'hm-liouville-symplectic') {
    const tMax = 4.5;
    const res = solveLiouvilleSymplecticComparison({
      system: liouvilleSystem,
      massKg: 1.0,
      stiffness: 4.5,
      centerQ: liouvilleCenterQ,
      centerP: liouvilleCenterP,
      patchRadius: liouvilleRadius,
      dtS: liouvilleDt,
      tMaxS: tMax,
    });
    const idx = getSampleIndex(timeS, tMax, res.frames.length);
    const cur = res.frames[idx];
    readoutLatex = `\\begin{aligned} A_{\\text{Verlet}}/A_0 &= ${(cur.symplecticArea / res.initialArea).toFixed(3)} \\\\ A_{\\text{Euler}}/A_0 &= ${(cur.eulerArea / res.initialArea).toFixed(3)} \\\\ \\det(M_{\\text{symp}}) &= 1 \\end{aligned}`;
    equationCaption =
      'Symplectic Verlet preserves exact Liouville phase area, whereas Explicit Euler blows up phase volume each step.';
  } else if (simConfig.id === 'hm-canonical-action-angle') {
    const tMax = 6.0;
    const res = solveCanonicalActionAngle({
      mode: aaMode,
      massKg: 1.0,
      springK: aaSpringK,
      quarticBeta: aaBeta,
      q0: aaQ0,
      p0: aaP0,
      shearAlpha: aaShearAlpha,
      tMaxS: tMax,
      steps: 240,
    });
    const idx = getSampleIndex(timeS, tMax, res.points.length);
    const cur = res.points[idx];
    readoutLatex = `\\begin{aligned} I &= ${res.actionIntegral.toFixed(3)}\\text{ J}\\!\\cdot\\!\\text{s} \\\\ \\theta(t) &= ${cur.theta.toFixed(2)}\\text{ rad} \\\\ \\omega(I) &= ${res.effectiveOmega.toFixed(2)}\\text{ rad/s} \\end{aligned}`;
    equationCaption =
      'Canonical transformations preserve {Q, P} = 1 and area; action-angle variables keep I strictly constant.';
  } else if (simConfig.id === 'hm-hamilton-jacobi-poisson') {
    if (hjpFocus === 'hj-wavefronts') {
      const tMax = 5.0;
      const res = solveHamiltonJacobiWave({
        massKg: 1.0,
        springK: hjSpringK,
        q0: hjQ0,
        p0: hjP0,
        tMaxS: tMax,
        steps: 220,
      });
      const idx = getSampleIndex(timeS, tMax, res.points.length);
      const cur = res.points[idx];
      readoutLatex = `\\begin{aligned} S(t) &= ${cur.principalS.toFixed(2)}\\text{ J}\\!\\cdot\\!\\text{s} \\\\ W(t) &= ${cur.characteristicW.toFixed(2)}\\text{ J}\\!\\cdot\\!\\text{s} \\\\ |W - S - Et| &= ${cur.phaseGradCheck.toExponential(1)} \\end{aligned}`;
      equationCaption =
        'Hamilton’s principal function S = W − Et sweeps action wavefronts perpendicular to classical rays.';
    } else {
      const tMax = 6.0;
      const res = solvePoissonBracketsOrbit({
        massKg: 1.0,
        stiffness: hjSpringK,
        anisotropy: poissonAnisotropy,
        x0: 1.6,
        y0: 0.3,
        px0: 0.3,
        py0: 2.2,
        tMaxS: tMax,
        steps: 260,
      });
      const idx = getSampleIndex(timeS, tMax, res.points.length);
      const cur = res.points[idx];
      readoutLatex = `\\begin{aligned} L_z(t) &= ${cur.lz.toFixed(2)} \\\\ \\{L_z, H\\} &= ${cur.poissonLzH.toFixed(2)} \\\\ \\{x, p_x\\} &= ${res.fundamentalBrackets.xPx} \\end{aligned}`;
      equationCaption = res.isIsotropic
        ? 'Isotropic symmetry guarantees {L_z, H} = 0 so angular momentum stays locked.'
        : 'Anisotropy breaks {L_z, H} = 0, driving L_z oscillation at rate (k_x − k_y)xy.';
    }
  }

  const controlsNode = (
    <div className="space-y-4">
      {simConfig.id === 'hm-phase-portrait' && (
        <>
          <div className="grid grid-cols-3 gap-1 p-1 rounded-lg bg-slate-100">
            {(
              [
                { id: 'harmonic', label: 'Harmonic' },
                { id: 'pendulum', label: 'Pendulum' },
                { id: 'double-well', label: 'Double Well' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setPhaseSystem(opt.id)}
                className={`px-1.5 py-1.5 rounded-md text-[11px] font-semibold transition-colors whitespace-nowrap ${
                  phaseSystem === opt.id
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <ParamControl
            id="hm-phase-mass"
            label="Mass / Inertia m"
            value={phaseMassKg}
            min={0.5}
            max={3.0}
            step={0.25}
            unit="kg"
            onChange={setPhaseMassKg}
          />
          <ParamControl
            id="hm-phase-k"
            label="Potential strength k"
            value={phaseStiffness}
            min={1.0}
            max={12.0}
            step={0.5}
            unit=""
            onChange={setPhaseStiffness}
          />
          <ParamControl
            id="hm-phase-q0"
            label="Initial coordinate q₀"
            value={phaseQ0}
            min={-2.5}
            max={2.5}
            step={0.2}
            unit="m"
            onChange={setPhaseQ0}
          />
          <ParamControl
            id="hm-phase-p0"
            label="Initial momentum p₀"
            value={phaseP0}
            min={-5.0}
            max={5.0}
            step={0.2}
            unit="N·s"
            onChange={setPhaseP0}
          />
        </>
      )}

      {simConfig.id === 'hm-liouville-symplectic' && (
        <>
          <div className="grid grid-cols-2 gap-1.5 p-1 rounded-lg bg-slate-100">
            <button
              type="button"
              onClick={() => setLiouvilleSystem('pendulum')}
              className={`px-2 py-1.5 rounded-md text-xs font-semibold transition-colors ${
                liouvilleSystem === 'pendulum'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Nonlinear Pendulum
            </button>
            <button
              type="button"
              onClick={() => setLiouvilleSystem('anharmonic')}
              className={`px-2 py-1.5 rounded-md text-xs font-semibold transition-colors ${
                liouvilleSystem === 'anharmonic'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Quartic Well
            </button>
          </div>

          <ParamControl
            id="hm-liouv-dt"
            label="Time step Δt"
            value={liouvilleDt}
            min={0.02}
            max={0.14}
            step={0.02}
            unit="s"
            onChange={setLiouvilleDt}
          />
          <ParamControl
            id="hm-liouv-cq"
            label="Patch center q₀"
            value={liouvilleCenterQ}
            min={-1.5}
            max={1.5}
            step={0.1}
            unit=""
            onChange={setLiouvilleCenterQ}
          />
          <ParamControl
            id="hm-liouv-cp"
            label="Patch center p₀"
            value={liouvilleCenterP}
            min={-2.0}
            max={2.0}
            step={0.2}
            unit=""
            onChange={setLiouvilleCenterP}
          />
          <ParamControl
            id="hm-liouv-rad"
            label="Patch radius r₀"
            value={liouvilleRadius}
            min={0.15}
            max={0.65}
            step={0.05}
            unit=""
            onChange={setLiouvilleRadius}
          />
        </>
      )}

      {simConfig.id === 'hm-canonical-action-angle' && (
        <>
          <div className="grid grid-cols-2 gap-1.5 p-1 rounded-lg bg-slate-100">
            <button
              type="button"
              onClick={() => setAaMode('harmonic-aa')}
              className={`px-2 py-1.5 rounded-md text-xs font-semibold transition-colors ${
                aaMode === 'harmonic-aa'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Harmonic SHO
            </button>
            <button
              type="button"
              onClick={() => setAaMode('quartic-aa')}
              className={`px-2 py-1.5 rounded-md text-xs font-semibold transition-colors ${
                aaMode === 'quartic-aa'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Quartic Anharmonic
            </button>
          </div>

          <ParamControl
            id="hm-aa-k"
            label="Stiffness k"
            value={aaSpringK}
            min={2.0}
            max={14.0}
            step={1.0}
            unit="N/m"
            onChange={setAaSpringK}
          />
          {aaMode === 'quartic-aa' && (
            <ParamControl
              id="hm-aa-beta"
              label="Quartic nonlinearity β"
              value={aaBeta}
              min={0}
              max={6.0}
              step={0.5}
              unit="N/m³"
              onChange={setAaBeta}
            />
          )}
          <ParamControl
            id="hm-aa-shear"
            label="Canonical shear α"
            value={aaShearAlpha}
            min={-2.0}
            max={2.0}
            step={0.2}
            unit=""
            onChange={setAaShearAlpha}
          />
          <ParamControl
            id="hm-aa-q0"
            label="Initial q₀"
            value={aaQ0}
            min={-2.0}
            max={2.0}
            step={0.2}
            unit="m"
            onChange={setAaQ0}
          />
          <ParamControl
            id="hm-aa-p0"
            label="Initial p₀"
            value={aaP0}
            min={-3.0}
            max={3.0}
            step={0.2}
            unit="N·s"
            onChange={setAaP0}
          />
        </>
      )}

      {simConfig.id === 'hm-hamilton-jacobi-poisson' && (
        <>
          <div className="grid grid-cols-2 gap-1.5 p-1 rounded-lg bg-slate-100">
            <button
              type="button"
              onClick={() => setHjpFocus('hj-wavefronts')}
              className={`px-2 py-1.5 rounded-md text-xs font-semibold transition-colors ${
                hjpFocus === 'hj-wavefronts'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              HJ Wavefronts
            </button>
            <button
              type="button"
              onClick={() => setHjpFocus('poisson-brackets')}
              className={`px-2 py-1.5 rounded-md text-xs font-semibold transition-colors ${
                hjpFocus === 'poisson-brackets'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Poisson Brackets
            </button>
          </div>

          <ParamControl
            id="hm-hjp-k"
            label="Trap stiffness k"
            value={hjSpringK}
            min={2.0}
            max={12.0}
            step={0.5}
            unit="N/m"
            onChange={setHjSpringK}
          />

          {hjpFocus === 'hj-wavefronts' ? (
            <>
              <ParamControl
                id="hm-hj-q0"
                label="Initial position q₀"
                value={hjQ0}
                min={-2.5}
                max={2.5}
                step={0.2}
                unit="m"
                onChange={setHjQ0}
              />
              <ParamControl
                id="hm-hj-p0"
                label="Initial momentum p₀"
                value={hjP0}
                min={-3.0}
                max={3.0}
                step={0.25}
                unit="N·s"
                onChange={setHjP0}
              />
            </>
          ) : (
            <ParamControl
              id="hm-poisson-eps"
              label="Anisotropy ε (0 = isotropic)"
              value={poissonAnisotropy}
              min={0}
              max={2.4}
              step={0.3}
              unit="N/m"
              onChange={setPoissonAnisotropy}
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
          Live Phase &amp; Symplectic Readout
        </div>
        <MathBlock latex={readoutLatex} displayMode={false} />
      </div>
      <p className="text-xs text-slate-600 leading-relaxed">{equationCaption}</p>
    </div>
  );

  return (
    <SimulationWorkspace
      config={simConfig}
      allSimulations={sims26}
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
      supportsComponentsToggle={simConfig.id === 'hm-canonical-action-angle'}
      leftControls={controlsNode}
      centerCanvas={
        <HamiltonianMechanicsCanvas
          mode={simConfig.id as HamiltonianCanvasMode}
          timeS={timeS}
          isPlaying={isPlaying}
          displayOptions={displayOptions}
          phaseSystem={phaseSystem}
          phaseMassKg={phaseMassKg}
          phaseStiffness={phaseStiffness}
          phaseQ0={phaseQ0}
          phaseP0={phaseP0}
          liouvilleSystem={liouvilleSystem}
          liouvilleCenterQ={liouvilleCenterQ}
          liouvilleCenterP={liouvilleCenterP}
          liouvilleRadius={liouvilleRadius}
          liouvilleDt={liouvilleDt}
          aaMode={aaMode}
          aaSpringK={aaSpringK}
          aaBeta={aaBeta}
          aaQ0={aaQ0}
          aaP0={aaP0}
          aaShearAlpha={aaShearAlpha}
          hjpFocus={hjpFocus}
          hjSpringK={hjSpringK}
          hjQ0={hjQ0}
          hjP0={hjP0}
          poissonAnisotropy={poissonAnisotropy}
        />
      }
      rightCalculations={readoutNode}
      onNavigateTopic={onNavigateTopicTitle}
    />
  );
}

