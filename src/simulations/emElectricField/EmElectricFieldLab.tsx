import { useEffect, useState } from 'react';
import { SIMULATIONS, getSimulationById } from '../../content/registry';
import type { SimulationId } from '../../types/physics';
import {
  computeDipoleInExternalField,
  computeElectricDipoleField,
  computeElectricFlux,
  computeFiniteRodElectricField,
  computeMultiChargeElectricField,
  computeRingDiskSheetElectricField,
  computeSphericalElectricField,
} from '../../services/physics/emElectricFieldMath';
import { MathBlock } from '../../components/equations/MathText';
import { ParamControl } from '../../components/simulation/ParamControl';
import {
  type DisplayOptionsState,
  SimulationWorkspace,
} from '../../components/simulation/SimulationWorkspace';
import { EmElectricFieldCanvas, type EmElectricFieldCanvasMode } from './EmElectricFieldCanvas';

interface EmElectricFieldLabProps {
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

export function EmElectricFieldLab({
  activeSimId,
  onChangeSimId,
  onNavigateTopicTitle,
}: EmElectricFieldLabProps) {
  const chapterSims = SIMULATIONS.filter((s) => s.chapterId === 'em-electric-field');
  const simConfig =
    chapterSims.find((s) => s.id === activeSimId) ??
    getSimulationById('em-ef-point-superposition') ??
    chapterSims[0];

  const [displayOptions, setDisplayOptions] = useState<DisplayOptionsState>(DEFAULT_DISPLAY);
  const [isPlaying, setIsPlaying] = useState(true);
  const [speed, setSpeed] = useState(1);
  const [timeS, setTimeS] = useState(0);

  // Lab 1: Point & Superposition
  const [q1, setQ1] = useState(4.0);
  const [q2, setQ2] = useState(-3.0);
  const [q0, setQ0] = useState(2.0);
  const [probeX, setProbeX] = useState(1.1);
  const [probeY, setProbeY] = useState(0.3);

  // Lab 2: Continuous Distributions
  const [contCategory, setContCategory] = useState<'rod-line' | 'ring-disk-sheet' | 'sphere-shell'>('rod-line');
  const [rodLineMode, setRodLineMode] = useState<'rod' | 'infinite-line'>('rod');
  const [planarMode, setPlanarMode] = useState<'ring' | 'disk' | 'infinite-sheet'>('ring');
  const [sphereMode, setSphereMode] = useState<'solid-sphere' | 'spherical-shell'>('solid-sphere');
  const [totalQ, setTotalQ] = useState(6.0);
  const [geomSize, setGeomSize] = useState(1.4);
  const [probeDist, setProbeDist] = useState(1.0);

  // Lab 3: Dipole
  const [dipoleSubmode, setDipoleSubmode] = useState<'field' | 'external'>('field');
  const [dipCharge, setDipCharge] = useState(3.0);
  const [dipSep, setDipSep] = useState(0.4);
  const [dipProbeR, setDipProbeR] = useState(1.6);
  const [dipAngleDeg, setDipAngleDeg] = useState(45);
  const [extMoment, setExtMoment] = useState(4.0);
  const [extE0, setExtE0] = useState(800);
  const [extThetaDeg, setExtThetaDeg] = useState(35);
  const [extGrad, setExtGrad] = useState(0);

  // Lab 4: Lines & Flux
  const [linesSubmode, setLinesSubmode] = useState<'lines' | 'flux'>('lines');
  const [linesPreset, setLinesPreset] = useState<'dipole' | 'asymmetric' | 'same-sign'>('dipole');
  const [showEquipotentials, setShowEquipotentials] = useState(true);
  const [fluxE, setFluxE] = useState(600);
  const [fluxArea, setFluxArea] = useState(0.5);
  const [fluxAngleDeg, setFluxAngleDeg] = useState(30);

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
    setQ1(4.0);
    setQ2(-3.0);
    setQ0(2.0);
    setProbeX(1.1);
    setProbeY(0.3);
    setContCategory('rod-line');
    setRodLineMode('rod');
    setPlanarMode('ring');
    setSphereMode('solid-sphere');
    setTotalQ(6.0);
    setGeomSize(1.4);
    setProbeDist(1.0);
    setDipoleSubmode('field');
    setDipCharge(3.0);
    setDipSep(0.4);
    setDipProbeR(1.6);
    setDipAngleDeg(45);
    setExtMoment(4.0);
    setExtE0(800);
    setExtThetaDeg(35);
    setExtGrad(0);
    setLinesSubmode('lines');
    setLinesPreset('dipole');
    setShowEquipotentials(true);
    setFluxE(600);
    setFluxArea(0.5);
    setFluxAngleDeg(30);
  };

