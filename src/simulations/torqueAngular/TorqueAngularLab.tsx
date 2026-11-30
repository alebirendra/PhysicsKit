import { useEffect, useState } from 'react';
import { SIMULATIONS, getSimulationById } from '../../content/registry';
import type { SimulationId } from '../../types/physics';
import {
  bulletRodInelasticCapture,
  ellipticalOrbitKeplerState,
  particleAngularMomentum2D,
  skaterAngularMomentumState,
  torqueAndMomentArm,
  torqueImpulseTheoremStep,
  type TorquePulseShape,
} from '../../services/physics/torqueAngularMath';
import { formatNum } from '../../services/physics/vectorMath';
import { MathBlock } from '../../components/equations/MathText';
import { ParamControl } from '../../components/simulation/ParamControl';
import {
  type DisplayOptionsState,
  SimulationWorkspace,
} from '../../components/simulation/SimulationWorkspace';
import { TorqueAngularCanvas, type TorqueAngularCanvasMode } from './TorqueAngularCanvas';

interface TorqueAngularLabProps {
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

export function TorqueAngularLab({
  activeSimId,
  onChangeSimId,
  onNavigateTopicTitle,
}: TorqueAngularLabProps) {
  const sims10 = SIMULATIONS.filter((s) => s.chapterId === 'torque-angular-momentum');
  const simConfig =
    sims10.find((s) => s.id === activeSimId) ??
    getSimulationById('torque-moment-arm') ??
    sims10[0];

  const [displayOptions, setDisplayOptions] = useState<DisplayOptionsState>(DEFAULT_DISPLAY);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [tNow, setTNow] = useState(1.2);

  // Mode 1: Torque & Moment Arm (10.1 & 10.2)
  const [leverRx, setLeverRx] = useState(2.2);
  const [leverRy, setLeverRy] = useState(1.0);
  const [forceMag, setForceMag] = useState(40);
  const [forceAngleDeg, setForceAngleDeg] = useState(105);

  // Mode 2: Particle, Origins & Orbital/Spin (10.3, 10.4, 10.8, 10.9)
  const [particleSubMode, setParticleSubMode] = useState<'particle' | 'orbital-spin'>('particle');
  const [ptMass, setPtMass] = useState(2.0);
  const [ptY, setPtY] = useState(2.0);
  const [ptVx, setPtVx] = useState(4.0);
  const [shiftOx, setShiftOx] = useState(1.5);
  const [shiftOy, setShiftOy] = useState(-1.0);
  const [orbMass, setOrbMass] = useState(4.0);
  const [orbRadius, setOrbRadius] = useState(0.6);
  const [orbVCm, setOrbVCm] = useState(3.0);
  const [orbOmegaSpin, setOrbOmegaSpin] = useState(-5.0);

  // Mode 3: Torque–Angular Momentum Theorem & Impulse (10.5 & 10.7)
  const [impShape, setImpShape] = useState<TorquePulseShape>('triangle');
  const [impInertia, setImpInertia] = useState(2.0);
  const [impOmega0, setImpOmega0] = useState(2.0);
  const [impPeakTorque, setImpPeakTorque] = useState(12.0);
  const [impDuration, setImpDuration] = useState(1.6);

  // Mode 4: Conservation Applications (10.6 & 10.10)
  const [appSubMode, setAppSubMode] = useState<'skater' | 'bullet-rod' | 'orbit'>('skater');
  const [skaterR1, setSkaterR1] = useState(0.95);
  const [skaterR2, setSkaterR2] = useState(0.25);
  const [skaterOmega1, setSkaterOmega1] = useState(3.0);
  const [bulletMass, setBulletMass] = useState(0.05);
  const [bulletSpeed, setBulletSpeed] = useState(24);
  const [bulletImpactD, setBulletImpactD] = useState(1.2);
  const [rodMass, setRodMass] = useState(1.5);
  const [pivotAtCenter, setPivotAtCenter] = useState(false);
  const [orbitEccentricity, setOrbitEccentricity] = useState(0.55);

  useEffect(() => {
    setIsPlaying(false);
    setTNow(simConfig.id === 'torque-conservation-apps' ? 1.4 : 1.1);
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
    if (simConfig.id === 'torque-moment-arm') {
      setLeverRx(2.2);
      setLeverRy(1.0);
      setForceMag(40);
      setForceAngleDeg(105);
    } else if (simConfig.id === 'torque-particle-origins') {
      setParticleSubMode('particle');
      setPtMass(2.0);
      setPtY(2.0);
      setPtVx(4.0);
      setShiftOx(1.5);
      setShiftOy(-1.0);
      setOrbMass(4.0);
      setOrbRadius(0.6);
      setOrbVCm(3.0);
      setOrbOmegaSpin(-5.0);
      setTNow(1.1);
    } else if (simConfig.id === 'torque-angular-impulse') {
      setImpShape('triangle');
      setImpInertia(2.0);
      setImpOmega0(2.0);
      setImpPeakTorque(12.0);
      setImpDuration(1.6);
      setTNow(1.1);
    } else {
      setAppSubMode('skater');
      setSkaterR1(0.95);
      setSkaterR2(0.25);
      setSkaterOmega1(3.0);
      setBulletMass(0.05);
      setBulletSpeed(24);
      setBulletImpactD(1.2);
      setRodMass(1.5);
      setPivotAtCenter(false);
      setOrbitEccentricity(0.55);
      setTNow(1.4);
    }
  };

  // Live computed quantities for right panel
  const fRad = (forceAngleDeg * Math.PI) / 180;
  const fx = forceMag * Math.cos(fRad);
  const fy = forceMag * Math.sin(fRad);
  const torqueRes = torqueAndMomentArm(leverRx, leverRy, fx, fy);

  const ptResO = particleAngularMomentum2D(0, ptY, ptMass, ptVx, 0);
  const ptResOp = particleAngularMomentum2D(-shiftOx, ptY - shiftOy, ptMass, ptVx, 0);
  const lOrbZ = -orbMass * orbRadius * orbVCm;
  const lSpinZ = 0.5 * orbMass * orbRadius * orbRadius * orbOmegaSpin;
  const lTotOrbSpin = lOrbZ + lSpinZ;

  const impStep = torqueImpulseTheoremStep(
    impInertia,
    impOmega0,
    impPeakTorque,
    impDuration,
    tNow,
    impShape,
  );

  const skaterRes = skaterAngularMomentumState(1.2, 2.0, skaterR1, skaterR2, skaterOmega1);
  const bulletRes = bulletRodInelasticCapture(
    bulletMass,
    bulletSpeed,
    bulletImpactD,
    rodMass,
    1.6,
    pivotAtCenter,
  );
  const keplerRes = ellipticalOrbitKeplerState(2.4, orbitEccentricity, 0);

  const controls = (
    <div className="space-y-4">
      {simConfig.id === 'torque-moment-arm' && (
        <>
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => {
                setLeverRx(2.4);
                setLeverRy(0.0);
                setForceMag(40);
                setForceAngleDeg(90);
              }}
              className="px-2.5 py-1 rounded-md text-xs font-medium bg-slate-100 hover:bg-slate-200 text-slate-700"
            >
              Max Twist (φ = 90°)
            </button>
            <button
              type="button"
              onClick={() => {
                setLeverRx(2.0);
                setLeverRy(1.0);
                setForceMag(45);
                setForceAngleDeg(26.6);
              }}
              className="px-2.5 py-1 rounded-md text-xs font-medium bg-slate-100 hover:bg-slate-200 text-slate-700"
            >
              Zero Moment Arm
            </button>
          </div>
          <ParamControl
            id="torque-rx"
            label="Lever x-position rₓ"
            value={leverRx}
            min={-3.0}
            max={3.0}
            step={0.1}
            unit="m"
            accentColor="#059669"
            onChange={setLeverRx}
          />
          <ParamControl
            id="torque-ry"
            label="Lever y-position rᵧ"
            value={leverRy}
            min={-2.5}
            max={2.5}
            step={0.1}
            unit="m"
            accentColor="#059669"
            onChange={setLeverRy}
          />
          <ParamControl
            id="torque-fmag"
            label="Force Magnitude |F|"
            value={forceMag}
            min={5}
            max={80}
            step={1}
            unit="N"
            accentColor="#2563EB"
            onChange={setForceMag}
          />
          <ParamControl
            id="torque-fang"
            label="Force Direction θ_F"
            value={forceAngleDeg}
            min={-180}
            max={180}
            step={1}
            unit="°"
            accentColor="#2563EB"
            onChange={setForceAngleDeg}
          />
        </>
      )}

      {simConfig.id === 'torque-particle-origins' && (
        <>
          <div className="grid grid-cols-2 gap-1 p-1 bg-slate-100 rounded-lg" role="group" aria-label="Particle or orbital spin mode">
            <button
              type="button"
              onClick={() => setParticleSubMode('particle')}
              className={`py-1.5 rounded-md text-xs font-semibold transition-colors ${
                particleSubMode === 'particle' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
              }`}
            >
              Particle &amp; Origins
            </button>
            <button
              type="button"
              onClick={() => setParticleSubMode('orbital-spin')}
              className={`py-1.5 rounded-md text-xs font-semibold transition-colors ${
                particleSubMode === 'orbital-spin' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
              }`}
            >
              Orbital + Spin
            </button>
          </div>

          <ParamControl
            id="torque-pt-time"
            label="Time t"
            value={tNow}
            min={0}
            max={4.0}
            step={0.05}
            unit="s"
            accentColor="#0F172A"
            onChange={setTNow}
          />

          {particleSubMode === 'particle' ? (
            <>
              <ParamControl
                id="torque-pt-mass"
                label="Particle Mass m"
                value={ptMass}
                min={0.5}
                max={6.0}
                step={0.5}
                unit="kg"
                accentColor="#2563EB"
                onChange={setPtMass}
              />
              <ParamControl
                id="torque-pt-y"
                label="Line Offset y"
                value={ptY}
                min={-3.0}
                max={3.0}
                step={0.2}
                unit="m"
                accentColor="#7C3AED"
                onChange={setPtY}
              />
              <ParamControl
                id="torque-pt-vx"
                label="Velocity vₓ"
                value={ptVx}
                min={-6.0}
                max={6.0}
                step={0.5}
                unit="m/s"
                accentColor="#2563EB"
                onChange={setPtVx}
              />
              <ParamControl
                id="torque-shift-oy"
                label="Shifted Origin O′ᵧ"
                value={shiftOy}
                min={-3.0}
                max={3.0}
                step={0.2}
                unit="m"
                accentColor="#D97706"
                onChange={setShiftOy}
              />
            </>
          ) : (
            <>
              <ParamControl
                id="torque-orb-mass"
                label="Disk Mass M"
                value={orbMass}
                min={1.0}
                max={10.0}
                step={0.5}
                unit="kg"
                accentColor="#059669"
                onChange={setOrbMass}
              />
              <ParamControl
                id="torque-orb-radius"
                label="Disk Radius R"
                value={orbRadius}
                min={0.3}
                max={1.2}
                step={0.05}
                unit="m"
                accentColor="#059669"
                onChange={setOrbRadius}
              />
              <ParamControl
                id="torque-orb-vcm"
                label="CM Speed v_CM"
                value={orbVCm}
                min={-4.0}
                max={5.0}
                step={0.5}
                unit="m/s"
                accentColor="#2563EB"
                onChange={setOrbVCm}
              />
              <ParamControl
                id="torque-orb-spin"
                label="Spin Rate ω_spin"
                value={orbOmegaSpin}
                min={-10}
                max={10}
                step={0.5}
                unit="rad/s"
                accentColor="#7C3AED"
                onChange={setOrbOmegaSpin}
              />
              <button
                type="button"
                onClick={() => setOrbOmegaSpin(Number((-orbVCm / orbRadius).toFixed(2)))}
                className="w-full py-1.5 rounded-md text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700"
              >
                Match Pure Rolling (ω = −v_CM / R)
              </button>
            </>
          )}
        </>
      )}

      {simConfig.id === 'torque-angular-impulse' && (
        <>
          <div className="grid grid-cols-3 gap-1 p-1 bg-slate-100 rounded-lg" role="group" aria-label="Torque pulse shape">
            {(
              [
                { id: 'constant', label: 'Square' },
                { id: 'triangle', label: 'Triangle' },
                { id: 'half-sine', label: 'Sine' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setImpShape(opt.id)}
                className={`py-1.5 rounded-md text-xs font-semibold transition-colors ${
                  impShape === opt.id ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <ParamControl
            id="torque-imp-time"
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
            id="torque-imp-i"
            label="Inertia I"
            value={impInertia}
            min={0.5}
            max={6.0}
            step={0.5}
            unit="kg·m²"
            accentColor="#059669"
            onChange={setImpInertia}
          />
          <ParamControl
            id="torque-imp-w0"
            label="Initial Spin ω₀"
            value={impOmega0}
            min={-6.0}
            max={6.0}
            step={0.5}
            unit="rad/s"
            accentColor="#2563EB"
            onChange={setImpOmega0}
          />
          <ParamControl
            id="torque-imp-tau"
            label="Peak Torque τ_peak"
            value={impPeakTorque}
            min={-20}
            max={20}
            step={1}
            unit="N·m"
            accentColor="#D97706"
            onChange={setImpPeakTorque}
          />
          <ParamControl
            id="torque-imp-dur"
            label="Pulse Duration Δt"
            value={impDuration}
            min={0.4}
            max={2.6}
            step={0.1}
            unit="s"
            accentColor="#D97706"
            onChange={setImpDuration}
          />
        </>
      )}

      {simConfig.id === 'torque-conservation-apps' && (
        <>
          <div className="grid grid-cols-3 gap-1 p-1 bg-slate-100 rounded-lg" role="group" aria-label="Conservation application">
            {(
              [
                { id: 'skater', label: 'Skater' },
                { id: 'bullet-rod', label: 'Bullet–Rod' },
                { id: 'orbit', label: 'Orbit' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setAppSubMode(opt.id)}
                className={`py-1.5 rounded-md text-xs font-semibold transition-colors ${
                  appSubMode === opt.id ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <ParamControl
            id="torque-app-time"
            label="Timeline t"
            value={tNow}
            min={0}
            max={4.0}
            step={0.05}
            unit="s"
            accentColor="#0F172A"
            onChange={setTNow}
          />

          {appSubMode === 'skater' && (
            <>
              <ParamControl
                id="torque-sk-r1"
                label="Initial Arm Radius r₁"
                value={skaterR1}
                min={0.5}
                max={1.2}
                step={0.05}
                unit="m"
                accentColor="#64748B"
                onChange={setSkaterR1}
              />
              <ParamControl
                id="torque-sk-r2"
                label="Tucked Arm Radius r₂"
                value={skaterR2}
                min={0.1}
                max={0.8}
                step={0.05}
                unit="m"
                accentColor="#059669"
                onChange={setSkaterR2}
              />
              <ParamControl
                id="torque-sk-w1"
                label="Initial Spin ω₁"
                value={skaterOmega1}
                min={1.0}
                max={8.0}
                step={0.5}
                unit="rad/s"
                accentColor="#2563EB"
                onChange={setSkaterOmega1}
              />
            </>
          )}

          {appSubMode === 'bullet-rod' && (
            <>
              <div className="grid grid-cols-2 gap-1 p-1 bg-slate-100 rounded-lg" role="group" aria-label="Rod pivot location">
                <button
                  type="button"
                  onClick={() => {
                    setPivotAtCenter(false);
                    setBulletImpactD(1.2);
                  }}
                  className={`py-1 rounded-md text-xs font-semibold ${
                    !pivotAtCenter ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
                  }`}
                >
                  Top End (ML²/3)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setPivotAtCenter(true);
                    setBulletImpactD(0.7);
                  }}
                  className={`py-1 rounded-md text-xs font-semibold ${
                    pivotAtCenter ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
                  }`}
                >
                  Center (ML²/12)
                </button>
              </div>
              <ParamControl
                id="torque-bul-m"
                label="Bullet Mass m"
                value={bulletMass}
                min={0.01}
                max={0.25}
                step={0.01}
                unit="kg"
                accentColor="#DC2626"
                onChange={setBulletMass}
              />
              <ParamControl
                id="torque-bul-v"
                label="Bullet Speed v₀"
                value={bulletSpeed}
                min={5}
                max={50}
                step={1}
                unit="m/s"
                accentColor="#DC2626"
                onChange={setBulletSpeed}
              />
              <ParamControl
                id="torque-bul-d"
                label="Impact Distance d"
                value={bulletImpactD}
                min={0.1}
                max={pivotAtCenter ? 0.8 : 1.6}
                step={0.05}
                unit="m"
                accentColor="#7C3AED"
                onChange={setBulletImpactD}
              />
              <ParamControl
                id="torque-rod-m"
                label="Rod Mass M"
                value={rodMass}
                min={0.5}
                max={4.0}
                step={0.1}
                unit="kg"
                accentColor="#475569"
                onChange={setRodMass}
              />
            </>
          )}

          {appSubMode === 'orbit' && (
            <ParamControl
              id="torque-orb-ecc"
              label="Orbital Eccentricity e"
              value={orbitEccentricity}
              min={0}
              max={0.72}
              step={0.03}
              unit=""
              accentColor="#2563EB"
              onChange={setOrbitEccentricity}
            />
          )}
        </>
      )}
    </div>
  );

  const liveReadouts = (
    <div className="space-y-2.5 text-sm">
      {simConfig.id === 'torque-moment-arm' && (
        <>
          <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200 space-y-1">
            <div className="text-xs font-semibold text-emerald-700">Torque Vector &amp; Sense</div>
            <MathBlock
              latex={`\\tau_z = ${torqueRes.tauZ >= 0 ? '+' : ''}${formatNum(torqueRes.tauZ, 2)}\\text{ N}\\cdot\\text{m}`}
              displayMode={false}
            />
            <div className="text-xs text-emerald-800">{torqueRes.sense}</div>
          </div>
          <div className="p-3 rounded-lg bg-purple-50 border border-purple-200 space-y-1">
            <div className="text-xs font-semibold text-purple-700">Moment Arm &amp; Angle</div>
            <MathBlock
              latex={`r_{\\perp} = ${formatNum(torqueRes.momentArm, 2)}\\text{ m}, \\; \\phi = ${formatNum(torqueRes.phiDeg, 1)}^\\circ`}
              displayMode={false}
            />
            <div className="pt-0.5">
              <MathBlock
                latex={`F_{\\perp} = ${formatNum(torqueRes.fPerp, 1)}\\text{ N}, \\; F_{\\parallel} = ${formatNum(torqueRes.fParallel, 1)}\\text{ N}`}
                displayMode={false}
              />
            </div>
          </div>
        </>
      )}

      {simConfig.id === 'torque-particle-origins' && (
        <>
          {particleSubMode === 'particle' ? (
            <>
              <div className="p-3 rounded-lg bg-blue-50 border border-blue-200 space-y-1">
                <div className="text-xs font-semibold text-blue-700">About Origin O (0, 0)</div>
                <MathBlock
                  latex={`L_{O,z} = ${formatNum(ptResO.lZ, 2)}\\text{ kg}\\cdot\\text{m}^2/\\text{s}`}
                  displayMode={false}
                />
                <div className="pt-0.5">
                  <MathBlock
                    latex={`\\frac{dA}{dt} = \\frac{|L_O|}{2m} = ${formatNum(ptResO.arealVelocity, 2)}\\text{ m}^2/\\text{s}`}
                    displayMode={false}
                  />
                </div>
              </div>
              <div className="p-3 rounded-lg bg-amber-50 border border-amber-200 space-y-1">
                <div className="text-xs font-semibold text-amber-800">Shifted Origin O′</div>
                <MathBlock
                  latex={`L_{O',z} = ${formatNum(ptResOp.lZ, 2)}\\text{ kg}\\cdot\\text{m}^2/\\text{s}`}
                  displayMode={false}
                />
              </div>
            </>
          ) : (
            <>
              <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200 space-y-1">
                <div className="text-xs font-semibold text-emerald-700">König Orbital + Spin Split</div>
                <MathBlock
                  latex={`L_{\\text{orb},z} = ${formatNum(lOrbZ, 2)}, \\; L_{\\text{spin},z} = ${formatNum(lSpinZ, 2)}`}
                  displayMode={false}
                />
              </div>
              <div className="p-3 rounded-lg bg-blue-50 border border-blue-200 space-y-1">
                <div className="text-xs font-semibold text-blue-700">Total Angular Momentum</div>
                <MathBlock
                  latex={`L_{\\text{tot},z} = ${formatNum(lTotOrbSpin, 2)}\\text{ kg}\\cdot\\text{m}^2/\\text{s}`}
                  displayMode={false}
                />
              </div>
            </>
          )}
        </>
      )}

      {simConfig.id === 'torque-angular-impulse' && (
        <>
          <div className="p-3 rounded-lg bg-amber-50 border border-amber-200 space-y-1">
            <div className="text-xs font-semibold text-amber-800">Angular Impulse (Area)</div>
            <MathBlock
              latex={`\\mathcal{J}_{\\text{now}} = ${formatNum(impStep.impulseNow, 2)}, \\; \\mathcal{J}_{\\text{tot}} = ${formatNum(impStep.totalImpulse, 2)}\\text{ N}\\cdot\\text{m}\\cdot\\text{s}`}
              displayMode={false}
            />
          </div>
          <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200 space-y-1">
            <div className="text-xs font-semibold text-emerald-700">Instantaneous State</div>
            <MathBlock
              latex={`L(t) = ${formatNum(impStep.lNow, 2)}\\text{ kg}\\cdot\\text{m}^2/\\text{s}, \\; \\omega(t) = ${formatNum(impStep.omegaNow, 2)}\\text{ rad/s}`}
              displayMode={false}
            />
            <div className="pt-0.5">
              <MathBlock
                latex={`\\omega_f = ${formatNum(impStep.omegaFinal, 2)}\\text{ rad/s}, \\; \\Delta K = ${formatNum(impStep.deltaRotKineticJ, 1)}\\text{ J}`}
                displayMode={false}
              />
            </div>
          </div>
        </>
      )}

      {simConfig.id === 'torque-conservation-apps' && (
        <>
          {appSubMode === 'skater' && (
            <>
              <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200 space-y-1">
                <div className="text-xs font-semibold text-emerald-700">Conserved Angular Momentum</div>
                <MathBlock
                  latex={`L = ${formatNum(skaterRes.lConst, 2)}\\text{ kg}\\cdot\\text{m}^2/\\text{s}`}
                  displayMode={false}
                />
                <div className="pt-0.5">
                  <MathBlock
                    latex={`\\omega_1 = ${formatNum(skaterRes.omega1, 2)} \\to \\omega_2 = ${formatNum(skaterRes.omega2, 2)}\\text{ rad/s}`}
                    displayMode={false}
                  />
                </div>
              </div>
              <div className="p-3 rounded-lg bg-amber-50 border border-amber-200 space-y-1">
                <div className="text-xs font-semibold text-amber-800">Internal Arm Work ΔK</div>
                <MathBlock
                  latex={`K_1 = ${formatNum(skaterRes.k1, 1)}\\text{ J} \\to K_2 = ${formatNum(skaterRes.k2, 1)}\\text{ J}`}
                  displayMode={false}
                />
              </div>
            </>
          )}

          {appSubMode === 'bullet-rod' && (
            <>
              <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200 space-y-1">
                <div className="text-xs font-semibold text-emerald-700">Pivot Capture (L Conserved)</div>
                <MathBlock
                  latex={`L_i = ${formatNum(bulletRes.lInitial, 2)}, \\; I_{\\text{tot}} = ${formatNum(bulletRes.iTotal, 3)}\\text{ kg}\\cdot\\text{m}^2`}
                  displayMode={false}
                />
                <div className="pt-0.5">
                  <MathBlock
                    latex={`\\omega_f = ${formatNum(bulletRes.omegaFinal, 2)}\\text{ rad/s}`}
                    displayMode={false}
                  />
                </div>
              </div>
              <div className="p-3 rounded-lg bg-red-50 border border-red-200 space-y-1">
                <div className="text-xs font-semibold text-red-700">Inelastic Energy &amp; Pin Impulse</div>
                <MathBlock
                  latex={`\\Delta K_{\\text{loss}} = ${formatNum(bulletRes.fractionLostPct, 1)}\\%, \\; J_{\\text{pin}} = ${formatNum(bulletRes.linearMomentumChangeNs, 2)}\\text{ N}\\cdot\\text{s}`}
                  displayMode={false}
                />
              </div>
            </>
          )}

          {appSubMode === 'orbit' && (
            <>
              <div className="p-3 rounded-lg bg-blue-50 border border-blue-200 space-y-1">
                <div className="text-xs font-semibold text-blue-700">Kepler Speed Ratio</div>
                <MathBlock
                  latex={`\\frac{v_p}{v_a} = \\frac{1+e}{1-e} = ${formatNum(keplerRes.speedRatioVpOverVa, 2)}`}
                  displayMode={false}
                />
              </div>
              <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200 space-y-1">
                <div className="text-xs font-semibold text-emerald-700">Perihelion &amp; Aphelion Radii</div>
                <MathBlock
                  latex={`r_p = ${formatNum(keplerRes.rPerihelion, 2)}\\text{ AU}, \\; r_a = ${formatNum(keplerRes.rAphelion, 2)}\\text{ AU}`}
                  displayMode={false}
                />
              </div>
            </>
          )}
        </>
      )}
    </div>
  );

  return (
    <SimulationWorkspace
      config={simConfig}
      allSimulations={sims10}
      onSelectSimulation={onChangeSimId}
      onReset={handleReset}
      displayOptions={displayOptions}
      onChangeDisplayOptions={setDisplayOptions}
      supportsAnimation={simConfig.id !== 'torque-moment-arm'}
      isPlaying={isPlaying}
      onTogglePlay={() => setIsPlaying((p) => !p)}
      animationSpeed={speed}
      onChangeAnimationSpeed={setSpeed}
      supportsZoom
      supportsResultantToggle={false}
      supportsComponentsToggle={simConfig.id === 'torque-moment-arm'}
      leftControls={controls}
      centerCanvas={
        <TorqueAngularCanvas
          mode={simConfig.id as TorqueAngularCanvasMode}
          tNow={tNow}
          leverRx={leverRx}
          leverRy={leverRy}
          forceMag={forceMag}
          forceAngleDeg={forceAngleDeg}
          particleSubMode={particleSubMode}
          ptMass={ptMass}
          ptY={ptY}
          ptVx={ptVx}
          shiftOx={shiftOx}
          shiftOy={shiftOy}
          orbMass={orbMass}
          orbRadius={orbRadius}
          orbVCm={orbVCm}
          orbOmegaSpin={orbOmegaSpin}
          impShape={impShape}
          impInertia={impInertia}
          impOmega0={impOmega0}
          impPeakTorque={impPeakTorque}
          impDuration={impDuration}
          appSubMode={appSubMode}
          skaterR1={skaterR1}
          skaterR2={skaterR2}
          skaterOmega1={skaterOmega1}
          bulletMass={bulletMass}
          bulletSpeed={bulletSpeed}
          bulletImpactD={bulletImpactD}
          rodMass={rodMass}
          pivotAtCenter={pivotAtCenter}
          orbitEccentricity={orbitEccentricity}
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
