import { useEffect, useState } from 'react';
import { SIMULATIONS, getSimulationById } from '../../content/registry';
import type { SimulationId } from '../../types/physics';
import {
  analyzeAttitudeKinematics,
  simulateAerospaceControl,
  simulateHeavyTop,
  simulateStabilityAndDamping,
  simulateTorqueFreeBody,
  type AerospaceMode,
  type EulerConvention,
  type TorqueFreePreset,
  type Vec3,
} from '../../services/physics/advancedRigidBodyMath';
import { MathBlock } from '../../components/equations/MathText';
import { ParamControl } from '../../components/simulation/ParamControl';
import {
  type DisplayOptionsState,
  SimulationWorkspace,
} from '../../components/simulation/SimulationWorkspace';
import {
  AdvancedRigidBodyCanvas,
  type AdvancedRigidBodyCanvasMode,
} from './AdvancedRigidBodyCanvas';

interface AdvancedRigidBodyLabProps {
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

export function AdvancedRigidBodyLab({
  activeSimId,
  onChangeSimId,
  onNavigateTopicTitle,
}: AdvancedRigidBodyLabProps) {
  const sims35 = SIMULATIONS.filter((s) => s.chapterId === 'advanced-rigid-body-dynamics');
  const simConfig =
    sims35.find((s) => s.id === activeSimId) ??
    getSimulationById('arg-attitude-kinematics') ??
    sims35[0];

  const [displayOptions, setDisplayOptions] = useState<DisplayOptionsState>(DEFAULT_DISPLAY);
  const [isPlaying, setIsPlaying] = useState(true);
  const [animationSpeed, setAnimationSpeed] = useState(1);
  const [timeS, setTimeS] = useState(0);

  // 1. Attitude Kinematics
  const [eulerConvention, setEulerConvention] = useState<EulerConvention>('ZYX');
  const [phiDeg, setPhiDeg] = useState(40);
  const [thetaDeg, setThetaDeg] = useState(35);
  const [psiDeg, setPsiDeg] = useState(-25);

  // 2. Torque-Free & Polhode (also shares I1, I2, I3 with Stability)
  const [torqueFreePreset, setTorqueFreePreset] =
    useState<TorqueFreePreset>('asymmetric-dzhanibekov');
  const [inertia1, setInertia1] = useState(1.2);
  const [inertia2, setInertia2] = useState(2.4);
  const [inertia3, setInertia3] = useState(3.8);
  const [spinRateW0, setSpinRateW0] = useState(3.2);
  const [perturbFrac, setPerturbFrac] = useState(0.08);

  // 3. Heavy Top & Nutation
  const [topI1, setTopI1] = useState(1.6);
  const [topI3, setTopI3] = useState(0.8);
  const [topMgl, setTopMgl] = useState(10.0);
  const [topSpinPsiDot, setTopSpinPsiDot] = useState(18.0);
  const [topTheta0Deg, setTopTheta0Deg] = useState(35);
  const [topPhiDot0, setTopPhiDot0] = useState(-1.2);

  // 4. Stability & Aerospace
  const [aerospaceMode, setAerospaceMode] = useState<AerospaceMode>('euler-stability-damping');
  const [spinAxis, setSpinAxis] = useState<'1' | '2' | '3'>('1');
  const [dampingCoeff, setDampingCoeff] = useState(0.55);
  const [targetSlewDeg, setTargetSlewDeg] = useState(45);
  const [controlKp, setControlKp] = useState(8.0);
  const [controlKd, setControlKd] = useState(14.0);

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

  const applyTorqueFreePreset = (preset: TorqueFreePreset) => {
    setTorqueFreePreset(preset);
    if (preset === 'asymmetric-dzhanibekov') {
      setInertia1(1.2);
      setInertia2(2.4);
      setInertia3(3.8);
      setPerturbFrac(0.08);
    } else if (preset === 'prolate-precession') {
      setInertia1(2.6);
      setInertia2(2.6);
      setInertia3(1.1);
      setPerturbFrac(0.28);
    } else if (preset === 'oblate-precession') {
      setInertia1(1.8);
      setInertia2(1.8);
      setInertia3(3.4);
      setPerturbFrac(0.28);
    } else {
      setInertia1(1.2);
      setInertia2(2.4);
      setInertia3(3.8);
      setPerturbFrac(0.14);
    }
  };

  const applyHeavyTopPreset = (preset: 'steady' | 'looping' | 'cuspidal' | 'fast') => {
    if (preset === 'steady') {
      setTopSpinPsiDot(20);
      setTopTheta0Deg(34);
      setTopPhiDot0(0.62);
    } else if (preset === 'looping') {
      setTopSpinPsiDot(15);
      setTopTheta0Deg(36);
      setTopPhiDot0(-1.8);
    } else if (preset === 'cuspidal') {
      setTopSpinPsiDot(18);
      setTopTheta0Deg(35);
      setTopPhiDot0(0.0);
    } else {
      setTopSpinPsiDot(32);
      setTopTheta0Deg(40);
      setTopPhiDot0(0.2);
    }
  };

  const handleReset = () => {
    setTimeS(0);
    setEulerConvention('ZYX');
    setPhiDeg(40);
    setThetaDeg(35);
    setPsiDeg(-25);
    applyTorqueFreePreset('asymmetric-dzhanibekov');
    setSpinRateW0(3.2);
    setTopI1(1.6);
    setTopI3(0.8);
    setTopMgl(10.0);
    setTopSpinPsiDot(18.0);
    setTopTheta0Deg(35);
    setTopPhiDot0(-1.2);
    setAerospaceMode('euler-stability-damping');
    setSpinAxis('1');
    setDampingCoeff(0.55);
    setTargetSlewDeg(45);
    setControlKp(8.0);
    setControlKd(14.0);
  };

  let readoutLatex = '';
  let equationCaption = '';

  if (simConfig.id === 'arg-attitude-kinematics') {
    const res = analyzeAttitudeKinematics({
      convention: eulerConvention,
      phiDeg,
      thetaDeg,
      psiDeg,
    });
    readoutLatex = `\\begin{aligned} q_0 &= ${res.quaternion.w.toFixed(3)} \\\\ \\|\\mathbf{q}_v\\| &= ${Math.hypot(res.quaternion.x, res.quaternion.y, res.quaternion.z).toFixed(3)} \\\\ \\det R &= ${res.determinant.toFixed(4)} \\\\ \\kappa_{\\text{gim}} &= ${res.gimbalConditionNumber.toFixed(2)} \\end{aligned}`;
    equationCaption =
      'Unit quaternions preserve exact SO(3) orthogonality and shortest-arc SLERP geodesics while avoiding Euler angle gimbal-lock singularities.';
  } else if (simConfig.id === 'arg-torque-free-polhode') {
    const w0: Vec3 =
      torqueFreePreset === 'asymmetric-dzhanibekov'
        ? { x: spinRateW0 * perturbFrac, y: spinRateW0, z: spinRateW0 * 0.08 }
        : torqueFreePreset === 'stable-minor'
          ? { x: spinRateW0, y: spinRateW0 * perturbFrac, z: spinRateW0 * 0.08 }
          : { x: spinRateW0 * perturbFrac, y: spinRateW0 * 0.08, z: spinRateW0 };
    const res = simulateTorqueFreeBody({
      I1: inertia1,
      I2: inertia2,
      I3: inertia3,
      w0,
      totalTime: 10,
      dt: 0.015,
    });
    readoutLatex = `\\begin{aligned} T_0 &= ${res.initialEnergy.toFixed(2)} \\\\ |\\mathbf{L}_0| &= ${res.initialAngularMomentum.toFixed(2)} \\\\ \\Delta T/T_0 &= ${res.energyDriftPct.toFixed(3)}\\% \\\\ \\Delta |L| &= ${res.angMomDriftPct.toFixed(3)}\\% \\end{aligned}`;
    equationCaption =
      'Torque-free polhodes trace the intersection of the Poinsot energy ellipsoid with the constant-|L| angular momentum ellipsoid.';
  } else if (simConfig.id === 'arg-heavy-top-nutation') {
    const res = simulateHeavyTop({
      I1: topI1,
      I3: topI3,
      mgl: topMgl,
      spinRatePsiDot: topSpinPsiDot,
      theta0Deg: topTheta0Deg,
      phiDot0: topPhiDot0,
      totalTime: 8,
      dt: 0.004,
    });
    readoutLatex = `\\begin{aligned} u_1, u_2 &= ${res.uMin.toFixed(2)},\\,${res.uMax.toFixed(2)} \\\\ \\Omega_{\\text{slow}} &= ${res.slowPrecessionRate.toFixed(2)}\\,\\text{rad/s} \\\\ \\omega_{\\text{nut}} &= ${res.nutationFreqApprox.toFixed(1)}\\,\\text{rad/s} \\\\ S_g &= ${res.gyroscopicStabilityParam.toFixed(2)} \\end{aligned}`;
    equationCaption =
      'Symmetry yields conserved p_phi and p_psi, reducing nutation to a 1D effective potential well between turning points u₁ and u₂.';
  } else if (aerospaceMode === 'euler-stability-damping') {
    const res = simulateStabilityAndDamping({
      I1: inertia1,
      I2: inertia2,
      I3: inertia3,
      spinAxis,
      dampingCoeff,
      spinRate: spinRateW0,
      totalTime: 12,
    });
    readoutLatex = `\\begin{aligned} \\sigma^2 &= ${res.eigenvalueSquared.toFixed(2)} \\\\ \\text{Undamped} &= ${res.linearlyStable ? '\\text{Stable}' : '\\text{Unstable}'} \\\\ \\text{Damped} &= ${res.energyRuleStableWithDamping ? '\\text{Major}' : '\\text{Tumbles}'} \\end{aligned}`;
    equationCaption =
      'With internal energy dissipation, total |L| stays conserved while T = |L|²/(2I_eff) drains until spin settles exclusively on the maximum-inertia axis.';
  } else {
    const res = simulateAerospaceControl({
      mode: aerospaceMode === 'reaction-wheel-slew' ? 'reaction-wheel-slew' : 'gravity-gradient',
      spacecraftInertia: Math.max(12, inertia3 * 12),
      targetAngleDeg: targetSlewDeg,
      controlGainKp: controlKp,
      dampingKd: controlKd,
      totalTime: 14,
    });
    readoutLatex = `\\begin{aligned} \\theta_{\\text{ref}} &= ${res.targetAngleDeg.toFixed(0)}^\\circ \\\\ t_s &= ${res.settlingTimeS.toFixed(1)}\\,\\text{s} \\\\ |\\tau_{\\max}| &= ${res.peakWheelTorque.toFixed(2)}\\,\\text{N}\\cdot\\text{m} \\\\ \\Delta H_{\\text{tot}} &= ${res.momentumConservationError.toExponential(1)} \\end{aligned}`;
    equationCaption =
      'Reaction wheels trade internal angular momentum h_w with the spacecraft bus while gravity-gradient booms passively lock the minor axis to nadir.';
  }

  const controlsNode = (
    <div className="space-y-4">
      {simConfig.id === 'arg-attitude-kinematics' && (
        <>
          <div>
            <p className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-slate-600">
              Euler Convention
            </p>
            <div className="grid grid-cols-2 gap-1.5">
              {(
                [
                  ['ZYX', 'ZYX (Yaw-Pitch-Roll)'],
                  ['ZXZ', 'ZXZ (Classical)'],
                ] as Array<[EulerConvention, string]>
              ).map(([val, lbl]) => (
                <button
                  key={val}
                  type="button"
                  onClick={() => setEulerConvention(val)}
                  className={`rounded-md px-2 py-1.5 text-xs font-medium transition-colors ${
                    eulerConvention === val
                      ? 'bg-slate-900 text-white'
                      : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {lbl}
                </button>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            <button
              type="button"
              onClick={() => {
                setEulerConvention('ZYX');
                setPhiDeg(45);
                setThetaDeg(90);
                setPsiDeg(-45);
              }}
              className="rounded-md border border-rose-200 bg-rose-50 px-2 py-1.5 text-xs font-medium text-rose-700 hover:bg-rose-100"
            >
              Trigger ZYX Gimbal Lock
            </button>
            <button
              type="button"
              onClick={() => {
                setEulerConvention('ZXZ');
                setPhiDeg(40);
                setThetaDeg(0);
                setPsiDeg(-40);
              }}
              className="rounded-md border border-amber-200 bg-amber-50 px-2 py-1.5 text-xs font-medium text-amber-800 hover:bg-amber-100"
            >
              Trigger ZXZ Singularity
            </button>
          </div>
          <ParamControl
            id="arg-phi-deg"
            label={eulerConvention === 'ZYX' ? 'Yaw φ' : 'Precession φ'}
            value={phiDeg}
            min={-180}
            max={180}
            step={5}
            unit="°"
            onChange={setPhiDeg}
          />
          <ParamControl
            id="arg-theta-deg"
            label={eulerConvention === 'ZYX' ? 'Pitch θ' : 'Nutation θ'}
            value={thetaDeg}
            min={eulerConvention === 'ZYX' ? -90 : 0}
            max={eulerConvention === 'ZYX' ? 90 : 180}
            step={2}
            unit="°"
            onChange={setThetaDeg}
          />
          <ParamControl
            id="arg-psi-deg"
            label={eulerConvention === 'ZYX' ? 'Roll ψ' : 'Spin ψ'}
            value={psiDeg}
            min={-180}
            max={180}
            step={5}
            unit="°"
            onChange={setPsiDeg}
          />
        </>
      )}

      {simConfig.id === 'arg-torque-free-polhode' && (
        <>
          <div>
            <p className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-slate-600">
              Regime Preset
            </p>
            <div className="grid grid-cols-2 gap-1.5">
              {(
                [
                  ['asymmetric-dzhanibekov', 'Dzhanibekov Flip'],
                  ['prolate-precession', 'Prolate Top'],
                  ['oblate-precession', 'Oblate Top'],
                  ['stable-minor', 'Stable Minor Axis'],
                ] as Array<[TorqueFreePreset, string]>
              ).map(([val, lbl]) => (
                <button
                  key={val}
                  type="button"
                  onClick={() => applyTorqueFreePreset(val)}
                  className={`rounded-md px-2 py-1.5 text-xs font-medium transition-colors ${
                    torqueFreePreset === val
                      ? 'bg-slate-900 text-white'
                      : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {lbl}
                </button>
              ))}
            </div>
          </div>
          <ParamControl
            id="arg-i1"
            label="Principal Inertia I₁"
            value={inertia1}
            min={0.6}
            max={5.0}
            step={0.1}
            onChange={setInertia1}
          />
          <ParamControl
            id="arg-i2"
            label="Principal Inertia I₂"
            value={inertia2}
            min={0.6}
            max={5.0}
            step={0.1}
            onChange={setInertia2}
          />
          <ParamControl
            id="arg-i3"
            label="Principal Inertia I₃"
            value={inertia3}
            min={0.6}
            max={5.0}
            step={0.1}
            onChange={setInertia3}
          />
          <ParamControl
            id="arg-w0"
            label="Dominant Spin Rate ω₀"
            value={spinRateW0}
            min={1.0}
            max={6.0}
            step={0.2}
            unit="rad/s"
            onChange={setSpinRateW0}
          />
          <ParamControl
            id="arg-perturb"
            label="Transverse Perturbation Ratio"
            value={perturbFrac}
            min={0.02}
            max={0.45}
            step={0.02}
            onChange={setPerturbFrac}
          />
        </>
      )}

      {simConfig.id === 'arg-heavy-top-nutation' && (
        <>
          <div>
            <p className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-slate-600">
              Cusp & Precession Preset
            </p>
            <div className="grid grid-cols-2 gap-1.5">
              {(
                [
                  ['steady', 'Steady Wavy'],
                  ['looping', 'Looping Trace'],
                  ['cuspidal', 'Cuspidal Release'],
                  ['fast', 'Fast Gyro'],
                ] as Array<['steady' | 'looping' | 'cuspidal' | 'fast', string]>
              ).map(([val, lbl]) => (
                <button
                  key={val}
                  type="button"
                  onClick={() => applyHeavyTopPreset(val)}
                  className="rounded-md border border-slate-200 bg-white px-2 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
                >
                  {lbl}
                </button>
              ))}
            </div>
          </div>
          <ParamControl
            id="arg-top-psidot"
            label="Rotor Spin Rate ψ̇"
            value={topSpinPsiDot}
            min={6}
            max={36}
            step={1}
            unit="rad/s"
            onChange={setTopSpinPsiDot}
          />
          <ParamControl
            id="arg-top-theta0"
            label="Initial Tilt θ₀"
            value={topTheta0Deg}
            min={12}
            max={75}
            step={1}
            unit="°"
            onChange={setTopTheta0Deg}
          />
          <ParamControl
            id="arg-top-phidot0"
            label="Initial Precession φ̇₀"
            value={topPhiDot0}
            min={-3.0}
            max={3.0}
            step={0.1}
            unit="rad/s"
            onChange={setTopPhiDot0}
          />
          <ParamControl
            id="arg-top-mgl"
            label="Gravity Torque Mgl"
            value={topMgl}
            min={2.0}
            max={20.0}
            step={0.5}
            onChange={setTopMgl}
          />
          <ParamControl
            id="arg-top-i3"
            label="Axial Inertia I₃"
            value={topI3}
            min={0.4}
            max={2.4}
            step={0.1}
            onChange={setTopI3}
          />
        </>
      )}

      {simConfig.id === 'arg-aerospace-stability' && (
        <>
          <div>
            <p className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-slate-600">
              Aerospace Mode
            </p>
            <div className="grid grid-cols-1 gap-1.5">
              {(
                [
                  ['euler-stability-damping', 'Explorer-1 Spin & Damping'],
                  ['reaction-wheel-slew', 'Reaction Wheel Slew Control'],
                  ['gravity-gradient', 'Gravity-Gradient Stabilization'],
                ] as Array<[AerospaceMode, string]>
              ).map(([val, lbl]) => (
                <button
                  key={val}
                  type="button"
                  onClick={() => setAerospaceMode(val)}
                  className={`rounded-md px-2.5 py-1.5 text-left text-xs font-medium transition-colors ${
                    aerospaceMode === val
                      ? 'bg-slate-900 text-white'
                      : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {lbl}
                </button>
              ))}
            </div>
          </div>

          {aerospaceMode === 'euler-stability-damping' ? (
            <>
              <div>
                <p className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-slate-600">
                  Initial Spin Principal Axis
                </p>
                <div className="grid grid-cols-3 gap-1.5">
                  {(
                    [
                      ['1', 'Axis 1 (Minor)'],
                      ['2', 'Axis 2 (Mid)'],
                      ['3', 'Axis 3 (Major)'],
                    ] as Array<['1' | '2' | '3', string]>
                  ).map(([val, lbl]) => (
                    <button
                      key={val}
                      type="button"
                      onClick={() => setSpinAxis(val)}
                      className={`rounded-md py-1.5 text-xs font-medium transition-colors ${
                        spinAxis === val
                          ? 'bg-slate-900 text-white'
                          : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      {lbl}
                    </button>
                  ))}
                </div>
              </div>
              <ParamControl
                id="arg-damp"
                label="Internal Nutation Damper c"
                value={dampingCoeff}
                min={0}
                max={1.8}
                step={0.05}
                onChange={setDampingCoeff}
              />
              <ParamControl
                id="arg-stab-w"
                label="Spin Rate ω₀"
                value={spinRateW0}
                min={1.2}
                max={6.0}
                step={0.2}
                unit="rad/s"
                onChange={setSpinRateW0}
              />
            </>
          ) : (
            <>
              <ParamControl
                id="arg-slew-deg"
                label={aerospaceMode === 'reaction-wheel-slew' ? 'Target Slew Angle θ_ref' : 'Initial Nadir Offset θ₀'}
                value={targetSlewDeg}
                min={10}
                max={120}
                step={5}
                unit="°"
                onChange={setTargetSlewDeg}
              />
              <ParamControl
                id="arg-kp"
                label="Proportional Gain K_p"
                value={controlKp}
                min={1.0}
                max={20.0}
                step={0.5}
                onChange={setControlKp}
              />
              <ParamControl
                id="arg-kd"
                label="Derivative Damping K_d"
                value={controlKd}
                min={1.0}
                max={30.0}
                step={0.5}
                onChange={setControlKd}
              />
            </>
          )}
        </>
      )}
    </div>
  );

  const readoutNode = (
    <div className="space-y-3">
      <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 overflow-x-auto">
        <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
          State Diagnostics
        </p>
        <div className="mt-2 text-sm text-slate-800">
          <MathBlock latex={readoutLatex} displayMode={false} />
        </div>
      </div>
      <p className="text-xs leading-relaxed text-slate-600">{equationCaption}</p>
    </div>
  );

  return (
    <SimulationWorkspace
      config={simConfig}
      allSimulations={sims35}
      onSelectSimulation={(id) => {
        onChangeSimId(id);
        setTimeS(0);
      }}
      onReset={handleReset}
      displayOptions={displayOptions}
      onChangeDisplayOptions={setDisplayOptions}
      supportsAnimation
      isPlaying={isPlaying}
      onTogglePlay={() => setIsPlaying((p) => !p)}
      animationSpeed={animationSpeed}
      onChangeAnimationSpeed={setAnimationSpeed}
      supportsZoom={simConfig.id !== 'arg-aerospace-stability'}
      supportsResultantToggle={false}
      supportsComponentsToggle={false}
      leftControls={controlsNode}
      centerCanvas={
        <AdvancedRigidBodyCanvas
          mode={simConfig.id as AdvancedRigidBodyCanvasMode}
          timeS={timeS}
          displayOptions={displayOptions}
          eulerConvention={eulerConvention}
          phiDeg={phiDeg}
          thetaDeg={thetaDeg}
          psiDeg={psiDeg}
          torqueFreePreset={torqueFreePreset}
          inertia1={inertia1}
          inertia2={inertia2}
          inertia3={inertia3}
          spinRateW0={spinRateW0}
          perturbFrac={perturbFrac}
          topI1={topI1}
          topI3={topI3}
          topMgl={topMgl}
          topSpinPsiDot={topSpinPsiDot}
          topTheta0Deg={topTheta0Deg}
          topPhiDot0={topPhiDot0}
          aerospaceMode={aerospaceMode}
          spinAxis={spinAxis}
          dampingCoeff={dampingCoeff}
          targetSlewDeg={targetSlewDeg}
          controlKp={controlKp}
          controlKd={controlKd}
        />
      }
      rightCalculations={readoutNode}
      onNavigateTopic={onNavigateTopicTitle}
    />
  );
}
