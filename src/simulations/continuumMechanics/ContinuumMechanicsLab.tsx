import { useEffect, useState } from 'react';
import { SIMULATIONS, getSimulationById } from '../../content/registry';
import type { SimulationId } from '../../types/physics';
import {
  solveCauchyStressAndElasticity,
  solveContinuumWaveSpeeds,
  solveDeformationAndStrain,
  solveNavierStokesChannelFlow,
  solveRankineVortex,
  solveVenturiBernoulli,
} from '../../services/physics/continuumMechanicsMath';
import { MathBlock } from '../../components/equations/MathText';
import { ParamControl } from '../../components/simulation/ParamControl';
import {
  type DisplayOptionsState,
  SimulationWorkspace,
} from '../../components/simulation/SimulationWorkspace';
import {
  type ContinuumCanvasMode,
  ContinuumMechanicsCanvas,
  type IdealFluidSubMode,
  type ViscousWaveSubMode,
} from './ContinuumMechanicsCanvas';

interface ContinuumMechanicsLabProps {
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

export function ContinuumMechanicsLab({
  activeSimId,
  onChangeSimId,
  onNavigateTopicTitle,
}: ContinuumMechanicsLabProps) {
  const sims29 = SIMULATIONS.filter((s) => s.chapterId === 'continuum-mechanics');
  const simConfig =
    sims29.find((s) => s.id === activeSimId) ??
    getSimulationById('cm-kinematics-strain') ??
    sims29[0];

  const [displayOptions, setDisplayOptions] = useState<DisplayOptionsState>(DEFAULT_DISPLAY);
  const [isPlaying, setIsPlaying] = useState(true);
  const [animationSpeed, setAnimationSpeed] = useState(1);
  const [timeS, setTimeS] = useState(0);

  // 1. Kinematics & Strain
  const [strainEx, setStrainEx] = useState(0.25);
  const [strainEy, setStrainEy] = useState(-0.1);
  const [strainGamma, setStrainGamma] = useState(0.45);

  // 2. Cauchy Stress & Elasticity
  const [sigmaX, setSigmaX] = useState(80);
  const [sigmaY, setSigmaY] = useState(20);
  const [tauXY, setTauXY] = useState(40);
  const [cutAngleDeg, setCutAngleDeg] = useState(30);
  const [youngsGPa, setYoungsGPa] = useState(150);
  const [poissonNu, setPoissonNu] = useState(0.25);

  // 3. Euler, Bernoulli & Vortex
  const [fluidSubMode, setFluidSubMode] = useState<IdealFluidSubMode>('venturi');
  const [inletSpeed, setInletSpeed] = useState(2.0);
  const [areaRatio, setAreaRatio] = useState(2.0);
  const [vortexGamma, setVortexGamma] = useState(6.28);
  const [vortexRadius, setVortexRadius] = useState(1.0);

  // 4. Navier-Stokes & Waves
  const [vwSubMode, setVwSubMode] = useState<ViscousWaveSubMode>('viscous');
  const [pressureGrad, setPressureGrad] = useState(120);
  const [topPlateSpeed, setTopPlateSpeed] = useState(0.0);
  const [viscosity, setViscosity] = useState(0.25);
  const [waveNu, setWaveNu] = useState(0.25);
  const [waveDensity, setWaveDensity] = useState(2700);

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
    setStrainEx(0.25);
    setStrainEy(-0.1);
    setStrainGamma(0.45);
    setSigmaX(80);
    setSigmaY(20);
    setTauXY(40);
    setCutAngleDeg(30);
    setYoungsGPa(150);
    setPoissonNu(0.25);
    setFluidSubMode('venturi');
    setInletSpeed(2.0);
    setAreaRatio(2.0);
    setVortexGamma(6.28);
    setVortexRadius(1.0);
    setVwSubMode('viscous');
    setPressureGrad(120);
    setTopPlateSpeed(0.0);
    setViscosity(0.25);
    setWaveNu(0.25);
    setWaveDensity(2700);
  };

  let readoutLatex = '';
  let equationCaption = '';

