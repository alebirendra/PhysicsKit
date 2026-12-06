import { useEffect, useState } from 'react';
import { SIMULATIONS, getSimulationById } from '../../content/registry';
import type { SimulationId } from '../../types/physics';
import {
  evaluateRocheAndTides,
  simulateNBodySystem,
  simulatePerturbationsAndResonance,
  solveLagrangePointsAndHill,
  type CR3BPTrajectoryPreset,
  type NBodyPreset,
  type ResonanceRatio,
} from '../../services/physics/celestialMechanicsMath';
import { MathBlock } from '../../components/equations/MathText';
import { ParamControl } from '../../components/simulation/ParamControl';
import {
  type DisplayOptionsState,
  SimulationWorkspace,
} from '../../components/simulation/SimulationWorkspace';
import {
  CelestialMechanicsCanvas,
  type CelestialMechanicsCanvasMode,
} from './CelestialMechanicsCanvas';

interface CelestialMechanicsLabProps {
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

export function CelestialMechanicsLab({
  activeSimId,
  onChangeSimId,
  onNavigateTopicTitle,
}: CelestialMechanicsLabProps) {
  const sims34 = SIMULATIONS.filter((s) => s.chapterId === 'celestial-mechanics');
  const simConfig =
    sims34.find((s) => s.id === activeSimId) ??
    getSimulationById('cel-nbody-three-body') ??
    sims34[0];

  const [displayOptions, setDisplayOptions] = useState<DisplayOptionsState>(DEFAULT_DISPLAY);
  const [isPlaying, setIsPlaying] = useState(true);
  const [animationSpeed, setAnimationSpeed] = useState(1);
  const [timeS, setTimeS] = useState(0);

  // 1. 2/3/N-Body Orbits
  const [nbodyPreset, setNbodyPreset] = useState<NBodyPreset>('figure-eight-3body');
  const [massRatio, setMassRatio] = useState(1.0);
  const [eccentricityFactor, setEccentricityFactor] = useState(1.0);
  const [nbodyTimeSpan, setNbodyTimeSpan] = useState(8.0);

  // 2. CR3BP & Hill Regions
  const [massParamMu, setMassParamMu] = useState(0.025);
  const [jacobiC, setJacobiC] = useState(3.18);
  const [cr3bpPreset, setCr3bpPreset] = useState<CR3BPTrajectoryPreset>('tadpole-l4');
  const [showHillForbidden, setShowHillForbidden] = useState(true);

  // 3. Roche Limit & Tides
  const [densityRatio, setDensityRatio] = useState(1.4);
  const [separationRp, setSeparationRp] = useState(2.2);
  const [loveNumberK2, setLoveNumberK2] = useState(0.32);
  const [phaseLagDeg, setPhaseLagDeg] = useState(8);
  const [tideEccentricity, setTideEccentricity] = useState(0.06);

  // 4. Perturbations & Resonances
  const [j2Coeff, setJ2Coeff] = useState(0.005);
  const [inclinationDeg, setInclinationDeg] = useState(48);
  const [eccentricity0, setEccentricity0] = useState(0.16);
  const [resonanceRatio, setResonanceRatio] = useState<ResonanceRatio>('2:1');
  const [resonanceDetuning, setResonanceDetuning] = useState(0.55);
  const [planetMassSumRatio, setPlanetMassSumRatio] = useState(1.2);
  const [semiMajorGapRatio, setSemiMajorGapRatio] = useState(1.0);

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
    setNbodyPreset('figure-eight-3body');
    setMassRatio(1.0);
    setEccentricityFactor(1.0);
    setNbodyTimeSpan(8.0);
    setMassParamMu(0.025);
    setJacobiC(3.18);
    setCr3bpPreset('tadpole-l4');
    setShowHillForbidden(true);
    setDensityRatio(1.4);
    setSeparationRp(2.2);
    setLoveNumberK2(0.32);
    setPhaseLagDeg(8);
    setTideEccentricity(0.06);
    setJ2Coeff(0.005);
    setInclinationDeg(48);
    setEccentricity0(0.16);
    setResonanceRatio('2:1');
    setResonanceDetuning(0.55);
    setPlanetMassSumRatio(1.2);
    setSemiMajorGapRatio(1.0);
  };

