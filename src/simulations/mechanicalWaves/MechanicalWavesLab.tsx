import { useEffect, useState } from 'react';
import { SIMULATIONS, getSimulationById } from '../../content/registry';
import type { SimulationId } from '../../types/physics';
import {
  type AcousticMedium,
  type BoundaryType,
  type DispersionLaw,
  solveContinuousStringModes,
  solveDispersionAndDoppler,
  solveLongitudinalAndSound,
  solveReflectionAndStanding,
  solveTravelingStringWave,
} from '../../services/physics/mechanicalWavesMath';
import { formatNum } from '../../services/physics/vectorMath';
import { MathBlock } from '../../components/equations/MathText';
import { ParamControl } from '../../components/simulation/ParamControl';
import {
  type DisplayOptionsState,
  SimulationWorkspace,
} from '../../components/simulation/SimulationWorkspace';
import {
  type DispersionDopplerFocus,
  MechanicalWavesCanvas,
  type MechanicalWavesCanvasMode,
} from './MechanicalWavesCanvas';

interface MechanicalWavesLabProps {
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

export function MechanicalWavesLab({
  activeSimId,
  onChangeSimId,
  onNavigateTopicTitle,
}: MechanicalWavesLabProps) {
  const sims21 = SIMULATIONS.filter((s) => s.chapterId === 'mechanical-waves');
  const simConfig =
    sims21.find((s) => s.id === activeSimId) ??
    getSimulationById('mw-traveling-string') ??
    sims21[0];

  const [displayOptions, setDisplayOptions] = useState<DisplayOptionsState>(DEFAULT_DISPLAY);
  const [isPlaying, setIsPlaying] = useState(true);
  const [animationSpeed, setAnimationSpeed] = useState(1);
  const [timeS, setTimeS] = useState(0);

  // Traveling & shared string params
  const [amplitudeM, setAmplitudeM] = useState(0.06);
  const [frequencyHz, setFrequencyHz] = useState(2.5);
  const [tensionN, setTensionN] = useState(64);
  const [mu1KgM, setMu1KgM] = useState(0.04);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [xProbeM, setXProbeM] = useState(2.0);

  // Reflection & standing params
  const [boundaryType, setBoundaryType] = useState<BoundaryType>('impedance-step');
  const [mu2KgM, setMu2KgM] = useState(0.16);
  const [phaseDiffDeg, setPhaseDiffDeg] = useState(60);
  const [stringLengthM, setStringLengthM] = useState(2.0);
  const [harmonicN, setHarmonicN] = useState(3);

  // Longitudinal / sound / rods params
  const [acousticMedium, setAcousticMedium] = useState<AcousticMedium>('air-gas');
  const [temperatureC, setTemperatureC] = useState(20);
  const [bulkModulusGPa, setBulkModulusGPa] = useState(2.2);
  const [youngsModulusGPa, setYoungsModulusGPa] = useState(200);
  const [densityKgM3, setDensityKgM3] = useState(1000);
  const [displacementUm, setDisplacementUm] = useState(10);
  const [sourcePowerW, setSourcePowerW] = useState(2.5);
  const [distanceM, setDistanceM] = useState(10);

  // Dispersion / Doppler / Continuous modes params
  const [dispersionFocus, setDispersionFocus] = useState<DispersionDopplerFocus>('dispersion');
  const [dispersionLaw, setDispersionLaw] = useState<DispersionLaw>('deep-water');
  const [k0, setK0] = useState(2.0);
  const [deltaK, setDeltaK] = useState(0.35);
  const [dopplerVsMS, setDopplerVsMS] = useState(68);
  const [dopplerVoMS, setDopplerVoMS] = useState(0);
  const [modeA1, setModeA1] = useState(0.5);
  const [modeA2, setModeA2] = useState(0.25);
  const [modeA3, setModeA3] = useState(0.15);
  const [modeA4, setModeA4] = useState(0);

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let lastTs = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000) * animationSpeed;
      lastTs = now;
      setTimeS((prev) => (prev + dt) % 120);
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, animationSpeed]);

  const handleReset = () => {
    setDisplayOptions(DEFAULT_DISPLAY);
    setIsPlaying(true);
    setAnimationSpeed(1);
    setTimeS(0);
    setAmplitudeM(0.06);
    setFrequencyHz(2.5);
    setTensionN(64);
    setMu1KgM(0.04);
    setDirection(1);
    setXProbeM(2.0);
    setBoundaryType('impedance-step');
    setMu2KgM(0.16);
    setPhaseDiffDeg(60);
    setStringLengthM(2.0);
    setHarmonicN(3);
    setAcousticMedium('air-gas');
    setTemperatureC(20);
    setBulkModulusGPa(2.2);
    setYoungsModulusGPa(200);
    setDensityKgM3(1000);
    setDisplacementUm(10);
    setSourcePowerW(2.5);
    setDistanceM(10);
    setDispersionFocus('dispersion');
    setDispersionLaw('deep-water');
    setK0(2.0);
    setDeltaK(0.35);
    setDopplerVsMS(68);
    setDopplerVoMS(0);
    setModeA1(0.5);
    setModeA2(0.25);
    setModeA3(0.15);
    setModeA4(0);
  };

  const travRes = solveTravelingStringWave({
    amplitudeM,
    frequencyHz,
    tensionN,
    linearDensityKgM: mu1KgM,
    direction,
    phase0Rad: 0,
    xProbeM,
    timeS,
  });

  const reflRes = solveReflectionAndStanding({
    amplitude1M: amplitudeM,
    amplitude2M: amplitudeM,
    phaseDiffRad: (phaseDiffDeg * Math.PI) / 180,
    frequencyHz,
    tensionN,
    mu1KgM,
    mu2KgM,
    boundaryType,
    stringLengthM,
    harmonicN,
    xProbeM,
    timeS,
  });

  const rhoEff = acousticMedium === 'air-gas' ? 1.21 * (293.15 / (temperatureC + 273.15)) : densityKgM3;
  const longRes = solveLongitudinalAndSound({
    medium: acousticMedium,
    temperatureK: temperatureC + 273.15,
    gammaGas: 1.4,
    molarMassKgMol: 0.02897,
    bulkModulusGPa,
    youngsModulusGPa,
    densityKgM3: rhoEff,
    frequencyHz: frequencyHz * 100,
    displacementAmpM: displacementUm * 1e-6,
    sourcePowerW,
    distanceM,
  });

  const dispRes = solveDispersionAndDoppler({
    law: dispersionLaw,
    k0,
    deltaK,
    omega0Param: dispersionLaw === 'deep-water' ? 9.8 : 20,
    cRef: 12,
    dopplerSourceFreqHz: 440,
    soundSpeedMS: 340,
    vSourceMS: dopplerVsMS,
    vObserverMS: dopplerVoMS,
  });

  const modesRes = solveContinuousStringModes({
    lengthM: stringLengthM,
    waveSpeedMS: 24,
    modeAmps: [modeA1, modeA2, modeA3, modeA4],
    timeS: timeS * 0.45,
  });

  const controls = (
    <div className="space-y-4">
      <ParamControl
        id="mw-time"
        label="Simulation time t"
        value={timeS}
        min={0}
        max={60}
        step={0.05}
        unit="s"
        onChange={setTimeS}
      />

      {simConfig.id === 'mw-traveling-string' && (
        <>
          <ParamControl id="mw-amp" label="Amplitude A" value={amplitudeM} min={0.01} max={0.12} step={0.005} unit="m" onChange={setAmplitudeM} />
          <ParamControl id="mw-freq" label="Frequency f" value={frequencyHz} min={0.5} max={10} step={0.25} unit="Hz" onChange={setFrequencyHz} />
          <ParamControl id="mw-tens" label="Tension T" value={tensionN} min={10} max={200} step={2} unit="N" onChange={setTensionN} />
          <ParamControl id="mw-mu1" label="Linear density μ" value={mu1KgM} min={0.01} max={0.2} step={0.01} unit="kg/m" onChange={setMu1KgM} />
          <ParamControl id="mw-probe" label="Probe x" value={xProbeM} min={0} max={6} step={0.1} unit="m" onChange={setXProbeM} />
          <div className="space-y-1.5 pt-1">
            <div className="text-[11px] font-semibold text-slate-500">Propagation Direction</div>
            <div className="grid grid-cols-2 gap-1.5">
              <button
                type="button"
                onClick={() => setDirection(1)}
                className={`px-2 py-1.5 rounded border text-xs font-medium ${
                  direction === 1 ? 'bg-blue-600 text-white border-blue-600' : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                }`}
              >
                +x (Right)
              </button>
              <button
                type="button"
                onClick={() => setDirection(-1)}
                className={`px-2 py-1.5 rounded border text-xs font-medium ${
                  direction === -1 ? 'bg-blue-600 text-white border-blue-600' : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                }`}
              >
                −x (Left)
              </button>
            </div>
          </div>
        </>
      )}

      {simConfig.id === 'mw-longitudinal-sound-rods' && (
        <>
          <div className="space-y-1.5">
            <div className="text-[11px] font-semibold text-slate-500">Elastic Medium</div>
            <div className="grid grid-cols-3 gap-1">
              {(
                [
                  { id: 'air-gas', label: 'Air Gas' },
                  { id: 'liquid-fluid', label: 'Liquid' },
                  { id: 'solid-rod', label: 'Solid Rod' },
                ] as const
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setAcousticMedium(item.id);
                    if (item.id === 'liquid-fluid') setDensityKgM3(1000);
                    if (item.id === 'solid-rod') setDensityKgM3(7850);
                  }}
                  className={`px-1.5 py-1.5 rounded border text-[11px] font-medium ${
                    acousticMedium === item.id
                      ? 'bg-blue-600 text-white border-blue-600'
                      : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
          {acousticMedium === 'air-gas' && (
            <ParamControl id="mw-temp" label="Gas temperature" value={temperatureC} min={-40} max={120} step={2} unit="°C" onChange={setTemperatureC} />
          )}
          {acousticMedium === 'liquid-fluid' && (
            <>
              <ParamControl id="mw-bulk" label="Bulk modulus B" value={bulkModulusGPa} min={0.5} max={10} step={0.1} unit="GPa" onChange={setBulkModulusGPa} />
              <ParamControl id="mw-rho-f" label="Fluid density ρ" value={densityKgM3} min={600} max={2000} step={25} unit="kg/m³" onChange={setDensityKgM3} />
            </>
          )}
          {acousticMedium === 'solid-rod' && (
            <>
              <ParamControl id="mw-young" label="Young's modulus Y" value={youngsModulusGPa} min={20} max={400} step={5} unit="GPa" onChange={setYoungsModulusGPa} />
              <ParamControl id="mw-rho-s" label="Rod density ρ" value={densityKgM3} min={1500} max={11000} step={50} unit="kg/m³" onChange={setDensityKgM3} />
            </>
          )}
          <ParamControl id="mw-smax" label="Displacement s_max" value={displacementUm} min={1} max={50} step={1} unit="μm" onChange={setDisplacementUm} />
          <ParamControl id="mw-pwr" label="Source power P" value={sourcePowerW} min={0.1} max={25} step={0.1} unit="W" onChange={setSourcePowerW} />
          <ParamControl id="mw-dist" label="Receiver distance r" value={distanceM} min={1} max={100} step={1} unit="m" onChange={setDistanceM} />
        </>
      )}

      {simConfig.id === 'mw-reflection-superposition' && (
        <>
          <div className="space-y-1.5">
            <div className="text-[11px] font-semibold text-slate-500">Boundary Condition</div>
            <div className="grid grid-cols-3 gap-1">
              {(
                [
                  { id: 'impedance-step', label: 'Junction Z₂' },
                  { id: 'fixed', label: 'Fixed Clamp' },
                  { id: 'free', label: 'Free Ring' },
                ] as const
              ).map((b) => (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => setBoundaryType(b.id)}
                  className={`px-1.5 py-1.5 rounded border text-[11px] font-medium ${
                    boundaryType === b.id
                      ? 'bg-blue-600 text-white border-blue-600'
                      : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {b.label}
                </button>
              ))}
            </div>
          </div>
          {boundaryType === 'impedance-step' && (
            <ParamControl id="mw-mu2" label="Right string μ₂" value={mu2KgM} min={0.01} max={0.36} step={0.01} unit="kg/m" onChange={setMu2KgM} />
          )}
          <ParamControl id="mw-phase" label="Interference phase Δφ" value={phaseDiffDeg} min={0} max={360} step={5} unit="°" onChange={setPhaseDiffDeg} />
          <ParamControl id="mw-len" label="String length L" value={stringLengthM} min={0.5} max={4} step={0.1} unit="m" onChange={setStringLengthM} />
          <ParamControl id="mw-harm" label="Harmonic integer n" value={harmonicN} min={1} max={8} step={1} unit="mode" onChange={(v) => setHarmonicN(Math.round(v))} />
        </>
      )}

      {simConfig.id === 'mw-dispersion-doppler-modes' && (
        <>
          <div className="space-y-1.5">
            <div className="text-[11px] font-semibold text-slate-500">Canvas Exploration Focus</div>
            <div className="grid grid-cols-3 gap-1">
              {(
                [
                  { id: 'dispersion', label: 'Dispersion' },
                  { id: 'doppler', label: 'Doppler' },
                  { id: 'continuous-modes', label: 'Modes' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setDispersionFocus(tab.id)}
                  className={`px-1.5 py-1.5 rounded border text-[11px] font-medium ${
                    dispersionFocus === tab.id
                      ? 'bg-blue-600 text-white border-blue-600'
                      : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {dispersionFocus === 'dispersion' && (
            <>
              <div className="space-y-1">
                <div className="text-[11px] font-semibold text-slate-500">Dispersion Relation ω(k)</div>
                <select
                  aria-label="Dispersion relation"
                  value={dispersionLaw}
                  onChange={(e) => setDispersionLaw(e.target.value as DispersionLaw)}
                  className="w-full rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-700"
                >
                  <option value="non-dispersive">Non-dispersive (ω = ck)</option>
                  <option value="deep-water">Deep Water (ω = √(gk))</option>
                  <option value="klein-gordon">Waveguide / KG (√(ω_c² + c²k²))</option>
                  <option value="stiff-string">Stiff Piano String (ck√(1 + βk²))</option>
                </select>
              </div>
              <ParamControl id="mw-k0" label="Carrier wavenumber k₀" value={k0} min={0.5} max={5} step={0.1} unit="rad/m" onChange={setK0} />
              <ParamControl id="mw-dk" label="Packet bandwidth Δk" value={deltaK} min={0.1} max={1.0} step={0.05} unit="rad/m" onChange={setDeltaK} />
            </>
          )}

          {dispersionFocus === 'doppler' && (
            <>
              <ParamControl id="mw-vs" label="Source velocity v_s (+ toward)" value={dopplerVsMS} min={-200} max={250} step={5} unit="m/s" onChange={setDopplerVsMS} />
              <ParamControl id="mw-vo" label="Observer velocity v_o (+ toward)" value={dopplerVoMS} min={-150} max={150} step={5} unit="m/s" onChange={setDopplerVoMS} />
            </>
          )}

          {dispersionFocus === 'continuous-modes' && (
            <>
              <ParamControl id="mw-a1" label="Mode 1 amplitude A₁" value={modeA1} min={0} max={0.8} step={0.05} unit="m" onChange={setModeA1} />
              <ParamControl id="mw-a2" label="Mode 2 amplitude A₂" value={modeA2} min={0} max={0.8} step={0.05} unit="m" onChange={setModeA2} />
              <ParamControl id="mw-a3" label="Mode 3 amplitude A₃" value={modeA3} min={0} max={0.8} step={0.05} unit="m" onChange={setModeA3} />
              <ParamControl id="mw-a4" label="Mode 4 amplitude A₄" value={modeA4} min={0} max={0.8} step={0.05} unit="m" onChange={setModeA4} />
            </>
          )}
        </>
      )}
    </div>
  );

  const readouts = (
    <div className="space-y-3">
      {simConfig.id === 'mw-traveling-string' && (
        <div className="space-y-1.5 text-xs">
          <div><MathBlock latex={`v = \\sqrt{T/\\mu} = ${formatNum(travRes.waveSpeed)}\\text{ m/s}`} displayMode={false} /></div>
          <div><MathBlock latex={`\\lambda = ${formatNum(travRes.wavelengthM)}\\text{ m}, \\; k = ${formatNum(travRes.wavenumberK)}\\text{ rad/m}`} displayMode={false} /></div>
          <div><MathBlock latex={`y(x_p,t) = ${formatNum(travRes.yProbeM)}\\text{ m}`} displayMode={false} /></div>
          <div><MathBlock latex={`v_y(x_p,t) = ${formatNum(travRes.vyProbeMS)}\\text{ m/s}`} displayMode={false} /></div>
          <div><MathBlock latex={`\\langle P\\rangle = ${formatNum(travRes.avgPowerW)}\\text{ W}`} displayMode={false} /></div>
        </div>
      )}

      {simConfig.id === 'mw-longitudinal-sound-rods' && (
        <div className="space-y-1.5 text-xs">
          <div><MathBlock latex={`v = ${formatNum(longRes.waveSpeedMS)}\\text{ m/s}`} displayMode={false} /></div>
          <div><MathBlock latex={`Z = \\rho v = ${formatNum(longRes.acousticImpedance)}\\text{ Pa}\\cdot\\text{s/m}`} displayMode={false} /></div>
          <div><MathBlock latex={`\\Delta P_{\\max} = ${formatNum(longRes.pressureAmplitudePa)}\\text{ Pa}`} displayMode={false} /></div>
          <div><MathBlock latex={`I(r) = ${longRes.sphericalIntensityWm2.toExponential(2)}\\text{ W/m}^2`} displayMode={false} /></div>
          <div><MathBlock latex={`\\beta = ${formatNum(longRes.soundLevelDb)}\\text{ dB}`} displayMode={false} /></div>
        </div>
      )}

      {simConfig.id === 'mw-reflection-superposition' && (
        <div className="space-y-1.5 text-xs">
          <div><MathBlock latex={`v_1 = ${formatNum(reflRes.v1)}\\text{ m/s}, \\; v_2 = ${formatNum(reflRes.v2)}\\text{ m/s}`} displayMode={false} /></div>
          <div><MathBlock latex={`r = ${formatNum(reflRes.reflectionCoeff)}, \\; \\tau = ${formatNum(reflRes.transmissionCoeff)}`} displayMode={false} /></div>
          <div><MathBlock latex={`R = ${(reflRes.reflectedPowerRatio * 100).toFixed(1)}\\%, \\; \\mathcal{T} = ${(reflRes.transmittedPowerRatio * 100).toFixed(1)}\\%`} displayMode={false} /></div>
          <div><MathBlock latex={`A_{\\text{interf}} = ${formatNum(reflRes.interferenceAmplitudeM)}\\text{ m}`} displayMode={false} /></div>
          <div><MathBlock latex={`f_{${harmonicN}} = ${formatNum(reflRes.fnHz)}\\text{ Hz} \\; (${reflRes.standingNodeCount}\\text{ nodes})`} displayMode={false} /></div>
        </div>
      )}

      {simConfig.id === 'mw-dispersion-doppler-modes' && (
        <div className="space-y-1.5 text-xs">
          <div><MathBlock latex={`v_p = \\omega/k = ${formatNum(dispRes.phaseVelocityMS)}\\text{ m/s}`} displayMode={false} /></div>
          <div><MathBlock latex={`v_g = d\\omega/dk = ${formatNum(dispRes.groupVelocityMS)}\\text{ m/s}`} displayMode={false} /></div>
          <div><MathBlock latex={`f' = ${formatNum(dispRes.dopplerObservedFreqHz)}\\text{ Hz} \\; (f_0 = 440\\text{ Hz})`} displayMode={false} /></div>
          <div><MathBlock latex={`f_1 = ${formatNum(modesRes.fundamentalHz)}\\text{ Hz}`} displayMode={false} /></div>
          <div><MathBlock latex={`E_1 = ${(modesRes.modes[0].energyShare * 100).toFixed(1)}\\%, \\; E_2 = ${(modesRes.modes[1].energyShare * 100).toFixed(1)}\\%`} displayMode={false} /></div>
        </div>
      )}
    </div>
  );

  return (
    <SimulationWorkspace
      config={simConfig}
      allSimulations={sims21}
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
      supportsComponentsToggle={simConfig.id === 'mw-dispersion-doppler-modes' && dispersionFocus === 'continuous-modes'}
      leftControls={controls}
      centerCanvas={
        <MechanicalWavesCanvas
          mode={simConfig.id as MechanicalWavesCanvasMode}
          timeS={timeS}
          displayOptions={displayOptions}
          amplitudeM={amplitudeM}
          frequencyHz={frequencyHz}
          tensionN={tensionN}
          mu1KgM={mu1KgM}
          direction={direction}
          xProbeM={xProbeM}
          boundaryType={boundaryType}
          mu2KgM={mu2KgM}
          phaseDiffDeg={phaseDiffDeg}
          stringLengthM={stringLengthM}
          harmonicN={harmonicN}
          acousticMedium={acousticMedium}
          temperatureC={temperatureC}
          bulkModulusGPa={bulkModulusGPa}
          youngsModulusGPa={youngsModulusGPa}
          densityKgM3={densityKgM3}
          displacementUm={displacementUm}
          sourcePowerW={sourcePowerW}
          distanceM={distanceM}
          dispersionFocus={dispersionFocus}
          dispersionLaw={dispersionLaw}
          k0={k0}
          deltaK={deltaK}
          dopplerVsMS={dopplerVsMS}
          dopplerVoMS={dopplerVoMS}
          modeA1={modeA1}
          modeA2={modeA2}
          modeA3={modeA3}
          modeA4={modeA4}
        />
      }
      rightCalculations={readouts}
      onNavigateTopic={onNavigateTopicTitle}
    />
  );
}
