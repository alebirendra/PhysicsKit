import { useState } from 'react';
import { SIMULATIONS, getSimulationById } from '../../content/registry';
import type { SimulationId } from '../../types/physics';
import {
  analyzeStressStrainCurve,
  type BucklingBoundaryCondition,
  type ElasticitySupportType,
  solveAxialAndPoisson,
  solveBeamBending,
  solveCylinderTorsion,
  solveEulerBuckling,
  solveShearAndBulk,
} from '../../services/physics/elasticityMath';
import { formatNum } from '../../services/physics/vectorMath';
import { MathBlock } from '../../components/equations/MathText';
import { ParamControl } from '../../components/simulation/ParamControl';
import {
  type DisplayOptionsState,
  SimulationWorkspace,
} from '../../components/simulation/SimulationWorkspace';
import { ElasticityCanvas, type ElasticityCanvasMode } from './ElasticityCanvas';

interface ElasticityLabProps {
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

export function ElasticityLab({
  activeSimId,
  onChangeSimId,
  onNavigateTopicTitle,
}: ElasticityLabProps) {
  const sims14 = SIMULATIONS.filter((s) => s.chapterId === 'elasticity');
  const simConfig =
    sims14.find((s) => s.id === activeSimId) ??
    getSimulationById('elasticity-stress-poisson') ??
    sims14[0];

  const [displayOptions, setDisplayOptions] = useState<DisplayOptionsState>(DEFAULT_DISPLAY);

  // Mode 1: Stress, Hooke's Law & Poisson
  const [stressSubMode, setStressSubMode] = useState<'tensile-poisson' | 'elastic-plastic-curve'>('tensile-poisson');
  const [axialForceKN, setAxialForceKN] = useState(40);
  const [barLengthM, setBarLengthM] = useState(2.0);
  const [barWidthMm, setBarWidthMm] = useState(20);
  const [youngsGPa, setYoungsGPa] = useState(200);
  const [poissonNu, setPoissonNu] = useState(0.3);
  const [curveStrainPct, setCurveStrainPct] = useState(0.8);
  const [yieldMPa, setYieldMPa] = useState(250);
  const [utsMPa, setUtsMPa] = useState(420);

  // Mode 2: Shear, Bulk & Moduli Links
  const [moduliSubMode, setModuliSubMode] = useState<'shear-bulk' | 'constants-sweep'>('shear-bulk');
  const [shearForceKN, setShearForceKN] = useState(20);
  const [shearAreaCm2, setShearAreaCm2] = useState(10);
  const [shearHeightCm, setShearHeightCm] = useState(5);
  const [pressureMPa, setPressureMPa] = useState(120);

  // Mode 3: Beam Bending & Cylinder Torsion
  const [structSubMode, setStructSubMode] = useState<'beam-bending' | 'cylinder-torsion'>('beam-bending');
  const [beamSupport, setBeamSupport] = useState<ElasticitySupportType>('simply-supported');
  const [beamSpanM, setBeamSpanM] = useState(4.0);
  const [beamLoadN, setBeamLoadN] = useState(1200);
  const [beamHeightCm, setBeamHeightCm] = useState(10);
  const [torqueNm, setTorqueNm] = useState(600);
  const [shaftRadiusMm, setShaftRadiusMm] = useState(20);
  const [shaftLengthM, setShaftLengthM] = useState(1.5);
  const [hollowInnerFrac, setHollowInnerFrac] = useState(0);

  // Mode 4: Euler Buckling
  const [bucklingBc, setBucklingBc] = useState<BucklingBoundaryCondition>('pinned-pinned');
  const [colLengthM, setColLengthM] = useState(2.0);
  const [colWidthMm, setColWidthMm] = useState(24);
  const [colLoadKN, setColLoadKN] = useState(18);

  const handleReset = () => {
    setDisplayOptions(DEFAULT_DISPLAY);
    if (simConfig.id === 'elasticity-stress-poisson') {
      setStressSubMode('tensile-poisson');
      setAxialForceKN(40);
      setBarLengthM(2.0);
      setBarWidthMm(20);
      setYoungsGPa(200);
      setPoissonNu(0.3);
      setCurveStrainPct(0.8);
      setYieldMPa(250);
      setUtsMPa(420);
    } else if (simConfig.id === 'elasticity-moduli-bulk') {
      setModuliSubMode('shear-bulk');
      setShearForceKN(20);
      setShearAreaCm2(10);
      setShearHeightCm(5);
      setPressureMPa(120);
      setYoungsGPa(130);
      setPoissonNu(0.3);
    } else if (simConfig.id === 'elasticity-beam-torsion') {
      setStructSubMode('beam-bending');
      setBeamSupport('simply-supported');
      setBeamSpanM(4.0);
      setBeamLoadN(1200);
      setBeamHeightCm(10);
      setYoungsGPa(12);
      setTorqueNm(600);
      setShaftRadiusMm(20);
      setShaftLengthM(1.5);
      setHollowInnerFrac(0);
    } else {
      setBucklingBc('pinned-pinned');
      setYoungsGPa(200);
      setColLengthM(2.0);
      setColWidthMm(24);
      setColLoadKN(18);
    }
  };

  const axialRes = solveAxialAndPoisson(axialForceKN, barLengthM, barWidthMm, barWidthMm, youngsGPa, poissonNu);
  const curveRes = analyzeStressStrainCurve(curveStrainPct, youngsGPa, yieldMPa, utsMPa);
  const shearBulkRes = solveShearAndBulk(shearForceKN, shearAreaCm2, shearHeightCm, youngsGPa, poissonNu, pressureMPa);
  const beamRes = solveBeamBending(beamSpanM, beamLoadN, 10, beamHeightCm, youngsGPa, beamSupport);
  const torsionRes = solveCylinderTorsion(torqueNm, shaftRadiusMm, shaftLengthM, 80, hollowInnerFrac);
  const buckleRes = solveEulerBuckling(youngsGPa, colWidthMm, colWidthMm, colLengthM, colLoadKN, bucklingBc);

  const controls = (
    <div className="space-y-4">
      {simConfig.id === 'elasticity-stress-poisson' && (
        <>
          <div className="grid grid-cols-2 gap-1 p-1 bg-slate-100 rounded-lg" role="group" aria-label="Stress lab sub-mode">
            <button
              type="button"
              onClick={() => setStressSubMode('tensile-poisson')}
              className={`py-1.5 rounded-md text-xs font-semibold transition-colors ${
                stressSubMode === 'tensile-poisson' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
              }`}
            >
              Tensile &amp; Poisson
            </button>
            <button
              type="button"
              onClick={() => setStressSubMode('elastic-plastic-curve')}
              className={`py-1.5 rounded-md text-xs font-semibold transition-colors ${
                stressSubMode === 'elastic-plastic-curve' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
              }`}
            >
              Elastic–Plastic Curve
            </button>
          </div>

          {stressSubMode === 'tensile-poisson' ? (
            <>
              <ParamControl id="el-force" label="Axial Force F" value={axialForceKN} min={5} max={120} step={5} unit="kN" accentColor="#DC2626" onChange={setAxialForceKN} />
              <ParamControl id="el-len" label="Bar Length L₀" value={barLengthM} min={0.5} max={4.0} step={0.1} unit="m" accentColor="#2563EB" onChange={setBarLengthM} />
              <ParamControl id="el-w" label="Square Width w₀" value={barWidthMm} min={10} max={50} step={2} unit="mm" accentColor="#475569" onChange={setBarWidthMm} />
              <ParamControl id="el-e" label="Young's Modulus E" value={youngsGPa} min={20} max={240} step={10} unit="GPa" accentColor="#059669" onChange={setYoungsGPa} />
              <ParamControl id="el-nu" label="Poisson's Ratio ν" value={poissonNu} min={0} max={0.49} step={0.01} unit="" accentColor="#0D9488" onChange={setPoissonNu} />
            </>
          ) : (
            <>
              <ParamControl id="el-strain" label="Applied Strain ε" value={curveStrainPct} min={0.02} max={3.8} step={0.05} unit="%" accentColor="#2563EB" onChange={setCurveStrainPct} />
              <ParamControl id="el-ec" label="Young's Modulus E" value={youngsGPa} min={50} max={250} step={10} unit="GPa" accentColor="#059669" onChange={setYoungsGPa} />
              <ParamControl id="el-sy" label="Yield Stress σ_y" value={yieldMPa} min={120} max={450} step={10} unit="MPa" accentColor="#D97706" onChange={setYieldMPa} />
              <ParamControl id="el-uts" label="Ultimate Stress UTS" value={utsMPa} min={Math.max(180, yieldMPa + 30)} max={650} step={10} unit="MPa" accentColor="#7C3AED" onChange={setUtsMPa} />
            </>
          )}
        </>
      )}

      {simConfig.id === 'elasticity-moduli-bulk' && (
        <>
          <div className="grid grid-cols-2 gap-1 p-1 bg-slate-100 rounded-lg" role="group" aria-label="Moduli sub-mode">
            <button
              type="button"
              onClick={() => setModuliSubMode('shear-bulk')}
              className={`py-1.5 rounded-md text-xs font-semibold transition-colors ${
                moduliSubMode === 'shear-bulk' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
              }`}
            >
              Shear &amp; Bulk
            </button>
            <button
              type="button"
              onClick={() => setModuliSubMode('constants-sweep')}
              className={`py-1.5 rounded-md text-xs font-semibold transition-colors ${
                moduliSubMode === 'constants-sweep' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
              }`}
            >
              Moduli Relations
            </button>
          </div>

          <ParamControl id="el-me" label="Young's Modulus E" value={youngsGPa} min={20} max={250} step={5} unit="GPa" accentColor="#2563EB" onChange={setYoungsGPa} />
          <ParamControl id="el-mnu" label="Poisson's Ratio ν" value={poissonNu} min={0} max={0.49} step={0.01} unit="" accentColor="#0D9488" onChange={setPoissonNu} />
          {moduliSubMode === 'shear-bulk' && (
            <>
              <ParamControl id="el-sf" label="Shear Force F_∥" value={shearForceKN} min={5} max={80} step={5} unit="kN" accentColor="#D97706" onChange={setShearForceKN} />
              <ParamControl id="el-sa" label="Shear Area A" value={shearAreaCm2} min={4} max={40} step={2} unit="cm²" accentColor="#475569" onChange={setShearAreaCm2} />
              <ParamControl id="el-sh" label="Block Height h" value={shearHeightCm} min={2} max={15} step={1} unit="cm" accentColor="#059669" onChange={setShearHeightCm} />
              <ParamControl id="el-pr" label="Pressure ΔP" value={pressureMPa} min={20} max={500} step={20} unit="MPa" accentColor="#DC2626" onChange={setPressureMPa} />
            </>
          )}
        </>
      )}

      {simConfig.id === 'elasticity-beam-torsion' && (
        <>
          <div className="grid grid-cols-2 gap-1 p-1 bg-slate-100 rounded-lg" role="group" aria-label="Bending vs torsion mode">
            <button
              type="button"
              onClick={() => {
                setStructSubMode('beam-bending');
                if (youngsGPa > 100) setYoungsGPa(12);
              }}
              className={`py-1.5 rounded-md text-xs font-semibold transition-colors ${
                structSubMode === 'beam-bending' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
              }`}
            >
              Beam Bending
            </button>
            <button
              type="button"
              onClick={() => setStructSubMode('cylinder-torsion')}
              className={`py-1.5 rounded-md text-xs font-semibold transition-colors ${
                structSubMode === 'cylinder-torsion' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
              }`}
            >
              Cylinder Torsion
            </button>
          </div>

          {structSubMode === 'beam-bending' ? (
            <>
              <div className="grid grid-cols-2 gap-1 p-1 bg-slate-100 rounded-lg" role="group" aria-label="Beam support type">
                <button
                  type="button"
                  onClick={() => setBeamSupport('simply-supported')}
                  className={`py-1 rounded text-[11px] font-semibold ${
                    beamSupport === 'simply-supported' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
                  }`}
                >
                  Simply Supported
                </button>
                <button
                  type="button"
                  onClick={() => setBeamSupport('cantilever')}
                  className={`py-1 rounded text-[11px] font-semibold ${
                    beamSupport === 'cantilever' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
                  }`}
                >
                  Cantilever
                </button>
              </div>
              <ParamControl id="el-bl" label="Span Length L" value={beamSpanM} min={1.0} max={8.0} step={0.2} unit="m" accentColor="#2563EB" onChange={setBeamSpanM} />
              <ParamControl id="el-bp" label="Point Load P" value={beamLoadN} min={200} max={4000} step={100} unit="N" accentColor="#DC2626" onChange={setBeamLoadN} />
              <ParamControl id="el-bh" label="Section Height h" value={beamHeightCm} min={5} max={24} step={1} unit="cm" accentColor="#059669" onChange={setBeamHeightCm} />
              <ParamControl id="el-be" label="Modulus E" value={youngsGPa} min={8} max={210} step={2} unit="GPa" accentColor="#475569" onChange={setYoungsGPa} />
            </>
          ) : (
            <>
              <ParamControl id="el-tor" label="Applied Torque T" value={torqueNm} min={100} max={2000} step={50} unit="N·m" accentColor="#059669" onChange={setTorqueNm} />
              <ParamControl id="el-rad" label="Outer Radius R" value={shaftRadiusMm} min={10} max={45} step={1} unit="mm" accentColor="#2563EB" onChange={setShaftRadiusMm} />
              <ParamControl id="el-slen" label="Shaft Length L" value={shaftLengthM} min={0.5} max={3.5} step={0.1} unit="m" accentColor="#475569" onChange={setShaftLengthM} />
              <ParamControl id="el-hol" label="Hollow Ratio r_i/R" value={hollowInnerFrac} min={0} max={0.8} step={0.05} unit="" accentColor="#DC2626" onChange={setHollowInnerFrac} />
            </>
          )}
        </>
      )}

      {simConfig.id === 'elasticity-buckling' && (
        <>
          <div className="grid grid-cols-2 gap-1 p-1 bg-slate-100 rounded-lg" role="group" aria-label="Column boundary condition">
            {[
              { id: 'pinned-pinned' as const, label: 'Pinned–Pinned (K=1)' },
              { id: 'fixed-free' as const, label: 'Fixed–Free (K=2)' },
              { id: 'fixed-pinned' as const, label: 'Fixed–Pinned (K=.7)' },
              { id: 'fixed-fixed' as const, label: 'Fixed–Fixed (K=.5)' },
            ].map((bc) => (
              <button
                key={bc.id}
                type="button"
                onClick={() => setBucklingBc(bc.id)}
                className={`py-1 rounded text-[11px] font-semibold ${
                  bucklingBc === bc.id ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
                }`}
              >
                {bc.label}
              </button>
            ))}
          </div>
          <ParamControl id="el-cl" label="Column Length L" value={colLengthM} min={0.8} max={3.8} step={0.1} unit="m" accentColor="#2563EB" onChange={setColLengthM} />
          <ParamControl id="el-cw" label="Section Width b" value={colWidthMm} min={12} max={44} step={2} unit="mm" accentColor="#059669" onChange={setColWidthMm} />
          <ParamControl id="el-cp" label="Axial Load P" value={colLoadKN} min={2} max={120} step={2} unit="kN" accentColor="#DC2626" onChange={setColLoadKN} />
          <ParamControl id="el-ce" label="Young's Modulus E" value={youngsGPa} min={50} max={240} step={10} unit="GPa" accentColor="#475569" onChange={setYoungsGPa} />
        </>
      )}
    </div>
  );

  const mathReadout = (
    <div className="space-y-3">
      {simConfig.id === 'elasticity-stress-poisson' && stressSubMode === 'tensile-poisson' && (
        <>
          <div className="grid grid-cols-2 gap-2.5 text-xs">
            <div className="rounded-lg bg-slate-50 border border-slate-200 p-2.5">
              <div className="text-slate-500">Normal Stress σ</div>
              <div className="font-mono font-bold text-slate-900 text-sm tabular-nums mt-0.5">
                {formatNum(axialRes.normalStressMPa, 2)} MPa
              </div>
            </div>
            <div className="rounded-lg bg-slate-50 border border-slate-200 p-2.5">
              <div className="text-slate-500">Elongation ΔL</div>
              <div className="font-mono font-bold text-blue-700 text-sm tabular-nums mt-0.5">
                {formatNum(axialRes.deltaLMm, 3)} mm
              </div>
            </div>
            <div className="rounded-lg bg-slate-50 border border-slate-200 p-2.5">
              <div className="text-slate-500">Lateral Shift Δw</div>
              <div className="font-mono font-bold text-teal-700 text-sm tabular-nums mt-0.5">
                {formatNum(axialRes.deltaWMm, 4)} mm
              </div>
            </div>
            <div className="rounded-lg bg-slate-50 border border-slate-200 p-2.5">
              <div className="text-slate-500">Strain Energy U</div>
              <div className="font-mono font-bold text-emerald-700 text-sm tabular-nums mt-0.5">
                {formatNum(axialRes.strainEnergyJ, 2)} J
              </div>
            </div>
          </div>
          <div className="rounded-lg bg-blue-50/70 border border-blue-200 p-3 text-xs space-y-1.5">
            <div><MathBlock latex={`\\sigma = \\frac{F}{A} = ${formatNum(axialRes.normalStressMPa, 1)}\\text{ MPa}`} displayMode={false} /></div>
            <div><MathBlock latex={`\\varepsilon_{\\parallel} = ${formatNum(axialRes.longitudinalStrain * 1e4, 2)}\\times 10^{-4}`} displayMode={false} /></div>
            <div><MathBlock latex={`u = \\tfrac{1}{2}\\sigma\\varepsilon_{\\parallel} = ${formatNum(axialRes.energyDensityKJm3, 2)}\\text{ kJ/m}^3`} displayMode={false} /></div>
          </div>
        </>
      )}

      {simConfig.id === 'elasticity-stress-poisson' && stressSubMode === 'elastic-plastic-curve' && (
        <>
          <div className="grid grid-cols-2 gap-2.5 text-xs">
            <div className="rounded-lg bg-slate-50 border border-slate-200 p-2.5">
              <div className="text-slate-500">Flow Stress σ</div>
              <div className="font-mono font-bold text-slate-900 text-sm tabular-nums mt-0.5">
                {formatNum(curveRes.stressMPa, 1)} MPa
              </div>
            </div>
            <div className="rounded-lg bg-slate-50 border border-slate-200 p-2.5">
              <div className="text-slate-500">Plastic Set ε_pl</div>
              <div className="font-mono font-bold text-red-700 text-sm tabular-nums mt-0.5">
                {formatNum(curveRes.plasticStrainPct, 3)} %
              </div>
            </div>
            <div className="rounded-lg bg-slate-50 border border-slate-200 p-2.5">
              <div className="text-slate-500">Elastic Recovery</div>
              <div className="font-mono font-bold text-emerald-700 text-sm tabular-nums mt-0.5">
                {formatNum(curveRes.elasticStrainPct, 3)} %
              </div>
            </div>
            <div className="rounded-lg bg-slate-50 border border-slate-200 p-2.5">
              <div className="text-slate-500">Resilience u_r</div>
              <div className="font-mono font-bold text-blue-700 text-sm tabular-nums mt-0.5">
                {formatNum(curveRes.modulusResilienceKJm3, 1)} kJ/m³
              </div>
            </div>
          </div>
          <div className="rounded-lg bg-blue-50/70 border border-blue-200 p-3 text-xs space-y-1.5">
            <div><MathBlock latex={`\\varepsilon_{\\text{total}} = \\varepsilon_{\\text{el}} + \\varepsilon_{\\text{pl}} = ${formatNum(curveRes.strainPct, 2)}\\%`} displayMode={false} /></div>
            <div><MathBlock latex={`u_r = \\frac{\\sigma_y^2}{2E} = ${formatNum(curveRes.modulusResilienceKJm3, 1)}\\text{ kJ/m}^3`} displayMode={false} /></div>
          </div>
        </>
      )}

      {simConfig.id === 'elasticity-moduli-bulk' && (
        <>
          <div className="grid grid-cols-2 gap-2.5 text-xs">
            <div className="rounded-lg bg-slate-50 border border-slate-200 p-2.5">
              <div className="text-slate-500">Shear Modulus G</div>
              <div className="font-mono font-bold text-blue-700 text-sm tabular-nums mt-0.5">
                {formatNum(shearBulkRes.constants.shearGPa, 2)} GPa
              </div>
            </div>
            <div className="rounded-lg bg-slate-50 border border-slate-200 p-2.5">
              <div className="text-slate-500">Bulk Modulus K</div>
              <div className="font-mono font-bold text-red-700 text-sm tabular-nums mt-0.5">
                {formatNum(shearBulkRes.constants.bulkGPa, 1)} GPa
              </div>
            </div>
            <div className="rounded-lg bg-slate-50 border border-slate-200 p-2.5">
              <div className="text-slate-500">Shear Shift Δx</div>
              <div className="font-mono font-bold text-amber-700 text-sm tabular-nums mt-0.5">
                {formatNum(shearBulkRes.lateralShiftMm, 3)} mm
              </div>
            </div>
            <div className="rounded-lg bg-slate-50 border border-slate-200 p-2.5">
              <div className="text-slate-500">Volume Strain ΔV/V</div>
              <div className="font-mono font-bold text-slate-900 text-sm tabular-nums mt-0.5">
                {formatNum(shearBulkRes.volumeChangePct, 3)} %
              </div>
            </div>
          </div>
          <div className="rounded-lg bg-blue-50/70 border border-blue-200 p-3 text-xs space-y-1.5">
            <div><MathBlock latex={`G = \\frac{E}{2(1+\\nu)} = ${formatNum(shearBulkRes.constants.shearGPa, 2)}\\text{ GPa}`} displayMode={false} /></div>
            <div><MathBlock latex={`K = \\frac{E}{3(1-2\\nu)} = ${formatNum(shearBulkRes.constants.bulkGPa, 1)}\\text{ GPa}`} displayMode={false} /></div>
            <div><MathBlock latex={`\\frac{9}{E} = \\frac{3}{G} + \\frac{1}{K}`} displayMode={false} /></div>
          </div>
        </>
      )}

      {simConfig.id === 'elasticity-beam-torsion' && structSubMode === 'beam-bending' && (
        <>
          <div className="grid grid-cols-2 gap-2.5 text-xs">
            <div className="rounded-lg bg-slate-50 border border-slate-200 p-2.5">
              <div className="text-slate-500">Max Moment M</div>
              <div className="font-mono font-bold text-slate-900 text-sm tabular-nums mt-0.5">
                {formatNum(beamRes.maxMomentNm, 0)} N·m
              </div>
            </div>
            <div className="rounded-lg bg-slate-50 border border-slate-200 p-2.5">
              <div className="text-slate-500">Peak Stress σ_max</div>
              <div className="font-mono font-bold text-red-700 text-sm tabular-nums mt-0.5">
                {formatNum(beamRes.maxBendingStressMPa, 2)} MPa
              </div>
            </div>
            <div className="rounded-lg bg-slate-50 border border-slate-200 p-2.5">
              <div className="text-slate-500">Max Deflection δ</div>
              <div className="font-mono font-bold text-blue-700 text-sm tabular-nums mt-0.5">
                {formatNum(beamRes.maxDeflectionMm, 2)} mm
              </div>
            </div>
            <div className="rounded-lg bg-slate-50 border border-slate-200 p-2.5">
              <div className="text-slate-500">Second Moment I</div>
              <div className="font-mono font-bold text-emerald-700 text-sm tabular-nums mt-0.5">
                {formatNum(beamRes.secondMomentI * 1e6, 2)} cm⁴
              </div>
            </div>
          </div>
          <div className="rounded-lg bg-blue-50/70 border border-blue-200 p-3 text-xs space-y-1.5">
            <div><MathBlock latex={`\\sigma_{\\max} = \\frac{M_{\\max} c}{I} = ${formatNum(beamRes.maxBendingStressMPa, 2)}\\text{ MPa}`} displayMode={false} /></div>
            <div>
              <MathBlock
                latex={
                  beamSupport === 'simply-supported'
                    ? `\\delta_{\\max} = \\frac{P L^3}{48 E I} = ${formatNum(beamRes.maxDeflectionMm, 2)}\\text{ mm}`
                    : `\\delta_{\\max} = \\frac{P L^3}{3 E I} = ${formatNum(beamRes.maxDeflectionMm, 2)}\\text{ mm}`
                }
                displayMode={false}
              />
            </div>
          </div>
        </>
      )}

      {simConfig.id === 'elasticity-beam-torsion' && structSubMode === 'cylinder-torsion' && (
        <>
          <div className="grid grid-cols-2 gap-2.5 text-xs">
            <div className="rounded-lg bg-slate-50 border border-slate-200 p-2.5">
              <div className="text-slate-500">Twist Angle φ</div>
              <div className="font-mono font-bold text-red-700 text-sm tabular-nums mt-0.5">
                {formatNum(torsionRes.twistDeg, 2)}°
              </div>
            </div>
            <div className="rounded-lg bg-slate-50 border border-slate-200 p-2.5">
              <div className="text-slate-500">Surface Stress τ_max</div>
              <div className="font-mono font-bold text-slate-900 text-sm tabular-nums mt-0.5">
                {formatNum(torsionRes.maxShearStressMPa, 2)} MPa
              </div>
            </div>
            <div className="rounded-lg bg-slate-50 border border-slate-200 p-2.5">
              <div className="text-slate-500">Polar Moment J</div>
              <div className="font-mono font-bold text-blue-700 text-sm tabular-nums mt-0.5">
                {formatNum(torsionRes.polarMomentJ * 1e6, 2)}×10⁻⁶ m⁴
              </div>
            </div>
            <div className="rounded-lg bg-slate-50 border border-slate-200 p-2.5">
              <div className="text-slate-500">Twist Energy U</div>
              <div className="font-mono font-bold text-emerald-700 text-sm tabular-nums mt-0.5">
                {formatNum(torsionRes.torsionalEnergyJ, 2)} J
              </div>
            </div>
          </div>
          <div className="rounded-lg bg-blue-50/70 border border-blue-200 p-3 text-xs space-y-1.5">
            <div><MathBlock latex={`\\phi = \\frac{T L}{G J} = ${formatNum(torsionRes.twistRad * 1000, 2)}\\text{ mrad}`} displayMode={false} /></div>
            <div><MathBlock latex={`\\tau_{\\max} = \\frac{T R}{J} = ${formatNum(torsionRes.maxShearStressMPa, 2)}\\text{ MPa}`} displayMode={false} /></div>
          </div>
        </>
      )}

      {simConfig.id === 'elasticity-buckling' && (
        <>
          <div className="grid grid-cols-2 gap-2.5 text-xs">
            <div className="rounded-lg bg-slate-50 border border-slate-200 p-2.5">
              <div className="text-slate-500">Euler Load P_cr</div>
              <div className="font-mono font-bold text-blue-700 text-sm tabular-nums mt-0.5">
                {formatNum(buckleRes.criticalLoadKN, 2)} kN
              </div>
            </div>
            <div className="rounded-lg bg-slate-50 border border-slate-200 p-2.5">
              <div className="text-slate-500">Safety Factor</div>
              <div className={`font-mono font-bold text-sm tabular-nums mt-0.5 ${buckleRes.isBuckled ? 'text-red-700' : 'text-emerald-700'}`}>
                {formatNum(buckleRes.safetyFactor, 2)}×
              </div>
            </div>
            <div className="rounded-lg bg-slate-50 border border-slate-200 p-2.5">
              <div className="text-slate-500">Slenderness KL/r_g</div>
              <div className="font-mono font-bold text-slate-900 text-sm tabular-nums mt-0.5">
                {formatNum(buckleRes.slendernessRatio, 1)}
              </div>
            </div>
            <div className="rounded-lg bg-slate-50 border border-slate-200 p-2.5">
              <div className="text-slate-500">Critical Stress σ_cr</div>
              <div className="font-mono font-bold text-slate-900 text-sm tabular-nums mt-0.5">
                {formatNum(buckleRes.criticalStressMPa, 1)} MPa
              </div>
            </div>
          </div>
          <div className="rounded-lg bg-blue-50/70 border border-blue-200 p-3 text-xs space-y-1.5">
            <div><MathBlock latex={`P_{\\text{cr}} = \\frac{\\pi^2 E I_{\\min}}{(K L)^2} = ${formatNum(buckleRes.criticalLoadKN, 2)}\\text{ kN}`} displayMode={false} /></div>
            <div><MathBlock latex={`K = ${formatNum(buckleRes.effectiveLengthFactor, 1)}, \\quad \\frac{P}{P_{\\text{cr}}} = ${formatNum(buckleRes.loadRatio, 2)}`} displayMode={false} /></div>
          </div>
        </>
      )}
    </div>
  );

  return (
    <SimulationWorkspace
      config={simConfig}
      allSimulations={sims14}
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
        <ElasticityCanvas
          mode={simConfig.id as ElasticityCanvasMode}
          stressSubMode={stressSubMode}
          axialForceKN={axialForceKN}
          barLengthM={barLengthM}
          barWidthMm={barWidthMm}
          youngsGPa={youngsGPa}
          poissonNu={poissonNu}
          curveStrainPct={curveStrainPct}
          yieldMPa={yieldMPa}
          utsMPa={utsMPa}
          moduliSubMode={moduliSubMode}
          shearForceKN={shearForceKN}
          shearAreaCm2={shearAreaCm2}
          shearHeightCm={shearHeightCm}
          pressureMPa={pressureMPa}
          structSubMode={structSubMode}
          beamSupport={beamSupport}
          beamSpanM={beamSpanM}
          beamLoadN={beamLoadN}
          beamHeightCm={beamHeightCm}
          torqueNm={torqueNm}
          shaftRadiusMm={shaftRadiusMm}
          shaftLengthM={shaftLengthM}
          hollowInnerFrac={hollowInnerFrac}
          bucklingBc={bucklingBc}
          colLengthM={colLengthM}
          colWidthMm={colWidthMm}
          colLoadKN={colLoadKN}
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
