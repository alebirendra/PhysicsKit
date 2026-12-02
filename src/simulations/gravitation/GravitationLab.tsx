import { useState } from 'react';
import { SIMULATIONS, getSimulationById } from '../../content/registry';
import type { SimulationId } from '../../types/physics';
import {
  type ContinuousMassShape,
  type PoissonRegionModel,
  type SelfEnergyModel,
  type SphericalBodyModel,
  solveContinuousDistribution,
  solveGravityPotentialAndEnergy,
  solvePoissonLaplace,
  solveSelfAndBindingEnergy,
  solveSphericalShellGauss,
  solveUniversalGravitation,
} from '../../services/physics/gravitationMath';
import { formatNum } from '../../services/physics/vectorMath';
import { MathBlock } from '../../components/equations/MathText';
import { ParamControl } from '../../components/simulation/ParamControl';
import {
  type DisplayOptionsState,
  SimulationWorkspace,
} from '../../components/simulation/SimulationWorkspace';
import { GravitationCanvas, type GravitationCanvasMode } from './GravitationCanvas';

interface GravitationLabProps {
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

export function GravitationLab({
  activeSimId,
  onChangeSimId,
  onNavigateTopicTitle,
}: GravitationLabProps) {
  const sims15 = SIMULATIONS.filter((s) => s.chapterId === 'gravitation');
  const simConfig =
    sims15.find((s) => s.id === activeSimId) ??
    getSimulationById('grav-universal-field') ??
    sims15[0];

  const [displayOptions, setDisplayOptions] = useState<DisplayOptionsState>(DEFAULT_DISPLAY);

  // Mode 1: Universal Law, Field & Potential Energy
  const [univSubMode, setUnivSubMode] = useState<'two-body' | 'potential-energy'>('two-body');
  const [planetMass_1e24, setPlanetMass_1e24] = useState(5.97);
  const [probeMassKg, setProbeMassKg] = useState(500);
  const [separationKm, setSeparationKm] = useState(12742);
  const [planetRadiusKm, setPlanetRadiusKm] = useState(6371);
  const [rRatio, setRRatio] = useState(1.2);
  const [launchSpeedKmS, setLaunchSpeedKmS] = useState(8.2);

  // Mode 2: Continuous Mass Distributions
  const [contShape, setContShape] = useState<ContinuousMassShape>('ring');
  const [contMassExp, setContMassExp] = useState(12);
  const [contSizeM, setContSizeM] = useState(6.0);
  const [contDistM, setContDistM] = useState(4.2);

  // Mode 3: Shell Theorem & Gauss's Law
  const [shellModel, setShellModel] = useState<SphericalBodyModel>('thick-shell');
  const [shellInnerFrac, setShellInnerFrac] = useState(0.45);
  const [shellProbeRatio, setShellProbeRatio] = useState(0.75);

  // Mode 4: Poisson/Laplace & Self-Energy
  const [fieldSubMode, setFieldSubMode] = useState<'poisson-laplace' | 'self-binding'>('poisson-laplace');
  const [poissonModel, setPoissonModel] = useState<PoissonRegionModel>('central-cavity');
  const [selfModel, setSelfModel] = useState<SelfEnergyModel>('uniform-sphere');

  const handleReset = () => {
    setDisplayOptions(DEFAULT_DISPLAY);
    if (simConfig.id === 'grav-universal-field') {
      setUnivSubMode('two-body');
      setPlanetMass_1e24(5.97);
      setProbeMassKg(500);
      setSeparationKm(12742);
      setPlanetRadiusKm(6371);
      setRRatio(1.2);
      setLaunchSpeedKmS(8.2);
    } else if (simConfig.id === 'grav-continuous-shapes') {
      setContShape('ring');
      setContMassExp(12);
      setContSizeM(6.0);
      setContDistM(4.2);
    } else if (simConfig.id === 'grav-shell-gauss') {
      setShellModel('thick-shell');
      setPlanetMass_1e24(5.97);
      setPlanetRadiusKm(6371);
      setShellInnerFrac(0.45);
      setShellProbeRatio(0.75);
    } else {
      setFieldSubMode('poisson-laplace');
      setPoissonModel('central-cavity');
      setSelfModel('uniform-sphere');
      setPlanetMass_1e24(5.97);
      setPlanetRadiusKm(6371);
      setShellProbeRatio(0.75);
    }
  };

  const univRes = solveUniversalGravitation(planetMass_1e24, probeMassKg, separationKm, planetRadiusKm);
  const potRes = solveGravityPotentialAndEnergy(planetMass_1e24, planetRadiusKm, probeMassKg, rRatio, launchSpeedKmS);
  const contRes = solveContinuousDistribution(contShape, Math.pow(10, contMassExp), contSizeM, contDistM);
  const shellRes = solveSphericalShellGauss(shellModel, planetMass_1e24, planetRadiusKm, shellInnerFrac, shellProbeRatio);
  const poisRes = solvePoissonLaplace(poissonModel, planetMass_1e24, planetRadiusKm, shellProbeRatio, 0.45);
  const selfRes = solveSelfAndBindingEnergy(selfModel, planetMass_1e24, planetRadiusKm);

  const controls = (
    <div className="space-y-4">
      {simConfig.id === 'grav-universal-field' && (
        <>
          <div className="grid grid-cols-2 gap-1 p-1 bg-slate-100 rounded-lg" role="group" aria-label="Universal gravity sub-mode">
            <button
              type="button"
              onClick={() => setUnivSubMode('two-body')}
              className={`px-2 py-1.5 rounded-md text-xs font-semibold transition-colors ${
                univSubMode === 'two-body' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Inverse-Square Field
            </button>
            <button
              type="button"
              onClick={() => setUnivSubMode('potential-energy')}
              className={`px-2 py-1.5 rounded-md text-xs font-semibold transition-colors ${
                univSubMode === 'potential-energy' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Potential & Escape
            </button>
          </div>
          <ParamControl
            id="grav-source-mass"
            label="Source Mass M₁"
            value={planetMass_1e24}
            min={0.5}
            max={20}
            step={0.1}
            unit="×10²⁴ kg"
            accentColor="#2563EB"
            onChange={setPlanetMass_1e24}
          />
          <ParamControl
            id="grav-probe-mass"
            label="Probe Mass m₂"
            value={probeMassKg}
            min={50}
            max={2000}
            step={50}
            unit="kg"
            accentColor="#DC2626"
            onChange={setProbeMassKg}
          />
          {univSubMode === 'two-body' ? (
            <ParamControl
              id="grav-separation"
              label="Separation r"
              value={separationKm}
              min={6371}
              max={30000}
              step={200}
              unit="km"
              accentColor="#059669"
              onChange={setSeparationKm}
            />
          ) : (
            <>
              <ParamControl
                id="grav-r-ratio"
                label="Radial Ratio r / R"
                value={rRatio}
                min={0.2}
                max={2.8}
                step={0.05}
                unit="R"
                accentColor="#059669"
                onChange={setRRatio}
              />
              <ParamControl
                id="grav-launch-speed"
                label="Launch Speed v"
                value={launchSpeedKmS}
                min={0}
                max={16}
                step={0.2}
                unit="km/s"
                accentColor="#D97706"
                onChange={setLaunchSpeedKmS}
              />
            </>
          )}
        </>
      )}

      {simConfig.id === 'grav-continuous-shapes' && (
        <>
          <div className="grid grid-cols-3 gap-1 p-1 bg-slate-100 rounded-lg" role="group" aria-label="Continuous mass shape">
            {(['ring', 'disk', 'rod'] as ContinuousMassShape[]).map((sh) => (
              <button
                key={sh}
                type="button"
                onClick={() => setContShape(sh)}
                className={`px-2 py-1.5 rounded-md text-xs font-semibold capitalize transition-colors ${
                  contShape === sh ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {sh}
              </button>
            ))}
          </div>
          <ParamControl
            id="grav-cont-mass-exp"
            label="Mass Exponent (10ⁿ)"
            value={contMassExp}
            min={10}
            max={15}
            step={0.2}
            unit="log kg"
            accentColor="#2563EB"
            onChange={setContMassExp}
          />
          <ParamControl
            id="grav-cont-size"
            label={contShape === 'rod' ? 'Rod Length L' : 'Radius a'}
            value={contSizeM}
            min={1}
            max={12}
            step={0.5}
            unit="m"
            accentColor="#D97706"
            onChange={setContSizeM}
          />
          <ParamControl
            id="grav-cont-dist"
            label={contShape === 'rod' ? 'End Distance d' : 'Axial Distance z'}
            value={contDistM}
            min={0.5}
            max={15}
            step={0.2}
            unit="m"
            accentColor="#059669"
            onChange={setContDistM}
          />
        </>
      )}

      {simConfig.id === 'grav-shell-gauss' && (
        <>
          <div className="grid grid-cols-3 gap-1 p-1 bg-slate-100 rounded-lg" role="group" aria-label="Spherical body model">
            {[
              { id: 'solid-uniform' as const, label: 'Solid' },
              { id: 'hollow-shell' as const, label: 'Hollow' },
              { id: 'thick-shell' as const, label: 'Thick Shell' },
            ].map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setShellModel(m.id)}
                className={`px-2 py-1.5 rounded-md text-xs font-semibold transition-colors ${
                  shellModel === m.id ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>
          <ParamControl
            id="grav-shell-probe-ratio"
            label="Gaussian Radius r / R"
            value={shellProbeRatio}
            min={0.1}
            max={2.4}
            step={0.05}
            unit="R"
            accentColor="#D97706"
            onChange={setShellProbeRatio}
          />
          {shellModel === 'thick-shell' && (
            <ParamControl
              id="grav-shell-inner-frac"
              label="Cavity Ratio R_in / R"
              value={shellInnerFrac}
              min={0.2}
              max={0.8}
              step={0.05}
              unit="R"
              accentColor="#64748B"
              onChange={setShellInnerFrac}
            />
          )}
          <ParamControl
            id="grav-shell-mass"
            label="Body Mass M"
            value={planetMass_1e24}
            min={1}
            max={20}
            step={0.5}
            unit="×10²⁴ kg"
            accentColor="#2563EB"
            onChange={setPlanetMass_1e24}
          />
          <ParamControl
            id="grav-shell-radius"
            label="Outer Radius R"
            value={planetRadiusKm}
            min={2000}
            max={12000}
            step={250}
            unit="km"
            accentColor="#059669"
            onChange={setPlanetRadiusKm}
          />
        </>
      )}

      {simConfig.id === 'grav-poisson-binding' && (
        <>
          <div className="grid grid-cols-2 gap-1 p-1 bg-slate-100 rounded-lg" role="group" aria-label="Field equation or self-energy mode">
            <button
              type="button"
              onClick={() => setFieldSubMode('poisson-laplace')}
              className={`px-2 py-1.5 rounded-md text-xs font-semibold transition-colors ${
                fieldSubMode === 'poisson-laplace' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Poisson vs Laplace
            </button>
            <button
              type="button"
              onClick={() => setFieldSubMode('self-binding')}
              className={`px-2 py-1.5 rounded-md text-xs font-semibold transition-colors ${
                fieldSubMode === 'self-binding' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Self & Binding Energy
            </button>
          </div>
          {fieldSubMode === 'poisson-laplace' ? (
            <>
              <div className="grid grid-cols-2 gap-1 p-1 bg-slate-100 rounded-lg" role="group" aria-label="Mass geometry">
                <button
                  type="button"
                  onClick={() => setPoissonModel('uniform-sphere')}
                  className={`px-2 py-1.5 rounded-md text-xs font-semibold transition-colors ${
                    poissonModel === 'uniform-sphere' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Uniform Sphere
                </button>
                <button
                  type="button"
                  onClick={() => setPoissonModel('central-cavity')}
                  className={`px-2 py-1.5 rounded-md text-xs font-semibold transition-colors ${
                    poissonModel === 'central-cavity' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Hollow Cavity
                </button>
              </div>
              <ParamControl
                id="grav-poisson-probe-ratio"
                label="Probe Radius r / R"
                value={shellProbeRatio}
                min={0.1}
                max={2.2}
                step={0.05}
                unit="R"
                accentColor="#DC2626"
                onChange={setShellProbeRatio}
              />
            </>
          ) : (
            <div className="grid grid-cols-3 gap-1 p-1 bg-slate-100 rounded-lg" role="group" aria-label="Density structure model">
              {[
                { id: 'uniform-sphere' as const, label: 'Uniform' },
                { id: 'core-mantle' as const, label: 'Core+Mantle' },
                { id: 'polytrope-n1' as const, label: 'Poly n=1' },
              ].map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setSelfModel(m.id)}
                  className={`px-1.5 py-1.5 rounded-md text-[11px] font-semibold transition-colors ${
                    selfModel === m.id ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
          )}
          <ParamControl
            id="grav-field-mass"
            label="Total Mass M"
            value={planetMass_1e24}
            min={1}
            max={20}
            step={0.5}
            unit="×10²⁴ kg"
            accentColor="#2563EB"
            onChange={setPlanetMass_1e24}
          />
          <ParamControl
            id="grav-field-radius"
            label="Planet Radius R"
            value={planetRadiusKm}
            min={2000}
            max={12000}
            step={250}
            unit="km"
            accentColor="#059669"
            onChange={setPlanetRadiusKm}
          />
        </>
      )}
    </div>
  );

  const mathReadout = (
    <div className="space-y-3">
      {simConfig.id === 'grav-universal-field' && univSubMode === 'two-body' && (
        <>
          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="rounded-lg bg-slate-50 border border-slate-200 p-2.5">
              <div className="text-slate-500">Force F</div>
              <div className="font-mono font-bold text-slate-900 text-sm tabular-nums mt-0.5">
                {formatNum(univRes.forceN, 1)} N
              </div>
            </div>
            <div className="rounded-lg bg-slate-50 border border-slate-200 p-2.5">
              <div className="text-slate-500">Field g(r)</div>
              <div className="font-mono font-bold text-blue-700 text-sm tabular-nums mt-0.5">
                {formatNum(univRes.fieldAtM2MS2, 3)} m/s²
              </div>
            </div>
            <div className="rounded-lg bg-slate-50 border border-slate-200 p-2.5">
              <div className="text-slate-500">Circular Speed</div>
              <div className="font-mono font-bold text-emerald-700 text-sm tabular-nums mt-0.5">
                {formatNum(univRes.circularSpeedKmS, 2)} km/s
              </div>
            </div>
            <div className="rounded-lg bg-slate-50 border border-slate-200 p-2.5">
              <div className="text-slate-500">Escape Speed</div>
              <div className="font-mono font-bold text-slate-900 text-sm tabular-nums mt-0.5">
                {formatNum(univRes.escapeSpeedKmS, 2)} km/s
              </div>
            </div>
          </div>
          <div className="rounded-lg bg-blue-50/70 border border-blue-200 p-3 text-xs space-y-1.5">
            <div><MathBlock latex={`g = \\frac{GM_1}{r^2} = ${formatNum(univRes.fieldAtM2MS2, 2)}\\text{ m/s}^2`} displayMode={false} /></div>
            <div><MathBlock latex={`\\Phi = -\\frac{GM_1}{r} = ${formatNum(univRes.potentialAtM2JPerKg / 1e6, 2)}\\text{ MJ/kg}`} displayMode={false} /></div>
          </div>
        </>
      )}

      {simConfig.id === 'grav-universal-field' && univSubMode === 'potential-energy' && (
        <>
          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="rounded-lg bg-slate-50 border border-slate-200 p-2.5">
              <div className="text-slate-500">Potential Φ(r)</div>
              <div className="font-mono font-bold text-blue-700 text-sm tabular-nums mt-0.5">
                {formatNum(potRes.potentialMJPerKg, 2)} MJ/kg
              </div>
            </div>
            <div className="rounded-lg bg-slate-50 border border-slate-200 p-2.5">
              <div className="text-slate-500">Total Energy E</div>
              <div className={`font-mono font-bold text-sm tabular-nums mt-0.5 ${potRes.isBound ? 'text-emerald-700' : 'text-red-700'}`}>
                {formatNum(potRes.totalEnergyGJ, 2)} GJ
              </div>
            </div>
            <div className="rounded-lg bg-slate-50 border border-slate-200 p-2.5">
              <div className="text-slate-500">Kinetic Energy K</div>
              <div className="font-mono font-bold text-slate-900 text-sm tabular-nums mt-0.5">
                {formatNum(potRes.kineticEnergyGJ, 2)} GJ
              </div>
            </div>
            <div className="rounded-lg bg-slate-50 border border-slate-200 p-2.5">
              <div className="text-slate-500">Escape Speed v_esc</div>
              <div className="font-mono font-bold text-slate-900 text-sm tabular-nums mt-0.5">
                {formatNum(potRes.escapeSpeedKmS, 2)} km/s
              </div>
            </div>
          </div>
          <div className="rounded-lg bg-blue-50/70 border border-blue-200 p-3 text-xs space-y-1.5">
            <div><MathBlock latex={`U = ${formatNum(potRes.potentialEnergyGJ, 2)}\\text{ GJ}, \\quad K = ${formatNum(potRes.kineticEnergyGJ, 2)}\\text{ GJ}`} displayMode={false} /></div>
            <div><MathBlock latex={`E = K + U = ${formatNum(potRes.totalEnergyGJ, 2)}\\text{ GJ}`} displayMode={false} /></div>
          </div>
        </>
      )}

      {simConfig.id === 'grav-continuous-shapes' && (
        <>
          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="rounded-lg bg-slate-50 border border-slate-200 p-2.5">
              <div className="text-slate-500">Axial Field g</div>
              <div className="font-mono font-bold text-blue-700 text-sm tabular-nums mt-0.5">
                {contRes.fieldMS2.toExponential(2)} m/s²
              </div>
            </div>
            <div className="rounded-lg bg-slate-50 border border-slate-200 p-2.5">
              <div className="text-slate-500">Point Ratio g/g_pt</div>
              <div className="font-mono font-bold text-emerald-700 text-sm tabular-nums mt-0.5">
                {formatNum(contRes.ratioToPointMass, 3)}
              </div>
            </div>
            <div className="rounded-lg bg-slate-50 border border-slate-200 p-2.5">
              <div className="text-slate-500">Potential Φ</div>
              <div className="font-mono font-bold text-slate-900 text-sm tabular-nums mt-0.5">
                {contRes.potentialJPerKg.toExponential(2)} J/kg
              </div>
            </div>
            <div className="rounded-lg bg-slate-50 border border-slate-200 p-2.5">
              <div className="text-slate-500">Peak z (Ring)</div>
              <div className="font-mono font-bold text-slate-900 text-sm tabular-nums mt-0.5">
                {contShape === 'ring' ? `${formatNum(contRes.peakFieldDistanceM, 2)} m` : 'At origin / end'}
              </div>
            </div>
          </div>
          <div className="rounded-lg bg-blue-50/70 border border-blue-200 p-3 text-xs space-y-1.5">
            <div><MathBlock latex={`g = ${contRes.fieldMS2.toExponential(2)}\\text{ m/s}^2`} displayMode={false} /></div>
            <div><MathBlock latex={`g / g_{\\text{point}} = ${formatNum(contRes.ratioToPointMass, 3)}`} displayMode={false} /></div>
          </div>
        </>
      )}

      {simConfig.id === 'grav-shell-gauss' && (
        <>
          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="rounded-lg bg-slate-50 border border-slate-200 p-2.5">
              <div className="text-slate-500">Enclosed Mass</div>
              <div className="font-mono font-bold text-slate-900 text-sm tabular-nums mt-0.5">
                {formatNum(shellRes.enclosedMassFrac * 100, 1)}% M
              </div>
            </div>
            <div className="rounded-lg bg-slate-50 border border-slate-200 p-2.5">
              <div className="text-slate-500">Field g(r)</div>
              <div className="font-mono font-bold text-blue-700 text-sm tabular-nums mt-0.5">
                {formatNum(shellRes.fieldMS2, 2)} m/s²
              </div>
            </div>
            <div className="rounded-lg bg-slate-50 border border-slate-200 p-2.5">
              <div className="text-slate-500">Gauss Flux Φ_g</div>
              <div className="font-mono font-bold text-amber-700 text-sm tabular-nums mt-0.5">
                {formatNum(shellRes.gaussFlux_1e14, 1)}×10¹⁴
              </div>
            </div>
            <div className="rounded-lg bg-slate-50 border border-slate-200 p-2.5">
              <div className="text-slate-500">Potential Φ(r)</div>
              <div className="font-mono font-bold text-emerald-700 text-sm tabular-nums mt-0.5">
                {formatNum(shellRes.potentialMJPerKg, 2)} MJ/kg
              </div>
            </div>
          </div>
          <div className="rounded-lg bg-blue-50/70 border border-blue-200 p-3 text-xs space-y-1.5">
            <div><MathBlock latex={`\\oint \\mathbf{g}\\cdot d\\mathbf{A} = -4\\pi G M_{\\text{enc}}`} displayMode={false} /></div>
            <div><MathBlock latex={`M_{\\text{enc}} = ${formatNum(shellRes.enclosedMass_1e24Kg, 2)}\\times 10^{24}\\text{ kg}`} displayMode={false} /></div>
          </div>
        </>
      )}

      {simConfig.id === 'grav-poisson-binding' && fieldSubMode === 'poisson-laplace' && (
        <>
          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="rounded-lg bg-slate-50 border border-slate-200 p-2.5">
              <div className="text-slate-500">Local Density ρ</div>
              <div className="font-mono font-bold text-slate-900 text-sm tabular-nums mt-0.5">
                {formatNum(poisRes.densityKgM3, 0)} kg/m³
              </div>
            </div>
            <div className="rounded-lg bg-slate-50 border border-slate-200 p-2.5">
              <div className="text-slate-500">Laplacian ∇²Φ</div>
              <div className="font-mono font-bold text-amber-700 text-sm tabular-nums mt-0.5">
                {formatNum(poisRes.laplacianPhiS2, 3)}×10⁻⁶ s⁻²
              </div>
            </div>
            <div className="rounded-lg bg-slate-50 border border-slate-200 p-2.5">
              <div className="text-slate-500">Radial d²Φ/dr²</div>
              <div className="font-mono font-bold text-blue-700 text-sm tabular-nums mt-0.5">
                {formatNum(poisRes.radialSecondDerivS2, 3)}×10⁻⁶
              </div>
            </div>
            <div className="rounded-lg bg-slate-50 border border-slate-200 p-2.5">
              <div className="text-slate-500">Curvature (2/r)Φ&apos;</div>
              <div className="font-mono font-bold text-emerald-700 text-sm tabular-nums mt-0.5">
                {formatNum(poisRes.curvatureTermS2, 3)}×10⁻⁶
              </div>
            </div>
          </div>
          <div className="rounded-lg bg-blue-50/70 border border-blue-200 p-3 text-xs space-y-1.5">
            <div><MathBlock latex={`\\nabla^2 \\Phi = 4\\pi G \\rho = ${formatNum(poisRes.laplacianPhiS2, 3)}\\times 10^{-6}\\text{ s}^{-2}`} displayMode={false} /></div>
            <div><MathBlock latex={poisRes.isLaplaceVacuum ? `\\nabla^2 \\Phi = 0 \\;(\\text{Laplace vacuum})` : `\\text{Poisson interior curvature}`} displayMode={false} /></div>
          </div>
        </>
      )}

      {simConfig.id === 'grav-poisson-binding' && fieldSubMode === 'self-binding' && (
        <>
          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="rounded-lg bg-slate-50 border border-slate-200 p-2.5">
              <div className="text-slate-500">Self-Energy U_self</div>
              <div className="font-mono font-bold text-blue-700 text-sm tabular-nums mt-0.5">
                {formatNum(selfRes.selfEnergy_1e32J, 2)}×10³² J
              </div>
            </div>
            <div className="rounded-lg bg-slate-50 border border-slate-200 p-2.5">
              <div className="text-slate-500">Binding Energy E_b</div>
              <div className="font-mono font-bold text-emerald-700 text-sm tabular-nums mt-0.5">
                {formatNum(selfRes.bindingEnergy_1e32J, 2)}×10³² J
              </div>
            </div>
            <div className="rounded-lg bg-slate-50 border border-slate-200 p-2.5">
              <div className="text-slate-500">Factor k_g</div>
              <div className="font-mono font-bold text-slate-900 text-sm tabular-nums mt-0.5">
                {formatNum(selfRes.dimensionlessFactorKg, 3)}
              </div>
            </div>
            <div className="rounded-lg bg-slate-50 border border-slate-200 p-2.5">
              <div className="text-slate-500">Earth Ratio</div>
              <div className="font-mono font-bold text-slate-900 text-sm tabular-nums mt-0.5">
                {formatNum(selfRes.earthReferenceRatio, 2)}×
              </div>
            </div>
          </div>
          <div className="rounded-lg bg-blue-50/70 border border-blue-200 p-3 text-xs space-y-1.5">
            <div><MathBlock latex={`E_b = -U_{\\text{self}} = ${formatNum(selfRes.dimensionlessFactorKg, 3)}\\frac{GM^2}{R}`} displayMode={false} /></div>
            <div><MathBlock latex={`E_b = ${formatNum(selfRes.bindingEnergy_1e32J, 2)}\\times 10^{32}\\text{ J}`} displayMode={false} /></div>
          </div>
        </>
      )}
    </div>
  );

  return (
    <SimulationWorkspace
      config={simConfig}
      allSimulations={sims15}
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
        <GravitationCanvas
          mode={simConfig.id as GravitationCanvasMode}
          univSubMode={univSubMode}
          planetMass_1e24={planetMass_1e24}
          probeMassKg={probeMassKg}
          separationKm={separationKm}
          planetRadiusKm={planetRadiusKm}
          rRatio={rRatio}
          launchSpeedKmS={launchSpeedKmS}
          contShape={contShape}
          contMassExp={contMassExp}
          contSizeM={contSizeM}
          contDistM={contDistM}
          shellModel={shellModel}
          shellInnerFrac={shellInnerFrac}
          shellProbeRatio={shellProbeRatio}
          fieldSubMode={fieldSubMode}
          poissonModel={poissonModel}
          selfModel={selfModel}
          showGrid={displayOptions.showGrid}
          showAxisLabels={displayOptions.showAxisLabels}
          showLabels={displayOptions.showVectorLabels}
          showComponents={displayOptions.showComponents}
          zoom={displayOptions.zoom}
          ariaLabel={simConfig.title}
        />
      }
      rightCalculations={mathReadout}
      onNavigateTopic={onNavigateTopicTitle}
    />
  );
}
