import { useEffect, useState } from 'react';
import { SIMULATIONS, getSimulationById } from '../../content/registry';
import type { SimulationId } from '../../types/physics';
import {
  evaluateComplexPhasorSum,
  evaluateCurvilinearMetrics,
  evaluateDeltaSifting,
  evaluateFourierSeries,
  evaluateHelmholtzTorus,
  solvePoissonBvp2D,
  verifyIntegralTheoremsDisk,
  type CoordinateSystemId,
  type FieldPresetId,
  type FourierWaveform,
} from '../../services/physics/emMathToolsMath';
import { MathBlock } from '../../components/equations/MathText';
import { ParamControl } from '../../components/simulation/ParamControl';
import {
  type DisplayOptionsState,
  SimulationWorkspace,
} from '../../components/simulation/SimulationWorkspace';
import { EmMathToolsCanvas, type EmMathCanvasMode } from './EmMathToolsCanvas';

interface EmMathToolsLabProps {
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

export function EmMathToolsLab({
  activeSimId,
  onChangeSimId,
  onNavigateTopicTitle,
}: EmMathToolsLabProps) {
  const emMathSims = SIMULATIONS.filter((s) => s.chapterId === 'em-math-tools');
  const simConfig =
    emMathSims.find((s) => s.id === activeSimId) ??
    getSimulationById('em-math-vector-calculus') ??
    emMathSims[0];

  const [displayOptions, setDisplayOptions] = useState<DisplayOptionsState>(DEFAULT_DISPLAY);
  const [isPlaying, setIsPlaying] = useState(true);
  const [speed, setSpeed] = useState(1);
  const [timeS, setTimeS] = useState(0);

  // Lab 1: Vector Calculus
  const [fieldPreset, setFieldPreset] = useState<FieldPresetId>('radial-source');
  const [fieldStrength, setFieldStrength] = useState(1.2);
  const [loopRadius, setLoopRadius] = useState(1.4);

  // Lab 2: Coordinates
  const [coordSystem, setCoordSystem] = useState<CoordinateSystemId>('spherical');
  const [coordQ1, setCoordQ1] = useState(2.0);
  const [coordQ2, setCoordQ2] = useState(1.05);
  const [coordQ3, setCoordQ3] = useState(0.75);

  // Lab 3: Delta, Fourier & Phasor
  const [dfpSubmode, setDfpSubmode] = useState<'delta' | 'fourier' | 'phasor'>('fourier');
  const [deltaEps, setDeltaEps] = useState(0.14);
  const [deltaX0, setDeltaX0] = useState(0.8);
  const [deltaScaleA, setDeltaScaleA] = useState(2.0);
  const [fourierWave, setFourierWave] = useState<FourierWaveform>('square');
  const [fourierN, setFourierN] = useState(7);
  const [phasorAmp1, setPhasorAmp1] = useState(3.0);
  const [phasorAmp2, setPhasorAmp2] = useState(4.0);
  const [phasorPhase2Deg, setPhasorPhase2Deg] = useState(90);
  const [phasorOmega, setPhasorOmega] = useState(2.0);

  // Lab 4: Helmholtz & BVP
  const [bvpSubmode, setBvpSubmode] = useState<'poisson-bvp' | 'helmholtz'>('poisson-bvp');
  const [bvpVTop, setBvpVTop] = useState(10.0);
  const [bvpRho, setBvpRho] = useState(25.0);
  const [helmAlpha, setHelmAlpha] = useState(3.0);
  const [helmBeta, setHelmBeta] = useState(4.0);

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
    setFieldPreset('radial-source');
    setFieldStrength(1.2);
    setLoopRadius(1.4);
    setCoordSystem('spherical');
    setCoordQ1(2.0);
    setCoordQ2(1.05);
    setCoordQ3(0.75);
    setDfpSubmode('fourier');
    setDeltaEps(0.14);
    setDeltaX0(0.8);
    setDeltaScaleA(2.0);
    setFourierWave('square');
    setFourierN(7);
    setPhasorAmp1(3.0);
    setPhasorAmp2(4.0);
    setPhasorPhase2Deg(90);
    setPhasorOmega(2.0);
    setBvpSubmode('poisson-bvp');
    setBvpVTop(10.0);
    setBvpRho(25.0);
    setHelmAlpha(3.0);
    setHelmBeta(4.0);
  };

