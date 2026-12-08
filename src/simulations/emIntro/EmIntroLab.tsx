import { useEffect, useState } from 'react';
import { SIMULATIONS, getSimulationById } from '../../content/registry';
import type { SimulationId } from '../../types/physics';
import {
  EM_SI_DIMENSIONS,
  evaluateChargeQuantizationAndTransfer,
  evaluateCoulombAndGravityComparison,
  evaluateMaterialConduction,
  evaluateMicroMacroAveraging,
  simulateLorentzTrajectory,
  transformRelativisticFields,
  verifyElectromagneticConstants,
  type EmQuantityId,
  type MaterialClass,
} from '../../services/physics/emIntroMath';
import { MathBlock } from '../../components/equations/MathText';
import { ParamControl } from '../../components/simulation/ParamControl';
import {
  type DisplayOptionsState,
  SimulationWorkspace,
} from '../../components/simulation/SimulationWorkspace';
import { EmIntroCanvas, type EmIntroCanvasMode } from './EmIntroCanvas';

interface EmIntroLabProps {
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

export function EmIntroLab({
  activeSimId,
  onChangeSimId,
  onNavigateTopicTitle,
}: EmIntroLabProps) {
  const emIntroSims = SIMULATIONS.filter((s) => s.chapterId === 'em-intro');
  const simConfig =
    emIntroSims.find((s) => s.id === activeSimId) ??
    getSimulationById('em-intro-charge-conservation') ??
    emIntroSims[0];

  const [displayOptions, setDisplayOptions] = useState<DisplayOptionsState>(DEFAULT_DISPLAY);
  const [isPlaying, setIsPlaying] = useState(true);
  const [speed, setSpeed] = useState(1);
  const [timeS, setTimeS] = useState(0);

  // 1. Charge, Quanta & Conduction
  const [chargeSubmode, setChargeSubmode] = useState<'quantization-conservation' | 'materials'>(
    'quantization-conservation',
  );
  const [excessQuanta, setExcessQuanta] = useState(-3);
  const [q1MicroC, setQ1MicroC] = useState(6.0);
  const [q2MicroC, setQ2MicroC] = useState(-2.0);
  const [spheresInContact, setSpheresInContact] = useState(false);
  const [groundSecondSphere, setGroundSecondSphere] = useState(false);
  const [materialClass, setMaterialClass] = useState<MaterialClass>('semiconductor');
  const [temperatureK, setTemperatureK] = useState(300);

  // 2. Coulomb & Lorentz
  const [interactionSubmode, setInteractionSubmode] = useState<'coulomb-gravity' | 'lorentz'>('lorentz');
  const [coulombQ1MicroC, setCoulombQ1MicroC] = useState(2.0);
  const [coulombQ2MicroC, setCoulombQ2MicroC] = useState(-2.0);
  const [separationM, setSeparationM] = useState(0.5);
  const [lorentzVx, setLorentzVx] = useState(2.5);
  const [lorentzEy, setLorentzEy] = useState(3.0);
  const [lorentzBz, setLorentzBz] = useState(1.2);

  // 3. SI Dimensions, Constants & Micro-Macro
  const [unitsSubmode, setUnitsSubmode] = useState<'si-dimensions' | 'micro-macro'>('si-dimensions');
  const [selectedQuantity, setSelectedQuantity] = useState<EmQuantityId>('magnetic-field');
  const [averagingRadiusNm, setAveragingRadiusNm] = useState(4.0);
  const [freeChargeDensity, setFreeChargeDensity] = useState(3.0);
  const [boundChargeDensity, setBoundChargeDensity] = useState(-1.2);

  // 4. Relativistic Fields
  const [relBeta, setRelBeta] = useState(0.6);
  const [relEy, setRelEy] = useState(8.0);
  const [relCBz, setRelCBz] = useState(4.8);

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
    setChargeSubmode('quantization-conservation');
    setExcessQuanta(-3);
    setQ1MicroC(6.0);
    setQ2MicroC(-2.0);
    setSpheresInContact(false);
    setGroundSecondSphere(false);
    setMaterialClass('semiconductor');
    setTemperatureK(300);
    setInteractionSubmode('lorentz');
    setCoulombQ1MicroC(2.0);
    setCoulombQ2MicroC(-2.0);
    setSeparationM(0.5);
    setLorentzVx(2.5);
    setLorentzEy(3.0);
    setLorentzBz(1.2);
    setUnitsSubmode('si-dimensions');
    setSelectedQuantity('magnetic-field');
    setAveragingRadiusNm(4.0);
    setFreeChargeDensity(3.0);
    setBoundChargeDensity(-1.2);
    setRelBeta(0.6);
    setRelEy(8.0);
    setRelCBz(4.8);
  };

