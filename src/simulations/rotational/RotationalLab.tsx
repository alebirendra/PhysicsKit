import { useEffect, useState } from 'react';
import { SIMULATIONS, getSimulationById } from '../../content/registry';
import type { SimulationId } from '../../types/physics';
import {
  constantAngularAccelState,
  gearTrainCoupling,
  pointKinematicsOnRigidBody,
  relativeRotationalState,
  rollingWheelKinematics,
  rollingWithSlippingEvolution,
  variableAlphaKinematicsStep,
} from '../../services/physics/rotationalMath';
import { formatNum } from '../../services/physics/vectorMath';
import { MathBlock } from '../../components/equations/MathText';
import { ParamControl } from '../../components/simulation/ParamControl';
import {
  type DisplayOptionsState,
  SimulationWorkspace,
} from '../../components/simulation/SimulationWorkspace';
import { RotationalCanvas, type RotationalCanvasMode } from './RotationalCanvas';

interface RotationalLabProps {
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

export function RotationalLab({
  activeSimId,
  onChangeSimId,
  onNavigateTopicTitle,
}: RotationalLabProps) {
  const sims9 = SIMULATIONS.filter((s) => s.chapterId === 'rotational-motion');
  const simConfig =
    sims9.find((s) => s.id === activeSimId) ??
    getSimulationById('rotational-angular-kinematics') ??
    sims9[0];

  const [displayOptions, setDisplayOptions] = useState<DisplayOptionsState>(DEFAULT_DISPLAY);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [tNow, setTNow] = useState(1.6);

  // Mode 1: Angular Kinematics (9.1 - 9.5)
  const [angSubMode, setAngSubMode] = useState<'constant' | 'variable'>('constant');
  const [angOmega0, setAngOmega0] = useState(6.0);
  const [angAlpha0, setAngAlpha0] = useState(-2.0);
  const [angJerk, setAngJerk] = useState(3.0);

  // Mode 2: Linear Coupling & Gears (9.6 - 9.7)
  const [couplingSubMode, setCouplingSubMode] = useState<'disk' | 'gears'>('disk');
  const [cplOmega1, setCplOmega1] = useState(4.0);
  const [cplAlpha1, setCplAlpha1] = useState(3.0);
  const [cplR1, setCplR1] = useState(0.25);
  const [cplR2, setCplR2] = useState(0.50);
  const [cplGearType, setCplGearType] = useState<'meshing' | 'belt'>('meshing');

  // Mode 3: Rolling Motion (9.8 - 9.10)
  const [rollingSubMode, setRollingSubMode] = useState<'rolling' | 'slipping'>('rolling');
  const [rollRadius, setRollRadius] = useState(0.40);
  const [rollVCm, setRollVCm] = useState(6.0);
  const [rollOmega, setRollOmega] = useState(15.0);
  const [slipV0, setSlipV0] = useState(9.0);
  const [slipOmega0, setSlipOmega0] = useState(0);
  const [slipMuK, setSlipMuK] = useState(0.20);

  // Mode 4: Relative Rotational Motion (9.11)
  const [relSubMode, setRelSubMode] = useState<'arms' | 'turntable'>('arms');
  const [relOmegaA, setRelOmegaA] = useState(1.5);
  const [relOmegaB, setRelOmegaB] = useState(4.0);
  const [relRadialSpeed, setRelRadialSpeed] = useState(0.6);

  useEffect(() => {
    setIsPlaying(false);
    setTNow(simConfig.id === 'rotational-rolling-motion' ? 1.0 : 1.6);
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
        return next > 4.0 ? 0 : Number(next.toFixed(3));
      });
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, speed]);

  const handleReset = () => {
    setDisplayOptions(DEFAULT_DISPLAY);
    setIsPlaying(false);
    setSpeed(1);
    if (simConfig.id === 'rotational-angular-kinematics') {
      setAngSubMode('constant');
      setAngOmega0(6.0);
      setAngAlpha0(-2.0);
      setAngJerk(3.0);
      setTNow(1.6);
    } else if (simConfig.id === 'rotational-linear-coupling') {
      setCouplingSubMode('disk');
      setCplOmega1(4.0);
      setCplAlpha1(3.0);
      setCplR1(0.25);
      setCplR2(0.50);
      setCplGearType('meshing');
      setTNow(1.5);
    } else if (simConfig.id === 'rotational-rolling-motion') {
      setRollingSubMode('rolling');
      setRollRadius(0.40);
      setRollVCm(6.0);
      setRollOmega(15.0);
      setSlipV0(9.0);
      setSlipOmega0(0);
      setSlipMuK(0.20);
      setTNow(1.0);
    } else {
      setRelSubMode('arms');
      setRelOmegaA(1.5);
      setRelOmegaB(4.0);
      setRelRadialSpeed(0.6);
      setTNow(1.6);
    }
  };

  // Live computed readouts
  const angConstRes = constantAngularAccelState(0, angOmega0, angAlpha0, tNow);
  const angVarRes = variableAlphaKinematicsStep(angOmega0, angAlpha0, angJerk, tNow);
  const angRes = angSubMode === 'constant' ? angConstRes : angVarRes;
  const omegaNowDisk = cplOmega1 + cplAlpha1 * tNow;
  const pt1 = pointKinematicsOnRigidBody(cplR1, omegaNowDisk, cplAlpha1);
  const pt2 = pointKinematicsOnRigidBody(cplR2, omegaNowDisk, cplAlpha1);
  const gearRes = gearTrainCoupling(cplR1, cplOmega1, cplAlpha1, cplR2, cplGearType);
  const rollRes = rollingWheelKinematics(rollRadius, rollVCm, rollOmega);
  const slipRes = rollingWithSlippingEvolution(rollRadius, slipV0, slipOmega0, slipMuK, 9.81, tNow, 0.5);
  const relRes = relativeRotationalState(relOmegaA, relOmegaB, 1.0, tNow);

  const controls = (
    <div className="space-y-4">
      {simConfig.id === 'rotational-angular-kinematics' && (
        <>
          <div className="grid grid-cols-2 gap-1 p-1 bg-slate-100 rounded-lg" role="group" aria-label="Angular acceleration mode">
            <button
              type="button"
              onClick={() => setAngSubMode('constant')}
              className={`py-1.5 rounded-md text-xs font-semibold transition-colors ${
                angSubMode === 'constant' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
              }`}
            >
              Constant α (9.5)
            </button>
            <button
              type="button"
              onClick={() => setAngSubMode('variable')}
              className={`py-1.5 rounded-md text-xs font-semibold transition-colors ${
                angSubMode === 'variable' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
              }`}
            >
              Variable α(t) (9.4)
            </button>
          </div>
          <ParamControl
            id="rot-ang-omega0"
            label="Initial Angular Velocity ω₀"
            value={angOmega0}
            min={-12}
            max={12}
            step={0.5}
            unit="rad/s"
            accentColor="#2563EB"
            onChange={setAngOmega0}
          />
          <ParamControl
            id="rot-ang-alpha0"
            label={angSubMode === 'constant' ? 'Angular Acceleration α' : 'Initial Acceleration α₀'}
            value={angAlpha0}
            min={-8}
            max={8}
            step={0.5}
            unit="rad/s²"
            accentColor="#DC2626"
            onChange={setAngAlpha0}
          />
          {angSubMode === 'variable' && (
            <ParamControl
              id="rot-ang-jerk"
              label="Angular Jerk (dα/dt)"
              value={angJerk}
              min={-4}
              max={6}
              step={0.5}
              unit="rad/s³"
              accentColor="#D97706"
              onChange={setAngJerk}
            />
          )}
          <ParamControl
            id="rot-ang-t"
            label="Elapsed Time t"
            value={tNow}
            min={0}
            max={4.0}
            step={0.05}
            unit="s"
            accentColor="#059669"
            onChange={setTNow}
          />
        </>
      )}

      {simConfig.id === 'rotational-linear-coupling' && (
        <>
          <div className="grid grid-cols-2 gap-1 p-1 bg-slate-100 rounded-lg" role="group" aria-label="Coupling mode">
            <button
              type="button"
              onClick={() => setCouplingSubMode('disk')}
              className={`py-1.5 rounded-md text-xs font-semibold transition-colors ${
                couplingSubMode === 'disk' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
              }`}
            >
              Single Disk (9.6)
            </button>
            <button
              type="button"
              onClick={() => setCouplingSubMode('gears')}
              className={`py-1.5 rounded-md text-xs font-semibold transition-colors ${
                couplingSubMode === 'gears' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
              }`}
            >
              Gears / Belt (9.7)
            </button>
          </div>
          {couplingSubMode === 'gears' && (
            <div className="grid grid-cols-2 gap-1 p-1 bg-slate-100 rounded-lg" role="group" aria-label="Gear drive type">
              <button
                type="button"
                onClick={() => setCplGearType('meshing')}
                className={`py-1 rounded-md text-[11px] font-semibold transition-colors ${
                  cplGearType === 'meshing' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
                }`}
              >
                Meshing Teeth
              </button>
              <button
                type="button"
                onClick={() => setCplGearType('belt')}
                className={`py-1 rounded-md text-[11px] font-semibold transition-colors ${
                  cplGearType === 'belt' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
                }`}
              >
                Open Belt
              </button>
            </div>
          )}
          <ParamControl
            id="rot-cpl-r1"
            label={couplingSubMode === 'disk' ? 'Inner Radius r₁' : 'Driver Gear Radius r₁'}
            value={cplR1}
            min={0.1}
            max={0.6}
            step={0.05}
            unit="m"
            accentColor="#059669"
            onChange={setCplR1}
          />
          <ParamControl
            id="rot-cpl-r2"
            label={couplingSubMode === 'disk' ? 'Outer Radius r₂' : 'Driven Gear Radius r₂'}
            value={cplR2}
            min={0.15}
            max={0.8}
            step={0.05}
            unit="m"
            accentColor="#2563EB"
            onChange={setCplR2}
          />
          <ParamControl
            id="rot-cpl-omega1"
            label={couplingSubMode === 'disk' ? 'Initial ω₀' : 'Driver Spin ω₁'}
            value={cplOmega1}
            min={-12}
            max={12}
            step={0.5}
            unit="rad/s"
            accentColor="#2563EB"
            onChange={setCplOmega1}
          />
          <ParamControl
            id="rot-cpl-alpha1"
            label="Angular Accel α₁"
            value={cplAlpha1}
            min={-6}
            max={6}
            step={0.5}
            unit="rad/s²"
            accentColor="#D97706"
            onChange={setCplAlpha1}
          />
        </>
      )}

      {simConfig.id === 'rotational-rolling-motion' && (
        <>
          <div className="grid grid-cols-2 gap-1 p-1 bg-slate-100 rounded-lg" role="group" aria-label="Rolling mode">
            <button
              type="button"
              onClick={() => setRollingSubMode('rolling')}
              className={`py-1.5 rounded-md text-xs font-semibold transition-colors ${
                rollingSubMode === 'rolling' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
              }`}
            >
              Pure Roll (9.8–9.9)
            </button>
            <button
              type="button"
              onClick={() => setRollingSubMode('slipping')}
              className={`py-1.5 rounded-md text-xs font-semibold transition-colors ${
                rollingSubMode === 'slipping' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
              }`}
            >
              Slipping (9.10)
            </button>
          </div>
          <ParamControl
            id="rot-roll-radius"
            label="Wheel Radius R"
            value={rollRadius}
            min={0.2}
            max={0.6}
            step={0.05}
            unit="m"
            accentColor="#334155"
            onChange={setRollRadius}
          />
          {rollingSubMode === 'rolling' ? (
            <>
              <ParamControl
                id="rot-roll-vcm"
                label="Axle Speed vcm"
                value={rollVCm}
                min={0}
                max={12}
                step={0.5}
                unit="m/s"
                accentColor="#059669"
                onChange={setRollVCm}
              />
              <ParamControl
                id="rot-roll-omega"
                label="Clockwise Spin ω"
                value={rollOmega}
                min={0}
                max={30}
                step={0.5}
                unit="rad/s"
                accentColor="#2563EB"
                onChange={setRollOmega}
              />
            </>
          ) : (
            <>
              <ParamControl
                id="rot-slip-v0"
                label="Initial Speed v₀"
                value={slipV0}
                min={0}
                max={15}
                step={0.5}
                unit="m/s"
                accentColor="#2563EB"
                onChange={setSlipV0}
              />
              <ParamControl
                id="rot-slip-omega0"
                label="Initial Spin ω₀"
                value={slipOmega0}
                min={0}
                max={30}
                step={1}
                unit="rad/s"
                accentColor="#059669"
                onChange={setSlipOmega0}
              />
              <ParamControl
                id="rot-slip-muk"
                label="Kinetic Friction μk"
                value={slipMuK}
                min={0.05}
                max={0.5}
                step={0.05}
                unit=""
                accentColor="#DC2626"
                onChange={setSlipMuK}
              />
              <ParamControl
                id="rot-slip-t"
                label="Elapsed Time t"
                value={tNow}
                min={0}
                max={3.2}
                step={0.05}
                unit="s"
                accentColor="#D97706"
                onChange={setTNow}
              />
            </>
          )}
        </>
      )}

      {simConfig.id === 'rotational-relative-motion' && (
        <>
          <div className="grid grid-cols-2 gap-1 p-1 bg-slate-100 rounded-lg" role="group" aria-label="Relative rotation mode">
            <button
              type="button"
              onClick={() => setRelSubMode('arms')}
              className={`py-1.5 rounded-md text-xs font-semibold transition-colors ${
                relSubMode === 'arms' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
              }`}
            >
              Rotating Arms
            </button>
            <button
              type="button"
              onClick={() => setRelSubMode('turntable')}
              className={`py-1.5 rounded-md text-xs font-semibold transition-colors ${
                relSubMode === 'turntable' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
              }`}
            >
              Turntable Bug
            </button>
          </div>
          <ParamControl
            id="rot-rel-omegaA"
            label="Frame A Spin ωA"
            value={relOmegaA}
            min={-6}
            max={6}
            step={0.5}
            unit="rad/s"
            accentColor="#2563EB"
            onChange={setRelOmegaA}
          />
          {relSubMode === 'arms' ? (
            <ParamControl
              id="rot-rel-omegaB"
              label="Body B Spin ωB"
              value={relOmegaB}
              min={-6}
              max={6}
              step={0.5}
              unit="rad/s"
              accentColor="#DC2626"
              onChange={setRelOmegaB}
            />
          ) : (
            <ParamControl
              id="rot-rel-vr"
              label="Radial Walk Speed vr"
              value={relRadialSpeed}
              min={0.2}
              max={1.5}
              step={0.1}
              unit="m/s"
              accentColor="#059669"
              onChange={setRelRadialSpeed}
            />
          )}
        </>
      )}

      <div className="pt-2 border-t border-slate-100 space-y-1.5">
        <div className="text-xs font-semibold text-slate-500">Quick Presets</div>
        <div className="grid grid-cols-1 gap-1.5">
          {simConfig.id === 'rotational-angular-kinematics' && (
            <>
              <button
                type="button"
                onClick={() => {
                  setAngSubMode('constant');
                  setAngOmega0(8);
                  setAngAlpha0(-4);
                  setTNow(2.0);
                }}
                className="text-left px-2.5 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-xs font-medium text-slate-700"
              >
                Braking to Stop (t_turn = 2.0 s)
              </button>
              <button
                type="button"
                onClick={() => {
                  setAngSubMode('variable');
                  setAngOmega0(0);
                  setAngAlpha0(0);
                  setAngJerk(3);
                  setTNow(2.0);
                }}
                className="text-left px-2.5 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-xs font-medium text-slate-700"
              >
                Ramping Motor α(t) = 3t
              </button>
            </>
          )}
          {simConfig.id === 'rotational-linear-coupling' && (
            <>
              <button
                type="button"
                onClick={() => {
                  setCouplingSubMode('disk');
                  setCplR1(0.25);
                  setCplR2(0.50);
                  setCplOmega1(4.0);
                  setCplAlpha1(3.0);
                }}
                className="text-left px-2.5 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-xs font-medium text-slate-700"
              >
                2× Rim Radius Comparison (9.6)
              </button>
              <button
                type="button"
                onClick={() => {
                  setCouplingSubMode('gears');
                  setCplGearType('meshing');
                  setCplR1(0.15);
                  setCplR2(0.45);
                  setCplOmega1(12.0);
                  setCplAlpha1(0);
                }}
                className="text-left px-2.5 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-xs font-medium text-slate-700"
              >
                3:1 Gear Reduction (9.7)
              </button>
            </>
          )}
          {simConfig.id === 'rotational-rolling-motion' && (
            <>
              <button
                type="button"
                onClick={() => {
                  setRollingSubMode('rolling');
                  setRollRadius(0.40);
                  setRollVCm(6.0);
                  setRollOmega(15.0);
                }}
                className="text-left px-2.5 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-xs font-medium text-slate-700"
              >
                Exact Pure Rolling (vcm = ωR = 6 m/s)
              </button>
              <button
                type="button"
                onClick={() => {
                  setRollingSubMode('slipping');
                  setRollRadius(0.30);
                  setSlipV0(9.0);
                  setSlipOmega0(0);
                  setSlipMuK(0.20);
                  setTNow(0.8);
                }}
                className="text-left px-2.5 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-xs font-medium text-slate-700"
              >
                Bowling Ball Skid (ω₀ = 0)
              </button>
              <button
                type="button"
                onClick={() => {
                  setRollingSubMode('slipping');
                  setRollRadius(0.30);
                  setSlipV0(1.0);
                  setSlipOmega0(25.0);
                  setSlipMuK(0.25);
                  setTNow(0.5);
                }}
                className="text-left px-2.5 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-xs font-medium text-slate-700"
              >
                Tire Spinout (ω₀R &gt; v₀)
              </button>
            </>
          )}
          {simConfig.id === 'rotational-relative-motion' && (
            <>
              <button
                type="button"
                onClick={() => {
                  setRelSubMode('arms');
                  setRelOmegaA(-1.0);
                  setRelOmegaB(3.0);
                }}
                className="text-left px-2.5 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-xs font-medium text-slate-700"
              >
                Counter-Rotating Arms (|ωB/A| = 4)
              </button>
              <button
                type="button"
                onClick={() => {
                  setRelSubMode('turntable');
                  setRelOmegaA(2.0);
                  setRelRadialSpeed(0.7);
                }}
                className="text-left px-2.5 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-xs font-medium text-slate-700"
              >
                Turntable Bug Walk
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );

  const liveReadouts = (
    <div className="space-y-2.5">
      {simConfig.id === 'rotational-angular-kinematics' && (
        <>
          <div className="p-3 rounded-lg bg-blue-50 border border-blue-200 space-y-1">
            <div className="text-xs font-semibold text-blue-700">Angular State at t = {formatNum(tNow, 2)} s</div>
            <MathBlock latex={`\\theta = ${formatNum(angRes.theta, 2)}\\text{ rad} \\; (${formatNum(angRes.revolutions, 2)}\\text{ rev})`} displayMode={false} />
            <div className="pt-0.5">
              <MathBlock latex={`\\omega = ${formatNum(angRes.omega, 2)}\\text{ rad/s}, \\; \\alpha = ${formatNum(angRes.alpha, 2)}\\text{ rad/s}^2`} displayMode={false} />
            </div>
          </div>
          {angSubMode === 'constant' && angConstRes.tTurn !== null && (
            <div className="p-3 rounded-lg bg-amber-50 border border-amber-200 space-y-1">
              <div className="text-xs font-semibold text-amber-800">Turnaround / Stop Point</div>
              <MathBlock latex={`t_{\\text{stop}} = ${formatNum(angConstRes.tTurn, 2)}\\text{ s}, \\; \\theta_{\\text{stop}} = ${formatNum(angConstRes.thetaTurn ?? 0, 2)}\\text{ rad}`} displayMode={false} />
            </div>
          )}
        </>
      )}

      {simConfig.id === 'rotational-linear-coupling' && (
        <>
          {couplingSubMode === 'disk' ? (
            <>
              <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200 space-y-1">
                <div className="text-xs font-semibold text-emerald-700">Inner Point (r₁ = {formatNum(cplR1, 2)} m)</div>
                <MathBlock latex={`v_1 = ${formatNum(pt1.vt, 2)}\\text{ m/s}, \\; a_1 = ${formatNum(pt1.aTotal, 2)}\\text{ m/s}^2`} displayMode={false} />
              </div>
              <div className="p-3 rounded-lg bg-blue-50 border border-blue-200 space-y-1">
                <div className="text-xs font-semibold text-blue-700">Outer Rim (r₂ = {formatNum(cplR2, 2)} m)</div>
                <MathBlock latex={`v_2 = ${formatNum(pt2.vt, 2)}\\text{ m/s}, \\; a_c = ${formatNum(pt2.ac, 2)}, \\; a_t = ${formatNum(pt2.at, 2)}`} displayMode={false} />
              </div>
            </>
          ) : (
            <div className="p-3 rounded-lg bg-blue-50 border border-blue-200 space-y-1">
              <div className="text-xs font-semibold text-blue-700">Driven Gear Coupling</div>
              <MathBlock latex={`v_{\\text{rim}} = ${formatNum(Math.abs(gearRes.vRim), 2)}\\text{ m/s}`} displayMode={false} />
              <div className="pt-0.5">
                <MathBlock latex={`\\omega_2 = ${formatNum(gearRes.omega2, 2)}\\text{ rad/s} \\; (\\text{ratio } ${formatNum(gearRes.mechanicalAdvantage, 2)}:1)`} displayMode={false} />
              </div>
            </div>
          )}
        </>
      )}

      {simConfig.id === 'rotational-rolling-motion' && (
        <>
          {rollingSubMode === 'rolling' ? (
            <>
              <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200 space-y-1">
                <div className="text-xs font-semibold text-emerald-700">Rim Velocity Profile</div>
                <MathBlock latex={`v_{\\text{top}} = ${formatNum(rollRes.vTop, 2)}, \\; v_{\\text{axle}} = ${formatNum(rollRes.vAxle, 2)}\\text{ m/s}`} displayMode={false} />
              </div>
              <div className="p-3 rounded-lg bg-red-50 border border-red-200 space-y-1">
                <div className="text-xs font-semibold text-red-700">Ground Contact Slip</div>
                <MathBlock latex={`v_{\\text{bot}} = v_{\\text{CM}} - \\omega R = ${formatNum(rollRes.vBottom, 2)}\\text{ m/s}`} displayMode={false} />
              </div>
            </>
          ) : (
            <>
              <div className="p-3 rounded-lg bg-amber-50 border border-amber-200 space-y-1">
                <div className="text-xs font-semibold text-amber-800">Slipping Transition (Uniform Disk)</div>
                <MathBlock latex={`t^* = ${formatNum(slipRes.tStar, 2)}\\text{ s}, \\; v^* = ${formatNum(slipRes.vStar, 2)}\\text{ m/s}`} displayMode={false} />
              </div>
              <div className="p-3 rounded-lg bg-blue-50 border border-blue-200 space-y-1">
                <div className="text-xs font-semibold text-blue-700">Live Speeds at t = {formatNum(tNow, 2)} s</div>
                <MathBlock latex={`v_{\\text{CM}} = ${formatNum(slipRes.vCm, 2)}, \\; \\omega R = ${formatNum(slipRes.omegaR, 2)}\\text{ m/s}`} displayMode={false} />
              </div>
            </>
          )}
        </>
      )}

      {simConfig.id === 'rotational-relative-motion' && (
        <>
          <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200 space-y-1">
            <div className="text-xs font-semibold text-emerald-700">Relative Angular Velocity</div>
            <MathBlock latex={`\\omega_{B/A} = ${formatNum(relRes.omegaRelBtoA, 2)}\\text{ rad/s}`} displayMode={false} />
            {relRes.synodicPeriodSec !== null && (
              <div className="pt-0.5">
                <MathBlock latex={`T_{\\text{syn}} = ${formatNum(relRes.synodicPeriodSec, 2)}\\text{ s}`} displayMode={false} />
              </div>
            )}
          </div>
          <div className="p-3 rounded-lg bg-blue-50 border border-blue-200 space-y-1">
            <div className="text-xs font-semibold text-blue-700">Instantaneous Relative Angle</div>
            <MathBlock latex={`\\Delta\\theta_{\\text{rel}} = ${formatNum(relRes.wrappedRelDeg, 1)}^\\circ`} displayMode={false} />
          </div>
        </>
      )}
    </div>
  );

  return (
    <SimulationWorkspace
      config={simConfig}
      allSimulations={sims9}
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
      supportsComponentsToggle={false}
      leftControls={controls}
      centerCanvas={
        <RotationalCanvas
          mode={simConfig.id as RotationalCanvasMode}
          tNow={tNow}
          angSubMode={angSubMode}
          angOmega0={angOmega0}
          angAlpha0={angAlpha0}
          angJerk={angJerk}
          couplingSubMode={couplingSubMode}
          cplOmega1={cplOmega1}
          cplAlpha1={cplAlpha1}
          cplR1={cplR1}
          cplR2={cplR2}
          cplGearType={cplGearType}
          rollingSubMode={rollingSubMode}
          rollRadius={rollRadius}
          rollVCm={rollVCm}
          rollOmega={rollOmega}
          slipV0={slipV0}
          slipOmega0={slipOmega0}
          slipMuK={slipMuK}
          relSubMode={relSubMode}
          relOmegaA={relOmegaA}
          relOmegaB={relOmegaB}
          relRadialSpeed={relRadialSpeed}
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
