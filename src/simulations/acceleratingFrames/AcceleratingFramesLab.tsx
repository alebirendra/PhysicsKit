import { useEffect, useState } from 'react';
import { SIMULATIONS, getSimulationById } from '../../content/registry';
import type { SimulationId } from '../../types/physics';
import {
  solveRotatingFrameKinematics,
  solveRotatingPlatformMotion,
  solveTerrestrialCoriolisAndFoucault,
  solveTranslatingAccelFrame,
} from '../../services/physics/acceleratingFramesMath';
import { formatNum } from '../../services/physics/vectorMath';
import { MathBlock } from '../../components/equations/MathText';
import { ParamControl } from '../../components/simulation/ParamControl';
import {
  type DisplayOptionsState,
  SimulationWorkspace,
} from '../../components/simulation/SimulationWorkspace';
import {
  AcceleratingFramesCanvas,
  type AcceleratingFramesCanvasMode,
  type EarthFocusMode,
} from './AcceleratingFramesCanvas';

interface AcceleratingFramesLabProps {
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

export function AcceleratingFramesLab({
  activeSimId,
  onChangeSimId,
  onNavigateTopicTitle,
}: AcceleratingFramesLabProps) {
  const sims22 = SIMULATIONS.filter((s) => s.chapterId === 'accelerating-frames');
  const simConfig =
    sims22.find((s) => s.id === activeSimId) ??
    getSimulationById('af-translating-elevator') ??
    sims22[0];

  const [displayOptions, setDisplayOptions] = useState<DisplayOptionsState>(DEFAULT_DISPLAY);
  const [isPlaying, setIsPlaying] = useState(true);
  const [animationSpeed, setAnimationSpeed] = useState(1);
  const [timeS, setTimeS] = useState(0);

  // Translating / accelerating elevator + plumb bob
  const [massKg, setMassKg] = useState(2.0);
  const [a0xMS2, setA0xMS2] = useState(3.5);
  const [a0yMS2, setA0yMS2] = useState(1.5);

  // Rotating frame kinematics & platform puck
  const [omegaRadS, setOmegaRadS] = useState(2.0);
  const [alphaRadS2, setAlphaRadS2] = useState(1.0);
  const [radiusM, setRadiusM] = useState(2.5);
  const [vRelMagMS, setVRelMagMS] = useState(3.0);
  const [vRelAngleDeg, setVRelAngleDeg] = useState(90);
  const [vRad0MS, setVRad0MS] = useState(1.5);
  const [vTan0MS, setVTan0MS] = useState(0.5);
  const [muStatic, setMuStatic] = useState(0.4);

  // Terrestrial applications
  const [earthFocus, setEarthFocus] = useState<EarthFocusMode>('foucault');
  const [latitudeDeg, setLatitudeDeg] = useState(45);
  const [dropHeightM, setDropHeightM] = useState(150);
  const [pendulumLengthM, setPendulumLengthM] = useState(67);
  const [pressureGradPaPerM, setPressureGradPaPerM] = useState(0.002);

  useEffect(() => {
    if (!isPlaying) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      setTimeS((t) => t + dt * animationSpeed);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [isPlaying, animationSpeed]);

  const handleReset = () => {
    setTimeS(0);
    setMassKg(2.0);
    setA0xMS2(3.5);
    setA0yMS2(1.5);
    setOmegaRadS(2.0);
    setAlphaRadS2(1.0);
    setRadiusM(2.5);
    setVRelMagMS(3.0);
    setVRelAngleDeg(90);
    setVRad0MS(1.5);
    setVTan0MS(0.5);
    setMuStatic(0.4);
    setLatitudeDeg(45);
    setDropHeightM(150);
    setPendulumLengthM(67);
    setPressureGradPaPerM(0.002);
  };

  const transRes = solveTranslatingAccelFrame({ massKg, a0xMS2, a0yMS2 });
  const phi = (vRelAngleDeg * Math.PI) / 180;
  const rotRes = solveRotatingFrameKinematics({
    massKg,
    rM: { x: radiusM, y: 0, z: 0 },
    vRelMS: { x: vRelMagMS * Math.cos(phi), y: vRelMagMS * Math.sin(phi), z: 0 },
    omegaRadS: { x: 0, y: 0, z: omegaRadS },
    alphaRadS2: { x: 0, y: 0, z: alphaRadS2 },
  });
  const platRes = solveRotatingPlatformMotion({
    massKg,
    omegaRadS,
    r0M: radiusM,
    vRad0MS,
    vTan0MS,
    muStatic,
    tS: timeS % 2.4,
  });
  const earthRes = solveTerrestrialCoriolisAndFoucault({
    latitudeDeg,
    dropHeightM,
    pendulumLengthM,
    pressureGradientPaPerM: pressureGradPaPerM,
  });

  const controls = (
    <div className="space-y-4">
      {simConfig.id === 'af-translating-elevator' && (
        <>
          <ParamControl id="af-mass" label="Mass m" value={massKg} min={0.5} max={20} step={0.5} unit="kg" onChange={setMassKg} />
          <ParamControl id="af-a0x" label="Horizontal accel a₀ₓ" value={a0xMS2} min={-10} max={10} step={0.25} unit="m/s²" onChange={setA0xMS2} />
          <ParamControl id="af-a0y" label="Vertical elevator a₀ᵧ" value={a0yMS2} min={-9.81} max={10} step={0.25} unit="m/s²" onChange={setA0yMS2} />
          <div className="grid grid-cols-2 gap-1.5 pt-1">
            <button
              type="button"
              onClick={() => {
                setA0xMS2(0);
                setA0yMS2(-9.81);
              }}
              className="px-2 py-1.5 rounded border border-slate-200 text-[11px] font-medium text-slate-700 hover:bg-slate-50"
            >
              Free Fall (−g)
            </button>
            <button
              type="button"
              onClick={() => {
                setA0xMS2(9.81);
                setA0yMS2(0);
              }}
              className="px-2 py-1.5 rounded border border-slate-200 text-[11px] font-medium text-slate-700 hover:bg-slate-50"
            >
              45° Car Tilt
            </button>
          </div>
        </>
      )}

      {simConfig.id === 'af-rotating-frame-kinematics' && (
        <>
          <ParamControl id="af-rot-m" label="Particle mass m" value={massKg} min={0.5} max={10} step={0.5} unit="kg" onChange={setMassKg} />
          <ParamControl id="af-rot-w" label="Spin rate ω" value={omegaRadS} min={-5} max={5} step={0.2} unit="rad/s" onChange={setOmegaRadS} />
          <ParamControl id="af-rot-a" label="Angular accel α" value={alphaRadS2} min={-4} max={4} step={0.2} unit="rad/s²" onChange={setAlphaRadS2} />
          <ParamControl id="af-rot-r" label="Radius r" value={radiusM} min={0.5} max={5} step={0.25} unit="m" onChange={setRadiusM} />
          <ParamControl id="af-rot-v" label="Relative speed v_R" value={vRelMagMS} min={0} max={8} step={0.25} unit="m/s" onChange={setVRelMagMS} />
          <ParamControl id="af-rot-ang" label="v_R angle φ" value={vRelAngleDeg} min={0} max={360} step={15} unit="°" onChange={setVRelAngleDeg} />
        </>
      )}

      {simConfig.id === 'af-platform-puck-fictitious' && (
        <>
          <ParamControl id="af-pl-w" label="Turntable spin ω" value={omegaRadS} min={-4} max={4} step={0.2} unit="rad/s" onChange={setOmegaRadS} />
          <ParamControl id="af-pl-r0" label="Launch radius r₀" value={radiusM} min={0.4} max={3.5} step={0.1} unit="m" onChange={setRadiusM} />
          <ParamControl id="af-pl-vr" label="Initial radial v_r0" value={vRad0MS} min={-3} max={3} step={0.2} unit="m/s" onChange={setVRad0MS} />
          <ParamControl id="af-pl-vt" label="Initial tangential v_θ0" value={vTan0MS} min={-3} max={3} step={0.2} unit="m/s" onChange={setVTan0MS} />
          <ParamControl id="af-pl-mu" label="Coin friction μ_s" value={muStatic} min={0.1} max={0.9} step={0.05} unit="" onChange={setMuStatic} />
        </>
      )}

      {simConfig.id === 'af-earth-foucault-cyclone' && (
        <>
          <div className="space-y-1.5">
            <div className="text-[11px] font-semibold text-slate-500">Earth Phenomenon</div>
            <div className="grid grid-cols-3 gap-1">
              {(
                [
                  { id: 'foucault', label: 'Foucault' },
                  { id: 'falling', label: 'Falling' },
                  { id: 'cyclone', label: 'Cyclone' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setEarthFocus(tab.id)}
                  className={`px-1.5 py-1.5 rounded border text-[11px] font-medium ${
                    earthFocus === tab.id
                      ? 'bg-blue-600 text-white border-blue-600'
                      : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
          <ParamControl id="af-lat" label="Latitude λ (+N / −S)" value={latitudeDeg} min={-90} max={90} step={5} unit="°" onChange={setLatitudeDeg} />
          {earthFocus === 'foucault' && (
            <ParamControl id="af-len" label="Pendulum wire L" value={pendulumLengthM} min={5} max={100} step={2} unit="m" onChange={setPendulumLengthM} />
          )}
          {earthFocus === 'falling' && (
            <ParamControl id="af-drop" label="Drop height h" value={dropHeightM} min={20} max={500} step={10} unit="m" onChange={setDropHeightM} />
          )}
          {earthFocus === 'cyclone' && (
            <ParamControl id="af-dp" label="Pressure grad ∂P/∂n" value={pressureGradPaPerM * 1000} min={0.5} max={5} step={0.25} unit="mPa/m" onChange={(v) => setPressureGradPaPerM(v / 1000)} />
          )}
        </>
      )}
    </div>
  );

  const readouts = (
    <div className="space-y-3">
      {simConfig.id === 'af-translating-elevator' && (
        <div className="space-y-1.5 text-xs">
          <div><MathBlock latex={`g_{\\text{eff}} = ${formatNum(transRes.gEffMag)}\\text{ m/s}^2`} displayMode={false} /></div>
          <div><MathBlock latex={`\\theta_{\\text{plumb}} = ${formatNum(transRes.plumbTiltDeg)}^\\circ`} displayMode={false} /></div>
          <div><MathBlock latex={`N_{\\text{scale}} = ${formatNum(transRes.verticalScaleN)}\\text{ N}`} displayMode={false} /></div>
          <div><MathBlock latex={`T_{\\text{bob}} = ${formatNum(transRes.plumbTensionN)}\\text{ N}`} displayMode={false} /></div>
          <div><MathBlock latex={`F_{\\text{fict}} = ${formatNum(transRes.fictitiousForceMag)}\\text{ N}`} displayMode={false} /></div>
        </div>
      )}

      {simConfig.id === 'af-rotating-frame-kinematics' && (
        <div className="space-y-1.5 text-xs">
          <div><MathBlock latex={`|\\mathbf{v}_I| = ${formatNum(Math.hypot(rotRes.vInertialMS.x, rotRes.vInertialMS.y))}\\text{ m/s}`} displayMode={false} /></div>
          <div><MathBlock latex={`\\mathbf{F}_{\\text{cf}} = (${formatNum(rotRes.centrifugalForceN.x)},\\, ${formatNum(rotRes.centrifugalForceN.y)})\\text{ N}`} displayMode={false} /></div>
          <div><MathBlock latex={`\\mathbf{F}_{\\text{cor}} = (${formatNum(rotRes.coriolisForceN.x)},\\, ${formatNum(rotRes.coriolisForceN.y)})\\text{ N}`} displayMode={false} /></div>
          <div><MathBlock latex={`\\mathbf{F}_{\\text{Euler}} = (${formatNum(rotRes.eulerForceN.x)},\\, ${formatNum(rotRes.eulerForceN.y)})\\text{ N}`} displayMode={false} /></div>
          <div><MathBlock latex={`P_{\\text{cor}} = \\mathbf{F}_{\\text{cor}}\\cdot\\mathbf{v}_R = ${formatNum(rotRes.coriolisWorkRateW)}\\text{ W}`} displayMode={false} /></div>
        </div>
      )}

      {simConfig.id === 'af-platform-puck-fictitious' && (
        <div className="space-y-1.5 text-xs">
          <div><MathBlock latex={`r(t) = ${formatNum(platRes.radiusM)}\\text{ m}`} displayMode={false} /></div>
          <div><MathBlock latex={`|\\mathbf{v}_R| = ${formatNum(platRes.speedRotMS)}\\text{ m/s}`} displayMode={false} /></div>
          <div><MathBlock latex={`|\\mathbf{F}_{\\text{cf}}| = ${formatNum(platRes.centrifugalForceN.mag)}\\text{ N}`} displayMode={false} /></div>
          <div><MathBlock latex={`|\\mathbf{F}_{\\text{cor}}| = ${formatNum(platRes.coriolisForceN.mag)}\\text{ N}`} displayMode={false} /></div>
          <div><MathBlock latex={`\\omega_{\\text{crit}} = ${formatNum(platRes.slipCriticalOmegaRadS)}\\text{ rad/s}`} displayMode={false} /></div>
        </div>
      )}

      {simConfig.id === 'af-earth-foucault-cyclone' && (
        <div className="space-y-1.5 text-xs">
          <div><MathBlock latex={`\\Omega_{\\text{prec}} = ${formatNum(earthRes.foucaultPrecessionDegPerHour)}^\\circ/\\text{h}`} displayMode={false} /></div>
          <div><MathBlock latex={`T_{\\text{prec}} = ${Number.isFinite(earthRes.foucaultPeriodHours) ? `${formatNum(earthRes.foucaultPeriodHours)}\\text{ h}` : '\\infty'}`} displayMode={false} /></div>
          <div><MathBlock latex={`\\Delta x_{\\text{east}} = ${(earthRes.fallingEastDeflectionM * 100).toFixed(2)}\\text{ cm}`} displayMode={false} /></div>
          <div><MathBlock latex={`f = ${(earthRes.coriolisParameterF * 1e4).toFixed(3)}\\times 10^{-4}\\text{ s}^{-1}`} displayMode={false} /></div>
          <div><MathBlock latex={`v_{\\text{geo}} = ${Number.isFinite(earthRes.geostrophicWindMS) ? `${formatNum(earthRes.geostrophicWindMS)}\\text{ m/s}` : '\\infty'}`} displayMode={false} /></div>
        </div>
      )}
    </div>
  );

  return (
    <SimulationWorkspace
      config={simConfig}
      allSimulations={sims22}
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
      supportsComponentsToggle={simConfig.id === 'af-translating-elevator'}
      leftControls={controls}
      centerCanvas={
        <AcceleratingFramesCanvas
          mode={simConfig.id as AcceleratingFramesCanvasMode}
          timeS={timeS}
          displayOptions={displayOptions}
          massKg={massKg}
          a0xMS2={a0xMS2}
          a0yMS2={a0yMS2}
          omegaRadS={omegaRadS}
          alphaRadS2={alphaRadS2}
          radiusM={radiusM}
          vRelMagMS={vRelMagMS}
          vRelAngleDeg={vRelAngleDeg}
          vRad0MS={vRad0MS}
          vTan0MS={vTan0MS}
          muStatic={muStatic}
          earthFocus={earthFocus}
          latitudeDeg={latitudeDeg}
          dropHeightM={dropHeightM}
          pendulumLengthM={pendulumLengthM}
          pressureGradPaPerM={pressureGradPaPerM}
        />
      }
      rightCalculations={readouts}
      onNavigateTopic={onNavigateTopicTitle}
    />
  );
}
