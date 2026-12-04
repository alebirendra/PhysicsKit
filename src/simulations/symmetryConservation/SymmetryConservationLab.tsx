import { useEffect, useState } from 'react';
import { SIMULATIONS, getSimulationById } from '../../content/registry';
import type { SimulationId } from '../../types/physics';
import {
  solveContinuousNoetherShift,
  solveEmGaugeTransform,
  solveHelicalScrewSymmetry,
  solveLaplaceRungeLenz,
  solveTimeTranslationEnergy,
  solveTwoBodySymmetries,
  type TwoBodySymmetryRegime,
} from '../../services/physics/symmetryConservationMath';
import { MathBlock } from '../../components/equations/MathText';
import { ParamControl } from '../../components/simulation/ParamControl';
import {
  type DisplayOptionsState,
  SimulationWorkspace,
} from '../../components/simulation/SimulationWorkspace';
import {
  type GaugeFocusMode,
  type GeneralizedFocusMode,
  type NoetherFocusMode,
  type SpacetimeFocusMode,
  SymmetryConservationCanvas,
  type SymmetryCanvasMode,
} from './SymmetryConservationCanvas';

interface SymmetryConservationLabProps {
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

export function SymmetryConservationLab({
  activeSimId,
  onChangeSimId,
  onNavigateTopicTitle,
}: SymmetryConservationLabProps) {
  const sims25 = SIMULATIONS.filter((s) => s.chapterId === 'symmetry-conservation');
  const simConfig =
    sims25.find((s) => s.id === activeSimId) ??
    getSimulationById('sc-continuous-noether') ??
    sims25[0];

  const [displayOptions, setDisplayOptions] = useState<DisplayOptionsState>(DEFAULT_DISPLAY);
  const [isPlaying, setIsPlaying] = useState(true);
  const [animationSpeed, setAnimationSpeed] = useState(1);
  const [timeS, setTimeS] = useState(0);

  // 1. Continuous & Noether
  const [noetherFocus, setNoetherFocus] = useState<NoetherFocusMode>('galilean-boost');
  const [noetherMassKg, setNoetherMassKg] = useState(2.0);
  const [noetherSpringK, setNoetherSpringK] = useState(0);
  const [noetherX0M, setNoetherX0M] = useState(1.5);
  const [noetherV0Ms, setNoetherV0Ms] = useState(2.8);

  // 2. Spacetime Conservations
  const [spacetimeFocus, setSpacetimeFocus] = useState<SpacetimeFocusMode>('time-energy');
  const [timeK0Nm, setTimeK0Nm] = useState(10);
  const [timeModAlpha, setTimeModAlpha] = useState(0);
  const [timeDriveOmega, setTimeDriveOmega] = useState(2.2);
  const [twoBodyRegime, setTwoBodyRegime] = useState<TwoBodySymmetryRegime>('isotropic-trap');
  const [twoBodyKExt, setTwoBodyKExt] = useState(3.0);
  const [twoBodyKInt, setTwoBodyKInt] = useState(8.0);

  // 3. Gauge Invariance
  const [gaugeFocus, setGaugeFocus] = useState<GaugeFocusMode>('em-gauge');
  const [gaugeMixGamma, setGaugeMixGamma] = useState(0.5);
  const [gaugeScalarShiftV, setGaugeScalarShiftV] = useState(1.5);
  const [gaugeBzT, setGaugeBzT] = useState(1.5);
  const [gaugeEyVm, setGaugeEyVm] = useState(1.2);
  const [totalDerivScaleC, setTotalDerivScaleC] = useState(1.4);

  // 4. Generalized Conservation Laws
  const [genFocus, setGenFocus] = useState<GeneralizedFocusMode>('lrl-orbit');
  const [lrlDeltaPert, setLrlDeltaPert] = useState(0);
  const [lrlEccentricity, setLrlEccentricity] = useState(0.45);
  const [lrlMu, setLrlMu] = useState(4.0);
  const [helixPitchAlpha, setHelixPitchAlpha] = useState(0.5);
  const [helixU0J, setHelixU0J] = useState(2.5);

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
    setNoetherMassKg(2.0);
    setNoetherSpringK(0);
    setNoetherX0M(1.5);
    setNoetherV0Ms(2.8);
    setTimeK0Nm(10);
    setTimeModAlpha(0);
    setTimeDriveOmega(2.2);
    setTwoBodyRegime('isotropic-trap');
    setTwoBodyKExt(3.0);
    setTwoBodyKInt(8.0);
    setGaugeMixGamma(0.5);
    setGaugeScalarShiftV(1.5);
    setGaugeBzT(1.5);
    setGaugeEyVm(1.2);
    setTotalDerivScaleC(1.4);
    setLrlDeltaPert(0);
    setLrlEccentricity(0.45);
    setLrlMu(4.0);
    setHelixPitchAlpha(0.5);
    setHelixU0J(2.5);
  };