  if (simConfig.id === 'cm-kinematics-strain') {
    const res = solveDeformationAndStrain({ ex: strainEx, ey: strainEy, gamma: strainGamma });
    readoutLatex = `\\begin{aligned} J &= \\det\\mathbf{F} = ${res.jacobianJ.toFixed(3)} \\\\ E_{yy} &= ${res.greenLagrangeE[1][1].toFixed(3)} \\\\ \\varepsilon_{yy} &= ${res.infinitesimalEps[1][1].toFixed(3)} \\\\ \\theta &= \\text{tr}(\\boldsymbol{\\varepsilon}) = ${res.dilatation.toFixed(3)} \\end{aligned}`;
    equationCaption =
      'Simple shear γ preserves volume (J = det F unchanged) while quadratic terms in FᵀF produce finite normal strain E_yy missed by linear strain ε_yy.';
  } else if (simConfig.id === 'cm-cauchy-stress-elastic') {
    const res = solveCauchyStressAndElasticity({
      sigmaX,
      sigmaY,
      tauXY,
      cutAngleDeg,
      youngsGPa,
      poissonNu,
    });
    readoutLatex = `\\begin{aligned} \\sigma_n &= ${res.sigmaN.toFixed(1)}\\text{ MPa} \\\\ \\tau_n &= ${res.tauN.toFixed(1)}\\text{ MPa} \\\\ \\sigma_1, \\sigma_2 &= ${res.sigma1.toFixed(1)},\\ ${res.sigma2.toFixed(1)}\\text{ MPa} \\\\ G, K &= ${res.shearModulusGPa.toFixed(1)},\\ ${res.bulkModulusGPa.toFixed(1)}\\text{ GPa} \\end{aligned}`;
    equationCaption =
      'Cauchy’s law t = σ·n̂ determines normal and shear traction on any cut plane; rotating α traces Mohr’s circle between σ₁ and σ₂.';
  } else if (simConfig.id === 'cm-euler-bernoulli-vortex') {
    if (fluidSubMode === 'venturi') {
      const res = solveVenturiBernoulli({
        inletSpeed,
        areaRatio,
        density: 1000,
        inletPressureKPa: 120,
      });
      readoutLatex = `\\begin{aligned} v_1 &= ${inletSpeed.toFixed(2)}\\text{ m/s} \\\\ v_2 &= ${res.throatSpeed.toFixed(2)}\\text{ m/s} \\\\ p_2 &= ${res.throatPressureKPa.toFixed(1)}\\text{ kPa} \\\\ \\Delta p &= ${res.pressureDropKPa.toFixed(2)}\\text{ kPa} \\end{aligned}`;
      equationCaption =
        'Mass continuity forces fluid speed to double across a halved throat area, dropping static pressure proportionally to Δ(½ρv²).';
    } else {
      const res = solveRankineVortex({
        circulationGamma: vortexGamma,
        coreRadius: vortexRadius,
      });
      readoutLatex = `\\begin{aligned} \\Gamma &= ${vortexGamma.toFixed(2)}\\text{ m}^2/\\text{s} \\\\ \\omega_z &= ${res.coreVorticity.toFixed(2)}\\text{ s}^{-1} \\\\ v_{\\max} &= ${res.maxTangentialSpeed.toFixed(2)}\\text{ m/s} \\end{aligned}`;
      equationCaption =
        'A Rankine vortex pairs uniform solid-body vorticity ω_z = Γ/(πR²) inside r ≤ R with an irrotational 1/r exterior tail.';
    }
  } else {
    if (vwSubMode === 'viscous') {
      const res = solveNavierStokesChannelFlow({
        pressureGrad,
        topPlateSpeed,
        viscosity,
        halfHeight: 0.1,
        density: 1000,
      });
      readoutLatex = `\\begin{aligned} u_{\\max} &= ${res.maxSpeed.toFixed(2)}\\text{ m/s} \\\\ u_{\\text{mean}} &= ${res.meanSpeed.toFixed(2)}\\text{ m/s} \\\\ \\text{Re} &= ${res.reynoldsNumber.toFixed(0)} \\\\ \\tau_w &= ${Math.abs(res.wallShearBottom).toFixed(1)}\\text{ Pa} \\end{aligned}`;
      equationCaption =
        'No-slip boundaries at y = ±h anchor the exact Poiseuille–Couette Navier–Stokes parabola while wall shear scales with μ.';
    } else {
      const res = solveContinuumWaveSpeeds({
        youngsGPa: 70,
        poissonNu: waveNu,
        densityKgM3: waveDensity,
        wavelengthM: 1.0,
      });
      readoutLatex = `\\begin{aligned} c_P &= ${res.cP.toFixed(0)}\\text{ m/s} \\\\ c_S &= ${res.cS.toFixed(0)}\\text{ m/s} \\\\ c_P / c_S &= ${res.ratioCpCs.toFixed(3)} \\end{aligned}`;
      equationCaption =
        'Longitudinal compressional P-waves depend on λ + 2μ and always outrun transverse shear S-waves driven by shear modulus μ.';
    }
  }

