import { useState } from 'react';
import { SIMULATIONS, getSimulationById } from '../../content/registry';
import type { SimulationId } from '../../types/physics';
import {
  solveBinetOrbit,
  solveCentralConservation,
  solveCentralScattering,
  solveCircularOrbitAndStability,
} from '../../services/physics/centralForceMath';
import { formatNum } from '../../services/physics/vectorMath';
import { MathBlock } from '../../components/equations/MathText';
import { ParamControl } from '../../components/simulation/ParamControl';
import {
  type DisplayOptionsState,
  SimulationWorkspace,
} from '../../components/simulation/SimulationWorkspace';
import { CentralForceCanvas, type CentralForceCanvasMode } from './CentralForceCanvas';

interface CentralForceLabProps {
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

export function CentralForceLab({
  activeSimId,
  onChangeSimId,
  onNavigateTopicTitle,
}: CentralForceLabProps) {
  const sims16 = SIMULATIONS.filter((s) => s.chapterId === 'central-force-motion');
  const simConfig =
    sims16.find((s) => s.id === activeSimId) ??
    getSimulationById('cf-areal-effective') ??
    sims16[0];

  const [displayOptions, setDisplayOptions] = useState<DisplayOptionsState>(DEFAULT_DISPLAY);

  // Mode 1: Areal Velocity & Effective Potential
  const [arealSubMode, setArealSubMode] = useState<'areal-conservation' | 'effective-potential'>('areal-conservation');
  const [massKg, setMassKg] = useState(1.5);
  const [radiusM, setRadiusM] = useState(2.0);
  const [speedMS, setSpeedMS] = useState(4.2);
  const [phiDeg, setPhiDeg] = useState(65);
  const [sweepPhaseDeg, setSweepPhaseDeg] = useState(45);
  const [angMomL, setAngMomL] = useState(4.0);
  const [strengthK, setStrengthK] = useState(8.0);
  const [effEnergyJ, setEffEnergyJ] = useState(-1.2);

  // Mode 2: Circular Orbits & Stability
  const [powerN, setPowerN] = useState(-2.0);
  const [perturbAmp, setPerturbAmp] = useState(0.22);

  // Mode 3: Binet's Equation & Force Laws
  const [binetForce, setBinetForce] = useState<'inverse-square' | 'inverse-cube' | 'harmonic'>('inverse-square');
  const [binetEnergyJ, setBinetEnergyJ] = useState(-1.5);

  // Mode 4: Bertrand's Theorem & Scattering
  const [bsSubMode, setBsSubMode] = useState<'bertrand-theorem' | 'central-scattering'>('bertrand-theorem');
  const [bertrandN, setBertrandN] = useState(-2.0);
  const [scatEnergyJ, setScatEnergyJ] = useState(3.0);
  const [impactParamB, setImpactParamB] = useState(1.4);
  const [scatRepulsive, setScatRepulsive] = useState(true);

  const handleReset = () => {
    setDisplayOptions(DEFAULT_DISPLAY);
    if (simConfig.id === 'cf-areal-effective') {
      setArealSubMode('areal-conservation');
      setMassKg(1.5);
      setRadiusM(2.0);
      setSpeedMS(4.2);
      setPhiDeg(65);
      setSweepPhaseDeg(45);
      setAngMomL(4.0);
      setStrengthK(8.0);
      setEffEnergyJ(-1.2);
    } else if (simConfig.id === 'cf-circular-stability') {
      setMassKg(1.5);
      setAngMomL(4.0);
      setStrengthK(8.0);
      setPowerN(-2.0);
      setPerturbAmp(0.22);
    } else if (simConfig.id === 'cf-binet-laws') {
      setBinetForce('inverse-square');
      setMassKg(1.0);
      setAngMomL(3.6);
      setStrengthK(8.0);
      setBinetEnergyJ(-1.5);
    } else {
      setBsSubMode('bertrand-theorem');
      setBertrandN(-2.0);
      setScatEnergyJ(3.0);
      setImpactParamB(1.4);
      setStrengthK(8.0);
      setScatRepulsive(true);
    }
  };

  const consRes = solveCentralConservation(massKg, radiusM, speedMS, phiDeg);
  const stabRes = solveCircularOrbitAndStability(massKg, angMomL, strengthK, powerN);
  const binetRes = solveBinetOrbit(binetForce, massKg, angMomL, strengthK, binetEnergyJ);
  const scatRes = solveCentralScattering(scatEnergyJ, impactParamB, strengthK, scatRepulsive);

  const controls = (
    <div className="space-y-4">
      {simConfig.id === 'cf-areal-effective' && (
        <>
          <div className="grid grid-cols-2 gap-1 p-1 bg-slate-100 rounded-lg" role="group" aria-label="Conservation sub-mode">
            <button
              type="button"
              onClick={() => setArealSubMode('areal-conservation')}
              className={`px-2 py-1.5 rounded-md text-xs font-semibold transition-colors ${
                arealSubMode === 'areal-conservation' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
              }`}
            >
              Areal Velocity &amp; L
            </button>
            <button
              type="button"
              onClick={() => setArealSubMode('effective-potential')}
              className={`px-2 py-1.5 rounded-md text-xs font-semibold transition-colors ${
                arealSubMode === 'effective-potential' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
              }`}
            >
              Effective Potential
            </button>
          </div>

          <ParamControl
            id="cf-mass"
            label="Particle mass m"
            value={massKg}
            min={0.5}
            max={4.0}
            step={0.1}
            unit="kg"
            accentColor="#0F172A"
            onChange={setMassKg}
          />

          {arealSubMode === 'areal-conservation' ? (
            <>
              <ParamControl
                id="cf-radius"
                label="Radial distance r"
                value={radiusM}
                min={0.6}
                max={4.5}
                step={0.1}
                unit="m"
                accentColor="#059669"
                onChange={setRadiusM}
              />
              <ParamControl
                id="cf-speed"
                label="Orbital speed v"
                value={speedMS}
                min={1.0}
                max={8.0}
                step={0.1}
                unit="m/s"
                accentColor="#2563EB"
                onChange={setSpeedMS}
              />
              <ParamControl
                id="cf-phi"
                label="Velocity angle φ from r̂"
                value={phiDeg}
                min={15}
                max={165}
                step={1}
                unit="°"
                accentColor="#D97706"
                onChange={setPhiDeg}
              />
              <ParamControl
                id="cf-phase"
                label="Orbit phase θ"
                value={sweepPhaseDeg}
                min={0}
                max={355}
                step={5}
                unit="°"
                accentColor="#4F46E5"
                onChange={setSweepPhaseDeg}
              />
            </>
          ) : (
            <>
              <ParamControl
                id="cf-angmom"
                label="Angular momentum L"
                value={angMomL}
                min={1.2}
                max={8.0}
                step={0.1}
                unit="kg·m²/s"
                accentColor="#D97706"
                onChange={setAngMomL}
              />
              <ParamControl
                id="cf-k-eff"
                label="Force strength k"
                value={strengthK}
                min={2.0}
                max={16.0}
                step={0.5}
                unit="N·m²"
                accentColor="#2563EB"
                onChange={setStrengthK}
              />
              <ParamControl
                id="cf-energy"
                label="Total energy E"
                value={effEnergyJ}
                min={-4.0}
                max={2.5}
                step={0.1}
                unit="J"
                accentColor="#DC2626"
                onChange={setEffEnergyJ}
              />
            </>
          )}
        </>
      )}

      {simConfig.id === 'cf-circular-stability' && (
        <>
          <ParamControl
            id="cf-stab-n"
            label="Force exponent n (f = −k rⁿ)"
            value={powerN}
            min={-3.6}
            max={1.2}
            step={0.1}
            accentColor="#2563EB"
            onChange={setPowerN}
          />
          <ParamControl
            id="cf-stab-amp"
            label="Radial perturbation δr / r₀"
            value={perturbAmp}
            min={0.02}
            max={0.4}
            step={0.02}
            accentColor="#059669"
            onChange={setPerturbAmp}
          />
          <ParamControl
            id="cf-stab-l"
            label="Angular momentum L"
            value={angMomL}
            min={1.5}
            max={8.0}
            step={0.1}
            unit="kg·m²/s"
            accentColor="#D97706"
            onChange={setAngMomL}
          />
          <ParamControl
            id="cf-stab-k"
            label="Strength parameter k"
            value={strengthK}
            min={2.0}
            max={16.0}
            step={0.5}
            accentColor="#0F172A"
            onChange={setStrengthK}
          />
        </>
      )}

      {simConfig.id === 'cf-binet-laws' && (
        <>
          <div className="grid grid-cols-3 gap-1 p-1 bg-slate-100 rounded-lg" role="group" aria-label="Central force law">
            {(
              [
                { id: 'inverse-square', label: '−k / r²' },
                { id: 'inverse-cube', label: '−k / r³' },
                { id: 'harmonic', label: '−k r' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setBinetForce(opt.id)}
                className={`px-2 py-1.5 rounded-md text-xs font-semibold transition-colors ${
                  binetForce === opt.id ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
          <ParamControl
            id="cf-binet-l"
            label="Angular momentum L"
            value={angMomL}
            min={1.2}
            max={7.0}
            step={0.1}
            unit="kg·m²/s"
            accentColor="#D97706"
            onChange={setAngMomL}
          />
          <ParamControl
            id="cf-binet-k"
            label="Force constant k"
            value={strengthK}
            min={2.0}
            max={16.0}
            step={0.5}
            accentColor="#2563EB"
            onChange={setStrengthK}
          />
          <ParamControl
            id="cf-binet-e"
            label="Total mechanical energy E"
            value={binetEnergyJ}
            min={-4.0}
            max={14.0}
            step={0.2}
            unit="J"
            accentColor="#DC2626"
            onChange={setBinetEnergyJ}
          />
        </>
      )}

      {simConfig.id === 'cf-bertrand-scattering' && (
        <>
          <div className="grid grid-cols-2 gap-1 p-1 bg-slate-100 rounded-lg" role="group" aria-label="Bertrand vs Scattering mode">
            <button
              type="button"
              onClick={() => setBsSubMode('bertrand-theorem')}
              className={`px-2 py-1.5 rounded-md text-xs font-semibold transition-colors ${
                bsSubMode === 'bertrand-theorem' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
              }`}
            >
              Bertrand Orbits
            </button>
            <button
              type="button"
              onClick={() => setBsSubMode('central-scattering')}
              className={`px-2 py-1.5 rounded-md text-xs font-semibold transition-colors ${
                bsSubMode === 'central-scattering' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
              }`}
            >
              Scattering Cross Sec.
            </button>
          </div>

          {bsSubMode === 'bertrand-theorem' ? (
            <>
              <ParamControl
                id="cf-bertrand-n"
                label="Power-law exponent n"
                value={bertrandN}
                min={-3.2}
                max={1.3}
                step={0.1}
                accentColor="#2563EB"
                onChange={setBertrandN}
              />
              <div className="flex flex-wrap gap-1.5 pt-1">
                {[
                  { label: 'n = −2 (Kepler)', val: -2.0 },
                  { label: 'n = +1 (Harmonic)', val: 1.0 },
                  { label: 'n = −2.3 (Rosette)', val: -2.3 },
                ].map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => setBertrandN(preset.val)}
                    className="px-2 py-1 rounded border border-slate-200 bg-slate-50 hover:bg-slate-100 text-[11px] font-medium text-slate-700"
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </>
          ) : (
            <>
              <div className="grid grid-cols-2 gap-1 p-1 bg-slate-100 rounded-lg" role="group" aria-label="Scattering sign">
                <button
                  type="button"
                  onClick={() => setScatRepulsive(true)}
                  className={`px-2 py-1 rounded-md text-xs font-semibold transition-colors ${
                    scatRepulsive ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
                  }`}
                >
                  Repulsive (+k/r²)
                </button>
                <button
                  type="button"
                  onClick={() => setScatRepulsive(false)}
                  className={`px-2 py-1 rounded-md text-xs font-semibold transition-colors ${
                    !scatRepulsive ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
                  }`}
                >
                  Attractive (−k/r²)
                </button>
              </div>
              <ParamControl
                id="cf-scat-b"
                label="Impact parameter b"
                value={impactParamB}
                min={0.3}
                max={3.5}
                step={0.1}
                unit="m"
                accentColor="#059669"
                onChange={setImpactParamB}
              />
              <ParamControl
                id="cf-scat-e"
                label="Incident energy E"
                value={scatEnergyJ}
                min={0.8}
                max={8.0}
                step={0.2}
                unit="J"
                accentColor="#2563EB"
                onChange={setScatEnergyJ}
              />
              <ParamControl
                id="cf-scat-k"
                label="Force coupling k"
                value={strengthK}
                min={2.0}
                max={16.0}
                step={0.5}
                unit="N·m²"
                accentColor="#D97706"
                onChange={setStrengthK}
              />
            </>
          )}
        </>
      )}
    </div>
  );

  const readouts = (
    <div className="space-y-3 text-xs">
      {simConfig.id === 'cf-areal-effective' && (
        <div className="space-y-1.5">
          {arealSubMode === 'areal-conservation' ? (
            <>
              <div className="text-xs font-semibold text-slate-800">Angular Momentum &amp; Kepler Sweep</div>
              <div>
                <MathBlock
                  latex={`L = m r v\\sin\\phi = ${formatNum(consRes.angularMomentumL, 2)}\\text{ kg}\\cdot\\text{m}^2/\\text{s}`}
                  displayMode={false}
                />
              </div>
              <div>
                <MathBlock
                  latex={`\\frac{dA}{dt} = \\frac{L}{2m} = ${formatNum(consRes.arealVelocityM2S, 2)}\\text{ m}^2/\\text{s}`}
                  displayMode={false}
                />
              </div>
              <div>
                <MathBlock
                  latex={`v_r = ${formatNum(consRes.radialSpeedMS, 2)}\\text{ m/s}, \\quad v_{\\perp} = ${formatNum(consRes.transverseSpeedMS, 2)}\\text{ m/s}`}
                  displayMode={false}
                />
              </div>
            </>
          ) : (
            <>
              <div className="text-xs font-semibold text-slate-800">Effective Potential Energy Balance</div>
              <div>
                <MathBlock
                  latex={`r_0 = \\frac{L^2}{mk} = ${formatNum((angMomL * angMomL) / (massKg * strengthK), 2)}\\text{ m}`}
                  displayMode={false}
                />
              </div>
              <div>
                <MathBlock
                  latex={`U_{\\text{eff,min}} = -\\frac{mk^2}{2L^2} = ${formatNum(-(massKg * strengthK * strengthK) / (2 * angMomL * angMomL), 2)}\\text{ J}`}
                  displayMode={false}
                />
              </div>
              <div>
                <MathBlock
                  latex={`E = ${formatNum(effEnergyJ, 2)}\\text{ J} \\;(${effEnergyJ < 0 ? '\\text{Bound Orbit}' : '\\text{Escape Trajectory}'})`}
                  displayMode={false}
                />
              </div>
            </>
          )}
        </div>
      )}

      {simConfig.id === 'cf-circular-stability' && (
        <div className="space-y-1.5">
          <div className="text-xs font-semibold text-slate-800">Circular Radius &amp; Curvature Stability</div>
          <div>
            <MathBlock
              latex={`r_0 = ${formatNum(stabRes.circularRadiusM, 2)}\\text{ m}, \\quad T_0 = ${formatNum(stabRes.orbitalPeriodS, 2)}\\text{ s}`}
              displayMode={false}
            />
          </div>
          <div>
            <MathBlock
              latex={`n + 3 = ${formatNum(stabRes.stabilityIndexNPlus3, 2)} \\;\\;\\left(${stabRes.isStable ? '\\text{Stable Min}' : '\\text{Unstable}'}\\right)`}
              displayMode={false}
            />
          </div>
          <div>
            <MathBlock
              latex={
                stabRes.isStable
                  ? `\\frac{\\omega_r}{\\omega_\\theta} = \\sqrt{n+3} = ${formatNum(stabRes.radialToOrbitalFreqRatio, 3)}, \\quad \\Delta\\theta_{\\text{aps}} = ${formatNum(stabRes.apsidalAngleDeg, 1)}^\\circ`
                  : `\\text{Small perturbations fail to restore toward } r_0`
              }
              displayMode={false}
            />
          </div>
        </div>
      )}

      {simConfig.id === 'cf-binet-laws' && (
        <div className="space-y-1.5">
          <div className="text-xs font-semibold text-slate-800">Binet Trajectory Parameters</div>
          <div>
            <MathBlock
              latex={
                binetForce === 'inverse-cube'
                  ? `\\beta^2 = 1 - \\frac{mk}{L^2} = ${formatNum(binetRes.betaSquared, 2)} \\;\\;(${binetRes.betaSquared < 0 ? '\\text{Inward Plunge}' : '\\text{Scattering Spiral}'})`
                  : `e = ${formatNum(binetRes.eccentricity, 3)}, \\quad p = ${formatNum(binetRes.semiLatusRectumM, 2)}\\text{ m}`
              }
              displayMode={false}
            />
          </div>
          <div>
            <MathBlock
              latex={`r_{\\min} = ${formatNum(binetRes.periapsisM, 2)}\\text{ m}${
                binetRes.apoapsisM ? `, \\quad r_{\\max} = ${formatNum(binetRes.apoapsisM, 2)}\\text{ m}` : ''
              }`}
              displayMode={false}
            />
          </div>
        </div>
      )}

      {simConfig.id === 'cf-bertrand-scattering' && (
        <div className="space-y-1.5">
          {bsSubMode === 'bertrand-theorem' ? (
            <>
              <div className="text-xs font-semibold text-slate-800">Bertrand Closure Criterion</div>
              <div>
                <MathBlock
                  latex={`\\frac{\\omega_r}{\\omega_\\theta} = \\sqrt{n+3} = ${
                    bertrandN > -3 ? formatNum(Math.sqrt(bertrandN + 3), 3) : '\\text{Imaginary (Collapse)}'
                  }`}
                  displayMode={false}
                />
              </div>
              <div>
                <MathBlock
                  latex={
                    Math.abs(bertrandN + 2) < 0.04
                      ? '\\text{Kepler Ellipse: } 1:1\\text{ exact closure}'
                      : Math.abs(bertrandN - 1) < 0.04
                        ? '\\text{Harmonic Ellipse: } 2:1\\text{ exact closure}'
                        : bertrandN > -3
                          ? `\\text{Precession per turn: } ${formatNum(360 / Math.sqrt(bertrandN + 3) - 360, 1)}^\\circ`
                          : '\\text{No stable closed orbits exist}'
                  }
                  displayMode={false}
                />
              </div>
            </>
          ) : (
            <>
              <div className="text-xs font-semibold text-slate-800">Hyperbolic Central Scattering</div>
              <div>
                <MathBlock
                  latex={`\\theta_{\\text{scat}} = 2\\arctan\\!\\left(\\frac{k}{2Eb}\\right) = ${formatNum(scatRes.deflectionAngleDeg, 1)}^\\circ`}
                  displayMode={false}
                />
              </div>
              <div>
                <MathBlock
                  latex={`r_{\\min} = ${formatNum(scatRes.closestApproachM, 2)}\\text{ m}, \\quad e = ${formatNum(scatRes.eccentricity, 2)}`}
                  displayMode={false}
                />
              </div>
              <div>
                <MathBlock
                  latex={`\\frac{d\\sigma}{d\\Omega} = ${formatNum(scatRes.differentialCrossSectionM2Sr, 2)}\\text{ m}^2/\\text{sr}`}
                  displayMode={false}
                />
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );

  return (
    <SimulationWorkspace
      config={simConfig}
      allSimulations={sims16}
      onSelectSimulation={onChangeSimId}
      onReset={handleReset}
      displayOptions={displayOptions}
      onChangeDisplayOptions={setDisplayOptions}
      supportsAnimation={false}
      supportsZoom
      supportsResultantToggle={false}
      supportsComponentsToggle
      leftControls={controls}
      centerCanvas={
        <CentralForceCanvas
          mode={simConfig.id as CentralForceCanvasMode}
          arealSubMode={arealSubMode}
          massKg={massKg}
          radiusM={radiusM}
          speedMS={speedMS}
          phiDeg={phiDeg}
          angMomL={angMomL}
          strengthK={strengthK}
          effEnergyJ={effEnergyJ}
          sweepPhaseDeg={sweepPhaseDeg}
          powerN={powerN}
          perturbAmp={perturbAmp}
          binetForce={binetForce}
          binetEnergyJ={binetEnergyJ}
          bsSubMode={bsSubMode}
          bertrandN={bertrandN}
          scatEnergyJ={scatEnergyJ}
          impactParamB={impactParamB}
          scatRepulsive={scatRepulsive}
          showGrid={displayOptions.showGrid}
          showAxisLabels={displayOptions.showAxisLabels}
          showLabels={displayOptions.showVectorLabels}
          showComponents={displayOptions.showComponents}
          zoom={displayOptions.zoom}
          ariaLabel={simConfig.title}
        />
      }
      rightCalculations={readouts}
      onNavigateTopic={onNavigateTopicTitle}
    />
  );
}