  if (!simConfig) return null;

  // Compute live readouts
  let readoutLatex = '';
  let equationCaption = '';

  if (simConfig.id === 'sc-continuous-noether') {
    const tMax = 5.0;
    const res = solveContinuousNoetherShift({
      mode: noetherFocus,
      massKg: noetherMassKg,
      springK: noetherSpringK,
      x0M: noetherX0M,
      v0Ms: noetherV0Ms,
      tMaxS: tMax,
      steps: 180,
    });
    const idx = getSampleIndex(timeS, tMax, res.points.length);
    const cur = res.points[idx];
    readoutLatex =
      noetherFocus === 'galilean-boost'
        ? `\\begin{aligned} Q &= pt - mx = ${cur.noetherCharge.toFixed(2)} \\\\ \\delta L/\\epsilon &= ${cur.deltaLOverEps.toFixed(2)}\\text{ N} \\\\ \\Delta Q_{\\max} &= ${res.maxChargeDrift.toExponential(1)} \\end{aligned}`
        : `\\begin{aligned} p(t) &= ${cur.p.toFixed(2)}\\text{ kg}\\!\\cdot\\!\\text{m/s} \\\\ \\delta L/\\epsilon &= ${cur.deltaLOverEps.toFixed(2)}\\text{ N} \\\\ \\text{Sym} &= ${res.isExactSymmetry ? '\\text{Exact}' : '\\text{Broken}'} \\end{aligned}`;
    equationCaption =
      noetherFocus === 'galilean-boost'
        ? 'Galilean boosts shift L by d(mx)/dt, so Noether charge Q = pt − mx stays exact.'
        : 'Setting k = 0 restores spatial translation symmetry and freezes momentum p.';
  } else if (simConfig.id === 'sc-spacetime-conservations') {
    if (spacetimeFocus === 'time-energy') {
      const tMax = 6.0;
      const res = solveTimeTranslationEnergy({
        massKg: 1.0,
        k0Nm: timeK0Nm,
        modAlpha: timeModAlpha,
        driveOmegaRadS: timeDriveOmega,
        x0M: 1.15,
        v0Ms: 0.4,
        tMaxS: tMax,
        steps: 240,
      });
      const idx = getSampleIndex(timeS, tMax, res.points.length);
      const cur = res.points[idx];
      readoutLatex = `\\begin{aligned} h(t) &= ${cur.energyJ.toFixed(2)}\\text{ J} \\\\ -\\frac{\\partial L}{\\partial t} &= ${cur.negPartialLPartialT.toFixed(2)}\\text{ W} \\\\ \\Delta E_{\\max} &= ${res.maxEnergyDrift.toFixed(2)}\\text{ J} \\end{aligned}`;
      equationCaption =
        'When modulation α = 0, ∂L/∂t = 0 and energy h(t) remains completely constant.';
    } else {
      const tMax = 5.5;
      const res = solveTwoBodySymmetries({
        regime: twoBodyRegime,
        m1Kg: 1.2,
        m2Kg: 1.8,
        kIntNm: twoBodyKInt,
        r0M: 1.1,
        kExtNm: twoBodyKExt,
        tMaxS: tMax,
        steps: 240,
      });
      const idx = getSampleIndex(timeS, tMax, res.points.length);
      const cur = res.points[idx];
      readoutLatex = `\\begin{aligned} P_x &= ${cur.pxTot.toFixed(2)} \\; (${res.pConserved ? '\\text{const}' : '\\text{varies}'}) \\\\ L_z &= ${cur.lzTot.toFixed(2)} \\; (${res.lzConserved ? '\\text{const}' : '\\text{varies}'}) \\\\ E &= ${cur.energyJ.toFixed(2)}\\text{ J} \\end{aligned}`;
      equationCaption =
        'An isotropic trap breaks translation (P) while keeping rotation (L_z) intact.';
    }
  } else if (simConfig.id === 'sc-gauge-invariance') {
    if (gaugeFocus === 'em-gauge') {
      const tMax = 4.5;
      const res = solveEmGaugeTransform({
        chargeC: 1.0,
        massKg: 1.0,
        eyVm: gaugeEyVm,
        bzT: gaugeBzT,
        vx0Ms: 1.8,
        vy0Ms: 0.5,
        gaugeMixGamma: gaugeMixGamma,
        scalarShiftV: gaugeScalarShiftV,
        tMaxS: tMax,
        steps: 200,
      });
      const idx = getSampleIndex(timeS, tMax, res.points.length);
      const cur = res.points[idx];
      readoutLatex = `\\begin{aligned} (x, y) &= (${cur.x.toFixed(2)},\\, ${cur.y.toFixed(2)})\\text{ m} \\\\ p_x\' &= ${cur.pxCanon.toFixed(2)}\\;(p_0=${cur.pxBase.toFixed(2)}) \\\\ L\' - L &= ${cur.qDchiDt.toFixed(2)}\\text{ W} \\end{aligned}`;
      equationCaption =
        'Changing γ or φ shift modifies A′, p′, and L′ while leaving physical path r(t) invariant.';
    } else {
      const tMax = 5.0;
      const simT = Number.isFinite(timeS) ? ((timeS % tMax) + tMax) % tMax : 0;
      const x = 1.2 * Math.cos(2.0 * simT);
      const v = -2.4 * Math.sin(2.0 * simT);
      const lBase = 0.5 * v * v - 2.0 * x * x;
      const dLam = totalDerivScaleC * x * v;
      readoutLatex = `\\begin{aligned} L &= ${lBase.toFixed(2)}\\text{ J} \\\\ L\' &= ${(lBase + dLam).toFixed(2)}\\text{ J} \\\\ p\' &= ${(v + totalDerivScaleC * x).toFixed(2)} \\end{aligned}`;
      equationCaption =
        'Adding d(½cx²)/dt shifts both L and canonical momentum p without altering x(t).';
    }
  } else {
    if (genFocus === 'lrl-orbit') {
      const tMax = 10.0;
      const res = solveLaplaceRungeLenz({
        massKg: 1.0,
        muParam: lrlMu,
        deltaPert: lrlDeltaPert,
        rPeriM: 0.75,
        eccentricityTarget: lrlEccentricity,
        tMaxS: tMax,
        steps: 900,
      });
      const idx = getSampleIndex(timeS, tMax, res.points.length);
      const cur = res.points[idx];
      readoutLatex = `\\begin{aligned} |\\mathbf{A}| &= ${cur.lrlMag.toFixed(2)} \\\\ \\phi_{\\text{LRL}} &= ${cur.lrlAngleDeg.toFixed(1)}^\\circ \\\\ L_z &= ${cur.lz.toFixed(2)} \\end{aligned}`;
      equationCaption =
        'Pure 1/r (δ = 0) locks A in place; nonzero δ/r² breaks hidden symmetry and precesses.';
    } else {
      const tMax = 6.0;
      const res = solveHelicalScrewSymmetry({
        massKg: 1.0,
        radiusM: 0.9,
        pitchAlphaMPerRad: helixPitchAlpha,
        u0J: helixU0J,
        phiDot0RadS: 2.1,
        vz0Ms: 0.7,
        tMaxS: tMax,
        steps: 240,
      });
      const idx = getSampleIndex(timeS, tMax, res.points.length);
      const cur = res.points[idx];
      readoutLatex = `\\begin{aligned} Q_{\\text{helix}} &= ${cur.qHelix.toFixed(2)} \\\\ (p_\\phi, p_z) &= (${cur.pPhi.toFixed(2)},\\,${cur.pz.toFixed(2)}) \\\\ \\Delta Q_{\\max} &= ${res.qHelixDrift.toExponential(1)} \\end{aligned}`;
      equationCaption =
        'Screw symmetry couples φ and z so Q_helix stays conserved while p_φ and p_z vary.';
    }
  }

