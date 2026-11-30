import { useEffect, useState } from 'react';
import { SIMULATIONS, getSimulationById } from '../../content/registry';
import type { SimulationId } from '../../types/physics';
import {
  constantForceWork,
  effectivePotentialKepler,
  lineIntegralPathComparison,
  mechanicalEnergyRamp,
  potentialWellAnalysis,
  powerAndEfficiency,
  variableSpringWork,
  workEnergyTheoremStep,
} from '../../services/physics/workEnergyMath';
import { formatNum } from '../../services/physics/vectorMath';
import { MathBlock } from '../../components/equations/MathText';
import { ParamControl } from '../../components/simulation/ParamControl';
import {
  type DisplayOptionsState,
  SimulationWorkspace,
} from '../../components/simulation/SimulationWorkspace';
import { WorkEnergyCanvas, type WorkEnergyCanvasMode } from './WorkEnergyCanvas';

interface WorkEnergyLabProps {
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

export function WorkEnergyLab({
  activeSimId,
  onChangeSimId,
  onNavigateTopicTitle,
}: WorkEnergyLabProps) {
  const sims7 = SIMULATIONS.filter((s) => s.chapterId === 'work-energy');
  const simConfig =
    sims7.find((s) => s.id === activeSimId) ??
    getSimulationById('energy-work-theorem') ??
    sims7[0];

  const [displayOptions, setDisplayOptions] = useState<DisplayOptionsState>(DEFAULT_DISPLAY);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [tNow, setTNow] = useState(1.8);

  // Mode 1: Work & Kinetic Energy
  const [workSubMode, setWorkSubMode] = useState<'constant' | 'integral'>('constant');
  const [constMassKg, setConstMassKg] = useState(4.0);
  const [constVInitMs, setConstVInitMs] = useState(2.0);
  const [constForceN, setConstForceN] = useState(35);
  const [constAngleDeg, setConstAngleDeg] = useState(37);
  const [constDispM, setConstDispM] = useState(6.0);
  const [springK, setSpringK] = useState(160);
  const [pathXEndM, setPathXEndM] = useState(3.0);
  const [pathYEndM, setPathYEndM] = useState(4.0);
  const [pathFrictionN, setPathFrictionN] = useState(5.0);

  // Mode 2: Potential Energy Wells
  const [wellA, setWellA] = useState(0.5);
  const [wellB, setWellB] = useState(3.0);
  const [wellEnergyJ, setWellEnergyJ] = useState(-2.0);
  const [wellProbeX, setWellProbeX] = useState(1.6);

  // Mode 3: Conservation & Dissipation Ramp
  const [rampMassKg, setRampMassKg] = useState(2.0);
  const [rampHeightM, setRampHeightM] = useState(5.0);
  const [rampAngleDeg, setRampAngleDeg] = useState(35);
  const [rampMuK, setRampMuK] = useState(0.15);
  const [rampSpringK, setRampSpringK] = useState(400);

  // Mode 4: Power & Effective Potential
  const [powerSubMode, setPowerSubMode] = useState<'power' | 'effective'>('effective');
  const [powForceN, setPowForceN] = useState(120);
  const [powVelMs, setPowVelMs] = useState(8.0);
  const [powAngleDeg, setPowAngleDeg] = useState(0);
  const [powEff, setPowEff] = useState(0.8);
  const [effMassKg, setEffMassKg] = useState(1.0);
  const [effKG, setEffKG] = useState(12.0);
  const [effAngMomL, setEffAngMomL] = useState(6.0);
  const [effEnergyJ, setEffEnergyJ] = useState(-1.4);

  useEffect(() => {
    setIsPlaying(false);
    setTNow(simConfig.id === 'energy-conservation-dissipation' ? 2.8 : 1.8);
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

  // Gently oscillate probe inside potential well when playing
  const ptForPlay = potentialWellAnalysis(wellA, wellB, wellProbeX, wellEnergyJ);
  const activeProbeX = isPlaying && simConfig.id === 'energy-potential-wells'
    ? (() => {
        const xMid = 0.5 * (ptForPlay.turningPointInnerX + ptForPlay.turningPointOuterX);
        const amp = Math.max(0.05, 0.5 * (ptForPlay.turningPointOuterX - ptForPlay.turningPointInnerX));
        if (wellEnergyJ >= 0) {
          return Number((ptForPlay.turningPointOuterX * Math.cos(tNow * 2.1)).toFixed(2));
        }
        return Number((xMid + amp * Math.cos(tNow * 2.6)).toFixed(2));
      })()
    : wellProbeX;

  const handleReset = () => {
    setDisplayOptions(DEFAULT_DISPLAY);
    setIsPlaying(false);
    setSpeed(1);
    if (simConfig.id === 'energy-work-theorem') {
      setWorkSubMode('constant');
      setConstMassKg(4.0);
      setConstVInitMs(2.0);
      setConstForceN(35);
      setConstAngleDeg(37);
      setConstDispM(6.0);
      setSpringK(160);
      setPathXEndM(3.0);
      setPathYEndM(4.0);
      setPathFrictionN(5.0);
      setTNow(1.8);
    } else if (simConfig.id === 'energy-potential-wells') {
      setWellA(0.5);
      setWellB(3.0);
      setWellEnergyJ(-2.0);
      setWellProbeX(1.6);
      setTNow(1.2);
    } else if (simConfig.id === 'energy-conservation-dissipation') {
      setRampMassKg(2.0);
      setRampHeightM(5.0);
      setRampAngleDeg(35);
      setRampMuK(0.15);
      setRampSpringK(400);
      setTNow(2.8);
    } else {
      setPowerSubMode('effective');
      setPowForceN(120);
      setPowVelMs(8.0);
      setPowAngleDeg(0);
      setPowEff(0.8);
      setEffMassKg(1.0);
      setEffKG(12.0);
      setEffAngMomL(6.0);
      setEffEnergyJ(-1.4);
      setTNow(1.5);
    }
  };

  const renderByMode = () => {
    if (simConfig.id === 'energy-work-theorem') {
      const cRes = constantForceWork(constForceN, constDispM, constAngleDeg);
      const wet = workEnergyTheoremStep(constMassKg, constVInitMs, cRes.workJ);
      const spRes = variableSpringWork(springK, 0, 1.2);
      const pathRes = lineIntegralPathComparison(pathXEndM, pathYEndM, springK, 19.6, pathFrictionN);

      return {
        leftControls: (
          <div className="space-y-3">
            <div className="inline-flex w-full p-1 rounded-lg bg-slate-100" role="group" aria-label="Work mode selector">
              <button
                type="button"
                onClick={() => setWorkSubMode('constant')}
                className={`flex-1 py-1.5 rounded-md text-xs font-semibold transition-colors ${
                  workSubMode === 'constant' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
                }`}
              >
                Constant &amp; ΔK
              </button>
              <button
                type="button"
                onClick={() => setWorkSubMode('integral')}
                className={`flex-1 py-1.5 rounded-md text-xs font-semibold transition-colors ${
                  workSubMode === 'integral' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
                }`}
              >
                Integrals &amp; Paths
              </button>
            </div>

            {workSubMode === 'constant' ? (
              <>
                <ParamControl
                  id="we-force"
                  label="Applied Force F"
                  value={constForceN}
                  min={0}
                  max={80}
                  step={5}
                  unit="N"
                  onChange={setConstForceN}
                />
                <ParamControl
                  id="we-angle"
                  label="Force Angle θ"
                  value={constAngleDeg}
                  min={0}
                  max={180}
                  step={1}
                  unit="°"
                  onChange={setConstAngleDeg}
                />
                <ParamControl
                  id="we-disp"
                  label="Displacement d"
                  value={constDispM}
                  min={1}
                  max={12}
                  step={0.5}
                  unit="m"
                  onChange={setConstDispM}
                />
                <ParamControl
                  id="we-mass"
                  label="Block Mass m"
                  value={constMassKg}
                  min={1}
                  max={12}
                  step={0.5}
                  unit="kg"
                  onChange={setConstMassKg}
                />
                <ParamControl
                  id="we-vi"
                  label="Initial Speed v₁"
                  value={constVInitMs}
                  min={0}
                  max={10}
                  step={0.5}
                  unit="m/s"
                  onChange={setConstVInitMs}
                />
              </>
            ) : (
              <>
                <ParamControl
                  id="we-k"
                  label="Spring Stiffness k"
                  value={springK}
                  min={40}
                  max={300}
                  step={10}
                  unit="N/m"
                  onChange={setSpringK}
                />
                <ParamControl
                  id="we-px"
                  label="Endpoint Δx"
                  value={pathXEndM}
                  min={1}
                  max={6}
                  step={0.5}
                  unit="m"
                  onChange={setPathXEndM}
                />
                <ParamControl
                  id="we-py"
                  label="Endpoint Δy"
                  value={pathYEndM}
                  min={1}
                  max={6}
                  step={0.5}
                  unit="m"
                  onChange={setPathYEndM}
                />
                <ParamControl
                  id="we-fk"
                  label="Kinetic Friction fₖ"
                  value={pathFrictionN}
                  min={0}
                  max={15}
                  step={1}
                  unit="N"
                  onChange={setPathFrictionN}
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
                  setWorkSubMode('constant');
                  setConstForceN(40);
                  setConstAngleDeg(90);
                  setConstVInitMs(3.0);
                  setTNow(2.4);
                }}
                className="px-2.5 py-1 rounded-md border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-medium text-slate-700"
              >
                Perpendicular Zero Work
              </button>
              <button
                type="button"
                onClick={() => {
                  setWorkSubMode('constant');
                  setConstForceN(30);
                  setConstAngleDeg(180);
                  setConstDispM(4);
                  setConstMassKg(4);
                  setConstVInitMs(8);
                  setTNow(2.8);
                }}
                className="px-2.5 py-1 rounded-md border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-medium text-slate-700"
              >
                Opposing Braking Work
              </button>
              <button
                type="button"
                onClick={() => {
                  setWorkSubMode('integral');
                  setPathXEndM(3);
                  setPathYEndM(4);
                  setPathFrictionN(5);
                  setTNow(2.8);
                }}
                className="px-2.5 py-1 rounded-md border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-medium text-slate-700"
              >
                3–4–5 Path Comparison
              </button>
            </div>
          </div>
        ),
        rightCalculations:
          workSubMode === 'constant' ? (
            <div className="space-y-2.5 text-xs">
              <div className="p-2.5 rounded-lg bg-blue-50/70 border border-blue-200 space-y-1">
                <div className="text-blue-900 font-semibold">Work Output</div>
                <MathBlock latex={`W = ${formatNum(cRes.workJ, 1)}\\text{ J}`} displayMode={false} />
                <div>
                  <MathBlock latex={`F_\\parallel = ${formatNum(cRes.parallelForceN, 1)}\\text{ N}`} displayMode={false} />
                </div>
              </div>
              <div className="p-2.5 rounded-lg bg-emerald-50/70 border border-emerald-200 space-y-1">
                <div className="text-emerald-900 font-semibold">Kinetic Energy Change</div>
                <MathBlock latex={`K_1 = ${formatNum(wet.kInitialJ, 1)}\\text{ J},\\; K_2 = ${formatNum(wet.kFinalJ, 1)}\\text{ J}`} displayMode={false} />
                <div>
                  <MathBlock latex={`v_f = ${formatNum(wet.vFinalMs, 2)}\\text{ m/s}`} displayMode={false} />
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-2.5 text-xs">
              <div className="p-2.5 rounded-lg bg-blue-50/70 border border-blue-200 space-y-1">
                <div className="text-blue-900 font-semibold">Conservative vs. Friction</div>
                <MathBlock latex={`W_{c,A} = W_{c,B} = ${formatNum(pathRes.conservativeWorkPathAJ, 1)}\\text{ J}`} displayMode={false} />
                <div>
                  <MathBlock latex={`W_{f,A} = ${formatNum(pathRes.nonConservativeWorkPathAJ, 1)}\\text{ J}`} displayMode={false} />
                </div>
                <div>
                  <MathBlock latex={`W_{f,B} = ${formatNum(pathRes.nonConservativeWorkPathBJ, 1)}\\text{ J}`} displayMode={false} />
                </div>
              </div>
              <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 space-y-1">
                <div className="text-slate-700 font-semibold">Spring Integral (to 1.2 m)</div>
                <MathBlock latex={`W_{\\text{ext}} = ${formatNum(spRes.workByExternalJ, 1)}\\text{ J}`} displayMode={false} />
              </div>
            </div>
          ),
      };
    }

    if (simConfig.id === 'energy-potential-wells') {
      const pt = potentialWellAnalysis(wellA, wellB, activeProbeX, wellEnergyJ);
      return {
        leftControls: (
          <div className="space-y-3">
            <ParamControl
              id="we-wa"
              label="Quartic Coefficient a"
              value={wellA}
              min={0.2}
              max={1.5}
              step={0.1}
              unit="J/m⁴"
              onChange={setWellA}
            />
            <ParamControl
              id="we-wb"
              label="Quadratic Coefficient b"
              value={wellB}
              min={0.5}
              max={6.0}
              step={0.5}
              unit="J/m²"
              onChange={setWellB}
            />
            <ParamControl
              id="we-we"
              label="Total Energy E"
              value={wellEnergyJ}
              min={-8}
              max={10}
              step={0.5}
              unit="J"
              onChange={setWellEnergyJ}
            />
            <ParamControl
              id="we-wx"
              label="Particle Position x"
              value={activeProbeX}
              min={-2.8}
              max={2.8}
              step={0.1}
              unit="m"
              onChange={setWellProbeX}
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
                  setWellA(0.5);
                  setWellB(3.0);
                  setWellEnergyJ(-2.5);
                  setWellProbeX(1.7);
                }}
                className="px-2.5 py-1 rounded-md border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-medium text-slate-700"
              >
                Trapped in Right Well
              </button>
              <button
                type="button"
                onClick={() => {
                  setWellA(0.5);
                  setWellB(3.0);
                  setWellEnergyJ(3.5);
                  setWellProbeX(0.0);
                }}
                className="px-2.5 py-1 rounded-md border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-medium text-slate-700"
              >
                Barrier Crossed (E &gt; 0)
              </button>
            </div>
          </div>
        ),
        rightCalculations: (
          <div className="space-y-2.5 text-xs">
            <div className="p-2.5 rounded-lg bg-blue-50/70 border border-blue-200 space-y-1">
              <div className="text-blue-900 font-semibold">State at x = {formatNum(activeProbeX, 2)} m</div>
              <MathBlock latex={`U(x) = ${formatNum(pt.uJ, 2)}\\text{ J}`} displayMode={false} />
              <div>
                <MathBlock latex={`K = ${formatNum(pt.kineticJ, 2)}\\text{ J}`} displayMode={false} />
              </div>
              <div>
                <MathBlock latex={`F_x = -\\frac{dU}{dx} = ${formatNum(pt.forceN, 2)}\\text{ N}`} displayMode={false} />
              </div>
            </div>
            <div className="p-2.5 rounded-lg bg-emerald-50/70 border border-emerald-200 space-y-1">
              <div className="text-emerald-900 font-semibold">Well Geometry</div>
              <MathBlock latex={`x_{\\text{eq}} = \\pm ${formatNum(pt.xEqPosM, 2)}\\text{ m}`} displayMode={false} />
              <div>
                <MathBlock latex={`U_{\\min} = ${formatNum(pt.minWellEnergyJ, 2)}\\text{ J}`} displayMode={false} />
              </div>
            </div>
          </div>
        ),
      };
    }

    if (simConfig.id === 'energy-conservation-dissipation') {
      const res = mechanicalEnergyRamp(rampMassKg, rampHeightM, 0, rampAngleDeg, rampMuK, rampSpringK);
      return {
        leftControls: (
          <div className="space-y-3">
            <ParamControl
              id="we-rm"
              label="Block Mass m"
              value={rampMassKg}
              min={0.5}
              max={8}
              step={0.5}
              unit="kg"
              onChange={setRampMassKg}
            />
            <ParamControl
              id="we-rh"
              label="Initial Height h"
              value={rampHeightM}
              min={1}
              max={8}
              step={0.5}
              unit="m"
              onChange={setRampHeightM}
            />
            <ParamControl
              id="we-rdeg"
              label="Ramp Angle θ"
              value={rampAngleDeg}
              min={15}
              max={60}
              step={1}
              unit="°"
              onChange={setRampAngleDeg}
            />
            <ParamControl
              id="we-rmu"
              label="Ramp Friction μₖ"
              value={rampMuK}
              min={0}
              max={0.5}
              step={0.05}
              unit=""
              onChange={setRampMuK}
            />
            <ParamControl
              id="we-rk"
              label="Bumper Spring k"
              value={rampSpringK}
              min={100}
              max={800}
              step={50}
              unit="N/m"
              onChange={setRampSpringK}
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
                  setRampMuK(0);
                  setRampHeightM(5);
                  setRampSpringK(400);
                  setTNow(2.8);
                }}
                className="px-2.5 py-1 rounded-md border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-medium text-slate-700"
              >
                Ideal Frictionless (μₖ = 0)
              </button>
              <button
                type="button"
                onClick={() => {
                  setRampMuK(0.35);
                  setRampAngleDeg(30);
                  setRampHeightM(5);
                  setTNow(2.8);
                }}
                className="px-2.5 py-1 rounded-md border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-medium text-slate-700"
              >
                Heavy Friction Damping
              </button>
            </div>
          </div>
        ),
        rightCalculations: (
          <div className="space-y-2.5 text-xs">
            <div className="p-2.5 rounded-lg bg-blue-50/70 border border-blue-200 space-y-1">
              <div className="text-blue-900 font-semibold">Energy Budget</div>
              <MathBlock latex={`E_{\\text{init}} = ${formatNum(res.totalMechanicalInitialJ, 1)}\\text{ J}`} displayMode={false} />
              <div>
                <MathBlock latex={`\\Delta E_{\\text{th}} = ${formatNum(res.thermalLossJ, 1)}\\text{ J}`} displayMode={false} />
              </div>
              <div>
                <MathBlock latex={`E_{\\text{after}} = ${formatNum(res.totalMechanicalAfterRampJ, 1)}\\text{ J}`} displayMode={false} />
              </div>
            </div>
            <div className="p-2.5 rounded-lg bg-emerald-50/70 border border-emerald-200 space-y-1">
              <div className="text-emerald-900 font-semibold">Bottom Speed &amp; Spring</div>
              <MathBlock latex={`v_{\\text{bottom}} = ${formatNum(res.vBottomMs, 2)}\\text{ m/s}`} displayMode={false} />
              <div>
                <MathBlock latex={`x_{\\max} = ${formatNum(res.maxSpringCompressionM, 3)}\\text{ m}`} displayMode={false} />
              </div>
            </div>
          </div>
        ),
      };
    }

