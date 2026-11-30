import { useEffect, useState } from 'react';
import { SIMULATIONS, getSimulationById } from '../../content/registry';
import type { SimulationId } from '../../types/physics';
import {
  ballisticPendulumAnalysis,
  centerOfMassTwoBody,
  collision1DWithRestitution,
  impulseMomentumTheorem,
  obliqueCollision2DTargetAtRest,
  solveMomentumConservation1D,
  tsiolkovskyRocketState,
  type ImpulsePulseShape,
} from '../../services/physics/momentumMath';
import { formatNum } from '../../services/physics/vectorMath';
import { MathBlock } from '../../components/equations/MathText';
import { ParamControl } from '../../components/simulation/ParamControl';
import {
  type DisplayOptionsState,
  SimulationWorkspace,
} from '../../components/simulation/SimulationWorkspace';
import { MomentumCanvas, type MomentumCanvasMode } from './MomentumCanvas';

interface MomentumLabProps {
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

export function MomentumLab({
  activeSimId,
  onChangeSimId,
  onNavigateTopicTitle,
}: MomentumLabProps) {
  const sims8 = SIMULATIONS.filter((s) => s.chapterId === 'momentum');
  const simConfig =
    sims8.find((s) => s.id === activeSimId) ??
    getSimulationById('momentum-impulse-conservation') ??
    sims8[0];

  const [displayOptions, setDisplayOptions] = useState<DisplayOptionsState>(DEFAULT_DISPLAY);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [tNow, setTNow] = useState(1.8);

  // Mode 1: Impulse & Conservation
  const [impulseSubMode, setImpulseSubMode] = useState<'impulse' | 'conservation'>('impulse');
  const [impMassKg, setImpMassKg] = useState(2.0);
  const [impVInitMs, setImpVInitMs] = useState(2.0);
  const [impPeakForceN, setImpPeakForceN] = useState(60);
  const [impDurationS, setImpDurationS] = useState(0.5);
  const [impShape, setImpShape] = useState<ImpulsePulseShape>('half-sine');
  const [consM1Kg, setConsM1Kg] = useState(4.0);
  const [consV1InitMs, setConsV1InitMs] = useState(0);
  const [consM2Kg, setConsM2Kg] = useState(2.0);
  const [consV2InitMs, setConsV2InitMs] = useState(0);
  const [consV1FinalMs, setConsV1FinalMs] = useState(-3.0);

  // Mode 2: Center of Mass & CM Frame
  const [cmFrameMode, setCmFrameMode] = useState<'lab' | 'cm'>('lab');
  const [cmM1Kg, setCmM1Kg] = useState(2.0);
  const [cmV1Ms, setCmV1Ms] = useState(6.0);
  const [cmM2Kg, setCmM2Kg] = useState(4.0);
  const [cmV2Ms, setCmV2Ms] = useState(0);

  // Mode 3: 1D & 2D Collisions
  const [collisionSubMode, setCollisionSubMode] = useState<'1d' | '2d'>('1d');
  const [colM1Kg, setColM1Kg] = useState(2.0);
  const [colV1Ms, setColV1Ms] = useState(6.0);
  const [colM2Kg, setColM2Kg] = useState(4.0);
  const [colV2Ms, setColV2Ms] = useState(0);
  const [colRestitutionE, setColRestitutionE] = useState(1.0);
  const [col2DTheta1Deg, setCol2DTheta1Deg] = useState(37);

  // Mode 4: Ballistic Pendulum & Rocket Equation
  const [rocketSubMode, setRocketSubMode] = useState<'ballistic' | 'rocket'>('ballistic');
  const [bpBulletMassG, setBpBulletMassG] = useState(20);
  const [bpBulletSpeedMs, setBpBulletSpeedMs] = useState(400);
  const [bpBlockMassKg, setBpBlockMassKg] = useState(2.0);
  const [bpLengthM, setBpLengthM] = useState(2.0);
  const [rktM0Kg, setRktM0Kg] = useState(1000);
  const [rktDryMassKg, setRktDryMassKg] = useState(250);
  const [rktVexMs, setRktVexMs] = useState(3000);
  const [rktBurnRateKgS, setRktBurnRateKgS] = useState(12);

  useEffect(() => {
    setIsPlaying(false);
    setTNow(simConfig.id === 'momentum-ballistic-rocket' ? 2.6 : 1.9);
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
        return next > 3.0 ? 0 : Number(next.toFixed(3));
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
    if (simConfig.id === 'momentum-impulse-conservation') {
      setImpulseSubMode('impulse');
      setImpMassKg(2.0);
      setImpVInitMs(2.0);
      setImpPeakForceN(60);
      setImpDurationS(0.5);
      setImpShape('half-sine');
      setConsM1Kg(4.0);
      setConsV1InitMs(0);
      setConsM2Kg(2.0);
      setConsV2InitMs(0);
      setConsV1FinalMs(-3.0);
      setTNow(1.9);
    } else if (simConfig.id === 'momentum-center-of-mass') {
      setCmFrameMode('lab');
      setCmM1Kg(2.0);
      setCmV1Ms(6.0);
      setCmM2Kg(4.0);
      setCmV2Ms(0);
      setTNow(1.5);
    } else if (simConfig.id === 'momentum-collisions-1d2d') {
      setCollisionSubMode('1d');
      setColM1Kg(2.0);
      setColV1Ms(6.0);
      setColM2Kg(4.0);
      setColV2Ms(0);
      setColRestitutionE(1.0);
      setCol2DTheta1Deg(37);
      setTNow(2.0);
    } else {
      setRocketSubMode('ballistic');
      setBpBulletMassG(20);
      setBpBulletSpeedMs(400);
      setBpBlockMassKg(2.0);
      setBpLengthM(2.0);
      setRktM0Kg(1000);
      setRktDryMassKg(250);
      setRktVexMs(3000);
      setRktBurnRateKgS(12);
      setTNow(2.6);
    }
  };

  const renderByMode = () => {
    if (simConfig.id === 'momentum-impulse-conservation') {
      const impRes = impulseMomentumTheorem(impMassKg, impVInitMs, impPeakForceN, impDurationS, impShape);
      const consRes = solveMomentumConservation1D(consM1Kg, consV1InitMs, consM2Kg, consV2InitMs, consV1FinalMs);

      return {
        leftControls: (
          <div className="space-y-3">
            <div className="inline-flex w-full p-1 rounded-lg bg-slate-100" role="group" aria-label="Impulse mode selector">
              <button
                type="button"
                onClick={() => setImpulseSubMode('impulse')}
                className={`flex-1 py-1.5 rounded-md text-xs font-semibold transition-colors ${
                  impulseSubMode === 'impulse' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
                }`}
              >
                Impulse J = Δp
              </button>
              <button
                type="button"
                onClick={() => setImpulseSubMode('conservation')}
                className={`flex-1 py-1.5 rounded-md text-xs font-semibold transition-colors ${
                  impulseSubMode === 'conservation' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
                }`}
              >
                Recoil &amp; Ptot
              </button>
            </div>

            {impulseSubMode === 'impulse' ? (
              <>
                <div className="grid grid-cols-3 gap-1 p-1 rounded-lg bg-slate-100" role="group" aria-label="Pulse shape">
                  {(['half-sine', 'triangle', 'rectangle'] as const).map((shape) => (
                    <button
                      key={shape}
                      type="button"
                      onClick={() => setImpShape(shape)}
                      className={`py-1 rounded text-[11px] font-semibold capitalize transition-colors ${
                        impShape === shape ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
                      }`}
                    >
                      {shape === 'half-sine' ? 'Sine' : shape === 'triangle' ? 'Tri' : 'Rect'}
                    </button>
                  ))}
                </div>
                <ParamControl id="mom-imp-m" label="Object Mass m" value={impMassKg} min={0.5} max={10} step={0.5} unit="kg" onChange={setImpMassKg} />
                <ParamControl id="mom-imp-vi" label="Initial Speed vᵢ" value={impVInitMs} min={-6} max={10} step={0.5} unit="m/s" onChange={setImpVInitMs} />
                <ParamControl id="mom-imp-f" label="Peak Force Fpeak" value={impPeakForceN} min={10} max={150} step={5} unit="N" onChange={setImpPeakForceN} />
                <ParamControl id="mom-imp-dt" label="Duration Δt" value={impDurationS} min={0.1} max={1.5} step={0.05} unit="s" onChange={setImpDurationS} />
              </>
            ) : (
              <>
                <ParamControl id="mom-cons-m1" label="Cart 1 Mass m₁" value={consM1Kg} min={1} max={10} step={0.5} unit="kg" onChange={setConsM1Kg} />
                <ParamControl id="mom-cons-m2" label="Cart 2 Mass m₂" value={consM2Kg} min={1} max={10} step={0.5} unit="kg" onChange={setConsM2Kg} />
                <ParamControl id="mom-cons-v1i" label="Initial Speed v₁ᵢ" value={consV1InitMs} min={-4} max={6} step={0.5} unit="m/s" onChange={setConsV1InitMs} />
                <ParamControl id="mom-cons-v1f" label="Recoil Speed v₁f" value={consV1FinalMs} min={-8} max={4} step={0.5} unit="m/s" onChange={setConsV1FinalMs} />
              </>
            )}
          </div>
        ),
        presets: (
          <div className="space-y-1.5">
            <div className="text-xs font-semibold text-slate-500">Quick Presets</div>
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => {
                  setImpulseSubMode('impulse');
                  setImpShape('half-sine');
                  setImpMassKg(2.0);
                  setImpVInitMs(0);
                  setImpPeakForceN(80);
                  setImpDurationS(0.5);
                }}
                className="px-2.5 py-1 rounded-md border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-medium text-slate-700"
              >
                Bat Strike (Half-Sine)
              </button>
              <button
                type="button"
                onClick={() => {
                  setImpulseSubMode('conservation');
                  setConsM1Kg(6);
                  setConsM2Kg(2);
                  setConsV1InitMs(0);
                  setConsV2InitMs(0);
                  setConsV1FinalMs(-2);
                  setTNow(2.0);
                }}
                className="px-2.5 py-1 rounded-md border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-medium text-slate-700"
              >
                Spring Recoil (3:1 Mass)
              </button>
            </div>
          </div>
        ),
        rightCalculations:
          impulseSubMode === 'impulse' ? (
            <div className="space-y-2.5 text-xs">
              <div className="p-2.5 rounded-lg bg-blue-50/70 border border-blue-200 space-y-1">
                <div className="text-blue-900 font-semibold">Impulse &amp; Average Force</div>
                <MathBlock latex={`J = ${formatNum(impRes.impulseNs, 2)}\\text{ N}\\cdot\\text{s}`} displayMode={false} />
                <div>
                  <MathBlock latex={`F_{\\text{avg}} = ${formatNum(impRes.fAvgN, 1)}\\text{ N}`} displayMode={false} />
                </div>
              </div>
              <div className="p-2.5 rounded-lg bg-emerald-50/70 border border-emerald-200 space-y-1">
                <div className="text-emerald-900 font-semibold">Final Velocity &amp; Momentum</div>
                <MathBlock latex={`p_f = ${formatNum(impRes.pFinalKgMs, 2)}\\text{ kg}\\cdot\\text{m/s}`} displayMode={false} />
                <div>
                  <MathBlock latex={`v_f = ${formatNum(impRes.vFinalMs, 2)}\\text{ m/s}`} displayMode={false} />
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-2.5 text-xs">
              <div className="p-2.5 rounded-lg bg-emerald-50/70 border border-emerald-200 space-y-1">
                <div className="text-emerald-900 font-semibold">Isolated Momentum Check</div>
                <MathBlock latex={`P_{\\text{tot}} = ${formatNum(consRes.pTotal, 2)}\\text{ kg}\\cdot\\text{m/s}`} displayMode={false} />
                <div>
                  <MathBlock latex={`v_{2f} = ${formatNum(consRes.v2Final, 2)}\\text{ m/s}`} displayMode={false} />
                </div>
              </div>
            </div>
          ),
      };
    }

    if (simConfig.id === 'momentum-center-of-mass') {
      const cm = centerOfMassTwoBody(cmM1Kg, 0, 0, cmV1Ms, 0, cmM2Kg, 2, 0, cmV2Ms, 0);
      return {
        leftControls: (
          <div className="space-y-3">
            <div className="inline-flex w-full p-1 rounded-lg bg-slate-100" role="group" aria-label="Reference frame selector">
              <button
                type="button"
                onClick={() => setCmFrameMode('lab')}
                className={`flex-1 py-1.5 rounded-md text-xs font-semibold transition-colors ${
                  cmFrameMode === 'lab' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
                }`}
              >
                Lab Frame
              </button>
              <button
                type="button"
                onClick={() => setCmFrameMode('cm')}
                className={`flex-1 py-1.5 rounded-md text-xs font-semibold transition-colors ${
                  cmFrameMode === 'cm' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
                }`}
              >
                CM Frame (P′ = 0)
              </button>
            </div>
            <ParamControl id="mom-cm-m1" label="Mass m₁" value={cmM1Kg} min={1} max={10} step={0.5} unit="kg" onChange={setCmM1Kg} />
            <ParamControl id="mom-cm-v1" label="Lab Velocity v₁" value={cmV1Ms} min={-6} max={10} step={0.5} unit="m/s" onChange={setCmV1Ms} />
            <ParamControl id="mom-cm-m2" label="Mass m₂" value={cmM2Kg} min={1} max={10} step={0.5} unit="kg" onChange={setCmM2Kg} />
            <ParamControl id="mom-cm-v2" label="Lab Velocity v₂" value={cmV2Ms} min={-6} max={10} step={0.5} unit="m/s" onChange={setCmV2Ms} />
          </div>
        ),
        presets: (
          <div className="space-y-1.5">
            <div className="text-xs font-semibold text-slate-500">Quick Presets</div>
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => {
                  setCmM1Kg(2);
                  setCmV1Ms(6);
                  setCmM2Kg(4);
                  setCmV2Ms(0);
                }}
                className="px-2.5 py-1 rounded-md border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-medium text-slate-700"
              >
                Target at Rest (Vcm = 2)
              </button>
              <button
                type="button"
                onClick={() => {
                  setCmM1Kg(3);
                  setCmV1Ms(4);
                  setCmM2Kg(3);
                  setCmV2Ms(-4);
                  setCmFrameMode('cm');
                }}
                className="px-2.5 py-1 rounded-md border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-medium text-slate-700"
              >
                Zero-Momentum Head-On
              </button>
            </div>
          </div>
        ),
        rightCalculations: (
          <div className="space-y-2.5 text-xs">
            <div className="p-2.5 rounded-lg bg-emerald-50/70 border border-emerald-200 space-y-1">
              <div className="text-emerald-900 font-semibold">Center-of-Mass Motion</div>
              <MathBlock latex={`V_{\\text{CM}} = ${formatNum(cm.vxCmMs, 2)}\\text{ m/s}`} displayMode={false} />
              <div>
                <MathBlock latex={`v_1' = ${formatNum(cm.v1RelXMs, 2)},\\; v_2' = ${formatNum(cm.v2RelXMs, 2)}\\text{ m/s}`} displayMode={false} />
              </div>
            </div>
            <div className="p-2.5 rounded-lg bg-blue-50/70 border border-blue-200 space-y-1">
              <div className="text-blue-900 font-semibold">Kinetic Energy Split</div>
              <MathBlock latex={`K_{\\text{CM}} = ${formatNum(cm.kCmJ, 1)}\\text{ J}`} displayMode={false} />
              <div>
                <MathBlock latex={`K_{\\text{rel}} = ${formatNum(cm.kInternalJ, 1)}\\text{ J}`} displayMode={false} />
              </div>
            </div>
          </div>
        ),
      };
    }

    if (simConfig.id === 'momentum-collisions-1d2d') {
      const col1d = collision1DWithRestitution(colM1Kg, colV1Ms, colM2Kg, colV2Ms, colRestitutionE);
      const col2d = obliqueCollision2DTargetAtRest(colM1Kg, colM2Kg, Math.max(2, colV1Ms), col2DTheta1Deg, colRestitutionE);

      return {
        leftControls: (
          <div className="space-y-3">
            <div className="inline-flex w-full p-1 rounded-lg bg-slate-100" role="group" aria-label="Collision dimension">
              <button
                type="button"
                onClick={() => setCollisionSubMode('1d')}
                className={`flex-1 py-1.5 rounded-md text-xs font-semibold transition-colors ${
                  collisionSubMode === '1d' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
                }`}
              >
                1D Head-On (e)
              </button>
              <button
                type="button"
                onClick={() => setCollisionSubMode('2d')}
                className={`flex-1 py-1.5 rounded-md text-xs font-semibold transition-colors ${
                  collisionSubMode === '2d' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
                }`}
              >
                2D Oblique
              </button>
            </div>
            <ParamControl id="mom-col-m1" label="Mass m₁" value={colM1Kg} min={1} max={10} step={0.5} unit="kg" onChange={setColM1Kg} />
            <ParamControl id="mom-col-v1" label="Initial Speed v₁ᵢ" value={colV1Ms} min={1} max={10} step={0.5} unit="m/s" onChange={setColV1Ms} />
            <ParamControl id="mom-col-m2" label="Mass m₂" value={colM2Kg} min={1} max={12} step={0.5} unit="kg" onChange={setColM2Kg} />
            {collisionSubMode === '1d' ? (
              <>
                <ParamControl id="mom-col-v2" label="Initial Speed v₂ᵢ" value={colV2Ms} min={-6} max={4} step={0.5} unit="m/s" onChange={setColV2Ms} />
                <ParamControl id="mom-col-e" label="Restitution e" value={colRestitutionE} min={0} max={1} step={0.05} unit="" onChange={setColRestitutionE} />
              </>
            ) : (
              <ParamControl id="mom-col-th1" label="Deflection θ₁" value={col2DTheta1Deg} min={10} max={70} step={1} unit="°" onChange={setCol2DTheta1Deg} />
            )}
          </div>
        ),
        presets: (
          <div className="space-y-1.5">
            <div className="text-xs font-semibold text-slate-500">Quick Presets</div>
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => {
                  setCollisionSubMode('1d');
                  setColM1Kg(3);
                  setColM2Kg(3);
                  setColV1Ms(6);
                  setColV2Ms(0);
                  setColRestitutionE(1);
                }}
                className="px-2.5 py-1 rounded-md border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-medium text-slate-700"
              >
                Equal-Mass Swap (e=1)
              </button>
              <button
                type="button"
                onClick={() => {
                  setCollisionSubMode('1d');
                  setColM1Kg(2);
                  setColM2Kg(4);
                  setColV1Ms(6);
                  setColV2Ms(0);
                  setColRestitutionE(0);
                }}
                className="px-2.5 py-1 rounded-md border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-medium text-slate-700"
              >
                Stick Together (e=0)
              </button>
              <button
                type="button"
                onClick={() => {
                  setCollisionSubMode('2d');
                  setColM1Kg(2);
                  setColM2Kg(2);
                  setColV1Ms(8);
                  setCol2DTheta1Deg(37);
                  setColRestitutionE(1);
                }}
                className="px-2.5 py-1 rounded-md border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-medium text-slate-700"
              >
                90° Billiards Split
              </button>
            </div>
          </div>
        ),
        rightCalculations:
          collisionSubMode === '1d' ? (
            <div className="space-y-2.5 text-xs">
              <div className="p-2.5 rounded-lg bg-blue-50/70 border border-blue-200 space-y-1">
                <div className="text-blue-900 font-semibold">Post-Impact Velocities</div>
                <MathBlock latex={`v_{1f} = ${formatNum(col1d.v1FinalMs, 2)}\\text{ m/s}`} displayMode={false} />
                <div>
                  <MathBlock latex={`v_{2f} = ${formatNum(col1d.v2FinalMs, 2)}\\text{ m/s}`} displayMode={false} />
                </div>
              </div>
              <div className="p-2.5 rounded-lg bg-rose-50/70 border border-rose-200 space-y-1">
                <div className="text-rose-900 font-semibold">Kinetic Energy Loss</div>
                <MathBlock latex={`\\Delta K_{\\text{lost}} = ${formatNum(col1d.kLostJ, 1)}\\text{ J}\\;(${formatNum(col1d.fractionalLossPct, 0)}\\%)`} displayMode={false} />
              </div>
            </div>
          ) : (
            <div className="space-y-2.5 text-xs">
              <div className="p-2.5 rounded-lg bg-emerald-50/70 border border-emerald-200 space-y-1">
                <div className="text-emerald-900 font-semibold">2D Scatter Readout</div>
                <MathBlock latex={`\\theta_1 + \\theta_2 = ${formatNum(col2DTheta1Deg + col2d.theta2Deg, 1)}^\\circ`} displayMode={false} />
                <div>
                  <MathBlock latex={`v_{1f} = ${formatNum(col2d.v1FinalMs, 2)},\\; v_{2f} = ${formatNum(col2d.v2FinalMs, 2)}\\text{ m/s}`} displayMode={false} />
                </div>
              </div>
            </div>
          ),
      };
    }