  const controlsNode = (
    <div className="space-y-4">
      {simConfig.id === 'sc-continuous-noether' && (
        <>
          <div className="grid grid-cols-2 gap-1.5 p-1 rounded-lg bg-slate-100">
            <button
              type="button"
              onClick={() => setNoetherFocus('galilean-boost')}
              className={`px-2 py-1.5 rounded-md text-xs font-semibold transition-colors ${
                noetherFocus === 'galilean-boost'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Galilean Boost
            </button>
            <button
              type="button"
              onClick={() => setNoetherFocus('space-translation')}
              className={`px-2 py-1.5 rounded-md text-xs font-semibold transition-colors ${
                noetherFocus === 'space-translation'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Space Shift
            </button>
          </div>

          <ParamControl
            id="sc-noether-mass"
            label="Particle mass m"
            value={noetherMassKg}
            min={0.5}
            max={5.0}
            step={0.5}
            unit="kg"
            onChange={setNoetherMassKg}
          />
          {noetherFocus === 'space-translation' && (
            <ParamControl
              id="sc-noether-k"
              label="Trap spring k (0 = free)"
              value={noetherSpringK}
              min={0}
              max={16}
              step={1}
              unit="N/m"
              onChange={setNoetherSpringK}
            />
          )}
          <ParamControl
            id="sc-noether-x0"
            label="Initial position x₀"
            value={noetherX0M}
            min={-3.0}
            max={3.0}
            step={0.5}
            unit="m"
            onChange={setNoetherX0M}
          />
          <ParamControl
            id="sc-noether-v0"
            label="Initial velocity v₀"
            value={noetherV0Ms}
            min={0.5}
            max={4.5}
            step={0.5}
            unit="m/s"
            onChange={setNoetherV0Ms}
          />
        </>
      )}

      {simConfig.id === 'sc-spacetime-conservations' && (
        <>
          <div className="grid grid-cols-2 gap-1.5 p-1 rounded-lg bg-slate-100">
            <button
              type="button"
              onClick={() => setSpacetimeFocus('time-energy')}
              className={`px-2 py-1.5 rounded-md text-xs font-semibold transition-colors ${
                spacetimeFocus === 'time-energy'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Time &amp; Energy
            </button>
            <button
              type="button"
              onClick={() => setSpacetimeFocus('space-rotation')}
              className={`px-2 py-1.5 rounded-md text-xs font-semibold transition-colors ${
                spacetimeFocus === 'space-rotation'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              2-Body P &amp; L
            </button>
          </div>

          {spacetimeFocus === 'time-energy' ? (
            <>
              <ParamControl
                id="sc-time-k0"
                label="Base stiffness k₀"
                value={timeK0Nm}
                min={4}
                max={20}
                step={2}
                unit="N/m"
                onChange={setTimeK0Nm}
              />
              <ParamControl
                id="sc-time-alpha"
                label="Modulation α (0 = const)"
                value={timeModAlpha}
                min={0}
                max={0.7}
                step={0.1}
                unit=""
                onChange={setTimeModAlpha}
              />
              <ParamControl
                id="sc-time-omega"
                label="Drive frequency Ω"
                value={timeDriveOmega}
                min={0.8}
                max={4.0}
                step={0.2}
                unit="rad/s"
                onChange={setTimeDriveOmega}
              />
            </>
          ) : (
            <>
              <div className="grid grid-cols-3 gap-1 p-1 rounded-lg bg-slate-100">
                {(
                  [
                    { id: 'free-space', label: 'Free' },
                    { id: 'isotropic-trap', label: 'Isotropic' },
                    { id: 'anisotropic-trap', label: 'Aniso' },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setTwoBodyRegime(opt.id)}
                    className={`px-1.5 py-1.5 rounded-md text-[11px] font-semibold transition-colors ${
                      twoBodyRegime === opt.id
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
              <ParamControl
                id="sc-2body-kint"
                label="Internal spring k_int"
                value={twoBodyKInt}
                min={2}
                max={16}
                step={1}
                unit="N/m"
                onChange={setTwoBodyKInt}
              />
              {twoBodyRegime !== 'free-space' && (
                <ParamControl
                  id="sc-2body-kext"
                  label="External trap k_ext"
                  value={twoBodyKExt}
                  min={1}
                  max={8}
                  step={0.5}
                  unit="N/m"
                  onChange={setTwoBodyKExt}
                />
              )}
            </>
          )}
        </>
      )}

      {simConfig.id === 'sc-gauge-invariance' && (
        <>
          <div className="grid grid-cols-2 gap-1.5 p-1 rounded-lg bg-slate-100">
            <button
              type="button"
              onClick={() => setGaugeFocus('em-gauge')}
              className={`px-2 py-1.5 rounded-md text-xs font-semibold transition-colors ${
                gaugeFocus === 'em-gauge'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              EM Gauge χ
            </button>
            <button
              type="button"
              onClick={() => setGaugeFocus('total-derivative')}
              className={`px-2 py-1.5 rounded-md text-xs font-semibold transition-colors ${
                gaugeFocus === 'total-derivative'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              L + dΛ/dt
            </button>
          </div>

          {gaugeFocus === 'em-gauge' ? (
            <>
              <ParamControl
                id="sc-gauge-gamma"
                label="Gauge mix γ (0 Landau → 1 Sym)"
                value={gaugeMixGamma}
                min={0}
                max={1}
                step={0.1}
                unit=""
                onChange={setGaugeMixGamma}
              />
              <ParamControl
                id="sc-gauge-dphi"
                label="Scalar shift Δφ"
                value={gaugeScalarShiftV}
                min={-3}
                max={3}
                step={0.5}
                unit="V"
                onChange={setGaugeScalarShiftV}
              />
              <ParamControl
                id="sc-gauge-bz"
                label="Magnetic field B_z"
                value={gaugeBzT}
                min={0.8}
                max={2.5}
                step={0.1}
                unit="T"
                onChange={setGaugeBzT}
              />
              <ParamControl
                id="sc-gauge-ey"
                label="Electric field E_y"
                value={gaugeEyVm}
                min={0}
                max={2.5}
                step={0.2}
                unit="V/m"
                onChange={setGaugeEyVm}
              />
            </>
          ) : (
            <ParamControl
              id="sc-gauge-c"
              label="Gauge coefficient c"
              value={totalDerivScaleC}
              min={-3}
              max={3}
              step={0.2}
              unit="kg/s"
              onChange={setTotalDerivScaleC}
            />
          )}
        </>
      )}

      {simConfig.id === 'sc-generalized-invariants' && (
        <>
          <div className="grid grid-cols-2 gap-1.5 p-1 rounded-lg bg-slate-100">
            <button
              type="button"
              onClick={() => setGenFocus('lrl-orbit')}
              className={`px-2 py-1.5 rounded-md text-xs font-semibold transition-colors ${
                genFocus === 'lrl-orbit'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              LRL Vector
            </button>
            <button
              type="button"
              onClick={() => setGenFocus('helical-screw')}
              className={`px-2 py-1.5 rounded-md text-xs font-semibold transition-colors ${
                genFocus === 'helical-screw'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Helical Q
            </button>
          </div>

          {genFocus === 'lrl-orbit' ? (
            <>
              <ParamControl
                id="sc-lrl-delta"
                label="1/r² perturbation δ"
                value={lrlDeltaPert}
                min={0}
                max={0.5}
                step={0.05}
                unit=""
                onChange={setLrlDeltaPert}
              />
              <ParamControl
                id="sc-lrl-ecc"
                label="Orbital eccentricity e"
                value={lrlEccentricity}
                min={0.1}
                max={0.65}
                step={0.05}
                unit=""
                onChange={setLrlEccentricity}
              />
              <ParamControl
                id="sc-lrl-mu"
                label="Central μ = GM"
                value={lrlMu}
                min={2}
                max={7}
                step={0.5}
                unit="m³/s²"
                onChange={setLrlMu}
              />
            </>
          ) : (
            <>
              <ParamControl
                id="sc-helix-alpha"
                label="Screw pitch α"
                value={helixPitchAlpha}
                min={0.2}
                max={1.2}
                step={0.1}
                unit="m/rad"
                onChange={setHelixPitchAlpha}
              />
              <ParamControl
                id="sc-helix-u0"
                label="Helix barrier U₀"
                value={helixU0J}
                min={0.5}
                max={5.0}
                step={0.5}
                unit="J"
                onChange={setHelixU0J}
              />
            </>
          )}
        </>
      )}
    </div>
  );

  const readoutNode = (
    <div className="space-y-3">
      <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
        <div className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide mb-1.5">
          Live Conservation Readouts
        </div>
        <MathBlock latex={readoutLatex} displayMode={false} />
      </div>
      <p className="text-xs text-slate-600 leading-relaxed">{equationCaption}</p>
    </div>
  );

  return (
    <SimulationWorkspace
      config={simConfig}
      allSimulations={sims25}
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
      supportsComponentsToggle={simConfig.id === 'sc-gauge-invariance'}
      leftControls={controlsNode}
      centerCanvas={
        <SymmetryConservationCanvas
          mode={simConfig.id as SymmetryCanvasMode}
          timeS={timeS}
          isPlaying={isPlaying}
          displayOptions={displayOptions}
          noetherFocus={noetherFocus}
          noetherMassKg={noetherMassKg}
          noetherSpringK={noetherSpringK}
          noetherX0M={noetherX0M}
          noetherV0Ms={noetherV0Ms}
          spacetimeFocus={spacetimeFocus}
          timeK0Nm={timeK0Nm}
          timeModAlpha={timeModAlpha}
          timeDriveOmega={timeDriveOmega}
          twoBodyRegime={twoBodyRegime}
          twoBodyKExt={twoBodyKExt}
          twoBodyKInt={twoBodyKInt}
          gaugeFocus={gaugeFocus}
          gaugeMixGamma={gaugeMixGamma}
          gaugeScalarShiftV={gaugeScalarShiftV}
          gaugeBzT={gaugeBzT}
          gaugeEyVm={gaugeEyVm}
          totalDerivScaleC={totalDerivScaleC}
          genFocus={genFocus}
          lrlDeltaPert={lrlDeltaPert}
          lrlEccentricity={lrlEccentricity}
          lrlMu={lrlMu}
          helixPitchAlpha={helixPitchAlpha}
          helixU0J={helixU0J}
        />
      }
      rightCalculations={readoutNode}
      onNavigateTopic={onNavigateTopicTitle}
    />
  );
}
