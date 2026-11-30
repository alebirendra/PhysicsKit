import { useEffect, useState } from 'react';
import { SIMULATIONS, getSimulationById } from '../../content/registry';
import type { SimulationId } from '../../types/physics';
import {
  calibrateInertialMass,
  constraintForceAnalysis,
  galileanFrameTransform,
  gasWallPressure,
  impulseMomentumStep,
  momentumConservationCollision,
  netForceAndEquilibrium,
  thirdLawPair,
  twoBodyCoupledSystem,
  type PulseShape,
} from '../../services/physics/newtonsLawsMath';
import { formatNum } from '../../services/physics/vectorMath';
import { MathBlock } from '../../components/equations/MathText';
import { ParamControl } from '../../components/simulation/ParamControl';
import {
  type DisplayOptionsState,
  SimulationWorkspace,
} from '../../components/simulation/SimulationWorkspace';
import { NewtonsLawsCanvas } from './NewtonsLawsCanvas';

interface NewtonsLawsLabProps {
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

export function NewtonsLawsLab({
  activeSimId,
  onChangeSimId,
  onNavigateTopicTitle,
}: NewtonsLawsLabProps) {
  const sims5 = SIMULATIONS.filter((s) => s.chapterId === 'dynamics');
  const simConfig =
    sims5.find((s) => s.id === activeSimId) ??
    getSimulationById('newton-force-mass') ??
    sims5[0];

  const [displayOptions, setDisplayOptions] = useState<DisplayOptionsState>(DEFAULT_DISPLAY);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [tNow, setTNow] = useState(1.2);

  // Mode 1: Force, superposition, Ex 5.1 & Mass calibration
  const [forceMassSubMode, setForceMassSubMode] = useState<'calibration' | 'equilibrium'>('calibration');
  const [stdMassKg, setStdMassKg] = useState(1.0);
  const [appliedForceN, setAppliedForceN] = useState(6.0);
  const [unknownMassKg, setUnknownMassKg] = useState(3.0);
  const [f1Mag, setF1Mag] = useState(80);
  const [f1AngleDeg, setF1AngleDeg] = useState(0);
  const [f2Mag, setF2Mag] = useState(60);
  const [f2AngleDeg, setF2AngleDeg] = useState(60);
  const [equilibriumEnabled, setEquilibriumEnabled] = useState(true);

  // Mode 2: Inertial frames & Galileo
  const [puckMassKg, setPuckMassKg] = useState(0.5);
  const [trainV0, setTrainV0] = useState(4.0);
  const [trainAccel, setTrainAccel] = useState(2.5);

  // Mode 3: Impulse & Constraints
  const [impulseSubMode, setImpulseSubMode] = useState<'impulse' | 'constraints'>('impulse');
  const [pulseShape, setPulseShape] = useState<PulseShape>('triangle');
  const [pulsePeakN, setPulsePeakN] = useState(30);
  const [pulseDurationS, setPulseDurationS] = useState(0.8);
  const [cartMassKg, setCartMassKg] = useState(2.0);
  const [cartV0, setCartV0] = useState(2.0);
  const [constraintGeometry, setConstraintGeometry] = useState<'table' | 'incline' | 'coupled' | 'gas'>('incline');
  const [inclineDeg, setInclineDeg] = useState(30);
  const [muK, setMuK] = useState(0);
  const [appliedUpForceN, setAppliedUpForceN] = useState(0);
  const [coupledM1Kg, setCoupledM1Kg] = useState(2.0);
  const [coupledM2Kg, setCoupledM2Kg] = useState(4.0);
  const [coupledDriveN, setCoupledDriveN] = useState(30);
  const [gasMoleculeCount, setGasMoleculeCount] = useState(18);
  const [gasSpeedX, setGasSpeedX] = useState(400);
  const [gasBoxLengthM, setGasBoxLengthM] = useState(1.2);

  // Mode 4: Third Law & Conservation of Momentum
  const [thirdLawSubMode, setThirdLawSubMode] = useState<'push' | 'collision'>('push');
  const [mass1Kg, setMass1Kg] = useState(50);
  const [mass2Kg, setMass2Kg] = useState(100);
  const [pushForceN, setPushForceN] = useState(200);
  const [collisionV1i, setCollisionV1i] = useState(4.0);
  const [collisionRestitution, setCollisionRestitution] = useState(1.0);

  const activeTMax =
    simConfig.id === 'newton-force-mass'
      ? 2.2
      : simConfig.id === 'newton-inertial-frames'
        ? 3.0
        : simConfig.id === 'newton-impulse-constraints'
          ? impulseSubMode === 'impulse'
            ? Math.max(1.2, pulseDurationS * 1.45)
            : 4.0
          : 2.0;

  useEffect(() => {
    setIsPlaying(false);
    if (simConfig.id === 'newton-force-mass') {
      setTNow(1.4);
    } else if (simConfig.id === 'newton-inertial-frames') {
      setTNow(1.8);
    } else if (simConfig.id === 'newton-impulse-constraints') {
      setTNow(0.6);
    } else {
      setTNow(0.5);
    }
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
        return next > activeTMax ? 0 : Number(next.toFixed(3));
      });
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, speed, activeTMax]);

  const handleReset = () => {
    setDisplayOptions(DEFAULT_DISPLAY);
    setIsPlaying(false);
    setSpeed(1);
    if (simConfig.id === 'newton-force-mass') {
      setForceMassSubMode('calibration');
      setStdMassKg(1.0);
      setAppliedForceN(6.0);
      setUnknownMassKg(3.0);
      setF1Mag(80);
      setF1AngleDeg(0);
      setF2Mag(60);
      setF2AngleDeg(60);
      setEquilibriumEnabled(true);
      setTNow(1.4);
    } else if (simConfig.id === 'newton-inertial-frames') {
      setPuckMassKg(0.5);
      setTrainV0(4.0);
      setTrainAccel(2.5);
      setTNow(1.8);
    } else if (simConfig.id === 'newton-impulse-constraints') {
      setImpulseSubMode('impulse');
      setPulseShape('triangle');
      setPulsePeakN(30);
      setPulseDurationS(0.8);
      setCartMassKg(2.0);
      setCartV0(2.0);
      setConstraintGeometry('incline');
      setInclineDeg(30);
      setMuK(0);
      setAppliedUpForceN(0);
      setCoupledM1Kg(2.0);
      setCoupledM2Kg(4.0);
      setCoupledDriveN(30);
      setGasMoleculeCount(18);
      setGasSpeedX(400);
      setGasBoxLengthM(1.2);
      setTNow(0.6);
    } else {
      setThirdLawSubMode('push');
      setMass1Kg(50);
      setMass2Kg(100);
      setPushForceN(200);
      setCollisionV1i(4.0);
      setCollisionRestitution(1.0);
      setTNow(0.5);
    }
  };

  const renderByMode = () => {
    if (simConfig.id === 'newton-force-mass') {
      const aStd = appliedForceN / Math.max(0.1, stdMassKg);
      const aUnk = appliedForceN / Math.max(0.1, unknownMassKg);
      const calibratedMass = calibrateInertialMass(stdMassKg, aStd, aUnk);
      const eq = netForceAndEquilibrium([
        { magnitude: f1Mag, angleDeg: f1AngleDeg },
        { magnitude: f2Mag, angleDeg: f2AngleDeg },
      ]);

      return {
        mode: 'newton-force-mass' as const,
        leftControls: (
          <div className="space-y-3">
            <div className="inline-flex w-full p-1 rounded-lg bg-slate-100" role="group" aria-label="Force and mass sub-mode">
              <button
                type="button"
                onClick={() => setForceMassSubMode('calibration')}
                className={`flex-1 py-1.5 rounded-md text-xs font-semibold transition-colors ${
                  forceMassSubMode === 'calibration' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
                }`}
              >
                Mass Calibration
              </button>
              <button
                type="button"
                onClick={() => setForceMassSubMode('equilibrium')}
                className={`flex-1 py-1.5 rounded-md text-xs font-semibold transition-colors ${
                  forceMassSubMode === 'equilibrium' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
                }`}
              >
                Equilibrium (5.11)
              </button>
            </div>

            {forceMassSubMode === 'calibration' ? (
              <>
                <ParamControl
                  id="nl-fstd"
                  label="Spring Force F"
                  value={appliedForceN}
                  min={1.0}
                  max={15.0}
                  step={0.5}
                  unit="N"
                  onChange={setAppliedForceN}
                />
                <ParamControl
                  id="nl-mstd"
                  label="Standard Body m_s"
                  value={stdMassKg}
                  min={0.5}
                  max={3.0}
                  step={0.5}
                  unit="kg"
                  onChange={setStdMassKg}
                />
                <ParamControl
                  id="nl-munk"
                  label="Unknown Mass m_in"
                  value={unknownMassKg}
                  min={0.5}
                  max={6.0}
                  step={0.25}
                  unit="kg"
                  onChange={setUnknownMassKg}
                />
                <ParamControl
                  id="nl-tcal"
                  label="Elapsed Time t"
                  value={tNow}
                  min={0}
                  max={activeTMax}
                  step={0.05}
                  unit="s"
                  onChange={(v) => {
                    setIsPlaying(false);
                    setTNow(v);
                  }}
                />
              </>
            ) : (
              <>
                <ParamControl
                  id="nl-f1mag"
                  label="Cable Force F₁"
                  value={f1Mag}
                  min={10}
                  max={120}
                  step={5}
                  unit="N"
                  onChange={setF1Mag}
                />
                <ParamControl
                  id="nl-f1ang"
                  label="Angle θ₁"
                  value={f1AngleDeg}
                  min={-180}
                  max={180}
                  step={5}
                  unit="°"
                  onChange={setF1AngleDeg}
                />
                <ParamControl
                  id="nl-f2mag"
                  label="Cable Force F₂"
                  value={f2Mag}
                  min={10}
                  max={120}
                  step={5}
                  unit="N"
                  onChange={setF2Mag}
                />
                <ParamControl
                  id="nl-f2ang"
                  label="Angle θ₂"
                  value={f2AngleDeg}
                  min={-180}
                  max={180}
                  step={5}
                  unit="°"
                  onChange={setF2AngleDeg}
                />
                <label className="flex items-center gap-2 px-2.5 py-2 rounded-lg border border-slate-200 cursor-pointer hover:bg-slate-50 text-xs font-medium text-slate-700">
                  <input
                    type="checkbox"
                    checked={equilibriumEnabled}
                    onChange={(e) => setEquilibriumEnabled(e.target.checked)}
                    className="accent-red-600"
                  />
                  <span>Apply Anchor Reaction F_g = −(F₁ + F₂)</span>
                </label>
              </>
            )}
          </div>
        ),
        presets: (
          <div className="space-y-1.5">
            <div className="text-xs font-medium text-slate-600">Curriculum Presets</div>
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => {
                  setForceMassSubMode('calibration');
                  setStdMassKg(1.0);
                  setAppliedForceN(6.0);
                  setUnknownMassKg(3.0);
                  setTNow(1.4);
                }}
                className="px-2.5 py-1 rounded-md border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-medium text-slate-700"
              >
                Equal vs 3x Mass
              </button>
              <button
                type="button"
                onClick={() => {
                  setForceMassSubMode('equilibrium');
                  setF1Mag(80);
                  setF1AngleDeg(0);
                  setF2Mag(60);
                  setF2AngleDeg(60);
                  setEquilibriumEnabled(true);
                }}
                className="px-2.5 py-1 rounded-md border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-medium text-slate-700"
              >
                Ex 5.1 Equilibrium Post
              </button>
            </div>
          </div>
        ),
        rightCalculations:
          forceMassSubMode === 'calibration' ? (
            <div className="space-y-2.5 text-xs">
              <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 space-y-1">
                <div className="text-slate-500 font-medium">Concept of Force (Sec 5.1)</div>
                <MathBlock latex={`F = m_s a_s = ${formatNum(appliedForceN, 2)}\\text{ N}`} displayMode={false} />
                <div>
                  <MathBlock latex={`a_s = ${formatNum(aStd, 2)}\\text{ m/s}^2`} displayMode={false} />
                </div>
              </div>
              <div className="p-2.5 rounded-lg bg-emerald-50/70 border border-emerald-200 space-y-1">
                <div className="text-emerald-900 font-semibold">Inertia Calibration (Sec 5.3)</div>
                <MathBlock latex={`a_{\\text{in}} = ${formatNum(aUnk, 2)}\\text{ m/s}^2`} displayMode={false} />
                <div>
                  <MathBlock
                    latex={`m_{\\text{in}} = m_s\\frac{a_s}{a_{\\text{in}}} = ${formatNum(calibratedMass, 2)}\\text{ kg}`}
                    displayMode={false}
                  />
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-2.5 text-xs">
              <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 space-y-1">
                <div className="text-slate-500 font-medium">Applied Vector Sum</div>
                <MathBlock
                  latex={`\\vec{F}_1+\\vec{F}_2 = (${formatNum(eq.netVec.x, 1)},\\, ${formatNum(eq.netVec.y, 1)})\\text{ N}`}
                  displayMode={false}
                />
                <div>
                  <MathBlock
                    latex={`|\\vec{F}_1+\\vec{F}_2| = ${formatNum(eq.netMag, 1)}\\text{ N at }${formatNum(eq.netAngleDeg, 1)}^\\circ`}
                    displayMode={false}
                  />
                </div>
              </div>
              <div className="p-2.5 rounded-lg bg-red-50/70 border border-red-200 space-y-1">
                <div className="text-red-900 font-semibold">
                  {equilibriumEnabled ? 'Balancing Anchor Force (ΣF = 0)' : 'Unbalanced Net Force'}
                </div>
                <MathBlock
                  latex={`\\vec{F}_g = (${formatNum(eq.equilibrantVec.x, 1)},\\, ${formatNum(eq.equilibrantVec.y, 1)})\\text{ N}`}
                  displayMode={false}
                />
                <div>
                  <MathBlock
                    latex={`|\\vec{F}_g| = ${formatNum(eq.equilibrantMag, 1)}\\text{ N at }${formatNum(eq.equilibrantAngleDeg, 1)}^\\circ`}
                    displayMode={false}
                  />
                </div>
              </div>
            </div>
          ),
      };
    }

    if (simConfig.id === 'newton-inertial-frames') {
      const vTrainNow = trainV0 + trainAccel * tNow;
      const gal = galileanFrameTransform(trainV0, 0, vTrainNow, trainAccel, puckMassKg);

      return {
        mode: 'newton-inertial-frames' as const,
        leftControls: (
          <div className="space-y-3">
            <ParamControl
              id="nl-pmass"
              label="Puck Mass m"
              value={puckMassKg}
              min={0.2}
              max={2.0}
              step={0.1}
              unit="kg"
              onChange={setPuckMassKg}
            />
            <ParamControl
              id="nl-tv0"
              label="Train Initial Speed V₀"
              value={trainV0}
              min={0}
              max={8.0}
              step={0.5}
              unit="m/s"
              onChange={setTrainV0}
            />
            <ParamControl
              id="nl-tacc"
              label="Frame Acceleration A_frame"
              value={trainAccel}
              min={-4.0}
              max={4.0}
              step={0.5}
              unit="m/s²"
              onChange={setTrainAccel}
            />
            <ParamControl
              id="nl-tgal"
              label="Time t"
              value={tNow}
              min={0}
              max={activeTMax}
              step={0.05}
              unit="s"
              onChange={(v) => {
                setIsPlaying(false);
                setTNow(v);
              }}
            />
          </div>
        ),
        presets: (
          <div className="space-y-1.5">
            <div className="text-xs font-medium text-slate-600">Frame Presets</div>
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => {
                  setTrainV0(4.5);
                  setTrainAccel(0);
                  setTNow(1.8);
                }}
                className="px-2.5 py-1 rounded-md border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-medium text-slate-700"
              >
                Galileo Ship (A_frame = 0)
              </button>
              <button
                type="button"
                onClick={() => {
                  setTrainV0(5.0);
                  setTrainAccel(-3.0);
                  setTNow(1.6);
                }}
                className="px-2.5 py-1 rounded-md border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-medium text-slate-700"
              >
                Braking Train
              </button>
            </div>
          </div>
        ),
        rightCalculations: (
          <div className="space-y-2.5 text-xs">
            <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 space-y-1">
              <div className="text-slate-500 font-medium">Ground Inertial Frame S</div>
              <MathBlock latex={`F_{\\text{real,horiz}} = 0\\text{ N}`} displayMode={false} />
              <div>
                <MathBlock latex={`v = ${formatNum(trainV0, 2)}\\text{ m/s}, \\quad a = 0`} displayMode={false} />
              </div>
            </div>

            <div
              className={`p-2.5 rounded-lg border space-y-1 ${
                gal.isInertial ? 'bg-emerald-50/70 border-emerald-200' : 'bg-red-50/70 border-red-200'
              }`}
            >
              <div className={`font-semibold ${gal.isInertial ? 'text-emerald-900' : 'text-red-900'}`}>
                Train Frame S&apos; ({gal.isInertial ? 'Inertial' : 'Non-Inertial'})
              </div>
              <MathBlock latex={`v' = v - V_{\\text{train}} = ${formatNum(gal.vPrime, 2)}\\text{ m/s}`} displayMode={false} />
              <div>
                <MathBlock latex={`a' = -A_{\\text{frame}} = ${formatNum(gal.aPrime, 2)}\\text{ m/s}^2`} displayMode={false} />
              </div>
              <div>
                <MathBlock
                  latex={`F_{\\text{pseudo}} = -m A_{\\text{frame}} = ${formatNum(gal.apparentPseudoForce, 2)}\\text{ N}`}
                  displayMode={false}
                />
              </div>
            </div>
          </div>
        ),
      };
    }

    if (simConfig.id === 'newton-impulse-constraints') {
      const imp = impulseMomentumStep(cartMassKg, cartV0, pulsePeakN, pulseDurationS, pulseShape, tNow);
      const con = constraintForceAnalysis(cartMassKg, constraintGeometry === 'table' ? 0 : inclineDeg, appliedUpForceN);
      const coupled = twoBodyCoupledSystem(coupledM1Kg, coupledM2Kg, coupledDriveN, muK);
      const gas = gasWallPressure(gasMoleculeCount, 5e-26, gasSpeedX, 0.04, gasBoxLengthM);

      return {
        mode: 'newton-impulse-constraints' as const,
        leftControls: (
          <div className="space-y-3">
            <div className="inline-flex w-full p-1 rounded-lg bg-slate-100" role="group" aria-label="Impulse or constraints sub-mode">
              <button
                type="button"
                onClick={() => setImpulseSubMode('impulse')}
                className={`flex-1 py-1.5 px-1 rounded-md text-[11px] font-semibold transition-colors whitespace-nowrap ${
                  impulseSubMode === 'impulse' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
                }`}
              >
                Impulse (dp/dt)
              </button>
              <button
                type="button"
                onClick={() => setImpulseSubMode('constraints')}
                className={`flex-1 py-1.5 px-1 rounded-md text-[11px] font-semibold transition-colors whitespace-nowrap ${
                  impulseSubMode === 'constraints' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
                }`}
              >
                Constraint Forces
              </button>
            </div>

            {impulseSubMode === 'impulse' ? (
              <>
                <div className="flex gap-1.5">
                  {(['rectangle', 'triangle', 'half-sine'] as const).map((shape) => (
                    <button
                      key={shape}
                      type="button"
                      onClick={() => setPulseShape(shape)}
                      className={`flex-1 py-1 rounded-md border text-[11px] font-medium capitalize ${
                        pulseShape === shape
                          ? 'border-blue-600 bg-blue-50 text-blue-700'
                          : 'border-slate-200 bg-white text-slate-600'
                      }`}
                    >
                      {shape}
                    </button>
                  ))}
                </div>
                <ParamControl
                  id="nl-fpeak"
                  label="Peak Force F_peak"
                  value={pulsePeakN}
                  min={5}
                  max={60}
                  step={5}
                  unit="N"
                  onChange={setPulsePeakN}
                />
                <ParamControl
                  id="nl-dur"
                  label="Pulse Duration Δt"
                  value={pulseDurationS}
                  min={0.2}
                  max={1.6}
                  step={0.1}
                  unit="s"
                  onChange={setPulseDurationS}
                />
                <ParamControl
                  id="nl-cmass"
                  label="Cart Mass m"
                  value={cartMassKg}
                  min={0.5}
                  max={6.0}
                  step={0.5}
                  unit="kg"
                  onChange={setCartMassKg}
                />
                <ParamControl
                  id="nl-cv0"
                  label="Initial Speed v₀"
                  value={cartV0}
                  min={0}
                  max={8.0}
                  step={0.5}
                  unit="m/s"
                  onChange={setCartV0}
                />
                <ParamControl
                  id="nl-timp"
                  label="Clock Time t"
                  value={tNow}
                  min={0}
                  max={activeTMax}
                  step={0.04}
                  unit="s"
                  onChange={(v) => {
                    setIsPlaying(false);
                    setTNow(v);
                  }}
                />
              </>
            ) : (
              <>
                <div className="grid grid-cols-2 gap-1.5">
                  {(['table', 'incline', 'coupled', 'gas'] as const).map((geom) => (
                    <button
                      key={geom}
                      type="button"
                      onClick={() => setConstraintGeometry(geom)}
                      className={`py-1 px-2 rounded-md border text-xs font-medium capitalize ${
                        constraintGeometry === geom
                          ? 'border-blue-600 bg-blue-50 text-blue-700'
                          : 'border-slate-200 bg-white text-slate-600'
                      }`}
                    >
                      {geom === 'coupled' ? '2-Block System' : geom}
                    </button>
                  ))}
                </div>
                {constraintGeometry === 'gas' ? (
                  <>
                    <ParamControl
                      id="nl-nmol"
                      label="Gas Molecules N"
                      value={gasMoleculeCount}
                      min={4}
                      max={36}
                      step={2}
                      onChange={setGasMoleculeCount}
                    />
                    <ParamControl
                      id="nl-gvx"
                      label="Normal Speed v_x"
                      value={gasSpeedX}
                      min={150}
                      max={700}
                      step={25}
                      unit="m/s"
                      onChange={setGasSpeedX}
                    />
                    <ParamControl
                      id="nl-glen"
                      label="Box Length L"
                      value={gasBoxLengthM}
                      min={0.5}
                      max={2.0}
                      step={0.1}
                      unit="m"
                      onChange={setGasBoxLengthM}
                    />
                  </>
                ) : constraintGeometry === 'coupled' ? (
                  <>
                    <ParamControl
                      id="nl-cm1"
                      label="Trailing Mass m₁"
                      value={coupledM1Kg}
                      min={1.0}
                      max={10.0}
                      step={0.5}
                      unit="kg"
                      onChange={setCoupledM1Kg}
                    />
                    <ParamControl
                      id="nl-cm2"
                      label="Lead Mass m₂"
                      value={coupledM2Kg}
                      min={1.0}
                      max={10.0}
                      step={0.5}
                      unit="kg"
                      onChange={setCoupledM2Kg}
                    />
                    <ParamControl
                      id="nl-cdrive"
                      label="Drive Force F"
                      value={coupledDriveN}
                      min={10}
                      max={100}
                      step={5}
                      unit="N"
                      onChange={setCoupledDriveN}
                    />
                    <ParamControl
                      id="nl-cmuk"
                      label="Friction Coeff μ_k"
                      value={muK}
                      min={0}
                      max={0.5}
                      step={0.05}
                      onChange={setMuK}
                    />
                  </>
                ) : (
                  <>
                    <ParamControl
                      id="nl-bmass"
                      label="Block Mass m"
                      value={cartMassKg}
                      min={1.0}
                      max={10.0}
                      step={0.5}
                      unit="kg"
                      onChange={setCartMassKg}
                    />
                    {constraintGeometry === 'incline' && (
                      <>
                        <ParamControl
                          id="nl-inc"
                          label="Ramp Angle θ"
                          value={inclineDeg}
                          min={5}
                          max={65}
                          step={5}
                          unit="°"
                          onChange={setInclineDeg}
                        />
                        <ParamControl
                          id="nl-muk"
                          label="Kinetic Friction μ_k"
                          value={muK}
                          min={0}
                          max={0.6}
                          step={0.05}
                          onChange={setMuK}
                        />
                      </>
                    )}
                    <ParamControl
                      id="nl-fup"
                      label="Upward Pull F_up"
                      value={appliedUpForceN}
                      min={0}
                      max={100}
                      step={2}
                      unit="N"
                      onChange={setAppliedUpForceN}
                    />
                  </>
                )}
              </>
            )}
          </div>
        ),
        presets: (
          <div className="space-y-1.5">
            <div className="text-xs font-medium text-slate-600">Curriculum Presets</div>
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => {
                  setImpulseSubMode('impulse');
                  setPulseShape('triangle');
                  setPulsePeakN(30);
                  setPulseDurationS(0.8);
                  setCartMassKg(2.0);
                  setCartV0(2.0);
                  setTNow(0.8);
                }}
                className="px-2.5 py-1 rounded-md border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-medium text-slate-700"
              >
                Triangle Pulse
              </button>
              <button
                type="button"
                onClick={() => {
                  setImpulseSubMode('constraints');
                  setConstraintGeometry('incline');
                  setCartMassKg(5.0);
                  setInclineDeg(37);
                  setMuK(0.25);
                  setAppliedUpForceN(0);
                }}
                className="px-2.5 py-1 rounded-md border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-medium text-slate-700"
              >
                37° Rough Incline
              </button>
              <button
                type="button"
                onClick={() => {
                  setImpulseSubMode('constraints');
                  setConstraintGeometry('coupled');
                  setCoupledM1Kg(2.0);
                  setCoupledM2Kg(4.0);
                  setCoupledDriveN(30);
                  setMuK(0);
                  setTNow(1.0);
                }}
                className="px-2.5 py-1 rounded-md border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-medium text-slate-700"
              >
                Coupled Blocks (5.12)
              </button>
              <button
                type="button"
                onClick={() => {
                  setImpulseSubMode('constraints');
                  setConstraintGeometry('gas');
                  setGasMoleculeCount(24);
                  setGasSpeedX(450);
                  setGasBoxLengthM(1.0);
                }}
                className="px-2.5 py-1 rounded-md border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-medium text-slate-700"
              >
                Gas Wall Pressure
              </button>
            </div>
          </div>
        ),
        rightCalculations:
          impulseSubMode === 'impulse' ? (
            <div className="space-y-2.5 text-xs">
              <div className="p-2.5 rounded-lg bg-blue-50/70 border border-blue-200 space-y-1">
                <div className="text-blue-900 font-semibold">Impulse Area I = ∫F(t)dt</div>
                <MathBlock latex={`I(t) = ${formatNum(imp.impulseAtT, 2)}\\text{ N}\\cdot\\text{s}`} displayMode={false} />
                <div>
                  <MathBlock latex={`I_{\\text{total}} = ${formatNum(imp.impulseTotal, 2)}\\text{ N}\\cdot\\text{s}`} displayMode={false} />
                </div>
                <div>
                  <MathBlock latex={`F_{\\text{avg}} = ${formatNum(imp.fAvg, 2)}\\text{ N}`} displayMode={false} />
                </div>
              </div>
              <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 space-y-1">
                <div className="text-slate-600 font-medium">Momentum Change Δp = I</div>
                <MathBlock latex={`p_0 = ${formatNum(imp.p0, 2)}\\text{ kg}\\cdot\\text{m/s}`} displayMode={false} />
                <div>
                  <MathBlock latex={`p(t) = ${formatNum(imp.pAtT, 2)}\\text{ kg}\\cdot\\text{m/s}`} displayMode={false} />
                </div>
                <div>
                  <MathBlock latex={`v(t) = ${formatNum(imp.vAtT, 2)}\\text{ m/s}`} displayMode={false} />
                </div>
              </div>
            </div>
          ) : constraintGeometry === 'gas' ? (
            <div className="space-y-2.5 text-xs">
              <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 space-y-1">
                <div className="text-slate-600 font-medium">Wall Collision Impulse</div>
                <MathBlock
                  latex={`\\Delta p_x = 2m v_x = ${(gas.impulsePerBounce * 1e23).toFixed(2)}\\times 10^{-23}\\text{ N}\\cdot\\text{s}`}
                  displayMode={false}
                />
                <div>
                  <MathBlock
                    latex={`f_{\\text{hit}} = \\frac{v_x}{2L} = ${formatNum(gas.collisionFreqPerMolecule, 1)}\\text{ Hz}`}
                    displayMode={false}
                  />
                </div>
              </div>
              <div className="p-2.5 rounded-lg bg-emerald-50/70 border border-emerald-200 space-y-1">
                <div className="text-emerald-900 font-semibold">Time-Averaged Wall Constraint</div>
                <MathBlock
                  latex={`\\bar{F} = N\\frac{m v_x^2}{L} = ${(gas.totalAvgForce * 1e20).toFixed(2)}\\times 10^{-20}\\text{ N}`}
                  displayMode={false}
                />
              </div>
            </div>
          ) : constraintGeometry === 'coupled' ? (
            <div className="space-y-2.5 text-xs">
              <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 space-y-1">
                <div className="text-slate-600 font-medium">System Acceleration (Sec 5.12)</div>
                <MathBlock
                  latex={`a = \\frac{F_{\\text{net}}}{m_1+m_2} = ${formatNum(coupled.accel, 2)}\\text{ m/s}^2`}
                  displayMode={false}
                />
              </div>
              <div className="p-2.5 rounded-lg bg-emerald-50/70 border border-emerald-200 space-y-1">
                <div className="text-emerald-900 font-semibold">Internal Rope Tension T</div>
                <MathBlock
                  latex={`T = f_1 + m_1 a = ${formatNum(coupled.internalForce, 1)}\\text{ N}`}
                  displayMode={false}
                />
              </div>
            </div>
          ) : (
            <div className="space-y-2.5 text-xs">
              <div className="p-2.5 rounded-lg bg-emerald-50/70 border border-emerald-200 space-y-1">
                <div className="text-emerald-900 font-semibold">Constraint Reaction N</div>
                <MathBlock latex={`mg = ${formatNum(con.weight, 1)}\\text{ N}`} displayMode={false} />
                <div>
                  <MathBlock latex={`N = ${formatNum(con.normalMag, 1)}\\text{ N}`} displayMode={false} />
                </div>
              </div>
              <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 space-y-1">
                <div className="text-slate-600 font-medium">Down-Slope Equation of Motion</div>
                <MathBlock latex={`F_\\parallel = mg\\sin\\theta = ${formatNum(con.parallelForce, 1)}\\text{ N}`} displayMode={false} />
                <div>
                  <MathBlock
                    latex={`f_k = \\mu_k N = ${formatNum(muK * con.normalMag, 1)}\\text{ N}`}
                    displayMode={false}
                  />
                </div>
                <div>
                  <MathBlock
                    latex={`a_\\parallel = ${formatNum(Math.max(0, (con.parallelForce - muK * con.normalMag) / Math.max(0.1, cartMassKg)), 2)}\\text{ m/s}^2`}
                    displayMode={false}
                  />
                </div>
              </div>
            </div>
          ),
      };
    }

    // Mode 4: Newton's Third Law (5.5, 5.8) & Momentum Conservation Collision (5.7)
    const tPush = 0.6;
    const pair = thirdLawPair(mass1Kg, mass2Kg, -pushForceN, tPush);
    const col = momentumConservationCollision(mass1Kg, collisionV1i, mass2Kg, 0, collisionRestitution);

    return {
      mode: 'newton-third-law' as const,
      leftControls: (
        <div className="space-y-3">
          <div className="inline-flex w-full p-1 rounded-lg bg-slate-100" role="group" aria-label="Third law or collision sub-mode">
            <button
              type="button"
              onClick={() => setThirdLawSubMode('push')}
              className={`flex-1 py-1.5 px-1 rounded-md text-[11px] font-semibold transition-colors whitespace-nowrap ${
                thirdLawSubMode === 'push' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
              }`}
            >
              3rd Law Pairs
            </button>
            <button
              type="button"
              onClick={() => setThirdLawSubMode('collision')}
              className={`flex-1 py-1.5 px-1 rounded-md text-[11px] font-semibold transition-colors whitespace-nowrap ${
                thirdLawSubMode === 'collision' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
              }`}
            >
              Collision (Sec 5.7)
            </button>
          </div>
          <ParamControl
            id="nl-m1"
            label="Body 1 Mass m₁"
            value={mass1Kg}
            min={20}
            max={160}
            step={10}
            unit="kg"
            onChange={setMass1Kg}
          />
          <ParamControl
            id="nl-m2"
            label="Body 2 Mass m₂"
            value={mass2Kg}
            min={20}
            max={160}
            step={10}
            unit="kg"
            onChange={setMass2Kg}
          />
          {thirdLawSubMode === 'push' ? (
            <ParamControl
              id="nl-push"
              label="Interaction Force |F₁,₂|"
              value={pushForceN}
              min={40}
              max={360}
              step={20}
              unit="N"
              onChange={setPushForceN}
            />
          ) : (
            <>
              <ParamControl
                id="nl-cv1i"
                label="Initial Speed v₁ᵢ"
                value={collisionV1i}
                min={1}
                max={8}
                step={0.5}
                unit="m/s"
                onChange={setCollisionV1i}
              />
              <ParamControl
                id="nl-rest"
                label="Restitution e (0=Stick)"
                value={collisionRestitution}
                min={0}
                max={1}
                step={0.1}
                onChange={setCollisionRestitution}
              />
            </>
          )}
          <ParamControl
            id="nl-t3"
            label="Elapsed Time t"
            value={tNow}
            min={0}
            max={activeTMax}
            step={0.05}
            unit="s"
            onChange={(v) => {
              setIsPlaying(false);
              setTNow(v);
            }}
          />
        </div>
      ),
      presets: (
        <div className="space-y-1.5">
          <div className="text-xs font-medium text-slate-600">Interaction Presets</div>
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => {
                setThirdLawSubMode('push');
                setMass1Kg(50);
                setMass2Kg(150);
                setPushForceN(240);
                setTNow(0.45);
              }}
              className="px-2.5 py-1 rounded-md border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-medium text-slate-700"
            >
              1:3 Skater Push
            </button>
            <button
              type="button"
              onClick={() => {
                setThirdLawSubMode('collision');
                setMass1Kg(60);
                setMass2Kg(20);
                setCollisionV1i(4.0);
                setCollisionRestitution(0);
                setTNow(1.3);
              }}
              className="px-2.5 py-1 rounded-md border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-medium text-slate-700"
            >
              Inelastic Stick (e=0)
            </button>
            <button
              type="button"
              onClick={() => {
                setThirdLawSubMode('collision');
                setMass1Kg(40);
                setMass2Kg(80);
                setCollisionV1i(6.0);
                setCollisionRestitution(1.0);
                setTNow(1.3);
              }}
              className="px-2.5 py-1 rounded-md border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-medium text-slate-700"
            >
              Elastic Bounce (e=1)
            </button>
          </div>
        </div>
      ),
      rightCalculations:
        thirdLawSubMode === 'collision' ? (
          <div className="space-y-2.5 text-xs">
            <div className="p-2.5 rounded-lg bg-emerald-50/70 border border-emerald-200 space-y-1">
              <div className="text-emerald-900 font-semibold">Momentum Conservation (Sec 5.7)</div>
              <MathBlock latex={`P_i = m_1 v_{1i} = ${formatNum(col.pInitial, 1)}\\text{ kg}\\cdot\\text{m/s}`} displayMode={false} />
              <div>
                <MathBlock latex={`P_f = m_1 v_{1f} + m_2 v_{2f} = ${formatNum(col.pFinal, 1)}\\text{ kg}\\cdot\\text{m/s}`} displayMode={false} />
              </div>
            </div>
            <div className="p-2.5 rounded-lg bg-blue-50/70 border border-blue-200 space-y-1">
              <div className="text-blue-900 font-semibold">Post-Collision Velocities</div>
              <MathBlock latex={`v_{1f} = ${formatNum(col.v1f, 2)}\\text{ m/s}`} displayMode={false} />
              <div>
                <MathBlock latex={`v_{2f} = ${formatNum(col.v2f, 2)}\\text{ m/s}`} displayMode={false} />
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-2.5 text-xs">
            <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 space-y-1">
              <div className="text-slate-500 font-medium">Equal &amp; Opposite Forces (Sec 5.5)</div>
              <MathBlock latex={`F_{1,2} = ${formatNum(pair.f12, 0)}\\text{ N}`} displayMode={false} />
              <div>
                <MathBlock latex={`F_{2,1} = +${formatNum(pair.f21, 0)}\\text{ N}`} displayMode={false} />
              </div>
            </div>

            <div className="p-2.5 rounded-lg bg-blue-50/70 border border-blue-200 space-y-1">
              <div className="text-blue-900 font-semibold">Distinct Accelerations (a = F/m)</div>
              <MathBlock latex={`a_1 = ${formatNum(pair.a1, 2)}\\text{ m/s}^2`} displayMode={false} />
              <div>
                <MathBlock latex={`a_2 = +${formatNum(pair.a2, 2)}\\text{ m/s}^2`} displayMode={false} />
              </div>
              <div className="text-[11px] text-slate-600 font-mono">
                Ratio |a₁/a₂| = m₂/m₁ = {formatNum(mass2Kg / Math.max(1, mass1Kg), 2)}
              </div>
            </div>

            <div className="p-2.5 rounded-lg bg-emerald-50/70 border border-emerald-200 space-y-1">
              <div className="text-emerald-900 font-semibold">Impulse &amp; Momentum Balance</div>
              <MathBlock latex={`\\Delta p_1 = ${formatNum(pair.deltaP1, 1)}\\text{ N}\\cdot\\text{s}`} displayMode={false} />
              <div>
                <MathBlock latex={`\\Delta p_2 = +${formatNum(pair.deltaP2, 1)}\\text{ N}\\cdot\\text{s}`} displayMode={false} />
              </div>
              <div>
                <MathBlock latex={`\\Delta p_1 + \\Delta p_2 = ${formatNum(pair.netDeltaP, 2)}`} displayMode={false} />
              </div>
            </div>
          </div>
        ),
    };
  };

  const rendered = renderByMode();

  return (
    <SimulationWorkspace
      config={simConfig}
      allSimulations={sims5}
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
      supportsResultantToggle={simConfig.id === 'newton-force-mass'}
      supportsComponentsToggle
      leftControls={
        <div className="space-y-4">
          {rendered.leftControls}
          <div className="pt-2 border-t border-slate-100">{rendered.presets}</div>
        </div>
      }
      centerCanvas={
        <NewtonsLawsCanvas
          mode={rendered.mode}
          tNow={tNow}
          forceMassSubMode={forceMassSubMode}
          stdMassKg={stdMassKg}
          appliedForceN={appliedForceN}
          unknownMassKg={unknownMassKg}
          f1Mag={f1Mag}
          f1AngleDeg={f1AngleDeg}
          f2Mag={f2Mag}
          f2AngleDeg={f2AngleDeg}
          equilibriumEnabled={equilibriumEnabled}
          puckMassKg={puckMassKg}
          trainV0={trainV0}
          trainAccel={trainAccel}
          impulseSubMode={impulseSubMode}
          pulseShape={pulseShape}
          pulsePeakN={pulsePeakN}
          pulseDurationS={pulseDurationS}
          cartMassKg={cartMassKg}
          cartV0={cartV0}
          constraintGeometry={constraintGeometry}
          inclineDeg={inclineDeg}
          muK={muK}
          appliedUpForceN={appliedUpForceN}
          coupledM1Kg={coupledM1Kg}
          coupledM2Kg={coupledM2Kg}
          coupledDriveN={coupledDriveN}
          gasMoleculeCount={gasMoleculeCount}
          gasSpeedX={gasSpeedX}
          gasBoxLengthM={gasBoxLengthM}
          thirdLawSubMode={thirdLawSubMode}
          mass1Kg={mass1Kg}
          mass2Kg={mass2Kg}
          pushForceN={pushForceN}
          collisionV1i={collisionV1i}
          collisionRestitution={collisionRestitution}
          showGrid={displayOptions.showGrid}
          showAxisLabels={displayOptions.showAxisLabels}
          showLabels={displayOptions.showVectorLabels}
          showComponents={displayOptions.showComponents}
          showResultant={displayOptions.showResultant}
          zoom={displayOptions.zoom}
          ariaLabel={simConfig.title}
        />
      }
      rightCalculations={rendered.rightCalculations}
      onNavigateTopic={onNavigateTopicTitle}
    />
  );
}
