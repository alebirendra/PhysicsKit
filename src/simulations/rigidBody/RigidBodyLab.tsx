import { useEffect, useState } from 'react';
import { SIMULATIONS, getSimulationById } from '../../content/registry';
import type { SimulationId } from '../../types/physics';
import {
  compoundPendulumRodPlusBob,
  generalRigidBodyKineticEnergy,
  gyroscopePrecession,
  intermediateAxisGrowthRate,
  rollingInclineDynamics,
  simulateTorqueFreeEuler,
  torsionalPendulumDynamics,
  uniformRodPhysicalPendulum,
  type RollingShapeId,
} from '../../services/physics/rigidBodyMath';
import { formatNum } from '../../services/physics/vectorMath';
import { MathBlock } from '../../components/equations/MathText';
import { ParamControl } from '../../components/simulation/ParamControl';
import {
  type DisplayOptionsState,
  SimulationWorkspace,
} from '../../components/simulation/SimulationWorkspace';
import { RigidBodyCanvas, type RigidBodyCanvasMode } from './RigidBodyCanvas';

interface RigidBodyLabProps {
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

export function RigidBodyLab({
  activeSimId,
  onChangeSimId,
  onNavigateTopicTitle,
}: RigidBodyLabProps) {
  const sims12 = SIMULATIONS.filter((s) => s.chapterId === 'rigid-body-dynamics');
  const simConfig =
    sims12.find((s) => s.id === activeSimId) ??
    getSimulationById('rb-translation-rolling') ??
    sims12[0];

  const [displayOptions, setDisplayOptions] = useState<DisplayOptionsState>(DEFAULT_DISPLAY);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [tNow, setTNow] = useState(0.8);

  // Mode 1: Translation, König KE & Rolling Incline
  const [rollSubMode, setRollSubMode] = useState<'rolling-incline' | 'translation-rotation'>('rolling-incline');
  const [rollShape, setRollShape] = useState<RollingShapeId>('solid-sphere');
  const [rollMass, setRollMass] = useState(4.0);
  const [rollRadius, setRollRadius] = useState(0.3);
  const [inclineDeg, setInclineDeg] = useState(30);
  const [muStatic, setMuStatic] = useState(0.35);
  const [vCm, setVCm] = useState(6.0);

  // Mode 2: Physical, Compound & Torsional Pendulums
  const [pendSubMode, setPendSubMode] = useState<'physical-compound' | 'torsional'>('physical-compound');
  const [pendKind, setPendKind] = useState<'uniform-rod' | 'rod-bob'>('uniform-rod');
  const [pendLength, setPendLength] = useState(1.2);
  const [pendOffsetD, setPendOffsetD] = useState(0.45);
  const [bobMassRatio, setBobMassRatio] = useState(1.5);
  const [torsionKappa, setTorsionKappa] = useState(4.0);
  const [torsionInertia, setTorsionInertia] = useState(0.25);
  const [torsionAmpDeg, setTorsionAmpDeg] = useState(35);
  const [hasTestRing, setHasTestRing] = useState(false);

  // Mode 3: Gyroscope & Nutation
  const [gyroMass, setGyroMass] = useState(1.5);
  const [gyroPivotD, setGyroPivotD] = useState(0.2);
  const [gyroSpinOmega, setGyroSpinOmega] = useState(120);
  const [gyroTiltDeg, setGyroTiltDeg] = useState(60);
  const [nutationAmpDeg, setNutationAmpDeg] = useState(4.0);

  // Mode 4: Euler Equations & Dzhanibekov Intermediate-Axis Instability
  const [eulerPreset, setEulerPreset] = useState<'minor-stable' | 'intermediate-flip' | 'major-stable' | 'symmetric-top'>('intermediate-flip');
  const [inertia1, setInertia1] = useState(1.0);
  const [inertia2, setInertia2] = useState(2.0);
  const [inertia3, setInertia3] = useState(4.0);
  const [spinRate, setSpinRate] = useState(6.0);
  const [perturbation, setPerturbation] = useState(0.15);

  useEffect(() => {
    setIsPlaying(false);
    setTNow(simConfig.id === 'rb-euler-dzhanibekov' ? 1.6 : 0.8);
  }, [simConfig.id]);

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      setTNow((prev) => {
        const next = prev + dt * speed;
        const limit = simConfig.id === 'rb-euler-dzhanibekov' ? 6.0 : 4.0;
        return next > limit ? 0 : Number(next.toFixed(3));
      });
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, speed, simConfig.id]);

  const handleReset = () => {
    setDisplayOptions(DEFAULT_DISPLAY);
    setIsPlaying(false);
    setSpeed(1);
    setTNow(simConfig.id === 'rb-euler-dzhanibekov' ? 1.6 : 0.8);
    if (simConfig.id === 'rb-translation-rolling') {
      setRollSubMode('rolling-incline');
      setRollShape('solid-sphere');
      setRollMass(4.0);
      setRollRadius(0.3);
      setInclineDeg(30);
      setMuStatic(0.35);
      setVCm(6.0);
    } else if (simConfig.id === 'rb-pendulums') {
      setPendSubMode('physical-compound');
      setPendKind('uniform-rod');
      setPendLength(1.2);
      setPendOffsetD(0.45);
      setBobMassRatio(1.5);
      setTorsionKappa(4.0);
      setTorsionInertia(0.25);
      setTorsionAmpDeg(35);
      setHasTestRing(false);
    } else if (simConfig.id === 'rb-gyroscope-top') {
      setGyroMass(1.5);
      setGyroPivotD(0.2);
      setGyroSpinOmega(120);
      setGyroTiltDeg(60);
      setNutationAmpDeg(4.0);
    } else {
      setEulerPreset('intermediate-flip');
      setInertia1(1.0);
      setInertia2(2.0);
      setInertia3(4.0);
      setSpinRate(6.0);
      setPerturbation(0.15);
    }
  };

  // Live computations for right-hand telemetry cards
  const rollDyn = rollingInclineDynamics(rollShape, rollMass, rollRadius, inclineDeg, muStatic);
  const konig = generalRigidBodyKineticEnergy(
    rollMass,
    vCm,
    rollDyn.shapeFactor * rollMass * rollRadius * rollRadius,
    vCm / Math.max(0.05, rollRadius),
  );

  const rodPend = uniformRodPhysicalPendulum(2.0, pendLength, pendOffsetD);
  const compPend = compoundPendulumRodPlusBob(
    2.0,
    pendLength,
    pendKind === 'rod-bob' ? 2.0 * bobMassRatio : 0,
    0.1,
    Math.max(0, 0.5 * pendLength - pendOffsetD),
  );
  const torDyn = torsionalPendulumDynamics(torsionInertia + (hasTestRing ? 0.16 : 0), torsionKappa);

  const gyroStats = gyroscopePrecession(gyroMass, gyroPivotD, 0.008, gyroSpinOmega, gyroTiltDeg);

  const ip =
    eulerPreset === 'symmetric-top'
      ? { x: inertia1, y: inertia1, z: inertia3 }
      : { x: inertia1, y: inertia2, z: inertia3 };
  const w0 =
    eulerPreset === 'minor-stable'
      ? { x: spinRate, y: perturbation, z: perturbation }
      : eulerPreset === 'intermediate-flip'
        ? { x: perturbation, y: spinRate, z: perturbation }
        : eulerPreset === 'major-stable'
          ? { x: perturbation, y: perturbation, z: spinRate }
          : { x: perturbation * 4.5, y: 0, z: spinRate };
  const eulerOut = simulateTorqueFreeEuler(w0, ip, Math.max(0.02, tNow), 0.02);
  const growth = intermediateAxisGrowthRate(ip, spinRate);

  const controls = (
    <div className="space-y-4">
      {simConfig.id === 'rb-translation-rolling' && (
        <>
          <div className="grid grid-cols-2 gap-1 p-1 bg-slate-100 rounded-lg" role="group" aria-label="Rolling mode">
            <button
              type="button"
              onClick={() => setRollSubMode('rolling-incline')}
              className={`py-1.5 rounded-md text-xs font-semibold transition-colors ${
                rollSubMode === 'rolling-incline' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
              }`}
            >
              Rolling Incline
            </button>
            <button
              type="button"
              onClick={() => setRollSubMode('translation-rotation')}
              className={`py-1.5 rounded-md text-xs font-semibold transition-colors ${
                rollSubMode === 'translation-rotation' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
              }`}
            >
              IC &amp; König KE
            </button>
          </div>

          <div className="grid grid-cols-2 gap-1 p-1 bg-slate-100 rounded-lg" role="group" aria-label="Rolling shape">
            {(
              [
                { id: 'solid-sphere', label: 'Sphere (2/5)' },
                { id: 'disk', label: 'Disk (1/2)' },
                { id: 'spherical-shell', label: 'Shell (2/3)' },
                { id: 'ring', label: 'Ring (1)' },
              ] as const
            ).map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setRollShape(s.id)}
                className={`py-1 rounded-md text-xs font-semibold ${
                  rollShape === s.id ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>

          <ParamControl
            id="rb-tnow"
            label="Elapsed Time t"
            value={tNow}
            min={0}
            max={4.0}
            step={0.05}
            unit="s"
            accentColor="#0F172A"
            onChange={setTNow}
          />
          <ParamControl
            id="rb-mass"
            label="Body Mass M"
            value={rollMass}
            min={1.0}
            max={12.0}
            step={0.5}
            unit="kg"
            accentColor="#2563EB"
            onChange={setRollMass}
          />

          {rollSubMode === 'rolling-incline' ? (
            <>
              <ParamControl
                id="rb-inc"
                label="Incline Angle θ"
                value={inclineDeg}
                min={10}
                max={60}
                step={1}
                unit="°"
                accentColor="#2563EB"
                onChange={setInclineDeg}
              />
              <ParamControl
                id="rb-mu"
                label="Static Friction μ_s"
                value={muStatic}
                min={0.05}
                max={0.8}
                step={0.05}
                unit=""
                accentColor="#DC2626"
                onChange={setMuStatic}
              />
            </>
          ) : (
            <>
              <ParamControl
                id="rb-vcm"
                label="Center Speed v_CM"
                value={vCm}
                min={1.0}
                max={12.0}
                step={0.5}
                unit="m/s"
                accentColor="#2563EB"
                onChange={setVCm}
              />
              <ParamControl
                id="rb-rad"
                label="Wheel Radius R"
                value={rollRadius}
                min={0.15}
                max={0.6}
                step={0.05}
                unit="m"
                accentColor="#059669"
                onChange={setRollRadius}
              />
            </>
          )}
        </>
      )}

      {simConfig.id === 'rb-pendulums' && (
        <>
          <div className="grid grid-cols-2 gap-1 p-1 bg-slate-100 rounded-lg" role="group" aria-label="Pendulum family">
            <button
              type="button"
              onClick={() => setPendSubMode('physical-compound')}
              className={`py-1.5 rounded-md text-xs font-semibold transition-colors ${
                pendSubMode === 'physical-compound' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
              }`}
            >
              Physical &amp; Kater
            </button>
            <button
              type="button"
              onClick={() => setPendSubMode('torsional')}
              className={`py-1.5 rounded-md text-xs font-semibold transition-colors ${
                pendSubMode === 'torsional' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
              }`}
            >
              Torsional
            </button>
          </div>

          {pendSubMode === 'physical-compound' ? (
            <>
              <div className="grid grid-cols-2 gap-1 p-1 bg-slate-100 rounded-lg" role="group" aria-label="Pendulum geometry">
                <button
                  type="button"
                  onClick={() => setPendKind('uniform-rod')}
                  className={`py-1 rounded-md text-xs font-semibold ${
                    pendKind === 'uniform-rod' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
                  }`}
                >
                  Uniform Rod
                </button>
                <button
                  type="button"
                  onClick={() => setPendKind('rod-bob')}
                  className={`py-1 rounded-md text-xs font-semibold ${
                    pendKind === 'rod-bob' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
                  }`}
                >
                  Rod + Bob
                </button>
              </div>

              <ParamControl
                id="rb-plen"
                label="Rod Length L"
                value={pendLength}
                min={0.6}
                max={2.2}
                step={0.1}
                unit="m"
                accentColor="#2563EB"
                onChange={setPendLength}
              />
              <ParamControl
                id="rb-poff"
                label="Pivot Offset d from CM"
                value={pendOffsetD}
                min={0.05}
                max={Number((pendLength * 0.5).toFixed(2))}
                step={0.05}
                unit="m"
                accentColor="#DC2626"
                onChange={setPendOffsetD}
              />
              {pendKind === 'rod-bob' && (
                <ParamControl
                  id="rb-bobm"
                  label="Bob / Rod Mass Ratio"
                  value={bobMassRatio}
                  min={0.25}
                  max={4.0}
                  step={0.25}
                  unit="×"
                  accentColor="#D97706"
                  onChange={setBobMassRatio}
                />
              )}
            </>
          ) : (
            <>
              <div className="grid grid-cols-2 gap-1 p-1 bg-slate-100 rounded-lg" role="group" aria-label="Test ring load">
                <button
                  type="button"
                  onClick={() => setHasTestRing(false)}
                  className={`py-1 rounded-md text-xs font-semibold ${
                    !hasTestRing ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
                  }`}
                >
                  Empty Cradle
                </button>
                <button
                  type="button"
                  onClick={() => setHasTestRing(true)}
                  className={`py-1 rounded-md text-xs font-semibold ${
                    hasTestRing ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
                  }`}
                >
                  + Test Ring
                </button>
              </div>
              <ParamControl
                id="rb-kappa"
                label="Torsion Stiffness κ"
                value={torsionKappa}
                min={1.0}
                max={12.0}
                step={0.5}
                unit="N·m/rad"
                accentColor="#D97706"
                onChange={setTorsionKappa}
              />
              <ParamControl
                id="rb-ti"
                label="Cradle Inertia I₀"
                value={torsionInertia}
                min={0.1}
                max={1.0}
                step={0.05}
                unit="kg·m²"
                accentColor="#2563EB"
                onChange={setTorsionInertia}
              />
              <ParamControl
                id="rb-tamp"
                label="Twist Amplitude θ₀"
                value={torsionAmpDeg}
                min={10}
                max={75}
                step={5}
                unit="°"
                accentColor="#DC2626"
                onChange={setTorsionAmpDeg}
              />
            </>
          )}
        </>
      )}

      {simConfig.id === 'rb-gyroscope-top' && (
        <>
          <ParamControl
            id="rb-gmass"
            label="Rotor Mass M"
            value={gyroMass}
            min={0.5}
            max={4.0}
            step={0.25}
            unit="kg"
            accentColor="#2563EB"
            onChange={setGyroMass}
          />
          <ParamControl
            id="rb-gpiv"
            label="Pivot Offset d"
            value={gyroPivotD}
            min={0.05}
            max={0.4}
            step={0.05}
            unit="m"
            accentColor="#DC2626"
            onChange={setGyroPivotD}
          />
          <ParamControl
            id="rb-gspin"
            label="Wheel Spin ω_s"
            value={gyroSpinOmega}
            min={40}
            max={260}
            step={10}
            unit="rad/s"
            accentColor="#059669"
            onChange={setGyroSpinOmega}
          />
          <ParamControl
            id="rb-gtilt"
            label="Tilt Angle θ₀"
            value={gyroTiltDeg}
            min={20}
            max={85}
            step={5}
            unit="°"
            accentColor="#2563EB"
            onChange={setGyroTiltDeg}
          />
          <ParamControl
            id="rb-gnut"
            label="Nutation Dip Δθ"
            value={nutationAmpDeg}
            min={0.0}
            max={12.0}
            step={1.0}
            unit="°"
            accentColor="#D97706"
            onChange={setNutationAmpDeg}
          />
        </>
      )}

      {simConfig.id === 'rb-euler-dzhanibekov' && (
        <>
          <div className="grid grid-cols-2 gap-1 p-1 bg-slate-100 rounded-lg" role="group" aria-label="Principal spin axis preset">
            {(
              [
                { id: 'minor-stable', label: 'Minor I₁ (Stable)' },
                { id: 'intermediate-flip', label: 'Interm. I₂ (Flip!)' },
                { id: 'major-stable', label: 'Major I₃ (Stable)' },
                { id: 'symmetric-top', label: 'Symmetric Top' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setEulerPreset(opt.id)}
                className={`py-1.5 rounded-md text-xs font-semibold transition-colors ${
                  eulerPreset === opt.id ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <ParamControl
            id="rb-e-t"
            label="Simulation Time t"
            value={tNow}
            min={0}
            max={6.0}
            step={0.05}
            unit="s"
            accentColor="#0F172A"
            onChange={setTNow}
          />
          <ParamControl
            id="rb-e-spin"
            label="Primary Spin ω₀"
            value={spinRate}
            min={2.0}
            max={10.0}
            step={0.5}
            unit="rad/s"
            accentColor="#DC2626"
            onChange={setSpinRate}
          />
          <ParamControl
            id="rb-e-pert"
            label="Seed Wobble ε"
            value={perturbation}
            min={0.02}
            max={0.5}
            step={0.02}
            unit="rad/s"
            accentColor="#2563EB"
            onChange={setPerturbation}
          />
          <ParamControl
            id="rb-e-i2"
            label="Intermediate I₂"
            value={inertia2}
            min={1.2}
            max={3.6}
            step={0.2}
            unit="kg·m²"
            accentColor="#059669"
            onChange={setInertia2}
          />
        </>
      )}
    </div>
  );

  const liveReadouts = (
    <div className="space-y-2.5 text-sm">
      {simConfig.id === 'rb-translation-rolling' && (
        <>
          {rollSubMode === 'rolling-incline' ? (
            <>
              <div className="p-3 rounded-lg bg-blue-50 border border-blue-200 space-y-1">
                <div className="text-xs font-semibold text-blue-700">Center-of-Mass Acceleration</div>
                <MathBlock
                  latex={`a_{\\text{CM}} = ${formatNum(rollDyn.aCmActual, 2)}\\text{ m/s}^2`}
                  displayMode={false}
                />
                <div className="pt-0.5">
                  <MathBlock
                    latex={`\\mu_{\\text{crit}} = ${formatNum(rollDyn.muCritical, 3)}`}
                    displayMode={false}
                  />
                </div>
              </div>
              <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200 space-y-1">
                <div className="text-xs font-semibold text-emerald-700">Rotational Share K_rot / K</div>
                <MathBlock
                  latex={`\\frac{c}{1 + c} = ${formatNum(rollDyn.kRotFraction * 100, 1)}\\%`}
                  displayMode={false}
                />
              </div>
            </>
          ) : (
            <>
              <div className="p-3 rounded-lg bg-blue-50 border border-blue-200 space-y-1">
                <div className="text-xs font-semibold text-blue-700">König Energy Breakdown</div>
                <MathBlock
                  latex={`K_{\\text{trans}} = ${formatNum(konig.kTrans, 1)}\\text{ J}, \\; K_{\\text{rot}} = ${formatNum(konig.kRot, 1)}\\text{ J}`}
                  displayMode={false}
                />
              </div>
              <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200 space-y-1">
                <div className="text-xs font-semibold text-emerald-700">Total Kinetic Energy</div>
                <MathBlock
                  latex={`K_{\\text{tot}} = ${formatNum(konig.kTotal, 1)}\\text{ J}`}
                  displayMode={false}
                />
              </div>
            </>
          )}
        </>
      )}

      {simConfig.id === 'rb-pendulums' && (
        <>
          {pendSubMode === 'physical-compound' ? (
            <>
              <div className="p-3 rounded-lg bg-blue-50 border border-blue-200 space-y-1">
                <div className="text-xs font-semibold text-blue-700">Oscillation Period &amp; Equivalent Length</div>
                <MathBlock
                  latex={`T = ${formatNum(pendKind === 'uniform-rod' ? rodPend.period : compPend.period, 3)}\\text{ s}`}
                  displayMode={false}
                />
                <div className="pt-0.5">
                  <MathBlock
                    latex={`L_{\\text{eq}} = ${formatNum(pendKind === 'uniform-rod' ? rodPend.equivalentLength : compPend.equivalentLength, 3)}\\text{ m}`}
                    displayMode={false}
                  />
                </div>
              </div>
              {pendKind === 'uniform-rod' && (
                <div className="p-3 rounded-lg bg-amber-50 border border-amber-200 space-y-1">
                  <div className="text-xs font-semibold text-amber-800">Kater Conjugate Pivot</div>
                  <MathBlock
                    latex={`d_2 = \\frac{k_{\\text{CM}}^2}{d_1} = ${formatNum(rodPend.conjugateD, 3)}\\text{ m}`}
                    displayMode={false}
                  />
                </div>
              )}
            </>
          ) : (
            <div className="p-3 rounded-lg bg-blue-50 border border-blue-200 space-y-1">
              <div className="text-xs font-semibold text-blue-700">Torsional Oscillation</div>
              <MathBlock
                latex={`I_{\\text{tot}} = ${formatNum(torsionInertia + (hasTestRing ? 0.16 : 0), 3)}\\text{ kg}\\cdot\\text{m}^2`}
                displayMode={false}
              />
              <div className="pt-0.5">
                <MathBlock
                  latex={`T = 2\\pi\\sqrt{\\frac{I}{\\kappa}} = ${formatNum(torDyn.period, 3)}\\text{ s}`}
                  displayMode={false}
                />
              </div>
            </div>
          )}
        </>
      )}

      {simConfig.id === 'rb-gyroscope-top' && (
        <>
          <div className="p-3 rounded-lg bg-blue-50 border border-blue-200 space-y-1">
            <div className="text-xs font-semibold text-blue-700">Steady Precession Rate</div>
            <MathBlock
              latex={`\\Omega_p = \\frac{Mgd}{I_s\\omega_s} = ${formatNum(gyroStats.omegaPrecession, 2)}\\text{ rad/s}`}
              displayMode={false}
            />
          </div>
          <div className="p-3 rounded-lg bg-amber-50 border border-amber-200 space-y-1">
            <div className="text-xs font-semibold text-amber-800">Gravity Torque &amp; Period</div>
            <MathBlock
              latex={`\\tau = ${formatNum(gyroStats.torqueMag, 2)}\\text{ N}\\cdot\\text{m}, \\; T_p = ${formatNum(gyroStats.precessionPeriod, 2)}\\text{ s}`}
              displayMode={false}
            />
          </div>
        </>
      )}

      {simConfig.id === 'rb-euler-dzhanibekov' && (
        <>
          <div className="p-3 rounded-lg bg-blue-50 border border-blue-200 space-y-1">
            <div className="text-xs font-semibold text-blue-700">Conserved Euler Invariants</div>
            <MathBlock
              latex={`K = ${formatNum(eulerOut.kineticEnergy, 2)}\\text{ J}, \\; |\\vec{L}| = ${formatNum(Math.sqrt(eulerOut.lSquared), 2)}`}
              displayMode={false}
            />
          </div>
          <div className="p-3 rounded-lg bg-amber-50 border border-amber-200 space-y-1">
            <div className="text-xs font-semibold text-amber-800">Intermediate-Axis Instability</div>
            <MathBlock
              latex={`\\sigma = ${formatNum(growth.growthRateSigma, 2)}\\text{ s}^{-1}, \\; t_2 = ${formatNum(growth.doublingTime, 2)}\\text{ s}`}
              displayMode={false}
            />
          </div>
        </>
      )}
    </div>
  );

  return (
    <SimulationWorkspace
      config={simConfig}
      allSimulations={sims12}
      onSelectSimulation={onChangeSimId}
      onReset={handleReset}
      displayOptions={displayOptions}
      onChangeDisplayOptions={setDisplayOptions}
      supportsAnimation
      isPlaying={isPlaying}
      onTogglePlay={() => setIsPlaying((p) => !p)}
      animationSpeed={speed}
      onChangeAnimationSpeed={setSpeed}
      supportsZoom
      supportsResultantToggle={false}
      supportsComponentsToggle={simConfig.id === 'rb-gyroscope-top'}
      leftControls={controls}
      centerCanvas={
        <RigidBodyCanvas
          mode={simConfig.id as RigidBodyCanvasMode}
          tNow={tNow}
          rollSubMode={rollSubMode}
          rollShape={rollShape}
          rollMass={rollMass}
          rollRadius={rollRadius}
          inclineDeg={inclineDeg}
          muStatic={muStatic}
          vCm={vCm}
          pendSubMode={pendSubMode}
          pendKind={pendKind}
          pendLength={pendLength}
          pendOffsetD={pendOffsetD}
          bobMassRatio={bobMassRatio}
          torsionKappa={torsionKappa}
          torsionInertia={torsionInertia}
          torsionAmpDeg={torsionAmpDeg}
          hasTestRing={hasTestRing}
          gyroMass={gyroMass}
          gyroPivotD={gyroPivotD}
          gyroSpinOmega={gyroSpinOmega}
          gyroTiltDeg={gyroTiltDeg}
          nutationAmpDeg={nutationAmpDeg}
          eulerPreset={eulerPreset}
          inertia1={inertia1}
          inertia2={inertia2}
          inertia3={inertia3}
          spinRate={spinRate}
          perturbation={perturbation}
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
