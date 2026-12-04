import { useEffect, useState } from 'react';
import { SIMULATIONS, getSimulationById } from '../../content/registry';
import type { SimulationId } from '../../types/physics';
import {
  solveActionPerturbation,
  solveBrachistochrone,
  solveCatenaryChain,
  solveDidoIsoperimetric,
  solveFunctionalVariation,
  solveRotatingHoopLagrangian,
  solveTransversalityLine,
} from '../../services/physics/calculusVariationsMath';
import { formatNum } from '../../services/physics/vectorMath';
import { MathBlock } from '../../components/equations/MathText';
import { ParamControl } from '../../components/simulation/ParamControl';
import {
  type DisplayOptionsState,
  SimulationWorkspace,
} from '../../components/simulation/SimulationWorkspace';
import {
  CalculusVariationsCanvas,
  type CalculusVariationsCanvasMode,
  type ConstraintFocusMode,
  type MechanicalFocusMode,
  type StationaryFocusMode,
} from './CalculusVariationsCanvas';

interface CalculusVariationsLabProps {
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

export function CalculusVariationsLab({
  activeSimId,
  onChangeSimId,
  onNavigateTopicTitle,
}: CalculusVariationsLabProps) {
  const sims23 = SIMULATIONS.filter((s) => s.chapterId === 'calculus-of-variations');
  const simConfig =
    sims23.find((s) => s.id === activeSimId) ??
    getSimulationById('cv-functionals-variation') ??
    sims23[0];

  const [displayOptions, setDisplayOptions] = useState<DisplayOptionsState>(DEFAULT_DISPLAY);
  const [isPlaying, setIsPlaying] = useState(true);
  const [animationSpeed, setAnimationSpeed] = useState(1);
  const [timeS, setTimeS] = useState(0);

  // 1. Functionals & First Variation
  const [functionalKind, setFunctionalKind] = useState<'arc-length' | 'harmonic-dirichlet'>('arc-length');
  const [spanX, setSpanX] = useState(4.0);
  const [yStart, setYStart] = useState(0.5);
  const [yEnd, setYEnd] = useState(2.5);
  const [epsilon, setEpsilon] = useState(0.75);
  const [harmonicMode, setHarmonicMode] = useState(1);
  const [stiffnessK, setStiffnessK] = useState(0.55);

  // 2. Stationary Action & Brachistochrone
  const [stationaryFocus, setStationaryFocus] = useState<StationaryFocusMode>('brachistochrone');
  const [brachXEndM, setBrachXEndM] = useState(4.0);
  const [brachYDropM, setBrachYDropM] = useState(2.0);
  const [trialExponentP, setTrialExponentP] = useState(1.6);
  const [actionSystemKind, setActionSystemKind] = useState<'gravity' | 'harmonic'>('gravity');
  const [actionMassKg, setActionMassKg] = useState(1.0);
  const [actionDurationS, setActionDurationS] = useState(2.0);
  const [actionXEndM, setActionXEndM] = useState(2.0);
  const [actionOmegaRadS, setActionOmegaRadS] = useState(1.1);

  // 3. Constraints & Isoperimetric
  const [constraintFocus, setConstraintFocus] = useState<ConstraintFocusMode>('dido');
  const [didoSpanB, setDidoSpanB] = useState(4.0);
  const [didoArcLengthL, setDidoArcLengthL] = useState(6.2);
  const [catSpanB, setCatSpanB] = useState(5.0);
  const [catLengthL, setCatLengthL] = useState(6.5);
  const [catDensityKgM, setCatDensityKgM] = useState(1.0);

  // 4. Mechanical Applications & Transversality
  const [mechanicalFocus, setMechanicalFocus] = useState<MechanicalFocusMode>('hoop');
  const [hoopMassKg, setHoopMassKg] = useState(0.5);
  const [hoopRadiusM, setHoopRadiusM] = useState(0.5);
  const [hoopOmegaRadS, setHoopOmegaRadS] = useState(6.26);
  const [transYStartM, setTransYStartM] = useState(1.0);
  const [wallSlope, setWallSlope] = useState(1.0);
  const [wallInterceptM, setWallInterceptM] = useState(-3.0);
  const [trialOffsetX, setTrialOffsetX] = useState(1.4);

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
    setFunctionalKind('arc-length');
    setSpanX(4.0);
    setYStart(0.5);
    setYEnd(2.5);
    setEpsilon(0.75);
    setHarmonicMode(1);
    setStiffnessK(0.55);
    setBrachXEndM(4.0);
    setBrachYDropM(2.0);
    setTrialExponentP(1.6);
    setActionMassKg(1.0);
    setActionDurationS(2.0);
    setActionXEndM(2.0);
    setActionOmegaRadS(1.1);
    setDidoSpanB(4.0);
    setDidoArcLengthL(6.2);
    setCatSpanB(5.0);
    setCatLengthL(6.5);
    setCatDensityKgM(1.0);
    setHoopMassKg(0.5);
    setHoopRadiusM(0.5);
    setHoopOmegaRadS(6.26);
    setTransYStartM(1.0);
    setWallSlope(1.0);
    setWallInterceptM(-3.0);
    setTrialOffsetX(1.4);
  };