  let readoutLatex = '';
  let equationCaption = '';

  if (simConfig.id === 'em-ef-point-superposition') {
    const sup = computeMultiChargeElectricField(
      { x: probeX, y: probeY },
      [
        { x: -1.4, y: 0.9, q_uC: q1 },
        { x: -1.4, y: -0.9, q_uC: q2 },
      ],
      q0,
    );
    readoutLatex = `{\\small \\begin{aligned} E_x &= ${(sup.netE.x / 1000).toFixed(2)}\\text{ kN/C} \\\\ E_y &= ${(sup.netE.y / 1000).toFixed(2)}\\text{ kN/C} \\\\ |\\mathbf{E}_{\\text{net}}| &= ${(sup.netE.magnitudeVm / 1000).toFixed(2)}\\text{ kN/C} \\\\ |\\mathbf{F}| &= ${(sup.forceOnTestN.magnitudeN * 1e3).toFixed(2)}\\text{ mN} \\end{aligned}}`;
    equationCaption =
      'Each source generates Eᵢ independently; vector sum E_net gives the local field and exerts force F = q₀E_net on probe q₀.';
  } else if (simConfig.id === 'em-ef-continuous-distributions') {
    if (contCategory === 'rod-line') {
      if (rodLineMode === 'rod') {
        const res = computeFiniteRodElectricField(totalQ, geomSize, 0, probeDist, 240);
        readoutLatex = `{\\small \\begin{aligned} \\lambda &= ${(res.densityValue * 1e6).toFixed(2)}\\text{ }\\mu\\text{C/m} \\\\ E_{\\text{num}} &= ${(res.numericalE.magnitudeVm / 1000).toFixed(2)}\\text{ kN/C} \\\\ E_{\\text{exact}} &= ${((res.analyticalE?.magnitudeVm ?? 0) / 1000).toFixed(2)}\\text{ kN/C} \\end{aligned}}`;
        equationCaption =
          'Symmetric segments cancel dEₓ identically; vertical field converges to kₑQ / [y √(y² + (L/2)²)].';
      } else {
        const lam = (totalQ * 1e-6) / Math.max(0.1, geomSize);
        const infE = Math.abs(lam) / (2 * Math.PI * 8.8541878e-12 * Math.max(0.1, probeDist));
        readoutLatex = `{\\small \\begin{aligned} \\lambda &= ${(lam * 1e6).toFixed(2)}\\text{ }\\mu\\text{C/m} \\\\ E_{\\text{line}}(r) &= ${(infE / 1000).toFixed(2)}\\text{ kN/C} \\\\ \\text{Scaling} &\\propto 1/r \\end{aligned}}`;
        equationCaption =
          'An infinite line charge spreads field lines radially across cylindrical circumferences, yielding clean 1/r decay.';
      }
    } else if (contCategory === 'ring-disk-sheet') {
      const res = computeRingDiskSheetElectricField(planarMode, totalQ, geomSize, probeDist, 240);
      readoutLatex = `{\\small \\begin{aligned} E_{\\text{num},z} &= ${(res.numericalE.y / 1000).toFixed(2)}\\text{ kN/C} \\\\ E_{\\text{exact},z} &= ${((res.analyticalE?.y ?? 0) / 1000).toFixed(2)}\\text{ kN/C} \\\\ |E_{\\text{lim}}| &= ${((res.asymptoteE?.magnitudeVm ?? 0) / 1000).toFixed(2)}\\text{ kN/C} \\end{aligned}}`;
      equationCaption =
        planarMode === 'ring'
          ? 'Ring field vanishes at center z = 0 and reaches maximum magnitude at z = R / √2.'
          : planarMode === 'disk'
          ? 'Concentric ring integration approaches uniform sheet field σ / (2ε₀) as z → 0.'
          : 'An infinite plane sheet generates uniform perpendicular field |σ| / (2ε₀) at every distance z.';
    } else {
      const res = computeSphericalElectricField(sphereMode, totalQ, geomSize, probeDist);
      readoutLatex = `{\\small \\begin{aligned} r / R &= ${(probeDist / geomSize).toFixed(2)} \\\\ E_{\\text{num}} &= ${(res.numericalE.magnitudeVm / 1000).toFixed(2)}\\text{ kN/C} \\\\ E_{\\text{exact}} &= ${((res.analyticalE?.magnitudeVm ?? 0) / 1000).toFixed(2)}\\text{ kN/C} \\end{aligned}}`;
      equationCaption =
        sphereMode === 'solid-sphere'
          ? 'Uniform solid spheres ramp linearly E(r) = kₑQr / R³ inside R before falling as 1/r² outside.'
          : 'Shell Theorem guarantees E = 0 everywhere inside a hollow spherical shell and kₑQ / r² outside.';
    }
  } else if (simConfig.id === 'em-ef-dipole-dynamics') {
    if (dipoleSubmode === 'field') {
      const th = (dipAngleDeg * Math.PI) / 180;
      const dRes = computeElectricDipoleField(
        dipCharge,
        dipSep,
        dipProbeR * Math.cos(th),
        dipProbeR * Math.sin(th),
      );
      readoutLatex = `{\\small \\begin{aligned} p &= ${(dRes.dipoleMomentCm * 1e6).toFixed(2)}\\text{ }\\mu\\text{C}\\cdot\\text{m} \\\\ |\\mathbf{E}_{\\text{exact}}| &= ${(dFieldVal(dRes.exactE.magnitudeVm))} \\\\ |\\mathbf{E}_{\\text{far}}| &= ${(dFieldVal(dRes.farFieldE.magnitudeVm))} \\\\ E_{\\text{ax}} / E_{\\text{eq}} &= 2.00 \\end{aligned}}`;
      equationCaption =
        'Far from the dipole (r ≫ d), opposing poles cancel to give 1/r³ decay with exact 2:1 axial-to-equatorial strength ratio.';
    } else {
      const ext = computeDipoleInExternalField(extMoment, extE0, extThetaDeg, extGrad);
      readoutLatex = `{\\small \\begin{aligned} \\tau_z &= ${(ext.torqueZNm * 1e3).toFixed(2)}\\text{ mN}\\cdot\\text{m} \\\\ U(\\theta) &= ${(ext.potentialEnergyJ * 1e3).toFixed(2)}\\text{ mJ} \\\\ F_x &= ${(ext.netForceX_N * 1e3).toFixed(3)}\\text{ mN} \\end{aligned}}`;
      equationCaption =
        'Uniform fields create pure torque τ = p × E toward θ = 0; adding a field gradient dE/dx pulls the dipole toward stronger E.';
    }
  } else {
    if (linesSubmode === 'lines') {
      readoutLatex = `{\\small \\begin{aligned} \\text{Topology} &= \\text{${linesPreset}} \\\\ \\nabla\\cdot\\mathbf{E} &= \\rho / \\varepsilon_0 \\\\ \\mathbf{E}\\cdot d\\mathbf{l}_{\\text{eq}} &= 0 \\end{aligned}}`;
      equationCaption =
        'Electrostatic field lines never cross or form closed loops, always meeting equipotential contours at 90°.';
    } else {
      const flux = computeElectricFlux(fluxE, fluxArea, fluxAngleDeg);
      readoutLatex = `{\\small \\begin{aligned} A_{\\text{eff}} &= ${flux.effectiveAreaM2.toFixed(3)}\\text{ m}^2 \\\\ \\Phi_E &= ${flux.fluxNm2C.toFixed(1)}\\text{ N}\\cdot\\text{m}^2/\\text{C} \\\\ Q_{\\text{eq}} &= ${(flux.gaussEnclosedC * 1e9).toFixed(2)}\\text{ nC} \\end{aligned}}`;
      equationCaption =
        'Electric flux Φₑ = E A cos θ peaks face-on (θ = 0°) and vanishes edge-on (θ = 90°).';
    }
  }