  let readoutLatex = '';
  let equationCaption = '';

  if (simConfig.id === 'em-math-vector-calculus') {
    const chk = verifyIntegralTheoremsDisk(fieldPreset, loopRadius, fieldStrength, 120);
    readoutLatex = `{\\small \\begin{aligned} R &= ${loopRadius.toFixed(2)}\\text{ m} \\\\ \\Phi_{\\partial D} &= ${chk.boundaryFlux.toFixed(2)} \\\\ \\iint(\\nabla\\cdot\\mathbf{F}) &= ${chk.volumeDivergenceIntegral.toFixed(2)} \\\\ \\Gamma_{\\partial D} &= ${chk.boundaryCirculation.toFixed(2)} \\\\ \\iint(\\nabla\\times\\mathbf{F})_z &= ${chk.surfaceCurlIntegral.toFixed(2)} \\end{aligned}}`;
    equationCaption =
      'Gauss’s Divergence Theorem matches outward boundary flux to integrated divergence; Stokes’/Green’s Theorem matches loop circulation to integrated curl.';
  } else if (simConfig.id === 'em-math-coordinates') {
    const m = evaluateCurvilinearMetrics(coordSystem, coordQ1, coordQ2, coordQ3);
    readoutLatex = `{\\small \\begin{aligned} h_1 &= ${m.scaleFactors[0].toFixed(2)} \\\\ h_2 &= ${m.scaleFactors[1].toFixed(2)} \\\\ h_3 &= ${m.scaleFactors[2].toFixed(2)} \\\\ J &= ${m.jacobianVolumeFactor.toFixed(2)} \\\\ x &= ${m.cartesianPosition.x.toFixed(2)}\\text{ m} \\end{aligned}}`;
    equationCaption =
      'Metric scale factors (h₁, h₂, h₃) stretch coordinate differentials into orthogonal lengths ds_i = h_i dq_i and volume element dτ = J dq₁ dq₂ dq₃.';
  } else if (simConfig.id === 'em-math-delta-fourier-phasor') {
    if (dfpSubmode === 'delta') {
      const res = evaluateDeltaSifting(deltaEps, deltaX0, deltaScaleA);
      readoutLatex = `{\\small \\begin{aligned} \\varepsilon &= ${res.epsilon.toFixed(2)} \\\\ \\int \\delta_\\varepsilon dx &= ${res.totalArea.toFixed(4)} \\\\ \\text{Sifted} &= ${res.siftedIntegral.toFixed(3)} \\\\ f(x_0) &= ${res.exactTarget.toFixed(3)} \\\\ \\text{Scaled} &= ${res.scaledWidthIntegral.toFixed(3)} \\end{aligned}}`;
      equationCaption =
        'Narrowing ε boosts peak height as 1/(ε√2π) while conserving unit area and sifting f(x₀); scaling δ(ax) divides the integral by |a|.';
    } else if (dfpSubmode === 'fourier') {
      const fRes = evaluateFourierSeries(fourierWave, fourierN, 120);
      const pct = (100 * fRes.rmsPowerPartial) / fRes.rmsPowerExact;
      readoutLatex = `{\\small \\begin{aligned} N &= ${fRes.harmonicsN} \\\\ P_{\\text{part}} &= ${fRes.rmsPowerPartial.toFixed(3)} \\\\ P_{\\text{exact}} &= ${fRes.rmsPowerExact.toFixed(3)} \\\\ \\text{Energy} &= ${pct.toFixed(1)}\\% \\end{aligned}}`;
      equationCaption =
        'Parseval’s theorem guarantees total mean-square power converges monotonically to exact waveform power as orthogonal harmonics N increase.';
    } else {
      const ph = evaluateComplexPhasorSum(phasorAmp1, 0, phasorAmp2, phasorPhase2Deg, phasorOmega, timeS);
      readoutLatex = `{\\small \\begin{aligned} |\\tilde{A}_1| &= ${phasorAmp1.toFixed(1)} \\\\ |\\tilde{A}_2| &= ${phasorAmp2.toFixed(1)} \\\\ |\\tilde{A}_{\\text{tot}}| &= ${ph.sumAmplitude.toFixed(2)} \\\\ \\phi_{\\text{tot}} &= ${ph.sumPhaseDeg.toFixed(1)}^\\circ \\end{aligned}}`;
      equationCaption =
        'Superposing time-harmonic signals reduces trigonometric identities to vector addition of static complex phasors Ã₁ + Ã₂ in the Argand plane.';
    }
  } else {
    if (bvpSubmode === 'poisson-bvp') {
      const res = solvePoissonBvp2D({ gridSize: 17, vTop: bvpVTop, rhoCenter: bvpRho, iterations: 180 });
      const resStr =
        res.maxResidual < 1e-9
          ? '< 10^{-9}'
          : (() => {
              const [m, exp] = res.maxResidual.toExponential(1).split('e');
              return `${m}\\times 10^{${Number(exp)}}`;
            })();
      readoutLatex = `{\\small \\begin{aligned} V_{\\text{top}} &= ${bvpVTop.toFixed(1)}\\text{ V} \\\\ \\rho_0 &= ${bvpRho.toFixed(0)} \\\\ V_{\\text{center}} &= ${res.centerPotential.toFixed(2)}\\text{ V} \\\\ |r|_{\\max} &${res.maxResidual < 1e-9 ? '' : '= '}${resStr} \\end{aligned}}`;
      equationCaption =
        'With ρ₀ = 0 (Laplace), center voltage equals exact boundary symmetry weighted mean (2.5 V when V_top = 10 V); positive ρ₀ raises an interior potential dome.';
    } else {
      const helm = evaluateHelmholtzTorus(helmAlpha, helmBeta);
      readoutLatex = `{\\small \\begin{aligned} \\alpha_{\\text{irr}} &= ${helmAlpha.toFixed(1)} \\\\ \\beta_{\\text{sol}} &= ${helmBeta.toFixed(1)} \\\\ f_{\\text{irr}} &= ${(helm.irrotationalFraction * 100).toFixed(1)}\\% \\\\ f_{\\text{sol}} &= ${(helm.solenoidalFraction * 100).toFixed(1)}\\% \\end{aligned}}`;
      equationCaption =
        'Helmholtz decomposition splits any smooth field into L²-orthogonal irrotational (−∇U) and solenoidal (∇×W) sectors whose energies add directly.';
    }
  }