  const fnRes = solveFunctionalVariation({
    functionalKind,
    spanX,
    yStart,
    yEnd,
    epsilon,
    harmonicMode,
    stiffnessK,
  });
  const brachRes = solveBrachistochrone({
    xEndM: brachXEndM,
    yDropM: brachYDropM,
    trialExponentP,
  });
  const actRes = solveActionPerturbation({
    systemKind: actionSystemKind,
    massKg: actionMassKg,
    durationS: actionDurationS,
    xEndM: actionXEndM,
    epsilonM: epsilon,
    omegaRadS: actionOmegaRadS,
  });
  const didoRes = solveDidoIsoperimetric({
    spanB: didoSpanB,
    arcLengthL: Math.max(didoSpanB * 1.03, didoArcLengthL),
  });
  const catRes = solveCatenaryChain({
    spanB: catSpanB,
    cableLengthL: Math.max(catSpanB * 1.04, catLengthL),
    linearDensityKgPerM: catDensityKgM,
  });
  const hoopRes = solveRotatingHoopLagrangian({
    massKg: hoopMassKg,
    radiusM: hoopRadiusM,
    omegaRadS: hoopOmegaRadS,
  });
  const transOptRes = solveTransversalityLine({
    yStartM: transYStartM,
    wallSlope,
    wallInterceptM,
  });
  const transTrialRes = solveTransversalityLine({
    yStartM: transYStartM,
    wallSlope,
    wallInterceptM,
    trialEndXM: transOptRes.optimalEndX + trialOffsetX,
  });