  let readoutLatex = '';
  let equationCaption = '';

  if (simConfig.id === 'cel-nbody-three-body') {
    const res = simulateNBodySystem({
      preset: nbodyPreset,
      massRatio,
      eccentricityFactor,
      totalTime: nbodyTimeSpan,
      dt: 0.005,
    });
    readoutLatex = `\\begin{aligned} E_0 &= ${res.initialTotalEnergy.toFixed(3)} \\\\ L_{z0} &= ${res.initialAngularMomentum.toFixed(3)} \\\\ |\\Delta E/E_0| &= ${res.energyDriftPct.toFixed(3)}\\% \\\\ \\Delta R_{\\text{cm}} &= ${res.barycenterDrift.toExponential(1)} \\end{aligned}`;
    equationCaption =
      'Symplectic Velocity-Verlet preserves total energy, angular momentum, and exact barycenter across coupled multi-body orbits.';
  } else if (simConfig.id === 'cel-cr3bp-lagrange-hill') {
    const res = solveLagrangePointsAndHill({
      massParamMu,
      jacobiC,
      preset: cr3bpPreset,
    });
    const l1 = res.lagrangePoints.find((p) => p.name === 'L1')!;
    const l2 = res.lagrangePoints.find((p) => p.name === 'L2')!;
    const l4 = res.lagrangePoints.find((p) => p.name === 'L4')!;
    readoutLatex = `\\begin{aligned} C_{L_1} &= ${l1.jacobiC.toFixed(3)} \\\\ C_{L_2} &= ${l2.jacobiC.toFixed(3)} \\\\ C_{L_4} &= ${l4.jacobiC.toFixed(3)} \\\\ L_4\\text{ stab.} &= ${res.l4Stable ? '\\text{Stable}' : '\\text{Unstable}'} \\end{aligned}`;
    equationCaption =
      'Lowering Jacobi C_J sequentially opens L₁, L₂, and L₃ zero-velocity gateways; L₄/L₅ stabilize below Routh μ < 0.0385.';
  } else if (simConfig.id === 'cel-roche-tides') {
    const res = evaluateRocheAndTides({
      densityRatio,
      separationRp,
      loveNumberK2,
      phaseLagDeg,
      eccentricity: tideEccentricity,
    });
    readoutLatex = `\\begin{aligned} d_{\\text{rig}} &= ${res.rigidRocheRp.toFixed(2)}\\,R_p \\\\ d_{\\text{flu}} &= ${res.fluidRocheRp.toFixed(2)}\\,R_p \\\\ d/d_{\\text{flu}} &= ${res.ratioToFluid.toFixed(2)} \\\\ \\dot{E}_{\\text{heat}} &= ${res.tidalHeatingNormalized.toFixed(3)} \\end{aligned}`;
    equationCaption =
      'Inside d_fluid self-gravitating fluid moons elongate dramatically; inside d_rigid they break into planetary rings.';
  } else {
    const res = simulatePerturbationsAndResonance({
      j2Coeff,
      inclinationDeg,
      eccentricity0,
      resonanceRatio,
      resonanceDetuning,
      planetMassSumRatio,
      semiMajorGapRatio,
    });
    readoutLatex = `\\begin{aligned} \\dot{\\Omega}_{J_2} &= ${res.nodalRate.toFixed(2)} \\\\ \\dot{\\omega}_{J_2} &= ${res.apsidalRate.toFixed(2)} \\\\ a_2/a_1 &= ${res.outerSemiMajorA2.toFixed(3)} \\\\ \\Delta a/R_H &= ${res.deltaAOverHill.toFixed(2)} \\end{aligned}`;
    equationCaption =
      'J₂ precession flips apsidal sign at 63.4°, Kozai cycles activate above 39.2°, and two-planet Hill stability holds above 3.46 R_H.';
  }

