import { useEffect, useState } from 'react';
import { SIMULATIONS, getSimulationById } from '../../content/registry';
import type { SimulationId } from '../../types/physics';
import {
  solveCyclicTableSystem,
  solveDoublePendulumRK4,
  solveEmLagrangianCycloid,
  solveSliderCrankKinematics,
  solveSlidingWedge,
  solveSphereDetachment,
  solveSpringPendulumRK4,
  solveVirtualWorkLever,
} from '../../services/physics/lagrangianMechanicsMath';
import { formatNum } from '../../services/physics/vectorMath';
import { MathBlock } from '../../components/equations/MathText';
import { ParamControl } from '../../components/simulation/ParamControl';
import {
  type DisplayOptionsState,
  SimulationWorkspace,
} from '../../components/simulation/SimulationWorkspace';
import {
  type ConstraintsFocusMode,
  type CoordsFocusMode,
  type CyclicEmFocusMode,
  type LagrangianCanvasMode,
  LagrangianMechanicsCanvas,
  type PendulumsFocusMode,
} from './LagrangianMechanicsCanvas';

interface LagrangianMechanicsLabProps {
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

export function LagrangianMechanicsLab({
  activeSimId,
  onChangeSimId,
  onNavigateTopicTitle,
}: LagrangianMechanicsLabProps) {
  const sims24 = SIMULATIONS.filter((s) => s.chapterId === 'lagrangian-mechanics');
  const simConfig =
    sims24.find((s) => s.id === activeSimId) ??
    getSimulationById('lm-coords-virtual-work') ??
    sims24[0];

  const [displayOptions, setDisplayOptions] = useState<DisplayOptionsState>(DEFAULT_DISPLAY);
  const [isPlaying, setIsPlaying] = useState(true);
  const [animationSpeed, setAnimationSpeed] = useState(1);
  const [timeS, setTimeS] = useState(0);

  // 1. Generalized Coordinates & Virtual Work
  const [coordsFocus, setCoordsFocus] = useState<CoordsFocusMode>('slider-crank');
  const [crankRadiusM, setCrankRadiusM] = useState(0.5);
  const [rodLengthM, setRodLengthM] = useState(1.2);
  const [crankThetaDeg, setCrankThetaDeg] = useState(60);
  const [crankOmegaRadS, setCrankOmegaRadS] = useState(1.6);
  const [sliderForceN, setSliderForceN] = useState(80);

  const [leverForceLeftN, setLeverForceLeftN] = useState(60);
  const [leverForceRightN, setLeverForceRightN] = useState(40);
  const [leverArmLeftM, setLeverArmLeftM] = useState(1.2);
  const [leverArmRightM, setLeverArmRightM] = useState(1.8);
  const [virtualDeltaThetaDeg, setVirtualDeltaThetaDeg] = useState(6);

  // 2. Constraints & Multipliers
  const [constraintsFocus, setConstraintsFocus] = useState<ConstraintsFocusMode>('sphere-detachment');
  const [domeRadiusM, setDomeRadiusM] = useState(1.5);
  const [domeThetaDeg, setDomeThetaDeg] = useState(30);
  const [domeTheta0Deg, setDomeTheta0Deg] = useState(0);
  const [domeMassKg, setDomeMassKg] = useState(1.2);

  const [wedgeMassKg, setWedgeMassKg] = useState(6.0);
  const [blockMassKg, setBlockMassKg] = useState(2.0);
  const [wedgeAngleDeg, setWedgeAngleDeg] = useState(30);

  // 3. Cyclic Coordinates, Energy & EM
  const [cyclicEmFocus, setCyclicEmFocus] = useState<CyclicEmFocusMode>('cyclic-table');
  const [tableMassKg, setTableMassKg] = useState(1.0);
  const [hangingMassKg, setHangingMassKg] = useState(2.0);
  const [tableR0M, setTableR0M] = useState(0.8);
  const [tablePTheta, setTablePTheta] = useState(3.2);

  const [emChargeC, setEmChargeC] = useState(1.0);
  const [emMassKg, setEmMassKg] = useState(1.0);
  const [emFieldEyVm, setEmFieldEyVm] = useState(6.0);
  const [emFieldBzT, setEmFieldBzT] = useState(1.5);
  const [emVx0Ms, setEmVx0Ms] = useState(1.0);

  // 4. Pendulums & Coupled Systems
  const [pendulumsFocus, setPendulumsFocus] = useState<PendulumsFocusMode>('spring-pendulum');
  const [spMassKg, setSpMassKg] = useState(1.0);
  const [spK, setSpK] = useState(40);
  const [spL0M, setSpL0M] = useState(0.8);
  const [spR0M, setSpR0M] = useState(1.15);
  const [spTheta0Deg, setSpTheta0Deg] = useState(25);

  const [dpMass1Kg, setDpMass1Kg] = useState(1.2);
  const [dpMass2Kg, setDpMass2Kg] = useState(1.0);
  const [dpL1M, setDpL1M] = useState(1.0);
  const [dpL2M, setDpL2M] = useState(1.0);
  const [dpTheta1Deg, setDpTheta1Deg] = useState(110);
  const [dpTheta2Deg, setDpTheta2Deg] = useState(145);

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

  const handleReset = () => {
    setTimeS(0);
    setCrankRadiusM(0.5);
    setRodLengthM(1.2);
    setCrankThetaDeg(60);
    setCrankOmegaRadS(1.6);
    setSliderForceN(80);
    setLeverForceLeftN(60);
    setLeverForceRightN(40);
    setLeverArmLeftM(1.2);
    setLeverArmRightM(1.8);
    setVirtualDeltaThetaDeg(6);
    setDomeRadiusM(1.5);
    setDomeThetaDeg(30);
    setDomeTheta0Deg(0);
    setDomeMassKg(1.2);
    setWedgeMassKg(6.0);
    setBlockMassKg(2.0);
    setWedgeAngleDeg(30);
    setTableMassKg(1.0);
    setHangingMassKg(2.0);
    setTableR0M(0.8);
    setTablePTheta(3.2);
    setEmChargeC(1.0);
    setEmMassKg(1.0);
    setEmFieldEyVm(6.0);
    setEmFieldBzT(1.5);
    setEmVx0Ms(1.0);
    setSpMassKg(1.0);
    setSpK(40);
    setSpL0M(0.8);
    setSpR0M(1.15);
    setSpTheta0Deg(25);
    setDpMass1Kg(1.2);
    setDpMass2Kg(1.0);
    setDpL1M(1.0);
    setDpL2M(1.0);
    setDpTheta1Deg(110);
    setDpTheta2Deg(145);
  };

  const effCrankDeg =
    ((crankThetaDeg + (isPlaying ? timeS * crankOmegaRadS * (180 / Math.PI) : 0)) % 360 + 360) % 360;
  const crankRes = solveSliderCrankKinematics(
    crankRadiusM,
    rodLengthM,
    effCrankDeg,
    crankOmegaRadS,
    sliderForceN
  );
  const leverRes = solveVirtualWorkLever(
    leverForceLeftN,
    leverForceRightN,
    leverArmLeftM,
    leverArmRightM,
    virtualDeltaThetaDeg
  );
  const domeRes = solveSphereDetachment(domeRadiusM, domeThetaDeg, domeTheta0Deg, domeMassKg);
  const wedgeRes = solveSlidingWedge(blockMassKg, wedgeMassKg, wedgeAngleDeg);
  const cyclicRes = solveCyclicTableSystem(tableMassKg, hangingMassKg, tableR0M, 0, tablePTheta, 8, 240);
  const emRes = solveEmLagrangianCycloid(emChargeC, emMassKg, emFieldEyVm, emFieldBzT, emVx0Ms, 0, 6, 240);
  const springRes = solveSpringPendulumRK4(spMassKg, spK, spL0M, spR0M, spTheta0Deg, 10, 320);
  const doubleRes = solveDoublePendulumRK4(dpMass1Kg, dpMass2Kg, dpL1M, dpL2M, dpTheta1Deg, dpTheta2Deg, 10, 400);

  const controls = (
    <div className="space-y-4">
      {simConfig.id === 'lm-coords-virtual-work' && (
        <>
          <div className="grid grid-cols-2 gap-1.5">
            {(
              [
                { id: 'slider-crank', label: 'Slider-Crank' },
                { id: 'virtual-work', label: 'Virtual Work' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setCoordsFocus(tab.id)}
                className={`px-2 py-1.5 rounded border text-[11px] font-medium ${
                  coordsFocus === tab.id
                    ? 'bg-blue-600 text-white border-blue-600'
                    : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
          {coordsFocus === 'slider-crank' ? (
            <>
              <ParamControl id="lm-cr" label="Crank radius r₁" value={crankRadiusM} min={0.25} max={0.8} step={0.05} unit="m" onChange={setCrankRadiusM} />
              <ParamControl id="lm-cl" label="Rod length r₂" value={rodLengthM} min={0.9} max={2.0} step={0.05} unit="m" onChange={setRodLengthM} />
              <ParamControl id="lm-cth" label="Base crank θ₁" value={crankThetaDeg} min={0} max={360} step={5} unit="°" onChange={setCrankThetaDeg} />
              <ParamControl id="lm-cw" label="Crank speed θ̇₁" value={crankOmegaRadS} min={0.4} max={4.0} step={0.2} unit="rad/s" onChange={setCrankOmegaRadS} />
              <ParamControl id="lm-cf" label="Piston load F_x" value={sliderForceN} min={20} max={200} step={10} unit="N" onChange={setSliderForceN} />
            </>
          ) : (
            <>
              <ParamControl id="lm-lf1" label="Left load F₁" value={leverForceLeftN} min={10} max={120} step={5} unit="N" onChange={setLeverForceLeftN} />
              <ParamControl id="lm-lf2" label="Right load F₂" value={leverForceRightN} min={10} max={120} step={5} unit="N" onChange={setLeverForceRightN} />
              <ParamControl id="lm-ll1" label="Left arm l₁" value={leverArmLeftM} min={0.5} max={2.5} step={0.1} unit="m" onChange={setLeverArmLeftM} />
              <ParamControl id="lm-ll2" label="Right arm l₂" value={leverArmRightM} min={0.5} max={2.5} step={0.1} unit="m" onChange={setLeverArmRightM} />
              <ParamControl id="lm-ldth" label="Virtual tilt δθ" value={virtualDeltaThetaDeg} min={-12} max={12} step={1} unit="°" onChange={setVirtualDeltaThetaDeg} />
            </>
          )}
        </>
      )}

      {simConfig.id === 'lm-constraints-multipliers' && (
        <>
          <div className="grid grid-cols-2 gap-1.5">
            {(
              [
                { id: 'sphere-detachment', label: 'Dome Multiplier' },
                { id: 'sliding-wedge', label: 'Sliding Wedge' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setConstraintsFocus(tab.id)}
                className={`px-2 py-1.5 rounded border text-[11px] font-medium ${
                  constraintsFocus === tab.id
                    ? 'bg-blue-600 text-white border-blue-600'
                    : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
          {constraintsFocus === 'sphere-detachment' ? (
            <>
              <ParamControl id="lm-dr" label="Dome radius R" value={domeRadiusM} min={0.6} max={3.0} step={0.1} unit="m" onChange={setDomeRadiusM} />
              <ParamControl id="lm-dth" label="Inspect angle θ" value={domeThetaDeg} min={0} max={75} step={1} unit="°" onChange={setDomeThetaDeg} />
              <ParamControl id="lm-dth0" label="Release angle θ₀" value={domeTheta0Deg} min={0} max={35} step={1} unit="°" onChange={setDomeTheta0Deg} />
              <ParamControl id="lm-dm" label="Particle mass m" value={domeMassKg} min={0.4} max={4.0} step={0.2} unit="kg" onChange={setDomeMassKg} />
            </>
          ) : (
            <>
              <ParamControl id="lm-wm" label="Wedge mass M" value={wedgeMassKg} min={1.0} max={12.0} step={0.5} unit="kg" onChange={setWedgeMassKg} />
              <ParamControl id="lm-bm" label="Block mass m" value={blockMassKg} min={0.5} max={6.0} step={0.25} unit="kg" onChange={setBlockMassKg} />
              <ParamControl id="lm-wa" label="Incline angle α" value={wedgeAngleDeg} min={15} max={60} step={1} unit="°" onChange={setWedgeAngleDeg} />
            </>
          )}
        </>
      )}

      {simConfig.id === 'lm-cyclic-energy-em' && (
        <>
          <div className="grid grid-cols-2 gap-1.5">
            {(
              [
                { id: 'cyclic-table', label: 'Cyclic Orbit' },
                { id: 'em-cyclotron', label: 'E×B Lagrangian' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setCyclicEmFocus(tab.id)}
                className={`px-2 py-1.5 rounded border text-[11px] font-medium ${
                  cyclicEmFocus === tab.id
                    ? 'bg-blue-600 text-white border-blue-600'
                    : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
          {cyclicEmFocus === 'cyclic-table' ? (
            <>
              <ParamControl id="lm-tm" label="Table mass m" value={tableMassKg} min={0.5} max={3.0} step={0.1} unit="kg" onChange={setTableMassKg} />
              <ParamControl id="lm-hm" label="Hanging mass M" value={hangingMassKg} min={0.5} max={5.0} step={0.25} unit="kg" onChange={setHangingMassKg} />
              <ParamControl id="lm-tr0" label="Initial radius r₀" value={tableR0M} min={0.4} max={1.6} step={0.05} unit="m" onChange={setTableR0M} />
              <ParamControl id="lm-tpth" label="Momentum p_θ" value={tablePTheta} min={1.0} max={8.0} step={0.2} unit="kg·m²/s" onChange={setTablePTheta} />
            </>
          ) : (
            <>
              <ParamControl id="lm-eq" label="Charge q" value={emChargeC} min={0.4} max={3.0} step={0.2} unit="C" onChange={setEmChargeC} />
              <ParamControl id="lm-em" label="Mass m" value={emMassKg} min={0.5} max={3.0} step={0.25} unit="kg" onChange={setEmMassKg} />
              <ParamControl id="lm-ey" label="Electric field E_y" value={emFieldEyVm} min={1.0} max={12.0} step={0.5} unit="V/m" onChange={setEmFieldEyVm} />
              <ParamControl id="lm-bz" label="Magnetic field B_z" value={emFieldBzT} min={0.5} max={4.0} step={0.25} unit="T" onChange={setEmFieldBzT} />
              <ParamControl id="lm-vx0" label="Initial vₓ₀" value={emVx0Ms} min={-4.0} max={4.0} step={0.5} unit="m/s" onChange={setEmVx0Ms} />
            </>
          )}
        </>
      )}

      {simConfig.id === 'lm-pendulums-coupled' && (
        <>
          <div className="grid grid-cols-2 gap-1.5">
            {(
              [
                { id: 'spring-pendulum', label: 'Spring Pendulum' },
                { id: 'double-pendulum', label: 'Double Pendulum' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setPendulumsFocus(tab.id)}
                className={`px-2 py-1.5 rounded border text-[11px] font-medium ${
                  pendulumsFocus === tab.id
                    ? 'bg-blue-600 text-white border-blue-600'
                    : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
          {pendulumsFocus === 'spring-pendulum' ? (
            <>
              <ParamControl id="lm-spm" label="Bob mass m" value={spMassKg} min={0.5} max={3.0} step={0.1} unit="kg" onChange={setSpMassKg} />
              <ParamControl id="lm-spk" label="Spring stiffness k" value={spK} min={15} max={90} step={5} unit="N/m" onChange={setSpK} />
              <ParamControl id="lm-spl0" label="Rest length l₀" value={spL0M} min={0.5} max={1.4} step={0.05} unit="m" onChange={setSpL0M} />
              <ParamControl id="lm-spr0" label="Initial r₀" value={spR0M} min={0.6} max={1.8} step={0.05} unit="m" onChange={setSpR0M} />
              <ParamControl id="lm-spth" label="Initial θ₀" value={spTheta0Deg} min={5} max={60} step={5} unit="°" onChange={setSpTheta0Deg} />
            </>
          ) : (
            <>
              <ParamControl id="lm-dpm1" label="Upper mass m₁" value={dpMass1Kg} min={0.5} max={3.0} step={0.2} unit="kg" onChange={setDpMass1Kg} />
              <ParamControl id="lm-dpm2" label="Lower mass m₂" value={dpMass2Kg} min={0.5} max={3.0} step={0.2} unit="kg" onChange={setDpMass2Kg} />
              <ParamControl id="lm-dpl1" label="Rod length l₁" value={dpL1M} min={0.6} max={1.5} step={0.1} unit="m" onChange={setDpL1M} />
              <ParamControl id="lm-dpl2" label="Rod length l₂" value={dpL2M} min={0.6} max={1.5} step={0.1} unit="m" onChange={setDpL2M} />
              <ParamControl id="lm-dpt1" label="Initial θ₁" value={dpTheta1Deg} min={-160} max={160} step={5} unit="°" onChange={setDpTheta1Deg} />
              <ParamControl id="lm-dpt2" label="Initial θ₂" value={dpTheta2Deg} min={-160} max={160} step={5} unit="°" onChange={setDpTheta2Deg} />
            </>
          )}
        </>
      )}
    </div>
  );

  const readouts = (
    <div className="space-y-3">
      {simConfig.id === 'lm-coords-virtual-work' && coordsFocus === 'slider-crank' && (
        <div className="space-y-1.5 text-xs">
          <div><MathBlock latex={`\\theta_1 = ${formatNum(effCrankDeg)}^\\circ`} displayMode={false} /></div>
          <div><MathBlock latex={`x(\\theta_1) = ${formatNum(crankRes.xSliderM)}\\text{ m}`} displayMode={false} /></div>
          <div><MathBlock latex={`\\dot{x} = ${formatNum(crankRes.sliderSpeedMs)}\\text{ m/s}`} displayMode={false} /></div>
          <div><MathBlock latex={`Q_{\\theta_1} = ${formatNum(crankRes.generalizedTorqueNm)}\\text{ N}\\cdot\\text{m}`} displayMode={false} /></div>
          <div><MathBlock latex={`\\partial x / \\partial \\theta_1 = ${formatNum(crankRes.dxDTheta1)}\\text{ m}`} displayMode={false} /></div>
        </div>
      )}

      {simConfig.id === 'lm-coords-virtual-work' && coordsFocus === 'virtual-work' && (
        <div className="space-y-1.5 text-xs">
          <div><MathBlock latex={`Q_\\theta = ${formatNum(leverRes.netGeneralizedTorqueNm)}\\text{ N}\\cdot\\text{m}`} displayMode={false} /></div>
          <div><MathBlock latex={`\\delta W = ${formatNum(leverRes.netVirtualWorkJ)}\\text{ J}`} displayMode={false} /></div>
          <div><MathBlock latex={`R_{\\text{pivot}} = ${formatNum(leverRes.pivotReactionN)}\\text{ N}`} displayMode={false} /></div>
          <div><MathBlock latex={`F_{2,\\text{eq}} = ${formatNum(leverRes.equilibriumRightForceN)}\\text{ N}`} displayMode={false} /></div>
          <div><MathBlock latex={`\\ddot{\\theta} = ${formatNum(leverRes.angularAccelRadS2)}\\text{ rad/s}^2`} displayMode={false} /></div>
        </div>
      )}

      {simConfig.id === 'lm-constraints-multipliers' && constraintsFocus === 'sphere-detachment' && (
        <div className="space-y-1.5 text-xs">
          <div><MathBlock latex={`\\theta_c = ${formatNum(domeRes.thetaDetachDeg)}^\\circ`} displayMode={false} /></div>
          <div><MathBlock latex={`\\lambda = N = ${formatNum(domeRes.normalForceN)}\\text{ N}`} displayMode={false} /></div>
          <div><MathBlock latex={`v(\\theta) = ${formatNum(domeRes.speedMs)}\\text{ m/s}`} displayMode={false} /></div>
          <div><MathBlock latex={`\\text{Status: } ${domeRes.isDetached ? '\\text{Detached}' : '\\text{Contact}'}`} displayMode={false} /></div>
        </div>
      )}

      {simConfig.id === 'lm-constraints-multipliers' && constraintsFocus === 'sliding-wedge' && (
        <div className="space-y-1.5 text-xs">
          <div><MathBlock latex={`\\ddot{s} = ${formatNum(wedgeRes.blockAccelAlongSlopeMs2)}\\text{ m/s}^2`} displayMode={false} /></div>
          <div><MathBlock latex={`\\ddot{X} = ${formatNum(wedgeRes.wedgeRecoilAccelMs2)}\\text{ m/s}^2`} displayMode={false} /></div>
          <div><MathBlock latex={`N = \\lambda = ${formatNum(wedgeRes.normalForceN)}\\text{ N}`} displayMode={false} /></div>
          <div><MathBlock latex={`\\dot{P}_x = ${formatNum(wedgeRes.horizontalMomentumRate)}\\text{ N}`} displayMode={false} /></div>
        </div>
      )}

      {simConfig.id === 'lm-cyclic-energy-em' && cyclicEmFocus === 'cyclic-table' && (
        <div className="space-y-1.5 text-xs">
          <div><MathBlock latex={`p_\\theta = ${formatNum(tablePTheta)}\\text{ kg}\\cdot\\text{m}^2\\text{/s}`} displayMode={false} /></div>
          <div><MathBlock latex={`r_{\\text{eq}} = ${formatNum(cyclicRes.eqRadiusM)}\\text{ m}`} displayMode={false} /></div>
          <div><MathBlock latex={`h_0 = ${formatNum(cyclicRes.initialEnergyH)}\\text{ J}`} displayMode={false} /></div>
          <div><MathBlock latex={`h_f = ${formatNum(cyclicRes.finalEnergyH)}\\text{ J}`} displayMode={false} /></div>
        </div>
      )}

      {simConfig.id === 'lm-cyclic-energy-em' && cyclicEmFocus === 'em-cyclotron' && (
        <div className="space-y-1.5 text-xs">
          <div><MathBlock latex={`v_{\\text{drift}} = E/B = ${formatNum(emRes.driftVelocityXMs)}\\text{ m/s}`} displayMode={false} /></div>
          <div><MathBlock latex={`\\omega_c = |qB|/m = ${formatNum(emRes.cyclotronFreqRadS)}\\text{ rad/s}`} displayMode={false} /></div>
          <div><MathBlock latex={`p_x = mv_x - qBy = ${formatNum(emRes.canonicalPxConstant)}`} displayMode={false} /></div>
          <div><MathBlock latex={`L = \\tfrac{1}{2}mv^2 + q\\mathbf{v}\\cdot\\mathbf{A} - q\\phi`} displayMode={false} /></div>
        </div>
      )}

      {simConfig.id === 'lm-pendulums-coupled' && pendulumsFocus === 'spring-pendulum' && (
        <div className="space-y-1.5 text-xs">
          <div><MathBlock latex={`r_{\\text{eq}} = ${formatNum(springRes.staticStretchM)}\\text{ m}`} displayMode={false} /></div>
          <div><MathBlock latex={`E_0 = ${formatNum(springRes.initialEnergyJ)}\\text{ J}`} displayMode={false} /></div>
          <div><MathBlock latex={`E_f = ${formatNum(springRes.finalEnergyJ)}\\text{ J}`} displayMode={false} /></div>
          <div><MathBlock latex={`\\text{DOF} = 2\\;(r,\\theta)`} displayMode={false} /></div>
        </div>
      )}

      {simConfig.id === 'lm-pendulums-coupled' && pendulumsFocus === 'double-pendulum' && (
        <div className="space-y-1.5 text-xs">
          <div><MathBlock latex={`E_0 = ${formatNum(doubleRes.initialEnergyJ)}\\text{ J}`} displayMode={false} /></div>
          <div><MathBlock latex={`E_f = ${formatNum(doubleRes.finalEnergyJ)}\\text{ J}`} displayMode={false} /></div>
          <div><MathBlock latex={`\\Delta E = ${formatNum(Math.abs(doubleRes.finalEnergyJ - doubleRes.initialEnergyJ))}\\text{ J}`} displayMode={false} /></div>
          <div><MathBlock latex={`\\text{Config} = S^1 \\times S^1`} displayMode={false} /></div>
        </div>
      )}
    </div>
  );

  return (
    <SimulationWorkspace
      config={simConfig}
      allSimulations={sims24}
      onSelectSimulation={onChangeSimId}
      onReset={handleReset}
      displayOptions={displayOptions}
      onChangeDisplayOptions={setDisplayOptions}
      supportsAnimation
      isPlaying={isPlaying}
      onTogglePlay={() => setIsPlaying((p) => !p)}
      animationSpeed={animationSpeed}
      onChangeAnimationSpeed={setAnimationSpeed}
      supportsZoom={false}
      supportsResultantToggle={false}
      supportsComponentsToggle={simConfig.id === 'lm-coords-virtual-work'}
      leftControls={controls}
      centerCanvas={
        <LagrangianMechanicsCanvas
          mode={simConfig.id as LagrangianCanvasMode}
          timeS={timeS}
          isPlaying={isPlaying}
          displayOptions={displayOptions}
          coordsFocus={coordsFocus}
          crankRadiusM={crankRadiusM}
          rodLengthM={rodLengthM}
          crankThetaDeg={crankThetaDeg}
          crankOmegaRadS={crankOmegaRadS}
          sliderForceN={sliderForceN}
          leverForceLeftN={leverForceLeftN}
          leverForceRightN={leverForceRightN}
          leverArmLeftM={leverArmLeftM}
          leverArmRightM={leverArmRightM}
          virtualDeltaThetaDeg={virtualDeltaThetaDeg}
          constraintsFocus={constraintsFocus}
          domeRadiusM={domeRadiusM}
          domeThetaDeg={domeThetaDeg}
          domeTheta0Deg={domeTheta0Deg}
          domeMassKg={domeMassKg}
          wedgeMassKg={wedgeMassKg}
          blockMassKg={blockMassKg}
          wedgeAngleDeg={wedgeAngleDeg}
          cyclicEmFocus={cyclicEmFocus}
          tableMassKg={tableMassKg}
          hangingMassKg={hangingMassKg}
          tableR0M={tableR0M}
          tablePTheta={tablePTheta}
          emChargeC={emChargeC}
          emMassKg={emMassKg}
          emFieldEyVm={emFieldEyVm}
          emFieldBzT={emFieldBzT}
          emVx0Ms={emVx0Ms}
          pendulumsFocus={pendulumsFocus}
          spMassKg={spMassKg}
          spK={spK}
          spL0M={spL0M}
          spR0M={spR0M}
          spTheta0Deg={spTheta0Deg}
          dpMass1Kg={dpMass1Kg}
          dpMass2Kg={dpMass2Kg}
          dpL1M={dpL1M}
          dpL2M={dpL2M}
          dpTheta1Deg={dpTheta1Deg}
          dpTheta2Deg={dpTheta2Deg}
        />
      }
      rightCalculations={readouts}
      onNavigateTopic={onNavigateTopicTitle}
    />
  );
}
