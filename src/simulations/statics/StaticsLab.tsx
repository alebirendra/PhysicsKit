import { useState } from 'react';
import { SIMULATIONS, getSimulationById } from '../../content/registry';
import type { SimulationId } from '../../types/physics';
import {
  analyzeBlockStability,
  computeNonUniformGravityCg,
  computePlateWithCutoutCentroid,
  evaluateCoupleAndMoment,
  solveConcurrentCables,
  solveLeaningLadder,
  solveSimplySupportedBeam,
  solveSymmetricTriangularTruss,
} from '../../services/physics/staticsMath';
import { formatNum } from '../../services/physics/vectorMath';
import { MathBlock } from '../../components/equations/MathText';
import { ParamControl } from '../../components/simulation/ParamControl';
import {
  type DisplayOptionsState,
  SimulationWorkspace,
} from '../../components/simulation/SimulationWorkspace';
import { StaticsCanvas, type StaticsCanvasMode } from './StaticsCanvas';

interface StaticsLabProps {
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

export function StaticsLab({
  activeSimId,
  onChangeSimId,
  onNavigateTopicTitle,
}: StaticsLabProps) {
  const sims13 = SIMULATIONS.filter((s) => s.chapterId === 'statics');
  const simConfig =
    sims13.find((s) => s.id === activeSimId) ??
    getSimulationById('statics-concurrent-couples') ??
    sims13[0];

  const [displayOptions, setDisplayOptions] = useState<DisplayOptionsState>(DEFAULT_DISPLAY);

  // Mode 1: Concurrent Cables & Moments/Couples
  const [concSubMode, setConcSubMode] = useState<'concurrent-cables' | 'moments-couples'>('concurrent-cables');
  const [cableMass, setCableMass] = useState(12);
  const [alphaDeg, setAlphaDeg] = useState(37);
  const [betaDeg, setBetaDeg] = useState(53);
  const [coupleForce, setCoupleForce] = useState(50);
  const [coupleSep, setCoupleSep] = useState(2.0);
  const [coupleAngleDeg, setCoupleAngleDeg] = useState(90);
  const [pivotX, setPivotX] = useState(1.2);
  const [pivotY, setPivotY] = useState(-0.8);
  const [secondForceScale, setSecondForceScale] = useState(1.0);

  // Mode 2: Centroid Cutout & Non-Uniform Gravity CG
  const [centSubMode, setCentSubMode] = useState<'composite-cutout' | 'nonuniform-gravity'>('composite-cutout');
  const [plateW, setPlateW] = useState(4.0);
  const [plateH, setPlateH] = useState(2.4);
  const [holeR, setHoleR] = useState(0.55);
  const [holeCx, setHoleCx] = useState(3.0);
  const [holeCy, setHoleCy] = useState(1.2);
  const [mastHeight, setMastHeight] = useState(20);
  const [gravityGrad, setGravityGrad] = useState(0.025);

  // Mode 3: Ladder & Beam
  const [ladSubMode, setLadSubMode] = useState<'leaning-ladder' | 'loaded-beam'>('leaning-ladder');
  const [ladderMass, setLadderMass] = useState(20);
  const [climberMass, setClimberMass] = useState(75);
  const [climberFrac, setClimberFrac] = useState(0.55);
  const [ladderAngleDeg, setLadderAngleDeg] = useState(52);
  const [ladderMu, setLadderMu] = useState(0.55);
  const [beamSpan, setBeamSpan] = useState(10);
  const [beamPointLoad, setBeamPointLoad] = useState(600);
  const [beamPointX, setBeamPointX] = useState(7);
  const [beamDistLoad, setBeamDistLoad] = useState(40);

  // Mode 4: Truss & Block Stability
  const [trussSubMode, setTrussSubMode] = useState<'method-of-joints' | 'block-stability'>('method-of-joints');
  const [trussSpan, setTrussSpan] = useState(8);
  const [trussHeight, setTrussHeight] = useState(3);
  const [trussApexLoad, setTrussApexLoad] = useState(600);
  const [trussBottomLoad, setTrussBottomLoad] = useState(0);
  const [trussWindLoad, setTrussWindLoad] = useState(0);
  const [blockW, setBlockW] = useState(0.8);
  const [blockH, setBlockH] = useState(1.8);
  const [blockSlopeDeg, setBlockSlopeDeg] = useState(22);
  const [blockMu, setBlockMu] = useState(0.55);

  const handleReset = () => {
    setDisplayOptions(DEFAULT_DISPLAY);
    if (simConfig.id === 'statics-concurrent-couples') {
      setConcSubMode('concurrent-cables');
      setCableMass(12);
      setAlphaDeg(37);
      setBetaDeg(53);
      setCoupleForce(50);
      setCoupleSep(2.0);
      setCoupleAngleDeg(90);
      setPivotX(1.2);
      setPivotY(-0.8);
      setSecondForceScale(1.0);
    } else if (simConfig.id === 'statics-centroid-gravity') {
      setCentSubMode('composite-cutout');
      setPlateW(4.0);
      setPlateH(2.4);
      setHoleR(0.55);
      setHoleCx(3.0);
      setHoleCy(1.2);
      setMastHeight(20);
      setGravityGrad(0.025);
    } else if (simConfig.id === 'statics-ladder-beam') {
      setLadSubMode('leaning-ladder');
      setLadderMass(20);
      setClimberMass(75);
      setClimberFrac(0.55);
      setLadderAngleDeg(52);
      setLadderMu(0.55);
      setBeamSpan(10);
      setBeamPointLoad(600);
      setBeamPointX(7);
      setBeamDistLoad(40);
    } else {
      setTrussSubMode('method-of-joints');
      setTrussSpan(8);
      setTrussHeight(3);
      setTrussApexLoad(600);
      setTrussBottomLoad(0);
      setTrussWindLoad(0);
      setBlockW(0.8);
      setBlockH(1.8);
      setBlockSlopeDeg(22);
      setBlockMu(0.55);
    }
  };

  const cables = solveConcurrentCables(cableMass, alphaDeg, betaDeg);
  const couple = evaluateCoupleAndMoment(coupleForce, coupleSep, coupleAngleDeg, pivotX, pivotY, secondForceScale);
  const centroid = computePlateWithCutoutCentroid(plateW, plateH, holeR, holeCx, holeCy);
  const cgGrad = computeNonUniformGravityCg(mastHeight, 100, gravityGrad);
  const ladder = solveLeaningLadder(ladderMass, climberMass, climberFrac, ladderAngleDeg, ladderMu, 0);
  const beam = solveSimplySupportedBeam(beamSpan, beamPointLoad, beamPointX, beamDistLoad);
  const truss = solveSymmetricTriangularTruss(trussSpan, trussHeight, trussBottomLoad, trussApexLoad, trussWindLoad);
  const stab = analyzeBlockStability(blockW, blockH, blockSlopeDeg, blockMu);

  const controls = (
    <div className="space-y-4">
      {simConfig.id === 'statics-concurrent-couples' && (
        <>
          <div className="grid grid-cols-2 gap-1 p-1 bg-slate-100 rounded-lg" role="group" aria-label="Equilibrium sub-mode">
            <button
              type="button"
              onClick={() => setConcSubMode('concurrent-cables')}
              className={`py-1.5 rounded-md text-xs font-semibold transition-colors ${
                concSubMode === 'concurrent-cables' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
              }`}
            >
              Concurrent Cables
            </button>
            <button
              type="button"
              onClick={() => setConcSubMode('moments-couples')}
              className={`py-1.5 rounded-md text-xs font-semibold transition-colors ${
                concSubMode === 'moments-couples' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
              }`}
            >
              Moments &amp; Couples
            </button>
          </div>

          {concSubMode === 'concurrent-cables' ? (
            <>
              <ParamControl id="st-mass" label="Hanging Mass m" value={cableMass} min={2} max={40} step={1} unit="kg" accentColor="#DC2626" onChange={setCableMass} />
              <ParamControl id="st-alpha" label="Left Angle α" value={alphaDeg} min={15} max={80} step={1} unit="°" accentColor="#2563EB" onChange={setAlphaDeg} />
              <ParamControl id="st-beta" label="Right Angle β" value={betaDeg} min={15} max={80} step={1} unit="°" accentColor="#059669" onChange={setBetaDeg} />
            </>
          ) : (
            <>
              <ParamControl id="st-cf" label="Force Magnitude F" value={coupleForce} min={10} max={100} step={5} unit="N" accentColor="#2563EB" onChange={setCoupleForce} />
              <ParamControl id="st-cd" label="Bar Separation d" value={coupleSep} min={0.5} max={3.5} step={0.1} unit="m" accentColor="#059669" onChange={setCoupleSep} />
              <ParamControl id="st-ca" label="Force Angle θ" value={coupleAngleDeg} min={15} max={165} step={5} unit="°" accentColor="#D97706" onChange={setCoupleAngleDeg} />
              <ParamControl id="st-px" label="Pivot Offset x_P" value={pivotX} min={-2.5} max={2.5} step={0.2} unit="m" accentColor="#475569" onChange={setPivotX} />
              <ParamControl id="st-sc" label="Opposite Ratio s" value={secondForceScale} min={0.5} max={1.5} step={0.1} unit="×" accentColor="#DC2626" onChange={setSecondForceScale} />
            </>
          )}
        </>
      )}

      {simConfig.id === 'statics-centroid-gravity' && (
        <>
          <div className="grid grid-cols-2 gap-1 p-1 bg-slate-100 rounded-lg" role="group" aria-label="Centroid vs CG mode">
            <button
              type="button"
              onClick={() => setCentSubMode('composite-cutout')}
              className={`py-1.5 rounded-md text-xs font-semibold transition-colors ${
                centSubMode === 'composite-cutout' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
              }`}
            >
              Centroid Cutout
            </button>
            <button
              type="button"
              onClick={() => setCentSubMode('nonuniform-gravity')}
              className={`py-1.5 rounded-md text-xs font-semibold transition-colors ${
                centSubMode === 'nonuniform-gravity' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
              }`}
            >
              Gravity Gradient
            </button>
          </div>

          {centSubMode === 'composite-cutout' ? (
            <>
              <ParamControl id="st-pw" label="Plate Width W" value={plateW} min={2} max={6} step={0.2} unit="m" accentColor="#2563EB" onChange={setPlateW} />
              <ParamControl id="st-ph" label="Plate Height H" value={plateH} min={1.6} max={4} step={0.2} unit="m" accentColor="#059669" onChange={setPlateH} />
              <ParamControl id="st-hr" label="Hole Radius r" value={holeR} min={0.1} max={0.9} step={0.05} unit="m" accentColor="#DC2626" onChange={setHoleR} />
              <ParamControl id="st-hx" label="Hole Center x_h" value={holeCx} min={0.6} max={5.2} step={0.1} unit="m" accentColor="#D97706" onChange={setHoleCx} />
              <ParamControl id="st-hy" label="Hole Center y_h" value={holeCy} min={0.5} max={3.2} step={0.1} unit="m" accentColor="#475569" onChange={setHoleCy} />
            </>
          ) : (
            <>
              <ParamControl id="st-mh" label="Tower Height H" value={mastHeight} min={5} max={40} step={1} unit="m" accentColor="#2563EB" onChange={setMastHeight} />
              <ParamControl id="st-gg" label="Field Decay α" value={gravityGrad} min={0} max={0.035} step={0.002} unit="/m" accentColor="#DC2626" onChange={setGravityGrad} />
            </>
          )}
        </>
      )}

      {simConfig.id === 'statics-ladder-beam' && (
        <>
          <div className="grid grid-cols-2 gap-1 p-1 bg-slate-100 rounded-lg" role="group" aria-label="Ladder vs Beam mode">
            <button
              type="button"
              onClick={() => setLadSubMode('leaning-ladder')}
              className={`py-1.5 rounded-md text-xs font-semibold transition-colors ${
                ladSubMode === 'leaning-ladder' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
              }`}
            >
              Leaning Ladder
            </button>
            <button
              type="button"
              onClick={() => setLadSubMode('loaded-beam')}
              className={`py-1.5 rounded-md text-xs font-semibold transition-colors ${
                ladSubMode === 'loaded-beam' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
              }`}
            >
              Loaded Beam
            </button>
          </div>

          {ladSubMode === 'leaning-ladder' ? (
            <>
              <ParamControl id="st-lm" label="Ladder Mass m_L" value={ladderMass} min={5} max={50} step={1} unit="kg" accentColor="#2563EB" onChange={setLadderMass} />
              <ParamControl id="st-cm" label="Climber Mass m_c" value={climberMass} min={0} max={120} step={5} unit="kg" accentColor="#D97706" onChange={setClimberMass} />
              <ParamControl id="st-cf2" label="Climb Fraction s" value={climberFrac} min={0} max={1} step={0.05} unit="" accentColor="#059669" onChange={setClimberFrac} />
              <ParamControl id="st-la" label="Tilt Angle θ" value={ladderAngleDeg} min={25} max={80} step={1} unit="°" accentColor="#2563EB" onChange={setLadderAngleDeg} />
              <ParamControl id="st-lmu" label="Floor Friction μ_s" value={ladderMu} min={0.15} max={1.0} step={0.05} unit="" accentColor="#DC2626" onChange={setLadderMu} />
            </>
          ) : (
            <>
              <ParamControl id="st-bs" label="Beam Span L" value={beamSpan} min={4} max={16} step={1} unit="m" accentColor="#2563EB" onChange={setBeamSpan} />
              <ParamControl id="st-bp" label="Point Load P" value={beamPointLoad} min={0} max={1200} step={50} unit="N" accentColor="#DC2626" onChange={setBeamPointLoad} />
              <ParamControl id="st-bx" label="Load Position a" value={beamPointX} min={0.5} max={beamSpan - 0.5} step={0.5} unit="m" accentColor="#059669" onChange={setBeamPointX} />
              <ParamControl id="st-bw" label="Uniform Load w" value={beamDistLoad} min={0} max={150} step={10} unit="N/m" accentColor="#D97706" onChange={setBeamDistLoad} />
            </>
          )}
        </>
      )}

      {simConfig.id === 'statics-truss-stability' && (
        <>
          <div className="grid grid-cols-2 gap-1 p-1 bg-slate-100 rounded-lg" role="group" aria-label="Truss vs Stability mode">
            <button
              type="button"
              onClick={() => setTrussSubMode('method-of-joints')}
              className={`py-1.5 rounded-md text-xs font-semibold transition-colors ${
                trussSubMode === 'method-of-joints' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
              }`}
            >
              Planar Truss
            </button>
            <button
              type="button"
              onClick={() => setTrussSubMode('block-stability')}
              className={`py-1.5 rounded-md text-xs font-semibold transition-colors ${
                trussSubMode === 'block-stability' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
              }`}
            >
              Block Stability
            </button>
          </div>

          {trussSubMode === 'method-of-joints' ? (
            <>
              <ParamControl id="st-ts" label="Truss Span L" value={trussSpan} min={4} max={12} step={1} unit="m" accentColor="#2563EB" onChange={setTrussSpan} />
              <ParamControl id="st-th" label="Apex Height H" value={trussHeight} min={1.5} max={5} step={0.5} unit="m" accentColor="#059669" onChange={setTrussHeight} />
              <ParamControl id="st-tpa" label="Apex Load P_B" value={trussApexLoad} min={0} max={1200} step={50} unit="N" accentColor="#DC2626" onChange={setTrussApexLoad} />
              <ParamControl id="st-tpb" label="Bottom Load P_D" value={trussBottomLoad} min={0} max={800} step={50} unit="N" accentColor="#2563EB" onChange={setTrussBottomLoad} />
              <ParamControl id="st-twh" label="Wind Load H_B" value={trussWindLoad} min={-400} max={400} step={50} unit="N" accentColor="#D97706" onChange={setTrussWindLoad} />
            </>
          ) : (
            <>
              <ParamControl id="st-bw2" label="Block Width w" value={blockW} min={0.4} max={2.0} step={0.1} unit="m" accentColor="#2563EB" onChange={setBlockW} />
              <ParamControl id="st-bh" label="Block Height h" value={blockH} min={0.6} max={2.4} step={0.1} unit="m" accentColor="#059669" onChange={setBlockH} />
              <ParamControl id="st-bsl" label="Ramp Slope θ" value={blockSlopeDeg} min={0} max={50} step={1} unit="°" accentColor="#D97706" onChange={setBlockSlopeDeg} />
              <ParamControl id="st-bmu" label="Static Friction μ_s" value={blockMu} min={0.15} max={1.0} step={0.05} unit="" accentColor="#DC2626" onChange={setBlockMu} />
            </>
          )}
        </>
      )}
    </div>
  );

  const liveReadouts = (
    <div className="space-y-2.5 text-sm">
      {simConfig.id === 'statics-concurrent-couples' && (
        <>
          {concSubMode === 'concurrent-cables' ? (
            <>
              <div className="p-3 rounded-lg bg-blue-50 border border-blue-200 space-y-1">
                <div className="text-xs font-semibold text-blue-700">Cable Tensions</div>
                <MathBlock latex={`T_1 = ${formatNum(cables.t1, 1)}\\text{ N}`} displayMode={false} />
                <div className="pt-0.5">
                  <MathBlock latex={`T_2 = ${formatNum(cables.t2, 1)}\\text{ N}`} displayMode={false} />
                </div>
              </div>
              <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200 space-y-1">
                <div className="text-xs font-semibold text-emerald-700">Hanging Weight &amp; Balance</div>
                <MathBlock latex={`W = ${formatNum(cables.weightN, 1)}\\text{ N}`} displayMode={false} />
              </div>
            </>
          ) : (
            <>
              <div className="p-3 rounded-lg bg-blue-50 border border-blue-200 space-y-1">
                <div className="text-xs font-semibold text-blue-700">Pivot Torque Comparison</div>
                <MathBlock latex={`\\tau_O = ${formatNum(couple.torqueAboutOrigin, 1)}\\text{ N}\\cdot\\text{m}`} displayMode={false} />
                <div className="pt-0.5">
                  <MathBlock latex={`\\tau_P = ${formatNum(couple.torqueAboutPivot, 1)}\\text{ N}\\cdot\\text{m}`} displayMode={false} />
                </div>
              </div>
              <div className="p-3 rounded-lg bg-amber-50 border border-amber-200 space-y-1">
                <div className="text-xs font-semibold text-amber-800">Perpendicular Lever Arm</div>
                <MathBlock latex={`d_{\\perp} = ${formatNum(couple.perpendicularArm, 2)}\\text{ m}`} displayMode={false} />
              </div>
            </>
          )}
        </>
      )}

      {simConfig.id === 'statics-centroid-gravity' && (
        <>
          {centSubMode === 'composite-cutout' ? (
            <>
              <div className="p-3 rounded-lg bg-blue-50 border border-blue-200 space-y-1">
                <div className="text-xs font-semibold text-blue-700">Composite Centroid</div>
                <MathBlock latex={`\\bar{x} = ${formatNum(centroid.xCentroid, 3)}\\text{ m}`} displayMode={false} />
                <div className="pt-0.5">
                  <MathBlock latex={`\\bar{y} = ${formatNum(centroid.yCentroid, 3)}\\text{ m}`} displayMode={false} />
                </div>
              </div>
              <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200 space-y-1">
                <div className="text-xs font-semibold text-emerald-700">Net Signed Area</div>
                <MathBlock latex={`A_{\\text{net}} = ${formatNum(centroid.totalArea, 2)}\\text{ m}^2`} displayMode={false} />
              </div>
            </>
          ) : (
            <div className="p-3 rounded-lg bg-blue-50 border border-blue-200 space-y-1">
              <div className="text-xs font-semibold text-blue-700">CM vs. CG Vertical Elevation</div>
              <MathBlock latex={`y_{\\text{CM}} = ${formatNum(cgGrad.yCm, 2)}\\text{ m}`} displayMode={false} />
              <div className="pt-0.5">
                <MathBlock latex={`y_{\\text{CG}} = ${formatNum(cgGrad.yCg, 2)}\\text{ m}`} displayMode={false} />
              </div>
            </div>
          )}
        </>
      )}

      {simConfig.id === 'statics-ladder-beam' && (
        <>
          {ladSubMode === 'leaning-ladder' ? (
            <>
              <div className="p-3 rounded-lg bg-blue-50 border border-blue-200 space-y-1">
                <div className="text-xs font-semibold text-blue-700">Ladder Reactions</div>
                <MathBlock latex={`N_f = ${formatNum(ladder.normalFloor, 0)}\\text{ N}, \\; f_s = ${formatNum(ladder.frictionFloorRequired, 0)}\\text{ N}`} displayMode={false} />
              </div>
              <div className="p-3 rounded-lg bg-amber-50 border border-amber-200 space-y-1">
                <div className="text-xs font-semibold text-amber-800">Slip Limit &amp; Critical Angle</div>
                <MathBlock latex={`f_{\\max} = ${formatNum(ladder.maxFloorFriction, 0)}\\text{ N}, \\; \\theta_{\\min} = ${formatNum(ladder.minSafeAngleDeg, 1)}^\\circ`} displayMode={false} />
              </div>
            </>
          ) : (
            <>
              <div className="p-3 rounded-lg bg-blue-50 border border-blue-200 space-y-1">
                <div className="text-xs font-semibold text-blue-700">Support Reactions</div>
                <MathBlock latex={`R_A = ${formatNum(beam.reactionA, 1)}\\text{ N}, \\; R_B = ${formatNum(beam.reactionB, 1)}\\text{ N}`} displayMode={false} />
              </div>
              <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200 space-y-1">
                <div className="text-xs font-semibold text-emerald-700">Peak Internal Moment</div>
                <MathBlock latex={`M_{\\max} = ${formatNum(beam.maxMomentNm, 1)}\\text{ N}\\cdot\\text{m}`} displayMode={false} />
              </div>
            </>
          )}
        </>
      )}

      {simConfig.id === 'statics-truss-stability' && (
        <>
          {trussSubMode === 'method-of-joints' ? (
            <>
              <div className="p-3 rounded-lg bg-blue-50 border border-blue-200 space-y-1">
                <div className="text-xs font-semibold text-blue-700">Axial Member Forces</div>
                <MathBlock latex={`F_{AB} = ${formatNum(truss.fAB, 0)}\\text{ N}`} displayMode={false} />
                <div className="pt-0.5">
                  <MathBlock latex={`F_{AD} = ${formatNum(truss.fAD, 0)}\\text{ N}`} displayMode={false} />
                </div>
                <div className="pt-0.5">
                  <MathBlock latex={`F_{BD} = ${formatNum(truss.fBD, 0)}\\text{ N}`} displayMode={false} />
                </div>
              </div>
              <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200 space-y-1">
                <div className="text-xs font-semibold text-emerald-700">Support Reactions</div>
                <MathBlock latex={`A_y = ${formatNum(truss.ay, 0)}\\text{ N}, \\; C_y = ${formatNum(truss.cy, 0)}\\text{ N}`} displayMode={false} />
              </div>
            </>
          ) : (
            <>
              <div className="p-3 rounded-lg bg-blue-50 border border-blue-200 space-y-1">
                <div className="text-xs font-semibold text-blue-700">Critical Threshold Angles</div>
                <MathBlock latex={`\\theta_{\\text{slide}} = ${formatNum(stab.criticalSlideAngleDeg, 1)}^\\circ`} displayMode={false} />
                <div className="pt-0.5">
                  <MathBlock latex={`\\theta_{\\text{tip}} = ${formatNum(stab.criticalTipAngleDeg, 1)}^\\circ`} displayMode={false} />
                </div>
              </div>
              <div className="p-3 rounded-lg bg-amber-50 border border-amber-200 space-y-1">
                <div className="text-xs font-semibold text-amber-800">Potential Curvature</div>
                <MathBlock latex={`\\text{Regime: } \\text{${stab.stabilityCurvature}}`} displayMode={false} />
              </div>
            </>
          )}
        </>
      )}
    </div>
  );

  return (
    <SimulationWorkspace
      config={simConfig}
      allSimulations={sims13}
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
        <StaticsCanvas
          mode={simConfig.id as StaticsCanvasMode}
          concSubMode={concSubMode}
          cableMass={cableMass}
          alphaDeg={alphaDeg}
          betaDeg={betaDeg}
          coupleForce={coupleForce}
          coupleSep={coupleSep}
          coupleAngleDeg={coupleAngleDeg}
          pivotX={pivotX}
          pivotY={pivotY}
          secondForceScale={secondForceScale}
          centSubMode={centSubMode}
          plateW={plateW}
          plateH={plateH}
          holeR={holeR}
          holeCx={holeCx}
          holeCy={holeCy}
          mastHeight={mastHeight}
          gravityGrad={gravityGrad}
          ladSubMode={ladSubMode}
          ladderMass={ladderMass}
          climberMass={climberMass}
          climberFrac={climberFrac}
          ladderAngleDeg={ladderAngleDeg}
          ladderMu={ladderMu}
          beamSpan={beamSpan}
          beamPointLoad={beamPointLoad}
          beamPointX={beamPointX}
          beamDistLoad={beamDistLoad}
          trussSubMode={trussSubMode}
          trussSpan={trussSpan}
          trussHeight={trussHeight}
          trussApexLoad={trussApexLoad}
          trussBottomLoad={trussBottomLoad}
          trussWindLoad={trussWindLoad}
          blockW={blockW}
          blockH={blockH}
          blockSlopeDeg={blockSlopeDeg}
          blockMu={blockMu}
          showGrid={displayOptions.showGrid}
          showAxisLabels={displayOptions.showAxisLabels}
          showLabels={displayOptions.showVectorLabels}
          showComponents={displayOptions.showComponents}
          zoom={displayOptions.zoom}
          ariaLabel={simConfig.title}
        />
      }
      rightCalculations={liveReadouts}
      onNavigateTopic={onNavigateTopicTitle}
    />
  );
}