  let readoutLatex = '';
  let equationCaption = '';

  if (simConfig.id === 'em-intro-charge-conservation') {
    if (chargeSubmode === 'quantization-conservation') {
      const res = evaluateChargeQuantizationAndTransfer({
        excessQuanta,
        q1MicroC,
        q2MicroC,
        spheresInContact,
        groundSecondSphere,
      });
      readoutLatex = `{\\small \\begin{aligned} n &= ${res.netQuantaCount} \\\\ Q &= ${res.netChargeCoulombs.toExponential(2)}\\text{ C} \\\\ q_1' &= ${res.finalQ1MicroC.toFixed(1)}\\,\\mu\\text{C} \\\\ q_2' &= ${res.finalQ2MicroC.toFixed(1)}\\,\\mu\\text{C} \\\\ Q_{\\text{net}} &= ${res.finalTotalMicroC.toFixed(1)}\\,\\mu\\text{C} \\end{aligned}}`;
      equationCaption =
        'Isolated contact redistributes charge to equal potentials while conserving total q₁ + q₂; grounding drains sphere 2 to Earth.';
    } else {
      const mRes = evaluateMaterialConduction({
        materialClass,
        electricFieldVPerM: 100,
        temperatureK,
      });
      readoutLatex = `{\\small \\begin{aligned} \\text{Class} &= \\text{${materialClass}} \\\\ E_g &= ${mRes.bandGapEv.toFixed(2)}\\text{ eV} \\\\ \\sigma &= ${mRes.conductivitySPerM.toExponential(2)}\\text{ S/m} \\\\ v_d &= ${mRes.driftSpeedMPerS.toExponential(2)}\\text{ m/s} \\end{aligned}}`;
      equationCaption =
        'Conductivity increases thermally in semiconductors as thermal carriers cross E_g, while phonon scattering reduces metallic drift conductivity.';
    }
  } else if (simConfig.id === 'em-intro-coulomb-lorentz') {
    if (interactionSubmode === 'coulomb-gravity') {
      const cmp = evaluateCoulombAndGravityComparison({
        q1MicroC: coulombQ1MicroC,
        q2MicroC: coulombQ2MicroC,
        separationM,
      });
      readoutLatex = `{\\small \\begin{aligned} r &= ${separationM.toFixed(2)}\\text{ m} \\\\ F_e &= ${cmp.electrostaticForceN.toFixed(3)}\\text{ N} \\\\ F_e / F_G &= ${cmp.forceRatio.toExponential(2)} \\end{aligned}}`;
      equationCaption =
        'Coulomb interaction shares gravity’s 1/r² geometry yet exceeds gravitational pull by ~10³⁶× between protons.';
    } else {
      const sim = simulateLorentzTrajectory({
        chargeRatioQOverM: 1,
        initialVx: lorentzVx,
        fieldEy: lorentzEy,
        fieldBz: lorentzBz,
        totalTime: 3.0,
        steps: 60,
      });
      const vSelStr = Number.isFinite(sim.velocitySelectorSpeed)
        ? sim.velocitySelectorSpeed.toFixed(2)
        : '\\infty';
      readoutLatex = `{\\small \\begin{aligned} v_x &= ${lorentzVx.toFixed(2)}\\text{ m/s} \\\\ v^* &= ${vSelStr}\\text{ m/s} \\\\ a_y(0) &= ${sim.netForceInitialY.toFixed(2)}\\text{ m/s}^2 \\end{aligned}}`;
      equationCaption =
        'Balancing electric force qE_y against magnetic deflection qv_x B_z yields straight undeflected flight at v* = E_y / B_z.';
    }
  } else if (simConfig.id === 'em-intro-units-constants') {
    if (unitsSubmode === 'si-dimensions') {
      const spec = EM_SI_DIMENSIONS[selectedQuantity];
      const cst = verifyElectromagneticConstants();
      readoutLatex = `{\\small \\begin{aligned} [${spec.symbol}] &= ${spec.baseSiLatex} \\\\ c &= ${cst.cFromConstants.toExponential(4)}\\text{ m/s} \\\\ Z_0 &= ${cst.impedanceZ0.toFixed(2)}\\,\\Omega \\end{aligned}}`;
      equationCaption =
        'Every SI electromagnetic unit reduces cleanly to integer powers of (kg, m, s, A), proving c = 1/√(ε₀μ₀) and Z₀ = √(μ₀/ε₀).';
    } else {
      const mm = evaluateMicroMacroAveraging({
        freeChargeDensity,
        boundChargeDensity,
        averagingRadiusNm,
      });
      readoutLatex = `{\\small \\begin{aligned} \\rho_f &= ${mm.freeChargeDensity.toFixed(1)}\\,\\mu\\text{C/m}^3 \\\\ \\rho_b &= ${mm.boundChargeDensity.toFixed(1)}\\,\\mu\\text{C/m}^3 \\\\ \\rho_{\\text{tot}} &= ${mm.totalChargeDensity.toFixed(1)}\\,\\mu\\text{C/m}^3 \\\\ \\delta_{\\text{rel}} &= ${(mm.microscopicFluctuationAmplitude * 100).toFixed(2)}\\% \\end{aligned}}`;
      equationCaption =
        'Averaging across nanometer cells suppresses lattice fluctuations as N^(−1/2) and defines smooth D = ε₀E + P.';
    }
  } else {
    const boost = transformRelativisticFields({
      eX: 0,
      eY: relEy,
      cBz: relCBz,
      beta: relBeta,
    });
    readoutLatex = `{\\small \\begin{aligned} \\beta &= ${boost.beta.toFixed(2)},\\; \\gamma = ${boost.gamma.toFixed(3)} \\\\ E'_y &= ${boost.ePrimeY.toFixed(2)}\\text{ V/m} \\\\ cB'_z &= ${boost.bPrimeZ.toFixed(2)}\\text{ V/m} \\\\ I_1 &= ${boost.invariantOneAfter.toFixed(2)} \\end{aligned}}`;
    equationCaption =
      'Lorentz boosts mix transverse E and B components across frames while keeping E² − c²B² and charge q strictly invariant.';
  }

