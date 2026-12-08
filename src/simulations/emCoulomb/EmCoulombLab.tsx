import { useEffect, useState } from 'react';
import { SIMULATIONS, getSimulationById } from '../../content/registry';
import type { SimulationId } from '../../types/physics';
import {
  computeChargeQuantization,
  computeChargedDiskRingForce,
  computeFiniteRodForce,
  computeMultiChargeSuperposition,
  computeSphereShellForce,
  simulateChargingMechanism,
  solveCollinearThreeChargeEquilibrium,
  solveElectrostaticDeflection,
  solveHangingSpheresEquilibrium,
  type ChargingMechanismMode,
} from '../../services/physics/emCoulombMath';
import { MathBlock } from '../../components/equations/MathText';
import { ParamControl } from '../../components/simulation/ParamControl';
import {
  type DisplayOptionsState,
  SimulationWorkspace,
} from '../../components/simulation/SimulationWorkspace';
import { EmCoulombCanvas, type EmCoulombCanvasMode } from './EmCoulombCanvas';

interface EmCoulombLabProps {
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

export function EmCoulombLab({
  activeSimId,
  onChangeSimId,
  onNavigateTopicTitle,
}: EmCoulombLabProps) {
  const emCoulombSims = SIMULATIONS.filter((s) => s.chapterId === 'em-coulomb');
  const simConfig =
    emCoulombSims.find((s) => s.id === activeSimId) ??
    getSimulationById('em-coulomb-charge-charging') ??
    emCoulombSims[0];

  const [displayOptions, setDisplayOptions] = useState<DisplayOptionsState>(DEFAULT_DISPLAY);
  const [isPlaying, setIsPlaying] = useState(true);
  const [speed, setSpeed] = useState(1);
  const [timeS, setTimeS] = useState(0);

  // Lab 1: Quantization & Charging
  const [chargeSubmode, setChargeSubmode] = useState<'quantization' | 'charging'>('charging');
  const [electronDelta, setElectronDelta] = useState(4);
  const [chargingMode, setChargingMode] = useState<ChargingMechanismMode>('conduction');
  const [initQA, setInitQA] = useState(9);
  const [initQB, setInitQB] = useState(-3);
  const [radiusRatio, setRadiusRatio] = useState(2.0);

  // Lab 2: Point Superposition
  const [q1, setQ1] = useState(4.0);
  const [q2, setQ2] = useState(-3.0);
  const [q0, setQ0] = useState(2.0);
  const [targetX, setTargetX] = useState(1.2);
  const [targetY, setTargetY] = useState(0.4);

  // Lab 3: Continuous Distributions
  const [contSubmode, setContSubmode] = useState<'rod' | 'ring-disk' | 'sphere-shell'>('rod');
  const [ringOrDisk, setRingOrDisk] = useState<'ring' | 'disk'>('ring');
  const [solidOrShell, setSolidOrShell] = useState<'solid-sphere' | 'spherical-shell'>('solid-sphere');
  const [totalQ, setTotalQ] = useState(6.0);
  const [geomSize, setGeomSize] = useState(1.4);
  const [probeDist, setProbeDist] = useState(1.0);

  // Lab 4: Equilibrium & Applications
  const [eqSubmode, setEqSubmode] = useState<'collinear' | 'hanging' | 'inkjet'>('collinear');
  const [eqQ1, setEqQ1] = useState(1.0);
  const [eqQ2, setEqQ2] = useState(4.0);
  const [eqSep, setEqSep] = useState(2.4);
  const [hangMassG, setHangMassG] = useState(10);
  const [hangCharge, setHangCharge] = useState(2.5);
  const [inkFieldKVm, setInkFieldKVm] = useState(1500);
  const [inkSpeedMs, setInkSpeedMs] = useState(20);

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000) * speed;
      last = now;
      setTimeS((prev) => (prev + dt > 120 ? 0 : prev + dt));
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, speed]);

  const handleReset = () => {
    setTimeS(0);
    setChargeSubmode('charging');
    setElectronDelta(4);
    setChargingMode('conduction');
    setInitQA(9);
    setInitQB(-3);
    setRadiusRatio(2.0);
    setQ1(4.0);
    setQ2(-3.0);
    setQ0(2.0);
    setTargetX(1.2);
    setTargetY(0.4);
    setContSubmode('rod');
    setRingOrDisk('ring');
    setSolidOrShell('solid-sphere');
    setTotalQ(6.0);
    setGeomSize(1.4);
    setProbeDist(1.0);
    setEqSubmode('collinear');
    setEqQ1(1.0);
    setEqQ2(4.0);
    setEqSep(2.4);
    setHangMassG(10);
    setHangCharge(2.5);
    setInkFieldKVm(1500);
    setInkSpeedMs(20);
  };

  let readoutLatex = '';
  let equationCaption = '';

  if (simConfig.id === 'em-coulomb-charge-charging') {
    if (chargeSubmode === 'quantization') {
      const res = computeChargeQuantization(electronDelta);
      readoutLatex = `{\\small \\begin{aligned} n &= ${electronDelta} \\\\ q &= ${(res.chargeC * 1e18).toFixed(3)}\\times 10^{-18}\\text{ C} \\\\ \\Delta m &= ${(res.massShiftKg * 1e30).toFixed(2)}\\times 10^{-30}\\text{ kg} \\end{aligned}}`;
      equationCaption =
        'Observable free charges step strictly in integer multiples q = n·e; removing electrons adds +e and lowers mass slightly by m_e per electron.';
    } else {
      const res = simulateChargingMechanism(chargingMode, initQA, initQB, 3.0, radiusRatio, 0.72);
      readoutLatex = `{\\small \\begin{aligned} Q_A\' &= ${res.finalQA_uC.toFixed(2)}\\text{ }\\mu\\text{C} \\\\ Q_B\' &= ${res.finalQB_uC.toFixed(2)}\\text{ }\\mu\\text{C} \\\\ Q_{\\text{earth}} &= ${res.groundFlow_uC.toFixed(2)}\\text{ }\\mu\\text{C} \\\\ Q_{\\text{tot}} &= ${res.finalClosedTotal_uC.toFixed(2)}\\text{ }\\mu\\text{C} \\end{aligned}}`;
      equationCaption =
        'Friction exchanges equal-opposite packets, conduction shares charge in proportion to sphere radii R_B/R_A, and induction traps opposite charge via temporary grounding.';
    }
  } else if (simConfig.id === 'em-coulomb-point-superposition') {
    const sup = computeMultiChargeSuperposition(
      { x: targetX, y: targetY, q_uC: q0 },
      [
        { x: -1.4, y: 1.0, q_uC: q1 },
        { x: -1.4, y: -1.0, q_uC: q2 },
      ],
    );
    readoutLatex = `{\\small \\begin{aligned} F_x &= ${(sup.netForce.x * 1e3).toFixed(2)}\\text{ mN} \\\\ F_y &= ${(sup.netForce.y * 1e3).toFixed(2)}\\text{ mN} \\\\ |\\mathbf{F}_{\\text{net}}| &= ${(sup.netMagnitudeN * 1e3).toFixed(2)}\\text{ mN} \\\\ \\theta &= ${sup.angleDeg.toFixed(1)}^\\circ \\end{aligned}}`;
    equationCaption =
      'Each pairwise Coulomb vector adds independently via the vector parallelogram rule without mutual shielding in vacuum.';
  } else if (simConfig.id === 'em-coulomb-continuous-distributions') {
    if (contSubmode === 'rod') {
      const r = computeFiniteRodForce(2.0, totalQ, geomSize, 0, probeDist);
      readoutLatex = `{\\small \\begin{aligned} \\lambda &= ${(r.densityValue * 1e6).toFixed(2)}\\text{ }\\mu\\text{C/m} \\\\ F_{\\text{num}} &= ${(r.numericalForce.magnitudeN * 1e3).toFixed(2)}\\text{ mN} \\\\ F_{\\text{exact}} &= ${((r.analyticalForce?.magnitudeN ?? 0) * 1e3).toFixed(2)}\\text{ mN} \\end{aligned}}`;
      equationCaption =
        'Symmetric horizontal rod segments cancel dF_x identically, converging numerically to k_e q_0 Q / [y sqrt(y^2 + (L/2)^2)].';
    } else if (contSubmode === 'ring-disk') {
      const r = computeChargedDiskRingForce(ringOrDisk, 2.0, totalQ, geomSize, probeDist);
      readoutLatex = `{\\small \\begin{aligned} F_{\\text{num},z} &= ${(r.numericalForce.y * 1e3).toFixed(2)}\\text{ mN} \\\\ F_{\\text{exact},z} &= ${((r.analyticalForce?.y ?? 0) * 1e3).toFixed(2)}\\text{ mN} \\\\ \\text{Rel Err} &= ${(r.relativeError * 100).toFixed(3)}\\% \\end{aligned}}`;
      equationCaption =
        ringOrDisk === 'ring'
          ? 'Axial ring force vanishes at z = 0 and peaks at z = R / sqrt(2).'
          : 'Integrating concentric annular rings yields disk force approaching constant q_0 sigma / (2 eps_0) as z approaches zero.';
    } else {
      const r = computeSphereShellForce(solidOrShell, 2.0, totalQ, geomSize, probeDist);
      readoutLatex = `{\\small \\begin{aligned} r / R &= ${(probeDist / geomSize).toFixed(2)} \\\\ F_r &= ${(r.numericalForce.x * 1e3).toFixed(2)}\\text{ mN} \\\\ F_{\\text{exact}} &= ${((r.analyticalForce?.x ?? 0) * 1e3).toFixed(2)}\\text{ mN} \\end{aligned}}`;
      equationCaption =
        solidOrShell === 'solid-sphere'
          ? 'Inside a uniform sphere (r < R), enclosed charge Q(r/R)^3 grows F linearly with r before transitioning to 1/r^2 outside.'
          : 'Newton/Gauss Shell Theorem proves opposing solid angles cancel identically inside a hollow spherical shell (F = 0 for r < R).';
    }
  } else {
    if (eqSubmode === 'collinear') {
      const eq = solveCollinearThreeChargeEquilibrium(eqQ1, eqQ2, eqSep, -1);
      readoutLatex = `{\\small \\begin{aligned} d &= ${eqSep.toFixed(2)}\\text{ m} \\\\ x_{\\text{eq}} &= ${eq.equilibriumXM !== null ? `${eq.equilibriumXM.toFixed(3)}\\text{ m}` : '\\text{None}'} \\\\ \\text{Between?} &= \\text{${eq.betweenCharges ? 'Yes' : 'No'}} \\end{aligned}}`;
      equationCaption =
        'Same-sign charges balance at x_eq = d / (1 + sqrt(q_2/q_1)) between centers; opposite-sign pairs balance exterior to the weaker charge—always forming an Earnshaw saddle.';
    } else if (eqSubmode === 'hanging') {
      const hRes = solveHangingSpheresEquilibrium(hangMassG / 1000, 1.0, hangCharge, hangCharge);
      readoutLatex = `{\\small \\begin{aligned} \\theta &= ${hRes.thetaDeg.toFixed(2)}^\\circ \\\\ r &= ${hRes.separationM.toFixed(3)}\\text{ m} \\\\ F_e &= ${hRes.coulombForceN.toFixed(4)}\\text{ N} \\\\ T &= ${hRes.tensionN.toFixed(4)}\\text{ N} \\end{aligned}}`;
      equationCaption =
        'Mechanical string tension stabilizes horizontal Coulomb repulsion so tan(theta) sin^2(theta) = k_e q^2 / (4 m g L^2).';
    } else {
      const dRes = solveElectrostaticDeflection(4e-13, 2e-10, inkSpeedMs, inkFieldKVm * 1000, 0.02, 0.04);
      readoutLatex = `{\\small \\begin{aligned} y_{\\text{exit}} &= ${(dRes.plateExitYM * 1000).toFixed(2)}\\text{ mm} \\\\ \\alpha_{\\text{exit}} &= ${dRes.exitAngleDeg.toFixed(2)}^\\circ \\\\ Y_{\\text{screen}} &= ${(dRes.screenTotalYM * 1000).toFixed(2)}\\text{ mm} \\end{aligned}}`;
      equationCaption =
        'Vertical acceleration a_y = qE/m curves droplets parabolically inside the plates before linear straight-line drift amplifies displacement onto paper.';
    }
  }

  const leftControls = (
    <div className="space-y-4">
      {simConfig.id === 'em-coulomb-charge-charging' && (
        <>
          <div className="grid grid-cols-2 gap-1.5">
            {([
              ['charging', 'Friction / Cond / Ind'],
              ['quantization', 'Quantization q = ne'],
            ] as const).map(([k, lbl]) => (
              <button
                key={k}
                type="button"
                onClick={() => setChargeSubmode(k)}
                className={`px-2 py-1.5 rounded-lg text-[11px] font-semibold border transition-colors ${
                  chargeSubmode === k
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                }`}
              >
                {lbl}
              </button>
            ))}
          </div>
          {chargeSubmode === 'quantization' ? (
            <ParamControl
              id="em-c-n"
              label="Removed Electrons n"
              value={electronDelta}
              min={-8}
              max={8}
              step={1}
              onChange={setElectronDelta}
            />
          ) : (
            <>
              <div className="grid grid-cols-3 gap-1">
                {(['friction', 'conduction', 'induction'] as const).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setChargingMode(m)}
                    className={`px-1.5 py-1.5 rounded-lg text-[11px] font-semibold border capitalize transition-colors ${
                      chargingMode === m
                        ? 'bg-slate-900 text-white border-slate-900'
                        : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>
              <ParamControl id="em-c-qa" label="Initial Charge q_A" value={initQA} min={-12} max={12} step={1} unit="μC" onChange={setInitQA} />
              <ParamControl id="em-c-qb" label="Initial Charge q_B" value={initQB} min={-12} max={12} step={1} unit="μC" onChange={setInitQB} />
              <ParamControl id="em-c-rr" label="Radius Ratio R_B / R_A" value={radiusRatio} min={0.5} max={3.0} step={0.25} onChange={setRadiusRatio} />
            </>
          )}
        </>
      )}

      {simConfig.id === 'em-coulomb-point-superposition' && (
        <>
          <ParamControl id="em-p-q1" label="Source q₁" value={q1} min={-8} max={8} step={0.5} unit="μC" onChange={setQ1} />
          <ParamControl id="em-p-q2" label="Source q₂" value={q2} min={-8} max={8} step={0.5} unit="μC" onChange={setQ2} />
          <ParamControl id="em-p-q0" label="Target Charge q₀" value={q0} min={-5} max={5} step={0.5} unit="μC" onChange={setQ0} />
          <ParamControl id="em-p-tx" label="Target x₀" value={targetX} min={-0.6} max={2.0} step={0.1} unit="m" onChange={setTargetX} />
          <ParamControl id="em-p-ty" label="Target y₀" value={targetY} min={-1.5} max={1.5} step={0.1} unit="m" onChange={setTargetY} />
        </>
      )}

      {simConfig.id === 'em-coulomb-continuous-distributions' && (
        <>
          <div className="grid grid-cols-3 gap-1">
            {([
              ['rod', 'Finite Rod'],
              ['ring-disk', 'Ring / Disk'],
              ['sphere-shell', 'Sphere'],
            ] as const).map(([k, lbl]) => (
              <button
                key={k}
                type="button"
                onClick={() => setContSubmode(k)}
                className={`px-1.5 py-1.5 rounded-lg text-[11px] font-semibold border transition-colors ${
                  contSubmode === k
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                }`}
              >
                {lbl}
              </button>
            ))}
          </div>
          {contSubmode === 'ring-disk' && (
            <div className="grid grid-cols-2 gap-1.5">
              {(['ring', 'disk'] as const).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setRingOrDisk(s)}
                  className={`px-2 py-1 rounded-lg text-xs font-semibold border capitalize ${
                    ringOrDisk === s ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-slate-700 border-slate-200'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          )}
          {contSubmode === 'sphere-shell' && (
            <div className="grid grid-cols-2 gap-1.5">
              {([
                ['solid-sphere', 'Solid Sphere'],
                ['spherical-shell', 'Hollow Shell'],
              ] as const).map(([s, lbl]) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSolidOrShell(s)}
                  className={`px-2 py-1 rounded-lg text-xs font-semibold border ${
                    solidOrShell === s ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-slate-700 border-slate-200'
                  }`}
                >
                  {lbl}
                </button>
              ))}
            </div>
          )}
          <ParamControl id="em-cont-q" label="Total Source Charge Q" value={totalQ} min={-10} max={10} step={0.5} unit="μC" onChange={setTotalQ} />
          <ParamControl id="em-cont-l" label={contSubmode === 'rod' ? 'Rod Length L' : 'Radius R'} value={geomSize} min={0.4} max={2.4} step={0.1} unit="m" onChange={setGeomSize} />
          <ParamControl id="em-cont-d" label="Probe Distance" value={probeDist} min={0.2} max={2.8} step={0.1} unit="m" onChange={setProbeDist} />
        </>
      )}

      {simConfig.id === 'em-coulomb-equilibrium-apps' && (
        <>
          <div className="grid grid-cols-3 gap-1">
            {([
              ['collinear', 'Collinear'],
              ['hanging', 'Pith Balls'],
              ['inkjet', 'Inkjet'],
            ] as const).map(([k, lbl]) => (
              <button
                key={k}
                type="button"
                onClick={() => setEqSubmode(k)}
                className={`px-1.5 py-1.5 rounded-lg text-[11px] font-semibold border transition-colors ${
                  eqSubmode === k
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                }`}
              >
                {lbl}
              </button>
            ))}
          </div>
          {eqSubmode === 'collinear' ? (
            <>
              <ParamControl id="em-eq-q1" label="Source q₁" value={eqQ1} min={-6} max={6} step={0.5} unit="μC" onChange={setEqQ1} />
              <ParamControl id="em-eq-q2" label="Source q₂" value={eqQ2} min={-6} max={6} step={0.5} unit="μC" onChange={setEqQ2} />
              <ParamControl id="em-eq-d" label="Separation d" value={eqSep} min={1.0} max={3.0} step={0.1} unit="m" onChange={setEqSep} />
            </>
          ) : eqSubmode === 'hanging' ? (
            <>
              <ParamControl id="em-h-m" label="Ball Mass m" value={hangMassG} min={2} max={30} step={1} unit="g" onChange={setHangMassG} />
              <ParamControl id="em-h-q" label="Ball Charge q" value={hangCharge} min={0.5} max={5.0} step={0.25} unit="μC" onChange={setHangCharge} />
            </>
          ) : (
            <>
              <ParamControl id="em-i-e" label="Plate Field E" value={inkFieldKVm} min={400} max={2400} step={100} unit="kV/m" onChange={setInkFieldKVm} />
              <ParamControl id="em-i-v" label="Droplet Speed v₀" value={inkSpeedMs} min={12} max={36} step={2} unit="m/s" onChange={setInkSpeedMs} />
            </>
          )}
        </>
      )}
    </div>
  );

  const rightCalculations = (
    <div className="space-y-3">
      <div className="p-3 rounded-lg bg-slate-50 border border-slate-200 space-y-2">
        <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
          State Diagnostics
        </div>
        <div className="text-sm text-slate-800 overflow-x-auto">
          <MathBlock latex={readoutLatex} />
        </div>
      </div>
      <p className="text-xs text-slate-600 leading-relaxed">{equationCaption}</p>
    </div>
  );

  return (
    <SimulationWorkspace
      config={simConfig}
      allSimulations={emCoulombSims}
      onSelectSimulation={onChangeSimId}
      onReset={handleReset}
      displayOptions={displayOptions}
      onChangeDisplayOptions={setDisplayOptions}
      supportsAnimation
      isPlaying={isPlaying}
      onTogglePlay={() => setIsPlaying((p) => !p)}
      animationSpeed={speed}
      onChangeAnimationSpeed={setSpeed}
      supportsResultantToggle={false}
      supportsComponentsToggle={false}
      leftControls={leftControls}
      centerCanvas={
        <EmCoulombCanvas
          mode={simConfig.id as EmCoulombCanvasMode}
          timeS={timeS}
          displayOptions={displayOptions}
          chargeSubmode={chargeSubmode}
          electronDelta={electronDelta}
          chargingMode={chargingMode}
          initQA={initQA}
          initQB={initQB}
          radiusRatio={radiusRatio}
          q1={q1}
          q2={q2}
          q0={q0}
          targetX={targetX}
          targetY={targetY}
          contSubmode={contSubmode}
          ringOrDisk={ringOrDisk}
          solidOrShell={solidOrShell}
          totalQ={totalQ}
          geomSize={geomSize}
          probeDist={probeDist}
          eqSubmode={eqSubmode}
          eqQ1={eqQ1}
          eqQ2={eqQ2}
          eqSep={eqSep}
          hangMassG={hangMassG}
          hangCharge={hangCharge}
          inkFieldKVm={inkFieldKVm}
          inkSpeedMs={inkSpeedMs}
        />
      }
      rightCalculations={rightCalculations}
      onNavigateTopic={onNavigateTopicTitle}
    />
  );
}