  const leftControls = (
    <div className="space-y-4">
      {simConfig.id === 'em-math-vector-calculus' && (
        <>
          <div className="space-y-1.5">
            <label htmlFor="em-field-preset" className="text-xs font-semibold text-slate-600 uppercase tracking-wide block">
              Vector Field Preset
            </label>
            <select
              id="em-field-preset"
              value={fieldPreset}
              onChange={(e) => setFieldPreset(e.target.value as FieldPresetId)}
              className="w-full h-9 px-2.5 rounded-lg border border-slate-200 bg-white text-xs font-semibold text-slate-900 focus:border-blue-500 focus:outline-none"
            >
              <option value="radial-source">Radial Source (∇·F &gt; 0, ∇×F = 0)</option>
              <option value="vortex-curl">Vortex Swirl (∇·F = 0, ∇×F ≠ 0)</option>
              <option value="saddle-strain">Hyperbolic Saddle + Swirl</option>
              <option value="dipole-potential">Regularized Dipole (−∇φ)</option>
            </select>
          </div>
          <ParamControl
            id="em-field-strength"
            label="Field Strength k"
            value={fieldStrength}
            min={0.5}
            max={2.5}
            step={0.1}
            onChange={setFieldStrength}
          />
          <ParamControl
            id="em-loop-radius"
            label="Boundary Loop Radius R"
            value={loopRadius}
            min={0.5}
            max={2.1}
            step={0.1}
            unit="m"
            onChange={setLoopRadius}
          />
        </>
      )}

      {simConfig.id === 'em-math-coordinates' && (
        <>
          <div className="grid grid-cols-3 gap-1">
            {(['cartesian', 'cylindrical', 'spherical'] as const).map((sys) => (
              <button
                key={sys}
                type="button"
                onClick={() => {
                  setCoordSystem(sys);
                  if (sys === 'cartesian') {
                    setCoordQ1(1.5);
                    setCoordQ2(1.2);
                    setCoordQ3(1.0);
                  } else if (sys === 'cylindrical') {
                    setCoordQ1(2.0);
                    setCoordQ2(0.85);
                    setCoordQ3(1.2);
                  } else {
                    setCoordQ1(2.2);
                    setCoordQ2(0.95);
                    setCoordQ3(0.75);
                  }
                }}
                className={`px-1.5 py-1.5 rounded-lg text-[11px] font-semibold border capitalize transition-colors ${
                  coordSystem === sys
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                }`}
              >
                {sys === 'cylindrical' ? 'Cylindr.' : sys}
              </button>
            ))}
          </div>

          <ParamControl
            id="em-coord-q1"
            label={coordSystem === 'cartesian' ? 'x' : coordSystem === 'cylindrical' ? 'Radius ρ' : 'Radius r'}
            value={coordQ1}
            min={coordSystem === 'cartesian' ? -2.0 : 0.4}
            max={2.6}
            step={0.1}
            unit="m"
            onChange={setCoordQ1}
          />
          <ParamControl
            id="em-coord-q2"
            label={coordSystem === 'cartesian' ? 'y' : coordSystem === 'cylindrical' ? 'Azimuth φ' : 'Polar θ'}
            value={coordQ2}
            min={coordSystem === 'cartesian' ? -2.0 : coordSystem === 'spherical' ? 0.25 : 0}
            max={coordSystem === 'cartesian' ? 2.0 : coordSystem === 'spherical' ? 2.9 : 6.2}
            step={0.05}
            unit={coordSystem === 'cartesian' ? 'm' : 'rad'}
            onChange={setCoordQ2}
          />
          <ParamControl
            id="em-coord-q3"
            label={coordSystem === 'spherical' ? 'Azimuth φ' : 'Height z'}
            value={coordQ3}
            min={coordSystem === 'spherical' ? 0 : -1.5}
            max={coordSystem === 'spherical' ? 6.2 : 2.0}
            step={0.05}
            unit={coordSystem === 'spherical' ? 'rad' : 'm'}
            onChange={setCoordQ3}
          />
        </>
      )}

      {simConfig.id === 'em-math-delta-fourier-phasor' && (
        <>
          <div className="grid grid-cols-3 gap-1">
            {(
              [
                ['delta', 'Delta δ'],
                ['fourier', 'Fourier'],
                ['phasor', 'Phasors'],
              ] as const
            ).map(([k, label]) => (
              <button
                key={k}
                type="button"
                onClick={() => setDfpSubmode(k)}
                className={`px-1.5 py-1.5 rounded-lg text-[11px] font-semibold border transition-colors ${
                  dfpSubmode === k
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {dfpSubmode === 'delta' ? (
            <>
              <ParamControl
                id="em-delta-eps"
                label="Width ε"
                value={deltaEps}
                min={0.05}
                max={0.45}
                step={0.01}
                onChange={setDeltaEps}
              />
              <ParamControl
                id="em-delta-x0"
                label="Center x₀"
                value={deltaX0}
                min={-1.8}
                max={1.8}
                step={0.1}
                onChange={setDeltaX0}
              />
              <ParamControl
                id="em-delta-scale"
                label="Scaling Factor a"
                value={deltaScaleA}
                min={1.0}
                max={3.5}
                step={0.5}
                onChange={setDeltaScaleA}
              />
            </>
          ) : dfpSubmode === 'fourier' ? (
            <>
              <div className="grid grid-cols-3 gap-1">
                {(['square', 'sawtooth', 'triangle'] as const).map((wv) => (
                  <button
                    key={wv}
                    type="button"
                    onClick={() => setFourierWave(wv)}
                    className={`px-1.5 py-1.5 rounded-lg text-[11px] font-semibold border capitalize transition-colors ${
                      fourierWave === wv
                        ? 'bg-blue-600 text-white border-blue-600'
                        : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    {wv}
                  </button>
                ))}
              </div>
              <ParamControl
                id="em-fourier-n"
                label="Harmonics N"
                value={fourierN}
                min={1}
                max={25}
                step={1}
                onChange={setFourierN}
              />
            </>
          ) : (
            <>
              <ParamControl
                id="em-phasor-a1"
                label="Amplitude A₁"
                value={phasorAmp1}
                min={0.5}
                max={5.0}
                step={0.5}
                onChange={setPhasorAmp1}
              />
              <ParamControl
                id="em-phasor-a2"
                label="Amplitude A₂"
                value={phasorAmp2}
                min={0.5}
                max={5.0}
                step={0.5}
                onChange={setPhasorAmp2}
              />
              <ParamControl
                id="em-phasor-ph2"
                label="Phase Lag φ₂"
                value={phasorPhase2Deg}
                min={-180}
                max={180}
                step={15}
                unit="°"
                onChange={setPhasorPhase2Deg}
              />
              <ParamControl
                id="em-phasor-omega"
                label="Frequency ω"
                value={phasorOmega}
                min={0.5}
                max={4.0}
                step={0.5}
                unit="rad/s"
                onChange={setPhasorOmega}
              />
            </>
          )}
        </>
      )}

      {simConfig.id === 'em-math-helmholtz-bvp' && (
        <>
          <div className="grid grid-cols-2 gap-1.5">
            {(
              [
                ['poisson-bvp', 'Laplace / Poisson'],
                ['helmholtz', 'Helmholtz Split'],
              ] as const
            ).map(([k, label]) => (
              <button
                key={k}
                type="button"
                onClick={() => setBvpSubmode(k)}
                className={`px-2 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                  bvpSubmode === k
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {bvpSubmode === 'poisson-bvp' ? (
            <>
              <ParamControl
                id="em-bvp-vtop"
                label="Top Plate Voltage V_top"
                value={bvpVTop}
                min={0}
                max={20}
                step={1}
                unit="V"
                onChange={setBvpVTop}
              />
              <ParamControl
                id="em-bvp-rho"
                label="Interior Charge ρ₀/ε₀"
                value={bvpRho}
                min={-40}
                max={60}
                step={5}
                onChange={setBvpRho}
              />
            </>
          ) : (
            <>
              <ParamControl
                id="em-helm-alpha"
                label="Irrotational Weight α"
                value={helmAlpha}
                min={0}
                max={5}
                step={0.5}
                onChange={setHelmAlpha}
              />
              <ParamControl
                id="em-helm-beta"
                label="Solenoidal Weight β"
                value={helmBeta}
                min={0}
                max={5}
                step={0.5}
                onChange={setHelmBeta}
              />
            </>
          )}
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
      allSimulations={emMathSims}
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
        <EmMathToolsCanvas
          mode={simConfig.id as EmMathCanvasMode}
          timeS={timeS}
          displayOptions={displayOptions}
          fieldPreset={fieldPreset}
          fieldStrength={fieldStrength}
          loopRadius={loopRadius}
          coordSystem={coordSystem}
          coordQ1={coordQ1}
          coordQ2={coordQ2}
          coordQ3={coordQ3}
          dfpSubmode={dfpSubmode}
          deltaEps={deltaEps}
          deltaX0={deltaX0}
          deltaScaleA={deltaScaleA}
          fourierWave={fourierWave}
          fourierN={fourierN}
          phasorAmp1={phasorAmp1}
          phasorAmp2={phasorAmp2}
          phasorPhase2Deg={phasorPhase2Deg}
          phasorOmega={phasorOmega}
          bvpSubmode={bvpSubmode}
          bvpVTop={bvpVTop}
          bvpRho={bvpRho}
          helmAlpha={helmAlpha}
          helmBeta={helmBeta}
        />
      }
      rightCalculations={rightCalculations}
      onNavigateTopic={onNavigateTopicTitle}
    />
  );
}