  const leftControls = (
    <div className="space-y-4">
      {simConfig.id === 'em-intro-charge-conservation' && (
        <>
          <div className="grid grid-cols-2 gap-1.5">
            {(
              [
                ['quantization-conservation', 'Quanta & Spheres'],
                ['materials', 'Materials & Bands'],
              ] as const
            ).map(([k, label]) => (
              <button
                key={k}
                type="button"
                onClick={() => setChargeSubmode(k)}
                className={`px-2 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                  chargeSubmode === k
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {chargeSubmode === 'quantization-conservation' ? (
            <>
              <ParamControl
                id="em-excess-quanta"
                label="Charge Quanta n (q = ne)"
                value={excessQuanta}
                min={-4}
                max={4}
                step={1}
                onChange={setExcessQuanta}
              />
              <ParamControl
                id="em-q1-microc"
                label="Sphere 1 Charge q₁"
                value={q1MicroC}
                min={-10}
                max={10}
                step={0.5}
                unit="μC"
                onChange={setQ1MicroC}
              />
              <ParamControl
                id="em-q2-microc"
                label="Sphere 2 Charge q₂"
                value={q2MicroC}
                min={-10}
                max={10}
                step={0.5}
                unit="μC"
                onChange={setQ2MicroC}
              />
              <div className="space-y-2 pt-1">
                <label className="flex items-center gap-2 text-xs text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={spheresInContact}
                    onChange={(e) => setSpheresInContact(e.target.checked)}
                    className="accent-blue-600"
                  />
                  <span>Touch spheres 1 &amp; 2 together</span>
                </label>
                <label className="flex items-center gap-2 text-xs text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={groundSecondSphere}
                    onChange={(e) => setGroundSecondSphere(e.target.checked)}
                    className="accent-blue-600"
                  />
                  <span>Connect Sphere 2 to Earth ground</span>
                </label>
              </div>
            </>
          ) : (
            <>
              <div className="grid grid-cols-3 gap-1">
                {(['conductor', 'semiconductor', 'insulator'] as const).map((cls) => (
                  <button
                    key={cls}
                    type="button"
                    onClick={() => setMaterialClass(cls)}
                    className={`px-1.5 py-1.5 rounded-lg text-[11px] font-semibold border capitalize transition-colors ${
                      materialClass === cls
                        ? 'bg-blue-600 text-white border-blue-600'
                        : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    {cls === 'semiconductor' ? 'Semicond.' : cls}
                  </button>
                ))}
              </div>
              <ParamControl
                id="em-material-temp"
                label="Temperature T"
                value={temperatureK}
                min={200}
                max={500}
                step={10}
                unit="K"
                onChange={setTemperatureK}
              />
            </>
          )}
        </>
      )}

      {simConfig.id === 'em-intro-coulomb-lorentz' && (
        <>
          <div className="grid grid-cols-2 gap-1.5">
            {(
              [
                ['lorentz', 'Lorentz Selector'],
                ['coulomb-gravity', 'Coulomb Law'],
              ] as const
            ).map(([k, label]) => (
              <button
                key={k}
                type="button"
                onClick={() => setInteractionSubmode(k)}
                className={`px-2 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                  interactionSubmode === k
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {interactionSubmode === 'coulomb-gravity' ? (
            <>
              <ParamControl
                id="em-coulomb-q1"
                label="Charge q₁"
                value={coulombQ1MicroC}
                min={-5}
                max={5}
                step={0.5}
                unit="μC"
                onChange={setCoulombQ1MicroC}
              />
              <ParamControl
                id="em-coulomb-q2"
                label="Charge q₂"
                value={coulombQ2MicroC}
                min={-5}
                max={5}
                step={0.5}
                unit="μC"
                onChange={setCoulombQ2MicroC}
              />
              <ParamControl
                id="em-coulomb-sep"
                label="Separation r"
                value={separationM}
                min={0.25}
                max={2.0}
                step={0.05}
                unit="m"
                onChange={setSeparationM}
              />
            </>
          ) : (
            <>
              <ParamControl
                id="em-lorentz-vx"
                label="Initial Speed v_x"
                value={lorentzVx}
                min={0.5}
                max={5.0}
                step={0.1}
                unit="m/s"
                onChange={setLorentzVx}
              />
              <ParamControl
                id="em-lorentz-ey"
                label="Electric Field E_y"
                value={lorentzEy}
                min={-4.0}
                max={4.0}
                step={0.2}
                unit="V/m"
                onChange={setLorentzEy}
              />
              <ParamControl
                id="em-lorentz-bz"
                label="Magnetic Field B_z"
                value={lorentzBz}
                min={0.2}
                max={2.5}
                step={0.1}
                unit="T"
                onChange={setLorentzBz}
              />
            </>
          )}
        </>
      )}

      {simConfig.id === 'em-intro-units-constants' && (
        <>
          <div className="grid grid-cols-2 gap-1.5">
            {(
              [
                ['si-dimensions', 'SI Units'],
                ['micro-macro', 'Micro ↔ Macro'],
              ] as const
            ).map(([k, label]) => (
              <button
                key={k}
                type="button"
                onClick={() => setUnitsSubmode(k)}
                className={`px-2 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                  unitsSubmode === k
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {unitsSubmode === 'si-dimensions' ? (
            <div className="space-y-1.5">
              <label htmlFor="em-si-qty" className="text-xs font-semibold text-slate-600 uppercase tracking-wide block">
                Select Quantity
              </label>
              <select
                id="em-si-qty"
                value={selectedQuantity}
                onChange={(e) => setSelectedQuantity(e.target.value as EmQuantityId)}
                className="w-full h-9 px-2.5 rounded-lg border border-slate-200 bg-white text-xs font-semibold text-slate-900 focus:border-blue-500 focus:outline-none"
              >
                {Object.values(EM_SI_DIMENSIONS).map((q) => (
                  <option key={q.id} value={q.id}>
                    {q.name} ({q.unitSymbol})
                  </option>
                ))}
              </select>
            </div>
          ) : (
            <>
              <ParamControl
                id="em-avg-radius"
                label="Averaging Sphere R"
                value={averagingRadiusNm}
                min={0.5}
                max={12.0}
                step={0.5}
                unit="nm"
                onChange={setAveragingRadiusNm}
              />
              <ParamControl
                id="em-free-rho"
                label="Free Charge ρ_f"
                value={freeChargeDensity}
                min={-4.0}
                max={4.0}
                step={0.2}
                onChange={setFreeChargeDensity}
              />
              <ParamControl
                id="em-bound-rho"
                label="Bound Charge ρ_b"
                value={boundChargeDensity}
                min={-3.0}
                max={3.0}
                step={0.2}
                onChange={setBoundChargeDensity}
              />
            </>
          )}
        </>
      )}

      {simConfig.id === 'em-intro-relativistic-fields' && (
        <>
          <ParamControl
            id="em-rel-beta"
            label="Frame Boost β = v/c"
            value={relBeta}
            min={-0.9}
            max={0.9}
            step={0.05}
            onChange={setRelBeta}
          />
          <ParamControl
            id="em-rel-ey"
            label="Lab Electric Field E_y"
            value={relEy}
            min={-10}
            max={10}
            step={0.5}
            unit="V/m"
            onChange={setRelEy}
          />
          <ParamControl
            id="em-rel-cbz"
            label="Lab Scaled cB_z"
            value={relCBz}
            min={-10}
            max={10}
            step={0.5}
            unit="V/m"
            onChange={setRelCBz}
          />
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
      allSimulations={emIntroSims}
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
        <EmIntroCanvas
          mode={simConfig.id as EmIntroCanvasMode}
          timeS={timeS}
          displayOptions={displayOptions}
          chargeSubmode={chargeSubmode}
          excessQuanta={excessQuanta}
          q1MicroC={q1MicroC}
          q2MicroC={q2MicroC}
          spheresInContact={spheresInContact}
          groundSecondSphere={groundSecondSphere}
          materialClass={materialClass}
          temperatureK={temperatureK}
          interactionSubmode={interactionSubmode}
          coulombQ1MicroC={coulombQ1MicroC}
          coulombQ2MicroC={coulombQ2MicroC}
          separationM={separationM}
          lorentzVx={lorentzVx}
          lorentzEy={lorentzEy}
          lorentzBz={lorentzBz}
          unitsSubmode={unitsSubmode}
          selectedQuantity={selectedQuantity}
          averagingRadiusNm={averagingRadiusNm}
          freeChargeDensity={freeChargeDensity}
          boundChargeDensity={boundChargeDensity}
          relBeta={relBeta}
          relEy={relEy}
          relCBz={relCBz}
        />
      }
      rightCalculations={rightCalculations}
      onNavigateTopic={onNavigateTopicTitle}
    />
  );
}
