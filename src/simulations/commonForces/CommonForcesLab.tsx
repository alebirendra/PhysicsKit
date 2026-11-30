import { useEffect, useState } from 'react';
import { SIMULATIONS, getSimulationById } from '../../content/registry';
import type { SimulationId } from '../../types/physics';
import {
  atwoodMachine,
  curvedSurfaceDynamics,
  frictionForceAnalysis,
  halfAtwoodConnectedBodies,
  hangingTwoAngleTension,
  hookesLawForce,
  linearDragStep,
  pulleyMechanicalAdvantage,
  quadraticDragStep,
  universalGravitation,
} from '../../services/physics/commonForcesMath';
import { formatNum } from '../../services/physics/vectorMath';
import { MathBlock } from '../../components/equations/MathText';
import { ParamControl } from '../../components/simulation/ParamControl';
import {
  type DisplayOptionsState,
  SimulationWorkspace,
} from '../../components/simulation/SimulationWorkspace';
import { CommonForcesCanvas } from './CommonForcesCanvas';

interface CommonForcesLabProps {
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

export function CommonForcesLab({
  activeSimId,
  onChangeSimId,
  onNavigateTopicTitle,
}: CommonForcesLabProps) {
  const sims6 = SIMULATIONS.filter((s) => s.chapterId === 'common-forces');
  const simConfig =
    sims6.find((s) => s.id === activeSimId) ??
    getSimulationById('forces-gravity-tension') ??
    sims6[0];

  const [displayOptions, setDisplayOptions] = useState<DisplayOptionsState>(DEFAULT_DISPLAY);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [tNow, setTNow] = useState(1.2);

  // Mode 1: Gravity & Tension
  const [gravSubMode, setGravSubMode] = useState<'gravity' | 'tension'>('tension');
  const [gravM1Kg, setGravM1Kg] = useState(5.0);
  const [gravM2Kg, setGravM2Kg] = useState(3.0);
  const [gravDistM, setGravDistM] = useState(4.0);
  const [cableMassKg, setCableMassKg] = useState(20);
  const [cableAlphaDeg, setCableAlphaDeg] = useState(30);
  const [cableBetaDeg, setCableBetaDeg] = useState(60);

  // Mode 2: Spring & Friction
  const [springFricSubMode, setSpringFricSubMode] = useState<'spring' | 'friction'>('spring');
  const [springK, setSpringK] = useState(120);
  const [springMassKg, setSpringMassKg] = useState(2.0);
  const [springAmpM, setSpringAmpM] = useState(0.35);
  const [fricMassKg, setFricMassKg] = useState(10);
  const [fricPullN, setFricPullN] = useState(42);
  const [fricMuS, setFricMuS] = useState(0.5);
  const [fricMuK, setFricMuK] = useState(0.3);
  const [fricMuR, setFricMuR] = useState(0.02);
  const [fricKind, setFricKind] = useState<'sliding' | 'rolling'>('sliding');

  // Mode 3: Drag & Terminal Velocity
  const [dragLawMode, setDragLawMode] = useState<'both' | 'linear' | 'quadratic'>('both');
  const [dragMassKg, setDragMassKg] = useState(4.0);
  const [dragLinearB, setDragLinearB] = useState(2.0);
  const [dragQuadC, setDragQuadC] = useState(0.12);

  // Mode 4: Atwood, Connected Incline, Pulleys & Curved Surfaces
  const [mechSubMode, setMechSubMode] = useState<'atwood' | 'connected' | 'pulley' | 'curved'>('atwood');
  const [atwoodM1Kg, setAtwoodM1Kg] = useState(4.0);
  const [atwoodM2Kg, setAtwoodM2Kg] = useState(6.0);
  const [inclineDeg, setInclineDeg] = useState(30);
  const [inclineMuK, setInclineMuK] = useState(0.2);
  const [pulleyStrands, setPulleyStrands] = useState(4);
  const [pulleyLoadKg, setPulleyLoadKg] = useState(120);
  const [pulleyEff, setPulleyEff] = useState(0.85);
  const [curvedGeom, setCurvedGeom] = useState<'hill-crest' | 'valley-dip' | 'banked-curve'>('hill-crest');
  const [curvedSpeedMs, setCurvedSpeedMs] = useState(14);
  const [curvedRadiusM, setCurvedRadiusM] = useState(30);
  const [curvedMassKg, setCurvedMassKg] = useState(1000);
  const [curvedBankDeg, setCurvedBankDeg] = useState(25);

  const activeTMax =
    simConfig.id === 'forces-drag-terminal'
      ? 10.0
      : simConfig.id === 'forces-spring-friction'
        ? 4.0
        : 3.0;

  useEffect(() => {
    setIsPlaying(false);
    if (simConfig.id === 'forces-drag-terminal') {
      setTNow(2.6);
    } else if (simConfig.id === 'forces-spring-friction') {
      setTNow(0.8);
    } else if (simConfig.id === 'forces-pulley-curved') {
      setTNow(1.0);
    } else {
      setTNow(1.0);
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
    if (simConfig.id === 'forces-gravity-tension') {
      setGravSubMode('tension');
      setGravM1Kg(5.0);
      setGravM2Kg(3.0);
      setGravDistM(4.0);
      setCableMassKg(20);
      setCableAlphaDeg(30);
      setCableBetaDeg(60);
      setTNow(1.0);
    } else if (simConfig.id === 'forces-spring-friction') {
      setSpringFricSubMode('spring');
      setSpringK(120);
      setSpringMassKg(2.0);
      setSpringAmpM(0.35);
      setFricMassKg(10);
      setFricPullN(42);
      setFricMuS(0.5);
      setFricMuK(0.3);
      setFricMuR(0.02);
      setFricKind('sliding');
      setTNow(0.8);
    } else if (simConfig.id === 'forces-drag-terminal') {
      setDragLawMode('both');
      setDragMassKg(4.0);
      setDragLinearB(2.0);
      setDragQuadC(0.12);
      setTNow(2.6);
    } else {
      setMechSubMode('atwood');
      setAtwoodM1Kg(4.0);
      setAtwoodM2Kg(6.0);
      setInclineDeg(30);
      setInclineMuK(0.2);
      setPulleyStrands(4);
      setPulleyLoadKg(120);
      setPulleyEff(0.85);
      setCurvedGeom('hill-crest');
      setCurvedSpeedMs(14);
      setCurvedRadiusM(30);
      setCurvedMassKg(1000);
      setCurvedBankDeg(25);
      setTNow(1.0);
    }
  };

  const renderByMode = () => {
    if (simConfig.id === 'forces-gravity-tension') {
      const gRes = universalGravitation(gravM1Kg * 1e6, gravM2Kg * 1e6, gravDistM);
      const tRes = hangingTwoAngleTension(cableMassKg, cableAlphaDeg, cableBetaDeg);

      return {
        mode: 'forces-gravity-tension' as const,
        leftControls: (
          <div className="space-y-3">
            <div className="inline-flex w-full p-1 rounded-lg bg-slate-100" role="group" aria-label="Gravity and tension sub-mode">
              <button
                type="button"
                onClick={() => setGravSubMode('tension')}
                className={`flex-1 py-1.5 rounded-md text-xs font-semibold transition-colors ${
                  gravSubMode === 'tension' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
                }`}
              >
                Cable Tension (6.3)
              </button>
              <button
                type="button"
                onClick={() => setGravSubMode('gravity')}
                className={`flex-1 py-1.5 rounded-md text-xs font-semibold transition-colors ${
                  gravSubMode === 'gravity' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
                }`}
              >
                Gravitation (6.1)
              </button>
            </div>

            {gravSubMode === 'gravity' ? (
              <>
                <ParamControl
                  id="cf-gm1"
                  label="Mass m₁ (×10⁶)"
                  value={gravM1Kg}
                  min={1}
                  max={12}
                  step={0.5}
                  unit="kg"
                  onChange={setGravM1Kg}
                />
                <ParamControl
                  id="cf-gm2"
                  label="Mass m₂ (×10⁶)"
                  value={gravM2Kg}
                  min={1}
                  max={12}
                  step={0.5}
                  unit="kg"
                  onChange={setGravM2Kg}
                />
                <ParamControl
                  id="cf-gr"
                  label="Center Distance r"
                  value={gravDistM}
                  min={2}
                  max={12}
                  step={0.5}
                  unit="m"
                  onChange={setGravDistM}
                />
              </>
            ) : (
              <>
                <ParamControl
                  id="cf-cm"
                  label="Hanging Mass m"
                  value={cableMassKg}
                  min={5}
                  max={60}
                  step={1}
                  unit="kg"
                  onChange={setCableMassKg}
                />
                <ParamControl
                  id="cf-ca"
                  label="Left Angle α"
                  value={cableAlphaDeg}
                  min={15}
                  max={75}
                  step={1}
                  unit="°"
                  onChange={setCableAlphaDeg}
                />
                <ParamControl
                  id="cf-cb"
                  label="Right Angle β"
                  value={cableBetaDeg}
                  min={15}
                  max={75}
                  step={1}
                  unit="°"
                  onChange={setCableBetaDeg}
                />
              </>
            )}
          </div>
        ),
        presets: (
          <div className="space-y-2">
            <div className="text-xs font-semibold text-slate-600">Quick Presets</div>
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => {
                  setGravSubMode('tension');
                  setCableMassKg(20);
                  setCableAlphaDeg(30);
                  setCableBetaDeg(60);
                }}
                className="px-2.5 py-1 rounded-md border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-medium text-slate-700"
              >
                30° / 60° Sign
              </button>
              <button
                type="button"
                onClick={() => {
                  setGravSubMode('tension');
                  setCableMassKg(30);
                  setCableAlphaDeg(15);
                  setCableBetaDeg(15);
                }}
                className="px-2.5 py-1 rounded-md border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-medium text-slate-700"
              >
                Shallow Sag High T
              </button>
              <button
                type="button"
                onClick={() => {
                  setGravSubMode('gravity');
                  setGravM1Kg(8);
                  setGravM2Kg(6);
                  setGravDistM(3);
                }}
                className="px-2.5 py-1 rounded-md border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-medium text-slate-700"
              >
                Close Orbit Pair
              </button>
            </div>
          </div>
        ),
        rightCalculations:
          gravSubMode === 'gravity' ? (
            <div className="space-y-2.5 text-xs">
              <div className="p-2.5 rounded-lg bg-blue-50/70 border border-blue-200 space-y-1">
                <div className="text-blue-900 font-semibold">Inverse-Square Attraction</div>
                <MathBlock latex={`F = ${formatNum(gRes.forceMag, 2)}\\text{ N}`} displayMode={false} />
                <div>
                  <MathBlock latex={`g_1 = ${formatNum(gRes.fieldAtM2, 3)}\\times 10^{-6}\\text{ m/s}^2`} displayMode={false} />
                </div>
              </div>
              <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 text-slate-600 leading-relaxed">
                Doubling separation <span className="font-mono">r</span> divides gravitational pull by <span className="font-mono">4</span>.
              </div>
            </div>
          ) : (
            <div className="space-y-2.5 text-xs">
              <div className="p-2.5 rounded-lg bg-emerald-50/70 border border-emerald-200 space-y-1">
                <div className="text-emerald-900 font-semibold">Cable Tensions</div>
                <MathBlock latex={`T_1 = ${formatNum(tRes.tLeft, 1)}\\text{ N}`} displayMode={false} />
                <div>
                  <MathBlock latex={`T_2 = ${formatNum(tRes.tRight, 1)}\\text{ N}`} displayMode={false} />
                </div>
              </div>
              <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 space-y-1">
                <div className="text-slate-600 font-semibold">Equilibrium Balance</div>
                <MathBlock latex={`T_{1x} + T_{2x} = 0.0\\text{ N}`} displayMode={false} />
                <div>
                  <MathBlock latex={`T_{1y} + T_{2y} = ${formatNum(tRes.weight, 1)}\\text{ N}`} displayMode={false} />
                </div>
              </div>
            </div>
          ),
      };
    }

    if (simConfig.id === 'forces-spring-friction') {
      const omega = Math.sqrt(springK / Math.max(0.2, springMassKg));
      const dxM = springAmpM * Math.cos(omega * tNow);
      const sp = hookesLawForce(springK, dxM);
      const fr = frictionForceAnalysis(fricMassKg, fricPullN, fricMuS, fricMuK, fricMuR, fricKind);

      return {
        mode: 'forces-spring-friction' as const,
        leftControls: (
          <div className="space-y-3">
            <div className="inline-flex w-full p-1 rounded-lg bg-slate-100" role="group" aria-label="Spring and friction sub-mode">
              <button
                type="button"
                onClick={() => setSpringFricSubMode('spring')}
                className={`flex-1 py-1.5 rounded-md text-xs font-semibold transition-colors ${
                  springFricSubMode === 'spring' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
                }`}
              >
                Hooke&apos;s Spring (6.4)
              </button>
              <button
                type="button"
                onClick={() => setSpringFricSubMode('friction')}
                className={`flex-1 py-1.5 rounded-md text-xs font-semibold transition-colors ${
                  springFricSubMode === 'friction' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
                }`}
              >
                Friction (6.5–6.7)
              </button>
            </div>

            {springFricSubMode === 'spring' ? (
              <>
                <ParamControl
                  id="cf-sk"
                  label="Spring Constant k"
                  value={springK}
                  min={20}
                  max={400}
                  step={10}
                  unit="N/m"
                  onChange={setSpringK}
                />
                <ParamControl
                  id="cf-sm"
                  label="Block Mass m"
                  value={springMassKg}
                  min={0.5}
                  max={6.0}
                  step={0.5}
                  unit="kg"
                  onChange={setSpringMassKg}
                />
                <ParamControl
                  id="cf-sa"
                  label="Amplitude Δxₘₐₓ"
                  value={springAmpM}
                  min={0.1}
                  max={0.45}
                  step={0.05}
                  unit="m"
                  onChange={setSpringAmpM}
                />
                <ParamControl
                  id="cf-st"
                  label="Phase Time t"
                  value={tNow}
                  min={0}
                  max={4.0}
                  step={0.05}
                  unit="s"
                  onChange={setTNow}
                />
              </>
            ) : (
              <>
                <div className="inline-flex w-full p-1 rounded-lg bg-slate-100" role="group" aria-label="Friction contact mode">
                  <button
                    type="button"
                    onClick={() => setFricKind('sliding')}
                    className={`flex-1 py-1 rounded-md text-xs font-semibold ${
                      fricKind === 'sliding' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
                    }`}
                  >
                    Block (Static/Kinetic)
                  </button>
                  <button
                    type="button"
                    onClick={() => setFricKind('rolling')}
                    className={`flex-1 py-1 rounded-md text-xs font-semibold ${
                      fricKind === 'rolling' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
                    }`}
                  >
                    Wheel (Rolling)
                  </button>
                </div>
                <ParamControl
                  id="cf-fpull"
                  label="Applied Pull Fapp"
                  value={fricPullN}
                  min={0}
                  max={100}
                  step={2}
                  unit="N"
                  onChange={setFricPullN}
                />
                <ParamControl
                  id="cf-fm"
                  label="Body Mass m"
                  value={fricMassKg}
                  min={2}
                  max={25}
                  step={1}
                  unit="kg"
                  onChange={setFricMassKg}
                />
                {fricKind === 'sliding' ? (
                  <>
                    <ParamControl
                      id="cf-mus"
                      label="Static μₛ"
                      value={fricMuS}
                      min={0.1}
                      max={0.9}
                      step={0.05}
                      unit=""
                      onChange={(val) => {
                        setFricMuS(val);
                        if (fricMuK > val) setFricMuK(val);
                      }}
                    />
                    <ParamControl
                      id="cf-muk"
                      label="Kinetic μₖ"
                      value={fricMuK}
                      min={0.05}
                      max={fricMuS}
                      step={0.05}
                      unit=""
                      onChange={setFricMuK}
                    />
                  </>
                ) : (
                  <ParamControl
                    id="cf-mur"
                    label="Rolling μᵣ"
                    value={fricMuR}
                    min={0.005}
                    max={0.08}
                    step={0.005}
                    unit=""
                    onChange={setFricMuR}
                  />
                )}
              </>
            )}
          </div>
        ),
        presets: (
          <div className="space-y-2">
            <div className="text-xs font-semibold text-slate-600">Quick Presets</div>
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => {
                  setSpringFricSubMode('friction');
                  setFricKind('sliding');
                  setFricMassKg(10);
                  setFricMuS(0.5);
                  setFricMuK(0.3);
                  setFricPullN(40);
                }}
                className="px-2.5 py-1 rounded-md border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-medium text-slate-700"
              >
                Static Hold
              </button>
              <button
                type="button"
                onClick={() => {
                  setSpringFricSubMode('friction');
                  setFricKind('sliding');
                  setFricMassKg(10);
                  setFricMuS(0.5);
                  setFricMuK(0.3);
                  setFricPullN(65);
                  setTNow(0.8);
                }}
                className="px-2.5 py-1 rounded-md border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-medium text-slate-700"
              >
                Breakaway Slip
              </button>
              <button
                type="button"
                onClick={() => {
                  setSpringFricSubMode('friction');
                  setFricKind('rolling');
                  setFricMassKg(10);
                  setFricMuR(0.02);
                  setFricPullN(15);
                  setTNow(1.0);
                }}
                className="px-2.5 py-1 rounded-md border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-medium text-slate-700"
              >
                Low-Drag Wheel
              </button>
            </div>
          </div>
        ),
        rightCalculations:
          springFricSubMode === 'spring' ? (
            <div className="space-y-2.5 text-xs">
              <div className="p-2.5 rounded-lg bg-blue-50/70 border border-blue-200 space-y-1">
                <div className="text-blue-900 font-semibold">Hooke&apos;s Law Telemetry</div>
                <MathBlock latex={`\\Delta x = ${formatNum(dxM, 3)}\\text{ m}`} displayMode={false} />
                <div>
                  <MathBlock latex={`F_s = ${formatNum(sp.restoringForce, 1)}\\text{ N}`} displayMode={false} />
                </div>
                <div>
                  <MathBlock latex={`U_s = ${formatNum(sp.potentialEnergy, 2)}\\text{ J}`} displayMode={false} />
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-2.5 text-xs">
              <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 space-y-1">
                <div className="text-slate-600 font-semibold">Friction Thresholds</div>
                <MathBlock latex={`f_{s,\\max} = ${formatNum(fr.maxStaticFriction, 1)}\\text{ N}`} displayMode={false} />
                <div>
                  <MathBlock
                    latex={
                      fricKind === 'rolling'
                        ? `f_r = ${formatNum(fr.rollingFriction, 1)}\\text{ N}`
                        : `f_k = ${formatNum(fr.kineticFriction, 1)}\\text{ N}`
                    }
                    displayMode={false}
                  />
                </div>
              </div>
              <div className="p-2.5 rounded-lg bg-emerald-50/70 border border-emerald-200 space-y-1">
                <div className="text-emerald-900 font-semibold">Live Motion State</div>
                <MathBlock latex={`f_{\\text{active}} = ${formatNum(fr.activeFrictionMag, 1)}\\text{ N}`} displayMode={false} />
                <div>
                  <MathBlock latex={`a = ${formatNum(fr.accel, 2)}\\text{ m/s}^2`} displayMode={false} />
                </div>
              </div>
            </div>
          ),
      };
    }

    if (simConfig.id === 'forces-drag-terminal') {
      const lin = linearDragStep(dragMassKg, dragLinearB, tNow);
      const quad = quadraticDragStep(dragMassKg, dragQuadC, tNow);

      return {
        mode: 'forces-drag-terminal' as const,
        leftControls: (
          <div className="space-y-3">
            <div className="inline-flex w-full p-1 rounded-lg bg-slate-100" role="group" aria-label="Drag model selector">
              {(['both', 'linear', 'quadratic'] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setDragLawMode(m)}
                  className={`flex-1 py-1.5 rounded-md text-xs font-semibold capitalize ${
                    dragLawMode === m ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>
            <ParamControl
              id="cf-dm"
              label="Sphere Mass m"
              value={dragMassKg}
              min={0.5}
              max={15}
              step={0.5}
              unit="kg"
              onChange={setDragMassKg}
            />
            <ParamControl
              id="cf-db"
              label="Linear Coeff b"
              value={dragLinearB}
              min={0.5}
              max={8.0}
              step={0.25}
              unit="kg/s"
              onChange={setDragLinearB}
            />
            <ParamControl
              id="cf-dc"
              label="Quadratic Coeff c"
              value={dragQuadC}
              min={0.02}
              max={0.6}
              step={0.02}
              unit="kg/m"
              onChange={setDragQuadC}
            />
            <ParamControl
              id="cf-dt"
              label="Fall Time t"
              value={tNow}
              min={0}
              max={10.0}
              step={0.1}
              unit="s"
              onChange={setTNow}
            />
          </div>
        ),
        presets: (
          <div className="space-y-2">
            <div className="text-xs font-semibold text-slate-600">Quick Presets</div>
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => {
                  setDragLawMode('both');
                  setDragMassKg(4.0);
                  setDragLinearB(2.0);
                  setDragQuadC(0.12);
                  setTNow(2.6);
                }}
                className="px-2.5 py-1 rounded-md border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-medium text-slate-700"
              >
                Equal vₜ Match
              </button>
              <button
                type="button"
                onClick={() => {
                  setDragLawMode('quadratic');
                  setDragMassKg(12);
                  setDragQuadC(0.5);
                  setTNow(4.5);
                }}
                className="px-2.5 py-1 rounded-md border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-medium text-slate-700"
              >
                Parachute Chute
              </button>
            </div>
          </div>
        ),
        rightCalculations: (
          <div className="space-y-2.5 text-xs">
            <div className="p-2.5 rounded-lg bg-blue-50/70 border border-blue-200 space-y-1">
              <div className="text-blue-900 font-semibold">Linear Drag (F = bv)</div>
              <MathBlock latex={`v_t = ${formatNum(lin.terminalVelocity, 2)}\\text{ m/s}`} displayMode={false} />
              <div>
                <MathBlock latex={`v(t) = ${formatNum(lin.velocity, 2)}\\text{ m/s}`} displayMode={false} />
              </div>
              <div>
                <MathBlock latex={`\\tau = m/b = ${formatNum(lin.timeConstant, 2)}\\text{ s}`} displayMode={false} />
              </div>
            </div>
            <div className="p-2.5 rounded-lg bg-emerald-50/70 border border-emerald-200 space-y-1">
              <div className="text-emerald-900 font-semibold">Quadratic Drag (F = cv²)</div>
              <MathBlock latex={`v_t = ${formatNum(quad.terminalVelocity, 2)}\\text{ m/s}`} displayMode={false} />
              <div>
                <MathBlock latex={`v(t) = ${formatNum(quad.velocity, 2)}\\text{ m/s}`} displayMode={false} />
              </div>
              <div>
                <MathBlock latex={`a(t) = ${formatNum(quad.accel, 2)}\\text{ m/s}^2`} displayMode={false} />
              </div>
            </div>
          </div>
        ),
      };
    }

    // Mode 4: Atwood, Connected Incline, Pulleys & Curved Surfaces
    const atRes = atwoodMachine(atwoodM1Kg, atwoodM2Kg);
    const connRes = halfAtwoodConnectedBodies(atwoodM1Kg, atwoodM2Kg, inclineDeg, inclineMuK * 1.25, inclineMuK);
    const pulRes = pulleyMechanicalAdvantage(pulleyLoadKg, pulleyStrands, pulleyEff);
    const curvRes = curvedSurfaceDynamics(curvedMassKg, curvedSpeedMs, curvedRadiusM, curvedGeom, curvedBankDeg);

    return {
      mode: 'forces-pulley-curved' as const,
      leftControls: (
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-1 p-1 rounded-lg bg-slate-100" role="group" aria-label="Applied dynamics mechanism">
            {[
              { id: 'atwood', label: 'Atwood (6.15)' },
              { id: 'connected', label: 'Ramp/Link (6.12)' },
              { id: 'pulley', label: 'Pulley IMA (6.14)' },
              { id: 'curved', label: 'Curved (6.16)' },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setMechSubMode(item.id as typeof mechSubMode)}
                className={`py-1.5 px-2 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${
                  mechSubMode === item.id ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {(mechSubMode === 'atwood' || mechSubMode === 'connected') && (
            <>
              <ParamControl
                id="cf-am1"
                label={mechSubMode === 'atwood' ? 'Left Mass m₁' : 'Ramp Mass m₁'}
                value={atwoodM1Kg}
                min={1}
                max={12}
                step={0.5}
                unit="kg"
                onChange={setAtwoodM1Kg}
              />
              <ParamControl
                id="cf-am2"
                label={mechSubMode === 'atwood' ? 'Right Mass m₂' : 'Hanging Mass m₂'}
                value={atwoodM2Kg}
                min={1}
                max={12}
                step={0.5}
                unit="kg"
                onChange={setAtwoodM2Kg}
              />
              {mechSubMode === 'connected' && (
                <>
                  <ParamControl
                    id="cf-ang"
                    label="Ramp Angle θ"
                    value={inclineDeg}
                    min={10}
                    max={60}
                    step={2}
                    unit="°"
                    onChange={setInclineDeg}
                  />
                  <ParamControl
                    id="cf-muk"
                    label="Kinetic Friction μₖ"
                    value={inclineMuK}
                    min={0}
                    max={0.6}
                    step={0.05}
                    unit=""
                    onChange={setInclineMuK}
                  />
                </>
              )}
            </>
          )}

          {mechSubMode === 'pulley' && (
            <>
              <ParamControl
                id="cf-pstrands"
                label="Supporting Strands n"
                value={pulleyStrands}
                min={1}
                max={6}
                step={1}
                unit=""
                onChange={setPulleyStrands}
              />
              <ParamControl
                id="cf-pload"
                label="Load Mass m"
                value={pulleyLoadKg}
                min={20}
                max={300}
                step={10}
                unit="kg"
                onChange={setPulleyLoadKg}
              />
              <ParamControl
                id="cf-peff"
                label="Efficiency η"
                value={pulleyEff}
                min={0.5}
                max={1.0}
                step={0.05}
                unit=""
                onChange={setPulleyEff}
              />
            </>
          )}

          {mechSubMode === 'curved' && (
            <>
              <div className="inline-flex w-full p-1 rounded-lg bg-slate-100" role="group" aria-label="Curved track shape">
                {[
                  { id: 'hill-crest', label: 'Hill Crest' },
                  { id: 'valley-dip', label: 'Valley Dip' },
                  { id: 'banked-curve', label: 'Banked' },
                ].map((g) => (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => setCurvedGeom(g.id as typeof curvedGeom)}
                    className={`flex-1 py-1 rounded-md text-xs font-semibold ${
                      curvedGeom === g.id ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
                    }`}
                  >
                    {g.label}
                  </button>
                ))}
              </div>
              <ParamControl
                id="cf-cv"
                label="Speed v"
                value={curvedSpeedMs}
                min={2}
                max={32}
                step={1}
                unit="m/s"
                onChange={setCurvedSpeedMs}
              />
              <ParamControl
                id="cf-cr"
                label="Radius R"
                value={curvedRadiusM}
                min={10}
                max={80}
                step={5}
                unit="m"
                onChange={setCurvedRadiusM}
              />
              {curvedGeom === 'banked-curve' && (
                <ParamControl
                  id="cf-cbank"
                  label="Bank Angle θ"
                  value={curvedBankDeg}
                  min={5}
                  max={50}
                  step={1}
                  unit="°"
                  onChange={setCurvedBankDeg}
                />
              )}
            </>
          )}
        </div>
      ),
      presets: (
        <div className="space-y-2">
          <div className="text-xs font-semibold text-slate-600">Quick Presets</div>
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => {
                setMechSubMode('atwood');
                setAtwoodM1Kg(4);
                setAtwoodM2Kg(6);
                setTNow(1.0);
              }}
              className="px-2.5 py-1 rounded-md border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-medium text-slate-700"
            >
              Atwood 4 kg / 6 kg
            </button>
            <button
              type="button"
              onClick={() => {
                setMechSubMode('curved');
                setCurvedGeom('hill-crest');
                setCurvedRadiusM(30);
                setCurvedSpeedMs(18);
              }}
              className="px-2.5 py-1 rounded-md border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-medium text-slate-700"
            >
              Crest Liftoff Test
            </button>
          </div>
        </div>
      ),
      rightCalculations:
        mechSubMode === 'atwood' ? (
          <div className="space-y-2.5 text-xs">
            <div className="p-2.5 rounded-lg bg-blue-50/70 border border-blue-200 space-y-1">
              <div className="text-blue-900 font-semibold">Atwood Solution</div>
              <MathBlock latex={`a = ${formatNum(atRes.accel, 2)}\\text{ m/s}^2`} displayMode={false} />
              <div>
                <MathBlock latex={`T = ${formatNum(atRes.tension, 1)}\\text{ N}`} displayMode={false} />
              </div>
            </div>
          </div>
        ) : mechSubMode === 'connected' ? (
          <div className="space-y-2.5 text-xs">
            <div className="p-2.5 rounded-lg bg-emerald-50/70 border border-emerald-200 space-y-1">
              <div className="text-emerald-900 font-semibold">Connected Ramp System</div>
              <MathBlock latex={`a = ${formatNum(connRes.accelMag, 2)}\\text{ m/s}^2`} displayMode={false} />
              <div>
                <MathBlock latex={`T = ${formatNum(connRes.tension, 1)}\\text{ N}`} displayMode={false} />
              </div>
              <div>
                <MathBlock latex={`f_k = ${formatNum(connRes.kineticFriction, 1)}\\text{ N}`} displayMode={false} />
              </div>
            </div>
          </div>
        ) : mechSubMode === 'pulley' ? (
          <div className="space-y-2.5 text-xs">
            <div className="p-2.5 rounded-lg bg-blue-50/70 border border-blue-200 space-y-1">
              <div className="text-blue-900 font-semibold">Mechanical Advantage</div>
              <MathBlock latex={`\\mathrm{IMA} = ${pulRes.ima}, \\; \\mathrm{AMA} = ${formatNum(pulRes.ama, 2)}`} displayMode={false} />
              <div>
                <MathBlock latex={`F_{\\text{effort}} = ${formatNum(pulRes.actualEffort, 1)}\\text{ N}`} displayMode={false} />
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-2.5 text-xs">
            <div
              className={`p-2.5 rounded-lg border space-y-1 ${
                curvRes.isContactLost ? 'bg-red-50 border-red-200' : 'bg-emerald-50/70 border-emerald-200'
              }`}
            >
              <div className={`font-semibold ${curvRes.isContactLost ? 'text-red-900' : 'text-emerald-900'}`}>
                {curvRes.isContactLost ? 'Contact Lost (N = 0)' : 'Surface Constraint'}
              </div>
              <MathBlock latex={`N = ${formatNum(curvRes.normalMag, 0)}\\text{ N}`} displayMode={false} />
              <div>
                <MathBlock latex={`\\frac{mv^2}{R} = ${formatNum(curvRes.centripetalRequired, 0)}\\text{ N}`} displayMode={false} />
              </div>
              {Number.isFinite(curvRes.criticalSpeed) && (
                <div>
                  <MathBlock latex={`v_{\\text{crit}} = ${formatNum(curvRes.criticalSpeed, 1)}\\text{ m/s}`} displayMode={false} />
                </div>
              )}
            </div>
          </div>
        ),
    };
  };

  const rendered = renderByMode();

  return (
    <SimulationWorkspace
      config={simConfig}
      allSimulations={sims6}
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
      supportsComponentsToggle
      leftControls={
        <div className="space-y-4">
          {rendered.leftControls}
          <div className="pt-2 border-t border-slate-100">{rendered.presets}</div>
        </div>
      }
      centerCanvas={
        <CommonForcesCanvas
          mode={rendered.mode}
          tNow={tNow}
          gravSubMode={gravSubMode}
          gravM1Kg={gravM1Kg}
          gravM2Kg={gravM2Kg}
          gravDistM={gravDistM}
          cableMassKg={cableMassKg}
          cableAlphaDeg={cableAlphaDeg}
          cableBetaDeg={cableBetaDeg}
          springFricSubMode={springFricSubMode}
          springK={springK}
          springMassKg={springMassKg}
          springAmpM={springAmpM}
          fricMassKg={fricMassKg}
          fricPullN={fricPullN}
          fricMuS={fricMuS}
          fricMuK={fricMuK}
          fricMuR={fricMuR}
          fricKind={fricKind}
          dragLawMode={dragLawMode}
          dragMassKg={dragMassKg}
          dragLinearB={dragLinearB}
          dragQuadC={dragQuadC}
          mechSubMode={mechSubMode}
          atwoodM1Kg={atwoodM1Kg}
          atwoodM2Kg={atwoodM2Kg}
          inclineDeg={inclineDeg}
          inclineMuK={inclineMuK}
          pulleyStrands={pulleyStrands}
          pulleyLoadKg={pulleyLoadKg}
          pulleyEff={pulleyEff}
          curvedGeom={curvedGeom}
          curvedSpeedMs={curvedSpeedMs}
          curvedRadiusM={curvedRadiusM}
          curvedMassKg={curvedMassKg}
          curvedBankDeg={curvedBankDeg}
          showGrid={displayOptions.showGrid}
          showAxisLabels={displayOptions.showAxisLabels}
          showLabels={displayOptions.showVectorLabels}
          showComponents={displayOptions.showComponents}
          zoom={displayOptions.zoom}
          ariaLabel={simConfig.title}
        />
      }
      rightCalculations={rendered.rightCalculations}
      onNavigateTopic={onNavigateTopicTitle}
    />
  );
}