  const controlsNode = (
    <div className="space-y-4">
      {simConfig.id === 'cm-kinematics-strain' && (
        <>
          <ParamControl
            id="cm-strain-ex"
            label="Axial stretch ε_x"
            value={strainEx}
            min={-0.35}
            max={0.6}
            step={0.05}
            onChange={setStrainEx}
          />
          <ParamControl
            id="cm-strain-ey"
            label="Transverse stretch ε_y"
            value={strainEy}
            min={-0.35}
            max={0.6}
            step={0.05}
            onChange={setStrainEy}
          />
          <ParamControl
            id="cm-strain-gamma"
            label="Simple shear γ"
            value={strainGamma}
            min={-0.75}
            max={0.75}
            step={0.05}
            onChange={setStrainGamma}
          />
        </>
      )}

      {simConfig.id === 'cm-cauchy-stress-elastic' && (
        <>
          <ParamControl
            id="cm-stress-sx"
            label="Normal stress σ_xx (MPa)"
            value={sigmaX}
            min={-60}
            max={120}
            step={5}
            onChange={setSigmaX}
          />
          <ParamControl
            id="cm-stress-sy"
            label="Normal stress σ_yy (MPa)"
            value={sigmaY}
            min={-60}
            max={120}
            step={5}
            onChange={setSigmaY}
          />
          <ParamControl
            id="cm-stress-tau"
            label="Shear stress τ_xy (MPa)"
            value={tauXY}
            min={-60}
            max={60}
            step={5}
            onChange={setTauXY}
          />
          <ParamControl
            id="cm-stress-angle"
            label="Cut normal angle α (°)"
            value={cutAngleDeg}
            min={0}
            max={180}
            step={5}
            onChange={setCutAngleDeg}
          />
          <ParamControl
            id="cm-elastic-nu"
            label="Poisson's ratio ν"
            value={poissonNu}
            min={0.05}
            max={0.45}
            step={0.05}
            onChange={setPoissonNu}
          />
        </>
      )}

      {simConfig.id === 'cm-euler-bernoulli-vortex' && (
        <>
          <div className="grid grid-cols-2 gap-1.5">
            {(
              [
                ['venturi', 'Venturi Duct'],
                ['vortex', 'Rankine Vortex'],
              ] as const
            ).map(([k, lbl]) => (
              <button
                key={k}
                type="button"
                onClick={() => setFluidSubMode(k)}
                className={`px-2 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                  fluidSubMode === k
                    ? 'bg-blue-600 text-white border-blue-600'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                }`}
              >
                {lbl}
              </button>
            ))}
          </div>

          {fluidSubMode === 'venturi' ? (
            <>
              <ParamControl
                id="cm-venturi-v1"
                label="Inlet speed v₁ (m/s)"
                value={inletSpeed}
                min={0.8}
                max={5.0}
                step={0.2}
                onChange={setInletSpeed}
              />
              <ParamControl
                id="cm-venturi-ratio"
                label="Area ratio A₁ / A₂"
                value={areaRatio}
                min={1.0}
                max={3.5}
                step={0.1}
                onChange={setAreaRatio}
              />
            </>
          ) : (
            <>
              <ParamControl
                id="cm-vortex-gamma"
                label="Circulation Γ (m²/s)"
                value={vortexGamma}
                min={1.5}
                max={14.0}
                step={0.5}
                onChange={setVortexGamma}
              />
              <ParamControl
                id="cm-vortex-r"
                label="Core radius R (m)"
                value={vortexRadius}
                min={0.5}
                max={2.0}
                step={0.1}
                onChange={setVortexRadius}
              />
            </>
          )}
        </>
      )}

      {simConfig.id === 'cm-navier-stokes-waves' && (
        <>
          <div className="grid grid-cols-2 gap-1.5">
            {(
              [
                ['viscous', 'Navier-Stokes Flow'],
                ['waves', 'Elastic P & S Waves'],
              ] as const
            ).map(([k, lbl]) => (
              <button
                key={k}
                type="button"
                onClick={() => setVwSubMode(k)}
                className={`px-2 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                  vwSubMode === k
                    ? 'bg-blue-600 text-white border-blue-600'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                }`}
              >
                {lbl}
              </button>
            ))}
          </div>

          {vwSubMode === 'viscous' ? (
            <>
              <ParamControl
                id="cm-ns-dpdx"
                label="Pressure grad -dP/dx (Pa/m)"
                value={pressureGrad}
                min={0}
                max={240}
                step={10}
                onChange={setPressureGrad}
              />
              <ParamControl
                id="cm-ns-utop"
                label="Top plate speed U (m/s)"
                value={topPlateSpeed}
                min={-1.5}
                max={2.5}
                step={0.25}
                onChange={setTopPlateSpeed}
              />
              <ParamControl
                id="cm-ns-mu"
                label="Viscosity μ (Pa·s)"
                value={viscosity}
                min={0.05}
                max={1.0}
                step={0.05}
                onChange={setViscosity}
              />
            </>
          ) : (
            <>
              <ParamControl
                id="cm-wave-nu"
                label="Poisson's ratio ν"
                value={waveNu}
                min={0.05}
                max={0.45}
                step={0.05}
                onChange={setWaveNu}
              />
              <ParamControl
                id="cm-wave-rho"
                label="Solid density ρ (kg/m³)"
                value={waveDensity}
                min={1000}
                max={8000}
                step={100}
                onChange={setWaveDensity}
              />
            </>
          )}
        </>
      )}
    </div>
  );