  const controls = (
    <div className="space-y-4">
      {simConfig.id === 'cv-functionals-variation' && (
        <>
          <div className="grid grid-cols-2 gap-1.5">
            {(
              [
                { id: 'arc-length', label: 'Arc Length' },
                { id: 'harmonic-dirichlet', label: 'Harmonic J[y]' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFunctionalKind(tab.id)}
                className={`px-2 py-1.5 rounded border text-[11px] font-medium ${
                  functionalKind === tab.id
                    ? 'bg-blue-600 text-white border-blue-600'
                    : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
          <ParamControl id="cv-eps" label="Variation amplitude ε" value={epsilon} min={-1.5} max={1.5} step={0.05} unit="" onChange={setEpsilon} />
          <ParamControl id="cv-mode" label="Harmonic mode m" value={harmonicMode} min={1} max={3} step={1} unit="" onChange={setHarmonicMode} />
          <ParamControl id="cv-span" label="Domain span X" value={spanX} min={2} max={6} step={0.5} unit="m" onChange={setSpanX} />
          <ParamControl id="cv-ystart" label="Left boundary y(0)" value={yStart} min={0} max={3} step={0.25} unit="m" onChange={setYStart} />
          <ParamControl id="cv-yend" label="Right boundary y(X)" value={yEnd} min={0} max={4} step={0.25} unit="m" onChange={setYEnd} />
          {functionalKind === 'harmonic-dirichlet' && (
            <ParamControl id="cv-k" label="Stiffness k" value={stiffnessK} min={0.2} max={1.5} step={0.05} unit="m⁻¹" onChange={setStiffnessK} />
          )}
        </>
      )}

      {simConfig.id === 'cv-stationary-action-euler' && (
        <>
          <div className="grid grid-cols-2 gap-1.5">
            {(
              [
                { id: 'brachistochrone', label: 'Brachistochrone' },
                { id: 'action', label: 'Action δS = 0' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setStationaryFocus(tab.id)}
                className={`px-2 py-1.5 rounded border text-[11px] font-medium ${
                  stationaryFocus === tab.id
                    ? 'bg-blue-600 text-white border-blue-600'
                    : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
          {stationaryFocus === 'brachistochrone' ? (
            <>
              <ParamControl id="cv-bx" label="Horizontal span x_f" value={brachXEndM} min={1.5} max={6.0} step={0.25} unit="m" onChange={setBrachXEndM} />
              <ParamControl id="cv-by" label="Vertical drop y_f" value={brachYDropM} min={1.0} max={4.0} step={0.25} unit="m" onChange={setBrachYDropM} />
              <ParamControl id="cv-bp" label="Trial curve exponent p" value={trialExponentP} min={0.4} max={2.4} step={0.1} unit="" onChange={setTrialExponentP} />
            </>
          ) : (
            <>
              <div className="grid grid-cols-2 gap-1.5">
                {(
                  [
                    { id: 'gravity', label: 'Gravity' },
                    { id: 'harmonic', label: 'Harmonic' },
                  ] as const
                ).map((sys) => (
                  <button
                    key={sys.id}
                    type="button"
                    onClick={() => setActionSystemKind(sys.id)}
                    className={`px-2 py-1 rounded border text-[11px] font-medium ${
                      actionSystemKind === sys.id
                        ? 'bg-slate-800 text-white border-slate-800'
                        : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {sys.label}
                  </button>
                ))}
              </div>
              <ParamControl id="cv-aeps" label="Virtual bump ε" value={epsilon} min={-1.5} max={1.5} step={0.05} unit="m" onChange={setEpsilon} />
              <ParamControl id="cv-am" label="Particle mass m" value={actionMassKg} min={0.5} max={5.0} step={0.25} unit="kg" onChange={setActionMassKg} />
              <ParamControl id="cv-at" label="Time duration T" value={actionDurationS} min={1.0} max={3.0} step={0.2} unit="s" onChange={setActionDurationS} />
              <ParamControl id="cv-ax" label="Endpoint x(T)" value={actionXEndM} min={-4.0} max={4.0} step={0.5} unit="m" onChange={setActionXEndM} />
              {actionSystemKind === 'harmonic' && (
                <ParamControl id="cv-aw" label="Oscillator ω" value={actionOmegaRadS} min={0.3} max={1.5} step={0.1} unit="rad/s" onChange={setActionOmegaRadS} />
              )}
            </>
          )}
        </>
      )}

      {simConfig.id === 'cv-constraints-isoperimetric' && (
        <>
          <div className="grid grid-cols-2 gap-1.5">
            {(
              [
                { id: 'dido', label: "Dido's Arc" },
                { id: 'catenary', label: 'Catenary Rope' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setConstraintFocus(tab.id)}
                className={`px-2 py-1.5 rounded border text-[11px] font-medium ${
                  constraintFocus === tab.id
                    ? 'bg-blue-600 text-white border-blue-600'
                    : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
          {constraintFocus === 'dido' ? (
            <>
              <ParamControl id="cv-db" label="Coastline span b" value={didoSpanB} min={2.0} max={6.0} step={0.2} unit="m" onChange={(v) => {
                setDidoSpanB(v);
                if (didoArcLengthL < v * 1.05) setDidoArcLengthL(Number((v * 1.2).toFixed(2)));
              }} />
              <ParamControl
                id="cv-dl"
                label="Fence length L"
                value={Math.max(didoSpanB * 1.03, didoArcLengthL)}
                min={Number((didoSpanB * 1.03).toFixed(2))}
                max={Number((didoSpanB * 1.57).toFixed(2))}
                step={0.1}
                unit="m"
                onChange={setDidoArcLengthL}
              />
            </>
          ) : (
            <>
              <ParamControl id="cv-cb" label="Anchor span b" value={catSpanB} min={2.0} max={6.0} step={0.2} unit="m" onChange={(v) => {
                setCatSpanB(v);
                if (catLengthL < v * 1.06) setCatLengthL(Number((v * 1.25).toFixed(2)));
              }} />
              <ParamControl
                id="cv-cl"
                label="Cable length L"
                value={Math.max(catSpanB * 1.04, catLengthL)}
                min={Number((catSpanB * 1.05).toFixed(2))}
                max={Number((catSpanB * 2.0).toFixed(2))}
                step={0.1}
                unit="m"
                onChange={setCatLengthL}
              />
              <ParamControl id="cv-cmu" label="Linear density μ" value={catDensityKgM} min={0.5} max={3.0} step={0.25} unit="kg/m" onChange={setCatDensityKgM} />
            </>
          )}
        </>
      )}

      {simConfig.id === 'cv-mechanical-applications' && (
        <>
          <div className="grid grid-cols-2 gap-1.5">
            {(
              [
                { id: 'hoop', label: 'Rotating Hoop' },
                { id: 'transversality', label: 'Transversality' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setMechanicalFocus(tab.id)}
                className={`px-2 py-1.5 rounded border text-[11px] font-medium ${
                  mechanicalFocus === tab.id
                    ? 'bg-blue-600 text-white border-blue-600'
                    : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
          {mechanicalFocus === 'hoop' ? (
            <>
              <ParamControl id="cv-hw" label="Hoop spin ω" value={hoopOmegaRadS} min={0.5} max={10.0} step={0.1} unit="rad/s" onChange={setHoopOmegaRadS} />
              <ParamControl id="cv-hr" label="Hoop radius R" value={hoopRadiusM} min={0.25} max={1.2} step={0.05} unit="m" onChange={setHoopRadiusM} />
              <ParamControl id="cv-hm" label="Bead mass m" value={hoopMassKg} min={0.2} max={3.0} step={0.1} unit="kg" onChange={setHoopMassKg} />
            </>
          ) : (
            <>
              <ParamControl id="cv-ty" label="Origin height y₀" value={transYStartM} min={-1.0} max={3.0} step={0.25} unit="m" onChange={setTransYStartM} />
              <ParamControl id="cv-tm" label="Wall slope m" value={wallSlope} min={0.2} max={2.0} step={0.1} unit="" onChange={setWallSlope} />
              <ParamControl id="cv-tc" label="Wall intercept c" value={wallInterceptM} min={-4.0} max={-0.5} step={0.25} unit="m" onChange={setWallInterceptM} />
              <ParamControl id="cv-tx" label="Trial offset Δx" value={trialOffsetX} min={-2.0} max={2.0} step={0.1} unit="m" onChange={setTrialOffsetX} />
            </>
          )}
        </>
      )}
    </div>
  );

  const readouts = (
    <div className="space-y-3">
      {simConfig.id === 'cv-functionals-variation' && (
        <div className="space-y-1.5 text-xs">
          <div><MathBlock latex={`J[y^*] = ${formatNum(fnRes.jExtremal)}`} displayMode={false} /></div>
          <div><MathBlock latex={`J[y^* + \\varepsilon\\eta] = ${formatNum(fnRes.jTrial)}`} displayMode={false} /></div>
          <div><MathBlock latex={`\\Delta J = ${fnRes.deltaJ >= 0 ? '+' : ''}${formatNum(fnRes.deltaJ)}`} displayMode={false} /></div>
          <div><MathBlock latex={`\\left.\\frac{dJ}{d\\varepsilon}\\right|_0 = ${formatNum(fnRes.firstVariationSlope)}`} displayMode={false} /></div>
          <div><MathBlock latex={`\\left.\\frac{d^2J}{d\\varepsilon^2}\\right|_0 = ${formatNum(fnRes.secondVariationCurvature)}`} displayMode={false} /></div>
        </div>
      )}

      {simConfig.id === 'cv-stationary-action-euler' && stationaryFocus === 'brachistochrone' && (
        <div className="space-y-1.5 text-xs">
          <div><MathBlock latex={`T_{\\text{cycloid}} = ${formatNum(brachRes.cycloidTimeS)}\\text{ s}`} displayMode={false} /></div>
          <div><MathBlock latex={`T_{\\text{straight}} = ${formatNum(brachRes.straightTimeS)}\\text{ s}`} displayMode={false} /></div>
          <div><MathBlock latex={`T_{\\text{trial}} = ${formatNum(brachRes.trialTimeS)}\\text{ s}`} displayMode={false} /></div>
          <div><MathBlock latex={`\\text{Saved vs. ramp} = ${formatNum(brachRes.timeSavedVsStraightPct)}\\%`} displayMode={false} /></div>
          <div><MathBlock latex={`y_{\\max,\\text{cyc}} = ${formatNum(brachRes.cycloidMaxDepthM)}\\text{ m}`} displayMode={false} /></div>
        </div>
      )}

      {simConfig.id === 'cv-stationary-action-euler' && stationaryFocus === 'action' && (
        <div className="space-y-1.5 text-xs">
          <div><MathBlock latex={`S[x^*] = ${formatNum(actRes.sExtremalJS)}\\text{ J}\\cdot\\text{s}`} displayMode={false} /></div>
          <div><MathBlock latex={`S[x] = ${formatNum(actRes.sTrialJS)}\\text{ J}\\cdot\\text{s}`} displayMode={false} /></div>
          <div><MathBlock latex={`\\Delta S = +${formatNum(actRes.deltaSJS)}\\text{ J}\\cdot\\text{s}`} displayMode={false} /></div>
          <div><MathBlock latex={`\\langle T\\rangle = ${formatNum(actRes.meanKineticJ)}\\text{ J}`} displayMode={false} /></div>
          <div><MathBlock latex={`\\langle U\\rangle = ${formatNum(actRes.meanPotentialJ)}\\text{ J}`} displayMode={false} /></div>
        </div>
      )}

      {simConfig.id === 'cv-constraints-isoperimetric' && constraintFocus === 'dido' && (
        <div className="space-y-1.5 text-xs">
          <div><MathBlock latex={`A_{\\text{arc}} = ${formatNum(didoRes.optimalAreaM2)}\\text{ m}^2`} displayMode={false} /></div>
          <div><MathBlock latex={`A_{\\text{parabola}} = ${formatNum(didoRes.parabolaAreaM2)}\\text{ m}^2`} displayMode={false} /></div>
          <div><MathBlock latex={`R_{\\text{arc}} = ${formatNum(didoRes.optimalRadiusM)}\\text{ m}`} displayMode={false} /></div>
          <div><MathBlock latex={`\\lambda = \\kappa = ${formatNum(didoRes.multiplierLambda)}\\text{ m}^{-1}`} displayMode={false} /></div>
        </div>
      )}

      {simConfig.id === 'cv-constraints-isoperimetric' && constraintFocus === 'catenary' && (
        <div className="space-y-1.5 text-xs">
          <div><MathBlock latex={`a = H/(\\mu g) = ${formatNum(catRes.catenaryParamA)}\\text{ m}`} displayMode={false} /></div>
          <div><MathBlock latex={`d_{\\text{sag}} = ${formatNum(catRes.sagDepthM)}\\text{ m}`} displayMode={false} /></div>
          <div><MathBlock latex={`U_{\\text{grav}} = ${formatNum(catRes.potentialEnergyJ)}\\text{ J}`} displayMode={false} /></div>
          <div><MathBlock latex={`H_{\\text{tension}} = ${formatNum(catDensityKgM * 9.81 * catRes.catenaryParamA)}\\text{ N}`} displayMode={false} /></div>
        </div>
      )}

      {simConfig.id === 'cv-mechanical-applications' && mechanicalFocus === 'hoop' && (
        <div className="space-y-1.5 text-xs">
          <div><MathBlock latex={`\\omega_c = \\sqrt{g/R} = ${formatNum(hoopRes.criticalOmegaRadS)}\\text{ rad/s}`} displayMode={false} /></div>
          <div><MathBlock latex={`\\theta_0 = \\pm ${formatNum(hoopRes.eqAngleDeg)}^\\circ`} displayMode={false} /></div>
          <div><MathBlock latex={`\\Omega_{\\text{osc}} = ${formatNum(hoopRes.smallOscFreqRadS)}\\text{ rad/s}`} displayMode={false} /></div>
          <div><MathBlock latex={`\\text{Regime: } ${hoopRes.isBifurcated ? '\\omega > \\omega_c' : '\\omega \\le \\omega_c'}`} displayMode={false} /></div>
        </div>
      )}

      {simConfig.id === 'cv-mechanical-applications' && mechanicalFocus === 'transversality' && (
        <div className="space-y-1.5 text-xs">
          <div><MathBlock latex={`(x^*, y^*) = (${formatNum(transOptRes.optimalEndX)},\\, ${formatNum(transOptRes.optimalEndY)})\\text{ m}`} displayMode={false} /></div>
          <div><MathBlock latex={`L_{\\min} = ${formatNum(transOptRes.optimalLengthM)}\\text{ m}`} displayMode={false} /></div>
          <div><MathBlock latex={`L_{\\text{trial}} = ${formatNum(transTrialRes.trialLengthM)}\\text{ m}`} displayMode={false} /></div>
          <div><MathBlock latex={`\\text{Orthogonality: } 1 + m y\' = 0`} displayMode={false} /></div>
        </div>
      )}
    </div>
  );

  return (
    <SimulationWorkspace
      config={simConfig}
      allSimulations={sims23}
      onSelectSimulation={onChangeSimId}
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
      supportsComponentsToggle={simConfig.id === 'cv-functionals-variation'}
      leftControls={controls}
      centerCanvas={
        <CalculusVariationsCanvas
          mode={simConfig.id as CalculusVariationsCanvasMode}
          timeS={timeS}
          displayOptions={displayOptions}
          functionalKind={functionalKind}
          spanX={spanX}
          yStart={yStart}
          yEnd={yEnd}
          epsilon={epsilon}
          harmonicMode={harmonicMode}
          stiffnessK={stiffnessK}
          stationaryFocus={stationaryFocus}
          brachXEndM={brachXEndM}
          brachYDropM={brachYDropM}
          trialExponentP={trialExponentP}
          actionSystemKind={actionSystemKind}
          actionMassKg={actionMassKg}
          actionDurationS={actionDurationS}
          actionXEndM={actionXEndM}
          actionOmegaRadS={actionOmegaRadS}
          constraintFocus={constraintFocus}
          didoSpanB={didoSpanB}
          didoArcLengthL={Math.max(didoSpanB * 1.03, didoArcLengthL)}
          catSpanB={catSpanB}
          catLengthL={Math.max(catSpanB * 1.04, catLengthL)}
          catDensityKgM={catDensityKgM}
          mechanicalFocus={mechanicalFocus}
          hoopMassKg={hoopMassKg}
          hoopRadiusM={hoopRadiusM}
          hoopOmegaRadS={hoopOmegaRadS}
          transYStartM={transYStartM}
          wallSlope={wallSlope}
          wallInterceptM={wallInterceptM}
          trialOffsetX={trialOffsetX}
        />
      }
      rightCalculations={readouts}
      onNavigateTopic={onNavigateTopicTitle}
    />
  );
}
