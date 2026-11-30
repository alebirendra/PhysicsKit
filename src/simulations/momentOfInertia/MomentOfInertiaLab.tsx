import { useEffect, useState } from 'react';
import { SIMULATIONS, getSimulationById } from '../../content/registry';
import type { SimulationId } from '../../types/physics';
import {
  compositeBodyInertia,
  discreteInertiaAndGyration,
  diskIntegralApproximation,
  inertiaTensorAndPrincipal,
  parallelAxisInertia,
  perpendicularAxisInertia,
  rodIntegralApproximation,
  standardShapeInertia,
  type StandardInertiaShape,
} from '../../services/physics/momentOfInertiaMath';
import { formatNum } from '../../services/physics/vectorMath';
import { MathBlock } from '../../components/equations/MathText';
import { ParamControl } from '../../components/simulation/ParamControl';
import {
  type DisplayOptionsState,
  SimulationWorkspace,
} from '../../components/simulation/SimulationWorkspace';
import { MomentOfInertiaCanvas, type MomentOfInertiaCanvasMode } from './MomentOfInertiaCanvas';

interface MomentOfInertiaLabProps {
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

export function MomentOfInertiaLab({
  activeSimId,
  onChangeSimId,
  onNavigateTopicTitle,
}: MomentOfInertiaLabProps) {
  const sims11 = SIMULATIONS.filter((s) => s.chapterId === 'moment-of-inertia');
  const simConfig =
    sims11.find((s) => s.id === activeSimId) ??
    getSimulationById('inertia-discrete-continuous') ??
    sims11[0];

  const [displayOptions, setDisplayOptions] = useState<DisplayOptionsState>(DEFAULT_DISPLAY);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [tNow, setTNow] = useState(1.2);

  // Mode 1: Discrete & Gyration vs. Continuous Riemann Integrals
  const [discSubMode, setDiscSubMode] = useState<'discrete-gyration' | 'continuous-riemann'>('discrete-gyration');
  const [contShape, setContShape] = useState<'rod' | 'disk'>('rod');
  const [mass1, setMass1] = useState(2.0);
  const [r1, setR1] = useState(1.2);
  const [mass2, setMass2] = useState(4.0);
  const [r2, setR2] = useState(0.8);
  const [axisShiftX, setAxisShiftX] = useState(0.0);
  const [contMass, setContMass] = useState(3.0);
  const [contSpan, setContSpan] = useState(2.0);
  const [rodAxisFrac, setRodAxisFrac] = useState(0.5);
  const [nBins, setNBins] = useState(16);

  // Mode 2: Parallel/Perpendicular Theorems & Shape Race
  const [theoremSubMode, setTheoremSubMode] = useState<'parallel-perp' | 'shape-library'>('parallel-perp');
  const [parShape, setParShape] = useState<'disk-axis' | 'rod-center' | 'solid-sphere' | 'ring-axis'>('disk-axis');
  const [parMass, setParMass] = useState(4.0);
  const [parRadius, setParRadius] = useState(1.0);
  const [parOffsetD, setParOffsetD] = useState(0.8);
  const [laminaA, setLaminaA] = useState(1.6);
  const [laminaB, setLaminaB] = useState(1.0);
  const [selectedShape, setSelectedShape] = useState<StandardInertiaShape>('solid-sphere');
  const [raceInclineDeg, setRaceInclineDeg] = useState(25);

  // Mode 3: Composite Bodies & Cutouts
  const [compPreset, setCompPreset] = useState<'plate-hole' | 'barbell' | 't-beam'>('plate-hole');
  const [compMainMass, setCompMainMass] = useState(8.0);
  const [compMainSize, setCompMainSize] = useState(1.5);
  const [holeRadiusRatio, setHoleRadiusRatio] = useState(0.45);
  const [holeOffsetRatio, setHoleOffsetRatio] = useState(0.45);
  const [barEndMass, setBarEndMass] = useState(1.5);

  // Mode 4: Products of Inertia & Inertia Tensor
  const [weightMass, setWeightMass] = useState(2.0);
  const [weightX, setWeightX] = useState(1.0);
  const [weightY, setWeightY] = useState(0.6);
  const [weightZ, setWeightZ] = useState(0.9);
  const [balancedPair, setBalancedPair] = useState(false);
  const [omegaZ, setOmegaZ] = useState(6.0);

  useEffect(() => {
    setIsPlaying(false);
    setTNow(1.2);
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
    setTNow(1.2);
    if (simConfig.id === 'inertia-discrete-continuous') {
      setDiscSubMode('discrete-gyration');
      setContShape('rod');
      setMass1(2.0);
      setR1(1.2);
      setMass2(4.0);
      setR2(0.8);
      setAxisShiftX(0.0);
      setContMass(3.0);
      setContSpan(2.0);
      setRodAxisFrac(0.5);
      setNBins(16);
    } else if (simConfig.id === 'inertia-theorems-shapes') {
      setTheoremSubMode('parallel-perp');
      setParShape('disk-axis');
      setParMass(4.0);
      setParRadius(1.0);
      setParOffsetD(0.8);
      setLaminaA(1.6);
      setLaminaB(1.0);
      setSelectedShape('solid-sphere');
      setRaceInclineDeg(25);
    } else if (simConfig.id === 'inertia-composite-bodies') {
      setCompPreset('plate-hole');
      setCompMainMass(8.0);
      setCompMainSize(1.5);
      setHoleRadiusRatio(0.45);
      setHoleOffsetRatio(0.45);
      setBarEndMass(1.5);
    } else {
      setWeightMass(2.0);
      setWeightX(1.0);
      setWeightY(0.6);
      setWeightZ(0.9);
      setBalancedPair(false);
      setOmegaZ(6.0);
    }
  };

  // Live computations for right readout panel
  const discRes = discreteInertiaAndGyration(
    [
      { m: mass1, x: -r1, y: 0 },
      { m: mass2, x: r2, y: 0 },
    ],
    axisShiftX,
    0,
  );
  const rodRes = rodIntegralApproximation(contMass, contSpan, rodAxisFrac, nBins);
  const diskRes = diskIntegralApproximation(contMass, contSpan, nBins);

  const parBase = standardShapeInertia(parShape, parMass, parRadius, 0, parOffsetD);
  const steiner = parallelAxisInertia(parBase.iCm, parMass, parOffsetD);
  const perpPlate = perpendicularAxisInertia(
    (1 / 12) * parMass * laminaB * laminaB,
    (1 / 12) * parMass * laminaA * laminaA,
  );
  const raceStats = standardShapeInertia(selectedShape, parMass, parRadius, 0.5 * parRadius, 0);

  let compParts = [];
  if (compPreset === 'plate-hole') {
    const R = compMainSize;
    const rH = R * holeRadiusRatio;
    const dH = R * holeOffsetRatio;
    const mH = compMainMass * holeRadiusRatio * holeRadiusRatio;
    compParts = [
      { label: 'Full Disk', mass: compMainMass, xCm: 0, yCm: 0, iCm: 0.5 * compMainMass * R * R },
      { label: 'Hole', mass: -mH, xCm: dH, yCm: 0, iCm: -0.5 * mH * rH * rH },
    ];
  } else if (compPreset === 'barbell') {
    const L = compMainSize * 1.4;
    const rSph = 0.22;
    const iSph = 0.4 * barEndMass * rSph * rSph;
    compParts = [
      { label: 'Rod', mass: compMainMass, xCm: 0, yCm: 0, iCm: (1 / 12) * compMainMass * L * L },
      { label: 'Left Sphere', mass: barEndMass, xCm: -L / 2, yCm: 0, iCm: iSph },
      { label: 'Right Sphere', mass: barEndMass, xCm: L / 2, yCm: 0, iCm: iSph },
    ];
  } else {
    const wStem = 0.3;
    const hStem = compMainSize;
    const wCap = compMainSize * 1.3;
    const hCap = 0.28;
    const mStem = compMainMass * 0.55;
    const mCap = compMainMass * 0.45;
    compParts = [
      { label: 'Web', mass: mStem, xCm: 0, yCm: -hCap / 2, iCm: (1 / 12) * mStem * (wStem * wStem + hStem * hStem) },
      { label: 'Flange', mass: mCap, xCm: 0, yCm: hStem / 2, iCm: (1 / 12) * mCap * (wCap * wCap + hCap * hCap) },
    ];
  }
  const compRes = compositeBodyInertia(compParts);

  const weights3D = [
    { m: weightMass, x: weightX, y: weightY, z: weightZ },
    { m: weightMass, x: -weightX, y: -weightY, z: -weightZ },
  ];
  if (balancedPair) {
    weights3D.push(
      { m: weightMass, x: -weightX, y: -weightY, z: weightZ },
      { m: weightMass, x: weightX, y: weightY, z: -weightZ },
    );
  }
  const tensorRes = inertiaTensorAndPrincipal(weights3D, { x: 0, y: 0, z: omegaZ });

  const controls = (
    <div className="space-y-4">
      {simConfig.id === 'inertia-discrete-continuous' && (
        <>
          <div className="grid grid-cols-2 gap-1 p-1 bg-slate-100 rounded-lg" role="group" aria-label="Discrete or continuous mode">
            <button
              type="button"
              onClick={() => setDiscSubMode('discrete-gyration')}
              className={`py-1.5 rounded-md text-xs font-semibold transition-colors ${
                discSubMode === 'discrete-gyration' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
              }`}
            >
              Discrete &amp; k
            </button>
            <button
              type="button"
              onClick={() => setDiscSubMode('continuous-riemann')}
              className={`py-1.5 rounded-md text-xs font-semibold transition-colors ${
                discSubMode === 'continuous-riemann' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
              }`}
            >
              Integral Slices
            </button>
          </div>

          {discSubMode === 'discrete-gyration' ? (
            <>
              <ParamControl
                id="moi-m1"
                label="Left Mass m₁"
                value={mass1}
                min={0.5}
                max={8.0}
                step={0.5}
                unit="kg"
                accentColor="#2563EB"
                onChange={setMass1}
              />
              <ParamControl
                id="moi-r1"
                label="Left Distance |x₁|"
                value={r1}
                min={0.2}
                max={2.4}
                step={0.1}
                unit="m"
                accentColor="#2563EB"
                onChange={setR1}
              />
              <ParamControl
                id="moi-m2"
                label="Right Mass m₂"
                value={mass2}
                min={0.5}
                max={8.0}
                step={0.5}
                unit="kg"
                accentColor="#059669"
                onChange={setMass2}
              />
              <ParamControl
                id="moi-r2"
                label="Right Distance |x₂|"
                value={r2}
                min={0.2}
                max={2.4}
                step={0.1}
                unit="m"
                accentColor="#059669"
                onChange={setR2}
              />
              <ParamControl
                id="moi-axis"
                label="Pivot Axis x_axis"
                value={axisShiftX}
                min={-1.8}
                max={1.8}
                step={0.1}
                unit="m"
                accentColor="#DC2626"
                onChange={setAxisShiftX}
              />
            </>
          ) : (
            <>
              <div className="grid grid-cols-2 gap-1 p-1 bg-slate-100 rounded-lg" role="group" aria-label="Continuous shape">
                <button
                  type="button"
                  onClick={() => setContShape('rod')}
                  className={`py-1 rounded-md text-xs font-semibold ${
                    contShape === 'rod' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
                  }`}
                >
                  Uniform Rod
                </button>
                <button
                  type="button"
                  onClick={() => setContShape('disk')}
                  className={`py-1 rounded-md text-xs font-semibold ${
                    contShape === 'disk' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
                  }`}
                >
                  Solid Disk
                </button>
              </div>
              <ParamControl
                id="moi-cmass"
                label="Total Mass M"
                value={contMass}
                min={1.0}
                max={10.0}
                step={0.5}
                unit="kg"
                accentColor="#2563EB"
                onChange={setContMass}
              />
              <ParamControl
                id="moi-cspan"
                label={contShape === 'rod' ? 'Rod Length L' : 'Disk Radius R'}
                value={contSpan}
                min={0.5}
                max={3.5}
                step={0.1}
                unit="m"
                accentColor="#2563EB"
                onChange={setContSpan}
              />
              {contShape === 'rod' && (
                <ParamControl
                  id="moi-rod-u"
                  label="Pivot Fraction u"
                  value={rodAxisFrac}
                  min={0.0}
                  max={1.0}
                  step={0.05}
                  unit="L"
                  accentColor="#DC2626"
                  onChange={setRodAxisFrac}
                />
              )}
              <ParamControl
                id="moi-nbins"
                label="Riemann Slices N"
                value={nBins}
                min={4}
                max={60}
                step={2}
                unit=""
                accentColor="#D97706"
                onChange={setNBins}
              />
            </>
          )}
        </>
      )}

      {simConfig.id === 'inertia-theorems-shapes' && (
        <>
          <div className="grid grid-cols-2 gap-1 p-1 bg-slate-100 rounded-lg" role="group" aria-label="Theorems or shape race">
            <button
              type="button"
              onClick={() => setTheoremSubMode('parallel-perp')}
              className={`py-1.5 rounded-md text-xs font-semibold transition-colors ${
                theoremSubMode === 'parallel-perp' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
              }`}
            >
              Parallel &amp; Perp
            </button>
            <button
              type="button"
              onClick={() => setTheoremSubMode('shape-library')}
              className={`py-1.5 rounded-md text-xs font-semibold transition-colors ${
                theoremSubMode === 'shape-library' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
              }`}
            >
              Shape Race
            </button>
          </div>

          {theoremSubMode === 'parallel-perp' ? (
            <>
              <div className="grid grid-cols-2 gap-1 p-1 bg-slate-100 rounded-lg" role="group" aria-label="Parallel axis base shape">
                {(
                  [
                    { id: 'disk-axis', label: 'Disk' },
                    { id: 'rod-center', label: 'Rod' },
                    { id: 'solid-sphere', label: 'Sphere' },
                    { id: 'ring-axis', label: 'Ring' },
                  ] as const
                ).map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setParShape(s.id)}
                    className={`py-1 rounded-md text-xs font-semibold ${
                      parShape === s.id ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
              <ParamControl
                id="moi-pmass"
                label="Body Mass M"
                value={parMass}
                min={1.0}
                max={10.0}
                step={0.5}
                unit="kg"
                accentColor="#2563EB"
                onChange={setParMass}
              />
              <ParamControl
                id="moi-prad"
                label={parShape === 'rod-center' ? 'Rod Length L' : 'Radius R'}
                value={parRadius}
                min={0.4}
                max={2.0}
                step={0.1}
                unit="m"
                accentColor="#2563EB"
                onChange={setParRadius}
              />
              <ParamControl
                id="moi-pd"
                label="Parallel Offset d"
                value={parOffsetD}
                min={0.0}
                max={2.0}
                step={0.05}
                unit="m"
                accentColor="#DC2626"
                onChange={setParOffsetD}
              />
              <ParamControl
                id="moi-lama"
                label="Lamina Width a"
                value={laminaA}
                min={0.4}
                max={2.4}
                step={0.1}
                unit="m"
                accentColor="#059669"
                onChange={setLaminaA}
              />
              <ParamControl
                id="moi-lamb"
                label="Lamina Height b"
                value={laminaB}
                min={0.4}
                max={2.4}
                step={0.1}
                unit="m"
                accentColor="#059669"
                onChange={setLaminaB}
              />
            </>
          ) : (
            <>
              <ParamControl
                id="moi-race-t"
                label="Race Time t"
                value={tNow}
                min={0}
                max={3.5}
                step={0.05}
                unit="s"
                accentColor="#0F172A"
                onChange={setTNow}
              />
              <ParamControl
                id="moi-race-ang"
                label="Ramp Angle θ"
                value={raceInclineDeg}
                min={10}
                max={45}
                step={1}
                unit="°"
                accentColor="#2563EB"
                onChange={setRaceInclineDeg}
              />
              <div className="space-y-1">
                <label htmlFor="moi-shape-select" className="block text-xs font-semibold text-slate-600">
                  Inspect Shape Formula
                </label>
                <select
                  id="moi-shape-select"
                  value={selectedShape}
                  onChange={(e) => setSelectedShape(e.target.value as StandardInertiaShape)}
                  className="w-full h-9 px-2.5 rounded-lg border border-slate-300 bg-white text-xs font-medium text-slate-800"
                >
                  <option value="solid-sphere">Solid Sphere (2/5 MR²)</option>
                  <option value="disk-axis">Solid Disk / Cylinder (1/2 MR²)</option>
                  <option value="spherical-shell">Spherical Shell (2/3 MR²)</option>
                  <option value="ring-axis">Thin Ring / Hoop (MR²)</option>
                  <option value="annular-cylinder">Annular Cylinder ½M(R₁²+R₂²)</option>
                  <option value="solid-cylinder-perp-cm">Cylinder Transverse Axis</option>
                </select>
              </div>
            </>
          )}
        </>
      )}

      {simConfig.id === 'inertia-composite-bodies' && (
        <>
          <div className="grid grid-cols-3 gap-1 p-1 bg-slate-100 rounded-lg" role="group" aria-label="Composite assembly preset">
            {(
              [
                { id: 'plate-hole', label: 'Cutout' },
                { id: 'barbell', label: 'Barbell' },
                { id: 't-beam', label: 'T-Beam' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setCompPreset(opt.id)}
                className={`py-1.5 rounded-md text-xs font-semibold transition-colors ${
                  compPreset === opt.id ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <ParamControl
            id="moi-c-mass"
            label="Primary Body Mass"
            value={compMainMass}
            min={2.0}
            max={16.0}
            step={0.5}
            unit="kg"
            accentColor="#2563EB"
            onChange={setCompMainMass}
          />
          <ParamControl
            id="moi-c-size"
            label={compPreset === 'plate-hole' ? 'Outer Disk Radius R' : 'Primary Length'}
            value={compMainSize}
            min={0.8}
            max={2.2}
            step={0.1}
            unit="m"
            accentColor="#2563EB"
            onChange={setCompMainSize}
          />

          {compPreset === 'plate-hole' && (
            <>
              <ParamControl
                id="moi-hole-r"
                label="Hole Radius Ratio r/R"
                value={holeRadiusRatio}
                min={0.15}
                max={0.55}
                step={0.05}
                unit=""
                accentColor="#DC2626"
                onChange={setHoleRadiusRatio}
              />
              <ParamControl
                id="moi-hole-d"
                label="Hole Offset d/R"
                value={holeOffsetRatio}
                min={0.0}
                max={0.55}
                step={0.05}
                unit=""
                accentColor="#DC2626"
                onChange={setHoleOffsetRatio}
              />
            </>
          )}

          {compPreset === 'barbell' && (
            <ParamControl
              id="moi-bar-m"
              label="Each End Sphere Mass"
              value={barEndMass}
              min={0.5}
              max={6.0}
              step={0.5}
              unit="kg"
              accentColor="#059669"
              onChange={setBarEndMass}
            />
          )}
        </>
      )}

      {simConfig.id === 'inertia-products-tensor' && (
        <>
          <div className="grid grid-cols-2 gap-1 p-1 bg-slate-100 rounded-lg" role="group" aria-label="Dynamic balance state">
            <button
              type="button"
              onClick={() => setBalancedPair(false)}
              className={`py-1.5 rounded-md text-xs font-semibold transition-colors ${
                !balancedPair ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
              }`}
            >
              Skewed Pair (Wobble)
            </button>
            <button
              type="button"
              onClick={() => setBalancedPair(true)}
              className={`py-1.5 rounded-md text-xs font-semibold transition-colors ${
                balancedPair ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
              }`}
            >
              4-Mass Balanced
            </button>
          </div>

          <ParamControl
            id="moi-w-mass"
            label="Counterweight Mass m"
            value={weightMass}
            min={0.5}
            max={5.0}
            step={0.5}
            unit="kg"
            accentColor="#DC2626"
            onChange={setWeightMass}
          />
          <ParamControl
            id="moi-w-x"
            label="x-Offset"
            value={weightX}
            min={0.2}
            max={1.6}
            step={0.1}
            unit="m"
            accentColor="#2563EB"
            onChange={setWeightX}
          />
          <ParamControl
            id="moi-w-y"
            label="y-Offset"
            value={weightY}
            min={-1.4}
            max={1.4}
            step={0.1}
            unit="m"
            accentColor="#2563EB"
            onChange={setWeightY}
          />
          <ParamControl
            id="moi-w-z"
            label="Axial Height z"
            value={weightZ}
            min={-1.2}
            max={1.2}
            step={0.1}
            unit="m"
            accentColor="#D97706"
            onChange={setWeightZ}
          />
          <ParamControl
            id="moi-w-omega"
            label="Shaft Spin ω_z"
            value={omegaZ}
            min={1.0}
            max={12.0}
            step={0.5}
            unit="rad/s"
            accentColor="#059669"
            onChange={setOmegaZ}
          />
        </>
      )}
    </div>
  );

  const liveReadouts = (
    <div className="space-y-2.5 text-sm">
      {simConfig.id === 'inertia-discrete-continuous' && (
        <>
          {discSubMode === 'discrete-gyration' ? (
            <>
              <div className="p-3 rounded-lg bg-blue-50 border border-blue-200 space-y-1">
                <div className="text-xs font-semibold text-blue-700">Discrete Moment of Inertia</div>
                <MathBlock
                  latex={`I = \\sum m_i r_i^2 = ${formatNum(discRes.inertia, 2)}\\text{ kg}\\cdot\\text{m}^2`}
                  displayMode={false}
                />
              </div>
              <div className="p-3 rounded-lg bg-amber-50 border border-amber-200 space-y-1">
                <div className="text-xs font-semibold text-amber-800">Radius of Gyration</div>
                <MathBlock
                  latex={`k = \\sqrt{\\frac{I}{M}} = ${formatNum(discRes.radiusOfGyration, 2)}\\text{ m}`}
                  displayMode={false}
                />
              </div>
            </>
          ) : (
            <>
              <div className="p-3 rounded-lg bg-blue-50 border border-blue-200 space-y-1">
                <div className="text-xs font-semibold text-blue-700">Exact vs. Riemann Integral</div>
                <MathBlock
                  latex={`I_{\\text{exact}} = ${formatNum(contShape === 'rod' ? rodRes.exactI : diskRes.exactI, 3)}\\text{ kg}\\cdot\\text{m}^2`}
                  displayMode={false}
                />
                <div className="pt-0.5">
                  <MathBlock
                    latex={`I_N = ${formatNum(contShape === 'rod' ? rodRes.riemannI : diskRes.riemannI, 3)}\\text{ kg}\\cdot\\text{m}^2`}
                    displayMode={false}
                  />
                </div>
              </div>
              <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200 space-y-1">
                <div className="text-xs font-semibold text-emerald-700">Radius of Gyration</div>
                <MathBlock
                  latex={`k = ${formatNum(
                    contShape === 'rod' ? rodRes.radiusOfGyration : Math.sqrt(diskRes.exactI / contMass),
                    2,
                  )}\\text{ m}`}
                  displayMode={false}
                />
              </div>
            </>
          )}
        </>
      )}

      {simConfig.id === 'inertia-theorems-shapes' && (
        <>
          {theoremSubMode === 'parallel-perp' ? (
            <>
              <div className="p-3 rounded-lg bg-blue-50 border border-blue-200 space-y-1">
                <div className="text-xs font-semibold text-blue-700">Parallel-Axis Theorem</div>
                <MathBlock
                  latex={`I_{\\text{CM}} = ${formatNum(parBase.iCm, 2)}, \\; Md^2 = ${formatNum(steiner.shiftTerm, 2)}`}
                  displayMode={false}
                />
                <div className="pt-0.5">
                  <MathBlock
                    latex={`I = ${formatNum(steiner.iParallel, 2)}\\text{ kg}\\cdot\\text{m}^2 \\; (${formatNum(steiner.ratioToCm, 2)}\\times I_{\\text{CM}})`}
                    displayMode={false}
                  />
                </div>
              </div>
              <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200 space-y-1">
                <div className="text-xs font-semibold text-emerald-700">Perpendicular-Axis Lamina</div>
                <MathBlock
                  latex={`I_z = I_x + I_y = ${formatNum(perpPlate.iz, 3)}\\text{ kg}\\cdot\\text{m}^2`}
                  displayMode={false}
                />
              </div>
            </>
          ) : (
            <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200 space-y-1">
              <div className="text-xs font-semibold text-emerald-700">Selected Shape Metrics</div>
              <MathBlock
                latex={`c = \\frac{I_{\\text{CM}}}{MR^2} = ${formatNum(raceStats.shapeFactor, 3)}`}
                displayMode={false}
              />
              <div className="pt-0.5">
                <MathBlock
                  latex={`I_{\\text{CM}} = ${formatNum(raceStats.iCm, 2)}\\text{ kg}\\cdot\\text{m}^2, \\; k = ${formatNum(raceStats.radiusOfGyrationCm, 2)}\\text{ m}`}
                  displayMode={false}
                />
              </div>
            </div>
          )}
        </>
      )}

      {simConfig.id === 'inertia-composite-bodies' && (
        <>
          <div className="p-3 rounded-lg bg-blue-50 border border-blue-200 space-y-1">
            <div className="text-xs font-semibold text-blue-700">Composite Rotational Inertia</div>
            <MathBlock
              latex={`I_O = ${formatNum(compRes.iOrigin, 3)}\\text{ kg}\\cdot\\text{m}^2`}
              displayMode={false}
            />
            <div className="pt-0.5">
              <MathBlock
                latex={`I_{\\text{CM,sys}} = ${formatNum(compRes.iCmSys, 3)}\\text{ kg}\\cdot\\text{m}^2`}
                displayMode={false}
              />
            </div>
          </div>
          <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200 space-y-1">
            <div className="text-xs font-semibold text-emerald-700">Net Mass &amp; Shifted CM</div>
            <MathBlock
              latex={`M_{\\text{net}} = ${formatNum(compRes.totalMass, 2)}\\text{ kg}, \\; k_{\\text{CM}} = ${formatNum(compRes.radiusOfGyrationCm, 2)}\\text{ m}`}
              displayMode={false}
            />
          </div>
        </>
      )}

      {simConfig.id === 'inertia-products-tensor' && (
        <>
          <div className="p-3 rounded-lg bg-amber-50 border border-amber-200 space-y-1">
            <div className="text-xs font-semibold text-amber-800">Off-Diagonal Products</div>
            <MathBlock
              latex={`I_{xy} = ${formatNum(tensorRes.ixy, 2)}, \\; I_{xz} = ${formatNum(tensorRes.ixz, 2)}`}
              displayMode={false}
            />
          </div>
          <div className="p-3 rounded-lg bg-blue-50 border border-blue-200 space-y-1">
            <div className="text-xs font-semibold text-blue-700">3D Tensor Output</div>
            <MathBlock
              latex={`\\angle(\\vec{L}, \\vec{\\omega}) = ${formatNum(tensorRes.misalignmentDeg, 1)}^\\circ, \\; K = ${formatNum(tensorRes.kineticEnergy, 1)}\\text{ J}`}
              displayMode={false}
            />
          </div>
        </>
      )}
    </div>
  );

  const animEnabled =
    (simConfig.id === 'inertia-discrete-continuous' && discSubMode === 'discrete-gyration') ||
    (simConfig.id === 'inertia-theorems-shapes' && theoremSubMode === 'shape-library') ||
    simConfig.id === 'inertia-products-tensor';

  return (
    <SimulationWorkspace
      config={simConfig}
      allSimulations={sims11}
      onSelectSimulation={onChangeSimId}
      onReset={handleReset}
      displayOptions={displayOptions}
      onChangeDisplayOptions={setDisplayOptions}
      supportsAnimation={animEnabled}
      isPlaying={isPlaying}
      onTogglePlay={() => setIsPlaying((p) => !p)}
      animationSpeed={speed}
      onChangeAnimationSpeed={setSpeed}
      supportsZoom
      supportsResultantToggle={false}
      supportsComponentsToggle={simConfig.id === 'inertia-products-tensor'}
      leftControls={controls}
      centerCanvas={
        <MomentOfInertiaCanvas
          mode={simConfig.id as MomentOfInertiaCanvasMode}
          tNow={tNow}
          discSubMode={discSubMode}
          contShape={contShape}
          mass1={mass1}
          r1={r1}
          mass2={mass2}
          r2={r2}
          axisShiftX={axisShiftX}
          contMass={contMass}
          contSpan={contSpan}
          rodAxisFrac={rodAxisFrac}
          nBins={nBins}
          theoremSubMode={theoremSubMode}
          parShape={parShape}
          parMass={parMass}
          parRadius={parRadius}
          parOffsetD={parOffsetD}
          laminaA={laminaA}
          laminaB={laminaB}
          selectedShape={selectedShape}
          raceInclineDeg={raceInclineDeg}
          compPreset={compPreset}
          compMainMass={compMainMass}
          compMainSize={compMainSize}
          holeRadiusRatio={holeRadiusRatio}
          holeOffsetRatio={holeOffsetRatio}
          barEndMass={barEndMass}
          weightMass={weightMass}
          weightX={weightX}
          weightY={weightY}
          weightZ={weightZ}
          balancedPair={balancedPair}
          omegaZ={omegaZ}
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