  const controlsNode = (
    <div className="space-y-4">
      {simConfig.id === 'cel-nbody-three-body' && (
        <>
          <div>
            <p className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-slate-600">
              System Preset
            </p>
            <div className="grid grid-cols-2 gap-1.5">
              {(
                [
                  ['two-body-barycenter', '2-Body Kepler'],
                  ['figure-eight-3body', 'Figure-8 3-Body'],
                  ['lagrange-triangle', 'Lagrange Triangle'],
                  ['hierarchical-4body', 'Hierarchical 4-Body'],
                ] as Array<[NBodyPreset, string]>
              ).map(([val, lbl]) => (
                <button
                  key={val}
                  type="button"
                  onClick={() => setNbodyPreset(val)}
                  className={`rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors ${
                    nbodyPreset === val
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
            id="cel-mass-ratio"
            label="Secondary / Perturber Mass Ratio"
            value={massRatio}
            min={0.2}
            max={1.8}
            step={0.05}
            onChange={setMassRatio}
          />
          <ParamControl
            id="cel-ecc-factor"
            label="Initial Velocity Scale"
            value={eccentricityFactor}
            min={0.7}
            max={1.25}
            step={0.02}
            onChange={setEccentricityFactor}
          />
          <ParamControl
            id="cel-time-span"
            label="Integration Horizon T"
            value={nbodyTimeSpan}
            min={3.0}
            max={18.0}
            step={0.5}
            onChange={setNbodyTimeSpan}
          />
        </>
      )}

      {simConfig.id === 'cel-cr3bp-lagrange-hill' && (
        <>
          <div>
            <p className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-slate-600">
              Trajectory Family
            </p>
            <div className="grid grid-cols-2 gap-1.5">
              {(
                [
                  ['tadpole-l4', 'Tadpole (L₄)'],
                  ['horseshoe-orbit', 'Horseshoe'],
                  ['l1-gateway', 'L₁ Gateway'],
                  ['retrograde-halo', 'm₂ Orbit'],
                ] as Array<[CR3BPTrajectoryPreset, string]>
              ).map(([val, lbl]) => (
                <button
                  key={val}
                  type="button"
                  onClick={() => setCr3bpPreset(val)}
                  className={`rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors ${
                    cr3bpPreset === val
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
            id="cel-mu"
            label="Mass Ratio μ = m₂/(m₁+m₂)"
            value={massParamMu}
            min={0.004}
            max={0.25}
            step={0.002}
            onChange={setMassParamMu}
          />
          <ParamControl
            id="cel-cj"
            label="Jacobi Constant C_J"
            value={jacobiC}
            min={2.85}
            max={3.75}
            step={0.02}
            onChange={setJacobiC}
          />
          <label className="flex items-center justify-between rounded-md border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 cursor-pointer">
            <span>Shade Hill Forbidden Regions</span>
            <input
              type="checkbox"
              checked={showHillForbidden}
              onChange={(e) => setShowHillForbidden(e.target.checked)}
              className="h-4 w-4 rounded border-slate-300 text-blue-600"
            />
          </label>
        </>
      )}

      {simConfig.id === 'cel-roche-tides' && (
        <>
          <ParamControl
            id="cel-sep-rp"
            label="Orbital Separation d / R_p"
            value={separationRp}
            min={1.2}
            max={4.2}
            step={0.05}
            unit="R_p"
            onChange={setSeparationRp}
          />
          <ParamControl
            id="cel-rho-ratio"
            label="Density Ratio ρ_p / ρ_s"
            value={densityRatio}
            min={0.5}
            max={4.5}
            step={0.1}
            onChange={setDensityRatio}
          />
          <ParamControl
            id="cel-phase-lag"
            label="Tidal Phase Lag δ"
            value={phaseLagDeg}
            min={-16}
            max={16}
            step={1}
            unit="°"
            onChange={setPhaseLagDeg}
          />
          <ParamControl
            id="cel-love-k2"
            label="Love Number k₂"
            value={loveNumberK2}
            min={0.05}
            max={0.75}
            step={0.02}
            onChange={setLoveNumberK2}
          />
          <ParamControl
            id="cel-tide-ecc"
            label="Orbital Eccentricity e"
            value={tideEccentricity}
            min={0}
            max={0.22}
            step={0.01}
            onChange={setTideEccentricity}
          />
        </>
      )}

      {simConfig.id === 'cel-perturbations-resonances' && (
        <>
          <div>
            <p className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-slate-600">
              Mean-Motion Ratio p : q
            </p>
            <div className="grid grid-cols-4 gap-1.5">
              {(['2:1', '3:2', '4:3', '5:2'] as ResonanceRatio[]).map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setResonanceRatio(r)}
                  className={`rounded-md py-1.5 text-xs font-medium transition-colors ${
                    resonanceRatio === r
                      ? 'bg-slate-900 text-white'
                      : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>
          <ParamControl
            id="cel-j2"
            label="Oblateness J₂"
            value={j2Coeff}
            min={0}
            max={0.015}
            step={0.001}
            onChange={setJ2Coeff}
          />
          <ParamControl
            id="cel-inc"
            label="Inclination i₀"
            value={inclinationDeg}
            min={5}
            max={82}
            step={1}
            unit="°"
            onChange={setInclinationDeg}
          />
          <ParamControl
            id="cel-ecc0"
            label="Initial Eccentricity e₀"
            value={eccentricity0}
            min={0.02}
            max={0.55}
            step={0.02}
            onChange={setEccentricity0}
          />
          <ParamControl
            id="cel-detuning"
            label="Resonance Detuning (φ̇ / φ̇_sep)"
            value={resonanceDetuning}
            min={0.1}
            max={1.4}
            step={0.05}
            onChange={setResonanceDetuning}
          />
          <ParamControl
            id="cel-planet-mass"
            label="Planet Mass Sum (10⁻³ M_*)"
            value={planetMassSumRatio}
            min={0.1}
            max={8.0}
            step={0.1}
            onChange={setPlanetMassSumRatio}
          />
          <ParamControl
            id="cel-gap-ratio"
            label="Spacing Scale Factor"
            value={semiMajorGapRatio}
            min={0.4}
            max={1.6}
            step={0.05}
            onChange={setSemiMajorGapRatio}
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
      allSimulations={sims34}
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
      supportsZoom={simConfig.id === 'cel-nbody-three-body'}
      supportsResultantToggle={false}
      supportsComponentsToggle={false}
      leftControls={controlsNode}
      centerCanvas={
        <CelestialMechanicsCanvas
          mode={simConfig.id as CelestialMechanicsCanvasMode}
          timeS={timeS}
          displayOptions={displayOptions}
          nbodyPreset={nbodyPreset}
          massRatio={massRatio}
          eccentricityFactor={eccentricityFactor}
          nbodyTimeSpan={nbodyTimeSpan}
          massParamMu={massParamMu}
          jacobiC={jacobiC}
          cr3bpPreset={cr3bpPreset}
          showHillForbidden={showHillForbidden}
          densityRatio={densityRatio}
          separationRp={separationRp}
          loveNumberK2={loveNumberK2}
          phaseLagDeg={phaseLagDeg}
          tideEccentricity={tideEccentricity}
          j2Coeff={j2Coeff}
          inclinationDeg={inclinationDeg}
          eccentricity0={eccentricity0}
          resonanceRatio={resonanceRatio}
          resonanceDetuning={resonanceDetuning}
          planetMassSumRatio={planetMassSumRatio}
          semiMajorGapRatio={semiMajorGapRatio}
        />
      }
      rightCalculations={readoutNode}
      onNavigateTopic={onNavigateTopicTitle}
    />
  );
}