    // Mode 4: Power & Effective Potential
    const pRes = powerAndEfficiency(powForceN, powVelMs, powAngleDeg, powEff);
    const rEq = (effAngMomL * effAngMomL) / (effMassKg * effKG);
    const effRes = effectivePotentialKepler(effMassKg, effKG, effAngMomL, rEq, effEnergyJ);

    return {
      leftControls: (
        <div className="space-y-3">
          <div className="inline-flex w-full p-1 rounded-lg bg-slate-100" role="group" aria-label="Power or effective potential sub-mode">
            <button
              type="button"
              onClick={() => setPowerSubMode('effective')}
              className={`flex-1 py-1.5 rounded-md text-xs font-semibold transition-colors ${
                powerSubMode === 'effective' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
              }`}
            >
              Effective Potential (7.17)
            </button>
            <button
              type="button"
              onClick={() => setPowerSubMode('power')}
              className={`flex-1 py-1.5 rounded-md text-xs font-semibold transition-colors ${
                powerSubMode === 'power' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
              }`}
            >
              Power &amp; η (7.15)
            </button>
          </div>

          {powerSubMode === 'power' ? (
            <>
              <ParamControl
                id="we-pf"
                label="Drive Force F"
                value={powForceN}
                min={20}
                max={250}
                step={10}
                unit="N"
                onChange={setPowForceN}
              />
              <ParamControl
                id="we-pv"
                label="Speed v"
                value={powVelMs}
                min={1}
                max={20}
                step={0.5}
                unit="m/s"
                onChange={setPowVelMs}
              />
              <ParamControl
                id="we-pang"
                label="Angle θ"
                value={powAngleDeg}
                min={0}
                max={75}
                step={1}
                unit="°"
                onChange={setPowAngleDeg}
              />
              <ParamControl
                id="we-peff"
                label="Efficiency η"
                value={powEff}
                min={0.25}
                max={1.0}
                step={0.05}
                unit=""
                onChange={setPowEff}
              />
            </>
          ) : (
            <>
              <ParamControl
                id="we-ekg"
                label="Gravity Strength kG"
                value={effKG}
                min={4}
                max={24}
                step={1}
                unit="N·m²"
                onChange={setEffKG}
              />
              <ParamControl
                id="we-el"
                label="Angular Momentum L"
                value={effAngMomL}
                min={3}
                max={10}
                step={0.5}
                unit="J·s"
                onChange={setEffAngMomL}
              />
              <ParamControl
                id="we-ee"
                label="Total Energy E"
                value={effEnergyJ}
                min={-4.0}
                max={2.0}
                step={0.1}
                unit="J"
                onChange={setEffEnergyJ}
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
                setPowerSubMode('effective');
                setEffMassKg(1.0);
                setEffKG(12.0);
                setEffAngMomL(6.0);
                setEffEnergyJ(-2.0);
              }}
              className="px-2.5 py-1 rounded-md border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-medium text-slate-700"
            >
              Circular Orbit (E = Uₘᵢₙ)
            </button>
            <button
              type="button"
              onClick={() => {
                setPowerSubMode('effective');
                setEffMassKg(1.0);
                setEffKG(12.0);
                setEffAngMomL(6.0);
                setEffEnergyJ(-1.1);
              }}
              className="px-2.5 py-1 rounded-md border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-medium text-slate-700"
            >
              Bound Ellipse
            </button>
            <button
              type="button"
              onClick={() => {
                setPowerSubMode('power');
                setPowForceN(150);
                setPowVelMs(10);
                setPowAngleDeg(0);
                setPowEff(0.75);
              }}
              className="px-2.5 py-1 rounded-md border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-medium text-slate-700"
            >
              Motor Drive (75% η)
            </button>
          </div>
        </div>
      ),
      rightCalculations:
        powerSubMode === 'power' ? (
          <div className="space-y-2.5 text-xs">
            <div className="p-2.5 rounded-lg bg-emerald-50/70 border border-emerald-200 space-y-1">
              <div className="text-emerald-900 font-semibold">Mechanical Power Output</div>
              <MathBlock latex={`P_{\\text{out}} = ${formatNum(pRes.instantPowerW, 0)}\\text{ W}`} displayMode={false} />
              <div>
                <MathBlock latex={`P_{\\text{loss}} = ${formatNum(pRes.wasteHeatW, 0)}\\text{ W}`} displayMode={false} />
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-2.5 text-xs">
            <div className="p-2.5 rounded-lg bg-blue-50/70 border border-blue-200 space-y-1">
              <div className="text-blue-900 font-semibold">Orbital Equilibrium</div>
              <MathBlock latex={`r_0 = ${formatNum(effRes.rCircularEqM, 2)}\\text{ m}`} displayMode={false} />
              <div>
                <MathBlock latex={`U_{\\text{eff,min}} = ${formatNum(effRes.uEffMinJ, 2)}\\text{ J}`} displayMode={false} />
              </div>
              <div>
                <MathBlock latex={`\\text{Regime: } \\text{${effRes.orbitRegime}}`} displayMode={false} />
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
      allSimulations={sims7}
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
        <WorkEnergyCanvas
          mode={simConfig.id as WorkEnergyCanvasMode}
          tNow={tNow}
          workSubMode={workSubMode}
          constMassKg={constMassKg}
          constVInitMs={constVInitMs}
          constForceN={constForceN}
          constAngleDeg={constAngleDeg}
          constDispM={constDispM}
          springK={springK}
          pathXEndM={pathXEndM}
          pathYEndM={pathYEndM}
          pathFrictionN={pathFrictionN}
          wellA={wellA}
          wellB={wellB}
          wellEnergyJ={wellEnergyJ}
          wellProbeX={activeProbeX}
          rampMassKg={rampMassKg}
          rampHeightM={rampHeightM}
          rampAngleDeg={rampAngleDeg}
          rampMuK={rampMuK}
          rampSpringK={rampSpringK}
          powerSubMode={powerSubMode}
          powForceN={powForceN}
          powVelMs={powVelMs}
          powAngleDeg={powAngleDeg}
          powEff={powEff}
          effMassKg={effMassKg}
          effKG={effKG}
          effAngMomL={effAngMomL}
          effEnergyJ={effEnergyJ}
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
