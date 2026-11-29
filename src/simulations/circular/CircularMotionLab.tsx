import { useEffect, useState } from 'react';
import { SIMULATIONS, getSimulationById } from '../../content/registry';
import type { SimulationId } from '../../types/physics';
import {
  angularKinematicsAtTime,
  chordVelocityApprox,
  circularComponents,
  orbitTypeFromEccentricity,
  polarUnitVectors,
  rightHandCircular3D,
  spiralStateAtTime,
  ucmPeriodAndFrequency,
} from '../../services/physics/circularMotionMath';
import { formatNum } from '../../services/physics/vectorMath';
import { MathBlock } from '../../components/equations/MathText';
import { ParamControl } from '../../components/simulation/ParamControl';
import {
  type DisplayOptionsState,
  SimulationWorkspace,
} from '../../components/simulation/SimulationWorkspace';
import { CircularMotionCanvas } from './CircularMotionCanvas';

interface CircularMotionLabProps {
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

export function CircularMotionLab({
  activeSimId,
  onChangeSimId,
  onNavigateTopicTitle,
}: CircularMotionLabProps) {
  const sims4 = SIMULATIONS.filter((s) => s.chapterId === 'circular-motion');
  const simConfig =
    sims4.find((s) => s.id === activeSimId) ??
    getSimulationById('circular-polar-vectors') ??
    sims4[0];

  const [displayOptions, setDisplayOptions] = useState<DisplayOptionsState>(DEFAULT_DISPLAY);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [tNow, setTNow] = useState(0.8);

  // Mode 1: Polar unit vectors & chord derivation
  const [radius, setRadius] = useState(3.5);
  const [omega, setOmega] = useState(2.0);
  const [deltaT, setDeltaT] = useState(0.45);

  // Mode 2: Acceleration & Integration (alpha = alpha0 + gamma * t)
  const [omega0, setOmega0] = useState(0);
  const [alpha0, setAlpha0] = useState(3.0);
  const [gamma, setGamma] = useState(-1.5);
  const tMaxIntegral = 4.0;

  // Mode 3: 3D Angular velocity & right-hand rule
  const [alphaZ, setAlphaZ] = useState(1.2);
  const [latitudeAngleDeg, setLatitudeAngleDeg] = useState(90);

  // Mode 4: Central motion & Coriolis spiral
  const [centralSubMode, setCentralSubMode] = useState<'spiral' | 'conic'>('spiral');
  const [spiralType, setSpiralType] = useState<'linear' | 'exponential'>('exponential');
  const [r0, setR0] = useState(1.2);
  const [radialRate, setRadialRate] = useState(0.45);
  const [eccentricity, setEccentricity] = useState(1.55);

  const activeTMax =
    simConfig.id === 'circular-accel-integral'
      ? tMaxIntegral
      : simConfig.id === 'circular-central-coriolis'
        ? 4.0
        : 6.28;

  useEffect(() => {
    setIsPlaying(false);
    if (simConfig.id === 'circular-accel-integral') {
      setTNow(2.0);
    } else if (simConfig.id === 'circular-central-coriolis') {
      setTNow(2.2);
    } else {
      setTNow(0.6);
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
    if (simConfig.id === 'circular-polar-vectors') {
      setRadius(3.5);
      setOmega(2.0);
      setDeltaT(0.45);
      setTNow(0.6);
    } else if (simConfig.id === 'circular-accel-integral') {
      setRadius(2.0);
      setOmega0(0);
      setAlpha0(3.0);
      setGamma(-1.5);
      setTNow(2.0);
    } else if (simConfig.id === 'circular-angular-3d') {
      setRadius(3.2);
      setOmega(2.2);
      setAlphaZ(1.2);
      setLatitudeAngleDeg(90);
      setTNow(0.6);
    } else {
      setCentralSubMode('spiral');
      setSpiralType('exponential');
      setR0(0.8);
      setRadialRate(0.45);
      setOmega(2.2);
      setEccentricity(1.55);
      setTNow(2.2);
    }
  };

  const renderByMode = () => {
    if (simConfig.id === 'circular-polar-vectors') {
      const theta = omega * tNow;
      const { rHat, thetaHat } = polarUnitVectors(theta);
      const chord = chordVelocityApprox(radius, omega, deltaT);
      const ucm = ucmPeriodAndFrequency(radius, omega);

      return {
        mode: 'polar-vectors' as const,
        leftControls: (
          <div className="space-y-3">
            <ParamControl
              id="cm-rad"
              label="Circle Radius R"
              value={radius}
              min={1.5}
              max={6.0}
              step={0.1}
              unit="m"
              onChange={setRadius}
            />
            <ParamControl
              id="cm-omega"
              label="Angular Velocity ω"
              value={omega}
              min={-5.0}
              max={5.0}
              step={0.1}
              unit="rad/s"
              onChange={setOmega}
            />
            <ParamControl
              id="cm-dt"
              label="Chord Time Step Δt"
              value={deltaT}
              min={0.02}
              max={1.0}
              step={0.02}
              unit="s"
              onChange={setDeltaT}
            />
            <ParamControl
              id="cm-tnow"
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
            <div className="text-xs font-medium text-slate-600">Quick Presets</div>
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => {
                  setDeltaT(0.04);
                  setOmega(2.5);
                }}
                className="px-2.5 py-1 rounded-md border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-medium text-slate-700"
              >
                Small-Angle Limit
              </button>
              <button
                type="button"
                onClick={() => {
                  setDeltaT(0.6);
                  setOmega(2.0);
                }}
                className="px-2.5 py-1 rounded-md border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-medium text-slate-700"
              >
                Finite Chord
              </button>
            </div>
          </div>
        ),
        rightCalculations: (
          <div className="space-y-2.5 text-xs">
            <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 space-y-1">
              <div className="text-slate-500 font-medium">Polar Basis at θ = {formatNum(theta, 2)} rad</div>
              <MathBlock latex={`\\hat{r} = (${formatNum(rHat.x, 2)},\\, ${formatNum(rHat.y, 2)})`} displayMode={false} />
              <div className="pt-0.5">
                <MathBlock
                  latex={`\\hat{\\theta} = (${formatNum(thetaHat.x, 2)},\\, ${formatNum(thetaHat.y, 2)})`}
                  displayMode={false}
                />
              </div>
            </div>

            <div className="p-2.5 rounded-lg bg-blue-50/70 border border-blue-200 space-y-1">
              <div className="text-blue-800 font-semibold">Chord vs. Tangent Speed</div>
              <MathBlock latex={`\\Delta\\theta = ${formatNum(chord.deltaTheta, 3)}\\text{ rad}`} displayMode={false} />
              <div>
                <MathBlock latex={`|\\Delta\\vec{r}|/\\Delta t = ${formatNum(chord.chordSpeed, 3)}\\text{ m/s}`} displayMode={false} />
              </div>
              <div>
                <MathBlock latex={`v = R|\\omega| = ${formatNum(chord.tangentSpeed, 3)}\\text{ m/s}`} displayMode={false} />
              </div>
              <div className="text-[11px] text-slate-600 font-mono">
                Chord error: {formatNum(chord.relativeDiffPct, 2)}%
              </div>
            </div>

            <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 space-y-1">
              <div className="text-slate-600 font-medium">Period & Frequency (Sec 4.4)</div>
              <MathBlock
                latex={`T = ${Number.isFinite(ucm.period) ? formatNum(ucm.period, 2) : '\\infty'}\\text{ s}`}
                displayMode={false}
              />
              <div>
                <MathBlock latex={`f = ${formatNum(ucm.frequency, 2)}\\text{ Hz}`} displayMode={false} />
              </div>
            </div>
          </div>
        ),
        quickCheckConfig: {
          title: simConfig.title,
          prompt: simConfig.quickCheck.prompt,
          options: simConfig.quickCheck.options,
          correctIndex: simConfig.quickCheck.correctIndex,
          explanation: simConfig.quickCheck.explanation,
        },
      };
    }

    if (simConfig.id === 'circular-accel-integral') {
      const kin = angularKinematicsAtTime(0, omega0, alpha0, gamma, tNow);
      const comp = circularComponents(radius, kin.theta, kin.omega, kin.alpha);
      const ucm = ucmPeriodAndFrequency(radius, kin.omega);

      return {
        mode: 'accel-integral' as const,
        leftControls: (
          <div className="space-y-3">
            <ParamControl
              id="cmi-rad"
              label="Radius R"
              value={radius}
              min={0.5}
              max={4.0}
              step={0.1}
              unit="m"
              onChange={setRadius}
            />
            <ParamControl
              id="cmi-w0"
              label="Initial ω₀"
              value={omega0}
              min={-4.0}
              max={4.0}
              step={0.2}
              unit="rad/s"
              onChange={setOmega0}
            />
            <ParamControl
              id="cmi-a0"
              label="Initial α₀"
              value={alpha0}
              min={-4.0}
              max={5.0}
              step={0.2}
              unit="rad/s²"
              onChange={setAlpha0}
            />
            <ParamControl
              id="cmi-gam"
              label="Angular Jerk γ (dα/dt)"
              value={gamma}
              min={-3.0}
              max={3.0}
              step={0.1}
              unit="rad/s³"
              onChange={setGamma}
            />
            <ParamControl
              id="cmi-tnow"
              label="Time t"
              value={tNow}
              min={0}
              max={tMaxIntegral}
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
            <div className="text-xs font-medium text-slate-600">Curriculum Presets</div>
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => {
                  setRadius(2.0);
                  setOmega0(0);
                  setAlpha0(1.0);
                  setGamma(0);
                  setTNow(2.0);
                }}
                className="px-2.5 py-1 rounded-md border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-medium text-slate-700"
              >
                Ex 4.1 (θ = 0.5t²)
              </button>
              <button
                type="button"
                onClick={() => {
                  setRadius(0.5);
                  setOmega0(0);
                  setAlpha0(3.0);
                  setGamma(-1.5);
                  setTNow(2.0);
                }}
                className="px-2.5 py-1 rounded-md border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-medium text-slate-700"
              >
                Ex 4.3 (α = 3 − 1.5t)
              </button>
              <button
                type="button"
                onClick={() => {
                  setRadius(2.5);
                  setOmega0(3.0);
                  setAlpha0(0);
                  setGamma(0);
                  setTNow(1.5);
                }}
                className="px-2.5 py-1 rounded-md border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-medium text-slate-700"
              >
                Uniform UCM
              </button>
            </div>
          </div>
        ),
        rightCalculations: (
          <div className="space-y-2.5 text-xs">
            <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 space-y-1">
              <div className="text-slate-500 font-medium">Angular Integrals at t = {formatNum(tNow, 2)} s</div>
              <MathBlock latex={`\\alpha(t) = ${formatNum(kin.alpha, 2)}\\text{ rad/s}^2`} displayMode={false} />
              <div>
                <MathBlock latex={`\\omega(t) = ${formatNum(kin.omega, 2)}\\text{ rad/s}`} displayMode={false} />
              </div>
              <div>
                <MathBlock latex={`\\theta(t) = ${formatNum(kin.theta, 2)}\\text{ rad}`} displayMode={false} />
              </div>
            </div>

            <div className="p-2.5 rounded-lg bg-indigo-50/70 border border-indigo-200 space-y-1">
              <div className="text-indigo-900 font-semibold">Polar Accelerations</div>
              <MathBlock latex={`a_r = -R\\omega^2 = ${formatNum(comp.aRadialScalar, 2)}\\text{ m/s}^2`} displayMode={false} />
              <div>
                <MathBlock latex={`a_\\theta = R\\alpha = ${formatNum(comp.aTangentialScalar, 2)}\\text{ m/s}^2`} displayMode={false} />
              </div>
              <div>
                <MathBlock latex={`|\\vec{a}| = ${formatNum(comp.aMag, 2)}\\text{ m/s}^2`} displayMode={false} />
              </div>
            </div>

            <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 space-y-1">
              <div className="text-slate-600 font-medium">Instantaneous Cycle</div>
              <MathBlock latex={`v = ${formatNum(comp.speed, 2)}\\text{ m/s}`} displayMode={false} />
              <div>
                <MathBlock
                  latex={`T = ${Number.isFinite(ucm.period) ? formatNum(ucm.period, 2) : '\\infty'}\\text{ s}`}
                  displayMode={false}
                />
              </div>
            </div>
          </div>
        ),
        quickCheckConfig: {
          title: simConfig.title,
          prompt: simConfig.quickCheck.prompt,
          options: simConfig.quickCheck.options,
          correctIndex: simConfig.quickCheck.correctIndex,
          explanation: simConfig.quickCheck.explanation,
        },
      };
    }

    if (simConfig.id === 'circular-angular-3d') {
      const phiRad = (latitudeAngleDeg * Math.PI) / 180;
      const rPerp = radius * Math.sin(phiRad);
      const theta = omega * tNow;
      const res3 = rightHandCircular3D(rPerp, theta, omega, alphaZ);

      return {
        mode: 'angular-3d' as const,
        leftControls: (
          <div className="space-y-3">
            <ParamControl
              id="cm3-rad"
              label="Radial Distance |r|"
              value={radius}
              min={1.5}
              max={4.5}
              step={0.1}
              unit="m"
              onChange={setRadius}
            />
            <ParamControl
              id="cm3-omega"
              label="Angular Velocity ω_z"
              value={omega}
              min={-4.0}
              max={4.0}
              step={0.2}
              unit="rad/s"
              onChange={setOmega}
            />
            <ParamControl
              id="cm3-alpha"
              label="Angular Accel α_z"
              value={alphaZ}
              min={-3.5}
              max={3.5}
              step={0.2}
              unit="rad/s²"
              onChange={setAlphaZ}
            />
            <ParamControl
              id="cm3-phi"
              label="Polar Angle φ from +z Axis"
              value={latitudeAngleDeg}
              min={15}
              max={90}
              step={5}
              unit="°"
              onChange={setLatitudeAngleDeg}
            />
          </div>
        ),
        presets: (
          <div className="space-y-1.5">
            <div className="text-xs font-medium text-slate-600">Right-Hand Rule Presets</div>
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => {
                  setOmega(2.5);
                  setAlphaZ(1.5);
                  setLatitudeAngleDeg(90);
                }}
                className="px-2.5 py-1 rounded-md border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-medium text-slate-700"
              >
                CCW (+k̂) Spin-Up
              </button>
              <button
                type="button"
                onClick={() => {
                  setOmega(-2.5);
                  setAlphaZ(1.0);
                  setLatitudeAngleDeg(90);
                }}
                className="px-2.5 py-1 rounded-md border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-medium text-slate-700"
              >
                CW (−k̂) Braking
              </button>
              <button
                type="button"
                onClick={() => {
                  setOmega(2.0);
                  setAlphaZ(0);
                  setLatitudeAngleDeg(30);
                }}
                className="px-2.5 py-1 rounded-md border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-medium text-slate-700"
              >
                Ex 4.2 (60° Lat)
              </button>
            </div>
          </div>
        ),
        rightCalculations: (
          <div className="space-y-2.5 text-xs">
            <div className="p-2.5 rounded-lg bg-violet-50/70 border border-violet-200 space-y-1">
              <div className="text-violet-900 font-semibold">Axial Vectors (Right-Hand Rule)</div>
              <MathBlock latex={`\\vec{\\omega} = ${formatNum(omega, 2)}\\hat{k}\\text{ rad/s}`} displayMode={false} />
              <div>
                <MathBlock latex={`\\vec{\\alpha} = ${formatNum(alphaZ, 2)}\\hat{k}\\text{ rad/s}^2`} displayMode={false} />
              </div>
              <div className="text-[11px] text-slate-600">
                Direction: {omega >= 0 ? '+z (Out / CCW)' : '−z (In / CW)'}
              </div>
            </div>

            <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 space-y-1">
              <div className="text-slate-600 font-medium">3D Cross Products</div>
              <MathBlock latex={`r_\\perp = r\\sin\\phi = ${formatNum(rPerp, 2)}\\text{ m}`} displayMode={false} />
              <div>
                <MathBlock
                  latex={`\\vec{v} = (${formatNum(res3.v3.x, 2)},\\, ${formatNum(res3.v3.y, 2)},\\, 0)`}
                  displayMode={false}
                />
              </div>
              <div>
                <MathBlock
                  latex={`|\\vec{v}| = \\omega r_\\perp = ${formatNum(Math.hypot(res3.v3.x, res3.v3.y), 2)}\\text{ m/s}`}
                  displayMode={false}
                />
              </div>
            </div>
          </div>
        ),
        quickCheckConfig: {
          title: simConfig.title,
          prompt: simConfig.quickCheck.prompt,
          options: simConfig.quickCheck.options,
          correctIndex: simConfig.quickCheck.correctIndex,
          explanation: simConfig.quickCheck.explanation,
        },
      };
    }

    // Mode 4: Central Orbits & Coriolis Spiral
    const spiral = spiralStateAtTime(spiralType, r0, radialRate, omega, tNow);
    const orbitLabel = orbitTypeFromEccentricity(eccentricity);

    return {
      mode: 'central-coriolis' as const,
      leftControls: (
        <div className="space-y-3">
          <div className="inline-flex w-full p-1 rounded-lg bg-slate-100" role="group" aria-label="Central motion sub-mode">
            <button
              type="button"
              onClick={() => setCentralSubMode('spiral')}
              className={`flex-1 py-1.5 rounded-md text-xs font-semibold transition-colors ${
                centralSubMode === 'spiral' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
              }`}
            >
              Spiral & Coriolis
            </button>
            <button
              type="button"
              onClick={() => setCentralSubMode('conic')}
              className={`flex-1 py-1.5 rounded-md text-xs font-semibold transition-colors ${
                centralSubMode === 'conic' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
              }`}
            >
              Orbits & Rutherford
            </button>
          </div>

          {centralSubMode === 'spiral' ? (
            <>
              <div className="flex gap-1.5">
                {(['linear', 'exponential'] as const).map((kind) => (
                  <button
                    key={kind}
                    type="button"
                    onClick={() => setSpiralType(kind)}
                    className={`flex-1 py-1 rounded-md border text-xs font-medium capitalize ${
                      spiralType === kind
                        ? 'border-blue-600 bg-blue-50 text-blue-700'
                        : 'border-slate-200 bg-white text-slate-600'
                    }`}
                  >
                    {kind} r(t)
                  </button>
                ))}
              </div>
              <ParamControl
                id="cmc-r0"
                label="Initial Radius r₀"
                value={r0}
                min={0.5}
                max={3.0}
                step={0.1}
                unit="m"
                onChange={setR0}
              />
              <ParamControl
                id="cmc-rate"
                label={spiralType === 'linear' ? 'Radial Speed v_r' : 'Growth Rate k'}
                value={radialRate}
                min={-0.6}
                max={1.2}
                step={0.05}
                unit={spiralType === 'linear' ? 'm/s' : 's⁻¹'}
                onChange={setRadialRate}
              />
              <ParamControl
                id="cmc-w"
                label="Angular Speed θ̇"
                value={omega}
                min={-4.0}
                max={4.0}
                step={0.1}
                unit="rad/s"
                onChange={setOmega}
              />
            </>
          ) : (
            <ParamControl
              id="cmc-ecc"
              label="Orbit Eccentricity e"
              value={eccentricity}
              min={0}
              max={2.4}
              step={0.05}
              onChange={setEccentricity}
            />
          )}

          <ParamControl
            id="cmc-tnow"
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
          <div className="text-xs font-medium text-slate-600">Quick Presets</div>
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => {
                setCentralSubMode('spiral');
                setSpiralType('exponential');
                setR0(0.8);
                setRadialRate(0.45);
                setOmega(2.2);
                setTNow(1.6);
              }}
              className="px-2.5 py-1 rounded-md border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-medium text-slate-700"
            >
              Ex 4.4 Exp. Spiral
            </button>
            <button
              type="button"
              onClick={() => {
                setCentralSubMode('conic');
                setEccentricity(1.6);
              }}
              className="px-2.5 py-1 rounded-md border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-medium text-slate-700"
            >
              Rutherford (e = 1.6)
            </button>
            <button
              type="button"
              onClick={() => {
                setCentralSubMode('conic');
                setEccentricity(0.6);
              }}
              className="px-2.5 py-1 rounded-md border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-medium text-slate-700"
            >
              Ellipse (e = 0.6)
            </button>
          </div>
        </div>
      ),
      rightCalculations:
        centralSubMode === 'spiral' ? (
          <div className="space-y-2.5 text-xs">
            <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 space-y-1">
              <div className="text-slate-500 font-medium">Polar State at t = {formatNum(tNow, 2)} s</div>
              <MathBlock latex={`r = ${formatNum(spiral.r, 2)}\\text{ m}`} displayMode={false} />
              <div>
                <MathBlock latex={`v_r = \\dot{r} = ${formatNum(spiral.vRadial, 2)}\\text{ m/s}`} displayMode={false} />
              </div>
              <div>
                <MathBlock latex={`v_\\theta = r\\dot{\\theta} = ${formatNum(spiral.vTheta, 2)}\\text{ m/s}`} displayMode={false} />
              </div>
            </div>

            <div className="p-2.5 rounded-lg bg-amber-50/80 border border-amber-200 space-y-1">
              <div className="text-amber-900 font-semibold">Coriolis & Radial Acceleration</div>
              <MathBlock
                latex={`a_r = \\ddot{r} - r\\dot{\\theta}^2 = ${formatNum(spiral.aRadialTotal, 2)}\\text{ m/s}^2`}
                displayMode={false}
              />
              <div>
                <MathBlock
                  latex={`a_{\\text{Cor}} = 2\\dot{r}\\dot{\\theta} = ${formatNum(spiral.coriolisTerm, 2)}\\text{ m/s}^2`}
                  displayMode={false}
                />
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-2.5 text-xs">
            <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 space-y-1">
              <div className="text-slate-500 font-medium">Conic Classification</div>
              <div className="font-bold text-slate-900 text-sm">{orbitLabel}</div>
              <MathBlock latex={`e = ${formatNum(eccentricity, 2)}`} displayMode={false} />
              <div className="text-[11px] text-slate-600 leading-relaxed pt-1">
                {eccentricity > 1
                  ? 'Repulsive 1/r² Coulomb force (F_r > 0) deflects particles along an open hyperbola.'
                  : eccentricity === 1
                    ? 'Escape threshold (E = 0): particle follows a parabola.'
                    : 'Bound orbit (E < 0) under attractive central force F_r = m a_r < 0.'}
              </div>
            </div>
          </div>
        ),
      quickCheckConfig: {
        title: simConfig.title,
        prompt: simConfig.quickCheck.prompt,
        options: simConfig.quickCheck.options,
        correctIndex: simConfig.quickCheck.correctIndex,
        explanation: simConfig.quickCheck.explanation,
      },
    };
  };

  const rendered = renderByMode();

  return (
    <SimulationWorkspace
      config={simConfig}
      allSimulations={sims4}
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
      supportsResultantToggle
      supportsComponentsToggle
      leftControls={
        <div className="space-y-4">
          {rendered.leftControls}
          <div className="pt-2 border-t border-slate-100">{rendered.presets}</div>
        </div>
      }
      centerCanvas={
        <CircularMotionCanvas
          mode={rendered.mode}
          tNow={tNow}
          radius={radius}
          omega={omega}
          deltaT={deltaT}
          omega0={omega0}
          alpha0={alpha0}
          gamma={gamma}
          tMax={tMaxIntegral}
          alphaZ={alphaZ}
          latitudeAngleDeg={latitudeAngleDeg}
          centralSubMode={centralSubMode}
          spiralType={spiralType}
          r0={r0}
          radialRate={radialRate}
          eccentricity={eccentricity}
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