    // Mode 4: Ballistic Pendulum & Rocket Equation
    const bp = ballisticPendulumAnalysis(bpBulletMassG / 1000, bpBulletSpeedMs, bpBlockMassKg, bpLengthM);
    const totalBurnS = Math.max(1, (rktM0Kg - rktDryMassKg) / rktBurnRateKgS);
    const rktEnd = tsiolkovskyRocketState(rktM0Kg, rktDryMassKg, rktVexMs, rktBurnRateKgS, totalBurnS, 0);

    return {
      leftControls: (
        <div className="space-y-3">
          <div className="inline-flex w-full p-1 rounded-lg bg-slate-100" role="group" aria-label="Ballistic or rocket selector">
            <button
              type="button"
              onClick={() => setRocketSubMode('ballistic')}
              className={`flex-1 py-1.5 rounded-md text-xs font-semibold transition-colors ${
                rocketSubMode === 'ballistic' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
              }`}
            >
              Ballistic (8.15)
            </button>
            <button
              type="button"
              onClick={() => setRocketSubMode('rocket')}
              className={`flex-1 py-1.5 rounded-md text-xs font-semibold transition-colors ${
                rocketSubMode === 'rocket' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
              }`}
            >
              Rocket Eq. (8.17)
            </button>
          </div>

          {rocketSubMode === 'ballistic' ? (
            <>
              <ParamControl id="mom-bp-mb" label="Bullet Mass m" value={bpBulletMassG} min={5} max={80} step={5} unit="g" onChange={setBpBulletMassG} />
              <ParamControl id="mom-bp-vb" label="Bullet Speed v" value={bpBulletSpeedMs} min={100} max={700} step={25} unit="m/s" onChange={setBpBulletSpeedMs} />
              <ParamControl id="mom-bp-M" label="Block Mass M" value={bpBlockMassKg} min={0.5} max={6} step={0.25} unit="kg" onChange={setBpBlockMassKg} />
              <ParamControl id="mom-bp-L" label="Cord Length L" value={bpLengthM} min={1} max={4} step={0.25} unit="m" onChange={setBpLengthM} />
            </>
          ) : (
            <>
              <ParamControl id="mom-rkt-m0" label="Initial Mass m₀" value={rktM0Kg} min={400} max={2000} step={50} unit="kg" onChange={setRktM0Kg} />
              <ParamControl id="mom-rkt-mf" label="Dry Mass mf" value={rktDryMassKg} min={100} max={Math.max(150, rktM0Kg - 50)} step={25} unit="kg" onChange={setRktDryMassKg} />
              <ParamControl id="mom-rkt-vex" label="Exhaust Speed vex" value={rktVexMs} min={1000} max={4500} step={100} unit="m/s" onChange={setRktVexMs} />
              <ParamControl id="mom-rkt-rate" label="Burn Rate |dm/dt|" value={rktBurnRateKgS} min={2} max={30} step={1} unit="kg/s" onChange={setRktBurnRateKgS} />
            </>
          )}
        </div>
      ),
      presets: (
        <div className="space-y-1.5">
          <div className="text-xs font-semibold text-slate-500">Quick Presets</div>
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => {
                setRocketSubMode('ballistic');
                setBpBulletMassG(20);
                setBpBulletSpeedMs(400);
                setBpBlockMassKg(1.98);
                setBpLengthM(2.0);
                setTNow(2.7);
              }}
              className="px-2.5 py-1 rounded-md border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-medium text-slate-700"
            >
              Classic 400 m/s Rifle Shot
            </button>
            <button
              type="button"
              onClick={() => {
                setRocketSubMode('rocket');
                setRktM0Kg(1000);
                setRktDryMassKg(368);
                setRktVexMs(3000);
                setRktBurnRateKgS(10);
                setTNow(2.8);
              }}
              className="px-2.5 py-1 rounded-md border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-medium text-slate-700"
            >
              Mass Ratio e (Δv = vex)
            </button>
          </div>
        </div>
      ),
      rightCalculations:
        rocketSubMode === 'ballistic' ? (
          <div className="space-y-2.5 text-xs">
            <div className="p-2.5 rounded-lg bg-emerald-50/70 border border-emerald-200 space-y-1">
              <div className="text-emerald-900 font-semibold">Pendulum Peak Swing</div>
              <MathBlock latex={`V = ${formatNum(bp.vCombinedMs, 2)}\\text{ m/s}`} displayMode={false} />
              <div>
                <MathBlock latex={`h = ${formatNum(bp.maxHeightM, 3)}\\text{ m}\\;(\\theta_{\\max} = ${formatNum(bp.maxAngleDeg, 1)}^\\circ)`} displayMode={false} />
              </div>
            </div>
            <div className="p-2.5 rounded-lg bg-rose-50/70 border border-rose-200 space-y-1">
              <div className="text-rose-900 font-semibold">Impact Dissipation</div>
              <MathBlock latex={`\\Delta E_{\\text{th}} = ${formatNum(bp.thermalLossJ, 0)}\\text{ J}\\;(${formatNum(bp.fractionLostPct, 1)}\\%)`} displayMode={false} />
            </div>
          </div>
        ) : (
          <div className="space-y-2.5 text-xs">
            <div className="p-2.5 rounded-lg bg-blue-50/70 border border-blue-200 space-y-1">
              <div className="text-blue-900 font-semibold">Final Rocket Performance</div>
              <MathBlock latex={`\\Delta v_{\\max} = ${formatNum(rktEnd.deltaVMs, 0)}\\text{ m/s}`} displayMode={false} />
              <div>
                <MathBlock latex={`F_{\\text{thrust}} = ${formatNum((rktVexMs * rktBurnRateKgS) / 1000, 1)}\\text{ kN}`} displayMode={false} />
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
      allSimulations={sims8}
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
      leftControls={
        <div className="space-y-4">
          {rendered.leftControls}
          <div className="pt-2 border-t border-slate-100">{rendered.presets}</div>
        </div>
      }
      centerCanvas={
        <MomentumCanvas
          mode={simConfig.id as MomentumCanvasMode}
          tNow={tNow}
          impulseSubMode={impulseSubMode}
          impMassKg={impMassKg}
          impVInitMs={impVInitMs}
          impPeakForceN={impPeakForceN}
          impDurationS={impDurationS}
          impShape={impShape}
          consM1Kg={consM1Kg}
          consV1InitMs={consV1InitMs}
          consM2Kg={consM2Kg}
          consV2InitMs={consV2InitMs}
          consV1FinalMs={consV1FinalMs}
          cmFrameMode={cmFrameMode}
          cmM1Kg={cmM1Kg}
          cmV1Ms={cmV1Ms}
          cmM2Kg={cmM2Kg}
          cmV2Ms={cmV2Ms}
          collisionSubMode={collisionSubMode}
          colM1Kg={colM1Kg}
          colV1Ms={colV1Ms}
          colM2Kg={colM2Kg}
          colV2Ms={colV2Ms}
          colRestitutionE={colRestitutionE}
          col2DTheta1Deg={col2DTheta1Deg}
          rocketSubMode={rocketSubMode}
          bpBulletMassG={bpBulletMassG}
          bpBulletSpeedMs={bpBulletSpeedMs}
          bpBlockMassKg={bpBlockMassKg}
          bpLengthM={bpLengthM}
          rktM0Kg={rktM0Kg}
          rktDryMassKg={rktDryMassKg}
          rktVexMs={rktVexMs}
          rktBurnRateKgS={rktBurnRateKgS}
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