  const readoutNode = (
    <div className="space-y-3">
      <div className="p-3 rounded-lg bg-slate-50 border border-slate-200 overflow-x-auto">
        <div className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide mb-1.5">
          Live Continuum Invariants
        </div>
        <MathBlock latex={readoutLatex} displayMode={false} />
      </div>
      <p className="text-xs text-slate-600 leading-relaxed">{equationCaption}</p>
    </div>
  );

  return (
    <SimulationWorkspace
      config={simConfig}
      allSimulations={sims29}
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
        <ContinuumMechanicsCanvas
          mode={simConfig.id as ContinuumCanvasMode}
          timeS={timeS}
          displayOptions={displayOptions}
          strainEx={strainEx}
          strainEy={strainEy}
          strainGamma={strainGamma}
          sigmaX={sigmaX}
          sigmaY={sigmaY}
          tauXY={tauXY}
          cutAngleDeg={cutAngleDeg}
          youngsGPa={youngsGPa}
          poissonNu={poissonNu}
          fluidSubMode={fluidSubMode}
          inletSpeed={inletSpeed}
          areaRatio={areaRatio}
          vortexGamma={vortexGamma}
          vortexRadius={vortexRadius}
          vwSubMode={vwSubMode}
          pressureGrad={pressureGrad}
          topPlateSpeed={topPlateSpeed}
          viscosity={viscosity}
          waveNu={waveNu}
          waveDensity={waveDensity}
        />
      }
      rightCalculations={readoutNode}
      onNavigateTopic={onNavigateTopicTitle}
    />
  );
}