  function dFieldVal(v: number) {
    return `${(v / 1000).toFixed(2)}\\text{ kN/C}`;
  }

  const leftControls = (
    <div className="space-y-4">
      {simConfig.id === 'em-ef-point-superposition' && (
        <>
          <ParamControl id="ef-q1" label="Source q₁" unit="μC" value={q1} min={-8} max={8} step={0.5} onChange={setQ1} />
          <ParamControl id="ef-q2" label="Source q₂" unit="μC" value={q2} min={-8} max={8} step={0.5} onChange={setQ2} />
          <ParamControl id="ef-q0" label="Test Charge q₀" unit="μC" value={q0} min={-4} max={4} step={0.5} onChange={setQ0} />
          <ParamControl id="ef-px" label="Probe X" unit="m" value={probeX} min={-0.6} max={2.4} step={0.1} onChange={setProbeX} />
          <ParamControl id="ef-py" label="Probe Y" unit="m" value={probeY} min={-1.6} max={1.6} step={0.1} onChange={setProbeY} />
        </>
      )}

      {simConfig.id === 'em-ef-continuous-distributions' && (
        <>
          <div className="grid grid-cols-3 gap-1">
            {([
              ['rod-line', 'Rod / Line'],
              ['ring-disk-sheet', 'Ring / Sheet'],
              ['sphere-shell', 'Sphere / Shell'],
            ] as const).map(([k, lbl]) => (
              <button
                key={k}
                type="button"
                onClick={() => setContCategory(k)}
                className={`px-1.5 py-1.5 rounded-lg text-[11px] font-semibold border transition-colors ${
                  contCategory === k
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                }`}
              >
                {lbl}
              </button>
            ))}
          </div>

          {contCategory === 'rod-line' && (
            <div className="grid grid-cols-2 gap-1.5">
              {([
                ['rod', 'Finite Rod'],
                ['infinite-line', 'Infinite Line λ'],
              ] as const).map(([k, lbl]) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setRodLineMode(k)}
                  className={`px-2 py-1.5 rounded-lg text-[11px] font-semibold border ${
                    rodLineMode === k ? 'bg-blue-50 border-blue-300 text-blue-800' : 'bg-white border-slate-200 text-slate-700'
                  }`}
                >
                  {lbl}
                </button>
              ))}
            </div>
          )}

          {contCategory === 'ring-disk-sheet' && (
            <div className="grid grid-cols-3 gap-1">
              {([
                ['ring', 'Ring'],
                ['disk', 'Disk'],
                ['infinite-sheet', 'Inf. Sheet'],
              ] as const).map(([k, lbl]) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setPlanarMode(k)}
                  className={`px-1.5 py-1.5 rounded-lg text-[11px] font-semibold border ${
                    planarMode === k ? 'bg-blue-50 border-blue-300 text-blue-800' : 'bg-white border-slate-200 text-slate-700'
                  }`}
                >
                  {lbl}
                </button>
              ))}
            </div>
          )}

          {contCategory === 'sphere-shell' && (
            <div className="grid grid-cols-2 gap-1.5">
              {([
                ['solid-sphere', 'Solid Sphere ρ'],
                ['spherical-shell', 'Hollow Shell σ'],
              ] as const).map(([k, lbl]) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setSphereMode(k)}
                  className={`px-2 py-1.5 rounded-lg text-[11px] font-semibold border ${
                    sphereMode === k ? 'bg-blue-50 border-blue-300 text-blue-800' : 'bg-white border-slate-200 text-slate-700'
                  }`}
                >
                  {lbl}
                </button>
              ))}
            </div>
          )}

          <ParamControl id="ef-cq" label="Total Charge Q" unit="μC" value={totalQ} min={-10} max={10} step={0.5} onChange={setTotalQ} />
          <ParamControl
            id="ef-gsize"
            label={contCategory === 'rod-line' ? 'Length L' : 'Radius R'}
            unit="m"
            value={geomSize}
            min={0.4}
            max={2.4}
            step={0.1}
            onChange={setGeomSize}
          />
          <ParamControl id="ef-pdist" label="Probe Distance" unit="m" value={probeDist} min={0.15} max={2.8} step={0.05} onChange={setProbeDist} />
        </>
      )}

      {simConfig.id === 'em-ef-dipole-dynamics' && (
        <>
          <div className="grid grid-cols-2 gap-1.5">
            {([
              ['field', 'Dipole Field (1/r³)'],
              ['external', 'Torque & Force'],
            ] as const).map(([k, lbl]) => (
              <button
                key={k}
                type="button"
                onClick={() => setDipoleSubmode(k)}
                className={`px-2 py-1.5 rounded-lg text-[11px] font-semibold border transition-colors ${
                  dipoleSubmode === k
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                }`}
              >
                {lbl}
              </button>
            ))}
          </div>

          {dipoleSubmode === 'field' ? (
            <>
              <ParamControl id="ef-dq" label="Dipole Charge q" unit="μC" value={dipCharge} min={0.5} max={8} step={0.5} onChange={setDipCharge} />
              <ParamControl id="ef-dsep" label="Separation d" unit="m" value={dipSep} min={0.1} max={1.0} step={0.05} onChange={setDipSep} />
              <ParamControl id="ef-dr" label="Probe Radius r" unit="m" value={dipProbeR} min={0.8} max={2.5} step={0.1} onChange={setDipProbeR} />
              <ParamControl id="ef-da" label="Polar Angle θ" unit="°" value={dipAngleDeg} min={0} max={180} step={5} onChange={setDipAngleDeg} />
            </>
          ) : (
            <>
              <ParamControl id="ef-ep" label="Dipole Moment p" unit="μC·m" value={extMoment} min={1} max={10} step={0.5} onChange={setExtMoment} />
              <ParamControl id="ef-ee" label="Base Field E₀" unit="N/C" value={extE0} min={200} max={2000} step={100} onChange={setExtE0} />
              <ParamControl id="ef-eth" label="Orientation θ" unit="°" value={extThetaDeg} min={-150} max={150} step={5} onChange={setExtThetaDeg} />
              <ParamControl id="ef-egr" label="Field Gradient dE/dx" unit="V/m²" value={extGrad} min={-800} max={800} step={50} onChange={setExtGrad} />
            </>
          )}
        </>
      )}

      {simConfig.id === 'em-ef-lines-flux' && (
        <>
          <div className="grid grid-cols-2 gap-1.5">
            {([
              ['lines', 'Field Lines Map'],
              ['flux', 'Electric Flux Φ_E'],
            ] as const).map(([k, lbl]) => (
              <button
                key={k}
                type="button"
                onClick={() => setLinesSubmode(k)}
                className={`px-2 py-1.5 rounded-lg text-[11px] font-semibold border transition-colors ${
                  linesSubmode === k
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                }`}
              >
                {lbl}
              </button>
            ))}
          </div>

          {linesSubmode === 'lines' ? (
            <>
              <div className="grid grid-cols-3 gap-1">
                {([
                  ['dipole', '+q / −q'],
                  ['asymmetric', '+2q / −q'],
                  ['same-sign', '+q / +q'],
                ] as const).map(([k, lbl]) => (
                  <button
                    key={k}
                    type="button"
                    onClick={() => setLinesPreset(k)}
                    className={`px-1.5 py-1.5 rounded-lg text-[11px] font-semibold border ${
                      linesPreset === k ? 'bg-blue-50 border-blue-300 text-blue-800' : 'bg-white border-slate-200 text-slate-700'
                    }`}
                  >
                    {lbl}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => setShowEquipotentials((v) => !v)}
                className={`w-full px-3 py-2 rounded-lg text-xs font-semibold border transition-colors ${
                  showEquipotentials
                    ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                    : 'bg-white border-slate-200 text-slate-700'
                }`}
              >
                {showEquipotentials ? 'Equipotential Contours: Shown' : 'Equipotential Contours: Hidden'}
              </button>
            </>
          ) : (
            <>
              <ParamControl id="ef-fe" label="Uniform Field E" unit="N/C" value={fluxE} min={100} max={1200} step={50} onChange={setFluxE} />
              <ParamControl id="ef-fa" label="Surface Area A" unit="m²" value={fluxArea} min={0.2} max={1.5} step={0.1} onChange={setFluxArea} />
              <ParamControl id="ef-fth" label="Normal Tilt θ" unit="°" value={fluxAngleDeg} min={-90} max={90} step={5} onChange={setFluxAngleDeg} />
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
      allSimulations={chapterSims}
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
        <EmElectricFieldCanvas
          mode={simConfig.id as EmElectricFieldCanvasMode}
          timeS={timeS}
          displayOptions={displayOptions}
          q1={q1}
          q2={q2}
          q0={q0}
          probeX={probeX}
          probeY={probeY}
          contCategory={contCategory}
          rodLineMode={rodLineMode}
          planarMode={planarMode}
          sphereMode={sphereMode}
          totalQ={totalQ}
          geomSize={geomSize}
          probeDist={probeDist}
          dipoleSubmode={dipoleSubmode}
          dipCharge={dipCharge}
          dipSep={dipSep}
          dipProbeR={dipProbeR}
          dipAngleDeg={dipAngleDeg}
          extMoment={extMoment}
          extE0={extE0}
          extThetaDeg={extThetaDeg}
          extGrad={extGrad}
          linesSubmode={linesSubmode}
          linesPreset={linesPreset}
          showEquipotentials={showEquipotentials}
          fluxE={fluxE}
          fluxArea={fluxArea}
          fluxAngleDeg={fluxAngleDeg}
        />
      }
      rightCalculations={rightCalculations}
      onNavigateTopic={onNavigateTopicTitle}
    />
  );
}
