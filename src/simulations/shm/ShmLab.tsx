import { useEffect, useState } from 'react';
import { SIMULATIONS, getSimulationById } from '../../content/registry';
import type { SimulationId } from '../../types/physics';
import {
  solveCoordinateShm,
  solvePendulums,
  solveShmKinematicsAndEnergy,
  solveShmSuperposition,
  solveSpringSystem,
  type CoordinateShmMode,
  type PendulumKind,
  type SpringArrangement,
  type SuperpositionMode,
} from '../../services/physics/shmMath';
import { formatNum } from '../../services/physics/vectorMath';
import { MathBlock } from '../../components/equations/MathText';
import { ParamControl } from '../../components/simulation/ParamControl';
import {
  type DisplayOptionsState,
  SimulationWorkspace,
} from '../../components/simulation/SimulationWorkspace';
import { ShmCanvas, type ShmCanvasMode } from './ShmCanvas';

interface ShmLabProps {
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

export function ShmLab({
  activeSimId,
  onChangeSimId,
  onNavigateTopicTitle,
}: ShmLabProps) {
  const sims18 = SIMULATIONS.filter((s) => s.chapterId === 'oscillations');
  const simConfig =
    sims18.find((s) => s.id === activeSimId) ??
    getSimulationById('shm-kinematics-energy') ??
    sims18[0];

  const [displayOptions, setDisplayOptions] = useState<DisplayOptionsState>(DEFAULT_DISPLAY);
  const [isPlaying, setIsPlaying] = useState(false);
  const [animationSpeed, setAnimationSpeed] = useState(1);
  const [timeS, setTimeS] = useState(0.4);

  // Tab 1: SHM Kinematics & Energy
  const [massKg, setMassKg] = useState(1.5);
  const [kNm, setKNm] = useState(24);
  const [amplitudeM, setAmplitudeM] = useState(0.65);
  const [phaseDeg, setPhaseDeg] = useState(30);

  // Tab 2: Springs & Vertical
  const [springArrangement, setSpringArrangement] = useState<SpringArrangement>('vertical');
  const [springMassKg, setSpringMassKg] = useState(2.0);
  const [k1Nm, setK1Nm] = useState(40);
  const [k2Nm, setK2Nm] = useState(60);
  const [gravityMs2, setGravityMs2] = useState(9.81);
  const [springAmpM, setSpringAmpM] = useState(0.25);

  // Tab 3: Pendulums & Coordinates
  const [pendSubMode, setPendSubMode] = useState<'simple' | 'physical' | 'torsional' | 'coordinates'>('simple');
  const [pendLengthM, setPendLengthM] = useState(1.2);
  const [pendMassKg, setPendMassKg] = useState(1.5);
  const [pendGMs2, setPendGMs2] = useState(9.81);
  const [pendAmpDeg, setPendAmpDeg] = useState(18);
  const [pivotDistM, setPivotDistM] = useState(0.45);
  const [icmKgM2, setIcmKgM2] = useState(0.24);
  const [kappaNmRad, setKappaNmRad] = useState(1.8);
  const [inertiaDiskKgM2, setInertiaDiskKgM2] = useState(0.2);
  const [coordMode, setCoordMode] = useState<CoordinateShmMode>('circular-projection');
  const [coordOmega, setCoordOmega] = useState(3.0);

  // Tab 4: Superposition & Lissajous
  const [supMode, setSupMode] = useState<SuperpositionMode>('collinear');
  const [supA1, setSupA1] = useState(1.0);
  const [supA2, setSupA2] = useState(0.9);
  const [supOmega1, setSupOmega1] = useState(4.0);
  const [supOmega2, setSupOmega2] = useState(4.8);
  const [supDeltaDeg, setSupDeltaDeg] = useState(90);

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let lastTs = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000) * animationSpeed;
      lastTs = now;
      setTimeS((prev) => (prev + dt) % 24);
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, animationSpeed]);

  const handleReset = () => {
    setDisplayOptions(DEFAULT_DISPLAY);
    setIsPlaying(false);
    setAnimationSpeed(1);
    setTimeS(0.4);
    if (simConfig.id === 'shm-kinematics-energy') {
      setMassKg(1.5);
      setKNm(24);
      setAmplitudeM(0.65);
      setPhaseDeg(30);
    } else if (simConfig.id === 'shm-springs-vertical') {
      setSpringArrangement('vertical');
      setSpringMassKg(2.0);
      setK1Nm(40);
      setK2Nm(60);
      setGravityMs2(9.81);
      setSpringAmpM(0.25);
    } else if (simConfig.id === 'shm-pendulums-coords') {
      setPendSubMode('simple');
      setPendLengthM(1.2);
      setPendMassKg(1.5);
      setPendGMs2(9.81);
      setPendAmpDeg(18);
      setPivotDistM(0.45);
      setIcmKgM2(0.24);
      setKappaNmRad(1.8);
      setInertiaDiskKgM2(0.2);
      setCoordMode('circular-projection');
      setCoordOmega(3.0);
    } else {
      setSupMode('collinear');
      setSupA1(1.0);
      setSupA2(0.9);
      setSupOmega1(4.0);
      setSupOmega2(4.8);
      setSupDeltaDeg(90);
    }
  };

  const kinRes = solveShmKinematicsAndEnergy(massKg, kNm, amplitudeM, phaseDeg, timeS);
  const sprRes = solveSpringSystem(
    springMassKg,
    k1Nm,
    k2Nm,
    springArrangement,
    gravityMs2,
    springAmpM,
    0,
    timeS,
  );
  const pendKind: PendulumKind = pendSubMode === 'coordinates' ? 'simple' : pendSubMode;
  const pendRes = solvePendulums(pendKind, {
    massKg: pendMassKg,
    lengthM: pendLengthM,
    gMs2: pendGMs2,
    pivotDistM,
    icmKgM2,
    kappaNmRad,
    inertiaDiskKgM2,
    amplitudeDeg: pendAmpDeg,
    timeS,
  });
  const coordRes = solveCoordinateShm(coordMode, amplitudeM, coordOmega, phaseDeg, 1.2, timeS);
  const supRes = solveShmSuperposition(
    supMode,
    supA1,
    supA2,
    supOmega1,
    supOmega2,
    supDeltaDeg,
    timeS,
    12,
    240,
  );

  const controls = (
    <div className="space-y-4">
      <ParamControl
        id="shm-time"
        label="Elapsed time t"
        value={timeS}
        min={0}
        max={12}
        step={0.05}
        unit="s"
        onChange={setTimeS}
      />

      {simConfig.id === 'shm-kinematics-energy' && (
        <>
          <ParamControl id="shm-mass" label="Oscillator mass m" value={massKg} min={0.2} max={10} step={0.1} unit="kg" onChange={setMassKg} />
          <ParamControl id="shm-k" label="Spring stiffness k" value={kNm} min={2} max={120} step={1} unit="N/m" onChange={setKNm} />
          <ParamControl id="shm-amp" label="Amplitude A" value={amplitudeM} min={0.1} max={1.0} step={0.05} unit="m" onChange={setAmplitudeM} />
          <ParamControl id="shm-phi" label="Phase constant φ" value={phaseDeg} min={-180} max={180} step={5} unit="deg" onChange={setPhaseDeg} />
        </>
      )}

      {simConfig.id === 'shm-springs-vertical' && (
        <>
          <div className="grid grid-cols-2 gap-1 p-1 bg-slate-100 rounded-lg" role="group" aria-label="Spring arrangement">
            {(['single', 'parallel', 'series', 'vertical'] as const).map((arr) => (
              <button
                key={arr}
                type="button"
                onClick={() => setSpringArrangement(arr)}
                className={`px-2 py-1.5 rounded-md text-xs font-semibold capitalize transition-colors ${
                  springArrangement === arr ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
                }`}
              >
                {arr}
              </button>
            ))}
          </div>
          <ParamControl id="spr-mass" label="Hanging mass m" value={springMassKg} min={0.2} max={10} step={0.1} unit="kg" onChange={setSpringMassKg} />
          <ParamControl id="spr-k1" label="Spring constant k₁" value={k1Nm} min={5} max={120} step={1} unit="N/m" onChange={setK1Nm} />
          {(springArrangement === 'series' || springArrangement === 'parallel') && (
            <ParamControl id="spr-k2" label="Spring constant k₂" value={k2Nm} min={5} max={120} step={1} unit="N/m" onChange={setK2Nm} />
          )}
          {springArrangement === 'vertical' && (
            <ParamControl id="spr-g" label="Gravity g" value={gravityMs2} min={1.6} max={25} step={0.2} unit="m/s²" onChange={setGravityMs2} />
          )}
          <ParamControl id="spr-amp" label="Amplitude A" value={springAmpM} min={0.05} max={0.6} step={0.02} unit="m" onChange={setSpringAmpM} />
        </>
      )}

      {simConfig.id === 'shm-pendulums-coords' && (
        <>
          <div className="grid grid-cols-2 gap-1 p-1 bg-slate-100 rounded-lg" role="group" aria-label="Pendulum and coordinate mode">
            {(
              [
                { id: 'simple', label: 'Simple' },
                { id: 'physical', label: 'Physical' },
                { id: 'torsional', label: 'Torsional' },
                { id: 'coordinates', label: 'Coordinates' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setPendSubMode(tab.id)}
                className={`px-2 py-1.5 rounded-md text-xs font-semibold transition-colors ${
                  pendSubMode === tab.id ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {pendSubMode === 'simple' && (
            <>
              <ParamControl id="pend-len" label="Pendulum length L" value={pendLengthM} min={0.2} max={3.0} step={0.05} unit="m" onChange={setPendLengthM} />
              <ParamControl id="pend-g" label="Gravity g" value={pendGMs2} min={1.6} max={24} step={0.2} unit="m/s²" onChange={setPendGMs2} />
              <ParamControl id="pend-amp" label="Angular amplitude θ₀" value={pendAmpDeg} min={2} max={75} step={1} unit="deg" onChange={setPendAmpDeg} />
            </>
          )}

          {pendSubMode === 'physical' && (
            <>
              <ParamControl id="phys-m" label="Body mass m" value={pendMassKg} min={0.5} max={8} step={0.1} unit="kg" onChange={setPendMassKg} />
              <ParamControl id="phys-icm" label="Centroidal inertia I_cm" value={icmKgM2} min={0.05} max={1.2} step={0.02} unit="kg·m²" onChange={setIcmKgM2} />
              <ParamControl id="phys-d" label="Pivot offset d" value={pivotDistM} min={0.08} max={1.4} step={0.02} unit="m" onChange={setPivotDistM} />
              <ParamControl id="phys-g" label="Gravity g" value={pendGMs2} min={1.6} max={24} step={0.2} unit="m/s²" onChange={setPendGMs2} />
            </>
          )}

          {pendSubMode === 'torsional' && (
            <>
              <ParamControl id="tors-k" label="Torsion constant κ" value={kappaNmRad} min={0.2} max={8} step={0.1} unit="N·m/rad" onChange={setKappaNmRad} />
              <ParamControl id="tors-i" label="Disk inertia I" value={inertiaDiskKgM2} min={0.05} max={2.0} step={0.05} unit="kg·m²" onChange={setInertiaDiskKgM2} />
              <ParamControl id="tors-amp" label="Twist amplitude θ₀" value={pendAmpDeg} min={5} max={75} step={1} unit="deg" onChange={setPendAmpDeg} />
            </>
          )}

          {pendSubMode === 'coordinates' && (
            <>
              <div className="grid grid-cols-2 gap-1 p-1 bg-slate-100 rounded-lg" role="group" aria-label="Coordinate representation">
                {(
                  [
                    { id: 'circular-projection', label: 'Phasor Re(z)' },
                    { id: 'arc-length-s', label: 'Arc s = Rθ' },
                    { id: 'cartesian-x', label: 'Cartesian x' },
                    { id: 'angular-theta', label: 'Angle θ' },
                  ] as const
                ).map((cm) => (
                  <button
                    key={cm.id}
                    type="button"
                    onClick={() => setCoordMode(cm.id)}
                    className={`px-2 py-1 rounded text-[11px] font-semibold transition-colors ${
                      coordMode === cm.id ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
                    }`}
                  >
                    {cm.label}
                  </button>
                ))}
              </div>
              <ParamControl id="crd-w" label="Angular frequency ω" value={coordOmega} min={0.5} max={8} step={0.1} unit="rad/s" onChange={setCoordOmega} />
              <ParamControl id="crd-a" label="Amplitude A" value={amplitudeM} min={0.1} max={1.0} step={0.05} unit="m" onChange={setAmplitudeM} />
              <ParamControl id="crd-phi" label="Phase φ" value={phaseDeg} min={-180} max={180} step={5} unit="deg" onChange={setPhaseDeg} />
            </>
          )}
        </>
      )}

      {simConfig.id === 'shm-superposition-lissajous' && (
        <>
          <div className="grid grid-cols-2 gap-1 p-1 bg-slate-100 rounded-lg" role="group" aria-label="Superposition mode">
            <button
              type="button"
              onClick={() => setSupMode('collinear')}
              className={`px-2 py-1.5 rounded-md text-xs font-semibold transition-colors ${
                supMode === 'collinear' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
              }`}
            >
              Collinear &amp; Beats
            </button>
            <button
              type="button"
              onClick={() => setSupMode('perpendicular-lissajous')}
              className={`px-2 py-1.5 rounded-md text-xs font-semibold transition-colors ${
                supMode === 'perpendicular-lissajous' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
              }`}
            >
              2D Lissajous
            </button>
          </div>
          <ParamControl id="sup-a1" label="Amplitude A₁" value={supA1} min={0.1} max={2.0} step={0.05} unit="m" onChange={setSupA1} />
          <ParamControl id="sup-a2" label="Amplitude A₂" value={supA2} min={0.1} max={2.0} step={0.05} unit="m" onChange={setSupA2} />
          <ParamControl id="sup-w1" label="Frequency ω₁" value={supOmega1} min={1.0} max={12.0} step={0.2} unit="rad/s" onChange={setSupOmega1} />
          <ParamControl id="sup-w2" label="Frequency ω₂" value={supOmega2} min={1.0} max={12.0} step={0.2} unit="rad/s" onChange={setSupOmega2} />
          <ParamControl id="sup-delta" label="Phase difference δ" value={supDeltaDeg} min={-180} max={180} step={5} unit="deg" onChange={setSupDeltaDeg} />
        </>
      )}
    </div>
  );

  const readouts = (
    <div className="space-y-3 text-xs">
      {simConfig.id === 'shm-kinematics-energy' && (
        <div className="space-y-2">
          <div>
            <MathBlock
              latex={`\\omega = \\sqrt{\\frac{k}{m}} = ${formatNum(kinRes.omegaRadS, 3)}\\text{ rad/s},\\quad T = ${formatNum(kinRes.periodS, 3)}\\text{ s}`}
              displayMode={false}
            />
          </div>
          <div>
            <MathBlock
              latex={`x(t) = ${formatNum(kinRes.xM, 3)}\\text{ m},\\quad v(t) = ${formatNum(kinRes.vMs, 3)}\\text{ m/s}`}
              displayMode={false}
            />
          </div>
          <div>
            <MathBlock
              latex={`a(t) = -\\omega^2 x = ${formatNum(kinRes.aMs2, 2)}\\text{ m/s}^2`}
              displayMode={false}
            />
          </div>
          <div>
            <MathBlock
              latex={`K = ${formatNum(kinRes.kineticEnergyJ, 3)}\\text{ J},\\quad U = ${formatNum(kinRes.potentialEnergyJ, 3)}\\text{ J}`}
              displayMode={false}
            />
          </div>
          <div>
            <MathBlock
              latex={`E = \\frac{1}{2}kA^2 = ${formatNum(kinRes.totalEnergyJ, 3)}\\text{ J}`}
              displayMode={false}
            />
          </div>
        </div>
      )}

      {simConfig.id === 'shm-springs-vertical' && (
        <div className="space-y-2">
          <div>
            <MathBlock
              latex={`k_{\\text{eff}} = ${formatNum(sprRes.kEffNm, 2)}\\text{ N/m}`}
              displayMode={false}
            />
          </div>
          <div>
            <MathBlock
              latex={`\\omega = \\sqrt{\\frac{k_{\\text{eff}}}{m}} = ${formatNum(sprRes.omegaRadS, 3)}\\text{ rad/s},\\quad T = ${formatNum(sprRes.periodS, 3)}\\text{ s}`}
              displayMode={false}
            />
          </div>
          <div>
            <MathBlock
              latex={`\\Delta y_{\\text{eq}} = ${formatNum(sprRes.staticExtensionM, 3)}\\text{ m}`}
              displayMode={false}
            />
          </div>
          <div>
            <MathBlock
              latex={`y'(t) = ${formatNum(sprRes.yFromEquilibriumM, 3)}\\text{ m},\\quad E_{\\text{SHM}} = ${formatNum(sprRes.totalShmEnergyJ, 3)}\\text{ J}`}
              displayMode={false}
            />
          </div>
        </div>
      )}

      {simConfig.id === 'shm-pendulums-coords' && (
        <div className="space-y-2">
          {pendSubMode === 'coordinates' ? (
            <>
              <div>
                <MathBlock
                  latex={`\\omega = ${formatNum(coordOmega, 2)}\\text{ rad/s},\\quad T = ${formatNum(coordRes.periodS, 3)}\\text{ s}`}
                  displayMode={false}
                />
              </div>
              <div>
                <MathBlock
                  latex={`q(t) = ${formatNum(coordRes.qVal, 3)},\\quad \\dot{q}(t) = ${formatNum(coordRes.qDot, 3)}`}
                  displayMode={false}
                />
              </div>
              <div>
                <MathBlock
                  latex={`\\ddot{q} = -\\omega^2 q = ${formatNum(coordRes.qDdot, 3)}`}
                  displayMode={false}
                />
              </div>
            </>
          ) : (
            <>
              <div>
                <MathBlock
                  latex={`\\omega = ${formatNum(pendRes.omegaRadS, 3)}\\text{ rad/s},\\quad T_0 = ${formatNum(pendRes.periodS, 3)}\\text{ s}`}
                  displayMode={false}
                />
              </div>
              <div>
                <MathBlock
                  latex={`T(\\theta_0) \\approx ${formatNum(pendRes.largeAnglePeriodS, 3)}\\text{ s},\\quad L_{\\text{eq}} = ${formatNum(pendRes.effectiveLengthM, 3)}\\text{ m}`}
                  displayMode={false}
                />
              </div>
              {pendSubMode === 'physical' && (
                <div>
                  <MathBlock
                    latex={`k_g = ${formatNum(pendRes.radiusOfGyrationM, 3)}\\text{ m},\\quad T_{\\min} = ${formatNum(pendRes.minPhysicalPeriodS, 3)}\\text{ s}`}
                    displayMode={false}
                  />
                </div>
              )}
              <div>
                <MathBlock
                  latex={`\\theta(t) = ${formatNum((pendRes.thetaRad * 180) / Math.PI, 1)}^\\circ,\\quad E = ${formatNum(pendRes.totalEnergyJ, 3)}\\text{ J}`}
                  displayMode={false}
                />
              </div>
            </>
          )}
        </div>
      )}

      {simConfig.id === 'shm-superposition-lissajous' && (
        <div className="space-y-2">
          <div>
            <MathBlock
              latex={`x_1(t) = ${formatNum(supRes.x1Inst, 3)}\\text{ m},\\quad x_2(t) = ${formatNum(supRes.x2Inst, 3)}\\text{ m}`}
              displayMode={false}
            />
          </div>
          {supMode === 'collinear' ? (
            <>
              <div>
                <MathBlock
                  latex={`x_{\\text{sum}}(t) = ${formatNum(supRes.xSumInst, 3)}\\text{ m}`}
                  displayMode={false}
                />
              </div>
              <div>
                <MathBlock
                  latex={`f_{\\text{beat}} = |f_1 - f_2| = ${formatNum(supRes.beatFreqHz, 3)}\\text{ Hz}`}
                  displayMode={false}
                />
              </div>
              <div>
                <MathBlock
                  latex={`A_{\\text{res}}(\\omega_1=\\omega_2) = ${formatNum(supRes.resAmplitudeEqualOmega, 3)}\\text{ m}`}
                  displayMode={false}
                />
              </div>
            </>
          ) : (
            <>
              <div>
                <MathBlock
                  latex={`\\text{Ratio } \\omega_y:\\omega_x = ${supRes.freqRatioLabel}`}
                  displayMode={false}
                />
              </div>
              <div className="font-medium text-emerald-700">{supRes.lissajousShapeLabel}</div>
            </>
          )}
        </div>
      )}
    </div>
  );

  return (
    <SimulationWorkspace
      config={simConfig}
      allSimulations={sims18}
      onSelectSimulation={onChangeSimId}
      onReset={handleReset}
      displayOptions={displayOptions}
      onChangeDisplayOptions={setDisplayOptions}
      supportsAnimation
      isPlaying={isPlaying}
      onTogglePlay={() => setIsPlaying((p) => !p)}
      animationSpeed={animationSpeed}
      onChangeAnimationSpeed={setAnimationSpeed}
      supportsZoom
      supportsResultantToggle={false}
      supportsComponentsToggle
      leftControls={controls}
      centerCanvas={
        <ShmCanvas
          mode={simConfig.id as ShmCanvasMode}
          timeS={timeS}
          massKg={massKg}
          kNm={kNm}
          amplitudeM={amplitudeM}
          phaseDeg={phaseDeg}
          springArrangement={springArrangement}
          springMassKg={springMassKg}
          k1Nm={k1Nm}
          k2Nm={k2Nm}
          gravityMs2={gravityMs2}
          springAmpM={springAmpM}
          pendSubMode={pendSubMode}
          pendLengthM={pendLengthM}
          pendMassKg={pendMassKg}
          pendGMs2={pendGMs2}
          pendAmpDeg={pendAmpDeg}
          pivotDistM={pivotDistM}
          icmKgM2={icmKgM2}
          kappaNmRad={kappaNmRad}
          inertiaDiskKgM2={inertiaDiskKgM2}
          coordMode={coordMode}
          coordOmega={coordOmega}
          supMode={supMode}
          supA1={supA1}
          supA2={supA2}
          supOmega1={supOmega1}
          supOmega2={supOmega2}
          supDeltaDeg={supDeltaDeg}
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
