import { useState } from 'react';
import { SIMULATIONS, getSimulationById } from '../../content/registry';
import type { SimulationId } from '../../types/physics';
import {
  solveGeostationarySatellite,
  solveHohmannTransfer,
  solveKeplerOrbit,
  solveRestricted3BodyAndLagrange,
  solveTidalAndPrecession,
  solveTwoBodyReduction,
} from '../../services/physics/orbitalMechanicsMath';
import { formatNum } from '../../services/physics/vectorMath';
import { MathBlock } from '../../components/equations/MathText';
import { ParamControl } from '../../components/simulation/ParamControl';
import {
  type DisplayOptionsState,
  SimulationWorkspace,
} from '../../components/simulation/SimulationWorkspace';
import { OrbitalMechanicsCanvas, type OrbitalCanvasMode } from './OrbitalMechanicsCanvas';

interface OrbitalMechanicsLabProps {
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

export function OrbitalMechanicsLab({
  activeSimId,
  onChangeSimId,
  onNavigateTopicTitle,
}: OrbitalMechanicsLabProps) {
  const sims17 = SIMULATIONS.filter((s) => s.chapterId === 'orbital-mechanics');
  const simConfig =
    sims17.find((s) => s.id === activeSimId) ??
    getSimulationById('orb-two-body-kepler') ??
    sims17[0];

  const [displayOptions, setDisplayOptions] = useState<DisplayOptionsState>(DEFAULT_DISPLAY);

  // Mode 1: Two-Body & Kepler Conics
  const [tbSubMode, setTbSubMode] = useState<'two-body' | 'kepler-conics'>('two-body');
  const [m1Solar, setM1Solar] = useState(2.4);
  const [m2Solar, setM2Solar] = useState(0.8);
  const [separationAU, setSeparationAU] = useState(4.0);
  const [phaseDeg, setPhaseDeg] = useState(35);
  const [muKepler, setMuKepler] = useState(4.0);
  const [semiLatusP, setSemiLatusP] = useState(1.8);
  const [eccentricity, setEccentricity] = useState(0.55);
  const [trueAnomalyDeg, setTrueAnomalyDeg] = useState(50);

  // Mode 2: Vis-Viva & Satellites
  const [planetMass1e24, setPlanetMass1e24] = useState(5.972);
  const [planetRadiusKm, setPlanetRadiusKm] = useState(6371);
  const [rotPeriodHours, setRotPeriodHours] = useState(23.93);
  const [satAltitudeKm, setSatAltitudeKm] = useState(35786);

  // Mode 3: Hohmann Transfer
  const [hohmannMu1e5, setHohmannMu1e5] = useState(3.986);
  const [r1Km, setR1Km] = useState(7000);
  const [r2Km, setR2Km] = useState(42000);
  const [transferFrac, setTransferFrac] = useState(0.55);

  // Mode 4: Lagrange, Tides & Precession
  const [ltSubMode, setLtSubMode] = useState<'lagrange' | 'tides' | 'precession'>('lagrange');
  const [massRatioMu, setMassRatioMu] = useState(0.012);
  const [tidalHostMass1e24, setTidalHostMass1e24] = useState(5.972);
  const [tidalHostRadKm, setTidalHostRadKm] = useState(6371);
  const [tidalMoonRadKm, setTidalMoonRadKm] = useState(1737);
  const [tidalDistKm, setTidalDistKm] = useState(38000);
  const [densityRatio, setDensityRatio] = useState(1.65);
  const [precEcc, setPrecEcc] = useState(0.45);
  const [precAdvanceDeg, setPrecAdvanceDeg] = useState(18);
  const [precOrbits, setPrecOrbits] = useState(5);

  const handleReset = () => {
    setDisplayOptions(DEFAULT_DISPLAY);
    if (simConfig.id === 'orb-two-body-kepler') {
      setTbSubMode('two-body');
      setM1Solar(2.4);
      setM2Solar(0.8);
      setSeparationAU(4.0);
      setPhaseDeg(35);
      setMuKepler(4.0);
      setSemiLatusP(1.8);
      setEccentricity(0.55);
      setTrueAnomalyDeg(50);
    } else if (simConfig.id === 'orb-vis-viva-satellites') {
      setPlanetMass1e24(5.972);
      setPlanetRadiusKm(6371);
      setRotPeriodHours(23.93);
      setSatAltitudeKm(35786);
    } else if (simConfig.id === 'orb-hohmann-transfer') {
      setHohmannMu1e5(3.986);
      setR1Km(7000);
      setR2Km(42000);
      setTransferFrac(0.55);
    } else {
      setLtSubMode('lagrange');
      setMassRatioMu(0.012);
      setTidalHostMass1e24(5.972);
      setTidalHostRadKm(6371);
      setTidalMoonRadKm(1737);
      setTidalDistKm(38000);
      setDensityRatio(1.65);
      setPrecEcc(0.45);
      setPrecAdvanceDeg(18);
      setPrecOrbits(5);
    }
  };

  const tbRes = solveTwoBodyReduction(m1Solar, m2Solar, separationAU);
  const kepRes = solveKeplerOrbit(muKepler, semiLatusP, eccentricity, trueAnomalyDeg);
  const satRes = solveGeostationarySatellite(planetMass1e24, planetRadiusKm, rotPeriodHours, satAltitudeKm);
  const hohRes = solveHohmannTransfer(hohmannMu1e5 * 1e5, r1Km, r2Km);
  const lagRes = solveRestricted3BodyAndLagrange(massRatioMu);
  const tidRes = solveTidalAndPrecession(
    tidalHostMass1e24 * 1e24,
    tidalHostRadKm,
    tidalMoonRadKm,
    tidalDistKm,
    densityRatio,
  );
  const precRes = solveTidalAndPrecession(1.9885e30, 696340, 2440, 5.79e7, 1, 0.387, precEcc);

  const controls = (
    <div className="space-y-4">
      {simConfig.id === 'orb-two-body-kepler' && (
        <>
          <div className="grid grid-cols-2 gap-1 p-1 bg-slate-100 rounded-lg" role="group" aria-label="Two-body vs Kepler mode">
            <button
              type="button"
              onClick={() => setTbSubMode('two-body')}
              className={`px-2 py-1.5 rounded-md text-xs font-semibold transition-colors ${
                tbSubMode === 'two-body' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
              }`}
            >
              Two-Body Barycenter
            </button>
            <button
              type="button"
              onClick={() => setTbSubMode('kepler-conics')}
              className={`px-2 py-1.5 rounded-md text-xs font-semibold transition-colors ${
                tbSubMode === 'kepler-conics' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
              }`}
            >
              Kepler Conics
            </button>
          </div>

          {tbSubMode === 'two-body' ? (
            <>
              <ParamControl
                id="orb-m1"
                label="Primary mass m₁"
                value={m1Solar}
                min={0.5}
                max={6.0}
                step={0.1}
                unit="M☉"
                accentColor="#D97706"
                onChange={setM1Solar}
              />
              <ParamControl
                id="orb-m2"
                label="Secondary mass m₂"
                value={m2Solar}
                min={0.2}
                max={4.0}
                step={0.1}
                unit="M☉"
                accentColor="#2563EB"
                onChange={setM2Solar}
              />
              <ParamControl
                id="orb-sep"
                label="Separation d"
                value={separationAU}
                min={1.0}
                max={10.0}
                step={0.2}
                unit="AU"
                accentColor="#059669"
                onChange={setSeparationAU}
              />
              <ParamControl
                id="orb-phase"
                label="Orbital phase θ"
                value={phaseDeg}
                min={0}
                max={355}
                step={5}
                unit="°"
                accentColor="#0F172A"
                onChange={setPhaseDeg}
              />
            </>
          ) : (
            <>
              <ParamControl
                id="orb-mu"
                label="Gravitational μ = GM"
                value={muKepler}
                min={1.0}
                max={10.0}
                step={0.5}
                accentColor="#D97706"
                onChange={setMuKepler}
              />
              <ParamControl
                id="orb-p"
                label="Semi-latus rectum p"
                value={semiLatusP}
                min={0.8}
                max={3.5}
                step={0.1}
                unit="AU"
                accentColor="#2563EB"
                onChange={setSemiLatusP}
              />
              <ParamControl
                id="orb-e"
                label="Eccentricity e"
                value={eccentricity}
                min={0}
                max={1.8}
                step={0.05}
                accentColor="#DC2626"
                onChange={setEccentricity}
              />
              <div className="flex flex-wrap gap-1.5">
                {[
                  { label: 'Circle (0)', val: 0 },
                  { label: 'Ellipse (0.55)', val: 0.55 },
                  { label: 'Parabola (1.0)', val: 1.0 },
                  { label: 'Hyperbola (1.45)', val: 1.45 },
                ].map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => setEccentricity(preset.val)}
                    className="px-2 py-1 rounded border border-slate-200 bg-slate-50 hover:bg-slate-100 text-[11px] font-medium text-slate-700"
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
              <ParamControl
                id="orb-theta"
                label="True anomaly θ"
                value={trueAnomalyDeg}
                min={-120}
                max={355}
                step={5}
                unit="°"
                accentColor="#059669"
                onChange={setTrueAnomalyDeg}
              />
            </>
          )}
        </>
      )}

      {simConfig.id === 'orb-vis-viva-satellites' && (
        <>
          <ParamControl
            id="orb-pmass"
            label="Planet mass M"
            value={planetMass1e24}
            min={0.6}
            max={20.0}
            step={0.2}
            unit="10²⁴ kg"
            accentColor="#2563EB"
            onChange={setPlanetMass1e24}
          />
          <ParamControl
            id="orb-prad"
            label="Planet radius R"
            value={planetRadiusKm}
            min={3000}
            max={10000}
            step={100}
            unit="km"
            accentColor="#0F172A"
            onChange={setPlanetRadiusKm}
          />
          <ParamControl
            id="orb-rot"
            label="Sidereal day T_rot"
            value={rotPeriodHours}
            min={6}
            max={48}
            step={0.5}
            unit="h"
            accentColor="#059669"
            onChange={setRotPeriodHours}
          />
          <ParamControl
            id="orb-alt"
            label="Satellite altitude h"
            value={satAltitudeKm}
            min={300}
            max={45000}
            step={200}
            unit="km"
            accentColor="#DC2626"
            onChange={setSatAltitudeKm}
          />
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setSatAltitudeKm(Math.max(300, Math.round(satRes.geostationaryAltitudeKm)))}
              className="px-2.5 py-1 rounded border border-emerald-200 bg-emerald-50 hover:bg-emerald-100 text-[11px] font-semibold text-emerald-800"
            >
              Lock GEO Altitude
            </button>
            <button
              type="button"
              onClick={() => setSatAltitudeKm(410)}
              className="px-2.5 py-1 rounded border border-slate-200 bg-slate-50 hover:bg-slate-100 text-[11px] font-medium text-slate-700"
            >
              LEO (410 km)
            </button>
          </div>
        </>
      )}

      {simConfig.id === 'orb-hohmann-transfer' && (
        <>
          <ParamControl
            id="orb-hmu"
            label="Central μ"
            value={hohmannMu1e5}
            min={1.0}
            max={8.0}
            step={0.1}
            unit="10⁵ km³/s²"
            accentColor="#D97706"
            onChange={setHohmannMu1e5}
          />
          <ParamControl
            id="orb-r1"
            label="Departure radius r₁"
            value={r1Km}
            min={6600}
            max={16000}
            step={200}
            unit="km"
            accentColor="#2563EB"
            onChange={setR1Km}
          />
          <ParamControl
            id="orb-r2"
            label="Target radius r₂"
            value={r2Km}
            min={10000}
            max={48000}
            step={500}
            unit="km"
            accentColor="#059669"
            onChange={setR2Km}
          />
          <ParamControl
            id="orb-tfrac"
            label="Transfer progress"
            value={transferFrac}
            min={0}
            max={1}
            step={0.05}
            accentColor="#DC2626"
            onChange={setTransferFrac}
          />
        </>
      )}

      {simConfig.id === 'orb-lagrange-tidal' && (
        <>
          <div className="grid grid-cols-3 gap-1 p-1 bg-slate-100 rounded-lg" role="group" aria-label="Advanced orbital sub-mode">
            {(
              [
                { id: 'lagrange', label: 'Lagrange L₁–L₅' },
                { id: 'tides', label: 'Tides & Roche' },
                { id: 'precession', label: 'Precession' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setLtSubMode(opt.id)}
                className={`px-2 py-1.5 rounded-md text-xs font-semibold transition-colors ${
                  ltSubMode === opt.id ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          {ltSubMode === 'lagrange' && (
            <>
              <ParamControl
                id="orb-mu-ratio"
                label="Mass ratio μ = m₂/(m₁+m₂)"
                value={massRatioMu}
                min={0.002}
                max={0.25}
                step={0.002}
                accentColor="#2563EB"
                onChange={setMassRatioMu}
              />
              <div className="flex flex-wrap gap-1.5">
                {[
                  { label: 'Earth–Moon (0.012)', val: 0.012 },
                  { label: 'Gascheau Limit (0.039)', val: 0.039 },
                  { label: 'Binary (0.14)', val: 0.14 },
                ].map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => setMassRatioMu(preset.val)}
                    className="px-2 py-1 rounded border border-slate-200 bg-slate-50 hover:bg-slate-100 text-[11px] font-medium text-slate-700"
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </>
          )}

          {ltSubMode === 'tides' && (
            <>
              <ParamControl
                id="orb-thost"
                label="Host mass M"
                value={tidalHostMass1e24}
                min={1.0}
                max={20.0}
                step={0.2}
                unit="10²⁴ kg"
                accentColor="#D97706"
                onChange={setTidalHostMass1e24}
              />
              <ParamControl
                id="orb-thrad"
                label="Host radius R_M"
                value={tidalHostRadKm}
                min={3000}
                max={15000}
                step={200}
                unit="km"
                accentColor="#0F172A"
                onChange={setTidalHostRadKm}
              />
              <ParamControl
                id="orb-tdist"
                label="Moon distance r"
                value={tidalDistKm}
                min={12000}
                max={100000}
                step={1000}
                unit="km"
                accentColor="#2563EB"
                onChange={setTidalDistKm}
              />
              <ParamControl
                id="orb-drat"
                label="Density ratio ρ_M/ρ_m"
                value={densityRatio}
                min={0.5}
                max={3.5}
                step={0.1}
                accentColor="#DC2626"
                onChange={setDensityRatio}
              />
            </>
          )}

          {ltSubMode === 'precession' && (
            <>
              <ParamControl
                id="orb-pecc"
                label="Eccentricity e"
                value={precEcc}
                min={0.1}
                max={0.75}
                step={0.05}
                accentColor="#2563EB"
                onChange={setPrecEcc}
              />
              <ParamControl
                id="orb-padv"
                label="Visual advance Δφ"
                value={precAdvanceDeg}
                min={4}
                max={36}
                step={2}
                unit="°/orb"
                accentColor="#DC2626"
                onChange={setPrecAdvanceDeg}
              />
              <ParamControl
                id="orb-porb"
                label="Orbits displayed"
                value={precOrbits}
                min={3}
                max={8}
                step={1}
                accentColor="#059669"
                onChange={setPrecOrbits}
              />
            </>
          )}
        </>
      )}
    </div>
  );

  const readouts = (
    <div className="space-y-3 text-xs">
      {simConfig.id === 'orb-two-body-kepler' && (
        <div className="space-y-1.5">
          {tbSubMode === 'two-body' ? (
            <>
              <div className="text-xs font-semibold text-slate-800">Barycentric Reduction Readout</div>
              <div>
                <MathBlock
                  latex={`\\mu = \\frac{m_1 m_2}{m_1 + m_2} = ${formatNum(tbRes.reducedMassKg, 3)}\\,M_\\odot`}
                  displayMode={false}
                />
              </div>
              <div>
                <MathBlock
                  latex={`r_1 = ${formatNum(tbRes.r1AU, 2)}\\text{ AU}, \\quad r_2 = ${formatNum(tbRes.r2AU, 2)}\\text{ AU}`}
                  displayMode={false}
                />
              </div>
              <div>
                <MathBlock
                  latex={`\\frac{v_1}{v_2} = \\frac{m_2}{m_1} = ${formatNum(tbRes.speedRatioV1ToV2, 2)}`}
                  displayMode={false}
                />
              </div>
            </>
          ) : (
            <>
              <div className="text-xs font-semibold text-slate-800">Conic Geometry &amp; Vis-Viva Speed</div>
              <div>
                <MathBlock
                  latex={`r_p = ${formatNum(kepRes.periapsis, 2)}\\text{ AU}${
                    kepRes.apoapsis !== null ? `, \\quad r_a = ${formatNum(kepRes.apoapsis, 2)}\\text{ AU}` : ''
                  }`}
                  displayMode={false}
                />
              </div>
              <div>
                <MathBlock
                  latex={`\\varepsilon = ${formatNum(kepRes.specificEnergy, 2)}, \\quad v(r) = ${formatNum(kepRes.currentSpeed, 2)}`}
                  displayMode={false}
                />
              </div>
              <div>
                <MathBlock
                  latex={
                    kepRes.orbitalPeriod !== null
                      ? `T = 2\\pi\\sqrt{\\frac{a^3}{\\mu}} = ${formatNum(kepRes.orbitalPeriod, 2)}`
                      : `v_{\\infty} = ${formatNum(kepRes.hyperbolicExcessSpeed ?? 0, 2)}`
                  }
                  displayMode={false}
                />
              </div>
            </>
          )}
        </div>
      )}

      {simConfig.id === 'orb-vis-viva-satellites' && (
        <div className="space-y-1.5">
          <div className="text-xs font-semibold text-slate-800">Satellite &amp; Synchronous Orbit</div>
          <div>
            <MathBlock
              latex={`r_{\\text{GEO}} = ${formatNum(satRes.geostationaryRadiusKm, 0)}\\text{ km}, \\quad h_{\\text{GEO}} = ${formatNum(satRes.geostationaryAltitudeKm, 0)}\\text{ km}`}
              displayMode={false}
            />
          </div>
          <div>
            <MathBlock
              latex={`v_c = ${formatNum(satRes.circularSpeedKmS, 2)}\\text{ km/s}, \\quad v_{\\text{esc}} = ${formatNum(satRes.escapeSpeedKmS, 2)}\\text{ km/s}`}
              displayMode={false}
            />
          </div>
          <div>
            <MathBlock
              latex={`T_{\\text{orb}} = ${formatNum(satRes.orbitalPeriodHours, 2)}\\text{ h} \\;\\;(${formatNum(satRes.revolutionsPerDay, 2)}\\text{ rev/day})`}
              displayMode={false}
            />
          </div>
        </div>
      )}

      {simConfig.id === 'orb-hohmann-transfer' && (
        <div className="space-y-1.5">
          <div className="text-xs font-semibold text-slate-800">Two-Impulse Hohmann Budget</div>
          <div>
            <MathBlock
              latex={`a_{\\text{tx}} = ${formatNum(hohRes.transferSemiMajorKm, 0)}\\text{ km}, \\quad t_{\\text{tx}} = ${formatNum(hohRes.transferTimeHours, 2)}\\text{ h}`}
              displayMode={false}
            />
          </div>
          <div>
            <MathBlock
              latex={`\\Delta v_1 = ${formatNum(hohRes.deltaV1KmS, 2)}\\text{ km/s}, \\quad \\Delta v_2 = ${formatNum(hohRes.deltaV2KmS, 2)}\\text{ km/s}`}
              displayMode={false}
            />
          </div>
          <div>
            <MathBlock
              latex={`\\Delta v_{\\text{tot}} = ${formatNum(hohRes.totalDeltaVKmS, 2)}\\text{ km/s}, \\quad \\phi_{\\text{lead}} = ${formatNum(hohRes.phaseLeadDeg, 1)}^\\circ`}
              displayMode={false}
            />
          </div>
        </div>
      )}

      {simConfig.id === 'orb-lagrange-tidal' && (
        <div className="space-y-1.5">
          {ltSubMode === 'lagrange' && (
            <>
              <div className="text-xs font-semibold text-slate-800">CR3BP Lagrange Coordinates</div>
              <div>
                <MathBlock
                  latex={`x_{L_1} = ${formatNum(lagRes.lagrangePoints[0].x, 3)}, \\quad x_{L_2} = ${formatNum(lagRes.lagrangePoints[1].x, 3)}`}
                  displayMode={false}
                />
              </div>
              <div>
                <MathBlock
                  latex={`x_{L_3} = ${formatNum(lagRes.lagrangePoints[2].x, 3)}, \\quad 27\\mu(1-\\mu) = ${formatNum(27 * lagRes.mu * (1 - lagRes.mu), 3)}`}
                  displayMode={false}
                />
              </div>
            </>
          )}
          {ltSubMode === 'tides' && (
            <>
              <div className="text-xs font-semibold text-slate-800">Tidal Stretching &amp; Roche Limit</div>
              <div>
                <MathBlock
                  latex={`d_R \\approx 2.44 R_M \\left(\\frac{\\rho_M}{\\rho_m}\\right)^{1/3} = ${formatNum(tidRes.rocheLimitKm, 0)}\\text{ km}`}
                  displayMode={false}
                />
              </div>
              <div>
                <MathBlock
                  latex={`\\Delta g_{\\text{tidal}} = \\frac{2GMR_m}{r^3} = ${formatNum(tidRes.differentialTidalAccelMS2, 4)}\\text{ m/s}^2`}
                  displayMode={false}
                />
              </div>
            </>
          )}
          {ltSubMode === 'precession' && (
            <>
              <div className="text-xs font-semibold text-slate-800">Relativistic &amp; Oblateness Advance</div>
              <div>
                <MathBlock
                  latex={`\\Delta\\varphi_{\\text{GR}} = \\frac{6\\pi GM}{c^2 a(1-e^2)} = ${formatNum(precRes.relPrecessionArcsecPerOrbit, 4)}^{\\prime\\prime}/\\text{orb}`}
                  displayMode={false}
                />
              </div>
              <div>
                <MathBlock
                  latex={`\\text{Visual rosette step: } +${formatNum(precAdvanceDeg, 0)}^\\circ\\text{ per orbit}`}
                  displayMode={false}
                />
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );

  return (
    <SimulationWorkspace
      config={simConfig}
      allSimulations={sims17}
      onSelectSimulation={onChangeSimId}
      onReset={handleReset}
      displayOptions={displayOptions}
      onChangeDisplayOptions={setDisplayOptions}
      supportsAnimation={false}
      supportsZoom
      supportsResultantToggle={false}
      supportsComponentsToggle
      leftControls={controls}
      centerCanvas={
        <OrbitalMechanicsCanvas
          mode={simConfig.id as OrbitalCanvasMode}
          tbSubMode={tbSubMode}
          m1Solar={m1Solar}
          m2Solar={m2Solar}
          separationAU={separationAU}
          phaseDeg={phaseDeg}
          muKepler={muKepler}
          semiLatusP={semiLatusP}
          eccentricity={eccentricity}
          trueAnomalyDeg={trueAnomalyDeg}
          planetMass1e24={planetMass1e24}
          planetRadiusKm={planetRadiusKm}
          rotPeriodHours={rotPeriodHours}
          satAltitudeKm={satAltitudeKm}
          hohmannMu1e5={hohmannMu1e5}
          r1Km={r1Km}
          r2Km={r2Km}
          transferFrac={transferFrac}
          ltSubMode={ltSubMode}
          massRatioMu={massRatioMu}
          tidalHostMass1e24={tidalHostMass1e24}
          tidalHostRadKm={tidalHostRadKm}
          tidalMoonRadKm={tidalMoonRadKm}
          tidalDistKm={tidalDistKm}
          densityRatio={densityRatio}
          precEcc={precEcc}
          precAdvanceDeg={precAdvanceDeg}
          precOrbits={precOrbits}
          showGrid={displayOptions.showGrid}
          showAxisLabels={displayOptions.showAxisLabels}
          showLabels={displayOptions.showVectorLabels}
          showComponents={displayOptions.showComponents}
          zoom={displayOptions.zoom}
          ariaLabel={simConfig.title}
        />
      }
      rightCalculations={readouts}
      onNavigateTopic={onNavigateTopicTitle}
    />
  );
}
